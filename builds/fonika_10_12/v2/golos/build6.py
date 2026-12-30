"""les6/ (уроки) и dz6/ (домашки): выбор Анны, чистка от шума. it, thin, volcano, буквы A G I J — PICK5 (ставится лучший кандидат до её выбора)."""
import glob,os,json,pickle; from asm import *; from shum import rd44; from chist import clean,stop
A=json.load(open(D+'dz/audio.json')); T=json.load(open('texts.json')); LV={}
for f in glob.glob('pc?.json'):
    for w,m0,v in json.load(open(f)): LV[w]=max(v,key=lambda x:x[1]-(.8*0))[0] if v[-1][1]<m0-.8 and v[-1][0]==0 else v[-1][0]
GL=re.compile(r'([tp]|ck|k)e?$')
for w in {l.split(' ')[0] for l in open('shum.txt')}: 
    if GL.search(w): LV[w]=3 if w in 'hot kit kite hip pat chat laptop nut rat vet cut cute mat that hat map tape pot hip lap jet'.split() else 2
    elif stop(w): LV[w]=1
LV['sheb']=0
P5=json.load(open('pick5.json')) if os.path.exists('pick5.json') else {}   # ключ -> [файл pkl, индекс]
SRC={'sam':'opt/sam_3.mp3','sheb':'opt/sheb_2.mp3'}
sil=lambda t:np.zeros(int(SR*t),np.float32); R={}
ZIP={'zip'}   # запись голосом Анны — не чистим
def strip0(a): k=np.where(np.abs(a)>1e-4)[0]; return a[k[0]:k[-1]+1]
def wd(w):
    s=slug(w)
    if s in P5: f,i=P5[s]; return lev(pickle.load(open(f,'rb'))[i][2])
    a=rd44(SRC.get(s,f'les4/{s}.mp3'))
    if s in ZIP: return lev(a)
    b,rep=clean(a,w,lev=LV.get(s,1)); R[s]=rep; return lev(b)
def nm(l):
    if l.upper() in P5: f,i=P5[l.upper()]; return lev(pickle.load(open(f,'rb'))[i][2])
    b,rep=clean(rd44(f'les4/name_{l}.mp3'),{'h':'aitch'}.get(l,'oh')); R['name_'+l]=rep; return lev(b)
def fr(t): 
    s=slug(t); b,rep=clean(rd44(f'les4/{s}.mp3' if os.path.exists(f'les4/{s}.mp3') else f'dz4/f_{s}_2.mp3' if os.path.exists(f'dz4/f_{s}_2.mp3') else f'dz/f_{s}.mp3'),t); R[s]=rep; return lev(b)
def main():
    from concurrent.futures import ThreadPoolExecutor
    os.makedirs('les6',exist_ok=True); os.makedirs('dz6',exist_ok=True); J=[]; bad=[]
    for f in sorted(glob.glob('les4/*.mp3')):
        s=os.path.basename(f)[:-4]
        try: a=fr(T[f]) if f in T else nm(s[5:]) if s.startswith('name_') else wd(s)
        except Exception as e: bad.append((s,str(e)[:60])); a=rd44(f)
        J.append((a,f'les6/{s}.mp3'))
    for f,(k,*t) in A.items():
        try: a={'w':lambda:np.r_[wd(t[0]),sil(.35),wd(t[0])],'f':lambda:fr(t[0]),'l':lambda:np.concatenate([np.r_[wd(x),sil(.6)] for x in t]),'n':lambda:np.concatenate([np.r_[nm(c),sil(.2)] for c in t[0].lower()]),'i':lambda:np.r_[nm(t[0]),sil(.4),nm(t[0])]}[k]()
        except Exception as e: bad.append((f,str(e)[:60])); continue
        J.append((a,f'dz6/{f}.mp3'))
    with ThreadPoolExecutor(4) as ex: list(ex.map(lambda x:syn.save(x[0],SR,x[1]),J))
    json.dump(R,open('rep6.json','w'),ensure_ascii=False); print(len(J),'не вышло',bad)
if __name__=='__main__': main()
