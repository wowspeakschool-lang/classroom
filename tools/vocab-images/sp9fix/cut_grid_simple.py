"""Ровная сетка R×C: python3 cut_grid_simple.py <лист.png> <msg> <k> <R> <C> [inset]
Подпись — нижний сегмент ячейки; фон — светлое бесцветное, связанное с краем ячейки."""
import sys, json, os
import numpy as np
from PIL import Image
from scipy.ndimage import label
sys.path.insert(0, '..')
from lib import fname, to_square
p, msg, k, R = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]); CS = [int(c) for c in sys.argv[5].split(',')]; CS = CS * R if len(CS) == 1 else CS
ins = int(sys.argv[6]) if len(sys.argv) > 6 else 4
terms = [s for s in json.load(open('all_sheets.json')) if s['msg'] == msg and s['k'] == k][0]['terms']
im = Image.open(p).convert('RGBA'); a = np.array(im).astype(int)
al = a[..., 3:4] / 255; rgb = a[..., :3] * al + 255 * (1 - al)
H, W = rgb.shape[:2]; out = f'out512/{msg}_{k}'; os.makedirs(out, exist_ok=True)
def segs(prof, gap):
    o, s, last = [], None, -99
    for i, v in enumerate(prof):
        if v:
            if s is None: s = i
            elif i - last > gap: o.append((s, last + 1)); s = i
            last = i
    if s is not None: o.append((s, last + 1))
    return o
for r in range(R):
    C = CS[r]
    for c in range(C):
        t = terms[sum(CS[:r]) + c]
        y0, y1 = H * r // R + ins, H * (r + 1) // R - ins; x0, x1 = W * c // C + ins, W * (c + 1) // C - ins
        cell = rgb[y0:y1, x0:x1]
        light = (cell.min(2) > 215) & (cell.max(2) - cell.min(2) < 18)
        lab, _ = label(light); h, w = light.shape
        edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
        bg = np.isin(lab, list(edge)); fg = ~bg
        # подпись: последний сегмент строк, где «рисунок» — только тёмный текст
        dark = cell.max(2) < 90
        rows = segs(fg.sum(1) > 2, 6)
        cap = rows[-1] if rows else None
        if cap and (cap[1] - cap[0]) < 0.25 * h and ((cell[cap[0]:cap[1]].max(2)-cell[cap[0]:cap[1]].min(2))[fg[cap[0]:cap[1]]] < 40).mean() > 0.9:
            fg[cap[0]:] = False
        else:
            ch = (cell.max(2) - cell.min(2)) >= 40
            colored = np.where((fg & ch).sum(1) > 3)[0]
            yb = colored.max() + 4
            if h - yb < 0.3 * h: fg[yb:] = False
            print('fallback cap', msg, k, t, h - yb)
        cf = float(os.environ.get('CAPFRAC', '0'))
        if cf: fg[int(h * cf):] = False
        ys, xs = np.where(fg)
        crop = np.dstack([cell, np.where(fg, 255, 0)]).astype('uint8')[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        to_square(Image.fromarray(crop, 'RGBA'), size=512, pad=12).save(f'{out}/{fname(t)[:-4] + ("_" + str(terms[:sum(CS[:r]) + c].count(t) + 1) if terms.count(t) > 1 else "")}.png')
print('ok', msg, k)
