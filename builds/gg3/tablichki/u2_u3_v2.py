# -*- coding: utf-8 -*-
"""Таблички GG3, юниты 2 и 3, по две-три на юнит — оформление v2 (01.12.2026).

Шесть карточек:
  u2 hw2 — сравнительная и превосходная степень прилагательных;
  u2 hw3 — too / enough (и as … as из того же урока);
  u2 hw4 — разговор в магазине одежды;
  u3 hw2 — Past Simple: правильные и неправильные глаголы;
  u3 hw3 — вопросы в Past Simple (Did …?) и короткие ответы;
  u3 hw4 — вежливые просьбы и ответы на них.

Примеры взяты из самих домашек (builds/gg3/wb/u2/build.py, u3/build.py), чтобы
ребёнок узнавал слова. Кирпичики — builds/tablichki/stil2.py, каркас повторяет
одобренную карточку builds/gg3/tablichki/tablichki_v2.py.
"""
import json
import pathlib
import sys

sys.path.insert(0, 'builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU)

ZEL, ZEL_F, ZEL_T, ZEL_C = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_C = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
ORA, ORA_F, ORA_T, ORA_C = '#E8732A', '#FFF6EF', '#B4530F', '#FBE3D1'
ROZ, ROZ_F = '#D94A77', '#FDF0F4'
SER = '#4B5563'

MARKERY = ('Слова-маркеры<br>'
           '<span style="font-weight:400">(по ним узнаём форму)</span>')


def formula(tekst, cvet_t, fon):
    """Плашка-формула по центру — как в одобренной карточке ДЗ 2 юнита 1."""
    return (f'<div style="background:{fon};border-radius:10px;padding:8px 10px;'
            f'margin:0 0 10px;text-align:center;font-weight:700;color:{cvet_t};'
            f'font-size:16px">{tekst}</div>')


CARDS = {}

# ═══════════════ Unit 2 · ДЗ 2 · Сравнение прилагательных ═══════════════
telo = (
    '<p style="margin:0 0 10px">Прилагательное меняется, когда мы <b>сравниваем</b>. '
    'Два предмета — сравнительная степень. Один из всех, самый-самый — превосходная.</p>'
    + sravnenie(('Сравнительная · «более»', ZEL_T, ZEL_F),
                ('Превосходная · «самый»', SIN_T, SIN_F), [
        ('Когда говорим',
         'сравниваем <b>двоих</b>:<br>кто быстрее, что интереснее',
         'выделяем <b>одного из всех</b>:<br>самый лучший в классе, в мире'),
        ('Пример',
         primer('Cats are smaller than elephants.',
                'Кошки меньше слонов.', ZEL_T),
         primer('Mark is the most intelligent student in my class.',
                'Марк — самый умный ученик в классе.', SIN_T)),
        ('Как строится',
         'короткое слово + <b>-er</b> + <b>than</b>:<br>'
         f'<b style="color:{ZEL_T}">small → smaller than</b><br>'
         'длинное слово — <b>more</b> + слово:<br>'
         f'<b style="color:{ZEL_T}">more interesting than</b>',
         '<b>the</b> + короткое слово + <b>-est</b>:<br>'
         f'<b style="color:{SIN_T}">the nicest, the funniest</b><br>'
         '<b>the most</b> + длинное слово:<br>'
         f'<b style="color:{SIN_T}">the most exciting</b>'),
        (MARKERY,
         chipy(['than', 'bigger than', 'easier than', 'more interesting than'],
               ZEL_T, ZEL_C),
         chipy(['the', 'in my class', 'in our school', 'in the world', 'I know'],
               SIN_T, SIN_C)),
    ])
    + polosa(SER, '✍️ Как меняется само слово')
    + stroki_fraz([
        ('big → big<u>ger</u> → the big<u>gest</u>',
         'короткое слово: согласная удваивается'),
        ('easy → eas<u>ier</u> → the eas<u>iest</u>',
         'слово на -y: y меняется на i'),
        ('interesting → <u>more</u> interesting → <u>the most</u> interesting',
         'длинное слово: more и the most'),
    ], ZEL_T)
    + polosa(ROZ, '❗ Три слова-исключения — их просто запоминают')
    + stroki_fraz([
        ('good → <u>better</u> → <u>the best</u>', 'хороший → лучше → самый лучший'),
        ('bad → <u>worse</u> → <u>the worst</u>', 'плохой → хуже → самый плохой'),
        ('far → <u>further</u> → <u>the furthest</u>', 'далёкий → дальше → самый дальний'),
    ], ROZ)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'Два способа сравнения вместе не ставят: '
                '<b>more smaller</b> ✗ → <b>smaller</b> ✓ &nbsp;·&nbsp; '
                '<b>the most biggest</b> ✗ → <b>the biggest</b> ✓<br>'
                'И не теряем <b>than</b> при сравнении двоих: '
                '<b>Chess is more interesting video games</b> ✗ → '
                '<b>more interesting <u>than</u> video games</b> ✓')
)
CARDS[('u2', 'hw2')] = kartochka(
    SIN, 'Unit 2 · Сравнение прилагательных', telo)

# ═══════════════ Unit 2 · ДЗ 3 · too / enough ═══════════════════════════
telo = (
    '<p style="margin:0 0 10px">Два слова про то, чего слишком много и чего хватает. '
    'Главное — <b>место</b>: <b>too</b> стоит перед прилагательным, '
    '<b>enough</b> — после него.</p>'
    + formula('too &nbsp;+&nbsp; прилагательное &nbsp;&nbsp;·&nbsp;&nbsp; '
              'прилагательное &nbsp;+&nbsp; enough', SER, '#F7F5F2')
    + sravnenie(('too · «слишком»', ORA_T, ORA_F),
                ('enough · «достаточно»', ZEL_T, ZEL_F), [
        ('Когда говорим',
         'чего-то <b>слишком много</b>,<br>и поэтому не подходит',
         'чего-то <b>хватает</b>;<br>с <b>not</b> — не хватает'),
        ('Пример',
         primer('These trainers are too expensive.',
                'Эти кроссовки слишком дорогие.', ORA_T),
         primer('These glasses aren’t clean enough.',
                'Эти стаканы недостаточно чистые.', ZEL_T)),
        ('Как строится',
         f'<b style="color:{ORA_T}">too</b> + прилагательное<br>'
         '<span style="font-size:14px">слово стоит <b>после</b> too</span>',
         f'прилагательное + <b style="color:{ZEL_T}">enough</b><br>'
         '<span style="font-size:14px">слово стоит <b>перед</b> enough</span>'),
        (MARKERY,
         chipy(['too big', 'too small', 'too expensive', 'too sweet', 'too heavy'],
               ORA_T, ORA_C),
         chipy(['big enough', 'clean enough', 'old enough', 'sweet enough'],
               ZEL_T, ZEL_C)),
    ])
    + polosa(SIN, '⚖️ as … as — когда одинаково')
    + stroki_fraz([
        ('These black shoes are <u>as nice as</u> those brown shoes.',
         'Эти чёрные туфли такие же красивые, как те коричневые.'),
        ('The apples <u>aren’t as</u> expensive <u>as</u> the oranges.',
         'Яблоки не такие дорогие, как апельсины.'),
    ], SIN_T)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'enough не ставят перед прилагательным: '
                '<b>enough interesting</b> ✗ → <b>interesting enough</b> ✓<br>'
                'А too — только перед ним: <b>big too</b> ✗ → <b>too big</b> ✓')
)
CARDS[('u2', 'hw3')] = kartochka(
    ZEL, 'Unit 2 · too и enough — слишком и достаточно', telo)

# ═══════════════ Unit 2 · ДЗ 4 · В магазине одежды ══════════════════════
telo = (
    '<p style="margin:0 0 4px">Фразы урока. Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '🛍️ Продавец начинает разговор')
    + stroki_fraz([('Can I help you?', 'Вам помочь?'),
                   ('What size are you?', 'Какой у вас размер?'),
                   ('What colour are you looking for?', 'Какой цвет вы ищете?')], ORA_T)
    + polosa(SER, '🗣️ Покупатель отвечает')
    + stroki_fraz([('No, thanks. I’m just looking.', 'Нет, спасибо. Я просто смотрю.'),
                   ('Yes, please. I’m looking for <i>a T-shirt</i>.',
                    'Да, пожалуйста. Я ищу футболку.'),
                   ('I’m a small, I think.', 'Кажется, у меня маленький размер.')], ORA_T)
    + polosa(ORA, '📏 Спрашиваем размер и цвет')
    + stroki_fraz([('Do you have this <i>in a small</i>?',
                    'У вас есть это маленького размера?'),
                   ('Do you have this top <i>in a different colour</i>?',
                    'У вас есть этот топ другого цвета?'),
                   ('Excuse me, this top is too small.',
                    'Простите, этот топ слишком маленький.')], ORA_T)
    + polosa(SER, '✅ Есть или нет')
    + stroki_fraz([('Yes, we do.', 'Да, есть.'),
                   ('Sorry, we don’t.', 'К сожалению, нет.')], ORA_T)
    + polosa(ORA, '🚪 Примерочная')
    + stroki_fraz([('Can I try it on?', 'Можно это примерить?'),
                   ('Yes, of course. The changing rooms are over there.',
                    'Да, конечно. Примерочные вон там.')], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Что меняется',
                'Курсивом — слово, которое подставляешь своё: вместо <i>a T-shirt</i> — '
                'любая вещь из урока, вместо <i>in a small</i> — свой размер '
                '(<b>small · medium · large</b>) или цвет.')
)
CARDS[('u2', 'hw4')] = kartochka(
    ORA, 'Unit 2 · Разговор в магазине одежды', telo)

# ═══════════════ Unit 3 · ДЗ 2 · Past Simple ════════════════════════════
telo = (
    '<p style="margin:0 0 10px">Past Simple — действие <b>уже закончилось</b>: вчера, '
    'на прошлой неделе, в прошлом году. Форма глагола одна для всех: '
    'и для <b>I</b>, и для <b>he</b>, и для <b>they</b>.</p>'
    + formula('глагол &nbsp;+&nbsp; -ed &nbsp;&nbsp;·&nbsp;&nbsp; '
              'или своя особая форма', SER, '#F7F5F2')
    + sravnenie(('Правильные · + -ed', ZEL_T, ZEL_F),
                ('Неправильные · своя форма', SIN_T, SIN_F), [
        ('Какие это глаголы',
         'почти все: <b>play, try, explore, stay, lock, want</b>',
         'частые короткие: <b>go, eat, drink, have, be, sleep, read, know</b>'),
        ('Как строится',
         f'к глаголу добавляем <b style="color:{ZEL_T}">-ed</b>:<br>'
         f'<b style="color:{ZEL_T}">explore → explored</b>, '
         f'<b style="color:{ZEL_T}">stay → stayed</b>',
         'форму запоминаем, она не по правилу:<br>'
         f'<b style="color:{SIN_T}">go → went</b>, '
         f'<b style="color:{SIN_T}">eat → ate</b>, '
         f'<b style="color:{SIN_T}">have → had</b>'),
        ('Пример',
         primer('We explored the area near the River Thames.',
                'Мы исследовали район у Темзы.', ZEL_T),
         primer('We went on a trip to London.',
                'Мы поехали на экскурсию в Лондон.', SIN_T)),
        ('Отрицание',
         f'<b style="color:{ZEL_T}">didn’t</b> + начальная форма:<br>'
         'Harry <b>didn’t like</b> it.',
         f'так же, <b style="color:{SIN_T}">didn’t</b> + начальная форма:<br>'
         'Grandma <b>didn’t want</b> to go.'),
    ])
    + polosa(SER, '✍️ Как добавляется -ed')
    + stroki_fraz([('explore → explor<u>ed</u>', 'слово на -e: добавляем только -d'),
                   ('tr<u>y</u> → tr<u>ied</u>', 'слово на -y: y меняется на i'),
                   ('sto<u>p</u> → sto<u>pped</u>', 'короткое слово: согласная удваивается')],
                  ZEL_T)
    + polosa(SIN, '🔵 was и were — «был», «были»')
    + stroki_fraz([('I / he / she / it <u>was</u> — I was in Paris last summer.',
                    'Я был в Париже прошлым летом.'),
                   ('you / we / they <u>were</u> — My sisters were in the hotel room.',
                    'Мои сёстры были в номере.'),
                   ('<u>wasn’t</u> / <u>weren’t</u> — We weren’t happy in the tent.',
                    'Нам не нравилось в палатке.')], SIN_T)
    + polosa(SER, '🔎 Слова-маркеры — по ним узнаём прошедшее время')
    + chipy(['yesterday', 'last night', 'last summer', 'last Monday',
             'an hour ago', 'three days ago', 'last year'], SIN_T, SIN_C)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После <b>didn’t</b> глагол возвращается в начальную форму: '
                '<b>I didn’t went</b> ✗ → <b>I didn’t go</b> ✓<br>'
                'И <b>was</b> не ставят рядом с -ed: '
                '<b>I was played</b> ✗ → <b>I played</b> ✓')
)
CARDS[('u3', 'hw2')] = kartochka(
    SIN, 'Unit 3 · Past Simple — правильные и неправильные глаголы', telo)

# ═══════════════ Unit 3 · ДЗ 3 · Вопросы в Past Simple ══════════════════
telo = (
    '<p style="margin:0 0 10px">Чтобы спросить о прошлом, вперёд выходит помощник. '
    'С обычными глаголами это <b>Did</b>, а у глагола «быть» — само '
    '<b>was</b> или <b>were</b>.</p>'
    + formula('Did &nbsp;+&nbsp; кто &nbsp;+&nbsp; глагол в начальной форме?',
              ZEL_T, ZEL_F)
    + sravnenie(('Did …? · обычные глаголы', ZEL_T, ZEL_F),
                ('Was / Were …? · «быть»', SIN_T, SIN_F), [
        ('Когда говорим',
         'спрашиваем про <b>действие</b>:<br>ходил, ел, играл',
         'спрашиваем, <b>какое было</b>:<br>погода, фильм, кто где был'),
        ('Пример',
         primer('Did you go to the park, Ann?', 'Ты ходила в парк, Энн?', ZEL_T),
         primer('Was the weather good?', 'Погода была хорошая?', SIN_T)),
        ('Как строится',
         f'<b style="color:{ZEL_T}">Did</b> + кто + глагол<br>'
         '<span style="font-size:14px">глагол без -ed и без особой формы</span>',
         f'<b style="color:{SIN_T}">Was</b> / <b style="color:{SIN_T}">Were</b> '
         '+ кто + какой<br>'
         '<span style="font-size:14px">was — I, he, she, it; were — you, we, they</span>'),
        ('Короткий ответ',
         'Yes, I <b>did</b>. · No, she <b>didn’t</b>.<br>'
         'Yes, we <b>did</b>. · No, they <b>didn’t</b>.',
         'Yes, it <b>was</b>. · No, it <b>wasn’t</b>.<br>'
         'Yes, we <b>were</b>. · No, they <b>weren’t</b>.'),
    ])
    + polosa(SER, '🔎 С вопросительным словом')
    + stroki_fraz([
        ('<u>What did</u> you eat? — We ate pizza.', 'Что вы ели? — Мы ели пиццу.'),
        ('<u>Where did</u> you go? — I went to the beach.',
         'Куда ты ездил? — Я ездил на пляж.'),
        ('<u>What was</u> in your sandwich? — Cheese and tomato.',
         'Что было у тебя в сэндвиче? — Сыр и помидор.'),
    ], ZEL_T)
    + podskazka(ZEL, ZEL_F, '✅', 'В ответе помощник повторяется',
                'Спросили <b>Did</b> — отвечаем <b>did</b> / <b>didn’t</b>. '
                'Спросили <b>Was</b> — отвечаем <b>was</b> / <b>wasn’t</b>. '
                'Слово «yes» или «no» одно не оставляем.')
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После <b>did</b> глагол стоит в начальной форме: '
                '<b>Did you went?</b> ✗ → <b>Did you go?</b> ✓<br>'
                'И два помощника вместе не ставят: '
                '<b>Did the film was funny?</b> ✗ → <b>Was the film funny?</b> ✓')
)
CARDS[('u3', 'hw3')] = kartochka(
    ZEL, 'Unit 3 · Вопросы о прошлом и короткие ответы', telo)

# ═══════════════ Unit 3 · ДЗ 4 · Вежливые просьбы ═══════════════════════
telo = (
    '<p style="margin:0 0 4px">Фразы урока. Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '🙋 Просим вещь для себя')
    + stroki_fraz([('Can I have <i>the map</i>, please?',
                    'Можно мне карту, пожалуйста?'),
                   ('Can I borrow <i>your torch</i>, please?',
                    'Можно взять твой фонарик, пожалуйста?'),
                   ('Can I wear <i>your sunglasses</i>, please?',
                    'Можно надеть твои очки, пожалуйста?')], ORA_T)
    + polosa(ORA, '🤲 Просим что-то сделать')
    + stroki_fraz([('Can you bring me <i>my torch</i>, please?',
                    'Принеси мне фонарик, пожалуйста.'),
                   ('Could you give me <i>the train timetable</i>?',
                    'Дай мне, пожалуйста, расписание поездов.'),
                   ('Could you lend me <i>your phone</i>?',
                    'Можешь дать мне свой телефон?'),
                   ('Could you stand there, please?',
                    'Встань, пожалуйста, вот там.')], ORA_T)
    + polosa(SER, '✅ Соглашаемся')
    + stroki_fraz([('Yes, of course.', 'Да, конечно.'),
                   ('Yes, no problem.', 'Да, без проблем.'),
                   ('Here you are.', 'Вот, держи.')], ORA_T)
    + polosa(SER, '🙅 Отказываем вежливо')
    + stroki_fraz([('Sorry, you can’t. I’m using it right now.',
                    'Извини, нельзя. Я сейчас этим пользуюсь.'),
                   ('Sorry, I’m using it right now.',
                    'Извини, я сейчас этим пользуюсь.'),
                   ('Not now, sorry.', 'Не сейчас, извини.')], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Can I или Can you',
                '<b>Can I …?</b> — прошу для <b>себя</b>: Can I have the camera? '
                '<b>Can you …?</b> — прошу <b>другого</b> что-то сделать: '
                'Can you bring me the camera?<br>'
                '<b>Could</b> — то же самое, только вежливее; со взрослым или с '
                'незнакомым лучше <b>could</b>.')
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После can и could глагол без <b>to</b>: '
                '<b>Can you to help me?</b> ✗ → <b>Can you help me?</b> ✓<br>'
                'И отказ без извинения звучит грубо: не просто <b>No</b>, '
                'а <b>Sorry, you can’t.</b>')
)
CARDS[('u3', 'hw4')] = kartochka(
    ORA, 'Unit 3 · Вежливые просьбы и ответы на них', telo)

# ═══════════════ json рядом ═════════════════════════════════════════════
out = pathlib.Path('builds/gg3/tablichki')
gotovo = {f'{u}:{hw}': html for (u, hw), html in CARDS.items()}
(out / 'u2_u3_v2.json').write_text(
    json.dumps(gotovo, ensure_ascii=False, indent=1), encoding='utf-8')

PODPIS = {
    ('u2', 'hw2'): 'Юнит 2, ДЗ 2 · Сравнительная и превосходная степень',
    ('u2', 'hw3'): 'Юнит 2, ДЗ 3 · too / enough',
    ('u2', 'hw4'): 'Юнит 2, ДЗ 4 · Разговор в магазине одежды',
    ('u3', 'hw2'): 'Юнит 3, ДЗ 2 · Past Simple: правильные и неправильные',
    ('u3', 'hw3'): 'Юнит 3, ДЗ 3 · Вопросы в Past Simple и короткие ответы',
    ('u3', 'hw4'): 'Юнит 3, ДЗ 4 · Вежливые просьбы и ответы',
}
PREV = ('<!doctype html><meta charset="utf-8">'
        '<title>Таблички GG3 юниты 2–3</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 4px">Go Getter 3 · юниты 2 и 3 — '
        'таблички-правила</h1>'
        '<p style="color:#6B7280;font-size:14px;margin:0 0 18px">Оформление как в '
        'одобренной карточке юнита 1: у каждой строки своя подпись, слова-маркеры — '
        'плашками, пример отдельной строкой, формула плашкой по центру.</p>')
for key in [('u2', 'hw2'), ('u2', 'hw3'), ('u2', 'hw4'),
            ('u3', 'hw2'), ('u3', 'hw3'), ('u3', 'hw4')]:
    PREV += (f'<h2 style="font-size:14px;color:#B4530F;margin:24px 0 8px">'
             f'{PODPIS[key]}</h2>' + CARDS[key])
PREV += '</body>'
(out / 'preview_u2_u3_v2.html').write_text(PREV, encoding='utf-8')

print('карточек:', len(CARDS))
for key in CARDS:
    print(' ', ':'.join(key), len(CARDS[key]), 'знаков')
