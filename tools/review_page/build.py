"""Страница «Просмотр тренажёра» для Анны: слова на слух, маленькие колоды, примеры, режимы.
python3 build.py <папка scratchpad/tts> <tool-result со словами> → out/index.html, out/audio.json"""
import json,sys,re,os,base64,io,subprocess
from PIL import Image
T,RES=sys.argv[1:3]
sys.path.insert(0,'/home/user/classroom/tools')
res=open(RES).read(); TR=json.loads(res)
tr=TR['tr']; b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
A=[x for i in range(1,5) for x in json.load(open(f'{T}/retry2_{i}.json'))]
A={x[0]:x for x in A if x[4]<.7 and x[0] not in('Year','P-E','lead--metal')}
names={'on-air':'on air','It-s-three-thirty':"It's three thirty",'fair-hair':'fair hair','That-s-6-00':"That's £6.00",'fall-off':'fall off','get-by':'get by','It-s-two-fifty':"It's two fifty"}
extra={"That's £6.00":'шесть фунтов',"It's two fifty":'два пятьдесят','PSHE':'школьный предмет: личность, общество, здоровье'}
def item(k): n=names.get(k,k); return {'id':'w_'+k,'k':k,'t':n,'r':' / '.join(tr.get(n,[extra.get(n,'')]))}
S=sorted(A.values(),key=lambda x:(x[4],x[0])); hard=[item(x[0]) for x in S if x[4]<.6]; more=[item(x[0]) for x in S if x[4]>=.6]
pairs=[('live','жить'),('live--air','в прямом эфире'),('lead','вести, руководить'),('lead--metal','свинец'),('content','содержание'),('content--happy','довольный'),
('present','подарок'),('present--verb','дарить, представлять'),('record','запись, рекорд'),('record--verb','записывать'),('graduate','окончить вуз'),('graduate--noun','выпускник'),
('permit','разрешение'),('permit--verb','разрешать'),('project','проект'),('project--verb','проецировать'),('suspect','подозреваемый'),('suspect--verb','подозревать'),('transport','транспорт'),('transport--verb','перевозить')]
pairs=[{'id':'p_'+k,'k':k,'t':k.split('--')[0],'r':r} for k,r in pairs if os.path.exists(f'{T}/final/{k}.mp3')]
EX={'caring':'My mum is very caring. She looks after everybody.','clever':'My brother is clever. He can do difficult maths.','cool':'My cousin is cool. He has got a skateboard.','friendly':'Our new neighbour is friendly. She always says hello.','funny':'Grandpa is funny. He makes us laugh.','kind':'Kate is kind. She helps her friends.','naughty':'The naughty puppy is eating my shoe!','noisy':'My little brothers are very noisy.','sweet':'My baby sister is so sweet.'}
ex=[]; os.makedirs(f'{T}/ex',exist_ok=True)
for _,t,r,u in TR['demo']:
    p=f'{T}/ex/{t}.webp'
    if not os.path.exists(p): subprocess.run(['curl','-s','-m','20','-o',p,u],check=True)
    im=Image.open(p).convert('RGBA').resize((260,260),Image.LANCZOS); o=io.BytesIO(); im.save(o,'webp',quality=84)
    ex.append({'id':'e_'+t,'k':'ex_'+t,'t':t,'r':r,'s':EX[t],'im':'data:image/webp;base64,'+base64.b64encode(o.getvalue()).decode()})
D=json.load(open('decks.json')); names={x['id']:x for x in D['small']}
N={}
for x in D['small']:
    N[x['id']]=(x['title'],x['n'])
    for i,t,n in x['sib']: N[i]=(t,n)
M=[([1360],1362),([216],215),([237],236),([202],201),([289],288),([317],316),([2425],2411),([2431],2415),([2440],2438),([2448],2439),([2454],2450),([2446],2423),
([420],561),([421],404),([429],399),([423],410),([412],413),([424],432),([425],414),([416],426),([434],417),([565],418),([427],419),([435],419),([390],391),([567],566),([339],340),([353],352),([377],374)]
assert sorted(a for s,_ in M for a in s)+[352]==sorted([a for s,_ in M for a in s])+[352] and {a for s,_ in M for a in s}|{352}==set(names),set(names)-{a for s,_ in M for a in s}
dk=[]
for (a,),b in M:
    x=names[a]; dk.append({'id':f'd_{a}','path':x['path'].split(' / ',1)[1],'t':x['title'],'w':x['words'],'n':x['n'],'to':N[b][0],'tn':N[b][1]})
modes=re.findall(r"mode: '(\w+)', emoji: '[^']+', name: '([^']+)', desc: '([^']+)'",open('/home/user/wowspeak-platform/src/features/trainer/model.ts').read())
data={'hard':hard,'more':more,'pairs':pairs,'ex':ex,'decks':dk,'modes':[{'id':'m_'+a,'t':b,'r':c} for a,b,c in modes]}
au={x['k']:b64(f"{T}/final/{x['k']}.mp3") for g in('hard','more','pairs') for x in data[g]}
for x in ex: au[x['k']]=b64(f"{T}/ex/{x['t']}.mp3")
os.makedirs('out',exist_ok=True); open('out/audio.json','w').write('[\n'+',\n'.join(json.dumps([k,v]) for k,v in au.items())+'\n]')
open('out/index.html','w').write(open('page.html').read().replace('/*DATA*/',json.dumps(data,ensure_ascii=False).replace('<','\\u003c')))
print({k:len(v) for k,v in data.items()},os.path.getsize('out/index.html')//1024,'КБ',os.path.getsize('out/audio.json')//1024,'КБ',[x['t'] for x in hard+more if not x['r']])
