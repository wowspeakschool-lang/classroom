import json,glob,shutil
from s9m5678_draw import REUSE
SKIP={2:{34,35,63,79},4:{88}}
D=['/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/']; v=[]
for m in (2,4):
    P=json.load(open(f's9m{m}/plan.json')); L=sorted(glob.glob(f's9m{m}/out/*.webp')); seen=set()
    for n,(p,i,t) in enumerate(zip(L,P['ids'],P['terms']),1):
        if n in SKIP[m]: continue
        f=p.split('/')[-1]; [shutil.copy(p,d+f) for d in D]; seen.add(f'M{m} {t[0]}')
        v+=[(int(x),f) for x in i.split(',')+[str(x) for x in REUSE.get(f'M{m} {t[0]}',[])]]
    print([k for k in REUSE if k.startswith(f'M{m}') and k not in seen])
print(len(v),len({b for a,b in v})); print(','.join(f"({a},'{b}')" for a,b in v))
