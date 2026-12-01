# -*- coding: utf-8 -*-
"""Кусок 1: 14 табличек Go Getter 1 в новом оформлении (решение Анны 01.12.2026).

Содержание не меняется — те же английские фразы, переводы, правила и примеры.
Меняется каркас: подписи строк слева, слова-маркеры плашками, пример отдельной
строкой (английское жирным в цвете, перевод серым), формула отдельной плашкой,
подзаголовки цветной полосой, ловушки врезкой.
"""
import json
import pathlib
import sys

sys.path.insert(0, '/home/user/classroom/builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU, LINIYA, PODPIS_FON)

# ── палитра: тёмный текст / светлый фон / фон плашки ───────────────────────
ZEL, ZEL_F, ZEL_T, ZEL_C = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_C = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
ORA, ORA_F, ORA_T, ORA_C = '#E8732A', '#FFF6EF', '#B4530F', '#FBE4D0'
ROZ, ROZ_F, ROZ_T, ROZ_C = '#D94A77', '#FDF0F4', '#C23A6B', '#F8DCE6'
FIO, FIO_F, FIO_T, FIO_C = '#6B4CC4', '#F5F1FE', '#5B2FBF', '#E6DEF9'
SER = '#4B5563'

CARDS = {}


def tabl(golovy, stroki, shiriny=None, levo=True):
    """Таблица с серой шапкой-подписями; первая колонка — подпись строки."""
    th = ('text-align:left;padding:6px 10px;font-size:13px;color:#4B5563;'
          'font-weight:700;background:' + PODPIS_FON)
    td = 'padding:7px 10px;border-bottom:1px solid ' + LINIYA + ';vertical-align:top'
    out = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed"><tr>']
    for i, g in enumerate(golovy):
        w = (';width:%s' % shiriny[i]) if shiriny else ''
        out.append('<th style="%s%s">%s</th>' % (th, w, g))
    out.append('</tr>')
    for st in stroki:
        cells = []
        for j, c in enumerate(st):
            extra = ''
            if j == 0 and levo:
                extra = (';background:' + PODPIS_FON +
                         ';color:#4B5563;font-size:13px;font-weight:700')
            cells.append('<td style="%s%s">%s</td>' % (td, extra, c))
        out.append('<tr>' + ''.join(cells) + '</tr>')
    out.append('</table>')
    return ''.join(out)


def formula(tekst, cvet_t, fon):
    return ('<div style="background:%s;border-radius:10px;padding:9px 10px;margin:0 0 10px;'
            'text-align:center;font-weight:700;color:%s;font-size:16px">%s</div>'
            % (fon, cvet_t, tekst))


def vvod(tekst):
    return '<p style="margin:0 0 10px">%s</p>' % tekst


def kartochki_slov(pary, cvet_t, fon, ramka):
    """Сетка слов 2 в ряд: английское жирным в цвете, перевод серым."""
    out = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed">']
    for i in range(0, len(pary), 2):
        out.append('<tr>')
        for en, ru in pary[i:i + 2]:
            out.append(
                '<td style="padding:4px;vertical-align:top;width:50%%">'
                '<div style="background:%s;border:1px solid %s;border-radius:10px;'
                'padding:7px 10px"><b style="color:%s">%s</b><br>'
                '<span style="color:%s;font-size:14px">%s</span></div></td>'
                % (fon, ramka, cvet_t, en, RU, ru))
        if len(pary[i:i + 2]) == 1:
            out.append('<td style="padding:4px"></td>')
        out.append('</tr>')
    out.append('</table>')
    return ''.join(out)


# ═══ 1 · Unit 0 ДЗ 3 блок 14 · Classroom Language ════════════════════════
telo = (
    vvod('Фразы урока. Их говорит учитель и говоришь ты.')
    + polosa(FIO, '👩‍🏫 Teacher says: <span style="font-weight:400">— что говорит учитель</span>')
    + stroki_fraz([
        ('Stand up!', 'Встань!'),
        ('Sit down!', 'Сядь!'),
        ('Open your books!', 'Открой книги!'),
        ('Close your books!', 'Закрой книги!'),
        ('Listen!', 'Слушай!'),
        ('Look!', 'Смотри!'),
        ('Write your name!', 'Напиши имя!'),
        ('Read!', 'Читай!'),
        ('Work in pairs!', 'Работайте в парах!'),
    ], FIO_T)
    + polosa(ROZ, '🙋 Student says: <span style="font-weight:400">— что говоришь ты</span>')
    + stroki_fraz([
        ('Can you help me?', 'Можете помочь?'),
        ('Can you repeat that?', 'Повторите, пожалуйста?'),
        ("I'm ready!", 'Я готов/а!'),
        ("What's ___ in English?", 'Как будет ___ по-английски?'),
    ], ROZ_T)
)
CARDS['02cede85-f3eb-4436-b56f-b0b2ba03e79d'] = kartochka(
    '#6B4CC4', '🗣️ Unit 0 Classroom Language', telo)

# ═══ 2 · Unit 1 ДЗ 2 блок 2 · to be, утвердительная форма ════════════════
telo = (
    vvod('Глагол to be = «быть».')
    + tabl(['Кто', 'Полная', 'Краткая'],
           [['I', '<b style="color:%s">am</b>' % ORA_T, "I'm"],
            ['You / We / They', '<b style="color:%s">are</b>' % ORA_T,
             "You're / We're / They're"],
            ['He / She / It', '<b style="color:%s">is</b>' % ORA_T,
             "He's / She's / It's"]],
           shiriny=['31%', '17%', None])
    + podskazka(ZEL, ZEL_F, '💡', 'Когда какая форма',
                'Краткие формы используются в разговоре.')
    + polosa(ORA, '👤 Притяжательные местоимения')
    + chipy(['I → my', 'you → your', 'he → his', 'she → her'], ORA_T, ORA_C)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                '&quot;She ARE&quot; ✗ → &quot;She IS&quot; ✓<br>'
                '<span style="color:%s">Апостроф заменяет букву: '
                "she's = she is.</span>" % RU)
    + polosa(SER, '📝 Примеры')
    + stroki_fraz([
        ("✅ I'm ten years old.", 'Мне десять лет.'),
        ('✅ She is from Spain.', 'Она из Испании.'),
        ("✅ They're my best friends.", 'Они мои лучшие друзья.'),
        ('✅ His name is Lucas.', 'Его зовут Лукас.'),
        ('✅ Her granny is seventy.', 'Её бабушке семьдесят.'),
        ("✅ We're at school.", 'Мы в школе.'),
    ], ORA_T)
)
CARDS['44f47f0c-046d-44bf-878e-776bdac3518d'] = kartochka(
    '#E17B20', 'Unit 1 · to be · Утвердительная форма', telo)

# ═══ 3 · Unit 1 ДЗ 3 блок 2 · to be, отрицательная форма ═════════════════
telo = (
    vvod('Чтобы сказать «нет» или «не» — добавь NOT после to be.')
    + formula('am / is / are &nbsp;+&nbsp; not', ORA_T, ORA_F)
    + tabl(['Кто', 'Полная форма', 'Краткая форма', 'Пример'],
           [['I', 'am not', '<b style="color:%s">I\'m not</b>' % ORA_T,
             "I'm not twelve."],
            ['You / We / They', 'are not', '<b style="color:%s">aren\'t</b>' % ORA_T,
             "They aren't here."],
            ['He / She / It', 'is not', '<b style="color:%s">isn\'t</b>' % ORA_T,
             "She isn't British."]],
           shiriny=['26%', '20%', '22%', None])
    + podskazka(ROZ, ROZ_F, '⚠️', 'Запомни краткие формы',
                "is not → isn't &nbsp;·&nbsp; are not → aren't<br>"
                '<span style="color:%s">У <b>I</b> краткая форма только одна: '
                "<b>I'm not</b>.</span>" % RU)
    + polosa(SER, '📝 Примеры')
    + stroki_fraz([
        ("✅ She isn't British.", 'Она не британка.'),
        ("✅ They aren't at home.", 'Они не дома.'),
        ("✅ I'm not twelve.", 'Мне не двенадцать.'),
        ("✅ His brother isn't Spanish.", 'Его брат не испанец.'),
        ("✅ We aren't from France.", 'Мы не из Франции.'),
        ("✅ Kit isn't Dug's sister.", 'Кит не сестра Дага.'),
    ], ORA_T)
)
CARDS['0700a8b8-24c2-46f8-88a8-dec487ff5a5c'] = kartochka(
    '#E17B20', '✖️ Unit 1 to be Отрицательная форма', telo)

# ═══ 4 · Unit 1 ДЗ 4 блок 2 · Introductions ══════════════════════════════
telo = (
    vvod('Фразы знакомства. Слева — что говорит первый, справа — что отвечает второй.')
    + polosa(FIO, 'A <span style="font-weight:400">— спрашиваем и знакомим</span>')
    + stroki_fraz([
        ('Hello! / Hi!', 'Привет!'),
        ("What's your name?", 'Как тебя зовут?'),
        ('Nice to meet you too!', 'Мне тоже!'),
        ('Where are you from?', 'Откуда ты?'),
    ], FIO_T)
    + polosa(ROZ, 'B <span style="font-weight:400">— отвечаем и представляем</span>')
    + stroki_fraz([
        ("I'm ___ / My name's ___.", 'Меня зовут ___.'),
        ('Nice to meet you!', 'Приятно познакомиться!'),
        ("This is ___. He's/She's my friend.", 'Это ___. Он/Она мой друг/моя подруга.'),
        ("I'm from ___ / I'm ___.", 'Я из ___ / Я ___.'),
    ], ROZ_T)
)
CARDS['7cd29ae6-8882-481d-892a-f04b6a458e28'] = kartochka(
    '#7B3AEB', '💬 Unit 1 · Introductions', telo)

# ═══ 5 · Unit 2 ДЗ 1 блок 3 · Одежда ════════════════════════════════════
ODEZHDA = [('boots', 'сапоги'), ('cap', 'кепка'), ('coat', 'пальто'),
           ('dress', 'платье'), ('hoodie', 'худи'), ('jacket', 'куртка'),
           ('jeans', 'джинсы'), ('jumper', 'джемпер'), ('shirt', 'рубашка'),
           ('shoes', 'обувь'), ('skirt', 'юбка'), ('T-shirt', 'футболка'),
           ('tracksuit', 'спорткостюм'), ('trainers', 'кроссовки'),
           ('trousers', 'брюки'), ('top', 'топ')]
telo = (
    polosa(ZEL, '👕 Слова урока')
    + kartochki_slov(ODEZHDA, ZEL_T, ZEL_F, '#CFE8DA')
    + polosa(SER, '🔎 IS или ARE — как узнать')
    + sravnenie(('IS — один предмет', ZEL_T, ZEL_F),
                ('ARE — множественное число', SIN_T, SIN_F), [
        ('Пример',
         primer('The T-shirt IS blue.', 'Футболка синяя.', ZEL_T),
         primer('The jeans ARE black.', 'Джинсы чёрные.', SIN_T)),
        ('Слова-маркеры<br><span style="font-weight:400">(по ним узнаём форму)</span>',
         chipy(['T-shirt', 'cap', 'dress', 'skirt', 'coat'], ZEL_T, ZEL_C),
         chipy(['jeans', 'shoes', 'trainers', 'trousers'], SIN_T, SIN_C)),
    ])
    + podskazka(ZEL, ZEL_F, '💡', 'Почему так',
                'jeans · shoes · trainers · trousers — это множественное число, '
                'поэтому с ними всегда <b>ARE</b>.')
)
CARDS['b87e6408-3386-4949-95dc-cc18600a7ace'] = kartochka(
    '#1E6B3C', 'Одежда — Clothes', telo)

# ═══ 6 · Unit 2 ДЗ 3 блок 2 · Вопросы с to be ═══════════════════════════
telo = (
    vvod('В вопросе глагол AM / IS / ARE ставится В НАЧАЛО предложения. '
         'Порядок слов меняется!')
    + formula('AM / IS / ARE &nbsp;→&nbsp; в начало вопроса', ORA_T, '#FDF3D2')
    + sravnenie(('Утверждение', ZEL_T, ZEL_F), ('Вопрос', ORA_T, '#FDF3D2'), [
        ('I', '<i style="color:%s">I am cool.</i>' % RU,
         '<b style="color:%s">Am</b> I cool?' % ORA_T),
        ('You', '<i style="color:%s">You are sure.</i>' % RU,
         '<b style="color:%s">Are</b> you sure?' % ORA_T),
        ('He', '<i style="color:%s">He is cool.</i>' % RU,
         '<b style="color:%s">Is</b> he cool?' % ORA_T),
        ('They', '<i style="color:%s">They are OK.</i>' % RU,
         '<b style="color:%s">Are</b> they OK?' % ORA_T),
    ])
    + podskazka(ROZ, ROZ_F, '⚠️', 'Не забудь',
                'AM / IS / ARE переносим В НАЧАЛО вопроса!')
)
CARDS['e286f503-285a-4eed-ad94-cb6b0d28ae4e'] = kartochka(
    '#B85700', 'Вопросы с to be: Am / Is / Are?', telo)

# ═══ 7 · Unit 2 ДЗ 4 блок 2 · Personal Information ══════════════════════
telo = (
    polosa('#6E28DD', '❓ Вопросы о себе')
    + stroki_fraz([
        ("What's your name?", 'Как тебя зовут?'),
        ('How old are you?', 'Сколько тебе лет?'),
        ('Where are you from?', 'Откуда ты?'),
        ("What's your favourite music / sport / film?",
         'Какой твой любимый жанр / спорт / фильм?'),
        ("Who's your favourite singer / actor?", 'Кто твой любимый певец / актёр?'),
    ], '#6E28DD')
    + polosa(SER, '🗣️ Пример диалога')
    + tabl(['О чём', 'A спрашивает', 'B отвечает'],
           [['Имя', "What's your name?",
             "<b style=\"color:#5B2FBF\">My name's Lucas. That's L-U-C-A-S.</b>"],
            ['Возраст', 'How old are you?',
             "<b style=\"color:#5B2FBF\">I'm eleven years old.</b>"],
            ['Откуда', 'Where are you from?',
             "<b style=\"color:#5B2FBF\">I'm from Madrid, Spain.</b>"],
            ['Любимое', "What's your favourite music?",
             '<b style="color:#5B2FBF">Rock, I think!</b>']],
           shiriny=['18%', '38%', None])
)
CARDS['b0144221-ff03-4ef2-967f-25df5aab4cf6'] = kartochka(
    '#6E28DD', 'Как познакомиться — Personal Information', telo)

# ═══ 8 · Unit 3 ДЗ 2 блок 2 · There is / There are + предлоги ═══════════
telo = (
    vvod('Используй <b>there is</b> (есть один предмет) и <b>there are</b> '
         '(есть несколько), чтобы сказать, что что-то где-то есть (находится).')
    + sravnenie(("There is / There's", ORA_T, ORA_F), ('There are', SIN_T, SIN_F), [
        ('Когда говорим', 'есть один предмет', 'есть несколько'),
        ('Как строится',
         "<b style=\"color:%s\">There is (There's)</b> + singular" % ORA_T,
         '<b style="color:%s">There are</b> + plural' % SIN_T),
        ('Пример',
         primer("There's a phone on the sofa.", '— Есть телефон на диване.', ORA_T),
         primer('There are two books behind the sofa.',
                '— Есть две книги позади дивана.', SIN_T)),
    ])
    + podskazka(ROZ, ROZ_F, '⚠️', 'Ловушка',
                '<i>There are</i> не сокращается!')
    + polosa(SER, '📍 Предлоги места')
    + chipy(['on — на', 'under — под', 'behind — за/позади', 'in — в',
             'next to — рядом с', 'in front of — перед'], ORA_T, ORA_C)
    + polosa(SER, '📝 Ещё примеры')
    + stroki_fraz([
        ('✅ There are some sweets under the sofa.',
         '— Есть несколько конфет под диваном.'),
        ("✅ There's a lamp on the desk.", '— На столе есть лампа.'),
    ], ORA_T)
)
CARDS['ff2bbaf4-dce4-43b8-ac65-8b35bccee443'] = kartochka(
    '#E17B20', '📍 There is / There are + Предлоги места', telo)

# ═══ 9 · Unit 3 ДЗ 3 блок 2 · There isn't / aren't / вопросы ════════════
telo = (
    vvod('Чтобы сказать, что чего-то НЕТ — используй isn\'t или aren\'t. '
         'Чтобы спросить — поставь Is/Are перед there.')
    + sravnenie(('✖️ Отрицание — чего-то нет', ORA_T, ORA_F),
                ('❓ Вопрос — есть ли?', SIN_T, SIN_F), [
        ('Как строится',
         "<b style=\"color:%s\">There isn't</b> + singular<br>"
         "<b style=\"color:%s\">There aren't</b> + plural" % (ORA_T, ORA_T),
         '<b style="color:%s">Is there</b> + singular?<br>'
         '<b style="color:%s">Are there</b> + plural?' % (SIN_T, SIN_T)),
        ('Пример',
         primer("There isn't a cat in the bedroom.", '— В спальне нет кошки.', ORA_T),
         primer('Is there a fridge in the kitchen?',
                '— Есть ли холодильник на кухне?', SIN_T)),
    ])
    + polosa(SER, '🗣️ Краткие ответы')
    + chipy(['✅ Yes, there is.', '✅ Yes, there are.'], ZEL_T, ZEL_C)
    + chipy(["❌ No, there isn't.", "❌ No, there aren't."], ROZ_T, ROZ_C)
    + polosa(SER, '📝 Ещё примеры')
    + stroki_fraz([
        ("✅ There aren't any books on the desk.", '— На столе нет книг.'),
        ('✅ Are there any plants in the living room?',
         '— Есть ли растения в гостиной?'),
        ("✅ No, there aren't.", '— Нет, их нет.'),
    ], ORA_T)
)
CARDS['4cea7020-0459-44e0-9bbd-8ad3b4490f08'] = kartochka(
    '#E57822', "❓ There isn't / There aren't / Вопросы", telo)

# ═══ 10 · Unit 3 ДЗ 4 блок 2 · Принимаем гостя ══════════════════════════
telo = (
    vvod('Фразы урока. Послушай запись и повтори вслух.')
    + polosa('#D64C8D', '🚪 Встречаем и угощаем')
    + stroki_fraz([
        ('Hello! Please, come in.', 'Привет! Пожалуйста, входи!'),
        ('Thank you.', 'Спасибо.'),
        ('Would you like a sandwich?', 'Хочешь бутерброд?'),
        ('Yes, please.', 'Да, пожалуйста.'),
        ('No, thank you.', 'Нет, спасибо.'),
    ], ROZ_T)
    + polosa(SER, '🧭 Показываем, где что в доме')
    + stroki_fraz([
        ("Where's the bathroom, please?", 'Где ванная комната, пожалуйста?'),
        ("It's upstairs.", 'Это наверху.'),
        ("It's downstairs.", 'Это внизу.'),
        ("It's next to the living room.", 'Это рядом с гостиной.'),
        ('Let me show you.', 'Позволь, я покажу.'),
    ], ROZ_T)
)
CARDS['2456c81e-c053-448a-9531-fb8018e1df45'] = kartochka(
    '#D64C8D', '🚪 Принимаем гостя', telo)

# ═══ 11 · Unit 4 ДЗ 2 блок 7 · have got ═════════════════════════════════
telo = (
    vvod('Используй have got, чтобы сказать, что у тебя есть (или нет).')
    + sravnenie(('✅ Affirmative — есть', ZEL_T, ZEL_F),
                ('❌ Negative — нет', ROZ_T, ROZ_F), [
        ('Когда говорим', 'у кого-то что-то есть', 'у кого-то чего-то нет'),
        ('Как строится',
         'I / You / We / They <b style="color:%s">have got</b><br>'
         'He / She / It <b style="color:%s">has got</b>' % (ZEL_T, ZEL_T),
         "I / You / We / They <b style=\"color:%s\">haven't got</b><br>"
         "He / She / It <b style=\"color:%s\">hasn't got</b>" % (ROZ_T, ROZ_T)),
        ('Пример',
         primer("I've got long hair.", '— У меня длинные волосы.', ZEL_T),
         primer("She hasn't got big feet.", '— У неё нет больших ступней.', ROZ_T)),
    ])
    + polosa(SER, '🔎 Have или has — смотри, кто')
    + tabl(['Кто', 'Есть', 'Нет'],
           [['he / she / it', '<b style="color:%s">has got</b>' % ZEL_T,
             "<b style=\"color:%s\">hasn't got</b>" % ROZ_T],
            ['все остальные', '<b style="color:%s">have got</b>' % ZEL_T,
             "<b style=\"color:%s\">haven't got</b>" % ROZ_T]],
           shiriny=['30%', '32%', None])
    + podskazka(ROZ, ROZ_F, '⚠️', 'Важно',
                "'ve = have, 's = has. Краткая форма = то же значение: "
                "<b>I've got = I have got!</b>")
    + polosa(SER, '📝 Примеры')
    + stroki_fraz([
        ("✅ We've got a lot of time.", '— У нас много времени.'),
        ("✅ He hasn't got curly hair.", '— У него нет кудрявых волос.'),
        ("✅ They've got super eyes.", '— У них суперзрение.'),
        ("✅ It hasn't got battery power.", '— У него нет заряда батарейки.'),
    ], ORA_T)
)
CARDS['79c075ba-1dc3-4793-8fed-1231b76be711'] = kartochka(
    '#D9822B', 'have got — утвердительная и отрицательная форма', telo)

# ═══ 12 · Unit 4 ДЗ 3 блок 4 · have got, вопросы ════════════════════════
telo = (
    vvod('Чтобы задать вопрос — поставь Have / Has в начало.')
    + formula('Have / Has &nbsp;+&nbsp; кто &nbsp;+&nbsp; got …?', ORA_T, ORA_F)
    + tabl(['Кто', 'Вопрос', 'Краткий ответ'],
           [['I / you / we / they',
             '❓ <b style="color:%s">Have</b> I / you / we / they got …?' % ORA_T,
             '✅ Yes, I/you/we/they <b style="color:%s">have</b>.<br>'
             "❌ No, I/you/we/they <b style=\"color:%s\">haven't</b>." % (ZEL_T, ROZ_T)],
            ['he / she / it',
             '❓ <b style="color:%s">Has</b> he / she / it got …?' % ORA_T,
             '✅ Yes, he/she/it <b style="color:%s">has</b>.<br>'
             "❌ No, he/she/it <b style=\"color:%s\">hasn't</b>." % (ZEL_T, ROZ_T)]],
           shiriny=['24%', '38%', None])
    + podskazka(ROZ, ROZ_F, '⚠️', 'Ловушка',
                'В кратком ответе всегда полная форма: '
                "Yes, she HAS. / No, they HAVEN'T.")
    + polosa(SER, '📝 Примеры')
    + stroki_fraz([
        ('❓ Has she got blue eyes?', '✅ Yes, she has.'),
        ('❓ Have you got curly hair?', "✅ No, I haven't."),
        ('❓ Have they got super eyes?', '✅ Yes, they have.'),
        ('❓ Has he got spiky hair?', '✅ Yes, he has.'),
        ('❓ Has it got battery power?', "✅ No, it hasn't."),
        ('❓ Have we got time?', '✅ Yes, we have.'),
    ], ORA_T)
    + polosa(ORA, '🔑 Притяжательные местоимения')
    + chipy(['it → its (его / её)', 'we → our (наш / наша)',
             'you → your (ваш / ваша)', 'they → their (их)'], ORA_T, ORA_C)
)
CARDS['4aa29be2-6599-41e8-b7a9-7f01edb4ee7f'] = kartochka(
    '#E8732A', 'have got — вопросы и краткие ответы', telo)

# ═══ 13 · Unit 4 ДЗ 4 блок 2 · Sorry about that! ════════════════════════
telo = (
    vvod('Фразы урока: как извиниться и как ответить на извинение.')
    + polosa(ROZ, '🤭 A — Apologising <span style="font-weight:400">(Как извиняться)</span>')
    + stroki_fraz([
        ("I'm so sorry.", 'Мне очень жаль.'),
        ('Sorry about that!', 'Извини за это!'),
        ('Sorry, my mistake.', 'Извини, моя ошибка.'),
        ('Are you OK?', 'С тобой всё в порядке?'),
    ], ROZ_T)
    + polosa(FIO, '😊 B — Responding <span style="font-weight:400">(Как отвечать)</span>')
    + stroki_fraz([
        ("It's OK.", 'Всё хорошо.'),
        ("That's all right.", 'Всё в порядке.'),
        ('No problem.', 'Не проблема.'),
        ("I'm fine. Thanks!", 'Я в порядке. Спасибо!')
    ], FIO_T)
    + podskazka(ZEL, ZEL_F, '👉', 'Как это звучит в разговоре',
                '<b style="color:%s">A:</b> &quot;Sorry about that!&quot; &nbsp;'
                '<b style="color:%s">B:</b> &quot;No problem.&quot;<br>'
                '<b style="color:%s">A:</b> &quot;Are you OK?&quot; &nbsp;'
                "<b style=\"color:%s\">B:</b> &quot;I'm fine. Thanks!&quot;"
                % (ROZ_T, FIO_T, ROZ_T, FIO_T))
)
CARDS['2eec0fa5-cca4-4f2f-a715-817d478f8bf9'] = kartochka(
    '#D94A77', 'Sorry about that! — Как извиниться и ответить', telo)

# ═══ 14 · Unit 5 ДЗ 2 блок 2 · can / can't ══════════════════════════════
telo = (
    vvod('После CAN — всегда инфинитив (начальная форма глагола).')
    + sravnenie(('✅ CAN — умею / могу', ZEL_T, ZEL_F),
                ("❌ CAN'T — не умею / не могу", ROZ_T, ROZ_F), [
        ('Как строится',
         'Subject + <b style="color:%s">CAN</b> + infinitive' % ZEL_T,
         "Subject + <b style=\"color:%s\">CAN'T</b> + infinitive" % ROZ_T),
        ('Пример',
         primer('I can swim.', 'Я умею плавать.', ZEL_T),
         primer("I can't fly.", 'Я не умею летать.', ROZ_T)),
    ])
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'CAN не изменяется по лицам! I can · He can · She can · They can '
                '<span style="color:%s">(никакого -s!)</span>' % RU)
    + polosa(SER, '📝 Примеры')
    + stroki_fraz([
        ('✅ She can play the guitar.', 'Она умеет играть на гитаре.'),
        ('✅ He can fix things.', 'Он умеет чинить вещи.'),
        ("❌ We can't sing very well.", 'Мы не очень хорошо умеем петь.'),
    ], ORA_T)
)
CARDS['9f512ea9-8962-4afc-9950-a7dcdbe76e63'] = kartochka(
    '#E17B20', "Unit 5 can / can't", telo)

# ── сохранение и проверка ────────────────────────────────────────────────
out = pathlib.Path('/tmp/claude-0/-home-user-classroom/'
                   '28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/tabl')
ishodnik = json.loads((out / 'kusok1.json').read_text(encoding='utf-8'))
nado = [b['id'] for b in ishodnik]

bad = []
for bid in nado:
    if bid not in CARDS:
        bad.append('%s — нет в результате' % bid)
        continue
    h = CARDS[bid]
    for zapret in ('url(', '<style', 'class=', '<script'):
        if zapret in h:
            bad.append('%s — запрещённое %r' % (bid, zapret))
    if 'max-width:680px' not in h:
        bad.append('%s — нет max-width:680px' % bid)
    if len(h) >= 12000:
        bad.append('%s — длина %d' % (bid, len(h)))
for bid in CARDS:
    if bid not in nado:
        bad.append('%s — лишний id' % bid)

(out / 'gotovo_1.json').write_text(
    json.dumps(CARDS, ensure_ascii=False, indent=1), encoding='utf-8')

# превью для глаз
blok = {b['id']: b for b in ishodnik}
PREV = ('<!doctype html><meta charset="utf-8"><title>Таблички GG1 — кусок 1</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 18px">Go Getter 1 — таблички, '
        'новое оформление (14)</h1>')
for bid in nado:
    b = blok[bid]
    PREV += ('<h2 style="font-size:14px;color:#B4530F;margin:24px 0 8px">'
             'Unit %s · %s · блок %s</h2>%s' % (b['unit'], b['urok'], b['no'], CARDS[bid]))
PREV += '</body>'
(out / 'preview_1.html').write_text(PREV, encoding='utf-8')

print('табличек:', len(CARDS))
for bid in nado:
    print(' ', bid, len(CARDS[bid]))
print('ошибки:', bad if bad else 'нет')
