"""Правки этапа 9 генеральной вычитки (Go Getter 3). Вход: выгрузка gg3.json.
python3 build.py <папка с выгрузкой> <время выгрузки UTC> -> zalit.sql"""
import json,sys,copy,re
D,T0=sys.argv[1],sys.argv[2]; R=json.load(open(D+'/gg3.json'))
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; I=S+'site/media/gg3/'
B={}
for r in R:
    h='T' if r[3]=='test' else r[2].split()[-1]
    B[(r[0],h,r[5])]={'id':r[7],'type':r[6],'p':copy.deepcopy(r[8]),'old':r[8],'les':r[4],'key':(r[0],h,r[5])}
P=lambda u,h,n:B[(u,str(h),n)]['p']
Q=lambda u,h,n,k:P(u,h,n)['questions'][k]
def tit(u,h,n,t): P(u,h,n)['title']=t
def rep(u,h,n,f,*ab):
    p=P(u,h,n)
    for a,b in ab: assert p[f].count(a)==1,(u,h,n,a,p[f].count(a)); p[f]=p[f].replace(a,b)
def acc(u,h,n,k,*w):
    a=P(u,h,n)['items'][k]['accept']
    for x in w:
        for y in (x,x[0].upper()+x[1:]):
            if y not in a: a.append(y)
def opt(u,h,n,k,a,b):
    o=[x for x in Q(u,h,n,k)['options'] if x['text']==a]; assert len(o)==1,(u,h,n,k,a); o[0]['text']=b
def ques(u,h,n,k,a,b): q=Q(u,h,n,k); assert a in q['q'],(u,h,n,k,q['q']); q['q']=q['q'].replace(a,b)
def order(u,h,n,k,words,prompt=None):
    i=P(u,h,n)['items'][k]; i['words']=words; i['sentence']=' '.join(words)
    if prompt: i['prompt']=prompt
def samp(u,h,n,t): p=P(u,h,n); p['sample']=''; p['sample_tts']={'text':t,'voice':'en_GB-alba'}
def html(u,h,n,a,b): rep(u,h,n,'html',(a,b))
NEG=lambda s:(lambda a:'|'.join(dict.fromkeys([a,a.replace("'",'’')])))(s)

# ================= ТЕСТЫ (опубликованы)
acc(0,'T',2,3,'motorcycle','a motorcycle'); acc(0,'T',2,4,'airplane','aeroplane','an airplane','an aeroplane')
for k,l in enumerate(('i','k','fu','fr')): P(0,'T',6)['items'][k]['prompt']+=f' ({l}…)'
tit(0,'T',6,'Какие это люди? Прочитай описание и впиши слово. Первые буквы уже даны')
acc(0,'T',6,0,'clever','smart'); acc(0,'T',6,1,'helpful')
acc(0,'T',12,1,'much'); acc(0,'T',12,4,'some')
acc(0,'T',14,2,'tin'); acc(0,'T',14,4,'pack','bag')
acc(1,'T',2,1,'make the bed','make my bed','make a bed')
acc(1,'T',2,2,'vacuum the room','vacuum my room','vacuum a room','vacuum the living room','vacuum your living room','vacuum my living room')
acc(1,'T',2,3,'unload the dishwasher'); acc(1,'T',2,4,'lay the table')
acc(1,'T',2,5,'put away the clothes','put away my clothes','put away clothes','put the clothes away','put my clothes away','put your clothes away')
html(1,'T',10,'Example: The woman is sweeping the floor.','Example: The grandmother is ironing a shirt.'); html(1,'T',10,'</i></p>','<br>sweep the floor — подметать пол</i></p>')
acc(2,'T',2,0,'pay with cash','pay cash','pay by cash'); acc(2,'T',2,1,'carry shopping','carry the shopping bags')
acc(2,'T',2,2,'get change','get the change','get my change')
acc(2,'T',2,3,'chemist`s','chemist','chemists',"the chemist's",'the chemist’s',"a chemist's",'a chemist’s','pharmacy','drugstore','drug store')
acc(2,'T',2,4,'stand in the queue','wait in a queue','queue up'); acc(2,'T',2,5,'trolley','a trolley','a shopping trolley','shopping cart')
opt(2,'T',4,4,'the department store',"the newsagent's")
ques(2,'T',5,0,'than that at the department store','than the one at the department store')
acc(3,'T',2,0,'go snorkeling'); P(3,'T',2)['items'][1]['prompt']='пойти на экскурсию с гидом'
ques(3,'T',4,2,'the local food?','the local food on your last holiday?')
acc(4,'T',2,0,'switch on'); acc(4,'T',2,1,'remote','TV remote'); acc(4,'T',2,2,'hair dryer','hair-dryer','a hairdryer'); acc(4,'T',2,3,'game console','gaming console','video game console','a games console'); acc(4,'T',2,5,'switch off')
ques(4,'T',5,2,"at eight o'clock.","at eight o'clock yesterday evening.")
acc(5,'T',2,0,'to sneeze'); acc(5,'T',2,2,'an earache','ear ache'); acc(5,'T',2,3,'a toothache','tooth ache'); acc(5,'T',2,4,'a runny nose')
ques(5,'T',4,4,'He slept in the garden in summer and now his arms are red and they itch.','He slept in the garden at night and now there are lots of small red marks on his arms.')
opt(5,'T',10,3,'Max can play again on Monday','Max should put cold water on his arm')
# картинки болезней не меняем: у подростков в полный рост симптом на карточке не виден
for k,t in ((0,'форма для выпечки'),(1,'нарезать кубиками'),(5,'нарезать ломтиками')): P(6,'T',2)['items'][k]['prompt']=t
for k,w in enumerate(('a cake tin','to chop','an oven','a pot','a spoon','to slice')): acc(6,'T',2,k,w)
opt(6,'T',5,3,'Do you ever cook','Have you ever cook')
for k,w in enumerate((('a block of flats',),('a basement',),('a mirror',),('a drawer',),('a tap',),('a semi-detached house','semi detached house'))): acc(7,'T',2,k,*w)
c=[c for c in P(7,'T',3)['pairs'] if c['right']=='lift'][0]; assert c['left_image'].endswith('/lift.webp'); c['left_image']=I+'u7/a_lift.webp'
opt(7,'T',5,2,'pick up','check out')
acc(8,'T',2,3,'phone'); acc(8,'T',2,4,'come on time','be on time')
opt(8,'T',4,2,'waits','shakes')
ques(8,'T',5,2,'___ when I called you last night?',"___ at seven o'clock last night when I called you?")
tit(9,'T',2,'DICTATION ✍️ Посмотри на картинку и напиши по-английски')
for i,t in zip(P(9,'T',2)['items'],('поливать растения','фен','кассир','синяк','печь, выпекать','домик в деревне','пожать руки')): i['prompt']=t
for k,w in ((0,('water plants','water my plants')),(1,('a hairdryer','hair dryer','hairdrier')),(2,('a cashier',)),(3,('a bruise',)),(5,('a cottage',))): acc(9,'T',2,k,*w)
opt(9,'T',4,0,'was leaving','has left'); q=Q(9,'T',4,1); q['q']='Be quiet, please! ___ to do this exercise.'
html(9,'T',9,'Answer the questions:','Ответь на вопросы полными предложениями:')
UDAL=[(9,'T',6)]

# ================= ЮНИТ 1
order(1,2,4,0,['Is','your sister','vacuuming','her','room?']); P(1,2,6)['choices'][1]=['does you ask','you are asking']
GEO="<p>This is George. He often goes to the park. He usually hangs out with his friends, Peter and Jess. They usually ride their bikes.</p><p>But today George isn't riding his bike. He is skateboarding with Peter and Jess at a skatepark.</p><p>— Hi, George! Are you having fun?<br>— Yes! I am learning some new jumps. It isn't easy!</p>"
P(1,3,9)['material']=GEO
ques(1,4,4,0,'Ты согласен.','Ты хочешь помочь.'); ques(1,4,4,2,'но ты сейчас занят','но у тебя сейчас нет времени')
order(1,4,5,3,["I'm",'sorry,','I',"can't,","I'm",'busy','right','now.'])
rep(1,7,2,'text',(" He's not in the photo.",'')); tit(1,7,6,'Прочитай разговор и перетащи слова в пропуски')
# ================= ЮНИТ 2
rep(2,2,2,'html',('короткое слово: согласная удваивается','короткое слово, где перед последней согласной одна гласная: согласная удваивается (big, hot). У small и long — нет'))
opt(2,2,5,3,'more','much'); P(2,2,6)['title']+=' (превосходную — вместе с the)'
ques(2,3,4,3,'a magazine?','a newspaper and a magazine?'); opt(2,3,4,3,'a bookshop','a shoe shop'); opt(2,3,4,3,'a department store',"a baker's")
c=P(2,4,3)['pairs'][2]; c['left'],c['right']='Do you have','this in a small?'
P(2,4,6)['title']+=' (одно или два слова)'; rep(2,4,6,'text',('__have them__','__have them|have these__'),("__don't__","__don't|don’t__"),('__try it__','__try it|try this__'))
samp(2,4,7,'Excuse me. Do you have these trainers in a size five?')
ques(2,5,3,0,'a cereal café in Oxford','the cereal café in Oxford'); Q(2,5,3,1)['q']='The cereal café in Oxford is called ___.'
rep(2,5,4,'text',('__drink__','__drink|enjoy|order|have|get__'),('__twenty-two__','__twenty-two|twenty two|22__'))
html(2,5,6,'в какое кафе ты бы сходил и что бы попробовал','какое кафе тебе хочется посетить и что попробовать')
tit(2,6,5,'Прочитай письмо Терри и перетащи слова в пропуски')
TS=(('<li>синяя — £22</li>','<li>синяя, размер M — £22</li>'),('<li>зелёная — £18</li>','<li>зелёная, размер L — £18</li>'),('<li>розовая с надписью HELLO SUN — £10</li>','<li>розовая с надписью HELLO SUN, размер S — £10</li>'))
rep(2,6,6,'material',*TS); rep(2,6,7,'html',*TS,('Напиши Юле письмо','Напиши Джулии письмо')); tit(2,6,6,'Прочитай о трёх футболках и впиши цвет')
rep(2,6,8,'html',('Отлично! Ты услышал цены и написал настоящее письмо с доводами.','Отлично! Цены услышаны, письмо с доводами готово.'))
c=P(2,7,6)['pairs']; c[0]['left'],c[0]['right']='Can I help','you?'; c[4]['left'],c[4]['right']='Can I try','it on?'; tit(2,7,6,'Соедини начало и конец фразы из разговора в магазине')
P(2,1,6)['groups'][2]['name']='🧾 связано с ценой'
# ================= ЮНИТ 3
c=P(3,1,3)['pairs'][0]; c['left'],c['right']='A good idea is to go on a boat','trip on a lake and take photos of birds.'
rep(3,1,4,'text',('explore the __city__','explore the __city|town|area__'))
t=P(3,2,2)['html']; assert t.count('Форма глагола одна для всех')==1; t=t.replace('Форма глагола одна для всех','Форма глагола одна для всех (кроме be: was / were)')
assert t.count('слово на -y: y меняется на i')==1,re.findall('.{60}y меняется.{60}',t); P(3,2,2)['html']=t.replace('слово на -y: y меняется на i','перед -y согласная: y меняется на i. После гласной y остаётся: stay → stayed')
rep(3,2,5,'text',('__was__ (am)','__was__ (be)')); rep(3,2,6,'text',("__wasn't__","__wasn't|wasn’t__"),("__didn't like__","__didn't like|didn’t like|did not like__"),("__didn't want__","__didn't want|didn’t want|did not want__"))
tit(3,2,7,'WRITING ✍️ Закончи пять предложений о прошлом')
rep(3,3,5,'text',('__I did__','__we did|I did__'),("Pi: __We didn't__. Sorry!","Pi: No, __we didn't|we didn’t|we did not|I didn't|I didn’t|I did not__. Sorry!"),('Yes, __we did__. We were hungry','Yes, __we did|I did__. We were hungry'),('__ate__','__ate|had__'))
samp(3,3,7,'Last Saturday I went to see my grandparents.')
P(3,4,6)['text']="A: Can I __borrow__ your torch, please?\nB: Yes, __of__ course.\nA: Could __you__ give me the key to the garage?\nB: Yes, __no__ problem.\nA: Can __I__ wear your sunglasses, please?\nB: Sorry, you __can't|can’t__. I'm wearing them right now.\nA: Could you __lend|give__ me your phone?\nB: Not now, __sorry__. I'm using it."
tit(3,4,6,'Впиши по одному слову в вежливые просьбы и ответы'); samp(3,4,7,'Can I borrow your headphones, please?')
ques(3,5,5,0,'In winter it gets ___ in my town at 10 p.m.','In summer it gets ___ in my town at 10 p.m.')
for u in (3,4): P(u,6,4)['audio']=P(u,6,3)['audio']; P(u,6,4)['skill']='listening'
for k,(q,o) in enumerate((('Last Saturday morning Joe and Rob got on their bikes and went ___.',None),('They wanted to swim in the sea, so they went ___.',None),("The water wasn't warm, so they soon got ___.",None),('In the afternoon they explored the ___ near the beach.',('city','food')))):
    Q(3,7,2,k)['q']=q
    if o: opt(3,7,2,k,*o)
rep(3,7,3,'text',('the Tower of London!','the Tower of London?')); rep(3,7,4,'text',("__didn't like__","__didn't like|didn’t like|did not like__"),("__didn't take__","__didn't take|didn’t take|did not take__")); rep(3,7,5,'text',("__wasn't__","__wasn't|wasn’t__"),("__didn't__","__didn't|didn’t__"))
opt(3,7,6,5,'Not now, sorry.','Yes, no problem.')
# ================= ЮНИТ 4
P(4,1,4)['questions'][2]['q']='Dad: No, I can turn it on in a minute. But you can ___ first.'
rep(4,2,2,'html',('a minute ago','at this time yesterday'),('last Saturday','all evening')); rep(4,3,2,'html',('a minute ago','at this time yesterday'),('землянику','клубнику'),('Дедушка старенький','Дедушка старый'),
  ('Три наречия делаются не по правилу','Два наречия делаются не по правилу'),(' (без -ly), bad → <b style="color:#B4530F">badly</b>.',' (без -ly). А bad → badly — по правилу.'),('<b>He runs fastly</b> ✗','<b>He runs fastly</b> ✗ → <b style="color:#B4530F">He runs fast</b> ✓'))
tit(4,2,3,'Впиши глагол из скобок в Past Continuous')
P(4,2,3)['text']="At 3 p.m. yesterday Mark and Dan __weren't watching|weren’t watching|were not watching__ (not watch) TV. They __were playing__ (play) video games.\nAt 10 a.m. last Sunday my sister __wasn't listening|wasn’t listening|was not listening__ (not listen) to music. She __was helping__ (help) me with my homework.\nAt 6.30 p.m. yesterday Aunt Jane __wasn't reading|wasn’t reading|was not reading__ (not read) a book. She __was cooking__ (cook) dinner."
rep(4,2,6,'text',("__they weren't__","__they weren't|they weren’t|they were not__"),("__she wasn't__","__she wasn't|she wasn’t|she was not__"))
one=lambda q,o:{'q':q,'type':'single','correct':[0],'options':[{'text':x} for x in o]}
P(4,3,3)['questions']=[one('Doctor Q ___ in his lab one day when Pi ___ in.',('was working … flew','worked … was flying','was working … was flying')),one("'Doctor Q, I ___ in the garden when I ___ this strange box.'",('was hopping … found','hopped … was finding','was hopping … was finding')),one("'Thank you, Pi. I ___ for that box when you ___ in.'",('was looking … came','looked … were coming','was looking … were coming'))]
tit(4,3,3,'Прочитай историю про доктора Кью и выбери правильные формы для двух пропусков')
rep(4,3,5,'text',('__put__ (put)','__were putting|put__ (put)'))
rep(4,3,7,'text',('__were talking__ __loudly__ (talk)','__were talking__ (talk) __loudly__'),('__was running__ __fast__ (run)','__was running__ (run) __fast__'),('__was doing__ the exercise __carefully__ (do)','__was doing__ (do) the exercise __carefully__'))
c=P(4,4,3)['pairs'][3]; c['left'],c['right']='What happened','to your arm?'
P(4,4,6)['items'][0]['prompt']='ты выглядишь встревоженным'; order(4,4,6,1,['What','happened','to','your','arm?'],'что у тебя с рукой?')
samp(4,4,7,"I'm so sorry about your phone.")
P(4,6,2)['items']=[{'prompt':t,'accept':a} for t,a in (('You feel this when you want to know more about something. (i…)',['interested','Interested']),('You feel this at your birthday party. (h…)',['happy','Happy']),('You feel this when you lose your favourite thing. (s…)',['sad','Sad']),("You feel this when you didn't sleep well. (t…)",['tired','Tired']),('You feel this when you see a big snake near your tent. (s…)',['scared','Scared']),('You feel this when your friend is very late and doesn’t answer the phone. (w…)',['worried','Worried']))]
tit(4,6,2,'Прочитай, когда люди так себя чувствуют, и напиши чувство по-английски. Первая буква уже дана'); tit(4,6,5,'Прочитай историю Тины и впиши was или were')
rep(4,7,2,'text',('__microwave oven__','__microwave oven|microwave__'),('__remote control__','__remote control|remote__'),('__electric toothbrush__','__electric toothbrush|toothbrush__'))
rep(4,7,4,'text',("__weren't tidying__","__weren't tidying|weren’t tidying|were not tidying__")); opt(4,7,6,1,'happened','worried'); Q(4,7,6,3)['q']="A: Oh no, that's ___!"; Q(4,7,6,4)['q']='A: Can ___ help you?'
# ================= ЮНИТ 5
tit(5,1,3,'Прочитай советы о здоровье и выбери правильное слово'); opt(5,1,3,2,'sneeze','smile'); opt(5,1,3,3,'cough','eat')
P(5,2,3)['material']="<p><b>Hi Poppy,</b></p><p>I've got a sore throat and a runny nose, so Gran says I (1) … stay at home tomorrow. I'm happy because I (2) … go to school. But we (3) … finish our project. Don't worry, you (4) … come here. We can chat online – is 4 p.m. OK or (5) … go out then? I can't chat before that because Gran says she (6) … use the computer.</p><p><b>Emma</b></p>"
rep(5,2,6,'text',*[(f"__don't have to {v}__",f"__don't have to {v}|don’t have to {v}|do not have to {v}__") for v in ('go','use','wear')])
rep(5,2,7,'text',("__don't__","__don't|don’t__"),*[(f"__don't have to {v}__",f"__don't have to {v}|don’t have to {v}|do not have to {v}__") for v in ('do','learn')],("__doesn't have to do__","__doesn't have to do|doesn’t have to do|does not have to do__"))
tit(5,2,7,'Прочитай разговор Поппи и Эммы и впиши have to в нужной форме вместе с глаголом из скобок')
t=P(5,3,2)['html']; m=re.findall(r'<span style="([^"]*)">I don’t think you should…</span>',t); assert len(m)==1; P(5,3,2)['html']=t.replace(f'<span style="{m[0]}">I don’t think you should…',f'<span style="{m[0].replace("white-space:nowrap","white-space:normal")}">I don’t think you should…')
Q(5,3,3,1)['q']="I've got a ___, so I can't play tennis for six weeks. Luckily, I write with my left hand!"
rep(5,3,6,'text',*[(f"__shouldn't {v}__",f"__shouldn't {v}|shouldn’t {v}|should not {v}__") for v in('play','have')]); rep(5,3,7,'text',("__shouldn't watch__","__shouldn't watch|shouldn’t watch|should not watch__"))
tit(5,3,7,'Прочитай разговор доктора Кью и Милли и впиши should или shouldn’t с глаголом из скобок')
tit(5,4,5,'Прочитай разговор Грега с папой и впиши слова: idea · I’ve · matter · right · should · terrible · why'); rep(5,4,5,'text',("__I've__","__I've|I’ve__"))
p=P(5,4,6); p['mode']='choice'; p['choices']=[['should drink',"shouldn't take"],['take','drink'],['tea','honey'],['honey','hot water'],['cream','ice']]; tit(5,4,6,'Прочитай жалобу и выбери слова для совета')
samp(5,4,8,"Why don't you put a plaster on it?")
rep(5,5,5,'text',('__e-pals__','__friends|e-pals|epals__'))
rep(5,6,4,'text',("I shouldn't study after","I don't have to study after")); P(5,6,6)['pairs'][3]['right']='it is often cold at night in a tent'
P(5,6,7)['material']=P(5,6,6)['material']; html(5,6,7,'Возьми за образец статью Беллы и слова из задания про вещи.','Возьми за образец статью Get ready to go on a camping holiday и слова: <b>money, sandwiches, a camera, a hoodie, a net, a torch</b>.')
opt(5,7,2,4,'a cough','a stomachache'); rep(5,7,5,'text',*[(f"__shouldn't {v}__",f"__shouldn't {v}|shouldn’t {v}|should not {v}__") for v in('go','visit')])
# ================= ЮНИТ 6
opt(6,1,6,0,'pot','cake tin'); rep(6,2,2,'html',('<b>yet</b> «ещё не» — только в отрицании и в самом конце.','<b>yet</b> — в отрицании «ещё не», в вопросе «уже». Стоит в самом конце.'))
html(6,2,8,'do my homework →','do my homework (done) →'); html(6,2,8,'write a text on my phone →','write a text on my phone (written) →'); html(6,2,8,'send me an email →','send me an email (sent) →')
t=P(6,3,2)['html']
for a,b in (('Yes, I have.','Yes, I / we / they have.'),('No, I haven’t.','No, I / we / they haven’t.')): i=t.index('you / we / they</td>'); j=t.index(f'>{a}<',i); assert j-i<500; t=t[:j]+f'>{b}<'+t[j+len(a)+2:]
P(6,3,2)['html']=t
rep(6,3,5,'text',("__hasn't__","__hasn't|hasn’t__"),("__haven't__","__haven't|haven’t__")); html(6,3,8,'Три-четыре предложения с <b>ever</b> и <b>never</b>.','Три-четыре предложения в Present Perfect: <b>I have …</b> / <b>I have never …</b>'); samp(6,3,8,'I have never eaten sushi.')
t=P(6,4,2)['html']; assert t.count('Я бы лучше пиццу.')==1; t=t.replace('Я бы лучше пиццу.','Я бы предпочёл пиццу.')
rows=re.findall(r'<tr>(?:(?!</tr>).)*Я бы предпочёл пиццу\.(?:(?!</tr>).)*</tr>',t,re.S); assert len(rows)==1; row=rows[0]; new=re.sub(r'I’d prefer <i>pizza</i>\.','I’d prefer <i>to watch TV</i>.',row.replace('Я бы предпочёл пиццу.','Я бы лучше посмотрел телевизор.')); 
if new.count('to watch TV')!=1: new=re.sub(r'I’d prefer (<i[^>]*>)pizza</i>',r'I’d prefer \1to watch TV</i>',new)
assert 'to watch TV' in new,row; P(6,4,2)['html']=t.replace(row,row+new)
P(6,4,3)['pairs'][3]['right']='like tea, please.'; P(6,4,6)['material']=P(6,4,4)['material']; rep(6,4,6,'text',("__I'd__","__I'd|I’d__"),('__choose__','__choose|decide__'))
html(6,4,8,'покататься на каяке по озеру или поплавать в озере','покататься на каяке по озеру (go kayaking) или поплавать в озере (swim in the lake)')
P(6,5,3)['material']=P(6,5,2)['html']; tit(6,5,3,'Прочитай блог и соедини пирог со страной, откуда он'); ques(6,5,4,3,"Sasha's best friend makes fish pies.","Sasha's best friend's mum is from Greece."); samp(6,5,6,"My favourite pizza is Margherita and it's from Italy.")
tit(6,6,5,'Собираем рецепт французских тостов. Выбери правильный вариант. В рецептах пишут командами: Wash the apples.'); ques(6,6,5,2,'Slice the bread. Break the egg into a bowl.','Fry the bread in butter. Take a plate.')
P(6,6,6)['material']='<h3>French toast</h3><p><b>Ingredients:</b> two slices of bread, one egg, one cup of milk, some butter, some honey.</p><p><b>You also need:</b> a frying pan, a fork, a spoon, a bowl.</p><p><b>Instructions:</b> Break the egg into a bowl. Add the milk and mix. Put the bread in the bowl. Fry the bread in butter. Put the toast on a plate and put a spoonful of honey on the toast.</p>'
opt(6,7,2,0,'bake','boil'); ques(6,7,2,1,'___ the carrots.','___ the carrots into thin pieces.')
tit(6,7,5,'Прочитай разговор мамы и Дэна и впиши слова: bowls · glasses · spicy · spoons · sweet'); rep(6,7,6,'text',("__haven't brought__","__haven't brought|haven’t brought|have not brought__"))
# ================= ЮНИТ 7
rep(7,1,3,'text',("Bibury is a very old English __village__. It's a lovely place to visit.",'Bibury is a very small English __village__ in the country. Only a few hundred people live there.'),("It's very pretty.",'It has got shops, schools and a castle.'))
order(7,2,6,1,['On','Tuesday','Poppy,','Emma and George','are','meeting','after','school.'],'вторник: meet Emma and George after school')
P(7,2,7)['text']=P(7,2,7)['text'].replace("__aren't__","__aren't|aren’t__")
for n in (4,6): P(7,3,n)['text']=P(7,3,n)['text'].replace("__mustn't__","__mustn't|mustn’t__")
tit(7,3,6,'Прочитай указания доктора Кью и впиши must, mustn’t или can')
Q(7,3,5,1)['q']="Turn off the tap! It's a rule in our house: we ___ save water."; Q(7,3,5,3)['q']='The sink is very dirty. Mum says I ___ clean it right now.'; Q(7,3,5,4)['q']='You ___ tidy your drawer today! It is very messy.'
rep(7,4,2,'html',('⚠️ Частая ошибка','💡 Полезно знать'),('короче и правильнее','короче и естественнее')); rep(7,4,5,'text',('__great__','__great|good__'))
it=P(7,4,6)['items']; assert len(it)==6 and all(set(i)<={'text'} for i in it),it
P(7,4,6)['items']=[{'text':x} for x in ('Vicky: Hello, Micky. Are you free this afternoon?','Micky: Yes, I am. Why?',"Vicky: I've got a new football. Would you like to play in the park?","Micky: I'd love to. What time?","Vicky: At five o'clock.",'Micky: Great! See you at five.')]
P(7,4,7)['html']="<p>Пригласи друга или подругу в кино, на каток или в гости. Напиши ваш разговор из шести-восьми реплик: приглашение, согласие, время и место встречи.</p><p>Слова-помощники: <b>Are you free…? · Would you like to…? · I'd love to · What time? · That sounds great</b>.</p>"
tit(7,6,5,'В приглашении Салли шесть ошибок. Найди ошибку в каждой строке и напиши слово правильно')
P(7,6,5)['items'][1]['prompt']='We having a picnic in the garden. (пропущен глагол — напиши We вместе с ним)'; acc(7,6,5,1,'We’re','are',"We're having",'We’re having','We are having'); acc(7,6,5,2,'It’s','It is'); acc(7,6,5,4,'o’clock')
P(7,7,2)['choices'][0]=['balcony']; rep(7,7,4,'text',('__What is Fred doing__',"__What is Fred doing|What's Fred doing|What’s Fred doing__"),("__isn't running__","__isn't running|isn’t running|is not running__"))
Q(7,7,5,3)['q']='Your bedroom is very messy! You ___ tidy it right now.'; Q(7,7,5,4)['q']="It's raining hard. We ___ take an umbrella or we'll get very wet."
# ================= ЮНИТ 8
rep(8,1,6,'text',('__foreign__','__foreign|new__')); order(8,2,6,1,['Will','Greg and Tony','win','lots','of','money?'])
rep(8,2,7,'text',("__he won't__","__he won't|he won’t|he will not__"),("__they won't__","__they won't|they won’t|they will not__"))
tit(8,3,8,'SPEAKING 🎤 Задай вопросы вслух и запиши их'); opt(8,4,4,2,"That's what I think. It's amazing.","That's what I think too. It's very easy.")
rep(8,4,6,'text',("__You're__ __right__. I don't","You're __right__. I don't"),("__That's__ not __true__","That's not __right|true__"))
html(8,4,7,"<li>Everybody loves pizza.</li><li>Everybody hates tests.</li><li>Girls don't want to be pilots.</li><li>Kids don't like climbing.</li>","<li>Everybody loves shopping.</li><li>History is an interesting subject.</li><li>Boys don't like dancing.</li><li>Dogs are better pets than cats.</li>")
tit(8,5,4,'Вопросы из объявления о конкурсе рассказов: выбери правильное слово'); ques(8,5,4,1,'got great imagination','got a great imagination')
rep(8,5,6,'text',("__didn't__","__didn't|didn’t__")); html(8,5,7,'почему быть вежливым это хорошая мысль','почему быть вежливым — хорошая идея')
order(8,6,2,0,['We','will all','read','e-books.'])
x=B[(8,'6',5)]; x['type']='gaps'; x['p']={'mode':'choice','title':'Прочитай сочинение Тони о домах будущего и выбери слово для каждого пропуска','text':"I'm __sure__ houses in fifty years from now will be different. Some people think we will all live in blocks of flats in cities, but I __don't__ think this will happen. I __think__ lots of people will move to the country. __Maybe__ there will be faster trains from the villages that people will take to go to work in the cities. Houses will be detached or semi-detached.\nI __hope__ more people will grow fruit and vegetables in their gardens to help nature. I think people will go hiking and ride their bikes more to spend time close to nature.",'choices':[['think'],["won't"],['sure'],['Hope'],['will']]}
i=P(8,7,3)['items'][5]; i['prompt']="When you want to use Dad's tablet, ask him for ___. (разрешение)"; i['accept']=['permission','Permission']

# ================= ПРОВЕРКА И SQL
new=lambda x:x['p']!=x['old']
import collections
ed=[k for k,x in B.items() if new(x)]
for k in ed:
    x=B[k]; p=x['p']; j=json.dumps(p,ensure_ascii=False); assert '@@' not in j and 'classroom.wowteach' not in j
    if x['type']=='quiz':
        for q in p['questions']:
            o=[json.dumps(o) for o in q['options']]; assert len(set(o))==len(o) and q['correct'] and all(c<len(o) for c in q['correct']),k
            assert '___' in q['q'] or '?' in q['q'] or q['q'].endswith('.') or '«' in q['q'] or '…' in q['q'],(k,q['q'])
    if x['type']=='gaps':
        g=re.findall(r'__[^_]+__',p['text']); assert g,k
        if p['mode']=='choice': assert len(g)==len(p['choices']),k; assert all(a.strip('_').split('|')[0] not in c for a,c in zip(g,p['choices'])),k
        if p['mode']=='type':
            for a in g:
                v=a.strip('_').split('|')
                if ' ' not in v[0]: assert max(map(len,v))==len(v[0]) or v[0] in('twenty-two','lend'),(k,v)
        if k[1]=='T' and p['mode']=='drag': assert len(set(map(str.lower,g)))==len(g),k
    if x['type']=='match': r=[c['right'] for c in p['pairs']]; l=[c.get('left') or c.get('left_image') for c in p['pairs']]; assert len(set(r))==len(r) and all(r) and len(set(l))==len(l),(k,l)
    if x['type']=='order':
        for i in p['items']: assert ' '.join(i['words'])==i['sentence'],k
    if x['type']=='exact_input':
        for i in p['items']: assert i['accept'] and len(set(i['accept']))==len(i['accept']),k
    if k[1]=='T': assert p.get('skill') or x['type']=='text',k
print(len(ed),'заданий изменено;',len({B[k]['les'] for k in ed}),'уроков; тесты:',sum(k[1]=='T' for k in ed),'; ю1:',[k for k in ed if k[0]==1])
json.dump([[*k[:2],B[k]['les'],k[2],B[k]['type'],B[k]['p']] for k in ed],open(D+'/ed.json','w'),ensure_ascii=False)
json.dump([[r[0],r[1],r[2],r[3],r[4],r[5],B[(r[0],'T' if r[3]=='test' else r[2].split()[-1],r[5])]['type'],r[7],B[(r[0],'T' if r[3]=='test' else r[2].split()[-1],r[5])]['p'],r[9]] for r in R],open(D+'/posle.json','w'),ensure_ascii=False)
open(D+'/urls.txt','w').write('\n'.join(sorted({u for k in ed for u in re.findall(r'https://[^"\\ ]+\.(?:mp3|webm|webp|mp4)',json.dumps(B[k]['p']))})))
q=lambda p:"$pl$"+json.dumps(p,ensure_ascii=False)+"$pl$::jsonb"; ls=','.join(f"'{x}'" for x in sorted({B[k]['les'] for k in ed+UDAL}))
o=[f"do $m$ begin if exists (select 1 from classroom_blocks where lesson_id in ({ls}) and updated_at > '{T0}') then raise exception 'uroki pravili posle vygruzki'; end if; end $m$;",
   f"create table classroom_backup_vychitka_e9_20261223 as select * from classroom_blocks where lesson_id in ({ls});"]
o+=[f"update classroom_blocks set type='{B[k]['type']}', payload={q(B[k]['p'])} where id='{B[k]['id']}';" for k in ed]
for k in UDAL:
    n=k[2]-1; o+=[f"delete from classroom_blocks where id='{B[k]['id']}';",f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{B[k]['les']}' and sort_order>{n};",f"update classroom_blocks set sort_order=sort_order-1001 where lesson_id='{B[k]['les']}' and sort_order>1000;"]
open('zalit.sql','w').write('\n'.join(o)+'\n')
