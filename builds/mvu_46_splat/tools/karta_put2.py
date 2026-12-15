"""Карта ВУ 4–6 без чужих пунктиров + свои тропинки кольцом (дом–парк–лес–джунгли–космос–дом и вход к дому).
python3 builds/mvu_46_splat/tools/karta_put2.py <карта из ChatGPT> <выход.webp> [--bez-tropinok]"""
import sys, math
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
im = Image.open(sys.argv[1]).convert('RGB'); a = np.array(im).astype(float)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
parch = (r > 205) & (g > 165) & (b > 85) & (r > g) & (g > b)          # пергамент
dark = (r < 175) & (g < 120) & (b < 90) & (r > g)                      # коричневые штрихи
lab, n = ndimage.label(dark)
mask = np.zeros(dark.shape, bool)
ring_par = ndimage.binary_dilation(parch, iterations=1)
for i, sl in enumerate(ndimage.find_objects(lab), 1):
    comp = lab[sl] == i; area = comp.sum()
    if area < 12 or area > 900: continue
    if sl[1].start > 1340 and sl[0].stop < 320: continue                # точки компаса не трогаем                               # пунктир — короткие штрихи
    around = ndimage.binary_dilation(comp, iterations=4) & ~comp
    if parch[sl][around].mean() > .45: mask[sl] |= comp                 # штрих лежит на пергаменте
mask = ndimage.binary_dilation(mask, iterations=3)
known = ~mask; out = a.copy()
for _ in range(300):
    blur = ndimage.uniform_filter(out * known[..., None], size=(5, 5, 1))
    wgt = ndimage.uniform_filter(known.astype(float), size=5)[..., None]
    fill = blur / np.maximum(wgt, 1e-6)
    newk = known | (wgt[..., 0] > .2)
    out = np.where(known[..., None], out, np.where(newk[..., None], fill, out)); known = newk
    if known.all(): break
out = np.where(mask[..., None], np.clip(out + np.random.default_rng(1).normal(0, 2, out.shape), 0, 255), a)
img = Image.fromarray(out.astype(np.uint8))
if '--bez-tropinok' not in sys.argv:
    col, w, dash, gap = (124, 56, 0), 9, 24, 17
    d = ImageDraw.Draw(img)
    def path(*P):  # кривая Безье по 3–4 точкам, пунктиром
        def pt(t):
            if len(P) == 3: return tuple((1-t)**2*P[0][k] + 2*(1-t)*t*P[1][k] + t*t*P[2][k] for k in (0, 1))
            return tuple((1-t)**3*P[0][k] + 3*(1-t)**2*t*P[1][k] + 3*(1-t)*t*t*P[2][k] + t**3*P[3][k] for k in (0, 1))
        pts = [pt(i / 600) for i in range(601)]; L = [0]
        for i in range(1, len(pts)): L.append(L[-1] + math.dist(pts[i-1], pts[i]))
        s = 4
        while s < L[-1] - 4:
            seg = [p for p, l in zip(pts, L) if s <= l <= s + dash]
            if len(seg) > 1:
                d.line(seg, fill=col, width=w, joint='curve')
                for q in (seg[0], seg[-1]): d.ellipse([q[0]-w/2, q[1]-w/2, q[0]+w/2, q[1]+w/2], fill=col)
            s += dash + gap
    PATHS = [
        ((60, 885), (95, 865), (125, 830)),                  # вход к дому
        ((590, 770), (730, 900), (875, 830)),                 # дом — парк
        ((1160, 610), (1470, 610), (1440, 500)),              # парк — лес
        ((990, 400), (880, 420), (850, 300)),                 # лес — джунгли
        ((575, 225), (470, 230), (505, 300)),                 # джунгли — космос
        ((205, 545), (90, 600), (110, 700), (135, 760)),      # космос — дом
    ]
    for P in PATHS: path(*P)
img.save(sys.argv[2], quality=88, method=6)
