# -*- coding: utf-8 -*-
"""Обрезка, поле 9 % и webp для картинок карточек GG3 (юниты 2-8).

Вход:  /tmp/.../gg3_pics/raw/NN_имя.png  (одиночные картинки, листы режутся отдельно)
Выход: media/gg3/uN/<имя>.webp

Правила (CLAUDE.md): поле 8-9 % от большей стороны, у RGBA прозрачное, у RGB белое;
карточка 600-800 px; webp 88.
"""
import os, re, sys
from PIL import Image

RAW = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics/raw'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics/webp'
STORONA = 760
POLE = 0.09

# какой юнит у какого номера промпта
UNIT = {}
for n in range(1, 5):   UNIT[n] = 'u2'
for n in range(5, 17):  UNIT[n] = 'u3'
for n in range(17, 19): UNIT[n] = 'u4'
for n in range(19, 32): UNIT[n] = 'u5'
for n in range(32, 43): UNIT[n] = 'u6'
for n in range(43, 54): UNIT[n] = 'u7'
for n in range(54, 66): UNIT[n] = 'u8'


def granicy(im):
    """Рамка содержимого: по альфе, если она есть, иначе по не-белому."""
    if im.mode == 'RGBA':
        a = im.getchannel('A')
        bb = a.point(lambda v: 255 if v > 12 else 0).getbbox()
        if bb:
            return bb
    g = im.convert('RGB').convert('L')
    bb = g.point(lambda v: 255 if v < 238 else 0).getbbox()
    return bb or (0, 0, im.width, im.height)


def obrabotat(put, imya_vyhoda):
    im = Image.open(put)
    prozr = im.mode in ('RGBA', 'LA') and im.convert('RGBA').getchannel('A').getextrema()[0] < 250
    im = im.convert('RGBA') if prozr else im.convert('RGB')
    im = im.crop(granicy(im))
    k = (STORONA * (1 - 2 * POLE)) / max(im.size)
    if k < 1:
        im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    fon = (0, 0, 0, 0) if prozr else (255, 255, 255)
    holst = Image.new(im.mode, (STORONA, STORONA), fon)
    holst.paste(im, ((STORONA - im.width) // 2, (STORONA - im.height) // 2))
    os.makedirs(os.path.dirname(imya_vyhoda), exist_ok=True)
    holst.save(imya_vyhoda, 'WEBP', quality=88, method=6)
    return holst.size, prozr


if __name__ == '__main__':
    sdelano = []
    for f in sorted(os.listdir(RAW)):
        m = re.match(r'^(\d\d)_(.+)\.png$', f)
        if not m:
            print('пропускаю', f); continue
        nomer, imya = int(m.group(1)), m.group(2)
        if imya.endswith('_sheet') or imya.endswith('sheet_a') or imya.endswith('sheet_b'):
            print('лист, режем отдельно:', f); continue
        put_out = os.path.join(OUT, UNIT[nomer], imya + '.webp')
        razmer, prozr = obrabotat(os.path.join(RAW, f), put_out)
        sdelano.append((nomer, imya, 'прозрачный' if prozr else 'белый'))
    for n, i, p in sorted(sdelano):
        print(f'{n:2d} {UNIT[n]}/{i}.webp  фон {p}')
    print('всего', len(sdelano))
