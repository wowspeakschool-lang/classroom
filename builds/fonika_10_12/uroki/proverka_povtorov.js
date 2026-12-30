const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());
const M={},ord={};for(let n=1;n<=10;n++){await p.goto('file:///home/user/classroom/lessons/reading10/u'+n+'.html',{waitUntil:'domcontentloaded'});await p.waitForTimeout(300);
 const g=()=>p.evaluate(()=>list().map(x=>x.t));const a=await g();await p.evaluate(()=>document.getElementById('extra').click());const e=await g();
 ord[n]=[a,e];for(const [s,L] of [['●',a],['○',e]])for(const t of new Set(L)){const k=t.replace(/ · .*/,'');(M[k]??={});M[k][n]=(M[k][n]||'')+(M[k][n]?.includes(s)?'':s)}}
for(const k of Object.keys(M).sort((x,y)=>Object.keys(M[y]).length-Object.keys(M[x]).length))console.log(k.padEnd(26),[1,2,3,4,5,6,7,8,9,10].map(n=>(M[k][n]||'·').padEnd(3)).join(''),Object.keys(M[k]).length);
for(const n of [4,8])console.log(n,ord[n][0].join(' > '),'|| EXTRA',ord[n][1].join(' > '));await b.close()})()
