# Проверка: в том, что ученик ЧИТАЕТ, только пройденные буквы и сочетания + слова-исключения.
import re, sys
sys.path.insert(0, '.'); from dannye import L
LET = {1: 'satpi', 2: 'nmdog', 3: 'ckeur', 4: 'hbflj', 5: 'vwxyzq'}
TR = {1: ['i'], 2: ['the', 'a'], 3: ['said', 'are', 'you'], 4: ['is', 'he', 'she', 'to'], 5: ['was', 'my', 'go', 'no'], 7: ['have', 'one'], 8: ['do', 'some', 'come'], 9: ['your', 'who']}
NAMES = {'sam', 'dan'}
BAD = ['ai', 'ay', 'ea', 'oa', 'ow', 'ou', 'igh', 'or', 'ur', 'er', 'ir', 'oi', 'oy', 'ew', 'aw', 'ph', 'wh', 'wr', 'kn']
PRINYATO = {'we', 'agent', 'agents'}  # we — как he/she; agent — имя героя с урока 1, agents в уроке 10 — вопрос 60 Анне
def letters(n): return set(''.join(v for k, v in LET.items() if k <= n))
def tricky(n): return {w for k, v in TR.items() if k <= n for w in v}
def check(n, w):
    w0 = w.lower()
    if w0 in tricky(n) or w0 in NAMES or len(w0) == 1 and n >= 6: return None
    if not set(w0) <= letters(min(n, 5)): return 'буквы ' + ''.join(sorted(set(w0) - letters(min(n, 5))))
    if n < 8 and any(d in w0 for d in ('sh', 'ch', 'th')): return 'сочетание (урок 8)'
    if n < 9 and any(d in w0 for d in ('ee', 'oo', 'ar')): return 'сочетание (урок 9)'
    if n < 7 and re.search(r'[aiou][^aeiou]e$', w0): return 'волшебная e (урок 7)'
    if n >= 3 and n < 6 and w0.endswith('y') and w0 not in ('my',) and len(w0) > 1: return 'y на конце'
    # открытый слог (we, me, be) и agent по правилам курса не читаются (вычитка 25.12.2026)
    if (re.fullmatch(r'[^aeiou]+e', w0) or w0.startswith('agent')) and w0 not in PRINYATO: return 'не по правилам курса'
    for b in BAD:
        if b in w0 and not (b == 'er' and n >= 1 and False): return f'не изучаем: {b}'
    return None
bad = 0
for n, d in sorted(L.items()):
    texts = [d['message']] + d['blend'] + d['chain'] + [w for w, y in d['fake'] if y] + d['build'] + d['read_tricky'] + d['dict'] + [d['dict_plus']] + d['phrases'] + d['story'] + [q for q, _ in d['tf']] + (d['speed'] or []) + d['copy'] + d['copy_more'] + [d['chant']] + ([d['chant_old']] if d['chant_old'] else [])
    if n == 6: texts = d['story'] + [q for q, _ in d['tf']] + d['blend'] + d['chain'] + d['build'] + (d['speed'] or [])
    for t in texts:
        for w in re.findall(r"[A-Za-z]+", t.replace(' — ', ' ')):
            if n == 6 and len(w) <= 2 and w.isupper(): continue
            r = check(n, w)
            if r: bad += 1; print(f'урок {n}: «{w}» в «{t}» — {r}')
    for w, y in d['fake']:
        r = check(n, w) if y == 0 else None
        if r and 'не изучаем' not in r: print(f'урок {n}: фейк «{w}» — {r}'); bad += 1
print('замечаний:', bad)
