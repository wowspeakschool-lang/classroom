"""Нарезка листов 5×2: python3 cut_sheets.py plan.json. plan: {"order":{"лист":номер_картинки},"terms":[[слово,перевод],...]}.
Листы режутся параллельно. Подпись может быть в две строки: снимаем все нижние чёрные строки текста."""
import sys,json,os,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import label,binary_dilation,binary_fill_holes,find_objects
sys.path.insert(0,'../../vocab-images'); from lib import fname
I='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/'
P=json.load(open(sys.argv[1])); T=P['terms']
def one(s):
    im=Image.open(f"{I}{P['order'][str(s)]}.webp").convert('RGBA'); a=np.array(Image.alpha_composite(Image.new('RGBA',im.size,'white'),im).convert('RGB')).astype(int); H,W=a.shape[:2]
    fg=(a.min(2)<200)|((a.max(2)-a.min(2))>26); out=[]
    col=(a.max(2)-a.min(2))>40
    for i,(t,tr) in enumerate(T[(s-1)*10:s*10]):
        r,c=divmod(i,5); y0,y1=H*r//2,H*(r+1)//2
        def edge(j):
            if j in(0,5): return W*j//5
            lo=W*j//5-26; k=fg[y0:y0+int((y1-y0)*.86),lo:lo+52].sum(0)+.05*abs(np.arange(52)-26); return lo+int(np.argmin(k))
        x0,x1=edge(c),edge(c+1); p=fg[y0:y1,x0+4:x1-4].sum(1)>1; e=y1-y0-1
        while not p[e]: e-=1
        z=e; cut=None
        while z>0:           # строка за строкой снизу, пока отрезок бесцветный и невысокий
            q=z
            while q>0 and (p[q] or z-q<12): q-=1
            seg=slice(y0+q+1,y0+z+1)
            if z-q<60 and col[seg,x0+4:x1-4].sum()<40: cut=q; z=q
            else: break
            while z>0 and not p[z]: z-=1
        if cut is None: cut=e+1; out.append(f'?? {t} подпись не найдена')
        m=np.zeros_like(fg); m[y0:y0+cut+1]=fg[y0:y0+cut+1]; lab,k=label(binary_dilation(m,iterations=3)); keep=np.zeros_like(m)
        for j,o in enumerate(find_objects(lab),1):
            w=lab[o]==j
            if w.sum()<60: continue
            l,rr=o[1].start,o[1].stop; full=np.zeros_like(m); full[o]=w
            if (l<x0-14 and rr>x0+14) or (l<x1-14 and rr>x1+14):
                full[:,:x0]=False; full[:,x1:]=False
                if full.sum()>1500: keep|=full; out.append(f'шов {t}')
            elif x0<=(l+rr)/2<x1: keep|=full
        keep=binary_fill_holes(keep); b=np.where(keep[...,None],a,255).astype('uint8'); ys,xs=np.where(keep)
        q=Image.fromarray(b[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size)
        if f>1.2: q=q.resize((round(q.width*f),round(q.height*f)),Image.BICUBIC).filter(ImageFilter.UnsharpMask(1.6,90,2))
        else: q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS)
        o=Image.new('RGB',(512,512),'white'); o.paste(q,((512-q.width)//2,(512-q.height)//2)); N=(s-1)*10+i+1; o.save(f'cut/{N:03d}_{fname(t)[:-4]}.png'); out.append((N,round(f,2)))
    return out
if __name__=='__main__':
    n=(len(T)+9)//10
    with ProcessPoolExecutor(4) as ex: R=[y for x in ex.map(one,range(1,n+1)) for y in x]
    print([x for x in R if isinstance(x,str)]); fs=[x[1] for x in R if not isinstance(x,str)]; print('увеличение: мин',min(fs),'среднее',round(sum(fs)/len(fs),2),'макс',max(fs))
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
    for pg in range((len(T)+43)//44):
        ch=list(enumerate(T,1))[pg*44:pg*44+44]; S=Image.new('RGB',(11*215,(len(ch)+10)//11*236),(205,205,205)); d=ImageDraw.Draw(S)
        for i,(N,(t,tr)) in enumerate(ch): x,y=i%11*215,i//11*236; S.paste(Image.open(f'cut/{N:03d}_{fname(t)[:-4]}.png').resize((210,210)),(x,y)); d.text((x+2,y+213),f'{N}. {t}'[:25],fill='black',font=F)
        S.save(f'preview_{pg+1}.jpg',quality=86)
