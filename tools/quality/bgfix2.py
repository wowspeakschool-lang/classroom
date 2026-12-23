"""Шаг 2: белая плашка → прозрачный фон. Прозрачно только белое, связанное с краем; мягкий край.
Вход: list.json+metrics2.json (plate>.02) + картинки из map1/left1. Выход: scratchpad/bg/<md5>.webp и bg.json {url: имя}."""
import json,os,hashlib,re,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import label,binary_dilation,find_objects
from measure import path
OUT='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/bg/'
def f(u):
    im=Image.open(path(u)).convert('RGBA'); a=np.array(im).astype(float); al=a[...,3]; rgb=a[...,:3]; mn=rgb.min(2); sp=rgb.max(2)-mn
    white=(al<40)|((mn>243)&(sp<9)); p=np.pad(white,1,constant_values=True); lab,_=label(p); bg=(lab==lab[0,0])[1:-1,1:-1]
    plate=float((bg&(al>200)).mean())
    if plate<.02: return u,None,plate
    fg0=~bg&(al>40); ys=np.where(fg0.any(1))[0]; mid=(ys[0]+ys[-1])/2 if len(ys) else 0
    # запечённая тень: светло-серое, примыкает к фону, ниже середины, небольшое → полупрозрачное (на белом вид тот же)
    lt=(mn>205)&(sp<14)&~bg; lab2,_=label(lt); touch=np.unique(lab2[binary_dilation(bg,iterations=2)&lt]); sh=np.zeros_like(bg)
    for j,o in enumerate(find_objects(lab2),1):
        if j not in touch: continue
        w=lab2[o]==j; n=w.sum(); cy=np.where(w)[0].mean()+o[0].start
        if n<.07*fg0.sum() and cy>mid+.25*(ys[-1]-mid): sh[o]|=w
    # мягкий край: рядом с фоном прозрачность по удалённости от белого, цвет очищается от белой примеси
    near=binary_dilation(bg,iterations=2)&~bg; A=np.where(bg,0,al)
    k=np.clip((255-mn)/70,0,1); lum=near&(mn>150); A=np.where(lum,np.minimum(A,k*255),A)
    kk=np.maximum(k,.08)[...,None]; dec=np.clip((rgb-255*(1-kk))/kk,0,255); rgb=np.where(lum[...,None],dec,rgb)
    k2=np.clip((255-mn)/255,0,1); A=np.where(sh,k2*255,A); rgb=np.where(sh[...,None],0,rgb)
    o=np.dstack([rgb,A]).round().astype('uint8'); n='q_'+hashlib.md5(u.encode()).hexdigest()[:16]+'.webp'
    Image.fromarray(o).save(OUT+n,quality=90,method=4); return u,n,plate
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); M=json.load(open('metrics2.json')); rep={}
    L=json.load(open('bg_use.json')); BAD={49,50,369,465,626,570}; ab=lambda u:u.replace('https://app.wowteach.ru/trainer/media/','@').replace('https://api.wowteach.ru/storage/v1/object/public/word-images/','#'); U=[x[0] for i,x in enumerate(L,1) if i not in BAD and '/word-images/' not in x[0]]; U=[ab(u) if ab(u) in M else u for u in U]
    with ProcessPoolExecutor() as ex: R=list(ex.map(f,U,chunksize=25))
    json.dump([[u,n,p] for u,n,p in R if n],open('bg2.json','w')); print(len(U),sum(1 for r in R if r[1]))
