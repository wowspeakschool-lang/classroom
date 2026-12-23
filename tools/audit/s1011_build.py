"""Spotlight 10–11: фото → рисунки. Собирает список картинок из старых описаний (sp10gpt/sp11gpt out_*.json).
s1011_photo.json — слова с фото (выгрузка 23.12.2026). → s1011_units.json"""
import json,re,collections,glob,os,sys
G='../vocab-images/'; r=json.load(open('s1011_photo.json'))
T=max(glob.glob('/root/.claude/projects/-home-user-classroom/*.jsonl'),key=os.path.getmtime)
if not os.path.exists('s1011_aux.json'):
    sp9=dr=None
    for l in open(T):
        if 'spotlight9/get_off_the_phone.webp,spotlight9/theme_idea' in l and sp9 is None: sp9=re.search(r'spotlight9/get_off_the_phone[^"\\]+',l).group(0).split(',')
        if 'prepare3/181/a_variety_of.webp' in l and dr is None:
            dr=re.findall(r'\["([^"\\]+)","([^"\\]+)","([^"\\]+)"\]',l.replace('\\\\\\"','"').replace('\\"','"').replace('\\"','"'))
    json.dump({'sp9':sp9,'dr':dr},open('s1011_aux.json','w'),ensure_ascii=False)
X=json.load(open('s1011_aux.json')); sp9=set(X['sp9'])
D=collections.defaultdict(list)
for g in('sp10gpt','sp11gpt'):
    for i in range(1,9):
        for x in json.load(open(f'{G}{g}/out_{i}.json')):
            if x['kind'] in('obj','scene'): D[g[:4],x['term'].lower()].append((x['ru'].lower(),x['desc']))
    for k,v in ([(a,b) for q in ('obj','scene') for a,b in json.load(open(f'{G}{g}/redo_desc.json')).get(q,[])] if os.path.exists(f'{G}{g}/redo_desc.json') else []): D['redo',k.lower()].append(('',v))
rt=lambda s:{w[:4] for w in re.findall(r'[а-яё]{4,}',s.lower())}
U=collections.OrderedDict()
for i,g,m,d,t,tr,f in r: U.setdefault(f,[]).append((i,g,m,d,t,tr))
dr=collections.defaultdict(list)
for t,tr,u in X['dr']: dr[t].append((tr,u))
out=[]; ready=[]
for f,v in U.items():
    i,g,m,d,t,tr=v[0]
    if f in sp9: continue
    same=[(a,u) for a,u in dr[t.lower()] if rt(a)&rt(tr)]
    k='sp10' if f.startswith('spotlight10') else 'sp11'; c=D[k,t.lower()] or D['sp10',t.lower()] or D['sp11',t.lower()]
    e=[x for x in c if x[0]==tr.lower()] or [x for x in c if rt(x[0])&rt(tr)] or c
    desc=e[0][1] if e else ''
    if D['redo',t.lower()]: desc=D['redo',t.lower()][0][1]
    o={'file':f,'ids':[x[0] for x in v],'g':g,'m':m[:8],'term':t,'tr':tr,'desc':desc}
    if same: ready.append((o,same)); 
    out.append(o)
if __name__=='__main__':
    print(len(out),'готовые похожие',len(ready),'без описания',[ (o['file'],o['tr']) for o in out if not o['desc']])
    for o,s in ready: print(o['term'],'|',o['tr'],'|',s[:2])
    print(collections.Counter((o['g'],o['m']) for o in out))
    bad=re.compile(r'вин[аоу]\b|бокал|шампан|пив[оа]|пистолет|ружь|винтов|флаг|кров[ьи]|сигар|куре|курит|купальн|голы[йм]|солдат|президент|полити|протест|выбор[ыо]|парламент|майк|топ[еа]?\b|фотореал|фото[^г]|в кадре|нож|танк\b|военн|бомб|оруж|труп|гроб|виски|бар[еа]?\b|шорт|обнаж|плеч[аи]',re.I)
    B=[(n,o['term'],o['tr'],o['desc']) for n,o in enumerate(out) if bad.search(o['desc'])]; print(len(B)); json.dump(out,open('s1011_units.json','w'),ensure_ascii=False,indent=0)
    for b in B: print(b[0],b[1],'|',b[2],'|',bad.findall(b[3]),'|',b[3])
    import statistics; print('слов в описании',statistics.mean(len(o['desc'].split()) for o in out))
