"""Чистка короткой записи синтеза: шум/вдох перед словом убираем, призвук в конце смягчаем."""
import json,subprocess,numpy as np,re,base64
from concurrent.futures import ThreadPoolExecutor
SR=22050; H=110
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def wr(a,o,tempo=None):
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-']+(['-af',f'atempo={tempo}'] if tempo else [])+['-q:a','4',o],input=a.astype(np.float32).tobytes(),check=True)
def db_(a):
    n=len(a)//H; e=np.sqrt((a[:n*H].reshape(n,H)**2).mean(1)+1e-12); e=np.convolve(e,np.ones(3)/3,'same'); return 20*np.log10(e/e.max())
def fix(a):
    db=db_(a); i=int(np.argmax(db>-20)); j=i
    # назад от громкого начала, пока звук не уйдёт под порог шума на 20 мс - это и есть начало слова
    fl=float(np.median(db[:20])) if i>30 else -70   # уровень шума до слова
    th=min(-38,max(-58,fl+6))
    while j>0 and not (db[max(0,j-4):j]<th).all(): j-=1
    st=max(0,j*H-int(.03*SR)); b=a[st:].copy(); f=int(.025*SR); b[:f]*=np.linspace(0,1,f)
    db=db_(b); on=db>-38; seg=[]; s=None
    for k,v in enumerate(list(on)+[False]):
        if v and s is None: s=k
        if not v and s is not None:
            if seg and s-seg[-1][1]<10: seg[-1][1]=k
            else: seg.append([s,k])
            s=None
    seg=[q for q in seg if q[1]-q[0]>=3]
    if len(seg)>1:
        x=seg[-1][0]*H; b=b[:x+int(.07*SR)]; t=len(b)-x; p=int(.015*SR)
        b[x:]*=0.5*np.concatenate([np.ones(p),np.linspace(1,0,t-p)**1.5])
    else:
        x=min(len(b),seg[-1][1]*H+int(.06*SR)); b=b[:x]; p=int(.05*SR); b[-p:]*=np.linspace(1,0,p)
    return np.concatenate([np.zeros(int(.08*SR)),b,np.zeros(int(.12*SR))]).astype(np.float32), j*5
if __name__=='__main__':
    Q=json.load(open('nach.json')); O={o['u'] for o in json.load(open('out.json'))}
    W=['jacket.','park.','purple.','desert.','yoghurt.','grapes.','lorry.','cake.','Cat.','leg.','sat.']
    out=[]
    for w in W:
        c=[x for x in Q if x['t']==w]; c.sort(key=lambda x:(x['u'] not in O,-x['noise'])); x=c[0]
        nm=w.strip('.').lower(); a=rd('f/'+x['u'].replace('/','_')); b,j=fix(a)
        wr(a,f'v2/{nm}_0.mp3'); wr(b,f'v2/{nm}_1.mp3'); wr(b,f'v2/{nm}_2.mp3',1.15)
        d=db_(b); k=int(np.argmax(d>-20))
        out.append(dict(w=nm,g=x['g'],u=x['u'])); print(nm,x['g'],'srezano ms',j,'bylo shuma',x['noise'],'stalo',int((d[:k]>-55).sum()*5))
    json.dump(out,open('out2.json','w'),ensure_ascii=False)
