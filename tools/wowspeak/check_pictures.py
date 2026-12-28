#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Картинки, которые игра рисует сама: тень и «слишком близко».

Вычитка смотрит текст, посадка - рамки, QA - ссылки. Ни одна из них не
открывает картинку, которую игра строит на лету. Поэтому тень двери уехала к
Ане ПУСТЫМ белым слайдом и никто этого не заметил: silhouette() открывала
прозрачный PNG без альфа-канала, и «краской» оказывались одни контуры.
Аня, 28.12.2026: «у бегиннеров в заданиях с тенями вообще плохо тени видно».

Проверяем две вещи на каждой иконке каждой темы, где игра стоит в наборе:
  - у тени доля закрашенного в разумной полосе: не пусто и не чёрный квадрат;
  - кусок для «слишком близко» не пустой.
"""
import sys, os, glob, re
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import wowspeak_games as G
import wowspeak_lint as L
from make_theme import plan

SIL_LO, SIL_HI = 0.08, 0.92      # доля закрашенного внутри рамки предмета
ZOOM_LO = 0.05

def _ink_frac(path):
    a = np.asarray(Image.open(path).convert('RGB')).astype(int)
    dark = a.sum(axis=2) < 700
    if not dark.any(): return 0.0
    ys = np.where(dark.any(axis=1))[0]; xs = np.where(dark.any(axis=0))[0]
    return float(dark[ys[0]:ys[-1]+1, xs[0]:xs[-1]+1].mean())

def check(spec_file, bad):
    S = L.load(spec_file)
    games = (S.get('games_beg') or plan(S['rot'])['beg'])
    want = {g for g in games if g in ('silhouette', 'zoom')}
    if not want: return
    root = os.path.join(HERE, 'icons', S['icons'])
    if not os.path.isdir(root):
        # Иконки пяти ноябрьских тем пропали вместе с контейнером. Тема всё
        # равно не собирается - молчим, чтобы не прятать настоящие находки.
        return
    for age in ('1012', '13'):
        words = S.get('w1012' if age == '1012' else 'w13') or []
        for w in words:
            src = os.path.join(HERE, 'icons', S['icons'], age, f'{w}.png')
            if not os.path.exists(src):
                bad(f'{S["theme"]} / {age}: нет файла {w}.png'); continue
            if 'silhouette' in want:
                f = _ink_frac(G.silhouette(src))
                if f < SIL_LO:
                    bad(f'{S["theme"]} / {age}: тень «{w}» почти пустая '
                        f'({f:.0%} закрашено) - на слайде будет белое пятно')
                elif f > SIL_HI:
                    bad(f'{S["theme"]} / {age}: тень «{w}» сплошное пятно '
                        f'({f:.0%}) - угадать нельзя')
            if 'zoom' in want:
                f = _ink_frac(G.zoom(src))
                if f < ZOOM_LO:
                    bad(f'{S["theme"]} / {age}: кусок «{w}» почти пустой ({f:.0%})')

if __name__ == '__main__':
    args = sys.argv[1:] or sorted(
        (f for f in os.listdir(HERE) if re.match(r't\d+_.*\.py$', f)),
        key=lambda x: int(re.match(r't(\d+)', x).group(1)))
    out = []
    for f in args: check(os.path.join(HERE, f), out.append)
    for line in out: print(' ', line)
    print(f'\nзамечаний: {len(out)} на {len(args)} темах')
    sys.exit(1 if out else 0)
