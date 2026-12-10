# Нарезка листов Анны (прозрачный фон) на отдельные предметы: компоненты по альфе, сортировка по рядам.
import sys, os, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
src, dst, names = sys.argv[1], sys.argv[2], sys.argv[3].split(',')
os.makedirs(dst, exist_ok=True)
im = Image.open(src).convert('RGBA'); a = np.asarray(im)
m = a[..., 3] > 25
md = ndimage.binary_dilation(m, iterations=int(os.environ.get("DIL","6")))
lab, n = ndimage.label(md)
objs = ndimage.find_objects(lab)
H, W = m.shape
boxes = []
for i, sl in enumerate(objs):
    area = (m & (lab == i + 1)).sum()
    if area < float(os.environ.get("MINA","0.002")) * H * W: continue
    boxes.append((sl[0].start, sl[0].stop, sl[1].start, sl[1].stop, i + 1))
# ряды: по центру Y
boxes.sort(key=lambda b: (b[0] + b[1]) / 2)
rows = []
for b in boxes:
    cy = (b[0] + b[1]) / 2
    if rows and abs(cy - rows[-1][0]) < H * 0.18: rows[-1][1].append(b)
    else: rows.append([cy, [b]])
order = [b for r in rows for b in sorted(r[1], key=lambda b: b[2])]
print(src, 'найдено', len(order), 'ждали', len(names))
for name, (y0, y1, x0, x1, k) in zip(names, order):
    sub = a[y0:y1, x0:x1].copy()
    sub[..., 3] = np.where(lab[y0:y1, x0:x1] == k, sub[..., 3], 0)
    ys, xs = np.nonzero(sub[..., 3] > 8)
    sub = sub[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    h, w = sub.shape[:2]; pad = int(max(h, w) * 0.06)
    out = Image.new('RGBA', (w + 2 * pad, h + 2 * pad), (0, 0, 0, 0))
    out.paste(Image.fromarray(sub), (pad, pad))
    if max(out.size) > 800: out.thumbnail((800, 800), Image.LANCZOS)
    out.save(os.path.join(dst, name + '.webp'), quality=88)
    print(' ', name, out.size)
