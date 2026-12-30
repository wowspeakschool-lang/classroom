"""Проверка по звукам: CTC-оценка фонемной строки. margin = нужное слово минус лучший сосед с одной заменённой фонемой."""
import json,re,subprocess,numpy as np,onnxruntime as ort
V=json.load(open('../ph/vocab.json')); I={v:k for k,v in V.items()}; BL=V.get('<pad>',0)
def sess(th=1):
    o=ort.SessionOptions(); o.intra_op_num_threads=th; o.log_severity_level=3; return ort.InferenceSession('../ph/m.onnx',o)
VOW={'i':['ɪ'],'e':['ɛ','e'],'a':['æ','a'],'u':['ʌ','ɐ'],'o':['ɒ','ɔ'],'ɑ':['ɑː','ɑ'],'ee':['iː','i'],'uu':['uː','u','ʉ'],'ʊ':['ʊ'],'ei':['eɪ'],'ai':['aɪ'],'ou':['oʊ','əʊ'],'er':['ɜː','ɚ','ə'],'or':['ɔː']}
CON={c:[c] for c in 'p b t d k f v s z m n ŋ l w j h θ ð ʃ ʒ tʃ dʒ'.split()}; CON['g']=['ɡ']; CON['r']=['ɹ']
P={**VOW,**CON}; P={k:[x for x in v if x in V] for k,v in P.items()}
DG=[('qu','k w'),('sh','ʃ'),('ch','tʃ'),('th','θ'),('ck','k'),('ee','ee'),('ar','ɑ'),('x','k s'),('c','k'),('j','dʒ'),('y','j')]
SPEC={'hides':'h ai d z','your':'j or','some':'s u m','do':'d uu','noon':'n uu n','from':'f r o m','this':'ð i s','that':'ð a t','then':'ð e n','the':'ð er','book':'b ʊ k','look':'l ʊ k','cook':'k ʊ k','good':'g ʊ d','foot':'f ʊ t','took':'t ʊ k','cube':'k j uu b','cute':'k j uu t','use':'j uu z','nose':'n ou z','five':'f ai v','have':'h a v','as':'a z','is':'i z','has':'h a z','his':'h i z','dogs':'d o g z','cups':'k u p s','go':'g ou','no':'n ou','he':'h ee','she':'ʃ ee','we':'w ee','me':'m ee','my':'m ai','come':'k u m','was':'w o z','said':'s e d','you':'j uu','to':'t uu','who':'h uu','one':'w u n','have':'h a v','eye':'ai','I':'ai','stars':'s t ɑ z','rides':'r ai d z','name':'n ei m','ing':'i ŋ','egg':'e g','off':'o f','are':'ɑ','nine':'n ai n','quick':'k w i k','quiz':'k w i z','bags':'b a g z','bank':'b a ŋ k','pink':'p i ŋ k','moth':'m o θ','with':'w i ð','she':'ʃ ee','put':'p ʊ t','what':'w o t','an':'a n','of':'o v','shake':'ʃ ei k','key':'k ee','cage':'k ei dʒ','gate':'g ei t'}
def ph(w):
    w=w.strip() if w=='I' else w.lower()
    if w in SPEC: return SPEC[w].split()
    if re.fullmatch(r'[b-df-hj-np-tv-z]*(a|i|o|u)[a-z]e',w):
        m=re.match(r'([^aeiou]*)([aiou])([a-z])e$',w); on=ph0(m[1]); v={'a':['ei'],'i':['ai'],'o':['ou'],'u':['uu']}[m[2]]; return on+v+ph0(m[3])
    if 'oo' in w: a,b=w.split('oo'); return ph0(a)+['uu']+ph0(b)
    return ph0(re.sub(r'([bdfgklmnpstz])\1',r'\1',w) if 'ee' not in w else w)
def ph0(s):
    r=[]
    while s:
        for a,b in DG:
            if s.startswith(a): r+=b.split(); s=s[len(a):]; break
        else: r.append(s[0]); s=s[1:]
    return r
VN=['i','ee','e','a','u','o','ʊ','uu','ei','ai','ou','ɑ']; 
CG=['p t k b d g','f v θ ð s z ʃ tʃ dʒ','m n ŋ','l r w j h','b v','d ð','t tʃ θ','g dʒ','w v']
def nb(q):
    out=[]
    for i,x in enumerate(q):
        alt=[y for y in VN if y!=x] if x in VOW else sorted({y for g in CG if x in g.split() for y in g.split()}-{x})
        out+=[(q[:i]+[y]+q[i+1:],f'{x}→{y}') for y in alt]
    if q[-1] not in VOW and len(q)>2: out.append((q[:-1],f'−{q[-1]}'))
    if q[0] not in VOW and len(q)>2: out.append((q[1:],f'−{q[0]}'))
    return out
def logits(s,a16):
    a=np.concatenate([np.zeros(3200,np.float32),a16,np.zeros(4800,np.float32)]); a=(a-a.mean())/(a.std()+1e-7)
    l=s.run(['logits'],{'input_values':a[None].astype(np.float32)})[0][0]; l=l-l.max(1,keepdims=True); return l-np.log(np.exp(l).sum(1,keepdims=True))
def ctc(L,q):  # q — список классов; класс = сумма вероятностей вариантов
    E=[L[:,BL]]; 
    for x in q: E.append(np.logaddexp.reduce([L[:,V[v]] for v in P[x]],axis=0))
    S=[0]; 
    for k in range(len(q)): S+=[k+1,0]
    N=len(S); a=np.full(N,-np.inf); a[0]=E[0][0]; a[1]=E[1][0]
    for t in range(1,len(L)):
        b=a.copy(); b[1:]=np.logaddexp(b[1:],a[:-1])
        for j in range(3,N,2):
            if q[S[j]-1]!=q[S[j-2]-1]: b[j]=np.logaddexp(b[j],a[j-2])
        a=b+np.array([E[k][t] for k in S])
    return float(np.logaddexp(a[-1],a[-2]))
def greedy(L):
    r=[]; p=-1
    for k in L.argmax(1):
        if k!=p and k!=BL: r.append(I[k])
        p=k
    return ''.join(r)
def judge(s,a16,q):
    L=logits(s,a16); b=ctc(L,q); r=sorted([(ctc(L,x),n) for x,n in nb(q)],reverse=True); return b-r[0][0],r[0][1],greedy(L),b
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
