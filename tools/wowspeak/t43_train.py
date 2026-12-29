#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':43,
 'useful_kind':'role-play','icons':'train','adv_unit':'phrase',
 # У функциональной темы словарь Advanced - это целые фразы.
 # «Лишнее слово» и «табу» на фразах не играются: в раунде четыре
 # предложения, а описать фразу, не называя её слов, нельзя. Поэтому
 # здесь свой набор игр из тех трёх, что фразы выдерживают.
 'games_adv':('board','quiz','twotruths'),
 'theme':'Buying train tickets',
 'video':'https://youtu.be/enpQqJkYBaY',
 'emoji':['🚆','🎫','🕐',['🚆','🎫','🕐','🧳','🪑','🏛️']],
 'bg':'E4EEFA','g1':'D4ECFF','g2':'FFE6D0','g3':'D4F5E6',
 'vocab_title':'🚆 New words! 🎫',
 # Слова набора разные по числу и типу, «This is a {w}» не годится.
 'tf_template':'The word is: {w}.',
 # Целевых слов в лид-ине и разминке нет.
 # Чек-ин «шкала»: плашка просит цифру от 1 до 5, значит и варианты
 # должны быть цифрами. Раньше плашка говорила «rate 1 to 5»,
 # заметка преподавателю - «назови число», а на слайде стояли
 # рожицы, и никакой шкалы не было вовсе. Аня, 28.12.2026.
 'mood_beg':'Give your day a number from 1 to 5 — and say why.',
 'mood_adv':'Give your day a number from 1 to 5 — and say why.',
 'moods_beg':[('1️⃣','Rough'),('2️⃣','Slow'),('3️⃣','So-so'),('4️⃣','Fine'),('5️⃣','Great')],
 'moods_adv':[('1️⃣','Rough'),('2️⃣','Slow'),('3️⃣','So-so'),('4️⃣','Fine'),('5️⃣','Great')],
 'lead':[('Hands up if you travelled by train last year.','🙋'),
         ('Hands up if you like long journeys.','🛤️'),
         ('Hands up if you always sit by the window.','🪟'),
         ('Hands up if you ever travelled alone.','🧍'),
         ('Hands up if you were ever late for one.','⏰'),
         ('Hands up if you sleep on the way.','😴')],
 'lead_adv':[('Hands up if you book everything on your phone.','📱'),
             ('Hands up if you would rather queue than use a machine.','🧍'),
             ('Hands up if you arrive half an hour early.','⏱️'),
             ('Hands up if you have asked a stranger for directions.','🗺️'),
             ('Hands up if you would travel ten hours to save money.','💸'),
             ('Hands up if trains beat planes.','✈️')],
 # Ролик без речи: формат «угадай, что говорят» в нём пустой.
 # Вопросы переписаны под то, что в видео действительно есть.
 'vq':[('Before you watch — guess where this happens.','🔮'),
       ('Guess two things they will need to ask for.','2️⃣'),
       ('Now watch: were you right?','✅')],
 'w1012':['ticket','train','platform','station','timetable','seat'],
 'w13':['ticket','platform','station','timetable','luggage','seat number'],
 # Цепочка: после КАЖДОЙ подсказки идёт «Add one», иначе цепочка
 # рвётся на третьем шаге. Так Аня поправила деку руками 27.12.2026 -
 # переношу в спек, чтобы пересборка это не стёрла.
 'mini_title':'🔗 Word chain','mini_frame':'Keep the chain going — each person adds one thing.',
 'it1012':[('Start: at a station you can see ___ .','🏛️'),
           ('Add one: and ___ .','➕'),
           ('Now only things you take with you.','🎒'),
           ('Add one: and ___ .','➕'),
           ('Only things you can hear there.','👂'),
           ('Add one: and ___ .','➕'),
           ('Only things that go wrong on a journey.','😬'),
           ('Add one: and ___ .','➕')],
 'it13':[('Start: at a station you can see ___ .','🏛️'),
         ('Add one: and ___ .','➕'),
         ('Now only things you pay for there.','💳'),
         ('Add one: and ___ .','➕'),
         ('Only things that save you time.','⏱️'),
         ('Add one: and ___ .','➕'),
         ('Only things that go wrong on a journey.','😬'),
         ('Add one: and ___ .','➕')],
 'speak_title':'🗣️ At the ticket office! 🎫',
 'frame_hint':'One of you sells the tickets, one of you buys. Then swap.',
 'frames':['Hello, one ticket to ___ , please.','What time is the next one?',
           'Which platform is it?','How much is that?',
           'Thank you very much.'],
 'bye':'🚆 See you next time! 💙',
 'adv1012':[('A return ticket to Moscow, please.','You ask for the ticket you want.'),
            ('Single or return?','The clerk asks which kind you need.'),
            ('What time is the next train?','You ask when the next one leaves.'),
            ('Which platform?','You ask where the train leaves from.'),
            ('How much is it?','You ask the price before you pay.'),
            ('Platform four.','The answer you must catch first time.')],
 'adv13':[('A return to Moscow, leaving this evening.','Where, which kind, and roughly when.'),
          ('Single or return?','The clerk asks which kind you need.'),
          ('Is there anything earlier?','You ask for a better time.'),
          ('Which platform does it go from?','You ask where to wait.'),
          ('Do I have to change?','You ask if it is one train or two.'),
          ('The 6:40 is delayed.','Bad news you have to answer.')],
 'odd_rounds':[(['platform','station','timetable','luggage'],3),  # три на вокзале, одно твоё
               (['ticket','seat number','platform','suitcase'],3),
               (['arrive','leave','change','pack'],3),            # три в пути, одно до него
               (['delayed','cancelled','on time','sold out'],2)], # три плохие новости, одно хорошая
 'disc1012':{'headline':'At the ticket office 🎫','statement':'🎫 Role-play: one sells the tickets, one buys. Then swap.',
   'options':['I am buying 🎫','I am selling 🏢','Swap 🔁'],
   'tasks':['Buyer: ask for your ticket, the time and the platform.',
            'Seller: answer all three and ask single or return.',
            'Swap and do it again to a different city.']},
 'disc13':{'headline':'At the ticket office 🎫','statement':'🎫 Role-play: you need to be there by six, and the direct train is full.',
   'options':['I am buying 🎫','I am selling 🏢','Swap 🔁'],
   'tasks':['Buyer: open with where, which type and roughly when.',
            'Seller: the direct train is full - offer a change and a later time.',
            'Swap. The second buyer must ask about the delay before they pay.']},
 'board1012':['Where did you last go by train?','Do you like window or aisle?',
              'What do you do on a long journey?','Have you ever missed one?',
              'Train or bus — and why?','What do you always pack?'],
 'board13':['Train or plane for six hours?','Do you book early or turn up?',
            'What is the worst journey you remember?','Should tickets be cheaper for students?',
            'Could you do this in English abroad?','What would you ask before you pay?'],
 's9_beg':'Beginners разыгрывают покупку билета по рамкам: куда, во сколько, какая платформа. Потом меняются.',
 's9_adv1012':'MAIN SPEAKING (ролевая): касса. Требуй фразы со слайда: return ticket, which platform, how much. Обязательно меняются ролями.',
 's9_adv13':'MAIN SPEAKING (ролевая): прямой поезд занят. Требуй is there anything earlier и do I have to change. Второй покупатель спрашивает про задержку до оплаты.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_train')
