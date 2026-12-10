/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-ordinal-numbers",
 "grade": 4,
 "group": "7-9",
 "module": "Module 5 · Where were you yesterday?",
 "topic": "Ordinal numbers",
 "title": "First, second, third",
 "memo": {
  "rule": "*Сколько?* — one, two, three. *Какой по счёту?* — first, second, third. В датах говорим «какое по счёту»: *the fifth of May* — пятое мая.",
  "tables": [
   {
    "title": "Как сделать «какой по счёту»",
    "head": [
     "",
     "Сколько?",
     "Какой по счёту?"
    ],
    "rows": [
     [
      "*Особые*",
      "one, two, three",
      "{p:first}, {p:second}, {p:third}\n1{p:st}, 2{p:nd}, 3{p:rd}\nпервый, второй, третий"
     ],
     [
      "*+ th*",
      "four, six, ten",
      "four{o:th}, six{o:th}, ten{o:th}\n4{o:th}, 6{o:th}, 10{o:th}"
     ],
     [
      "*Меняем буквы*",
      "five, twelve\nnine, eight\ntwenty",
      "fi{p:f}{o:th}, twel{p:f}{o:th}\nnin{o:th}, eigh{o:th}\ntwent{p:ie}{o:th}"
     ],
     [
      "*21, 22, 23*",
      "twenty-one\ntwenty-two\ntwenty-three",
      "twenty-{p:first} (21{p:st})\ntwenty-{p:second} (22{p:nd})\ntwenty-{p:third} (23{p:rd})"
     ]
    ]
   },
   {
    "title": "С the и в датах",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*the*",
      "{b:the} first day\nпервый день"
     ],
     [
      "*Дата*",
      "{b:on the} fifth {b:of} May\nпятого мая (5 мая)"
     ],
     [
      "*Сколько / какой*",
      "fifteen children — {b:the} fifteenth of June\n15 детей — 15 июня"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "fiveth",
    "good": "fifth",
    "why": "ve меняем на f: five → fi*f*th, twelve → twel*f*th."
   },
   {
    "bad": "the twenty-oneth of May",
    "good": "the twenty-first of May",
    "why": "В конце one — значит *first*."
   },
   {
    "bad": "on five of May",
    "good": "on the fifth of May",
    "why": "В дате — *the* + «какое по счёту»."
   }
  ],
  "remember": "Кончается на 1, 2, 3 (21, 22, 23, 31) — *first, second, third*: 21{p:st}, 22{p:nd}, 23{p:rd}. Но 11, 12, 13 — всегда с {o:th}: eleven{o:th}, twelf{o:th}, thirteen{o:th}!",
  "note": "Сокращение — цифра и две последние буквы слова: fir*st* → 1st, seco*nd* → 2nd, thi*rd* → 3rd, four*th* → 4th.",
  "examples": [
   {
    "en": "My birthday is on the fifth of May.",
    "ru": "Мой день рождения — пятого мая."
   },
   {
    "en": "There were fifteen children at Ann's party on the fifteenth of June.",
    "ru": "Пятнадцатого июня на празднике у Энн было пятнадцать детей."
   },
   {
    "en": "The first lesson is English.",
    "ru": "Первый урок — английский."
   },
   {
    "en": "Today is the twenty-first of March.",
    "ru": "Сегодня двадцать первое марта."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Сколько? — Какой по счёту?",
   "say": "Соедини число и слово «какой по счёту».",
   "hint": "one, two, three — особые слова. Остальные + *th*, а в five, twelve, nine, eight, twenty меняются буквы.",
   "items": [
    {
     "pairs": [
      {
       "l": "one",
       "r": "first",
       "why": "one → *first* — первый (1st). Особое слово."
      },
      {
       "l": "two",
       "r": "second",
       "why": "two → *second* — второй (2nd). Особое слово."
      },
      {
       "l": "three",
       "r": "third",
       "why": "three → *third* — третий (3rd). Особое слово."
      },
      {
       "l": "five",
       "r": "fifth",
       "why": "five → fi*f*th — пятый (5th): ve меняем на f."
      },
      {
       "l": "twelve",
       "r": "twelfth",
       "why": "twelve → twel*f*th — двенадцатый (12th): ve меняем на f."
      },
      {
       "l": "twenty",
       "r": "twentieth",
       "why": "twenty → twent*ie*th — двадцатый (20th): y меняем на ie."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "four",
        "r": "fourth",
        "why": "four → four*th* — четвёртый (4th)."
       },
       {
        "l": "eight",
        "r": "eighth",
        "why": "eight → eigh*th* — восьмой (8th): t уже есть, добавляем только h."
       },
       {
        "l": "nine",
        "r": "ninth",
        "why": "nine → nin*th* — девятый (9th): e убираем."
       },
       {
        "l": "twenty-one",
        "r": "twenty-first",
        "why": "twenty-one → twenty-*first* — двадцать первый (21st)."
       },
       {
        "l": "twenty-two",
        "r": "twenty-second",
        "why": "twenty-two → twenty-*second* — двадцать второй (22nd)."
       },
       {
        "l": "thirty",
        "r": "thirtieth",
        "why": "thirty → thirt*ie*th — тридцатый (30th): y меняем на ie."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "st, nd, rd или th?",
   "say": "Как сокращают «какой по счёту»? Разложи числа по столбикам.",
   "hint": "Посмотри на последнюю цифру: 1, 2, 3 — как first, second, third. Но 11, 12, 13 — особые!",
   "items": [
    {
     "cols": [
      "как first, second, third: *st, nd, rd*",
      "с *th*"
     ],
     "why": "Кончается на 1, 2, 3 — *st, nd, rd* (21st, 22nd, 23rd). Но 11, 12, 13 и все остальные — *th*.",
     "cards": [
      {
       "t": "21",
       "c": 0,
       "why": "21 — twenty-*first*, значит 21*st*."
      },
      {
       "t": "22",
       "c": 0,
       "why": "22 — twenty-*second*, значит 22*nd*."
      },
      {
       "t": "3",
       "c": 0,
       "why": "3 — *third*, значит 3*rd*."
      },
      {
       "t": "31",
       "c": 0,
       "why": "31 — thirty-*first*, значит 31*st*."
      },
      {
       "t": "11",
       "c": 1,
       "why": "11 — *eleventh*, значит 11*th*. Хоть и кончается на 1, но 11, 12, 13 — с th."
      },
      {
       "t": "12",
       "c": 1,
       "why": "12 — *twelfth*, значит 12*th*. Хоть и кончается на 2, но 11, 12, 13 — с th."
      },
      {
       "t": "13",
       "c": 1,
       "why": "13 — *thirteenth*, значит 13*th*. Хоть и кончается на 3, но 11, 12, 13 — с th."
      },
      {
       "t": "15",
       "c": 1,
       "why": "15 — *fifteenth*, значит 15*th*."
      }
     ],
     "retry": {
      "cols": [
       "как first, second, third: *st, nd, rd*",
       "с *th*"
      ],
      "why": "Кончается на 1, 2, 3 — *st, nd, rd* (21st, 22nd, 23rd). Но 11, 12, 13 и все остальные — *th*.",
      "cards": [
       {
        "t": "1",
        "c": 0,
        "why": "1 — *first*, значит 1*st*."
       },
       {
        "t": "2",
        "c": 0,
        "why": "2 — *second*, значит 2*nd*."
       },
       {
        "t": "23",
        "c": 0,
        "why": "23 — twenty-*third*, значит 23*rd*."
       },
       {
        "t": "21",
        "c": 0,
        "why": "21 — twenty-*first*, значит 21*st*."
       },
       {
        "t": "11",
        "c": 1,
        "why": "11 — *eleventh*, значит 11*th*. Хоть и кончается на 1, но 11, 12, 13 — с th."
       },
       {
        "t": "13",
        "c": 1,
        "why": "13 — *thirteenth*, значит 13*th*. Хоть и кончается на 3, но 11, 12, 13 — с th."
       },
       {
        "t": "19",
        "c": 1,
        "why": "19 — *nineteenth*, значит 19*th*."
       },
       {
        "t": "30",
        "c": 1,
        "why": "30 — *thirtieth*, значит 30*th*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Когда у тебя день рождения?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "«Сколько?» — fifteen, ten. «Какой по счёту?» и даты — the fifteenth, the tenth.",
   "items": [
    {
     "names": [
      "Larry",
      "Ann"
     ],
     "scene": "Ларри спрашивает подругу Энн о её дне рождения.",
     "lines": [
      {
       "who": 0,
       "t": "Ann, when's your birthday?"
      },
      {
       "who": 1,
       "t": "It's on the ___ of June!",
       "opts": [
        {
         "t": "fifteenth",
         "why": "Дата — «какое по счёту»: the *fifteenth* of June (15 июня).",
         "ok": true
        },
        {
         "t": "fifteen",
         "why": "*fifteen* — «пятнадцать», это «сколько». В дате — «какое по счёту»: the *fifteenth*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! How many children are coming to your party?"
      },
      {
       "who": 1,
       "t": "___ children!",
       "opts": [
        {
         "t": "Fifteen",
         "why": "Спросили *How many?* — «сколько?», отвечаем количеством: *Fifteen*.",
         "ok": true
        },
        {
         "t": "Fifteenth",
         "why": "*fifteenth* — «пятнадцатый». А на How many отвечаем «сколько»: *Fifteen*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it your ___ birthday?",
       "opts": [
        {
         "t": "tenth",
         "why": "День рождения «какой по счёту» — *tenth* (десятый).",
         "ok": true
        },
        {
         "t": "ten",
         "why": "*ten* — «десять», это «сколько». А день рождения «какой по счёту»: your *tenth* birthday."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it is! And when's your birthday, Larry?"
      },
      {
       "who": 0,
       "t": "It's on ___ twenty-first of July.",
       "opts": [
        {
         "t": "the",
         "why": "Перед «каким по счёту» в дате ставим *the*: on *the* twenty-first of July.",
         "ok": true
        },
        {
         "t": "a",
         "why": "В датах всегда *the*, а не a: on *the* twenty-first of July."
        }
       ]
      }
     ],
     "why": "«Сколько?» — fifteen. «Какой по счёту?» — the fifteenth, the tenth. Дата: on *the* fifteenth *of* June.",
     "retry": {
      "names": [
       "Ann",
       "Tom"
      ],
      "scene": "Энн спрашивает друга Тома о его дне рождения.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, when's your birthday?"
       },
       {
        "who": 1,
        "t": "It's on the ___ of September.",
        "opts": [
         {
          "t": "twenty-second",
          "why": "Дата — «какое по счёту»: the *twenty-second* of September (22 сентября).",
          "ok": true
         },
         {
          "t": "twenty-two",
          "why": "*twenty-two* — «двадцать два», это «сколько». В дате — the *twenty-second*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is it your ___ birthday?",
        "opts": [
         {
          "t": "ninth",
          "why": "nine → *ninth* (девятый): e убираем.",
          "ok": true
         },
         {
          "t": "nineth",
          "why": "Так не пишут: nine → *ninth*, e убираем."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it's my tenth!"
       },
       {
        "who": 0,
        "t": "How many friends are coming to your party?"
       },
       {
        "who": 1,
        "t": "___ friends!",
        "opts": [
         {
          "t": "Twelve",
          "why": "Спросили *How many?* — «сколько?», отвечаем количеством: *Twelve*.",
          "ok": true
         },
         {
          "t": "Twelfth",
          "why": "*twelfth* — «двенадцатый». А на How many отвечаем «сколько»: *Twelve*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! And my mum's birthday is on ___ eighth of March.",
        "opts": [
         {
          "t": "the",
          "why": "Перед «каким по счёту» в дате ставим *the*: on *the* eighth of March.",
          "ok": true
         },
         {
          "t": "a",
          "why": "В датах всегда *the*, а не a: on *the* eighth of March."
         }
        ]
       }
      ],
      "why": "«Сколько?» — twelve. «Какой по счёту?» — the twenty-second, the ninth, the tenth. Дата: on *the* eighth *of* March."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "five → fifth, twelve → twelfth, nine → ninth. «Какой по счёту» кончается на -st, -nd, -rd или -th.",
   "items": [
    {
     "q": "Какое слово написано *неправильно*?",
     "cards": [
      {
       "t": "first",
       "why": "*first* — первый. Написано верно."
      },
      {
       "t": "fourth",
       "why": "four + th = *fourth* — четвёртый. Написано верно."
      },
      {
       "t": "ninth",
       "why": "nine → *ninth* (e убираем) — девятый. Написано верно."
      },
      {
       "t": "fiveth",
       "why": "Так не пишут: five → *fifth*, ve меняем на f.",
       "ok": true
      }
     ],
     "why": "Запомни: fi*f*th, twel*f*th, nin*th*, eigh*th*, twent*ie*th.",
     "retry": {
      "q": "Какое слово написано *неправильно*?",
      "cards": [
       {
        "t": "second",
        "why": "*second* — второй. Написано верно."
       },
       {
        "t": "sixth",
        "why": "six + th = *sixth* — шестой. Написано верно."
       },
       {
        "t": "twentieth",
        "why": "twenty → *twentieth* (y меняем на ie) — двадцатый. Написано верно."
       },
       {
        "t": "twelveth",
        "why": "Так не пишут: twelve → *twelfth*, ve меняем на f.",
        "ok": true
       }
      ],
      "why": "Запомни: fi*f*th, twel*f*th, nin*th*, eigh*th*, twent*ie*th."
     }
    },
    {
     "q": "Какое слово отвечает на вопрос «*сколько?*», а не «какой по счёту?»",
     "cards": [
      {
       "t": "third",
       "why": "*third* — третий. Это «какой по счёту»."
      },
      {
       "t": "tenth",
       "why": "*tenth* — десятый. Это «какой по счёту»."
      },
      {
       "t": "twenty-second",
       "why": "*twenty-second* — двадцать второй. Это «какой по счёту»."
      },
      {
       "t": "thirteen",
       "why": "*thirteen* — «тринадцать», это «сколько». «Тринадцатый» — thirteen*th*.",
       "ok": true
      }
     ],
     "why": "«Сколько?» — thirteen, eighteen. «Какой по счёту?» — third, tenth, thirteenth.",
     "retry": {
      "q": "Какое слово отвечает на вопрос «*сколько?*», а не «какой по счёту?»",
      "cards": [
       {
        "t": "fifth",
        "why": "*fifth* — пятый. Это «какой по счёту»."
       },
       {
        "t": "eleventh",
        "why": "*eleventh* — одиннадцатый. Это «какой по счёту»."
       },
       {
        "t": "thirty-first",
        "why": "*thirty-first* — тридцать первый. Это «какой по счёту»."
       },
       {
        "t": "eighteen",
        "why": "*eighteen* — «восемнадцать», это «сколько». «Восемнадцатый» — eighteen*th*.",
        "ok": true
       }
      ],
      "why": "«Сколько?» — thirteen, eighteen. «Какой по счёту?» — fifth, eleventh, eighteenth."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Дата: on *the* + «какое по счёту» + *of* + месяц. «Первый урок» — *the first* lesson.",
   "items": [
    {
     "ru": "Мой день рождения — пятого мая.",
     "words": [
      "My",
      "birthday",
      "is",
      "on",
      "the",
      "fifth",
      "of",
      "May"
     ],
     "extra": [
      "five"
     ],
     "answer": "My birthday is on the fifth of May.",
     "why": "Дата: on *the fifth of* May.",
     "extraWhy": {
      "five": "*five* — «пять», это «сколько». В дате — «какое по счёту»: the *fifth*."
     },
     "retry": {
      "ru": "Мой день рождения — двенадцатого июля.",
      "words": [
       "My",
       "birthday",
       "is",
       "on",
       "the",
       "twelfth",
       "of",
       "July"
      ],
      "extra": [
       "twelve"
      ],
      "answer": "My birthday is on the twelfth of July.",
      "why": "Дата: on *the twelfth of* July.",
      "extraWhy": {
       "twelve": "*twelve* — «двенадцать», это «сколько». В дате — «какое по счёту»: the *twelfth*."
      }
     }
    },
    {
     "ru": "Первый урок — английский.",
     "words": [
      "The",
      "first",
      "lesson",
      "is",
      "English"
     ],
     "extra": [
      "one"
     ],
     "answer": "The first lesson is English.",
     "alt": [
      "English is the first lesson."
     ],
     "why": "«Первый» — *the first*: The first lesson is English.",
     "extraWhy": {
      "one": "*one* — «один», это «сколько». «Первый» — *first*."
     },
     "retry": {
      "ru": "Третий урок — математика.",
      "words": [
       "The",
       "third",
       "lesson",
       "is",
       "Maths"
      ],
      "extra": [
       "three"
      ],
      "answer": "The third lesson is Maths.",
      "alt": [
       "Maths is the third lesson."
      ],
      "why": "«Третий» — *the third*: The third lesson is Maths.",
      "extraWhy": {
       "three": "*three* — «три», это «сколько». «Третий» — *third*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь, как написано слово, и есть ли *the* перед датой.",
   "items": [
    {
     "q": "Правильно ли написано?",
     "rows": [
      {
       "s": "the ninth of May",
       "ok": true,
       "why": "nine → *ninth* (e убираем), перед датой *the*. Всё верно.",
       "brief": "nine → *ninth*."
      },
      {
       "s": "the twelveth of April",
       "ok": false,
       "why": "twelve → twel*f*th: ve меняем на f. Правильно: the twelfth of April.",
       "brief": "Правильно: *twelfth*."
      },
      {
       "s": "There are thirteen children in my class.",
       "ok": true,
       "why": "Детей сколько? — *thirteen*. Здесь «сколько», всё верно.",
       "brief": "Сколько детей — *thirteen*."
      },
      {
       "s": "My birthday is on the twenty-oneth of June.",
       "ok": false,
       "why": "В конце one — значит *first*: the twenty-first of June.",
       "brief": "Правильно: *twenty-first*."
      },
      {
       "s": "the eight of March",
       "ok": false,
       "why": "*eight* — «восемь». В дате «какое по счёту»: the *eighth* of March.",
       "brief": "Правильно: the *eighth*."
      },
      {
       "s": "January is the first month.",
       "ok": true,
       "why": "«Первый месяц» — *the first* month. Всё верно.",
       "brief": "«Первый» — *the first*."
      }
     ],
     "why": "«Какой по счёту»: first, second, third, fifth, eighth, ninth, twelfth, twenty-first. Дата: *the* … *of* + месяц.",
     "retry": {
      "q": "Правильно ли написано?",
      "rows": [
       {
        "s": "the fifth of October",
        "ok": true,
        "why": "five → *fifth*, перед датой *the*. Всё верно.",
        "brief": "five → *fifth*."
       },
       {
        "s": "the nineth of July",
        "ok": false,
        "why": "nine → *ninth*: e убираем. Правильно: the ninth of July.",
        "brief": "Правильно: *ninth*."
       },
       {
        "s": "There are twenty children in the park.",
        "ok": true,
        "why": "Детей сколько? — *twenty*. Здесь «сколько», всё верно.",
        "brief": "Сколько детей — *twenty*."
       },
       {
        "s": "the twentyth of May",
        "ok": false,
        "why": "twenty → twent*ie*th: y меняем на ie. Правильно: the twentieth of May.",
        "brief": "Правильно: *twentieth*."
       },
       {
        "s": "Today is the thirty-first of December.",
        "ok": true,
        "why": "В конце one — *first*: the thirty-first. Всё верно.",
        "brief": "31 — *thirty-first*."
       },
       {
        "s": "on the three of March",
        "ok": false,
        "why": "*three* — «три». В дате «какое по счёту»: on the *third* of March.",
        "brief": "Правильно: the *third*."
       }
      ],
      "why": "«Какой по счёту»: first, second, third, fifth, ninth, twentieth, thirty-first. Дата: *the* … *of* + месяц."
     }
    }
   ]
  }
 ]
};
