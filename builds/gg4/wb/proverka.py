# -*- coding: utf-8 -*-
"""Проверка юнита GG4 до заливки. python3 builds/gg4/wb/proverka.py 2   (ошибки и отдельно «посмотреть глазами»)"""
import importlib.util, os, re, sys, json
RU = re.compile('[А-Яа-яЁё]'); IMG = re.compile(r'classroom-media/site/media/([\w/\-]+\.webp)')
PRE = set('in on at to from of for with by about into over under after before during a an the'.split())
def nrm(s): return re.sub(r'\s+', ' ', s.lower().replace('’', "'").strip().rstrip('.'))
def smesh(s): return re.findall(r'\b(?=\w*[A-Za-z])(?=\w*[А-Яа-яЁё])\w+', s)
def urok(naz, B, test, O, W):
    o = lambda i, s: O.append(f'{naz} б{i}: {s}'); w = lambda i, s: W.append(f'{naz} б{i}: {s}')
    if B[0][0] != 'text' or B[-1][0] != 'text': O.append(naz + ': нет приветствия или прощания')
    if len(B) < 8: O.append(naz + f': мало блоков ({len(B)})')
    if test and [t for t, _ in B][-2] != 'speaking': O.append(naz + ': говорение не последнее')
    for i, (t, p) in enumerate(B, 1):
        ti = p.get('title', '')
        if t != 'text' and not ti: o(i, 'нет заголовка')
        if RU.search(ti): o(i, 'русский заголовок: ' + ti)
        if smesh(re.sub('&shy;', '', json.dumps(p, ensure_ascii=False).replace('\\n', ' '))): o(i, 'смесь алфавитов: ' + str(smesh(json.dumps(p, ensure_ascii=False).replace('\\n', ' '))[:4]))
        if 'url(' in str(p) or 'supabase.co' in str(p) or 'classroom.wowteach' in str(p): o(i, 'плохая ссылка')
        if test and t != 'text' and p.get('skill') not in ('grammar','vocabulary','speaking','listening','reading','writing'): o(i, 'нет skill')
        if test and ('sample_tts' in p or 'max-width:680px' in str(p)): o(i, 'в тесте образец или табличка')
        if t == 'quiz':
            for k, q in enumerate(p['questions'], 1):
                v = [nrm(x.get('text') or x.get('image', '')) for x in q['options']]
                if len(set(v)) != len(v): o(i, f'в{k} дубли вариантов')
                if len(v) < 2 or q['correct'][0] >= len(v): o(i, f'в{k} варианты или correct')
        if t == 'match':
            r = [nrm(x['right']) for x in p['pairs']]
            if len(set(r)) != len(r) or '' in r: o(i, 'right пустой или повторяется')
            l = [nrm(x.get('left') or x.get('left_image', '')) + str(x.get('left_audio_tts', '')) for x in p['pairs']]
            if len(set(l)) != len(l): o(i, 'left повторяется')
            if len(r) > 8: o(i, 'больше 8 пар')
        if t == 'gaps':
            g = re.findall(r'__([^_]+)__', p['text']); L = p['text'].split('\n')
            if not g or p['text'].count('__') != 2 * len(g): o(i, 'пропуски разбиты')
            if p.get('mode') not in ('drag', 'choice', 'type'): o(i, 'mode')
            if p.get('mode') == 'choice':
                if len(p.get('choices') or []) != len(g): o(i, f'choices {len(p.get("choices") or [])} на {len(g)} пропусков')
                else:
                    for a, c in zip(g, p['choices']):
                        if not c or nrm(a) in map(nrm, c) or len(set(map(nrm, c))) != len(c): o(i, f'choices у «{a}»: {c}')
            if p['mode'] == 'drag':
                n = [nrm(x) for x in g]
                if any('|' in x for x in g): o(i, 'в drag вариант через |')
                if len(set(n)) != len(n): (o if test else w)(i, 'в drag одинаковые ответы')
                if len(g) < 3: o(i, 'в drag меньше трёх фишек')
            if p.get('line_image') and len(p['line_image']) != len(L): o(i, 'line_image не по числу строк')
            if p.get('line_audio_tts') and len(p['line_audio_tts']) != len(L): o(i, 'line_audio не по числу строк')
        if t == 'order':
            for it in p['items']:
                W_ = it['words']; b = all(len(x) == 1 for x in W_)
                if not b and ' '.join(W_) != it['sentence'] or b and ''.join(W_) != it['sentence']: o(i, 'склейка: ' + it['sentence'])
                if len(W_) < 3: o(i, 'меньше трёх фишек: ' + it['sentence'])
                if not b:
                    for x in W_:
                        if nrm(x) in ('a', 'an', 'the'): o(i, 'артикль отдельно: ' + it['sentence'])
                        elif nrm(x).strip('?,') in PRE: w(i, f'предлог «{x}» отдельно: ' + it['sentence'])
                if len(set(map(nrm, W_))) != len(W_) and not b: w(i, 'одинаковые фишки: ' + it['sentence'])
        if t == 'sort':
            v = [nrm(x['text']) for g in p['groups'] for x in g['items']]
            if len(set(v)) != len(v): o(i, 'карточка в двух группах')
        if t == 'sequence' and len({x['text'] for x in p['items']}) != len(p['items']): o(i, 'повтор реплик')
        if t == 'exact_input':
            for it in p['items']:
                if any(RU.search(a) for a in it['accept']): o(i, 'русская буква в accept')
                if not (it.get('image') or it.get('audio_tts') or it.get('prompt')): o(i, 'пункт без подсказки')
        if t == 'flashcards':
            for c in p['cards']:
                if not RU.search(c.get('translation', '')): o(i, 'нет перевода: ' + c['text'])
        if t in ('speaking', 'task') and not p.get('needs_review'): o(i, 'needs_review')
        if t == 'speaking' and not test and not p.get('sample_tts'): o(i, 'нет образца')
        if t == 'task' and not test and 'Example' not in p['html']: o(i, 'письмо без Example')
        if re.search(r'Listen', ti) and '"audio' not in json.dumps(p) and '_audio' not in json.dumps(p): o(i, 'Listen без звука')
        for s in re.findall(r'<([a-z0-9]+)', json.dumps(p, ensure_ascii=False)):
            if s not in 'p b i em strong h2 h3 h4 ul ol li br img span div table tr td th tbody thead audio video source'.split(): o(i, 'тег <' + s)
    if not test:
        t2 = B[1][1].get('title', '')
        if naz != 'Homework 1' and not re.match(r'Mini-dictation 📝|Remember the words 🔤', t2): O.append(naz + ': второй блок не мини-диктант')
if __name__ == '__main__':
    n = sys.argv[1]; put = f'builds/gg4/wb/u{n}/build.py'
    sp = importlib.util.spec_from_file_location('m', put); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
    O, W = [], []
    for a, b in m.UROKI: urok(a, b, False, O, W)
    if getattr(m, 'TEST', None): urok('ТЕСТ', m.TEST, True, O, W)
    vse = set(IMG.findall(json.dumps([m.UROKI, getattr(m, 'TEST', None)])))
    K = {f'gg4/u{n}/{k[0]}.webp' for k in getattr(m, 'KARTINKI', [])}
    for x in sorted(vse):
        if x not in K and not os.path.exists('media/' + x): O.append('нет ни файла, ни описания: ' + x)
    for x in sorted(K - vse): O.append('описана, но не стоит: ' + x)
    print('ОШИБКИ:', *(O or ['нет']), sep='\n  '); print('ПОСМОТРЕТЬ:', *(W or ['нет']), sep='\n  ')
    print({a: len(b) for a, b in m.UROKI}, 'тест', len(getattr(m, 'TEST', None) or []), 'новых картинок', len(K))
