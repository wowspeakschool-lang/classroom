"""New Year 10–12: нарезка листов по альфа-каналу и сцен в webp.
Выход: media/newyear/10-12/<имя>.webp. Порядок предметов — ряды сверху вниз, в ряду слева направо."""
import os, sys
import numpy as np
from PIL import Image

D = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(D + '/../../../../media/newyear/10-12')
os.makedirs(OUT, exist_ok=True)

SHEETS = {
    'l1_boy': ['boy_wave', 'boy_think', 'boy_jump'],
    'l2_boy_b': ['boy_basket', 'boy_torch'],
    'l3_burglars': ['burglar_tall_sneak', 'burglar_round_sack', 'burglar_tall_scared', 'burglar_round_scared'],
    'l4_police': ['police_officer', 'police_car'],
    'l5_words_beg': ['w_door', 'w_window', 'w_lamp', 'w_bell', 'w_balloon', 'w_snowball', 'w_phone', 'w_house'],
    'l6_words_adv': ['w_bucket', 'w_feathers', 'w_rug', 'w_toy', 'w_net', 'w_stairs', 'w_badge'],
    'l7_traps': ['t_feathers', 't_rug', 't_balloons', 't_squeaky', 't_garland', 't_snowballs', 't_torch', 't_speaker'],
    'l8_bucket1': ['b_decorate', 'b_skating', 'b_fireworks', 'b_wish', 'b_presents', 'b_snowman'],
    'l9_bucket2': ['b_gingerbread', 'b_sledge', 'b_card', 'b_party', 'b_cocoa', 'b_movie'],
    'l10_emotions': ['boy_happy', 'boy_sad', 'boy_angry'],
    'g1_girl': ['girl_wave', 'girl_think', 'girl_jump'],
    'g2_girl_b': ['girl_basket', 'girl_torch'],
    'g3_girl_emo': ['girl_happy', 'girl_sad', 'girl_angry'],
}
SCENES = ['s1_house_dark', 's2_house_lit', 's3_front_dark', 's4_front_party', 's5_shop', 's6_comic_feathers', 's7_comic_slime',
          's8_comic_balloons', 's9_comic_net', 's10_boy_alone', 's11_police']


def comps(a, step=8, thr=40):
    """Связные области непрозрачного на сетке step×step; мелкие крошки откидываем."""
    h, w = a.shape
    g = a[:h // step * step, :w // step * step].reshape(h // step, step, w // step, step).max(axis=(1, 3)) > thr
    lab = np.zeros(g.shape, int); n = 0; boxes = []
    for y0, x0 in zip(*np.nonzero(g)):
        if lab[y0, x0]: continue
        n += 1; st = [(y0, x0)]; lab[y0, x0] = n; ys = [y0]; xs = [x0]; cnt = 0
        while st:
            y, x = st.pop(); cnt += 1
            for dy in (-2, -1, 0, 1, 2):
                for dx in (-2, -1, 0, 1, 2):
                    yy, xx = y + dy, x + dx
                    if 0 <= yy < g.shape[0] and 0 <= xx < g.shape[1] and g[yy, xx] and not lab[yy, xx]:
                        lab[yy, xx] = n; st.append((yy, xx)); ys.append(yy); xs.append(xx)
        boxes.append((cnt, min(xs) * step, min(ys) * step, (max(xs) + 1) * step, (max(ys) + 1) * step))
    big = max(b[0] for b in boxes)
    return [b[1:] for b in boxes if b[0] > big * 0.04]


def order(bs):
    bs = sorted(bs, key=lambda b: (b[1] + b[3]) / 2)
    rows = []
    for b in bs:
        cy = (b[1] + b[3]) / 2
        if rows and abs(cy - rows[-1][0]) < (b[3] - b[1]) * 0.45: rows[-1][1].append(b)
        else: rows.append([cy, [b]])
    return [b for _, r in rows for b in sorted(r, key=lambda b: b[0])]


def save(im, name, maxside=700):
    im.thumbnail((maxside, maxside), Image.LANCZOS)
    pad = round(max(im.size) * 0.08)
    c = Image.new('RGBA', (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0)); c.paste(im, (pad, pad))
    c.save(f'{OUT}/{name}.webp', quality=88, method=6)
    return c.size


if __name__ == '__main__':
    for sheet, names in SHEETS.items():
        im = Image.open(f'{D}/src_{sheet}.webp').convert('RGBA')
        a = np.array(im.split()[3])
        bs = order(comps(a))
        if names is None: names = [f'{sheet}_{i}' for i in range(len(bs))]
        print(sheet, len(bs), 'ожидалось', len(names))
        if len(bs) != len(names): continue
        for b, n in zip(bs, names):
            print('  ', n, save(im.crop(b), n))
    for s in SCENES:
        im = Image.open(f'{D}/src_{s}.webp').convert('RGB')
        im.thumbnail((1400, 1400), Image.LANCZOS)
        im.save(f'{OUT}/{s[s.index("_") + 1:] if False else s}.webp', quality=84, method=6)
        print(s, im.size)
