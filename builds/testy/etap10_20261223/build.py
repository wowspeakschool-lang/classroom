"""Правки этапа 10 генеральной вычитки (тесты SM1-SM3 + карточка SM2 U9 ДЗ 1).
python3 build.py <testy2.json> <dz.json> <время выгрузки UTC> -> zalit.sql, ed.json"""
import json,sys,copy,re
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
R=json.load(open(sys.argv[1])); T0=sys.argv[3]; B={}
for r in R: B[(int(r[10][2]),r[0],r[5])]={'id':r[7],'type':r[6],'p':copy.deepcopy(r[8]),'old':r[8],'les':r[4]}
for r in json.load(open(sys.argv[2])):
    if r[7]=='23662590-ff1d-4c4d-8861-5f58d5b7a88a':
        p=json.loads(json.dumps(r[8]).replace('"@','"'+S)); B['card']={'id':r[7],'type':r[6],'p':p,'old':copy.deepcopy(p),'les':r[4]}
P=lambda *k:B[k]['p']
Q=lambda c,u,n,k:P(c,u,n)['questions'][k]
def rep(k,f,*ab):
    p=P(*k)
    for a,b in ab: assert p[f].count(a)==1,(k,a,p[f].count(a)); p[f]=p[f].replace(a,b)
def acc(k,i,*w):
    a=P(*k)['items'][i]['accept']
    for x in w:
        for y in (x,x[0].upper()+x[1:]):
            if y not in a: a.append(y)
def o(q,*t,ok=0): q['options']=[{'text':x} for x in t]; q['correct']=[ok]
def q(text,*t,ok=0,image=None):
    d={'q':text,'type':'single','options':[{'text':x} for x in t],'correct':[ok]}
    if image: d['image']=image
    return d
def im(k,i): return Q(*k,i).get('image')
def nosamp(k): P(*k).pop('sample',None); P(*k).pop('sample_tts',None)
def order(k,i,words): x=P(*k)['items'][i]; x['words']=words; x['sentence']=' '.join(words)

# ================= SM1
k=(1,0,5); P(*k)['questions']=[q("Hi, ___ Whisper.","I'm","name","your"),q("What's ___ name?","your","nice","I'm"),q("How ___ are you? I'm seven.","old","name","nice")]
k=(1,1,4); i=[im(k,n) for n in range(9)]
P(*k)['questions']=[q('A: What ___ this? B: It ___ a pencil case.','is … is','are … is','is … are',image=i[0]),q('A: ___ a desk? B: Yes, ___.','Is it … it is','Is … it is',"Is it … it isn't",image=i[2]),
  q('A: Sit down, ___. B: OK.','please','yes','hello'),q('A: ___ your book. B: OK.','Open','Sit at','Stand up',image=i[5]),q("A: ___ a pencil case? B: No, ___. It's a rubber.","Is it … it isn't","Is … it isn't",'Is it … it is',image=i[7])]
P(1,1,7)['title']='LISTENING 🎧 Послушай запись и отметь все предметы, которые услышишь'
rep((1,1,10),'html',("It's a blue desk.<br>It's a red book.","It's a yellow pen."))
k=(1,2,4); i=[im(k,n) for n in range(9)]
P(*k)['questions']=[q('A: ___ her favourite toy? B: It is a plane.',"What's",'Who','How',image=i[0]),q('A: How ___ is she? B: ___ seven.',"old … She's",'old … She',"big … She's",image=i[2]),
  q('A: What\'s ___ name? B: ___ name is Alex.','your … My','you … My','your … You',image=i[4]),q("A: What ___ it? B: It's ___ ugly monster.",'is … an','is … a','are … an',image=i[6]),q("It's ___ small ball.",'a','an',image=i[8])]
Q(1,4,4,1)['options'][2]['text']="hasn't got"
Q(1,4,7,0)['options'][2]['text']='in the water'; Q(1,4,7,2)['q']='Peas grow ___'
rep((1,4,10),'html',("I've got cheese.<br>I've got steak.<br>I haven't got pizza.","I've got plums.<br>I haven't got pizza."))
D=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота']
for n in range(5): P(1,5,2)['items'][n]['prompt']=f'{D[n]} → ___ → {D[n+2]}  ({D[n+1]})'
P(1,5,2)['title']='Диктант. Какой день недели пропущен? Напиши его по-английски.'
o(Q(1,5,4,1),'Yes, I do.','No, I do.',"Yes, I don't.")
P(1,6,3)['title']='Заполни пропуски — выбери подходящий вариант'
rep((1,6,5),'text',('My mum cooks','His mum cooks'))
rep((1,6,7),'html',("There are two boys. There's a dog. There's a frog in the bucket. There are three fish.","There's a cat. There are three frogs."))
k=(1,7,4); z=P(*k)['questions']; P(*k)['questions']=z[:3]+[q('A: ___ he watching TV? B: No, he ___.',"Is … isn't","Are … isn't","Is … doesn't",image=z[3].get('image')),q('A: ___ Kate singing? B: Yes, she ___.','Is … is','Does … is','Is … sing',image=z[5].get('image'))]
rep((1,7,5),'text',('__this__ jacket','__this__ sweater'),('__these__ socks','__these__ jeans'))
P(1,8,2)['items'][2]['prompt']='кисть руки'
x=P(1,8,5)['items'][2]; assert "can't" in x['sentence']; order((1,8,5),2,[w.replace("can't",'can') for w in x['words']])
h=P(1,8,8)['html']; a,b=h.index('<ol>'),h.index('</ol>')
P(1,8,8)['html']=h[:a]+'<ol><li>Can the girl in pink skip?</li><li>Can the boy in green ride a bike?</li><li>Can the boy in blue play football?</li><li>Can a penguin fly?</li><li>Can a frog jump?</li>'+h[b:]
k=(1,9,2); P(*k)['title']='DICTATION ✍️ Посмотри на картинку и напиши фразу'
acc(k,1,'draw a picture'); acc(k,2,'eat ice-cream','eat an ice cream','eat an ice-cream'); acc(k,3,'take a picture','take photos'); acc(k,4,'listen to the music')
Q(1,9,4,0)['options'][3]['text']='theme park'
rep((1,9,9),'html',('<li>Where is the ball?</li>',''))
rep((1,9,10),'html',("Let's eat ice cream.<br>Let's paint a picture.<br>Let's catch a fish.","Let's eat ice cream."))
assert "It's a chicken." in Q(1,10,3,4)['q']; Q(1,10,3,4)['q']=Q(1,10,3,4)['q'].replace("It's a chicken.","It's chicken.")
P(1,10,4)['title']='LISTENING 🎧 Часть 1. Послушай рассказ про пятерых ребят и выбери правильную картинку'
P(1,10,5)['title']='LISTENING 🎧 Часть 2. Послушай рассказ про пикник и подпиши людей на картинке'
rep((1,10,6),'html',('все восемь картинок','все шесть картинок'),("1 — It's a bike.","It's a ball."))
P(1,10,6)['sample']=S+'uploads/1794507065533_tts_1794507065533.mp3'; P(1,10,6)['sample_tts']={'text':"It's a ball.",'voice':'en_GB-alba'}
rep((1,10,8),'html',("The girl is swimming. I can swim too. I like swimming. My name is Anna. I'm eight. Yes, I can swim.","The boy is riding a bike. I can ride a bike too. I like it.")); nosamp((1,10,8))

# ================= SM2
for n,w in enumerate(('bookcase','window','cupboard','crayon','clock')): acc((2,0,2),n,'a '+w)
P(2,0,2)['items'][2]['prompt']='шкаф (не книжный)'
k=(2,1,2); P(*k)['title']='DICTATION ✍️ Посмотри на картинку и напиши фразу'; P(*k)['items'][2]['prompt']='идти в школу'
for n,w in enumerate(('get up','have breakfast','go to school','have lunch','go to bed')): acc(k,n,'to '+w)
x=P(2,3,3)['pairs'][0]; assert x['right']=='hospital'; x['right']='school'; x['left_image']=S+'site/media/sm2/u3/p_school.webp'
k=(2,3,4); z=P(*k)['questions']; assert z[3]['q'].startswith('Has your town ___') and 'bus stop' in z[5]['q']
o(z[1],'station','street','shop'); z[1]['q']='There is a train ___ in our town.'
z[5]['q']='We ___ a park in our street.'; z[5]['image']=S+'site/media/sm2/u3/p_park.webp'; o(z[5],'got','has got','have got',ok=2); del z[3]
rep((2,3,6),'text',('The school is __behind__ the train station.','The park is __behind__ the train station, too.'),('The car parks are __in front of__ the sports centre.','One car park is __in front of__ the sports centre.'))
P(2,4,3)['pairs']=[{'right':w,'left_image':S+f'site/media/sm2/u4/f_{f}.webp'} for w,f in (('grapes','grapes'),('mango','mango'),('beans','beans'),('cheese','cheese'),('apple','apple'),('fish','fish'))]
z=P(2,4,4)['questions']; z[1]['q']='A: Some cake? B: Yes, ___. I love cake!'; o(z[2],'like','likes','liking'); z[3]['q']='A: A mango? B: No, ___.'
z[6]['q']='A: Can I have a cheese sandwich? B: Sorry, ___ any cheese.'; z[7].pop('image')
rep((2,4,8),'html',("There is some juice in the fridge. There are four cupcakes in the fridge. There isn't any bread in the fridge.","There is some … in the fridge. There are some … in the fridge. There isn't any pizza in the fridge."))
for n,w in enumerate(('a lamp','an armchair','a sofa','a mirror','a wardrobe')): acc((2,5,2),n,w)
P(2,5,2)['items'][4]['prompt']='шкаф для одежды'
P(2,5,3)['pairs']=[{'right':w,'left_image':S+f'site/media/sm2/u5/f_{w.lower()}.webp'} for w in ('Rug','Bed','Table','Poster')]
Q(2,5,5,0)['q']='A: Do you like ___ skateboard over there?'
rep((2,5,9),'html',('Посмотри на картинку и опиши отличия.','Сравни две картинки и расскажи, чем они отличаются.'),('There are 2 pictures. This bed is orange.',"In picture 1 there is … . In picture 2 there isn't … ."))
acc((2,6,2),3,'ear','an ear'); m=P(2,6,6); m['material']=m['material'].replace('«','"').replace('»','"')
rep((2,6,8),'html',('He has got black hair and glasses. He is happy.','He has got short red hair. He is scared.')); nosamp((2,6,8))
x=P(2,7,3)['pairs'][3]; assert x['right']=='Helicopter'; x['right']='Plane'; x['left_image']=S+'site/media/sm2/u7/t_plane.webp'
rep((2,7,7),'material',("I'd like to fly one one day","I'd like to fly a helicopter one day"))
rep((2,7,10),'html',('The boy is riding a skateboard. The man is driving a taxi.','The girl is riding a bike.')); nosamp((2,7,10))
Q(2,8,5,1)['q']='A: Do you ___ tennis is boring?'
k=(2,9,2); P(*k)['items'][0]['prompt']='поехать в поход с палаткой'; P(*k)['items'][1]['prompt']='пойти в пеший поход'; acc(k,3,'build a treehouse')
x=P(2,9,3)['pairs'][4]; x['left']=x['left'].replace('t-shirt','T-shirt'); Q(2,9,4,2)['options'][2]['text']='ride'
x=Q(2,9,6,5); assert 'can take riding' in x['q']; x['q']=x['q'].replace('Jake can take riding lessons','Jake has got riding lessons')
rep((2,10,1),'html',('Сначала задания на слух, потом чтение, письмо и устный рассказ.','Сначала слова и грамматика, потом письмо, чтение, задание на слух и устный рассказ.'))
P(2,10,8)['html']='<h3>READING</h3><p>Прочитай текст и выполни задание. К тексту можно возвращаться сколько угодно раз.</p>'
P(2,10,10)['html']=re.sub(r'<p><img[^>]*></p>','',P(2,10,10)['html'])
x=P(2,10,2)['items'][2]; x.update(image=S+'site/media/sm2/u5/f_mirror.webp',prompt='зеркало',accept=['mirror','Mirror','a mirror','A mirror'])
acc((2,10,2),0,'a crocodile'); acc((2,10,2),1,'a watermelon'); acc((2,10,2),4,'a helicopter')
rep((2,10,5),'text',('There is one table and a __chair__ next to the house.','There is a round table and a small yellow __chair__ next to it.'),('__some__','__some|many|lots__'),('Children are playing in the __garden__.','Two children are playing in the big green __garden|yard__.'))
x=P(2,10,12)['pairs'][1]; assert x['right']=='watermelon'; x['right']='lemon'; x['left_image']=S+'site/media/sm2/u4/f_lemon.webp'
n=0
for c in B['card']['p']['cards']:
    if c['text']=='go camping': c['translation']='поехать в поход с палаткой'; n+=1
    if c['text']=='go hiking': c['translation']='пойти в пеший поход'; n+=1
assert n==2,n

# ================= SM3
rep((3,0,1),'html',('числа, be good at, семью и историю про The Explorers','числа, комнаты, be good at и семью'))
rep((3,0,12),'html',('числа, комнаты, be good at, семья и история про The Explorers','числа, комнаты, be good at и семья'))
acc((3,0,6),0,'gran'); acc((3,0,6),1,'granddad'); P(3,0,6)['items'][3]['prompt']='4. Zoe is Nick’s ___.  (двоюродная сестра)'
Q(3,1,4,2)['q']='A: Do you ___ wear a uniform to school?'
order((3,1,5),4,[w.replace('hate','don’t like') for w in P(3,1,5)['items'][4]['words']]); rep((3,1,6),'material',('reading about volcanoes','reading about animals'))
Q(3,1,7,3)['q']='What doesn’t Milo like doing?'
P(3,2,5)['questions']=[q('A: ___ any oranges? B: No, ___.','Are there … there aren’t','Is there … there isn’t','Are there … there isn’t'),q('A: ___ there any water? B: Yes, there ___.','Is … is','Are … are','Is … are'),
  q('There are ___ onions on the table.','some','any'),q('Sorry, there aren’t ___ sandwiches.','any','some'),q('A: ___ any pizza in the fridge? B: Yes, ___.','Is there … there is','Are there … there are','Is there … there are'),q('A: I’d like some cheese. B: Sorry, we haven’t got ___.','any','some')]
rep((3,2,10),'html',('A: Would you like a chicken roll?<br>B: No, thanks. I don’t like chicken.<br>A: Would you like a cheese sandwich?<br>B: Yes, please. I’d love one.','A: Would you like some pizza?<br>B: No, thanks. I don’t like pizza.<br>A: Would you like some ice cream?<br>B: Yes, please.'))
acc((3,3,2),4,'fire fighter','a fire fighter')
z=P(3,3,5)['questions']; z[1]['q']='A: Do you like washing up? B: No, I ___ like it.'; z[3]['q']='It’s 11:15. It’s ___ past eleven.'; z[3]['correct']=[1]; z[4]['q']='It’s 10:30. It’s half past ___.'; z[4]['correct']=[1]; z[5]['q']='It’s 7:45. It’s quarter ___ eight.'
Q(3,3,8,4)['q']='What time does Hugo usually go to bed?'
z=P(3,4,4)['questions']; o(z[0],'near','between','below'); o(z[2],'between','above','below'); o(z[5],'opposite','above','below'); z[3]['q']='She ___ the library.'
Q(3,5,6,3)['q']='<p><b>The children weren’t quiet.</b></p>'
acc((3,6,2),2,'mobile','a mobile'); rep((3,6,4),'text',('study or work in the internet','study or work on the internet'))
z=P(3,6,5)['questions']; z[3]['options'][1]['text']='friendliest'; z[4]['q']='A: Are tablets bigger than phones? B: Yes, I think they ___.'; assert z[6]['q'].startswith('B: Hulk'); z[6]['q']='Hulk is ___ than a firefighter.'; del z[5]
rep((3,6,9),'html',('I’d like a laptop, please.<br>A: That’s £325.','I’d like a digital radio, please.<br>A: That’s £30.')); rep((3,6,10),'html',('The laptop is bigger than the mobile phone.','The TV is bigger than the radio.'))
z=P(3,7,4)['questions']
for n,t in ((0,'I ___ up at seven o’clock yesterday.'),(1,'I ___ very ill last night.'),(2,'A: What did you do after school? B: We ___ a volleyball game.'),(3,'Yesterday we ___ football.'),(6,'Yesterday evening Ben ___ to music.'),(8,'My mum and my sister ___ sick last week.')): z[n]['q']=t
z[5]['q']='We ___ pizza for dinner yesterday.'; o(z[5],'ate','eat','eating')
rep((3,7,6),'material',('two glasses of cola','two glasses of juice'),('wrote a letter to her grandma','phoned her grandma')); Q(3,7,7,3)['q']='Who cooked some soup for Rufus on Tuesday?'
rep((3,7,8),'html',('On Wednesday I had English class.','On Wednesday I had an English lesson.'))
Q(3,8,4,6)['q']='B: We ___ in a hotel on the beach last summer.'
order((3,8,5),4,['Did','she','take','lots','of','photos?'])
rep((3,8,6),'material',('He sent a postcard to his teacher.','He bought a present for his teacher.')); Q(3,8,6,4)['q']='<p><b>Oscar bought a present for his teacher.</b></p>'
Q(3,8,7,3)['q']='How many postcards (открытки) did Tessa send (отправила)?'
rep((3,8,8),'html',('<br>How did you get there? — I flew in a rocket.<br>Who did you meet there? — I met friendly purple aliens. / I didn’t meet anyone.',''))
acc((3,9,2),0,'an umbrella'); acc((3,9,2),1,'rubber boots','wellies','wellington boots'); acc((3,9,2),2,'a raincoat')
P(3,9,4)['skill']='grammar'; z=P(3,9,4)['questions']
z[1]['q']='On Friday it’s going to be ___. We can’t see the houses.'; o(z[1],'foggy','sunny'); z[3]['q']='I’m going to ___ a picture for my mum.'; z[3]['correct']=[0]
z[7]['q']='B: I’m going to ___ dinner with my aunt.'; z[8]['q']='A: ___ are you going to do in the holidays? B: I’m going to swim.'; z[9]['q']='A: Where are you ___ to go in the holidays?'
rep((3,9,6),'material',('bake a cake','make a cake')); assert 'bake' in Q(3,9,6,1)['q']; Q(3,9,6,1)['q']=Q(3,9,6,1)['q'].replace('bake','make')
rep((3,9,9),'html',('On Wednesday it’s going to be cloudy.','On Monday it’s going to be snowy.'))
acc((3,10,2),0,'bike','a bike','a bicycle'); acc((3,10,2),3,'a cinema','the cinema')
P(3,10,4)['statements'][0]['text']='The woman in the garden has got a kite.'
rep((3,10,5),'text',('__a cake|some cake|cake__','__a cake|some cake|cake|some more cake|more cake|the cake__'))

# ================= ПРОВЕРКА И SQL
ed=[k for k,x in B.items() if x['p']!=x['old']]
for k in ed:
    x=B[k]; p=x['p']; j=json.dumps(p,ensure_ascii=False); assert '@@' not in j and 'classroom.wowteach' not in j and '"@' not in j
    if x['type']=='quiz':
        qs=[z['q'] for z in p['questions']]; assert len(set(qs))==len(qs) or not qs[0],k
        for z in p['questions']:
            t=[json.dumps(v) for v in z['options']]; assert len(set(t))==len(t) and z['correct'] and all(c<len(t) for c in z['correct']),(k,z['q'])
            g=z['q'].count('___'); v=z['options'][0].get('text','')
            if g==2: assert all(' … ' in w['text'] for w in z['options']),(k,z)
            if g==1: assert all(' … ' not in w['text'] for w in z['options']),(k,z)
    if x['type']=='gaps': assert re.findall(r'__[^_]+__',p['text']),k
    if x['type']=='match': r=[c['right'] for c in p['pairs']]; assert len(set(r))==len(r)<=8,k
    if x['type']=='order':
        for i in p['items']: assert ' '.join(i['words'])==i['sentence'],(k,i)
    if x['type']=='exact_input':
        for i in p['items']: assert len(set(i['accept']))==len(i['accept']),k
    if k!='card': assert p.get('skill') or x['type']=='text',k
print(len(ed),'заданий;',len({B[k]['les'] for k in ed}),'уроков')
json.dump([[*(k if k!='card' else (2,9,102)),B[k]['les'],B[k]['type'],B[k]['p']] for k in ed],open('ed.json','w'),ensure_ascii=False)
u={u for k in ed for u in re.findall(r'https://[^"\\ ]+\.(?:mp3|webm|webp|mp4)',json.dumps(B[k]['p']))}; open('/tmp/claude-0/s/329328240487/scratchpad/e10/urls.txt','w').write('\n'.join(sorted(u))+'\n')
J=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"; ls=','.join(f"'{x}'" for x in sorted({B[k]['les'] for k in ed}))
s=[f"do $m$ begin if exists (select 1 from classroom_blocks where lesson_id in ({ls}) and updated_at > '{T0}') then raise exception 'uroki pravili posle vygruzki'; end if; end $m$;",
 f"create table classroom_backup_vychitka_e10_20261223 as select * from classroom_blocks where lesson_id in ({ls});"]
s+=[f"update classroom_blocks set payload={J(B[k]['p'])} where id='{B[k]['id']}';" for k in ed]
open('zalit.sql','w').write('\n'.join(s)+'\n')
