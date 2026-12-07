# -*- coding: utf-8 -*-
"""Проверка добранных заданий до заливки.

Главное — правило SM0 «в чтении только пройденные буквы»: каждое английское
слово в новом задании должно собираться из букв, пройденных к этому уроку.
Плюс обычные проверки: дубли вариантов, уникальность правых значений в парах,
склейка в «собери слово», непустые группы.
"""
import re, sys
sys.path.insert(0, '.')
from uroki import U

# карта букв SM0 (CLAUDE.md): по две буквы на урок
NOVYE = [
    (0, 'Homework 1', 'sa'), (0, 'Homework 2', 'tp'), (0, 'Homework 3', 'in'),
    (0, 'Homework 4', 'de'), (0, 'Homework 5', 'rk'),
    (1, 'Homework 1', 'mh'), (1, 'Homework 2', 'lo'), (1, 'Homework 3', 'gb'),
    (1, 'Homework 4', 'fu'), (1, 'Homework 5', 'cw'), (1, 'Homework 6', 'vx'),
    (2, 'Homework 1', 'yz'), (2, 'Homework 2', 'jq'),
]
# с юнита 2 ДЗ 3 — весь алфавит
VSE = 'abcdefghijklmnopqrstuvwxyz'


def dostupno():
    m, bukvy = {}, ''
    for u, hw, nov in NOVYE:
        bukvy += nov
        m[(u, hw)] = set(bukvy)
    return m


DOST = dostupno()


def slova_bloka(t, p):
    s = []
    if t == 'sort':
        s += [c['text'] for c in p['cards']]
    if t == 'quiz':
        for q in p['questions']:
            s += [o['text'] for o in q['options']]
            s += re.findall(r'<b>([A-Za-z_]+)</b>', q['q'])
    if t == 'truefalse':
        for x in p['statements']:
            s += re.findall(r'<b>([A-Za-z_]+)</b>', x['text'])
    if t == 'order':
        s += [''.join(i['words']) for i in p['items']]
    if t == 'match':
        s += [x['left'] for x in p['pairs']] + [x['right'] for x in p['pairs']]
    if t == 'speaking':
        s += re.findall(r'[A-Za-z]+', re.sub(r'<[^>]+>', ' ', p['html']))
    return [w.strip().lower() for w in s if w.strip()]


osh = []
for x in U:
    dost = DOST.get((x['u'], x['hw']), set(VSE))
    for t, p in x['novye']:
        # буквы
        for w in slova_bloka(t, p):
            lish = {c for c in w if c.isalpha()} - dost
            if lish:
                osh.append('%d %s: «%s» — непройденные буквы %s'
                           % (x['u'], x['hw'], w, ''.join(sorted(lish))))
        if t == 'quiz':
            for q in p['questions']:
                v = [o['text'] for o in q['options']]
                if len(set(v)) != len(v):
                    osh.append('%d %s: дубли вариантов %s' % (x['u'], x['hw'], v))
                if not (0 <= q['correct'][0] < len(v)):
                    osh.append('%d %s: correct вне диапазона' % (x['u'], x['hw']))
        if t == 'match':
            r = [y['right'] for y in p['pairs']]
            if len(set(r)) != len(r) or any(not y.strip() for y in r):
                osh.append('%d %s: правые значения в парах не уникальны' % (x['u'], x['hw']))
        if t == 'sort':
            for g, gr in enumerate(p['groups']):
                if not [c for c in p['cards'] if c['group'] == g]:
                    osh.append('%d %s: пустая группа %s' % (x['u'], x['hw'], gr['name']))
        if t == 'order':
            for i in p['items']:
                if ' '.join(i['words']) != i['sentence']:
                    osh.append('%d %s: склейка не совпадает' % (x['u'], x['hw']))
                if not i.get('prompt'):
                    osh.append('%d %s: у пункта нет подсказки' % (x['u'], x['hw']))

print('добранных заданий:', sum(len(x['novye']) for x in U))
print('\n'.join(osh) if osh else 'проверка чистая')
