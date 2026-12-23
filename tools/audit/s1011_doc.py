"""Word со всеми промптами: Spotlight 9 (остаток), 10, 11. python3 s1011_doc.py → docs/Промпты_Spotlight_9-10-11.docx, s1011_plan.json (для нарезки)."""
import json,re,io,contextlib
from docx import Document
from docx.shared import Pt,RGBColor,Cm
from docx.enum.text import WD_BREAK
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from s8_redo import HEAD,DR
src=open('s8_redo.py').read(); i=src.index("ppl='Для подростков"); ppl=src[i+5:src.index("')",i)]
u=json.load(open('s1011_units.json'))
FIX={'spotlight10g/commander.webp':'Командир пожарных в каске указывает рукой вперёд, трое пожарных слушают его у красной машины',
'spotlight10g/officer.webp':'Офицер полиции в парадной тёмно-синей форме без нашивок и фуражке отдаёт честь',
'spotlight10g/bodybuilding.webp':'Мускулистый мужчина в футболке и спортивных брюках поднимает тяжёлую штангу',
'spotlight10g/youth.webp':'Компания молодых людей в футболках и брюках весело смеётся и бежит по лугу в лучах закатного солнца',
'spotlight10g/soothing.webp':'Девушка в мягком халате отдыхает в кресле с чашкой травяного чая, рядом горят аромасвечи, глаза закрыты',
'spotlight11g/gasp_for_breath.webp':'Бегун в футболке после забега согнулся, упёрся руками в колени и жадно хватает ртом воздух',
'spotlight11g/leap_into_action.webp':'Спасатель в футболке и шортах мгновенно спрыгивает со своей вышки со спасательным кругом и бежит к воде',
'spotlight11g/candidate.webp':'Молодая женщина в деловом костюме с папкой сидит на собеседовании перед двумя сотрудниками, за дверью ждут другие кандидаты',
'spotlight9/escape.webp':'Попугай вылетел из открытой клетки и улетает в окно, хозяин тянет к нему руки',
'spotlight9g/shape.webp':'Руки гончара придают мягкой глине форму вазы на гончарном круге'}
OUT={'spotlight9/vacuum.webp','spotlight9/cheer.webp','spotlight10g/sunrise.webp','spotlight11g/sunrise.webp','spotlight10g/charger.webp','spotlight11g/charger.webp','spotlight10g/munch.webp','spotlight11g/munch.webp','spotlight10g/blizzard.webp','spotlight11g/blizzard.webp'}
print('готовые рисунки:',[(o['file'],o['term'],o['ids']) for o in u if o['file'] in OUT])
EXTRA=[('Spotlight 10','Module 1',[13202],'fall off','падать, сваливаться','Юноша в шлеме падает с велосипеда на мягкую траву, велосипед виден целиком'),
('Spotlight 10','Module 2',[13391],'splash out','выплёскивать, разбрасывать','Из переполненного ведра во все стороны выплёскивается вода, юноша споткнулся и несёт его'),
('Spotlight 10','Module 7',[14920],'direct','режиссировать','Женщина-режиссёр с рупором показывает двум актёрам, как играть сцену, рядом кинокамера'),
('Spotlight 10','Module 4',[14188],'shrink','сокращать','Большая стопка коробок превращается в маленькую стопку, между ними стрелка вниз'),
('Spotlight 10','Module 4',[14199,15285],'set up','создавать','Друзья открывают свою мастерскую по ремонту велосипедов: один перерезает ленточку, остальные радуются'),
('Spotlight 11','Module 8',[17506],'composition','композиция, расположение','Девушка расставляет вазу, яблоки и кувшин на столе для натюрморта, глядя на них через рамку из пальцев')]
u=[o for o in u if o['file'] not in OUT]+[{'file':'','ids':a[2],'g':a[0],'m':a[1],'term':a[3],'tr':a[4],'desc':a[5]} for a in EXTRA]
for o in u:
    d=FIX.get(o['file'],o['desc']).strip().rstrip('.')
    d=re.sub(r'[;,]?\s*(?:[^;,.]{0,60}\s)?целиком в кадре.*$','',d) if 'целиком в кадре' in d else re.sub(r',? все овцы в кадре','',d)
    d=d.replace('; весь человек в кадре','').replace(', без фона','').replace(' без фона','').replace('фото-силуэт','силуэт'); o['desc']=d.strip(' ;,')
    o['tr']=re.sub(r'^зд\.\s*','',o['tr'])
names={o['m'] for o in u}
def prompt(L):
    N=(len(L)+9)//10; o=[]; w=lambda r,b:'; '.join(f"{b+i}. «{x[0]}» ({x[1]}) — {x[2]}" for i,x in enumerate(r))
    for k in range(0,len(L),10):
        s=L[k:k+10]; h=(len(s)+1)//2; g='сетка 5×2, 10 картинок' if len(s)==10 else f'сетка: ряд 1 — {h}, ряд 2 — {len(s)-h}, всего {len(s)}'
        o.append(f"ЛИСТ {k//10+1} ({g}).\nРяд 1, слева направо: {w(s[:h],k+1)}."+(f"\nРяд 2, слева направо: {w(s[h:],k+h+1)}." if s[h:] else ''))
    ln='лист' if N%10==1 and N!=11 else 'листа' if N%10 in(2,3,4) and N not in(12,13,14) else 'листов'
    m=f'Если не можешь сделать все листы сразу — разбей сам на блоки и делай лист за листом, пока не дойдёшь до ЛИСТА {N}. Не пропускай листы и не повторяй уже сделанные.\nЕсли можешь — отдай всё одним ZIP-архивом, файлы назови номером листа: list_01.png, list_02.png и так далее.\n'
    return HEAD.format(w='нужен' if ln=='лист' else 'нужны',n=f'{N} {ln}',more=m,style=DR+'\nЛЮДИ: если это не крупное лицо или руки — рисуй в полный рост, с ногами и обувью.',ppl=ppl)+'\n'+'\n\n'.join(o),N
B=[]
md=open('../../docs/Spotlight9_переделки_Б.md').read()
redo=[('cheer','ободрять, веселить','Трое друзей в футболках и брюках с жёлтыми помпонами подбадривают уставшую бегунью в футболке с рукавами и длинных спортивных брюках',[17259]),
('doubt','сомневаться','Юноша скрестил руки и недоверчиво приподнял бровь, друг рядом разводит руками, показывая размер рыбы, в облачке над другом огромная рыба',[11343]),
('sight','зрение, видимость','Большой глаз, от него лучи к целому зелёному дереву с кроной и стволом, внизу очки',[11457]),
('orchestra','оркестр','Дирижёр с палочкой со спины, перед ним скрипачка в чёрном платье с длинными рукавами, виолончелист, трубач и барабанщик',[11620]),
('peep','подглядывать','Мальчик с широко открытыми любопытными глазами заглядывает одним глазом в узкую щёлку приоткрытой двери',[11160]),
('get off the phone','прекратить разговаривать по телефону','Папа строго показывает рукой, что пора заканчивать, дочь сидит в кресле и кладёт телефон на маленький столик; кресло и столик видны целиком, с ножками',[11068]),
('have a point','говорить по сути','Девушка в кроссовках стоит и уверенно объясняет, над ней горит лампочка, двое друзей рядом согласно кивают',[11070]),
('official function','официальный приём','Двое мужчин в костюмах и две женщины в длинных платьях с длинными рукавами беседуют под большой люстрой, официант несёт поднос с закусками',[11223]),
('big deal','важно, важное событие','Юноша поднимает над головой большой золотой кубок, рядом двое друзей аплодируют, летит конфетти, у всех видны ноги и обувь',[11738])]
B.append(('9-Б','Spotlight 9 · Переделки (Modules 2–4)',[(a,b,c) for a,b,c,_ in redo],[x[3] for x in redo]))
from s9m5678_draw import P as P9
for m in (5,6,7,8): B.append((f'9-{m}',f'Spotlight 9 · Module {m}',[(a[1],a[2],a[3]) for a in P9[m]],[[int(x) for x in a[0].split(',')] for a in P9[m]]))
for g in('Spotlight 10','Spotlight 11'):
    for m in range(1,9):
        L=[o for o in u if o['g']==g and o['m']==f'Module {m}']; n=(len(L)+9)//10
        cut=[L] if n<=11 else [L[:((n+1)//2)*10],L[((n+1)//2)*10:]]
        for j,c in enumerate(cut): B.append((f"{g[-2:]}-{m}"+('АБ'[j] if len(cut)>1 else ''),f'{g} · Module {m}'+(f' · часть {j+1}' if len(cut)>1 else ''),[(o['term'],o['tr'],o['desc']) for o in c],[o['ids'] for o in c]))
MIS=[([13090],'lecture','читать нотацию, поучать','Отец с поднятым пальцем долго поучает сына-подростка, тот стоит и закатывает глаза'),
([12974],'check out','осматривать','Девушка с любопытством осматривает витрины нового магазина с одеждой, заглядывая внутрь'),
([14006],'crash','рушиться, падать','Высокая башня из деревянных кубиков с грохотом рушится, кубики летят во все стороны'),
([14624],'overweight','полный, о человеке','Полный добродушный мужчина в рубашке и брюках стоит рядом с напольными весами без цифр'),
([14808],'toast','говорить тост','Мужчина за праздничным столом стоит, поднял стакан с апельсиновым соком и произносит тост, гости подняли свои стаканы с соком'),
([15320],'light','свет','Яркая лампа с абажуром освещает тёмный уголок комнаты, от неё расходятся тёплые лучи света'),
([12951,15385],'dream','мечтать, мечта','Девушка не спит, сидит на подоконнике и мечтательно смотрит вдаль, в облачке над ней она стоит на сцене с гитарой'),
([13601],'paint','краска','Открытая банка синей краски без надписей, на крышке лежит малярная кисть, краска стекает по краю'),
([13505],'present','дарить','Юноша протягивает подруге подарок с бантом, она радостно берёт его'),
([14758],'report','доклад','Ученица стоит у доски перед классом и делает доклад, показывая на рисунок вулкана'),
([16262],'torch','факел','Горящий факел: деревянная ручка, наверху яркое пламя'),
([16605],'spot','место','Карта парка без надписей, на одном месте у озера стоит красная булавка, рядом юноша показывает на неё пальцем'),
([16826],'pattern','образец, шаблон','Бумажная выкройка-шаблон рубашки лежит на ткани, рядом ножницы и сшитая по ней рубашка'),
([17075],'breed','размножать, разводить','Фермер у загона с двумя взрослыми кроликами и множеством маленьких крольчат'),
([17098],'defeat','побеждать','Шахматистка ставит мат: король соперника упал на доску, она радуется, соперник огорчён'),
([17167],'cheat','списывать','Ученик на контрольной украдкой заглядывает в тетрадь соседки по парте и списывает'),
([16601],'oven','печь, духовка','Кухонная плита с духовкой, дверца открыта, внутри светится огонёк и стоит пирог'),
([16068],'nasty','ненастный, противный','Ненастная погода: ливень и ветер, прохожий с вывернутым зонтом бредёт по лужам')]
B.append(('10-Д','Spotlight 10 и 11 · Не то значение',[a[1:] for a in MIS],[a[0] for a in MIS]))
D=Document(); st=D.styles['Normal']; st.font.name='Calibri'; st.font.size=Pt(10.5); st.element.rPr.rFonts.set(qn('w:eastAsia'),'Calibri'); st.paragraph_format.space_after=Pt(4)
for s in D.sections: s.left_margin=s.right_margin=Cm(2); s.top_margin=s.bottom_margin=Cm(1.8); s.page_width=Cm(21); s.page_height=Cm(29.7)
for k,z in(('Title',24),('Heading 1',17),('Heading 2',14)):
    D.styles[k].font.name='Calibri'; D.styles[k].font.size=Pt(z); D.styles[k].font.color.rgb=RGBColor(0x1F,0x3A,0x5F)
def shade(p,c):
    e=OxmlElement('w:shd'); e.set(qn('w:val'),'clear'); e.set(qn('w:color'),'auto'); e.set(qn('w:fill'),c); p._p.get_or_add_pPr().append(e)
def mark(p,name,n):
    a=OxmlElement('w:bookmarkStart'); a.set(qn('w:id'),str(n)); a.set(qn('w:name'),name); b=OxmlElement('w:bookmarkEnd'); b.set(qn('w:id'),str(n)); p._p.insert(1 if p._p.pPr is not None else 0,a); p._p.append(b)
def link(p,text,name):
    h=OxmlElement('w:hyperlink'); h.set(qn('w:anchor'),name); r=p.add_run(text); r.font.color.rgb=RGBColor(0x1F,0x5F,0xBF); r.font.underline=True; h.append(r._r); p._p.append(h)
tot=sum(len(b[2]) for b in B); shp=sum((len(b[2])+9)//10 for b in B)
D.add_paragraph('Промпты для картинок тренажёра',style='Title')
D.add_paragraph(f'Spotlight 9 (остаток), Spotlight 10 и Spotlight 11. Всего {len(B)} промптов, {shp} листов, {tot} картинок.')
D.add_heading('Как работать',2)
for t in ('Один промпт — одно сообщение в новом чате ChatGPT. Можно запускать несколько чатов сразу.','Копируйте всё от строки «▼ КОПИРОВАТЬ ОТСЮДА» до строки «▲ ДО СЮДА», сами эти строки не нужны.','Листы присылайте с кодом промпта из таблицы, например «10-1А». Порядок любой.','Если ChatGPT отказался рисовать лист, пришлите код и номер листа: описание перепишем.','Готовое отмечайте в последнем столбце.'): D.add_paragraph(t,style='List Number')
D.add_heading('Список промптов',2)
t=D.add_table(rows=1,cols=5); t.style='Light Grid Accent 1'
for c,x in zip(t.rows[0].cells,('Код','Что','Листов','Картинок','Готово')): c.text=x
rp=OxmlElement('w:tblHeader'); rp.set(qn('w:val'),'true'); t.rows[0]._tr.get_or_add_trPr().append(rp)
plan=[]
for n,(code,name,L,I) in enumerate(B,1):
    r=t.add_row().cells; r[0].text=code; r[1].text=''; link(r[1].paragraphs[0],name,f'p{n}'); r[2].text=str((len(L)+9)//10); r[3].text=str(len(L)); r[4].text='☐'
t.autofit=False
for c,w in zip(t.columns,(2,8.5,2,2.4,2)): c.width=Cm(w)
for row in t.rows:
    for c,w in zip(row.cells,(2,8.5,2,2.4,2)): c.width=Cm(w)
cur=''
for n,(code,name,L,I) in enumerate(B,1):
    g=name.split(' · ')[0]; p=D.add_paragraph(style='Heading 1'); p.paragraph_format.page_break_before=True; p.add_run(f'{code}.  {name}'); mark(p,f'p{n}',n)
    tx,N=prompt(L); D.add_paragraph(f'Листов: {N}, картинок: {len(L)}').runs[0].italic=True
    a=D.add_paragraph('▼ КОПИРОВАТЬ ОТСЮДА'); a.runs[0].bold=True; shade(a,'D9EAD3')
    for line in tx.split('\n'):
        if not line.strip(): continue
        q=D.add_paragraph(line)
        if line.startswith('ЛИСТ '): q.runs[0].bold=True; q.paragraph_format.space_before=Pt(8); q.paragraph_format.keep_with_next=True
    a=D.add_paragraph('▲ ДО СЮДА'); a.runs[0].bold=True; shade(a,'F4CCCC')
    plan.append({'code':code,'name':name,'terms':[[x[0],x[1]] for x in L],'ids':I})
D.core_properties.title='Промпты для картинок тренажёра'; D.core_properties.author=''
f='../../docs/Промпты_Spotlight_9-10-11.docx'; D.save(f); json.dump(plan,open('s1011_plan.json','w'),ensure_ascii=False)
print(len(B),shp,tot); print([(b[0],len(b[2])) for b in B])
allu=[x for b in B for x in b[2]]; print('пустые',[x for x in allu if not all(x)],'остатки',[x for x in allu if re.search('в кадре|фотореал',x[2])])
ids=[i for b in B for q in b[3] for i in q]; print('id',len(ids),len(set(ids)))
