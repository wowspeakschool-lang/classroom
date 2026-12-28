#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':36,
 'useful_kind':'debate','icons':'cats','theme':'Cats vs dogs',
 'video':'https://youtu.be/DJXOGPK5a24',
 'emoji':['🐱','🐶','🐾',['🐱','🐶','🐾','🦴','🥣','🏠']],
 'bg':'FFF0E0','g1':'FFE6D0','g2':'D4ECFF','g3':'D4F5E6',
 'vocab_title':'🐾 New words! 🐱',
 # Целевых слов в лид-ине и разминке нет.
 'mood_beg':'Pick the weather that matches your day.',
 'mood_adv':'Pick the weather that matches your day.',
 'moods_beg':[('☀️','Sunny'),('⛅','Bright'),('☁️','Grey'),('🌧️','Rainy'),('⛈️','Stormy')],
 'moods_adv':[('☀️','Sunny'),('⛅','Bright'),('☁️','Grey'),('🌧️','Rainy'),('⛈️','Stormy')],
 'lead':[('Finish it: the best thing about animals is ___ .','💛'),
         ('Finish it: I would never keep a ___ at home.','🚫'),
         ('Finish it: the noisiest animal I know is ___ .','📢'),
         ('Finish it: at my house the animal rules are ___ .','🏠'),
         ('Finish it: if I lived on a farm I would ___ .','🚜'),
         ('Finish it: people who have no animals ___ .','🤔')],
 'lead_adv':[('Finish it: people choose an animal that is ___ like them.','🪞'),
             ('Finish it: keeping an animal in a flat is ___ .','🏢'),
             ('Finish it: the hardest part of looking after one is ___ .','😮‍💨'),
             ('Finish it: children ask for one because ___ .','🧒'),
             ('Finish it: an animal changes a family because ___ .','👨‍👩‍👧'),
             ('Finish it: people who post about theirs online are ___ .','📱')],
 'vq':[('Before you watch — guess which side the video takes.','🔮'),
       ('Guess two arguments it will use.','2️⃣'),
       ('Now watch: were you right?','✅')],
 'w1012':['cat','dog','food','lead','brush','toy'],
 'w13':['cat','dog','bowl','lead','vet','collar'],
 # Клубы идут в зуме: ходить по классу некуда. Аня, 28.12.2026:
 # «задание поспрашивать у людей вокруг - это норм в онлайне?»
 'mini_title':'🔎 Find someone who','mini_frame':'Ask the group one by one — find a name for every line.',
 'it1012':[('…lives with an animal right now.','🏠'),
           ('…walks one every morning.','🌅'),
           ('…is a bit afraid of big ones.','😨'),
           ('…wants one but is not allowed.','🙅'),
           ('…knows the name of a neighbour’s animal.','👋'),
           ('…washes one at home.','🛁')],
 'it13':[('…lives with an animal right now.','🏠'),
         ('…takes one to the doctor.','🩺'),
         ('…thinks flats are the wrong place for them.','🏢'),
         ('…would choose a quiet one every time.','🤫'),
         ('…looks after somebody else’s.','🤝'),
         ('…could not do it for a whole year.','📆')],
 'speak_title':'🗣️ My perfect pet! 🐾',
 'frame_hint':'Tell us which one you would pick and what your day with it looks like.',
 'frames':['I would pick a ___ .','Its name would be ___ .',
           'Every morning we ___ .','The hard part would be ___ .',
           'I would never ___ .'],
 'bye':'🐾 See you next time! 🧡',
 'adv1012':[('loyal','it stays with you even on the days you are no fun'),
            ('independent','it does not need you standing next to it all day'),
            ('train','to teach it to do what you ask, again and again'),
            ('take care of','to feed it, clean it and notice when it is ill'),
            ('prefer','to like one more than the other when you must choose'),
            ('gentle','careful and soft, never rough with small children')],
 'adv13':[('loyal','it picks you once and never changes its mind'),
          ('independent','it runs its own day and lets you join in'),
          ('low-maintenance','it costs you little time, money and worry'),
          ('train','to teach it a habit until it does it without being asked'),
          ('take care of','to carry the whole job, not only the nice parts'),
          ('a dog person','somebody whose answer was decided years ago')],
 # Бытовые слова, на которые опираются раунды «лишнего»: уровень их
 # не проходил, но знает. Объявляем явно, чтобы было видно, на что
 # опирается игра, и чтобы сюда не просочились слова чужой деки.
 'odd_everyday':['feed'],
 'odd_rounds_1012':[(['loyal','gentle','independent','train'],3),      # три какой он, одно что делаешь ты
                    (['train','take care of','prefer','gentle'],3),    # три что делает человек, одно какой зверь
                    (['loyal','gentle','prefer','independent'],2),     # три про зверя, одно про твой выбор
                    (['gentle','loyal','independent','feed'],3)],      # три какой он, одно что делаешь каждый день
 'odd_rounds_13':[(['loyal','independent','low-maintenance','train'],3),      # три какой зверь, одно что делаешь ты
                  (['train','take care of','a dog person','low-maintenance'],2),  # три про уход, одно про человека
                  (['a dog person','loyal','independent','low-maintenance'],0),   # три про зверя, одно про хозяина
                  (['low-maintenance','loyal','take care of','independent'],2)],  # три какой зверь, одно что делаешь ты
 'disc1012':{'headline':'Which one wins? 🐾','statement':'🐾 "Dogs are better pets than cats." Agree or disagree?',
   'options':['Dogs ✅','Cats ❌','It depends 🤔'],
   'tasks':['Pick a side and give one reason - use loyal, independent, take care of.',
            'Answer the other side. What are they not saying about the work?',
            'Finish it: "I would change my mind if ___ ."']},
 'disc13':{'headline':'Which one wins? 🐾','statement':'🐾 People choose the animal that suits their life, not the one they love. True?',
   'options':['True ✅','False ❌','Half true 🤔'],
   'tasks':['Take a side - use loyal, independent, low-maintenance.',
            'The other side pushes: whose life is it really easier for, yours or the animal’s?',
            'Try to change one person’s mind. If nobody moves, say why not.']},
 'board1012':['Cat or dog — and why?','Who feeds the animal at your house?',
              'What is the hardest part of having one?','Should every child have one?',
              'Which animal would you never keep?','What would you call yours?'],
 'board13':['Are you a dog person or a cat person?','Is a flat a fair place for a dog?',
            'Who should pay the vet bills in a family?','Do people pick animals like themselves?',
            'Should there be a test before you get one?','What would make you give one up?'],
 's9_beg':'Beginners рассказывают про своего идеального питомца по рамкам: кого выберут, как пройдёт день. После каждого — два вопроса.',
 's9_adv1012':'MAIN SPEAKING (дебаты): собаки против кошек. Требуй loyal, independent, take care of. Третий ход — назвать условие.',
 's9_adv13':'MAIN SPEAKING (дебаты): выбирают под свою жизнь или по любви. Требуй low-maintenance, loyal, independent. В конце — попытка переубедить.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_cats')
