# -*- coding: utf-8 -*-
"""Добавляет урок(и) в catalog.js по данным самого урока: python3 -I add_to_catalog.py lessons/sp4/x.js [...]"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join(HERE, 'catalog.js')

def read(path, var):
    s = open(path, encoding='utf-8').read()
    m = re.search(r'^window\.%s\s*=\s*' % var, s, re.M)
    return s[:m.end()], json.loads(s[m.end():].rstrip().rstrip(';'))

def modkey(m):
    x = re.search(r'(\d+)', m)
    return (0 if 'starter' in m.lower() or "let's go" in m.lower() else 1, int(x.group(1)) if x else 0)

head, C = read(P, 'TRAINER_CATALOG')
for f in sys.argv[1:]:
    _, L = read(os.path.join(HERE, f), 'LESSON')
    g = C['grades'].setdefault(str(L['grade']), {'group': L['group'], 'modules': []})
    mod = next((m for m in g['modules'] if m['module'] == L['module']), None)
    if not mod:
        mod = {'module': L['module'], 'topics': []}; g['modules'].append(mod)
        g['modules'].sort(key=lambda m: modkey(m['module']))
    top = next((t for t in mod['topics'] if t['topic'] == L['topic']), None)
    if not top:
        top = {'topic': L['topic'], 'lessons': []}; mod['topics'].append(top)
    entry = {'id': L['id'], 'title': L['title'], 'href': f[:-3] + '.html', 'video': bool(L.get('video'))}
    top['lessons'] = [x for x in top['lessons'] if x['id'] != L['id']] + [entry]
C['grades'] = dict(sorted(C['grades'].items(), key=lambda kv: int(kv[0])))
open(P, 'w', encoding='utf-8').write(head + json.dumps(C, ensure_ascii=False, indent=1) + ';\n')
print('ok', sys.argv[1:])
