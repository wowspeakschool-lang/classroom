"""Общий логотип SPLAT Kids × WowSpeak для PDF (вариант 1, Анна 11.11.2026):
официальный логотип SPLAT Kids (картинка, 04.12.2026) и белая плашка WowSpeak в тёмной рамке — одной высоты h.
На сайте и в уроке — тот же вид в CSS (.logo в index.html и lesson.html)."""
import os
from PIL import Image, ImageFont

FONTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')
RED, INK = (227, 38, 47), (45, 58, 92)
WS = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'brand', 'wowspeak_logo.png')
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'brand', 'splat_kids_logo.png')


def _font(name, size, weight='Bold'):
    f = ImageFont.truetype(os.path.join(FONTS, name + '.ttf'), size)
    try:
        f.set_variation_by_name(weight)
    except Exception:
        pass
    return f


def draw_logo(d, x, y, h=92):
    """Рисует логотип с левого верхнего угла (x, y); возвращает правый край."""
    r = int(h * .15)
    # официальный логотип SPLAT Kids картинкой (прислан Анной 04.12.2026)
    lg = Image.open(LOGO).convert('RGB')
    w = int(h * lg.width / lg.height)
    d._image.paste(lg.resize((w, h), Image.LANCZOS), (int(x), int(y)))
    x += w
    d.text((x + h * .3, y + h / 2), '×', font=_font('Nunito', int(h * .5), 'Black'), fill=INK, anchor='mm')
    x += int(h * .6)
    # официальный логотип WowSpeak картинкой (прислан Анной 16.12.2026), чуть выше плашки SPLAT — у него воздух сверху
    ws = Image.open(WS).convert('RGBA')
    hh = int(h * 1.1)
    w = int(hh * ws.width / ws.height)
    d._image.paste(ws.resize((w, hh), Image.LANCZOS), (int(x), int(y - (hh - h) / 2)), ws.resize((w, hh), Image.LANCZOS))
    return x + w
