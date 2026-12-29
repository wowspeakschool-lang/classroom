# -*- coding: utf-8 -*-
"""Таблички-правила Super Minds 3 (решение Анны 29.12.2026: «Собирай таблички SM3»).

    cd /home/user/classroom && python3.13 builds/sm3/tablichki/tablichki.py

24 карточки: грамматика и речевые фразы домашек. Кирпичики — builds/tablichki/stil2.py.
Пишет tablichki.json и preview.html. В базу не заливаем без «да» Анны.
Готовые предложения из «Составь предложения» и ключи заданий сюда не переписываем —
слова те же, предложения другие (исключение — списки форм, решение 165 от 20.11.2026).
"""
import json, pathlib, re, sys
sys.path.insert(0, 'builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU, LINIYA, PODPIS_FON)

ZEL, ZEL_F, ZEL_T, ZEL_CH = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_CH = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
FIO, FIO_F, FIO_T, FIO_CH = '#6B4CC4', '#F5F2FD', '#4B2F96', '#E4DCFA'
ORA, ORA_F, ORA_T, ORA_CH = '#E8732A', '#FFF6EF', '#B4530F', '#FCE3D0'
ROZ, ROZ_F, ROZ_T = '#D94A77', '#FDF0F4', '#A32C55'
SER = '#4B5563'
MARK = 'Слова-маркеры<br><span style="font-weight:400">(по ним узнаём время)</span>'


def vved(t):
    return f'<p style="margin:0 0 10px">{t}</p>'


def formula(t, c, f):
    return (f'<div style="background:{f};border-radius:10px;padding:8px 10px;margin:0 0 10px;'
            f'text-align:center;font-weight:700;color:{c}">{t}</div>')


def oshibka(*stroki):
    return podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка', '<br>'.join(stroki))


def net_da(net, da):
    return f'<b>{net}</b> ✗ → <b>{da}</b> ✓'


def mal(t):
    return f'<span style="color:{RU};font-size:14px">{t}</span>'


def tabl(shapka, stroki, shiriny):
    """Таблица с подписанными колонками. stroki — списки готовых ячеек."""
    th = (f'text-align:left;padding:6px 10px;font-size:13px;color:{SER};'
          f'background:{PODPIS_FON};font-weight:700')
    td = f'padding:7px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
    o = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed"><tr>']
    o += [f'<th style="{th};width:{w}%">{s}</th>' for s, w in zip(shapka, shiriny)]
    o.append('</tr>')
    for r in stroki:
        o.append('<tr>' + ''.join(f'<td style="{td}">{x}</td>' for x in r) + '</tr>')
    return ''.join(o) + '</table>'


# (юнит, дз): (id урока, место = номер блока, что делаем, карточка)
C = {}


def karta(y, dz, lid, mesto, zamena, cvet, zag, telo):
    telo = re.sub(r'<b>-(\w+)</b>', r'<b style="white-space:nowrap">-\1</b>', telo)
    C[f'u{y}:hw{dz}'] = dict(y=y, dz=dz, lid=lid, mesto=mesto, zamena=zamena,
                             html=kartochka(cvet, f'Unit {y} · {zag}', telo))


# ═══ Юнит 0 ═══
karta(0, 2, '3f9547a7-bc82-4d30-a135-9c2c40378d5b', 3, False, ZEL, 'be good at — что получается хорошо',
 vved('Говорим, что у кого-то хорошо получается. После <b>at</b> глагол всегда с <b>-ing</b>.')
 + formula('am / is / are &nbsp;+&nbsp; good at &nbsp;+&nbsp; глагол с -ing', ZEL_T, ZEL_F)
 + polosa(ZEL, '👍 Получается хорошо')
 + stroki_fraz([('I’m good at singing.', 'Я хорошо пою.'),
                ('She’s good at cooking.', 'Она хорошо готовит.'),
                ('They’re good at playing tennis.', 'Они хорошо играют в теннис.')], ZEL_T)
 + polosa(ROZ, '👎 Получается не очень')
 + stroki_fraz([('I’m not good at drawing.', 'Я не очень хорошо рисую.'),
                ('He isn’t good at singing.', 'Он не очень хорошо поёт.')], ROZ_T)
 + polosa(SIN, '❓ Спрашиваем')
 + stroki_fraz([('Are you good at running? — Yes, I am.', 'Ты хорошо бегаешь? — Да.'),
                ('Is he good at cooking? — No, he isn’t.', 'Он хорошо готовит? — Нет.')], SIN_T)
 + podskazka(SIN, SIN_F, '✏️', 'Как пишем -ing',
   'Немая <b>e</b> на конце уходит: <b>make → making</b>.<br>'
   'У короткого глагола последняя буква иногда удваивается: <b>run → running</b>.')
 + oshibka(net_da('I’m good at sing', 'I’m good at singing')))

karta(0, 3, 'f2557569-b726-4b12-8c8b-919e41aca0dc', 3, False, FIO, '’s — чей? чья? чьё?',
 vved('Хвостик <b>’s</b> показывает, <b>чей</b> это человек или вещь. По-русски говорим '
      '«сестра Джима», а по-английски сначала <b>Джим</b>, потом <b>сестра</b>.')
 + formula('чей &nbsp;+&nbsp; ’s &nbsp;+&nbsp; кто или что', FIO_T, FIO_F)
 + stroki_fraz([('Jim’s sister', 'сестра Джима'),
                ('my dad’s brother', 'брат моего папы'),
                ('Emma’s bike', 'велосипед Эммы')], FIO_T)
 + polosa(FIO, 'Если людей двое или больше')
 + stroki_fraz([('Tom and Emma’s mum', 'мама Тома и Эммы — <b>’s</b> только после второго имени'),
                ('my grandparents’ house', 'дом бабушки и дедушки — слово во множественном числе уже '
                 'кончается на <b>-s</b>, ставим только апостроф')], FIO_T)
 + podskazka(SIN, SIN_F, '💡', 'Не перепутай',
   '<b>She’s my aunt.</b> — здесь <b>’s</b> — это <b>is</b>: «Она моя тётя».<br>'
   '<b>Emma’s aunt</b> — здесь <b>’s</b> отвечает на вопрос «чья?»: «тётя Эммы».')
 + oshibka(net_da('the sister Jim', 'Jim’s sister')))

# ═══ Юнит 1 ═══
karta(1, 2, '45b29ad3-a337-48ca-9013-7ba0f573fd8e', 3, False, ORA, 'love / like + глагол с -ing',
 vved('Говорим, что любим и не любим делать. Второй глагол — с <b>-ing</b>.')
 + formula('love / like / don’t like &nbsp;+&nbsp; глагол с -ing', ORA_T, ORA_F)
 + stroki_fraz([('I love playing the guitar.', 'Я обожаю играть на гитаре.'),
                ('I like cooking.', 'Мне нравится готовить.'),
                ('We don’t like getting up early.', 'Мы не любим рано вставать.'),
                ('She <u>likes</u> cooking.', 'Ей нравится готовить.'),
                ('He <u>doesn’t</u> like cooking.', 'Ему не нравится готовить.')], ORA_T)
 + polosa(ORA, '✏️ Как пишем -ing')
 + tabl(['Какой глагол', 'Что делаем', 'Пример'], [
     ['обычный', 'просто добавляем <b>-ing</b>', '<b>cook → cooking</b>'],
     ['на конце немая <b>e</b>', '<b>e</b> убираем', '<b>make → making</b>'],
     ['короткий, на конце одна гласная и одна согласная', 'последнюю букву удваиваем',
      '<b>get → getting</b>'],
     ['на конце <b>w</b> или <b>y</b>', 'ничего не удваиваем', '<b>draw → drawing<br>play → playing</b>']], (38, 34, 28))
 + oshibka(net_da('She like cooking', 'She likes cooking'),
           net_da('He don’t like cooking', 'He doesn’t like cooking')))

karta(1, 4, '96099f75-7636-4af6-bb8e-8b37177b65b9', 3, True, SIN, 'have to / has to — «должен»',
 vved('Говорим о правилах и обязанностях: что <b>нужно</b> делать. '
      'После <b>have to / has to</b> ставим глагол без <b>-s</b> и без <b>-ing</b>.')
 + sravnenie(('have to', SIN_T, SIN_F), ('has to', ORA_T, ORA_F), [
   ('С кем', '<b>I · you · we · they</b>', '<b>he · she · it</b>'),
   ('Как строится', '<b>have to</b> + глагол', '<b>has to</b> + глагол'),
   ('Пример', primer('We have to listen to the teacher.', 'Мы должны слушать учителя.', SIN_T),
              primer('She has to tidy her room.', 'Она должна убрать свою комнату.', ORA_T)),
   ('Ещё пример', primer('I have to feed the cat.', 'Мне нужно покормить кота.', SIN_T),
              primer('Dad has to go to work.', 'Папе нужно идти на работу.', ORA_T))])
 + polosa(SIN, '❓ Спрашиваем')
 + stroki_fraz([('What do you have to do at home?', 'Что ты должен делать дома?')], SIN_T)
 + oshibka(net_da('She have to tidy her room', 'She has to tidy her room'),
           net_da('Dad has to goes to work', 'Dad has to go to work')))

# ═══ Юнит 2 ═══
karta(2, 2, '83a319a2-c3a0-4211-a31f-17a4cae6d75f', 3, False, ZEL, 'there is / there are, some / any',
 vved('Рассказываем, какая еда <b>есть</b>, а какой <b>нет</b>. Сколько её точно — не говорим.')
 + sravnenie(('some', ZEL_T, ZEL_F), ('any', FIO_T, FIO_F), [
   ('Когда говорим', 'что-то <b>есть</b>', 'чего-то <b>нет</b> или спрашиваем, <b>есть ли</b> это'),
   ('Можно посчитать, их несколько → are',
    primer('There are some eggs.', 'Здесь есть яйца.', ZEL_T),
    primer('There aren’t any eggs.', 'Здесь нет яиц.', FIO_T) + '<br>'
    + primer('Are there any eggs?', 'Здесь есть яйца?', FIO_T)),
   ('Нельзя посчитать → is',
    primer('There is some rice.', 'Здесь есть рис.', ZEL_T),
    primer('There isn’t any rice.', 'Здесь нет риса.', FIO_T) + '<br>'
    + primer('Is there any rice?', 'Здесь есть рис?', FIO_T))])
 + polosa(SER, '🔎 Эти слова не считаем по штукам — с ними is')
 + chipy(['fruit', 'bread', 'cheese', 'chicken', 'salad', 'soup', 'jam', 'milk', 'water', 'juice', 'lemonade'], ZEL_T, ZEL_CH)
 + polosa(SIN, '💬 Короткие ответы')
 + stroki_fraz([('Yes, there is. / No, there isn’t.', 'если спросили <b>Is there…?</b>'),
                ('Yes, there are. / No, there aren’t.', 'если спросили <b>Are there…?</b>')], SIN_T)
 + podskazka(SIN, SIN_F, '💡', 'Ещё два случая',
   'Одна штука — <b>a</b> или <b>an</b>: There is <b>an</b> egg.<br>'
   'Просим или предлагаем — в вопросе <b>some</b>: Can I have <b>some</b> juice?')
 + oshibka(net_da('There is some eggs', 'There are some eggs'),
           net_da('There aren’t some eggs', 'There aren’t any eggs')))

karta(2, 3, 'a07ab338-96bc-4ede-979d-8757712d2ca1', 3, False, ORA, 'Предлагаем: Shall we…? How about…?',
 vved('Фразы, чтобы вместе решить, что приготовить или съесть.')
 + polosa(ORA, '🍽️ Предлагаем и просим')
 + stroki_fraz([('Shall we make a cake?', 'Может, испечём торт?'),
                ('How about a chocolate milkshake?', 'Как насчёт шоколадного коктейля?'),
                ('I’d like some soup.', 'Я бы хотел супа.')], ORA_T)
 + polosa(ZEL, '✅ Соглашаемся')
 + stroki_fraz([('Good idea!', 'Хорошая идея!'), ('Great idea!', 'Отличная идея!'),
                ('Yes, please!', 'Да, пожалуйста!')], ZEL_T)
 + polosa(ROZ, '❌ Отказываемся')
 + stroki_fraz([('Sorry, I don’t like bananas.', 'Извини, я не люблю бананы.'),
                ('Sorry, there aren’t any eggs.', 'Извини, яиц нет.')], ROZ_T)
 + podskazka(SIN, SIN_F, '💡', 'Как строится',
   '<b>Shall we</b> + <b>глагол</b>: Shall we <b>make</b> a cake?<br>'
   '<b>How about</b> + <b>еда или напиток</b>: How about <b>a cake</b>?')
 + oshibka(net_da('Shall we to make a cake?', 'Shall we make a cake?')))

karta(2, 7, 'efaf950f-437f-4ea4-a56c-4719ba1c829f', 3, False, FIO, 'Заказываем еду в кафе',
 vved('Фразы для разговора в кафе. Вежливо просим — <b>I’d like…</b> и <b>Can I have…?</b>')
 + polosa(SIN, '👩‍🍳 Говорит официант')
 + stroki_fraz([('Can I help you?', 'Чем вам помочь?'),
                ('Yes, of course.', 'Да, конечно.'),
                ('Sorry, we haven’t got any tomato soup.', 'Простите, томатного супа нет.')], SIN_T)
 + polosa(FIO, '🙋 Говорит гость')
 + stroki_fraz([('I’d like a cheese sandwich, please.', 'Я бы хотел бутерброд с сыром, пожалуйста.'),
                ('Have you got any lemonade?', 'У вас есть лимонад?'),
                ('Can I have some water, please?', 'Можно мне воды, пожалуйста?')], FIO_T)
 + podskazka(SIN, SIN_F, '💡', 'Не перепутай',
   '<b>I like soup.</b> — Я люблю суп.<br>'
   '<b>I’d like some soup, please.</b> — Я бы хотел супа. Так просим в кафе.'))

# ═══ Юнит 3 ═══
karta(3, 2, '5c042a0d-48c7-4e20-ab7a-a2c91fd67d50', 3, False, SIN, 'What time is it? — Который час?',
 vved('Смотри на <b>большую стрелку</b> — она показывает минуты.')
 + tabl(['Говорим', 'Когда', 'Пример'], [
     ['<b>o’clock</b>', '<b>10:00</b><br>' + mal('ровно, без минут'), primer('It’s ten o’clock.', 'Десять часов.', SIN_T)],
     ['<b>quarter past</b>', '<b>10:15</b><br>' + mal('15 минут после десяти'), primer('It’s quarter past ten.', 'Четверть одиннадцатого.', SIN_T)],
     ['<b>half past</b>', '<b>10:30</b><br>' + mal('полчаса после десяти'), primer('It’s half past ten.', 'Половина одиннадцатого.', SIN_T)],
     ['<b>quarter to</b>', '<b>10:45</b><br>' + mal('15 минут до одиннадцати'), primer('It’s quarter to eleven.', 'Без четверти одиннадцать.', SIN_T)]],
     (24, 34, 42))
 + podskazka(SIN, SIN_F, '💡', 'past или to?',
   'Большая стрелка идёт вниз — <b>past</b>, «после»: 10:20 — <b>twenty past ten</b>.<br>'
   'Большая стрелка идёт вверх — <b>to</b>, «до»: 10:50 — <b>ten to eleven</b>.')
 + polosa(SER, '🗓️ Во сколько? — at')
 + stroki_fraz([('I get up at quarter past seven.', 'Я встаю в четверть восьмого.')], SIN_T)
 + oshibka('10:30: ' + net_da('half past eleven', 'half past ten'),
           'По-русски говорим «половина <b>одиннадцатого</b>», а по-английски — '
           '«половина после <b>десяти</b>».'))

karta(3, 4, 'a5fac56a-36fc-40f8-a3d9-aead95864fa3', 4, True, ZEL, 'always, usually, sometimes, never — как часто?',
 vved('Эти слова говорят, <b>как часто</b> мы что-то делаем. Они стоят <b>перед глаголом</b>.')
 + formula('кто &nbsp;+&nbsp; как часто &nbsp;+&nbsp; глагол', ZEL_T, ZEL_F)
 + tabl(['Слово', 'Как часто', 'Пример'], [
     ['<b>always</b><br>' + mal('всегда'), '✔✔✔', primer('I always get up at six o’clock.', 'Я всегда встаю в шесть часов.', ZEL_T)],
     ['<b>usually</b><br>' + mal('обычно'), '✔✔', primer('She usually does her homework before dinner.', 'Она обычно делает уроки до ужина.', ZEL_T)],
     ['<b>sometimes</b><br>' + mal('иногда'), '✔', primer('He sometimes washes up after dinner.', 'Он иногда моет посуду после ужина.', ZEL_T)],
     ['<b>never</b><br>' + mal('никогда'), '✖', primer('We never do the shopping on Sundays.', 'Мы никогда не ходим за покупками по воскресеньям.', ZEL_T)]],
     (31, 19, 50))
 + podskazka(SIN, SIN_F, '💡', 'Запомни',
   'После <b>he / she / it</b> у глагола есть <b>-s</b> или <b>-es</b>: he cook<b>s</b>, he wash<b>es</b> up.<br>'
   'С <b>am / is / are</b> порядок другой: I <b>am always</b> happy.')
 + oshibka('<b>never</b> уже значит «не», второе «не» не нужно: '
           + net_da('We don’t never cook', 'We never cook')))

# ═══ Юнит 4 ═══
karta(4, 2, 'af162bdc-78bf-4b14-9ac2-4da788c25610', 3, False, FIO, 'Предлоги места — где это?',
 vved('Предлог показывает, <b>где</b> кто-то или что-то находится.')
 + tabl(['Предлог', 'Где это', 'Пример'], [
     [f'<b style="color:{FIO_T}">{a}</b>', b, primer(c, d, FIO_T)] for a, b, c, d in [
      ('in front of', 'перед', 'The car is in front of the house.', 'Машина перед домом.'),
      ('behind', 'позади, за', 'The garden is behind the house.', 'Сад за домом.'),
      ('between', 'между двумя', 'The bank is between the park and the café.', 'Банк между парком и кафе.'),
      ('opposite', 'напротив', 'The bank is opposite the museum.', 'Банк напротив музея.'),
      ('above', 'над', 'The clock is above the door.', 'Часы над дверью.'),
      ('below', 'ниже', 'The window is below the clock.', 'Окно ниже часов.'),
      ('under', 'прямо под', 'The ball is under the table.', 'Мяч под столом.')]], (24, 26, 50))
 + podskazka(SIN, SIN_F, '💡', 'in front of или opposite?',
   '<b>in front of</b> — прямо перед домом, на той же стороне улицы.<br>'
   '<b>opposite</b> — на другой стороне, лицом друг к другу.')
 + podskazka(ORA, ORA_F, '📌', 'Запомни про between',
   'Два разных места соединяем словом <b>and</b>: between the park <b>and</b> the café.<br>'
   'Два одинаковых предмета — просто <b>-s</b>: between the tree<b>s</b>, «между деревьями».'))

karta(4, 4, 'e8c2c4e1-4a33-450d-9753-48f1aa4f5b89', 3, True, ORA, 'Куда и зачем идём',
 vved('В предложении два кусочка: сначала <b>куда</b> идём, потом <b>зачем</b>.')
 + formula('am / is / are going to + место &nbsp;+&nbsp; to + глагол', ORA_T, ORA_F)
 + tabl(['Кто', 'Куда', 'Зачем'], [
     [f'<b>I’m</b><br>{mal("Я иду")}', f'<b style="color:{SIN_T}">going to the park</b><br>{mal("в парк,")}',
      f'<b style="color:{ORA_T}">to play football.</b><br>{mal("чтобы поиграть в футбол.")}'],
     [f'<b>She’s</b><br>{mal("Она идёт")}', f'<b style="color:{SIN_T}">going to the bank</b><br>{mal("в банк,")}',
      f'<b style="color:{ORA_T}">to get some money.</b><br>{mal("чтобы снять деньги.")}'],
     [f'<b>They’re</b><br>{mal("Они идут")}', f'<b style="color:{SIN_T}">going to the market</b><br>{mal("на рынок,")}',
      f'<b style="color:{ORA_T}">to buy some fruit.</b><br>{mal("чтобы купить фрукты.")}']], (24, 38, 38))
 + polosa(SIN, '❓ Спрашиваем')
 + stroki_fraz([('Where are you going?', 'Куда ты идёшь?'),
                ('Where is she going?', 'Куда она идёт?')], SIN_T)
 + oshibka('«Чтобы» — это просто <b>to</b>: '
           + net_da('I’m going to the park for play', 'I’m going to the park to play')))

karta(4, 6, '59c30c46-bde3-43bf-8d9e-3785ab597ea0', 3, False, SIN, 'Гуляем по городу — полезные фразы',
 vved('Фразы, чтобы найти дорогу и договориться, куда идти.')
 + polosa(SIN, '❓ Спрашиваем')
 + stroki_fraz([('Can you see the castle?', 'Ты видишь замок?'),
                ('Where is the bus stop?', 'Где автобусная остановка?'),
                ('Why are we going to the shop?', 'Зачем мы идём в магазин?')], SIN_T)
 + polosa(FIO, '📍 Отвечаем, где это и зачем')
 + stroki_fraz([('It’s near the bridge.', 'Он (замок) рядом с мостом.'),
                ('It’s opposite the school.', 'Она (остановка) напротив школы.'),
                ('To buy some water.', 'Чтобы купить воды.')], FIO_T)
 + polosa(ORA, '💬 Предлагаем')
 + stroki_fraz([('Let’s go to the café.', 'Давай пойдём в кафе.'),
                ('We can sit in the park.', 'Мы можем посидеть в парке.')], ORA_T)
 + oshibka(net_da('Let’s to go to the café', 'Let’s go to the café')))

# ═══ Юнит 5 ═══
karta(5, 2, '02366503-f12f-4c46-aa21-90368f92774d', 3, False, SIN, 'was / were — «был», «были»',
 vved('Это <b>am / is / are</b> в прошедшем времени: рассказываем, где кто <b>был</b> и как всё <b>было</b>.')
 + sravnenie(('was', SIN_T, SIN_F), ('were', ORA_T, ORA_F), [
   ('С кем', '<b>I · he · she · it</b>', '<b>you · we · they</b>'),
   ('Было', primer('I was at the beach.', 'Я был на пляже.', SIN_T),
            primer('We were at home.', 'Мы были дома.', ORA_T)),
   ('Не было', primer('It wasn’t cold.', 'Было не холодно.', SIN_T)
             + '<br>' + mal('wasn’t = was not'),
               primer('They weren’t at school.', 'Их не было в школе.', ORA_T)
             + '<br>' + mal('weren’t = were not')),
   ('Там был, там были', primer('There was a shark.', 'Там была акула.', SIN_T),
               primer('There were two turtles.', 'Там было две черепахи.', ORA_T))])
 + polosa(SER, '🔎 Слова-маркеры — по ним узнаём прошедшее время')
 + chipy(['yesterday', 'last week', 'last weekend', 'two days ago', 'last Sunday'], SIN_T, SIN_CH)
 + podskazka(SIN, SIN_F, '💡', 'There was или there were?',
   '<b>There was</b> — один или нельзя посчитать: There was some juice.<br>'
   '<b>There were</b> — несколько: There were two turtles.')
 + oshibka(net_da('We was at home', 'We were at home')))

karta(5, 4, 'e23ad13f-696c-4d13-9c80-d977da80bed1', 3, False, FIO, 'Was…? / Were…? — вопросы',
 vved('Чтобы спросить, ставим <b>was</b> или <b>were</b> в начало — перед тем, о ком или о чём спрашиваем.')
 + formula('Was / Were &nbsp;+&nbsp; кто или что &nbsp;+&nbsp; остальное?', FIO_T, FIO_F)
 + tabl(['Вопрос', 'Да', 'Нет'], [
     [primer('Was she at the party?', 'Она была на празднике?', FIO_T), '<b>Yes, she was.</b>', '<b>No, she wasn’t.</b>'],
     [primer('Were they at home?', 'Они были дома?', FIO_T), '<b>Yes, they were.</b>', '<b>No, they weren’t.</b>'],
     [primer('Was there a boat?', 'Там была лодка?', FIO_T), '<b>Yes, there was.</b>', '<b>No, there wasn’t.</b>']],
     (46, 26, 28))
 + polosa(ORA, 'Где? — Where впереди')
 + stroki_fraz([('Where was your brother?', 'Где был твой брат?'),
                ('Where were they on Monday?', 'Где они были в понедельник?')], ORA_T)
 + podskazka(SIN, SIN_F, '💡', 'Кто в ответе?',
   'Спросили про тебя — отвечаем <b>I</b>: <b>Were you</b> at home? — Yes, <b>I was</b>. / No, <b>I wasn’t</b>.<br>'
   'Спросили про вещь — отвечаем <b>it</b>: Was <b>the cake</b> good? — Yes, <b>it was</b>.')
 + oshibka('В коротком ответе сначала <b>кто</b>, потом <b>was / were</b>: '
           + net_da('Yes, were they', 'Yes, they were')))

# ═══ Юнит 6 ═══
karta(6, 2, 'cf4b0d3f-5a4c-4f62-af3a-85dbda0ef4dd', 3, False, ORA, 'Сравниваем: bigger, more beautiful',
 vved('Сравниваем <b>двоих</b> или <b>две вещи</b>: кто больше, что интереснее. Слово «чем» — это <b>than</b>.')
 + tabl(['Какое слово', 'Что делаем', 'Пример'], [
     ['короткое — один слог', 'добавляем <b>-er</b>', '<b>cold → colder</b><br>' + mal('холодный → холоднее')],
     ['один слог, на конце одна гласная и одна согласная', 'удваиваем последнюю букву и добавляем <b>-er</b>',
      '<b>hot → hotter</b><br>' + mal('горячий → горячее')],
     ['на конце <b>-y</b>', '<b>y</b> меняем на <b>i</b> и добавляем <b>-er</b>', '<b>ugly → uglier</b><br>' + mal('некрасивый → некрасивее')],
     ['длинное — два слога и больше', 'ставим <b>more</b> перед словом', '<b>difficult → more difficult</b><br>' + mal('трудный → труднее')],
     ['особенное', 'запоминаем', '<b>good → better</b><br>' + mal('хороший → лучше')]], (34, 32, 34))
 + polosa(ORA, 'В предложении')
 + stroki_fraz([('A lamp is cheaper <u>than</u> a computer.', 'Лампа дешевле, чем компьютер.'),
                ('Golf is more difficult <u>than</u> football.', 'Гольф труднее, чем футбол.')], ORA_T)
 + oshibka('<b>more</b> и <b>-er</b> вместе не ставим: ' + net_da('more cheaper', 'cheaper')))

karta(6, 4, 'db5e4388-0c3e-460d-a7f4-8f6a9c7cac30', 3, False, FIO, 'Самый-самый: the biggest, the most beautiful',
 vved('Выбираем <b>одного из всех</b>: самый высокий, самый трудный. Перед таким словом ставим <b>the</b>.')
 + tabl(['Какое слово', 'Что делаем', 'Пример'], [
     ['короткое — один слог', '<b>the</b> + слово + <b>-est</b>', '<b>tall → the tallest</b><br>' + mal('самый высокий')],
     ['один слог, на конце одна гласная и одна согласная', 'удваиваем последнюю букву и добавляем <b>-est</b>',
      '<b>hot → the hottest</b><br>' + mal('самый жаркий')],
     ['на конце <b>-y</b>', '<b>y</b> меняем на <b>i</b> и добавляем <b>-est</b>', '<b>easy → the easiest</b><br>' + mal('самый лёгкий')],
     ['длинное — два слога и больше', 'ставим <b>the most</b> перед словом', '<b>difficult → the most difficult</b><br>' + mal('самый трудный')],
     ['особенное', 'запоминаем', '<b>good → the best</b><br>' + mal('самый хороший') + '<br><b>quiet → the quietest</b><br>' + mal('самый тихий')]], (34, 32, 34))
 + polosa(FIO, 'В предложении')
 + stroki_fraz([('Tom is the tallest boy in the class.', 'Том — самый высокий мальчик в классе.'),
                ('This is the most difficult game in the world!', 'Это самая трудная игра в мире!')], FIO_T)
 + podskazka(SIN, SIN_F, '💡', 'Два или все?',
   '<b>taller than</b> — выше, чем кто-то один.<br><b>the tallest</b> — выше всех.')
 + oshibka('Не теряй <b>the</b>: ' + net_da('He is tallest boy', 'He is the tallest boy')))

karta(6, 8, '118fc01c-b291-4e9f-a0db-1c3771a1f2cb', 3, False, SIN, 'В магазине — полезные фразы',
 vved('Фразы, чтобы спросить про вещь, узнать цену и купить.')
 + polosa(SIN, '🛍️ Говорит покупатель')
 + stroki_fraz([('Have you got any games consoles?', 'У вас есть игровые приставки?'),
                ('How much is this one?', 'Сколько стоит эта?'),
                ('Can I buy the red one, please?', 'Можно купить красную, пожалуйста?')], SIN_T)
 + polosa(ZEL, '🧑‍💼 Говорит продавец')
 + stroki_fraz([('Can I help you?', 'Чем вам помочь?'),
                ('It’s twenty pounds.', 'Она стоит двадцать фунтов.'),
                ('The black one is cheaper.', 'Чёрная дешевле.')], ZEL_T)
 + podskazka(FIO, FIO_F, '💡', 'Что такое one',
   'Здесь <b>one</b> — не «один». Оно стоит вместо названия вещи, чтобы его не повторять: '
   'the red console → <b>the red one</b>.')
 + oshibka(net_da('How much is the torches?', 'How much are the torches?'),
           'Одна вещь — <b>is</b>, несколько — <b>are</b>.'))

# ═══ Юнит 7 ═══
karta(7, 2, '6f6da370-fbb1-4f61-a443-8775fcdcda92', 3, False, ZEL, 'Past Simple (прошедшее время) — глаголы с -ed',
 vved('Рассказываем, что <b>уже случилось</b>: вчера, в воскресенье, на прошлой неделе.')
 + formula('глагол + -ed — одинаково для всех: I walked, she walked, they walked', ZEL_T, ZEL_F)
 + tabl(['Какой глагол', 'Что делаем', 'Пример'], [
     ['обычный', 'добавляем <b>-ed</b>', '<b>walk → walked</b><br>' + mal('идти → шёл')],
     ['на конце <b>e</b>', 'добавляем только <b>-d</b>', '<b>like → liked</b><br>' + mal('нравиться → понравилось')],
     ['на конце согласная и <b>y</b>', '<b>y</b> меняем на <b>i</b> и добавляем <b>-ed</b>', '<b>dry → dried</b><br>' + mal('вытирать → вытер')],
     ], (30, 38, 32))
 + polosa(ZEL, 'В предложении')
 + stroki_fraz([('Yesterday I helped my dad.', 'Вчера я помогал папе.'),
                ('She cooked soup last Sunday.', 'В прошлое воскресенье она варила суп.')], ZEL_T)
 + polosa(SER, '🔎 Слова-маркеры — по ним узнаём прошедшее время')
 + chipy(['yesterday', 'last Sunday', 'last week', 'three days ago'], ZEL_T, ZEL_CH)
 + podskazka(SIN, SIN_F, '💡', 'Был, были',
   'У <b>am / is / are</b> свои формы, без <b>-ed</b>: <b>was</b> и <b>were</b>.')
 + oshibka(net_da('Yesterday I help my dad', 'Yesterday I helped my dad')))

NEPR = [('wake up', 'woke up', 'просыпаться', 'I woke up at seven.', 'Я проснулся в семь.'),
        ('eat', 'ate', 'есть', 'We ate pizza.', 'Мы ели пиццу.'),
        ('drink', 'drank', 'пить', 'She drank some water.', 'Она выпила воды.'),
        ('have', 'had', 'иметь', 'He had a cough.', 'У него был кашель.'),
        ('go', 'went', 'идти, ехать', 'They went home.', 'Они пошли домой.'),
        ('come', 'came', 'приходить', 'My aunt came on Sunday.', 'Тётя пришла в воскресенье.'),
        ('give', 'gave', 'давать', 'Mum gave me an apple.', 'Мама дала мне яблоко.'),
        ('say', 'said', 'говорить', 'He said, ‘Hello!’', 'Он сказал: «Привет!»'),
        ('feel', 'felt', 'чувствовать', 'I felt happy.', 'Я чувствовал себя счастливым.')]
karta(7, 4, '0b497a79-7046-40cc-a8fb-6a4773c6b583', 3, False, ORA, 'Неправильные глаголы',
 vved('Эти глаголы в прошедшем времени <b>не берут -ed</b>, а меняются по-своему. '
      'Их нужно запомнить. Форма одна для всех: <b>I went, he went, they went</b>.')
 + tabl(['Сейчас', 'В прошлом', 'Пример'], [
     [f'<b>{a}</b><br>{mal(ru)}', f'<b style="color:{ORA_T}">{b}</b>', primer(e, r, ORA_T)]
     for a, b, ru, e, r in NEPR], (34, 21, 45))
 + oshibka(net_da('goed', 'went'), net_da('eated', 'ate')))

karta(7, 7, 'e4fa5dda-573b-4f3a-8303-265af748c7fa', 6, False, ROZ, 'У врача — полезные фразы',
 vved('Фразы, чтобы рассказать, что болит, и дать совет.')
 + polosa(ROZ, '🤒 Рассказываем, что болит')
 + stroki_fraz([('I’ve got a toothache.', 'У меня болит зуб.'),
                ('She’s got a cough.', 'У неё кашель.'),
                ('My leg hurts.', 'У меня болит нога.')], ROZ_T)
 + polosa(SIN, '❓ Спрашиваем')
 + stroki_fraz([('What’s the matter?', 'Что случилось?'),
                ('Have you got a cold?', 'У тебя простуда?'),
                ('Can I go to school?', 'Можно мне идти в школу?')], SIN_T)
 + polosa(ZEL, '💊 Советуем')
 + stroki_fraz([('You have to stay in bed.', 'Тебе нужно лежать в постели.'),
                ('You can’t eat ice cream.', 'Тебе нельзя мороженое.'),
                ('Don’t worry.', 'Не волнуйся.')], ZEL_T)
 + oshibka('С <b>he / she</b> говорим <b>has got</b>, коротко — <b>’s got</b>.', net_da('She’ve got a cough', 'She’s got a cough')))

# ═══ Юнит 8 ═══
karta(8, 2, 'e8e20c31-571c-4394-a478-9e7ea781a8a7', 3, False, ROZ, 'didn’t — чего не делали',
 vved('Говорим, чего <b>не случилось</b> в прошлом. <b>didn’t</b> уже показывает прошлое, '
      'поэтому глагол стоит в <b>начальной форме</b> — как в словаре: go, eat, drink.')
 + formula('кто &nbsp;+&nbsp; didn’t &nbsp;+&nbsp; глагол в начальной форме', ROZ_T, ROZ_F)
 + sravnenie(('Сделали', ZEL_T, ZEL_F), ('Не сделали', ROZ_T, ROZ_F), [
   ('watch<br><span style="font-weight:400">с -ed</span>', primer('I watched TV.', 'Я смотрел телевизор.', ZEL_T),
           primer('I didn’t watch TV.', 'Я не смотрел телевизор.', ROZ_T)),
   ('drink<br><span style="font-weight:400">непра&shy;вильный</span>', primer('She drank tea.', 'Она пила чай.', ZEL_T),
           primer('She didn’t drink tea.', 'Она не пила чай.', ROZ_T)),
   ('come<br><span style="font-weight:400">непра&shy;вильный</span>', primer('They came home.', 'Они пришли домой.', ZEL_T),
           primer('They didn’t come home.', 'Они не пришли домой.', ROZ_T))])
 + podskazka(SIN, SIN_F, '💡', 'didn’t = did not',
   'Одинаково для всех: I <b>didn’t</b>, he <b>didn’t</b>, we <b>didn’t</b>. '
   'А с <b>was / were</b> — по-своему: <b>wasn’t, weren’t</b>.')
 + oshibka(net_da('She didn’t drank tea', 'She didn’t drink tea')))

karta(8, 4, 'ad99b5ba-59c9-4790-ab69-50646e202bb0', 3, False, SIN, 'Did you…? — спрашиваем о прошлом',
 vved('Ставим <b>Did</b> в начало. Прошлое показывает <b>did</b>, поэтому глагол — '
      'в <b>начальной форме</b>, как в словаре: go, eat, drink.')
 + formula('Did &nbsp;+&nbsp; кто &nbsp;+&nbsp; глагол в начальной форме?', SIN_T, SIN_F)
 + tabl(['Вопрос', 'Да', 'Нет'], [
     [primer('Did you swim in the lake?', 'Ты плавал в озере?', SIN_T), '<b>Yes, I did.</b>', '<b>No, I didn’t.</b>'],
     [primer('Did she take photos?', 'Она фотографировала?', SIN_T), '<b>Yes, she did.</b>', '<b>No, she didn’t.</b>']],
     (48, 24, 28))
 + polosa(FIO, 'Хотим узнать больше — вопросительное слово впереди')
 + tabl(['Слово', 'Пример'], [
     [f'<b style="color:{FIO_T}">{a}</b><br>{mal(b)}', primer(c, d, FIO_T)] for a, b, c, d in [
      ('Where', 'где, куда', 'Where did she go?', 'Куда она ездила?'),
      ('When', 'когда', 'When did they come home?', 'Когда они пришли домой?'),
      ('What', 'что', 'What did you eat?', 'Что ты ел?'),
      ('Who', 'кто, кого', 'Who did you see?', 'Кого ты видел?'),
      ('Who … with', 'с кем', 'Who did you play with?', 'С кем ты играл?'),
      ('How long', 'как долго', 'How long did he stay there?', 'Как долго он там был?')]], (30, 70))
 + oshibka(net_da('Did you swam?', 'Did you swim?'),
           net_da('Where she went?', 'Where did she go?')))

# ═══ Юнит 9 ═══
karta(9, 2, 'ad9697f1-a008-4c60-82c7-cf313a9173f8', 3, False, ZEL, 'be going to — планы и погода',
 vved('Говорим, что <b>собираемся</b> сделать и какая <b>будет погода</b>.')
 + formula('am / is / are &nbsp;+&nbsp; going to &nbsp;+&nbsp; глагол', ZEL_T, ZEL_F)
 + sravnenie(('Да', ZEL_T, ZEL_F), ('Нет', ROZ_T, ROZ_F), [
   ('I', primer('I’m going to draw.', 'Я собираюсь рисовать.', ZEL_T),
         primer('I’m not going to draw.', 'Я не собираюсь рисовать.', ROZ_T)),
   ('he · she · it', primer('She’s going to cook.', 'Она собирается готовить.', ZEL_T),
         primer('She isn’t going to cook.', 'Она не собирается готовить.', ROZ_T)),
   ('you · we · they', primer('We’re going to dance.', 'Мы собираемся танцевать.', ZEL_T),
         primer('We aren’t going to dance.', 'Мы не собираемся танцевать.', ROZ_T)),
   ('Погода', primer('It’s going to <u>be</u> windy.', 'Будет ветрено.', ZEL_T),
         primer('It isn’t going to <u>be</u> windy.', 'Ветра не будет.', ROZ_T))])
 + polosa(SER, '🔎 Слова-маркеры — по ним узнаём будущее')
 + chipy(['tomorrow', 'next week', 'next weekend', 'next Sunday', 'next summer'], ZEL_T, ZEL_CH)
 + podskazka(SIN, SIN_F, '💡', 'Не перепутай',
   'I’m going to <b>the park</b>. — Я <b>иду</b> в парк: дальше место.<br>'
   'I’m going to <b>play</b>. — Я <b>собираюсь</b> играть: дальше глагол.')
 + oshibka(net_da('I going to draw', 'I’m going to draw'),
           net_da('I’m going to drawing', 'I’m going to draw')))

karta(9, 4, '494aec74-0f67-462e-a106-00b0c000ad99', 3, False, FIO, 'Are you going to…? — спрашиваем о планах',
 vved('Чтобы спросить о планах, ставим <b>am / is / are</b> в начало вопроса.')
 + formula('Am / Is / Are &nbsp;+&nbsp; кто &nbsp;+&nbsp; going to &nbsp;+&nbsp; глагол?', FIO_T, FIO_F)
 + tabl(['Вопрос', 'Да', 'Нет'], [
     [primer('Are you going to play tennis?', 'Ты собираешься играть в теннис?', FIO_T), '<b>Yes, I am.</b>', '<b>No, I’m not.</b>'],
     [primer('Is he going to cook?', 'Он собирается готовить?', FIO_T), '<b>Yes, he is.</b>', '<b>No, he isn’t.</b>'],
     [primer('Are they going to dance?', 'Они собираются танцевать?', FIO_T), '<b>Yes, they are.</b>', '<b>No, they aren’t.</b>']],
     (46, 26, 28))
 + polosa(ORA, 'Хотим узнать больше — вопросительное слово впереди')
 + stroki_fraz([('What are you going to do?', 'Что ты собираешься делать?'),
                ('Where is she going to stay?', 'Где она собирается остановиться?')], ORA_T)
 + oshibka('В ответе «да» слова <b>am / is / are</b> не сокращаем:', net_da('Yes, I’m', 'Yes, I am'),
           net_da('Do you going to cook?', 'Are you going to cook?')))

# ───────── проверка и превью ─────────
TEGI = set('p div span br b strong i em u s table tr td th'.split())


def proverit(k, h):
    o = []
    if 'url(' in h: o.append('url(')
    o += ['тег ' + t for t in set(re.findall(r'</?([a-zA-Z0-9]+)', h)) if t.lower() not in TEGI]
    for t in TEGI - {'br'}:
        if len(re.findall(rf'<{t}[ >]', h)) != h.count(f'</{t}>'): o.append('не закрыт ' + t)
    if 'max-width:680px' not in h or 'font-size:15px' not in h: o.append('размеры')
    if re.search(r"[A-Za-z]'[a-z]", h): o.append("прямой апостроф")
    return [k + ': ' + x for x in o]


if __name__ == '__main__':
    osh = [x for k, v in C.items() for x in proverit(k, v['html'])]
    print(len(C), 'карточек;', osh or 'вёрстка чистая')
    P = pathlib.Path('builds/sm3/tablichki')
    (P / 'tablichki.json').write_text(json.dumps(C, ensure_ascii=False, indent=1), encoding='utf-8')
    H = ''.join(
        f'<div class="k" id="{k.replace(":", "_")}"><p style="margin:26px 0 8px;font-size:14px;color:#6B6B6B">'
        f'Юнит {v["y"]} · ДЗ {v["dz"]} — блок {v["mesto"]}'
        + (', вместо прежнего правила' if v['zamena'] else '') + f'</p>{v["html"]}</div>' for k, v in C.items())
    (P / 'preview.html').write_text(
        '<!doctype html><html lang="ru"><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1"><title>Таблички SM3</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#FAF8F5;margin:0;'
        'padding:24px 16px;color:#2B2B2B"><div style="max-width:680px;margin:0 auto">'
        '<h1 style="font-size:20px;margin:0">Таблички-правила, Super Minds 3</h1>'
        f'<p style="font-size:14px;color:#6B6B6B">{len(C)} карточки. В уроки пока не поставлены.</p>'
        + H + '</div></body></html>', encoding='utf-8')
