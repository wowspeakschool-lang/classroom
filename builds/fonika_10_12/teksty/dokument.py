# Документ «Тексты уроков 1–10» для Анны: md → docx (сборщик — builds/vychitka_ot_vas.py).
import sys; sys.path.insert(0, '.'); from dannye import L
EXIST = set('cat cup dog egg kid kit map mat pan pen pig pot rat run sun ten umbrella'.split())
ABSTRACT = set('sam dan this at it is sat pat tip sap man dig mop nod fun yes quiz wet much this then them than that see look who'.split())
o = ['# Reading Club 10+ — тексты уроков 1–10', '',
 'Урок 3 уже собран, он образец. Здесь тексты остальных девяти уроков: что ученик читает на экране, сообщение Агента X, история, чанты, слова для заданий. **Всё проверено скриптом: в каждом уроке только пройденные буквы и выученные слова-исключения.** Имена Sam и Dan ученик читает с урока 2.', '',
 '**Что нужно от вас:** прочитать и отметить, что поменять — сюжет, слова, история. Можно номером урока и строкой: «4, история: …».', '',
 '**Как устроен каждый урок** — как урок 3: сообщение → повторение (Agent check, слова-исключения, чант, Speed run в режиме 40) → проверка ДЗ → новые буквы (New code, сейф) → Hear it → Write it, Copy → Blending → Word chain → Real or fake (40) → Word building → новые слова-исключения → диктант → фразы → Decode → история и «верно / неверно» → чант → «Теперь я умею» → ДЗ. Домашка — те же 15 заданий, что в уроке 3, на материале своего урока.', '', '---', '']
pics = {}; seen = set()
for n, d in sorted(L.items()):
    o += [f'## Урок {n} · {d["new"]}', '', f'**Сюжет.** {d["plot"]}', '', f'**Сообщение Агента X:** `{d["message"]}`', '']
    if d.get('note'): o += [f'**Особенность.** {d["note"]}', '']
    if d['anchors']:
        o += ['| буква | звук | слово-якорь (картинка) |', '|---|---|---|'] + [f'| **{a}** | {s} | {w} |' for a, s, w in d['anchors']] + ['']
    if d['tricky']: o += [f'**Новые слова-исключения:** {", ".join(d["tricky"])}' + (f' · повторяем: {", ".join(d["tricky_old"])}' if d['tricky_old'] else ''), '']
    rows = []
    if d['chant_old']: rows.append(('Чант-повторение', d['chant_old']))
    if d['speed']: rows.append(('Speed run (40 мин)', ' · '.join(d['speed'])))
    if d['hear']: rows.append((f'Hear it — поймай {d["hear"][0]}', ' · '.join(f'{w} {"✔" if y else "✘"}' for w, y in d['hear'][1]) + ' (устно)'))
    if d['copy']: rows.append(('Copy — списать', ', '.join(d['copy']) + ' · +40 мин: ' + ', '.join(d['copy_more'])))
    rows += [('Blending', ' · '.join(d['blend'])), ('Word chain', ' → '.join(d['chain'])),
             ('Real or fake (40 мин)', ' · '.join(f'{w} {"✔" if y else "✘"}' for w, y in d['fake'])),
             ('Word building', ', '.join(d['build']))]
    if d['read_tricky']: rows.append(('Читаем слова-исключения', ' / '.join(d['read_tricky'])))
    rows += [('Диктант', ', '.join(d['dict']) + ' · +40 мин: ' + d['dict_plus']), ('Фразы', ' / '.join(d['phrases']))]
    o += ['| экран | что на экране |', '|---|---|'] + [f'| {a} | {b} |' for a, b in rows] + ['']
    o += ['**История:**', ''] + [f'- {x}' for x in d['story']] + ['', '**Верно или неверно:** ' + ' · '.join(f'{q} — {"верно" if y else "неверно"}' for q, y in d['tf']), '', f'**Чант:** {d["chant"]}', '', '---', '']
    words = [w for w in d['blend'] + d['build'] + d['copy'] + d['copy_more'] if ' ' not in w and '-' not in w and len(w) > 2]
    nw = ({w.lower() for w in words} | {a[1] for a in d['anchors'] if n >= 7}) - EXIST - ABSTRACT - seen; seen |= nw; pics[n] = sorted(nw)
o += ['## Картинки — сколько нужно', '', 'Значки букв (26 штук) уже есть, герои Sam и Dan — тоже. Новые картинки — для слов, которые ученик читает, плюс по уроку: сцена сообщения и картинка к истории. Стиль — как в уроке 3, фон прозрачный.', '',
      '| урок | слова | сцены |', '|---|---|---|']
tot = 0
for n, p in pics.items():
    tot += len(p) + 2; o.append(f'| {n} | {", ".join(p) or "— (повторяем прежние)"} | сообщение, история |')
o += ['', f'**Всего около {tot} картинок** — это один-два дня генерации (около 70 в день). Покажу контактным листом.', '']
open('teksty_urokov.md', 'w').write('\n'.join(o)); print('картинок', tot)
