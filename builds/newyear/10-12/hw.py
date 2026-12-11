"""New Year Homework · 10–12 · beginners / advanced — по образцу домашек 7–9.
Выход: builds/newyear/sql/14_newyear_10_12_hw.sql (черновики, is_published = false)."""
import json, re, os
R = os.path.abspath(os.path.dirname(__file__) + '/../../..')
M = "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/newyear/10-12/"
V = "en_US-amy"
SH = "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/shared/"
def tts(t): return {"text": t if t.endswith(('.', '!', '?')) else t + ".", "voice": V}
def im(f): return M + f + ".webp"
PIC = {"door": "w_door", "window": "w_window", "lamp": "w_lamp", "bell": "w_bell", "balloon": "w_balloon", "snowball": "w_snowball",
       "phone": "w_phone", "house": "w_house", "burglar": "burglar_tall_sneak", "bucket": "w_bucket", "feathers": "w_feathers",
       "rug": "w_rug", "toy": "w_toy", "net": "w_net", "stairs": "w_stairs", "police": "police_officer"}
RU = {"door": "дверь", "window": "окно", "lamp": "лампа", "bell": "колокольчик", "balloon": "воздушный шарик", "snowball": "снежок",
      "phone": "телефон", "house": "дом", "burglar": "грабитель", "bucket": "ведро", "feathers": "перья", "rug": "коврик",
      "toy": "игрушка", "net": "сетка", "stairs": "лестница", "police": "полиция"}


def hello(lvl):
    return ("text", {"html": f'<h2>New Year · Home Alone · 10–12 лет{lvl}</h2>'
                     f'<p><img src="{im("pair_wave")}" alt="" style="width:300px;max-width:100%;height:auto"></p>'
                     '<p>Привет! На уроке ты остался дома один и поймал двух воров 🏠 Вспомним слова из урока.</p><p>Начинаем!</p>'})


BYE = ("text", {"html": f'<p><img src="{im("pair_jump")}" alt="" style="width:300px;max-width:100%;height:auto"></p>'
                '<p>Все задания сделаны — отличная работа! ⭐</p><p>Happy New Year! 🎄🎆</p>'})


def cards(ws): return ("flashcards", {"title": "Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод. Повтори слово вслух.",
                                      "cards": [{"text": w, "translation": RU[w], "image": im(PIC[w]), "audio": "", "audio_tts": tts(w)} for w in ws]})


# ---------- beginners: door, window, lamp, bell, balloon, snowball, phone, house + happy / sad / angry ----------
WB = ["door", "window", "lamp", "bell", "balloon", "snowball", "phone", "house"]
QB = [("lamp", ["bell", "lamp", "phone"]), ("door", ["door", "window", "house"]), ("balloon", ["snowball", "bell", "balloon"]),
      ("phone", ["phone", "lamp", "door"]), ("window", ["house", "window", "balloon"]), ("snowball", ["snowball", "phone", "window"]),
      ("bell", ["lamp", "balloon", "bell"]), ("house", ["door", "house", "snowball"])]
EMO = [("I'm happy!", "boy", ["happy", "sad", "angry"]), ("I'm angry!", "girl", ["sad", "angry", "happy"]), ("I'm sad.", "boy", ["angry", "happy", "sad"]),
       ("I'm sad.", "girl", ["sad", "happy", "angry"]), ("I'm angry!", "boy", ["happy", "angry", "sad"]), ("I'm happy!", "girl", ["angry", "sad", "happy"])]
LET = [("door", "d__oo__r"), ("lamp", "l__a__mp"), ("bell", "b__e__ll"), ("phone", "ph__o__ne"), ("house", "h__ou__se"), ("window", "w__i__nd__o__w")]
YN = [("bell", "bell"), ("lamp", "phone"), ("window", "window"), ("door", "house"), ("balloon", "balloon"), ("snowball", "bell")]
B = [hello(", начинающие"), cards(WB),
     ("quiz", {"title": "🔊 Послушай слово и выбери картинку", "questions": [
         {"q": "", "type": "single", "audio": "", "audio_tts": tts(a), "correct": [o.index(a)], "options": [{"text": w, "image": im(PIC[w])} for w in o]} for a, o in QB]}),
     ("quiz", {"title": "🔊 Послушай слово и посмотри на картинку. Это она? Да — нажми 👍, нет — нажми 👎", "questions": [
         {"q": "", "type": "single", "audio": "", "audio_tts": tts(sw), "image": im(PIC[pw]), "correct": [0 if sw == pw else 1],
          "options": [{"text": "Yes", "image": SH + "yes_thumb_up_sm.webp"}, {"text": "No", "image": SH + "no_thumb_down_sm.webp"}]} for sw, pw in YN]}),
     ("quiz", {"title": "🔊 How are you? Послушай и выбери, кто так говорит", "questions": [
         {"q": "", "type": "single", "audio": "", "audio_tts": tts(s), "correct": [o.index(s.split("'m ")[1].strip(".!"))],
          "options": [{"text": e, "image": im(f"{h}_{e}")} for e in o]} for s, h, o in EMO]}),
     ("speaking", {"title": "🎤 Посмотри на картинки и назови по-английски все предметы по порядку", "image": im("beg_words"),
                   "html": "<p>Нажми на запись и назови предметы по-английски — слева направо, сначала верхний ряд, потом нижний.</p>"}),
     ("speaking", {"title": "🎤 Что ты видишь в доме?", "image": im("s2_house_lit"), "sample": "", "sample_tts": tts("I can see a snowball."),
                   "html": "<p>Послушай образец 🔊 — так говорят, что видят. Потом нажми на запись и так же назови по-английски всё, что видишь в доме.</p>"}),
     BYE]

# ---------- advanced: burglar, bucket, feathers, rug, toy, net, stairs, police; be going to; on / under / next to / over ----------
WA = ["burglar", "bucket", "feathers", "rug", "toy", "net", "stairs", "police"]
STORY = ("Two burglars came to my house at nine o’clock. A bucket of feathers fell on the tall burglar. "
         "The other burglar stood on a sticky rug. There were a lot of squeaky toys on the floor. "
         "Then a net of lights fell on them near the stairs. I called the police, and they took the burglars away. Happy New Year!")
TF = [("Three burglars came to the house.", False), ("The burglars came at nine o’clock.", True), ("A bucket of feathers fell on the tall burglar.", True),
      ("The rug was sticky.", True), ("There were no toys on the floor.", False), ("The boy called the police.", True)]
PREP = ("I’m going to put the bucket __over__ the door.\nI’m going to put the bell __on__ the door.\n"
        "I’m going to put the toy __on__ the stairs.\nI’m going to put the balloon __next to__ the lamp.\n"
        "I’m going to put the snowball __under__ the window.")
PREP_IMG = ["p_over_door", "p_on_door", "p_on_stairs", "p_nextto_lamp", "p_under_window"]
PREP_CH = [["over", "under", "next to"], ["on", "under", "over"], ["on", "under", "next to"], ["next to", "on", "over"], ["under", "over", "next to"]]
ORD = [("I’m going to put the net on the stairs.", "s9_comic_net"), ("The burglars are going to come at nine.", "s3_front_dark"),
       ("The police are going to take the burglars away.", "s11_police")]
WR = [("bucket", "ведро"), ("feathers", "перья"), ("net", "сетка"), ("stairs", "лестница"), ("burglar", "грабитель"), ("police", "полиция")]
A = [hello(", продолжающие"), cards(WA),
     ("match", {"title": "🔊 Послушай слово и соедини его с картинкой", "pairs": [
         {"left": "🔊", "right": w, "left_audio": "", "left_audio_tts": tts(w), "right_image": im(PIC[w])} for w in WA]}),
     ("quiz", {"title": "Прочитай рассказ мальчика для полиции. Верно или неверно?",
               "material": f'<p><img src="{im("s6_comic_feathers")}" alt="" style="width:100%;height:auto;border-radius:10px"></p><p>{STORY}</p>',
               "questions": [{"q": t, "type": "single", "correct": [0 if v else 1], "options": [{"text": "Верно"}, {"text": "Неверно"}]} for t, v in TF]}),
     ("gaps", {"title": "Куда поставим ловушки? Посмотри на картинку у каждого предложения и выбери нужное слово", "mode": "choice", "text": PREP,
               "choices": [c[1:] for c in PREP_CH], "line_image": [im(x) for x in PREP_IMG]}),
     ("order", {"title": "Составь предложение", "items": [{"words": s.rstrip(".").split(" "), "sentence": s, "image": im(p)} for s, p in ORD]}),
     ("exact_input", {"title": "Посмотри на картинку и напиши слово по-английски", "items": [
         {"image": im(PIC[w]), "prompt": ru, "accept": [w, w.capitalize()]} for w, ru in WR]}),
     ("speaking", {"title": "🎤 Какие ловушки ты поставишь дома?", "image": im("s2_house_lit"),
                   "html": "<p>Нажми на запись и расскажи, какие ловушки и куда ты поставишь. Скажи три-четыре предложения.</p>"
                           "<p><i>I’m going to put … on / under / next to / over the …</i></p>"}),
     BYE]
assert len(re.findall(r"__[^_]+__", PREP)) == len(PREP_CH)
assert [g for g in re.findall(r"__([^_]+)__", PREP)] == [c[0] for c in PREP_CH]


def glue(words):  # артикль склеен со следующим словом (правило 03.12)
    out = []
    for w in words:
        if out and out[-1].lower() in ("a", "the", "an"): out[-1] += " " + w
        else: out.append(w)
    return out
for t, p in A:
    if t == "order":
        for it in p["items"]:
            it["words"] = glue(it["words"]); it["words"][-1] = it["words"][-1] + "."
            assert " ".join(it["words"]) == it["sentence"], it


def check(blocks):
    for t, p in blocks:
        for q in p.get("questions", []):
            assert len({o["text"] for o in q["options"]}) == len(q["options"]); assert 0 <= q["correct"][0] < len(q["options"])
        if t == "match": assert len({x["right"] for x in p["pairs"]}) == len(p["pairs"]) <= 8 and all(x["right"] for x in p["pairs"])
        s = json.dumps(p)
        assert "classroom.wowteach.ru" not in s and "url(" not in s
        for u in re.findall(r"site/media/(newyear/10-12/[\w]+\.webp)", s): assert os.path.exists(R + "/media/" + u), u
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


def plan_hw(lesson_title, hw_title):
    html = f'<h3>Домашнее задание</h3><p>Материал <b>«{hw_title}»</b> в этом же юните. «Материалы» → «Задать ДЗ» → ученик → отметить.</p>'
    return (f"select id into v_l from classroom_lessons where unit_id=v_u and title='{lesson_title}';\n"
            f"insert into classroom_blocks(lesson_id,type,payload,sort_order,audience) values (v_l,'text',$j${json.dumps({'html': html}, ensure_ascii=False)}$j$::jsonb,3,'teacher')\n"
            "on conflict (lesson_id,sort_order) do update set payload=excluded.payload,audience=excluded.audience;\n")


HB, HA = "New Year Homework · 10–12 · beginners", "New Year Homework · 10–12 · advanced"
out = ("do $$ declare v_u uuid; v_l uuid; begin\n"
       "select u.id into v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='New Year';\n"
       "if v_u is null then raise exception 'no unit'; end if;\n"
       + sql(HB, 13, B) + sql(HA, 14, A)
       + plan_hw("New Year · 10–12 beginners", HB) + plan_hw("New Year · 10–12 advanced", HA) + "end $$;\n")
open(R + "/builds/newyear/sql/14_newyear_10_12_hw.sql", "w").write(out)
json.dump({"beginners": B, "advanced": A}, open(R + "/builds/newyear/10-12/hw.json", "w"), ensure_ascii=False, indent=1)
print(len(out), len(B), len(A))
