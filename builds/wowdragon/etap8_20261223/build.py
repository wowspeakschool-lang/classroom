"""Правки этапа 8 генеральной вычитки (Wow Dragon 2). Вход: выгрузка wd2.json и have.json (готовые записи синтеза: текст -> голос -> файл).
python3 build.py <папка с выгрузкой> <время выгрузки UTC>
zalit_1.sql - всё, чему хватает готовых записей и картинок; zalit_2.sql - задания с новыми записями из wowdragon/etap8/."""
import json,sys,copy,re
D,T0=sys.argv[1],sys.argv[2]; R=json.load(open(D+'/wd2.json')); H=json.load(open(D+'/have.json'))
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'
I=S+'site/media/wow-dragon-2/'; L=lambda x:I+'legacy/'+x+'.webp'; NW=lambda x:I+'new/'+x+'.webp'
N=lambda k:S+f'site/media/shared/listen/n{k}.webp'; WD=S+'wowdragon/'
A={}
for r in R: A.setdefault(int(r[2].split()[1]),[]).append({'id':r[7],'type':r[6],'p':copy.deepcopy(r[8]),'les':r[4],'was':r[5],'old':r[8]})
P=lambda h,n:next(z for z in A[h] if z['was']==n)['p']
Q=lambda h,n,k=0:P(h,n)['questions'][k]
synth={}; NEW=set()
def au(t):
    k=re.sub(r'[!.?]+$','',t.strip().lower())
    if k in H: v='en_US-amy' if 'en_US-amy' in H[k] else sorted(H[k])[0]; return S+H[k][v][0],{'text':t,'voice':v}
    s=re.sub(r'[^a-z]+','_',k).strip('_')[:60]; synth[s]=t; return WD+f'etap8/{s}.mp3',{'text':t,'voice':'en_US-amy'}
def snd(o,t,key='audio'): o[key],o[key+'_tts']=au(t)
def samp(h,n,t): snd(P(h,n),t,'sample')
def html(h,n,t): P(h,n)['html']=f'<p>{t}</p>'
def tit(h,n,t): P(h,n)['title']=t
def sw(o,a,b):
    assert a in o['image'],(o['image'],a); o['image']=b
def tr(h,n,w,t):
    c=[c for c in P(h,n)['cards'] if c['text']==w]; assert len(c)==1,(h,w); c[0]['translation']=t; return c[0]
def nosample(h,n):
    for k in('sample','sample_tts'): P(h,n).pop(k,None)
def speak(h,n,title='Назови все слова, которые ты разложил 🎤'):
    p=P(h,n); assert not p.get('speak'),(h,n); p['speak']={'title':title,'html':'<p>Нажми на микрофон и назови слова по-английски.</p>','needs_review':True}

# --- «выбери всё» там, где верных картинок несколько
n=0
for h,l in A.items():
    for z in l:
        if z['type']=='quiz':
            for q in z['p']['questions']:
                if q['type']=='multiple' and q['q']=='Послушай и выбери то, что услышал.': q['q']='Послушай и выбери всё, что услышал.'; n+=1
print('«выбери всё»:',n)
# --- ДЗ 1-20
for i,t in zip(P(1,9)['items'],('I can swim.','I can fly.','I can jump.','I can run.')): snd(i,t)
snd(P(1,9),'I can swim. I can fly. I can jump. I can run.')
for i,t in zip(P(2,10)['items'],('Boots.','T-shirt.','Sneakers.','Skirt.')): snd(i,t)
Q(3,5,2)['q']='Летучая мышь большая или маленькая?'
samp(3,10,"I like dogs. I don't like spiders.")
tit(5,4,'Соедини пары: бабушка, дедушка, сестра, брат. Послушай, кто это.')
for i,t in zip(P(5,9)['items'],('Granny.','Mother.','Sister.','Brother.')): snd(i,t)
Q(7,6,0)['q']='Кто здесь не старенький?'; Q(7,6,1)['q']='Кто здесь не ребёнок?'
samp(7,9,'This is my mother. I love you, mother!'); samp(8,10,'This is my mother. I love you, mother!')
c=[c for c in P(10,2)['cards'] if c['text']=='hey'][0]; sw(c,'14d391ba4b04',L('65f8a4ed66b0'))
for h in(10,18):
    for k in(0,1): Q(h,8,k)['q']='Послушай звук и назови картинки. Два слова начинаются на этот звук, а одно нет. Какая картинка лишняя?'
p=P(14,11); p['audio']=p['sample']; nosample(14,11); html(14,11,'Послушай песенку. Нажми на микрофон и спой бабушке пару строчек, чтобы она улыбнулась.')
samp(15,9,'He is looking at the dog.'); samp(15,10,'Give her the lemon.')
Q(16,5,2)['q']='Микроба видно только в микроскоп. Он большой или маленький? Послушай слова и выбери.'
P(16,10)['items'].pop(0); snd(P(16,10),'A microscope is big. A cute germ. A bad germ.')
sw(P(16,11),'89c9b6a84165',L('7c475e1a940f')); html(16,11,'Нажми на микрофон и расскажи про микроба: он милый или плохой?')
c=tr(17,2,'orange','апельсин'); sw(c,'blob_orange',L('57e6948133e1'))
P(18,2)['cards']=[c for c in P(18,2)['cards'] if c['text']!='give']; assert len(P(18,2)['cards'])==3
sw(P(18,7)['groups'][2]['items'][0],'83ece026d127',L('f3474161ccd0'))
samp(18,13,'Granny, give me the lemon!')
snd(Q(20,3,2),'Magic tea.'); samp(20,9,'His arms hurt. Give him the tea.')
# --- ДЗ 21-40
samp(21,10,"You should drink tea! You shouldn't run!")
nosample(22,9); samp(22,10,"I can jump. I can't fly.")
for k in(0,1): Q(23,8,k)['q']='Нажми и послушай. Какое слово начинается на другой звук?'
samp(23,9,'The bat can fly.')
html(24,10,'Нажми на микрофон и назови динозавра.'); html(27,9,'Нажми на микрофон и назови динозавра.'); sw(P(27,9),'d5a1527a9ded',L('52f539ffbfde'))
q=Q(26,3,3); snd(q,'Magic bow.'); mb=[c for c in P(26,2)['cards'] if 'bow' in c['text']][0]['image']; sw(q['options'][3],'0a27049ccaf1',mb); q['options'][3]['text']='magic bow'
tit(26,11,'Что умеет мишка? 🎤'); samp(26,11,'The T-Rex can roar.'); samp(28,9,'The T-Rex can roar.')
o=Q(28,2,1)['options'][0]; sw(o,'c677610403e9',L('2923b059bd88')); o['text']='kiss'
sw(P(28,10),'9ec75d9495d9',L('85827f19b570')); html(28,10,'Нажми на микрофон и дай совет мальчику.'); samp(28,10,'You should sleep.')
sw(Q(30,8,2),'a71020dc5aff',L('88019dd35da0'))
nosample(30,11); sw(P(30,11),'69ab34c1d304',NW('microphone'))
c=[c for c in P(31,2)['cards'] if c['text']=='police office'][0]; c['text']='police station'; snd(c,'police station.')
snd(P(31,4)['questions'][0],'A park, a museum and a police station.'); snd(Q(80,9,3),'There is a police station.')
samp(32,10,'The plane is fast. The bike is slow.')
sw(Q(33,3,0)['options'][1],'e345a96e8d34',L('d4cf5e8ec169'))
for h,n in((33,8),(36,7),(44,6),(61,6),(62,6),(66,8)): speak(h,n)
speak(41,7,'Назови, что ты положил в группу «в чемодан» 🎤')
tit(33,9,'Назови животное оригами')
samp(36,8,'I want to visit the square.')
tit(37,9,'Какой билет ты купишь? 🎤'); html(37,9,'Нажми на микрофон и расскажи, на чём хочешь путешествовать.'); P(37,9)['image']=L('aeccdef06700')
tr(38,2,'hook','карабин (крючок для похода)'); samp(38,10,"I need a back pack. Don't forget the hook!")
P(39,2)['title']=P(39,2)['title'].replace('повтори слово','повтори фразу')
for h,t in((39,'Нажми на наушники, послушай и соедини с вещью, про которую говорят.'),(42,'Послушай и соедини героя с его вещью.'),(61,'Послушай и соедини ракету с частью, которой не хватает.'),(70,'Послушай команду и соедини с картинкой.')):
    tit(h,4,t)
    for i,c in enumerate(P(h,4)['pairs']): c['right_image']=N(i+1)
samp(39,9,'This is a book. That is a ball.')
Q(40,7)['q']='Посмотри на ряд. Что следующее?'; samp(40,10,"This is a ball. It's for playing.")
# --- ДЗ 41-60
CAM=L('7764a4641be5'); ROPE=L('18285740119f')
sw(Q(41,3,0)['options'][2],'03281ffc2cad',CAM); sw(Q(41,3,2)['options'][0],'5866c7047d69',L('1f239ff2c404')); sw(Q(43,3,2)['options'][1],'03281ffc2cad',CAM)
samp(42,12,"This is a ball. It's for playing."); samp(42,13,"I have a big suitcase. I have a wallet. It's for shopping.")
samp(44,7,"This is a ball. It's for playing."); samp(44,10,'I want to travel by boat.'); samp(44,11,"I want to travel. It's my dream!")
for h,k in((47,0),(52,2)):
    o=Q(h,3,k)['options']; sw(o[1],'1ba82d9dfddf',CAM); sw(o[2],'4773523f5a2d',ROPE)
sw(Q(47,3,1)['options'][2],'49f9d0cf056e',L('1ba82d9dfddf'))
tit(48,9,'Послушай, куда идёт Дракоша, и расставь картинки по порядку.')
tr(49,2,'fruit','фрукты'); snd(P(49,4)['items'][0],'Take the fruit.')
snd(P(49,4),"Take the fruit. Take a tooth pick. It's my canape!")
tit(50,11,'Что ты видишь в музее?')
def imgs(h,n,u): p=P(h,n); p.pop('image',None); p['html']+='<p>'+' '.join(f'<img src="{x}" alt="" width="200" style="height:auto">' for x in u)+'</p>'
imgs(52,10,[L('88019dd35da0'),L('aec5b8a69d53'),L('1a428c6d7567')])
samp(53,10,"I want to travel by plane. I need a yellow ticket. Let's go west!")
nosample(55,11)
FI='крылья ракеты (стабилизаторы)'
for h in(56,59,60,78): tr(h,2,'fins',FI)
for h in(57,64,68,76): tr(h,2,'float','парить в невесомости')
tr(57,2,'cold','холодно')
c=[c for c in P(59,2)['cards'] if c['text']=='fly'][0]; sw(c,'e8f51ea575bd',L('3a6ac31b644e'))
samp(59,13,"It's a plane."); nosample(60,10)
# --- ДЗ 61-80
samp(61,7,"It's a fuel tank."); samp(78,9,"It's a fuel tank.")
for h in(62,67): tr(h,2,'seasick','укачало')
tit(62,4,'Послушай и соедини с картинкой.')
for i,c in enumerate(P(62,4)['pairs']): c['left_image']=N(i+1); c['left_audio']=c.pop('right_audio'); c['left_audio_tts']=c.pop('right_audio_tts')
imgs(62,10,[NW('dragon_seasick'),NW('princess_weak')]); samp(62,10,'Unicorn is afraid of heights!')
g=P(63,6)['groups'][1]['items']; sw(g[1],'0d578fe217bc',L('87e26d421cfd')); sw(g[2],'f7f55e7d5a6d',L('0a27049ccaf1'))
p=P(63,7); assert 'sport' in p['items'][2]['audio_tts']['text']; p['items'].pop(2); snd(p,'I want to do yoga, run and jump with a parachute.')
for h,n in((64,5),(67,4)): assert Q(h,n)['q'].startswith('и выбери'); Q(h,n)['q']='Послушай звук и выбери картинки, в которых он есть.'
samp(64,9,'I can run.')
tr(66,2,'roll a ball','скатать шарик'); tr(66,2,'in a row','в ряд')
tit(66,4,'Как мы лепили модель. Послушай и расставь по порядку.'); snd(P(66,4),"Take plasticine. Roll a ball. Put the planets in a row. It's a model!"); samp(66,9,"It's Mars.")
samp(67,12,"It's a T-shirt. It's green.")
for k in(0,1): Q(68,7,k)['q']='Вспомни, что умеют друзья. Послушай и выбери, о ком это.'
l=A[68]; x=next(z for z in l if z['was']==7); l.remove(x); l.insert([z['was'] for z in l].index(4)+1,x)
o=Q(69,3,0)['options']; sw(o[1],'0d578fe217bc',L('9dca2c63742a')); sw(o[2],'b91499ddf418',L('111561cd0a74'))
for h,n in((70,9),(76,7)): tit(h,n,P(78,7)['title']); P(h,n)['audio']=P(78,7)['audio']; P(h,n)['audio_tts']=copy.deepcopy(P(78,7)['audio_tts'])
nosample(71,10); html(71,10,'Послушай песню и спой вместе с Дракошей. Нажми на микрофон и спой любимый отрывок.')
SUN=L('681ff7772ab5')
c=[c for c in P(72,2)['cards'] if c['text']=='sun'][0]; sw(c,'d9cbdd7a3544',SUN); sw(Q(72,3,1)['options'][0],'d9cbdd7a3544',SUN); sw(Q(72,8,1),'d9cbdd7a3544',SUN)
assert 'de0e7f5e6b11' in P(72,6)['pairs'][1]['right_image']; P(72,6)['pairs'][1]['right_image']=L('e8f51ea575bd')
samp(72,9,'Shoes.')
sw(P(75,5)['groups'][0]['items'][0],'48702b6e92c1',L('36d61539029c')); sw(Q(75,10,1)['options'][1],'7ce52c1b52cc',L('a85adbf06ebb'))
P(75,13)['html']=P(75,13)['html'].replace('ботинки, футболку, носки','ботинки, рубашку, носки')
snd(Q(77,8,0),'A canape, a juice and a cupcake.')
sw(P(79,5)['groups'][1]['items'][2],'03d2b3f9c0d7',L('b91499ddf418')); samp(79,9,'A planet.')
# туфли вместо одного кеда (кеды в ДЗ 2 - sneakers)
for h,n in((72,2),(72,3),(72,4),(72,5),(72,8),(75,2),(75,3),(75,4),(75,5),(76,8),(77,3),(79,4),(80,11)):
    z=next(z for z in A[h] if z['was']==n); j=json.dumps(z['p'],ensure_ascii=False); assert '7ae8968fdc6f' in j,(h,n); z['p']=json.loads(j.replace('7ae8968fdc6f','aed3dbaa7377'))
exec(open(__file__.replace('build.py','proverka.py')).read())
