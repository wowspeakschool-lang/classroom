# -*- coding: utf-8 -*-
"""Go Getter 4, Unit 1 «Who we are» - восемь домашек по рабочей тетради, стр. 6-13 (PDF 8-15).
Ключи: 1.8 - Answer key тетради (стр. 103), аудирование - скрипт записей (Audio 2 и 3), остальное выведено.
Не взято: 1.6 упр. 1 «найди слова в змейке» - проверяет зоркость, а не язык."""
import sys; sys.path.insert(0, 'builds/gg4/wb')
from common import *
N = 1
U = 'gg4/u1/'
F = {  # слово: (перевод, картинка)
 'belt': ('ремень', U+'belt'), 'handbag': ('сумочка', U+'handbag'), 'tie': ('галстук', U+'tie'),
 'bracelet': ('браслет', U+'bracelet'), 'earrings': ('серьги', U+'earrings'), 'ring': ('кольцо', U+'ring'),
 'necklace': ('ожерелье', U+'necklace'), 'sandals': ('сандалии', U+'sandals'), 'tights': ('колготки', U+'tights'),
 'cardigan': ('кардиган', U+'cardigan'), 'leggings': ('леггинсы', U+'leggings'),
 'plain': ('однотонный', U+'plain'), 'striped': ('в полоску', U+'striped'), 'spotted': ('в горошек', U+'spotted'),
 'checked': ('в клетку', U+'checked'), 'floral': ('в цветочек', U+'floral'),
 'baggy': ('мешковатый, свободный', U+'baggy'), 'tight': ('узкий, обтягивающий', U+'tight'),
 'smart': ('нарядный, деловой', U+'smart'), 'casual': ('повседневный', U+'casual'), 'stylish': ('стильный', U+'stylish'),
 'bald': ('лысый', U+'bald'), 'a beard': ('борода', U+'beard'), 'a moustache': ('усы', U+'moustache'),
 'shaved hair': ('бритая голова, очень короткие волосы', U+'shaved_hair'), 'dyed hair': ('крашеные волосы', U+'dyed_hair'),
 'slim': ('стройный', U+'slim'), 'well-built': ('крепкого телосложения', U+'well_built'),
 'generous': ('щедрый', U+'generous'), 'polite': ('вежливый', U+'polite'), 'rude': ('грубый', U+'rude'),
 'selfish': ('эгоистичный', U+'selfish'), 'serious': ('серьёзный', U+'serious'), 'shy': ('застенчивый', U+'shy'),
 'talkative': ('разговорчивый', U+'talkative'), 'lazy': ('ленивый', U+'lazy'), 'hard-working': ('трудолюбивый', U+'hard_working'),
 'unfriendly': ('недружелюбный', U+'unfriendly'), 'unkind': ('недобрый', U+'unkind'), 'untidy': ('неаккуратный', U+'untidy'),
 'disorganised': ('неорганизованный', U+'disorganised'), 'impolite': ('невежливый', U+'impolite'), 'impatient': ('нетерпеливый', U+'impatient'),
}
def K(*w): return [(x,) + F[x] for x in w]
BLOG = ('<h3>Gemma’s blog</h3><p><b>Sunday, 12 September</b></p>'
 '<p>I was at Granny’s house yesterday and I was looking at some old photos of Granny’s parents. I love looking at their clothes because I’m interested in fashion. One day I’m going to be a famous fashion designer – or a model!</p>'
 '<p>The old black and white photos from the 1950s are the coolest. Granny’s mum had short curly hair and she was very pretty. In one photo, Granny’s parents were in the garden. Granny’s mum was wearing a beautiful spotted dress. Very smart! Granny’s dad was bald and he had a moustache. He was wearing baggy trousers, a baggy cardigan and a checked shirt. Not very smart!</p>'
 '<p>I also found a photo of Granny and Grandad when they were teenagers! How cool is that?! They were dancing at someone’s birthday party. Granny was wearing a striped skirt, a belt and a top. She was also wearing socks – with sandals! Grandad was wearing a shirt, a tie, tight trousers, and white socks with black shoes. Lots of white socks in the photo!</p>'
 '<p>Granny said they went to parties every weekend and everyone danced to rock and roll music. Her mum hated the clothes Granny wore and she thought rock and roll was the worst music in the world! Amazing!</p>')
HALEY = ('<h3>A very nice man! <span style="font-weight:400">by Haley</span></h3>'
 '<p><b>1</b> Russell Holmes is our neighbour. He’s rather short but well-built and he’s got wavy brown hair, brown eyes, a beard and a moustache. Russell is a vet, and when he goes to work he wears casual clothes: jeans, a checked shirt and a stylish black jacket. He always looks cool.</p>'
 '<p><b>2</b> We met Russell two years ago. Mum and I were walking to town when a van arrived at the house next door. Russell got out, smiled and told us his name. We liked him straight away.</p>'
 '<p><b>3</b> At the beginning, I thought Russell was serious, but he loves chatting and telling jokes. He’s interested in sport and music, and I am too. He’s kind and he sometimes helps me with my Biology homework. He’s a great neighbour!</p>')

T2 = tablichka('Unit 1 · Past Simple',
 vved('Рассказываем о том, что уже закончилось: вчера, на прошлой неделе, два дня назад.'),
 sr('Было','Не было',[
  ('Правильный глагол', pr1('I finished breakfast.','Я закончил завтракать.'), pr2('I didn’t finish breakfast.','Я не закончил завтракать.')),
  ('Непра&shy;вильный глагол', pr1('She went to London.','Она ездила в Лондон.'), pr2('She didn’t go to Oxford.','Она не ездила в Оксфорд.'))]),
 sov('Как получить прошедшую форму','Правильный глагол: добавляем <b>-ed</b>, <b>finish → finished</b><br>Неправильный нужно запомнить: <b>go → went</b>, <b>find → found</b>'),
 z('Вопрос и ответ'),
 fr(('Did you find your bag? — Yes, I did. / No, I didn’t.','Ты нашёл сумку? — Да. / Нет.'),('When did she come?','Когда она пришла?')),
 sov('После did глагол без изменений','<b>did</b> и <b>didn’t</b> уже показывают прошлое, поэтому дальше <b>go</b>, <b>find</b>, <b>finish</b>.'),
 mk('yesterday','last week','last year','two days ago','the day before yesterday'),
 oshibka(net_da('She didn’t went','She didn’t go'), net_da('When did she came?','When did she come?')))
T3 = tablichka('Unit 1 · Past Continuous и Past Simple',
 vved('Одно действие шло долго, и во время него случилось другое, короткое. Ещё <b>Past Continuous</b> нужен, когда говорим, что шло в определённый момент: <b>At 5 p.m. she was playing tennis.</b>'),
 sr('Шло: Past Continuous','Случилось: Past Simple',[
  ('Как строится','<b>was</b> (I, he, she, it) или <b>were</b> (you, we, they) + глагол с <b>-ing</b>','<b>saw, found</b>, правильные с <b>-ed</b>: <b>called</b>'),
  ('Пример с when', pr1('We were cycling','Мы ехали на велосипедах,'), pr2('when we saw a tomb.','когда увидели гробницу.')),
  ('Пример с while', pr1('While she was dancing,','Пока она танцевала,'), pr2('she fell into the river.','она упала в реку.'))]),
 sov('when или while','<b>while</b>, «пока», ставим перед долгим действием: <b>while I was reading</b><br><b>when</b>, «когда», чаще ставим перед коротким: <b>when he came in</b>'),
 z('Нет и вопрос'),
 fr(('They weren’t dancing.','Они не танцевали.'),('What were you doing? — I was talking to Ben.','Что ты делал? — Разговаривал с Беном.')),
 sov('Как пишем','<b>dance → dancing</b>: <b>e</b> на конце убираем<br><b>swim → swimming, plan → planned</b>: короткий глагол, на конце одна гласная и одна согласная, согласную удваиваем<br><b>show → showing</b>: <b>w</b> не удваиваем<br><b>travel → travelling</b>: запоминаем'),
 oshibka(net_da('They was waiting','They were waiting'), net_da('I was read','I was reading')))
T4 = tablichka('Unit 1 · Рассказываем историю и слушаем друга',
 vved('Послушай запись и повтори вслух.'),
 z('Ты рассказываешь'),
 fr(('Guess what happened on Saturday!','Угадай, что случилось в субботу!'),('First, we went to Lacey’s.','Сначала мы пошли в «Лейси».'),('Then, we went to Bramley’s.','Потом пошли в «Брамли».'),('Finally, she found a pair she liked.','Наконец она нашла пару, которая ей понравилась.')),
 z('Ты слушаешь и хочешь узнать, что дальше'),
 fr(('Then what? / So, what happened next?','И что потом? / И что было дальше?'),('So what did he do?','И что он сделал?')),
 z('Ты слушаешь и сочувствуешь, радуешься или удивляешься'),
 fr(('No way!','Не может быть!'),('Poor Zadie!','Бедная Зэди!'),('Lucky him!','Везёт ему!'),('How funny! / How embarrassing! / How strange!','Как смешно! / Как неловко! / Как странно!')),
 sov('О ком говорим','Другу говорим <b>Poor you!</b> и <b>Lucky you!</b>, о нём: <b>Poor him!</b>, о ней: <b>Poor her!</b>'))
T7 = tablichka('Unit 1 · Порядок прилагательных',
 vved('Прилагательных может быть несколько. Тогда они идут по порядку, а предмет стоит в конце.'),
 tabl(['Что говорим','Примеры'],[
  ['1. наше мнение','<b>stylish, smart, beautiful</b>'],
  ['2. размер и форма','<b>big, long, short, baggy, straight</b>'],
  ['3. возраст','<b>new, old</b>'],
  ['4. узор','<b>plain, spotted, striped</b>'],
  ['5. цвет','<b>red, blond, black and white</b>']],(45,55)),
 z('Примеры'),
 fr(('a short new red dress','короткое новое красное платье'),('long blond hair','длинные светлые волосы'),('big old T-shirts','большие старые футболки')),
 oshibka(net_da('a red long coat','a long red coat')))

UROKI = [
('Homework 1', [
 privet(0,'Unit 1 · Who we are','Hi! Today we’re going to talk about clothes and accessories. You’ll learn how to describe what people are wearing.'),
 kartochki('Learn the words: clothes and accessories. Tap a card to hear the word and see the translation.', K('belt','handbag','tie','tights','bracelet','earrings','ring','necklace','sandals','cardigan','leggings')),
 kartochki('Learn the words: patterns and styles. Tap a card to hear the word and see the translation.', K('plain','striped','spotted','checked','floral','baggy','tight','smart','casual','stylish')),
 pary('Match the pictures to the patterns.', [('img:'+F[w][1], w) for w in ('floral','spotted','plain','striped','checked')]),
 pary('Match the definitions to the accessories.', [('You wear this on your arm, near your hand.','bracelet'),('You wear these on your feet in the summer.','sandals'),('You wear these on your ears.','earrings'),('You wear this to keep your trousers up.','belt'),('You wear this round your neck when it’s cold.','scarf'),('You wear this on your finger.','ring')]),
 propuski('Look at the picture and drag the words into the text.','These are my Aunt Margaret and Uncle Emil – they’re going to the opera and they look very smart! Aunt Margaret is wearing a black __dress__, with a red __belt__, black __tights__ and red shoes. She’s carrying a red __handbag__.\nUncle Emil is wearing a white __shirt__, a red __tie__, a grey __jacket__, grey trousers and shiny black shoes.','drag',image=U+'scene_margaret_emil'),
 propuski('Look at the picture and complete the blog entry. The first and last letters are in brackets.','Look at this photo! Dad took it last year and it’s my favourite! Grandad is wearing his gardening clothes. They’re very old and __casual__ (c…l). Look at his __checked__ (c…d) shirt, blue __cardigan__ (c…n), __baggy__ (b…y) brown trousers and old black boots!\nBut Granny looks fantastic! She’s wearing a __striped__ (s…d) top, a __spotted__ (sp…d) skirt and pink trainers. I’m wearing grey __leggings__ (l…s) and a __floral__ (f…l) top.',image=U+'scene_grandparents'),
 pismo('What do people wear at work?','<p>Choose two jobs. Write three sentences about each person: what they usually wear, what they also wear and what they never wear.</p><ul><li>an office worker (woman)</li><li>a farmer (man)</li><li>a police officer (woman)</li><li>a football player (man)</li></ul>','Example: a different job',['A chef (man) usually wears a white jacket and baggy checked trousers. He also wears a tall white hat. He never wears sandals at work.']),
 poka(0,'Well done! Now you can describe any outfit. See you next time!')]),

('Homework 2', [
 privet(1,'Unit 1 · Past Simple','Hi! Today we’re going to revise the Past Simple. You’ll learn how to talk and ask about a trip or a day in the past.'),
 kviz('Mini-dictation 📝 Listen and choose the correct spelling.',[('',['bracelet','braselet','bracelett'],0,'bracelet'),('',['cardigen','cardigan','kardigan'],1,'cardigan'),('',['legings','leggins','leggings'],2,'leggings'),('',['stylish','stilish','stylich'],0,'stylish'),('',['neklace','necklace','necklase'],1,'necklace')]),
 tekst(T2),
 propuski('Write the verbs in the Past Simple.','see — __saw__\neat — __ate__\nmeet — __met__\nread — __read__\ndrink — __drank__\ncome — __came__\nfeel — __felt__\nhave — __had__\nhear — __heard__\nmake — __made__'),
 sostav('Kate went on a day trip last Saturday. Read the answers and put the words in order to make the questions.',[('She went to Brighton.','Where|did|Kate|go?'),('Yes, she did. She took a bus.','Did|she|take|a bus?'),('She met Uncle Arthur.','Who|did|she|meet|there?'),('She visited the Brighton Pavilion.','What|did|she|visit|in Brighton?'),('She had lunch in a café.','Where|did|she|have|lunch?'),('No, but she ate a lot of ice cream.','Did|she|eat|a lot of|food?')]),
 propuski('Complete the sentences about Kate’s trip. The verb you need is already there: write it in the negative form.',
  'Kate __didn’t go|did not go__ to Bristol. She went to Brighton.\nShe __didn’t take|did not take__ a train. She took a bus.\nShe __didn’t meet|did not meet__ Aunt Celia there. She met Uncle Arthur.\nShe __didn’t visit|did not visit__ Brighton Museum. She visited the Brighton Pavilion.\nShe __didn’t have|did not have__ lunch in a restaurant. She had lunch in a café.\nShe __didn’t eat|did not eat__ a lot of food, but she ate a lot of ice cream afterwards!'),
 propuski('Complete the text about Josh. Use the Past Simple.','Yesterday, Josh __got up__ (get up) at seven and he __put on__ (put on) his school uniform. He __left__ (leave) home at eight. He __forgot__ (forget) to take his lunch with him, so he had a sandwich at the school canteen. When school __finished__ (finish), he __took__ (take) the bus home. He was too tired to walk. In the afternoon he __did__ (do) his homework. He __found__ (find) a great recipe for pasta online, so he __cooked__ (cook) dinner for the family. He __went__ (go) upstairs to his bedroom at ten o’clock.'),
 propuski('Complete the dialogue about a trip to Scotland. Write one or two words in each space.','A: Hi, Louis. __Did__ you enjoy your trip to Scotland?\nB: Yes, __I did|we did__. It was great!\nA: What did you __do|see|visit|like|enjoy__ there?\nB: Lots of things! We went to Edinburgh and we explored the area around the castle.\nA: __Did__ you stay in a hotel?\nB: No, __we didn’t|I didn’t|we did not|I did not__. We stayed with my grandparents. They have a flat in Edinburgh.\nA: And __when|what time|what day|which day__ did you get back?\nB: The day __before__ yesterday.'),
 govorenie('Talk about your last weekend.','<p>Say what you did and what you didn’t do. Say four or five sentences. Think about: places, people, food, homework.</p>','I visited my cousins on Sunday. I didn’t watch TV.'),
 poka(1,'Great job! Now you can talk about any day in the past. See you soon!')]),

('Homework 3', [
 privet(2,'Unit 1 · Past Continuous and Past Simple','Hi! Today we’re going to put two past tenses together. You’ll learn how to say what was happening when something else happened.'),
 propuski('Remember the words 🔤 Drag the words into the sentences.','My trousers are too big. I need a __belt__.\nShe’s got two silver __earrings__, one in each ear.\nIt’s hot on the beach today. Put on your __sandals__!\nIt’s cold, so Mum is wearing black __tights__ under her skirt.\nDad always wears a white shirt and a blue __tie__ to the office.','drag'),
 tekst(T3),
 propuski('What were the Clark family doing at 5 p.m. yesterday? Look at the picture and use the Past Continuous.','Mr and Mrs Clark and their children __were enjoying__ (enjoy) the warm summer weather. Mrs Clark __was relaxing__ (relax). She __wasn’t cooking|was not cooking__ (not cook). Mr Clark __was feeling__ (feel) hot because he __was standing__ (stand) next to the barbecue. Olivia and Bruce __weren’t swimming|were not swimming__ (not swim). They __were sitting__ (sit) next to the pool. The Clarks’ dog, Spike, __was sleeping__ (sleep) and Winnie the cat __was trying__ (try) to eat a sausage.',image=U+'scene_barbecue'),
 propuski('Complete the dialogue. Use the Past Continuous.','Marge: Where were you and Mac this morning, Eva? I __was looking for__ (look for) you, but you __weren’t answering|were not answering__ (not answer) your phones.\nEva: Sorry, Marge! I __was reading__ (read) some old books about Egyptian History at the library.\nMarge: Was Mac at the library too?\nEva: No, he wasn’t. He __was helping__ (help) Pops in the garage, so he didn’t hear the phone.\nMarge: What __were they doing__ (they / do) in there?\nEva: They __were packing__ (pack) the car for our next adventure.\nMarge: How exciting! Where are you going?\nEva: I can’t tell you, Marge. It’s a secret.'),
 kviz('Read the sentences and choose the correct form.',[('While Pops ___ in his diary, he heard the front door open.',['wrote','was writing'],1),('While Pops ___ downstairs, Eva shouted: ‘Hello, Grandad! It’s us!’',['went','was going'],1),('Mac and Eva were standing in the kitchen when Pops ___ in.',['came','was coming'],0),('While Mac ___ some sandwiches, Eva fed the dog.',['made','was making'],1),('While Mac and Eva ___ their tea, their mum came home from work.',['had','were having'],1),('While Mum was talking to Pops, Eva ___ her a sandwich and a cup of tea.',['gave','was giving'],0)]),
 propuski('Read the story and choose the correct word.','__While__ Pops, Eva and Mac were cycling through the desert, they saw a tomb.\nThey were trying to find a way into the tomb __when__ Pops saw a small door. They went inside.\nPops and Mac were looking at the walls of the tomb __when__ Eva found Princess Zara’s necklace.\n__While__ she was trying to put on the necklace, somebody touched her neck.\nMac was standing near Eva __when__ she screamed. Then they saw Princess Zara!\n__While__ they were running out of the tomb, they dropped the necklace.','choice',choices=[['Then'],['while'],['while'],['Then'],['while'],['Then']]),
 propuski('Read the story about two explorers. Use the Past Simple or the Past Continuous.','A hundred and fifty years ago, two explorers, George Blake and Stanley Wilson, __were travelling|were traveling__ (travel) through a forest. The sun __was shining__ (shine) and it was very hot. After some time they __stopped__ (stop) because they were tired. They __were sleeping__ (sleep) when George __heard__ (hear) a strange sound. It was a beautiful bird, a bird of paradise! It __was singing__ (sing) and another bird __was watching__ (watch) it. George __was drawing__ (draw) the birds when Stanley __woke up__ (wake up). ‘What’s that noise?’ he shouted. The birds were scared and flew away. George wasn’t happy!',image=U+'scene_paradise'),
 pismo('What were you doing yesterday?','<p>Write what you were doing at these times yesterday: <b>8 a.m.</b>, <b>1 p.m.</b>, <b>6 p.m.</b> and <b>9 p.m.</b> Then finish this sentence: <b>While I was … , …</b></p>','Example: another day',['At ten o’clock on Sunday morning, I was sleeping. At two o’clock, my brother and I were playing basketball in the park. At seven, I was having dinner with my family.','While we were playing basketball, it started to rain.']),
 poka(2,'Excellent! You can use two past tenses in one story now. See you next time!')]),

('Homework 4', [
 privet(3,'Unit 1 · Telling a story','Hi! Today we’re going to tell stories about funny and strange things. You’ll learn how to start a story and how to react when a friend tells you one.'),
 propuski('Remember the words 🔤 Look at the picture and write the missing letters.','br__a__c__e__l__e__t (браслет)\nn__e__ckl__a__c__e__ (ожерелье)\nc__a__rd__i__g__a__n (кардиган)\ns__a__nd__a__ls (сандалии)\nh__a__ndb__a__g (сумочка)',line_image=[F[w][1] for w in ('bracelet','necklace','cardigan','sandals','handbag')]),
 tekst(T4,trek(2)),
 kviz('Read what your friend says and choose the best answer.',[('A: I had a basketball match yesterday, but I did something silly: I left my trainers at home.',['What?','So what did you do?','How interesting!'],1),('A: My sister is going to be on a quiz show on TV!',['No way!','Then what?','Poor her!'],0),('A: Yesterday, Dad was cooking lunch. Then he started talking to Mum and he forgot about the food in the oven.',['Poor Mum!','So, what happened next?','Lucky him!'],1),('A: Guess what happened this morning!',['Then what?','So what did you do?','What?'],2),('A: I won first prize in the painting competition.',['How wonderful!','So, what happened next?','Poor you!'],0)]),
 sostav('Put the words in order to make phrases for a story.',[('Start your story.','Guess|what|happened|on Friday!'),('Ask what happened after that.','So,|what|happened|next?'),('Ask your friend what he or she did.','So|what|did|you|do?'),('Say how the story ended.','Finally,|I|found|my phone.')]),
 propuski('Read the dialogue and drag the words into the gaps.','A: Hi, Zoe. Guess what __happened__ yesterday afternoon!\nB: What?\nA: I met Fred in town. __First__, we went to a restaurant. I had a burger, but Fred had three burgers and some chips.\nB: No __way__! Then what?\nA: __Then__, we went to the cinema and Fred had some popcorn and a drink.\nB: That’s a lot of food! So, what happened __next__?\nA: In the middle of the film, Fred got up and walked out of the cinema.\nB: What did you __do__?\nA: I went outside too. Fred was in the street and he was feeling very sick, so I took him home.\nB: __Poor__ Fred!','drag'),
 dialog('Look at the comic and put the dialogue in the correct order.',['Kate: Guess what happened last week!','Leo: What?','Kate: It was Mum’s birthday so I made her a cake. I took the cake out of the oven and put it on the kitchen table.','Leo: So, what happened next?','Kate: Dave phoned me and we started chatting. Then I remembered the cake and ran back to the kitchen. But the cake wasn’t on the table! It was on the floor and the dogs were eating it!','Leo: How awful! So what did you do? Did you make another cake?','Kate: No, I didn’t. I bought another cake from a shop. It was expensive and now I haven’t got any money.','Leo: Poor you!'],U+'komiks_cake'),
 govorenie('Tell a story about something funny or strange that happened to you.','<p>Start like this: <b>Guess what happened …!</b> Then use <b>First, … Then, … Finally, …</b> Say four or five sentences. You can make the story up.</p>','Guess what happened on Sunday! First, I went to the park with my dog.'),
 poka(3,'Well done! Your friends will love your stories. See you soon!')]),

('Homework 5', [
 privet(0,'Unit 1 · Gemma’s blog','Hi! Today we’re going to read a blog about old family photos. You’ll learn how to describe a person’s hair and face.'),
 vpisat('Mini-dictation 📝 Listen and write the word.',[dict(ok=['handbag','a handbag'],tts='handbag'),dict(ok=['leggings'],tts='leggings'),dict(ok=['sandals'],tts='sandals'),dict(ok=['striped'],tts='striped'),dict(ok=['casual'],tts='casual')]),
 kartochki('Learn the words: hair and face. Tap a card to hear the word and see the translation.', K('bald','a beard','a moustache','shaved hair','dyed hair')+[('curly hair','кудрявые волосы',U+'lisa',AMY),('wavy hair','волнистые волосы',U+'philippa',AMY),('straight hair','прямые волосы',U+'gloria',AMY),('spiky hair','волосы торчком',U+'spiky_hair',AMY)]),
 pary('Listen and match the words to the pictures.',[('tts:'+w,(w,F[w][1])) for w in ('bald','a beard','a moustache','shaved hair','dyed hair')]),
 kviz('Read Gemma’s blog and choose the correct answers.',[('When were the clothes in the first photo popular?',['in the 1950s','in the 1980s','last year'],0),('What does Gemma want to be?',['a photographer','a fashion designer or a model','a dancer'],1),('Which were Gemma’s favourite photos?',['the photos of her friends','the new colour photos','the old black and white photos'],2),('Were Granny’s dad’s clothes casual or smart in the first photo?',['casual','smart'],0),('How old were Granny and Grandad in the second photo?',['They were children.','They were teenagers.','They were fifty.'],1),('What was Granny wearing on her feet in the second photo?',['black shoes','boots','socks and sandals'],2),('Did Granny’s mum like rock and roll?',['Yes, she loved it.','No, she hated it.'],1)],material=BLOG),
 gruppy('Read the blog again. Who was wearing these clothes?',[('Granny’s mum',['a spotted dress']),('Granny’s dad',['a checked shirt','a baggy cardigan']),('Granny',['a striped skirt','a belt','sandals']),('Grandad',['a tie','tight trousers','black shoes'])],material=BLOG),
 propuski('Look at the pictures and complete the descriptions. The first and last letters are in brackets.','Gerry is my uncle. He’s __bald__ (b…d) and he’s got a __beard__ (b…d) and a __moustache|mustache__ (m…e).\nLee and Dave are brothers. Lee has __shaved__ (s…d) hair.\nDave has __dyed__ (d…d) __spiky__ (s…y) hair.\nLisa, Philippa and Gloria are friends. Lisa has __curly__ (c…y) red hair.\nPhilippa has __wavy__ (w…y) brown hair.\nGloria has __straight__ (s…t) blond hair.',line_image=[U+x for x in ('gerry','lee','dave','lisa','philippa','gloria')]),
 pismo('Describe your hair and the clothes you are wearing today.','<p>Write four or five sentences. Start like this: <b>I’ve got … hair. Today I’m wearing …</b></p><p>What colour are your clothes? Are they plain, striped or checked? Are they casual or smart?</p>','Example: about another person',['My sister has got long wavy hair. It’s brown. Today she’s wearing a plain white T-shirt, a floral skirt and sandals. She’s also wearing a silver bracelet. Her clothes are casual, but she looks stylish!']),
 poka(4,'Great! Now you can describe any photo in your family album. See you next time!')]),

('Homework 6', [
 privet(1,'Unit 1 · What are they like?','Hi! Today we’re going to talk about personality. You’ll learn how to say what your friends are like and how to make negative adjectives.'),
 propuski('Mini-dictation 📝 Complete the sentences. The first and last letters are in brackets.','My grandad hasn’t got any hair. He’s __bald__ (b…d).\nThere are flowers on her dress. It’s a __floral__ (f…l) dress.\nHis jeans are very big for him. They’re __baggy__ (b…y).\nMum wears a gold __ring__ (r…g) on her finger.\nMy T-shirt is blue and it hasn’t got a pattern. It’s __plain__ (p…n).'),
 kartochki('Learn the words: personality. Tap a card to hear the word and see the translation.',[('friendly','дружелюбный',U+'friendly'),('kind','добрый',U+'kind'),('funny','смешной',U+'funny')]+K('generous','polite','hard-working','serious','shy','talkative','lazy','selfish','rude')),
 kartochki('Learn the words with un-, dis- and im-. Tap a card to hear the word and see the translation.',K('unfriendly','unkind','untidy','disorganised','impolite','impatient')),
 kviz('LISTENING 🎧 Listen to Dennis and his mum. Choose the correct picture.',[('Who is Stanley?',['img:'+U+x for x in ('boy_a','boy_b','boy_c')],1),('Who is Martha?',['img:'+U+x for x in ('girl_a','girl_b','girl_c')],2)],audio=trek(3),skill='listening'),
 verno('LISTENING 🎧 Listen again. True or false?',[('Dennis met Martha and Stanley a long time ago.',False),('Dennis wants to invite them to his house tomorrow.',False),('Martha and Stanley are both in Dennis’s class.',False),('Dennis had a Science lesson today.',True),('Dennis thinks Stanley is funny.',True),('Ben has got dark spiky hair.',True),('Martha has got curly red hair.',False),('Martha is hard-working.',True)],audio=trek(3),skill='listening'),
 pary('Match the sentences to the adjectives.',[('He hates working. He prefers to sit on the sofa all day.','lazy'),('She likes giving people things because she wants them to be happy.','generous'),('He never stops chatting!','talkative'),('She always says ‘please’ and ‘thank you’.','polite'),('He isn’t interested in other people, only in himself!','selfish'),('She doesn’t laugh or joke a lot.','serious'),('He is nervous when he meets new people.','shy'),('She never says ‘please’ or ‘thank you’.','rude')]),
 gruppy('How do we make these adjectives negative? Put them into groups.',[('un-',['friendly','tidy','kind']),('dis-',['organised']),('im-',['polite','patient'])]),
 propuski('Complete the text about Mr Crotchett. Make the adjectives negative with un-, dis- or im-.','Mr Crotchett was a strange man. People didn’t visit him because he was __unfriendly__ (friendly). His clothes weren’t smart – he was rather __untidy__ (tidy). He was also __disorganised|disorganized__ (organised) and he never remembered where he put things. He sometimes went shopping in town, but he was __impatient__ (patient) and he hated waiting in queues. He was also very __impolite__ (polite) and he never said ‘thank you’ to shop assistants. But Mr Crotchett was also a grandad. He loved his little granddaughter, Hilda, very much. He was never __unkind__ (kind) to her!'),
 govorenie('What is your best friend like?','<p>Use three or four adjectives. Explain why you think so. Say four or five sentences.</p>','My cousin is very generous. He always shares his sweets with me.'),
 poka(5,'Excellent! Now you can talk about people’s personality. See you soon!')]),

('Homework 7', [
 privet(2,'Unit 1 · Describing a person','Hi! Today we’re going to read about a very nice man. You’ll learn how to write a description of a person in three paragraphs.'),
 bukvy('Remember the words 🔤 Look at the picture and put the letters in order.',[(F[w][0],w,F[w][1]) for w in ('polite','lazy','shy','selfish','serious')]),
 kartochki('Learn two more words about appearance. Tap a card to hear the word and see the translation.',K('slim','well-built')),
 tekst(T7),
 kviz('Read Haley’s description of Russell and choose the correct answers.',[('Who is Russell?',['Haley’s teacher','Haley’s neighbour','Haley’s uncle'],1),('Is Russell a tall man?',['Yes, he is.','No, he isn’t.'],1),('What clothes does he wear when he goes to work?',['a white shirt and a tie','a smart jacket and trousers','jeans, a checked shirt and a black jacket'],2),('When did Haley meet him?',['two years ago','two weeks ago','last summer'],0),('Is Russell talkative?',['Yes, he is.','No, he isn’t.'],0),('What are Russell and Haley interested in?',['fashion and art','sport and music','animals and films'],1)],material=HALEY),
 kviz('Read the description again. Which paragraph is it?',[('Which paragraph describes how Haley met Russell?',['paragraph 1','paragraph 2','paragraph 3'],1),('Which paragraph describes Russell’s appearance?',['paragraph 1','paragraph 2','paragraph 3'],0),('Which paragraph describes Russell’s personality?',['paragraph 1','paragraph 2','paragraph 3'],2)],material=HALEY),
 gruppy('Plan your own description. Put the sentences into three paragraphs.',[('1. Appearance',['She’s tall and slim.','He’s got short dark hair.','She usually wears casual clothes.']),('2. How we met',['We met at a summer camp.','I was waiting for a bus when I saw him.']),('3. Personality',['He’s generous and funny.','She’s interested in music.'])]),
 sostav('My Aunt Sophie: put the words in the correct order.',[('She’s got …','straight|blond|hair'),('She’s got …','big|blue|eyes'),('At work she usually wears …','long|plain|black|dresses'),('She also wears …','smart|black|trousers'),('She wears them with …','stylish|white|shirts'),('At the weekend she prefers jeans and a …','baggy|old|green|cardigan'),('At the moment she’s wearing a …','short|grey|skirt'),('… and a …','spotted|black and white|top')]),
 pismo('Write about your classmate.','<p>Write three short paragraphs. The questions will help you.</p><p><b>1.</b> What’s your classmate’s name? Is he/she tall or short, slim or well-built? What are his/her hair and eyes like? What clothes does he/she usually wear?</p><p><b>2.</b> When did you meet? What were you doing when you met him/her?</p><p><b>3.</b> What did you think about him/her at the beginning? What is he/she like? What is he/she interested in?</p>','Example: about another person',['Mr Lee is my swimming coach. He’s tall and well-built. He’s got short black hair and brown eyes. He usually wears a plain blue T-shirt and shorts.','I met Mr Lee three years ago. I was sitting by the pool when he came up to me and said hello.','At the beginning, I thought he was very serious, but he’s friendly and patient. He’s interested in sport and travelling. He’s a great coach!']),
 poka(0,'Well done! Your description is ready. See you next time!')]),

('Homework 8', [
 privet(3,'Unit 1 · Check yourself!','Hi! Today we’re going to revise the whole unit: clothes, personality, past tenses and stories. You’ll see what you already know well.'),
 vpisat('Mini-dictation 📝 Look at the picture and write the word.',[dict(ok=['a moustache','moustache','a mustache','mustache'],ru='усы',im=F['a moustache'][1]),dict(ok=['a beard','beard'],ru='борода',im=F['a beard'][1]),dict(ok=['earrings'],ru='серьги',im=F['earrings'][1]),dict(ok=['a bracelet','bracelet'],ru='браслет',im=F['bracelet'][1]),dict(ok=['talkative'],ru='разговорчивый',im=F['talkative'][1])]),
 kviz('Read the sentences and choose the correct word.',[('Joe’s got ___ hair. It’s purple!',['shaved','dyed','fair'],1),('Sue doesn’t speak nicely to people. She’s very ___.',['rude','polite','friendly'],0),('Mark hasn’t got straight hair. He’s got ___ hair.',['wavy','blond','dark'],0),('Frank never thinks about other people. He’s ___.',['serious','generous','selfish'],2),('My grandad hasn’t got any hair. He’s ___.',['bored','bald','shy'],1),('Olive’s untidy and ___, so she can never find anything!',['impatient','disorganised','unkind'],1)]),
 propuski('Look at Ronnie and complete the description. The first and last letters are in brackets.','Ronnie isn’t happy because his clothes are too big for him. He’s wearing long white __socks__ (s…s) and white trainers. He’s also wearing __baggy__ (b…y) brown shorts, a long black __belt__ (b…t), a blue __cardigan__ (c…n) and a blue and white __striped__ (s…d) shirt. The red __scarf__ (s…f) round his neck is very long!',image=U+'ronnie'),
 propuski('Read the story. Use the Past Simple or the Past Continuous.','It was a warm day. The sun __was shining__ (shine) and the birds __were singing__ (sing) in the sky. Suddenly, the explorers __heard__ (hear) a strange noise in the forest. They __didn’t know|did not know__ (not know) what it was. So, what __did they do__ (they / do)? They __ran__ (run) back to the car.'),
 propuski('Complete the sentences. Use the Past Simple or the Past Continuous.','I __was tidying__ (tidy) my room when I found my keys.\nWhile they __were climbing__ (climb) the mountain, they had a bad accident.\nWhat were you watching on TV when I __called__ (call) you?\nWhile we __were putting__ (put) on our coats, it started to snow.\nWhile Mum was waiting for the bus, she __saw__ (see) her best friend.\nI __wasn’t sleeping|was not sleeping__ (not sleep) when Dad arrived home from the airport.'),
 propuski('Read the dialogue and drag the words into the gaps.','A: __Guess__ what happened to Angie Walters yesterday?\nB: __What__?\nA: She wanted to buy a birthday present for her mother, but she didn’t want to buy her flowers again. __First__, she went to a shop with accessories. She looked at hundreds of bracelets and necklaces, but she didn’t like them.\nB: So, what happened __next__?\nA: Then, she went to a book shop. She was there for an hour, but she didn’t buy a book.\nB: Why not?\nA: She said her mother has too many books!\nB: __No__ way! Then what?\nA: She went to a flower shop and bought some flowers.\nB: __Poor__ Mrs Walters! Flowers – again.','drag'),
 govorenie('Describe a person in your family.','<p>Say five or six sentences: hair and face, favourite clothes, personality.</p>','My grandpa has got a long white beard. He’s very generous.'),
 poka(1,'Congratulations! You’ve finished Unit 1. Good luck with the test!')]),
]

READ1 = chitay('The school photo', [
 'Every June our school has a photo day. This year Mr Grant, the photographer, arrived at nine o’clock. He’s a tall, well-built man with a grey moustache, and he’s very patient. He needs to be!',
 'We took the photo in the school garden. First, the teachers sat down in the front row. Miss Long, our Art teacher, was wearing a floral dress and a big necklace. She looked fantastic. Then the students stood behind them. Everyone was wearing smart clothes, but not Freddie. He forgot about photo day, so he was wearing baggy old trousers and a spotted T-shirt.',
 'Mr Grant was counting ‘one, two …’ when a dog ran into the garden. It was Miss Long’s little dog, Coco! While everyone was laughing, Coco jumped into Freddie’s arms – and Mr Grant took the photo.',
 'It isn’t a very serious picture, but the head teacher says it’s the best school photo ever. Now it’s on the wall next to her office.'])
LISTENING = '''Last Saturday Anna’s family had a party for her grandmother’s birthday. Her cousins Sally, Paul and Oscar were there too.
Sally is seventeen. She usually wears jeans, but at the party she was wearing a striped dress. Her mum was wearing a floral dress. Sally’s hair was brown last year. Then she dyed it pink. Now it’s blue!
Oscar is very shy. When the party started, he was reading a book in the kitchen. Paul was telling jokes and Sally was helping with the food.
Everybody brought a present. Sally gave Grandma a necklace, Paul gave her a handbag and Oscar gave her a bracelet. He made it himself!
Anna was dancing and Paul was taking photos. Then Grandma started to cut the cake. While she was cutting it, the lights went out! Nobody was scared. They all sang ‘Happy Birthday’ in the dark.'''
TEST = [
 test_privet(1,'Unit 1 Test','Hi! This test is about clothes, appearance, personality and stories in the past. Read every task carefully. Good luck!'),
 diktant([('ожерелье',['necklace','a necklace'],F['necklace'][1]),('галстук',['tie','a tie'],F['tie'][1]),('сандалии',['sandals'],F['sandals'][1]),('сумочка',['handbag','a handbag'],F['handbag'][1]),('лысый',['bald'],F['bald'][1])]),
 S('vocabulary',kviz('Choose the correct word.',[('There are big red roses on this skirt. It’s a ___ skirt.',['floral','plain','checked'],0),('A zebra is black and white and ___.',['spotted','striped','plain'],1),('I can’t sit down in these jeans. They’re too ___!',['baggy','tight','casual'],1),('My uncle is going to a wedding. He’s wearing a suit and a tie, so he looks very ___.',['untidy','casual','smart'],2),('Her hair isn’t straight, but it isn’t very curly. It’s ___.',['wavy','bald','shaved'],0),('Dad’s trousers are falling down! He needs a ___.',['bracelet','ring','belt'],2)])),
 S('vocabulary',pary('Match the people to the adjectives.',[('Tim always gives half of his sandwich to his friend.','generous'),('Ann never shares her things with anybody.','selfish'),('Kate studies for three hours every day.','hard-working'),('Lily goes red when she talks to new people.','shy'),('Max talks all the time, even in the library.','talkative'),('Rob is fifteen, but his mum still tidies his room and makes his bed.','lazy')])),
 S('vocabulary',propuski('Complete the sentences. Make the adjectives negative with un-, dis- or im-.','It’s __impolite__ (polite) to use your phone at dinner.\nOur neighbour never says hello. She’s very __unfriendly__ (friendly).\nHe’s so __disorganised|disorganized__ (organised) that he loses his keys every day.\nSue is very __impatient__ (patient). She can’t wait five minutes for a bus!\nDon’t laugh at him! That’s __unkind__ (kind).')),
 S('vocabulary',propuski('Read the dialogue and choose the correct phrases.','Amy: __Guess what happened__ at the bus stop today!\nDan: What?\nAmy: I was running for the bus when I fell over.\nDan: __Poor you!__ Then what?\nAmy: A man stopped his car and helped me. It was my favourite singer!\nDan: __No way!__ Did you talk to him?\nAmy: Yes, I did. He gave me two tickets for his concert.\nDan: __Lucky you!__ Can I come with you?','choice',choices=[['So, what happened next','Then what happened'],['Lucky you!','Guess what!'],['Poor him!','Guess what!'],['Poor you!','How awful!']])),
 S('grammar',propuski('Complete the text. Write the verbs in the Past Simple.','Last Sunday Ella __went__ (go) to a street market with her dad. She __found__ (find) a stylish old jacket. It __didn’t have|did not have__ (not have) a belt, but the woman at the market __gave__ (give) her a red one for free! On Monday Ella __wore__ (wear) the jacket to school. Her friends __loved__ (love) it.')),
 S('grammar',kviz('Choose the correct form.',[('It ___ when we left the house, so we took an umbrella.',['is raining','was raining','rains'],1),('I was having a shower when the phone ___.',['rang','was ringing','rings'],0),('While they ___ in the forest, they saw a wolf.',['walk','are walking','were walking'],2),('The boys ___ when the teacher asked the question.',['weren’t listening','wasn’t listening','aren’t listening'],0),('She ___ her old boots because they were too small.',['didn’t wore','didn’t wear','wasn’t wear'],1)])),
 S('grammar',sostav('Put the words in order to make questions.',[('In a shop near my school.','Where|did|you|buy|that necklace?'),('A black cardigan and baggy jeans.','What|was|he|wearing|yesterday?'),('Yes, they did. They were in the same class.','Did|your parents|meet|at school?'),('No, they weren’t. They were waiting for a bus.','Were|they|waiting|for a taxi?')])),
 test_pismo('Write about a person you know.','<p>Write five or six sentences. Answer these questions:</p><ol><li>Who is this person?</li><li>What are his or her hair and eyes like?</li><li>What clothes does he or she usually wear?</li><li>What is he or she like? Use two or three adjectives.</li></ol>'),
 S('reading',kviz('Read the text and answer the questions.',[('What is Mr Grant like?',['impatient','patient','shy'],1),('What was Miss Long wearing?',['a spotted T-shirt','a smart jacket','a floral dress'],2),('Why wasn’t Freddie wearing smart clothes?',['He forgot about photo day.','He doesn’t like smart clothes.','His smart clothes were too tight.'],0),('What was Mr Grant doing when the dog ran into the garden?',['He was laughing.','He was counting.','He was sitting in the front row.'],1),('What is the school photo like?',['serious','sad','funny'],2)],material=READ1)),
 S('listening',kviz('LISTENING 🎧 Listen and choose the correct answers. You can listen more than once.',[('What was Sally wearing at the party?',['jeans','a striped dress','a floral dress'],1),('What colour is Sally’s hair now?',['brown','pink','blue'],2),('Who was reading when the party started?',['Sally','Paul','Oscar'],2),('What did Paul give Grandma?',['a necklace','a handbag','a bracelet'],1),('What was Grandma doing when the lights went out?',['cutting the cake','dancing','taking photos'],0)],audio='')),
 test_govorenie('Tell a story about a day when something went wrong.','<p>It can be a real story or not. Say five or six sentences. Answer these questions:</p><ol><li>Where were you and what were you doing?</li><li>What happened?</li><li>What did you do?</li><li>How did the story end?</li></ol>'),
 test_poka(1)]
KARTINKI = [
 ('belt', 'predmet', 'коричневый кожаный ремень с пряжкой, свёрнут кольцом'),
 ('handbag', 'predmet', 'маленькая красная женская сумочка с короткой ручкой'),
 ('tie', 'predmet', 'синий галстук, завязан узлом, лежит прямо'),
 ('bracelet', 'predmet', 'золотой браслет с голубыми камушками, круглый, крупно'),
 ('earrings', 'predmet', 'пара серебряных серёжек-подвесок, крупно'),
 ('ring', 'predmet', 'одно золотое кольцо с маленьким прозрачным камнем, крупно'),
 ('necklace', 'predmet', 'ожерелье из крупных разноцветных бусин на цепочке, лежит полукругом'),
 ('sandals', 'predmet', 'пара летних открытых кожаных сандалий'),
 ('tights', 'predmet', 'тёмно-синие плотные колготки со ступнями, разложены ровно, без человека'),
 ('plain', 'predmet', 'простая футболка, однотонная жёлтая, без узора'),
 ('striped', 'predmet', 'такая же по форме футболка в широкую бело-синюю горизонтальную полоску'),
 ('spotted', 'predmet', 'такая же по форме футболка красная в крупный белый горошек'),
 ('checked', 'predmet', 'такая же по форме футболка в красно-синюю клетку, как у рубашек'),
 ('floral', 'predmet', 'такая же по форме футболка белая с крупными цветами'),
 ('cardigan', 'predmet', 'вязаный зелёный кардиган на пуговицах, расстёгнут'),
 ('leggings', 'predmet', 'серые леггинсы без ступней, до щиколотки'),
 ('baggy', 'predmet', 'очень широкие мешковатые синие джинсы'),
 ('tight', 'predmet', 'очень узкие обтягивающие чёрные брюки'),
 ('smart', 'chelovek', 'мальчик в нарядном тёмном костюме, белой рубашке и галстуке, причёсан'),
 ('casual', 'chelovek', 'девочка в повседневной одежде: простая серая толстовка, джинсы, кроссовки'),
 ('stylish', 'chelovek', 'модная девочка, стильный образ: короткая яркая куртка, шарф, тёмные очки, уверенная поза'),
 ('slim', 'chelovek', 'стройный высокий молодой мужчина в простой футболке и джинсах'),
 ('well_built', 'chelovek', 'крепкий широкоплечий молодой мужчина с сильными руками в такой же простой футболке и джинсах'),
 ('ronnie', 'chelovek', 'грустный рыжий мальчик в одежде, которая ему СЛИШКОМ велика: длинные белые носки, белые кроссовки, мешковатые коричневые шорты, длинный чёрный ремень, большой синий расстёгнутый кардиган, под ним рубашка в сине-белую полоску, на шее очень длинный красный шарф до самого пола. Все эти вещи хорошо видны'),
 ('bald', 'portret', 'полностью лысый мужчина, без бороды и усов'),
 ('beard', 'portret', 'мужчина с густой бородой и обычными волосами'),
 ('moustache', 'portret', 'мужчина с пышными усами, БЕЗ бороды, с обычными волосами'),
 ('shaved_hair', 'portret', 'юноша с бритой головой: волосы сострижены почти под ноль, но короткий тёмный ёжик виден'),
 ('dyed_hair', 'portret', 'девушка с прямыми волосами, крашенными в ярко-бирюзовый цвет'),
 ('spiky_hair', 'portret', 'юноша с тёмными волосами, уложенными торчком вверх острыми прядями'),
 ('generous', 'chelovek', 'щедрая девочка делит свои конфеты и протягивает их двум друзьям'),
 ('polite', 'chelovek', 'вежливый мальчик придерживает дверь, пропускает женщину с сумками, она благодарно улыбается'),
 ('rude', 'chelovek', 'грубый мальчик показывает язык пожилому мужчине, тот возмущён'),
 ('selfish', 'chelovek', 'эгоистичный мальчик прижимает к себе всю большую коробку пиццы и отворачивается, рядом голодная девочка смотрит на пиццу'),
 ('serious', 'chelovek', 'серьёзная девочка без улыбки, в очках, руки сложены, рядом друг смеётся'),
 ('shy', 'chelovek', 'застенчивый мальчик стоит, опустив глаза, щёки красные, трогает рукав, девочка машет ему рукой'),
 ('talkative', 'chelovek', 'разговорчивая девочка без остановки говорит по телефону, машет рукой, над ней три пустых облачка речи, мальчик рядом устало подпёр щёку'),
 ('lazy', 'chelovek', 'ленивый мальчик лежит на диване с чипсами, вокруг немытая посуда'),
 ('hard_working', 'chelovek', 'трудолюбивая девочка пишет за столом, рядом высокая стопка книг и тетрадей, она сосредоточена'),
 ('unfriendly', 'chelovek', 'недружелюбный мальчик хмурится и отворачивается, скрестив руки, девочка протягивает ему руку для знакомства'),
 ('unkind', 'chelovek', 'недобрая девочка смеётся и показывает пальцем на мальчика, который уронил тетради и расстроен'),
 ('untidy', 'chelovek', 'неаккуратный мальчик: рубашка мятая и в пятнах, волосы растрёпаны, шнурки развязаны, вокруг разбросаны вещи'),
 ('disorganised', 'chelovek', 'неорганизованная девочка роется в переполненном рюкзаке, из него всё высыпается, она растеряна, в руке один кроссовок'),
 ('impolite', 'chelovek', 'невежливый мальчик разговаривает с полным ртом за столом, локти на столе, мама рядом недовольна'),
 ('impatient', 'chelovek', 'нетерпеливый мальчик в очереди топает ногой и смотрит на наручные часы без цифр, перед ним спокойно стоят двое'),
 ('friendly', 'chelovek', 'дружелюбная девочка широко улыбается и протягивает руку новенькому мальчику с рюкзаком, он рад'),
 ('kind', 'chelovek', 'добрый мальчик заклеивает пластырем коленку маленькой девочке, она улыбается'),
 ('funny', 'chelovek', 'смешной мальчик корчит рожицу с двумя карандашами за ушами, рядом две девочки хохочут'),
 ('gerry', 'portret', 'взрослый мужчина, полностью лысый, с густой коричневой бородой И усами'),
 ('lee', 'portret', 'юноша с бритой головой, короткий светлый ёжик, без бороды'),
 ('dave', 'portret', 'юноша с торчащими вверх волосами, крашенными в ярко-розовый цвет'),
 ('lisa', 'portret', 'девушка с короткими КУДРЯВЫМИ рыжими волосами'),
 ('philippa', 'portret', 'девушка с длинными ВОЛНИСТЫМИ каштановыми волосами'),
 ('gloria', 'portret', 'девушка с длинными совершенно ПРЯМЫМИ светлыми волосами'),
 ('boy_a', 'portret', 'мальчик со светло-русыми короткими волосами в зелёной куртке с капюшоном'),
 ('boy_b', 'portret', 'мальчик со СВЕТЛЫМИ волосами в КЛЕТЧАТОЙ бело-голубой рубашке, с рюкзаком'),
 ('boy_c', 'portret', 'мальчик с ТЁМНЫМИ короткими волосами в клетчатой зелёной рубашке'),
 ('girl_a', 'portret', 'девочка с КУДРЯВЫМИ РЫЖИМИ волосами в полосатой чёрно-белой кофте'),
 ('girl_b', 'portret', 'девочка с прямыми СВЕТЛЫМИ волосами в очках и клетчатой рубашке'),
 ('girl_c', 'portret', 'девочка с ПРЯМЫМИ ТЁМНЫМИ волосами в полосатой чёрно-белой кофте, серьёзная'),
 ('scene_margaret_emil', 'scena', 'Пара у входа в оперный театр, вечер, видны целиком. Женщина, светлые волосы собраны в пучок: чёрное платье, красный ремень, чёрные колготки, красные туфли, в руке красная сумочка. Мужчина с тёмными волосами: белая рубашка, красный галстук, серый пиджак, серые брюки, блестящие чёрные туфли'),
 ('scene_grandparents', 'scena', 'Трое в саду, видны целиком. Дедушка с лопатой: старая клетчатая рубашка, поверх синий кардиган, мешковатые коричневые брюки, старые чёрные сапоги. Бабушка: кофта в полоску, юбка в горошек, розовые кроссовки, весело улыбается. Девочка-подросток: серые леггинсы и кофта в цветочек'),
 ('scene_barbecue', 'scena', 'Семья во дворе, солнечный летний вечер. Мама отдыхает за столом с соком, НЕ готовит. Папа в фартуке стоит у дымящегося гриля с сосисками, ему жарко, он вытирает лоб. Сын и дочь-подростки сидят на краю бассейна, ноги в воде, НЕ плавают, оба в футболках и шортах. Рыжая собака спит на траве. Серый кот тянется лапой к сосиске на столе'),
 ('scene_paradise', 'scena', 'Тропический лес 150 лет назад, жарко, солнце. Один исследователь сидит и рисует в блокноте двух ярких райских птиц на ветке: одна птица поёт, другая смотрит на неё. Второй исследователь рядом только что проснулся и удивлён'),
 ('komiks_cake', 'komiks', 'Героиня во всех кадрах одна: девочка 13 лет, каштановый хвост, жёлтый свитер. 1. девочка на кухне ставит на стол красивый торт, только что из духовки; 2. девочка в другой комнате болтает по телефону и смеётся; 3. девочка вбежала на кухню и в ужасе: торт на полу, две собаки его едят, стол пустой; 4. девочка в кондитерской покупает другой торт, грустно смотрит в пустой кошелёк'),
]
if __name__ == '__main__': sohranit(globals())
