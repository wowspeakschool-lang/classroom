# Белый фон картинок урока → прозрачный (Анна 03.12.2026: на стеклянной доске белые
# прямоугольники вокруг героев и предметов смотрятся некрасиво).
# Убираем только белое, связанное с краем картинки (белое внутри предмета — глаза, блики — остаётся).
# Край смягчаем: пиксели рядом с фоном получают прозрачность по степени «белизны».
import sys, os, numpy as np
from PIL import Image, ImageFilter
# Белое, закрытое предметом (дырка в ручке кружки), краем не достать — точки вручную
HOLES = {'cup.webp': [(297, 170)]}
src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True)
for f in sorted(os.listdir(src)):
    if not f.endswith('.webp'): continue
    im = Image.open(os.path.join(src, f))
    if im.mode == 'RGBA': im.save(os.path.join(dst, f), lossless=True); continue  # уже прозрачная
    im = im.convert('RGB'); a = np.asarray(im).astype(int)
    if f.startswith('scene_'): im.save(os.path.join(dst, f), quality=82); continue
    white = a.min(axis=2) > 232
    h, w = white.shape; bg = np.zeros_like(white); st = [(y, x) for x in range(w) for y in (0, h - 1)] + [(y, x) for y in range(h) for x in (0, w - 1)]
    st = [p for p in st if white[p]] + [(y, x) for x, y in HOLES.get(f, [])]
    for p in st: bg[p] = True
    while st:
        y, x = st.pop()
        for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
            if 0 <= yy < h and 0 <= xx < w and white[yy, xx] and not bg[yy, xx]: bg[yy, xx] = True; st.append((yy, xx))
    m = Image.fromarray((bg * 255).astype('uint8')).filter(ImageFilter.MaxFilter(3))
    ring = (np.asarray(m) > 0) & ~bg
    wh = a.min(axis=2); alpha = np.full((h, w), 255.0)
    alpha[bg] = 0
    alpha[ring] = np.clip((255 - wh[ring]) * 255 / 70, 0, 255)
    out = np.dstack([a, alpha]).astype('uint8')
    Image.fromarray(out, 'RGBA').save(os.path.join(dst, f), quality=88)
    print(f, round(bg.mean(), 2))
