"""Распечатки по возрастам (Анна, 16.12.2026): раскраски для конкурса и тетрадь — по PDF на возраст.

python3 splat/tools/build_print_v2.py
Исходники: media/print/konkurs (раскраски), media/print/tetradka2 (вещи, сцены, раскраски по номерам/словам).
Результат: print/v2/*.pdf и превью print/v2/*.png.
На раскрасках — тюбик SPLAT Kids и английские слова контурными буквами (их тоже раскрашивают).
"""
import os, random, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_notebook as nb
from build_notebook import font, put, W, H, M, INK, GREY, RED, BLUE, SKY, MINT, GOLD
from splat_logo import draw_logo
from color_by import regions, label

ROOT = nb.ROOT
OUT = os.path.join(ROOT, 'print', 'v2')
KON = os.path.join(ROOT, 'media', 'print', 'konkurs')
T2 = os.path.join(ROOT, 'media', 'print', 'tetradka2')
SITE = nb.SITE
PURPLE = (124, 92, 170)
AGE = {'4-6': '4–6 лет', '7-9': '7–9 лет', '10-12': '10–12 лет'}


SPLAT_ITEMS = {'toothbrush': 'brush', 'toothpaste': 'tube'}   # щётка и паста — настоящие SPLAT (Анна, 16.12.2026)


def V(name):
    """Вещь с цветного листа (промпт 9, Анна 16.12.2026); щётка и паста — из урока, это товары SPLAT."""
    if name in SPLAT_ITEMS:
        im = Image.open(os.path.join(ROOT, 'media', 'lesson', SPLAT_ITEMS[name] + '.webp')).convert('RGBA')
        return im.crop(im.split()[3].getbbox())
    return Image.open(os.path.join(T2, 'veshi', name + '.png')).convert('RGBA')


def P(name):
    return V(name) if os.path.exists(os.path.join(T2, 'veshi', name + '.png')) else name


def page(age, right, title, sub=None):
    p = Image.new('RGB', (W, H), 'white')
    d = ImageDraw.Draw(p)
    draw_logo(d, M, M, 92)
    d.text((W - M, M + 30), right, font=font('Nunito', 34, 'ExtraBold'), fill=BLUE, anchor='rm')
    d.text((W - M, M + 74), AGE[age], font=font('Nunito', 30, 'Bold'), fill=GREY, anchor='rm')
    size = 72
    while d.textlength(title, font=font('Nunito', size, 'Black')) > W - 2 * M and size > 40:
        size -= 2
    d.text((W // 2, M + 205), title, font=font('Nunito', size, 'Black'), fill=INK, anchor='mm')
    if sub:
        d.multiline_text((W // 2, M + 290), sub, font=font('Nunito', 34, 'Bold'), fill=GREY, anchor='mm', align='center', spacing=8)
    d.text((W // 2, H - M + 20), f'Игры, конкурс и бесплатный урок: {SITE}', font=font('Nunito', 28, 'Bold'), fill=(150, 158, 178), anchor='mm')
    return p, d


def fit_paste(p, im, box, radius=0):
    x0, y0, x1, y1 = box
    k = min((x1 - x0) / im.width, (y1 - y0) / im.height)
    im = im.resize((int(im.width * k), int(im.height * k)), Image.LANCZOS)
    x, y = int(x0 + (x1 - x0 - im.width) / 2), int(y0 + (y1 - y0 - im.height) / 2)
    if radius:
        mask = Image.new('L', im.size, 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, im.width, im.height), radius, fill=255)
        p.paste(im.convert('RGB'), (x, y), mask)
    elif im.mode == 'RGBA':
        p.paste(im, (x, y), im)
    else:
        p.paste(im, (x, y))
    return x, y, k


def dashed_box(d, box, col=(150, 170, 200), w=5, step=26):
    x0, y0, x1, y1 = box
    for t in range(int(x0) + 8, int(x1) - 8, step):
        d.line((t, y0, t + step / 2, y0), fill=col, width=w); d.line((t, y1, t + step / 2, y1), fill=col, width=w)
    for t in range(int(y0) + 8, int(y1) - 8, step):
        d.line((x0, t, x0, t + step / 2), fill=col, width=w); d.line((x1, t, x1, t + step / 2), fill=col, width=w)


# ===================== раскраски для конкурса =====================
def tube_lineart():
    """Контурный тюбик SPLAT KIDS с листа «набор» (промпт 2, первая версия) — внутри белый, чтобы ставить поверх фона."""
    src = Image.open(os.path.join(KON, 'r2_nabor_otkl.png')).convert('L').crop((690, 15, 975, 435))
    a = np.asarray(src) < 128
    sil = ndimage.binary_fill_holes(ndimage.binary_closing(a, iterations=3))
    rgba = Image.new('RGBA', src.size, (255, 255, 255, 0))
    arr = np.zeros((src.height, src.width, 4), 'uint8')
    arr[sil] = (255, 255, 255, 255)
    arr[a] = (0, 0, 0, 255)
    return Image.fromarray(arr)


def add_tube(im, box, angle=0):
    t = tube_lineart()
    if angle:
        t = t.rotate(angle, expand=True, resample=Image.BICUBIC)
    x0, y0, x1, y1 = box
    k = min((x1 - x0) / t.width, (y1 - y0) / t.height)
    t = t.resize((int(t.width * k), int(t.height * k)), Image.LANCZOS)
    im.paste(t, (int(x0 + (x1 - x0 - t.width) / 2), int(y1 - t.height)), t)


def tags(im, items, size):
    """Слова контурными буквами в белой плашке рядом с вещью; место ищем там, где меньше всего линий рисунка."""
    d = ImageDraw.Draw(im)
    ink = np.asarray(im.convert('L')) < 128
    # фон — белое, связанное с краем листа; плашку лучше ставить туда, а не на пингвинёнка
    lab, _ = ndimage.label(~ndimage.binary_dilation(ink, iterations=2))
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    busy = ndimage.binary_dilation(ink, iterations=4) | ~bg
    cs = np.pad(busy.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    f = font('Nunito', size, 'Black')
    taken = []
    for word, (ix, iy) in items:
        tw = d.textlength(word, font=f) + size * .7
        th = size * 1.35
        best = None
        for r in range(int(size * 1.6), int(size * 9), 14):
            for a in np.linspace(0, 2 * np.pi, 36, endpoint=False):
                cx, cy = ix + r * np.cos(a), iy + r * np.sin(a)
                x0, y0, x1, y1 = int(cx - tw / 2), int(cy - th / 2), int(cx + tw / 2), int(cy + th / 2)
                if x0 < 12 or y0 < 12 or x1 > im.width - 12 or y1 > im.height - 12:
                    continue
                if any(not (x1 + 10 < a0 or x0 - 10 > a1 or y1 + 10 < b0 or y0 - 10 > b1) for a0, b0, a1, b1 in taken):
                    continue
                cover = cs[y1, x1] - cs[y0, x1] - cs[y1, x0] + cs[y0, x0]
                score = cover / (tw * th) * 3000 + r * .45
                if best is None or score < best[0]:
                    best = (score, x0, y0, x1, y1, cx, cy)
        _, x0, y0, x1, y1, cx, cy = best
        taken.append((x0, y0, x1, y1))
        # пунктирная ниточка к вещи
        L = np.hypot(ix - cx, iy - cy); n = int(L / 16)
        for k in range(n):
            t0, t1 = k / n, (k + .45) / n
            px0, py0 = cx + (ix - cx) * t0, cy + (iy - cy) * t0
            if x0 - 4 < px0 < x1 + 4 and y0 - 4 < py0 < y1 + 4:
                continue
            d.line((px0, py0, cx + (ix - cx) * t1, cy + (iy - cy) * t1), fill=(60, 60, 60), width=3)
        d.ellipse((ix - 6, iy - 6, ix + 6, iy + 6), fill=(60, 60, 60))
        d.rounded_rectangle((x0, y0, x1, y1), int(th / 2), fill='white', outline=(60, 60, 60), width=3)
        d.text((cx, cy + size * .05), word, font=f, fill='white', stroke_width=max(2, size // 16), stroke_fill='black', anchor='mm')
    return im


COLORINGS = {
    '4-6': [
        ('Пингвинёнок чистит зубки', os.path.join(ROOT, 'media/print/coloring_v2.png'), None,
         [('toothbrush', (125, 745)), ('toothpaste', (820, 940)), ('cup', (170, 1290))]),
        ('Пингвинёнок моет лапки', os.path.join(KON, 'r1_moet_lapki.png'), ((850, 960, 1000, 1166), 0, (815, 1166, 1035, 1196)),
         [('soap', (190, 850)), ('water', (330, 800)), ('towel', (970, 600)), ('toothpaste', (925, 1060))]),
        ('Пингвинёнок купает мишку', os.path.join(KON, 'r2_kupaet_mishku.png'), None,
         [('shampoo', (950, 470)), ('toothbrush', (230, 1090)), ('cup', (190, 1250)), ('toothpaste', (580, 1240)), ('comb', (930, 1270))]),
    ],
    '7-9': [
        ('Пингвинёнок в ванной', os.path.join(KON, 'r3_v_vannoj.png'), None,
         [('toothbrush', (320, 650)), ('cup', (170, 990)), ('toothpaste', (790, 1050)), ('soap', (850, 930)), ('towel', (830, 560)), ('water', (510, 950))]),
        ('Пингвинёнок причёсывается', os.path.join(KON, 'r4_prichesyvaetsya.png'), None,
         [('hairbrush', (240, 380)), ('comb', (300, 1250)), ('floss', (590, 1230)), ('toothpaste', (905, 940))]),
        ('Пингвинёнок в ванне', os.path.join(KON, 'r5_v_vanne.png'), None,
         [('sponge', (230, 560)), ('soap', (380, 1075)), ('toothpaste', (915, 1040)), ('towel', (860, 300)), ('duck', (850, 830))]),
    ],
    '10-12': [
        ('Ванная в ледяном замке', os.path.join(KON, 'r6_ledyanoj_zamok.png'), None,
         [('toothbrush', (240, 520)), ('cup', (165, 650)), ('toothpaste', (400, 560)), ('towel', (930, 700)), ('bathtub', (560, 1150))]),
        ('Полка пингвинёнка', os.path.join(KON, 'r7_polka.png'), None,
         [('shampoo', (290, 620)), ('shower gel', (580, 620)), ('mouthwash', (860, 620)), ('tissues', (280, 980)),
          ('hairbrush', (770, 1000)), ('floss', (260, 1260)), ('toothpaste', (548, 1260))]),
        ('После душа', os.path.join(KON, 'r8_posle_dusha.png'), ((885, 520, 1005, 702), 0, (835, 702, 1035, 730)),
         [('towel', (300, 1080)), ('mouthwash', (475, 1000)), ('shower gel', (580, 170)), ('shampoo', (700, 170)),
          ('tissues', (880, 180)), ('toothpaste', (945, 610))]),
    ],
}
TAG = {'4-6': 50, '7-9': 42, '10-12': 37}


def num_spot(im, ix, iy, r, taken=()):
    """Место для кружка с цифрой у вещи: рядом с точкой вещи, на свободном белом, не на других кружках (Анна, 16.12.2026)."""
    raw = np.asarray(im.convert('L')) < 128
    ink = ndimage.binary_dilation(raw, iterations=2)
    cs = np.pad(ink.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    # белое внутри вещей (не связано с краем листа) — туда кружок лучше не ставить, только задеть край
    lab, _ = ndimage.label(~ink)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    inside = ~np.isin(lab, list(edge)) & ~ink
    ci = np.pad(inside.cumsum(0).cumsum(1), ((1, 0), (1, 0)))
    best = None
    for dist in range(0, int(r * 6), 4):
        for a in np.linspace(0, 2 * np.pi, 32, endpoint=False):
            cx, cy = ix + dist * np.cos(a), iy + dist * np.sin(a)
            x0, y0, x1, y1 = int(cx - r), int(cy - r), int(cx + r), int(cy + r)
            if x0 < 4 or y0 < 4 or x1 > im.width - 4 or y1 > im.height - 4:
                continue
            if any(np.hypot(cx - tx, cy - ty) < 2 * r + 8 for tx, ty in taken):
                continue
            cov = (cs[y1, x1] - cs[y0, x1] - cs[y1, x0] + cs[y0, x0]) / (4 * r * r)
            ins = (ci[y1, x1] - ci[y0, x1] - ci[y1, x0] + ci[y0, x0]) / (4 * r * r)
            sc = cov * 3 + ins * 1.2 + dist / (r * 6)
            if best is None or sc < best[0]:
                best = (sc, cx, cy)
    return best[1], best[2]


def coloring_pages(age):
    """Лист для конкурса — только логотипы, картинка и слова (Анна, 16.12.2026): инструкции живут на сайте."""
    out = []
    for i, (title, path, tube, words) in enumerate(COLORINGS[age], 1):
        im = Image.open(path).convert('RGB')
        im = Image.eval(im, lambda v: 255 if v > 200 else v)
        if tube:
            add_tube(im, *tube[:2])
            if len(tube) > 2:  # полочка под тюбиком: паста не лежит на полу (Анна, 22.12.2026)
                x0, y0, x1, y1 = tube[2]
                di = ImageDraw.Draw(im)
                di.rounded_rectangle((x0, y0, x1, y1), radius=10, fill='white', outline='black', width=7)
                for bx in (x0 + 30, x1 - 60):
                    di.polygon([(bx, y1), (bx + 30, y1), (bx + 30, y1 + 50)], fill='white', outline='black', width=6)
                    di.line([(bx, y1), (bx + 30, y1 + 50)], fill='black', width=7); di.line([(bx + 30, y1), (bx + 30, y1 + 50)], fill='black', width=7)
        r = 22
        spots = []
        for _, (x, y) in words:
            spots.append(num_spot(im, x, y, r, spots))
        di = ImageDraw.Draw(im)
        for n, (cx, cy) in enumerate(spots, 1):
            di.ellipse((cx - r, cy - r, cx + r, cy + r), fill='white', outline='black', width=3)
            di.text((cx, cy), str(n), font=font('Nunito', 28, 'Black'), fill='black', anchor='mm')
        p = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(p)
        draw_logo(d, M, M, 92)
        rows = (len(words) + 2) // 3
        key_top = H - M - rows * 105
        fit_paste(p, im, (M, M + 150, W - M, key_top - 30))
        cw = (W - 2 * M) / 3
        for n, (w, _) in enumerate(words):
            cx, cy = M + cw * (n % 3) + 50, key_top + 50 + (n // 3) * 105
            d.ellipse((cx - 34, cy - 34, cx + 34, cy + 34), outline='black', width=4)
            d.text((cx, cy), str(n + 1), font=font('Nunito', 42, 'Black'), fill='black', anchor='mm')
            d.text((cx + 58, cy), w, font=font('Nunito', 56, 'Black'), fill='white', stroke_width=3, stroke_fill='black', anchor='lm')
        out.append(p)
    return out


# ===================== тетрадь: общие листы =====================
WORDS = {
    '4-6': ['toothbrush', 'toothpaste', 'cup', 'soap', 'towel', 'water', 'sponge', 'comb', 'shampoo'],
    '7-9': ['toothbrush', 'toothpaste', 'cup', 'soap', 'towel', 'comb', 'sponge', 'hairbrush', 'floss'],
    '10-12': ['toothbrush', 'toothpaste', 'cup', 'towel', 'floss', 'mouthwash', 'shampoo', 'tissues', 'hairbrush', 'shower_gel'],
}
EN = lambda n: n.replace('_', ' ')


def stamp_slot(d, cx, cy, r):
    for a in range(0, 360, 10):
        d.arc((cx - r, cy - r, cx + r, cy + r), a, a + 6, fill=(150, 190, 225), width=6)


def diary(age):
    en = age == '10-12'
    title = 'My Smile Diary: 7 days' if en else 'Мой трекер: 7 дней здоровой улыбки'
    sub = ('Почистил зубы утром и вечером — приклей наклейку или нарисуй печать.\nВ конце строки напиши по-английски, чем ты сегодня пользовался.' if en else
           'Почистил зубки утром и вечером — приклей наклейку\nили нарисуй печать в кружке этого дня.')
    p, d = page(age, 'Тетрадь пингвинёнка', title, sub)
    top, bot = M + 410, H - M - 110
    rh = (bot - top) // 8
    stamp = Image.open(os.path.join(ROOT, 'media/games/stamp_print.webp')).convert('RGBA')
    x_day, x_m, x_e = M + 30, M + (330 if en else 720), M + (680 if en else 1110)
    nb.sun(d, x_m, top + rh // 2, 28)
    nb.moon(d, x_e, top + rh // 2, 30)
    f_h = font('Nunito', 40, 'Black')
    d.text((x_m + 60, top + rh // 2), 'Morning' if en else 'Утро', font=f_h, fill=INK, anchor='lm')
    d.text((x_e + 60, top + rh // 2), 'Evening' if en else 'Вечер', font=f_h, fill=INK, anchor='lm')
    if en:
        d.text((M + 1010, top + rh // 2), 'Today I used:', font=f_h, fill=INK, anchor='lm')
    poses = ['p_happy', 'p_wave', 'ph_brush', 'ph_jump', 'p_point', 'ph_stand', 'p_surprised']
    for i in range(7):
        y0 = top + (i + 1) * rh
        d.rounded_rectangle((M, y0 + 8, W - M, y0 + rh - 8), 34, fill=SKY if i % 2 == 0 else (244, 250, 255))
        d.text((x_day, y0 + rh // 2), f'DAY {i + 1}', font=font('Nunito', 46, 'Black'), fill=INK, anchor='lm')
        if not en:
            put(p, poses[i], (x_day + 250, y0 + 18, x_day + 400, y0 + rh - 18))
        r = rh // 2 - 26
        for cx in (x_m + 30, x_e + 30):
            stamp_slot(d, cx, y0 + rh // 2, r)
        if en:
            d.line((M + 1010, y0 + rh - 40, W - M - 30, y0 + rh - 40), fill=(150, 170, 200), width=4)
    # пример печати
    sp = stamp.resize((120, 120), Image.LANCZOS); p.paste(sp, (x_day + (120 if en else 470), top + rh // 2 - 60), sp)
    pages = [p]
    r_slot = rh // 2 - 26
    p2, d2 = page(age, 'Тетрадь пингвинёнка', 'Наклейки для трекера', 'Вырежи наклейку по кругу и приклей в кружок дня.\nМожно распечатать на бумаге-самоклейке.')
    names = WORDS[age] + ['p_happy', 'p_wave', 'ph_jump', 'tooth', 'duck', 'ph_brush']
    cols, rows = 5, 6
    top2, bot2 = M + 400, H - M - 140
    cw, ch = (W - 2 * M) // cols, (bot2 - top2) // rows
    rr = min(r_slot - 6, (bot2 - top2) // rows // 2 - 32)
    for k in range(cols * rows):
        c, r_ = k % cols, k // cols
        cx, cy = M + c * cw + cw // 2, top2 + r_ * ch + ch // 2
        d2.ellipse((cx - rr, cy - rr, cx + rr, cy + rr), fill=[(255, 244, 205), (226, 246, 241), (232, 243, 255), (255, 236, 240)][(r_ + c) % 4])
        for a in range(0, 360, 12):
            d2.arc((cx - rr - 4, cy - rr - 4, cx + rr + 4, cy + rr + 4), a, a + 6, fill=(170, 178, 196), width=3)
        n = names[k % len(names)]
        put(p2, P(n), (cx - rr * .7, cy - rr * .7, cx + rr * .7, cy + rr * .7))
    pages.append(p2)
    return pages


def maze_page(age, title, sub, cols, rows, seed, end, col):
    p, d = page(age, 'Тетрадь пингвинёнка', title, sub)
    nb.draw_maze(p, d, (M + 120, M + 640, W - M - 120, H - M - 330), cols, rows, seed, 'p_wave', V(end), col)
    return p


# Памятки по возрастам (Анна, 16.12.2026): только то, в чём сходятся SPLAT, NHS, ADA и AAP;
# про фтор не пишем вовсе; после чистки — как в инструкции SPLAT Kids: ополоснуть рот небольшим количеством воды.
RINSE = 'Сплюнь пасту. Набери в рот немного воды, подержи 20–30 секунд и выплюни.'
MEMO = {
    '4-6': ('Как чистить зубы без уговоров', 'Памятка для родителей', [
        ('Чистите вместе', 'Дети повторяют за взрослыми. Встаньте рядом у зеркала — и чистите зубы одновременно.'),
        ('Игра вместо уговоров', '«Помоги пингвинёнку прогнать микробов!» — сказка работает лучше, чем «надо».'),
        ('Песенка-таймер', 'Чистим 2 минуты — столько, сколько звучит любимая песенка.'),
        ('Сначала игрушке', 'Пусть малыш «почистит зубки» мишке или кукле, а потом — себе.'),
        ('Раз-два, по 10 раз', 'Выдавите на мягкую щётку немного пасты — размером с горошину. Раз: чистите жевательные зубы движениями вперёд-назад, по 10 раз сверху и снизу. Два: попросите малыша сомкнуть зубы и чистите их кружочками, по 10 раз с каждой стороны.'),
        ('После чистки', 'Пусть малыш сплюнет пасту, наберёт в рот немного воды, подержит 20–30 секунд и выплюнет.'),
        ('Свой ритуал', 'Утром после завтрака и вечером перед сном, в одном и том же месте. Хвалите за старание — наклейка в трекер.'),
        ('Вкусная паста', 'Детская паста со вкусом, который нравится ребёнку, такая как SPLAT Kids, превращает чистку в удовольствие.'),
    ], [('Take a toothbrush!', 'возьми щётку'), ('Brush, brush, brush!', 'чистим, чистим'), ('Smile!', 'улыбнись')]),
    '7-9': ('Чистим зубы вместе — каждый день', 'Памятка для родителей', [
        ('Рутина', 'Утром после завтрака и вечером перед сном, в одно и то же время — так чистка становится привычкой.'),
        ('Вместе у зеркала', 'Чистите зубы рядом с ребёнком: он видит, как это делаете вы, и не пропускает вечер.'),
        ('Две минуты', 'Любимая песня или песочные часы — и никто не бросает щётку через полминуты.'),
        ('Как чистить', 'Выдавите на мягкую щётку немного пасты — размером с горошину. Чистите маленькими кружочками: сначала зубы снаружи, потом изнутри, потом сверху, где жуём. У края дёсен — особенно аккуратно.'),
        ('После чистки', 'Пусть ребёнок сплюнет пасту, наберёт в рот немного воды, подержит 20–30 секунд и выплюнет.'),
        ('Трекер на виду', 'Наклейка за каждую чистку утром и вечером. Семь дней подряд — маленький праздник.'),
        ('Новая щётка', 'Раз в 3–4 месяца или раньше, если щетинки растрепались. Пусть ребёнок выберет её сам.'),
    ], [("It's time to brush!", 'пора чистить зубы'), ('Two minutes!', 'две минуты'), ('Spit it out!', 'сплюнь'), ('Good job!', 'молодец')]),
    '10-12': ('Как я чищу зубы', 'Памятка для тебя', [
        ('Два раза в день', 'Чисти зубы утром после завтрака и вечером перед сном. Каждый раз — 2 минуты.'),
        ('Паста', 'Выдави на мягкую щётку немного пасты — размером с горошину.'),
        ('Как чистить', 'Води щёткой маленькими кружочками: сначала по зубам снаружи, потом изнутри, потом сверху, где жуём. У края дёсен чисти особенно аккуратно.'),
        ('После чистки', RINSE),
        ('Зубная нить', 'Раз в день почисти зубной нитью промежутки между зубами: туда щётка не достаёт.'),
        ('Ополаскиватель', 'Ополаскиватель освежает дыхание, но щётку и пасту он не заменяет.'),
        ('Новая щётка', 'Меняй щётку раз в 3–4 месяца или раньше, если щетинки растрепались.'),
    ], [('Morning: First I brush my teeth,', 'then I wash my face.'), ('Evening: First I take a shower,', 'then I brush my teeth and use floss.')]),
}


def memo(age):
    title, sub, tips, phrases = MEMO[age]
    p, d = page(age, 'Тетрадь пингвинёнка', title, sub)
    top = M + 380
    y = top
    ft, fx = font('Nunito', 40, 'Black'), font('Nunito', 32, 'Bold')
    for i, (t, txt) in enumerate(tips):
        d.ellipse((M, y, M + 76, y + 76), fill=[BLUE, MINT, GOLD, RED][i % 4])
        d.text((M + 38, y + 38), str(i + 1), font=font('Nunito', 42, 'Black'), fill='white', anchor='mm')
        d.text((M + 110, y + 8), t, font=ft, fill=INK, anchor='la')
        words, line, lines = txt.split(), '', []
        for w in words:
            if d.textlength(line + ' ' + w, font=fx) > W - 2 * M - 110 - 330 * (i < 2):
                lines.append(line); line = w
            else:
                line = (line + ' ' + w).strip()
        lines.append(line)
        for j, l in enumerate(lines):
            d.text((M + 110, y + 62 + j * 44), l, font=fx, fill=GREY, anchor='la')
        y += 62 + len(lines) * 44 + 30
    put(p, 'ph_brush', (W - M - 320, top - 30, W - M, top + 330))
    y += 10
    bh = 100 + len(phrases) * 52
    d.rounded_rectangle((M, y, W - M, y + bh), 36, fill=SKY)
    d.text((M + 40, y + 50), 'Say it in English:' if age == '10-12' else 'Говорите во время чистки по-английски:', font=font('Nunito', 38, 'Black'), fill=INK, anchor='lm')
    for j, (en, ru) in enumerate(phrases):
        d.text((M + 40, y + 115 + j * 52), en, font=font('Nunito', 36, 'Black'), fill=BLUE, anchor='lm')
        x2 = M + 40 + d.textlength(en, font=font('Nunito', 36, 'Black')) + 20 if age == '10-12' else M + 520
        d.text((x2, y + 115 + j * 52), ru if age == '10-12' else '— ' + ru, font=fx if age != '10-12' else font('Nunito', 36, 'Black'), fill=GREY if age != '10-12' else BLUE, anchor='lm')
    return p


def retag(p, age):
    d = ImageDraw.Draw(p)
    d.rectangle((W - M - 420, M, W - M, M + 100), fill='white')
    d.text((W - M, M + 30), 'Тетрадь пингвинёнка', font=font('Nunito', 34, 'ExtraBold'), fill=BLUE, anchor='rm')
    d.text((W - M, M + 74), AGE[age], font=font('Nunito', 30, 'Bold'), fill=GREY, anchor='rm')
    return p


# ===================== 4–6 =====================
def shadows46():
    p, d = page('4-6', 'Тетрадь пингвинёнка', 'Найди тень', 'Соедини каждую картинку с её тенью.')
    names = ['toothbrush', 'cup', 'soap', 'sponge', 'comb']
    order = [2, 4, 0, 1, 3]
    top, bot = M + 420, H - M - 120
    rh = (bot - top) // 5
    for i, n in enumerate(names):
        y0 = top + i * rh
        put(p, V(n), (M + 140, y0 + 30, M + 380, y0 + rh - 30))
        nb.ring_dot(d, M + 540, y0 + rh // 2)
        sh = V(names[order[i]]); a = sh.split()[3]
        sil = Image.new('RGBA', sh.size, (120, 132, 160, 255)); sil.putalpha(a)
        put(p, sil, (W - M - 380, y0 + 30, W - M - 140, y0 + rh - 30))
        nb.ring_dot(d, W - M - 540, y0 + rh // 2)
    return p


def odd46():
    p, d = page('4-6', 'Тетрадь пингвинёнка', 'Что лишнее?', 'В каждом ряду одна картинка лишняя. Обведи её\nи расскажи, почему она лишняя.')
    rows = [['toothbrush', 'toothpaste', 'fish', 'cup'], ['soap', 'boot', 'sponge', 'towel'],
            ['cake', 'comb', 'shampoo', 'water'], ['snowball', 'icicle', 'ice_cube', 'duck']]
    top, bot = M + 420, H - M - 120
    rh, cw = (bot - top) // 4, (W - 2 * M) // 4
    for r, row in enumerate(rows):
        y0 = top + r * rh
        d.rounded_rectangle((M, y0 + 14, W - M, y0 + rh - 14), 40, fill=[SKY, (244, 250, 255)][r % 2])
        for c, n in enumerate(row):
            put(p, P(n), (M + c * cw + 50, y0 + 60, M + (c + 1) * cw - 50, y0 + rh - 60))
    return p


def pattern46():
    p, d = page('4-6', 'Тетрадь пингвинёнка', 'Продолжи ряд', 'Посмотри, что за чем идёт, и дорисуй в пустой клеточке.')
    rows = [['toothbrush', 'cup', 'toothbrush', 'cup', 'toothbrush', None],
            ['soap', 'soap', 'towel', 'soap', 'soap', None],
            ['comb', 'sponge', 'comb', 'sponge', 'comb', None],
            ['water', 'toothpaste', 'toothpaste', 'water', 'toothpaste', None]]
    top, bot = M + 420, H - M - 120
    rh, cw = (bot - top) // 4, (W - 2 * M) // 6
    for r, row in enumerate(rows):
        y0 = top + r * rh
        for c, n in enumerate(row):
            x0 = M + c * cw
            box = (x0 + 12, y0 + rh // 2 - cw // 2 + 12, x0 + cw - 12, y0 + rh // 2 + cw // 2 - 12)
            if n:
                d.rounded_rectangle(box, 26, fill=SKY)
                put(p, V(n), (box[0] + 18, box[1] + 18, box[2] - 18, box[3] - 18))
            else:
                dashed_box(d, box)
    return p


def count46():
    """«Посчитай» — вещи вперемешку на полках пингвинёнка (вариант Б, Анна, 16.12.2026)."""
    p, d = page('4-6', 'Тетрадь пингвинёнка', 'Сосчитай и напиши', 'Посмотри на полки пингвинёнка. Сколько здесь щёток,\nстаканчиков, мыла и губок? Напиши цифру.')
    plan = [('toothbrush', 3), ('cup', 2), ('soap', 4), ('sponge', 5)]
    items = [n for n, k in plan for _ in range(k)]
    random.Random(3).shuffle(items)
    top, ans = M + 400, H - M - 330
    per = [4, 3, 4, 3]
    hh = (ans - 60 - top) // len(per)
    it = iter(items)
    for r, n in enumerate(per):
        y = top + r * hh
        sy = y + hh - 40
        d.rounded_rectangle((M + 50, sy, W - M - 50, sy + 30), 12, fill=(222, 182, 132), outline=(165, 120, 75), width=4)
        d.rectangle((M + 80, sy + 30, M + 110, sy + 52), fill=(190, 145, 95))
        d.rectangle((W - M - 110, sy + 30, W - M - 80, sy + 52), fill=(190, 145, 95))
        cw = (W - 2 * M - 160) / n
        for c in range(n):
            x0 = M + 80 + c * cw
            put(p, V(next(it)), (x0 + 30, y + 30, x0 + cw - 30, sy - 4))
    cw = (W - 2 * M) // 4
    for i, (n, k) in enumerate(plan):
        x0 = M + i * cw
        put(p, V(n), (x0 + 30, ans, x0 + 190, ans + 200))
        d.rounded_rectangle((x0 + 210, ans + 40, x0 + 330, ans + 160), 20, outline=INK, width=5, fill='white')
    return p


def by_number46():
    p, d = page('4-6', 'Тетрадь пингвинёнка', 'Раскраска по номерам', 'Посмотри на цифру и раскрась кусочек нужным цветом.')
    pal = {'white': (240, 240, 240), 'grey': (195, 195, 195), 'black': (55, 55, 55), 'yellow': (245, 215, 0),
           'blue': (60, 180, 245), 'orange': (245, 150, 0), 'red': (240, 20, 20)}
    key = [('1', 'red', (230, 40, 40)), ('2', 'yellow', (250, 215, 0)), ('3', 'blue', (60, 170, 240)),
           ('4', 'orange', (245, 150, 0)), ('5', 'grey', (190, 190, 190)), ('6', 'black', (60, 60, 60))]
    num = {k: n for n, k, _ in key}
    line, regs = regions(os.path.join(T2, 'po_nomeram_4-6.png'), pal)
    label(line, regs, lambda k: num.get(k), lambda s: font('Nunito', s, 'Black'))
    cw = (W - 2 * M) // 6
    for i, (n, _, c) in enumerate(key):
        cx, cy = M + i * cw + cw // 2, M + 420
        d.ellipse((cx - 55, cy - 55, cx + 55, cy + 55), fill=c, outline=INK, width=4)
        d.text((cx, cy), n, font=font('Nunito', 60, 'Black'), fill='white', stroke_width=4, stroke_fill=INK, anchor='mm')
    fit_paste(p, line, (M, M + 510, W - M, H - M - 90))
    return p


def notebook46():
    pages = diary('4-6')
    pages.append(maze_page('4-6', 'Лабиринт 1: к зубной щётке', 'Дойди до щётки и назови её по-английски.', 6, 7, 3, 'toothbrush', BLUE))
    pages.append(maze_page('4-6', 'Лабиринт 2: к пасте SPLAT Kids', 'Дойди до пасты и назови её по-английски.', 8, 9, 11, 'toothpaste', MINT))
    pages.append(retag(nb.diff_pair('diff_bath')[0], '4-6'))
    pages += [shadows46(), odd46(), pattern46(), retag(nb.penguin_pairs()[0], '4-6'), retag(nb.hidden()[0], '4-6'),
              count46(), by_number46(), memo('4-6')]
    return pages


# ===================== 7–9 =====================
def match79():
    p, d = page('7-9', 'Тетрадь пингвинёнка', 'Соедини слово с картинкой', 'Прочитай слово и соедини его линией с картинкой.\nНе читаешь — попроси маму прочитать вслух.')
    names = ['toothbrush', 'cup', 'soap', 'towel', 'comb', 'sponge']
    order = [3, 0, 5, 1, 4, 2]
    top, bot = M + 420, H - M - 120
    rh = (bot - top) // 6
    f = font('Nunito', 64, 'Black')
    for i, n in enumerate(names):
        y0 = top + i * rh
        put(p, V(n), (M + 120, y0 + 25, M + 360, y0 + rh - 25))
        nb.ring_dot(d, M + 470, y0 + rh // 2)
        nb.ring_dot(d, W - M - 520, y0 + rh // 2)
        d.text((W - M - 460, y0 + rh // 2), names[order[i]], font=f, fill=INK, anchor='lm')
    return p


def letter79():
    p, d = page('7-9', 'Тетрадь пингвинёнка', 'Впиши первую букву', 'Посмотри на картинку и впиши букву, с которой начинается слово.')
    names = ['soap', 'cup', 'towel', 'comb', 'sponge', 'floss', 'toothbrush', 'hairbrush']
    top, bot = M + 420, H - M - 120
    rh = (bot - top) // 4
    cw = (W - 2 * M) // 2
    f = font('Nunito', 62, 'Black')
    for i, n in enumerate(names):
        x0, y0 = M + (i % 2) * cw, top + (i // 2) * rh
        d.rounded_rectangle((x0 + 12, y0 + 14, x0 + cw - 12, y0 + rh - 14), 36, fill=[SKY, (244, 250, 255)][(i // 2 + i % 2) % 2])
        put(p, V(n), (x0 + 40, y0 + 50, x0 + 260, y0 + rh - 50))
        bx = x0 + 290
        d.rounded_rectangle((bx, y0 + rh // 2 - 50, bx + 90, y0 + rh // 2 + 50), 14, outline=INK, width=5, fill='white')
        rest = n[1:]
        size = 62
        while d.textlength(rest, font=font('Nunito', size, 'Black')) > cw - 420 and size > 30:
            size -= 2
        d.text((bx + 105, y0 + rh // 2), rest, font=font('Nunito', size, 'Black'), fill=INK, anchor='lm')
    return p


def inline79():
    p, d = page('7-9', 'Тетрадь пингвинёнка', 'Найди слово в строчке', 'В каждой строчке спряталось слово — то, что на картинке.\nНайди его и обведи.')
    rows = [('soap', 'kmSOAPrtel'), ('cup', 'wbnaCUPsio'), ('towel', 'rTOWELmnya'), ('comb', 'pxsiCOMBet'), ('sponge', 'aSPONGEbrd'), ('floss', 'muhFLOSSkt')]
    top, bot = M + 420, H - M - 120
    rh = (bot - top) // 6
    f = font('Nunito', 66, 'Black')
    for i, (n, s) in enumerate(rows):
        y0 = top + i * rh
        d.rounded_rectangle((M, y0 + 12, W - M, y0 + rh - 12), 36, fill=[SKY, (244, 250, 255)][i % 2])
        put(p, V(n), (M + 30, y0 + 30, M + 230, y0 + rh - 30))
        x = M + 290
        step = (W - M - 60 - x) / len(s)
        for k, ch in enumerate(s.upper()):
            d.text((x + step * (k + .5), y0 + rh // 2), ch, font=f, fill=INK, anchor='mm')
    return p


def diff79():
    p, d = page('7-9', 'Тетрадь пингвинёнка', 'Найди 5 отличий', 'Сравни две картинки и обведи, чем они отличаются.\nНазови по-английски всё, что видишь!')
    top, bot = M + 390, H - M - 110
    hh = (bot - top - 30) // 2
    for i, n in enumerate(['otlichiya_7-9_a', 'otlichiya_7-9_b']):
        im = Image.open(os.path.join(T2, n + '.png')).convert('RGB')
        fit_paste(p, im, (M, top + i * (hh + 30), W - M, top + i * (hh + 30) + hh), radius=30)
    return p


def hidden79():
    p, d = page('7-9', 'Тетрадь пингвинёнка', 'Найди спрятанные предметы', 'Найди на картинке всё, что нарисовано справа.\nНашёл — обведи и поставь галочку!')
    sc = Image.open(os.path.join(T2, 'spryatannoe_7-9.png')).convert('RGB')
    top, bot = M + 390, H - M - 110
    x, y, k = fit_paste(p, sc, (M, top, M + 1060, bot), radius=30)
    names = WORDS['7-9']
    colx0 = M + 1090
    chh = (bot - top) // len(names)
    for i, n in enumerate(names):
        yy = top + i * chh
        d.rounded_rectangle((colx0, yy + 6, W - M, yy + chh - 6), 22, outline=PURPLE, width=5, fill='white')
        # вещь вырезана из самой картинки — справа один в один (Анна, 16.12.2026)
        # просто предметы, как у 4–6; стакан — кружка с самой картинки (Анна, 16.12.2026)
        it = Image.open(os.path.join(T2, 'yarmarka_cut', 'cup.png')).convert('RGBA') if n == 'cup' else V(n)
        put(p, it, (colx0 + 24, yy + 18, colx0 + 250, yy + chh - 18))
        cx, cy = W - M - 60, yy + chh // 2
        d.rounded_rectangle((cx - 26, cy - 26, cx + 26, cy + 26), 8, outline=PURPLE, width=5)
    return p


def words_page(age):
    """«Мои слова» (Анна, 16.12.2026): чтобы вспомнить названия, даже если игры не проходили."""
    names = WORDS[age]
    p, d = page(age, 'Тетрадь пингвинёнка', 'Мои слова', 'Посмотри на картинки и прочитай слова.\nЗабыл, как пишется? Загляни сюда!')
    cols = 3 if len(names) <= 9 else 2
    rows = (len(names) + cols - 1) // cols
    top, bot = M + 400, H - M - 110
    cw, ch = (W - 2 * M) // cols, (bot - top) // rows
    for i, n in enumerate(names):
        x0, y0 = M + (i % cols) * cw, top + (i // cols) * ch
        d.rounded_rectangle((x0 + 12, y0 + 12, x0 + cw - 12, y0 + ch - 12), 30, fill=[SKY, (255, 244, 205), (226, 246, 241), (255, 236, 240)][i % 4])
        if cols == 3:
            put(p, V(n), (x0 + 60, y0 + 30, x0 + cw - 60, y0 + ch - 110))
            d.text((x0 + cw // 2, y0 + ch - 65), EN(n), font=font('Nunito', 50, 'Black'), fill=INK, anchor='mm')
        else:
            put(p, V(n), (x0 + 30, y0 + 25, x0 + 250, y0 + ch - 25))
            d.text((x0 + 290, y0 + ch // 2), EN(n), font=font('Nunito', 54, 'Black'), fill=INK, anchor='lm')
    return p


def notebook79():
    pages = diary('7-9') + [words_page('7-9')]
    pages += [match79(), letter79(), inline79(),
              maze_page('7-9', 'Лабиринт: к зубной щётке', 'Дойди до щётки и назови её по-английски.', 9, 10, 17, 'toothbrush', BLUE),
              diff79(), hidden79(), by_words1012('7-9'), memo('7-9')]
    return pages


# ===================== 10–12 =====================
def anagram1012():
    p, d = page('10-12', 'Тетрадь пингвинёнка', 'Собери слово из букв', 'Буквы перепутались. Посмотри на картинку\nи напиши слово правильно.')
    names = ['towel', 'floss', 'shampoo', 'tissues', 'mouthwash', 'hairbrush', 'cup', 'toothpaste']
    rnd = random.Random(12)
    top, bot = M + 420, H - M - 120
    rh = (bot - top) // len(names)
    for i, n in enumerate(names):
        y0 = top + i * rh
        d.rounded_rectangle((M, y0 + 8, W - M, y0 + rh - 8), 30, fill=[SKY, (244, 250, 255)][i % 2])
        put(p, V(n), (M + 20, y0 + 18, M + 180, y0 + rh - 18))
        letters = list(n)
        while ''.join(letters) == n:
            rnd.shuffle(letters)
        t = 56
        x = M + 210
        for k, ch in enumerate(letters):
            d.rounded_rectangle((x + k * (t + 8), y0 + 30, x + k * (t + 8) + t, y0 + 30 + t), 12, fill='white', outline=(150, 170, 200), width=3)
            d.text((x + k * (t + 8) + t / 2, y0 + 30 + t / 2), ch, font=font('Nunito', 40, 'Black'), fill=INK, anchor='mm')
        d.line((M + 210, y0 + rh - 30, W - M - 40, y0 + rh - 30), fill=(150, 170, 200), width=4)
    return p


def wordsearch1012():
    words = ['FLOSS', 'TOWEL', 'SOAP', 'CUP', 'SHAMPOO', 'TISSUES']
    N = 8
    rnd = random.Random(21)
    for _ in range(2000):
        g = [[None] * N for _ in range(N)]
        ok = True
        for w in words:
            for _t in range(200):
                hor = rnd.random() < .5
                r, c = (rnd.randrange(N), rnd.randrange(N - len(w) + 1)) if hor else (rnd.randrange(N - len(w) + 1), rnd.randrange(N))
                cells = [(r, c + k) if hor else (r + k, c) for k in range(len(w))]
                if all(g[a][b] in (None, w[k]) for k, (a, b) in enumerate(cells)):
                    for k, (a, b) in enumerate(cells):
                        g[a][b] = w[k]
                    break
            else:
                ok = False; break
        if ok:
            break
    for a in range(N):
        for b in range(N):
            if g[a][b] is None:
                g[a][b] = rnd.choice('ABDEGHKMNRVY')
    p, d = page('10-12', 'Тетрадь пингвинёнка', 'Найди слова', 'Слова спрятаны слева направо и сверху вниз. Найди и обведи все шесть.')
    cell = 140
    gx, gy = (W - N * cell) // 2, M + 400
    d.rounded_rectangle((gx - 20, gy - 20, gx + N * cell + 20, gy + N * cell + 20), 30, fill=SKY)
    for a in range(N):
        for b in range(N):
            d.text((gx + b * cell + cell / 2, gy + a * cell + cell / 2), g[a][b], font=font('Nunito', 70, 'Black'), fill=INK, anchor='mm')
    y0 = gy + N * cell + 60
    cw = (W - 2 * M) // 3
    names = {'FLOSS': 'floss', 'TOWEL': 'towel', 'SOAP': 'soap', 'CUP': 'cup', 'SHAMPOO': 'shampoo', 'TISSUES': 'tissues'}
    for i, w in enumerate(words):
        x0, yy = M + (i % 3) * cw, y0 + (i // 3) * 150
        put(p, V(names[w]), (x0 + 20, yy, x0 + 140, yy + 130))
        d.text((x0 + 160, yy + 65), w.lower(), font=font('Nunito', 48, 'Black'), fill=INK, anchor='lm')
    return p


def symbol(d, k, cx, cy, r, col=INK):
    w = max(4, int(r / 6))
    pts = lambda n, rot=0, rr=r: [(cx + rr * np.cos(rot + 2 * np.pi * i / n), cy + rr * np.sin(rot + 2 * np.pi * i / n)) for i in range(n)]
    if k == 0: d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col)
    elif k == 1: d.rectangle((cx - r * .85, cy - r * .85, cx + r * .85, cy + r * .85), fill=col)
    elif k == 2: d.polygon(pts(3, -np.pi / 2), fill=col)
    elif k == 3:
        s = []
        for i in range(10):
            rr = r if i % 2 == 0 else r * .45
            a = -np.pi / 2 + np.pi * i / 5
            s.append((cx + rr * np.cos(a), cy + rr * np.sin(a)))
        d.polygon(s, fill=col)
    elif k == 4:
        d.ellipse((cx - r, cy - r * .7, cx, cy + r * .2), fill=col); d.ellipse((cx, cy - r * .7, cx + r, cy + r * .2), fill=col)
        d.polygon([(cx - r * .95, cy - r * .1), (cx + r * .95, cy - r * .1), (cx, cy + r)], fill=col)
    elif k == 5: d.polygon(pts(4, -np.pi / 2), fill=col)
    elif k == 6:
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=col); d.ellipse((cx - r * .35, cy - r * 1.05, cx + r * 1.2, cy + r * .75), fill='white')
    elif k == 7:
        d.ellipse((cx - r * .7, cy - r * .1, cx + r * .7, cy + r), fill=col); d.polygon([(cx - r * .62, cy + r * .2), (cx + r * .62, cy + r * .2), (cx, cy - r)], fill=col)
    elif k == 8:
        d.rectangle((cx - r, cy - r * .28, cx + r, cy + r * .28), fill=col); d.rectangle((cx - r * .28, cy - r, cx + r * .28, cy + r), fill=col)
    elif k == 9: d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=col, width=w + 4)
    elif k == 10: d.polygon(pts(6, 0), fill=col)
    elif k == 11:
        d.polygon([(cx - r, cy - r * .3), (cx + r * .1, cy - r * .3), (cx + r * .1, cy - r * .8), (cx + r, cy), (cx + r * .1, cy + r * .8), (cx + r * .1, cy + r * .3), (cx - r, cy + r * .3)], fill=col)


ICONS = ['snowflake', 'mitten', 'tree', 'star', 'hat', 'snowball', 'icicle', 'sled', 'skate', 'moon', 'igloo', 'scarf']


def ICON(i):
    """Значки шифра — с листа Анны (промпт 2, 16.12.2026)."""
    return Image.open(os.path.join(T2, 'shifr', ICONS[i] + '.png')).convert('RGBA')


def cipher1012():
    letters = 'SOAPTWELFCMB'
    p, d = page('10-12', 'Тетрадь пингвинёнка', 'Шифр снеговика', 'Снеговик зашифровал четыре слова. Найди каждый значок в ключе\nи напиши под ним букву. Что получилось?')
    top = M + 400
    d.rounded_rectangle((M, top, W - M, top + 400), 36, fill=SKY)
    cw = (W - 2 * M) // 6
    for i, ch in enumerate(letters):
        cx, cy = M + (i % 6) * cw + cw // 2, top + 40 + (i // 6) * 190 + 60
        put(p, ICON(i), (cx - 95, cy - 55, cx - 5, cy + 55))
        d.text((cx + 40, cy), '= ' + ch, font=font('Nunito', 56, 'Black'), fill=INK, anchor='mm')
    words = ['SOAP', 'TOWEL', 'FLOSS', 'COMB']
    y = top + 450
    for w in words:
        n = len(w)
        step = 170
        x0 = (W - n * step) // 2
        for k, ch in enumerate(w):
            cx = x0 + k * step + step // 2
            put(p, ICON(letters.index(ch)), (cx - 55, y + 5, cx + 55, y + 110))
            d.rounded_rectangle((cx - 52, y + 120, cx + 52, y + 224), 14, outline=INK, width=4, fill='white')
        y += 300
    return p


def mistakes1012():
    p, d = page('10-12', 'Тетрадь пингвинёнка', 'Найди 8 ошибок', 'Что на картинке не на своём месте? Обведи\nи напиши по-английски, что это за вещь.')
    im = Image.open(os.path.join(T2, 'oshibki_10-12.png')).convert('RGB')
    top = M + 390
    x, y, k = fit_paste(p, im, (M, top, W - M, top + 960), radius=30)
    y0 = y + int(im.height * k) + 60
    cw = (W - 2 * M) // 2
    for i in range(8):
        xx, yy = M + (i % 2) * cw, y0 + (i // 2) * 120
        d.text((xx + 10, yy + 40), f'{i + 1}.', font=font('Nunito', 46, 'Black'), fill=INK, anchor='lm')
        d.line((xx + 80, yy + 70, xx + cw - 40, yy + 70), fill=(150, 170, 200), width=4)
    return p


def halves1012():
    p, d = page('10-12', 'Тетрадь пингвинёнка', 'Соедини половинки слов', 'Соедини начало и конец слова линией.\nНапиши целые слова внизу.')
    left = ['tooth', 'mouth', 'hair', 'sham', 'tis', 'tow']
    right = ['el', 'brush', 'paste', 'sues', 'wash', 'poo']
    top = M + 420
    rh = 140
    f = font('Nunito', 66, 'Black')
    for i in range(6):
        y = top + i * rh + rh // 2
        d.rounded_rectangle((M + 60, y - 55, M + 480, y + 55), 30, fill=SKY)
        d.text((M + 270, y), left[i], font=f, fill=INK, anchor='mm')
        nb.ring_dot(d, M + 540, y)
        nb.ring_dot(d, W - M - 540, y)
        d.rounded_rectangle((W - M - 480, y - 55, W - M - 60, y + 55), 30, fill=(255, 244, 205))
        d.text((W - M - 270, y), right[i], font=f, fill=INK, anchor='mm')
    y0 = top + 6 * rh + 70
    cw = (W - 2 * M) // 2
    for i in range(6):
        xx, yy = M + (i % 2) * cw, y0 + (i // 2) * 130
        d.text((xx + 10, yy + 40), f'{i + 1}.', font=font('Nunito', 46, 'Black'), fill=INK, anchor='lm')
        d.line((xx + 80, yy + 70, xx + cw - 40, yy + 70), fill=(150, 170, 200), width=4)
    return p


def wordmaze1012():
    """Лабиринт с развилками (Анна, 16.12.2026): клетки соединены дорожками, правильных путей несколько,
    есть тупики; линию можно вести только через правильно написанные слова."""
    p, d = page('10-12', 'Тетрадь пингвинёнка', 'Лабиринт правильных слов',
                'Проведи линию от START до FINISH по дорожкам. Шагать можно только\nна клеточки, где слово написано правильно. Дорог несколько — найди любую!')
    MAP = ['GGG.GG',
           '..G..G',
           'GGGG.G',
           'G..GGG',
           'GG...G',
           '.GGG.G',
           '...GGG']
    C, R = 6, 7
    good = ['towel', 'floss', 'soap', 'cup', 'shampoo', 'tissues', 'comb', 'sponge', 'water', 'mouthwash', 'hairbrush', 'toothpaste']
    bad = ['towal', 'flos', 'sope', 'kup', 'shampu', 'tisues', 'kom', 'spunge', 'woter', 'mousewash', 'hearbrush', 'toothpeste',
           'tavel', 'floos', 'sowp', 'kap', 'shempoo', 'tishues']
    rnd = random.Random(7)
    top, bot = M + 470, H - M - 120
    cw, ch = (W - 2 * M) // C, (bot - top) // R
    pw, ph = cw - 46, ch - 70
    ctr = lambda c, r: (M + c * cw + cw // 2, top + r * ch + ch // 2)
    # дорожки между всеми соседями — ребёнок сам выбирает, куда идти
    for r in range(R):
        for c in range(C):
            x, y = ctr(c, r)
            if c + 1 < C:
                d.line((x + pw // 2, y, x + cw - pw // 2, y), fill=(190, 200, 220), width=14)
            if r + 1 < R:
                d.line((x, y + ph // 2, x, y + ch - ph // 2), fill=(190, 200, 220), width=14)
    gi = bi = 0
    order_g = good[:]; rnd.shuffle(order_g)
    order_b = bad[:]; rnd.shuffle(order_b)
    for r in range(R):
        for c in range(C):
            x, y = ctr(c, r)
            if MAP[r][c] == 'G':
                w = order_g[gi % len(order_g)]; gi += 1
            else:
                w = order_b[bi % len(order_b)]; bi += 1
            d.rounded_rectangle((x - pw // 2, y - ph // 2, x + pw // 2, y + ph // 2), 26, fill=[SKY, (244, 250, 255)][(r + c) % 2], outline=(150, 170, 200), width=3)
            size = 42
            while d.textlength(w, font=font('Nunito', size, 'Black')) > pw - 24:
                size -= 2
            d.text((x, y), w, font=font('Nunito', size, 'Black'), fill=INK, anchor='mm')
    x, y = ctr(0, 0)
    d.text((x, y - ph // 2 - 26), 'START', font=font('Nunito', 40, 'Black'), fill=MINT, anchor='mm')
    x, y = ctr(C - 1, R - 1)
    d.text((x, y + ph // 2 + 30), 'FINISH', font=font('Nunito', 40, 'Black'), fill=RED, anchor='mm')
    return p


def sudoku1012():
    p, d = page('10-12', 'Тетрадь пингвинёнка', 'Судоку-дорисовка',
                'В каждой строке, каждом столбце и каждом квадрате 2×2 должны быть\nвсе четыре вещи. Дорисуй в пустые клетки, чего не хватает.')
    items = ['toothbrush', 'toothpaste', 'soap', 'towel']
    sol = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]]
    given = {(0, 0), (0, 3), (1, 1), (1, 2), (2, 0), (2, 3), (3, 1), (3, 2)}
    cell = 270
    gx, gy = (W - 4 * cell) // 2, M + 420
    for r in range(4):
        for c in range(4):
            x0, y0 = gx + c * cell, gy + r * cell
            d.rectangle((x0, y0, x0 + cell, y0 + cell), fill='white' if (r, c) not in given else SKY, outline=(150, 170, 200), width=3)
            if (r, c) in given:
                put(p, V(items[sol[r][c]]), (x0 + 30, y0 + 30, x0 + cell - 30, y0 + cell - 30))
    d.rectangle((gx, gy, gx + 4 * cell, gy + 4 * cell), outline=INK, width=8)
    d.line((gx + 2 * cell, gy, gx + 2 * cell, gy + 4 * cell), fill=INK, width=8)
    d.line((gx, gy + 2 * cell, gx + 4 * cell, gy + 2 * cell), fill=INK, width=8)
    y0 = gy + 4 * cell + 60
    d.text((W // 2, y0), 'Подпиши вещи по-английски:', font=font('Nunito', 40, 'Black'), fill=INK, anchor='mm')
    cw = (W - 2 * M) // 4
    for i, n in enumerate(items):
        x0 = M + i * cw
        put(p, V(n), (x0 + 60, y0 + 50, x0 + cw - 60, y0 + 230))
        d.line((x0 + 30, y0 + 300, x0 + cw - 30, y0 + 300), fill=(150, 170, 200), width=4)
    return p


def by_words1012(age='7-9'):
    """Перенесена в 7–9 (Анна, 16.12.2026)."""
    p, d = page(age, 'Тетрадь пингвинёнка', 'Раскрась по словам', 'В каждом кусочке написано слово. Найди его в ключе\nи раскрась кусочек этим цветом.')
    pal = {'white': (240, 240, 240), 'navy': (0, 50, 130), 'lblue': (150, 200, 245), 'yellow': (245, 215, 0), 'black': (55, 55, 55),
           'green': (30, 150, 50), 'orange': (245, 120, 0), 'red': (240, 30, 30), 'pink': (245, 130, 170)}
    key = [('towel', 'navy', (20, 50, 130)), ('water', 'lblue', (150, 200, 245)), ('cup', 'yellow', (250, 215, 0)), ('comb', 'black', (60, 60, 60)),
           ('floss', 'green', (30, 150, 50)), ('soap', 'orange', (245, 130, 0)), ('brush', 'red', (230, 40, 40)), ('sponge', 'pink', (245, 140, 180))]
    w = {k: n for n, k, _ in key}
    line, regs = regions(os.path.join(T2, 'po_slovam_10-12.png'), pal)
    label(line, regs, lambda k: w.get(k), lambda s: font('Nunito', s, 'Black'), min_r=8)
    cw = (W - 2 * M) // 4
    for i, (n, _, c) in enumerate(key):
        x0, y0 = M + (i % 4) * cw, M + 380 + (i // 4) * 80
        d.rounded_rectangle((x0 + 10, y0, x0 + 80, y0 + 60), 12, fill=c, outline=INK, width=3)
        d.text((x0 + 95, y0 + 30), n, font=font('Nunito', 44, 'Black'), fill=INK, anchor='lm')
    fit_paste(p, line, (M, M + 560, W - M, H - M - 90))
    return p


def notebook1012():
    return diary('10-12') + [words_page('10-12'), anagram1012(), wordsearch1012(), cipher1012(), mistakes1012(), halves1012(), wordmaze1012(),
                             sudoku1012(), memo('10-12')]


FILES = {
    'raskraski_4-6': lambda: coloring_pages('4-6'), 'raskraski_7-9': lambda: coloring_pages('7-9'), 'raskraski_10-12': lambda: coloring_pages('10-12'),
    'tetrad_4-6': notebook46, 'tetrad_7-9': notebook79, 'tetrad_10-12': notebook1012,
}


def main(only=None):
    os.makedirs(OUT, exist_ok=True)
    for name, fn in FILES.items():
        if only and name not in only:
            continue
        pages = fn()
        pages[0].save(os.path.join(OUT, name + '.pdf'), resolution=200, save_all=True, append_images=pages[1:])
        for i, pg in enumerate(pages):
            pg.resize((W // 4, H // 4), Image.LANCZOS).save(os.path.join(OUT, f'{name}_{i + 1:02d}.png'))
        print(name, len(pages), 'стр.')


if __name__ == '__main__':
    main(sys.argv[1:] or None)
