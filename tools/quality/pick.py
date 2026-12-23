"""Выбор замены по листам c1–c8 (просмотрено 24.12.2026): номер кандидата, 0 — подходящего нет, рисовать."""
import json,re
D=json.load(open('cand.json')); W=[x for x in D if x[2]]
O={**{n:0 for n in(3,8,14,56,112,115,116,124,135,136,137,139,142,160,165,211,214,243,286,347)},**{n:2 for n in(40,55,75,99,104,138,157,163,192,194,196,198,201,205,212,228,237,240,242,250,255,283,290,333,339)},36:3,189:3,227:4}
pick=[]; draw=[[x[0],x[1]] for x in D if not x[2]]
for n,(u,ws,c) in enumerate(W,1):
    k=O.get(n,1)
    if k: pick.append([n,u,c[k-1],ws])
    else: draw.append([u,ws])
json.dump(pick,open('pick.json','w'),ensure_ascii=False); json.dump(draw,open('draw.json','w'),ensure_ascii=False)
print('замена',len(pick),'файлов',sum(len(p[3]) for p in pick),'слов; рисовать',len(draw),sum(len(d[1]) for d in draw))
nt=lambda t:re.sub(r'\(.*?\)','',t.lower()).strip()
for n,u,v,ws in pick:
    s={(nt(w[1]),w[2]) for w in ws}
    if len(s)>1: print(n,s)
print('---'); print([ (d[1][0][1],d[1][0][2],len(d[1])) for d in draw])
