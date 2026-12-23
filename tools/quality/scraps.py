"""Обрывки соседних картинок: мелкие куски у самого бокового края холста."""
import json,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw
from scipy.ndimage import label,find_objects
from measure import path
cm=dict(map(tuple,json.load(open('clean_map.json')))); U=sorted({v for a,v in json.load(open('map1.json'))}|set(cm))
loc=lambda u:'/home/user/gp/trainer/media/clean/'+cm[u] if u in cm else path(u)
def f(u):
    a=np.array(Image.open(loc(u)).convert('RGBA')); al=a[...,3]>60; H,W=al.shape
    if al.mean()>.95: return u,[]
    l,n=label(al); tot=al.sum(); xs=np.where(al.any(0))[0]; r=[]
    for j,o in enumerate(find_objects(l),1):
        w=(l[o]==j).sum(); x0,x1=o[1].start,o[1].stop
        if 8<w<.006*tot and (x0<=xs[0]+3 or x1>=xs[-1]-2) and x1-x0<.05*W: r.append((o[0].start,o[0].stop,x0,x1))
    return u,r
if __name__=='__main__':
    with ProcessPoolExecutor() as ex: R=[r for r in ex.map(f,U,chunksize=40) if r[1]]
    print(len(U),len(R)); json.dump(R,open('scraps.json','w')); S=Image.new('RGB',(12*160,((len(R)+11)//12)*160),(120,170,215)); d=ImageDraw.Draw(S)
    for i,(u,b) in enumerate(R):
        im=Image.open(loc(u)).convert('RGBA'); k=158/im.width; im=im.resize((158,158)); X,Y=i%12*160,i//12*160; S.paste(im,(X,Y),im); d.text((X+2,Y),str(i),fill='red')
        for y0,y1,x0,x1 in b: d.rectangle((X+x0*k-3,Y+y0*k-3,X+x1*k+3,Y+y1*k+3),outline='red')
    S.save('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/z.jpg',quality=90)
