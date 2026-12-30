# -*- coding: utf-8 -*-
"""Домашки Reading Club 10+ и итоговый тест, версия 2 (30.12.2026).
Правила: ребёнок нулевой и только учится читать. Ничего не спрашиваем по картинке, если слово не введено
на уроке с картинкой и звуком; ничего на понимание текста; слово всегда звучит. Образец — два слова или одна строка.
Собрать: python3 dz.py → dz.json, audio.json (что озвучить), dz.sql"""
import json,re,hashlib,os
import os as _o; Z2=set(json.load(open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)),'zapis_2.json'))))  # перезаписано по замечаниям 30.12.2026
ST='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; M=ST+'site/media/reading10/'; Z=ST+'reading10/zvuki_v2/'; A=ST+'reading10/dz/'
L={1:'5a4878b3-b211-45dd-8c4e-6fd812957beb',2:'29500ff6-98c2-42f5-9f49-8997cdd58e17',3:'919029d8-a070-4260-80f8-51bc76d9db9c',4:'44aa01a3-d2df-4eb3-97bd-b0f7ccc4cee3',5:'ec89bac1-e132-4400-a4e9-bfd2aa1b22d2',6:'f0d7b126-b0d9-4b79-8859-8d9d1cf3b084',7:'2c145953-2965-4990-ad3e-279097528958',8:'d0e0d4a8-e41b-4e41-9588-6fa280596088',9:'8c470816-fe5b-4cce-8f43-66fd8afd4d94','T':'33e6b6fe-c1af-45de-8763-2d013251d378'}
AU={}  # файл → что в нём звучит
slug=lambda t:re.sub(r'[^a-z0-9]+','_',t.lower()).strip('_')
def au(kind,*t):   # w — слово дважды; f — фраза; l — несколько слов подряд; n — слово по именам букв; i — имя буквы
    f=f'{kind}_{slug(" ".join(t))[:60]}'; f=f if len(slug(' '.join(t)))<=60 else f+hashlib.md5(' '.join(t).encode()).hexdigest()[:4]
    AU[f]=[kind,*t]; return A+f+('_2' if f in Z2 else '')+'.mp3'
mark=lambda t:{'text':t if t[-1] in '.!?' else t+'.','voice':'en_GB-alba'}
w=lambda x:{'audio':au('w',x),'audio_tts':mark(x)}
f=lambda x:{'audio':au('f',x),'audio_tts':mark(x)}
K=lambda n,**k:('keep',n,k)
sp=' · '
def quiz(title,items,fn=w): return ('quiz',{'title':title,'questions':[{'q':'','type':'single',**fn(o[0]),'options':[{'text':x} for x in o],'correct':[0]} for o in items]})
def mix(b):  # верный вариант не всегда первый (платформа перемешивает и сама)
    for k,q in enumerate(b[1]['questions']): j=(k*2+1)%len(q['options']); o=q['options']; o[0],o[j]=o[j],o[0]; q['correct']=[j]
    return b
def letters(words): return ('order',{'title':'Послушай слово и собери его из букв.','items':[{'words':list(x),'sentence':x,**w(x)} for x in words]})
def phrases(items): return ('order',{'title':'Послушай фразу и расставь слова по порядку.','items':[{'words':x.split('|'),'sentence':x.replace('|',' '),**f(x.replace('|',' '))} for x in items]})
def gaps(title,mode,lines,fn,**k):
    t=[re.sub('__','',x) for x in lines]; return ('gaps',{'mode':mode,'title':title,'text':'\n'.join(lines),'line_audio':[fn(x)['audio'] for x in t],'line_audio_tts':[mark(x) for x in t],**k})
def dictation(words,title='Послушай слово и напиши его.',**k): return ('exact_input',{'title':title,'items':[{'prompt':'','accept':[x],**w(x)} for x in words],**k})
def read(words):
    x=[y.strip() for y in words.split(sp)]; s=x[:2]
    return ('speaking',{'title':'Прочитай слова вслух и запиши себя 🎤','html':f'<p style="font-size:1.5em;line-height:1.7;word-spacing:.4em">{words}</p>','sample':au('l',*[y.lower() for y in s]),'sample_tts':mark(', '.join(y.lower() for y in s)),'needs_review':True})
def aloud(title,lines,pic=None,size='1.25em',sample=None,box=''):
    s=sample or re.sub('<[^>]+>','',lines[0]); p=f'<p><img src="{M}{pic}.webp" alt="" style="height:auto;max-width:100%;border-radius:12px"></p>' if pic else ''
    return ('speaking',{'title':title,'html':f'{p}<p style="font-size:{size};line-height:1.6{box}">{"<br>".join(lines)}</p>','sample':f(s)['audio'],'sample_tts':mark(s),'needs_review':True})
story=lambda lines,pic,part='',s=None:aloud(f'Прочитай историю вслух{part} и запиши себя 🎤',lines,pic,sample=s)
chant=lambda *l,s=None:aloud('Прочитай вслух скороговорку и запиши себя 🎤',list(l),size='1.3em',sample=s)
def sortw(title,groups): return ('sort',{'title':title,'groups':[{'name':'','audio':Z+s+'.mp3','items':[{'text':x} for x in ws]} for s,ws in groups]})
def sortear(title,groups):
    n=0; G=[]; allw=[x for _,ws in groups for x in ws]; order=sorted(range(len(allw)),key=lambda i:(i*3+1)%len(allw) if len(allw)%3 else (i*5+1)%len(allw)); num={allw[i]:k+1 for k,i in enumerate(order)}
    for s,ws in groups: G.append({'name':'','audio':Z+s+'.mp3','items':[{'text':'','image':f'{ST}site/media/shared/listen/n{num[x]}.webp',**w(x)} for x in ws]})
    return ('sort',{'title':title,'groups':G})
def match_ear(title,pairs): return ('match',{'title':title,'pairs':[{'left':'🔊','left_audio':w(a)['audio'],'left_audio_tts':mark(a),'right':b} for a,b in pairs]})
def cipher(n,words): return ('exact_input',{'title':'Расшифруй слово и напиши его буквами. Ключ — рядом.','material':f'<p><img src="{M}shifr/key_{n}.webp" alt="" style="width:100%;max-width:520px;height:auto"></p>','items':[{'prompt':'','image':f'{M}shifr/w_{n}_{k+1}.webp','accept':[x]} for k,x in enumerate(words)]})
CIPH={2:['dog','man','pit','top','sand'],5:['van','zip','wet','box','yes']}
pics=lambda ps:('match',{'title':'Прочитай слово и найди его картинку.','pairs':[{'left':a,'right':a,'right_image':M+p+'.webp'} for a,p in ps]})
H={}
H[1]=[K(1),K(2),K(3),
 mix(quiz('Послушай слово и выбери, как оно пишется.',[('sit','sat','pat'),('tap','tip','sit'),('pit','pat','sat'),('sat','sit','tip'),('tip','tap','sat')])),
 letters(['sat','pit','tap','sit']),
 ('match',{'title':'Найди то же слово большими буквами.','pairs':[{'left':x,'right':x.upper()} for x in ['sat','tip','pat','sit','taps','pits']]}),
 gaps('Послушай строку и вставь слово, которое услышал.','drag',['I __tap__ it.','I __sit__.','I __pat__ it.','I __tip__ it.'],f,bank=['tap','sit','pat','tip','pit']),
 read('sat · TAP · pit · SIP · tip · PAT · sit · SAP · it · AT · taps · PITS'),
 aloud('Прочитай записку вслух и запиши себя 🎤',['Tap, tap, tap! I tap it.','I tip it.','I sit.','I sat. I sip it.','<i>— Agent X</i>'],'sceny/u1_story',sample='Tap, tap, tap! I tap it.',box=';background:#FFFDF6;border:2px dashed #D9C9A8;border-radius:14px;padding:12px 16px'),
 chant('Tap, tap, tap!','I sit. I tap.','Pat sits. Pat taps.','Tap it, Pat! Tap it!'),K(11)]
H[2]=[K(1),K(2),K(3),
 gaps('Послушай слово и выбери пропущенную букву.','choice',['d__o__g','m__a__p','p__i__n','p__o__t','m__a__n'],w,choices=[['a','i'],['i','o'],['a','o'],['a','i'],['i','o']]),
 sortw('Нажми 🔊 у столбика — услышишь звук. Прочитай слова и положи их туда, где есть этот звук.',[('o',['mop','dog','pot','top']),('a',['map','Dan','pan','sad'])]),
 cipher(2,CIPH[2]),
 phrases(['a pig|in|a pit','Dig|in|the pit!','the man|and|the dog']),
 mix(quiz('Послушай строку и выбери, какая строка звучит.',[('Dig in the pit!','Dig in the sand!','Tap on the pot!'),('Dan spins it.','Sam spins it.','Dan sips it.'),('It is a map.','It is a mop.','It is a pan.')],f)),
 read('dog · MAN · map · POT · dig · PIG · mop · TOP · pin · NOD · and · SAND'),
 story(['Sam and Dan dig in the pit.','Dig, dig, dig!','Dan stops. A tin!','In the tin — a top!','Dan spins it: spin, spin, spin!'],'sceny/u2_story'),
 chant('Sam and Dan, Sam and Dan!','Dig, dig, dig in the sand!','A dog, a pot, a map, a pan —','Dig it, Sam! Dig it, Dan!'),K(12)]
H[3]=[K(1),K(2),K(3),K(4),K(5),
 match_ear('Послушай слово и найди, где оно написано.',[(x,x) for x in ['cat','sun','pen','red','kid','map']]),
 sortw('Нажми 🔊 у столбика — услышишь звук. Прочитай слова и положи их туда, где есть этот звук.',[('e',['pen','ten','red','net']),('u',['sun','cup','run','mug'])]),
 letters(['cat','sun','red','ten']),
 gaps('Послушай слово и впиши пропущенную букву.','type',['p__e__n','c__u__p','r__e__d','s__u__n','c__a__t'],w),
 read('cat · KID · pen · SUN · red · CUP · rat · NET · dog · MAP · sit · TAP'),
 aloud('Прочитай фразы вслух и запиши себя 🎤',['a red cup','A PET RAT','Sam and Dan','GET THE PEN!','Run, Dan, run!'],size='1.4em'),
 gaps('Послушай строку и вставь слово, которое услышал.','drag',['Get the red __cup__!','The cup sits on a __mat__.','In the cup — a __map__!','Sam and Dan __run__.'],f,bank=['cup','mat','map','run','pen']),
 story(['“Run! Get the red cup!” said Sam.','The red cup sits on a mat.','Dan gets it. In the cup — a map!','Sam and Dan run.'],'u3/scene_cup'),
 chant('Run, run, run in the sun!','Get a cup, get a nut!','A red cat, a red pen,','Ten red cups — run, run, run!'),K(15)]
H[4]=[K(1),K(2),K(3),
 sortear('Послушай слово на карточке и положи её к первому звуку этого слова. Нажми 🔊 у столбика — услышишь звук.',[('h',['hat','hen','hug']),('b',['bed','bag','bus']),('l',['leg','lap'])]),
 ('sequence',{'title':'Послушай слова и расставь их в том порядке, в каком они звучат.','audio':au('l','hat','bus','jam','leg','fun'),'items':[{'text':x} for x in ['hat','bus','jam','leg','fun']]}),
 dictation(['bus','hat','leg','bed','jam']),
 gaps('Послушай фразу и выбери слово, которое услышал.','choice',['a big red __bus__','a hen in a __hat__','a bag on a __bed__','Run to the __bus__!'],f,choices=[['bed','bun'],['hut','hot'],['bus','bad'],['bed','hut']]),
 read('hat · BUS · fun · LEG · jam · BED · hen · LOG · bag · HUG · fin · BUN'),
 story(['Sam and Dan run to the bus stop.','The big red bus is at the stop.','Sam and Dan get on the bus and sit at the top.'],'sceny/u4_msg',' (часть 1 из 2)'),
 story(['A man in a big hat sits at the top, and his bag is on his lap.','He gets off the bus — but his bag is on the bus!','Dan gets the bag. “Stop! Stop!”','But the man is not at the stop.'],'sceny/u4_story',' (часть 2 из 2)'),
 chant('Hop, hop, hop on the big red bus!','Hot dog, hot dog — fun, fun, fun!','A big hat, a hot hen, a bug on a bun —','Run to the bus! Run, run, run!'),K(12)]
H[5]=[K(1),K(2),
 match_ear('Послушай слово. Какой новый код в нём слышишь? Соедини.',[('van','v'),('wet','w'),('box','x'),('zip','z'),('yes','y'),('quiz','qu')]),
 mix(quiz('Послушай слово и выбери, как оно пишется.',[('van','vet','man'),('wet','wax','yes'),('box','six','wax'),('zip','zap','yum'),('fox','fix','van')])),
 cipher(5,CIPH[5]),
 gaps('Послушай фразу и впиши слово, которого не хватает.','type',['The __fox__ is in the box.','Zip up the __box__!','A __van__ is at the stop.','My dog is __wet__.'],f),
 phrases(['a fox|in|a box','Zip|up|the box!','My van|is|big.']),
 read('van · WET · box · YES · zip · QUIZ · web · FOX · jet · SIX · yum · ZAP'),
 story(['Sam and Dan get off the bus. Dan has the bag.','A van is at the stop.','“Quick! The box is in the van!” said Sam.'],'sceny/u5_msg',' (часть 1 из 2)'),
 story(['The box is big. It has a zip.','Dan unzips it.','In the box is a big list: A, B, C … Z!'],'sceny/u5_story',' (часть 2 из 2)'),
 chant('Zip, zap, zip, zap — zip up the box!','A fox in a box — yes, yes, yes!','A van, a vet, a wet red web —','Quick, quick, quick! Go, go, go!'),K(12)]
spell=lambda x:{'audio':au('n',x),'audio_tts':mark(', '.join(x.upper()))}
name=lambda x:{'audio':au('i',x),'audio_tts':mark(x.upper())}
H[6]=[K(1),('names',2),K(3),
 mix(quiz('Послушай, как слово диктуют по буквам, и выбери это слово.',[('dog','dig','dug'),('bus','bun','bat'),('fox','fix','box'),('jet','jam','net'),('web','wet','van')],spell)),
 K(5),
 gaps('Послушай слово и впиши пропущенную гласную.','type',['f__o__x','j__a__m','b__u__s','r__e__d','s__i__t'],w),
 read('van · JET · box · YES · zip · QUIZ · web · FOX · hug · SIX · yum · BED'),
 K(8,sample=au('n','Sam'),sample_tts=mark('S, A, M')),
 story(['Sam spells it: S-A-M.','Dan spells it: D-A-N.','Dan has the list from the box: A to Z!','Sam and Dan can crack it!'],'sceny/u6_story'),
 chant('A, B, C, D — from A to Z!','S-A-M, Sam! D-A-N, Dan!','A, E, I, O, U —','Spell it! I can! Can you?'),K(12)]
ABC='Какие буквы алфавита пропущены? Впиши их.'; ABCT='a b __c__ d e __f__ g\nh i __j__ k l __m__ n\no __p__ q r __s__ t u\nv __w__ x y __z__'
H[7]=[K(1),K(2),
 ('gaps',{'mode':'type','title':ABC,'text':ABCT}),
 match_ear('Послушай слово и найди, где оно написано. Помни про волшебную e.',[(x,x) for x in ['tap','tape','pin','pine','hop','hope','cub','cube']]),
 letters(['bike','cake','home','nine']),
 dictation(['bike','cake','tape','nine','home']),
 gaps('Послушай строку и вставь слово, которое услышал.','drag',['Sam and Dan have one __bike__.','Dan rides it to the big __pine__.','Sam hides the __code__ in a hole.','At __nine__ — at the pine!'],f,bank=['bike','pine','code','nine','cake']),
 read('tape · BIKE · home · CUBE · nine · CAKE · kite · BONE · ride · HOPE · time · NOTE'),
 story(['Sam and Dan have one bike.','“Take the bike!” said Sam.','Dan rides it to the big pine.','Sam hides the code in a hole at the pine.','“At nine — at the pine!” said Dan.'],'sceny/u7_story'),
 chant('Tap — tape! Pin — pine!','Hop — hope! Cub — cube!','Take the bike at nine —','hide the code at the big pine!'),K(12)]
H[8]=[K(1,html=('(thumb и this)','(thin и this)')),K(2),
 ('order',{'title':'Буквы перепутались. Расставь их по алфавиту.','items':[{'words':x.split(),'sentence':x} for x in ['a b c d e f','g h i j k l','r s t u v w']]}),
 sortear('Послушай слово на карточке: sh, ch или th? Положи карточку в столбик с этим звуком. Нажми 🔊 у столбика — услышишь звук.',[('sh',['ship','fish','shop']),('ch',['chin','chips','much']),('th_thin',['thin','bath'])]),
 gaps('Послушай слово и выбери, какого двойного кода не хватает.','choice',['__sh__ip','fi__sh__','__ch__ips','mu__ch__','ba__th__','__th__in'],w,choices=[['ch','th'],['ch','th'],['sh','th'],['sh','th'],['sh','ch'],['sh','ch']]),
 dictation(['ship','fish','chips','much','bath']),
 phrases(['fish|and|chips','a big|red|ship','Come|to|the shop!']),
 read('ship · CHIP · fish · THIN · shop · MUCH · this · CHIN · bath · THEN · chop · WISH'),
 story(['Sam and Dan run to the chip shop. “Shh!”','A man in a big hat sits with fish and chips.','It is the man from the bus!'],'sceny/u8_msg',' (часть 1 из 2)','A man in a big hat sits with fish and chips.'),
 story(['He chats with a man in a cap.','Then he gets up and runs!','Sam and Dan run, run, run!'],'sceny/u8_story',' (часть 2 из 2)'),
 chant('Shh, shh, shh — a fish in a dish!','Chip, chip, chop — at the chip shop!','Thin and thick, this and that —','a moth on a big red hat!',s='Thin and thick, this and that.'),K(12)]
H[9]=[K(1),K(2),
 ('exact_input',{'title':'Послушай имя буквы и напиши эту букву.','items':[{'prompt':'','accept':[x],**name(x)} for x in 'egrjyw']}),
 pics([('tree','obj/tree'),('moon','obj/moon'),('car','obj/car'),('book','obj/book'),('ship','obj/ship'),('bike','obj/bike')]),
 sortw('Прочитай слова: oo звучит длинно или коротко? Нажми 🔊 у столбика — услышишь звук. Разложи слова.',[('oo_moon',['moon','food','zoo','cool']),('oo_book',['book','look','good','cook'])]),
 mix(quiz('Послушай слово и выбери, как оно пишется.',[('moon','man','moo'),('tree','three','car'),('park','pack','peek'),('green','grin','gran'),('book','back','bark')])),
 gaps('Послушай слово и впиши двойной код: ee, oo или ar.','type',['tr__ee__','m__oo__n','c__ar__','sh__ee__p','f__oo__d','p__ar__k'],w),
 read('tree · MOON · car · BOOK · see · FOOD · park · LOOK · green · COOL · star · GOOD'),
 story(['Sam and Dan get to the park at noon.','A green car is at the park.','Who is in the car?'],'sceny/u9_msg',' (часть 1 из 2)'),
 story(['Sam looks in. In the car is a teen with a book.','On the book — a mark: X!','The teen looks at Sam and Dan. “Good!” she said.'],'sceny/u9_story',' (часть 2 из 2)'),
 chant('Look, look, look at the moon!','Meet, meet, meet at the park at noon!','Sheep in the green, stars in the dark —','who is in the car at the park?'),K(12)]
def sk(b,s): b[1]['skill']=s; return b
def codes(items): return ('quiz',{'title':'Послушай слово. Какой двойной код ты слышишь?','questions':[{'q':'','type':'single',**w(x),'options':[{'text':o} for o in O.split()],'correct':[O.split().index(c)]} for x,c,O in items]})
H['T']=[K(1),
 sk(dictation(['bus','fish','bike','red','moon'],'Диктант. Послушай слово и напиши его.'),'writing'),
 sk(pics([('cat','u3/cat'),('fox','obj/fox'),('bike','obj/bike'),('ship','obj/ship'),('tree','obj/tree'),('moon','obj/moon')]),'vocabulary'),
 sk(codes([('ship','sh','ch sh th'),('chin','ch','ch th sh'),('bath','th','sh ch th'),('tree','ee','oo ee ar'),('moon','oo','oo ar ee'),('park','ar','ee oo ar')]),'reading'),
 sk(mix(quiz('Послушай слово и выбери, как оно пишется.',[('pin','pan','pot'),('dog','dig','dad'),('hug','hog','hat'),('web','wax','win'),('van','vet','man')])),'reading'),
 sk(letters(['cake','kite','bone','tape']),'writing'),
 sk(('gaps',{'mode':'type','title':ABC,'text':ABCT}),'writing'),
 sk(mix(quiz('Послушай строку и выбери, какая строка звучит.',[('The club is in the park.','The club is in the shop.','The cat is in the park.'),('Agent X has a box.','Agent X has a book.','Agent X has a fox.'),('Meet at the tree at noon!','Meet at the park at nine!','Look at the moon at nine!'),('A sheep is at the tree.','A ship is at the shop.','A sheep is in the car.')],f)),'reading'),
 K(9),
 sk(('speaking',{**read('ship · cake · moon · fox · park · chips · tree · bike')[1],'title':'SPEAKING 🎤 Прочитай вслух и запиши себя','html':read('ship · cake · moon · fox · park · chips · tree · bike')[1]['html']+'<p style="font-size:1.3em;line-height:1.6">Who are you? I am an agent!<br>Come to the Code Club!</p>'}),'speaking'),K(11)]
# замены записей в карточках, которые остаются (слово → запись)
CARD={2:['nut','moon','drone','octopus','guitar'],3:['cat','key','egg','umbrella','rocket'],4:['headphones','basketball','fire','laptop','jeans'],7:['tape','bike','bone','cube']}
CARDN={2:3,3:5,4:3,7:2}
if __name__=='__main__':
    for n,ws in CARD.items():
        for x in ws: w(x)
    for x in 'aeiou': name(x)
    json.dump({str(k):v for k,v in H.items()},open('dz.json','w'),ensure_ascii=False,indent=1); json.dump(AU,open('audio.json','w'),ensure_ascii=False,indent=1)
    print(len(AU),{k:len([b for b in v if b[0]!='keep' or b[1] not in(1,2,11,12,15)]) for k,v in H.items()}); print(sorted({x for a in AU.values() if a[0] in 'wl' for x in a[1:]}))
