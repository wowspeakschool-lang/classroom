"""Промпты ВУ 7–9 для ChatGPT (Анна генерирует с приложенным образцом). python3 builds/mvu_79_splat/prompty_gen.py → prompty.md"""
import os

STYLE = ("Style: hand-drawn children's storybook illustration in exactly the same style as the attached map picture — "
         "soft crayon and gouache texture, bright cheerful fairy-tale colours, thin brown outlines, cute rounded shapes, "
         "cosy magic-land mood, for children 7–9 years old.")
NOTEXT = "No text, no letters, no words, no numbers, no labels, no logos, no watermark."
CUT = ("Transparent background, no background at all, cut-out PNG with alpha channel, no floor, no wall, no shadow on the ground. "
       "Wide empty gaps between the items, every item complete and not touching any other item or the edge of the image.")
BG = "Wide 16:9 landscape image, full scene from edge to edge."
CARD = "Square 1:1 picture card, simple soft light background of the same scene, the main subject large and clear in the centre."

P = []  # (имя, где, образец, текст)
def add(name, where, ref, text):
    P.append((name, where, ref, text))

# ── фоны ──
add('bg_sign', 'указатель (чтение)', 'карта',
    f"A sunny green meadow at the edge of a magic fairy-tale land: a winding sandy path goes into the distance towards hills, a waterfall and a small rainbow far away. "
    f"In the middle stands one wooden signpost with two big smooth wooden arrow boards: the upper arrow points left, the lower arrow points right. "
    f"Both boards are completely blank and empty, nothing written or drawn on them. Leave free sky on the right side of the picture. {BG} {STYLE} {NOTEXT}")
add('bg_library', 'замок, библиотека («Match the words»)', 'карта',
    f"Inside a fairy-tale castle library: tall wooden bookshelves full of colourful books, a rolling wooden ladder, an arched window with sunshine, "
    f"pink stone walls and pointed arches like the pink castle with green towers on the attached map, a round soft carpet. "
    f"Two long shelves in the front middle are completely empty (free space for books). No people, no animals. {BG} {STYLE} {NOTEXT}")
add('bg_town', 'город, «Where is Tom?»', 'город',
    f"Redraw the attached town picture as close to the original as possible: the same composition, the same fountain with the cake, the same blue houses, "
    f"the unicorn in the window, the mermaid, the dolphin, the cat on the bench, the dog on the roof, the snowman, the puddle with the toy, all the small funny details. "
    f"Make it a little cleaner and brighter. Change only this: remove the boy in the red hat and green jacket next to the snowman (keep the snowman), "
    f"remove the yellow car, the small bike and the girl on it, and keep the road in front of the fountain empty. "
    f"{BG} {STYLE} {NOTEXT} Remove the logo in the corner.")
add('bg_forest', 'лес, квиз «Answer the questions»', 'карта',
    f"A magic fairy-tale forest like the forest on the attached map: tall rounded trees in many shades of green, flowers and mushrooms, soft sunbeams. "
    f"A winding forest path with ten big flat round stepping stones goes from the front of the picture into the distance. "
    f"One big tree with a thick trunk stands in the front on the right side. No people, no animals. {BG} {STYLE} {NOTEXT}")
add('bg_wizard', 'дом волшебника: дракончик и мультфильм', 'карта',
    f"A cosy wizard's room in a round tower: a fireplace with a warm fire, a big soft armchair, shelves with potion bottles and spell books, a round window with stars, "
    f"a small round rug in front of the fireplace. On the wall in the middle hangs a big rectangular magic mirror in a golden frame, wide like a TV screen (16:9), "
    f"its glass completely empty, plain light blue. No people, no animals. {BG} {STYLE} {NOTEXT}")
add('bg_underwater', 'река, сокровище', 'карта',
    f"Underwater at the bottom of the magic river from the attached map: soft sandy bottom, colourful water plants and pebbles, small cute fish, bubbles, "
    f"sunbeams coming down through the water. Leave a big empty sandy space in the centre bottom (for a treasure chest). {BG} {STYLE} {NOTEXT}")

# ── листы предметов ──
add('list_slova_1', 'библиотека: dog, frog, bird, cake, egg, ball; торт — и для вопроса «nineteen cakes»', 'карта',
    f"A sheet of six separate items in two rows. Row 1, left to right: a cute brown dog sitting; a green frog; a small blue bird. "
    f"Row 2, left to right: one small round birthday cake with pink icing and a cherry on top; one white egg; a colourful beach ball. {CUT} {STYLE} {NOTEXT}")
add('list_slova_2', 'библиотека: kite, house, kitchen, bedroom', 'карта',
    f"A sheet of four separate items in two rows. Row 1, left to right: a colourful kite with a long tail; a small house with a blue roof, like the houses on the attached map. "
    f"Row 2, left to right: a small cut-out corner of a kitchen (a stove, a sink, a cupboard and a table with cups, shown like a little diorama); "
    f"a small cut-out corner of a bedroom (a bed with a pillow and blanket, a bedside lamp and a rug, shown like a little diorama). {CUT} {STYLE} {NOTEXT}")
add('list_butylka', 'бутылка с запиской в каждом месте, свиток, подсказки на карте, дерево в лесу', 'карта',
    f"A sheet of eight separate items in two rows. Row 1, left to right: a glass bottle lying on its side with a rolled paper note inside and a cork in its neck; "
    f"the same bottle without the cork (open); the cork alone; the rolled paper note tied with a red string. "
    f"Row 2, left to right: a big open blank parchment scroll, completely empty; a small house with a blue roof; a round green tree; "
    f"a goldfish in a round glass fish bowl. {CUT} {STYLE} {NOTEXT}")
add('list_transport', 'город: транспорт', 'город',
    f"A sheet of three separate vehicles in one row, all seen from the side and facing right. Left to right: a red town bus with windows; "
    f"a small yellow car; a green bicycle (nobody on it). {CUT} {STYLE} {NOTEXT}")
add('list_malchiki', 'город: Том и два похожих мальчика (ищем на слух)', 'город',
    f"A row of three separate children side by side on one image, evenly spaced, with wide empty gaps between them, each a full figure from head to feet. "
    f"Each child is building a small snowman, and his own small snowman stands right next to him. "
    f"Left: a boy in a red woolly hat and a green winter jacket. Middle: a boy in a green woolly hat and a red winter jacket. "
    f"Right: a boy in a red woolly hat and a blue winter jacket. All three wear the same brown trousers and boots, have the same age and the same happy face, "
    f"in the style of the children in the attached town picture. {CUT} {STYLE} {NOTEXT}")
add('list_sunduk', 'сокровище: сундук и монеты', 'карта',
    f"A sheet of three separate items in one row. Left to right: a closed wooden treasure chest with gold metal corners and a lock; "
    f"the same treasure chest wide open, full of shining gold coins; one single big shiny gold coin. {CUT} {STYLE} {NOTEXT}")
add('list_drakosha', 'дом волшебника: дракончик сидит и дышит огнём', 'дракончик (наш герой)',
    f"Draw exactly this purple dragon from the attached picture — the same face, colours, horns and wings — in two separate poses side by side, with a wide empty gap between them. "
    f"Left: the dragon sitting on the floor, smiling. Right: the same dragon standing and breathing a small puff of orange fire, happy. "
    f"Keep his cartoon look. {CUT} {NOTEXT}")

# ── квиз в лесу ──
add('q2_football', 'квиз 2: I play football on Mondays', 'карта',
    f"A boy in a football kit kicking a black-and-white football on a green field in a park. Only one ball, no other sports. {CARD} {STYLE} {NOTEXT}")
add('q3_monsters', 'квиз 3: There are three monsters on the sofa', 'карта',
    f"Exactly three cute friendly monsters (pink, green and orange) sitting together on a big sofa in a cosy living room. "
    f"No bed in the picture. Exactly three monsters, no more. {CARD} {STYLE} {NOTEXT}")
add('q4_shorts', 'квиз 4: They are wearing shorts and T-shirts', 'карта',
    f"A boy and a girl standing side by side on a sunny day, both wearing shorts and T-shirts. No dresses, no skirts, no jackets, no sweaters. {CARD} {STYLE} {NOTEXT}")
add('q5_game', 'квиз 5: Are they playing a game now?', 'карта',
    f"Three children sitting around a table playing a board game with dice and coloured pieces, laughing. {CARD} {STYLE} {NOTEXT}")
add('q6_monster', 'квиз 6: The blue monster has got three legs and one eye', 'карта',
    f"One cute friendly blue monster standing: exactly three legs, exactly one big eye, one head, two arms with five fingers on each hand. "
    f"Count carefully: three legs, one eye. {CARD} {STYLE} {NOTEXT}")
add('q7_getup', 'квиз 7: She gets up at 8 o\'clock (стрелки часов дорисуем сами)', 'карта',
    f"A girl waking up and stretching in her bed in the morning, sun in the window. A big round alarm clock on the bedside table, "
    f"its face completely blank: no hands, no numbers. {CARD} {STYLE} {NOTEXT}")
add('q8_bed', 'квиз 8: He doesn\'t go to bed at 8 o\'clock (часы — на 10, дорисуем сами)', 'карта',
    f"A boy in pyjamas getting into his bed at night, a dark window with the moon and stars. A big round clock on the wall, "
    f"its face completely blank: no hands, no numbers. {CARD} {STYLE} {NOTEXT}")
add('q9_playground', 'квиз 9: It\'s a playground + дракончик (подсказка)', 'дракончик (наш герой)',
    f"A colourful playground with a slide, swings, a sandbox and a climbing frame, in the style of the attached map. "
    f"The purple dragon from the attached dragon picture (exactly his face, colours, horns and wings) is happily sliding down the slide. "
    f"No hospital, no swimming pool. {CARD} {NOTEXT}")
add('q10_face', 'квиз 10 (новый): лицо — She has got blue eyes and a small nose', 'карта',
    f"A close-up portrait of a smiling girl's face: big blue eyes, a small nose, a big happy smile, small ears, long red hair. "
    f"The face is large and clear, from the top of the head to the chin. {CARD} {STYLE} {NOTEXT}")

REF = {'карта': 'karta_dlya_chatgpt.png', 'город': 'gorod_dlya_chatgpt.png', 'дракончик (наш герой)': 'drakosha_dlya_chatgpt.png'}
out = ['# ВУ 7–9 — промпты на картинки (03.12.2026)', '',
       'Генерирует Анна в ChatGPT, к каждому промпту прикладывается образец из `builds/mvu_79_splat/obrazcy/` (указан у промпта).',
       'Торт ×19 для вопроса 1 и стрелки часов в вопросах 7 и 8 собираем сами. Карта — из презентации, как есть.', '']
for i, (n, w, r, t) in enumerate(P, 1):
    out += [f'## {i}. `{n}` — {w}', f'Приложить: **{REF[r]}**', '', '```', t, '```', '']
open(os.path.join(os.path.dirname(__file__), 'prompty.md'), 'w').write('\n'.join(out))
print(len(P), 'промптов')
