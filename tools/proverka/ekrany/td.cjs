const {chromium}=require('playwright');const S=require('./shot.cjs');const T=require('./tip.json');const [w,i,n]=process.argv.slice(2).map(Number);
(async()=>{const br=await chromium.launch();const N=[...T.tabl];const by={};Object.entries(S.L).forEach(([id,x])=>by[x.u+'_'+x.l]=id);
for(const nm of N.filter((_,k)=>k%n===i)){const [u,l,b]=nm.split('_');const p=await S.open(br,by[u+'_'+l],w,844);await p.waitForSelector('.kst');await p.locator('.kst').nth(+b-1).click();await p.waitForTimeout(400);
const r=await p.evaluate(()=>[...document.querySelectorAll('td,th')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.innerText.replace(/\s+/g,' ').slice(0,40)+' +'+(e.scrollWidth-e.clientWidth)));if(r.length)console.log(nm,r.join(' | '));await p.context().close()}await br.close()})()
