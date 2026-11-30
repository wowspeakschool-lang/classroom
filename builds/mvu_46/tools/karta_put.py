"""Новая карта ВУ 4–6: тропинка по порядку дом → парк → лес → космос → джунгли.
ChatGPT нарисовал лес → джунгли → космос; стираем отрезок лес–джунгли и рисуем пунктир лес–космос.
python3 builds/mvu_46/tools/karta_put.py <карта.webp|png> <выход.webp>"""
import sys, math
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
im = Image.open(sys.argv[1]).convert('RGB'); a = np.array(im).astype(float)
W, H = im.size
# 1) маска пунктира лес–джунгли: тёмно-коричневые пиксели в своём прямоугольнике
x0, y0, x1, y1 = 826, 262, 990, 392
r, g, b = a[..., 0], a[..., 1], a[..., 2]
dark = (r < 170) & (g < 110) & (b < 80) & (r > g)
box = np.zeros(dark.shape, bool); box[y0:y1, x0:x1] = True
mask = ndimage.binary_dilation(dark & box, iterations=3) & box
# дальше от креста не трогаем: красный крест и зелень не в маске
red = (r > 180) & (g < 90)
mask &= ~ndimage.binary_dilation(red, iterations=2)
# 2) заливка соседями (диффузия) — пергамент и трава продолжаются сами
known = ~mask; out = a.copy()
for _ in range(400):
    blur = ndimage.uniform_filter(out * known[..., None], size=(5, 5, 1))
    wgt = ndimage.uniform_filter(known.astype(float), size=5)[..., None]
    fill = np.where(wgt > 1e-6, blur / np.maximum(wgt, 1e-6), out)
    newk = known | (wgt[..., 0] > 0.2)
    out = np.where(known[..., None], out, np.where(newk[..., None], fill, out))
    known = newk
    if known.all(): break
# лёгкий шум, чтобы залитое место не было гладким пятном
noise = np.random.default_rng(1).normal(0, 2.0, out.shape)
out = np.where(mask[..., None], np.clip(out + noise, 0, 255), a)
img = Image.fromarray(out.astype(np.uint8))
# 3) новый пунктир лес → космос, тем же цветом и толщиной
col = tuple(int(v) for v in np.median(a[dark & box], axis=0))
d = ImageDraw.Draw(img)
P0, P1, P2 = (985, 505), (820, 600), (640, 512)
pts = [((1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * P1[0] + t * t * P2[0], (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * P1[1] + t * t * P2[1]) for t in [i / 400 for i in range(401)]]
L = [0]
for i in range(1, len(pts)): L.append(L[-1] + math.dist(pts[i - 1], pts[i]))
dash, gap, w = 24, 17, 9
s = 6
while s < L[-1] - 6:
    seg = [p for p, l in zip(pts, L) if s <= l <= s + dash]
    if len(seg) > 1: d.line(seg, fill=col, width=w, joint='curve'); [d.ellipse([q[0] - w / 2, q[1] - w / 2, q[0] + w / 2, q[1] + w / 2], fill=col) for q in (seg[0], seg[-1])]
    s += dash + gap
img.save(sys.argv[2], quality=88, method=6); print('цвет пунктира', col)
