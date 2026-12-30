# Планы учителя v2: pN.py → plany.sql (обновляет блоки 2 и 3 планов уроков 1–10, копия — classroom_backup_reading10_plany_20261230) и preview.html
import html, importlib, json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
META = [  # урок: id, название, пройдено, новое, история+сообщение
 ('4ae9ddf5-0167-4064-901f-aa6ca7aaa824', 'The Secret Note', '—', 's a t p i · I', 'Sam и Dan находят на шкафчике записку из странных значков. Её может прочитать только тот, кто знает код. Кто её оставил, пока неизвестно.', 'I sat. Tap it.'),
 ('a92a035e-8dc9-4234-a00a-9c8a2d0a6f4e', 'Dig in the Pit', 's a t p i · I', 'n m d o g · the, a', 'Надпись на стене школьного двора: теперь ребята могут прочитать свои имена.', 'Sam and Dan: dig in the pit!'),
 ('8c4f1382-a91e-423a-b043-8d73a3466edf', 'The Red Cup', 's a t p i n m d o g · I, the, a', 'c k e u r · said, are, you', 'Новое сообщение: нужно найти красную кружку.', 'Run! Get the red cup.'),
 ('4169869d-ce44-4ed7-af6a-856feb027a27', 'The Big Red Bus', 's a t p i n m d o g c k e u r · I, the, a, said, are, you', 'h b f l j · is, he, she, to', 'Подсказка на автобусной остановке. На верхнем этаже автобуса человек в большой шляпе, он выходит и забывает сумку.', 'Get on the big red bus. Sit at the top.'),
 ('e2fc9a5f-74fe-4ac1-8893-36e01f50af69', 'The Box in the Van', '20 букв уроков 1–4 · is, he, she, to, said, are, you', 'v w x y z qu · was, my, go, no', 'У остановки фургон, в нём коробка на молнии. Ключ к шифру собран целиком.', 'Zip up the box. It is in the van.'),
 ('2f7321cc-0091-4845-9d08-8258193e4f09', 'From A to Z', 'все 26 букв · was, my, go, no, is, he, she, to', 'алфавит: имена букв, порядок, гласные a e i o u', '«Мастер-ключ»: все 26 символов открыты. Оказывается, у каждой буквы есть и звук, и имя.', 'From A to Z.'),
 ('e6ce874b-9c0e-4830-a203-f15eb46488e1', 'Magic E', 'весь алфавит, имена букв · was, my, go, no, said, are, you', '«волшебная e»: a_e i_e o_e u_e · have, one', 'Буква e в конце слова молчит и заставляет гласную сказать своё имя. Ребята прячут код у сосны.', 'Hide the code at nine. Take the bike.'),
 ('b8663773-9323-4091-979b-feece5a9c8ae', 'The Chip Shop', 'весь алфавит, волшебная e · have, one, was, my, said, you', 'sh · ch · th · do, some, come', '«Двойные коды»: два знакомых символа вместе звучат по-новому. В закусочной сидит тот самый человек в шляпе.', 'Shh! Chat at the chip shop. Then run!'),
 ('29b22802-42b1-479e-a3ae-294e9b5b7521', 'The Green Car', 'весь алфавит, волшебная e, sh ch th · do, some, come, have, one, said, you', 'ee · oo · ar · your, who', 'Встреча в парке в полдень: ребята близко к разгадке. В зелёной машине старшеклассница с книгой.', 'Meet at the park at noon. Look at the green car.'),
 ('5a4c5bc2-464e-4781-ba64-640d0a3bbd1a', 'Agent X', 'весь код курса и 21 слово-исключение', 'повторение всего курса', 'Финал: Агент X — девушка из старших классов, она ведёт тайный клуб дешифровщиков.', 'You did it! Come to the club!')]
BOX = 'style="background:#fff;border:1px solid #CFE6F4;border-radius:12px;padding:12px 16px;margin:10px 0"'
TD = 'style="border:1px solid #CFE6F4;padding:6px 8px;vertical-align:top"'; TH = 'style="background:#0A5C86;color:#fff;padding:7px 8px;text-align:left"'
IC = '<b>ухо</b> — послушай, <b>рука</b> — нажми, <b>книга</b> — прочитай, <b>карандаш</b> — напиши, <b>облачко</b> — скажи вслух, <b>стрелки в стороны</b> — перетащи, <b>глаз</b> — посмотри, <b>список</b> — расставь по порядку, <b>секундомер</b> — на время'
PR = (f'<div {BOX}><b>Приёмы, одинаковые на всех уроках</b>'
 '<p style="margin:6px 0"><b>Слияние (blending).</b> Звуки не «рубим» по одному. Тянущиеся звуки (s, m, n, f, l, v, z, a, e…) тянем и сразу ведём к следующему: «ffu-u-n → fun». Короткие (b, d, g, j, t, p, k) не тянутся, их соединяем с гласной: «bu… s → bus». Сначала показывает учитель, потом вместе, потом ученик сам.</p>'
 '<p style="margin:6px 0"><b>Ошибка.</b> Не называйте слово за ученика. Покажите на букву: <i>"What sound?"</i> → ученик называет → <i>"Blend again."</i> → читает слово заново. Ошибся в звуке дважды — отметьте и повторите в начале следующего урока.</p>'
 '<p style="margin:6px 0"><b>Звуки.</b> Говорим звук, а не имя буквы: «б», а не «би». Без призвука «э» на конце.</p>'
 '<p style="margin:6px 0"><b>Слова.</b> Ученик не обязан знать, что слово значит: мы учим читать. Картинка открывается после ответа и показывает значение.</p>'
 '<p style="margin:6px 0"><b>Нулевой ребёнок.</b> Объяснения и итог — по-русски, фразы для учителя в таблице короткие, их можно сразу переводить.</p></div>')
e = lambda s: html.escape(str(s), quote=False)
def plan(n):
    P = importlib.import_module(f'p{n}').P; i, T, old, new, plot, msg = META[n - 1]; rows = ''
    for name, mins, what, tl, sl, note, hard, plus in P['rows']:
        note = e(note) + (f'<br><b style="color:#9A5B00">Если сложно:</b> {e(hard.removeprefix("Если сложно: "))}' if hard else '')
        if name == 'Now I can': note += f'<br><b style="color:#2E7D4F">Итог подводит учитель. Нулевому ребёнку — по-русски:</b> {e(P["itog"])}'
        rows += (f'<tr{" style=\"background:#FFF7EA\"" if plus else ""}><td {TD}><b>{"+ " if plus else ""}{e(name)}</b><br><span style="color:#6F6A8A">{mins} мин{" · только 40" if plus else ""}</span></td><td {TD}>{e(what)}</td><td {TD}><i>{e(tl)}</i></td><td {TD}>{e(sl)}</td><td {TD}>{note}</td></tr>')
    how = ('<div style="padding:16px 18px;background:#F2FAFE;border-radius:14px;border:2px solid #CFE6F4"><h3 style="margin:0 0 6px;color:#0A5C86">🔐 Как провести урок</h3>'
     '<p style="margin:0 0 8px">«Планы уроков» → этот урок → <b>«▶ Показ»</b>: урок откроется на весь экран. Демонстрируйте в Zoom <b>эту вкладку</b>.</p>'
     f'<p style="margin:0 0 8px"><b>На экране почти нет текста.</b> Вместо инструкций значки: {IC}. Что делать, объясняет учитель по этому плану.</p>'
     '<p style="margin:0 0 8px">Кнопка <b>Next</b> делает следующий шаг на экране: открывает букву, слово или верный ответ. Дайте ученику ответить, потом нажимайте. Стрелки по краям переходят на соседний экран.</p>'
     '<p style="margin:0 0 8px">Вверху справа выберите <b>30</b> или <b>40</b> минут: в режиме 40 добавятся экраны, в плане они отмечены «+». <b>⭐ Extra</b> — игры, если осталось время: ' + ', '.join(e(a) for a, _ in P['extra']) + '.</p>'
     '<p style="margin:0">Ученику нужны <b>тетрадь и ручка</b>, напомните заранее. Звуки и слова играют по нажатию на 🔊.</p></div>')
    body = (f'<h3>План урока · Lesson {n} · {e(T)}</h3><div {BOX}><b>Пройдено:</b> {e(old)}. &nbsp; <b>Новое:</b> {e(new)}. &nbsp; <b>Длительность:</b> 30 мин (40 — с экранами «+»). &nbsp; <b>История:</b> {e(plot)} Сообщение: «{e(msg)}» &nbsp; <b>К концу урока:</b> {e(P["goal"])} &nbsp; <b>Материалы:</b> тетрадь и ручка у ученика.</div>'
     + PR + f'<table style="width:100%;border-collapse:collapse;font-size:14px"><tr>' + ''.join(f'<th {TH}>{h}</th>' for h in ('Этап', 'Что делаем', "Teacher's language", "Student's language", 'Примечания')) + f'</tr>{rows}</table>'
     f'<div {BOX}><b>⭐ Extra, если осталось время</b>' + ''.join(f'<p style="margin:6px 0"><b>{e(a)}.</b> {e(b)}</p>' for a, b in P['extra']) + '</div>')
    return i, how, body
DZ = {  # что в домашке на самом деле (сверено с dz/dz.json 30.12.2026) — меняешь домашку, меняй и здесь
 1: ('карточки со звуком, «послушай звук и напиши букву»', '«послушай и выбери, как пишется», «послушай и собери из букв», то же слово большими буквами', 'вставь услышанное слово, слова вслух, записка вслух, скороговорка вслух'),
 2: ('карточки со звуком и словами', 'пропущенная буква на слух, сортировка по звуку o / a, расшифруй слово по ключу', 'собери фразу на слух, «какая строка звучит», слова, история и скороговорка вслух'),
 3: ('карточки, большая и маленькая, «послушай звук и выбери букву»', '«послушай и найди слово», сортировка по звуку e / u, собери слово из букв, впиши букву', 'слова и фразы вслух, вставь услышанное слово в строку истории, история и скороговорка вслух'),
 4: ('карточки со звуком и словами, первый звук слова на слух (h, b, l)', 'расставь слова в том порядке, в каком звучат, «послушай и напиши»', 'выбери услышанное слово, слова вслух, история вслух в двух частях, скороговорка вслух'),
 5: ('карточки со звуком, «какой новый код слышишь в слове»', '«послушай и выбери, как пишется», расшифруй слово по ключу', 'впиши услышанное слово, собери фразу на слух, слова вслух, история вслух в двух частях, скороговорка вслух'),
 6: ('карточки с именами гласных, буквы по алфавиту, гласные и согласные', 'слово, которое диктуют по буквам, пропущенная гласная на слух', 'слова вслух, продиктуй своё имя по буквам, история и скороговорка вслух'),
 7: ('карточки волшебной e, пропущенные буквы алфавита', '«послушай и найди слово» (tap или tape), собери слово из букв, «послушай и напиши»', 'вставь услышанное слово, слова, история и скороговорка вслух'),
 8: ('карточки sh, ch, th со звуком, буквы по алфавиту', 'разложи слова на слух по звуку, выбери двойной код, «послушай и напиши»', 'собери фразу на слух, слова вслух, история вслух в двух частях, скороговорка вслух'),
 9: ('карточки ee, oo, ar со звуком, «послушай имя буквы и напиши её»', 'слово и картинка, oo длинное или короткое, «послушай и выбери, как пишется», впиши двойной код', 'слова вслух, история вслух в двух частях, скороговорка вслух')}
def dz(n):
    a, b, c = (e(x) for x in DZ[n]); T = META[n - 1][1]
    return (f'<h3>Домашнее задание</h3><p>Материал <b>«Homework {n} · {e(T)}»</b> в этом же юните. От простого к сложному: <b>{"звуки" if n > 6 else "буквы"}</b> ({a}) → <b>слова</b> ({b}) → <b>фразы и чтение вслух</b> ({c}).</p>'
     '<p>Все слова звучат, значение слов не спрашиваем: проверяем только чтение. Вам на проверку приходят записи голоса, остальное платформа проверяет сама. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>')
Q = lambda s: '$p$' + s + '$p$'
sql = ["create table if not exists classroom_backup_reading10_plany_20261230c as select b.* from classroom_blocks b join classroom_lessons l on l.id=b.lesson_id where l.unit_id='20fab441-430d-432f-b515-cb3575d424b0' and l.kind='lesson';", 'alter table classroom_backup_reading10_plany_20261230c enable row level security;']
pv = ''
for n in range(1, 11):
    i, a, b = plan(n); assert '$p$' not in a + b
    for so, h in ((1, a), (2, b)): sql.append(f"update classroom_blocks set payload=jsonb_set(payload,'{{html}}',to_jsonb({Q(h)}::text)) where lesson_id='{i}' and sort_order={so} and type='text';")
    c = dz(n) if n < 10 else ''
    if c: sql.append(f"update classroom_blocks set payload=jsonb_set(payload,'{{html}}',to_jsonb({Q(c)}::text)) where lesson_id='{i}' and sort_order=3 and type='text';")
    pv += a + b + c + '<hr>'
open(H + '/plany.sql', 'w', encoding='utf-8').write('\n'.join(sql) + '\n'); open(H + '/preview.html', 'w', encoding='utf-8').write('<meta charset=utf-8><body style="max-width:1000px;margin:20px auto;font-family:sans-serif">' + pv)
print(len('\n'.join(sql)) // 1024, 'КБ')
