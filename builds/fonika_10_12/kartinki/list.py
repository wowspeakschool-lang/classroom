import sys, os
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1], sys.argv[2]; per = int(sys.argv[3]) if len(sys.argv) > 3 else 12
fs = sorted(f for f in os.listdir(src) if f.endswith('.webp'))
font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 30)
C, L = 520, 50
for s in range(0, len(fs), per):
    part = fs[s:s + per]; rows = (len(part) + 2) // 3
    sheet = Image.new('RGB', (3 * C, rows * (C + L)), '#EFE6D3')
    d = ImageDraw.Draw(sheet)
    for i, f in enumerate(part):
        x, y = (i % 3) * C, (i // 3) * (C + L)
        # шахматка показывает прозрачность
        for yy in range(0, C - 20, 20):
            for xx in range(0, C - 20, 20):
                if (xx // 20 + yy // 20) % 2: d.rectangle([x + 10 + xx, y + 10 + yy, x + 29 + xx, y + 29 + yy], fill='#E2D6BD')
        im = Image.open(os.path.join(src, f)).convert('RGBA'); im.thumbnail((C - 40, C - 40))
        sheet.paste(im, (x + (C - im.width) // 2, y + (C - im.height) // 2), im)
        d.text((x + 14, y + C + 6), f[:-5], fill='#1F3352', font=font)
    sheet.save(f'{out}_{s // per + 1}.png')
