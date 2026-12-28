"""New Year Homework · 13+ · beginners / advanced — по уроку «Around the World at Midnight».
Выход: builds/newyear/sql/16_newyear_13_hw.sql (черновики, is_published = false)."""
import json, re, os
R = os.path.abspath(os.path.dirname(__file__) + '/../../..')
M = "https://api.wowteach.ru/storage/v1/object/public/classroom-media/site/media/newyear/13/"
V = "en_US-amy"
def tts(t): return {"text": t if t.endswith(('.', '!', '?')) else t + ".", "voice": V}
def im(f): return M + f + ".webp"


def hello(lvl):
    return ("text", {"html": f'<h2>New Year · Around the World at Midnight · 13+{lvl}</h2>'
                     f'<p><img src="{im("g_airport")}" alt="" style="width:420px;max-width:100%;height:auto;border-radius:12px"></p>'
                     '<p>Привет! На уроке ты встретил Новый год в семи городах мира — от Сиднея до Нью-Йорка. Вспомним новогодние действия.</p>'})


BYE = ("text", {"html": f'<p><img src="{im("g_lanterns")}" alt="" style="width:420px;max-width:100%;height:auto;border-radius:12px"></p>'
                '<p>Все задания сделаны. Happy New Year!</p>'})

# ---------- beginners: 8 новогодних действий (решение Анны 18.12, «182») ----------
PB = [("decorate the tree", "украшать ёлку", "act_decorate"), ("open presents", "открывать подарки", "act_open_presents"),
      ("watch fireworks", "смотреть салют", "act_watch_fireworks_v2"), ("ring a bell", "звонить в колокольчик", "act_ring_bell"),
      ("jump", "прыгать", "j_boy_air"), ("eat grapes", "есть виноград", "act_eat_grapes"),
      ("make a wish", "загадывать желание", "act_make_wish"), ("count down", "считать обратно: 10, 9, 8…", "act_count_down")]
QB = [("act_open_presents", "open presents", ["open presents", "eat grapes", "ring a bell"]),
      ("act_ring_bell", "ring a bell", ["make a wish", "ring a bell", "jump"]),
      ("act_eat_grapes", "eat grapes", ["watch fireworks", "count down", "eat grapes"]),
      ("act_make_wish", "make a wish", ["make a wish", "decorate the tree", "open presents"]),
      ("act_count_down", "count down", ["jump", "count down", "ring a bell"]),
      ("act_watch_fireworks_v2", "watch fireworks", ["eat grapes", "make a wish", "watch fireworks"])]
GB = ("On New Year’s Eve we __decorate__ the tree.\nIn the morning I __open__ presents.\nAt midnight we __watch__ fireworks.\n"
      "In Japan people __ring__ a bell.\nIn Spain people __eat__ twelve grapes.\nI close my eyes and __make__ a wish.")
GB_CH = [["decorate", "open", "eat"], ["open", "ring", "watch"], ["watch", "eat", "make"],
         ["ring", "decorate", "open"], ["eat", "watch", "ring"], ["make", "eat", "ring"]]
GB_IMG = ["act_decorate", "act_open_presents", "act_watch_fireworks_v2", "act_ring_bell", "act_eat_grapes", "act_make_wish"]
ORDB = [("I decorate the tree.", "act_decorate"), ("We watch fireworks.", "act_watch_fireworks_v2"),
        ("We count down.", "act_count_down"), ("I make a wish.", "act_make_wish")]
B = [hello(", начинающие"),
     ("flashcards", {"title": "Новогодние действия. Нажми на карточку — услышишь фразу и увидишь перевод. Повтори фразу вслух.",
                     "cards": [{"text": w, "translation": ru, "image": im(k), "audio": "", "audio_tts": tts(w)} for w, ru, k in PB]}),
     ("match", {"title": "Послушай фразу и соедини её с картинкой", "pairs": [
         {"left": "🔊", "right": w, "left_audio": "", "left_audio_tts": tts(w), "right_image": im(k)} for w, ru, k in PB]}),
     ("quiz", {"title": "Посмотри на картинку и выбери фразу", "questions": [
         {"q": "", "type": "single", "image": im(p), "correct": [o.index(a)], "options": [{"text": x} for x in o]} for p, a, o in QB]}),
     ("gaps", {"title": "Посмотри на картинку и выбери нужное слово", "mode": "choice", "text": GB,
               "choices": [c[1:] for c in GB_CH], "line_image": [im(x) for x in GB_IMG]}),
     ("order", {"title": "Составь предложение", "items": [{"words": s.rstrip(".").split(" "), "sentence": s, "image": im(p)} for s, p in ORDB]}),
     ("speaking", {"title": "Расскажи, что ты делаешь в Новый год", "image": im("u_dinner_v2"),
                   "html": "<p>Нажми на запись и расскажи 3–4 предложения. Используй фразы урока:</p>"
                           "<p><b>decorate the tree · open presents · watch fireworks · ring a bell · jump · eat grapes · make a wish · count down</b></p>"
                           "<p>Например: <i>On New Year’s Eve I decorate the tree with my mum. At midnight we count down.</i></p>"}),
     BYE]

# ---------- advanced: 8 выражений ----------
PA = [("stay up until midnight", "не ложиться спать до полуночи", "act_stay_up_v2"),
      ("count down to midnight", "считать секунды до полуночи", "act_count_down"),
      ("set off fireworks", "запускать салют", "w_fireworks"), ("make a wish", "загадывать желание", "act_make_wish"),
      ("make a New Year’s resolution", "дать себе обещание на новый год", "a_notebook"),
      ("bring good luck", "приносить удачу", "a_clover"), ("celebrate with family", "праздновать с семьёй", "family_dinner_v1"),
      ("see in the New Year", "встречать Новый год", "u_friends_v2")]
GA = ("We always __stay up__ until midnight.\nThe whole family __counts down__ to midnight.\nAt twelve o’clock people __set off__ fireworks.\n"
      "In Spain twelve grapes __bring__ good luck.\nI __make__ a New Year’s resolution: I’m going to read more.\n"
      "We usually __celebrate__ with family.\nThis year we’re going to __see__ in the New Year with our friends.")
GA_CH = [["stay up", "set off", "bring"], ["counts down", "stays up", "brings"], ["set off", "make", "bring"],
         ["bring", "set off", "celebrate"], ["make", "bring", "see"], ["celebrate", "stay up", "count down"], ["see", "make", "bring"]]
GA_IMG = ["act_stay_up_v2", "act_count_down", "w_fireworks", "a_clover", "a_notebook", "family_dinner_v1", "u_friends_v2"]
QA = [("You don’t go to bed before twelve o’clock.", "stay up until midnight", ["bring good luck", "stay up until midnight", "see in the New Year"]),
      ("You promise yourself to do something better next year.", "make a New Year’s resolution", ["make a New Year’s resolution", "make a wish", "celebrate with family"]),
      ("You say: “Ten, nine, eight … one!”", "count down to midnight", ["set off fireworks", "stay up until midnight", "count down to midnight"]),
      ("You send rockets into the night sky.", "set off fireworks", ["set off fireworks", "count down to midnight", "make a wish"]),
      ("Something helps you to be lucky next year.", "bring good luck", ["see in the New Year", "bring good luck", "celebrate with family"])]
ORDA = [("We stay up until midnight.", "act_stay_up_v2"), ("Twelve grapes bring good luck.", "act_eat_grapes"),
        ("I make a wish at midnight.", "act_make_wish")]
A = [hello(", продолжающие"),
     ("flashcards", {"title": "Новогодние выражения. Нажми на карточку — услышишь выражение и увидишь перевод. Повтори его вслух.",
                     "cards": [{"text": w, "translation": ru, "image": im(k), "audio": "", "audio_tts": tts(w)} for w, ru, k in PA]}),
     ("match", {"title": "Послушай выражение и соедини его с картинкой", "pairs": [
         {"left": "🔊", "right": w, "left_audio": "", "left_audio_tts": tts(w), "right_image": im(k)} for w, ru, k in PA]}),
     ("quiz", {"title": "Прочитай объяснение и выбери выражение", "questions": [
         {"q": t, "type": "single", "correct": [o.index(a)], "options": [{"text": x} for x in o]} for t, a, o in QA]}),
     ("gaps", {"title": "Выбери нужное слово", "mode": "choice", "text": GA,
               "choices": [c[1:] for c in GA_CH], "line_image": [im(x) for x in GA_IMG]}),
     ("order", {"title": "Составь предложение", "items": [{"words": s.rstrip(".").split(" "), "sentence": s, "image": im(p)} for s, p in ORDA]}),
     ("speaking", {"title": "Расскажи, как ты встречаешь Новый год", "image": im("u_friends_v2"),
                   "html": "<p>Нажми на запись и расскажи 5–6 предложений. Используй не меньше пяти выражений урока:</p>"
                           "<p><b>stay up until midnight · count down to midnight · set off fireworks · make a wish · "
                           "make a New Year’s resolution · bring good luck · celebrate with family · see in the New Year</b></p>"
                           "<p>Например: <i>We usually see in the New Year at home. My little brother can’t stay up until midnight.</i></p>"}),
     BYE]
assert [g for g in re.findall(r"__([^_]+)__", GB)] == [c[0] for c in GB_CH]
assert [g for g in re.findall(r"__([^_]+)__", GA)] == [c[0] for c in GA_CH]



def glue(words):
    out = []
    for w in words:
        if out and out[-1].lower() in ("a", "the", "an"): out[-1] += " " + w
        else: out.append(w)
    return out
for t, p in B + A:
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
        for u in re.findall(r"site/media/(newyear/13/[\w]+\.webp)", s): assert os.path.exists(R + "/media/" + u), u
check(B); check(A)


def sql(title, so, blocks):
    vals = ",\n".join("(v_l,'%s',$j$%s$j$::jsonb,%d)" % (t, json.dumps(p, ensure_ascii=False), i) for i, (t, p) in enumerate(blocks))
    return f"""select id into v_l from classroom_lessons where unit_id=v_u and title='{title}' order by created_at limit 1;
if v_l is null then insert into classroom_lessons(unit_id,title,kind,sort_order,is_published) values (v_u,'{title}','homework',{so},false) returning id into v_l; end if;
insert into classroom_blocks(lesson_id,type,payload,sort_order) values
{vals}
on conflict (lesson_id,sort_order) do update set type=excluded.type,payload=excluded.payload;
delete from classroom_blocks where lesson_id=v_l and sort_order>={len(blocks)};
"""


HB, HA = "New Year Homework · 13+ · beginners", "New Year Homework · 13+ · advanced"
out = ("do $$ declare v_u uuid; v_l uuid; begin\n"
       "select u.id into v_u from classroom_units u join classroom_courses c on c.id=u.course_id where c.slug='holidays' and u.title='New Year';\n"
       "if v_u is null then raise exception 'no unit'; end if;\n"
       + sql(HB, 15, B) + sql(HA, 16, A) + "end $$;\n")
open(R + "/builds/newyear/sql/16_newyear_13_hw.sql", "w").write(out)
json.dump({"beginners": B, "advanced": A}, open(R + "/builds/newyear/13/hw.json", "w"), ensure_ascii=False, indent=1)
print(len(out), len(B), len(A))
