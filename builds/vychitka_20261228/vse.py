"""Все курсы разом: правки, общий проход по апострофам и приветствиям GG, проверка, SQL"""
import importlib,sys
from pravki import *
import pravki
K={n:importlib.import_module(n).k for n in 'wd1 wd2 sm0 sm1 sm2 sm3 gg1 gg2 gg3'.split()}
def pol(k,b): return k.b(b['u'],b['l'].split()[-1],b['no'])
apo=priv=0
for n,k in K.items():
    for b in k.d:
        if b['id'] in k.new: p=k.new[b['id']][1]
        else: p=b['p']
        t0=json.dumps(p,ensure_ascii=False); q=json.loads(t0)
        if b['type']=='exact_input':
            for i in q['items']:
                for a in list(i.get('accept') or []):
                    for v in (a.replace("'",'’'),a.replace('’',"'")):
                        if v not in i['accept']: i['accept'].append(v)
        if b['type']=='gaps' and q.get('mode') not in ('drag','choice'):
            def f(m):
                o=m[1].split('|')
                for a in list(o):
                    for v in (a.replace("'",'’'),a.replace('’',"'")):
                        if v not in o: o.append(v)
                return '__'+'|'.join(o)+'__'
            q['text']=re.sub(r'__([^_]+)__',f,q['text'])
        if json.dumps(q,ensure_ascii=False)!=t0: apo+=1
        t=json.dumps(q,ensure_ascii=False)
        if n.startswith('gg'):
            t2=t.replace('shared/gg/hello_teen_wave.webp','shared/gg/hello_wave_boy.webp').replace('shared/gg/hello_girl_wave.webp','shared/gg/hello_girl_laptop.webp'); priv+=t2!=t; t=t2
        if t!=t0:
            if b['id'] not in k.new: k.new[b['id']]=(b,copy.deepcopy(b['p']))
            pp=k.new[b['id']][1]; pp.clear(); pp.update(json.loads(t))
print('апострофы',apo,'приветствия',priv)
M=pathlib.Path('/home/user/classroom/media'); bad=[]
def chk(n,b,p):
    w=(n,b['u'],b['l'][-2:],b['no'],b['type']); t=json.dumps(p,ensure_ascii=False)
    for x in re.findall(r'site/media/([^"\\ ?]+)',t):
        if not (M/urllib.parse.unquote(x)).exists(): bad.append((w,'нет файла',x))
    if 'classroom.wowteach.ru' in t or 'supabase.co' in t or '@@' in t: bad.append((w,'ссылка'))
    ty=b['type']
    if ty=='quiz':
        for i,q in enumerate(p['questions'],1):
            o=[(x.get('text') or '',x.get('image') or '',x.get('audio') or '') for x in q['options']]
            if len(set(o))<len(o): bad.append((w,i,'дубль вариантов',o))
            if not q.get('correct') or max(q['correct'])>=len(o): bad.append((w,i,'ключ'))
    if ty=='match':
        r=[x.get('right') or '' for x in p['pairs']]
        if len(set(r))<len(r) or '' in r: bad.append((w,'right',r))
        l=[(x.get('left') or '')+(x.get('left_image') or '')+(x.get('left_audio') or '') for x in p['pairs']]
        if len(set(l))<len(l): bad.append((w,'left',l))
    if ty=='order':
        for x in p.get('items') or [p]:
            if ' '.join(x['words'])!=x['sentence'] and ''.join(x['words'])!=x['sentence']: bad.append((w,'order',x['words'],x['sentence']))
    if ty=='gaps':
        g=[m.split('|') for m in re.findall(r'__([^_]+)__',p['text'])]
        if not g: bad.append((w,'нет пропусков'))
        if p.get('mode')=='drag' and p.get('bank'):
            B=list(p['bank'])
            for o in g:
                h=[x for x in o if x in B]
                if not h: bad.append((w,'нет фишки',o,B)); break
                B.remove(h[0])
        if p.get('mode')=='choice' and len(p.get('choices') or [])!=len(g): bad.append((w,'choices'))
        if p.get('mode')=='choice':
            for o,c in zip(g,p['choices']):
                if set(o)&set(c): bad.append((w,'вариант=ключ',o,c))
    if ty=='exact_input':
        for i in p['items']:
            if not i.get('accept'): bad.append((w,'accept'))
import urllib.parse
for n,k in K.items():
    for b,p in k.new.values():
        if p!=b['p']: chk(n,b,p)
for x in bad: print(x)
tot=0
for n,k in K.items():
    s,c=sql([k],f'vych28_{n}_20261228'); open(n+'.sql','w').write(s); tot+=c; print(n,c,len(s)//1024,'КБ')
print('всего',tot,'синтез',len(SINT)); json.dump(SINT,open('sint.json','w'),ensure_ascii=False,indent=1)
