"""Что добавить в 35 коротких домашек GG3. Ждёт «ок» Анны (пункт 134)."""
import json,sys,collections
S='''1|1|Впиши глагол по ситуации|пол грязный - sweep, бельё мокрое - hang out the washing
1|2|Распредели глаголы|бывают в Present Continuous (cook, tidy) и не бывают (need, know, hate)
1|4|Расставь реплики разговора по порядку|мама расстроена (upset), сын предлагает помощь
1|5|Распредели слова о характере по результатам теста|A, B или C
1|6|Составь предложения со связками|and, but, because, so - перед письмом
2|1|Расставь шаги похода в магазин по порядку|stand in a queue, pay in cash, get your change, carry the shopping
2|2|Соедини прилагательное и его сравнительную форму|friendly - friendlier, near - nearer, bad - worse
2|3|Говорение: что не так с вещами|too и enough; в квиз про магазины добавлю вопрос про toothpaste
2|4|Расставь реплики разговора по порядку|покупка до конца, с оплатой: pay by card
2|5|Распредели факты: кафе в Оксфорде или в Бостоне|по тексту
2|5|Составь предложения|сравниваем два кафе; два повторных вопроса в квизах заменю
3|1|Прочитай ситуацию и выбери слово|get lost, get tired, get bored
3|1|Посмотри на картинку и напиши занятие|картинки с карточек урока
3|2|Составь предложения о прошлом|с отрицанием: didn't, wasn't, weren't
3|3|Выбери Did, Was или Were|начало вопроса
3|4|Соедини ситуацию и просьбу|темно - Can I borrow your torch?
3|5|Распредели события: лето или зима|по блогу Томми
3|5|Составь предложения с get|got tired, got lost, gets dark
3|6|Составь фразы для письма|I hope you're well, See you soon
4|1|Соедини технику и её назначение|a blender, a hairdryer, a remote control
4|1|Выбери глагол|turn on, turn off, plug in, unplug
4|2|Выбери форму Past Continuous|was / were + -ing
4|3|Говорение: что ты делал, когда...|три предложения с when
4|4|Расставь реплики разговора по порядку|друг расстроен, его поддерживают
4|5|Расставь события рассказа по порядку|как папа Джоша купил приставку
4|5|Соедини слово и объяснение|portable, a button, headphones, a game tester
4|6|Расставь события истории Тины по порядку|подготовка к своей истории
5|1|Соедини проблему и объяснение|a bruise, a cough, the flu
5|5|Расставь шаги способа Чарли по порядку|мокрые и сухие носки
5|6|Составь советы для похода|should, have to - перед статьёй
6|1|Распредели слова: продукты, посуда, действия|garlic, a spoon, an oven, roast
6|5|Распредели пироги: сладкие и несладкие|по блогу Саши
6|5|Выбери, что кладут в пирог|рыбный пирог, киш, самоса
6|6|Расставь шаги рецепта по порядку|французские тосты
7|1|Посмотри на картинку и напиши слово|basement, attic, balcony, cottage
7|3|Составь правила дома|must и mustn't, слова mirror, tap, drawer
7|5|Распредели факты: Хью, Карли или Зак|по блогу
7|5|Перетащи слова в пересказ блога|pick up, clean up, mess
7|6|Расставь части приглашения по порядку|образец для своего письма; слова furniture, move in
8|1|Прочитай о человеке и выбери его мечту|добавлю go to university
8|5|Распредели поступки: вежливо или нет|shake hands, arrive on time, interrupt
8|6|Говорение: три предсказания о будущем|will и won't, перед сочинением'''
L=[l.split('|') for l in S.split('\n')]
R=json.load(open(sys.argv[1])); U={(x[0],x[2]):(x[4],x[10]) for x in R if x[3]=='homework'}
N=collections.Counter((x[0],x[2]) for x in R if x[3]=='homework' and x[6] not in('text','flashcards','video','embed'))
D=collections.OrderedDict()
for u,h,z,p in L: D.setdefault((int(u),'Homework '+h),[]).append((z,p))
short={k for k,v in N.items() if v<6}
assert set(D)==short,(set(D)^short); assert all(N[k]+len(v)==6 for k,v in D.items())
o=[f'# Go Getter 3: что добавить в короткие домашки (24.12.2026)','',f'Домашек {len(D)}, новых заданий {len(L)}. После этого в каждой по шесть. Поставлено 24.12.2026, копия до правки - classroom_backup_gg3_dobor_20261224.','']
cur=0
for (u,h),v in D.items():
    if u!=cur: o+=['',f'## {U[(u,h)][1]}','']; cur=u
    o.append(f'- [ДЗ {h[-1]}](https://app.wowteach.ru/?run={U[(u,h)][0]}&preview=1): '+' '.join(f'**{z}** ({p}).' for z,p in v))
open(__file__.replace('spisok.py','spisok.md'),'w').write('\n'.join(o)+'\n'); print(len(D),len(L))
