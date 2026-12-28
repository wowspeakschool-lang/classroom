"""Нарезка листов с НАСТОЯЩИМ альфа-каналом: python3 ../cut_alpha.py plan.json <префикс> (из папки модуля).
plan: {"order":{"лист":номер_картинки},"terms":[[слово,перевод]]}. Пишет out/<префикс>NNN_слово.webp 512×512 и preview_N.jpg (голубой фон)."""
import sys,json,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import label,binary_dilation,find_objects
sys.path.insert(0,'../../vocab-images'); from lib import fname
I='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/'
P=json.load(open(sys.argv[1])); T=P['terms']; pre=sys.argv[2]
def one(s):
    a=np.array(Image.open(P['order'][str(s)] if str(P['order'][str(s)]).startswith('/') else f"{I}{P['order'][str(s)]}.webp").convert('RGBA')); H,W=a.shape[:2]; al=a[...,3]; rgb=a[...,:3].astype(int)
    fg=al>70; col=fg&((rgb.max(2)-rgb.min(2))>40); ts=T[(s-1)*10:s*10]; h=(len(ts)+1)//2; out=[]
    for i,(t,tr) in enumerate(ts):
        n=h if i<h else len(ts)-h; r=0 if i<h else 1; c=i if i<h else i-h; y0,y1=H*r//2,H*(r+1)//2
        def edge(j):
            if j in(0,n): return W*j//n
            lo=W*j//n-26; k=fg[y0:y0+int((y1-y0)*.8),lo:lo+52].sum(0)+.05*abs(np.arange(52)-26); return lo+int(np.argmin(k))
        x0,x1=edge(c),edge(c+1); p=fg[y0:y1,x0+4:x1-4].sum(1)>1; e=y1-y0-1
        while not p[e]: e-=1
        z=e; cut=None
        while z>0:
            q=z
            while q>0 and (p[q] or z-q<12): q-=1
            seg=slice(y0+q+1,y0+z+1)
            if z-q<60 and col[seg,x0+4:x1-4].sum()<40: cut=q; z=q
            else: break
            while z>0 and not p[z]: z-=1
        if cut is None: cut=e+1; out.append(f'?? {t} подпись не найдена')
        m=np.zeros_like(fg); m[y0:y0+cut+1]=fg[y0:y0+cut+1]; lab,_=label(binary_dilation(m,iterations=3)); keep=np.zeros_like(m)
        for j,o in enumerate(find_objects(lab),1):
            w=lab[o]==j
            if (w&m[o]).sum()<25: continue
            l,rr=o[1].start,o[1].stop
            if (l<x0-14 and rr>x0+14) or (l<x1-14 and rr>x1+14): out.append(f'шов {t}')
            if x0<=(l+rr)/2<x1: keep[o]|=w
        b=a.copy(); A=np.where(keep,al,0).astype(float); A=np.clip((A-24)/(231-24),0,1)*255; b[...,3]=A; ys,xs=np.where(A>30)
        q=Image.fromarray(b[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size); z=(round(q.width*f),round(q.height*f))
        v=np.array(q).astype(float); v[...,:3]*=v[...,3:]/255; ch=[np.array(Image.fromarray(v[...,k].astype('float32')).resize(z,Image.LANCZOS)) for k in range(4)]; aa=np.clip(ch[3],0,255)
        rg=np.dstack([np.clip(x*255/np.maximum(aa,1),0,255) for x in ch[:3]]).astype('uint8')
        if f>1.2: rg=np.array(Image.fromarray(rg).filter(ImageFilter.UnsharpMask(1.6,80,2)))
        q=Image.fromarray(np.dstack([rg,aa.astype('uint8')])); o=Image.new('RGBA',(512,512),(255,255,255,0)); o.paste(q,((512-q.width)//2,(512-q.height)//2))
        N=(s-1)*10+i+1; o.save(f'out/{pre}{N:03d}_{fname(t)[:-4].rstrip(".")}.webp',quality=88,method=5); out.append((N,round(f,2)))
    return out
if __name__=='__main__':
    os.makedirs('out',exist_ok=True); n=(len(T)+9)//10
    with ProcessPoolExecutor(4) as ex: R=[y for x in ex.map(one,range(1,n+1)) for y in x]
    print([x for x in R if isinstance(x,str)]); fs=[x[1] for x in R if not isinstance(x,str)]; print('увеличение',min(fs),max(fs))
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15); import glob
    L=sorted(glob.glob(f'out/{pre}*.webp')); assert len(L)==len(T),(len(L),len(T))
    for pg in range((len(L)+34)//35):
        ch=L[pg*35:pg*35+35]; S=Image.new('RGB',(7*285,(len(ch)+6)//7*306),(150,195,230)); d=ImageDraw.Draw(S)
        for i,p in enumerate(ch): x,y=i%7*285,i//7*306; im=Image.open(p).resize((282,282)); S.paste(im,(x,y),im); N=pg*35+i; d.text((x+2,y+285),f'{N+1}. {T[N][0]}'[:32],fill='black',font=F)
        S.save(f'preview_{pre}{pg+1}.jpg',quality=88)
