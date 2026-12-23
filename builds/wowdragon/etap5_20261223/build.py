"""Правки этапа 5 генеральной вычитки (Wow Dragon 1). Вход: выгрузка wd1.json, выход: zalit.sql, ozvuchka.json.
python3 build.py <папка с выгрузкой>"""
import json,sys,copy,re,collections
D=sys.argv[1]; R=json.load(open(D+'/wd1.json'))
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
I=S+'site/media/wow-dragon-1/'; LG=lambda x:I+'legacy/'+x+'.webp'; NW=lambda x:I+'new/'+x+'.webp'
N=lambda k:S+f'site/media/shared/listen/n{k}.webp'; WD=S+'wowdragon/'; Z=S+'reading10/zvuki/'
A={}
for r in R: A.setdefault(int(r[2].split()[1]),[]).append({'id':r[7],'type':r[6],'p':copy.deepcopy(r[8]),'les':r[4],'was':r[5],'old':r[8],'ot':r[6]})
b=lambda h,n:next(z for z in A[h] if z['was']==n)
P=lambda h,n:b(h,n)['p']
# --- звук: сначала ищем готовую запись той же фразы, иначе синтез
have={}
def scan(o):
    if isinstance(o,dict):
        for k,v in o.items():
            if k.endswith('_tts') and v and isinstance(v,dict):
                u=o.get(k[:-4])
                if u and '_tts_' in u: have.setdefault(v['text'].strip().lower().replace('!','.'),{}).setdefault(v['voice'],u)
        for v in o.values(): scan(v)
    elif isinstance(o,list): [scan(v) for v in o]
for r in R: scan(r[8])
synth={}
def au(t):
    k=t.strip().lower().replace('!','.'); h=have.get(k)
    if h: v='en_US-amy' if 'en_US-amy' in h else sorted(h)[0]; return h[v],{'text':t,'voice':v}
    s=re.sub(r'[^a-z]+','_',k).strip('_')[:60]; synth[s]=t
    return WD+f'etap5/{s}.mp3',{'text':t,'voice':'en_US-amy'}
def snd(o,t,key='audio'): o[key],o[key+'_tts']=au(t)
def samp(h,n,t): snd(P(h,n),t,'sample')
def html(h,n,t): P(h,n)['html']=f'<p>{t}</p>'
def rep(h,n,k,x,y):
    p=P(h,n); assert x in p[k],(h,n,p[k]); p[k]=p[k].replace(x,y)
def mute(o):
    for k in('audio','audio_tts'): o.pop(k,None)
SP='Нажми на микрофон и назови слова по-английски.'
def speak(h,n,title='Назови все слова, которые ты разложил 🎤',t=None,**kw):
    p=P(h,n); assert not p.get('speak'),(h,n); p['speak']={'title':title,'html':f'<p>{SP}</p>','needs_review':True}
    if t: snd(p['speak'],t)
FR='Нажми на карточку и повтори за голосом.'
def frazy(h,n): rep(h,n,'title','Нажми на карточку и повтори слово за голосом.',FR)
def drop(h,n): A[h]=[z for z in A[h] if z['was']!=n]
def rmimg(items,x):
    k=[i for i in items if x in i['image']]; assert len(k)==1,x; items.remove(k[0])
Q=lambda h,n,k=0:P(h,n)['questions'][k]

# --- А
snd(P(31,6),"I have a book, a pen and a bag. I don't have a pencil, a ball or a dog.")
snd(P(37,6),"I like the blue jeans and the green T-shirt. I don't like the yellow skirt or the purple skirt.")
snd(P(41,6),"I have a red jacket, blue jeans and purple shoes. I don't have a green skirt, a red T-shirt or yellow shoes.")
snd(P(42,6),"I have a blue T-shirt and jeans. I don't have a skirt, a jacket or shoes.")
rmimg(P(38,6)['groups'][0]['items'],'a5d3a8b3a555'); rmimg(P(45,6)['groups'][1]['items'],'1a2e3d7c8dd8')
p=P(49,4)['pairs']; assert [x['right'] for x in p]==['fly','swim','run','jump']
p[2]['left_image']=p[3]['left_image']; p.pop(3)
x=b(25,2); pr=x['p']['pairs']; im=[c['left_image'] for c in pr]; x['type']='quiz'
x['p']={'title':'Послушай, сколько зверят, и выбери картинку','needs_review':False,'questions':[
  {'q':'','type':'single','correct':[o.index(k)],'audio':pr[k]['right_audio'],'audio_tts':pr[k]['right_audio_tts'],'options':[{'text':pr[j]['right'],'image':im[j]} for j in o]} for k,o in((1,[2,1,0]),(0,[1,2,0]),(2,[2,0,1]))]}
p=P(40,4)['pairs']; p[0]['right_image']=LG('0f02bfd29b5f'); p[1]['right_image']=LG('a1d9a00ffd77')
for i,c in enumerate(P(70,9)['pairs']): c['right_image']=N(i+1)
P(70,9)['title']='Послушай, какие колёса, и найди машину.'
def seq(h,n,ts,total=None):
    p=P(h,n); assert len(p['items'])==len(ts)
    for i,t in zip(p['items'],ts):
        if t: snd(i,t)
    if total: snd(p,total)
seq(76,9,['Snowy.','Windy.','Rainy.','Sunny.'],'Snowy, windy, rainy, sunny.')
seq(78,9,['Glue stick.','Scizors.','Rubber band.',None])
P(66,6)['title']='Кто что умеет? Послушай столбик и положи туда картинки.'
P(69,5)['title']='Что в лесу, а что у реки? Послушай столбик и разложи картинки.'
P(72,7)['title']='Жарко или холодно? Послушай столбик и разложи картинки.'
q=Q(3,6); q['image']=LG('1fee84168ab5'); snd(q,'Fly!')
p=P(50,8); p['audio']=Q(50,7)['audio']; p['audio_tts']=Q(50,7)['audio_tts']; samp(50,8,'A red triangle.')
html(50,8,'Послушай Дракошу ещё раз: он ошибся! Посмотри на картинку, нажми на микрофон и скажи правильно, какие тут фигуры.')
html(45,9,'Послушай звук. Нажми на микрофон и назови слова, которые на него начинаются.'); samp(45,9,'Doll.')
rep(45,10,'html','на звук /d/','на этот звук'); P(45,10)['audio']=WD+'wd1_D.mp3'
Q(7,4,1)['q']='Выбери картинки, в которых есть звук с аудио.'
for h in(67,71):
    c=[c for c in P(h,2)['cards'] if c['text']=='triplet']; assert len(c)==1; c[0]['translation']='трёхместный велосипед'
P(70,11)['title']='Опиши свой велосипед 🎤'; html(70,11,'Нажми на микрофон и расскажи о трёхместном велосипеде, который у тебя получился. Послушай пример.')
for c in P(33,2)['cards']:
    if not c.get('translation'): c['translation']={'book':'книга','bag':'рюкзак, сумка','pen':'ручка','pencil':'карандаш'}[c['text']]

# --- Б. образцы
samp(2,9,'Dragon is happy.')
p=P(3,9); p['image']=LG('11c3e8085916'); html(3,9,'Нажми на микрофон и скажи, что умеет Дракоша.')
samp(8,11,'Three cats!')
P(23,10)['title']='Расскажи за котика 🎤'; html(23,10,'Представь, что ты котик. Нажми на микрофон и расскажи, что ты любишь.'); samp(23,10,"I'm a dinosaur. I like broccoli!")
P(23,11)['title']='Расскажи за единорога 🎤'; html(23,11,'Представь, что ты единорог. Нажми на микрофон и расскажи, что ты любишь, а что нет.'); samp(23,11,"I'm a cat. I like pizza. I don't like broccoli.")
P(25,10)['title']='Что умеет бабочка? 🎤'; html(25,10,'Нажми на микрофон и расскажи, что умеет бабочка.'); samp(25,10,'A fish can swim.')
samp(29,10,"It's a bag. It's small. It's red.")
P(36,10)['title']='Расскажи, что ты видишь 🎤'; samp(36,10,"It's a bag.")
samp(40,9,'Uniform.'); samp(42,7,'I have a blue T-shirt.')
samp(62,4,"It's a bathroom. I have a bath and a sink."); samp(62,5,"It's a living room. I have a sofa and a TV.")
samp(66,10,'A cat can run.'); samp(71,10,"We need shoes. We don't need a sofa.")
samp(77,11,"I'm hot. I need a bottle of water."); samp(79,11,'I have a bed and a wardrobe.')
samp(55,9,"It's a robot. It's small."); samp(58,10,'The teddy bear is clean.')
samp(34,10,"I have a pen. I don't have a bag."); samp(41,10,"It's Dragon. It's a red jacket.")
P(69,10)['title']='Что тебе понравилось в путешествии? 🎤'; html(69,10,'Нажми на микрофон и скажи, что тебе понравилось в путешествии. Послушай пример.')
samp(68,9,"It's a dog's house. We give it a ball."); samp(75,12,"It's a sofa.")

# --- В. инструкции
html(8,10,'Нажми на микрофон и скажи, кто это, сколько их и какого цвета.')
html(10,11,'Представь, что ты единорог. Нажми на микрофон и расскажи, что ты умеешь.'); P(10,11)['title']='Расскажи за единорога 🎤'
P(14,10)['title']='Назови животное 🎤'
P(60,9)['title']='Где кот? 🎤'; P(60,10)['title']='Какая мебель на кухне? 🎤'
P(4,4)['speak'].update(title='Назови цвета 🎤',html='<p>Нажми на микрофон и назови по-английски цвета всех столбиков.</p>')
P(8,6)['speak'].update(title='Посчитай вслух 🎤',html='<p>Нажми на микрофон и посчитай по-английски: сколько предметов на каждой картинке.</p>')
for h,n in((17,4),(21,2),(23,2),(31,2),(49,2)): frazy(h,n)
for h,n in((46,5),(47,5),(50,6)):
    for q in P(h,n)['questions']: assert q['q']=='Послушай и выбери всё, что услышал.'; q['q']='Послушай и выбери все подходящие картинки.'
Q(24,8)['q']='Послушай, что мы готовим, и выбери всё, что для этого нужно.'
P(7,2)['title']='Слова с волшебным звуком. Нажми на карточку и повтори слово за голосом.'
ZV='Послушай звук и разложи картинки: где он есть, а где его нет.'
def zvuk(h,n,url,name):
    p=P(h,n); p['title']=ZV; g=p['groups']; g[0]['name']=name; g[0]['audio']=url; g[1]['name']='🌸 другие'
zvuk(7,6,WD+'a.mp3','🍎'); zvuk(20,6,Z+'r.mp3','🐕')
snd(P(7,9),'Happy Dragon. Sad, sad, sad. Happy, happy cat.')
P(20,13)['audio']=Z+'r.mp3'; html(20,13,'Послушай звук. Нажми на микрофон и назови слова, в которых он есть, какие вспомнишь.')
samp(13,11,"It's a red robot. It is big.")
Q(15,8)['q']='Послушай, что мы строим, и выбери всё, что для этого нужно.'
rep(16,9,'title',' (1 из 2)','')
rep(18,2,'title','Вкусные слова.','Новые слова.')
P(36,5)['groups'][0]['name']='🏫 в школу'; P(36,7)['title']='Соедини: кому что нужно.'
html(44,10,'Вспомни школьные правила. Нажми на микрофон и назови их.')
P(48,6)['title']='Послушай звук в столбике и перетащи туда предметы, которые на него начинаются.'
P(56,9)['title']='Послушай и расставь комнаты по порядку.'
Q(70,10)['q']='На чём можно отправиться в путешествие? Нажми на каждую картинку, послушай и выбери всё.'
for h in(38,39,41):
    c=[c for c in P(h,2)['cards'] if c['text']=='shoes']; assert c[0]['translation']=='туфли'; c[0]['translation']='обувь'
P(29,2)['cards'][0]['translation']='рюкзак, сумка'

# --- Г. озвучка
seq(21,7,[None,'I like pizza.',None,None],"I don't like fish, I like pizza. I don't like nuggets, I like lemonade!"); rmimg(P(21,8)['groups'][0]['items'],'1e3e76ee3d2a')
p=P(57,9)['items']; snd(p[3],'a bag.'); y={'image':LG('0738993d191d')}; snd(y,'a book.'); p.append(y)
snd(P(59,10),'B for bookshelf, bath and bed. B for bag.')
seq(65,9,[None,None,None,'T-t-TV.'],'T-t-table, toilet, tree. T-t-TV.')
seq(69,9,[None,None,None,'the berry.'],'I like the forest, the river, the bear, the berry.')
seq(73,9,[None,'I can run.',None,None],"I can ride a triplet. I can run. Oh no! It's dark! I can't see.")
for c in P(41,4)['pairs']: c.pop('right_audio'); c.pop('right_audio_tts')
for q in P(7,4)['questions']+P(38,5)['questions']:
    for o in q['options']: mute(o)
g=P(49,6)['groups']; g[0]['name']='✅'; g[1]['name']='❌'
for x in g:
    for i in x['items']: mute(i); i.pop('text')
P(44,4)['pairs'][2]['left_image']=LG('9609dfa1c921')
snd(P(63,8)['pairs'][0],'We need a back pack.','right_audio'); snd(P(69,7)['pairs'][0],'mountin.','right_audio')
P(80,11)['questions'][0]['options'][2]['audio_tts']['text']='back pack.'
q=P(6,6)['questions']; assert 'stomp' in q[2]['audio_tts']['text']; q.pop(2)
u=[c for c in P(59,8)['pairs'] if 'lc_u' in (c.get('right_image') or '')]; assert len(u)==1; u[0]['right_image']=NW('u_small_flat')
for k in(1,3):
    o=Q(80,7,k)['options'][2]; assert o['text']=='u'; o['text']='U'; o['image']=LG('1f4a27ab578c')

# --- Д. спорные
g=P(79,7)['groups']; rmimg(g[0]['items'],'3c66f143dbea'); rmimg(g[1]['items'],'be8e6ea047a3'); rmimg(g[2]['items'],'c868ea98bdd8'); g[2]['items'].append({'image':LG('f314aaa0081b')})
rmimg(P(62,7)['groups'][0]['items'],'be8e6ea047a3')
g=P(71,4)['groups'][0]['items']; rmimg(g,'92a7cd9b7083'); g.append({'image':NW('water_bottle')})
BUS=LG('c42f4241078b')
i=P(74,4)['groups'][0]['items'][1]; assert '5572a198f077' in i['image']; i['image']=BUS
for h,n in((74,5),(76,3)): q=Q(h,n,3); assert '5572a198f077' in q['image']; q['image']=BUS
q=Q(25,4,2); assert q['correct']==[1]; snd(q,"It's a bad cat.")
q=Q(26,5,5); assert q['correct']==[1] and 'bad_cat' in q['image']; snd(q,"It's a bad dog.")
o=Q(18,8,1)['options']; o[1]={'text':'big doll','image':LG('c640b9b1a70a')}; snd(o[1],'big doll.')
html(19,4,'Посмотри на картинку: эту еду ты соединил из половинок. Нажми на микрофон и назови её.'); samp(19,4,'Cake!')
assert 'предыдущем' in P(19,8)['title']; speak(19,7,'Назови, что ты положил в группу «еда» 🎤'); drop(19,8)
for h,n in((5,6),(15,9),(25,6),(43,8),(51,7)): speak(h,n)
for h,n,t in((21,8,'I like.'),(42,6,'I have.')): speak(h,n,'Назови, что ты положил в группу из аудио 🎤',t)
c={'text':'toy butterfly','image':LG('7cce333c1ed6'),'translation':'игрушечная бабочка'}; snd(c,'toy butterfly.'); P(16,2)['cards'].append(c)
P(10,2)['cards'][3]['image']=LG('8080a3d8f3a0')
# ДЗ 4: шестое задание
op=[('red robot','e44df88d1a7d'),('blue teddy bear','1523d2b218ee'),('purple lego','226bc892d8ef')]
def two(t,c,order):
    q={'q':'','type':'multiple','correct':sorted(order.index(k) for k in c),'options':[{'text':op[k][0],'image':LG(op[k][1])} for k in order]}; snd(q,t); return q
A[4].insert(5,{'id':None,'type':'quiz','les':A[4][0]['les'],'was':None,'old':None,'ot':None,'p':{'title':'Послушай и выбери две игрушки, которые услышал','needs_review':False,'questions':[
  two('A red robot and a blue teddy bear.',(0,1),[2,1,0]),two('A purple lego and a red robot.',(2,0),[0,1,2])]}})

# --- проверки
new=lambda x:x['old'] is None or x['p']!=x['old'] or x['type']!=x['ot']
les=set(); ed=[]
for h,l in A.items():
    mv=[z['was'] for z in l]!=list(range(1,len(l)+1)) or len(l)!=sum(1 for r in R if r[4]==l[0]['les'])
    for x in l:
        if new(x): ed.append((h,x['was'],x['type']))
        if new(x) or mv: les.add(x['les'])
        if not new(x): continue
        p=x['p']; j=json.dumps(p,ensure_ascii=False); assert '@@' not in j and 'æ' not in j and 'трицикл' not in j,(h,x['was'])
        def pair(o):
            if isinstance(o,dict):
                for k,v in o.items():
                    if k.endswith('_tts') and v: assert o.get(k[:-4]),(h,x['was'],k,v); assert v['text'][-1] in '.!?',v
                [pair(v) for v in o.values()]
            elif isinstance(o,list): [pair(v) for v in o]
        pair(p)
        if x['type']=='quiz':
            for q in p['questions']:
                s=[json.dumps(o,sort_keys=True) for o in q['options']]; assert len(set(s))==len(s) and q['correct'] and all(c<len(s) for c in q['correct'])
                assert p.get('title') or q['q']
        if x['type']=='match': r=[c['right'] for c in p['pairs']]; assert len(set(r))==len(r) and all(r) and all(c.get('right_image') for c in p['pairs'])
        if x['type']=='sort':
            for g in p['groups']: assert g['items']
print(len(ed),'блоков;',len(les),'уроков; синтез',len(synth)); 
if '-v' in sys.argv: print(ed); print(json.dumps(synth,ensure_ascii=False,indent=0))
json.dump(synth,open(D+'/synth.json','w'),ensure_ascii=False)
urls=sorted({u for l in A.values() for x in l if new(x) for u in re.findall(r'https://[^"\\ ]+\.(?:mp3|webm|webp)',json.dumps(x['p']))}); open(D+'/urls.txt','w').write('\n'.join(urls))
json.dump([[r[0],r[1],r[2],r[3],l[0]['les'],i+1,x['type'],x['id'],x['p'],True] for l in A.values() for r in [next(r for r in R if r[4]==l[0]['les'])] for i,x in enumerate(l)],open(D+'/posle.json','w'),ensure_ascii=False)
q=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"; ls=','.join(f"'{x}'" for x in sorted(les))
# Часть 1 - всё, чему хватает готовых записей; часть 2 - задания с новыми записями из wowdragon/etap5/
held=lambda h,x:new(x) and ('/etap5/' in json.dumps(x['p']) or (h,x['was'])==(21,8))
grd=lambda ids,t,c:f"do $m$ begin if exists (select 1 from classroom_blocks where {c} in ({ids}) and updated_at > '{t}') then raise exception 'uroki pravili posle vygruzki'; end if; end $m$;"
o=[grd(ls,sys.argv[2],'lesson_id'),f"create table classroom_backup_vychitka_e5_20261223 as select * from classroom_blocks where lesson_id in ({ls});"]
o2=[]; hid=[]; n1=0
for h,l in A.items():
    for x in l:
        if not new(x): continue
        if held(h,x):
            hid.append((h,x['was']))
            if x['id']: o2.append(f"update classroom_blocks set type='{x['type']}', payload={q(x['p'])} where id='{x['id']}';")
        else: n1+=1; o.append(f"update classroom_blocks set type='{x['type']}', payload={q(x['p'])} where id='{x['id']}';")
L19=A[19][0]['les']; gone=next(r[7] for r in R if r[4]==L19 and r[5]==8)
o+=[f"delete from classroom_blocks where id='{gone}';",f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{L19}' and sort_order>7;",f"update classroom_blocks set sort_order=sort_order-1001 where lesson_id='{L19}' and sort_order>=1000;"]
open('zalit_1.sql','w').write('\n'.join(o)+'\n')
L4=A[4][0]['les']; x=next(z for z in A[4] if z['id'] is None)
o2+=[f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{L4}' and sort_order>=5;",f"insert into classroom_blocks (lesson_id,type,payload,sort_order) values ('{L4}','{x['type']}',{q(x['p'])},5);",f"update classroom_blocks set sort_order=sort_order-999 where lesson_id='{L4}' and sort_order>=1000;"]
ids=','.join(f"'{z['id']}'" for h,l in A.items() for z in l if held(h,z) and z['id'])
open('zalit_2.sql','w').write('\n'.join([grd(ids,sys.argv[2],'id')]+o2)+'\n')
print('часть 1:',n1,'часть 2:',len(hid),hid)
