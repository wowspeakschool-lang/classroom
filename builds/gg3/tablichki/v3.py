# -*- coding: utf-8 -*-
"""Таблички GG3, юниты 2-8, третья версия (правка Анны 29.12.2026: «запутанно, не нравится выделение цветов»).
Образец - таблички SM3: одна тема, коротко, один цвет на карточку (второй - только у второй колонки сравнения).
    cd /home/user/classroom && python3 builds/gg3/tablichki/v3.py   → v3.json, v3_preview.html
"""
import json,re
src=open('builds/sm3/tablichki/tablichki.py',encoding='utf8').read()
exec(src[:src.index('# ═══ Юнит 0')])        # те же кирпичики, что в SM3
C={}
LID={'2.2':'151f58d2-3a64-40e3-aeb2-007cfd4b5ccc','2.3':'e5d38360-04c5-4ec6-8052-c890343bb6d3','2.4':'160d97ff-9e16-4efe-ac34-2c5a8d791e6f','3.2':'fb19d402-d6e8-4ce0-891d-6ec34a192545','3.3':'93cfcc6f-5c08-4172-b52d-a20a25955054','3.4':'c0285263-a1bb-41f8-8d5f-088cb284505b','4.2':'5fb7546c-35db-439c-bfbc-b5284dabc502','4.3':'2c068ce3-6a53-49e7-b35f-592f717414d3','4.4':'6d6e6f45-e300-408c-83ba-c21ffa601136','5.2':'a80af37e-cb36-4705-a9fa-c2fa11724dd6','5.3':'7de62d09-e2ab-4052-9bba-bead189288ed','5.4':'c4414d73-9fe9-4617-9908-4234f1df90fd','6.2':'0ec42261-5b31-428a-9933-84ac303a3a1c','6.3':'187d7f7f-436e-4a61-8e2c-fc85ca5227ae','6.4':'0688534c-d2f0-4cbf-997e-cdee616e5af8','7.2':'41fbe612-4f63-498d-a3f8-e7ee76f9a258','7.3':'0f11e14a-905c-4b81-9ff6-6657728107ee','7.4':'ceb10a00-5a91-4f4f-9e5f-802da1f97b0c','8.2':'43d10177-c96f-4ff2-b282-8d6e036c5824','8.3':'6eaee98b-a4b1-4ebe-8776-f045f4ef53ea','8.4':'ae67294b-508f-4e5f-ba9f-867b9413c590'}
S1,S2=('#1F4E7A','#F2F7FC'),('#B4530F','#FFF6EF')     # две колонки сравнения: синяя и оранжевая
G='#2F6FB8'                                             # цвет всех карточек один
def T(k,zag,telo):
    y,d=k.split('.'); karta(int(y),int(d),LID[k],0,True,G,zag,telo)
def sr(a,b,r): return sravnenie((a,)+S1,(b,)+S2,r)
def pr1(e,r): return primer(e,r,SIN_T)
def pr2(e,r): return primer(e,r,ORA_T)
def fr(*l): return stroki_fraz(list(l),SIN_T)
def z(t): return f'<p style="margin:14px 0 4px;font-weight:700;color:{SIN_T}">{t}</p>'      # подзаголовок без заливки
def sov(zag,*l): return podskazka(SIN,SIN_F,'💡',zag,'<br>'.join(l))
def f(t): return formula(t,SIN_T,SIN_F)
def mk(*w): return z('Слова-подсказки')+chipy(list(w),SIN_CH,SIN_T)

T('2.2','Сравниваем: bigger и the biggest',
 vved('Сравниваем двоих: <b>bigger than</b>, «больше, чем». Выбираем одного из всех: <b>the biggest</b>, «самый большой».')
 +tabl(['Какое слово','Сравниваем двоих','Самый из всех'],[
  ['короткое','<b>small → smaller</b>','<b>the smallest</b>'],
  ['на конце <b>e</b>: добавляем только <b>r</b> или <b>st</b>','<b>nice → nicer</b>','<b>the nicest</b>'],
  ['на конце <b>y</b>, даже если слово длинное: <b>y</b> меняем на <b>i</b>','<b>funny → funnier</b>','<b>the funniest</b>'],
  ['короткое, на конце одна гласная и одна согласная: согласную удваиваем','<b>hot → hotter</b>','<b>the hottest</b>'],
  ['длинное: два слога и больше','<b>more interesting</b>','<b>the most interesting</b>'],
  ['не по правилу','<b>good → better<br>bad → worse</b>','<b>the best<br>the worst</b>']],(40,30,30))
 +z('Примеры')
 +fr(('A car is faster than a bike.','Машина быстрее велосипеда.'),('This is the funniest book in the library.','Это самая смешная книга в библиотеке.'))
 +sov('Не удваиваем w','<b>slow → slower</b>, <b>low → lower</b>')
 +oshibka(net_da('more bigger','bigger'),net_da('the most funniest','the funniest')))

T('2.3','too, enough и as … as',
 vved('<b>too</b> и <b>enough</b> показывают, подходит нам что-то или нет.')
 +sr('too: «слишком»','enough: «достаточно»',[
  ('Где стоит','<b>перед</b> словом:<br><b>too small</b>','<b>после</b> слова:<br><b>big enough</b>'),
  ('Пример',pr1('This hat is too small.','Эта шапка слишком маленькая.'),pr2('This hat is big enough.','Эта шапка достаточно большая.')),
  ('С not',pr1('It isn’t too expensive.','Это не слишком дорого.'),pr2('It isn’t warm enough.','Это недостаточно тёплое.'))])
 +z('as … as: «такой же, как»')
 +fr(('My bag is as big as your bag.','Моя сумка такая же большая, как твоя.'),('My bag isn’t as big as your bag.','Моя сумка не такая большая, как твоя.'))
 +oshibka(net_da('enough big','big enough'),net_da('as bigger as','as big as')))

T('2.4','Разговор в магазине одежды',
 vved('Прочитай и повтори вслух.')
 +z('Говорит продавец')
 +fr(('Can I help you?','Вам помочь?'),('What size are you?','Какой у вас размер?'),('Yes, we do. Here you are.','Да, есть. Вот, пожалуйста.'),('Sorry, we don’t.','К сожалению, нет.'),('The changing rooms are over there.','Примерочные вон там.'))
 +z('Говоришь ты')
 +fr(('No, thanks. I’m just looking.','Нет, спасибо. Я просто смотрю.'),('I’m looking for a T-shirt.','Я ищу футболку.'),('I’m a small.','У меня маленький размер.'),('Do you have this in a medium?','А есть такая же, но среднего размера?'),('Can I try it on?','Можно это примерить?'),('How much is it?','Сколько это стоит?'))
 +sov('it или them','Одна вещь: Can I try <b>it</b> on?<br>Джинсы, туфли, очки: Can I try <b>them</b> on? How much are <b>they</b>?'))

T('3.2','Past Simple: что было и чего не было',
 vved('Рассказываем о том, что уже закончилось: вчера, на прошлой неделе, летом.')
 +sr('Было','Не было',[
  ('Пра&shy;вильный глагол',pr1('We played tennis.','Мы играли в теннис.'),pr2('We didn’t play tennis.','Мы не играли в теннис.')),
  ('Непра&shy;вильный глагол',pr1('She went to the park.','Она ходила в парк.'),pr2('She didn’t go to the park.','Она не ходила в парк.')),
  ('was: I, he, she, it',pr1('It was cold.','Было холодно.'),pr2('It wasn’t cold.','Было не холодно.')),
  ('were: you, we, they',pr1('They were happy.','Они были рады.'),pr2('They weren’t happy.','Они были не рады.'))])
 +sov('Как пишем -ed','<b>stay → stayed</b>: просто добавляем<br><b>explore → explored</b>: на конце уже есть <b>e</b>, добавляем только <b>d</b><br><b>try → tried</b>: на конце согласная и <b>y</b>, меняем <b>y</b> на <b>i</b><br>Неправильные формы учим наизусть: <b>go → went</b>, <b>eat → ate</b>')
 +mk('yesterday','last week','last summer','two days ago')
 +oshibka(net_da('I didn’t went','I didn’t go')))

T('3.3','Как спросить о прошлом',
 vved('О действии спрашиваем с <b>Did</b>. С <b>was</b> и <b>were</b> слово <b>did</b> не нужно: они сами встают в начало.')
 +sr('Did …?','Was / Were …?',[
  ('О чём вопрос','что делали:<br>ходили, ели, играли','каким было, где были'),
  ('Вопрос',pr1('Did you go to the zoo?','Вы ходили в зоопарк?'),pr2('Was the trip good?','Поездка была хорошая?')),
  ('Да','<b>Yes, we did.</b>','<b>Yes, it was.</b>'),
  ('Нет','<b>No, we didn’t.</b>','<b>No, it wasn’t.</b>'),
  ('Со словом-вопросом',pr1('Where did you go?','Куда вы ходили?'),pr2('Where were you?','Где вы были?'))])
 +sov('was или were','<b>Was</b> I / he / she / it …?<br><b>Were</b> you / we / they …?')
 +oshibka(net_da('Did you went?','Did you go?'),net_da('Did it was good?','Was it good?')))

T('3.4','Вежливые просьбы',
 vved('Прочитай и повтори вслух. <b>Could</b> звучит ещё вежливее, чем <b>can</b>.')
 +z('Прошу что-то для себя: Can I …?')
 +fr(('Can I have the map, please?','Можно мне карту, пожалуйста?'),('Can I borrow your pen?','Можно взять твою ручку?'))
 +z('Прошу другого что-то сделать: Can you …? Could you …?')
 +fr(('Can you help me, please?','Поможешь мне?'),('Could you give me the key, please?','Дай мне, пожалуйста, ключ.'))
 +z('Отвечаю')
 +fr(('Yes, of course. Here you are.','Да, конечно. Держи.'),('Yes, no problem.','Да, без проблем.'),('Not now, sorry. I’m busy.','Извини, не сейчас. У меня дела.'))
 +sov('borrow или lend','<b>Can I borrow</b> your phone? Я беру.<br><b>Can you lend me</b> your phone? Ты даёшь.')
 +sov('Когда отвечаем you can’t','Только на вопрос <b>Can I …?</b><br>Can I use your phone? — <b>Sorry, you can’t.</b> I’m using it.')
 +oshibka(net_da('Can you to help me?','Can you help me?')))

T('4.2','Past Continuous: чем были заняты',
 vved('Говорим, что происходило в определённый момент: вчера в три часа человек был чем-то занят.')
 +f('was / were &nbsp;+&nbsp; глагол с -ing')
 +sr('was','were',[
  ('Кто','<b>I · he · she · it</b>','<b>you · we · they</b>'),
  ('Да',pr1('She was sleeping.','Она спала.'),pr2('They were dancing.','Они танцевали.')),
  ('Нет',pr1('He wasn’t reading.','Он не читал.'),pr2('We weren’t running.','Мы не бежали.')),
  ('Вопрос и ответ','<b>Was he cooking?</b><br>Yes, he was. / No, he wasn’t.','<b>Were they playing?</b><br>Yes, they were. / No, they weren’t.')])
 +mk('at 3 p.m. yesterday','at ten o’clock last night','at 9 a.m. last Sunday')
 +sov('Спросили тебя, отвечай о себе','<b>Were you</b> sleeping? Yes, <b>I was</b>. / No, <b>I wasn’t</b>.')
 +oshibka(net_da('They were play','They were playing')))

T('4.3','when и наречия',
 vved('Одно действие шло, и вдруг случилось другое. Их соединяет слово <b>when</b>.')
 +sr('Что шло','Что вдруг случилось',[
  ('Время','Past Continuous:<br><b>was / were + -ing</b>','Past Simple:<br><b>came, stopped, saw</b>'),
  ('Пример',pr1('We were having dinner','Мы ужинали,'),pr2('when the phone rang.','когда зазвонил телефон.'))])
 +sov('Как пишем -ing','<b>make → making</b>: <b>e</b> на конце убираем<br><b>sit → sitting</b>: короткий глагол, удваиваем согласную')
 +z('Как он это делал? Наречия')
 +tabl(['Какое слово','Что делаем','Пример'],[
  ['обычное','добавляем <b>-ly</b>','<b>slow → slowly</b>'],
  ['на конце <b>y</b>','<b>y</b> меняем на <b>i</b> и добавляем <b>-ly</b>','<b>happy → happily</b>'],
  ['не по правилу','запоминаем','<b>good → well<br>fast → fast</b>']],(32,34,34))
 +fr(('She opened the box carefully.','Она осторожно открыла коробку.'),)
 +oshibka(net_da('He runs fastly','He runs fast'),net_da('She sings good','She sings well')))

T('4.4','Как поддержать друга',
 vved('Прочитай и повтори вслух.')
 +z('Спрашиваем')
 +fr(('You look upset. What’s wrong?','У тебя грустный вид. Что не так?'),('What happened?','Что случилось?'))
 +z('Сочувствуем')
 +fr(('I’m so sorry to hear that.','Мне очень жаль.'),('That’s a shame.','Как обидно.'),('Oh, that’s terrible!','Ох, какой ужас!'))
 +z('Предлагаем помощь')
 +fr(('Can I help?','Помочь тебе?'),('Why don’t you ask your brother?','Может, попросишь брата?'))
 +z('Отвечаем')
 +fr(('Yes, please.','Да, пожалуйста.'),('That’s a good idea. Thanks.','Хорошая мысль. Спасибо.'),('No, not really. But thank you.','Нет, не нужно. Но спасибо.'))
 +oshibka(net_da('Why don’t you to ask Tom?','Why don’t you ask Tom?')))

T('5.2','have to и don’t have to',
 vved('<b>have to</b>: нужно, это обязанность. <b>don’t have to</b>: делать не обязательно, но и не запрещено.')
 +sr('Нужно','Не нужно, можно не делать',[
  ('I · you · we · they',pr1('I have to get up early.','Мне нужно рано вставать.'),pr2('I don’t have to get up early.','Мне не нужно рано вставать.')),
  ('he · she · it',pr1('She has to work today.','Ей нужно сегодня работать.'),pr2('She doesn’t have to work today.','Ей не нужно сегодня работать.'))])
 +z('Вопрос и ответ')
 +fr(('Do you have to wait? — Yes, I do.','Тебе нужно ждать? — Да.'),('Does he have to wait? — No, he doesn’t.','Ему нужно ждать? — Нет.'))
 +oshibka(net_da('He have to go','He has to go'),net_da('Does she has to go?','Does she have to go?')))

T('5.3','should: даём совет',
 vved('Говорим, что лучше сделать, а чего лучше не делать. Форма одна для всех: <b>I should</b>, <b>he should</b>, <b>they should</b>.')
 +f('should / shouldn’t &nbsp;+&nbsp; глагол без to')
 +sr('should: стоит','shouldn’t: не стоит',[
  ('Пример',pr1('You should drink water.','Тебе стоит попить воды.'),pr2('You shouldn’t run.','Тебе не стоит бегать.')),
  ('Ещё пример',pr1('He should see a doctor.','Ему стоит сходить к врачу.'),pr2('She shouldn’t eat sweets.','Ей не стоит есть сладкое.'))])
 +z('Вопрос и ответ')
 +fr(('Should I open the window? — Yes, you should.','Мне открыть окно? — Да.'),('Should we wait? — No, you shouldn’t.','Нам стоит подождать? — Нет.'))
 +oshibka(net_da('You should to rest','You should rest'),net_da('He shoulds rest','He should rest')))

T('5.4','Разговор о самочувствии',
 vved('Прочитай и повтори вслух.')
 +z('Спрашиваем')
 +fr(('What’s the matter?','Что с тобой?'),('What’s wrong?','Что не так?'))
 +z('Отвечаем')
 +fr(('I don’t feel very well.','Я не очень хорошо себя чувствую.'),('I feel terrible.','Мне очень плохо.'),('I’ve got a sore throat.','У меня болит горло.'))
 +z('Даём совет')
 +fr(('I think you should see the dentist.','Думаю, тебе стоит сходить к зубному.'),('Why don’t you lie down?','Может, приляжешь?'),('Put some ice on it.','Приложи лёд.'))
 +z('Соглашаемся')
 +fr(('Yes, you’re right.','Да, ты прав (права).'),('That’s a good idea.','Хорошая мысль.'))
 +oshibka(net_da('Why don’t you to lie down?','Why don’t you lie down?')))

T('6.2','Present Perfect: что уже сделано',
 vved('Дело сделано, и важен результат, а не время. Обед готов: <b>I have made lunch.</b>')
 +f('have / has &nbsp;+&nbsp; третья форма глагола')
 +sr('Сделано','Ещё не сделано',[
  ('I · you · we · they',pr1('We have washed the cups.','Мы помыли чашки.'),pr2('We haven’t washed the cups.','Мы не помыли чашки.')),
  ('he · she · it',pr1('Dad has cooked lunch.','Папа приготовил обед.'),pr2('Dad hasn’t cooked lunch.','Папа не приготовил обед.'))])
 +z('Третья форма')
 +tabl(['Правильные глаголы','Неправильные глаголы: учим наизусть'],[
  ['<b>cook → cooked</b>: добавляем <b>-ed</b><br><b>bake → baked</b>: <b>e</b> уже есть, добавляем <b>d</b><br><b>tidy → tidied</b>: <b>y</b> меняем на <b>i</b><br><b>chop → chopped</b>: удваиваем согласную','<b>eat → eaten<br>drink → drunk<br>make → made<br>put → put<br>buy → bought<br>bring → brought</b>']],(58,42))
 +oshibka(net_da('I have ate','I have eaten'),net_da('She have made','She has made')))

T('6.3','Вопросы: Have you …? Have you ever …?',
 vved('Спрашиваем, сделано ли дело или было ли такое хоть раз в жизни. <b>Have</b> или <b>has</b> выходит вперёд.')
 +f('Have / Has &nbsp;+&nbsp; кто &nbsp;+&nbsp; третья форма?')
 +sr('Have …?','Has …?',[
  ('Кто','<b>I · you · we · they</b>','<b>he · she · it</b>'),
  ('Вопрос',pr1('Have you ever made soup?','Ты когда-нибудь варил(а) суп?'),pr2('Has she ever made soup?','Она когда-нибудь варила суп?')),
  ('Да','<b>Yes, I have.</b>','<b>Yes, she has.</b>'),
  ('Нет','<b>No, I haven’t.</b>','<b>No, she hasn’t.</b>')])
 +sov('ever и never','О деле спрашиваем без <b>ever</b>: <b>Have you made the soup?</b> Ты уже сварил суп?<br>Было ли такое хоть раз в жизни: <b>Have you ever made soup?</b><br><b>never</b>, «никогда», ставим в ответ: <b>I’ve never made soup.</b>')
 +oshibka(net_da('Yes, I have made.','Yes, I have.'),net_da('I haven’t never made soup','I have never made soup')))

T('6.4','Что ты будешь? Говорим о выборе',
 vved('Прочитай и повтори вслух.')
 +z('Предлагаем выбор')
 +fr(('Would you like juice or water?','Хочешь сок или воду?'),('Would you like to play tennis or chess?','Хочешь поиграть в теннис или в шахматы?'))
 +z('Выбираем')
 +fr(('I’d like juice, please.','Мне сок, пожалуйста.'),('I’d prefer water.','Я лучше выпью воды.'),('I don’t mind. You choose.','Мне всё равно. Выбирай ты.'))
 +sov('Когда нужен to','Перед глаголом <b>to</b> нужен: I’d like <b>to play</b> chess.<br>Перед едой и вещами не нужен: I’d like <b>juice</b>.')
 +oshibka(net_da('Would you like play?','Would you like to play?'),net_da('I’d like to juice','I’d like juice')))

T('7.2','Present Continuous: сейчас и в планах',
 vved('Форма одна, а значения два. Подсказывает слово времени. Если его нет, смотри по смыслу: <b>Look! They’re playing.</b> Это сейчас.')
 +f('am / is / are &nbsp;+&nbsp; глагол с -ing')
 +sr('Прямо сейчас','Уже договорились',[
  ('Пример',pr1('I’m playing tennis now.','Я сейчас играю в теннис.'),pr2('I’m playing tennis tomorrow.','Завтра я играю в теннис.')),
  ('Слова-подсказки',chipy(['now','right now','at the moment'],SIN_CH,SIN_T),chipy(['tonight','tomorrow','next week','on Friday','at 5 p.m.'],ORA_CH,ORA_T))])
 +z('О планах: вопрос и отрицание')
 +fr(('Are you playing tennis tomorrow?','Ты завтра играешь в теннис?'),('What are you doing on Friday?','Что ты делаешь в пятницу?'),('She isn’t coming tonight.','Сегодня вечером она не придёт.'))
 +oshibka(net_da('I playing tennis tomorrow','I’m playing tennis tomorrow')))

T('7.3','must, mustn’t и can: правила',
 vved('Говорим, что нужно делать, чего нельзя и что можно. Форма одна для всех, <b>to</b> после них не ставим.')
 +tabl(['Слово','Что значит','Пример'],[
  ['<b>must</b>','нужно, это правило',pr1('You must wash your hands.','Нужно мыть руки.')],
  ['<b>mustn’t</b>','нельзя, запрещено',pr1('You mustn’t shout here.','Здесь нельзя кричать.')],
  ['<b>can</b>','можно, разрешено',pr1('You can play now.','Теперь можно поиграть.')]],(20,32,48))
 +sov('Просим разрешения','<b>Can I</b> open the window? — Можно открыть окно?')
 +oshibka(net_da('You must to listen','You must listen'),net_da('She musts listen','She must listen')))

T('7.4','Приглашаем друга',
 vved('Прочитай и повтори вслух.')
 +z('Приглашаем')
 +fr(('Are you free on Sunday?','У тебя есть время в воскресенье?'),('Would you like to go swimming?','Хочешь пойти поплавать?'),('Do you want to come to my house?','Хочешь прийти ко мне?'))
 +z('Соглашаемся')
 +fr(('Yes, I’d love to. What time?','Да, с удовольствием. Во сколько?'),('That sounds great!','Звучит здорово!'))
 +z('Вежливо отказываемся')
 +fr(('I’d love to, but I’m busy.','Мне бы хотелось, но у меня дела.'),('I’m sorry, I can’t come.','Извини, у меня не получится.'),('Sorry, maybe next time.','Извини, может, в другой раз.'))
 +oshibka(net_da('Would you like go swimming?','Would you like to go swimming?')))

T('8.2','will и won’t: что будет',
 vved('Говорим о будущем: что, как мы думаем, случится. Форма одна для всех: <b>I will</b>, <b>she will</b>, <b>they will</b>.')
 +f('will / won’t &nbsp;+&nbsp; глагол')
 +sr('will: будет','won’t: не будет',[
  ('Пример',pr1('She will be a doctor.','Она станет врачом.'),pr2('She won’t be a teacher.','Она не станет учителем.')),
  ('Коротко','<b>I’ll, you’ll, he’ll, she’ll, we’ll, they’ll</b>','<b>won’t</b> = will not')])
 +z('Вопрос и ответ')
 +fr(('Will he win? — Yes, he will.','Он победит? — Да.'),('Will they come? — No, they won’t.','Они придут? — Нет.'),('Where will you work?','Где ты будешь работать?'))
 +mk('next year','in ten years','when I’m older','one day (когда-нибудь)')
 +oshibka(net_da('He will plays','He will play'),net_da('I will to live here','I will live here')))

T('8.3','Вопросительные слова',
 vved('Вопросительное слово стоит первым. За ним слово-помощник: <b>do, does, did, is, are, will</b>. Потом кто и что делает.')
 +tabl(['Слово','О чём спрашивает','Пример'],[
  ['<b>What</b>','что, какой','<b>What</b> are you reading?'],
  ['<b>What time</b>','во сколько','<b>What time</b> do you get up?'],
  ['<b>Where</b>','где, куда','<b>Where</b> do you live?'],
  ['<b>When</b>','когда','<b>When</b> did you come?'],
  ['<b>Why</b>','почему','<b>Why</b> is he sad?'],
  ['<b>How often</b>','как часто','<b>How often</b> does she run?'],
  ['<b>Who</b>','кто, кого','<b>Who</b> will you invite?']],(24,30,46))
 +sov('Who: кто это сделал или кому, кого','<b>Who helped Tom?</b> Кто помог Тому? Спрашиваем, кто это сделал, поэтому <b>did</b> не нужен.<br><b>Who did Tom help?</b> Кому помог Том? Спрашиваем, кому, поэтому <b>did</b> нужен.')
 +oshibka(net_da('Where you live?','Where do you live?')))

T('8.4','Согласен или не согласен',
 vved('Прочитай и повтори вслух.')
 +z('Соглашаемся')
 +fr(('I agree with you.','Я согласен (согласна) с тобой.'),('You’re right.','Ты прав (права).'),('That’s true.','Это правда.'),('That’s what I think too.','Я тоже так думаю.'))
 +z('Не соглашаемся')
 +fr(('I disagree. / I don’t agree.','Я не согласен (не согласна).'),('I don’t think so.','Я так не думаю.'),('That’s not true.','Это неправда.'))
 +z('Объясняем почему')
 +fr(('I agree because it’s fun.','Я согласен (согласна), потому что это весело.'),)
 +sov('Чтобы не обидеть','<b>You’re wrong</b>, «ты не прав (не права)», звучит резко. <b>I don’t think so</b> вежливее.')
 +oshibka(net_da('I’m agree','I agree'),net_da('I agree you','I agree with you')))

TEGI = set('p div span br b strong i em u s table tr td th'.split())


def proverit(k, h):
    o = []
    if 'url(' in h: o.append('url(')
    o += ['тег ' + t for t in set(re.findall(r'</?([a-zA-Z0-9]+)', h)) if t.lower() not in TEGI]
    for t in TEGI - {'br'}:
        if len(re.findall(rf'<{t}[ >]', h)) != h.count(f'</{t}>'): o.append('не закрыт ' + t)
    if 'max-width:680px' not in h or 'font-size:15px' not in h: o.append('размеры')
    if re.search(r"[A-Za-z]'[a-z]", h): o.append("прямой апостроф")
    return [k + ': ' + x for x in o]

if __name__=='__main__':
    assert set(LID)=={f"{v['y']}.{v['dz']}" for v in C.values()}
    json.dump(C,open('builds/gg3/tablichki/v3.json','w'),ensure_ascii=False,indent=1)
    h='<meta charset=utf-8><style>body{font-family:Montserrat,Arial,sans-serif;margin:16px;background:#fff}.k{width:680px;max-width:100%;margin:0 0 28px}</style>'
    for k,v in C.items(): h+=f'<div class=k id="{k.replace(":","_")}">{v["html"]}</div>'
    open('builds/gg3/tablichki/v3_preview.html','w').write(h)
    for k,v in C.items():
        o=proverit(k,v['html'])
        if o: print('!!',o)
        print(k,len(re.sub('<[^>]+>',' ',v['html']).split()),end=' ')
