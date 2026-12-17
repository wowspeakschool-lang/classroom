"""Стирает рамки-линии листа: строки/столбцы, где тёмного больше 45%, ±3 px → белые. python3 unframe.py in out"""
import sys, numpy as np
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGBA'); a = np.array(im).astype(int)
al = a[..., 3:4] / 255; rgb = (a[..., :3] * al + 255 * (1 - al))
dark = rgb.max(2) < 140
H, W = dark.shape
out = rgb.copy()
for y in np.where(dark.mean(1) > 0.45)[0]: out[max(0, y - 3):y + 4] = 255
for x in np.where(dark.mean(0) > 0.45)[0]: out[:, max(0, x - 3):x + 4] = 255
# короткие рамки карточек: столбцы, где тёмное идёт сплошной полосой длиннее 40% высоты
for x in range(W):
    col = dark[:, x]; run = best = 0
    for v in col:
        run = run + 1 if v else 0; best = max(best, run)
    if best > 0.4 * H: out[:, max(0, x - 3):x + 4] = 255
for y in range(H):
    row = dark[y]; run = best = 0
    for v in row:
        run = run + 1 if v else 0; best = max(best, run)
    if best > 0.15 * W: out[max(0, y - 3):y + 4] = 255
Image.fromarray(out.astype('uint8')).save(sys.argv[2])
