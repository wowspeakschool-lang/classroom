import sys; sys.path.insert(0,'/home/user/classroom/builds/tablichki')
from stil2 import *
B,Z,R='#1D5FBF','#1B7A5A','#B8336A'
def setka(par,cols,cvet,fon):
    td=lambda n,w:f'<td style="padding:7px 4px;border:1px solid {LINIYA};text-align:center;vertical-align:top;background:{fon(n)}"><b style="font-size:16px;color:{cvet(n)}">{n}</b><br>{w}</td>'
    o='<table style="width:100%;border-collapse:collapse;table-layout:fixed">'
    for i in range(0,len(par),cols): o+='<tr>'+''.join(td(*p) for p in par[i:i+cols])+'</tr>'
    return o+'</table>'
pol=lambda c,t,m='14px 0 8px':f'<div style="background:{c};color:#fff;padding:5px 10px;border-radius:8px;font-weight:700;margin:{m};font-size:14px">{t}</div>'
n20=list(zip(range(1,21),'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()))
teen=lambda n:13<=n<=19
bo=lambda s,e:f'{s}<b style="color:{R}">{e}</b>'
n20=[(n,bo(w[:-4],'teen') if teen(n) else w) for n,w in n20]
d=[(n,bo(w[:-2],'ty')) for n,w in zip(range(20,100,10),'twenty thirty forty fifty sixty seventy eighty ninety'.split())]; d=d+[(100,'a hundred')]
t=kartochka(B,'Числа 1-100',pol(B,'От 1 до 20','0 0 8px')+setka(n20,4,lambda n:R if teen(n) else B,lambda n:'#FDF0F4' if teen(n) else '#F2F7FE')
 +pol(Z,'Десятки')+setka(d,3,lambda n:Z,lambda n:'#F1FAF5')
 +pol('#4B5563','Как сложить число')+'<p style="margin:0">Десяток + единица, между ними дефис: <b>twenty-one</b> (21), <b>forty-five</b> (45), <b>ninety-nine</b> (99).</p>'
 +f'<div style="margin:12px 0 0;padding:9px 11px;background:#FDF0F4;border-left:4px solid {R};border-radius:8px"><b style="color:{R}">⚠️ Не перепутай</b><br><b>thirteen</b> (13), <b>thirty</b> (30)<br><b>fifteen</b> (15), <b>fifty</b> (50)<br><b>forty</b> (40) пишем без u, а <b>fourteen</b> (14) - с u.</div>')
open('/tmp/claude-0/s/329328240487/scratchpad/g3/chisla.html','w').write(t)
open('/tmp/claude-0/s/329328240487/scratchpad/g3/p.html','w').write('<body style="margin:20px;font-family:Arial;width:700px">'+t)
