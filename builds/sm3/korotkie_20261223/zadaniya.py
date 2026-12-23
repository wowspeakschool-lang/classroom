"""Добавки к 11 коротким домашкам SM3 (решение Анны 23.12.2026). Число в списке - прежний блок урока."""
M='https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/sm3/'
def quiz(title,qs,**k): return ('quiz',dict(title=title,questions=[dict(q=q,type='single',correct=[c],options=[dict(text=o) for o in ops]) for q,c,ops in qs],**k))
def tf(title,st,**k): return ('truefalse',dict(title=title,statements=[dict(text=t,correct=c) for t,c in st],**k))
def order(title,items): return ('order',dict(title=title,items=[dict(words=w.split('|'),sentence=w.replace('|',' ')) for w in items]))
def match(title,pairs,**k): return ('match',dict(title=title,pairs=pairs,**k))
def tekst(p): return [dict(left=a,right=b) for a,b in p]
def drag(title,text,extra,**k):
    import re
    return ('gaps',dict(mode='drag',title=title,text=text,bank=re.findall(r'__([^_]+)__',text)+extra,**k))
def choice(title,text,ch,**k): return ('gaps',dict(mode='choice',title=title,text=text,choices=ch,**k))
def type_(title,text): return ('gaps',dict(mode='type',title=title,text=text))
def sort(title,groups): return ('sort',dict(title=title,groups=[dict(name=n,items=[dict(text=t) for t in it]) for n,it in groups]))
def seq(title,it,**k): return ('sequence',dict(title=title,items=[dict(text=t) for t in it],**k))
def speak(title,vopr,primer,**k):
    h='<p>Нажми на микрофон и ответь на вопросы полными предложениями.</p><ul>'+''.join(f'<li>{v}</li>' for v in vopr)+f'</ul><p><i>Например: {primer}</i></p>'
    return ('speaking',dict(title=title+' 🎤',html=h,needs_review=True,**k))
def istoriya(*f): return '\n'.join(f'<p><img src="{M}{x}.webp" alt="" style="max-width:100%"></p>' for x in f)
PIR=istoriya('u4/story_pirate_ship_1','u4/story_pirate_ship_2')
SHELL=istoriya('u5/story_giant_shell_1','u5/story_giant_shell_2')
DOL=istoriya('u5/story_dolphins_1','u5/story_dolphins_2')
LIB=istoriya('u8/story_library_1','u8/story_library_2')
TOWN=M+'u4/scene_town_prepositions.webp'
AUDIO='<<cards>>'  # пары на слух собирает build.py из карточек урока
def naslux(*w): return ('match',dict(title='Послушай слово и соедини его с картинкой',pairs=[AUDIO,*w]))

UROKI={
'45b29ad3':[1,
 quiz('Выбери правильную форму',[('She likes ___ stories.',0,['reading','reads','read']),("I'm good at ___.",1,['draw','drawing','draws']),("We don't like ___ football.",2,['play','plays','playing']),('He ___ singing.',1,['love','loves','loving']),('They ___ like dancing.',0,["don't","doesn't","isn't"])]),
 sort('Как меняется глагол, когда добавляем -ing? Разложи по группам',[('просто + ing',['read','sing','learn']),('убираем e',['write','dance','ride']),('удваиваем последнюю букву',['swim','run','sit'])]),
 3,2,
 type_('Поставь глагол из скобок в форму с -ing',"1. Tom likes __playing__ (play) football.\n2. I love __writing__ (write) stories.\n3. We don't like __running__ (run) at school.\n4. Anna is good at __swimming__ (swim).\n5. My friends love __dancing__ (dance)."),
 speak('Расскажи о себе',['What do you love doing at school?','What are you good at?',"What don't you like doing?"],'My friend loves singing. He is good at it.'),4],
'96099f75':[1,2,3,
 quiz('Выбери have to или has to',[('I ___ wash my hands before lunch.',0,['have to','has to','having to']),('My sister ___ do her homework.',1,['have to','has to','has']),('We ___ wear a uniform.',0,['have to','has to','has']),("Tom ___ get up at seven o'clock.",1,['have to','has to','have']),('My parents ___ go to work every day.',0,['have to','has to','has'])]),
 sort('Где нужно это делать? Разложи по группам',[('At school I have to …',['listen to the teacher','wear a uniform','be on time for lessons']),('At home I have to …',['tidy up my room','feed my cat','help my parents'])]),
 order('Составь предложения',['You|have to|wash|the plates.','Lucy|has to|do|her homework.','We|have to|be quiet|in|the library.']),
 4,speak('Расскажи о правилах',['What do you have to do at school every day?','What do you have to do before lunch?','What do you have to do at home?'],'My brother has to walk the dog.'),5],
'e7cc7054':[1,2,naslux('bank','tower','library','market square','supermarket','bus station','car park','funfair'),3,
 match('Прочитай, что можно делать в этом месте, и выбери место',tekst([('You can buy food here.','supermarket'),('You can read books here.','library'),('You can leave your car here.','car park'),('You can get on a bus here.','bus station'),('You can play tennis here.','sports centre'),('You can get money here.','bank')])),
 drag('Перетащи слова в предложения',"1. Let's go to the __funfair__! I love the Pirate Ship.\n2. We're lost! Let's look at the __map__.\n3. I can see all the town from the top of the __tower__.\n4. You can buy apples and flowers in the __market square__.\n5. Don't go straight. Turn __left__ at the bank.",['car park','bus station']),
 4,speak('Что есть в твоём городе?',['What places are there in your town?','Where do you like going?','What do you do there?'],'There are two parks in my town. I like going to the cinema.'),5],
'a0115c7e':[1,2,
 tf('Посмотри на план города. Верно или неверно?',[('The café is next to the sports centre.',True),('The boat is above the bridge.',False),('The bus station is opposite the sports centre.',True),('The castle is in front of the cinema.',False),('The school is next to the library.',True),('The bus station is between the school and the library.',False)],material=f'<p><img src="{TOWN}" alt="" style="max-width:100%"></p>'),
 choice('Посмотри на план города и выбери предлог','1. The yellow bus is __in front of__ the bus station.\n2. The sports centre is __between__ the cinema and the café.\n3. The castle is __behind__ the sports centre.\n4. The bridge is __above__ the boat.\n5. The library is __opposite__ the cinema.',[['above','behind'],['opposite','above'],['in front of','below'],['below','behind'],['above','between']],image=TOWN),
 order('Составь предложения',["There's|a café|opposite|the bank.",'The library|is|between|the school|and|the bank.',"I'm|looking for|the market square."]),
 3,speak('Опиши план города',['What is next to the library?','What is behind the cinema?','What is opposite the park?'],'The bank is opposite the museum.',image=TOWN),4],
'a3bf063f':[1,2,
 tf('Верно или неверно?',[('The tower is near the school.',True),('Buster is with Lucy and Ben.',True),('Zelda knows where the children are going.',True),("Lucy doesn't go on the Pirate Ship.",False),('Ben and Lucy see the letter S.',False),('Horax and Zelda are in the right place.',False)],material=PIR),
 quiz('Кто это сказал?',[("“Wow! There's a funfair!”",0,['Ben','Lucy','Zelda']),('“No time to play!”',1,['Ben','Lucy','Zelda']),("“They're going to the tower.”",2,['Ben','Lucy','Zelda']),("“It's an R. Great!”",1,['Ben','Lucy','Zelda']),("“We're in the wrong place!”",2,['Ben','Lucy','Zelda'])],material=PIR),
 quiz('Ответь на вопросы по истории',[('Why does Lucy go to the funfair?',0,['To get the next letter.','To eat ice cream.','To meet Zelda.']),('Where is the letter R?',2,['On the Pirate Ship.','In the school.','On the tower.']),('How does Lucy feel on the Pirate Ship?',1,['tired','scared','angry']),('Where are Horax and Zelda at the end?',0,['In the tower.','At the funfair.','On the Pirate Ship.'])],material=PIR),
 4,3,speak('Представь, что ты Бен. Расскажи историю от его лица',['Where are you going?','What do you want to do?','What can you see from the Pirate Ship?'],"I'm in the town with Lucy and Buster.",material=PIR),5],
'9dc10e36':[1,2,naslux('seal','dolphin','anchor','turtle','shell','octopus','seahorse','starfish'),3,
 match('Прочитай описание и выбери животное',tekst([('It has got eight arms.','octopus'),('It is very old and slow. It has got a shell.','turtle'),('It is on the ice or in the water. It eats fish.','seal'),('It is very clever and it can jump out of the water.','dolphin'),('It looks like a small horse.','seahorse'),("Don't touch it! It can hurt you.",'jellyfish')])),
 drag('Перетащи слова в предложения','1. A ship has got a big __anchor__.\n2. I like to __dive__ and look at the fish under the water.\n3. The turtle has got a hard __shell__.\n4. The __seal__ is on the ice. It wants to eat fish.\n5. Look! The __dolphins__ are jumping out of the water.',['octopus','starfish']),
 4,speak('Опиши морское животное',['What colour is it?','Is it big or small?','What can it do?'],'It is orange and small. It has got five arms. It is a starfish.'),5],
'e23ad13f':[1,
 quiz('Выбери правильный короткий ответ',[('Was Lucy at home yesterday?',0,['Yes, she was.','Yes, she were.','Yes, was she.']),('Were the boys in the park?',1,["No, they wasn't.","No, they weren't.","No, weren't they."]),('Was the film interesting?',2,['Yes, he was.','Yes, it were.','Yes, it was.']),('Were you tired last night?',0,["No, I wasn't.","No, I weren't.","No, you weren't."]),('Were there dolphins in the sea?',1,['Yes, there was.','Yes, there were.','Yes, they were.'])]),
 3,order('Составь вопросы',['Where|were|you|last weekend?','Was|the shop|open|yesterday?','Were|there|turtles|on|the beach?','Was|your friend|at|the cinema?']),
 choice('Прочитай разговор и выбери правильное слово',"Kate: Where __were__ you yesterday, Tom?\nTom: I __was__ at the beach with my family.\nKate: __Was__ it hot?\nTom: Yes, it __was__. We were in the sea all day.\nKate: Were there many people?\nTom: No, there __weren't__.\nKate: Was your sister there?\nTom: No, she __wasn't__. She was at school.",[['was',"wasn't"],['were',"weren't"],['Were','Are'],['were','is'],["wasn't",'was'],["weren't",'was']]),
 2,speak('Ответь на вопросы',['Where were you yesterday?','Was it cold?','Were you with your friends?','Where was your mum?'],'My brother was at school yesterday.'),4],
'07145efe':[1,2,3,
 quiz('Кто это сказал?',[("“I can't get my arm out.”",0,['Ben','Lucy','Horax','Zelda']),("“I can't open the shell.”",1,['Ben','Lucy','Horax','Zelda']),('“Come out, my beauty.”',2,['Ben','Lucy','Horax','Zelda']),("“I don't think the shark is very happy with us.”",3,['Ben','Lucy','Horax','Zelda']),("“Now we've got our fourth letter.”",1,['Ben','Lucy','Horax','Zelda'])],material=SHELL),
 quiz('Ответь на вопросы по истории',[("What animal is in Horax's cage?",1,['an octopus','a shark','a dolphin']),('Is there a letter in the giant shell?',0,["No, there isn't.",'Yes, there is.','Yes, there are.']),('Who helps Ben?',2,['the shark','Zelda','the octopus']),('Who does the shark follow?',0,['Horax and Zelda','Ben and Lucy','the octopus']),('What makes the letter S?',1,['the shells','the fish','the seahorses'])],material=SHELL),
 4,drag('Перетащи слова в пересказ истории',"Lucy and Ben look for a __letter__ under the water. There is a big __shell__, but the letter isn't there. Ben can't get his __arm__ out. The __octopus__ helps him. The __shark__ doesn't like Horax and Zelda. At the end the __fish__ make the letter S.",['turtle','book']),
 speak('Представь, что ты Люси. Расскажи историю от её лица',['Where are you?','What happens to Ben?','Who helps you?','What letter do you find?'],"I'm under the water with Ben.",material=SHELL),5],
'e7187dff':[1,3,
 match('Соедини слово из рассказа с объяснением',tekst([('tail','it is at the back of an animal'),('fin','a shark has got it on its back'),('huge','very, very big'),('worried','a little scared'),('beach','the place next to the sea')]),material=DOL),
 seq('Расставь события рассказа по порядку',['Dad asks, ‘Who wants to go for a swim in the sea?’','Kylie sees a dolphin.','Four dolphins swim in circles around Kylie and her dad.','Dad sees the fin of a great white shark.','The shark swims away.','Kylie and her dad swim back to the beach.'],material=DOL),
 drag('Перетащи слова в пересказ рассказа','Kylie is on holiday with her __mum__ and dad. Kylie and her dad swim in the __sea__. Four __dolphins__ swim in circles around them. Dad is __worried__ because he sees a great white __shark__. After ten __minutes__ the shark swims away.',['happy','hours']),
 2,speak('Расскажи, как дельфины помогли Кайли',['Where are Kylie and her dad?','What do the dolphins do?','Why is Dad scared?','What happens at the end?'],'This is a story about a girl and her family.',material=DOL),4],
'8be2abbd':[1,2,
 tf('Верно или неверно?',[('The football stadium is in China.',False),('The opera house is in Sydney.',True),('Mr Williams is in the park.',True),('Ben had a very big breakfast.',False),('Lucy and Ben made sandwiches.',True),('The missing letters are N and D.',True)],material=LIB),
 match('Соедини страну и то, что Люси и Бен там видят',tekst([('Brazil','a football stadium'),('China','the Great Wall'),('Australia','the opera house'),('Egypt','the pyramids and the Sphinx'),('India','the Taj Mahal')]),material=LIB),
 quiz('Кто это сказал?',[("“I'd love to go to Rio de Janeiro!”",0,['Ben','Lucy','Mr Williams']),('“What are you doing here?”',2,['Ben','Lucy','Mr Williams']),("“We're learning about the world.”",1,['Ben','Lucy','Mr Williams']),("“I'm hungry.”",0,['Ben','Lucy','Mr Williams']),('“I can see the missing letters!”',1,['Ben','Lucy','Mr Williams'])],material=LIB),
 3,4,5,speak('Куда ты хочешь поехать?',['Which country do you want to visit?','What do you want to see there?','What food do you want to try?'],'My sister wants to go to Spain.'),6],
'edd2ae27':[1,2,
 match('Соедини картинку и план',[dict(left_image=M+f'u9/plan_{i}.webp',right=t) for i,t in [('kite',"I'm going to fly a kite."),('ride_horse',"I'm going to ride a horse."),('cook',"I'm going to cook dinner."),('tennis',"I'm going to play tennis."),('sleep',"I'm going to go to bed."),('watch_tv',"I'm going to watch a film.")]]),
 order('Составь предложения',["I'm|going to|visit|my grandparents.","We're|going to|travel|by train.","She|isn't|going to|get up|early.",'Where|are you|going to|go?']),
 choice('Выбери правильное слово',"1. I __am__ going to swim in the sea.\n2. My friends __are__ going to play volleyball.\n3. Anna __is__ going to read a book.\n4. We're on holiday! We __aren't__ going to go to school.\n5. Tom __isn't__ going to do his homework today.",[['is','are'],['is','am'],['am','are'],["isn't",'am not'],["aren't",'am not']]),
 3,speak('Расскажи о своих планах на каникулы',['Where are you going to go?','What are you going to do there?',"What aren't you going to do?"],"My sister is going to ride a horse. She isn't going to watch TV."),4],
}
