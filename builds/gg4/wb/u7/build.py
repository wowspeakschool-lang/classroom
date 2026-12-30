# -*- coding: utf-8 -*-
"""Go Getter 4, Unit 7 «Material world» - восемь домашек по рабочей тетради, стр. 66-73 (PDF 68-75).
Ключи: 7.8 - Answer key тетради (стр. 103), аудирование - скрипт записей (Audio 17 и 18), остальное выведено.
Тест уже собран и согласован отдельно: builds/gg4/u7/build.py, поэтому TEST = None.
Не взято: 7.1 упр. 1 (кроссворд, слова отработаны на слух), 7.5 упр. 2 п. 7 (ключ спорный),
примеры «The Mona Lisa was painted…» и «Glass is made of sand» (почти дословно стоят в тесте).
Изменено, чтобы не повторять тест: 7.2 упр. 4 п. 4 (Paper вместо Glass), 7.3 упр. 1 п. 6 (boxes вместо vase)."""
import sys; sys.path.insert(0, 'builds/gg4/wb')
from common import *
N = 7
U = 'gg4/u7/'
G = 'gg3/'
F = {  # слово: (перевод, картинка)
 'cotton': ('хлопок', U+'cotton'), 'glass': ('стекло', G+'u6/glass_wb'), 'gold': ('золото', U+'gold'),
 'leather': ('кожа (материал)', U+'leather'), 'metal': ('металл', G+'u6/pot_wb_v2'), 'paper': ('бумага', U+'paper'),
 'plastic': ('пластик', U+'plastic'), 'silver': ('серебро', U+'silver'), 'wood': ('дерево (материал)', U+'wood'),
 'wool': ('шерсть', U+'wool'),
 'hard': ('твёрдый', U+'hard'), 'soft': ('мягкий', U+'soft'), 'heavy': ('тяжёлый', U+'heavy'), 'light': ('лёгкий', U+'light'),
 'strong': ('прочный, крепкий', U+'strong'), 'shiny': ('блестящий', U+'shiny'), 'transparent': ('прозрачный', U+'transparent'),
 'natural': ('природный, натуральный', G+'u7/the_country'), 'man-made': ('созданный человеком, искусственный', G+'u7/city'),
 'compose': ('сочинять (музыку)', U+'compose'), 'design': ('проектировать, создавать дизайн', U+'design'),
 'discover': ('открывать, обнаруживать', U+'discover'), 'invent': ('изобретать', U+'invent'),
 'paint': ('писать красками', U+'paint'), 'produce': ('производить', U+'produce'),
 'create': ('создавать', U+'create'), 'an exhibition': ('выставка', U+'exhibition'), 'knit': ('вязать', U+'knit'),
 'raise money': ('собирать деньги на что-то', U+'raise_money'), 'colourful': ('разноцветный, яркий', U+'colourful'),
 'an everyday object': ('повседневный предмет', G+'u6/mug_wb'),
 'charge a battery': ('заряжать батарею', U+'charge'), 'download an app': ('скачать приложение', U+'download'),
 'upload a photo': ('загрузить фото в интернет', U+'upload'), 'connect to the Internet': ('подключиться к интернету', G+'u4/wifi_wb'),
 'switch on the light': ('включить свет', G+'u4/turn_on_wb'), 'switch off the light': ('выключить свет', G+'u4/turn_off_wb'),
 'click on an icon': ('нажать на значок', U+'click_on'),
 'turn up the volume': ('сделать громче', U+'turn_up'), 'turn down the volume': ('сделать тише', U+'turn_down'),
 'speed up': ('ускориться', U+'speed_up'), 'slow down': ('замедлиться', U+'slow_down'),
 'warm up': ('разогреть, согреться', U+'warm_up'), 'cool down': ('остыть, охладиться', U+'cool_down'),
 'a fitness tracker': ('фитнес-браслет', U+'fitness_tracker'), 'a robot vacuum cleaner': ('робот-пылесос', U+'robot_vacuum'),
}
def K(*w): return [(x,) + F[x] for x in w]

THINGS = ('<h3>Beautiful things!</h3><p><b>Metals</b></p>'
 '<p>Many metals are used to make beautiful jewellery, but shiny yellow gold is one of the most popular. 24-carat gold has no other metal in it and it isn’t changed by time. It is soft, so it is usually mixed with other metals to make it harder. These metals also change its colour, so you get yellow, white or ‘rose’ (pink) gold.</p>'
 '<p>Silver, the soft white metal, is also used in jewellery. Other beautiful things, including coins, vases, cups, knives and spoons, are made of gold and silver. In museums around the world, visitors can see wonderful gold and silver objects. Many of these were made for emperors, kings and queens.</p>'
 '<p><b>Glass</b></p>'
 '<p>Glass, this transparent man-made material, is used to make thousands of everyday objects such as drinking glasses, glasses for our eyes and mirrors. These simple objects are useful – and some are also beautiful. Other glass objects are not so simple, but they are very beautiful. The glassmakers of Murano in Venice, for example, are famous for making wonderful glass objects, including vases, bowls and lamps.</p>'
 '<p>In the past, coloured glass was used to make fantastic stained-glass windows. Glass is still used by architects today. There are even fountains made of glass!</p>')
BIGT = ('<h3>The Big T</h3>'
 '<p>I love my T-shirts and I wear them all the time. So, when were they invented?</p>'
 '<p>The first T-shirts were produced in 1904 as underwear. In 1905 sailors in the American Navy wore them under their uniforms. Later, farm workers started wearing them while they were doing their chores.</p>'
 '<p>T-shirts only became popular in the 1950s, when they were worn by actors like Marlon Brando and James Dean in popular films. By the 1970s, everyone had one or more T-shirts. They were usually made of cotton, polyester (a man-made material), or cotton with polyester.</p>'
 '<p>Today most people own T-shirts. The most popular colours are white, then black, dark blue and red. They can be plain, patterned or have an image on them. T-shirts are cheap and comfortable and that’s why they’re popular. Last year billions of T-shirts were sold worldwide!</p>')
BAGS = ('<h3>Beautiful bags!</h3>'
 '<p>1. People make <b>these beautiful bags</b> in Sri Lanka with natural materials. 2. They don’t use <b>chemicals</b> to make them. 3. They decorate <b>some of the bags</b> with dried flowers. 4. They don’t sell <b>the bags</b> in street markets. 5. They sell <b>the bags</b> in shops and even online. 6. They use <b>the money</b> to help the local people.</p>')

T2 = tablichka('Unit 7 · Present Simple Passive',
 vved('Говорим, что делают с предметом. Кто именно это делает, неважно или неизвестно.'),
 sr('Обычное предложение','Passive',[
  ('Пример', pr1('They print the posters here.','Они печатают плакаты здесь.'), pr2('The posters are printed here.','Плакаты печатают здесь.')),
  ('Как строится','кто + глагол + что','предмет + <b>is / are</b> + третья форма глагола')]),
 sov('is или are','<b>is</b>: один предмет или то, что не считаем (<b>water, milk, money</b>)<br><b>are</b>: несколько предметов'),
 sov('Третья форма','Правильный глагол: <b>-ed</b>, <b>print → printed</b><br><b>e</b> на конце: добавляем только <b>d</b>, <b>close → closed</b><br>согласная + <b>y</b>: <b>y</b> меняем на <b>i</b>, <b>carry → carried</b><br>Неправильный нужно запомнить: <b>speak → spoken</b>'),
 z('Нет и вопрос'),
 fr(('The word isn’t spelt correctly.','Слово написано неправильно.'),('Is English spoken here? — Yes, it is. / No, it isn’t.','Здесь говорят по-английски? — Да. / Нет.'),('How are these words spelt?','Как пишутся эти слова?')),
 oshibka(net_da('It is speak here','It is spoken here')))
T3 = tablichka('Unit 7 · Past Simple Passive',
 vved('Говорим, что сделали с предметом в прошлом.'),
 sr('Один предмет','Несколько предметов',[
  ('Как строится','<b>was</b> + третья форма глагола','<b>were</b> + третья форма глагола'),
  ('Да', pr1('The cup was broken.','Чашку разбили.'), pr2('The cups were broken.','Чашки разбили.')),
  ('Нет', pr1('The door wasn’t closed.','Дверь не закрыли.'), pr2('The doors weren’t closed.','Двери не закрыли.'))]),
 z('Вопрос и ответ'),
 fr(('Was the letter sent? — Yes, it was. / No, it wasn’t.','Письмо отправили? — Да. / Нет.'),('Why were the doors closed?','Почему двери закрыли?')),
 sov('Кто это сделал','Чтобы назвать, кто это сделал, ставим <b>by</b>: <b>The vase was broken by Pops.</b> Вазу разбил Попс.<br>В вопросе <b>by</b> стоит в конце: <b>Who was the vase broken by?</b> Кто разбил вазу?'),
 sov('Как пишем','<b>close → closed</b>: <b>e</b> на конце, добавляем только <b>d</b><br><b>play → played</b>: перед <b>y</b> гласная, <b>y</b> остаётся'),
 oshibka(net_da('The cups was broken','The cups were broken')))
T4 = tablichka('Unit 7 · Переспрашиваем и проверяем, всё ли понятно',
 vved('Послушай запись и повтори вслух.'),
 z('Ты не расслышал или не понял'),
 fr(('Sorry, can you say that again?','Извини, можешь сказать ещё раз?'),('Can you repeat that, please?','Можешь повторить, пожалуйста?'),('Could you explain, please?','Не мог бы ты объяснить, пожалуйста?'),('What do you mean?','Что ты имеешь в виду?')),
 z('Ты объясняешь и проверяешь, понял ли тебя друг'),
 fr(('Did you understand that?','Ты это понял?'),('Did you get that?','Понял? Уловил?'),('Are you following me?','Ты следишь за моей мыслью?')),
 sov('Как вежливее','<b>Could you…?</b> звучит вежливее, чем <b>Can you…?</b> Со взрослыми лучше говорить <b>Could you…?</b>'))
T7 = tablichka('Unit 7 · Рассказываем о вещи: раньше и сейчас',
 vved('Когда описываем вещь, <b>Passive</b> нужен в двух временах.'),
 sr('Раньше','Сейчас',[
  ('Как строится','<b>was / were</b> + третья форма','<b>is / are</b> + третья форма'),
  ('Пример', pr1('This bridge was built in 1890.','Этот мост построили в 1890 году.'), pr2('It is visited by a lot of tourists.','На него приезжает много туристов.')),
  ('Слова-подсказки','<b>in 1890</b>, <b>a hundred years ago</b>','<b>today</b>, <b>every day</b>')]),
 z('Что ставим после глагола'),
 fr(('It’s made of glass.','Сделано из стекла (материал).'),('It’s made in Japan.','Сделано в Японии (место).'),('It’s used by teachers.','Этим пользуются учителя (кто).'),('It’s used to open doors.','Этим открывают двери (для чего).')),
 oshibka(net_da('It was build','It was built'), net_da('They was opened','They were opened')))

UROKI = [
('Homework 1', [
 privet(0,'Unit 7 · Material world','Hi! Today we’re going to talk about the things around us. You’ll learn how to say what they are made of and what they are like.'),
 kartochki('Learn the words: materials. Tap a card to hear the word and see the translation.', K('cotton','glass','gold','leather','metal','paper','plastic','silver','wood','wool')),
 kartochki('Learn the words: describing things. Tap a card to hear the word and see the translation.', K('hard','soft','heavy','light','strong','shiny','transparent','natural','man-made')),
 pary('Match the pictures to the adjectives.', [('img:'+F[w][1], w) for w in ('light','transparent','hard','shiny','soft','heavy','strong')]),
 pary('Listen and match the words to the pictures.', [('tts:'+w,(w,F[w][1])) for w in ('cotton','plastic','wood','leather','glass','silver','paper','wool')]),
 pary('Match the two parts of the sentences.', [('Gold and silver …','are metals.'),('Glass is …','a man-made material.'),('We get wool …','from sheep and other animals.'),('Paper is made of …','wood.'),('Cotton is …','a natural material from a plant.'),('We make leather …','from the skins of animals.')]),
 kviz('The things we love: read and choose the correct word.', [
  ('Our dog loves sleeping on the sofa. It’s so ___!',['soft','strong','transparent'],0),
  ('Mum loves her suitcase because it’s ___. It’s easy to carry on holiday!',['transparent','heavy','light'],2),
  ('I know they’re bad for your teeth, but I love eating ___ sweets!',['strong','hard'],1),
  ('My sister’s favourite thing is her ___ new bike. She cleans it every day!',['soft','shiny','transparent'],1),
  ('My dad is a great cook. His favourite thing is his ___ soup pot. It weighs eight kilos!',['heavy','soft','light'],0),
  ('I keep my jewellery in a pretty glass box. It’s ___, so I don’t have to open it to see what’s inside.',['shiny','heavy','transparent'],2)]),
 gruppy('What are these things usually made of? Put them into groups.', [('metal',['a key','a coin','scissors']),('glass',['a mirror','a jam jar']),('paper',['a magazine','a newspaper','an envelope']),('cotton',['a T-shirt','jeans'])]),
 propuski('Complete the descriptions of the objects. The first and last letters are in brackets.','I have a small table made of glass and __metal__ (m…l) in my bedroom. It’s pretty, but the glass isn’t very __strong__ (s…g). It will break if I drop something heavy on it.\nThis ring was a present from my parents for my 15th birthday. It’s made of __gold__ (g…d). It’s __shiny__ (s…y) and it has a leaf pattern.\nThe old books with the __leather__ (l…r) covers are Grandad’s. The __paper__ (p…r) is yellow with age and it’s difficult to read the text.'),
 pismo('What are the things in your bedroom made of?','<p>Look at the things in your bedroom. Write about five things. Say what they are made of and what they are like: <b>heavy</b>, <b>light</b>, <b>soft</b>, <b>hard</b>, <b>shiny</b> …</p>','Example: things in the kitchen',['Our kitchen table is made of glass. It’s very heavy. The plates are made of plastic, so they’re light. Our frying pan is made of metal. It’s old and it isn’t shiny. The bread box is made of wood. It’s strong and it looks nice.']),
 poka(0,'Well done! Now you know what the things around you are made of. See you next time!')]),

('Homework 2', [
 privet(1,'Unit 7 · Present Simple Passive','Hi! Today we’re going to find out where things come from. You’ll learn how to say what is made, grown and sold in different countries.'),
 propuski('Remember the words 🔤 Complete the sentences. The first and last letters are in brackets.','This summer dress is light because it’s made of __cotton__ (c…n).\nCowboys often wear brown __leather__ (l…r) boots.\nThis lunch bag is __transparent__ (t…t). Everybody can see your sandwich!\nI can’t eat this old bread. It’s as __hard__ (h…d) as a rock!\nDad cleaned the car and now it’s really __shiny__ (s…y).'),
 tekst(T2),
 pary('Match the verbs to their third forms.', [('make','made'),('grow','grown'),('sell','sold'),('drink','drunk'),('find','found'),('write','written'),('feed','fed'),('eat','eaten')]),
 propuski('Choose is or are.','Tea __is__ grown in India.\nMany fashion magazines __are__ printed on shiny paper.\nWool __is__ used to make clothes such as cardigans and jackets.\nGold __is__ found in South Africa.\nMirrors __are__ made of glass.\nThese envelopes __are__ made of old newspapers.','choice',choices=[['are'],['is'],['are'],['are'],['is'],['is']]),
 propuski('Complete Bella’s description. Use the Present Simple Passive.','My mum has a café. She knows a lot about coffee! The coffee that she buys comes from South America. The coffee plants __are grown__ (grow) in Brazil. The coffee beans __are picked__ (pick) when they are fat and red. Then they __are dried__ (dry) in the sun or in a machine. They __are sold__ (sell) all over the world. My mum makes an order online and the coffee __is delivered__ (deliver) to the café. She sells a lot of coffee. British people love coffee: 55 million cups of coffee __are drunk__ (drink) in the UK every day!'),
 propuski('Complete the second sentence. Use the Present Simple Passive.','They clean the café every evening. → The café __is cleaned__ every evening.\nThey sell these T-shirts in online shops. → These T-shirts __are sold__ in online shops.\nWe celebrate St Andrew’s Day in Scotland. → St Andrew’s Day __is celebrated__ in Scotland.\nThey make very good cars in Germany. → Very good cars __are made__ in Germany.\nThey write a lot of emails every day. → A lot of emails __are written__ every day.\nHe feeds the animals early in the morning. → The animals __are fed__ early in the morning.'),
 propuski('Read the first sentence. Then complete the negative sentence and the question in the Present Simple Passive.','These plants are grown in warm countries.\nThey __aren’t grown|are not grown__ in cold countries. Where __are__ they __grown__?\nTigers are found in India.\nThey __aren’t found|are not found__ in Africa. __Are__ they __found__ in any other country?\nSt David’s Day is celebrated in Wales.\nIt __isn’t celebrated|is not celebrated__ in England or Scotland. When __is__ it __celebrated__?\nPaper is made of wood.\nIt __isn’t made|is not made__ of sand. How __is__ it __made__?'),
 propuski('Read the article. Then complete the same article in the Present Simple Passive.','1. These beautiful bags __are made__ in Sri Lanka with natural materials.\n2. Chemicals __aren’t used|are not used__ to make them.\n3. Some of the bags __are decorated__ with dried flowers.\n4. The bags __aren’t sold|are not sold__ in street markets.\n5. The bags __are sold__ in shops and even online.\n6. The money __is used__ to help the local people.',material=BAGS),
 govorenie('Talk about two things you use every day.','<p>Answer these questions about each thing:</p><ul><li>What is it?</li><li>What is it made of?</li><li>Where is it made?</li><li>Where is it sold?</li></ul>','My jeans are made of cotton. They are made in Turkey.'),
 poka(1,'Great job! Now you can explain where things come from. See you soon!')]),

('Homework 3', [
 privet(2,'Unit 7 · Past Simple Passive','Hi! Today we’re going to talk about famous paintings, buildings and inventions. You’ll learn how to say when they were made and who they were made by.'),
 propuski('Remember the words 🔤 Drag the words into the sentences.','There are a lot of trees here, so all the houses are made of __wood__.\nI wrote her address on a piece of __paper__.\nThis bag is very __strong__. You can carry twenty books in it!\nMy tent is really __light__. It only weighs one kilo.\nThe winner of the race got a __gold__ medal.','drag'),
 kartochki('Learn the words: making new things. Tap a card to hear the word and see the translation.', K('paint','compose','design','invent','discover','produce')),
 tekst(T3),
 propuski('Drag the verbs into the questions.','What kind of pictures does the artist __paint__?\nDoes this factory __produce__ good cars?\nWhat did the explorers __discover__ in the Himalayas?\nDid the guitarist __compose__ the music?\nWhat kind of machine did the scientist __invent__?\nDid a British architect __design__ that building?','drag'),
 sostav('Read the answers and put the words in order to make the questions.',[('Yes, they were. They were taken in Giza.','Were|the photos of the pyramids|taken|in Egypt?'),('No, it wasn’t. It was designed by an American.','Was|the museum|designed|by a Spanish architect?'),('It was finished in 1889.','When|was|the Eiffel Tower|finished?'),('They were lost because thieves stole them.','Why|were|the pharaoh’s treasures|lost?'),('Yes, it was. It was built in Rome.','Was|the Colosseum|built|in Italy?')]),
 propuski('Complete the sentences. Use the Past Simple Passive.','The painting __wasn’t sold|was not sold__ (not sell) for a lot of money. It was a cheap copy!\nThese old coins __were found__ (find) in an attic!\nThe houses __weren’t damaged|were not damaged__ (not damage) in the earthquake.\nThose operas __weren’t written|were not written__ (not write) by Mozart.\nThose beautiful boxes __were made__ (make) in Japan.\nThe Queen’s art collections __were destroyed__ (destroy) in the fire.'),
 propuski('Famous people quiz: complete the questions. Use the Past Simple Passive.','Who __was__ Guernica __painted__ (paint) by? — Pablo Picasso.\nWho __was__ the planet Uranus __discovered__ (discover) by? — William Herschel.\nWho __were__ Ford Model T cars __produced__ (produce) by? — Henry Ford.\nWho __were__ the operas The Magic Flute and The Marriage of Figaro __composed__ (compose) by? — Mozart.\nWho __was__ the Louvre Pyramid __designed__ (design) by? — I. M. Pei.'),
 propuski('Pops is telling Eva and Mac some interesting facts. Complete the second sentence. Use the Past Simple Passive and by.','Frank Gehry designed these buildings. → These buildings __were designed by__ Frank Gehry.\nA Japanese artist painted that vase. → That vase __was painted by__ a Japanese artist.\nLevi Strauss and Jacob Davis produced the first pair of jeans. → The first pair of jeans __was produced by__ Levi Strauss and Jacob Davis.\nAn Italian composer wrote these operas. → These operas __were written by__ an Italian composer.\nSome local children found the treasure. → The treasure __was found by__ some local children.\nIn 1911 Vincenzo Peruggia stole (steal – stole – stolen) the Mona Lisa. → The Mona Lisa __was stolen by__ Vincenzo Peruggia in 1911.'),
 govorenie('Talk about a famous building, painting, song or invention.','<p>Answer these questions:</p><ul><li>What is it?</li><li>When was it built, painted, composed or invented?</li><li>Who was it built, painted, composed or invented by?</li><li>Do you like it? Why?</li></ul>','The telephone was invented by Alexander Graham Bell. It was invented in 1876.'),
 poka(2,'Excellent! You can tell the story of famous things now. See you next time!')]),

('Homework 4', [
 privet(3,'Unit 7 · Did you get that?','Hi! Today we’re going to explain things and ask questions. You’ll learn what to say when you don’t understand something and how to check that your friend understands you.'),
 bukvy('Remember the words 🔤 Put the letters in the correct order.',[(F[w][0],w,F[w][1]) for w in ('plastic','leather','silver','soft','heavy')]),
 tekst(T4,trek(17)),
 gruppy('When do you say these phrases? Put them into groups.',[('You don’t understand something',['What do you mean?','Could you explain, please?','Can you repeat that, please?','Sorry, can you say that again?']),('You want to check that your friend understands',['Are you following me?','Did you get that?','Did you understand that?'])]),
 pary('Match the two parts of the questions.',[('Could','you repeat that, please?'),('Are you','following me?'),('What do','you mean?'),('Sorry, can you say','that again?'),('Can you','explain, please?')]),
 kviz('Read the dialogues and choose the correct answer.',[
  ('A: What time is the last bus home?<br>B: I think it leaves at 10.25.<br>A: ___',['Are you following me?','Did you get that?','Can you repeat the time, please?'],2),
  ('A: I can’t find my keys!<br>B: Use your phone to find them. Click on this icon and press ‘Find’. Your keyring will start ringing.<br>A: ___',['Did you get that?','Sorry, can you say that again?','Did you understand that?'],1),
  ('A: How can I check my grammar on the computer?<br>B: It’s easy! Use the F7 key on your keyboard. ___',['Did you understand that?','I’m not sure I understand.','Sorry, can you say that again?'],0),
  ('A: Ask Dave to go with you to buy your new laptop.<br>B: ___ Don’t you think I can buy a laptop on my own?<br>A: No, sorry! You don’t know anything about laptops, but Dave knows a lot!',['Are you following me?','What do you mean?','Did you get that?'],1)]),
 sostav('Put the words in order to make questions.',[('You don’t know how to play a new game.','Could|you|explain|the rules,|please?'),('You didn’t hear the end of the sentence.','Can|you|repeat|the last word,|please?'),('You want to check that your friend knows what to do.','Did|you|understand|the instructions?'),('Your friend says something strange about your plan.','What|do|you|mean|by that?')]),
 propuski('Read the dialogues and drag the phrases into the gaps.','A: Press the red button, then press the blue button twice. But don’t press the black one. __Did you get__ that?\nB: No, sorry. __Can you say__ that again, please?\n\nA: This isn’t a simple job and the instructions are difficult. __Are you__ following me?\nB: Not very well. Can you __explain__, please?\n\nA: Only older people can do this job.\nB: What __do you mean__? Why can’t I do it?\nA: Because you have to drive a car to do the job – and you’re too young to drive.','drag'),
 dialog('Look at the comic and put the dialogue in the correct order.',['Alex: Hey, Hannah! I need to phone Robbie. It’s urgent. What’s his number?','Hannah: Hi! I don’t have his number with me. You can find it in my black notebook – it’s in my bag. Did you get that?','Alex: Um, yes …, but there isn’t a black notebook in your bag.','Hannah: Well, if you can’t find my notebook, call Steve on 17661000352. He knows Robbie’s number.','Alex: Can you repeat Steve’s number, please? I heard only the 176.','Hannah: Sure I can! It’s 17661000352.','Alex: Thanks. I’ll speak to you later.'],U+'komiks_number'),
 govorenie('Explain how to do something on a phone or a computer.','<p>For example: how to send a photo, how to download an app or how to make a video. Say three or four steps. Use <b>First, … Then, … Finally, …</b></p><p>Check that your friend understands you. Use two questions from this homework.</p>','First, press the green button. Then write your name. Did you get that?'),
 poka(3,'Well done! Now you know what to say when you don’t understand something. See you soon!')]),

('Homework 5', [
 privet(0,'Unit 7 · Beautiful things','Hi! Today we’re going to read about gold, silver and glass. You’ll learn how to describe an unusual object from an exhibition.'),
 propuski('Remember the words 🔤 Look at the picture and write the missing letters.','tr__a__nsp__a__r__e__nt (прозрачный)\nc__o____t__t__o__n (хлопок)\nm__e__t__a__l (металл)\np__a__p__e__r (бумага)\ns__t__r__o__ng (прочный)',line_image=[F[w][1] for w in ('transparent','cotton','metal','paper','strong')]),
 kartochki('Learn the words: art and exhibitions. Tap a card to hear the word and see the translation.', K('create','an exhibition','knit','raise money','colourful','an everyday object')),
 pary('Listen and match the words to the pictures.',[('tts:'+w,(w,F[w][1])) for w in ('knit','an exhibition','colourful','create','an everyday object','raise money')]),
 kviz('Read the text and choose the correct answers.',[
  ('How many different metals does the text talk about?',['two','three','four'],0),
  ('What does the text say about some glass objects?',['They are simple and beautiful.','They are simple, so they aren’t beautiful.'],0),
  ('Why is gold usually mixed with other metals?',['to make it cheaper','to make it harder','to make it lighter'],1),
  ('Who were many of the gold and silver objects in museums made for?',['glassmakers','visitors','emperors, kings and queens'],2),
  ('What is Murano famous for?',['its gold jewellery','its glass objects','its silver coins'],1)],material=THINGS),
 kviz('Read the text again. True, false or doesn’t say?',[
  ('Gold and silver are the best metals for jewellery.',['True','False','Doesn’t say'],2),
  ('Time changes 24-carat gold.',['True','False','Doesn’t say'],1),
  ('‘Rose’ gold is gold mixed with another metal.',['True','False','Doesn’t say'],0),
  ('Silver is softer than gold.',['True','False','Doesn’t say'],2),
  ('Glass is only used to make simple, everyday objects.',['True','False','Doesn’t say'],1),
  ('Architects use glass today.',['True','False','Doesn’t say'],0)],material=THINGS),
 gruppy('What are these things made of in the text? Put them into groups.',[('gold and silver',['coins','knives','spoons']),('glass',['mirrors','bowls','lamps','fountains'])],material=THINGS),
 propuski('Read the email from Valerie, the president of the school Art Club. Drag the words into the gaps.','Hi!\nI’d like to ask you all to create unusual objects for an __exhibition__ at the end of term. We hope to sell the objects and __raise__ £300 to buy equipment for the Art Club. There are some great ideas on the Internet. For example, some people use wool to __knit__ covers for __everyday__ cups and mobile phones. They even make covers for trees and cars! These covers are very __colourful__: red, yellow, blue and green! It will be great if we can think of other clever ideas like this one!\nValerie','drag'),
 pismo('Write about an object from the Art Club exhibition.','<p>Read the information about the object:</p><p><b>Object:</b> a bird<br><b>Material:</b> wool<br><b>Maker:</b> Susan Brighton, 13<br><b>Price:</b> £9.00</p><p>Write four or five sentences. Answer these questions:</p><ul><li>What is it?</li><li>What is it made of?</li><li>Who was it made by?</li><li>How much does it cost?</li><li>Do you like it? Why?</li></ul>','Example: a different object',['This is an unusual lamp. It’s made of old plastic bottles. They are painted blue and green. The lamp was made by Peter Grant. He’s fourteen years old. It costs £12. I like it because it’s light and very colourful!']),
 poka(4,'Great! Now you can write about any object at an exhibition. See you next time!')]),

('Homework 6', [
 privet(1,'Unit 7 · Gadgets','Hi! Today we’re going to talk about gadgets. You’ll learn how to say what you do with your phone or computer and what your favourite gadget can do.'),
 vpisat('Mini-dictation 📝 Listen and write the word.',[dict(ok=['glass','a glass'],tts='glass'),dict(ok=['gold'],tts='gold'),dict(ok=['light','a light'],tts='light'),dict(ok=['wool'],tts='wool'),dict(ok=['shiny'],tts='shiny')]),
 kartochki('Learn the words: using gadgets. Tap a card to hear the words and see the translation.', K('charge a battery','download an app','upload a photo','connect to the Internet','click on an icon','switch on the light','switch off the light','turn up the volume','turn down the volume')),
 kartochki('Learn the words with up and down and two new gadgets. Tap a card to hear the words and see the translation.', K('speed up','slow down','warm up','cool down','a fitness tracker','a robot vacuum cleaner')),
 kviz('Two answers are correct and one is wrong. Find the WRONG answer.',[
  ('Please turn down ___.',['the TV','the volume','the mouse'],2),
  ('I need to charge ___. It’s dead.',['the battery','this app','my phone'],1),
  ('Save electricity! Switch off ___!',['to the Internet','the light','the TV'],0),
  ('Did you upload ___?',['the photographs','a mouse','the video'],1),
  ('I want to download ___.',['my battery','this app','some music'],0),
  ('I can’t connect to ___.',['the Internet','my computer','the volume'],2)]),
 kviz('LISTENING 🎧 Listen to Caitlin and Jeremy and choose the correct answers.',[
  ('Which gadget does Caitlin talk about?',['her smartwatch','her headphones','her fitness tracker'],2),
  ('Which gadget does Jeremy talk about?',['a robot vacuum cleaner','a smartphone','headphones'],0),
  ('Why are Caitlin and Jeremy at Caitlin’s house?',['They’re going to watch a film.','They’re doing a school project.','They’re cleaning the living room.'],1),
  ('Who gave Caitlin her gadget?',['her uncle','her parents','her aunt'],2),
  ('How often does Caitlin charge the battery?',['every day','once every five days','once a week'],1),
  ('What do Caitlin’s parents think about their fitness trackers?',['They love them.','They think they’re boring.','They never use them.'],0),
  ('What does Jeremy think about his parents’ gadget?',['It’s cool.','It’s boring.','It’s expensive.'],1),
  ('What can’t the robot clean?',['the floor','the carpet'],1)],audio=trek(18),skill='listening'),
 verno('LISTENING 🎧 Listen again. What can Caitlin’s gadget do? True or false?',[('It can connect to a computer.',True),('It can show how far someone walks.',True),('It can show how fast someone’s heart beats.',True),('It can show how much energy someone uses.',True),('It can receive text messages.',False),('It can send text messages.',False),('It can take photos.',False),('It can tell the time.',True)],audio=trek(18),skill='listening'),
 propuski('Drag the verbs into the sentences.','He’s driving too fast! He should __slow__ down or he’ll have an accident.\nIt was very hot this morning, but it is starting to __cool__ down now.\nMum made some soup earlier. We can __warm__ it up and have it for dinner.\nPlease __turn__ down that awful music! I’ve got a headache.\nYou should __speed__ up or you’ll be late for school.','drag'),
 propuski('Choose up or down.','The baby is sleeping. Turn the TV __down__, please.\nMy hands are cold. I need to warm them __up__.\nThe bus is coming! Speed __up__ or we’ll miss it!\nWe always walk slowly after a race to cool __down__.\nThere’s a school on this road, so cars should slow __down__ here.\nThe actors are speaking very quietly. Can you turn __up__ the sound?','choice',choices=[['up'],['down'],['down'],['up'],['up'],['down']]),
 govorenie('Talk about your favourite gadget.','<p>Answer these questions:</p><ul><li>What is it?</li><li>What can it do? What can’t it do?</li><li>How often do you charge it?</li><li>Why do you like it?</li></ul>','My mum’s favourite gadget is her tablet. She downloads books and reads them on the bus.'),
 poka(5,'Excellent! Now you can talk about any gadget. See you soon!')]),

('Homework 7', [
 privet(2,'Unit 7 · A popular product','Hi! Today we’re going to read about T-shirts and jeans. You’ll learn how to write about the history of a popular product.'),
 kviz('Mini-dictation 📝 Listen and choose the correct spelling.',[('',['silver','silvar','cilver'],0,'silver'),('',['hevy','heavey','heavy'],2,'heavy'),('',['mettal','metal','metall'],1,'metal'),('',['plastick','plastik','plastic'],2,'plastic'),('',['transparent','transperent','transparrent'],0,'transparent')]),
 tekst(T7),
 kviz('What do you know about T-shirts? Read the text and choose the correct answers.',[
  ('The first T-shirts were produced in ___.',['1804','1904','1950'],1),
  ('T-shirts were originally worn as underwear by ___.',['farmers','sailors','actors'],1),
  ('T-shirts became popular because they were worn by ___.',['actors in popular films','famous athletes','farm workers'],0),
  ('The most popular colour for T-shirts is ___.',['blue','black','white'],2),
  ('___ of T-shirts are sold every year.',['Millions','Billions'],1)],material=BIGT),
 gruppy('Plan your own text about a product. Put the questions into three parts.',[('1. Introduction',['What is the product that you like?','How and why do you use it?']),('2. History',['When was it first produced?','Who was it used by in the past?','When did it become popular?']),('3. Conclusion',['Why is it popular today?','How many items are sold every year?'])]),
 propuski('Did you know that? Read about jeans and choose the correct word.','When were jeans first __invented__?\nThe first jeans were __produced__ by Jacob W. Davis and Levi Strauss. They were __made__ of a material called ‘denim’ and they were __designed__ for men who worked in dirty or outdoor jobs.\nJeans __became__ popular as street fashion in the 1950s. By the 1970s, most young people had a pair.\nToday, they are __worn__ by people of all ages. More than a billion pairs of jeans are __sold__ every year.','choice',choices=[['became'],['bought'],['designed'],['used'],['been'],['wear'],['invented']]),
 sostav('Put the words in order to make sentences and questions about products.',[('','My trainers|are|made|of leather.'),('','This gadget|is used|to take|photos.'),('','When|was|the skateboard|invented?'),('','These watches|are|sold|all over the world.'),('','What|is|your phone|used for?')]),
 propuski('Complete the text about Lego. Use the Present Simple Passive or the Past Simple Passive.','I’ve got hundreds of Lego bricks and I love building things with them. So, where do they come from?\nThe first plastic Lego bricks __were produced__ (produce) in Denmark in 1949. In the 1930s, the company’s toys __were made__ (make) of wood.\nToday the bricks __are made__ (make) of strong plastic. They __are sold__ (sell) all over the world and they __are used__ (use) by children and adults. Every year new models __are designed__ (design) and millions of people buy them!'),
 pismo('Write about a popular product.','<p>Choose something you like or use: trainers, headphones, chocolate, a skateboard, an umbrella … Write three short paragraphs. The questions will help you.</p><p><b>1.</b> What is the product? How and why do you use it? Ask a question you are going to answer later.</p><p><b>2.</b> When was it produced? What was it used for? Who was it used by? What was it made of? When did it become popular?</p><p><b>3.</b> Do many people use it today? Why is it popular?</p>','Example: the ballpoint pen',['I write with a ballpoint pen every day at school. So, who was it invented by?','The modern ballpoint pen was invented by László Bíró in the 1930s. In the 1940s it was used by British pilots. The first pens were made of metal. They became popular in the 1950s, when cheap plastic pens were produced.','Today ballpoint pens are used all over the world. They’re cheap, light and easy to carry. That’s why billions of pens are sold every year!']),
 poka(0,'Well done! Your text about a product is ready. See you next time!')]),

('Homework 8', [
 privet(3,'Unit 7 · Check yourself!','Hi! Today we’re going to revise the whole unit: materials, gadgets, the passive and useful questions. You’ll see what you already know well.'),
 vpisat('Mini-dictation 📝 Look at the picture and write the word.',[dict(ru='стекло',ok=['glass','a glass'],im=F['glass'][1]),dict(ru='мягкий',ok=['soft'],im=F['soft'][1]),dict(ru='шерсть',ok=['wool'],im=F['wool'][1]),dict(ru='твёрдый',ok=['hard'],im=F['hard'][1]),dict(ru='дерево (материал)',ok=['wood'],im=F['wood'][1])]),
 propuski('Complete the sentences with materials and adjectives. The first and last letters are in brackets.','Jeans and T-shirts are usually made of __cotton__ (c…n).\nGold isn’t a hard __metal|material__ (m…l). It’s quite soft.\nGlass is used to make windows because it’s __transparent__ (t…t).\nAre all kinds of paper made of __wood__ (w…d)?\nLight plastic, not __heavy__ (h…y) plastic, is used to make many children’s toys.\nSilver is beautiful and __shiny__ (s…y), and it’s used to make necklaces and earrings.'),
 propuski('Drag the verbs into the sentences.','The American artist James Whistler __painted__ a famous portrait of his mother.\nThe wheel was __invented__ by the people of Mesopotamia around 3500 BC.\nIn 1781 William Herschel __discovered__ the seventh planet, Uranus.\nI __uploaded__ my holiday photos to my blog.\nLudwig van Beethoven __composed__ lots of music, but only one opera: Fidelio.\nI couldn’t hear what the actors were saying on TV, so I __turned up__ the volume.','drag'),
 kviz('Choose the correct short answer.',[
  ('A: Was the bridge built by a French company?<br>B: ___ It was built by a German one.',['No, it didn’t.','No, it wasn’t.','No, it isn’t.'],1),
  ('A: Were the songs composed in London?<br>B: ___ They were composed in 1965.',['Yes, they were.','Yes, they did.','Yes, they are.'],0),
  ('A: Was the lamp made by hand?<br>B: ___ It was made by my uncle.',['Yes, it did.','Yes, it is.','Yes, it was.'],2),
  ('A: Are these bags made of leather?<br>B: ___ They are made of plastic.',['No, they don’t.','No, they aren’t.','No, they weren’t.'],1),
  ('A: Is this phone sold online?<br>B: ___ It’s sold in shops too.',['Yes, it is.','Yes, it does.','Yes, it was.'],0)]),
 propuski('Complete the sentences and questions. Use the Present Simple Passive.','Rivers __are polluted__ (pollute) by dangerous chemicals.\nCoffee __is grown__ (grow) in Brazil.\nThese uniforms __aren’t worn|are not worn__ (not wear) by police officers.\n__Is Halloween celebrated__ (Halloween / celebrate) all over the world?\nNewspapers and magazines __are sold__ (sell) at the newsagent’s.\nWhere __are spider monkeys found__ (spider monkeys / find)?'),
 propuski('Complete the second sentence. Use the Past Simple Passive and by.','A French chef cooked the meal. → The meal __was cooked by__ a French chef.\nA rich woman bought the necklace. → The necklace __was bought by__ a rich woman.\nThe fire destroyed some valuable objects. → Some valuable objects __were destroyed by__ the fire.\nThe boy didn’t break the window. → The window __wasn’t broken by|was not broken by__ the boy.\nThe earthquake damaged the buildings. → The buildings __were damaged by__ the earthquake.\nA Japanese emperor didn’t own the vase. → The vase __wasn’t owned by|was not owned by__ a Japanese emperor.'),
 propuski('Complete the dialogues. The first and last letters are in brackets.','A: The bus leaves at 6.45 from Green Street.\nB: __Sorry__ (S…y), can you say that again?\nA: It leaves at 6.45 from Green Street. Did you __get__ (g…t) that?\nB: Yes, I did, thanks!\n\nA: Click on the app and then download it.\nB: What do you __mean__ (m…n)? Could you __explain__ (e…n), please?\nA: Sorry, that’s not right. First you download the app and then you can click on it.\n\nA: Are you __following__ (f…g) me? This is very important!\nB: No, sorry. Can you __repeat__ (r…t) that, please?\nA: Yes, of course! Why don’t you write it down?'),
 govorenie('What is it? Describe an object, but don’t say its name.','<p>Choose something from your school bag or your room. Say four or five sentences. Your teacher will guess what it is!</p><ul><li>What is it made of?</li><li>What is it like? (heavy, light, hard, soft, shiny …)</li><li>What is it used for?</li><li>Where can you buy it?</li></ul>','It’s made of metal and plastic. It’s used to cut paper.'),
 poka(1,'Congratulations! You’ve finished Unit 7. Good luck with the test!')]),
]
TEST = None  # собран и согласован: builds/gg4/u7/build.py
KARTINKI = [
 ('wood', 'predmet', 'дерево как МАТЕРИАЛ: три ровные светлые доски и распиленное бревно с кольцами на срезе, без живого дерева и листьев'),
 ('warm_up', 'chelovek', 'СОГРЕТЬСЯ: девочка-подросток пришла с мороза, в шапке и шарфе со снежинками, завернулась в толстый плед и греет ладони у камина с огнём, рядом кружка горячего какао с паром. Пара к картинке cool_down'),
 ('cotton','predmet','веточка хлопка с пятью раскрытыми белыми пушистыми коробочками, крупно; рядом свёрнутый белый хлопковый лоскут ткани'),
 ('paper','predmet','бумажный кораблик-оригами из зелёной бумаги, под ним стопка чистых белых листов бумаги; видно, что это бумага: сгибы, уголки'),
 ('hard','chelovek','ТВЁРДЫЙ: мальчик-подросток пробует раскусить большой круглый полосатый леденец и морщится, держась за щёку; леденец целый, на нём ни трещинки, от зубов отлетают чёрточки удара'),
 ('soft','chelovek','МЯГКИЙ: девочка-подросток с довольной улыбкой прижимается щекой к огромной пушистой подушке, щека и руки глубоко утопают в ней'),
 ('heavy','chelovek','ТЯЖЁЛЫЙ: мальчик-подросток в жёлтой футболке двумя руками еле отрывает от земли большой синий чемодан, согнулся, лицо напряжено, капли пота. Пара к картинке light: тот же мальчик и тот же чемодан'),
 ('light','chelovek','ЛЁГКИЙ: тот же мальчик в жёлтой футболке; тот же большой синий чемодан сам висит в воздухе на трёх воздушных шариках, мальчик лишь придерживает его за ручку двумя пальцами и улыбается, рядом парит пёрышко'),
 ('strong','chelovek','ПРОЧНЫЙ: на одном небольшом деревянном стуле стоят сразу трое смеющихся подростков, обнявшись, стул совершенно целый, ножки не гнутся'),
 ('shiny','predmet','БЛЕСТЯЩИЙ: новый красный велосипед, начищенный до зеркального блеска, на раме и руле яркие блики-звёздочки, рядом тряпочка для полировки'),
 ('transparent','chelovek','ПРОЗРАЧНЫЙ: девочка-подросток стоит под полностью прозрачным зонтом-куполом, сквозь него ясно видно её лицо и волосы, по зонту стекают капли дождя'),
 ('compose','chelovek','СОЧИНЯТЬ МУЗЫКУ: девушка сидит за пианино, одна рука на клавишах, другой пишет ноты карандашом на нотном листе, над головой несколько нот'),
 ('design','chelovek','ПРОЕКТИРОВАТЬ: женщина-архитектор за столом рисует карандашом и линейкой чертёж дома, рядом на столе маленький белый макет этого же дома'),
 ('discover','chelovek','ОТКРЫВАТЬ, ОБНАРУЖИВАТЬ: исследователь в шляпе с фонариком в руке раздвинул лианы и с восторгом видит за ними древний каменный храм'),
 ('invent','chelovek','ИЗОБРЕТАТЬ: учёный в белом халате и защитных очках радостно показывает необычную машину собственной сборки с шестерёнками, пружинами и лампочками, в руке отвёртка'),
 ('paint','chelovek','ПИСАТЬ КРАСКАМИ: юноша-художник с кистью и палитрой в руках пишет на мольберте картину с горами и озером'),
 ('produce','predmet','ПРОИЗВОДИТЬ: заводской конвейер, по нему едут три одинаковых красных автомобиля, два робота-манипулятора собирают их; без людей'),
 ('create','chelovek','СОЗДАВАТЬ: мальчик-подросток лепит руками из глины необычную вазу в форме рыбы, на столе инструменты и комок глины, руки испачканы глиной'),
 ('exhibition','chelovek','ВЫСТАВКА: зал с тремя белыми подставками, на них необычные поделки (ваза, вязаная птица, лампа), двое подростков и взрослая женщина стоят и рассматривают их'),
 ('knit','chelovek','ВЯЗАТЬ: девочка-подросток сидит и вяжет спицами длинный оранжевый шарф, на коленях клубок; обе спицы и петли хорошо видны'),
 ('raise_money','chelovek','СОБИРАТЬ ДЕНЬГИ НА ДОБРОЕ ДЕЛО: двое подростков за столиком с домашними кексами и поделками, перед ними прозрачная банка, полная монет и купюр, женщина опускает в неё монету; на банке нарисовано сердечко, надписей нет'),
 ('colourful','predmet','РАЗНОЦВЕТНЫЙ: вязаный свитер в яркие полосы всех цветов радуги, разложен ровно, без человека'),
 ('charge','predmet','ЗАРЯЖАТЬ: смартфон подключён кабелем к розетке, на экране крупный значок батареи, заполненной зелёным наполовину, и маленькая молния; цифр нет'),
 ('download','predmet','СКАЧАТЬ: вверху голубое облако, внизу смартфон; из облака в смартфон идёт большая зелёная стрелка ВНИЗ, на стрелке яркий квадратный значок приложения с рисунком звёздочки. Пара к картинке upload'),
 ('upload','predmet','ЗАГРУЗИТЬ В ИНТЕРНЕТ: внизу тот же смартфон, вверху то же облако; из смартфона в облако идёт большая оранжевая стрелка ВВЕРХ, на стрелке фотография с пляжем в белой рамке'),
 ('click_on','predmet','НАЖАТЬ НА ЗНАЧОК: монитор компьютера с тремя крупными цветными значками без букв (облако, нота, конверт), белая стрелка-курсор стоит на ноте, вокруг неё чёрточки щелчка; перед монитором рука на компьютерной мыши'),
 ('turn_up','predmet','СДЕЛАТЬ ГРОМЧЕ: рука крутит круглую ручку громкости на чёрной колонке, из колонки идут большие широкие звуковые волны, рядом крупная красная стрелка ВВЕРХ. Пара к картинке turn_down'),
 ('turn_down','predmet','СДЕЛАТЬ ТИШЕ: та же рука крутит ту же ручку на той же чёрной колонке, из колонки идёт одна маленькая слабая волна, рядом крупная синяя стрелка ВНИЗ'),
 ('fitness_tracker','predmet','фитнес-браслет: узкий красный силиконовый ремешок с маленьким тонким экраном, на экране только значок сердца; НЕ умные часы с большим экраном, без цифр'),
 ('robot_vacuum','predmet','робот-пылесос: плоский круглый чёрный диск на светлом деревянном полу, за ним чистая дорожка, перед ним крошки'),
 ('speed_up','chelovek','УСКОРИТЬСЯ: мальчик в шлеме на синем велосипеде мчится очень быстро, наклонился вперёд, за ним длинные линии скорости, волосы и куртка развеваются. Пара к картинке slow_down'),
 ('slow_down','chelovek','ЗАМЕДЛИТЬСЯ: тот же мальчик в шлеме на том же синем велосипеде едет медленно, сидит прямо и нажимает на тормоз, перед ним по дорожке идут утка и три утёнка; линий скорости нет'),
 ('cool_down','chelovek','ОСТЫТЬ, ОХЛАДИТЬСЯ: раскрасневшаяся девочка в спортивной одежде сидит перед вентилятором, волосы развеваются, в руке стакан воды со льдом, на шее полотенце, ей приятно и прохладно'),
 ('komiks_number','komiks','Герои во всех кадрах одни и те же: мальчик 13 лет, каштановые волосы, голубой свитер, он ДОМА; Ханна, девочка 14 лет, рыжий хвост, жёлтая кофта, она НА УЛИЦЕ. Они говорят по телефону. 1. мальчик в гостиной, взволнован, звонит по телефону, рядом на полу закрытая оранжевая сумка; 2. Ханна на шумной улице у жёлтого такси, прижимает телефон к одному уху, другое ухо закрывает рукой, рассказывает; 3. мальчик вытряхнул всё из оранжевой сумки, на ковре лежат шарф, книга с синей обложкой, карандаш, чёрного блокнота нет, он растерянно разводит рукой с телефоном у уха; 4. мальчик держит телефон у уха и записывает на листок, облегчённо улыбается; на листке только закорючки, без цифр'),
]
if __name__ == '__main__': sohranit(globals())
