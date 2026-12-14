import re, os, shutil, html, zipfile, sys
SP = '/tmp/claude-0/-home-user/f0727a63-a3a7-5a1f-9a99-d2e381e6c3e3/scratchpad'
OB = SP + '/splat_obrazcy'
O46 = '/home/user/classroom/builds/mvu_46/obrazcy'
t = open(SP + '/splat_prompty_v1.md').read()
OLD = {int(m.group(1)): (m.group(2).strip(), m.group(4)) for m in re.finditer(r'\*\*(\d+)\. ([^*]+)\*\*([^\n]*)\n```\n(.*?)\n```', t, re.S)}
lay = {int(f[:2]): f for f in os.listdir(OB) if f[:2].isdigit() and f[:2] != '00'}

TAIL = ("Soft fluffy 3D animated film style exactly like the first attached image: plush textures, rounded friendly shapes, "
        "bright clean colours, warm soft light, made for young children. Transparent background, no background at all, "
        "cut-out PNG with alpha channel, no floor, no wall, no shadow on the ground. No text, no letters, no numbers, no logos.")
def row(n, items, who='objects'):
    k = len(items)
    lay_ = {2: 'side by side', 3: 'in a row of three', 4: 'in a row of four'}.get(k, f'in two rows')
    return (f"{['','One','Two','Three','Four','Five','Six','Seven','Eight'][k]} separate {who} on one image {lay_}, evenly spaced, "
            "with wide empty gaps between them, every item complete and not touching any other item or the edge. ")
DRAGON = ("the cute purple baby dragon from the attached reference picture of him — same design exactly: purple body, "
          "pale yellow belly, little yellow horns, small orange wings, a tiny orange flame on the tip of his tail, big friendly eyes")
GRANNY = ("the purple granny dragon from the attached reference picture of her — same design exactly: purple skin, "
          "yellow polka-dot headscarf, red coat with white buttons, a black walking stick, kind old face")

NEW = {
 31: ('Дракоша — образец (4–6)', ['00', 'drakosha'], [],
      "Redraw the cute purple baby dragon from the second attached image as a character in the soft fluffy 3D style of the first attached image. "
      "Keep his design exactly: purple body, pale yellow belly, little yellow horns, small orange wings, a tiny orange flame on the tip of his tail, "
      "big friendly eyes, two little fangs. One character only, full body from head to tail, standing and facing us, waving one paw, happy smile. " + TAIL),
 32: ('Дракоша: машет, показывает, хлопает (4–6)', ['00', 'r31'], [31],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {DRAGON}. Left: waving hello with one paw. Middle: pointing to the side with one paw. Right: clapping his paws, very happy. " + TAIL),
 33: ('Дракоша: прыгает, бежит, танцует (4–6)', ['00', 'r31'], [31],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {DRAGON}. Left: jumping up high with joy. Middle: running fast to the right. Right: dancing on one foot. " + TAIL),
 34: ('Дракоша: грустит, думает, читает (4–6)', ['00', 'r31'], [31],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {DRAGON}. Left: sad, head down, a small tear. Middle: thinking, paw on chin, looking up. Right: sitting and reading an open book. " + TAIL),
 35: ('Дракоша: летит, плывёт, прыгает с ключом (4–6)', ['00', 'r31'], [31],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {DRAGON}. Left: flying with wings spread wide. Middle: swimming, only his head, arms and the top of his body, side view. Right: jumping up and holding a big key high in one paw. " + TAIL),
 36: ('Дракоша: космонавт и шагает (4–6)', ['00', 'r31'], [31],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {DRAGON}. Left: in a round white astronaut helmet and a white space suit, floating in the air. Middle: the same astronaut dragon waving hello. Right: walking to the right, no helmet. " + TAIL),
 37: ('Бабушка-драконша — образец (4–6)', ['00', 'babushka'], [],
      "Redraw the purple granny dragon from the second attached image as a character in the soft fluffy 3D style of the first attached image. "
      "Keep her design exactly: purple skin, yellow polka-dot headscarf, red coat with white buttons, a black walking stick, kind old face, "
      "a small orange spiky crest on her back and tail. One character only, full body, standing and facing us, smiling. " + TAIL),
 38: ('Бабушка: грустит, плачет, «фу», с ключом (4–6)', ['00', 'r37'], [37],
      row(4, [1,2,3,4], 'poses of the same character') + f"Each pose is {GRANNY}. From left to right: sad and hungry, holding her tummy; crying with big tears; making a disgusted face, «yuck», tongue out and turning away; happy and holding up a red key. " + TAIL),
 39: ('Бабушка ест: просто жуёт, пицца, брокколи (4–6)', ['00', 'r37'], [37],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {GRANNY}, sitting and eating happily. Left: chewing with her mouth full, nothing in her paws. Middle: eating a slice of pizza. Right: eating a piece of broccoli. " + TAIL),
 40: ('Бабушка ест: мороженое, рыба, торт (4–6)', ['00', 'r37'], [37],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {GRANNY}, sitting and eating happily. Left: licking an ice cream cone. Middle: eating a fish. Right: eating a piece of cake. " + TAIL),
 41: ('Бабушка ест: яблоко, банан, морковь (4–6)', ['00', 'r37'], [37],
      row(3, [1,2,3], 'poses of the same character') + f"Each pose is {GRANNY}, sitting and eating happily. Left: eating a red apple. Middle: eating a peeled banana. Right: eating a carrot. " + TAIL),
 42: ('Вещи в комнате (4–6)', ['00'], [],
      "Eight separate objects on one image in two rows of four, evenly spaced, with wide empty gaps between them, every item complete and not touching any other item or the edge. "
      "Row 1, left to right: a brown teddy bear; a small red toy car; a doll in a pink dress; a yellow pencil. Row 2, left to right: a closed school book; a blue T-shirt; a pair of striped socks; a school backpack. " + TAIL),
 43: ('Коробка с мишкой, ящик, тарелка, книга, открытка (4–6)', ['00'], [],
      "Five separate objects on one image in a row, evenly spaced, with wide empty gaps between them, every item complete and not touching any other item or the edge. "
      "Left to right: an open cardboard box with a brown teddy bear sitting inside and looking out; an open wooden toy box, empty; an empty white plate; a closed storybook with a plain blue cover; a postcard with a picture of a planet on it. " + TAIL),
 44: ('Животные (4–6)', ['00'], [],
      "Four separate animals on one image in a row of four, evenly spaced, with wide empty gaps between them, each one complete and not touching any other or the edge. "
      "Left to right: a brown bear standing; a colourful butterfly with open wings; two little green frogs sitting together; two fluffy kittens sitting together. " + TAIL),
 45: ('Птица, звезда, четыре ключа (4–6)', ['00'], [],
      "Six separate objects on one image in two rows of three, evenly spaced, with wide empty gaps between them, every item complete and not touching any other item or the edge. "
      "Row 1, left to right: a small bluebird flying to the left with wings spread, side view; a glowing yellow star; a red key. Row 2, left to right: a blue key; a green key; a yellow key. All four keys have exactly the same shape and size, only the colour is different. " + TAIL),
 46: ('Дети в зимнем парке (4–6)', ['00'], [],
      "Two separate full-body children side by side on one image, evenly spaced, with a wide empty gap between them, each one complete and not touching the edge. "
      "Left: a little boy in a blue helmet, a warm green winter jacket, a scarf and mittens, riding a red bicycle to the right. Right: a little girl in a warm purple winter coat, a hat with a pompom and mittens, happily licking a pink ice cream cone. " + TAIL),
 47: ('Еда (4–6)', ['00'], [],
      "Eight separate food items on one image in two rows of four, evenly spaced, with wide empty gaps between them, every item complete and not touching any other item or the edge. "
      "Row 1, left to right: a whole pizza; a piece of broccoli; an ice cream cone with a pink scoop; a fish. Row 2, left to right: a round cake with a cherry on top; a red apple; a yellow banana; an orange carrot. " + TAIL),
 48: ('Планеты (4–6)', ['00'], [],
      "Five separate planets on one image in a row, evenly spaced, with wide empty gaps between them, each one complete and not touching any other or the edge. "
      "Left to right: a red rocky planet; an icy pale-blue planet; the grey Moon with craters; the planet Earth with blue oceans and green land; a yellow planet with a ring around it. " + TAIL),
 49: ('Вид в иллюминатор (4–6)', ['00', 'illyuminatory'], [],
      "Four separate round golden spaceship portholes on one image in a row of four, evenly spaced, with wide empty gaps between them, each one complete and not touching any other or the edge, like in the second attached image. "
      "Through each round window we see a planet surface close up. Left to right: a red rocky desert with red stones; an icy sea with ice floes; the grey Moon surface with craters; the Earth seen from space, blue and green. " + TAIL),
}
from PIL import Image
def jpg(a, b):
    im = Image.open(a).convert('RGB'); im.thumbnail((1600, 1600)); im.save(b, quality=85)
LESS = lambda n: '4–6' if n <= 8 or n >= 31 else ('7–9' if n <= 17 else '10–12')
items = {}
for n, (ti, pr) in OLD.items():
    att = ['00']; need = []
    m = re.search(r'по промпту (\d+)', '')
    note = {7: 6, 17: 16, 20: 18, 22: 21, 26: 18, 30: 29}
    if n in note: att.append('r%d' % note[n]); need.append(note[n])
    if n in lay and n not in (29, 30): att.append('lay')
    if n == 29: att.append('lay30')
    items[n] = (f'{ti} ({LESS(n)})', att, need, pr)
for n, v in NEW.items(): items[n] = v
assert sorted(items) == list(range(1, 50))

OUT = SP + '/splat_v2/Splat — промпты'
if os.path.exists(OUT): shutil.rmtree(OUT)
os.makedirs(OUT)
rows = []
for n in range(1, 50):
    ti, att, need, pr = items[n]
    fold = f'{n:02d} {ti}'.replace('/', '-')
    d = os.path.join(OUT, fold); os.makedirs(d)
    open(os.path.join(d, 'промпт.txt'), 'w').write(pr + '\n')
    shutil.copy(OB + '/00_stil_splat.webp', os.path.join(d, '00 стиль Splat.webp'))
    pril = ['00 стиль Splat']
    for a in att[1:]:
        if a == 'lay': jpg(os.path.join(OB, lay[n]), os.path.join(d, '01 раскладка.jpg')); pril.append('01 раскладка')
        elif a == 'lay30': jpg(os.path.join(OB, lay[30]), os.path.join(d, '01 образец сейфа.jpg')); pril.append('01 образец сейфа')
        elif a == 'drakosha': shutil.copy(O46 + '/drakosha_dlya_chatgpt.png', os.path.join(d, '01 наш дракоша.png')); pril.append('01 наш дракоша')
        elif a == 'babushka': shutil.copy(O46 + '/babushka_dlya_chatgpt.png', os.path.join(d, '01 наша бабушка.png')); pril.append('01 наша бабушка')
        elif a == 'illyuminatory': shutil.copy('/home/user/classroom/media/mvu_46/obj/porthole_red.webp', os.path.join(d, '01 иллюминатор сейчас.webp')); pril.append('01 иллюминатор сейчас')
        elif a.startswith('r'):
            k = int(a[1:]); fn = f'ПРИЛОЖИТЬ картинку {k:02d} — сначала сделать её.txt'
            open(os.path.join(d, fn), 'w').write(f'К этому промпту приложите ещё готовую картинку {k:02d} (её делаем раньше).\n')
            pril.append(f'готовая картинка {k:02d}')
    rows.append((n, ti, pril, pr))

H = ['<!doctype html><meta charset="utf-8"><title>Splat — промпты</title><style>',
     'body{font:15px/1.45 system-ui,Arial;margin:20px auto;max-width:1100px;padding:0 16px;color:#222;background:#fff}',
     'h1{font-size:22px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ddd;padding:8px;vertical-align:top;text-align:left}',
     'th{background:#f3eefb}.n{font-weight:700;font-size:18px;white-space:nowrap}.p{font:13px/1.4 ui-monospace,monospace;background:#fafafa;white-space:pre-wrap}',
     'button{padding:6px 10px;border:0;border-radius:8px;background:#e5397a;color:#fff;cursor:pointer;font-weight:600}button.ok{background:#2a9d5c}',
     '.att{color:#555;font-size:13px}.w{background:#fff6d6;padding:10px 12px;border-radius:8px}</style>',
     '<h1>Splat Kids — промпты на картинки (49)</h1>',
     '<p class="w">Как работать: откройте папку с тем же номером, скопируйте промпт (кнопка ниже или файл «промпт.txt»), приложите <b>все картинки из папки</b>. '
     'Если в папке лежит файл «ПРИЛОЖИТЬ картинку NN» — приложите ещё вашу готовую картинку с этим номером. Готовые картинки присылайте в чат, подписав номером (например «32»). '
     'Порядок: сначала 31 и 37 (образцы дракоши и бабушки), потом их позы 32–36 и 38–41.</p>',
     '<table><tr><th>№</th><th>что и куда</th><th>промпт</th></tr>']
for n, ti, pril, pr in rows:
    H.append(f'<tr><td class="n">{n:02d}</td><td><b>{html.escape(ti)}</b><div class="att">Приложить: {html.escape(", ".join(pril))}</div>'
             f'<p><button onclick="navigator.clipboard.writeText(document.getElementById(\'p{n}\').textContent);this.textContent=\'Скопировано ✓\';this.className=\'ok\'">Скопировать промпт</button></p></td>'
             f'<td class="p" id="p{n}">{html.escape(pr)}</td></tr>')
H.append('</table>')
open(os.path.join(OUT, 'Список.html'), 'w').write('\n'.join(H))
z = SP + '/Splat — промпты.zip'
with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as Z:
    for root, _, fs in os.walk(OUT):
        for f in fs:
            p = os.path.join(root, f); Z.write(p, os.path.relpath(p, os.path.dirname(OUT)))
print(z, os.path.getsize(z))
for n, ti, pril, pr in rows: print(n, ti, '|', ', '.join(pril))
