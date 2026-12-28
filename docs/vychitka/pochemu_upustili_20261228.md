# Почему вычитка пропустила ошибки и что проверять дальше (28.12.2026)

Повод - два места в Reading 7-9, юнит 0: ДЗ 1 задание 4 (сортировка, урок нельзя сдать) и ДЗ 2 задание 7 (звучит hat, написано pat).

## Почему пропущено

1. **Сортировка.** 07.12 в CLAUDE.md записано «в домашках работают обе формы» - без сверки с кодом. 10.12 по этой записи собраны семь
   сортировок курса чтения. `proverka.py` сверяла уроки с нашим же генератором, а не с тем, что понимает платформа. 28.12 курс прочитан
   как текст: слова и ключи верные, а выполнить задание никто не пробовал. Все семь починил другой чат 28.12, вместе с копиями учеников.
2. **Звук.** 10.12 пробы делались в контейнере, а «Озвучить пачкой» синтезирует заново, и запись каждый раз чуть другая.
   После озвучки сами файлы курса не прослушивались; 28.12 проверялся только текст разметки («pat.»).

## Что проверяем теперь (по видам, а не по урокам)

| проверка | чем | состояние 28.12 |
|---|---|---|
| задание можно выполнить | `tools/proverka/vypolnimo.sql` | вся база: 2 места, Reading 7-9 ю0 ДЗ 2 б7 и ю4 ДЗ 3 б7 (все фишки одинаковые) |
| звучит то, что написано | `tools/proverka/raspoznat.py` + `sverka_zvuka.py` | Reading 7-9 готов, остальные курсы идут (8156 файлов) |
| где ошибается большинство детей | `tools/proverka/oshibki_uchenikov.sql` | список есть, разбирать |
| верный ответ засчитан | ответы учеников против ключа | 39 ответов с русской буквой вместо английской (е, о, а), апостроф запятой, пробел перед «?», смайлик |
| ключ к видео | расшифровка ролика против вопросов | не делали сплошь, роликов 116 |
| пройти как ученик, на телефоне | глазами или роботом, каждый тип задания | не делали |

Не читали: Reading Club 10+, в Halloween листы h25, h29, h32, h37.

Первое разобранное место: SM1 ю1 ДЗ 3 б12, цвет худи: на видео оно тёмное, серо-фиолетовое, верным считается purple, 4 из 6 учеников ошиблись.

## Reading 7-9: записи, где распознаватель слышит другое слово

Решает слух, а не распознаватель. Опаснее всего там, где услышанное слово стоит вариантом ответа.

| слово | слышится | где |
|---|---|---|
| net | NAT | sm0 ю0 Homework 4 б6 quiz.audio; reading-sm0 ю0 Homework 4 б8 gaps.line_audio |
| zip | ZEEP | reading-sm0 ю2 Homework 1 б6 order.audio; reading-sm0 ю2 Homework 1 б7 quiz.audio; reading-sm0 ю2 Homework 6 б4 gaps.line_audio; sm0 ю2 Homework 6 б4 gaps.line_audio |
| yak | Yuck. | reading-sm0 ю2 Homework 1 б6 order.audio; sm0 ю2 Homework 4 б8 gaps.line_audio |
| chip | Chet. | reading-sm0 ю3 Homework 6 б6 order.audio |
| win | When | reading-sm0 ю4 Homework 5 б7 quiz.audio |
| three | free. | reading-sm0 ю3 Homework 4 б7 quiz.audio |
| pat | Hat | sm0 ю0 Homework 2 б6 order.audio; reading-sm0 ю0 Homework 2 б6 order.audio |
| pin | pen. | reading-sm0 ю0 Homework 3 б6 order.audio |
| bag | Back | reading-sm0 ю1 Homework 3 б6 order.audio |
| king | KIN | reading-sm0 ю5 Homework 1 б6 order.audio |
| kite | height. | reading-sm0 ю5 Homework 2 б5 quiz.audio |
| bag | Back. | reading-sm0 ю1 Homework 3 б5 quiz.audio |
| big | Bake. | reading-sm0 ю1 Homework 3 б5 quiz.audio |
| sat | SAD | reading-sm0 ю0 Homework 2 б6 order.audio |
| sat | SAD | reading-sm0 ю0 Homework 2 б5 quiz.audio |
| ham | Hem | reading-sm0 ю1 Homework 1 б6 quiz.audio |
| pin | PEN | reading-sm0 ю0 Homework 3 б5 quiz.audio |
| pan | HAN | reading-sm0 ю0 Homework 3 б5 quiz.audio |
| cat | Hat. | reading-sm0 ю5 Homework 1 б3 quiz.audio |
| cup | Pop! | reading-sm0 ю1 Homework 5 б6 order.audio |
| van | Then | reading-sm0 ю1 Homework 6 б5 quiz.audio |
| cap | Tap. | reading-sm0 ю1 Homework 5 б5 quiz.audio |
| van | then! | reading-sm0 ю1 Homework 6 б6 order.audio |
| kite | height. | reading-sm0 ю2 Homework 6 б7 quiz.audio |
| cat | TAT | reading-sm0 ю4 Homework 1 б4 quiz.audio |
| net | Not. | reading-sm0 ю0 Homework 4 б6 order.audio |
| nut | Not. | reading-sm0 ю1 Homework 4 б4 quiz.audio |
| nut | Not. | reading-sm0 ю1 Homework 4 б6 order.audio |
| cap | Tap. | reading-sm0 ю4 Homework 1 б8 gaps.line_audio |
| sing | Seng | reading-sm0 ю4 Homework 3 б7 gaps.line_audio |
| pat | Hat | reading-sm0 ю0 Homework 2 б7 gaps.line_audio |
| wig | WAKE | reading-sm0 ю1 Homework 5 б9 gaps.line_audio |
| pin | pen. | reading-sm0 ю0 Homework 3 б8 gaps.line_audio |
| sit | Set. | reading-sm0 ю0 Homework 3 б8 gaps.line_audio |
| cat | TAT | reading-sm0 ю2 Homework 5 б8 gaps.line_audio |
| kite | height. | reading-sm0 ю2 Homework 6 б8 gaps.line_audio |
| bug | Fuck. | reading-sm0 ю1 Homework 4 б8 gaps.line_audio |
