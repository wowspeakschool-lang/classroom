"""Spotlight 10: out_N.json (описания) → docs/Тренажёр_Spotlight10_промпты.md и sheets.json.
Лист — 10 картинок (сетка 5×2, просьба Анны 10.12.2026: на 2 больше, чем было), предметы и сцены — разными листами.
Сообщение — 5 листов. Всё без заднего фона."""
import json
RULES = ("Общие правила для всех {n} картинок:\n"
 "Стиль: realistic photograph, natural light, sharp focus, true-to-life colours; NOT illustration, NOT cartoon, NOT 3D render, NOT anime.\n"
 "БЕЗ ЗАДНЕГО ФОНА: всё вырезано по контуру на прозрачном фоне (если прозрачный невозможен — чисто белый). Позади нет комнаты, стен, улицы, неба и пола, под предметами нет теней, нет шахматной клетки прозрачности. Остаются только люди и предметы, нужные для смысла слова. Если само слово — место или природа, показать этот объект целиком, вырезанным по контуру.\n"
 "Строгая сетка, широкие пустые промежутки, ничего не касается соседних клеток и не обрезано краем. Под каждой картинкой подпись — английское слово из кавычек, чёрный sans-serif по центру, с отступом; кавычки не рисовать.\n"
 "ГЛАВНОЕ: нигде нет ни одной буквы, цифры, вывески, логотипа, надписи на одежде и экранах; никаких флагов настоящих стран.\n"
 "Люди: молодые люди около 18–20 лет и взрослые, одежда закрытая, по пять пальцев на руках и ногах, обычная анатомия, без часов на руках, без алкоголя, без оружия, без слёз и крови. Всё спокойно и мирно.")
sheets = []
for m in range(1, 9):
    d = json.load(open(f'out_{m}.json'))
    for kind in ('obj', 'scene'):
        xs = [x for x in d if x['kind'] == kind]
        for i in range(0, len(xs), 10):
            sheets.append({'module': m, 'kind': kind, 'items': xs[i:i + 10]})
def row(items): return '; '.join(f"«{x['term']}» — {x['desc'].rstrip('.')}" for x in items)
out = ['# Spotlight 10 — промпты для ChatGPT (10.12.2026)', '',
       f"{sum(len(s['items']) for s in sheets)} слов, {len(sheets)} листов по 10 картинок, {(len(sheets)+4)//5} сообщений по 5 листов.", '']
meta = []
for mi in range(0, len(sheets), 5):
    part = sheets[mi:mi + 5]; n = len(part); mods = sorted({s['module'] for s in part})
    word = 'картинки' if n in (2, 3, 4) else 'картинок'
    out += [f"## Сообщение {mi // 5 + 1} — листы {mi + 1}–{mi + n} (Module {', '.join(map(str, mods))})", '', '```',
            f'Сгенерируй {n} отдельных {word}' if n > 1 else 'Сгенерируй 1 картинку', ' одна цифра - одно изображение отдельное', '',
            RULES.format(n=n), '']
    for k, s in enumerate(part, 1):
        it = s['items']; c = len(it); r1, r2 = it[:5], it[5:]
        grid = f'Сетка 5×2, ровно {c} картинок.' if c == 10 else (f'Сетка: ряд 1 — {len(r1)}, ряд 2 — {len(r2)}, ровно {c} картинок.' if r2 else f'Один ряд, ровно {c} картинок.')
        txt = f"{k} {grid} Ряд 1, слева направо: {row(r1)}."
        if r2: txt += f" Ряд 2, слева направо: {row(r2)}."
        out += [txt + ' --ar 2:1', '']
        meta.append({'msg': mi // 5 + 1, 'k': k, 'module': s['module'], 'kind': s['kind'], 'terms': [x['term'] for x in it]})
    out += ['```', '']
skips = [(m, x) for m in range(1, 9) for x in json.load(open(f'out_{m}.json')) if x['kind'] == 'skip']
out += ['## Без картинки (не показать без текста)', ''] + [f"- Module {m}: {x['term']} — {x['desc']}" for m, x in skips]
open('/home/user/classroom/docs/Тренажёр_Spotlight10_промпты.md', 'w').write('\n'.join(out) + '\n')
json.dump(meta, open('sheets.json', 'w'), ensure_ascii=False, indent=0)
print(len(sheets), (len(sheets) + 4) // 5, sum(len(s['items']) for s in sheets), 'skip', len(skips))
