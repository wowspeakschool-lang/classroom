"""python3 see28.py папка:№,№ … → scratchpad/z.jpg крупно"""
import sys,glob
from PIL import Image,ImageDraw,ImageFont
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/'
L=[(a.split(':')[0],int(n)) for a in sys.argv[1:] for n in a.split(':')[1].split(',')]; C=6; T=300; F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
S=Image.new('RGB',(C*T,-(-len(L)//C)*(T+16)),(150,195,230)); d=ImageDraw.Draw(S)
for i,(p,n) in enumerate(L):
    f=glob.glob(f'{p}/out/{p}_{n:03d}_*')[0]; im=Image.open(f).resize((T-4,T-4)); x,y=i%C*T,i//C*(T+16); S.paste(im,(x,y),im); d.text((x+2,y+T-3),f.split('/')[-1][:-5],fill='black',font=F)
S.save(D+'z.jpg',quality=88)
