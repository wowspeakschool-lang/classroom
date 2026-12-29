import json,sys,glob,re,subprocess,numpy as np
from faster_whisper import WhisperModel
p,n=map(int,sys.argv[1:3]); M=[WhisperModel(k,compute_type='int8',cpu_threads=1) for k in('base.en','small.en')]
G={}
for k in glob.glob('st/*.jsonl'):
    for l in open(k):
        try: r=json.loads(l); G[r['u']]=r
        except Exception: pass
R=[r for k in sorted(glob.glob('pach_[0-9].json')) for r in json.load(open(k)) if r.get('o')]; R.sort(key=lambda r:r['u'])
nm=lambda s:re.sub('[^a-z0-9]','',re.sub(r'\[\[.*?\]\]','',s.lower()))
def au(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
def t(m,a): return ' '.join(x.text.strip() for x in m.transcribe(a,beam_size=1,temperature=0,without_timestamps=True,condition_on_previous_text=False,max_new_tokens=24)[0])
with open(f'rasp_{p}.jsonl','w') as o:
    for r in R[p::n]:
        if r['u'] in G: r=G[r['u']]
        else:
            b=au(r['o']); r['po']=t(M[0],b)
            if nm(r['po'])==nm(r['t']): r['do']='-'
            else:
                a=au('f/'+r['u'].replace('/','_')); r['do1']=t(M[0],a)
                r['po1']=r['po']
                if nm(r['do1'])==nm(r['po']): r['do']=r['do1']
                else: r['po']=t(M[1],b); r['do']=t(M[1],a)
        o.write(json.dumps(r,ensure_ascii=False)+'\n'); o.flush()
