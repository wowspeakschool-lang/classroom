# -*- coding: utf-8 -*-
"""Промпты на картинки для карточек лексики GG3, юниты 2-8 (ДЗ 1 и ДЗ 3 юнита 2).

Стиль Go Getter по решению Анны 26.11.2026: полуреалистичный 3D, подростковые
пропорции, ЯРКИЕ цвета (не блёклые), фон прозрачный (решение того же дня).
Запуск: python3 -I builds/gg3/kartinki/promty_u2u8.py > builds/gg3/kartinki/promty_u2u8.md
"""

STYLE = ("Semi-realistic 3D render, natural proportions, detailed materials, bright cheerful "
         "colours, warm sunny lighting, not a cartoon, no exaggerated features.")
STYLE_TEEN = ("Semi-realistic 3D render, realistic teenage proportions, natural small eyes, "
              "detailed fabric and hair, bright cheerful colours, colourful clothes, warm sunny "
              "lighting, not a cartoon, no exaggerated features.")
NOBG = ("Transparent background, no background at all, cut-out PNG with alpha channel, no floor, "
        "no wall, no shadow on the ground.")
FRAME_OBJ = ("The object complete and entirely inside the frame, nothing cropped, wide empty margin "
             "on all four sides, the object in the middle of a large square image.")
FRAME_TEEN = ("Full figure from head to feet completely inside the frame, nothing cropped, wide empty "
              "margin on all four sides, the character small in the middle of a large square image.")
FRAME_SHEET = ("Wide empty gaps between the items, every item complete and not touching any other item "
               "or the edge of the image.")
NOTEXT = "No text, no letters, no labels, no numbers, no logos."

OBJ = lambda s: f"{s} {STYLE} {NOBG} {FRAME_OBJ} {NOTEXT}"
TEEN = lambda s: f"{s} {STYLE_TEEN} {NOBG} {FRAME_TEEN} {NOTEXT}"
SHEET = lambda s: f"{s} {STYLE} {NOBG} {FRAME_SHEET} {NOTEXT}"
SCENE = lambda s: (f"{s} {STYLE} Plain flat pure white background around the scene, no frame, "
                   f"no border. {FRAME_OBJ} {NOTEXT}")

UNITS = [
 ("Юнит 2 · Shopping — ДЗ 1, карточки «в магазине»", [
  ("gg3/u2/shop_objects_sheet (резать на 8: shopping list, shopping trolley, shopping basket, "
   "shopping bag, card, cash, change, receipt)", SHEET(
   "Two rows of four separate shopping objects on one sheet. Row 1, left to right: a small paper "
   "notepad with a few faint wavy grey pencil strokes instead of writing, a metal supermarket "
   "trolley seen at an angle, a red plastic hand-held shopping basket, a brown paper grocery bag "
   "with a baguette and vegetables sticking out of the top. Row 2, left to right: a blue plastic "
   "bank card with a gold chip and no writing on it, a neat fan of three green banknotes with "
   "faint patterns and no numbers, a small pile of shiny silver and gold coins, a long narrow "
   "white till receipt with a few faint wavy grey lines instead of writing.")),
  ("gg3/u2/cashier", TEEN(
   "A friendly young shop assistant in a green apron standing behind a supermarket checkout till, "
   "one hand on the till and the other holding a shopping item.")),
  ("gg3/u2/queue", TEEN(
   "Three people of different ages standing one behind another in a neat queue at a shop checkout, "
   "each holding a basket or a bag, seen from the side.")),
 ]),
 ("Юнит 2 · Shopping — ДЗ 3, карточки «виды магазинов»", [
  ("gg3/u2/shops_sheet (резать на 9: baker's, bookshop, chemist's, clothes shop, department store, "
   "greengrocer's, newsagent's, shoe shop, sports shop)", SHEET(
   "A 3 by 3 grid of nine separate small shop fronts, each with a blank empty sign board above the "
   "window and goods clearly visible in the window. Row 1, left to right: a bakery with bread and "
   "cakes in the window, a bookshop with stacks of books in the window, a chemist's with a green "
   "cross and medicine boxes in the window. Row 2, left to right: a clothes shop with two dressed "
   "mannequins in the window, a tall four-storey department store with many big windows and a "
   "revolving door, a greengrocer's with crates of fruit and vegetables outside. Row 3, left to "
   "right: a newsagent's with magazines and newspapers on a rack outside, a shoe shop with shoes "
   "on shelves in the window, a sports shop with a football, trainers and a tennis racket in the "
   "window.")),
 ]),
 ("Юнит 3 · Going on holiday — ДЗ 1, карточки «что делают на отдыхе»", [
  ("gg3/u3/go_to_the_beach", TEEN("A teenage girl in a swimming costume and a sun hat standing on sand "
   "at the edge of the sea, a rolled beach towel under her arm.")),
  ("gg3/u3/go_cycling", TEEN("A teenage boy in a helmet riding a bicycle along a path, seen from the side.")),
  ("gg3/u3/go_snorkelling", TEEN("A teenager wearing a diving mask and a snorkel, standing waist-deep in "
   "clear shallow blue water, looking at the camera.")),
  ("gg3/u3/go_hiking", TEEN("A teenage boy with a big rucksack and walking boots climbing a stony "
   "mountain path, a walking pole in one hand.")),
  ("gg3/u3/go_camping", TEEN("A teenage girl putting up a small green dome tent on grass, holding one "
   "tent pole.")),
  ("gg3/u3/go_on_a_boat_trip", TEEN("A teenage boy in an orange life jacket standing on the deck of a "
   "small white motorboat, holding the rail.")),
  ("gg3/u3/go_on_a_day_trip", TEEN("Two teenagers with small daypacks stepping down from the open door "
   "of a blue coach, smiling.")),
  ("gg3/u3/go_on_a_guided_tour", TEEN("A tour guide holding up a small plain flag on a stick and two "
   "teenagers standing close, listening to her.")),
  ("gg3/u3/explore_the_area", TEEN("A teenage girl holding an open paper map in both hands and looking "
   "up and around at a narrow old street corner.")),
  ("gg3/u3/try_the_local_food", TEEN("A teenage boy sitting at a small outdoor cafe table, tasting a "
   "colourful dish from a plate with a fork, looking pleased.")),
  ("gg3/u3/go_sightseeing", TEEN("A teenage girl holding up a camera and photographing a tall stone "
   "monument that stands behind her.")),
  ("gg3/u3/get_bored", TEEN("A teenage boy slumped sideways in an armchair, chin resting on his hand, "
   "a bored unhappy face, legs stretched out.")),
 ]),
 ("Юнит 4 · Useful things — ДЗ 1, карточки «техника»", [
  ("gg3/u4/gadgets_sheet_a (резать на 8: smart TV, remote control, games console, DVD player, "
   "microwave oven, electric toothbrush, hairdryer, blender)", SHEET(
   "Two rows of four separate household electronic objects on one sheet. Row 1, left to right: a "
   "large flat-screen television on a small stand with a colourful blank screen, a black TV remote "
   "control with grey buttons seen from above, a white games console box lying flat with one "
   "wireless controller next to it, a slim black DVD player with an open disc tray. Row 2, left to "
   "right: a white microwave oven with a glass door and the door closed, a white and blue electric "
   "toothbrush standing upright in its charging base, a pink hairdryer seen from the side, a glass "
   "blender jug on a red motor base.")),
  ("gg3/u4/gadgets_sheet_b (резать на 7: toaster, USB stick, portable charger, battery, touch screen, "
   "app, ringtone)", SHEET(
   "Two rows of separate small electronic objects on one sheet, four items in the first row and "
   "three in the second. Row 1, left to right: a shiny silver two-slice toaster with two slices of "
   "bread popping up, a small blue USB memory stick with the metal connector showing, a flat white "
   "portable power bank with a short white charging cable coiled beside it, two silver AA batteries "
   "lying side by side. Row 2, left to right: a tablet lying flat with a bright blue blank screen "
   "and a finger touching the middle of the screen, a smartphone standing upright showing one "
   "single large rounded-square colourful icon with a simple white camera picture inside it on the "
   "screen, a smartphone standing upright with three curved sound waves and two musical notes "
   "coming out of its top corner.")),
 ]),
 ("Юнит 5 · Health matters — ДЗ 1, карточки «что болит»", [
  ("gg3/u5/a_cold", TEEN("A teenage girl with a red nose and a woolly scarf round her neck, holding a "
   "box of paper tissues, looking unwell.")),
  ("gg3/u5/a_cough", TEEN("A teenage boy coughing, his fist held in front of his open mouth, eyes "
   "screwed shut, his other hand on his chest.")),
  ("gg3/u5/a_headache", TEEN("A teenage girl pressing both hands to her temples, eyes closed, frowning "
   "with pain.")),
  ("gg3/u5/a_blocked_nose", TEEN("A teenage boy pinching his nose shut with finger and thumb, mouth "
   "open to breathe, unhappy face.")),
  ("gg3/u5/a_runny_nose", TEEN("A teenage girl wiping her nose with a white paper tissue held in one "
   "hand, a red nose, a sad face.")),
  ("gg3/u5/a_sore_throat", TEEN("A teenage boy holding both hands around his throat, a thick scarf on, "
   "mouth open, face wincing.")),
  ("gg3/u5/a_stomachache", TEEN("A teenage girl bending forward slightly and holding both hands flat on "
   "her stomach, eyes closed in pain.")),
  ("gg3/u5/a_temperature", TEEN("A teenage boy standing with a white thermometer held in his mouth, "
   "flushed red cheeks, a damp flannel on his forehead.")),
  ("gg3/u5/earache", TEEN("A teenage girl pressing the palm of one hand hard against her ear, head "
   "tilted to that side, face wincing.")),
  ("gg3/u5/toothache", TEEN("A teenage boy pressing one hand against his cheek near the jaw, one eye "
   "screwed shut with pain.")),
  ("gg3/u5/the_flu", TEEN("A teenage girl lying in bed under a thick blue duvet with only her head and "
   "shoulders showing, holding a steaming mug, looking very weak.")),
  ("gg3/u5/to_sneeze", TEEN("A teenage boy in the middle of a big sneeze, head thrown back, eyes shut, "
   "a paper tissue held in both hands in front of his face.")),
  ("gg3/u5/i_feel_terrible", TEEN("A teenage girl sitting on the edge of a bed, shoulders drooping, one "
   "hand on her forehead, looking miserable.")),
 ]),
 ("Юнит 6 · Cooking and eating — ДЗ 1, карточки «готовим»", [
  ("gg3/u6/peel", OBJ("A pair of hands peeling a potato with a metal vegetable peeler over a wooden "
   "board, long strips of peel falling.")),
  ("gg3/u6/chop", OBJ("A pair of hands chopping a carrot into thick chunks with a large kitchen knife on "
   "a wooden board, several chunks already cut.")),
  ("gg3/u6/slice", OBJ("A pair of hands cutting a cucumber into thin round slices with a knife on a "
   "wooden board, a neat row of thin slices beside it.")),
  ("gg3/u6/add", OBJ("A hand tipping a wooden spoonful of salt into a metal cooking pot, the grains "
   "falling in mid-air.")),
  ("gg3/u6/mix", OBJ("A hand stirring thick pale cake batter in a large white ceramic bowl with a "
   "wooden spoon, the batter swirling.")),
  ("gg3/u6/beat", OBJ("A hand beating two eggs in a glass bowl with a metal balloon whisk, pale yellow "
   "froth rising.")),
  ("gg3/u6/bake", OBJ("Two hands in red oven gloves holding a metal baking tray of golden muffins just "
   "taken out of an oven, with faint steam.")),
  ("gg3/u6/boil", OBJ("A metal cooking pot of bubbling boiling water on a black hob ring, white steam "
   "rising from it.")),
  ("gg3/u6/fry", OBJ("One egg frying in a black non-stick frying pan on a hob, the white set and the "
   "yolk bright yellow.")),
  ("gg3/u6/roast", OBJ("A golden roast chicken surrounded by roast potatoes and carrots in a metal oven "
   "tray, seen from above at an angle.")),
  ("gg3/u6/cookware_sheet (резать на 4: a pot, a frying pan, a cake tin, a bowl)", SHEET(
   "Four separate pieces of empty kitchenware in one row on one sheet, left to right: a deep metal "
   "cooking pot with two side handles and a lid on, a black non-stick frying pan with a long handle "
   "seen at an angle, a round metal cake tin seen at an angle, a large white ceramic mixing bowl.")),
 ]),
 ("Юнит 7 · Where I live — ДЗ 1, карточки «где живут» (пять первых — на белом фоне, это сцены)", [
  ("gg3/u7/city", SCENE("A compact view of a big modern city: tall glass skyscrapers, a wide busy "
   "street with cars and a bus, traffic lights and a few people on the pavement.")),
  ("gg3/u7/town", SCENE("A compact view of a small town: a short row of two-storey brick buildings with "
   "shops on the ground floor, a church tower behind, a few parked cars on a quiet street.")),
  ("gg3/u7/village", SCENE("A compact view of a tiny village: five small cottages with tiled roofs "
   "around a green, a narrow country lane, trees and a low stone wall.")),
  ("gg3/u7/the_country", SCENE("A compact view of open countryside: green fields with hedges, a few "
   "sheep, rolling hills and one farmhouse in the distance, no town.")),
  ("gg3/u7/island", SCENE("A compact view of a small green island in blue sea seen from a little above: "
   "a sandy beach all round, palm trees and low hills in the middle.")),
  ("gg3/u7/houses_sheet (резать на 5: a cottage, a detached house, a semi-detached house, a terraced "
   "house, a block of flats)", SHEET(
   "Five separate buildings in one row on one sheet, left to right: a small old stone cottage with a "
   "thatched roof and flowers by the door, one modern two-storey house standing completely alone "
   "with its own garden all round, a pair of identical houses joined together down the middle by one "
   "shared wall, a long row of six identical narrow houses all joined side by side, a tall nine-"
   "storey block of flats with rows of balconies.")),
  ("gg3/u7/a_flat", OBJ("A cutaway view of one flat on one floor: a small living room with a sofa and a "
   "television, a kitchen corner and a door to a bedroom, the outside walls cut open like a doll's "
   "house, no other floors.")),
  ("gg3/u7/an_attic", OBJ("A cutaway view of an attic room right under a sloping tiled roof: bare wooden "
   "beams, one small skylight window, a few cardboard boxes and an old suitcase on the floor.")),
  ("gg3/u7/a_balcony", OBJ("One small balcony on the outside wall of a block of flats: a metal railing, "
   "two pots of red flowers, a folding chair and a glass door behind it.")),
  ("gg3/u7/a_lift", OBJ("A lift inside a building with its metal doors standing wide open, a lit button "
   "panel with plain round buttons and no numbers, a mirror at the back.")),
  ("gg3/u7/stairs", OBJ("An indoor flight of about ten stairs going up and turning at a landing, with a "
   "wooden handrail along the wall.")),
 ]),
 ("Юнит 8 · A happy life — ДЗ 1, карточки «мечты и планы»", [
  ("gg3/u8/be_rich", TEEN("A teenage boy in a smart suit standing proudly beside a tall pile of gold "
   "coins, holding a fan of plain banknotes in one hand, big happy smile.")),
  ("gg3/u8/be_famous", TEEN("A teenage girl in a long red dress waving from a red carpet, with three "
   "bright camera flashes and two held-out microphones in front of her.")),
  ("gg3/u8/be_a_doctor", TEEN("A teenage girl in a white doctor's coat with a stethoscope round her "
   "neck, holding a clipboard, smiling confidently.")),
  ("gg3/u8/be_an_astronaut", TEEN("A teenage boy in a white spacesuit holding his round helmet under "
   "one arm, standing proudly.")),
  ("gg3/u8/have_my_own_business", TEEN("A teenage girl in an apron standing behind the counter of her own "
   "small cafe, arms folded, a coffee machine and cakes behind her.")),
  ("gg3/u8/have_an_interesting_job", TEEN("A teenage boy dressed as a wildlife photographer: khaki shirt, "
   "a big camera with a long lens in his hands and binoculars round his neck.")),
  ("gg3/u8/have_a_big_family", TEEN("A group of six family members of different ages standing close "
   "together in a row and smiling: two grandparents, two parents and two children.")),
  ("gg3/u8/have_good_health", TEEN("A teenage boy in bright sportswear running, strong and full of "
   "energy, a big happy smile.")),
  ("gg3/u8/learn_a_foreign_language", TEEN("A teenage girl wearing headphones, holding an open book and "
   "speaking, with two small plain coloured flags on sticks standing on the desk beside her.")),
  ("gg3/u8/learn_to_drive", TEEN("A teenage boy sitting in a car driving seat, both hands on the steering "
   "wheel, seen from the front through the windscreen opening, a seatbelt on.")),
  ("gg3/u8/live_abroad", TEEN("A teenage girl pulling a wheeled suitcase and holding a small plain "
   "booklet passport, standing in front of a big airport window with an aeroplane behind it.")),
  ("gg3/u8/live_on_my_own", TEEN("A teenage boy standing in the middle of his own small studio flat "
   "holding up a door key in one hand and a mug in the other, a bed and a kitchen corner behind him.")),
 ]),
]

print("# Промпты на картинки карточек GG3, юниты 2–8\n")
print("Стиль Go Getter: полуреалистичный 3D, подростковые пропорции, яркие цвета.")
print("Фон прозрачный везде, кроме пяти сцен юнита 7 (city/town/village/country/island) —")
print("там белый фон оговорён в самом промпте.\n")
print("Без картинки остаются три карточки: `special offer` и `price` (юнит 2 — нужны цифры)")
print("и `ambition` (юнит 8 — слово абстрактное).\n")
n = 0
for zag, items in UNITS:
    print(f"\n## {zag}\n")
    for name, prompt in items:
        n += 1
        print(f"**{n}. `{name}`**\n")
        print("```")
        print(prompt)
        print("```\n")
print(f"\nВсего промптов: {n}.")
