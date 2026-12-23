"""Этап 11, Wow Dragon 1: правки картинок без генерации.
python3 skript_wow-dragon-1.py [куда]        - всё, что собирается из готовых картинок курса
python3 skript_wow-dragon-1.py posle [куда]  - второй заход: то, что собирается из новых картинок генератора
(они должны уже лежать в media/wow-dragon-1/new/: berries_red, bike3_pink, swing_flat, dragon_writing - см. jobs_wow-dragon-1.py)
По умолчанию кладёт в media/. Исходники берёт из media/ репозитория, старые файлы не трогает."""
import sys,os,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../media'); W='wow-dragon-1/'
A=[a for a in sys.argv[1:] if a!='posle']; POSLE='posle' in sys.argv; OUT=A[0] if A else R
cv2.setNumThreads(2); L=Image.LANCZOS; TEN=(75,45,108)
def op(p): return Image.open(f'{R}/{W}{p}.webp').convert('RGBA')
def leg(h): return op('legacy/'+h)
def bbox(i): a=np.array(i)[:,:,3]; y,x=np.where(a>24); return x.min(),y.min(),x.max()+1,y.max()+1
def rez(i): return i.crop(bbox(i))
def scale(i,k):                      # с умноженной альфой, чтобы не было каймы
    a=np.array(i).astype(np.float32); al=a[:,:,3:]/255; a[:,:,:3]*=al; s=(max(1,round(i.width*k)),max(1,round(i.height*k)))
    b=np.dstack([np.array(Image.fromarray(a[:,:,c],'F').resize(s,L)) for c in range(4)]); al=np.clip(b[:,:,3:],0,255); b[:,:,:3]/=np.maximum(al/255,1e-3); b[:,:,3:]=al
    return Image.fromarray(np.clip(b+.5,0,255).astype(np.uint8),'RGBA')
def pole(i,f=.08,belyi=False):       # обрезать по предмету и дать поле от большей стороны
    i=rez(i); m=round(max(i.size)*f); c=Image.new('RGBA',(i.width+2*m,i.height+2*m),(255,255,255,255 if belyi else 0)); c.alpha_composite(i,(m,m)); return c
def save(i,p,rgb=False):
    f=f'{OUT}/{W}{p}.webp'; os.makedirs(os.path.dirname(f),exist_ok=True)
    if rgb: b=Image.new('RGBA',i.size,'white'); b.alpha_composite(i); i=b.convert('RGB')
    i.save(f,'WEBP',quality=90,method=4,exact=False); print(p,i.size,i.mode)
def lum(a): return a[:,:,0]*.299+a[:,:,1]*.587+a[:,:,2]*.114
def gladko(i,k=1.5,r=0):             # увеличить и сгладить зубчатый край; r - срезать шипы и полоски уже 2r
    a=np.array(i); al=a[:,:,3]; m=(al>100).astype(np.uint8)
    if r: m=cv2.morphologyEx(cv2.copyMakeBorder(m,9,9,9,9,cv2.BORDER_CONSTANT),cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,)*2))[9:-9,9:-9]
    core=cv2.erode(m,np.ones((3,3),np.uint8)); _,lab=cv2.distanceTransformWithLabels(1-core,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL); q=np.zeros((lab.max()+1,3),np.uint8); q[lab[core>0]]=a[core>0][:,:3]; rgb=q[lab]   # цвет наружу от контура
    s=(round(i.width*k),round(i.height*k)); rgb=np.array(Image.fromarray(rgb).resize(s,L)); w=cv2.resize(m.astype(np.float32),s,interpolation=cv2.INTER_CUBIC)
    w=cv2.GaussianBlur(w,(0,0),1.1*k); w=np.clip((w-.5)*3.2+.5,0,1); return Image.fromarray(np.dstack([rgb,(w*255+.5).astype(np.uint8)]),'RGBA')
def krasim(i,h0,h1,smin,pts,otkr=2,rasshir=3,lmin=45):
    """Перекраска по яркости. Пятна тона h0..h1 (0-180) с насыщенностью от smin, без тонких каёмок (otkr), чуть расширенные до контура (rasshir) -> шкала pts [(яркость,(r,g,b)),…]"""
    a=np.array(i).astype(np.float32); hsv=cv2.cvtColor(a[:,:,:3].astype(np.uint8),cv2.COLOR_RGB2HSV); h,s=hsv[:,:,0],hsv[:,:,1]; l=lum(a); e=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,)*2)
    m=(((h>=h0)&(h<=h1) if h0<=h1 else (h>=h0)|(h<=h1))&(s>=smin)&(l>lmin)&(a[:,:,3]>100)).astype(np.uint8)
    if otkr: m=cv2.morphologyEx(m,cv2.MORPH_OPEN,e(otkr))
    w=cv2.GaussianBlur(cv2.dilate(m,e(rasshir)).astype(np.float32),(0,0),.8) if rasshir else m.astype(np.float32)
    x=[p[0] for p in pts]; new=np.dstack([np.interp(l,x,[p[1][c] for p in pts]) for c in range(3)])
    a[:,:,:3]=a[:,:,:3]*(1-w[...,None])+new*w[...,None]; return Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA')
def ten(i):                          # тень: та же форма и тот же холст, что у предмета
    a=np.array(i); o=np.zeros_like(a); o[:,:,:3]=TEN; al=a[:,:,3]
    n,lab,st,_=cv2.connectedComponentsWithStats((al<128).astype(np.uint8)); k=al.copy()
    for j in range(1,n):             # мелкие дырочки внутри залить
        if st[j,4]<60: k[lab==j]=255
    o[:,:,3]=k; return Image.fromarray(o,'RGBA')
def bez_belogo(i,por=22):            # белый фон от краёв -> прозрачный, край мягкий
    a=np.array(i.convert('RGB')).astype(np.int32); d=255-a.min(2); m=(d<=por).astype(np.uint8); n,lab=cv2.connectedComponents(m,connectivity=4)
    e=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]); e.discard(0); bg=np.isin(lab,list(e))&(m>0)
    near=cv2.dilate(bg.astype(np.uint8),np.ones((3,3),np.uint8))>0; al=np.full(d.shape,255,np.float32); al[bg]=0
    r=near&~bg; al[r]=np.clip(d[r]/200*255,30,255); o=np.dstack([a.astype(np.float32),al]); q=al[r][:,None]/255
    o[r,:3]=np.clip((o[r,:3]-255*(1-q))/q,0,255); return Image.fromarray(o.astype(np.uint8),'RGBA')
def chisto(i,zazor=3):               # стереть бледные следы вокруг предмета на белом фоне
    a=np.array(i.convert('RGB')); d=255-a.min(2).astype(int); s=(d>24).astype(np.uint8); n,lab,st,_=cv2.connectedComponentsWithStats(s,connectivity=8)
    for j in range(1,n):
        if st[j,4]<12: s[lab==j]=0
    k=cv2.dilate(s,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*zazor+1,)*2)); f=np.pad(k,1); n,lab=cv2.connectedComponents((f==0).astype(np.uint8),connectivity=4)
    v=(lab==lab[0,0])[1:-1,1:-1]; a[v]=255; y,x=np.where(~v); m=zazor; a=a[y.min()+m:y.max()+1-m,x.min()+m:x.max()+1-m]; return Image.fromarray(a).convert('RGBA')
def pole_b(i,f=.08): m=round(max(i.size)*f); c=Image.new('RGBA',(i.width+2*m,i.height+2*m),'white'); c.paste(i,(m,m)); return c

def blik(p):                         # розовый блик красной ягоды -> белый
    i=op(p); a=np.array(i).astype(np.float32); r,g,b=a[...,0],a[...,1],a[...,2]; mn=np.minimum(g,b); w=np.clip((np.minimum(r-g,r-b)-3)/8,0,1)*(mn>125)*(np.abs(g-b)<45); w=cv2.GaussianBlur(w.astype(np.float32),(0,0),1.5)[...,None]
    a[...,:3]=a[...,:3]*(1-w)+np.repeat(a[...,:3].max(2,keepdims=True),3,2)*w; save(Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA'),p)
def odezhda():
    y=gladko(leg('86aaa305e7e0'))      # зелёная юбка -> фиолетовая и жёлтая
    fi=pole(krasim(y,30,62,25,[(30,(58,28,120)),(95,(112,60,190)),(125,(136,80,220)),(152,(163,107,240)),(175,(178,128,246)),(215,(215,190,252))],1,2))
    zh=pole(krasim(y,30,62,25,[(30,(60,28,90)),(70,(150,88,30)),(95,(214,140,0)),(125,(238,168,0)),(152,(255,202,24)),(175,(255,217,70)),(215,(255,238,150))],1,2))
    save(fi,'new/skirt_purple_flat'); save(zh,'new/skirt_yellow_flat'); save(ten(fi),'new/shadow_skirt_flat')
    q=np.array(leg('36a41a65e3a1')); q[160:204,156:165,3]=0   # светлая полоска между кедами
    kf=pole(gladko(Image.fromarray(q))); kz=krasim(kf,118,146,72,[(0,(20,10,60)),(38,(62,22,118)),(54,(140,80,40)),(70,(226,150,0)),(100,(252,190,10)),(118,(255,206,30)),(150,(255,224,100)),(200,(255,240,180))],2,3,56)
    save(kf,'new/shoes_purple_flat'); save(kz,'new/shoes_yellow_flat'); save(ten(kf),'new/shadow_shoes_flat')
    save(ten(leg('2942926f93f8')),'new/shadow_jeans_flat'); save(ten(leg('9ec75d9495d9')),'new/shadow_doll_flat')
def bez_svech(i):                    # на счёт «1» торт без трёх свечей: иначе считают свечи
    a=np.array(i.convert('RGBA')); m=a[:,:,3]>128; X=[*range(118,138,4),*range(200,248,4),*range(312,358,4),*range(424,444,4)]
    top=[int(np.where(m[:,x])[0].min()) for x in X]; k=np.polyfit(X,top,2); xs=np.arange(128,442); ys=np.polyval(k,xs); z=4
    o=Image.fromarray(a); w=np.array(o)
    for x,y in zip(xs,ys): w[:int(y)+3,x]=0
    for x0,x1 in ((134,202),(243,313),(356,424)):
        for x in range(x0,x1): y=int(np.polyval(k,x)); p=(x-x0)/(x1-x0); w[y+4:244,x]=(np.median(w[y+22:235,x0-3],0)*(1-p)+np.median(w[y+22:235,x1+3],0)*p).astype(np.uint8)
    S=Image.new('RGBA',(i.width*z,i.height*z),(0,0,0,0)); P=[(x*z,(y+4.5)*z) for x,y in list(zip(xs,ys))[::12]+[(xs[-1],ys[-1])]]
    ImageDraw.Draw(S).line(P,fill=(66,0,110,255),width=9*z,joint='curve'); w=Image.fromarray(w); w.alpha_composite(S.resize(i.size,L)); return rez(w)
def schet():
    m=Image.open(f'{R}/{W}new/strip_hw48_monetki.webp').convert('RGB').crop((0,0,400,400)); m=rez(bez_belogo(m)); w,h=m.size; S=860; c=S//2; q=212; print('moneta',m.size)
    for n,P in {1:[(0,0)],2:[(-158,0),(158,0)],3:[(0,-150),(-172,148),(172,148)],4:[(-168,-168),(168,-168),(-168,168),(168,168)],5:[(-q-5,-q-5),(q+5,-q-5),(0,0),(-q-5,q+5),(q+5,q+5)]}.items():
        i=Image.new('RGBA',(S,S),(255,255,255,0)); [i.alpha_composite(m,(c+x-w//2,c+y-h//2)) for x,y in P]; save(i,f'new/coins_{n}')
    for p,h,n,k in (('cake_1','1e3e76ee3d2a',1,1.4),('pizza_2','d2e240a287ad',2,1),('ice_cream_3','99f3b66a33c4',3,1)):
        f=rez(gladko(leg(h),k)); g=round(f.width*.1); i=Image.new('RGBA',(f.width*n+g*(n-1),f.height),(255,255,255,0)); [i.alpha_composite(f,(j*(f.width+g),0)) for j in range(n)]; i=pole(i,.05); save(pole(bez_svech(i),.05) if n==1 else i,'new/count_'+p)
    z=4; i=Image.new('RGBA',(760*z,)*2,(75,15,150,0)); d=ImageDraw.Draw(i); o=(75,15,150,255); f=lambda *v:[c*z for c in v]   # фигуры чертим теми же цветами
    d.line([c*z for c in (205,62,50,338,360,338,205,62,50,338)],fill=o,width=12*z,joint='curve'); d.polygon(f(205,62,50,338,360,338),fill=(255,133,56,255),outline=o,width=10*z)
    for x,y in ((560,205),(205,560)): d.ellipse(f(x-152,y-152,x+152,y+152),fill=(255,148,198,255),outline=o,width=11*z)
    d.rounded_rectangle(f(418,418,702,702),14*z,fill=(120,203,90,255),outline=o,width=11*z); save(i.resize((760,760),L),'new/shapes_robot_parts')
def bukvy():
    f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',480); i=Image.new('RGBA',(700,700),(89,49,160,0)); c=np.array(leg('8f7f025311dd')); c=tuple(int(v) for v in np.median(c[c[:,:,3]>250][:,:3],axis=0)); print('cvet',c)
    i=Image.new('RGBA',(700,700),c+(0,)); d=ImageDraw.Draw(i); d.text((120,40),'s',font=f,fill=c+(255,)); save(pole(i),'new/s_small_flat'); save(pole(op('new/u_small_flat')),'new/u_small_flat_v2')
def perekraska():
    save(pole(krasim(gladko(leg('a96cae00c9f7')),94,118,18,[(20,(70,10,50)),(70,(150,20,30)),(105,(190,30,38)),(150,(236,62,58)),(172,(246,84,74)),(200,(255,130,115)),(235,(255,205,195))],1,2)),'new/boat_red_flat')
    save(pole(krasim(gladko(leg('1beafdae5f10')),5,24,110,[(20,(50,20,110)),(60,(70,30,140)),(100,(118,66,200)),(140,(145,85,225)),(160,(166,108,242)),(185,(185,135,248)),(225,(220,200,254))],2,4)),'new/glasses_purple_flat')
    # белая собака: ухо и макушка - перекрашенные с коричневой (та же поза), остальное от прежней белой
    s=op('new/dog_brown'); b=np.array(krasim(s,3,30,8,[(20,(45,20,70)),(48,(70,45,100)),(72,(178,168,200)),(90,(222,216,235)),(108,(244,242,249)),(125,(253,252,254)),(200,(250,249,253)),(225,(255,255,255)),(255,(255,255,255))],0,1,40).convert('RGB'))
    v=np.array(op('new/dog_white').convert('RGB')); g=lambda x:cv2.cvtColor(x,cv2.COLOR_RGB2GRAY); c=g(np.array(s.convert('RGB')))[95:180,60:200]; _,z,_,(x,y)=cv2.minMaxLoc(cv2.matchTemplate(g(v),c,cv2.TM_CCOEFF_NORMED)); dx,dy=x-60,y-95; print('sobaka: sdvig',dx,dy,round(z,3))
    H,Wd=v.shape[:2]; bb=cv2.warpAffine(b,np.float32([[1,0,dx],[0,1,dy]]),(Wd,H),borderValue=(255,255,255)); k=np.zeros((H,Wd),np.float32); k[45:200,266:]=1; k[22:52,92:172]=1; k=cv2.GaussianBlur(k,(0,0),2)[...,None]
    save(pole_b(chisto(Image.fromarray((v*(1-k)+bb*k).astype(np.uint8)))),'new/dog_white_v2',True)
def sledy():
    for n in 'fish_yellow_3 cat_red cat_grey dragon_dont_have dragon_on_time mountain swing_slow rubber_band dog_black dog_brown cat_orange dragon_colour car_fast'.split(): save(pole_b(chisto(op('new/'+n)),.06),f'new/{n}_v2',True)
def polovinki(i,p,k=.5):             # две половинки одного холста, разрез по середине
    i=pole(i); x=round(i.width*k); save(i.crop((0,0,x,i.height)),f'new/half_{p}_l'); save(i.crop((x,0,i.width,i.height)),f'new/half_{p}_r')
def sborka():
    polovinki(gladko(leg('c42f4241078b')),'bus',.53); polovinki(gladko(leg('a96cae00c9f7')),'boat',.42)
    # микрофон из Wow Dragon 2: провод прочь, поставить прямо, контур как в курсе
    m=scale(bez_belogo(Image.open(f'{R}/wow-dragon-2/new/microphone.webp')),2); a=np.array(m); a[:,:,3][np.array(mik_provod(m.size))>0]=0; m=Image.fromarray(a).rotate(29,Image.BICUBIC,expand=True)
    a=np.array(m).astype(np.float32); hsv=cv2.cvtColor(a[:,:,:3].astype(np.uint8),cv2.COLOR_RGB2HSV); w=(np.clip((75-lum(a))/50,0,1)*np.clip((90-hsv[:,:,2].astype(np.float32))/40,0,1))[...,None]; a[:,:,:3]=a[:,:,:3]*(1-w)+np.array((62,22,112))*w
    n,lab,st,_=cv2.connectedComponentsWithStats((a[:,:,3]>40).astype(np.uint8)); a[:,:,3][lab!=st[1:,4].argmax()+1]=0; m=scale(rez(Image.fromarray(a.astype(np.uint8))),.68); polovinki(m,'microphone')
    # кот рядом с целой кроватью
    s=op('new/cat_next_to_bed'); a=np.array(bez_belogo(s)); P=[(0,480),(505,480),(505,585),(560,520),(600,495),(622,494),(645,540),(660,610),(662,665),(672,702),(706,726),(706,742),(701,762),(705,795),(692,817),(674,837),(652,870),(602,906),(608,960),(594,1010),(586,1060),(578,1112),(606,1127),(615,1160),(603,1187),(560,1230),(0,1330)]
    k=Image.new('L',(s.width*4,s.height*4),0); ImageDraw.Draw(k).polygon([(x,(y-480)+360) for x,y in P],fill=255); a[:,:,3]=np.minimum(a[:,:,3],np.array(k.resize(s.size,L))); kot=scale(rez(Image.fromarray(a)),1.35)
    kr=rez(gladko(leg('cfbf2b93f908'))); i=Image.new('RGBA',(kr.width+kot.width+10,kr.height+30),(255,255,255,0)); i.alpha_composite(kr,(kot.width-18,0)); i.alpha_composite(kot,(0,kr.height-kot.height-40)); save(pole(i,.07),'new/cat_next_to_bed_v2',True)
    # лес: срезанная верхушка - из целой картинки леса, масштаб и место те же
    s=op('new/forest_scene'); l=leg('30151bddbdc8'); b=Image.new('RGBA',l.size,'white'); b.alpha_composite(l); b=b.resize((round(l.width*2.8),round(l.height*2.8)),L); i=Image.new('RGBA',(1400,960),'white'); i.paste(b.crop((0,0,b.width,80)),(309,68)); i.paste(s.crop((0,4,1400,820)),(0,144)); save(i.resize((1050,720),L),'new/forest_scene_v2',True)
    # снег под домиком
    a=leg('bcb220b2e401'); v=np.array(leg('8de9e72067d9').resize(a.size,L))[:,:,3]; H,Wd=v.shape; z=4; sn=Image.new('RGB',(Wd*z,H*z),(244,248,254)); d=ImageDraw.Draw(sn)
    d.ellipse((-60*z,338*z,200*z,460*z),fill=(230,238,250)); d.ellipse((150*z,328*z,440*z,460*z),fill=(236,242,252)); sn=np.array(sn.resize((Wd,H),L)); q=np.array(a); yy=np.arange(H)[:,None]*np.ones((1,Wd))
    q[:,:,3][yy>=331]=0; low=yy>=300; al=q[:,:,3:]/255.*(v[...,None]/255. if 0 else 1); rgb=q[:,:,:3]*al+sn*(1-al); out=np.zeros((H,Wd,4)); out[:,:,:3]=np.where(low[...,None],rgb,q[:,:,:3]); out[:,:,3]=np.where(low,np.maximum(q[:,:,3],v),q[:,:,3])
    f=(v>128).astype(np.uint8); kr=(f-cv2.erode(f,np.ones((3,3),np.uint8))>0)&(yy>=318); out[kr,:3]=(178,184,206); save(Image.fromarray(out.astype(np.uint8),'RGBA'),'new/weather_snowy')
def mik_provod(s): # маска провода: всё ниже перехода ручки и правее неё внизу
    k=Image.new('L',s,0); x=s[0]/261; ImageDraw.Draw(k).polygon([(c*x,y*x) for c,y in ((0,312),(30,312),(38,320),(46,327),(54,331),(67,334),(88,330),(100,318),(120,285),(261,285),(261,463),(0,463))],fill=255); return k
def nov(p):                          # картинка генератора: белый фон прочь, если он есть
    i=op('new/'+p); return rez(bez_belogo(i) if np.array(i)[:,:,3].min()>250 else i)
def vpis(i,w,h): return scale(i,min(w/i.width,h/i.height))
def posle():
    # ягоды: синие, жёлтые, сцены «рядом с гнездом» и «горы»
    j=nov('berries_red'); q=(4,4)
    save(pole(krasim(j,170,8,90,[(20,(15,15,70)),(50,(22,50,140)),(85,(40,95,215)),(110,(70,130,240)),(150,(130,180,252)),(230,(225,238,255))],*q,35)),'new/berries_blue'); blik('new/berries_blue')
    save(pole(krasim(j,170,8,90,[(20,(70,40,10)),(50,(205,135,0)),(85,(255,200,20)),(110,(255,214,60)),(150,(255,228,130)),(230,(255,248,220))],*q,35)),'new/berries_yellow'); blik('new/berries_yellow')
    z=2; i=Image.new('RGBA',(1000*z,600*z),(255,255,255,0)); d=ImageDraw.Draw(i); d.ellipse([c*z for c in (60,430,940,575)],fill=(66,150,66,255)); d.ellipse([c*z for c in (75,436,925,552)],fill=(120,200,80,255)); i=i.resize((1000,600),L)
    g=vpis(rez(gladko(leg('1552108d4e89'))),470,400); b=vpis(j,330,360); i.alpha_composite(g,(465,505-g.height)); i.alpha_composite(b,(110,525-b.height)); import shutil; shutil.copy(f'{R}/wow-dragon-2/new/berry_next_to_nest.webp',f'{OUT}/{W}new/berry_next_to_nest.webp')   # второй круг: одна ягода у гнезда целиком нарисована Анной
    s=op('new/mountains_scene'); d=ImageDraw.Draw(s); d.polygon([(100,530),(250,530),(262,590),(290,612),(312,700),(312,780),(100,780)],fill='white')   # старые ягоды прочь, на их месте куст
    z=4; B=Image.new('RGBA',(200*z,212*z),(0,0,0,0)); d=ImageDraw.Draw(B); C=[(48,150,40),(115,92,70),(150,160,42)]
    for rr,c in ((7,(38,30,72,255)),(0,(108,190,58,255))):
        for x,y,q in C: d.ellipse([v*z for v in (x-q-rr,y-q-rr,x+q+rr,y+q+rr)],fill=c)
    m=B.copy(); d.polygon([v*z for v in (14,170,30,182,48,160,66,180,84,150,104,172,124,146,140,168,158,156,172,178,185,172,185,212,14,212)],fill=(72,155,60,255)); B=B.resize((200,212),L); q=np.array(B); w=np.array(m.resize((200,212),L)); q[:,:,3]=np.minimum(q[:,:,3],w[:,:,3]); q[191:,:,3]=0
    s.alpha_composite(Image.fromarray(q),(172,532)); b=vpis(j,235,250); s.alpha_composite(b,(72,775-b.height)); save(s,'new/mountains_scene_v2',True)
    # велосипеды: розовый -> зелёный с оранжевыми колёсами, он же со значком 👍
    v=nov('bike3_pink'); k=krasim(v,150,178,60,[(20,(20,60,30)),(60,(20,120,40)),(110,(60,185,50)),(145,(110,215,80)),(200,(190,240,170)),(240,(235,250,230))],1,2,30); k=krasim(k,90,118,60,[(20,(80,30,10)),(60,(200,90,10)),(120,(245,130,25)),(170,(255,165,70)),(230,(255,225,190))],1,2,30); save(pole(k),'new/bike3_green')
    z=op('new/hw71_triplet').crop((670,60,1000,372)); i=Image.new('RGBA',(1051,759),(255,255,255,0)); b=vpis(rez(k),640,430); i.alpha_composite(b,(60,700-b.height)); i.alpha_composite(z,(700,60)); save(i,'new/hw71_triplet_v2')
    # качели: две, три и половинки
    c=nov('swing_flat'); polovinki(vpis(c,560,520),'swing')
    for n in (2,3): b=vpis(c,440 if n==2 else 380,400); g=round(b.width*.12); i=Image.new('RGBA',(b.width*n+g*(n-1),b.height),(255,255,255,0)); [i.alpha_composite(b,(x*(b.width+g),0)) for x in range(n)]; save(pole(i,.05),f'new/swings_{n}')
    # «learn»: дракон пишет, рядом доска с ABC (буквы пишем сами)
    v=vpis(nov('dragon_writing'),700,700); z=3; w,h=300,210; D=Image.new('RGBA',(w*z,h*z),(0,0,0,0)); d=ImageDraw.Draw(D); d.rounded_rectangle((3*z,3*z,(w-3)*z,(h-3)*z),16*z,fill=(214,140,72,255),outline=(62,22,112,255),width=6*z); d.rectangle((24*z,24*z,(w-24)*z,(h-24)*z),fill=(52,140,92,255),outline=(62,22,112,255),width=4*z)
    d.text((w*z/2,h*z/2),'ABC',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',84*z),fill='white',anchor='mm'); D=D.resize((w,h),L)
    i=Image.new('RGBA',(v.width+w-60,v.height+90),(255,255,255,0)); i.alpha_composite(v,(0,90)); a=np.array(i)[:h+20,:,3]; x=np.where((a>24).any(0))[0].max()+25; i2=Image.new('RGBA',(max(i.width,x+w),i.height),(255,255,255,0)); i2.alpha_composite(i); i2.alpha_composite(D,(x,0)); save(pole(i2,.06),'new/dragon_learn_v2',True)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    if POSLE: posle()
    else:
        odezhda(); schet(); bukvy(); perekraska(); sledy(); sborka()
