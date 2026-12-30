# -*- coding: utf-8 -*-
"""Go Getter 4, Unit 5 «Don’t stop the music!» - восемь домашек по рабочей тетради, стр. 46-53 (PDF 48-55), и тест.
Ключи: 5.8 - Answer key тетради (стр. 103), аудирование - скрипт записей (Audio 12 и 13), остальное выведено.
Изменено против тетради:
- 5.1 упр. 1 (стиль музыки по рисунку) - стиль узнаём по описанию: рисунков на десять стилей не хватает;
- 5.3 упр. 5 - criminals стоит в тексте: criminals и thieves подходят в оба пропуска;
- 5.4 упр. 3 и 5.8 упр. 5 - выбор из списка: I’m going и I can’t wait в общем наборе меняются местами."""
import sys; sys.path.insert(0, 'builds/gg4/wb')
from common import *
N = 5
U = 'gg4/u5/'
F = {  # слово: (перевод, картинка)
 'cello': ('виолончель', U+'cello'), 'electric guitar': ('электрогитара', U+'electric_guitar'), 'flute': ('флейта', U+'flute'),
 'keyboards': ('клавишные, синтезатор', U+'keyboards'), 'saxophone': ('саксофон', U+'saxophone'),
 'trumpet': ('труба', U+'trumpet'), 'violin': ('скрипка', U+'violin'),
 'classical': ('классическая (музыка)', U+'classical'), 'folk': ('народная (музыка), фолк', U+'folk'),
 'Latin': ('латиноамериканская (музыка)', U+'latin'), 'techno': ('техно', U+'techno'), 'hip hop': ('хип-хоп', U+'hip_hop'),
 'rock': ('рок', 'mvu_13plus/fut_band'), 'pop': ('поп-музыка', U+'pop'), 'jazz': ('джаз', U+'jazz'), 'punk': ('панк-рок', U+'punk'), 'heavy metal': ('хеви-метал, тяжёлый рок', U+'heavy_metal'),
 'drums': ('барабаны', U+'drums'), 'piano': ('пианино, рояль', U+'piano'),
 'practise an instrument': ('репетировать, упражняться в игре на инструменте', U+'practise'),
 'have an audition': ('проходить прослушивание', U+'audition'), 'join a band': ('вступить в группу', U+'join_band'),
 'give a concert': ('дать концерт', U+'concert'), 'record an album': ('записать альбом', U+'record_album'),
 'go on a world tour': ('поехать в мировое турне', U+'world_tour'), 'sign autographs': ('раздавать автографы', U+'autographs'),
 'compose songs': ('сочинять песни', U+'compose'),
 'a robbery': ('ограбление', U+'robbery'), 'a thief': ('вор (много воров: thieves)', U+'thief'),
 'a criminal': ('преступник', U+'criminal'), 'a detective': ('детектив, следователь', U+'detective'),
 'fingerprints': ('отпечатки пальцев', U+'fingerprints'), 'footprints': ('следы ног', U+'footprints'),
 'a witness': ('свидетель', U+'witness'),
 'confidence': ('уверенность в себе', U+'confidence'), 'determination': ('решительность, упорство', U+'determination'),
 'good looks': ('привлекательная внешность', U+'good_looks'), 'hard work': ('упорный труд', U+'hard_work'),
 'intelligence': ('ум', U+'intelligence'), 'style': ('стиль', U+'style'), 'talent': ('талант', U+'talent'),
}
def poryadok(title, stroki, material):
    b = dialog(title, stroki); b[1]['material'] = material; return b
def K(*w): return [(x,) + F[x] for x in w]
T = 'Tap a card to hear the word and see the translation.'
JOEY = ('<h3>A Musical Star</h3>'
 '<p>Joey Alexander <b>looks like</b> other teen boys his age. He enjoys the same kinds of things too: swimming, tennis and video games. But Joey is different: he is an amazing musician.</p>'
 '<p><b>A</b> Joey was born in 2003 on the Indonesian island of Bali. He comes from a musical family: his aunt is a rock singer and his father is a jazz fan who plays the piano and the guitar. Joey was very young when he started listening to his dad’s <b>collection</b> of jazz albums and he was only six when he learnt how to play a small keyboard. His father often took him to jazz clubs and at the age of eight he was playing the piano with <b>professional</b> musicians.</p>'
 '<p><b>B</b> One day, Wynton Marsalis, a famous trumpet player, saw Joey on YouTube. He thought Joey was talented and invited him to perform in a concert in New York. Joey’s parents wanted Joey to <b>develop</b> his talent, so in 2014 the family moved to New York.</p>'
 '<p><b>C</b> The next year, Joey recorded his first jazz album, <i>My Favourite Things</i>, and in 2016 he recorded <i>Countdown</i>, his second album. He didn’t only play the piano on these albums; he wrote some of the songs on them as well. So, what is Joey going to do in the future? He isn’t sure. He’s still young, but he hopes he will continue to perform and compose music. Let’s wait and see.</p>')
SHOW = ('<p><b>8.30 p.m. Young and Talented</b></p><p>Don’t miss the final of this popular talent show. Four young people are going to give the best performance they can tonight, but who will be the lucky winner?</p>'
 '<p>The four musicians: Gary, Sophie, Louis and Anna.</p>')
PHOENIX = '<p><b>Phoenix Music Festival</b><br>Can you sing or play a musical instrument? Have an audition and take part in the festival this summer! Make lifelong friends with other musicians!</p>'
BRENT = '<p><b>Brent Youth Orchestra</b><br>Do you love classical music? Do you play a musical instrument? Are you free at weekends? We’re looking for talented musicians to join our orchestra.<br>Email: Joanna Lockwood</p>'
MEGAN = ('<h3>Three advertisements</h3><p><b>Stars of the Future</b><br>Take part in the new talent show! Play or sing in front of a great audience! Have an amazing experience! The winner will record an album with Golden Records!</p>' + PHOENIX + BRENT +
 '<h3>Megan’s email</h3><p>Dear Sir/Madam,</p><p>I play the flute and I am writing to find out more about the talent show.</p>'
 '<p>I would be grateful if you could answer a few questions. Firstly, how old do you have to be to take part in the show? I am fourteen years old. Will my parents need to agree? Secondly, when will the talent show start and when will it finish? I am asking because I also have to study every day. Will the show be on TV late at night? Lastly, where is the place? I live in a village in Wales and it won’t be easy for me to travel very far.</p>'
 '<p>I look forward to hearing from you.</p><p>Yours faithfully,<br>Megan Jones</p>')

T2 = tablichka('Unit 5 · be going to и will',
 vved('Обе формы говорят о будущем.'),
 sr('be going to','will',[
  ('Когда говорим','План: мы уже решили.','Прогноз: мы так думаем.'),
  ('Как строится','<b>am / is / are + going to</b> + глагол','<b>will</b> + глагол'),
  ('Да', pr1('We’re going to play two new songs.','Мы собираемся сыграть две новые песни.'), pr2('People will love your songs.','Людям понравятся твои песни.')),
  ('Нет', pr1('Ben isn’t going to dance.','Бен не собирается танцевать.'), pr2('They won’t be late.','Они не опоздают.')),
  ('Вопрос', pr1('Is Dad going to sing?','Папа собирается петь?'), pr2('Will Mum help us?','Мама нам поможет?'))]),
 sov('Короткий ответ','Оставляем только <b>am / is / are</b> или <b>will</b>:<br><b>Is Dad…? — Yes, he is. / No, he isn’t.</b><br><b>Are you…? — No, I’m not.</b><br><b>Will Mum…? — Yes, she will. / No, she won’t.</b><br>После <b>Yes</b> не сокращаем.'),
 mk('I think (думаю)','I hope (надеюсь)','I’m sure (уверен)','I bet (спорим, что)','maybe (может быть)').replace('Слова-подсказки','Слова-подсказки для will'),
 oshibka(net_da('We going to dance','We’re going to dance')))
T3 = tablichka('Unit 5 · who, which, that, where',
 vved('Эти слова помогают объяснить, о каком человеке, предмете или месте мы говорим. По-русски это «который» и «где».'),
 tabl(['О чём говорим','Слово','Пример'],[
  ['человек','<b>who</b> или <b>that</b>', pr1('The boy who plays the drums is my cousin.','Мальчик, который играет на барабанах, мой двоюродный брат.')],
  ['предмет','<b>which</b> или <b>that</b>', pr1('This is the song which I wrote.','Это песня, которую я написал.')],
  ['место, где что-то происходит','<b>where</b>', pr1('This is the school where my mum works.','Это школа, где работает моя мама.')]],(26,20,54)),
 sov('Как не ошибиться','Подходит «где»? Берём <b>where</b>.<br>Подходит «который, которая, которую»? Смотрим, о ком речь: человек — <b>who</b>, предмет — <b>which</b>. Слово <b>that</b> заменяет и <b>who</b>, и <b>which</b>, но не <b>where</b>.'),
 oshibka(net_da('the girl who she sings','the girl who sings'), net_da('the book who I read','the book which I read')))
T4 = tablichka('Unit 5 · Говорим о планах',
 vved('Послушай запись и повтори вслух.'),
 z('Спрашиваем о планах'),
 fr(('What are you up to in the holidays?','Чем займёшься на каникулах?'),('Have you got any plans for the weekend?','У тебя есть планы на выходные?'),('What are your plans for Saturday?','Какие у тебя планы на субботу?')),
 z('Рассказываем о своих планах'),
 fr(('I’m going to stay with friends.','Я собираюсь погостить у друзей.'),('I can’t wait to see my cousins.','Жду не дождусь встречи с двоюродными братьями и сёстрами.'),('I’m really looking forward to it.','Я очень этого жду.'),('I’m really looking forward to visiting Manchester.','Я очень жду поездки в Манчестер.')),
 z('Отвечаем другу'),
 fr(('That sounds amazing / great / like fun.','Звучит потрясающе / отлично / весело.'),('Lucky you!','Везёт тебе!')),
 sov('Что идёт дальше','<b>I can’t wait to</b> + глагол: <b>to see</b><br><b>I’m looking forward to</b> + предмет или глагол с <b>-ing</b>: <b>to the party, to visiting</b>'))
T7 = tablichka('Unit 5 · Официальное письмо',
 vved('Так пишем человеку, которого не знаем: организатору конкурса, директору лагеря.'),
 sr('Знаем фамилию','Не знаем фамилию',[
  ('Начало','<b>Dear Mr Hall,</b> (мужчина)<br><b>Dear Mrs Hall,</b> или <b>Dear Ms Hall,</b> (женщина; <b>Mrs</b>, если замужем, <b>Ms</b>, если не знаем)','<b>Dear Sir/Madam,</b><br>или <b>Dear Sir,</b> <b>Dear Madam,</b>'),
  ('Конец','<b>Yours sincerely,</b> и своё имя с фамилией','<b>Yours faithfully,</b> и своё имя с фамилией')]),
 z('Другу и официально'),
 tabl(['Другу','Официально'],[
  ['<b>I’m writing…</b>','<b>I am writing…</b> (полная форма)'],
  ['<b>Tell me about the camp.</b>','<b>I would like to know more about the camp.</b><br>Я хотел бы узнать больше о лагере.'],
  ['<b>Thanks!</b>','<b>Thank you for your help.</b>']],(42,58)),
 sov('Если вопросов несколько','<b>Firstly,</b> во-первых<br><b>Secondly,</b> во-вторых<br><b>Lastly,</b> и последнее'))

UROKI = [
('Homework 1', [
 privet(0,'Unit 5 · Don’t stop the music!','Hi! Today we’re going to talk about music and musicians. You’ll learn how to name instruments and types of music and say what musicians do.'),
 kartochki('Learn the words: musical instruments. '+T, K('cello','violin','electric guitar','keyboards','piano','drums','flute','trumpet','saxophone')),
 kartochki('Learn the words: types of music. '+T, K('classical','jazz','folk','Latin','pop','rock','heavy metal','punk','techno','hip hop')),
 kartochki('Learn the words: a musician’s life. '+T, K('practise an instrument','have an audition','join a band','give a concert','record an album','go on a world tour','sign autographs','compose songs')),
 pary('Listen and match the words to the pictures.',[('tts:'+w,(w,F[w][1])) for w in ('trumpet','cello','keyboards','flute','electric guitar','saxophone','violin')]),
 kviz('What type of music is it? Read and choose the correct answer.',[
  ('Most people know and like this music. Its name is short for ‘popular’.',['pop','heavy metal','folk'],0),
  ('This dance music comes from countries like Brazil and Cuba.',['techno','Latin','classical'],1),
  ('Two violins, a cello and a piano are playing music by Mozart.',['folk','hip hop','classical'],2),
  ('These are old songs. People in villages sang them hundreds of years ago.',['punk','folk','techno'],1),
  ('The artist doesn’t sing. He speaks very fast to the music.',['classical','Latin','hip hop'],2),
  ('This music started in New Orleans, in the USA. The musicians often play the trumpet and the saxophone.',['jazz','techno','punk'],0),
  ('Musicians make this music on a computer, and people dance to it in clubs.',['folk','techno','classical'],1),
  ('This is very loud rock music.',['jazz','heavy metal','Latin'],1)]),
 gruppy('Put the words into groups.',[('Musical instruments',['cello','drums','piano','trumpet']),('Types of music',['punk','jazz','folk','Latin']),('Things that musicians do',['sign autographs','have an audition','join a band','record an album'])]),
 kviz('Read the sentences and choose the correct verb.',[
  ('Can I ___ your band? I play the drums.',['join','compose','sign'],0),
  ('Sam wants to ___ an album with his own songs.',['go','join','record'],2),
  ('The group is going to ___ on tour next month.',['give','go','have'],1),
  ('Fans love it when singers ___ autographs.',['sign','join','compose'],0),
  ('Amy is going to ___ an audition for a musical.',['go','compose','have'],2),
  ('My cousin likes to ___ music for films.',['join','compose','go'],1)]),
 propuski('Read about two brothers. Drag the verbs into the text.','Alec and Frank are brothers and they are both musicians. Alec plays the trumpet and Frank plays the drums. They __practise__ their instruments every day.\n‘We’d love to __have__ an audition to play with a famous jazz band. We would like to __join__ the best band. That way we can __give__ concerts all over the country. We also want to __record__ an album in a big studio. Then we can __go__ on a world tour. Thousands of people will come to hear us and we can __sign__ lots of autographs. We don’t want to play other people’s music, so we’re learning to __compose__ our own songs. One day, we’re going to be famous!’','drag'),
 govorenie('Talk about you and music.','<ul><li>What musical instruments do you like listening to?</li><li>When do you listen to music?</li><li>Do you enjoy watching music videos? What type of music video do you enjoy the most?</li></ul>','My brother likes listening to the drums. He always listens to rock in the car.'),
 poka(0,'Well done! Now you can talk about any band or musician. See you next time!')]),

('Homework 2', [
 privet(1,'Unit 5 · Plans and predictions','Hi! Today we’re going to talk about the future. You’ll learn how to talk about your plans with going to and make predictions with will.'),
 bukvy('Remember the words 🔤 Put the letters in the correct order.',[(F[w][0],w,F[w][1]) for w in ('cello','flute','violin','techno','trumpet')]),
 tekst(T2),
 kviz('Read the questions and choose the correct short answer.',[
  ('Are you going to buy a ticket for the concert?',['Yes, I am.','Yes, I’m.','Yes, I do.'],0),
  ('Is your sister going to join a band?',['No, she doesn’t.','No, she isn’t.','No, she won’t.'],1),
  ('Will the tickets be expensive?',['No, they aren’t.','No, they don’t.','No, they won’t.'],2),
  ('Are your friends going to come with us?',['Yes, they’re.','Yes, they are.','Yes, they will.'],1),
  ('Will the concert start at seven?',['Yes, it will.','Yes, it’ll.','Yes, it is.'],0),
  ('Are you and Tom going to practise today?',['No, we don’t.','No, we won’t.','No, we aren’t.'],2)]),
 sostav('Read the answers and put the words in order to make the questions.',[
  ('Adam asks Bella. Her answer: Yes, I am.','Are|you|going to|work|in the café|this weekend?'),
  ('Bella asks Zadie. Her answer: No, I’m not.','Are|you|going to|practise|your guitar|tomorrow?'),
  ('Mum asks Josh. His answer: No, he isn’t.','Is|Dad|going to|take|you|to Zadie’s house?'),
  ('Adam asks Josh. His answer: Yes, I am.','Are|you|going to|invite|all your friends|to your party?'),
  ('Dad asks Kate. Her answer: Yes, we are.','Are|you and Josh|going to|be|home early|tonight?')]),
 propuski('Complete the sentences about plans. Use the correct form of going to.',
  'Next week my family and I __are going to be__ (be) very busy.\nI __’m not going to practise|am not going to practise|’m not going to practice|am not going to practice__ (not practise) with the band, but I __’m going to write|am going to write__ (write) a new song for us.\nMy brother __is going to learn|’s going to learn__ (learn) to play the flute, but he says he __isn’t going to play|is not going to play|’s not going to play__ (not play) in a band.\nMum and Dad __are going to buy__ (buy) tickets for a jazz concert, but they __aren’t going to buy|are not going to buy|’re not going to buy__ (not buy) a ticket for me. I don’t like jazz.\nMy cousin Elliot has a bad cold, so we __aren’t going to visit|are not going to visit|’re not going to visit__ (not visit) him. We __’re going to send|are going to send__ (send) him text messages.'),
 propuski('Complete the email. Use will or won’t and the verbs in brackets.','Hi, Lee,\nGuess what! Sabrina is giving a concert in Groombridge Park next month! I’m sure a lot of people __will go|’ll go__ (go) to the concert, so I must buy my ticket soon.\nI know the concert __will be|’ll be__ (be) fantastic. I don’t think it __will rain|’ll rain__ (rain) – it doesn’t rain in the summer. I hope Sabrina __will sing|’ll sing__ (sing) some new songs. I bet she __will wear|’ll wear__ (wear) some amazing costumes.\nI __won’t get|will not get__ (not get) Sabrina’s autograph – she doesn’t sign them – but maybe I __will see|’ll see__ (see) her after the concert.\nSee you soon,\nAbigail'),
 propuski('Complete the questions. Use will and the words in brackets.','A: __Will your band be__ (your band / be) famous one day?\nB: Yes, it will.\nA: __Will I enjoy__ (I / enjoy) the concert?\nB: Yes, you will. You love this type of music!\nA: __What will you do|What’ll you do__ (what / you / do) in the future?\nB: I’m not sure.\nA: __Will all your friends go__ (all your friends / go) to university?\nB: I suppose so.\nA: __Will it snow__ (it / snow) a lot this winter?\nB: No, it won’t.'),
 propuski('Complete the article with one or two words in each gap. Use will or the correct form of be going to.','After Sabrina’s concert, we talked to some young musicians, guitarist Grant Reeves and singer Tanya Pryce, about their plans for the future.\n‘My band and I __are__ going to record an album next month. We are __going to__ compose many new songs, but we think our fans __will|’ll__ like the album. __Are__ we going to give another concert with Sabrina? Yes, we are. It is __going__ to be awesome,’ says Grant.\n‘A famous director heard me at the concert and I’m __going to__ have an audition for a new musical,’ says Tanya. ‘I’ve never been in a musical, but I think I __will|’ll__ get the part. Am I __going to__ stop giving concerts? No way!’'),
 govorenie('Talk about your future.','<ul><li>What are you going to do this weekend?</li><li>What aren’t you going to do?</li><li>What do you think your life will be like in ten years? Where will you live? What job will you have?</li></ul>','On Friday, my parents are going to cook a big dinner. I think my sister will be a famous dancer one day.'),
 poka(1,'Great job! Now you can talk about your plans and say what you think will happen. See you soon!')]),

('Homework 3', [
 privet(2,'Unit 5 · Who stole the silver flute?','Hi! Today we’re going to read about a robbery. You’ll learn crime words and say exactly which person, thing or place you mean.'),
 propuski('Remember the words 🔤 Look at the picture and write the missing letters.','s__a__x__o__ph__o__ne (саксофон)\nk__e__yb__o____a__rds (клавишные)\ncl__a__ss__i__c__a__l (классическая музыка)\nel__e__ctric g__u__it__a__r (электрогитара)\ntr__u__mp__e__t (труба)',line_image=[F[w][1] for w in ('saxophone','keyboards','classical','electric guitar','trumpet')]),
 kartochki('Learn the words: crime. '+T, K('a robbery','a thief','a criminal','a detective','a witness','fingerprints','footprints')),
 propuski('Read the newspaper article. Drag the words into the text.','There was a __robbery__ at the International Bank in Chester Avenue last night. The criminals took £50,000. They wore gloves, so they didn’t leave any __fingerprints__. It was late at night and the streets were empty, so there weren’t any __witnesses__. No one saw or heard anything. Luckily, it was a rainy night, so the __detectives__ found some dirty __footprints__ inside the bank. ‘We hope to catch the __thieves__ who took the money soon,’ a police officer told us. ‘It’s our job to catch people who commit crimes.’','drag'),
 tekst(T3),
 kviz('Read about Eva, Mac and Pops. Choose the correct word.',[
  ('The newspaper ___ Pops was reading had an interesting article.',['who','that'],1),
  ('The silver flute ___ Eva, Mac and Pops saw was famous.',['who','which'],1),
  ('The man ___ saw the thieves was a museum guard.',['who','which'],0),
  ('Did you see the flat ___ the brothers kept the silver flute?',['where','who'],0),
  ('The musical instruments ___ were in the room were expensive.',['who','which'],1),
  ('The person ___ composed this beautiful music was Mozart.',['that','which'],0),
  ('Who were the people ___ took the flute?',['who','which'],0)]),
 pary('Match the parts of the sentences.',[
  ('A museum guard saw the men','who stole the flute.'),('The police have caught the thieves who','escaped from prison last year.'),
  ('The Museum of Music is the place','where Eva and Mac saw the famous flute.'),('This is the red bag which','Mac found in the street.'),
  ('Eva wants to find the fingerprints','that the criminals left.'),('This is the house where','the brothers lived.')]),
 propuski('Read Rosie’s music blog. Drag the words into the text.','My New Flute!\nThe music shop where I bought my new flute was in Brewster Street. The __assistant__ who worked in the shop knew a lot about music. The first __flute__ that I looked at cost £400, but the second one was cheaper: £275. When I left the shop, I was very hungry. The __café__ where I had lunch was near the music shop. Luckily, the __waiter__ that served me brought my order quickly. The __food__ which they serve there is always fresh.','drag'),
 propuski('Complete the sentences with who, which or where.','Mozart composed the music __which|that__ we heard just now.\nThat’s the club __where__ the band gave their first concert.\nShe plays a violin __which|that__ costs thousands of pounds.\nDo you know the singer __who|that__ won the competition?\nYesterday we went to the café __where__ you can have your coffee listening to classical music on the radio.\nWe met the woman __who|that__ directed the film.'),
 govorenie('Describe a person, a thing and a place.','<p>Think of <b>a person</b>, <b>a thing</b> and <b>a place</b>. Don’t say what they are! Describe each one with <b>who</b>, <b>which</b> or <b>where</b>. Your teacher will guess.</p>','This is a person who teaches children to swim.'),
 poka(2,'Excellent! Now you can describe any person, thing or place. See you next time!')]),

('Homework 4', [
 privet(3,'Unit 5 · Talking about plans','Hi! Today we’re going to talk about weekend and holiday plans. You’ll learn how to ask friends about their plans and how to react.'),
 propuski('Remember the words 🔤 Drag the words into the sentences.','My grandparents love __folk__ music. They know lots of old songs from their village.\nEdward plays the drums and he’d like to __join__ our band.\nThe artist speaks really fast! I love __hip hop__.\nThe musicians are in the studio because they’re going to __record__ an album.\nMozart was only five when he started to __compose__ music.','drag'),
 tekst(T4,trek(12)),
 pary('Match the parts of the sentences.',[('What are your plans','for tomorrow?'),('Have you got','any plans for Sunday?'),('I’m really looking','forward to the new musical.'),('I can’t wait','to see my best friend again.'),('That sounds','exciting.'),('What are you up','to this weekend?'),('I’m going to','visit Japan next summer.')]),
 kviz('Read what your friend says and choose the best answer.',[
  ('A: My uncle is going to take me to New York for my birthday!',['Lucky you!','Poor you!','Yes, I have.'],0),
  ('A: What are you up to after school?',['That sounds great.','I’m going to play tennis with Alex.','Lucky you!'],1),
  ('A: Have you got any plans for Friday?',['Yes, it does.','I’m looking forward.','No, not really. What about you?'],2),
  ('A: We’re going to have a picnic by the river.',['I can’t wait it!','That sounds like fun!','What are you up?'],1),
  ('A: Are you happy about the school trip?',['Yes, I’m really looking forward to it.','Yes, I’m really looking forward.','Lucky you!'],0)]),
 dialog('Look at the comic and put the dialogue in the correct order.',['Lizzy: Hi, Robbie. Have you got any plans for next weekend?','Robbie: Yes, we have. On Friday evening we’re going to have a family dinner and on Saturday I’m going to go to a concert with my cousins.','Lizzy: That sounds like fun! What kind of concert is it?','Robbie: It’s a hip hop concert. What about you, Lizzy? What are you up to?','Lizzy: My parents are going to take me to London for the weekend. We’re going to see a musical and we’re also going to go sightseeing.','Robbie: Lucky you!','Lizzy: Yes, it will be awesome. I can’t wait to go on the London Eye!'],U+'komiks_plans'),
 sostav('Put the words in order to make short dialogues about plans.',[
  ('Ask about this weekend.','What|are|you|up to|this weekend?'),
  ('Answer: talk about your plan.','We’re|going to|go|to my cousin’s birthday party.'),
  ('Say that you want to see your cousin very much.','I|can’t wait|to see|her.'),
  ('Ask about Friday evening. Your friend’s answer: Yes, we’ve got tickets for Ed Sheeran’s concert.','Have|you|got|any plans|for Friday evening?'),
  ('Your friend asks: What are you up to tomorrow afternoon?','I’m|going to|have|my first guitar lesson.')]),
 propuski('Read the dialogue and choose the correct words.','Greg: What are you up to in the holidays, Lucy?\nLucy: I’m not sure about July, but __I’m going__ to go to an adventure camp in August.\nGreg: __Lucky__ you!\nLucy: Yes, I’m really __looking forward__ to it. I’m going to learn how to ride a horse. I also want to go rock climbing and windsurfing. How about you? What __are your plans__ for the summer?\nGreg: We’re going to go to my grandparents’ farm. We go there every year and we help with the animals.\nLucy: That __sounds__ great! I love animals.\nGreg: Yes, it’s nice, and __I can’t wait__ to see my grandparents again!','choice',choices=[['I’m looking forward','have you got'],['Great','That sounds'],['wait','look forward'],['are you up','have you got any'],['sound','sounds like'],['I’m looking forward','I can’t']]),
 govorenie('Talk about your plans for the next holidays.','<p>Imagine that your friend asks: <b>What are you up to in the holidays?</b> Say:</p><ul><li>what you are going to do</li><li>who you are going to do it with</li><li>what you are looking forward to and why</li></ul>','This weekend I’m going to stay at my aunt’s house. I can’t wait to play with her dog!'),
 poka(3,'Well done! Now you can make plans with your friends in English. See you soon!')]),

('Homework 5', [
 privet(0,'Unit 5 · A musical star','Hi! Today we’re going to read about a teenager who is already a famous musician. You’ll learn how to find facts in an article and write questions for an interview.'),
 propuski('Remember the words 🔤 Complete the sentences. The first and last letters are in brackets.','She’s nervous because she’s going to have an __audition__ (a…n) for a musical.\nThe singer wrote her name for all her fans. She signed two hundred __autographs__ (a…s)!\nThe band is going on a world __tour__ (t…r). They’ll visit twenty countries!\nWe’ve got tickets for a rock __concert__ (c…t) on Saturday.\nYou must __practise|practice__ (p…e) every day if you want to play the violin well.'),
 kviz('Read the article quickly and choose the correct answers.',[
  ('What kind of music does Joey play?',['rock','jazz','classical'],1),
  ('Which heading is best for paragraph A?',['Another country','Talent is not enough!','Talented from a very early age','Performing and composing'],2),
  ('Which heading is best for paragraph B?',['Another country','Talent is not enough!','Talented from a very early age','Performing and composing'],0),
  ('Which heading is best for paragraph C?',['Another country','Talent is not enough!','Talented from a very early age','Performing and composing'],3)],material=JOEY),
 kviz('Read the article again and choose the correct answers.',[
  ('What does Joey enjoy?',['swimming, tennis and video games','football, films and dancing','skiing, reading and computers'],0),
  ('How old was he when he started playing a musical instrument?',['three','six','eight'],1),
  ('Where did his father often take him?',['to music shops','to rock concerts','to jazz clubs'],2),
  ('Where did he and his family move in 2014?',['to Bali','to New York','to London'],1),
  ('Who is Wynton Marsalis?',['Joey’s father','a rock singer','a famous trumpet player'],2),
  ('Did Joey compose all the music on his first two albums?',['Yes, he did.','No, he wrote some of the songs.','No, he only played the piano.'],1)],material=JOEY),
 verno('True or false? Read the article again if you need to.',[('Joey’s mum is a rock singer.',False),('Joey’s father plays two instruments.',True),('Wynton Marsalis saw Joey in a jazz club in Bali.',False),('Joey went to live in New York without his parents.',False),('My Favourite Things was Joey’s first album.',True),('Joey hopes he will write more music in the future.',True)],material=JOEY),
 poryadok('Joey’s life: put the events in the correct order.',['Joey was born in Bali.','He learnt how to play a small keyboard.','He played the piano with professional musicians when he was eight.','The family moved to New York.','He recorded his first album.','He recorded Countdown.'],material=JOEY),
 kviz('Find these words in the article and choose the correct meaning.',[
  ('Joey <b>looks like</b> other boys his age.',['He watches them.','He is similar to them.','He is their friend.'],1),
  ('a <b>collection</b> of jazz albums',['a lot of albums that one person has got','a place where you can buy albums','the best song on an album'],0),
  ('<b>professional</b> musicians',['people who are learning to play','people who play music for fun','people whose job is music'],2),
  ('to <b>develop</b> his talent',['to make it better','to forget about it','to talk about it'],0)],material=JOEY),
 propuski('Drag the words from the article into the sentences.','Musicians must work hard to __develop__ their talent.\nShe isn’t a __professional__ musician. Music is just her hobby.\nThe cello is an instrument that __looks like__ a very large violin.\nThe musician has a large __collection__ of old musical instruments.','drag'),
 pismo('Write four questions for Joey.','<p>Imagine you’re going to interview Joey about his plans. Write four questions with <b>going to</b>. Use these ideas and your own:</p><ul><li>learn to play another instrument</li><li>go to university</li><li>record an album with Wynton Marsalis</li></ul>','Example: questions for a young film director',['Hi, Clara! Can I ask you about your plans?','Are you going to make another film this year?','Where are you going to live next summer?','Who is going to be the star of your new film?','Are you going to write a book about your life?']),
 poka(4,'Great! You can read a real article and ask good questions about it. See you next time!')]),

('Homework 6', [
 privet(1,'Unit 5 · Young and Talented','Hi! Today we’re going to listen to two friends who are talking about a TV talent show. You’ll learn how to say what makes a person successful.'),
 kviz('Mini-dictation 📝 Listen and choose the correct spelling.',[('',['saxofone','saxophone','saxophon'],1,'saxophone'),('',['audition','audicion','oudition'],0,'audition'),('',['klassical','clasical','classical'],2,'classical'),('',['autografs','autographs','outographs'],1,'autographs'),('',['compose','kompose','compoze'],0,'compose')]),
 kartochki('Learn the words: what makes a star? '+T, K('talent','confidence','determination','hard work','intelligence','good looks','style')),
 pary('Read about Monica, a young singer. Match the sentences to her qualities.',[
  ('Monica has a difficult job, but she never stops trying.','determination'),('She can learn and understand things easily.','intelligence'),
  ('She practises her songs for hours every day.','hard work'),('She has never had lessons, but she can sing well.','talent'),
  ('She is sure she can do the job.','confidence'),('She is a beautiful woman.','good looks'),('People like the special way she does things.','style')]),
 kviz('LISTENING 🎧 Listen to Dan and Claudia talking about a TV talent show. Choose the correct answers.',[
  ('Who plays classical music?',['Gary','Sophie','Louis','Anna'],0),('Who plays unusual music?',['Gary','Sophie','Louis','Anna'],1),
  ('Who plays jazz?',['Gary','Sophie','Louis','Anna'],2),('Who plays folk music?',['Gary','Sophie','Louis','Anna'],3),
  ('What instrument does Gary play?',['the trumpet','the piano','the cello'],0),
  ('Who do Dan and Claudia think will win?',['Louis','Anna','Sophie'],2),('Who does Dan’s dad want to win?',['Gary','Anna','Louis'],1)],material=SHOW,audio=trek(13),skill='listening'),
 kviz('LISTENING 🎧 Listen again. Which qualities do the musicians have?',[
  ('Gary has talent and ___.',['style','confidence','good looks'],1),('Sophie has talent, style and ___.',['good looks','intelligence','determination'],0),
  ('Louis has ___ and good looks.',['talent','confidence','intelligence'],2),('Anna has good looks, talent, ___ and confidence.',['style','determination','intelligence'],1)],audio=trek(13),skill='listening'),
 pary('Match the nouns to the adjectives.',[('talent','talented'),('intelligence','intelligent'),('hard work','hard-working'),('style','stylish'),('good looks','good-looking'),('confidence','confident'),('determination','determined')]),
 propuski('Read the article and choose the correct word.','Do you want to be a successful musician?\nAre you __talented__? That’s good, but __talent__ is not enough. Are you __good-looking__? Lucky you! __Good looks__ and a __stylish__ appearance are very useful, and they will give you __confidence__ on stage. But there are more important qualities. __Intelligent__ people know that a career in music needs __determination__. And you must be __hard-working__.','choice',choices=[['talent'],['talented'],['good looks'],['Good-looking'],['style'],['confident'],['Intelligence'],['determined'],['hard work']]),
 propuski('Complete the sentences. Make an adjective from the noun in brackets.','My cousin is a __talented__ (talent) dancer. She has never had a lesson!\nJames isn’t nervous before exams. He’s very __confident__ (confidence).\nThat’s a really __stylish__ (style) jacket. Where did you buy it?\nMy sister is __determined__ (determination) to win the race this time.\nDolphins are very __intelligent__ (intelligence) animals.\nOur teacher is __hard-working|hardworking|hard working__ (hard work). She’s never late and she always helps us.'),
 govorenie('Talk about your favourite star.','<ul><li>Who is your favourite singer, actor or sportsperson?</li><li>What qualities does he or she have?</li><li>Which quality is the most important for a star? Why?</li></ul>','My favourite dancer has style and confidence. She’s hard-working too: she practises for five hours every day.'),
 poka(5,'Excellent! Now you can explain why a person is successful. See you soon!')]),

('Homework 7', [
 privet(2,'Unit 5 · A formal email','Hi! Today we’re going to read an email about a talent show. You’ll learn how to write to a person you don’t know and ask for information.'),
 vpisat('Mini-dictation 📝 Listen and write the word.',[dict(ok=['flute','a flute'],tts='flute'),dict(ok=['cello','a cello'],tts='cello'),dict(ok=['violin','a violin'],tts='violin'),dict(ok=['concert','a concert'],tts='concert'),dict(ok=['techno'],tts='techno')]),
 tekst(T7),
 kviz('Read the advertisements and Megan’s email. Choose the correct answers.',[
  ('Which advertisement does Megan respond to?',['Stars of the Future','Phoenix Music Festival','Brent Youth Orchestra'],0),
  ('Which advertisement is for people who like classical music?',['Stars of the Future','Phoenix Music Festival','Brent Youth Orchestra'],2),
  ('What instrument does Megan play?',['the violin','the flute','the piano'],1),
  ('How old is she?',['twelve','thirteen','fourteen'],2),
  ('Why does she ask about the start and finish of the show?',['She has to study every day.','She’s going to go on holiday.','Her parents work late.'],0),
  ('Where does she live?',['in a big city','in a village','near the studio'],1)],material=MEGAN),
 kviz('How do you begin and end these formal emails?',[
  ('You’re writing to a music school. You don’t know the person’s name. How do you begin?',['Hi there,','Dear Sir/Madam,','Dear Mrs,'],1),
  ('You’re writing to a man. His name is Peter Lane. How do you begin?',['Dear Mr Lane,','Dear Mr Peter,','Dear Sir/Madam,'],0),
  ('Your email begins ‘Dear Mr Lane’. How do you end it?',['Yours faithfully,','Bye for now!','Yours sincerely,'],2),
  ('Your email begins ‘Dear Sir/Madam’. How do you end it?',['Yours faithfully,','Yours sincerely,','See you soon!'],0)]),
 gruppy('Is it for a formal email or for an email to a friend? Put the phrases into groups.',[
  ('A formal email',['I am writing to find out about the show.','I would be grateful if you could help me.','I look forward to hearing from you.','Dear Sir/Madam,']),
  ('An email to a friend',['Hi, Sam!','Thanks a lot!','See you soon!','Write back soon!'])]),
 sostav('Asking for information: put the words in order to make questions.',[
  ('Ask about the date.','When|does|the festival|start?'),
  ('Ask about the price.','How much|does|a ticket|cost?'),
  ('Ask about your instrument.','Do|I|need|to bring|my instrument?'),
  ('Ask about your age.','How old|do|I|have to|be|to take part?'),
  ('Ask about your parents.','Will|my parents|need|to come|with me?')]),
 propuski('Read the three emails. Drag the words into the gaps.','Dear Madam,\nI am writing to find out about the music camp this summer. I __look forward__ to hearing from you.\nYours __faithfully__,\nAlan Garrison\n\nDear Mr Beale,\nI would be __grateful__ if you could answer a few questions. I am a singer and I am interested in taking part in your new musical. Can I have an audition next week? Do I also need to dance?\n__Yours sincerely__,\nKaren Mason\n\nHi, Sam,\n__Can__ you tell me something about the film festival? Bye __for__ now.\nColin','drag'),
 pismo('Write a formal email.','<p>Choose one of these advertisements and write an email asking for more information.</p>'+PHOENIX+BRENT+'<p><b>1. Beginning.</b> Do you know the person’s name? Should you use <b>Dear Sir/Madam</b> or <b>Dear Mr/Mrs/Ms …</b>?</p><p><b>2. Asking for information.</b> What do you want to find out about? Think about dates, times, cost and musical instruments.</p><p><b>3. Ending.</b> Don’t forget to end your email with <b>Yours faithfully</b> or <b>Yours sincerely</b> and your full name.</p>','Example: an email about a different thing',['Dear Mr Hall,','I am writing to find out more about your summer sports camp. I am thirteen years old and I play basketball.','I would be grateful if you could answer a few questions. Firstly, is the camp near the sea? Secondly, how many children will sleep in one room? Lastly, can I bring my dog?','I look forward to hearing from you.','Yours sincerely,','Nick Barton']),
 poka(0,'Well done! Now you can write to any festival, camp or school. See you next time!')]),

('Homework 8', [
 privet(3,'Unit 5 · Check yourself!','Hi! Today we’re going to revise the whole unit: music, crime, the future and plans. You’ll see what you already know well.'),
 vpisat('Mini-dictation 📝 Look at the picture and write the word.',[dict(ru='саксофон',ok=['saxophone','a saxophone','sax','a sax'],im=F['saxophone'][1]),dict(ru='труба',ok=['trumpet','a trumpet'],im=F['trumpet'][1]),dict(ru='электрогитара',ok=['electric guitar','an electric guitar'],im=F['electric guitar'][1]),dict(ru='виолончель',ok=['cello','a cello'],im=F['cello'][1]),dict(ru='флейта',ok=['flute','a flute'],im=F['flute'][1])]),
 pary('Match the definitions to the crime words.',[('a person who saw a crime','witness'),('a person who steals things','thief'),('a person who works for the police and asks questions','detective'),('the crime when someone takes money from a bank','robbery'),('You leave these when you walk in dirty shoes.','footprints'),('You leave these when you touch a window.','fingerprints')]),
 propuski('Drag the words into the sentences.','The detective interviewed all the __witnesses__, but she couldn’t find out any information about the criminals.\nLook! Your dirty shoes have left __footprints__ all over the carpet!\nThe __thieves__ stole two paintings and some gold coins from the museum.\nHe is very __talented__ and I think he’ll win the competition.\nShe has it all: good looks, style and __intelligence__.','drag'),
 propuski('Complete the text. The first and last letters are in brackets.','Eileen enjoys many types of music: rock, hip hop, Latin and __techno__ (te…o), but her favourite is pop. She can also play the __keyboards__ (k…s) and the guitar very well, but she doesn’t want to __join__ (j…n) a band and perform in front of an audience or __record__ (r…d) albums. She wants to __compose|create__ (c…e) her own music.'),
 kviz('Read the sentences and choose the correct word.',[
  ('The girl ___ won the competition plays the piano.',['who','which'],0),('I loved the last song ___ they recorded.',['where','that'],1),
  ('A criminal is a person ___ commits a crime.',['which','who'],1),('I visited the city ___ Mozart was born.',['where','which'],0),
  ('The piano ___ she plays is very expensive.',['which','who'],0),('The room ___ we kept our money was locked.',['that','where'],1)]),
 propuski('Complete the email with will or going to. Write one word in each gap.','Hi, Joe,\nGuess what! I’m going to go to a music camp in August! I’m sure it __will|’ll__ be a great experience. Larry isn’t going __to__ come with me. He has to stay here and help Mum in the shop. Poor Larry!\nAre you __going__ to take part in the new talent show? You should. You’re very talented. I’m sure your parents __won’t__ stop you. And I’m sure you __will|’ll__ win!\nSee you soon.\nBeth'),
 propuski('Read the dialogue and choose the correct phrases.','Liz: Hi Steve! What are you up to in the holidays?\nSteve: __We’re going__ to visit my cousins in South Africa.\nLiz: That __sounds amazing__!\nSteve: Yes. It’ll be fun, and __I can’t wait__ to see my cousins. What about you? __Have you got__ any exciting plans?\nLiz: No, nothing exciting, but __I’m looking__ forward to a relaxing holiday at the beach.','choice',choices=[['We’re looking forward','What are your'],['sound amazing','sounds amazingly'],['I’m looking forward','I can’t'],['What are your','Are you up to'],['I can’t wait','I’m going']]),
 govorenie('Tell us about a concert or a show.','<p>Imagine that you are going to give a concert at your school next month. Say:</p><ul><li>what type of music you are going to play</li><li>who will be in your band and what instruments they will play</li><li>what you think your friends will say after the concert</li></ul>','Our dance show will be in May. My friends and I are going to wear red costumes.'),
 poka(1,'Congratulations! You’ve finished Unit 5. Good luck with the test!')]),
]

READ = chitay('The guitar that came home',[
 'Nina Brooks is the singer in The Green Door, a rock band from Leeds. She is hard-working and she practises every day. Last May, the band planned a concert in a small club. The night before the concert, a man went into the club and took Nina’s electric guitar.',
 'The police came quickly. A detective found some strange footprints near the back door. Luckily, there was also a witness. Mrs Hill, who lives next to the club, was walking her dog when she saw a man with a big black bag.',
 'Two days later, the police found the guitar in a shop where people sell old instruments. The man who took it is in prison now. In June, the band gave their concert and a hundred people came. Next September, Nina and her friends are going to record their first album. She thinks the best song on it will be about Mrs Hill!'])

LISTENING = '''Three friends are going to take part in a talent show at their school on Saturday.
Lily plays the violin in the school orchestra, but at the show she is going to play the flute. She loves classical music and she practises for two hours every day.
Max plays the trumpet. He wanted to play jazz, but his teacher didn't like the idea, so he is going to play Latin music. Max isn't nervous at all. He has lots of confidence.
Oscar can't play an instrument, but he composes songs and sings them. His new song is about a thief who stole a piano!
The winner of the show will record a song in a real studio. Last year, the winner got concert tickets, and the year before, the prize was an electric guitar.
Max thinks that Lily will win, but Lily is sure that the winner will be Oscar.'''

TEST = [
 test_privet(0,'Unit 5 Test','Hi! This is your test on Unit 5: music, crime, the future and plans. Read the tasks carefully and take your time.'),
 diktant([('саксофон',['saxophone','a saxophone','sax','a sax'],F['saxophone'][1]),('виолончель',['cello','a cello'],F['cello'][1]),('клавишные, синтезатор',['keyboards','keyboard','a keyboard','the keyboards'],F['keyboards'][1]),('техно',['techno','techno music'],F['techno'][1]),('отпечатки пальцев',['fingerprints','fingerprint','a fingerprint'],F['fingerprints'][1])]),
 S('vocabulary',kviz('Read the sentences and choose the correct word.',[
  ('Ben wants to be in the school play, so he has an ___ tomorrow.',['album','audition','autograph'],1),
  ('After the show, the singer ___ autographs for an hour.',['signed','composed','went'],0),
  ('Last year our favourite group ___ on tour in Europe.',['had','gave','went'],2),
  ('She ___ this song on the piano when she was eleven.',['joined','composed','signed'],1),
  ('An orchestra is going to play Mozart at the ___ concert tonight.',['classical','punk','heavy metal'],0),
  ('They ___ their new album in a small studio.',['joined','went','recorded'],2)])),
 S('vocabulary',pary('Match the sentences to the qualities.',[
  ('Ella speaks in front of hundreds of people and she is never nervous.','confidence'),('Tim finished all the difficult puzzles in five minutes.','intelligence'),
  ('Rosa has lost three times, but she’s going to try again and again.','determination'),('Dan was four when he played Mozart on the piano. Nobody taught him.','talent'),
  ('Everyone says that this actor has a beautiful face.','good looks'),('Kim’s clothes are always cool and a little different.','style')])),
 S('vocabulary',propuski('Read the text and choose the correct word.','A __robbery__ happened in the city museum last night. A __thief__ broke a window and took an old gold crown. A taxi driver was a __witness__: he saw a man with a big bag. The __detective__ who came in the morning asked him a lot of questions. She also found some big, dirty __footprints__ on the floor.','choice',choices=[['witness','thief'],['robbery','detective'],['robbery','footprint'],['robbery','thief'],['robberies','witnesses']])),
 S('vocabulary',propuski('Read the dialogue and choose the correct phrases.','Anna: Hi, Jack! __What are you up to__ on Sunday?\nJack: I’m going to go to the water park with my brother.\nAnna: __Lucky you__! I love water parks.\nJack: Yes, I’m really __looking forward to__ it. And you? __Have you got any plans__ for next week?\nAnna: Yes. My best friend is coming from Spain. I can’t wait __to show__ her our city!\nJack: That __sounds like__ fun!','choice',choices=[['What are you going','Have you got'],['Poor you','Lucky me'],['looking forward','waiting'],['What your plans','Are you plans'],['showing','show'],['sounds','sound like']])),
 S('grammar',propuski('Complete the sentences. Use the correct form of going to.','Leo __is going to buy|’s going to buy__ (buy) a new guitar next week.\nI’ve got an exam tomorrow, so I __’m not going to watch|am not going to watch__ (not watch) TV tonight.\nZoe and Jack __are going to start__ (start) a band.\n__Are you going to take__ (you / take) your camera to the festival?\nMy parents are busy, so they __aren’t going to come|are not going to come|’re not going to come__ (not come) to the show.')),
 S('grammar',propuski('Complete the predictions. Use will or won’t and the words in brackets.','I think our team __will win|’ll win__ (win) the match.\nDon’t worry! The exam __won’t be|will not be__ (not be) difficult.\nI’m sure Grandma __will love|’ll love__ (love) this present.\n__Will robots do__ (robots / do) our homework one day?\nI bet Josh __will forget|’ll forget__ (forget) the tickets. He forgets everything!')),
 S('grammar',sostav('Put the words in order to make questions.',[
  ('','Are|your friends|going to|perform|on Friday?'),('','What|is|Ella|going to|wear|at the party?'),
  ('','Will|the film|be|interesting?'),('','Where|will|people|live|in the future?')])),
 S('grammar',kviz('Read the sentences and choose the correct word.',[
  ('The boy ___ sings in our band is only ten.',['who','which','where'],0),('Is this the guitar ___ you bought last week?',['who','which','where'],1),
  ('That’s the studio ___ they made their first album.',['who','which','where'],2),('The song ___ won the prize was very sad.',['who','which','where'],1),
  ('I know a woman ___ has got ten guitars.',['who','which','where'],0),('The village ___ my grandparents live is very quiet.',['who','which','where'],2)])),
 test_pismo('Write a formal email.','<p>Read the advertisement and write an email (50–70 words) asking for more information.</p><p><b>Summer Music Camp</b><br>Do you want to learn a new instrument? Come to our camp in July! Meet other young musicians and give a concert on the last day!</p><ul><li>Begin the email. You don’t know the person’s name.</li><li>Say who you are and why you are writing.</li><li>Ask three questions about the camp: for example, about the dates, the price, the instruments or the food.</li><li>End the email and write your full name.</li></ul>'),
 S('reading',kviz('Read the text and choose the correct answers.',[
  ('What type of music does Nina’s band play?',['folk','rock','jazz'],1),
  ('What did the detective find near the back door?',['some footprints','a black bag','an old instrument'],0),
  ('What was Mrs Hill doing when she saw the man?',['She was watching a concert.','She was sleeping.','She was walking her dog.'],2),
  ('Where did the police find the guitar?',['in the man’s house','in a shop','in the club'],1),
  ('What are Nina and her friends going to do next September?',['record an album','give a concert','go on tour'],0)],material=READ)),
 S('listening',kviz('LISTENING 🎧 Listen to the story about a school talent show and choose the correct answers.',[
  ('What is Lily going to play at the show?',['the violin','the flute','the trumpet'],1),
  ('What type of music is Max going to play?',['classical','jazz','Latin'],2),
  ('What is true about Max?',['He has lots of confidence.','He composes songs.','He practises for two hours every day.'],0),
  ('What will the winner of the show do or get this year?',['get an electric guitar','get concert tickets','record a song'],2),
  ('Who does Lily think will win?',['Lily','Oscar','Max'],1)],audio='')),
 test_govorenie('Talk about music and your future.','<ul><li>What type of music do you like and why?</li><li>Which musical instrument would you like to learn to play?</li><li>What are you going to do next weekend?</li><li>What do you think you will do after school? Will you be famous one day?</li></ul>'),
 test_poka(1),
]

KARTINKI = [
 ('piano', 'predmet', 'чёрный блестящий рояль с открытой крышкой и банкеткой, клавиши хорошо видны. Совсем не похож на электронный синтезатор на складной подставке'),
 ('drums', 'predmet', 'красная барабанная установка: большой барабан, несколько малых, две золотые тарелки и палочки сверху, без людей'),
 ('jazz', 'chelovek', 'джаз: трое музыкантов в шляпах и элегантных костюмах, один играет на саксофоне, второй на контрабасе, третья поёт в старинный серебристый микрофон, фиолетовый свет'),
 ('pop', 'chelovek', 'поп-музыка: молодая певица с высоким хвостом в блестящем розовом костюме поёт в микрофон-гарнитуру и танцует, за ней двое танцоров в одинаковых ярких костюмах повторяют то же движение. Без гитар и инструментов'),
 ('punk', 'chelovek', 'панк: двое молодых музыкантов с высокими ирокезами (зелёный и красный), в кожаных куртках с заклёпками и клетчатых брюках, прыгают с электрогитарами. Лица весёлые, надписей и значков нет'),
 ('heavy_metal', 'chelovek', 'хеви-метал: трое музыкантов с очень длинными волосами, в чёрной коже с шипованными браслетами, играют на острых угловатых электрогитарах и трясут волосами, рядом столбы пламени на сцене. Без черепов и надписей'),
 ('hard_work', 'chelovek', 'упорный труд: мальчик-подросток поздним вечером сидит за столом с настольной лампой, вокруг стопки исписанных листов и книги, он устал, но продолжает писать, рукава засучены'),
 ('robbery', 'scena', 'ограбление ювелирного магазина вечером: двое смешных грабителей в чёрных масках на глазах и шапках выбегают из дверей магазина с мешками, из мешков сыплются украшения, рядом мигает полицейская машина. Без оружия, не страшно'),
 ('criminal', 'chelovek', 'преступник пойман: мужчина в полосатой кофте с опущенной головой, руки в наручниках, его ведут двое полицейских в форме, по одному с каждой стороны'),
 ('cello','predmet','виолончель коричневая, стоит вертикально на металлическом шпиле, рядом смычок. БОЛЬШАЯ, намного крупнее скрипки, шпиль внизу хорошо виден'),
 ('violin','predmet','маленькая скрипка светло-коричневая со смычком, лежит наискосок. Без шпиля внизу, виден чёрный подбородник: ясно, что это скрипка, а не виолончель'),
 ('electric_guitar','predmet','красная электрогитара с плоским корпусом, регуляторами и воткнутым шнуром, без круглого отверстия'),
 ('flute','predmet','серебряная поперечная флейта с клапанами, лежит наискосок, вся видна'),
 ('keyboards','predmet','чёрный электронный синтезатор с бело-чёрными клавишами, кнопками и ползунками, на складной металлической подставке крест-накрест. Не рояль и не пианино'),
 ('saxophone','predmet','золотой саксофон с изогнутым широким раструбом вверх и чёрным мундштуком'),
 ('trumpet','predmet','золотая труба: прямая, с тремя клапанами сверху и раструбом вбок. Совсем не похожа на изогнутый саксофон'),
 ('classical','chelovek','классическая музыка: трое музыкантов в чёрных концертных костюмах и платьях, один сидит с виолончелью, вторая стоит со скрипкой, третий играет на чёрном рояле. Серьёзные, без микрофонов'),
 ('folk','chelovek','народная музыка: трое музыкантов в простой деревенской одежде, вышитых рубашках и жилетах, один с аккордеоном, вторая с деревянной флейтой, третий с простой гитарой. Рядом сноп сена, весёлые'),
 ('latin','chelovek','латиноамериканская музыка: мужчина в яркой рубашке и соломенной шляпе играет руками на двух высоких барабанах конга, рядом пара танцует сальсу, девушка в ярком платье с воланами'),
 ('techno','chelovek','техно: диджей-девушка в больших наушниках за диджейским пультом с двумя вертушками и открытым ноутбуком, от пульта идут неоновые лучи. Без гитар и микрофонов'),
 ('hip_hop','chelovek','хип-хоп: рэпер-подросток в кепке, широкой толстовке и кроссовках читает рэп в микрофон, жестикулирует свободной рукой, рядом мальчик танцует брейк-данс, стоя на одной руке'),
 ('practise','chelovek','девочка-подросток долго репетирует: играет на скрипке перед пюпитром с нотами, волосы растрёпаны, лицо сосредоточенное и немного усталое, рядом на полу много исписанных нотных листов, на столике пустая кружка и настенные часы без цифр, за окошком в рамке ночь с луной. Видно, что она трудится уже много часов'),
 ('audition','chelovek','прослушивание: девочка-подросток поёт в микрофон и немного волнуется, напротив за длинным столом сидят трое взрослых судей с листами бумаги и внимательно слушают. Зрителей нет'),
 ('join_band','chelovek','мальчик с гитарой в чехле за спиной приходит в группу: трое подростков с инструментами (барабаны, синтезатор, гитара) радостно машут ему и пожимают руку, один указывает на свободное место рядом с собой'),
 ('concert','chelovek','концерт: девушка-певица с акустической гитарой поёт на небольшой сцене в луче прожектора, перед сценой видны спины и поднятые руки зрителей. Она одна, без группы'),
 ('record_album','chelovek','запись альбома в студии: юноша в наушниках поёт в большой студийный микрофон на стойке с круглым экраном, рядом звукорежиссёр за пультом с множеством ползунков, между ними стекло. На пульте лежит пустой чистый диск в коробке. Зрителей нет'),
 ('world_tour','chelovek','мировое турне: трое молодых музыкантов с чемоданами и футлярами от гитар стоят у большого цветного гастрольного автобуса, над ними большой глобус, вокруг которого пунктиром летит самолётик. Без надписей на автобусе'),
 ('autographs','chelovek','певица в сценическом костюме ставит росписи: пишет ручкой на фотографии, вокруг несколько радостных подростков-фанатов протягивают ей блокноты и фотографии. На бумаге только неразборчивая завитушка'),
 ('compose','chelovek','мальчик-подросток сочиняет песню: сидит с гитарой на коленях, карандашом записывает ноты на нотном листе, задумчиво смотрит вверх, над головой лампочка и летающие ноты'),
 ('thief','chelovek','вор: мужчина в чёрной маске на глазах, полосатой кофте и чёрной шапке крадётся на цыпочках с мешком, из которого торчат картина и золотой подсвечник. Смешной, не страшный, без оружия'),
 ('detective','chelovek','женщина-детектив в бежевом плаще с блокнотом в одной руке внимательно рассматривает через большую лупу улику на столе. Лицо умное, доброе'),
 ('fingerprints','predmet','крупно: стакан, на стекле три чётких тёмных отпечатка пальцев с линиями, над ними лупа, через неё один отпечаток виден увеличенным. Следов обуви нет'),
 ('footprints','predmet','цепочка грязных следов ботинок с рисунком подошвы, шесть следов идут наискосок по светлому полу, вид сверху. Без людей и обуви'),
 ('witness','chelovek','свидетель: пожилая женщина взволнованно показывает рукой в сторону и рассказывает, что видела, полицейский в форме рядом слушает и записывает в блокнот. Над её головой облачко-воспоминание: убегающий человек с мешком'),
 ('confidence','chelovek','уверенность в себе: девочка-подросток стоит на сцене у стойки с микрофоном с прямой спиной, руки на поясе, спокойно и широко улыбается, рядом за занавесом мальчик грызёт ногти от волнения'),
 ('determination','chelovek','упорство: мальчик-скейтбордист в шлеме и наколенниках, с пластырем на локте, встаёт после падения и снова решительно ставит ногу на скейт, взгляд твёрдый, рядом полупрозрачно показаны две его прошлые неудачные попытки'),
 ('good_looks','chelovek','привлекательная внешность: красивый молодой мужчина и красивая девушка с аккуратными причёсками приятно улыбаются, как модели на обложке, портрет до пояса, одежда простая и однотонная, вокруг лёгкие искорки'),
 ('intelligence','chelovek','ум: девочка-подросток быстро решила сложную головоломку, держит собранный кубик, рядом шахматная доска, стопка книг и модель молекулы, двое ребят смотрят на неё с удивлением, у них кубики не собраны'),
 ('style','chelovek','стиль: девушка-подросток в необычном ярком наряде: шляпа, разноцветное пальто, большие серьги, высокие ботинки, стоит в красивой позе. Рядом трое ребят в одинаковых серых толстовках с интересом смотрят на неё'),
 ('talent','chelovek','талант: маленький мальчик лет шести виртуозно играет на большом рояле, ноги не достают до пола, вокруг летают ноты, мама и папа рядом поражены и хлопают в ладоши'),
 ('komiks_plans','komiks','Герои во всех кадрах одни и те же, 13 лет: Лиззи, девочка с длинными рыжими волосами в зелёном свитере, и Робби, мальчик с каштановыми волосами в фиолетовой толстовке. Они разговаривают в школьном дворе. Облачка мыслей только с рисунками, без текста. 1. Лиззи подходит к Робби, машет рукой и о чём-то спрашивает, облачков нет; 2. Робби рассказывает, над ним два облачка мыслей: семья ужинает за большим столом и рэпер в кепке с микрофоном на сцене; 3. теперь рассказывает Лиззи, над ней облачко: она с родителями в театре смотрит яркий мюзикл, на сцене актёры танцуют; 4. Робби с доброй завистью улыбается и разводит руками, Лиззи радостно прижала руки к груди, над ней облачко с большим колесом обозрения у реки'),
]
if __name__ == '__main__': sohranit(globals())
