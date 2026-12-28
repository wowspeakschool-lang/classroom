# Go Getter 1, этап 6 генеральной вычитки: правки по docs/vychitka/generalnaya_etap6_gg1_20261223.md
# python3 build.py <gg1.json> -> zalit.sql, posle.json рядом с gg1.json
import json,re,copy,sys,os
SRC=sys.argv[1]; D=os.path.dirname(os.path.abspath(SRC)); R=json.load(open(SRC)); T0='2026-12-23 10:41:00+00'
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; M=S+'site/media/gg1/'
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
GONE=[]
KART='Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод'
for l in A.values():
    for x in l:
        if x['type']=='flashcards' and not x['p'].get('title'): x['p']['title']=KART
# --- юнит 0
X(0,2,6,'<p>Ты уже справился с несколькими заданиями! Посмотри на картинку — в следующем задании она понадобится.</p>','')
acc(0,2,7,5,'gray'); T(0,2,9,'Прочитай слово и выбери число'); T(0,2,10,'Напиши числа словами')
T(0,3,4,'Соедини картинку и слово'); T(0,3,6,'Подпиши предметы на картинке')
X(0,3,10,'Супер, двигаемся дальше! Давай вспомним правило про артикли <b>a</b> и <b>an</b>. Внимательно посмотри на зелёную рамочку, а затем выполни упражнение — ты сможешь!','Вспомни правило: когда ставим <b>a</b>, а когда <b>an</b>.')
X(0,3,12,'А теперь соберём всё вместе — внимательно посмотри на зелёную рамочку, а затем выполни упражнение. Ты сможешь!','Когда говорим <b>It’s</b>, а когда <b>They’re</b>: посмотри на рамку.')
for c in P(0,3,15)['pairs']:
    if c['left']=='Listen to': c['right']='the music.'
    if c['left']=='Read': c['left']='Read the text on'; c['right']='page five.'
acc(0,'T',2,3,'school bag','schoolbag','backpack')
P(0,'T',3)['questions'][2]['q']='3. I have two ___.'; words(0,'T',4,3,['They','are','my','books.'])
X(0,'T',7,'Внимательно посмотри на картинку. Нажми на микрофон и ответь на вопросы.','Нажми на микрофон и ответь на вопросы: 1–2 — о себе, 3–6 — по картинке.')
# --- юнит 1
X(1,1,11,'__father__','__father|dad__'); P(1,2,6)['bank']=['am','are','is','are','am','is']
P(1,2,7)['bank']=[w for w in P(1,2,7)['bank'] if w not in('Its','Our','Their')]; P(1,3,8)['bank']=[w for w in P(1,3,8)['bank'] if w not in('its','our','their')]
for c in P(1,3,6)['pairs']: assert c.pop('left_image') and c['left']
X(1,4,2,'Слева — что говорит первый, справа — что отвечает второй.','Сначала — что говорит первый, ниже — что отвечает второй.')
X(1,4,2,'Nice to meet you too!','@1'); X(1,4,2,'Nice to meet you!','Nice to meet you too!'); X(1,4,2,'@1','Nice to meet you!')
X(1,4,2,'Мне тоже!','@1'); X(1,4,2,'Приятно познакомиться!','Мне тоже приятно познакомиться!'); X(1,4,2,'@1','Приятно познакомиться!')
T(1,4,4,'Джилл (светлые волосы) приводит подругу Эми и видит маму. Что говорит Джилл? Подпиши облачка')
T(1,4,5,'Продолжение: Джилл знакомит Эми с мамой (маму зовут Mrs Wilson). Облачко 3 — говорит мама, облачко 4 — Эми. Подпиши')
P(1,4,6)['items'][3]['text']='Nice to meet you too, Jen!'; T(1,5,7,'Посмотри на картинку и впиши только пропущенное слово')
P(1,7,2)['pairs']=[c for c in P(1,7,2)['pairs'] if c['left']!='mum']; opt(1,7,6,1,'her','he'); opt(1,7,6,3,'his','me')
P(1,7,7)['bank']=['this','is','Hi','Nice','meet','too','am','are']
acc(1,'T',2,1,'mom'); opt(1,'T',6,3,'a father','a student')
T(1,'T',7,'LISTENING. Послушай рассказ Эммы и отметь: верно или неверно'); P(1,'T',7).pop('material')
# --- юнит 2
opt(2,1,7,3,'shoes','gloves'); X(2,1,8,'__jumper__','__jumper|sweater|top|T-shirt|Tshirt__'); X(2,1,8,'__boots__','__boots|shoes__')
for i,w in enumerate(['jacket','shirt','jumper','tracksuit',None,'scarf',None,None,'top'],1):
    if w: acc(2,1,9,i,'a '+w)
acc(2,1,9,3,'sweater','a sweater'); acc(2,1,9,8,'shoes','sneakers')
X(2,1,10,'The trainers ___ white.','The trainers ___ blue.'); T(2,1,10,"It's или They're? is или are? Выбери правильный вариант")
P(2,1,11)['html']='<p>Нажми на микрофон и расскажи о своей одежде: какая она?</p><p><i>Пример: My T-shirt is blue. My jeans are black.</i></p>'
P(2,2,7).update(text="This jacket is __too__ big for me.\nMy scarf isn't short. It's very __long__.\nThese trainers aren't new. They're __old__.\nMy new cap isn't boring. It's __cool__!\nThis T-shirt isn't big. It's very __small__.\nThat grey cap isn't cool. It's __boring__.",bank=['too','long','old','cool','small','boring'])
X(2,2,11,'___ T-shirts are blue.','___ T-shirts are far away.'); T(2,2,11,'Посмотри на картинку и выбери: this, that, these или those')
X(2,3,5,'это Даг и Кит.','это Даг (he) и Кит (she).'); T(2,3,6,'Составь вопросы из слов')
X(2,4,2,'Какой твой любимый жанр / спорт / фильм?','Какая твоя любимая музыка? Какой твой любимый вид спорта? Какой твой любимый фильм?'); T(2,4,4,'Соедини вопросы с ответами')
X(2,4,6,"I'm from Spain.","I'm fine, thanks."); T(2,4,8,'Прочитай статью про Эмму. Допиши вопросы, которые ей задавали, — по порядку: спорт, книга, певица')
acc(2,5,5,2,'a laptop','laptop'); acc(2,5,5,3,'phone','a phone'); acc(2,5,5,4,'bike','a bike'); acc(2,5,5,5,'game console','a game console')
X(2,5,6,"Fiona is Jamie's cat.","There's a pocket for a small pet in the super backpack.")
x=B(2,6,4); x['type']='gaps'; x['p']={'mode':'choice','text':"1. Luke's __skateboard__ is new.\n2. Rosa's favourite colour is __red__.\n3. Luke's trainers are __blue__.\n4. Rosa's favourite thing is her __mobile phone__.",'audio':x['p']['audio'],'title':'Послушай ещё раз и выбери пропущенное слово','choices':[['mountain bike','games console'],['blue','green'],['red','black'],['games console','skateboard']]}
acc(2,7,8,4,'sweater'); P(2,7,8)['items'][3]['prompt']='свитер, 6 букв'
T(2,'T',3,'Прочитай диалог и посмотри на картинку: вещь далеко или близко? Выбери пропущенное слово')
q=P(2,'T',4)['questions']; q[0]['q']='A: Are these your ___? B: Yes, they are.'; q[2]['q']="A: ___ isn't my tracksuit. B: Is it your brother's?"; q[4]['q']="A: ___ is Alex's favourite cap. B: No, it's not! It's my cap!"
T(2,'T',6,'READING. Прочитай текст и распредели вещи: что в рюкзаке, а чего там нет')
X(2,'T',9,'This is a pen.','This is a ticket.',2); P(2,'T',9)['sample']=S+'uploads/1794496519516_tts_1794496519516.mp3'
# --- юнит 3
T(3,1,13,'Соедини предмет с местом в доме, где он обычно находится'); X(3,1,15,'The family has dinner in the kitchen.','The mother is in the kitchen.'); X(3,1,15,'The dog is in the living room.','The dog is in the bathroom.')
T(3,1,16,'Прочитай рассказ и вставь пропущенные слова'); T(3,1,17,'Посмотри на картинку и напиши слово')
for i,w in zip(P(3,1,17)['items'],['пол','дверь','стена','ванна','кровать','стул','стол','диван']): i['prompt']=w
X(3,2,11,'There is a skateboard under the bed.','There is a sofa next to the door.')
P(3,2,12).update(title='Моя комната ✍️',html='<p>Напиши о своей комнате (4–5 предложений).</p><p><i>Пример: There is a bed …</i></p>')
T(3,3,4,'Посмотри на картинку и выбери правильный ответ'); X(3,3,5,'There ___ three cushions on the bed.','There ___ five cushions on the pink bed.')
X(3,3,6,'There is a desk in the room.','There is a guitar in the room.'); words(3,3,7,7,['This','is','my bedroom.']); words(3,3,7,8,['Is','there','a garden','behind','the house?'])
T(3,3,11,'Сравни картинки: задай вопросы и напиши ответы ✍️'); X(3,3,11,"Is there a dog in picture 2? — No, there isn't.","Is there a fridge in picture 1? — No, there isn't.")
T(3,4,3,'Прочитай реплику и выбери подходящий ответ')
P(3,4,5)['items']=[{'text':t} for t in ['A: Hello! Please, come in!','B: Thank you! Where is the bathroom? I need to wash my hands.',"A: It's upstairs. Let me show you.",'B: Thanks! My hands are clean now.','A: Great! Now come to the living room. Would you like some tea?','B: Yes, please!']]
T(3,4,5,'Друг пришёл к тебе в гости. Расставь реплики диалога по порядку')
T(3,4,9,'Диалог: в гостях у друга 🎤'); X(3,4,9,'<p>Узнай у преподавателя значение слова challenge! Получишь звёздочку, если справишься.</p>','')
m=P(3,5,7); i=m['material'].index('<p><i>Most people'); m['material']=m['material'][:i]+"<p><i>My name is Emily. Most people live in a flat or a house, but my family is different: we live in a plane! It is near a forest in the USA. Everything is green and clean here. My father is an engineer and he loves planes. We live far from the city. There is everything we need inside. There are a lot of windows. There is a living room, a kitchen and a bathroom. There are two bedrooms: one for my parents and one for me. My bedroom is at the back of the plane. It is small, but very comfortable. My friends love our home, and I love living in a plane too!</i></p>"
m['title']='Прочитай рассказ Эмили и выбери: верно или неверно'; X(3,5,7,'The plane is located in Australia.','The plane is in Australia.'); X(3,5,7,"The girl's father is a mechanic.","The girl's father is a doctor.")
P(3,6,3)['choices'][3]=['TV','fridge']; P(3,6,5)['items'][1]['text']='There are two cushions on it.'
P(3,6,8).update(html='<p>Напиши о комнате своей мечты (5–6 предложений). Текст в материале — образец.</p>',material="<p><i>In my dream bedroom there's a big bed. It's blue. Next to the bed there's a table with a lamp. On the floor there's a big carpet. It's red, yellow and orange. There aren't any plants in the room but there are lots of posters and photos of my friends. There isn't a TV but there's a computer.</i></p>")
T(3,7,5,'Впиши there is / there are в нужной форме: (+) утверждение, (−) отрицание, (?) вопрос'); X(3,7,6,"There's __a__ big garden.","There's __a__ small garden.")
P(3,7,9).update(title='Комната моей мечты ✍️',html='<p>Напиши о комнате своей мечты (4–5 предложений).</p>')
P(3,'T',8)['html']=re.sub(r'<ol>.*</ol>','<ol><li>Where is the lamp?</li><li>Where is the teddy bear?</li><li>Where is the plant?</li><li>Where is the carpet?</li><li>Where is the yellow cushion?</li><li>How many windows are there in the room?</li></ol>',P(3,'T',8)['html'])
# --- юнит 4
rm(4,1,6); T(4,1,8,'Посмотри на картинку и напиши, как называется каждая часть лица')
H=lambda w:{'image':M+f'u4/hair_{w}.webp'}
q=P(4,1,9)['questions']; q[2]['options'][3]=H('blond'); q[3]['options']=[H(w) for w in('red','blond','fair','dark')]
T(4,1,13,'Послушай и впиши оба слова целиком, например: long hair')
for i in P(4,1,13)['items']: w=i['accept'][0].split()[0]; i['accept']+=[w,w[0].upper()+w[1:]]
P(4,2,12).update(title="Вставь have got / has got / hasn't got",text="1. Mary __has got__ a car and she drives it to work, but she __hasn't got__ a motorbike.\n2. John and Mary __have got__ blue eyes and dark hair. They are twins.\n3. Samantha __hasn't got__ a cat, but she __has got__ a dog. She is a dog lover.\n4. My sisters __have got__ dark hair.\n5. My mother __has got__ long hair.\n6. Alex __hasn't got__ a big face. His face is small.\n7. Trevor __hasn't got__ a mobile phone. He sends emails.")
P(4,2,12)['bank']=[w for w in P(4,2,12)['bank'] if w not in('have','has')]
T(4,3,2,'Вспомни части тела и подпиши их на картинке'); T(4,3,6,'Соедини вопросы и ответы'); rm(4,3,3)
X(4,3,4,'В кратком ответе всегда полная форма: Yes, she HAS. / No, they HAVEN&#39;T.' if 'HAVEN&#39;T' in P(4,3,4)['html'] else "В кратком ответе всегда полная форма: Yes, she HAS. / No, they HAVEN'T.","В ответе с Yes глагол не сокращаем: Yes, she has (не she's). В ответе с No — haven't / hasn't.")
h=P(4,3,4)['html']; m=re.search(r'<span[^>]*>it → its',h); st=m[0][:-len('it → its')]; P(4,3,4)['html']=h[:m.start()]+''.join(st+t+'</span>' for t in('I → my (мой)','he → his (его)','she → her (её)'))+h[m.start():]
X(4,3,8,'Have they got green skin? — Yes, they have.',"Have they got red hair? — No, they haven't.")
X(4,3,11,'Мы тобой гордимся! Давай выполним ещё одно задание. Нажми','Нажми'); X(4,3,11,'Which one?','What is it?')
P(4,4,7)['items']=[{'text':t} for t in('Oh no! Are you OK?',"Yes, I'm OK.",'Are you sure?',"Yes, I'm sure. Thanks!")]
opt(4,4,8,1,"I'm fine.",'Sorry, my mistake.'); opt(4,4,8,4,"I'm OK.",'Are you OK?'); opt(4,4,8,4,"I'm fine.",'Sorry, my mistake.')
X(4,4,10,"Oh no! I'm sorry, Mum.","You open your sister's parcel. — Sorry, my mistake!"); T(4,5,5,'Вставь пропущенные слова'); X(4,5,5,'1. Max is very','1. Leo is very')
X(4,5,8,"I've got a bike and a __","Tim has got a bike and a __"); X(4,5,8,'3. My best __',"3. Tim's best __"); X(4,5,8,'4. Our favourite place is his __',"4. Tim and Max's favourite place is Max's __")
P(4,6,5)['choices'][3]=['has got',"hasn't got"]; X(4,6,5,'a big mouth and small eyes','a big mouth and big eyes'); X(4,6,5,"Masha __hasn't got__ short hair","Elsa __hasn't got__ short hair")
X(4,6,9,"My favourite character is Masha. She's got long brown hair.","My favourite character is Elsa. She's got long blond hair.")
T(4,7,2,'Соедини картинку и слово')
P(4,7,3).update(mode='drag',title='Посмотри на картинку и вставь слова',bank=['ears','eyes','mouth','teeth','nose','curly','feet','straight'],text="Look at Bonzo's face! He's got big __ears__, big blue __eyes__, a big red __mouth__ and very white __teeth__. His __nose__ is red and he's got orange __curly__ hair.")
X(4,7,4,"__You're nice__","__You're nice|You're friendly__"); X(4,7,4,"__You're friendly__","__You're friendly|You're nice__")
T(4,7,7,'Вставь пропущенные слова в диалоги'); P(4,7,8).pop('image'); T(4,7,8,'Вставь притяжательные слова: my, your, his, her, its, our, their')
X(4,'T',4,'Has your sister got long hair?','Has your sister got short hair?'); X(4,'T',5,'This is Jane and this is ___ cat.','Jane has got a cat. This is ___ cat.'); words(4,'T',6,4,['Juan','has','got','brown','eyes.'])
P(4,'T',7)['text']="This is my friend Tom. He's ten years old. Tom has got short, __dark__ hair. He has got big brown __eyes__. He's tall and very __sporty__ — he plays football every day. He's very __friendly__ — he's got a lot of friends. Tom has got a sister. Her name is Lucy. She has got long, __straight__ hair. It's not curly. Lucy is very __clever__ — she likes maths and she can read very well. Tom and Lucy have got a dog. Its name is Rex. Rex has got small ears, a small __nose__ and four white feet. He always makes us laugh. He's a very __funny__ dog!"
P(4,'T',7)['bank']=['dark','eyes','sporty','friendly','straight','clever','nose','funny']
X(4,'T',9,'My favourite monster has got three eyes. He has got twenty teeth, two legs and two arms.',"My favourite monster has got six eyes. It hasn't got a nose.")
# --- юнит 5
T(5,1,8,'Посмотри на картинку и напиши слово целиком'); it=P(5,1,11)['items']; P(5,1,10)['items']+=[dict(next(i for i in it if i['accept'][0]==w),prompt=r) for w,r in(('dive','нырять'),('fix','чинить'))]; rm(5,1,11)
X(5,2,2,'Subject + ','Кто + ',2); X(5,2,2,' + infinitive',' + глагол',2); X(5,2,4,'Sarah can sing.','Sarah can swim.')
X(5,2,6,'like a monkey','like a kangaroo'); X(5,2,6,'(stomp — громко топать)','(громко топать)'); T(5,2,6,'Вспомни, что умеют животные. Вставь пропущенные глаголы')
j=P(5,3,2); j['html']=j['html'].replace('CAN + subject + infinitive ?','CAN + кто + глагол ?').replace('What CAN + subject + do ?','What + CAN + кто + do ?').replace('Вопрос со What','Вопрос с What'); assert 'subject' not in j['html']
T(5,3,3,'Соедини вопрос и ответ'); P(5,3,6)['items'][0]['accept']+=['Can I draw?','Can I draw']
P(5,4,8)['bank']=['that','good','idea','sure','those','they']; P(5,5,3)['bank']=['hear','hands','friends','ears','books']; acc(5,6,2,1,'teddy','a teddy bear')
T(5,6,4,'Послушай ещё раз. Каким станет медвежонок после починки?'); P(5,6,4)['questions'][0]['q']='What is the teddy bear like now?'
X(5,6,7,"I __can__ play the piano very well, but I __can't__ sing!","I love the piano and I __can__ play it very well, but I __can't__ sing!"); X(5,'T',4,'A: What ___ you and your brother do? B: The guitar!','A: What ___ you and your brother play? B: The guitar!')
# --- юнит 6
P(6,1,7).pop('image'); P(6,7,3).pop('image'); T(6,1,4,'Соедини начало и продолжение фраз'); T(6,1,8,'Посмотри на картинку и напиши фразу целиком'); T(6,1,9,'Посмотри на картинку и напиши фразу целиком')
X(6,2,2,'Мы идём в школу пешком.','Мы ходим в школу пешком.'); X(6,2,3,'What movies does Hammy like watching before sleeping?','What does Hammy do in bed?')
X(6,2,3,'Посмотри видео и проверь, угадал ли ты. Повторяй вопросы и ответы за героями, чтобы хорошенько запомнить правила.','Посмотри видео и проверь себя. Повторяй предложения за героями, чтобы запомнить правило.')
X(6,3,2,'Она обычно едет на автобусе.','Она обычно ездит в школу на автобусе.'); X(6,3,3,'Повторяй вопросы и ответы за героями, чтобы хорошенько запомнить правила.','Повторяй предложения за героями, чтобы запомнить правило.')
P(6,3,6)['items']+=P(6,3,7)['items']; rm(6,3,7); P(6,3,8).pop('image'); T(6,3,8,'Посмотри на кружочки: сколько закрашено, так часто это бывает. Перетащи нужное слово'); T(6,3,9,'Расставь дни недели по порядку, начиная с Monday'); T(6,5,6,'Расставь месяцы по порядку, начиная с January')
T(6,5,2,'Прочитай текст про Майка и Дашу: верно или неверно?'); X(6,5,2,'She has lessons after lunch.','She has Maths after lunch.'); O='Прочитай небольшой текст о том, как Джен обычно проводит выходные. Подумай, похоже ли ваше времяпрепровождение?'
X(6,6,4,O,'Прочитай, как Джен обычно проводит выходные. Похожи ли они на твои?'); X(6,6,9,'<p><b>'+O+'</b></p>',''); T(6,6,5,'Прочитай рассказ Джен: верно или неверно?'); X(6,6,7,'__After__ school I do my homework.','__After__ school I go home and do my homework.')
P(6,6,9)['html']='<p>Напиши небольшой рассказ о своих выходных по примеру рассказа Джен. Используй <b>after</b> (после) и <b>before</b> (до): рассказ и правило — в материале задания.</p>'
q=P(6,7,7)['questions']; q[1]['q']='___ dinner I brush my teeth and go to bed.'; q[3]['q']='Dinner is ready! We can play computer games ___ dinner.'
X(6,7,10,"It's ten __to__ five.","It's ten __to__ five (4:50)."); X(6,7,10,"__o'clock|oclock__","__o'clock|oclock|o clock__")
q=P(6,'T',4)['questions'][1]; q['image']=M+'u6/clock_0730.svg'; opt(6,'T',4,2,'eight past half','seven past half'); opt(6,'T',4,2,'half past eight','half past seven')
X(6,'T',5,"He ___ up really early at 6 o'clock.",'He ___ up really early.'); P(6,'T',6)['questions'][0]['image']=M+'u6/obj_family_dinner.webp'
X(6,'T',11,'Посмотри на картинку и опиши, что делает Эрик и его семья.','Посмотри на картинки и расскажи, что Эрик делает каждый день.'); X(6,'T',11,"Dad cooks breakfast at 7 o'clock.",'Eric watches TV in the evening.')
# --- юнит 7
X(7,1,1,' А в конце тебя ждут ещё задания.',''); T(7,1,7,'Соедини животных с их умениями'); X(7,1,7,"It can jump, but it can't swim.",'It can jump and it lives in Australia.'); X(7,1,7,'It can jump and swim.',"It's small and green. It can jump and swim."); rm(7,1,8)
X(7,3,3,'Ребята рассказывают, как они обычно проводят выходные. Попробуй','Хэмми проверяет, хорошо ли Макс и Анна знают друг друга. Попробуй')
q=P(7,4,3)['questions']; q[1]['q']='A: ___ you like a guide? B: Yes, please.'; q[2]['q']='A: Would you like a guide? B: No, ___.'
q=P(7,5,3)['questions']; tx=lambda *w:[{'text':t} for t in w]
q[0].update(options=tx('cute','dangerous','ugly','strong'),correct=[0]); q[1].update(options=tx('cute','dangerous','slow','small'),correct=[1]); q[4].update(options=tx('strong','small','cute','slow'),correct=[0])
P(7,5,5)['questions'][3].update(image=M+'u7/adj_cute.webp',correct=[0]); opt(7,5,6,1,'cute face','a cute face'); opt(7,5,6,1,'long body','a long body')
for n in(7,8): X(7,5,n,'hundreds of kilometres away','hundreds of metres away')
P(7,6,3).update(audio=S+'gg1/gg1_u7_hw6_b2.mp3',title='Послушай разговор Эммы и Теда ещё раз и выбери правильный вариант'); P(7,6,3)['questions'][0]['correct']=[0]
P(7,7,4).update(text="1. A tiger can run very well. It's very __fast__.\n2. A tortoise is very __slow__.\n3. This man can carry a big table. He's very __strong__.\n4. Don't swim here! Crocodiles eat people. They're very __dangerous__.\n5. Look at this rabbit! It's so __cute__.",bank=['fast','slow','strong','dangerous','cute','ugly','tall'])
P(7,7,7)['bank']=[{'Did':'does','Didn\'t':"Don't"}.get(w,w) for w in P(7,7,7)['bank']]; P(7,7,9)['questions'][3].pop('image'); X(7,7,11,"Yes, I do. My cat eats fish. No, they don't.",'Do your friends like animals? — Yes, they do.')
q=P(7,'T',6)['questions']; P(7,'T',6)['questions']=[q[i-1] for i in(1,3,4,2,5,7,8,6)]; T(7,'T',6,'Прочитай реплики и выбери пропущенное слово'); X(7,'T',10,'Do you listen to music? What sport do you like?','Do you listen to music?')
# --- юнит 8
X(8,1,2,'виндсерфинг','виндсёрфинг'); X(8,1,3,'С каким глаголом — по нему и узнаём вид спорта','С каким глаголом говорим'); T(8,1,6,'Соедини картинку и слово')
P(8,2,3)['html']='<p>Макс, Анна и Хэмми рассказывают, что они любят и чего терпеть не могут. Посмотри видео и повторяй фразы за героями.</p>'; T(8,2,4,'I hate getting wet!'); T(8,2,10,'Посмотри на правило и заполни пропуски в предложениях'); X(8,2,10,'5. Tom is my baby brother.','5. Ben is my baby brother.')
X(8,3,2,'📖 вопросительные слова','📖 Вопросительные слова'); X(8,3,3,'о её лучшей подруге','о её новой подруге'); X(8,3,12,"What's your favourite sport? Where do you live? How many brothers and sisters have you got?",'Where do you live? — I live in Moscow.')
X(8,4,2,'💬 погода (Weather)','💬 Погода (Weather)'); P(8,4,5)['pairs'][1].update(right='sunny',right_image=M+'u8/weather_sunny.webp'); P(8,4,6)['pairs']=P(8,4,6)['pairs'][:4]
for i,w in zip(P(8,4,7)['items'],['Leo','Mandy']*3): i['text']=w+': '+i['text']
T(8,4,9,'Вспомни времена года и подпиши каждое дерево')
X(8,5,3,'__reading__ and __cooking__','__reading|cooking__ and __cooking|reading__'); X(8,5,3,'__cakes__ and __chocolate__','__cakes|chocolate__ and __chocolate|cakes__'); X(8,5,3,'__loves__','__loves|likes__')
T(8,6,2,'Соедини картинку и слово'); T(8,6,7,'В квадратных скобках — ошибки. Впиши в окошко правильное слово или поменяй порядок слов. Первое исправление уже сделано: Andy [like] likes pizza')
x=P(8,6,8); x['html']='<p>Напиши рассказ о Мэй по таблице. Раздели его на три абзаца: еда, спорт, сон. Образец — рассказ о Кейт — в материале задания.</p>'+x['html'][x['html'].index('<p><img'):]; x['material']="<p><b>Kate</b></p><p><i>Kate loves apples, but she doesn't like chips. She usually drinks juice.</i></p><p><i>She always cycles to school. She likes playing tennis.</i></p><p><i>She goes to bed at nine o'clock. She gets up at seven.</i></p>"
P(8,7,3)['items'][2]['prompt']='катание на лыжах'; P(8,7,3)['items'][4]['prompt']='велосипедный спорт'
T(8,7,5,'Перетащи слово про погоду в пропуск'); X(8,7,5,"That's a pity — no tennis today.",'Take an umbrella!'); X(8,7,5,"It's very __hot__. Let's","It's very __hot__, 35 °C! Let's"); P(8,7,5)['bank']=['sunny','rainy','snowy','windy','hot']
T(8,7,7,'Напиши предложения полностью: добавь do / does, где нужно, и окончание -ing. Образец: Jack / hate / play / tennis → Jack hates playing tennis')
T(8,7,9,'Вставь вопросительные слова и местоимения. Правило — в табличках'); P(8,7,11).update(mode='drag',title='Перетащи слова в предложения о здоровом образе жизни',bank=['water','vegetables','bed','teeth','exercise','friends','sleep'])
q=P(8,'T',5)['questions']; P(8,'T',5)['questions']=[q[i-1] for i in(1,3,2,4,5,8,6,9,7)]; T(8,'T',5,'Прочитай реплики и выбери пропущенные слова'); T(8,'T',7,'READING. Прочитай рассказ Лео и выбери: верно или неверно')
P(8,'T',8)['text']="1. On Saturday morning, it's __sunny|warm__ and __warm|sunny__.\n2. On Saturday afternoon, it's __rainy__.\n3. On __Sunday__, it's very hot all day.\n4. On __Monday__, it's cloudy – there are no blue __skies__.\n5. On Tuesday, it's very __windy__."
P(8,'T',8)['bank']=['sunny','warm','rainy','Sunday','Monday','skies','windy']; X(8,'T',9,"Mary likes swimming, but she doesn't like climbing.","Kate likes dancing, but she doesn't like singing.")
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
