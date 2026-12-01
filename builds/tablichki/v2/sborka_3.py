# -*- coding: utf-8 -*-
"""Кусок 3: 14 табличек Go Getter 2 в новом оформлении (решение Анны 01.12.2026).

Содержание не меняется — те же английские фразы, переводы, правила и примеры.
Меняется каркас: подпись у каждой строки слева, слова-маркеры плашками,
пример отдельной строкой, формула плашкой, подзаголовки цветной полосой.
"""
import json, pathlib, sys

sys.path.insert(0, '/home/user/classroom/builds/tablichki')
from stil2 import (kartochka, chipy, primer, polosa, stroki_fraz, podskazka,
                   RU, LINIYA, PODPIS_FON)

SIN, SIN_F, SIN_T, SIN_C = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
ZEL, ZEL_F, ZEL_T, ZEL_C = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
ORA, ORA_F, ORA_T, ORA_C = '#E8732A', '#FFF6EF', '#B4530F', '#FBE4D2'
VIO, VIO_F, VIO_T, VIO_C = '#6B4CC4', '#F5F2FF', '#5B2FBF', '#E6DEFA'
ROZ, ROZ_F = '#D94A77', '#FDF0F4'
SER = '#4B5563'

SH = ('text-align:left;padding:7px 10px;font-size:13px;font-weight:700;'
      'border-bottom:2px solid ' + LINIYA)
TD = 'padding:8px 10px;border-bottom:1px solid %s;vertical-align:top' % LINIYA


def tablica(shapka, kolonki, stroki, shirina='23%'):
    """Таблица с узкой колонкой подписей слева.

    kolonki: [(название, цвет текста, фон шапки[, фон ячеек[, ширина]])]
    строки:  [(подпись, ячейка, ...)]
    """
    out = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed">',
           f'<tr><th style="{SH};width:{shirina};background:{PODPIS_FON};'
           f'color:{SER}">{shapka}</th>']
    for k in kolonki:
        w = f';width:{k[4]}' if len(k) > 4 else ''
        out.append(f'<th style="{SH};background:{k[2]};color:{k[1]}{w}">{k[0]}</th>')
    out.append('</tr>')
    for stroka in stroki:
        podpis, kletki = stroka[0], stroka[1:]
        out.append(f'<tr><td style="{TD};background:{PODPIS_FON};color:{SER};'
                   f'font-size:13px;font-weight:700">{podpis}</td>')
        for k, kl in zip(kolonki, kletki):
            fon = k[3] if len(k) > 3 else k[2]
            out.append(f'<td style="{TD};background:{fon}">{kl}</td>')
        out.append('</tr>')
    out.append('</table>')
    return ''.join(out)


def formula(tekst, fon, cvet):
    return (f'<div style="background:{fon};border-radius:10px;padding:9px 10px;'
            f'margin:0 0 10px;text-align:center;font-weight:700;color:{cvet};'
            f'font-size:16px">{tekst}</div>')


def primery(pary, cvet):
    """Пример отдельной строкой: английское жирным в цвете, перевод серым."""
    return ''.join(
        f'<div style="padding:7px 10px;border-bottom:1px solid {LINIYA}">'
        f'{primer(en, ru, cvet)}</div>' for en, ru in pary)


def vvod(tekst):
    return f'<p style="margin:0 0 10px">{tekst}</p>'


VSPOMNIM = '<b>Давай вспомним правило с урока.</b> '
FRAZY = 'Фразы урока. Послушай запись и повтори вслух.'
KURSIV = ('Курсивом — то, что меняется: подставь своё слово.')

C = {}   # id блока → новый html

# ── Unit 1 · ДЗ 4 · Как спросить про человека ───────────────────────────
telo = (
    vvod(FRAZY)
    + polosa(ORA, '🙋 Знакомимся')
    + stroki_fraz([("What's your name?", 'Как тебя зовут?'),
                   ('How do you spell that?', 'Как это пишется?')], ORA_T)
    + polosa(ORA, '📇 Спрашиваем контакты')
    + stroki_fraz([('Where do you live?', 'Где ты живёшь?'),
                   ("What's your email address?", 'Какой у тебя адрес почты?'),
                   ("What's your phone number?", 'Какой у тебя номер телефона?')], ORA_T)
    + polosa(SER, '🔎 Как это читается вслух')
    + tablica('Что читаем', [('Как говорим', ORA_T, ORA_F, '#fff')], [
        ('Адрес почты', '<b>@</b> — «at» &nbsp;·&nbsp; <b>.com</b> — «dot com»'),
        ('Номер телефона', '<b>0</b> — «oh» или «zero» &nbsp;·&nbsp; <b>33</b> — «double three»'),
    ], shirina='30%')
)
C['e91c956e-a60a-4aaa-ac13-d9b45e915237'] = kartochka(
    ORA, 'Unit 1 · Как спросить про человека', telo)

# ── Unit 1 · ДЗ 6 · at, in или on ───────────────────────────────────────
telo = (
    vvod(VSPOMNIM + 'Какой предлог поставить, зависит от того, насколько точное '
         'время мы называем.')
    + tablica('', [('at', VIO_T, VIO_F), ('in', VIO_T, VIO_F), ('on', VIO_T, VIO_F)], [
        ('Когда говорим', 'точное время, ночь, выходные', 'часть дня, месяц, год',
         'день недели и дата'),
        ('Слова-маркеры',
         chipy(['at 7.30', 'at night', 'at the weekend'], VIO_T, VIO_C),
         chipy(['in the morning', 'in May', 'in 2026'], VIO_T, VIO_C),
         chipy(['on Monday', 'on 3 June'], VIO_T, VIO_C)),
    ], shirina='19%')
    + podskazka(ROZ, ROZ_F, '⚠️', 'Исключение',
                '<b>at night</b>, но <b>in the evening</b>.')
)
C['8ed1cbc4-6f7c-47e2-a3fa-21f850648e40'] = kartochka(
    VIO, 'Unit 1 · at, in или on — предлоги времени', telo)

# ── Unit 2 · ДЗ 2 · Считаем / не считаем · some, any ────────────────────
telo = (
    vvod(VSPOMNIM + 'Одни продукты можно посчитать поштучно, другие — нет. '
         'От этого зависит, как мы о них говорим.')
    + tablica('', [('Считаем поштучно', SIN_T, SIN_F),
                   ('Посчитать нельзя', SIN_T, SIN_F)], [
        ('Какие слова',
         primer('an egg, a strawberry, two lemons', 'яйцо, клубника, два лимона', SIN_T),
         primer('sugar, milk, flour', 'сахар, молоко, мука', SIN_T)),
        ('Утверждение', 'There <b>are</b> some sausages.', 'There <b>is</b> some milk.'),
        ('Отрицание', "There <b>aren't any</b> sausages.", "There <b>isn't any</b> milk."),
        ('Вопрос и ответ',
         '<b>Are</b> there <b>any</b> sausages?<br>'
         f'<span style="color:{RU};font-size:14px">Yes, there are. / No, there aren’t.</span>',
         '<b>Is</b> there <b>any</b> milk?<br>'
         f'<span style="color:{RU};font-size:14px">Yes, there is. / No, there isn’t.</span>'),
    ])
    + podskazka(SIN, SIN_F, '🔎', 'some или any',
                '<b>some</b> — в утверждении, <b>any</b> — в вопросе и отрицании.')
)
C['8669c030-0005-4010-9b10-443700344378'] = kartochka(
    SIN, 'Unit 2 · Что можно посчитать, а что нельзя · some / any', telo)

# ── Unit 2 · ДЗ 3 · How much / How many / a lot of ──────────────────────
telo = (
    vvod(VSPOMNIM + '«Сколько?» по-английски спрашивают двумя разными способами.')
    + tablica('', [('Можно посчитать', ZEL_T, ZEL_F),
                   ('Посчитать нельзя', ZEL_T, ZEL_F)], [
        ('Как спросить',
         primer('<u>How many</u> apples are there?', 'Сколько яблок?', ZEL_T),
         primer('<u>How much</u> water is there?', 'Сколько воды?', ZEL_T)),
        ('Как ответить',
         'There are <b>a lot of</b> apples.<br>There are <b>six</b> apples.',
         'There is <b>a lot of</b> water.<br>There are <b>four bottles of</b> water.'),
    ])
    + polosa(SER, '🔎 Неисчисляемое считают ёмкостями')
    + chipy(['a bottle of water', 'a bar of chocolate', 'a packet of biscuits'],
            ZEL_T, ZEL_C)
)
C['8043aed6-b77c-432c-8f45-0255784c637b'] = kartochka(
    ZEL, 'Unit 2 · How much …? How many …? a lot of', telo)

# ── Unit 2 · ДЗ 4 · Как заказать еду в кафе ─────────────────────────────
telo = (
    vvod(FRAZY)
    + polosa(ORA, '🧑‍🍳 Официант')
    + stroki_fraz([('What would you like?', 'Что бы вы хотели?'),
                   ('Would you like anything to drink?', 'Будете что-нибудь пить?'),
                   ('Anything else?', 'Что-нибудь ещё?')], ORA_T)
    + polosa(ORA, '🙋 Гость')
    + stroki_fraz([('Can I have <i>a vegetarian pizza</i>, please?',
                    'Можно мне вегетарианскую пиццу?'),
                   ("I'd like <i>a lemonade</i>, please.", 'Я бы хотел лимонад.')], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Что меняется',
                'Курсивом — то, что меняется: подставь любое блюдо из меню.')
)
C['f877ec4e-b830-4882-8ca7-72211f58dcdc'] = kartochka(
    ORA, 'Unit 2 · Как заказать еду в кафе', telo)

# ── Unit 3 · ДЗ 2 · Present Continuous ──────────────────────────────────
telo = (
    vvod(VSPOMNIM + 'Present Continuous — действие идёт <b>прямо сейчас</b>.')
    + formula('am / is / are &nbsp;+&nbsp; глагол + -ing', SIN_F, SIN_T)
    + tablica('Кто', [('Утверждение', SIN_T, SIN_F), ('Отрицание', SIN_T, SIN_F)], [
        ('I', "<b>I'm</b> talking.", "<b>I'm not</b> talking."),
        ('He / She / It', "<b>He's</b> talking.", "<b>He isn't</b> talking."),
        ('You / We / They', "<b>They're</b> talking.", "<b>They aren't</b> talking."),
    ], shirina='28%')
    + polosa(SIN, 'Как прибавляется -ing')
    + stroki_fraz([('look → look<u>ing</u>', 'обычно просто -ing'),
                   ('tak<u>e</u> → tak<u>ing</u>', 'немая <b>e</b> в конце пропадает'),
                   ('si<u>t</u> → si<u>tt</u>ing', 'короткое слово — согласная удваивается')],
                  SIN_T)
    + podskazka(SIN, SIN_F, '💡', 'Сокращения',
                "'m = am &nbsp;·&nbsp; 're = are &nbsp;·&nbsp; 's = is &nbsp;·&nbsp; "
                "isn't = is not &nbsp;·&nbsp; aren't = are not")
)
C['d24ffa30-15a7-4d04-9391-ee0b291ee7a8'] = kartochka(
    SIN, 'Unit 3 · Present Continuous — что происходит сейчас', telo)

# ── Unit 3 · ДЗ 3 · Present Continuous — вопрос ─────────────────────────
telo = (
    vvod(VSPOMNIM + 'В вопросе <b>am / is / are</b> выходит вперёд — перед тем, '
         'кто действует.')
    + tablica('Кто', [('Вопрос', ZEL_T, ZEL_F, ZEL_F, '38%'),
                      ('Да', ZEL_T, ZEL_F, '#fff', '19%'),
                      ('Нет', ZEL_T, ZEL_F, '#fff', '21%')], [
        ('I', '<b>Am I</b> coming?', 'Yes, I am.', "No, I'm not."),
        ('He / She / It', '<b>Is he / she / it</b> coming?', 'Yes, he is.',
         "No, he isn't."),
        ('You / We / They', '<b>Are you / we / they</b> coming?', 'Yes, we are.',
         "No, we aren't."),
    ], shirina='22%')
    + polosa(ZEL, 'С вопросительным словом')
    + stroki_fraz([('<u>What</u> are you doing?', 'Что ты делаешь?'),
                   ("<u>Where</u>'s it going?", 'Куда это едет?'),
                   ('<u>Why</u> are they running?', 'Почему они бегут?')], ZEL_T)
)
C['dab778ce-5430-4521-ad4e-6db5d3349c1f'] = kartochka(
    ZEL, 'Unit 3 · Present Continuous — вопрос и краткий ответ', telo)

# ── Unit 3 · ДЗ 4 · Разговор по телефону ────────────────────────────────
telo = (
    vvod(FRAZY)
    + polosa(ORA, '📞 Звоним')
    + stroki_fraz([("Hello, it's <i>Elena</i> here.", 'Здравствуйте, это Елена.'),
                   ('Can I speak to <i>Amy</i>, please?', 'Можно Эми?')], ORA_T)
    + polosa(ORA, '🏠 Отвечаем на звонок')
    + stroki_fraz([('Just one moment. / Just a minute. / Hang on.',
                    'Минутку. / Подожди.'),
                   ("It's <i>Elena</i> for you.", 'Это тебя, Елена.'),
                   ("I'm afraid he's / she's out.", 'Боюсь, его / её нет дома.')], ORA_T)
    + polosa(ORA, '👋 Прощаемся')
    + stroki_fraz([('Bye. / See you soon. / See you later.',
                    'Пока. / До скорого.')], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Что меняется',
                'Курсивом — имя: подставь своё и имя того, кого зовёшь к телефону.')
)
C['15db13a2-2113-43af-939e-95982075f643'] = kartochka(
    ORA, 'Unit 3 · Разговор по телефону', telo)

# ── Unit 4 · ДЗ 2 · Сравниваем: comparative ─────────────────────────────
telo = (
    vvod(VSPOMNIM + 'Чтобы сказать «выше», «интереснее», к прилагательному '
         'добавляют <b>-er</b> или ставят перед ним <b>more</b>.')
    + tablica('Какое слово', [('Как меняется', SIN_T, SIN_F),
                              ('Пример', SIN_T, SIN_F, '#fff')], [
        ('короткое', '+ <b>-er</b>',
         chipy(['cold → cold<b>er</b>', 'nice → nic<b>er</b>'], SIN_T, SIN_C)),
        ('короткое:<br>гласная + согласная', 'согласная удваивается',
         chipy(['big → bi<b>gger</b>'], SIN_T, SIN_C)),
        ('короткое на -y', '<b>y → ier</b>',
         chipy(['easy → eas<b>ier</b>'], SIN_T, SIN_C)),
        ('длинное', '<b>more</b> + слово',
         chipy(['exciting → <b>more</b> exciting'], SIN_T, SIN_C)),
        ('особые', 'надо запомнить',
         chipy(['good → <b>better</b>', 'bad → <b>worse</b>'], SIN_T, SIN_C)),
    ], shirina='28%')
    + polosa(SER, '📝 В предложении')
    + primery([('That wall is <u>lower</u>.', 'Та стена ниже.'),
               ('Kayaking is <u>more exciting than</u> cycling.',
                'Каякинг интереснее, чем велосипед.')], SIN_T)
    + podskazka(SIN, SIN_F, '💡', 'Сравниваем с чем-то — ставим than',
                '<i>bigger than</i>, <i>more exciting than</i>')
)
C['39db3142-f894-47ee-8e80-9fff044741cb'] = kartochka(
    SIN, 'Unit 4 · Сравниваем: comparative', telo)

# ── Unit 4 · ДЗ 3 · Короткие и длинные прилагательные ───────────────────
telo = (
    vvod(VSPOMNIM + 'В этой домашке ты раскладываешь слова по тому, как у них '
         'получается сравнительная форма.')
    + tablica('Группа', [('Правило', ZEL_T, ZEL_F),
                         ('Примеры', ZEL_T, ZEL_F, '#fff')], [
        ('короткие', '+ <b>-er</b>',
         chipy(['cheap → cheaper', 'high → higher', 'low → lower'], ZEL_T, ZEL_C)),
        ('на -y', '<b>-ier</b>',
         chipy(['easy → easier', 'funny → funnier'], ZEL_T, ZEL_C)),
        ('длинные<br><span style="font-weight:400">(2 слога и больше, кроме слов '
         'на -y)</span>', '<b>more</b> +',
         chipy(['boring → more boring', 'dangerous → more dangerous'], ZEL_T, ZEL_C)),
        ('особые', 'запомнить',
         chipy(['good → better', 'bad → worse'], ZEL_T, ZEL_C)),
    ], shirina='30%')
    + polosa(SER, '🔤 Слова урока')
    + chipy(['boring', 'cheap', 'dangerous', 'difficult', 'easy', 'exciting',
             'expensive', 'high', 'low', 'safe'], ZEL_T, ZEL_C)
)
C['a8768e45-d5f7-44f9-b5aa-6474c4d32ae7'] = kartochka(
    ZEL, 'Unit 4 · Короткие и длинные прилагательные', telo)

# ── Unit 4 · ДЗ 5 · Своё мнение ─────────────────────────────────────────
telo = (
    vvod(FRAZY)
    + polosa(ORA, '❓ Спрашиваем')
    + stroki_fraz([("What's your favourite <i>film</i>?", 'Какой твой любимый фильм?'),
                   ('What about you?', 'А ты?'),
                   ('What do you think of <i>cartoons</i>?',
                    'Что ты думаешь о мультфильмах?')], ORA_T)
    + polosa(ORA, '💬 Отвечаем')
    + stroki_fraz([('My favourite film is <i>Action Team</i>.',
                    'Мой любимый фильм — «Action Team».'),
                   ('I think <i>Electro Max</i> is more exciting.',
                    'По-моему, «Electro Max» интереснее.'),
                   ('In my opinion, they are a bit silly.', 'По-моему, они глуповаты.'),
                   ("You're right. They are silly.", 'Ты прав. Они глупые.')], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Что меняется',
                'Курсивом — то, что меняется: подставь своё кино, мультфильм или '
                'название.')
)
C['52d83920-908c-46ac-9729-fe6514f9edd0'] = kartochka(
    ORA, 'Unit 4 · Как спросить и сказать своё мнение', telo)

# ── Unit 4 · ДЗ 6 · Самый-самый: superlative ────────────────────────────
telo = (
    vvod(VSPOMNIM + 'Когда кто-то лучше всех, добавляем <b>the … -est</b> или '
         '<b>the most</b>.')
    + tablica('Какое слово', [('Сравнительная', VIO_T, VIO_F, '#fff'),
                              ('Превосходная', VIO_T, VIO_F)], [
        ('tall<br><span style="font-weight:400">(короткое)</span>', 'taller',
         f'<b style="color:{VIO_T}">the tallest</b>'),
        ('big', 'bigger', f'<b style="color:{VIO_T}">the biggest</b>'),
        ('funny<br><span style="font-weight:400">(на -y)</span>', 'funnier',
         f'<b style="color:{VIO_T}">the funniest</b>'),
        ('dangerous<br><span style="font-weight:400">(длинное)</span>',
         'more dangerous', f'<b style="color:{VIO_T}">the most dangerous</b>'),
        ('good / bad', 'better / worse',
         f'<b style="color:{VIO_T}">the best</b> / <b style="color:{VIO_T}">the worst</b>'),
    ], shirina='28%')
    + polosa(SER, '📝 В предложении')
    + primery([("He's <u>the funniest</u>.", 'Он самый смешной.'),
               ("They're <u>the most dangerous</u> animals in the world.",
                'Это самые опасные животные в мире.')], VIO_T)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Не забудь the',
                'Перед превосходной формой почти всегда стоит <b>the</b>.')
)
C['95692b14-d9b1-4d9f-99bb-7837906db2f6'] = kartochka(
    VIO, 'Unit 4 · Самый-самый: superlative', telo)

# ── Unit 5 · ДЗ 2 · was и were ──────────────────────────────────────────
telo = (
    vvod(VSPOMNIM + 'Это прошедшее время глагола <b>be</b>. Другого глагола в '
         'таком предложении нет.')
    + tablica('Кто', [('Утверждение', SIN_T, SIN_F), ('Отрицание', SIN_T, SIN_F)], [
        ('I / He / She / It', '<b>was</b> at the cinema', "<b>wasn't</b> at the park"),
        ('You / We / They', '<b>were</b> at the cinema', "<b>weren't</b> at the park"),
    ], shirina='28%')
    + polosa(SIN, 'There was / There were')
    + primery([('There <u>was</u> a problem.', 'Была проблема.'),
               ("There <u>wasn't</u> a problem.", 'Проблемы не было.'),
               ('There <u>were</u> some buses.', 'Было несколько автобусов.'),
               ("There <u>weren't</u> any buses.", 'Автобусов не было.')], SIN_T)
    + podskazka(SIN, SIN_F, '💡', 'Сокращения',
                "wasn't = was not &nbsp;·&nbsp; weren't = were not")
)
C['fae4d6c2-74f5-48ca-95ea-5851f5fafc7e'] = kartochka(
    SIN, 'Unit 5 · was и were — «был, была, были»', telo)

# ── Unit 5 · ДЗ 3 · Вопросы с was / were и слова о прошлом ──────────────
telo = (
    vvod(VSPOMNIM + 'В вопросе <b>was</b> и <b>were</b> уходят вперёд.')
    + tablica('Про кого спрашиваем', [('Вопрос', ZEL_T, ZEL_F, ZEL_F, '36%'),
                                    ('Да', ZEL_T, ZEL_F, '#fff', '19%'),
                                    ('Нет', ZEL_T, ZEL_F, '#fff', '21%')], [
        ('I / he / she / it', '<b>Was</b> I / he / she / it at the park?',
         'Yes, he was.', "No, he wasn't."),
        ('you / we / they', '<b>Were</b> you / we / they at the park?',
         'Yes, they were.', "No, they weren't."),
        ('один предмет', '<b>Was</b> there a pizza in the fridge?',
         'Yes, there was.', "No, there wasn't."),
        ('несколько', '<b>Were</b> there any muffins?',
         'Yes, there were.', "No, there weren't."),
    ], shirina='24%')
    + polosa(SER, '🔎 Слова-маркеры — когда это было')
    + chipy(['yesterday', 'last night', 'last week', 'last month', 'last year',
             'last Monday', 'last May', 'in 2014'], ZEL_T, ZEL_C)
    + f'<p style="margin:4px 0 0;color:{RU};font-size:14px">вчера · вчера вечером · ' \
      'на прошлой неделе · в прошлом месяце · в прошлом году · в прошлый ' \
      'понедельник · в прошлом мае · в 2014 году</p>'
    + podskazka(ZEL, ZEL_F, '💡', 'С вопросительным словом',
                '<b>Where were</b> you last night? &nbsp;·&nbsp; '
                '<b>When was</b> Rocco at the park?')
)
C['d8ff26de-b031-48d5-943d-498a15d5f8fb'] = kartochka(
    ZEL, 'Unit 5 · Вопросы с was / were и слова о прошлом', telo)

# ── Проверка и запись ───────────────────────────────────────────────────
out = pathlib.Path('/tmp/claude-0/-home-user-classroom/'
                   '28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/tabl')
ishodnik = json.loads((out / 'kusok3.json').read_text(encoding='utf-8'))
nado = [b['id'] for b in ishodnik]
assert sorted(nado) == sorted(C), 'список id не совпал с исходником'

for bid, html in C.items():
    for plohoe in ('url(', '<style', 'class=', '<script', 'position:fixed'):
        assert plohoe not in html, (bid, plohoe)
    assert 'max-width:680px' in html, bid
    assert len(html) < 12000, (bid, len(html))

(out / 'gotovo_3.json').write_text(json.dumps(C, ensure_ascii=False, indent=1),
                                   encoding='utf-8')

PREV = ('<!doctype html><meta charset="utf-8"><title>Таблички GG2 — кусок 3</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 18px">Go Getter 2 — 14 табличек, '
        'новое оформление</h1>')
for b in ishodnik:
    PREV += (f'<h2 style="font-size:14px;color:#B4530F;margin:24px 0 8px">'
             f'Unit {b["unit"]} · {b["urok"]} · блок {b["no"]}</h2>' + C[b['id']])
PREV += '</body>'
(out / 'preview_3.html').write_text(PREV, encoding='utf-8')

print('табличек:', len(C))
print('длина html: от', min(len(h) for h in C.values()),
      'до', max(len(h) for h in C.values()))
