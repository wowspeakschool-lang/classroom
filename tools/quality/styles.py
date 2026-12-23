"""Листы колод для сравнения стиля: python3 styles.py имя.jpg "конец пути колоды" …"""
import json,sys,os,subprocess,hashlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/'; os.makedirs(D+'st',exist_ok=True)
R=json.load(open(D+'all.json')); F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',17)
def g(u):
    p=D+'st/'+hashlib.md5(u.encode()).hexdigest()
    if not os.path.exists(p): subprocess.run(['curl','-s','-m','25','-o',p,u])
    return p
rows=[]
for e in sys.argv[2:]:
    L=[x for x in R if x[1].endswith(e)]; rows.append((e,L))
with ThreadPoolExecutor(16) as ex: list(ex.map(g,[x[4] for _,L in rows for x in L]))
n=8; T=200; H=sum(34+-(-len(L)//n)*(T+26) for _,L in rows); S=Image.new('RGB',(n*T,H),'white'); d=ImageDraw.Draw(S); y=0
for e,L in rows:
    d.rectangle((0,y,n*T,y+30),fill=(225,232,245)); d.text((8,y+5),e,fill='black',font=F); y+=34
    for i,x in enumerate(L):
        im=Image.open(g(x[4])).convert('RGBA'); im.thumbnail((T-14,T-14)); X=i%n*T; Y=y+i//n*(T+26); S.paste(im,(X+7,Y),im)
        tag='*' if '/hw/' in x[4] else ''
        d.text((X+6,Y+T-10),x[2][:20]+tag,fill='black',font=F)
    y+=-(-len(L)//n)*(T+26)
S.save(sys.argv[1],quality=88); print(S.size)
