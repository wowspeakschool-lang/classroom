/* ================= «Не читает»: картинки и голос вместо чтения (Анна, 23.12.2026). Общий слой 7–9 a и b =================
   VT: {текст → ключ mp3}, собирает nr_zvuk.py. Элементы на экране украшает наблюдатель, сцены о режиме почти не знают. */
const VT=/*VT*/{},MISS=new Map();G.nr=0;
const norm=t=>t.replace(/<[^>]+>|[✓✗]/g,' ').replace(/&nbsp;|\u00a0/g,' ').split('·')[0].replace(/[“”"]/g,'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').replace(/ ([.,!?])/g,'$1').trim().toLowerCase();
const vt=t=>{const n=norm(t);if(!/[a-z]{2}/.test(n))return;if(!VT[n]){MISS.set(n,t.replace(/\s+/g,' ').trim());return}return VT[n]};
let sq=0;{const h=hush;hush=()=>{sq++;h()}}
/* несколько реплик подряд; null — пауза, чтобы ученик сказал своё имя */
async function sayts(a){hush();let id=sq;for(const t of a){if(t===null){await new Promise(r=>setTimeout(r,1100));if(id!==sq)return;continue}const k=t.k||vt(t);if(!k)continue;say(k);id=sq;const x=cur;await new Promise(r=>{x.onended=x.onpause=x.onerror=r;setTimeout(r,14000)});if(id!==sq)return;await new Promise(r=>setTimeout(r,160));if(id!==sq)return}}
const sayt=t=>{const k=vt(t);k&&say(k)};
const YS='<svg class="yn" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#18a34c"/><path d="M10 21l7 7 13-15" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 NS='<svg class="yn" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#d7263d"/><path d="M12 12l16 16M28 12L12 28" fill="none" stroke="#fff" stroke-width="5.500" stroke-linecap="round"/></svg>',
 TS=s=>`<svg class="yn" viewBox="0 0 40 42"><path d="M10 3c4-2 7 1 10 1s6-3 10-1c7 3 8 11 5 18-2 5-2 10-4 16-1 4-5 4-6-1-1-5-1-8-5-8s-4 3-5 8c-1 5-5 5-6 1-2-6-2-11-4-16C2 14 3 6 10 3z" fill="${s?'#fff':'#e8cf86'}" stroke="#24345c" stroke-width="1.600"/><circle cx="14.500" cy="13" r="1.900" fill="#24345c"/><circle cx="25.500" cy="13" r="1.900" fill="#24345c"/><path d="${s?'M13 18q7 7 14 0':'M13 23q7-7 14 0'}" fill="none" stroke="#24345c" stroke-width="2" stroke-linecap="round"/></svg>`;
const pc=n=>/^brush_/.test(n)?`<i class="nri nrb"><img src="${U(n)}" alt=""></i>`:`<img class="nri" src="${U(n)}" alt="">`;
const VS={'should':YS,"shouldn't":NS,'good':TS(1),'bad':TS(0),'clean':pc('hands_clean'),'dirty':pc('hands_dirty'),"it's true!":YS,"it isn't true!":NS,'yes!':YS,'no!':NS};
const PBW=[[/brush hard/,'n_hard'],[/change our/,'n_change'],[/share/,'share'],[/two minutes/,'n_twice'],[/new toothbrush/,'brush_new'],[/the floor/,'n_floor'],[/five seconds|sandwich/,'n_floor'],[/rocky/,'blog_sorry'],[/cat runs|a cat/,'cat_news'],[/super reporter/,'check']];
const BKP={fact:YS,myth:NS,should:YS,"shouldn't":NS,yes:YS,no:NS,toothbrush:'brush_new',soap:'soap',germs:'germ_green',sugar:'sugar',teeth:'n_twice',news:'newspaper',juice:'juice'};
const IDP={clean:'hands_clean',dirty:'hands_dirty',new:'brush_new',old:'brush_old',water:'water',soap:'soap','very small germs':'germ_green','a pet germ':'germ_purple','a sandwich':'sandwich',sugar:'sugar','orange juice':'juice','ten bottles of juice':'juice','play basketball':'ball','a golden toothbrush':'brush_new','blue hair':'blog_cool'};
const dot=(c,s)=>`<i class="nrd" style="background:${c};width:${s}em;height:${s}em"></i>`;
const IDS={big:dot('#4d92ff',1.7),small:dot('#4d92ff',.6),green:dot('#34c86b',1.3),funny:'<svg class="nri" viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="#ffd34d" stroke="#c58508" stroke-width="2"/><path d="M10 15l6 3-6 3M30 15l-6 3 6 3" fill="none" stroke="#5a3b00" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><path d="M11 25h18q-2 9-9 9t-9-9z" fill="#5a3b00"/></svg>'};
const txt=e=>{const q=e.cloneNode(true);q.querySelectorAll('.nrs,.say,.li,small').forEach(x=>x.remove());q.querySelectorAll('br').forEach(x=>x.replaceWith(' '));return q.textContent};
const spk=(e,t)=>{if(!vt(t))return 0;e.insertAdjacentHTML('beforeend',' <i class="nrs" title="Послушать">'+SPK+'</i>');e.lastElementChild.dataset.v=t;return 1};
const each=(s,f)=>L.querySelectorAll(s).forEach(e=>{if(!e.querySelector('.nrs,.say,.nri,.yn'))f(e)});
const AUTO=/^(BASKETBALL|SCORE|FACT|MYTH|YES|NO$|TRUE|NOT TRUE|\d+ \/ \d)/;
function deco(){if(!G.nr||!C)return;const k=key(at_);
 each('.vs button',e=>{const q=e.classList.contains('stamp')?(e.classList.contains('fact')?YS:NS):VS[norm(e.textContent)];if(q)e.insertAdjacentHTML('afterbegin',q)});
 each('.news p,.post p',e=>{const t=txt(e);if(spk(e,t))setTimeout(()=>e.isConnected&&sayt(t),350)});
 each('.lower span',e=>{const t=txt(e);if(spk(e,t)&&k!=='words'&&AUTO.test(e.previousElementSibling.textContent))setTimeout(()=>e.isConnected&&sayt(t),250)});
 each('.btn.w',e=>{const t=txt(e);if(!spk(e,t))return;const p=PBW.find(q=>q[0].test(norm(t)));if(p)e.insertAdjacentHTML('afterbegin',pc(p[1]));if(k==='paper')e.addEventListener('click',()=>sayt(t));if(k==='blogger'&&!/…/.test(t))sayt(t)});
 each('.opt',e=>{const t=txt(e);if(!spk(e,t))return;if(/soap/.test(t))e.lastElementChild.insertAdjacentHTML('beforebegin',pc('soap'))});
 each('.pin,.bcard b',e=>{spk(e,txt(e))});
 each('.prompt>div',e=>{const t=txt(e);if(spk(e,t))sayt(t)});
 each('.bank button',e=>{const p=!e.querySelector('img')&&BKP[e.dataset.w];if(p)e.insertAdjacentHTML('afterbegin',p[0]==='<'?p:pc(p))});
 each('.idea .w',e=>{const t=e.textContent;e.innerHTML=(IDS[t]||(IDP[t]?pc(IDP[t]):''))+t+' <i class="nrv nri">'+SPK+'</i>'});
 if(k==='words')each('.abs>b',e=>{const t=txt(e);if(spk(e,t)&&!e.classList.contains('pop'))sayt(t)})}
new MutationObserver(deco).observe(L,{childList:true,subtree:true});
{const b=bub;bub=(t,x,y,s,key_,w)=>{const e=b(t,x,y,s,key_,w);if(G.nr&&!key_&&spk(e,t))sayt(t);return e}}
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.nrs');if(!b)return;e.stopPropagation();e.preventDefault();b.seq?sayts(b.seq):sayt(b.dataset.v)},true);
/* суфлёр: фраза целиком звучит, ученик выбирает картинку пропущенного слова и повторяет */
const NL=[["It’s a [fact]!","It’s a [fact]! Change your [toothbrush]!",['soap']],["Don’t believe","It’s a [myth]! There is a lot of sugar in [juice]!",['soap']],["Cold water","Wash your hands with [soap]!",['sugar']],["No, you can’t","No! Don’t share your [toothbrush]!",['soap']],["Food on","There are [germs] on the sandwich!",['juice']],["And remember","Brush your [teeth] two times a day! Goodbye!",['soap']]];
const nrLine=(t,x)=>{const q=NL.find(q=>t.startsWith(q[0]));return q?[q[1],q[2]]:[t,x]};
function nrSeg(pr,t,pre){const s=t.replace(/[[\]]/g,'').split(/<u>|<\/u>/).map((q,i)=>i%2?(VT[norm(q)]?q:null):q.replace(/^[.\s]+/,'')).filter(q=>q===null||norm(q));if(pre)s.unshift({k:'call'});pr.firstChild.insertAdjacentHTML('beforeend',' <i class="nrs" title="Послушать">'+SPK+'</i>');pr.querySelector('.nrs').seq=s;sayts(s)}
/* переключатель: на первом экране и всегда в верхней строке */
const EYE='<svg viewBox="0 0 24 24"><path d="M12 6C10 4.500 7 4 3 4v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/></svg>',EAR='<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.600L12.500 19V5L7.600 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.400a8 8 0 0 1 0 11.200"/></svg>';
function setRead(nr,re){G.nr=nr;stage.classList.toggle('nr',!!nr);$('#bRead').innerHTML=(nr?EAR:EYE)+(nr?'Не читает':'Читает');L.querySelectorAll('.rdsw button').forEach((b,i)=>b.classList.toggle('on',i===nr));if(re&&C&&key(at_)!=='hello')go0(at_)}
function rdsw(){const w=el('div','rdsw abs pop',`<small>Ученик</small><button>${EYE}Читает</button><button>${EAR}Не читает</button>`);[...w.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{fx.pop();setRead(i)});return w}
{const b=document.createElement('button');b.className='tb';b.id='bRead';b.title='Ученик читает или не читает: меняет задания на слух и картинки. Текущий экран начнётся сначала';$('#tr').prepend(b);b.onclick=()=>{b.blur();if(!busyW)setRead(G.nr?0:1,1)}}
setRead(0);
