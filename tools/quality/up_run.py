"""Увеличение партиями: python3 up_run.py "Go Getter" "Prepare 1" … → scratchpad/up/x_<md5>.webp. Готовое пропускает."""
import sys,json,os,hashlib,multiprocessing as mp
OUT='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/up/'
name=lambda u:'x_'+hashlib.md5(u.encode()).hexdigest()[:16]+'.webp'
def work(q):
    import torch; torch.set_num_threads(1); import up; from PIL import Image; sys.argv=['','']; 
    from up_loc import loc
    while True:
        u=q.get()
        if u is None: return
        o=OUT+name(u)
        if os.path.exists(o): continue
        try: up.up(Image.open(loc(u))).save(o+'.tmp','WEBP',quality=90,method=4); os.replace(o+'.tmp',o)
        except Exception as e: print('ОШИБКА',u,e,flush=True)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True); L=json.load(open('up_list.json')); U=[x[0] for g in sys.argv[1:] for x in L if x[2]==g]; q=mp.Queue()
    for u in U: q.put(u)
    for _ in range(4): q.put(None)
    ps=[mp.Process(target=work,args=(q,)) for _ in range(4)]; [p.start() for p in ps]; [p.join() for p in ps]
    print('готово',sum(os.path.exists(OUT+name(u)) for u in U),'из',len(U))
