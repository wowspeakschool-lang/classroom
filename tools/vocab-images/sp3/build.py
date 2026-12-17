"""Spotlight 3: desc.py → docs/Тренажёр_Spotlight3_промпты.md и sheets.json. Лист 10 картинок (5×2),
предметы и сцены разными листами, 5 листов в сообщении, ответ — ZIP-архивом (Анна 16.12.2026)."""
import csv, json
from desc import D
T = {i: r['term'].strip() for i, r in enumerate(csv.DictReader(open('../../spotlight/tsv/grade_3.tsv'), delimiter='\t'), 1)}
RULES = ("Стиль: hand-drawn children's storybook illustration, bold dark brown outlines of even thickness, rich saturated "
 "colours with soft shading and volume, hand-drawn textures, friendly rounded shapes. NOT flat vector icons, NOT clip-art, NOT photo.\n"
 "БЕЗ ЗАДНЕГО ФОНА: всё вырезано по контуру на прозрачном фоне (если прозрачный невозможен — чисто белый). Позади нет комнаты, "
 "стен, неба и пола, если они не нужны для смысла слова; под предметами нет теней, нет шахматной клетки прозрачности.\n"
 "Строгая сетка, широкие пустые промежутки, ничего не касается соседних клеток и не обрезано краем. Под каждой картинкой подпись — "
 "английское слово из кавычек, чёрный sans-serif по центру, с отступом; кавычки не рисовать.\n"
 "ГЛАВНОЕ: внутри рисунков нет ни одной буквы, цифры, вывески, логотипа, надписи на одежде.\n"
 "Для детей 8–9 лет: всё мягко и дружелюбно, без крови, ран и слёз; дети и взрослые в закрытой одежде, у людей по пять пальцев и обычная анатомия.")
sheets = []
for kind in ('obj', 'scene'):
    xs = [(i, T[i], d) for i, (k, d) in sorted(D.items()) if k == kind]
    for j in range(0, len(xs), 10): sheets.append(xs[j:j + 10])
def row(it): return '; '.join(f'«{t}» — {d}' for _, t, d in it)
out = ['# Spotlight 3 — промпты для ChatGPT (17.12.2026)', '']
meta = []
for mi in range(0, len(sheets), 5):
    part = sheets[mi:mi + 5]; n = len(part); w = 'картинки' if n in (2, 3, 4) else 'картинок'
    out += [f'## Сообщение {mi // 5 + 1}', '', '```',
            (f'Сгенерируй {n} отдельных {w} — {n} разных листов-сеток с подписями, по одному на каждую цифру ниже. Каждый лист — свои слова, не повторяй лист 1.\n'
             f'Когда все готовы, отдай их одним ZIP-архивом: внутри PNG с именами list1.png … list{n}.png (номер файла = номер листа).') if n > 1 else 'Сгенерируй 1 картинку — один лист-сетку с подписями.',
            '', RULES, '']
    for k, s in enumerate(part, 1):
        c = len(s); r1, r2 = s[:5], s[5:]
        g = f'Сетка 5×2, ровно {c} картинок.' if c == 10 else (f'Сетка: ряд 1 — {len(r1)}, ряд 2 — {len(r2)}, ровно {c} картинок.' if r2 else f'Один ряд, ровно {c} картинки.' if c in (2, 3, 4) else f'Один ряд, ровно {c} картинок.')
        txt = f'{k} {g} Ряд 1, слева направо: {row(r1)}.' + (f' Ряд 2, слева направо: {row(r2)}.' if r2 else '')
        out += [txt + ' --ar 2:1', '']
        meta.append({'msg': mi // 5 + 1, 'k': k, 'terms': [t for _, t, _ in s], 'rows': [i for i, _, _ in s]})
    out += ['```', '']
open('../../../docs/Тренажёр_Spotlight3_промпты.md', 'w').write('\n'.join(out))
json.dump(meta, open('sheets.json', 'w'), ensure_ascii=False, indent=0)
print(len(sheets), sum(len(s) for s in sheets))
