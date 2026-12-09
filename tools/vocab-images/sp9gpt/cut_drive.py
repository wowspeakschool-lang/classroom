"""Нарезка листов ChatGPT из Диска (папка «тренажер»): python3 cut_drive.py
Карта: drive_map.json {файл: [msg, k]}; слова — all_sheets.json. Маска: альфа, иначе «не белое».
Ряды — по полосам подписей; столбцы — куски рисунка к ближайшей подписи. Выход out512/<msg>_<k>[_vN]/<слово>.png"""
import os, sys, json
import numpy as np
from PIL import Image
sys.path.insert(0, '..')
from lib import fname, to_square
D = sys.argv[1]
AL = {(s['msg'], s['k']): s for s in json.load(open('all_sheets.json'))}
MAP = json.load(open('drive_map.json'))

def segs(prof, gap):
    out, s, last = [], None, -10**9
    for i, v in enumerate(prof):
        if v:
            if s is None: s = i
            elif i - last > gap: out.append((s, last + 1)); s = i
            last = i
    if s is not None: out.append((s, last + 1))
    return out

from scipy.ndimage import label
def mask_of(im):
    """True = рисунок. Фон: прозрачное + светлое бесцветное, связанное с краем листа
    (белый, светло-серый и нарисованная «шахматка» прозрачности)."""
    a = np.array(im.convert('RGBA')).astype(int)
    tr = a[..., 3] < 24
    rgb = a[..., :3]
    light = tr | ((rgb.min(2) > 196) & (rgb.max(2) - rgb.min(2) < 14))
    lab, _ = label(light)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    checker = (~tr & bg & (rgb.min(2) < 236)).sum() > 0.08 * bg.sum()
    return ~bg, (checker or tr.mean() > 0.2)


GRID = {'8_2', '8_4_v2', '13_2', '14_1', '14_2', '11_4'}
def cut_grid(im, m, rowsplit, terms, out, tag):
    """Равная сетка; подпись — нижние строки ячейки, почти белые, с тёмным текстом."""
    a = np.array(im.convert('RGBA')).astype(int); al = a[..., 3:4] / 255
    rgb = a[..., :3] * al + 255 * (1 - al)
    white = (rgb.min(2) > 196) & (rgb.max(2) - rgb.min(2) < 14)
    H, W = m.shape; R = len(rowsplit); k_ = 0
    for r, cnt in enumerate(rowsplit):
        Y0, Y1 = H * r // R, H * (r + 1) // R
        xs = np.where(m[Y0:Y1].any(0))[0]
        a0, a1 = (0, W) if cnt == max(rowsplit) else (xs[0], xs[-1] + 1)
        for c in range(cnt):
            X0 = int(a0 + (a1 - a0) * c / cnt); X1 = int(a0 + (a1 - a0) * (c + 1) / cnt)
            cm = m[Y0:Y1, X0:X1]
            bands = [b for b in segs(cm.sum(1) > 2, 3) if b[1] - b[0] >= 10]
            if len(bands) >= 2 and bands[-1][1] - bands[-1][0] < 120:
                ct = bands[-1][0] - 2
            else:
                # подпись слиплась: снизу вверх по почти белым строкам
                wf = white[Y0:Y1, X0:X1].mean(1); nb = np.where(wf < 0.995)[0]
                i = nb[-1]; gap = 0
                while i > 0 and (wf[i] > 0.75 or (wf[i] >= 0.995 and gap < 14)):
                    gap = gap + 1 if wf[i] >= 0.995 else 0; i -= 1
                ct = i + 1; print('WARN gridcap', tag, r, c)
            ys = np.where(m[Y0:Y0 + ct, X0:X1].any(1))[0]
            xx = np.where(m[Y0:Y0 + ct, X0:X1].any(0))[0]
            crop = im.crop((X0 + xx[0], Y0 + ys[0], X0 + xx[-1] + 1, Y0 + ys[-1] + 1))
            t = terms[k_]; k_ += 1
            to_square(strip_caption(crop), size=512, pad=12).save(f'{out}/{fname(t)}')


def strip_caption(crop):
    """Срезает подпись, попавшую в низ кусочка: полоса до 110 px, отделённая почти белым зазором,
    в основном чёрная (текст), шире четверти кусочка и по центру."""
    a = np.array(crop.convert('RGBA')).astype(int); al = a[..., 3:4] / 255
    rgb = a[..., :3] * al + 255 * (1 - al)
    light = (rgb.min(2) > 200) & (rgb.max(2) - rgb.min(2) < 16)
    wf = light.mean(1); H, W = wf.shape[0], light.shape[1]
    i = H - 1
    while i > 0 and wf[i] > 0.985: i -= 1
    bot = i
    while i > 0 and not (wf[max(0, i - 3):i + 1] > 0.95).all() and bot - i < 120: i -= 1
    top = i + 1
    if bot - top < 12 or bot - top > 110 or top < H * 0.5: return crop
    band = ~light[top:bot + 1]
    cols = np.where(band.any(0))[0]
    if len(cols) == 0 or (cols[-1] - cols[0]) < W * 0.2: return crop
    mid = (cols[0] + cols[-1]) / 2
    if abs(mid - W / 2) > W * 0.2: return crop
    dark = (rgb[top:bot + 1].max(2) < 90) & band
    if dark.sum() < 0.45 * band.sum(): return crop
    j = top - 1
    while j > 0 and wf[j] > 0.95: j -= 1
    return crop.crop((0, 0, W, j + 1))

def rows_of(n):
    if n == 9: return [3, 3, 3]
    return [min(4, n)] + ([n - 4] if n > 4 else [])

def cut(file, msg, k, tag):
    im = Image.open(os.path.join(D, file)).convert('RGBA')
    terms = AL[(msg, k)]['terms']
    if msg == 0 and k == 1: rowsplit = [3, 2]
    elif msg == 0 and k == 2: rowsplit = [3, 3, 3]
    else: rowsplit = rows_of(len(terms))
    m, cutout = mask_of(Image.open(os.path.join(D, file)))
    if cutout:
        im.putalpha(Image.fromarray((m * 255).astype('uint8')))
    out = f'out512/{tag}'; os.makedirs(out, exist_ok=True)
    if tag in GRID:
        return cut_grid(im, m, rowsplit, terms, out, tag)
    H, W = m.shape; R = len(rowsplit)
    # границы рядов: самые пустые строки около равных долей
    allb = segs(m.sum(1) > 2, 2)
    bnd = [0]
    for r in range(1, R):
        c = H * r / R
        # граница — пустая полоса сразу под короткой полосой (подписью), ближайшая к доле ряда
        cand = [(allb[i][1] + allb[i + 1][0]) // 2 for i in range(len(allb) - 1) if allb[i][1] - allb[i][0] < 110]
        if not cand: cand = [int(c)]
        bnd.append(min(cand, key=lambda v: abs(v - c)))
    bnd.append(H)
    k_ = 0; res = []
    for r, cnt in enumerate(rowsplit):
        Y0, Y1 = bnd[r], bnd[r + 1]
        bands = [b for b in segs(m[Y0:Y1].sum(1) > 2, 2) if b[1] - b[0] >= 10]
        # подпись — нижняя полоса высотой до 110 px; если она слиплась с рисунком — берём нижние 0.17 ряда
        if len(bands) >= 2 and bands[-1][1] - bands[-1][0] < 110:
            c0, c1 = Y0 + bands[-1][0], Y0 + bands[-1][1]; y0 = Y0 + bands[0][0]; y1 = Y0 + bands[-2][1]
        else:
            c1 = Y0 + (bands[-1][1] if bands else Y1 - Y0); c0 = c1 - int((Y1 - Y0) * 0.17)
            y0 = Y0 + (bands[0][0] if bands else 0); y1 = c0 - 4
            print('WARN cap', tag, r)
        rgbc = np.array(im)[c0:c1, :, :3].min(2); dark = (rgbc < 90) & m[c0:c1]
        cs = [c for c in segs(dark.sum(0) > 0, 45) if c[1] - c[0] > 12]
        if len(cs) != cnt:
            print('WARN caps', tag, r, len(cs), cnt)
            xs = np.where(m[y0:y1].any(0))[0]; a0, a1 = xs[0], xs[-1]
            step = (a1 - a0) / cnt; cs = [(int(a0 + step * i), int(a0 + step * (i + 1))) for i in range(cnt)]
        centers = [(s_ + e) / 2 for s_, e in cs]
        boxes = [[10**9, -1] for _ in cs]
        for s_, e in segs(m[y0:y1].sum(0) > 0, 3):
            jx = min(range(cnt), key=lambda q: abs((s_ + e) / 2 - centers[q]))
            boxes[jx][0] = min(boxes[jx][0], s_); boxes[jx][1] = max(boxes[jx][1], e)
        for (x0, x1) in boxes:
            t = terms[k_]; k_ += 1
            if x1 < 0: print('EMPTY', tag, t); continue
            sub = m[y0:y1, x0:x1]; ys = np.where(sub.any(1))[0]
            crop = im.crop((x0, y0 + ys[0], x1, y0 + ys[-1] + 1))
            to_square(strip_caption(crop), size=512, pad=12).save(f'{out}/{fname(t)}')
            res.append(t)
    return res

done = {}
for file, (msg, k) in MAP.items():
    tag = f'{msg}_{k}'
    if tag in done.values():
        tag += '_v' + str(sum(1 for v in done.values() if v.startswith(tag)) + 1)
    done[file] = tag
    cut(file, msg, k, tag)
json.dump(done, open('drive_tags.json', 'w'), indent=0)
print('ok', len(done))
