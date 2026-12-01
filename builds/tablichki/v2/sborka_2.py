# -*- coding: utf-8 -*-
"""Кусок 2: 14 табличек Go Getter 1 и 2 в новом оформлении (решение Анны 01.12.2026).

Содержание не меняется — те же английские фразы, переводы, правила и примеры.
Меняется каркас: подпись слева у каждой строки, слова-маркеры плашками,
пример отдельной строкой, формула плашкой по центру, подзаголовки полосой.
"""
import json, pathlib, sys

sys.path.insert(0, '/home/user/classroom/builds/tablichki')
from stil2 import (kartochka, chipy, primer, sravnenie, polosa, stroki_fraz,
                   podskazka, RU, LINIYA, PODPIS_FON)

# ── палитра ──────────────────────────────────────────────────────────────
ORA, ORA_F, ORA_T, ORA_C = '#E8732A', '#FFF6EF', '#B4530F', '#FBE4D3'
ZEL, ZEL_F, ZEL_T, ZEL_C = '#2E9E6B', '#F1FAF5', '#1B6B49', '#DCF0E6'
SIN, SIN_F, SIN_T, SIN_C = '#2F6FB8', '#F2F7FC', '#1F4E7A', '#DCE9F7'
FIO, FIO_F, FIO_T, FIO_C = '#7B3AEB', '#F3EFFE', '#5B2BBF', '#E7DEFC'
MAL, MAL_F, MAL_T, MAL_C = '#D64C8D', '#FDF0F7', '#A82E67', '#FADCEA'
ROZ, ROZ_F = '#D94A77', '#FDF0F4'
SER = '#4B5563'

CARDS = {}


# ── свои кирпичики ───────────────────────────────────────────────────────
def formula(tekst, cvet_t, fon):
    """Формула отдельной плашкой по центру."""
    return (f'<div style="background:{fon};border-radius:10px;padding:9px 10px;'
            f'margin:0 0 10px;text-align:center;font-weight:700;color:{cvet_t};'
            f'font-size:16px">{tekst}</div>')


def stroki_s_podpisyu(stroki, fon='#fff', shirina='21%'):
    """Строки с подписью в узкой левой колонке: [(подпись, содержимое)]."""
    td = f'padding:8px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
    out = ['<table style="width:100%;border-collapse:collapse;table-layout:fixed">']
    for podpis, telo in stroki:
        out.append(
            f'<tr><td style="{td};width:{shirina};background:{PODPIS_FON};color:{SER};'
            f'font-size:13px;font-weight:700">{podpis}</td>'
            f'<td style="{td};background:{fon}">{telo}</td></tr>')
    out.append('</table>')
    return ''.join(out)


def markery(zagolovok, slova, cvet_t, cvet_c):
    return polosa(SER, '🔎 Слова-маркеры — ' + zagolovok) + chipy(slova, cvet_t, cvet_c)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 5 · ДЗ 3 — вопросы с CAN и короткие ответы
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 10px">Чтобы задать вопрос с CAN — ставим CAN ПЕРЕД '
    'подлежащим. В коротком ответе главный глагол НЕ повторяем!</p>'
    + formula('❓ CAN + subject + infinitive ?', ORA_T, ORA_F)
    + sravnenie(('❓ Общий вопрос', ORA_T, ORA_F), ('🔁 Вопрос со What', ORA_T, ORA_F), [
        ('Как строится',
         '<b>CAN + subject + infinitive ?</b>',
         '<b>What CAN + subject + do ?</b>'),
        ('Пример',
         primer('Can you swim?', '— Ты умеешь плавать?', ORA_T),
         primer('What can Superdug do?', '— Что умеет Суперпёс?', ORA_T)),
        ('Короткий ответ',
         primer('Yes, I can!', '— Да!', ORA_T),
         primer('He can run!', '— Он умеет бегать!', ORA_T)),
    ])
    + polosa(ORA, '✅ Короткие ответы — все лица одинаково')
    + stroki_s_podpisyu([
        ('Да', '✅ <b>Yes, I / you / he / she / it / we / they&nbsp; can.</b>'),
        ('Нет', '❌ <b>No, I / you / he / she / it / we / they&nbsp; can\'t.</b>'),
    ], ORA_F)
    + podskazka(ZEL, ZEL_F, '💡', 'Короткий ответ',
                f'"Can she swim?" → "Yes, she <b style="color:{ZEL_T}">CAN</b>!" — '
                f'<span style="color:{RU}">главный глагол (swim) не повторяем.</span>')
    + polosa(ORA, '📝 Примеры')
    + stroki_fraz([
        ('✅ <b>Can you swim?</b> — <b>Yes, I can!</b>', '— Ты умеешь плавать? — Да!'),
        ('✅ <b>Can he fly?</b> — <b>No, he can\'t!</b>', '— Он умеет летать? — Нет!'),
        ('✅ <b>Can they cook?</b> — <b>Yes, they can!</b>', '— Они умеют готовить? — Да!'),
        ('✅ <b>What can Superdug do?</b> — <b>He can run!</b>',
         '— Что умеет Суперпёс? — Он умеет бегать!'),
    ], ORA_T)
)
CARDS['29abc5db-36f7-48e8-aa74-9c5688b69e42'] = kartochka(
    '#E8732A', 'Unit 5 Can questions &amp; short answers', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 5 · ДЗ 4 — предлагаем, соглашаемся, отказываемся
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 4px">Фразы урока. Слева — что мы делаем этой фразой.</p>'
    + polosa(MAL, '💡 Предлагаем')
    + stroki_s_podpisyu([
        ('Предложение', primer('→ Let&#39;s go ice-skating!',
                               'Давай пойдём кататься на коньках!', MAL_T)),
        ('Предложение', primer('→ We can go to the park.',
                               'Мы можем пойти в парк!', MAL_T)),
    ], MAL_F)
    + polosa('#1B793E', '✅ Соглашаемся')
    + stroki_fraz([
        ('😄 I agree!', 'Согласен(на)!'),
        ('😄 Great idea!', 'Отличная идея!'),
        ('😄 Let&#39;s do that!', 'Давай так и сделаем!'),
    ], '#1B793E')
    + polosa('#6B4CC4', '🤔 Сомневаемся / Отказываемся')
    + stroki_fraz([
        ('😕 I&#39;m not sure…', 'Я не уверен(а)…'),
        ('😕 It&#39;s not a good idea.', 'Это не очень хорошая идея.'),
    ], '#6B4CC4')
    + polosa(MAL, '💛 Предлагаем помощь')
    + stroki_fraz([
        ('✓ No problem, I can teach you!', 'Не проблема — я могу тебя научить!'),
    ], MAL_T)
    + markery('по ним узнаём предложение', ["Let's…", 'We can…'], MAL_T, MAL_C)
)
CARDS['563e1a4c-33e8-4f4c-aeea-bf7dbdd553c1'] = kartochka(
    '#D64C8D', 'Unit 5 · Making Suggestions', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 6 · ДЗ 2 — Present Simple, утверждение
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 10px">Используем Present Simple для регулярных действий.</p>'
    + sravnenie(('I / You / We / They', ORA_T, ORA_F), ('He / She / It', ORA_T, '#FFF8EF'), [
        ('Когда говорим', 'про регулярные действия', 'про регулярные действия'),
        ('Как строится',
         '<b>I / You / We / They &nbsp;+&nbsp; VERB</b><br>'
         '<span style="color:#6B7280;font-size:14px">глагол не меняется</span>',
         '<b>He / She / It &nbsp;+&nbsp; VERB + s / es / ies</b><br>'
         '<span style="color:#6B7280;font-size:14px">добавляем -s/-es/-ies</span>'),
        ('Пример',
         f'<i style="color:{ORA_T}">I listen. We walk. They watch.</i>',
         f'<i style="color:{ORA_T}">She listens. He goes. She studies.</i>'),
    ])
    + podskazka('#E8A33D', '#FFFBEB', '⚠️', 'Важно!',
                'watch → watches · go → goes · study → studies')
    + polosa(ORA, '📝 Примеры')
    + stroki_fraz([
        ('✅ I get up early.', 'Я встаю рано.'),
        ('✅ She makes pancakes.', 'Она делает блинчики.'),
        ('✅ He listens to classical music.', 'Он слушает классическую музыку.'),
        ('✅ We walk to school.', 'Мы идём в школу пешком.'),
        ('✅ They never tidy their room.', 'Они никогда не убирают комнату.'),
    ], ORA_T)
)
CARDS['b33e1422-acde-4692-9d33-3f256bb69518'] = kartochka(
    '#C65F02', 'Unit 6 Present Simple (Affirmative)', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 6 · ДЗ 3 — слова частотности
# ════════════════════════════════════════════════════════════════════════
shkala = (
    '<table style="width:100%;border-collapse:collapse;table-layout:fixed">'
    '<tr>'
    '<td style="padding:4px;width:20%"><div style="background:#EAF0FB;'
    'border:1px solid #2F6FB8;border-radius:10px;padding:8px 6px;text-align:center">'
    '<span style="font-size:12px;color:#2F6FB8">0%</span><br>'
    '<b style="color:#2F6FB8">never</b></div></td>'
    '<td style="padding:4px;width:20%"><div style="background:#FBEAF2;'
    'border:1px solid #D94A77;border-radius:10px;padding:8px 6px;text-align:center">'
    '<span style="font-size:12px;color:#D94A77">25%</span><br>'
    '<b style="color:#D94A77">sometimes</b></div></td>'
    '<td style="padding:4px;width:20%"><div style="background:#EAF7F0;'
    'border:1px solid #2E9E6B;border-radius:10px;padding:8px 6px;text-align:center">'
    '<span style="font-size:12px;color:#2E9E6B">50%</span><br>'
    '<b style="color:#2E9E6B">often</b></div></td>'
    '<td style="padding:4px;width:20%"><div style="background:#FDF6E3;'
    'border:1px solid #C8911B;border-radius:10px;padding:8px 6px;text-align:center">'
    '<span style="font-size:12px;color:#C8911B">75%</span><br>'
    '<b style="color:#C8911B">usually</b></div></td>'
    '<td style="padding:4px;width:20%"><div style="background:#B4530F;color:#fff;'
    'border-radius:10px;padding:8px 6px;text-align:center">'
    '<span style="font-size:12px">100%</span><br><b>always</b></div></td>'
    '</tr></table>'
)
telo = (
    '<p style="margin:0 0 10px">Слова частотности говорят, КАК ЧАСТО что-то '
    'происходит.</p>'
    + polosa(SER, '🔎 Слова-маркеры — как часто это бывает')
    + shkala
    + sravnenie(('⚡ Обычный глагол', ORA_T, '#FDF3E7'),
                ('⚡ Глагол to be', ORA_T, '#FDF3E7'), [
        ('Куда ставим', 'ПЕРЕД глаголом', 'ПОСЛЕ него'),
        ('Пример',
         f'<b>I&nbsp; <span style="color:#B4530F">always</span>&nbsp; get up&nbsp; at 7.</b>',
         f'<b>She&nbsp; is&nbsp; <span style="color:#B4530F">often</span>&nbsp; late.</b>'),
    ])
    + polosa('#B4530F', '📝 Примеры')
    + stroki_fraz([
        ('✅ I <span style="color:#B4530F">always</span> have breakfast.',
         '— Я всегда завтракаю.'),
        ('✅ She <span style="color:#B4530F">usually</span> goes to school by bus.',
         '— Она обычно едет на автобусе.'),
        ('✅ He <span style="color:#B4530F">sometimes</span> watches TV.',
         '— Он иногда смотрит телевизор.'),
        ('✅ They <span style="color:#B4530F">never</span> tidy their room.',
         '— Они никогда не убирают комнату.'),
        ('✅ I am <span style="color:#B4530F">often</span> busy on Fridays.',
         '— Я часто занят по пятницам.'),
    ], '#B4530F')
)
CARDS['413dfb96-4ec6-446d-89eb-f223ad4a1d8b'] = kartochka(
    '#B4530F', 'Unit 6 Adverbs of Frequency', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 6 · ДЗ 4 — который час
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 4px">Фразы урока. Слева — о чём строка.</p>'
    + polosa(FIO, '💬 Спрашиваем время')
    + stroki_s_podpisyu([
        ('Вопрос', primer('What time is it?', 'Который час?', FIO_T)),
        ('Вопрос', primer('What time is the film?', 'Когда начинается фильм?', FIO_T)),
    ], FIO_F)
    + polosa(FIO, '🕓 Говорим время')
    + stroki_s_podpisyu([
        ('ровно', primer('It&#39;s four o&#39;clock.', 'Четыре часа ровно (4:00)', FIO_T)),
        ('минуты ПОСЛЕ',
         primer('It&#39;s ten past four.', 'Десять минут пятого (4:10)', FIO_T)),
        ('минуты ПОСЛЕ',
         primer('It&#39;s quarter past four.', 'Четверть пятого (4:15)', FIO_T)),
        ('половина', primer('It&#39;s half past four.', 'Половина пятого (4:30)', FIO_T)),
        ('минуты ДО',
         primer('It&#39;s quarter to five.', 'Без четверти пять (4:45)', FIO_T)),
        ('минуты ДО', primer('It&#39;s ten to five.', 'Без десяти пять (4:50)', FIO_T)),
        ('во сколько', primer('It&#39;s at four o&#39;clock.', 'В четыре часа.', FIO_T)),
    ], FIO_F, '27%')
    + markery('по ним узнаём, до или после половины',
              ['past', 'to', "o'clock", 'quarter', 'half'], FIO_T, FIO_C)
    + podskazka(FIO, FIO_F, '📌', 'Как не перепутать',
                '<b>PAST</b> = до 30 минут (после): 10 past 4 = 4:10<br>'
                '<b>TO</b> = после 30 минут (до): 10 to 5 = 4:50')
)
CARDS['80ad3315-e002-4fcd-be81-93fda0b52b6e'] = kartochka(
    '#7B3AEB', 'Unit 6 · Telling the Time', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 7 · ДЗ 2 — Present Simple, отрицание
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 10px">Чтобы сказать, что кто-то НЕ делает что-то, используй '
    '<b style="color:#C23A1E">DON\'T</b> или <b style="color:#C23A1E">DOESN\'T</b> + '
    'глагол (<span style="color:#C23A6B">без окончания</span>).</p>'
    + sravnenie(('DON\'T', '#fff', '#E08A3C'), ('DOESN\'T', '#fff', '#B4530F'), [
        ('Кто', '<b style="color:#fff">I / You / We / They</b>',
         '<b style="color:#fff">He / She / It</b>'),
        ('Как строится',
         '<b style="color:#fff">I / You / We / They&nbsp; + &nbsp;DON\'T&nbsp; + verb</b>',
         '<b style="color:#fff">He / She / It&nbsp; + &nbsp;DOESN\'T&nbsp; + verb</b>'),
        ('Пример',
         '<b style="color:#fff">I don\'t get up early.</b><br>'
         '<span style="color:#FFF2E4;font-size:14px">Я не встаю рано.</span>',
         '<b style="color:#fff">He doesn\'t like cats.</b><br>'
         '<span style="color:#FFEDDC;font-size:14px">Ему не нравятся кошки.</span>'),
    ])
    + podskazka(ROZ, ROZ_F, '⚠️', 'После doesn\'t — глагол БЕЗ окончания -s!',
                '<span style="color:#C23A1E">She doesn\'t likeS ✗</span> → '
                '<span style="color:#1F6F45">She doesn\'t like ✓</span>')
    + polosa('#D2702A', '📝 Примеры')
    + stroki_fraz([
        ('✅ I don\'t get up early.', 'Я не встаю рано.'),
        ('✅ They don\'t eat a lot.', 'Они не едят много.'),
        ('✅ We don\'t live in London.', 'Мы не живём в Лондоне.'),
        ('✅ She doesn\'t go to school at weekends.', 'Она не ходит в школу по выходным.'),
        ('✅ He doesn\'t like cats.', 'Ему не нравятся кошки.'),
    ], '#B4530F')
)
CARDS['2ce1c561-8c7c-4e18-bace-de7b2ec136c8'] = kartochka(
    '#D2702A', '✏️ Present Simple — Negative', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 7 · ДЗ 3 — Present Simple, вопрос
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 10px">Чтобы задать вопрос, поставь '
    '<b style="color:#C2185B">DO</b> или <b style="color:#C2185B">DOES</b> ПЕРЕД '
    'подлежащим. Глагол — без -s!</p>'
    + sravnenie(('DO', '#fff', '#E17B20'), ('DOES', '#fff', '#B45309'), [
        ('Кто', '<b style="color:#fff">I / You / We / They</b>',
         '<b style="color:#fff">He / She / It</b>'),
        ('Как строится',
         '<b style="color:#fff">DO + I / You / We / They + verb?</b>',
         '<b style="color:#fff">DOES + He / She / It + verb?</b>'),
        ('Пример',
         '<b style="color:#fff">Do you sing?</b><br>'
         '<span style="color:#FFF2E4;font-size:14px">Ты поёшь?</span>',
         '<b style="color:#fff">Does he have piano lessons?</b><br>'
         '<span style="color:#FFEDDC;font-size:14px">У него есть уроки фортепиано?</span>'),
        ('Краткий ответ',
         '<b style="color:#fff">Yes, I do. / No, I don&#39;t.</b>',
         '<b style="color:#fff">Yes, he does. / No, he doesn&#39;t.</b>'),
    ])
    + podskazka('#E17B20', '#FFFBEB', '💡', 'Краткие ответы',
                '<b style="color:#1B793E">Yes, I do.</b> / '
                '<b style="color:#C2185B">No, I don&#39;t.</b> &nbsp;·&nbsp; '
                '<b style="color:#1B793E">Yes, he does.</b> / '
                '<b style="color:#C2185B">No, he doesn&#39;t.</b>')
    + polosa('#B4530F', '📝 Примеры')
    + stroki_fraz([
        ('✅ Do you sing?', 'Ты поёшь?'),
        ('✅ Does he have piano lessons?', 'У него есть уроки фортепиано?'),
        ('✅ Do they work together?', 'Они работают вместе?'),
        ('✅ Does Kit visit you at weekends?', 'Кит навещает тебя по выходным?'),
        ('✅ Do lions sleep all day?', 'Львы спят весь день?'),
    ], '#B4530F')
)
CARDS['98c00948-5665-4f6d-805c-e9107707f0af'] = kartochka(
    '#E17B20', '❓ Present Simple — Questions', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 7 · ДЗ 4 — покупаем билет
# ════════════════════════════════════════════════════════════════════════
def replika(rol, cvet_znachka, fon, en, ru):
    td = f'padding:8px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
    return (f'<tr><td style="{td};width:27%;background:{PODPIS_FON};color:{SER};'
            f'font-size:13px;font-weight:700">'
            f'<span style="display:inline-block;background:{cvet_znachka};color:#fff;'
            f'border-radius:6px;padding:1px 7px;margin-right:5px">{rol[0]}</span>'
            f'{rol[1]}</td>'
            f'<td style="{td};background:{fon}"><b style="color:{FIO}">{en}</b>'
            f'<div style="color:{RU};font-size:14px">{ru}</div></td></tr>')


dialog = (
    '<table style="width:100%;border-collapse:collapse;table-layout:fixed">'
    + replika(('A', 'кассир'), '#C94B9B', '#FDF0F8',
              'Can I help you?', 'Чем могу помочь?')
    + replika(('B', 'покупатель'), '#7B3AEB', '#F3EEFD',
              'Can I have one ticket to the zoo, please?',
              'Можно один билет в зоопарк, пожалуйста?')
    + replika(('A', 'кассир'), '#C94B9B', '#FDF0F8',
              'That&#39;s £18.50, please.', 'С вас 18 фунтов 50 пенсов.')
    + replika(('B', 'покупатель'), '#7B3AEB', '#F3EEFD',
              'Here you are.', 'Пожалуйста. (подаёте деньги)')
    + replika(('A', 'кассир'), '#C94B9B', '#FDF0F8',
              'Here&#39;s your ticket.', 'Вот ваш билет.')
    + replika(('B', 'покупатель'), '#7B3AEB', '#F3EEFD',
              'Thanks.', 'Спасибо.')
    + '</table>'
)
telo = (
    '<p style="margin:0 0 4px">Диалог у кассы. Слева — кто говорит.</p>'
    + polosa(FIO, '🎫 Разговор у кассы')
    + dialog
    + markery('фразы, по которым узнаём покупку билета',
              ['Can I help you?', 'Can I have…, please?', "That's £…", 'Here you are.'],
              FIO_T, FIO_C)
    + podskazka(FIO, FIO_F, '📌', 'Кто есть кто',
                'A = кассир (Attendant) · B = покупатель (Visitor)')
)
CARDS['90121cdc-b251-465b-8ad7-83318f6f2cd2'] = kartochka(
    '#7B3AEB', '🎫 Buying a Ticket', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 8 · ДЗ 1 — спорт и глаголы do / go / play
# ════════════════════════════════════════════════════════════════════════
SPORT = [('🏸', 'badminton', 'бадминтон'), ('🏀', 'basketball', 'баскетбол'),
         ('🚴', 'cycling', 'езда на велосипеде'), ('⚽', 'football', 'футбол'),
         ('🏒', 'hockey', 'хоккей'), ('⛸️', 'ice-skating', 'коньки'),
         ('🛼', 'roller skating', 'ролики'), ('⛵', 'sailing', 'парусный спорт'),
         ('🛹', 'skateboarding', 'скейтборд'), ('⛷️', 'skiing', 'лыжный спорт'),
         ('🏊', 'swimming', 'плавание'), ('🏓', 'table tennis', 'настольный теннис'),
         ('🥋', 'taekwondo', 'тхэквондо'), ('🎾', 'tennis', 'теннис'),
         ('🏐', 'volleyball', 'волейбол'), ('🏄', 'windsurfing', 'виндсёрфинг')]
kletki = []
for znak, en, ru in SPORT:
    kletki.append(
        '<td style="padding:5px;vertical-align:top;width:50%">'
        f'<div style="background:#F2FAF5;border:1px solid #CFE8DA;border-radius:10px;'
        f'padding:7px 10px">{znak} <b style="color:{ZEL_T}">{en}</b><br>'
        f'<span style="color:{RU};font-size:14px">{ru}</span></div></td>')
setka = ('<table style="width:100%;border-collapse:collapse;table-layout:fixed">'
         + ''.join('<tr>' + kletki[i] + kletki[i + 1] + '</tr>'
                   for i in range(0, len(kletki), 2))
         + '</table>')

glagoly = stroki_s_podpisyu([
    ('<span style="display:inline-block;background:#E8821E;color:#fff;border-radius:7px;'
     'padding:2px 10px">DO</span>',
     chipy(['taekwondo', 'exercise'], '#A4560C', '#FDF0E0')),
    ('<span style="display:inline-block;background:#2F6FB8;color:#fff;border-radius:7px;'
     'padding:2px 10px">GO</span>',
     chipy(['swimming', 'cycling', 'skiing', 'sailing', 'skateboarding',
            'ice-skating', 'roller skating', 'windsurfing'], SIN_T, SIN_C)),
    ('<span style="display:inline-block;background:#2E9E6B;color:#fff;border-radius:7px;'
     'padding:2px 10px">PLAY</span>',
     chipy(['basketball', 'football', 'hockey', 'volleyball', 'tennis', 'badminton',
            'table tennis'], ZEL_T, ZEL_C)),
], '#fff', '17%')

telo = (
    '<p style="margin:0 0 4px">Слова урока и глагол, с которым каждое из них стоит.</p>'
    + polosa(ZEL, '🏅 Виды спорта')
    + setka
    + polosa(SER, '🔎 С каким глаголом — по нему и узнаём вид спорта')
    + glagoly
)
CARDS['ad529d68-e79c-4ed2-9141-182186343387'] = kartochka(
    '#2E9E6B', '📚 Unit 8 Спорт', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 8 · ДЗ 2 — love / like / hate + -ING
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 10px">После глаголов <b style="color:#C2185B">love</b> '
    '(любить), <b style="color:#C2185B">like</b> (нравиться), '
    '<b style="color:#C2185B">hate</b> (ненавидеть) следующий глагол всегда стоит с '
    'окончанием <b style="color:#C2185B">-ING</b>.</p>'
    + formula('Subject + love / like / hate / don&#39;t like + verb + <u>ING</u>',
              '#B4530F', '#FFF6EF')
    + stroki_s_podpisyu([
        ('Когда говорим', 'когда рассказываем, что нам нравится и что не нравится'),
        ('Слова-маркеры', chipy(['love', 'like', 'hate', "don't like"],
                                '#C2185B', '#FBE3EC')),
        ('Что с глаголом после них',
         'ставим с окончанием <b style="color:#1B793E">-ING</b>'),
    ], '#fff', '27%')
    + podskazka(ROZ, ROZ_F, '⚠️', 'НИКОГДА',
                '&quot;I love swim&quot; → <b>Только: &quot;I love swimm-ING&quot;</b>')
    + polosa('#B4530F', '📝 Примеры')
    + stroki_fraz([
        ('✅ I love swimming.', '— Я обожаю плавать.'),
        ('✅ She likes playing football.', '— Ей нравится играть в футбол.'),
        ('✅ He hates cycling.', '— Он терпеть не может езду на велосипеде.'),
        ('✅ We don&#39;t like doing taekwondo.', '— Нам не нравится тхэквондо.'),
        ('✅ Do you like skating?', '— Тебе нравится кататься?'),
    ], '#B4530F')
)
CARDS['3345accd-fbd7-430b-8731-65d8b20ec193'] = kartochka(
    '#D37218', '📖 love / like / hate + -ING', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 8 · ДЗ 3 — вопросительные слова
# ════════════════════════════════════════════════════════════════════════
SLOVA = [('WHERE', 'где? / куда?', 'Where do you live?', 'Где ты живёшь?'),
         ('WHO', 'кто?', 'Who is your hero?', 'Кто твой герой?'),
         ('WHAT', 'что? / какой?', 'What sport do you like?',
          'Какой спорт тебе нравится?'),
         ('WHEN', 'когда?', 'When is your birthday?', 'Когда твой день рождения?'),
         ('HOW MANY', 'сколько?', 'How many sisters have you got?',
          'Сколько у тебя сестёр?'),
         ('WHOSE', 'чей? / чья?', 'Whose bike is this?', 'Чей это велосипед?')]
td = f'padding:8px 10px;border-bottom:1px solid {LINIYA};vertical-align:top'
stroki = []
for slovo, perevod, en, ru in SLOVA:
    stroki.append(
        f'<tr><td style="{td};width:27%;background:#D37218;color:#fff;font-weight:700;'
        f'text-align:center">{slovo}<br>'
        f'<span style="font-size:13px;font-weight:400">{perevod}</span></td>'
        f'<td style="{td};background:#FFF8EF">{primer(en, ru, "#D37218")}</td></tr>')
tabl = ('<table style="width:100%;border-collapse:collapse;table-layout:fixed">'
        + ''.join(stroki) + '</table>')
telo = (
    '<p style="margin:0 0 4px">Слева — вопросительное слово и что оно значит, справа — '
    'пример вопроса.</p>'
    + polosa('#D37218', '❓ Вопросительные слова')
    + tabl
    + markery('по ним узнаём, о чём спрашивают',
              ['Where', 'Who', 'What', 'When', 'How many', 'Whose'],
              '#B4530F', '#FBE4D3')
)
CARDS['68aadfa8-8cd9-4f38-821d-f249140b05ae'] = kartochka(
    '#D37218', '📖 вопросительные слова', telo)


# ════════════════════════════════════════════════════════════════════════
# GG1 · Unit 8 · ДЗ 4 — погода
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 4px">Фразы урока. Слева — о чём строка.</p>'
    + polosa('#C52F80', '💬 Спрашиваем о погоде')
    + stroki_s_podpisyu([
        ('Вопрос', primer('What&#39;s the weather like?',
                          'Какая погода? / Как погода?', '#C52F80')),
    ], MAL_F)
    + polosa('#C52F80', '🌦️ Отвечаем — какая погода')
    + stroki_s_podpisyu([
        ('что на небе',
         primer('It&#39;s sunny 🌞 / cloudy ⛅ / rainy 🌧️',
                'Солнечно / Облачно / Дождливо', '#C52F80')),
        ('снег и ветер',
         primer('It&#39;s snowy ❄️ / windy 🌬️', 'Снежно / Ветрено', '#C52F80')),
        ('тепло или холодно',
         primer('It&#39;s hot 🌡️ / cold 🥶 / warm 🌤️',
                'Жарко / Холодно / Тепло', '#C52F80')),
    ], MAL_F, '27%')
    + polosa('#C52F80', '🗣️ Отзываемся на погоду')
    + stroki_fraz([
        ('💬 That&#39;s a pity!', 'Жаль! (Как жаль!)'),
        ('💬 I hope it&#39;s sunny tomorrow.', 'Надеюсь, завтра будет солнечно.'),
    ], '#C52F80')
    + markery('слова о погоде',
              ['sunny', 'cloudy', 'rainy', 'snowy', 'windy', 'hot', 'cold', 'warm'],
              '#A82E67', MAL_C)
)
CARDS['5fa58e45-f4f8-4c2d-8031-5f1458c3d376'] = kartochka(
    '#C52F80', '💬 погода (Weather)', telo)


# ════════════════════════════════════════════════════════════════════════
# GG2 · Unit 1 · ДЗ 2 — Present Simple
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 10px"><b>Давай вспомним правило с урока.</b> Present Simple — '
    'про то, что происходит <b>регулярно</b>: каждый день, по понедельникам, всегда.</p>'
    + sravnenie(('I / You / We / They', SIN_T, SIN_F), ('He / She / It', SIN_T, SIN_F), [
        ('Когда говорим', 'каждый день, по понедельникам, всегда',
         'каждый день, по понедельникам, всегда'),
        ('Как строится', '<b>listen</b> — глагол без изменений',
         '<b>listen<u>s</u></b> — добавляем <b>-s</b>'),
        ('Пример', primer('I listen to music.', 'Я слушаю музыку.', SIN_T),
         primer('He listens to music.', 'Он слушает музыку.', SIN_T)),
    ])
    + polosa(SIN, 'Как добавляется -s у he / she / it')
    + stroki_s_podpisyu([
        ('обычно просто -s',
         f'<b style="color:{SIN_T}">love → love<u>s</u> · eat → eat<u>s</u> · '
         'play → play<u>s</u></b>'),
        ('после o, s, sh, ch, x — <b>-es</b>',
         f'<b style="color:{SIN_T}">do → do<u>es</u> · go → go<u>es</u> · '
         'wash → wash<u>es</u></b>'),
        ('после согласной <b>y → ies</b>',
         f'<b style="color:{SIN_T}">stud<u>y</u> → stud<u>ies</u> · fly → fl<u>ies</u></b>'),
    ], SIN_F, '34%')
    + polosa(SER, '🔎 Слова-маркеры — как часто? '
                  'always → usually → often → sometimes → never')
    + chipy(['always', 'usually', 'often', 'sometimes', 'never'], SIN_T, SIN_C)
    + sravnenie(('С обычным глаголом', SIN_T, SIN_F), ('После be: is / am / are', SIN_T, SIN_F), [
        ('Куда ставим', 'перед обычным глаголом', 'после <b>be</b>'),
        ('Пример', f'<b style="color:{SIN_T}">I <u>never</u> listen to music.</b>',
         f'<b style="color:{SIN_T}">He <u>is</u> often late for school.</b>'),
        ('Ещё пример', f'<b style="color:{SIN_T}">We <u>sometimes</u> watch TV.</b>',
         f'<b style="color:{SIN_T}">I <u>am</u> always happy.</b>'),
    ])
)
CARDS['384a21e2-b716-495d-86dd-9c6ac3227e8f'] = kartochka(
    '#2F6FB8', 'Unit 1 · Present Simple — то, что бывает обычно', telo)


# ════════════════════════════════════════════════════════════════════════
# GG2 · Unit 1 · ДЗ 3 — отрицание и вопрос
# ════════════════════════════════════════════════════════════════════════
telo = (
    '<p style="margin:0 0 10px"><b>Давай вспомним правило с урока.</b> В отрицании и '
    'вопросе помогают <b>do</b> и <b>does</b>, а сам глагол стоит в начальной форме.</p>'
    + sravnenie(('I / You / We / They', ZEL_T, ZEL_F), ('He / She / It', ZEL_T, ZEL_F), [
        ('Отрицание', '<b>don\'t</b> paint', '<b>doesn\'t</b> paint'),
        ('Вопрос', '<b>Do</b> you paint?', '<b>Does</b> he paint?'),
        ('Короткий ответ',
         primer('Yes, I <u>do</u>. / No, I <u>don\'t</u>.', 'Да. / Нет.', ZEL_T),
         primer('Yes, she <u>does</u>. / No, she <u>doesn\'t</u>.', 'Да. / Нет.', ZEL_T)),
    ])
    + polosa(ZEL, 'С вопросительным словом')
    + stroki_s_podpisyu([
        ('с вопросительным словом',
         f'<b style="color:{ZEL_T}">Where <u>do</u> you paint? · '
         'How often <u>does</u> she paint?</b>'),
    ], ZEL_F, '34%')
    + polosa(SER, '🔎 Слова-помощники — по ним узнаём отрицание и вопрос')
    + chipy(['do', 'does', "don't", "doesn't"], ZEL_T, ZEL_C)
    + podskazka(ZEL, ZEL_F, '💡', 'Полная форма',
                'don\'t = do not · doesn\'t = does not')
    + podskazka(ROZ, ROZ_F, '⚠️', 'Частая ошибка',
                'После does глагол без -s: <b>Does he paints?</b> ✗ → '
                '<b>Does he paint?</b> ✓')
)
CARDS['d470946c-0db5-4278-8d7b-933830a9fad6'] = kartochka(
    '#2E9E6B', 'Unit 1 · Present Simple — отрицание и вопрос', telo)


# ── запись и самопроверка ────────────────────────────────────────────────
out = pathlib.Path(__file__).parent
(out / 'gotovo_2.json').write_text(
    json.dumps(CARDS, ensure_ascii=False, indent=1), encoding='utf-8')

ishodnik = json.loads((out / 'kusok2.json').read_text(encoding='utf-8'))
nado = [b['id'] for b in ishodnik]
assert len(CARDS) == len(nado), (len(CARDS), len(nado))
for i in nado:
    assert i in CARDS, i
    h = CARDS[i]
    assert 'url(' not in h, i
    assert '<style' not in h, i
    assert 'class=' not in h, i
    assert 'max-width:680px' in h, i
    assert len(h) < 12000, (i, len(h))

# цвет шапки совпадает с исходным
import re
for b in ishodnik:
    cvet_old = re.search(r'background:(#[0-9A-Fa-f]{6});color:#fff;padding',
                         b['html']).group(1)
    cvet_new = re.search(r'background:(#[0-9A-Fa-f]{6});color:#fff;padding',
                         CARDS[b['id']]).group(1)
    assert cvet_old.upper() == cvet_new.upper(), (b['id'], cvet_old, cvet_new)
    print(f"{b['kurs']} u{b['unit']} {b['urok']} б{b['no']}: "
          f"{len(b['html'])} → {len(CARDS[b['id']])} знаков, шапка {cvet_new}")

# превью
PREV = ('<!doctype html><meta charset="utf-8"><title>Таблички GG1/GG2 — новое оформление</title>'
        '<body style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;'
        'background:#FAF8F5;padding:20px;max-width:720px;margin:0 auto">'
        '<h1 style="font-size:19px;margin:0 0 14px">Кусок 2 — Go Getter 1 и 2</h1>')
for b in ishodnik:
    PREV += (f'<h2 style="font-size:14px;color:#B4530F;margin:24px 0 8px">'
             f"{b['kurs'].upper()} юнит {b['unit']} · {b['urok']} · блок {b['no']}</h2>"
             + CARDS[b['id']])
PREV += '</body>'
(out / 'preview_2.html').write_text(PREV, encoding='utf-8')
print('ok, карточек:', len(CARDS))
