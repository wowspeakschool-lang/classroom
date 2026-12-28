const M='@@M@@',A='@@A@@';
const IMG=/*IMG*/null,AUD=/*AUD*/null;
const U=n=>IMG?IMG[n]:M+n+'.webp';
const $=(s,r=document)=>r.querySelector(s);
const stage=$('#stage'),L=$('#layer');
const rnd=(a,b)=>a+Math.random()*(b-a),shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const SPK='<svg class="ic" viewBox="0 0 24 24"><path d="M4 9.5v5h3.6L12.5 19V5L7.6 9.5z" stroke-width="1"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.4a8 8 0 0 1 0 11.2" fill="none" stroke-width="2" stroke-linecap="round"/></svg>';
const TOOTH='<svg viewBox="0 0 40 44"><defs><linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffcf3f"/><stop offset="1" stop-color="#d9930c"/></linearGradient></defs><path d="M10 3c4-2 7 1 10 1s6-3 10-1c7 3 8 11 5 18-2 5-2 10-4 17-1 4-5 4-6-1-1-6-1-10-5-10s-4 4-5 10c-1 5-5 5-6 1-2-7-2-12-4-17C2 14 3 6 10 3z" fill="url(#gt)" stroke="#a86b00" stroke-width="1.6"/><path d="M11 8c-3 2-3 6-2 9" stroke="#fffbe0" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
/* ---------- звук ---------- */
const VOX=['ed1','ed2','ed3','ed4','ed5','ed6','den0','den1','den2','den3','den4','sci0','sci1','sci2','sci3','co0','co1','bw','bm','bj','bj2','bl0','bl1','bl2','bl3','bl4','bl5','bl6','bl7','call'];
const au={};let cur=null;
let say=function(k){hush();const a=au[k]||(au[k]=new Audio(AUD?AUD[k]:A+k+'.mp3'));a.currentTime=0;cur=a;a.play().catch(()=>{})};
function hush(){if(cur){cur.pause();cur=null}}
let AC=null;function ac(){if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}
function tone(f,t0,d,type='sine',v=.15,f2){const c=ac(),o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.05)}
function noise(t0,d,v=.1,hp=1500,flat){const c=ac(),n=c.sampleRate*d,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(flat?Math.min(1,Math.min(i,n-i)/(n*.2)):1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='highpass';f.frequency.value=hp;g.gain.value=v;s.connect(f).connect(g).connect(c.destination);s.start(c.currentTime+t0)}
const fx={ok(){tone(660,0,.14,'triangle');tone(880,.1,.14,'triangle');tone(1320,.2,.22,'triangle',.12)},no(){tone(220,0,.2,'square',.06,150);tone(170,.15,.24,'square',.05,110)},pop(){tone(500,0,.1,'sine',.16,1300)},
 stamp(){tone(120,0,.18,'sine',.4,50);noise(0,.09,.16,900)},shot(){noise(0,.05,.25,2500);noise(.09,.06,.18,1800)},whoosh(){noise(0,.55,.09,500,1)},ring(){for(const d of[0,.12,.24,.36])tone(d%.24?1050:880,d,.11,'square',.045)},
 tick(){tone(1100,0,.04,'square',.04)},coin(){tone(988,0,.08,'square',.05);tone(1319,.08,.24,'square',.05)},news(){[392,392,587,523,587,784].forEach((f,i)=>tone(f,i*.13,.2,'sawtooth',.05))},
 beep(){tone(880,0,.14,'sine',.2)},air(){tone(1320,0,.5,'sine',.2)},clap(){for(let i=0;i<34;i++)noise(rnd(0,1.6),.05,.09,1100)},splat(){noise(0,.18,.2,400);tone(160,0,.18,'sine',.25,60)},water(){noise(0,1.4,.07,1800,1)},rew(){tone(300,0,.12,'sawtooth',.03,900)},
 meow(){tone(620,0,.28,'sawtooth',.05,980);tone(980,.26,.42,'sawtooth',.05,480)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.11,.22,'triangle',.13))},swish(){noise(0,.25,.12,3000)}};
/* ---------- состояние ---------- */
const G={hero:'boy',team:0,name:'',bets:{},coins:0,photos:{},seen:{},teeth:{},head:0,done:{}};
const NEWS=[
 {p:'n_hard',t:'Brush your teeth very hard! Hard is clean!',ok:'myth',au:'Mr Strong',f:'brush_old',why:'You shouldn’t brush hard.'},
 {p:'n_change',t:'Change your toothbrush every three or four months!',ok:'fact',au:'Happy Teeth',f:'brush_new',why:'You should change your toothbrush.'},
 {p:'n_cold',t:'You can’t wash your hands well in cold water!',ok:'myth',au:'Warm Hands',f:'hands_soap',why:'Cold water is OK. Use soap!'},
 {p:'n_floor',t:'Five seconds on the floor? The food is still clean!',ok:'myth',au:'Rocky Star',f:'blog_cool',why:'You shouldn’t eat food from the floor.'},
 {p:'n_juice',t:'No added sugar! Drink this juice all day!',ok:'myth',au:'Juicy Juice',f:'juice',why:'You shouldn’t drink juice all day.'},
 {p:'n_twice',t:'Brush your teeth two times a day for two minutes!',ok:'fact',au:'Doctor Smile',f:'den_brush',why:'You should brush for two minutes.'}];
const PH={dentist:{bg:'bg_dentist',sp:'den_brush',c:[.03,.08,.62],x:.72,h:.9,w:'the dentist'},lab:{bg:'bg_lab',get sp(){return kid()+'_clean'},c:[.2,.0,.66],x:.5,h:1.3,b:1.36,w:'clean hands'},canteen:{bg:'bg_canteen',sp:'n_floor',c:[.2,.28,.6],x:.5,h:.78,w:'the sandwich'},gym:{bg:'bg_gym',sp:'coach_water',c:[.2,.05,.62],x:.5,h:.94,w:'the bottle of water'},blogger:{bg:'bg_blogger',sp:'blog_new',c:[.14,.1,.62],x:.5,h:.9,w:'the blogger'}};
const PIC={};   // загруженные картинки
/* фото для эфира и газеты: рисуем фон + героя на канвасе */
function shoot(k){const p=PH[k],W=800,H=450,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),b=PIC[p.bg];
 try{const w=b.naturalWidth*p.c[2],h=w*H/W;g.drawImage(b,b.naturalWidth*p.c[0],b.naturalHeight*p.c[1],w,Math.min(h,b.naturalHeight*(1-p.c[1])),0,0,W,H);const s=PIC[p.sp],sh=H*p.h,sw=sh*s.naturalWidth/s.naturalHeight;g.drawImage(s,W*p.x-sw/2,H*(p.b||.98)-sh,sw,sh);return G.photos[k]=c.toDataURL('image/jpeg',.88)}catch(e){return G.photos[k]=U(p.sp)}}
const photo=k=>G.photos[k]||shoot(k);
/* ---------- конструкторы ---------- */
function el(tag,cls,html,par=L){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;par.appendChild(e);return e}
const at=(e,x,y)=>{e.style.left=x+'%';e.style.top=y+'%';return e};
function sp(n,x,y,h,cls='',par=L){const i=el('img','sp '+cls,null,par);i.alt='';i.src=U(n);i.dataset.n=n;if(/^(ed|den|sci|coach|blog|(boy|girl)_(wave|think|cam|dirty|clean))/.test(n))i.classList.add('idle');i.style.height=h+'%';return at(i,x,y)}
function btn(t,x,y,cls,fn,par=L){const b=el('button','btn abs '+(cls||''),t,par);at(b,x,y);b.onclick=fn;return b}
function bub(t,x,y,side,key,w){const b=el('div','bub '+(side||''),t+(key?` <button class="say">${SPK}</button>`:''));at(b,x,y);if(w)b.style.width=`calc(var(--u)*${w})`;wordify(b);if(key){$('.say',b).onclick=e=>{e.stopPropagation();say(key)};say(key)}return b}
function lower(tag,t){L.querySelectorAll('.lower').forEach(e=>e.remove());return el('div','lower',`<b>${tag}</b><span>${t}</span>`)}
const head=t=>{L.querySelectorAll('.head').forEach(e=>e.remove());return el('div','head',t)};
const wob=e=>{e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')};
const quake=()=>{L.classList.remove('quake');void L.offsetWidth;L.classList.add('quake')};
const flash=()=>{const f=el('div','flash',null,stage);setTimeout(()=>f.remove(),600)};
const move=(e,p,ms=700,ez='cubic-bezier(.4,0,.2,1)')=>{e.classList.remove('pop');e.style.transition=`all ${ms}ms ${ez}`;void e.offsetWidth;Object.assign(e.style,p)};
const newsCard=(i,ex='')=>`<div class="news" style="position:relative"><div class="im"><img src="${U(NEWS[i].p)}"></div><p>${NEWS[i].t}</p>${ex}</div>`;
function confetti(n=70){for(let i=0;i<n;i++){const c=el('i','confetti',null,stage);c.style.cssText=`left:${rnd(0,100)}%;top:-4%;background:${['#ffc93c','#d7263d','#1f6feb','#34c86b','#fff','#a855f7'][i%6]};--dx:${rnd(-14,14)}vw;animation-duration:${rnd(1.8,3.6)}s;animation-delay:${rnd(0,.7)}s`;setTimeout(()=>c.remove(),4600)}}
function setCoins(d){G.coins+=d;$('#hCoin b').textContent=G.coins;$('#hCoin').classList.remove('off')}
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
const GT={newsroom:[96.2,33],map:[3.4,57],dentist:[21.5,65],lab:[36.6,63.5],canteen:[74.5,34.5],gym:[86.5,57],blogger:[68.7,3.5],edit:[58,84],live:[9.3,42]};
function gtooth(k){if(G.teeth[k]||!GT[k])return;const t=el('div','gtooth click',TOOTH);at(t,...GT[k]);t.onclick=e=>{e.stopPropagation();if(G.teeth[k])return;G.teeth[k]=1;fx.coin();t.classList.add('got');hudTooth();setTimeout(()=>t.remove(),850)}}
function hudTooth(){const n=Object.keys(G.teeth).length,h=$('#hTooth');h.classList.toggle('off',!n);$('b',h).textContent=n+' / '+Object.keys(GT).length}
const allTeeth=()=>Object.keys(G.teeth).length===Object.keys(GT).length;
const left=()=>30-5*Object.keys(G.done).length;
function hudAir(on){const h=$('#hAir');h.classList.toggle('off',!on);$('b',h).textContent='LIVE SHOW IN '+left()+':00'}
/* ---------- общие мини-игры ---------- */
// видоискатель плавает по кадру; ученик кричит «Now!», учитель нажимает
async function camera(c,k,tx,ty){const p=PH[k];lower('CAMERA',`Take a photo of ${p.w}! Say: <b style="all:unset;color:#d7263d">Now!</b>`);const v=el('div','vf click','<i></i><i></i><i></i><i></i><b>● REC</b>');let x=tx,y=ty,miss=0;
 await c.step(done=>{const a=rnd(0,6),stop=c.raf(t=>{const s=miss>1?.55:1;x=tx+Math.sin(t*1.25*s+a)*30;y=ty+Math.sin(t*.9*s+a*2)*14;at(v,x,y);v.classList.toggle('on',Math.hypot(x-tx,(y-ty))<9)});
  const snap=()=>{stop();at(v,tx,ty);done()};v.onclick=()=>{fx.shot();if(Math.hypot(x-tx,y-ty)<11)snap();else{miss++;flash();const o=bub('Oops! Try again!',50,22,'');setTimeout(()=>o.remove(),900);if(miss>3)snap()}};return()=>{fx.shot();snap()}});
 iris();v.remove();const o=el('div','pola pop dev',`<img src="${shoot(k)}">`);at(o,50,47);lower('PHOTO','Great photo! What can you see?');await c.step();move(o,{left:'60%',top:'4%',scale:.08},600);fx.whoosh();await c.wait(500);o.remove()}
// штамп на новость: FACT / MYTH
async function verify(c,ids){for(const i of ids){L.querySelectorAll('.bub,.vfy,.shade').forEach(e=>e.remove());el('div','shade');const n=NEWS[i];lower('CHECK','Is it a fact or a myth?');const w=el('div','abs vfy pop',newsCard(i));at(w,34,47);w.style.zIndex=30;
  const v=el('div','abs vfy vs pop','<button class="stamp fact">FACT</button><button class="stamp myth">MYTH</button>');at(v,70,47);v.style.zIndex=30;
  await c.step(done=>{const hit=k=>{if(k!==n.ok){fx.no();wob(w);lower('CHECK','Are you sure? Think again!');return}fx.stamp();quake();$('.news',w).insertAdjacentHTML('beforeend',`<span class="st stamp slam ${k}">${k.toUpperCase()}</span>`);setTimeout(()=>c.live&&inkHit($('.st',w),k),200);v.remove();lower(k.toUpperCase(),n.why);done()};
   $('.fact',v).onclick=()=>hit('fact');$('.myth',v).onclick=()=>hit('myth');return()=>hit(n.ok)});await c.step();if(n.ok==='myth'){shatter(w);await c.wait(750)}else{golden(w);move(w,{top:'-30%'},600);await c.wait(620)}w.remove();L.querySelectorAll('.shade').forEach(e=>e.remove())}}
