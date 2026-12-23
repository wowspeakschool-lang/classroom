/* ================= эффекты ================= */
const mkC=(cls,before)=>{const c=document.createElement('canvas');c.className='fxc '+cls;c.width=1280;c.height=720;before?stage.insertBefore(c,before):stage.appendChild(c);return c};
const AMB=mkC('amb',L),FXC=mkC('top');const ag=AMB.getContext('2d'),fg=FXC.getContext('2d');
let parts=[],amb=null,ambT=0;
/* частицы: x,y в % сцены */
function burst(x,y,o={}){const n=o.n||26;for(let i=0;i<n;i++){const a=o.a!=null?o.a+rnd(-(o.sp||.5),o.sp||.5):rnd(0,6.283),v=rnd(.25,1)*(o.v||9);parts.push({x:x*12.8,y:y*7.2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g==null?.28:o.g,r:rnd(.4,1)*(o.r||7),c:(o.c||['#ffc93c','#fff','#ff8a3c'])[i%(o.c||[1,1,1]).length],t:0,l:rnd(.6,1)*(o.l||46),s:o.s||'dot',q:rnd(0,6)})}}
const ring=(x,y,c='#fff',r=190)=>parts.push({s:'ring',x:x*12.8,y:y*7.2,vx:0,vy:0,g:0,r,c,t:0,l:26});
const cen=e=>{const a=e.getBoundingClientRect(),b=stage.getBoundingClientRect();return [(a.left+a.width/2-b.left)/b.width*100,(a.top+a.height/2-b.top)/b.height*100]};
function heart(g,s){g.beginPath();g.moveTo(0,s*.35);g.bezierCurveTo(-s*1.1,-s*.45,-s*.45,-s*1.1,0,-s*.42);g.bezierCurveTo(s*.45,-s*1.1,s*1.1,-s*.45,0,s*.35);g.fill()}
const GL=(g,x,y,r,c,a)=>{const q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(.45,`rgba(${c},${a*.38})`);q.addColorStop(1,`rgba(${c},0)`);g.globalAlpha=1;g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)};
const AMBS={ // живые фоны
 dust:(g,t,n=34,c='#fff3c4')=>{for(let i=0;i<n;i++){const x=(i*97+t*(9+i%5*3))%1320-20,y=(i*61+Math.sin(t*.6+i)*30+t*(4+i%3*2))%640+30;g.globalAlpha=Math.max(0,.25+.3*Math.sin(t*1.4+i*2));g.fillStyle=c;g.beginPath();g.arc(x,y,1.5+i%3,0,7);g.fill()}},
 fire:(g,t,x,y,s)=>{for(let i=0;i<16;i++){const u=(t*(.7+i%4*.12)+i*.173)%1;g.globalAlpha=.55*(1-u);g.fillStyle=['#ffd84d','#ff8a1e','#ff5a1e'][i%3];g.beginPath();g.arc(x+Math.sin(i*7+t*3)*s*.4*(1-u*.5),y-u*s*1.9,s*.17*(1-u)+1,0,7);g.fill()}},
 bg_lab:(g,t)=>{AMBS.dust(g,t,30);[[230,140],[1224,120]].forEach(([x,y],i)=>GL(g,x,y,120,'255,205,115',.36+.07*Math.sin(t*2+i*2)))},
 bg_saudi:(g,t)=>AMBS.dust(g,t,26),bg_india:(g,t)=>AMBS.dust(g,t,24),
 bg_japan:(g,t)=>{for(let i=0;i<24;i++){const u=(t*(.05+i%4*.012)+i*.137)%1;g.save();g.globalAlpha=.9;g.translate(40+(i*53)%240+u*(120+i%5*60)+Math.sin(t+i)*20,-10+u*640);g.rotate(t*1.4+i);g.fillStyle=i%3?'#ffc3d8':'#ff9fc0';g.beginPath();g.ellipse(0,0,7,3.6,0,0,7);g.fill();g.restore()}},
 bg_finland:(g,t)=>{for(let i=0;i<60;i++){const x=195+((i*71+t*(8+i%5*4))%960),y=108+((i*43+t*(26+i%4*9))%200);g.globalAlpha=.85;g.fillStyle='#fff';g.beginPath();g.arc(x,y,1.4+i%3*.7,0,7);g.fill()}},
 bg_spain:(g,t)=>{for(let i=0;i<16;i++){g.globalAlpha=Math.max(0,Math.sin(t*1.3+i*2.1));g.fillStyle='#fff';g.beginPath();g.arc(392+(i*61)%240,52+(i*37)%96,1.4,0,7);g.fill()}},
 bg_korea:(g,t)=>AMBS.dust(g,t,26),bg_australia:(g,t)=>AMBS.dust(g,t,34,'#ffe2a0')};
(function tick(ms){const t=ms/1000;ag.clearRect(0,0,1280,720);const f=AMBS[bgOn];if(f&&!document.hidden)f(ag,t);ag.globalAlpha=1;
 if(parts.length||tick.d){fg.clearRect(0,0,1280,720);tick.d=parts.length;parts=parts.filter(p=>{p.t++;p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;const k=p.t/p.l;if(k>=1)return false;fg.globalAlpha=1-k*k;fg.fillStyle=fg.strokeStyle=p.c;
  if(p.s==='ring'){fg.lineWidth=16*(1-k)+1;fg.beginPath();fg.arc(p.x,p.y,p.r*(1-Math.pow(1-k,3))+4,0,7);fg.stroke()}else if(p.s==='rect'){fg.save();fg.translate(p.x,p.y);fg.rotate(p.q+p.t*.16);fg.fillRect(-p.r/2,-p.r/2,p.r,p.r*.7);fg.restore()}else if(p.s==='heart'){fg.save();fg.translate(p.x+Math.sin(p.t*.09+p.q)*9,p.y);heart(fg,p.r);fg.restore()}
  else if(p.s==='spark'){fg.lineWidth=p.r*.35;fg.beginPath();fg.moveTo(p.x,p.y);fg.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);fg.stroke()}else{fg.beginPath();fg.arc(p.x,p.y,p.r*(p.s==='fire'?1-k*.8:1-k*.4),0,7);fg.fill()}return true})}
 requestAnimationFrame(tick)})(0);
addEventListener('animationend',e=>{if(e.animationName==='pop')e.target.classList.remove('pop')});
let WT='THE ATLAS OF SMILES';
/* перебивка между экранами */
function wipe(mid){const w=el('div','wipe','<i></i><i></i><i></i><b>'+WT+'</b>',stage);fx.whoosh();setTimeout(mid,330);setTimeout(()=>w.remove(),950)}
/* карточка разлетается осколками */
function shatter(e){const a=e.getBoundingClientRect(),b=stage.getBoundingClientRect(),h=e.innerHTML,g=[[0,0],[34,0],[70,0],[100,0],[0,38],[40,30],[64,44],[100,34],[0,72],[30,66],[72,74],[100,70],[0,100],[38,100],[66,100],[100,100]],T=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++){const i=r*4+c;T.push([i,i+1,i+4],[i+1,i+5,i+4])}
 fx.crash();const box=el('div','','');box.style.cssText=`position:absolute;z-index:41;pointer-events:none;left:${(a.left-b.left)/b.width*100}%;top:${(a.top-b.top)/b.height*100}%;width:${a.width/b.width*100}%;height:${a.height/b.height*100}%`;
 T.forEach(t=>{const p=el('div','','',box);p.innerHTML=h;const pt=t.map(i=>g[i]),cx=(pt[0][0]+pt[1][0]+pt[2][0])/3-50,cy=(pt[0][1]+pt[1][1]+pt[2][1])/3-50;p.style.cssText=`position:absolute;inset:0;clip-path:polygon(${pt.map(q=>q[0]+'% '+q[1]+'%').join(',')});transform-origin:${cx+50}% ${cy+50}%`;p.animate([{transform:'none',opacity:1},{transform:`translate(${cx*2.6}%,${cy*1.4-22}%) rotate(${rnd(-70,70)}deg)`,opacity:1,offset:.45},{transform:`translate(${cx*4.2}%,${cy*1.4+190}%) rotate(${rnd(-260,260)}deg)`,opacity:0}],{duration:rnd(800,1150),easing:'ease-in',fill:'forwards'})});
 burst(...cen(e),{n:30,c:['#d7263d','#fff','#8d1022'],s:'rect',v:13,r:12});setTimeout(()=>box.remove(),1200);e.style.visibility='hidden'}
const golden=e=>{const [x,y]=cen(e);ring(x,y,'#ffd84d',260);burst(x,y,{n:46,c:['#ffd84d','#fff6c9','#34c86b'],v:13,g:.12,r:8,l:60});fx.win()};
const inkHit=(e,k)=>{const [x,y]=cen(e);ring(x,y,k==='fact'?'#34c86b':'#ff5468',150);burst(x,y,{n:22,c:k==='fact'?['#16a34a','#34c86b']:['#d7263d','#ff5468'],v:9,r:7,l:34})};
/* затвор фотоаппарата */
function iris(){const i=el('div','iris','',stage);setTimeout(()=>i.remove(),520)}
/* помехи на весь экран */
function glitch(ms=520){fx.stat(ms/1000);const g=el('div','static','',stage);L.classList.add('gl');setTimeout(()=>{g.remove();L.classList.remove('gl')},ms)}
Object.assign(fx,{chop(){for(let i=0;i<17;i++){noise(i*.085,.05,.16*Math.sin((i+1)/18*3.14),160);tone(78,i*.085,.05,'sine',.12,50)}},crash(){noise(0,.35,.3,1200);[2100,1650,2600,1900].forEach((f,i)=>tone(f,i*.035,.22,'triangle',.05))},stat(d){noise(0,d,.12,600,1)},siren(){[0,.36,.72].forEach(d=>{tone(620,d,.18,'square',.045,900);tone(900,d+.18,.18,'square',.045,620)})},boom(){tone(90,0,.9,'sine',.5,32);noise(0,.5,.2,200)},foam(){noise(0,1.7,.12,900,1);for(let i=0;i<14;i++)tone(rnd(500,1400),rnd(.1,1.6),.07,'sine',.04,rnd(900,2200))},heart(){tone(70,0,.12,'sine',.4,45);tone(62,.2,.14,'sine',.32,40)},squeak(){tone(900,0,.12,'sine',.12,1700)},laugh(){for(let i=0;i<5;i++)tone(420-i*18,i*.12,.09,'square',.04,300)},
 warp(){for(let i=0;i<26;i++){tone(110*Math.pow(1.055,i),i*.085,.16,'sawtooth',.03,150*Math.pow(1.055,i))}noise(0,2.3,.14,350,1);for(let i=0;i<9;i++)tone(1100+(i%2)*260,.25+i*.24,.05,'square',.03)},bell(){[523,1046,1568,2093].forEach((q,i)=>tone(q,0,1.4-i*.25,'sine',.12-i*.022))},alarm(){for(let i=0;i<4;i++){tone(740,i*.4,.19,'square',.05);tone(560,i*.4+.2,.19,'square',.05)}},laugh2(){for(let i=0;i<4;i++)tone(170-i*12,i*.17,.13,'sawtooth',.05,120)},grind(){noise(0,.42,.16,700,1)},sneeze(){noise(.0,.5,.05,900,1);noise(.55,.9,.4,300);tone(200,.55,.5,'sawtooth',.12,60)},snap(){noise(0,.03,.25,2500);tone(900,0,.04,'square',.1,300)},zap(){tone(1500,0,.35,'sawtooth',.07,90);noise(0,.3,.09,2000)},oink(){tone(240,0,.12,'sawtooth',.08,330);tone(210,.16,.2,'sawtooth',.08,150)},chime(){[659,784,988,1319].forEach((q,i)=>tone(q,i*.09,.5,'sine',.09))}});
/* рот шевелится: говорящий герой пританцовывает, пока звучит реплика */
/* герой, когда говорит, стоит спокойно: тряска («talk») убрана по просьбе Анны 23.12.2026 */
/* слова в реплике появляются по одному */
function wordify(e){let i=0;const go=n=>{[...n.childNodes].forEach(q=>{if(q.nodeType===3){const f=document.createDocumentFragment();q.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim()){f.append(w);return}const s=document.createElement('span');s.className='wd';s.style.animationDelay=(.12+i++*.1)+'s';s.textContent=w;f.append(s)});q.replaceWith(f)}else if(q.nodeType===1&&!q.matches('button,br'))go(q)})};go(e)}

fx.marker=()=>{noise(0,.42,.14,2600,1);tone(300,0,.4,'sawtooth',.012,420)};
