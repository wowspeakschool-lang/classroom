# -*- coding: utf-8 -*-
"""Нарезка листов Анны для GG4 по prompty/listy.json.
python3 narezka.py <папка с листами> <куда превью> <номер архива 1-5> <файл>:<лист> [<файл>:<лист> ...]   → media/gg4/uN/*.webp"""
import sys,os,json
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
from scipy import ndimage as nd
M='/home/user/classroom/media/gg4/'; LL=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../prompty/listy.json'))
F=lambda n:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',n)
def rezat(a,c,r,N):
    """Каждая связная фигура идёт в ту клетку, где лежит её центр: соседей и край клетки не режем."""
    x=np.asarray(a.convert('RGBA')).copy(); H,W=x.shape[:2]; al=x[...,3]
    lab,n=nd.label(al>60,np.ones((3,3))); ob=nd.find_objects(lab); sz=np.bincount(lab.ravel()); out={}; cl={}
    for i,o in enumerate(ob,1):
        if sz[i]<25: continue
        y0,y1,x0,x1=o[0].start,o[0].stop,o[1].start,o[1].stop
        cl.setdefault(min(r-1,int((y0+y1)/2/H*r))*c+min(c-1,int((x0+x1)/2/W*c)),[]).append((i,sz[i],y0,y1,x0,x1))
    print('  клетки без картинки в списке:',{k:sum(t[1] for t in v) for k,v in cl.items() if k>=len(N)} or 'нет')
    for k,nm in enumerate(N):
        T=cl[k]; b=max(T,key=lambda t:t[1]); T=[t for t in T if t[1]>=150 or (t[2]>b[2]-40 and t[3]<b[3]+40 and t[4]>b[4]-40 and t[5]<b[5]+40)]
        m=np.isin(lab,[t[0] for t in T]); o=(lab>0)&~m; 
        ves=np.clip(1.25-nd.distance_transform_edt(~m)/24,0,1)*np.clip(nd.distance_transform_edt(~o)/6 if o.any() else 1,0,1); ves[m]=1   # мягкая тень вместо рваного края
        y=x.copy(); y[...,3]=(y[...,3]*ves).astype('uint8'); y[y[...,3]<6,3]=0; ys,xs=np.where(y[...,3]>20)
        kr=[xs.min()<=1,ys.min()<=1,xs.max()>=W-2,ys.max()>=H-2]
        if nm in TAYAT:   # предмет упёрся в край листа - растворяем край
            l,p=TAYAT[nm]; X=np.arange(W); y[...,3]=(y[...,3]*(np.clip((X-xs.min())/max(l,1),0,1) if l else 1)*(np.clip((xs.max()-X)/max(p,1),0,1) if p else 1)).astype('uint8')
        out[nm]=Image.fromarray(y).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); print('  ',nm,out[nm].size,'КРАЙ' if any(kr) else '')
    return out
def kv(im,k=600,p=.08):
    s=k*(1-2*p); q=min(s/im.width,s/im.height,1.5); im=im.resize((round(im.width*q),round(im.height*q)),Image.LANCZOS)
    S=Image.new('RGB',(k,k),'white'); S.paste(im,((k-im.width)//2,(k-im.height)//2),im); return S
def yarlyk(im,x0,y0,x1,y1):
    """Затираем псевдонадпись на вороте: построчно тянем цвет от левого края к правому."""
    a=np.asarray(im).astype(float).copy(); l=a[y0:y1,x0-5:x0].mean(1); r=a[y0:y1,x1:x1+5].mean(1); t=np.linspace(0,1,x1-x0)[None,:,None]
    a[y0:y1,x0:x1]=l[:,None]*(1-t)+r[:,None]*t; return Image.fromarray(a.astype('uint8'))
TAYAT={'u2/firefighter':(22,70),'u7/click_on':(0,14),'u7/turn_up':(0,14),'u7/turn_down':(0,14)}
YARLYK={'u1/spotted':(290,76,311,101),'u1/floral':(289,77,314,105)}
def polosy(v,poro,minw):
    """Участки, где не белое."""
    R=[];s=None
    for i,t in enumerate(list(v>poro)+[False]):
        if t and s is None: s=i
        if not t and s is not None:
            if i-s>=minw: R.append((s,i))
            s=None
    return R
def kadry(a,c,r):
    x=np.asarray(a.convert('RGB')).astype(int); nb=(x.min(2)<244); H,W=nb.shape
    X=polosy(nb.mean(0),.08,W//c//2); Y=polosy(nb.mean(1),.08,H//r//2); return X,Y
def nomera(a,X,Y):
    a=a.copy(); d=ImageDraw.Draw(a); k=0
    for y in Y:
        for x in X:
            k+=1; cx,cy=x[0]+44,y[0]+44; d.ellipse([cx-32,cy-32,cx+32,cy+32],fill='white',outline='#e5394a',width=5); d.text((cx,cy-1),str(k),font=F(38),fill='#1c1c1c',anchor='mm')
    return a
if __name__=='__main__':
    I,Z,ar=sys.argv[1:4]; os.makedirs(Z,exist_ok=True)
    for z in sys.argv[4:]:
        f,l=z.split(':'); e=next(q for q in LL if q['arh'].startswith(ar+'_') and q['list']==int(l)); c,r=e['setka']; N=e['kart']; a=Image.open(f'{I}/{f}.webp'); print(f,l,e['vid'],a.size)
        for n in N: os.makedirs(M+os.path.dirname(n),exist_ok=True)
        if e['vid']=='komiks':
            X,Y=kadry(a,c,r); print('  кадры',X,Y); assert (len(X),len(Y))==(c,r); im=nomera(a.convert('RGB'),X,Y); im.save(M+N[0]+'.webp',quality=90); im.save(f'{Z}/{ar}_{l}.png'); continue
        if e['vid'].startswith('scena'):
            X,Y=kadry(a,c,r); print('  кадры',X,Y); assert (len(X),len(Y))==(c,r); P=[a.convert('RGB').crop((x[0]+2,y[0]+2,x[1]-2,y[1]-2)) for y in Y for x in X]
            for n,p in zip(N,P): p.save(M+n+'.webp',quality=90)
        else:
            O=rezat(a,c,r,N); P=[yarlyk(kv(O[n]),*YARLYK[n]) if n in YARLYK else kv(O[n]) for n in N]
            for n,p in zip(N,P): p.save(M+n+'.webp',quality=91)
        w,h=P[0].size; S=Image.new('RGB',(w*c,(h+34)*r),'white'); d=ImageDraw.Draw(S)
        for k,p in enumerate(P):
            px,py=k%c*w,k//c*(h+34); S.paste(p,(px,py)); d.rectangle([px,py,px+w-1,py+h-1],outline='#ccc'); d.text((px+10,py+h+2),N[k],font=F(22),fill='black')
        S.save(f'{Z}/{ar}_{l}.png')
