"""Замеченные при полном просмотре: fl_a1… (дефекты/непонятные, крупно) и fl_w1… (не тот смысл + кандидаты из готовых)."""
import json,re,collections
from PIL import Image,ImageDraw,ImageFont
from sheets import L,M,D
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12)
N=[r for k in range(1,7) for r in json.load(open(f'r_{k}.json'))]
def tile(S,d,n,x,y,T,cap,col='black'):
    im=Image.open(M+L[n-1][0]).convert('RGBA').resize((T-4,T-4)); S.paste(im,(x,y),im); d.rectangle((x,y,x+T-3,y+T+13),outline=(210,210,210)); d.text((x+2,y+T-3),cap[:T//7],fill=col,font=F)
A=[r for r in N if r[2] in('defect','unclear','taste','answer')]
C,T,R=8,235,6
for p in range(0,len(A),C*R):
    q=A[p:p+C*R]; S=Image.new('RGB',(C*T,-(-len(q)//C)*(T+16)),'white'); d=ImageDraw.Draw(S)
    for i,r in enumerate(q): tile(S,d,r[0],i%C*T,i//C*(T+16),T,f'{r[0]} {r[1]}',{'defect':'red','unclear':'blue'}.get(r[2],'green'))
    S.save(D+f'fl_a{p//(C*R)+1}.jpg',quality=85)
print(len(A))
st=lambda s:{t[:5] for t in re.findall('[а-яё]+',re.sub(r'\bзд\b','',s.lower())) if len(t)>3}
ru=collections.defaultdict(set); en=collections.defaultdict(set)
for n,(f,ws) in enumerate(L,1):
    for w in ws:
        en[w[1].lower()].add(n)
        for t in re.split('[,;/()]',w[2].lower()):
            if t.strip(): ru[t.strip()].add(n)
W=[r for r in N if r[2]=='wrong' or r[0] in(10,11,9504,9505,10384,10385)]
C,T,R=9,200,9; k=0
for p in range(0,len(W),R):
    q=W[p:p+R]; S=Image.new('RGB',(C*T,len(q)*(T+16)),'white'); d=ImageDraw.Draw(S)
    for i,r in enumerate(q):
        tile(S,d,r[0],0,i*(T+16),T,f'{r[0]} {r[1]}','red'); c=[]
        for w in L[r[0]-1][1]:
            c+=sorted(en[w[1].lower()])
        for w in L[r[0]-1][1]:
            for t in re.split('[,;/()]',w[2].lower()):
                c+=sorted(ru.get(t.strip(),[]))
        c=[x for x in dict.fromkeys(c) if x!=r[0]][:C-1]
        for j,x in enumerate(c,1): tile(S,d,x,j*T,i*(T+16),T,f'{x} {L[x-1][1][0][1]}: {L[x-1][1][0][2]}')
    k+=1; S.save(D+f'fl_w{k}.jpg',quality=80)
print(len(W),k)
