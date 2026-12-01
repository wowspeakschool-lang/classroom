# -*- coding: utf-8 -*-
"""Нарезка листов GG3 на отдельные карточки.

Ряды и предметы находятся по проекции непустых пикселей (альфа или не-белое),
каждый предмет кладётся на квадрат с полем 9 % и сохраняется в webp.
"""
import os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from obrabotka import shahmatka, ubrat_shahmatku, STORONA, POLE

RAW = '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics/raw'
OUT = '/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/gg3_pics/webp'

LISTY = {
 '01_shop_objects_sheet.png': ('u2', [['shopping_list', 'shopping_trolley', 'shopping_basket', 'shopping_bag'],
                                      ['card', 'cash', 'change', 'receipt']]),
 '04_shops_sheet.png':        ('u2', [['bakers', 'bookshop', 'chemists'],
                                      ['clothes_shop', 'department_store', 'greengrocers'],
                                      ['newsagents', 'shoe_shop', 'sports_shop']]),
 '17_gadgets_sheet_a.png':    ('u4', [['smart_tv', 'remote_control', 'games_console', 'dvd_player'],
                                      ['microwave_oven', 'electric_toothbrush', 'hairdryer', 'blender']]),
 '18_gadgets_sheet_b.png':    ('u4', [['toaster', 'usb_stick', 'portable_charger', 'battery'],
                                      ['touch_screen', 'app', 'ringtone']]),
 '42_cookware_sheet.png':     ('u6', [['pot', 'frying_pan', 'cake_tin', 'bowl']]),
 '48_houses_sheet.png':       ('u7', [['cottage', 'detached_house', 'semi_detached_house',
                                       'terraced_house', 'block_of_flats']]),
}


def maska(im):
    if im.mode == 'RGBA':
        return im.getchannel('A').point(lambda v: 255 if v > 12 else 0)
    return im.convert('L').point(lambda v: 255 if v < 238 else 0)


def kuski(proekciya, zazor):
    """Границы непустых участков: [(начало, конец), ...]."""
    out, nach = [], None
    pusto = 0
    for i, v in enumerate(proekciya):
        if v:
            if nach is None:
                nach = i
            pusto = 0
        elif nach is not None:
            pusto += 1
            if pusto >= zazor:
                out.append((nach, i - pusto + 1)); nach = None
    if nach is not None:
        out.append((nach, len(proekciya)))
    return out


def podobrat(proekciya, nado, W):
    """Подбираем зазор так, чтобы кусков вышло ровно столько, сколько ждём."""
    for zazor in range(max(6, W // 40), 3, -2):
        k = kuski(proekciya, zazor)
        if len(k) == nado:
            return k
    return kuski(proekciya, max(6, W // 40))


def rezat(fayl, unit, setka):
    put = os.path.join(RAW, fayl)
    im = Image.open(put)
    if shahmatka(im):
        im = ubrat_shahmatku(im)
    im = im.convert('RGBA') if im.mode == 'RGBA' else im.convert('RGB')
    m = maska(im)
    px = m.load()
    W, H = im.size
    porog_h = max(3, int(W * 0.004))
    stroki = [sum(1 for x in range(0, W, 2) if px[x, y]) > porog_h for y in range(H)]
    ryady = podobrat(stroki, len(setka), H)
    if len(ryady) != len(setka):
        print(f'!! {fayl}: рядов найдено {len(ryady)}, ждали {len(setka)}'); return []
    sdelano = []
    for (y0, y1), imena in zip(ryady, setka):
        porog_v = max(3, int((y1 - y0) * 0.004))
        stolbcy = [sum(1 for y in range(y0, y1, 2) if px[x, y]) > porog_v for x in range(W)]
        gr = podobrat(stolbcy, len(imena), W)
        if len(gr) != len(imena):
            print(f'!! {fayl}, ряд {y0}-{y1}: предметов {len(gr)}, ждали {len(imena)}')
            continue
        for (x0, x1), imya in zip(gr, imena):
            kus = im.crop((x0, y0, x1, y1))
            k = (STORONA * (1 - 2 * POLE)) / max(kus.size)
            if k < 1:
                kus = kus.resize((max(1, round(kus.width * k)), max(1, round(kus.height * k))), Image.LANCZOS)
            fon = (0, 0, 0, 0) if im.mode == 'RGBA' else (255, 255, 255)
            holst = Image.new(im.mode, (STORONA, STORONA), fon)
            holst.paste(kus, ((STORONA - kus.width) // 2, (STORONA - kus.height) // 2))
            p = os.path.join(OUT, unit, imya + '.webp')
            os.makedirs(os.path.dirname(p), exist_ok=True)
            holst.save(p, 'WEBP', quality=88, method=4)
            sdelano.append(f'{unit}/{imya}')
    return sdelano


if __name__ == '__main__':
    vsego = []
    for f, (u, s) in LISTY.items():
        r = rezat(f, u, s)
        print(f, '→', len(r))
        vsego += r
    print('всего нарезано', len(vsego))
