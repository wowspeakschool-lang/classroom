"""Этап 11, Go Getter 1: картинки, которые чинятся без генерации. Запуск: python3 skript_gg1.py [имя…]
Трёхмерные сцены (шесть предлогов, барабаны) считает skript_gg1_3d.py, черновики - в папке KESH (несколько минут с нуля).
После генерации положить media/gg1/u4/body_nose_v2.webp и media/gg1/u5/obj_rollerblades.webp и запустить: senses oliver."""
import os,sys,math,cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageOps,ImageChops,ImageFilter
here=os.path.dirname(os.path.abspath(__file__)); M=os.path.abspath(here+'/../../../media')+'/'; KESH=os.environ.get('KESH','/tmp/gg1_3d')
L=Image.LANCZOS; F=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',s); RED=(226,48,48); DARK=(35,42,60)
def op(p):
    im=Image.open(M+p); 
    if im.mode=='RGBA': b=Image.new('RGB',im.size,'white'); b.paste(im,(0,0),im); return b
    return im.convert('RGB')
def save(im,p,q=90): os.makedirs(os.path.dirname(M+p),exist_ok=True); im.convert('RGB').save(M+p,'WEBP',quality=q,method=6); print(p,im.size)
def up(im,k): return im.resize((round(im.width*k),round(im.height*k)),L)
def bbox(im,thr=246): return Image.fromarray(((np.asarray(im).min(2)<thr)*255).astype('uint8')).getbbox()
def trim(im,thr=246): return im.crop(bbox(im,thr))
def pole(im,f=.08): p=round(max(im.size)*f); o=Image.new('RGB',(im.width+2*p,im.height+2*p),'white'); o.paste(im,(p,p)); return o
def fit(im,w,h,mx=1.5): k=min(w/im.width,h/im.height,mx); return up(im,k)
def put(S,im,cx,cy): S.paste(ImageChops.multiply(S.crop((b:=(cx-im.width//2,cy-im.height//2,cx-im.width//2+im.width,cy-im.height//2+im.height))),im),b[:2])  # белый фон картинки исчезает
def ss(im,f,k=4):  # дорисовать со сглаживанием: f(draw,k) на увеличенном прозрачном слое
    l=Image.new('RGBA',(im.width*k,im.height*k),(0,0,0,0)); f(ImageDraw.Draw(l),k); l=l.resize(im.size,L); o=im.convert('RGBA'); o.alpha_composite(l); return o.convert('RGB')
def strelka(d,k,a,b,w=9,g=17,c=RED):
    ux,uy=b[0]-a[0],b[1]-a[1]; n=math.hypot(ux,uy); ux/=n; uy/=n
    for W,G,C,e in ((w+8,g+8,'white',6),(w,g,c,0)):
        x,y=b[0]+ux*e,b[1]+uy*e; hx,hy=x-ux*G*1.7,y-uy*G*1.7; d.line([((a[0]-ux*e/2)*k,(a[1]-uy*e/2)*k),((hx+ux)*k,(hy+uy)*k)],fill=C,width=W*k)
        d.polygon([((hx-uy*G)*k,(hy+ux*G)*k),((hx+uy*G)*k,(hy-ux*G)*k),(x*k,y*k)],fill=C)
def txt(d,xy,s,f,c=DARK): d.text(xy,s,font=f,fill=c,anchor='mm')
def inpaint(im,m,r=3): return Image.fromarray(cv2.inpaint(np.asarray(im)[:,:,::-1].copy(),m.astype('uint8')*255,r,cv2.INPAINT_TELEA)[:,:,::-1])
def poly(size,p): m=Image.new('L',size,0); ImageDraw.Draw(m).polygon(p,fill=255); return np.asarray(m)>0
# ---------- часы
def ciferblat(im,C,R,D,ch,mi,fon,tsifry=True,k=6):
    """циферблат рисуем плоским и кладём аффинно: C - центр, R - вектор к 3 часам, D - к 6 часам (до обода)"""
    N=900; r=N/2; P=Image.new('RGBA',(N,N),(0,0,0,0)); d=ImageDraw.Draw(P); d.ellipse((2,2,N-3,N-3),fill=fon+(255,))
    pt=lambda a,q:(r+math.sin(math.radians(a))*q*r,r-math.cos(math.radians(a))*q*r)
    for i in range(12):
        if tsifry and i%3==0: d.text(pt(i*30,.74),str(i or 12),font=F(190),fill=(28,26,30),anchor='mm')
        else: d.line([pt(i*30,.80),pt(i*30,.93)],fill=(28,26,30),width=34 if i%3==0 else 26)
    for a,q,w in ((ch*30+mi/2,.47,58),(mi*6,.62 if tsifry else .76,40)):
        d.line([(r,r),pt(a,q)],fill=(20,18,22),width=w); x,y=pt(a,q); d.ellipse((x-w/2,y-w/2,x+w/2,y+w/2),fill=(20,18,22))
    d.ellipse((r-52,r-52,r+52,r+52),fill=(20,18,22)); d.ellipse((r-24,r-24,r+24,r+24),fill=(205,40,40)); W,H=im.width*k,im.height*k
    A=np.array([[R[0]/r,D[0]/r,C[0]-R[0]-D[0]],[R[1]/r,D[1]/r,C[1]-R[1]-D[1]]])*k
    a=np.asarray(P).astype('float32'); a[:,:,:3]*=a[:,:,3:]/255; w=cv2.warpAffine(cv2.GaussianBlur(a,(0,0),1.2),A,(W,H),flags=cv2.INTER_AREA); w=cv2.resize(w,im.size,interpolation=cv2.INTER_AREA)
    al=w[:,:,3:]/255; return Image.fromarray(np.clip(np.asarray(im)*(1-al)+w[:,:,:3],0,255).astype('uint8'))
def bed_early():
    k=1.5; im=up(op('gg1/u8/life_bed_early.webp'),k); q=lambda x,y:(x*k,y*k); im=ciferblat(im,q(330.4,193.8),q(31.6,1.6),q(-1.8,33.4),9,0,(252,232,198)); save(pole(im,.04),'gg1/u8/life_bed_early_v2.webp')
def stena(im,verh,niz,x1,y1,porog=236,lampa=None):
    """белый вырезанный угол комнаты: все белые пятна левее x1 и выше y1, вместо неё - стена с мягким светом"""
    a=np.asarray(im).astype('float32'); w=(a.min(2)>porog).astype('uint8'); w[:,x1:]=0; w[y1:]=0; n,lab,st,_=cv2.connectedComponentsWithStats(w,connectivity=4); m=np.isin(lab,[i for i in range(1,n) if st[i,4]>25]).astype('uint8')
    m=cv2.dilate(m,np.ones((3,3),'uint8')); m[:,x1:]=0; al=cv2.GaussianBlur(m.astype('float32'),(0,0),.8)[:,:,None]; al[:,x1:]=0; h,W=m.shape; y=np.linspace(0,1,h)[:,None,None]*1.6; c=np.array(verh)*(1-np.clip(y,0,1))+np.array(niz)*np.clip(y,0,1); c=np.repeat(c,W,1)
    if lampa: Y,X=np.mgrid[0:h,0:W]; g=np.exp(-((X-lampa[0])**2+(Y-lampa[1])**2)/lampa[2]**2)[:,:,None]; c=c*(1-g*lampa[4])+np.array(lampa[3])*g*lampa[4]
    c+=np.random.default_rng(1).normal(0,.8,(h,W,1)); return Image.fromarray(np.clip(a*(1-al)+c*al,0,255).astype('uint8'))
def get_up():
    k=1.5; im=op('gg1/u6/da_get_up.webp'); im=im.crop((5,3,im.width-3,im.height-3)); im=stena(im,(233,214,190),(240,222,196),167,176,lampa=(40,120,120,(255,238,196),.8))
    im=up(im,k); q=lambda x,y:(x*k,y*k); im=ciferblat(im,q(108.4,235.2),q(37.3,-1),q(1,43.4),7,0,(246,243,240)); save(im,'gg1/u6/da_get_up_v2.webp')
def go_to_bed():
    im=op('gg1/u6/da_go_to_bed.webp'); im=im.crop((3,4,im.width-2,im.height-2)); im=stena(im,(70,66,138),(96,84,150),157,232,lampa=(18,185,95,(236,190,130),.85)); save(up(im,1.5),'gg1/u6/da_go_to_bed_v2.webp')
def routine():  # на готовой сетке меняем только два кадра: «встаю» и «ложусь»
    S=op('gg1/u6/routine_icons.webp')
    for p,(x0,y0,x1,y1) in (('da_get_up_v2',(68,68,474,474)),('da_go_to_bed_v2',(1012,538,1418,948))): S.paste('white',(x0,y0,x1,y1)); S.paste(op(f'gg1/u6/{p}.webp').resize((396,398),L),(x0+4,y0+5))
    save(S,'gg1/u6/routine_icons_v2.webp')
def late_clock():
    k=1.5; im=op('gg1/u6/obj_late_clock.webp'); m=np.zeros((im.height,im.width),bool); m[95:117,183:200]=1; im=up(inpaint(im,m,5),k); l=Image.new('RGBA',(400,300),(0,0,0,0)); ImageDraw.Draw(l).text((200,150),'12',font=F(150),fill=(30,28,30,255),anchor='mm')
    l=l.resize((round(400*.155),round(300*.175)),L).rotate(-5,expand=True,resample=Image.BICUBIC); o=im.convert('RGBA'); o.alpha_composite(l,(round(191.5*k-l.width/2),round(107*k-l.height/2))); save(pole(o.convert('RGB'),.06),'gg1/u6/obj_late_clock_v2.webp')
# ---------- стрелки
def toes():
    k=1.5; im=up(op('gg1/u4/body_toes.webp'),k); a=np.asarray(im).astype(int); s=((a[:,:,0]-a[:,:,2])>22).astype('uint8'); n,lab,st,_=cv2.connectedComponentsWithStats(s); m=(lab==1+st[1:,4].argmax()).astype('uint8')
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),'uint8')); al=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3),'uint8')).astype('float32'),(0,0),1)[:,:,None]; im=Image.fromarray(np.clip(a*al+255*(1-al),0,255).astype('uint8'))
    px,py=110,120; S=Image.new('RGB',(im.width+2*px,im.height+py),'white'); S.paste(im,(px,py)); T=[((178,12),(16,-60)),((128,41),(-6,-62)),((90,62),(-24,-60)),((60,88),(-40,-52)),((23,126),(-60,-28))]
    S=ss(S,lambda d,q:[strelka(d,q,(px+x*k+u*1.35,py+y*k+v*1.35),(px+x*k+u*.06,py+y*k+v*.06),9,16) for (x,y),(u,v) in T]); save(S,'gg1/u4/body_toes_v2.webp')
def shoes():
    a=up(op('gg1/u2/adj_new_old.webp'),1.25); W,H=a.width,a.height; b=[bbox(a.crop((0,0,W//2,H)),240),bbox(a.crop((W//2,0,W,H)),240)]
    for i,n in enumerate(('new','old')):
        S=Image.new('RGB',(W+60,H+190),'white'); S.paste(a,(30,160)); x=30+(W//2 if i else 0)+(b[i][0]+b[i][2])//2; y=160+b[i][1]-14; save(ss(S,lambda d,k:strelka(d,k,(x,y-120),(x,y),18,34)),f'gg1/u2/adj_{n}_v2.webp')
# ---------- обрезка и чистка
def crops():
    im=op('gg1/u3/kids_room_two_beds.webp'); save(up(im.crop((48,34,858,645)),1.4),'gg1/u3/kids_room_two_beds_v2.webp')
    im=op('gg1/u3/two_living_rooms.webp'); im=im.crop((8,8,im.width-6,im.height-4)); save(up(im,1.5),'gg1/u3/two_living_rooms_v2.webp')
    im=op('gg1/u3/bedroom_rocket.webp'); save(up(im.crop((1,2,361,357)),1.5),'gg1/u3/bedroom_rocket_v2.webp')
    im=op('gg1/u4/girl_jumping.webp'); save(pole(trim(im.crop((0,0,400,600)),240)),'gg1/u4/girl_jumping_v2.webp')
    im=op('gg1/u3/furn_lamp.webp'); save(pole(trim(im.crop((60,110,420,im.height)),240)),'gg1/u3/furn_lamp_v2.webp')
    im=op('gg1/u5/verb_climb.webp'); im=im.crop((20,20,470,615)); save(pole(trim(im,235),.06),'gg1/u5/verb_climb_v2.webp')
    im=op('gg1/u5/verbs_objects.webp'); ImageDraw.Draw(im).rectangle((205,85,241,137),fill='white'); ImageDraw.Draw(im).rectangle((225,112,246,137),fill='white'); save(im,'gg1/u5/verbs_objects_v2.webp')
    im=op('gg1/u1/comic_jill_1.webp'); m=np.zeros((im.height,im.width),bool); m[86:106,232:248]=1; save(inpaint(im,m,4),'gg1/u1/comic_jill_1_v2.webp')
def run():
    im=op('gg1/u5/verb_run.webp').crop((41,41,718,718)); a=np.asarray(im).astype('float32'); f=(a.min(2)<215)|((a.max(2)-a.min(2))>26); f=cv2.dilate(cv2.morphologyEx(f.astype('uint8'),cv2.MORPH_CLOSE,np.ones((15,15),'uint8')),np.ones((13,13),'uint8')); m=(1-f).astype('float32'); s=45
    b=cv2.GaussianBlur(a*m[:,:,None],(0,0),s)/np.maximum(cv2.GaussianBlur(m,(0,0),s),1e-3)[:,:,None]; o=np.clip(a/b*257,0,255); e=cv2.GaussianBlur(m,(0,0),3)[:,:,None]; o=o*(1-e)+255*e; im=Image.fromarray(o.astype('uint8')); save(pole(trim(im,240)),'gg1/u5/verb_run_v2.webp')
def scenes():
    im=op('gg1/u5/suggestion_scenes.webp'); B=[(7,11,244,226),(6,248,244,464),(10,485,247,699)]; w,h=356,322; S=Image.new('RGB',(3*w+80,h+80),'white')
    for i,b in enumerate(B): S.paste(im.crop(b).resize((w,h),L).filter(ImageFilter.UnsharpMask(1.5,60,2)),(20+i*(w+20),62))
    def f(d,k):
        for i in range(3): x=20+i*(w+20)+w/2; d.ellipse(((x-25)*k,5*k,(x+25)*k,55*k),fill=(52,106,196)); d.text((x*k,30*k),str(i+1),font=F(30*k),fill='white',anchor='mm')
    save(ss(S,f),'gg1/u5/suggestion_scenes_v2.webp')
def plane():
    im=op('gg1/u3/plane_house.webp'); a=np.asarray(im).astype(int); P=poly(im.size,[(540,232),(692,196),(692,222),(540,262)]); m=P&(a.min(2)>105)&((a[:,:,0]-a[:,:,2])<125); m=cv2.dilate(m.astype('uint8'),np.ones((5,5),'uint8'))&P.astype('uint8'); save(inpaint(im,m,4),'gg1/u3/plane_house_v2.webp')
def living():
    im=op('gg1/u3/prepositions_living_room.webp'); a=np.asarray(im).copy(); a[368:388,536:556]=np.where((a[368:388,536:556].min(2)<232)[:,:,None],250,a[368:388,536:556]); im=Image.fromarray(a); m=np.zeros(a.shape[:2],bool); m[369:386,538:554]=1; im=inpaint(im,m,3); save(up(im.crop((14,75,889,582)),1.4),'gg1/u3/prepositions_living_room_v2.webp')
# ---------- пересборка
def icons():  # hotspot 2 ДЗ6: сетка 3x2, точка под каждым предметом
    P=['clothes_trainers','gadget_backpack','gadget_mountain_bike','clothes_hoodie','gadget_mobile_phone','gadget_games_console']; S=Image.new('RGB',(1200,920),'white')
    def f(d,k):
        for i in range(6): x,y=i%3*400,i//3*460; d.rounded_rectangle(((x+12)*k,(y+12)*k,(x+388)*k,(y+448)*k),26*k,outline=(205,210,230),width=3*k)
    S=ss(S,f,2)
    for i,p in enumerate(P): im=fit(trim(op(f'gg1/u2/{p}.webp')),310,265); put(S,im,i%3*400+200,i//3*460+165)
    save(S,'gg1/u2/icons_favourite_things_v2.webp'); return [(round((i%3*400+200)/12,1),round((i//3*460+378)/9.2,1)) for i in range(6)]
TREE={'Ruth':(112,440),'Alan':(328,440),'David':(600,440),'Helen':(872,440),'Rob':(1088,440),'Mark':(220,170),'Steven':(880,170),'Holly':(1080,170),'Nick':(495,730),'Mary':(705,730)}
def tree():  # семейное древо Марка: родство как на скане, точки - над табличками
    S=Image.new('RGB',(1200,860),'white')
    def f(d,k):
        for x,y,r in ((130,150,120),(250,130,130),(330,230,120),(110,330,120),(230,380,150),(360,400,110),(520,330,110),(600,280,130),(690,340,110),(600,420,120),(850,140,130),(980,110,130),(1090,170,110),(840,300,120),(1000,330,140),(1110,380,90),(940,420,120)): d.ellipse(((x-r)*k,(y-r)*k,(x+r)*k,(y+r)*k),fill=(214,236,196))
        br=(150,104,72)
        def vetka(p,w0,w1):
            for i in range(121):
                t=i/120; q=[(1-t)**3*p[0][j]+3*(1-t)**2*t*p[1][j]+3*(1-t)*t*t*p[2][j]+t**3*p[3][j] for j in (0,1)]; w=(w0+(w1-w0)*t)/2; d.ellipse(((q[0]-w)*k,(q[1]-w)*k,(q[0]+w)*k,(q[1]+w)*k),fill=br)
        d.polygon([(a*k,b*k) for a,b in ((455,860),(500,800),(520,640),(680,640),(700,800),(745,860))],fill=br)
        vetka([(560,690),(520,540),(260,600),(220,440)],80,34); vetka([(640,690),(680,540),(940,600),(980,440)],80,34); vetka([(600,690),(600,620),(600,540),(600,460)],84,40)
        vetka([(220,440),(220,350),(222,280),(220,180)],32,20); vetka([(980,440),(980,330),(890,330),(880,180)],30,20); vetka([(980,440),(980,330),(1070,330),(1080,180)],30,20)
        for x,y in ((220,440),(980,440),(600,730)): d.line([((x-10)*k,y*k),((x+10)*k,y*k)],fill='white',width=8*k); d.line([(x*k,(y-10)*k),(x*k,(y+10)*k)],fill='white',width=8*k)
        for n,(x,y) in TREE.items(): d.rounded_rectangle(((x-88)*k,(y-35)*k,(x+88)*k,(y+35)*k),20*k,fill=(255,205,70) if n=='Mark' else (74,144,82),outline='white',width=5*k); d.text((x*k,y*k),n,font=F(36*k),fill=DARK if n=='Mark' else 'white',anchor='mm')
    save(ss(S,f,3),'gg1/u1/tree_mark_v2.webp'); return {n:(round(x/12,1),round((y-82)/8.6,1)) for n,(x,y) in TREE.items()}
def avatar(p,box,D):
    im=op(p).crop(box).resize((D,D),L); m=Image.new('L',(D*4,D*4),0); ImageDraw.Draw(m).ellipse((0,0,D*4-1,D*4-1),fill=255); return im,m.resize((D,D),L)
AV={'Oliver':('shared/gg/hello_wave_boy.webp',(250,40,590,380),(222,234,250)),'Sarah':('shared/gg/hello_girl_wave.webp',(155,40,405,290),(252,228,236)),
    'Nick':('shared/gg/hello_teen_wave.webp',(165,15,425,275),(222,234,250)),'Molly':('shared/gg/hello_girl_laptop.webp',(375,45,625,295),(252,228,236))}
def znak(d,k,x,y,ok,r=30):
    d.ellipse(((x-r-4)*k,(y-r-4)*k,(x+r+4)*k,(y+r+4)*k),fill='white'); d.ellipse(((x-r)*k,(y-r)*k,(x+r)*k,(y+r)*k),fill=(38,160,74) if ok else (214,44,44)); w=int(r*.27*k); s=r*.45
    for a,b in (((-s,0),(-s*.2,s*.8)),((-s*.2,s*.8),(s*1.1,-s*.75))) if ok else (((-s,-s),(s,s)),((s,-s),(-s,s))):
        d.line([((x+a[0])*k,(y+a[1])*k),((x+b[0])*k,(y+b[1])*k)],fill='white',width=w)
        for q in (a,b): d.ellipse(((x+q[0])*k-w/2,(y+q[1])*k-w/2,(x+q[0])*k+w/2,(y+q[1])*k+w/2),fill='white')
def panel(name):
    rb='gg1/u5/obj_rollerblades.webp'; rb=rb if os.path.exists(M+rb) else 'gg1/u8/sport_roller_skating.webp'
    I={'Oliver':[('gg1/u6/obj_computer_games.webp',1),('gg1/u5/obj_drum_kit.webp',1),('gg1/u6/md_basketball.webp',0),(rb,1),('gg1/u5/verb_skateboard.webp',0),('gg1/u5/verb_sing.webp',0),('gg2/u4/climbing.webp',1)],
       'Sarah':[('gg1/u5/verb_write.webp',1),('gg1/u5/coll_ride_bike.webp',0),('gg2/u1/paints.webp',0),('gg1/u8/sport_swimming.webp',1),('gg1/u6/md_ballet.webp',0),('gg1/u8/sport_tennis.webp',1)]}[name]
    W,H=860,1000 if 0 else 640; c=AV[name][2]; S=Image.new('RGB',(W,H),'white'); n=len(I); cols=4; cw=205; ch=300
    cell=[(0,0)]+[(i%cols,i//cols) for i in range(1,8)]; pos=cell[1:1+n] if n==7 else [(1,0),(2,0),(3,0),(0.5,1),(1.5,1),(2.5,1)]
    def f(d,k):
        d.rounded_rectangle((5*k,5*k,(W-5)*k,(H-5)*k),36*k,fill=c)
        for (x,y) in pos: X,Y=20+x*cw,20+y*ch; d.rounded_rectangle(((X+6)*k,(Y+6)*k,(X+cw-6)*k,(Y+ch-6)*k),22*k,fill='white')
    S=ss(S,f,2); a,m=avatar(*AV[name][:2],188); S.paste(a,(20+(cw-188)//2,28),m)
    for (p,ok),(x,y) in zip(I,pos): im=fit(trim(op(p)),cw-34,ch-116); put(S,im,int(20+x*cw+cw/2),int(20+y*ch+28+(ch-116)/2))
    def g(d,k):
        d.text(((20+cw/2)*k,262*k),name,font=F(42*k),fill=DARK,anchor='mm')
        for (p,ok),(x,y) in zip(I,pos): znak(d,k,20+x*cw+cw/2,20+y*ch+ch-52,ok,31)
    return ss(S,g,3)
def oliver():
    a,b=panel('Oliver'),panel('Sarah'); save(a,'gg1/u5/can_oliver.webp'); save(b,'gg1/u5/can_sarah.webp'); S=Image.new('RGB',(860,1300),'white'); S.paste(a,(0,0)); S.paste(b,(0,660)); save(S,'gg1/u5/oliver_sarah_v2.webp')
def venn():
    W,H=1200,760; cy=390; r=322; A,B=(440,cy),(760,cy); S=Image.new('RGB',(W,H),'white')
    for c,col in ((A,(214,230,252)),(B,(253,224,234))):
        l=Image.new('RGB',(W,H),'white'); l=ss(l,lambda d,k:d.ellipse(((c[0]-r)*k,(c[1]-r)*k,(c[0]+r)*k,(c[1]+r)*k),fill=col),3); S=ImageChops.multiply(S,l)
    S=ss(S,lambda d,k:[d.ellipse(((c[0]-r)*k,(c[1]-r)*k,(c[0]+r)*k,(c[1]+r)*k),outline=o,width=5*k) for c,o in ((A,(70,120,205)),(B,(214,80,130)))],3)
    for p,x,y,w,h in (('gg1/u5/obj_guitar.webp',325,215,160,180),('gg1/u5/verb_skateboard.webp',255,395,215,130),('gg1/u2/gadget_games_console.webp',335,560,185,135),('gg1/u2/gadget_mobile_phone.webp',600,215,90,165),('gg1/u0/obj_book.webp',600,400,155,140),('gg1/u2/clothes_cap.webp',600,560,130,110),('gg1/u2/gadget_mountain_bike.webp',875,215,185,165),('gg1/u2/gadget_backpack.webp',965,400,145,160),('gg1/u2/gadget_laptop.webp',800,400,0,0),('gg1/u2/gadget_laptop.webp',865,575,185,135)):
        if w: put(S,fit(trim(op(p)),w,h),x,y)
    for n,x in (('Nick',88),('Molly',1112)): a,m=avatar(*AV[n][:2],160); S.paste(a,(x-80,18),m)
    save(ss(S,lambda d,k:[d.text((x*k,204*k),n,font=F(38*k),fill=DARK,anchor='mm') for n,x in (('Nick',88),('Molly',1112))],3),'gg1/u4/venn_have_got_v2.webp')
def snow():
    c=up(op('gg1/u8/weather_cloudy.webp'),1.5); W,H=c.size; q=lambda P:[(x*W/1164,y*H/993) for x,y in P]; P=poly(c.size,q([(0,0),(1164,0),(1164,600),(900,650),(800,672),(560,712),(440,690),(425,640),(395,635),(318,612),(300,560),(245,530),(165,556),(150,530),(0,480)]))
    a=np.asarray(c).astype('float32'); m=((a.min(2)<247)&P).astype('uint8'); m=cv2.copyMakeBorder(m,2,2,2,2,cv2.BORDER_CONSTANT); f=m.copy(); cv2.floodFill(f,None,(0,0),2); m=(f!=2).astype('uint8')[2:-2,2:-2]; m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7),'uint8')); n,lab,st,_=cv2.connectedComponentsWithStats(m); m=(lab==1+st[1:,4].argmax()).astype('uint8'); m=cv2.erode(m,np.ones((3,3),'uint8'))
    g=cv2.copyMakeBorder(m[14:-6,12:-12],14,6,12,12,cv2.BORDER_CONSTANT); g=cv2.GaussianBlur(g.astype('float32'),(0,0),5); al=(cv2.GaussianBlur(m.astype('float32'),(0,0),1.1)*np.clip(g*2.6-.2,0,1))[:,:,None]; t=np.clip((a.mean(2,keepdims=True)-120)/130,0,1)**1.5; dk=np.array([74,90,122])*(1-t)+np.array([168,186,214])*t; S=Image.new('RGB',(700,680),'white'); x,y=(700-W)//2,20; b=np.asarray(S.crop((x,y,x+W,y+H))).astype('float32')
    S.paste(Image.fromarray((b*(1-al)+dk*al).clip(0,255).astype('uint8')),(x,y))
    def f(d,k):
        P=[(110,370,30),(225,420,34),(345,440,30),(465,415,34),(585,370,30),(150,475,24),(290,515,30),(410,520,26),(530,490,30),(75,440,20),(625,455,22)]
        for x,y,r in P:
            for w,c in ((int(r*.34),(34,104,190)),(int(r*.17),(150,210,250))):
                for i in range(6):
                    t=math.radians(i*60+x%17); q=lambda s,e=0:(x+math.cos(t+e)*r*s,y+math.sin(t+e)*r*s); L_=[(q(0),q(1))]
                    for s in (.48,.74): b=q(s); L_+=[(b,(b[0]+math.cos(t+j)*r*.30,b[1]+math.sin(t+j)*r*.30)) for j in (.9,-.9)]
                    for A,B in L_:
                        d.line([(A[0]*k,A[1]*k),(B[0]*k,B[1]*k)],fill=c,width=max(1,w*k//2))
                        for Q in (A,B): e=w*k/4; d.ellipse((Q[0]*k-e,Q[1]*k-e,Q[0]*k+e,Q[1]*k+e),fill=c)
    S=ss(S,f,4); y=np.mgrid[0:680,0:700].astype('float32'); X=y[1]; Y=y[0]; o=np.asarray(S).astype('float32')
    top=np.minimum.reduce([632-np.sqrt(np.clip(1-((X-cx)/w)**2,0,1))*h for cx,w,h in ((200,150,46),(370,190,72),(535,130,42))]); al=np.clip((Y-top),0,1)*np.clip(645-Y+np.clip((np.abs(X-360)-250)*-.02,-6,8),0,1)*((top<631.5))
    t=np.clip((Y-top)/70,0,1)[:,:,None]; sn=np.array([226,242,255])*(1-t)+np.array([128,178,226])*t; o=o*(1-al[:,:,None])+sn*al[:,:,None]; save(pole(trim(Image.fromarray(o.clip(0,255).astype('uint8')),245)),'gg1/u8/weather_snowy_v2.webp')
def predlogi():
    for k in ('on','under','in','behind','next_to','in_front_of'):
        im=Image.open(f'{KESH}/r_{k}.png').convert('RGB'); q=np.asarray(im).astype(int); ys,xs=np.where(q.max(2)-q.min(2)>40); cx,cy=(xs.min()+xs.max())//2,(ys.min()+ys.max())//2; r=300; g=np.minimum(np.arange(im.width),np.arange(im.width)[::-1])/15.; g=np.minimum(np.clip(g,0,1)[None],np.clip(g,0,1)[:,None])[:,:,None]; im=Image.fromarray((255-(255-np.asarray(im).astype('float32'))*g).astype('uint8')); o=Image.new('RGB',(2*r,2*r),'white'); o.paste(im,(r-cx,r-cy)); a=np.asarray(o).astype('float32'); n=2*r
        e=np.minimum(np.arange(n),np.arange(n)[::-1])/40.; e=np.minimum(np.clip(e,0,1)[None],np.clip(e,0,1)[:,None])[:,:,None]; save(up(Image.fromarray((255-(255-a)*e).astype('uint8')),1.3),f'gg1/u3/prep_{k}_v2.webp',92)
def drum(): im=Image.open(KESH+'/r_drum.png').convert('RGB'); save(pole(trim(im,225),.06),'gg1/u5/obj_drum_kit.webp',92)
def senses():
    p='gg1/u4/body_nose_v2.webp'
    if not os.path.exists(M+p): print('senses: ждёт',p); return
    S=Image.new('RGB',(620,1200),'white'); P=['gg1/u4/body_eyes.webp','gg1/u4/body_ears.webp',p]
    for i,q in enumerate(P): put(S,fit(trim(op(q)),440,340),380,200+i*400)
    save(ss(S,lambda d,k:[d.text((70*k,(200+i*400)*k),str(i+1),font=F(64*k),fill=DARK,anchor='mm') for i in range(3)],2),'gg1/u5/senses_icons_v2.webp')
VSE=[bed_early,get_up,go_to_bed,routine,late_clock,toes,shoes,crops,run,scenes,plane,living,icons,tree,venn,snow,predlogi,drum,oliver,senses]
if __name__=='__main__':
    want=sys.argv[1:]
    if not want or {'predlogi','drum'}&set(want): import skript_gg1_3d as T; T.vse(KESH)
    for f in VSE:
        if not want or f.__name__ in want: r=f(); r and print(r)
