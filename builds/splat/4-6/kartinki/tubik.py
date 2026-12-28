"""Настоящий тюбик Splat Kids вместо нарисованного генератором (Анна 22.12.2026: «другой тюбик»).
Тюбик урока (tube.webp) кладём перспективой ровно на нарисованный, лапа остаётся сверху. Выход — d_*_v2.webp, вдвое крупнее."""
import numpy as np
from PIL import Image, ImageFilter
M = 'media/splat/4-6/'; K = 2
T = Image.open(M + 'tube.webp').convert('RGBA')
SRC = [(0, 0), (220, 0), (175, 520), (43, 520)]
JOBS = {'d_hold': ([(270.4, 259.4), (367.9, 275.9), (306.8, 475.6), (254.4, 465.4)], (300, 372, 366, 446)),
        'd_brush': ([(282.1, 302.1), (367.1, 323.2), (306, 499), (257.6, 485.6)], (309, 392, 374, 470))}
for n, (dst, box) in JOBS.items():
    im = Image.open(M + n + '.webp').convert('RGBA'); im = im.resize((im.width * K, im.height * K), Image.LANCZOS)
    A = []; B = []
    for (x, y), (u, v) in zip([(a * K, b * K) for a, b in dst], SRC):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
    c = np.linalg.solve(np.array(A, float), np.array(B, float))
    t = T.transform(im.size, Image.PERSPECTIVE, tuple(c), Image.BICUBIC)
    a = np.array(im).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    paw = (r - g > 22) & (b - g > 40) & (g < 138); m = np.zeros(paw.shape, bool)
    x0, y0, x1, y1 = [v * K for v in box]; m[y0:y1, x0:x1] = paw[y0:y1, x0:x1]
    P = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(1.2))
    out = im.copy(); out.alpha_composite(t); out = Image.composite(im, out, P)
    out.save(M + n + '_v2.webp', quality=92, method=6); print(n, out.size)
