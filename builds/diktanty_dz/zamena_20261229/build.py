# -*- coding: utf-8 -*-
"""Мини-диктанты: замена «найди ошибку» и одинаковых ДЗ 4 на разные форматы, чистка подсказок (29.12.2026).
python3 build.py live.json -> zalit.sql"""
import json,re,sys,hashlib,collections
L=json.load(open('live.json')); V='Вспоминаем слова 🔤 '; M='Мини-диктант 📝 '
C={}; B={}; err=[]
for c,u,t,l,n,ty,b,p,pub,sn in L:
    if ty=='flashcards':
        for x in p['cards']: C.setdefault((c,u),{}).setdefault((x.get('text') or '').strip(),x)
    else: B[(c,u,int(t[-1]))]=[b,ty,p,l,n,pub,sn]
def card(c,u,w,aud=False):
    v=C.get((c,u),{})
    for k in (w,'a '+w,'to '+w,'an '+w):
        if k in v:
            x=v[k]
            if aud and not (x.get('audio') and x.get('audio_tts')): err.append(('net zvuka',c,u,w))
            return x
    err.append(('net karty',c,u,w)); return {}
def bk(s):
    w=re.sub(r'[\[\]]','',s); return w,re.sub(r'\[([^\]]+)\]',lambda m:f'__{m.group(1)}|{m.group(1).upper()}__',s)
def blok(c,u,k,S):
    if k=='o':
        it=[]
        for s in S:
            w,_,tr=s.partition('='); x={'words':list(w),'sentence':w}
            if tr: x['prompt']=tr
            else:
                k_=card(c,u,w); x['prompt']=k_.get('translation'); x['image']=k_.get('image')
                if not x['image'] or not x['prompt']: err.append(('net kart/perevoda',c,u,w))
            it.append(x)
        return 'order',{'title':V+('Посмотри на картинку и собери слово из букв' if 'image' in it[0] else 'Собери слово из букв'),'items':it}
    if k=='l':
        W=[bk(s) for s in S]; K=[card(c,u,w,True) for w,_ in W]
        return 'gaps',{'mode':'type','title':V+'Послушай и впиши пропущенные буквы','text':'\n'.join(t for _,t in W),'line_audio':[x.get('audio') for x in K],'line_audio_tts':[x.get('audio_tts') for x in K]}
    if k=='k':
        W=[bk(s) for s in S]; K=[card(c,u,w) for w,_ in W]
        return 'gaps',{'mode':'type','title':V+'Посмотри на картинку и впиши пропущенные буквы','text':'\n'.join(f"{t} ({x.get('translation')})" for (_,t),x in zip(W,K)),'line_image':[x.get('image') for x in K]}
    A=[re.search('__(.+?)__',s).group(1) for s in S]; assert len(set(A))==5
    K=[card(c,u,a if k=='d' else s.replace('__','')) for a,s in zip(A,S)]
    if not all(x.get('image') for x in K): err.append(('net kartinki',c,u,A))
    return 'gaps',{'mode':'drag','title':V+('Посмотри на картинку и перетащи слово в предложение' if k=='d' else 'Посмотри на картинку и дополни фразу: перетащи слово на место'),'text':'\n'.join(s.replace("'",'’') for s in S),'line_image':[x.get('image') for x in K]}
N={}; F={}
for s in open('spec.txt',encoding='utf-8'):
    s=s.strip()
    if s[0]=='@': c,u=s[1:].split('.'); u=int(u); continue
    h,k,S=int(s[0]),s[1],s[3:].split('; '); assert len(S)==5,(c,u,s)
    old=B[(c,u,h)]; assert old[4]==2 and old[2]['title'].startswith(M),(c,u,h)
    N[old[0]]=blok(c,u,k,S); F[(c,u,h)]=k
zag=pod=0
for (c,u,h),(b,ty,p,l,n,pub,sn) in B.items():
    if b in N: continue
    q=json.loads(json.dumps(p)); q['title']=q['title'].replace(', как в тесте','')
    if q['title']!=p['title']: zag+=1
    if ty=='exact_input' and 'Послушай и напиши' in q['title']:
        for i in q['items']:
            if re.match('(одно|два|три|четыре|пять|шесть) слов|слово с артиклем',i.get('prompt','')): i['prompt']=''; pod+=1
            elif i.get('prompt'): print('podskazka ostalas',c,u,h,i['prompt'])
            a=i['accept']
            if any(x.lower().startswith(('a ','an ','to ')) for x in a) and not any(not x.lower().startswith(('a ','an ','to ')) for x in a): err.append(('tolko s artiklem',c,u,h,a))
    if q!=p: N[b]=(ty,q)
ost=[k for k,v in B.items() if 'ошибкой' in v[2]['title'] and v[0] not in {b for b in N if N[b][0]!='exact_input'}]
print('oshibki:',err); print('ne zamenena oshibka:',ost); print('vsego blokov',len(N),'novyh',len(F),'zagolovkov',zag,'podskazok',pod, collections.Counter(F.values()))
ids=sorted(N); D={v[0]:v for v in B.values()}
o=['do $q$ declare n int; begin',"create table classroom_backup_mini_diktanty_20261229 as select * from classroom_blocks where id in ("+','.join(f"'{i}'" for i in ids)+');','alter table classroom_backup_mini_diktanty_20261229 enable row level security;']
for b in ids:
    ty,p=N[b]; j=json.dumps(p,ensure_ascii=False); old=json.dumps(D[b][2],ensure_ascii=False); assert '$b$' not in j+old
    o.append(f"update classroom_blocks set type='{ty}',payload=$b${j}$b$::jsonb,updated_at=now() where id='{b}' and payload=$b${old}$b$::jsonb; get diagnostics n=row_count; if n<>1 then raise exception 'blok {b}'; end if;")
o.append('end $q$;'); open('zalit.sql','w').write('\n'.join(o)+'\n')
json.dump({b:N[b] for b in ids},open('novye.json','w'),ensure_ascii=False)
# слова предложений - для сверки с курсом
W=collections.defaultdict(set)
for (c,u,h),k in F.items():
    if k in 'df':
        for w in re.findall(r"[A-Za-z]{3,}",N[B[(c,u,h)][0]][1]['text']): W[c].add(w.lower())
json.dump({c:sorted(w) for c,w in W.items()},open('slova.json','w'))
print("with w(c,s) as (values "+','.join(f"('{c}',array[{','.join(repr(x) for x in sorted(w))}])" for c,w in W.items())+")"[:0],file=open('vq.txt','w'))
