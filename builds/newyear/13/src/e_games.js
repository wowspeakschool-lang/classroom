<script>
/* ================= LEG · GAME ================= */
function stGame(st){const s=cityOf(st.k);({Sydney:gSydney,Tokyo:gTokyo,Copenhagen:gCph,Madrid:gMadrid,London:gLondon,Rio:gRio,"New York":gNY})[s.id](s,st);}
function bigTxt(t,x,y,col){stage.querySelectorAll(".big").forEach(e=>e.remove());const b=el("div","big",t);b.style.left=x;b.style.top=y;b.style.transform="translate(-50%,-50%)";if(col)b.style.color=col;stage.appendChild(b);b.animate([{transform:"translate(-50%,-50%) scale(1.6)",opacity:0},{transform:"translate(-50%,-50%) scale(1)",opacity:1}],{duration:350});return b;}
/* each city celebrates in its own way; fireworks only in Sydney, London and the finale */
function rain(n,mk,dur){for(let i=0;i<n;i++){const d=mk(i);stage.appendChild(d);const x0=Math.random()*100;d.style.left=x0+"%";d.style.top="-4%";
  d.animate([{transform:"translate(0,0) rotate(0)"},{transform:`translate(${Math.random()*160-80}px,${SH()*1.12}px) rotate(${Math.random()*540}deg)`}],{duration:dur+Math.random()*dur*.8,delay:Math.random()*1800,easing:"ease-in",fill:"backwards"}).onfinish=()=>d.remove();}}
function celebrate(kind){
  if(kind==="fw"){fireworks(4200);return;}
  if(kind==="snow"){rain(90,()=>{const d=el("div","petal");const z=4+Math.random()*7;d.style.cssText+=`width:${z}px;height:${z}px;border-radius:50%;background:#fff;opacity:.9;box-shadow:0 0 6px #fff`;return d;},4200);
    for(let i=0;i<4;i++)later(()=>{const p=el("div","ripple");p.style.left="76%";p.style.top="44%";$("task").appendChild(p);later(()=>p.remove(),1700);},i*450);sGong();return;}
  if(kind==="streamers"){confetti(120);rain(26,i=>{const d=el("div","petal");d.style.cssText+=`width:6px;height:${50+Math.random()*60}px;border-radius:3px;background:hsl(${i*37%360},85%,60%)`;return d;},3600);return;}
  if(kind==="gold"){for(let i=0;i<70;i++){const d=el("div","petal");const z=6+Math.random()*12;d.style.cssText+=`left:${Math.random()*100}%;top:${Math.random()*80}%;width:${z}px;height:${z}px;border-radius:50%;background:radial-gradient(#fff8c0,#ffcf3a 55%,transparent 70%)`;stage.appendChild(d);
      d.animate([{transform:"scale(0)",opacity:0},{transform:"scale(1.4)",opacity:1},{transform:"scale(0)",opacity:0}],{duration:1400,delay:Math.random()*2600}).onfinish=()=>d.remove();}
    for(let i=0;i<6;i++)later(()=>tone(1568+i*110,.35,"sine",.04),i*180);return;}
  if(kind==="petals"){rain(70,()=>{const d=el("div","petal");const z=10+Math.random()*12;d.style.cssText+=`width:${z}px;height:${z*.7}px;background:#fffdf4;box-shadow:0 0 4px rgba(255,255,255,.8)`;return d;},5200);return;}
  if(kind==="confetti"){confetti(220);later(()=>confetti(120),1200);return;}}
function happy(kind,line){stage.classList.add("fin");const h=el("div","hny",`<b>HAPPY NEW YEAR!</b>${line?`<span>${line}</span>`:""}`);stage.appendChild(h);
  h.animate([{transform:"translate(-50%,-50%) scale(.6)",opacity:0},{transform:"translate(-50%,-50%) scale(1)",opacity:1}],{duration:600,easing:"cubic-bezier(.3,1.4,.6,1)"});cleanups.push(()=>{h.remove();stage.classList.remove("fin");});
  later(()=>celebrate(kind||"confetti"),150);}
function counterBox(icon,txt){const c=el("div","counter plate",`${icon?`<img src="${img(icon)}" alt="">`:""}<span>${txt}</span>`);($("scene").classList.contains("on")?$("scene"):$("task")).appendChild(c);return c.querySelector("span");}
function sprite(k,css){const i=el("img","sprite");i.src=img(k);i.style.cssText+=css;$("task").appendChild(i);return i;}

/* SYDNEY · say the word, launch a rocket */
function gSydney(s){cityPhoto(s,true);const t=taskLayer();hint(ADV?"Look at the picture. Say the word and make a sentence — then launch a rocket!":"Look. Say the word. Tap — launch a rocket!");
  const box=el("div","tbox",`<div class="cards"></div>`);t.appendChild(box);
  const cards=shuffle(SUITW).map(([w,k])=>{const c=el("div","wc",`<img src="${img(k)}" alt=""><span></span>`);box.firstChild.appendChild(c);
    c.onclick=()=>{if(c.classList.contains("used"))return;c.classList.add("used","ok");c.querySelector("span").textContent=w;sayW(w);
      const [x,y]=rel(c);const r=el("img","sprite");r.src=img("w_rocket");r.style.cssText=`left:${x}px;top:${y}px;height:${SH()*.11}px;transform:translate(-50%,-50%)`;t.appendChild(r);
      const tx=SW()*(.15+Math.random()*.7),ty=SH()*(.12+Math.random()*.2);noise(.9,.06,3000);
      r.animate([{left:x+"px",top:y+"px"},{left:tx+"px",top:ty+"px"}],{duration:900,easing:"ease-in"}).onfinish=()=>{r.remove();burst(tx,ty);};
      if(cards.every(z=>z.classList.contains("used")))later(()=>happy("fw","12 minutes of fireworks over the harbour!"),1200);};return c;});
  cur.next=()=>{const c=cards.find(z=>!z.classList.contains("used"));if(c){c.click();return true;}return false;};}

/* TOKYO · listen and tap the picture — the temple bell rings */
function gTokyo(s){setBd("c2_tokyo_nobell");const c=$("city");c.classList.add("on");$("cityPh").style.backgroundImage=`url("${img("c2_tokyo_nobell")}")`;$("cityPh").className="ph";const t=taskLayer();
  const bw=el("div","bellwrap");bw.style.cssText="left:69.5%;top:26%;width:13%";bw.innerHTML=`<img src="${img("w_temple_bell")}" alt="" style="width:100%;display:block">`;t.appendChild(bw);
  hint("Listen and tap the picture. Ring the bell!");const cnt=counterBox("w_bell","0 / 8");
  const box=el("div","tbox plate");box.style.bottom="4%";box.style.width="min(74cqw,820px)";t.appendChild(box);
  const order=shuffle(SUITW);let r=0,busy=false;
  const round=()=>{if(r>=order.length){happy("snow","108 rings — a clean start for the new year!");return;}busy=false;const [w]=order[r];
    const opts=shuffle([order[r],...shuffle(SUITW.filter(x=>x[0]!==w)).slice(0,2)]);
    box.innerHTML=`<div class="q" style="display:flex;align-items:center;justify-content:center;gap:12px">Listen <button class="tb" id="spk" title="Listen again" style="display:inline-flex"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg></button></div><div class="opts">${opts.map(([x,k])=>`<button class="opt" data-w="${x}"><img src="${img(k)}" alt="" style="height:clamp(70px,17cqh,180px)"></button>`).join("")}</div>`;
    $("spk").onclick=()=>sayW(w);later(()=>sayW(w),400);
    box.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{if(busy)return;if(b.dataset.w!==w){b.classList.add("bad");wigg(b);return;}busy=true;b.classList.add("ok");b.insertAdjacentHTML("beforeend",`<span>${w}</span>`);
      bw.classList.remove("ring");void bw.offsetWidth;bw.classList.add("ring");sGong();for(let i=0;i<3;i++)later(()=>{const p=el("div","ripple");p.style.left="76%";p.style.top="44%";t.appendChild(p);later(()=>p.remove(),1700);},i*300);
      r++;cnt.textContent=r+" / 8";later(round,1900);});};
  round();cur.next=()=>{if(r>=order.length)return false;if(busy)return true;const w=order[r][0];box.querySelector(`[data-w="${w}"]`).click();return true;};}

/* COPENHAGEN · jump off the chair at midnight */
function gCph(s){const sc=scene("g_cph_room",null,null);hint(ADV?"Stand on your chair too! Press JUMP exactly at 00:00:00.":"Stand up! Press JUMP at midnight!");
  const ch=el("img","sprite");ch.src=img("j_chair");ch.style.cssText="left:50%;bottom:6%;height:32%;transform:translateX(-50%);z-index:2";sc.appendChild(ch);
  const boy=el("img","sprite");boy.src=img("j_boy_ready");boy.style.cssText="left:50%;bottom:19%;height:52%;transform:translateX(-50%);z-index:3;transition:bottom .35s ease-out,left .5s ease-out";sc.appendChild(boy);
  const p=panel(`<div class="clockd" id="ck">23:59:50</div><div style="margin-top:12px"><button class="btn" id="cs">Start the clock</button> <button class="btn blue" id="cj" style="display:none">JUMP!</button></div><div class="why" id="cw" style="color:#ffd27a"></div>`);p.style.bottom="auto";p.style.top="30%";p.style.left="20%";p.style.minWidth="0";
  let t0=0,run=false,done=false,auto=false,tick=null,last=-1;
  const reset=()=>{run=false;last=-1;clearInterval(tick);boy.src=img("j_boy_ready");boy.style.bottom="19%";boy.style.left="50%";($("ck")||{}).textContent="23:59:50";($("ck")||document.createElement("i")).classList.remove("zero");$("cs").style.display="";$("cj").style.display="none";};
  const start=()=>{if(run||done)return;run=true;t0=performance.now();$("cs").style.display="none";$("cj").style.display="";($("cw")||{}).textContent="";
    tick=setInterval(()=>{const e=(performance.now()-t0)/1000;const sec=Math.floor(e);if(sec<10){($("ck")||{}).textContent="23:59:"+(50+sec);if(sec!==last){last=sec;tone(sec%2?1150:1500,.05,"square",.035);}}else{($("ck")||{}).textContent="00:00:00";($("ck")||document.createElement("i")).classList.add("zero");if(auto)jump();}
      if(e>13.5&&run){run=false;clearInterval(tick);($("cw")||{}).textContent="Too late! Try again.";sNo();later(reset,1400);}},50);timers.push(tick);};
  const jump=()=>{if(!run||done)return;const e=(performance.now()-t0)/1000;if(e<10){($("cw")||{}).textContent="Wait! It's not midnight yet.";sNo();return;}
    done=true;run=false;clearInterval(tick);boy.src=img("j_boy_air");boy.style.bottom="36%";boy.style.left="62%";noise(.3,.2,1500);
    later(()=>{boy.src=img("j_boy_land");boy.style.bottom="2%";boy.style.left="70%";sThump();($("cw")||{}).textContent="";$("cj").style.display="none";happy("streamers","We jumped into the New Year!");},450);};
  $("cs").onclick=start;$("cj").onclick=jump;
  cur.next=()=>{if(done)return false;if(!run){start();auto=true;return true;}auto=true;return true;};}

/* MADRID · twelve grapes on twelve chimes: one grape appears on the plate on every chime */
const NUMW=["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
function gMadrid(s){const c=$("city");c.classList.add("on");setBd("fd_madrid_v1");$("cityPh").style.backgroundImage=`url("${img("fd_madrid_v1")}")`;$("cityPh").className="ph";const t=taskLayer();
  hint(ADV?"Listen to the clock. On every chime a grape appears — eat it! Count in English.":"On every chime — eat a grape! Count: one, two, three…");
  const SL=[];for(let i=0;i<9;i++){const a=i/9*Math.PI*2-Math.PI/2;SL.push([49+Math.cos(a)*15,79+Math.sin(a)*8.2]);}for(let i=0;i<3;i++){const a=i/3*Math.PI*2+.4;SL.push([49+Math.cos(a)*5,79+Math.sin(a)*2.8]);}
  const cnt=counterBox("m_grape1","0 / 12");panel(`<button class="btn" id="mst">Start the chimes</button>`);let run=false,ch=-1,eaten=0,iv=null,fin=false;const live=[];
  const finish=()=>{if(fin)return;fin=true;happy("gold",`You ate ${eaten} grapes — twelve lucky months!`);};
  const eat=g=>{if(!g.isConnected||g.classList.contains("eat"))return;g.classList.add("eat");live.splice(live.indexOf(g),1);eaten++;cnt.textContent=eaten+" / 12";tone(880,.08,"sine",.05);later(()=>g.remove(),350);if(ch>=11&&!live.length)later(finish,700);};
  const chime=()=>{ch++;if(ch>=12){clearInterval(iv);run=false;return;}
    sChime();bigTxt(NUMW[ch],"16%","26%","#fff");const g=el("img","grape");g.src=img("m_grape"+(1+ch%3));const [x,y]=SL[ch];g.style.cssText=`left:${x}%;top:${y}%;height:11%`;t.appendChild(g);
    g.animate([{transform:"translate(-50%,-160%) scale(.3)",opacity:0},{transform:"translate(-50%,-50%) scale(1)",opacity:1}],{duration:380,easing:"cubic-bezier(.3,1.5,.6,1)"});g.onclick=()=>eat(g);live.push(g);};
  $("mst").onclick=()=>{if(run||ch>=0)return;run=true;panel(null);chime();iv=setInterval(chime,1800);timers.push(iv);};
  cur.next=()=>{if(fin)return false;if(ch<0){$("mst").click();return true;}if(ch>=11){live.slice().forEach(eat);finish();return true;}return true;};}

/* LONDON · count down with Big Ben: find 10 … 1 (no voice — the class counts) */
function gLondon(s){cityPhoto(s);const t=taskLayer();hint("Count down with Big Ben! Find the numbers from 10 to 1 and say them.");
  const spots=shuffle([[32,22],[44,30],[60,18],[86,24],[36,52],[58,48],[84,56],[30,76],[64,72],[88,82]]);let need=10;
  const tiles=[];for(let n=1;n<=10;n++){const b=el("button","tile",String(n));const [x,y]=spots[n-1];b.style.left=x+"%";b.style.top=y+"%";b.style.transform="translate(-50%,-50%)";t.appendChild(b);tiles.push(b);
    b.onclick=()=>{if(b.classList.contains("ok"))return;if(n!==need){wigg(b);return;}b.classList.add("ok");sBong();need--;if(need===0)later(fin,600);};}
  let tz=0;const fin=()=>{happy("fw","Big Ben strikes twelve!");if(!ADV)return;later(()=>{stage.classList.remove("fin");stage.querySelectorAll(".hny").forEach(e=>e.remove());tiles.forEach(b=>b.style.display="none");tz=1;const p=panel(`<div class="q">It's midnight in London. What time is it in Moscow?</div><div class="opts" id="tz1">${["9 p.m.","midnight","3 a.m."].map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join("")}</div>`);
      p.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{if(+b.dataset.j!==2){wigg(b);return;}b.classList.add("ok");sYes();tz=2;later(()=>{const p2=panel(`<div class="q">And in New York?</div><div class="opts">${["7 p.m.","5 a.m.","midnight"].map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join("")}</div><div class="ans" id="tza"></div>`);
        p2.querySelectorAll("[data-j]").forEach(c=>c.onclick=()=>{if(+c.dataset.j!==0){wigg(c);return;}c.classList.add("ok");sYes();tz=3;$("tza").textContent="Three time zones — three different times!";});},900);});},2500);};
  cur.next=()=>{if(need>0){tiles[need-1].click();return true;}if(ADV&&tz<3){if(tz===0)return true;const b=$("panel").querySelector(`[data-j="${tz===1?2:0}"]`);if(b)b.click();return true;}return false;};}

/* RIO · white clothes, white flowers and a wish (no waves game) */
function gRio(s){const sc=scene("g_rio_beach",ADV?"Make a wish for the new year!":"Make a wish!",ADV?"In Brazil people make a wish on New Year's Eve. Choose a wish and say: <span class='gold'>I wish for …</span>":"Choose a wish and say: <span class='gold'>I want …</span>");
  const items=ADV?["good luck","happiness","good friends","a trip abroad","peace","good marks"]:GIFTS.slice(0,8);let wished=0;
  const pp=panel(`<div>${ADV?items.map(w=>`<span class="chip" data-w="${w}">${w}</span>`).join(""):items.map(([w,k])=>`<span class="gift" data-w="${w}"><img src="${img(k)}" alt=""><span>${w}</span></span>`).join("")}</div>`);
  pp.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{if(b.classList.contains("on"))return;b.classList.add("on");sYes();wished++;floatTxt(ADV?"I wish for "+b.dataset.w+"!":"I want "+b.dataset.w+"!",SW()*.36,SH()*.42);
    if(wished===1)later(()=>celebrate("petals"),300);});
  cur.next=()=>{if(!wished){pp.querySelector("[data-w]").click();return true;}return false;};}

/* NEW YORK · the ball slides down the pole on top of the tower; big numbers, no voice — the class counts */
function gNY(s){cityPhoto(s);const t=taskLayer();hint("Count down together! Ten, nine, eight…");
  const patch=el("div");patch.style.cssText=`position:absolute;left:55.5%;top:8%;width:4.6%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:url("${img(s.ph)}") no-repeat;background-size:2174% auto;background-position:63.4% 4.3%;-webkit-mask:radial-gradient(#000 55%,transparent 72%);mask:radial-gradient(#000 55%,transparent 72%);z-index:40;pointer-events:none`;t.appendChild(patch);
  const pole=el("div");pole.style.cssText="position:absolute;left:55.5%;top:8%;height:9%;width:.45%;transform:translateX(-50%);background:linear-gradient(90deg,#6b7380,#c8ced8,#6b7380);z-index:40;pointer-events:none";t.appendChild(pole);
  const ball=el("img","sprite");ball.src=img("w_ny_ball");ball.style.cssText="left:55.5%;top:8%;width:4.4%;transform:translate(-50%,-50%);filter:drop-shadow(0 0 16px #9fe6ff) drop-shadow(0 0 30px #fff);transition:top 10s linear";t.appendChild(ball);
  panel(`<button class="btn" id="ns">Start the countdown</button>`);let run=false,done=false;
  $("ns").onclick=()=>{if(run)return;run=true;panel(null);ball.style.top="16.5%";let n=10;const tk=()=>{if(n===0){done=true;happy("confetti","The ball is down — welcome, 2027!");return;}bigTxt(String(n),"24%","46%","#fff");tone(900,.06,"square",.03);n--;later(tk,1000);};tk();};
  cur.next=()=>{if(done)return false;if(!run){$("ns").click();}return true;};}
</script>
