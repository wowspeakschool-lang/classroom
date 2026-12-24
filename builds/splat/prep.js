/* экран преподавателя: до урока; вернуться — «←» с первого экрана (Анна, 23.12.2026: в самом уроке ни плана, ни режима). Настройки — PREP и PREP_T в tail.js */
function prep(){if($('#prep'))return;hush();const o=el('div','','',stage);o.id='prep';const w=el('div','pcard',`<small>Экран преподавателя</small><h1>${PREP_T}</h1>`,o);
 PREP.forEach(([t,os,get,set])=>{const r=el('div','prow',`<b>${t}</b>`,w),g=el('div','pseg','',r);os.forEach(([n,v])=>{const b=el('button',(get()||0)===v?'on':'',n,g);b.onclick=()=>{set(v);g.querySelectorAll('button').forEach(q=>q.classList.toggle('on',q===b));fx.pop()}})});
 if(PLAN){const r=el('div','prow','<b>План урока</b>',w),g=el('div','plinks','',r),b=el('button','','Открыть',g);b.id='bPlan';b.onclick=()=>{const w=open('','_blank');if(!w)return;w.document.write(PLAN);w.document.close()};new DOMParser().parseFromString(PLAN,'text/html').querySelectorAll('a[download]').forEach(a=>{const l=el('a','',/docx/.test(a.getAttribute('href').slice(0,300)+a.download)?'Word':'PDF',g);l.href=a.getAttribute('href');l.download=a.download;l.target='_blank'})}
 const s=el('button','btn','Начать урок',w);s.id='bStart';s.onclick=()=>{fx.ok();o.classList.add('bye');setTimeout(()=>o.remove(),450);if(C)go0(0);else go(0)}}

/* «мало времени»: на экране выбора — отдельная маленькая кнопка сразу к финалу; Skip ведёт просто на следующий экран (Анна, 24.12.2026) */
function finBtn(t,n,before){const b=el('button','',`<svg viewBox="0 0 24 24"><path d="M4 5l7 7-7 7zM12 5l7 7-7 7z"/></svg>${G.nr?'':'<span>Finish'+(T.map?'':': '+t)+'</span>'}`);b.id='fin';if(T.map)b.classList.add('row');b.title='Мало времени: сразу к финалу';b.onclick=()=>{before&&before();go(n)}}
/* после нажатия мышью кнопка не остаётся «выбранной» — иначе браузер рисует вокруг неё чёрную рамку */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,a');if(b&&document.activeElement===b)b.blur()},true);
