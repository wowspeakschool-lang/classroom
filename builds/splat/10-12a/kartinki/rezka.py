"""Нарезка листов Splat (Анна, 23.12.2026): клетки 5×2, мелкие бледные пятна вокруг предмета убираются по связным областям."""
from PIL import Image
import numpy as np, sys
from scipy import ndimage
L={256:['boy_wave','boy_watch','boy_point','dir_panic','dir_happy','girl_wave','girl_watch','girl_point','thief_run','thief_sorry'],
257:['merchant','scribe','pharaoh','master','addis_think','addis_happy','seller','robot_white','robot_yellow','robot_pink'],
258:['stick','powder','brush_china','brush_bone','dentures','tube','brush_nylon','papyrus','envelope','showcase'],
259:['salt','mint','iris','pepper','mortar','pig','horse','bone','handle','bristles'],
254:['spoon','candle','brush_spoon','brush_candle','powder_jar','brush_electric','phone','headphones','lantern','cash'],
255:['machine','watch','medal','door','f_fly','f_rainbow','f_music','f_flower','f_solar','f_robot']}
BN={'snail':(0,0,590,392),'germ_sing':(590,0,1050,394),'heli':(1050,0,1774,365),'cat_news':(370,392,775,887),'blog_new':(980,372,1275,887)}
def clean(im,nm,out):
    a=np.array(im);m=a[...,3]>36;lab,n=ndimage.label(ndimage.binary_dilation(m,iterations=2));sz=np.bincount(lab.ravel());sz[0]=0
    keep=sz>max(60,sz.max()*.0012);a[~keep[lab],3]=0;ys,xs=np.where(a[...,3]>20);h,w=m.shape
    if xs.min()==0 or ys.min()==0 or xs.max()==w-1 or ys.max()==h-1: print('!! край',nm,end=' ')
    p=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]);d=max(4,round(max(p.size)*.02));q=Image.new('RGBA',(p.width+2*d,p.height+2*d),(0,0,0,0));q.paste(p,(d,d));q.save(out+nm+'.webp',quality=92,method=6);print(nm,q.size,'дет.',int((keep[1:]).sum()),end='; ')
if __name__=='__main__':
    I=sys.argv[1];im=Image.open(I+'253.webp').convert('RGBA');print(im.size)
    for k,b in BN.items(): clean(im.crop(b),k,'media/splat/7-9a/')
    for n,ns in L.items():
        im=Image.open(I+f'{n}.webp').convert('RGBA');w,h=im.size;print('\n',n,im.size)
        for c,k in enumerate(ns): clean(im.crop((c%5*w//5,c//5*h//2,(c%5+1)*w//5,(c//5+1)*h//2)),k,'media/splat/10-12a/')
