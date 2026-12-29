# -*- coding: utf-8 -*-
"""Карточки новых слов GG3 и комиксы к разговорам: SQL заливки (311 «ок», 29.12.2026). python3 zalit.py <папка чистого звука>"""
import json,os,re,sys
from slova import S
A='https://api.wowteach.ru/storage/v1/object/public/classroom-media/'; IM=A+'site/media/gg3/'
CH={f[:-7] for f in os.listdir(sys.argv[1])}
G={}
for l in open('proverka_zvuka.txt'):
    m=re.match(r"(.+?) \(\d, '(\w+)'",l); G[m[1]]={'alba':'en_GB-alba','amy':'en_US-amy'}[m[2]]
OSOB={'mirror':'mirror','tap':'tap_strelka','drawer':'drawer_strelka'}
slug=lambda w:re.sub('[^a-z]+','_',w.lower())
def karta(w,t,u):
    f=OSOB.get(w,slug(w)+'_wb'); assert os.path.exists(f'/home/user/classroom/media/gg3/u{u}/{f}.webp'),(w,f)
    s=slug(w); return {'text':w,'translation':t,'image':f'{IM}u{u}/{f}.webp','audio':f'{A}gg3/slova/{s}{"_ch" if s in CH else ""}.mp3','audio_tts':{'text':w+'.','voice':G[w]}}
T='Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод'
LID={'1.5':'dc683aef-35a8-435f-8410-0b2d3edf6fef','2.1':'afc7b8bb-18a8-440f-9533-301d3b4c5bed','3.5':'19e53a1d-64ae-4c86-8710-6ac42133b6d1','4.1':'d6e26328-0234-4f38-be05-cc72e7731830','5.3':'7de62d09-e2ab-4052-9bba-bead189288ed','5.5':'cc185db4-4148-4da5-bdc0-b1f8c8c15c37','6.2':'0ec42261-5b31-428a-9933-84ac303a3a1c','6.5':'8ec6650d-f148-4e2f-834a-9502361ce4c4','7.3':'0f11e14a-905c-4b81-9ff6-6657728107ee','7.5':'cebd8f9a-4c30-4654-b857-f9de1e039bda','8.3':'6eaee98b-a4b1-4ebe-8776-f045f4ef53ea','8.5':'343824c1-7260-436a-acdf-bc400f659184'}
ZAG={'2.1':'А теперь — что мы делаем в магазине. Нажми на карточку — услышишь фразу и увидишь перевод','4.1':'А теперь — что мы делаем с техникой. Нажми на карточку — услышишь слово и увидишь перевод'}
B2={'2.1':'e9b11a9f-007f-4b43-9910-2904753f6375','8.1':'2f8ae7a1-3adf-426e-b168-43935c617922','1.1':'e0b24211-68db-44c0-9bfb-e7a9653da3fd'}
KOM={'c3368546-9f55-4df7-8999-0760fdefbf00':'u1/komiks_mama','12835d08-6b0b-4c19-8313-bf36d071884e':'u2/komiks_magazin','0210f387-4bc4-434a-bbba-c95cc6781f07':'u3/komiks_papa','1d6185db-052f-49d9-a381-a687c38bf1c7':'u4/komiks_telefon','3bb23588-15b6-4ce7-8fb4-2067e0dac3dc':'u7/komiks_myach'}
j=lambda o:'$j$'+json.dumps(o,ensure_ascii=False)+'$j$::jsonb'
q=["-- Go Getter 3: карточки новых слов в 13 домашках, картинки special offer / price / ambition, 5 комиксов (29.12.2026)"]
les="','".join(LID.values()); bl="','".join(list(B2.values())+list(KOM))
q.append(f"create table if not exists classroom_backup_gg3_kartochki2_20261229 as select * from classroom_blocks where lesson_id in ('{les}') or id in ('{bl}') or payload::text ~ 'gg3/slova/(wi_fi|ground_floor|first_floor|top_floor)\\.mp3';\nalter table classroom_backup_gg3_kartochki2_20261229 enable row level security;")
q.append(f"do $p$ begin if exists (select 1 from classroom_blocks where lesson_id in ('{les}') and payload::text like '%gg3/slova/%') then raise exception 'уже залито'; end if; end $p$;")
for k,lid in LID.items():
    c=[karta(w,t,k[0]) for w,t in S[k]]
    q.append(f"update classroom_blocks set sort_order=sort_order+1000 where lesson_id='{lid}' and sort_order>=2;\ninsert into classroom_blocks(lesson_id,type,payload,sort_order) values ('{lid}','flashcards',{j({'title':ZAG.get(k,T),'cards':c})},2);\nupdate classroom_blocks set sort_order=sort_order-999 where lesson_id='{lid}' and sort_order>=1000;")
w,t=S['1.1'][0]
q.append(f"update classroom_blocks set payload=jsonb_set(payload,'{{cards}}',(payload->'cards')||{j([karta(w,t,1)])}) where id='{B2['1.1']}';")
for k,ws in (('2.1',('special offer','price')),('8.1',('ambition',))):
    for w in ws: q.append(f"update classroom_blocks set payload=jsonb_set(payload,'{{cards}}',(select jsonb_agg(case when x->>'text'='{w}' then x||jsonb_build_object('image','{IM}u{k[0]}/{slug(w)}_wb.webp') else x end order by i) from jsonb_array_elements(payload->'cards') with ordinality z(x,i))) where id='{B2[k]}';")
for i,f in KOM.items(): q.append(f"update classroom_blocks set payload=payload||jsonb_build_object('image','{IM}{f}.webp') where id='{i}';")
q.append("update classroom_blocks set payload=regexp_replace(payload::text,'gg3/slova/(wi_fi|ground_floor|first_floor|top_floor)\\.mp3','gg3/slova/\\1_ch.mp3','g')::jsonb where payload::text ~ 'gg3/slova/(wi_fi|ground_floor|first_floor|top_floor)\\.mp3';")
s='\n'.join(q); open('zalit_20261229.sql','w').write(s+'\n'); print(len(s),sum(len(S[k]) for k in LID)+1)
