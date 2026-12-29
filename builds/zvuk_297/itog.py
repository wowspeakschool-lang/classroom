import json,glob,re,unicodedata,difflib,collections
from sverka import n
T=json.load(open('t2.json')); rows=json.load(open('rows.json'))
R={}
for f in glob.glob('syn/r*.jsonl'):
    for l in open(f): r=json.loads(l); R[(r[0],r[1])]=r
D={'20':'twenty','30':'thirty','40':'forty','50':'fifty','60':'sixty','70':'seventy','80':'eighty','90':'ninety'}
E1='zero one two three four five six seven eight nine'.split()
ORD={'first':'one','second':'two','third':'three','fifth':'five','eighth':'eight','ninth':'nine','twelfth':'twelve'}
SP=[('blonde','blond'),('coloured','color'),('colored','color'),('colour','color'),('travelling','traveling'),('snorkelling','snorkeling'),('claire','clare'),('mountins','mountains'),('mountin','mountain'),('canapes','canape'),('favourite','favorite'),('margherita','margarita'),('matt','mat'),('presence','presents'),('kuhk','cook'),('jum per','jumper'),('scizors','scissors'),('trauzers','trousers'),('garridge','garage'),('kat','cat'),('knot','not'),('programme','program'),('jewellery','jewelry'),('neighbour','neighbor'),('moustache','mustache'),('grey','gray'),('metre','meter'),('litre','liter'),('doughnut','donut'),('ok','okay')]
def num(m):
    s=m.group(1); v=int(s)
    if v==100: return 'one hundred'
    if 20<=v<100: return (D[str(v//10*10)]+' '+(E1[v%10] if v%10 else '')).strip()
    return s
def nn(s):
    s=unicodedata.normalize('NFD',(s or '').lower()); s=''.join(c for c in s if not unicodedata.combining(c)).replace('’',"'").replace('-',' ')
    s=re.sub(r'\b(\d+)(st|nd|rd|th)?\b',num,s)
    for a,b in SP: s=re.sub(r'\b'+a+r'\b',b,s)
    for a,b in ORD.items(): s=re.sub(r'\b'+a+r'\b',b,s)
    s=re.sub(r'\b(\w+?)(ie)?th\b(?<!with)(?<!tooth)(?<!teeth)(?<!mouth)(?<!bath)(?<!month)(?<!south)(?<!north)(?<!cloth)',lambda m:(m.group(1)+('y' if m.group(2) else '')) if m.group(1)+('y' if m.group(2) else '') in 'four six seven ten eleven thirteen fourteen fifteen twenty thirty forty fifty'.split() else m.group(0),s)
    s=re.sub(r'\bthe\b|\bof\b','',s)
    return n(s)
G=collections.OrderedDict(orf=[],est=[],sint=[],smena=[],net=[],dlin=[],proch=[])
for f,t in T.items():
    if t['st'] in ('выбор Анны','живая'): G['proch'].append((f,t,None)); continue
    if nn(t['small'])==nn(t['e']): G['orf'].append((f,t,None)); continue
    r=R.get((t['e'],t['v']))
    if r is None: G['dlin'].append((f,t,None)); continue
    k=r[2]
    G['net' if not k else 'est' if k[0]=='есть' else 'smena' if k[3]!=t['v'] else 'sint'].append((f,t,r))
json.dump(G,open('g.json','w'),ensure_ascii=False)
if __name__=='__main__':
    M=collections.Counter(r[8] for r in rows)
    for k,v in G.items():
        print(k,'файлов',len(v),'мест',sum(M[x[0]] for x in v),'текстов',len({(x[1]['e'],x[1]['v']) for x in v}))
