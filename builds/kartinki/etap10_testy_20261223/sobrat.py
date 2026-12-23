"""Картинки к правкам тестов SM1 и SM3: коричневая куртка, торт с 8 свечами, стрелки к пальцам ног."""
from PIL import Image,ImageDraw,ImageFont
import numpy as np, colorsys, math
M='media/'
X9=(389,412,178)  # место девятой свечи и верх глазури под ней
# куртка: жёлтый -> коричневый, светотень сохраняем
a=np.asarray(Image.open(M+'sm1/u7/clothes_jacket.webp').convert('RGB')).astype(float)/255
mx,mn=a.max(-1),a.min(-1); sat=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
w=np.clip(sat/.55,0,1)[...,None]
v=mx[...,None]; v2=np.clip((v-.35)/.65,0,1)**1.35
br=np.array([.50,.295,.15])*(.30+.80*v2)
o=a*(1-w)+br*w
Image.fromarray((np.clip(o,0,1)*255).astype('uint8')).save(M+'sm1/u7/clothes_jacket_brown.webp',quality=90)
# торт: убираем крайнюю (9-ю) свечу
import cv2
c=cv2.cvtColor(np.asarray(Image.open(M+'sm3/ft/cake_9.webp').convert('RGB')),cv2.COLOR_RGB2BGR)
X0,X1,Y1=X9
for x in range(X0,X1):   # столбец = смесь соседних, верх глазури опускается вправо на 7 px
    t=(x-X0+1)/(X1-X0+1); L,Rr=c[:,X0-2].astype(float),c[:,X1+2].astype(float)
    yy=np.arange(Y1); a=np.stack([np.interp(yy-7*t,np.arange(len(L)),L[:,q]) for q in range(3)],1); b=np.stack([np.interp(yy+7*(1-t),np.arange(len(Rr)),Rr[:,q]) for q in range(3)],1)
    c[:Y1,x]=a*(1-t)+b*t
Image.fromarray(cv2.cvtColor(c,cv2.COLOR_BGR2RGB)).save(M+'sm3/ft/cake_8.webp',quality=90)
# стрелки к пальцам ног
im=Image.open(M+'sm1/u8/body_toes.webp').convert('RGB'); W,H=im.size
P=130; n=Image.new('RGB',(W+2*P,H+P+30),'white'); n.paste(im,(P,P))
k=3; big=n.resize((n.width*k,n.height*k),Image.LANCZOS); d=ImageDraw.Draw(big)
T=[((38,8),-14),((97,18),-3),((150,34),6),((200,58),16),((238,92),30)]
for (x,y),ang in T:
    x+=P; y+=P; t=math.radians(ang); dx,dy=math.sin(t),-math.cos(t); L=62; g=10
    p1=(x+dx*g,y+dy*g); p0=(x+dx*(g+L),y+dy*(g+L)); b=(x+dx*(g+20),y+dy*(g+20)); nx,ny=-dy,dx
    d.line([tuple(q*k for q in p0),tuple(q*k for q in b)],fill=(108,75,220),width=6*k)
    d.polygon([tuple(q*k for q in p1),((b[0]+nx*10)*k,(b[1]+ny*10)*k),((b[0]-nx*10)*k,(b[1]-ny*10)*k)],fill=(108,75,220))
big.resize(n.size,Image.LANCZOS).save(M+'sm1/u8/body_toes_strelki.webp',quality=90)
