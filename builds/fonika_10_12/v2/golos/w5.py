import pickle
from vo import *; from phon import *
s=sess(1); X={'thub':'θ u b','shig':'ʃ i g','thom':'θ o m','chim':'tʃ i m','shom':'ʃ o m','chab':'tʃ a b','sheg':'ʃ e g','chig':'tʃ i g','sheb':'ʃ e b','thip':'θ i p','chom':'tʃ o m','sheck':'ʃ e k','bish':'b i ʃ','chen':'tʃ e n','losh':'l o ʃ','mish':'m i ʃ','desh':'d e ʃ'}
IP={'θ':'θ','ʃ':'ʃ','tʃ':'tʃ','u':'ˈʌ','i':'ˈɪ','o':'ˈɒ','a':'ˈæ','e':'ˈɛ','g':'ɡ'}
for w,p in X.items():
    q=p.split(); C=[]
    for v in ('amy',) if 'a' in q else ('alba','jenny'):
        for sp in (1.3,1.45):
            a,sr=syn.piper('[['+''.join(IP.get(x,x) for x in q)+']].',v,sp); a=trim(a,sr); L=logits(s,rs(a,sr)); r=sorted((ctc(L,q)-ctc(L,y),nm) for y,nm in nb(q)); r=[z for z in r if z[1] not in('u→a','o→ɑ')]; C.append((round(r[0][0],1),r[0][1],greedy(L),v,sp,a,sr))
    C.sort(key=lambda c:-c[0]); pickle.dump(C,open(f'w4/{w}_f.pkl','wb')) ; print(w,C[0][:5],flush=True)
