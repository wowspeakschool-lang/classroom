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
 TS=s=>`<img class="yn" src="${U(s?'thumb_up':'thumb_down')}" alt="">`;
const pc=n=>/^brush_/.test(n)?`<i class="nri nrb"><img src="${U(n)}" alt=""></i>`:`<img class="nri" src="${U(n)}" alt="">`;
const VS={'should':YS,"shouldn't":NS,'good':TS(1),'bad':TS(0),'clean':pc('hands_clean'),'dirty':pc('hands_dirty'),"it's true!":YS,"it isn't true!":NS,'yes!':YS,'no!':NS};
const PBW=[[/brush hard/,'n_hard'],[/change our/,'n_change'],[/share/,'share'],[/two minutes/,'n_twice'],[/new toothbrush/,'brush_new'],[/the floor/,'n_floor'],[/five seconds|sandwich/,'n_floor'],[/rocky/,'blog_sorry'],[/cat runs|a cat/,'cat_news'],[/super reporter/,'check']];
/* «Не читает» — значит без слов: надпись прячем, остаются картинка и динамик (Анна, 23.12.2026) */
const hide=e=>[...e.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim()){const s=document.createElement('span');s.className='nrt';n.replaceWith(s);s.append(n)}else if(n.nodeType===1&&/^(U|BR|SPAN|B)$/.test(n.tagName)&&!/gap|nrt/.test(n.className))n.classList.add('nrt')});
const TH=w=>`<svg class="thm" viewBox="0 0 60 100"><rect x="8" y="6" width="20" height="68" rx="10" fill="#fff" stroke="#24345c" stroke-width="3"/><circle cx="18" cy="80" r="15" fill="${w?'#f0483e':'#3d8bff'}" stroke="#24345c" stroke-width="3"/><rect x="13.500" y="${w?18:58}" width="9" height="${w?60:22}" rx="4" fill="${w?'#f0483e':'#3d8bff'}"/>${w?'<g stroke="#ff9d1e" stroke-width="3.500" stroke-linecap="round"><circle cx="45" cy="28" r="7" fill="#ffc93c" stroke="none"/><path d="M45 14v-4M45 42v4M31 28h-1M59 28h0M36 19l-2-2M54 19l2-2M36 37l-2 2M54 37l2 2"/></g>':'<g stroke="#3d8bff" stroke-width="3.500" stroke-linecap="round"><path d="M45 14v28M33 21l24 14M57 21L33 35"/></g>'}</svg>`;
const OPP={'cold water':()=>pc('water')+TH(0),'warm water':()=>pc('water')+TH(1),'water + soap':()=>pc('water')+'<b class="plus">+</b>'+pc('soap')};
const BKP={water:'water',juice:'juice',soap:'soap',teeth:'teeth',news:'newspaper',sandwich:'sandwich',clean:'hands_clean',dirty:'hands_dirty'};
const txt=e=>{const q=e.cloneNode(true);q.querySelectorAll('.nrs,.say,.li,small').forEach(x=>x.remove());q.querySelectorAll('br').forEach(x=>x.replaceWith(' '));return q.textContent};
const spk=(e,t)=>{if(!vt(t))return 0;e.insertAdjacentHTML('beforeend',' <i class="nrs" title="Послушать">'+SPK+'</i>');e.lastElementChild.dataset.v=t;return 1};
const each=(s,f)=>L.querySelectorAll(s).forEach(e=>{if(!e.querySelector('.nrs,.say,.nri,.yn'))f(e)});
const HAND='<svg class="yn" viewBox="0 0 40 40"><path d="M13 2h14l11 11v14L27 38H13L2 27V13z" fill="#d7263d" stroke="#fff" stroke-width="2.500"/><path d="M12 21v-7m5 6v-10m5 10v-10m5 12v-8M12 20c0 8 3 11 8 11s7-3 7-10" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg>',PLAY_='<svg class="yn" viewBox="0 0 40 40"><path d="M11 6l24 14-24 14z" fill="currentColor"/></svg>',BULB='<svg class="yn" viewBox="0 0 40 40"><path d="M20 4a12 12 0 0 0-7 21.700c1.500 1.200 2 2.300 2 4.300h10c0-2 .5-3.100 2-4.300A12 12 0 0 0 20 4z" fill="#fff" stroke="#1b2440" stroke-width="2.600"/><path d="M15.500 34h9M17.500 37.500h5" stroke="#1b2440" stroke-width="2.600" stroke-linecap="round"/></svg>',SAVE_='<svg class="yn" viewBox="0 0 40 40"><path d="M20 5v20M11 17l9 9 9-9M6 34h28" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* надписи на кнопках и табличках → значки */
const ICB=[[/^stop!|^here!/,HAND],[/^go!|^secret/,PLAY_],[/^help/,BULB],[/^save/,SAVE_],[/^listen/,'<span class="yn">'+SPK+'</span>'],[/^← games/,'<svg class="yn" viewBox="0 0 40 40"><path d="M24 8L12 20l12 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>']];
const AUTO=/^(BASKETBALL|SCORE|FACT|MYTH|YES|NO$|TRUE|NOT TRUE|\d+ \/ \d)/;
function deco(){if(!G.nr||!C)return;const k=key(at_);
 L.querySelectorAll('.btn').forEach(e=>{if(e.querySelector('.yn,.nrs,.nri,img'))return;const p=ICB.find(q=>q[0].test(norm(e.textContent)));if(p){hide(e);[...e.children].forEach(q=>q.classList.add('nrt'));e.insertAdjacentHTML('afterbegin',p[1]);e.classList.add('ico')}});
 L.querySelectorAll('span.stamp').forEach(e=>{if(!e.querySelector('.yn')&&/[a-z]/i.test(e.textContent)){hide(e);e.insertAdjacentHTML('afterbegin',e.classList.contains('fact')?YS:NS);e.classList.add('icst')}});
 {const t=L.querySelector('.tv');if(t&&/^BREAKING/.test(t.textContent.trim()))t.innerHTML=`<img class="pop tvp" src="${U('newspaper')}">`}
 each('.vs button',e=>{const q=e.classList.contains('stamp')?(e.classList.contains('fact')?YS:NS):VS[norm(e.textContent)];if(q){e.insertAdjacentHTML('afterbegin',q);hide(e)}});
 each('.news p,.post p',e=>{const t=txt(e);if(spk(e,t)){hide(e);setTimeout(()=>e.isConnected&&sayt(t),350)}});
 L.querySelectorAll('.post p .say').forEach(b=>b.parentNode.querySelector('.nrt')||hide(b.parentNode));
 each('.lower>span',e=>{const t=txt(e);hide(e);if(!vt(t)){e.parentNode.classList.add('nrt');return}if(spk(e,t)&&k!=='words'&&AUTO.test(e.previousElementSibling.textContent))setTimeout(()=>e.isConnected&&sayt(t),250)});
 each('.btn.w',e=>{const t=txt(e);if(e.classList.contains('back')||!spk(e,t))return;hide(e);const p=!e.querySelector('img')&&PBW.find(q=>q[0].test(norm(t)));if(p)e.insertAdjacentHTML('afterbegin',pc(p[1]));if(k==='paper')e.addEventListener('click',()=>sayt(t));if(k==='blogger'&&!/…/.test(t))sayt(t)});
 each('.opt',e=>{const t=txt(e);if(!spk(e,t))return;const p=OPP[norm(t)];if(p){e.querySelector('em').remove();hide(e);e.classList.add('pic');e.insertAdjacentHTML('afterbegin',p())}});
 each('.pin,.bcard b,.myc b',e=>{const d=e.classList.contains('done');if(spk(e,txt(e))){hide(e);if(d)e.insertAdjacentHTML('afterbegin',YS)}});
 each('.prompt>div',e=>{const t=txt(e);if(spk(e,t)){hide(e);sayt(t)}});
 L.querySelectorAll('.prompt').forEach(e=>{const n=e.firstChild;if(n&&n.nodeType===3){const t=e.textContent;hide(e);if(spk(e,t))sayt(t)}});
 if(k==='words')each('.abs>b',e=>{const t=txt(e);if(spk(e,t)&&!e.classList.contains('pop'))sayt(t)})}
new MutationObserver(deco).observe(L,{childList:true,subtree:true});
{const b=bub;bub=(t,x,y,s,key_,w)=>{const e=b(t,x,y,s,key_,w);if(!G.nr)return e;if(!key_&&spk(e,t))sayt(t);[...e.children].forEach(q=>/say|nrs/.test(q.className)||q.classList.add('nrt'));hide(e);e.style.width='';return e}}
stage.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.nrs');if(!b)return;e.stopPropagation();e.preventDefault();b.seq?sayts(b.seq):sayt(b.dataset.v)},true);
/* эфир: текста нет. Фраза звучит, под ней две картинки; нажать ту, что услышал, вторая не звучит (Анна, 23.12.2026) */
const LV=[['[Clean] teeth','Clean [teeth], happy smile! Goodbye!','juice']];
async function nrLive(c,pr,bk,t,extra,pre){const q=LV.find(q=>t.startsWith(q[0]));let wr=extra[0].toLowerCase();if(q){t=q[1];wr=q[2]}let w=/\[(.+?)\]/.exec(t)[1].toLowerCase();if(/^My news/.test(t)){w=G.my.p;wr=shuffle(MYP.map(m=>m[0]).filter(m=>m!==w))[0]}
 const s=t.replace(/[[\]]/g,'').split(/<u>|<\/u>/).map((q,i)=>i%2?(VT[norm(q)]?q:null):q.replace(/^[.\s]+/,'')).filter(q=>q===null||norm(q));if(pre)s.unshift({k:'call'});
 const im=k=>{const p=BKP[k]||k;return p[0]==='<'?p:`<img src="${U(p)}" alt="">`};bk.innerHTML='';pr.classList.remove('dead');pr.innerHTML='<div class="nlv"><i class="nrs">'+SPK+'</i></div>';pr.querySelector('.nrs').seq=s;const es=shuffle([w,wr]).map(k=>{const e=el('button','lc pop',im(k),pr.firstChild);e.dataset.k=k;return e});sayts(s);
 await c.step(d=>{const hit=e=>{if(e.dataset.k!==w){fx.no();wob(e);sayts(s);return}fx.ok();e.classList.add('ok');const [x,y]=cen(e);burst(x,y,{n:22,c:['#ffd84d','#fff'],s:'spark',v:9,l:26});es.forEach(o=>{o.onclick=null;if(o!==e)o.classList.add('off')});d()};es.forEach(e=>e.onclick=()=>hit(e));return()=>hit(es.find(e=>e.dataset.k===w))});await c.step()}
/* карта: маркер обводит два места, голос спрашивает «To the dentist or to the lab?» — ребёнок отвечает, учитель нажимает */
function nrMap(c){const q=shuffle(PK.filter(k=>!G.done[k])).slice(0,2);setTimeout(()=>{if(!c.live)return;q.forEach((k,i)=>setTimeout(()=>{if(!c.live)return;const e=inkRing(PL[k][1],PL[k][2]+2,11,17);e.style.pointerEvents='none';fx.marker()},i*700));const b=L.querySelector('.lower .nrs'),s=q[1]?['To '+PL[q[0]][0],'or to '+PL[q[1]][0]+'?']:['Let’s go to '+PL[q[0]][0]+'!'];if(b)b.seq=s;sayts(s)},700)}
/* режим выбирают на экране преподавателя, до урока */
function setRead(nr){G.nr=nr;stage.classList.toggle('nr',!!nr)}
