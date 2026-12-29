# -*- coding: utf-8 -*-
"""Образцы в WRITING и готовые вопросы (правки 3, 4, 7). Образец - всегда на другую тему, чтобы не был готовым ответом."""
def o(t,shapka='Пример'):
    return ('<div style="background:#F7F5F2;border-left:4px solid #2F6FB8;border-radius:8px;padding:10px 14px;margin:12px 0">'
            f'<p style="margin:0 0 6px"><b>{shapka}</b></p>'+''.join(f'<p style="margin:0 0 6px">{x}</p>' for x in t.strip().split('\n'))+'</div>')
D={  # юнит.дз : образец, который дописываем в конец задания
'2.2':o('my sister / dancer / than me - <b>good / bad</b> → My sister is a better dancer than me.\nsummer / season / of the year - <b>hot / cold</b> → Summer is the hottest season of the year.\nmy cat / than my dog - <b>lazy / funny</b> → My cat is funnier than my dog.'),
'2.5':o('I would like to visit the cat café in my city because I love animals. I would like to try a chocolate cake and a cup of hot tea there.','Пример о другом кафе'),
'2.6':o('Hi Tom,\nThere are two backpacks in the sports shop near my house. In my opinion, the black backpack is better than the red one. First of all, it is cheaper: it is only £15. What’s more, it is bigger, so I can put all my books in it. Finally, black is my favourite colour!\nWhich backpack do you like?\nLove, Kate','Пример: письмо о рюкзаках'),
'3.2':o('We … on a boat trip last … . → We went on a boat trip last summer.\nI … my homework two … ago. → I did my homework two hours ago.'),
'3.3':o('Did you go camping? → No, I didn’t. I stayed in a hotel.\nWas the food good? → Yes, it was. I tried pizza and local cheese.'),
'3.5':o('My favourite place for a holiday is my grandparents’ village. I went there last summer with my sister. We went cycling every day and we swam in the river. In the evenings we played board games with Grandpa. I love this place because it is quiet and I never get bored there.','Пример о другом месте'),
'3.6':o('Dear Grandma,\nI hope you are well. We are having a great time in Italy!\nOn Saturday we went to the beach. Mum and I went snorkelling and Dad read a book. On Sunday we went on a guided tour of the old town. I got tired, but Mum was very happy.\nSee you soon!\nLove, Lily','Пример: письмо о другой поездке'),
'4.5':o('My favourite gadget is my tablet. I got it for my birthday two years ago. I draw pictures and watch films on it. I also use it for my homework. I like it because it has got a big touch screen and it is easy to use.','Пример: рассказ о планшете'),
'4.6':o('Last Monday we were having a Maths lesson. It was raining and everybody was tired. We were writing a test when a cat jumped in through the window! It walked slowly across the teacher’s desk and sat on our tests. Everybody laughed, and the teacher laughed too. In the end we gave the cat some milk. I was very happy because we didn’t finish the test!','Пример: другая история в классе'),
'5.2':o('My brother has to walk the dog every morning. He doesn’t have to cook dinner.\nMy mum has to go to work on Friday. She doesn’t have to go to work on Sunday.','Пример о других людях'),
'5.4':o('— Hi, Kate. Are you OK?\n— No, I’m not. I’ve got toothache.\n— Oh no! I think you should see the dentist.\n— I don’t want to go to the dentist!\n— You should phone your mum too. She can help you.\n— OK, I will. Thank you!','Пример: другой разговор'),
'5.5':o('Hi Emma,\nThank you for your blog about headaches. I would like to try a walk in the park because I love fresh air. When I have a headache, my dad opens the window and makes me a cup of mint tea. I have to turn off my phone and go to bed early. It always helps!\nBye, Max','Пример: письмо о другой проблеме'),
'6.2':o('clean my bike (cleaned) → I have cleaned my bike.\neat breakfast (eaten) → I haven’t eaten breakfast.\ncall my grandma (called) → My mum has called my grandma.'),
'6.4':o('Dad: Would you like pizza or pasta?\nYou: I’d prefer pizza, please.\nDad: Would you like a big pizza or a small one?\nYou: I don’t mind. You choose.','Пример: другой заказ'),
'7.2':o('This evening my sister … ✔ → This evening my sister is playing volleyball.\nOn Friday we … ✘ → On Friday we aren’t going to the cinema.'),
'7.3':o('<b>must</b> - you / do your homework first → You must do your homework first.\n<b>mustn’t</b> - you / take your phone to bed → You mustn’t take your phone to bed.\n<b>can</b> - you / play games on Saturday → You can play games on Saturday.','Пример: правила про телефон'),
'7.4':o('Ann: Hi, Leo! Are you free on Sunday?\nLeo: Yes, I am. Why?\nAnn: Would you like to go for a bike ride?\nLeo: I’d love to! What time?\nAnn: At twelve o’clock. Let’s meet near the café.\nLeo: That sounds great. See you on Sunday!','Пример: другое приглашение'),
'7.5':o('What is your favourite room? → My favourite room is the kitchen. It is big and warm. We have dinner there every evening.','Пример ответа на другой вопрос'),
'7.6':o('Hi Olga,\nWhat are you doing next Thursday? I’m going to the swimming pool with my cousin. Would you like to come? We’re meeting at four o’clock near the school. After that we’re having pizza at my house and we’re watching a film.\nI hope you can come! Write to me soon.\nLove, Nina','Пример: другое приглашение'),
'8.4':o('Maths is very difficult. → I don’t agree. I think Maths is easy because I like numbers.\nBreakfast is important. → I agree because I can’t think when I’m hungry.'),
'8.5':o('Last Saturday Tim went to the baker’s. There was a long queue and he was very hungry. He didn’t want to wait, so he stood in front of an old man. The cashier said, ‘Please wait your turn.’ Tim said sorry and went to the end of the queue. The old man smiled and gave him a biscuit. Now Tim always waits his turn.','Пример: другой рассказ'),
'8.6':o('I think shops in fifty years from now will be very different. There won’t be any cashiers because robots will help people. I’m sure we will pay with our phones. I don’t think people will carry heavy bags: robots will bring the shopping home. Maybe we will buy all our clothes online. I hope there will still be small bookshops!','Пример: сочинение о магазинах будущего'),
}
Z={  # задание целиком заново: готовые вопросы
'4.2':('WRITING ✍️ Ответь на вопросы о себе','<p>Ответь правдиво, полными предложениями в Past Continuous.</p><ol><li>Were you taking photos yesterday at 10 a.m.?</li><li>Was your friend chatting online to you last Saturday at 8 p.m.?</li><li>Were you and your classmates having an English lesson on Monday at 10 a.m.?</li><li>What were you doing yesterday at 6 a.m.?</li></ol>'
  +o('Were you watching TV yesterday at 7 p.m.? → No, I wasn’t. I was playing computer games.')),
'6.3':('WRITING ✍️ Ответь на вопросы о себе','<p>Напиши правдивый короткий ответ и добавь к нему ещё одно предложение.</p><ol><li>Have you ever won a competition?</li><li>Has your best friend ever cooked at your house?</li><li>Have you ever drunk fresh lemonade?</li></ol>'
  +o('Have you ever made a pizza? → Yes, I have. I like pizza with cheese and tomatoes.\nHas your dad ever baked a cake? → No, he hasn’t. My mum bakes cakes.')),
'8.2':('WRITING ✍️ Напиши о своём будущем','<p>Ответь на вопросы полными предложениями. Используй <b>will</b> и <b>won’t</b>.</p><ol><li>What will you be?</li><li>Where will you live?</li><li>Will you have a big family?</li><li>Will you learn to drive?</li><li>What won’t you do?</li></ol>'
  +o('What will your best friend be? → I think she will be a doctor. She won’t be a teacher.\nWill she live in a village? → No, she won’t. She will live in a big city.','Пример: ответы о подруге')),
}
SEQ={  # кто говорит
'1.4':['Son','Mum'],'2.4':['Shop assistant','Customer'],'3.4':['Son','Dad'],'4.4':['Friend','Sam']}
