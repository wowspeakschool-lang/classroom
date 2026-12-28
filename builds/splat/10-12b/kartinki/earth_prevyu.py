import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
D='/tmp/claude-0/s/974123487972/scratchpad/'
T=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);h,w,_=T.shape;print(w,h)
N=900;R=430;y,x=np.mgrid[0:N,0:N];X=(x-N/2)/R;Y=-(y-N/2)/R;r2=X*X+Y*Y;m=r2<1;Z=np.sqrt(np.clip(1-r2,0,1))
la0,lo0=np.radians(22),np.radians(60)
s=np.clip(Y*np.cos(la0)+Z*np.sin(la0),-1,1);la=np.arcsin(s);lo=lo0+np.arctan2(X,Z*np.cos(la0)-Y*np.sin(la0))
u=((np.degrees(lo)+180)%360)/360*(w-1);v=(90-np.degrees(la))/180*(h-1)
u0=u.astype(int);v0=v.astype(int);u1=(u0+1)%w;v1=np.minimum(v0+1,h-1);fu=(u-u0)[...,None];fv=(v-v0)[...,None]
C=(T[v0,u0]*(1-fu)+T[v0,u1]*fu)*(1-fv)+(T[v1,u0]*(1-fu)+T[v1,u1]*fu)*fv
C=255*(C/255)**.72*1.08
L=np.clip(-.45*X+.45*Y+.8*Z,0,1);C*=(.35+.75*L)[...,None]
rim=(1-Z)**3;C+=rim[...,None]*np.array([70,150,255])*.75
im=Image.fromarray(np.clip(C,0,255).astype('uint8')).convert('RGBA');im.putalpha(Image.fromarray((np.clip((1-np.sqrt(r2))*R,0,1)*255).astype('uint8')))
bg=Image.open('/home/user/classroom/media/splat/10-12b/bg_lab.webp').convert('RGB').resize((1600,900)).filter(ImageFilter.GaussianBlur(9)).point(lambda q:int(q*.45)).convert('RGBA')
g=Image.new('RGBA',(1600,900));ImageDraw.Draw(g).ellipse([800-452,-2,800+452,902],fill=(120,190,255,150));bg.alpha_composite(g.filter(ImageFilter.GaussianBlur(16)));bg.alpha_composite(im,(350,0));bg.convert('RGB').save(D+'zemlya.png')
