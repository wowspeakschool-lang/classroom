"""Картинки 23.12.2026: герои у раковины, старая щётка, мяч, сцены «найди лишнее», вода без пены, край кольца. Запуск из корня репозитория:
python kartinki_23dek.py <папка вложений чата> <папка чётких спрайтов (chetkost.py)>"""
from PIL import Image
import numpy as np, os, shutil, sys
from scipy import ndimage
I,SR=sys.argv[1]+'/',sys.argv[2]+'/';M='media/splat/7-9a/'
for f in os.listdir(SR): shutil.copy(SR+f,M+f)
a=np.array(Image.open(I+'275.webp').convert('RGBA'))
def save(p,n,h=None,q=90):
    if h:p=p.resize((round(p.width*h/p.height),h),Image.LANCZOS)
    p.save(M+n+'.webp',quality=q,method=6);print(n,p.size)
box=lambda q:Image.fromarray(q[np.where(q[...,3]>20)[0].min():np.where(q[...,3]>20)[0].max()+1,np.where(q[...,3]>20)[1].min():np.where(q[...,3]>20)[1].max()+1])
for i,nm in enumerate(['boy_dirty','boy_wash','boy_clean','girl_dirty','girl_wash','girl_clean']):
    c,r=i%3,i//3;p=box(a[r*560:(r+1)*560,c*560:(c+1)*560].copy());z=Image.new('RGBA',(p.width+16,p.height+16));z.paste(p,(8,8));save(z,nm)
b=np.array(Image.open(I+'276.webp').convert('RGBA'));q=b[:,:950].copy();H,W=q.shape[:2];yy,xx=np.mgrid[:H,:W]
q[...,3]=(q[...,3]*np.where(yy<285,np.clip((xx-(168-.18*(yy-150)))/3,0,1),1)).astype('uint8');save(box(q),'n_change')
save(box(b[:,950:].copy()),'ball',500)
for i,n in ((277,'7-9a/sc_dentist'),(278,'7-9a/sc_canteen'),(279,'7-9a/sc_newsroom'),(280,'10-12a/sc_egypt'),(281,'10-12a/sc_babylon'),(282,'10-12a/sc_england')): Image.open(I+f'{i}.webp').convert('RGB').save(f'media/splat/{n}.webp',quality=84,method=6)
Image.open(I+'278.webp').convert('RGB').crop((70,450,470,680)).resize((1000,575),Image.LANCZOS).save(M+'soap.webp',quality=88)
shutil.copy('media/splat/10-12a/salt.webp',M+'sugar.webp')
for g in('boy','girl'):
    a=np.array(Image.open(M+g+'_wash.webp').convert('RGBA')).astype(float);H,W=a.shape[:2];yy,xx=np.mgrid[:H,:W];r=np.exp(-(((xx-W*.625)/(W*.13))**4+((yy-H*.475)/(H*.085))**4));mx=a[...,:3].max(-1);mn=a[...,:3].min(-1);w=r*np.clip((mn-165)/45,0,1)*np.clip((.3-(mx-mn)/np.maximum(mx,1))/.12,0,1)
    t=np.stack([mn*.62,mn*.86,mn+8],-1).clip(0,255);a[...,:3]=a[...,:3]*(1-w[...,None])+t*w[...,None];Image.fromarray(a.clip(0,255).astype('uint8')).save(M+g+'_rinse.webp',quality=90,method=6)
g=np.array(Image.open(M+'bg_gym.webp').convert('RGB')).astype(int);x0,x1,y0,y1=930,1075,295,410;c=g[y0:y1,x0:x1];R,G,B=c[...,0],c[...,1],c[...,2];Y,X=np.mgrid[y0:y1,x0:x1]
wh=np.clip((c.min(-1)-188)/40,0,1)*((c.max(-1)-c.min(-1))<45);org=((R>170)&(G<150)&(B<110)).astype(float)
k=np.clip((Y-310)/82,0,1);inn=(X>951+20*k)&(X<1053-22*k)&(Y>306)&(Y<394)
A=np.maximum(wh*inn,org*((Y>305)&(Y<320)&(X>945)&(X<1057)));Image.fromarray(np.dstack([c.astype('uint8'),(A*255).astype('uint8')])).resize(((x1-x0)*2,(y1-y0)*2),Image.LANCZOS).save(M+'hoop.webp',quality=92)
