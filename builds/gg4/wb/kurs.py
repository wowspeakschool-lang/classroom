# -*- coding: utf-8 -*-
"""Проверка курса GG4 целиком: картинки между юнитами, форматы повтора слов, слова теста есть в домашках, повторы предложений тест/домашки."""
import json, re, os, collections
J = {n: json.load(open(f'builds/gg4/wb/u{n}/u{n}.json')) for n in range(10)}
K = {f'gg4/u{n}/{k[0]}.webp' for n in J for k in J[n]['kartinki']}
print('картинок новых', len(K))
def vse(x): return set(re.findall(r'site/media/([\w/\-]+\.webp)', json.dumps(x)))
for n in J:
    for f in sorted(vse(J[n]['uroki']) | vse(J[n]['test'] or [])):
        if f not in K and not os.path.exists('media/' + f): print('НЕТ КАРТИНКИ', n, f)
print('\nформаты повтора:')
def fmt(t, p):
    ti = p['title']
    return {'quiz': 'A', 'order': 'F'}.get(t) or ({'drag': 'B', 'type': 'C' if p.get('line_image') else 'E'}[p['mode']] if t == 'gaps' else 'D' if 'audio_tts' in p['items'][0] else 'карт')
for n in range(1, 9): print(n, ' '.join(fmt(*b[1]) for _, b in J[n]['uroki'][1:]), '| ДЗ1 слов', sum(len(p.get('cards', [])) for _, p in J[n]['uroki'][0][1]), '| блоков', sum(len(b) for _, b in J[n]['uroki']), '+ тест', len(J[n]['test'] or []))
W = lambda s: re.findall(r"[a-z][a-z’'\-]+", re.sub('<[^>]+>', ' ', s).lower())
def tekst(x):
    o = []
    def g(v, k=''):
        if isinstance(v, dict): [g(b, a) for a, b in v.items()]
        elif isinstance(v, list): [g(b, k) for b in v]
        elif isinstance(v, str) and k not in ('image', 'audio', 'voice', 'skill', 'mode', 'type', 'left_image', 'right_image'): o.append(v.replace('__', ''))
    g(x); return ' \n '.join(o)
print('\nслова теста, которых нет в домашках курса до него:')
zn = collections.Counter()
for n in range(10):
    dz = tekst(J[n]['uroki']); zn.update(W(dz))
    if J[n]['test']:
        t = [w for w in dict.fromkeys(W(tekst([b for b in J[n]['test']]))) if not zn[w] and not any(zn[w[:-i]] for i in (1, 2, 3) if len(w) - i > 2)]
        print(n, len(t), ' '.join(t) if n else '(юнит 0 без домашек)')
print('\nпредложения, общие для теста и домашек:')
P = lambda s: {re.sub(r'[^a-z ]', '', x.lower()).strip() for x in re.split(r'[.!?\n]', re.sub('<[^>]+>', '\n', s))}
for n in J:
    if J[n]['test'] and J[n]['uroki']: print(n, [x for x in P(tekst(J[n]['uroki'])) & P(tekst(J[n]['test'])) if len(x.split()) > 4])
