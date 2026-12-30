# упрямые слова: другие написания и голоса, оценка — звук + whisper с выбором
import sys,pickle; from vo import *; import score; from score import S
s=sess(1); h=S('small.en',1); score.W=[x for x in score.W if x not in('son','see')]
G=sys.argv[1]
X={'sip':['sip','[[sˈɪpp]]'],'look':['look','[[lˈʊkk]]'],'bone':['bone','[[bˈoʊnn]]'],'wig':['wig','[[wˈɪɡɡ]]'],'nod':['nod','[[nˈɒdd]]'],'your':['your'],'thip':['thip','[[θˈɪpp]]'],'shub':['shub','[[ʃˈʌbb]]'],'are':['are'],'van':['van','vann','[[vvˈæn]]','[[vːˈæn]]'],'hop':['hop','hopp','[[hˈɒpp]]','[[hˈɔp]]'],'cub':['cub','cubb','[[kˈʌbb]]','[[kˈʌːb]]'],'pig':['pig','[[pˈɪɡɡ]]'],'pit':['pit','[[pˈɪtt]]'],'jam':['jam','[[dʒˈæmm]]'],'nut':['nut','[[nˈʌtt]]'],'box':['box','[[bˈɒkss]]'],'sit':['sit','[[sˈɪtt]]']}
for w in G.split(','):
    q=ph(w); C=[]
    for t in X[w]:
        for v,ls in [('alba',1.25),('alba',1.5),('jenny',1.3),('lessac',1.35)]:
            if v=='lessac' and 'o' in q: continue
            u=t if t[0]=='[' else t.capitalize()
            for _ in range(2):
                a,sr=syn.piper(u+'.',v,ls); x=trim(a,sr); L=logits(s,rs(x,sr)); r=sorted((ctc(L,q)-ctc(L,y),nm) for y,nm in nb(q))
                r=[z for z in r if z[1] not in('u→a','u→ɑ','o→ɑ','p→b','t→d','b→p','g→k')]; C.append((r[0][0],r[0][1],greedy(L),f'{v}{ls}:{t}',x.astype(np.float32),sr))
    C.sort(key=lambda c:-c[0]); R=[]
    for c in C[:4]: m,l,z=h.margin(rs(c[4],c[5]),w); R.append((min(c[0],3)+max(-6,min(m,3)),round(c[0],1),c[1],round(m,1),z,c[2],c[3],c[4],c[5]))
    R.sort(key=lambda r:-r[0]); pickle.dump(R,open(f'best2/{w}.pkl','wb')); print(round(R[0][0],1),w,*R[0][1:7],'|',*[round(r[0],1) for r in R[1:]],flush=True)
