"""Нарезка неровных листов: подписи ищет tesseract, границы — по самым пустым столбцам/строкам. python3 cut28.py <папка> … (plan.json внутри).
Пишет <папка>/out/<папка>_NNN_слово.webp, preview_N.jpg, warn.json."""
import sys,json,os,re,io,glob,subprocess,difflib,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image,ImageDraw,ImageFont,ImageFilter
from scipy.ndimage import label,binary_dilation,find_objects
sys.path.insert(0,'../vocab-images'); from lib import fname
K=lambda s:re.sub(r'[^a-z]','',s.lower())
def ocr(im,box,psm):
    x0,y0,x1,y1=map(int,box); w=Image.new('RGB',(x1-x0,y1-y0),'white'); c=im.crop((x0,y0,x1,y1)); w.paste(c,(0,0),c); b=io.BytesIO(); w.save(b,'PNG')
    t=subprocess.run(['tesseract','-','-','--psm',str(psm),'-l','eng','tsv'],input=b.getvalue(),capture_output=True,env={**os.environ,'OMP_THREAD_LIMIT':'1'}).stdout.decode(errors='ignore'); L={}
    for r in t.split('\n')[1:]:
        r=r.split('\t')
        if len(r)<12 or not K(r[11]): continue
        a,b_,ww,h=map(int,r[6:10]); L.setdefault(tuple(r[1:5]),[]).append((a+x0,b_+y0,a+ww+x0,b_+h+y0,K(r[11])))
    return L
def one(a):
    d,s=a; P=json.load(open(f'{d}/plan.json')); ts=[t[0] for t in P['terms'][(s-1)*10:s*10]]; im=Image.open(P['order'][str(s)]).convert('RGBA'); A=np.array(im); al=A[...,3]; H,W=al.shape; k=W/1774
    fg=al>70; rgb=A[...,:3].astype(int); col=fg&((rgb.max(2)-rgb.min(2))>40); warn=[]; n=len(ts); lay=P.get('layout',{}).get(str(s)) or [(n+1)//2,n-(n+1)//2]
    # слова подписей: каждый термин ищем в строках OCR
    words=[w for L in ocr(im,(0,0,W,H),11).values() for w in L]; found={}
    for i,t in enumerate(ts):
        toks=[K(x) for x in re.split(r'[\s/\-]+',t) if len(K(x))>2]; row=0 if i<lay[0] else 1; c=i-(0 if row==0 else lay[0]); m=lay[row]; cx=W*(c+.5)/m
        h=[w for w in words if (w[1]>H*.28 if row==0 else w[1]>H*.7) and (w[3]<H*.6 if row==0 else True) and abs((w[0]+w[2])/2-cx)<W/m*.75 and w[3]-w[1]<70*k and any(difflib.SequenceMatcher(None,w[4],x).ratio()>.7 for x in toks)]
        if h: found[i]=(min(w[0] for w in h),min(w[1] for w in h),max(w[2] for w in h),max(w[3] for w in h))
    out=[]; i0=0; top=0; sub=0
    for r,m in enumerate(lay):
        if not m: continue
        F=[found[i] for i in range(i0,i0+m) if i in found]
        if not F: warn.append(f'лист {s} ряд {r+1}: подписи не найдены'); med=(H*.43 if r==0 else H*.93)
        else: med=float(np.median([f[1] for f in F]))
        if str(s) in P.get('cap',{}) and r<len(P['cap'][str(s)]): med=P['cap'][str(s)][r]*H
        bot=max([f[3] for f in F if f[3]<med+95*k] or [med+40*k]); 
        nxt=H
        if r==0 and len([x for x in lay if x])>1:
            lo=int(bot+2); hi=int(min(H*.72,bot+110*k)); q=fg[lo:hi].sum(1); z=np.where(q<=q.min()+2)[0]; nxt=lo+int(z[0] if len(z)<3 else z[min(len(z)-1,6)])
        caps=[found.get(i0+j) for j in range(m)]; cx=[(c[0]+c[2])/2 if c else W*(j+.5)/m for j,c in enumerate(caps)]; E=[0]; pt=int(med-6*k)
        for j in range(m-1):
            mid=(cx[j]+cx[j+1])/2; w=int((cx[j+1]-cx[j])*.42); lo=int(max(E[-1]+20,mid-w)); hi=int(min(W-1,mid+w)); q=fg[top:pt,lo:hi].sum(0).astype(float); mn=q.min(); z=np.where(q<=mn)[0]
            # середина самой широкой пустоты
            g=np.split(z,np.where(np.diff(z)>1)[0]+1); g=max(g,key=lambda v:len(v)-abs((v[0]+v[-1])/2-(mid-lo))/40); E.append(lo+int((g[0]+g[-1])//2))
            if mn>3: warn.append(f'касание {ts[i0+j]} | {ts[i0+j+1]} ({int(mn)})')
        E.append(W)
        for j in range(m):
            t=ts[i0+j]; x0,x1=E[j],E[j+1]; c=caps[j]; y1=int((c[1] if c and abs(c[1]-med)<45*k else med)-3*k)
            M=np.zeros_like(fg); ok=c and abs(c[1]-med)<45*k; y2=int(min(H,c[3]+8*k)) if ok else y1; M[sub:y2,x0:x1]=fg[sub:y2,x0:x1]
            for tr in (0,1):
                lab,_=label(binary_dilation(M,iterations=1)); keep=np.zeros_like(M); obs=find_objects(lab); tp=[o[0].start for o in obs]; sz=[((lab[o]==q+1)&M[o]).sum() if tp[q]<=y1-5*k else 0 for q,o in enumerate(obs)]; big=max(sz) if sz else 0
                if tr or not ok or big==0: break
                bb=obs[int(np.argmax(sz))]; mm=(lab==int(np.argmax(sz))+1)&M; zone=mm[int(c[1]+8*k):y2,max(0,int(c[0]-14*k)):int(c[2]+14*k)]; zc=col[int(c[1]+8*k):y2,max(0,int(c[0]-14*k)):int(c[2]+14*k)]
                if zone.sum()<60*k or (zone&zc).sum()>zone.sum()*.35: break
                warn.append(f'слиплось с подписью {t}'); M[y1:y2,max(0,int(c[0]-14*k)):int(c[2]+14*k)]=False
            for q,o in enumerate(obs):
                edge=(o[1].start<=x0+3 and x0>0) or (o[1].stop>=x1-3 and x1<W) 
                side=(o[1].stop<=x0+.07*(x1-x0) and x0>0) or (o[1].start>=x1-.07*(x1-x0) and x1<W)
                mm=lab[o]==q+1; wd=o[1].stop-o[1].start; c0=(M[o]&mm); oh=max(1,o[0].stop-o[0].start); bi=int(np.argmax(sz)); bo=obs[bi][1]
                lf,rt=c0[:,2:5].any(1).sum()/oh,c0[:,-5:-2].any(1).sum()/oh
                cut=q!=bi and sz[q]<big*.06 and wd<.17*(x1-x0) and ((o[1].stop<=bo.start+.12*(x1-x0) and lf>.55 and o[1].start<x0+.2*(x1-x0)) or (o[1].start>=bo.stop-.12*(x1-x0) and rt>.55 and o[1].stop>x1-.2*(x1-x0)))
                if cut or sz[q]==0 or o[0].stop<=top+2 and top>0 or (o[0].start>y1-30*k and sz[q]<big*.01) or sz[q]<30*k or (edge and sz[q]<big*.03) or (side and sz[q]<big*.012): continue
                keep[o]|=lab[o]==q+1
            ys,xs=np.where(keep&M)
            if len(ys)<500: warn.append(f'ПУСТО {t}'); ys,xs=np.array([0,9]),np.array([0,9])
            if fg[y1-1:y1+1,x0:x1].sum()>12*k: pass
            B=A.copy(); a2=np.where(keep,al,0).astype(float); B[...,3]=np.clip((a2-24)/(231-24),0,1)*255
            q=Image.fromarray(B[ys.min():ys.max()+1,xs.min():xs.max()+1]); f=488/max(q.size); z=(max(1,round(q.width*f)),max(1,round(q.height*f)))
            v=np.array(q).astype(float); v[...,:3]*=v[...,3:]/255; ch=[np.array(Image.fromarray(v[...,e].astype('float32')).resize(z,Image.LANCZOS)) for e in range(4)]; aa=np.clip(ch[3],0,255)
            rg=np.dstack([np.clip(x*255/np.maximum(aa,1),0,255) for x in ch[:3]]).astype('uint8')
            if f>1.2: rg=np.array(Image.fromarray(rg).filter(ImageFilter.UnsharpMask(1.6,80,2)))
            q=Image.fromarray(np.dstack([rg,aa.astype('uint8')])); o=Image.new('RGBA',(512,512),(255,255,255,0)); o.paste(q,((512-q.width)//2,(512-q.height)//2))
            N=(s-1)*10+i0+j+1; o.save(f'{d}/out/{d}_{N:03d}_{fname(t)[:-4].rstrip(".")}.webp',quality=88,method=4); out.append((N,round(f,2)))
        i0+=m; top=nxt; sub=int(max(bot+2,nxt-40*k)) if r==0 else 0
    return d,s,out,warn
if __name__=='__main__':
    J=[]
    for a in sys.argv[1:]:
        d,_,sh=a.partition(':'); os.makedirs(d+'/out',exist_ok=True); P=json.load(open(d+'/plan.json')); S=[int(x) for x in sh.split(',')] if sh else [int(x) for x in P['order']]
        if not sh: [os.remove(f) for f in glob.glob(d+'/out/*')+glob.glob(d+'/preview*')]
        J+=[(d,s) for s in S]
    with ProcessPoolExecutor(4) as ex: R=list(ex.map(one,J))
    F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
    for r in R:
        if r[3]: print(r[0],r[1],r[3])
    for d in dict.fromkeys(j[0] for j in J):
        T=json.load(open(d+'/plan.json'))['terms']; L=sorted(glob.glob(d+'/out/*.webp')); assert len(L)==len(T),(d,len(L),len(T))
        for pg in range((len(L)+39)//40):
            ch=L[pg*40:pg*40+40]; S=Image.new('RGB',(8*246,(len(ch)+7)//8*284),(150,195,230)); D=ImageDraw.Draw(S)
            for i,p in enumerate(ch): x,y=i%8*246,i//8*284; im=Image.open(p).resize((242,242)); S.paste(im,(x,y),im); N=pg*40+i; D.text((x+2,y+243),f'{N+1}. {T[N][0]}'[:28]+'\n'+T[N][1][:28],fill='black',font=F)
            S.save(f'{d}/preview_{pg+1}.jpg',quality=88)
