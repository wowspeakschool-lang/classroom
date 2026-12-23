"""Нарезка листов Анны (Wow Dragon, 23.12.2026): listy_anny/wd_0N.webp -> media/wow-dragon-*/new/<имя>.webp"""
import os,sys,numpy as np,cv2
from PIL import Image,ImageFilter
from listy_anne import L
from vse_jobs import load
J={}; [J.setdefault(n,v) for c in ('wow-dragon-1','wow-dragon-2') for n,v in load(c).items()]
H=os.path.dirname(os.path.abspath(__file__)); M=os.path.abspath(H+'/../../../media'); LZ=Image.LANCZOS
GRID={1:(2,2),2:(3,2),3:(3,2),4:(3,2),5:(2,2)}
def scale(i,k):
    a=np.array(i).astype(np.float32); al=a[...,3:]/255; a[...,:3]*=al; s=(round(i.width*k),round(i.height*k)); b=np.dstack([np.array(Image.fromarray(a[...,c]).resize(s,LZ)) for c in range(4)]); q=np.clip(b[...,3:],0,255); b[...,:3]/=np.maximum(q/255,1e-3); b[...,3:]=q
    r=Image.fromarray(np.clip(b+.5,0,255).astype(np.uint8),'RGBA'); g=r.convert('RGB').filter(ImageFilter.UnsharpMask(1.6,70,2)); g.putalpha(r.split()[3]); return g
def seryi_fon(i):   # лист 3: полупрозрачный серый фон и линии сетки -> прозрачно; просветы ДНК и качелей тоже
    b=Image.new('RGBA',i.size,'white'); b.alpha_composite(i); i=b; a=np.array(i.convert('RGB')).astype(int); f=((a.min(2)>222)&(a.max(2)-a.min(2)<14)).astype(np.uint8)
    w,h=i.size
    for x in (0,512,1024,w-1): f[:,max(0,x-4):x+5]=1
    for y in (0,512,h-1): f[max(0,y-4):y+5]=1
    n,lab,st,_=cv2.connectedComponentsWithStats(f,connectivity=4); keep=set(np.unique(lab[f>0])); kill=np.zeros_like(f)
    for k in range(1,n):
        x,y,ww,hh,s=st[k]; cx,cy=x+ww/2,y+hh/2
        if s>40000 or (512<cx<1024 and cy>512) or (cx>1024 and cy>512 and s>3000): kill[lab==k]=1
    al=cv2.GaussianBlur((1-kill).astype(np.float32),(0,0),.7); al=np.clip((al-.35)/.5,0,1); o=np.array(i.convert('RGBA')); wh=(f>0)&(kill==0); o[wh,:3]=255; o[...,3]=(al*255).astype(np.uint8); return Image.fromarray(o)
def komp(i,cols,rows):      # компоненты по альфе -> клетка по центру; бледные следы отбрасываем
    a=np.array(i); al=a[...,3]; m=(al>40).astype(np.uint8); n,lab,st,ce=cv2.connectedComponentsWithStats(cv2.dilate(m,np.ones((3,3),np.uint8)),connectivity=8); W,Hh=i.size; out=[]
    kl=np.full(n,-1)
    for k in range(1,n):
        z=lab==k; s=int((m[z]).sum()); lum=a[z][:,:3].min(1); 
        if s<60 or (lum[al[z]>40]<235).mean()<.05: continue
        kl[k]=int(ce[k][1]*rows/Hh)*cols+int(ce[k][0]*cols/W)
    for q in range(cols*rows):
        b=a.copy(); b[...,3]=np.where(np.isin(lab,np.where(kl==q)[0]),al,0); y,x=np.where(b[...,3]>40); out.append(Image.fromarray(b).crop((max(0,x.min()-1),max(0,y.min()-1),x.max()+2,y.max()+2)))
    return out
def dom(i):                 # лист 5: ванна должна стоять НА КУХНЕ - перегородки прочь, стена одного цвета
    a=np.array(i).astype(np.float32); g=a[385:392,900:1000,:3].reshape(-1,3); g=np.median(a[388:396,960:990,:3].reshape(-1,3),0)
    for x0,x1,ref in ((1126,1313,(1200,392)),(1316,1400,(1330,392))):
        z=a[385:534,x0:x1,:3]; c=np.median(a[ref[1]-3:ref[1]+3,ref[0]-6:ref[0]+6,:3].reshape(-1,3),0); d=np.abs(z-c).max(2); w=np.clip(1-(d-14)/22,0,1)[...,None]; z+=(g-c)*w
    a[384:552,1106:1131]=a[384:552,1132:1133]; a[385:534,1310:1319]=a[385:534,1308:1309]
    return Image.fromarray(np.clip(a,0,255).astype(np.uint8),'RGBA')
def save(i,n,rgb=False):
    f=f'{M}/{J[n]["kuda"]}'; os.makedirs(os.path.dirname(f),exist_ok=True)
    if not rgb: k=max(1,760/max(i.size)); i=scale(i,k); m=round(max(i.size)*.08); c=Image.new('RGBA',(i.width+2*m,i.height+2*m),(255,255,255,0)); c.alpha_composite(i,(m,m)); i=c
    i.save(f,'WEBP',quality=90,method=4); print(n,i.size,i.mode)
if __name__=='__main__':
    for k,(c,r) in GRID.items():
        i=Image.open(f'{H}/listy_anny/wd_{k:02}.webp').convert('RGBA')
        if k==3: i=seryi_fon(i)
        if k==5: i=dom(i)
        for n,p in zip(L[('wd',k)][0],komp(i,c,r)): save(p,n)
    i=Image.open(f'{H}/listy_anny/wd_06.webp').convert('RGBA'); a=np.array(i)[...,3]
    for n,x0,x1 in (('dragon_cant_see',0,888),('crowded_street',888,i.width)):
        z=np.array(i.convert('RGB'))[:,x0:x1]; v=((a[:,x0:x1]>200)&(z.min(2)<200)); ys=np.where(v.mean(1)>.35)[0]; xs=np.where(v.mean(0)>.35)[0]; p=i.crop((x0+xs.min()+4,ys.min()+4,x0+xs.max()-3,ys.max()-3)).convert('RGB'); save(p.resize((round(p.width*1.25),round(p.height*1.25)),LZ),n,True)
