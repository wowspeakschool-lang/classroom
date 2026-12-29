import json,glob,base64
B=json.load(open('B.json')); N=[json.loads(l) for k in sorted(glob.glob('n?.out')) for l in open(k)]; b=lambda f:base64.b64encode(open(f,'rb').read()).decode(); T='';i=0
nz={'wow-dragon-1':'Wow Dragon 1','wow-dragon-2':'Wow Dragon 2','gg1':'Go Getter 1','gg2':'Go Getter 2','sm1':'Super Minds 1','sm2':'Super Minds 2','reading-sm0':'Reading 7–9','reading10':'Reading Club 10+'}
for w,v,f,vv in N:
    if not f: continue
    rs=[r for r in B if r['t']==w and r['v']==v]; i+=1; g='; '.join(dict.fromkeys(nz[r['g'].split()[0]] for r in rs))
    T+=f"<tr><td><b>{i}. {w.rstrip('.')}</b><br><small>{g}</small></td>"+''.join(f"<td><button onclick=\"p('{i}{k}')\">▶ {n}</button><audio id='{i}{k}' src='data:audio/mpeg;base64,{b(x)}'></audio></td>" for k,n,x in(('a','Сейчас','f/'+rs[0]['u'].replace('/','_')),('b','Новая',f)))+'</tr>'
h=open('Озвучка - начало и конец слова.html').read(); css=h[h.index('<style>'):h.index('</style>')+8]; js=h[h.index('<script>'):h.index('</html>')]
open('Озвучка - новые записи.html','w').write(f"<!DOCTYPE html><html lang=ru><meta charset=utf-8><meta name=viewport content='width=device-width'><title>Озвучка: новые записи</title>{css}<h2>Озвучка: новые записи</h2><p>Эти слова чистка портила, поэтому записала их программа заново.</p><table>{T}</table>{js}</html>".replace('поэтому записала их программа заново','поэтому они записаны заново')); print(i)
