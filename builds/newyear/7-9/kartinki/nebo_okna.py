"""Небо над улицей «Окон»: продолжает верхний край street_closed вверх, чтобы на широком
экране не было тёмной полосы. Каждый столбец начинается ровно цветом верхней строки
картинки (шов не виден) и плавно темнеет кверху; сверху — редкие звёзды."""
import random, sys
from PIL import Image, ImageFilter
R = sys.argv[1] if len(sys.argv) > 1 else 'media/newyear/7-9/'
src = Image.open(R + 'street_closed.webp').convert('RGB')
W, H = src.size; SH = 900
top = src.crop((0, 1, W, 4)).resize((W, 1), Image.BOX)
row = [top.getpixel((x, 0)) for x in range(W)]
soft = top.resize((W // 40, 1), Image.BOX).resize((W, 1), Image.BICUBIC).filter(ImageFilter.GaussianBlur(20))
rows = [soft.getpixel((x, 0)) for x in range(W)]
dark = (12, 17, 64)
sky = Image.new('RGB', (W, SH))
px = sky.load()
for y in range(SH):
    t = (SH - 1 - y) / (SH - 1)          # 0 at the seam (bottom), 1 at the top
    k = min(1, t * 1.6) ** 1.2
    for x in range(W):
        m = min(1, (SH - 1 - y) / 70)      # exact edge colour at the seam, smooth higher up
        c = tuple(row[x][i] + (rows[x][i] - row[x][i]) * m for i in range(3))
        px[x, y] = tuple(int(c[i] + (dark[i] - c[i]) * k) for i in range(3))

random.seed(7)
from PIL import ImageDraw
d = ImageDraw.Draw(sky)
for _ in range(140):
    x, y = random.randrange(W), random.randrange(SH - 40)
    r = random.choice([1, 1, 1, 1.5, 2])
    a = random.randint(150, 255)
    d.ellipse((x - r, y - r, x + r, y + r), fill=(a, a, min(255, a + 10)))
for _ in range(6):
    x, y = random.randrange(60, W - 60), random.randrange(40, SH - 120)
    d.line((x - 7, y, x + 7, y), fill=(255, 255, 255)); d.line((x, y - 7, x, y + 7), fill=(255, 255, 255))
sky.save(R + 'street_sky.webp', quality=86)
print(sky.size)
