"""Проверка комплекта олимпиады: python3 check.py g5.json"""
import json, re, sys
for f in sys.argv[1:]:
    d = json.load(open(f)); err = []; summ = []
    for s in d['sections']:
        n = 0
        for t in s.get('tasks', []):
            its = t.get('items', [])
            n += len(its) if its else 1
            typ = t.get('type')
            if s['id'] == 'listening' and not t.get('script'): err.append(f"{t['title']}: нет script")
            if typ in ('gap_choice', 'gap_bank', 'word_formation'):
                nums = re.findall(r'\((\d+)\)', t.get('text', ''))
                qs = [re.sub(r'\D', '', it['q']) for it in its]
                if nums != qs: err.append(f"{s['id']}/{t['title']}: пропуски {nums} ≠ пункты {qs}")
            if typ == 'gap_bank':
                bank = t.get('bank', [])
                for it in its:
                    if it['answer'] not in bank: err.append(f"{t['title']} {it['q']}: ответа нет в банке")
                if len(bank) <= len(its): err.append(f"{t['title']}: банк не больше пропусков")
            for it in its:
                o = it.get('options') or ({'tf': ['True','False'], 'tfns': ['True','False','Not stated']}.get(typ)) or (t.get('options') if typ=='match' else None)
                if typ == 'word_formation':
                    if not it.get('accept'): err.append(f"{t['title']} {it['q']}: нет accept")
                    continue
                if o is None:
                    if typ != 'gap_bank': err.append(f"{t['title']} {it.get('q')}: нет options")
                    continue
                a = it.get('answer')
                ok = (isinstance(a, int) and 0 <= a < len(o)) or (a in o) or (typ=='match' and any(str(x).startswith(str(a)) for x in o))
                if not ok: err.append(f"{t['title']} «{it.get('q')}»: ответ {a!r} не среди вариантов")
                if it.get('options') and len(set(it['options'])) != len(it['options']): err.append(f"{t['title']} «{it.get('q')}»: повтор вариантов")
                if not it.get('source') and not t.get('source'): err.append(f"{t['title']} «{it.get('q')}»: нет source")
        summ.append(f"{s['id']} {s.get('points')}б/{n}")
    print(f, d.get('time_min'), d.get('timer_min'), ' | '.join(summ), '| модулей в coverage:', len(d.get('coverage', {})))
    print('  ошибок:', len(err)); [print('  -', e) for e in err]
