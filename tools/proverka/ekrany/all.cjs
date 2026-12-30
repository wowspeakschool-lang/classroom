const {chromium}=require('playwright');const fs=require('fs');const S=require('./shot.cjs');const [w,i,n]=process.argv.slice(2).map(Number);const D=__dirname+'/sh'+w+'/';fs.mkdirSync(D,{recursive:true});
(async()=>{const br=await chromium.launch();const ids=Object.keys(S.L).filter((_,k)=>k%n===i);const out=[];
for(const lid of ids){const x=S.L[lid];let p;try{p=await S.open(br,lid,w,w<600?844:800);await p.waitForSelector('.kst',{timeout:15000});await p.waitForTimeout(500);
 const k=await p.locator('.kst').count();
 for(let j=0;j<k;j++){await p.locator('.kst').nth(j).click();await p.waitForTimeout(160);await p.evaluate(()=>Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,2500)}))));
  const m=await p.evaluate(()=>{const W=innerWidth;const o=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+2||r.left<-2)&&getComputedStyle(e).position!=='fixed'&&!e.closest('[class*=kst]')&&!e.closest('svg')){let q=e.parentElement,sc=false;while(q){const c=getComputedStyle(q);if(/auto|scroll/.test(c.overflowX)&&q.scrollWidth>q.clientWidth+2){sc=q.className||q.tagName;break}q=q.parentElement}o.push(e.tagName+'.'+String(e.className).slice(0,30)+(sc?' в прокрутке '+String(sc).slice(0,25):'')+' '+Math.round(r.right))}});
   const cl=[...document.querySelectorAll('button,.tile,[class*=tile],[class*=chip],[class*=card]')].filter(e=>e.scrollWidth>e.clientWidth+3&&e.clientWidth&&getComputedStyle(e).overflowX!=='visible').map(e=>String(e.className).slice(0,30)+':'+e.innerText.slice(0,30));
   const bad=[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src.split('/').slice(-2).join('/'));
   return{h:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,o:o.slice(0,4),cl:cl.slice(0,4),bad}});
  const nm=`${x.u}_${x.l}_${String(j+1).padStart(2,'0')}`;await p.screenshot({path:D+nm+'.jpg',type:'jpeg',quality:70,fullPage:true});out.push({nm,k,b:x.b.length,...m,e:p.errs.splice(0)})}
}catch(e){out.push({nm:`${x.u}_${x.l}`,fail:String(e).slice(0,200)})}if(p)await p.context().close()}
fs.writeFileSync(__dirname+`/m${w}_${i}.json`,JSON.stringify(out));console.log(w,i,out.length);await br.close()})()
