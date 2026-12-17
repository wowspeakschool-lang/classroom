"""Тематические колоды: выбор картинки на слово (только рисованные, Анна 17.12.2026).
work/match.json → work/plan.json: каждому слову url (лучший кандидат) или 'draw'."""
import json, re
r = json.load(open('work/match.json')); rows = json.load(open('work/db_images.json'))
STOP = {'что','кто','кого','чем','чего','либо','нибудь','себя','свой','быть','очень','такой','этот','который'}
OTHER_OK = {'funny','dentist','toddler','hoodie','necklace','frost','barn','daisy','tornado','road','check out','painting',
            'thermometer','sleep','wi-fi','ball','walk','hop','banknote'}
PRI = ['hw/', 'spotlight2g', 'spotlight3g', 'spotlight4/', 'spotlight5/', 'spotlight6/', 'spotlight7/', 'spotlight8/',
       'gogetter', 'noanswer', 'prepare', 'api.wowteach.ru', 'data:']
def pri(u):
    for i, p in enumerate(PRI):
        if p in u: return i
    return len(PRI)
PHOTO = re.compile(r'(spotlight9/|spotlight9g|spotlight10g|spotlight11g)')
out = []
for x in r:
    k = x['term'].lower().strip()
    if x['cls'] == 'drawn': c = x['drawn']
    elif x['cls'] == 'other' and k in OTHER_OK: c = [u for t, tr, u in rows if t == k and not PHOTO.search(u)]
    else: c = []
    c = sorted(set(c), key=lambda u: (pri(u), u))
    out.append({**{kk: x[kk] for kk in ('s', 't', 'i', 'term', 'tr')}, 'img': c[0] if c else 'draw', 'alts': c[1:4]})
json.dump(out, open('work/plan.json', 'w'), ensure_ascii=False, indent=0)
import collections
print(collections.Counter('draw' if o['img'] == 'draw' else 'data' if o['img'].startswith('data') else 'api' if 'api.' in o['img'] else 'media' for o in out))
