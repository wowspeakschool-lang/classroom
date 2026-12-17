"""Выкладка картинок Spotlight 3: python3 export3.py → spotlight3g/ (обе площадки), export_rows.json [row, url]."""
import os, sys, json
from PIL import Image
sys.path.insert(0, '..')
from lib import fname
DST = ['/home/user/wowspeak-platform/public/trainer/media/spotlight3g', '/home/user/gp/trainer/media/spotlight3g']
URL = 'https://app.wowteach.ru/trainer/media/spotlight3g/'
CHOOSE = {'1_3': '1_3_v2', '2_5|composer': '4_1'}
SKIP = {'upside down'}
for d in DST: os.makedirs(d, exist_ok=True)
rows = []
for s in json.load(open('all_sheets.json')):
    if s['msg'] == 4: continue
    base = f"{s['msg']}_{s['k']}"
    for t, r in zip(s['terms'], s['rows']):
        if t in SKIP: continue
        tag = CHOOSE.get(f'{base}|{t}', CHOOSE.get(base, base))
        p = f'out512/{tag}/{fname(t)}'; stem = fname(t)[:-4]
        im = Image.open(p).convert('RGBA'); bg = Image.new('RGBA', im.size, (255, 255, 255, 255)); bg.alpha_composite(im)
        for d in DST: bg.convert('RGB').save(f'{d}/{stem}.webp', 'WEBP', quality=82, method=4)
        rows.append([r, URL + stem + '.webp'])
json.dump(rows, open('export_rows.json', 'w'), ensure_ascii=False)
print('rows', len(rows), len({u for _, u in rows}))
