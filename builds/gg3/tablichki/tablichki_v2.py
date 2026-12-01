# -*- coding: utf-8 -*-
"""Таблички GG3 юнит 1 в новом оформлении (замечание Анны 01.12.2026)."""
import json, pathlib, sys
sys.path.insert(0, 'builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU)

ZEL, ZEL_F, ZEL_T = '#2E9E6B', '#F1FAF5', '#1B6B49'
SIN, SIN_F, SIN_T = '#2F6FB8', '#F2F7FC', '#1F4E7A'
ORA, ORA_F, ORA_T = '#E8732A', '#FFF6EF', '#B4530F'
ROZ, ROZ_F = '#D94A77', '#FDF0F4'

CARDS = {}

# ── ДЗ 3 · Present Simple против Present Continuous ─────────────────────
telo = (
 '<p style="margin:0 0 10px">Два времени про настоящее. Разница — <b>когда</b> '
 'происходит действие.</p>'
 + sravnenie(('Present Simple', ZEL_T, ZEL_F), ('Present Continuous', SIN_T, SIN_F), [
   ('Когда говорим',
    'обычно, всегда, по расписанию, <br>каждый день',
    'прямо сейчас, в эту минуту'),
   ('Пример',
    primer('He works in his lab every day.', 'Он работает в лаборатории каждый день.', ZEL_T),
    primer('Today he is working outside.', 'Сегодня он работает на улице.', SIN_T)),
   ('Как строится',
    'глагол в начальной форме;<br>у <b>he / she / it</b> добавляем <b>-s</b>:<br>'
    f'<b style="color:{ZEL_T}">works, goes</b>',
    f'<b>am / is / are</b> + глагол + <b>-ing</b>:<br><b style="color:{SIN_T}">is working</b>'),
   ('Слова-маркеры<br><span style="font-weight:400">(по ним узнаём время)</span>',
    chipy(['always', 'usually', 'often', 'sometimes', 'never', 'every week',
           'on Mondays', 'at the weekend'], ZEL_T, '#DCF0E6'),
    chipy(['now', 'right now', 'at the moment', 'today'], SIN_T, '#DCE9F7')),
 ])
 + podskazka(ZEL, ZEL_F, '✅', 'Слово-маркер решает всё',
   f'He <b style="color:{ZEL_T}">never</b> skateboards. — <span style="color:{RU}">'
   '«никогда» = обычно, значит Present Simple.</span><br>'
   f'<b style="color:{SIN_T}">Right now</b> they are skateboarding! — '
   f'<span style="color:{RU}">«прямо сейчас» = Present Continuous.</span>')
)
CARDS['hw3'] = kartochka(ZEL, 'Unit 1 · Present Simple и Present Continuous', telo)

# ── ДЗ 2 · Present Continuous ───────────────────────────────────────────
td = 'padding:7px 10px;border-bottom:1px solid #F0ECE6;vertical-align:top'
telo = (
 '<p style="margin:0 0 10px">Present Continuous — действие идёт <b>прямо сейчас</b>, '
 'в момент разговора.</p>'
 f'<div style="background:{SIN_F};border-radius:10px;padding:8px 10px;margin:0 0 10px;'
 f'text-align:center;font-weight:700;color:{SIN_T};font-size:16px">'
 'am / is / are &nbsp;+&nbsp; глагол + -ing</div>'
 '<table style="width:100%;border-collapse:collapse">'
 f'<tr><th style="text-align:left;padding:6px 10px;font-size:13px;color:#4B5563;'
 'background:#F7F5F2;width:28%">Кто</th>'
 f'<th style="text-align:left;padding:6px 10px;font-size:13px;color:#4B5563;'
 'background:#F7F5F2;width:14%">Форма</th>'
 f'<th style="text-align:left;padding:6px 10px;font-size:13px;color:#4B5563;'
 'background:#F7F5F2">Пример</th></tr>'
 f'<tr><td style="{td}">I</td><td style="{td}"><b style="color:{SIN_T}">am</b></td>'
 f'<td style="{td}">{primer("I’m cooking.", "Я готовлю.", SIN_T)}</td></tr>'
 f'<tr><td style="{td}">He / She / It</td><td style="{td}"><b style="color:{SIN_T}">is</b></td>'
 f'<td style="{td}">{primer("She’s tidying.", "Она убирается.", SIN_T)}</td></tr>'
 f'<tr><td style="{td}">You / We / They</td><td style="{td}"><b style="color:{SIN_T}">are</b></td>'
 f'<td style="{td}">{primer("They’re helping.", "Они помогают.", SIN_T)}</td></tr>'
 '</table>'
 + polosa(SIN, 'Отрицание и вопрос')
 + stroki_fraz([('He <u>isn’t</u> cooking.', 'Он не готовит.'),
                ('<u>Are</u> you cooking? — Yes, I am. / No, I’m not.',
                 'Ты готовишь? — Да. / Нет.')], SIN_T)
 + polosa('#4B5563', '🔎 Слова-маркеры — по ним узнаём это время')
 + chipy(['now', 'right now', 'at the moment', 'today', 'look!', 'listen!'], SIN_T, '#DCE9F7')
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'Глаголы <b>like, love, hate, want, need, know, understand, see, hear</b> '
   'в Present Continuous не ставят — это состояния, а не действия.<br>'
   '<b>I am needing help</b> ✗ → <b>I need help</b> ✓ &nbsp;·&nbsp; '
   '<b>Are you liking films?</b> ✗ → <b>Do you like films?</b> ✓')
)
CARDS['hw2'] = kartochka(SIN, 'Unit 1 · Present Continuous — что происходит сейчас', telo)

# ── ДЗ 4 · Просьба и предложение помощи ─────────────────────────────────
telo = (
 '<p style="margin:0 0 4px">Фразы урока. Послушай запись и повтори вслух.</p>'
 + polosa(ORA, '🙋 Просим о помощи')
 + stroki_fraz([('Can you help me <i>with the sofa</i>, please?',
                 'Помоги мне с диваном, пожалуйста.'),
                ('Can you move <i>the coffee table</i>, please?',
                 'Подвинь журнальный столик, пожалуйста.')], ORA_T)
 + polosa('#4B5563', '🗣️ Отвечаем на просьбу')
 + stroki_fraz([('No problem. / Yes, of course.', 'Без проблем. / Да, конечно.'),
                ('I’m sorry, I can’t. I’m busy right now.',
                 'Извини, не могу. Я сейчас занят.')], ORA_T)
 + polosa(ORA, '🤝 Предлагаем свою помощь')
 + stroki_fraz([('Can I help you <i>with the lamp</i>?', 'Помочь тебе с лампой?'),
                ('Do you need any help <i>with the lamp</i>?',
                 'Тебе нужна помощь с лампой?')], ORA_T)
 + polosa('#4B5563', '🗣️ Отвечаем на предложение')
 + stroki_fraz([('Yes, please.', 'Да, пожалуйста.'),
                ('No, that’s fine, thank you.', 'Нет, всё в порядке, спасибо.')], ORA_T)
 + podskazka(ORA, ORA_F, '💡', 'Что меняется',
   'Курсивом — слово, которое подставляешь своё: вместо <i>the sofa</i> — любой предмет '
   'из урока.')
)
CARDS['hw4'] = kartochka(ORA, 'Unit 1 · Как попросить о помощи и предложить свою', telo)

out = pathlib.Path('builds/gg3/tablichki')
(out / 'tablichki_v2.json').write_text(json.dumps(CARDS, ensure_ascii=False, indent=1), encoding='utf-8')

podpis = {'hw3': 'ДЗ 3 · Present Simple и Present Continuous — та самая табличка со скриншота',
          'hw2': 'ДЗ 2 · Present Continuous',
          'hw4': 'ДЗ 4 · Просьба и предложение помощи'}
PREV = ('<!doctype html><meta charset="utf-8"><title>Таблички GG3 — новое оформление</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 4px">Таблички — новое оформление</h1>'
        '<p style="color:#6B7280;font-size:14px;margin:0 0 18px">У каждой строки своя подпись, '
        'слова-маркеры — плашками, пример отдельной строкой.</p>')
for k in ('hw3', 'hw2', 'hw4'):
    PREV += (f'<h2 style="font-size:14px;color:#B4530F;margin:24px 0 8px">{podpis[k]}</h2>'
             + CARDS[k])
PREV += '</body>'
(out / 'preview_v2.html').write_text(PREV, encoding='utf-8')
print('ok')
