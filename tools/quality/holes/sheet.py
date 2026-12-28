"""Листы кандидатов: python3 sheet.py с по → scratchpad/h<N>.jpg, 14×11, прозрачные места розовые (второй по размеру — оранжевый)."""
import json,sys,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import label
from find import pockets,M
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/'; T=138; n=14; per=n*11; TH=.0025
C=[r for r in json.load(open('cand.json')) if r[4]>=TH]
def tile(r):
    a=np.array(Image.open(M+r[0]).convert('RGBA')).astype(float); k,_=pockets(a[...,3]); al=a[...,3:]/255; o=a[...,:3]*al+np.array([165,205,235])*(1-al); l,m=label(k); s=np.bincount(l.ravel()); s[0]=0; big=s.argmax()
    o[k]=[255,140,0]; o[l==big]=[255,0,200]; return Image.fromarray(o.astype('uint8')).resize((T-4,T-4),Image.LANCZOS)
def page(p):
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',11); L=C[p*per:p*per+per]; S=Image.new('RGB',(n*T,-(-len(L)//n)*(T+13)),'white'); d=ImageDraw.Draw(S)
    for i,r in enumerate(L):
        x,y=i%n*T,i//n*(T+13); S.paste(tile(r),(x,y)); d.text((x+1,y+T-4),f'{p*per+i+1} {r[2]}'[:21],fill='black',font=F)
    S.save(D+f'h{p+1}.jpg',quality=86)
if __name__=='__main__':
    print(len(C),'листов',-(-len(C)//per))
    with ProcessPoolExecutor(4) as ex: list(ex.map(page,range(-(-len(C)//per))))
