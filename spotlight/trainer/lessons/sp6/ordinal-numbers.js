/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-ordinal-numbers",
 "grade": 6,
 "group": "10+",
 "module": "Module 2 · Here we are!",
 "topic": "Ordinal numbers",
 "title": "Порядковые числа: first, twelfth, the 21st of May",
 "memo": {
  "rule": "Порядковые числа отвечают на вопрос *«который?»*: пятый этаж, двенадцатый день рождения. Почти всегда это число + {o:th}. Три особых: {p:first, second, third}.",
  "table": {
   "head": [
    "Число",
    "Который?",
    "Кратко"
   ],
   "rows": [
    [
     "1 one",
     "{p:first}\nпервый",
     "1{p:st}"
    ],
    [
     "2 two",
     "{p:second}\nвторой",
     "2{p:nd}"
    ],
    [
     "3 three",
     "{p:third}\nтретий",
     "3{p:rd}"
    ],
    [
     "4 four",
     "four{o:th}\nчетвёртый",
     "4{o:th}"
    ],
    [
     "7 seven",
     "seven{o:th}\nседьмой",
     "7{o:th}"
    ],
    [
     "13 thirteen",
     "thirteen{o:th}\nтринадцатый",
     "13{o:th}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Пиши внимательно",
    "head": [
     "Сколько?",
     "Который?"
    ],
    "rows": [
     [
      "five\nпять",
      "fi{p:f}{o:th}\nпятый"
     ],
     [
      "nine\nдевять",
      "nin{o:th} — без e\nдевятый"
     ],
     [
      "twelve\nдвенадцать",
      "twel{p:f}{o:th}\nдвенадцатый"
     ],
     [
      "twenty\nдвадцать",
      "twent{p:ie}{o:th}\nдвадцатый"
     ],
     [
      "forty\nсорок",
      "fort{p:ie}{o:th}\nсороковой"
     ]
    ]
   },
   {
    "title": "Составные: меняется только последнее слово",
    "head": [
     "Число",
     "Который?"
    ],
    "rows": [
     [
      "21",
      "twenty-{p:first}\n21{p:st}"
     ],
     [
      "22",
      "twenty-{p:second}\n22{p:nd}"
     ],
     [
      "56",
      "fifty-six{o:th}\n56{o:th}"
     ],
     [
      "101",
      "a hundred and {p:first}\n101{p:st}"
     ]
    ]
   },
   {
    "title": "Даты: пишем коротко, читаем с the и of",
    "head": [
     "Пишем",
     "Читаем"
    ],
    "rows": [
     [
      "September 1\n1 сентября",
      "{b:the} first {b:of} September"
     ],
     [
      "July 4\n4 июля",
      "{b:the} fourth {b:of} July"
     ],
     [
      "May 22\n22 мая",
      "{b:the} twenty-second {b:of} May"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "the fiveth floor",
    "good": "the fifth floor",
    "why": "five → *fifth*: ve → f."
   },
   {
    "bad": "the twenty-oneth",
    "good": "the twenty-first",
    "why": "В конце 1 — значит *first*, и 21*st*."
   },
   {
    "bad": "It is first day of school.",
    "good": "It is the first day of school.",
    "why": "Перед порядковым числом — *the*."
   }
  ],
  "remember": "Перед порядковым числом ставим {b:the}: {b:the} third floor, {b:the} first prize. Если есть my, his, our — the не нужен: my twelfth birthday.",
  "note": "11, 12, 13 — не особые: eleven{o:th}, twelfth, thirteen{o:th} (11th, 12th, 13th), а вот 21{p:st}, 22{p:nd}, 23{p:rd}.",
  "examples": [
   {
    "en": "It's my thirteenth birthday today.",
    "ru": "Сегодня мой тринадцатый день рождения."
   },
   {
    "en": "We live on the fifth floor.",
    "ru": "Мы живём на пятом этаже."
   },
   {
    "en": "Our team took the first prize.",
    "ru": "Наша команда получила первый приз."
   },
   {
    "en": "My birthday is on the twenty-second of May.",
    "ru": "Мой день рождения — двадцать второго мая."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Число и слово",
   "say": "Соедини краткую запись и слово.",
   "hint": "Почти всегда число + *th*: seven → seventh. Особые: 1 *first*, 2 *second*, 3 *third*. Пиши внимательно: fifth, ninth, twelfth, twentieth.",
   "items": [
    {
     "pairs": [
      {
       "l": "1st",
       "r": "first",
       "why": "1st = *first*: особое слово."
      },
      {
       "l": "2nd",
       "r": "second",
       "why": "2nd = *second*: особое слово."
      },
      {
       "l": "3rd",
       "r": "third",
       "why": "3rd = *third*: особое слово."
      },
      {
       "l": "5th",
       "r": "fifth",
       "why": "5th = *fifth*: five → fif + th."
      },
      {
       "l": "9th",
       "r": "ninth",
       "why": "9th = *ninth*: nine теряет e."
      },
      {
       "l": "12th",
       "r": "twelfth",
       "why": "12th = *twelfth*: twelve → twelf + th."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "21st",
        "r": "twenty-first",
        "why": "21st: меняется только последнее — *twenty-first*."
       },
       {
        "l": "22nd",
        "r": "twenty-second",
        "why": "22nd = *twenty-second*."
       },
       {
        "l": "23rd",
        "r": "twenty-third",
        "why": "23rd = *twenty-third*."
       },
       {
        "l": "20th",
        "r": "twentieth",
        "why": "20th = *twentieth*: y → ie + th."
       },
       {
        "l": "30th",
        "r": "thirtieth",
        "why": "30th = *thirtieth*: y → ie + th."
       },
       {
        "l": "11th",
        "r": "eleventh",
        "why": "11th = *eleventh*: eleven + th."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильное слово",
   "hint": "Почти всегда число + *th*: seven → seventh. Особые: 1 *first*, 2 *second*, 3 *third*. Пиши внимательно: fifth, ninth, twelfth, twentieth.",
   "items": [
    {
     "q": "We live on the ___ floor. Press 5 in the lift!",
     "opts": [
      {
       "t": "fifth",
       "why": "Пятый — *fifth*: five → fif + th.",
       "ok": true
      },
      {
       "t": "fiveth",
       "why": "Так не пишут: ve меняется на f — *fifth*."
      },
      {
       "t": "five",
       "why": "five — «пять» (сколько?). «Пятый» (который?) — *fifth*."
      }
     ],
     "retry": {
      "q": "Today is my sister's ___ birthday. She's twelve.",
      "opts": [
       {
        "t": "twelfth",
        "why": "Двенадцатый — *twelfth*: twelve → twelf + th.",
        "ok": true
       },
       {
        "t": "twelveth",
        "why": "Так не пишут: ve меняется на f — *twelfth*."
       },
       {
        "t": "twelve",
        "why": "twelve — «двенадцать» (сколько?). «Двенадцатый» — *twelfth*."
       }
      ]
     }
    },
    {
     "q": "January is the ___ month of the year.",
     "opts": [
      {
       "t": "first",
       "why": "Первый — *first*: особое слово.",
       "ok": true
      },
      {
       "t": "oneth",
       "why": "Такого слова нет. 1 — особое: *first*."
      },
      {
       "t": "one",
       "why": "one — «один». «Первый» — *first*."
      }
     ],
     "retry": {
      "q": "Tuesday is the ___ day of the week in Britain. Monday is the first.",
      "opts": [
       {
        "t": "second",
        "why": "Второй — *second*: особое слово.",
        "ok": true
       },
       {
        "t": "twoth",
        "why": "Такого слова нет. 2 — особое: *second*."
       },
       {
        "t": "two",
        "why": "two — «два». «Второй» — *second*."
       }
      ]
     }
    },
    {
     "q": "Our flat is on the ___ floor.",
     "opts": [
      {
       "t": "ninth",
       "why": "Девятый — *ninth*: nine теряет e.",
       "ok": true
      },
      {
       "t": "nineth",
       "why": "В ninth нет e: *ninth*."
      },
      {
       "t": "nine",
       "why": "nine — «девять». «Девятый» — *ninth*."
      }
     ],
     "retry": {
      "q": "My cousin lives on the ___ floor of a tall building.",
      "opts": [
       {
        "t": "twentieth",
        "why": "Двадцатый — *twentieth*: y → ie + th.",
        "ok": true
       },
       {
        "t": "twentyth",
        "why": "y меняется на ie: *twentieth*."
       },
       {
        "t": "twenty",
        "why": "twenty — «двадцать». «Двадцатый» — *twentieth*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое окончание?",
   "say": "Разложи числа по окончанию краткой записи.",
   "hint": "Смотри на *последнюю* цифру: 1 → st, 2 → nd, 3 → rd, остальные → th. Но 11, 12, 13 — всегда th.",
   "items": [
    {
     "cols": [
      "st",
      "nd",
      "rd",
      "th"
     ],
     "why": "Окончание зависит от последней цифры: 21st, 32nd, 43rd. 11, 12, 13 и остальные — th.",
     "cards": [
      {
       "t": "21",
       "c": 0,
       "why": "21 — twenty-first: *21st*."
      },
      {
       "t": "32",
       "c": 1,
       "why": "32 — thirty-second: *32nd*."
      },
      {
       "t": "43",
       "c": 2,
       "why": "43 — forty-third: *43rd*."
      },
      {
       "t": "12",
       "c": 3,
       "why": "12 — twelfth: *12th*. 12 — не особое, хотя кончается на 2."
      },
      {
       "t": "101",
       "c": 0,
       "why": "101 — a hundred and first: *101st*."
      },
      {
       "t": "56",
       "c": 3,
       "why": "56 — fifty-sixth: *56th*."
      },
      {
       "t": "13",
       "c": 3,
       "why": "13 — thirteenth: *13th*. 13 — не особое, хотя кончается на 3."
      },
      {
       "t": "382",
       "c": 1,
       "why": "382 — three hundred and eighty-second: *382nd*."
      }
     ],
     "retry": {
      "cols": [
       "st",
       "nd",
       "rd",
       "th"
      ],
      "why": "Окончание зависит от последней цифры: 51st, 22nd, 63rd. 11, 12, 13 и остальные — th.",
      "cards": [
       {
        "t": "51",
        "c": 0,
        "why": "51 — fifty-first: *51st*."
       },
       {
        "t": "22",
        "c": 1,
        "why": "22 — twenty-second: *22nd*."
       },
       {
        "t": "63",
        "c": 2,
        "why": "63 — sixty-third: *63rd*."
       },
       {
        "t": "11",
        "c": 3,
        "why": "11 — eleventh: *11th*. 11 — не особое, хотя кончается на 1."
       },
       {
        "t": "6503",
        "c": 2,
        "why": "6503 — six thousand five hundred and third: *6503rd*."
       },
       {
        "t": "40",
        "c": 3,
        "why": "40 — fortieth: *40th*."
       },
       {
        "t": "72",
        "c": 1,
        "why": "72 — seventy-second: *72nd*."
       },
       {
        "t": "15",
        "c": 3,
        "why": "15 — fifteenth: *15th*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Напиши словом",
   "say": "Впиши порядковое число словом.",
   "hint": "Почти всегда число + *th*: seven → seventh. Особые: 1 *first*, 2 *second*, 3 *third*. Пиши внимательно: fifth, ninth, twelfth, twentieth. В составных меняется только последнее слово, между словами — дефис.",
   "items": [
    {
     "q": "Ben is the ___ (3) boy in the line.",
     "answers": [
      "third"
     ],
     "why": "3 → *third*: особое слово.",
     "wrong": [
      {
       "a": [
        "threeth",
        "thirdth"
       ],
       "why": "Такого слова нет. 3 — особое: *third*."
      },
      {
       "a": [
        "three"
       ],
       "why": "three — «три». «Третий» — *third*."
      }
     ],
     "other": "3 — одно из трёх особых слов.",
     "retry": {
      "q": "Kate is the ___ (2) girl from the left in the photo.",
      "answers": [
       "second"
      ],
      "why": "2 → *second*: особое слово.",
      "wrong": [
       {
        "a": [
         "twoth"
        ],
        "why": "Такого слова нет. 2 — особое: *second*."
       },
       {
        "a": [
         "two"
        ],
        "why": "two — «два». «Вторая» — *second*."
       }
      ],
      "other": "2 — одно из трёх особых слов."
     }
    },
    {
     "q": "It's my grandad's ___ (70) birthday on Sunday!",
     "answers": [
      "seventieth"
     ],
     "why": "70 → *seventieth*: y → ie + th.",
     "wrong": [
      {
       "a": [
        "seventyth",
        "seventyeth"
       ],
       "why": "y меняется на ie: *seventieth*."
      },
      {
       "a": [
        "seventy"
       ],
       "why": "seventy — «семьдесят». «Семидесятый» — *seventieth*."
      }
     ],
     "other": "seventy: y → ie, потом th.",
     "retry": {
      "q": "My brother is twenty today. It's his ___ (20) birthday!",
      "answers": [
       "twentieth"
      ],
      "why": "20 → *twentieth*: y → ie + th.",
      "wrong": [
       {
        "a": [
         "twentyth",
         "twentyeth"
        ],
        "why": "y меняется на ie: *twentieth*."
       },
       {
        "a": [
         "twenty"
        ],
        "why": "twenty — «двадцать». «Двадцатый» — *twentieth*."
       }
      ],
      "other": "twenty: y → ie, потом th."
     }
    },
    {
     "q": "My birthday is on the ___ (21) of March.",
     "answers": [
      "twenty-first",
      "twenty first"
     ],
     "why": "21 → *twenty-first*: меняется только последнее слово.",
     "wrong": [
      {
       "a": [
        "twenty-oneth",
        "twenty oneth"
       ],
       "why": "В конце 1 — значит *first*: twenty-first."
      },
      {
       "a": [
        "twentieth-first",
        "twentyfirst"
       ],
       "why": "Первая часть не меняется, между словами дефис: *twenty-first*."
      }
     ],
     "other": "twenty остаётся, one → first.",
     "retry": {
      "q": "Our school sports day is on the ___ (22) of May.",
      "answers": [
       "twenty-second",
       "twenty second"
      ],
      "why": "22 → *twenty-second*: меняется только последнее слово.",
      "wrong": [
       {
        "a": [
         "twenty-twoth",
         "twenty twoth"
        ],
        "why": "В конце 2 — значит *second*: twenty-second."
       },
       {
        "a": [
         "twentieth-second",
         "twentysecond"
        ],
        "why": "Первая часть не меняется, между словами дефис: *twenty-second*."
       }
      ],
      "other": "twenty остаётся, two → second."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Когда у тебя день рождения?",
   "say": "Выбери правильный вариант.",
   "hint": "Дату читаем так: *the* + порядковое число + *of* + месяц: the fourth of July.",
   "items": [
    {
     "names": [
      "Olivia",
      "Dan"
     ],
     "scene": "Оливия и Дэн составляют для класса календарь дней рождения.",
     "lines": [
      {
       "who": 0,
       "t": "When's your birthday, Dan?"
      },
      {
       "who": 1,
       "t": "It's on ___ of July.",
       "opts": [
        {
         "t": "the fourth",
         "why": "Дату читаем с the: *the fourth of July*.",
         "ok": true
        },
        {
         "t": "fourth",
         "why": "Без the нельзя: *the fourth of July*."
        },
        {
         "t": "the four",
         "why": "four — «четыре». В дате — порядковое: *the fourth*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your sister's?"
      },
      {
       "who": 1,
       "t": "Hers is on the ___ of March.",
       "opts": [
        {
         "t": "third",
         "why": "Третье — *third*: особое слово.",
         "ok": true
        },
        {
         "t": "threeth",
         "why": "Такого слова нет. 3 — особое: *third*."
        },
        {
         "t": "three",
         "why": "three — «три». В дате — *third*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Mine is on May 12. It's my ___ birthday!",
       "opts": [
        {
         "t": "twelfth",
         "why": "Двенадцатый — *twelfth*: twelve → twelf + th.",
         "ok": true
        },
        {
         "t": "twelveth",
         "why": "ve меняется на f: *twelfth*."
        },
        {
         "t": "twelve",
         "why": "twelve — «двенадцать». Который день рождения? — *twelfth*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And our teacher, Mrs Hill? Her birthday is September 1."
      },
      {
       "who": 0,
       "t": "Oh, ___ of September — the first day of school!",
       "opts": [
        {
         "t": "the first",
         "why": "September 1 читаем: *the first of September*.",
         "ok": true
        },
        {
         "t": "the one",
         "why": "one — «один». В дате — порядковое: *the first*."
        },
        {
         "t": "the oneth",
         "why": "Такого слова нет. 1 — особое: *first*."
        }
       ]
      }
     ],
     "why": "Даты: the + порядковое число + of + месяц. Особые: first, second, third; twelve → twelfth.",
     "retry": {
      "names": [
       "Tom",
       "Grace"
      ],
      "scene": "Том и Грейс ищут квартиру друга в новом доме.",
      "lines": [
       {
        "who": 0,
        "t": "Which floor is Jack on?"
       },
       {
        "who": 1,
        "t": "He's on ___ floor.",
        "opts": [
         {
          "t": "the fifth",
          "why": "Перед порядковым числом — the; five → *fifth*.",
          "ok": true
         },
         {
          "t": "fifth",
          "why": "Без the нельзя: *the fifth floor*."
         },
         {
          "t": "the fiveth",
          "why": "ve меняется на f: *the fifth*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And Sarah?"
       },
       {
        "who": 1,
        "t": "She's on the ___ floor, just above Jack.",
        "opts": [
         {
          "t": "sixth",
          "why": "Над пятым — шестой: six + th = *sixth*.",
          "ok": true
         },
         {
          "t": "sixeth",
          "why": "Просто six + th: *sixth*."
         },
         {
          "t": "six",
          "why": "six — «шесть». «Шестой» — *sixth*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is this the lift? Which button?"
       },
       {
        "who": 1,
        "t": "The ___ one from the top. Press it!",
        "opts": [
         {
          "t": "second",
          "why": "Вторая сверху — *second*: особое слово.",
          "ok": true
         },
         {
          "t": "twoth",
          "why": "Такого слова нет. 2 — особое: *second*."
         },
         {
          "t": "two",
          "why": "two — «два». «Вторая» — *second*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Hmm, it says 9. That's the ___ floor, not the fifth!",
        "opts": [
         {
          "t": "ninth",
          "why": "Девятый — *ninth*: nine теряет e.",
          "ok": true
         },
         {
          "t": "nineth",
          "why": "В ninth нет e: *ninth*."
         },
         {
          "t": "nine",
          "why": "nine — «девять». «Девятый» — *ninth*."
         }
        ]
       }
      ],
      "why": "Перед порядковым числом — the. five → fifth, nine → ninth, 2 → second."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Прочитай дату",
   "say": "Напиши дату словами так, как её читают.",
   "hint": "the + порядковое число + of + месяц: July 4 → the fourth of July.",
   "items": [
    {
     "src": "October 3",
     "task": "Как читают эту дату?",
     "answers": [
      "the third of October",
      "October the third"
     ],
     "why": "October 3 → *the third of October*.",
     "wrong": [
      {
       "a": [
        "the three of October"
       ],
       "why": "В дате — порядковое число: *third*."
      },
      {
       "a": [
        "third of October"
       ],
       "why": "Нужен the: *the third of October*."
      },
      {
       "a": [
        "the third October"
       ],
       "why": "Перед месяцем — of: *the third of October*."
      }
     ],
     "other": "the + third + of + October.",
     "retry": {
      "src": "June 2",
      "task": "Как читают эту дату?",
      "answers": [
       "the second of June",
       "June the second"
      ],
      "why": "June 2 → *the second of June*.",
      "wrong": [
       {
        "a": [
         "the two of June"
        ],
        "why": "В дате — порядковое число: *second*."
       },
       {
        "a": [
         "second of June"
        ],
        "why": "Нужен the: *the second of June*."
       },
       {
        "a": [
         "the second June"
        ],
        "why": "Перед месяцем — of: *the second of June*."
       }
      ],
      "other": "the + second + of + June."
     }
    },
    {
     "src": "December 25",
     "task": "Как читают эту дату?",
     "answers": [
      "the twenty-fifth of December",
      "the twenty fifth of December",
      "December the twenty-fifth",
      "December the twenty fifth"
     ],
     "why": "December 25 → *the twenty-fifth of December*.",
     "wrong": [
      {
       "a": [
        "the twenty-fiveth of December",
        "the twenty fiveth of December"
       ],
       "why": "five → *fifth*: the twenty-fifth."
      },
      {
       "a": [
        "the twenty-five of December"
       ],
       "why": "В дате — порядковое число: *twenty-fifth*."
      }
     ],
     "other": "the + twenty-fifth + of + December.",
     "retry": {
      "src": "February 9",
      "task": "Как читают эту дату?",
      "answers": [
       "the ninth of February",
       "February the ninth"
      ],
      "why": "February 9 → *the ninth of February*.",
      "wrong": [
       {
        "a": [
         "the nineth of February"
        ],
        "why": "В ninth нет e: *the ninth*."
       },
       {
        "a": [
         "the nine of February"
        ],
        "why": "В дате — порядковое число: *ninth*."
       }
      ],
      "other": "the + ninth + of + February."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди порядковые числа",
   "hint": "Порядковое число отвечает на вопрос «который?»: first, second, third, fifth… Числа «сколько?» (two, ten) не отмечай.",
   "items": [
    {
     "task": "Нажми на все порядковые числа (отвечают на вопрос «который?»).",
     "text": "Our school has got four floors. My classroom is on the second floor. There are twenty students in my class. Today is the first day of the third term!",
     "ok": [
      11,
      23,
      27
     ],
     "notes": {
      "4": "four — «четыре» (сколько?), не порядковое.",
      "11": "*second* — «второй».",
      "15": "twenty — «двадцать» (сколько?), не порядковое.",
      "23": "*first* — «первый».",
      "27": "*third* — «третий»."
     },
     "why": "second, first, third отвечают на вопрос «который?». four и twenty — «сколько?».",
     "retry": {
      "task": "Нажми на все порядковые числа (отвечают на вопрос «который?»).",
      "text": "My cousin is ten. Today is his tenth birthday! He's got three presents. The fifth of June is a great day!",
      "ok": [
       7,
       14
      ],
      "notes": {
       "3": "ten — «десять» (сколько лет?), не порядковое.",
       "7": "*tenth* — «десятый».",
       "11": "three — «три» (сколько?), не порядковое.",
       "14": "*fifth* — «пятое»."
      },
      "why": "tenth и fifth отвечают на вопрос «который?». ten и three — «сколько?»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Почти всегда число + *th*: seven → seventh. Особые: 1 *first*, 2 *second*, 3 *third*. Пиши внимательно: fifth, ninth, twelfth, twentieth. Перед порядковым числом — the.",
   "items": [
    {
     "q": "Правильно ли написано?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "21st — twenty-first",
       "ok": true,
       "why": "Здесь всё верно: 21 → twenty-first.",
       "brief": "21st — верно."
      },
      {
       "s": "the fiveth of May",
       "ok": false,
       "why": "five → *fifth*: the fifth of May.",
       "brief": "*fifth*."
      },
      {
       "s": "12th — twelfth",
       "ok": true,
       "why": "Здесь всё верно: twelve → twelfth.",
       "brief": "12th — верно."
      },
      {
       "s": "22th",
       "ok": false,
       "why": "В конце 2 — значит *22nd* (twenty-second).",
       "brief": "*22nd*."
      },
      {
       "s": "We live on second floor.",
       "ok": false,
       "why": "Перед порядковым числом нужен the: on *the* second floor.",
       "brief": "Нужен *the*."
      }
     ],
     "retry": {
      "q": "Правильно ли написано?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "the ninth of August",
        "ok": true,
        "why": "Здесь всё верно: nine → ninth, без e.",
        "brief": "ninth — верно."
       },
       {
        "s": "33th",
        "ok": false,
        "why": "В конце 3 — значит *33rd* (thirty-third).",
        "brief": "*33rd*."
       },
       {
        "s": "the twentyth floor",
        "ok": false,
        "why": "y → ie: the *twentieth* floor.",
        "brief": "*twentieth*."
       },
       {
        "s": "11th — eleventh",
        "ok": true,
        "why": "Здесь всё верно: 11 — не особое, eleven + th.",
        "brief": "11th — верно."
       },
       {
        "s": "He took the first prize.",
        "ok": true,
        "why": "Здесь всё верно: the + first.",
        "brief": "the first — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "the + порядковое число + то, о чём говорим. В дате: the + число + of + месяц.",
   "items": [
    {
     "ru": "Мой день рождения — пятнадцатого апреля.",
     "words": [
      "my",
      "birthday",
      "is",
      "on",
      "the",
      "fifteenth",
      "of",
      "April"
     ],
     "extra": [
      "fifteen"
     ],
     "answer": "My birthday is on the fifteenth of April.",
     "why": "Дата: on *the fifteenth of April*.",
     "wrong": [
      {
       "a": "my birthday is on the fifteenth April of",
       "why": "of стоит перед месяцем: the fifteenth *of April*."
      }
     ],
     "extraWhy": {
      "fifteen": "fifteen — «пятнадцать». В дате — порядковое: *fifteenth*."
     },
     "other": "My birthday is on the … of April.",
     "retry": {
      "ru": "Школьный концерт — четвёртого сентября.",
      "words": [
       "the",
       "school",
       "concert",
       "is",
       "on",
       "the",
       "fourth",
       "of",
       "September"
      ],
      "extra": [
       "four"
      ],
      "answer": "The school concert is on the fourth of September.",
      "why": "Дата: on *the fourth of September*.",
      "wrong": [
       {
        "a": "the school concert is on the fourth September of",
        "why": "of стоит перед месяцем: the fourth *of September*."
       }
      ],
      "extraWhy": {
       "four": "four — «четыре». В дате — порядковое: *fourth*."
      },
      "other": "The school concert is on the … of September."
     }
    },
    {
     "ru": "Его квартира на двенадцатом этаже.",
     "words": [
      "his",
      "flat",
      "is",
      "on",
      "the",
      "twelfth",
      "floor"
     ],
     "extra": [
      "twelve"
     ],
     "answer": "His flat is on the twelfth floor.",
     "why": "Который этаж? — *the twelfth floor*.",
     "wrong": [
      {
       "a": "his flat is on twelfth the floor",
       "why": "the стоит перед порядковым числом: *the twelfth* floor."
      }
     ],
     "extraWhy": {
      "twelve": "twelve — «двенадцать». «Двенадцатый» — *twelfth*."
     },
     "other": "His flat is on the … floor.",
     "retry": {
      "ru": "Её класс на третьем этаже.",
      "words": [
       "her",
       "classroom",
       "is",
       "on",
       "the",
       "third",
       "floor"
      ],
      "extra": [
       "three"
      ],
      "answer": "Her classroom is on the third floor.",
      "why": "Который этаж? — *the third floor*.",
      "wrong": [
       {
        "a": "her classroom is on third the floor",
        "why": "the стоит перед порядковым числом: *the third* floor."
       }
      ],
      "extraWhy": {
       "three": "three — «три». «Третий» — *third*."
      },
      "other": "Her classroom is on the … floor."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Почти всегда число + *th*: seven → seventh. Особые: 1 *first*, 2 *second*, 3 *third*. Пиши внимательно: fifth, ninth, twelfth, twentieth.",
   "items": [
    {
     "s": "It's my brother's nineth birthday today.",
     "bad": 3,
     "fix": [
      "ninth"
     ],
     "why": "nine → *ninth*: e пропадает.",
     "wrong": [
      {
       "a": [
        "nine"
       ],
       "why": "Который день рождения? — порядковое: *ninth*."
      },
      {
       "a": [
        "ninenth"
       ],
       "why": "Просто nin + th: *ninth*."
      }
     ],
     "pick": {
      "4": "*birthday* — верно.",
      "2": "*brother's* — верно."
     },
     "retry": {
      "s": "Our flat is on the fiveth floor.",
      "bad": 5,
      "fix": [
       "fifth"
      ],
      "why": "five → *fifth*: ve → f.",
      "wrong": [
       {
        "a": [
         "five"
        ],
        "why": "Который этаж? — порядковое: *fifth*."
       },
       {
        "a": [
         "fivth"
        ],
        "why": "ve меняется на f: *fifth*."
       }
      ],
      "pick": {
       "4": "*the* — верно: перед порядковым числом нужен the."
      }
     }
    },
    {
     "s": "My grandma is ninety today. It is her ninetyth birthday!",
     "bad": 8,
     "fix": [
      "ninetieth"
     ],
     "why": "ninety → *ninetieth*: y → ie + th.",
     "wrong": [
      {
       "a": [
        "ninety"
       ],
       "why": "Который день рождения? — порядковое: *ninetieth*."
      },
      {
       "a": [
        "ninetyeth"
       ],
       "why": "y меняется на ie: *ninetieth*."
      }
     ],
     "pick": {
      "3": "*ninety* — верно: ей девяносто (сколько?). Ошибка дальше.",
      "7": "*her* — верно."
     },
     "retry": {
      "s": "Mum is forty today. It is her fortyth birthday!",
      "bad": 7,
      "fix": [
       "fortieth"
      ],
      "why": "forty → *fortieth*: y → ie + th.",
      "wrong": [
       {
        "a": [
         "forty"
        ],
        "why": "Который день рождения? — порядковое: *fortieth*."
       },
       {
        "a": [
         "fortyeth"
        ],
        "why": "y меняется на ie: *fortieth*."
       }
      ],
      "pick": {
       "2": "*forty* — верно: ей сорок (сколько?). Ошибка дальше.",
       "6": "*her* — верно."
      }
     }
    },
    {
     "s": "Today is the twenty-oneth of October.",
     "bad": 3,
     "fix": [
      "twenty-first"
     ],
     "why": "21 → *twenty-first*: меняется только последнее слово.",
     "wrong": [
      {
       "a": [
        "twenty-one"
       ],
       "why": "В дате — порядковое число: *twenty-first*."
      },
      {
       "a": [
        "twentieth-first"
       ],
       "why": "twenty не меняется: *twenty-first*."
      }
     ],
     "pick": {
      "4": "*of* — верно: the … of October.",
      "2": "*the* — верно."
     },
     "retry": {
      "s": "Her birthday is on the twenty-threeth of June.",
      "bad": 5,
      "fix": [
       "twenty-third"
      ],
      "why": "23 → *twenty-third*: меняется только последнее слово.",
      "wrong": [
       {
        "a": [
         "twenty-three"
        ],
        "why": "В дате — порядковое число: *twenty-third*."
       },
       {
        "a": [
         "twentieth-third"
        ],
        "why": "twenty не меняется: *twenty-third*."
       }
      ],
      "pick": {
       "6": "*of* — верно: the … of June.",
       "4": "*the* — верно."
      }
     }
    }
   ]
  }
 ]
};
