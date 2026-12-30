# -*- coding: utf-8 -*-
"""Правки 22 картинок архивов 6 и 7 (30.12.2026). Запускается один раз сразу после narezka.py: python3 pravki4.py"""
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import colorsys
M='/home/user/classroom/media/gg4/'
def op(n): return np.asarray(Image.open(M+n+'.webp').convert('RGB')).astype(float).copy()
def sv(n,a): Image.fromarray(np.clip(a,0,255).astype('uint8')).save(M+n+'.webp',quality=92)
def zalit(a,m,box):
    """Замазываем маску цветом ближайших соседей и сглаживаем."""
    y0,y1,x0,x1=box; s=a[y0:y1,x0:x1]; k=m[y0:y1,x0:x1]; i=nd.distance_transform_edt(k,return_distances=False,return_indices=True)
    f=s[i[0],i[1]]; g=np.stack([nd.gaussian_filter(f[...,c],1.2) for c in range(3)],-1); w=nd.gaussian_filter(k.astype(float),.6)[...,None]; a[y0:y1,x0:x1]=s*(1-w)+g*w
def mask(a,box,f):
    y0,y1,x0,x1=box; m=np.zeros(a.shape[:2],bool); m[y0:y1,x0:x1]=f(a[y0:y1,x0:x1]); return m
# поп: полоска живота между курткой и брюками -> цвет одежды
a=op('u5/pop'); b=(238,264,272,348)
m=mask(a,b,lambda s:(s[...,0]-s[...,2]>25)&(s[...,1]>s[...,2]*.9)); m=nd.binary_dilation(m,iterations=2); zalit(a,m,(230,272,266,354))
b=(294,312,436,488); m=mask(a,b,lambda s:(s[...,0]>s[...,2]-6)&(s.max(2)<225)); m=nd.binary_dilation(m,iterations=1); zalit(a,m,(286,318,430,492)); sv('u5/pop',a)
# автобиография: красные пятна на портрете -> тон кожи
a=op('u4/autobiography'); y0,y1,x0,x1=313,331,410,436; s=a[y0:y1,x0:x1]; r=np.clip((s[...,0]-s[...,1]-28)/25,0,1)[...,None]; koja=np.array([196,160,140.]); l=s.mean(2,keepdims=True)
a[y0:y1,x0:x1]=s*(1-r)+(koja*.6+koja/koja.mean()*l*.4)*r; sv('u4/autobiography',a)
# хип-хоп: нашивки на кепке и шапке
a=op('u5/hip_hop'); m=np.zeros(a.shape[:2],bool); m[104:116,187:198]=True; zalit(a,m,(98,122,180,202))
for x,y in ((301,325),(313,313)): m=np.zeros(a.shape[:2],bool); m[y-6:y+7,x-6:x+7]=True; zalit(a,m,(y-12,y+13,x-12,x+13))
sv('u5/hip_hop',a)
# техно: переливы плаща сводим к сиреневым и голубым (без радуги)
from PIL import ImageDraw,ImageFilter
im=Image.open(M+'u5/techno.webp').convert('RGB'); L=Image.new('L',im.size,0); d=ImageDraw.Draw(L)
P=[[(265,40),(350,40),(420,130),(430,500),(385,510),(372,440),(320,390),(262,378),(232,410),(240,460),(270,500),(110,492),(62,400),(72,320),(180,105)],
[(556,190),(615,215),(640,200),(640,92),(680,78),(864,380),(858,425),(800,378),(748,405),(752,470),(692,518),(590,500),(575,300)],
[(290,722),(442,722),(430,1162),(136,1108),(212,785)],[(578,722),(732,722),(774,1112),(600,1164)]]
for q in P: d.polygon([(x/4+170,y/4+130) for x,y in q],fill=255)
w=np.asarray(L.filter(ImageFilter.GaussianBlur(.7))).astype(float)[...,None]/255
h=np.asarray(im.convert('HSV')).astype(float); g=h[...,0]/255*360; h[...,0]=(258+22*np.sin(np.radians(g*2)))/360*255; h[...,1]*=.85
n=np.asarray(Image.fromarray(h.astype('uint8'),'HSV').convert('RGB')).astype(float); a=np.asarray(im).astype(float); sv('u5/techno',a*(1-w)+n*w)
# едва заметные пылинки на белом поле
import json,os
for x in json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../prompty/listy.json')):
    if x['arh'][0] in '67' and x['vid']=='predmet':
        for k in x['kart']:
            a=op(k); f=nd.binary_dilation(a.min(2)<225,iterations=14); q=(~f)&(a.min(2)<255); a[~f]=255; sv(k,a); print(k,int(q.sum()))
