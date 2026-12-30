# Картинки «расшифруй слово»: слово значками и ключ к нему. python3 shifr.py
import os; from PIL import Image,ImageDraw,ImageFont; from dz import CIPH
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..')+'/media/reading10/'
import subprocess
F=next((f for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'] if os.path.exists(f)),None); fn=ImageFont.truetype(F,52)
g=lambda c,s:Image.open(f'{R}cipher/{c}.webp').convert('RGBA').resize((s,s),Image.LANCZOS)
def tile(im,x,y,w,h): ImageDraw.Draw(im).rounded_rectangle((x,y,x+w,y+h),24,fill=(255,253,246,255),outline=(217,201,168,255),width=4)
for n,ws in CIPH.items():
    for k,w in enumerate(ws):
        im=Image.new('RGBA',(200*len(w)+20,220),(0,0,0,0))
        for j,c in enumerate(w): tile(im,10+200*j,10,180,200); q=g(c,150); im.paste(q,(25+200*j,35),q)
        im.save(f'{R}shifr/w_{n}_{k+1}.webp',quality=90)
    L=sorted(set(''.join(ws))); C=4; Y=-(-len(L)//C); im=Image.new('RGBA',(C*200+20,Y*230+10),(0,0,0,0)); d=ImageDraw.Draw(im)
    for j,c in enumerate(L):
        x,y=10+200*(j%C),10+230*(j//C); tile(im,x,y,180,210); q=g(c,120); im.paste(q,(x+30,y+12),q); d.text((x+90,y+168),c,font=fn,fill=(43,30,18,255),anchor='mm')
    im.save(f'{R}shifr/key_{n}.webp',quality=90); print(n,L)
