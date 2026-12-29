import json,collections,os,subprocess,base64,html,re,sys
from itog import nn
G=json.load(open('g.json')); rows=json.load(open('rows.json')); by=collections.defaultdict(list)
for r in rows: by[r[8]].append(r)
NASHI=('sm0','sm1','sm2','sm3','gg1','gg2','gg3','wow-dragon-1','wow-dragon-2')
IM={'sm0':'SM0','sm1':'SM1','sm2':'SM2','sm3':'SM3','gg1':'GG1','gg2':'GG2','gg3':'GG3','wow-dragon-1':'WD1','wow-dragon-2':'WD2'}
OMOF={'witch','gym','route',"it's a route",'roar','grandad',"it's a blue bird",'sailing'}   # звучит одинаково
ANNA={'add','a pot','mix','a cold'}                                                       # решила 25.12: оставить
VAZH=['bed','horn','bug','a terraced house','a can of cola','are you running?','ring','mike','luke','take riding lessons','we can train','roll a ball','book','bag','it\'s a bag','cat','chair','sofa','shoes','bear','kite','tent','ship','cafe','bread','tomato','tree','mint','carrots','carrot']
def f_(f): return 'snd/'+re.sub(r'[/%]','_',f)
Z=collections.OrderedDict()
def add(f,x,novaya,smena,gr):
    m=[r for r in by[f] if r[0] in NASHI]
    w=x['e'].lower().strip(' .!')
    if not m or w in OMOF or (w in ANNA and all(r[0]=='gg3' for r in m)): return
    z=Z.setdefault((x['e'],x['v']),dict(new=novaya,smena=smena,gr=gr,files=[],mesta=[],sl=[]))
    z['files'].append(f); z['mesta']+=m; z['sl'].append(x['small'])
for k in('est','sint','smena'):
    for f,x,r in G[k]: add(f,x,f_(r[2][1]) if r[2][0]=='есть' else r[2][1],k=='smena',1)
V2=json.load(open('vybor2.json')) if os.path.exists('vybor2.json') else {}
net=[]
for f,x,r in G['net']:
    p=V2.get(x['e'])
    if p: add(f,x,p[0],p[1][-3:]!=x['v'][-3:],2)
    elif any(q[0] in NASHI for q in by[f]): net.append((x['e'],x['small'],x['v'],[f"{q[0]} ю{q[1]} {q[2]} б{q[5]}" for q in by[f]]))
def vazh(k):
    w=k[0].lower().strip(' .!')
    return (VAZH.index(w) if w in VAZH else 99, -len(Z[k]['mesta']))
Zs=sorted(Z.items(),key=lambda kv:vazh(kv[0]))
import glob
K5={};B=set()
for f in glob.glob('syn/k5_*.jsonl'):
    for l in open(f):
        no,e,ok,_=json.loads(l); K5[no]=ok
P2={json.loads(l)[0]:json.loads(l) for f in glob.glob('syn/p2_*.jsonl') for l in open(f)}
def b64(p):
    if p.endswith('.wav'):
        q=p[:-4]+'.mp3'
        if not os.path.exists(q): subprocess.run(['ffmpeg','-y','-loglevel','error','-i',p,'-codec:a','libmp3lame','-q:a','2',q],check=True)
        p=q
    return p,base64.b64encode(open(p,'rb').read()).decode()
RUS=lambda s: s if len(s)<90 else s[:88]+'…'
out=[];sv=[]
for i,((e,v),z) in enumerate(Zs,1):
    if K5.get(i): z['new']=K5[i][0]; z['smena']=K5[i][1]!=(z_v:=v[-4:].strip('-')) and K5[i][1]!=v[3+3:]
    obe=bool(K5.get(i)) or (i in P2 and i not in K5)
    new,nb=b64(z['new']); old=z['files'][0]; ob=b64(f_(old))[1]
    c=collections.Counter(IM[m[0]] for m in z['mesta'])
    gde=', '.join(f'{a} — {n}' for a,n in c.items())
    sl=collections.Counter(s.strip(' .!?') for s in z['sl']).most_common(2)
    slova=' / '.join('«'+html.escape(RUS(a))+'»' for a,_ in sl)
    if re.search('bitch|fuck|porn',slova,re.I): slova='грубое слово'
    slovo=html.escape(RUS(e.replace('scizors','scissors').replace('Scizors','Scissors')))
    out.append(f'<section><h2><i>{i}</i> {slovo}</h2><p class="b">слышится {slova} · мест: {gde}{" · другой голос" if z["smena"] else ""}{"" if obe else " · <b>проверьте на слух</b>"}</p><div class="r"><button data-a="o{i}">▶ сейчас</button><button class="n" data-a="n{i}">▶ новая</button><label><input type="checkbox" value="{i}"> не менять</label></div><audio id="o{i}" preload="none" src="data:audio/mpeg;base64,{ob}"></audio><audio id="n{i}" preload="none" src="data:audio/mpeg;base64,{nb}"></audio></section>')
    sv.append(dict(obe=obe,no=i,text=e,golos=v,novaya=new,smena=z['smena'],gr=z['gr'],slyshno=z['sl'],files=z['files'],mesta=[[IM[m[0]],m[1],m[2],m[3],m[5],m[6],m[7],m[4]] for m in z['mesta']]))
json.dump(sv,open('zameny.json','w'),ensure_ascii=False,indent=0); json.dump(net,open('net.json','w'),ensure_ascii=False,indent=0)
H='''<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Записи слов — сейчас и новые</title><style>
body{margin:0;padding:20px 14px 130px;background:#FBFAF8;color:#2B2724;font:16px/1.45 -apple-system,"Segoe UI",Roboto,sans-serif}.o{max-width:680px;margin:0 auto}h1{font-size:22px;margin:0 0 6px}.p{color:#6d6761;margin:0 0 18px}
section{background:#fff;border:1px solid #E8E4DE;border-radius:12px;padding:11px 14px;margin-bottom:10px}h2{font-size:18px;margin:0;overflow-wrap:anywhere}h2 i{font-style:normal;color:#857F78;font-weight:400;margin-right:6px}.b{margin:2px 0 8px;color:#6d6761;font-size:14px;overflow-wrap:anywhere}
.r{display:flex;gap:8px;align-items:center;flex-wrap:wrap}button{font:inherit;min-height:44px;padding:6px 14px;border-radius:10px;border:1px solid #D9D3CB;background:#fff;color:inherit;cursor:pointer}button.n{background:#2F6F4E;border-color:#2F6F4E;color:#fff}label{margin-left:auto;min-height:44px;display:flex;align-items:center;gap:6px;cursor:pointer}input{width:20px;height:20px}
.z{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #E8E4DE;padding:10px 14px}.z div{max-width:680px;margin:0 auto;display:flex;gap:10px;align-items:center}#t{flex:1;min-width:0;font:inherit;padding:9px;border:1px solid #D9D3CB;border-radius:10px}section.x{background:#FBF1EE}</style></head><body><div class="o"><h1>Записи слов: сейчас и новые</h1><p class="p">Послушайте «сейчас» и «новая». Новая лучше — ничего не отмечайте. Новая не нравится — поставьте галочку «не менять». Внизу нажмите «Скопировать» и пришлите мне строку. Всего NNN слов и фраз, сначала самые заметные. Все слушать не обязательно: главное — первые 30 и те, где написано «проверьте на слух».</p>'''
J='''</div><div class="z"><div><input id="t" readonly><button class="n" id="c">Скопировать</button></div></div><script>
let cur;document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=document.getElementById(b.dataset.a);if(cur&&cur!==a){cur.pause()}cur=a;a.currentTime=0;a.play()});
const t=document.getElementById('t'),K='zapisi297';let s=[];try{s=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
function u(){const v=[...document.querySelectorAll('section input:checked')].map(x=>x.value);t.value=v.length?'300 ставь, кроме '+v.join(', '):'300 ставь все';document.querySelectorAll('section').forEach(q=>q.classList.toggle('x',q.querySelector('input').checked));try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}}
document.querySelectorAll('section input').forEach(x=>{x.checked=s.includes(x.value);x.addEventListener('change',u)});u();
document.getElementById('c').onclick=async function(){try{await navigator.clipboard.writeText(t.value)}catch(e){t.select();document.execCommand('copy')}this.textContent='Скопировано'};</script></body></html>'''
open('Записи слов — сейчас и новые.html','w').write(H.replace('NNN',str(len(out)))+''.join(out)+J)
print('слов',len(out),'мест',sum(len(z['mesta']) for z in sv),'файлов',sum(len(z['files']) for z in sv),'смена голоса',sum(z['smena'] for z in sv),'без замены',len(net)); print(collections.Counter(m[0] for z in sv for m in z['mesta'])); print(os.path.getsize('Записи слов — сейчас и новые.html')//1024,'КБ')
