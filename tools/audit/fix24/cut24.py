"""Остатки этапов 2 и 4: лист 4×2. Куски раздаются клеткам по центру, подпись — нижний отрезок строк клетки."""
import numpy as np
from PIL import Image
from scipy.ndimage import label,binary_dilation,binary_fill_holes,find_objects
im=Image.open('/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/169.webp').convert('RGBA'); a=np.array(Image.alpha_composite(Image.new('RGBA',im.size,'white'),im).convert('RGB')).astype(int); H,W=a.shape[:2]
T=['a_birthday_party','a_talent_competition','mosquito_bite','be_rude','work_out_do_exercises','take_away','cool_down','chill_out']
fg=(a.min(2)<200)|((a.max(2)-a.min(2))>26); S=Image.new('RGB',(4*400,800),(200,205,215))
for i,t in enumerate(T):
    r,c=divmod(i,4); y0,y1=H*r//2,H*(r+1)//2; x0,x1=W*c//4,W*(c+1)//4
    p=fg[y0:y1,x0+8:x1-8].sum(1)>1; e=y1-y0-1
    while not p[e]: e-=1
    z=e
    while z>0 and (p[z] or e-z<14): z-=1
    m=np.zeros_like(fg); m[y0:y0+z]=fg[y0:y0+z]; lab,k=label(binary_dilation(m,iterations=3)); keep=np.zeros_like(m)
    for j,o in enumerate(find_objects(lab),1):
        if x0<=(o[1].start+o[1].stop)/2<x1 and (lab[o]==j).sum()>60: keep|=lab==j
    keep=binary_fill_holes(keep); b=np.where(keep[...,None],a,255).astype('uint8'); ys,xs=np.where(keep)
    q=Image.fromarray(b[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size); q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS)
    o=Image.new('RGB',(512,512),'white'); o.paste(q,((512-q.width)//2,(512-q.height)//2)); o.save(f'out512/{t}.png'); S.paste(o.resize((394,394)),(c*400,r*400))
    for d in ('/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/'): o.save(d+f's24_{t}.webp',quality=84,method=6)
S.save('preview.jpg',quality=88)
