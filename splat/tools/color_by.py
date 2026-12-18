"""Раскраска по номерам / по словам из плоской цветной картинки (Анна, 16.12.2026).
Контур — почти чёрные пиксели; кусочки между контурами — области; цвет области сравниваем с палитрой."""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage


def regions(path, palette, min_area=250):
    a = np.asarray(Image.open(path).convert('RGB')).astype(int)
    outline = a.max(2) < 40
    lab, n = ndimage.label(~outline)
    out = []
    names = list(palette)
    P = np.array([palette[k] for k in names])
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        m = lab[sl] == i
        area = int(m.sum())
        if area < min_area:
            continue
        col = np.median(a[sl][m], axis=0)
        k = names[int(np.argmin(((P - col) ** 2).sum(1)))]
        dt = ndimage.distance_transform_edt(np.pad(m, 1))[1:-1, 1:-1]
        y, x = np.unravel_index(np.argmax(dt), dt.shape)
        out.append(dict(key=k, area=area, x=x + sl[1].start, y=y + sl[0].start, r=float(dt.max())))
    line = Image.fromarray(np.where(outline, 0, 255).astype('uint8')).convert('RGB')
    return line, out


def label(line, regs, text_of, font_for, min_r=9):
    d = ImageDraw.Draw(line)
    for g in regs:
        t = text_of(g['key'])
        if not t:
            continue
        size = int(min(g['r'] * 1.1, 46))
        f = font_for(size)
        while size > 11 and (d.textlength(t, font=f) > g['r'] * 1.8):
            size -= 1; f = font_for(size)
        if g['r'] < min_r:
            continue
        d.text((g['x'], g['y']), t, font=f, fill=(90, 90, 90), anchor='mm')
    return line
