"""Промпты ChatGPT на весь остаток Spotlight 9: desc_N.json → docs/Тренажёр_Spotlight9_промпты_ChatGPT.md
и sheets.json (лист → слова, для нарезки). Лист = 8 картинок 4×2; предметы отдельными листами на прозрачном фоне;
сообщение = 5 листов, нумерация 1–5 внутри сообщения, сквозной номер листа в заголовке."""
import json
OBJ = ("Стиль: realistic photograph, natural light, sharp focus, true-to-life colours; NOT illustration, NOT cartoon, NOT 3D render. "
 "Прозрачный фон: каждый предмет вырезан, без фона, без подложки, без пола и теней под ним (если прозрачный невозможен — чисто белый). "
 "Строгая сетка, широкие пустые промежутки, ничего не касается соседних клеток. Под каждой картинкой подпись — английское слово из кавычек, "
 "чёрный sans-serif по центру, с отступом; кавычки не рисовать. ГЛАВНОЕ: на самих предметах нет ни одной буквы, цифры, логотипа или марки. "
 "Без рук и людей. Предмет целиком, ничего не обрезано краем клетки.")
SCN = ("Стиль: realistic photograph of real people, natural light, sharp focus, true-to-life colours; NOT illustration, NOT cartoon, NOT 3D render, NOT anime. "
 "Каждая картинка — отдельная фотография-сцена со своим фоном, все одного размера. Строгая сетка, широкие белые промежутки между картинками и рядами. "
 "Под каждой картинкой подпись — английское слово из кавычек, чёрный sans-serif по центру, с отступом; кавычки не рисовать. "
 "ГЛАВНОЕ: внутри фотографий нет ни одной буквы, цифры, вывески, логотипа, надписи на одежде и экранах; никаких флагов настоящих стран. "
 "Подросткам 15–16 лет. Одежда закрытая, у людей по пять пальцев на руках и ногах, обычная анатомия, без часов на руках, без алкоголя "
 "(в бокалах только сок и вода), без оружия в руках, без слёз и крови.")
sheets, skips = [], []
for m in range(2, 9):
    d = json.load(open(f'desc_{m}.json'))
    skips += [(m, x['term'], x['desc']) for x in d if x['kind'] == 'skip']
    for kind in ('obj', 'scene'):
        xs = [x for x in d if x['kind'] == kind]
        for i in range(0, len(xs), 8):
            sheets.append({'module': m, 'kind': kind, 'items': xs[i:i + 8]})
def row(items):
    return '; '.join(f"«{x['term']}» — {x['desc'].rstrip('.')}" for x in items)
out = ['# Spotlight 9 — промпты для ChatGPT на весь остаток (Module 2–8), 04.12.2026',
       '', f'{sum(len(s["items"]) for s in sheets)} слов, {len(sheets)} листов, {(len(sheets)+4)//5} сообщений по 5 листов. '
       'Листы с предметами — прозрачный фон. Слова партии 7 (38 шт.) — в отдельном сообщении, отправленном в чат 04.12.', '']
for mi in range(0, len(sheets), 5):
    part = sheets[mi:mi + 5]
    mods = sorted({s['module'] for s in part})
    out += [f"## Сообщение {mi // 5 + 1} — листы {mi + 1}–{mi + len(part)} (Module {', '.join(map(str, mods))})", '', '```',
            f'Сгенерируй {len(part)} отдельных картинок', ' одна цифра - одно изображение отдельное', '']
    for k, s in enumerate(part, 1):
        it = s['items']; n = len(it)
        r1, r2 = it[:4], it[4:]
        grid = f'Сетка 4×2, ровно {n} картинок.' if n == 8 else (f'Сетка: ряд 1 — {len(r1)}, ряд 2 — {len(r2)}, ровно {n} картинок.' if r2 else f'Один ряд, ровно {n} картинок.')
        txt = f"{k} {OBJ if s['kind']=='obj' else SCN} {grid} Ряд 1, слева направо: {row(r1)}."
        if r2: txt += f" Ряд 2, слева направо: {row(r2)}."
        txt += ' --ar 2:1'
        out += [txt, '']
    out += ['```', '']
out += ['## Не рисуем (без текста не показать) — табличкой или без картинки', '']
out += [f'- Module {m}: {t} — {r}' for m, t, r in skips]
open('../../../docs/Тренажёр_Spotlight9_промпты_ChatGPT.md', 'w').write('\n'.join(out) + '\n')
json.dump([{'sheet': i + 1, 'module': s['module'], 'kind': s['kind'], 'terms': [x['term'] for x in s['items']]} for i, s in enumerate(sheets)],
          open('sheets.json', 'w'), ensure_ascii=False, indent=0)
print(len(sheets), (len(sheets)+4)//5, len(skips))
