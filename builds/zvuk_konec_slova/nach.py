import json,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
SR=22050
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def an(r):
    a=rd('f/'+r['u'].replace('/','_')); h=110; n=len(a)//h
    e=np.sqrt((a[:n*h].reshape(n,h)**2).mean(1)+1e-12); e=np.convolve(e,np.ones(3)/3,'same'); db=20*np.log10(e/e.max())
    i=int(np.argmax(db>-20))             # громкое начало слова
    # шум до него: сколько мс выше -55 дБ и его уровень
    pre=db[:i]; act=pre>-55
    return dict(t=r['t'],u=r['u'],g=r['g'],on=i*5,noise=int(act.sum()*5),lev=round(float(np.median(pre[act])),1) if act.any() else None,first=int(np.argmax(db>-55))*5,prof=[int(x) for x in db[:min(i+8,80)][::4]])
R=json.load(open('r.json'))
with ThreadPoolExecutor(12) as p: Q=list(p.map(an,R))
json.dump(Q,open('nach.json','w'),ensure_ascii=False)
def grp(u): return 'vych28' if 'vych28' in u else 'r28' if '_28.mp3' in u else 'tts' if 'uploads/' in u else 'other'
# первые буквы, где шума в начале быть не должно: гласные, b d g j l m n r w y, p t k c
for g in('vych28','r28','tts'):
    q=[x for x in Q if grp(x['u'])==g and len(x['t'].split())==1 and x['t'][0].lower() not in 'sfhvztc[']
    z=[x for x in q if x['noise']>=80]
    print(g,len(q),'shum>=80ms',len(z),'medn noise',np.median([x['noise'] for x in q]),'medn onset',np.median([x['on'] for x in q]))
    for x in sorted(z,key=lambda x:-x['noise'])[:8]: print('  ',x['t'],x['noise'],x['lev'],'on',x['on'],x['prof'],x['g'])
out={o['u'] for o in json.load(open('out.json'))}
print('--- 8 slov')
for x in Q:
    if x['u'] in out: print(x['t'],'noise',x['noise'],'lev',x['lev'],'first',x['first'],'on',x['on'],x['prof'])
