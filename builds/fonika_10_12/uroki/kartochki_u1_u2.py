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
# буквы v2 (Анна 09.12.2026): размер как у урока 3 — пара занимает ~47 % высоты карточки и не шире 91 %.
# Прежняя общая рамка по самой широкой паре Mm делала остальные буквы мельче, чем в уроке 3.
A8 = lambda im: im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
ref = A8(Image.open(f'{tmp}/Ln.png').convert('RGBA'))  # Nn — без выносных элементов: по ней кегль и строка
K = 410 * 0.47 / (ref[3] - ref[1])
for l in W:
    im = Image.open(f'{tmp}/L{l}.png').convert('RGBA'); bb = A8(im); w = bb[2] - bb[0]
    k = min(K, 410 * 0.91 / w)  # Mm шире всех — только её ужимаем по ширине
    part = im.crop((bb[0], ref[1] - 60, bb[2], ref[3] + 90)); part = part.resize((round(part.width * k), round(part.height * k)), Image.LANCZOS)
    bg = Image.new('RGBA', (410, 410), (0, 0, 0, 0)); y = round(205 - (ref[3] - ref[1]) * k / 2 - 60 * k)
    bg.paste(part, ((410 - part.width) // 2, y), part)
    bg.save(f'{M}/hw/hw_letter_{l}_v2.webp', quality=88)
for l in W:
    trim(open(f'{tmp}/W{l}.png', 'rb').read(), 500).save(f'{M}/hw/hw_word_{l}.webp', quality=88)
print('ok')
