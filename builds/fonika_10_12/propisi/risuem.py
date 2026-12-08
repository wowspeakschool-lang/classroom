# Прописи Reading Club 10+: большая и маленькая буква на линейках, цифры у начала черт и стрелки.
# Рисуем кодом (генератор кривит буквы). Пары букв — в одной картинке: media/reading10/write/<буква>.svg
import os, sys, math
OUT = sys.argv[1]
TOP, MID, BASE, DESC = 20, 60, 110, 132   # линейки в координатах ячейки 100 × 140
# черты: список путей SVG (по порядку написания); в каждой черте первая точка — старт
LOW = {
 'c': ['M75 70 C68 59 49 56 38 65 C27 75 27 95 38 104 C49 113 68 110 76 100'],
 'k': ['M34 20 L34 110', 'M74 60 L36 90', 'M50 79 L76 110'],
 'e': ['M30 86 L74 86 C74 66 62 58 52 58 C38 58 30 71 30 85 C30 100 40 111 54 111 C64 111 70 107 75 101'],
 'u': ['M32 60 L32 92 C32 106 42 111 52 111 C63 111 72 104 72 92 L72 60', 'M72 60 L72 110'],
 'r': ['M36 60 L36 110', 'M36 80 C40 65 53 58 70 61'],
 's': ['M72 66 C66 57 44 55 38 65 C33 75 46 81 55 84 C66 87 74 94 70 104 C65 114 42 113 33 103'],
 'a': ['M72 68 C66 58 48 56 38 66 C28 78 30 102 42 109 C54 115 70 106 72 92', 'M72 60 L72 110'],
 't': ['M50 30 L50 100 C50 108 56 111 66 108', 'M34 60 L68 60'],
 'p': ['M34 60 L34 132', 'M34 76 C42 60 70 56 74 80 C77 100 62 112 50 110 C42 109 37 104 34 98'],
 'i': ['M50 60 L50 110', 'M50 38 L50 40'],
 'n': ['M34 60 L34 110', 'M34 78 C38 64 50 58 60 59 C70 60 72 70 72 80 L72 110'],
 'm': ['M22 60 L22 110', 'M22 76 C26 62 46 56 50 72 L50 110', 'M50 76 C54 62 74 56 78 72 L78 110'],
 'd': ['M68 68 C62 58 44 56 35 66 C25 78 27 102 39 109 C51 115 66 106 68 92', 'M70 20 L70 110'],
 'o': ['M52 58 C36 58 30 72 30 85 C30 100 39 111 52 111 C66 111 74 100 74 85 C74 70 66 58 52 58'],
 'g': ['M68 68 C62 58 44 56 35 66 C25 78 27 100 39 106 C51 112 66 104 68 90', 'M70 60 L70 122 C70 136 50 138 36 128'],
}
UP = {
 'c': ['M84 36 C74 20 52 17 39 26 C23 37 21 73 30 90 C41 113 71 115 85 96'],
 'k': ['M30 20 L30 110', 'M80 20 L31 70', 'M49 52 L82 110'],
 'e': ['M32 20 L32 110', 'M32 20 L78 20', 'M32 65 L70 65', 'M32 110 L78 110'],
 'u': ['M28 20 L28 80 C28 104 43 112 54 112 C66 112 80 104 80 80 L80 20'],
 'r': ['M30 20 L30 110', 'M30 20 L58 20 C81 20 81 64 58 64 L30 64', 'M52 64 L82 110'],
 's': ['M78 32 C70 18 42 16 34 32 C26 48 44 57 56 62 C70 68 80 78 76 94 C70 114 38 114 28 98'],
 'a': ['M54 20 L26 110', 'M54 20 L82 110', 'M37 80 L71 80'],
 't': ['M24 20 L84 20', 'M54 20 L54 110'],
 'p': ['M30 20 L30 110', 'M30 20 L58 20 C81 20 81 66 58 66 L30 66'],
 'i': ['M54 20 L54 110', 'M36 20 L72 20', 'M36 110 L72 110'],
 'n': ['M28 20 L28 110', 'M28 20 L80 110', 'M80 110 L80 20'],
 'm': ['M20 20 L20 110', 'M20 20 L54 82 L88 20', 'M88 20 L88 110'],
 'd': ['M30 20 L30 110', 'M30 20 L50 20 C90 20 90 110 50 110 L30 110'],
 'o': ['M54 20 C30 20 22 45 22 65 C22 90 34 110 54 110 C74 110 86 90 86 65 C86 45 78 20 54 20'],
 'g': ['M84 36 C74 20 52 17 39 26 C23 37 21 73 30 90 C41 113 71 115 84 96 L84 72', 'M62 72 L84 72'],
}
# Цвета «чернила и сургуч» под фон урока (решение Анны 03.12.2026, «38 лучше да»)
COL = ['#1F3352', '#B8322A', '#C08A2E', '#3C8A5A']
def start_point(d):
    p = d[1:].replace('C', ' ').replace('L', ' ').split()
    return float(p[0]), float(p[1])
def cell(paths, ox):
    g = [f'<g transform="translate({ox},0)">']
    for d in paths:  # сама буква — толстая светлая линия
        g.append(f'<path d="{d}" fill="none" stroke="#E8DFD2" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>')
    for k, d in enumerate(paths):  # направление — тонкая цветная линия со стрелкой
        c = COL[k % len(COL)]
        g.append(f'<path d="{d}" fill="none" stroke="{c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ar{k % len(COL)})"/>')
    used = []
    for k, d in enumerate(paths):  # номера поверх линий; совпавшие начала разводим, чтобы номер не прятался под соседним
        x, y = start_point(d); c = COL[k % len(COL)]
        while any(abs(x - ux) < 12 and abs(y - uy) < 12 for ux, uy in used): x += 13
        used.append((x, y))
        g.append(f'<circle cx="{x}" cy="{y}" r="6.2" fill="{c}"/><text x="{x}" y="{y + 3.3}" font-family="Montserrat,Arial,sans-serif" font-weight="900" font-size="8.5" text-anchor="middle" fill="#fff">{k + 1}</text>')
    g.append('</g>'); return ''.join(g)
def svg(l):
    W = 230
    lines = (f'<line x1="4" y1="{TOP}" x2="{W - 4}" y2="{TOP}" stroke="#DCD2C2" stroke-width="1.2"/>'
             f'<line x1="4" y1="{MID}" x2="{W - 4}" y2="{MID}" stroke="#DCD2C2" stroke-width="1.2" stroke-dasharray="5 5"/>'
             f'<line x1="4" y1="{BASE}" x2="{W - 4}" y2="{BASE}" stroke="#B8AA92" stroke-width="2"/>'
             f'<line x1="4" y1="{DESC}" x2="{W - 4}" y2="{DESC}" stroke="#EEE7DB" stroke-width="1.2"/>')
    marks = ''.join(f'<marker id="ar{k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="{c}"/></marker>' for k, c in enumerate(COL))
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 140" width="{W * 3}" height="420"><defs>{marks}</defs>'
            f'<rect width="{W}" height="140" fill="#fff"/>{lines}{cell(UP[l], 8)}{cell(LOW[l], 118)}</svg>')
for l in (sys.argv[2] if len(sys.argv) > 2 else ''.join(LOW)):
    open(os.path.join(OUT, l + '.svg'), 'w').write(svg(l)); print(l, end=' ')
