"""Шаг 2: белая плашка → прозрачный фон. Прозрачно только белое, связанное с краем; мягкий край.
Вход: list.json+metrics2.json (plate>.02) + картинки из map1/left1. Выход: scratchpad/bg/<md5>.webp и bg.json {url: имя}."""
import json,os,hashlib,re,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import label,binary_dilation,gaussian_filter
from measure import path
OUT='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/bg/'
def f(u):
    im=Image.open(path(u)).convert('RGBA'); a=np.array(im).astype(float); al=a[...,3]; rgb=a[...,:3]; mn=rgb.min(2); sp=rgb.max(2)-mn
    white=(al<40)|((mn>243)&(sp<9)); p=np.pad(white,1,constant_values=True); lab,_=label(p); bg=(lab==lab[0,0])[1:-1,1:-1]
    plate=float((bg&(al>200)).mean())
    if plate<.02: return u,None,plate
    # мягкий край: рядом с фоном прозрачность по удалённости от белого, цвет очищается от белой примеси
    near=binary_dilation(bg,iterations=2)&~bg; A=np.where(bg,0,al)
    k=np.clip((255-mn)/70,0,1); lum=near&(mn>150); A=np.where(lum,np.minimum(A,k*255),A)
    kk=np.maximum(k,.08)[...,None]; dec=np.clip((rgb-255*(1-kk))/kk,0,255); rgb=np.where(lum[...,None],dec,rgb)
    o=np.dstack([rgb,A]).round().astype('uint8'); n='q_'+hashlib.md5(u.encode()).hexdigest()[:16]+'.webp'
    Image.fromarray(o).save(OUT+n,quality=90,method=4); return u,n,plate
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); M=json.load(open('metrics2.json')); rep={}
    U=[u for u,m in M.items() if m and m['plate']>.02 and '/word-images/' not in u]
    with ProcessPoolExecutor() as ex: R=list(ex.map(f,U,chunksize=25))
    json.dump([[u,n,p] for u,n,p in R if n],open('bg.json','w')); print(len(U),sum(1 for r in R if r[1]))
