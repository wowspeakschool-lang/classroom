"""Превью нарезки с Диска: ряд = один лист (msg.k[vN]), под картинкой номер, слово, перевод."""
import json, os, glob
from PIL import Image, ImageDraw, ImageFont
import sys; sys.path.insert(0, '..')
from lib import fname
AL = {f"{s['msg']}_{s['k']}": s for s in json.load(open('all_sheets.json'))}
RU = {}
SR = json.load(open('sheet_rows.json')) if os.path.exists('sheet_rows.json') else {}
for m in range(1, 2):
    for x in json.load(open(f'out_{m}.json')): RU.setdefault(x['term'], x['ru'])
tags = json.load(open('drive_tags.json'))
def okey(t):
    q = t.split('_'); r = q[2] if len(q) > 2 else 'v1'
    return (int(q[0]), int(q[1]), 0 if r[0] == 'v' else 1, int(r[1:]))
order = sorted(set(tags.values()), key=okey)
f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14)
fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
T = 190; rows = []; index = []
BASE = {(t, w): n for n, t, w in json.load(open('drive_index_base.json'))} if os.path.exists('drive_index_base.json') else {}
num = max(BASE.values(), default=0)
NEW = len(sys.argv) > 1 and sys.argv[1] == 'new'

for tag in order:
    base = '_'.join(tag.split('_')[:2]); terms = AL[base]['terms']
    if '_s' in tag: terms = [t for t in terms if os.path.exists(f'out512/{tag}/{fname(t)}')]
    cells = []; isnew = (tag, terms[0]) not in BASE
    for t in terms:
        p = f'out512/{tag}/{fname(t)}'
        if (tag, t) in BASE: n = BASE[(tag, t)]
        else: num += 1; n = num
        index.append((n, tag, t))
        cells.append((n, t, p if os.path.exists(p) else None))
    if isnew == NEW: rows.append((tag, cells))
per = 6
for pg in range(0, len(rows), per):
    part = rows[pg:pg + per]
    sh = Image.new('RGB', (10 * (T + 10) + 150, len(part) * (T + 62) + 10), 'white'); d = ImageDraw.Draw(sh)
    for i, (tag, cells) in enumerate(part):
        y = 10 + i * (T + 62)
        msg, k = tag.split('_')[:2]; v = tag.split('_v')[1] if '_v' in tag else ''
        d.text((8, y + 60), f'сообщ. {msg}\nлист {k}' + (f'\nвариант {v}' if v else '') + ('\nпо одной' if '_s' in tag else ''), fill='black', font=fb)
        for j, (n, t, p) in enumerate(cells):
            x = 150 + j * (T + 10)
            bg = Image.new('RGB', (T, T), (240, 240, 240))
            if p:
                im = Image.open(p).convert('RGBA').resize((T, T)); bg.paste(im, (0, 0), im)
            else:
                d.text((x + 20, y + 80), 'нет', fill='red', font=fb)
            sh.paste(bg, (x, y))
            d.text((x, y + T + 2), f'{n}. {t}'[:26], fill='black', font=f)
            d.text((x, y + T + 20), SR.get(f"{'_'.join(tag.split('_')[:2])}|{t}", {}).get('ru', RU.get(t, ''))[:26], fill=(90, 90, 90), font=f)
    sh.save(f'drive_preview_{"new_" if NEW else ""}{pg // per + 1}.jpg', quality=85)
json.dump(index, open('drive_index.json', 'w'), ensure_ascii=False)
print(num, (len(rows) + per - 1) // per)
