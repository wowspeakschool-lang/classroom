"""Шаг 1 проверки качества: самые старые картинки (word-images/) и все подходящие рисунки к тому же слову и значению."""
import json,re,collections,os,subprocess
from concurrent.futures import ThreadPoolExecutor
from measure import path
F='/root/.claude/projects/-home-user-classroom/d4a2a0a4-519c-5b81-af84-18451bfcf9dd/tool-results/mcp-Supabase-execute_sql-xznzdcccwedz.txt'
s=json.load(open(F))['result']; rows=json.loads(re.search(r'\[\{"json_agg":(.*)\}\]\s*</untrusted',s,re.S).group(1))
nt=lambda t:re.sub(r'^(a|an|the|to) ','',re.sub(r'\(.*?\)','',t.lower()).strip()).strip()
rt=lambda t:{w[:5] for w in re.findall(r'[а-яё]{3,}',t.lower())}
def rank(u):
    for i,k in enumerate(('/fixes/','/thematic/','/spotlight','/prepare','/db/','/hw/')):
        if k in u: return i if i<5 else 9
    return 4
if __name__=="__main__":
    old=collections.OrderedDict(); pool=collections.defaultdict(dict)
    for i,t,tr,u,g in rows:
        if '/word-images/' in u: old.setdefault(u,[]).append((i,t,tr,g))
        elif not re.search('/media/(spotlight9|spotlight9g|spotlight10g|spotlight11g)/',u): pool[nt(t)].setdefault(u,set()).update(rt(tr))
    C={}
    for u,ws in old.items():
        r=set().union(*(rt(w[2]) for w in ws)); c=[]
        for t in {nt(w[1]) for w in ws}: c+=[x for x,q in pool[t].items() if q&r]
        C[u]=sorted(set(c),key=rank)[:4]
    need={x for u in C for x in [u]+C[u]}; miss=[u for u in need if not os.path.exists(path(u))]
    def dl(u): subprocess.run(['curl','-s','-m','30','-o',path(u),u])
    with ThreadPoolExecutor(24) as ex: list(ex.map(dl,miss))
    json.dump([[u,old[u],C[u]] for u in old],open('cand.json','w'),ensure_ascii=False)
    print('старых',len(old),'слов',sum(map(len,old.values())),'с кандидатами',sum(1 for u in C if C[u]),'докачано',len(miss),collections.Counter(rank(C[u][0]) for u in C if C[u]))
