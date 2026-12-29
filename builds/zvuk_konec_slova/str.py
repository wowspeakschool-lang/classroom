import json,base64,re
O=[o for o in json.load(open('out2.json')) if o['w']!='yoghurt']
b=lambda f: base64.b64encode(open(f,'rb').read()).decode()
nz={'wow-dragon-1':'Wow Dragon 1','wow-dragon-2':'Wow Dragon 2','gg1':'Go Getter 1','gg2':'Go Getter 2','sm1':'Super Minds 1','sm2':'Super Minds 2','reading-sm0':'Reading 7–9'}
T=''
for i,r in enumerate(O,1):
    s,u,h,bn=re.match(r'(\S+) ю(\d+) Homework (\d+) б(\d+)',r['g']).groups()
    g=nz[s]+('' if s.startswith('wow') else f', Unit {u}')+f', ДЗ {h}, задание {bn}'
    T+=f"<tr><td><b>{i}. {r['w']}</b><br><small>{g}</small></td>"+''.join(f"<td><button onclick=\"p('{r['w']}{k}')\">▶ {n}</button><audio id='{r['w']}{k}' src='data:audio/mpeg;base64,{b('v2/'+r['w']+f'_{k}.mp3')}'></audio></td>" for k,n in enumerate(['Сейчас','А','Б']))+'</tr>'
open('Озвучка - начало и конец слова.html','w').write(f"""<!DOCTYPE html><html lang=ru><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Озвучка: начало и конец слова</title>
<style>body{{font:16px system-ui,sans-serif;max-width:720px;margin:24px auto;padding:0 12px;color:#222;background:#fff}}td{{padding:10px 8px;border-bottom:1px solid #ddd}}table{{width:100%;border-collapse:collapse}}button{{font:inherit;padding:10px 12px;border:1px solid #888;border-radius:8px;background:#f3f6fb;color:#222;cursor:pointer;white-space:nowrap}}small{{color:#666}}</style>
<h2>Озвучка: начало и конец слова</h2><p><b>Сейчас</b> - как звучит в уроке. <b>А</b> - убран «вдох» перед словом и смягчён призвук в конце. <b>Б</b> - то же и слово чуть короче.</p><table>{T}</table>
<script>function p(i){{document.querySelectorAll('audio').forEach(a=>{{a.pause();a.currentTime=0}});document.getElementById(i).play()}}</script></html>""")
