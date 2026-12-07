# ТЗ платформе: у курса Holidays в названии домашки нет «Unit N» (04.12.2026)

**Что видно сейчас.** Домашки и уроки курса Holidays (slug `holidays`) называются у ученика, в журнале и в проверке так:
«HOLIDAYS Unit 2 New Year Homework · 7–9 · beginners», «HOLIDAYS Unit 1 Halloween Homework · 4–6».
«Unit 1 / Unit 2» тут — порядковый номер юнита-праздника (Halloween, New Year), учебника у курса нет, и слово сбивает.

**Как надо.** Для курса `holidays` номер юнита в названии не выводить — так же, как уже сделано для Wow Dragon:
«Holidays · New Year Homework · 7–9 · beginners» (или просто «New Year Homework · 7–9 · beginners»).

**Где.** Две функции с одним и тем же правилом:
- `src/public/homework/model.ts` → `homeworkTitle()` (заголовок у ученика);
- `src/features/hwReview/model.ts` → `hwCode()` (журнал, проверка, колокольчик, контроль качества).

В обеих условие «без юнита» сейчас `/^WD/.test(code) || /^(unit|final)\b/i.test(t) || unitNo == null`.
Добавить туда `code === 'HOLIDAYS'`. По желанию в `courseCode()` (`src/public/homework/model.ts`)
отдавать для `holidays` не «HOLIDAYS», а «Holidays».

**Проверить.** Тест рядом с существующими (`__tests__/model.test.ts`):
`hwCode('holidays', 2, 'New Year Homework · 7–9 · beginners')` → `'Holidays New Year Homework · 7–9 · beginners'`.
Данные в базе менять не нужно: юниты называются просто «Halloween» и «New Year».
