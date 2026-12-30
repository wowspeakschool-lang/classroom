"""Фразы: alba, потом amy; берём ту, которую обе модели расслышали слово в слово"""
import sys,json,os,time,re,pickle; from vo import *; from faster_whisper import WhisperModel
k,n,lim=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]); t0=time.time()
D=json.load(open('/home/user/classroom/builds/fonika_10_12/v2/dz/audio.json')); H='/home/user/classroom/builds/fonika_10_12/v2/uroki/'
slug=lambda t:re.sub(r'[^a-z0-9]+','_',t.lower()).strip('_')
T={a[1] for a in D.values() if a[0]=='f'}; 
for i in range(1,11): T|={t for t in json.load(open(f'{H}u{i}.voice.json')) if ' ' in t and not t.startswith('name ') and not os.path.exists(f'out/{slug(t)}.mp3')}
T|={'Headphones','Basketball','Fire','Laptop','Jeans','Drone','Octopus','Guitar','Umbrella','Rocket','Egg','Key','Volcano','Yacht','Zebra','Queen','Igloo','Pizza','Apple','Tiger','Watch'}
T|={t for x,t in json.load(open('list.json')) if ' ' in t and not x.startswith('name_')}
if k<0: print(len(T),sorted(T)); sys.exit()
B=WhisperModel('base.en',compute_type='int8',cpu_threads=1); m=WhisperModel('small.en',compute_type='int8',cpu_threads=1)
eq={'two':'to','too':'to','ten':'10','nine':'9','ax':'x','hell':'hello','a':'a','zed':'z','zee':'z'}
nz=lambda t:' '.join(eq.get(x,x) for x in re.sub(r'[^a-z0-9 ]','',t.lower().replace('-',' ').replace('—',' ')).split())
hear=lambda a,M:' '.join(x.text.strip() for x in M.transcribe(np.concatenate([np.zeros(4000,np.float32),a,np.zeros(6000,np.float32)]),language='en',beam_size=2)[0])
for t in sorted(T)[k::n]:
    f=f'phr/{slug(t)}.pkl'
    if os.path.exists(f): continue
    if time.time()-t0>lim: break
    x=t.replace('“','').replace('”','').replace(' — ',', ').replace('…','.').replace('S-A-M','[[ˈɛs]], [[ˈeɪ]], [[ˈɛm]]').replace('D-A-N','[[dˈiː]], [[ˈeɪ]], [[ˈɛn]]'); x=x if x[-1] in '.!?' else x+'.'; best=None
    for v,ls in [('alba',1.25),('jenny',1.25),('amy',1.25),('jenny',1.4),('lessac',1.25),('alba',1.45)]:
        a,sr=syn.piper(x,v,ls); a=trim(a,sr); r=rs(a,sr); h1=hear(r,m); h2=hear(r,B); sc=(nz(h1)==nz(t))*2+(nz(h2)==nz(t))
        if best is None or sc>best[0]: best=(sc,v,ls,h1,h2,a,sr)
        if sc==3: break
    pickle.dump(best,open(f,'wb')); print(best[0],t,'|',best[1],best[2],'|' if best[0]==3 else f'| {h1} | {h2}',flush=True)
