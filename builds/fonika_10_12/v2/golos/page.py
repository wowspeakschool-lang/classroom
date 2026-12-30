import json,base64,os,re,html
D='/home/user/classroom/builds/fonika_10_12/v2/'; b=lambda f:'data:audio/mpeg;base64,'+base64.b64encode(open(f,'rb').read()).decode()
slug=lambda t:re.sub(r'[^a-z0-9]+','_',t.lower()).strip('_')
old={}
for g,w,u,f in json.load(open('../hw/hw.json')): old.setdefault(w.lower(),'../hw/'+f)
A=json.load(open(D+'dz/audio.json')); W=sorted({x for a in A.values() if a[0] in 'wl' for x in a[1:]}); V=set()
for i in range(1,11): V|=set(json.load(open(f'{D}uroki/u{i}.voice.json')))
L=sorted({t.lower() for t in V if ' ' not in t}-set(W)); P=sorted({a[1] for a in A.values() if a[0]=='f'},key=str.lower)
bt=lambda f,t,c='':f'<button class="{c}" data-a="{b(f)}">{t}</button>'
n=0
def row(w,new,o=None):
    global n; n+=1; return f'<div class="r" data-n="{n}" data-w="{html.escape(w)}"><i>{n}</i><b>{html.escape(w)}</b>{bt(new,"▶ сейчас")}{bt(o,"было","o") if o else ""}<button class="m" aria-pressed="false">плохо</button></div>'
H=[]
H.append('<h2>Слова из домашек и теста</h2><div class="g">'+''.join(row(w,f'dz/w_{slug(w)}.mp3' if os.path.exists(f'dz/w_{slug(w)}.mp3') else f'les/{slug(w)}.mp3',old.get(w)) for w in W if os.path.exists(f'dz/w_{slug(w)}.mp3') or os.path.exists(f'les/{slug(w)}.mp3'))+'</div>')
H.append('<h2>Остальные слова уроков</h2><div class="g">'+''.join(row(w,f'les/{slug(w)}.mp3') for w in L if os.path.exists(f'les/{slug(w)}.mp3'))+'</div>')
H.append('<h2>Фразы домашек</h2><div class="g w">'+''.join(row(p,f'dz/f_{slug(p)}.mp3') for p in P if os.path.exists(f'dz/f_{slug(p)}.mp3'))+'</div>')
TPL=open('page_tpl.html',encoding='utf-8').read()
open('/tmp/claude-0/s/024790255744/scratchpad/Отметить слова Reading Club.html','w',encoding='utf-8').write(TPL.replace('@@',''.join(H)))
print(n)
