<script>
/* ================= LEG · GAME ================= */
function stGame(st){const s=cityOf(st.k);({Sydney:gSydney,Tokyo:gTokyo,Copenhagen:gCph,Madrid:gMadrid,London:gLondon,Rio:gRio,"New York":gNY})[s.id](s,st);}
function bigTxt(t,x,y,col){stage.querySelectorAll(".big").forEach(e=>e.remove());const b=el("div","big",t);b.style.left=x;b.style.top=y;b.style.transform="translate(-50%,-50%)";if(col)b.style.color=col;stage.appendChild(b);b.animate([{transform:"translate(-50%,-50%) scale(1.6)",opacity:0},{transform:"translate(-50%,-50%) scale(1)",opacity:1}],{duration:350});return b;}
function happy(){bigTxt("HAPPY NEW YEAR!","50%","40%","#ffd84d");fireworks(4500);confetti(140);}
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
      if(cards.every(z=>z.classList.contains("used")))later(()=>{bigTxt("12 minutes of fireworks!","50%","30%","#ffd84d");fireworks(3000);},1200);};return c;});
  cur.next=()=>{const c=cards.find(z=>!z.classList.contains("used"));if(c){c.click();return true;}return false;};}

/* TOKYO · listen and tap the picture — the temple bell rings */
function gTokyo(s){const c=$("city");c.classList.add("on");$("cityPh").style.backgroundImage=`url("${img("c2_tokyo_nobell")}")`;$("cityPh").className="ph";const t=taskLayer();
  const bw=el("div","bellwrap");bw.style.cssText="left:69.5%;top:26%;width:13%";bw.innerHTML=`<img src="${img("w_temple_bell")}" alt="" style="width:100%;display:block">`;t.appendChild(bw);
  hint("Listen and tap the picture. Ring the bell!");const cnt=counterBox("w_bell","0 / 8");
  const box=el("div","tbox plate");box.style.bottom="4%";t.appendChild(box);
  const order=shuffle(SUITW);let r=0,busy=false;
  const round=()=>{if(r>=order.length){box.innerHTML=`<div class="say">108 rings! A clean start for the new year.</div>`;happy();return;}busy=false;const [w]=order[r];
    const opts=shuffle([order[r],...shuffle(SUITW.filter(x=>x[0]!==w)).slice(0,2)]);
    box.innerHTML=`<div class="q" style="display:flex;align-items:center;justify-content:center;gap:12px">Listen <button class="tb" id="spk" title="Listen again" style="display:inline-flex"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg></button></div><div class="opts">${opts.map(([x,k])=>`<button class="opt" data-w="${x}" style="min-width:clamp(80px,15cqh,150px)"><img src="${img(k)}" alt=""></button>`).join("")}</div>`;
    $("spk").onclick=()=>sayW(w);later(()=>sayW(w),400);
    box.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{if(busy)return;if(b.dataset.w!==w){b.classList.add("bad");wigg(b);return;}busy=true;b.classList.add("ok");b.insertAdjacentHTML("beforeend",`<span>${w}</span>`);
      bw.classList.remove("ring");void bw.offsetWidth;bw.classList.add("ring");sGong();for(let i=0;i<3;i++)later(()=>{const p=el("div","ripple");p.style.left="76%";p.style.top="44%";t.appendChild(p);later(()=>p.remove(),1700);},i*300);
      r++;cnt.textContent=r+" / 8";later(round,1900);});};
  round();cur.next=()=>{if(r>=order.length)return false;if(busy)return true;const w=order[r][0];box.querySelector(`[data-w="${w}"]`).click();return true;};}

/* COPENHAGEN · jump off the chair at midnight */
function gCph(s){const sc=scene("g_cph_room",null,null);hint(ADV?"Stand on your chair too! Press JUMP exactly at 00:00:00.":"Stand up! Press JUMP at midnight!");
  const ch=el("img","sprite");ch.src=img("j_chair");ch.style.cssText="left:50%;bottom:6%;height:32%;transform:translateX(-50%);z-index:2";sc.appendChild(ch);
  const boy=el("img","sprite");boy.src=img("j_boy_ready");boy.style.cssText="left:50%;bottom:22%;height:52%;transform:translateX(-50%);z-index:3;transition:bottom .35s ease-out,left .5s ease-out";sc.appendChild(boy);
  const p=panel(`<div class="clockd" id="ck">23:59:50</div><div style="margin-top:12px"><button class="btn" id="cs">Start the clock</button> <button class="btn blue" id="cj" style="display:none">JUMP!</button></div><div class="why" id="cw" style="color:#ffd27a"></div>`);p.style.bottom="auto";p.style.top="30%";p.style.left="20%";p.style.minWidth="0";
  let t0=0,run=false,done=false,auto=false,tick=null;
  const reset=()=>{run=false;clearInterval(tick);boy.src=img("j_boy_ready");boy.style.bottom="22%";boy.style.left="50%";($("ck")||{}).textContent="23:59:50";($("ck")||document.createElement("i")).classList.remove("zero");$("cs").style.display="";$("cj").style.display="none";};
  const start=()=>{if(run||done)return;run=true;t0=performance.now();$("cs").style.display="none";$("cj").style.display="";($("cw")||{}).textContent="";
    tick=setInterval(()=>{const e=(performance.now()-t0)/1000;const sec=Math.floor(e);if(sec<10){($("ck")||{}).textContent="23:59:"+(50+sec);tone(1200,.04,"square",.03);}else{($("ck")||{}).textContent="00:00:00";($("ck")||document.createElement("i")).classList.add("zero");if(auto)jump();}
      if(e>11.6&&run){run=false;clearInterval(tick);($("cw")||{}).textContent="Too late! Try again.";sNo();later(reset,1400);}},50);timers.push(tick);};
  const jump=()=>{if(!run||done)return;const e=(performance.now()-t0)/1000;if(e<10){($("cw")||{}).textContent="Wait! It's not midnight yet.";sNo();return;}
    done=true;run=false;clearInterval(tick);boy.src=img("j_boy_air");boy.style.bottom="36%";boy.style.left="62%";noise(.3,.2,1500);
    later(()=>{boy.src=img("j_boy_land");boy.style.bottom="5%";boy.style.left="70%";sThump();($("cw")||{}).textContent="";$("cj").style.display="none";happy();bigTxt("We jumped into the New Year!","50%","34%","#ffd84d");},450);};
  $("cs").onclick=start;$("cj").onclick=jump;
  cur.next=()=>{if(done)return false;if(!run){start();auto=true;return true;}auto=true;return true;};}

/* MADRID · twelve grapes on twelve chimes */
const NUMW=["one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
function gMadrid(s){cityPhoto(s);const t=taskLayer();hint("Listen to the clock. Eat one grape on every chime! Count in English.");
  const pl=el("img","sprite");pl.src=img("m_plate");pl.style.cssText="left:50%;bottom:0;height:48%;transform:translateX(-50%)";t.appendChild(pl);
  const gr=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2-Math.PI/2,rad=i<8?1:.45;const ring=i<8?0:1;const aa=ring?(i-8)/4*Math.PI*2:a;
    const g=el("img","grape");g.src=img("m_grape"+(1+i%3));const R=ring?7:15.5;g.style.cssText=`left:${50+Math.cos(aa)*R*0.56}%;top:${76+Math.sin(aa)*R}%;height:7.5%`;t.appendChild(g);gr.push(g);}
  const cnt=counterBox("m_grape1","0 / 12");const p=panel(`<button class="btn" id="mst">Start the chimes</button>`);let run=false,ch=-1,eaten=0,iv=null,auto=false;
  const eat=g=>{if(!g.classList.contains("glow"))return wigg(g);g.classList.remove("glow");g.classList.add("eat");eaten++;cnt.textContent=eaten+" / 12";tone(880,.08,"sine",.05);};
  gr.forEach(g=>g.onclick=()=>eat(g));
  const chime=()=>{ch++;gr.forEach(g=>g.classList.remove("glow"));if(ch>=12){clearInterval(iv);run=false;panel(`<div class="say">You ate <i>${eaten}</i> grapes! Twelve lucky months!</div>`);happy();return;}
    sChime();bigTxt(NUMW[ch],"18%","40%","#fff");const g=gr.filter(x=>!x.classList.contains("eat"))[0];if(g){g.classList.add("glow");if(auto)later(()=>eat(g),700);}};
  $("mst").onclick=()=>{if(run||ch>=12)return;run=true;panel(null);chime();iv=setInterval(chime,1800);timers.push(iv);};
  cur.next=()=>{if(ch>=12)return false;if(!run){auto=true;$("mst").click();return true;}auto=true;const g=gr.find(x=>x.classList.contains("glow"));if(g)eat(g);return true;};}

/* LONDON · count down with Big Ben: find 10 … 1 (no voice — the class counts) */
function gLondon(s){cityPhoto(s);const t=taskLayer();hint("Count down with Big Ben! Find the numbers from 10 to 1 and say them.");
  const spots=shuffle([[32,22],[44,30],[60,18],[86,24],[36,52],[58,48],[84,56],[30,76],[64,72],[88,82]]);let need=10;
  const tiles=[];for(let n=1;n<=10;n++){const b=el("button","tile",String(n));const [x,y]=spots[n-1];b.style.left=x+"%";b.style.top=y+"%";b.style.transform="translate(-50%,-50%)";t.appendChild(b);tiles.push(b);
    b.onclick=()=>{if(b.classList.contains("ok"))return;if(n!==need){wigg(b);return;}b.classList.add("ok");sBong();need--;if(need===0)later(fin,600);};}
  let tz=0;const fin=()=>{happy();if(!ADV)return;later(()=>{tz=1;const p=panel(`<div class="q">It's midnight in London. What time is it in Moscow?</div><div class="opts" id="tz1">${["9 p.m.","midnight","3 a.m."].map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join("")}</div>`);
      p.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{if(+b.dataset.j!==2){wigg(b);return;}b.classList.add("ok");sYes();tz=2;later(()=>{const p2=panel(`<div class="q">And in New York?</div><div class="opts">${["7 p.m.","5 a.m.","midnight"].map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join("")}</div><div class="ans" id="tza"></div>`);
        p2.querySelectorAll("[data-j]").forEach(c=>c.onclick=()=>{if(+c.dataset.j!==0){wigg(c);return;}c.classList.add("ok");sYes();tz=3;$("tza").textContent="Three time zones — three different times!";});},900);});},2500);};
  cur.next=()=>{if(need>0){tiles[need-1].click();return true;}if(ADV&&tz<3){if(tz===0)return true;const b=$("panel").querySelector(`[data-j="${tz===1?2:0}"]`);if(b)b.click();return true;}return false;};}

/* RIO · jump over seven waves, then make a wish */
function gRio(s){const sc=scene("g_rio_beach",null,null);hint("Jump over seven waves! Press JUMP when the wave is at the yellow line.");
  const jl=el("div","jumpline");sc.appendChild(jl);const t=$("task");t.classList.add("on");t.innerHTML="";const cnt=counterBox(null,"0 / 7");
  const p=panel(`<button class="btn" id="rs">Start the waves</button> <button class="btn blue" id="rj" style="display:none">JUMP!</button><div class="why" id="rw" style="color:#ffd27a"></div>`);p.style.bottom="auto";p.style.top="12%";
  let jumped=0,wave=null,wt0=0,run=false,auto=false,hit=false;const DUR=3400;
  const inWin=()=>{if(!wave)return false;const e=(performance.now()-wt0)/DUR;return e>.74&&e<.9;};
  const spawn=()=>{if(jumped>=7)return;hit=false;wave=el("img","wave");wave.src=img(["wave_low","wave_crest","wave_foam"][jumped%3]);sc.appendChild(wave);wt0=performance.now();
    const a=wave.animate([{left:"55%",top:"44%",width:"18%",opacity:.4},{left:"50%",top:"80%",width:"90%",opacity:1,offset:.8},{left:"50%",top:"104%",width:"130%",opacity:.9}],{duration:DUR,easing:"ease-in"});
    const w=wave;a.onfinish=()=>{w.remove();if(!hit&&run){($("rw")||{}).textContent="Missed! Here comes the next wave.";}if(run)later(spawn,500);};
    const chk=setInterval(()=>{jl.classList.toggle("hot",inWin());if(auto&&inWin()&&!hit)jump();if(!w.isConnected)clearInterval(chk);},60);timers.push(chk);};
  const jump=()=>{if(!run)return;if(!inWin()){($("rw")||{}).textContent="Wait for the wave!";sNo();return;}if(hit)return;hit=true;jumped++;cnt.textContent=jumped+" / 7";($("rw")||{}).textContent="";sSplash();
    sc.animate([{transform:"translateY(0)"},{transform:"translateY(-6%)"},{transform:"translateY(0)"}],{duration:500,easing:"ease-out"});
    for(let i=0;i<14;i++){const d=el("div");d.style.cssText=`position:absolute;left:${30+Math.random()*40}%;top:84%;width:10px;height:10px;border-radius:50%;background:#e9fbff;z-index:41;pointer-events:none`;sc.appendChild(d);d.animate([{transform:"translate(0,0)",opacity:1},{transform:`translate(${Math.random()*200-100}px,${-80-Math.random()*120}px)`,opacity:0}],{duration:700}).onfinish=()=>d.remove();}
    if(jumped>=7){run=false;later(wish,900);}};
  $("rs").onclick=()=>{if(run||jumped>=7)return;run=true;$("rs").style.display="none";$("rj").style.display="";spawn();};$("rj").onclick=jump;
  let wished=false;const wish=()=>{$("rj").style.display="none";const items=ADV?["good luck","happiness","good friends","a trip abroad","peace","good marks"]:GIFTS.slice(0,8);
    const pp=panel(`<div class="q">${ADV?"Seven waves! Make a wish: <span class='gold'>I wish for …</span>":"Seven waves! Make a wish: <span class='gold'>I want …</span>"}</div><div>${ADV?items.map(w=>`<span class="chip" data-w="${w}">${w}</span>`).join(""):items.map(([w,k])=>`<span class="gift" data-w="${w}"><img src="${img(k)}" alt=""><span>${w}</span></span>`).join("")}</div>`);
    pp.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{if(wished)return;wished=true;b.classList.add("on");sYes();floatTxt(ADV?"I wish for "+b.dataset.w+"!":"I want "+b.dataset.w+"!",SW()*.4,SH()*.4);fireworks(2500);});};
  cur.next=()=>{if(jumped<7){if(!run){auto=true;$("rs").click();}auto=true;return true;}if(!wished){const b=$("panel").querySelector("[data-w]");if(b){b.click();return true;}}return false;};}

/* NEW YORK · the ball drops: big numbers, no voice — the class counts */
function gNY(s){cityPhoto(s);const t=taskLayer();hint("Count down together! Ten, nine, eight…");
  const ball=el("img","sprite");ball.src=img("w_ny_ball");ball.style.cssText="left:55%;top:1%;width:9%;transform:translateX(-50%);filter:drop-shadow(0 0 24px #9fe6ff) drop-shadow(0 0 40px #fff);transition:top 10s linear";t.appendChild(ball);
  const p=panel(`<button class="btn" id="ns">Start the countdown</button>`);let run=false,done=false;
  $("ns").onclick=()=>{if(run)return;run=true;panel(null);ball.style.top="24%";let n=10;const tk=()=>{if(n===0){done=true;happy();bigTxt("HAPPY NEW YEAR!","50%","40%","#ffd84d");return;}bigTxt(String(n),"80%","45%","#fff");tone(900,.06,"square",.03);n--;later(tk,1000);};tk();};
  cur.next=()=>{if(done)return false;if(!run){$("ns").click();}return true;};}
</script>
