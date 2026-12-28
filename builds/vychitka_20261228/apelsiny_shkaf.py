# Апельсины без половинки (задание «посчитай») и шкаф из слов ДЗ 37: jeans, T-shirt, skirt
from PIL import Image,ImageDraw,ImageFilter
import pathlib,math
M=pathlib.Path(__file__).resolve().parents[2]/'media'; op=lambda f:Image.open(M/f).convert('RGBA')
def save(m,f): m.save(M/f,quality=90); print(f,m.size)
# апельсин: рабочий размер 1200
o=op('wow-dragon-2/new/oranges_1.webp').resize((1200,1200),Image.LANCZOS)
import numpy as np
# круг по контуру: правый и левый край непрозрачности там, где половинка не мешает
A=np.array(o)[...,3]>128; pts=[]
for y in range(400,520,10): xs=np.where(A[y])[0]; pts+=[(xs[0],y),(xs[-1],y)]
for y in range(560,880,10): xs=np.where(A[y])[0]; pts.append((xs[0],y))
P=np.array(pts,float); k=np.linalg.lstsq(np.c_[P,np.ones(len(P))],-(P**2).sum(1),rcond=None)[0]
cx,cy=-k[0]/2,-k[1]/2; R=float((cx*cx+cy*cy-k[2])**.5); C=(cx,cy); print('круг',C,R)
circ=lambda c,r:(c[0]-r,c[1]-r,c[0]+r,c[1]+r)
from PIL import ImageChops
L=lambda f:(lambda m:(f(ImageDraw.Draw(m)),m)[1])(Image.new('L',(1200,1200),0))
disk=Image.new('RGBA',(1200,1200),(0,0,0,0)); d=ImageDraw.Draw(disk); d.ellipse(circ(C,R),fill=(255,124,2,255))
band=L(lambda d:d.ellipse((60,150,652,846),fill=255)).filter(ImageFilter.GaussianBlur(2))
inside=L(lambda d:d.ellipse(circ(C,R-4),fill=255))
disk.paste((255,160,18,255),(0,0),ImageChops.multiply(band,inside))
d=ImageDraw.Draw(disk); d.ellipse(circ(C,R),outline=(82,24,132,255),width=9)
for x,y,r in ((596,424,11),(558,446,14),(577,480,10),(628,476,19),(594,537,14),(220,686,12),(177,718,14),(275,746,15),(222,776,18),(308,817,19),(367,783,15),(247,830,14),(362,865,17),(425,832,14)): d.ellipse(circ((x,y),r),fill=(255,140,8,255))
# от прежней картинки остаются только черенок с листом и блики
top=L(lambda d:d.polygon([(380,180),(900,160),(900,300),(760,375),(640,365),(600,400),(400,410),(380,300)],fill=255)).filter(ImageFilter.GaussianBlur(4))
bl=L(lambda d:(d.polygon([(205,520),(215,460),(300,385),(350,390),(345,440),(250,540)],fill=255),d.ellipse((168,535,245,625),fill=255))).filter(ImageFilter.GaussianBlur(4))
one=Image.composite(o,disk,ImageChops.lighter(top,bl)); one=one.crop(one.getbbox())
for n in (1,2,3):
    h=330; w=int(one.width*h/one.height); k=one.resize((w,h),Image.LANCZOS); g=40
    W=n*w+(n-1)*g; side=max(W,h); s=Image.new('RGBA',(W+80,h+80) if n>1 else (side+80,)*2,(0,0,0,0))
    for i in range(n): s.alpha_composite(k,((s.width-W)//2+i*(w+g),(s.height-h)//2))
    save(s,f'wow-dragon-2/new/oranges_{n}_v2.webp')
# шкаф: координаты в масштабе 700 px, рисуем в 2 раза крупнее
q=2; w=op('wow-dragon-1/legacy/826402346d72.webp'); h7=int(700*w.height/w.width); w=w.resize((700*q,h7*q),Image.LANCZOS)
src=w.copy(); box=lambda *a:tuple(int(v*q) for v in a)
row=src.crop(box(157,384,538,398)).resize((386*q,(404-104)*q)); w.paste(row,box(154,104))
rod=src.crop(box(262,118,302,148)).resize((386*q,30*q)); w.paste(rod,box(154,118))
hang=src.crop(box(436,112,492,166)); H=np.array(hang.convert('RGB')).astype(int)
hm=Image.fromarray((((H[...,2]>H[...,0]-12))*255).astype('uint8')).filter(ImageFilter.GaussianBlur(1))  # только вешалка, без коричневого
hx=np.array(hm); hx[14:62,:36]=0; hx[14:62,76:]=0; hm=Image.fromarray(hx)  # перекладина уже нарисована
for (f,W,cx) in (('wow-dragon-1/legacy/2942926f93f8.webp',118,221),('wow-dragon-1/legacy/48702b6e92c1.webp',134,346),('wow-dragon-1/new/skirt_purple_flat.webp',126,474)):
    a=op(f); a=a.crop(a.getbbox()); a=a.resize((W*q,int(a.height*W*q/a.width)),Image.LANCZOS)
    w.paste(hang,box(cx-28,112),hm); w.alpha_composite(a,(int(cx*q-a.width/2),int(163*q)))
save(w,'wow-dragon-1/new/wardrobe_hw37_v2.webp')
