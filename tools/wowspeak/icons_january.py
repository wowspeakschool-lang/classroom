# -*- coding: utf-8 -*-
HEAD=("TRANSPARENT BACKGROUND — no background at all. Every object is cut out cleanly: "
 "no background scenery, no floor, no table surface, no backdrop, no coloured panel behind "
 "the objects, NO drop shadow and no shadow cast onto the background.\n"
 "{LAY} "
 "Each is one compact object. The drawings must never touch, overlap or be connected — leave "
 "empty space at least the width of a whole drawing between neighbours.\n"
 "No frames, no boxes, no borders, no dividing lines, no panels.\n"
 "ABSOLUTELY NO text, letters, captions or labels anywhere{EXC}.\n"
 "The {COUNT} objects are: {OBJ}.\n")
S1012=("Style: friendly 2D educational cartoon illustration for children aged 10-12 — clean "
 "confident dark outlines around every shape, bright but not acid colours, simple readable forms, "
 "flat colour with light soft shading inside the outline. Modern and tidy, never babyish. "
 "NOT a 3D render, NOT glossy plastic, NOT photographic.")
S13=("Style: polished stylised 3D render for teenagers — real object proportions and believable "
 "materials, crisp modelling and fine detail, soft studio lighting with clean highlights. Colours "
 "stay BRIGHT and SATURATED — absolutely no muted, beige, brown, grey or washed-out palette. "
 "NO cartoon faces or eyes on objects, NO toy-like puffy rounded shapes, nothing cute or babyish, "
 "never flat vector, never a 2D outline cartoon. A high-quality modern product render, not a toy.")
SHEETS=[
("Would you live on Mars? — 10-12","1012","",["a red planet with craters and dusty surface","a white and red rocket lifting off with a flame underneath","a white astronaut spacesuit with a gold visor, standing upright","a breathing mask with a short hose and a small green air cylinder","a small six-wheeled exploration rover with a camera mast","the planet Earth as a blue and green globe"]),
("Would you live on Mars? — 13+","13","",["a red planet with craters and dusty surface","a white and red rocket lifting off with a flame underneath","a white astronaut spacesuit with a gold visor, standing upright","a metal oxygen cylinder with a valve and a coiled hose","a modular space habitat dome with solar panels on both sides","the planet Earth as a blue and green globe"]),
("Lucky and unlucky things — 10-12","1012"," except the two digits named below",["a black cat walking with its tail up","an open wooden step ladder","a hand mirror with cracked, broken glass","a bright green four-leaf clover","a metal horseshoe hanging from a nail","a wooden door with the metal numerals 13 fixed on it"]),
("Lucky and unlucky things — 13+","13"," except the two digits named below",["a black cat walking with its tail up","a hand mirror with cracked, broken glass","a bright green four-leaf clover","a metal horseshoe hanging from a nail","an open umbrella standing upright on its handle","a wooden door with the metal numerals 13 fixed on it"]),
("Cats vs dogs — 10-12","1012","",["a ginger cat sitting with its tail curled round its paws","a golden retriever dog sitting and looking ahead","a pet bowl filled with dry food, with a few pieces beside it","a red dog lead with a clip, coiled neatly","a pet grooming brush with soft bristles","a rubber bone-shaped dog toy"]),
("Cats vs dogs — 13+","13","",["a ginger cat sitting with its tail curled round its paws","a golden retriever dog sitting and looking ahead","a pet bowl filled with dry food","a red dog lead with a clip, coiled neatly","a stethoscope lying beside a small paw-print tag","a blue pet collar with a round name tag"]),
("Dinner with three famous guests — 10-12","1012","",["an invitation card half out of a cream envelope","a place setting: a plate with a folded napkin and a small blank place card standing on it","a round dining table laid for three, with plates, glasses and two candles","a speech bubble with a large question mark inside it","an open notebook page with a handwritten signature scribble and a pen on it","a folded restaurant menu card standing open"]),
("Dinner with three famous guests — 13+","13","",["an invitation card half out of a cream envelope","a place setting: a plate with a folded napkin and a small blank place card standing on it","a round dining table laid for three, with plates, glasses and two candles","a speech bubble with a large question mark inside it","an open notebook page with a handwritten signature scribble and a pen on it","a dining chair pulled out from under a table"]),
("My favourite trainers — 10-12","1012","",["a pair of white trainers side by side","a blank oval clothing logo patch sewn on fabric","a pair of untied shoelaces lying in a loose curl","an open shoebox with tissue paper inside","the rubber sole of a trainer seen from below, with a tread pattern","a soft cushioned insole bending slightly"]),
("My favourite trainers — 13+","13","",["a pair of white trainers side by side","a blank oval clothing logo patch sewn on fabric","a pair of untied shoelaces lying in a loose curl","an open shoebox with tissue paper inside","the rubber sole of a trainer seen from below, with a tread pattern","a trainer's heel seen from behind, with a thick cushioned heel unit"]),
("Online school vs real school — 10-12","1012","",["an open laptop showing a blank bright screen","a small round webcam on a stand","a desk at home: a small table with a chair, a mug and a notebook","a classroom desk with a chair and a school bag hanging on it","three school children standing together with backpacks","a pair of over-ear headphones"]),
("Online school vs real school — 13+","13","",["an open laptop showing a blank bright screen","a small round webcam on a stand","a desk at home: a small table with a chair, a mug and a notebook","a classroom desk with a chair and a school bag hanging on it","a microphone icon shape with a diagonal line through it, like a mute button","a pair of over-ear headphones"]),
("Small things to help the planet — 10-12","1012","",["a green rubbish bin with the lid closed","a clear plastic drinks bottle","a crumpled plastic shopping bag","a wall light switch in the off position","a running tap with a few drops of water","a bicycle seen from the side"]),
("Small things to help the planet — 13+","13","",["a blue recycling bin with the three-arrow recycling symbol on it","a clear plastic drinks bottle","a cloth tote bag with handles","a wall light switch in the off position","a running tap with a few drops of water","two paper drinking straws lying side by side"]),
("At the doctor's — 10-12","1012","",["a friendly doctor in a white coat with a stethoscope round the neck","a throat with a red sore area, shown as a simple head-and-neck cross-section","a person holding their head with both hands, eyes shut","a thermometer showing a high red line","a blister pack of pills beside a small medicine bottle","a person coughing into their elbow"]),
("At the doctor's — 13+","13","",["a friendly doctor in a white coat with a stethoscope round the neck","a throat with a red sore area, shown as a simple head-and-neck cross-section","a person holding their head with both hands, eyes shut","a digital thermometer showing a high reading","a blister pack of pills beside a small medicine bottle","a doctor's prescription slip with handwriting squiggles and a stamp"]),
("At the shop: it doesn't fit — 10-12","1012","",["a white clothing size label with a blank square where the letter would be","a shop receipt curling at the bottom","banknotes and a few coins stacked together","a paper shopping bag with rope handles","a delivery van seen from the side","a sealed cardboard parcel with brown tape"]),
("At the shop: it doesn't fit — 13+","13","",["a sealed cardboard parcel with brown tape","a delivery van seen from the side","a folded jumper with a plastic tag still attached","a shop receipt curling at the bottom","two arrows curving in a circle, one going out and one coming back","three people standing one behind another in a line"]),
("Buying train tickets — 10-12","1012","",["a card train ticket with a punched notch","a passenger train seen from the front","a station platform edge with a yellow safety line and a bench","a station building with a big clock on the front","a departure board with blank rows","a numbered train seat with a headrest"]),
("Buying train tickets — 13+","13","",["a card train ticket with a punched notch","a station platform edge with a yellow safety line and a bench","a station building with a big clock on the front","two card tickets held together with a paper clip","one single card ticket standing alone","a train seat with a small blank number plate on the headrest"]),
("Something I collect — 10-12","1012","",["a round enamel badge with a pin","a shiny sticker with a star shape","a stack of gold and silver coins","a wooden shelf with small objects lined up on it","a collector's album open, with empty slots inside","a small cardboard storage box with the lid off"]),
("Something I collect — 13+","13","",["a glass display cabinet with small objects inside","a stack of postcards tied with string","a stack of gold and silver coins","a wooden shelf with small objects lined up on it","a ring binder album lying open with clear pockets","a bunch of small keyrings on a ring"]),
("Dream gadgets: what are they? — 10-12","1012","",["a smart watch with a blank round screen","a TV remote control with coloured buttons","a flat tablet screen, blank and bright","a single large round push button","a rechargeable battery cell","a charging plug with a coiled cable"]),
("Dream gadgets: what are they? — 13+","13","",["a pair of smart glasses with a thin frame","a slim remote control with few buttons","a tablet touchscreen with a finger tapping it","a single large round push button","a rechargeable battery cell","a charging plug with a coiled cable"]),
("Buildings & Architecture — 10-12","1012","",["a small town house seen from the front","a tiled pitched roof section","a tall round stone tower","a single window with a frame and a sill","a wooden front door with a handle","a straight flight of stairs seen from the side"]),
("Buildings & Architecture — 13+","13","",["a modern glass office building","a tiled pitched roof section","a tall round stone tower","a balcony with a railing sticking out from a wall","an arched stone bridge over nothing","a round glass dome on a flat base"]),
]
# Имя файла иконки для каждого предмета листа, в том же порядке.
# Держим рядом с промптом: раньше промпт и список слов расходились,
# и предмет на листе переставал отвечать слову на карточке.
NAMES={
 1:('mars/1012',   ['red planet','rocket','spacesuit','oxygen','robot','Earth']),
 2:('mars/13',     ['red planet','rocket','spacesuit','oxygen tank','space station','Earth']),
 3:('lucky/1012',  ['black cat','ladder','mirror','clover','horseshoe','number 13']),
 4:('lucky/13',    ['black cat','mirror','clover','horseshoe','umbrella','number 13']),
 5:('cats/1012',   ['cat','dog','food','lead','brush','toy']),
 6:('cats/13',     ['cat','dog','bowl','lead','vet','collar']),
 7:('dinner/1012', ['invitation','place card','dinner table','question','autograph','menu']),
 8:('dinner/13',   ['invitation','place card','dinner table','question','autograph','empty chair']),
 9:('trainers/1012',['trainers','logo','laces','shoebox','sole','insole']),
10:('trainers/13', ['trainers','logo','laces','shoebox','sole','heel']),
11:('online/1012', ['laptop','webcam','desk at home','school desk','classmates','headphones']),
12:('online/13',   ['laptop','webcam','desk at home','school desk','mute','headphones']),
13:('planet/1012', ['bin','bottle','plastic bag','light switch','tap','bike']),
14:('planet/13',   ['recycling bin','bottle','tote bag','light switch','tap','paper straw']),
15:('doctor/1012', ['doctor','sore throat','headache','temperature','medicine','cough']),
16:('doctor/13',   ['doctor','sore throat','headache','temperature','medicine','prescription']),
17:('shop/1012',   ['size','receipt','money','bag','delivery','parcel']),
18:('shop/13',     ['parcel','delivery','item','receipt','exchange','queue']),
19:('train/1012',  ['ticket','train','platform','station','timetable','seat']),
20:('train/13',    ['ticket','platform','station','timetable','luggage','seat number']),
21:('collect/1012',['badge','sticker','coin','collection','album','box']),
22:('collect/13',  ['display case','postcard','coin','shelf','album','keyring']),
23:('gadgets/1012',['smart watch','remote','tablet','button','battery','charger']),
24:('gadgets/13',  ['smart glasses','remote','touchscreen','button','battery','charger']),
25:('buildings/1012',['house','roof','tower','window','door','stairs']),
26:('buildings/13',['office block','roof','tower','balcony','bridge','dome']),
}

# Доделки к январю: предметы, у которых запрет на текст стёр признак, по
# которому слово узнаётся (пустая нашивка вместо лого, пустая табличка вместо
# номера места), и «пустой стул», у которого в кадре оказался ещё и стол.
FIX_SHEETS=[
("Доделка к январю — стиль 10-12","1012"," except the digits named below",
 ["an oval clothing logo patch sewn on fabric, with a simple abstract embroidered mark in the middle of it - a curved swoosh shape, no letters",
  "a railway departure board: a dark board with a lit canopy over it and five rows, each row showing only a clock time such as 06:40, 07:15, 08:05, 09:30, 10:20 and nothing else"]),
("Доделка к январю — стиль 13+","13"," except the digits named below",
 ["an oval clothing logo patch sewn on fabric, with a simple abstract embroidered mark in the middle of it - a curved swoosh shape, no letters",
  "a train seat seen from the front, with a small metal plate on the headrest carrying the large number 14 and nothing else",
  "a single dining chair standing completely alone, seen from the side, with nothing else in the picture - no table, no plate, no cloth",
  "a railway departure board: a dark board with a lit canopy over it and five rows, each row showing only a clock time such as 06:40, 07:15, 08:05, 09:30, 10:20 and nothing else"]),
]
FIX_NAMES={0:[('trainers/1012','logo'),('train/1012','timetable')],
           1:[('trainers/13','logo'),('train/13','seat number'),
              ('dinner/13','empty chair'),('train/13','timetable')]}

WORDS={1:'one',2:'two',3:'three',4:'four',5:'five',6:'six'}
LAYOUT={1:'One object on a sheet of its own, complete and not touching the edge.',
        2:'Two separate objects on one sheet, side by side, far apart from each other.',
        3:'Three separate objects on one sheet, in a row, far apart from each other.',
        4:'Four separate objects on one sheet, laid out in two rows of two, far apart from each other.',
        5:'Five separate objects on one sheet, spread out, far apart from each other.',
        6:'Six separate objects on one sheet, laid out in two rows of three, far apart from each other.'}

def one(name,age,exc,objs):
    body=(HEAD.replace('{EXC}',exc)
              .replace('{LAY}',LAYOUT[len(objs)])
              .replace('{COUNT}',WORDS[len(objs)])
              .replace('{OBJ}','; '.join(f'{k+1}) {o}' for k,o in enumerate(objs))))
    return name, body+(S1012 if age=='1012' else S13)

def render(sheets=None):
    return [(i,)+one(*sh) for i,sh in enumerate(sheets or SHEETS,1)]
if __name__=='__main__':
    import sys
    sheets=FIX_SHEETS if '--fix' in sys.argv else None
    for i,name,txt in render(sheets):
        print(f'### {i}. {name}'); print(txt); print()
