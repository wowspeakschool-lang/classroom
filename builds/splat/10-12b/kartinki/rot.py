"""Индия, рот крупно: кадр 1140×941, чёрный фон (потерянная прозрачность) → размытая ванная; налёт — отдельный слой mouth_coat.webp. python (scipy, PIL) rot.py <превью.png>"""
import os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
H=os.path.dirname(os.path.abspath(__file__))+'/';M=os.path.abspath(H+'../../../..')+'/media/splat/10-12b/'
im=Image.open(H+'src_india_mouth.webp').convert('RGB');a=np.array(im).astype(float);lum=a.max(-1)
l,n=nd.label(lum<7);sz=nd.sum(np.ones_like(l),l,range(1,n+1));core=np.isin(l,[i+1 for i in range(n) if sz[i]>1500]);core[:,:700]=False;near=nd.binary_dilation(core,iterations=26);near[:470]=False
al=np.where(near,np.clip((lum-34)/70,0,1),1);al=nd.gaussian_filter(al,.8)[...,None]
bg=Image.open(M+'bg_india.webp').convert('RGB').resize(im.size).filter(ImageFilter.GaussianBlur(22));b=np.array(bg).astype(float)
o=Image.fromarray(np.clip(a*al+b*(1-al),0,255).astype('uint8'));X0,X1=267,1407;o.crop((X0,0,X1,941)).save(M+'mouth.webp',quality=91,method=6)
P=[(640,392),(640,450),(652,560),(668,660),(694,760),(732,836),(790,876),(845,884),(900,876),(948,836),(980,760),(1003,660),(1018,560),(1032,450),(1040,392),(1024,356),(960,352),(935,364),(850,366),(765,364),(735,352),(655,356)]
m=Image.new('L',im.size,0);ImageDraw.Draw(m).polygon(P,fill=255);k=np.array(m)/255.;k=nd.gaussian_filter(nd.binary_erosion(k>.5,iterations=10).astype(float),9)
r=np.random.default_rng(7);z=lambda s:(lambda q:(q-q.min())/(q.max()-q.min()))(nd.gaussian_filter(r.random(k.shape),s))
yy=np.mgrid[0:941,0:1672][0];t=.55*z(26)+.3*z(8)+.15*z(2.2);t=np.clip((t-.36)*2.6,0,1)*(1.05-.35*(yy-360)/520);A=np.clip(k*(.42+.58*t),0,1)*.93
c=np.zeros(k.shape+(4,));c[...,0]=248;c[...,1]=241;c[...,2]=214;c[...,:3]-=(z(5)[...,None]*26);c[...,3]=A*255
C=Image.fromarray(np.clip(c,0,255).astype('uint8')).crop((X0,0,X1,941));C.save(M+'mouth_coat.webp',quality=88,method=6)
q=Image.open(M+'mouth.webp').convert('RGBA');S=Image.new('RGB',(1900,784));S.paste(q.resize((945,780)),(0,0));q.alpha_composite(C);S.paste(q.resize((945,780)),(953,0));S.save(sys.argv[1])
