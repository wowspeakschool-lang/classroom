# Карточки ДЗ уроков 8–9 — «двойные коды»: сочетание крупно (красное, в рамке — как склеенные значки в уроке)
# и слово-опора под ним. Запуск: python3 kartochki_dg.py → media/reading10/hw/hw_dg_<звук>.webp (410×410).
# Рисует браузер тем же шрифтом, что kartochki.py (Montserrat 900), фон прозрачный.
import os, subprocess, tempfile
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
M = os.path.join(ROOT, 'media/reading10')
CARDS = [('sh', 'sh', 'ship'), ('ch', 'ch', 'chips'), ('th_thin', 'th', 'thumb'), ('th_this', 'th', 'this'),
         ('ee', 'ee', 'tree'), ('oo_moon', 'oo', 'moon'), ('oo_book', 'oo', 'book'), ('ar', 'ar', 'car')]
red = lambda g, w: w.replace(g, f'<b>{g}</b>', 1)
cards = ''.join(f'<div class="c" id="D{f}"><div class="g">{g}</div><div class="w">{red(g, w)}</div></div>' for f, g, w in CARDS)
html = f'''<html><head><style>
@font-face{{font-family:M;font-weight:900;src:url(file://{M}/fonts/montserrat-latin-900-normal.woff2)}}
body{{margin:0;background:transparent;font-variant-ligatures:none}}
.c{{width:600px;height:600px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px}}
.g{{font:900 200px/1 M;color:#E5484D;border:12px solid #6A4DF4;border-radius:44px;padding:6px 34px 26px}}
.w{{font:900 104px/1 M;color:#1F1A3D}} .w b{{color:#E5484D}}
</style></head><body>{cards}</body></html>'''
tmp = tempfile.mkdtemp(); open(f'{tmp}/k.html', 'w').write(html)
open(f'{tmp}/k.js', 'w').write("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1600, height: 700 } });
 await pg.goto('file://' + process.argv[2] + '/k.html'); await pg.waitForTimeout(800);
 for (const id of process.argv.slice(3)) await pg.locator('#' + id).screenshot({ path: process.argv[2] + '/' + id + '.png', omitBackground: true });
 await b.close(); })();""")
subprocess.run(['node', f'{tmp}/k.js', tmp] + [f'D{f}' for f, _, _ in CARDS], check=True, cwd=tmp)
for f, _, _ in CARDS:
    im = Image.open(f'{tmp}/D{f}.png').convert('RGBA').resize((410, 410), Image.LANCZOS)
    im.save(f'{M}/hw/hw_dg_{f}.webp', quality=88)
print('ok')
