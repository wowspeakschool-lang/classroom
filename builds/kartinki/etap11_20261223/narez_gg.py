"""Нарезка листов Анны (Go Getter, 24.12.2026): listy_anny/gg_0N.webp -> media/gg*/…  Потом: python3 skript_gg1.py senses oliver"""
import os,numpy as np,cv2
from PIL import Image,ImageFilter
from listy_anne import L
from vse_jobs import load
from narez_wd import scale
from narez_sm import komp
J={}; [J.setdefault(n,v) for c in ('gg1','gg2','gg3') for n,v in load(c).items()]
H=os.path.dirname(os.path.abspath(__file__)); M=os.path.abspath(H+'/../../../media'); LZ=Image.LANCZOS
S={1:(478,[(668,1160),(880,)]),2:(440,[(940,),(905,)]),3:(527,[(720,),(583,)]),4:(520,[(770,),(770,)]),5:(9999,[(580,1305)]),7:(514,[(520,1020),(515,1014)])}
# у этих картинок низ (n), верх (v) или правый край (p) срезан ровной линией: поля с этой стороны нет
SREZ=dict(gg1_mums_friends='n',gg2_take_selfie='n',gg2_dad_phone='n',gg2_text_friend='n',gg2_surf_internet='n',gg2_video_chat='n',gg3_fam_dishes='np',gg3_chop='v',gg3_runny_nose='nlp',gg3_blocked_nose='nlp')
def list_(k): return Image.open(f'{H}/listy_anny/gg_{k:02}.webp')
def zap(c,n): f=f'{M}/{J[n]["kuda"]}'; os.makedirs(os.path.dirname(f),exist_ok=True); c.save(f,'WEBP',quality=90,method=4); print(n,c.size,c.mode)
def put(i,n,pole=.08):
    k=max(1,760/max(i.size)); i=scale(i,k); m=round(max(i.size)*pole); s=SREZ.get(n,''); l,t,r,b=[0 if q in s else m for q in 'lvpn']; c=Image.new('RGBA',(i.width+l+r,i.height+t+b),(255,255,255,0)); c.alpha_composite(i,(l,t)); zap(c,n)
def parus(i):   # верх паруса срезан листом: достраиваем кончик отражением с сужением
    a=np.array(i).astype(np.float32); a[:5]=a[5]; h=95; w=a.shape[1]; xs=np.where(a[3,:,3]>120)[0]; x0,x1=xs.min(),xs.max(); W=x1-x0+1; o=np.zeros((a.shape[0]+h,w,4),np.float32); o[h:]=a
    for y in range(h):          # y=0 - прямо над срезом
        t=y/h; q=max(3,W*(1-t)**.62*(1-.12*t)); src=a[min(5+int(y*.55),a.shape[0]-1),x0:x1+1]; r=cv2.resize(src[None],(max(3,round(q)),1),interpolation=cv2.INTER_LINEAR)[0]; sh=x0+round(-1*t); o[h-1-y,sh:sh+len(r)]=r
    z=o[:h+12].copy(); al=cv2.GaussianBlur(z[...,3],(0,0),1); pr=z[...,:3]*(z[...,3:]/255); pr=cv2.GaussianBlur(pr,(0,0),.8); aa=cv2.GaussianBlur(z[...,3],(0,0),.8); z[...,:3]=pr/np.maximum(aa/255,1e-3)[...,None]; z[...,3]=al; o[:h]=z[:h]
    o=np.clip(o,0,255).astype(np.uint8); rgb=o[...,:3].copy(); m=np.zeros(o.shape[:2],np.uint8); m[h-3:h+9]=(o[h-3:h+9,:,3]>0)*255   # шов
    # дальше - каракуля, похожая на надпись: строки между чистыми сверху и снизу
    y0,y1,u,v=h+44,h+88,x0+34,x0+84; A,B=rgb[y0,u:v].astype(float),rgb[y1,u:v].astype(float); rnd=np.random.RandomState(1)
    for y in range(y0,y1+1): t=(y-y0)/(y1-y0); t=t*t*(3-2*t); rgb[y,u:v]=np.clip(A*(1-t)+B*t+rnd.normal(0,2.5,(v-u,1)),0,255)
    o[...,:3]=cv2.inpaint(rgb,m,4,cv2.INPAINT_TELEA); return Image.fromarray(o,'RGBA')
def ryad(i,y0,y1,K,n):  # три зверя на одной полоске травы: пустые промежутки короче
    a=np.array(i.convert('RGBA')).astype(np.float32)[y0:y1]; a[...,:3]*=a[...,3:]/255; f=26; o=a[:,K[0][0]:K[0][1]]
    for x0,x1 in K[1:]:
        b=a[:,x0:x1]; w=np.linspace(1,0,f)[None,:,None]; o=np.concatenate([o[:,:-f],o[:,-f:]*w+b[:,:f]*(1-w),b[:,f:]],1)
    e=np.ones(o.shape[1]); e[:40]=np.linspace(0,1,40); e[-40:]=np.linspace(1,0,40); o*=e[None,:,None]; o[...,:3]/=np.maximum(o[...,3:]/255,1e-3)
    i=Image.fromarray(np.clip(o,0,255).astype(np.uint8),'RGBA'); i=i.crop(i.getbbox()); c=Image.new('RGBA',(i.width+40,i.height+50),(255,255,255,0)); c.alpha_composite(i,(20,25)); zap(c,n)
if __name__=='__main__':
    for k,(yb,c) in S.items():
        for n,i in zip(L[('gg',k)][0],komp(list_(k).convert('RGBA'),yb,c)): put(parus(i) if n=='gg1_windsurfing' else i,n)
    i=list_(6); ryad(i,0,476,[(110,600),(770,1085),(1280,1720)],L[('gg',6)][0][0]); ryad(i,484,863,[(130,715),(820,1165),(1330,1765)],L[('gg',6)][0][1])
    i=list_(8).convert('RGB'); a=np.array(i).min(2)
    for q,n in enumerate(L[('gg',8)][0]):
        X,Y=q%2*770,q//2*511; z=a[Y:Y+511,X:X+766]<246; ys=np.where(z.mean(1)>.6)[0]; xs=np.where(z.mean(0)>.6)[0]; p=i.crop((X+xs.min()+3,Y+ys.min()+3,X+xs.max()-2,Y+ys.max()-2)); zap(p.resize((round(p.width*1.25),round(p.height*1.25)),LZ),n)
    zap(list_(9).convert('RGB').resize((1500,750),LZ),L[('gg',9)][0][0])
