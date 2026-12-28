"""Этап 11, Wow Dragon 2: картинки, которые чинятся без генерации.
Запуск из любой папки: python3 skript_wow-dragon-2.py [куда]   (по умолчанию media/wow-dragon-2/new)
Исходники берутся из media/, при отсутствии - из хранилища (кладутся во временный кэш)."""
import os,sys,math,tempfile,urllib.request,colorsys
import numpy as np, cv2
from PIL import Image,ImageDraw,ImageFilter
ROOT=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../..')
OUT=sys.argv[1] if len(sys.argv)>1 and sys.argv[1][0]!='-' else ROOT+'/media/wow-dragon-2/new'; os.makedirs(OUT,exist_ok=True)
S='https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/'
TMP=os.path.join(tempfile.gettempdir(),'e11_wd2_cache'); os.makedirs(TMP,exist_ok=True)
def L(p):
    if '/' not in p: p='wow-dragon-2/legacy/'+p
    f=f'{ROOT}/media/{p}.webp'
    if not os.path.exists(f):
        f=TMP+'/'+p.replace('/','_')+'.webp'
        if not os.path.exists(f): open(f,'wb').write(urllib.request.urlopen(S+p+'.webp',timeout=40).read())
    return Image.open(f)
def rgba(p): return np.array(L(p).convert('RGBA'))
def solid(a):
    """цвет прозрачных точек = цвет ближайшей непрозрачной: при увеличении не вылезает кайма"""
    m=(a[...,3]<128).astype('uint8'); _,lab=cv2.distanceTransformWithLabels(m,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL)
    ys,xs=np.where(m==0); t=np.zeros((lab.max()+1,3),'uint8'); t[lab[ys,xs]]=a[ys,xs,:3]; r=a.copy(); r[...,:3]=np.where(m[...,None]==1,t[lab],a[...,:3]); return r
def up(a,k):
    """увеличение с ровным краем вместо зубчиков"""
    if a[...,3].min()==255: return Image.fromarray(a).resize((round(a.shape[1]*k),round(a.shape[0]*k)),Image.LANCZOS)
    r=solid(a); sz=(round(a.shape[1]*k),round(a.shape[0]*k)); rgb=Image.fromarray(r[...,:3]).resize(sz,Image.LANCZOS)
    al=cv2.GaussianBlur(a[...,3].astype('float32')/255,(0,0),.8); al=cv2.resize(al,sz,interpolation=cv2.INTER_CUBIC)
    al=np.clip((al-.5)*2.2+.5,0,1); rgb.putalpha(Image.fromarray((al*255).astype('uint8'))); return rgb
def crop(im): return im.crop(im.getchannel('A').point(lambda v:255*(v>12)).getbbox())
def pole(im,f=.08):
    im=crop(im); p=round(max(im.size)*f); r=Image.new('RGBA',(im.width+2*p,im.height+2*p),(255,255,255,0)); r.paste(im,(p,p)); return r
def save(im,n): im.save(f'{OUT}/{n}.webp','WEBP',quality=90,method=6); print(n,im.size,im.mode)
def drop(a,keep):
    """стереть отдельные кусочки: keep(площадь,x,y,w,h)->оставить"""
    k,l,s,c=cv2.connectedComponentsWithStats((a[...,3]>20).astype('uint8'),connectivity=8)
    for i in range(1,k):
        x,y,w,h,ar=s[i]
        if not keep(ar,x,y,w,h): a[l==i]=0
    a[a[...,3]<=20]=0; return a
main=lambda a:drop(a,lambda ar,*_:ar>a.shape[0]*a.shape[1]*.05)
SS=4
def draw(im,fn):
    """рисование с 4-кратным запасом: линии выходят гладкими"""
    o=Image.new('RGBA',(im.width*SS,im.height*SS),(0,0,0,0)); fn(ImageDraw.Draw(o)); im.alpha_composite(o.resize(im.size,Image.LANCZOS)); return im
def line(d,pts,col,w):
    pts=[(x*SS,y*SS) for x,y in pts]; w=w*SS; d.line(pts,fill=col,width=round(w),joint='curve')
    for x,y in (pts[0],pts[-1]): d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=col)
def canvas(im,l,t,r,b): c=Image.new('RGBA',(im.width+l+r,im.height+t+b),(255,255,255,0)); c.paste(im,(l,t)); return c
OUTL=(75,35,130,255)

# тень астероида - когда новый астероид одобрен: python3 skript_wow-dragon-2.py --ten asteroid  -> new/asteroid_shadow.webp (для ДЗ 79 б3, тот же кадр)
if len(sys.argv)>1 and sys.argv[1]=='--ten':
    im=Image.open(f'{ROOT}/media/wow-dragon-2/new/{sys.argv[2]}.webp').convert('RGBA'); x=np.array(im)
    if x[...,3].min()==255:
        q=(x[...,:3].min(2)>238).astype('uint8')*255; q=np.pad(q,1,constant_values=255); cv2.floodFill(q,np.zeros((q.shape[0]+2,q.shape[1]+2),'uint8'),(0,0),128); x[...,3]=np.where(q[1:-1,1:-1]==128,0,255)
    x[...,:3]=(74,44,108); OUT=ROOT+'/media/wow-dragon-2/new'; save(Image.fromarray(x),sys.argv[2]+'_shadow'); sys.exit()

# --- 1. чистка мусора
a=rgba('465ec5011e37')                                             # дракон с ключом
main(a); m=np.zeros(a.shape[:2],'uint8'); R,G,B=[a[...,i].astype(int) for i in range(3)]
pan=np.zeros_like(m); pan[150:192,78:100]=1; pan[278:300,70:85]=1; m[(pan>0)&(R>B)&(a[...,3]>0)]=255; kr=np.zeros_like(m); kr[158:180,100:106]=1; kr=(kr>0)&(R>B)&(a[...,3]>0); a[kr,:3]=(75,62,130)
m=cv2.dilate(m,np.ones((5,5),'uint8')); m[pan==0]=0; m[a[...,3]<128]=0
rgb=cv2.inpaint(solid(a)[...,:3],m,4,cv2.INPAINT_TELEA); a[...,:3]=np.where(m[...,None]>0,rgb,a[...,:3])
bx=np.zeros_like(m); bx[172:200,262:302]=1; w=(bx>0)&(a[...,3]>0)&(a[...,2]>70)&(a[...,0]>200)   # белёсый кончик крыла
a[w,:3]=(243,104,20); save(pole(up(a,1.5)),'dragon_start_engine')
save(pole(up(main(rgba('87a62edbb0f6')),1.5)),'dragon_check_everything')
a=rgba('c675794469d9'); drop(a,lambda ar,x,y,w,h:not(x<60 and ar<1000)); save(pole(up(a,1.5)),'trex_roar')
save(pole(up(main(rgba('74676951d714')),1.5)),'boy_drawing')
save(pole(up(main(rgba('dfa7bbca47e0')),1.5)),'family_tree')
save(pole(up(main(rgba('b91499ddf418')),1.5)),'girl_somersault')
a=rgba('88664e19782a'); save(pole(up(main(a),1.5)),'origami_cat')
a=rgba('13ee44e36cd1'); drop(a,lambda ar,*_:ar>60); save(pole(up(a,1.5)),'dragon_crystal')
a=rgba('a85adbf06ebb'); y,x=np.mgrid[:a.shape[0],:a.shape[1]]      # крошка под локтем
z=(x>200)&(x<216)&(y>216)&(y<240)&(a[...,0]>200)&(a[...,2]<210); a[cv2.dilate(z.astype('uint8'),np.ones((3,3),'uint8'))*(a[...,2]>110)*(a[...,0]>170)>0]=0
save(pole(up(main(a),1.5)),'dragon_map_route')
a=rgba('c7a21688b22f'); drop(a,lambda ar,*_:ar>200); save(pole(up(a,1.5)),'arm_strong')
# змея: язык заново
a=main(rgba('6ffc46f9bf89')); z=(a[...,0]>170)&(a[...,1]<110)&(a[...,2]<120); z[:,:195]=False; z[:85]=False; z[125:]=False
a[z]=0; main(a); im=canvas(up(a,1.5),0,0,40,0); k=1.5
def lang(d):
    P=[(204*k,91*k),(217*k,99*k),(228*k,103*k)]
    for c,w in ((OUTL,9),((226,54,72,255),5)):
        line(d,P,c,w); line(d,[P[2],(242*k,100*k)],c,w-1); line(d,[P[2],(236*k,115*k)],c,w-1)
o=Image.new('RGBA',im.size,(0,0,0,0)); draw(o,lang); o.alpha_composite(im); save(pole(o),'snake')
# дракон мёрзнет, ракету трясёт: линии дрожи нужны по смыслу («cold», «The rocket shakes!»), рисуем ровные
a=main(rgba('wow-dragon-1/legacy/03073aaae67a'))
for x,y in ((159,64),(156,346)):                                   # белые пятна между зубцами гребня и между лап
    q=(a[...,:3].min(2)>225).astype('uint8')*255; q[a[...,3]<20]=0
    yy,xx=np.where(q[y-6:y+7,x-6:x+7]>0)
    if len(yy): cv2.floodFill(q,np.zeros((q.shape[0]+2,q.shape[1]+2),'uint8'),(int(x-6+xx[0]),int(y-6+yy[0])),128); a[q==128]=0
im=canvas(up(a,1.5),20,0,20,0)
def volna(d,x,y,h,c,w=5): line(d,[(x+5*math.sin(t/20*2*math.pi*1.5),y+h*t/20) for t in range(21)],c,w)
def drozh(d):
    for x,y,h in ((62,318,62),(88,338,46),(78,440,58),(104,458,44)): volna(d,x,y,h,(74,144,217,255))
save(pole(draw(im,drozh)),'dragon_cold')
a=main(rgba('41da55a5f43d')); im=canvas(up(a,1.5),20,0,20,0)
def tryas(d):
    for cx,cy,r,a0,a1 in ((250,232,205,168,200),(250,232,232,174,196),(255,240,162,-10,26),(255,240,190,-4,20)):
        line(d,[(cx+r*math.cos(math.radians(t)),cy+r*math.sin(math.radians(t))) for t in np.linspace(a0,a1,24)],OUTL,6)
save(pole(draw(im,tryas)),'rocket_shakes')
# бабушка с мишкой: бледная линия рамки
a=np.array(L('wow-dragon-2/new/granny_teddy').convert('RGB')); g=a.copy(); m=np.zeros((a.shape[0]+2,a.shape[1]+2),'uint8')
light=(a.min(2)>195).astype('uint8')*255; cv2.floodFill(light,m,(0,0),128,0,0); fon=light==128
near=cv2.dilate((light==0).astype('uint8'),np.ones((3,3),'uint8'))>0; a[fon&~near]=255
im=Image.fromarray(a).resize((round(a.shape[1]*1.5),round(a.shape[0]*1.5)),Image.LANCZOS); bb=Image.fromarray((np.array(im).min(2)<245).astype('uint8')*255).getbbox(); im=im.crop(bb)
p=round(max(im.size)*.08); c=Image.new('RGB',(im.width+2*p,im.height+2*p),'white'); c.paste(im,(p,p)); save(c,'granny_teddy_v2')

# --- 2. стрелка на рог
im=canvas(up(rgba('be161dc61faf'),1.5),0,40,70,0)
def strelka(d,A,B,w=11,c=(200,30,30,255)):
    line(d,[A,B],c,w); an=math.atan2(B[1]-A[1],B[0]-A[0])
    for s in (2.6,-2.6): line(d,[B,(B[0]+w*3.6*math.cos(an+s),B[1]+w*3.6*math.sin(an+s))],c,w)
save(pole(draw(im,lambda d:strelka(d,(500,62),(334,122)))),'unicorn_horn')

# --- 3. перекраска
def hue(a,f):
    h=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(int); r=a.copy(); r[...,:3]=cv2.cvtColor(np.clip(f(h),0,255).astype('uint8'),cv2.COLOR_HSV2RGB); return r
def pink(h):
    H,S_,V=h[...,0],h[...,1],h[...,2]; n=h.copy(); n[...,0]=np.where((H>115)&(H<165),H+33,H)%180; t=V/255.
    n[...,2]=np.where(V>150,np.clip(V*1.06+8,0,255),V); return n
pk=hue(rgba('89d872f01811'),pink); save(pole(up(pk,1.5)),'crystal_pink')
def silver(h): n=h.copy(); y=(h[...,0]>8)&(h[...,0]<40)&(h[...,1]>40); n[...,0]=np.where(y,112,n[...,0]); n[...,2]=np.where(y,np.clip(h[...,2]*1.0-(h[...,1]-90)*.18,0,255),n[...,2]); n[...,1]=np.where(y,np.clip(h[...,1]*.11,0,30),n[...,1]); return n
save(pole(up(hue(rgba('b420dfde5b9d'),silver),1.5)),'coin_silver'); save(pole(up(rgba('b420dfde5b9d'),1.5)),'coin_golden')

# --- 4. тень канапе из самого канапе (тот же кадр)
b=np.array(L('wow-dragon-2/new/skewer').convert('RGB')); tm=(b.min(2)<200).astype('uint8')*255
f=np.pad(tm,1); mm=np.zeros((f.shape[0]+2,f.shape[1]+2),'uint8'); cv2.floodFill(f,mm,(0,0),128); tn=(f[1:-1,1:-1]!=128).astype('float32')
tn=cv2.morphologyEx(tn,cv2.MORPH_OPEN,np.ones((3,3),'uint8')); cl=rgba('73620ec1f5a9'); cl=np.median(cl[cl[...,3]>250][:,:3],0).astype('uint8')
al=cv2.GaussianBlur(tn,(0,0),.8); al=cv2.resize(al,None,fx=1.5,fy=1.5,interpolation=cv2.INTER_CUBIC); al=np.clip((al-.5)*2.5+.5,0,1)
t=np.zeros((*al.shape,4),'uint8'); t[...,:3]=cl; t[...,3]=al*255; save(Image.fromarray(t),'skewer_shadow')

# --- 5. полоски
def item(p,w,h):
    a=rgba(p) if isinstance(p,str) else p; im=crop(Image.fromarray(a)) if isinstance(a,np.ndarray) else a; k=min(w/im.width,h/im.height,1.5)
    return up(np.array(im),k) if k>1 else im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
def put(c,im,cx,cy): c.alpha_composite(im,(round(cx-im.width/2),round(cy-im.height/2)))
for nm,src in (('postcards','1ba82d9dfddf'),('tubes','97eea687f59f'),('crystals',pk)):
    it=item(src,350,270)
    for n,P in ((1,[(400,310)]),(2,[(210,310),(590,310)]),(3,[(210,160),(590,160),(400,460)])):
        c=Image.new('RGBA',(800,620),(255,255,255,0)); [put(c,it,*q) for q in P]; save(c,f'count_{nm}_{n}')
def row(name,srcs,cell,box,H,empty=False):
    n=len(srcs)+empty; c=Image.new('RGBA',(cell*n,H),(255,255,255,0))
    for i,s in enumerate(srcs): put(c,item(s,box,min(box,H-30)),cell*(i+.5),H/2)
    if empty: q=box*.45; x=cell*(n-.5); draw(c,lambda d:d.rounded_rectangle([v*SS for v in (x-q,H/2-q,x+q,H/2+q)],radius=26*SS,outline=(160,110,215,255),width=8*SS))
    save(c,name)
row('ryad_uzel_bant',['421f4c2ffbf8','f9bb3ea93cac','421f4c2ffbf8'],300,264,300,True)
row('ryad_strelki',['753b3bf4f872','bab0eef99bb0','753b3bf4f872'],300,264,300,True)
row('ryad_planety',['7ad7d139180e','d0af30982398','7ad7d139180e'],300,250,300,True)
row('ryad_raketa_kosmonavt',['e8f51ea575bd','3a855dcdc26c','e8f51ea575bd'],300,264,300,True)
row('ryad_kedy_noski',['7ae8968fdc6f','b3f07d218b27','7ae8968fdc6f'],300,264,300,True)
row('strip_verevka_uzel_kompas',['18285740119f','421f4c2ffbf8','178b29f71b05'],400,360,380)
# плоская звезда как в прежней полоске
st=Image.new('RGBA',(360,350),(0,0,0,0))
def zv(d):
    P=[((180+r*math.sin(math.pi*i/5))*SS,(188-r*math.cos(math.pi*i/5))*SS) for i in range(10) for r in [(158,78)[i%2]]]
    for c,w in ((OUTL,34),((255,200,30,255),20)):
        d.polygon(P,fill=c); d.line(P+P[:2],fill=c,width=w*SS,joint='curve'); [d.ellipse((x-w*SS/2,y-w*SS/2,x+w*SS/2,y+w*SS/2),fill=c) for x,y in P]
    line(d,[(160,92),(140,146)],(255,243,170,255),13); line(d,[(66,152),(98,150)],(255,243,170,255),11)
draw(st,zv); row('strip_solntse_lozhka_zvezda',['681ff7772ab5','acc9767ddcd5',np.array(st)],400,350,380)
row('v_dorogu_chemodan_foto_karta',['17b5193a4314','7764a4641be5','11200c4b36d3'],400,350,380)

# --- 6. близко - далеко: дальние вещи вдвое крупнее (по builds/kartinki/wd2_hw39_scena.py)
W,H,G=1200,700,170; h=Image.new('RGBA',(W,H),(236,243,255,255)); d=ImageDraw.Draw(h); d.rectangle((0,G,W,H),fill=(245,228,200,255))
for i in range(0,9,2): d.polygon([(-900+i*300,H),(-600+i*300,H),(W//2,G)],fill=(237,216,182,255))
d.line((0,G,W,G),fill=(70,25,135,255),width=4)
def bez(p,v):
    a=np.array(L('wow-dragon-2/new/'+p).convert('RGB')); t=(a.min(2)>232).astype('uint8')*255; f=np.pad(t,1,constant_values=255); cv2.floodFill(f,np.zeros((f.shape[0]+2,f.shape[1]+2),'uint8'),(0,0),128); al=np.where(f[1:-1,1:-1]==128,0,255).astype('uint8')
    im=crop(Image.fromarray(np.dstack([a,al]))); return im.resize((round(im.width*v/im.height),v),Image.LANCZOS)
for p,x,v,b in (('obj_wallet',620,142,345),('obj_mints',910,146,345),('obj_smartphone',285,470,665)):
    im=bez(p,v); r=im.width*.62; t=v*.055; d.ellipse((x-r,b-t,x+r,b+t),fill=(222,198,162,255)); h.alpha_composite(im,(round(x-im.width/2),round(b-v+t*.4)))
save(h.convert('RGB'),'scene_hw39_blizko_daleko_v2')

# --- 7. без генератора точнее, чем с ним: «одинаковые» = один рисунок дважды; снег на картинке погоды - по соседней картинке серии
b=np.array(L('wow-dragon-2/new/dragon_brother').convert('RGB')); im=Image.fromarray(b); im=im.crop(Image.fromarray((b.min(2)<240).astype('uint8')*255).getbbox())
im=im.resize((round(im.width*1.35),round(im.height*1.35)),Image.LANCZOS); p=62; g=24; c=Image.new('RGB',(im.width*2+g+2*p,im.height+2*p),'white'); c.paste(im,(p,p)); c.paste(im,(p+im.width+g,p)); save(c,'pair_same_v2')
a=rgba('bcb220b2e401'); r=rgba('54e798d2b045'); ra=crop(Image.fromarray(r)); bb=crop(Image.fromarray(a)); bx=Image.fromarray(a).getchannel('A').point(lambda v:255*(v>12)).getbbox()
r=np.array(ra.resize((bx[2]-bx[0],bx[3]-bx[1]),Image.LANCZOS)); a=a[bx[1]:bx[3],bx[0]:bx[2]]; h_,w_=a.shape[:2]
forma=cv2.morphologyEx(np.pad((r[...,3]>128).astype('uint8'),9),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))[9:-9,9:-9]>0; yy=np.arange(h_)[:,None]; y0=round(h_*.855)
sneg=np.zeros((h_,w_,3),'uint8'); t=np.clip((yy-y0)/(h_-y0),0,1); sneg[:]=((1-t)*245+t*214)[...,None]*[1,0,0]+((1-t)*249+t*226)[...,None]*[0,1,0]+((1-t)*255+t*246)[...,None]*[0,0,1]
dyra=forma&((a[...,3]<200)|((yy>round(h_*.885))))&(yy>h_*.6); dyra=cv2.dilate(dyra.astype('uint8'),np.ones((3,3),'uint8'))>0; dyra&=forma
a[dyra,:3]=sneg[dyra]; a[...,3]=np.where(forma,255,0)
im=up(a,1.5); e=np.array(im.getchannel('A')); k=((e>128)&(cv2.erode(np.pad((e>128).astype('uint8'),3),np.ones((7,7),'uint8'))[3:-3,3:-3]==0)).astype('float32'); k=cv2.GaussianBlur(k,(0,0),.8)[...,None]; q=np.array(im).astype('float32'); q[...,:3]=q[...,:3]*(1-k*.45)+np.array([120,125,175])*k*.45
save(pole(Image.fromarray(q.astype('uint8'))),'weather_snowy')
