"""Было → стало на цветном фоне: python3 ba.py выход.jpg №…"""
import sys
from PIL import Image,ImageDraw,ImageFont
from fill import C,O,nm,M
N=[int(x) for x in sys.argv[2:]]; T=300; c=3; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',20); BG=[(95,165,120),(240,150,90),(120,110,200)]
S=Image.new('RGB',(c*(2*T+24),-(-len(N)//c)*(T+36)+34),'white'); d=ImageDraw.Draw(S)
for i in range(c): X=i*(2*T+24); d.text((X+110,6),'БЫЛО',fill=(190,0,0),font=F); d.text((X+T+105,6),'СТАЛО',fill=(0,120,40),font=F)
for i,n in enumerate(N):
    X,Y=i%c*(2*T+24),i//c*(T+36)+34; g=BG[(i%c+i//c)%3]
    for j,p in enumerate((M+C[n-1][0],O+nm(C[n-1][0]))):
        d.rectangle((X+j*T,Y,X+j*T+T-4,Y+T-1),fill=g); im=Image.open(p).convert('RGBA').resize((T-24,T-24),Image.LANCZOS); S.paste(im,(X+j*T+10,Y+12),im)
    d.text((X+6,Y+T+4),C[n-1][2],fill='black',font=F)
S.save(sys.argv[1],quality=90)
