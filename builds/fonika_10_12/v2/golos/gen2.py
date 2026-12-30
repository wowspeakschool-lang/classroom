import sys,json,re
src=open('gen.py').read().split("for s,t in L:")[0]; sys.argv=['x','0','1']; exec(src)
PH=dict(zap='zˈæːp',zip='zˈɪːp',cub='kˈʌːb',hole='hˈoʊːl',bag='bˈæːɡ',wig='wˈɪːɡ',have='hˈæːv',my_van='mˌaɪ vˈæːn',name_i='ˈaɪː',name_n='ˈɛːn',name_v='vˈiːː',name_g='dʒˈiːː',name_z='zˈɛːd',name_k='kʰˈeɪ',thish='θˈɪːʃ',thip='θˈɪːp',web='wˈɛːb',van='vˈæːn',vet='vˈɛːt',leg='lˈɛːɡ',igloo='ˈɪɡluː',dig='dˈɪːɡ',big='bˈɪːɡ',rides='ɹˈaɪːdz',cane='kˈeɪːn')
EX=dict(name_i=('i','eye'),name_n=('n',),name_v=('v','vee'),name_g=('g','gee'),name_z=('z','zed','said'),name_k=('k','kay'))
W=sys.stdin.read().split()
for s in W:
    t=dict(map(tuple,json.load(open('list.json'))))[s]; ex=EX.get(s,(nz(t),)); done=0; best=None
    for k in range(16):
        if s in PH and k%2==0: x=f'[[{PH[s]}]].'; 
        elif s in PH and k%4==1: x=f'[[{PH[s].replace("ː","")}]].'
        else: x=text(s,t)
        a,sr=syn.piper(x,'amy',1.1+.06*(k//2)); a=trim(a,sr); w=hear(a,sr,m); w2=hear(a,sr,B); sc=(nz(w) in ex)*2+(nz(w2) in ex)
        if best is None or sc>best[0]: best=(sc,a,sr,w,w2,x)
        if sc==3: break
    syn.save(best[1],best[2],f'out/{s}.mp3'); print(s,best[0],best[3],'|',best[4],'|',best[5],flush=True)
