import json,glob,shutil,sys
sys.path.insert(0,'..'); from s9m5678_draw import REUSE
SKIP={40,77,97,100}   # срезано ровной линией / открытые плечи — в переделку
D=['/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/']
v=[]
for pre,pl in (('s9m3_','plan.json'),('redoA_','planA.json')):
    P=json.load(open(pl)); L=sorted(glob.glob(f'out/{pre}*.webp'))
    for n,(p,i,t) in enumerate(zip(L,P['ids'],P['terms']),1):
        if pre=='s9m3_' and n in SKIP: continue
        f=p[4:]; [shutil.copy(p,d+f) for d in D]
        ex=[str(x) for x in REUSE.get('M3 '+t[0],[])] if pre=='s9m3_' and n!=40 else []
        v+=[(int(x),f) for x in i.split(',')+ex]
open('values.txt','w').write(','.join(f"({a},'{b}')" for a,b in v)); print(len(v),len({b for a,b in v})); print(open('values.txt').read())
