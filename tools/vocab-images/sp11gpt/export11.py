"""Выкладка картинок Spotlight 11: python3 export10.py
Строка учебника (row в out_N.json) → лист (msg, k) тем же порядком, что build.py → выбранный вариант
(selection.json: choose «msg_k|слово» → папка нарезки; иначе последний вариант листа, не «по одной»).
Файлы — webp 512 на белом в spotlight11g/ (обе площадки); export_rows.json: [row, url]."""
import os, sys, json
from PIL import Image
sys.path.insert(0, '..')
from lib import fname
DST = ['/home/user/wowspeak-platform/public/trainer/media/spotlight11g', '/home/user/gp/trainer/media/spotlight11g']
URL = 'https://app.wowteach.ru/trainer/media/spotlight11g/'
sheets = []
for m in range(1, 9):
    d = json.load(open(f'out_{m}.json'))
    for kind in ('obj', 'scene'):
        xs = [x for x in d if x['kind'] == kind]
        for i in range(0, len(xs), 10): sheets.append(xs[i:i + 10])
rowsheet = {}
for si, items in enumerate(sheets):
    for x in items: rowsheet[x['row']] = (si // 5 + 1, si % 5 + 1, x['term'])
tags = set(json.load(open('drive_tags.json')).values())
SEL = json.load(open('selection.json')); choose = SEL['choose']
BAD = {f"{r['tag']}|{r['term']}" for r in SEL['redo'] if not r.get('done')} | {'soundly'} | set(SEL.get('hold', []))
def pick(msg, k, term):
    key = f'{msg}_{k}|{term}'
    if key in choose: return choose[key]
    vs = [t for t in tags if t == f'{msg}_{k}' or t.startswith(f'{msg}_{k}_v')]
    if not vs: return None
    return max(vs, key=lambda t: int(t.split('_v')[1]) if '_v' in t else 1)
for d in DST: os.makedirs(d, exist_ok=True)
used, rows, miss = {}, [], []
for row, (msg, k, term) in sorted(rowsheet.items()):
    if f'{msg}_{k}|{term}' in BAD or term in BAD: continue
    tag = pick(msg, k, term)
    if tag is None: miss.append((row, term, f'{msg}_{k} нет листа')); continue
    p = f'out512/{tag}/{fname(term)}'
    if not os.path.exists(p): miss.append((row, term, tag)); continue
    stem = fname(term)[:-4]
    if stem in used and used[stem] != p: stem += f'_{msg}_{k}'
    used[stem] = p
    im = Image.open(p).convert('RGBA'); bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
    for d in DST: bg.convert('RGB').save(f'{d}/{stem}.webp', 'WEBP', quality=82, method=4)
    rows.append([row, URL + stem + '.webp'])
json.dump(rows, open('export_rows.json', 'w'), ensure_ascii=False)
print('rows', len(rows), 'files', len(used), 'missing', miss)
