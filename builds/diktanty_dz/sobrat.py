# -*- coding: utf-8 -*-
"""Мини-диктанты во все программы: slova_*.txt -> по одному SQL на курс (24.12.2026).
Запуск: python3 sobrat.py <папка с выгрузками vse.json, sluh.json, tts.json, titles.json>"""
import json,re,sys,random,collections,os
D=sys.argv[1]; S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; T='Мини-диктант 📝 '
R=json.load(open(D+'/vse.json')); OK=json.load(open(D+'/sluh.json'))['ok']; TTS=json.load(open(D+'/tts.json')); TI=json.load(open(D+'/titles.json'))
RAVNO={('sm1','cellar'),('sm2','lorry'),('gg1','mum')}   # распознано омофоном - звучит верно
C={};LID={};N=collections.Counter()
for c,u,so,t,l,pub,no,ty,b,p in R:
    LID[(c,u,int(t.split()[-1]))]=(l,pub); N[(c,u,int(t.split()[-1]))]+=1
    if ty=='flashcards':
        for w,tr,a,im in p: C.setdefault((c,u),{}).setdefault((w or '').strip(),(tr,(a or ''),im or ''))
GOOD={}
for (c,u),v in C.items():
    for w,(tr,a,im) in v.items():
        if a and (w in OK.get(f'{c}.{u}',{}) or (c,w) in RAVNO): GOOD.setdefault(w,[]).append((c,u,a))
AN=re.compile('^[aeiou]',re.I); err=[]; zam=[]
def card(c,u,w):
    v=C[(c,u)]
    if w in v: return v[w]
    for k in ('the '+w,'a '+w):
        if k in v: return v[k]
    err.append(f'net kartochki {c}.{u} {w}'); return ('','','')
def zvuk(c,u,w,strogo=False):
    g=GOOD.get(w,[])+GOOD.get('a '+w,[])+GOOD.get('to '+w,[]); x=[a for a in g if a[0]==c and a[1]==u] or [a for a in g if a[0]==c] or [a for a in g if a[0][:2]==c[:2]] or g
    if not strogo and (not x or (x[0][0],x[0][1])!=(c,u)) and card(c,u,w)[1]: x=[(c,u,card(c,u,w)[1])]   # видны варианты или буквы - хватает записи с карточки
    if not x: err.append(f'net horoshego zvuka {c}.{u} {w}'); return '',{}
    if (x[0][0],x[0][1])!=(c,u): zam.append(f'{c}.{u} {w} <- {x[0][0]}.{x[0][1]}')
    a=x[0][2]; t=TTS.get(a.replace(S,'')) or {'text':w+'.','voice':'en_GB-alba'}
    return a,t
# глаголы, мн. число, неисчисляемые, страны, дни: «a make the bed» не ответ (25.12.2026)
BEZ_ARTIKLYA=set('act;apple juice;argentina;arrive;art;australia;badminton;bake;baseball;basketball;be a doctor;be an astronaut;be famous;be rich;beans;biscuits;black;blond hair;blue;boil;boots;brazil;bread;brush your teeth;build a tree house;catch a fish;chat online;cheeks;cheese;chile;china;chop;clear the table;climb;cloudy;cook;cook food;cook lunch;curly hair;cycling;dark hair;dive;do my homework;do the shopping;downstairs;dry the dishes;ears;eat ice cream;egypt;eighty two;eighty-two;english;explore the area;eyes;feed my pet;feed the dog;fix;fly;foggy;forty seven;forty-seven;friday;fry;geography;get bored;get dressed;get on;get presents;get up;glasses;gloves;go camping;go cycling;go hiking;go on a boat trip;go on a day trip;go on a guided tour;go sightseeing;go snorkelling;go straight;go to bed;go to school;go to the beach;grandparents;grapes;green;hair;ham;hang out with my friends;have a big family;have a shower;have an interesting job;have breakfast;have dinner;have good health;have lunch;headphones;help in the garden;history;hockey;i.t.;ice skating;ice-skating;india;iron my t shirt;iron my t-shirt;keep a scrapbook;learn a foreign language;learn to drive;learn to swim;lemonade;lightning;listen to music;live abroad;live on my own;load the washing machine;make the bed;maths;mexico;mix;monday;music;p.e.;paint a picture;paints;parents;peel;play in the park;put away my clothes;rainy;read;read a book;read a comic;red hair;rice;ride;roast;rolls;run;saturday;science;scissors;send an email;set the table;shoes;shorts;sing;skiing;slice;soup;spain;speakers;spiky hair;stairs;straight hair;sunday;sweep;swim;table tennis;take a photo;take out the rubbish;take riding lessons;take the dog for a walk;tears;teeth;tennis;tidy my room;tidy up;trainers;try the local food;tuesday;turkey;turn left;turn right;upstairs;vacuum the living room;vegetables;visit cousins;volleyball;wash the dishes;wash up;watch tv;water;water the plants;wavy hair;white;windsurfing;windy;yellow'.split(';'))
def acc(*W):
    o=[]
    for w in W:
        f=[w]
        if re.match('(a|an|the|to) ',w): f.append(w.split(' ',1)[1])
        elif w.lower() not in BEZ_ARTIKLYA: f.append(('a ' if w.startswith('USB') else 'an ' if AN.match(w) else 'a ')+w)
        for x in list(f):
            if '-' in x: f.append(x.replace('-',' '))
        DOP={'T-shirt':['tshirt','t shirt'],'P.E.':['PE','P.E','P. E.'],'I.T.':['IT','I.T','I. T.'],'Maths':['Math'],'yoghurt':['yogurt'],'café':['cafe'],'barbecue':['barbeque','bbq'],'blond hair':['blonde hair'],'hairdryer':['hair dryer'],'touch screen':['touchscreen'],'go snorkelling':['go snorkeling'],'sports centre':['sports center'],'mobile phone':['phone'],'bike':['bicycle'],'police officer':['policeman'],'wash up':['wash the dishes','do the dishes'],'brush your teeth':['brush my teeth','brush teeth'],'hang out with my friends':['hang out with friends'],'tidy my room':['tidy your room','tidy the room'],'do my homework':['do homework'],'visit cousins':['visit my cousins'],'theatre':['theater'],'watch TV':['watch television'],'iron my T-shirt':['iron my tshirt','iron my t shirt','iron a T-shirt'],'feed my pet':['feed the pet','feed a pet'],'put away my clothes':['put my clothes away'],'take out the rubbish':['take the rubbish out'],'stomachache':['stomach ache'],'a stomachache':['stomach ache','a stomach ache'],'toothache':['tooth ache'],'grandmother':['grandma'],'games console':['game console'],'forty-seven':['forty seven'],'take a photo':['take a picture'],'cash':[],'cook lunch':['make lunch'],'photo':[]}
        f+=DOP.get(w,[])
        for x in f:
            for y in (x,x[0].upper()+x[1:]):
                if y not in o: o.append(y)
    return o
nw=lambda w:{1:'одно слово',2:'два слова',3:'три слова',4:'четыре слова',5:'пять слов',6:'шесть слов'}[len(re.sub('^(a|an|the|to) ','',w).split())]
hint=lambda s:re.sub(r'__([^_]+)__',lambda m:m.group(0)+f' ({m.group(1)[0]}…)',s)
def bukvy(s):
    w=re.sub(r'[\[\]]','',s); t=re.sub(r'\[([^\]]+)\]',lambda m:f'__{m.group(1)}|{m.group(1).upper()}__',s); return w,t
def blok(c,u,h,k,L,posl):
    r=random.Random(f'{c}{u}{h}')
    if k in 'qv':
        q=[]
        for s in L:
            o=s.split('|'); assert len(set(o))==3,s; w=o[0]; r.shuffle(o)
            x=dict(q='',type='single',options=[{'text':y} for y in o],correct=[o.index(w)])
            if k=='q': x['audio'],x['audio_tts']=zvuk(c,u,w)
            else: x['image']=card(c,u,w)[2]; assert x['image'],(c,u,w)
            q.append(x)
        return 'quiz',{'title':T+('Послушай и выбери, как это пишется' if k=='q' else 'Посмотри на картинку и выбери, как это пишется'),'questions':q}
    if k=='e':
        it=[]
        for s in L:
            p,w=s.split('|'); assert not re.search(r'\b'+re.escape(w)+r'\b',p,re.I),s; it.append({'prompt':p.replace("'",'’'),'accept':acc(w)[:2] and [w,w[0].upper()+w[1:]]})
        return 'exact_input',{'title':T+'Найди в каждом предложении слово с ошибкой и напиши только это слово, но правильно','items':it}
    if k=='p':
        it=[]
        for w in L:
            tr,a,im=card(c,u,w); assert im and tr,(c,u,w); it.append({'image':im,'prompt':tr,'accept':acc(w)})
        return 'exact_input',{'title':T+'Посмотри на картинку и напиши слово'+(', как в тесте' if posl else ''),'items':it}
    if k=='P':
        it=[]
        for s in L:
            f,p,w=s.split('='); it.append({'image':S+f'site/media/sm3/u0/{f}.webp','prompt':p,'accept':acc(*w.split('|'))})
        return 'exact_input',{'title':T+'Посмотри на картинку и напиши слово','items':it}
    if k=='s':
        it=[]
        for w in L:
            a,t=zvuk(c,u,w,True); it.append({'prompt':nw(w),'accept':acc(w),'audio':a,'audio_tts':t})
        return 'exact_input',{'title':T+'Послушай и напиши','items':it}
    if k=='g':
        return 'gaps',{'mode':'type','title':T+'Впиши слово по смыслу, первая буква дана в скобках','text':'\n'.join(hint(s).replace("'",'’') for s in L)}
    if k in 'lk':
        ws=[bukvy(s) for s in L]; p={'mode':'type','title':T+('Послушай слово и впиши пропущенные буквы' if k=='l' else 'Посмотри на картинку и впиши пропущенные буквы')}
        if k=='l':
            z=[zvuk(c,u,w) for w,_ in ws]; p['text']='\n'.join(t for _,t in ws); p['line_audio']=[a for a,_ in z]; p['line_audio_tts']=[t for _,t in z]
        else: p['text']='\n'.join(f'{t} ({card(c,u,w)[0]})' for w,t in ws); p['line_image']=[card(c,u,w)[2] for w,_ in ws]; assert all(p['line_image'])
        return 'gaps',p
    if k=='o':
        it=[]
        for w in L:
            tr,a,im=card(c,u,w); x={'words':list(w),'sentence':w,'prompt':tr}; assert ' ' not in w
            if im: x['image']=im
            it.append(x)
        assert len({bool(x.get('image')) for x in it})==1
        return 'order',{'title':T+('Посмотри на картинку и собери слово из букв' if im else 'Собери слово из букв'),'items':it}
    if k in 'dn':
        ws=[re.search('__(.+?)__',s).group(1) for s in L]; assert len(set(ws))==len(ws)
        p={'mode':'drag','title':T+('Посмотри на картинку и перетащи слово в предложение' if k=='d' else 'Какой день пропущен? Перетащи слова на свои места'),'text':'\n'.join(s.replace("'",'’') for s in L)}
        if k=='d': p['line_image']=[card(c,u,w)[2] for w in ws]; assert all(p['line_image'])
        return 'gaps',p
    raise Exception(k)
KURS=collections.OrderedDict(); SL={}
for f in ('slova_gg.txt','slova_sm.txt'):
    cu=None
    for l in open(f,encoding='utf-8'):
        l=l.rstrip('\n')
        if not l or l[0]=='#': continue
        if l[0]=='@': c,u=l[1:].split('.'); cu=(c,int(u)); continue
        h,k,x=int(l[0]),l[1],l[2:].strip(); L=[y.strip() for y in x.split('; ')]; c,u=cu
        mx=max(a[2] for a in LID if a[:2]==cu)
        if k in '=+': KURS.setdefault(c,[]).append((u,h,k,x,None)); continue
        assert len(L)==5 or (cu,h)==(('sm3',5),5),(cu,h,len(L)); KURS.setdefault(c,[]).append((u,h,k)+blok(c,u,h,k,L,h==mx))
        for y in L: SL.setdefault(cu,collections.Counter())[re.sub(r'[\[\]]','',re.search('__(.+?)__',y).group(1) if '__' in y else y.split('|')[-1] if k=='e' else y.split('|')[0]).lower()]+=1
if __name__=='__main__':
    print('NET:',*err,sep='\n '); print('ZVUK IZ DRUGOGO URVKA:',len(zam),zam)
    media=set()
    for c,B in KURS.items():
        bk=f'classroom_backup_{c}_diktanty_20261224'; ids=sorted({LID[(c,u,h)][0] for u,h,*_ in B}); al=','.join(f"'{i}'" for i in ids)
        o=['do $q$ begin',f'create table {bk} as select * from classroom_blocks where lesson_id in ({al});',f'alter table {bk} enable row level security;']; nn=0
        for u,h,k,t,p in B:
            l=LID[(c,u,h)][0]
            if k=='+': continue
            if k=='=':
                z=TI[t]; z=re.sub('^Ещё одно задание. ','',z); assert "'" not in z
                o.append(f"update classroom_blocks set payload=jsonb_set(payload,'{{title}}',to_jsonb('{T+z}'::text)) where id='{t}' and lesson_id='{l}'; if not found then raise exception '{c}.{u}.{h}'; end if;"); continue
            j=json.dumps(p,ensure_ascii=False); assert '$b$' not in j; nn+=1; media|=set(re.findall(r'https://[^"]+\.(?:webp|mp3|webm|png|jpg)',j))
            o+=[f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{l}' and sort_order>=1;",f"insert into classroom_blocks(lesson_id,type,payload,sort_order) values ('{l}','{t}',$b${j}$b$::jsonb,1);",f"update classroom_blocks set sort_order=sort_order-999 where lesson_id='{l}' and sort_order>=1000;"]
        o.append('end $q$;'); open(f'{c}.sql','w').write('\n'.join(o)+'\n'); print(c,'novyh',nn,'pereimen',sum(1 for b in B if b[2]=='='),os.path.getsize(f'{c}.sql'))
    json.dump(sorted(media),open(D+'/media.json','w'))
    for cu,v in SL.items():
        ne=[w for w in C.get(cu,{}) if re.sub('^(a|an|the|to) ','',w).lower() not in {re.sub('^(a|an|the|to) ','',x) for x in v}]
        if len(ne)>4: print('ne popali',cu,ne)
