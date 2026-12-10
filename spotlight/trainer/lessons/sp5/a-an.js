/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-a-an",
 "grade": 5,
 "group": "10+",
 "module": "Module 1 · School days",
 "topic": "a/an",
 "title": "a book, an apple",
 "video": "10+/10+/13+/Articles review + travel and holidays/17.08 Articles review + travel and holidays.mp4",
 "memo": {
  "rule": "Перед *одним* предметом, который можно посчитать, ставим {b:a} или {o:an}. По-русски не переводим. Какое из двух — решает *первая буква следующего слова*.",
  "table": {
   "head": [
    "",
    "Когда",
    "Примеры"
   ],
   "rows": [
    [
     "{b:a}",
     "слово начинается\nс *согласной*\n(b, c, d, m, n, p, r…)",
     "{b:a} pen, {b:a} ruler\n{b:a} notebook\n{b:a} Maths book"
    ],
    [
     "{o:an}",
     "слово начинается\nс *гласной*\n(a, e, i, o, u)",
     "{o:an} eraser, {o:an} atlas\n{o:an} apple\n{o:an} English book"
    ]
   ]
  },
  "tables": [
   {
    "title": "Ставить или нет?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:один}",
      "{b:a} book — книга\n{o:an} apple — яблоко"
     ],
     [
      "{r:много}",
      "books — книги\napples — яблоки"
     ],
     [
      "{r:не посчитать}",
      "water — вода\nmilk — молоко"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "a eraser",
    "good": "an eraser",
    "why": "*eraser* начинается с гласной *e*."
   },
   {
    "bad": "an pencils",
    "good": "pencils",
    "why": "Карандашей много — a / an не нужно."
   },
   {
    "bad": "an new book",
    "good": "a new book",
    "why": "Смотрим на слово сразу после a / an: *new* — с n."
   }
  ],
  "remember": "Смотри на *первую букву следующего слова*: {o:a, e, i, o, u} → {o:an}, остальные → {b:a}. Много или не посчитать — ничего не ставим.",
  "examples": [
   {
    "en": "This is a notebook.",
    "ru": "Это тетрадь."
   },
   {
    "en": "It's an atlas.",
    "ru": "Это атлас."
   },
   {
    "en": "Is that an English book?",
    "ru": "Это учебник английского?"
   },
   {
    "en": "My pens and pencils are on the desk.",
    "ru": "Мои ручки и карандаши на парте."
   },
   {
    "en": "Our first lesson is an Art lesson.",
    "ru": "Наш первый урок — рисование."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "a, an или ничего?",
   "hint": "Один предмет: гласная (a, e, i, o, u) → *an*, согласная → *a*. Много — без a / an.",
   "items": [
    {
     "q": "Look, Mum! This is ___ eraser.",
     "opts": [
      {
       "t": "an",
       "ok": true,
       "why": "*eraser* начинается с гласной *e* → *an eraser*."
      },
      {
       "t": "a",
       "why": "*eraser* начинается с гласной *e*, а перед гласной — *an*: *an eraser*."
      },
      {
       "t": "без a/an",
       "why": "Ластик один, его можно посчитать — нужно a или an: *an eraser*.",
       "fill": ""
      }
     ],
     "retry": {
      "q": "What's this? — It's ___ atlas.",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "*atlas* начинается с гласной *a* → *an atlas*."
       },
       {
        "t": "a",
        "why": "*atlas* начинается с гласной *a*, а перед гласной — *an*: *an atlas*."
       },
       {
        "t": "без a/an",
        "why": "Атлас один, его можно посчитать — нужно a или an: *an atlas*.",
        "fill": ""
       }
      ]
     }
    },
    {
     "q": "Kate is ___ new pupil in our class.",
     "opts": [
      {
       "t": "a",
       "ok": true,
       "why": "Смотрим на слово сразу после a / an: *new* — с согласной n → *a new pupil*."
      },
      {
       "t": "an",
       "why": "После a / an стоит *new* — оно начинается с согласной n, поэтому *a new pupil*."
      },
      {
       "t": "без a/an",
       "why": "Кейт — одна ученица, нужно a или an: *a new pupil*.",
       "fill": ""
      }
     ],
     "retry": {
      "q": "Is that ___ English book?",
      "opts": [
       {
        "t": "an",
        "ok": true,
        "why": "Сразу после a / an — *English*, с гласной *E* → *an English book*."
       },
       {
        "t": "a",
        "why": "Слово после a / an — *English*, оно начинается с гласной, поэтому *an*: *an English book*."
       },
       {
        "t": "без a/an",
        "why": "Книга одна — нужно a или an: *an English book*.",
        "fill": ""
       }
      ]
     }
    },
    {
     "q": "Ben and Sam are ___ good friends.",
     "opts": [
      {
       "t": "без a/an",
       "ok": true,
       "why": "Друзей двое — это много (friends), a / an не ставим: *good friends*.",
       "fill": ""
      },
      {
       "t": "a",
       "why": "*friends* — их много, а a / an — только про один предмет. Правильно: *good friends*."
      },
      {
       "t": "an",
       "why": "*friends* — их много, а a / an — только про один предмет. Правильно: *good friends*."
      }
     ],
     "retry": {
      "q": "Sam has got ___ new pencils.",
      "opts": [
       {
        "t": "без a/an",
        "ok": true,
        "why": "Карандашей много (pencils) — a / an не ставим: *new pencils*.",
        "fill": ""
       },
       {
        "t": "a",
        "why": "*pencils* — их много, а a / an — только про один предмет. Правильно: *new pencils*."
       },
       {
        "t": "an",
        "why": "*pencils* — их много, а a / an — только про один предмет. Правильно: *new pencils*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "hint": "Один предмет: смотри на первую букву (a, e, i, o, u → an). Много или не посчитать — без a / an.",
   "items": [
    {
     "cols": [
      "a",
      "an",
      "без a / an"
     ],
     "why": "Согласная → a, гласная → an, много или не посчитать → ничего.",
     "cards": [
      {
       "t": "ruler",
       "c": 0,
       "why": "*r* — согласная → *a ruler*."
      },
      {
       "t": "notebook",
       "c": 0,
       "why": "*n* — согласная → *a notebook*."
      },
      {
       "t": "eraser",
       "c": 1,
       "why": "*e* — гласная → *an eraser*."
      },
      {
       "t": "orange",
       "c": 1,
       "why": "*o* — гласная → *an orange*."
      },
      {
       "t": "pens",
       "c": 2,
       "why": "*pens* — их много, a / an не ставим."
      },
      {
       "t": "water",
       "c": 2,
       "why": "Воду не посчитаешь штуками — a / an не ставим."
      }
     ],
     "retry": {
      "cols": [
       "a",
       "an",
       "без a / an"
      ],
      "why": "Согласная → a, гласная → an, много или не посчитать → ничего.",
      "cards": [
       {
        "t": "pencil case",
        "c": 0,
        "why": "*p* — согласная → *a pencil case*."
       },
       {
        "t": "desk",
        "c": 0,
        "why": "*d* — согласная → *a desk*."
       },
       {
        "t": "atlas",
        "c": 1,
        "why": "*a* — гласная → *an atlas*."
       },
       {
        "t": "apple",
        "c": 1,
        "why": "*a* — гласная → *an apple*."
       },
       {
        "t": "books",
        "c": 2,
        "why": "*books* — их много, a / an не ставим."
       },
       {
        "t": "milk",
        "c": 2,
        "why": "Молоко не посчитаешь штуками — a / an не ставим."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собираемся в школу",
   "hint": "Перед гласной (a, e, i, o, u) — *an*, перед согласной — *a*. Много — без a / an.",
   "items": [
    {
     "names": [
      "Mum",
      "Kate"
     ],
     "scene": "Утро. Мама проверяет, собрала ли Кейт рюкзак.",
     "lines": [
      {
       "who": 0,
       "t": "Kate, is your schoolbag ready?"
      },
      {
       "who": 1,
       "t": "Yes, Mum. I've got my atlas and ___ English book.",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "*English* начинается с гласной → *an English book*."
        },
        {
         "t": "a",
         "why": "*English* начинается с гласной *E*, поэтому *an*: *an English book*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about lunch? Here's ___ apple for you.",
       "opts": [
        {
         "t": "an",
         "ok": true,
         "why": "*apple* начинается с гласной *a* → *an apple*."
        },
        {
         "t": "a",
         "why": "*apple* начинается с гласной *a*, поэтому *an*: *an apple*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! Oh no, my pen is broken."
      },
      {
       "who": 0,
       "t": "Don't worry. Take ___ new pen from my desk.",
       "opts": [
        {
         "t": "a",
         "ok": true,
         "why": "Сразу после a / an — *new*, с согласной n → *a new pen*."
        },
        {
         "t": "an",
         "why": "После a / an стоит *new* — с согласной n, поэтому *a*: *a new pen*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And I need ___ for Art.",
       "opts": [
        {
         "t": "pencils",
         "ok": true,
         "why": "Карандашей много — a / an не ставим: *pencils*."
        },
        {
         "t": "a pencils",
         "why": "*pencils* — их много, a / an не ставим: просто *pencils*."
        },
        {
         "t": "an pencils",
         "why": "*pencils* — их много, a / an не ставим: просто *pencils*."
        }
       ]
      },
      {
       "who": 0,
       "t": "They're on the table. Have a good day!"
      }
     ],
     "why": "an English book, an apple (гласная), a new pen (согласная n), pencils (много — без a / an).",
     "retry": {
      "names": [
       "Sam",
       "Ben"
      ],
      "scene": "Перемена. Сэм и Бен разбирают свои парты.",
      "lines": [
       {
        "who": 0,
        "t": "Ben, can I have ___ eraser, please?",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "*eraser* начинается с гласной *e* → *an eraser*."
         },
         {
          "t": "a",
          "why": "*eraser* начинается с гласной *e*, поэтому *an*: *an eraser*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. Here you are."
       },
       {
        "who": 0,
        "t": "Thanks! What's that? Is it ___ atlas?",
        "opts": [
         {
          "t": "an",
          "ok": true,
          "why": "*atlas* начинается с гласной *a* → *an atlas*."
         },
         {
          "t": "a",
          "why": "*atlas* начинается с гласной *a*, поэтому *an*: *an atlas*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it's ___ Geography book.",
        "opts": [
         {
          "t": "a",
          "ok": true,
          "why": "*Geography* начинается с согласной *G* → *a Geography book*."
         },
         {
          "t": "an",
          "why": "*Geography* начинается с согласной *G*, поэтому *a*: *a Geography book*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! And are these ___ for Art?",
        "opts": [
         {
          "t": "paints",
          "ok": true,
          "why": "Красок много — a / an не ставим: *paints*."
         },
         {
          "t": "a paints",
          "why": "*paints* — их много, a / an не ставим: просто *paints*."
         },
         {
          "t": "an paints",
          "why": "*paints* — их много, a / an не ставим: просто *paints*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they are. Art is my favourite subject!"
       }
      ],
      "why": "an eraser, an atlas (гласная), a Geography book (согласная), paints (много — без a / an)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a или an",
   "hint": "Посмотри на первую букву слова сразу после пропуска: a, e, i, o, u → *an*, остальные → *a*.",
   "items": [
    {
     "q": "Our first lesson today is ___ IT lesson.",
     "answers": [
      "an"
     ],
     "why": "*IT* начинается с гласной *I* → *an IT lesson*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "Слово после пропуска — *IT*, оно начинается с гласной *I*, поэтому *an*."
      }
     ],
     "other": "Впиши a или an. Слово после пропуска начинается с I — это гласная.",
     "retry": {
      "q": "Our next lesson is ___ English lesson.",
      "answers": [
       "an"
      ],
      "why": "*English* начинается с гласной *E* → *an English lesson*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "Слово после пропуска — *English*, оно начинается с гласной *E*, поэтому *an*."
       }
      ],
      "other": "Впиши a или an. Слово после пропуска начинается с E — это гласная."
     }
    },
    {
     "q": "Wednesday is great — we have got ___ Music lesson!",
     "answers": [
      "a"
     ],
     "why": "*Music* начинается с согласной *M* → *a Music lesson*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "*an* — только перед гласной. *Music* начинается с согласной *M*, поэтому *a*."
      }
     ],
     "other": "Впиши a или an. Слово после пропуска начинается с M — это согласная.",
     "retry": {
      "q": "Lucy has got ___ pencil case with flowers on it.",
      "answers": [
       "a"
      ],
      "why": "*pencil* начинается с согласной *p* → *a pencil case*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "*an* — только перед гласной. *pencil* начинается с согласной *p*, поэтому *a*."
       }
      ],
      "other": "Впиши a или an. Слово после пропуска начинается с p — это согласная."
     }
    },
    {
     "q": "Sam, take this ruler. It's ___ old ruler, but it's OK.",
     "answers": [
      "an"
     ],
     "why": "Сразу после пропуска — *old*, с гласной *o* → *an old ruler*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "Смотрим на слово сразу после пропуска: *old* начинается с гласной *o*, поэтому *an*."
      }
     ],
     "other": "Впиши a или an. Смотри на слово сразу после пропуска — old.",
     "retry": {
      "q": "Kate, this is ___ interesting book. Read it!",
      "answers": [
       "an"
      ],
      "why": "Сразу после пропуска — *interesting*, с гласной *i* → *an interesting book*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "Смотрим на слово сразу после пропуска: *interesting* начинается с гласной *i*, поэтому *an*."
       }
      ],
      "other": "Впиши a или an. Смотри на слово сразу после пропуска — interesting."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где нужен an?",
   "hint": "an — перед словом на гласную: *a, e, i, o, u*.",
   "items": [
    {
     "task": "Это список Кейт для школы. Нажми на все слова, перед которыми нужен an.",
     "text": "My list for school. Book, eraser, pen, atlas, ruler, apple, notebook, orange.",
     "ok": [
      5,
      7,
      9,
      11
     ],
     "notes": {
      "4": "*book* — с согласной b → *a book*.",
      "6": "*pen* — с согласной p → *a pen*.",
      "8": "*ruler* — с согласной r → *a ruler*.",
      "10": "*notebook* — с согласной n → *a notebook*."
     },
     "why": "an eraser, an atlas, an apple, an orange — все на гласную. Остальные — с a.",
     "retry": {
      "task": "Это список Сэма для школы. Нажми на все слова, перед которыми нужен an.",
      "text": "My list for school. Umbrella, desk, English book, pencil case, egg sandwich, Maths book.",
      "ok": [
       4,
       6,
       10
      ],
      "notes": {
       "5": "*desk* — с согласной d → *a desk*.",
       "8": "*pencil* — с согласной p → *a pencil case*.",
       "12": "*Maths* — с согласной M → *a Maths book*.",
       "7": "*book* — нажимай на первое слово: an *English* book.",
       "11": "*sandwich* — нажимай на первое слово: an *egg* sandwich."
      },
      "why": "an umbrella, an English book, an egg sandwich — первое слово на гласную. Остальные — с a."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Один или много?",
   "hint": "Один предмет — с *a* или *an*. Много — без a / an, зато с -s на конце.",
   "items": [
    {
     "pairs": [
      {
       "l": "одно яблоко",
       "r": "an apple",
       "why": "Одно и на гласную → *an apple*."
      },
      {
       "l": "яблоки",
       "r": "apples",
       "why": "Много → без a / an: *apples*."
      },
      {
       "l": "одна линейка",
       "r": "a ruler",
       "why": "Одна и на согласную → *a ruler*."
      },
      {
       "l": "линейки",
       "r": "rulers",
       "why": "Много → без a / an: *rulers*."
      },
      {
       "l": "один ластик",
       "r": "an eraser",
       "why": "Один и на гласную → *an eraser*."
      },
      {
       "l": "ластики",
       "r": "erasers",
       "why": "Много → без a / an: *erasers*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "один апельсин",
        "r": "an orange",
        "why": "Один и на гласную → *an orange*."
       },
       {
        "l": "апельсины",
        "r": "oranges",
        "why": "Много → без a / an: *oranges*."
       },
       {
        "l": "одна тетрадь",
        "r": "a notebook",
        "why": "Одна и на согласную → *a notebook*."
       },
       {
        "l": "тетради",
        "r": "notebooks",
        "why": "Много → без a / an: *notebooks*."
       },
       {
        "l": "один атлас",
        "r": "an atlas",
        "why": "Один и на гласную → *an atlas*."
       },
       {
        "l": "атласы",
        "r": "atlases",
        "why": "Много → без a / an: *atlases*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь первую букву слова после a / an и сколько предметов.",
   "items": [
    {
     "q": "Правильно ли поставлены a / an?",
     "rows": [
      {
       "s": "an eraser",
       "ok": true,
       "why": "Всё верно: *e* — гласная → an.",
       "brief": "e — гласная."
      },
      {
       "s": "a apple",
       "ok": false,
       "why": "*apple* начинается с гласной: *an apple*.",
       "brief": "нужно an."
      },
      {
       "s": "a Maths book",
       "ok": true,
       "why": "Всё верно: *M* — согласная → a.",
       "brief": "M — согласная."
      },
      {
       "s": "an pens",
       "ok": false,
       "why": "Ручек много — a / an не ставим: *pens*.",
       "brief": "много — без an."
      },
      {
       "s": "an English lesson",
       "ok": true,
       "why": "Всё верно: *E* — гласная → an.",
       "brief": "E — гласная."
      },
      {
       "s": "an new desk",
       "ok": false,
       "why": "После a / an идёт *new* — с согласной: *a new desk*.",
       "brief": "new — с n, нужно a."
      }
     ],
     "why": "Гласная (a, e, i, o, u) → an, согласная → a, много → ничего.",
     "retry": {
      "q": "Правильно ли поставлены a / an?",
      "rows": [
       {
        "s": "an orange",
        "ok": true,
        "why": "Всё верно: *o* — гласная → an.",
        "brief": "o — гласная."
       },
       {
        "s": "a atlas",
        "ok": false,
        "why": "*atlas* начинается с гласной: *an atlas*.",
        "brief": "нужно an."
       },
       {
        "s": "a pencil case",
        "ok": true,
        "why": "Всё верно: *p* — согласная → a.",
        "brief": "p — согласная."
       },
       {
        "s": "a books",
        "ok": false,
        "why": "Книг много — a / an не ставим: *books*.",
        "brief": "много — без a."
       },
       {
        "s": "an old notebook",
        "ok": true,
        "why": "Всё верно: после a / an *old* — с гласной → an.",
        "brief": "old — с o."
       },
       {
        "s": "an ruler",
        "ok": false,
        "why": "*ruler* начинается с согласной: *a ruler*.",
        "brief": "нужно a."
       }
      ],
      "why": "Гласная (a, e, i, o, u) → an, согласная → a, много → ничего."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно лишнее слово не понадобится. Перед гласной — an, перед согласной — a, много — ничего.",
   "items": [
    {
     "ru": "Это учебник английского.",
     "words": [
      "this",
      "is",
      "an",
      "English",
      "book"
     ],
     "extra": [
      "a"
     ],
     "answer": "This is an English book.",
     "why": "*English* начинается с гласной → *an*.",
     "wrong": [
      {
       "a": "this is English an book",
       "why": "a / an стоит перед словом: *an English book*."
      }
     ],
     "extraWhy": {
      "a": "*English* начинается с гласной *E* — нужно *an*, а не a."
     },
     "retry": {
      "ru": "Наш первый урок — рисование.",
      "words": [
       "our",
       "first",
       "lesson",
       "is",
       "an",
       "Art",
       "lesson"
      ],
      "extra": [
       "a"
      ],
      "answer": "Our first lesson is an Art lesson.",
      "why": "*Art* начинается с гласной → *an*.",
      "wrong": [
       {
        "a": "our first lesson is Art an lesson",
        "why": "a / an стоит перед словом: *an Art lesson*."
       }
      ],
      "extraWhy": {
       "a": "*Art* начинается с гласной *A* — нужно *an*, а не a."
      },
      "alt": [
       "An Art lesson is our first lesson."
      ]
     }
    },
    {
     "ru": "Мои ручки — в моём рюкзаке.",
     "words": [
      "my",
      "pens",
      "are",
      "in",
      "my",
      "schoolbag"
     ],
     "extra": [
      "an"
     ],
     "answer": "My pens are in my schoolbag.",
     "why": "Ручек много — a / an не нужен; перед schoolbag уже есть *my*.",
     "wrong": [
      {
       "a": "my schoolbag are in my pens",
       "why": "Наоборот: ручки — в рюкзаке: *My pens are in my schoolbag.*"
      }
     ],
     "extraWhy": {
      "an": "*an* — только перед одним предметом на гласную. pens — их много, а перед schoolbag уже есть my."
     },
     "retry": {
      "ru": "Мои карандаши — на парте.",
      "words": [
       "my",
       "pencils",
       "are",
       "on",
       "the",
       "desk"
      ],
      "extra": [
       "an"
      ],
      "answer": "My pencils are on the desk.",
      "why": "Карандашей много — a / an не нужен.",
      "wrong": [
       {
        "a": "my desk are on the pencils",
        "why": "Наоборот: карандаши — на парте: *My pencils are on the desk.*"
       }
      ],
      "extraWhy": {
       "an": "*an* — только перед одним предметом на гласную. pencils — их много, а desk начинается с согласной."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "an — перед гласной (a, e, i, o, u), a — перед согласной; много — без a / an.",
   "items": [
    {
     "q": "Перед тремя словами ставим an. Какое лишнее?",
     "cards": [
      {
       "t": "eraser",
       "why": "*e* — гласная → an eraser. Подходит."
      },
      {
       "t": "atlas",
       "why": "*a* — гласная → an atlas. Подходит."
      },
      {
       "t": "ruler",
       "ok": true,
       "why": "*r* — согласная, поэтому *a ruler*, а не an."
      },
      {
       "t": "orange",
       "why": "*o* — гласная → an orange. Подходит."
      }
     ],
     "why": "an eraser, an atlas, an orange — но a ruler.",
     "retry": {
      "q": "Перед тремя словами ставим an. Какое лишнее?",
      "cards": [
       {
        "t": "apple",
        "why": "*a* — гласная → an apple. Подходит."
       },
       {
        "t": "notebook",
        "ok": true,
        "why": "*n* — согласная, поэтому *a notebook*, а не an."
       },
       {
        "t": "English book",
        "why": "*E* — гласная → an English book. Подходит."
       },
       {
        "t": "umbrella",
        "why": "*u* — гласная → an umbrella. Подходит."
       }
      ],
      "why": "an apple, an English book, an umbrella — но a notebook."
     }
    },
    {
     "q": "Перед тремя словами ставим a. Какое лишнее?",
     "cards": [
      {
       "t": "pen",
       "why": "Одна ручка → a pen. Подходит."
      },
      {
       "t": "desk",
       "why": "Одна парта → a desk. Подходит."
      },
      {
       "t": "pencils",
       "ok": true,
       "why": "*pencils* — их много, a / an не ставим."
      },
      {
       "t": "Maths book",
       "why": "Один учебник → a Maths book. Подходит."
      }
     ],
     "why": "a pen, a desk, a Maths book — но pencils без a / an: их много.",
     "retry": {
      "q": "Перед тремя словами ставим a. Какое лишнее?",
      "cards": [
       {
        "t": "notebook",
        "why": "Одна тетрадь → a notebook. Подходит."
       },
       {
        "t": "books",
        "ok": true,
        "why": "*books* — их много, a / an не ставим."
       },
       {
        "t": "ruler",
        "why": "Одна линейка → a ruler. Подходит."
       },
       {
        "t": "pencil case",
        "why": "Один пенал → a pencil case. Подходит."
       }
      ],
      "why": "a notebook, a ruler, a pencil case — но books без a / an: их много."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Найди a или an и посмотри на первую букву следующего слова.",
   "items": [
    {
     "s": "Mrs Brown has got a eraser and a pen.",
     "bad": 4,
     "fix": [
      "an"
     ],
     "why": "*eraser* начинается с гласной → *an eraser*.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "Это и есть ошибка: перед *eraser* (гласная e) нужно *an*."
      }
     ],
     "pick": {
      "7": "*a pen* — верно: p — согласная.",
      "1": "*Brown* — верно, ошибка в a / an."
     },
     "retry": {
      "s": "Sam has got a pencil and a orange.",
      "bad": 6,
      "fix": [
       "an"
      ],
      "why": "*orange* начинается с гласной → *an orange*.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "Это и есть ошибка: перед *orange* (гласная o) нужно *an*."
       }
      ],
      "pick": {
       "3": "*a pencil* — верно: p — согласная."
      }
     }
    },
    {
     "s": "Look! It's an new pencil case.",
     "bad": 2,
     "fix": [
      "a"
     ],
     "why": "Сразу после a / an — *new*, с согласной → *a new pencil case*.",
     "wrong": [
      {
       "a": [
        "an"
       ],
       "why": "Это и есть ошибка: *new* начинается с согласной n, нужно *a*."
      }
     ],
     "pick": {
      "4": "*pencil* — не на него смотрим: сразу после a / an стоит *new*."
     },
     "retry": {
      "s": "Kate is an good pupil.",
      "bad": 2,
      "fix": [
       "a"
      ],
      "why": "Сразу после a / an — *good*, с согласной → *a good pupil*.",
      "wrong": [
       {
        "a": [
         "an"
        ],
        "why": "Это и есть ошибка: *good* начинается с согласной g, нужно *a*."
       }
      ],
      "pick": {
       "4": "*pupil* — не на него смотрим: сразу после a / an стоит *good*."
      }
     }
    }
   ]
  }
 ]
};
