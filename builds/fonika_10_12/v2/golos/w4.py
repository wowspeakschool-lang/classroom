import sys,pickle,os; from vo import *; import phon; from form import F; from faster_whisper import WhisperModel
phon.SPEC.update({'was':'w o z','guitar':'g i t ɑ','volcano':'v o l k ei n ou','sam':'s a m'})
TX={'guitar':['guitar','[[ɡɪtˈɑːɹ]]','[[ɡɪtˈɑː]]'],'volcano':['volcano','[[vɒlkˈeɪnəʊ]]'],'was':['was','[[wˈɒz]]'],'it':['it','[[ˈɪt]]'],'thin':['thin','[[θˈɪn]]'],'sam':['Sam'],'shub':['shub','[[ʃˈʌb]]'],'thish':['[[θˈɪʃ]]'],'thub':['[[θˈʌb]]'],'shig':['[[ʃˈɪɡ]]'],'chob':['[[tʃˈɒb]]'],'chup':['[[tʃˈʌp]]'],'sheb':['[[ʃˈɛb]]'],'shan':['shan']}
SP={'shub':'ʃ u b','thish':'θ i ʃ','thub':'θ u b','shig':'ʃ i g','chob':'tʃ o b','chup':'tʃ u p','sheb':'ʃ e b','shan':'ʃ a n'}; phon.SPEC.update(SP)
s=sess(1); M=WhisperModel('small.en',compute_type='int8',cpu_threads=1)
OK={'was':'was','it':'it','thin':'thin','sam':'sam','guitar':'guitar','volcano':'volcano'}
for w in sys.argv[1].split(','):
    q=ph(w); C=[]
    US=('amy','lessac','hfc'); UK=('alba','jenny','bf_emma')
    for v in (US if w in('sam','shan') else UK+US[:2] if w in ('was','volcano','chob') else US+UK):
        for t in TX[w]:
            if t[0]=='[' and v not in PV: continue
            for sp in (1.3,1.45):
                a,sr=(syn.piper((t if t[0]=='[' else t.capitalize())+'.',v,sp) if v in PV else koko(t.capitalize()+'.',v,1/sp)); a=trim(a,sr)
                L=logits(s,rs(a,sr)); r=sorted((ctc(L,q)-ctc(L,y),nm) for y,nm in nb(q)); r=[z for z in r if z[1] not in('u→a','o→ɑ','a→ɑ','ɑ→a','ɑ→o')]; C.append([r[0][0],r[0][1],greedy(L),f'{v} {sp} {t}',a,sr])
    C.sort(key=lambda c:-c[0]); R=[]; seen={}
    for c in C[:6]:
        h=' '.join(x.text.strip() for x in M.transcribe(np.concatenate([np.zeros(4000,np.float32),rs(c[4],c[5]),np.zeros(6000,np.float32)]),language='en',beam_size=2)[0]).lower().strip('. !'); 
        c.append(h); c.append(min(c[0],4)+(3 if h==OK.get(w) else 0)); 
    for c in sorted(C[:6],key=lambda c:-c[7]):
        v=c[3].split()[0]
        if seen.get(v,0)<1 and len(R)<4: R.append(c); seen[v]=1
    pickle.dump(R,open(f'w4/{w}.pkl','wb')); print(w,[(round(c[7],1),round(c[0],1),c[1],c[2],c[3],c[6],[round(x) for x in F(c[4],c[5])]) for c in R],flush=True)
