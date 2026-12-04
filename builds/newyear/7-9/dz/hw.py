"""New Year Homework · 7–9 · beginners / advanced — по образцу Halloween Homework · 7–9.
Выход: builds/newyear/sql/11_newyear_7_9_hw.sql (черновики, is_published = false)."""
import json, re, os
R = os.path.abspath(os.path.dirname(__file__) + '/../../../..')
M = "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/newyear/7-9/"
SH = "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/shared/"
V = "en_US-amy"
def tts(t): return {"text": t + ".", "voice": V}
def im(f): return M + f + ".webp"
PIC = {"snow": "w_snow", "house": "w_house", "tree": "w_tree", "star": "w_star", "bell": "w_bell", "snowman": "g_snowman_hat",
       "window": "w_window", "lights": "w_lights", "snowflake": "w_snowflake", "gingerbread house": "w_gingerhouse", "Christmas tree": "w_tree"}
RU = {"snow": "снег", "house": "дом", "tree": "ёлка", "star": "звезда", "bell": "колокольчик", "snowman": "снеговик", "window": "окно",
      "lights": "огоньки", "snowflake": "снежинка", "gingerbread house": "пряничный домик", "Christmas tree": "новогодняя ёлка"}
def hello(lvl):
    return ("text", {"html": f'<h2>New Year · 7–9 лет{lvl}</h2><p><img src="{im("guide_wave_f")}" alt="" style="width:180px;height:auto"></p>'
                     '<p>Привет! Это снеговик из снежного шара ⛄ Вспомним слова из урока и поиграем.</p><p>Начинаем!</p>'})
BYE = ("text", {"html": f'<p><img src="{im("guide_jump_f")}" alt="" style="width:180px;height:auto"></p><p>Все задания сделаны — отличная работа! ⭐👏</p><p>Happy New Year! Увидимся на уроке 👋</p>'})
def cards(ws): return ("flashcards", {"title": "Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод. Повтори слово.",
                                      "cards": [{"text": w, "translation": RU[w], "image": im(PIC[w]), "audio": "", "audio_tts": tts(w)} for w in ws]})
def match_pw(ws): return ("match", {"title": "Соедини картинку и слово", "pairs": [{"right": w, "left_image": im(PIC[w])} for w in ws]})

# ---------- beginners: snow, house, tree, star, bell, snowman ----------
WB = ["snow", "house", "tree", "star", "bell", "snowman"]
QB = [("star", ["house", "star", "bell"]), ("snowman", ["snowman", "tree", "snow"]), ("bell", ["star", "snow", "bell"]),
      ("house", ["tree", "house", "snowman"]), ("snow", ["bell", "snowman", "snow"]), ("tree", ["tree", "star", "house"])]
YN = [("bell", "bell", True), ("tree", "house", False), ("snowman", "snowman", True), ("star", "snow", False), ("house", "house", True), ("snow", "tree", False)]
LET = [("snow", "sn__o__w"), ("tree", "tr__e__e"), ("star", "st__a__r"), ("bell", "b__e__ll"), ("house", "h__o__use"), ("snowman", "sn__o__wman")]
B = [hello(", начинающие"), cards(WB),
     ("quiz", {"title": "🔊 Послушай и выбери картинку", "questions": [
         {"q": "", "type": "single", "audio": "", "audio_tts": tts(a), "correct": [o.index(a)], "options": [{"text": w, "image": im(PIC[w])} for w in o]} for a, o in QB]}),
     ("quiz", {"title": "🔊 Послушай слово и посмотри на картинку. Это она? Да — нажми 👍, нет — нажми 👎", "questions": [
         {"q": "", "type": "single", "audio": "", "audio_tts": tts(s), "image": im(PIC[p]), "correct": [0 if ok else 1],
          "options": [{"text": "Yes", "image": SH + "yes_thumb_up_sm.webp"}, {"text": "No", "image": SH + "no_thumb_down_sm.webp"}]} for s, p, ok in YN]}),
     ("match", {"title": "🔊 Нажми на динамик слева, послушай слово и найди его картинку справа", "pairs": [
         {"left": "🔊", "right": w, "left_audio": "", "left_audio_tts": tts(w), "right_image": im(PIC[w])} for w in WB]}),
     ("speaking", {"title": "🎤 Повтори слова", "html": "<p>Нажми на запись и скажи по-английски все слова по порядку.</p>" + "".join(
         f'<img src="{im(PIC[w])}" alt="" style="height:100px;margin:6px 10px">' for w in WB)}),
     ("speaking", {"title": "🎤 Что ты видишь?", "html": "<p>Нажми на запись и назови всё, что видишь на картинке.</p><p><i>I can see a …</i></p>", "image": im("postcard_town")}),
     BYE]
assert all((s == p) == ok for s, p, ok in YN)

# ---------- advanced: snowflake, gingerbread house, Christmas tree, star, bell, snowman, window, lights ----------
WA = ["snowflake", "gingerbread house", "Christmas tree", "star", "bell", "snowman", "window", "lights"]
AN = [("star", "R A T S"), ("bell", "L E B L"), ("window", "D W O N I W"), ("lights", "H T S L I G"), ("snowman", "M O W N S A N"), ("snowflake", "K F O W A L S N E")]
TOWN = f'<p><img src="{im("postcard_town")}" alt="" style="width:100%;height:auto;border-radius:12px"></p>'
ISARE = [("There ___ a snowman next to the tree.", 0), ("There ___ two windows in the gingerbread house.", 1), ("There ___ a star on the top of the tree.", 0),
         ("There ___ a lot of bells on the tree.", 1), ("There ___ snowflakes in the sky.", 1), ("There ___ a little gingerbread house.", 0)]
TF = [("There is a snowman next to the Christmas tree.", True), ("The snowman has got a blue hat.", False), ("There are two windows in the gingerbread house.", True),
      ("There is a star on the top of the tree.", True), ("There are no bells on the tree.", False), ("Snowflakes are falling.", True)]
GAPS = ("In my snow globe there is a little __house__.\nIt has got three __windows__.\nNext to the house there is a __snowman__.\n"
        "There is a big Christmas __tree__ with a __star__ on the top.\nThe __lights__ on the tree are on.\nAnd a lot of __snowflakes__ are falling!")
QA = [("snowflake", ["snowflake", "star", "snowman"]), ("gingerbread house", ["window", "gingerbread house", "Christmas tree"]),
      ("bell", ["lights", "star", "bell"]), ("window", ["window", "bell", "gingerbread house"]), ("lights", ["snowman", "lights", "snowflake"]),
      ("Christmas tree", ["star", "lights", "Christmas tree"]), ("snowman", ["snowman", "snowflake", "window"]), ("star", ["bell", "star", "lights"])]
A = [hello(", продолжающие"), cards(WA),
     ("quiz", {"title": "🔊 Послушай и выбери картинку", "questions": [
         {"q": "", "type": "single", "audio": "", "audio_tts": tts(a), "correct": [o.index(a)], "options": [{"text": w, "image": im(PIC[w])} for w in o]} for a, o in QA]}),
     match_pw(WA),
     ("exact_input", {"title": "Переставь буквы по порядку и напиши слово", "items": [
         {"image": im(PIC[w]), "prompt": p, "accept": [w, w.capitalize()]} for w, p in AN]}),
     ("gaps", {"title": "Мой снежный шар: прочитай и расставь слова по пропускам", "mode": "drag", "text": GAPS,
               "bank": ["house", "windows", "snowman", "tree", "star", "lights", "snowflakes", "bells", "doors"],
               "line_image": [im(PIC[w]) for w in ["house", "window", "snowman", "Christmas tree", "lights", "snowflake"]]}),
     ("speaking", {"title": "🎤 Расскажи про свой снежный шар", "html": "<p>Нажми на запись и расскажи, что есть в твоём снежном шаре.</p>"
                   "<p><i>In my snow globe there is a … There are …</i></p>", "image": im("globe_desk")}),
     BYE]
for w, p in AN: assert sorted(p.replace(" ", "").lower()) == sorted(w.lower()), w
assert len(re.findall(r"__[^_]+__", GAPS)) == 7

def check(blocks):
    for t, p in blocks:
        for q in p.get("questions", []):
            assert len({o["text"] for o in q["options"]}) == len(q["options"]); assert 0 <= q["correct"][0] < len(q["options"])
        if t == "match": assert len({x["right"] for x in p["pairs"]}) == len(p["pairs"]) <= 8
        s = json.dumps(p)
        assert "classroom.wowteach.ru" not in s and "url(" not in s
        for u in re.findall(r"site/media/(newyear/7-9/[\w]+\.webp)", s): assert os.path.exists(R + "/media/" + u), u
check(B); check(A)

def sql(title, so, blocks):
    vals = ",\n".join("(v_l,'%s',$j$%s$j$::jsonb,%d)" % (t, json.dumps(p, ensure_ascii=False), i) for i, (t, p) in enumerate(blocks))
    return f"""select id into v_l from classroom_lessons where unit_id=v_u and title='{title}';
if v_l is null then insert into classroom_lessons(unit_id,title,kind,sort_order,is_published) values (v_u,'{title}','homework',{so},false) returning id into v_l; end if;
insert into classroom_blocks(lesson_id,type,payload,sort_order) values
{vals}
on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload;
delete from classroom_blocks where lesson_id=v_l and sort_order>={len(blocks)};
"""
PLAN_HW = '-- в планах уроков 7–9 — блок «Домашнее задание» (для учителя), как у 4–6\ninsert into classroom_blocks(lesson_id,type,payload,sort_order,audience) values\n(\'c3099f27-dcaf-49b9-a5a7-ad85d92917e2\',\'text\',$j${"html": "<h3>Домашнее задание</h3><p>Материал <b>«New Year Homework · 7–9 · beginners»</b> в этом же юните. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>"}$j$::jsonb,3,\'teacher\'),\n(\'7ac0de0c-e32c-4a22-951d-37d47e660398\',\'text\',$j${"html": "<h3>Домашнее задание</h3><p>Материал <b>«New Year Homework · 7–9 · advanced»</b> в этом же юните. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>"}$j$::jsonb,3,\'teacher\')\non conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload,audience=excluded.audience;\n'
out = ("do $$ declare v_u uuid; v_l uuid; begin\n"
       "select u.id into v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='New Year';\n"
       "if v_u is null then raise exception 'no unit'; end if;\n"
       + sql("New Year Homework · 7–9 · beginners", 11, B) + sql("New Year Homework · 7–9 · advanced", 12, A) + "end $$;\n")
open(R + "/builds/newyear/sql/11_newyear_7_9_hw.sql", "w").write(out + PLAN_HW)
print(len(out), len(B), len(A))
