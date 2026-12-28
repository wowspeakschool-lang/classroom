"""Рогатка: рожки и кожанка из листа Анны (23.12.2026) + превью с резинками. python (scipy, PIL) rogatka.py <лист> <превью.png>"""
import sys, os, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
R=os.path.abspath(os.path.dirname(__file__)+'/../../../..'); M=R+'/media/splat/10-12b/'
im=Image.open(sys.argv[1]).convert('RGBA'); a=np.array(im); print(im.size,'прозрачно',(a[...,3]<10).mean().round(2),'угол',a[4,4])
if (a[...,3]<10).mean()<.1:
    w=(a[...,:3].min(-1)>246); a[...,3]=np.where(w,0,255)
l,n=nd.label(a[...,3]>40); sz=nd.sum(np.ones_like(l),l,range(1,n+1)); o=nd.find_objects(l)
big=sorted(np.argsort(sz)[-2:],key=lambda i:o[i][1].start)
for i,name in zip(big,('sling_fork','sling_pouch')):
    m=nd.binary_dilation(l==i+1,iterations=2); b=a.copy(); b[...,3]=np.where(m,b[...,3],0)
    s=o[i]; p=Image.fromarray(b).crop((max(0,s[1].start-6),max(0,s[0].start-6),s[1].stop+6,s[0].stop+6)); p.save(M+name+'.webp',quality=92,method=6); print(name,p.size)
f=Image.open(M+'sling_fork.webp').convert('RGBA'); p=Image.open(M+'sling_pouch.webp').convert('RGBA'); t=Image.open(M+'tooth.webp').convert('RGBA')
bg=Image.open(M+'bg_korea.webp').convert('RGBA').resize((1600,900)); S=Image.new('RGB',(1620*2-20,900))
f=f.resize((int(f.width*560/f.height),560)); W,H=f.size
for k,(pw,py) in enumerate([(230,600),(330,770)]):
    c=bg.copy(); x0,y0=800-W//2,310; c.alpha_composite(f,(x0,y0)); q=p.resize((pw,int(p.height*pw/p.width))); px,yy=800-pw//2,py-q.height//2
    d=Image.new('RGBA',(3200,1800)); g=ImageDraw.Draw(d); w=2*(17-3*k)
    for a0,b0 in (((x0+W*.135,y0+H*.128),(px+pw*.1,yy+q.height*.27)),((x0+W*.865,y0+H*.128),(px+pw*.9,yy+q.height*.27))):
        for col,ww in (((140,40,36,255),w),((212,78,66,255),int(w*.68))): g.line([a0[0]*2,a0[1]*2,b0[0]*2,b0[1]*2],fill=col,width=ww); [g.ellipse([z[0]*2-ww/2,z[1]*2-ww/2,z[0]*2+ww/2,z[1]*2+ww/2],fill=col) for z in(a0,b0)]
    z=t.resize((int(t.width*pw*.5/t.height),int(pw*.5))); c.alpha_composite(d.resize((1600,900))); c.alpha_composite(z,(800-z.width//2,yy-int(z.height*.52))); c.alpha_composite(q,(px,yy)); S.paste(c.convert('RGB'),(k*1620,0))
S.resize((1900,int(1900*900/S.width))).save(sys.argv[2])
