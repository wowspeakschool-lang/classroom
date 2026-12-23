import json,glob,shutil,os
P=json.load(open('plan.json')); SKIP={81,85}; v=[]
for n,i in enumerate(P['ids'],1):
    if n in SKIP: continue
    f=glob.glob(f'out/s9m8_{n:03d}_*')[0]
    for d in('/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/'): shutil.copy(f,d)
    v+=[[k,os.path.basename(f)] for k in i]
json.dump(v,open('map.json','w')); print(len(v),len({b for a,b in v}))
print([(P['terms'][n-1],P['ids'][n-1]) for n in SKIP])
