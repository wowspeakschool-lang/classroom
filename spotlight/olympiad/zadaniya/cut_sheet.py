"""Нарезка листа 2x2 на отдельные картинки: каждая четверть обрезается по содержимому
(всё, что не почти-белое), с полем 6 %, сохраняется в webp на белом фоне.
Запуск: python3 cut_sheet.py <лист> <имя1> <имя2> <имя3> <имя4>  (порядок: строка 1 слева направо, строка 2)"""
import sys, os
from PIL import Image
src, names = sys.argv[1], sys.argv[2:6]
im = Image.open(src)
# прозрачный лист: границы по альфа-каналу, фон заливаем белым; непрозрачный — по «не почти-белому»
if im.mode in ('RGBA', 'LA', 'P'):
    im = im.convert('RGBA')
    white = Image.new('RGBA', im.size, (255, 255, 255, 255)); white.alpha_composite(im)
    mask = im.getchannel('A').point(lambda v: 255 if v > 24 else 0)
    im = white.convert('RGB')
else:
    im = im.convert('RGB')
    mask = im.convert('L').point(lambda v: 255 if v < 235 else 0)
W, H = im.size
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'img')
import numpy as np
M = np.array(mask) > 0


def gap(profile, lo, hi):
    """Середина самой длинной пустой полосы в диапазоне [lo, hi) — граница между предметами."""
    best, cur, bs = (0, (lo + hi) // 2), 0, lo
    for i in range(lo, hi):
        if profile[i] == 0:
            if cur == 0: bs = i
            cur += 1
            if cur > best[0]: best = (cur, bs + cur // 2)
        else:
            cur = 0
    return best[1]


# предметы заходят в чужую четверть, поэтому режем не пополам, а по пустым полосам
xs = gap(M.sum(0), int(W * .3), int(W * .7))
cells = []
for x0, x1 in ((0, xs), (xs, W)):
    ys = gap(M[:, x0:x1].sum(1), int(H * .3), int(H * .7))
    cells += [(x0, 0, x1, ys), (x0, ys, x1, H)]
order = [cells[0], cells[2], cells[1], cells[3]]  # строка 1 слева направо, потом строка 2
for n, box0 in zip(names, order):
    sub = Image.fromarray((M[box0[1]:box0[3], box0[0]:box0[2]] * 255).astype('uint8'))
    bx = sub.getbbox()
    q = im.crop((box0[0] + bx[0], box0[1] + bx[1], box0[0] + bx[2], box0[1] + bx[3]))
    m = int(max(q.size) * 0.06)
    c = Image.new('RGB', (q.width + 2 * m, q.height + 2 * m), 'white'); c.paste(q, (m, m))
    c.save(os.path.join(out, n + '.webp'), quality=88)
    print(n, c.size)
