import json,sys,glob,collections
w=sys.argv[1];R=[r for f in glob.glob(f'm{w}_*.json') for r in json.load(open(f))]
print(w,len(R),'сбои',[r for r in R if 'fail' in r][:3],'ошибки',collections.Counter(e for r in R for e in r.get('e',[])).most_common(3))
print('экранов≠блоков',{r['nm'][:4] for r in R if r.get('k')!=r.get('b')})
print('битые',collections.Counter(b for r in R for b in r.get('bad',[])).most_common(8))
W=int(w);print('шире экрана',[(r['nm'],r['sw']) for r in R if r.get('sw',0)>W+2][:20])
c=collections.defaultdict(list)
for r in R:
    for o in r.get('o',[]): c[o.rsplit(' ',1)[0]].append(r['nm'])
for k,v in sorted(c.items(),key=lambda t:-len(t[1]))[:15]: print('  выступ',k,len(v),v[:6])
c=collections.defaultdict(list)
for r in R:
    for o in r.get('cl',[]): c[o].append(r['nm'])
for k,v in sorted(c.items(),key=lambda t:-len(t[1]))[:25]: print('  обрезано',k.replace('\n',' '),len(v),v[:5])
print('самые длинные',sorted([(r.get('h',0),r['nm']) for r in R])[-15:])
