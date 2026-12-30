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
    global n; n+=1; return f'<div class="r"><i>{n}</i><b>{html.escape(w)}</b>{bt(new,"▶ сейчас")}{bt(o,"было","o") if o else ""}</div>'
H=[]
H.append('<h2>Слова из домашек и теста</h2><div class="g">'+''.join(row(w,f'dz/w_{slug(w)}.mp3' if os.path.exists(f'dz/w_{slug(w)}.mp3') else f'les/{slug(w)}.mp3',old.get(w)) for w in W if os.path.exists(f'dz/w_{slug(w)}.mp3') or os.path.exists(f'les/{slug(w)}.mp3'))+'</div>')
H.append('<h2>Остальные слова уроков</h2><div class="g">'+''.join(row(w,f'les/{slug(w)}.mp3') for w in L if os.path.exists(f'les/{slug(w)}.mp3'))+'</div>')
H.append('<h2>Фразы домашек</h2><div class="g w">'+''.join(row(p,f'dz/f_{slug(p)}.mp3') for p in P if os.path.exists(f'dz/f_{slug(p)}.mp3'))+'</div>')
open('/tmp/claude-0/s/024790255744/scratchpad/Послушать слова Reading Club.html','w').write('''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Послушать слова Reading Club</title><style>body{font:16px/1.4 system-ui;margin:20px auto;max-width:1100px;padding:0 14px;color:#2b1e12;background:#fbf7ef}h2{margin:26px 0 10px}.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}.w{grid-template-columns:repeat(auto-fill,minmax(420px,1fr))}.r{background:#fff;border:1px solid #e6dcc8;border-radius:10px;padding:8px 10px;display:flex;align-items:center;gap:8px}.r i{color:#a08c6c;font-style:normal;font-size:13px;width:28px}.r b{flex:1}button{border:0;border-radius:8px;padding:7px 11px;background:#23395b;color:#fff;font:inherit;cursor:pointer}.o{background:#eadfca;color:#5b4a33}.on{outline:3px solid #e8a33d}</style><h1>Послушать слова Reading Club</h1><p>Не нравится — напишите номер. В домашках слово звучит дважды.</p>'''+''.join(H)+'''<script>let a=new Audio;document.onclick=e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');a.src=b.dataset.a;a.play();a.onended=()=>b.classList.remove('on')}</script>''')
print(n)
