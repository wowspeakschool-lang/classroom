"""plan.json для листов с Диска: python3 prep28.py <код>:<папка> … (префикс файлов = папка_)"""
import json,sys,os
D='/tmp/claude-0/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/scratchpad/d28/'
P={x['code']:x for x in json.load(open('s1011_plan.json'))}
for a in sys.argv[1:]:
    c,d=a.split(':'); p=P[c]; n=-(-len(p['terms'])//10); os.makedirs(d,exist_ok=True)
    json.dump({'code':c,'order':{str(i):f'{D}{c}_{i:02d}.png' for i in range(1,n+1)},'terms':p['terms'],'ids':p['ids']},open(d+'/plan.json','w'),ensure_ascii=False)
