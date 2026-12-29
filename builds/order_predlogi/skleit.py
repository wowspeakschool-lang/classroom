# -*- coding: utf-8 -*-
"""Предлог вместе со словом в «Составь предложение» (решение Анны 29.12.2026): at home, at school, in the park."""
import json,re,sys
P={'at','in','on','from','with','for','of','under','about','behind','into','after','before','by','near','between','over','through','across','opposite','without','during','to','around','along','inside','outside','past','until','below'}
DET={'my','your','his','her','its','our','their','this','that','these','those','some','any','no','every','each','all','last','next','a','an','the','two','three','four','five','six','ten'}
FR={'good','bad','interested','scared','afraid','worried','excited','bored','better','great'}          # good at, scared of
FRAZ={('put','on'),('turn','on'),('try','on'),('get','on'),('turned','on'),('puts','on'),('switch','on'),('put','in'),('plug','in'),('hold','on'),('come','on'),('carry','on'),('log','in'),('take','over')}
VER=set('''be go do have get make take play see eat drink buy visit help watch read write learn live swim run jump sing dance cook clean tidy wash try find give tell ask come stay start stop open close put use wear bring call speak talk listen ride drive fly travel sleep draw paint study become borrow lend send meet win finish leave show say sit stand wait walk feed set clear water iron vacuum explore phone move sell pay choose book hang look catch know hear build invite change share feel think'''.split())
EXT={'half','past','one','two','three','four','five','six','seven','eight','nine','ten','4','train',"grandma's",'favourite','wrong','chess','black','orange','market'}   # фраза ещё не кончилась
KOL={'lots','lot','bottle','cup','glass','end','think'}
GL={('look','for'),('look','at'),('look','after'),('looking','for'),('wait','for'),('waiting','for'),('listen','to'),('listening','to'),('how','about'),('what','about')}
low=lambda s:re.sub(r'[^\w’\' ]','',s).lower()
def skleit(w):
    w=list(w); i=0
    if max(map(len,w))<=2: return w                      # «собери слово из букв»
    while i<len(w)-1:
        s=w[i]; l=s.lower(); n=w[i+1]; pr=low(w[i-1]).split()[-1:] if i else []; pr=pr[0] if pr else ''
        if l not in P or re.search(r'[.?!,]$',s): i+=1; continue
        nl=low(n)
        if l=='to' and (nl.split()[0] in VER) and pr not in('next','from'): i+=1; continue
        if (pr,l) in FRAZ: i+=1; continue
        if (l=='of' and i and pr in KOL) or (pr,l) in GL:     # a lot of, look for
            w[i-1:i+1]=[w[i-1]+' '+s]; continue
        if pr in FR and i and l in('at','in','of','about'):
            w[i-1:i+1]=[w[i-1]+' '+s]; continue
        if pr=='next' and l=='to': w[i-1:i+1]=[w[i-1]+' '+s]; i-=1; w[i:i+2]=[w[i]+' '+w[i+1]]; i+=1; continue
        k=2
        if nl in DET and i+2<len(w) and not re.search(r'[.?!,]$',n): k=3
        while i+k<len(w) and low(w[i+k-1]).split()[-1:]!=[] and low(w[i+k-1]).split()[-1] in EXT and not re.search(r'[.?!,]$',w[i+k-1]): k+=1
        w[i:i+k]=[' '.join(w[i:i+k])]; i+=1
    return w
if __name__=='__main__':
    t=json.load(open(sys.argv[1]))['result']; t=t[t.index('[{"j"'):t.rindex('}]')+2]
    J=json.loads(t)[0]['j']; out=[]
    for r in J:
        a=r[8].split('|'); b=skleit(a)
        if len(b)<3: b=a                             # одна-две фишки - не задание
        assert ' '.join(a)==' '.join(b)
        out.append(r[:8]+[a,b,r[9]])
    json.dump(out,open('/tmp/claude-0/s/505581203606/scratchpad/predl.json','w'),ensure_ascii=False)
    print(len(out),'изменено',sum(x[8]!=x[9] for x in out),'меньше 3 фишек:',sum(len(x[9])<3 for x in out))
    for k,x in enumerate(out): print(k,x[0],f'{x[1]}/{x[2]}/{x[3]}','|'.join(x[9]),'' if x[8]!=x[9] else '  ==')
