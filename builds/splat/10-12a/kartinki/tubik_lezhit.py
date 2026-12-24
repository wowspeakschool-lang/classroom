"""Тюбик для лавки 1892: открытый и сжатый на ОДНОМ холсте, хвост и горлышко совпадают до пикселя
(Анна, 24.12.2026: «пусть он не дёргается»). Мнётся только середина. python tubik_lezhit.py [превью]"""
import sys, os, numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)) + '/../../../../media/splat/10-12a/'
K = os.path.dirname(os.path.abspath(__file__)) + '/'
rot = lambda n: Image.open(K + n + '.webp').convert('RGBa').rotate(-62, expand=True, resample=Image.BICUBIC).convert('RGBA')
o = rot('tube_open_v2'); s = rot('tube_squeeze_v2')
box = (80, 280, 850, 580); o = o.crop(box); W, H = o.size
k = (707 - 92) / (634 - 92); s = s.crop((92, 316, 936, 587)).resize((round(844 * k), 271), Image.LANCZOS)
c = Image.new('RGBA', (W, H)); c.paste(s, (12, 12))
A = np.asarray(o).astype(float); B = np.asarray(c).astype(float)
pre = lambda a: np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]])
A, B = pre(A), pre(B); X, Y = np.meshgrid(np.arange(W), np.arange(H)); sm = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1))
# наклон швов как у самого тюбика: низ правее верха
xt = X - (Y - 12) * .13
m = (sm((xt - 72) / 26) * (1 - sm((xt - 585) / 30)))[..., None]
C = A * (1 - m) + B * m
# у сжатого капля пасты срезана по краю горлышка: паста выходит лентой из-под него
rim = np.interp(Y, [60, 74, 100, 122, 150], [690, 705, 716, 722, 724])
C *= (1 - sm((X - rim) / 3 + .5))[..., None]
def save(a, n):
    al = a[..., 3:]; rgb = np.where(al > 0, a[..., :3] * 255 / np.maximum(al, 1e-6), 0)
    im = Image.fromarray(np.dstack([rgb, al]).clip(0, 255).round().astype('uint8'), 'RGBA'); im.save(D + n + '.webp', quality=92, method=6); return im
a = save(A, 'tube_lie_open'); b = save(C, 'tube_lie_flat'); print(a.size)
if len(sys.argv) > 1:
    S = Image.new('RGB', (W * 2, H * 4), '#964'); 
    for i, q in enumerate((a, b)): q = q.resize((W * 2, H * 2), 3); S.paste(q, (0, i * H * 2), q)
    S.save(sys.argv[1])
