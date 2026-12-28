# Сборка интерактивных уроков Reading Club 10+ с урока 4: python3 builds/fonika_10_12/uroki/sobrat.py 4 5
# Каркас (сюжетные экраны, помощники, навигация, штамп DECODED, fit()) — общий с уроками 1–2:
# берётся из sobrat_u1_u2.py (а через него из lessons/reading10/u3.html) и здесь не дублируется.
# Тренировка и ⭐ Extra у каждого урока свои: META[n]['train'] и META[n]['extra'] — имена экранов
# из реестров TR и XT ниже (Анна 09.12.2026, «50 ок»: наборы не повторяются, хорошую механику —
# «под разным соусом»). Тексты — teksty/dannye.py; картинки — PIC.
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sobrat_u1_u2 as B  # build там не запускается: только при прямом вызове
from dannye import L
ROOT = B.ROOT

PIC = dict(B.PIC)
for w in ('hat bus bag leg jam bed hen log hug fox van web zip box jet tin top pit tap').split():
    PIC[w] = 'obj/' + w
for w in ('cat cup dog pen pig pot map pan rat sun kid ten'.split()):
    PIC[w] = 'u3t/' + w
for w in ('bike bone cake cube home kite tape'.split()):
    PIC[w] = 'obj/' + w
for w in ('ship chips bath thumb chin fish tree sheep moon book food car'.split()):  # уроки 8–9
    PIC[w] = 'obj/' + w

META = {
 4: dict(title='The Big Red Bus', scene_msg='sceny/u4_msg', scene_story='sceny/u4_story',
         msg_from='📍 At the bus stop', words='90+', next='🗺️ Next mission: what is in the bag?',
         read=[['He is on the bus.', 'sceny/u4_story'], ['She is at the bus stop.', 'sceny/u4_msg'], ['Run to the bus!', 'geroi/man_run']],
         can=['read hat, bus, jam…', 'read he, she, is, to'],
         train=['Hear it', 'write', 'Word building', 'Blending', 'Sound sort', 'tricky', 'Sentence builder', 'dict'],
         extra=['Code breaker', 'Rhyme pairs', 'Bingo'],
         sort=dict(cols=['b', 'd'], words=['bed', 'dog', 'bag', 'dig', 'bus', 'dad', 'bun', 'den']),
         sb=[['a big red bus', 'obj/bus'], ['a hen in a hat', 'obj/hen'], ['a bag on a bed', 'obj/bed'], ['He is on the bus.', 'sceny/u4_story']],
         cb=['hat', 'bus', 'fun', 'leg', 'jam', 'bed'],
         rhyme=[['hat', 'bat'], ['bug', 'hug'], ['fun', 'bun'], ['leg', 'beg'], ['log', 'dog'], ['hen', 'ten']],
         bingo=['hat', 'bus', 'fun', 'leg', 'jam', 'bed', 'hen', 'log', 'bag']),
 5: dict(title='The Box in the Van', scene_msg='sceny/u5_msg', scene_story='sceny/u5_story',
         msg_from='📦 On the van', words='100+', next='🗺️ Next mission: the master key!',
         read=[['My van.', 'obj/van'], ['Go, go, go!', 'geroi/man_run'], ['It was in the box.', 'obj/box_zip']],
         can=['read van, box, quiz…', 'read was, my, go, no'],
         train=['Odd one out', 'write', 'Word chain', 'Blending', 'tricky', 'Sentence fixer', 'Bingo', 'dict'],
         extra=['Memory', 'Spot the mistake', 'Word search'],
         odd=[[['van', 'vet', 'web', 'vat'], 'web'], [['wig', 'win', 'yes', 'wet'], 'yes'], [['zip', 'zap', 'fox', 'zest'], 'fox'], [['quiz', 'quit', 'yum', 'quick'], 'yum']],
         sf=['Zip up the box.', 'The fox is in the box.', 'My dog is wet.', 'Go to the van!'],
         bingo=['van', 'wet', 'box', 'yes', 'zip', 'web', 'fox', 'jet', 'wig'],
         memory=['van', 'box', 'zip', 'web'],
         fix=[['van', 'vun'], ['box', 'bix'], ['fox', 'fux'], ['jet', 'jat'], ['zip', 'zep']],
         ws=dict(g=['vanyf', 'boxwo', 'zipex', 'quybk', 'hglmd'], w=['van', 'box', 'zip', 'web', 'fox'])),
 # Урок 6 — алфавит: новых звуков нет, вместо New code — «Имя и звук» по группам букв, порядок букв, гласные.
 # Сообщение и Decode — целиком шифром: ключ уже собран, ученик читает всё сам (мастер-ключ).
 6: dict(title='From A to Z', scene_msg='sceny/u5_story', scene_story='sceny/u6_story',
         msg_from='📦 From the box', words='130+', next='🗺️ Next mission: the magic e!', new='', glyphs='aeiou',
         read=[],
         can=['say the names of the letters', 'spell a word: S-A-M', 'find the vowels: a, e, i, o, u'],
         train=['Name and sound', 'ABC order', 'Vowels', 'Listen & choose', 'Copy', 'Blending', 'Word building', 'Real or fake?', 'Spell dictation'],
         extra=['Secret word', 'Missing letter', 'Rhyme pairs'],
         abc=[['abc_e', 'd', ['b', 'd', 'g']], ['f_hi', 'g', ['j', 'e', 'g']], ['lm_o', 'n', ['n', 'u', 'm']], ['rs_u', 't', ['f', 't', 'l']], ['wx_z', 'y', ['y', 'v', 'q']]],
         lc=[['bed', ['bad', 'bed', 'bud']], ['fox', ['fix', 'fox', 'fax']], ['jet', ['jet', 'get', 'net']], ['web', ['wet', 'wed', 'web']], ['zip', ['zap', 'zip', 'sip']]],
         secret=['box', 'quiz', 'van', 'yes', 'zip'],
         ml=[['f_x', 'o', 'fox'], ['j_m', 'a', 'jam'], ['b_s', 'u', 'bus'], ['w_b', 'e', 'web'], ['p_g', 'i', 'pig']],
         rhyme=[['fox', 'box'], ['jet', 'wet'], ['van', 'can'], ['zip', 'hip'], ['wig', 'big'], ['yum', 'gum']],
         over=dict(copy=['TV', 'PE', 'DJ'], blend=['jet', 'fox', 'yes', 'van', 'web', 'hug', 'bed', 'zip'],
                   dict=['dog', 'bus', 'fox', 'jet'], dictPlus='Sam and Dan')),
 # Урок 7 — волшебная e: New code — «Add the magic e» на четыре гласные; Blending — плитки + e.
 7: dict(title='Magic E', scene_msg='sceny/u7_msg', scene_story='sceny/u7_story',
         msg_from='🌲 At the big pine', words='150+', next='🗺️ Next mission: the chip shop!', new='', glyphs='e',
         read=[['I have one bike.', 'obj/bike'], ['One cake, one cube.', 'obj/cake'], ['I have one kite.', 'obj/kite']],
         can=['read tape, bike, home, cube…', 'tell a short vowel from its name', 'read have, one'],
         train=['Magic e', 'Long or short', 'Blending', 'Sound sort', 'tricky', 'Odd one out', 'Sentence builder', 'dict'],
         extra=['Code breaker', 'Memory', 'Word chain'],
         magic=[['a', 'tap', 'tape', 'æ', 'eɪ'], ['i', 'pin', 'pine', 'ɪ', 'aɪ'], ['o', 'hop', 'hope', 'ɒ', 'əʊ'], ['u', 'cub', 'cube', 'ʌ', 'juː']],
         ls=[['cake', 1], ['dog', 0], ['bike', 1], ['cup', 0], ['cat', 0], ['bone', 1], ['pig', 0], ['cube', 1]],
         sort=dict(cols=['a', 'i', 'o', 'u'], vow=True, h='Read. Which vowel says its name?', words=['cake', 'kite', 'bone', 'cube', 'tape', 'nine', 'home', 'cute', 'lake', 'rope']),
         odd=[[['cake', 'tape', 'cap', 'lake'], 'cap'], [['bike', 'kite', 'pin', 'nine'], 'pin'], [['bone', 'hop', 'home', 'rope'], 'hop'], [['cube', 'cute', 'cub', 'tune'], 'cub']],
         oddH='Read. Which one has no magic e?',
         sb=[['I like my bike.', 'obj/bike'], ['a cake at home', 'obj/cake'], ['Take the kite!', 'obj/kite'], ['The cube is in the box.', 'obj/cube']],
         cb=['cake', 'bike', 'home', 'cube', 'kite', 'tape'],
         memory=['cake', 'bike', 'bone', 'kite']),
 # Урок 8 — «двойные коды» sh ch th (два звука th): вместо New code — Double code, два знакомых значка склеиваются.
 # В шифре сочетание стоит двумя склеенными значками (struktura_uroka.md, «Шифр»).
 8: dict(title='The Chip Shop', scene_msg='sceny/u8_msg', scene_story='sceny/u8_story',
         msg_from='🌲 At the big pine', words='200+', next='🗺️ Next mission: meet at the park!', new='', glyphs=['sh', 'ch', 'th'], dg_all=['sh', 'ch', 'th'],
         dg=[['sh', 'sh', 'ship', 'ʃ'], ['ch', 'ch', 'chips', 'tʃ'], ['th', 'th_thin', 'thumb', 'θ'], ['th', 'th_this', 'this', 'ð']],
         read=[['Come to the shop!', 'sceny/u8_msg'], ['Do you have some chips?', 'obj/chips'], ['I have some fish.', 'obj/fish']],
         can=['read sh, ch, th: ship, chips, thin, this', 'read do, some, come'],
         train=['Double code', 'write', 'Listen & choose', 'Blending', 'Word chain', 'tricky', 'Spot the mistake', 'Bingo', 'dict'],
         extra=['Real or fake?', 'Word search', 'Secret word'],
         lc=[['ship', ['sip', 'ship', 'chip']], ['chop', ['shop', 'cop', 'chop']], ['thin', ['thin', 'tin', 'fin']], ['fish', ['fist', 'fit', 'fish']], ['much', ['mum', 'much', 'mud']]],
         fix=[['ship', 'thip'], ['chips', 'thips'], ['fish', 'fich'], ['bath', 'bakh'], ['thumb', 'chumb']],  # ошибка — не слово (не ships, не bash)
         bingo=['ship', 'chips', 'bath', 'thumb', 'chin', 'fish', 'cake', 'bike', 'bus'], bingoPic=True,
         ws=dict(g=['chinkc', 'shipoh', 'fishlo', 'thinmp', 'gumbdy'], w=['ship', 'fish', 'chin', 'thin', 'chop']),
         secret=['ship', 'chin', 'moth', 'dish', 'chop'],
         over=dict(chain=['chop', 'shop', 'ship', 'chip', 'chin', 'thin', 'then', 'them'])),  # без chap и chat — незнакомых слов
 # Урок 9 — ee · oo (moon / book) · ar: тот же Double code; Blending — «камни через ручей».
 9: dict(title='The Green Car', scene_msg='sceny/u9_msg', scene_story='sceny/u9_story',
         msg_from='🍟 From the chip shop', words='250+', next='🗺️ Next mission: who is Agent X?', new='', glyphs=['ee', 'oo', 'ar'], dg_all=['sh', 'ch', 'th', 'ee', 'oo', 'ar'],
         dg=[['ee', 'ee', 'tree', 'iː'], ['oo', 'oo_moon', 'moon', 'uː'], ['oo', 'oo_book', 'book', 'ʊ'], ['ar', 'ar', 'car', 'ɑː']],
         read=[['Who is in the car?', 'obj/car'], ['Is it your book?', 'obj/book'], ['Who has your food?', 'obj/food']],
         can=['read ee, oo, ar: tree, moon, book, car', 'read your, who'],
         train=['Double code', 'write', 'Sound sort', 'Blending', 'Word building', 'tricky', 'Sentence builder', 'Speed run', 'dict'],
         extra=['Missing letter', 'Rhyme pairs', 'Memory'],
         dsort=dict(cols=[['ee', 'ee', 'tree'], ['oo', 'oo_moon', 'moon'], ['oo', 'oo_book', 'book'], ['ar', 'ar', 'car']],
                    words=[['see', 0], ['green', 0], ['feet', 0], ['food', 1], ['cool', 1], ['zoo', 1], ['look', 2], ['cook', 2], ['good', 2], ['park', 3], ['star', 3], ['farm', 3]]),
         sb=[['Look at the moon!', 'obj/moon'], ['a sheep in the park', 'obj/sheep'], ['The car is green.', 'obj/car'], ['Sam has a good book.', 'obj/book']],
         rocket=['tree', 'moon', 'car', 'book', 'see', 'food', 'park', 'look', 'green', 'cool', 'star', 'good'],
         ml=[['tr__', 'ee', 'tree'], ['m__n', 'oo', 'moon'], ['c__', 'ar', 'car'], ['b__k', 'oo', 'book'], ['sh__p', 'ee', 'sheep']], mlOpts=['ee', 'oo', 'ar'],
         rhyme=[['moon', 'soon'], ['car', 'star'], ['tree', 'bee'], ['book', 'look'], ['park', 'dark'], ['food', 'mood']],
         memory=['tree', 'sheep', 'moon', 'car']),
}

# Урок 10 — финал: повторение всего шифра по миссиям, Агент X раскрыт (лицом — только здесь), сертификат дешифровщика.
# Тренировка — любимые механики курса «под новым соусом»: ключ по миссиям, Blending «штамп», лестница слов.
META[10] = dict(title='Agent X', scene_msg='sceny/u9_story', scene_story='sceny/u10_final',
         msg_from='📚 From the green car', words='300+', next='🏆 Welcome to the Code Club, decoder!', new='',
         glyphs=['sh', 'ch', 'th', 'ee', 'oo', 'ar'], dg_all=['sh', 'ch', 'th', 'ee', 'oo', 'ar'],
         read=[['Who are you?', ''], ['Come to the club!', ''], ['You did it!', '']],
         can=['read all the code: a to z, magic e, sh ch th, ee oo ar', 'read a story by myself'],
         train=['Code review', 'Blending', 'Real or fake?', 'Word ladder', 'Word building', 'Read', 'Sentence builder', 'dict'],
         extra=['Code breaker', 'Bingo', 'Spot the mistake'],
         groups=[[1, 's a t p i'], [2, 'n m d o g'], [3, 'c k e u r'], [4, 'h b f l j'], [5, 'v w x y z qu'], [7, 'a_e i_e o_e u_e'], [8, 'sh ch th'], [9, 'ee oo ar']],
         sb=[['a cute fox in a box', 'obj/fox'], ['fish and chips at the shop', 'obj/chips'], ['Meet at the park at noon!', 'sceny/u9_msg']],
         cb=['sheep', 'chips', 'bike', 'moon', 'park', 'fox'],
         bingo=['ship', 'moon', 'cake', 'fox', 'tree', 'chin', 'bike', 'car', 'jam'],
         fix=[['cake', 'cike'], ['moon', 'maon'], ['fish', 'fosh'], ['car', 'cer'], ['ship', 'shep']],
         # star — без картинки: вместо него chips (teksty: sheep cake fox star)
         over=dict(build=['sheep', 'cake', 'fox', 'chips']))

CSS = B.CSS + r'''
/* урок 4: Blending «лифт»; урок 5: Blending «кодовый замок», Sentence fixer */
.lift{display:flex;justify-content:center;gap:14px;height:250px;align-items:flex-start;border-top:6px solid var(--pur);padding-top:16px;width:560px;max-width:100%;margin:0 auto}
.lift .lc{width:100px;display:flex;flex-direction:column;align-items:center}
.lift .lb{font:800 104px/1 Lexend;color:#CFC8E4;transform:translateY(118px);transition:transform .7s cubic-bezier(.3,1.25,.5,1),color .3s}
.lift .lb.up{transform:translateY(0);color:var(--ink)}
.lift.read .lb{color:var(--pur)}
.lock{display:flex;justify-content:center;gap:12px;padding:18px 22px;background:#2B2540;border-radius:24px;box-shadow:inset 0 4px 12px rgba(0,0,0,.4)}
.lock .lw{width:104px;height:124px;border-radius:16px;background:#14111F;display:grid;place-items:center;font:800 70px Lexend;color:#5E5680;transition:background .3s}
.lock .lw.on{background:#fff;color:var(--ink);animation:roll .45s}
.lock.open .lw{background:var(--ok-s);color:var(--ok)}
@keyframes roll{0%{transform:rotateX(90deg)}100%{transform:rotateX(0)}}
.chip.swp{border-color:var(--or);background:var(--or-s)}
.sbtn.chg{border-color:var(--pink);background:var(--pink-s);animation:pulse 1s infinite}
@keyframes pulse{50%{transform:scale(1.08)}}
.ac.sm{width:88px;padding:6px 4px}
.htile{width:150px;cursor:pointer;position:relative}
.tfstory.long{white-space:normal;flex:0 1 60%;font-size:clamp(16px,1.75vw,22px);line-height:1.45}.tfq{min-width:380px}
.story.long{font-size:clamp(19px,2.1vw,26px);line-height:1.42}
.htile .mk{position:absolute;top:6px;right:10px;font-size:34px}
/* урок 6: имя и звук, поезд «имя → звук → слово»; урок 7: волшебная e, плитки + e */
.nmb{padding:8px 18px;font-size:24px}
.lsb{padding:8px 14px;font-size:20px}
.wag.nm{background:var(--pink-s);border:4px solid var(--pink);color:var(--pink)}
.wag.rd{background:var(--ok-s);border-color:var(--ok);color:var(--ok)}
.me{display:flex;justify-content:center;align-items:center;gap:4px;font:800 128px/1.1 Lexend;color:var(--ink)}
.me .mv{transition:color .4s}.me.on .mv{color:var(--red)}
.me .mee{display:inline-flex;align-items:center;gap:6px;color:var(--pur);max-width:0;opacity:0;overflow:hidden;transition:max-width .6s,opacity .6s}
.me.on .mee{max-width:260px;opacity:1}.me.dim .mee{opacity:.22}
.tli{width:104px;height:124px;border-radius:18px;background:#fff;border:3px solid var(--line);display:grid;place-items:center;font:800 76px Lexend;color:#B8B0D4;transition:all .4s}
.tli.on{color:var(--ink);border-color:var(--pur)}
.tli.nm{color:var(--red);border-color:var(--red);background:var(--red-s)}
.tli.te{opacity:0;transform:scale(.3);width:0;margin-left:-12px;border-width:0}
.tl.mge .tli.te{opacity:1;transform:none;width:104px;margin-left:0;border-width:3px;color:var(--pur);border-color:var(--pur);background:var(--pur-s)}
.tl.mge .tli.te.dim{opacity:.22}
'''

CSS += r'''
/* урок 10: ключ по миссиям, штамп, лестница, Агент X, сертификат */
.tile.wsm{font:800 36px Lexend;color:var(--ink);cursor:pointer}
.crg{display:grid;grid-template-columns:repeat(4,250px);gap:12px;justify-content:center}
.crc{padding:10px 8px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:6px}
.crm{font:800 15px Lexend;color:var(--mute);text-transform:uppercase;letter-spacing:.05em}
.crl{font:800 21px Lexend;color:var(--pur);padding:0 3px}
.crt{font:800 22px Lexend;color:var(--ink);opacity:0;transition:opacity .4s}.crc.open .crt{opacity:1}.crc.open{border-color:var(--ok)}
.spu{min-width:100px;height:124px;padding:0 10px;border:4px dashed #D8CFE8;border-radius:16px;display:grid;place-items:center;font:800 72px Lexend;color:transparent;transition:color .2s}
.spu.on{color:var(--red);border:4px solid var(--red);background:#FFF3F1;transform:rotate(-4deg);animation:stamp .35s}
.spu.mute{color:#C9C2D9;border:4px solid #E4DFEE}
.stp.read .spu.on{color:var(--ink);border-color:var(--pur);background:#fff;transform:none}
@keyframes stamp{0%{transform:scale(1.7) rotate(-14deg);opacity:0}100%{transform:scale(1) rotate(-4deg);opacity:1}}
.ldr{display:flex;flex-direction:column-reverse;gap:4px;border-left:7px solid #C08A2E;border-right:7px solid #C08A2E;padding:4px 10px;min-height:330px;width:170px;justify-content:flex-start}
.ldr div{font:800 24px/1.2 Lexend;border-bottom:4px solid #C08A2E;text-align:center;color:var(--mute);padding:2px 0}
.ldr div.now{color:var(--pur)}
.sbtn.wide{min-width:96px}
.axr{position:relative;padding:12px;cursor:pointer}.axr img{height:330px;filter:brightness(0) opacity(.75);transition:filter 1.2s}
.axr .axq{position:absolute;inset:0;display:grid;place-items:center;font:800 150px Lexend;color:#fff;transition:opacity .6s}
.axr.open img{filter:none}.axr.open .axq{opacity:0}
.cert{position:relative;display:flex;align-items:center;gap:24px;max-width:900px;margin:0 auto;padding:22px 30px;background:linear-gradient(135deg,#FFF8E8,#EFE6FF);border:8px double var(--pur);border-radius:22px;text-align:left}
.cimg{height:230px;order:2}.cbody{flex:1}
.ct1{font:700 20px Lexend;color:var(--pur)}.ct2{font:800 48px/1.1 Lexend;color:var(--ink);text-transform:uppercase}
.ct3{font:700 30px Lexend;margin-top:8px}.ct3 input{font:800 30px Lexend;width:300px;border:0;border-bottom:3px dashed var(--pur);background:transparent;padding:2px 6px}
.ct4{font:800 40px Lexend;color:var(--red)}.ct5{font:600 19px/1.5 Lexend;color:var(--mute);margin-top:6px}
.cstamp{position:absolute;right:16px;bottom:12px;font:800 30px Lexend;color:var(--red);border:4px solid var(--red);padding:2px 12px;transform:rotate(-10deg);opacity:.8}
'''

JS_TRAIN = r'''
// ===== Тренировка уроков 4+ — реестр экранов, порядок задаёт D.train (sobrat.py, META) =====
const nextBtn = (id, W, show) => { document.getElementById(id).onclick = () => { if (n_[id] === W.length - 1) { go(i + 1); return; } n_[id]++; show(n_[id]); if (n_[id] === W.length - 1) document.getElementById(id).textContent = '✔ Done →'; }; n_[id] = 0; show(0); };
const n_ = {};
const TR = {
 write: writeIt, tricky: trickyRead, dict: dictation,
 // Hear it «лови звук»: картинки, нажатие — слово звучит; есть звук — зелёная галочка, нет — красная
 'Hear it': () => add({ t: 'Hear it', html: () => `${lab('Hear it')}<h1>Tap the pictures with ${D.hear[0]}!</h1>
  <div class="row" style="gap:14px">${D.hear[1].map(([w, y]) => `<div class="tile htile" ${y ? 'data-step' : ''} onclick="htAns(this,'${w}',${y})"><span class="mk"></span>${pic(w, 'max-height:120px;max-width:120px')}</div>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn soft" onclick="sound(D.hear[0].replace(/\\//g,''))">🔊 ${D.hear[0]}</button></div><div class="fb" id="htf"></div>` }),
 // Word building «по шифру»: слово показано значками шифра, ученик набирает его магнитами
 'Word building': () => add({ t: 'Word building', html: () => `${lab('Word building')}<h1>${D.n === 6 ? 'Listen to the spelling. Make the word.' : 'Read the code. Make the word.'}</h1>
  <div class="row" style="gap:30px;align-items:center"><div id="wbp" style="width:260px;display:grid;place-items:center;min-height:200px"></div><div><div class="row" id="wbs"></div><div class="row" id="wbt" style="margin-top:16px"></div><div class="fb" id="wbf"></div>
  <div class="row"><button class="btn soft" id="wbn" data-step="r">Next →</button></div></div></div>`,
  after: () => { const W = D.build, C = ['#B8322A', '#1F3352', '#C08A2E', '#3C8A5A', '#2F6E7A']; let got = [];
   const draw = n => { const w = W[n]; document.getElementById('wbp').innerHTML = D.n === 6 ? `<button class="btn" data-step onclick="spell('${w}')" style="font-size:30px;padding:18px 28px">🔤 Spell</button>` : coded(w, 'wbx', 76, []); got = [];
    const extra2 = [...OLD, ...NEW].filter(x => !w.includes(x)).sort(() => Math.random() - .5).slice(0, 2);
    document.getElementById('wbt').innerHTML = [...w, ...extra2].sort(() => Math.random() - .5).map((l, k) => `<button class="mag" data-l="${l}" style="background:${C[k % 5]}">${l}</button>`).join('');
    document.querySelectorAll('#wbt .mag').forEach(t => t.onclick = () => { if (got.length >= w.length) return; t.dataset.used = got.length; got.push(t.dataset.l); t.style.visibility = 'hidden'; sound(t.dataset.l); upd(n); }); upd(n); };
   const upd = n => { const w = W[n]; document.getElementById('wbs').innerHTML = [...w].map((_, k) => `<div class="slot" data-k="${k}">${got[k] || ''}</div>`).join('');
    document.querySelectorAll('#wbs .slot').forEach(s => s.onclick = () => { const k = +s.dataset.k; if (k !== got.length - 1) return; got.pop(); const t = [...document.querySelectorAll('#wbt .mag')].find(t => t.dataset.used == k); if (t) { t.style.visibility = 'visible'; delete t.dataset.used; } upd(n); });
    const f = document.getElementById('wbf'), ok = got.join('') === w;
    if (got.length === w.length) f.innerHTML = ok ? `<span class="good">✔ ${w}!</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = `${n + 1} / ${W.length}`;
    if (ok) { say(w); if (D.n === 6 && !document.getElementById('wbw')) document.getElementById('wbp').insertAdjacentHTML('beforeend', `<div class="word" id="wbw" style="margin-top:10px">${w}</div>`); document.querySelectorAll('#wbx .gl').forEach(g => { g.querySelector('.lt').textContent = g.dataset.c; g.classList.add('done'); }); if (allPic(W)) document.getElementById('wbp').insertAdjacentHTML('beforeend', pic(w, 'max-height:130px;margin-top:8px')); } };
   nextBtn('wbn', W, draw); } }),
 // Sound sort «по первому звуку»: две колонки-буквы, слово — в ту, с какого звука оно начинается
 'Sound sort': () => add({ t: 'Sound sort', html: () => `${lab('Sound sort')}<h1>${D.sort.h || `Read. ${D.sort.cols.join(' or ')}? Sort by the first sound.`}</h1>
  <div class="row" id="ssw" style="gap:10px;margin-bottom:18px">${D.sort.words.map(w => `<button class="chip" data-w="${w}">${w}</button>`).join('')}</div>
  <div class="row" style="gap:24px;align-items:stretch">${D.sort.cols.map(c => `<div class="tile ssc" data-c="${c}" style="width:${D.sort.cols.length > 2 ? 235 : 320}px;min-height:210px;cursor:pointer"><div style="font:800 ${D.sort.vow ? 66 : 80}px/1 Lexend;color:var(--pur)">${D.sort.vow ? c + '_e' : c.toUpperCase() + c}</div><button class="btn soft" style="margin-top:6px" onclick="event.stopPropagation();${D.sort.vow ? 'nm' : 'sound'}('${c}')">${D.sort.vow ? '🗣 ' + c.toUpperCase() : '🔊 /' + c + '/'}</button><div class="row ssl" style="gap:8px;margin-top:12px"></div></div>`).join('')}</div>
  <div class="row"><button class="btn soft" id="ssa" data-step="r">👁 Show one</button></div>`,
  after: () => { let sel = null; const col = w => D.sort.vow ? w.match(/[aiou]/)[0] : w[0].toLowerCase();
   const put = x => { const c = document.querySelector(`.ssc[data-c="${col(x.dataset.w)}"] .ssl`); x.classList.remove('sel'); x.classList.add('hit'); x.onclick = null; c.appendChild(x); say(x.dataset.w); sel = null; if (!document.querySelector('#ssw .chip')) document.getElementById('ssa').textContent = '✔ Done →'; };
   document.querySelectorAll('#ssw .chip').forEach(x => x.onclick = () => { document.querySelectorAll('#ssw .chip').forEach(y => y.classList.remove('sel')); x.classList.add('sel'); sel = x; });
   document.querySelectorAll('.ssc').forEach(c => c.onclick = () => { if (!sel) return; if (col(sel.dataset.w) === c.dataset.c) put(sel); else { c.classList.add('miss'); setTimeout(() => c.classList.remove('miss'), 600); } });
   document.getElementById('ssa').onclick = () => { const x = document.querySelector('#ssw .chip'); if (x) put(x); else go(i + 1); }; } }),
 'Sentence builder': () => add({ t: 'Sentence builder', html: () => `${lab('Sentence builder')}<h1>Make the sentence.</h1>
  <div class="row" style="gap:30px;align-items:center"><div id="sbp" style="width:260px;display:grid;place-items:center"></div><div style="max-width:720px"><div class="row" id="sbs" style="gap:8px;min-height:84px"></div><div class="row" id="sbt" style="margin-top:16px;gap:10px"></div><div class="fb" id="sbf"></div>
  <div class="row"><button class="btn soft" id="sba" data-step>👁 Answer</button><button class="btn soft" id="sbn" data-step="r">Next →</button></div></div></div>`,
  after: () => { const W = D.sb, P = W.every(x => x[1]); let got = [];
   const draw = n => { const [s, im] = W[n], toks = s.split(' '); got = []; document.getElementById('sbp').innerHTML = P ? img(im, 'max-width:250px;max-height:230px') : ''; document.getElementById('sba').classList.remove('stepped');
    document.getElementById('sbt').innerHTML = toks.map((t, k) => [t, k]).sort(() => Math.random() - .5).map(([t, k]) => `<button class="chip" data-k="${k}">${t}</button>`).join('');
    document.querySelectorAll('#sbt .chip').forEach(t => t.onclick = () => { got.push(t); t.style.visibility = 'hidden'; upd(n); }); upd(n); };
   const upd = n => { const [s] = W[n], toks = s.split(' '); document.getElementById('sbs').innerHTML = got.map((t, k) => `<button class="chip on" data-k="${k}">${t.textContent}</button>`).join('') || '<span class="fb">…</span>';
    document.querySelectorAll('#sbs .chip').forEach(x => x.onclick = () => { if (+x.dataset.k !== got.length - 1) return; got.pop().style.visibility = 'visible'; upd(n); });
    const f = document.getElementById('sbf'), ok = got.map(t => t.textContent).join(' ') === s; if (got.length === toks.length) f.innerHTML = ok ? `<span class="good">✔ ${s}</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = `${n + 1} / ${W.length}`; if (ok) say(s); };
   document.getElementById('sba').onclick = () => { const n = n_.sbn, toks = W[n][0].split(' '); got.forEach(t => t.style.visibility = 'visible'); got = []; const pool = [...document.querySelectorAll('#sbt .chip')]; toks.forEach((_, k) => { const t = pool.find(x => +x.dataset.k === k); got.push(t); t.style.visibility = 'hidden'; }); upd(n); };
   nextBtn('sbn', W, draw); } }),
 // Odd one out «по первому звуку»
 'Odd one out': () => add({ t: 'Odd one out', html: () => `${lab('Odd one out')}<h1>${D.oddH || 'Read. Which one starts with a different sound?'}</h1>
  <div style="max-width:860px;margin:0 auto">${D.odd.map(([ws, odd], k) => `<div class="row" style="justify-content:center;gap:12px;margin:10px 0"><b style="font:800 24px Lexend;color:var(--mute);width:34px">${k + 1}</b>${ws.map(w => `<button class="chip" ${w === odd ? 'data-step' : ''} onclick="oddAns(this,'${w}','${odd}')">${w}</button>`).join('')}</div>`).join('')}</div>` }),
 // Word chain «переверни букву»: буква, которая меняется, мигает; нажатие — она переворачивается со звуком
 'Word chain': () => add({ t: 'Word chain', html: () => `${lab('Word chain')}<h1>Tap the pink letter. Read the new word!</h1>
  <div class="tile" style="max-width:620px;margin:0 auto;padding:26px"><div class="row" id="wc" style="gap:10px"></div><div class="fb" id="wcf"></div>
  <div class="row" style="margin-top:8px"><button class="btn soft" id="wcn" data-step="r">Next →</button></div></div>`,
  after: () => { const CH = D.chain;
   const show = n => { const w = CH[n], nx = CH[n + 1], el = document.getElementById('wc'); el.innerHTML = [...w].map((c, k) => `<button class="sbtn ${nx && nx[k] !== c ? 'chg' : ''}" ${nx && nx[k] !== c ? 'data-step' : ''} data-k="${k}">${c}</button>`).join('');
    document.getElementById('wcf').textContent = `${n + 1} / ${CH.length - 1}`; say(w);
    const b = el.querySelector('.chg'); if (b) b.onclick = () => { if (!b.classList.contains('chg')) return; b.classList.remove('chg'); b.classList.add('hit'); b.textContent = nx[+b.dataset.k]; sound(nx[+b.dataset.k]); setTimeout(() => say(nx), 700); document.getElementById('wcf').innerHTML = `<span class="good">${w} → ${nx}</span>`; }; };
   nextBtn('wcn', CH.slice(0, -1), show); } }),
 // Sentence fixer: два слова стоят не на своих местах — нажать на оба, они меняются местами
 'Sentence fixer': () => add({ t: 'Sentence fixer', html: () => `${lab('Sentence fixer')}<h1>Two words are mixed up. Tap them to swap!</h1>
  <div class="tile" style="max-width:860px;margin:0 auto;padding:26px"><div class="row" id="sfx" style="gap:10px;min-height:90px"></div><div class="fb" id="sff" style="min-height:50px"></div>
  <div class="row"><button class="btn soft" id="sfa" data-step>👁 Answer</button><button class="btn soft" id="sfn" data-step="r">Next →</button></div></div>`,
  after: () => { const W = D.sf; let t = [], sel = null; const norm = s => s.toLowerCase().replace(/[.!?,]/g, '');
   const draw = n => { const r = norm(W[n]).split(' '); let a, b; do { a = Math.floor(Math.random() * r.length); b = Math.floor(Math.random() * r.length); } while (a === b || r[a] === r[b]); t = [...r]; [t[a], t[b]] = [t[b], t[a]]; sel = null; document.getElementById('sfa').classList.remove('stepped'); render(n); };
   const render = n => { const el = document.getElementById('sfx'), ok = t.join(' ') === norm(W[n]); el.innerHTML = t.map((w, k) => `<button class="chip ${ok ? 'hit' : ''}" data-k="${k}">${w}</button>`).join('');
    document.getElementById('sff').innerHTML = ok ? `<span class="good">✔ ${W[n]}</span>` : `${n + 1} / ${W.length}`; if (ok) { say(W[n]); return; }
    el.querySelectorAll('.chip').forEach(x => x.onclick = () => { const k = +x.dataset.k; if (sel === null) { sel = k; x.classList.add('swp'); return; } [t[sel], t[k]] = [t[k], t[sel]]; sel = null; render(n); }); };
   document.getElementById('sfa').onclick = () => { t = norm(W[n_.sfn]).split(' '); render(n_.sfn); };
   nextBtn('sfn', W, draw); } }),
 // Bingo «по шифру»: слово приходит значками шифра — ученик расшифровывает и находит его в сетке
 'Bingo': () => add({ t: 'Bingo', html: () => `${lab('Bingo')}<h1>${D.bingoPic ? 'Look at the picture. Find the word. Bingo!' : 'Read the code. Find it. Bingo!'}</h1>
  <div class="row" style="gap:34px;align-items:center"><div id="bg" style="display:grid;grid-template-columns:repeat(3,160px);gap:12px">${D.bingo.map(w => `<button class="chip" data-w="${w}" style="height:96px;font-size:40px;padding:0">${w}</button>`).join('')}</div>
  <div style="width:290px;text-align:center"><div id="bgx" style="min-height:96px;display:grid;place-items:center"></div><button class="btn" id="bgc" data-step="r" style="font-size:22px;padding:12px 24px">${D.bingoPic ? '🖼 New picture' : '🔐 New code'}</button><div class="fb" id="bgf" style="margin-top:12px;min-height:60px"></div></div></div>`,
  after: () => { const g = document.getElementById('bg'), f = document.getElementById('bgf'), c = document.getElementById('bgc'); const order = [...D.bingo].sort(() => Math.random() - .5); let k = -1, bingo = false;
   const cell = w => g.querySelector(`[data-w="${w}"]`);
   const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
   const check = () => { const hit = [...g.children].map(x => x.classList.contains('hit')); if (!bingo && lines.some(l => l.every(j => hit[j]))) { bingo = true; f.innerHTML = '<span class="good" style="font-size:34px">BINGO! 🎉</span>'; } };
   c.onclick = () => { if (k >= 0 && k < order.length && !cell(order[k]).classList.contains('hit')) { cell(order[k]).classList.add('hit', 'shown'); say(order[k]); check(); } k++; if (k >= order.length) { c.textContent = '🏁'; c.disabled = true; document.getElementById('bgx').innerHTML = ''; return; } document.getElementById('bgx').innerHTML = D.bingoPic ? img(PIC[order[k]], 'max-height:130px;max-width:170px') : coded(order[k], 'bgw', 62, []); if (!bingo) f.textContent = `${k + 1} / ${order.length}`; };
   g.querySelectorAll('.chip').forEach(x => x.onclick = () => { if (k < 0 || k >= order.length || x.classList.contains('hit')) return; if (x.dataset.w === order[k]) { x.classList.add('hit'); say(x.dataset.w); document.querySelectorAll('#bgw .gl').forEach(q => { q.querySelector('.lt').textContent = q.dataset.c; q.classList.add('done'); }); check(); } else { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 600); } }); } }),
};
// Blending — каждый урок своя механика (Анна 09.12.2026): урок 4 «лифт», урок 5 «кодовый замок»
TR.Blending = D.n === 4 ? () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Lift the letters. Blend. Read!</h1>
 <div class="tile" style="max-width:900px;margin:0 auto;padding:24px 28px;display:flex;gap:24px;align-items:center;justify-content:center">
  <div><div class="lift" id="lf"></div><div class="row" style="margin-top:10px"><button class="btn" id="lfb" data-step>⬆ Lift</button><button class="btn soft" id="lfn" data-step="r">Next word →</button></div><div class="fb" id="lfc"></div></div>
  <div id="lfp" class="blp"></div></div>`,
 after: () => { const W = D.blend; let k = 0, cur = 0; const el = document.getElementById('lf'), b = document.getElementById('lfb'), p = document.getElementById('lfp');
  const show = n => { cur = n; k = 0; el.className = 'lift'; el.innerHTML = [...W[n]].map(l => `<div class="lc"><span class="lb">${l}</span></div>`).join(''); p.innerHTML = '?'; p.classList.remove('on'); b.textContent = '⬆ Lift'; b.classList.remove('stepped'); document.getElementById('lfc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const Ls = el.querySelectorAll('.lb'); if (k < Ls.length) { Ls[k].classList.add('up'); sound(W[cur][k].toLowerCase()); k++; b.textContent = k < Ls.length ? '⬆ Lift' : '🔊 Read!'; keep(b); return; }
   if (!p.classList.contains('on')) { el.classList.add('read'); p.classList.add('on'); p.innerHTML = allPic(W) ? pic(W[cur].toLowerCase(), 'max-width:180px') : '<span class="good" style="font-size:70px">✔</span>'; say(W[cur].toLowerCase()); b.textContent = '✔ ' + W[cur]; } };
  nextBtn('lfn', W, show); } })
 : () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Crack the lock. Blend. Read!</h1>
 <div class="tile" style="max-width:820px;margin:0 auto;padding:26px 30px"><div class="row" style="gap:18px;align-items:center"><div style="font-size:72px" id="lkk">🔒</div><div class="lock" id="lk"></div></div>
  <div class="row" style="margin-top:22px"><button class="btn" id="lkb" data-step>🔢 Click</button><button class="btn soft" id="lkn" data-step="r">Next word →</button></div><div class="fb" id="lkc"></div></div>`,
 after: () => { const W = D.blend; let k = 0, cur = 0, U = []; const el = document.getElementById('lk'), b = document.getElementById('lkb');
  const show = n => { cur = n; k = 0; U = W[n].match(/qu|./g); el.className = 'lock'; el.innerHTML = U.map(() => `<span class="lw">?</span>`).join(''); document.getElementById('lkk').textContent = '🔒'; b.textContent = '🔢 Click'; b.classList.remove('stepped'); document.getElementById('lkc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const Ls = el.querySelectorAll('.lw'); if (k < Ls.length) { Ls[k].textContent = U[k]; Ls[k].classList.add('on'); sound(U[k]); k++; b.textContent = k < Ls.length ? '🔢 Click' : '🔓 Open!'; keep(b); return; }
   if (!el.classList.contains('open')) { el.classList.add('open'); document.getElementById('lkk').textContent = '🔓'; say(W[cur]); b.textContent = '✔ ' + W[cur]; } };
  nextBtn('lkn', W, show); } });
// ===== Уроки 6–7 =====
const nm = l => say(l.toUpperCase() + '.');  // имя буквы — синтезом браузера (записей имён нет)
const spell = w => say(w.toUpperCase().split('').join(', ') + '.');
const spellPh = p => say(p.split(' ').map(w => w === 'and' ? 'and' : w.toUpperCase().split('').join(', ')).join(', ') + '.');
// Урок 6 вместо New code: у каждой буквы имя и звук — три экрана по 9, 9 и 8 букв
TR['Name and sound'] = () => [ALPHA.slice(0, 9), ALPHA.slice(9, 18), ALPHA.slice(18)].forEach((G, g) => add({ t: 'Name and sound · ' + (g + 1), html: () => `${lab(`Master key · ${g + 1} / 3`)}<h1>Every letter has a name 🗣 and a sound 🔊.</h1>
 <div class="row" style="gap:14px;max-width:1080px;margin:0 auto">${G.map(l => `<div class="tile" style="width:196px;padding:10px 8px"><div class="row" style="gap:8px;flex-wrap:nowrap">${glyph(l, 58)}<span class="word" style="font-size:54px;line-height:1">${l.toUpperCase()}${l}</span></div><div class="row" style="gap:8px;margin-top:8px;flex-wrap:nowrap"><button class="btn soft nmb" data-step onclick="nm('${l}')">🗣</button><button class="btn soft nmb" onclick="sound('${l}')">🔊</button></div></div>`).join('')}</div>` }));
TR['ABC order'] = () => add({ t: 'ABC order', html: () => `${lab('ABC order')}<h1>What letter is missing?</h1>
 <div style="max-width:860px;margin:0 auto">${D.abc.map(([s, a, o]) => `<div class="tf" style="grid-template-columns:auto 1fr;gap:34px"><span class="row" style="gap:8px">${[...s].map(c => `<span class="sbtn ${c === '_' ? 'abg' : ''}" style="height:66px;min-width:60px;font-size:38px;display:grid;place-items:center;${c === '_' ? 'color:var(--pink)' : ''}">${c === '_' ? '?' : c}</span>`).join('')}</span><span class="row" style="justify-content:flex-start;gap:10px">${o.map(x => `<button class="btn soft" style="padding:8px 20px;font-size:30px" ${x === a ? 'data-step' : ''} onclick="abcAns(this,'${x}','${a}')">${x}</button>`).join('')}</span></div>`).join('')}</div>` });
function abcAns(b, x, a) { const row = b.closest('.tf'); nm(x); if (x !== a) { b.style.background = 'var(--red-s)'; setTimeout(() => b.style.background = '', 600); return; }
 const g = row.querySelector('.abg'); g.textContent = a; g.style.color = ''; g.classList.add('hit'); b.style.background = 'var(--ok-s)'; row.querySelectorAll('button').forEach(y => { y.disabled = true; y.classList.add('stepped'); }); }
TR['Vowels'] = () => add({ t: 'Vowels', html: () => `${lab('Vowels')}<h1>Find the 5 vowels!</h1>
 <div class="row" style="gap:8px;max-width:1010px;margin:0 auto">${ALPHA.map(l => `<button class="sbtn" style="height:74px;min-width:66px;font-size:42px" ${'aeiou'.includes(l) ? 'data-step' : ''} onclick="vwAns(this,'${l}')">${l}</button>`).join('')}</div><div class="fb" id="vwf" style="min-height:56px;margin-top:14px"></div>` });
function vwAns(b, l) { nm(l); if (!'aeiou'.includes(l)) { b.classList.add('miss'); setTimeout(() => b.classList.remove('miss'), 600); return; }
 b.classList.add('hit'); const n = document.querySelectorAll('.sbtn.hit').length; document.getElementById('vwf').innerHTML = n === 5 ? '<span class="good" style="font-size:34px">✔ A, E, I, O, U — vowels!</span>' : `<span class="good">${n} / 5</span>`; }
// Listen & choose урока 6 — «под другим соусом»: слово не звучит, а диктуется по именам букв
TR['Listen & choose'] = () => add({ t: 'Listen & choose', html: () => `${lab('Listen & choose')}<h1>Listen to the spelling. Tap the word.</h1>
 <div style="max-width:820px;margin:0 auto">${D.lc.map(([w, o], k) => `<div class="tf" style="grid-template-columns:auto 1fr"><button class="btn soft" data-step="${2 * k + 1}" onclick="spell('${w}')">🔤 ${k + 1}</button><span class="row" style="justify-content:flex-start;gap:12px">${o.map(x => `<button class="chip" ${x === w ? `data-step="${2 * k + 2}"` : ''} onclick="lcAns(this,'${x}','${w}')">${x}</button>`).join('')}</span></div>`).join('')}</div>` });
// без картинок поле под ответ ниже, чтобы экран не ужимался
TR['Copy'] = () => { copyScreen('Copy', false, D.copy, 'cp'); const s = S[S.length - 1], h = s.html; s.html = () => h().replace('min-height:170px', allPic(D.copy) ? 'min-height:170px' : 'min-height:80px'); };
// Real or fake урока 6: слово приходит шифром — ученик читает по ключу и решает
TR['Real or fake?'] = () => add({ t: 'Real or fake?', html: () => `${lab('Real or fake?')}<h1>Read the code. Real word or fake?</h1>
 <div class="tile" style="max-width:640px;margin:0 auto;padding:24px"><div id="rfc" style="min-height:120px;display:grid;place-items:center"></div>
 <div class="row" style="margin-top:16px"><button class="btn ok" onclick="rf6(1)">✔ Real</button><button class="btn no" onclick="rf6(0)">✘ Fake</button><button class="btn soft" id="rfa" data-step="r" onclick="rf6(rfN < D.fake.length ? D.fake[rfN][1] : 0)">👁 Answer</button></div><div class="fb" id="rff" style="min-height:50px"></div></div>`,
 after: () => { window.rfN = 0; window.rfOk = 0; window.rfBusy = false; document.getElementById('rfc').innerHTML = coded(D.fake[0][0], 'rfx', 80, []); } });
function rf6(a) { const RF = D.fake; if (rfN >= RF.length || window.rfBusy) return; window.rfBusy = true; const [w, y] = RF[rfN]; if (a === y) rfOk++;
 document.querySelectorAll('#rfx .gl').forEach(g => { g.querySelector('.lt').textContent = g.dataset.c; g.classList.add('done'); }); if (y) say(w);
 document.getElementById('rff').innerHTML = (a === y ? '<span class="good">✔ ' : '<span class="bad">✘ ') + w + (y ? ' — real' : ' — fake') + '</span>'; rfN++;
 setTimeout(() => { window.rfBusy = false; if (rfN < RF.length) { document.getElementById('rfc').innerHTML = coded(RF[rfN][0], 'rfx', 80, []); return; }
  document.getElementById('rfc').innerHTML = '<div class="big">🏁</div>'; const b = document.getElementById('rfa'); b.disabled = true; b.style.visibility = 'hidden'; document.getElementById('rff').innerHTML = `<span class="good">${rfOk} / ${RF.length}</span>`; }, 1100); }
// Диктант урока 6 — по именам букв
TR['Spell dictation'] = () => {
 add({ t: 'Dictation', html: () => `${lab('Dictation')}<h1>Listen to the spelling. Write.</h1>
 <div class="row">${D.dict.map((w, k) => `<div class="tile" style="width:210px"><button class="btn soft" data-step="1" onclick="spell('${w}')">🔤 ${k + 1}</button><div class="dw" style="min-height:120px;margin-top:10px;display:grid;place-items:center"></div><button class="btn" data-step="2" onclick="this.previousElementSibling.innerHTML='<div class=&quot;word&quot;>${w}</div>';say('${w}')">Check</button></div>`).join('')}</div>` });
 add({ t: 'Dictation +', plus: true, html: () => `${lab('+ Dictation', 'plus')}<h1>Listen to the spelling. Write.</h1>
 <div class="tile" style="max-width:560px;margin:0 auto;padding:24px"><button class="btn soft" data-step="1" onclick="spellPh(D.dictPlus)">🔤</button><div id="phr" style="min-height:90px;display:grid;place-items:center"></div><button class="btn" data-step="2" onclick="document.getElementById('phr').innerHTML='<div class=&quot;word&quot;>'+D.dictPlus+'</div>';say(D.dictPlus)">Check</button></div>` });
};
// Урок 7 вместо New code: «Add the magic e» — e появляется, гласная краснеет и говорит имя, e гаснет
TR['Magic e'] = () => D.magic.forEach(([v, s, l, sh, lo], n) => add({ t: 'Magic e · ' + v, html: () => `${lab(`Magic e · ${n + 1} / ${D.magic.length}`)}<h1>Add the magic e!</h1>
 <div class="tile" style="max-width:820px;margin:0 auto;padding:22px 30px"><div class="me" id="me">${[...s].map(c => `<span class="${c === v ? 'mv' : ''}">${c}</span>`).join('')}<span class="mee">e${glyph('e', 74)}</span></div>
 <div class="nc-say" id="mes" style="min-height:38px;font-size:24px">${v} — short sound /${sh}/</div>
 <div class="row" style="margin-top:12px"><button class="btn soft" data-step="1" onclick="say('${s}')">🔊 ${s}</button><button class="btn" id="meb" data-step="2">✨ Add e</button></div></div>`,
 after: () => { const b = document.getElementById('meb'), m = document.getElementById('me');
  b.onclick = () => { if (m.classList.contains('on')) { say(l); return; } m.classList.add('on'); nm(v);
   document.getElementById('mes').innerHTML = `e is silent — <b style="color:var(--red)">${v}</b> says its name /${lo}/`;
   setTimeout(() => m.classList.add('dim'), 1100); setTimeout(() => say(l), 1700); b.textContent = '🔊 ' + l; }; } }));
TR['Long or short'] = () => add({ t: 'Hear it', html: () => `${lab('Hear it')}<h1>Say the word. Short sound or name?</h1>
 <div class="row" style="gap:14px;max-width:1040px;margin:0 auto">${D.ls.map(([w, y]) => `<div class="tile" style="width:236px;padding:10px"><div onclick="say('${w}')" style="cursor:pointer;height:96px;display:grid;place-items:center">${pic(w, 'max-height:92px;max-width:140px')}</div><div class="row" style="gap:8px;margin-top:6px;flex-wrap:nowrap"><button class="btn soft lsb" ${y ? '' : 'data-step'} onclick="lsAns(this,${y},0,'${w}')">short</button><button class="btn soft lsb" ${y ? 'data-step' : ''} onclick="lsAns(this,${y},1,'${w}')">name</button></div><div class="fb" style="min-height:26px;margin:0;font-size:18px"></div></div>`).join('')}</div>` });
function lsAns(b, y, a, w) { say(w); const t = b.closest('.tile'); t.querySelector('.fb').innerHTML = y === a ? `<span class="good">✔ ${w}</span>` : `<span class="bad">✘ ${w}</span>`;
 if (y === a) { t.style.borderColor = 'var(--ok)'; t.querySelectorAll('button').forEach(x => x.classList.add('stepped')); } }
if (D.n === 6) TR.Blending = () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Name → sound → word!</h1>
 <div class="tile" style="max-width:900px;margin:0 auto;padding:24px 28px"><div class="train" id="tr" style="margin:0 auto"></div>
 <div class="row" style="margin-top:18px"><button class="btn" id="trb" data-step>🗣 Name</button><button class="btn soft" id="trn" data-step="r">Next word →</button></div><div class="fb" id="trc"></div></div>`,
 after: () => { const W = D.blend; let k = 0, ph = 0, cur = 0; const el = document.getElementById('tr'), b = document.getElementById('trb');
  const show = n => { cur = n; k = 0; ph = 0; el.innerHTML = '<span class="eng">🚂</span>' + [...W[n]].map(() => '<span class="wag">?</span>').join(''); b.textContent = '🗣 Name'; b.classList.remove('stepped'); document.getElementById('trc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const Ls = el.querySelectorAll('.wag'), w = W[cur];
   if (ph === 0) { Ls[k].textContent = w[k].toUpperCase(); Ls[k].classList.add('nm'); nm(w[k]); if (++k === Ls.length) { ph = 1; k = 0; b.textContent = '🔊 Sound'; } keep(b); return; }
   if (ph === 1) { Ls[k].textContent = w[k]; Ls[k].classList.remove('nm'); Ls[k].classList.add('on'); sound(w[k]); if (++k === Ls.length) { ph = 2; b.textContent = '🚂 Read!'; } keep(b); return; }
   if (ph === 2) { ph = 3; Ls.forEach(x => x.classList.add('rd')); say(w); b.textContent = '✔ ' + w; } };
  nextBtn('trn', W, show); } });
if (D.n === 7) TR.Blending = () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Read. Add e. Read again!</h1>
 <div class="tile" style="max-width:900px;margin:0 auto;padding:26px 30px"><div class="row tl" id="tl" style="gap:12px;min-height:130px"></div>
 <div class="row" style="margin-top:18px"><button class="btn" id="tlb" data-step>▶ Tap</button><button class="btn soft" id="tln" data-step="r">Next pair →</button></div><div class="fb" id="tlc"></div></div>`,
 after: () => { const W = D.blend.map(x => x.split(' — ')); let k = 0, ph = 0, cur = 0; const el = document.getElementById('tl'), b = document.getElementById('tlb');
  const show = n => { cur = n; k = 0; ph = 0; el.className = 'row tl'; el.innerHTML = [...W[n][0]].map(c => `<span class="tli">${c}</span>`).join('') + '<span class="tli te">e</span>'; b.textContent = '▶ Tap'; b.classList.remove('stepped'); document.getElementById('tlc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const [s, l] = W[cur], T = el.querySelectorAll('.tli:not(.te)'), f = document.getElementById('tlc');
   if (ph === 0) { T[k].classList.add('on'); sound(s[k]); if (++k === T.length) { ph = 1; b.textContent = '🔊 Read'; } keep(b); return; }
   if (ph === 1) { say(s); ph = 2; b.textContent = '✨ + e'; f.innerHTML = `<span class="good">${s}</span>`; keep(b); return; }
   if (ph === 2) { el.classList.add('mge'); const v = [...s].findIndex(c => 'aeiou'.includes(c)); T[v].classList.add('nm'); T[v].textContent = s[v].toUpperCase(); nm(s[v]); setTimeout(() => el.querySelector('.te').classList.add('dim'), 800); ph = 3; b.textContent = '🔊 Read'; keep(b); return; }
   if (ph === 3) { T.forEach(x => x.textContent = x.textContent.toLowerCase()); say(l); ph = 4; b.textContent = '✔ ' + l; f.innerHTML = `<span class="good">${s} → ${l}</span>`; } };
  nextBtn('tln', W, show); } });
function htAns(t, w, y) { say(w); if (t.classList.contains('hit')) return; if (y) { t.classList.add('hit'); t.style.borderColor = 'var(--ok)'; t.style.background = 'var(--ok-s)'; t.querySelector('.mk').textContent = '✔'; } else { t.querySelector('.mk').textContent = '✘'; t.style.borderColor = 'var(--red)'; setTimeout(() => { t.style.borderColor = ''; t.querySelector('.mk').textContent = ''; }, 800); }
 const left = [...document.querySelectorAll('.htile[data-step]')].filter(x => !x.classList.contains('hit')).length; document.getElementById('htf').innerHTML = left ? '' : '<span class="good">✔ All found!</span>'; }

// ===== Урок 10: ключ по миссиям, Blending «штамп», лестница слов, фразы с исключениями =====
if (D.n === 10) {
 TR['Code review'] = () => add({ t: 'Code review', html: () => `${lab('Code review')}<h1>Tap a mission. Say the sounds!</h1>
  <div class="crg">${D.groups.map(([m, g], k) => `<button class="tile crc" data-step data-k="${k}"><div class="crm">Mission ${m}</div><div class="row" style="gap:4px;flex-wrap:nowrap">${g.split(' ').map(u => u.includes('_') ? `<span class="crl">${u}</span>` : u.length > 1 && u !== 'qu' ? `<span class="dg">${[...u].map(c => glyph(c, 34)).join('')}</span>` : glyph(u[0], 34)).join('')}</div><div class="crt">${g.split(' ').map(u => `<b>${({ a_e: 'cake', i_e: 'bike', o_e: 'home', u_e: 'cube' })[u] || u}</b>`).join(' ')}</div></button>`).join('')}</div>`,
  after: () => document.querySelectorAll('.crc').forEach(c => c.onclick = () => { c.classList.add('open'); const U = D.groups[+c.dataset.k][1].split(' ');
   U.forEach((u, j) => setTimeout(() => u.includes('_') ? nm(u[0]) : sound(u === 'th' ? 'th_thin' : u === 'oo' ? 'oo_moon' : u), j * 750)); }) });
 // Blending «штамп»: каждое нажатие ставит печать — звук; у слова с волшебной e буква e серая с самого начала, гласная звучит именем
 TR.Blending = () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Stamp the sounds. Blend. Read!</h1>
  <div class="tile" style="max-width:900px;margin:0 auto;padding:26px 30px"><div class="row stp" id="sp" style="gap:16px;min-height:150px"></div>
  <div class="row" style="margin-top:18px"><button class="btn" id="spb" data-step>🔴 Stamp</button><button class="btn soft" id="spn" data-step="r">Next word →</button></div><div class="fb" id="spc"></div></div>`,
  after: () => { const W = D.blend; let k = 0, cur = 0, U = [], mg = false; const el = document.getElementById('sp'), b = document.getElementById('spb');
   const show = n => { cur = n; k = 0; U = units(W[n]); mg = /^[^aeiou]+[aeiou][^aeiou]e$/.test(W[n]); el.className = 'row stp'; el.innerHTML = U.map((u, j) => `<span class="spu${u.length > 1 ? ' two' : ''}${mg && j === U.length - 1 ? ' mute' : ''}">${u}</span>`).join(''); b.textContent = '🔴 Stamp'; b.classList.remove('stepped'); document.getElementById('spc').textContent = `${n + 1} / ${W.length}`; };
   b.onclick = () => { const Ss = el.querySelectorAll('.spu'), last = mg ? U.length - 1 : U.length;
    if (k < last) { Ss[k].classList.add('on'); if (mg && k === U.length - 3) nm(U[k]); else sound(dgFile(U[k], W[cur])); k++; b.textContent = k < last ? '🔴 Stamp' : '🔊 Read!'; keep(b); return; }
    if (!el.classList.contains('read')) { el.classList.add('read'); say(W[cur]); b.textContent = '✔ ' + W[cur]; } };
   nextBtn('spn', W, show); } });
 // Word ladder: слово меняется на один значок (сочетание — один значок), hat → hate — добавляется e; пройденные слова — ступеньки слева
 TR['Word ladder'] = () => add({ t: 'Word ladder', html: () => `${lab('Word ladder')}<h1>Tap the pink code. Read the new word!</h1>
  <div class="row" style="gap:36px;align-items:center;flex-wrap:nowrap"><div class="ldr" id="ldr"></div><div class="tile" style="padding:24px 30px;min-width:470px"><div class="row" id="wl" style="gap:10px;min-height:110px"></div><div class="fb" id="wlf"></div>
  <div class="row"><button class="btn soft" id="wln" data-step="r">Next →</button></div></div></div>`,
  after: () => { const CH = D.chain, el = document.getElementById('wl');
   const show = n => { const w = CH[n], nx = CH[n + 1], a = units(w), z = units(nx), add1 = z.length > a.length, ch = add1 ? [a.length] : a.map((u, j) => u !== z[j] ? j : -1).filter(j => j >= 0);
    el.innerHTML = (add1 ? [...a, '+'] : a).map((u, j) => `<button class="sbtn${u.length > 1 ? ' wide' : ''} ${ch.includes(j) ? 'chg' : ''}" ${ch.includes(j) ? 'data-step' : ''} data-j="${j}">${u}</button>`).join('');
    document.getElementById('ldr').innerHTML = CH.slice(0, n + 1).map((x, j) => `<div class="${j === n ? 'now' : ''}">${x}</div>`).join('');
    document.getElementById('wlf').textContent = `${n + 1} / ${CH.length - 1}`; say(w);
    el.querySelectorAll('.chg').forEach(x => x.onclick = () => { if (!x.classList.contains('chg')) return; x.classList.remove('chg'); x.classList.add('hit'); const u = z[+x.dataset.j]; x.textContent = u; if (!(add1 && u === 'e')) sound(dgFile(u, nx));
     if (!el.querySelector('.chg')) { setTimeout(() => say(nx), 700); document.getElementById('wlf').innerHTML = `<span class="good">${w} → ${nx}</span>`; document.getElementById('ldr').insertAdjacentHTML('beforeend', `<div class="now">${nx}</div>`); } }); };
   nextBtn('wln', CH.slice(0, -1), show); } });
 // Read: все слова-исключения курса + три фразы с ними
 TR.Read = () => add({ t: 'Read', html: () => `${lab('Tricky words')}<h1>All the tricky words! Read.</h1>
  <div class="row" style="gap:8px;max-width:1000px;margin:0 auto 18px">${D.trickyOld.map(w => `<button class="chip" style="font-size:26px;padding:6px 14px;color:var(--pur-d)" onclick="say('${w}')">${w}</button>`).join('')}</div>
  <div class="row" style="gap:16px">${D.read.map(([p]) => `<div class="tile" data-step onclick="say('${p.replace(/'/g, '')}')" style="padding:18px 22px;cursor:pointer"><div class="word" style="font-size:38px">${tw(p)}</div></div>`).join('')}</div>` });
}
D.train.forEach(k => TR[k]());
'''

JS_EXTRA = r'''
const XT = {
 'Code breaker': () => X.push({ t: 'Code breaker', html: () => `${lab('⭐ Extra', 'x')}<h1>Code breaker!</h1>
  <div class="tile" style="max-width:560px;margin:0 auto;padding:24px"><div id="cbw" style="min-height:80px"></div><div class="timer" id="cbt">0.0 s</div><input id="cbi" autocomplete="off" style="font:800 34px Lexend;width:220px;text-align:center;border:3px solid var(--line);border-radius:18px;padding:8px;margin-top:10px"><div class="fb" id="cbf"></div></div>`,
  after: () => { const W = D.cb; let n = 0, t0 = Date.now(); window._tm = setInterval(() => document.getElementById('cbt').textContent = ((Date.now() - t0) / 1000).toFixed(1) + ' s', 100);
   const show = () => { document.getElementById('cbw').innerHTML = coded(W[n], 'cbx', 58); const inp = document.getElementById('cbi'); inp.value = ''; inp.focus(); document.getElementById('cbf').textContent = `${n + 1} / ${W.length}`; };
   document.getElementById('cbi').oninput = e => { if (e.target.value.trim().toLowerCase() === W[n]) { say(W[n]); n++; if (n >= W.length) { clearInterval(window._tm); document.getElementById('cbw').innerHTML = '<div class="big">🏁</div>'; document.getElementById('cbf').innerHTML = `<span class="good">${W.length} / ${W.length} — cracked!</span>`; } else show(); } }; show(); } }),
 'Rhyme pairs': () => X.push({ t: 'Rhyme pairs', html: () => `${lab('⭐ Extra', 'x')}<h1>Find the rhymes!</h1><div id="rh" class="rh" style="display:grid;grid-template-columns:repeat(4,150px);gap:12px;justify-content:center"></div><div class="fb" id="rhf"></div>`,
  after: () => { const c = []; D.rhyme.forEach(([a, b], k) => { c.push({ key: k, w: a, html: `<span style="font:800 40px Lexend">${a}</span>` }); c.push({ key: k, w: b, html: `<span style="font:800 40px Lexend">${b}</span>` }); });
   pairGame('rh', c.sort(() => Math.random() - .5), d => { document.getElementById('rhf').innerHTML = `<span class="good">${d} / ${D.rhyme.length}</span>`; }); } }),
 // Bingo на слух (в Extra урока 4): учитель или 🔊 называет слово
 'Bingo': () => X.push({ t: 'Bingo', html: () => `${lab('⭐ Extra', 'x')}<h1>Listen. Find it. Bingo!</h1>
  <div class="row" style="gap:34px;align-items:center"><div id="bg" style="display:grid;grid-template-columns:repeat(3,160px);gap:12px">${D.bingo.map(w => `<button class="chip" data-w="${w}" style="height:96px;font-size:40px;padding:0">${w}</button>`).join('')}</div>
  <div style="width:250px;text-align:center"><button class="btn" id="bgc" data-step="r" style="font-size:24px;padding:14px 26px">🔊 Call</button><div class="row" style="margin-top:10px"><button class="btn soft" id="bgr">🔁 Again</button></div><div class="fb" id="bgf" style="margin-top:14px;min-height:70px"></div></div></div>`,
  after: () => { const g = document.getElementById('bg'), f = document.getElementById('bgf'), c = document.getElementById('bgc'); const order = [...D.bingo].sort(() => Math.random() - .5); let k = -1, bingo = false;
   const cell = w => g.querySelector(`[data-w="${w}"]`);
   const lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
   const check = () => { const hit = [...g.children].map(x => x.classList.contains('hit')); if (!bingo && lines.some(l => l.every(j => hit[j]))) { bingo = true; f.innerHTML = '<span class="good" style="font-size:34px">BINGO! 🎉</span>'; } };
   c.onclick = () => { if (k >= 0 && k < order.length && !cell(order[k]).classList.contains('hit')) { cell(order[k]).classList.add('hit', 'shown'); check(); } k++; if (k >= order.length) { c.textContent = '🏁'; c.disabled = true; return; } say(order[k]); if (!bingo) f.textContent = `${k + 1} / ${order.length}`; };
   document.getElementById('bgr').onclick = () => { if (k >= 0 && k < order.length) say(order[k]); };
   g.querySelectorAll('.chip').forEach(x => x.onclick = () => { if (k < 0 || x.classList.contains('hit')) return; if (x.dataset.w === order[k]) { x.classList.add('hit'); say(x.dataset.w); check(); } else { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 600); } }); } }),
 'Memory': () => X.push({ t: 'Memory', html: () => `${lab('⭐ Extra', 'x')}<h1>Memory: word + picture</h1><div id="mm" style="display:grid;grid-template-columns:repeat(4,150px);gap:12px;justify-content:center"></div><div class="fb" id="mmf"></div>`,
  after: () => { const c = []; D.memory.forEach(w => { c.push({ key: w, w, html: `<span style="font:800 40px Lexend">${w}</span>` }); c.push({ key: w, w: '', html: img(PIC[w], 'max-width:130px;max-height:130px') }); });
   pairGame('mm', c.sort(() => Math.random() - .5), d => { document.getElementById('mmf').innerHTML = `<span class="good">${d} / ${D.memory.length}</span>`; }); } }),
 'Spot the mistake': () => X.push({ t: 'Spot the mistake', html: () => `${lab('⭐ Extra', 'x')}<h1>Spot the mistake! Tap the wrong letter.</h1><div class="row" style="gap:14px;max-width:1100px;margin:0 auto">
  ${D.fix.map(([w, bad]) => `<div class="tile tf" style="display:block;width:208px;padding:10px 6px;margin:0"><div style="height:120px;display:grid;place-items:center">${img(PIC[w], 'max-height:116px;max-width:170px')}</div><span class="row" style="gap:4px;margin-top:8px;flex-wrap:nowrap">${[...bad].map((l, k) => `<button class="sbtn" style="height:58px;min-width:34px;padding:0 4px;font-size:32px" onclick="fixAns(this,${k},'${w}','${bad}')">${l}</button>`).join('')}</span><div class="fb" style="min-height:34px;margin:4px 0 0"></div></div>`).join('')}</div>` }),
 'Word search': () => X.push({ t: 'Word search', html: () => `${lab('⭐ Extra', 'x')}<h1>Find ${D.ws.w.length} words!</h1><div class="row" style="gap:30px"><div class="ws" id="ws"></div><div class="word" style="font-size:28px;line-height:1.5" id="wsl">${D.ws.w.join('<br>')}</div></div><div class="fb" id="wsf"></div>`, after: () => wsInit() }),
 // уроки 6–7
 'Secret word': () => X.push({ t: 'Secret word', html: () => `${lab('⭐ Extra', 'x')}<h1>Secret word! Tap. ${D.n >= 8 ? 'Say the sounds.' : ''} Read.</h1>
 <div class="tile" style="max-width:640px;margin:0 auto;padding:28px;background:var(--pur-s);border-color:#DCD3FF"><div id="sw"></div><div class="fb" id="swf" style="min-height:50px"></div>
 <div class="row"><button class="btn soft" id="swn" data-step="r">Next word →</button></div></div>`,
  after: () => { const W = D.secret; let n = 0;
   const show = () => { document.getElementById('sw').innerHTML = coded(W[n], 'swx', 96, []); document.getElementById('swf').textContent = `${n + 1} / ${W.length}`;
    document.querySelectorAll('#swx .gl').forEach(g => g.onclick = () => { const pr = g.parentElement, two = pr.classList.contains('dg'), gs = two ? [...pr.children] : [g]; gs.forEach(x => { x.querySelector('.lt').textContent = x.dataset.c; x.classList.add('done'); }); if (D.n >= 8) sound(two ? dgFile(pr.dataset.dg, W[n]) : g.dataset.l); else nm(g.dataset.l); if (!document.querySelector('#swx .gl:not(.done)')) { document.getElementById('swf').innerHTML = `<span class="good" style="font-size:34px">🔓 ${W[n]}</span>`; setTimeout(() => say(W[n]), 600); } }); };
   document.getElementById('swn').onclick = () => { if (n === W.length - 1) { go(0); return; } n++; show(); if (n === W.length - 1) document.getElementById('swn').textContent = '✔ Done'; }; show(); } }),
 'Missing letter': () => X.push({ t: 'Missing letter', html: () => `${lab('⭐ Extra', 'x')}<h1>${D.mlOpts ? 'Which double code is missing?' : 'Which vowel is missing?'}</h1><div style="max-width:760px;margin:0 auto">
 ${D.ml.map(([m, a, w]) => `<div class="tf" style="grid-template-columns:110px 170px 1fr;margin:4px 0;padding-top:0;padding-bottom:0"><span>${img(PIC[w], 'max-height:62px;max-width:90px')}</span><span class="word" style="font-size:40px">${m.replace(/_+/, x => `<span style="color:var(--pink)">${x}</span>`)}</span><span class="row" style="justify-content:flex-start;gap:8px">${(D.mlOpts || ['a', 'e', 'i', 'o', 'u']).map(o => `<button class="btn soft" style="padding:8px 18px;font-size:28px" ${o === a ? 'data-step' : ''} onclick="mlAns(this,'${o}','${a}','${w}')">${o}</button>`).join('')}</span></div>`).join('')}</div>` }),
 'Word chain': () => X.push({ t: 'Word chain', html: () => `${lab('⭐ Extra', 'x')}<h1>One letter changes. Read!</h1>
 <div class="tile" style="max-width:760px;margin:0 auto;padding:26px"><div class="row" style="gap:24px;align-items:center"><div class="word" id="wcp" style="font-size:46px;color:var(--mute);min-width:150px"></div><div style="font-size:44px;color:var(--mute)">→</div><div class="big" id="wc" style="letter-spacing:.06em;min-width:230px"></div></div><div class="fb" id="wcf"></div>
 <div class="row" style="margin-top:8px"><button class="btn" id="wcn" data-step="r">Next →</button></div></div>`,
  after: () => { const CH = D.chain; let n = 0;
   const show = () => { const w = CH[n], pr = CH[n - 1]; document.getElementById('wcp').textContent = pr || '…'; document.getElementById('wc').innerHTML = [...w].map((c, k) => `<span style="color:${pr && pr[k] !== c ? 'var(--pink)' : 'var(--ink)'}">${c}</span>`).join(''); document.getElementById('wcf').textContent = `${n + 1} / ${CH.length}`; say(w); };
   document.getElementById('wcn').onclick = () => { if (n === CH.length - 1) { go(0); return; } n++; show(); if (n === CH.length - 1) document.getElementById('wcn').textContent = '✔ Done'; }; show(); } }),
};
D.extra.forEach(k => XT[k]());
'''

# ===== Уроки 8–9: «двойные коды» (сочетания) =====
CSS += r'''
/* уроки 8–9: сочетания — два значка склеены; Double code; Blending «магнит» (8) и «камни» (9) */
.dg{display:inline-flex;gap:0;align-items:flex-end;border:2.5px solid var(--pur);border-radius:12px;padding:2px 3px;background:rgba(255,255,255,.75)}
.dgx{display:flex;justify-content:center;align-items:flex-end;gap:110px;padding:20px 40px;margin:0 auto;width:max-content;border:4px dashed #CFC8E4;border-radius:30px;cursor:pointer;transition:gap .6s cubic-bezier(.3,1.3,.5,1),border-color .4s,background .4s}
.dgx .dgl{display:flex;flex-direction:column;align-items:center;gap:6px}
.dgx .dgl b{font:800 56px Lexend;color:var(--ink)}
.dgx.on{gap:6px;border:4px solid var(--pur);background:var(--pur-s)}
.dgx.on .dgl b{color:var(--red)}
.dgo{opacity:0;transition:opacity .5s;text-align:center;margin-top:14px}.dgo.on{opacity:1}
.mg .mgu{display:inline-flex;gap:30px;transition:gap .6s cubic-bezier(.3,1.3,.5,1)}
.mg .mgl{width:96px;height:118px;border-radius:18px;background:#fff;border:3px solid var(--line);display:grid;place-items:center;font:800 74px Lexend;color:#B8B0D4;transition:all .4s}
.mg .mgu.on .mgl{color:var(--ink);border-color:var(--pur)}
.mg .mgu.two .mgl{border-style:dashed}
.mg .mgu.two.on{gap:0}
.mg .mgu.two.on .mgl{border-style:solid;border-color:var(--red);background:var(--red-s);color:var(--red)}
.mg .mgu.two.on .mgl:first-child{border-radius:18px 0 0 18px;border-right-width:0}
.mg .mgu.two.on .mgl:last-child{border-radius:0 18px 18px 0;border-left-width:0}
.mg.read .mgl{color:var(--ok)!important;border-color:var(--ok)!important;background:var(--ok-s)!important}
.stn{display:flex;gap:16px;align-items:flex-end;padding:56px 18px 18px;min-width:560px;justify-content:center;background:linear-gradient(transparent 62%,#D7ECF7 62%);border-radius:18px}
.sto{position:relative;min-width:100px;padding:0 12px;height:88px;border-radius:50% 50% 44% 44%;background:#E4DFF1;display:grid;place-items:center;font:800 62px Lexend;color:#9C94B8;box-shadow:0 8px 0 #B9B1D2;transition:all .35s}
.sto.on{background:#fff;color:var(--ink);box-shadow:0 8px 0 var(--pur)}
.sto.two.on{color:var(--red)}
.sto .ag{position:absolute;top:-50px;left:50%;margin-left:-22px;font-size:40px;font-style:normal;opacity:0}
.sto.here .ag{opacity:1;animation:hop .45s}
@keyframes hop{0%{transform:translateY(18px)}50%{transform:translateY(-16px)}100%{transform:none}}
.stn.read .sto{background:var(--ok-s);color:var(--ok);box-shadow:0 8px 0 var(--ok)}
.mag.wide{width:110px}
.ssl .chip{font-size:22px;padding:6px 12px}
.chip.cdc{padding:8px 12px;background:#fff}.chip.cdc .coded{gap:10px}.chip.cdc .gl .lt{height:0;font-size:0}.chip.cdc .gl.nw{outline:none}
.rkt{height:190px;border-left:4px dashed var(--line);margin:0 auto 6px;width:90px;position:relative}
.rkt #rk{position:absolute;bottom:0;left:6px;transition:bottom .35s}
.rkc.hit{background:var(--ok-s);border-color:var(--ok)}
'''

JS89 = r'''
// ===== Уроки 8–9: сочетания — «двойные коды» (два знакомых значка склеены, звук один) =====
const DGS = D.dgAll || [];
const THIS = ['this', 'that', 'then', 'them', 'than', 'the'], OOB = ['book', 'look', 'cook', 'good', 'took', 'foot', 'wood', 'hook'];
const units = w => w.toLowerCase().match(new RegExp((DGS.length ? DGS.join('|') + '|' : '') + '.', 'g'));
// файл звука сочетания: th и oo звучат по-разному — смотрим на слово
const dgFile = (u, w) => u === 'th' ? (THIS.includes(w.toLowerCase()) ? 'th_this' : 'th_thin') : u === 'oo' ? (OOB.includes(w.toLowerCase()) ? 'oo_book' : 'oo_moon') : u;
function dgGlue(h) { const t = document.createElement('template'); t.innerHTML = h;
 t.content.querySelectorAll('.w').forEach(w => { const gs = [...w.children]; for (let k = 0; k < gs.length - 1; k++) { const a = gs[k], b = gs[k + 1];
  if (a.classList.contains('gl') && b.classList.contains('gl') && DGS.includes(a.dataset.l + b.dataset.l)) { const s = document.createElement('span'); s.className = 'dg'; s.dataset.dg = a.dataset.l + b.dataset.l; a.before(s); s.append(a, b); k++; } } });
 return t.innerHTML; }
if (DGS.length) { const c0 = coded; coded = (...a) => dgGlue(c0(...a)); }
// Double code — вместо New code: два значка съезжаются и склеиваются, звучит сочетание
TR['Double code'] = () => D.dg.forEach(([g, f, w, ipa], n) => add({ t: `Double code · ${g} /${ipa}/`, html: () => `${lab(`Double code · ${n + 1} / ${D.dg.length}`)}<h1>Two codes — one sound!</h1>
 <div class="row" style="gap:44px;align-items:center;flex-wrap:nowrap"><div class="dgx" id="dgx" data-step="1"><span class="dgl">${glyph(g[0], 140)}<b>${g[0]}</b></span><span class="dgl">${glyph(g[1], 140)}<b>${g[1]}</b></span></div>
 <div class="dgo" id="dgo" style="width:360px"><div class="nc-say" style="font-size:28px">${g[0]} + ${g[1]} = <b style="color:var(--red)">${g}</b><br>sound <b>/${ipa}/</b></div>
 <div class="word" style="font-size:clamp(60px,6.4vw,84px)">${w.replace(g, `<span style="color:var(--red)">${g}</span>`)}</div>
 <button class="btn soft" data-step="2" style="font-size:22px" onclick="sound('${f}')">🔊 /${ipa}/</button></div></div>`,
 after: () => { const x = document.getElementById('dgx'); x.onclick = () => { sound(f); if (x.classList.contains('on')) return; x.classList.add('on'); setTimeout(() => document.getElementById('dgo').classList.add('on'), 500); }; } }));
// Write it: сочетание пишем знакомыми буквами — две прописи рядом
if (D.n >= 8) TR.write = () => add({ t: 'Write it', html: () => `${lab('Write it')}<h1>Look. Write.</h1>
 <div class="row" style="gap:20px">${D.glyphs.map(g => `<div class="tile" style="padding:8px;width:min(340px,31%)"><div style="display:flex;gap:4px">${[...g].map(l => `<img src="${MED}write2/${l}.svg" alt="" style="width:50%;border-radius:10px">`).join('')}</div><div class="word" style="font-size:44px;color:var(--red)">${g}</div></div>`).join('')}</div>` });
// Listen & choose урока 8: слово звучит, варианты отличаются сочетанием (ship — sip — chip)
if (D.n === 8) TR['Listen & choose'] = () => add({ t: 'Listen & choose', html: () => `${lab('Listen & choose')}<h1>Listen. Tap the word.</h1>
 <div style="max-width:820px;margin:0 auto">${D.lc.map(([w, o], k) => `<div class="tf" style="grid-template-columns:auto 1fr"><button class="btn soft" data-step="${2 * k + 1}" onclick="say('${w}')">🔊 ${k + 1}</button><span class="row" style="justify-content:flex-start;gap:12px">${o.map(x => `<button class="chip" ${x === w ? `data-step="${2 * k + 2}"` : ''} onclick="lcAns(this,'${x}','${w}')">${x}</button>`).join('')}</span></div>`).join('')}</div>` });
// Spot the mistake в тренировке урока 8: ошибка — в сочетании (thip → ship, thips → chips)
if (D.n === 8) TR['Spot the mistake'] = () => add({ t: 'Spot the mistake', html: () => `${lab('Spot the mistake')}<h1>Look at the picture. Tap the wrong letter!</h1><div class="row" style="gap:14px;max-width:1100px;margin:0 auto">
 ${D.fix.map(([w, bad]) => `<div class="tile tf" style="display:block;width:208px;padding:10px 6px;margin:0"><div style="height:120px;display:grid;place-items:center">${img(PIC[w], 'max-height:116px;max-width:170px')}</div><span class="row" style="gap:4px;margin-top:8px;flex-wrap:nowrap">${[...bad].map((l, k) => `<button class="sbtn" style="height:58px;min-width:34px;padding:0 4px;font-size:32px" ${w[k] !== l ? 'data-step' : ''} onclick="fixAns(this,${k},'${w}','${bad}')">${l}</button>`).join('')}</span><div class="fb" style="min-height:34px;margin:4px 0 0"></div></div>`).join('')}</div>` });
// Blending урока 8 — «магнит»: две буквы сочетания стоят порознь и по нажатию слипаются в одну плитку
if (D.n === 8) TR.Blending = () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Magnet! Two letters stick — one sound.</h1>
 <div class="tile" style="max-width:900px;margin:0 auto;padding:26px 30px"><div class="row mg" id="mg" style="gap:26px;min-height:140px"></div>
 <div class="row" style="margin-top:18px"><button class="btn" id="mgb" data-step>🧲 Tap</button><button class="btn soft" id="mgn" data-step="r">Next word →</button></div><div class="fb" id="mgc"></div></div>`,
 after: () => { const W = D.blend; let k = 0, cur = 0, U = []; const el = document.getElementById('mg'), b = document.getElementById('mgb');
  const show = n => { cur = n; k = 0; U = units(W[n]); el.className = 'row mg'; el.innerHTML = U.map(u => `<span class="mgu${u.length > 1 ? ' two' : ''}">${[...u].map(c => `<span class="mgl">${c}</span>`).join('')}</span>`).join(''); b.textContent = '🧲 Tap'; b.classList.remove('stepped'); document.getElementById('mgc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const Us = el.querySelectorAll('.mgu');
   if (k < U.length) { Us[k].classList.add('on'); sound(dgFile(U[k], W[cur])); k++; b.textContent = k < U.length ? '🧲 Tap' : '🔊 Read!'; keep(b); return; }
   if (!el.classList.contains('read')) { el.classList.add('read'); say(W[cur]); b.textContent = '✔ ' + W[cur]; } };
  nextBtn('mgn', W, show); } });
// Blending урока 9 — «камни через ручей»: агент прыгает с камня на камень, сочетание — один камень
if (D.n === 9) TR.Blending = () => add({ t: 'Blending', html: () => `${lab('Blending')}<h1>Hop on the stones. Read!</h1>
 <div class="tile" style="max-width:960px;margin:0 auto;padding:24px 28px;display:flex;gap:24px;align-items:center;justify-content:center">
 <div><div class="stn" id="st"></div><div class="row" style="margin-top:14px"><button class="btn" id="stb" data-step>🐾 Hop</button><button class="btn soft" id="stn" data-step="r">Next word →</button></div><div class="fb" id="stc"></div></div>
 <div id="stp" class="blp">🏝️</div></div>`,
 after: () => { const W = D.blend; let k = 0, cur = 0, U = []; const el = document.getElementById('st'), b = document.getElementById('stb'), p = document.getElementById('stp');
  const show = n => { cur = n; k = 0; U = units(W[n]); el.className = 'stn'; el.innerHTML = U.map(u => `<span class="sto${u.length > 1 ? ' two' : ''}"><i class="ag">🕵️</i>${u}</span>`).join(''); p.innerHTML = '🏝️'; p.classList.remove('on'); b.textContent = '🐾 Hop'; b.classList.remove('stepped'); document.getElementById('stc').textContent = `${n + 1} / ${W.length}`; };
  b.onclick = () => { const Ss = el.querySelectorAll('.sto');
   if (k < U.length) { Ss.forEach(x => x.classList.remove('here')); Ss[k].classList.add('on', 'here'); sound(dgFile(U[k], W[cur])); k++; b.textContent = k < U.length ? '🐾 Hop' : '🏝️ Read!'; keep(b); return; }
   if (!el.classList.contains('read')) { Ss.forEach(x => x.classList.remove('here')); el.classList.add('read'); p.classList.add('on'); p.innerHTML = allPic(W) ? pic(W[cur], 'max-width:180px') : '<span class="good" style="font-size:70px">✔</span>'; say(W[cur]); b.textContent = '✔ ' + W[cur]; } };
  nextBtn('stn', W, show); } });
// Sound sort урока 9: четыре столбика-звука с картинкой-опорой (tree, moon, book, car); у oo два столбика
if (D.n === 9) TR['Sound sort'] = () => add({ t: 'Sound sort', html: () => `${lab('Sound sort')}<h1>Read. Which sound? Sort the words.</h1>
 <div class="row" id="ssw" style="gap:8px;margin-bottom:12px">${D.dsort.words.map(([w, c]) => `<button class="chip" data-w="${w}" data-c="${c}" style="font-size:28px;padding:8px 16px">${w}</button>`).join('')}</div>
 <div class="row" style="gap:14px;align-items:stretch">${D.dsort.cols.map(([g, f, a], c) => `<div class="tile ssc" data-c="${c}" style="width:228px;min-height:186px;cursor:pointer;padding:8px 10px">${img(PIC[a], 'max-height:62px;max-width:100px')}<div class="row" style="gap:8px;margin-top:4px;flex-wrap:nowrap"><b style="font:800 40px Lexend;color:var(--red)">${g}</b><button class="btn soft lsb" onclick="event.stopPropagation();sound('${f}')">🔊</button></div><div class="row ssl" style="gap:6px;margin-top:8px"></div></div>`).join('')}</div>
 <div class="row"><button class="btn soft" id="ssa" data-step="r">👁 Show one</button></div>`,
 after: () => { let sel = null;
  const put = x => { const c = document.querySelector(`.ssc[data-c="${x.dataset.c}"] .ssl`); x.classList.remove('sel'); x.classList.add('hit'); x.onclick = null; c.appendChild(x); say(x.dataset.w); sel = null; if (!document.querySelector('#ssw .chip')) document.getElementById('ssa').textContent = '✔ Done →'; };
  document.querySelectorAll('#ssw .chip').forEach(x => x.onclick = () => { document.querySelectorAll('#ssw .chip').forEach(y => y.classList.remove('sel')); x.classList.add('sel'); sel = x; });
  document.querySelectorAll('.ssc').forEach(c => c.onclick = () => { if (!sel) return; if (sel.dataset.c === c.dataset.c) put(sel); else { c.classList.add('miss'); setTimeout(() => c.classList.remove('miss'), 600); } });
  document.getElementById('ssa').onclick = () => { const x = document.querySelector('#ssw .chip'); if (x) put(x); else go(i + 1); }; } });
// Word building урока 9: по картинке, сочетание — один магнит
if (D.n >= 9) TR['Word building'] = () => add({ t: 'Word building', html: () => `${lab('Word building')}<h1>Look. Make the word.</h1>
 <div class="row" style="gap:30px;align-items:center"><div id="wbp" style="width:260px;display:grid;place-items:center;min-height:200px"></div><div><div class="row" id="wbs"></div><div class="row" id="wbt" style="margin-top:16px"></div><div class="fb" id="wbf"></div>
 <div class="row"><button class="btn soft" id="wbn" data-step="r">Next →</button></div></div></div>`,
 after: () => { const W = D.build, C = ['#B8322A', '#1F3352', '#C08A2E', '#3C8A5A', '#2F6E7A']; let got = [], U = [];
  const draw = n => { const w = W[n]; U = units(w); got = []; document.getElementById('wbp').innerHTML = pic(w, 'max-height:200px');
   const pool = [...U, ...['ee', 'oo', 'ar', 'sh', 't', 'n', 'k', 'p'].filter(x => !U.includes(x)).sort(() => Math.random() - .5).slice(0, 3)];
   document.getElementById('wbt').innerHTML = pool.sort(() => Math.random() - .5).map((l, k) => `<button class="mag${l.length > 1 ? ' wide' : ''}" data-l="${l}" style="background:${C[k % 5]}">${l}</button>`).join('');
   document.querySelectorAll('#wbt .mag').forEach(t => t.onclick = () => { if (got.length >= U.length) return; t.dataset.used = got.length; got.push(t.dataset.l); t.style.visibility = 'hidden'; sound(dgFile(t.dataset.l, w)); upd(n); }); upd(n); };
  const upd = n => { const w = W[n]; document.getElementById('wbs').innerHTML = U.map((_, k) => `<div class="slot" data-k="${k}" style="width:auto;min-width:72px;padding:0 6px">${got[k] || ''}</div>`).join('');
   document.querySelectorAll('#wbs .slot').forEach(s => s.onclick = () => { const k = +s.dataset.k; if (k !== got.length - 1) return; got.pop(); const t = [...document.querySelectorAll('#wbt .mag')].find(t => t.dataset.used == k); if (t) { t.style.visibility = 'visible'; delete t.dataset.used; } upd(n); });
   const f = document.getElementById('wbf'), ok = got.length === U.length && got.join('') === w;
   if (got.length === U.length) f.innerHTML = ok ? `<span class="good">✔ ${w}!</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = `${n + 1} / ${W.length}`;
   if (ok) say(w); };
  nextBtn('wbn', W, draw); } });
// Sentence builder урока 9: слова-карточки пришли шифром — расшифровать и сложить фразу
if (D.n >= 9) TR['Sentence builder'] = () => add({ t: 'Sentence builder', html: () => `${lab('Sentence builder')}<h1>Read the code. Make the sentence.</h1>
 <div class="row" style="gap:28px;align-items:center"><div id="sbp" style="width:220px;display:grid;place-items:center"></div><div style="max-width:800px"><div class="row" id="sbs" style="gap:8px;min-height:84px"></div><div class="row" id="sbt" style="margin-top:16px;gap:10px"></div><div class="fb" id="sbf"></div>
 <div class="row"><button class="btn soft" id="sba" data-step>👁 Answer</button><button class="btn soft" id="sbn" data-step="r">Next →</button></div></div></div>`,
 after: () => { const W = D.sb; let got = [], toks = [];
  const draw = n => { toks = W[n][0].split(' '); got = []; document.getElementById('sbp').innerHTML = img(W[n][1], 'max-width:210px;max-height:200px'); document.getElementById('sba').classList.remove('stepped');
   document.getElementById('sbt').innerHTML = toks.map((_, k) => k).sort(() => Math.random() - .5).map(k => `<button class="chip cdc" data-k="${k}">${coded(toks[k], 'sbc' + k, 38)}</button>`).join('');
   document.querySelectorAll('#sbt .chip').forEach(x => x.onclick = () => { if (x.style.visibility === 'hidden') return; got.push(+x.dataset.k); x.style.visibility = 'hidden'; upd(n); }); upd(n); };
  const upd = n => { const s = W[n][0]; document.getElementById('sbs').innerHTML = got.map((k, j) => `<button class="chip on" data-j="${j}">${toks[k]}</button>`).join('') || '<span class="fb">…</span>';
   document.querySelectorAll('#sbs .chip').forEach(x => x.onclick = () => { if (+x.dataset.j !== got.length - 1) return; const k = got.pop(); document.querySelector(`#sbt .chip[data-k="${k}"]`).style.visibility = 'visible'; upd(n); });
   const f = document.getElementById('sbf'), ok = got.map(k => toks[k]).join(' ') === s; if (got.length === toks.length) f.innerHTML = ok ? `<span class="good">✔ ${s}</span>` : '<span class="bad">Try again ↺</span>'; else f.textContent = `${n + 1} / ${W.length}`; if (ok) say(s); };
  document.getElementById('sba').onclick = () => { const n = n_.sbn; document.querySelectorAll('#sbt .chip').forEach(x => x.style.visibility = 'hidden'); got = toks.map((_, k) => k); upd(n); };
  nextBtn('sbn', W, draw); } });
// Speed run урока 9 — «ракета»: прочитать слова по порядку, нажимая каждое; ↺ Again — отдельной строкой ниже
if (D.n === 9) TR['Speed run'] = () => add({ t: 'Speed run 🚀', html: () => `${lab('Speed run')}<h1>Read and tap each word. Launch the rocket!</h1>
 <div class="row" style="gap:36px;align-items:center"><div id="rkw" style="display:grid;grid-template-columns:repeat(4,160px);gap:12px">${D.rocket.map((w, k) => `<button class="chip rkc" data-k="${k}" ${k ? '' : 'data-step'} style="height:80px;font-size:36px">${w}</button>`).join('')}</div>
 <div style="width:190px;text-align:center"><div class="rkt"><div id="rk" style="font-size:62px">🚀</div></div><div class="timer" id="rkt">0.0 s</div><div class="fb" id="rkf" style="min-height:50px;font-size:20px"></div></div></div>
 <div class="row" style="margin-top:26px"><button class="btn soft" id="rka" style="display:none;font-size:18px;padding:10px 20px">↺ Again</button></div>`,
 after: () => { const W = D.rocket, KEY = 'rc10_rocket_u' + D.n; let n = 0, t0 = null, best = null; const f = document.getElementById('rkf'), r = document.getElementById('rk'), ag = document.getElementById('rka');
  try { best = +localStorage.getItem(KEY) || null; } catch (e) {} if (best) f.textContent = '🏆 Best: ' + best.toFixed(1) + ' s';
  const cs = [...document.querySelectorAll('.rkc')];
  cs.forEach(x => x.onclick = () => { if (+x.dataset.k !== n) { x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 400); return; }
   if (n === 0) { t0 = Date.now(); window._tm = setInterval(() => document.getElementById('rkt').textContent = ((Date.now() - t0) / 1000).toFixed(1) + ' s', 100); }
   x.classList.add('hit'); n++; r.style.bottom = Math.round(130 * n / W.length) + 'px'; if (cs[n]) cs[n].dataset.step = '';
   if (n === W.length) { clearInterval(window._tm); const sec = Math.round((Date.now() - t0) / 100) / 10; document.getElementById('rkt').textContent = sec.toFixed(1) + ' s'; r.textContent = '🚀';
    if (!best || sec < best) { best = sec; try { localStorage.setItem(KEY, sec); } catch (e) {} f.innerHTML = `<span class="good">🏆 New record: ${sec.toFixed(1)} s!</span>`; } else f.textContent = `${sec.toFixed(1)} s · best ${best.toFixed(1)} s`; ag.style.display = ''; } });
  ag.onclick = () => { n = 0; cs.forEach(x => x.classList.remove('hit')); r.style.bottom = '0px'; r.textContent = '🚀'; document.getElementById('rkt').textContent = '0.0 s'; ag.style.display = 'none'; }; } });
'''

XT89 = r'''
// Real or fake урока 8 — «под другим соусом»: слова открыты, все сразу; настоящее или «инопланетное»
XT['Real or fake?'] = () => X.push({ t: 'Real or fake?', html: () => `${lab('⭐ Extra', 'x')}<h1>Real word or alien word? 👽</h1>
 <div class="row" style="gap:12px;max-width:1000px;margin:0 auto">${D.fake.map(([w, y]) => `<div class="tile" style="width:220px;padding:10px"><div class="word" style="font-size:44px">${w}</div><div class="row" style="gap:8px;margin-top:6px;flex-wrap:nowrap"><button class="btn soft lsb" ${y ? 'data-step' : ''} onclick="rfx(this,${y},1,'${w}')">✔ real</button><button class="btn soft lsb" ${y ? '' : 'data-step'} onclick="rfx(this,${y},0,'${w}')">👽 alien</button></div></div>`).join('')}</div>` });
function rfx(b, y, a, w) { const t = b.closest('.tile'); if (y === a) { t.style.borderColor = 'var(--ok)'; t.style.background = 'var(--ok-s)'; t.querySelectorAll('button').forEach(x => x.classList.add('stepped')); if (y) say(w); } else { t.style.borderColor = 'var(--red)'; setTimeout(() => t.style.borderColor = '', 700); } }
'''

JS_TRAIN = JS_TRAIN.replace("D.train.forEach(k => TR[k]());", JS89 + "D.train.forEach(k => TR[k]());")
JS_EXTRA = JS_EXTRA.replace("D.extra.forEach(k => XT[k]());", XT89 + "D.extra.forEach(k => XT[k]());")

REVEAL10 = r"""add({ t: 'Agent X', html: () => `${lab('🕵️ Agent X')}<h1>Who is Agent X?</h1>
 <div class="row" style="gap:44px;align-items:center"><button class="tile axr" id="axr" data-step><img src="${MED}geroi/agx_arms.webp" alt=""><span class="axq">?</span></button>
 <div style="max-width:440px;text-align:center"><div class="big" id="axt" style="opacity:0;transition:opacity .8s;color:var(--pur)">${tw('I am Agent X!')}</div><div class="fb" style="font-size:22px">Tap!</div></div></div>`,
 after: () => { const b = document.getElementById('axr'); b.onclick = () => { b.classList.add('open'); document.getElementById('axt').style.opacity = 1; say('I am Agent X!'); }; } });
"""
CERT10 = r"""add({ t: 'Certificate', html: () => `${lab('🏆 Code Club', 'ok')}<h1>You are a decoder!</h1>
 <div class="cert"><img src="${MED}geroi/agx_card.webp" alt="" class="cimg"><div class="cbody"><div class="ct1">Reading Club 10+ · Code Club</div><div class="ct2">Certificate</div>
 <div class="ct3">Agent <input id="cname" placeholder="your name" autocomplete="off" maxlength="22"></div><div class="ct4">is a <b>DECODER</b></div>
 <div class="ct5">can read ${D.words} words<br>a – z · magic e · sh ch th · ee oo ar</div></div><div class="cstamp">DECODED</div></div>
 <div class="row" style="margin-top:14px"><button class="btn" id="cdl">⬇ Save the certificate</button></div><div class="fb" id="cdf"></div>`,
 after: () => { document.getElementById('cdl').onclick = certSave; } });
// сертификат картинкой: canvas 1600×900 (как в Halloween), картинки с crossOrigin — иначе canvas не сохранить
function certSave() { const c = document.createElement('canvas'); c.width = 1600; c.height = 900; const x = c.getContext('2d'), nmv = (document.getElementById('cname').value || '').trim() || 'Agent';
 const im = Object.assign(new Image(), { crossOrigin: 'anonymous' });
 const draw = ok => { const g = x.createLinearGradient(0, 0, 1600, 900); g.addColorStop(0, '#FFF8E8'); g.addColorStop(1, '#EFE6FF'); x.fillStyle = g; x.fillRect(0, 0, 1600, 900);
  x.strokeStyle = '#5B3FB0'; x.lineWidth = 14; x.strokeRect(30, 30, 1540, 840); x.strokeStyle = '#C08A2E'; x.lineWidth = 4; x.strokeRect(58, 58, 1484, 784);
  if (ok) { const h = 720, w = h * im.width / im.height; x.drawImage(im, 1500 - w, 110, w, h); }
  x.fillStyle = '#5B3FB0'; x.font = '700 44px Lexend, sans-serif'; x.fillText('Reading Club 10+ · Code Club', 120, 180);
  x.fillStyle = '#1F1A33'; x.font = '800 110px Lexend, sans-serif'; x.fillText('CERTIFICATE', 120, 320);
  x.font = '700 50px Lexend, sans-serif'; x.fillText('Agent ' + nmv, 120, 450); x.font = '800 74px Lexend, sans-serif'; x.fillStyle = '#B8322A'; x.fillText('is a DECODER', 120, 560);
  x.fillStyle = '#6F6A8A'; x.font = '600 36px Lexend, sans-serif'; x.fillText('can read ' + D.words + ' words', 120, 650); x.fillText('a – z · magic e · sh ch th · ee oo ar', 120, 705);
  x.font = '500 30px Lexend, sans-serif'; x.fillText(new Date().toLocaleDateString('en-GB'), 120, 800);
  x.save(); x.translate(860, 760); x.rotate(-.18); x.strokeStyle = '#B8322A'; x.lineWidth = 8; x.strokeRect(-170, -56, 340, 100); x.fillStyle = '#B8322A'; x.font = '800 60px Lexend, sans-serif'; x.textAlign = 'center'; x.fillText('DECODED', 0, 18); x.restore();
  try { const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'Decoder_' + nmv.replace(/[^\\wА-Яа-яЁё]+/g, '_') + '.png'; a.click(); document.getElementById('cdf').innerHTML = '<span class="good">✔ Saved!</span>'; }
  catch (e) { document.getElementById('cdf').textContent = 'Take a screenshot 📸'; } };
 im.onload = () => draw(true); im.onerror = () => draw(false); im.src = MED + 'geroi/agx_card.webp'; }
"""

def js(n=0):
    J = B.JS
    head = J[:J.index("if (D.n === 1) {\n add({ t: 'Hear it'")]
    plot = J[J.index('// ===== сюжет'):J.index('const X = [];')]
    helpers = J[J.index('const X = [];'):J.index("if (D.n === 1) {\n X.push")]
    fix = J[J.index('function fixAns'):]
    # Qu qu — одна «буква» урока 5: показываем парой, звук qu; в остальном код общий
    head = head.replace("const ANCHOR = D.anchor, PIC = D.pic;",
                        "const ANCHOR = D.anchor, PIC = D.pic;\nconst UP = l => l === 'q' ? 'Qu' : l.toUpperCase(), LO = l => l === 'q' ? 'qu' : l;")
    rep = [("`New code · ${n + 1} / 5`", "`New code · ${n + 1} / ${NEW.length}`"),
           ("<div class=\"nc-big\">${l.toUpperCase()}<span>${l}</span></div>", "<div class=\"nc-big\">${UP(l)}<span>${LO(l)}</span></div>"),
           ("Big <b>${l.toUpperCase()}</b>, small <b>${l}</b>.", "Big <b>${UP(l)}</b>, small <b>${LO(l)}</b>."),
           ("<span style=\"color:var(--red)\">${ANCHOR[l][0][0]}</span>${ANCHOR[l][0].slice(1)}", "${(p => `${ANCHOR[l][0].slice(0, p)}<span style=\"color:var(--red)\">${ANCHOR[l][0].slice(p, p + LO(l).length)}</span>${ANCHOR[l][0].slice(p + LO(l).length)}`)(Math.max(0, ANCHOR[l][0].indexOf(LO(l))))}"),
           # картинки во фразах Read — у всех или ни у одной (Анна 09.12.2026)
           ("${img(im, 'max-width:170px;max-height:220px')}", "${D.read.every(r => r[1]) ? img(im, 'max-width:200px;max-height:200px') : ''}")]
    for a, b in rep:
        assert a in head, a
        head = head.replace(a, b)
    plot = plot.replace("['read ' + NEW.join(', ')", "['read ' + NEW.map(LO).join(', ')")
    # уроки 6–7: новых букв нет — строку «read …» и «write new letters» не показываем, значки — гласные / e
    a = "${['read ' + NEW.map(LO).join(', '), ...D.can, 'write new letters and words', 'decode a secret message']"; assert a in plot
    plot = plot.replace(a, "${[...(NEW.length ? ['read ' + NEW.map(LO).join(', ')] : []), ...D.can, NEW.length ? 'write new letters and words' : 'write words I hear', 'decode a secret message']")
    a = "${NEW.map(l => glyph(l, 40)).join('')}"; assert a in plot
    plot = plot.replace(a, "${(NEW.length ? NEW : [...D.glyphs]).map(l => l.length > 1 ? `<span class=\"dg\">${[...l].map(c => glyph(c, D.glyphs.length > 3 ? 26 : 40)).join('')}</span>` : glyph(l, 40)).join('')}")
    # мастер-ключ (с урока 6): сообщение целиком шифром, в Decode нажатие открывает слово целиком
    a = "coded(D.message, 'msg', 58, OLD)"; assert a in plot
    plot = plot.replace(a, "coded(D.message, 'msg', D.n >= 6 ? 50 : 58, D.n >= 6 ? [] : OLD)")
    # урок 9: послание в четыре строки ужимало экран до 73 % — телефон шире, строк три (09.12.2026)
    a = "D.message.length > 20 ? 480 : 340"; assert a in head
    head = head.replace(a, "D.message.length > 44 ? 600 : D.message.length > 20 ? 480 : 340")
    a = "document.querySelectorAll('#msg .gl.nw').forEach(g => g.dataset.step = ''); document.querySelectorAll('#msg .gl.nw').forEach(g => g.onclick = () => { g.querySelector('.lt').textContent = g.dataset.c; g.classList.add('done'); sound(g.dataset.l);"
    assert a in plot, 'decode'
    plot = plot.replace(a, "const G6 = D.n >= 6; document.querySelectorAll('#msg .gl.nw').forEach(g => { if (!G6 || g === g.closest('.w').querySelector('.gl')) g.dataset.step = ''; }); document.querySelectorAll('#msg .gl.nw').forEach(g => g.onclick = () => { const gs = G6 ? [...g.closest('.w').querySelectorAll('.gl')] : [g]; gs.forEach(x => { x.querySelector('.lt').textContent = x.dataset.c; x.classList.add('done'); }); if (G6) say(gs.map(x => x.dataset.c).join('')); else sound(g.dataset.l);")
    a = "coded(D.message, 'brief', D.message.length > 20 ? 30 : 34, OLD)"; assert a in head, 'brief'
    head = head.replace(a, "coded(D.message, 'brief', D.message.length > 20 ? 30 : 34, D.n >= 6 ? [] : OLD)")
    # Copy урока 6 — сокращения TV, PE, DJ: читаем именами букв
    a = "say(words[n].toLowerCase()); };"; assert a in head, 'copy'
    head = head.replace(a, "say(/^[A-Z]+$/.test(words[n]) ? words[n].split('').join(' ') : words[n].toLowerCase()); };")
    a = '<div class="story" style="flex:1;min-width:280px'; assert a in plot
    plot = plot.replace(a, '<div class="story${D.story.length > 5 ? \' long\' : \'\'}" style="flex:1;min-width:280px')
    a = 'style="width:min(420px,100%);border-radius:22px'; assert a in plot
    plot = plot.replace(a, 'style="width:min(${D.story.length > 5 ? 300 : 420}px,100%);border-radius:22px')
    # длинная история (урок 4 — 7 строк) в True or false переносится, иначе вопросы сжимаются в столбик
    a = '<div class="story tfstory">'; assert a in plot
    plot = plot.replace(a, '<div class="story tfstory${D.story.join(\'\').length > 160 ? \' long\' : \'\'}">')
    # Agent check: с урока 5 в ключе 20+ значков — плитки мельче, чтобы влезли в два ряда
    a = "<button class=\"ac\" data-step data-l=\"${l}\">${glyph(l, 84)}"; assert a in head, a
    head = head.replace(a, a.replace('glyph(l, 84)', 'glyph(l, OLD.length > 24 ? 50 : OLD.length > 15 ? 60 : 84)').replace('class="ac"', 'class="ac${OLD.length > 15 ? \' sm\' : \'\'}"'))
    if n == 10:  # Агент X лицом и сертификат — только в уроке 10
        a = "add({ t: 'Story'"; assert plot.count(a) == 1; plot = plot.replace(a, REVEAL10 + a)
        a = "add({ t: 'Homework'"; assert plot.count(a) == 1; plot = plot.replace(a, CERT10 + a)
        # после урока 10 домашки нет (Анна 10.12.2026: «после урока 10 ДЗ не нужно») — экран Homework убираем
        import re as _re
        plot, k = _re.subn(r"add\(\{ t: 'Homework', html: \(\) => `.*?` \}\);\n", '', plot, count=1, flags=_re.S); assert k == 1, 'hw10'
    # урок 10: в повторе все 21 слово-исключение — плитки мельче (иначе экран ужимается до 55 %)
    a = '<button class="tile word" data-step style="min-width:170px;padding:26px" onclick="say'; assert head.count(a) == 1, 'tricky old'
    a2 = '<div class="row" style="gap:20px">${D.trickyOld.map('; assert head.count(a2) == 1, 'tricky row'
    head = head.replace(a2, '<div style="display:${D.trickyOld.length > 18 ? \'flex;flex-wrap:wrap;gap:10px;justify-content:center;width:860px;margin:0 auto\' : \'flex;flex-wrap:wrap;gap:20px;justify-content:center\'}">${D.trickyOld.map(')
    head = head.replace(a, '<button class="tile ${D.trickyOld.length > 18 ? \'wsm\' : \'word\'}" data-step style="min-width:${D.trickyOld.length > 18 ? 112 : 170}px;padding:${D.trickyOld.length > 18 ? \'10px 14px\' : \'26px\'}" onclick="say')
    return head + JS_TRAIN + plot + helpers + JS_EXTRA + fix

def build(n):
    d = L[n]; m = META[n]
    tricky_all = sorted({w.lower() for w in d['tricky'] + d['tricky_old']} | {'the', 'a', 'i'})
    new = m['new'] if 'new' in m else d['new'].replace('qu', 'q').replace(' ', '')
    old = ''.join(sorted(set(''.join(L[k]['new'].replace('qu', 'q').replace(' ', '') for k in L if k < n and k <= 5)) | set('ckeur'),
                         key='satpinmdogckeurhbfljvwxyzq'.index))
    data = dict(n=n, title=m['title'], old=old, new=new,
        anchor={(l if l != 'qu' else 'q'): [w, None, s.strip('/')] for l, w, s in d['anchors']}, pic=PIC,
        trickyAll=tricky_all, tricky=d['tricky'], trickyOld=d['tricky_old'],
        message=d['message'], sceneMsg=m['scene_msg'], sceneStory=m['scene_story'], msgFrom=m['msg_from'],
        chantOld=(d['chant_old'] or '').replace(' / ', '<br>'), chant=d['chant'].replace(' / ', '<br>'),
        speed=d['speed'], hear=d['hear'], copy=d['copy'], copyMore=d['copy_more'], blend=d['blend'],
        chain=d['chain'], fake=d['fake'], build=d['build'], read=m['read'], dict=d['dict'], dictPlus=d['dict_plus'],
        story=d['story'], tf=d['tf'], can=m['can'], words=m['words'], next=m['next'], hwTasks=m.get('hw_tasks', HW_TASKS.get(n, 10)),
        train=m['train'], extra=m['extra'], ws=m.get('ws', dict(g=['xxxxx'], w=[])),
        glyphs=m.get('glyphs', ''),
        **{k: m[k] for k in ('sort', 'sb', 'cb', 'rhyme', 'bingo', 'odd', 'sf', 'memory', 'fix', 'abc', 'lc', 'secret', 'ml', 'magic', 'ls', 'oddH', 'dg', 'dsort', 'rocket', 'mlOpts', 'bingoPic', 'groups') if k in m},
        dgAll=m.get('dg_all', []))
    data.update(m.get('over', {}))
    s = B.SRC
    s = s.replace('<title>Reading Club 10+ · Mission 3 · The Red Cup</title>', f'<title>Reading Club 10+ · Mission {n} · {m["title"]}</title>')
    s = s.replace('<span class="pill">Mission 3</span>', f'<span class="pill">Mission {n}</span>')
    a = s.index("const SND = "); b = s.index("function hearAns")
    s = s[:a] + js(n).replace('__D__', json.dumps(data, ensure_ascii=False)).lstrip('\n') + '\n' + s[b:]
    k = s.index('</style>'); s = s[:k] + CSS + s[k:]
    s = s.replace("const G = ['catpo', 'mupen', 'cupso', 'sunig', 'redmt'];", "const G = D.ws.g;")
    s = s.replace("el.style.gridTemplateColumns = 'repeat(5,52px)'", "el.style.gridTemplateColumns = `repeat(${G[0].length},52px)`")
    s = s.replace("const w = ['cat', 'pen', 'sun', 'red', 'cup'].find(", "const w = D.ws.w.find(")
    s = s.replace("document.getElementById('wsl').innerHTML = ['cat', 'sun', 'red', 'cup', 'pen'].map(", "document.getElementById('wsl').innerHTML = D.ws.w.map(")
    s = s.replace("`<span class=\"good\">${found.size} / 5</span>`", "`<span class=\"good\">${found.size} / ${D.ws.w.length}</span>`")
    a = s.index("setTimeout(() => {\n const L = [...'satpinmdogckeur']"); b = s.index("}, 300);", a)
    pre = ("setTimeout(() => {\n const L = [...OLD, ...NEW].map(l => CIP + l + '.webp')\n"
           "  .concat([...new Set([D.sceneMsg, D.sceneStory, ...Object.values(PIC), ...D.read.map(r => r[1]).filter(Boolean), ...(D.sb || []).map(r => r[1]).filter(Boolean), 'u3t/sam_wave', 'u3t/dan_wave'])].map(f => MED + f + '.webp'))\n"
           "  .concat(NEW.map(l => MED + 'write2/' + l + '.svg'));\n"
           " window._pre = L.map(u => { const im = new Image(); im.src = u; return im; });\n")
    s = s[:a] + pre + s[b:]
    for bad in ('Mission 3', 'rc10_best_u3', 'Red Cup', "'catpo'"):
        assert bad not in s, (n, bad)
    # Агента X с лицом не показываем: единственное упоминание — экран урока 1 (ветка D.n === 1, здесь не работает)
    assert n == 10 or ('agx_' not in s and 'agx_' not in json.dumps(data)), n  # Агент X лицом — только в уроке 10 (Анна, 09.12.2026)
    # данные: только пройденные буквы и слова-исключения в том, что ученик читает
    known = set(old + new)
    tr = set(tricky_all) | {'sam', 'dan'}
    seen = [x[0] for x in m.get('sb', [])] + [x[0] for x in m['read']] + m.get('sort', {}).get('words', []) + m.get('cb', []) \
        + [w for p in m.get('rhyme', []) for w in p] + m.get('bingo', []) + [w for r, _ in m.get('odd', []) for w in r] + m.get('sf', []) \
        + m.get('memory', []) + [w for w, _ in m.get('fix', [])] + m.get('ws', {}).get('w', []) + m.get('ws', {}).get('g', []) \
        + data['blend'] + d['build'] + d['chain'] + data['dict'] + [data['dictPlus']] + data['copy'] \
        + [w for w, _ in m.get('lc', [])] + [x for _, o in m.get('lc', []) for x in o] + m.get('secret', []) + m.get('rocket', []) + [w for w, _ in m.get('dsort', {}).get('words', [])] + [w for _, _, w, _ in m.get('dg', [])] + [w for _, _, w in m.get('ml', [])] + [x[2] for x in m.get('magic', [])] + [w for w, _ in m.get('ls', [])]
    import re
    for t in seen:
        for x in re.findall(r'[A-Za-z]+', t):
            if x.lower() in tr: continue
            assert set(x.lower()) <= known, (n, x, t)
    for w in [x[2] for x in m.get('ml', [])] + [w for w, _ in m.get('ls', [])]: assert w in PIC, w
    for w in m.get('bingo', []) if m.get('bingoPic') else []: assert w in PIC, w
    for w in data['build'] if n >= 9 else []: assert w in PIC, w
    for key in ('memory',):
        for w in m.get(key, []): assert w in PIC, w
    for w, _ in m.get('fix', []): assert w in PIC, w
    for r in m['ws']['w'] if 'ws' in m else []:
        g = m['ws']['g']; lines = g + [''.join(x) for x in zip(*g)]
        assert any(r in l or r[::-1] in l for l in lines), r
    open(os.path.join(ROOT, f'lessons/reading10/u{n}.html'), 'w', encoding='utf-8').write(s)
    print(f'u{n}.html', len(s))

HW_TASKS = {4: 10, 5: 10, 6: 10, 7: 10, 8: 10, 9: 10}  # у урока 10 ДЗ нет (Анна 10.12.2026)  # сверяется с plan_dz.py

if __name__ == '__main__':
    for n in (int(x) for x in sys.argv[1:] or ['4', '5']): build(n)
