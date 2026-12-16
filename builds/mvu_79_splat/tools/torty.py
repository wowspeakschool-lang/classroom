"""Квиз 1: ровно девятнадцать тортов (5+5+5+4) на полках кондитерской — счёт генератору не доверяем."""
from PIL import Image, ImageDraw, ImageFilter
W = 1254; img = Image.new('RGB', (W, W), (255, 236, 214)); d = ImageDraw.Draw(img)
for y in range(0, W, 60):                      # обои в полоску
    d.rectangle([0, y, W, y + 30], fill=(255, 228, 204))
cake = Image.open('media/mvu_79_splat/obj/cake.webp').convert('RGBA')
rows = [5, 5, 5, 4]; ch = 200; top = 120; gap = 285
for r, n in enumerate(rows):
    y = top + r * gap
    d.rounded_rectangle([60, y + ch - 6, W - 60, y + ch + 26], 10, fill=(176, 112, 64), outline=(120, 70, 36), width=4)  # полка
    c = cake.resize((int(cake.width * ch / cake.height), ch), Image.LANCZOS)
    step = (W - 140) / 5; x0 = 70 + (5 - n) * step / 2
    for i in range(n):
        x = int(x0 + i * step + (step - c.width) / 2)
        img.paste(c, (x, y + 8), c)
img.save('media/mvu_79_splat/quiz/q1_cakes.webp', quality=88, method=6)
print('19 =', sum(rows))
