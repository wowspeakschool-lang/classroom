# -*- coding: utf-8 -*-
"""Таблички GG3, юниты 6 и 7, оформление v2 (решение Анны 01.12.2026).

Шесть карточек: Unit 6 ДЗ 2–4 (Present Perfect, вопросы с ever, предпочтения)
и Unit 7 ДЗ 2–4 (Present Continuous для будущего, must/mustn't, приглашения).
Примеры и лексика — из этих же домашек (builds/gg3/wb/u6, u7), чтобы ребёнок
узнавал слова. Кирпичики — builds/tablichki/stil2.py.
"""
import json, pathlib, sys
sys.path.insert(0, 'builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU)

ZEL, ZEL_F, ZEL_T, ZEL_CH = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_CH = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
ORA, ORA_F, ORA_T, ORA_CH = '#E8732A', '#FFF6EF', '#B4530F', '#FBE4D2'
ROZ, ROZ_F, ROZ_T, ROZ_CH = '#D94A77', '#FDF0F4', '#A6315A', '#FBE2EA'
FIO, FIO_F, FIO_T, FIO_CH = '#6B4CC4', '#F5F2FD', '#4C3391', '#E6DFFA'
SER = '#4B5563'

TD = 'padding:7px 10px;border-bottom:1px solid #F0ECE6;vertical-align:top'
TH = ('text-align:left;padding:6px 10px;font-size:13px;color:#4B5563;'
      'background:#F7F5F2')


def formula(tekst, cvet, fon):
    """Формула плашкой по центру — как в одобренной карточке Unit 1 ДЗ 2."""
    return (f'<div style="background:{fon};border-radius:10px;padding:8px 10px;'
            f'margin:0 0 10px;text-align:center;font-weight:700;color:{cvet};'
            f'font-size:16px">{tekst}</div>')


CARDS = {}

# ═════════════ Unit 6 · ДЗ 2 · Present Perfect ═════════════
telo = (
 '<p style="margin:0 0 10px">Present Perfect — про то, что <b>уже сделано</b>. '
 'Когда именно, не говорим: важен результат, а не время.</p>'
 + formula('have / has &nbsp;+&nbsp; третья форма глагола', SIN_T, SIN_F)
 + '<table style="width:100%;border-collapse:collapse">'
 + f'<tr><th style="{TH};width:34%">Кто</th>'
   f'<th style="{TH};width:16%">Форма</th>'
   f'<th style="{TH}">Пример</th></tr>'
 + f'<tr><td style="{TD}">I / you / we / they</td>'
   f'<td style="{TD}"><b style="color:{SIN_T}">have</b></td>'
   f'<td style="{TD}">{primer("We have chopped the vegetables.", "Мы нарезали овощи.", SIN_T)}</td></tr>'
 + f'<tr><td style="{TD}">he / she / it</td>'
   f'<td style="{TD}"><b style="color:{SIN_T}">has</b></td>'
   f'<td style="{TD}">{primer("Mum has made pizza.", "Мама приготовила пиццу.", SIN_T)}</td></tr>'
 + '</table>'
 + polosa(SIN, 'Третья форма глагола — её нужно знать наизусть')
 + '<table style="width:100%;border-collapse:collapse">'
 + f'<tr><th style="{TH};width:50%">Правильные: + -ed</th>'
   f'<th style="{TH}">Неправильные: своя форма</th></tr>'
 + f'<tr><td style="{TD}">chop → <b style="color:{SIN_T}">chopped</b><br>'
   f'boil → <b style="color:{SIN_T}">boiled</b><br>'
   f'bake → <b style="color:{SIN_T}">baked</b></td>'
   f'<td style="{TD}">eat → <b style="color:{SIN_T}">eaten</b> &nbsp;·&nbsp; '
   f'drink → <b style="color:{SIN_T}">drunk</b><br>'
   f'make → <b style="color:{SIN_T}">made</b> &nbsp;·&nbsp; '
   f'buy → <b style="color:{SIN_T}">bought</b><br>'
   f'bring → <b style="color:{SIN_T}">brought</b> &nbsp;·&nbsp; '
   f'put → <b style="color:{SIN_T}">put</b></td></tr>'
 + '</table>'
 + polosa(SIN, 'Отрицание')
 + stroki_fraz([('I <u>haven’t</u> tidied my room.', 'Я не убрал свою комнату.'),
                ('Harry <u>hasn’t</u> bought any chocolate.',
                 'Гарри не купил шоколад.')], SIN_T)
 + polosa(SER, '🔎 Слова-маркеры — по ним узнаём это время')
 + '<p style="margin:0 0 4px">'
 + chipy(['already', 'yet', 'just', 'ever', 'never'], SIN_T, SIN_CH)
 + '</p>'
 + stroki_fraz([('He has <b>already</b> eaten all his food.',
                 '<b>already</b> «уже» — стоит перед третьей формой.'),
                ('We haven’t made the cake <b>yet</b>.',
                 '<b>yet</b> «ещё не» — только в отрицании и в самом конце.')], SIN_T)
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'После <b>have / has</b> ставим <b>третью</b> форму, а не вторую:<br>'
   '<b>I have ate the cake</b> ✗ → <b>I have eaten the cake</b> ✓ &nbsp;·&nbsp; '
   '<b>It has drank the water</b> ✗ → <b>It has drunk the water</b> ✓')
)
CARDS[('u6', 'hw2')] = kartochka(
    SIN, 'Unit 6 · Present Perfect — что уже сделано', telo)

# ═════════════ Unit 6 · ДЗ 3 · Вопросы в Present Perfect ═════════════
telo = (
 '<p style="margin:0 0 10px">Чтобы спросить про опыт — «ты когда-нибудь…?» — '
 '<b>have</b> или <b>has</b> выходит на первое место.</p>'
 + formula('Have / Has &nbsp;+&nbsp; кто &nbsp;+&nbsp; (ever) &nbsp;+&nbsp; '
           'третья форма &nbsp;?', ZEL_T, ZEL_F)
 + stroki_fraz([('<b>Have</b> you ever made popcorn?',
                 'Ты когда-нибудь готовил попкорн?'),
                ('<b>Has</b> John washed the vegetables?',
                 'Джон помыл овощи?'),
                ('<b>Have</b> your aunts brought the dessert?',
                 'Твои тёти привезли десерт?')], ZEL_T)
 + polosa(ZEL, 'Короткий ответ: глагол не повторяем')
 + '<table style="width:100%;border-collapse:collapse">'
 + f'<tr><th style="{TH};width:34%">Вопрос про</th>'
   f'<th style="{TH}">Да ✔</th><th style="{TH}">Нет ✘</th></tr>'
 + f'<tr><td style="{TD}">you / we / they</td>'
   f'<td style="{TD}"><b style="color:{ZEL_T}">Yes, I have.</b></td>'
   f'<td style="{TD}"><b style="color:{ZEL_T}">No, I haven’t.</b></td></tr>'
 + f'<tr><td style="{TD}">he / she</td>'
   f'<td style="{TD}"><b style="color:{ZEL_T}">Yes, he has.</b></td>'
   f'<td style="{TD}"><b style="color:{ZEL_T}">No, she hasn’t.</b></td></tr>'
 + f'<tr><td style="{TD}">it (про животное, предмет)</td>'
   f'<td style="{TD}"><b style="color:{ZEL_T}">Yes, it has.</b></td>'
   f'<td style="{TD}"><b style="color:{ZEL_T}">No, it hasn’t.</b></td></tr>'
 + '</table>'
 + polosa(SER, '🔎 Два слова про опыт')
 + '<p style="margin:0 0 4px">'
 + chipy(['ever — когда-нибудь', 'never — никогда'], ZEL_T, ZEL_CH)
 + '</p>'
 + stroki_fraz([('Have you <b>ever</b> baked biscuits?',
                 '<b>ever</b> — только в вопросе, перед третьей формой.'),
                ('No, I haven’t. I’ve <b>never</b> baked anything!',
                 '<b>never</b> — в ответе; второе «не» уже не нужно.')], ZEL_T)
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'В коротком ответе действие не называем:<br>'
   '<b>Yes, I have made.</b> ✗ → <b>Yes, I have.</b> ✓ &nbsp;·&nbsp; '
   '<b>I haven’t never eaten it.</b> ✗ → <b>I have never eaten it.</b> ✓')
)
CARDS[('u6', 'hw3')] = kartochka(
    ZEL, 'Unit 6 · Вопросы в Present Perfect — Have you ever…?', telo)

# ═════════════ Unit 6 · ДЗ 4 · Что ты предпочитаешь ═════════════
telo = (
 '<p style="margin:0 0 4px">Фразы урока. Послушай запись и повтори вслух.</p>'
 + polosa(ORA, '🙋 Спрашиваем о выборе')
 + stroki_fraz([('Would you like <i>tea or coffee</i>?',
                 'Ты хочешь чай или кофе?'),
                ('Would you like to <i>play football or video games</i>?',
                 'Хочешь поиграть в футбол или в видеоигры?')], ORA_T)
 + polosa(SER, '🗣️ Говорим, что хотим')
 + stroki_fraz([('I’d like <i>tea</i>, please.', 'Я хотел бы чай, пожалуйста.'),
                ('I’d like to <i>play volleyball</i>.',
                 'Я хотел бы поиграть в волейбол.')], ORA_T)
 + polosa(ORA, '👍 Говорим, что предпочитаем')
 + stroki_fraz([('I’d prefer <i>pizza</i>.', 'Я бы лучше пиццу.'),
                ('I prefer <i>volleyball</i>.', 'Я больше люблю волейбол.')], ORA_T)
 + polosa(SER, '🤷 Говорим, что всё равно')
 + stroki_fraz([('I don’t mind. You choose.', 'Мне всё равно. Выбирай ты.'),
                ('I don’t mind what I drink.', 'Мне всё равно, что пить.')], ORA_T)
 + polosa(SER, '🔎 Слова-маркеры выбора')
 + '<p style="margin:0 0 4px">'
 + chipy(['Would you like…?', 'I’d like…', 'I’d prefer…', 'I prefer…',
          'I don’t mind', 'or'], ORA_T, ORA_CH)
 + '</p>'
 + podskazka(ORA, ORA_F, '💡', 'Что меняется',
   'Курсивом — слово, которое подставляешь своё: вместо <i>tea</i> любая еда или '
   'напиток из урока. <b>I’d</b> — это короткое <b>I would</b>.')
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'После <b>would you like</b> и <b>I’d like</b> перед глаголом нужно <b>to</b>, '
   'а после <b>prefer</b> с едой — ничего:<br>'
   '<b>Would you like play?</b> ✗ → <b>Would you like to play?</b> ✓ &nbsp;·&nbsp; '
   '<b>I’d prefer to pizza.</b> ✗ → <b>I’d prefer pizza.</b> ✓')
)
CARDS[('u6', 'hw4')] = kartochka(
    ORA, 'Unit 6 · Что ты будешь и что предпочитаешь', telo)

# ═════════════ Unit 7 · ДЗ 2 · Present Continuous для будущего ═════════════
telo = (
 '<p style="margin:0 0 10px">Форма одна — <b>am / is / are + глагол + -ing</b>, '
 'а смыслов два. Какой именно, подсказывает слово времени.</p>'
 + sravnenie(('Происходит сейчас', SIN_T, SIN_F),
             ('Договорённость на будущее', ORA_T, ORA_F), [
   ('Когда говорим',
    'действие идёт прямо в эту минуту',
    'о том, что уже решено и записано<br>в планах'),
   ('Пример',
    primer('Mum’s driving us home. We aren’t on the bus.',
           'Мама везёт нас домой — мы не в автобусе.', SIN_T),
    primer('Mum’s driving us home after school.',
           'Мама повезёт нас домой после школы.', ORA_T)),
   ('Как строится',
    f'<b style="color:{SIN_T}">am / is / are</b> + глагол + '
    f'<b style="color:{SIN_T}">-ing</b><br>'
    f'<span style="color:{RU};font-size:14px">I’m coming, they are going</span>',
    f'<b style="color:{ORA_T}">am / is / are</b> + глагол + '
    f'<b style="color:{ORA_T}">-ing</b><br>'
    f'<span style="color:{RU};font-size:14px">форма та же, слово времени другое</span>'),
   ('Слова-маркеры<br><span style="font-weight:400">(по ним узнаём смысл)</span>',
    chipy(['now', 'right now', 'at the moment', 'look!', 'listen!'], SIN_T, SIN_CH),
    chipy(['tonight', 'tomorrow', 'this evening', 'next week', 'at the weekend',
           'on Tuesday', 'at 5 p.m.'], ORA_T, ORA_CH)),
 ])
 + polosa(SIN, 'Вопрос и отрицание — как обычно')
 + stroki_fraz([('<u>Are</u> we playing tennis today or tomorrow?',
                 'Мы играем в теннис сегодня или завтра?'),
                ('When <u>are</u> you changing school?',
                 'Когда ты переходишь в другую школу?'),
                ('We <u>aren’t</u> moving house.', 'Мы не переезжаем.')], SIN_T)
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'О договорённости по-английски говорят <b>не через will</b>:<br>'
   '<b>Tomorrow I will go shopping with Mum.</b> ✗ → '
   '<b>Tomorrow I’m going shopping with Mum.</b> ✓')
)
CARDS[('u7', 'hw2')] = kartochka(
    SIN, 'Unit 7 · Present Continuous — сейчас и о будущем', telo)

# ═════════════ Unit 7 · ДЗ 3 · must / mustn’t ═════════════
telo = (
 '<p style="margin:0 0 10px">Так говорят о правилах: <b>must</b> — так нужно, '
 '<b>mustn’t</b> — так нельзя. Форма одна на всех: ни <b>-s</b>, ни <b>to</b> '
 'после них не ставим.</p>'
 + sravnenie(('must — нужно, обязательно', ZEL_T, ZEL_F),
             ('mustn’t — нельзя, запрещено', ROZ_T, ROZ_F), [
   ('Когда говорим',
    'правило, которое надо выполнить',
    'запрет: так делать не разрешают'),
   ('Пример',
    primer('You must be quiet during a test.',
           'На тесте нужно молчать.', ZEL_T),
    primer('You mustn’t run in the classrooms.',
           'В классах нельзя бегать.', ROZ_T)),
   ('Как строится',
    f'<b style="color:{ZEL_T}">must</b> + глагол без <b>to</b><br>'
    f'<span style="color:{RU};font-size:14px">у he / she / it тоже must</span>',
    f'<b style="color:{ROZ_T}">mustn’t</b> + глагол без <b>to</b><br>'
    f'<span style="color:{RU};font-size:14px">mustn’t = must not</span>'),
   ('Фразы из урока',
    chipy(['must arrive on time', 'must save water', 'must be a surprise'],
          ZEL_T, ZEL_CH),
    chipy(['mustn’t run', 'mustn’t be late', 'mustn’t break it', 'mustn’t laugh'],
          ROZ_T, ROZ_CH)),
 ])
 + polosa(FIO, 'Рядом живёт can — можно и попросить разрешения')
 + stroki_fraz([('You’ve finished your chores, so you <b>can</b> watch TV.',
                 'Ты закончил дела, поэтому можешь смотреть телевизор.'),
                ('<b>Can</b> I borrow a book, please?',
                 'Можно я возьму книжку, пожалуйста?')], FIO_T)
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'После <b>must</b> и <b>mustn’t</b> нет ни <b>to</b>, ни <b>-s</b>:<br>'
   '<b>You mustn’t to run.</b> ✗ → <b>You mustn’t run.</b> ✓ &nbsp;·&nbsp; '
   '<b>She musts be quiet.</b> ✗ → <b>She must be quiet.</b> ✓')
)
CARDS[('u7', 'hw3')] = kartochka(
    ZEL, 'Unit 7 · must и mustn’t — правила и запреты', telo)

# ═════════════ Unit 7 · ДЗ 4 · Приглашения ═════════════
telo = (
 '<p style="margin:0 0 4px">Фразы урока. Послушай запись и повтори вслух.</p>'
 + polosa(ORA, '🙋 Приглашаем')
 + stroki_fraz([('Are you free <i>next weekend</i>?',
                 'Ты свободен в следующие выходные?'),
                ('Do you want to come <i>to my house</i>?',
                 'Хочешь прийти ко мне домой?'),
                ('Would you like to <i>go to the cinema</i>?',
                 'Хочешь пойти в кино?')], ORA_T)
 + polosa(ZEL, '👍 Соглашаемся')
 + stroki_fraz([('Yes, I’d love to.', 'Да, с удовольствием.'),
                ('That sounds great!', 'Звучит здорово!'),
                ('I’d love to. What time?',
                 'С удовольствием. Во сколько?')], ZEL_T)
 + polosa(ROZ, '🙂 Вежливо отказываемся')
 + stroki_fraz([('I’m sorry, I can’t come. I’m busy.',
                 'Извини, я не могу прийти. Я занят.'),
                ('Sorry, maybe next time.',
                 'Извини, может быть, в другой раз.')], ROZ_T)
 + polosa(SER, '🔎 Слова-маркеры приглашения')
 + '<p style="margin:0 0 4px">'
 + chipy(['Are you free…?', 'Do you want to…?', 'Would you like to…?',
          'I’d love to', 'That sounds great', 'I can’t come',
          'maybe next time'], ORA_T, ORA_CH)
 + '</p>'
 + podskazka(ORA, ORA_F, '💡', 'Что меняется',
   'Курсивом — слово, которое подставляешь своё: вместо <i>go to the cinema</i> '
   'любое занятие из урока — <i>play football in the park</i>, '
   '<i>go shopping</i>.')
 + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
   'В согласии действие не повторяем — хватает <b>to</b> на конце:<br>'
   '<b>Yes, I’d love to come to the cinema with you.</b> → короче и правильнее '
   '<b>Yes, I’d love to.</b> ✓ &nbsp;·&nbsp; отказ начинаем с '
   '<b>I’m sorry</b>, а не с <b>No</b>.')
)
CARDS[('u7', 'hw4')] = kartochka(
    ORA, 'Unit 7 · Приглашение, согласие и вежливый отказ', telo)

# ─────────────────────────── вывод ───────────────────────────
PORYADOK = [('u6', 'hw2'), ('u6', 'hw3'), ('u6', 'hw4'),
            ('u7', 'hw2'), ('u7', 'hw3'), ('u7', 'hw4')]

out = pathlib.Path('builds/gg3/tablichki')
data = {f'{u}:{h}': CARDS[(u, h)] for u, h in PORYADOK}
(out / 'u6_u7_v2.json').write_text(
    json.dumps(data, ensure_ascii=False, indent=1), encoding='utf-8')

PODPIS = {
    ('u6', 'hw2'): 'Unit 6 · ДЗ 2 — Present Perfect: третья форма, already и yet',
    ('u6', 'hw3'): 'Unit 6 · ДЗ 3 — вопросы Have you ever…? и короткие ответы',
    ('u6', 'hw4'): 'Unit 6 · ДЗ 4 — что ты будешь и что предпочитаешь',
    ('u7', 'hw2'): 'Unit 7 · ДЗ 2 — Present Continuous: сейчас и о будущем',
    ('u7', 'hw3'): 'Unit 7 · ДЗ 3 — must / mustn’t',
    ('u7', 'hw4'): 'Unit 7 · ДЗ 4 — приглашение, согласие, отказ',
}
PREV = ('<!doctype html><meta charset="utf-8">'
        '<title>Таблички GG3 юниты 6–7</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 4px">Таблички Go Getter 3 — юниты 6 и 7</h1>'
        '<p style="color:#6B7280;font-size:14px;margin:0 0 18px">Оформление как в '
        'одобренной карточке юнита 1: подписи строк слева, слова-маркеры плашками, '
        'пример отдельной строкой.</p>')
for k in PORYADOK:
    PREV += (f'<h2 style="font-size:14px;color:#B4530F;margin:24px 0 8px">{PODPIS[k]}</h2>'
             + CARDS[k])
PREV += '</body>'
(out / 'preview_u6_u7_v2.html').write_text(PREV, encoding='utf-8')
print('ok:', len(CARDS), 'карточек')
