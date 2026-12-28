"""Правки скриптом по полному просмотру: стрелки, обрывки, лишние детали → fix/<№>.webp (512, прозрачный фон)."""
import math,numpy as np,sys
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import label
from sheets import L,M,D
RED=(226,38,38,255); DK=(92,18,18,255); S4=4
def op(n): return Image.open(M+L[n-1][0]).convert('RGBA').resize((512,512),Image.LANCZOS)
def out(n,im): im.save(f'fix/{n}.webp',quality=90,method=5); DONE.append(n)
def fit(im,s=488):
    a=np.array(im)[...,3]; ys,xs=np.where(a>40); q=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); f=s/max(q.size); q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS)
    o=Image.new('RGBA',(512,512),(255,255,255,0)); o.alpha_composite(q,((512-q.width)//2,(512-q.height)//2)); return o
def over(im,fn):
    o=Image.new('RGBA',(2048,2048),(255,255,255,0)); fn(ImageDraw.Draw(o)); im.alpha_composite(o.resize((512,512),Image.LANCZOS)); return im
def arrow(d,p,q,w=.034):
    (x0,y0),(x1,y1)=[(a*2048,b*2048) for a,b in(p,q)]; l=math.hypot(x1-x0,y1-y0); ux,uy=(x1-x0)/l,(y1-y0)/l; W=w*2048
    def poly(g):
        hl=W*2.3; hx,hy=x1-ux*hl,y1-uy*hl; n=(-uy,ux); P=[(x0+n[0]*W/2,y0+n[1]*W/2),(hx+n[0]*W/2,hy+n[1]*W/2),(hx+n[0]*W*1.3,hy+n[1]*W*1.3),(x1,y1),(hx-n[0]*W*1.3,hy-n[1]*W*1.3),(hx-n[0]*W/2,hy-n[1]*W/2),(x0-n[0]*W/2,y0-n[1]*W/2)]; return P
    P=poly(0); d.line(P+[P[0],P[1]],fill=(255,255,255,255),width=44,joint='curve'); d.line(P+[P[0],P[1]],fill=DK,width=24,joint='curve'); d.polygon(P,fill=RED)
def ell(im,b,rot=0):
    o=Image.new('RGBA',(2048,2048),(255,255,255,0)); d=ImageDraw.Draw(o); B=[v*2048 for v in b]; d.ellipse(B,outline=RED,width=34); c=((B[0]+B[2])/2,(B[1]+B[3])/2); o=o.rotate(rot,center=c,resample=Image.BICUBIC); im.alpha_composite(o.resize((512,512),Image.LANCZOS)); return im
DONE=[]
A={4039:[((.98,.10),(.74,.25))],4460:[((.86,.97),(.57,.61))],6146:[((.84,.08),(.63,.27))],6649:[((.93,.06),(.80,.33))],6648:[((.96,.82),(.85,.565))],6862:[((.42,.03),(.42,.25))],7131:[((.98,.18),(.75,.42))],7327:[((.97,.5),(.86,.25))],8208:[((.10,.50),(.11,.80))],8234:[((.97,.78),(.63,.55))],9124:[((.95,.5),(.67,.66))],9235:[((.66,.10),(.57,.50))],9969:[((.08,.08),(.2,.26)),((.95,.28),(.82,.48))],10115:[((.01,.36),(.17,.57))],10200:[((.05,.28),(.2,.56))],10280:[((.97,.26),(.82,.47))],10283:[((.03,.28),(.24,.48))],10285:[((.05,.24),(.2,.48))],10310:[((.88,.5),(.55,.43))],10407:[((.05,.08),(.28,.18))],10409:[((.13,.05),(.36,.17))],4610:[((.03,.08),(.33,.32))],1898:[((.14,.92),(.22,.42))],1550:[((.1,.95),(.25,.4))]}
for n,v in A.items():
    im=op(n); [over(im,lambda d,p=p,q=q:arrow(d,p,q)) for p,q in v]; out(n,im)
out(4857,ell(op(4857),(.52,.32,.72,.42))); out(9565,ell(op(9565),(.18,.03,.80,.30),-24)); out(10388,ell(op(10388),(.13,.38,.87,.90))); out(5704,ell(op(5704),(.10,.13,.50,.40)))
# брат и сестра: общий рисунок, стрелка на одного
b=fit(op(4768)); b=b.resize((420,420),Image.LANCZOS)
for n,x in((10,.34),(11,.66)):
    o=Image.new('RGBA',(512,512),(255,255,255,0)); o.alpha_composite(b,(46,92)); over(o,lambda d:arrow(d,(x,.02),(x,.20),.045)); out(n,o)
# обрывки: мелкие отдельные куски
def scrap(n,fr=.012,box=None):
    a=np.array(op(n)); lb,k=label(a[...,3]>12,np.ones((3,3))); sz=np.bincount(lb.ravel()); mx=sz[1:].max()
    for i in range(1,k+1):
        if sz[i]<fr*mx: a[lb==i]=0
    out(n,fit(Image.fromarray(a)))
for n in(99,152,1290,1292,1293,1309,1471,1534,1535,1629,9762,9951,7293,7032,207): scrap(n)
def wipe(n,*B,then=True):
    a=np.array(op(n))
    for x0,y0,x1,y1 in B: a[int(y0*512):int(y1*512),int(x0*512):int(x1*512)]=0
    out(n,fit(Image.fromarray(a)))
wipe(1257,(.86,0,1,1)); wipe(704,(0,0,.275,1)); wipe(7852,(.47,0,1,1)); wipe(9845,(.79,0,1,1)); wipe(1581,(.872,.53,.915,.63))
a=np.array(op(491)); lb,k=label(a[...,3]>12); i=np.bincount(lb[:,:230].ravel())[1:].argmax()+1; a[lb!=i]=0; im=fit(Image.fromarray(a)); out(7719,im)
# тёмная дырка в кольце пальцев
a=np.array(op(1523)); y,x=np.mgrid[:512,:512]; m=((x-.675*512)**2+(y-.60*512)**2<22**2)&(a[...,:3].max(2)<70); lb,k=label(m); 
if k: i=np.bincount(lb.ravel())[1:].argmax()+1; a[lb==i]=(255,255,255,255)
out(1523,Image.fromarray(a))
a=np.array(op(3964)); a[(x-.49*512)**2+(y-.505*512)**2>(.402*512)**2]=0; out(3964,fit(Image.fromarray(a)))
a=np.array(op(6972)); lb,k=label(a[...,3]>60); i=lb[int(.92*512),int(.44*512)]; print('Шри-Ланка',i,(lb==i).sum()); 
if i: 
    from scipy.ndimage import binary_dilation; a[binary_dilation(lb==i,iterations=3)]=0
out(6972,Image.fromarray(a))
def reblue(n,*B):
    a=np.array(op(n)).astype(int)
    for x0,y0,x1,y1 in B:
        s=a[int(y0*512):int(y1*512),int(x0*512):int(x1*512)]; r=(s[...,0]-s[...,2]>70)&(s[...,0]-s[...,1]>90); t=s[r].copy(); s[r]=np.stack([t[:,1]//2,t[:,0]//2,t[:,0],t[:,3]],1); w=(s[...,:3].min(-1)>170)&(s[...,3]>100); s[w,:3]=(70,120,215)
    out(n,Image.fromarray(a.astype('uint8')))
reblue(3379,(.45,0,.72,.17))
# движение вокруг Солнца
im=op(6765); o=Image.new('RGBA',(512,512),(255,255,255,0))
def orb(d):
    c=(.5*2048,.49*2048); r=.365*2048
    for s in(-65,25,115,205): d.arc((c[0]-r,c[1]-r,c[0]+r,c[1]+r),s,s+40,fill=RED,width=26); t=math.radians(s+46); p=(c[0]+r*math.cos(t),c[1]+r*math.sin(t)); t2=math.radians(s+36); q=[(c[0]+(r+k)*math.cos(t2),c[1]+(r+k)*math.sin(t2)) for k in(-55,55)]; d.polygon([p]+q,fill=RED)
over(o,orb); o.alpha_composite(im); out(6765,o)
# сигнал
im=op(9970); 
def sig(d):
    c=(.62*2048,.33*2048)
    for r in(.12,.2,.28): R=r*2048; d.arc((c[0]-R,c[1]-R,c[0]+R,c[1]+R),-65,15,fill=RED,width=34)
over(im,sig); out(9970,im)
# стороны света
c=fit(op(9914),300)
for n,(dx,dy) in{6059:(0,-1),6766:(0,1),6764:(1,0),6769:(-1,0)}.items():
    o=Image.new('RGBA',(512,512),(255,255,255,0)); q=c.crop((106,106,406,406)); o.alpha_composite(q,(106-dx*60,106-dy*60)); cx,cy=.5-dx*.117,.5-dy*.117
    k0,k1=(.20,.60); over(o,lambda d:arrow(d,(cx+dx*.31,cy+dy*.31),(cx+dx*.60,cy+dy*.60),.075)); out(n,o)
# числа и буквы
B='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def txt(n,t,s,col=RED,sub=None):
    o=Image.new('RGBA',(2048,2048),(255,255,255,0)); d=ImageDraw.Draw(o); f=ImageFont.truetype(B,s); d.text((1024,1024),t,font=f,fill=col,anchor='mm',stroke_width=22,stroke_fill=(60,30,20,255)); return o.resize((512,512),Image.LANCZOS)
for n,t in((10002,'100'),(10004,'200'),(10005,'500')): out(n,txt(n,t,900))
out(10009,txt(0,'1 000 000 000',240))
o=Image.new('RGBA',(2048,2048),(255,255,255,0)); d=ImageDraw.Draw(o); d.text((680,1300),'A',font=ImageFont.truetype(B,1300),fill=RED,anchor='mm',stroke_width=22,stroke_fill=(60,30,20,255)); d.text((1560,1420),'a',font=ImageFont.truetype(B,850),fill=(150,170,195,255),anchor='mm'); arrow(d,(.33,.02),(.33,.30),.05); out(6439,o.resize((512,512),Image.LANCZOS))
C,T=10,190
S=Image.new('RGB',(C*T,-(-len(DONE)//C)*(T+14)),(200,220,235)); d=ImageDraw.Draw(S); F=ImageFont.truetype(B,11)
for i,n in enumerate(DONE): im=Image.open(f'fix/{n}.webp').convert('RGBA').resize((T-4,T-4)); S.paste(im,(i%C*T,i//C*(T+14)),im); d.text((i%C*T+2,i//C*(T+14)+T-3),f'{n} {L[n-1][1][0][1]}'[:24],fill='black',font=F)
S.save(D+'fx.jpg',quality=88); print(len(DONE))
