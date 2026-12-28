#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':44,
 'useful_kind':'hotseat','icons':'collect','theme':'Something I collect',
 'video':'https://youtu.be/JPqhiZpp1Sw',
 'emoji':['🏅','🪙','📔',['🏅','🪙','📔','⭐','📦','🔑']],
 'bg':'F0E8FA','g1':'FFE4F0','g2':'D4ECFF','g3':'FFF7D4',
 'vocab_title':'🏅 New words! 🪙',
 # Целевых слов в лид-ине и разминке нет.
 'mood_beg':'Pick the weather that matches your day.',
 'mood_adv':'Pick the weather that matches your day.',
 'moods_beg':[('☀️','Sunny'),('⛅','Bright'),('☁️','Grey'),('🌧️','Rainy'),('⛈️','Stormy')],
 'moods_adv':[('☀️','Sunny'),('⛅','Bright'),('☁️','Grey'),('🌧️','Rainy'),('⛈️','Stormy')],
 'lead':[('Say three words you think of: a drawer you never tidy.','🗄️'),
         ('Say three words you think of: a present from a trip.','✈️'),
         ('Say three words you think of: a shoebox under a bed.','🛏️'),
         ('Say three words you think of: swapping at school.','🔁'),
         ('Say three words you think of: your grandparents’ flat.','🏠'),
         ('Say three words you think of: throwing things out.','🗑️')],
 'lead_adv':[('Say three words you think of: an empty slot.','🕳️'),
             ('Say three words you think of: the last one you need.','🎯'),
             ('Say three words you think of: paying too much for it.','💸'),
             ('Say three words you think of: inheriting somebody’s things.','🕯️'),
             ('Say three words you think of: a shelf you never touch.','🧹'),
             ('Say three words you think of: selling it all.','📤')],
 'vq':[('Before you watch — what do you think they collect?','🔮'),
       ('Guess two reasons they give.','2️⃣'),
       ('Now watch: were you right?','✅')],
 'w1012':['badge','sticker','coin','collection','album','box'],
 'w13':['display case','postcard','coin','shelf','album','keyring'],
 # Клубы идут в зуме: ходить по классу некуда. Аня, 28.12.2026:
 # «задание поспрашивать у людей вокруг - это норм в онлайне?»
 'mini_title':'🔎 Find someone who','mini_frame':'Ask the group one by one — find a name for every line.',
 'it1012':[('…keeps something in a box under the bed.','📦'),
           ('…collected something when they were little.','🧸'),
           ('…swaps things with friends.','🔁'),
           ('…has more than fifty of one thing.','5️⃣'),
           ('…threw a collection away.','🗑️'),
           ('…collects nothing at all.','🚫')],
 'it13':[('…still keeps something from primary school.','🎒'),
         ('…spent real money on one item.','💸'),
         ('…inherited a collection.','🕯️'),
         ('…knows exactly how many they own.','🔢'),
         ('…would sell the lot tomorrow.','📤'),
         ('…collects something nobody else here does.','🫥')],
 'speak_title':'🗣️ What I collect! 🏅',
 'frame_hint':'Tell us what you keep, where you keep it and why it started.',
 'frames':['I collect ___ .','I keep them in ___ .',
           'I started when ___ .','I have about ___ .',
           'The best one is ___ .'],
 'bye':'🏅 See you next time! 💜',
 'adv1012':[('collect','to keep getting more of the same thing on purpose'),
            ('swap','to give one and take one, so nobody pays'),
            ('rare','hard to find, so most people never get it'),
            ('complete','you have every single one and the row is full'),
            ('look after','to keep them clean, safe and in order'),
            ('display','to put them where people can see them')],
 'adv13':[('rare','so few exist that finding one is most of the fun'),
          ('swap','a trade where both sides think they did well'),
          ('track down','to hunt for one item until you finally find it'),
          ('worth something','somebody else would pay real money for it'),
          ('obsessed','it has stopped being a hobby and started running you'),
          ('part with','to let go of something you did not plan to lose')],
 # Бытовые слова, на которые опираются раунды «лишнего»: уровень их
 # не проходил, но знает. Объявляем явно, чтобы было видно, на что
 # опирается игра, и чтобы сюда не просочились слова чужой деки.
 'odd_everyday':['buy','throw away','forget'],
 'odd_rounds_1012':[(['rare','collect','swap','look after'],0),     # три что ты делаешь, одно какой предмет
                    (['complete','display','buy','rare'],2),        # три про твою коллекцию, одно про магазин
                    (['collect','throw away','swap','display'],1),  # три оставляют вещь у тебя, одно её убирает
                    (['forget','look after','collect','complete'],0)],  # три про внимание, одно наоборот
 'odd_rounds_13':[(['swap','rare','worth something','obsessed'],0),     # три описывают, одно это действие
                  (['swap','track down','part with','rare'],3),         # три что делаешь с предметом, одно какой он
                  (['rare','worth something','obsessed','track down'],2),  # три про предмет, одно про тебя
                  (['part with','swap','track down','obsessed'],3)],    # три что ты делаешь, одно какой ты
 'disc1012':{'headline':'Hot seat 🔥','statement':'🔥 One person sits in the hot seat. The rest ask about their collection.',
   'options':['I am in the seat 🪑','I am asking 🙋','Swap 🔁'],
   'tasks':['Hot seat: say what you collect - use collect, swap, rare.',
            'The class asks three questions, no repeats.',
            'Swap. The new hot seat must answer a question the last one dodged.']},
 'disc13':{'headline':'Hot seat 🔥','statement':'🔥 Hot seat: defend your collection to people who think it is a waste of money.',
   'options':['I am in the seat 🪑','I am asking 🙋','Swap 🔁'],
   'tasks':['Hot seat: what, how long, how much - use rare, track down, worth something.',
            'The class pushes: at what point does it become obsessed?',
            'Swap. Ask the new person what they would part with first.']},
 'board1012':['What do you collect?','Where do you keep it?',
              'What is the best one you own?','Would you swap your favourite?',
              'Did you ever lose part of it?','What would you collect if money was free?'],
 'board13':['Is collecting a hobby or a habit?','What is the rarest thing you own?',
            'Would you sell it if somebody offered a lot?','When does a collection become too much?',
            'Would you inherit somebody else’s?','What would you never part with?'],
 's9_beg':'Beginners рассказывают, что собирают, по рамкам: что, где хранят, с чего началось. После каждого — два вопроса.',
 's9_adv1012':'MAIN SPEAKING (горячий стул): один рассказывает, класс спрашивает. Требуй collect, swap, rare. Повторять вопросы нельзя.',
 's9_adv13':'MAIN SPEAKING (горячий стул): защитить коллекцию от тех, кто считает это тратой. Требуй track down, worth something, obsessed.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_collect')
