# сверка: что слышно / что должно звучать. python sverka.py <jsonl…>
import json,re,sys,collections
rows=json.load(open('rows.json')); got={}
for f in (sys.argv[1:] if __name__=="__main__" else []):
    for l in open(f): x=json.loads(l); got[x[0]]=x
NUM={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten','11':'eleven','12':'twelve','13':'thirteen','14':'fourteen','15':'fifteen','16':'sixteen','17':'seventeen','18':'eighteen','19':'nineteen','20':'twenty'}
OMO=[{'sea','see','c'},{'tea','t','tee'},{'eye','i'},{'two','to','too'},{'four','for'},{'ate','eight'},{'red','read'},{'right','write'},{'mum','mom'},{'mummy','mommy'},{'grey','gray'},{'be','bee','b'},{'tail','tale'},{'son','sun'},{'aunt','ant'},{'blew','blue'},{'pear','pair'},{'hair','hare'},{'flower','flour'},{'meet','meat'},{'colour','color'},{'favourite','favorite'},{'rose','rows'},{'nose','knows'},{'sail','sale'},{'their','there',"they're"},{'its',"it's"},{'whose',"who's"},{'week','weak'},{'our','hour'},{'where','wear'},{'one','won'},{'no','know'},{'by','buy','bye'},{'hi','high'},{'plane','plain'},{'wood','would'},{'jeans','genes'},{'bear','bare'},{'yoghurt','yogurt'},{'pyjamas','pajamas'},{'theatre','theater'},{'centre','center'},{'okay','ok'},{'tyre','tire'},{'scizors','scizzors','scissors'},{'mountin','mountain'},{'kuhk','cook'},{'trauzers','trousers'},{'garridge','garage'},{'casheer','cashier'}]
om={w:min(s) for s in OMO for w in s}
def n(s):
    s=re.sub(r'\[\[.*?\]\]','',(s or '').lower().replace('’',"'")); s=re.sub(r"[^a-z0-9' ]",' ',s)
    s=' '.join(NUM.get(w,w) for w in s.split()); w=[om.get(x.strip("'"),x.strip("'")) for x in s.split()]
    return ''.join(w).replace("'",'')
if __name__=='__main__':
    bad=collections.OrderedDict(); ok=0
    for r in rows:
        g=got.get(r[8]); e=r[9]
        if not g or not e: continue
        if len(re.sub('[^a-z]','',e.lower()))<=2 and len(e.split())==1: continue
        if g[1] is not None and n(g[1])==n(e): ok+=1; continue
        bad.setdefault(r[8],[e,r[10],g[1],g[2],g[4],[]])[5].append(f"{r[0]} ю{r[1]} {r[2]} б{r[5]} {r[6]}.{r[7]}")
    print('совпало мест',ok,'не совпало файлов',len(bad)); json.dump(bad,open('bad.json','w'),ensure_ascii=False,indent=0)
