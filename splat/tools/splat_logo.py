"""Общий логотип SPLAT Kids × WowSpeak для PDF (вариант 1, Анна 11.11.2026):
официальный логотип SPLAT Kids (картинка, 04.12.2026) и белая плашка WowSpeak в тёмной рамке — одной высоты h.
На сайте и в уроке — тот же вид в CSS (.logo в index.html и lesson.html)."""
import os
from PIL import Image, ImageFont

FONTS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')
RED, INK = (227, 38, 47), (45, 58, 92)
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
    f = _font('Fredoka', int(h * .44))
    w = int(d.textlength('WowSpeak', font=f) + h * .6)
    d.rounded_rectangle((x, y, x + w, y + h), r, outline=INK, width=max(3, h // 22), fill='white')
    d.text((x + w / 2, y + h / 2), 'WowSpeak', font=f, fill=INK, anchor='mm')
    return x + w
