<script>
const MAP=/*MAP*/null;
const LEVEL=/*LEVELJS*/;const ADV=LEVEL==="adv";
const IMG=/*IMG*/;const AUD=/*AUD*/;const MUSIC=/*MUSIC*/;const PLAN_HTML=/*PLAN*/;const DIFF=/*DIFF*/;
const cimg=k=>img(IMG[k+"_c"]?k+"_c":k);
const img=k=>{const u=IMG[k];if(!u)console.warn("no img",k);return window.B?window.B(u):u;};
const $=id=>document.getElementById(id);
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
const NS="http://www.w3.org/2000/svg",sv=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const stage=$("stage");const SW=()=>stage.clientWidth,SH=()=>stage.clientHeight;
const LAMP='<svg viewBox="0 0 24 24" fill="none" stroke="#7a5200" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/></svg>';
/* ---------- sound ---------- */
let AC=null;const audio=()=>{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();return AC;};
function tone(f,d,type="sine",v=.08,f2){try{const a=audio(),o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,a.currentTime);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a.currentTime+d);g.gain.setValueAtTime(v,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+d);}catch(e){}}
function noise(d,v=.15,lp=900){try{const a=audio(),b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/c.length,2);const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();f.type="lowpass";f.frequency.value=lp;g.gain.value=v;s.buffer=b;s.connect(f);f.connect(g);g.connect(a.destination);s.start();}catch(e){}}
const sFlap=()=>noise(.03,.05,4000),sThump=()=>{noise(.18,.5,300);tone(90,.2,"sine",.25,50);},sBoom=()=>noise(.6,.22,700),sDing=()=>{tone(880,.5,"sine",.08);setTimeout(()=>tone(1320,.6,"sine",.06),120);},sNo=()=>tone(220,.18,"triangle",.08,160),sYes=()=>{tone(660,.12,"sine",.07);setTimeout(()=>tone(990,.2,"sine",.07),110);};
const sGong=()=>{tone(98,3.4,"sine",.34);tone(196,2.6,"sine",.13);tone(147,3,"sine",.1);tone(293,1.6,"triangle",.05);};
const sBong=()=>{tone(165,2.2,"sine",.28);tone(330,1.2,"sine",.08);};
const sChime=()=>{tone(523,1.6,"sine",.14);tone(1046,.9,"sine",.05);};
const sSplash=()=>noise(.8,.3,2600);
const sEngine={plane:()=>{noise(2.4,.05,500);tone(140,2.2,"sawtooth",.015,220);},ship:()=>{tone(110,1.2,"sine",.12);setTimeout(()=>tone(98,1.4,"sine",.1),300);},train:()=>{for(let i=0;i<10;i++)setTimeout(()=>noise(.06,.12,600),i*230);setTimeout(()=>{tone(620,.5,"square",.03);tone(740,.5,"square",.03);},300);}};
let player=new Audio();
function playUrl(u){if(!u)return;try{player.pause();player=new Audio(window.B?window.B(u):u);player.play().catch(()=>{});}catch(e){}}
const sayW=w=>playUrl(AUD[w]);
const music=new Audio(MUSIC);music.loop=true;music.volume=.16;let musOn=true;
function musicPlay(){if(musOn)music.play().catch(()=>{});}
$("musBtn").onclick=()=>{musOn=!musOn;$("musBtn").classList.toggle("off",!musOn);if(musOn)music.play().catch(()=>{});else music.pause();};
/* ---------- map ---------- */
const svg=$("map");const W=MAP.W,H=MAP.H;const VX=350,VW=1650;svg.setAttribute("viewBox",`${VX} ${MAP.y1} ${VW} ${H}`);svg.setAttribute("preserveAspectRatio","xMidYMid meet");
svg.innerHTML=`<defs><filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
<linearGradient id="midg" x1="0" x2="1"><stop offset="0" stop-color="#ffd84d" stop-opacity="0"/><stop offset=".5" stop-color="#ffd84d" stop-opacity=".28"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></linearGradient>
<radialGradient id="oc" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#0b2252"/><stop offset="1" stop-color="#030b22"/></radialGradient></defs>
<rect x="0" y="${MAP.y1}" width="${W}" height="${H}" fill="url(#oc)"/>
<path d="${MAP.land}" fill="#132a55" stroke="#3f63a3" stroke-width="1.2" vector-effect="non-scaling-stroke"/>
<path d="${MAP.borders}" fill="none" stroke="#2a4884" stroke-width=".6" opacity=".8" vector-effect="non-scaling-stroke"/>
<g id="lights"></g><rect id="midBand" class="mid" x="-80" y="${MAP.y1}" width="160" height="${H}" fill="url(#midg)" opacity="0"/><g id="trails"></g><g id="cities"></g><g id="here"></g>`;
const P=k=>{const c=MAP.cities[k];return [c[0],c[1]+MAP.y1];};
const LL=(lon,lat)=>[1000+lon*W/360,500-lat*W/360];// equirectangular, same as the map
MAP.lights.forEach(([x,y])=>{$("lights").appendChild(sv("circle",{cx:x,cy:y+MAP.y1,r:2.6,class:"night-light"}));});
const cityG={};let ZOOM=1;
function mkCities(names){names.forEach(k=>{const [x,y]=P(k);const g=sv("g",{});const dot=sv("circle",{cx:x,cy:y,r:7,class:"city-dot"});g.appendChild(dot);
  const lo={Moscow:[12,26],Copenhagen:[-14,-12,"end"],London:[-12,-6,"end"],Madrid:[-12,22,"end"]}[k]||[11,-9];
  const t=sv("text",{x:x+lo[0],y:y+lo[1],"text-anchor":lo[2]||"start",fill:"#e8f0ff","font-size":"22","font-weight":"700","font-family":"Segoe UI,Arial",style:"paint-order:stroke;stroke:#061433;stroke-width:5px"});t.textContent=k;g.appendChild(t);
  const hit=sv("circle",{cx:x,cy:y,r:26,class:"city-hit"});g.appendChild(hit);g.dataset.k=k;$("cities").appendChild(g);cityG[k]={g,dot,t,hit,x,y,lo};});}
function sizeMarks(z){ZOOM=z;for(const k in cityG){const c=cityG[k];c.dot.setAttribute("r",(c.big?11:7)/z);c.t.setAttribute("font-size",22/z);c.t.style.strokeWidth=(5/z)+"px";c.t.setAttribute("x",c.x+c.lo[0]/z);c.t.setAttribute("y",c.y+c.lo[1]/z);c.hit.setAttribute("r",26/z);}
  const h=$("here");if(h&&h.dataset.x){const x=+h.dataset.x,y=+h.dataset.y,c=h.querySelector(".hp");c.setAttribute("r",22/z);
    const t=h.querySelector("text");t.setAttribute("y",y+44/z);t.setAttribute("font-size",20/z);t.style.strokeWidth=(5/z)+"px";}
  document.querySelectorAll("#trails path").forEach(p=>{const b=+p.dataset.w||3;p.setAttribute("stroke-width",b/z);if(p.dataset.dash)p.setAttribute("stroke-dasharray",p.dataset.dash.split(" ").map(v=>v/z).join(" "));});}
function viewBox(x0,y0,x1,y1,pad=.18){const sw=SW(),sh=SH();
  const s=Math.min(sw/VW,sh/H),ox=(sw-VW*s)/2-VX*s,oy=(sh-H*s)/2;
  const bw=(x1-x0)*(1+pad*2)||1,bh=(y1-y0)*(1+pad*2)||1;let z=Math.min(sw/(bw*s),sh/(bh*s));z=Math.max(1,Math.min(z,5));
  const cx=(x0+x1)/2,cy=(y0+y1)/2-MAP.y1;let tx=sw/2-(ox+cx*s)*z,ty=sh/2-(oy+cy*s)*z;
  tx=Math.min(0,Math.max(sw-sw*z,tx));ty=Math.min(0,Math.max(sh-sh*z,ty));
  $("cam").style.transform=`translate(${tx}px,${ty}px) scale(${z})`;sizeMarks(z);return {z,tx,ty,s,ox,oy};}
function toScreen(x,y,c){return [(c.ox+x*c.s)*c.z+c.tx,(c.oy+(y-MAP.y1)*c.s)*c.z+c.ty];}
let CAM=null;const camAll=()=>{CAM=viewBox(VX,MAP.y1,VX+VW,MAP.y1+H,0);};
function hereAt(id){const h=$("here");h.innerHTML="";delete h.dataset.x;if(!id)return;const [x,y]=P(id);h.dataset.x=x;h.dataset.y=y;
  h.appendChild(sv("circle",{class:"hp",cx:x,cy:y,r:22,fill:"none",stroke:"#7dff8a","stroke-width":3,"vector-effect":"non-scaling-stroke"}));
  const t=sv("text",{x,y:y+44,"text-anchor":"middle",fill:"#7dff8a","font-size":"20","font-weight":"800","font-family":"Segoe UI,Arial",style:"paint-order:stroke;stroke:#061433;stroke-width:5px"});t.textContent="YOU ARE HERE";h.appendChild(t);sizeMarks(ZOOM);}
function midnightAt(k){const b=$("midBand");if(!k){b.setAttribute("opacity","0");return;}const [x]=P(k);b.setAttribute("opacity","1");b.setAttribute("x",x-80);}
/* ---------- departure board ---------- */
const CH=" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.·";
function flapTo(cellEl,txt,len){txt=(txt+" ".repeat(len)).slice(0,len).toUpperCase();const fl=[...cellEl.children];
  fl.forEach((f,i)=>{const target=txt[i];let n=4+Math.floor(Math.random()*8)+i;const step=()=>{if(n--<=0){f.textContent=target;return;}f.textContent=CH[Math.floor(Math.random()*CH.length)];f.classList.remove("flip");void f.offsetWidth;f.classList.add("flip");if(i===0)sFlap();setTimeout(step,55);};step();});}
function mkRow(){const r=el("div","row");[10,5,9].forEach(n=>{const c=el("div","cell");for(let i=0;i<n;i++)c.appendChild(el("div","fl"," "));r.appendChild(c);});$("rows").appendChild(r);return r;}
const rows=[mkRow(),mkRow(),mkRow()];
function boardShow(lines){$("board").classList.add("on");lines=[...lines,["","",""],["","",""],["","",""]].slice(0,3);
  lines.forEach((l,r)=>{const row=rows[r];row.classList.toggle("next",!!l[3]);const cs=row.children;setTimeout(()=>{flapTo(cs[0],l[0],10);flapTo(cs[1],l[1],5);flapTo(cs[2],l[2],9);},r*180);});}
/* ---------- fireworks ---------- */
const FW={parts:[],run:false,auto:false,snd:false,c:$("fw")};
function fwLoop(){const c=FW.c,x=c.getContext("2d");x.globalCompositeOperation="destination-out";x.fillStyle="rgba(0,0,0,.22)";x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation="lighter";
  for(let i=FW.parts.length-1;i>=0;i--){const p=FW.parts[i];p.vy+=.06;p.vx*=.985;p.vy*=.985;p.x+=p.vx;p.y+=p.vy;p.l-=.013;if(p.l<=0){FW.parts.splice(i,1);continue;}x.fillStyle=`hsla(${p.h},100%,65%,${p.l})`;x.beginPath();x.arc(p.x,p.y,2.3,0,7);x.fill();}
  if(FW.parts.length||FW.auto)requestAnimationFrame(fwLoop);else{x.clearRect(0,0,c.width,c.height);FW.run=false;}}
function burst(px,py,hue){const c=FW.c;if(c.width!==SW()){c.width=SW();c.height=SH();}
  const cx=px!=null?px:c.width*(.12+Math.random()*.76),cy=py!=null?py:c.height*(.1+Math.random()*.35),h=hue!=null?hue:Math.random()*360;if(!FW.snd){FW.snd=true;noise(.6,.1,700);}
  for(let i=0;i<80;i++){const a=Math.random()*Math.PI*2,s=1.5+Math.random()*4.8;FW.parts.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h:h+Math.random()*30});}
  if(!FW.run){FW.run=true;requestAnimationFrame(fwLoop);}}
function fireworks(ms){FW.auto=true;let n=0;const t=setInterval(()=>{burst();if(++n*420>ms){clearInterval(t);FW.auto=false;}},420);timers.push(t);}
function confetti(n=120){for(let i=0;i<n;i++){const d=el("div","cf");const s=6+Math.random()*8;d.style.cssText=`position:absolute;left:${Math.random()*100}%;top:-3%;width:${s}px;height:${s*1.6}px;background:hsl(${Math.random()*360},90%,60%);z-index:60;pointer-events:none;border-radius:2px`;stage.appendChild(d);
  d.animate([{transform:"translate(0,0) rotate(0)"},{transform:`translate(${Math.random()*120-60}px,${SH()*1.1}px) rotate(${Math.random()*720}deg)`}],{duration:2500+Math.random()*2000,easing:"ease-in"}).onfinish=()=>d.remove();}}
function floatTxt(t,x,y){const f=el("div","float",t);f.style.left=x+"px";f.style.top=y+"px";stage.appendChild(f);setTimeout(()=>f.remove(),1900);}
/* ---------- flow helpers ---------- */
let timers=[],cleanups=[];
function clearAll(){timers.forEach(t=>{clearInterval(t);clearTimeout(t);});timers=[];cleanups.forEach(f=>{try{f()}catch(e){}});cleanups=[];FW.auto=false;FW.snd=false;}
const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t;};
const hint=t=>{const h=$("hint");if(!t){h.classList.remove("on");return;}h.innerHTML=t;h.classList.add("on");};
function panel(html){const p=$("panel");p.style.cssText="";if(!html){p.classList.remove("on");return p;}p.innerHTML=html;p.classList.remove("on");void p.offsetWidth;p.classList.add("on");return p;}
function setBd(k){const b=$("bdrop");if(!b)return;b.style.backgroundImage=k?`url("${img(k)}")`:"none";}
function scene(bg,h,sub){setBd(bg);const s=$("scene");s.style.backgroundImage=bg?`url("${img(bg)}")`:"none";s.innerHTML=(h?`<div class="h">${h}</div>`:"")+(sub?`<div class="sub">${sub}</div>`:"");s.classList.add("on");return s;}
function taskLayer(){const t=$("task");t.innerHTML="";t.classList.add("on");return t;}
function wigg(e){e.classList.remove("no");void e.offsetWidth;e.classList.add("no");sNo();}
function rel(e){const r=e.getBoundingClientRect(),s=stage.getBoundingClientRect();return [r.left-s.left+r.width/2,r.top-s.top+r.height/2];}
</script>
