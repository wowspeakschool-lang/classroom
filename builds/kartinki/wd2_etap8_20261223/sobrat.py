"""Картинки к этапу 8 (Wow Dragon 2): билеты 1/2/3, кадры комикса ДЗ 42 без цифр, маленькие планеты ДЗ 55. Превью - prevyu.png.
python3 sobrat.py <папка с исходниками> <папка результата>"""
import sys
from PIL import Image,ImageDraw,ImageFont
A,B=sys.argv[1:]; K=4
def ticket():
    W,H=520*K,250*K; m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m); p=14*K
    d.rounded_rectangle((p,p,W-p,H-p),36*K,fill=255)
    for x in(p,W-p): d.ellipse((x-30*K,H/2-30*K,x+30*K,H/2+30*K),fill=0)
    from PIL import ImageFilter
    inn=m.filter(ImageFilter.MinFilter(3)); 
    small=m.resize((W//K,H//K)); er=small.filter(ImageFilter.MinFilter(13)).resize((W,H),Image.LANCZOS)
    im=Image.new('RGBA',(W,H),(0,0,0,0)); im.paste((76,42,133,255),(0,0),m); im.paste((255,236,179,255),(0,0),er); d=ImageDraw.Draw(im)
    x=370*K
    for y in range(34*K,H-34*K,26*K): d.line((x,y,x,y+14*K),fill=(76,42,133,255),width=5*K)
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',190*K); d.text((215*K,H/2),'✈',font=f,fill=(108,74,182,255),anchor='mm')
    for i,w in enumerate((60,40,60)): d.rounded_rectangle((405*K,(80+i*36)*K,(405+w)*K,(92+i*36)*K),6*K,fill=(76,42,133,255))
    return im.resize((520,250),Image.LANCZOS).rotate(8,expand=True,resample=Image.BICUBIC)
t=ticket(); w,h=t.size
for n in(1,2,3):
    o=Image.new('RGBA',(720,720),(0,0,0,0)); s={1:1.15,2:1.0,3:.7}[n]; q=t.resize((int(w*s),int(h*s)),Image.LANCZOS); g=12; y=(720-n*q.height-(n-1)*g)//2
    for i in range(n): o.alpha_composite(q,((720-q.width)//2,y+i*(q.height+g)))
    o.save(f'{B}/ticket_{n}.webp',quality=90)
def fon(k,box,col):
    i=Image.open(f'{A}/hw42_{k}.webp').convert('RGB'); d=ImageDraw.Draw(i); px=i.load(); x0,y0,x1,y1=box
    # полосы обоев идут вертикально: берём цвет столбца ниже кружка
    for x in range(x0,x1):
        for y in range(y0,y1): px[x,y]=px[x,y1+3+(y%4)]
    i.save(f'{B}/hw42_{k}_v2.webp',quality=92)
fon('k1',(0,0,40,40),0); fon('k3',(0,0,40,40),0); 
i=Image.open(f'{A}/hw42_k5.webp').convert('RGB'); px=i.load()  # полосы обоев идут через 48 точек
for x in range(3,34):
    for y in range(2,31): px[x,y]=px[x+48,min(y,20)]
i.save(f'{B}/hw42_k5_v2.webp',quality=92)
for f in('1edf7f331f83','6087bee739ea','d0af30982398'):
    i=Image.open(f'{A}/{f}.webp').convert('RGBA'); S=max(i.size)*2; o=Image.new('RGBA',(S,S),(0,0,0,0)); o.alpha_composite(i,((S-i.width)//2,(S-i.height)//2)); o.thumbnail((800,800)); o.save(f'{B}/small_{f}.webp',quality=90)
