<script>
/* ================= DUTY FREE ================= */
const SOUV=[["a boomerang","s_boomerang","A$15","fifteen Australian dollars","Australia"],["a lucky cat","s_lucky_cat","¥1,000","one thousand yen","Japan"],["toy bricks","s_bricks","100 kr","one hundred kroner","Denmark"],["a fan","s_fan","€10","ten euros","Spain"],["a toy bus","s_bus","£8","eight pounds","the UK"],["flip-flops","s_flipflops","R$30","thirty reais","Brazil"],["a toy taxi","s_taxi","$12","twelve dollars","the USA"]];
function stDuty(){const s=scene("g_airport","Duty free: buy souvenirs!",ADV?"Ask: <span class='gold'>How much is the lucky cat?</span> Tap to see the price. Which country is it from?":"Ask: <span class='gold'>How much is it?</span> Tap and see.");
  const sh=el("div","shelf");s.appendChild(sh);const bag=el("div","bag plate",`<span style="font:800 clamp(13px,2.3cqh,22px)/1 var(--f)">My bag:</span>`);s.appendChild(bag);
  const items=SOUV.map(([n,k,pr,say,c])=>{const d=el("div","sv fadein",`<img src="${img(k)}" alt=""><div class="nm">${n}</div><div class="pr hid">?</div>`);sh.appendChild(d);
    d.onclick=()=>{const p=d.querySelector(".pr");if(p.classList.contains("hid")){p.classList.remove("hid");p.textContent=pr;tone(1300,.06,"square",.03);setTimeout(()=>tone(1700,.1,"square",.03),80);
        s.querySelector(".sub").innerHTML=`${n}: <b class="gold">${pr}</b> — ${say}${ADV?`. It's from ${c}.`:""}`;return;}
      if(d.classList.contains("on"))return;if(bag.querySelectorAll("img").length>=3){wigg(d);return;}d.classList.add("on");const m=el("img");m.src=img(k);bag.appendChild(m);sYes();};return d;});
  cur.next=()=>{const d=items.find(x=>x.querySelector(".pr.hid"));if(d){d.click();return true;}return false;};}

/* ================= WHOSE TRADITION? (corkboard) ================= */
const TRAD=[["Australia","Sydney","c1_sydney","fireworks",[75,64]],["Japan","Tokyo","c2_tokyo_bell","108 rings",[77,38]],["Denmark","Copenhagen","d1_chair_jump","jump off a chair",[52,23]],["Spain","Madrid","c4_madrid","12 grapes",[46,38]],["the UK","London","c5_london","Big Ben",[43,26]],["Brazil","Rio","c6_rio","7 waves",[37,58]],["the USA","New York","c7_newyork","the ball drop",[27,35]]];
const TRADSAY={Australia:"In Australia people watch fireworks.",Japan:"In Japan people ring a big bell 108 times.",Denmark:"In Denmark people jump off chairs.",Spain:"In Spain people eat twelve grapes.","the UK":"In the UK people count down with Big Ben.",Brazil:"In Brazil people jump over seven waves.","the USA":"In the USA people watch the ball drop."};
function stMatch(){const s=scene("g_corkboard","Whose tradition is it?",ADV?"Tap a country, then its tradition. Say: <span class='gold'>In Spain people eat twelve grapes.</span>":"Tap a country, then its photo. Say: <span class='gold'>Spain — twelve grapes!</span>");
  const svgS=sv("svg",{id:"strings"});s.appendChild(svgS);
  const pins=TRAD.map(([c,,,,[x,y]])=>{const p=el("div","pin",`<i></i><span>${c==="the UK"?"the UK":c==="the USA"?"the USA":c}</span>`);p.style.left=x+"%";p.style.top=y+"%";p.dataset.c=c;s.appendChild(p);return p;});
  const pos=[[2,18],[2,44],[2,70],[89,18],[89,44],[89,70],[45.5,74]];
  const pols=shuffle(TRAD).map(([c,,k,cap],i)=>{const p=el("div","polar",`<img src="${img(k)}" alt=""><span>${cap}</span>`);p.style.left=pos[i][0]+"%";p.style.top=pos[i][1]+"%";p.style.setProperty("--r",(i%2?4:-5)+"deg");p.dataset.c=c;s.appendChild(p);return p;});
  let selP=null,selQ=null,done=0;
  const link=()=>{if(!selP||!selQ)return;if(selP.dataset.c!==selQ.dataset.c){wigg(selQ);selQ.classList.remove("sel");selQ=null;return;}
    const a=rel(selP.querySelector("i")),b=rel(selQ);const r=s.getBoundingClientRect();svgS.appendChild(sv("line",{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:"#d01818","stroke-width":3,"stroke-linecap":"round"}));
    selP.classList.remove("sel");selP.classList.add("ok");selQ.classList.remove("sel");selQ.classList.add("ok");sYes();s.querySelector(".sub").innerHTML=`<span class="gold">${TRADSAY[selP.dataset.c]}</span>`;selP=selQ=null;if(++done===7)fireworks(2500);};
  pins.forEach(p=>p.onclick=()=>{if(p.classList.contains("ok"))return;pins.forEach(x=>x.classList.remove("sel"));p.classList.add("sel");selP=p;link();});
  pols.forEach(q=>q.onclick=()=>{if(q.classList.contains("ok"))return;pols.forEach(x=>x.classList.remove("sel"));q.classList.add("sel");selQ=q;link();});
  cur.next=()=>{const p=pins.find(x=>!x.classList.contains("ok"));if(!p)return false;p.click();pols.find(q=>q.dataset.c===p.dataset.c).click();return true;};}

/* ================= WHAT DO YOU COOK? ================= */
const DISH0=[["Olivier salad","f_olivier"],["mandarins","f_mandarins"],["noodles","f_soba"],["a ring cake","f_kransekage"],["grapes","w_grapes"],["biscuits","f_shortbread"],["lentils","f_lentils"],["beans","f_blackeyed"]];
const DISH=DISH0;function stCook(){const s=scene("g_family_table",ADV?"And your family? What do you usually eat on New Year's Eve?":"And your family? What do you eat?",ADV?"Choose up to three. Say: <span class='gold'>On New Year's Eve we usually have …</span>":"Choose and say: <span class='gold'>We have Olivier salad!</span>");
  const spots=[[34,52],[50,46],[66,52]];const on=[];const m=el("div","menu");s.appendChild(m);
  const cards=DISH.map(([n,k])=>{const c=el("span","gift",`<img src="${img(k)}" alt=""><span>${n}</span>`);m.appendChild(c);
    c.onclick=()=>{if(c.classList.contains("on")||on.length>=3){if(!c.classList.contains("on"))wigg(c);return;}c.classList.add("on");c.animate([{transform:"scale(1)"},{transform:"scale(1.15)"},{transform:"scale(1)"}],{duration:400});on.push(n);sYes();};return c;});
  cur.next=()=>{if(on.length<2){cards.find(c=>!c.classList.contains("on")).click();return true;}return false;};}

/* ================= WISHES — LANTERNS ================= */
const WISHES=[];
function stWish(){WISHES.length=0;const s=scene("g_lanterns",ADV?"My New Year resolutions":"My wishes for 2027",ADV?"Choose as many as you like or write your own. Say: <span class='gold'>Next year I'm going to …</span>":"Choose your wishes — as many as you like! Say: <span class='gold'>I want a bike!</span>");
  const wl=el("div","wishes plate");s.appendChild(wl);const flyL=(label,k)=>{const l=el("div","lantern",`<img class="l" src="${img("a_lantern")}" alt=""><div class="w">${k?`<img src="${img(k)}" alt="">`:""}${esc(label)}</div>`);const x=10+((WISHES.length*23)%80);l.style.left=x+"%";l.style.top="62%";s.appendChild(l);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{l.style.top=(18+Math.random()*10)+"%";l.style.left=(x+(Math.random()*8-4))+"%";l.style.transform="translate(-50%,-50%) scale(.6)";}));tone(520,.6,"sine",.05);};
  const add=(label,k,b)=>{if(b)b.classList.add("on","off");WISHES.push(label);flyL(label,k);};
  if(ADV){RESL.forEach(w=>{const c=el("span","chip",w);c.onclick=()=>{if(!c.classList.contains("on"))add(w,null,c);};wl.appendChild(c);});
    const inp=el("input");inp.placeholder="…or write your own and press Enter";inp.maxLength=40;inp.style.cssText="font:700 clamp(13px,2.3cqh,22px)/1 var(--f);padding:.5em .8em;border-radius:12px;border:2px solid rgba(255,255,255,.45);background:rgba(255,255,255,.12);color:#fff;margin:6px;min-width:40%";
    inp.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter"&&inp.value.trim()){add(inp.value.trim(),null,inp);inp.value="";}};wl.appendChild(inp);}
  else GIFTS.forEach(([w,k])=>{const c=el("span","gift",`<img src="${img(k)}" alt=""><span>${w}</span>`);c.onclick=()=>{if(!c.classList.contains("on"))add(w,k,c);};wl.appendChild(c);});
  cur.next=()=>{if(WISHES.length<3){const c=[...wl.querySelectorAll(".chip,.gift")].find(x=>!x.classList.contains("on"));if(c){c.click();return true;}}return false;};}

/* ================= FILL IN THE PASSPORTS ================= */
function stPfill(){const s=scene("g_airport",ADV?"What was your favourite city?":"Your favourite city",ADV?"Choose your favourite city. Say why: <span class='gold'>My favourite city was Rio because …</span>":"Tap your favourite city. Say: <span class='gold'>My favourite city is Rio!</span>");
  for(let p=0;p<TRAV;p++)PEOPLE[p]=PEOPLE[p]||{name:"",fav:""};let cp=0;
  const g=el("div","pgrid");g.style.cssText="position:absolute;left:3%;right:3%;top:20%;bottom:30%";s.appendChild(g);
  const f=el("div","pform plate");s.appendChild(f);
  const draw=()=>{g.innerHTML="";const w=TRAV>2?"min(40cqw,24cqh*1.607)":TRAV===2?"min(45cqw,44cqh*1.607)":"min(70cqw,48cqh*1.607)";
    for(let p=0;p<TRAV;p++){const pe=PEOPLE[p];const sp=el("div","pspread");sp.style.width=w;sp.style.animation="none";sp.style.backgroundImage=`url("${img("ps_open")}")`;sp.style.outline=p===cp&&TRAV>1?"4px solid #ffd84d":"none";sp.style.borderRadius="10px";
      sp.innerHTML=`<div class="who"><small>NAME</small>${esc(pe.name||"…")}<small>FAVOURITE CITY</small>${esc(pe.fav||"…")}</div><div class="vs"></div>`;
      const vs=sp.querySelector(".vs");VISIT.forEach((id,i)=>{if(STAMPED.has(id))vs.appendChild(stampEl(STOPS.find(x=>x.id===id),false,i));});sp.onclick=()=>{cp=p;form();draw();};g.appendChild(sp);}};
  const form=()=>{const pe=PEOPLE[cp];const seen=STOPS.filter(x=>STAMPED.has(x.id)||VISIT.includes(x.id));f.innerHTML=`${TRAV>1?`<b class="gold">${esc(pe.name||"Traveller "+(cp+1))}</b>`:""}<span>${(seen.length?seen:STOPS).map(x=>`<span class="mini${pe.fav===x.id?" on":""}" data-c="${x.id}"><img src="${img(x.ph)}" alt="">${x.id}</span>`).join("")}</span>`;
    f.querySelectorAll(".mini").forEach(m=>m.onclick=()=>{pe.fav=m.dataset.c;sYes();form();draw();});};
  form();draw();
  cur.next=()=>{const p=PEOPLE.findIndex((x,i)=>i<TRAV&&!x.fav);if(p<0)return false;cp=p;const pe=PEOPLE[p];if(!pe.name)pe.name="Traveller "+(p+1);if(!pe.fav)pe.fav=VISIT.length?VISIT[p%VISIT.length]:"Sydney";form();draw();return true;};}

/* ================= POSTCARD FROM MY FAVOURITE CITY ================= */
function stPostcard(){const pe=PEOPLE[0]||{};const city=STOPS.find(x=>x.id===pe.fav)||(VISIT.length?cityOf(0):null)||STOPS[0];
  const s=scene(city.ph,"A postcard from "+city.id,ADV?"Write two or three sentences: Where are you? What can you see? What are people doing?":"Tap the gaps and finish the postcard.");
  s.style.backgroundImage=`linear-gradient(rgba(2,8,24,.5),rgba(2,8,24,.5)),url("${img(city.ph)}")`;
  const names=PEOPLE.slice(0,TRAV).map(x=>x.name).filter(Boolean).join(", ")||"me";
  const pc=el("div","pc",`<div class="ph" style="background-image:url('${img(city.ph)}')"></div><div class="tx"><div class="st">31 DEC<br>2026</div><div style="margin-top:22%">Hello!</div>${ADV?`<textarea id="pct" placeholder="I'm in ${city.id}. I can see…"></textarea>`:`<div>I am in <span class="gap" id="g1">…</span>.</div><div>I can see <span class="gap" id="g2">…</span>.</div><div>Happy New Year!</div>`}<div>Love, ${esc(names)}</div></div>`);s.appendChild(pc);
  const opts=el("div","bopts");opts.style.cssText="position:absolute;left:0;right:0;bottom:3%;display:flex;justify-content:center;gap:10px;flex-wrap:wrap;z-index:3";s.appendChild(opts);
  let gi=0;const fill=v=>{if(ADV)return;const g=gi===0?$("g1"):$("g2");g.textContent=v;g.style.borderBottomStyle="solid";sYes();gi++;opt();};
  const opt=()=>{if(ADV){opts.innerHTML=`<button class="btn" id="pcs">Save the postcard</button>`;$("pcs").onclick=savePc;return;}
    const list=gi===0?shuffle([city.id,...shuffle(STOPS.filter(x=>x!==city)).slice(0,2).map(x=>x.id)]):gi===1?shuffle(PCSEE[city.id]):[];
    opts.innerHTML=list.map(v=>`<button class="btn ghost" data-v="${v}">${v}</button>`).join("")+(gi>=2?`<button class="btn" id="pcs">Save the postcard</button>`:"");
    opts.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(gi===0&&b.dataset.v!==city.id){wigg(b);return;}fill(b.dataset.v);});if($("pcs"))$("pcs").onclick=savePc;};
  const savePc=()=>{const c=document.createElement("canvas");c.width=1600;c.height=1000;const x=c.getContext("2d");x.fillStyle="#fffdf6";x.fillRect(0,0,1600,1000);
    const im=new Image();im.crossOrigin="anonymous";im.onload=()=>{const r=Math.max(800/im.width,920/im.height);x.save();x.beginPath();x.rect(40,40,820,920);x.clip();x.drawImage(im,450-im.width*r/2,500-im.height*r/2,im.width*r,im.height*r);x.restore();
      x.fillStyle="#1c2540";x.font="700 44px 'Segoe Print','Comic Sans MS',cursive";const lines=["Hello!",...(ADV?($("pct").value||"").split(/\n|(?<=\.)\s+/):[`I am in ${$("g1").textContent}.`,`I can see ${$("g2").textContent}.`,"Happy New Year!"]),"Love, "+names];
      let y=260;lines.forEach(l=>{const ws=l.split(" ");let line="";ws.forEach(w=>{if(x.measureText(line+w).width>620){x.fillText(line,920,y);y+=64;line="";}line+=w+" ";});x.fillText(line,920,y);y+=64;});
      x.strokeStyle="#c8102e";x.setLineDash([10,8]);x.lineWidth=4;x.strokeRect(1370,60,180,220);x.setLineDash([]);x.fillStyle="#c8102e";x.font="900 30px 'Courier New',monospace";x.textAlign="center";x.fillText("31 DEC",1460,160);x.fillText("2026",1460,200);
      const a=document.createElement("a");a.download="Postcard_"+city.id.replace(/\W+/g,"_")+".png";a.href=c.toDataURL("image/png");a.click();};im.src=img(city.ph);};
  opt();cur.next=()=>{if(!ADV&&gi<2){const v=gi===0?city.id:opts.querySelector("[data-v]").dataset.v;fill(v);return true;}return false;};}

/* ================= FINALE: THE WHOLE ROUTE ================= */
function stFinal(){camAll();cityStates(7);for(const id in cityG){if(id===HOME)continue;const v=VISIT.includes(id);cityG[id].dot.classList.remove("todo");cityG[id].dot.style.fill=v?"#7dff8a":"#5a6b8f";}
  const all=VISIT.length>=7;document.querySelector("#board .hd").textContent="ARRIVALS · 1 JAN";boardShow([[all?"ALL CITIES":VISIT.length+" CITIES","00:00","HAPPY NY",true],["2027","","ARRIVED"]]);
  hint(all?"Midnight has gone round the whole Earth!":"What a journey! Happy New Year!");
  panel(`<div class="say" style="font-family:var(--disp)">HAPPY NEW YEAR!</div><button class="btn" id="rp">Replay the journey</button> <button class="btn ghost" id="pp">My passport</button>`);
  $("rp").onclick=replay;$("pp").onclick=()=>openPass();fireworks(3500);let k=0;cur.next=()=>{if(k===0){k=1;replay();return true;}return false;};}
function replay(){const trs=LEG.filter(Boolean).map(l=>l.trail).filter(Boolean);trs.forEach(t=>{t.g.style.opacity=0;});let i=0;
  const nx=()=>{if(i>=trs.length){fireworks(2500);return;}const t=trs[i];t.g.style.transition="opacity .6s";t.g.style.opacity=1;const c=cityG[VISIT[i]];if(c)c.dot.animate([{r:24/ZOOM,fill:"#ffd84d"},{r:11/ZOOM}],{duration:900});sDing();i++;later(nx,1300);};nx();}

/* ================= CERTIFICATE = the passport page, one for each traveller ================= */
function loadImg(k){return new Promise(r=>{const i=new Image();i.crossOrigin="anonymous";i.onload=()=>r(i);i.onerror=()=>r(null);i.src=img(k);});}
async function certFor(p){const c=document.createElement("canvas");c.width=1600;c.height=1000;const x=c.getContext("2d");const bg=await loadImg("ps_open");
  x.fillStyle="#0b1630";x.fillRect(0,0,1600,1000);const pw=1500,ph=pw*733/1178;const ox=50,oy=(1000-ph)/2+30;if(bg)x.drawImage(bg,ox,oy,pw,ph);
  x.fillStyle="#ffd84d";x.textAlign="center";x.font="900 54px Georgia,serif";x.fillText("WORLD TRAVELLER · 2027",800,70);
  const pe=PEOPLE[p]||{};x.textAlign="left";x.fillStyle="#6d5d39";x.font="700 22px Georgia,serif";const L=ox+pw*.275,T=oy+ph*.2;
  x.fillText("NAME",L,T);x.fillStyle="#2a1d08";x.font="800 44px Georgia,serif";x.fillText(pe.name||"Traveller",L,T+48);
  x.fillStyle="#6d5d39";x.font="700 22px Georgia,serif";x.fillText("FAVOURITE CITY",L,T+100);x.fillStyle="#2a1d08";x.font="800 38px Georgia,serif";x.fillText(pe.fav||"",L,T+144);
  if(WISHES.length){x.fillStyle="#6d5d39";x.font="700 22px Georgia,serif";x.fillText(ADV?"MY RESOLUTIONS":"MY WISHES",ox+pw*.06,oy+ph*.66);x.fillStyle="#2a1d08";x.font="700 28px Georgia,serif";const ws=WISHES.length>4?[...WISHES.slice(0,3),"… and "+(WISHES.length-3)+" more"]:WISHES;ws.forEach((w,i)=>x.fillText("· "+w,ox+pw*.06,oy+ph*.62+40+i*36));}
  VISIT.forEach((id,i)=>{if(!STAMPED.has(id))return;const s=STOPS.find(z=>z.id===id);const col=i%3,row=Math.floor(i/3);const cx=ox+pw*(.6+col*.14),cy=oy+ph*(.2+row*.28);
    x.save();x.translate(cx,cy);x.rotate(((i%2?7:-6)+(i%3))*Math.PI/180);x.globalAlpha=.88;x.strokeStyle=s.col;x.fillStyle=s.col;x.lineWidth=5;const w=180,h=118;
    x.beginPath();if(s.br==="50%")x.ellipse(0,0,w/2,h/2,0,0,7);else if(x.roundRect)x.roundRect(-w/2,-h/2,w,h,16);else x.rect(-w/2,-h/2,w,h);x.stroke();
    x.textAlign="center";x.font="900 24px 'Courier New',monospace";x.fillText(s.id.toUpperCase(),0,-6);x.font="800 15px 'Courier New',monospace";x.fillText(s.country+" · 31 DEC",0,18);const lg=LEG.find(l=>l&&l.city===id);x.fillText("BY "+((lg&&lg.by)||"plane").toUpperCase(),0,38);x.restore();});
  return c.toDataURL("image/png");}
async function stCert(){setBd("g_lanterns");const ce=$("cert");ce.style.backgroundImage=`linear-gradient(rgba(2,8,24,.6),rgba(2,8,24,.6)),url("${img("g_lanterns")}")`;ce.classList.add("on");ce.innerHTML=`<div class="plate" style="padding:10px 20px">Printing…</div>`;
  const me=stepIdx;const urls=[];for(let p=0;p<TRAV;p++)urls.push(await certFor(p));if(stepIdx!==me)return;let cp=0;
  const draw=()=>{const nm=(PEOPLE[cp]&&PEOPLE[cp].name)||"Traveller";ce.innerHTML=`<img src="${urls[cp]}" alt="certificate"><div class="tabs">${TRAV>1?urls.map((_,i)=>`<button class="btn ${i===cp?"":"ghost"}" data-i="${i}">${esc((PEOPLE[i]&&PEOPLE[i].name)||"Traveller "+(i+1))}</button>`).join(""):""}<a class="btn" id="dl" download="World_Traveller_${nm.replace(/\W+/g,"_")}.png" href="${urls[cp]}" style="text-decoration:none">Save</a><button class="btn blue" id="cb">Bonus games</button></div>`;
    ce.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{cp=+b.dataset.i;draw();});$("cb").onclick=openBonus;};draw();confetti(160);sDing();
  cur.next=()=>{if(cp<TRAV-1){cp++;draw();return true;}openBonus();return true;};}
</script>
