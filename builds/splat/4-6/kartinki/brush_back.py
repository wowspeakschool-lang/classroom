"""Щётка с тыльной стороны: щетина смотрит на зубы, мы видим гладкую спинку (правка Анны 22.12.2026)."""
import os, numpy as np
from PIL import Image, ImageFilter
M = os.path.dirname(os.path.abspath(__file__)) + '/../../../../media/splat/4-6/'
im = Image.open(M + 'brush.webp').convert('RGBA'); a = np.array(im).astype(float); h, w = a.shape[:2]
HB = int(h * .205)                      # головка со щетиной — верхние 20 %
for y in range(HB):
    xs = np.where(a[y, :, 3] > 128)[0]
    if len(xs) < 3: continue
    l, r = xs[0], xs[-1]; u = np.linspace(-1, 1, r - l + 1)
    v = 250 - 34 * np.abs(u) ** 3 - 10 * (u > 0) * u          # выпуклый белый пластик
    ky = 1 - .06 * (y < 14) * (14 - y) / 14
    a[y, l:r + 1, 0] = v * ky; a[y, l:r + 1, 1] = v * ky; a[y, l:r + 1, 2] = np.minimum(255, v * ky + 4)
# мягкий блик вдоль спинки
for y in range(12, HB - 14):
    xs = np.where(a[y, :, 3] > 128)[0]; c = xs[0] + (xs[-1] - xs[0]) * .36
    for x in range(int(c) - 5, int(c) + 6): a[y, x, :3] = np.minimum(255, a[y, x, :3] + 10 * (1 - abs(x - c) / 6))
o = Image.fromarray(a.clip(0, 255).astype('uint8'))
top = o.crop((0, 0, w, HB + 12)); b = top.filter(ImageFilter.GaussianBlur(1.1)); b.putalpha(top.getchannel('A')); 
seam = o.crop((0, HB - 6, w, HB + 8)); s2 = seam.filter(ImageFilter.GaussianBlur(3)); s2.putalpha(seam.getchannel('A')); o.paste(s2, (0, HB - 6))
o.save(M + 'brush_back.webp', quality=92, method=6)
