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
docs = {}
for f, *_ in M:
    docs.setdefault(f, open(f'{R}/lessons/{f}.html').read())
moments = [dict(f=f, step=s, bonus=b, h=h, age=a, t=t) for f, s, b, h, a, t in M]
page = r'''<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Экспонат года — интерактивные уроки WOW Speak</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;background:#05070f;overflow:hidden;font-family:'Segoe UI',Roboto,Arial,sans-serif;color:#fff}
#fr{position:fixed;inset:0;width:100%;height:100%;border:0}
#nav{position:fixed;right:16px;bottom:16px;z-index:10;display:flex;gap:8px;align-items:center;background:rgba(8,12,28,.72);backdrop-filter:blur(8px);padding:6px 8px;border-radius:999px;border:1px solid rgba(255,255,255,.2)}
#nav button{font:800 20px/1 'Segoe UI',Arial,sans-serif;border:0;border-radius:999px;padding:14px 24px;cursor:pointer;background:linear-gradient(#ffd84d,#f5a623);color:#2a1700}
#nav button.g{background:rgba(255,255,255,.14);color:#fff}
#nav span{font:700 14px/1 'Segoe UI',Arial,sans-serif;color:#cfe0ff;padding:0 6px}
#tag{position:fixed;left:14px;top:12px;z-index:10;background:rgba(8,12,28,.72);backdrop-filter:blur(8px);padding:8px 16px;border-radius:14px;border:1px solid rgba(255,255,255,.2);font:800 15px/1.25 'Segoe UI',Arial,sans-serif}
#tag small{display:block;font-weight:600;color:#ffd84d;font-size:13px}
</style></head><body>
<iframe id="fr" allow="autoplay; fullscreen"></iframe>
<div id="tag"></div>
<div id="nav"><button class="g" id="pv">← Назад</button><span id="pn"></span><button id="nx">Следующий урок →</button></div>
<script>
const DOCS=/*DOCS*/;const M=/*M*/;let i=0;
const COVER=(m,n)=>`<div id="scCover" style="position:fixed;inset:0;z-index:2147483646;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(ellipse at center,rgba(20,32,80,.94),rgba(3,6,18,.98));font-family:'Segoe UI',Roboto,Arial,sans-serif;color:#fff;text-align:center;cursor:pointer">
 <div style="font:700 18px/1 'Segoe UI',Arial,sans-serif;letter-spacing:.3em;color:#ffd84d">${n} / ${M.length}</div>
 <div style="font:900 64px/1 'Segoe UI',Arial,sans-serif">${m.h}</div>
 <div style="font:700 26px/1.2 'Segoe UI',Arial,sans-serif;color:#cfe0ff">${m.age}</div>
 <div style="font:800 34px/1.2 'Segoe UI',Arial,sans-serif;margin-top:6px">«${m.t}»</div>
 <div style="margin-top:22px;font:800 22px/1 'Segoe UI',Arial,sans-serif;padding:16px 34px;border-radius:999px;background:linear-gradient(#ffd84d,#f5a623);color:#2a1700">▶ Play</div></div>`;
function load(k){i=k;const m=M[k];document.getElementById("pn").textContent=(k+1)+" / "+M.length;
 document.getElementById("tag").innerHTML=m.h+" · "+m.age+"<small>"+m.t+"</small>";
 const fr=document.getElementById("fr");fr.onload=()=>{const w=fr.contentWindow,d=w.document;
  d.head.insertAdjacentHTML("beforeend","<style>#navbar,#topbar{display:none!important}</style>");d.addEventListener("keydown",keys,true);
  d.body.insertAdjacentHTML("beforeend",COVER(m,k+1));const cov=d.getElementById("scCover");
  cov.onclick=()=>{cov.style.transition="opacity .6s";cov.style.opacity=0;setTimeout(()=>cov.remove(),600);
   const go=()=>{d.querySelectorAll("input[type=text],input:not([type])").forEach(x=>{if(!x.value)x.value="Friend";});
    const sb=d.getElementById("startBtn");if(sb)sb.click();
    let tries=0;const jump=()=>{let S=[];try{S=w.eval("(typeof steps!=='undefined'&&steps.length)?steps:(typeof STEPS!=='undefined'?STEPS:[])");}catch(e){}
      const ix=S.findIndex(s=>s.id===m.step);if(ix<0){if(++tries<40)setTimeout(jump,150);return;}
      try{if(typeof w.goStep==="function")w.goStep(ix);else if(typeof w.go==="function")w.go(ix);
      if(m.bonus&&typeof w.openBonus==="function")setTimeout(()=>w.openBonus(m.bonus),500);}catch(e){console.log(e)}};setTimeout(jump,700);};
   const pre=()=>d.getElementById("hwPre")?setTimeout(pre,200):go();pre();};};
 fr.srcdoc=DOCS[m.f];}
document.getElementById("nx").onclick=()=>load((i+1)%M.length);
document.getElementById("pv").onclick=()=>load((i-1+M.length)%M.length);
function keys(e){if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==="h"||e.key==="р"||e.key==="H"||e.key==="Р"){["tag","nav"].forEach(id=>{const x=document.getElementById(id);x.style.display=x.style.display==="none"?"":"none";});e.preventDefault();}
 if(e.key==="PageDown"||e.key==="n"||e.key==="т"){load((i+1)%M.length);e.preventDefault();}if(e.key==="PageUp"){load((i-1+M.length)%M.length);e.preventDefault();}}
document.addEventListener("keydown",keys,true);
load(0);
</script></body></html>'''
page = page.replace('/*DOCS*/', json.dumps(docs).replace('</', '<\\/').replace('<!--', '<\\u0021--')).replace('/*M*/', json.dumps(moments, ensure_ascii=False))
open(os.path.dirname(os.path.abspath(__file__)) + '/eksponat_goda.html', 'w').write(page)
print('ok', len(page))
