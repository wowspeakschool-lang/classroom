"""Стрелки на пустых циферблатах квиза 7 (8:00) и 8 (10:00). Генератор цифры путает — рисуем сами."""
import math, sys
from PIL import Image, ImageDraw
def clock(src, dst, cx, cy, r, hour):
    im = Image.open(src).convert('RGB'); S = 4
    big = im.resize((im.width * S, im.height * S), Image.LANCZOS); d = ImageDraw.Draw(big)
    cx, cy, r = cx * S, cy * S, r * S
    ink = (92, 52, 28)
    for h in range(12):                      # деления: крупные на 12, 3, 6, 9
        a = math.radians(h * 30); k = 0.80 if h % 3 == 0 else 0.86; w = 9 if h % 3 == 0 else 5
        d.line([(cx + math.sin(a) * r * k, cy - math.cos(a) * r * k), (cx + math.sin(a) * r * 0.93, cy - math.cos(a) * r * 0.93)], fill=ink, width=w * S // 2)
    def hand(ang, ln, w):
        a = math.radians(ang); x, y = cx + math.sin(a) * r * ln, cy - math.cos(a) * r * ln
        d.line([(cx, cy), (x, y)], fill=ink, width=w * S); d.ellipse([x - w * S / 2, y - w * S / 2, x + w * S / 2, y + w * S / 2], fill=ink)
    hand(hour * 30, 0.50, 9)                 # часовая
    hand(0, 0.74, 6)                         # минутная — на 12
    d.ellipse([cx - 10 * S, cy - 10 * S, cx + 10 * S, cy + 10 * S], fill=(200, 60, 40))
    big.resize(im.size, Image.LANCZOS).save(dst, quality=88, method=6)
I = sys.argv[1]
clock(I + '/116.webp', 'media/mvu_79_splat/quiz/q7_getup.webp', 1066, 736, 112, 8)
clock(I + '/115.webp', 'media/mvu_79_splat/quiz/q8_bed.webp', 1004, 240, 158, 10)
