"""Замер качества всех картинок тренажёра. list.json (из выгрузки) → metrics.json. Скачивает в кэш, считает параллельно."""
import json,re,os,hashlib,subprocess,sys,numpy as np
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R='/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/tool-results/mcp-Supabase-execute_sql-ajrqzmyceuqa.txt'
C='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/q/'; os.makedirs(C,exist_ok=True)
if not os.path.exists('list.json'):
    s=json.load(open(R))['result']; json.dump(json.loads(re.search(r'\[\{"json_agg":(.*)\}\]\s*</untrusted',s,re.S).group(1)),open('list.json','w'),ensure_ascii=False)
L=json.load(open('list.json')); A='https://app.wowteach.ru/trainer/media/'; B='https://api.wowteach.ru/storage/v1/object/public/word-images/'
full=lambda u:u.replace('@',A,1) if u[0]=='@' else u.replace('#',B,1) if u[0]=='#' else u
path=lambda u:C+hashlib.md5(full(u).encode()).hexdigest()[:16]
def m(u):
    try: im=Image.open(path(u)).convert('RGBA')
    except Exception as e: return u,None
    a=np.array(im).astype(float); H,W=a.shape[:2]; al=a[...,3]; rgb=a[...,:3]*(al[...,None]/255)+255*(1-al[...,None]/255)
    cor=[(0,0),(0,W-1),(H-1,0),(H-1,W-1)]; op=[al[y,x]>200 for y,x in cor]; wh=[rgb[y,x].min()>238 for y,x in cor]
    trans=float((al<30).mean()); bg='прозр' if sum(op)<=1 else 'белый' if sum(o and w for o,w in zip(op,wh))>=3 else 'сцена'
    fg=(al>40)&((rgb.min(2)<236)|((rgb.max(2)-rgb.min(2))>18)) if bg!='прозр' else al>60
    if fg.sum()<50: return u,{'W':W,'H':H,'bg':bg,'empty':1}
    ys=np.where(fg.mean(1)>.004)[0]; xs=np.where(fg.mean(0)>.004)[0]
    if len(ys)==0 or len(xs)==0: ys,xs=np.where(fg)
    y0,y1,x0,x1=ys.min(),ys.max(),xs.min(),xs.max(); ext=max(y1-y0+1,x1-x0+1)
    e=[fg[0:2].any(0).mean(),fg[-2:].any(0).mean(),fg[:,0:2].any(1).mean(),fg[:,-2:].any(1).mean()]
    g=rgb.mean(2)[y0:y1+1,x0:x1+1]; q=Image.fromarray(g.astype('uint8')); h=q.resize((max(1,q.width//2),max(1,q.height//2)),Image.LANCZOS).resize(q.size,Image.BICUBIC)
    d=np.abs(np.array(q).astype(float)-np.array(h)); gy,gx=np.gradient(g); G=np.hypot(gx,gy); mask=G>np.percentile(G,90)
    return u,{'W':W,'H':H,'bg':bg,'ext':int(ext),'fill':round(ext/max(W,H),2),'edge':[round(float(z),2) for z in e],'sharp':round(float(d[mask].mean()/(G[mask].mean()+1e-6)),3),'dark':round(float(((rgb.max(2)<70)&fg).sum()/fg.sum()),3)}
if __name__=='__main__':
    need=[u for u,*_ in L if not os.path.exists(path(u))]; print(len(L),'скачать',len(need),flush=True)
    if need:
        cfg=C+'cfg'; open(cfg,'w').write(''.join(f'url = "{full(u)}"\noutput = "{path(u)}"\n' for u in need))
        subprocess.run(['curl','-sfL','--parallel','--parallel-max','40','-K',cfg])
    if '--dl' in sys.argv: sys.exit()
    with ProcessPoolExecutor() as ex: M=dict(ex.map(m,[u for u,*_ in L],chunksize=40))
    json.dump(M,open('metrics.json','w'),ensure_ascii=False); print('не открылись',[u for u,v in M.items() if v is None][:20])
