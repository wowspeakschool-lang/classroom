"""Две сцены рядом на белом поле: делим по пустой (почти белой) вертикальной полосе и
обрезаем каждую по содержимому. Запуск: python3 cut_pair.py <файл> <левая> <правая>"""
import sys, os
import numpy as np
from PIL import Image
src, L, R = sys.argv[1:4]
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(int)
ink = (a.min(2) < 235)
W = im.width
col = ink.sum(0)
lo, hi = int(W * .3), int(W * .7)
best, cur, start, mid = 0, 0, lo, W // 2
for x in range(lo, hi):
    if col[x] < 3:
        if cur == 0: start = x
        cur += 1
        if cur > best: best, mid = cur, start + cur // 2
    else:
        cur = 0
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'img')
for n, (x0, x1) in ((L, (0, mid)), (R, (mid, W))):
    sub = Image.fromarray((ink[:, x0:x1] * 255).astype('uint8')).getbbox()
    c = im.crop((x0 + sub[0] + 2, sub[1] + 2, x0 + sub[2] - 2, sub[3] - 2))
    c.save(os.path.join(out, n + '.webp'), quality=84); print(n, c.size)
