import json,sys,os,re,numpy as np,subprocess
import syn
from faster_whisper import WhisperModel
K,N=int(sys.argv[1]),int(sys.argv[2]); L=json.load(open('list.json'))[K::N]; os.makedirs('out',exist_ok=True)
B=WhisperModel('base.en',compute_type='int8',cpu_threads=1); m=WhisperModel('small.en',compute_type='int8',cpu_threads=1)
NM=dict(a='ˈeɪ',b='bˈiː',c='sˈiː',d='dˈiː',e='ˈiː',f='ˈɛf',g='dʒˈiː',h='ˈeɪtʃ',i='ˈaɪ',j='dʒˈeɪ',k='kˈeɪ',l='ˈɛl',m='ˈɛm',n='ˈɛn',o='ˈoʊ',p='pˈiː',q='kjˈuː',r='ˈɑːɹ',s='ˈɛs',t='tˈiː',u='jˈuː',v='vˈiː',w='dˈʌbəljˌuː',x='ˈɛks',y='wˈaɪ',z='zˈɛd')
SP={'a':'[[ə]].','the':'[[ðə]].','z':'[[zˈɛd]].','sam_spells_it_s_a_m':'Sam spells it: [[ˈɛs]], [[ˈeɪ]], [[ˈɛm]].','dan_spells_it_d_a_n':'Dan spells it: [[dˈiː]], [[ˈeɪ]], [[ˈɛn]].','the_list_is_from_a_to_z':'The list is from [[ˈeɪ]] to [[zˈɛd]].','shh':'[[ʃːː]].','i_am_agent_x':'I am Agent [[ˈɛks]]!'}
eq={'two':'to','too':'to','2':'to','1':'one','10':'ten','9':'nine','6':'six','3':'three','see':'c','sea':'c','hey':'a','read':'red','meat':'meet','there':'their','whos':'who is'}
nz=lambda t:' '.join(eq.get(w,w) for w in re.sub(r'[^a-z0-9 ]','',t.lower().replace('-',' ')).split())
def text(s,t):
    if s in SP: return SP[s]
    if s.startswith('name_'): return f'[[{NM[s[5:]]}]].'
    t=t.replace('“','').replace('”','').replace(' — ',', ').replace('…','.').strip()
    if t.isupper() and len(t)>1: t=t.lower()
    return t if t[-1] in '.!?' else t+'.'
def hear(a,sr,m):
    r=subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar','16000','-f','f32le','-'],input=a.astype(np.float32).tobytes(),capture_output=True).stdout
    return ' '.join(x.text.strip() for x in m.transcribe(np.concatenate([np.zeros(4000,np.float32),np.frombuffer(r,np.float32),np.zeros(6000,np.float32)]),language='en',beam_size=2)[0])
def trim(a,sr):
    h=int(sr*.01); e=np.array([np.sqrt((a[i:i+h]**2).mean()) for i in range(0,len(a)-h,h)]); p=e.max(); g=np.where(e>p*.02)[0]
    s=max(0,g[0]*h-int(.03*sr)); f=min(len(a),(g[-1]+1)*h+int(.05*sr)); a=a[s:f].copy(); n=int(.008*sr); q=int(.04*sr); a[:n]*=np.linspace(0,1,n); a[-q:]*=np.linspace(1,0,q); return a
for s,t in L:
    if os.path.exists(f'out/{s}.mp3'): continue
    phrase=' ' in t and not s.startswith('name'); best=None
    skip=s.startswith('name_') or s in('a','the','z','shh') or 'spells' in s
    for k in range(1 if skip else 7):
        a,sr=syn.piper(text(s,t),'amy',[1.2,1.3,1.15,1.35,1.25,1.4,1.1][k] if not phrase else [1.2,1.25,1.15,1.3,1.1,1.35,1.2][k]); a=trim(a,sr); good=lambda w:nz(w)==nz(t); w=hear(a,sr,B); ok=good(w)
        if not ok and not skip: w=hear(a,sr,m); ok=good(w)
        if best is None or ok: best=(a,sr,w,k,ok)
        if ok: break
    syn.save(best[0],best[1],f'out/{s}.mp3'); print(json.dumps([s,t,best[2],best[3],bool(best[4])],ensure_ascii=False),flush=True)
