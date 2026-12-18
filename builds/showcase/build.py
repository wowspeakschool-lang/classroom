"""Экспонат года (16.12.2026): один HTML, в нём любимые моменты интерактивных уроков подряд.
Каждый момент — настоящий урок (srcdoc-iframe), открытый сразу на нужном задании.
python3 builds/showcase/build.py → builds/showcase/eksponat_goda.html"""
import json, os
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
M = [  # файл урока, экран, бонус, подпись
    ('halloween/4-6', 'knock', None, 'Halloween', '4–6 лет', 'Тук-тук, кто там?'),
    ('halloween/7-9_beginners', 'board', None, 'Halloween', '7–9 лет', 'Настольная игра с кубиком'),
    ('halloween/10-12_beginners', 'bag', None, 'Halloween', '10–12 лет · детектив', 'Рентген сумки'),
    ('newyear/4-6', 'sleigh', None, 'New Year', '4–6 лет', 'Толкаем сани к Санте'),
    ('newyear/7-9_beginners', 'globe', None, 'New Year', '7–9 лет', 'Снежный шар'),
    ('newyear/7-9_beginners', 'myglobe', None, 'New Year', '7–9 лет', 'Мой снежный шар'),
    ('newyear/10-12_beginners', 'iftime', 'snow', 'New Year', '10–12 лет · Home Alone', 'Снежки по ворам'),
]
# a hidden lesson must stay silent: its sounds play only while it is on screen
MUTE = ('<script>window.__muted=true;(function(){var P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(window.__muted)return Promise.resolve();return P.apply(this,arguments)};'
        'var A=window.AudioContext||window.webkitAudioContext,L=[];if(A){var R=A.prototype.resume;var W=function(o){var c=o?new A(o):new A();L.push(c);if(window.__muted)c.suspend();return c};W.prototype=A.prototype;window.AudioContext=W;window.webkitAudioContext=W;'
        'A.prototype.resume=function(){if(window.__muted)return Promise.resolve();return R.apply(this,arguments)};}'
        'window.__setMuted=function(m){window.__muted=m;L.forEach(function(c){try{m?c.suspend():R.call(c)}catch(e){}});if(m)document.querySelectorAll("audio,video").forEach(function(a){a.pause()})};})();</script>')
docs = {}
for f, *_ in M:
    docs.setdefault(f, open(f'{R}/lessons/{f}.html').read().replace('<head>', '<head>' + MUTE, 1))
moments = [dict(f=f, step=s, bonus=b, h=h, age=a, t=t) for f, s, b, h, a, t in M]
page = r"""<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Экспонат года — интерактивные уроки WOW Speak</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;background:#05070f;overflow:hidden;font-family:'Segoe UI',Roboto,Arial,sans-serif;color:#fff}
iframe{position:fixed;inset:0;width:100%;height:100%;border:0;visibility:hidden;z-index:1}
iframe.on{visibility:visible;z-index:2}
#nav{position:fixed;right:16px;bottom:16px;z-index:10;display:none;gap:8px;align-items:center;background:rgba(8,12,28,.72);backdrop-filter:blur(8px);padding:6px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.2)}
#nav button{font:800 20px/1 'Segoe UI',Arial,sans-serif;border:0;border-radius:999px;padding:14px 24px;cursor:pointer;background:linear-gradient(#ffd84d,#f5a623);color:#2a1700}
#nav button.g{background:rgba(255,255,255,.14);color:#fff}
#nav span{font:700 14px/1 'Segoe UI',Arial,sans-serif;color:#cfe0ff;padding:0 6px}
#tag{position:fixed;left:14px;top:12px;z-index:10;display:none;background:rgba(8,12,28,.72);backdrop-filter:blur(8px);padding:8px 16px;border-radius:14px;border:1px solid rgba(255,255,255,.2);font:800 15px/1.25 'Segoe UI',Arial,sans-serif}
#tag small{display:block;font-weight:600;color:#ffd84d;font-size:13px}
#start{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(ellipse at center,#14204f,#03060f)}
#start h1{font:900 56px/1.1 'Segoe UI',Arial,sans-serif;text-align:center}#start p{font:700 22px/1.3 'Segoe UI',Arial,sans-serif;color:#cfe0ff}
#bar{width:320px;height:10px;border-radius:6px;background:#263a6e;overflow:hidden}#bar i{display:block;height:100%;width:0;background:#ffc63a;transition:width .3s}
#go{font:800 24px/1 'Segoe UI',Arial,sans-serif;padding:18px 40px;border-radius:999px;border:0;background:linear-gradient(#ffd84d,#f5a623);color:#2a1700;cursor:pointer;opacity:.4;pointer-events:none}
#go.ready{opacity:1;pointer-events:auto}
</style></head><body>
<div id="start"><h1>Интерактивные уроки WOW Speak</h1><p>Halloween · New Year · 7 любимых моментов</p><div id="bar"><i></i></div><p id="st" style="font-size:16px">Загружаем уроки… 0 / 7</p><button id="go">Начать</button></div>
<div id="tag"></div>
<div id="nav"><button class="g" id="pv">← Назад</button><span id="pn"></span><button id="nx">Следующий урок →</button></div>
<script>
const DOCS=/*DOCS*/;const M=/*M*/;let i=-1,ready=0;const F=[];
function keys(e){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;
 if(e.key==="h"||e.key==="р"||e.key==="H"||e.key==="Р"){["tag","nav"].forEach(id=>{const x=document.getElementById(id);x.style.visibility=x.style.visibility==="hidden"?"":"hidden";});e.preventDefault();}
 if(e.key==="PageDown"||e.key==="n"||e.key==="т"){show((i+1)%M.length);e.preventDefault();}if(e.key==="PageUp"){show((i-1+M.length)%M.length);e.preventDefault();}}
document.addEventListener("keydown",keys,true);
function prep(k){const m=M[k],fr=F[k],w=fr.contentWindow,d=w.document;
 d.head.insertAdjacentHTML("beforeend","<style>#navbar,#topbar{display:none!important}</style>");d.addEventListener("keydown",keys,true);
 const orig=w.playMusic;w.playMusic=()=>{};/* no music while hidden */
 d.querySelectorAll("input[type=text],input:not([type])").forEach(x=>{if(!x.value)x.value="Friend";});
 const sb=d.getElementById("startBtn");if(sb)sb.click();
 let tries=0;const jump=()=>{let S=[];try{S=w.eval("(typeof steps!=='undefined'&&steps.length)?steps:(typeof STEPS!=='undefined'?STEPS:[])");}catch(e){}
  const ix=S.findIndex(s=>s.id===m.step);if(ix<0){if(++tries<60)setTimeout(jump,150);return;}
  try{if(typeof w.goStep==="function")w.goStep(ix);else if(typeof w.go==="function")w.go(ix);}catch(e){console.log(e)}
  setTimeout(()=>{try{if(m.bonus&&typeof w.openBonus==="function")w.openBonus(m.bonus);}catch(e){}w.playMusic=orig;d.querySelectorAll("audio").forEach(a=>a.pause());
   d.addEventListener("pointerdown",()=>{try{(w.audio||w.actx||(()=>{}))();if(F[i]===fr){w.musicOn=true;w.playMusic&&w.playMusic();}}catch(e){}},true);
   ready++;document.querySelector("#bar i").style.width=(100*ready/M.length)+"%";document.getElementById("st").textContent="Загружаем уроки… "+ready+" / "+M.length;
   if(ready===M.length){document.getElementById("st").textContent="Всё готово";document.getElementById("go").classList.add("ready");}},700);};
 setTimeout(jump,500);}
M.forEach((m,k)=>{const fr=document.createElement("iframe");fr.setAttribute("allow","autoplay; fullscreen");document.body.appendChild(fr);F[k]=fr;
 fr.onload=()=>{const d=fr.contentWindow.document;const wait=()=>d.getElementById("hwPre")?setTimeout(wait,200):prep(k);wait();};fr.srcdoc=DOCS[m.f];});
function show(k){F.forEach((f,j)=>{try{f.contentWindow.__setMuted(j!==k);}catch(e){}});
 F.forEach(f=>f.classList.remove("on"));i=k;F[k].classList.add("on");const m=M[k];
 document.getElementById("pn").textContent=(k+1)+" / "+M.length;document.getElementById("tag").innerHTML=m.h+" · "+m.age+"<small>"+m.t+"</small>";
 const w=F[k].contentWindow;try{(w.audio||w.actx||(()=>{}))();w.musicOn=true;w.playMusic&&w.playMusic();}catch(e){}}
document.getElementById("go").onclick=()=>{document.getElementById("start").remove();["tag","nav"].forEach(id=>document.getElementById(id).style.display="flex");document.getElementById("tag").style.display="block";show(0);};
document.getElementById("nx").onclick=()=>show((i+1)%M.length);
document.getElementById("pv").onclick=()=>show((i-1+M.length)%M.length);
</script></body></html>"""
page = page.replace('/*DOCS*/', json.dumps(docs).replace('</', '<\\/').replace('<!--', '<\\u0021--')).replace('/*M*/', json.dumps(moments, ensure_ascii=False))
open(os.path.dirname(os.path.abspath(__file__)) + '/eksponat_goda.html', 'w').write(page)
print('ok', len(page))
