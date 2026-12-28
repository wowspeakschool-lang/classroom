"""Ручные правки после cut28: poly(папка,№,[(x,y)…в долях листа]) — вырезать многоугольником; wipe(папка,№,(x0,y0,x1,y1) в 512) — стереть и вписать заново."""
import json,glob,numpy as np
from PIL import Image,ImageDraw
def save(a,p):
    al=a[...,3]; ys,xs=np.where(al>40); q=Image.fromarray(a[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size); q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS)
    o=Image.new('RGBA',(512,512),(255,255,255,0)); o.paste(q,((512-q.width)//2,(512-q.height)//2)); o.save(p,quality=90,method=5)
def P(d,n): return glob.glob(f'{d}/out/{d}_{n:03d}_*')[0]
def poly(d,n,pts):
    pl=json.load(open(d+'/plan.json')); im=Image.open(pl['order'][str((n-1)//10+1)]).convert('RGBA'); W,H=im.size; m=Image.new('L',im.size); ImageDraw.Draw(m).polygon([(x*W,y*H) for x,y in pts],fill=255)
    a=np.array(im); al=a[...,3].astype(float); al=np.clip((al-24)/(231-24),0,1)*255; a[...,3]=np.where(np.array(m)>0,al,0); save(a,P(d,n))
def wipe(d,n,*B):
    a=np.array(Image.open(P(d,n)).convert('RGBA'))
    for x0,y0,x1,y1 in B: a[y0:y1,x0:x1,3]=0
    save(a,P(d,n))
def rows(d,n):
    pl=json.load(open(d+'/plan.json')); return pl['order'][str((n-1)//10+1)]
def trim(d,n,y):
    a=np.array(Image.open(P(d,n)).convert('RGBA')); a[y:,:,3]=0; save(a,P(d,n))
