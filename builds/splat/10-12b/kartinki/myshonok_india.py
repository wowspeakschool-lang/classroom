"""Мышонок (6 поз) и Индия (Прия, руки, рот) из картинок Анны 23.12.2026. python (scipy, PIL) myshonok_india.py <превью.png>"""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__))+'/'; M=os.path.abspath(H+'../../../..')+'/media/splat/10-12b/'
def ld(n): im=Image.open(H+n+'.webp'); a=np.array(im.convert('RGBA')); print(n,im.size,im.mode,'прозрачно',(a[...,3]<10).mean().round(2),'полупрозрачно',((a[...,3]>9)&(a[...,3]<200)).mean().round(3),'угол',a[3,3]); return a
def clean(a,cut=70):
    """мусор и слабый ореол вокруг: прозрачность ниже cut — в ноль, выше растягиваем"""
    b=a.copy(); al=a[...,3].astype(float); b[...,3]=np.clip((al-cut)/(235-cut)*255,0,255).astype('uint8'); return b
def crop(b,m=None,pad=6):
    if m is not None: b=b.copy(); b[...,3]=np.where(m,b[...,3],0)
    ys,xs=np.where(b[...,3]>12); q=Image.fromarray(b).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); o=Image.new('RGBA',(q.width+2*pad,q.height+2*pad),(0,0,0,0)); o.paste(q,(pad,pad)); return o
out={}
a=clean(ld('src_mouse6')); l,n=nd.label(a[...,3]>60); sz=nd.sum(np.ones_like(l),l,range(1,n+1)); o=nd.find_objects(l); big=[i for i in np.argsort(sz)[::-1][:6]]
big.sort(key=lambda i:((o[i][0].start+o[i][0].stop)//2>a.shape[0]//2,o[i][1].start)); print('частей',[int(sz[i]) for i in big])
for i,nm in zip(big,['run1','run2','climb1','climb2','pull','reach']): out['mouse_'+nm]=crop(a,nd.binary_dilation(l==i+1,iterations=2))
for s,nm in (('src_india_priya','priya_show'),('src_india_hands','scraper_hands')):
    a=clean(ld(s)); l,n=nd.label(a[...,3]>60); sz=nd.sum(np.ones_like(l),l,range(1,n+1)); out[nm]=crop(a,nd.binary_dilation(l==int(np.argmax(sz))+1,iterations=2))
ld('src_india_mouth'); out['mouth']=Image.open(H+'src_india_mouth.webp').convert('RGBA')
for k,q in out.items(): q.save(M+k+'.webp',quality=92,method=6); print(k,q.size)
S=Image.new('RGB',(1800,1240),(70,90,130)); x=0
for i,(k,q) in enumerate(out.items()):
    t=q.copy(); t.thumbnail((290,400) if i<6 else (590,780)); S.paste(t,((i*300) if i<6 else (i-6)*600,0 if i<6 else 430),t)
S.save(sys.argv[1])
