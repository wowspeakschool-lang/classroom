import pickle; from vo import *; from best import segs,adj
s=sess(1); O=pickle.load(open('names.pkl','rb'))
for l,T,q in [('o',['oh','owe','[[ˈoʊ]]','[[ˈəʊ]]'],'ou'),('g',['gee','[[dʒˈiː]]'],'dʒ ee'),('j',['jay','[[dʒˈeɪ]]'],'dʒ ei'),('a',['eh','[[ˈeɪː]]','ay'],'ei'),('u',['you','[[jˈuː]]'],'j uu')]:
    q=q.split(); C=[(O[l][0],O[l][1],O[l][2],O[l][3]+'old',O[l][4],O[l][5])]
    for t in T:
        for v in ('alba','amy','bf_emma'):
            if t[0]=='[' and v=='bf_emma': continue
            u=t if t[0]=='[' else t[0].upper()+t[1:]
            for rep in ([f'{u}. {u}. {u}.'] if t[0]!='[' and v!='bf_emma' else [u+'.']*2):
                a,sr=syn.piper(rep,v,1.45) if v in PV else koko(rep,v,.7)
                for x in (segs(a,sr) or [a]):
                    x=trim(x,sr); L=logits(s,rs(x,sr)); m=adj(L,q); C.append((m[0],m[1],greedy(L),v+':'+t,x,sr))
    C.sort(key=lambda c:-c[0]); O[l]=C[0]; print(l,*[(round(c[0],1),c[1],c[2],c[3]) for c in C[:4]],flush=True)
pickle.dump(O,open('names2.pkl','wb'))
