"""Листы Анны 24.12.2026: мальчик ×3, девочка ×3, вор ×2 → media/splat/10-12a/*_v2; Юки ×4 → media/splat/10-12b/day_*_v2. python (scipy, PIL) deti_vor_yuki.py <превью.png> <лица.png>"""
import sys, os, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..'); A=R+'/media/splat/10-12a/'; B=R+'/media/splat/10-12b/'; KA=R+'/builds/splat/10-12a/kartinki/'; KB=R+'/builds/splat/10-12b/kartinki/'
L=[(KA+'src_boy.webp',A,['boy_wave_v2','boy_point_v2','boy_watch_v2']),(KA+'src_girl.webp',A,['girl_wave_v2','girl_point_v2','girl_watch_v2']),(KA+'src_thief.webp',A,['thief_run_v2','thief_sorry_v2']),(KB+'src_yuki_day.webp',B,['day_go_v2','day_write_v2','day_eat_v2','day_brush_v2'])]
P=[]
for f,out,names in L:
    im=Image.open(f); a=np.array(im.convert('RGBA')); al=a[...,3].astype(float); print(os.path.basename(f),im.size,im.mode,'прозрачно',(al<10).mean().round(2))
    if (al<10).mean()<.1: raise SystemExit('нет прозрачности')
    a[...,3]=np.clip((al-60)/(235-60)*255,0,255).astype('uint8'); l,n=nd.label(nd.binary_dilation(a[...,3]>60,iterations=3)); sz=nd.sum(np.ones_like(l),l,range(1,n+1)); o=nd.find_objects(l)
    big=sorted(np.argsort(sz)[::-1][:len(names)],key=lambda i:o[i][1].start)
    for i,nm in zip(big,names):
        b=a.copy(); b[...,3]=np.where(l==i+1,b[...,3],0); ys,xs=np.where(b[...,3]>12); q=Image.fromarray(b).crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); c=Image.new('RGBA',(q.width+12,q.height+12),(0,0,0,0)); c.paste(q,(6,6)); c.save(out+nm+'.webp',quality=92,method=6); P.append((nm,c)); print(' ',nm,c.size)
S=Image.new('RGB',(1890,1020),(70,90,130)); F=Image.new('RGB',(1880,1420),(70,90,130))
for i,(nm,c) in enumerate(P):
    t=c.copy(); t.thumbnail((305,500)); S.paste(t,((i%6)*315,(i//6)*510),t)
    x=np.array(c)[...,3][:int(c.height*.16)]; s=(x>60).sum(0); cx=int(np.average(np.arange(c.width),weights=s+1e-6)) if 'wave' not in nm else None
    if cx is None:
        y=np.array(c)[...,3][:int(c.height*.1)]; cx=int(np.average(np.arange(c.width),weights=(y>60).sum(0)+1e-6))
    h=int(c.height*(.27 if 'write' not in nm and 'eat' not in nm else .25)); g=c.crop((cx-h//2,0,cx+h//2,h)).resize((465,465),3); F.paste(g,((i%4)*470,(i//4)*472),g)
S.save(sys.argv[1]); F.save(sys.argv[2])
