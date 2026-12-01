# -*- coding: utf-8 -*-
"""Кусок 4: 11 табличек Go Getter 2 в новом оформлении (решение Анны 01.12.2026).

Содержание не меняется — те же английские фразы, переводы, правила и примеры.
Меняется каркас: подпись у каждой строки, слова-маркеры плашками, пример
отдельной строкой, формула плашкой по центру, подзаголовки цветной полосой,
ловушка — врезкой.
"""
import json
import pathlib
import sys

sys.path.insert(0, '/home/user/classroom/builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU, LINIYA, PODPIS_FON)

ZEL, ZEL_F, ZEL_T, ZEL_C = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_C = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
ORA, ORA_F, ORA_T, ORA_C = '#E8732A', '#FFF6EF', '#B4530F', '#FBE3D1'
FIO, FIO_F, FIO_T, FIO_C = '#6B4CC4', '#F5F2FF', '#5B2FBF', '#E7DFFF'
ROZ, ROZ_F = '#D94A77', '#FDF0F4'
SER = '#4B5563'
BEL = '#FBFAF8'

TD = f'padding:8px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
TD_P = (f'{TD};background:{PODPIS_FON};color:{SER};font-size:13px;font-weight:700')
TH = (f'text-align:left;padding:7px 10px;font-size:14px;font-weight:700;'
      f'border-bottom:2px solid {LINIYA}')


def pary_podpis(stroki, fon='#fff'):
    """[(подпись, содержимое)] — узкая серая колонка подписи слева, как в sravnenie."""
    out = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed">']
    for podpis, telo in stroki:
        out.append(f'<tr><td style="{TD_P};width:21%">{podpis}</td>'
                   f'<td style="{TD};background:{fon}">{telo}</td></tr>')
    out.append('</table>')
    return ''.join(out)


def tabl3(zagolovki, stroki, fony=('#fff', '#fff', '#fff'), cveta=(SER, SER)):
    """Таблица с тремя колонками: первая — серая колонка подписей."""
    z1, z2, z3 = zagolovki
    f1, f2, f3 = fony
    c2, c3 = cveta
    out = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed">',
           f'<tr><th style="{TH};width:21%;background:{PODPIS_FON};color:{SER};'
           f'font-size:13px">{z1}</th>'
           f'<th style="{TH};background:{f2};color:{c2}">{z2}</th>'
           f'<th style="{TH};background:{f3};color:{c3}">{z3}</th></tr>']
    for a, b, c in stroki:
        out.append(f'<tr><td style="{TD_P}">{a}</td>'
                   f'<td style="{TD};background:{f2}">{b}</td>'
                   f'<td style="{TD};background:{f3}">{c}</td></tr>')
    out.append('</table>')
    return ''.join(out)


def formula(tekst, cvet, fon):
    return (f'<div style="background:{fon};border-radius:10px;padding:9px 10px;'
            f'margin:0 0 10px;text-align:center;font-weight:700;color:{cvet};'
            f'font-size:16px">{tekst}</div>')


def vvod(tekst):
    return f'<p style="margin:0 0 10px">{tekst}</p>'


KARTOCHKI = {}

# ── U5 ДЗ 5 · Как спросить и объяснить дорогу ────────────────────────────
telo = (
    '<p style="margin:0 0 2px">Фразы урока. Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '❓ Спрашиваем дорогу')
    + stroki_fraz([
        ("Excuse me. Where's <i>North Street</i>?", 'Извините, где Норт-стрит?'),
        ("I'm looking for <i>a library</i>.", 'Я ищу библиотеку.'),
        ('How can I get to <i>the Science Museum</i>?', 'Как добраться до музея науки?'),
        ('Is it far?', 'Это далеко?'),
    ], ORA_T)
    + polosa(SER, '➡️ Объясняем дорогу')
    + stroki_fraz([
        ("It's in / on <i>Green Street</i>.", 'Это на Грин-стрит.'),
        ('Go straight on.', 'Иди прямо.'),
        ('Go past <i>the cinema</i>.', 'Пройди мимо кинотеатра.'),
        ('Turn left. / Turn right.', 'Поверни налево. / направо.'),
        ("It's on the left. / It's on the right.", 'Это слева. / справа.'),
    ], ORA_T)
    + polosa(SER, '🔎 Слова-маркеры направления')
    + chipy(['straight on', 'past', 'left', 'right', 'far'], ORA_T, ORA_C)
    + podskazka(ORA, ORA_F, '💡', 'Что подставляешь своё',
                'Курсивом — слово, которое меняешь: вместо <i>North Street</i> или '
                '<i>a library</i> подставь любое место из урока.')
)
KARTOCHKI['be527dc6-cc70-494c-b523-6c28a8204d1b'] = kartochka(
    ORA, 'Unit 5 · Как спросить и объяснить дорогу', telo)

# ── U6 ДЗ 2 · Past Simple — правильные глаголы ───────────────────────────
telo = (
    vvod('<b>Давай вспомним правило с урока.</b> Чтобы рассказать о том, что уже '
         'случилось, к глаголу добавляют <b>-ed</b>. Форма одна для всех.')
    + formula('глагол &nbsp;+&nbsp; -ed', SIN_T, SIN_F)
    + pary_podpis([
        ('Кто', 'I / You / He / She / We / They — <b>форма одна для всех</b>'),
        ('Глагол', f'<b style="color:{SIN_T}">played</b>'),
        ('Пример', primer('I played football.', 'Я играл в футбол.', SIN_T)),
    ])
    + polosa(SIN, '✍️ Как добавляется -ed')
    + pary_podpis([
        ('обычно',
         f'<b style="color:{SIN_T}">cook → cook<u>ed</u></b><br>'
         f'<span style="color:{RU};font-size:14px">просто -ed</span>'),
        ('если слово кончается на -e',
         f'<b style="color:{SIN_T}">arriv<u>e</u> → arriv<u>ed</u></b><br>'
         f'<span style="color:{RU};font-size:14px">добавляем только -d</span>'),
        ('после согласной y',
         f'<b style="color:{SIN_T}">tid<u>y</u> → tid<u>ied</u></b><br>'
         f'<span style="color:{RU};font-size:14px">y → ied</span>'),
        ('короткое слово',
         f'<b style="color:{SIN_T}">sto<u>p</u> → sto<u>pped</u></b><br>'
         f'<span style="color:{RU};font-size:14px">согласная удваивается</span>'),
    ])
)
KARTOCHKI['ff949ac6-2fb6-4d35-9c2e-0701f7011b89'] = kartochka(
    SIN, 'Unit 6 · Past Simple — правильные глаголы', telo)

# ── U6 ДЗ 3 · Слова-подсказки прошедшего времени ─────────────────────────
telo = (
    vvod('<b>Давай вспомним правило с урока.</b> Эти слова сразу говорят: действие '
         'уже закончилось.')
    + polosa(ZEL, '🔎 Слова-маркеры — по ним узнаём прошедшее время')
    + pary_podpis([
        ('ago<br><span style="font-weight:400">«назад»</span>',
         chipy(['two days ago', 'an hour ago', 'a week ago', 'a month ago',
                'ten minutes ago'], ZEL_T, ZEL_C)),
        ('last<br><span style="font-weight:400">«прошлый»</span>',
         chipy(['last night', 'last week', 'last Monday'], ZEL_T, ZEL_C)),
        ('когда именно',
         chipy(['yesterday', 'in 2014'], ZEL_T, ZEL_C)),
    ])
    + polosa(SER, '📝 Пример')
    + pary_podpis([
        ('Пример', primer('Her babysitter was ill two days <u>ago</u>.',
                          'Её няня болела два дня назад.', ZEL_T)),
    ])
    + podskazka(ZEL, ZEL_F, '✅', 'Где стоит ago',
                '<b>ago</b> ставится <u>после</u> промежутка времени: '
                '<i>a week ago</i>, а не <i>ago a week</i>.')
)
KARTOCHKI['d30ebbf8-15af-4cd2-a3e8-06389f861882'] = kartochka(
    ZEL, 'Unit 6 · Слова-подсказки прошедшего времени', telo)

# ── U6 ДЗ 4 · Неправильные глаголы ───────────────────────────────────────
GLAGOLY = [('приходить', 'come', 'came'), ('пить', 'drink', 'drank'),
           ('есть', 'eat', 'ate'), ('чувствовать', 'feel', 'felt'),
           ('идти, ехать', 'go', 'went'), ('иметь', 'have', 'had'),
           ('делать', 'make', 'made'), ('встречать', 'meet', 'met'),
           ('брать', 'take', 'took')]
telo = (
    vvod('<b>Давай вспомним правило с урока.</b> У этих глаголов в прошедшем '
         'времени <b>нет -ed</b> — форму надо запомнить.')
    + tabl3(('Перевод', 'Сейчас', 'В прошлом'),
            [(ru, en, f'<b style="color:{FIO_T}">{past}</b>')
             for ru, en, past in GLAGOLY],
            fony=('#fff', BEL, FIO_F), cveta=(SER, FIO_T))
    + polosa(SER, '📝 Пример')
    + pary_podpis([
        ('Пример', primer('I <u>drank</u> a coke.', 'Я выпил колу.', FIO_T)),
    ])
)
KARTOCHKI['0b835650-525c-4996-93c8-47a08cac9703'] = kartochka(
    FIO, 'Unit 6 · Неправильные глаголы', telo)

# ── U6 ДЗ 5 · Как попросить разрешения ───────────────────────────────────
telo = (
    '<p style="margin:0 0 2px">Фразы урока. Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '🙋 Просим разрешения')
    + stroki_fraz([
        ('Can I borrow <i>a pen</i>, please?', 'Можно одолжить ручку?'),
        ('Is it OK if I use <i>your mobile</i>?', 'Ничего, если я возьму твой телефон?'),
    ], ORA_T)
    + polosa(SER, '👍 Отвечаем: можно')
    + stroki_fraz([
        ('Yes, you can. / Sure, no problem.', 'Да, конечно. / Без проблем.'),
        ("Oh, all right. / Yes, that's fine.", 'Ну ладно. / Да, нормально.'),
    ], ORA_T)
    + polosa(SER, '🙅 Отвечаем: нельзя')
    + stroki_fraz([
        ("No, sorry, you can't.", 'Нет, извини, нельзя.'),
        ("No, sorry, it isn't OK.", 'Нет, извини, нельзя.'),
    ], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Где стоит please',
                '<b>Please</b> можно поставить и в начало, и в конец: '
                '<i>Please can I go to the party?</i> · '
                '<i>Can I go to the party, please?</i>')
)
KARTOCHKI['c591bb29-f45c-45e1-b9fc-aca38aae9760'] = kartochka(
    ORA, 'Unit 6 · Как попросить разрешения', telo)

# ── U7 ДЗ 2 · Past Simple — отрицание ────────────────────────────────────
telo = (
    vvod('<b>Давай вспомним правило с урока.</b> В отрицании помогает '
         '<b>didn’t</b>, а сам глагол возвращается в начальную форму.')
    + formula('didn’t &nbsp;+&nbsp; глагол в начальной форме', SIN_T, SIN_F)
    + tabl3(('Какой глагол', 'Было', 'Отрицание'), [
        ('правильный', 'I stayed at home.',
         f'I <b style="color:{SIN_T}">didn\'t stay</b> at home.'),
        ('неправильный', 'I slept well.',
         f'I <b style="color:{SIN_T}">didn\'t sleep</b> well.'),
    ], fony=('#fff', BEL, SIN_F), cveta=(SER, SIN_T))
    + podskazka(SIN, SIN_F, '💡', 'Форма одна для всех',
                'didn\'t = did not. Форма одна для всех: '
                'I / you / he / she / we / they <b>didn\'t</b> …')
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После didn\'t глагол без -ed: <b>I didn\'t stayed</b> ✗ → '
                '<b>I didn\'t stay</b> ✓')
)
KARTOCHKI['d217109f-15cf-42d7-a45c-c8dbc064f796'] = kartochka(
    SIN, 'Unit 7 · Past Simple — отрицание', telo)

# ── U7 ДЗ 4 · Past Simple — вопрос и краткий ответ ───────────────────────
telo = (
    vvod('<b>Давай вспомним правило с урока.</b> В вопросе о прошлом вперёд '
         'выходит <b>did</b>, а глагол стоит в начальной форме.')
    + formula('Did &nbsp;+&nbsp; кто &nbsp;+&nbsp; глагол в начальной форме?',
              ZEL_T, ZEL_F)
    + pary_podpis([
        ('Вопрос', f'<b style="color:{ZEL_T}">Did</b> I / you / we / they '
                   'have a good time?'),
        ('Да / Нет', 'Yes, I did. &nbsp;·&nbsp; No, I didn\'t.'),
    ], fon=ZEL_F)
    + '<div style="height:6px"></div>'
    + pary_podpis([
        ('Вопрос', f'<b style="color:{ZEL_T}">Did</b> he / she / it '
                   'have a good time?'),
        ('Да / Нет', 'Yes, he did. &nbsp;·&nbsp; No, he didn\'t.'),
    ], fon=ZEL_F)
    + polosa(SER, '🔎 С вопросительным словом')
    + stroki_fraz([
        ('<u>Where did</u> you go? — I went to Rome.',
         'Куда ты ездил? — Я ездил в Рим.'),
        ('<u>What did</u> you eat? — I ate spaghetti.',
         'Что ты ел? — Я ел спагетти.'),
    ], ZEL_T)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После did глагол без -ed и без второй формы: '
                '<b>Did you went?</b> ✗ → <b>Did you go?</b> ✓')
)
KARTOCHKI['cb3387d3-f8eb-4d49-82d7-bea7a35e5486'] = kartochka(
    ZEL, 'Unit 7 · Past Simple — вопрос и краткий ответ', telo)

# ── U7 ДЗ 5 · Как купить билет ───────────────────────────────────────────
telo = (
    '<p style="margin:0 0 2px">Фразы урока. Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '🎫 Покупаем билет')
    + stroki_fraz([
        ("I'd like a ticket to <i>London</i>, please.",
         'Мне билет до Лондона, пожалуйста.'),
        ('Here you are.', 'Вот, пожалуйста.'),
        ('How much is it?', 'Сколько стоит?'),
        ("It's <i>ten pounds twenty</i>, please.", 'Десять фунтов двадцать.'),
    ], ORA_T)
    + polosa(SER, '🕒 Спрашиваем про время')
    + stroki_fraz([
        ('What time does the train leave?', 'Во сколько отходит поезд?'),
        ('What time does it arrive?', 'Во сколько он приезжает?'),
        ('At <i>seven thirty</i>. / At <i>eight</i>.',
         'В половине восьмого. / В восемь.'),
    ], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Цена вслух',
                '<b>£10.50</b> — ten pounds fifty &nbsp;·&nbsp; '
                '<b>£7.25</b> — seven pounds twenty-five &nbsp;·&nbsp; '
                '<b>£0.50</b> — fifty pence.')
)
KARTOCHKI['45c5a2fc-48a4-4943-bc43-03f81084e429'] = kartochka(
    ORA, 'Unit 7 · Как купить билет', telo)

# ── U8 ДЗ 2 · be going to ────────────────────────────────────────────────
telo = (
    vvod('<b>Давай вспомним правило с урока.</b> Так говорят о том, что '
         '<b>собираются</b> сделать.')
    + formula('am / is / are &nbsp;+&nbsp; going to &nbsp;+&nbsp; глагол',
              SIN_T, SIN_F)
    + tabl3(('Кто', 'Утверждение', 'Отрицание'), [
        ('I', f'<b style="color:{SIN_T}">I\'m going to</b> play.',
         f'<b style="color:{ORA_T}">I\'m not going to</b> play.'),
        ('He / She / It', f'<b style="color:{SIN_T}">He\'s going to</b> play.',
         f'<b style="color:{ORA_T}">He isn\'t going to</b> play.'),
        ('You / We / They', f'<b style="color:{SIN_T}">They\'re going to</b> play.',
         f'<b style="color:{ORA_T}">They aren\'t going to</b> play.'),
    ], fony=('#fff', SIN_F, ORA_F), cveta=(SIN_T, ORA_T))
    + polosa(SIN, '❓ Вопрос и краткий ответ')
    + stroki_fraz([
        ('<u>Am I going to</u> play? — Yes, I am. / No, I’m not.',
         'Я буду играть?'),
        ('<u>Is he going to</u> play? — Yes, he is. / No, he isn’t.',
         'Он будет играть?'),
        ('<u>Are they going to</u> play? — Yes, they are. / No, they aren’t.',
         'Они будут играть?'),
    ], SIN_T)
)
KARTOCHKI['dae193f4-01a4-4e4c-bb4b-94e67e9b5edb'] = kartochka(
    SIN, 'Unit 8 · be going to — планы на будущее', telo)

# ── U8 ДЗ 3 · Вопрос в любом времени ─────────────────────────────────────
telo = (
    '<p style="margin:0 0 6px"><b>Давай вспомним правило с урока.</b> Вопрос '
    'строится одинаково: вперёд выходит помощник:</p>'
    '<div style="margin:0 0 10px">'
    + chipy(['be', 'have', 'can', 'do', 'did'], ZEL_T, ZEL_C) + '</div>'
    + sravnenie(('Утверждение', SER, BEL), ('Вопрос', ZEL_T, ZEL_F), [
        ('are', 'You <b>are</b> excited.',
         f'<b style="color:{ZEL_T}">Are</b> you excited?'),
        ('are + -ing', 'You <b>are</b> wearing my clothes.',
         f'<b style="color:{ZEL_T}">Are</b> you wearing my clothes?'),
        ('were', 'You <b>were</b> a good student.',
         f'<b style="color:{ZEL_T}">Were</b> you a good student?'),
        ('have got', 'You\'<b>ve got</b> a girlfriend.',
         f'<b style="color:{ZEL_T}">Have</b> you got a girlfriend?'),
        ('can', 'You <b>can</b> rap.',
         f'<b style="color:{ZEL_T}">Can</b> you rap?'),
        ('do', 'You <b>want</b> tickets.',
         f'<b style="color:{ZEL_T}">Do</b> you want tickets?'),
        ('does', 'She <b>sings</b>.',
         f'<b style="color:{ZEL_T}">Does</b> she sing?'),
        ('did', 'You <b>went</b> to Paris.',
         f'<b style="color:{ZEL_T}">Did</b> you go to Paris?'),
    ])
    + polosa(SER, '🔎 С вопросительным словом')
    + stroki_fraz([
        ('<u>Where do</u> you buy your clothes?', 'Где ты покупаешь одежду?'),
        ('<u>What did</u> you have for breakfast?', 'Что ты ел на завтрак?'),
    ], ZEL_T)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После <b>do / does / did</b> глагол в начальной форме: '
                '<b>Did you went?</b> ✗ → <b>Did you go?</b> ✓')
)
KARTOCHKI['dcec3960-a59b-429b-b2da-1d4a398ede9e'] = kartochka(
    ZEL, 'Unit 8 · Вопрос в любом времени', telo)

# ── U8 ДЗ 5 · Как договориться о встрече ─────────────────────────────────
telo = (
    '<p style="margin:0 0 2px">Фразы урока. Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '📨 Приглашаем')
    + stroki_fraz([
        ('Are you busy <i>next Thursday</i>?', 'Ты занят в следующий четверг?'),
        ("I've got tickets for <i>a basketball match</i>.",
         'У меня есть билеты на баскетбол.'),
        ('Would you like to come?', 'Хочешь пойти?'),
        ("Let's meet outside <i>the Arena</i> / at <i>six o'clock</i>.",
         'Давай встретимся у «Арены» / в шесть.'),
    ], ORA_T)
    + polosa(SER, '👍 Отвечаем')
    + stroki_fraz([
        ("That sounds great. I'd love to come.",
         'Звучит здорово. С радостью приду.'),
        ('What time does it start?', 'Во сколько начало?'),
        ('Where shall we meet?', 'Где встретимся?'),
    ], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Что подставляешь своё',
                'Курсивом — слово, которое меняешь: вместо <i>next Thursday</i> или '
                '<i>six o\'clock</i> подставь свой день и время.')
)
KARTOCHKI['b656995e-1ecd-4d2f-ac5c-f012d03a0013'] = kartochka(
    ORA, 'Unit 8 · Как договориться о встрече', telo)

# ── проверка и запись ────────────────────────────────────────────────────
PAPKA = pathlib.Path('/tmp/claude-0/-home-user-classroom/'
                     '28688f32-2607-5bdf-bf1c-8d151d5e328a/scratchpad/tabl')
ishodnik = json.loads((PAPKA / 'kusok4.json').read_text(encoding='utf-8'))
nado = [b['id'] for b in ishodnik]

oshibki = []
if sorted(nado) != sorted(KARTOCHKI):
    oshibki.append('набор id не совпадает с kusok4.json')
for bid, html in KARTOCHKI.items():
    for zapret in ('url(', '<style', 'class=', '<script'):
        if zapret in html:
            oshibki.append(f'{bid}: встретилось {zapret!r}')
    if 'max-width:680px' not in html:
        oshibki.append(f'{bid}: нет max-width:680px')
    if len(html) >= 12000:
        oshibki.append(f'{bid}: длина {len(html)}')
if oshibki:
    raise SystemExit('ПРОВЕРКА НЕ ПРОШЛА:\n' + '\n'.join(oshibki))

(PAPKA / 'gotovo_4.json').write_text(
    json.dumps(KARTOCHKI, ensure_ascii=False, indent=1), encoding='utf-8')

# превью, чтобы посмотреть глазами
podpisi = {b['id']: f"{b['kurs'].upper()} юнит {b['unit']} · {b['urok']} · блок {b['no']}"
           for b in ishodnik}
prev = ('<!doctype html><meta charset="utf-8">'
        '<title>Таблички GG2 — новое оформление</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 18px">Go Getter 2 — 11 табличек, '
        'новое оформление</h1>')
for b in ishodnik:
    prev += (f'<h2 style="font-size:14px;color:#B4530F;margin:26px 0 8px">'
             f'{podpisi[b["id"]]}</h2>' + KARTOCHKI[b['id']])
prev += '</body>'
(PAPKA / 'preview_4.html').write_text(prev, encoding='utf-8')

print('готово:', len(KARTOCHKI), 'табличек')
for b in ishodnik:
    print(f'  {podpisi[b["id"]]}: было {len(b["html"])} → стало '
          f'{len(KARTOCHKI[b["id"]])} знаков')
