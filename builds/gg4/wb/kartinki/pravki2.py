# -*- coding: utf-8 -*-
"""Правки после проверки «запрещённое / политическое / анатомия» (30.12.2026). Запускать один раз после pravki.py."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
from scipy import ndimage as nd
from skimage.color import rgb2hsv,hsv2rgb
M='/home/user/classroom/media/gg4/'
def op(n): return np.asarray(Image.open(M+n+'.webp').convert('RGB')).astype(float)/255
def sv(a,n): Image.fromarray((np.clip(a,0,1)*255).round().astype('uint8')).save(M+n+'.webp',quality=92)
def mnog(sh,*P):
    k=Image.new('L',(sh[1],sh[0]),0)
    for p in P: ImageDraw.Draw(k).polygon(p,fill=255)
    return np.asarray(k)>0
def smes(a,b,m,s=1): g=np.clip(nd.gaussian_filter(m.astype(float),s)*1.15,0,1)[...,None]; return a*(1-g)+b*g
# well_paid: серая труба под пачкой денег
a=op('u2/well_paid'); b=a.copy()
for y in range(211,237):
    r=a[y,277:281].mean(0); l=a[y,254:258].mean(0) if y>219 else r; t=np.linspace(0,1,18)[:,None]; b[y,259:277]=l*(1-t)+r*t
m=np.zeros(a.shape[:2],bool); m[213:236,260:275]=1; m[211:213,270:274]=1; sv(smes(a,b,m,.8),'u2/well_paid')
# taekwondo: железка, висящая за спиной
a=op('u3/taekwondo'); m=mnog(a.shape,[(200,322),(202,300),(208,281),(211,281),(213,291),(213.5,297),(212,320)]); b=a.copy(); b[m]=1; sv(smes(a,b,m,.5),'u3/taekwondo')
# shy: царапины на запястье
a=op('u1/shy'); b=a.copy()
for y in range(291,302): l=a[y,177:181].mean(0); r=a[y,189:191].mean(0); t=np.linspace(0,1,9)[:,None]; b[y,181:190]=l*(1-t)+r*t
m=np.zeros(a.shape[:2],bool); m[292:301,182:189]=1; sv(smes(a,b,m,1),'u1/shy')
# invent: красный нос
a=op('u7/invent'); h=rgb2hsv(a); yy,xx=np.mgrid[:600,:600]; w=np.clip(1.5-np.hypot((xx-197)/15,(yy-117)/6.5),0,1); w[yy>120.5]=0
t=np.array([.91,.61,.48]); L=.5*a.mean(2,keepdims=True)+.5*.62; b=np.clip(t*(L/t.mean()),0,1); g=w[...,None]; g=nd.gaussian_filter(g,(1,1,0)); sv(a*(1-g)+b*g,'u7/invent')
# lazy: янтарная жидкость и янтарный стакан -> прозрачная вода и синий стакан
a=op('u1/lazy'); h=rgb2hsv(a); v=h.copy(); m=mnog(a.shape,[(180,332),(222,334),(220,379),(184,379)])&(h[...,1]>.45)&(h[...,0]<.17); v[m,0]=.57; v[m,1]*=.75; b=hsv2rgb(v); a=smes(a,b,m,.6)
m=mnog(a.shape,[(255,362),(298,362),(296,389),(258,389)]); h=rgb2hsv(a); v=h.copy(); v[...,1]*=.15; b=hsv2rgb(v)*np.array([.93,.98,1.03]); sv(smes(a,b,m,1),'u1/lazy')
# перекраска по тону
def ton(n,oblast,karta,porog=.35):
    """karta: [(тон от, до, новый тон, множитель насыщенности, множитель яркости)] в градусах"""
    a=op(n); h=rgb2hsv(a); v=h.copy(); H=h[...,0]*360; o=oblast(a) if callable(oblast) else oblast; mm=np.zeros(o.shape,bool)
    for f,t,nov,ks,kv in karta:
        q=o&(h[...,1]>porog)&(((H>=f)&(H<t)) if f<t else ((H>=f)|(H<t))); v[q,0]=nov/360; v[q,1]=np.clip(h[q,1]*ks,0,1); v[q,2]=np.clip(h[q,2]*kv,0,1); mm|=q
    sv(smes(a,hsv2rgb(v),mm,.45),n); print(n,mm.sum())
ton('u2/tour_guide',mnog((600,600),[(84,50),(160,82),(160,95),(84,112)]),[(335,20,28,1,1.05)],.2)
SUP=mnog((466,602),[(95,0),(215,0),(215,95),(100,90)],[(418,85),(505,85),(532,150),(425,155)],
    [(40,398),(95,240),(112,226),(150,262),(160,300),(110,405)],[(150,420),(165,270),(205,232),(222,270),(205,425)],[(268,250),(290,250),(330,300),(335,420),(295,440)],[(300,440),(335,275),(362,300),(380,430)],
    [(425,262),(455,258),(500,395),(455,395)],[(478,262),(510,250),(552,420),(505,425)])
yy,xx=np.mgrid[:466,:602]; SUP&=~((np.hypot(xx-475,yy-364)<27)|((xx<110)&(yy>398))|((xx>425)&(xx<475)&(yy<285)&(yy>170)))
ton('u3/support',SUP,[(325,11,278,.8,.95)],.45)
SUP=mnog((466,602),[(134,222),(158,222),(158,266),(134,266)],[(338,258),(374,258),(374,340),(338,340)],[(420,256),(456,266),(456,296),(424,292)],[(462,378),(492,360),(492,402),(462,402)])
ton('u3/support',SUP,[(335,8,278,.8,1)],.55)
ton('u7/colourful',np.ones((600,600),bool),[(340,14,174,.95,.85),(14,38,325,.75,1),(38,68,48,1,1),(68,160,262,.8,1.15),(160,208,20,1.05,1),(208,250,130,.85,.95),(250,340,350,1.25,1.25)],.3)
o=np.zeros((600,600),bool); o[:338]=1
R=o.copy(); R[:,:440]=0; o&=~R
ton('u3/hot_air_balloon',o,[(340,14,350,1,1),(14,38,176,.9,.85),(38,64,48,1,1),(64,165,325,.75,1.25),(165,225,24,1,1.05),(225,340,218,1.1,1.05)],.3)
ton('u3/hot_air_balloon',R,[(340,14,350,1,1),(14,64,176,.9,.85),(64,165,325,.75,1.25),(165,225,24,1,1.05),(225,340,218,1.1,1.05)],.3)
