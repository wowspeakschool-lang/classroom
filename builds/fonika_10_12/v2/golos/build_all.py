import sys; from asm import *
from concurrent.futures import ThreadPoolExecutor
OV['zip']='zipA.webm'
N=pickle.load(open('names2.pkl' if os.path.exists('names2.pkl') else 'names.pkl','rb')); os.makedirs('dz',exist_ok=True); os.makedirs('les',exist_ok=True)
A=json.load(open(D+'dz/audio.json')); LE=json.load(open('list.json')); V=set()
for i in range(1,11): V|=set(json.load(open(f'{D}uroki/u{i}.voice.json')))
sil=lambda t:np.zeros(int(SR*t),np.float32); J=[]; rep=[]; miss=[]
W_={}
def wd(x):
    if x not in W_: a,sr,v,sc,i=word(x); W_[x]=lev(res(a,sr)); rep.append((round(sc,1),x,v,i))
    return W_[x]
nm=lambda l:lev(res(N[l][4],N[l][5]))
def fr(t):
    b=pickle.load(open(f'phr/{slug(t)}.pkl','rb')); return lev(res(b[5],b[6]))
for f,(k,*t) in A.items():
    try: a={'w':lambda:np.r_[wd(t[0]),sil(.55),wd(t[0])],'f':lambda:fr(t[0]),'l':lambda:np.concatenate([np.r_[wd(x),sil(.8)] for x in t]),'n':lambda:np.concatenate([np.r_[nm(c),sil(.4)] for c in t[0].lower()]),'i':lambda:np.r_[nm(t[0]),sil(.6),nm(t[0])]}[k]()
    except (FileNotFoundError,KeyError) as e: miss.append((f,str(e)[:60])); continue
    J.append((a,f'dz/{f}.mp3'))
import shutil
for t in sorted(V):
    s=slug(t); o=f'les/{s}.mp3'
    try:
        if t.startswith('name '):
            l=t[5:].lower(); a=nm(l) if l in N else None
        elif s in('a','the','z','shh','i','zap') or t in('TV','PE','DJ'): a=None
        elif ' ' in t: a=fr(t)
        else: a=wd(t)
    except (FileNotFoundError,KeyError) as e: miss.append((s,str(e)[:60])); a=None
    if a is None:
        if os.path.exists(f'out/{s}.mp3'): shutil.copy(f'out/{s}.mp3',o)
        else: miss.append((s,'нет и старой'))
    else: J.append((a,o))
with ThreadPoolExecutor(4) as ex: list(ex.map(lambda x:syn.save(x[0],SR,x[1]),J))
json.dump(sorted(rep,key=lambda r:r[0]),open('rep.json','w'),ensure_ascii=False); print(len(J),'файлов; нет:',miss[:30],len(miss)); print('слабые:',[r for r in sorted(rep,key=lambda r:r[0]) if r[0]<2])
