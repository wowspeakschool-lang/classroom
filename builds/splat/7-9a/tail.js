/* команда: чья очередь; нажать — следующий, после верного ответа переходит сам */
let TM=[],ti=0;function setTeam(){TM=G.team&&G.name?G.name.split(/\s*(?:,|&|\+|\band\b|\sи\s)\s*/i).filter(Boolean):[];if(TM.length<2)TM=[];ti=0;showTurn()}
function showTurn(){let e=$('#turn');if(!TM.length){e&&e.remove();return}if(!e){e=el('button','','',stage);e.id='turn';e.title='Чья очередь: нажмите, чтобы передать ход';e.onclick=()=>{ti++;showTurn();fx.pop()}}e.textContent=TM[ti%TM.length]+'’s turn'}
{const ok=fx.ok;let last=0;fx.ok=(...a)=>{ok.apply(fx,a);const n=Date.now();if(TM.length&&n-last>700){last=n;setTimeout(()=>{ti++;showTurn()},1300)}}}
/* ---------- ход урока ---------- */
const nextOf=n=>PK.includes(Object.keys(T).find(k=>T[k]===n))?T.map:Math.min(S.length-1,n+1);
const LAB={hello:'1',newsroom:'2',words:'3',feed:'4',map:'5',dentist:'6',lab:'7',canteen:'8',gym:'9',blogger:'10',edit:'11',mynews:'12',live:'13',paper:'14',bonus:'15',bye:'16'};
const key=n=>Object.keys(T).find(k=>T[k]===n);
let busyW=0;function go(n){if(!C||key(at_)==='map'&&PK.includes(key(n))||n===at_)return go0(n);if(busyW)return;busyW=1;C.live=false;C.auto=null;hush();wipe(()=>{busyW=0;go0(n)})}
function go0(n){if(C)C.live=false;hush();at_=n;L.innerHTML='';L.classList.remove('quake','gl');AMBS.hot=0;stage.querySelectorAll('.confetti').forEach(e=>e.remove());$('#bNext').classList.remove('ready');$('#pageno span').textContent=LAB[key(n)]+' / 16';$('#bSkip').style.visibility=n===S.length-1?'hidden':'';const c=C=ctx(n);
 S[n](c).then(r=>{if(!c.live)return;if(r==='end'){c.auto=()=>{confetti();fx.win()};return}go(nextOf(n))}).catch(e=>{console.error('scene',key(n),e);throw e})}
function forward(){if($('#prep'))return;if(C&&C.auto){const a=C.auto;hush();a()}}
function skip(){if(busyW||$('#prep'))return;const k=key(at_);if(k==='bonus'&&C.game)return go(T.bonus);if(PK.includes(k)){G.done[k]=1;return go(T.map)}if(k==='map')return go(T.edit);go(nextOf(at_))}
function back(){if(busyW||$('#prep'))return;const k=key(at_);if(k==='hello')return prep();if(k==='bonus'&&C.game)return go(T.bonus);if(PK.includes(k)||k==='edit')return go(T.map);if(k==='map')return go(T.feed);go(Math.max(0,at_-1))}
$('#bNext').onclick=forward;$('#bSkip').onclick=skip;$('#bPrev').onclick=back;
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'&&e.target.type==='text')return;if(['ArrowRight',' ','PageDown'].includes(e.key)){e.preventDefault();forward()}if(['ArrowLeft','PageUp'].includes(e.key))back()});
$('#bFull').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
const PLAN=/*PLAN*/'';
/* экран преподавателя: до урока; вернуться — «←» с первого экрана (Анна, 23.12.2026: в самом уроке ни плана, ни режима) */
const PREP=[['Сколько учеников?',[['Один ученик',0],['Команда',1]],()=>G.team,v=>{G.team=v;G.name=''}]];
function prep(){if($('#prep'))return;hush();const o=el('div','','',stage);o.id='prep';const w=el('div','pcard',`<small>Экран преподавателя</small><h1>BREAKING NEWS</h1>`,o);
 PREP.forEach(([t,os,get,set])=>{const r=el('div','prow',`<b>${t}</b>`,w),g=el('div','pseg','',r);os.forEach(([n,v])=>{const b=el('button',get()===v?'on':'',n,g);b.onclick=()=>{set(v);g.querySelectorAll('button').forEach(q=>q.classList.toggle('on',q===b));fx.pop()}})});
 if(PLAN){const r=el('div','prow','<b>План урока</b>',w),g=el('div','plinks','',r),b=el('button','','Открыть',g);b.id='bPlan';b.onclick=()=>{const w=open('','_blank');if(!w)return;w.document.write(PLAN);w.document.close()};new DOMParser().parseFromString(PLAN,'text/html').querySelectorAll('a[download]').forEach(a=>{const l=el('a','',/docx/.test(a.getAttribute('href').slice(0,90)+a.download)?'Word':'PDF',g);l.href=a.getAttribute('href');l.download=a.download;l.target='_blank'})}
 const s=el('button','btn','Начать урок',w);s.id='bStart';s.onclick=()=>{fx.ok();o.classList.add('bye');setTimeout(()=>o.remove(),450);if(C)go0(0);else go(0)}}
/* загрузка: сначала всё, потом урок */
const ALL=/*ALL*/[];
(async()=>{let k=0;const bar=$('#load .bar i'),tick=()=>bar.style.width=(++k/ALL.length*100)+'%';
 await Promise.all(ALL.map(n=>new Promise(r=>{const i=PIC[n]=new Image();if(!IMG)i.crossOrigin='anonymous';i.onload=i.onerror=()=>{tick();r()};i.src=U(n);setTimeout(r,20000)})));
 VOX.forEach(q=>{const a=au[q]=new Audio();a.preload='auto';a.src=AUD?AUD[q]:A+q+'.mp3'});
 await document.fonts.load('400 40px Anton').catch(()=>{});$('#load').style.opacity=0;setTimeout(()=>$('#load').remove(),520);const m=/[#&]s=(\w+)/.exec(location.hash);if(m&&T[m[1]]!=null)go(T[m[1]]);else prep()})();
