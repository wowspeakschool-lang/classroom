"""Листы с белой полупрозрачной дымкой вместо прозрачного фона: python3 dehaze28.py [код_лист …]; без аргументов — только список."""
import sys,glob,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from scipy.ndimage import label,binary_dilation,gaussian_filter
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/d28/'
def st(p):
    a=np.array(Image.open(p).convert('RGBA'))[::3,::3]; al=a[...,3]; w=a[...,:3].min(2)>235
    return os.path.basename(p)[:-4],round(float((w&(al>70)).mean()),3),round(float(((al>20)&(al<200)).mean()),3)
def fix(n):
    im=Image.open(f'{D}{n}.png').convert('RGBA'); w=Image.new('RGBA',im.size,'white'); w=np.array(Image.alpha_composite(w,im)).astype(int); m=w[...,:3].min(2); sp=w[...,:3].max(2)-m
    nw=(m>=228)&(sp<14); lab,_=label(nw); e=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
    sz=np.bincount(lab.ravel()); cap=np.isin(lab,list(e))
    bg=cap; near=binary_dilation(bg,iterations=2)&~bg; A=np.full(m.shape,255.); A[bg]=0; A[near]=np.clip((255-m[near])/70,0,1)*255
    o=w.copy(); o[...,3]=A; Image.fromarray(o.astype('uint8')).save(f'{D}{n}.png'); return n,round(float((A>70).mean()),3)
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex:
        if sys.argv[1:]: print(list(ex.map(fix,sys.argv[1:])))
        else:
            R=sorted(ex.map(st,glob.glob(D+'*.png')),key=lambda r:-r[1]); print([r for r in R if r[1]>.12][:40]); print(sorted(R,key=lambda r:-r[2])[:12])
