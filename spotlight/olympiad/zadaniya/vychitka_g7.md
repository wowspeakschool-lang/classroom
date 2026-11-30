# Вычитка комплекта 7 класса (g7.json)

Учебник Spotlight 7, 2020. Сверено с картой `04_karta_7.md`, грамматикой `g7_8.json` (grade 7)
и сканом: с. 8, 31, 43, 61, 70, 101, SoR с. 3 и 7. После правок `python3 check.py g7.json` — 0 ошибок.

## Исправлено

| раздел / задание / пункт | что было | что стало | почему |
|---|---|---|---|
| Аудирование 1, запись + пункт 4 | Lucy «spent most of the day in Miniland, looking at the models of American landmarks»; вариант «He looked at the models in Miniland.» | Lucy «went on an African safari trek in Explore Village and saw giraffes and lions made of LEGO»; вариант «He went on a safari trek.» | Запись подсказывала ответ на страноведение 4 (что есть в Miniland USA). Explore Village и сафари из LEGO — как на с. 61 |
| Аудирование 1, запись | «There was a discount for students, so the tickets were only five pounds each.» | «…so the tickets weren't expensive.» | Кинотеатр в Калифорнии, а цена в фунтах — факт не сходится |
| Аудирование 1, запись | «but Lucy said she can't stand scary films» | «but Lucy can't stand scary films» | Косвенной речи в 7 классе нет, без согласования времён фраза режет слух |
| Аудирование 2, запись (пункт 3) | 'This isn't just a cold,' said Mrs Green. | 'I don't think it's a cold,' said Mrs Green. | «not just a cold» можно понять как «простуда, и не только» — тогда на «The nurse said that Emma had a cold» напрашивается True. Ключ False теперь однозначен |
| Чтение 1, пункт 6 | Jamie had been to London before the TV programme. (Not stated) | Jamie went to a football match in London. (Not stated) | Past Perfect в Spotlight 7 не проходят (нет в грамматике 7 класса). К тому же Jamie «was surprised by the high cost of living» — можно решить, что он в Лондоне впервые, и выйдет спор |
| Чтение 2, новость 5 | «…her dog, Max, suddenly ran into the road and stopped a little boy» | «…walking home from school with her dog, Max, when a little boy suddenly ran into the road. Max ran after him and pulled him back by his coat.» | Было нелогично: на дорогу выбегает собака, а не ребёнок, и непонятно, от чего она его спасла |
| Чтение 2, заголовок E | Teens go on air | New radio station for teens | Выражения «on air» в учебнике нет (с. 43 и Word List 4) |
| Страноведение, вопрос 10 | …the world's first cosmonaut flew in 1961. Who was he? | …Who was this cosmonaut? | «he» сразу отбрасывает вариант Valentina Tereshkova |
| Письмо | «Guess what? …» и «It's your birthday next week, isn't it?» | убрано «Guess what?»; «I know it's your birthday next week.» | В письме было пять вопросительных знаков, а нужно ровно три вопроса. Ребёнок мог принять разделительный вопрос за вопрос, на который надо ответить |

Поле `notes` обновлено: решённое убрано (£5, quieter, лишний заголовок D), остались пункты для методиста.

## Проверено, всё верно

- **Ключи всех 52 автоматических пунктов** — по одному верному ответу, вторых верных нет. В банке
  слов лексики 1 лишние слова hammer и spade не подходят ни в один пропуск. В грамматике
  has been / have gone и him / his однозначно неверны. В словообразовании пропуски (1) и (6)
  однозначны по смыслу и по артиклю an.
- **Аудирование**: каждый неверный вариант звучит в записи (Sports Camp, photography, acting,
  rafting, hiking, 6 pm, 7 pm, horror film, thriller).
- **Факты страноведения сверены со сканом**: Beefeaters «paid with meat instead of money» (с. 31);
  khomus, kumys, unty (SoR с. 3); «You can touch the capsule… Yuri Gagarin… 1961» (SoR с. 7);
  Word formation: careful (с. 8), forgettable и possible (с. 61), success и beauty (с. 70),
  impress и create (с. 101). Edinburgh Castle, St Kilda, Eton 1815, RFDSA, couch potato — как в карте.
- **Грамматика**: used to (М2), Past Continuous (М4), will / going to (М5), has gone (М6),
  сравнительные степени (М7), question tags (М8), возвратные местоимения (М10) — всё есть в
  грамматике 7 класса. Present Perfect в письме («have just come back», «have ever given») — М6.
- **Инструкции на русском** понятные и совпадают с типом заданий. Количество пунктов
  соответствует спецификации: 12 / 12 / 20 / 10 / письмо.

## На решение методиста

1. **Описки в `accept` словообразования.** Сейчас засчитываются carefuly, beautifull, beatiful,
   sucessful, succesful, unforgetable, impresive, imposible. Но задание как раз проверяет
   правописание: на с. 8 стоит «Mind the spelling», правило -ful на с. 70. Предлагаю оставить
   только верные написания или хотя бы убрать carefuly и beautifull. Спецификация говорит
   «явные описки не снижают балл», поэтому сам не правил.
2. **Страноведение 1** — «This famous castle in Scotland…» почти подсказывает ответ Edinburgh
   (Conwy в Уэльсе, Malahide в Ирландии). Предлагаю убрать «in Scotland».
3. **Модуль 5 представлен одним пунктом** (грамматика, пропуск 6). Если нужен весомее —
   заменить вопрос про RFDSA на факт из 5d (с. 51: 7 из 10 британских подростков — TV в комнате).
   Модуль 10 при этом остаётся в аудировании и грамматике.
4. **Страноведение 10** — вариант Valentina Tereshkova не из учебника, но однозначно неверный.
   Оставил.
5. **Чтение 2, заголовок E** после замены совпадает с текстом почти дословно («radio station
   for teenagers»). Если это слишком легко — можно взять «Students become DJs».
6. **Лёгкие места**: аудирование 1–2 и лексика 1 (банк слов) решаются без усилий. Для олимпиады
   это нормально как стартовые пункты, но трудных пунктов немного: словообразование и чтение 1 (NS).

## Время (по формулам брифа)

| раздел | расчёт | мин |
|---|---|---|
| Аудирование 1 | 255 слов × 2 / 120 + 1 | 5,3 |
| Аудирование 2 | 200 слов × 2 / 120 + 1 | 4,3 |
| Чтение 1 | 217 слов / 100 + 6 × 25 с | 4,7 |
| Чтение 2 | 239 слов / 100 + 6 × 25 с | 4,9 |
| Лексика 1 (банк) | 117 / 100 + 6 × 30 с | 4,2 |
| Лексика 2 (выбор формы) | 141 / 100 + 7 × 25 с | 4,3 |
| Лексика 3 (словообразование) | 115 / 100 + 7 × 40 с | 5,9 |
| Страноведение | ~280 слов вопросов и вариантов / 100 + 10 × 25 с | 4,5 |
| Письмо | чтение письма 0,8 + 70 слов / 7 слов в минуту | 10,8 |
| **Итого** | | **≈ 49 мин** (диапазон 46–53) |

**Вывод:** комплект укладывается в 60 минут по расчёту с запасом около 10 минут, таймер 75 минут
с большим запасом. Заданий не много. Скорее чуть мало по нагрузке, но состав зафиксирован
спецификацией, поэтому не добавлял. Запас можно оставить на перенос ответов и проверку.
Если нужно усложнить, лучше всего это сделать через пункты 1–2 и 5 из списка выше.
