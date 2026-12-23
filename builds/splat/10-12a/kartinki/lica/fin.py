import numpy as np,cv2
from PIL import Image
D='/tmp/claude-0/s/974123487972/scratchpad/';M='/home/user/classroom/media/splat/10-12a/'
# стереть призрак линзы и нитку справа от лица: (x от, y от, x до, y до) в координатах маленького исходника
ER={'dir_panic':[(127,50,140,87)],'dir_happy':[(198,40,215,95)]}
S=Image.new('RGB',(1900,1330),(120,85,60));x=5
for n in('seller','dir_panic','addis_think','addis_happy','dir_happy'):
    o=Image.open(D+'old/'+n+'.webp').convert('RGBA');g=np.array(Image.open(D+f'gf/{n}_gfpg.png')).astype('float32');H,W=g.shape[:2]
    oa=np.array(o).astype('float32');al=oa[...,3:]/255;pm=np.dstack([oa[...,:3]*al,oa[...,3]]);L=cv2.resize(pm,(W,H),interpolation=cv2.INTER_CUBIC);A=np.clip(L[...,3],0,255);rgb=L[...,:3]/np.maximum(A[...,None]/255,.02)
    solid=cv2.GaussianBlur((cv2.erode((A>200).astype('uint8'),np.ones((9,9)))).astype('float32'),(0,0),4)[...,None]
    a=np.clip((A-110)/105,0,1);
    for b in ER.get(n,[]):
        k=W/o.width;x0,y0,x1,y1=[int(v*k) for v in b];a[y0:y1,x0:min(x1,W)]=0
    r=np.dstack([np.clip(g[...,:3]*solid+rgb*(1-solid),0,255),a*255]).astype('uint8');im=Image.fromarray(r);im.save(M+n+'_v2.webp',quality=93,method=6)
    h=int(H*.42);c=im.crop((0,0,W,h));c=c.crop(c.getbbox());q=c.copy();q.thumbnail((375,560));S.paste(q,(x,5),q)
    f=im.copy();f.thumbnail((370,700));S.paste(f,(x,600),f);x+=380
S.save(D+'t1.png')
