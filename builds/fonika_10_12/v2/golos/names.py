import pickle; from vo import *; from best import segs,adj
N=dict(a=('ˈeɪ','ei'),b=('bˈiː','b ee'),d=('dˈiː','d ee'),e=('ˈiː','ee'),f=('ˈɛf','e f'),g=('dʒˈiː','dʒ ee'),i=('ˈaɪ','ai'),j=('dʒˈeɪ','dʒ ei'),m=('ˈɛm','e m'),n=('ˈɛn','e n'),o=('ˈəʊ','ou'),r=('ˈɑː','ɑ'),s=('ˈɛs','e s'),t=('tˈiː','t ee'),u=('jˈuː','j uu'),w=('dˈʌbəljˌuː','d u b er l j uu'),x=('ˈɛks','e k s'),y=('wˈaɪ','w ai'))
s=sess(1); O={}
for l,(p,q) in N.items():
    q=q.split(); C=[]
    for v in ('alba','amy'):
        pp=p.replace('əʊ','oʊ') if v=='amy' else p
        if v=='amy' and l=='r': continue
        for ls in (1.3,1.45,1.6,1.4):
            a,sr=syn.piper(f'[[{pp}]].',v,ls); x=trim(a,sr); L=logits(s,rs(x,sr)); m=adj(L,q); C.append((m[0]+(1.5 if v=='alba' else 0),m[1],greedy(L),v,x,sr))
    C.sort(key=lambda c:-c[0]); O[l]=C[0]; print(l,*[(round(c[0],1),c[1],c[2],c[3]) for c in C[:3]],flush=True)
pickle.dump(O,open('names.pkl','wb'))
