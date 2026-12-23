import json,glob,shutil,os
P=json.load(open('plan.json')); SKIP={34,75,77,78}; v=[]
D=('/home/user/wowspeak-platform/public/trainer/media/fixes/','/home/user/gp/trainer/media/fixes/')
for n,i in enumerate(P['ids'],1):
    if n in SKIP: continue
    f=glob.glob(f'out/s9m5_{n:03d}_*')[0]; [shutil.copy(f,d) for d in D]; v+=[(k,os.path.basename(f)) for k in i]
for k,n in zip((17259,11343,11457,11620,11160,11068,11070,11223,11738),('cheer','doubt','sight','orchestra','peep','get_off_the_phone','have_a_point','official_function','big_deal')):
    f=f'../s9b/out/s9b2_{n}.webp'; [shutil.copy(f,d) for d in D]; v.append((k,os.path.basename(f)))
print(len(v)); print(','.join(f"({a},'{b}')" for a,b in v))
