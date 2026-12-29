#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys, os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from make_theme import run
S={
 'rot':37,
 'useful_kind':'press','icons':'dinner','theme':'Dinner with three famous guests',
 'video':'https://youtu.be/cDkyrpL1ezY',
 'emoji':['🍽️','✉️','✍️',['🍽️','✉️','✍️','🕯️','❓','🪑']],
 'bg':'FAE4EE','g1':'FFE4F0','g2':'FFF7D4','g3':'D4ECFF',
 'vocab_title':'🍽️ New words! ✉️',
 # Целевых слов в лид-ине и разминке нет.
 'mood_beg':'One word: how do you feel today?',
 'mood_adv':'One word: how do you feel today?',
 'moods_beg':[('😄','Happy'),('🙂','Calm'),('😐','Flat'),('🥱','Tired'),('🤩','Excited')],
 'moods_adv':[('😄','Happy'),('🙂','Calm'),('😐','Flat'),('🤔','Curious'),('🤩','Excited')],
 'lead':[('Hands up if you like big family meals.','👨‍👩‍👧'),
         ('Hands up if you ever met somebody from television.','📺'),
         ('Hands up if you can cook something properly.','🍳'),
         ('Hands up if you talk a lot at the table.','💬'),
         ('Hands up if you would be too shy to speak.','🙈'),
         ('Hands up if you know who you would call first.','📞')],
 'lead_adv':[('Hands up if you would rather listen than talk at a table like that.','👂'),
             ('Hands up if meeting your hero would ruin them.','💔'),
             ('Hands up if you would bring somebody who is no longer alive.','🕯️'),
             ('Hands up if you would plan every question in advance.','📝'),
             ('Hands up if the food would matter at all.','🍽️'),
             ('Hands up if you would sit down with somebody you disagree with.','⚔️')],
 # Ролик без речи: формат «угадай, что говорят» в нём пустой.
 # Вопросы переписаны под то, что в видео действительно есть.
 'vq':[('Count how many guests they talk about.','🔢'),
       ('Count how many questions get asked.','❓'),
       ('Watch again: which answer surprised you?','😮')],
 'w1012':['invitation','place card','dinner table','question','autograph','menu'],
 'w13':['invitation','place card','dinner table','question','autograph','empty chair'],
 'mini_title':'🤔 Guess who','mini_frame':'Describe your person without the name — the others guess.',
 'it1012':[('Somebody from a film.','🎬'),('Somebody from sport.','⚽'),
           ('Somebody from history.','📜'),('Somebody from music.','🎵'),
           ('Somebody from your own family.','🏠'),('Somebody nobody here knows.','🫥')],
 'it13':[('Somebody from a film.','🎬'),('Somebody from history.','📜'),
         ('Somebody you disagree with.','⚔️'),('Somebody from science.','🔬'),
         ('Somebody who is no longer alive.','🕯️'),('Somebody famous for one thing only.','1️⃣')],
 'speak_title':'🗣️ My three guests! 🍽️',
 'frame_hint':'Tell us who is coming and what the evening would look like.',
 'frames':['My first guest is ___ .','My second guest is ___ .',
           'My third guest is ___ .','I would ask them about ___ .',
           'I would cook ___ .'],
 'bye':'🍽️ See you next time! 💗',
 'adv1012':[('invite','to ask somebody to come'),
            ('guest','the person who comes because you asked'),
            ('inspire','to make somebody want to try it too'),
            ('would like to meet','how you name the person you want to see'),
            ('in person','face to face, not on a screen'),
            ('seating plan','who sits next to whom at the table')],
 'adv13':[('invite','to ask somebody, knowing they may say no'),
          ('guest','the person you are looking after tonight'),
          ('inspire','to change what somebody thinks is possible'),
          ('bring together','to put people in one room who never meet'),
          ('in person','face to face, not on a screen'),
          ('awkward','uncomfortable, when nobody knows what to say')],
 'odd_rounds_1012':[(['invite','would like to meet','inspire','guest'],3),    # три что ты делаешь, одно кто приходит
                    (['guest','seating plan','invite','in person'],2),        # три про сам вечер, одно что делаешь до
                    (['inspire','in person','would like to meet','seating plan'],3),  # три про человека, одно про стол
                    (['in person','invite','guest','inspire'],0)],            # три про людей, одно про способ встречи
 'odd_rounds_13':[(['invite','bring together','inspire','awkward'],3),   # три что делает хозяин, одно как ощущается
                  (['guest','in person','awkward','invite'],3),          # три про сам вечер, одно что делаешь заранее
                  (['inspire','bring together','guest','invite'],2),     # три что ты делаешь, одно кто приходит
                  (['in person','awkward','invite','guest'],1)],         # три про ужин, одно про чувство
 'disc1012':{'headline':'Press conference 📣','statement':'📣 One of you is the famous guest. The rest are the press.',
   'options':['I am the guest 🌟','I am the press 🎤','Swap 🔁'],
   'tasks':['Press: ask three questions - use invite, inspire, in person.',
            'Guest: answer, and refuse one question politely.',
            'Swap: a new guest, and the press must not repeat a question.']},
 'disc13':{'headline':'Press conference 📣','statement':'📣 The guest has agreed to one interview only, and the press know it.',
   'options':['I am the guest 🌟','I am the press 🎤','Swap 🔁'],
   'tasks':['Press: open easy, then push - use inspire, bring together, awkward.',
            'Guest: answer two, dodge one, and say why you dodged it.',
            'Swap. The new press must ask the question the first lot missed.']},
 'board1012':['Who would you invite first?','What would you cook?',
              'Would you be shy or loud?','Who would you sit next to?',
              'What would you ask them?','Would you want a photo?'],
 'board13':['Who would you invite and who would you never?','Is meeting your hero a bad idea?',
            'Would you invite somebody you disagree with?','Who should sit next to whom?',
            'What question would you not dare ask?','Would you tell anyone afterwards?'],
 's9_beg':'Beginners называют трёх гостей по рамкам: кто придёт, о чём спросят, что приготовят. После каждого — два вопроса.',
 's9_adv1012':'MAIN SPEAKING (пресс-конференция): один гость, остальные пресса. Требуй invite, inspire, in person. Гость один вопрос вежливо отклоняет.',
 's9_adv13':'MAIN SPEAKING (пресс-конференция): одно интервью и всё. Требуй bring together, awkward. Гость уходит от одного вопроса и объясняет почему.',
}
if __name__=='__main__':
    run(S,sys.argv[1] if len(sys.argv)>1 else 'out_dinner')
