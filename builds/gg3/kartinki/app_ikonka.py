# -*- coding: utf-8 -*-
"""Замена узнаваемой иконки приложения на нейтральную.

На листе техники GG3 генератор нарисовал иконку, похожую на логотип
Instagram. По правилу «никаких логотипов» рисуем свою: плоский скруглённый
квадрат и белый значок камеры.
"""
import sys
from PIL import Image, ImageDraw

PUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics/webp/u4/app.webp'
X0, Y0, X1, Y1 = 304, 303, 455, 453

im = Image.open(PUT).convert('RGBA')
sloy = Image.new('RGBA', im.size, (0, 0, 0, 0))
d = ImageDraw.Draw(sloy)
r = (X1 - X0) * 0.26
d.rounded_rectangle((X0, Y0, X1, Y1), radius=r, fill=(42, 157, 143, 255))

w, h = X1 - X0, Y1 - Y0
# корпус камеры
cx0, cy0 = X0 + w * 0.17, Y0 + h * 0.33
cx1, cy1 = X1 - w * 0.17, Y1 - h * 0.22
d.rounded_rectangle((cx0, cy0, cx1, cy1), radius=w * 0.09, fill=(255, 255, 255, 255))
# выступ сверху
d.rounded_rectangle((X0 + w * 0.36, Y0 + h * 0.22, X0 + w * 0.64, cy0 + 4), radius=w * 0.05,
                    fill=(255, 255, 255, 255))
# объектив
ox, oy = (cx0 + cx1) / 2, (cy0 + cy1) / 2 + 2
rr = h * 0.14
d.ellipse((ox - rr, oy - rr, ox + rr, oy + rr), fill=(42, 157, 143, 255))
d.ellipse((ox - rr * 0.55, oy - rr * 0.55, ox + rr * 0.55, oy + rr * 0.55), fill=(255, 255, 255, 255))

im.alpha_composite(sloy)
im.save(PUT, 'WEBP', quality=88, method=4)
fon = Image.new('RGB', im.size, (255, 255, 255)); fon.paste(im, mask=im.getchannel('A'))
fon.crop((X0 - 120, Y0 - 160, X1 + 120, Y1 + 160)).save(
    '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics/proba_app.png')
print('готово')
