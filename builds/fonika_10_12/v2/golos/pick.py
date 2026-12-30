import sys,os,pickle,json,time; import score; from score import S; from vo import rs,PV
from words import W
k,n,lim=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); t0=time.time(); s=S('small.en',1)
score.W=[x for x in score.W if x not in('son','see')]
O={}
for a in json.load(open('/home/user/classroom/builds/fonika_10_12/v2/dz/dz.json')).values():
    for b in a:
        if b[0]=='quiz':
            for q in b[1]['questions']:
                t=q.get('audio_tts',{}).get('text','').strip('.!').lower()
                if ' ' not in t: O.setdefault(t,set()).update(o['text'] for o in q['options'])
for w in W[k::n]:
    g=f'best/{w}.js'
    if os.path.exists(g) or not os.path.exists(f'best/{w}.pkl'): continue
    if time.time()-t0>lim: break
    C=pickle.load(open(f'best/{w}.pkl','rb')); 
    if not C: continue
    r=[]
    for j,c in enumerate(C[:4]):
        m,l,x=s.margin(rs(c[4],c[5]),w.lower(),[o for o in O.get(w.lower(),()) if o.isalpha() and len(o)>2]); r.append((min(c[0],3)+max(-6,min(m,3)),j,round(c[0],1),c[1],round(m,1),x,c[2],c[3]))
    r.sort(reverse=True); json.dump(r,open(g,'w'),ensure_ascii=False); print(w,*r[0][2:],'||',*(r[1][2:] if len(r)>1 else ''),flush=True)
