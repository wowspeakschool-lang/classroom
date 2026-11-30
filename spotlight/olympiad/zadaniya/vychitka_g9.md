# Вычитка комплекта 9 класса (g9.json)

Дата: 30.11.2026. Учебник — Spotlight 9, 2019. Проверено по `REVIEW_BRIEF.md`: все тексты,
ключи, лексика по карте `04_karta_9.md`, грамматика по `data/g9.json`, время.
**Факты страноведения сверены по сканам** (не только по распознанному тексту): с. 21, 37,
53, 69, 85, 101, 117, 133 и Spotlight on Russia с. 3, 8. Все 10 фактов совпадают с книгой.
После правок `python3 check.py g9.json` — 0 ошибок.

## Исправлено в g9.json

| раздел / задание / пункт | что было | что стало | почему |
|---|---|---|---|
| Аудирование 1, script + вопрос 3 | «they chose a **mask party**, because Anna loves **wearing masks** at carnivals»; вариант «a mask party» | «a **fancy dress party**, because Anna loves **dressing up** at carnivals»; вариант «a fancy dress party» | «mask party» — неестественно по-английски; fancy dress (costume) и dress up есть в 1a. Источник пункта обновлён |
| Аудирование 2, script | «to try a new extreme sport **every month**» | «to try an extreme sport **for the first time**» | противоречие в рассказе: Джек занимается кайтсёрфингом с июня по август, «новый вид каждый месяц» не выполняется |
| Чтение 1, текст + пункт 2 | «Daniel started volunteering two years ago. A staff member… came to his school…»; «Daniel **learnt about the shelter** from a talk at his school.» (True) | «…two years ago, **after** a staff member… came to his school…»; «Daniel **started volunteering after** a talk at his school.» (True) | в исходнике прямо не сказано, что о приюте он узнал на беседе, — ученик мог обоснованно выбрать Not stated |
| Чтение 2, текст | «Since then, even a tiny puppy **has made** him freeze.» | «After that, even a tiny puppy **made** him freeze.» | Present Perfect здесь неверен: страх уже преодолён (дальше в тексте он гладит собаку); да и само предложение звучит неуклюже |
| Лексика 3, текст | «invite more **stallholders**» | «have more **stalls**» | stallholder нет в учебнике; stall есть (1e) |
| Страноведение 2 | «Who was **the first prime minister to receive** 10 Downing Street as a gift?» | «Who was 10 Downing Street **originally given to** as a gift?» | в исходной формулировке получается, что дом дарили и другим премьерам; новая — как в тексте с. 37 («originally given to the first prime minister… as a gift») |
| Страноведение 8 | «Which word did Anne Sullivan spell… when Helen's other hand was **under the water**?» — DOLL / CAKE / **WATER** | «How many words did Helen Keller learn on the day Anne Sullivan spelled ‘W-A-T-E-R’ into her hand?» — 7 / 12 / **30 words** | ответ подсказан самим вопросом («under the water»). Новый вопрос — по с. 133 («That day, Helen learned 30 words!»), 7 и 12 — числа из того же текста (Ex. 3 учебника про них и спрашивает) |
| Письмо, инструкция | «Прочитай **отрывок из письма**…» | «Прочитай **письмо**…» | дано всё письмо целиком, с обращением и подписью |
| notes | 7 пунктов | 5 пунктов | решённое убрано, добавлены наблюдения вычитки |

## Проверено, ошибок нет

- **Ключи.** Все 46 автоматических пунктов однозначны. Use 1: since → has been building; before that → had built; forget **to** save (forget saving — другой смысл); encourage sb **to** try; much **better**; **was** interviewed; by the end of May → will have written; If … **had** → would build. Use 2: каждое слово банка подходит только в один пропуск (по исключению, см. ниже). Use 3: все восемь слов взяты из теории English in Use 9 класса (1f -ed/-ing, 2f -ence — patient → patience стоит прямо в упражнении, 4f -ation, 5f under- — ESTIMATE с тем же смыслом в упражнении на с. 84, 6f -ship — FRIEND, 7f en- — sure → ensure).
- **Not stated** в чтении 1 (пункты 6, 7) в тексте действительно не упоминаются; неверные варианты в аудировании звучат в записи (кроме одного, см. ниже).
- **Грамматика** — вся из таблицы 9 класса (1c, 2c, 3c, 4c, 5c, 6c, 7c, 8c). **Лексика** — по Word List 9 класса или младших. Слов, которых нет в Word List 9, немного, и все общеупотребительные: thunderstorm (в 8d есть thunder), goats, stroked, climbing wall, reporter. Их оставил.
- **Страноведение** по сканам: Pow-Wow начинается с Grand Entry of Dancers (с. 21); дом подарен Sir Robert Walpole (с. 37); Lady Mary Berkeley ищет мужа в коридорах (с. 53); зритель выигрывает «all the latest gadgets» (с. 69); в Globe не было крыши (с. 85); двухчасовой урок сёрфинга на Bondi Beach (с. 101); при нападении гризли — «lie face down and play dead» (с. 117); 30 слов в день W-A-T-E-R (с. 133); Tatiana's Day — 25th January (SoR с. 3); Tsar Bell «has never been rung», 1586 — год Царь-пушки (SoR с. 8). Места из раздела противоречий карты не задействованы.
- **Письмо:** три понятных вопроса (район, домашние дела, что такое хороший сосед), тема — 2a/2d, формат — 2e, объём 100–120 совпадает со спецификацией.
- **Инструкции по-русски** понятны и совпадают с типами заданий.

## На решение методиста

1. **Аудирование 1, вопрос 2, вариант «Max himself».** В записи он прямо не звучит, есть только «Max is organising the music». Предлагаю добавить в рассказ фразу: «Max can't play any instruments himself, so…» или заменить вариант.
2. **Use 2, пропуски (5)/(8).** Nosy в (5) («friendly and nosy») грамматически возможен. Однозначность держится на исключении: в (8) тогда ничего не встаёт. Если нужна строгая однозначность каждого пропуска, предлагаю заменить (5) на «friendly and **helpful**» — но helpful нет в банке, тогда банк придётся менять.
3. **Use 3 (6) ESTIMATE.** «had estimated» без приставки тоже грамматично, ответ задаёт только смысл («Unfortunately… ran out of pancakes»). Пример в учебнике устроен так же, поэтому оставил. Если хочется надёжнее, предлагаю добавить «had **badly** (6) …» или «had (6) … the number of visitors».
4. **Модуль 3** покрыт слабо: только Past Perfect и Culture Corner 3. Можно добавить один пункт по 3a (Nessie) или 3d (иллюзии), например заменить вопрос 6 в аудировании 1.
5. **Сложность.** Use 2 (банк слов по 2d) и вопросы про Tatiana's Day / Pow-Wow — простые. Чтение 2, Use 1 и словообразование — на уровне 9 класса, в меру трудные. Баланс нормальный. Ловушек на мелочах после замены вопроса 8 в страноведении не осталось.

## Время

Нормы из брифа: чтение 90–110 слов/мин, аудирование — запись дважды (около 120 слов/мин) плюс 1 мин, выбор — 20–30 с, вписывание — 40 с, письмо — 6–8 слов/мин.

| раздел | расчёт | мин |
|---|---|---|
| Аудирование 1 | 255 слов × 2 / 120 + 1 | 5,3 |
| Аудирование 2 | 231 слово × 2 / 120 + 1 | 4,9 |
| Чтение 1 | 322 слова / 100 + 7 × 25 с | 6,1 |
| Чтение 2 | 335 слов / 100 + 7 × 30 с (длинные варианты) | 6,9 |
| Use 1 | 152 слова / 100 + 8 × 25 с | 4,8 |
| Use 2 | 123 слова / 100 + 8 × 30–40 с | 5,2–6,6 |
| Use 3 | 123 слова / 100 + 8 × 40 с | 6,5 |
| Страноведение | 10 × 25 с | 4,2 |
| Письмо | письмо друга 79 слов (≈1 мин) + 110 слов / 6–8 слов в мин | 15–19 |
| **Итого** | | **≈ 59–65** |

**Вывод:** по расчёту комплект укладывается в 60 минут с небольшим перебором (около 62 в
среднем). Таймер на 80 минут даёт запас. Заданий не мало и не много. Если перебор
смущает, можно сократить один из текстов чтения до ~280 слов (минус ~0,5 мин) — не
обязательно.
