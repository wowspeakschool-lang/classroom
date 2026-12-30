# Проверка до заливки: ключи, фишки, буквы по урокам, повторы
import re,os,json; from dz import *
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../../..')+'/media/'; E=[]
NEW={1:'satpi',2:'nmdog',3:'ckeur',4:'hbflj',5:'vwxyzq'}; TR='i the a said are you is he she to was my go no do some come have one your who dan sam pat'.split()
T=set()
for k,bl in H.items():
    lv=99 if k=='T' else k; al=set(''.join(v for n,v in NEW.items() if n<=lv)); ty=[b[0]+':'+b[1].get('title','')[:28] for b in bl if b[0] not in('keep','names')]
    if len(ty)!=len(set(ty)): E.append((k,'повтор',ty))
    def ok(x):
        for y in re.findall(r"[a-z]+",re.sub(r'__','',x.lower().replace('agent x',''))):
            if y in TR or len(y)==1: continue
            if set(y)-al: E.append((k,'буквы не пройдены',y))
            if lv<7 and re.fullmatch(r'[a-z]*[aiou][a-z]e',y): E.append((k,'волшебная e',y))
            if lv<8 and re.search('sh|ch|th',y): E.append((k,'двойной код',y))
            if lv<9 and re.search('ee|oo|ar',y): E.append((k,'двойной код',y))
    for b in bl:
        if b[0] in('keep','names'): continue
        p=b[1]; s=json.dumps(p,ensure_ascii=False)
        for m in re.findall(r'site/media/([^"\\]+)',s):
            if not os.path.exists(R+m): E.append((k,'нет файла',m))
        if b[0]=='quiz':
            for q in p['questions']:
                o=[x['text'] for x in q['options']]; [ok(x) for x in o]
                if len(set(o))!=len(o) or not(q['correct'][0]<len(o)): E.append((k,'варианты',o))
                a=q['audio_tts']['text'].strip('.').lower(); c=o[q['correct'][0]].strip('.').lower()
                if a!=c and 'двойной' not in p['title'] and 'диктуют' not in p['title']: E.append((k,'ключ не то, что звучит',a,c))
        if b[0]=='gaps':
            g=re.findall('__([^_]+)__',p['text']); [ok(x) for x in p['text'].split('\n') if 'Какие буквы' not in p['title']]
            if p['mode']=='choice' and (len(p['choices'])!=len(g) or any(x in c for x,c in zip(g,p['choices']))): E.append((k,'choices',g,p['choices']))
            if p['mode']=='drag' and set(g)-set(p['bank']): E.append((k,'bank',g))
        if b[0]=='order':
            for i in p['items']:
                [ok(i['sentence'])]
                if i['sentence'] not in(' '.join(i['words']),''.join(i['words'])) or len(i['words'])<2: E.append((k,'order',i))
        if b[0]=='match' and len({x['right'] for x in p['pairs']})<len(p['pairs']): E.append((k,'match'))
        if b[0]=='sort': 
            it=[x.get('audio') or x['text'] for g in p['groups'] for x in g['items']]; im=[x.get('image') for g in p['groups'] for x in g['items'] if x.get('image')]
            if len(set(it))<len(it) or len(set(im))<len(im): E.append((k,'sort повтор'))
            [ok(x['text']) for g in p['groups'] for x in g['items']]
        if b[0]=='speaking': ok(re.sub('<[^>]+>|&[a-z]+;',' ',p['html']))
print(*E,sep='\n'); print('замечаний',len(E))
