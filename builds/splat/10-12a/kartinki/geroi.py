"""Новые герои (Анна, 23.12.2026): python(scipy,PIL) geroi.py <лист.webp> имя1 имя2 … ; имя с «-» в конце — отзеркалить. Под новыми именами *_v2."""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
M=os.path.abspath(os.path.dirname(__file__)+'/../../../../media/splat/10-12a')+'/'
im=Image.open(sys.argv[1]).convert('RGBA'); a=np.array(im); a[a[...,3]<16]=0
l,n=nd.label(nd.binary_dilation(a[...,3]>60,iterations=3)); sz=nd.sum(np.ones_like(l),l,range(1,n+1)); o=nd.find_objects(l); N=sys.argv[2:]
big=sorted(np.argsort(sz)[-len(N):],key=lambda i:o[i][1].start)
for i,k in zip(big,N):
    b=a.copy(); b[l!=i+1]=0; p=Image.fromarray(b); p=p.crop(p.getbbox()); q=Image.new('RGBA',(p.width+12,p.height+12)); q.paste(p,(6,6))
    if k[-1]=='-': q=q.transpose(Image.FLIP_LEFT_RIGHT); k=k[:-1]
    q.save(M+k+'_v2.webp',quality=93,method=6); print(k,q.size)
