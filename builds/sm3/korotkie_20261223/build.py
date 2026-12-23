import sys,json,re,hashlib,copy
sys.path.insert(0,'/home/user/classroom/builds/sm3/korotkie_20261223')
from zadaniya import UROKI,M,AUDIO
from ids import R,lid
P='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
def full(o):
    if isinstance(o,dict): return {k:full(v) for k,v in o.items()}
    if isinstance(o,list): return [full(x) for x in o]
    if isinstance(o,str): return re.sub(r'@(?=(site|uploads|sm\d|gg|wow|reading|voice)[^ ]*/)',P,o)
    return o
def get(c,u,h,b):
    L=lid(c,u,h); r=[r for r in R if r[5]==L and r[6]==b][0]; return r[8],r[7],full(r[9]),L
Q=lambda o:'$j$'+(o if isinstance(o,str) else json.dumps(o,ensure_ascii=False))+'$j$'
edits=[]
def ed(c,u,h,b,f,typ=None):
    i,t,p,L=get(c,u,h,b); n=copy.deepcopy(p); r=f(n); n=r if isinstance(r,dict) else n
    assert n!=p,(c,u,h,b); edits.append((i,t,typ or t,p,n,(c,u,h,b),L))
def rep(*prs):
    def f(p):
        s=json.dumps(p,ensure_ascii=False)
        for a,b in prs:
            assert a in s,a; s=s.replace(a,b)
        return json.loads(s)
    return f
def glos(*w):
    h='<p><b>Слова, которые помогут</b></p><p>'+'<br>'.join(f'<b>{a}</b> — {b}' for a,b in w)+'</p>'
    def f(p): p['material']=(p.get('material','') +h)
    return f
W3='wow-dragon-'
def sm1ft(p):
    p['html']=p['html'].replace('<li>Where is the crocodile?</li><li>Where is the monkey?</li><li>Where is the frog?</li>','<li>Where is the dog?</li><li>Where is the ball?</li><li>Where are the ducks?</li>').replace('I can see a boat. There are two elephants. The crocodile is in the water.','There is a kite. There are six children. The boy is on the bike.')
    assert 'monkey' not in p['html'] and 'boat' not in p['html']
    p['sample']=P+'sm1/sm1_final_b7_v2.mp3'; p['sample_tts']['text']='There is a kite. There are six children. The boy is on the bike.'
ed('sm1',10,'T',7,sm1ft)
def brave(p): p['questions'][1]['q']='Who is brave?<br><span style="font-size:15px;color:#777">brave — смелый</span>'
ed('sm1',6,4,9,brave)
def pravilo(p):
    p['title']='Составь правило: перетащи слова в пропуски'
    p['bank']=['ing','Flying','Riding','Ride','Rides','Fly']
    p['text']="Когда говорим о занятии, к глаголу добавляем __ing__.\n__Flying__ a kite is difficult.\n__Riding__ is great.\nSwimming is fun. = Swimming's fun."
ed('sm2',8,2,6,pravilo)
ed('sm3',2,6,5,glos(('spinach','шпинат'),('lettuce','листовой салат'),('asparagus','спаржа'),('pumpkin','тыква'),('beetroot','свёкла')))
ed('sm3',5,7,4,glos(('climate change','изменение климата'),('pollution','загрязнение'),('floods','наводнения'),('poles melting','тают льды на полюсах')))
ed('sm3',5,7,5,glos(('oxygen','кислород'),('pollution','загрязнение'),('corals','кораллы')))
ed('sm3',5,8,3,rep(('owl / puffin / lion','owl (сова) / puffin (тупик — морская птица) / lion')))
ed('sm3',8,7,3,glos(('species','виды животных'),('reefs','рифы'),('is named after','назван в честь'),('season','сезон, время года'),('gallon','галлон, больше четырёх литров')))
ed('gg1',4,4,4,glos(('parcel','посылка'),('spills','проливает'),('hurts','делает больно')))
def wd56(p):
    p['questions']=p['questions'][1:]
    for q in p['questions']:
        assert q['options'][0]['text']=='brave'; q['options']=q['options'][1:]; q['correct']=[c-1 for c in q['correct']]
ed(W3+'1',3,56,7,wd56)
vid=lambda u:'<p><b>Видео к заданию</b></p><p><video controls preload="metadata" src="%s"></video></p>'%u
def geroi(p):
    o=[dict(text='зелёный герой'),dict(text='фиолетовый герой')]
    return dict(title='Посмотри видео ещё раз и выбери, кто это сказал',material=vid(get('gg2',4,2,8)[2]['url']),questions=[dict(q=q,type='single',correct=[c],options=o) for q,c in [("You're faster than me at juggling.",1),("I'm better than you at tricks.",0),("Yes, but I'm more surprising than you!",1)]])
ed('gg2',4,2,9,geroi,'quiz')
def tch(p): p['audio']=P+'sm0/u5/sm0_u5_hw2_b11_v2.mp3'; p['audio_tts']['text']='He is a teacher. She is a vet.'
ed('sm0',5,2,11,tch)
def blue(p): p['sample']=P+'wowdragon/wd2_hw75_b13_v2.mp3'; p['sample_tts']['text']='I have blue shoes and a green T-shirt.'
ed(W3+'2',300,75,13,blue)
ed('sm1',3,3,5,rep(('What color','What colour')))
def bezsome(p): p['bank']=[x for x in p['bank'] if x not in('some','any')]
ed('sm1',2,3,12,bezsome)
ed('sm1',6,'T',6,rep(("There's a television","There's a TV")))
def run(p): p['text']=p['text'].replace('Max can run __fast__.','Max can __run__ fast.'); p['choices'][4]=['swim','sing']
ed('sm1',8,'T',7,run)
ed('sm2',3,'T',4,rep(('gotten','gets')))
def it(i,s): 
    def f(p): p['items'][i]=dict(p['items'][i],words=s.split('|'),sentence=s.replace('|',' '))
    return f
ed('sm2',4,'T',5,it(4,'Would|you|like|some|strawberries?'))
def sport(p): p['text']='1. You do it in the water — __swimming__.\n2. You play it with a racket on a big court — __tennis__.\n3. You play it with a bat on a table — __table tennis__.\n4. You run, jump and throw, and you do it on a track — __athletics__.\n5. You play it on ice — __hockey__.'
ed('sm2',8,'T',4,sport)
ed('sm2',8,'T',6,it(0,'Flying|a kite|is|fun.'))
def animals(p): p['items'][2]=dict(p['items'][2],words=['We','love','reading','about','animals.'],sentence='We love reading about animals.')
ed('sm3',1,'T',5,animals)
def film(p):
    p['items'][0].update(words=['Pete','went','to','the library.'],sentence='Pete went to the library.'); p['items'][2].update(words=['I','liked','this','film.'],sentence='I liked this film.')
ed('sm3',7,'T',5,film)
ed('gg1',2,2,7,rep(('big for the hanger','big for me')))
ed('gg1',5,2,6,rep(('like an elephant.','like an elephant. (stomp — громко топать)')))
ed('gg2',3,1,7,rep((' without disturbing anyone',''),('favourite device','favourite gadget'),('his devices','his gadgets'),('pictures and documents','pictures'),("Jack's mom","Jack's mum")))
ed('sm3',8,5,4,rep(('Последнее задание — текст для чтения','А теперь — текст для чтения')))
# новый блок карточек WD2 ДЗ 36
def card(u,h,w): return [c for c in get(W3+'2',u,h,2)[2]['cards'] if c['text']==w][0]
wd36=('flashcards',dict(title='Вещи в дорогу. Нажми на карточку и повтори слово за голосом.',cards=[card(200,42,'camera'),card(200,42,'suitcase'),card(200,37,'tickets')]))
plan={lid(W3+'2',200,36):[1,2,wd36]+list(range(3,12))}
for k,v in UROKI.items(): plan[[r[5] for r in R if r[5].startswith(k)][0]]=v
for L,v in plan.items():
    for x in v:
        if isinstance(x,tuple) and x[0]=='match' and x[1]['pairs'][0]==AUDIO:
            cs={c['text']:c for r in R if r[5]==L and r[7]=='flashcards' for c in full(r[9])['cards']}
            x[1]['pairs']=[dict(left='🔊',right=w,left_audio=cs[w]['audio'],right_image=cs[w]['image'],left_audio_tts=cs[w]['audio_tts']) for w in x[1]['pairs'][1:]]
# проверки
imgs=set()
def chk(t,p,w):
    if t=='quiz':
        for q in p['questions']:
            o=[json.dumps(x) for x in q['options']]; assert len(set(o))==len(o),w; assert all(0<=c<len(o) for c in q['correct']),w
    if t=='match': r=[x['right'] for x in p['pairs']]; assert all(r) and len(set(r))==len(r)<=8,w
    if t=='order':
        for i in p['items']: assert ' '.join(i['words'])==i['sentence'],w; assert not any(x in('a','an','the') for x in i['words']),w
    if t=='gaps':
        g=re.findall(r'__([^_]+)__',p['text']); assert g,w
        if p.get('mode')=='choice': assert len(g)==len(p['choices']) and all(a.split('|')[0] not in c for a,c in zip(g,p['choices'])),w
        if p.get('mode')=='drag': assert all(p['bank'].count(x)>=g.count(x) for x in set(g)),(w,g)
    if t=='truefalse': assert not any('<' in s['text'] for s in p['statements']),w
    s=json.dumps(p,ensure_ascii=False); assert '$j$' not in s and 'classroom.wowteach' not in s and '"@' not in s,w
    imgs.update(re.findall(re.escape(P)+r'[^"\\ ]+',s))
for e in edits: chk(e[2],e[4],e[5])
sql=['-- этап 3 вычитки и добавки к домашкам SM3, 23.12.2026','create table classroom_backup_vychitka_e3_20261223 as select * from classroom_blocks where lesson_id in ('+','.join(f"'{x}'" for x in sorted({e[6] for e in edits}|set(plan)))+');']
for i,t,nt,p,n,w,L in edits:
    sql.append(f"update classroom_blocks set type='{nt}', payload={Q(n)}::jsonb where id='{i}' and type='{t}' and payload={Q(p)}::jsonb;\nget diagnostics k=row_count; if k<>1 then raise exception 'ne sovpalo {w}'; end if;".replace("('","(").replace("', ",", ").replace("'T'","T") if False else f"update classroom_blocks set type='{nt}', payload={Q(n)}::jsonb where id='{i}' and type='{t}' and payload={Q(p)}::jsonb;\nget diagnostics k=row_count; if k<>1 then raise exception 'ne sovpalo {i}'; end if;")
novyh=0
for L,v in plan.items():
    old=sorted([(r[6],r[8]) for r in R if r[5]==L]); refs=[x for x in v if isinstance(x,int)]
    assert sorted(refs)==[a for a,_ in old],(L,refs,old); ids=dict(old)
    sql.append(f"if (select count(*) from classroom_blocks where lesson_id='{L}')<>{len(old)} then raise exception 'urok izmenilsya {L}'; end if;\nupdate classroom_blocks set sort_order=sort_order+1000 where lesson_id='{L}';")
    for n,x in enumerate(v):
        if isinstance(x,int): sql.append(f"update classroom_blocks set sort_order={n} where id='{ids[x]}';")
        else: chk(x[0],x[1],(L,n+1)); novyh+=1; sql.append(f"insert into classroom_blocks(lesson_id,type,payload,sort_order) values('{L}','{x[0]}',{Q(x[1])}::jsonb,{n});")
body='do $mig$ declare k int; begin\n'+'\n'.join(sql)+'\nend $mig$;\n'
open('/home/user/classroom/builds/sm3/korotkie_20261223/zalit.sql','w').write(body)
open('urls.txt','w').write('\n'.join(sorted(imgs))); json.dump([[e[0],e[4]] for e in edits],open('edits.json','w'),ensure_ascii=False)
print('правок',len(edits),'новых',novyh,'уроков',len(plan),'байт',len(body.encode()),hashlib.md5(body.encode()).hexdigest(),'ссылок',len(imgs))
for L,v in plan.items(): print(L[:8],len(v),[x if isinstance(x,int) else x[0] for x in v])
