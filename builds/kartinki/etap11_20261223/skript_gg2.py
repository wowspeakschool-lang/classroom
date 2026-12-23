"""Этап 11, Go Getter 2: правки картинок без генератора. python3 skript_gg2.py [номера #N…]
Пишет media/gg2/uN/<имя>_v2.webp, прежние файлы не трогает. Увеличение x4 (Real-ESRGAN) - chetkost_gg.py: нужна модель, без неё берётся Lanczos."""
import os,sys,math,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from chetkost_gg import x4
M=os.path.abspath(H+'/../../../media')+'/'; F='/usr/share/fonts/truetype/'
B=lambda s:ImageFont.truetype(F+'dejavu/DejaVuSans-Bold.ttf',s)
op=lambda p:Image.open(M+'gg2/'+p+'.webp').convert('RGB')
def save(im,p):
    im.save(M+'gg2/'+p+'_v2.webp',quality=90,method=6); return p
def pole(im,k=.08,dno=True,verh=True):
    """белое поле вокруг предмета; тень у края плавно уходит в белый; dno/verh=False - предмет срезан снизу/сверху, эта сторона остаётся у края"""
    a=np.array(im,float); m=round(max(im.size)*k); E=np.concatenate([a[:1].reshape(-1,3),a[:,:1].reshape(-1,3),a[:,-1:].reshape(-1,3)]); w=E[E.min(1)>=240]
    a=np.clip(a*255/np.maximum(np.median(w,0),240),0,255); h,W=a.shape[:2]; d=m if dno else 0; v=m if verh else 0; o=np.full((h+v+d,W+2*m,3),255.); o[v:v+h,m:m+W]=a
    f=np.linspace(1,0,m+1)[1:]**1.5
    def ten(e):
        e=255-e; z=np.convolve(e.max(-1)>45,np.ones(13),'same')>0; e[z]=0; return np.stack([np.convolve(e[:,c],np.ones(9)/9,'same') for c in range(3)],1)
    l=ten(a[:,0].copy()); r=ten(a[:,-1].copy()); b=ten(a[-1].copy()); g=np.clip((np.arange(h)/h-.7)/.16,0,1)[:,None]; l*=g; r*=g
    for i in range(m):
        o[v:v+h,m-1-i]-=l*f[i]; o[v:v+h,m+W+i]-=r*f[i]
        if dno: o[v+h+i,m:m+W]-=b*f[i]
    return Image.fromarray(o.clip(0,255).round().astype(np.uint8))
def zal(im,b,c='white'): ImageDraw.Draw(im).rectangle(b,fill=c); return im

# --- поле у предметов и фигур, которые стояли вплотную к краю
PREDMET={'u1':'subj_art subj_english subj_french subj_geography subj_maths subj_music subj_science laptop paints rubber trainers lunch_box',
'u2':'apple bread cereal chicken chips fish fruit ham orange_juice potato rice salad sandwich sausage tomato tuna vegetables water yoghurt butter chocolate flour milk strawberry sugar packet_of_biscuits',
'u3':'computer laptop mouse chat_online send_email jack cat_sitting fox_running animals_eating dog_not_jumping kittens_crying bear_panda_walking pandas_not_cleaning cat_tired',
'u4':'cheap dangerous expensive high low safe fast funny intelligent kind tiger kayaking climbing sailing',
'u5':'bank cafe cinema hotel hospital library park museum restaurant clothes_shop stadium theatre sports_centre film_studio theme_park police_station post_office small_house',
'u6':'artist footballer office_worker','u7':'car boat bike plane train tram guidebook socks','u8':'wear_costume rock pop classical rap jazz country'}
POYAS={'u2':'anya_pancakes','u3':'surf_internet take_selfie talk_phone text_friend angry happy','u4':'beautiful strong','u6':'nurse farmer pilot police_officer singer','u7':'take_photos'}

SREZ_VERHA={'u2/anya_pancakes','u5/hotel','u8/jazz','u8/rock'}

def tickets():
    a=np.array(op('u8/book_tickets')).astype(int); h,w=a.shape[:2]; y,x=np.mgrid[:h,:w]
    gr=np.array([199,233,178]); az=np.array([249,204,140]); P={}
    for n,b,box in (('g',gr,(100,205,606,460)),('o',az,(3,16,520,300))):
        z=(x>=box[0])&(x<box[2])&(y>=box[1])&(y<box[3]); d=a-b; s=(np.abs(d-d.mean(2,keepdims=True)).max(2)<22)&(d.mean(2)>-34)&(d.mean(2)<20); s&=z
        if n=='o': s&=~((x>97)&(y>214))
        P[n]=s; med=np.median(a[s],0); a[s]=med; P[n+'c']=tuple(int(v) for v in med)
    i=Image.fromarray(a.clip(0,255).astype(np.uint8)); S=4; m=i.resize((w*S,h*S),Image.LANCZOS); d=ImageDraw.Draw(m); q=lambda L:[(u*S,v*S) for u,v in L]
    # квадратики для галочек: закрываем цветом билета, край билета проводим заново
    d.rectangle((0,0,w*S,15*S),fill='white'); d.polygon(q([(0,0),(130,0),(130,37.4),(7,43.5),(0,60)]),fill='white')
    c=P['oc']; d.polygon(q([(4,47),(8,43.4),(68,40.5),(68,63),(5,63)]),fill=c)
    c=P['gc']; r=8; d.rectangle((98*S,194*S,156*S,215*S),fill=P['oc']); d.rounded_rectangle((97*S,212*S,150*S,243*S),r*S,fill=c); d.polygon(q([(110,212),(156,213),(156,243),(110,243)]),fill=c); d.rectangle((97*S,225*S,130*S,243*S),fill=c)
    return pole(m.resize((w,h),Image.LANCZOS),.03)

def ulica():
    """два ряда по три дома; точки (доли) печатаются"""
    S=4; big=np.array(x4(op('u5/book_street'))); hh=big.shape[0]; col=big[:,882*S:897*S].mean(1); fon=lambda w:np.repeat(col[:,None],w,1)
    W=523; r1=fon(W*S); r1[:,6*S:(6+499)*S]=big[:,:499*S]; r1[:50*S,(6+467)*S:]=fon(W*S)[:50*S,(6+467)*S:]
    # левый край ряда 1: небо есть в самом скане
    r2=fon(W*S); dx=(W-(876-495))//2+495; ox=(W-(876-495))//2-495; src=big[:,495*S:882*S].copy(); src[36*S:,:5*S]=fon(5*S)[36*S:]; X=(495+ox)*S; r2[:,X:X+src.shape[1]]=src
    o=Image.fromarray(np.vstack([r1,r2]).clip(0,255).astype(np.uint8)); T=[(44+6,31,0),(236+6,33,0),(379+6,34,0),(522+ox,35,1),(665+ox,36,1),(757.5+ox,37,1)]; H2=hh/S
    pts=[(round(x/W*100,1),round((y+r*H2)/(2*H2)*100,1)) for x,y,r in T]; print('hotspot',pts)
    o=o.resize((1400,round(1400*o.height/o.width)),Image.LANCZOS); a=np.array(o); nebo=tuple(int(v) for v in np.median(a[25:60,700:1000].reshape(-1,3),0))
    d=ImageDraw.Draw(o); fio=tuple(int(v) for v in np.median(a[600:690,214:225].reshape(-1,3),0)); d.rectangle((200,592,212,712),fill=fio)
    # дома вырезаны по контуру, небо и тротуар ровные
    K=3; m=Image.new('L',(1400*K,o.height*K)); d=ImageDraw.Draw(m); P=lambda *L:d.polygon([(x*K,y*K) for x,y in L],fill=255); k=lambda x,y,r=40:d.ellipse(((x-r)*K,(y-r)*K,(x+r)*K,(y+r)*K),fill=255)
    P((56,81),(557,82),(612,81),(964,93),(964,138),(1067,138),(1074,82),(1105,67),(1150,64),(1200,68),(1245,86),(1261,110),(1263,137),(1351,137),(1351,431),(114,431),(114,273),(46,274),(35,229),(113,210),(60,196)); k(134,83); k(648,88); k(1030,90)
    P((160,425),(345,425),(345,438),(160,438)); P((1112,425),(1245,425),(1245,436),(1112,436))
    P((191,547),(302,546),(303,522),(318,515),(330,492),(370,478),(420,478),(450,492),(456,515),(487,514),(512,532),(513,543),(572,543),(572,567),(546,570),(865,580),(866,574),(816,573),(816,563),(1218,573),(1212,584),(1200,586),(1178,885),(204,885),(204,555),(191,554)); k(262,551); k(645,553); k(892,555)
    P((990,496),(1022,496),(1021,517),(1047,518),(1046,545),(1017,546),(1016,562),(987,562),(988,543),(957,541),(958,518),(989,517)); P((660,880),(748,880),(748,890),(660,890)); P((1005,880),(1090,880),(1090,891),(1005,891))
    m=m.resize(o.size,Image.LANCZOS).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7)); f=Image.new('RGB',o.size,'white'); d=ImageDraw.Draw(f); d.rectangle((0,0,1400,430),fill=nebo); d.rectangle((0,457,1400,884),fill=nebo); f.paste(o,(0,0),m)
    return f,pts

def igry():
    im=op('u4/book_game_ads'); W,h,g=960,340,24; o=Image.new('RGB',(W,3*h+4*g),'white'); d=ImageDraw.Draw(o)
    D=[((36,25,166,153),'Shark City','Help friendly Simon\nshark find his family!','£22','August 2017',1),((331,25,461,153),'Volcano Disaster!','Catch the magic mouse\nbefore the volcano explodes!','£12','March 2015',3),((620,25,751,153),'Desert Adventure','Find the road to\nthe Secret City!','£18','September 2017',2)]
    for k,(b,t,s,p,dt,e) in enumerate(D):
        Y=g+k*(h+g); d.rounded_rectangle((g,Y,W-g,Y+h),26,fill='#F6F8FC',outline='#B9C4D6',width=4)
        pic=x4(im.crop(b)); z=pic.crop((10,10,pic.width-10,pic.height-10)).resize((290,290),Image.LANCZOS); m=Image.new('L',(290,290)); ImageDraw.Draw(m).rounded_rectangle((0,0,289,289),20,fill=255); o.paste(z,(g+25,Y+25),m)
        X=g+345; d.text((X,Y+28),t,font=B(44),fill='#15181f'); d.multiline_text((X,Y+100),s,font=ImageFont.truetype(F+'dejavu/DejaVuSans.ttf',27),fill='#15181f',spacing=8)
        d.rounded_rectangle((X,Y+196,X+300,Y+248),12,fill='#1F7FB8'); d.text((X+150,Y+222),dt,font=B(29),fill='white',anchor='mm')
        d.text((X,Y+266),'Easy '+'✓'*e,font=B(32),fill='#15181f')
        cx,cy=W-g-105,Y+236; d.polygon([(cx+(92 if j%2 else 74)*math.cos(j*math.pi/10),cy+(92 if j%2 else 74)*math.sin(j*math.pi/10)) for j in range(20)],fill='#F7D774'); d.text((cx,cy-24),'Price:',font=B(24),fill='#15181f',anchor='mm'); d.text((cx,cy+16),p,font=B(44),fill='#15181f',anchor='mm')
    return o

def karta():
    S=4; W,h=900,587; o=Image.new('RGB',(W*S,h*S),'white'); d=ImageDraw.Draw(o); R=lambda b,c,**k:d.rectangle([v*S for v in b],fill=c,**k); Ye,Gr,K='#F6CF72','#D9DBE6','#111111'
    d.rounded_rectangle([v*S for v in (121,17,847,111)],14*S,fill='white',outline='#2A9FC4',width=4*S); d.polygon([(v*S,u*S) for v,u in ((157,109),(152,137),(190,109))],fill='white'); d.line([(157*S,110*S),(152*S,137*S),(190*S,110*S)],fill='#2A9FC4',width=4*S,joint='curve'); d.line([(160*S,109*S),(187*S,109*S)],fill='white',width=6*S)
    d.text((484*S,64*S),'Excuse me. Where’s the hospital?',font=ImageFont.truetype(F+'liberation/LiberationSans-Italic.ttf',42*S),fill='#34507F',anchor='mm')
    d.ellipse([v*S for v in (37,140,77,180)],fill='red'); R((74,155,104,165),'red'); d.polygon([(v*S,u*S) for v,u in ((98,137),(124,160),(98,183))],fill='red')
    R((121,205,425,373),Ye); R((154,205,391,282),Gr); R((207,296,409,373),Gr); R((490,205,796,373),Ye); R((490,229,627,346),Gr); R((645,229,796,373),Gr)
    d.rounded_rectangle([v*S for v in (121,420,799,585)],24*S,fill=Ye); R((121,460,799,585),Ye); R((147,420,313,554),Gr); R((340,420,604,554),Gr); d.rounded_rectangle([v*S for v in (625,448,799,585)],6*S,fill=Gr); R((625,470,799,585),Gr)
    def kr(x,y,r=43): d.ellipse([(x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S],fill='white',outline=K,width=4*S)
    def dver(x,y,x2,y2,arc,a0): 
        d.line((x*S,y*S,x2*S,y2*S),fill=K,width=4*S)
        for j in range(0,90,18): d.arc([v*S for v in arc],a0+j,a0+j+10,fill='#444',width=2*S)
    dver(490,278,523,278,(457,245,523,311),0); dver(706,340,706,373,(673,340,739,406),270); dver(766,509,799,509,(766,476,832,542),90)
    kr(575,287); d.text((575*S,288*S),'$',font=ImageFont.truetype(F+'dejavu/DejaVuSans.ttf',62*S),fill=K,anchor='mm')
    kr(722,291); d.polygon([(v*S,u*S) for v,u in ((722,264),(696,281),(748,281))],fill=K); [R((v,284,v+7,304),K) for v in (701,713,725,737)]; R((697,306,748,311),K)
    kr(712,514); R((707,486,717,510),K); R((700,493,724,503),K); d.line([(690*S,508*S),(690*S,541*S)],fill=K,width=4*S); d.line([(735*S,519*S),(735*S,541*S)],fill=K,width=4*S); R((690,529,735,534),K); d.ellipse([v*S for v in (693,518,704,527)],fill=K); d.pieslice([v*S for v in (702,517,744,541)],180,270,fill=K); R((722,517,735,530),K)
    return o.resize((1400,round(h*1400/W)),Image.LANCZOS)

def zagruzka():
    im=op('u3/book_download_song'); S=4; m=im.resize((im.width*S,im.height*S),Image.LANCZOS); d=ImageDraw.Draw(m); q=[v*S for v in (463,333,542,504)]
    g=Image.new('RGB',(q[2]-q[0]+1,q[3]-q[1]+1)); G=ImageDraw.Draw(g); n=g.height
    for y in range(n): G.line((0,y,g.width,y),fill=(round(60+90*y/n),round(140-40*y/n),round(235-10*y/n)))
    k=Image.new('L',g.size); ImageDraw.Draw(k).rounded_rectangle((0,0,g.width-1,n-1),9*S,fill=255); m.paste(g,(q[0],q[1]),k)
    p=lambda *L:[v*S for v in L]; w='white'
    d.ellipse(p(478,389,494,402),fill=w); d.ellipse(p(507,383,523,396),fill=w); d.line(p(492,395,492,359),fill=w,width=4*S); d.line(p(521,389,521,353),fill=w,width=4*S); d.polygon(p(490,358,523,351,523,361,490,368),fill=w)
    d.line(p(502,418,502,450),fill=w,width=7*S); d.polygon(p(486,443,518,443,502,461),fill=w); d.line([(484*S,458*S),(484*S,472*S),(520*S,472*S),(520*S,458*S)],fill=w,width=5*S,joint='curve')
    return m.resize(im.size,Image.LANCZOS)

def kosmos():
    import cv2
    a=np.array(op('u3/photo_space_camp')); m=np.zeros(a.shape[:2],np.uint8)
    g=a.astype(int).min(2); y,x=np.mgrid[:a.shape[0],:a.shape[1]]; z=(x>417)&(x<514)&(y>394)&(y<409+(x-417)*.06); loc=cv2.GaussianBlur(a.min(2),(0,0),14).astype(int); m[z&(g<loc+2)]=255; m=cv2.dilate(m,np.ones((5,5),np.uint8))
    a=cv2.inpaint(a,m,4,cv2.INPAINT_TELEA)
    # наклейка на кресле: каракули закрываем ровным оранжевым, рамка и уголки остаются
    im=Image.fromarray(a); s=Image.new('L',im.size); ImageDraw.Draw(s).polygon([(174,296),(208,298),(222,310),(224,336),(158,333),(160,309)],fill=255); s=s.filter(ImageFilter.GaussianBlur(1.2)); im.paste(Image.new('RGB',im.size,(205,104,16)),(0,0),s)
    d=ImageDraw.Draw(im); d.polygon([(191,300),(205,324),(177,322)],fill=(40,28,20)); d.line([(191,307),(191,315)],fill=(230,130,30),width=3); d.ellipse((190,317,193,320),fill=(230,130,30)); return im

def futbol():
    im=x4(op('u1/book_football_question')); a=np.array(im).astype(int); S=4; h,w=a.shape[:2]; y,x=np.mgrid[:h,:w]; r,g,b=a[...,0],a[...,1],a[...,2]
    rama=(r>225)&(g>150)&(g<215)&(b<150)|((r>235)&(g>175)&(b>90)&(r-b>25)&(g-b>8)&(r-g>5))
    zona=((x>272*S)&((y<222*S)|(y>262*S)))|((y>325*S)&(x<240*S)&((x<104*S)|(y<354*S)))|((x>286*S))|((y>322*S)&(x>225*S))
    obl=(y<62*S)&(x<226*S); a[(rama&zona)&~obl]=255
    k=im.width/652; myach=(x-302)**2+(y-1060)**2<146**2; a[(a.min(2)>200)&(r-b>3)&~myach]=255; a[:235,:5]=255; a[(a.min(2)>236)&((x>618*k)|((y>700*k)&(x<215*k))|(x<75*k)|((y<190*k)&(x>470*k)))]=255
    a[(x>602*k)&(x<612*k)&(y>551*k)&(y<562*k)&(r>200)&(g>110)]=255
    return Image.fromarray(a.clip(0,255).astype(np.uint8))

def karla():
    import cv2
    im=op('u3/book_carla_big_al'); o=[]
    for b in ((36,30,240,282),(292,262,515,478)):
        p=x4(Image.fromarray(cv2.fastNlMeansDenoisingColored(np.array(im.crop(b)),None,9,9,5,15))); a=np.array(p).astype(int); L=a.min(2); v=(L>222)&(a[...,2]-a[...,0]>-6); a[v]=255; p=Image.fromarray(a.astype(np.uint8)); p=p.resize((p.width//2,p.height//2),Image.LANCZOS); o.append(p)
    H0=max(p.height for p in o); c=Image.new('RGB',(sum(p.width for p in o)+60,H0),'white'); X=0
    for p in o: c.paste(p,(X,H0-p.height)); X+=p.width+60
    return pole(c,.05)

def pasport():
    im=op('u7/passport'); S=4; r=62; g=Image.new('RGBA',(150*S,150*S)); d=ImageDraw.Draw(g); c=(226,184,92,255); m=75*S; R=r*S
    d.ellipse((m-R,m-R,m+R,m+R),outline=c,width=4*S); d.ellipse((m-R*.45,m-R,m+R*.45,m+R),outline=c,width=3*S); d.line((m,m-R,m,m+R),fill=c,width=3*S)
    for t in (-.5,0,.5): X=R*math.sqrt(1-t*t); d.line((m-X,m+t*R,m+X,m+t*R),fill=c,width=3*S)
    g=g.rotate(15,Image.BICUBIC).resize((150,150),Image.LANCZOS); im.paste(g,(170-75,185-75),g); return pole(im)

def chemodan():
    a=np.array(op('u7/suitcase'))
    for x in [*range(100,126),*range(166,191)]: a[:round(np.interp(x,[76,113,132,170,187,190],[44,39.6,38.6,41.4,43.2,44])),x]=255
    return pole(Image.fromarray(a).crop((0,34,254,400)))

def lodka():
    # кадр 44,2 с из gg2 + gg3/gg2_u5_hw2_b7.mp4 (hammy_kadr.png рядом со скриптом), экран планшета без рук
    p=x4(Image.open(H+'/gg2_hammy_kadr.png').convert('RGB')); return p.crop((0,12,p.width-14,p.height-12)).resize((900,round(900*(p.height-24)/(p.width-14))),Image.LANCZOS)

def shkola():
    p=x4(op('u1/book_after_school')); p=p.crop((0,0,393*4,226*4)); a=np.array(p); a[270:300,55:95]=255; p=Image.fromarray(a); return p.resize((1100,round(1100*p.height/p.width)),Image.LANCZOS)

OSOB={114:('u3/download_song',lambda:pole(zal(op('u3/download_song'),(251,130,259,175)),dno=False)),
3:('u1/subj_computer',lambda:pole(zal(op('u1/subj_computer'),(285,218,313,221)))),
203:('u4/fishing',lambda:pole(zal(zal(op('u4/fishing'),(392,335,399,361)),(394,150,399,200)))),
277:('u7/motorbike',lambda:pole(zal(op('u7/motorbike'),(396,150,399,165)))),
296:('u7/suitcase',chemodan),
298:('u7/passport',pasport),344:('u8/book_tickets',tickets),219:('u5/book_street',lambda:ulica()[0]),205:('u4/book_game_ads',igry),231:('u5/book_map_hospital',karta),
156:('u3/book_download_song',zagruzka),150:('u3/photo_space_camp',kosmos),28:('u1/book_football_question',futbol),25:('u1/book_after_school',shkola),134:('u3/book_carla_big_al',karla),
88:('u2/book_bake_perfect',lambda:op('u2/book_bake_perfect').crop((0,0,654,518))),227:('u5/book_hammy_boat',lodka)}
def vse():
    for D,dno in ((PREDMET,True),(POYAS,False)):
        for u,L in D.items():
            for n in L.split(): save(pole(op(u+'/'+n),dno=dno,verh=u+'/'+n not in SREZ_VERHA),u+'/'+n); yield u+'/'+n
if __name__=='__main__':
    N=[int(x) for x in sys.argv[1:]]
    for n,(p,f) in OSOB.items():
        if not N or n in N: save(f(),p); print(n,p,flush=True)
    if not N or 0 in N: print(len(list(vse())),'с полем')
