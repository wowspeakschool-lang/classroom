# -*- coding: utf-8 -*-
"""Правки картинок архивов 3 и 5 GG4 (30.12.2026). Запускать ОДИН раз после нарезки, из корня репозитория:
python3 builds/gg4/wb/kartinki/pravki3.py <папка для копий «было»>"""
import sys, shutil, os, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
from skimage.color import rgb2hsv, hsv2rgb
D = sys.argv[1]; M = 'media/gg4/'
def op(n):
    p = D + '/' + n.replace('/', '_') + '.webp'
    if os.path.exists(p): sys.exit('уже запускали: ' + p)
    shutil.copy(M + n + '.webp', p); return np.array(Image.open(M + n + '.webp').convert('RGB')).astype(float)
def sv(n, a): Image.fromarray(np.clip(a, 0, 255).round().astype('uint8')).save(M + n + '.webp', quality=92, method=6)
def obrez(a):
    m = a.min(2) < 243; y = np.where(m.any(1))[0]; x = np.where(m.any(0))[0]; return x[0], y[0], x[-1] + 1, y[-1] + 1
def okno(a, l, t, r, b):
    x0, y0, x1, y1 = obrez(a); w, h = x1 - x0, y1 - y0
    return slice(int(y0 + t*h), int(y0 + b*h)), slice(int(x0 + l*w), int(x0 + r*w))

# 1. серая дымка вокруг фигур -> чисто белый фон (только область, связанная с краем)
def dymka(n, lo, hi):
    a = op(n); mn = a.min(2); lab, _ = nd.label(mn > lo)
    out = np.isin(lab, list(set(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]) - {0}))
    k = np.clip((mn - lo) / (hi - lo), 0, 1)[..., None]
    a = np.where(out[..., None], a + (255 - a) * k, a); sv(n, a)
for n in ['u4/grow_up', 'u4/fall_in_love', 'u4/have_children', 'u4/be_born', 'u4/go_to_university']: dymka(n, 228, 244)
dymka('u4/get_married', 246, 252)

# 2. пятно на книге похоже на кровь -> синие чернила
a = op('u8/damaged'); x0, y0, x1, y1 = obrez(a); w, h = x1 - x0, y1 - y0
Y, X = np.mgrid[:a.shape[0], :a.shape[1]]; u = (X - x0) / w; v = (Y - y0) / h
R = nd.gaussian_filter(a[..., 0], 1); fon = np.median(a[..., 0][(u > .3) & (u < .7) & (v > .3) & (v < .7)])
blob = (((u - .655) / .125)**2 + ((v - .50) / .115)**2 < 1) | ((u > .48) & (u < .56) & (v > .35) & (v < .55))
m = nd.gaussian_filter((((fon - R) > 26) & blob).astype(float), 1.1); m = np.clip(m * 1.3, 0, 1)[..., None]
lum = a[..., 0]; ink = np.stack([lum * .22, lum * .28, lum * .72], -1); sv('u8/damaged', a * (1 - m) + ink * m)

# 3. книги на полке стояли в порядке радуги -> жёлтые, красные и зелёные корешки вперемешку сине-бежевые
a = op('u8/share_bedroom'); H, W = a.shape[:2]
for t, b, x0, pal in [(.1335, .1915, .80, [.58, .09, .57, .96, .60, .09, .55]), (.209, .2665, .747, [.09, .58, .96, .57, .09, .60, .56, .09, .58, .96, .57])]:
    s = (slice(int(t*H), int(b*H)), slice(int(x0*W), int(.912*W))); h = rgb2hsv(a[s] / 255)
    k = (h[..., 1] > .47) & ((h[..., 0] < .45) | (h[..., 0] > .9))
    if x0 < .78: k &= ~((h[..., 0] > .19) & (np.arange(h.shape[1])[None, :] < .02 * W))
    c = (np.arange(h.shape[1]) / h.shape[1] * len(pal)).astype(int); g = np.array(pal)[c][None, :].repeat(h.shape[0], 0)
    q = h.copy(); q[..., 0] = g; q[..., 1] = np.where(g == .09, .28, .45); k = nd.gaussian_filter(k.astype(float), .6)[..., None]
    a[s] = a[s] * (1 - k) + hsv2rgb(q) * 255 * k
sv('u8/share_bedroom', a)

# 4. псевдонадписи и эмблемы
a = op('u4/science_fiction_film'); s = okno(a, .46, .955, .56, .99); a[s] = np.median(a[okno(a, .38, .955, .44, .99)], axis=(0, 1)); sv('u4/science_fiction_film', a)
a = op('u4/action_film'); s = okno(a, .205, .60, .24, .66); q = a[s]; a[s] = nd.median_filter(q, size=(15, 15, 1)); sv('u4/action_film', a)
a = op('u5/punk')
for w in [(.215, .30, .30, .40), (.655, .33, .73, .42)]:
    s = okno(a, *w); q = a[s]; r = nd.binary_dilation((q[..., 0] > q[..., 1] + 12) & (q.max(2) < 170))
    ch = np.array([24., 24, 27]); r = nd.gaussian_filter(r.astype(float), .8)[..., None]; a[s] = q * (1 - r) + ch * r
sv('u5/punk', a)
