"""«Найди отличия»: вертикальный дом Анны (src_d1_house_vert) → diff_a.webp (как есть) и diff_b.webp (7 отличий).
Отличия: диван синий, нет луны, бант на крыше зелёный, коврик у двери синий, утёнок в спальне, шарик в гостиной, телефон на кухонном столе.
Координаты отличий (центр, % картинки) печатаются — их же берёт урок (DIFF_SPOTS)."""
import os
import numpy as np
from PIL import Image, ImageFilter
D = os.path.dirname(os.path.abspath(__file__))
M = os.path.abspath(D + '/../../../../media/newyear/10-12')
src = Image.open(D + '/src_d1_house_vert.webp').convert('RGB')
W0, H0 = src.size
a = src.copy()
b = np.array(src).astype(np.float32)
hsv = np.array(src.convert('HSV')).astype(np.int16)


def box(x1, y1, x2, y2):
    return int(W0 * x1 / 100), int(H0 * y1 / 100), int(W0 * x2 / 100), int(H0 * y2 / 100)


def recolor(x1, y1, x2, y2, hue):
    """reds (and pinks) inside the box get a new hue; brightness stays"""
    l, t, r, bt = box(x1, y1, x2, y2)
    h = hsv[t:bt, l:r]
    red = ((h[..., 0] < 14) | (h[..., 0] > 238)) & (h[..., 1] > 95) & (h[..., 2] > 40)
    reg = Image.fromarray(np.array(src)[t:bt, l:r]).convert('HSV')
    hh = np.array(reg)
    hh[..., 0] = np.where(red, hue, hh[..., 0])
    rgb = np.array(Image.fromarray(hh, 'HSV').convert('RGB')).astype(np.float32)
    m = np.array(Image.fromarray((red * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[..., None] / 255
    b[t:bt, l:r] = b[t:bt, l:r] * (1 - m) + rgb * m


recolor(13, 49, 36, 58.3, 160)      # the red sofa → blue
recolor(47.5, 7, 56.5, 13.5, 85)      # the red bow on the roof → green
recolor(16.5, 81, 36.5, 86, 160)      # the rug by the door → blue
B = Image.fromarray(b.clip(0, 255).astype(np.uint8))
# the moon: covered with the night sky from just below it
l, t, r, bt = box(83.5, 2.2, 95.5, 10.8)
patch = src.crop((l, bt + 4, r, bt + 4 + (bt - t)))
mask = Image.new('L', (r - l, bt - t), 0)
from PIL import ImageDraw
ImageDraw.Draw(mask).ellipse((2, 2, r - l - 2, bt - t - 2), fill=255)
B.paste(patch, (l, t), mask.filter(ImageFilter.GaussianBlur(4)))


def add(name, cx, cy, w):
    it = Image.open(M + '/' + name + '.webp').convert('RGBA')
    bb = it.getbbox(); it = it.crop(bb)
    ww = int(W0 * w / 100); hh = int(it.height * ww / it.width)
    it = it.resize((ww, hh), Image.LANCZOS)
    B.paste(it, (int(W0 * cx / 100 - ww / 2), int(H0 * cy / 100 - hh)), it)
    return cx, cy - hh / H0 * 50


spots = [(25, 54), (89.5, 6.5), (52, 10), (26.5, 83.5)]
spots.append(add('w_toy', 46, 37.2, 6.5))          # a duck on the bedroom floor
spots.append(add('w_balloon', 69, 57, 5.5))        # a balloon in the living room
spots.append(add('w_phone', 60, 77.2, 7))          # a phone on the kitchen table
for im, n in [(a, 'diff_a'), (B, 'diff_b')]:
    im = im.resize((900, int(900 * H0 / W0)), Image.LANCZOS)
    im.save(M + '/' + n + '.webp', quality=86, method=6)
print('DIFF_SPOTS=' + str([[round(x, 1), round(y, 1)] for x, y in spots]))
