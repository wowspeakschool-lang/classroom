#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':45,
 'useful_kind':'pitch','icons':'gadgets','theme':'Dream gadgets: what are they?',
 'video':'https://youtu.be/N7-z_uEOYx8',
 'emoji':['⌚','📱','🔋',['⌚','📱','🔋','🎛️','🔌','🕶️']],
 'bg':'E4F0FA','g1':'D4ECFF','g2':'D4F5E6','g3':'FFE4F0',
 'vocab_title':'⌚ New words! 🔋',
 # Целевых слов в лид-ине и разминке нет.
 'mood_beg':'Pick your face — and say why in one sentence.',
 'mood_adv':'Pick your face — and say why in one sentence.',
 'moods_beg':[('😄','Great'),('🙂','Good'),('😐','OK'),('🥱','Tired'),('🤩','Excited')],
 'moods_adv':[('😄','Great'),('🙂','Good'),('😐','OK'),('🤔','Thoughtful'),('🤩','Excited')],
 'lead':[('There is a machine for everything already.','🤖'),
         ('I could live a week without my phone.','📵'),
         ('The best inventions are the boring ones.','🧺'),
         ('Robots should do the washing up.','🍽️'),
         ('Children invent better things than adults.','🧒'),
         ('New is not always better.','🔁')],
 'lead_adv':[('Most new devices solve a problem nobody had.','🤷'),
             ('If it needs charging every day, it has already failed.','🔌'),
             ('The best invention of the last ten years is not a device at all.','💡'),
             ('Companies make things break on purpose.','🔨'),
             ('We would be fine with the technology we had in 2010.','🕰️'),
             ('A gadget that saves ten minutes costs you an hour.','⏳')],
 'vq':[('Before you watch — predict two gadgets they will show.','🔮'),
       ('Predict which one is useless.','🙃'),
       ('Now watch: were you right?','✅')],
 'w1012':['smart watch','remote','tablet','button','battery','charger'],
 'w13':['smart glasses','remote','touchscreen','button','battery','charger'],
 'mini_title':'⚖️ This or that?','mini_frame':'Pick one — and say why you would pick that.',
 'it1012':[('A robot that cooks or one that cleans?','🤖'),
           ('A watch that calls or a phone that lasts a week?','⌚'),
           ('Invisible or able to fly?','🦸'),
           ('One button that does everything or ten that work?','🎛️'),
           ('A gadget for school or for home?','🏫'),
           ('Free and ugly or expensive and beautiful?','💸')],
 'it13':[('A robot that cooks or one that cleans?','🤖'),
         ('More battery or a thinner device?','🔋'),
         ('A thing that saves time or one that saves money?','⏱️'),
         ('Repairable or brand new every two years?','🔧'),
         ('One device that does it all or three that do it well?','3️⃣'),
         ('Invented by a company or by a teenager?','🧒')],
 'speak_title':'🗣️ My dream gadget! 💡',
 'frame_hint':'Tell us what you would invent and who would use it every day.',
 'frames':['My gadget is called ___ .','It can ___ .',
           'You use it when ___ .','It costs about ___ .',
           'The people who need it most are ___ .'],
 'bye':'⌚ See you next time! 💙',
 'adv1012':[('gadget','a small clever device that does one job for you'),
            ('invent','to make the first one of something that did not exist'),
            ('useful','it saves you time or work nearly every day'),
            ('battery','the part that runs out at the worst moment'),
            ('save time','to get the same thing done in fewer minutes'),
            ('charge','to fill it with power so it works tomorrow')],
 'adv13':[('come up with','to think of the idea nobody else thought of'),
          ('pointless','it works perfectly and still helps nobody'),
          ('battery life','how long it lasts before it owns your evening'),
          ('time-saving','it really does give you minutes back, not just feel fast'),
          ('gimmick','a feature that sells the thing and is never used again'),
          ('catch on','to be taken up by enough people to stay around')],
 # Бытовые слова, на которые опираются раунды «лишнего»: уровень их
 # не проходил, но знает. Объявляем явно, чтобы было видно, на что
 # опирается игра, и чтобы сюда не просочились слова чужой деки.
 'odd_everyday':['break'],
 'odd_rounds_1012':[(['gadget','invent','charge','save time'],0),     # три это действия, одно это сам прибор
                    (['gadget','battery','invent','useful'],2),       # три про прибор, одно что делает человек
                    (['save time','gadget','battery','charge'],0),    # три про железо и питание, одно про пользу
                    (['invent','charge','save time','break'],3)],     # три делают прибор лучше, одно его ломает
 'odd_rounds_13':[(['pointless','gimmick','time-saving','battery life'],3),   # три это оценка, одно это цифра
                  (['battery life','time-saving','gimmick','come up with'],3),  # три описывают прибор, одно делает человек
                  (['catch on','pointless','gimmick','time-saving'],0)],      # три это оценка, одно это что случилось
 'disc1012':{'headline':'Pitch your gadget 💡','statement':'💡 Pitch your invention to the class — make us want one.',
   'options':['My pitch 📣','I would buy it ✅','No thanks ❌'],
   'tasks':['Pitch it in three sentences - use gadget, invent, save time.',
            'The class asks: who would use it every day?',
            'Vote: whose gadget would most of us actually buy?']},
 'disc13':{'headline':'Pitch your gadget 💡','statement':'💡 Pitch your invention — and the class decides if it is useful or a gimmick.',
   'options':['My pitch 📣','It would catch on ✅','Gimmick ❌'],
   'tasks':['Pitch it - use come up with, time-saving, battery life.',
            'The class pushes: what would it replace, and who loses out?',
            'Vote gimmick or not. Losers say what they would change.']},
 'board1012':['What would you invent?','Which gadget could you not live without?',
              'What always runs out of power at your house?','Do you fix things or replace them?',
              'What should a robot do for you?','Is your phone too big or too small?'],
 'board13':['Which gadget is pure gimmick?','What would you pay more for: battery or screen?',
            'Should devices be easier to repair?','What has technology taken away?',
            'Which old thing works better than the new one?','What will teenagers use in ten years?'],
 's9_beg':'Beginners защищают свой гаджет по рамкам: как называется, что умеет, кому нужен. После каждого — два вопроса.',
 's9_adv1012':'MAIN SPEAKING (питч): изобретение в три предложения. Требуй gadget, invent, save time. В конце класс голосует.',
 's9_adv13':'MAIN SPEAKING (питч): полезная вещь или пустышка. Требуй come up with, time-saving, battery life. Проигравшие говорят, что бы изменили.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_gadgets')
