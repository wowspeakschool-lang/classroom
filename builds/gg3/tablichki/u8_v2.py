# -*- coding: utf-8 -*-
"""Таблички GG3 юнит 8 «A happy life» в оформлении v2 (решение Анны 01.12.2026).

Три карточки: ДЗ 2 — will / won’t, ДЗ 3 — вопросительные слова и порядок слов
в вопросе, ДЗ 4 — фразы согласия и несогласия. Примеры взяты из самих домашек
юнита (`builds/gg3/wb/u8/build.py`), чтобы ребёнок узнавал слова.

Кирпичики — `builds/tablichki/stil2.py`, ограничения — `builds/tablichki/STIL.md`.
"""
import json, pathlib, sys
sys.path.insert(0, 'builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU, LINIYA)

ZEL, ZEL_F, ZEL_T, ZEL_CH = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_CH = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
FIO, FIO_F, FIO_T, FIO_CH = '#6B4CC4', '#F5F2FD', '#4B2F96', '#E4DCFA'
ORA, ORA_F, ORA_T = '#E8732A', '#FFF6EF', '#B4530F'
ROZ, ROZ_F, ROZ_T = '#D94A77', '#FDF0F4', '#A32C55'

CARDS = {}

# ── ДЗ 2 · will / won’t — предсказания о будущем ────────────────────────
telo = (
 '<p style="margin:0 0 10px">Будущее время. Говорим, что случится потом: завтра, '
 'через год, когда вырастешь. Форма <b>одна для всех</b> — и для <b>I</b>, '
 'и для <b>he</b>.</p>'
 f'<div style="background:{ZEL_F};border-radius:10px;padding:8px 10px;margin:0 0 10px;'
 f'text-align:center;font-weight:700;color:{ZEL_T};font-size:16px">'
 'will / won’t &nbsp;+&nbsp; глагол в начальной форме</div>'
 + sravnenie(('will — будет', ZEL_T, ZEL_F), ('won’t — не будет', SIN_T, SIN_F), [
   ('Когда говорим',
    'уверены или думаем, что это случится',
    'уверены, что этого не случится'),
   ('Пример',
    primer('I’ll be a famous musician one day.',
           'Однажды я стану знаменитым музыкантом.', ZEL_T),
    primer('I won’t go to the Amazon.',
           'В Амазонию я не поеду.', SIN_T)),
   ('Как строится',
    f'<b style="color:{ZEL_T}">will</b> + глагол: '
    f'<b style="color:{ZEL_T}">will travel</b><br>'
    '<span style="font-size:14px">коротко: <b>I’ll, he’ll, they’ll</b></span>',
    f'<b style="color:{SIN_T}">won’t</b> + глагол: '
    f'<b style="color:{SIN_T}">won’t travel</b><br>'
    '<span style="font-size:14px">won’t = will not</span>'),
   ('Слова-маркеры<br><span style="font-weight:400">(по ним узнаём время)</span>',
    chipy(['one day', 'tomorrow', 'next year', 'in the future', 'I think', 'I hope',
           'maybe'], ZEL_T, ZEL_CH),
    chipy(['won’t', 'will not', 'I don’t think'], SIN_T, SIN_CH)),
 ])
 + polosa(ZEL, 'Вопрос и короткий ответ')
 + stroki_fraz([('<u>Will</u> we all be happy? — Yes, we <u>will</u>.',
                 'Мы все будем счастливы? — Да.'),
                ('<u>Will</u> Donald visit China? — No, he <u>won’t</u>.',
                 'Дональд поедет в Китай? — Нет.')], ZEL_T)
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'После <b>will</b> глагол стоит в начальной форме — без <b>-s</b> и без <b>to</b>.<br>'
   '<b>He will plays football</b> ✗ → <b>He will play football</b> ✓'
   '&nbsp;·&nbsp; <b>She will to live abroad</b> ✗ → <b>She will live abroad</b> ✓')
)
CARDS[('u8', 'hw2')] = kartochka(ZEL, 'Unit 8 · will — предсказания о будущем', telo)

# ── ДЗ 3 · Вопросительные слова и порядок слов ──────────────────────────
td = f'padding:7px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
th = ('text-align:left;padding:6px 10px;font-size:13px;color:#4B5563;'
      'background:#F7F5F2;font-weight:700')
VOPROSY = [
    ('What', 'что, какой', 'What time did you get up?', 'Во сколько ты встал?'),
    ('Where', 'где, куда', 'Where are we going after lunch?', 'Куда мы идём после обеда?'),
    ('When', 'когда', 'When is he visiting?', 'Когда он придёт?'),
    ('Who', 'кто, кого', 'Who are you calling?', 'Кому ты звонишь?'),
    ('Why', 'почему', 'Why are you tired?', 'Почему ты устал?'),
    ('How often', 'как часто', 'How often do you exercise?',
     'Как часто ты занимаешься спортом?'),
]
telo = (
 '<p style="margin:0 0 10px">Вопросительное слово говорит, <b>о чём</b> спрашиваем. '
 'Дальше вопрос строится как обычно.</p>'
 + polosa('#4B5563', '🔎 Слова урока')
 + chipy([s for s, _, _, _ in VOPROSY], FIO_T, FIO_CH)
 + f'<div style="background:{FIO_F};border-radius:10px;padding:8px 10px;margin:12px 0 10px;'
 f'text-align:center;font-weight:700;color:{FIO_T};font-size:15px">'
 'вопросительное слово &nbsp;+&nbsp; do · did · will · am · is · are '
 '&nbsp;+&nbsp; кто &nbsp;+&nbsp; глагол</div>'
 + '<table style="width:100%;border-collapse:collapse;table-layout:fixed">'
 + f'<tr><th style="{th};width:22%">Слово</th>'
   f'<th style="{th};width:26%">О чём спрашивает</th>'
   f'<th style="{th}">Пример</th></tr>'
 + ''.join(f'<tr><td style="{td}"><b style="color:{FIO_T}">{slovo}</b></td>'
           f'<td style="{td};color:{RU};font-size:14px">{o_chem}</td>'
           f'<td style="{td}">{primer(en, ru, FIO_T)}</td></tr>'
           for slovo, o_chem, en, ru in VOPROSY)
 + '</table>'
 + polosa(FIO, 'Порядок слов в вопросе')
 + stroki_fraz([('<b>What</b> do you want to do?', 'Что ты хочешь делать?'),
                ('<b>When</b> did they arrive?', 'Когда они приехали?'),
                ('<b>Where</b> will you live?', 'Где ты будешь жить?')], FIO_T)
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'Если спрашиваем, <b>кто</b> это сделал, — <b>do / did</b> не нужны, после '
   '<b>Who</b> сразу глагол.<br>'
   '<b>Who did invite us to stay?</b> ✗ → <b>Who invited us to stay?</b> ✓<br>'
   f'<span style="color:{RU};font-size:14px">А если спрашиваем, <b>кого</b>, — '
   '<b>did</b> остаётся: Who <b>did</b> Poppy visit yesterday?</span>')
)
CARDS[('u8', 'hw3')] = kartochka(FIO, 'Unit 8 · Вопросительные слова и порядок слов', telo)

# ── ДЗ 4 · Согласие и несогласие ────────────────────────────────────────
telo = (
 '<p style="margin:0 0 4px">Фразы урока. Сначала говорим, согласны мы или нет, '
 'потом объясняем почему — с союзом <b>because</b>.</p>'
 + polosa(ZEL, '✅ Соглашаемся')
 + stroki_fraz([('I agree with you.', 'Я с тобой согласен.'),
                ('You’re right.', 'Ты прав.'),
                ('That’s true.', 'Это правда.'),
                ('That’s what I think too.', 'Я тоже так думаю.')], ZEL_T)
 + polosa(ROZ, '❌ Не соглашаемся')
 + stroki_fraz([('I disagree with you.', 'Я с тобой не согласен.'),
                ('I don’t agree with you.', 'Я с тобой не согласен.'),
                ('You’re wrong.', 'Ты не прав.'),
                ('That’s not true.', 'Это неправда.'),
                ('I don’t think so.', 'Я так не думаю.')], ROZ_T)
 + polosa('#4B5563', '🗣️ Объясняем почему — because')
 + stroki_fraz([('I agree! I often have pizza <b>because</b> it’s tasty.',
                 'Согласен! Я часто ем пиццу, потому что она вкусная.'),
                ('I disagree with you. Girls want to be pilots <b>because</b> '
                 'it’s an exciting job.',
                 'Не согласен. Девочки хотят быть пилотами, потому что это '
                 'интересная работа.')], ORA_T)
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   '<b>I’m agree</b> ✗ → <b>I agree</b> ✓ — <b>agree</b> это глагол, '
   '<b>am / is / are</b> с ним не ставят.<br>'
   'После <b>agree</b> и <b>disagree</b> нужен <b>with</b>: '
   '<b>I agree with you</b>, а не <i>I agree you</i>.')
)
CARDS[('u8', 'hw4')] = kartochka(ORA, 'Unit 8 · Согласие и несогласие', telo)

out = pathlib.Path('builds/gg3/tablichki')
(out / 'u8_v2.json').write_text(
    json.dumps({f'{u}:{hw}': html for (u, hw), html in CARDS.items()},
               ensure_ascii=False, indent=1), encoding='utf-8')
print('ok', len(CARDS), 'карточки:', ', '.join(f'{u}:{hw}' for u, hw in CARDS))
