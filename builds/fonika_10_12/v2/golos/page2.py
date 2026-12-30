from build4 import *; from plan4 import HW,LS; import base64,html,tempfile
b=lambda f:'data:audio/mpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode(); esc=html.escape; n=[300]
bt=lambda f,t,c='':f'<button class="{c}" data-a="{b(f)}">{t}</button>'
def num(): n[0]+=1; return n[0]
def row(w,new,o=None): k=num(); return f'<div class="r" data-n="{k}" data-w="{esc(w)}"><i>{k}</i><b>{esc(w)}</b>{bt(new,"▶ сейчас")}{bt(o,"было","o") if o else ""}<button class="m" aria-pressed="false">плохо</button></div>'
os.makedirs('opt',exist_ok=True); H=[]; P=[]
for w,note in (('sam',''),('it',''),('thin',''),('was',''),('guitar',''),('volcano',''),('sheb','вместо shub'),('desh','вместо thish')):
    k=num(); C=cand(w); 
    if w=='sam': C=sorted(C,key=lambda c:not c[2].startswith('amy'))[:3]
    if w in('sheb','desh'): C=[C[0],next(c for c in C if c[2][:4]!=C[0][2][:4])]
    o=''
    for i,c in enumerate(C[:4],1):
        f=f'opt/{w}_{i}.mp3'; syn.save(lev(res(c[0],c[1])),SR,f); o+=f'<span class="v">{bt(f,"▶ "+str(i)+(" (стоит)" if i==1 else ""))}<button class="p" data-v="{i}" aria-pressed="false">выбрать</button></span>'
    P.append(f'<div class="q" data-n="{k}" data-w="{w}"><i>{k}</i><b>{"Sam" if w=="sam" else w}{f"<small> {note}</small>" if note else ""}</b>{o}<button class="p no" data-v="ни один" aria-pressed="false">ни один</button></div>')
H.append('<h2>1. Выберите лучший вариант</h2><div class="qs">'+''.join(P)+'</div>')
T={}
for t in sorted(HW|set(LS),key=str.lower): T.setdefault(slug(t),t)
was=lambda s:f'dz/f_{s}.mp3' if os.path.exists(f'dz/f_{s}.mp3') else f'les/{s}.mp3'
H.append('<h2>2. Перезаписал: Sam, tap, man, map звучат чище</h2><div class="g w">'+''.join(row(T[s],f'les4/{s}.mp3',was(s)) for s in T if s in P4)+'</div>')
hs={slug(t) for t in HW}
H.append('<h2>3. Фразы уроков, которых не было в прошлом списке</h2><div class="g w">'+''.join(row(T[s],f'les4/{s}.mp3') for s in T if s not in P4 and s not in hs)+'</div>')
H.append('<h2>4. Имена букв</h2><div class="g">'+''.join(row('буква '+c,f'les4/name_{c.lower()}.mp3') for c in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' if os.path.exists(f'les4/name_{c.lower()}.mp3'))+'</div>')
t=open('page_tpl.html',encoding='utf-8').read()
t=t.replace('rc10_slova','rc10_slova_2').replace('Отметить слова Reading Club','Отметить слова Reading Club 2').replace('Слова Reading Club: отметьте, что не нравится','Слова Reading Club: что изменилось').replace('Плохо звучит — нажмите «плохо». Внизу сам соберётся список: скопируйте его и пришлите в чат. В домашках слово звучит дважды.','В первой части нажмите «выбрать» у лучшего варианта, в остальных отметьте, что плохо. Внизу сам соберётся список: скопируйте его и пришлите в чат.')
t=t.replace('Нажмите «сейчас», послушайте.','Нажмите ▶, послушайте.')
t=t.replace('</style>','.qs{display:grid;gap:8px}.q{background:#fff;border:2px solid #e6dcc8;border-radius:10px;padding:8px 10px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px}.q i{color:#7d6a4b;font-style:normal;font-size:13px;width:28px}.q b{min-width:130px}.q small{font-weight:400;color:#6d5a3c}.v{display:inline-flex;gap:4px;padding:4px;border:1px solid #e6dcc8;border-radius:10px}.p{background:#fff;color:#1f6b45;box-shadow:inset 0 0 0 1.5px #a9cdb9;font-size:14px}.p.no{color:#a3341f;box-shadow:inset 0 0 0 1.5px #d9a79a}.p.sel{background:#1f7a4d;color:#fff;box-shadow:none}.p.no.sel{background:#c4442c}</style>',1)
t=t.replace("let bad=new Set;","let bad=new Set,ch={};const qs=[...document.querySelectorAll('.q')];").replace("try{bad=new Set(JSON.parse(localStorage.getItem(K)||'[]'))}catch(e){}","try{const z=JSON.parse(localStorage.getItem(K)||'{}');bad=new Set(z.b||[]);ch=z.c||{}}catch(e){}")
t=t.replace("const L=rows.filter","qs.forEach(q=>q.querySelectorAll('.p').forEach(x=>{const s=ch[q.dataset.n]===x.dataset.v;x.classList.toggle('sel',s);x.setAttribute('aria-pressed',s)}));const Q=qs.filter(q=>ch[q.dataset.n]);const L=rows.filter",1)
i=t.index("$('ls').value="); j=t.index("$('cp').textContent='Скопировать список'",i)
t=t[:i]+"const X=[];if(Q.length)X.push('70 выбор: '+Q.map(q=>q.dataset.n+' '+q.dataset.w+' — '+ch[q.dataset.n]).join('; '));if(L.length)X.push('70 не нравятся: '+L.map(r=>r.dataset.n+' '+r.dataset.w).join('; '));$('ls').value=X.join('\\n');const N=Q.length+L.length;$('c').textContent=N?'Выбрано: '+Q.length+', не нравится: '+L.length:'Пока ничего не отмечено';$('cp').disabled=$('cl').disabled=!N;"+t[j:]
t=t.replace("JSON.stringify([...bad])","JSON.stringify({b:[...bad],c:ch})").replace("bad.clear();return draw()","bad.clear();ch={};return draw()").replace(" if(b.id==='cl')"," if(b.classList.contains('p')){const n=b.closest('.q').dataset.n;ch[n]===b.dataset.v?delete ch[n]:ch[n]=b.dataset.v;return draw()}\n if(b.id==='cl')",1)
open('../Отметить слова Reading Club 2.html','w',encoding='utf-8').write(t.replace('@@',''.join(H))); print(n[0]-300,os.path.getsize('../Отметить слова Reading Club 2.html')//1024)
