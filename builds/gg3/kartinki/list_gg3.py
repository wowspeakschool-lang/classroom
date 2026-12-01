# -*- coding: utf-8 -*-
"""Контактные листы по картинкам карточек GG3 (3 в ряд, клетка 520 px)."""
import os, sys
from PIL import Image, ImageDraw, ImageFont

BAZA = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics/webp'
VYHOD = sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
f = ImageFont.truetype(F, 26); fb = ImageFont.truetype(FB, 34)
T, G, C = 520, 24, 3
W = C * (T + G) + G

ZAG = {'u2': 'Юнит 2 · Shopping', 'u3': 'Юнит 3 · Going on holiday',
       'u4': 'Юнит 4 · Useful things', 'u5': 'Юнит 5 · Health matters',
       'u6': 'Юнит 6 · Cooking and eating', 'u7': 'Юнит 7 · Where I live',
       'u8': 'Юнит 8 · A happy life'}


def list_png(gruppy, imya):
    H = 20 + sum(60 + ((len(it) + C - 1) // C) * (T + 50) for _, it in gruppy)
    s = Image.new('RGB', (W, H), (236, 236, 236)); d = ImageDraw.Draw(s); y = 10
    for zag, it in gruppy:
        d.text((G, y + 12), zag, fill=(20, 20, 20), font=fb); y += 60
        for i, put in enumerate(it):
            x = G + (i % C) * (T + G); yy = y + (i // C) * (T + 50)
            d.rectangle((x, yy, x + T, yy + T), fill='white')
            im = Image.open(put)
            if im.mode == 'RGBA':
                bel = Image.new('RGB', im.size, (255, 255, 255)); bel.paste(im, mask=im.getchannel('A')); im = bel
            else:
                im = im.convert('RGB')
            im.thumbnail((T - 16, T - 16), Image.LANCZOS)
            s.paste(im, (x + (T - im.width) // 2, yy + (T - im.height) // 2))
            d.text((x, yy + T + 8), os.path.basename(put)[:-5], fill=(0, 0, 0), font=f)
        y += ((len(it) + C - 1) // C) * (T + 50)
    s.save(imya); print(imya, s.size)


if __name__ == '__main__':
    vse = []
    for u in ['u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8']:
        p = os.path.join(BAZA, u)
        if os.path.isdir(p):
            vse.append((ZAG[u], [os.path.join(p, n) for n in sorted(os.listdir(p))]))
    # режем на листы примерно по 24 картинки
    kusok, schet, nomer = [], 0, 1
    for zag, it in vse:
        i = 0
        while i < len(it):
            mesto = max(3, 20 - schet)
            chast = it[i:i + mesto]
            kusok.append((zag if i == 0 else zag + ' (продолжение)', chast))
            schet += len(chast); i += len(chast)
            if schet >= 20:
                list_png(kusok, os.path.join(VYHOD, f'kontakt_gg3_{nomer}.png'))
                kusok, schet = [], 0; nomer += 1
    if kusok:
        list_png(kusok, os.path.join(VYHOD, f'kontakt_gg3_{nomer}.png'))
