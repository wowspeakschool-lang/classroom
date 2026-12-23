"""Собирает splat/challenge.html — прототип игр челленджа по возрастам (14.12.2026).

Общая часть (стили сцены, звуки, конструкторы) берётся из splat/index.html, чтобы не расходиться с сайтом;
своё — из splat/tools/challenge_src.js и CSS ниже.   python3 splat/tools/build_challenge.py
"""
import json, os

ROOT = os.path.join(os.path.dirname(__file__), '..')
# общая часть — из tools/site_base.html (прежний сайт): index.html теперь собирается этим же скриптом (--site)
idx = open(os.path.join(ROOT, 'tools', 'site_base.html'), encoding='utf-8').read().split('\n')

def find(prefix, start=0):
    for i in range(start, len(idx)):
        if idx[i].startswith(prefix):
            return i
    raise SystemExit('не найдено: ' + prefix)

css_end = find('/* ---------- страницы для родителей')
sfx_a, sfx_b = find('/* звуковые эффекты'), find('try { if (navigator.audioSession')
con_a, con_b = find('/* ---------- конструкторы'), find('function toast(')

head = '\n'.join(idx[:css_end]).replace('<title>7 дней с пингвинёнком — SPLAT Kids × WowSpeak</title>',
                                       '<title>Челлендж: игры по возрастам — прототип</title>')
files = sorted(f[:-5] for f in os.listdir(os.path.join(ROOT, 'media', 'games')) if f.endswith('.webp'))

CSS = r"""
/* ---------- прототип челленджа ---------- */
.agesw{display:flex;background:rgba(255,255,255,.9);border-radius:999px;padding:calc(var(--u)*.3);gap:calc(var(--u)*.3)}
.agesw button{border:none;background:none;border-radius:999px;padding:calc(var(--u)*.5) calc(var(--u)*1.2);font-family:var(--disp);font-weight:600;font-size:max(calc(var(--u)*1.35),11px);color:var(--ink);cursor:pointer}
.agesw button.on{background:var(--blue-d);color:#fff}
.pill small{font-size:.75em;opacity:.7}
.daybar{position:absolute;left:1%;right:1%;bottom:1.5%;z-index:26;display:grid;grid-template-columns:repeat(7,1fr);gap:calc(var(--u)*.6)}
.daybar button{border:none;background:rgba(255,255,255,.94);border-radius:calc(var(--u)*1.2);padding:calc(var(--u)*.5);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.2);font-family:var(--disp);color:var(--ink);box-shadow:0 calc(var(--u)*.3) 0 rgba(0,0,0,.12)}
.daybar b{font-size:calc(var(--u)*2);width:calc(var(--u)*3.2);height:calc(var(--u)*3.2);border-radius:50%;background:var(--blue-d);color:#fff;display:flex;align-items:center;justify-content:center}
.daybar .done b{background:linear-gradient(180deg,#ffe27a,#f2a81d)}
.daybar span{font-weight:600;font-size:max(calc(var(--u)*1.05),9px);line-height:1.1;text-align:center}
.tag{position:absolute;transform:translate(-50%,-50%);z-index:35;background:#fff;border-radius:999px;padding:calc(var(--u)*.3) calc(var(--u)*1);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*1.8);box-shadow:0 4px 12px rgba(0,0,0,.2);animation:pop .3s both;pointer-events:none}
.tag.big{font-size:calc(var(--u)*3)}
.card .cap{position:absolute;left:50%;bottom:calc(var(--u)*-2.2);transform:translateX(-50%);background:#fff;border-radius:999px;padding:calc(var(--u)*.2) calc(var(--u)*1);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*2.4);white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.card.wordonly{min-width:calc(var(--u)*20);height:calc(var(--u)*9)}
.card.wordonly .cap{position:static;transform:none;box-shadow:none;font-size:calc(var(--u)*5)}
.card.shadowc img{filter:brightness(0) opacity(.3)}
.card.sel{outline:calc(var(--u)*.5) solid var(--sun)}
.card.ok{outline:calc(var(--u)*.5) solid var(--mint);opacity:.75}
.ask{position:absolute;left:50%;top:calc(var(--u)*8.2);transform:translate(-50%,-50%);z-index:24;display:flex;align-items:center;gap:calc(var(--u)*1);background:#fff;border-radius:999px;padding:calc(var(--u)*.4) calc(var(--u)*1.6) calc(var(--u)*.4) calc(var(--u)*.5);box-shadow:0 calc(var(--u)*.4) calc(var(--u)*1.2) rgba(45,58,92,.2);font-family:var(--disp)}
.ask b{font-size:calc(var(--u)*3);color:var(--blue-d)}
.ask span{font-weight:600;font-size:calc(var(--u)*1.6)}
.sayb{border:none;background:var(--blue);color:#fff;border-radius:50%;width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);font-size:calc(var(--u)*2);cursor:pointer;flex:0 0 auto}
.ynword{font-family:var(--disp);font-size:calc(var(--u)*4);background:#fff;border-radius:calc(var(--u)*1.4);padding:calc(var(--u)*.4) calc(var(--u)*2)}
.ynb{border:none;border-radius:calc(var(--u)*1.6);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*3.4);padding:calc(var(--u)*.8) calc(var(--u)*3);cursor:pointer;color:#fff}
.ynb.y{background:linear-gradient(180deg,#5fe0cb,var(--mint-d));box-shadow:0 calc(var(--u)*.5) 0 #167a6b}
.ynb.n{background:linear-gradient(180deg,#ff9b9b,#e3262f);box-shadow:0 calc(var(--u)*.5) 0 #a3161d}
.hole{position:absolute;transform:translate(-50%,-100%);overflow:hidden;cursor:pointer;z-index:10}
.hole img{position:absolute;left:12%;width:76%;height:80%;object-fit:contain;object-position:bottom;top:100%;transition:top .25s ease-out;pointer-events:none}
.hole.up img{top:20%}
/* вещь выныривает из воды: передний край воды закрывает её низ (14.12.2026) */
.hole::after{content:'';position:absolute;left:0;right:0;bottom:0;height:24%;border-radius:50%;background:radial-gradient(ellipse at 50% 45%,rgba(35,125,205,.95) 0%,rgba(70,160,225,.75) 45%,rgba(120,195,240,0) 72%);pointer-events:none;opacity:0;transition:opacity .2s}
.hole.up::after{opacity:1}
.timer{position:absolute;right:calc(var(--u)*1.4);top:calc(var(--u)*5.2);z-index:31;background:#24345e;color:#fff;border-radius:999px;padding:calc(var(--u)*.3) calc(var(--u)*1.2);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*1.8)}
.pane{position:absolute;overflow:hidden;border-radius:calc(var(--u)*1.2);border:calc(var(--u)*.35) solid #fff;box-shadow:0 6px 20px rgba(0,0,0,.2);aspect-ratio:auto}
.pane>img:first-child{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pit{position:absolute;transform:translate(-50%,-50%);width:auto;pointer-events:none}
.zone{position:absolute;transform:translate(-50%,-50%);border-radius:50%;cursor:pointer;z-index:5}
.pane.flat{border:none;box-shadow:none;border-radius:0;background:none;z-index:4}
.zone.pulse{box-shadow:0 0 0 calc(var(--u)*.4) #ffd54a,0 0 calc(var(--u)*3) calc(var(--u)*1) #ffd54a;animation:hotglow 2s ease-out}
.zone.ring{border:calc(var(--u)*.35) solid #e3262f;box-shadow:0 0 0 calc(var(--u)*.2) #fff;animation:pop .4s both}
.pz{position:absolute;left:40%;top:52%;transform:translate(-50%,-50%);width:calc(var(--u)*34);height:calc(var(--u)*34);display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--u)*.4);background:#fff;padding:calc(var(--u)*.4);border-radius:calc(var(--u)*1.4);box-shadow:0 8px 24px rgba(0,0,0,.2)}
.pz .tile{background-size:300% 300%;border-radius:calc(var(--u)*.5);cursor:pointer;transition:outline .1s}
.pz .tile.sel{outline:calc(var(--u)*.45) solid var(--sun);z-index:1}
.pz.solved{gap:0;transition:gap .5s}
.list{position:absolute;left:50%;bottom:1%;transform:translateX(-50%);z-index:25;display:flex;gap:calc(var(--u)*.6);background:rgba(255,255,255,.6);backdrop-filter:blur(3px);border-radius:calc(var(--u)*1.4);padding:calc(var(--u)*.4) calc(var(--u)*.8)}
.list .li{font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*2.2);padding:calc(var(--u)*.2) calc(var(--u)*1);border-radius:calc(var(--u)*1);background:#eef7ff;display:flex;align-items:center}
.list .li img{height:calc(var(--u)*5);width:calc(var(--u)*5);object-fit:contain}
.list .li.got{background:#d7f7ef;text-decoration:line-through;opacity:.6}
.foot{position:absolute;transform:translate(-50%,-50%) rotate(90deg);font-size:calc(var(--u)*3);z-index:14;animation:pop .4s both;opacity:.85}
.hot{position:absolute;z-index:15;border-radius:calc(var(--u)*1.2);cursor:pointer}
.hot.on{animation:hotglow 1.6s ease-out}
@keyframes hotglow{0%{box-shadow:0 0 0 calc(var(--u)*.35) #ffd54a,0 0 calc(var(--u)*3) #ffd54a}100%{box-shadow:0 0 0 0 rgba(255,213,74,0),0 0 0 rgba(255,213,74,0)}}
.sledflash{position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .3s;pointer-events:none;z-index:30}.sledflash.on{opacity:.95}
.strip{position:absolute;top:0;height:100%;width:168.75%;max-width:none;pointer-events:none}
.sledsky{position:absolute;inset:0;background-size:auto 100%;background-repeat:repeat-x;pointer-events:none}
.sledground{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.lamp{position:absolute;transform:translate(-50%,-50%);border:none;background:#fff;border-radius:50%;width:calc(var(--u)*6);height:calc(var(--u)*6);cursor:pointer;z-index:30;box-shadow:0 calc(var(--u)*.35) 0 rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center}
.lamp img{height:80%}
.bgx{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .3s;pointer-events:none}.bgx.on{opacity:1}
.jumpar{position:absolute;transform:translate(-50%,-50%);z-index:13;font-size:calc(var(--u)*2.6);color:#2f80ed;transition:opacity .2s;pointer-events:none;animation:jb .5s ease-in-out infinite alternate}
@keyframes jb{to{margin-top:calc(var(--u)*-.8)}}
.tfw{position:absolute;left:50%;top:68%;transform:translate(-50%,-50%);z-index:25;display:flex;gap:calc(var(--u)*1.2);align-items:center;background:#fff;border-radius:999px;padding:calc(var(--u)*.4) calc(var(--u)*2.4) calc(var(--u)*.4) calc(var(--u)*.6);box-shadow:0 calc(var(--u)*.4) calc(var(--u)*1.2) rgba(45,58,92,.2)}
.tfw b{font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*4);color:var(--ink)}
.tf{position:absolute;left:50%;top:85%;transform:translate(-50%,-50%);z-index:25;display:flex;gap:calc(var(--u)*3)}
.cnote{position:absolute;left:50%;top:22%;transform:translate(-50%,-50%);z-index:25;display:flex;gap:calc(var(--u)*.6);background:#fff8e6;border:calc(var(--u)*.3) dashed #e0b56a;border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*.8) calc(var(--u)*1.2);box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.4) rgba(45,58,92,.25)}
.cc{display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.3)}
.cc b{width:calc(var(--u)*4.4);height:calc(var(--u)*4.6);border-radius:calc(var(--u)*.8);background:#fff;border:calc(var(--u)*.25) solid #cfe0f5;display:flex;align-items:center;justify-content:center;font-family:var(--disp);font-size:calc(var(--u)*3);color:var(--ink)}
.cc span{font-size:calc(var(--u)*3.2);line-height:1}
.cc.cur b{border-color:var(--sun);box-shadow:0 0 0 calc(var(--u)*.3) #ffe58a}.cc.ok b{background:#d7f7ef;border-color:#5fe0cb}
.ckey{position:absolute;left:50%;top:86%;transform:translate(-50%,-50%);z-index:25;display:grid;gap:calc(var(--u)*.5);background:rgba(255,255,255,.75);border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*.8)}
.ck{border:none;border-radius:calc(var(--u)*1);background:#fff;box-shadow:0 calc(var(--u)*.3) 0 rgba(0,0,0,.15);display:flex;flex-direction:column;align-items:center;padding:calc(var(--u)*.3) calc(var(--u)*.8);cursor:pointer;min-width:calc(var(--u)*5.4)}
.ck span{font-size:calc(var(--u)*2.8);line-height:1.1}.ck b{font-family:var(--disp);font-size:calc(var(--u)*2.4);color:var(--blue-d)}
.ck.pulse{animation:hotglow 2s ease-out}
.trk{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:76%;background:#fffdf6;border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*2) calc(var(--u)*2.4) calc(var(--u)*2.4);box-shadow:0 calc(var(--u)*1.4) calc(var(--u)*4) rgba(10,30,80,.4);text-align:center;border:calc(var(--u)*.45) solid #cfe5ff;animation:trkin .45s cubic-bezier(.3,1.4,.5,1)}
@keyframes trkin{from{transform:translate(-50%,40%) scale(.8);opacity:0}}
.trk h2{margin:0 0 calc(var(--u)*1.8);color:#24365e;font-size:calc(var(--u)*2.6)}
.trow{display:flex;justify-content:space-between}
.tday{width:13%;font-weight:900;color:#24365e;font-size:calc(var(--u)*1.4)}
.tc{position:relative;width:calc(var(--u)*8);height:calc(var(--u)*8);margin:0 auto calc(var(--u)*.7);border-radius:50%;border:calc(var(--u)*.3) dashed #b9cde8;background:#f3f7fd}
.tday.now .tc{border-color:#ffb300;background:#fff7d9;animation:hotglow 1.4s ease-out infinite}
.tprint{position:absolute;left:-6%;top:-6%;width:112%;height:112%;object-fit:contain;pointer-events:none}
.ttool{position:absolute;left:50%;top:0;height:calc(var(--u)*13);z-index:5;transform-origin:50% 100%;pointer-events:none}
.tc.thud{animation:thud .3s ease-out}@keyframes thud{40%{transform:scale(.9)}}
.trk.full{box-shadow:0 0 calc(var(--u)*4) #ffd54a,0 calc(var(--u)*1.4) calc(var(--u)*4) rgba(10,30,80,.4);border-color:#ffd54a}
.trk .row{display:flex;justify-content:center;gap:calc(var(--u)*1.6);margin-top:calc(var(--u)*1.8)}.trk .pb{position:static;transform:none}
.agerow{justify-content:center;gap:calc(var(--u)*1.6)}.agerow .pb{font-size:calc(var(--u)*3);min-width:calc(var(--u)*11)}
.agextra p{margin:calc(var(--u)*1.6) 0 calc(var(--u)*.8)}.agextra .agesw{display:inline-flex}.agextra .agesw button{font-size:calc(var(--u)*1.8)}
.sub{opacity:0;transition:opacity .2s;pointer-events:none}   /* подписи под кнопками главной — только при наведении (Анна, 15.12.2026) */
.btn.big:hover+.sub{opacity:1}
.lockc{filter:grayscale(.5) opacity(.85)}
.trkbtn{position:absolute;right:calc(var(--u)*1.6);top:calc(var(--u)*1.2);z-index:12}
.wardrobe{position:absolute;left:50%;bottom:2.5%;translate:-50% 0;display:flex;gap:calc(var(--u)*.9);z-index:12;background:rgba(255,255,255,.88);padding:calc(var(--u)*.8) calc(var(--u)*1.2);border-radius:calc(var(--u)*1.6);box-shadow:0 4px 14px rgba(0,0,0,.15)}
.wcell{width:calc(var(--u)*6.2);height:calc(var(--u)*6.2);border-radius:calc(var(--u)*1.1);background:#e9eef7;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:calc(var(--u)*3);line-height:1;opacity:.75}
.wcell small{font-size:calc(var(--u)*1.05);font-family:'Nunito',sans-serif;font-weight:800;color:#5c6a8a;margin-top:calc(var(--u)*.3)}
.wcell.got{background:#fff3bf;opacity:1;box-shadow:inset 0 0 0 calc(var(--u)*.25) #ffd43b}
.vidtip{background:#fff6d8;border-radius:14px;padding:.6em .9em;font-size:.9em;margin:.4em 0 .6em}
.storyp{max-height:96%;overflow:auto}.storyp a.btn{text-decoration:none}.storyimg{display:block;height:min(52vh,calc(var(--u)*30));margin:.3em auto .6em;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,.18)}
.sidebtns{position:absolute;right:2%;bottom:4%;z-index:12;display:flex;flex-direction:column;gap:calc(var(--u)*.8);align-items:stretch}
.tb.sun{background:#ffd43b}
.wdhot{cursor:pointer}
.storysteps{text-align:left;margin:.2em auto .5em;max-width:92%;font-size:.92em;line-height:1.35}
.codein{font:inherit;font-size:calc(var(--u)*1.6);padding:.35em .7em;border-radius:999px;border:3px solid #cfe3ff;width:calc(var(--u)*18);text-align:center;text-transform:uppercase}
.devnote{background:#eef4ff;border:2px dashed #9cc0ff;border-radius:14px;padding:.45em .8em;font-size:.85em;margin:.5em 0 .2em}

.devget{position:absolute;right:calc(var(--u)*1.6);top:calc(var(--u)*6.4);z-index:12}
.devnote .btn{position:static;transform:none;margin-left:calc(var(--u)*.6);height:calc(var(--u)*3.4)}
.storybtn{position:absolute;right:calc(var(--u)*1.6);top:calc(var(--u)*1.2);z-index:12}
.boxes{display:flex;gap:calc(var(--u)*2.4);justify-content:center;margin:calc(var(--u)*1.6) 0}
.gbox{width:calc(var(--u)*11);height:calc(var(--u)*11);border:0;border-radius:calc(var(--u)*2);font-size:calc(var(--u)*6);cursor:pointer;box-shadow:0 6px 0 rgba(0,0,0,.18);transition:opacity .3s,transform .3s}
.gbox:hover{transform:translateY(-4px)}.gbox.dimmed{opacity:.3;pointer-events:none}.gbox.open{background:#fff!important;box-shadow:0 0 0 calc(var(--u)*.4) #ffd43b,0 0 calc(var(--u)*3) #ffd43b}
.dress{position:relative;height:calc(var(--u)*30);aspect-ratio:652/868;margin:0 auto}
.dress img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.dress img.nw{opacity:0;transition:opacity .6s}.dress img.nw.on{opacity:1}
.kbar{position:absolute;left:3%;top:13%;z-index:25;display:flex;gap:calc(var(--u)*.5);background:rgba(255,255,255,.75);border-radius:999px;padding:calc(var(--u)*.3) calc(var(--u)*1)}
.kbar span{font-size:calc(var(--u)*3);filter:grayscale(1) opacity(.35);transition:filter .4s}.kbar span.on{filter:none}
.adoor{position:absolute;z-index:3;border-radius:50% 50% 0 0/30% 30% 0 0;display:flex;align-items:center;justify-content:center;transition:background .5s,box-shadow .4s}
.adoor b{font-size:calc(var(--u)*2.6);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4)}
.adoor.can{cursor:pointer;animation:hotglow 1.6s ease-out infinite}
.adoor.open{background:radial-gradient(ellipse at 50% 80%,#2a3f86,#0d1b4d 75%);box-shadow:inset 0 0 calc(var(--u)*1.5) rgba(0,0,0,.5);animation:none}
.adoor.open b{color:#cfe6ff}
.adoor.steps i{font-style:normal;display:block;rotate:-90deg;animation:stepp 1s ease-in-out infinite alternate}
@keyframes stepp{from{opacity:.5;scale:.9}to{opacity:1;scale:1.1}}
.adoor.steps{cursor:pointer;background:radial-gradient(ellipse at 50% 70%,#fff6d6,#ffe08a 70%);box-shadow:0 0 calc(var(--u)*2.4) #ffd54a}

.lampw{position:absolute;left:62%;top:31%;transform:translate(-50%,-50%);z-index:40;background:#fff8d6;border:calc(var(--u)*.3) solid var(--sun);border-radius:calc(var(--u)*1.4);padding:calc(var(--u)*.6) calc(var(--u)*2.4);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*4.4);color:var(--ink);animation:pop .3s both;pointer-events:none}
.spellcard{position:absolute;top:54%;width:calc(var(--u)*68);height:78%;transform:translate(-50%,-50%);background:rgba(255,255,255,.55);backdrop-filter:blur(6px);border-radius:calc(var(--u)*3);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*2) rgba(40,90,140,.15);z-index:19}
.slotrow{position:absolute;top:58%;transform:translate(-50%,-50%);display:flex;gap:calc(var(--u)*.6);z-index:21}
.ltrow{position:absolute;top:79%;transform:translate(-50%,-50%);display:flex;flex-wrap:wrap;justify-content:center;gap:calc(var(--u)*1);width:calc(var(--u)*66);z-index:21}
.ltrow .lt{position:static;transform:none}
.lt.used{opacity:.18;pointer-events:none}
.slot.given{background:#e6f3fd}.slot.on{border-color:var(--blue)}
.slot{width:calc(var(--u)*5);height:calc(var(--u)*6);background:#fff;border:calc(var(--u)*.3) solid #9cc7ea;border-radius:calc(var(--u)*.9);display:flex;align-items:center;justify-content:center;font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*3.4);color:var(--ink)}
.slot.sp{background:none;border:none;width:calc(var(--u)*2)}
.lt{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*5.6);height:calc(var(--u)*5.6);border:none;border-radius:calc(var(--u)*1.2);background:linear-gradient(160deg,#f4fbff,#bfe3fb);box-shadow:inset 0 0 0 calc(var(--u)*.25) #fff,0 calc(var(--u)*.45) 0 #7fb6dc;font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*3.4);color:var(--blue-d);cursor:pointer;transition:opacity .3s;z-index:20}
.choose{position:absolute;transform:translate(-50%,0);z-index:40;background:#fff;border-radius:calc(var(--u)*1.4);padding:calc(var(--u)*.8) calc(var(--u)*1.2);box-shadow:0 8px 24px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:calc(var(--u)*.5);align-items:stretch;font-family:var(--disp);font-weight:600;font-size:calc(var(--u)*1.6);animation:pop .3s both}
.choose button{border:none;background:#eef7ff;border-radius:999px;padding:calc(var(--u)*.4) calc(var(--u)*1.4);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*2);color:var(--ink);cursor:pointer}
.desc{position:absolute;left:50%;top:calc(var(--u)*8.4);transform:translate(-50%,-50%);z-index:30;background:#fff;border-radius:999px;padding:calc(var(--u)*.4) calc(var(--u)*1.8) calc(var(--u)*.4) calc(var(--u)*.6);font-family:var(--disp);font-weight:600;font-size:calc(var(--u)*2.4);display:flex;gap:calc(var(--u)*1);align-items:center;white-space:nowrap;box-shadow:0 calc(var(--u)*.4) calc(var(--u)*1.2) rgba(45,58,92,.2)}
.desc b{color:var(--blue-d)}
.tf{position:absolute;left:50%;top:88%;transform:translate(-50%,-50%);display:flex;gap:calc(var(--u)*3);z-index:30}
.shadow.click{pointer-events:auto}
.dev{position:absolute;left:calc(var(--u)*1.4);bottom:calc(var(--u)*1.2);z-index:30;display:flex;gap:calc(var(--u)*.6);opacity:.85}
.devrow{flex-wrap:wrap;justify-content:center;gap:calc(var(--u)*.6)!important;font-size:calc(var(--u)*1.1);color:#7a86a3}
/* «Пропустить» (только у коллег) — слева под «←», чтобы правый нижний угол был у «Дальше» (Анна, 17.12.2026) */
.skip{position:absolute;left:calc(var(--u)*1.6);top:calc(var(--u)*6.2);z-index:40;opacity:.85}
.devrow .tb{font-size:max(calc(var(--u)*1.05),10px);background:#f3f6fb}
.gamepic span{max-width:calc(var(--u)*34);line-height:1.2}
/* ===== Фирменный стиль WowSpeak (Анна, 17.12.2026: «да» по превью v2) — как лендинги wowspeak-online.ru:
   Fira Sans Condensed (заголовки ЗАГЛАВНЫМИ, индиго), Jost (текст и кнопки), Caveat (рукописное);
   кнопки-таблетки одной высоты: главная индиго, вторая розовая, белая. Правила — wowspeak-platform/LANDING_DESIGN.md */
:root{--ind:#2A0CB8;--ind-d:#1C0785;--pink:#F772C8;--yel:#FBE12F;--lil:#ECE5FD;--line:#E6E3EC;--ink:#3B3B44;
  --disp:'Jost','Segoe UI',sans-serif;--text:'Jost','Segoe UI',sans-serif;--head:'Fira Sans Condensed','Arial Narrow',sans-serif;--hand:'Caveat',cursive;
}
/* высота кнопок считается от --u, а --u задан на #stage — поэтому --bh тоже здесь (на :root он был пустым,
   и кнопки получали высоту «по тексту», отсюда разный размер — 17.12.2026) */
#stage{--bh:calc(var(--u)*4.4)}
body{font-family:var(--text);color:var(--ink)}
.btn,.tb{font-family:var(--disp);font-weight:600;text-transform:uppercase;letter-spacing:.04em;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;gap:.45em;white-space:nowrap}
.btn{height:var(--bh);padding:0 calc(var(--u)*3);font-size:calc(var(--u)*1.55);color:#fff;background:var(--ind);box-shadow:0 calc(var(--u)*.9) calc(var(--u)*2.2) rgba(42,12,184,.32)}
.btn.big{height:calc(var(--u)*6);font-size:calc(var(--u)*2.1);padding:0 calc(var(--u)*4.6);min-width:0}
.btn.big.nb{font-size:calc(var(--u)*2.1);padding:0 calc(var(--u)*4.6)}
.btn.blue{background:#fff;color:var(--ind);box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.4) rgba(42,12,184,.16)}
.btn.sun,.btn.lessonbtn{background:var(--pink);color:#fff;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*1.8) rgba(247,114,200,.38)}
.btn:active{transform:translate(-50%,-50%) scale(.97);box-shadow:none}
.panel .pb:active,.trk .pb:active{transform:scale(.97)}
/* «дышит» вокруг своей середины: раньше scale складывался с translate(-50%,-50%) и кнопка «ехала» из угла */
@keyframes breathc{0%,100%{transform:translate(-50%,-50%) scale(1)}50%{transform:translate(-50%,-50%) scale(1.06)}}
.btn.ready{animation:breathc 1.4s ease-in-out infinite}
.panel .btn.ready,.trk .btn.ready{animation:breath 1.4s ease-in-out infinite}
.floe.today .n{animation:breathc 1.4s ease-in-out infinite}
.tb{height:calc(var(--u)*3.7);padding:0 calc(var(--u)*1.8);font-size:calc(var(--u)*1.15);color:var(--ind);background:#fff;box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.3) rgba(42,12,184,.14)}
.tb.sun{background:var(--pink);color:#fff;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.5) rgba(247,114,200,.38)}
.tb.spl{background:#d3202e;color:#fff;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.5) rgba(211,32,46,.32)}.tb.spl img{height:calc(var(--u)*2.6);margin-right:calc(var(--u)*.3);rotate:8deg}
.tb:active{transform:scale(.97);box-shadow:none}
.close.tb,.tb.close{width:calc(var(--u)*3.7);padding:0;font-size:0}
.tb.close::before{content:'←';font-size:calc(var(--u)*1.7)}
/* счётчики — не кнопки: пунктирная рамка, без тени */
.pill{height:calc(var(--u)*3.7);font-family:var(--disp);font-weight:600;color:var(--ind);background:rgba(255,255,255,.78);border:2px dashed rgba(42,12,184,.25);box-shadow:none;padding:0 calc(var(--u)*1.5);font-size:calc(var(--u)*1.2)}
.prog{height:calc(var(--u)*3.7);top:calc(var(--u)*1.2);align-items:center;background:rgba(255,255,255,.78);border:2px dashed rgba(42,12,184,.25);padding:0 calc(var(--u)*1.1)}
/* верхняя строка: всё на одной линии */
.top{padding:calc(var(--u)*1.2) calc(var(--u)*1.6);align-items:center}
.close{top:calc(var(--u)*1.2);left:calc(var(--u)*1.6)}
.hint{top:calc(var(--u)*1.2);transform:translateX(-50%);height:calc(var(--u)*3.7);display:flex;align-items:center;font-family:var(--disp);font-weight:600;color:var(--ind);background:#fff;box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.3) rgba(42,12,184,.14);padding:0 calc(var(--u)*2)}
.say{background:#fff;color:var(--ind);box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.3) rgba(42,12,184,.18)}
.say:active{transform:translate(-50%,-50%) scale(.95);box-shadow:none}
/* окна — «стикеры» со скотчем */
.dim{background:rgba(28,7,133,.35)}
.panel,.trk{border-radius:calc(var(--u)*2.2);box-shadow:0 calc(var(--u)*1.5) calc(var(--u)*3.4) rgba(42,12,184,.22);border:none}
.panel::before,.trk::before{content:'';position:absolute;top:calc(var(--u)*-1.1);left:50%;width:calc(var(--u)*10);height:calc(var(--u)*2.3);margin-left:calc(var(--u)*-5);background:rgba(214,192,150,.85);transform:rotate(-3deg);clip-path:polygon(3% 0,97% 6%,100% 50%,96% 100%,2% 94%,0 50%)}
.panel h2,.trk h2{font-family:var(--head);font-weight:800;text-transform:uppercase;color:var(--ind);letter-spacing:-.01em;line-height:1.02}
.panel h2{padding:0 calc(var(--u)*3)}
.panel p{font-weight:500;color:var(--ink)}
.panel .x{width:calc(var(--u)*3.4);height:calc(var(--u)*3.4);border-radius:50%;background:#fff;color:var(--ind);box-shadow:0 calc(var(--u)*.4) calc(var(--u)*1.1) rgba(42,12,184,.16);font-size:calc(var(--u)*1.5);display:flex;align-items:center;justify-content:center}
.check{background:var(--lil);font-weight:600}
.check .box{border-color:var(--ind)}
.check.on{background:#e3faf4}
/* главная: заголовок-стикер */
/* заголовок не должен залезать на пингвинёнка (Анна, 17.12.2026): низ стикера — выше ~29% высоты сцены */
.headline{font-family:var(--disp);font-weight:500;color:var(--ink);background:#fff;border-radius:calc(var(--u)*2);box-shadow:0 calc(var(--u)*1.5) calc(var(--u)*3.4) rgba(42,12,184,.18);transform:translateX(-50%) rotate(-.8deg);top:calc(var(--u)*7.2);max-width:70%;font-size:calc(var(--u)*1.22);padding:calc(var(--u)*1.1) calc(var(--u)*2.4) calc(var(--u)*.9)}
.headline::before{content:'';position:absolute;top:calc(var(--u)*-1.1);left:50%;width:calc(var(--u)*10);height:calc(var(--u)*2.3);margin-left:calc(var(--u)*-5);background:rgba(214,192,150,.85);transform:rotate(-3deg);clip-path:polygon(3% 0,97% 6%,100% 50%,96% 100%,2% 94%,0 50%)}
.headline .hbig{font-family:var(--head);font-weight:800;text-transform:uppercase;color:var(--ind);font-size:1.85em;line-height:1.04;letter-spacing:-.01em;margin-bottom:.3em}
.plq{position:relative;display:inline-block;background:var(--pink);color:#fff;padding:0 .22em;border-radius:.18em;transform:rotate(-2deg)}
.plq::before,.plq::after{content:'';position:absolute;width:.2em;height:.2em;border-radius:50%;background:var(--pink);top:-.28em}
.plq::before{left:-.17em}.plq::after{right:-.17em}
.oval{position:relative;display:inline-block}
.oval svg{position:absolute;left:-.35em;top:-.22em;width:calc(100% + .7em);height:calc(100% + .44em);pointer-events:none;overflow:visible}
.agetag{position:absolute;left:calc(var(--u)*-2);top:calc(var(--u)*-1.4);background:var(--pink);color:#fff;font:600 calc(var(--u)*1.2) var(--disp);text-transform:uppercase;letter-spacing:.04em;padding:calc(var(--u)*.55) calc(var(--u)*1.3);border-radius:999px;transform:rotate(-8deg);box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.2) rgba(247,114,200,.4)}
.hand{font-family:var(--hand);font-weight:700;color:var(--pink)}
.freenote{position:absolute;z-index:26;font-size:calc(var(--u)*2.6);transform:rotate(-6deg);white-space:nowrap}
.sub{font-family:var(--disp);font-weight:500;color:var(--ink)}
.toast{font-family:var(--disp);font-weight:600;background:var(--ind)}
/* карта */
.floe .n{font-family:var(--head);font-weight:800;background:var(--ind);border-color:#fff}
.floe.done .n{background:#fff;color:var(--ind)}
.mapttl{font-family:var(--head);font-weight:800;text-transform:uppercase;color:#fff;font-size:calc(var(--u)*2.5);letter-spacing:-.01em;text-shadow:0 calc(var(--u)*.25) 0 var(--ind),0 calc(var(--u)*.5) calc(var(--u)*1.5) rgba(28,7,133,.45);white-space:nowrap}
.mapttl .plq{text-shadow:none}
.lockmsg{font-family:var(--disp);font-weight:600;color:var(--ind)}
.agesw{border:2px dashed rgba(42,12,184,.25);background:rgba(255,255,255,.85)}
.agesw button{font-family:var(--disp);font-weight:600;color:var(--ind);white-space:nowrap}
.agesw button.on{background:var(--ind);color:#fff}
.wardrobe{border-radius:calc(var(--u)*2)}
.codein{border:1.5px solid var(--line);height:var(--bh);font-family:var(--disp)}
.storysteps li::marker{color:var(--ind);font-family:var(--head);font-weight:800}
.vidtip{background:var(--lil)}
.hashtag{background:var(--yel);color:var(--ind);font-weight:600;padding:0 .45em;border-radius:999px;white-space:nowrap}
.waitnote{font-size:calc(var(--u)*2.3);text-align:center;margin:.3em 0 .1em}
.cabtip{position:absolute;left:73%;top:58%;z-index:21;font-size:calc(var(--u)*2.4);transform:rotate(-5deg);white-space:nowrap;text-shadow:0 0 calc(var(--u)*.6) #fff,0 0 calc(var(--u)*.6) #fff}
.card.lit{outline:calc(var(--u)*.5) solid var(--yel);box-shadow:0 0 0 calc(var(--u)*1) rgba(251,225,47,.45),0 calc(var(--u)*.8) calc(var(--u)*2) rgba(42,12,184,.2);scale:1.08;transition:scale .2s}
.onb{position:absolute;inset:0;z-index:90}
.onbring{position:absolute;transform:translate(-50%,-50%);border-radius:calc(var(--u)*2.4);box-shadow:0 0 0 200vmax rgba(28,7,133,.55);outline:calc(var(--u)*.4) dashed var(--yel);outline-offset:calc(var(--u)*.4);transition:all .35s ease;pointer-events:none}
.onbtip{position:absolute;width:calc(var(--u)*36);background:#fff;border-radius:calc(var(--u)*2);padding:calc(var(--u)*1.6) calc(var(--u)*2);box-shadow:0 calc(var(--u)*1.2) calc(var(--u)*3) rgba(28,7,133,.35);text-align:center}
.onbtip small{font-family:var(--hand);font-weight:700;color:var(--pink);font-size:calc(var(--u)*2)}
.onbtip p{font-family:var(--disp);font-weight:500;font-size:calc(var(--u)*1.7);line-height:1.35;margin:calc(var(--u)*.4) 0 calc(var(--u)*1);color:var(--ink)}
.onbtip .row{display:flex;gap:calc(var(--u)*1.4);justify-content:center;align-items:center}
.onbtip .btn{position:static;transform:none;animation:none}
.onbtip .btn:active{transform:scale(.97)}
.onbskip{background:none;border:0;font-family:var(--disp);font-weight:600;color:#8a86a0;text-decoration:underline;font-size:calc(var(--u)*1.3);cursor:pointer}
.castlebtn{z-index:7}
.devsw{position:absolute;left:calc(var(--u)*1.6);top:calc(var(--u)*6.4);z-index:12;display:flex;gap:calc(var(--u)*1)}
/* страницы урока, тетрадки, конкурса в стиле лендингов WowSpeak (Анна, 17.12.2026: «блёкло, много текста») */
body.paged{background:#F7F7F5}
.pg.bp{font-family:'Jost',sans-serif;color:#3B3B44;max-width:960px;padding:16px 20px 56px}
.bp .pg-back{font:600 14px Jost;text-transform:uppercase;letter-spacing:.04em;color:#2A0CB8;background:#fff;border:0;border-radius:999px;padding:10px 18px;box-shadow:0 6px 16px rgba(42,12,184,.14);cursor:pointer}
.bp-logos{display:flex;align-items:center;gap:10px}.bp-logos img{height:34px}.bp-logos span{font:800 18px 'Fira Sans Condensed';color:#2A0CB8}
.bp-hero{position:relative;background:#fff;border-radius:28px;padding:40px 36px 34px;margin-top:22px;box-shadow:0 18px 40px rgba(42,12,184,.12);overflow:visible}
.bp-hero.small{padding:32px 36px 28px;text-align:center}
.bp-hero::before{content:'';position:absolute;top:-12px;left:50%;width:120px;height:26px;margin-left:-60px;background:rgba(214,192,150,.85);transform:rotate(-3deg);clip-path:polygon(3% 0,97% 6%,100% 50%,96% 100%,2% 94%,0 50%)}
.bp h1{font:800 clamp(34px,6vw,58px)/1 'Fira Sans Condensed',sans-serif;text-transform:uppercase;color:#2A0CB8;margin:10px 0 12px;max-width:640px;letter-spacing:-.01em}
.bp-hero.small h1{margin-left:auto;margin-right:auto}
.bp .plq{font-size:inherit}
.bp-tag{display:inline-block;background:#F772C8;color:#fff;font:600 14px Jost;text-transform:uppercase;letter-spacing:.04em;padding:7px 16px;border-radius:999px;transform:rotate(-3deg)}
.bp-lead{font-size:20px;font-weight:500;max-width:520px;margin:0 0 22px}
.bp-hero.small .bp-lead{margin-left:auto;margin-right:auto}
.bp-pen{position:absolute;right:28px;bottom:0;height:88%;max-height:300px}
.bp-cta{display:inline-flex;align-items:center;gap:.4em;height:58px;padding:0 34px;border:0;border-radius:999px;background:#2A0CB8;color:#fff!important;font:600 17px Jost;text-transform:uppercase;letter-spacing:.04em;text-decoration:none;box-shadow:0 12px 28px rgba(42,12,184,.28);cursor:pointer}
.bp-cta.sm{height:46px;padding:0 22px;font-size:14px}
.bp-small{font-size:14px;color:#6c6a7c;margin:10px 0 0}
.bp-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:26px}
.bp-card{border-radius:22px;padding:22px;position:relative}
.bp-card.c1{background:#ECE5FD;transform:rotate(-1deg)}.bp-card.c2{background:#CFE8FA;transform:rotate(.8deg)}.bp-card.c3{background:#F9C7E8;transform:rotate(-.6deg)}
.bp-card b{font-size:34px}.bp-card i{font:800 normal 34px 'Fira Sans Condensed';color:#2A0CB8}
.bp-card h3{font:800 22px/1.05 'Fira Sans Condensed';text-transform:uppercase;color:#2A0CB8;margin:8px 0 6px}
.bp-card p{margin:0 0 8px;font-size:16px;font-weight:500}
.bp-card a{color:#2A0CB8;font-weight:600}
.bp .hashtag{font-size:16px}
.bp-hand{font:700 28px Caveat,cursive;color:#F772C8;text-align:center;margin-top:28px;transform:rotate(-2deg)}
.bp-tabs{display:flex;gap:8px;justify-content:center;margin:0 0 18px;flex-wrap:wrap}
.bp-tabs button{font:600 14px Jost;text-transform:uppercase;color:#2A0CB8;background:#fff;border:2px dashed rgba(42,12,184,.25);border-radius:999px;padding:8px 16px;cursor:pointer}
.bp-tabs button.on{background:#2A0CB8;color:#fff;border-style:solid}
.bp-thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:16px;margin-top:26px}
.bp-thumbs.three{grid-template-columns:repeat(3,1fr)}
.bp-thumbs figure{margin:0;background:#fff;border-radius:14px;padding:8px;box-shadow:0 8px 20px rgba(42,12,184,.1)}
.bp-thumbs figure:nth-child(odd){transform:rotate(-1deg)}.bp-thumbs figure:nth-child(even){transform:rotate(1deg)}
.bp-thumbs img{width:100%;display:block;border-radius:8px}
.bp-thumbs figcaption{font-size:13px;font-weight:500;text-align:center;margin-top:6px;line-height:1.2}
@media (max-width:700px){.bp-cards,.bp-thumbs.three{grid-template-columns:1fr}.bp-pen{position:static;height:180px;display:block;margin:10px auto 0}.bp-hero{padding:30px 20px 24px}}
.gip{text-align:center;max-width:calc(var(--u)*50)}
.gipic{width:calc(var(--u)*12);height:calc(var(--u)*9);margin:0 auto calc(var(--u)*.6);border-radius:46% 54% 50% 50%/55% 45% 55% 45%;background:var(--lil);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5.2)}
.gitext{font-size:calc(var(--u)*1.75);line-height:1.35;margin:calc(var(--u)*.4) 0}
.spcards{display:flex;justify-content:center;gap:calc(var(--u)*1.1);margin:calc(var(--u)*1.2) 0 calc(var(--u)*.8)}
.spnote{font-family:var(--disp);font-weight:500;font-size:calc(var(--u)*1.15);color:#7a76a0;margin:0 0 calc(var(--u)*1.4)}
.spcards button{width:calc(var(--u)*10.6);border:calc(var(--u)*.24) solid #e6e0ff;border-radius:calc(var(--u)*1.7);background:#fff;padding:calc(var(--u)*.7) calc(var(--u)*.4) calc(var(--u)*.6);cursor:pointer;font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*1.4);color:var(--ind);transition:transform .2s,box-shadow .2s,border-color .2s,background .2s;position:relative}
.spcards button i{display:block;font-style:normal;font-size:calc(var(--u)*3.1);line-height:1.15}
.spcards button small{display:block;font-weight:500;font-size:calc(var(--u)*1);color:#7a76a0}
.spcards button.on{border-color:var(--ind);background:#f5f2ff;transform:translateY(calc(var(--u)*-.3));box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(42,12,184,.18)}
.spcards button.on:after{content:'✓';position:absolute;right:calc(var(--u)*-.6);top:calc(var(--u)*-.6);width:calc(var(--u)*2.2);height:calc(var(--u)*2.2);border-radius:50%;background:#FBE12F;color:var(--ind);font-size:calc(var(--u)*1.3);line-height:calc(var(--u)*2.2)}
.spchip{position:absolute;right:calc(var(--u)*1.6);top:calc(var(--u)*6);z-index:40;display:flex;align-items:center;gap:calc(var(--u)*.6);border:none;background:#fff;border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*1.3) calc(var(--u)*.6) calc(var(--u)*.8);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*1.35);color:var(--ind);box-shadow:0 calc(var(--u)*.45) calc(var(--u)*1.2) rgba(42,12,184,.2);cursor:pointer}
.spchip i{font-style:normal;font-size:calc(var(--u)*1.9)}
.sppop{position:absolute;right:calc(var(--u)*1.6);top:calc(var(--u)*10.4);z-index:41;background:#fff;border-radius:calc(var(--u)*1.6);padding:calc(var(--u)*.8);width:calc(var(--u)*19.5);box-shadow:0 calc(var(--u)*1.1) calc(var(--u)*2.6) rgba(42,12,184,.28);display:none}
.sppop.on{display:block;animation:sppop .2s both}
@keyframes sppop{from{opacity:0;transform:translateY(calc(var(--u)*-.5))}}
.sppop button{display:flex;align-items:center;gap:calc(var(--u)*.8);width:100%;border:none;background:none;border-radius:calc(var(--u)*1.1);padding:calc(var(--u)*.8) calc(var(--u)*.9);font-family:var(--disp);font-weight:600;font-size:calc(var(--u)*1.4);color:var(--ink);cursor:pointer;text-align:left}
.sppop button i{font-style:normal;font-size:calc(var(--u)*1.9)}
.sppop button.on{background:#f1edff;color:var(--ind)}
.sppop small{display:block;font-family:var(--disp);font-weight:500;font-size:calc(var(--u)*1);color:#7a76a0;padding:calc(var(--u)*.5) calc(var(--u)*.9) calc(var(--u)*.2);border-top:1px solid #eee;margin-top:calc(var(--u)*.5)}
.timer{top:calc(var(--u)*10.4)}
.dim.labdim{overflow:auto;align-items:flex-start;padding:calc(var(--u)*1.5) 0}
.panel.lab{max-width:calc(var(--u)*76);text-align:center;margin:auto;padding:calc(var(--u)*1.6) calc(var(--u)*2.4)}
.panel.lab h2{margin:0 0 calc(var(--u)*.4)}
.labtip{font-size:calc(var(--u)*1.2);margin:0 0 calc(var(--u)*.8);line-height:1.35}
.labage{display:inline-flex;margin-bottom:calc(var(--u)*.8)}.labage button.on{background:var(--ind);color:#fff}
.labt{border-collapse:collapse;margin:0 auto calc(var(--u)*.8);font-family:var(--disp)}
.labt th{font-size:calc(var(--u)*1.5);color:var(--ind);padding:0 calc(var(--u)*.5)}.labt th small{display:block;font-size:calc(var(--u)*.9);color:#7a76a0;font-weight:500}
.labt td{padding:calc(var(--u)*.15) calc(var(--u)*.4);text-align:center}
.labt td.gn{text-align:left;font-weight:700;font-size:calc(var(--u)*1.3);white-space:nowrap;padding-right:calc(var(--u)*1)}
.labplay{width:calc(var(--u)*2.8);height:calc(var(--u)*2.8);border-radius:50%;border:none;background:var(--ind);color:#fff;font-size:calc(var(--u)*1.4);cursor:pointer;display:block;margin:0 auto calc(var(--u)*.3)}
.labtag{border:2px dashed #cfc6ff;background:#fff;border-radius:999px;font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*.95);padding:calc(var(--u)*.2) calc(var(--u)*.6);min-width:calc(var(--u)*6.4);cursor:pointer;color:#9b96c0;font-family:var(--disp)}
.labtag.t1{background:#9BF0C4;border:2px solid #9BF0C4;color:#1b5e3c}.labtag.t2{background:#FBE12F;border:2px solid #FBE12F;color:#5a4a00}.labtag.t3{background:#FF9FD6;border:2px solid #FF9FD6;color:#7a1050}
.labout{width:100%;font-family:var(--disp);font-size:calc(var(--u)*1.1);border:2px solid #e6e0ff;border-radius:calc(var(--u)*1);padding:calc(var(--u)*.6);margin-bottom:calc(var(--u)*.6);resize:none}
.labbadge{position:absolute;left:50%;bottom:calc(var(--u)*1.2);transform:translateX(-50%);z-index:40;background:rgba(42,12,184,.85);color:#fff;border-radius:999px;padding:calc(var(--u)*.4) calc(var(--u)*1.4);font-family:var(--disp);font-weight:700;font-size:calc(var(--u)*1.3);pointer-events:none}
.labback{position:absolute;left:calc(var(--u)*1.6);top:calc(var(--u)*1.2);z-index:40}
.gitip{font-family:var(--hand);font-weight:700;color:var(--pink);font-size:calc(var(--u)*2.2);margin:0}
.gisay{position:absolute;left:calc(var(--u)*1.6);top:calc(var(--u)*1.6);width:calc(var(--u)*4.2);height:calc(var(--u)*4.2);border-radius:50%;background:#fff;color:var(--ind);box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.3) rgba(42,12,184,.18);font-size:calc(var(--u)*1.9);border:0;cursor:pointer}
.cdown{position:absolute;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;pointer-events:none;overflow:hidden;transition:background .26s ease,opacity .5s ease}
.cdown b{position:relative;font-family:var(--head);font-weight:900;font-size:calc(var(--u)*13);text-transform:uppercase}
.cdown.cda{background:rgba(28,7,133,.25)}
.cdown.cda b{color:#fff;text-shadow:0 calc(var(--u)*.5) 0 var(--ind),0 calc(var(--u)*1) calc(var(--u)*3) rgba(28,7,133,.5)}
.cdown.cda.veil{background:#e8eeff}
.cdown.cda{background:rgba(235,244,255,.3)}
.cdown.cda b.go{color:var(--ind);text-shadow:none;background:#fff;border-radius:999px;height:calc(var(--u)*20);display:flex;align-items:center;justify-content:center;padding:0 calc(var(--u)*5);font-size:calc(var(--u)*10);box-shadow:0 0 0 calc(var(--u)*1) rgba(255,255,255,.5),0 calc(var(--u)*1.5) calc(var(--u)*4) rgba(28,7,133,.25)}
.cdown.cdb{background:rgba(235,244,255,.35);backdrop-filter:blur(calc(var(--u)*.6));-webkit-backdrop-filter:blur(calc(var(--u)*.6))}
.cdown.cdb b{color:var(--ind);background:#fff;border-radius:999px;min-width:calc(var(--u)*20);height:calc(var(--u)*20);display:flex;align-items:center;justify-content:center;padding:0 calc(var(--u)*4);font-size:calc(var(--u)*10);box-shadow:0 0 0 calc(var(--u)*1) rgba(255,255,255,.5),0 calc(var(--u)*1.5) calc(var(--u)*4) rgba(28,7,133,.25)}
.cdown.cdb.veil{background:#fff}
.cdflake{position:absolute;top:-6%;color:#fff;font-style:normal;font-size:calc(var(--u)*2.4);opacity:.9;animation:cdfall 3s linear infinite}
@keyframes cdfall{to{transform:translate(calc(var(--u)*4),calc(var(--u)*62)) rotate(200deg)}}
.cdown.cdc{background:rgba(247,114,200,.28)}
.cdown.cdc b{color:var(--ind);background:var(--yel, #FBE12F);border-radius:999px;min-width:calc(var(--u)*18);height:calc(var(--u)*18);display:flex;align-items:center;justify-content:center;padding:0 calc(var(--u)*4);font-size:calc(var(--u)*9);rotate:-4deg;box-shadow:0 calc(var(--u)*.8) 0 #d6b800,0 calc(var(--u)*2) calc(var(--u)*4) rgba(28,7,133,.3)}
.cdown.cdc.veil{background:#ffe6f4}
.cdown.out{opacity:0}
.card{border-radius:calc(var(--u)*1.8);box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) rgba(42,12,184,.16)}
/* подпись — внутри карточки под картинкой, а не «пузырём» поверх края (Анна, 17.12.2026: «криво») */
.card:has(> .cap):not(.wordonly){flex-direction:column;gap:calc(var(--u)*.4);padding:calc(var(--u)*1) calc(var(--u)*1) calc(var(--u)*.8)}
.card:not(.wordonly) > .cap{position:static;transform:none;box-shadow:none;background:none;padding:0;font-family:var(--disp);font-weight:600;font-size:calc(var(--u)*2.1);line-height:1.1;color:var(--ind);white-space:nowrap}
/* «Кто играет?», «Добавить ребёнка», «Напоминания» (Анна, 23.12.2026) */
.kidb{max-width:calc(var(--u)*18);overflow:hidden;text-overflow:ellipsis}
.kp{max-height:94%;overflow:auto;box-sizing:border-box}
.kp h2{font-size:max(calc(var(--u)*2.8),21px)}.panel.kp p.np{font-size:max(calc(var(--u)*1.7),14px);line-height:1.4;text-align:center;max-width:23em;margin:0}
.nv{display:flex;flex-direction:column;gap:9px;width:max(calc(var(--u)*34),290px)}
.nv .btn{display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;text-decoration:none;min-height:42px;font-size:max(calc(var(--u)*1.6),15px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nv .btn.w{background:#ECE5FD;color:#2A0CB8;box-shadow:none}.nv .btn.p{background:#F772C8;box-shadow:none}
.kf{width:100%;box-sizing:border-box;height:44px;border:2px solid #D9CFF7;border-radius:14px;padding:0 14px;font:500 16px Jost;color:#1c0f6e;background:#fff}.kf[hidden]{display:none}
.panel p.ker{color:#C4186E;font-size:14px;margin:0;text-align:center}.panel p.ker:empty{display:none}
"""

BODY = """</style>
</head>
<body>
<img id="bgfill" alt="">
<div id="stage">
  <img class="bg" id="bg" alt="">
  <div id="scr"></div>
</div>
<div id="rotate"><div class="ph">📱</div><div>Поверните телефон —<br>играть удобнее, когда экран лежит горизонтально</div><button onclick="document.body.classList.add('anyway')">Продолжить так</button></div>
<script>
"""

src = open(os.path.join(os.path.dirname(__file__), 'challenge_src.js'), encoding='utf-8').read()
src = src.replace('GAME_FILES', json.dumps(files))
import sys
SITE = '--site' in sys.argv
if not SITE:
    out = head + '\n' + CSS + BODY + '\n'.join(idx[sfx_a:sfx_b + 1]) + '\n' + '\n'.join(idx[con_a:con_b]) + '\n' + src + '</script>\n</body>\n</html>\n'
    open(os.path.join(ROOT, 'challenge.html'), 'w', encoding='utf-8').write(out)
else:
    # сайт целиком (15.12.2026): стили и страницы прежнего сайта + игры челленджа по возрастам вместо «7 льдинок»
    st_end = find('</style>')
    sh_a, sh_b = find('async function share'), find('const starsHtml')
    pg_a, pg_b = find('/* ---------- страницы для родителей: открываются'), find('/* картинки — заранее')
    body_a, body_b = find('<body>'), find('<script>', find('<body>'))
    pages = '\n'.join(idx[pg_a:pg_b]).replace("pageEl.innerHTML = ''; home(); }", "pageEl.innerHTML = ''; const pb = PAGE_BACK; PAGE_BACK = null; (pb || siteHome)(); }").replace('loadWords();', 'load(W5);')
    site_js = open(os.path.join(os.path.dirname(__file__), 'site_src.js'), encoding='utf-8').read()
    assert src.rstrip().endswith('home();')
    src = src.rstrip()[:-len('home();')] + 'siteStart();\n'
    out = ('\n'.join(idx[:st_end]) + '\n' + CSS + '</style>\n</head>\n' + '\n'.join(idx[body_a:body_b + 1]) + '\n'
           + '\n'.join(idx[sfx_a:sfx_b + 1]) + '\n' + '\n'.join(idx[con_a:con_b]) + '\n' + '\n'.join(idx[sh_a:sh_b]) + '\n'
           + site_js + '\n' + pages + '\n' + src + '</script>\n</body>\n</html>\n')
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(out)   # выложено по «выкладывай» Анны 15.12.2026
print('ok', len(out))

# --bundle ПУТЬ: один файл со всеми картинками и звуками внутри — посмотреть без сайта
import sys, re, base64
if '--bundle' in sys.argv:
    dest = sys.argv[sys.argv.index('--bundle') + 1]
    names = set(re.findall(r"['\"]([a-z0-9_]+)['\"]", out))
    img, aud = {}, {}
    for d in ('games', 'lesson', 'site'):
        for f in os.listdir(os.path.join(ROOT, 'media', d)):
            n = f[:-5]
            if f.endswith('.webp') and n in names and n not in img:
                img[n] = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(ROOT, 'media', d, f), 'rb').read()).decode()
    for f in os.listdir(os.path.join(ROOT, 'media', 'games', 'garderob')):   # гардероб: garderob_<файл>
        if f.endswith('.webp'):
            img['garderob_' + f[:-5]] = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(ROOT, 'media', 'games', 'garderob', f), 'rb').read()).decode()
    for f in os.listdir(os.path.join(ROOT, 'media', 'games', 'vanna')):   # ванная по дням: имя в коде vanna_<файл>
        if f.endswith('.webp'):
            img['vanna_' + f[:-5]] = 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(ROOT, 'media', 'games', 'vanna', f), 'rb').read()).decode()
    for f in os.listdir(os.path.join(ROOT, 'audio')):
        n = f[:-4]
        if f.endswith('.mp3') and (n in names or n in ('penguin', 'tooth') or n.startswith('s_')):
            aud[n] = 'data:audio/mpeg;base64,' + base64.b64encode(open(os.path.join(ROOT, 'audio', f), 'rb').read()).decode()
    b = out.replace('/*IMG*/null/*IMG_END*/', json.dumps(img)).replace('/*AUD*/null/*AUD_END*/', json.dumps(aud))
    open(dest, 'w', encoding='utf-8').write(b)
    print('bundle', dest, len(b) // 1024, 'КБ,', len(img), 'картинок,', len(aud), 'звуков')
