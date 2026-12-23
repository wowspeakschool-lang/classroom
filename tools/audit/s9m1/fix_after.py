"""После нарезки: полосы на поездах не должны читаться как флаги."""
import numpy as np
from PIL import Image
def hsv(p): return np.array(Image.open(p).convert('RGB').convert('HSV')).astype(int)
def save(h,p): Image.fromarray(h.clip(0,255).astype('uint8'),'HSV').convert('RGB').save(p)
p='cut/003_farewell.png'; h=hsv(p); y,x=np.indices(h.shape[:2])   # синий вагон → зелёный, жёлтая полоса → кремовая
m=(x>120)&(h[...,0]>138)&(h[...,0]<180)&(h[...,1]>70); h[...,0]=np.where(m,h[...,0]-48,h[...,0]); h[...,1]=np.where(m,h[...,1]*.8,h[...,1]); h[...,2]=np.where(m,h[...,2]*.85,h[...,2]); save(h,p)
p='cut/057_all_the_best.png'; h=hsv(p); y,x=np.indices(h.shape[:2])  # красная полоса вагона → синяя
m=(x>370)&(y>185)&(y<330)&((h[...,0]<14)|(h[...,0]>240))&(h[...,1]>120)&(h[...,2]>150); 
m&=(y>185+0*(x)); h[...,0]=np.where(m&(x>395)&(y<290),150,h[...,0]); save(h,p)
