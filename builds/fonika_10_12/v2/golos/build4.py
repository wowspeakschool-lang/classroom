"""Поверх build_all: заменённые слова (PICK) и фразы (p4) → les4/ (все слова уроков) и dz4/*_2.mp3 (только изменённые)"""
import shutil,glob; from asm import *; import pickle,json
A=json.load(open(D+'dz/audio.json')); amy=lambda R:next(c for c in R if c[3].startswith('amy'))
PICK={'sam':amy,'it':0,'thin':0,'was':0,'guitar':0,'volcano':0,'sheb':0,'desh':0}
def cand(w):
    f=f'w4/{w}_f.pkl' if w in('desh','sheb') else f'w4/{w}.pkl'; R=pickle.load(open(f,'rb'))
    return [(c[5],c[6],c[3]+str(c[4])) for c in R] if w in('desh','sheb') else [(c[4],c[5],c[3]) for c in R]
def nw(w):
    R=pickle.load(open(f'w4/{w}.pkl','rb')) if w=='sam' else None
    a,sr=(lambda c:(c[4],c[5]))(amy(R)) if w=='sam' else cand(w)[PICK[w]][:2]
    return lev(res(a,sr))
P4={f[3:-4]:pickle.load(open(f,'rb'))[0] for f in glob.glob('p4/*.pkl')}; sil=lambda t:np.zeros(int(SR*t),np.float32)
def old(x): a,sr,*_=word(x); return lev(res(a,sr))
if __name__=='__main__':
    for f in glob.glob('les/*.mp3'): shutil.copy(f,'les4/'+os.path.basename(f))
    ch=[]
    for w in PICK: syn.save(nw(w),SR,f'les4/{w}.mp3'); ch.append(w)
    for s,b in P4.items(): syn.save(lev(res(b[5],b[6])),SR,f'les4/{s}.mp3')
    names=[]
    for f,(k,*t) in A.items():
        if k=='f' and slug(t[0]) in P4: b=P4[slug(t[0])]; a=lev(res(b[5],b[6]))
        elif k in 'wl' and any(x.lower() in PICK for x in t):
            g=lambda x:nw(x.lower()) if x.lower() in PICK else old(x)
            a=np.r_[g(t[0]),sil(.55),g(t[0])] if k=='w' else np.concatenate([np.r_[g(x),sil(.8)] for x in t])
        else: continue
        syn.save(a,SR,f'dz4/{f}_2.mp3'); names.append(f)
    json.dump(names,open('dz4.json','w')); print(len(glob.glob('les4/*.mp3')),len(P4),names)
