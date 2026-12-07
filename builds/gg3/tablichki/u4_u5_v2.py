# -*- coding: utf-8 -*-
"""Таблички GG3, юниты 4 и 5 — оформление версии 2 (образец: tablichki_v2.py).

Шесть карточек:
  u4 ДЗ 2 — Past Continuous;
  u4 ДЗ 3 — when с Past Simple и Past Continuous + наречия образа действия;
  u4 ДЗ 4 — фразы сочувствия и поддержки;
  u5 ДЗ 2 — have to / don’t have to;
  u5 ДЗ 3 — should / shouldn’t;
  u5 ДЗ 4 — «что случилось?» и совет в ответ.

Примеры взяты из самих домашек (builds/gg3/wb/u4/build.py, u5/build.py), чтобы
ребёнок узнавал слова. Кирпичики — builds/tablichki/stil2.py, свою вёрстку не
пишем. Только разрешённые теги, `style` без url() — см. builds/tablichki/STIL.md.
"""
import json, pathlib, sys
sys.path.insert(0, 'builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU)

ZEL, ZEL_F, ZEL_T, ZEL_CH = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_CH = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
ORA, ORA_F, ORA_T, ORA_CH = '#E8732A', '#FFF6EF', '#B4530F', '#FBE4D3'
FIO, FIO_F, FIO_T, FIO_CH = '#6B4CC4', '#F5F2FC', '#4A3290', '#E4DCF7'
ROZ, ROZ_F = '#D94A77', '#FDF0F4'
SER = '#4B5563'

CARDS = {}


def formula(tekst, cvet, fon):
    """Формула плашкой по центру — как в образце (ДЗ 2 юнита 1)."""
    return (f'<div style="background:{fon};border-radius:10px;padding:8px 10px;margin:0 0 10px;'
            f'text-align:center;font-weight:700;color:{cvet};font-size:16px">{tekst}</div>')


TD = 'padding:7px 10px;border-bottom:1px solid #F0ECE6;vertical-align:top'
TH = ('text-align:left;padding:6px 10px;font-size:13px;color:#4B5563;'
      'background:#F7F5F2')


# ══════════════ Unit 4 · ДЗ 2 · Past Continuous ══════════════
telo = (
    '<p style="margin:0 0 10px">Past Continuous — действие <b>шло</b> в какой-то момент '
    'в прошлом: вчера в три часа, в десять утра в воскресенье. Не «сделал», а «был занят этим».</p>'
    + formula('was / were &nbsp;+&nbsp; глагол + -ing', SIN_T, SIN_F)
    + '<table style="width:100%;border-collapse:collapse">'
    + f'<tr><th style="{TH};width:30%">Кто</th><th style="{TH};width:14%">Форма</th>'
      f'<th style="{TH}">Пример</th></tr>'
    + f'<tr><td style="{TD}">I / He / She / It</td>'
      f'<td style="{TD}"><b style="color:{SIN_T}">was</b></td>'
      f'<td style="{TD}">{primer("She was cooking dinner.", "Она готовила ужин.", SIN_T)}</td></tr>'
    + f'<tr><td style="{TD}">You / We / They</td>'
      f'<td style="{TD}"><b style="color:{SIN_T}">were</b></td>'
      f'<td style="{TD}">{primer("They were playing video games.", "Они играли в видеоигры.", SIN_T)}</td></tr>'
    + '</table>'
    + polosa(SIN, 'Отрицание, вопрос и короткий ответ')
    + stroki_fraz([
        ('They <u>weren’t</u> watching TV.', 'Они не смотрели телевизор.'),
        ('<u>Was</u> Dad watching a DVD at eight o’clock?', 'Папа смотрел DVD в восемь часов?'),
        ('— No, he <u>wasn’t</u>. He was reading.', '— Нет. Он читал.'),
        ('<u>Were</u> you shopping at 1 p.m.? — Yes, I <u>was</u>.',
         'Ты была в магазине в час дня? — Да.'),
    ], SIN_T)
    + polosa(SER, '🔎 Слова-маркеры — по ним узнаём это время')
    + chipy(['at 3 p.m. yesterday', 'at 10 a.m. last Sunday', 'at six o’clock',
             'a minute ago', 'last Saturday', 'all day yesterday'], SIN_T, SIN_CH)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                f'<b>-ing</b> у глагола обязательно: <b>They were play</b> ✗ → '
                f'<b style="color:{SIN_T}">They were playing</b> ✓<br>'
                f'<b>was</b> — для одного, <b>were</b> — для нескольких и для <b>you</b>: '
                f'<b>Was you sitting here?</b> ✗ → <b style="color:{SIN_T}">Were you sitting '
                'here?</b> ✓')
)
CARDS[('u4', 'hw2')] = kartochka(SIN, 'Unit 4 · Past Continuous — что происходило в тот момент', telo)


# ══════════════ Unit 4 · ДЗ 3 · when + наречия ══════════════
telo = (
    '<p style="margin:0 0 10px">В одном предложении с <b>when</b> встречаются два времени: '
    'одно действие <b>длилось</b>, а второе <b>вдруг случилось</b> и его прервало.</p>'
    + sravnenie(('Past Continuous — что шло', SIN_T, SIN_F),
                ('Past Simple — что случилось', ZEL_T, ZEL_F), [
        ('Когда говорим',
         'длинное действие, фон:<br>человек был этим занят',
         'короткое действие,<br>оно вмешалось в первое'),
        ('Пример',
         primer('I was reading a book', 'Я читал книгу…', SIN_T),
         primer('when my parents came home.', '…когда родители пришли домой.', ZEL_T)),
        ('Как строится',
         f'<b>was / were</b> + глагол + <b>-ing</b>:<br>'
         f'<b style="color:{SIN_T}">was working, was hopping</b>',
         f'вторая форма глагола:<br><b style="color:{ZEL_T}">flew, found, came, stopped</b>'),
        ('Слова-маркеры<br><span style="font-weight:400">(по ним узнаём время)</span>',
         chipy(['at 3 p.m. yesterday', 'a minute ago', 'all morning'], SIN_T, SIN_CH),
         chipy(['when…', 'suddenly', 'then'], ZEL_T, ZEL_CH)),
    ])
    + polosa(SER, 'Ещё примеры из урока')
    + stroki_fraz([
        ('Doctor Q was working in his lab when Pi flew in.',
         'Доктор Кью работал в лаборатории, когда влетел Пи.'),
        ('I was hopping in the garden when I found this box.',
         'Я прыгал в саду, когда нашёл эту коробку.'),
        ('The blender was mixing the strawberries when it turned off.',
         'Блендер взбивал землянику, когда вдруг выключился.'),
    ], SIN_T)
    + polosa(ORA, '🏃 Наречия: как человек это делал')
    + '<p style="margin:0 0 8px">Наречие отвечает на вопрос «как?» и стоит после глагола. '
      'Делается из прилагательного: <b>careful → carefully</b>, <b>slow → slowly</b>.</p>'
    + chipy(['quickly', 'carefully', 'slowly', 'quietly', 'loudly', 'happily',
             'politely', 'easily', 'fast', 'well', 'badly'], ORA_T, ORA_CH)
    + stroki_fraz([
        ('Grandpa is old. He walks <b>slowly</b>.', 'Дедушка старенький. Он ходит медленно.'),
        ('I was doing the exercise <b>carefully</b>.', 'Я выполнял упражнение внимательно.'),
        ('Dave does his homework <b>easily</b>.', 'Дэйв делает домашку легко.'),
    ], ORA_T)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                f'Три наречия делаются не по правилу: <b>good → '
                f'<b style="color:{ORA_T}">well</b></b>, '
                f'<b>fast → <b style="color:{ORA_T}">fast</b></b> (без -ly), '
                f'<b>bad → <b style="color:{ORA_T}">badly</b></b>.<br>'
                '<b>He runs fastly</b> ✗ &nbsp;·&nbsp; <b>She speaks English good</b> ✗ → '
                f'<b style="color:{ORA_T}">She speaks English well</b> ✓')
)
CARDS[('u4', 'hw3')] = kartochka(ZEL, 'Unit 4 · when: что шло и что случилось. Наречия', telo)


# ══════════════ Unit 4 · ДЗ 4 · Сочувствие и поддержка ══════════════
telo = (
    '<p style="margin:0 0 4px">Фразы урока: как поддержать друга, у которого неприятность. '
    'Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '👀 Замечаем, что друг расстроен')
    + stroki_fraz([
        ('You look upset.', 'Ты выглядишь расстроенным.'),
        ('You look worried.', 'Ты выглядишь встревоженным.'),
    ], ORA_T)
    + polosa(SER, '❓ Спрашиваем, что случилось')
    + stroki_fraz([
        ('What’s wrong?', 'Что не так?'),
        ('What happened?', 'Что случилось?'),
        ('What happened to <i>your arm</i>?', 'Что у тебя с рукой?'),
    ], ORA_T)
    + polosa(ORA, '💬 Рассказываем, что случилось')
    + stroki_fraz([
        ('I was ice skating <i>when I fell over</i>.',
         'Я катался на коньках, когда упал.'),
        ('I was doing my homework when I dropped my calculator.',
         'Я делал домашку и уронил калькулятор.'),
    ], ORA_T)
    + polosa(SER, '🤍 Сочувствуем')
    + stroki_fraz([
        ('I’m so sorry to hear that.', 'Мне очень жаль это слышать.'),
        ('That’s a shame.', 'Как жалко.'),
        ('That’s terrible.', 'Какой ужас.'),
    ], ORA_T)
    + polosa(ORA, '🙋 Предлагаем помощь и отвечаем на предложение')
    + stroki_fraz([
        ('Can I help?', 'Я могу помочь?'),
        ('Why don’t you <i>ask your brother</i>?', 'Может, попросишь брата?'),
        ('— Yes, please. I’d like some help.', '— Да, пожалуйста. Мне нужна помощь.'),
        ('— No, not really. / That’s a good idea. Thanks.',
         '— Да нет, не надо. / Хорошая мысль. Спасибо.'),
    ], ORA_T)
    + podskazka(ORA, ORA_F, '💡', 'Что меняется',
                'Курсивом — слова, которые подставляешь свои: вместо <i>your arm</i> — то, '
                'что случилось у друга.')
)
CARDS[('u4', 'hw4')] = kartochka(ORA, 'Unit 4 · Как поддержать друга и предложить помощь', telo)


# ══════════════ Unit 5 · ДЗ 2 · have to / don’t have to ══════════════
telo = (
    '<p style="margin:0 0 10px">О том, что <b>надо</b> делать — и что делать <b>не обязательно</b>. '
    'Это не запрет: <b>don’t have to</b> значит «можно не делать».</p>'
    + formula('have to / has to &nbsp;+&nbsp; глагол в начальной форме', FIO_T, FIO_F)
    + sravnenie(('have to — так надо', FIO_T, FIO_F),
                ('don’t have to — можно не', ZEL_T, ZEL_F), [
        ('Когда говорим',
         'обязанность, правило,<br>чужое требование',
         'обязанности нет,<br>делать не нужно'),
        ('Пример',
         primer('Gran says I have to stay at home.', 'Бабушка говорит, мне надо остаться дома.', FIO_T),
         primer('I don’t have to go to school on Saturday.',
                'В субботу мне не надо в школу.', ZEL_T)),
        ('Как строится',
         f'<b style="color:{FIO_T}">have to</b> + глагол,<br>'
         f'у <b>he / she / it</b> — <b style="color:{FIO_T}">has to</b>',
         f'<b style="color:{ZEL_T}">don’t have to</b> + глагол,<br>'
         f'у <b>he / she / it</b> — <b style="color:{ZEL_T}">doesn’t have to</b>'),
        ('Слова-маркеры<br><span style="font-weight:400">(формы, которые встретишь)</span>',
         chipy(['have to', 'has to'], FIO_T, FIO_CH),
         chipy(['don’t have to', 'doesn’t have to'], ZEL_T, ZEL_CH)),
    ])
    + polosa(FIO, 'Вопрос и короткий ответ')
    + stroki_fraz([
        ('<u>Do</u> you have to see a doctor? — No, I <u>don’t</u>.',
         'Тебе надо к врачу? — Нет.'),
        ('<u>Does</u> Karen have to see the dentist? — Yes, she <u>does</u>.',
         'Карен надо к стоматологу? — Да.'),
        ('Do they have to do any homework today? — Yes, they do.',
         'Им надо делать домашку сегодня? — Да.'),
    ], FIO_T)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                f'С <b>he / she / it</b> — только <b style="color:{FIO_T}">has to</b>: '
                f'<b>He have to go</b> ✗ → <b style="color:{FIO_T}">He has to go</b> ✓<br>'
                'В вопросе и отрицании остаётся <b>have to</b>, а форму берёт на себя '
                '<b>do / does</b>: <b>Does she has to…</b> ✗ → '
                f'<b style="color:{FIO_T}">Does she have to…</b> ✓')
)
CARDS[('u5', 'hw2')] = kartochka(FIO, 'Unit 5 · have to и don’t have to', telo)


# ══════════════ Unit 5 · ДЗ 3 · should / shouldn’t ══════════════
telo = (
    '<p style="margin:0 0 10px">Совет: что человеку <b>стоит</b> сделать, а чего <b>лучше не</b>. '
    'Это не приказ, а дружеская подсказка.</p>'
    + formula('should / shouldn’t &nbsp;+&nbsp; глагол без to', ZEL_T, ZEL_F)
    + sravnenie(('should — советуем сделать', ZEL_T, ZEL_F),
                ('shouldn’t — советуем не делать', ORA_T, ORA_F), [
        ('Когда говорим',
         'так будет лучше,<br>это хорошая мысль',
         'так делать не стоит,<br>станет хуже'),
        ('Пример',
         primer('You should read this book. It’s great.',
                'Тебе стоит прочитать эту книгу. Она классная.', ZEL_T),
         primer('David has got a broken arm. He shouldn’t play football.',
                'У Дэвида сломана рука. Ему не стоит играть в футбол.', ORA_T)),
        ('Как строится',
         f'<b style="color:{ZEL_T}">should</b> + глагол без <b>to</b>,<br>'
         'форма одна для всех: <b>I / he / we should</b>',
         f'<b style="color:{ORA_T}">shouldn’t</b> + глагол без <b>to</b><br>'
         '(это короткое <b>should not</b>)'),
        ('Слова-маркеры<br><span style="font-weight:400">(так начинают совет)</span>',
         chipy(['You should…', 'I think you should…', 'Why don’t you…?'], ZEL_T, ZEL_CH),
         chipy(['You shouldn’t…', 'I don’t think you should…'], ORA_T, ORA_CH)),
    ])
    + polosa(ZEL, 'Вопрос и короткий ответ')
    + stroki_fraz([
        ('<u>Should</u> I make you some soup? — No, thanks.',
         'Сварить тебе супа? — Нет, спасибо.'),
        ('Should I drink some tea with honey? — Yes, you <u>should</u>.',
         'Мне выпить чая с мёдом? — Да, стоит.'),
        ('Should we go to bed? — It’s 11.30 p.m. Yes, we should.',
         'Нам пора спать? — Половина двенадцатого. Да, пора.'),
    ], ZEL_T)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                f'После <b>should</b> нет ни <b>to</b>, ни <b>-s</b>: '
                f'<b>You should to go</b> ✗ &nbsp;·&nbsp; <b>She shoulds go</b> ✗ → '
                f'<b style="color:{ZEL_T}">She should go</b> ✓<br>'
                f'<b>shouldn’t</b> — совет, а не запрет; «можно не делать» — это '
                f'<b>don’t have to</b> из прошлой домашки.')
)
CARDS[('u5', 'hw3')] = kartochka(ZEL, 'Unit 5 · should и shouldn’t — как дать совет', telo)


# ══════════════ Unit 5 · ДЗ 4 · Что случилось и совет ══════════════
telo = (
    '<p style="margin:0 0 4px">Фразы урока: как спросить о самочувствии и что ответить. '
    'Послушай запись и повтори вслух.</p>'
    + polosa(ORA, '❓ Спрашиваем, что случилось')
    + stroki_fraz([
        ('What’s the matter?', 'Что случилось?'),
        ('What’s wrong?', 'Что не так?'),
    ], ORA_T)
    + polosa(SER, '🤒 Отвечаем, как себя чувствуем')
    + stroki_fraz([
        ('I don’t feel very well.', 'Я неважно себя чувствую.'),
        ('I feel terrible.', 'Мне очень плохо.'),
        ('I’ve got <i>a headache</i>.', 'У меня болит голова.'),
        ('I’ve got <i>a cut</i>. / I’ve got <i>a burn</i>.', 'У меня порез. / У меня ожог.'),
    ], ORA_T)
    + polosa(ORA, '💡 Даём совет — двумя способами')
    + stroki_fraz([
        ('I think you should <i>see the dentist</i>.', 'Думаю, тебе стоит пойти к стоматологу.'),
        ('You should put <i>cream</i> on them.', 'Тебе стоит намазать их кремом.'),
        ('Why don’t you <i>take a painkiller</i>?', 'Может, выпьешь обезболивающее?'),
        ('Why don’t you <i>put some ice on it</i>?', 'Может, приложишь лёд?'),
    ], ORA_T)
    + polosa(SER, '🗣️ Соглашаемся с советом')
    + stroki_fraz([
        ('Yes, you’re right.', 'Да, ты прав.'),
        ('Yes, that’s a good idea.', 'Да, хорошая мысль.'),
    ], ORA_T)
    + polosa(SER, '🔎 Слова, по которым узнаём эти фразы')
    + chipy(['matter', 'wrong', 'terrible', 'well', 'should', 'why don’t you', 'right', 'idea'],
            ORA_T, ORA_CH)
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После <b>Why don’t you</b> глагол стоит в начальной форме, без <b>to</b> и '
                'без <b>-s</b>: <b>Why don’t you to lie down?</b> ✗ → '
                f'<b style="color:{ORA_T}">Why don’t you lie down?</b> ✓')
)
CARDS[('u5', 'hw4')] = kartochka(ORA, 'Unit 5 · Что случилось и какой дать совет', telo)


# ─────────────────────── запись json ───────────────────────
PORYADOK = [('u4', 'hw2'), ('u4', 'hw3'), ('u4', 'hw4'),
            ('u5', 'hw2'), ('u5', 'hw3'), ('u5', 'hw4')]

out = pathlib.Path('builds/gg3/tablichki')
data = {f'{u}:{hw}': CARDS[(u, hw)] for u, hw in PORYADOK}
(out / 'u4_u5_v2.json').write_text(json.dumps(data, ensure_ascii=False, indent=1),
                                   encoding='utf-8')

PODPIS = {
    'u4:hw2': 'Юнит 4, ДЗ 2 · Past Continuous',
    'u4:hw3': 'Юнит 4, ДЗ 3 · when: Past Simple и Past Continuous, наречия',
    'u4:hw4': 'Юнит 4, ДЗ 4 · Сочувствие и поддержка',
    'u5:hw2': 'Юнит 5, ДЗ 2 · have to / don’t have to',
    'u5:hw3': 'Юнит 5, ДЗ 3 · should / shouldn’t',
    'u5:hw4': 'Юнит 5, ДЗ 4 · «Что случилось?» и совет',
}
PREV = ('<!doctype html><meta charset="utf-8">'
        '<title>Таблички GG3 — юниты 4 и 5</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 4px">Таблички Go Getter 3 — юниты 4 и 5</h1>'
        '<p style="color:#6B7280;font-size:14px;margin:0 0 18px">Оформление как в юните 1: '
        'у каждой строки своя подпись, слова-маркеры — плашками, пример отдельной строкой.</p>')
for k in PODPIS:
    PREV += (f'<h2 style="font-size:14px;color:#B4530F;margin:24px 0 8px">{PODPIS[k]}</h2>'
             + data[k])
PREV += '</body>'
(out / 'preview_u4_u5_v2.html').write_text(PREV, encoding='utf-8')

print('карточек:', len(data), '·', ', '.join(data))
