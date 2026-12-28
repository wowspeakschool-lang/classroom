<script>
/* ================= BONUS GAMES ================= */
function openBonus(){setBd("g_airport");const b=$("bonus");b.classList.add("on");b.style.backgroundImage=`url("${img("g_airport")}")`;
  b.innerHTML=`<div class="bh">Bonus games</div><button class="btn ghost back" id="bx">Close</button>
  <div class="bmenu"><div class="bcard" data-g="inv"><div class="im" style="background-image:url('${img("u_friends_v2")}')"></div><div class="tt">Invent a tradition<small>Make your own — it can be funny!</small></div></div><div class="bcard" data-g="zoom"><div class="im" style="background-image:url('${img("c5_london")}');background-size:300%;background-position:19% 35%"></div><div class="tt">Zoom in<small>Which city is it?</small></div></div>
  <div class="bcard" data-g="hang"><div class="im c" style="background-image:url('${img("w_rocket")}')"></div><div class="tt">Rocket words<small>Guess the word</small></div></div>
  <div class="bcard" data-g="diff"><div class="im" style="background-image:url('${img("diff_a")}')"></div><div class="tt">7 differences<small>Find them all</small></div></div>
</div>`;
  $("bx").onclick=()=>b.classList.remove("on");b.querySelectorAll(".bcard").forEach(c=>c.onclick=()=>({inv:gInvent,zoom:gZoom,hang:gHang,diff:gDiff})[c.dataset.g]());}
function bHead(t){const b=$("bonus");b.innerHTML=`<button class="btn ghost back" id="bb">Games</button><div class="bh">${t}</div>`;$("bb").onclick=openBonus;return b;}
const ZP={Sydney:[19,59],Tokyo:[76,48],Copenhagen:[39,72],Madrid:[54,27],London:[19,35],Rio:[47,27],"New York":[55,10]};
const ZPH={Copenhagen:"c3_copenhagen"};
function gZoom(){const b=bHead("Zoom in: which city is it?");const v=el("div","zoomv");b.appendChild(v);const o=el("div","bopts");b.appendChild(o);const order=shuffle(STOPS);let r=0,lv=0;const LV=[700,350,100];
  const show=()=>{const s=order[r];lv=0;const [px,py]=ZP[s.id];v.style.backgroundImage=`url("${img(ZPH[s.id]||s.ph)}")`;v.style.backgroundSize=LV[0]+"%";v.style.backgroundPosition=`${px}% ${py}%`;
    o.innerHTML=shuffle([s,...shuffle(STOPS.filter(x=>x!==s)).slice(0,3)]).map(x=>`<button class="btn ghost" data-c="${x.id}">${x.id}</button>`).join("")+` <button class="btn" id="zo">Zoom out</button>`;
    $("zo").onclick=()=>{if(lv<2){lv++;v.style.backgroundSize=LV[lv]+"%";}};
    o.querySelectorAll("[data-c]").forEach(x=>x.onclick=()=>{if(x.dataset.c!==s.id){wigg(x);if(lv<2){lv++;v.style.backgroundSize=LV[lv]+"%";}return;}sYes();v.style.backgroundSize="100%";x.className="btn";o.querySelectorAll("button").forEach(y=>y.onclick=null);
      later(()=>{r++;if(r<order.length)show();else o.innerHTML=`<div class="say">All seven cities!</div>`;},1800);});};show();}
function gHang(){const b=bHead("Rocket words: guess the word!");const pool=shuffle([...SUITW.map(x=>[x[0],x[1]]),...STOPS.map(s=>[s.id.toLowerCase(),ZPH[s.id]||s.ph])]);let r=0;const box=el("div","hang");b.appendChild(box);
  const play=()=>{const [w,k]=pool[r%pool.length];const word=w.toUpperCase();const got=new Set([" "]);let bad=0;const MAX=6;
    box.innerHTML=`<div class="fuse" id="fu"><img src="${img("w_rocket")}" alt="" style="transform:rotate(-90deg)">${"<i></i>".repeat(MAX)}</div><div class="hw" id="hw"></div><div class="kb" id="kb"></div><div style="margin-top:2cqh"><button class="btn ghost" id="hp">Picture hint</button> <button class="btn ghost" id="hn">Next word</button></div><div id="hpic" style="margin-top:1cqh"></div>`;
    let fin=false;const draw=()=>{$("hw").textContent=[...word].map(c=>got.has(c)?c:"_").join("");if(!fin&&[...word].every(c=>got.has(c))){fin=true;sYes();const f=$("fu").querySelector("img");f.animate([{transform:"rotate(-90deg) translate(0,0)"},{transform:"rotate(-90deg) translate(0,-600px)"}],{duration:900,easing:"ease-in"});later(()=>burst(SW()*.5,SH()*.25),800);$("hw").style.color="#7dff8a";later(()=>{r++;play();},2000);}};
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(L=>{const k2=el("button",null,L);k2.onclick=()=>{if(k2.disabled||fin)return;k2.disabled=true;if(word.includes(L)){k2.className="g";got.add(L);tone(700,.08,"sine",.06);draw();}else{k2.className="b";bad++;$("fu").querySelectorAll("i")[MAX-bad].classList.add("burnt");sNo();if(bad>=MAX){fin=true;$("hw").textContent=word;$("hw").style.color="#ff9a9a";later(()=>{r++;play();},2200);}}};$("kb").appendChild(k2);});
    $("hp").onclick=()=>{$("hpic").innerHTML=`<img src="${img(k)}" style="height:clamp(60px,14cqh,140px);border-radius:10px;background:#fff;padding:4px">`;};$("hn").onclick=()=>{r++;play();};draw();};play();}
function gDiff(){const b=bHead("Find 7 differences");const dots=el("div","dots",DIFF.map(()=>"<i></i>").join(""));b.appendChild(dots);
  const w=el("div","dfw",`<div class="im"><img src="${img("diff_a")}" alt=""></div><div class="im"><img src="${img("diff_b")}" alt=""></div>`);b.appendChild(w);const msg=el("div","loadmsg plate","Loading…");b.appendChild(msg);w.style.visibility="hidden";
  const ims=[...w.querySelectorAll("img")];Promise.all(ims.map(i=>i.decode?i.decode().catch(()=>{}):Promise.resolve())).then(()=>{msg.remove();w.style.visibility="visible";});
  const found=new Set();const hb=el("button","btn ghost","Hint");hb.style.cssText="position:absolute;right:2%;top:3%";b.appendChild(hb);
  const mark=(i,cls)=>w.querySelectorAll(".im").forEach(m=>{const d=el("div","dot"+(cls?" "+cls:""));d.style.left=DIFF[i][0]+"%";d.style.top=DIFF[i][1]+"%";m.appendChild(d);if(cls)setTimeout(()=>d.remove(),3200);});
  w.querySelectorAll(".im").forEach(m=>m.onclick=e=>{const r=m.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
    const i=DIFF.findIndex((d,j)=>!found.has(j)&&Math.hypot((d[0]-x)*1.78,d[1]-y)<8);if(i<0){sNo();return;}found.add(i);mark(i);sYes();dots.children[found.size-1].classList.add("on");if(found.size===DIFF.length){fireworks(2500);}});
  hb.onclick=()=>{const i=DIFF.findIndex((d,j)=>!found.has(j));if(i>=0)mark(i,"hint");};}
/* INVENT YOUR OWN TRADITION: three (four) reels, spin, rename, explain */
const INV={when:["At midnight","On 1 January","Before dinner","After the fireworks","In the morning","On New Year's Eve"],
  who:["everyone","the whole family","grandma","the cat","your best friend","the teacher"],
  what:["jumps on one leg","eats a lemon","wears socks on their hands","sings to the fridge","rings a bell twelve times","dances with a broom","hugs a tree","throws snow in the air"],
  why:["for good luck","for lots of money","for good marks","for a happy year","to make snow come","so the cat is happy"]};
function gInvent(){const b=bHead("Invent your own New Year tradition!");const keys=ADV?["when","who","what","why"]:["when","who","what"];const cur2={};
  const w=el("div","invw",`<div class="reels">${keys.map(k=>`<div class="reel" data-k="${k}"><small>${{when:"WHEN?",who:"WHO?",what:"WHAT?",why:"WHY?"}[k]}</small><b>?</b></div>`).join("")}</div>
    <div class="invs" id="ivs">Spin the reels!</div>
    <div style="margin-top:2cqh"><button class="btn" id="ivspin">Spin!</button></div>
    <div class="invn"><input id="ivn" maxlength="30" placeholder="Give it a name: The Lemon Jump…"></div>
    <div class="invq">${ADV?"Say: <span class='gold'>We call it … . It brings good luck because …</span>":"Say: <span class='gold'>In my family … !</span>"}</div>`);b.appendChild(w);
  const say=()=>{if(keys.some(k=>!cur2[k]))return;let s=`${cur2.when}, ${cur2.who} ${cur2.what}`+(cur2.why?` ${cur2.why}`:"")+".";$("ivs").textContent=s;$("ivs").animate([{transform:"scale(.9)",opacity:.3},{transform:"scale(1)",opacity:1}],{duration:400});};
  const spin=(k,d)=>{const r=w.querySelector(`[data-k="${k}"]`),bb=r.querySelector("b");let n=0;const L=INV[k];const tot=8+d*4;r.classList.add("spin");
    const st=()=>{bb.textContent=L[Math.floor(Math.random()*L.length)];tone(500+n*20,.03,"square",.02);if(++n<tot)setTimeout(st,60+n*6);else{let v;do{v=L[Math.floor(Math.random()*L.length)];}while(L.length>1&&v===cur2[k]);cur2[k]=v;bb.textContent=v;r.classList.remove("spin");sDing();say();}};st();};
  $("ivspin").onclick=()=>keys.forEach((k,i)=>spin(k,i));w.querySelectorAll(".reel").forEach(r=>r.onclick=()=>spin(r.dataset.k,0));
  const n=$("ivn");n.onkeydown=e=>e.stopPropagation();}
const MEMP=[["c1_sydney","w_fireworks"],["c2_tokyo_bell","w_temple_bell"],["c3_copenhagen","j_chair"],["c4_madrid","w_grapes"],["c5_london","w_clock"],["c6_rio","wave_crest"],["c7_newyork","w_ny_ball"]];
function gMem(){const b=bHead("Memory: find the city and its tradition");const g=el("div","mem");b.appendChild(g);let open=[],lock=false,got=0;
  const cards=shuffle(MEMP.flatMap((p,i)=>[[p[0],i,false],[p[1],i,true]]));
  cards.forEach(([k,i,obj])=>{const c=el("div","mc",`<div class="in"><div class="bk"></div><div class="fr${obj?" c":""}" style="background-image:url('${img(k)}')"></div></div>`);c.dataset.i=i;g.appendChild(c);
    c.onclick=()=>{if(lock||c.classList.contains("f"))return;c.classList.add("f");tone(600,.06,"sine",.04);open.push(c);if(open.length<2)return;lock=true;const [a,bb]=open;
      if(a.dataset.i===bb.dataset.i){later(()=>{a.classList.add("ok");bb.classList.add("ok");sYes();open=[];lock=false;if(++got===7)fireworks(2500);},500);}else later(()=>{a.classList.remove("f");bb.classList.remove("f");open=[];lock=false;},1100);};});}
$("bonBtn").onclick=openBonus;
/* ================= PLAN ================= */
function openPlan(){const Wd=Math.min(1050,screen.availWidth-80),Hd=Math.min(900,screen.availHeight-80);
  const w=window.open("","wowspeak_plan13","popup=yes,width="+Wd+",height="+Hd+",left="+(screen.availWidth-Wd-20)+",top=30,resizable=yes,scrollbars=yes");
  if(!w){alert("Please allow pop-ups to open the lesson plan.");return;}w.document.write(PLAN_HTML);w.document.close();}
$("planBtn").onclick=openPlan;
/* ================= START ================= */
function drawTrav(){$("tN").textContent=TRAV;$("tPp").innerHTML=Array.from({length:TRAV},()=>`<img src="${img("ps_cover")}" alt="">`).join("");}
$("tMinus").onclick=()=>{if(TRAV>1){TRAV--;drawTrav();tone(500,.06);}};$("tPlus").onclick=()=>{if(TRAV<4){TRAV++;drawTrav();tone(700,.06);}};drawTrav();
function warmImages(){Object.values(IMG).forEach((u,i)=>setTimeout(()=>{const im=new Image();im.src=window.B?window.B(u):u;},i*40));}
$("go").onclick=()=>{audio();musicPlay();$("title").style.transition="opacity .8s";$("title").style.opacity=0;setTimeout(()=>$("title").remove(),800);warmImages();goStep(0);};
window.addEventListener("resize",()=>{if(!$("city").classList.contains("on")&&STEPS[stepIdx]&&["route","final"].includes(STEPS[stepIdx].id)&&!$("veh").style.display.includes("block"))camAll();});
mkCities([HOME,...STOPS.map(s=>s.id)]);camAll();
</script>
</body></html>
