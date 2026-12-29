import json,collections,re
from itog import nn
G=json.load(open('g.json')); rows=json.load(open('rows.json')); by=collections.defaultdict(list)
for r in rows: by[r[8]].append(r)
Z=json.load(open('zameny.json')); L=[]
L+=['# Прослушивание записей всех курсов (пункт 297), 28.12.2026','',
'8156 записей распознаны программой: сначала быстрой моделью (base.en), 1110 несовпадений - точной (small.en). После точной не сошлись 693, из них 43 - только другое написание (blond/blonde, 58/fifty-eight), ещё часть - слова, которые звучат одинаково (witch/which).',
'127 длинных записей (рассказы, песни, диалоги) сверены с ключами по расшифровке: ошибок в ключах нет; где ответ - картинка или точка на картинке, сверен только текст.',
'401 короткая живая запись без текста в базе сверена с ключами: на слух проверить `egg` (SM2 ю4 ДЗ 1 б3).','',
f'Замены подобраны для {len(Z)} слов и фраз наших курсов ({sum(len(z["mesta"]) for z in Z)} мест). Новую запись узнала точная модель; пометка «обе» - узнали обе. **В уроки не поставлено, ждём Анну (пункт 300).**','',
'Распознаватель строже уха: «слышится» - это версия программы, решает Анна.','',
'| № | слово | слышится сейчас | проверка новой | места |','|---|---|---|---|---|']
for z in Z:
    m=[]; [m.append(f"{a[0]} ю{a[1]} {a[2].replace('Homework','ДЗ')} б{a[4]}") for a in z['mesta'] if f"{a[0]} ю{a[1]} {a[2].replace('Homework','ДЗ')} б{a[4]}" not in m]
    sl=' / '.join(dict.fromkeys(s.strip(' .!?') for s in z['slyshno']))[:70]
    if re.search('bitch|fuck|porn',sl,re.I): sl='грубое слово'
    L.append(f"| {z['no']} | {z['text'][:70]} | {sl} | {'обе' if z.get('obe') else 'точная' if not z.get('uho') else 'на слух'}{', другой голос' if z['smena'] else ''} | {', '.join(m)} |".replace('\n',' '))
L+=['','## Замену подобрать не удалось','']
for e,s,v,m in json.load(open('net.json')): L.append(f'- `{e}` слышится «{s}»: {", ".join(m)}')
L+=['','## Чужие курсы - только сообщить их чатам','']
for c,t in (('reading-sm0','Reading 7-9'),('reading10','Reading Club 10+'),('holidays','Holidays')):
    L.append(f'### {t}\n')
    for k in('est','sint','smena','net','dlin','proch'):
        for f,x,_ in G[k]:
            for r in by[f]:
                if r[0]==c and k!='proch': L.append(f"- ю{r[1]} {r[2]} б{r[5]}: `{x['e'][:60]}` слышится «{x['small'].strip()[:60]}»")
    L.append('')
L=[l if not re.search('bitch|fuck',l,re.I) else re.sub('«.*?»','«грубое слово»',l) for l in L]
open('/home/user/classroom/docs/vychitka/zvuk_vse_kursy_20261228.md','w').write('\n'.join(dict.fromkeys(L)) if 0 else '\n'.join(L)+'\n'); print(len(L))
