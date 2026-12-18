<script>
/* ================= PASSPORTS + STAMPS ================= */
const QBEG=[["What's your name?","My name is Anna."],["How old are you?","I'm thirteen."],["Where are you from?","I'm from Russia."],["What can you do?","I can play football."],["What do you like?","I like pizza."],["Have you got a pet?","Yes, I have a dog. / No, I haven't."],["What's your favourite colour?","My favourite colour is blue."]];
const QADV=[["What's your name?","My name is …"],["Where are you from?","I'm from …"],["Why are you here?","I'm here to see the New Year celebrations."],["How long will you stay?","I'll stay for one night — until midnight!"],["What's in your bag?","There's a passport, a camera and some warm clothes."],["Where are you going next?","I'm going to … next."],["What was your favourite city on this trip?","My favourite city was … because …"]];
function stampEl(s,land,i){const d=el("div","stamp"+(land?" land":""));d.style.setProperty("--c",s.col);d.style.setProperty("--r",((i%2?7:-6)+(i%3))+"deg");d.style.setProperty("--br",s.br);
  const lg=LEG.find(l=>l&&l.city===s.id);d.innerHTML=`${s.id.toUpperCase()}<small>${s.country}</small><small>31 DEC · ${(lg&&lg.by||"plane").toUpperCase()}</small>`;return d;}
function renderPass(landId){const g=$("pgrid");g.innerHTML="";const w=TRAV>2?"min(46cqw,62cqh*1.607)":TRAV===2?"min(47cqw,80cqh*1.607)":"min(86cqw,80cqh*1.607)";
  for(let p=0;p<TRAV;p++){const sp=el("div","pspread");sp.style.width=w;sp.style.backgroundImage=`url("${img("ps_open")}")`;
    const pe=PEOPLE[p]||{};sp.innerHTML=`<div class="who">${pe.name?`<small>NAME</small>${esc(pe.name)}`:`<small>TRAVELLER ${p+1}</small>`}${pe.fav?`<small>FAVOURITE CITY</small>${esc(pe.fav)}`:""}</div><div class="vs"></div>`;
    const vs=sp.querySelector(".vs");VISIT.forEach((id,i)=>{if(!STAMPED.has(id))return;const s=STOPS.find(x=>x.id===id);const st=stampEl(s,id===landId,i);if(id===landId)st.style.animationDelay=(p*.18+.5)+"s";vs.appendChild(st);});g.appendChild(sp);}
  $("pN").textContent=STAMPED.size;}
let afterPass=null;
function openPass(landId,autoClose){renderPass(landId);$("pass").classList.add("on");if(landId)later(sThump,550);if(autoClose)later(closePass,autoClose);}
function closePass(){if(!$("pass").classList.contains("on"))return false;$("pass").classList.remove("on");if(afterPass){const f=afterPass;afterPass=null;f();}return true;}
$("pBtn").onclick=()=>openPass();$("pClose").onclick=closePass;$("pBtnImg").src=img("ps_cover");
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
/* ================= FLIGHT ================= */
function smoothPath(pts){if(pts.length===2){const [a,b]=pts;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;const d=Math.hypot(b[0]-a[0],b[1]-a[1]);const lift=Math.min(260,d*.32);return `M${a[0]},${a[1]} Q${mx},${my-lift} ${b[0]},${b[1]}`;}
  let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=1;i<pts.length-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];d+=` Q${pts[i][0]},${pts[i][1]} ${i===pts.length-2?pts[i+1][0]:m[0]},${i===pts.length-2?pts[i+1][1]:m[1]}`;}return d;}
function legPoints(from,to,kind){const a=P(from),b=P(to);if(kind!=="ship")return [a,b];
  const key=OCEAN[from+"|"+to]?from+"|"+to:to+"|"+from;let w=(OCEAN[key]||[]).map(([lo,la])=>{const p=LL(lo,la);return [p[0],p[1]+MAP.y1];});if(!OCEAN[from+"|"+to])w=w.reverse();return [a,...w,b];}
function drawTrail(pts,kind,instant){const st=TRAILSTYLE[kind];const g=sv("g",{});const d=smoothPath(pts);
  const id="m"+Math.random().toString(36).slice(2);const mask=sv("mask",{id,maskUnits:"userSpaceOnUse",x:0,y:MAP.y1-400,width:W,height:H+800});const mp=sv("path",{d,stroke:"#fff","stroke-width":60,fill:"none","stroke-linecap":"round"});mask.appendChild(mp);svg.querySelector("defs").appendChild(mask);
  const mk=(o)=>{const p=sv("path",Object.assign({d,fill:"none",mask:`url(#${id})`,"stroke-linecap":"round"},o));p.dataset.w=o["stroke-width"];if(o["stroke-dasharray"])p.dataset.dash=o["stroke-dasharray"];return p;};
  if(st.glow){const q=mk({stroke:st.stroke,"stroke-width":st.w*3,opacity:.25,filter:"url(#soft)"});g.appendChild(q);}
  if(kind==="train")g.appendChild(mk({stroke:"#8a5a1a","stroke-width":2}));
  g.appendChild(mk({stroke:st.stroke,"stroke-width":st.w,"stroke-dasharray":st.dash}));
  $("trails").appendChild(g);const L=mp.getTotalLength();mp.setAttribute("stroke-dasharray",L+" "+L);mp.setAttribute("stroke-dashoffset",instant?0:L);sizeMarks(ZOOM);
  return {g,mask,path:mp,L,set:t=>mp.setAttribute("stroke-dashoffset",L*(1-t))};}
function removeTrail(t){if(!t)return;t.g.remove();t.mask.remove();}
function fly(from,to,kind,dur,done){const pts=legPoints(from,to,kind);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  const lift=kind==="ship"?0:Math.min(260,Math.hypot(pts[1][0]-pts[0][0],pts[1][1]-pts[0][1])*.32);
  CAM=viewBox(Math.min(...xs),Math.min(...ys)-lift,Math.max(...xs),Math.max(...ys),.25);
  const tr=drawTrail(pts,kind);later(()=>{const v=$("veh");const vh=VEH[kind];const hpx=Math.round(SH()*(vh.top?.16:.12));v.innerHTML=`<img src="${img(vh.img)}" alt="" style="height:${hpx}px">`;v.style.display="block";sEngine[kind]();
    const t0=performance.now();const goLeft=pts[pts.length-1][0]<pts[0][0];
    const step=now=>{if(!v.isConnected)return;let t=Math.min(1,(now-t0)/dur);const e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;tr.set(e);
      const p=tr.path.getPointAtLength(tr.L*e),q=tr.path.getPointAtLength(Math.min(tr.L,tr.L*e+3)),q0=tr.path.getPointAtLength(Math.max(0,tr.L*e-3));const [sx,sy]=toScreen(p.x,p.y,CAM);
      const ang=Math.atan2(q.y-q0.y,q.x-q0.x)*180/Math.PI;let tf=`translate(${sx}px,${sy}px) translate(-50%,-50%)`;
      if(vh.top)tf+=` rotate(${ang+90}deg)`;else tf+=goLeft?` rotate(${ang-180}deg)`:` scaleX(-1) rotate(${-ang}deg)`;
      v.style.transform=tf;if(t<1)requestAnimationFrame(step);else{v.style.display="none";done&&done();}};
    requestAnimationFrame(step);},1700);return tr;}
/* ================= STEPS ENGINE ================= */
const STEPS=[{id:"warm"},{id:"ticket"},{id:"suit"},{id:"pack"}];
const LEGSUB=["route","arrive","control","words","text","facts","food","game"];
for(let k=0;k<7;k++)LEGSUB.forEach(x=>STEPS.push({id:x,k}));
STEPS.push({id:"duty"},{id:"match"},{id:"cook"},{id:"wish"},{id:"pfill"},{id:"postcard"},{id:"final"},{id:"cert"});
let stepIdx=-1,cur={};
const cityOf=k=>STOPS.find(s=>s.id===VISIT[k]);
function resetLayers(){clearAll();panel(null);hint(null);["task","scene","cert","ticket","city","pass","board"].forEach(i=>$(i).classList.remove("on"));$("task").innerHTML="";$("scene").innerHTML="";$("veh").style.display="none";afterPass=null;
  $("cityPh").className="ph";$("cityT").className="ttl";$("cityT").innerHTML="";stage.querySelectorAll(".big,.float").forEach(e=>e.remove());}
function goStep(n){if(n<0||n>=STEPS.length)return;const st=STEPS[n];
  if(st.k!=null&&st.id!=="route"&&!VISIT[st.k]){/* cannot enter a city we have not chosen yet */let r=STEPS.findIndex(x=>x.id==="route"&&x.k===st.k);if(n<stepIdx){/*going back*/}n=r;}
  resetLayers();stepIdx=n;const s2=STEPS[n];cur={next:null};
  $("pg").textContent=s2.k!=null&&VISIT[s2.k]?`${VISIT[s2.k]} · ${LEGSUB.indexOf(s2.id)+1}/8`:"";
  $("pBtn").classList.toggle("on",n>=1);
  ({warm:stWarm,ticket:stTicket,suit:stSuit,pack:stPack,route:stRoute,arrive:stArrive,control:stControl,words:stWords,text:stText,facts:stFacts,food:stFood,game:stGame,
    duty:stDuty,match:stMatch,cook:stCook,wish:stWish,pfill:stPfill,postcard:stPostcard,final:stFinal,cert:stCert})[s2.id](s2);}
$("nextBtn").onclick=()=>{audio();if(stepIdx<0){$("go").click();return;}if($("bonus").classList.contains("on")){$("bonus").classList.remove("on");return;}if(closePass())return;if(cur.next&&cur.next()!==false)return;goStep(stepIdx+1);};
$("prevBtn").onclick=()=>{if($("bonus").classList.contains("on")){$("bonus").classList.remove("on");return;}if(closePass())return;if(stepIdx>0)goStep(stepIdx-1);};
document.addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA")return;if(e.key==="ArrowRight")$("nextBtn").click();if(e.key==="ArrowLeft")$("prevBtn").click();});
/* a helper: queue of actions for Next */
function nexter(list){let i=0;return ()=>{while(i<list.length){const f=list[i++];if(f()!==false)return true;}return false;};}

/* ================= 1 · WARM-UP ================= */
const WARM=[["u_tree_v2","We decorate the tree.","We always decorate the tree together."],["u_fireworks_v2","We watch fireworks.","At midnight we watch the fireworks."],["u_dinner_v2","We have a big dinner.","We have a big family dinner."],["u_presents_v2","We open presents.","We open our presents in the morning."],["u_friends_v2","I party with friends.","I celebrate with my friends."],["u_tv_v2","We watch TV.","We watch the New Year show on TV."]];
function stWarm(){const s=scene("g_home_eve",ADV?"How do you usually celebrate New Year?":"How do you celebrate New Year?",ADV?"Tap what you do. Then tell us more: <span class='gold'>We usually … · At midnight we …</span>":"Tap what you do. Say it!");
  const g=el("div","grid6");s.appendChild(g);
  WARM.forEach(([k,b,a])=>{const c=el("div","ph6 fadein",`<img src="${img(k)}" alt=""><div class="cp">${ADV?a:b}</div><div class="me2">Me too!</div>`);c.onclick=()=>{c.classList.toggle("on");if(c.classList.contains("on"))sYes();};g.appendChild(c);});
  const cs=[...g.children];cur.next=()=>{const c=cs.find(x=>!x.classList.contains("on"));if(c&&cs.filter(x=>x.classList.contains("on")).length<2){c.click();return true;}return false;};}

/* ================= 2 · TICKET + EMPTY PASSPORTS ================= */
function stTicket(){scene("g_airport","Your boarding pass",ADV?"Read it. Where does the journey start? How many cities?":"Where do we start? How many cities?");
  const t=$("ticket");t.style.backgroundImage=`url("${img("tk_boarding_pass")}")`;
  t.innerHTML=`<div class="bp">BOARDING PASS</div><div class="bd"><div class="k">PASSENGERS <b>${TRAV}</b> &nbsp;·&nbsp; FLIGHT <b>NY 2027</b> &nbsp;·&nbsp; DATE <b>31 DEC</b></div><div class="rt" id="tkr">MOSCOW<span>to</span>7 CITIES</div><div class="k">DEPARTS <b>18:00</b> &nbsp;·&nbsp; GATE <b>12</b> &nbsp;·&nbsp; ARRIVES <b>AT MIDNIGHT</b></div></div><div class="seat"><small>SEAT</small>7A<small>CLASS</small>WOW</div>`;
  void t.offsetWidth;t.classList.add("on");for(let i=0;i<7;i++)later(()=>tone(1400+i*20,.04,"square",.02),i*120);
  fitText($("tkr"));
  let k=0;const show=()=>{if(k)return false;k=1;t.classList.remove("on");openPass();panel(`<div class="q">${TRAV>1?"These are your passports.":"This is your passport."} ${ADV?"It's empty now — let's collect seven stamps!":"Let's get seven stamps!"}</div>`);return true;};
  cur.next=show;}
function fitText(e){if(!e)return;let fs=parseFloat(getComputedStyle(e).fontSize);let n=0;while(e.scrollWidth>e.clientWidth+1&&n++<30){fs*=.94;e.style.fontSize=fs+"px";}}

/* ================= 3 · SUITCASE: NEW WORDS ================= */
function stSuit(){const s=scene("g_airport",ADV?"Pack your suitcase: new words":"Pack your suitcase!",ADV?"Tap the suitcase. Then tap a word: listen, say it and make a sentence.":"Tap the suitcase. Then tap a picture: listen and say.");
  const su=el("img","suit");su.src=img("a_suitcase");s.appendChild(su);const ring=el("div","ring");s.appendChild(ring);const def=el("div","def plate");s.appendChild(def);
  const N=SUITW.length;const pos=SUITW.map((_,i)=>{const row=i<4?0:1,col=i%4;return [17+col*22,row?67:39];});
  const cards=SUITW.map(([w,k,d],i)=>{const c=el("div","wc",`<img src="${img(k)}" alt=""><span>${w}</span>`);c.style.left="50%";c.style.top="56%";c.style.opacity=0;ring.appendChild(c);
    c.onclick=()=>{if(!ring.classList.contains("open"))return;sayW(w);cards.forEach(x=>x.classList.remove("ok"));c.classList.add("ok","seen");if(ADV){def.innerHTML=`<b class="gold">${w}</b> — ${d}`;def.classList.add("on");}checkAll();};return c;});
  let open=false;const doOpen=()=>{if(open)return;open=true;su.classList.add("wob");sThump();later(()=>{su.classList.add("open");ring.classList.add("open");cards.forEach((c,i)=>{later(()=>{c.style.left=pos[i][0]+"%";c.style.top=pos[i][1]+"%";c.style.opacity=1;tone(500+i*60,.12,"sine",.05);},i*90);});},900);};
  s.onclick=e=>{if(!open)doOpen();};
  const checkAll=()=>{if(cards.every(c=>c.classList.contains("seen"))&&!$("panel").classList.contains("on"))panel(`<button class="btn" id="sgo">Let's pack our clothes!</button>`).querySelector("#sgo").onclick=()=>goStep(stepIdx+1);};
  cur.next=()=>{if(!open){doOpen();return true;}const c=cards.find(x=>!x.classList.contains("seen"));if(c){c.click();return true;}return false;};}

/* ================= 4 · PACKING: HOT AND COLD ================= */
function stPack(){const s=scene("g_airport",ADV?"Hot or cold? Pack for the trip!":"Hot or cold? Pack your clothes!",ADV?"Tap a thing and say: <span class='gold'>I need … for Sydney because it's hot there.</span>":"Tap and say: <span class='gold'>I need shorts.</span>");
  const pk=el("div","pack",`<img src="${img("t_suitcase_open")}" alt="" style="width:100%"><div class="in"></div>`);s.appendChild(pk);
  const z=el("div","zones",`<div class="plate" style="color:#ffd27a">HOT · Sydney · Rio</div><div class="plate" style="color:#9fd8ff">COLD · Tokyo · Copenhagen · New York</div>`);s.appendChild(z);
  const items=[];const place=(list,left)=>list.forEach(([w,k],i)=>{const c=el("div","cloth",`<img src="${img(k)}" alt="">`);const col=i%2,row=Math.floor(i/2);c.style.left=(left?8+col*11:81+col*11)+"%";c.style.top=(37+row*19)+"%";
    c.onclick=()=>{if(c.classList.contains("packed"))return;sayW(w);c.classList.add("packed");floatTxt(w,rel(c)[0]-30,rel(c)[1]-40);later(()=>{const m=el("img");m.src=img(k);pk.querySelector(".in").appendChild(m);sYes();if(items.every(x=>x.classList.contains("packed")))panel(`<div class="say">Ready to fly!</div>`);},450);};s.appendChild(c);items.push(c);});
  place(CLOTH.hot,true);place(CLOTH.cold,false);
  cur.next=()=>{const c=items.find(x=>!x.classList.contains("packed"));if(c){c.click();return true;}return false;};}

/* ================= LEG · ROUTE (map, choose a city, transport, fly) ================= */
function prevCity(k){return k===0?HOME:VISIT[k-1];}
function cityStates(k){for(const id in cityG){const c=cityG[id];c.big=false;c.dot.classList.remove("todo");c.dot.style.fill="";
  if(id===HOME)continue;const vi=VISIT.indexOf(id);if(vi>=0&&vi<k){c.dot.style.fill="#7dff8a";}else if(vi===k){c.big=true;c.dot.style.fill="#ffd84d";}else c.dot.classList.add("todo");}sizeMarks(ZOOM);}
function boardFor(k,chosen){const left=STOPS.filter(s=>{const vi=VISIT.indexOf(s.id);return vi<0||vi>=k;}).map(s=>s.id);
  const rows=[...left].sort((a,b)=>(a===chosen?-1:b===chosen?1:0)).slice(0,3).map(id=>[id,"00:00",id===chosen?"BOARDING":"ON TIME",id===chosen]);boardShow(rows);}
function stRoute(st){const k=st.k;camAll();cityStates(k);const from=prevCity(k);
  /* already flown this leg? show it and go on */
  if(LEG[k]&&LEG[k].trail){boardFor(k,LEG[k].city);hint(`${from} <span class="gold">to</span> ${LEG[k].city} · by ${LEG[k].by}`);cur.next=null;return;}
  hint(k===0?`We are in <b>Moscow</b>. Where is it midnight first? Choose a city!`:`Midnight is coming! Choose the next city.`);boardFor(k,null);
  let chosen=null,by=null;
  const choose=id=>{if(VISIT.includes(id)&&VISIT.indexOf(id)<k)return;chosen=id;VISIT[k]=id;VISIT.length=k+1;LEG.length=k;cityStates(k);boardFor(k,id);sDing();askVehicle();};
  for(const id in cityG){if(id===HOME)continue;cityG[id].hit.onclick=()=>{if(!flying)choose(id);};}
  cleanups.push(()=>{for(const id in cityG)cityG[id].hit.onclick=null;});
  let flying=false;
  const askVehicle=()=>{by=null;const p=panel(`<div class="q">How do we get to <b>${chosen}</b>?</div><div class="tr">${["plane","train","ship"].map(v=>`<button data-v="${v}" class="${canGo(from,chosen,v)?"":"off"}"><img src="${img({plane:"t_plane",ship:"t_ship",train:"t_train"}[v])}" alt=""></button>`).join("")}</div><div class="why" id="why"></div><div class="say" id="sayg">Let's go to ${chosen} by <i>…</i>!</div><button class="btn" id="fgo" style="visibility:hidden">Let's go!</button>`);
    p.querySelectorAll(".tr button").forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(!canGo(from,chosen,v)){wigg(b);$("why").textContent=whyNot(from,chosen,v);return;}
      p.querySelectorAll(".tr button").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");by=v;$("why").textContent="";$("sayg").innerHTML=`Let's go to ${chosen} by <i>${v}</i>!`;sayW(v);$("fgo").style.visibility="visible";});
    $("fgo").onclick=go;};
  const go=()=>{if(flying||!by)return;flying=true;panel(null);hint(null);$("board").classList.remove("on");LEG[k]={city:chosen,by};
    LEG[k].trail=fly(from,chosen,by,by==="plane"?3600:4600,()=>{later(()=>goStep(stepIdx+1),500);});};
  cur.next=()=>{if(flying)return true;if(!chosen){const order=["Sydney","Tokyo","Copenhagen","Madrid","London","Rio","New York"];choose(order.find(x=>!VISIT.slice(0,k).includes(x)));return true;}
    if(!by){const v=["plane","train","ship"].find(x=>canGo(from,chosen,x));$("panel").querySelector(`[data-v="${v}"]`).click();return true;}go();return true;};}
/* when we come back to an earlier route step, later legs stay as they are */

/* ================= LEG · ARRIVE (photo, title, weather) ================= */
function cityPhoto(s,dim){const c=$("city");c.classList.add("on");const ph=$("cityPh");ph.style.backgroundImage=`url("${img(s.ph)}")`;ph.className="ph"+(dim?" dim":"");return c;}
function stArrive(st){const s=cityOf(st.k);cityPhoto(s);$("cityPh").classList.add("kenb");
  $("cityT").innerHTML=`<small>${s.country}</small><b>${s.id}</b><span>Welcome to ${s.id}!</span>`;sDing();
  const t=taskLayer();const wx=el("div","wx plate fadein",`<div class="q" style="margin:0 0 4px">${ADV?"What's the weather like? What do you need?":"What do you need?"}</div><div class="t">${s.temp}</div><div class="o">${shuffle(s.wx).map(w=>`<button data-w="${w}"><img src="${img(CL[w])}" alt=""></button>`).join("")}</div>`);wx.style.animationDelay="1.2s";t.appendChild(wx);
  let done=false;wx.querySelectorAll("button").forEach(b=>b.onclick=()=>{if(done)return;if(b.dataset.w!==s.wx[0]){wigg(b);return;}done=true;b.classList.add("ok");sayW(b.dataset.w);sYes();
    $("cityT").classList.add("up");panel(`<div class="say">It's ${s.temp.replace("°C"," degrees")}. I need <i>${b.dataset.w==="sun cream"?"sun cream":(/s$/.test(b.dataset.w)?"":"a ")+b.dataset.w}</i>!</div>`);});
  cur.next=()=>{if(!done){wx.querySelector(`[data-w="${s.wx[0]}"]`).click();return true;}return false;};}

/* ================= LEG · PASSPORT CONTROL + STAMP ================= */
function stControl(st){const s=cityOf(st.k);cityPhoto(s,true);const [q,smp]=(ADV?QADV:QBEG)[st.k];const t=taskLayer();
  const b=el("div","booth fadein",`<div class="hd">PASSPORT CONTROL · ${s.country}</div><div class="bub">${q}</div><div><button class="lamp" id="lmp" title="Example">${LAMP}</button></div><div class="smp" id="smp"></div><div style="margin-top:12px"><button class="btn" id="stp">Stamp it!</button></div>`);t.appendChild(b);
  let shown=false,stamped=STAMPED.has(s.id);$("lmp").onclick=()=>{shown=true;$("smp").textContent=smp;tone(900,.1,"sine",.05);};
  const doStamp=()=>{if(stamped)return;stamped=true;STAMPED.add(s.id);openPass(s.id);panel(`<div class="say">Welcome to ${s.id}!</div>`);};
  $("stp").onclick=doStamp;
  cur.next=()=>{if(!ADV&&!shown){$("lmp").click();return true;}if(!stamped){doStamp();return true;}return false;};}

/* ================= LEG · WORDS ON THE PHOTO ================= */
function hsLine(t){let s=t.querySelector("#hsl");if(!s){s=sv("svg",{id:"hsl"});t.appendChild(s);}return s;}
function stWords(st){const s=cityOf(st.k);cityPhoto(s);const t=taskLayer();const ln=hsLine(t);
  hint(ADV?"New words: tap a square, listen and say.":"Tap a square. Listen and say.");
  const marks=s.words.map(([w,x,y,c],i)=>{const m=el("div","hs");m.style.left=x+"%";m.style.top=y+"%";m.style.setProperty("--c",c);t.appendChild(m);
    const lx=Math.min(84,Math.max(16,x+(x>50?-14:14))),ly=Math.min(78,Math.max(18,y+(y>50?-14:12)));
    const show=()=>{if(m.classList.contains("on")){sayW(w);return;}m.classList.add("on");sayW(w);const l=el("div","hsl",w);l.style.left=lx+"%";l.style.top=ly+"%";l.style.setProperty("--c",c);t.appendChild(l);
      const li=sv("line",{x1:x+"%",y1:y+"%",x2:lx+"%",y2:ly+"%",stroke:c,"stroke-width":4,"stroke-linecap":"round"});ln.appendChild(li);};
    m.onclick=show;return m;});
  cur.next=()=>{const m=marks.find(x=>!x.classList.contains("on"));if(m){m.click();return true;}return false;};}

/* ================= LEG · TRADITION TEXT ================= */
function markText(s){return esc(s.text).replace(/\[([^\]]+)\]/g,(_,w)=>{const W=s.words.find(x=>x[0]===w);return `<b data-w="${w}" style="--c:${W?W[3]:"#888"}">${w}</b>`;}).replace(/&quot;/g,'"');}
function stText(st){const s=cityOf(st.k);cityPhoto(s,true);const t=taskLayer();
  const b=el("div","tbox plate fadein",`<div class="q" style="text-align:left">${ADV?"Read about the tradition. Tap a coloured word to hear it.":"Read. Tap a coloured word."}</div><div class="txt">${markText(s)}</div>`);b.style.bottom="auto";b.style.top="50%";b.style.transform="translate(-50%,-50%)";t.appendChild(b);
  b.querySelectorAll("b[data-w]").forEach(x=>{x.style.cursor="pointer";x.onclick=()=>sayW(x.dataset.w);});
  cur.next=null;}

/* ================= LEG · FACTS (3, the last one leads into the game) ================= */
function fmtN(v,f){return f==="min"?v+" minutes":Number(v).toLocaleString("en-US");}
function stFacts(st){const s=cityOf(st.k);cityPhoto(s,true);const t=taskLayer();const box=el("div","tbox plate fact");box.style.bottom="auto";box.style.top="50%";box.style.transform="translate(-50%,-50%)";t.appendChild(box);
  let i=0,solved=false,auto=null;
  const show=()=>{solved=false;const F=s.facts[i];const f=ADV?F.adv:F.beg;box.className="tbox plate fact fadein";
    let h=`<div class="n">FACT ${i+1} / 3 · ${s.id.toUpperCase()}</div><div class="q" style="font-size:clamp(15px,3cqh,30px)">${f.t==="tf"?"Fact or myth?<br>":""}${esc(f.q)}</div>`;
    if(f.t==="opt")h+=`<div class="opts">${f.o.map((o,j)=>`<button class="opt" data-j="${j}">${f.im&&f.im[j]?`<img src="${img(f.im[j])}" alt="">`:""}${f.sw?`<span style="display:block;width:clamp(36px,7cqh,70px);aspect-ratio:1;border-radius:50%;background:${f.sw[j]};border:3px solid #fff"></span>`:""}${esc(o)}</button>`).join("")}</div>`;
    if(f.t==="tf")h+=`<div class="opts"><button class="opt" data-j="1">FACT</button><button class="opt" data-j="0">MYTH</button></div>`;
    if(f.t==="rng")h+=`<div class="rngv" id="rv">?</div><input type="range" class="rng" id="rg" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.min}"><div><button class="btn" id="rk">Check</button></div>`;
    if(f.t==="hc")h+=`<div class="hc"><input id="hi" inputmode="numeric" maxlength="5" placeholder="?"><button class="btn" id="hk">Check</button></div><div class="why" id="hw" style="color:#ffd27a"></div>`;
    if(f.t==="tl")h+=`<div class="tl">${f.o.map((o,j)=>`<button data-j="${j}" style="left:${12+j*38}%">${o}</button>`).join("")}</div>`;
    h+=`<div class="ans" id="fa"></div>`;box.innerHTML=h;
    const win=()=>{solved=true;sYes();if(f.then&&!box.dataset.then){box.dataset.then=1;later(()=>thenQ(f.then),900);return;}$("fa").textContent=F.ans;if(i===2)confetti(40);};
    const thenQ=g=>{solved=false;const d=el("div","fadein",`<div class="q" style="margin-top:10px">${esc(g.q)}</div><div class="opts">${g.o.map((o,j)=>`<button class="opt" data-k="${j}">${esc(o)}</button>`).join("")}</div>`);box.insertBefore(d,$("fa"));
      d.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{if(solved)return;if(+b.dataset.k!==g.a){b.classList.add("bad");wigg(b);return;}b.classList.add("ok");solved=true;sYes();$("fa").textContent=F.ans;});
      auto=()=>d.querySelector(`[data-k="${g.a}"]`).click();};
    auto=null;delete box.dataset.then;
    if(f.t==="opt"||f.t==="tl")box.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{if(solved)return;if(+b.dataset.j!==f.a){b.classList.add("bad");wigg(b);return;}b.classList.add("ok");win();});
    if(f.t==="tf")box.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{if(solved)return;if(!!+b.dataset.j!==f.a){b.classList.add("bad");wigg(b);return;}b.classList.add("ok");win();});
    if(f.t==="rng"){const rg=$("rg");rg.oninput=()=>{$("rv").textContent=fmtN(rg.value,f.fmt);tone(400+rg.value/f.max*500,.03,"sine",.03);};$("rk").onclick=()=>{if(solved)return;const v=+rg.value;$("rv").textContent=fmtN(f.a,f.fmt);$("rv").style.color=Math.abs(v-f.a)<=f.tol?"#7dff8a":"#ffd84d";$("fa").textContent=(Math.abs(v-f.a)<=f.tol?"Great guess! ":"Your guess: "+fmtN(v,f.fmt)+". ");rg.value=f.a;solved=true;sYes();later(()=>{$("fa").textContent+=F.ans;},300);};}
    if(f.t==="hc"){const hi=$("hi");hi.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter")$("hk").click();};$("hk").onclick=()=>{if(solved)return;const v=parseInt(hi.value,10);if(isNaN(v))return;if(v===f.a){hi.style.borderColor="#7dff8a";$("hw").textContent="";win();return;}$("hw").textContent=v<f.a?"More!":"Less!";tone(v<f.a?700:300,.15,"triangle",.06);hi.select();};}};
  const step=()=>{const f=ADV?s.facts[i].adv:s.facts[i].beg;if(!solved){if(auto){auto();return true;}
      if(f.t==="opt"||f.t==="tl"){box.querySelector(`[data-j="${f.a}"]`).click();return true;}
      if(f.t==="tf"){box.querySelector(`[data-j="${f.a?1:0}"]`).click();return true;}
      if(f.t==="rng"){$("rg").value=f.a;$("rk").click();return true;}
      if(f.t==="hc"){$("hi").value=f.a;$("hk").click();return true;}}
    if(i<2){i++;show();return true;}return false;};
  show();cur.next=step;}

/* ================= LEG · FAMILY FOOD ================= */
function stFood(st){const s=cityOf(st.k);const sc=scene("g_family_table",ADV?`What do families eat in ${s.country==="UK"?"the UK":s.country==="USA"?"the USA":s.country.charAt(0)+s.country.slice(1).toLowerCase()}?`:"Let's visit a family!",null);
  const d=el("img","dish");d.src=img(s.food[0]);d.style.opacity=0;sc.appendChild(d);
  later(()=>{d.style.transition="opacity .8s,transform .8s";d.style.opacity=1;tone(660,.3,"sine",.05);},300);
  later(()=>panel(`<div class="say" style="font-size:clamp(15px,3cqh,30px)">${ADV?s.food[2]:s.food[1]}</div>`),900);cur.next=null;}
</script>
