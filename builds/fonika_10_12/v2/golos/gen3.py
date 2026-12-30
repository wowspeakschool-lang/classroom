import sys
src=open('gen.py').read().split("for s,t in L:")[0]; sys.argv=['x','0','1']; exec(src)
for s,P in dict(zip=['zːˈɪp','zzˈɪp','zˈɪp'],zap=['zːˈæp','zzˈæp','zˈæp']).items():
    R=[]
    for v in ('amy','alba'):
        for x in P:
            for ls in (1.15,1.35):
                a,sr=syn.piper(f'[[{x}]].',v,ls); a=trim(a,sr); w=hear(a,sr,m); w2=hear(a,sr,B); sc=(nz(w)==s)*2+(nz(w2)==s); print(s,v,x,ls,w,w2,sc,flush=True)
                R.append((sc,v=='amy',a,sr))
    b=max(R,key=lambda r:(r[0],r[1])); syn.save(b[2],b[3],f'out3_{s}.mp3'); print('BEST',s,b[0],b[1],flush=True)
