"""work/draw_all.json → docs/Тренажёр_Тематические_промпты.md и work/sheets.json (10 на лист, 5 листов в сообщении, ZIP)."""
import json
a = [x for x in json.load(open('work/draw_all.json')) if x['kind'] != 'skip']
RULES = ("Стиль: hand-drawn children's storybook illustration, bold dark brown outlines of even thickness, rich saturated "
 "colours with soft shading and volume, hand-drawn textures, friendly rounded shapes. NOT flat vector icons, NOT clip-art, NOT photo.\n"
 "БЕЗ ЗАДНЕГО ФОНА: всё вырезано по контуру на прозрачном фоне (если прозрачный невозможен — чисто белый). Позади нет комнаты, "
 "стен, неба и пола, если они не нужны для смысла слова; под предметами нет теней, нет шахматной клетки прозрачности.\n"
 "Строгая сетка, широкие пустые промежутки, ничего не касается соседних клеток и не обрезано краем. Под каждой картинкой подпись — "
 "английское слово из кавычек, чёрный sans-serif по центру, с отступом; кавычки не рисовать.\n"
 "ГЛАВНОЕ: внутри рисунков нет ни одной буквы, цифры, вывески, логотипа, надписи на одежде.\n"
 "Люди — дети и взрослые: дружелюбные, в закрытой одежде, по пять пальцев, обычная анатомия; без оружия, алкоголя, крови и слёз; "
 "не похожи на реальных знаменитостей.")
sheets = []
for kind in ('obj', 'scene'):
    xs = [x for x in a if x['kind'] == kind]
    for j in range(0, len(xs), 10): sheets.append(xs[j:j + 10])
def row(it): return '; '.join(f"«{x['term']}» — {x['desc'].rstrip('.')}" for x in it)
out = ['# Тематические колоды — промпты для ChatGPT (17.12.2026)', '']; meta = []
for mi in range(0, len(sheets), 5):
    part = sheets[mi:mi + 5]; n = len(part); m = mi // 5 + 1
    out += [f'## Сообщение Т{m}', '', '```',
            (f'Сгенерируй {n} отдельных картинок — {n} разных листов-сеток с подписями, по одному на каждую цифру ниже. Каждый лист — свои слова, не повторяй лист 1.\n'
             f'Когда все готовы, отдай их одним ZIP-архивом: внутри PNG с именами list1.png … list{n}.png (номер файла = номер листа).') if n > 1 else 'Сгенерируй 1 картинку — один лист-сетку с подписями.',
            '', RULES, '']
    for k, s in enumerate(part, 1):
        c = len(s); r1, r2 = s[:5], s[5:]
        g = 'Сетка 5×2, ровно 10 картинок.' if c == 10 else (f'Сетка: ряд 1 — {len(r1)}, ряд 2 — {len(r2)}, ровно {c} картинок.' if r2 else f'Один ряд, ровно {c} картинок.')
        out += [f'{k} {g} Ряд 1, слева направо: {row(r1)}.' + (f' Ряд 2, слева направо: {row(r2)}.' if r2 else '') + ' --ar 2:1', '']
        meta.append({'msg': m, 'k': k, 'terms': [x['term'] for x in s], 'n': [x['n'] for x in s]})
    out += ['```', '']
open('../../docs/Тренажёр_Тематические_промпты.md', 'w').write('\n'.join(out))
json.dump(meta, open('work/sheets.json', 'w'), ensure_ascii=False, indent=0)
print(len(sheets), sum(len(s) for s in sheets), (len(sheets) + 4) // 5)
