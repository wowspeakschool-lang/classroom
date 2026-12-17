"""Листы для просмотра: python3 sheets.py <rows.json> <prefix> [tool-results data files...]. 60 на лист (10×6), крупно 170px.
Подпись: номер, слово, перевод; путь колоды — в index."""
import json, re, sys, io, os, base64, hashlib, subprocess, concurrent.futures as cf
from PIL import Image, ImageDraw, ImageFont
rows = json.load(open(sys.argv[1])); pre = sys.argv[2]
C = '/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/audit/'; os.makedirs(C, exist_ok=True)
for f in sys.argv[3:]:
    raw = open(f).read(); d = json.loads(raw); txt = d['result'] if isinstance(d, dict) else d[0]['text']
    for i, u in json.loads(re.search(r'\[\{"json_agg":(.*)\}\]\s*</untrusted', txt, re.S).group(1)):
        open(C + f'data_{i}', 'wb').write(base64.b64decode(u.split(',', 1)[1]))
def path(r): return C + (f'data_{r[0]}' if r[4] == 'data' else 'u_' + hashlib.md5(r[4].encode()).hexdigest()[:14])
def get(r):
    p = path(r)
    if not os.path.exists(p): subprocess.run(['curl', '-sf', '-o', p, r[4]])
with cf.ThreadPoolExecutor(12) as ex: list(ex.map(get, [r for r in rows if r[4] != 'data']))
seen = {}; items = []
for r in rows:
    k = r[4] if r[4] != 'data' else 'd' + str(r[0])
    if k in seen: continue
    seen[k] = 1; items.append(r)
f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
T = 170; Cn = 10; per = 60; idx = []
for k in range(0, len(items), per):
    part = items[k:k + per]; R = (len(part) + Cn - 1) // Cn
    sh = Image.new('RGB', (Cn * (T + 6), R * (T + 32)), 'white'); d = ImageDraw.Draw(sh)
    for j, r in enumerate(part):
        n = k + j + 1; x, y = (j % Cn) * (T + 6), (j // Cn) * (T + 32)
        try:
            im = Image.open(path(r)).convert('RGBA'); im.thumbnail((T, T))
            bg = Image.new('RGB', (T, T), (238, 238, 238)); bg.paste(im, ((T - im.width) // 2, (T - im.height) // 2), im); sh.paste(bg, (x, y))
        except Exception: d.text((x + 5, y + 60), 'НЕТ ФАЙЛА', fill='red', font=f)
        d.text((x, y + T + 1), f'{n} {r[2]}'[:26], fill='black', font=f); d.text((x, y + T + 15), r[3][:26], fill=(100, 100, 100), font=f)
        idx.append([n] + r)
    sh.save(f'{pre}_{k // per + 1}.jpg', quality=82)
json.dump(idx, open(f'{pre}_index.json', 'w'), ensure_ascii=False)
print(len(items), (len(items) + per - 1) // per)
