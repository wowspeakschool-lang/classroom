"""Детали снеговика для конструктора (New Year 4-6): лицо без глаз и рта,
глаза (3), рты (3), руки (3 набора). Рисует PIL, координаты — в пикселях
базовой картинки 975x1508. Печатает JSON с прямоугольниками {l,t,w} для parts.js.
Запуск: python3.13 builds/newyear/4-6/snegovik/detali.py"""
import json, math, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
M = R + '/media/newyear/4-6/'
K = 4  # supersample

# 1) лицо без глаз и рта
im = Image.open(M + 'snowman_base.webp').convert('RGBA'); a = np.array(im)
rgb = a[:, :, :3].copy(); lum = rgb.mean(axis=2)
mask = np.zeros(lum.shape, np.uint8)
y0, y1, x0, x1 = 230, 450, 330, 660
mask[y0:y1, x0:x1] = (lum[y0:y1, x0:x1] < 150).astype(np.uint8) * 255
mask = cv2.dilate(mask, np.ones((9, 9), np.uint8))
out = cv2.cvtColor(cv2.inpaint(cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR), mask, 21, cv2.INPAINT_TELEA), cv2.COLOR_BGR2RGB)
bl = cv2.GaussianBlur(out, (0, 0), 6); m3 = (cv2.GaussianBlur(mask, (0, 0), 4) / 255.0)[:, :, None]
out = (out * (1 - m3) + bl * m3).astype(np.uint8)
Image.fromarray(np.dstack([out, a[:, :, 3]])).save(M + 'snowman_noface.webp', quality=90)

INK = (28, 26, 36, 255)
def canvas(w, h): return Image.new('RGBA', (w * K, h * K), (0, 0, 0, 0))
def fin(c, name, l, t):
    c = c.resize((c.width // K, c.height // K), Image.LANCZOS)
    bb = c.split()[3].getbbox(); c = c.crop(bb)
    c.save(M + name + '.webp', quality=92)
    return {'l': l + bb[0], 't': t + bb[1], 'w': c.width}

def coal_eye(d, cx, cy, r):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=INK)
    d.ellipse((cx - r * .55, cy - r * .62, cx - r * .05, cy - r * .12), fill=(255, 255, 255, 255))
    d.ellipse((cx + r * .25, cy + r * .2, cx + r * .48, cy + r * .43), fill=(255, 255, 255, 200))

box = {}
EL, ER, EY = 405, 580, 290   # центры глаз на исходной картинке
L0, T0, W0, H0 = 340, 220, 310, 140   # холст для глаз (в пикселях базы)
def eyes(name, draw):
    c = canvas(W0, H0); d = ImageDraw.Draw(c); draw(d, lambda x: (x - L0) * K, lambda y: (y - T0) * K)
    box[name] = fin(c, name, L0, T0)
eyes('sm_eyes_coal', lambda d, X, Y: [coal_eye(d, X(x), Y(EY), 33 * K) for x in (EL, ER)])
eyes('sm_eyes_big', lambda d, X, Y: [coal_eye(d, X(x), Y(EY - 4), 44 * K) for x in (EL - 6, ER + 6)])
def happy(d, X, Y):
    for x in (EL, ER):
        d.arc((X(x - 42), Y(EY - 24), X(x + 42), Y(EY + 50)), 195, 345, fill=INK, width=20 * K)
        for e in (195, 345):
            ex = X(x) + math.cos(math.radians(e)) * 42 * K; ey = Y(EY + 13) + math.sin(math.radians(e)) * 37 * K
            d.ellipse((ex - 10 * K, ey - 10 * K, ex + 10 * K, ey + 10 * K), fill=INK)
eyes('sm_eyes_happy', happy)

MY = 400
L1, T1, W1, H1 = 330, 330, 330, 150
def mouth(name, draw):
    c = canvas(W1, H1); d = ImageDraw.Draw(c); draw(d, lambda x: (x - L1) * K, lambda y: (y - T1) * K)
    box[name] = fin(c, name, L1, T1)
def dots(d, X, Y):
    for i in range(7):
        t = (i - 3) / 3; x = 492 + t * 112; y = MY - 12 + (1 - t * t) * 40 - 0 * t
        r = 11 if i in (0, 6) else 12
        d.ellipse((X(x - r), Y(y - r), X(x + r), Y(y + r)), fill=INK)
mouth('sm_mouth_dots', dots)
def openm(d, X, Y):
    d.chord((X(420), Y(MY - 20), X(565), Y(MY + 80)), 0, 180, fill=INK)
    d.chord((X(455), Y(MY + 34), X(530), Y(MY + 78)), 180, 360, fill=(232, 80, 90, 255))
    d.chord((X(420), Y(MY - 20), X(565), Y(MY + 80)), 0, 180, outline=INK, width=6 * K)
mouth('sm_mouth_open', openm)
def small(d, X, Y):
    d.arc((X(420), Y(MY - 50), X(565), Y(MY + 40)), 30, 150, fill=INK, width=16 * K)
    for e in (30, 150):
        ex = X(492.5) + math.cos(math.radians(e)) * 72.5 * K; ey = Y(MY - 5) + math.sin(math.radians(e)) * 45 * K
        d.ellipse((ex - 8 * K, ey - 8 * K, ex + 8 * K, ey + 8 * K), fill=INK)
mouth('sm_mouth_small', small)

# 3) руки: варежки и машущие
arm = Image.open(M + 'sm_arm_left.webp').convert('RGBA')   # 315x228, корень справа ~ (290,185)
def mitten(base, tip):  # варежка на конце ветки
    c = base.resize((base.width * K, base.height * K), Image.LANCZOS); d = ImageDraw.Draw(c)
    x, y = tip[0] * K, tip[1] * K; s = 2 * K
    red, dark, cuff = (220, 48, 52, 255), (150, 24, 30, 255), (250, 250, 255, 255)
    d.rounded_rectangle((x - 40 * s, y - 30 * s, x + 18 * s, y + 30 * s), 26 * s, fill=red, outline=dark, width=5 * s)
    d.ellipse((x - 20 * s, y - 50 * s, x + 6 * s, y - 14 * s), fill=red, outline=dark, width=5 * s)   # большой палец
    d.rounded_rectangle((x + 8 * s, y - 32 * s, x + 30 * s, y + 32 * s), 10 * s, fill=cuff, outline=(170, 175, 210, 255), width=4 * s)
    d.ellipse((x - 28 * s, y - 16 * s, x - 14 * s, y - 2 * s), fill=(255, 255, 255, 120))
    return c.resize(base.size, Image.LANCZOS)
pad = Image.new('RGBA', (arm.width + 90, arm.height + 90), (0, 0, 0, 0)); pad.alpha_composite(arm, (90, 45))
m = mitten(pad, (90 + 30, 45 + 60))
m.save(M + 'sm_arm_left_mitten.webp', quality=92); m.transpose(Image.FLIP_LEFT_RIGHT).save(M + 'sm_arm_right_mitten.webp', quality=92)
# машущая: поворот вокруг корня вверх
big = Image.new('RGBA', (arm.width, arm.height + 170), (0, 0, 0, 0)); big.alpha_composite(arm, (0, 170))
up = big.rotate(-32, resample=Image.BICUBIC, center=(290, 170 + 185))
up.save(M + 'sm_arm_left_up.webp', quality=92); up.transpose(Image.FLIP_LEFT_RIGHT).save(M + 'sm_arm_right_up.webp', quality=92)
print(json.dumps(box))
