"""Увеличение 300×300 → 512×512 моделью Real-ESRGAN anime 6B (для рисунков). up(im RGBA) → RGBA 512."""
import torch,numpy as np
from torch import nn
from torch.nn import functional as F
from PIL import Image
class RDB(nn.Module):
    def __init__(s):
        super().__init__()
        for i in range(5): setattr(s,f'conv{i+1}',nn.Conv2d(64+32*i,32 if i<4 else 64,3,1,1))
    def forward(s,x):
        c=[x]
        for i in range(4): c.append(F.leaky_relu(getattr(s,f'conv{i+1}')(torch.cat(c,1)),.2))
        return s.conv5(torch.cat(c,1))*.2+x
class RRDB(nn.Module):
    def __init__(s): super().__init__(); s.rdb1,s.rdb2,s.rdb3=RDB(),RDB(),RDB()
    def forward(s,x): return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class Net(nn.Module):
    def __init__(s):
        super().__init__(); s.conv_first=nn.Conv2d(3,64,3,1,1); s.body=nn.Sequential(*[RRDB() for _ in range(6)])
        for n in('conv_body','conv_up1','conv_up2','conv_hr'): setattr(s,n,nn.Conv2d(64,64,3,1,1))
        s.conv_last=nn.Conv2d(64,3,3,1,1)
    def forward(s,x):
        f=s.conv_first(x); f=f+s.conv_body(s.body(f)); L=lambda t:F.leaky_relu(t,.2)
        f=L(s.conv_up1(F.interpolate(f,scale_factor=2))); f=L(s.conv_up2(F.interpolate(f,scale_factor=2))); return s.conv_last(L(s.conv_hr(f)))
N=Net(); N.load_state_dict(torch.load('/tmp/m/RealESRGAN_x4plus_anime_6B.pth',map_location='cpu',weights_only=True)['params_ema']); N.eval()
def run(rgb):
    with torch.inference_mode(): return N(torch.from_numpy(rgb.transpose(2,0,1)[None].astype('float32')/255))[0].clamp(0,1).numpy().transpose(1,2,0)*255
def up(im,size=512):
    """Цвет на белом; прозрачность увеличивается той же моделью, край очищается от белого."""
    im=im.convert('RGBA'); a=np.array(im); al=a[...,3]; bb=Image.fromarray(al).point(lambda v:255*(v>8)).getbbox(); W=im.width
    p=6; x0,y0,x1,y1=max(0,bb[0]-p),max(0,bb[1]-p),min(W,bb[2]+p),min(W,bb[3]+p); c=im.crop((x0,y0,x1,y1))
    w=Image.new('RGBA',c.size,'white'); w.alpha_composite(c); q=run(np.array(w.convert('RGB'))); m=np.array(c)[...,3]
    if m.min()<250: A=run(np.repeat(m[...,None],3,2)).mean(2)
    else: A=np.full(q.shape[:2],255.)
    k=np.maximum(A/255,.12)[...,None]; q=np.where((A<250)[...,None],np.clip((q-255*(1-k))/k,0,255),q)
    v=np.dstack([q*A[...,None]/255,A]); s=size/W; z=(max(1,round(c.width*s)),max(1,round(c.height*s)))
    ch=[np.array(Image.fromarray(v[...,i].astype('float32')).resize(z,Image.LANCZOS)) for i in range(4)]; aa=np.clip(ch[3],0,255)
    r=np.dstack([np.clip(x*255/np.maximum(aa,1),0,255) for x in ch[:3]]+[aa]).round().astype('uint8')
    o=Image.new('RGBA',(size,size),(255,255,255,0)); o.paste(Image.fromarray(r),(round(x0*s),round(y0*s))); return o
