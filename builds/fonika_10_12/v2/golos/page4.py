import pickle,json,os,base64,html,sys; from asm import *; from chist import clean,SR; from shum import rd44
b=lambda f:'data:audio/mpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode(); bt=lambda f,t,c='':f'<button class="{c}" data-a="{b(f)}">{t}</button>'
W='dog log hug bug wig bed did said kid code hide cub cube'.split(); os.makedirs('opt6',exist_ok=True); P=[]; O={}
BR=('jenny','cori','alba')
for k,w in enumerate(W,601):
    R=[c for c in pickle.load(open(f'w8/{w}.pkl','rb')) if c[4]]; R=[c for c in R if not c[1].startswith('john2')]
    if w in('dog','log'): R.sort(key=lambda c:not c[1].startswith(BR))   # короткое британское o — вперёд
    V=[]; seen=set()
    for c in R:
        v=c[1].split()[0]
        if v not in seen and len(V)<4: V.append(c); seen.add(v)
    o='' if w=='dog' else f'<span class="v">{bt(f"les6/{w}.mp3" if os.path.exists(f"les6/{w}.mp3") else f"les5/{w}.mp3","▶ сейчас")}<button class="p" data-v="как сейчас" aria-pressed="false">оставить</button></span>'
    O[w]=[c[1] for c in V]
    for i,c in enumerate(V,1):
        f=f'opt6/{w}_{i}.mp3'; syn.save(lev(c[2]),SR,f); o+=f'<span class="v">{bt(f,"▶ "+str(i))}<button class="p" data-v="{i}" aria-pressed="false">выбрать</button></span>'
    P.append(f'<div class="q" data-n="{k}" data-w="{w}"><i>{k}</i><b>{w}</b>{o}<button class="p no" data-v="ни один" aria-pressed="false">ни один</button></div>')
json.dump({w:[(c[1]) for c in pickle.load(open(f'w8/{w}.pkl','rb'))] for w in W},open('w8/all.json','w')); json.dump(O,open('opt6.json','w'),ensure_ascii=False,indent=0)
src=open('../Отметить слова Reading Club 3.html',encoding='utf-8').read(); i=src.index('<h1>'); j=src.index('<div id="bar">')
t=src[:i]+'<h1>Reading Club: конец слова</h1><p>У этих слов последний звук звучал глухо: dog слышалось почти как «doc», bed как «bet». Послушайте конец слова и выберите, где он чёткий. Внизу сам соберётся список: скопируйте его и пришлите в чат.</p><div class="qs">'+''.join(P)+'</div>'+src[j:]
t=t.replace('rc10_slova_3','rc10_slova_4').replace('Reading Club 3','Reading Club 4')
open('../Отметить слова Reading Club 4.html','w',encoding='utf-8').write(t)
for w,v in O.items(): print(w,v)
