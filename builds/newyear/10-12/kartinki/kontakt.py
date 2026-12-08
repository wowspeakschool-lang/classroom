"""Контактные листы New Year 10–12: не больше 3 в ряд, клетка 520 px, серый фон (прозрачное видно), подпись под картинкой."""
import os, sys, glob
from PIL import Image, ImageDraw, ImageFont
D = os.path.abspath(os.path.dirname(__file__) + '/../../../../media/newyear/10-12')
OUT = sys.argv[1]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 26)
items = sorted(p for p in glob.glob(D + '/*.webp') if not os.path.basename(p).startswith('s'))
scenes = sorted((p for p in glob.glob(D + '/s*.webp')), key=lambda p: int(os.path.basename(p)[1:].split('_')[0]))


def sheet(paths, cols, cw, ch, fn):
    rows = (len(paths) + cols - 1) // cols
    W, H = cols * cw + (cols + 1) * 20, rows * (ch + 50) + (rows + 1) * 20
    S = Image.new('RGB', (W, H), 'white'); dr = ImageDraw.Draw(S)
    for i, p in enumerate(paths):
        x = 20 + (i % cols) * (cw + 20); y = 20 + (i // cols) * (ch + 70)
        dr.rectangle([x, y, x + cw, y + ch], fill=(214, 214, 214))
        im = Image.open(p).convert('RGBA'); im.thumbnail((cw, ch))
        S.paste(im, (x + (cw - im.width) // 2, y + (ch - im.height) // 2), im)
        dr.text((x + 6, y + ch + 8), os.path.basename(p)[:-5], fill='black', font=F)
    S.save(fn)


n = 0
for k in range(0, len(items), 17):
    n += 1; sheet(items[k:k + 17], 3, 520, 520, f'{OUT}/list{n}.png')
for k in range(0, len(scenes), 6):
    n += 1; sheet(scenes[k:k + 6], 2, 800, 450, f'{OUT}/list{n}.png')
print(n, len(items), len(scenes))
