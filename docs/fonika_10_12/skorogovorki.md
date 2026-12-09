# Скороговорки уроков (Code chant) — правило и тексты

Решение Анны 20.11.2026: в повторение — «как скороговорку, фразу из тех букв,
которые выучили, даже без смысла, но как предложения… брать на повторение, но
чтобы не дублировались: разделить напополам, одну взять в прошлое, одну на
повторение в сегодняшний». И фразы под конец урока.

## Правило

- У каждого урока своя скороговорка из **четырёх строк** — только пройденные
  буквы и слова-исключения, по образцу коротких стихов Genki Phonics.
- **Конец урока N** — строки 1–2: читаем медленно, потом быстрее, как
  скороговорку.
- **Начало урока N+1 (Code review)** — строки 3–4 той же скороговорки: новые
  строчки, но только из уже знакомых букв. Повторов между уроками нет.
- В домашке урока N — вся скороговорка целиком (прочитать вслух).
- Тексты Genki не берём дословно: там муравей Pat, бегемот Hana и мультяшные
  сюжеты для малышей. Пишем свои в той же манере — короткие, ритмичные, с
  повторами, — про наших героев и подростковые вещи.

## Тексты (проверены по буквам)

**Урок 1** · s a t p i · I
1. Tap, tap, tap!
2. I sit. I tap.
3. Pat sits. Pat taps.
4. Tap it, Pat! Tap it!

**Урок 2** · + n m d o g · the
1. Sam and Dan, Sam and Dan!
2. Dig, dig, dig in the sand!
3. A dog, a pot, a map, a pan —
4. Dig it, Sam! Dig it, Dan!

**Урок 3** · + c k e u r · said, are, you
1. Run, run, run in the sun!
2. Get a cup, get a nut!
3. A red cat, a red pen,
4. Ten red cups — run, run, run!

**Урок 4** · + h b f l j · is, he, she, to
1. Hop, hop, hop on the big red bus!
2. Hot dog, hot dog — fun, fun, fun!
3. A big hat, a hot hen, a bug on a bun —
4. Run to the bus! Run, run, run!

**Урок 5** · + v w x y z qu · was, my, go, no
1. Zip, zap, zip, zap — zip up the box!
2. A fox in a box — yes, yes, yes!
3. A van, a vet, a wet red web —
4. Quick, quick, quick! Go, go, go!

**Урок 6** · алфавит: имена букв, гласные a e i o u · все 26 букв
1. A, B, C, D — from A to Z!
2. S-A-M, Sam! D-A-N, Dan!
3. A, E, I, O, U —
4. Spell it! I can! Can you?

**Урок 7** · волшебная e: a_e i_e o_e u_e · have, one
1. Tap — tape! Pin — pine!
2. Hop — hope! Cub — cube!
3. Take the bike at nine —
4. hide the code at the big pine!

**Урок 8** · сочетания sh ch th (два звука th) · do, some, come
1. Shh, shh, shh — a fish in a dish!
2. Chip, chip, chop — at the chip shop!
3. Thin and thick, this and that —
4. a moth on a big red hat!

**Урок 9** · сочетания ee oo (два звука) ar · your, who
1. Look, look, look at the moon!
2. Meet, meet, meet at the park at noon!
3. Sheep in the green, stars in the dark —
4. who is in the car at the park?

Строки 3–4 каждого урока открывают следующий (`chant_old` в `dannye.py`): урок 8 начинается
строками урока 7, урок 9 — «Thin and thick…», урок 10 — «Sheep in the green…». В строках 3–4
урока 8 оба звука th (thin, thick, moth — this, that) и человек в шляпе; урока 9 — все три
новых сочетания и зацепка «кто в машине». Урок 10 — пишем при его сборке, тем же правилом.

**Подтверждено Анной 20.11.2026:** «очень важно, чтобы были только те слова,
которые мы уже учили… чтобы ничего нового не было». Каждую скороговорку
проверяем скриптом по буквам и словам-исключениям до того, как ставить в урок.
