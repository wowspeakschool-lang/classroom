/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-comparatives-superlatives",
 "grade": 9,
 "group": "10+",
 "module": "Module 5 · Art & Literature",
 "topic": "Comparatives & Superlatives",
 "title": "older than, more talented, the greatest, the most famous",
 "video": "10+/10+/Comparatives superlatives Places in town/17.04 Webinar_10-12_Comparatives superlatives Places in town.mp4",
 "memo": {
  "rule": "Сравниваем двоих — *сравнительная степень + than*. Выбираем «самого» из всех — *the + превосходная степень + in / of*. Короткие слова получают -er / -est, длинные — more / most.",
  "table": {
   "head": [
    "",
    "Двоих\n(… than)",
    "Из всех\n(the …)"
   ],
   "rows": [
    [
     "Короткие слова\n(1 слог)",
     "old{o:er} {b:than}\nстарше, чем",
     "{b:the} old{o:est}\nсамый старый"
    ],
    [
     "Длинные слова\n(2–3 слога и больше)",
     "{o:more} famous {b:than}\nизвестнее, чем",
     "{b:the} {o:most} famous\nсамый известный"
    ]
   ]
  },
  "tables": [
   {
    "title": "После превосходной степени: in или of?",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{p:in}",
      "место или группа:\nin the world, in our class",
      "the oldest theatre {p:in} London\nсамый старый театр в Лондоне"
     ],
     [
      "{p:of}",
      "из числа:\nof all, of the three, of the year",
      "the most exciting film {p:of} the year\nсамый захватывающий фильм года"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "more old",
    "good": "older",
    "why": "Короткое слово — только -er."
   },
   {
    "bad": "the most longest",
    "good": "the longest",
    "why": "-est и most вместе не ставят."
   },
   {
    "bad": "the oldest of the city",
    "good": "the oldest in the city",
    "why": "Место — *in*."
   }
  ],
  "remember": "Двоих — *-er / more + than*. Из всех — *the -est / the most + in / of*. Перед превосходной степенью всегда *the*.",
  "note": "«Чем» — *than* (не then). Одно слово — один способ: либо -er / -est, либо more / most, вместе никогда (не more older). Исключение — двусложные слова на -y: easy — easier, the easiest.",
  "examples": [
   {
    "en": "The Hermitage is older than the Tretyakov Gallery.",
    "ru": "Эрмитаж старше Третьяковской галереи."
   },
   {
    "en": "This novel is more interesting than the film.",
    "ru": "Этот роман интереснее фильма."
   },
   {
    "en": "It's the oldest theatre in the city.",
    "ru": "Это самый старый театр в городе."
   },
   {
    "en": "The Mona Lisa is the most famous painting in the world.",
    "ru": "«Мона Лиза» — самая известная картина в мире."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-er или more?",
   "say": "Разложи слова: как они образуют степени сравнения?",
   "hint": "Короткое слово (1 слог) — *-er / -est*. Длинное (2–3 слога и больше) — *more / most*.",
   "items": [
    {
     "cols": [
      "-er / -est",
      "more / most"
     ],
     "cards": [
      {
       "t": "old",
       "c": 0,
       "why": "*old* — короткое слово: older, the oldest."
      },
      {
       "t": "famous",
       "c": 1,
       "why": "*famous* — длинное слово: more famous, the most famous."
      },
      {
       "t": "young",
       "c": 0,
       "why": "*young* — короткое слово: younger, the youngest."
      },
      {
       "t": "talented",
       "c": 1,
       "why": "*talented* — длинное слово: more talented, the most talented."
      },
      {
       "t": "great",
       "c": 0,
       "why": "*great* — короткое слово: greater, the greatest."
      },
      {
       "t": "expensive",
       "c": 1,
       "why": "*expensive* — длинное слово: more expensive, the most expensive."
      }
     ],
     "why": "Короткие слова — -er / -est; длинные — more / most.",
     "retry": {
      "cols": [
       "-er / -est",
       "more / most"
      ],
      "cards": [
       {
        "t": "cheap",
        "c": 0,
        "why": "*cheap* — короткое слово: cheaper, the cheapest."
       },
       {
        "t": "popular",
        "c": 1,
        "why": "*popular* — длинное слово: more popular, the most popular."
       },
       {
        "t": "long",
        "c": 0,
        "why": "*long* — короткое слово: longer, the longest."
       },
       {
        "t": "beautiful",
        "c": 1,
        "why": "*beautiful* — длинное слово: more beautiful, the most beautiful."
       },
       {
        "t": "rich",
        "c": 0,
        "why": "*rich* — короткое слово: richer, the richest."
       },
       {
        "t": "interesting",
        "c": 1,
        "why": "*interesting* — длинное слово: more interesting, the most interesting."
       }
      ],
      "why": "Короткие слова — -er / -est; длинные — more / most."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "С *than* — сравнительная степень (-er / more). С *the* и «из всех» — превосходная (-est / most). Место — *in*, «из числа» — *of*.",
   "items": [
    {
     "q": "Van Gogh's paintings are ___ now than they were 100 years ago.",
     "opts": [
      {
       "t": "more expensive",
       "ok": true,
       "why": "Сравниваем «сейчас» и «тогда», дальше than — *more expensive*: длинное слово, поэтому more."
      },
      {
       "t": "expensiver",
       "why": "expensive — длинное слово, -er к нему не добавляют: *more expensive*."
      },
      {
       "t": "the most expensive",
       "why": "Дальше стоит *than* — значит, сравниваем двоих: сравнительная степень *more expensive*."
      }
     ],
     "retry": {
      "q": "This poem is ___ than the one we read last week.",
      "opts": [
       {
        "t": "more beautiful",
        "ok": true,
        "why": "Сравниваем два стихотворения, дальше than — *more beautiful*: длинное слово, поэтому more."
       },
       {
        "t": "beautifuller",
        "why": "beautiful — длинное слово, -er к нему не добавляют: *more beautiful*."
       },
       {
        "t": "the most beautiful",
        "why": "Дальше стоит *than* — значит, сравниваем двоих: сравнительная степень *more beautiful*."
       }
      ]
     }
    },
    {
     "q": "It's the ___ building in our town — it was built in 1650.",
     "opts": [
      {
       "t": "oldest",
       "ok": true,
       "why": "Самое старое из всех зданий города — превосходная степень: *the oldest*."
      },
      {
       "t": "older",
       "why": "После *the*, когда выбираем из всех зданий города, — превосходная степень: the *oldest*."
      },
      {
       "t": "most old",
       "why": "old — короткое слово: the *oldest*, а не most old."
      }
     ],
     "retry": {
      "q": "This is the ___ book in the library — it has 2,000 pages!",
      "opts": [
       {
        "t": "longest",
        "ok": true,
        "why": "Самая длинная из всех книг библиотеки — превосходная степень: *the longest*."
       },
       {
        "t": "longer",
        "why": "После *the*, когда выбираем из всех книг, — превосходная степень: the *longest*."
       },
       {
        "t": "most long",
        "why": "long — короткое слово: the *longest*, а не most long."
       }
      ]
     }
    },
    {
     "q": "It's the most popular museum ___ the country.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "Страна — это место: the most popular museum *in* the country."
      },
      {
       "t": "of",
       "why": "*of* — «из числа» (of all, of the three). Страна — место: *in* the country."
      },
      {
       "t": "than",
       "why": "*than* — после сравнительной степени. После превосходной — *in* или *of*."
      }
     ],
     "retry": {
      "q": "She's the most talented student ___ all.",
      "opts": [
       {
        "t": "of",
        "ok": true,
        "why": "«Из всех» — *of* all."
       },
       {
        "t": "in",
        "why": "*in* — место или группа (in the class). «Из всех» — *of* all."
       },
       {
        "t": "than",
        "why": "*than* — после сравнительной степени. После превосходной — *in* или *of*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь слово в нужную форму",
   "say": "Поставь слово из скобок в нужную форму. Если нужно, добавь the, more или most.",
   "hint": "Есть *than* — сравнительная степень. Выбираем «самого» из всех — *the* + превосходная. Короткие слова — -er / -est, длинные — more / most.",
   "items": [
    {
     "q": "Mozart was ___ (young) than Haydn.",
     "answers": [
      "younger"
     ],
     "why": "Сравниваем двоих с *than*, young — короткое слово: *younger*.",
     "wrong": [
      {
       "a": [
        "more young"
       ],
       "why": "young — короткое слово: *younger*, без more."
      },
      {
       "a": [
        "youngest",
        "the youngest"
       ],
       "why": "Дальше стоит *than* — сравниваем двоих: сравнительная степень *younger*."
      }
     ],
     "other": "Дальше стоит than. Слово короткое.",
     "retry": {
      "q": "Tickets for the cinema are ___ (cheap) than tickets for the theatre.",
      "answers": [
       "cheaper"
      ],
      "why": "Сравниваем двоих с *than*, cheap — короткое слово: *cheaper*.",
      "wrong": [
       {
        "a": [
         "more cheap"
        ],
        "why": "cheap — короткое слово: *cheaper*, без more."
       },
       {
        "a": [
         "cheapest",
         "the cheapest"
        ],
        "why": "Дальше стоит *than* — сравниваем двоих: сравнительная степень *cheaper*."
       }
      ],
      "other": "Дальше стоит than. Слово короткое."
     }
    },
    {
     "q": "Dali is one of ___ (famous) artists of the 20th century.",
     "answers": [
      "the most famous"
     ],
     "why": "«Один из самых известных» — превосходная степень: *the most famous*.",
     "wrong": [
      {
       "a": [
        "most famous"
       ],
       "why": "Перед превосходной степенью нужен *the*: the most famous."
      },
      {
       "a": [
        "the famousest",
        "famousest"
       ],
       "why": "famous — длинное слово: *the most famous*."
      },
      {
       "a": [
        "more famous",
        "the more famous"
       ],
       "why": "«Один из самых …» — выбираем из всех художников: превосходная степень *the most famous*."
      }
     ],
     "other": "«Один из самых …». Слово длинное. Если нужно, добавь the, more или most.",
     "retry": {
      "q": "It's one of ___ (exciting) books I've ever read.",
      "answers": [
       "the most exciting"
      ],
      "why": "«Одна из самых захватывающих» — превосходная степень: *the most exciting*.",
      "wrong": [
       {
        "a": [
         "most exciting"
        ],
        "why": "Перед превосходной степенью нужен *the*: the most exciting."
       },
       {
        "a": [
         "the excitingest",
         "excitingest"
        ],
        "why": "exciting — длинное слово: *the most exciting*."
       },
       {
        "a": [
         "more exciting",
         "the more exciting"
        ],
        "why": "«Одна из самых …» — выбираем из всех книг: превосходная степень *the most exciting*."
       }
      ],
      "other": "«Одна из самых …». Слово длинное. Если нужно, добавь the, more или most."
     }
    },
    {
     "q": "This is ___ (old) theatre in the city.",
     "answers": [
      "the oldest"
     ],
     "why": "Самый старый из всех театров города — *the oldest*.",
     "wrong": [
      {
       "a": [
        "oldest"
       ],
       "why": "Перед превосходной степенью нужен *the*: the oldest."
      },
      {
       "a": [
        "the most old",
        "most old"
       ],
       "why": "old — короткое слово: *the oldest*."
      },
      {
       "a": [
        "older",
        "the older"
       ],
       "why": "Выбираем из всех театров города — превосходная степень: *the oldest*."
      }
     ],
     "other": "Выбираем из всех театров. Слово короткое. Если нужно, добавь the, more или most.",
     "retry": {
      "q": "The Volga is ___ (long) river in Europe.",
      "answers": [
       "the longest"
      ],
      "why": "Самая длинная из всех рек Европы — *the longest*.",
      "wrong": [
       {
        "a": [
         "longest"
        ],
        "why": "Перед превосходной степенью нужен *the*: the longest."
       },
       {
        "a": [
         "the most long",
         "most long"
        ],
        "why": "long — короткое слово: *the longest*."
       },
       {
        "a": [
         "longer",
         "the longer"
        ],
        "why": "Выбираем из всех рек Европы — превосходная степень: *the longest*."
       }
      ],
      "other": "Выбираем из всех рек Европы. Слово короткое. Если нужно, добавь the, more или most."
     }
    },
    {
     "q": "Modern art is ___ (popular) with young people than classical art.",
     "answers": [
      "more popular"
     ],
     "why": "Сравниваем двоих с *than*, popular — длинное слово: *more popular*.",
     "wrong": [
      {
       "a": [
        "popularer"
       ],
       "why": "popular — длинное слово: *more popular*."
      },
      {
       "a": [
        "the most popular",
        "most popular"
       ],
       "why": "Дальше стоит *than* — сравниваем двоих: сравнительная степень *more popular*."
      }
     ],
     "other": "Дальше стоит than. Слово длинное.",
     "retry": {
      "q": "The second exhibition was ___ (interesting) than the first.",
      "answers": [
       "more interesting"
      ],
      "why": "Сравниваем двоих с *than*, interesting — длинное слово: *more interesting*.",
      "wrong": [
       {
        "a": [
         "interestinger"
        ],
        "why": "interesting — длинное слово: *more interesting*."
       },
       {
        "a": [
         "the most interesting",
         "most interesting"
        ],
        "why": "Дальше стоит *than* — сравниваем двоих: сравнительная степень *more interesting*."
       }
      ],
      "other": "Дальше стоит than. Слово длинное."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Куда пойдём?",
   "hint": "С *than* — -er / more. Самый из всех — *the -est / the most*. Короткие слова — -er / -est, длинные — more / most.",
   "items": [
    {
     "names": [
      "Anna",
      "Tom"
     ],
     "scene": "Анна и Том выбирают, на какой фильм пойти в выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Let's see the new sci-fi film. The reviews say it's ___ than the first part.",
       "opts": [
        {
         "t": "more exciting",
         "ok": true,
         "why": "Сравниваем с первой частью через than; exciting — длинное слово: *more exciting*."
        },
        {
         "t": "excitinger",
         "why": "exciting — длинное слово, -er к нему не добавляют: *more exciting*."
        },
        {
         "t": "the most exciting",
         "why": "Дальше *than* — сравниваем двоих: *more exciting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hmm, but it's three hours long. That's ___ film of the year!",
       "opts": [
        {
         "t": "the longest",
         "ok": true,
         "why": "Самый длинный из всех фильмов года — *the longest*."
        },
        {
         "t": "the most long",
         "why": "long — короткое слово: *the longest*."
        },
        {
         "t": "longer",
         "why": "Выбираем из всех фильмов года — превосходная степень: *the longest*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, what about the comedy with Max Hill? He's ___ actor in Britain.",
       "opts": [
        {
         "t": "the most talented",
         "ok": true,
         "why": "Самый талантливый из всех актёров — *the most talented*: длинное слово."
        },
        {
         "t": "the talentedest",
         "why": "talented — длинное слово: *the most talented*."
        },
        {
         "t": "more talented",
         "why": "Выбираем из всех актёров Британии — превосходная степень: *the most talented*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. And the cinema in Park Street is ___ than the one in the centre.",
       "opts": [
        {
         "t": "cheaper",
         "ok": true,
         "why": "Сравниваем два кинотеатра через than; cheap — короткое слово: *cheaper*."
        },
        {
         "t": "more cheap",
         "why": "cheap — короткое слово: *cheaper*."
        },
        {
         "t": "the cheapest",
         "why": "Дальше *than* — сравниваем двоих: *cheaper*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! It's also ___ cinema in our town — it opened last month.",
       "opts": [
        {
         "t": "the newest",
         "ok": true,
         "why": "Самый новый из всех кинотеатров города — *the newest*."
        },
        {
         "t": "the most new",
         "why": "new — короткое слово: *the newest*."
        },
        {
         "t": "newer",
         "why": "Выбираем из всех кинотеатров города — превосходная степень: *the newest*."
        }
       ]
      }
     ],
     "why": "Двоих — *-er / more + than*; из всех — *the -est / the most*.",
     "retry": {
      "names": [
       "Kate",
       "Jack"
      ],
      "scene": "Кейт и Джек выбирают книгу в подарок однокласснику.",
      "lines": [
       {
        "who": 0,
        "t": "How about this novel? It's ___ than the one we bought last year.",
        "opts": [
         {
          "t": "more interesting",
          "ok": true,
          "why": "Сравниваем две книги через than; interesting — длинное слово: *more interesting*."
         },
         {
          "t": "interestinger",
          "why": "interesting — длинное слово: *more interesting*."
         },
         {
          "t": "the most interesting",
          "why": "Дальше *than* — сравниваем двоих: *more interesting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe, but it's ___ book in the shop!",
        "opts": [
         {
          "t": "the most expensive",
          "ok": true,
          "why": "Самая дорогая из всех книг магазина — *the most expensive*."
         },
         {
          "t": "the expensivest",
          "why": "expensive — длинное слово: *the most expensive*."
         },
         {
          "t": "more expensive",
          "why": "Выбираем из всех книг магазина — превосходная степень: *the most expensive*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then let's take this one. It's ___ of all the books here.",
        "opts": [
         {
          "t": "the cheapest",
          "ok": true,
          "why": "Самая дешёвая из всех — *the cheapest* of all."
         },
         {
          "t": "the most cheap",
          "why": "cheap — короткое слово: *the cheapest*."
         },
         {
          "t": "cheaper",
          "why": "«Из всех» — превосходная степень: *the cheapest*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. And the writer is ___ than the writer of the first book.",
        "opts": [
         {
          "t": "younger",
          "ok": true,
          "why": "Сравниваем двоих через than; young — короткое слово: *younger*."
         },
         {
          "t": "more young",
          "why": "young — короткое слово: *younger*."
         },
         {
          "t": "the youngest",
          "why": "Дальше *than* — сравниваем двоих: *younger*."
         }
        ]
       }
      ],
      "why": "Двоих — *-er / more + than*; из всех — *the -est / the most*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "«A не такой …, как B» = «B …-er / more …, чем A». «Ни один … не такой …, как X» = «X — the -est / the most …».",
   "items": [
    {
     "src": "The play isn't as long as the film.",
     "task": "Начни с *The film* и используй сравнительную степень.",
     "answers": [
      "The film is longer than the play."
     ],
     "why": "Пьеса не такая длинная → фильм *длиннее*: The film is longer than the play.",
     "wrong": [
      {
       "a": [
        "The film is more long than the play."
       ],
       "why": "long — короткое слово: *longer*."
      },
      {
       "a": [
        "The film is longest than the play.",
        "The film is the longest than the play."
       ],
       "why": "Сравниваем двоих с than — сравнительная степень: *longer*."
      },
      {
       "a": [
        "The film is longer then the play."
       ],
       "why": "«Чем» — *than*, а не then."
      }
     ],
     "other": "Схема: The film + is + longer + than + the play.",
     "retry": {
      "src": "The theatre isn't as old as the museum.",
      "task": "Начни с *The museum* и используй сравнительную степень.",
      "answers": [
       "The museum is older than the theatre."
      ],
      "why": "Театр не такой старый → музей *старше*: The museum is older than the theatre.",
      "wrong": [
       {
        "a": [
         "The museum is more old than the theatre."
        ],
        "why": "old — короткое слово: *older*."
       },
       {
        "a": [
         "The museum is oldest than the theatre.",
         "The museum is the oldest than the theatre."
        ],
        "why": "Сравниваем двоих с than — сравнительная степень: *older*."
       },
       {
        "a": [
         "The museum is older then the theatre."
        ],
        "why": "«Чем» — *than*, а не then."
       }
      ],
      "other": "Схема: The museum + is + older + than + the theatre."
     }
    },
    {
     "src": "No other painting in the gallery is as beautiful as this one.",
     "task": "Начни с *This is* и используй превосходную степень.",
     "answers": [
      "This is the most beautiful painting in the gallery."
     ],
     "why": "Ни одна картина не такая красивая → эта *самая красивая*: the most beautiful … in the gallery.",
     "wrong": [
      {
       "a": [
        "This is most beautiful painting in the gallery."
       ],
       "why": "Перед превосходной степенью нужен *the*."
      },
      {
       "a": [
        "This is the most beautiful painting of the gallery."
       ],
       "why": "Галерея — это место: *in* the gallery."
      },
      {
       "a": [
        "This is the more beautiful painting in the gallery."
       ],
       "why": "Выбираем из всех картин — превосходная степень: *the most beautiful*."
      }
     ],
     "other": "Схема: This is + the most beautiful painting + in the gallery.",
     "retry": {
      "src": "No other singer in the band is as popular as Lucy.",
      "task": "Начни с *Lucy is* и используй превосходную степень.",
      "answers": [
       "Lucy is the most popular singer in the band."
      ],
      "why": "Ни одна певица не такая популярная → Люси *самая популярная*: the most popular … in the band.",
      "wrong": [
       {
        "a": [
         "Lucy is most popular singer in the band."
        ],
        "why": "Перед превосходной степенью нужен *the*."
       },
       {
        "a": [
         "Lucy is the most popular singer of the band."
        ],
        "why": "Группа — это *in*: in the band."
       },
       {
        "a": [
         "Lucy is the more popular singer in the band."
        ],
        "why": "Выбираем из всех певцов группы — превосходная степень: *the most popular*."
       }
      ],
      "other": "Схема: Lucy is + the most popular singer + in the band."
     }
    },
    {
     "src": "No other day of the year is as short as 21 December.",
     "task": "Начни с *21 December is* и используй превосходную степень.",
     "answers": [
      "21 December is the shortest day of the year.",
      "21 December is the shortest day in the year."
     ],
     "why": "Ни один день не такой короткий → 21 декабря — *самый короткий*: the shortest day of the year.",
     "wrong": [
      {
       "a": [
        "21 December is the most short day of the year."
       ],
       "why": "short — короткое слово: *the shortest*."
      },
      {
       "a": [
        "21 December is shortest day of the year."
       ],
       "why": "Перед превосходной степенью нужен *the*."
      },
      {
       "a": [
        "21 December is the shorter day of the year."
       ],
       "why": "Выбираем из всех дней года — превосходная степень: *the shortest*."
      }
     ],
     "other": "Схема: 21 December is + the shortest day + of the year.",
     "retry": {
      "src": "No other building in the town is as tall as the town hall.",
      "task": "Начни с *The town hall is* и используй превосходную степень.",
      "answers": [
       "The town hall is the tallest building in the town."
      ],
      "why": "Ни одно здание не такое высокое → ратуша — *самое высокое*: the tallest building in the town.",
      "wrong": [
       {
        "a": [
         "The town hall is the most tall building in the town."
        ],
        "why": "tall — короткое слово: *the tallest*."
       },
       {
        "a": [
         "The town hall is tallest building in the town."
        ],
        "why": "Перед превосходной степенью нужен *the*."
       },
       {
        "a": [
         "The town hall is the tallest building of the town."
        ],
        "why": "Город — это место: *in* the town."
       }
      ],
      "other": "Схема: The town hall is + the tallest building + in the town."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Самый-самый",
   "hint": "Превосходная степень — слова на *-est* и слово *most* перед длинным словом. Слова на -er и more — это сравнительная степень (двоих).",
   "items": [
    {
     "task": "Нажми на все слова, которые делают превосходную степень (самый …): слова на *-est* и слово *most*.",
     "text": "Last summer we visited the oldest theatre in London. It was more interesting than the museum. Then we saw the most famous play of all, by Shakespeare. The actors were older than I expected, but they were the greatest actors I've ever seen.",
     "ok": [
      5,
      20,
      38
     ],
     "notes": {
      "5": "*the oldest* — «самый старый».",
      "20": "*the most famous* — «самая известная».",
      "38": "*the greatest* — «самые великие».",
      "11": "*more interesting* — сравнительная степень (двоих, с than).",
      "30": "*older than* — сравнительная степень (двоих).",
      "21": "*famous* — само слово. Превосходную степень делает *most* перед ним."
     },
     "why": "Превосходная степень: *the -est* (oldest, greatest) и *the most* + длинное слово. *-er* и *more* — сравнительная степень.",
     "retry": {
      "task": "Нажми на все слова, которые делают превосходную степень (самый …): слова на *-est* и слово *most*.",
      "text": "My cousin is the youngest artist in the exhibition. Her paintings are brighter than mine. She showed me the most colourful picture of all. Her brother is taller than her, but he is the quietest person in the family.",
      "ok": [
       4,
       19,
       34
      ],
      "notes": {
       "4": "*the youngest* — «самая молодая».",
       "19": "*the most colourful* — «самая яркая».",
       "34": "*the quietest* — «самый тихий».",
       "12": "*brighter than* — сравнительная степень (двоих).",
       "27": "*taller than* — сравнительная степень (двоих).",
       "20": "*colourful* — само слово. Превосходную степень делает *most* перед ним."
      },
      "why": "Превосходная степень: *the -est* (youngest, quietest) и *the most* + длинное слово. *-er* и *more* — сравнительная степень."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Короткие слова — -er / -est, длинные — more / most.",
   "items": [
    {
     "q": "У одного слова степени образуются не так, как у остальных. Какое?",
     "cards": [
      {
       "t": "talented",
       "ok": true,
       "why": "*talented* — длинное: more talented, the most talented. У остальных — -er / -est."
      },
      {
       "t": "old",
       "why": "old — older, the oldest."
      },
      {
       "t": "great",
       "why": "great — greater, the greatest."
      },
      {
       "t": "young",
       "why": "young — younger, the youngest."
      },
      {
       "t": "rich",
       "why": "rich — richer, the richest."
      }
     ],
     "why": "Короткие слова — *-er / -est*; длинные — *more / most*.",
     "retry": {
      "q": "У одного слова степени образуются не так, как у остальных. Какое?",
      "cards": [
       {
        "t": "long",
        "ok": true,
        "why": "*long* — короткое: longer, the longest. У остальных — more / most."
       },
       {
        "t": "famous",
        "why": "famous — more famous, the most famous."
       },
       {
        "t": "popular",
        "why": "popular — more popular, the most popular."
       },
       {
        "t": "expensive",
        "why": "expensive — more expensive, the most expensive."
       },
       {
        "t": "beautiful",
        "why": "beautiful — more beautiful, the most beautiful."
       }
      ],
      "why": "Короткие слова — *-er / -est*; длинные — *more / most*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Из всех — *the -est / the most*; двоих — *-er / more + than* (не then); место — *in*.",
   "items": [
    {
     "s": "The Volga is the longer river in Europe.",
     "bad": 4,
     "fix": [
      "longest"
     ],
     "why": "Самая длинная из всех рек Европы — превосходная степень: the *longest*.",
     "wrong": [
      {
       "a": [
        "most long"
       ],
       "why": "long — короткое слово: *longest*."
      }
     ],
     "pick": {
      "3": "*the* на месте: перед превосходной степенью он нужен. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Moscow is the larger city in Russia.",
      "bad": 3,
      "fix": [
       "largest"
      ],
      "why": "Самый большой из всех городов России — превосходная степень: the *largest*.",
      "wrong": [
       {
        "a": [
         "most large"
        ],
        "why": "large — короткое слово: *largest*."
       }
      ],
      "pick": {
       "2": "*the* на месте: перед превосходной степенью он нужен. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "This sculpture is older then that one.",
     "bad": 4,
     "fix": [
      "than"
     ],
     "why": "«Чем» — *than*: older *than* that one. then — «тогда, потом».",
     "pick": {
      "3": "*older* на месте: сравниваем двоих. Ошибка дальше."
     },
     "retry": {
      "s": "My brother is taller then me.",
      "bad": 4,
      "fix": [
       "than"
      ],
      "why": "«Чем» — *than*: taller *than* me. then — «тогда, потом».",
      "pick": {
       "3": "*taller* на месте: сравниваем двоих. Ошибка дальше."
      }
     }
    },
    {
     "s": "Leonardo is one of the most famous artists of the world.",
     "bad": 8,
     "fix": [
      "in"
     ],
     "why": "Мир — это место: the most famous artists *in* the world.",
     "pick": {
      "3": "*one of* — «один из», тут of нужен. Ошибка дальше.",
      "5": "*the most famous* — верно. Ошибка дальше."
     },
     "retry": {
      "s": "This is the tallest building of the city.",
      "bad": 5,
      "fix": [
       "in"
      ],
      "why": "Город — это место: the tallest building *in* the city.",
      "pick": {
       "3": "*the tallest* — верно. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Короткие слова — -er / -est, длинные — more / most. Двоих — с than, из всех — с the и in / of.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The Hermitage is older than the Tretyakov Gallery.",
       "ok": true,
       "why": "Всё верно: old — короткое, *older than*.",
       "brief": "older than — верно."
      },
      {
       "s": "This book is more long than that one.",
       "ok": false,
       "why": "long — короткое слово: *longer* than.",
       "brief": "Нужно longer."
      },
      {
       "s": "It's the most beautiful landscape in the gallery.",
       "ok": true,
       "why": "Всё верно: длинное слово — *the most beautiful*, место — in.",
       "brief": "the most + in — верно."
      },
      {
       "s": "She is the most young singer in the group.",
       "ok": false,
       "why": "young — короткое слово: *the youngest*.",
       "brief": "Нужно the youngest."
      },
      {
       "s": "He's the greatest writer of all.",
       "ok": true,
       "why": "Всё верно: *the greatest … of all* — «величайший из всех».",
       "brief": "the -est of all — верно."
      },
      {
       "s": "It's the oldest theatre of the city.",
       "ok": false,
       "why": "Город — это место: the oldest theatre *in* the city.",
       "brief": "Город — in."
      }
     ],
     "why": "Короткие — *-er / -est*; длинные — *more / most*; из всех — *the … in / of*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Tickets for the opera are more expensive than tickets for the cinema.",
        "ok": true,
        "why": "Всё верно: expensive — длинное, *more expensive than*.",
        "brief": "more … than — верно."
       },
       {
        "s": "My painting is colourfuller than yours.",
        "ok": false,
        "why": "colourful — длинное слово: *more colourful* than.",
        "brief": "Нужно more colourful."
       },
       {
        "s": "This is the longest film of the year.",
        "ok": true,
        "why": "Всё верно: *the longest … of the year* — «самый длинный фильм года».",
        "brief": "the -est of — верно."
       },
       {
        "s": "That was the most short concert ever.",
        "ok": false,
        "why": "short — короткое слово: *the shortest*.",
        "brief": "Нужно the shortest."
       },
       {
        "s": "It's the most famous statue in the world.",
        "ok": true,
        "why": "Всё верно: *the most famous … in the world*.",
        "brief": "the most + in — верно."
       },
       {
        "s": "She's the most talented actress of the country.",
        "ok": false,
        "why": "Страна — это место: the most talented actress *in* the country.",
        "brief": "Страна — in."
       }
      ],
      "why": "Короткие — *-er / -est*; длинные — *more / most*; из всех — *the … in / of*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Из всех — *the most* + длинное слово, место — *in*. Двоих — -er + *than*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Это самая известная картина в музее.",
     "words": [
      "this",
      "is",
      "the",
      "most",
      "famous",
      "painting",
      "in",
      "the",
      "museum"
     ],
     "extra": [
      "of"
     ],
     "answer": "This is the most famous painting in the museum.",
     "why": "«Самая известная в музее» — *the most famous painting in the museum*.",
     "wrong": [
      {
       "a": "This is most the famous painting in the museum.",
       "why": "*the* стоит перед most: the most famous."
      }
     ],
     "extraWhy": {
      "of": "*of* — «из числа». Музей — это место: *in* the museum."
     },
     "other": "Начни с This is, потом the most famous painting и in the museum.",
     "retry": {
      "ru": "Это самая популярная книга в библиотеке.",
      "words": [
       "this",
       "is",
       "the",
       "most",
       "popular",
       "book",
       "in",
       "the",
       "library"
      ],
      "extra": [
       "of"
      ],
      "answer": "This is the most popular book in the library.",
      "why": "«Самая популярная в библиотеке» — *the most popular book in the library*.",
      "wrong": [
       {
        "a": "This is most the popular book in the library.",
        "why": "*the* стоит перед most: the most popular."
       }
      ],
      "extraWhy": {
       "of": "*of* — «из числа». Библиотека — это место: *in* the library."
      },
      "other": "Начни с This is, потом the most popular book и in the library."
     }
    },
    {
     "ru": "Скульптура старше картины.",
     "words": [
      "the",
      "sculpture",
      "is",
      "older",
      "than",
      "the",
      "painting"
     ],
     "extra": [
      "more"
     ],
     "answer": "The sculpture is older than the painting.",
     "why": "«Старше, чем» — *older than*.",
     "wrong": [
      {
       "a": "The painting is older than the sculpture.",
       "why": "Так получится «картина старше скульптуры». По условию старше *скульптура*: The sculpture is older …"
      }
     ],
     "extraWhy": {
      "more": "old — короткое слово: *older*, more не нужно."
     },
     "other": "Начни с The sculpture is, потом older than the painting.",
     "retry": {
      "ru": "Опера длиннее балета.",
      "words": [
       "the",
       "opera",
       "is",
       "longer",
       "than",
       "the",
       "ballet"
      ],
      "extra": [
       "more"
      ],
      "answer": "The opera is longer than the ballet.",
      "why": "«Длиннее, чем» — *longer than*.",
      "wrong": [
       {
        "a": "The ballet is longer than the opera.",
        "why": "Так получится «балет длиннее оперы». По условию длиннее *опера*: The opera is longer …"
       }
      ],
      "extraWhy": {
       "more": "long — короткое слово: *longer*, more не нужно."
      },
      "other": "Начни с The opera is, потом longer than the ballet."
     }
    }
   ]
  }
 ]
};
