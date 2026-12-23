const M='@@M@@',A='@@A@@';
const IMG=/*IMG*/null,AUD=/*AUD*/null;
const U=n=>IMG?IMG[n]:M+n+'.webp';
const $=(s,r=document)=>r.querySelector(s);
const stage=$('#stage'),L=$('#layer');
const rnd=(a,b)=>a+Math.random()*(b-a),shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const SPK='<svg class="ic" viewBox="0 0 24 24"><path d="M4 9.5v5h3.6L12.5 19V5L7.6 9.5z" stroke-width="1"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.4a8 8 0 0 1 0 11.2" fill="none" stroke-width="2" stroke-linecap="round"/></svg>';
const TOOTH='<svg viewBox="0 0 40 44"><defs><linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffcf3f"/><stop offset="1" stop-color="#d9930c"/></linearGradient></defs><path d="M10 3c4-2 7 1 10 1s6-3 10-1c7 3 8 11 5 18-2 5-2 10-4 17-1 4-5 4-6-1-1-6-1-10-5-10s-4 4-5 10c-1 5-5 5-6 1-2-7-2-12-4-17C2 14 3 6 10 3z" fill="url(#gt)" stroke="#a86b00" stroke-width="1.6"/><path d="M11 8c-3 2-3 6-2 9" stroke="#fffbe0" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
/* ---------- звук ---------- */
const VOX=['bos1', 'bos2', 'bos3', 'bos4', 'bos5', 'bos6', 'bos7', 'omar1', 'omar2', 'omar3', 'omar4', 'priya1', 'pc1', 'pc2', 'pc3', 'pc4', 'priya2', 'priya3', 'yuki1', 'yuki2', 'yuki3', 'yuki4', 'elias1', 'elias2', 'elias3', 'elias4', 'lucia1', 'lucia2', 'lucia3', 'lucia4', 'lucia5', 'minho1', 'minho2', 'minho3', 'minho4', 'jack1', 'jack2', 'jc1', 'jc2', 'jc3', 'jack3', 'jack4', 'mou1', 'h_saudi', 'h_india', 'h_japan', 'h_finland', 'h_spain', 'h_korea', 'h_australia', 'w_box', 'w_stick', 'w_tongue', 'w_gum', 'w_mouse', 'w_pillow', 'w_roof', 'w_tooth'];
const au={};let cur=null;
let say=function(k){hush();const a=au[k]||(au[k]=new Audio(AUD?AUD[k]:A+k+'.mp3'));a.currentTime=0;cur=a;a.play().catch(()=>{})};
function hush(){if(cur){cur.pause();cur=null}}
let AC=null;function ac(){if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}
function tone(f,t0,d,type='sine',v=.15,f2){const c=ac(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.05)}
function noise(t0,d,v=.1,hp=1500,flat){const c=ac(),n=c.sampleRate*d,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(flat?Math.min(1,Math.min(i,n-i)/(n*.2)):1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='highpass';f.frequency.value=hp;g.gain.value=v;s.connect(f).connect(g).connect(c.destination);s.start(c.currentTime+t0)}
const fx={ok(){tone(660,0,.14,'triangle');tone(880,.1,.14,'triangle');tone(1320,.2,.22,'triangle',.12)},no(){tone(220,0,.2,'square',.06,150);tone(170,.15,.24,'square',.05,110)},pop(){tone(500,0,.1,'sine',.16,1300)},
 stamp(){tone(120,0,.18,'sine',.4,50);noise(0,.09,.16,900)},shot(){noise(0,.05,.25,2500);noise(.09,.06,.18,1800)},whoosh(){noise(0,.55,.09,500,1)},ring(){[[0,784],[.16,988],[.32,1175],[.48,988],[.8,784],[.96,988],[1.12,1319],[1.28,1175]].forEach(([d,f])=>{tone(f,d,.34,'sine',.17);tone(f*2,d,.16,'sine',.05);tone(f*4,d,.05,'sine',.02)})},
 tick(){tone(1100,0,.04,'square',.04)},coin(){tone(988,0,.08,'square',.05);tone(1319,.08,.24,'square',.05)},news(){[392,392,587,523,587,784].forEach((f,i)=>tone(f,i*.13,.2,'sawtooth',.05))},
 beep(){tone(880,0,.14,'sine',.2)},air(){tone(1320,0,.5,'sine',.2)},clap(){for(let i=0;i<34;i++)noise(rnd(0,1.6),.05,.09,1100)},splat(){noise(0,.18,.2,400);tone(160,0,.18,'sine',.25,60)},water(){noise(0,1.4,.07,1800,1)},rew(){tone(300,0,.12,'sawtooth',.03,900)},
 meow(){tone(620,0,.28,'sawtooth',.05,980);tone(980,.26,.42,'sawtooth',.05,480)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.11,.22,'triangle',.13))},swish(){noise(0,.25,.12,3000)}};
/* ---------- состояние ---------- */
const G={hero:'boy',name:'',done:{},teeth:{},trips:0,me:{},vote:{}};
const PIC={};   // загруженные картинки
/* ---------- конструкторы ---------- */
function el(tag,cls,html,par=L){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;par.appendChild(e);return e}
const at=(e,x,y)=>{e.style.left=x+'%';e.style.top=y+'%';return e};
function sp(n,x,y,h,cls='',par=L){const i=el('img','sp '+cls,null,par);i.alt='';i.src=U(n);i.dataset.n=n;if(/^(boy|girl|mouse|kang|magpie$)/.test(n))i.classList.add('idle');i.style.height=h+'%';return at(i,x,y)}
function btn(t,x,y,cls,fn,par=L){const b=el('button','btn abs '+(cls||''),t,par);at(b,x,y);b.onclick=fn;return b}
function bub(t,x,y,side,key,w){const b=el('div','bub '+(side||''),t+(key?` <button class="say">${SPK}</button>`:''));at(b,x,y);if(w)b.style.width=`calc(var(--u)*${w})`;wordify(b);if(key){$('.say',b).onclick=e=>{e.stopPropagation();say(key)};say(key)}return b}
function lower(tag,t){L.querySelectorAll('.lower').forEach(e=>e.remove());return el('div','lower',`<b>${tag}</b><span>${t}</span>`)}
const head=t=>{L.querySelectorAll('.head').forEach(e=>e.remove());return el('div','head',t)};
const wob=e=>{e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')};
const quake=()=>{L.classList.remove('quake');void L.offsetWidth;L.classList.add('quake')};
const flash=()=>{const f=el('div','flash',null,stage);setTimeout(()=>f.remove(),600)};
const move=(e,p,ms=700,ez='cubic-bezier(.4,0,.2,1)')=>{e.classList.remove('pop');e.style.transition=`all ${ms}ms ${ez}`;void e.offsetWidth;Object.assign(e.style,p)};
function confetti(n=70){for(let i=0;i<n;i++){const c=el('i','confetti',null,stage);c.style.cssText=`left:${rnd(0,100)}%;top:-4%;background:${['#ffc93c','#d7263d','#1f6feb','#34c86b','#fff','#a855f7'][i%6]};--dx:${rnd(-14,14)}vw;animation-duration:${rnd(1.8,3.6)}s;animation-delay:${rnd(0,.7)}s`;setTimeout(()=>c.remove(),4600)}}
/* ---------- шаги: Next всегда завершает текущее действие ---------- */
let C=null,at_=0;
function ctx(n){const c={n,live:true,auto:null,
 step(setup){return new Promise(res=>{let fin=0;const done=v=>{if(fin||!c.live)return;fin=1;c.auto=null;$('#bNext').classList.remove('ready');res(v)};c.auto=()=>done('next');const a=setup&&setup(done);if(typeof a==='function'&&!fin)c.auto=()=>a();else if(!setup)$('#bNext').classList.add('ready')})},
 wait(ms){return new Promise(res=>{let f=0;const d=()=>{if(f||!c.live)return;f=1;c.auto=null;res()};c.auto=d;setTimeout(d,ms)})},
 iv(fn,ms){const t=setInterval(()=>c.live?fn():clearInterval(t),ms);return()=>clearInterval(t)},
 raf(fn){let on=1,t0=performance.now();const f=t=>{if(!on||!c.live)return;if(fn((t-t0)/1000)!==false)requestAnimationFrame(f)};requestAnimationFrame(f);return()=>{on=0}}};return c}
let bgOn=null;
function bg(n){if(bgOn===n)return;bgOn=n;const o=stage.querySelectorAll('.bg'),i=document.createElement('img');i.className='bg';i.src=U(n);i.style.opacity=0;stage.insertBefore(i,AMB);requestAnimationFrame(()=>requestAnimationFrame(()=>i.style.opacity=1));o.forEach(e=>setTimeout(()=>e.remove(),650));$('#bdrop').style.backgroundImage=`url(${U(n)})`;return i}
/* золотой зубик: по одному на экран */
const GT={lab:[93.4,46],globe:[91,66],saudi:[95,62],india:[21,53],japan:[93,44],finland:[31.2,40],spain:[72.4,13],korea:[93,67],australia:[59.5,55]};
function gtooth(k){if(G.teeth[k]||!GT[k])return;const t=el('div','gtooth click',TOOTH);at(t,...GT[k]);t.onclick=e=>{e.stopPropagation();if(G.teeth[k])return;G.teeth[k]=1;fx.coin();t.classList.add('got');hudTooth();setTimeout(()=>t.remove(),850)}}
function hudTooth(){const n=Object.keys(G.teeth).length,h=$('#hTooth');h.classList.toggle('off',!n);$('b',h).textContent=n+' / '+Object.keys(GT).length}
const allTeeth=()=>Object.keys(G.teeth).length===Object.keys(GT).length;
