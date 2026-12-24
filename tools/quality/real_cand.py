"""Шаг 4: реалистичные картинки и мишки → готовые рисунки к тому же слову. Лист: слева текущая, дальше кандидаты. real_cand.json"""
import json,re,collections,hashlib,os,subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/'
M={o:'https://app.wowteach.ru/trainer/media/x2/'+f for o,f in json.load(open('x2_4.json'))}
orig={v:o for i in (1,2,3,4) for o,f in json.load(open(f'x2_{i}.json')) for v in ['https://app.wowteach.ru/trainer/media/x2/'+f]}
R=json.load(open(D+'all.json'))
for x in R: x[4]=M.get(x[4],x[4])
H=json.load(open('hw3d.json')); idx=set(list(range(1,10))+list(range(12,31))+list(range(34,101))+[117,118,120,121,126,127])
U={M.get(H[i-1][0],H[i-1][0]) for i in idx}
B={'cold','cough','headache','toothache','earache'}
W=[x for x in R if x[4] in U or (x[2] in B and x[1].endswith('Болезни и симптомы'))]; BU={x[4] for x in W}
nt=lambda t:re.sub(r'^(a|an|the|to|go|be|get|have|do) ','',re.sub(r'\(.*?\)','',t.lower())).replace('-',' ').strip()
rt=lambda t:{w[:5] for w in re.findall('[а-яё]{3,}',t.lower())}
P=[x for x in R if x[4] not in BU and not re.search('Super Minds|Wow Dragon',x[1]) and not re.search('/(spotlight9|spotlight9g|spotlight10g|spotlight11g|word-images)/',x[4]+orig.get(x[4],''))and '/hw/' not in x[4]+orig.get(x[4],'')]
G=collections.OrderedDict()
for x in W: G.setdefault((nt(x[2]),x[4]),[]).append(x)
out=[]
for (t,u),ws in G.items():
    r=set().union(*[rt(w[3]) for w in ws]); c=collections.OrderedDict()
    for y in P:
        if nt(y[2])==t and rt(y[3])&r: c.setdefault(y[4],y)
    if len(c)<2:
        k=set(t.replace('my ','').replace('own ','').split())-{'on','a','the','for','with','live','off'}
        for y in P:
            z=set(nt(y[2]).split())
            if (z<=k or k<=z) and z&k and (rt(y[3])&r): c.setdefault(y[4],y)
    out.append([ws,list(c.values())[:6]])
json.dump(out,open('real_cand.json','w'),ensure_ascii=False)
if __name__=="__main__":
    def g(u):
        p=D+'st/'+hashlib.md5(u.encode()).hexdigest()
        if not os.path.exists(p) or os.path.getsize(p)<500: subprocess.run(['curl','-s','-m','25','-o',p,u])
        return p
    with ThreadPoolExecutor(20) as ex: list(ex.map(g,{w[4] for ws,c in out for w in ws[:1]+c}))
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13); T=125; per=48
    for pg in range(-(-len(out)//per)):
        S=Image.new('RGB',(2*7*T+20,24*(T+30)//1),'white'); d=ImageDraw.Draw(S)
        for i,(ws,c) in enumerate(out[pg*per:pg*per+per]):
            X0=(i//24)*(7*T+20); Y=i%24*(T+30)
            d.text((X0+2,Y),f'{pg*per+i+1}. {ws[0][2]} — {ws[0][3][:40]} [{len(ws)}]',fill='black',font=F)
            for j,y in enumerate([ws[0]]+c):
                im=Image.open(g(y[4])).convert('RGBA'); im.thumbnail((T-10,T-10)); S.paste(im,(X0+j*T+5,Y+16),im)
                if j: d.text((X0+j*T+2,Y+T+6),f'{j} {y[2]}'[:17],fill=(90,90,90),font=F)
                else: d.rectangle((X0+1,Y+15,X0+T-3,Y+T+8),outline=(220,60,60))
        S.save(D+f'rc{pg+1}.jpg',quality=84)
    print(len(out),sum(len(w) for w,_ in out),sum(1 for w,c in out if c))

