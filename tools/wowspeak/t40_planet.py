#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':40,
 'useful_kind':'pitch','icons':'planet',
 'theme':'Small things to help the planet',
 'theme_beg':'Small things to help the planet',
 'theme_adv':'Eco habits that actually matter',
 'video':'https://youtu.be/neeFta_gSRc',
 'emoji':['🌍','♻️','🚲',['🌍','♻️','🚲','💧','🔌','🛍️']],
 'bg':'E4F7E8','g1':'D4F5E6','g2':'D4ECFF','g3':'FFF7D4',
 'vocab_title':'🌍 New words! ♻️',
 # Целевых слов в лид-ине и разминке нет.
 'mood_beg':'Pick the weather that matches your day.',
 'mood_adv':'Pick the weather that matches your day.',
 'moods_beg':[('☀️','Sunny'),('⛅','Bright'),('☁️','Grey'),('🌧️','Rainy'),('⛈️','Stormy')],
 'moods_adv':[('☀️','Sunny'),('⛅','Bright'),('☁️','Grey'),('🌧️','Rainy'),('⛈️','Stormy')],
 'lead':[('My town is clean.','🏙️'),
         ('I know where our rubbish goes.','🚛'),
         ('Short journeys should be on foot.','🚶'),
         ('One person cannot change anything.','1️⃣'),
         ('Schools should teach this more.','🏫'),
         ('My family is better at this than I am.','👨‍👩‍👧')],
 'lead_adv':[('Most green advice is aimed at the wrong people.','🎯'),
             ('Companies blame customers to avoid blame themselves.','🏭'),
             ('Small daily habits add up to almost nothing.','➕'),
             ('Flying once undoes a whole year of trying.','✈️'),
             ('People do it to feel better, not to fix anything.','🪞'),
             ('Rules work better than good intentions.','📜')],
 'vq':[('Count how many habits they name.','🔢'),
       ('Count how many you already do.','✅'),
       ('Watch again: which one would you start tomorrow?','🌅')],
 'w1012':['bin','bottle','plastic bag','light switch','tap','bike'],
 'w13':['recycling bin','bottle','tote bag','light switch','tap','paper straw'],
 'mini_title':'⚖️ This or that?','mini_frame':'Pick one — and say why you would pick that.',
 'it1012':[('Walk or take the bus?','🚶'),('Shower or bath?','🚿'),
           ('New book or library book?','📚'),('Tap water or bottled?','💧'),
           ('Fix it or buy a new one?','🔧'),('Give it away or throw it away?','🎁')],
 'it13':[('Walk or take the bus?','🚶'),('Second-hand or new?','👕'),
         ('Fix it or replace it?','🔧'),('Eat less meat or fly less?','🍽️'),
         ('Change your habits or change the rules?','📜'),
         ('Tell people or just do it quietly?','🤫')],
 'speak_title':'🗣️ My one small change! 🌍',
 'frame_hint':'Tell us one thing you would change and how you would keep it going.',
 'frames':['The change I would make is ___ .','I would start on ___ .',
           'The hard part would be ___ .','My family would ___ .',
           'After a month I would ___ .'],
 'bye':'🌍 See you next time! 💚',
 'adv1012':[('waste','to use more than you need, then bin the rest'),
            ('recycle','to send it back to be made into something new'),
            ('reuse','to use the same thing again instead of a new one'),
            ('save energy','to use less electricity, heating or hot water'),
            ('turn off','to stop a light or a tap when you walk away'),
            ('litter','rubbish left on the ground by somebody')],
 'adv13':[('single-use','made to be thrown away after one go, by design'),
          ('cut down on','to use clearly less without stopping it'),
          ('carbon footprint','the damage your way of living adds up to'),
          ('make a difference','to change the outcome, not only how you feel'),
          ('greenwashing','looking green in the advert and nowhere else'),
          ('throwaway culture','a habit of replacing instead of repairing')],
 'odd_rounds_1012':[(['waste','recycle','reuse','save energy'],0),   # три помогают, одно это сама беда
                    (['turn off','litter','save energy','recycle'],1),  # три делаешь нарочно, одно выходит само
                    (['recycle','reuse','litter','turn off'],3),     # три про вещи, одно про электричество
                    (['save energy','turn off','reuse','waste'],3)], # три что делаешь, одно что будет, если не делать
 'odd_rounds_13':[(['cut down on','single-use','throwaway culture','greenwashing'],0),  # три это беда, одно что ты делаешь
                  (['carbon footprint','single-use','throwaway culture','make a difference'],3),  # три про урон, одно про перемену
                  (['make a difference','cut down on','greenwashing','carbon footprint'],2),      # три честные, одно притворство
                  (['throwaway culture','greenwashing','carbon footprint','cut down on'],3)],     # три ругают, одно делают
 'disc1012':{'headline':'Pitch your change 🌍','statement':'🌍 Pitch one small change to the class — make us want to do it too.',
   'options':['My pitch 📣','I would join ✅','Not for me ❌'],
   'tasks':['Pitch one change in three sentences - use waste, recycle, save energy.',
            'The class asks: how long would you keep it up?',
            'Vote: whose change would most of us really do?']},
 'disc13':{'headline':'Pitch the one that matters 🌍','statement':'🌍 Pitch the one habit you think actually changes something — and say why the others do not.',
   'options':['My pitch 📣','I would join ✅','That is greenwashing ❌'],
   'tasks':['Pitch it - use single-use, cut down on, make a difference.',
            'The class pushes: who has to change for this to work, you or somebody bigger?',
            'Vote, then say honestly which habit you will not be keeping.']},
 'board1012':['What do you recycle at home?','Who turns the lights off in your house?',
              'How do you get to school?','Is your school bin ever full of plastic?',
              'What is easy to reuse?','What would you ask your town to change?'],
 'board13':['Which habit actually matters most?','Is it fair to put this on teenagers?',
            'Would you give up flying?','Do you trust green labels?',
            'Should schools ban single-use plastic?','What would make you keep a habit for a year?'],
 's9_beg':'Beginners рассказывают про одну свою перемену по рамкам: что меняют, когда начнут, что трудно. После каждого — два вопроса.',
 's9_adv1012':'MAIN SPEAKING (питч): каждый защищает одну перемену. Требуй waste, recycle, save energy. В конце класс голосует.',
 's9_adv13':'MAIN SPEAKING (питч): привычка, которая правда работает. Требуй single-use, cut down on, make a difference. В конце честно говорят, чего делать не будут.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_planet')
