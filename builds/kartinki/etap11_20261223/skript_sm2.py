"""Этап 11, SM2: картинки, которые чинятся без генерации. python3 skript_sm2.py -> media/sm2/…_v2.webp + e11b/zamena_sm2.json"""
import math
import obshee_sm as o
from obshee_sm import *
o.KURS='sm2'
# ---------- #43 часы в кадрах истории
def chasy(im,cx,cy,rx,ry,h,m=0,rim=None,face=None,nums=True,hands_only=False,ang0=0,hour=None,minute=None,w=1.0):
    p=8; box=(round(cx-rx-p),round(cy-ry-p),round(cx+rx+p),round(cy+ry+p))
    def f(d,s,L):
        X=(cx-box[0])*s; Y=(cy-box[1])*s; R=rx*s; Q=ry*s
        def pt(a,k): a=math.radians(a+ang0); return X+R*k*math.sin(a),Y-Q*k*math.cos(a)
        if not hands_only:
            d.ellipse((X-R+2*s,Y-Q+4*s,X+R+3*s,Y+Q+5*s),fill=(40,50,55,70))
            d.ellipse((X-R,Y-Q,X+R,Y+Q),fill=rim); d.ellipse((X-R*.87,Y-Q*.87,X+R*.87,Y+Q*.87),fill=face)
            for k in range(12):
                if k%3 or not nums:
                    a,b=pt(k*30,.80),pt(k*30,.70); d.line((*a,*b),fill='#30353a',width=max(1,round(R*.045)))
            if nums:
                F=font(round(R*.33))
                for k,t in ((0,'12'),(90,'3'),(180,'6'),(270,'9')): d.text(pt(k,.66),t,font=F,fill='#30353a',anchor='mm')
        W=R*.075*w
        for a,l,wd in ((hour if hour is not None else h*30+m/2,.37 if nums and not hands_only else .42,W*1.7),(minute if minute is not None else m*6,.57 if nums else .70,W)):
            q=pt(a,l); d.line((X,Y,*q),fill='#15181b',width=round(wd)); 
            for z in (q,(X,Y)): d.ellipse((z[0]-wd/2,z[1]-wd/2,z[0]+wd/2,z[1]+wd/2),fill='#15181b')
        r=W*1.4; d.ellipse((X-r,Y-r,X+r,Y+r),fill='#15181b')
    sloy(im,box,f)
def kadry():
    k=1.5; im=src('sm2/u1/story_frames_1.webp').convert('RGB'); im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    q=lambda *a:[v*k for v in a]
    # кадр 1: электронный будильник стоит перед лампой
    x0,y0,x1,y1=[round(v) for v in q(312,156,373,190)]
    def b(d,s,L):
        W,H=L.size; d.rounded_rectangle((2*s,H-7*s,W-1*s,H-1),3*s,fill=(15,10,10,110))
        d.rounded_rectangle((0,0,W-4*s,H-4*s),5*s,fill='#c9cdd0'); d.rounded_rectangle((0,0,W-5*s,H-6*s),5*s,fill='#f1f3f4'); d.rounded_rectangle((4*s,4*s,W-9*s,H-10*s),3*s,fill='#14211f')
        F=font(round(H*.62)); d.text(((W-5*s)/2,(H-6*s)/2),'7:00',font=F,fill='#6dffb0',anchor='mm')
    sloy(im,(x0,y0,x1,y1),b)
    chasy(im,*q(681,83,33,33),8,rim='#77858a',face='#eef2f2')
    # кадр 6: настольные часы на подоконнике
    x0,y0,x1,y1=[round(v) for v in q(584,699,636,752)]
    def b6(d,s,L):
        W,H=L.size; d.rounded_rectangle((3*s,3*s,W-1,H-1),5*s,fill=(20,12,10,90)); d.rounded_rectangle((0,0,W-4*s,H-3*s),6*s,fill='#8a5a3a'); d.rounded_rectangle((2*s,2*s,W-6*s,H-5*s),5*s,fill='#a87450')
    sloy(im,(x0,y0,x1,y1),b6); chasy(im,*q(608.6,724.5,21.5,21.5),6,rim='#e2c48c',face='#f5efe2')
    # кадры 3-5: стрелки те же, но толще
    chasy(im,*q(124.3,351.6,35,35),3,hands_only=True,nums=False,hour=82.5,minute=-14,w=.8)
    chasy(im,*q(686.3,310.6,16.5,21),4,hands_only=True,nums=False,hour=128,minute=-1,w=1.25)
    chasy(im,*q(279.8,631.6,17,21),4,hands_only=True,nums=False,hour=127,minute=1,w=1.25)
    save(im,'sm2/u1/story_frames_1_v2.webp','sm2/u1/story_frames_1.webp',43,'all','часы видны во всех кадрах: 7:00, 8:00, 3:00, 4:00, 4:00, 6:00')
# ---------- #80, #195 чёрные полосы
def polosy():
    im=src('sm2/u2/story_frames_2.webp').convert('RGB'); save(im.crop((0,26,im.width,237)),'sm2/u2/story_frames_2_v2.webp','sm2/u2/story_frames_2.webp',80,'all','срезаны чёрные полосы сверху и снизу')
    im=src('sm2/u5/story_2.webp').convert('RGB'); save(im.crop((0,7,im.width,260)),'sm2/u5/story_2_v2.webp','sm2/u5/story_2.webp',195,'all','срезаны чёрные полосы сверху и снизу')
# ---------- #196 пустые плашки поверх рисунка
def semya():
    import cv2
    im=src('sm2/u5/family.webp').convert('RGB'); a=np.asarray(im).astype(np.float32); o_=a.copy(); H,W=a.shape[:2]
    P=[(617,73,733,115),(318,231,434,273),(607,334,723,376),(555,545,671,587)]; yy,xx=np.mgrid[0:H,0:W]
    raz=(a-.763*255)/.237                                   # плашка - белый с прозрачностью 76 %: вычитаем её
    def oblast(k,polys,lines=(),sig=5):
        x0,y0,x1,y1=P[k]; V=lambda q:[(x0-15+x/5,y0-15+y/5) for x,y in q]
        hole=(np.hypot(np.maximum(np.maximum(x0+6-xx,xx-(x1-6)),0),np.maximum(np.maximum(y0+6-yy,yy-(y1-6)),0))<=6.8); inn=(xx>=x0+5)&(xx<x1-5)&(yy>=y0+5)&(yy<y1-5)
        near=(xx>=x0-15)&(xx<x1+15)&(yy>=y0-15)&(yy<y1+15); v=np.where(inn[...,None],raz,a).clip(0,255)
        L=np.zeros((H,W),np.uint8)
        for q,c,w in lines: cv2.polylines(L,[np.int32(np.array(V(q))*16)],False,255,max(3,round(w)+3),cv2.LINE_8,4)
        for q in polys:
            m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[np.int32(np.array(V(q))*16)],255,cv2.LINE_8,4)
            lum=v.mean(2); med=np.median(lum[(m>0)&near]); w=((m>0)&near&(L==0)&(~hole|inn)&(lum>med-45)).astype(np.float32); w[inn]*=.35
            n=cv2.GaussianBlur(w,(0,0),sig)+1e-6; g=np.dstack([cv2.GaussianBlur(v[...,c]*w,(0,0),sig)/n for c in range(3)]); t=(m>0)&hole; a[t]=g[t]
        q0=Image.fromarray(a.clip(0,255).astype(np.uint8))
        def f(d,s,_):
            for q,c,w in lines: d.line([((x/5)*s,(y/5)*s) for x,y in q],fill=c,width=round(w*s),joint='curve')
        lay=sloy(q0.copy(),(x0-15,y0-15,x1+15,y1+15),f,8); z=np.asarray(lay).astype(np.float32); a[hole]=z[hole]
    def stolb(X0,X1,Y0,Y1,mimo=None):                       # по вертикали всё одинаково: берём строки над и под плашкой
        for x in range(X0,X1+1):
            t=np.median(o_[Y0-5:Y0-1,x],0); b=np.median(o_[Y1+2:Y1+6,x],0)
            for y in range(Y0-1,Y1+2):
                if mimo is None or not mimo(x,y): k=(y-Y0+1)/(Y1-Y0+2); a[y,x]=t*(1-k)+b*k
    K=(30,28,30)
    # Дэн: зеркало, рама, стена, вихор
    oblast(0,[[(0,0),(364,0),(364,130),(235,240),(150,300),(0,330),(0,60),(0,0)],[(364,130),(364,300),(130,300),(235,235)]])
    x0,y0=P[0][0]-15,P[0][1]-15
    stolb(x0+72,735,71,117); 
    t=np.median(o_[66:70,x0+72:736],0); a[71:118,x0+72:736]=t[None]
    v=[(300,300),(302,262),(312,245),(330,236),(346,230),(352,246),(366,250),(385,268),(420,280),(450,284),(480,292),(480,300)]
    q0=Image.fromarray(a.clip(0,255).astype(np.uint8)); sloy(q0,(x0,y0,x0+146,y0+72),lambda d,s,_:d.polygon([(x/5*s,y/5*s) for x,y in v],fill=(27,25,27)),8)
    z=np.asarray(q0).astype(np.float32); m=(xx>=615)&(xx<=735)&(yy>=71)&(yy<=117); a[m]=z[m]
    # сад и дверной косяк
    oblast(1,[[(0,0),(266,0),(266,240),(0,240)],[(0,241),(266,241),(266,360),(0,360)]],[([(0,240),(266,242)],(35,50,25),1.1)],4)
    xL=P[1][0]-15+53; t=np.median(o_[224:229,xL:437],0); b=np.median(o_[276:281,xL:437],0)
    for y in range(229,276): k=(y-229)/47; a[y,xL:437]=t*(1-k)+b*k
    # диван
    oblast(2,[[(0,0),(300,0),(280,80),(250,190),(235,300),(230,360),(0,360)],[(300,0),(730,0),(730,360),(230,360),(235,300),(250,190),(280,80)]],[([(299,58),(284,105),(268,150),(253,205),(243,260),(236,300)],(70,85,40),1.0)],6)
    # край дивана над ковром
    e=[(0,66),(130,72),(280,86),(480,101),(620,109),(730,112)]
    oblast(3,[[(0,0),(730,0)]+e[::-1],e+[(730,300),(0,340)]],[(e,(35,30,25),1.6)],5)
    # Люси: верх плашки непрозрачный, восстановлено по соседним местам рисунка
    Y0,Y1,X0,X1=93,140,326,446; xL=355; t=np.median(o_[87:92,xL:X1+1],0); b=np.median(o_[142:147,xL:X1+1],0)
    for y in range(Y0,Y1+1): k=(y-Y0)/(Y1-Y0); a[y,xL:X1+1]=t*(1-k)+b*k
    a[Y0:129,X0:xL]=o_[Y0:129,X0-29:xL-29]; a[129:Y1+1,X0:xL]=np.median(o_[122:129,X0-29:xL-29],(0,1))
    q0=Image.fromarray(a.clip(0,255).astype(np.uint8)); h=[(60,258),(75,253),(97,256),(120,264),(140,273),(158,285),(172,300),(180,318),(60,318)]
    sloy(q0,(310,80,356,145),lambda d,s,_:d.polygon([(x/5*s,y/5*s) for x,y in h],fill=(26,22,24)),8); z=np.asarray(q0).astype(np.float32); m=(xx>=X0)&(xx<xL)&(yy>=Y0)&(yy<=Y1); a[m]=z[m]
    save(Image.fromarray(a.clip(0,255).astype(np.uint8)),'sm2/u5/family_v2.webp','sm2/u5/family.webp',196,'all','убраны пять пустых белых плашек')
# ---------- #109 вывески на карте
def tekst_v_ramku(im,q,t,k=.62,col=(35,40,46)):
    """надпись t, вписанная в четырёхугольник q (TL,TR,BR,BL) с его перспективой"""
    import cv2
    w=math.dist(q[0],q[1]); h=(math.dist(q[0],q[3])+math.dist(q[1],q[2]))/2; s=16; W,H=round(w*s),round(h*s)
    L=Image.new('L',(W,H),0); F=font(round(H*k)); b=F.getbbox(t); 
    if b[2]-b[0]>W*.88: F=font(round(H*k*W*.88/(b[2]-b[0])))
    ImageDraw.Draw(L).text((W/2,H/2),t,font=F,fill=255,anchor='mm')
    S_=4; M=cv2.getPerspectiveTransform(np.float32([(0,0),(W,0),(W,H),(0,H)]),np.float32(q)*S_)
    m=cv2.warpPerspective(np.asarray(L),M,(im.width*S_,im.height*S_),flags=cv2.INTER_AREA); m=Image.fromarray(m).resize(im.size,Image.BOX); im.paste(Image.new('RGB',im.size,col),(0,0),m)
def karta():
    import cv2
    a=np.asarray(src('sm2/u3/map_town_quiz.webp').convert('RGB')).copy()
    T=[('CAFE',(121,124,168,140),[(140.2,125),(196.4,109.2),(196.4,128.6),(140.2,142.8)]),('SHOP',(176,233,224,248),[(186.5,253.6),(251.3,233.4),(251.3,251.6),(186.5,272.5)]),
       ('CINEMA',(765,135,825,148),[(747.4,133.7),(808,149),(808,169),(747.4,153)]),('HOSPITAL',(698,285,774,298),[(685.6,275.4),(747.8,296.4),(747.8,317.8),(685.6,295.8)]),('SCHOOL',(413,97,462,108),[(416.4,99.2),(465,90.9),(465,105.2),(416.4,117.6)])]
    m=np.zeros(a.shape[:2],np.uint8)
    for t,(x0,y0,x1,y1),q in T:
        z=a[y0:y1,x0:x1].astype(int); m[y0:y1,x0:x1]=((z.max(2)<125)&(z.max(2)-z.min(2)<45))*255
    m=cv2.dilate(m,np.ones((3,3),np.uint8),iterations=1); a=cv2.inpaint(a,m,3,cv2.INPAINT_TELEA)
    f=a.astype(np.float32)
    # крыша магазина: край идёт наискось, тянем его от чистых столбцов слева и справа
    k1=-.31
    for x in range(175,226):
        for y in range(228,251):
            l=y-k1*(x-172); r=y+k1*(228-x); t=(x-172)/56
            z=lambda c,v:f[int(v),c]*(1-v%1)+f[int(v)+1,c]*(v%1)
            if y<253.6-(x-186.5)*.312-1.2 and 226<l<262 and 215<r<262: f[y,x]=z(172,l)*(1-t)+z(228,r)*t
    def vniz(x0,x1,y0,lin):                                 # тянем строку y0 вниз до верхней рамки вывески
        for x in range(x0,x1):
            f[y0:max(y0,round(lin(x))),x]=f[y0-3:y0,x].mean(0)
    kin=lambda x:133.7+(x-747.4)*.2525; hos=lambda x:275.4+(x-685.6)*.3376
    vniz(765,812,134,kin); 
    for x in range(812,827): t=f[131:134,x].mean(0); b=f[149:152,x].mean(0); f[134:149,x]=np.array([t*(1-k)+b*k for k in np.linspace(0,1,15)])
    vniz(698,749,284,hos)
    for x in range(758,775): t=f[281:284,x].mean(0); b=f[299:302,x].mean(0); f[284:299,x]=np.array([t*(1-k)+b*k for k in np.linspace(0,1,15)])
    f[288:299,749:758]=f[299:302,749:758].mean(0); f[284:288,749:758]=f[281:284,749:758].mean(0)
    im=Image.fromarray(f.clip(0,255).astype(np.uint8))
    def mn(q,c):
        x0=int(min(p[0] for p in q))-2; y0=int(min(p[1] for p in q))-2; sloy(im,(x0,y0,int(max(p[0] for p in q))+3,int(max(p[1] for p in q))+3),lambda d,s,_:d.polygon([((x-x0)*s,(y-y0)*s) for x,y in q],fill=c),8)
    mn([(764,134.6),(811,146.4),(811,150),(764,138)],(206,202,204)); mn([(700,276.5),(752,293.8),(752,298),(700,280.6)],(214,213,220)); mn([(748,294),(751.5,295),(751.5,319),(748,318)],(206,206,214))
    mn([(134.6,134),(140,131.5),(140,143.5),(134.6,145.5)],(66,40,26))
    for t,_,q in T: sloy(im,(int(q[0][0])-4,80,int(q[1][0])+5,330),lambda d,s,_L,q=q:d.polygon([((x-int(q[0][0])+4)*s,(y-80)*s) for x,y in q],fill=(252,252,252)),8)
    k=1.5; im=im.resize((round(im.width*k),round(im.height*k)),Image.LANCZOS)
    for t,_,q in T: tekst_v_ramku(im,[(x*k,y*k) for x,y in q],t)
    save(im,'sm2/u3/map_town_quiz_v2.webp','sm2/u3/map_town_quiz.webp',109,'all','надписи стоят на вывесках, а не поверх крыш')
# ---------- #327, #335 псевдонадписи; #357 коллаж видов спорта
def steret(im,box,lum):
    import cv2
    a=np.asarray(im).copy(); x0,y0,x1,y1=box; m=np.zeros(a.shape[:2],np.uint8); m[y0:y1,x0:x1]=(a[y0:y1,x0:x1].min(2)>lum)*255
    return Image.fromarray(cv2.inpaint(a,cv2.dilate(m,np.ones((5,5),np.uint8)),4,cv2.INPAINT_TELEA))
def sport():
    hk=steret(src('sm2/u8/s_hockey.webp').convert('RGB'),(181,56,207,71),70); save(hk,'sm2/u8/s_hockey_v2.webp','sm2/u8/s_hockey.webp',335,'all','стёрты каракули на шлеме')
    save(steret(src('sm2/u8/s_tabletennis.webp').convert('RGB'),(216,132,233,146),70),'sm2/u8/s_tabletennis_v2.webp','sm2/u8/s_tabletennis.webp',327,'all','стёрты каракули на футболке')
    C=440; G=15; c=Image.new('RGB',(3*C+4*G,2*C+3*G),'white'); d=ImageDraw.Draw(c)
    L=['athletics','baseball','volleyball','hockey','badminton']
    for k,n in enumerate(L):
        X=G+k*(C+G) if k<3 else G+(C+G)//2+(k-3)*(C+G); Y=G+(k>2)*(C+G)
        i=hk if n=='hockey' else src(f'sm2/u8/s_{n}.webp').convert('RGB'); z=min((C-30)/i.width,(C-30)/i.height,1.4); i=i.resize((round(i.width*z),round(i.height*z)),Image.LANCZOS)
        c.paste(i,(X+(C-i.width)//2,Y+(C-i.height)//2)); d.rounded_rectangle((X,Y,X+C,Y+C),22,outline='#b9cfe0',width=3)
    save(c,'sm2/u8/sports6_v2.webp','sm2/u8/sports6.webp',357,'all','вместо коллажа фотографий с рекламой - пять картинок курса: athletics, baseball, volleyball, hockey, badminton')
def gotovye():
    zamena('sm2/u2/lizard.webp','sm2/u7/hw5_lizard.webp',314,[['7','5','6']],'хамелеон -> ящерица из юнита 2')
    zamena('sm2/u7/t_boat.webp','sm2/u7/hw5_boat.webp',310,[['7','5','6']],'плоская лодка -> 3D-лодка юнита 7')
def ushi():
    """#218: вместо отдельного уха - голова анфас и стрелки к обоим ушам"""
    im=src('sm2/u6/hw1_face.webp').convert('RGB'); m=170; c=Image.new('RGB',(im.width+2*m,im.height+80),'white'); c.paste(im,(m,40)); k=im.width/377; y=40+298*k
    def f(d,s,L):
        def st(x0,x1,t):                                   # стрелка с белой обводкой
            z=1 if x1>x0 else -1; h=x1-z*46
            P=[(x0,y-13),(h,y-13),(h,y-38),(x1,y),(h,y+38),(h,y+13),(x0,y+13)]; d.polygon([(a*s,b*s) for a,b in P],fill=t)
        st(24,m+26*k,(226,40,40)); st(c.width-24,m+im.width-20*k,(226,40,40))
    sloy(c,(0,0)+c.size,f,3); c.thumbnail((900,900),Image.LANCZOS)
    save(c,'sm2/u6/f_ears_v2.webp','sm2/u6/f_ears.webp',218,'all','вместо отдельного уха - лицо со стрелками к обоим ушам')
if __name__=='__main__':
    kadry(); polosy(); semya(); karta(); sport(); gotovye(); ushi()
    finish()
