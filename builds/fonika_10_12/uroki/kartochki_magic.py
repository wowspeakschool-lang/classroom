# Карточки ДЗ урока 7 — «волшебная e»: a_e i_e o_e u_e (гласная красная, e бледная — она молчит).
# Запуск: python3 kartochki_magic.py → media/reading10/hw/hw_magic_<гласная>.webp (410×410, как буквы v2).
# Рисует браузер тем же шрифтом, что kartochki.py (Montserrat 900), фон прозрачный.
import os, io, subprocess, tempfile
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
M = os.path.join(ROOT, 'media/reading10')
V = 'aiou'
cards = ''.join(f'<div class="c" id="M{v}"><b>{v}</b><i>_</i><s>e</s></div>' for v in V)
html = f'''<html><head><style>
@font-face{{font-family:M;font-weight:900;src:url(file://{M}/fonts/montserrat-latin-900-normal.woff2)}}
body{{margin:0;background:transparent}} .c{{width:max-content;padding:0 30px;height:600px;display:flex;align-items:center;gap:6px;font:900 230px M}}
b{{color:#E5484D}} i{{font-style:normal;color:#1F1A3D}} s{{text-decoration:none;color:#B9AEE6}}
</style></head><body>{cards}</body></html>'''
tmp = tempfile.mkdtemp(); open(f'{tmp}/k.html', 'w').write(html)
open(f'{tmp}/k.js', 'w').write("""const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1600, height: 700 } });
 await pg.goto('file://' + process.argv[2] + '/k.html'); await pg.waitForTimeout(800);
 for (const id of process.argv.slice(3)) await pg.locator('#' + id).screenshot({ path: process.argv[2] + '/' + id + '.png', omitBackground: true });
 await b.close(); })();""")
subprocess.run(['node', f'{tmp}/k.js', tmp] + [f'M{v}' for v in V], check=True, cwd=tmp)
# один кегль и одна строка на все четыре карточки (иначе узкая i_e выходит крупнее)
IM = {v: Image.open(f'{tmp}/M{v}.png').convert('RGBA') for v in V}
BB = {v: im.getchannel('A').point(lambda x: 255 if x > 8 else 0).getbbox() for v, im in IM.items()}
top, bot = min(b[1] for b in BB.values()), max(b[3] for b in BB.values())
k = 410 * 0.86 / max(b[2] - b[0] for b in BB.values())
for v in V:
    im = IM[v].crop((BB[v][0], top, BB[v][2], bot)); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    bg = Image.new('RGBA', (410, 410), (0, 0, 0, 0)); bg.paste(im, ((410 - im.width) // 2, (410 - im.height) // 2), im)
    bg.save(f'{M}/hw/hw_magic_{v}.webp', quality=88)
print('ok')
