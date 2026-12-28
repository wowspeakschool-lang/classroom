from PIL import Image
import numpy as np
from scipy import ndimage as nd
D='/tmp/claude-0/-home-user-classroom/28688f32-2607-5bdf-bf1c-8d151d5e328a/images/'
L={65:(2,2,['hotel','sax','guitar','basement']),66:(3,2,['wavy','party','eyes','mouth','astro','volcano']),
68:(3,2,['cake8','sideways','runs_side','arm','dive','chin']),70:(3,2,['bus_station','tv_watch','fish','butterfly','flower']),
71:(3,2,['juice','mon_green','mon_purple','mon_orange','snowglobe','buy']),72:(3,2,['triplet','triplet_old','shoes','sneaker','shirt','kiwi']),
73:(3,2,['subway','wallet','hook','mints','bill','canape']),75:(3,2,['cheetah','snail','wheel','bottle','car','food'])}
for i,(c,r,names) in L.items():
    im=Image.open(f'{D}{i}.webp').convert('RGBA'); a=np.array(im); al=a[...,3]
    m=al>40; lab,n=nd.label(nd.binary_dilation(m,iterations=2)); 
    H,W=al.shape; own=np.full(n+1,-1)
    sz=nd.sum(m,lab,range(1,n+1)); com=nd.center_of_mass(m,lab,range(1,n+1))
    for k in range(n):
        if sz[k]<60: continue
        y,x=com[k]; own[k+1]=int(y//(H/r))*c+int(x//(W/c))
    for k,nm in enumerate(names):
        keep=(own==k)[lab]&(lab>0)
        b=a.copy(); b[...,3]=np.where(keep,np.where(al<40,0,al),0)
        ys,xs=np.where(b[...,3]>0); o=Image.fromarray(b[ys.min():ys.max()+1,xs.min():xs.max()+1])
        o.save(f'rez/{nm}.png'); parts=[int(sz[j]) for j in range(n) if own[j+1]==k]
        print(i,nm,o.size,'частей',len(parts),sorted(parts)[-6:])
