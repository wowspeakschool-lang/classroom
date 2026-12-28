"""Ряды: цель:кандидат,кандидат … → scratchpad/cs1.jpg…"""
import sys
from PIL import Image,ImageDraw,ImageFont
from sheets import L,M,D
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11); T=170; C=11
its=[]
for a in sys.argv[2:]:
    t,c=a.split(':'); row=[int(t)]+[int(x) for x in c.split(',')]; its+= [(row[0],1)]+[(x,0) for x in row[1:]]
R=9
for p in range(0,len(its),C*R):
    q=its[p:p+C*R]; S=Image.new('RGB',(C*T,-(-len(q)//C)*(T+14)),'white'); d=ImageDraw.Draw(S)
    for i,(n,k) in enumerate(q):
        x,y=i%C*T,i//C*(T+14); im=Image.open(M+L[n-1][0]).convert('RGBA').resize((T-4,T-4)); 
        if k: d.rectangle((x,y,x+T-3,y+T+12),fill=(255,225,225))
        S.paste(im,(x,y),im); d.text((x+2,y+T-3),f'{n} {L[n-1][1][0][1]}'[:27],fill='red' if k else 'black',font=F)
    S.save(D+f'{sys.argv[1]}{p//(C*R)+1}.jpg',quality=85); print(D+f'{sys.argv[1]}{p//(C*R)+1}.jpg')
