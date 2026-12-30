# -*- coding: utf-8 -*-
"""Правки поверх нарезки (запускать один раз после narezka.py): ботинки рабочему, надпись на раме, игровой герой вместо похожего на Марио."""
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
M='/home/user/classroom/media/gg4/'
def op(n): return Image.open(M+n+'.webp').convert('RGB')
def sv(im,n): im.save(M+n+'.webp',quality=92)
# рабочий: ботинки инженера
e=op('u2/engineer').crop((62,506,232,556)); f=op('u2/factory_worker'); e=e.resize((round(170*.93),round(50*.93)),3)
a=np.asarray(e).astype(float); m=np.clip((238-a.min(2))/30,0,1); T=(a.max(2)<125)&(np.arange(a.shape[0])[:,None]>18)&(np.arange(a.shape[1])[None]<143); m*=np.maximum(np.clip((a[...,0]-a[...,2]-18)/14,0,1),T); m[:6]*=0; m=Image.fromarray((m*255).astype('uint8'))
low=f.crop((0,500,600,524)); f.paste(e,(207,513),m); verh=np.asarray(low).astype(int); vm=((verh[...,2]-verh[...,0]>15)&(verh.max(2)<150)); f.paste(low,(0,500),Image.fromarray((vm*255).astype('uint8'))); sv(f,'u2/factory_worker')
# рама велосипеда
def rama(n,p,w):
    im=op(n); a=np.asarray(im).astype(float); k=Image.new('L',im.size,0); ImageDraw.Draw(k).line(p,fill=255,width=w); k=np.asarray(k)>0
    t=k&(a[...,0]>95)&(a.min(2)>85); from scipy import ndimage as nd
    t=nd.binary_dilation(t,iterations=2)&k; blue=np.median(a[k&(a[...,0]<70)&(a[...,2]>110)],axis=0); a[t]=blue
    b=np.asarray(Image.fromarray(a.astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))).astype(float); g=nd.gaussian_filter(t.astype(float),1)[...,None]; g=np.clip(g*1.3,0,1); sv(Image.fromarray((a*(1-g)+b*g).astype('uint8')),n); print(n,blue,t.sum())
rama('u7/speed_up',[(334,390),(384,314)],17); rama('u7/slow_down',[(196,414),(238,340)],13)
# игровой герой
k=op('u6/komiks_beach'); a=np.asarray(k).astype(float).copy(); x0,x1,y0,y1=1134,1170,162,208
l=a[y0:y1,x0-4:x0].mean(1);r=a[y0:y1,x1:x1+4].mean(1);t=np.linspace(0,1,x1-x0)[None,:,None]; a[y0:y1,x0:x1]=l[:,None]*(1-t)+r[:,None]*t
k=Image.fromarray(a.astype('uint8')); q=8; s=Image.new('RGBA',(36*q,46*q),(0,0,0,0)); d=ImageDraw.Draw(s); z=lambda *v:[c*q for c in v]
d.ellipse(z(9,34,17,41),fill='#e8743b'); d.ellipse(z(20,32,28,39),fill='#e8743b')
d.ellipse(z(4,10,32,38),fill='#8a4bd0'); d.ellipse(z(7,12,24,26),fill='#a56be2'); d.line(z(18,11,18,4),fill='#8a4bd0',width=2*q); d.ellipse(z(15,1,21,7),fill='#ffd23e')
d.ellipse(z(14,17,21,26),fill='white'); d.ellipse(z(22,17,29,26),fill='white'); d.ellipse(z(17,20,21,25),fill='#222'); d.ellipse(z(25,20,29,25),fill='#222'); d.arc(z(16,24,27,33),20,160,fill='#3b1766',width=int(1.6*q))
s=s.resize((36,46),Image.LANCZOS); k.paste(s,(x0,y0),s); sv(k,'u6/komiks_beach')
