# -*- coding: utf-8 -*-
"""SM0 и Wow Dragon: вместо диктанта - «послушай слово и найди картинку» по словам прошлых домашек (24.12.2026).
Запуск: python3 mlad.py <папка с mlad.json, zanyato.json>"""
import json,re,sys,random,collections,os
D=sys.argv[1]; S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
R=json.load(open(D+'/mlad.json')); Z=json.load(open(D+'/zanyato.json'))
# запись слова распознаётся другим словом - в вопрос не ставим (в вариантах ответа можно)
PLOHO={'sm0':{'vet'},'wow-dragon-1':{'bag','jacket','pink','river','rug','tent','tree','dance','two','jump'},'wow-dragon-2':{'bus','camera','plane','train','doctor','compass','picnic','mercury','park','pencil','moon','sock','socks','south','venus','kiwi','neptune','shop'}}
NE=set('''look;listen;learn;take;put;uniform;be on time;listen to the teacher;cute;bad;yummy;yucky;find;help;race;competition;in;class;see;ride;hooray;celebrate;interested;happy birthday!;big;small;magic school;toy cat;toy dog;toy fish;toy butterfly;clothes;prize;pencils;head;hey;hello;welcome;love;magic tune;genes;the same;shy;stuff;tie;visit;travel;go sightseeing;capital;buy;excuse me;sorry;plan;blog;dream;the best;curious;magic tea;drink tea;roar;teddy;energy;air;gravity;red planet;planet;attach;put together;model;beautiful;do sport;ticket;coloured paper;lying;science project;in a row;stressed;origami;go shopping;go hiking;sock toy;london;fly.;sparkles;cut;test glass;family tree;rocket body;magic bow;bow;crowded;keep the balance;touch the walls;weak;check everything;start the engine;follow the route;roll a ball;fruit;space dust;magic minerals;give a present;shining spheres;strange signal;fix;dragon;b b;t t;p p;u u'''.split(';'))
NE2={'wow-dragon-2':{'square','clean','dirty','play','legs','arms','travel permit','ill','plastic board'}}
GR=[x.split(',') for x in '''cake,cupcake,candle|happy,smiling,excited,win|sad,crying,scared,tired,angry,lose,cold,hungry,seasick|house,window,door,roof,castle|pen,pencil,coloured pencils,markers|car,wheel|bag,backpack,suitcase|book,magic book,bookshelf,astronomy book|shoes,sneakers,boots|sock,socks|bedroom,bed,wardrobe|kitchen,fridge,table,shelf|living room,sofa,armchair,tv,rug|bathroom,bath,sink,toilet,clean|forest,tree,jungle,park|river,boat,bottle of water,bottle|nest,eagle|orange,mandarin,lemon,juice,lemonade|tea,teapot,cup|pills,doctor|germ,microscope|route,map|airport,plane|camera,take pictures|rope,knot|city,street,shop,cafe|compass,north,south,west,east,map|sun,sunny,solar system,stars,moon,dark,solar panel|rocket,engine,fins,fuel tank|asteroid,sand stones,mars|train,do yoga|tube,space food|cold,windy,snowy|paper,napkin|rubber band,rubber bands|hug,kiss,teddy bear,bear|t-rex,dinosaur,stegosaurus,triceratops|cheese,sandwich,bread,salad,tomato|circle,ball,wheel|painting,museum|broccoli,salad|triplet,bike,wheel|picnic,sandwich|sausage,sandwich|unicorn,horn|scissors,plastic knife|sleep,bed|box,suitcase|glasses,telescope|magic wand,stars|treasure,golden,silver|treasure,map|saturn,solar system|cotton,clouds,cotton candy|hot air balloon,plane|smartphone,camera|doctor,vet|teacher,book|swim,dolphin|canape,toothpick|toothpick,knot|bus,subway|jump,fly,hot,walk,run,tail|dance,run|play,ball|read,book,magic book|draw,pencil,pen,palette,coloured pencils|fly,float|do yoga,do somersaults,train|bill,paper,napkin,letter,postcard|circle,golden,silver|fly,plane|fly,butterfly|fly,bat|fly,bird|fly,pterosaur|fly,eagle|swim,fish,river|swim,boat|stickers,stars|bus,wheel|float,spacesuit'''.split('|')]
CV=set('red green blue orange pink yellow purple white'.split()); CH=set('one two three four five six seven eight nine ten'.split())
def kat(c,w):
    if w in CV and not (c=='wow-dragon-2'): return 'cv'
    return 'ch' if w in CH else '-'
def konf(a,b): return any(a in g and b in g for g in GR)
DZ=collections.OrderedDict()
for c,u,so,t,l,no,ty,b,p in R:
    k=(c,u,int(t.split()[-1])); d=DZ.setdefault(k,{'l':l,'w':collections.OrderedDict()})
    if ty=='flashcards':
        for w,tr,a,im,tt in p:
            w=(w or '').strip()
            if w and a and im and not re.match(r"^(I |It |We |That|This|Where)",w) and len(w)>1 and '. ' not in w: d['w'][w.lower()]=(w,S+a,S+im,tt)
SQL={};media=set();isp=set();otch=[]
for kurs in ('sm0','wow-dragon-1','wow-dragon-2'):
    K=[k for k in DZ if k[0]==kurs]; K.sort(key=lambda k:(k[1],k[2])); cnt=collections.Counter(); blk=[]
    for i,k in enumerate(K):
        rnd=random.Random(str(k)); svoi=set(DZ[k]['w']); zan={re.sub('^(a|an|the) ','',x) for x in (Z.get(DZ[k]['l']) or [])}
        pool={}; 
        for j in range(max(0,i-(8 if kurs=='sm0' else 7)),i):
            for w,v in DZ[K[j]]['w'].items(): pool[w]=(v,i-j)
        shir={}
        for j in range(0,i):
            for w,v in DZ[K[j]]['w'].items(): shir[w]=(v,i-j)
        god=lambda w:w not in NE and w not in NE2.get(kurs,()) and w not in PLOHO[kurs]
        cel=[w for w in pool if god(w) and w not in svoi and w not in zan]
        rnd.shuffle(cel); cel.sort(key=lambda w:(cnt[w],pool[w][1]))
        q=[];vz=[]
        for w in cel:
            if len(q)==5: break
            if any(konf(w,x) and kat(kurs,w)=='-' and sum(konf(w,y) for y in vz)>1 for x in vz): continue
            kt=kat(kurs,w)
            if sum(kat(kurs,x)==kt for x in vz)>=3 and kt!='-' and len([x for x in cel if kat(kurs,x)=='-'])>=2: continue
            def otvl(P,mx): return [x for x in P if x!=w and x not in NE and x not in NE2.get(kurs,()) and kat(kurs,x)==kt and not konf(w,x) and P[x][0][2]!=pool[w][0][2] and P[x][1]<=mx]
            o=otvl(shir,10)
            if len(o)<2: o=otvl(shir,99)
            rnd.shuffle(o); o.sort(key=lambda x:(x in [y for z in q for y in z['_o']])); 
            para=None
            for a in range(len(o)):
                for b in range(a+1,len(o)):
                    if not konf(o[a],o[b]) and shir[o[a]][0][2]!=shir[o[b]][0][2]: para=(o[a],o[b]); break
                if para: break
            if not para: continue
            v=pool[w][0]; op=[w,*para]; rnd.shuffle(op)
            x={'q':'Послушай слово и выбери картинку.','type':'single','audio':v[1],'options':[{'image':(pool[y] if y in pool else shir[y])[0][2]} for y in op],'correct':[op.index(w)],'_o':list(para)}
            if v[3]: x['audio_tts']=v[3]
            q.append(x); vz.append(w); isp.add((kurs,w,v[1]))
        if len(q)<3: otch.append((k,'малo',len(q))); continue
        for w in vz: cnt[w]+=1
        otch.append((k,vz,[x['_o'] for x in q]))
        for x in q: x.pop('_o')
        blk.append((DZ[k]['l'],{'title':'Вспоминаем слова: послушай и найди картинку','questions':q,'needs_review':False}))
    bk='classroom_backup_'+kurs.replace('-','_')+'_vspominaem_20261224'; al=','.join(f"'{l}'" for l,_ in blk)
    o=['do $q$ begin',f'create table {bk} as select * from classroom_blocks where lesson_id in ({al});',f'alter table {bk} enable row level security;']
    for l,p in blk:
        j=json.dumps(p,ensure_ascii=False); media|=set(re.findall(r'https://[^"]+',j))
        o+=[f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{l}' and sort_order>=1;",f"insert into classroom_blocks(lesson_id,type,payload,sort_order) values ('{l}','quiz',$b${j}$b$::jsonb,1);",f"update classroom_blocks set sort_order=sort_order-999 where lesson_id='{l}' and sort_order>=1000;"]
    o.append('end $q$;'); open(kurs+'.sql','w').write('\n'.join(o)+'\n'); print(kurs,len(K),len(blk),os.path.getsize(kurs+'.sql'))
json.dump(sorted(media),open(D+'/media_ml.json','w')); json.dump(sorted(isp),open(D+'/isp.json','w'))
for x in otch: print(x[0][0][-2:],x[0][1],x[0][2],x[1],x[2] if x[1]=='малo' else ' | '.join('+'.join(y) for y in x[2]))
