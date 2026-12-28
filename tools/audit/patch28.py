"""Цифры и псевдобуквы: закраска цветом окружения."""
from hand28 import *
from scipy.ndimage import binary_dilation,gaussian_filter
def paint(d,n,box,tol):
    x0,y0,x1,y1=box; a=np.array(Image.open(P(d,n)).convert('RGBA')); r=a[y0:y1,x0:x1,:3].astype(float); e=np.concatenate([r[:3].reshape(-1,3),r[-3:].reshape(-1,3),r[:,:3].reshape(-1,3),r[:,-3:].reshape(-1,3)]); m=np.median(e,0)
    k=binary_dilation(np.abs(r-m).max(2)>tol,iterations=2); w=(~k).astype(float); s=12; f=np.dstack([gaussian_filter(r[...,c]*w,s)/np.maximum(gaussian_filter(w,s),1e-3) for c in range(3)]); f[gaussian_filter(w,s)<.02]=m
    f+=np.random.default_rng(1).normal(0,3,f.shape[:2])[...,None]; r[k]=f[k]; a[y0:y1,x0:x1,:3]=r.clip(0,255); Image.fromarray(a).save(P(d,n),quality=90,method=5)
paint('s11m7',31,(66,200,136,282),40); paint('s10m7',62,(236,380,284,440),28); paint('s10m7',62,(132,424,172,476),26); paint('s10m7',62,(346,424,390,480),26); paint('s11m7',23,(312,388,414,458),45)
