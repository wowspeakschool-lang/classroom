/* команда: чья очередь; нажать — следующий, после верного ответа переходит сам */
let TM=[],ti=0;function setTeam(){TM=G.team&&G.name?G.name.split(/\s*(?:,|&|\+|\band\b|\sи\s)\s*/i).filter(Boolean):[];if(TM.length<2)TM=[];ti=0;showTurn()}
function showTurn(){let e=$('#turn');if(!TM.length){e&&e.remove();return}if(!e){e=el('button','','',stage);e.id='turn';e.title='Чья очередь: нажмите, чтобы передать ход';e.onclick=()=>{ti++;showTurn();fx.pop()}}e.textContent=TM[ti%TM.length]+'’s turn'}
{const ok=fx.ok;let last=0;fx.ok=(...a)=>{ok.apply(fx,a);const n=Date.now();if(TM.length&&n-last>700){last=n;setTimeout(()=>{ti++;showTurn()},1300)}}}
/* ---------- ход урока ---------- */
const nextOf=n=>PK.includes(Object.keys(T).find(k=>T[k]===n))?T.console:Math.min(S.length-1,n+1);
const LAB={hello:1,robbery:2,words:3,console:4,babylon:5,egypt:6,china:7,england:8,america:9,shop:10,door:11,invent:12,order:13,diploma:14,bonus:15,bye:16};
const key=n=>Object.keys(T).find(k=>T[k]===n);
/* пройденные экраны: «←» возвращает на последний ВИДЕННЫЙ (Анна, 24.12.2026) */
let HIST=[],isB=0;const allDone=()=>PK.every(k=>G.done[k]);
let busyW=0;function go(n){if(!C||PK.includes(key(at_))||PK.includes(key(n))||n===at_)return go0(n);if(busyW)return;busyW=1;C.live=false;C.auto=null;hush();wipe(()=>{busyW=0;go0(n)})}
function go0(n){if(C&&n!==at_&&!isB)HIST.push(at_);isB=0;if(C)C.live=false;hush();at_=n;L.innerHTML='';L.classList.remove('quake','gl');AMBS.hot=0;stage.querySelectorAll('.confetti').forEach(e=>e.remove());$('#bNext').classList.remove('ready');$('#pageno span').textContent=LAB[key(n)]+' / 16';$('#bSkip').style.visibility=n===S.length-1?'hidden':'';const c=C=ctx(n);
 S[n](c).then(r=>{if(!c.live)return;if(r==='end'){c.auto=()=>{confetti();fx.win()};return}go(nextOf(n))}).catch(e=>{console.error('scene',key(n),e);throw e})}
function forward(){if($('#prep'))return;if(C&&C.auto){const a=C.auto;hush();a()}}
function skip(){if(busyW||$('#prep'))return;const k=key(at_);if(k==='bonus'&&C.game)return go(T.bonus);if(PK.includes(k)){visit(k);return go(T.console)}if(k==='console')return go(T[PK.find(q=>!G.done[q])||'door']);go(nextOf(at_))}
function back(){if(busyW||$('#prep'))return;const k=key(at_);if(k==='hello'){HIST=[];return prep()}if(k==='bonus'&&C.game)return go(T.bonus);let n=Math.max(0,at_-1);while(HIST.length){const p=HIST.pop();if(p===at_)continue;if(key(p)==='console'&&G.skip){G.done={...G.skip};G.skip=null}n=p;break}isB=1;go(n)}
$('#bNext').onclick=forward;$('#bSkip').onclick=skip;$('#bPrev').onclick=back;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'&&e.target.type==='text')return;if(['ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();forward()}if(['ArrowLeft','PageUp'].includes(e.key))back()});
$('#bFull').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
const PLAN=/*PLAN*/'';
const PREP_T='THE TIME MACHINE';
const PREP=[['Сколько учеников?',[['Один ученик',0],['Команда',1]],()=>G.team,v=>{G.team=v;G.name=''}]];
/* загрузка: сначала всё, потом урок */
const ALL=/*ALL*/[];
(async()=>{let k=0;const bar=$('#load .bar i'),tick=()=>bar.style.width=(++k/ALL.length*100)+'%';
 await Promise.all(ALL.map(n=>new Promise(r=>{const i=PIC[n]=new Image();if(!IMG)i.crossOrigin='anonymous';i.onload=i.onerror=()=>{tick();r()};i.src=U(n);setTimeout(r,20000)})));
 VOX.forEach(q=>{const a=au[q]=new Audio();a.preload='auto';a.src=AUD?AUD[q]:A+q+'.mp3'});
 await document.fonts.load('400 40px Anton').catch(()=>{});$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),520);const m=/[#&]s=(\w+)/.exec(location.hash);if(m&&T[m[1]]!=null)go(T[m[1]]);else prep()})();

/* счётчики не ложатся на заголовок: есть заголовок — счётчики уходят вправо, к кнопке «на весь экран» */
new MutationObserver(()=>stage.classList.toggle('hh',!!L.querySelector(':scope>.head'))).observe(L,{childList:true});
