"""Выбор по листам rc1–rc3 (24.12.2026): номер группы:номер кандидата; остальное рисуем (С-2). Super Minds не трогаем."""
import json,collections
from real_cand import out,R
PK={1:1,2:1,3:1,4:1,5:2,6:2,7:1,8:1,9:1,10:1,11:2,12:2,13:1,14:2,18:1,22:2,23:3,24:3,25:2,26:2,27:1,28:1,29:3,30:1,31:1,34:1,35:2,36:1,39:3,40:1,41:1,42:1,43:1,44:1,45:1,46:1,47:1,50:2,51:3,52:1,55:2,61:1,63:2,64:1,69:1,72:2,73:1,74:1,75:1,76:1,78:1,79:1,80:1,81:1,83:1,84:1,88:2,90:6,91:1,101:2,102:3,104:1,105:2,106:1,107:1,108:2,109:2}
sw=[]; dr=[]
for n,(ws,c) in enumerate(out,1):
    ws=[w for w in ws if 'Super Minds' not in w[1]]
    u=c[PK[n]-1][4] if n in PK else out[103][1][0][4] if n==77 else None
    if u: sw+=[[w[0],w[2],u] for w in ws]
    elif ws: dr.append([n,ws[0][2],ws[0][3],[w[0] for w in ws]])
fam=[x for x in R if x[2]=='famous' and x[4]==out[89][1][0][4]]; sw+=[[w[0],w[2],out[89][1][2][4]] for w in fam]
if __name__=='__main__':
    by={x[0]:x for x in R}; new={a:u for a,_,u in sw}; D=collections.defaultdict(list)
    for x in R: D[x[5]].append((new.get(x[0],x[4]),x[2],x[0] in new,x[1]))
    for d,L in D.items():
        c=collections.defaultdict(set)
        for u,t,k,p in L: c[u].add((t,k))
        for u,s in c.items():
            if len(s)>1 and any(k for _,k in s): print('ДВА СЛОВА',L[0][3][-60:],s)
    json.dump(sw,open('real_swap.json','w'),ensure_ascii=False); json.dump(dr,open('real_draw.json','w'),ensure_ascii=False)
    print(len(sw),len(dr)); [print(x) for x in dr]
    print([(x[0],x[2],x[1][-50:]) for x in R if x[2] in('watch (for the time)','ice hockey','age','e-reader','be at your best','smart TV','unplug','famous') or x[2].startswith('watch')])
