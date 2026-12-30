# -*- coding: utf-8 -*-
"""Страница для чтения до заливки: все задания с ключами. python3 builds/gg4/wb/prevyu.py 2 <выход.html>"""
import json, sys, re, os, html
_n=sys.argv[1]; _j=json.load(open(f'builds/gg4/wb/u{_n}/u{_n}.json')); U=_j['uroki']+([['Тест',_j['test']]] if _j.get('test') else []); ZAG='Go Getter 4, итоговый тест' if _n=='9' else f'Go Getter 4, юнит {_n}'; e=html.escape
OK='<b class="ok">{}</b>'
def img(u,w=120):
    f=u.split('classroom-media/site/')[-1]
    if not os.path.exists(f): return f'<span class="net" style="width:{w}px;height:{w*3//4}px">картинка:<br>{e(os.path.basename(f)[:-5].replace("_"," "))}</span>'
    import base64,io; from PIL import Image
    a=Image.open(f).convert('RGBA'); a.thumbnail((w*2,w*2)); b=Image.new('RGB',a.size,'white'); b.paste(a,(0,0),a); o=io.BytesIO(); b.save(o,'WEBP',quality=80)
    return f'<img style="width:{w}px" src="data:image/webp;base64,{base64.b64encode(o.getvalue()).decode()}">'
def zam(h): return re.sub(r'<img src="([^"]+)"[^>]*>',lambda m:img(m[1],300 if 'komiks' in m[1] else 130),h)
def bl(t,p):
    o=[]
    if p.get('skill') and n=='Тест': o.append(f'<p class="z">раздел: {p["skill"]}</p>')
    if p.get('audio')=='': o.append('<details open><summary>🎧 Текст на запись (ученик его не видит)</summary><p>'+e(_j['listening']).replace('\n','<br>')+'</p></details>')
    if p.get('audio'): o.append('<p class="z">🎧 запись из тетради: '+e(p['audio'].split('%20')[-1])+'</p>')
    if p.get('image'): o.append('<p>'+img(p['image'],260)+'</p>')
    if t=='text': o.append(zam(p['html']))
    if t=='flashcards': o.append('<div class="k">'+''.join(f'<span>{img(c["image"],96)}<br><b>{e(c["text"])}</b><br><i>{e(c["translation"])}</i></span>' for c in p['cards'])+'</div>')
    if t=='quiz':
        o.append('<ol>'+''.join('<li>'+('🔊 ' if 'audio_tts' in q else '')+e(q['q'])+'<br>'+' &nbsp;·&nbsp; '.join((OK if k in q['correct'] else '{}').format(img(x['image'],90)+(' ✓' if k in q['correct'] else '') if 'image' in x else e(x['text'])) for k,x in enumerate(q['options']))+'</li>' for q in p['questions'])+'</ol>')
    if t=='truefalse': o.append('<ol>'+''.join(f'<li>{e(s["text"])} {OK.format("True" if s["correct"] else "False")}</li>' for s in p['statements'])+'</ol>')
    if t=='match': o.append('<table>'+''.join('<tr><td>'+(img(x['left_image'],80) if 'left_image' in x else e(x['left']))+'</td><td>→</td><td>'+(img(x['right_image'],80)+' ' if 'right_image' in x else '')+OK.format(e(x['right']))+'</td></tr>' for x in p['pairs'])+'</table>')
    if t=='gaps':
        L=p.get('line_image') or []; ch=iter(p.get('choices') or [])
        def g(m): return OK.format('['+e(m[1].replace('|',' / '))+(' · неверно: '+e(', '.join(next(ch))) if p.get('choices') else '')+']')
        for i,l in enumerate(p['text'].split('\n')): o.append('<p>'+(img(L[i],70)+' ' if L else '')+re.sub(r'__([^_]+)__',g,l)+'</p>')
        if p['mode']=='drag': o.append('<p class="z">слова перетаскиваем</p>')
    if t=='sort': o.append('<table>'+''.join(f'<tr><td><b>{e(g["name"])}</b></td><td>{e(", ".join(x["text"] for x in g["items"]))}</td></tr>' for g in p['groups'])+'</table>')
    if t=='order': o.append('<ol>'+''.join('<li>'+(img(i['image'],70)+' ' if 'image' in i else '')+(e(i['prompt'])+' → ' if i.get('prompt') else '')+OK.format(e(' | '.join(i['words'])))+'</li>' for i in p['items'])+'</ol>')
    if t=='sequence': o.append('<ol>'+''.join(f'<li>{e(i["text"])}</li>' for i in p['items'])+'</ol>')
    if t=='exact_input': o.append('<ol>'+''.join('<li>'+(img(i['image'],80)+' ' if 'image' in i else '🔊 ')+e(i['prompt'])+' '+OK.format(e(' / '.join(i['accept'])))+'</li>' for i in p['items'])+'</ol>')
    if t in('speaking','task'): o.append(p['html'])
    if p.get('sample_tts'): o.append('<p class="z">Образец, который услышит ребёнок: <b>'+e(p['sample_tts']['text'])+'</b></p>')
    if p.get('material'): o.append('<details><summary>📖 Материал задания</summary>'+zam(p['material'])+'</details>')
    return ''.join(o)
H=['<!DOCTYPE html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+ZAG+'</title><style>body{font:16px/1.5 system-ui,sans-serif;max-width:860px;margin:0 auto;padding:16px;color:#222;background:#fff}h1{font-size:24px}h2.u{margin:36px 0 8px;padding:10px 14px;background:#2F6FB8;color:#fff;border-radius:10px;font-size:20px}section{border:1px solid #e3e3e3;border-radius:12px;padding:12px 16px;margin:10px 0}.t{font-weight:700;margin:0 0 8px}.ok{color:#1b7a43}.z{color:#777;font-size:14px}.k{display:flex;flex-wrap:wrap;gap:12px}.k span{text-align:center;font-size:14px}.net{display:inline-flex!important;align-items:center;justify-content:center;background:#eee;color:#777;border-radius:8px;font-size:12px!important;text-align:center;vertical-align:middle}img{vertical-align:middle;max-width:100%}td{padding:4px 8px;vertical-align:middle}nav a{margin-right:12px}</style><h1>'+ZAG+'</h1><p>Верные ответы — зелёным. Серые прямоугольники — картинки, которых пока нет.</p><nav>'+''.join(f'<a href="#d{i}">{x[0].replace("Homework","ДЗ")}</a>' for i,x in enumerate(U,1))+'</nav>']
for i,(n,bs) in enumerate(U,1):
    H.append(f'<h2 class="u" id="d{i}">{n.replace("Homework","ДЗ")}</h2>')
    for k,(t,p) in enumerate(bs,1): H.append(f'<section><p class="t">{k}. {e(p.get("title",""))}</p>{bl(t,p)}</section>')
open(sys.argv[2],'w').write('\n'.join(H)); print(os.path.getsize(sys.argv[2])//1024,'КБ')
