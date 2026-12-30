const {chromium}=require('playwright');const fs=require('fs');
const D='/tmp/claude-0/s/505581203606/scratchpad/v318/';const B=JSON.parse(fs.readFileSync(D+'b.json'));
const L={};B.forEach(([u,l,k,n,t,p,lid])=>{(L[lid]=L[lid]||{u,l,k,b:[]}).b.push({id:`00000000-0000-4000-8000-${String(u).padStart(2,'0')}${String(l).padStart(2,'0')}${String(n).padStart(8,'0')}`,lesson_id:lid,type:t,payload:p,sort_order:n-1})});
exports.L=L;
exports.open=async(br,lid,w,h,dsf)=>{const c=await br.newContext({viewport:{width:w,height:h},deviceScaleFactor:dsf||1,isMobile:w<600,hasTouch:w<600,ignoreHTTPSErrors:true});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(String(e).slice(0,200)));
await p.route('**/*',r=>{const u=r.request().url();const H={'access-control-allow-origin':'*','access-control-allow-headers':'*','content-range':'0-1/1'};
 if(u.startsWith('http://127.0.0.1'))return r.continue();
 if(u.includes('/rest/v1/')||u.includes('/auth/v1/')||u.includes('/functions/v1/')){if(r.request().method()==='OPTIONS')return r.fulfill({status:200,headers:H,body:''});const x=L[lid];let o=[];
  if(u.includes('classroom_blocks'))o=x.b;else if(u.includes('classroom_lessons'))o={title:x.k==='test'?`Unit ${x.u} Test`:`Homework ${x.l}`,kind:x.k,unit_id:'u'};else if(u.includes('classroom_units'))o={title:'Unit '+x.u,sort_order:x.u,course_id:'c'};else if(u.includes('classroom_courses'))o={title:'Go Getter 4',slug:'gg4'};
  return r.fulfill({status:200,headers:H,contentType:'application/json',body:JSON.stringify(o)})}
 const m=u.match(/classroom-media\/site\/(media\/[^?]*\.(webp|png))/);if(m){const f='/home/user/classroom/'+decodeURIComponent(m[1]);return fs.existsSync(f)?r.fulfill({status:200,headers:H,contentType:'image/webp',body:fs.readFileSync(f)}):r.fulfill({status:404,body:''})}
 return r.abort()});
await p.goto(`http://127.0.0.1:5199/?run=${lid}&preview=1`);return p};
if(require.main===module)(async()=>{const br=await chromium.launch();const lid=process.argv[2];const p=await exports.open(br,lid,390,844,1);await p.waitForTimeout(3500);await p.screenshot({path:D+'a0.png'});console.log(p.errs,(await p.evaluate(()=>document.body.innerText)).slice(0,600));console.log(await p.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.className+'|'+b.innerText.slice(0,30)).join('\n')));await br.close()})()
