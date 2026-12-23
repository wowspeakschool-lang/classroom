"""Рваность края: доля почти белых непрозрачных пикселей вдоль границы прозрачности."""
import json,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import binary_dilation
O='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/bg/'
def f(x):
    a=np.array(Image.open(O+x[1]).convert('RGBA')).astype(int); al=a[...,3]; mn=a[...,:3].min(2); sp=a[...,:3].max(2)-mn
    t=al<30; b=binary_dilation(t,iterations=3)&(al>200); w=b&(mn>222)&(sp<20); shadow=((al>30)&(al<=60)&(a[...,:3].max(2)<5)).sum()
    return x[0],x[1],round(float(w.sum()/max(1,b.sum())),3)
if __name__=='__main__':
    with ProcessPoolExecutor() as ex: R=list(ex.map(f,json.load(open('bg2.json')),chunksize=40))
    json.dump(R,open('dirty.json','w')); v=np.array([r[2] for r in R]); print([(t,int((v<t).sum())) for t in(.01,.02,.04,.06,.1,.2,1.1)])
    import random; random.seed(1); S=Image.new('RGB',(12*160,8*160),(120,170,215))
    for k,(lo,hi) in enumerate([(0,.01),(.01,.02),(.02,.04),(.04,.06),(.06,.1),(.1,.15),(.15,.25),(.25,1.1)]):
        for i,r in enumerate(random.sample([r for r in R if lo<=r[2]<hi],12) if sum(lo<=r[2]<hi for r in R)>=12 else [r for r in R if lo<=r[2]<hi]):
            im=Image.open(O+r[1]).convert('RGBA').resize((158,158)); S.paste(im,(i*160,k*160),im)
    S.save(O+'../z.jpg',quality=92)
