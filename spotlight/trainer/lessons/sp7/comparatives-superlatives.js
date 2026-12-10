/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-comparatives-superlatives",
 "grade": 7,
 "group": "10+",
 "module": "Module 7 · In the spotlight",
 "topic": "Comparatives & Superlatives",
 "title": "taller, more famous, the tallest, the most famous",
 "video": "10+/10+/Comparatives superlatives Places in town/17.04 Webinar_10-12_Comparatives superlatives Places in town.mp4",
 "memo": {
  "rule": "Сравниваем двоих — *-er* или *more* и потом *than* («чем»). Выбираем «самого-самого» из всех — *the -est* или *the most*.",
  "table": {
   "head": [
    "",
    "Сравниваем двоих",
    "Самый из всех"
   ],
   "rows": [
    [
     "Короткие слова\n(tall, old, fast)",
     "tall{o:er} {b:than}\nвыше, чем",
     "{b:the} tall{o:est}\nсамый высокий"
    ],
    [
     "Длинные слова\n(famous, popular)",
     "{o:more} famous {b:than}\nизвестнее, чем",
     "{b:the} {o:most} famous\nсамый известный"
    ]
   ]
  },
  "tables": [
   {
    "title": "После «самый»: in или of?",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{p:in}",
      "место или группа:\nin the world, in the class, in our band",
      "the tallest boy {p:in} the class\nсамый высокий мальчик в классе"
     ],
     [
      "{p:of}",
      "из скольких-то:\nof all, of the three, of the year",
      "the most famous {p:of} all\nсамый известный из всех"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "more taller",
    "good": "taller",
    "why": "*-er* и *more* вместе не ставят."
   },
   {
    "bad": "famouser",
    "good": "more famous",
    "why": "Длинное слово — с *more*."
   },
   {
    "bad": "the tallest of the class",
    "good": "the tallest in the class",
    "why": "Класс — это группа: *in*."
   }
  ],
  "remember": "«Чем» — *than* (не then). Перед «самым» всегда *the*: the tallest, the most famous.",
  "note": "К словам на -e добавляем только -r / -st: nice — nicer — nicest. good и bad меняются по-особому — это в отдельном уроке.",
  "examples": [
   {
    "en": "My brother is taller than my dad.",
    "ru": "Мой брат выше, чем папа."
   },
   {
    "en": "Football is more popular than tennis in our town.",
    "ru": "В нашем городе футбол популярнее тенниса."
   },
   {
    "en": "Ben is the youngest actor in the film.",
    "ru": "Бен — самый молодой актёр в этом фильме."
   },
   {
    "en": "It's the most exciting show of the year.",
    "ru": "Это самое захватывающее шоу года."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "-er или more?",
   "hint": "Короткие слова (один слог) — *-er / -est*. Длинные (famous, popular, exciting) — *more / most*.",
   "items": [
    {
     "cols": [
      "-er / -est",
      "more / most"
     ],
     "why": "Короткие слова — taller, the tallest. Длинные — more famous, the most famous.",
     "cards": [
      {
       "t": "tall",
       "c": 0,
       "why": "*tall* — короткое слово: -er / -est."
      },
      {
       "t": "cheap",
       "c": 0,
       "why": "*cheap* — короткое слово: -er / -est."
      },
      {
       "t": "young",
       "c": 0,
       "why": "*young* — короткое слово: -er / -est."
      },
      {
       "t": "famous",
       "c": 1,
       "why": "*famous* — длинное слово: more / most."
      },
      {
       "t": "exciting",
       "c": 1,
       "why": "*exciting* — длинное слово: more / most."
      },
      {
       "t": "expensive",
       "c": 1,
       "why": "*expensive* — длинное слово: more / most."
      }
     ],
     "retry": {
      "cols": [
       "-er / -est",
       "more / most"
      ],
      "why": "Короткие слова — older, the oldest. Длинные — more popular, the most popular.",
      "cards": [
       {
        "t": "old",
        "c": 0,
        "why": "*old* — короткое слово: -er / -est."
       },
       {
        "t": "loud",
        "c": 0,
        "why": "*loud* — короткое слово: -er / -est."
       },
       {
        "t": "rich",
        "c": 0,
        "why": "*rich* — короткое слово: -er / -est."
       },
       {
        "t": "popular",
        "c": 1,
        "why": "*popular* — длинное слово: more / most."
       },
       {
        "t": "talented",
        "c": 1,
        "why": "*talented* — длинное слово: more / most."
       },
       {
        "t": "beautiful",
        "c": 1,
        "why": "*beautiful* — длинное слово: more / most."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Короткое слово — *-er*, длинное — *more*. После «самый»: in — место или группа, of — из скольких-то.",
   "items": [
    {
     "q": "My brother is ___ than me.",
     "opts": [
      {
       "t": "taller",
       "ok": true,
       "why": "tall — короткое слово: *taller than*."
      },
      {
       "t": "more tall",
       "why": "tall — короткое слово, к нему добавляем -er: *taller*."
      },
      {
       "t": "the tallest",
       "why": "*the tallest* — «самый высокий» из всех. Здесь сравниваем двоих (than me): *taller*."
      }
     ],
     "retry": {
      "q": "This phone is ___ than that one.",
      "opts": [
       {
        "t": "cheaper",
        "ok": true,
        "why": "cheap — короткое слово: *cheaper than*."
       },
       {
        "t": "more cheap",
        "why": "cheap — короткое слово, к нему добавляем -er: *cheaper*."
       },
       {
        "t": "the cheapest",
        "why": "*the cheapest* — «самый дешёвый» из всех. Здесь сравниваем двоих (than that one): *cheaper*."
       }
      ]
     }
    },
    {
     "q": "This actor is ___ than his brother.",
     "opts": [
      {
       "t": "more famous",
       "ok": true,
       "why": "famous — длинное слово: *more famous than*."
      },
      {
       "t": "famouser",
       "why": "-er к длинным словам не добавляют: *more famous*."
      },
      {
       "t": "the most famous",
       "why": "*the most famous* — «самый известный» из всех. Здесь сравниваем двоих (than his brother): *more famous*."
      }
     ],
     "retry": {
      "q": "Rock concerts are ___ than jazz concerts.",
      "opts": [
       {
        "t": "more exciting",
        "ok": true,
        "why": "exciting — длинное слово: *more exciting than*."
       },
       {
        "t": "excitinger",
        "why": "-er к длинным словам не добавляют: *more exciting*."
       },
       {
        "t": "the most exciting",
        "why": "*the most exciting* — «самый захватывающий» из всех. Здесь сравниваем двоих (than jazz concerts): *more exciting*."
       }
      ]
     }
    },
    {
     "q": "Everest is the highest mountain ___ the world.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "the world — место: *in the world*."
      },
      {
       "t": "of",
       "why": "*of* — «из скольких-то» (of all, of the three). Мир — место: *in*."
      },
      {
       "t": "on",
       "why": "Говорим *in the world* — «в мире»."
      }
     ],
     "retry": {
      "q": "It's the most popular song ___ all.",
      "opts": [
       {
        "t": "of",
        "ok": true,
        "why": "«Из всех» — *of all*."
       },
       {
        "t": "in",
        "why": "*in* — для места или группы (in the world, in the class). «Из всех» — *of all*."
       },
       {
        "t": "from",
        "why": "«Самый … из всех» — *of all*, а не from."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь слово в нужную форму",
   "hint": "Есть *than* — сравниваем двоих (-er / more). Есть *the* — «самый» (-est / most).",
   "items": [
    {
     "q": "A cheetah is ___ (fast) than a lion.",
     "answers": [
      "faster"
     ],
     "why": "Сравниваем двоих (than), fast — короткое: *faster*.",
     "wrong": [
      {
       "a": [
        "more fast"
       ],
       "why": "fast — короткое слово: *faster*, без more."
      },
      {
       "a": [
        "fastest",
        "the fastest"
       ],
       "why": "*fastest* — «самый быстрый». Здесь сравниваем двоих (than): *faster*."
      }
     ],
     "other": "Есть *than* — нужна форма «быстрее».",
     "retry": {
      "q": "My grandad is ___ (old) than my grandma.",
      "answers": [
       "older"
      ],
      "why": "Сравниваем двоих (than), old — короткое: *older*.",
      "wrong": [
       {
        "a": [
         "more old"
        ],
        "why": "old — короткое слово: *older*, без more."
       },
       {
        "a": [
         "oldest",
         "the oldest"
        ],
        "why": "*oldest* — «самый старший». Здесь сравниваем двоих (than): *older*."
       }
      ],
      "other": "Есть *than* — нужна форма «старше»."
     }
    },
    {
     "q": "This is the ___ (expensive) ticket in the cinema.",
     "answers": [
      "most expensive"
     ],
     "why": "«Самый» (the), expensive — длинное: *the most expensive*.",
     "wrong": [
      {
       "a": [
        "expensivest"
       ],
       "why": "-est к длинным словам не добавляют: *most expensive*."
      },
      {
       "a": [
        "more expensive"
       ],
       "why": "*more expensive* — «дороже», для двоих с than. «Самый дорогой» — *most expensive*."
      }
     ],
     "other": "Перед пропуском *the* — нужна форма «самый дорогой».",
     "retry": {
      "q": "She's the ___ (popular) singer in our country.",
      "answers": [
       "most popular"
      ],
      "why": "«Самая» (the), popular — длинное: *the most popular*.",
      "wrong": [
       {
        "a": [
         "popularest"
        ],
        "why": "-est к длинным словам не добавляют: *most popular*."
       },
       {
        "a": [
         "more popular"
        ],
        "why": "*more popular* — «популярнее», для двоих с than. «Самая популярная» — *most popular*."
       }
      ],
      "other": "Перед пропуском *the* — нужна форма «самая популярная»."
     }
    },
    {
     "q": "Who is the ___ (young) singer in the band?",
     "answers": [
      "youngest"
     ],
     "why": "«Самый молодой» (the … in the band), young — короткое: *the youngest*.",
     "wrong": [
      {
       "a": [
        "most young"
       ],
       "why": "young — короткое слово: *youngest*, без most."
      },
      {
       "a": [
        "younger"
       ],
       "why": "*younger* — «моложе», для двоих с than. «Самый молодой» — *youngest*."
      }
     ],
     "other": "Перед пропуском *the* — нужна форма «самый молодой».",
     "retry": {
      "q": "This is the ___ (long) film of the year.",
      "answers": [
       "longest"
      ],
      "why": "«Самый длинный» (the … of the year), long — короткое: *the longest*.",
      "wrong": [
       {
        "a": [
         "most long"
        ],
        "why": "long — короткое слово: *longest*, без most."
       },
       {
        "a": [
         "longer"
        ],
        "why": "*longer* — «длиннее», для двоих с than. «Самый длинный» — *longest*."
       }
      ],
      "other": "Перед пропуском *the* — нужна форма «самый длинный»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто круче?",
   "hint": "Двое — -er / more + than. Самый из всех — the -est / the most. «Чем» — than.",
   "items": [
    {
     "names": [
      "Max",
      "Sophie"
     ],
     "scene": "Макс и Софи спорят о двух актёрах из нового фильма.",
     "lines": [
      {
       "who": 0,
       "t": "Chris Wood is a great actor. He's ___ than Tom Lee.",
       "opts": [
        {
         "t": "more talented",
         "ok": true,
         "why": "talented — длинное слово: *more talented than*."
        },
        {
         "t": "talenteder",
         "why": "-er к длинным словам не добавляют: *more talented*."
        },
        {
         "t": "the most talented",
         "why": "Здесь сравниваем двоих (than Tom Lee): *more talented*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No way! Tom is ___ and he's got more fans.",
       "opts": [
        {
         "t": "younger",
         "ok": true,
         "why": "young — короткое слово: *younger* — «моложе»."
        },
        {
         "t": "more young",
         "why": "young — короткое слово: *younger*, без more."
        },
        {
         "t": "youngest",
         "why": "*youngest* — «самый молодой», с the. Здесь сравниваем двоих: *younger*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But Chris's films are more popular ___ Tom's.",
       "opts": [
        {
         "t": "than",
         "ok": true,
         "why": "«Чем» — *than*."
        },
        {
         "t": "then",
         "why": "*then* — «потом, тогда». «Чем» — *than*."
        },
        {
         "t": "as",
         "why": "*as* — пара к *as* (as popular as). После more popular — *than*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, but Tom is the ___ actor in Hollywood now. Everybody's talking about him!",
       "opts": [
        {
         "t": "most famous",
         "ok": true,
         "why": "«Самый известный» в Голливуде — *the most famous … in Hollywood*."
        },
        {
         "t": "famousest",
         "why": "-est к длинным словам не добавляют: *the most famous*."
        },
        {
         "t": "more famous",
         "why": "*more famous* — для двоих с than. После the и in Hollywood — *most famous*."
        }
       ]
      }
     ],
     "why": "Двое: *more talented than, younger*. Самый: *the most famous in Hollywood*. «Чем» — *than*.",
     "retry": {
      "names": [
       "Ella",
       "Nick"
      ],
      "scene": "Элла и Ник выбирают, в какой кинотеатр пойти.",
      "lines": [
       {
        "who": 0,
        "t": "Let's go to the Star Cinema. It's ___ than the Odeon.",
        "opts": [
         {
          "t": "cheaper",
          "ok": true,
          "why": "cheap — короткое слово: *cheaper than*."
         },
         {
          "t": "more cheap",
          "why": "cheap — короткое слово: *cheaper*, без more."
         },
         {
          "t": "the cheapest",
          "why": "Здесь сравниваем двоих (than the Odeon): *cheaper*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, but the Odeon is ___. The seats are great.",
        "opts": [
         {
          "t": "more comfortable",
          "ok": true,
          "why": "comfortable — длинное слово: *more comfortable*."
         },
         {
          "t": "comfortabler",
          "why": "-er к длинным словам не добавляют: *more comfortable*."
         },
         {
          "t": "most comfortable",
          "why": "*most comfortable* — «самый удобный», с the. Здесь сравниваем двоих: *more comfortable*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Hmm. The Star's screen is bigger ___ the Odeon's.",
        "opts": [
         {
          "t": "than",
          "ok": true,
          "why": "«Чем» — *than*."
         },
         {
          "t": "then",
          "why": "*then* — «потом, тогда». «Чем» — *than*."
         },
         {
          "t": "as",
          "why": "*as* — пара к *as* (as big as). После bigger — *than*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Fine. And the Star sells the ___ popcorn in town!",
        "opts": [
         {
          "t": "freshest",
          "ok": true,
          "why": "«Самый свежий» попкорн в городе — *the freshest … in town*."
         },
         {
          "t": "fresher",
          "why": "*fresher* — «свежее», для двоих с than. После the и in town — *freshest*."
         },
         {
          "t": "most fresh",
          "why": "fresh — короткое слово: *freshest*, без most."
         }
        ]
       }
      ],
      "why": "Двое: *cheaper than, more comfortable*. Самый: *the freshest in town*. «Чем» — *than*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни",
   "hint": "Двое — -er / more + than. Самый — the -est / the most + in / of.",
   "items": [
    {
     "src": "Tom is 12. Ben is 14.",
     "task": "Сравни, кто старше. Начни с *Ben* (old).",
     "answers": [
      "Ben is older than Tom.",
      "Ben's older than Tom."
     ],
     "why": "Бен старше: old — короткое слово, *older than*.",
     "wrong": [
      {
       "a": [
        "Ben is more old than Tom."
       ],
       "why": "old — короткое слово: *older*, без more."
      },
      {
       "a": [
        "Ben is older then Tom."
       ],
       "why": "«Чем» — *than*, а не then."
      },
      {
       "a": [
        "Ben is the oldest than Tom."
       ],
       "why": "Сравниваем двоих: *older than*. the oldest — «самый старший» из всех."
      }
     ],
     "other": "Схема: Ben + is + older + than + Tom.",
     "retry": {
      "src": "The red bike costs £200. The blue bike costs £300.",
      "task": "Сравни, какой дороже. Начни с *The blue bike* (expensive).",
      "answers": [
       "The blue bike is more expensive than the red bike.",
       "The blue bike is more expensive than the red one."
      ],
      "why": "Синий дороже: expensive — длинное слово, *more expensive than*.",
      "wrong": [
       {
        "a": [
         "The blue bike is expensiver than the red bike.",
         "The blue bike is expensiver than the red one."
        ],
        "why": "-er к длинным словам не добавляют: *more expensive*."
       },
       {
        "a": [
         "The blue bike is more expensive then the red bike.",
         "The blue bike is more expensive then the red one."
        ],
        "why": "«Чем» — *than*, а не then."
       }
      ],
      "other": "Схема: The blue bike + is + more expensive + than + the red bike."
     }
    },
    {
     "src": "Kate is taller than all the other girls in her class.",
     "task": "Скажи короче: Kate is … (tall) … in her class.",
     "answers": [
      "Kate is the tallest girl in her class.",
      "Kate is the tallest in her class.",
      "Kate's the tallest girl in her class.",
      "Kate's the tallest in her class."
     ],
     "why": "Выше всех — *the tallest … in her class*.",
     "wrong": [
      {
       "a": [
        "Kate is the tallest girl of her class.",
        "Kate is the tallest of her class."
       ],
       "why": "Класс — группа: *in her class*."
      },
      {
       "a": [
        "Kate is tallest girl in her class.",
        "Kate is tallest in her class."
       ],
       "why": "Перед «самым» нужен *the*: the tallest."
      },
      {
       "a": [
        "Kate is the most tall girl in her class.",
        "Kate is the most tall in her class."
       ],
       "why": "tall — короткое слово: *the tallest*."
      }
     ],
     "other": "Схема: Kate is + the tallest (girl) + in her class.",
     "retry": {
      "src": "This song is more popular than all the other songs of the year.",
      "task": "Скажи короче: This song is … (popular) … of the year.",
      "answers": [
       "This song is the most popular song of the year.",
       "This song is the most popular of the year."
      ],
      "why": "Популярнее всех — *the most popular … of the year*.",
      "wrong": [
       {
        "a": [
         "This song is the popularest song of the year.",
         "This song is the popularest of the year."
        ],
        "why": "-est к длинным словам не добавляют: *the most popular*."
       },
       {
        "a": [
         "This song is most popular song of the year.",
         "This song is most popular of the year."
        ],
        "why": "Перед «самым» нужен *the*: the most popular."
       }
      ],
      "other": "Схема: This song is + the most popular (song) + of the year."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «самый»",
   "hint": "«Самый» — слово на *-est* или *most*. Слова на -er — это сравнение двоих («выше, чем»), их не отмечаем.",
   "items": [
    {
     "task": "Нажми на все слова, которые значат «самый»: слова на *-est* и *most*.",
     "text": "Our town has the oldest cinema in the region. It is smaller than the new one, but it is the most popular. The tickets are cheaper there, and the popcorn is the tastiest in town.",
     "ok": [
      4,
      20,
      32
     ],
     "notes": {
      "4": "*the oldest* — «самый старый».",
      "20": "*the most popular* — «самый популярный».",
      "32": "*the tastiest* — «самый вкусный».",
      "11": "*smaller* — «меньше», сравниваем двоих (than the new one).",
      "25": "*cheaper* — «дешевле», сравниваем двоих.",
      "21": "popular — само прилагательное. «Самый» здесь значит слово *most* перед ним."
     },
     "why": "«Самый» — *the -est* (oldest, tastiest) или *the most* + длинное слово. -er — это сравнение двоих.",
     "retry": {
      "task": "Нажми на все слова, которые значат «самый»: слова на *-est* и *most*.",
      "text": "Last summer my family visited the biggest theme park in Europe. The queues were longer than at home, but the rides were the most exciting I have ever tried. The fastest one was scary but great.",
      "ok": [
       6,
       23,
       30
      ],
      "notes": {
       "6": "*the biggest* — «самый большой».",
       "23": "*the most exciting* — «самые захватывающие».",
       "30": "*the fastest* — «самый быстрый».",
       "14": "*longer* — «длиннее», сравниваем двоих (than at home).",
       "24": "exciting — само прилагательное. «Самый» здесь значит слово *most* перед ним."
      },
      "why": "«Самый» — *the -est* (biggest, fastest) или *the most* + длинное слово. -er — это сравнение двоих."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Длинное слово — more / most. «Чем» — than. Место или группа после «самый» — in.",
   "items": [
    {
     "s": "This is the famousest band in the world.",
     "bad": 3,
     "fix": [
      "most famous"
     ],
     "why": "famous — длинное слово: *the most famous*.",
     "wrong": [
      {
       "a": [
        "more famous"
       ],
       "why": "*more famous* — для двоих с than. После the и in the world — *most famous*."
      }
     ],
     "retry": {
      "s": "It's the excitingest film of the year.",
      "bad": 2,
      "fix": [
       "most exciting"
      ],
      "why": "exciting — длинное слово: *the most exciting*.",
      "wrong": [
       {
        "a": [
         "more exciting"
        ],
        "why": "*more exciting* — для двоих с than. После the и of the year — *most exciting*."
       }
      ]
     }
    },
    {
     "s": "Lions are faster then elephants.",
     "bad": 3,
     "fix": [
      "than"
     ],
     "why": "«Чем» — *than*. then значит «потом, тогда».",
     "wrong": [
      {
       "a": [
        "as"
       ],
       "why": "После faster нужно *than*. as — пара к as."
      }
     ],
     "retry": {
      "s": "Planes are faster then trains.",
      "bad": 3,
      "fix": [
       "than"
      ],
      "why": "«Чем» — *than*. then значит «потом, тогда».",
      "wrong": [
       {
        "a": [
         "as"
        ],
        "why": "После faster нужно *than*. as — пара к as."
       }
      ]
     }
    },
    {
     "s": "She is the youngest actress of the film.",
     "bad": 5,
     "fix": [
      "in"
     ],
     "why": "Фильм — это группа актёров: *in the film*.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "После «самый» — *in* (место или группа) или of (из скольких-то). Здесь *in the film*."
      }
     ],
     "retry": {
      "s": "He is the richest man of the world.",
      "bad": 5,
      "fix": [
       "in"
      ],
      "why": "Мир — место: *in the world*.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "Говорим *in the world* — «в мире»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Сравни числа. -er / more — двое, the -est / the most — самый из всех.",
   "items": [
    {
     "q": "Певцы: *Amy* — 18 лет, 2 миллиона фанатов; *Ben* — 25 лет, 5 миллионов; *Carl* — 30 лет, 1 миллион. Верно ли это?",
     "rows": [
      {
       "s": "Amy is the youngest of the three.",
       "ok": true,
       "why": "Эми 18 — она моложе всех: *the youngest*.",
       "brief": "18 — меньше всех."
      },
      {
       "s": "Ben is older than Carl.",
       "ok": false,
       "why": "Бену 25, Карлу 30. Бен *моложе*: Ben is younger than Carl.",
       "brief": "25 < 30 — Бен моложе."
      },
      {
       "s": "Ben is the most popular of the three.",
       "ok": true,
       "why": "У Бена 5 миллионов фанатов — больше всех: *the most popular*.",
       "brief": "5 миллионов — больше всех."
      },
      {
       "s": "Carl is more popular than Amy.",
       "ok": false,
       "why": "У Карла 1 миллион, у Эми 2. Карл *менее* популярен.",
       "brief": "1 < 2 миллионов."
      },
      {
       "s": "Carl is the oldest.",
       "ok": true,
       "why": "Карлу 30 — он старше всех: *the oldest*.",
       "brief": "30 — больше всех."
      }
     ],
     "why": "Двое — *-er / more … than*; самый из всех — *the -est / the most*.",
     "retry": {
      "q": "Кинотеатры: *Cinema A* — £5, 100 мест; *Cinema B* — £8, 300 мест; *Cinema C* — £12, 200 мест. Верно ли это?",
      "rows": [
       {
        "s": "Cinema A is the cheapest.",
        "ok": true,
        "why": "£5 — дешевле всех: *the cheapest*.",
        "brief": "£5 — меньше всех."
       },
       {
        "s": "Cinema C is bigger than Cinema B.",
        "ok": false,
        "why": "В C 200 мест, в B 300. C *меньше*: Cinema C is smaller than Cinema B.",
        "brief": "200 < 300 — C меньше."
       },
       {
        "s": "Cinema B is the biggest.",
        "ok": true,
        "why": "300 мест — больше всех: *the biggest*.",
        "brief": "300 — больше всех."
       },
       {
        "s": "Cinema A is more expensive than Cinema B.",
        "ok": false,
        "why": "£5 меньше £8. A *дешевле*: Cinema A is cheaper than Cinema B.",
        "brief": "£5 < £8 — A дешевле."
       },
       {
        "s": "Cinema C is the most expensive.",
        "ok": true,
        "why": "£12 — дороже всех: *the most expensive*.",
        "brief": "£12 — больше всех."
       }
      ],
      "why": "Двое — *-er / more … than*; самый из всех — *the -est / the most*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Самый — the -est / the most + in / of. Двое — -er + than.",
   "items": [
    {
     "ru": "Это самый интересный фильм года.",
     "words": [
      "this",
      "is",
      "the",
      "most",
      "interesting",
      "film",
      "of",
      "the",
      "year"
     ],
     "extra": [
      "more"
     ],
     "answer": "This is the most interesting film of the year.",
     "why": "«Самый интересный» — *the most interesting*; «года» — *of the year*.",
     "extraWhy": {
      "more": "*more* — «более», для двоих с than. «Самый» — *the most*."
     },
     "other": "Схема: This is + the most interesting + film + of the year.",
     "retry": {
      "ru": "Она самая известная певица в мире.",
      "words": [
       "she",
       "is",
       "the",
       "most",
       "famous",
       "singer",
       "in",
       "the",
       "world"
      ],
      "extra": [
       "more"
      ],
      "answer": "She is the most famous singer in the world.",
      "why": "«Самая известная» — *the most famous*; «в мире» — *in the world*.",
      "extraWhy": {
       "more": "*more* — «более», для двоих с than. «Самая» — *the most*."
      },
      "other": "Схема: She is + the most famous + singer + in the world."
     }
    },
    {
     "ru": "Мой брат выше, чем мой папа.",
     "words": [
      "my",
      "brother",
      "is",
      "taller",
      "than",
      "my",
      "dad"
     ],
     "extra": [
      "more"
     ],
     "answer": "My brother is taller than my dad.",
     "why": "tall — короткое слово: *taller than*.",
     "extraWhy": {
      "more": "tall — короткое слово, у него уже есть -er: *taller*. more не нужно."
     },
     "other": "Схема: My brother + is + taller + than + my dad.",
     "retry": {
      "ru": "Поезда быстрее, чем автобусы.",
      "words": [
       "trains",
       "are",
       "faster",
       "than",
       "buses"
      ],
      "extra": [
       "more"
      ],
      "answer": "Trains are faster than buses.",
      "why": "fast — короткое слово: *faster than*.",
      "extraWhy": {
       "more": "fast — короткое слово, у него уже есть -er: *faster*. more не нужно."
      },
      "other": "Схема: Trains + are + faster + than + buses."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "-er / more — сравниваем двоих; the -est / the most — самый из всех.",
   "items": [
    {
     "q": "Четыре формы сравнивают двоих («выше, чем»), одна значит «самый». Найди её.",
     "cards": [
      {
       "t": "taller",
       "why": "Подходит: *taller* — «выше»."
      },
      {
       "t": "cheaper",
       "why": "Подходит: *cheaper* — «дешевле»."
      },
      {
       "t": "more famous",
       "why": "Подходит: *more famous* — «известнее»."
      },
      {
       "t": "the tallest",
       "ok": true,
       "why": "*the tallest* — «самый высокий». Остальные — сравнение двоих."
      },
      {
       "t": "younger",
       "why": "Подходит: *younger* — «моложе»."
      }
     ],
     "why": "-er / more — сравнение двоих; the -est / the most — самый из всех.",
     "retry": {
      "q": "Четыре формы значат «самый», одна сравнивает двоих. Найди её.",
      "cards": [
       {
        "t": "the oldest",
        "why": "Подходит: *the oldest* — «самый старый»."
       },
       {
        "t": "the most famous",
        "why": "Подходит: *the most famous* — «самый известный»."
       },
       {
        "t": "the cheapest",
        "why": "Подходит: *the cheapest* — «самый дешёвый»."
       },
       {
        "t": "more popular",
        "ok": true,
        "why": "*more popular* — «популярнее», сравнение двоих. Остальные — «самый»."
       },
       {
        "t": "the longest",
        "why": "Подходит: *the longest* — «самый длинный»."
       }
      ],
      "why": "the -est / the most — самый из всех; -er / more — сравнение двоих."
     }
    }
   ]
  }
 ]
};
