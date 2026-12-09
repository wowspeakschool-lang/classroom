# Карточки ДЗ уроков 1–2: буквы (большая + маленькая) и слова со значком (первая буква красная).
# Буквы — целым полем 600×600 (одинаковый кегль у всех), слова — по краю рисунка.
# Как urok3/kartochki.py: рисует браузер (Montserrat 900), фон прозрачный → media/reading10/hw/
import os, io
from PIL import Image
import subprocess, tempfile, glob
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
M = os.path.join(ROOT, 'media/reading10')
W = {'s': 'star', 'a': 'apple', 't': 'tiger', 'p': 'pizza', 'i': 'igloo',
     'n': 'nut', 'm': 'moon', 'd': 'drone', 'o': 'octopus', 'g': 'guitar'}
cards = ''.join(f'<div class="c" id="L{l}"><span>{l.upper()}</span><span>{l}</span></div>' for l in W)
cards += ''.join(f'<div class="c w" id="W{l}"><img src="file://{M}/cipher/{l}.webp"><div><b>{w[0]}</b>{w[1:]}</div></div>' for l, w in W.items())
html = f'''<html><head><style>
@font-face{{font-family:M;font-weight:900;src:url(file://{M}/fonts/montserrat-latin-900-normal.woff2)}}
body{{margin:0;background:transparent}} .c{{width:600px;height:600px;display:flex;align-items:center;justify-content:center;gap:28px;font:900 260px M;color:#1F1A3D}}
.w{{flex-direction:column;gap:6px}} .w img{{width:360px;height:360px;object-fit:contain}} .w div{{font:900 110px M;color:#1F1A3D}} .w b{{color:#E5484D}}
</style></head><body>{cards}</body></html>'''
def trim(png, size):
    im = Image.open(io.BytesIO(png)).convert('RGBA'); bb = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    im = im.crop(bb); w, h = im.size; s = max(w, h); pad = int(s * 0.06); S = s + 2 * pad
    bg = Image.new('RGBA', (S, S), (0, 0, 0, 0)); bg.paste(im, ((S - w) // 2, (S - h) // 2)); return bg.resize((size, size), Image.LANCZOS)
tmp = tempfile.mkdtemp(); open(f'{tmp}/k.html', 'w').write(html)
JS = """const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 600, height: 600 } });
 await pg.goto('file://' + process.argv[2] + '/k.html'); await pg.waitForTimeout(800);
 for (const id of process.argv.slice(3)) await pg.locator('#' + id).screenshot({ path: process.argv[2] + '/' + id + '.png', omitBackground: true });
 await b.close(); })();"""
open(f'{tmp}/k.js', 'w').write(JS)
subprocess.run(['node', f'{tmp}/k.js', tmp] + [f'L{l}' for l in W] + [f'W{l}' for l in W], check=True, cwd=tmp)
# буквы: общая рамка — объединение рамок всех десяти пар, чтобы кегль был одинаковый, а поле — как у урока 3
LI = {l: Image.open(f'{tmp}/L{l}.png').convert('RGBA') for l in W}
bxs = [im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox() for im in LI.values()]
x0, y0, x1, y1 = min(b[0] for b in bxs), min(b[1] for b in bxs), max(b[2] for b in bxs), max(b[3] for b in bxs)
side = max(x1 - x0, y1 - y0); side += int(side * 0.12); cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
for l, im in LI.items():
    big = Image.new('RGBA', (1200, 1200), (0, 0, 0, 0)); big.paste(im, (300, 300))
    big.crop((cx + 300 - side // 2, cy + 300 - side // 2, cx + 300 + side // 2, cy + 300 + side // 2)).resize((410, 410), Image.LANCZOS).save(f'{M}/hw/hw_letter_{l}.webp', quality=88)
for l in W:
    trim(open(f'{tmp}/W{l}.png', 'rb').read(), 500).save(f'{M}/hw/hw_word_{l}.webp', quality=88)
print('ok')
