import json,subprocess,numpy as np
R=json.load(open('r.json')); SR=22050
short=[r for r in R if len(r['t'].split())==1 and '[' not in r['t'] and len(r['t'].strip('.'))<=5]
short.sort(key=lambda r:-r['voice'])
print('samye dlinnye:'); 
for r in short[:22]: print('  ',r['t'],r['voice'],'ms',r['u'][-40:],r['g'],'mest',r['n'])
W=['jacket.','cake.','park.','Cat.','big.','leg.','T-shirt.','sat.']
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).copy()
def wr(a,o,tempo=None):
    c=['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-']+(['-af',f'atempo={tempo}'] if tempo else [])+['-q:a','4',o]
    subprocess.run(c,input=a.astype(np.float32).tobytes(),check=True)
out=[]
for w in W:
    c=[r for r in R if r['t']==w and r['seg']>1 and r['gap']>=50 and r['lastdb']>-28]
    if not c: print('net',w); continue
    r=max(c,key=lambda r:r['last']*1+r['lastdb']*5); a=rd('f/'+r['u'].replace('/','_'))
    end=len(a)-int(r['tail']*SR/1000); st=end-int(r['last']*SR/1000)
    b=a[:st+int(.07*SR)].copy(); k=int(.07*SR); seg=b[st:]; n=len(seg)
    env=np.concatenate([np.ones(min(n,int(.015*SR))),np.linspace(1,0,max(0,n-int(.015*SR)))**1.5])*0.5
    b[st:]=seg*env[:n]; b=np.concatenate([b,np.zeros(int(.12*SR))])
    nm=w.strip('.').lower(); wr(a,f'v/{nm}_0.mp3'); wr(b,f'v/{nm}_1.mp3'); wr(b,f'v/{nm}_2.mp3',1.15)
    out.append(dict(w=nm,**{k:r[k] for k in('u','g','n','voice','last','gap','lastdb')})); print(out[-1])
json.dump(out,open('out.json','w'),ensure_ascii=False)
