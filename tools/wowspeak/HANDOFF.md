# HANDOFF — WOW Speak Speaking-Club deck builder

You build **PowerPoint speaking-club lesson decks** in the WOW Speak style for **Anna**,
founder/director of **WowSpeak** (online English school for Russian-speaking kids).
Anna writes mostly in **Russian**, fast pace, wants concise replies.

Read `REGLAMENT_ADDENDUM.md` together with this file — it is the newer document and it wins
wherever the two disagree. In short, what changed: **WordWall is gone** (games live inside the
.pptx), **icons are generated here** through the OpenAI API, and **every request to Anna goes
on the first line marked 🟥**.

## 0. The toolkit

| File | What it is |
|---|---|
| `wowspeak_builder.py` | the deck builder. `build(cfg, out_path)` |
| `wowspeak_games.py` | the in-deck games. **Required** — without it nothing builds |
| `wowspeak_cropping.py` | icon sheets: `gen_sheet` → `whiten` → `crop_grid_auto` → `preview` |
| `wowspeak_notes.py` | заметки преподавателю на КАЖДЫЙ слайд, по-английски |
| `wowspeak_lint.py` | **вычитка спека, ДО сборки**: `python3 wowspeak_lint.py t*.py` |
| `rotation_check.py` | насколько часто у тем совпадают наборы заданий: `python3 rotation_check.py` |
| `wowspeak_audit.py` | вычитка готовой деки: написание, уровень, вёрстка, мёртвые кнопки |
| `check_text_fit.py` | текст против рамки по метрикам шрифта |
| `wowspeak_qa.py` | QA: `python3 wowspeak_qa.py final/*.pptx` |
| `audit_selftest.py`, `lint_selftest.py` | проверки самих проверок — 9 и 10 подложенных дефектов |
| `run_example.py` | a full worked example: one theme × 4 versions. Copy it for a new theme |
| `WORD_BANK.md` | every word used so far. Scan before picking new vocabulary |
| `REGLAMENT_ADDENDUM.md` | the rules that changed, including the 10 game rules |

Deps: `pip install python-pptx Pillow numpy --break-system-packages`.
Save decks with `prs.save(path)` (the builder does) and hand the files straight into the chat.

## 1. The four versions (always make all 4 per theme)
- **10-12 Beginners** (A1) — icon vocab
- **10-12 Advanced** (~B1) — definition-card vocab
- **13+ Beginners** (A1-A2) — icon vocab
- **13+ Advanced** (~B1) — definition-card vocab

Beginners = basic, very supported. Advanced = a real conversation club.
For 13+ Beginners keep Beginner language but pick teen-relevant items (the two Beginners
usually share ~4 words + 2 teen-swapped).

**Beginners vocabulary: keep it to ONE part of speech, two at most.** Six nouns, or six
adjectives - not a mix of noun + adjective + verb. A single word class drops straight into one
sentence frame ("I don't like talking about ___", "It's ___"), and building sentences is the
whole point of the Beginners deck. If a theme is abstract, pick the concrete side of it for
Beginners (for "Small talk I hate": the *topics* people chat about, as nouns) and leave the
abstract words to Advanced.

**Filename format (exact):** `Speaking Clubs [age+level] [full theme name].pptx`
e.g. `Speaking Clubs 10-12 Beginners What autumn smells like.pptx`

## 2. The staged WORKFLOW (per theme) — follow in order, WAIT at each ⏸
- **STEP 1** — propose the vocabulary for all 4 versions **+** English video-search queries.
  ⏸ wait for approval. Ask for the video link on the first line, marked 🟥.
- **STEP 2** — generate the icon sheet(s) with `gen_sheet` (only the two Beginners levels need
  icons; Advanced uses definition cards). One sheet per age group, ≤10 icons, no labels.
- **STEP 3** — `whiten` → `crop_grid_auto` → `preview` montage → ⏸ **WAIT for "ок".**
  Do NOT build decks before approval. This preview step is mandatory.
- **STEP 4** — build all 4 decks (icons + video link + games), run `wowspeak_qa.py`, deliver
  the files in the chat. **No WordWall columns any more** — the games are in the deck.

Icon style is **split by age**, as in the original §5: 10-12 gets lively glossy 3D app-icon
style (friendly, not preschool); 13+ gets a different, more grown-up look. The reference for
the 13+ style is Anna's existing decks for the older groups - **ask her for one and match it**;
this session has never had one, and the repo's media is the SM2 course (glossy 3D for young
kids). Both stay bright and colourful. Already rejected: thick black outlines with puffy shapes
(too childish) and flat vector icons in a navy/coral palette (wrong look entirely).

Use GPT economically: **`quality='medium'` by default** (a quarter of the price; on a ~4 cm
lesson tile the difference against `high` is barely visible), **one sheet for the whole theme**
covering every version's words, reuse the crops across all four decks, and fix a crooked icon
by cropping again - re-generating one icon costs nearly as much as a whole sheet. Go to `high`
only when a medium sheet genuinely comes out wrong.

## 3. THE DECK FORMAT
`build(cfg, out)` renders, in lesson order:

| Slide | Beginners | Advanced |
|---|---|---|
| Title | theme + subtitle + emoji row | same |
| Teacher notes | dark slide; slide numbers filled in automatically | same |
| Mood check | 5 emoji mood cards | same |
| Lead-in | ~6 simple discussion Qs | ~6 open/evaluative Qs |
| **New Words** | 6 icon cards **(the only slide with captions)** | 6 word + definition cards |
| Talk with the words | rotating mini-activity + support frame | reusable "Useful language for discussion" |
| **Games (N slides)** | picture quiz, one round per word + "what's missing" | word quiz (definition → word) + board |
| | *stray clicks on quiz and board slides are swallowed by an invisible catcher; the small "→" bottom-left moves on. Feedback screens carry a real button: "Next word →" / "↩ Back to the question"* | |
| Video | embedded file or a gold link button + 2-3 discussion Qs | same |
| Main speaking | sentence frames | rotating format (Debate / Ranking / Discuss & Pitch / Role-play / Would-you-rather / Diamond-9) |
| Thank you | | |
| *(end of file)* | service screens: Correct / Try again / board questions | same |

`cfg['games']` is a list of specs, each `{'type': 'quiz'|'missing'|'reveal'|'board', ...}`:
```python
'games':[{'type':'quiz','bg':'FFF7D4'},          # a round per word, from cfg['vocab']
         {'type':'missing','bg':'D4F5E6'},       # Beginners: cards really disappear
         {'type':'board','bg':'D4ECFF','questions':[...]}]   # Advanced: number → question
```
`{'type':'missing'}` builds one slide per step by default; `'anim':True` builds the single
animated slide instead (`<p:timing>`, disappear on click) — same thing on screen, but the
animated one can only be verified in real PowerPoint.

Quiz mode is picked from the level: Beginners get pictures ("Which one is "rain"?"),
Advanced gets words ("Which word means: "…"?"). Override with `'mode':'picture'|'word'`.
The games obey the 10 rules in `REGLAMENT_ADDENDUM.md §4` — read them before touching
`wowspeak_games.py`.

## 4. DESIGN SYSTEM (baked into wowspeak_builder.py)
- Canvas 12192000 × 6858000 EMU (13.33 × 7.5 in, 16:9).
- Palette: HOTPINK `E91E8C`, GOLD `FFD700`, INK `3A2E55`, TEAL `1E9E7A`, RED `D32F2F`,
  DARK `2C2040`. Pastel backgrounds: pink `FFE4F0`, blue `D4ECFF`, yellow `FFF7D4`,
  lavender `EDE4FA`, mint `D4F5E6`, peach `FFE6D0`. Game cards come from `pal(bg, i)`,
  never from `PASTELS` (rule 8).
- Fonts: **Trebuchet MS** (titles), **Calibri** (body).
- Furniture: pastel corner blobs, rounded white cards with a soft shadow, a white pill title
  band on light slides / gold text on dark slides, `WOW Speak 💜/💛` bottom-right.
- Emojis render fine in PowerPoint; LibreOffice previews some in B/W — that's fine.
- No theme emoji is hard-coded: title and farewell read `cfg['emoji']`.

## 5. cfg schema for build(cfg, out)
```
level          'beg' | 'adv'
theme          full theme name (str)
emoji          [title_left, title_mid, title_right, [6 deco emojis]]
title_bg       pastel hex for the title slide
subtitle       'Speaking Club · 10-12 Beginners'
mood_q         one-line question on the mood slide
moods          [(emoji,label) x5]
lead_in        [(question, emoji) x ~6]
vocab_title    band text on the New Words slide
vocab          beg: [(word,'icons_dir/word.png') x6]   adv: [(word, definition) x6]
games          [ {type:'quiz'|'missing'|'reveal'|'board', ...}, ... ]
video_url      link for the button  (video_file / video_poster embed a local file instead)
video_qs       [(question, emoji) x2-3]
# Beginners only:
mini           {title, frame, items:[(text,emoji)...]}
speak_title, frame_hint, frames [str x ~5]
# Advanced only:
disc           {headline, statement, options:[...], tasks:[...]}
bye            thank-you subtitle
notes          [{label,text,[url],[tail],[red]} ...]   {GAMES}/{VIDEO}/{SPEAKING}/{SERVICE}
               inside label or text are replaced with the real slide numbers
```

## 6. QA checklist (every build)
- `python3 wowspeak_lint.py t*.py` — **первым, до сборки.** Смотрит не файл, а замысел:
  есть ли у реквизита решение (у расписания хотя бы один общий свободный день, на бюджет
  хватает не на всё и не ни на что), согласуется ли шаблон True/False со словом
  («This is a save» не бывает), нет ли повтора темы и не записана ли тема в `WORD_BANK.md`.
  Смотрит ещё две вещи, которые тоже проходят мимо всех остальных проверок:
  **форму слова против рамки** (слово на -ing не встаёт в «We ___ together») и
  **целевое слово до слайда слов** — до него идут только разминка и лид-ин, и если ученик
  встретил слово там, презентация лексики обесценена. Аня, 23.11.2026: «иногда в презах
  слова из целевой лексики попадаются до её презентации, это не есть очень хорошо».
  Слово из названия темы не считается: оно и так на титуле.
- `python3 wowspeak_audit.py final/*.pptx` и `python3 check_text_fit.py final/*.pptx`.
- `python3 wowspeak_qa.py final/*.pptx` — double round-trip, links, dead picture-on-button,
  card-colour-equals-background, feedback screens at the end, no_click_advance on quiz/board.
- Visual: `apt-get install -y libreoffice-impress` (it is often missing), then
  `soffice --headless --convert-to pdf file.pptx --outdir pdf` and PyMuPDF to look at the
  New Words slide, a quiz round and the main-speaking slide.
- **Animations never play in a PDF.** The games themselves are checked in real PowerPoint,
  in slideshow mode (F5) — that part is Anna's side.
- `python3 rotation_check.py` — после любой правки пулов игр, разминок, лид-инов и мини.
  Меряет, через сколько тем возвращается один и тот же НАБОР заданий. Старая формула
  брала лид-ин, видео и мини по одному модулю 5, и тройка возвращалась ровно каждые пять
  тем — в декабре это темы 1, 6 и 11. Заметила Аня, не проверка.
- **Проверки перед отдачей.** По порядку, все обязательны:
  `wowspeak_lint.py` (спек: реквизит, шаблоны, форма слов, целевые слова до
  словаря, артикли, «лишнее слово», вид и род в наборе, ремарки для офлайна,
  чек-ин), `check_pictures.py` (тень и «слишком близко» не пустые),
  сборка, `wowspeak_audit.py` (вычитка), `check_text_fit.py` (посадка),
  `wowspeak_qa.py` (ссылки и round-trip), `rotation_check.py` (чередование).
  Самопроверки: `lint_selftest.py` (24 подложенных дефекта),
  `audit_selftest.py` (10, запускать на деке Beginners).
- **Перед правкой темы смотреть файл на Google Drive** (папка «РК <месяц>»):
  методист правит деки руками, пересборка из спека такие правки стирает.
  Найденное переносить в спек с пометкой, откуда оно.
- **Прежде чем спросить Аню — перечитай регламент.** 07–08.12.2026 я дважды спросил то,
  что уже записано: вшивать ли видео (ответ в `classroom/CLAUDE.md`: ссылка на кнопке,
  файлы не скачиваем) и откуда брать ссылки (ответ в §7 ниже: ссылки не ждём, предлагаем
  2-3 кандидата с названием и каналом, Аня выбирает). Вопрос, ответ на который уже есть
  в регламенте, — это не осторожность, а перекладывание работы на неё.
- **Слово Beginners без артикля.** Аня, 08.12.2026: «в самих презах мы же вроде без
  артиклей». Проверено: на 196 словах Beginners во всех темах артикля нет ни одного.
  Карточка - подпись к картинке, артикль там лишний и ломает рамки («We walk the a dog»).
  У Advanced артикль допустим, когда он часть фразы: `a waste of money`, `the best part`.
  Ловит `wowspeak_lint`.
- **Всё, что можно, присылать текстом в чат, а не файлом.** Аня, 08.12.2026: «присылай
  слова текстом. Всё, что можно, текстом». Файлами уходят только сами деки и архивы.
- **Заметка преподавателю есть на каждом слайде** — в поле «Заметки к слайду», по-английски,
  по схеме «что делает учитель → что вытягиваем из ученика → сколько минут». Аня, 25.11.2026:
  «не просто затем видео, затем вот это вот, а именно прям по слайдам». Тексты общие по типу
  слайда лежат в `wowspeak_notes.py`; тема может дать свои `speak_note_en` и `prop_note_en`
  для финального задания и реквизита — их и надо писать для каждой новой темы.
  Пустую заметку ловит вычитка. **Длина утверждена Аней 25.11.2026: две-три строки.**
  Первый вариант был на пять-шесть, она сказала «короче» — не раздувать обратно.
- **Каждую новую иконку открывать по одной, в полный размер.** Просмотр листа целиком не
  работает: у снеговика на листе был один глаз, Аня увидела за секунду, вычитка рисунков
  не проверяет вообще. Это единственное место, где замена проверке — только глаза.

## 7. Accumulated rules / preferences (don't relearn)
- Requests and questions to Anna: **first line, marked 🟥**, messages short.
- Video: insert the link Anna provides. No link → offer 2-3 candidates (title + channel) and
  say honestly if YouTube pages were unreachable and the titles come from search results only.
  Never download a video; a local file she sends gets embedded.
- No baked-in captions in generated icon sheets; captions only on New Words.
- Advanced abstract words → definition cards, not icons.
- **Repeated words are fine.** What must not happen is two lessons on the same subject with
  nearly the same word list (two "clothes" lessons). One clothing item surfacing inside another
  theme is not a problem. Use `WORD_BANK.md` to spot a repeated *topic*, not a repeated word.
  (Anna's topic catalog `РК_каталог_тем.xlsx` has topic names only.)
- Show previews as **files** — Anna cannot see the assistant's own view-tool images.
- Files that came pre-named with "wow" keep that base; otherwise `Speaking Clubs …`.

## 8. Where the work stands
Next theme in the queue: **"What autumn smells like" 🍂** (STEP 1 proposal was sent, waiting
for Anna's approval of the words and a video link). Proposed sets:
- 10-12 Beginners (icons): rain · pumpkin spice · wood (bonfire) · leaves · coffee · candle
- 10-12 Advanced (defs): smell · scent · damp · nostalgic · remind · fresh
- 13+ Beginners (icons): rain · pumpkin spice · coffee · leaves · candle · cinnamon
- 13+ Advanced (defs): scent · aroma · damp · earthy · nostalgic · remind

Approved by Anna, with `pumpkin spice` shortened to **`pumpkin`** on both Beginners decks.
Video (all four decks): <https://youtu.be/cj6RmvPGqlI>.
Icons: one sheet for the whole theme, cropped into `icons/smell/` — awaiting the preview "ок".
