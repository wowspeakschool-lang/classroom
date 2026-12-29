# -*- coding: utf-8 -*-
"""Нарезка 12 листов Анны (29.12.2026) на карточки и комиксы. python3 narezka.py <папка с листами 79..90.webp> <куда превью>"""
import sys,os
from collections import deque
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
I,Z=(sys.argv+['',''])[1:3]; M='/home/user/classroom/media/gg3/'
L={82:(3,3,['u1/bossy','u1/easy_going','u1/loud','u1/messy','u1/organised','u1/patient','u1/quiet','u1/tidy','u8/ambition']),
83:(3,3,['u2/carry_the_shopping','u2/check_the_price','u2/get_a_receipt','u2/get_your_change','u2/pay_by_card','u2/pay_for_the_shopping','u2/pay_in_cash','u2/stand_in_a_queue','u1/hang_out_the_washing']),
84:(3,3,['u3/get_cold','u3/get_lost','u3/get_tired','u4/plug_in','u4/unplug','u4/turn_on','u4/turn_off','u7/wake_up','u7/clean_up']),
85:(3,3,['u5/broken_leg','u5/bruise','u5/burn','u5/cut','u5/mosquito_bite','u5/muscles','u6/delicious','u6/disgusting','u7/look_for']),
86:(3,3,['u7/check_out','u7/find_out','u8/call','u8/give_someone_a_hug','u8/invite','u8/kiss','u8/shake_hands','u8/visit','u8/be_polite']),
87:(3,2,['u8/arrive_on_time','u8/ask_for_permission','u8/be_late','u8/interrupt','u8/wait_your_turn','u7/sink']),
88:(4,2,['u6/cup','u6/fork','u6/knife','u6/spoon','u5/bones','u7/cupboard','u2/price','u2/special_offer'])}
KOM={89:'u1/komiks_mama',90:'u2/komiks_magazin',79:'u3/komiks_papa',80:'u4/komiks_telefon',81:'u7/komiks_myach'}
Q=4
def comps(m):
    h,w=m.shape; lab=np.zeros((h,w),int); n=0; R=[]
    for y,x in zip(*np.where(m)):
        if lab[y,x]: continue
        n+=1; lab[y,x]=n; q=deque([(y,x)]); P=[]
        while q:
            a,b=q.popleft(); P.append((a,b))
            for c in range(a-1,a+2):
                for d in range(b-1,b+2):
                    if 0<=c<h and 0<=d<w and m[c,d] and not lab[c,d]: lab[c,d]=n; q.append((c,d))
        P=np.array(P); R.append((n,len(P),P[:,0].min(),P[:,1].min(),P[:,0].max(),P[:,1].max()))
    return lab,R
def rezat(i,only=None):
    c,r,N=L[i]; a=Image.open(f'{I}/{i}.webp').convert('RGBA'); W,H=a.size; al=np.asarray(a)[...,3]
    if i==86: a=rama(a)
    h,w=H//Q,W//Q; sm=al[:h*Q,:w*Q].reshape(h,Q,w,Q).max((1,3))>70
    lab,R=comps(sm); out={}
    for k,nm in enumerate(N):
        keep=[t[0] for t in R if t[1]>=5 and int((t[3]+t[5])/2/w*c)==k%c and int((t[2]+t[4])/2/h*r)==k//c]
        # отсеиваем крошки вдали от главной фигуры
        big=max((t for t in R if t[0] in keep),key=lambda t:t[1])
        keep=[t[0] for t in R if t[0] in keep and (t[1]>=60 or (t[2]>big[2]-25 and t[4]<big[4]+25 and t[3]>big[3]-25 and t[5]<big[5]+25))]
        m=np.isin(lab,keep); others=(lab>0)&~m
        mi=Image.fromarray((m*255).astype('uint8')).filter(ImageFilter.MaxFilter(9)).resize((w*Q,h*Q),Image.NEAREST)
        oi=np.asarray(Image.fromarray((others*255).astype('uint8')).resize((w*Q,h*Q),Image.NEAREST))>0
        mm=(np.asarray(mi)>0)&~oi; x=np.asarray(a).copy(); full=np.zeros((H,W),bool); full[:h*Q,:w*Q]=mm; x[~full,3]=0; x[x[...,3]<14,3]=0
        ys,xs=np.where(x[...,3]>16); im=Image.fromarray(x).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); out[nm]=im
    return out
def kv(im,k=560,p=.08):
    s=k*(1-2*p); q=min(s/im.width,s/im.height,1.45); im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS)
    S=Image.new('RGB',(k,k),'white'); S.paste(im,((k-im.width)//2,(k-im.height)//2),im); return S
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
def nadpis(im,t,cx,cy,n,cv):
    d=ImageDraw.Draw(im); d.text((im.width*cx,im.height*cy),t,font=F(n),fill=cv,anchor='mm',align='center')
def strelka(S,x0,y0,x1,y1):
    d=ImageDraw.Draw(S); import math; t=math.atan2(y1-y0,x1-x0)
    for w,c,e in ((20,'white',7),(11,'#d8202a',0)):
        L_=30+e; bx,by=x1-L_*.8*math.cos(t),y1-L_*.8*math.sin(t); d.line([x0-e*math.cos(t),y0-e*math.sin(t),bx,by],fill=c,width=w)
        tip=(x1+e*math.cos(t),y1+e*math.sin(t)); d.polygon([tip]+[(tip[0]-(L_+e)*math.cos(t+q),tip[1]-(L_+e)*math.sin(t+q)) for q in (.48,-.48)],fill=c)
def rama(a):
    """Затираем псевдонадпись на раме велосипеда: усредняем вдоль трубы."""
    x=np.asarray(a).astype(float); dx,dy=41,-52; n=(dx*dx+dy*dy)**.5; dx,dy=dx/n,dy/n; acc=0; K=range(-14,15,2)
    for k in K: acc=acc+np.roll(x,(round(k*dy),round(k*dx)),(0,1))
    acc/=len(K); m=Image.new('L',a.size,0); ImageDraw.Draw(m).line([(275,238),(318,184)],fill=255,width=9); m=np.asarray(m.filter(ImageFilter.GaussianBlur(1)))[...,None]/255
    return Image.fromarray((x*(1-m)+acc*m).astype('uint8'))
def nomera(a):
    """Номера кадров 1-4 в углу каждого кадра."""
    d=ImageDraw.Draw(a)
    for k,(x,y) in enumerate(((84,84),(690,84),(84,690),(690,690)),1):
        d.ellipse([x-32,y-32,x+32,y+32],fill='white',outline='#e5394a',width=5); d.text((x,y-1),str(k),font=F(38),fill='#1c1c1c',anchor='mm')
    return a
if __name__=='__main__':
    os.makedirs(Z,exist_ok=True); todo=[int(x) for x in sys.argv[3:]] or list(L)+list(KOM)
    for i in todo:
        if i in KOM:
            a=Image.open(f'{I}/{i}.webp').convert('RGB'); nomera(a).save(M+KOM[i]+'.webp',quality=90); continue
        O=rezat(i)
        for nm,im in O.items():
            if nm=='u2/price': nadpis(im,'£15',.602,.56,23,'#1c1c1c')
            if nm=='u2/special_offer': nadpis(im,'2 = £20',.466,.711,38,'white')
            kk=kv(im)
            if nm=='u7/sink': strelka(kk,120,150,215,285)
            kk.save(M+nm+'_wb.webp',quality=91)
        n=list(O); c=L[i][0]; r=-(-len(n)//c); S=Image.new('RGB',(560*c,r*590),'white'); d=ImageDraw.Draw(S)
        for k,nm in enumerate(n):
            x,y=k%c*560,k//c*590; S.paste(Image.open(M+nm+'_wb.webp'),(x,y)); d.rectangle([x,y,x+559,y+559],outline='#ccc'); d.text((x+10,y+562),nm,font=F(20),fill='black')
        S.save(f'{Z}/l{i}.png'); print(i,[im.size for im in O.values()])
