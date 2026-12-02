# -*- coding: utf-8 -*-
"""Разносит решение методиста 30.11 о пересечениях: data/lesson_links.json + новые подтемы в data/subtopics/*.json.
Идемпотентно: новые подтемы добавляются, только если их ещё нет."""
import json, os, sys, glob
D = '/home/user/classroom/spotlight'
sys.path.insert(0, D)
from build import modnum, lesnum

SUB = os.path.join(D, 'data', 'subtopics')
files = {os.path.basename(f)[:-5]: json.load(open(f)) for f in sorted(glob.glob(os.path.join(SUB, '*.json')))}
recs = [e for es in files.values() for e in es]
names = sorted({e['subtopic'] for e in recs})


def S(prefix):
    m = [n for n in names if n.startswith(prefix)]
    assert len(m) == 1, (prefix, m)
    return m[0]


def group(g):
    return '7–9' if g in (2, 3, 4) else '10+'


def places(n):
    return [e for e in recs if e['subtopic'] == n]


def add(file, rec):
    if any(e['subtopic'] == rec['subtopic'] and e['grade'] == rec['grade'] and e['module'] == rec['module'] for e in files[file]):
        return
    files[file].append(rec)
    recs.append(rec)
    if rec['subtopic'] not in names:
        names.append(rec['subtopic'])


added = []

# --- новые подтемы «одно правило», без которых урок негде держать
# 7: собирательные уходят ссылкой в Plurals, составные (homework, countryside) остаются в Countable
COMP = 'Countable / Uncountable: составные неисчисляемые (homework, countryside, housework, seaside)'
for e in places(S('Countable / Uncountable: собирательные')):
    add('E', dict(e, subtopic=COMP, detail='countryside, homework, housework, seaside — неисчисляемые, глагол в ед. ч. (собирательные family, team — урок в Plurals)'))
added.append({'case': 7, 'subtopic': COMP, 'file': 'E.json',
              'why': 'подтема «собирательные и составные» разделена: собирательные — ссылка на Plurals, составные остаются своим уроком в Countable'})

# 20: в so / such не было подтемы so … that / such … that
SOTHAT = 'so / such: so … that / such … that (результат)'
for e in places(S('Clauses of result: such … that')):
    add('F', dict(e, topic='so / such', subtopic=SOTHAT, order=4,
                  detail='such (a/an) + (прил.) + сущ. + that; so + прил./нареч. + that; so + few/little/many/much + that; so popular a museum that'))
added.append({'case': 20, 'subtopic': SOTHAT, 'file': 'F.json',
              'why': 'урок «so … that / such … that» живёт в so / such, а своей подтемы там не было; места — те же, что у Clauses of result (9 кл. М4 4c, 11 кл. М2 2c)'})

# 16: обзорный урок «Эквиваленты модальных» в Semi-modals
SEMI = 'Semi-modals: обзор — эквиваленты модальных (need, have (got) to, had better, be able to, used to)'
e0 = places(S('Semi-modals: need'))[0]
add('C', dict(e0, subtopic=SEMI, order=0, status='новое',
              detail='обзор: need = must, have (got) to = must, had better = should, be able to = can, used to = would; каждое значение подробно — в своей теме'))
added.append({'case': 16, 'subtopic': SEMI, 'file': 'C.json',
              'why': 'один обзорный урок в Semi-modals; четыре подтемы Semi-modals стали ссылками на свои темы (need, have to, should, can/could, used to)'})

# --- ссылки «одно правило» (и одинаковые подтемы внутри «похожих тем»)
L = {}


def link(case, sec, prim, also=(), note=''):
    s = S(sec)
    p = prim if prim in names else S(prim)
    x = {'primary': p, 'case': case}
    if also:
        x['also'] = [S(a) for a in also]
    if note:
        x['note'] = note
    assert s not in L, s
    L[s] = x


link(1, 'Quantifiers: a few/few vs a little/little', 'a few/a little: a few vs few')
link(2, 'Quantifiers: a lot of / lots of', 'much/many/a lot of: a lot of / lots of')
link(2, 'Quantifiers: much/many — отрицания и вопросы', 'much/many/a lot of: much/many — отрицание', ['much/many/a lot of: much/many — вопросы'])
link(3, 'Quantifiers: every vs each', 'Determiners (every/each): every vs each')
link(4, 'Quantifiers: hardly any', 'Indefinite pronouns: hardly any')
link(5, 'Countable / Uncountable: количество с неисчисляемыми', 'Partitives: a bottle/glass')
link(6, 'Plurals (irregular): существительные только во мн. ч.', 'Plurals (only plural / collective nouns): только мн. ч.')
link(6, 'Countable / Uncountable: существительные без ед. числа', 'Plurals (only plural / collective nouns): только мн. ч.')
link(7, 'Countable / Uncountable: собирательные', 'Plurals (only plural / collective nouns): собирательные',
     note='составные (homework, countryside) — отдельной подтемой в Countable')
link(8, 'Indefinite pronouns: some/any/no + неисчисляемые', 'a/an/some/any: some — в утверждениях', ['a/an/some/any: any — в отрицаниях', 'a/an/some/any: any — в вопросах'])
link(8, 'Indefinite pronouns: some- — в утверждениях', 'a/an/some/any: some — в утверждениях')
link(8, 'Indefinite pronouns: some- в вопросах', 'a/an/some/any: some в вопросах')
link(8, 'Indefinite pronouns: any- — в вопросах', 'a/an/some/any: any — в вопросах')
link(8, 'Indefinite pronouns: not any- в отрицаниях', 'a/an/some/any: any — в отрицаниях',
     note='any после without / never / rarely в a/an/some/any нет — добавить в этот урок')
link(9, 'Countable / Uncountable: There is/are + исчисляемые/неисчисляемые — утверждение', 'There is / There are: there is — утверждение',
     ['There is / There are: there are — утверждение'])
link(9, 'Countable / Uncountable: There is/are + исчисляемые/неисчисляемые — отрицание', 'There is / There are: отрицание')
link(9, 'Countable / Uncountable: There is/are + исчисляемые/неисчисляемые — вопрос', 'There is / There are: вопросы')
link(11, 'must/have to (obligation): had to', 'have to: had to — прошедшее время')
link(11, 'must/have to (obligation): should/ought to — долг', "should/shouldn't: значение — обязательство")
link(12, 'Modal verbs: значение — совет', "should/shouldn't: значение — совет", ["should/shouldn't: ought to (= should)"])
link(12, 'Semi-modals: had better', "should/shouldn't: had better")
link(13, "should/shouldn't: значение — критика", 'Modal verbs: значение — критика')
link(13, 'Modal verbs (deduction): критика', 'Modal verbs: значение — критика')
link(14, "should/shouldn't: значение — вероятность", 'Modal verbs (deduction): вероятность — will')
link(14, 'Modal verbs: значение — вероятность', 'Modal verbs (deduction): вероятность — will')
link(16, 'Modal verbs: эквиваленты модальных', SEMI)
link(16, 'Semi-modals: need (= must)', "need/needn't: need (= must)", ['have to: have got to'])
link(16, 'Semi-modals: be able to', 'can/could (ability past): be able to в других временах')
link(18, 'be going to vs will', 'Future forms: will vs be going to — решение', ['Future forms: will vs be going to — прогноз'])
for s in ('Irregular verbs: таблица', 'Irregular verbs: двойные'):
    link(19, s, 'Past Simple: неправильные глаголы — утверждение', ['Present Perfect: V3 неправильных глаголов'],
         note='памятка (файл) к урокам Past Simple и Present Perfect, не отдельный урок')
link(20, 'Clauses of result: such … that', SOTHAT)
link(20, 'Clauses of result: so … that', SOTHAT)
for s in ('Relative adverbs: when/that', 'Relative adverbs: where', 'Relative adverbs: why'):
    link(21, s, 'Relative clauses: относительные наречия when / where / why')

# --- «похожие темы»: отдельные уроки + урок-сравнение
CMP = [
    (10, 'C', "must/mustn't", "Сравнение: mustn't и can't (запрет)",
     ["must/mustn't: mustn't — запрет", "can (permission/request): can't — запрет"],
     ["must/mustn't: can't как запрет"], None),
    (11, 'C', 'must/have to (obligation)', 'Сравнение: must и have to',
     ["must/mustn't: must — обязанность", 'have to: значение — необходимость', 'have to: had to — прошедшее время'],
     ["must/mustn't: must только в настоящем", 'must/have to (obligation): must vs have to'], None),
    (12, 'C', "should/shouldn't", 'Сравнение: совет — should / ought to / had better',
     ["should/shouldn't: значение — совет", "should/shouldn't: ought to (= should)", "should/shouldn't: had better"], [], None),
    (15, 'C', 'can (permission/request)', 'Сравнение: Can I…? / Shall I…? / Would you like…? (предложения)',
     ['can (permission/request): предложение помощи', "should/shouldn't: Shall I…? — предложение помощи"],
     ['can (permission/request): предложения (offers/suggestions)', 'Modal verbs: значение — предложения'],
     # Can I / Shall I / would впервые вместе — в «offers/suggestions — can, could, would, shall», 8 кл. М7 7c
     {'10+': 'can (permission/request): предложения (offers/suggestions)'}),
    (17, 'A', 'would (past habits)', 'Сравнение: used to и would',
     ['used to: значение — прошлые привычки', 'would: значение — повторяющиеся'],
     ['would vs used to: прошлые состояния', 'used to и would', 'Semi-modals: used to'], None),
    (23, 'D', 'Indirect questions', 'Сравнение: пересказ вопроса (Reported) и вежливый вопрос (Indirect)',
     ['Reported questions: специальные вопросы', 'Indirect questions: Could you tell me'], [], None),
]
comparisons = []
for case, file, topic, name, lessons, secs, override in CMP:
    lessons = [S(x) for x in lessons]
    pl = []
    for gname in ('7–9', '10+'):
        if override and gname in override:
            e = min(places(S(override[gname])), key=lambda e: (e['grade'], modnum(e['module']), lesnum(e['lesson'])))
            pl.append(e)
            continue
        firsts = []
        for n in lessons:
            ps = [e for e in places(n) if group(e['grade']) == gname]
            if not ps:
                break
            firsts.append(min(ps, key=lambda e: (e['grade'], modnum(e['module']), lesnum(e['lesson']))))
        else:
            pl.append(max(firsts, key=lambda e: (e['grade'], modnum(e['module']), lesnum(e['lesson']))))
    order = max(e['order'] for e in recs if e['topic'] == topic) + 1
    order = next((e['order'] for e in recs if e['subtopic'] == name), order)
    for e in pl:
        add(file, {'topic': topic, 'subtopic': name, 'order': order, 'grade': e['grade'], 'module': e['module'],
                   'lesson': e['lesson'], 'status': 'новое',
                   'detail': f'урок-сравнение (решение методиста 30.11, пересечение №{case}): ' + ' · '.join(x.split(': ', 1)[-1] for x in lessons)})
    for s in secs:
        link(case, s, name)
    comparisons.append({'case': case, 'topic': topic, 'subtopic': name, 'file': f'{file}.json', 'lessons': lessons,
                        'places': [f"{e['grade']} кл. · {e['module']}" + (f" ({e['lesson']})" if e['lesson'] else '') for e in pl]})

out = {'_comment': 'Решение методиста 30.11.2026 о пересечениях (data/overlaps.json). Ключ — подтема-ссылка: своего урока нет, '
                   'в плане и каталоге — «ссылка → primary». also — другие уроки, на которые ссылка тоже ведёт; '
                   '_comparisons — уроки-сравнения для «похожих тем»; _added — подтемы, добавленные, чтобы урок было где держать.'}
out.update(dict(sorted(L.items(), key=lambda x: (x[1]['case'], x[0]))))
out['_comparisons'] = comparisons
out['_added'] = added
json.dump(out, open(os.path.join(D, 'data', 'lesson_links.json'), 'w'), ensure_ascii=False, indent=1)
for k, es in files.items():
    json.dump(es, open(os.path.join(SUB, k + '.json'), 'w'), ensure_ascii=False, indent=1)
print(len(L), 'ссылок;', len(comparisons), 'сравнений;', len(added), 'добавлено')
for c in comparisons:
    print(c['case'], c['subtopic'], c['places'])
