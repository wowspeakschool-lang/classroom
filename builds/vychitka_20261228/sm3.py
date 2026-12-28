from pravki import *
k=Kurs('sm3'); GB='en_GB-alba'
S=lambda f: I('sm3/'+f)
IMG=lambda *f: ''.join(f'<p><img src="{S(x)}" alt="" style="max-width:100%"></p>' for x in f)
def T(u,dz,no,t): k.b(u,dz,no)['title']=t
def MAT(u,dz,no,m): k.b(u,dz,no)['material']=m
def DR(u,dz,no,bank=None,text=None,title=None):
    p=k.b(u,dz,no,'gaps'); p['mode']='drag'
    if text: p['text']=text
    if bank: p['bank']=bank
    if title: p['title']=title
    otv=[x.split('|') for x in re.findall(r'__([^_]+)__',p['text'])]; b=list(p['bank'])
    for o in otv:
        h=[x for x in o if x in b]; assert h,(u,dz,no,o,b); b.remove(h[0])
def bezn(u,dz,no):
    for q in k.b(u,dz,no)['questions']: q['q']=re.sub(r'^\d+\. ','',q['q'])
# 0
k.b(0,4,3)['items'].extend([{**{kk:'' for kk in ()}, 'image':S('u0/story_7.webp')},{'image':S('u0/story_8.webp')}])
k.rep(0,3,5,('This is Nick___ dog.','Nick is Penny___ brother.'))
MAT(0,4,4,IMG(*[f'u0/story_{i}.webp' for i in range(1,9)]))
# 1
k.b(1,1,6)['items'][3]['accept']=['I.T.','IT','I.T','I. T.']; k.b(1,1,6)['items'][7]['accept']=['P.E.','PE','P.E','P. E.']; k.b(1,1,6)['items'][1]['accept'].append('Math'); T(1,1,6,'Посмотри на картинку и напиши название предмета')
for i in k.b(1,1,6)['items']: i['prompt']=''
it=k.b(1,2,5)['items']; it[0].update(words=['I like','speaking','English','and',"I'm good",'at it.'],sentence="I like speaking English and I'm good at it."); it[2].update(words=['I love','studying','History','and','my teacher','is great.'],sentence='I love studying History and my teacher is great.')
p=k.b(1,1,8); p.update(words=['When','have','you','got','English?','On Mondays','after Maths.'],sentence='When have you got English? On Mondays after Maths.',title='Составь вопрос и ответ')
p=k.b(1,2,6); p['mode']='choice'; p.pop('bank'); p['title']='Сара и Адам рассказывают о себе. Выбери подходящее слово'
p['choices']=[['singing','playing'],['playing','cooking'],['playing','eating'],['teacher','homework'],['singing','sleeping'],['late','day'],['homework','day'],['great','good']]; assert len(re.findall(r'__[^_]+__',p['text']))==8
h=k.b(1,4,3)['html']; i=h.index('You <b>have to climb'); j=h.index('Hehe!')+5; k.b(1,4,3)['html']=h[:i]+'She <b>has to do</b> her homework.<br>We <b>have to be</b> on time.</p><p>После he / she / it говорим <b>has to</b>.'+h[j:]
m=IMG('u1/story_library_1.webp','u1/story_library_2.webp'); MAT(1,5,4,m); MAT(1,5,5,m); T(1,5,4,'Ответь на вопрос по истории')
k.rep(1,6,3,('fun activities in the Science','fun activities in Science'))
m='<h3>Интервью с Кейт</h3>'+''.join(f"<p><b>{x['left']}</b><br>{x['right']}</p>" for x in k.b(1,6,3)['pairs']); MAT(1,6,4,m); MAT(1,6,5,m); T(1,6,5,'Ответь на вопросы по интервью')
k.rep(1,6,4,('subject is Chemistry','subject is Maths'),('Kate tells that','Kate says that'))
c=[c for c in k.b(1,1,2)['cards'] if c['text']=='Science'][0]; c['translation']='естествознание'; k.b(1,7,2)['items'][0]['prompt']='естествознание'
k.rep(1,1,7,('Расписание показано в задании ниже.','Расписание показано на картинке.')); k.rep(1,3,5,('Посмотри на таблицу','Посмотри на список'))
# 2
V='call the police|take him to the vet|make some tea for Buster'
p=k.b(2,4,5); p['text']=f'Shall we __{V}__?\nLet’s __take him to the vet|call the police|make some tea for Buster__.\nWe can __make some tea for Buster|call the police|take him to the vet__.\nDo you want __any help__?'; p['title']='Что ещё мог сказать Бен? Перетащи конец фразы в пропуск'
DR(2,6,7,['roots','fruit','leaves','stems','seeds'],'Carrot soup — __roots__\nMango juice — __fruit__\nSpinach salad — __leaves__\nAsparagus soup — __stems__\nSunflower bread — __seeds__','Из каких частей растений это делают? Перетащи слова')
DR(2,1,4,['rolls','vegetables','cheese','water','apple juice','soup','salad'],title='Прочитай описания и перетащи слова в пропуски')
for a,i in ((3,2),): k.acc(2,1,a,i,'bread rolls')
k.acc(2,4,2,4,'bread rolls'); k.acc(2,7,2,5,'bread rolls')
DR(2,2,11,['tomatoes','jam'],title='Песня про пикник: перетащи продукты в пропуски')
b=k.b(2,3,7)['bank']; b[b.index('Would')]='Does'; b[b.index('Will')]='Are'; T(2,3,7,'Прочитай диалог и перетащи слова в пропуски')
for i,no in enumerate((8,9,10),1): T(2,3,no,f'Составь диалог — расставь реплики по порядку ({i} из 3)')
k.rep(2,5,5,('Назови первую букву и сам предмет, который не подписан — рядом с ним стоит пустая строчка.','Выбери три предмета, рядом с которыми стоит пустая строчка. Назови первую букву и сам предмет.'))
k.rep(2,6,8,('The rabbit eats roots. It likes carrots.','Elephants like fruits and leaves.'))
k.rep(2,7,6,('Используй рассказ Джона как пример.</p>',"</p><p><i>Например: My favourite dinner is pasta. I have dinner at six o'clock.</i></p>")); k.rep(2,7,4,('Можешь использовать предыдущее задание как пример.',"Например: <i>I'd like a pizza with cheese, please.</i>"))
k.rep(2,4,3,('What happened to Buster?','Why is Buster ill?')); k.rep(2,2,4,('candies','sweets')); k.rep(2,3,11,('что нет томатов','что нет помидоров'))
# 3
for i,w in ((1,('tidy up the room','tidy up your room','tidy the room')),(2,('go shopping',)),(3,('walk the dog','take a dog for a walk')),(4,('wash the dishes','do the dishes')),(5,('sweep the floor',)),(6,('cook dinner','cook the dinner')),(8,('feed a dog',))): k.acc(3,1,6,i,*w)
p=k.b(3,1,5); p['pairs']=[x for x in p['pairs'] if x['left']!='wash']; assert len(p['pairs'])==7
k.rep(3,2,6,('Напиши своё расписание','Напиши своё расписание. Время пиши словами'),('I go to school at 8:30.<br>I have lunch at 12 o’clock.','I go to school at half past eight.<br>I have lunch at twelve o’clock.'))
T(3,4,7,'Напиши, кто что делает дома ✍️'); k.rep(3,4,7,('Молодец! Ты выполнил все основные задания.','Напиши 6 предложений про свою семью. Используй always, usually, sometimes, never.'),('Mum cooks every day. Dad always feeds the dog.','Dad always feeds the dog.'))
m=IMG('u3/story_letter_f_1.webp','u3/story_letter_f_2.webp')
for no in (6,7,8): T(3,5,no,'Посмотри на кадры истории и выбери ответ')
for no in (6,7,8,9): MAT(3,5,no,m)
k.rep(3,5,8,('First she is scared, then she is not tired.','First she is hungry, then she is tired.'))
k.rep(3,7,7,('This person cleans the town.','This person cleans schools and offices.'),('This person helps people.','This person looks for bad people.')); T(3,7,7,'Прочитай описание и выбери профессию')
k.acc(3,7,4,4,'policeman','policewoman'); k.acc(3,7,4,8,'shop assistant')
T(3,7,8,'Выбери работу, которую делают ночью, и напиши дневник этого человека'); k.rep(3,7,8,('как в примере выше','как в примере'))
# 4
[c.update(translation='автовокзал') for c in k.b(4,1,2)['cards'] if c['text']=='bus station']; k.b(4,7,2)['items'][4]['prompt']='автовокзал'
its=k.b(4,1,7)['items']
for n in range(1,11): k.acc(4,1,7,n,'a '+its[n-1]['accept'][0])
k.acc(4,1,7,5,'market','a market'); k.acc(4,1,7,7,'bus stop','a bus stop'); k.acc(4,1,7,8,'sports center','a sports center'); k.acc(4,1,7,11,'go straight on','go straight ahead'); T(4,1,7,'Посмотри на картинку и напиши слово или фразу')
for i in its: i['prompt']=''
x=k.b(4,3,3)['points']; x[0]['text']='opposite'; x[1]['x']=31; x[2]['x'],x[2]['y']=13,47
k.rep(4,3,2,('Go strait and','Go streight and'))
p=k.b(4,3,7); a=k.b(4,3,3)['audio']; p['material']=f'<p><b>Песня</b></p><p><audio controls preload="metadata" src="{a}"></audio></p>'; k.rep(4,3,7,('<p>У меня для тебя есть ещё одно задание. Сделаешь его — будешь ПРОСТО ГУРУ английского!</p>',''))
h=k.b(4,4,3)['html']; assert 'Вопрос всегда один и тот же: <b>Where are you going?</b> —' in h
k.rep(4,4,3,('Вопрос всегда один и тот же: <b>Where are you going?</b> —','Вопрос всегда начинается с <b>Where</b> и заканчивается <b>going</b>: <b>Where is she going?</b> —'))
k.rep(4,4,5,('Below the tower there is a square.','The tower is in a square.'),('Прочитай открытку выше.','Прочитай открытку.'))
k.rep(4,6,2,('We had a lot of fun at the __funfair__ (f…).','Let’s go on the Pirate Ship at the __funfair__ (f…).'))
qs=k.b(4,6,3)['questions']; MAT(4,6,5,'<h3>Paul and Daisy in town</h3>'+''.join(f"<p><b>{q['q']}</b><br>Daisy: {q['options'][q['correct'][0]]['text']}</p>" for q in qs))
T(4,6,5,'Напиши свои два диалога ✍️'); k.rep(4,6,5,('SUPER! Давай ещё потренируемся. ',''),('Anya: Can you see the museum?<br>Masha: Yes, it’s near the market square.','Anya: Where are we going now?<br>Masha: We’re going to the bank.'))
MAT(4,7,3,'<p><b>Новые слова</b></p><p><b>lighthouse</b> — маяк<br><b>skyscraper</b> — небоскрёб<br><b>airport tower</b> — диспетчерская вышка<br><b>clock tower</b> — башня с часами</p>')
MAT(4,7,5,'<p>Which tall buildings do you want to visit? Why? Write sentences.</p><p><i>Например: I want to visit a clock tower to see the big clock.</i></p>'); k.rep(4,7,5,('Внимательно посмотри на пример выше и приступай к заданию!','Посмотри на пример и напиши свои предложения.'))
T(4,7,9,'Посмотри на картинку и напиши, где что находится'); k.rep(4,7,9,('The cinema is next to the sports centre …','The bank is next to the museum.'))
k.rep(4,7,10,('<p>За это задание ты получишь 3 балла к контрольной работе в конце юнита! ;)</p>',''),('Мы почти на финишной прямой. Посмотри внимательно на карту города и на диалог ниже! Попробуй написать','Посмотри на карту города и прочитай диалог. Напиши'))
for a in ((4,2,5),(4,7,8),(7,7,6),(8,7,5),(8,3,3),(9,3,3),(8,2,6),(8,7,9)): bezn(*a)
T(4,7,8,'Посмотри на картинку и выбери, кто куда идёт и зачем'); T(4,7,7,'Перетащи предлоги в предложения')
DR(4,5,8,['letter','dog','near','going','high','cat','museum'],title='Прочитай историю ещё раз и перетащи слова в пропуски. Два слова лишние')
# 5
q=k.b(5,5,4)['questions'][0]; assert q['correct']==[0]; q['correct']=[1]
ub=lambda u,d,n: [x for x in k.b(u,d,n)['bank'] if "'" not in x]
DR(5,2,6,ub(5,2,6),title='Перетащи was, wasn’t, were или weren’t так, чтобы получился связный текст'); DR(5,4,7,ub(5,4,7),title='Перетащи was, were, wasn’t или weren’t в пропуски'); DR(5,3,4)
DR(5,7,4,['was','was','were','were','isn’t','is','aren’t','isn’t','are'],'In 1990 …\n1. The beach __was__ clean.\n2. The sea __was__ blue.\n3. There __were__ fish in the sea.\n4. There __were__ dolphins in the sea too.\nToday …\n5. The beach __isn’t__ clean.\n6. There __is__ rubbish on the beach.\n7. There __aren’t__ any dolphins in the sea.\n8. The sky __isn’t__ blue.','Посмотри на картинки и перетащи слова в пропуски')
k.b(5,1,7)['items'][9]['prompt']='нырять'; T(5,1,7,'Посмотри на картинку и напиши слово')
for i in k.b(5,1,7)['items'][:9]: i['prompt']=''
for n in range(1,10): w=k.b(5,1,7)['items'][n-1]['accept'][0]; k.acc(5,1,7,n,('an ' if w[0] in 'aeiou' else 'a ')+w)
k.rep(5,2,5,('Mathew was sick yesterday, so he ___ in the hospital.','Matthew was ill yesterday, so he ___ in hospital.')); bezn(5,2,5)
k.rep(5,3,2,('I found a beautiful shel on','There is a beautiful shel on'),('I found a beautiful shell on','There is a beautiful shell on'))
k.rep(5,6,1,('<h3>Read the story:</h3>','<h2>Привет! 👋</h2><p>Прочитай рассказ о том, как дельфины спасли девочку. Дальше будут задания по нему.</p>'))
for no in (3,7): MAT(5,6,no,k.b(5,6,4)['material'])
p=k.b(5,8,6); p['title']='Расскажи о морском животном 🎤'; p['html']='<p>Нажми на микрофон, расскажи о морском животном, которое тебе нравится, и ответь на вопросы:</p><p>What is it?<br>What colour is it?<br>Where does it live?<br>What does it eat?</p>'
k.rep(5,3,1,('Сначала послушай песню, а потом дополни предложения.','Сначала небольшой диктант, потом песня.')); k.rep(5,8,3,('<p><b>Read the text:</b></p>',''))
# 6
DR(6,3,5,['see everything','have fun','feel colder','phone someone','clean my teeth','go shopping'],k.b(6,3,5)['text'].replace('__song__','song').replace('__fan__','fan').replace('__phone__','phone'),'Заверши диалоги о гаджете: перетащи фразы в пропуски')
DR(6,6,5,['three','two','T-shirt','Behind the tree','On the table','Walkie-talkies'],title='Посмотри на картинку и перетащи слова в предложения')
q=k.b(6,2,6)['questions'][3]
for o,t in zip(q['options'],('easier','more easy','easyer'),strict=True): o['text']=t
k.rep(6,2,7,('две собачки — Lucky и Mister.','две собачки. Lucky — маленькая белая, Mister — большой коричневый.'))
T(6,4,7,'Ответь на вопросы письменно'); k.rep(6,4,7,('<p> Но если сделаешь, будешь нереально крут и получишь ⭐</p>',''))
DR(6,4,6,['the funniest','the happiest','the quietest','The best','the funnier','the quieter'],title='Перетащи прилагательные в форме «самый …». Первый пропуск уже заполнен как образец')
it=k.b(6,4,4)['items']; it[0].update(words=['My dog','is','the fastest','dog','in the park.'],sentence='My dog is the fastest dog in the park.'); it[1].update(words=['This','is','the most','interesting','book','in the shop.'],sentence='This is the most interesting book in the shop.')
k.rep(6,5,1,(', а ещё крутое интерактивное видео.','.')); p=k.b(6,5,8); p['html']=re.sub(r'<h3>.*','<h3>Отлично! Увидимся на занятии!</h3>',p['html'],flags=re.S)
p=k.b(6,6,4); t=p['title'].split('слово в каждый пропуск. ')[1]; p['title']='Прочитай текст и выбери слово в каждый пропуск'; p['material']='<h3>Games consoles</h3><p>'+t+'</p>'
k.rep(6,7,5,('It tells us that giraffes are thousands of years old and live in the desert.','It tells us that there were giraffes in the desert thousands of years ago.'))
k.acc(6,1,5,1,'phone','a mobile phone','a phone'); k.acc(6,1,5,7,'game console','a games console','a game console')
for n,w in ((2,'a tablet'),(3,'a laptop'),(4,'a torch'),(6,'a lift'),(8,'an electric toothbrush'),(9,'an electric fan')): k.acc(6,1,5,n,w)
for i in k.b(6,1,5)['items']: i['prompt']=''
T(6,1,5,'Посмотри на картинку и напиши слово')
k.rep(6,3,1,('Послушай песню и исправь предложения.','Сначала мини-диктант, потом песня.')); k.rep(6,4,1,('<p>Для начала посмотри видео ниже и ответь на вопрос устно: <b>Who is the fastest — the boy, the girl or Hammy?</b></p>','<p>Сначала мини-диктант, потом видео.</p>')); T(6,4,3,'Посмотри видео и ответь вслух: Who is the fastest — the boy, the girl or Hammy?'); k.rep(6,6,1,('Начнём с аудирования.','Сначала мини-диктант, потом аудирование.'))
k.rep(6,6,6,('Who gave it to you?','Is it a present?'))
# 7
DR(7,6,5,['felt','said','visited','helped','learned','remembered','feels','helps','visit'],title='Перетащи глаголы в краткое содержание. Три слова лишние')
p=k.b(7,5,4); p['pairs']=p['pairs'][:4]; k.rep(7,5,6,('В предыдущих заданиях есть подсказки — пролистай наверх.','Подсказки — в материале к заданию.'),('<br>6. At that moment / doctor / arrive<br>7. Ben / Lucy / say goodbye / and / go / out / room',''))
k.rep(7,5,1,('каким был номер палаты, в которой лежал дедушка Бена?','в какую палату доктор привёл Бена и Люси?'))
k.b(7,6,3)['html']=k.b(7,6,4)['material']
VID={'earache':('боль в ухе','an earache','ear ache'),'toothache':('зубная боль','a toothache','tooth ache'),'headache':('головная боль','a headache','head ache'),'doctor':('врач','a doctor'),'nurse':('медсестра','a nurse'),'stomachache':('боль в животе','a stomachache','stomach ache','stomach-ache','a stomach ache'),'cold':('простуда','a cold'),'cough':('кашель','a cough')}
for n,i in enumerate(k.b(7,1,5)['items'],1): v=VID[i['accept'][0]]; i['prompt']=v[0]; k.acc(7,1,5,n,*v[1:])
T(7,1,5,'Посмотри на картинку и напиши слово'); T(7,2,6,'Напиши, что было на футбольном матче ✍️')
obr=k.b(7,7,9)['html']; obr=obr[:obr.index('<p>Образец на этом заканчивается')]+'<blockquote><p>Tom hurt his head. He was in hospital for three weeks. Now he is fine, and he always looks at the water first.</p></blockquote>'
MAT(7,7,8,obr.replace('А вот как по этому плану начинается сам рассказ:','А вот рассказ по этому плану:')); k.rep(7,7,8,('Образец — ниже.','Образец — в материале к заданию.')); k.b(7,7,9)['html']=k.b(7,7,8)['material']
k.rep(7,7,4,('It gets me outdoors.','I walk to school every day.'))
for a in ((7,3,3),(7,6,6),(7,7,7)): k.rep(*a,('stomach-ache','stomachache'))
for u,d,a,z in ((7,2,'Для начала посмотри видео.','Сначала мини-диктант, потом видео.'),(7,3,'Послушай песню и впиши слова.','Сначала мини-диктант, потом песня.'),(7,4,'Для начала посмотри видео ниже!','Сначала мини-диктант, потом видео!'),(7,6,'Для начала прочитай текст ещё раз.','Сначала мини-диктант, потом текст.'),
 (8,2,'Прежде чем начать, обязательно посмотри видео — так будет легче и понятнее.','Сначала мини-диктант, потом видео.'),(8,3,'Послушай песню и выбери правильный вариант ответа.','Сначала мини-диктант, потом песня.'),(8,4,'Для начала посмотри видео: как думаешь,','Сначала мини-диктант, потом видео. Как думаешь,'),(8,5,'Начни с того, что прочитай историю ещё раз.','Сначала мини-диктант, потом история.'),
 (9,3,'Послушай песню и исправь предложения.','Сначала мини-диктант, потом послушаем песню и выберем слова из неё.'),(9,5,'Прочитай текст, который мы разбирали на уроке, и выполни два упражнения к нему.','Сначала мини-диктант, потом история с урока и задания к ней.'),(9,4,'Для начала посмотри видео и повтори материал, пройденный на занятии.','Сначала мини-диктант, потом видео.'),(9,6,'Для начала внимательно прочитай текст ещё раз.','Сначала мини-диктант, потом текст.'),
 (2,6,'Давай посмотрим видео про съедобные части растений.','Сначала мини-диктант, потом посмотрим видео про съедобные части растений.'),(3,2,'Внимательно посмотри видео.','Сначала мини-диктант, потом видео.'),(3,6,'Прочитай текст ниже и ответь на вопрос :)','Сначала мини-диктант, потом прочитай сказку и ответь на вопрос :)'),(4,2,'Внимательно посмотри видео и сделай задания ниже.','Сначала мини-диктант, потом видео и задания.'),(4,5,'Прочитай историю ниже и сделай задания к ней.','Сначала мини-диктант, потом история и задания к ней.'),(4,6,'Прочти диалог с начала до конца и выбери наиболее подходящий вариант ответа.','Сначала мини-диктант, потом диалог.')): k.rep(u,d,1,(a,z))
# 8
DR(8,6,3,title='Прочитай текст ещё раз и перетащи слова в пропуски')
T(8,6,5,'Напиши рассказ о путешествии Лизы ✍️'); p=k.b(8,6,5); p['html']='<p>Посмотри на картинку: Лиза вернулась из путешествия на машине времени. Напиши небольшой рассказ о её приключениях в прошедшем времени.</p><p>Начни так: <i>Lisa went to Greenland in the time machine…</i></p>'
k.rep(8,7,1,('How many new wonders are there in the world?','How many wonders of the world can you see on the map?'))
k.rep(8,7,4,('<b>gallon</b> — галлон, больше четырёх литров','<b>gallon</b> — галлон, больше четырёх литров<br><b>apart from</b> — кроме<br><b>is in danger</b> — в опасности<br><b>pollution</b> — загрязнение<br><b>climate change</b> — изменение климата'))
k.rep(8,7,5,('2.300','2,300')); k.rep(8,7,3,('<ol>','<ul>'),('</ol>','</ul>')); T(8,7,3,'Прочитай текст и реши: верно или неверно')
k.b(8,1,5)['pairs'].append({**k.b(8,1,5)['pairs'][0],'left':'Australia','right':'Australia flag','right_image':S('u8/flag_australia.webp')})
T(8,2,7,'Перепиши предложения в отрицательной форме с didn’t'); T(8,7,11,'Напиши о своём путешествии в машине времени')
# 9
DR(9,2,7,['watch TV','cook food','play tennis','fly a kite','ride a horse','go swimming','play football','read a book'],title='Послушай запись ещё раз и перетащи фразы в пропуски. Первое предложение — образец')
[o.update(text='foggy') for o in k.b(9,1,3)['questions'][0]['options'] if o['text']=='rainy']
[c.update(translation='гроза') for c in k.b(9,1,2)['cards'] if c['text']=='thunderstorm']; k.b(9,7,2)['items'][0]['prompt']='гроза'
T(9,1,6,'Посмотри на картинку и напиши слово'); its=k.b(9,1,6)['items']
for i,t in zip(its,('гроза','дождливо','облачно','ветрено','сапоги','дождевик','зонт','молния','туманно'),strict=True): i['prompt']=t
k.acc(9,1,6,1,'a thunderstorm'); k.acc(9,1,6,6,'a raincoat'); k.acc(9,1,6,7,'an umbrella')
k.rep(9,7,3,('electric train','mobile phone'),('flip-flops','sunglasses'))
T(9,4,6,'Напиши вопросы одноклассникам об их каникулах ✍️'); k.rep(9,4,6,('Are you going to read a book?','Are you going to ride a horse?'))
b=k.b(9,1,5)['bank']; k.b(9,1,5)['bank']=[x for x in b if x not in ('game','hear','treasure')]+['windy','sunny']; T(9,1,5,'Прочитай текст и перетащи слова в пропуски')
T(9,2,8,'Напиши о своих планах на неделю ✍️'); k.rep(9,2,8,('3–4 предложения о том','Напиши 3–4 предложения о том'))
DR(9,7,4,['crowded','swimming boots','picnic basket','cart','puppet show','donkey rides','steam train','sunglasses'],title='Прочитай письмо и перетащи слова в пропуски')
k.rep(9,7,12,('3. Are you going to visit your grandparents this weekend?','3. Are you going to fly a kite this weekend?'),('5. What are you going to do this weekend?','5. What are you going to eat for dinner?')); T(9,7,12,'Ответь на вопросы 🎤')
x=k.b(9,4,4)['pairs']; assert x[0]['right']=='No, I’m not.' and x[1]['right']=='Yes, I am.'; x[0]['right'],x[1]['right']=x[1]['right'],x[0]['right']   # по ролику: climb trees — Yes, sweets — No
i=k.b(9,4,5)['items'][0]; i.update(words=['Are','you','going','to','swim','in','the sea?'],sentence='Are you going to swim in the sea?')
p=k.b(8,7,8); p['pairs'].append({**p['pairs'][0],'left':'The beach was cold so','right':'I didn’t stay for long!'}); p['title']='Послушай песню Грега и соедини начало и конец фраз'; p['material']='<p><b>Видео к заданию</b></p><p><video controls preload="metadata" src="'+k.b(8,2,4)['url']+'"></video></p>'
if __name__=='__main__':
    s,n=sql([k],'vych28_sm3_20261228'); open('sm3.sql','w').write(s); print(n,len(SINT),*[t for t,_ in SINT.values()],sep='\n')
