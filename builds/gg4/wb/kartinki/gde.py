"""Где стоит каждая картинка архива: python3 gde.py <номер архива>. Печатает задания с картинками (кроме карточек)."""
import json,re,sys,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
G=set(k for x in json.load(open('prompty/listy.json')) if x['arh'][0]==sys.argv[1] for k in x['kart'])
def bl(o):
    if isinstance(o,list) and o and isinstance(o[0],list) and len(o[0])==2 and isinstance(o[0][1],dict): yield o; return
    for v in (o.values() if isinstance(o,dict) else o if isinstance(o,list) else []): yield from bl(v)
w=lambda o:(re.search(r'gg4/(u\d/\w+)',o or '') or [0,''])[1]
for u in range(10):
    for l,B in enumerate(bl(json.load(open(f'u{u}/u{u}.json'))),1):
        for i,(t,p) in enumerate(B,1):
            if not any(n+'.webp' in json.dumps(p) for n in G): continue
            if t=='flashcards': r=' | '.join(f"{c['text']}={c.get('translation')}<{w(c.get('image'))}" for c in p['cards'])
            elif t=='match': r=' | '.join(f"{w(x.get('left_image')) or x.get('left') or 'звук'}~{x['right']}<{w(x.get('right_image'))}" for x in p['pairs'])
            elif t=='quiz': r=[(q['q'][:140],w(q.get('image')),[(o.get('text') or w(o.get('image'))) for o in q['options']],q['correct']) for q in p['questions']]
            elif t=='exact_input': r=[(x.get('q') or x.get('prompt') or x.get('hint'),w(x.get('image')),x['accept'][:2]) for x in p['items']]
            else: r=re.sub(r'https\S*?media/(gg4/)?|style=\\"[^"]*\\"','',json.dumps(p,ensure_ascii=False))[:2200]
            print(f'## ю{u} у{l} б{i} {t} «{p.get("title","")[:70]}»',r)
