from pravki import *
k=Kurs('sm2'); GB='en_GB-alba'
def T(u,dz,no,t): k.b(u,dz,no)['title']=t
def VID(u,dz,no): return next(b['p']['url'] for b in k.d if b['u']==u and b['l'].split()[-1]==str(dz) and b['no']==no)
KART='Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод'
def video(u): return f'<p><b>Видео к заданию</b></p><p><video controls preload="metadata" src="{u}"></video></p>'
# 0
k.rep(0,5,1,('У Флэша появляется идея, друзья бегут','У Мисти появляется идея, друзья бегут'),('Флэш и его друзья','Флэш и её друзья'))
k.b(0,4,7)['title']="Впиши в каждое предложение пропущенное слово целиком: Don't, Open, Sit down или Stand up. Каждое — один раз"
k.acc(0,5,8,4,'Do not drop the computer!','Do not drop the computer')
k.rep(0,5,4,('Key Phrases: \"The Burglars\" (1/2)','Key Phrases: \"The Burglars\"'),('Здесь двое воров.','Здесь двое грабителей.'))
[o.update(translation='восковой мелок') for o in k.b(0,1,2)['cards'] if o['text']=='crayon']; k.rep(0,2,3,('Есть несколько карандашей.','Есть несколько восковых мелков.'))
# 1
k.rep(1,2,9,("It's __twelve__ o'clock.","It's __twelve|12__ (12) o'clock."),("at __nine__ o'clock","at __nine|9__ (9) o'clock"),("I have __lunch__ at","I have __lunch__ (обед) at")); T(1,2,9,'Впиши пропущенные слова')
k.rep(1,3,9,("in the park at four o'clock","in the park at five o'clock"))
x=k.b(1,4,6)['pairs'][2]; assert x['left']=='He goes to school'; x['left']='He meets Misty'
o=[o for o in k.b(1,4,5)['questions'][0]['options'] if o['text']=='He goes to school.'][0]; o['text']='He sees Misty.'
k.rep(1,4,8,('<p>А теперь послушай историю и проверь, правильно ли ты ответил.</p>',''),('кадры истории выше','кадры истории')); T(1,4,4,'Вспомни историю с урока и выбери, что случается с Thunder')
p=k.b(1,5,7); p['html']='<p>Посмотри на картинку. В каждом из этих предложений ошибка. Перепиши их так, чтобы они стали правдивыми.</p>'; p['material']='<p><img src="'+k.b(1,5,6)['image']+'" alt="" style="max-width:100%"></p>'
k.rep(1,2,3,('Время всегда отвечает на вопрос с ','На вопрос When…? отвечаем с '))
# 2
s=[x for x in k.b(2,4,9)['statements'] if x['text']=='The zoo keeper has got his keys.'][0]; s['text']='Thunder gets the snake.'
k.rep(2,3,7,('Does Penny like fish?','Does Penny like cheese?')); k.rep(2,2,3,('глагол gets ','к глаголу добавляется '))
k.rep(2,5,7,('It lives in the grassland.','It lives in Africa.'))
for dz in (2,3,4,6): k.rep(2,dz,1,('Давай повторим всё, что выучили сегодня на уроке:','Давай повторим всё, что выучили сегодня на уроке!'))
T(2,7,8,'Выбери правильный вариант'); k.rep(2,7,3,('о домашних питомцах ниже и выполни задания','о домашних питомцах и выполни следующие задания'))
# 3
p=k.b(3,1,13); im=lambda u,a: f'<p><b>{a}</b></p><p><img src="{u}" alt="" style="max-width:100%"></p>'; p['material']=im(k.b(3,1,11)['image'],'Город 1')+im(k.b(3,1,12)['image'],'Город 2')
p=k.b(3,2,11); p['html']=p['html'].replace('<p>А теперь возьми свой рисунок, посмотри на него и ответь на вопросы:</p>','<p>Нарисуй карту своего города и подпиши места. Потом посмотри на неё и ответь на вопросы:</p>'); assert 'Нарисуй карту' in p['html']; p.pop('material')
k.rep(3,3,11,('5. The road is __behind__','5. The street is __behind__')); b=k.b(3,3,11)['bank']; b[b.index('in front of')]='on'
k.obr(3,3,8,'The fish is behind the rock.','The dog is next to the house.'); k.rep(3,3,8,('по одному на каждую картинку.</p>','по одному на каждую картинку.</p><p><i>a rock — камень</i></p>'))
k.rep(3,3,12,('The school is next to Cafe Blue.','Cafe Blue is next to the Athena Restaurant.'))
k.obr(3,4,10,"The Super Friends are on a hill. There is a tree on the train track. Flash runs down the hill. She writes 'Stop'. He says 'Thanks'.",'The Super Friends are on a hill.'); k.rep(3,4,10,('картинки истории выше','картинки истории'))
k.rep(3,4,3,(' — ценность урока',''))
q=k.b(3,5,4)['questions'][0]['options']
for o,t in zip(q,('her dad','her mum','her friend'),strict=True): o['text']=t
m=k.b(3,5,3)['html']
for no in (4,6): k.b(3,5,no)['material']=m
o=k.b(3,7,9)['questions'][4]['options']; assert o[2]['text']=='has'; o[2]['text']="isn't"
k.rep(3,7,5,('Впиши в пропуски','Перетащи в пропуски'))
# 4
T(4,2,6,'Посмотри видео ещё раз. Соедини вопросы и ответы'); T(4,3,6,'Посмотри видео ещё раз. Соедини вопросы и ответы')
def pervoe_video(u,dz): return [b['p']['url'] for b in k.d if b['u']==u and b['l'].split()[-1]==str(dz) and b['type']=='video' and b['p'].get('url')][0]
k.b(4,2,6)['material']=video(pervoe_video(4,2)); k.b(4,3,6)['material']=video(pervoe_video(4,3)); print(pervoe_video(4,2),pervoe_video(4,3))
for dz,no in ((2,9),(2,10),(7,6)): k.b(4,dz,no)['questions'][0]['q']=k.b(4,dz,no)['questions'][0]['q'].replace('watermelon','sandwich')
for dz,no in ((1,7),(1,8),(1,9),(7,2)):
    for i in k.b(4,dz,no)['items']: i['accept']=[x for x in i['accept'] if x not in ('a beans','a greens','a bread','a grapes')]
i=k.b(4,1,8)['items'][3]; i['accept']=['potatoes','three potatoes','3 potatoes']; i=k.b(4,7,3)['items'][4]; assert 'eggs' in i['accept']; i['accept']=['eggs','three eggs','3 eggs']
for q in k.b(4,1,6)['questions']:
    if 'f_egg' in q.get('image',''): [o.update(text='eggs') for o in q['options'] if o['text']=='egg']
    if 'f_potato' in q.get('image',''): [o.update(text='potatoes') for o in q['options'] if o['text']=='potato']
t=k.b(4,4,10)['sample_tts']['text']; k.obr(4,4,10,t,'Flash has got two apples for everyone.'); k.rep(4,4,10,('кадры истории выше','кадры истории'))
T(4,4,11,'Разложи слова: какие пишутся с w, а какие с wh?')
for no in (6,7,10): k.rep(4,4,no,('<p>Молодец! А теперь внимательно прочитай историю и выполни упражнение, которое ты увидишь сразу после истории.</p>',''))
k.rep(4,6,2,('I’d like some __bread__ (b…) and cheese.','The __bread__ (b…) is brown. We can make a sandwich with it.'))
k.rep(4,5,9,('«У нас ничего нет»','«У нас этого нет»')); k.rep(4,5,7,('<p>Прочитай предложение и скажи, это правда (True) или неправда (False).</p>',''))
p=k.b(4,6,11); p['title']='Попроси товар по весу. Не забудь слово please'; i=p['items'][0]; i['prompt']='Попроси 400 граммов моркови'; i['accept']=[x.replace('500','400') for x in i['accept']]
for x in k.b(4,6,6)['points']: x['y']={34:15,81:62}[x['y']]
k.rep(4,5,3,('задание, которое находится под видео','следующее задание')); T(4,5,6,'Правда или неправда? Смотри на картинку')
k.rep(4,7,11,('Включи свою фантазию на полную мощность и придумай гибриды — смесь разных фруктов или овощей. И попробуй придумать для них название.','Включи свою фантазию на полную мощность! Нарисуй в тетради гибрид — смесь разных фруктов или овощей — и придумай ему название.'))
# 5
for i,o in enumerate(k.b(5,7,3)['items'],1):
    w=o['accept'][0]; k.acc(5,7,3,i,('an ' if w[0] in 'aeiou' else 'a ')+w,'the '+w)
k.acc(5,7,3,7,'desk','a desk','the desk'); k.b(5,7,3)['items'][2]['prompt']='A big soft chair for one person.'
k.b(5,1,8)['items'][7]['prompt']='Напиши по-английски: шкаф для одежды'
k.rep(5,4,10,('Во всех этих словах один и тот же звук — <b>oo</b>.','Во всех этих словах есть буквы <b>oo</b>.'))
p=k.b(5,2,8); p['title']='Посмотри на правило и соедини предложение с картинкой'; p['material']='<p><img src="'+I(F('rule_apples',('sm2',)))+'" alt="" style="max-width:100%"></p>'
k.rep(5,3,10,("<i>It's May's sofa.</i>","<i>It's Tom's book.</i>")); k.rep(5,3,3,('Это шкаф Флэша.','Это шкаф Флэш.')); k.rep(5,4,8,('Флеш убрала','Флэш убрала'))
k.rep(5,5,3,('Ниже находится видео. Это описание','Сейчас будет видео — описание'),('Посмотри видео и выполни задание под ним.','Посмотри видео и выполни следующее задание.')); k.rep(5,6,4,('выполни задание под ним','выполни следующее задание'))
# 6
P=['Please come to my birthday party on Sunday. It starts at two o’clock. The party is next to the lake in the park. Can you bring your new football?','Please come to my birthday party on Saturday. It’s in the village hall. You can bring your sister. The party starts at three o’clock in the afternoon.','Please come to my birthday party on Saturday 6th May. The party is in our garden, at my house — 38 Franklin Road. It starts at eleven o’clock in the morning.']
m=''.join(f'<p><b>{i}.</b> {t}</p>' for i,t in enumerate(P,1))
for no in (5,6): k.b(6,5,no)['material']=m
k.b(6,3,10)['choices'][0]=['her','their']; c=k.b(6,3,11)['choices']; c[0]=['his','their']; c[3]=['his','my']
k.rep(6,2,15,('__Are__ you __happy__?','__Are__ you __happy|excited__?'),('Are you __excited__?','Are you __excited|happy__?'),("It's a busy week. I'm __tired__.","It's ten o'clock at night. I'm __tired__."))
b=k.b(6,5,4)['bank']; b[len(b)-1-b[::-1].index('football')]='ruler'; b[len(b)-1-b[::-1].index('afternoon')]='yellow'; T(6,5,4,'Прочитай письма и перетащи слова в пропуски')
k.acc(6,5,6,3,'your new football','new football','my football','your football','a ball')
k.obr(6,6,11,k.b(6,6,11)['sample_tts']['text'],'This is Anna. She has got green eyes and brown hair. She is happy.')
k.rep(6,7,14,('<i>The cloud is sad.</i>','<i>The dog is tired.</i>'),('<p>Теперь твоя очередь!</p>','<p>Герои на картинке: <b>the cloud · the tree · the red fire · the water drop · the yellow fire</b>. Теперь твоя очередь!</p>'))
k.b(6,4,10)['material']=k.b(6,4,5)['material'].replace('<p>Прочитай и прослушай текст. Правильно ли ты угадал?</p>','')
for a in ((6,1,2),(6,2,3),(8,1,2),(9,1,2)): T(*a,KART)
k.rep(6,3,3,('>наши<','>наш / наша / наши<'))
T(6,6,10,'Повторим все шаги, как рисовать портрет! Соедини картинку с нужной инструкцией'); k.rep(6,6,13,('Ты нарисовал целый портрет! До встречи','До встречи'))
T(6,7,8,'Перед тем как мы посмотрим следующее видео, сделаем быстрое задание: перетащи слова в пропуски')
o=k.b(6,6,9)['questions'][0]['options'][4]; assert o['text']=='a cat'; o['text']='a horse'; T(6,7,10,'Посмотри видео. Слова понимать не нужно: смотри на лица героев — что они чувствуют?')
# 7
k.rep(7,2,10,("I'd like to __fly__ to Africa.","I'd like to __fly__ a plane."),("I'd like to __sail__ around the world.","I'd like to __sail__ a big ship."))
p=k.b(7,3,12); p['title']='Посмотри на картинку и впиши глагол вместе с is. Образец: He is playing'
for i in p['items']: i['accept'].append(i['accept'][0].replace("'",'’'))
its=k.b(7,7,10)['items']
for i,w in ((0,'plane'),(1,'boat'),(2,'scooter'),(3,'bus')):
    for a in ("I'd","I’d",'I would'): its[i]['accept']+=[f'{a} like to go by {w}',f'{a} like to go by {w}.']
k.rep(7,2,3,('поехать на скутере!','поехать на самокате!'))
k.rep(7,3,3,('Ты едешь на автобусе?','Ты ведёшь автобус?'),('Да! Я еду на большом автобусе!','Да! Я веду большой автобус!'),('Ты летишь на вертолёте?','Ты ведёшь вертолёт?'),('Нет! Я еду на скутере!','Нет! Я еду на самокате!'),('Он плывёт на корабле!','Он ведёт корабль!'))
k.rep(7,6,3,('>скутер<','>самокат<')); k.obr(7,6,9,'This is my picture. It goes on land. I would like to fly a helicopter!','This is a car. It goes on land.')
k.rep(7,1,1,(' В конце юнита тебя ждёт тест — чтобы его пройти, нужно набрать 90 баллов.','')); k.rep(7,5,8,("What's your favourite way to travel?","What's your favourite transport?"),('<p>Расскажи, каким','<p>Напиши, каким'))
k.rep(7,6,2,('A __lorry__ (l…) is bigger than a car.','A __lorry__ (l…) is a very big car.'))
x=[x for x in k.b(7,5,7)['points'] if x['text']=='a girl'][0]; x['x'],x['y']=66.5,71
k.rep(7,1,10,('Приложи фото рисунка сюда, в Мой Класс, или','Приложи фото рисунка сюда или')); k.rep(7,2,4,('сделай задание ниже','сделай следующее задание')); T(7,3,6,'Кто спит в видео?')
k.rep(7,4,3,("There's a sheep on the road!",'There are lots of sheep on the road!'),('На дороге овца!','На дороге много овец!'),('The tyre is flat!',"We've got a problem with the tyre."),('Шина спустила / Пробито колесо!','У нас проблема с колесом.'))
T(7,4,6,'Прочитай историю и ответь на вопрос'); p=k.b(7,5,6); p['html']=p['html'].replace('<blockquote','<p><img src="'+I(F('mary_photo',('sm2',)))+'" alt="" style="max-width:150px"></p><blockquote',1); p.pop('material')
# 8
k.obr(8,4,9,"Flash wants to join the football team. He doesn't like playing table tennis.","Flash wants to join the football team. She doesn't like playing table tennis.")
k.rep(8,3,3,("I don't like hockey. — I don't.","I like hockey. — I don't."),('Я тоже не люблю хоккей.','Я люблю хоккей. — А я нет.'))
k.obr(8,3,13,"I like playing football. I don't like swimming. So do I.","I like playing football. I don't like playing hockey. So do I.")
x=k.b(8,4,7)['pairs'][2]; assert x['right']=='OK!'; x['left']='Who scores a goal?'; x['right']='Misty and Flash.'
p=k.b(8,6,10); p['title']='Исправь предложения ✍️'; p['html']="<p>В этих предложениях спортсмены взяли не то или идут не туда. Исправь их:</p><ol><li>When I play table tennis, I take my goggles and go to the track.</li><li>When I do athletics, I wear my shorts and a T-shirt and go to the court.</li><li>When I play volleyball, I take my helmet and go to the pitch.</li></ol><p>Вот пример:</p><p>❌ When I go swimming, I wear my sunglasses and go to the pitch.<br>✅ When I go swimming, I wear my goggles and go to the swimming pool.</p>"
s=k.b(8,6,9)['statements']; T(8,6,9,'Прочитай предложение и реши: верно или неверно?')
for x,t in zip(s,('When I play table tennis, I take my goggles and go to the track.','When I go swimming, I take my goggles and go to the swimming pool.','When I ride my bike, I wear my helmet and go to the track.','When I do athletics, I wear my shorts and a T-shirt and go to the court.','When I play volleyball, I take my helmet and go to the pitch.'),strict=True): x['text']=t
g=k.b(8,6,8)['groups'][2]['items']; g[:]=[x for x in g if x['text']!='hockey']; T(8,6,8,'Распредели виды спорта по местам, где ими занимаются')
k.rep(8,4,11,('Один звук, три написания — <b>o · oa · o_e</b>:','Буква <b>o</b> в словах hot, job звучит коротко, а <b>oa</b> и <b>o_e</b> в goat, hole — как в слове no:'))
k.rep(8,2,12,('Ты только что вписывал слова в предложения под этими картинками. Прочитай все три предложения целиком вслух и запиши себя :)','Посмотри на картинки и скажи три предложения: <b>___ is great. ___ is fun. ___ is difficult.</b>')); k.obr(8,2,12,k.b(8,2,12)['sample_tts']['text'],'Reading is great.')
k.b(8,1,10)['material']=k.b(8,1,9)['material']
for no in (5,9): k.rep(8,4,no,('<p>Прослушай историю и найди ответ на вопрос: <i>Who is the winner?</i></p><p>Во время прослушивания следи за текстом по картинке ниже :)</p>',''))
k.rep(8,4,9,('картинки истории выше','картинки истории'))
q=k.b(8,6,4)['questions']; q[3]['q']="4. This badminton player hasn't got a ___."; q[5]['q']='6. She wears ___ in the swimming pool.'
k.rep(8,6,2,('I need a swimsuit for __swimming__ (s…).','I like the water. I like __swimming__ (s…).'))
k.acc(8,3,10,2,'don’t','I don’t','don’t like dancing')
q=k.b(8,2,10)['questions'][3]; q['q']='___ a scooter is fun.'
for o,t in zip(q['options'],('Rides','Riding','Ride'),strict=True): o['text']=t
# 9
x=k.b(9,2,7)['pairs']; x[0]['left']='Can I play with my…'; x[0]['right']='little sister?'; x[5]['left']='Can we go camping next…'; x[5]['right']='summer?'
p=k.b(9,4,9); p['title']='Какой звук даёт буква s?'; p['questions'][0]['q']='cousins'; k.rep(9,4,10,('<b>cousins · lizards · bananas · zoo</b>','<b>snake · books · cousins · lizards · bananas</b>'))
Y=lambda *a: ''.join(f'<img src="{I("sm2/u9/y_"+x+".webp")}" alt="" style="height:150px;margin:6px">' for x in a)
c=I('sm2/u9/hol_collage.webp')
for dz,no in ((2,10),(5,8)):
    p=k.b(9,dz,no); n=p['html'].count(c); assert n==1; p['html']=p['html'].replace(f'<img src="{c}" alt="" style="max-width:100%">',Y('riding','swim','treehouse'))
p=k.b(9,1,4); q0=p['questions']; w=['visit cousins','go hiking','keep a scrapbook','help in the garden','build a tree house','read a comic','learn to swim','go camping','take riding lessons']; f=['cousins','hiking','scrapbook','garden','treehouse','comic','swim','camping','riding']
for i,q in enumerate(q0):
    assert q['q'].startswith(w[i]); q['q']=''; q['image']=I(f'sm2/u9/y_{f[i]}.webp'); q['options']=[{'text':w[i]},{'text':w[(i+4)%9]},{'text':w[(i+7)%9]}]; q['correct']=[0]
p['title']='Посмотри на картинку и выбери фразу'
c=[o for o in k.b(9,1,2)['cards'] if o['text']=='visit cousins'][0]; c['translation']='навестить двоюродных братьев и сестёр'
i=k.b(9,7,2)['items'][0]; i['prompt']='навестить двоюродных братьев и сестёр'
its=k.b(9,1,5)['items']
for a,b in ((1,('отправиться на долгую прогулку','пойти в пеший поход')),(7,('пойти в поход','поехать в поход с палаткой'))): assert b[0] in its[a]['prompt']; its[a]['prompt']=its[a]['prompt'].replace(*b)
p=k.b(9,1,8); k.rep(9,1,8,("I like to ___. I don't like to ___.","I want to ___. I don't want to ___."),("I like to go camping. I don't like to help in the garden.","I want to go camping. I don't want to help in the garden."),('Расскажи, что ты любишь делать, а что — нет.','Расскажи, что ты хочешь делать летом, а что — нет.')); p=k.b(9,1,8); ton(p,'sample',"I want to go camping. I don't want to help in the garden.",GB); p.pop('audio',None); p.pop('audio_tts',None)
k.rep(9,1,6,('I like to read a __comic__','I want to read a __comic__')); k.rep(9,4,8,('to do on summer holidays?','to do in the summer holidays?'))
m=k.b(9,4,4)['html'].replace('<p>Читай и слушай:</p>','')
for no in (5,6,7): k.b(9,4,no)['material']=m
q=k.b(9,5,6)['questions']; [o.update(text='a book') for o in q[3]['options'] if o['text']=='a flower']; q[5]['q']='What have the children got in their glasses?'
k.rep(9,5,7,('What is the boy in the blue T-shirt wearing on his head?</li><li>What are they building?','What are they doing?'),('Where are they now?</li><li>What has the woman got in her hand?',"What colour is the woman's T-shirt?</li><li>What are the children doing?"),('<ol start="4">','<ol start="3">'),('<ol start="6"><li>Where are they now?</li><li>What are they eating and drinking?</li><li>Who is pouring the water?','<ol start="5"><li>What are they eating and drinking?</li><li>Who has got the water?'))
p=k.b(9,6,10); p['html']=p['html'].replace("<i>Don't drop rubbish. Walk on the path. Recycle your plastic bottles.</i>","<i>Don't drop rubbish.</i>"); k.obr(9,6,10,"Don't drop rubbish. Walk on the path.","Don't drop rubbish."); p.pop('audio',None); p.pop('audio_tts',None)
k.rep(9,3,3,('Ему нравится поход?','Ему нравится ходить в поход с палаткой?'),('У неё есть скрапбук?','У неё есть альбом с вырезками?'))
T(9,4,2,'Мини-диктант 📝 Посмотри на картинку и напиши фразу'); T(9,7,2,'Мини-диктант 📝 Посмотри на картинку и напиши фразу, как в тесте'); T(9,3,2,'Мини-диктант 📝 Послушай фразу и впиши пропущенные буквы')
T(9,2,8,'Составь вопросы'); T(9,3,6,'Составь вопросы'); k.rep(9,2,4,('Внизу тебя ждёт видео 👇','Дальше будет видео'))
T(9,3,7,'Перетащи вопросительные слова в пропуски'); k.rep(9,3,8,('Используй вопросы из теста выше как пример.','Например: <i>How old are you? Have you got a pet?</i>')); k.rep(9,7,9,('Используй вопросы из предыдущего задания как пример.','Например: <i>Can I go camping?</i>'))
for i in k.b(9,5,5)['items']: i['prompt']=re.sub(r'^\d+\. ','',i['prompt'])
T(9,5,4,'Чем бы ты хотел заняться? Перетащи глаголы в пропуски')
if __name__=='__main__':
    s,n=sql([k],'vych28_sm2_20261228'); open('sm2.sql','w').write(s); print(n,len(SINT),*[t for t,_ in SINT.values()],sep='\n')
