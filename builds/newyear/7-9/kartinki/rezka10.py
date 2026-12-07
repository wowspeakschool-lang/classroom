"""Снеговик-проводник с ножками (три позы) и одна снежинка — листы Анны 04.12.2026."""
from PIL import Image
K = 'builds/newyear/7-9/kartinki/'; M = 'media/newyear/7-9/'
def tight(im, pad=0.06):
    bb = im.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    im = im.crop(bb); w, h = im.size; p = int(max(w, h) * pad)
    out = Image.new('RGBA', (w + 2 * p, h + 2 * p), (0, 0, 0, 0)); out.paste(im, (p, p)); return out
sheet = Image.open(K + 'src_guide_feet.webp').convert('RGBA')
a = sheet.getchannel('A'); W, H = sheet.size
cols = [any(a.getpixel((x, y)) > 24 for y in range(0, H, 3)) for x in range(W)]
runs = []; x = 0
while x < W:
    if cols[x]:
        s = x
        while x < W and cols[x]: x += 1
        runs.append((s, x))
    x += 1
runs = [r for r in runs if r[1] - r[0] > 80]
print('runs', runs)
for (s, e), name in zip(runs, ['guide_wave_f', 'guide_point_f', 'guide_jump_f']):
    im = tight(sheet.crop((max(0, s - 2), 0, min(W, e + 2), H)))
    im.save(M + name + '.webp', quality=88); print(name, im.size)
sf = tight(Image.open(K + 'src_snowflake.webp').convert('RGBA'), 0.08)
sf.thumbnail((700, 700)); sf.save(M + 'w_snowflake.webp', quality=88); print('w_snowflake', sf.size)
