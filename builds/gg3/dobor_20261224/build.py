# -*- coding: utf-8 -*-
"""42 задания в 35 коротких домашек GG3 (пункт 134) + табличка чисел GG1 (151). Запуск: build.py <gg3.json>"""
import json,sys,re,os,collections
sys.path.insert(0,'../wb'); from common import *
M='https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/gg3/'
R=json.load(open(sys.argv[1])); B={(x[0],int(x[2][-1]),x[5]):x for x in R if x[3]=='homework'}
mat=lambda u,h,b:B[(u,h,b)][8]['material']
slova=lambda *p:'<p><b>Новые слова</b></p><p>'+'<br>'.join(f'<b>{a}</b> - {b}' for a,b in p)+'</p>'
def m(b,html): b[1]['material']=html; return b
def order(z,*s):  # фишки разделены |
    return ('order',{'title':z,'items':[{'words':x.split('|'),'sentence':x.replace('|',' ')} for x in s]})
def kart(z,*p): return ('exact_input',{'title':z,'items':[{'image':M+i,'prompt':r,'accept':a} for i,r,a in p]})
seq=posledovatelnost
def gov(z,t,pr): return ('speaking',{'title':z,'html':f'<p>{t}</p><p><i>Например: {pr}</i></p>','needs_review':True})
N=[]  # (юнит, дз, перед каким блоком, задание)
def add(u,h,before,b): N.append((u,h,before,b))

add(1,1,7,m(propuski('Впиши глагол по ситуации: hang out · iron · set · sweep · water',
 "The floor is dirty after dinner. Can you __sweep__ it, please?\nThe clothes in the washing machine are clean now. Let's __hang out__ the washing in the garden.\nI want to wear this T-shirt to the party. Can you __iron__ it, please?\nDinner is ready! Can you __set__ the table?\nIt's very hot today. We need to __water__ the plants."),
 slova(('sweep','подметать'),('hang out the washing','развешивать бельё'))))
add(1,2,4,gruppy('Распредели глаголы: какие ставим в Present Continuous, а какие нет',[('✅ I am ...-ing',['cook','tidy','vacuum','wash','sleep']),('⛔ только Present Simple',['need','know','hate','like','want'])]))
add(1,4,5,m(seq('Расставь реплики по порядку - получится разговор с мамой',["Hi, Mum. Why are you upset?","Grandma is coming at six o'clock and the house is very messy!","Don't worry. Do you need any help with the living room?","Yes, please. Can you vacuum the floor?","No problem. And can I help you with the kitchen?","No, that's fine, thank you. The kitchen is clean."]),slova(('upset','расстроенный'))))
add(1,5,6,m(gruppy('Прочитай результаты теста и распредели слова о характере',[('Mostly A',['patient','loud']),('Mostly B',['organised','tidy']),('Mostly C',['bossy','messy'])]),mat(1,5,5)))
add(1,6,6,order('Составь предложения со связками and, but, because, so','Tom|likes cooking,|so|he often|makes|dinner.','Ella|never washes|the dishes|because|they have|a dishwasher.','My cousin|tidies|his room,|but|he never|makes his bed.','On Sundays|we clean|the house|and|then|go to the park.'))

add(2,1,7,seq('Расставь по порядку шаги похода в магазин',['You write a shopping list at home.','You take a shopping trolley at the supermarket.','You put the things from your list in the trolley.','You stand in a queue.','You pay in cash.','You get your change and the receipt.','You carry the shopping home.']))
add(2,2,3,pary('Соедини прилагательное и его сравнительную форму',[('good','better'),('bad','worse'),('friendly','friendlier'),('near','nearer'),('fresh','fresher'),('hot','hotter'),('expensive','more expensive')]))
add(2,3,9,gov('SPEAKING 🎤 Расскажи вслух и запиши ответ','Ты меряешь вещи в магазине и ничего не покупаешь. Скажи, что не так с курткой, с кроссовками и с рюкзаком. Используй <b>too</b> и <b>not … enough</b>.',"I don't want this hat. It's too small for me."))
add(2,4,5,seq('Расставь реплики по порядку - получится разговор с продавцом',['Good morning. Can I help you?',"Yes, please. I'm looking for a blue hoodie.",'What size are you?',"I'm a medium.",'Here you are. The changing rooms are over there.',"Thank you. It's the right size! How much is it?","It's thirty pounds.",'Great. Can I pay by card, please?']))
add(2,5,4,m(gruppy('Прочитай блог и распредели факты: какое это кафе',[('Oxford',['You can sit on a bed there.',"You can book a kids' party there.",'It is open from 8 a.m. to 8 p.m.']),('Boston',['It is inside a department store.','You can have cereal with ice cream there.','It has twenty-two different cereals.'])]),mat(2,5,3)))
add(2,5,6,order('Составь предложения - сравни два кафе и завтраки','The café in Oxford|has got|more|cereals|than|the café in Boston.',"The café in Boston|isn't|as amazing|as|the café in Oxford.",'Cereal|is|tastier|than|eggs|for Vicky.'))

add(3,1,4,kviz('Прочитай ситуацию и выбери подходящую фразу',[('Take a map when you go hiking. You can ___ without a map.',['get tired','get lost','get bored'],1),('We walk a lot on holiday. My little sister can ___ after two hours.',['get tired','get lost','go cycling'],0),("There isn't anything to do in this hotel. We ___ there every evening.",['go snorkelling','get lost','get bored'],2),('Stay with our guide in the old town. It is very big and you can ___.',['get lost','get bored','go camping'],0),("Let's sit down and have a drink. I don't want to ___ before the museum.",['get lost','get tired','explore the area'],1)]))
add(3,1,6,kart('Посмотри на картинку и напиши, чем занимаются на отдыхе',*[(f,r,a) for f,r,a in [('u3/go_cycling.webp','кататься на велосипеде',['go cycling','cycling']),('u3/go_camping.webp','жить в палатке',['go camping','camping']),('u3/go_snorkelling_v2.webp','нырять с маской',['go snorkelling','snorkelling']),('u3/go_hiking.webp','ходить в поход',['go hiking','hiking']),('u3/go_on_a_boat_trip.webp','кататься на лодке',['go on a boat trip','a boat trip','boat trip'])]]))
add(3,2,5,order('Составь предложения: чего не было','We|didn\'t|go|to the beach|yesterday.','The weather|wasn\'t|good|last week.','My parents|weren\'t|in the hotel|in the morning.','Tom|didn\'t|try|the local food.','I|didn\'t|take|any photos|on the trip.'))
add(3,3,3,kviz('Выбери, с чего начинается вопрос',[('___ you go camping last summer?',['Was','Did','Were'],1),('___ the hotel near the beach?',['Was','Did','Were'],0),('___ your friends with you?',['Did','Was','Were'],2),('___ it rain at the weekend?',['Was','Were','Did'],2),('___ the museums open on Sunday?',['Were','Did','Was'],0),('___ your brother tired after the trip?',['Did','Was','Were'],1)]))
add(3,4,3,pary('Соедини ситуацию и просьбу',[("It's dark in the tent.",'Can I borrow your torch, please?'),("It's very sunny today.",'Can I wear your sunglasses, please?'),('I want to take a photo.','Could you lend me your camera, please?'),("I don't know the way to the museum.",'Could you give me the map, please?'),("I'm hot and I want a drink.",'Could you bring me some water, please?'),("We don't know the time of our train.",'Can we have the train timetable, please?')]))
add(3,5,4,m(gruppy('Прочитай блог и распредели события: лето или зима',[('☀️ August',['They put up a tent.','They rode mountain bikes.','They saw rabbits and a fox.']),('❄️ December',['They travelled by coach.','They got lost on the way.','They went skiing every day.'])]),mat(3,5,3)))
add(3,5,6,order('Составь предложения с get','We|got|tired|after|the long walk.','The coach|got|lost|on the way|to|the hotel.','It|gets|dark|early|in winter.','I|never|get|bored|on holiday.'))
add(3,6,6,order('Составь фразы для письма',"I|hope|you're|well.","We're|having|a great time|on the island.",'I|wish|you|were|here!','There are|lots of|things|to do.','See|you|soon!'))

add(4,1,3,pary('Соедини технику и её назначение',[('a remote control','You turn on the TV with it.'),('a microwave oven','You make cold food hot in it.'),('an electric toothbrush','You clean your teeth with it.'),('a games console','You play video games on it.'),('a portable charger','You need it when your phone battery is low.'),('a ringtone','You hear it when a friend phones you.')]))
add(4,1,6,m(propuski('Прочитай и выбери подходящий глагол',"It's dark in here. Can you __turn on__ the light, please?\nThe film is over. __Turn off__ the TV and go to bed.\nThe blender isn't working because you didn't __plug it in__.\nAlways __unplug__ the toaster before you clean it.\nMy hairdryer was very hot, so I __turned it off__.",mode='choice',choices=[['turn off','unplug'],['Turn on','Plug in'],['turn it off','unplug it'],['plug in','turn on'],['turned it on','plugged it in']]),slova(('plug in','включить в розетку'),('unplug','выключить из розетки'))))
add(4,2,3,kviz('Выбери правильную форму Past Continuous',[('At 5 p.m. yesterday I ___ my homework.',['were doing','was doing','am doing'],1),("My parents ___ dinner at seven o'clock yesterday.",['were making','was making','are making'],0),("___ you sleeping at ten o'clock last night?",['Was','Did','Were'],2),('Dad ___ TV. He was reading a magazine.',["weren't watching","didn't watching","wasn't watching"],2),('We ___ at the bus stop at 8 a.m. yesterday.',['were standing','was standing','are standing'],0)]))
add(4,3,8,gov('SPEAKING 🎤 Расскажи вслух и запиши ответ','Вспомни прошлую неделю. Скажи три предложения с <b>when</b>: что ты делал, когда что-то случилось. Длинное действие - Past Continuous, короткое - Past Simple.','I was having breakfast when my friend phoned me.'))
add(4,4,5,seq('Расставь реплики по порядку - получится разговор друзей',["You look worried, Sam. What's wrong?","My phone doesn't work.",'Oh no! What happened?','I was running for the bus when I dropped it.',"I'm so sorry to hear that. Can I help?",'Yes, please. Can I use your phone? I want to call my mum.','Of course. Here you are.']))
add(4,5,3,pary('Соедини слово из рассказа и его объяснение',[('portable','easy to carry with you'),('headphones','you wear them to listen to music'),('a button','you push it to turn something on'),('a game tester','a person who plays new games before they are in the shops'),('a present','something you give a friend on their birthday')]))
add(4,5,5,m(seq('Расставь события рассказа по порядку',['A boy was walking down the High Street with his mum.','He stopped and looked in a shop window.','He saw the first portable games console.','He bought it with his birthday money.','He played a lot, but he had only two games.','Now he is a dad and he tests new games.']),mat(4,5,3)))
tina=re.sub(r'__(.+?)__',lambda k:k[1].split('|')[0],B[(4,6,5)][8]['text'])
add(4,6,6,m(seq('Расставь события истории Тины по порядку',['The children were waiting for their teacher.','The teacher came in with a box.','They all looked into the box.','The hamster came out of its little house.','The hamster felt a bit scared.','The hamster ate a carrot and was happy.']),'<p>'+tina.replace('\n','</p><p>')+'</p>'))

add(5,1,3,m(pary('Соедини проблему и её объяснение',[('a bruise','You fell over and now your leg is blue.'),('the flu','You feel terrible and stay in bed for a week.'),('a temperature','Your body is very hot.'),('a stomachache','You ate too much cake and now you feel bad.'),('toothache','You need to see the dentist.'),('a sore throat',"It hurts when you eat or talk.")]),slova(('a bruise','синяк'))))
add(5,5,5,m(seq('Расставь по порядку: что делает Чарли при простуде',['Put your feet in hot water.','Put the old socks in water.','Put on the wet socks.','Wear dry socks on top of them.','Go to bed.']),mat(5,5,3)))
add(5,6,7,order('Составь советы для похода','You|should|take|a warm|hoodie.','You|have to|learn|how to|put up|a tent.',"You|shouldn't|forget|your|torch.","You|don't|have to|worry|about|bites."))

add(6,1,4,m(gruppy('Распредели слова по группам',[('🥕 продукты',['garlic','carrots','flour','butter']),('🍳 посуда и техника',['a pot','a bowl','a spoon','an oven']),('🔪 что делаем',['peel','slice','roast','beat'])]),slova(('garlic','чеснок'))))
add(6,5,4,m(gruppy('Прочитай блог и распредели пироги',[('🍰 сладкие',['apple pie','pumpkin pie']),('🧀 несладкие',['fish pie','quiche','little cheese pies','samosa'])]),mat(6,5,3)))
add(6,5,5,m(propuski('Прочитай блог и выбери, что кладут в пирог',"The Ukrainian pie has __fish__, boiled eggs and rice in it.\nQuiche has fish or meat, eggs, __cheese__ and vegetables in it.\nA samosa always has __vegetables__ and sometimes meat in it.\nPeople in America add __sugar__ to pumpkin pie.\nSasha usually has apple pie with sour __cream__.",mode='choice',choices=[['cheese','chicken'],['sugar','rice'],['fruit','eggs'],['salt','honey'],['milk','butter']]),mat(6,5,3)))
add(6,6,6,seq('Расставь шаги рецепта по порядку: французские тосты',['Break the egg into a bowl.','Add the milk and mix.','Put the bread in the bowl with the egg and milk.','Fry the bread in butter.','Put the toast on a plate.','Put a spoonful of honey on the toast.']))

add(7,1,7,kart('Посмотри на картинку и напиши слово',('u7/a_balcony.webp','балкон',['balcony','a balcony']),('u7/an_attic.webp','чердак',['attic','an attic']),('u7/basement.webp','подвал',['basement','a basement','the basement']),('u7/a_lift.webp','лифт',['lift','a lift']),('u7/cottage_wb_v2.webp','домик в деревне',['cottage','a cottage'])))
add(7,3,4,order('Составь правила дома','You|must|clean|the mirror|every week.',"You|mustn't|open|this|drawer.",'We|must|turn off|the tap.',"You|mustn't|put|your feet|on the sofa.",'You|must|put|your books|in the bookcase.'))
add(7,5,5,m(gruppy('Прочитай блог и распредели факты: о ком это',[('Hugh',['There are lots of flowers in the garden.','They keep the skins of fruit.']),('Carly',['They grew grass and trees.','They clean up the car park.']),('Zach',['They painted their houses.','He wants to live in a detached house.'])]),mat(7,5,4)))
add(7,5,6,m(propuski('Прочитай пересказ блога и перетащи слова в пропуски',"Carly's family and their neighbours often __clean up__ the car park. They also __pick up__ the rubbish, so there isn't any __mess__ near their building.\nHugh doesn't throw away the skins of vegetables. They help his __plants__ to grow.\nZach's __street__ looks nicer now because the houses are different colours.",mode='drag'),slova(('pick up','поднимать, подбирать'),('mess','беспорядок'))))
add(7,6,6,m(seq('Расставь части приглашения по порядку',['Hi Anna,',"My family has got a new flat! We're moving in on Friday.","We haven't got much furniture yet, but there is a big balcony.",'Would you like to come to our party on Saturday?',"It starts at four o'clock. We're going to make pizza.",'Write to me and say yes!','See you soon, Ben']),slova(('move in','въезжать в новый дом'),('furniture','мебель'))))

add(8,1,4,m(kviz('Прочитай о человеке и выбери его мечту',[('Kate likes other countries. One day she wants to live in Spain.',['learn to drive','live abroad','have a big family'],1),('Sam likes Science. He wants to study it for four years after school.',['go to university','be famous','live on his own'],0),("Olivia lives with her parents, but she wants to have a flat only for her.",['be rich','live abroad','live on her own'],2),('Mia makes great cakes. She wants to sell them in her shop.',['be a doctor','have her own business','have good health'],1),('Max wants everyone in the world to know his songs.',['be famous','learn to drive','have a big family'],0)]),slova(('go to university','учиться в университете'))))
add(8,5,4,m(gruppy('Распредели поступки: вежливо или нет',[('👍 вежливо',['shake hands','arrive on time','wait your turn','ask for permission']),('👎 невежливо',['interrupt people','be late for dinner',"take people's things",'talk loudly in the cinema'])]),slova(('shake hands','пожимать руку'))))
add(8,6,6,gov('SPEAKING 🎤 Расскажи вслух и запиши ответ',"Выскажи три предсказания о жизни через пятьдесят лет: о еде, о путешествиях и о свободном времени. Используй <b>will</b> и <b>won't</b>.",'I think people will have robots at home.'))

# правки готовых квизов
P=[]
q=json.loads(json.dumps(B[(2,3,4)][8])); i=[k for k,x in enumerate(q['questions']) if 'medicine' in x['q']]; assert len(i)==1
q['questions'][i[0]]['q']='Where can you buy medicine and toothpaste?'; P.append((2,3,4,q))
q=json.loads(json.dumps(B[(2,5,5)][8])); Q=q['questions']; assert 'Which menu' in Q[1]['q'] and 'surprise' in Q[3]['q']
Q[1].update(q='Which cereals can you try at the café in Oxford?',options=[{'text':'British and American cereals'},{'text':'only American cereals'}],correct=[0])
Q[3].update(q='Why does Vicky think the café in Oxford is more amazing?',options=[{'text':"It's cheaper."},{'text':'It has got more cereals.'}],correct=[1]); P.append((2,5,5,q))

if __name__=='__main__':
    # проверки
    hw=json.load(open(os.path.dirname(sys.argv[1])+'/hw.json')); voc=set(re.findall(r"[a-z]+",hw))
    A=collections.defaultdict(list); chuz=collections.Counter()
    for u,h,b,t in N:
        assert (u,h,b) in B,(u,h,b); A[(u,h)].append((b,t)); p=t[1]; k=f'{u}.{h} {t[0]}'
        assert re.search('[А-Яа-я]',p['title']); 
        if t[0]=='match': rr=[x['right'] for x in p['pairs']]; assert len(set(rr))==len(rr)<=8 and all(rr)
        if t[0]=='quiz':
            for x in p['questions']: o=[y['text'] for y in x['options']]; assert len(set(o))==len(o) and x['correct'][0]<len(o)
        if t[0]=='gaps':
            n=len(re.findall('__[^_]+__',p['text'])); assert p['mode']!='choice' or n==len(p['choices']),k; g=[x.lower() for x in re.findall('__([^_]+)__',p['text'])]
            assert p['mode']!='drag' or len(set(g))==len(g)
            for x,c in zip(g,p.get('choices',[])): assert x not in [y.lower() for y in c]
        if t[0]=='sort': al=[x['text'] for g in p['groups'] for x in g['items']]; assert len(set(al))==len(al)
        if t[0]=='sequence': al=[x['text'] for x in p['items']]; assert len(set(al))==len(al)
        if t[0]=='order':
            for x in p['items']: assert ' '.join(x['words'])==x['sentence'] and not {'a','the','an'}&{w.lower() for w in x['words']} and len(set(x['words']))==len(x['words']) or print('order?',k,x['words'])
        q=dict(p); q.pop('material',None) if 'Новые слова' not in p.get('material','') else None
        for w in set(re.findall(r"[a-z]+",re.sub(r'<[^>]+>|https?://\S+',' ',json.dumps(q,ensure_ascii=False)).lower()))-voc: chuz[(k,w)]+=1
    print('слова не из GG3:',sorted(f'{a}:{w}' for (a,w) in chuz))
    typ=('text','flashcards','video','embed')
    plan=[]
    for (u,h),v in A.items():
        L=[B[k] for k in sorted(B) if k[:2]==(u,h)]; o=[]
        for x in L:
            o+= [{'t':t[0],'p':t[1]} for b,t in v if b==x[5]]; o.append({'id':x[7],'t':x[6]})
        z=[y['t'] for y in o if y['t'] not in typ]; assert len(z)==6,(u,h,z); 
        print(f'{u}.{h}',' '.join(('+' if 'p' in y else '')+y['t'] for y in o)); plan.append({'l':L[0][4],'o':o})
    fix=[{'id':B[k[:3]][7],'p':k[3]} for k in P]
    # GG1
    G='a1647404-6ecf-4151-94ee-c2891aeea64a'; tab=open('../../gg1/chisla_20261224/chisla.html').read()
    js=json.dumps({'plan':plan,'fix':fix,'tab':tab},ensure_ascii=False); assert '$jj$' not in js
    ls=','.join(f"'{x['l']}'" for x in plan)+f",'{G}'"
    sql=f"""do $q$ declare j jsonb := $jj${js}$jj$; x jsonb; y jsonb; l uuid; k int; n int; h text; begin
create table classroom_backup_gg3_dobor_20261224 as select * from classroom_blocks where lesson_id in ({ls});
alter table classroom_backup_gg3_dobor_20261224 enable row level security;
for x in select * from jsonb_array_elements(j->'plan') loop
  l := (x->>'l')::uuid; k := 0;
  select count(*) into n from classroom_blocks where lesson_id=l;
  if n <> (select count(*) from jsonb_array_elements(x->'o') o where o ? 'id') then raise exception 'chislo blokov %', l; end if;
  update classroom_blocks set sort_order=sort_order+1000 where lesson_id=l;
  for y in select * from jsonb_array_elements(x->'o') loop
    if y ? 'id' then update classroom_blocks set sort_order=k where id=(y->>'id')::uuid and lesson_id=l; if not found then raise exception 'net bloka %', y->>'id'; end if;
    else insert into classroom_blocks(lesson_id,type,payload,sort_order) values (l,y->>'t',y->'p',k); end if;
    k := k+1;
  end loop;
end loop;
for x in select * from jsonb_array_elements(j->'fix') loop update classroom_blocks set payload=x->'p' where id=(x->>'id')::uuid; end loop;
l := '{G}';
update classroom_blocks set payload=jsonb_set(payload,'{{html}}',to_jsonb(regexp_replace(payload->>'html','<p><img src="[^"]*card_numbers\\.webp"[^>]*></p>',''))) where lesson_id=l and sort_order=0 and payload->>'html' like '%card_numbers.webp%';
if not found then raise exception 'net kartinki chisel'; end if;
update classroom_blocks set sort_order=sort_order+1000 where lesson_id=l and sort_order>=1;
insert into classroom_blocks(lesson_id,type,payload,sort_order) values (l,'text',jsonb_build_object('html',j->>'tab'),1);
update classroom_blocks set sort_order=sort_order-999 where lesson_id=l and sort_order>=1000;
end $q$;
"""
    open('zalit.sql','w').write(sql); json.dump([(u,h,t[0],t[1]) for u,h,b,t in N],open(os.path.dirname(sys.argv[1])+'/novye.json','w'),ensure_ascii=False); print(len(N),len(sql))
