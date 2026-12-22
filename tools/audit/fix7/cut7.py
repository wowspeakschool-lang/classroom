"""Листы 1–4 этапа 7: python3 cut7.py → out512/NNN_слово.png (белый фон). Куски листа раздаются клеткам по центру."""
import sys, os, json, numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import label, binary_dilation, binary_fill_holes, find_objects
sys.path.insert(0,'../../vocab-images'); from lib import fname
I='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/images/'
ORDER={1:166,2:167,3:164,4:165}
import importlib.util as U; q=U.spec_from_file_location('r','../s7_redo.py'); r_=U.module_from_spec(q); q.loader.exec_module(r_); A=[(x[1],x[2],0) for x in r_.D]
os.makedirs('out512',exist_ok=True); idx=[]
for s in range(1,5):
    T=A[(s-1)*10:s*10]; im0=Image.open(f'{I}{ORDER[s]}.webp').convert('RGBA'); a=np.array(Image.alpha_composite(Image.new('RGBA',im0.size,'white'),im0).convert('RGB')).astype(int); H,W=a.shape[:2]
    fg=(a.min(2)<200)|((a.max(2)-a.min(2))>26)
    if 0:   # тонкая серая сетка
        g=(a.max(2)-a.min(2))<30
        for x in range(W):
            if ((a[:,x].min(1)<236)&(a[:,x].min(1)>120)).mean()>.75 : fg[:,max(0,x-1):x+2]=False
        for y in range(H):
            if ((a[y].min(1)<236)&(a[y].min(1)>120)).mean()>.75: fg[max(0,y-1):y+2]=False
    for r in range(2):
        row=T[r*5:r*5+5]; n=len(row); b=[W*i/n for i in range(n+1)] if n==5 else None
        y0,y1=H*r//2,H*(r+1)//2
        # граница между соседями — самый пустой столбец рядом с делением клетки
        band=fg[y0:y0+int((y1-y0)*.86)]; ink=band.sum(0)
        for i in range(1,n):
            lo=int(b[i])-26; b[i]=lo+int(np.argmin(ink[lo:lo+52]+.05*abs(np.arange(52)-26)))
        if s==3 and r==1: b[3]=1026   # track | interchange стоят почти вплотную
        for c,(t,tr,_) in enumerate(row):
            x0,x1=int(b[c]),int(b[c+1]); p=fg[y0:y1,x0+12:x1-12].sum(1)>1
            y=y1-y0-1
            while not p[y]: y-=1
            # подпись: идём вверх до просвета, минимум 14 строк
            e=y; z=y
            while z>0 and (p[z] or e-z<14*H//887): z-=1
            cut=y0+z
            m=np.zeros_like(fg); m[y0:cut]=fg[y0:cut]
            d=binary_dilation(m,iterations=3); lab,k=label(d); keep=np.zeros_like(d)
            for i,o in enumerate(find_objects(lab),1):
                cx=(o[1].start+o[1].stop)/2
                w=lab==i
                ht=o[0].stop-o[0].start
                if ht<20 and o[1].stop-o[1].start<24 and o[0].stop>cut-22 and (a[o].max(2)[fg[o]]<110).mean()>.5: continue   # точка от i
                if o[1].start<x0-14 and o[1].stop>x0+14 or o[1].start<x1-14 and o[1].stop>x1+14:   # срослось с соседом — режем по границе
                    w=w.copy(); w[:,:x0]=False; w[:,x1:]=False
                    if w.sum()>1500: keep|=w; print('шов',(s-1)*10+r*5+c+1,t,w.sum())
                elif x0<=cx<x1 and (lab[o]==i).sum()>60: keep|=w
            wide=[o for i,o in enumerate(find_objects(label(keep)[0]),1) if o[1].stop-o[1].start>1.25*(x1-x0)]
            keep=binary_fill_holes(keep); im=np.where(keep[...,None],a,255).astype('uint8')
            ys,xs=np.where(keep); q=Image.fromarray(im[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size)
            q=q.resize((round(q.width*f),round(q.height*f)),Image.LANCZOS); o=Image.new('RGB',(512,512),'white'); o.paste(q,((512-q.width)//2,(512-q.height)//2))
            N=(s-1)*10+r*5+c+1; fn=f'{N:03d}_{fname(t)[:-4]}.png'; o.save('out512/'+fn); idx.append([N,t,tr,fn])
            if wide or cut-y0<250*H//887: print('?',N,t,'cut',cut-y0,'wide',len(wide))
json.dump(idx,open('index.json','w'),ensure_ascii=False)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
for pg in range(1):
    ch=idx[pg*45:pg*45+45]; S=Image.new('RGB',(9*215,(len(ch)+8)//9*252),(205,205,205)); d=ImageDraw.Draw(S)
    for i,(N,t,tr,fn) in enumerate(ch):
        x,y=i%9*215,i//9*252; S.paste(Image.open('out512/'+fn).resize((210,210),Image.LANCZOS),(x,y)); d.text((x+2,y+212),f'{N}. {t}'[:24],fill='black',font=F); d.text((x+2,y+230),tr[:24],fill=(70,70,70),font=F)
    S.save(f'preview_{pg+1}.jpg',quality=88)
print(len(idx))
# --- ручные правки после нарезки ---
p='out512/037_stand_for.png'; h=np.array(Image.open(p).convert('RGB').convert('HSV')).astype(int)
m=(h[...,0]>138)&(h[...,0]<184)&(h[...,1]>30); h[...,0]=np.where(m,h[...,0]+40,h[...,0]); h[...,1]=np.where(m,h[...,1]*.85,h[...,1])
Image.fromarray(h.clip(0,255).astype('uint8'),'HSV').convert('RGB').save(p)   # синий → фиолетовый: команда, а не государственный флаг
