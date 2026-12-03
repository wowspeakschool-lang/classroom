"""Нарезка первой партии картинок New Year 7–9 (03.12.2026). Вход — картинки из чата (images/52–56)."""
import sys
from PIL import Image, ImageChops
import numpy as np
SRC=sys.argv[1]; OUT='/home/user/classroom/media/newyear/7-9/'
def save(im,name,q=86,maxw=None):
    if maxw and im.width>maxw: im=im.resize((maxw,round(im.height*maxw/im.width)),Image.LANCZOS)
    im.save(OUT+name+'.webp','WEBP',quality=q,method=6); print(name,im.size,im.mode)
# сцены
a=Image.open(SRC+'/52.webp').convert('RGB'); b=Image.open(SRC+'/53.webp').convert('RGB')
d=np.asarray(ImageChops.difference(a,b).convert('L'))
print('diff mean',d.mean().round(2),'share>40',(d>40).mean().round(3))
save(a,'square_dark',84); save(b,'square_lit',84)
save(Image.open(SRC+'/54.webp').convert('RGB'),'globe_desk',84)
# листы: вырезаем по альфе
def runs(mask,gap):
    """отрезки непустых индексов, разделённые пустыми промежутками >= gap"""
    idx=np.where(mask)[0]; out=[]; st=idx[0]; pr=idx[0]
    for k in idx[1:]:
        if k-pr>gap: out.append((st,pr+1)); st=k
        pr=k
    out.append((st,pr+1)); return out
def cut(path,names,rows=1,pad=0.08,gap=12):
    im=Image.open(path).convert('RGBA'); al=np.asarray(im)[:,:,3]>20
    print(path,'transparent share',round(1-al.mean(),3))
    boxes=[]
    for y0,y1 in (runs(al.any(1),gap) if rows>1 else [(0,al.shape[0])]):
        for x0,x1 in runs(al[y0:y1].any(0),gap):
            sub=al[y0:y1,x0:x1]; ys=np.where(sub.any(1))[0]
            if sub.sum()<2000: continue
            boxes.append((x0,y0+ys[0],x1,y0+ys[-1]+1))
    print('found',len(boxes),'need',len(names))
    for bx,nm in zip(boxes,names):
        c=im.crop(bx); s=max(c.size); p=int(s*pad)
        can=Image.new('RGBA',(c.width+2*p,c.height+2*p),(0,0,0,0)); can.paste(c,(p,p)); save(can,nm,88)
cut(SRC+'/55.webp',['guide_wave','guide_point','guide_jump'])
cut(SRC+'/56.webp',rows=2,names=['w_house','w_tree','w_star','w_bell','w_snowman','w_snow','w_window','w_lights'])
