"""Нарезка листов с прозрачным фоном (ChatGPT): python3 cut_alpha.py <лист> <картинка> ...
Ряды — по пустым строкам альфы (рисунок, под ним подпись); столбцы — куски рисунка
приписываются к ближайшей подписи. Подпись отрезается. Выход: out512/<лист>/<слово>.png, 512×512 RGBA."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, '..')
from lib import fname, to_square
from sheets import S

def segs(prof, gap):
    out, s, last = [], None, -10**9
    for i, v in enumerate(prof):
        if v:
            if s is None: s = i
            elif i - last > gap: out.append((s, last + 1)); s = i
            last = i
    if s is not None: out.append((s, last + 1))
    return out

def cut(n, path):
    im = Image.open(path).convert('RGBA'); a = np.array(im)[..., 3] > 24
    items = S[n - 1][2]
    bands = segs(a.sum(1) > 2, 1)
    # подписи — низкие полосы; рисунок — всё между подписями
    caps = [b for b in bands if b[1] - b[0] < 90]
    rows, top = [], 0
    for c in caps:
        rows.append(((top, c[0]), c)); top = c[1]
    k, os_ = 0, f'out512/{n}'; os.makedirs(os_, exist_ok=True)
    for (y0, y1), (c0, c1) in rows:
        cs = segs(a[c0:c1].sum(0) > 0, 45)   # подписи одного ряда
        centers = [(s + e) / 2 for s, e in cs]
        parts = segs(a[y0:y1].sum(0) > 0, 3)
        boxes = [[10**9, -1] for _ in cs]
        for s, e in parts:
            j = min(range(len(cs)), key=lambda j: abs((s + e) / 2 - centers[j]))
            boxes[j][0] = min(boxes[j][0], s); boxes[j][1] = max(boxes[j][1], e)
        for (x0, x1) in boxes:
            term, cap, _ = items[k]; k += 1
            crop = im.crop((x0, y0, x1, y1)); bb = crop.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
            to_square(crop.crop(bb), size=512, pad=12).save(f'{os_}/{fname(cap)}')
            print(n, cap, (x0, y0, x1, y1))
    assert k == len(items), (n, k, len(items))

a = sys.argv[1:]
for i in range(0, len(a), 2): cut(int(a[i]), a[i + 1])
