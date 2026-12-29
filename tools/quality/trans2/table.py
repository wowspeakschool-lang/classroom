import json,html,re
p='/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd.jsonl'; R={}
for l in open(p):
    if 'brother-in-law' in l and 'all-expenses-paid' in l and 'json_agg' in l:
        for i,t,r in re.findall(r'\[(\d+),\s*\\+"(.*?)\\+",\s*\\+"(.*?)\\+"\]',json.dumps(json.loads(l),ensure_ascii=False)): R.setdefault(int(i),(t,r))
sec=[]
for l in open('new.txt'):
    l=l.rstrip('\n')
    if l[0]=='#': sec.append((l[2:],[]))
    else: i,t=l.split('|'); sec[-1][1].append((int(i),*R[int(i)],t))
json.dump([[i,a,b] for _,x in sec for i,_,a,b in x],open('plan.json','w'),ensure_ascii=False)
T=['Обрывки словаря («зд.», «1. … 2. …»)','Слишком длинные: теперь помещаются под картинкой','Одинаковый перевод у слов с разным смыслом']
h='''<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Переводы: было и стало</title><style>body{font:16px/1.4 system-ui,sans-serif;margin:0;padding:16px;background:#f5f4fb;color:#26243a}h1{font-size:22px}h2{font-size:18px;margin:26px 0 8px}table{width:100%;max-width:900px;border-collapse:collapse;background:#fff}td,th{padding:7px 9px;border-bottom:1px solid #e6e3f2;text-align:left;vertical-align:top;overflow-wrap:anywhere}th{font-size:13px;color:#6b6885}td:first-child{font-weight:700}td:nth-child(2){color:#8a5560}td:nth-child(3){color:#1f6b3f;font-weight:600}</style><h1>Переводы: было и стало</h1>'''
for t,(_,x) in zip(T,sec):
    h+=f'<h2>{t} — {len(x)}</h2><table><tr><th>Слово<th>Было<th>Стало'+''.join('<tr>'+''.join(f'<td>{html.escape(c)}' for c in r[1:]) for r in x)+'</table>'
open('/home/user/classroom/docs/Тренажёр_переводы_было_стало.html','w').write(h); print(len(R),[len(x) for _,x in sec]); print(json.load(open('plan.json'))[:3])
