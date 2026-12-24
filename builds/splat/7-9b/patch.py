"""7–9 beginners «Breaking News» = урок advanced (../7-9a) + упрощения отсюда (Анна, 23.12.2026: тот же сюжет, проще слова и задания; вместо fact / myth — Yes / No).
Правка механики в 7-9a приходит сюда сама; замены проверяются: не нашлась строка — сборка падает."""
import re
YN = "const YN=x=>({fact:'YES',myth:'NO'}[x]||String(x).toUpperCase());\n"
def rep(s, rs):
    for a, b, *n in rs:
        c = s.count(a); assert c == (n[0] if n else 1), (c, a[:120]); s = s.replace(a, b)
    return s
def cut(s, a, b, new):  # от a до b (b остаётся)
    assert s.count(a) == 1, (s.count(a), a); i = s.index(a); j = s.index(b, i); return s[:i] + new + s[j:]
def yn(s):
    s = re.sub(r"\b(G\.my\.k|n\.ok|kk|st|k|v)\.toUpperCase\(\)", r"YN(\1)", s)
    return s.replace('>FACT<', '>YES<').replace('>MYTH<', '>NO<')

def core(s):
    s = cut(s, "const VOX=[", ";", "const VOX=" + repr(__import__('importlib').import_module('zvuk_b').KEYS))
    s = cut(s, "const NEWS=[", "const PH=", """const NEWS=[
 {p:'n_twice',t:'Brush your teeth two times a day.',ok:'fact',au:'Doctor Smile',f:'den_brush',why:'Yes! Two times a day!'},
 {p:'n_juice',t:'Juice is good for your teeth.',ok:'myth',au:'Juicy Juice',f:'juice',why:'No! There is sugar in juice!'},
 {p:'n_floor',t:'The sandwich on the floor is clean.',ok:'myth',au:'Rocky Star',f:'blog_cool',why:'No! It’s dirty!'},
 {p:'hands_soap',t:'Wash your hands with soap.',ok:'fact',au:'Happy Hands',f:'soap',why:'Yes! Soap is great!'}];
""")
    s = rep(s, [("live:[9.3,42]", "live:[9.3,42]"), ("edit:[58,84],", ""), ("lower('CHECK','Is it a fact or a myth?');", "lower('CHECK','Yes or no?');say('n'+i);"),
        ("lower('CHECK','Are you sure? Think again!')", "lower('CHECK','Look again!')"), ("{p:'n_twice'", YN and "{p:'n_twice'"),
        ("w:'the bottle of water'", "w:'the coach'"), ("w:'the blogger'", "w:'Rocky Star'")])
    return YN + yn(s)

def tail(s):
    s = rep(s, [("()=>G.team,v=>{G.team=v;G.name=''}]];", "()=>G.team,v=>{G.team=v;G.name=''}],['Как с чтением?',[['Читает',0],['Не читает',1]],()=>G.nr,setRead]];")])
    s = cut(s, "const LAB={", "\n", "const LAB={hello:1,newsroom:2,words:3,feed:4,map:5,dentist:6,lab:7,canteen:8,gym:9,blogger:10,mynews:11,live:12,paper:13,bonus:14,bye:15};")
    return rep(s, [("' / 16'", "' / 15'"), ("||k==='edit')return go(T.map)", "||k==='mynews')return go(T.map)"), ("||'edit'])", "||'mynews'])")])

# машина заголовков: восемь готовых смешных новостей, у каждой картинка (Анна, 23.12.2026)
BHEAD = """const CH=[['A robot','eats','a toothbrush','cr_robot'],['A cat','drinks','juice','cr_cat'],['A dinosaur','eats','soap','cr_dino'],['A monkey','washes','a banana','cr_monkey'],['A dog','eats','a pizza','cr_dog'],['A frog','drinks','milk','cr_frog'],['A robot','washes','a cat','cr_bath'],['An elephant','brushes','its teeth','cr_elephant']];
async function bHead(c){head('CRAZY HEADLINES');let dk=[];const N=G.nr,w=el('div','abs hreels');at(w,50,28.5);const rs=N?[]:[0,1,2].map(()=>el('div','reel','<div>?</div>',w));if(N)w.remove();
 for(;;){if(!dk.length)dk=shuffle(CH);const q=dk.pop(),ph=q.slice(0,3).join(' ')+'!';L.querySelectorAll('.hcard').forEach(e=>e.remove());const cd=at(el('div','abs hcard'+(N?' big':''),'<b>?</b>'),50,N?46:64);lower('NEWS MACHINE','Say: Go!');const b=btn('Go!',50,N?82:78,'y');b.style.zIndex=12;await c.step(d=>{b.onclick=()=>d();cd.classList.add('click');cd.onclick=()=>d()});cd.onclick=null;b.remove();fx.whoosh();
  if(N){for(let i=0;i<13;i++){cd.innerHTML=`<img src="${U(CH[(i*3+1)%8][3])}">`;fx.tick();await c.wait(70+i*14);if(!c.live)return}cd.innerHTML=`<img src="${U(q[3])}">`;cd.classList.add('land');fx.stamp();quake();lower('LOOK!','What can you see?');await c.step();sayts([ph]);const s=el('button','say bigsay hs',SPK,cd);s.onclick=()=>sayts([ph]);confetti(30);await c.step();continue}
  rs.forEach((r,i)=>{const a=[...Array(12)].map(()=>CH[Math.random()*8|0][i]);a.push(q[i]);r.innerHTML=`<span style="display:block">${a.map(x=>`<div>${x}</div>`).join('')}</span>`;r.firstChild.animate([{transform:'translateY(0)'},{transform:`translateY(-${100*12/13}%)`}],{duration:900+i*450,easing:'cubic-bezier(.2,.7,.2,1)',fill:'forwards'}).onfinish=()=>{if(c.live){fx.stamp();quake()}}});await c.wait(1950);rs.forEach((r,i)=>r.innerHTML=`<div>${q[i]}</div>`);
  lower('READ IT!','What’s the news?');await c.step();cd.innerHTML=`<img src="${U(q[3])}">`;cd.classList.add('land');fx.pop();confetti(30);lower('LOOK!',ph);await c.step()}}
"""
def nr(s):  # режим «Не читает» (../nr.js) — только beginners (Анна, 23.12.2026: advanced читают)
    s = rep(s, [("fx.whoosh();L.innerHTML='';b.style.transformOrigin", "fx.whoosh();L.innerHTML='';if(G.nr)sayt('Let’s go to '+(PL[to]?PL[to][0]:'the TV station')+'!');b.style.transformOrigin"),
        ("const seg=async(t,extra,pre='')=>{const ws=[];", "const seg=async(t,extra,pre='')=>{if(G.nr)return nrLive(c,pr,bk,t,extra,pre);const ws=[];"),
        ("rs.forEach((r,i)=>r.innerHTML=`<div>${pk[i]}</div>`);", "rs.forEach((r,i)=>r.innerHTML=`<div>${pk[i]}</div>`);if(G.nr)sayts(pk);")])
    i = s.index('async function bHead'); j = s.index('async function bBlitz')
    s = s[:i] + BHEAD + s[j:]
    return s

TX = "font-family:var(--disp);font-weight:700"
def scenes(s):
    s = nr(s)
    # редакция
    s = rep(s, [("Help! Our live show starts<br>in 30 minutes!", "Help!<br>We need news!"), ("lower('LIVE SHOW','TV news in 30 minutes! Are the reporters ready?');", "lower('LIVE SHOW','30 minutes!');"),
        ("We have got <span style=\"color:#d7263d\">six news stories</span>. But some of them are myths!", "Look! <span style=\"color:#d7263d\">Four news stories!</span><br>Yes or no?"),
        ("const pos=[[43.02,30.25],[50.4,30.25],[58.15,30.25],[43.02,39.9],[50.4,39.9],[58.15,39.9]]", "const pos=[[43.02,30.25],[58.15,30.25],[43.02,39.9],[58.15,39.9]]"),
        ("at(e,...q);return e};", "at(e,...q);return e};[[YS,30.25],[NS,39.9]].forEach(([h,y],i)=>setTimeout(()=>c.live&&scr([50.4,y],h),1250+i*150));"),
        ("G.team?'Don’t worry!<br>We can check them!':'Don’t worry!<br>I can check them!'", "G.team?'We can help!':'I can help!'"), ("Thank you!<br>You are the best!", "Thank you!<br>You are great!"),
        ("Are you ready for the news?", "Let’s go!")])
    # слова
    s = cut(s, "const WD=[", "/* 3. Лента", """const WD=[['@germs','germs','They are very small.','germs'],['soap','soap','Wash your hands with soap!','soap'],['water','water','Drink water!','water'],['juice','juice','Yum! Orange juice!','juice'],['brush_new','a toothbrush','Brush your teeth!','toothbrush'],['sandwich','a sandwich','I’m hungry!','sandwich'],['@clean','clean','The hands are clean.','clean'],['@dirty','dirty','The hands are dirty.','dirty']];
const wim=(n,h=19)=>`<img src="${U(n)}" style="height:calc(var(--u)*${h});max-width:86%;object-fit:contain;border-radius:calc(var(--u)*1.2)">`;
const wpic=(q,h=19)=>q==='@germs'?`<div style="display:flex;align-items:center;gap:calc(var(--u)*.6)">${['germ_green','germ_purple','germ_orange'].map(g=>wim(g,h*(h<15?.42:.6))).join('')}</div>`:q==='@clean'||q==='@dirty'?wim('hands_'+q.slice(1),h):wim(q,h);
const wcard=(q,w=38,h=33)=>{const cd=el('div','abs pop',q);cd.style.cssText+=`background:#fff;border-radius:calc(var(--u)*2.4);width:calc(var(--u)*${w});height:calc(var(--u)*${h});display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*1.2);box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2.6) rgba(0,0,0,.45);z-index:10`;return cd};
put('words',async c=>{bg('bg_studio');hudAir(1);head('REPORTER’S WORDS');const he=hero('think',G.team?19:25,61.5,61,'pop');
 for(const w of WD){const cd=at(wcard(wpic(w[0])),60,50);fx.pop();
  if(G.nr){L.querySelectorAll('.lower').forEach(e=>e.remove());const s=el('button','say bigsay',SPK,cd);s.onclick=e=>{e.stopPropagation();say('w_'+w[3])};setTimeout(()=>c.live&&cd.isConnected&&say('w_'+w[3]),450);await c.step(d=>{cd.classList.add('click');cd.onclick=()=>d();$('#bNext').classList.add('ready')});cd.remove();continue}
  lower('NEW WORD','What is it?');await c.step(d=>{cd.classList.add('click');cd.onclick=()=>d()});
  cd.insertAdjacentHTML('beforeend',`<b class="pop" style="font-family:var(--disp);font-size:calc(var(--u)*4);line-height:1">${w[1]} <button class="say">${SPK}</button></b>`);$('.say',cd).onclick=e=>{e.stopPropagation();say('w_'+w[3])};cd.animate([{transform:'translate(-50%,-50%) perspective(900px) rotateY(0)'},{transform:'translate(-50%,-50%) perspective(900px) rotateY(360deg)'}],{duration:650,easing:'cubic-bezier(.3,.8,.3,1)'});fx.swish();lower(w[1].toUpperCase(),w[2]);await c.step(d=>{cd.onclick=()=>d()});cd.remove()}
 /* услышал — нашёл */
 gone(he);L.querySelectorAll('.desk').forEach(e=>e.remove());const qs=shuffle([0,1,2,3,4,5,6,7]);head('LISTEN AND FIND!');
 for(const [n,i] of qs.slice(0,3).entries()){const oth=shuffle(qs.filter(j=>j!==i)).slice(0,3),four=shuffle([i,...oth]),es=four.map((j,x)=>at(wcard(wpic(WD[j][0],12),20,20),17+x*22,48));const b=btn(SPK+' Listen',50,78,'y',()=>say('w_'+WD[i][3]));lower('LISTEN','Touch the picture!');setTimeout(()=>c.live&&say('w_'+WD[i][3]),500);
  await c.step(d=>{const hit=x=>{if(four[x]!==i){fx.no();wob(es[x]);say('w_'+WD[i][3]);return}fx.ok();golden(es[x]);lower('YES!','It’s '+WD[i][1]+'!');if(WD[i][1]==='germs')lower('YES!','Germs!');if(i>5||i===1||i===2||i===3)lower('YES!',WD[i][1][0].toUpperCase()+WD[i][1].slice(1)+'!');b.remove();es.forEach((e,y)=>y!==x&&move(e,{opacity:.25},300));d()};es.forEach((e,x)=>{e.classList.add('click');e.onclick=()=>hit(x)});return()=>hit(four.indexOf(i))});await c.step();es.forEach(e=>e.remove())}
 /* чисто — грязно */
 head('CLEAN OR DIRTY?');for(const [p,k] of [[()=>me('dirty'),0],[()=>'soap',1],[()=>'n_floor',0],[()=>me('clean'),1]]){const cd=at(wcard(wim(p(),25),34,32),40,48),v=el('div','abs vs pop','<button class="btn g">clean</button><button class="btn r">dirty</button>');at(v,76,48);v.style.flexDirection='column';lower('SAY','Is it clean? Is it dirty?');
  await c.step(d=>{const hit=q=>{if(q!==k){fx.no();wob(cd);return}fx.ok();golden(cd);v.remove();lower(k?'YES!':'OH!',k?'It’s clean!':'It’s dirty!');d()};v.children[0].onclick=()=>hit(1);v.children[1].onclick=()=>hit(0);return()=>hit(k)});await c.step();cd.remove()}});
""")
    # лента: только Yes / No
    s = rep(s, [("Guess now!<br>We will check later!", "Yes or no?"), ("lower('YOUR IDEA','Read the news. Fact or myth? What do you think?')", "lower('NEWS','Listen! Say: yes or no!')"), ("<em>6</em> new stories", "<em>4</em> new stories"),
        ("for(let i=0;i<6;i++){const n=NEWS[i],p=el('div','post'", "for(let i=0;i<4;i++){const n=NEWS[i],p=el('div','post'"), ("<p>${n.t}</p><div class=\"li\">", "<p>${n.t} <button class=\"say\">${SPK}</button></p><div class=\"li\">"),
        (",scr);swipe(p);", ",scr);swipe(p);$('.say',p).onclick=()=>say('n'+i);setTimeout(()=>c.live&&p.isConnected&&say('n'+i),650);"),
        ("<h3>Fact or myth? Are you sure?</h3><div class=\"coins\">${[1,2,3].map(j=>`<img data-j=\"${j}\" src=\"${U('coin')}\">`).join('')}</div>", "<h3>Yes or no?</h3>"),
        ("lower('YOUR IDEA','I think it’s a fact / a myth!')", "lower('YOUR IDEA','Say: yes! / no!')"), ("burst(78,40,{n:10*k", "burst(78,40,{n:18"), ("lower('SAVED!','We will check it later!')", "lower('OK!','Let’s check!')"),
        ("<h3>Now let’s check them all!</h3>", "<h3>Let’s check!</h3>"), ("All the news is checked! Let’s go back to the TV station!", "Great! Let’s go to the TV station!"), ("fin(all?'edit':", "fin(all?'mynews':"), ("all?fin('edit')", "all?fin('mynews')"), ("'the TV station',T.edit)", "'the TV station',T.mynews)")])
    # стоматолог
    s = rep(s, [("Hello! I am Doctor Smile.<br>Ask me a question!", "Hello!<br>I am Doctor Smile!"), ("Ask the expert! Choose a question.", "Ask the dentist!"),
        ("[['Should we brush hard?','den1','No, you shouldn’t! Brush softly. Hard brushing is bad for your teeth.'],['Should we change our toothbrushes?','den2','Yes, you should! Change your toothbrush every three or four months.'],['Should we share a toothbrush?','den3','No, you shouldn’t! There are germs on your toothbrush.']];let leftQ=3;",
         "[['Hard?','den1','No! Brush softly!','n_hard'],['One toothbrush for two?','den3','No! It is your toothbrush!','share']];let leftQ=2;"),
        ("QS.map((q,i)=>{const e=el('button','btn w',q[0],box);return e})", "QS.map((q,i)=>{const e=el('button','btn w',`<img src=\"${U(q[3])}\" style=\"height:calc(var(--u)*7);vertical-align:middle;margin-right:calc(var(--u)*1)\">${q[0]}`,box);return e})"),
        ("lower('INTERVIEW','What does the expert say? You should / shouldn’t …')", "lower('SAY','Brush softly!')"), ("Now try it! Brush softly.", "Brush softly!"), ("Ouch! Too hard!", "Ouch!"), ("await verify(c,[0,1])", "await verify(c,[0])")])
    # лаборатория: два опыта
    s = rep(s, [("Welcome to my lab!<br>Let’s test dirty hands!", "Hello! Look!<br>Dirty hands!"), ("lower('LOOK!','What’s the matter? The hands are dirty!')", "lower('LOOK!','Are the hands clean? No! They’re dirty!')"), ("['MICROSCOPE','Look! How many germs can you see?']", "['GERMS','How many germs?']"),
        ("[['cold water','#7cc8ff',0],['warm water','#ff9d6b',0],['cold water + soap','#7cc8ff',1],['warm water + soap','#ff9d6b',1]]", "(G.nr?[['cold water','#7cc8ff',0],['warm water','#ff9d6b',0],['water + soap','#ffb3d9',1]]:[['water','#7cc8ff',0],['water + soap','#ffb3d9',1]])"), ("let n=4;\n while(n){const k=kid()", "let n=O.length;\n while(n){const k=kid()"),
        ("lower('TEST','Dirty hands! Choose the water!')", "lower('TEST','Wash your hands! Choose!')"), ("o[2]?'Wash, wash, wash with soap!':'Only water. No soap.'", "o[2]?'Wash, wash, wash!':'Wash your hands!'"), ("'Are the hands clean? Let’s look!'", "'Clean? Let’s look!'"),
        ("o[2]?'Only one germ! The hands are clean.':'The hands look clean, but there are a lot of germs!'", "o[2]?'One germ! The hands are clean!':'Oh no! Germs! The hands are dirty!'"),
        ("Cold water is OK. But you should use soap!", "Wash your hands<br>with soap!"), ("lower('RESULT','Cold or warm? It doesn’t matter! Use soap!')", "lower('SAY','Wash your hands with soap!')"), ("await verify(c,[2]);visit('lab')", "await verify(c,[3]);visit('lab')")])
    # столовая
    s = rep(s, [("Oh no! My sandwich!<br>Let’s watch the video.", "Oh no!<br>My sandwich!"), ("'When do the germs jump? Go back! Forward! Stop!'", "'Look at the germs! Say: stop!'"), ("btn('Here!',50,72,'r')", "btn('Stop!',50,72,'r')"), ("'Too early! Go forward!':'Too late! Go back!'", "'Go! Go! →':'← Go back!'"),
        ("lower('0.7 SECONDS','Less than one second!')", "lower('ONE SECOND!','The sandwich is dirty!')"), ("Stop! Do not eat it! Germs jump on food in less than one second!", "Stop!<br>It is dirty!"), ("await verify(c,[3]);visit('canteen')", "await verify(c,[2]);visit('canteen')")])
    # спортзал: good / bad
    s = rep(s, [("Hi! One of my bottles is lying. Which one?", "Listen!<br>One bottle is wrong!"), ("'I have got no sugar!'],['milk'", "'I am good for your teeth!'],['milk'"), ("'I have got no added sugar! Drink me all day!'", "'I have got no sugar!'"), ("'Touch a bottle and listen!'", "'Listen to the bottles!'"),
        ("lower('SAY','I think the … is lying!')", "lower('WHO IS WRONG?','Water? Milk? Juice?')"), ("No! It’s true!", "No! I’m good!"), ("Oops! Yes, I have got a lot of sugar. Sorry!", "Oops! I have got a lot of sugar. Sorry!"), ("lower('LOTS OF SUGAR!','You shouldn’t drink juice all day.')", "lower('OH NO!','Juice has got a lot of sugar!')"),
        ("lower('COACH','What does the coach say?')", "lower('BASKETBALL','Good or bad for your teeth?')"), ("Good job! You should drink water. Let’s play!", "Good job!<br>Let’s play!"),
        ("for(const [t,k] of [['drink water after sport','should'],['drink juice all day','shouldn’t'],['eat candy before bed','shouldn’t'],['wash your hands after sport','should']]){lower('BASKETBALL',`You … ${t}.`);", "for(const [t,k,pc] of [['Water','good','water'],['Sugar','bad','sugar'],['Milk','good','milk'],['Juice','bad','juice']]){lower('BASKETBALL',`${t}: good or bad for your teeth?`);const pi=at(wcard(wim(pc,13),18,19),73.5,54);pi.style.zIndex=7;"),
        ("<button class=\"btn g\">should</button><button class=\"btn r\">shouldn’t</button>');at(v,50,84)", "<button class=\"btn g\">good</button><button class=\"btn r\">bad</button>');at(v,50,84)"), ("lower('YES!',`You ${k} ${t}!`)", "lower('YES!',`${t} is ${k} for your teeth!`)"), ("lower('SCORE '+score,`You ${k} ${t}!`);v.remove();d()", "lower('SCORE '+score,`${t} is ${k} for your teeth!`);v.remove();d()"),
        ("lower('OOPS!',`Try again! You … ${t}.`)", "lower('OOPS!','Try again!')"), ("hit('should');v.children[1].onclick=()=>hit('shouldn’t');return()=>hit(k)});await c.step()}", "hit('good');v.children[1].onclick=()=>hit('bad');return()=>hit(k)});await c.step();pi.remove()}"), ("await verify(c,[4])", "await verify(c,[1])")])
    # блогер
    s = rep(s, [("Hi, guys! I am Rocky Star, the best blogger in the world!", "Hi!<br>I am Rocky Star!"), ('<text x="36.5" y="53.5">TRUE</text><text x="63.6" y="50">NOT</text><text x="63.6" y="54.6">TRUE</text>', '<text x="37" y="53">YES</text><text x="63.6" y="53" style="font-size:5.2px">NO</text>'), ("Look at the detector! Left — it’s true. Right — it isn’t true.", "Look! Green — yes. Red — no."),
        ("I love my blue hair!", "My hair is blue!"), ("Yes! His hair is blue!", "Yes! It’s blue!"), ("It isn’t! Look! His toothbrush is old.", "No! It’s old!"), ("I can eat food from the floor. It is clean for five seconds!", "This sandwich is clean!"), ("It isn’t! Germs jump on food in less than one second!", "No! It’s dirty!"),
        ("lower('LISTEN','What does Rocky say?')", "lower('LISTEN','Yes or no?')"), ("Look! Is it true? Yes, it is! / No, it isn’t!", "Look! Yes or no?"), ("<button class=\"btn g\">It’s true!</button><button class=\"btn r\">It isn’t true!</button>", "<button class=\"btn g\">Yes!</button><button class=\"btn r\">No!</button>"), ("Look at the detector and the picture!", "Look at the picture!"), ("lower(k?'TRUE':'NOT TRUE',q[3])", "lower(k?'YES':'NO',q[3])"),
        ("OK, OK! I am sorry!<br>What should I do?", "Oh no!<br>I am sorry!"), ("lower('HELP ROCKY','You should … / You shouldn’t …')", "lower('HELP ROCKY','Say it to Rocky!')"), ("Thank you! I will make a new video!", "Thank you!"), ("await verify(c,[5]);", "")])
    s = cut(s, "['I brush my teeth for five seconds.", "['My toothbrush is new!'", ""); s = cut(s, "['I have got a lot of fans!'", "['This sandwich is clean!'", "")
    s = cut(s, "const ad=['brush for two minutes'", " await c.step();bx.remove();b.remove();p.src=U('blog_new')", """const ad=['Brush your teeth!','Wash your hands!','Drink water!'],kk=['n_twice','hands_soap','water'];
 for(let i=0;i<3;i++){const e=el('button','btn w',`<img src="${U(kk[i])}" style="height:calc(var(--u)*6);vertical-align:middle;margin-right:calc(var(--u)*1)">${ad[i]}`,bx);await c.step(d=>{e.onclick=()=>d();e.classList.add('pop')});e.onclick=null;e.style.outline='calc(var(--u)*.35) solid #34c86b';fx.ok()}
""")
    # монтажной нет
    s = cut(s, "/* 10. Монтажная */", "/* 12. Моя новость", "")
    # моя новость: The … is …
    # своё мнение: 4 картинки → нравится или нет → хорошо или плохо (Анна, 23.12.2026: описывать словами beginners сложно)
    s = cut(s, "const MYP=[", "put('mynews'", """const MYP=[['soap','soap'],['juice','juice'],['germ_green','germs'],['sandwich','the sandwich']];
const MB={soap:'bg_blogger',juice:'bg_canteen',germ_green:'bg_lab',sandwich:'bg_canteen'};
const HRT=k=>`<svg class="yn hb" viewBox="0 0 44 40"><path d="M22 37C8 27 3 20 3 12.500 3 6.500 7.500 3 12 3c4.500 0 8 2.500 10 6.500C24 5.500 27.500 3 32 3c4.500 0 9 3.500 9 9.500C41 20 36 27 22 37Z" fill="${k?'#f0384f':'#b9c3d8'}"/>${k?'':'<path d="M22 9l-5 8 8 5-5 8" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/>'}</svg>`;
const TN=[['The germ is purple.','fact','germ_purple'],['The toothbrush is new.','myth','brush_old'],['The sandwich is clean.','myth','n_floor']];
""")
    s = cut(s, "put('mynews'", "head('TEACHER’S NEWS')", """put('mynews',async c=>{bg('bg_newsroom');$('#hAir').classList.remove('off');$('#hAir b').textContent='LIVE SHOW IN 2:00';head('MY NEWS');lower('MY NEWS','Choose a picture!');
 const bx=el('div','abs myg my4','');at(bx,50,50);const es=MYP.map(([p,t],i)=>{const e=el('div','myc pop',`<img src="${U(p)}"><b>${t}</b>`,bx);e.style.animationDelay=i*.07+'s';return e});
 const i=await c.step(d=>{es.forEach((e,i)=>e.onclick=()=>d(i));return()=>d(Math.random()*MYP.length|0)});fx.pop();bx.remove();const [pic,t]=MYP[i],Tt=t[0].toUpperCase()+t.slice(1),be=t==='germs'?'are':'is',wd=t.replace('the ',''),hh=hero('think',G.team?22:25,62,60,'pop',9);
 const w=el('div','abs pop',`<div class="news" style="position:relative;width:calc(var(--u)*30)"><div class="im" style="height:calc(var(--u)*17)"><img src="${U(pic)}"></div><p></p></div>`);at(w,56,48);const say_=q=>{$('.news p',w).textContent=q};
 const ask=async(h1,h2)=>{const v=el('div','abs vs pop',`<button class="btn w big2">${h1}</button><button class="btn w big2">${h2}</button>`);at(v,86,48);v.style.flexDirection='column';const k=await c.step(d=>{v.children[0].onclick=()=>d(1);v.children[1].onclick=()=>d(0);return()=>d(1)});v.remove();return k};
 const X=(ic,q)=>ic+(G.nr?'':`<span>${q}</span>`);
 lower('MY NEWS',`Do you like ${t}?`);const like=await ask(X(HRT(1),'I like it!'),X(HRT(0),'I don’t like it!'));fx.ok();const A=like?`I like ${t}!`:`I don’t like ${t}!`;say_(A);{const [x,y]=cen(w);burst(x,y,{n:26,c:like?['#ff4d6d','#ff8fa3']:['#b9c3d8','#fff'],s:'heart',v:10,a:-1.57,sp:1.2,r:14,l:60})}lower('SAY IT!','Say your news!');await c.step();
 lower('MY NEWS',`${be==='are'?'Are':'Is'} ${t} good or bad?`);const good=await ask(X(TS(1),'good'),X(TS(0),'bad'));fx.stamp();quake();const g=good?'good':'bad';say_(`${Tt} ${be} ${g}!`);$('.news',w).insertAdjacentHTML('beforeend',`<span class="st slam gb">${TS(good)}</span>`);G.my={t:A,p:pic,g,w:wd,b:`${Tt} ${be} ${g}!`,k:good?'fact':'myth'};pose(hh,'wave');lower('SAY IT!','Say your news!');confetti(50);await c.step();fx.whoosh();move(w,{top:'-35%'},600);await c.wait(650);w.remove();
 """)
    s = rep(s, [("lower('YOUR TURN','Fact or myth? I think it’s a …!')", "lower('YOUR TURN','Look! Yes or no?')"), ("'No! Try again!'", "'Look again!'"), ("kk==='fact'?'Wow! It’s true!':'It isn’t true!'", "kk==='fact'?'Yes, it is!':'No, it isn’t!'"), ("card(G.my.p,MB[G.my.p],G.my.k);", "card(G.my.p,MB[G.my.p]);")])
    # эфир
    s = cut(s, " await seg(`Good evening! ${IM}", " /* сюрприз 1", """ await seg(`Hello! ${IM} <u>${N}</u>. Here is the news!`,[]);
 show(photo('dentist'),'fact');await seg('This is a [toothbrush]! Brush your teeth two times a day!',['soap']);
 show(photo('gym'),'myth');await seg('[Juice] is bad for your teeth!',['water']);
""")
    s = rep(s, [("Oh no!<br>Some words are lost!", "Oh no!"), ("'Cold water is OK, but you should use [soap]. It washes [germs] away!',['sugar']", "'Wash your hands with [soap]!',['sandwich']"), ("'No, you can’t! You [shouldn’t] share your [toothbrush].',['should'],'<span style=\"color:#8fd0ff\">“Can I share my toothbrush with my friend?”</span><br>'", "'No! The sandwich is [dirty]!',['clean'],'<span style=\"color:#8fd0ff\">“My sandwich is on the floor. Is it clean?”</span><br>'"),
        ("card('share');say('call')", "show(photo('canteen'));say('call')"), ("`And here is my news! ${t?`<u>${t.replace(/[[\\]]/g,'')}</u>`:'…'} It’s a [${G.my.k}]!`,[G.my.k==='fact'?'myth':'fact']", "`My news! ${esc(G.my.t).replace(G.my.w,'['+G.my.w+']')} <u>${G.my.b}</u>`,[shuffle(['soap','juice','water','sandwich','toothbrush'].filter(q=>q!==G.my.w))[0]]"),
        ("Oh! There is a cat in the studio!<br>What is the cat’s name?", "Oh! A cat!<br>What’s the cat’s name?"), ("'And remember! You [should] brush your [teeth] [two] times a day for two minutes. Goodbye!',['ten']", "'[Clean] teeth, happy smile! Goodbye!',['dirty']"), ("A viewer is calling! Say: Hello!", "Say: Hello!"),
        ("const e=el('button','',w.toLowerCase(),bk)", "const q={news:'newspaper',juice:'juice',toothbrush:'brush_new',germs:'germ_green',water:'water',soap:'soap',sandwich:'sandwich',clean:'hands_clean',dirty:'hands_dirty'}[w.toLowerCase()],e=el('button',q?'wp':'',(q?`<img src=\"${U(q)}\">`:'')+w.toLowerCase(),bk)"), ("Are you ready? You are on TV!", "Are you ready?")])
    s = cut(s, " show(photo('canteen'),'myth');await seg('Food on the", " if(G.my&&G.my.k)", "")
    # газета
    s = cut(s, "const HD=[", "\n", "const HD=[()=>'THE SANDWICH IS DIRTY!',()=>'ROCKY STAR SAYS SORRY!',()=>'A CAT IN THE TV STUDIO!',()=>'SUPER REPORTER!'];")
    s = cut(s, "['Five seconds? It’s a myth!'", "[i],bx)", "['The sandwich is dirty!','Rocky Star says sorry!','A cat in the TV studio!','Super reporter!']")
    s = cut(s, "col('FACTS','#16803c'", "\n", "col('YES!','#16803c',60,['Brush your teeth two times a day.','Wash your hands with soap.','Drink water!']);col('NO!','#b3122a',620,['Juice is good for your teeth.','The sandwich on the floor is clean.']);")
    s = rep(s, [("G.coins?G.coins+' coins':'FACT OR MYTH?'", "'YES OR NO?'"), ("'” It’s a '+G.my.k+'!'", "'” '+G.my.b")])
    # газета для тех, кто не читает: только картинки и имя
    s = rep(s, [("g.fillText('HEALTH NEWS',60,212);", "if(!G.nr)g.fillText('HEALTH NEWS',60,212);"), ("g.fillText('SPECIAL PAPER',W/2,212);", "if(!G.nr)g.fillText('SPECIAL PAPER',W/2,212);"), ("g.fillText('YES OR NO?',W-60,212);", "if(!G.nr)g.fillText('YES OR NO?',W-60,212);"), ("g.fillText(hd,W/2,345);", "if(!G.nr)g.fillText(hd,W/2,345);else{const ks=['den_show','sci_show','coach','cat_news','blog_new'];for(let i=0;i<5;i++){const q=await load(U(ks[i]));if(q){const h=136,w=h*q.width/q.height;g.drawImage(q,170+i*215-w/2,240,w,h)}}}"),
        ("g.fillText(G.team?'OUR REPORTERS':'OUR REPORTER',970,772);", "if(!G.nr)g.fillText(G.team?'OUR REPORTERS':'OUR REPORTER',970,772);")])
    i = s.index("col('YES!','#16803c'"); j = s.index("\n", i); k = s.index("\n", j + 1)
    s = s[:i] + "if(G.nr){const sv=q=>load('data:image/svg+xml,'+encodeURIComponent(q.replace('<svg','<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"'))),row=async(ic,x,cl,ns)=>{g.fillStyle=cl;g.fillRect(x,826,520,250);const q=await sv(ic);q&&g.drawImage(q,x+16,900,96,96);for(let i=0;i<ns.length;i++){const z=await load(U(ns[i]));if(z){const m=Math.min(125/z.width,200/z.height);g.drawImage(z,x+190+i*132-z.width*m/2,951-z.height*m/2,z.width*m,z.height*m)}}};await row(YS,60,'#d9f3e2',['n_twice','hands_soap','water']);await row(NS,620,'#fbdfe2',['juice','n_floor']);if(G.my){g.fillStyle='#ffe9a8';g.fillRect(60,1092,1080,84);const z=await load(U(G.my.p));if(z){const m=76/z.height;g.drawImage(z,520-z.width*m/2,1096,z.width*m,76)}for(const [y,x] of [[await sv(HRT(/don’t/.test(G.my.t)?0:1)),610],[await load(U(G.my.g==='good'?'thumb_up':'thumb_down')),710]])y&&g.drawImage(y,x,1098,72,72)}}else{" + s[i:k] + "}" + s[k:]
    # бонусы
    s = rep(s, [("'should or shouldn’t?'", "'good or bad?'"), ("Have you got time? Choose a game!", "Choose a game!")])
    s = cut(s, "const Q=shuffle([['brush for two minutes'", ";let t=60", "const Q=shuffle([['',1,'hands_clean'],['',1,'soap'],['',1,'brush_new'],['',1,'water'],['',1,'sandwich'],['',1,me('clean')],['',0,'hands_dirty'],['',0,'sandwich_fallen'],['',0,'brush_old'],['',0,'n_floor'],['',0,me('dirty')],['',0,'germ_green']])")
    s = rep(s, [("Say it fast! You should … / You shouldn’t …", "Good or bad? Say it fast!"), ("'<button class=\"btn g\">should</button><button class=\"btn r\">shouldn’t</button>');at(v,50,79)", "`<button class=\"btn w big2\">${TS(1)}${G.nr?'':'good'}</button><button class=\"btn w big2\">${TS(0)}${G.nr?'':'bad'}</button>`);at(v,50,79)"), ("<p>You … ${q[0]}.</p>", "")])
    for a, b in [("There is a fish in the sink!", "A fish!"), ("There is a pizza on the chair!", "A pizza!"), ("There is a banana! Where is the lamp?", "A banana!"), ("There is a duck on the shelf!", "A duck!"), ("There is a red boot on the floor!", "A red boot!"), ("The plant is a toothbrush!", "A toothbrush!"),
                 ("There is a football with the fruit!", "A ball!"), ("There is soap on the plate!", "Soap!"), ("There is a penguin on the bench!", "A penguin!"), ("There is an umbrella in the canteen!", "An umbrella!"), ("There is a toothbrush in the juice!", "A toothbrush!"), ("There is a bicycle in the canteen!", "A bike!"),
                 ("There is an elephant in the sky!", "An elephant!"), ("The lamp is wearing a hat!", "A hat!"), ("There are fish on the desk!", "Fish!"), ("There is a watermelon on the chair!", "A watermelon!"), ("There is a bath on the floor!", "A bath!"), ("There is a carrot with the pencils!", "A carrot!")]: s = rep(s, [(a, b)])
    s = rep(s, [("Find six funny mistakes! There is … / There are …", "Find six funny things! What is it?"), ("Great job! Brush, check and think!", "Great job! Brush your teeth! Goodbye!"), ("Meow! Cats have got 30 teeth. It’s a fact!", "Meow! I have got 30 teeth!")])
    s = yn(s)
    bad = re.findall(r"[^'`>]*(?:[Ff]act|[Mm]yth|should)[^'`<]*(?=['`<])", re.sub(r"'fact'|'myth'|stamp fact|stamp myth|\.fact|\.myth", '', s))
    if bad: print('ОСТАЛОСЬ:', bad)
    return s
