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
                     '<p>Привет! На уроке ты встретил Новый год в семи городах мира — от Сиднея до Нью-Йорка. Вспомним слова и традиции.</p>'})


BYE = ("text", {"html": f'<p><img src="{im("g_lanterns")}" alt="" style="width:420px;max-width:100%;height:auto;border-radius:12px"></p>'
                '<p>Все задания сделаны. Happy New Year!</p>'})

# ---------- beginners ----------
WB = [("plane", "самолёт", "t_plane"), ("train", "поезд", "t_train"), ("ship", "корабль", "t_ship"), ("passport", "паспорт", "w_passport"),
      ("fireworks", "салют", "w_fireworks"), ("clock", "часы", "w_clock"), ("bell", "колокол", "w_bell"), ("grapes", "виноград", "w_grapes")]
TRADB = [("c4_madrid", "Spain", ["Spain", "Japan", "Brazil"], "People eat twelve grapes."), ("c2_tokyo_bell", "Japan", ["the USA", "Japan", "Denmark"], "The temple bell rings 108 times."),
         ("d1_chair_jump", "Denmark", ["Spain", "the UK", "Denmark"], "Families jump off chairs."), ("c6_rio", "Brazil", ["Brazil", "Australia", "Japan"], "People jump over seven waves."),
         ("c7_newyork", "the USA", ["the UK", "the USA", "Spain"], "A big ball drops in Times Square."), ("c1_sydney", "Australia", ["Denmark", "Brazil", "Australia"], "Fireworks over the Opera House.")]
HOT = [("shorts", "c_shorts"), ("T-shirt", "c_tshirt"), ("sunglasses", "c_sunglasses"), ("sandals", "c_sandals")]
COLD = [("coat", "c_coat"), ("hat", "c_hat"), ("scarf", "c_scarf"), ("gloves", "c_gloves")]
WX = ("It’s cold in Tokyo. I need a __coat__.\nIt’s hot in Rio. I need __shorts__.\nIt’s cold in New York. I need __boots__.\n"
      "It’s hot in Sydney. I need __sunglasses__.\nIt’s rainy in London. I need an __umbrella__.")
WX_CH = [["coat", "T-shirt", "cap"], ["shorts", "gloves", "scarf"], ["boots", "sandals", "sun cream"], ["sunglasses", "hat", "coat"], ["umbrella", "sun cream", "cap"]]
WX_IMG = ["c2_tokyo_bell", "c6_rio", "c7_newyork", "c1_sydney", "c5_london"]
ORDB = [("Let’s go to Tokyo by plane.", "t_plane"), ("Let’s go to Rio by ship.", "t_ship"), ("I need a coat in Copenhagen.", "c_coat")]
B = [hello(", начинающие"),
     ("flashcards", {"title": "Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод. Повтори слово вслух.",
                     "cards": [{"text": w, "translation": ru, "image": im(k), "audio": "", "audio_tts": tts(w)} for w, ru, k in WB]}),
     ("match", {"title": "Послушай слово и соедини его с картинкой", "pairs": [
         {"left": "🔊", "right": w, "left_audio": "", "left_audio_tts": tts(w), "right_image": im(k)} for w, ru, k in WB]}),
     ("quiz", {"title": "Чья это традиция? Посмотри на фото, прочитай и выбери страну", "questions": [
         {"q": t, "type": "single", "image": im(p), "correct": [o.index(a)], "options": [{"text": x} for x in o]} for p, a, o, t in TRADB]}),
     ("sort", {"title": "Распредели вещи: что взять в жаркий город, а что — в холодный", "groups": [
         {"name": "Hot · Sydney, Rio", "items": [{"text": w, "image": im(k)} for w, k in HOT]},
         {"name": "Cold · Tokyo, New York", "items": [{"text": w, "image": im(k)} for w, k in COLD]}]}),
     ("gaps", {"title": "Что тебе нужно в этом городе? Посмотри на фото и выбери слово", "mode": "choice", "text": WX,
               "choices": [c[1:] for c in WX_CH], "line_image": [im(x) for x in WX_IMG]}),
     ("order", {"title": "Составь предложение", "items": [{"words": s.rstrip(".").split(" "), "sentence": s, "image": im(p)} for s, p in ORDB]}),
     ("speaking", {"title": "Паспортный контроль: ответь офицеру на вопросы", "image": im("ps_open"),
                   "html": "<p>Нажми на запись и ответь на каждый вопрос целым предложением.</p>"
                           "<p><b>What’s your name? How old are you? Where are you from? What can you do?</b></p>"
                           "<p><i>My name is … · I’m … · I’m from … · I can …</i></p>"}),
     BYE]

# ---------- advanced ----------
WA = [("tradition", "традиция", "w_grapes"), ("celebrate", "праздновать", "a_sparkler"), ("countdown", "обратный отсчёт", "w_ny_ball"),
      ("wish", "желание", "a_lantern"), ("luck", "удача", "a_clover"), ("resolution", "обещание себе на новый год", "a_notebook"),
      ("time zone", "часовой пояс", "a_clocks"), ("journey", "путешествие", "a_suitcase")]
STORY = ("<p><b>Three New Year traditions</b></p>"
         "<p>In Japan people go to Buddhist temples on New Year’s Eve. The big temple bell rings 108 times. Families also eat long noodles called soba — long noodles mean a long life.</p>"
         "<p>In Denmark the whole family stands on chairs just before midnight. When the clock strikes twelve, they jump into the New Year. Some people smash old plates on their friends’ doors.</p>"
         "<p>In Brazil more than two million people come to Copacabana Beach. They wear white clothes for peace and good luck and jump over seven waves.</p>")
TF = [("In Japan the temple bell rings 108 times.", True), ("Japanese families eat short noodles for good luck.", False),
      ("In Denmark people jump off chairs at midnight.", True), ("Danish people break old cups on their own doors.", False),
      ("In Brazil people wear black clothes on New Year’s Eve.", False), ("People in Brazil jump over seven waves.", True)]
TRADA = [("People eat twelve grapes on the twelve chimes of the clock.", "Spain", ["Spain", "Japan", "the USA"]),
         ("A glowing ball goes down in the last sixty seconds of the year.", "the USA", ["the UK", "the USA", "Australia"]),
         ("People count down with a great bell and sing “Auld Lang Syne”.", "the UK", ["Denmark", "Brazil", "the UK"]),
         ("More than a million people watch fireworks over the Harbour Bridge.", "Australia", ["Australia", "Spain", "Japan"]),
         ("The King speaks to the country on TV at 6 p.m.", "Denmark", ["the USA", "Denmark", "Brazil"])]
GO = ("Next year I __’m going to__ read more books.\nMy sister __is going to__ learn to cook.\nWe __are going to__ travel to Spain.\n"
      "My friends __are going to__ do more sport.\nI __’m going to__ spend less time on my phone.")
GO_CH = [["’m going to", "going to", "am go to"], ["is going to", "are going to", "going"], ["are going to", "is going to", "going to"],
         ["are going to", "is going to", "am going to"], ["’m going to", "is going to", "go to"]]
WR = [("temple", "храм", "c2_tokyo_bell"), ("chair", "стул", "j_chair"), ("grapes", "виноград", "w_grapes"),
      ("waves", "волны", "wave_crest"), ("ball", "шар", "w_ny_ball"), ("fireworks", "салют", "w_fireworks")]
A = [hello(", продолжающие"),
     ("flashcards", {"title": "Повторяем слова урока. Нажми на карточку — услышишь слово и увидишь перевод. Повтори слово вслух.",
                     "cards": [{"text": w, "translation": ru, "image": im(k), "audio": "", "audio_tts": tts(w)} for w, ru, k in WA]}),
     ("match", {"title": "Послушай слово и соедини его с картинкой", "pairs": [
         {"left": "🔊", "right": w, "left_audio": "", "left_audio_tts": tts(w), "right_image": im(k)} for w, ru, k in WA]}),
     ("quiz", {"title": "Прочитай текст о трёх традициях. Верно или неверно?", "material": STORY,
               "questions": [{"q": t, "type": "single", "correct": [0 if v else 1], "options": [{"text": "Верно"}, {"text": "Неверно"}]} for t, v in TF]}),
     ("quiz", {"title": "Прочитай и выбери страну: чья это традиция?", "questions": [
         {"q": t, "type": "single", "correct": [o.index(a)], "options": [{"text": x} for x in o]} for t, a, o in TRADA]}),
     ("gaps", {"title": "Планы на новый год: выбери нужную форму", "mode": "choice", "text": GO, "choices": [c[1:] for c in GO_CH]}),
     ("exact_input", {"title": "Посмотри на картинку и напиши слово по-английски", "items": [
         {"image": im(k), "prompt": ru, "accept": [w, w.capitalize()]} for w, ru, k in WR]}),
     ("task", {"title": "Напиши открытку из своего любимого города путешествия", "image": im("c1_sydney"),
               "html": "<p>Напиши 3–4 предложения: где ты, что видишь, что делают люди, какая там традиция.</p>"
                       "<p><i>Hello from … ! I can see … . People … . Happy New Year!</i></p>"}),
     ("speaking", {"title": "Расскажи о своих планах на новый год", "image": im("g_lanterns"),
                   "html": "<p>Нажми на запись и расскажи о трёх своих обещаниях на 2027 год. Объясни, почему.</p>"
                           "<p><i>Next year I’m going to … because …</i></p>"}),
     BYE]
assert [g for g in re.findall(r"__([^_]+)__", WX)] == [c[0] for c in WX_CH]
assert [g for g in re.findall(r"__([^_]+)__", GO)] == [c[0] for c in GO_CH]


def glue(words):
    out = []
    for w in words:
        if out and out[-1].lower() in ("a", "the", "an"): out[-1] += " " + w
        else: out.append(w)
    return out
for t, p in B:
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
