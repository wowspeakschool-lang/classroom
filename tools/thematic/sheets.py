"""Контактные листы выбранных картинок для просмотра: work/check_N.jpg, 80 на лист, номер = индекс в plan.json."""
import json, hashlib
from PIL import Image, ImageDraw, ImageFont
S = '/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/them/'
p = json.load(open('work/plan.json'))
f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12)
items = [(i, o) for i, o in enumerate(p) if o['img'] != 'draw']
T = 150; C = 10; per = 80
def path(u): return S + ('data_' + u[5:] + '.png' if u.startswith('data:') else 'u_' + hashlib.md5(u.encode()).hexdigest()[:12])
for k in range(0, len(items), per):
    part = items[k:k + per]; R = (len(part) + C - 1) // C
    sh = Image.new('RGB', (C * (T + 6), R * (T + 32)), 'white'); d = ImageDraw.Draw(sh)
    for j, (i, o) in enumerate(part):
        x, y = (j % C) * (T + 6), (j // C) * (T + 32)
        try:
            im = Image.open(path(o['img'])).convert('RGBA'); im.thumbnail((T, T))
            bg = Image.new('RGB', (T, T), 'white'); bg.paste(im, ((T - im.width) // 2, (T - im.height) // 2), im); sh.paste(bg, (x, y))
        except Exception as e: d.text((x + 5, y + 50), 'ERR', fill='red', font=f)
        d.text((x, y + T + 1), f"{i} {o['term']}"[:24], fill='black', font=f); d.text((x, y + T + 15), o['tr'][:24], fill=(100, 100, 100), font=f)
    sh.save(f'work/check_{k // per + 1}.jpg', quality=80)
print(len(items), (len(items) + per - 1) // per)
