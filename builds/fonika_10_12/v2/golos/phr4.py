import sys; from plan4 import *; from vo import *; from faster_whisper import WhisperModel; from form import F
k,n=int(sys.argv[1]),int(sys.argv[2]); L=list(todo.items())[k::n]; import os
B=WhisperModel('base.en',compute_type='int8',cpu_threads=1); m=WhisperModel('small.en',compute_type='int8',cpu_threads=1)
eq={'two':'to','too':'to','1':'one','zed':'z','zee':'z','their':'there','whos':'who has'}
nz=lambda t:' '.join(eq.get(x,x) for x in re.sub(r'[^a-z0-9 ]','',t.lower().replace('-',' ').replace('—',' ').replace("'",'')).split())
hear=lambda a,M:' '.join(x.text.strip() for x in M.transcribe(np.concatenate([np.zeros(4000,np.float32),a,np.zeros(6000,np.float32)]),language='en',beam_size=2)[0])
for s,t in L:
    if os.path.exists(f'p4/{s}.pkl'): continue
    x=t.replace('“','').replace('”','').replace(' — ',', '); x=x if x[-1] in '.!?' else x+'.'
    if t.startswith('A, B'): x='[[ˈeɪ]], [[bˈiː]], [[sˈiː]], [[dˈiː]]. [[fɹʌm ˈeɪ tə zˈɛd]].'
    C=[]
    for ls in (1.3,1.4,1.3,1.2):
        a,sr=syn.piper(x,'amy',ls); a=trim(a,sr); r=rs(a,sr); h1,h2=hear(r,m),hear(r,B); C.append(((nz(h1)==nz(t))*2+(nz(h2)==nz(t)),'amy',ls,h1,h2,a,sr))
        if sum(c[0]==3 for c in C)==2: break
    C.sort(key=lambda c:-c[0]); pickle.dump(C[:2],open(f'p4/{s}.pkl','wb')); print(C[0][0],t,'|',len(C),'' if C[0][0]==3 else C[0][3:5],flush=True)
