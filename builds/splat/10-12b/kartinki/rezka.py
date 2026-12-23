"""«The Atlas of Smiles»: нарезка 6 листов и 8 фонов Анны (23.12.2026). python3.13 rezka.py <папка с NNN.webp> <куда сырьё>"""
from PIL import Image
import numpy as np, sys, os
from scipy import ndimage
L = {288: (3, 1, ['girl_wave', 'girl_think', 'girl_win']), 289: (3, 1, ['boy_wave', 'boy_think', 'boy_win']),
     290: (4, 2, ['k_saudi', 'k_india', 'k_japan', 'k_finland', 'k_spain', 'k_korea', 'k_australia', 'boss']),
     291: (4, 2, ['mouse_go', 'mouse_shh', 'mouse_tooth', 'magpie', 'magpie_fly', 'kang', 'kang_brush', 'sling']),
     292: (5, 2, ['box', 'box_open', 'stick', 'miswak', 'tongue', 'gum', 'pillow', 'roof', 'tooth', 'book']),
     293: (5, 2, ['scraper', 'spoon', 'comb', 'fork', 'key', 'loupe', 'day_go', 'day_write', 'day_eat', 'day_brush'])}
BG = {294: 'bg_lab', 295: 'bg_saudi', 296: 'bg_india', 297: 'bg_japan', 298: 'bg_finland', 299: 'bg_spain', 300: 'bg_korea', 301: 'bg_australia'}
I, O = sys.argv[1:3]; os.makedirs(O, exist_ok=True)
for n, (C, R, names) in L.items():
    a = np.array(Image.open(f'{I}/{n}.webp').convert('RGBA')); H, W = a.shape[:2]
    lab, k = ndimage.label(ndimage.binary_dilation(a[..., 3] > 60, iterations=3)); sl = ndimage.find_objects(lab); sz = np.bincount(lab.ravel()); own = {c: [] for c in range(C * R)}
    for i, q in enumerate(sl, 1):                                          # каждый связный кусок — целиком в клетку своего центра
        if sz[i] >= 400: cy = (q[0].start + q[0].stop) / 2; cx = (q[1].start + q[1].stop) / 2; own[min(C - 1, int(cx / W * C)) + C * min(R - 1, int(cy / H * R))].append(i)
    for c, nm in enumerate(names):
        ids = own[c]; y0 = min(sl[i - 1][0].start for i in ids); y1 = max(sl[i - 1][0].stop for i in ids); x0 = min(sl[i - 1][1].start for i in ids); x1 = max(sl[i - 1][1].stop for i in ids)
        b = a[y0:y1, x0:x1].copy(); b[~np.isin(lab[y0:y1, x0:x1], ids)] = 0; b[b[..., 3] < 14] = 0
        p = Image.fromarray(b); p = p.crop(p.getbbox()); d = 6; q = Image.new('RGBA', (p.width + 2 * d, p.height + 2 * d), (0, 0, 0, 0)); q.paste(p, (d, d)); q.save(f'{O}/{nm}.webp', quality=95, method=4); print(nm, q.size, end=' ')
for n, nm in BG.items(): Image.open(f'{I}/{n}.webp').convert('RGB').save(f'media/splat/10-12b/{nm}.webp', quality=90, method=4)
