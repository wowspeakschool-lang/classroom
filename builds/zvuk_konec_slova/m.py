import json,subprocess,numpy as np,sys
from concurrent.futures import ThreadPoolExecutor
SR=16000
def an(x):
    f='f/'+x[0].replace('/','_')
    try: a=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
    except Exception: return None
    if len(a)<1600: return None
    h=80; n=len(a)//h; e=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1)+1e-12); e=np.convolve(e,np.ones(3)/3,'same')
    db=20*np.log10(e/e.max())
    on=db>-38
    # сегменты
    seg=[];s=None
    for i,v in enumerate(on):
        if v and s is None: s=i
        if not v and s is not None: seg.append([s,i]); s=None
    if s is not None: seg.append([s,len(on)])
    m=[]
    for q in seg:
        if m and q[0]-m[-1][1]<10: m[-1][1]=q[1]   # склейка <50 мс
        else: m.append(q)
    m=[q for q in m if q[1]-q[0]>=3]
    if not m: return None
    last=m[-1]; gap=(last[0]-m[-2][1])*5 if len(m)>1 else 0
    return dict(u=x[0],t=x[1],g=x[3],n=x[4],dur=round(len(a)/SR,2),voice=(m[-1][1]-m[0][0])*5,seg=len(m),gap=gap,last=(last[1]-last[0])*5,lastdb=round(float(db[last[0]:last[1]].max()),1),tail=round(len(a)/SR*1000-last[1]*5),cut=round(float(db[-3:].max()),1))
L=json.load(open('sel.json'))
with ThreadPoolExecutor(12) as p: R=[r for r in p.map(an,L) if r]
json.dump(R,open('r.json','w'),ensure_ascii=False)
def grp(u): return 'vych28' if 'vych28' in u else 'r28' if '_28.mp3' in u else 'tts' if 'uploads/' in u else 'other'
for g in('vych28','r28','other','tts'):
    Q=[r for r in R if grp(r['u'])==g]
    one=[r for r in Q if len(r['t'].strip('. ').split())==1 and '[' not in r['t']]
    b=[r for r in one if r['seg']>1 and r['lastdb']<-12]
    print(g,len(Q),'odno slovo',len(one),'medn. ms/bukva',round(np.median([r['voice']/max(1,len(r['t'].strip('.'))) for r in one])) if one else '', 'medn zvuk',np.median([r['voice'] for r in one]) if one else '','hvost-chavk',len(b),'obryv',sum(r['cut']>-30 for r in one))
    for r in sorted(b,key=lambda r:-r['lastdb'])[:12]: print('   ',r['t'],r['u'][-45:],r['gap'],r['last'],r['lastdb'],r['g'])
