"""Правки этапа 4 генеральной вычитки (SM0). Вход: выгрузки sm0.json и rd.json (Reading 7-9), выход: zalit.sql.
python3 build.py <папка с выгрузками>"""
import json,sys,copy,re
D=sys.argv[1]; R=json.load(open(D+'/sm0.json')); Q=json.load(open(D+'/rd.json'))
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
UP=lambda n:f'{S}uploads/{n}_tts_{n}.mp3'; Z=S+'reading10/zvuki/'; NEW=S+'site/media/sm0/new/'
T=lambda t,v='en_US-amy':{'text':t,'voice':v}
def L(src):
    o={}
    for r in src: o.setdefault((r[0],r[2]),[]).append({'id':r[7],'type':r[6],'p':copy.deepcopy(r[8]),'les':r[4],'was':r[5],'old':r[8],'ot':r[6]})
    return o
A=L(R); B=L(Q); ch=set()
H=lambda n:f'Homework {n}'
TST=lambda u:next(k[1] for k in A if k[0]==u and k[1].endswith('Test'))
def b(u,t,n,src=None):
    x=next(z for z in (src or A)[(u,t)] if z['was']==n); return x
def P(u,t,n,src=None): return b(u,t,n,src)['p']
def title_q(p,title,f):
    p['title']=title
    for q in p['questions']: q['q']=f(q['q'])
after=lambda ch_:(lambda s:s.split(ch_)[-1].strip())
def samp(p,t,url,v='en_US-amy'): p['sample']=url; p['sample_tts']=T(t,v)
def ins(u,t,after_no,typ,p):
    l=A[(u,t)]; i=next(k for k,z in enumerate(l) if z['was']==after_no); j=i+1
    while j<len(l) and l[j]['was'] is None: j+=1
    l.insert(j,{'id':None,'type':typ,'p':p,'les':l[0]['les'],'was':None,'old':None,'ot':None})
def drop(u,t,n): A[(u,t)]=[z for z in A[(u,t)] if z['was']!=n]
YN=[{'text':'👍 Yes'},{'text':'👎 No'}]
def yn(title,html,qs): return {'title':title,'material':html,'questions':[{'q':q,'type':'single','correct':[0 if y else 1],'options':copy.deepcopy(YN)} for q,y in qs],'needs_review':False}

# --- А. ошибки
p=P(0,H(5),10); p['title']='Послушай числа и выбери все, которые услышал'; q=p['questions'][0]; q['q']=''
for o in q['options']: o.pop('audio',None)
p=P(5,H(1),10)
for q,(t,n) in zip(p['questions'],[('This is my mum.',1789154764586),('This is my grandpa.',1797930856818),('This is my sister.',1797930859193)]):
    assert q['audio_tts']['text'].startswith('Thi is') and q['audio_tts']['text'][8:]==t[9:],(q['audio_tts'],t); q['audio']=UP(n); q['audio_tts']=T(t)
samp(P(5,H(2),11),"She's a vet.",UP(1797930597157))
p=P(2,H(1),9); assert p['items'][2]['accept'][0]=='zip'; p['items'][2]={'image':NEW+'brother.webp','accept':['brother','Brother','BROTHER'],'prompt':'брат'}
P(2,H(5),6).pop('line_image')
p=P(4,TST(4),1); assert ' — последний в курсе' in p['html']; p['html']=p['html'].replace(' — последний в курсе','')
p=P(4,TST(4),14); assert ' — и весь курс' in p['html']; p['html']=p['html'].replace(' — и весь курс','')
def txt(u,n,qs):
    x=b(u,H(6),n); h=x['p']['html']; assert h.startswith('<h3>Прочитай текст</h3>'); x['type']='quiz'
    x['p']=yn('Прочитай текст и предложения. Это правда?',h.replace('<h3>Прочитай текст</h3>',''),qs)
txt(3,6,[('Tom is a vet.',1),("Tom's got a cat.",0),('Kate is a doctor.',0),("Kate's got three books.",1)])
txt(4,8,[("Ann's got a red ball.",1),("Ann's reading a book.",0),("Sam's reading a book.",1),("Sam's got a dog.",0)])
p=P(1,H(4),9); n=len(p['html']); p['html']=re.sub(r'<p>Можешь послушать.*?</p>','',p['html']); assert len(p['html'])<n
for u,t,no in((4,H(3),7),(4,TST(4),12)):
    p=P(u,t,no); p['title']='Представь, что ты — каждый из этих детей 🎤'
    h=re.sub(r'<p>Потом нажми.*?</p>','<p>Потом нажми на микрофон и скажи за каждого, что ты делаешь.</p>',p['html']); assert h!=p['html']; p['html']=h
P(4,TST(4),9)['questions'][2]['q']='Что она делает?'
q=P(3,H(4),7)['questions'][4]; assert q['audio_tts']['text']=='Is he a vet.'; q['audio']=UP(1789072696607); q['audio_tts']=T('Is he a vet?','en_GB-alba')
q=P(1,H(3),7)['questions'][2]; assert 'mon_orange' in q['options'][1]['image']; q['options'][1]['image']=NEW+'mon_green.webp'
def jem(p):
    n=0
    for q in p['questions']:
        for i,o in enumerate(q['options']):
            if o['text']=='jem': assert i not in q['correct']; o['text']='jum'; n+=1
    assert n==1
jem(P(2,H(2),6)); jem(P(2,TST(2),2)); jem(P(2,H(2),5,B))
# --- Б. образцы
samp(P(1,H(2),9),'Two green ears.',S+'sm0/obrazcy/two_green_ears.mp3')
samp(P(3,H(4),8),'Is he a doctor?',UP(1789071155529),'en_GB-alba')
samp(P(3,TST(3),9),"He's a doctor.",UP(1789072476515),'en_GB-alba')
samp(P(3,TST(3),10),'Is he a vet?',UP(1789072696607),'en_GB-alba')
samp(P(5,H(1),13),"I've got three eyes.",S+'sm0/obrazcy/three_eyes.mp3')
samp(P(5,H(1),14),'This is my mum.',UP(1789154764586))
for u,t,no in((5,H(2),12),(5,'Final Test',15)):
    p=P(u,t,no); samp(p,'Are you painting a picture?',UP(1789152054367)); h=p['html'].replace('вопроса про детей на картинках','вопроса детям на картинках'); assert h!=p['html']; p['html']=h
for t,no in((H(1),9),(H(2),6)): samp(P(4,t,no),'Swim.',UP(1797930522019),'en_GB-alba')
# --- В. инструкции
for u,t,no in((1,H(1),8),(3,H(1),9),(3,H(2),8),(4,H(1),7)):
    p=P(u,t,no); assert p['title'].startswith('Соедини слово с картинкой') and all(x.get('left_audio') and not x.get('left') for x in p['pairs']),(u,t,no,p['pairs'][0]); p['title']='Послушай слово и соедини его с картинкой'
for u,t,no in((3,H(6),7),(3,TST(3),7)):
    for q in P(u,t,no)['questions']: assert q['q']=='Послушай слово и выбери картинку.'; q['q']='Послушай и выбери картинку.'
def cells(p):
    p['title']='Послушай слово и впиши пропущенные буквы'
    p['text']=re.sub(r'__([a-z])([a-z])\|([A-Z])([A-Z])__',lambda m:f'__{m[1]}|{m[3]}____{m[2]}|{m[4]}__',p['text'])
for u,t,no in((4,H(1),8),(4,H(5),4),(4,H(6),6),(5,H(2),10)): cells(P(u,t,no))
for u,t,no in((3,H(4),3),(3,TST(3),3),(5,'Final Test',3)):   # th / sh одной клеткой - к общему виду
    p=P(u,t,no); p['text']=re.sub(r'__([a-z])([a-z])\|[A-Z][a-z]\|([A-Z])([A-Z])__',lambda m:f'__{m[1]}|{m[3]}____{m[2]}|{m[4]}__',p['text'])
def slash(p):
    p['title']='Послушай звук и выбери слово, в котором он есть'
    for q in p['questions']: assert '/sh/' in q['q'] and q.get('audio'); q['q']=''
slash(P(3,H(5),4)); slash(P(3,H(5),5,B))
q=P(4,TST(4),5)['questions'][0]; q['q']='Послушай звук и выбери ВСЕ слова, где он есть.'; q['audio']=Z+'ar.mp3'
for u,t,no in((2,H(3),8),(5,'Final Test',13)):
    p=P(u,t,no); assert 'Расскажи про свою семью' in p['title']; p['title']=p['title'].replace('свою','эту')
P(2,H(1),10)['title']='Назови людей на картинках 🎤'; P(2,H(1),10)['html']=P(2,H(1),10)['html'].replace('<p>Посмотри на картинки. Нажми','<p>Нажми')
big='Это большая буква. Выбери её маленькую пару.'
title_q(P(0,H(4),4),big,after('.')); title_q(P(1,H(4),3),big,after(':'))
title_q(P(0,H(4),4,B),big,after('.')); title_q(P(1,H(4),3,B),big,after(':'))
mis='Послушай слово и выбери букву, которой в нём не хватает'
title_q(P(1,H(2),5),mis,after(':')); title_q(P(1,H(2),4,B),mis,after(':'))
title_q(P(0,H(5),6),'Прочитай слово и выбери картинку.',after('.')); title_q(P(1,H(3),5),'Прочитай слово и выбери картинку.',after(':'))
title_q(P(1,H(6),7),'Прочитай фразу и выбери картинку.',after('.'))
for u,t,no in((2,H(6),6),(3,H(6),5),(4,H(6),9),(5,'Final Test',6)):
    title_q(P(u,t,no),'Прочитай предложение. Картинка к нему подходит?',lambda s:re.fullmatch(r'Прочитай: (.*?) Картинка подходит\?',s)[1])
# --- Г. устройство
def merge(u,t,ns,title=None):
    p=P(u,t,ns[0])
    for n in ns[1:]: p['questions']+=P(u,t,n)['questions']; drop(u,t,n)
    if title: p['title']=title; [q.__setitem__('q','') for q in p['questions']]
merge(4,H(6),[3,4,5],'Послушай звук и выбери ВСЕ слова, где он есть')
merge(1,H(4),[7,8],'Посмотри на монстра, послушай и выбери число')
l=A[(4,H(6))]; sp=next(z for z in l if z['was']==7); l.remove(sp); l.insert(len(l)-1,sp)
g=P(2,H(2),8)['groups']; g[0]['audio']=Z+'j.mp3'; g[1]['audio']=Z+'qu.mp3'; drop(2,H(2),7)
W=['mouth','eyes','ears','head']; hob={'играть в футбол':'play football','бегать':'run','рисовать красками':'paint a picture','плавать':'swim','читать':'read','танцевать':'dance','рот':'mouth','глаза':'eyes','уши':'ears','голова':'head'}
for u,t,no in((1,H(1),2),(4,H(1),2),(4,H(2),2)):
    for c in P(u,t,no)['cards']: assert not c['text']; c['text']=hob[c['translation']]
AU={'tap':1797230843038,'pat':1797230845156,'ten':1797230938958,'pen':1797230827167,'net':1797230829112,'duck':1797231097422,'sock':1797231060880,'day':1797231081076,'play':1797231077051}
order=lambda ws:{'title':'Послушай слово и собери его из букв 🔤','items':[{'words':list(w),'sentence':w,'audio':UP(AU[w]),'audio_tts':T(w+'.')} for w in ws]}
say=lambda s:{'title':'Нажми на микрофон и прочитай слова вслух 🎤','html':f'<p style="font-size:1.3em"><b>{s}</b></p>','needs_review':True}
ins(0,H(2),5,'order',order(['tap','pat']))
ins(0,H(4),4,'quiz',{'title':'Послушай слово и выбери, как оно пишется','needs_review':False,'questions':[{'q':'','type':'single','audio':UP(AU[w]),'audio_tts':T(w+'.'),'correct':[o.index(w)],'options':[{'text':x} for x in o]} for w,o in(('ten',['tin','ten','den']),('pen',['pen','pin','pan']),('net',['ten','nap','net']))]})
ins(1,H(6),7,'speaking',say('van · BOX · fox · SIX · vet'))
ins(4,H(2),3,'order',order(['duck','sock'])); ins(4,H(2),4,'speaking',say('duck · sock · kick · car · park'))
ins(4,H(5),3,'order',order(['day','play']))

# --- проверки
new=lambda x:x['old'] is None or x['p']!=x['old'] or x['type']!=x['ot']
E=0; edited=[]; les=set()
for src,nm in((A,'SM0'),(B,'Reading')):
    for k,l in src.items():
        moved=[z['was'] for z in l]!=[r for r in range(1,len(l)+1)]
        for i,x in enumerate(l):
            if new(x): edited.append((nm,*k,x['was'] or f'нов.{i+1}',x['type'])); les.add(x['les'])
            if moved: les.add(x['les'])
            if not new(x): continue
            p=x['p']; j=json.dumps(p,ensure_ascii=False)
            assert 'wowteach.ru/media' not in j and '@@' not in j
            if x['type']=='quiz':
                for q in p['questions']:
                    o=[json.dumps(o,sort_keys=True) for o in q['options']]; assert len(set(o))==len(o); assert all(c<len(o) for c in q['correct']) and q['correct']
                    assert p.get('title') or q['q'],(k,x['was'])
            if x['type']=='order':
                for q in p['items']: assert ''.join(q['words'])==q['sentence'] and q['audio']
            if x['type']=='gaps' and p.get('line_audio'): assert len(p['line_audio'])==len(p['text'].split('\n'))
            if x['type']=='speaking' and p.get('sample_tts'): assert p['sample']
n=lambda l:sum(z['type'] not in('text','video','flashcards') for z in l)
for k in((0,H(2)),(0,H(4)),(1,H(6)),(4,H(2)),(4,H(5)),(1,H(4)),(4,H(6))): print(k,n(A[k]),[(z['was'],z['type']) for z in A[k]])
print(len(edited),'блоков; уроков',len(les)); 
if '-v' in sys.argv:
    for e in edited: print(e)
urls=sorted({u for src in(A,B) for l in src.values() for x in l if new(x) for u in re.findall(r'https://[^"\\ ]+\.(?:mp3|webm|webp)',json.dumps(x['p']))}); open(D+'/urls.txt','w').write('\n'.join(urls))
json.dump([[k[0],0,k[1],'',l[0]['les'],i+1,x['type'],x['id'],x['p'],True] for k,l in A.items() for i,x in enumerate(l) if l[0]['les'] in les],open(D+'/posle.json','w'),ensure_ascii=False)
# --- SQL
o=[]; q=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"
ls=','.join(f"'{x}'" for x in sorted(les))
o.append(f"do $m$ begin if exists (select 1 from classroom_blocks where lesson_id in ({ls}) and updated_at > '2026-12-23 10:45+00') then raise exception 'uroki pravili posle vygruzki'; end if; end $m$;")
o.append(f"create table classroom_backup_vychitka_e4_20261223 as select * from classroom_blocks where lesson_id in ({ls});")
o.append(f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id in ({ls});")
for src in(A,B):
    for k,l in src.items():
        if l[0]['les'] not in les: continue
        for i,x in enumerate(l):
            if x['id'] is None: o.append(f"insert into classroom_blocks (lesson_id,type,payload,sort_order) values ('{x['les']}','{x['type']}',{q(x['p'])},{i});")
            elif new(x): o.append(f"update classroom_blocks set sort_order={i}, type='{x['type']}', payload={q(x['p'])} where id='{x['id']}';")
            else: o.append(f"update classroom_blocks set sort_order={i} where id='{x['id']}';")
o.append(f"delete from classroom_blocks where lesson_id in ({ls}) and sort_order>=1000;")
open('zalit.sql','w').write('\n'.join(o)+'\n'); print('delete ждём:',sum(1 for src in (A,B) for k,l in src.items())and len(R)+len(Q)-sum(1 for s in(A,B) for l in s.values() for z in l if z['id']))
