# краткий показ блока без адресов: python3 kratko.py wd1 3.56.6 …
import sys,re; from pravki import *
k=Kurs(sys.argv[1])
def im(o,key='image'): return ' ▣'+o[key].split('/')[-1] if o.get(key) else ''
def au(o,key='audio'):
    t=o.get(key+'_tts'); v=''
    if isinstance(t,dict): v=t.get('voice','')[3:]; t=t.get('text')
    return f' 🔊{t}({v})'+('' if o.get(key) else '!нет') if t else (' 🔊['+o[key].split('/')[-1]+']' if o.get(key) else '')
def pr(p,t):
    s=(p.get('title') or '')+im(p)+au(p)
    for key in('html','material','speak'):
        if p.get(key): s+=f'\n   {key}: '+(p[key] if isinstance(p[key],str) else json.dumps(p[key],ensure_ascii=False))[:700]
    for q in p.get('questions') or []:
        c=q['correct'] if isinstance(q['correct'],list) else [q['correct']]
        s+=f"\n   ? {q.get('q')}{im(q)}{au(q)}: "+' / '.join(('*' if i in c else '')+(o.get('text') or '')+im(o)+au(o) for i,o in enumerate(q['options']))
    for x in p.get('pairs') or []: s+=f"\n   {x.get('left')}{im(x,'left_image')}{au(x,'left_audio')} = {x.get('right')}{im(x,'right_image')}{au(x,'right_audio')}"
    for g in p.get('groups') or []: s+=f"\n   [{g.get('name')}{au(g)}{im(g)}] "+', '.join((i.get('text') or '')+im(i)+au(i) for i in g.get('items') or [])
    for key in('cards','items','statements','points','extras'):
        for x in p.get(key) or []:
            s+=f"\n   {key}: "+(x if isinstance(x,str) else ' '.join([str(x.get(a)) for a in('text','translation','prompt','sentence','words','accept','correct','x','y') if x.get(a) is not None])+im(x)+au(x))
    if p.get('text') and t=='gaps': s+='\n   '+p.get('mode','')+': '+p['text'].replace('\n','\n     ')+'\n   choices/bank: '+str(p.get('choices') or p.get('bank'))+str([ (i or '').split('/')[-1] for i in p.get('line_image') or []])
    if t=='order' and not p.get('items'): s+=f"\n   {p.get('words')} → {p.get('sentence')}"
    if p.get('sample') or p.get('sample_tts'): s+='\n   ОБР'+au(p,'sample')
    return s
if __name__=='__main__':
    for a in sys.argv[2:]:
        u,dz,no=a.split('.')
        try:
            p=k.b(int(u),dz,int(no)); t=[b for b in k.d if b['id'] in k.new and k.new[b['id']][1] is p][0]['type']
            print(f'## {a} {t} ·',pr(p,t))
        except AssertionError as e: print('!!',a,e)
