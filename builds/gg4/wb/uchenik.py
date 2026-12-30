# -*- coding: utf-8 -*-
"""Юнит глазами ученика (без ключей) и отдельно ключи - для проверки «решить вслепую». python3 uchenik.py 4 <папка>"""
import json, sys, re, random, os
n, D = sys.argv[1], sys.argv[2]; J = json.load(open(f'builds/gg4/wb/u{n}/u{n}.json')); K = {f'u{n}/{k[0]}': k[2] for k in J['kartinki']}
random.seed(int(n)); A = []; B = []
def im(u): f = u.split('gg4/')[-1].split('media/')[-1][:-5]; return f'[КАРТИНКА: {K.get(f, "готовый файл media/" + u.split("site/media/")[-1])}]'
def tx(h): return re.sub(r'\n+', '\n', re.sub('<[^>]+>', ' ', re.sub(r'</p>|</li>|</tr>|<br>', '\n', re.sub(r'<img src="([^"]+)"[^>]*>', lambda m: im(m[1]), h)))).replace('&shy;', '')
def sh(x): x = list(x); random.shuffle(x); return x
for naz, bl in J['uroki'] + ([['ТЕСТ', J['test']]] if J.get('test') else []):
    A.append(f'\n######## {naz}'); B.append(f'\n######## {naz}')
    for i, (t, p) in enumerate(bl, 1):
        a = lambda s: A.append(s); b = lambda s: B.append(s)
        a(f'\n--- {naz} блок {i} [{t}] {p.get("title", "")}'); b(f'--- {naz} блок {i} [{t}]')
        if p.get('audio'): a('(запись: ' + p['audio'].split('%20')[-1] + ')')
        if p.get('audio') == '': a('(запись по тексту:) ' + J['listening'])
        if p.get('image'): a(im(p['image']))
        if p.get('material'): a('МАТЕРИАЛ: ' + tx(p['material']))
        if t in ('text', 'speaking', 'task'): a(tx(p['html']))
        if p.get('sample_tts'): a('(образец на слух: ' + p['sample_tts']['text'] + ')')
        if t == 'flashcards': [a(f'{c["text"]} — {c["translation"]} {im(c["image"])}') for c in p['cards']]
        if t == 'quiz':
            for k, q in enumerate(p['questions'], 1):
                o = [x['text'] or im(x['image']) for x in q['options']]; a(f'{k}. {q["q"]} {"(звучит слово: " + q["audio_tts"]["text"] + ")" if "audio_tts" in q else ""} || ' + ' / '.join(sh(o))); b(f'{k}. {o[q["correct"][0]]}')
        if t == 'truefalse': [(a(f'{k}. {s["text"]}'), b(f'{k}. {s["correct"]}')) for k, s in enumerate(p['statements'], 1)]
        if t == 'match':
            L = [x['left'] if 'left_audio_tts' not in x else '🔊' + x['left_audio_tts']['text'] for x in p['pairs']]; L = [l or im(x['left_image']) for l, x in zip(L, p['pairs'])]
            R = [im(x['right_image']) if 'right_image' in x else x['right'] for x in p['pairs']]
            a('СЛЕВА: ' + ' | '.join(L)); a('СПРАВА: ' + ' | '.join(sh(R))); [b(f'{l} → {x["right"]}') for l, x in zip(L, p['pairs'])]
        if t == 'gaps':
            g = re.findall(r'__([^_]+)__', p['text']); ch = iter(p.get('choices') or [])
            def f(m): return '[выбор: ' + ' / '.join(sh([m[1].split('|')[0]] + next(ch))) + ']' if p['mode'] == 'choice' else '_____'
            L = p['text'].split('\n'); I = p.get('line_image') or [''] * len(L)
            for l, x in zip(L, I): a((im(x) + ' ' if x else '') + re.sub(r'__([^_]+)__', f, l))
            if p['mode'] == 'drag': a('ФИШКИ: ' + ' | '.join(sh(g)))
            b(' ; '.join(f'{k}) {x}' for k, x in enumerate(g, 1)))
        if t == 'sort': a('ГРУППЫ: ' + ' | '.join(g['name'] for g in p['groups'])); a('КАРТОЧКИ: ' + ' | '.join(sh(x['text'] for g in p['groups'] for x in g['items']))); [b(g['name'] + ': ' + ', '.join(x['text'] for x in g['items'])) for g in p['groups']]
        if t == 'order': [(a(f'{k}. {x.get("prompt") or ""} {im(x["image"]) if "image" in x else ""} ФИШКИ: ' + ' | '.join(sh(x['words']))), b(f'{k}. {x["sentence"]}')) for k, x in enumerate(p['items'], 1)]
        if t == 'sequence': a('РЕПЛИКИ вперемешку:\n' + '\n'.join('• ' + x for x in sh(x['text'] for x in p['items']))); [b(f'{k}. {x["text"]}') for k, x in enumerate(p['items'], 1)]
        if t == 'exact_input': [(a(f'{k}. {x["prompt"]} {im(x["image"]) if "image" in x else ""} {"(звучит: " + x["audio_tts"]["text"] + ")" if "audio_tts" in x else ""}'), b(f'{k}. ' + ' / '.join(x['accept']))) for k, x in enumerate(p['items'], 1)]
os.makedirs(D, exist_ok=True); open(f'{D}/u{n}_uchenik.txt', 'w').write('\n'.join(A)); open(f'{D}/u{n}_klyuchi.txt', 'w').write('\n'.join(B)); print(n, len('\n'.join(A)), len('\n'.join(B)))
