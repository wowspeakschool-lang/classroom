"""Второй замер: после снятия белого фона — где рисунок упёрся в край (обрезан), есть ли белая плашка."""
import json,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import label
from measure import path
def f(u):
    im=Image.open(path(u)).convert('RGBA'); im.thumbnail((256,256),Image.LANCZOS); a=np.array(im).astype(int); al=a[...,3]; rgb=a[...,:3]
    near=(al<40)|((rgb.min(2)>236)&(rgb.max(2)-rgb.min(2)<14)); p=np.pad(near,1,constant_values=True); lab,_=label(p); bg=(lab==lab[0,0])[1:-1,1:-1]
    fg=~bg; plate=float((bg&(al>200)).mean()); H,W=fg.shape
    if fg.sum()<30: return u,None
    # край листа и край непрозрачной области (обрезка до вставки в квадрат)
    op=al>200; ys=np.where(op.mean(1)>.3)[0]; xs=np.where(op.mean(0)>.3)[0]; y0,y1,x0,x1=(ys[0],ys[-1],xs[0],xs[-1]) if len(ys) and len(xs) else (0,H-1,0,W-1)
    e=[fg[y0:y0+2].any(0).mean(),fg[y1-1:y1+1].any(0).mean(),fg[:,x0:x0+2].any(1).mean(),fg[:,x1-1:x1+1].any(1).mean()]
    ink=float(((rgb.max(2)<75)&fg).sum()/fg.sum())
    return u,{'plate':round(plate,3),'cut':[round(float(x),2) for x in e],'rect':(int(y0),int(y1),int(x0),int(x1)),'size':(H,W),'ink':round(ink,3)}
if __name__=='__main__':
    L=json.load(open('list.json'))
    with ProcessPoolExecutor() as ex: M=dict(ex.map(f,[x[0] for x in L],chunksize=60))
    json.dump(M,open('metrics2.json','w'))
