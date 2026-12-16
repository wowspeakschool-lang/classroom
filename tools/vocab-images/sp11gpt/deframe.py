"""Убирает сиреневую рамку карточек (лист 10.4 от ChatGPT): сиреневое и белое у края → прозрачно, перекадрирует."""
import sys, glob
import numpy as np
from PIL import Image
sys.path.insert(0, '..')
from lib import to_square
for p in glob.glob(f'out512/{sys.argv[1]}/*.png'):
    im = Image.open(p).convert('RGBA'); a = np.array(im).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    purple = (b > 170) & (r > 140) & (g < r - 15) & (g < b - 25)
    white = (a[..., :3].min(2) > 235)
    bad = purple | white | (a[..., 3] < 24)
    good = ~bad
    # ядро — самая большая связная область «хорошего»
    from scipy.ndimage import label, binary_opening
    lab, n = label(binary_opening(good, iterations=3))
    if n == 0: continue
    big = np.argmax(np.bincount(lab.ravel())[1:]) + 1
    ys, xs = np.where(lab == big)
    y0, y1, x0, x1 = ys.min() + 2, ys.max() - 1, xs.min() + 2, xs.max() - 1
    to_square(im.crop((x0, y0, x1, y1)), size=512, pad=12).save(p); print('ok', p)
