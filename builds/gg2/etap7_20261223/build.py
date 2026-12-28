# Go Getter 2, этап 7 генеральной вычитки: правки по docs/vychitka/generalnaya_etap7_gg2_20261223.md
# python3 build.py <gg2.json> -> zalit.sql, posle.json рядом с gg2.json
import json,re,copy,sys,os
SRC=sys.argv[1]; D=os.path.dirname(os.path.abspath(SRC)); R=json.load(open(SRC)); T0='2026-12-23 14:52:02+00'
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; M=S+'site/media/gg2/'
A={}
for r in R:
    k=(r[0],'T' if r[3]=='test' else int(r[2].split()[-1]))
    A.setdefault(k,[]).append({'id':r[7],'no':r[5],'type':r[6],'ot':r[6],'old':copy.deepcopy(r[8]),'p':r[8],'les':r[4],'kind':r[3]})
def B(u,h,n): return next(x for x in A[(u,h)] if x['no']==n)
def P(u,h,n): return B(u,h,n)['p']
def T(u,h,n,t): P(u,h,n)['title']=t
def sub(o,a,b,cnt=1):
    j=json.dumps(o,ensure_ascii=False); a=json.dumps(a,ensure_ascii=False)[1:-1]; b=json.dumps(b,ensure_ascii=False)[1:-1]
    assert j.count(a)==cnt,(j.count(a),a); return json.loads(j.replace(a,b))
def X(u,h,n,a,b,cnt=1): x=B(u,h,n); x['p']=sub(x['p'],a,b,cnt)
def opt(u,h,n,q,a,b):
    o=[o for o in P(u,h,n)['questions'][q-1]['options'] if o.get('text')==a]; assert len(o)==1; o[0]['text']=b
def acc(u,h,n,i,*w):
    a=P(u,h,n)['items'][i-1]['accept']
    for x in w:
        for y in (x,x[0].upper()+x[1:]):
            if y not in a: a.append(y)
def rm(u,h,n): x=B(u,h,n); A[(u,h)].remove(x); GONE.append(x['id'])
def words(u,h,n,i,w): P(u,h,n)['items'][i-1].update(words=w,sentence=' '.join(w))
GONE=[]; BK='classroom_backup_vychitka_e7_20261223'

def item(u,h,n,**k): P(u,h,n).update(k)
def pr(u,h,n,*w):
    for i,x in zip(P(u,h,n)['items'],w):
        if x: i['prompt']=x
def st(*q): return '<p>'+'<br>'.join(q)+'</p>'
GG=S+'gg2%20%2B%20gg3/'
VID=lambda f:f'<p><b>Видео к заданию</b></p><p><video controls preload="metadata" src="{GG}{f}"></video></p>'
V12=['True','False','Not stated']
# --- юнит 1
P(1,1,6)['bank']=['Art','French','Geography','Maths','Science','Music','History','English','P.E.','Computer Studies']
X(1,1,6,'7. This book about the past is for __History__.','7. We learn about the past in __History__.'); X(1,1,6,"8. Today's grammar lesson for __English__ is “I can”.","8. Today we learn “I can” and “I can't” in __English__.")
pr(1,1,11,'калькулятор','словарь','ноутбук','карта','краски','пенал','ластик','линейка','ножницы','кроссовки')
for i,w in enumerate(['calculator','dictionary','laptop','map',None,'pencil case','rubber','ruler'],1):
    if w: acc(1,1,11,i,'a '+w)
X(1,1,14,'<p>А вот и последнее задание. Прочитай ещё раз текст о Karen и письменно перечисли свои любимые школьные предметы.</p><p><i>Например: My favourite subjects are English and Art.</i></p>','<p>Напиши, какие школьные предметы твои любимые и в какие дни они у тебя бывают.</p><p><i>Например: My favourite subject is French. I have French on Tuesday.</i></p>')
P(1,2,9)['bank']=['likes','goes','like','play','go','plays','eat','eats','does']
X(1,2,10,'2. I like vegetables but I __never__ eat fish.',"2. I don't like fish. I __never__ eat it.")
P(1,3,8)['bank']=['Do','Does','Is','Are']
X(1,4,3,'Посмотри видео ниже и выполни задания к нему.','На следующем экране — видео. Посмотри его и выполни задания.')
P(1,4,8)['material']='<h3>Разговор Карен и мистера Тимса</h3>'+st("<b>Karen:</b> I'd like to join the chess club, please.","<b>Mr Tims:</b> OK. What's your name?","<b>Karen:</b> My name is Karen Browne.","<b>Mr Tims:</b> How do you spell that?","<b>Karen:</b> K-A-R-E-N B-R-O-W-N-E.","<b>Mr Tims:</b> Thanks. Where do you live?","<b>Karen:</b> 23 Green Street, Kingston.","<b>Mr Tims:</b> What's your e-mail address?","<b>Karen:</b> It's k.browne@mymail.com.","<b>Mr Tims:</b> And what's your phone number?","<b>Karen:</b> It's 08974942345.")
X(1,4,8,'|23 green street kingston__','|23 Green Street|23 Green Street, Kingston.__')
X(1,4,12,'shared/gg/bye_popper.webp','shared/gg/bye_trophy.webp')
P(1,5,5)['bank']=P(1,5,5)['bank'][:6]
INTRO='<h3>Время почитать 📖</h3><p>Лора учится в школе-пансионе: там ученики не только учатся, но и живут. Прежде чем читать, подумай: чем такой день отличается от твоего?</p>'; FOTO=f'<p><img src="{M}u1/photo_boarding_school.webp" alt="Школа-пансион"></p>'
P(1,5,6)['material']=INTRO+P(1,5,6)['material']+FOTO; T(1,5,6,'Прочитай текст. Это верно или неверно?')
for n in(7,8): X(1,5,n,INTRO,'')
T(1,5,7,'Это вопросы к Лоре. Выбери ответ, который подходит к вопросу (в тексте этих ответов нет)'); opt(1,5,7,1,'No, I don’t have lessons at the weekend.','No, I don’t.')
X(1,5,8,'Молодец! Прочитай текст ещё раз и письменно ответь на вопросы:','Прочитай текст ещё раз и письменно ответь на вопросы:')
P(1,6,9)['material']="<h3>Daisy's blog: My favourite day</h3><p>On my favourite day I get up at 7 a.m. and listen to music. I meet my friends at 8.15 and we walk to school. We often talk about our plans for the weekend.</p><p>Lessons start at 9 a.m., with Music, then Art – my favourite subjects! At lunchtime, I sometimes play table tennis.</p><p>In the afternoon, I usually go skateboarding in the park with my friends. In the evening, we often watch music videos!</p><p>Guess what my favourite day is. Yes, it's Friday!</p>"
X(1,6,9,'Ура, это последнее задание! Напиши о своём','Напиши о своём')
T(1,7,5,'Соедини начало и конец предложения или вопроса'); X(1,7,9,'shared/gg/bye_popper.webp','shared/gg/bye_star.webp')
# --- юнит 2
P(2,1,7)['bank']=['cereal','sandwich','tuna','biscuit','Apples','pasta','bread','chips','juice']
MAX="<h3>Рассказ Макса</h3><p>Hi! I have breakfast at 7 a.m. I usually have cereal and milk. I love fruit, so I always have an apple at school. For lunch I have pasta and tuna. This is my favourite fish! I have dinner at 7 p.m. Mum often cooks chicken because it's Dad's favourite meat.</p>"
T(2,1,9,'Прочитай рассказ Макса. Что он ест на завтрак, обед и ужин?')
for n in(9,10): P(2,1,n)['material']=MAX
X(2,1,10,'Молодец! Ты справился! А это — твоё последнее задание. Письменно перечисли','Письменно перечисли'); X(2,1,10,'For example: I have breakfast at 8 a.m. I have cereal and milk…','Например: I have breakfast at 8 a.m. I have toast and an egg…')
X(2,1,11,'За это держи звёздочку.','За это держи кубок.')
acc(2,2,4,3,'an egg','eggs'); acc(2,2,4,5,'a lemon'); acc(2,2,4,7,'a strawberry','strawberries')
for c in P(2,2,8)['pairs']:
    if c['right']=="There's some milk.": c['right']="There isn't any cream, but there's some milk."
X(2,2,10,'рецепт Ани','рецепт Анны'); X(2,2,10,'Блинчики Ани','Блинчики Анны'); X(2,2,10,'alt=\\"Anya\\"'.replace('\\',''),'alt="Anna"'); opt(2,2,10,2,'egg','an eggs'); opt(2,2,10,5,'banana','a bananas')
P(2,2,13)['material']='<h3>Разговор Тома и Мэтта</h3>'+st("<b>Tom:</b> What's on the shopping list? Does Mum want any chocolate?","<b>Matt:</b> Yes! There are some bananas too.","<b>Tom:</b> And are there any eggs on the list?","<b>Matt:</b> Yes, there are.","<b>Tom:</b> What about an orange?","<b>Matt:</b> No. There aren't any oranges.")
P(2,2,13)['html']='<p>Составь и запиши диалог о списке продуктов. Можешь взять за пример разговор Тома и Мэтта.</p><p><i>Shopping list: apples, potatoes, chicken, cheese, rice, biscuits</i></p>'
T(2,3,5,'Анна и Макс пекут блины. Перетащи слова в пропуски'); X(2,3,5,'Anya:','Anna:',3)
X(2,3,8,'Например: How many eggs are there? How much milk is there?','Например: How many sausages are there? How much rice is there?')
P(2,4,5)['bank']=['bar','bottle','can','carton','jar','packet']; P(2,4,5)['line_image']=[c['left_image'] for c in P(2,4,4)['pairs']]; T(2,4,5,'Посмотри на картинки и перетащи слова в пропуски')
opt(2,4,8,2,"No, thanks. I'd like a salad.","It's a ham sandwich.")
T(2,4,9,'Расставь реплики по порядку, чтобы получился диалог в кафе'); P(2,4,9)['items'][4]['text']='A sandwich and chips, OK. Would you like anything to drink?'
j=P(2,4,10); j.pop('bank'); j.update(mode='choice',choices=[['packet','bar'],['bar','bottle'],['can','carton'],['packet','bar'],['bar','packet']],title='Прочитай диалог и выбери подходящие слова')
X(2,4,11,'Молодец! Ещё раз посмотри на диалог выше. Теперь твоя очередь записывать! Нажми на микрофон и запиши свои реплики. Твои слова выделены жёлтым.','Прочитай диалог. Нажми на микрофон и запиши реплики гостя — они выделены жёлтым.')
P(2,4,12)['material']='<h3>Диалог в кафе</h3>'+st("<b>Waitress:</b> What would you like?","<b>Guest:</b> I'd like a ham sandwich, please.","<b>Waitress:</b> Anything else?","<b>Guest:</b> Yes. Can I have some chips, please?","<b>Waitress:</b> Would you like anything to drink?","<b>Guest:</b> Can I have a lemonade, please?","<b>Waitress:</b> Great, thanks.")
P(2,4,12)['html']='<p>Составь и запиши свой диалог в кафе: закажи другую еду и другой напиток.</p>'
for q in P(2,5,2)['questions']:
    for o in q['options']: o['text']=re.sub(r'^[A-D] ','',o['text'])
X(2,5,4,'<h3>Время почитать 📖</h3><p>Блинчики едят во всём мире, и в каждой стране — по-своему. Прочитай текст и узнай, что такое Pancake Day.</p>',''); T(2,5,4,'Прочитай текст ещё раз и распредели по странам: где что бывает с блинчиками')
P(2,6,4)['audio']=P(2,6,2)['audio']; T(2,6,4,'Послушай разговор ещё раз и расставь реплики по порядку'); X(2,6,4,'Ok. Milk','OK. Milk')
P(2,6,7)['material']="<p><b>From:</b> Steve<br><b>Subject:</b> What would you like to eat?</p><p>Hi! I'm very happy because you are coming to stay at my house this weekend. Mum wants to do the shopping so she wants to know what food you like. For breakfast I usually have milk and cereal because it is quick and easy. I also drink apple juice because it is my favourite. What would you like? We can go to the beach on Saturday so let's take a picnic lunch. What would you like for lunch? I love chicken and chips. Can we have that for dinner? Do you like chicken and chips too?</p><p>Bye for now!<br>Steve</p>"
X(2,6,7,'Ура! Ты справился почти со всеми заданиями. Это — последнее! Письменно ответь','Прочитай письмо Стива и письменно ответь на него'); X(2,6,7,'ответь на него на письмо Стива:','ответь на него:')
X(2,6,8,'Ты сделал всё-всё домашнее задание. Увидимся на занятии ','Ты выполнил всё домашнее задание. Увидимся на занятии!')
P(2,7,9)['material']="<p>I like French toast. You dip your bread in an egg. Then you cook it in butter in a frying pan. Then put some sugar on it and it's ready.</p>"; P(2,7,9)['html']='<p>Напиши рецепт своего любимого завтрака. Рецепт тостов поможет тебе как пример.</p>'
X(2,7,10,'За это держи звёздочку.','За это держи медаль.')
X(2,'T',6,'I usually have rice, fish and a green vegetable called natto.','I usually have rice, fish and soup.'); X(2,'T',8,'What time of day is it — breakfast, lunch or dinner?','Is it breakfast, lunch or dinner?')
# --- юнит 3
X(3,1,7,'He also has __headphones__, so he can listen to music.','He also has __headphones__, so he can listen to music on the bus and nobody else can hear it.'); X(3,1,7,'to __speakers__, so he can listen to music or watch videos with better sound.','to big __speakers__, so everybody in the room can hear the music.')
T(3,1,11,'Напиши выражение по-английски по картинке и русской подсказке. Не забудь a, an, the'); P(3,1,11)['items'][2]['accept']+=['send an e-mail']
X(3,2,2,'Внизу тебя ждёт видео 👇','На следующем экране тебя ждёт видео.'); T(3,2,7,'Распредели глаголы по тому, как к ним прибавляется -ing')
X(3,2,9,"it's her mom","it's her mum"); X(3,2,9,'watches a movie','watches a film')
X(3,2,10,'Молодец! Предыдущее задание выполнено на ура! А теперь напиши, что','Напиши, что')
X(3,2,11,'Уррра! Осталось совсем немного 🎉 Посмотри','Посмотри'); X(3,2,11,'Например: The boy and the girl are jumping. The animals are not flying.','Например: My friends are dancing. My dad is not cooking.')
X(3,2,12,'Послушай пример, а потом опиши то, что видишь на картинке. Не забудь использовать Present Continuous.','Послушай пример (он про другую картинку), а потом опиши то, что видишь на этой. Используй Present Continuous.')
X(3,3,2,'Внизу тебя ждёт видео.','На следующем экране тебя ждёт видео.')
for q in P(3,3,6)['questions']: q['q']=q['q'].replace('🐸 ','')
T(3,3,8,'Карла и Рокко ищут пса Большого Эла (на картинке — Карла и Большой Эл). Прочитай диалог и впиши am, is или are')
T(3,4,3,'Опиши картинку · 1'); X(3,4,3,'Молодец! А теперь посмотри на картинки и опиши их. Расскажи про эмоции героев.','Какие эмоции у героя? Напиши предложение.'); X(3,4,3,'They are happy.','She is happy.')
X(3,4,8,'Это тебя, Елена.','Тебе звонит Елена.')
T(3,4,11,'Соедини вопросы с ответами. Если нужно, посмотри видео ещё раз')
T(3,4,15,'На картинке Джанет и миссис Ди, мама Билли. Прочитай их диалог и впиши пропущенные слова'); X(3,4,15,'__here__','__here|speaking__'); X(3,4,15,'__speak__','__speak|talk__')
X(3,4,16,'__later__','__later|soon|then|there__')
P(3,4,17)['html']="<p>Представь, что ты звонишь другу, а трубку берёт его мама. Напиши диалог.</p><p>Используй фразы: <i>Hello, it's … here. / Can I speak to …, please? / Just a minute. / It's for you! / What are you doing? / Do you want to …? / See you soon.</i></p>"
X(3,5,4,'Прочитай интервью, а потом запиши своё чтение.','Прочитай интервью и ответь на вопросы.'); X(3,5,4,'Великолепно! А теперь прочитай','Прочитай')
rm(3,5,6)
X(3,5,7,'Фух, вот это дневник! Давай проверим, насколько хорошо ты запомнил то, что рассказала Пенни. Ответь на вопросы полными предложениями. Можешь подглядывать в текст 😃','Ответь на вопросы полными предложениями. Можешь смотреть в текст.')
X(3,5,8,'Прекрасная работа 👍 А теперь представь, что ты ведёшь дневник на каникулах. Запиши свои любимые дни и чем ты занимался. Используй дневник Пенни как пример.','Представь, что ты ведёшь дневник на каникулах. Опиши три дня: где ты сейчас и что делаешь. Используй дневник Пенни как пример.')
for n in(2,3):
    q=P(3,6,n)['questions'][0]; q.pop('image'); q['options']+=[{'text':'laptop'},{'text':'TV'}]
T(3,6,5,'Вспомни разговор Гарри и Лили. Распредели их фразы: кто что сказал?'); P(3,6,5)['audio']=P(3,6,2)['audio']; T(3,6,5,'Послушай разговор ещё раз и распредели фразы: кто что сказал?')
T(3,6,7,'Впиши в пропуски also или too')
P(3,6,8)['html']="<p>Напиши, какие гаджеты есть у тебя и у твоего друга. Перепиши текст и заполни пропуски.</p><p><i>My technology items: ___ and ___.<br>I use my ___ to ___.<br>I use my ___ to ___.<br>My friend's technology items: ___ and ___.<br>My friend uses ___ to ___.</i></p>"
a=P(3,7,3)['items']; a[0]['accept']+=['mobile phone','mobile']; a[1].update(prompt='2. How often do you t___ your friend? (писать сообщения)',accept=['text','ext']); a[3]['accept']+=['use']
X(3,7,5,"__isn't listening|","__isn't listening|isn`t listening|"); X(3,7,5,"__aren't chatting|","__aren't chatting|aren`t chatting|")
j=P(3,7,8); j['mode']='choice'; j['text']=j['text'].replace('__Hana|Hannah__','__Hana__').replace('__sick|ill__','__sick__').replace('__Thanks|Thank you__','__Thanks__'); T(3,7,8,'Посмотри видео ещё раз и выбери пропущенные слова')
j['choices']=[['Do I speak','Am I speaking'],['Kate','Mary'],['busy','tired'],['great','all right'],['what time','who is'],['bad idea','big problem'],['at three','on Monday'],['park','school'],['Thank you','Excuse me'],['Who are you','Where are you'],["can't go","don't go"],['apple cake','orange cake'],['Sorry','Please']]
X(3,'T',4,"__aren't listening|","__aren't listening|aren`t listening|")
words(3,'T',5,2,["I'm not",'scared','of','spiders,','but','my brother','is.'])
q=P(3,'T',6)['questions']; q[1].update(q='How is Mum showing Grandma the photos?',options=[{'text':t} for t in("In Grandma's house",'On a video call','By email','In a photo book')]); assert q[1]['correct']==[1]
opt(3,'T',6,4,"They're worried about a test","They've got a school project")
X(3,'T',7,"Lily's brother is helping them with the computer.","Lily's brother is helping them."); T(3,'T',7,'LISTENING. Послушай голосовое сообщение Эммы маме: True (верно), False (неверно) или Not stated (не сказано)?')
# --- юнит 4
T(4,1,2,'Места на планете: посмотри, послушай и запомни'); T(4,2,2,'Прилагательные: посмотри, послушай и запомни'); T(4,4,2,'Какими бывают люди и животные: посмотри, послушай и запомни')
for u,h,n in((4,2,10),(4,3,2)): P(u,h,n)['html']=P(u,h,n)['html'].replace('white-space:nowrap','white-space:normal')
T(4,2,11,'Соедини прилагательное с его сравнительной формой (1 из 2)'); T(4,2,12,'Соедини прилагательное с его сравнительной формой (2 из 2)')
words(4,2,13,3,['Hamburgers','are','better','than','hot dogs.']); words(4,2,13,5,['The weather','today','is','worse','than','yesterday.']); words(4,2,13,6,['This','film','is','more','interesting','than','that','book.'])
for a,b in(('c__older__','c__older|colder__'),('m__ore__','m__ore|more__'),('w__orse__','w__orse|worse__'),('d__ifficult__','d__ifficult|difficult__')): X(4,2,15,a,b)
X(4,2,15,'t__han__','t__han|than__',2); T(4,2,15,'Какое слово пропущено? Первая буква уже дана — допиши остальные')
X(4,2,16,'Задания становятся всё сложнее! Посмотри','Посмотри'); X(4,2,16,'Пример: Tom is shorter than John.','Пример: My sister is taller than me.')
T(4,3,4,'Распредели прилагательные по тому, как у них образуется сравнительная степень'); words(4,3,5,2,['This test','is','more','difficult','than','the last one.'])
X(4,3,7,'Пример: Adventure Island is more expensive than Volcano World. Volcano World is cheaper than Adventure Island.','Пример: Green Park is bigger than Blue Park.')
X(4,4,5,'Посмотри его, а потом сделай задание ниже.','Посмотри его на следующем экране, а потом сделай задание.')
P(4,4,7)['html']=P(4,6,2)['html']
T(4,4,8,'Распредели предложения из видео по колонкам')
P(4,4,9)['questions'][3]['q']='Rocco’s painting isn’t good! I think it is ___.'; P(4,4,9)['questions'][5]['q']='Big Al’s picture is ___ than Carla’s picture.'
P(4,4,10)['bank']=['the tallest','the smallest','the funniest','the longest','the fastest']
for h,n in((4,11),(6,5)): T(4,h,n,'Впиши превосходную степень слова из скобок вместе с the')
T(4,4,12,'Прочитай текст о тиграх и впиши слова: than, more, the, most, of. Некоторые нужны дважды')
X(4,4,13,'Фух, успели — тигр так и не оглянулся :) А теперь непростое задание. Напиши свои','Напиши свои')
X(4,5,2,'подставь своё кино, мультфильм или название','подставь свой фильм или мультфильм'); X(4,5,3,'нажми на шестерёнку в видео и уменьши скорость','нажми на три точки в плеере и выбери скорость')
T(4,5,5,'Посмотри видео. В каком порядке ребята называют фильмы?'); P(4,5,5)['items']=[{'text':t} for t in('My favourite film is ‘Puss in Boots’.','My other favourite film is ‘Who Framed Roger Rabbit’.','My favourite film is ‘Shrek’.','My favourite film is ‘The Angry Birds Movie 2’.')]
P(4,5,6)['questions'][1]['q']='My favourite film is Frozen. What about you?'; opt(4,5,6,5,'I don’t like watching cartoons.','Yes, I do.')
rm(4,5,7)
X(4,5,9,'think __of__','think __of|about__'); X(4,5,9,'__What__ about','__What|How__ about')
for q,(a,c) in zip(P(4,6,9)['questions'],[('Mount Everest is 8,849 metres ___.','high'),('This pencil is 15 centimetres ___.','long'),('My brother is 1 metre 40 centimetres ___.','tall'),('Our school is 50 years ___.','old')]): q['q']=a; assert q['options'][q['correct'][0]]['text']==c,a
X(4,6,10,'А теперь расскажи о каждом рисунке: какого он размера или сколько лет человеку.','Нарисуй двух знакомых тебе людей, одно здание и один предмет. Потом расскажи о каждом рисунке: какого он размера или сколько лет человеку.'); P(4,6,10).pop('material'); X(4,6,10,'For example:','Например:')
X(4,7,2,'That dog isn’t __friendly__.','That dog isn’t __friendly__. It doesn’t like people.'); P(4,7,2)['bank']=['exciting','friendly','difficult','fast','expensive','safe','cheap','easy']
T(4,7,3,'Впиши сравнительную форму слова из скобок вместе с than')
words(4,7,4,1,['This is','the highest','mountain','in','my country.']); words(4,7,4,2,['This pizza','is','the cheapest','meal','on the menu.']); words(4,7,4,3,['This is','the best','holiday','of all.']); words(4,7,4,4,['This is','the worst','ice cream','in','the café.'])
opt(4,7,5,2,'favourite is','favourite film'); T(4,7,9,'Посмотри на картинку и допиши предложения (одно или несколько слов)')
P(4,7,9)['text']='1. The boy with the tablet is s__cared|scared__ of the snake.\n2. The dog is playing __in the river|in the water|in water|in a river__.\n3. The blue boat is bigger __than the red boat|than the red one|than red boat__.\n4. The yellow boat is __the biggest|the biggest boat|the biggest one|the biggest of all|the biggest of all boats|the biggest of all the boats__.'
opt(4,'T',3,3,'excitinger than','excitinger'); opt(4,'T',3,3,'more exciting that','most exciting'); opt(4,'T',3,5,'difficulter than','difficulter'); opt(4,'T',3,5,'more difficult that','most difficult')
words(4,'T',5,5,['My sister','is','kinder','than','my brother.']); T(4,'T',7,'LISTENING. Послушай рассказ о трёх путешественниках и выбери правильный ответ на каждый вопрос')
# --- юнит 5
T(5,1,6,'Посмотри на картинку и подпиши здания'); T(5,1,7,'Прочитай предложения и выбери вариант, подходящий по смыслу'); T(5,1,8,'Где собака? Соедини картинку с предлогом'); T(5,1,9,'Посмотри на карту и заполни пропуски')
X(5,1,10,'Например: The swimming pool is behind the restaurant.','Например: The bank is opposite the theatre.')
P(5,2,4)['bank']=['minutes','morning','late','mind','early','worry']
for n in(5,6): P(5,2,n)['material']=VID('gg2_u5_hw2_b2.mp4')
T(5,2,5,'Посмотри видео ещё раз и отметь, верны ли эти утверждения'); T(5,2,6,'Посмотри видео ещё раз и ответь на вопросы'); P(5,2,5)['statements'][4]['text']='They went to the pizzeria after the film.'
FULL=lambda t:re.sub(r"__((?:[^_|]* )?)(was|were)n't\|",lambda m:f"__{m[1]}{m[2]}n't|{m[1]}{m[2]} not|",re.sub(r"__((?:[^_|]* )?)(was|were)n't__",lambda m:f"__{m[1]}{m[2]}n't|{m[1]}{m[2]} not__",t))
for h,n in((2,11),(4,7),(8,7),('T',4)): P(5,h,n)['text']=FULL(P(5,h,n)['text'])
T(5,2,11,"Прочитай разговор и впиши was, wasn't, were или weren't")
opt(5,3,3,4,'every','ago'); T(5,3,5,'Сегодня вторник, 8 февраля. Подбери к каждой дате подходящее выражение'); P(5,3,5)['bank']=[w.replace('last week','next week') for w in P(5,3,5)['bank']]
words(5,3,6,2,['Max and Anna','were','at','the stadium','two','days','ago.']); T(5,3,6,'Составь предложения')
P(5,3,7)['text']="1. Last Monday Anna and Max __were__ at the sports centre. The match was great!\n2. I __wasn't|was not__ at home two hours ago. I was at school.\n3. My parents __were__ in London last year. Their photos are really nice.\n4. The cinema __wasn't|was not__ open last night. It was closed.\n5. Two days ago we __were__ at the swimming pool. The water was cold!"
X(5,3,8,'<p>Удачи, ты обязательно справишься!</p>','')
T(5,4,4,'Прочитай и выбери правильный ответ'); P(5,4,4)['questions'][5]['q']='A: Were you late for school? B: No, we ___.'; X(5,4,8,'Ты уже на финишной прямой! Посмотри','Посмотри')
T(5,5,5,'Объясни дорогу до больницы: заполни пропуски по карте (красная стрелка — начало пути)'); X(5,5,7,'at the __café|cafe__','at the __café|cafe|bank__')
X(5,5,8,'Представь, что ты помогаешь кому-то найти дорогу. Напиши диалог, используя примеры выше и карту из предыдущего задания. У тебя получится!',"Представь, что прохожий спрашивает у тебя дорогу. Выбери место на карте и напиши диалог.</p><p>Используй фразы: <i>Excuse me. Where's…? / How can I get to…? / Go straight on. / Turn left / right. / Go past… / It's on the left / right.</i>")
X(5,6,1,'Привет, самый старательный и классный ученик!','Привет! 👋'); T(5,6,2,'Прочитай текст о Голливуде. Верно или неверно?'); T(5,6,3,'Прочитай текст ещё раз и выбери правильный вариант')
X(5,6,5,'|No, there weren’t|','|No, there were not|No, there were not.|No, there weren’t|') if '|No, there weren’t|' in P(5,6,5)['text'] else X(5,6,5,'__No, there weren’t|','__No, there weren’t|No, there were not|No, there were not.|No there were not|')
X(5,6,7,'Ты уже на финишной прямой! Впиши','Впиши')
T(5,7,5,'Послушай аудио и напиши по-английски четыре места в городе, о которых говорят Джимми и его мама'); P(5,7,5)['html']=''
X(5,7,7,'и расскажи, что там было и чего не было в прошлом, и что есть сейчас','и напиши 4–6 предложений: что там было, чего не было и что есть сейчас')
T(5,8,5,"Вставь was, wasn't, were или weren't")
P(5,'T',3)['questions'][3]['q']='The shopping centre ___ very busy last Saturday.'; X(5,'T',4,'young in 1970.','young in 1970. Now they are old.')
for q in P(5,'T',6)['questions']:
    if 'outside more' in q['q']: q['q']="Olivia's grandfather and his friends played football in the park."; assert q['correct']==[0]; OK56=1
assert OK56
# --- юнит 6
opt(6,1,6,2,'bus driver','artist'); opt(6,1,6,5,'artist','builder')
X(6,1,7,"You can see me with my dad on the left. Dad loves",'My dad loves'); P(6,1,7)['bank']=['nurse','teacher','artist','shop assistant','vet','farmer','pilot']; T(6,1,7,'Прочитай текст и заполни пропуски. Слово chef уже вписано — это пример')
acc(6,1,8,1,'a doctor'); acc(6,1,8,2,'a chef','cook','a cook'); acc(6,1,8,3,'a bus driver'); T(6,1,9,'Напиши, кем ты хочешь стать'); X(6,1,9,'и расскажи, кем','и напиши, кем')
X(6,2,2,'после согласной y','согласная + y')
opt(6,3,3,4,'every','ago'); X(6,3,4,'"today"','"at the moment"') if 0 else None
for g in P(6,3,4)['groups']:
    for i in g['items']: i['text']={'today':'at the moment','every day':'next month'}.get(i['text'],i['text'])
T(6,3,5,'Прочитай глаголы вслух и распредели их по звучанию окончания -ed'); P(6,3,5)['material']='<p><b>/ɪd/</b> — после t и d: needed</p><p><b>/t/</b> — после глухих звуков (p, k, f, s, sh, ch): washed</p><p><b>/d/</b> — после остальных звуков: lived</p>'
X(6,3,6,'1. 03:00 — __an hour ago__','1. 03:00 — an hour ago'); P(6,3,6)['bank']=['10 minutes ago','2 months ago','3 days ago','50 minutes ago','a week ago']; T(6,3,6,'Посмотри на картинку: сейчас 04:00, май, вторник. Сколько времени прошло? Заполни пропуски. Первый пункт — пример')
X(6,3,9,'о том, что ты делал на прошлой неделе. Обязательно используй слова-подсказки:','о том, что ты делал в последние дни. Используй слова-подсказки:'); T(6,3,9,'Напиши, что ты делал в последние дни ✍️')
X(6,4,10,'For example: I walked with my dog on Saturday.','Например: On Saturday I went to the park with my dog.')
X(6,5,1,'Привет, самый старательный и классный ученик! 😎','Привет! 👋')
P(6,5,5)['text']="Dialogue 1\nElena: We've got a Maths test today. Have you got your calculator this time?\nTom: Oh no, I forgot it. __Is it OK if I use yours?__\nElena: __No, it isn't.__ I need it for the test!\nTom: OK, I understand. I hope the test is easy!\n\nDialogue 2\nJess: Hi Matt. Do you want to go to the cinema?\nMatt: Sure, but I have to ask my mum first. __Can I borrow your mobile, please?__ I don't have my phone with me.\nJess: __Yes, you can.|Sure, no problem.__ Here you are.\nMatt: Thanks. Oh, hi, Mum. __Please can I go to the cinema?__\nMum: __Sure, no problem.|Yes, you can.__"
P(6,5,5)['bank']=['Is it OK if I use yours?',"No, it isn't.",'Can I borrow your mobile, please?','Yes, you can.','Please can I go to the cinema?','Sure, no problem.',"No, I don't.",'Yes, I am.']; T(6,5,5,'Прочитай диалоги и заполни пропуски'); X(6,5,5,'Начнём с небольшой таблички — узнаёшь? Так просят','Так просят')
X(6,5,6,'Ты отлично справляешься! Осталось одно задание. Напиши каждую просьбу двумя способами. Не забудь <b>please</b> — будь вежливым!','Напиши каждую просьбу двумя способами. Не забудь <b>please</b>.')
X(6,5,7,' У тебя получится!',''); X(6,5,8,'Например: Is it OK if I open the window?','Например: Can I open the window, please?')
for n in(2,3,4,5,6): X(6,6,n,'<h3>Для начала давай прочитаем текст</h3>','<h3>Статья</h3>' if n==2 else '<h3>Dad and Grandpa</h3>')
X(6,6,7,'Ты уже на финишной прямой! Посмотри','Посмотри'); X(6,6,7,'For example:','Например:')
q=P(6,7,5)['questions'][0]; t,z=q['q'].split('<p><b>What three',1); P(6,7,5)['material']=t; q['q']='What three places did he go to?'
X(6,7,6,'Супер, ты отлично справляешься! Теперь напиши','Напиши')
P(6,7,8).update(title='Прочитай рассказ и вставь глаголы в прошедшем времени',text='Last weekend I __went__ to the zoo with my cousin. We __saw__ lions and monkeys. My cousin __took__ a lot of photos. Then we __had__ pizza in a café and __drank__ lemonade. I __was__ very happy!',bank=['went','saw','took','had','drank','was','go','see','were'])
T(6,7,9,'Прочитай предложения и заполни пропуски')
P(6,7,10).update(title='Прочитай диалог и заполни пропуски',text="Pam: Please __can__ I borrow your laptop, Dad?\nDad: No, __sorry__, you can't. I'm using it. Why do you need it?\nPam: I'm planning a project for school and I want to use the Internet.\nDad: Is it OK __if__ I look at your notes?\nPam: Yes, that's __fine|all right__. Here.\nDad: They're good.\nPam: Come on, Dad. Can I use your laptop, __please__? Just for an hour.\nDad: Oh, __all right|fine__.",bank=['can','sorry','if','fine','please','all right',"can't",'do',"don't"])
T(6,8,4,'Распредели предложения: это было в прошлом или так бывает обычно?'); X(6,8,4,'▶️ Сейчас','🔁 Обычно')
X(6,8,7,'__OK__','__OK|fine__'); X(6,8,7,'__fine__','__fine|OK__'); T(6,8,8,'Прочитай рассказ об Эмме и ответь на вопросы')
words(6,'T',5,3,['First,','I','made','my bed,','then','I','tidied','my room.']); words(6,'T',5,5,['My','dad','drank','a cup of coffee','and','went','to','work.'])
X(6,'T',6,'energetic','not tired') if 'happy and energetic' in json.dumps(P(6,'T',6)) else print('U6T6?',[o['text'] for q in P(6,'T',6)['questions'] for o in q['options'] if 'energetic' in o['text']])
X(6,'T',9,'<li>Where did you go last weekend?</li><li>What time did you get up today?</li><li>Did you tidy your room yesterday?</li><li>Did you walk the dog this week?</li>','<li>Where were you last weekend?</li><li>Say three things about yesterday (I watched…, I went…).</li><li>Were you tired yesterday evening?</li><li>Was your room tidy yesterday?</li>')
# --- юнит 7
c=P(7,1,4)['cards']; c[1]['translation']='сесть (в автобус, поезд)'; c[2]['translation']='выйти (из автобуса, поезда)'
P(7,1,7)['pairs']=[x for x in P(7,1,7)['pairs'] if x['right']!='take']
P(7,1,8)['questions'][4]['q']='Children often have got one and they ride it in the park.'
a=P(7,1,10)['items']
for i,w in((2,['a bicycle']),(4,['motorcycle','a motorcycle']),(5,['aeroplane','an aeroplane','airplane','an airplane']),(6,['cab','a cab']),(9,['metro','the metro','subway','the subway','tube','the tube']),(10,['arrives']),(13,['leaves']),(14,['takes','take a bus'])): a[i]['accept']+=w
for i,w in zip(range(10,15),['поезд прибывает','сесть (в автобус)','выйти (из поезда)','поезд отправляется','ехать на автобусе: ___ a bus']): a[i]['prompt']=w
T(7,1,10,'Посмотри на картинку и напиши слово или фразу по-английски')
P(7,2,5)['questions'][:2]=[{**P(7,2,5)['questions'][0],'q':"The bus didn't ___.",'correct':[0]},{**P(7,2,5)['questions'][1],'q':"We didn't ___ umbrellas.",'correct':[0],'options':[{'text':'have'},{'text':'had'}]}]
X(7,2,7,"__didn't eat|","__didn't eat|did not eat|"); X(7,2,7,"__didn't drink|","__didn't drink|did not drink|")
T(7,2,10,'Посмотри на картинки и допиши, чего эти люди НЕ делали. Глагол — в скобках')
P(7,2,10)['text']="Tim ate pizza at the pizzeria. He __didn't eat|did not eat__ (eat) ice cream.\nDad drank coffee in the kitchen. He __didn't drink|did not drink__ (drink) tea.\nTina wore a hat. She __didn't wear|did not wear__ (wear) a coat.\nMum and Stan went to the supermarket. They __didn't go|did not go__ (go) to the toy shop."
X(7,2,11,"Например: 1 — False. I didn't go to school last Saturday.","Например: I watched TV yesterday. — False. I didn't watch TV yesterday.")
P(7,3,3)['statements'][3]['text']='They took a passport and a book.'
j=P(7,3,5); j.update(mode='choice',title="Выбери: took или didn't take",choices=[["didn't take"],['took'],["didn't take"],['took'],["didn't take"]]); j['text']=j['text'].replace("__didn't take|didn’t take__","__didn't take__")
acc(7,3,6,1,'a suitcase'); acc(7,3,6,2,'a passport'); acc(7,3,6,4,'a guidebook','guide book')
P(7,4,5)['pairs'][1]['left']='Did you stay in a hotel?'; P(7,4,5)['pairs'][2].update(left='Did the monkeys take any photos?',right='Yes, they did.')
P(7,5,6)['bank']=['Here you are.','It is ten pounds, please.','At 10:30 a.m.','At 11:45 a.m.','On platform 3.',"You're welcome."]
P(7,5,8)['items'][3]['accept']+=['eight pounds and thirty-five pence','eight pounds and thirty five pence']; P(7,5,8)['items'][4]['accept']+=['ninety five p']
T(7,6,2,P(7,6,2)['title'].replace('Прочитай текст ещё раз.','Прочитай текст.')); P(7,6,5)['material']=P(7,6,4)['material']; T(7,6,5,'Расставь события истории в том порядке, как в тексте')
X(7,6,8,'Молодец! Осталось последнее задание. Прочитай','Прочитай')
P(7,7,3)['questions'][0]['q']='David: Hi, Penny. Did you have a nice holiday?'
P(7,7,6)['bank']=['Hi','We’re having a lovely time in','Yesterday we went','See you soon!','How are you?']
for x in P(7,7,8)['pairs']:
    if x['right']=='lorry': x.update(right='tram',left_image=M+'u7/tram.webp')
T(7,7,9,'Подбери предлог к каждому выражению')
P(7,7,12).update(title='Напиши вопросы и краткие ответы в Past Simple. Образец: A: Did you stay (you / stay) in a hotel? B: Yes, I did.',text="1) A: __Did he leave__ (he / leave) at 9 a.m.? B: Yes, he did.\n2) A: __Did your dad cook__ (your dad / cook) dinner last night? B: No, he didn't.\n3) A: Did your mum have coffee for breakfast? B: Yes, __she did|she did.__\n4) A: Did he go to school yesterday? B: Yes, __he did|he did.__\n5) A: Did they arrive at 3 p.m.? B: No, __they didn't|they did not|they didn't.|they did not.__")
X(7,7,14,'Ты справился с домашним заданием — держи звёздочку! До встречи','Ты справился с домашним заданием. До встречи')
a=P(7,'T',2)['items']; a[1]['accept']+=['motorcycle','a motorcycle']; a[2]['accept']+=['an aeroplane','airplane','an airplane']; a[4]['accept']+=['metro','the metro','subway','the subway','tube','the tube']
X(7,'T',8,'Are they going to travel by plane or by train?','Are they travelling by plane or by train?')
# --- юнит 8
for c in P(8,1,2)['cards']: c['translation']={'день рождения':'вечеринка на день рождения','пьеса':'спектакль, пьеса'}.get(c['translation'],c['translation'])
P(8,1,9)['questions'][3]['q']='Maria is dancing in the ___.'
a=P(8,1,10)['items']; pr(8,1,10,'барбекю','вечеринка на день рождения','концерт','танцевальное шоу','футбольный матч','костюмированная вечеринка','пикник','спектакль','ночёвка у друзей','конкурс талантов')
for i in a: i['accept']+=['a '+i['accept'][0]]
a[0]['accept']+=['bbq']; a[5]['accept']+=['fancy dress','costume party']; a[9]['accept']+=['talent show']
X(8,1,12,', чтобы рассказать, когда у тебя праздник и что ты собираешься делать',', чтобы рассказать, когда у тебя праздник'); T(8,1,14,'Соедини числа с их названиями (1 из 2)'); T(8,1,15,'Соедини числа с их названиями (2 из 2)')
P(8,1,17)['material']="<p><b>Megan's noticeboard</b></p><p><b>DANNY'S PARTY</b> — Saturday 11th June. Wear a funny costume!</p><p><b>STARS OF TOMORROW</b> — Thursday 2nd June. Can you sing or dance? Great prizes!</p><p><b>Romeo &amp; Juliet</b>, School Drama Club — 17th June</p><p><b>Pyjama party</b> at Hannah's house — 28th May. Bring a sleeping bag!</p><p><b>STREET DANCE!</b> River Dance Club — Friday 30th September</p><p><b>THE ACTION</b> 🎸🥁 Olympic Arena — Saturday 1st October</p>"; T(8,1,17,'Найди события на доске Меган и соедини дату с событием')
def dat(m):
    d,mo=m[1],m[2]; o=[f'the {d} of {mo}',f'{d} of {mo}',f'{mo} the {d}']
    return '__'+'|'.join(o+[x.replace('-',' ') for x in o if '-' in x])+'__'
P(8,1,19)['text']=re.sub(r'__the (\S+) of (\w+)__',dat,P(8,1,19)['text'])
P(8,1,20)['html']="<p>Напиши 3–4 предложения о том, когда дни рождения и праздники у тебя и твоих близких.</p><p><i>Например: My mum's birthday is on the second of April.</i></p><p>Не забудь прочитать свой текст учителю на уроке!</p>"
for h,n in((2,3),(2,4),(4,2),(4,3)): X(8,h,n,'Hammy','Хэмми')
q=P(8,2,6)['questions'][0]; q.update(correct=[0],options=[{'text':'are'},{'text':'is'},{'text':'am'}])
P(8,2,9).update(title='Впиши be going to в нужной форме. Если в скобках стоит not — сделай отрицание. Образец: You ___ (not) dance. → are not going to',text="1. I __am going to|'m going to__ visit my grandma on Sunday.\n2. She __is going to|'s going to__ have a birthday party.\n3. We __are going to|'re going to__ watch a film tonight.\n4. They __aren't going to|are not going to|'re not going to__ (not) play football.\n5. He __isn't going to|is not going to|'s not going to__ (not) cook dinner today.")
P(8,3,3)['questions'][3]['q']='I ___ my friends at the cinema last Friday.'; P(8,3,3)['questions'][4]['q']='Yesterday she ___ a lovely present from her best friend.'
X(8,4,8,'you play the guitar?','you play the guitar? — Yes, I can.'); X(8,4,8,'your friends listen to rap?','your friends listen to rap? — Yes, they do.'); T(8,4,8,'Впиши слово, с которого начинается вопрос: Do, Does, Did, Are, Can или Have. Каждое слово — один раз')
P(8,4,9)['html']='<p>Придумай 3 вопроса для одноклассников и задай их на уроке. Используй разные начала: <i>Do you…? Did you…? Can you…?</i></p>'
T(8,5,6,'Посмотри видео ещё раз и соедини вопросы с ответами'); X(8,5,9,'__shall we__','__shall we|should we|can we|will we__'); X(8,5,9,"|Let us meet__","|Let us meet|We can meet|We'll meet__")
X(8,5,10,'Посмотри внимательно на билеты и изучи информацию на них! Выбери один из билетов и напиши свой диалог-приглашение. Для примера ты можешь использовать диалог из предыдущих заданий!','Выбери один из билетов и напиши диалог: пригласи друга и договорись, где и когда вы встретитесь. Начни так: <i>Hi! Are you busy next …?</i>')
X(8,5,12,' Держи за это кубок победителя.','')
for n in(2,5,6): P(8,6,n)['material']=re.sub(r"<p style='text-align:center'><img [^>]*></p>",'',P(8,6,n)['material']).replace('<p>Прочитай текст внимательно — дальше будут задания по нему.</p>',''); assert '<img' not in P(8,6,n)['material']
X(8,6,3,"You can't go if you're fifteen.","You can't sleep with the sharks if you're fifteen."); P(8,6,6)['bank'][-3:]=['pyramids','London','breakfast']
T(8,6,7,'Прочитай диалог и составь вопросы Эммы из слов в скобках'); X(8,6,7,'__Was it good|was it good__?','__Was it good?|Was it good__ (it / be / good)'); X(8,6,7,'__Where do they live|where do they live__?','__Where do they live?|Where do they live__ (where / they / live)')
T(8,7,2,'Послушай запись и соедини имена ребят с их планами'); P(8,7,3)['bank'][-3:]=['aunt','friend','cousin']; X(8,7,3,"Robert's __mum__ is making a cake.","Robert's __mum__ is going to make a cake.")
opt(8,7,5,2,'At Swimming pool','At the swimming pool'); opt(8,7,5,2,'At School','At school'); opt(8,7,5,5,'salads','salad'); opt(8,7,5,5,'fruits','fruit')
P(8,7,6)['html']='<p>Напиши приглашение на свой праздник. Ответь в нём на вопросы:</p><ul><li>When is the party?</li><li>Where is it?</li><li>What are you going to do?</li><li>What are you going to eat?</li><li>What do your friends need to bring?</li></ul><p>Не забудь показать своё приглашение учителю на уроке!</p>'
X(8,'T',9,"What's the best birthday present you ever got?",'What was your best present last birthday?')
# --- итоговый тест
a=P(9,'T',2)['items']; a[0]['accept']+=['closet','a closet']; a[1]['accept']+=['veg']; a[2]['accept']+=['earphones']
opt(9,'T',3,3,'cup','carton'); P(9,'T',4)['questions'][11]['q']='Tomorrow we ___ a film at the cinema with our friends.'
# --- апострофы: сервер не приводит ’ к ' - дописываем оба написания во всех «впиши»
def ap(l):
    o=[]
    for w in l:
        for v in (w,w.replace("'",'’'),w.replace('’',"'")):
            if v not in o: o.append(v)
    return o
for l in A.values():
    for x in l:
        p=x['p']
        if x['type']=='exact_input':
            for i in p['items']: i['accept']=ap(i['accept'])
        if x['type']=='gaps' and p.get('mode')=='type': p['text']=re.sub(r'__([^_]+)__',lambda m:'__'+'|'.join(ap(m[1].split('|')))+'__',p['text'])
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'proverka.py')).read())
