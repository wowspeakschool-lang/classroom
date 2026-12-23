import json,glob,shutil,os
P=json.load(open('plan.json')); SKIP={84}; v=[]
for n,(t,i) in enumerate(zip(P['terms'],P['ids']),1):
    if n in SKIP: continue
    f=glob.glob(f'out/s9m7_{n:03d}_*')[0]
    for d in ('/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/'): shutil.copy(f,d)
    v+=[(k,os.path.basename(f)) for k in i]
print(len(v)); print(','.join(f"({a},'{b}')" for a,b in v))
