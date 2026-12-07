"""New Year Homework · 4–6 — по образцу Halloween Homework · 4–6. Выход: builds/newyear/sql/01_newyear_4_6_hw.sql"""
import json
M="https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/newyear/4-6/"
W=[("star","star"),("snowman","snowman"),("present","present"),("Santa","santa"),("elf","elf"),("carrot","carrot")]
V="en_US-amy"
SH="https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/shared/"
def tts(t): return {"text":t+".","voice":V}
def im(f): return M+f+".webp"
B=[]
B.append(("text",{"html":f'<h2>New Year · 4–6 лет</h2><p><img src="{im("dragon_winter2")}" alt="" style="width:200px;height:auto"></p><p>Сегодня у нас домашняя работа про Новый год ⭐ Вспомним слова из урока и поиграем вместе с драконом.</p><p>Начинаем!</p>'}))
B.append(("flashcards",{"title":"Повторяем слова урока. Нажми на карточку — услышишь слово и повтори его.","cards":[{"text":w,"image":im(f),"audio":"","audio_tts":tts(w)} for w,f in W]}))
# варианты зафиксированы — так лежит в базе
QZ=[("star",["present","star","Santa"]),("Santa",["snowman","Santa","present"]),("snowman",["Santa","elf","snowman"]),
    ("carrot",["Santa","carrot","snowman"]),("present",["Santa","elf","present"]),("elf",["elf","present","star"])]
F=dict(W)
qs=[{"q":"","type":"single","audio":"","audio_tts":tts(a),"correct":[o.index(a)],"options":[{"text":w,"image":im(F[w])} for w in o]} for a,o in QZ]
B.append(("quiz",{"title":"🔊 Послушай и выбери картинку","questions":qs}))
B.append(("match",{"title":"🔊 Нажми на динамик слева, послушай слово и найди его картинку справа","pairs":[{"left":"🔊","right":w,"left_audio":"","left_audio_tts":tts(w),"right_image":im(f)} for w,f in W]}))
yn=[(4,4,True),(1,0,False),(2,2,True),(5,3,False),(0,0,True),(3,5,False),(1,1,True),(4,2,False)]
B.append(("quiz",{"title":"🔊 Послушай слово и посмотри на картинку. Это она? Да — нажми 👍, нет — нажми 👎",
  "questions":[{"q":"","type":"single","audio":"","audio_tts":tts(W[s][0]),"image":im(W[p][1]),"correct":[0 if ok else 1],
   "options":[{"text":"Yes","image":SH+"yes_thumb_up_sm.webp"},{"text":"No","image":SH+"no_thumb_down_sm.webp"}]} for s,p,ok in yn]}))
assert all((s==p)==ok for s,p,ok in yn)
B.append(("speaking",{"title":"🎤 Что ты видишь?","html":"<p>Нажми на запись и назови всё, что видишь на картинке.</p>","image":im("diff_a")}))
B.append(("text",{"html":f'<p><img src="{im("dragon_sleigh")}" alt="" style="width:200px;height:auto"></p><p>Все задания сделаны — отличная работа! ⭐👏</p><p>Happy New Year! Увидимся на уроке 👋</p>'}))
# проверки
for t,p in B:
    for q in p.get("questions",[]):
        assert len({o["text"] for o in q["options"]})==len(q["options"])
assert len({x["right"] for x in B[3][1]["pairs"]})==6
vals=",\n".join("(v_l,'%s',$j$%s$j$::jsonb,%d)"%(t,json.dumps(p,ensure_ascii=False),i) for i,(t,p) in enumerate(B))
sql=f"""do $$ declare v_u uuid; v_l uuid; begin
select u.id into v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='New Year';
if v_u is null then raise exception 'no unit'; end if;
select id into v_l from classroom_lessons where unit_id=v_u and title='New Year Homework · 4–6';
if v_l is null then insert into classroom_lessons(unit_id,title,kind,sort_order,is_published) values (v_u,'New Year Homework · 4–6','homework',10,false) returning id into v_l; end if;
insert into classroom_blocks(lesson_id,type,payload,sort_order) values
{vals}
on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload;
end $$;"""
open("builds/newyear/sql/01_newyear_4_6_hw.sql","w").write(sql);print(len(sql))
# В плане урока «New Year · 4–6» блок 4 (sort_order 3) — «Домашнее задание», как у Halloween (миграция newyear_4_6_plan_hw_block).
# 02.12.2026: «да/нет» — 👍/👎 из media/shared (снеговик — слово урока, путал). То же в Halloween Homework · 4–6, копия — classroom_backup_da_net_palec_20261202.
# 02.12.2026: у блока «Домашнее задание» в плане урока audience — колонка блока (classroom_blocks.audience = teacher), а не ключ payload.
