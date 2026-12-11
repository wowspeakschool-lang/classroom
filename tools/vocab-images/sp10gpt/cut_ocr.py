"""Нарезка трудных листов по подписям, найденным tesseract: python3 cut_ocr.py <папка> <файл> <msg> <k> <tag>
Подпись = слова чёрным жирным шрифтом; рисунок над подписью, между соседними подписями ряда."""
import sys, os, json
import numpy as np
from PIL import Image
import pytesseract
sys.path.insert(0, '..')
from lib import fname, to_square
D, file, msg, k, tag = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
AL = {(s['msg'], s['k']): s for s in json.load(open('all_sheets.json'))}
terms = AL[(msg, k)]['terms']
im = Image.open(os.path.join(D, file)).convert('RGBA')
wb = Image.new('RGBA', im.size, (255, 255, 255, 255)); wb.alpha_composite(im); g = wb.convert('L')
# только чёрное (текст подписей) на белом — остальное стираем, чтобы tesseract не читал фото
a = np.array(wb.convert('RGB')).astype(int)
black = a.max(2) < int(os.environ.get('BLACK', 70))
txt = Image.fromarray(np.where(black, 0, 255).astype('uint8'))
d = pytesseract.image_to_data(txt, config='--psm 11', output_type=pytesseract.Output.DICT)
toks = set(w.lower().strip("'().,") for t in terms for w in t.split())
boxes = []
for i, w in enumerate(d['text']):
    w2 = w.lower().strip("'().,")
    if w2 and (w2 in toks or any(w2 in t2 or t2 in w2 for t2 in toks if len(w2) > 3)) and d['height'][i] > 15:
        boxes.append([d['left'][i], d['top'][i], d['left'][i] + d['width'][i], d['top'][i] + d['height'][i]])
# склеиваем слова одной подписи: близко по горизонтали в строке, или строка под строкой
boxes.sort(key=lambda b: (b[1], b[0]))
caps = []
for b in boxes:
    for c in caps:
        same_line = abs((b[1] + b[3]) / 2 - (c[1] + c[3]) / 2) < 20 and b[0] - c[2] < 40 and c[0] - b[2] < 40
        next_line = 0 <= b[1] - c[3] < 25 and min(b[2], c[2]) > max(b[0], c[0])
        if same_line or next_line:
            c[0], c[1], c[2], c[3] = min(c[0], b[0]), min(c[1], b[1]), max(c[2], b[2]), max(c[3], b[3]); break
    else:
        caps.append(list(b))
# ряды
caps.sort(key=lambda c: c[1]); rows = []
for c in caps:
    if rows and abs(c[1] - rows[-1][0][1]) < 40: rows[-1].append(c)
    else: rows.append([c])
for r in rows: r.sort(key=lambda c: c[0])
flat = [c for r in rows for c in r]
print(tag, 'captions', len(flat), 'terms', len(terms))
if len(flat) != len(terms):
    # недостающую подпись ряда ставим по центрам столбцов полного ряда
    full = max(rows, key=len)
    for r in rows:
        if len(r) < len(full):
            y0, y1 = r[0][1], r[0][3]
            for f in full:
                cx = (f[0] + f[2]) / 2
                if not any(c[0] - 40 <= cx <= c[2] + 40 for c in r):
                    r.append([int(cx) - 40, y0, int(cx) + 40, y1])
            r.sort(key=lambda c: c[0])
    flat = [c for r in rows for c in r]
    print('filled', len(flat))
    if len(flat) != len(terms): sys.exit(1)
H, W = im.size[1], im.size[0]
light = (a.min(2) > 200) & (a.max(2) - a.min(2) < 16)
alpha = np.array(im)[..., 3] > 24
content = alpha & ~light
out = f'out512/{tag}'; os.makedirs(out, exist_ok=True)
prev_bottom = 0; kk = 0
for r in rows:
    top_lim = prev_bottom
    for j, c in enumerate(r):
        xl = 0 if j == 0 else (r[j - 1][2] + c[0]) // 2
        xr = W if j == len(r) - 1 else (c[2] + r[j + 1][0]) // 2
        y1 = min(cc[1] for cc in r) - 3
        sub = content[top_lim:y1, xl:xr]
        cols = sub.sum(0) > 3; segsx = []; st = None
        for x_, v in enumerate(list(cols) + [False]):
            if v and st is None: st = x_
            if not v and st is not None: segsx.append((st, x_)); st = None
        big = max(segsx, key=lambda q: q[1] - q[0])
        xs = np.arange(big[0], big[1]); sub = sub[:, big[0]:big[1]]
        ys = np.where(sub.sum(1) > 3)[0]; xs = xs
        crop = im.crop((xl + xs[0], top_lim + ys[0], xl + xs[-1] + 1, top_lim + ys[-1] + 1))
        to_square(crop, size=512, pad=12).save(f'{out}/{fname(terms[kk])}'); kk += 1
    prev_bottom = max(cc[3] for cc in r) + 3
print('ok', tag)
