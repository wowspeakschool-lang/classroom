from pravki import *
k=Kurs('sm1'); A='en_US-amy'
def T(u,dz,no,t): k.b(u,dz,no)['title']=t
def H(u,dz,no,h): k.b(u,dz,no)['html']=h
# 1
c=k.b(1,3,3)['cards']
for t,tr in (('Take out your book, please','Достань книгу, пожалуйста'),('Put away your ruler, please','Убери линейку, пожалуйста')):
    n={'text':t,'translation':tr}; ton(n,'audio',t+'.',A); c.insert(len(c)-2,n)
H(1,4,11,'<p>Прочитай фразы из истории с супер-выразительностью!</p><p><b>Pass me the box, please. · Watch out! · I’m sorry. · It’s OK. · Here you are! · Thank you. · Flash, come back! · My bag!</b></p><p>Запиши аудио и покажи родителям — они оценят твою супер-интонацию 😊</p>')
i=k.b(1,4,10)['items']; i[1]['prompt']='Mum. My ___! (тетрадь)'; i[2]['prompt']='My ___! (рюкзак)'
k.rep(1,6,2,('Give me a __pencil__, please.','Pass me a __pencil__, please.'),('Put the books in your __bag__.','Close your __bag__.'),('Is this your __ruler__?','Is it a __ruler__?'))
p=k.b(1,5,8); p['title']='Нарисуй свой пенал и опиши его ✏️'; p['html']='<p><b>Нарисуй свой пенал и опиши его.</b> Посмотри на картинку ниже — я нарисовала свой и написала пару предложений о нём!</p>'+p['html'][p['html'].index('<p>Ты можешь написать'):]
k.rep(1,5,3,('потом слово','потом номер')); T(1,3,13,'Посмотри на картинки и скажи команды по порядку 🎤')
k.rep(1,3,13,('<p><b>Отлично!</b></p><p>Настало время следующего задания, оно для самых больших умников! </p>','')); k.rep(1,7,9,('<p>Настало время следующего задания, оно для самых больших умников!</p>',''))
k.rep(1,2,12,('Узнаёшь? Это та самая из прошлого задания!','Помнишь её?')); k.obr(1,2,12,'Is it a bag?','Is it a desk?')
k.rep(1,4,4,('Прежде чем мы её послушаем и прочитаем, ответь на вопрос:','Прежде чем её прочитать, ответь на вопрос:'),('Прочитай историю и проверь себя — угадал ли ты?','Дальше прочитай историю и проверь себя — угадал ли ты?'))
T(1,4,5,'Прочитай историю и ответь на вопрос'); k.rep(1,4,5,('Прочитай историю еще раз. Какие','Какие'))
T(1,6,8,'Прочитай и выбери, какое чувство тебе нужно')
# 2
k.rep(2,1,2,('"картинг"','"карт (гоночная машинка)"')) if False else [o.update(translation='карт (гоночная машинка)') for o in k.b(2,1,2)['cards'] if o['text']=='go-kart']
k.rep(2,2,14,('Теперь нарисуй своего друга или подругу и расскажи о нём на уроке.','Теперь нарисуй своего друга или подругу, нажми на микрофон и расскажи о нём.'))
k.b(2,4,11)['material']=k.b(2,4,4)['material']
k.rep(2,6,2,('Let’s fly the __kite__!','It’s a beautiful __kite__.'),('I like my new __bike__.','It’s a new __bike__.'),('Look at the long __train__!','It’s a green __train__.'),('Can I play with your __ball__?','It’s a big __ball__.'))
k.rep(2,6,10,('Например: <i>The body is a rectangle.</i>','Например: <i>It is a red triangle. It is a blue rectangle.</i>'))
T(2,3,13,'Выбери a или an: перетащи слово в предложение'); T(2,4,8,'Вспомни историю и расставь картинки по порядку: какая из них первая, вторая, третья? Нажми на кружок и выбери подпись')
k.rep(2,4,10,('Напиши пару предложений.','Напиши пару предложений (можно по-русски).'))
H(2,2,10,'<p>Отлично! Теперь видео. <b>Посмотри его один раз и внимательно слушай, что говорит голос.</b></p>')
k.rep(2,1,10,('<p>Какая красота у тебя получилась! Молодец!</p><p>Здесь тебя ждёт ещё одно задание. Оно точно тебе понравится!</p>',''))
# 3
for dz,no in ((4,7),(7,6)):
    s=[x for x in k.b(3,dz,no)['statements'] if x['text']=='Flash likes spiders.']; assert len(s)==1; s[0]['text']='The spider is in the bag.'
    k.b(3,dz,no)['title']=('Прочитай историю ещё раз и реши: верно или неверно?' if dz==4 else 'Вспомни историю «The spider» и реши: верно или неверно?')
T(3,2,8,'Посмотри на картинку, прочитай предложения и выбери: верно или неверно')
q=k.b(3,7,7)['questions'][1]; q['q']='The duck needs ...'; q['image']=I('sm1/u3/need_water.webp')
p=k.b(3,3,4); q=p['questions'][0]; q['q']='Посмотри видео. О каких животных в нём говорят? Выбери два правильных ответа.'; q['options'][2]['text']='elephants'; p['material']=k.b(3,3,7)['material']
k.obr(3,3,11,"I like frogs. I don't like snakes. What about you?","I like frogs. I don't like rats. What about you?")
k.rep(3,6,2,('I’ve got a __cat__.','I like my __cat__.')); k.obr(3,2,11,'The cat is on the bed.','The frog is in the bag.')
k.obr(3,4,12,"Yes, I like spiders. No, I don't like spiders.",'Yes, I like spiders.')
T(3,6,7,'Посмотри на картинку и выбери, что нужно животному'); k.rep(3,6,11,('Посмотри на картинку и подпись выше!','Посмотри на картинку ниже!')); k.rep(3,1,1,('<p>В конце тебя ждут ещё задания!</p>',''))
# 4
p=k.b(4,6,7); p['title']='Посмотри на картинку и выбери, чем закончить предложение'; q=p['questions'][2]; q['q']='The carrots are ___.'; assert q['options'][2]['text']=='big'; q['options'][2]['text']='small'
k.rep(4,4,10,("<i>I've got pizza. I've got a banana.</i>","<i>We've got pizza. We've got bananas.</i>")); k.obr(4,4,10,"Pizza, please. OK. Sausages and peas, please. Thank you. I've got pizza. I've got a banana.","Pizza, please. OK. Sausages and peas, please. Thank you. We've got pizza. We've got bananas.")
im=''.join(f'<img src="{I(F(x,("sm1",)))}" alt="" style="height:110px;margin:0 8px">' for x in ('food_sausage','food_banana','food_pizza')); k.rep(4,3,7,('<p style="font-size:32px">🌭   🍌   🍕</p>','<p>'+im+'</p>'),('<p>Ты настоящий гений! Большая часть домашнего задания уже позади.</p>',''))
p=k.b(4,4,8); p['title']='Расставь реплики Мисти в том порядке, в котором она их говорит в истории'; p['material']='<p><img src="'+I(F('e47b0e60cfcb',('sm1',)))+'"></p>'
k.obr(4,6,9,"The apples are on a tree. I eat an apple. It's my dinner.",'The carrots are in the soil. The carrots are in a shop.')
k.rep(4,5,14,('twenty cakes in my basket.','twenty cakes in my basket (корзинка).'))
# 5
b=k.b(5,7,7)['bank']; b.remove('Sundays'); b.remove('Fridays'); b+=['sing','bike']
k.rep(5,6,9,(" I can go climbing and go running there.</i>",'</i>')); k.obr(5,6,9,"It's big and green. I like climbing. I don't like surfing. I can go climbing and go running there.","It's big and green. I like climbing. I don't like surfing.")
k.b(5,5,6)['material']+='<p><i>for one hour — один час · for two hours — два часа · do nothing — ничего не делать</i></p>'
p=k.b(5,4,8); p['title']='Соедини фразы с ответами'; x=p['pairs'][2]; assert x['left']=='Thank you very much!'; x['left']="I've got an idea."; x['right']='What?'
for z in list(x):
    if 'audio' in z: x.pop(z)
p=k.b(5,4,6); s=k.b(5,4,5); p['material']=s['html']; p['audio']=s['audio']; k.rep(5,4,6,('Отлично! А теперь прочитай, послушай и выбери','Прочитай и послушай историю. Выбери'))
g=k.b(5,6,5)['groups'][0]['items']; n=len(g); g[:]=[x for x in g if x['text']!='go fishing']; assert len(g)==n-1
k.rep(5,1,1,('После того как все сделаешь, можно приступить к заданиям ниже.','Начнём!')); k.rep(5,3,4,('что любит этот мальчик?','что любит мальчик из видео?'))
b=k.b(5,3,8)['bank']; [b.remove(x) for x in ('goes','went','going')]; b+=['sing','read']
k.obr(5,3,11,'Do you ride a pony on Fridays?','Do you play tennis on Mondays?'); k.rep(5,3,12,('<i>I play the piano on Mondays.</i>','<i>I play tennis on Mondays.</i>')); k.obr(5,3,12,'I play the piano on Mondays.','I play tennis on Mondays.')
k.acc(5,5,7,5,'swimming','swim')
# 6
q=k.b(6,2,9)['questions']; q[4]['q']='___ a clock in the kitchen.'; q[4]['correct']=[0]; q[5]['q']='___ a TV in the bedroom.'; assert q[5]['correct']==[0]
q=k.b(6,7,6)['questions']
for j in (0,1): q[j]['options']=q[j]['options'][:2]; assert q[j]['correct'][0]<2
T(6,7,5,'Прочитай вопрос и выбери правильный ответ'); T(6,7,6,'Выбери подходящий вариант')
k.rep(6,3,9,('How many bedrooms are there? — There are two bedrooms.','How many bedrooms are there? — There is one bedroom.'))
k.acc(6,6,8,1,'treehouse','a treehouse'); k.acc(6,6,8,2,'houseboat','a houseboat')
for o in k.b(6,6,4)['questions'][0]['options']:
    if o['text'] in ('cave house','tree house','house boat','yurt'): o['text']='a '+o['text']
p=k.b(6,6,7); p['bank']=['house boat','tree house','yurt','cave house']; p['title']='Прочитай текст и заполни пропуски'
k.rep(6,6,9,('<p>Ура! Осталось всего 1 задание.</p>',''),(' Используй предыдущее задание как пример.','')); k.rep(6,6,3,('выполни задание под ним','потом выполни следующее задание'))
for dz,no in ((2,8),(5,6)): T(6,dz,no,'Посмотри на картинку и реши: верно или неверно?')
x=k.b(6,2,6)['points'][0]; assert x['text']=='There are 3 bananas.'; x['text']='There are three bananas.'
k.b(6,4,11).pop('material')
# 7
p=k.b(7,3,13); p['image']=I(F('gf_mabel_dipper',('sm1',))); k.rep(7,3,13,('Darius __is__ wearing a white T-shirt.','Dipper __is__ wearing a blue T-shirt.'))
for dz,no in ((2,12),(3,13),(4,8),(6,8),(7,8)): k.b(7,dz,no)['mode']='drag'
k.rep(7,1,10,("<i>Пример: I'm wearing a purple T-shirt, blue skirt and pink shoes.</i>","<i>Пример: I'm wearing a red cap and blue jeans.</i>")); k.obr(7,1,10,"I'm wearing a pink T-shirt, blue skirt and pink shoes.","I'm wearing a red cap and blue jeans.")
k.rep(7,3,15,('Is Mabel wearing a purple skirt?','Is Kate wearing a white skirt?')) ; p=k.b(7,3,15); ton(p,'sample','Is Kate wearing a white skirt?',A)
k.rep(7,5,1,('задание по желанию: ','')); k.rep(7,5,12,('<p>Это задание — по желанию.</p>','')); T(7,6,9,'Нарисуй и опиши свою футболку ✍️')
k.b(7,7,3)['title']='Разложи одежду по группам: носим ниже пояса 🦵 или выше пояса 👕'; g=k.b(7,7,3)['groups']; g[0]['name']='ниже пояса 🦵'; g[1]['name']='выше пояса 👕'
# 8
k.rep(8,6,8,('1. Go four steps','1. (вперёд) Go four steps'),('2. Go three steps','2. (назад) Go three steps'))
s=k.b(8,4,8)['statements']; s[0]['text']='Whisper has got the head.'; s[1]['text']='The robot can speak in picture 5.'; s[2]['text']='In picture 3 the friends have got batteries.'; k.b(8,4,8)['material']=k.b(8,4,6)['material']; T(8,4,8,'Прочитай историю ещё раз и реши: верно или неверно?')
k.rep(8,4,12,('Flash сбегал','Flash сбегала')); b=k.b(8,3,9)['bank']; b.remove('could'); b.remove("couldn't")
p=k.b(8,7,7); p['title']='Придумай робота и расскажи о нём 🎤'; k.rep(8,7,7,('Расскажи про своего героя: какие у него части тела и что он умеет делать.','Придумай робота и расскажи: какие у него части тела и что он умеет.'))
k.rep(8,5,5,('Прочитай форум ещё раз и ответь','Прочитай рассказ ребят о питомцах и ответь'))
for no in (6,7): k.rep(8,5,no,('<p>Ты такой молодец! Ты выполнил уже два задания. А сейчас тебя ждут интересные истории.</p>\n',''))
# 9
k.rep(9,3,8,("They __aren't__ in the pink bag.","They __aren't__ in the green bag."),("4. А это из нашей истории: Where's my hat? — It __isn't__ in my bag. It's on my head!","4. Where's the blue book? — It __isn't__ in the red pencil case. It's in the green bag."))
k.rep(9,3,6,('<p>А теперь посмотри на картинку и соедини вопросы с ответами в следующем задании.</p>','')); k.rep(9,1,10,('<p>Это ЕЩЁ ОДНО ЗАДАНИЕ — для самых смелых!</p>',''))
k.rep(9,2,1,(' А в конце — задание для самых смелых учеников.','')); k.rep(9,2,9,('<p>Здесь тебя ждёт ЕЩЁ ОДНО ЗАДАНИЕ. Это задание для самых смелых учеников!</p>',''))
k.rep(9,4,7,('выполни упражнение под ним — вставь','потом выполни следующее задание — вставь'))
b=k.b(9,4,9)['bank']; [b.remove(x) for x in ('goes','went','going')]; b+=['see','book']; b=k.b(9,7,6)['bank']; [b.remove(x) for x in ('listens','listening','listened')]; b+=['book','sing']
p=k.b(9,4,10); k.obr(9,4,10,p['sample_tts']['text'],"A race? Yes, let's go!"); k.obr(9,5,9,'The ball is next to the towel.','The cat is under the umbrella.')
k.rep(9,6,12,('из этого задания','из этой домашки')); k.obr(9,6,12,'I like the mountains. I can climb up here.','I like the city. I can go to the shops here.')
# таблички: точечные исправления текста
k.rep(7,4,3,('Гэри носит мою кепку.','На Гэри моя кепка.'),('Ты уверена?','Ты уверен?'))
k.rep(7,3,3,('Он носит красную шляпу?','На нём красная шляпа?'),('Он носит синюю шляпу?','На нём синяя шляпа?'),('Она носит жёлтую футболку?','На ней жёлтая футболка?'),('Джим носит синюю шляпу.','На Джиме синяя шляпа.'),('что кто-то сейчас носит:','что сейчас на ком-то надето:'))
p=k.b(7,4,3); h=p['html']; i=h.rindex('<div',0,h.index('📖 Phonics')); p['html']=h[:i]+'</div></div>'
k.rep(3,3,3,("I don't like mice!","I don't like rats!"),('🐭','🐀'))
if __name__=='__main__':
    s,n=sql([k],'vych28_sm1_20261228'); open('sm1.sql','w').write(s); print(n,len(SINT),*[t for t,_ in SINT.values()],sep='\n')
