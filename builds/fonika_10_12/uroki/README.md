# Уроки Reading Club 10+ — сборка

| файл | что делает |
|---|---|
| `sobrat_u1_u2.py` | страницы уроков 1–2 (`lessons/reading10/u1.html`, `u2.html`); из него же берётся общий каркас |
| `sobrat.py` | страницы уроков с 4-го: `python3 sobrat.py 4 5`, `python3 sobrat.py 6 7` |
| `plan_dz.py` | план учителя + ДЗ уроков с 4-го → `sql/u4_u5.sql`: `python3 plan_dz.py 4 5` |
| `plan_dz_u1_u2.py` | то же для уроков 1–2 → `sql/u1_u2.sql` |
| `kartochki.py` | карточки ДЗ (буквы `hw_letter_*_v2`, слова `hw_word_*`): `python3 kartochki.py hbflj` |
| `kartochki_magic.py` | карточки ДЗ 7 «волшебная e» `hw_magic_{a,i,o,u}`: `python3 kartochki_magic.py` |
| `kartochki_dg.py` | карточки ДЗ 8–9 «двойной код» `hw_dg_*` (sh ch th ee oo ar): `python3 kartochki_dg.py` |
| `final_test.py` | итоговый тест (`kind='test'`, «Final Test») → `sql/final_test.sql`; аудирование — `../test/audirovanie.md` |
| `../propisi/risuem.py` | прописи `media/reading10/write2/<буква>.svg` |

Урок 3 — образец, собран вручную (`lessons/reading10/u3.html`, `../urok3/`), его не пересобираем.

## Новая пара уроков (8–9, 10)

Уроки без новых букв (6 — алфавит, 7 — волшебная e, 8–9 — двойные коды) задают в `META[n]` `new=''`: тогда экранов
New code нет, их место занимают свои экраны тренировки (`Name and sound`, `Magic e`), а данные,
которые надо заменить у `dannye.py`, лежат в `META[n]['over']`. Строки плана для таких экранов —
`ROW67` в `plan_dz.py`. Двойные коды (8–9): `dg_all` в `META[n]` включает склейку пар в шифре
(`dgGlue`), экраны — `Double code`, ветка ДЗ — `homework89`.

Урок 10: `META[10]` в `sobrat.py`, свои экраны — блок `if (D.n === 10)` в `JS_TRAIN` (Code review, Blending «штамп»,
Word ladder, Read); экраны «Agent X» и «Certificate» вставляются в сюжет только в странице урока 10 (`REVEAL10`, `CERT10`
в `js(n)`). Картинки `agx_*` разрешены только там — сборка проверяет остальные уроки. ДЗ — `homework10` в `plan_dz.py`.


1. Тексты — `../teksty/dannye.py` (`L[n]`), проверка букв — `cd ../teksty && python3 proverka.py`.
   Скороговорка: строки 3–4 прошлого урока → `chant_old` нового (`docs/fonika_10_12/skorogovorki.md`).
2. `sobrat.py`: `META[n]` — название, сцены, `train` (порядок тренировки: имена экранов из реестра
   `TR` + `write`, `tricky`, `dict`) и `extra` (реестр `XT`). Набор не должен повторять соседние уроки
   (таблица в `docs/fonika_10_12/struktura_uroka.md`). Новая механика — новый ключ в `TR`/`XT`.
   Blending у каждого урока свой (`TR.Blending`). Картинки слов — словарь `PIC`.
3. `plan_dz.py`: `C[n]` — данные ДЗ, ветка в `homework(n)` со своим набором типов,
   строки плана для новых экранов — `TRAIN_ROWS`; число заданий ДЗ сверяется с `sobrat.HW_TASKS`.
4. Проверка страниц (скрипты в скретчпаде сессии): `tu.js N` — проход одной кнопкой Next без ошибок,
   `tg.js N` — снимок каждого экрана 1280×720; смотреть глазами новые экраны.
5. Новые картинки/прописи — в хранилище `classroom-media/site/media/reading10/…`
   (временная политика `tmp_reading10_bg_insert`, после загрузки `with check (false)`).
6. SQL в базу: файл большой — база забирает его с raw.githubusercontent через `net.http_get`, сверка md5,
   `do $$ … execute … $$`. Уроки — черновики (`is_published = false`), без порога.
7. Выкладка страницы: ветка `gh-pages` репозитория wowspeak-team (`lessons/reading10/uN.html`,
   пути `../../media/` заменить на адрес хранилища), `public/lessons/reading10/` в wowspeak-platform,
   `main` этого репозитория. Проверка живой страницы — md5 через `net.http_get`.
