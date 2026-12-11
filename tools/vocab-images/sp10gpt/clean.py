"""Чистка нарезки: выкидывает мелкие куски (точки от подписей, полоски соседних картинок у края) и перекадрирует.
python3 clean.py — по всем out512/*/*.png. Переприменяемый."""
import glob, sys
import numpy as np
from PIL import Image
from scipy.ndimage import label, binary_dilation
sys.path.insert(0, '..')
from lib import to_square
n = 0
def edge_cut(a):
    """Полоска у левого/правого края или крошки снизу, отделённые почти пустой полосой."""
    m = a[..., 3] > 24; ys, xs = np.where(m)
    if not len(xs): return False
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    W, H = x1 - x0, y1 - y0; ch = False
    cols = m[y0:y1, x0:x1].sum(0); rows = m[y0:y1, x0:x1].sum(1)
    for side in (0, 1):
        c = cols if side == 0 else cols[::-1]
        lim = int(W * 0.22)
        gap = [i for i in range(3, lim) if c[i] <= max(2, 0.03 * H)]
        if gap and c[:gap[0]].sum() < 0.12 * cols.sum():
            g = gap[-1] if side == 0 else gap[-1]
            if side == 0: a[:, :x0 + g, 3] = 0
            else: a[:, x1 - g:, 3] = 0
            ch = True
    r = rows[::-1]; lim = int(H * 0.08)
    gap = [i for i in range(1, lim) if r[i] <= max(1, 0.01 * W)]
    if gap and r[:gap[0]].sum() < 0.01 * rows.sum():
        a[y1 - gap[-1]:, :, 3] = 0; ch = True
    return ch

for p in glob.glob('out512/*/*.png'):
    im = Image.open(p).convert('RGBA'); a = np.array(im)
    if edge_cut(a):
        m2 = a[..., 3] > 24; yy, xx = np.where(m2)
        im = Image.fromarray(a).crop((xx.min(), yy.min(), xx.max() + 1, yy.max() + 1))
        to_square(im, size=512, pad=12).save(p); a = np.array(Image.open(p).convert('RGBA'))
    m = a[..., 3] > 24
    if not m.any(): continue
    lab, k = label(binary_dilation(m, iterations=2))
    if k < 2: continue
    sizes = np.bincount(lab[m].ravel(), minlength=k + 1); sizes[0] = 0
    big = sizes.argmax(); ys, xs = np.where(lab == big)
    x0, x1 = xs.min(), xs.max()
    keep = np.zeros(k + 1, bool); keep[big] = True
    for c in range(1, k + 1):
        if c == big: continue
        cy, cx = np.where(lab == c)
        inside = cx.min() >= x0 - 4 and cx.max() <= x1 + 4
        keep[c] = sizes[c] >= 0.15 * sizes[big] or (inside and sizes[c] >= 0.01 * sizes[big] and cy.max() < ys.max() + 6)
    if keep[1:].all(): continue
    a[..., 3] = np.where(keep[lab] & m, a[..., 3], 0)
    m2 = a[..., 3] > 24; yy, xx = np.where(m2)
    crop = Image.fromarray(a).crop((xx.min(), yy.min(), xx.max() + 1, yy.max() + 1))
    to_square(crop, size=512, pad=12).save(p); n += 1
print('cleaned', n)

# ручные обрезки (доля кадра 512): {"tag/файл": [слева, справа, снизу]}
import json, os
MAN = json.load(open('clean_manual.json')) if os.path.exists('clean_manual.json') else {}
for k, (l, r, b) in [x for ps in MAN.values() for x in ps.items()]:
    p = f'out512/{k}'
    if not os.path.exists(p): continue
    a = np.array(Image.open(p).convert('RGBA'))
    if l: a[:, :int(512 * l), 3] = 0
    if r: a[:, 512 - int(512 * r):, 3] = 0
    if b: a[512 - int(512 * b):, :, 3] = 0
    yy, xx = np.where(a[..., 3] > 24)
    to_square(Image.fromarray(a).crop((xx.min(), yy.min(), xx.max() + 1, yy.max() + 1)), size=512, pad=12).save(p)
print('manual', len(MAN))
