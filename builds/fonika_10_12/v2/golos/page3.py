from build5 import *; import base64,html
b=lambda f:'data:audio/mpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode(); esc=html.escape; n=[500]
bt=lambda f,t,c='':f'<button class="{c}" data-a="{b(f)}">{t}</button>'
def num(): n[0]+=1; return n[0]
def row(w,new,o=None): k=num(); return f'<div class="r" data-n="{k}" data-w="{esc(w)}"><i>{k}</i><b>{esc(w)}</b>{bt(new,"▶ сейчас")}{bt(o,"было","o") if o else ""}<button class="m" aria-pressed="false">плохо</button></div>'
O=json.load(open('opt5.json')); os.makedirs('opt5',exist_ok=True); P=[]; H=[]
for w,V in O.items():
    k=num(); o=''; t=w if len(w)>1 else 'буква '+w
    for i,(tg,ix) in enumerate(V,1):
        c=pickle.load(open(f'w6/{w}_{tg}.pkl','rb'))[ix]; f=f'opt5/{w}_{i}.mp3'; syn.save(lev(c[2]),SR,f)
        o+=f'<span class="v">{bt(f,"▶ "+str(i))}<button class="p" data-v="{i}" aria-pressed="false">выбрать</button></span>'
    P.append(f'<div class="q" data-n="{k}" data-w="{t}"><i>{k}</i><b>{t}</b>{o}<button class="p no" data-v="ни один" aria-pressed="false">ни один</button></div>')
H.append('<h2>1. Выберите лучший вариант</h2><p>Во всех вариантах новые голоса и записи, старых тут нет.</p><div class="qs">'+''.join(P)+'</div>')
ws=sorted(s[5:-4] for s in glob.glob('les4/*.mp3') if s not in T and not s.startswith('les4/name_') and s[5:-4] not in('it','thin','volcano','shub','thish','a','i','z','the','shh'))
nmt={'sam':'Sam','dan':'Dan','pat':'Pat'}
E=[('dog',0),('bag',0),('cat',0),('map',0),('jam',0),('ship',0),('hot',0),('cake',0)]; EF=['Sam and Dan dig in the pit.','The fox is in the box.','a bag on a bed','Run to the bus!']
fl={t:f for f,t in T.items()}
H.append('<h2>2. Проверьте чистку на нескольких примерах</h2><p>«Сейчас» — без шума, «было» — как стояло раньше. Если тут хорошо, остальное слушать не обязательно.</p><div class="g">'+''.join(row(w,f'les5/{w}.mp3',f'les4/{w}.mp3') for w,_ in E)+'</div><div class="g w" style="margin-top:8px">'+''.join(row(x,fl[x].replace('les4','les5'),fl[x]) for x in EF if x in fl)+'</div>'); ws=[w for w in ws if w not in dict(E)]
H.append('<details><summary>Все остальные записи (по желанию)</summary>')
H.append('<h2>Слова уроков после чистки</h2><p>«Сейчас» — без шума, «было» — как стояло раньше.</p><div class="g">'+''.join(row(nmt.get(w,w),f'les5/{w}.mp3',f'les4/{w}.mp3') for w in ws)+'</div>')
H.append('<h2>Фразы после чистки</h2><div class="g w">'+''.join(row(t,f.replace('les4','les5'),f) for f,t in sorted(T.items(),key=lambda x:x[1].lower()) if t not in EF)+'</div>')
H.append('<h2>Имена остальных букв</h2><div class="g">'+''.join(row('буква '+c,f'les5/name_{c.lower()}.mp3',f'les4/name_{c.lower()}.mp3') for c in 'BCDEFHKLMNOPQRSTUVWXYZ')+'</div>')
H.append('</details>')
src=open('../Отметить слова Reading Club 2.html',encoding='utf-8').read(); i=src.index('</p>',src.index('</h1>'))+4; j=src.index('<div id="bar">')
t=src[:i]+''.join(H)+src[j:]
t=t.replace('</style>','summary{cursor:pointer;font-weight:700;font-size:19px;margin:28px 0 8px;padding:10px 12px;background:#eadfca;border-radius:10px}</style>').replace("rc10_slova_2","rc10_slova_3").replace('Reading Club 2','Reading Club 3')
open('../Отметить слова Reading Club 3.html','w',encoding='utf-8').write(t); print(n[0]-500,os.path.getsize('../Отметить слова Reading Club 3.html')//1024,'КБ',src[src.index('<h1>'):i][:700])
