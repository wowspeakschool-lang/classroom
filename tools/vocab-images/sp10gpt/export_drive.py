"""Выкладка нарезки с Диска: python3 export_drive.py --skip 205,206,...
Из вариантов одного листа берётся последний (_v2/_v3). Прозрачное — на белый. Файлы в spotlight9g/
(своя папка, чтобы не перезаписать уже выложенные картинки Cloudflare с тем же именем).
SQL ставит адрес словам Spotlight 9 с этим term, у которых картинки ещё нет."""
import os, sys, json, csv, datetime
import numpy as np
from PIL import Image
from scipy.ndimage import label
sys.path.insert(0, '..')
from lib import fname
here = os.path.dirname(os.path.abspath(__file__))
DST = ['/home/user/wowspeak-platform/public/trainer/media/spotlight9g', '/home/user/gp/trainer/media/spotlight9g']
URL = 'https://app.wowteach.ru/trainer/media/spotlight9g/'
skip = set(int(x) for x in sys.argv[sys.argv.index('--skip') + 1].split(',')) if '--skip' in sys.argv else set()
CLEAN = {194, 316}   # убрать мелкие обрезки соседних картинок
idx = json.load(open(f'{here}/drive_index.json'))
best = {}
for n, tag, t in idx:
    base = '_'.join(tag.split('_')[:2])
    best[base] = max(best.get(base, tag), tag)
chosen = [(n, tag, t) for n, tag, t in idx if best['_'.join(tag.split('_')[:2])] == tag and n not in skip]
for d in DST: os.makedirs(d, exist_ok=True)
rows = []; done = set()
for n, tag, t in chosen:
    p = f'{here}/out512/{tag}/{fname(t)}'
    if not os.path.exists(p) or t in done: continue
    im = Image.open(p).convert('RGBA')
    if n in CLEAN:
        a = np.array(im); lab, k = label(a[..., 3] > 24)
        sizes = np.bincount(lab.ravel()); sizes[0] = 0
        keep = sizes >= 0.03 * sizes.sum(); a[..., 3] = np.where(keep[lab], a[..., 3], 0); im = Image.fromarray(a)
    bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im); im = bg.convert('RGB')
    stem = fname(t)[:-4]
    for d in DST: im.save(f'{d}/{stem}.webp', 'WEBP', quality=82, method=4)
    rows.append((t, URL + stem + '.webp')); done.add(t)
q = lambda s: "'" + s.replace("'", "''") + "'"
vals = ',\n'.join(f'({q(t)},{q(u)})' for t, u in rows)
out = f'{here}/sql_drive_{datetime.date.today():%Y%m%d}.sql'
open(out, 'w').write(f"""with recursive t as (select id from deck_folders where title='Spotlight 9' and deleted_at is null
 union all select f.id from deck_folders f join t on f.parent_folder_id=t.id where f.deleted_at is null),
u as (update words w set image_url=v.u from (values
{vals}) v(term,u), word_decks d
where w.deck_id=d.id and d.deleted_at is null and d.folder_id in (select id from t) and w.term=v.term and w.image_url is null returning 1)
select count(*) from u;
""")
json.dump(rows, open(f'{here}/drive_uploaded.json', 'w'), ensure_ascii=False)
print(out, len(rows))
