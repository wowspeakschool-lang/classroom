import json,re,sys
from sheets import L
for q in sys.argv[1:]:
    o=[]
    for n,(f,ws) in enumerate(L,1):
        for w in ws:
            if re.search(q,w[1]+' = '+w[2],re.I): o.append(f'{n} {w[1]}={w[2][:32]}'); break
    print(f'[{q}]',len(o),' ; '.join(o[:14]))
