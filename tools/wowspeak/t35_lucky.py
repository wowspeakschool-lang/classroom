#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':35,
 'useful_kind':'survey','icons':'lucky',
 'theme':'Lucky and unlucky things',
 'theme_beg':'Lucky and unlucky things',
 'theme_adv':'Superstitions around the world',
 'video':'https://youtu.be/FcbSsKwzYq4',
 'emoji':['🍀','🐈‍⬛','🪞',['🍀','🐈‍⬛','🪞','🧲','☂️','🔢']],
 'bg':'E4F7E8','g1':'D4F5E6','g2':'FFE4F0','g3':'FFF7D4',
 'vocab_title':'🍀 New words! 🐈‍⬛',
 # Целевых слов в лид-ине и разминке нет: открываются на слайде слов.
 # Чек-ин «шкала»: плашка просит цифру от 1 до 5, значит и варианты
 # должны быть цифрами. Раньше плашка говорила «rate 1 to 5»,
 # заметка преподавателю - «назови число», а на слайде стояли
 # рожицы, и никакой шкалы не было вовсе. Аня, 28.12.2026.
 'mood_beg':'Give your day a number from 1 to 5 — and say why.',
 'mood_adv':'Give your day a number from 1 to 5 — and say why.',
 'moods_beg':[('1️⃣','Rough'),('2️⃣','Slow'),('3️⃣','So-so'),('4️⃣','Fine'),('5️⃣','Great')],
 'moods_adv':[('1️⃣','Rough'),('2️⃣','Slow'),('3️⃣','So-so'),('4️⃣','Fine'),('5️⃣','Great')],
 'lead':[('Some days just go well from the start.','🌤️'),
         ('I have a favourite number.','🔢'),
         ('Spilling salt means nothing at all.','🧂'),
         ('My grandmother knows more rules than I do.','👵'),
         ('Making a wish before you blow out candles works.','🎂'),
         ('People only remember the times it came true.','🧠')],
 'lead_adv':[('Every country invents the same rules with different objects.','🌍'),
             ('People who say they are not superstitious still knock on wood.','✊'),
             ('It is harmless, so there is no reason to stop.','🤷'),
             ('Sportspeople need their rituals more than anyone.','⚽'),
             ('Hotels that skip floor fourteen are being silly.','🏨'),
             ('Children learn these rules before they learn why.','🧒')],
 'vq':[('Count how many different countries they mention.','🔢'),
       ('Count how many rules are about animals.','🐾'),
       ('Watch again: which one surprised you most?','😮')],
 'w1012':['black cat','ladder','mirror','clover','horseshoe','number 13'],
 'w13':['black cat','mirror','clover','horseshoe','umbrella','number 13'],
 'mini_title':'✍️ Finish the sentence','mini_frame':'Finish it out loud — then say one more sentence about it.',
 'it1012':[('The luckiest day of my year is ___ .','📆'),
           ('Before a test I always ___ .','📝'),
           ('In my family nobody ever ___ .','🏠'),
           ('My lucky number is ___ because ___ .','🔢'),
           ('If I find a coin on the floor I ___ .','🪙'),
           ('One rule my grandparents taught me is ___ .','👴')],
 'it13':[('The luckiest day of my year is ___ .','📆'),
         ('Before something important I always ___ .','📝'),
         ('In my family nobody ever ___ .','🏠'),
         ('A rule I follow without believing it is ___ .','🤨'),
         ('One rule I think is pure nonsense is ___ .','🙄'),
         ('If I broke that rule tomorrow, ___ .','💥')],
 'speak_title':'🗣️ What is lucky for me! 🍀',
 'frame_hint':'Tell us your own rules — what you always do and what you never do.',
 'frames':['My lucky thing is ___ .','I always take it when ___ .',
           'In my family ___ is unlucky.','I never ___ before a test.',
           'I think these rules are ___ .'],
 'bye':'🍀 See you next time! 💚',
 'adv1012':[('lucky','when good things happen to you and you did nothing to earn them'),
            ('unlucky','when bad things keep happening and nobody can say why'),
            ('believe','to think it is true even when nobody can prove it'),
            ('bring luck','to make good things happen to the person who has it'),
            ('cross your fingers','to hope hard for something, with two fingers crossed'),
            ('touch wood','to say this so the good thing does not go wrong')],
 'adv13':[('superstition','a rule people follow although it has no reason behind it'),
          ('believe in','to accept that something works without any proof'),
          ('bring bad luck','to be the reason that things go wrong afterwards'),
          ('pass on','to give a rule or a story to the people after you'),
          ('make it up','to invent it and tell it as if it were true'),
          ('sign','a small thing that is supposed to tell you what is coming')],
 # Раунды только из слов СВОЕГО уровня: 10-12 Advanced и 13+ Advanced видят
 # разные словари, общий список раундов спрашивал бы чужие слова.
 'odd_rounds_1012':[(['lucky','bring luck','touch wood','unlucky'],3),   # три про удачу, одно про беду
                    (['cross your fingers','touch wood','believe','bring luck'],2),  # три делаешь руками, одно в голове
                    (['believe','lucky','unlucky','bring luck'],0)],     # три про саму удачу, одно про то, что ты думаешь
 'odd_rounds_13':[(['make it up','superstition','sign','bring bad luck'],0),  # три существуют сами, одно выдумано
                  (['believe in','pass on','make it up','sign'],3),           # три что люди делают, одно что замечают
                  (['superstition','bring bad luck','pass on','sign'],2),     # три про саму примету, одно что с ней делают
                  (['sign','believe in','superstition','bring bad luck'],1)], # три это вещи, одно это что ты делаешь
 'disc1012':{'headline':'Do you believe it? 🍀','statement':'🍀 "Lucky things really work." Agree or disagree?',
   'options':['They work ✅','They do nothing ❌','Only sometimes 🤔'],
   'tasks':['Pick a side and give one example - use lucky, unlucky, believe.',
            'Answer the other side: why do people keep doing it then?',
            'Finish it: "I would stop doing it if ___ ."']},
 'disc13':{'headline':'Harmless or not? 🪞','statement':'🪞 Superstitions are harmless fun and nobody is hurt by them. True?',
   'options':['Harmless ✅','Not harmless ❌','Depends on the rule 🤔'],
   'tasks':['Take a side - use superstition, believe in, bring bad luck.',
            'The other side pushes: name a case where the rule costs somebody something real.',
            'Agree on one rule you would both keep and one you would both drop.']},
 'board1012':['What is your lucky number?','Do you have a lucky thing?',
              'What do you do before a test?','Is a black cat bad luck here?',
              'Which rule do your grandparents follow?','Would you live on floor 13?'],
 'board13':['Which superstition is biggest where you live?','Why do people keep them going?',
            'Do you follow any without believing them?','Could a superstition ever be useful?',
            'Who taught you the first one you learned?','Which one would you invent?'],
 's9_beg':'Beginners рассказывают свои приметы по рамкам: что приносит удачу, что никогда не делают. После каждого — два вопроса.',
 's9_adv1012':'MAIN SPEAKING (опрос): работает или нет. Требуй lucky, unlucky, believe. Третий ход — назвать условие.',
 's9_adv13':'MAIN SPEAKING (опрос): безобидно или нет. Требуй superstition, believe in, bring bad luck. В конце — общее решение по двум правилам.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_lucky')
