"""Мелкие правки: знак на майке (cater for), цифры на мониторе (upgrade), нашивка-флажок (airless)."""
import glob,numpy as np
from PIL import Image,ImageFilter
def fill(p,box,mode):
    f=glob.glob(p)[0]; im=Image.open(f).convert('RGBA'); a=np.array(im); x0,y0,x1,y1=box; r=a[y0:y1,x0:x1,:3].astype(float)
    if mode=='gray':   # цветные пиксели нашивки → кремовый скафандр
        q=((r[...,2]>r[...,0]-8)|(r[...,0]-r[...,1]>45))&(r.max(2)>95); r=np.where(q[...,None],np.array([222,208,190])*(.75+.25*r.mean(2,keepdims=True)/255),r)
    else:
        e=np.concatenate([a[y0-2:y0,x0:x1,:3].reshape(-1,3),a[y1:y1+2,x0:x1,:3].reshape(-1,3)]); m=np.median(e,0); n=np.random.default_rng(1).normal(0,3,(y1-y0,x1-x0,1)); r=m+n
    a[y0:y1,x0:x1,:3]=np.clip(r,0,255); Image.fromarray(a).save(f,quality=88,method=5)
if __name__=='__main__':
    import sys
    fill('s9m4/out/s9m4_010_*',(324,284,346,304),'med'); fill('s9m4/out/s9m4_045_*',(186,360,218,378),'med'); fill('s9m4/out/s9m4_045_*',(112,366,146,384),'med')
    fill('s9m2/out/s9m2_001_*',(180,148,200,172),'gray')
