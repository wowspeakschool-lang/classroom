"""Ручная нарезка листа по заданным подписям: python3 cut_manual.py <лист.png> <tag> '<json: [[терм,x0,y0,x1,y1],...] по рядам>'
Рисунок над подписью, между серединами соседних подписей ряда; ряды — списки."""
import sys, os, json
import numpy as np
from PIL import Image
sys.path.insert(0, '..')
from lib import fname, to_square
path, tag, rows = sys.argv[1], sys.argv[2], json.loads(sys.argv[3])
im = Image.open(path).convert('RGBA'); a = np.array(im); W = im.size[0]
wb = Image.new('RGBA', im.size, (255,)*4); wb.alpha_composite(im); c = np.array(wb.convert('RGB')).astype(int)
content = (a[..., 3] > 24) & ~((c.min(2) > 200) & (c.max(2) - c.min(2) < 16))
out = f'out512/{tag}'; os.makedirs(out, exist_ok=True); prev = 0
for r in rows:
    top = min(x[2] for x in r) - 3
    for j, (t, x0, y0, x1, y1) in enumerate(r):
        xl = 0 if j == 0 else (r[j-1][3] + x0) // 2
        xr = W if j == len(r) - 1 else (x1 + r[j+1][1]) // 2
        sub = content[prev:top, xl:xr]
        cols = list(sub.sum(0) > 3) + [False]; segs = []; st = None
        for i, v in enumerate(cols):
            if v and st is None: st = i
            if not v and st is not None: segs.append((st, i)); st = None
        wmax = max(q[1] - q[0] for q in segs)
        keep = [q for q in segs if q[1] - q[0] >= 0.25 * wmax]
        b0, b1 = min(q[0] for q in keep), max(q[1] for q in keep); sub = sub[:, b0:b1]
        ys = np.where(sub.sum(1) > 3)[0]; xs = np.arange(b0, b1)
        crop = im.crop((xl + xs[0], prev + ys[0], xl + xs[-1] + 1, prev + ys[-1] + 1))
        to_square(crop, size=512, pad=12).save(f'{out}/{fname(t)}')
    prev = max(x[4] for x in r) + 3
print('ok', tag)
