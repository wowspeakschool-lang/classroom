# -*- coding: utf-8 -*-
"""90 мини-диктантов, где ребёнок не писал слово («выбери, как пишется», «перетащи слово»), -> буквы и письмо (30.12.2026).
k - буквы по картинке, l - буквы на слух, o - собери слово, s - впиши слово в предложение, x - слово, одна буква лишняя.
python3 build.py live.json -> zalit.sql, novye.json"""
import json,re,sys,random,collections
L=json.load(open(sys.argv[1])); V='Вспоминаем слова 🔤 '; M='Мини-диктант 📝 '
C={}; B={}; Q={}; err=[]
for c,u,ls,t,l,pub,n,ty,b,p,sn in L:
    if ty=='flashcards':
        for x in p['cards']: C.setdefault((c,u),{}).setdefault((x.get('text') or '').strip().lower(),x)
    else:
        B[(c,u,int(t[-1]))]=(b,ty,p,l,n,pub,sn)
        if ty=='quiz':
            for q in p['questions']:
                k=q['correct']; k=k[0] if isinstance(k,list) else k
                if q.get('audio'): Q[(c,u,q['options'][k]['text'].lower())]=q
def card(c,u,w):
    v=C[(c,u)]; w=w.lower()
    for k in (w,'a '+w,'to '+w,'an '+w):
        if k in v: return v[k]
    err.append(('net karty',c,u,w)); return {}
def pol(x,k,*g):
    if not x.get(k): err.append(('net '+k,*g))
    return x.get(k)
def bk(s): return re.sub(r'[\[\]]','',s),re.sub(r'\[([^\]]+)\]',lambda m:f'__{m.group(1)}|{m.group(1).upper()}__',s)
def pr(x,w,full): return (re.sub(r'\b'+re.escape(w)+r'\b','…',full,count=1)+' ' if full else '')
def blok(c,u,k,S,old):
    T=M if c=='sm1' else V
    if k=='o':
        it=[]
        for s in S:
            s,_,tr=s.partition('='); w,_,full=s.partition('<'); x={'words':list(w),'sentence':w}
            if tr: x['prompt']=tr
            else:
                k_=card(c,u,full or w); t=pol(k_,'translation',c,u,w); x['prompt']=f"{full.replace(w,'…',1)} ({t})" if full else t; x['image']=pol(k_,'image',c,u,w)
                if full: assert re.search(r'\b'+w+r'\b',full),s
            it.append(x)
        return 'order',{'title':T+('Посмотри на картинку и собери слово из букв' if 'image' in it[0] else 'Собери слово из букв'),'items':it}
    if k=='l':
        W=[bk(s) for s in S]; K=[Q.get((c,u,w.lower())) or card(c,u,w) for w,_ in W]
        return 'gaps',{'mode':'type','title':T+('Послушай слово и впиши пропущенные буквы' if c=='sm1' else 'Послушай и впиши пропущенные буквы'),'text':'\n'.join(t for _,t in W),'line_audio':[pol(x,'audio',c,u,w[0]) for x,w in zip(K,W)],'line_audio_tts':[pol(x,'audio_tts',c,u,w[0]) for x,w in zip(K,W)]}
    if k=='k':
        W=[bk(s) for s in S]; K=[card(c,u,w) for w,_ in W]; im=[x.get('image') for x in K]
        if any(im) and not all(im): err.append(('kartinki ne u vseh',c,u))
        p={'mode':'type','title':T+('Посмотри на картинку и впиши пропущенные буквы' if any(im) else 'Впиши пропущенные буквы'),'text':'\n'.join(f"{t} ({pol(x,'translation',c,u,w)})" for (w,t),x in zip(W,K))}
        if any(im): p['line_image']=im
        return 'gaps',p
    if k=='x':
        it=[]
        for s in S:
            s,_,full=s.partition('<'); w,e=s.split('+'); x=card(c,u,full or w); r=random.Random(w)
            while True:
                a=list(w+e); r.shuffle(a); j=''.join(a)
                if w[:3] not in j and w[-3:] not in j: break
            t=pol(x,'translation',c,u,w)
            acc=[w,w.capitalize()]+([full] if full else ['a '+w])
            it.append({'image':pol(x,'image',c,u,w),'prompt':(f"{full.replace(w,'…',1)} ({t})" if full else f'{t}')+' - '+' '.join(a),'accept':acc})
        return 'exact_input',{'title':V+'Составь слово из букв и напиши его. Одна буква лишняя','items':it}
    assert k=='s' and old[2]['mode']=='drag'
    p=json.loads(json.dumps(old[2])); p['mode']='type'; p['title']=S or M+'Посмотри на картинку и впиши слово в предложение'
    for a,b_ in (('__take a photo__','__take a photo|take a picture__'),('__paint a picture__','__paint a picture|draw a picture__')): p['text']=p['text'].replace(a,b_)
    return 'gaps',p
N={}; F={}
for s in open('spec.txt',encoding='utf-8'):
    s=s.strip()
    if s[0]=='@': c,u=s[1:].split('.'); u=int(u); continue
    h,k=int(s[0]),s[1]; S=s[3:]
    if k!='s': S=S.split('; '); assert len(S)==5,(c,u,s)
    old=B[(c,u,h)]; assert old[1]=='quiz' or old[2].get('mode')=='drag',(c,u,h)
    N[old[0]]=blok(c,u,k,S,old); F[(c,u,h)]=k
ost=[k for k,v in B.items() if (v[1]=='quiz' or v[2].get('mode')=='drag') and v[0] not in N]
print('oshibki',err); print('ne zameneno',ost); print(len(N),collections.Counter(F.values()))
def z(ty,p): return [m for m in re.findall(r'^(.*?__.*)$',p.get('text',''),re.M)] if ty=='gaps' and p['mode']=='type' else []
for (c,u,h),k in F.items():
    a=z(*N[B[(c,u,h)][0]])
    for h2 in range(2,9):
        v=B.get((c,u,h2))
        if h2!=h and v and k in 'kl':
            b_=z(*(N.get(v[0]) or (v[1],v[2])))
            st=lambda q:{re.sub(r' \(.*','',i) for i in q}
            d=st(a)&st(b_)
            if len(d)>1: print('te zhe propuski',c,u,h,h2,d)
ids=sorted(N); D={v[0]:v for v in B.values()}
o=['do $q$ declare n int; begin',"create table classroom_backup_mini_diktanty90_20261230 as select * from classroom_blocks where id in ("+','.join(f"'{i}'" for i in ids)+');','alter table classroom_backup_mini_diktanty90_20261230 enable row level security;']
for b in ids:
    ty,p=N[b]; j=json.dumps(p,ensure_ascii=False); q=json.dumps(D[b][2],ensure_ascii=False); assert '$b$' not in j+q
    o.append(f"update classroom_blocks set type='{ty}',payload=$b${j}$b$::jsonb,updated_at=now() where id='{b}' and payload=$b${q}$b$::jsonb; get diagnostics n=row_count; if n<>1 then raise exception 'blok {b}'; end if;")
o.append('end $q$;'); open('zalit.sql','w').write('\n'.join(o)+'\n'); json.dump({b:N[b] for b in ids},open('/tmp/claude-0/s/329328240487/scratchpad/m90/novye.json','w'),ensure_ascii=False)
json.dump({b:list(k) for k,b in ((k,B[k][0]) for k in F)},open('/tmp/claude-0/s/329328240487/scratchpad/m90/gde.json','w'))
