src=open('pick.py').read().split("for w in W[k::n]:")[0]; exec(src)
import re; HW={x for a in json.load(open('/home/user/classroom/builds/fonika_10_12/v2/dz/audio.json')).values() if a[0] in 'wl' for x in a[1:]}
def raw(c): return 'P#' not in c[3]
todo=sorted([w for w in W if not os.path.exists(f'best/{w}.js') and os.path.exists(f'best/{w}.pkl')],key=lambda w:(w not in HW,w))
for w in todo[k::n]:
    if time.time()-t0>lim: break
    C=pickle.load(open(f'best/{w}.pkl','rb'))
    if not C: continue
    r=[]
    for j,c in enumerate(C):
        if not raw(c) or len(r)>=2: continue
        m,l,x=s.margin(rs(c[4],c[5]),w.lower(),[o for o in O.get(w.lower(),()) if o.isalpha() and len(o)>2]); r.append((min(c[0],3)+max(-6,min(m,3)),j,round(c[0],1),c[1],round(m,1),x,c[2],c[3]))
    r.sort(reverse=True); json.dump(r,open(f'best/{w}.js','w'),ensure_ascii=False)
