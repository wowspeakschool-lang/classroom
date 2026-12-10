# map status.json subtopic names (catalog form) to internal unit names per grade
import json,sys,os
sys.path.insert(0,'/home/user/classroom/spotlight')
os.chdir('/home/user/classroom/spotlight')
from matrix import load_units
units=load_units()
uni={}
for n,u in units.items():
    if u['block']!='Грамматика': continue
    for g in u['cells']: uni.setdefault(g,set()).add(n)
p='trainer/status.json'; d=json.load(open(p)); bad=[]
for L in d['lessons']:
    g=L['grade']; U=uni.get(g,set()); out=[]
    for s in L['subtopics']:
        if s in U: out.append(s); continue
        s2=s.replace('modal verbs: modal verbs:','modal verbs:')
        suf=s2.split(': ',1)[-1]
        c=[n for n in U if n.split(': ',1)[-1]==suf] or [n for n in U if n.endswith(': '+suf)] or [n for n in U if s2.endswith(': '+n) or s2.endswith(': '+n.split(': ',1)[-1])]
        if len(c)==1: out.append(c[0])
        else: out.append(s); bad.append((L['id'],s,c))
    L['subtopics']=out
json.dump(d,open(p,'w'),ensure_ascii=False,indent=1)
for b in bad: print('UNRESOLVED',b)
