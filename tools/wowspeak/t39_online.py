#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':39,
 'useful_kind':'wouldyourather','icons':'online','theme':'Online school vs real school',
 'video':'https://youtu.be/II6dOFWyw04',
 'emoji':['💻','🏫','🎧',['💻','🏫','🎧','📷','🪑','🔇']],
 'bg':'E8E4FA','g1':'D4ECFF','g2':'FFE6D0','g3':'D4F5E6',
 'vocab_title':'💻 New words! 🏫',
 # Целевых слов в лид-ине и разминке нет.
 # Чек-ин «шкала»: плашка просит цифру от 1 до 5, значит и варианты
 # должны быть цифрами. Раньше плашка говорила «rate 1 to 5»,
 # заметка преподавателю - «назови число», а на слайде стояли
 # рожицы, и никакой шкалы не было вовсе. Аня, 28.12.2026.
 'mood_beg':'Give yourself a number from 1 to 5 — how awake are you? Say why.',
 'mood_adv':'Give yourself a number from 1 to 5 — how awake are you? Say why.',
 'moods_beg':[('1️⃣','Gone'),('2️⃣','Sleepy'),('3️⃣','Half here'),('4️⃣','Fine'),('5️⃣','Wide awake')],
 'moods_adv':[('1️⃣','Gone'),('2️⃣','Sleepy'),('3️⃣','Half here'),('4️⃣','Fine'),('5️⃣','Wide awake')],
 'lead':[('How do you get to school in the morning?','🚌'),
         ('What is the best moment of a school day?','🌟'),
         ('Where in your home can you work quietly?','🤫'),
         ('Who do you sit next to in lessons?','🧑‍🤝‍🧑'),
         ('What is the worst noise during a lesson?','📢'),
         ('How long can you look at a screen before your eyes hurt?','👀')],
 'lead_adv':[('How much of a school day is actually learning?','⏱️'),
             ('What would you keep if you could redesign the timetable?','🗓️'),
             ('Who learns better alone — and who does not?','🧍'),
             ('What did lockdown teach you about yourself?','🔑'),
             ('Is a lesson you can pause still a lesson?','⏸️'),
             ('What do you lose when nobody can see your face?','🫥')],
 'vq':[('Before you watch — what do you think they will say?','🔮'),
       ('Guess two things they will complain about.','2️⃣'),
       ('Now watch: were you right?','✅')],
 'w1012':['laptop','webcam','desk at home','school desk','classmates','headphones'],
 'w13':['laptop','webcam','desk at home','school desk','mute','headphones'],
 # Клубы идут в зуме: ходить по классу некуда. Аня, 28.12.2026:
 # «задание поспрашивать у людей вокруг - это норм в онлайне?»
 'mini_title':'🔎 Find someone who','mini_frame':'Ask the group one by one — find a name for every line.',
 'it1012':[('…learns better at home.','🏠'),
           ('…falls asleep in front of a screen.','😴'),
           ('…misses friends more than lessons.','🧑‍🤝‍🧑'),
           ('…likes putting the camera off.','📷'),
           ('…never finds a quiet room.','🔊'),
           ('…wants school five days a week.','🏫')],
 'it13':[('…works better with nobody watching.','🧍'),
         ('…cannot concentrate at home for an hour.','⏳'),
         ('…misses the walk to school.','🚶'),
         ('…prefers typing to speaking in class.','⌨️'),
         ('…would choose two days at home, three at school.','⚖️'),
         ('…thinks online lessons are easier to skip.','🚪')],
 'speak_title':'🗣️ My perfect school week! 🗓️',
 'frame_hint':'Tell us how your week would look and why you would build it that way.',
 'frames':['I would go to school ___ days a week.','At home I would study ___ .',
           'The best part would be ___ .','The hardest part would be ___ .',
           'I would miss ___ most.'],
 'bye':'💻 See you next time! 💜',
 'adv1012':[('focus','to keep your head on one thing and not drift away'),
            ('advantages','the good sides, the reasons you would choose it'),
            ('at home','in your own room, with nobody from school near you'),
            ('miss out','to lose something because you were not there'),
            ('on mute','with your microphone off, so nobody hears you'),
            ('break','the few minutes between lessons that keep you going')],
 'adv13':[('focus','holding your attention on one task while everything else pulls'),
          ('advantages','the arguments for it, once you drop the feelings'),
          ('drawbacks','the costs that show up later, not on the first day'),
          ('miss out','to be left out of what happened while you were elsewhere'),
          ('self-discipline','doing the work when nobody will notice if you do not'),
          ('screen time','the hours a day your eyes spend on a bright rectangle')],
 'odd_rounds_1012':[(['focus','miss out','at home','break'],2),      # три про ход урока, одно про место
                    (['at home','on mute','break','advantages'],3),  # три можно показать, одно только объяснить
                    (['advantages','focus','miss out','on mute'],3), # три про тебя на уроке, одно про кнопку
                    (['focus','break','at home','on mute'],0)],      # три вокруг урока, одно в голове
 'odd_rounds_13':[(['advantages','focus','self-discipline','screen time'],0),  # три можно измерить в себе, одно это довод
                  (['advantages','drawbacks','miss out','self-discipline'],3), # три это доводы, одно это чего не хватает
                  (['miss out','drawbacks','screen time','advantages'],3),     # три про плохую сторону, одно про хорошую
                  (['self-discipline','focus','advantages','screen time'],2)], # три про тебя, одно про спор
 'disc1012':{'headline':'Which school wins? 🏫','statement':'🏫 "Learning at home is better than going to school." Agree or disagree?',
   'options':['At home ✅','At school ❌','A bit of both 🤔'],
   'tasks':['Pick a side and give one reason - use focus, advantages, miss out.',
            'Answer the other side. What are they forgetting about friends?',
            'Finish it: "Home would work for me if ___ ."']},
 'disc13':{'headline':'Would you rather? ⚖️','statement':'⚖️ Would you rather study at home full-time or go in every single day?',
   'options':['Full-time home 🏠','In every day 🏫','Split the week ⚖️'],
   'tasks':['Choose and defend it - use focus, drawbacks, self-discipline.',
            'The other side pushes: what would you do on the day you simply cannot start?',
            'Build the split together: which subjects go where, and why?']},
 'board1012':['Do you work better at home or at school?','What do you miss when you stay home?',
              'Should cameras be on in online lessons?','Who helps you when you get stuck?',
              'Is homework easier at home?','Would you give up break time for a shorter day?'],
 'board13':['How many days a week should be online?','What does a classroom give that a screen cannot?',
            'Should teachers be able to see your face?','Who does online school suit worst?',
            'Is it fair that some have no quiet room?','What would you change first?'],
 's9_beg':'Beginners рассказывают свою идеальную неделю по рамкам: сколько дней дома, что лучшее, что трудное. После каждого — два вопроса.',
 's9_adv1012':'MAIN SPEAKING: дома или в школе. Требуй focus, advantages, miss out. Третий ход — назвать условие.',
 's9_adv13':'MAIN SPEAKING (would you rather): полностью дома или каждый день в школе. Требуй focus, drawbacks, self-discipline. В конце вместе делят неделю по предметам.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_online')
