// Проверка урока: node proverka.js N [папка снимков]. Проход одной кнопкой Next + обрезанное, мелкое, неозвученное, повторы.
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const N=process.argv[2],D=process.argv[3];if(D)fs.mkdirSync(D,{recursive:true});const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
const miss=new Set(),err=new Set();p.on('pageerror',e=>err.add(e.message));p.on('console',m=>{if(m.type()==='error'&&/vo\(\)/.test(m.text()))err.add(m.text())});
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:'))return r.continue();const m=u.match(/site\/media\/(.*?)(\?|$)/),f=m&&'/home/user/classroom/media/'+m[1];if(f&&fs.existsSync(f))return r.fulfill({path:f,headers:{'Access-Control-Allow-Origin':'*'}});if(!/\.mp3/.test(u))miss.add(u);return r.abort()});
await p.addInitScript(()=>{window.__said=[];const A=window.Audio;window.Audio=function(s){__said.push(s.split('/').pop());const a=new A();a.play=()=>{setTimeout(()=>a.onended&&a.onended(),60);return Promise.resolve()};return a}});
await p.goto('file:///home/user/classroom/lessons/reading10/v2/u'+N+'.html');await p.waitForTimeout(500);
const chk=()=>p.evaluate(()=>{const o=[],B=document.getElementById('scr').getBoundingClientRect();document.querySelectorAll('#scr *').forEach(e=>{if(e.closest('svg')||(e.children.length&&e.tagName!=='IMG'))return;const r=e.getBoundingClientRect();if(r.width<4||r.height<4||getComputedStyle(e).visibility==='hidden'||+getComputedStyle(e).opacity<.05)return;
 if(r.right>B.right+3||r.left<B.left-3||r.bottom>B.bottom+3||r.top<B.top-3)o.push('за доской: '+(e.className||e.tagName)+' '+(e.textContent||'').slice(0,12));
 for(let a=e.parentElement;a&&a.id!=='scr';a=a.parentElement){if(a.dataset.clip!==undefined)break;const c=getComputedStyle(a);if(c.overflowX==='visible'&&c.overflowY==='visible')continue;const q=a.getBoundingClientRect();if(Math.max(r.right-q.right,q.left-r.left,r.bottom-q.bottom,q.top-r.top)>4)o.push('обрезано: '+(e.className||e.tagName)+' '+(e.textContent||'').slice(0,12))}});
 const f=document.getElementById('fit'),m=(f.style.transform.match(/[\d.]+/)||[1])[0];if(+m<.9)o.push('ужато '+(+m).toFixed(2));return [...new Set(o)].slice(0,4)});
const rep=[],T=[];
for(const tab of ['main','extra']){if(tab==='extra')await p.evaluate(()=>document.getElementById('extra').click());const L=await p.evaluate(()=>list().length);
 for(let k=0;k<L;k++){await p.evaluate(k=>go(k),k);await p.waitForTimeout(120);const t=await p.evaluate(()=>list()[i].t);T.push((tab==='extra'?'*':'')+t);const id=`${tab[0]}${String(k).padStart(2,'0')}`;let bad=new Set(await chk());if(D)await p.screenshot({path:`${D}/${id}_a.jpg`,type:'jpeg',quality:80});
  let n=0,shot=0;for(;n<90;n++){const r=await p.evaluate(()=>[nextStep(),i]);if(!r[0]||r[1]!==k)break;await p.waitForTimeout(n<4?160:60);(await chk()).forEach(x=>bad.add(x));if(D&&n===1){await p.screenshot({path:`${D}/${id}_b.jpg`,type:'jpeg',quality:80})}}
  if(n>=90)bad.add('Next зациклился');if(D&&n>2){await p.waitForTimeout(500);await p.screenshot({path:`${D}/${id}_c.jpg`,type:'jpeg',quality:80})}
  if(bad.size)rep.push(id+' '+t+': '+[...bad].join('; '))}}
const voice=await p.evaluate(()=>[...VOICE]);fs.writeFileSync(`/home/user/classroom/builds/fonika_10_12/v2/uroki/u${N}.voice.json`,JSON.stringify(voice));
console.log(`u${N}: экранов ${T.length}, слов на озвучку ${voice.length}\n${T.join(' > ')}\nошибки: ${[...err].join(' | ')||'нет'}\nнет файлов: ${[...miss].join(' ')||'нет'}\nвид: ${rep.join('\n     ')||'чисто'}`);await b.close()})().catch(e=>{console.log('ПАДЕНИЕ',e.message);process.exit(1)});
