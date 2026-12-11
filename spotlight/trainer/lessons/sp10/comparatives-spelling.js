/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-comparatives-spelling",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Comparatives & Superlatives",
 "title": "bigger, nicer, easier, cleverer / more clever",
 "memo": {
  "rule": "Когда добавляем *-er / -est*, у некоторых слов меняется написание. Слова из двух слогов на {b:-y} (easy, busy) тоже берут -er / -est. А несколько слов (clever, quiet, friendly…) сравнивают *двумя способами* — оба верны.",
  "table": {
   "head": [
    "Слово кончается на…",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "{b:-e}\n(nice, large, safe)",
     "добавляем только\n{o:-r} / {o:-st}",
     "nice{o:r}, the nice{o:st}\nмилее, самый милый"
    ],
    [
     "одна гласная +\nодна согласная\n(big, hot, fit)",
     "удваиваем\nсогласную",
     "bi{o:gg}er, the ho{o:tt}est\nбольше, самый жаркий"
    ],
    [
     "согласная + {b:y}\n(easy, busy, lazy)",
     "y → {o:i}",
     "eas{o:i}er, the bus{o:i}est\nлегче, самый занятой"
    ]
   ]
  },
  "tables": [
   {
    "title": "Два способа — оба верны",
    "head": [
     "Слово",
     "-er",
     "more"
    ],
    "rows": [
     [
      "clever — умный",
      "clever{o:er}",
      "{o:more} clever"
     ],
     [
      "quiet — тихий",
      "quiet{o:er}",
      "{o:more} quiet"
     ],
     [
      "friendly — дружелюбный",
      "friendl{o:i}er",
      "{o:more} friendly"
     ],
     [
      "polite — вежливый",
      "polite{o:r}",
      "{o:more} polite"
     ],
     [
      "simple — простой",
      "simple{o:r}",
      "{o:more} simple"
     ],
     [
      "narrow — узкий",
      "narrow{o:er}",
      "{o:more} narrow"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "biger",
    "good": "bigger",
    "why": "Одна гласная + одна согласная — удваиваем: bi*gg*er."
   },
   {
    "bad": "easyer",
    "good": "easier",
    "why": "Согласная + y → *i*: eas*i*er."
   },
   {
    "bad": "the niceest",
    "good": "the nicest",
    "why": "e уже есть — добавляем только *-st*."
   }
  ],
  "remember": "Удваиваем, только если перед последней согласной *одна* гласная: big → bi{o:gg}er, но cheap → cheaper (две гласные), old → older (две согласные).",
  "note": "Так же и «самый»: the cleverest или the most clever, the friendliest или the most friendly. Двумя способами сравнивают и common, gentle, pleasant, shallow, stupid, cruel.",
  "examples": [
   {
    "en": "Our new classroom is bigger than the old one.",
    "ru": "Наш новый класс больше старого."
   },
   {
    "en": "Friday is the easiest day of the week for me.",
    "ru": "Пятница для меня — самый лёгкий день недели."
   },
   {
    "en": "Mr Green is the nicest teacher in our school.",
    "ru": "Мистер Грин — самый милый учитель в нашей школе."
   },
   {
    "en": "Kate is cleverer (more clever) than her brother.",
    "ru": "Кейт умнее своего брата."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется -er?",
   "say": "Разложи слова: что с ними происходит, когда добавляем -er / -est?",
   "hint": "Посмотри на конец слова: -e? одна гласная + одна согласная? согласная + y?",
   "items": [
    {
     "cols": [
      "+ r / st",
      "удваиваем",
      "y → i"
     ],
     "cards": [
      {
       "t": "nice",
       "c": 0,
       "why": "Кончается на -e: *nicer*, *the nicest*."
      },
      {
       "t": "big",
       "c": 1,
       "why": "Одна гласная + одна согласная: *bigger*, *the biggest*."
      },
      {
       "t": "easy",
       "c": 2,
       "why": "Согласная + y: *easier*, *the easiest*."
      },
      {
       "t": "large",
       "c": 0,
       "why": "Кончается на -e: *larger*, *the largest*."
      },
      {
       "t": "hot",
       "c": 1,
       "why": "Одна гласная + одна согласная: *hotter*, *the hottest*."
      },
      {
       "t": "busy",
       "c": 2,
       "why": "Согласная + y: *busier*, *the busiest*."
      }
     ],
     "why": "На -e — только -r / -st; одна гласная + одна согласная — удваиваем; согласная + y — y → i.",
     "retry": {
      "cols": [
       "+ r / st",
       "удваиваем",
       "y → i"
      ],
      "cards": [
       {
        "t": "safe",
        "c": 0,
        "why": "Кончается на -e: *safer*, *the safest*."
       },
       {
        "t": "thin",
        "c": 1,
        "why": "Одна гласная + одна согласная: *thinner*, *the thinnest*."
       },
       {
        "t": "lazy",
        "c": 2,
        "why": "Согласная + y: *lazier*, *the laziest*."
       },
       {
        "t": "wide",
        "c": 0,
        "why": "Кончается на -e: *wider*, *the widest*."
       },
       {
        "t": "wet",
        "c": 1,
        "why": "Одна гласная + одна согласная: *wetter*, *the wettest*."
       },
       {
        "t": "tidy",
        "c": 2,
        "why": "Согласная + y: *tidier*, *the tidiest*."
       }
      ],
      "why": "На -e — только -r / -st; одна гласная + одна согласная — удваиваем; согласная + y — y → i."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери, как правильно",
   "hint": "big → bigger (удвоение), safe → safer (только -r), easy → easier (y → i).",
   "items": [
    {
     "q": "Our new classroom is much ___ than the old one.",
     "opts": [
      {
       "t": "bigger",
       "why": "*big*: одна гласная + одна согласная — удваиваем: *bigger*.",
       "ok": true
      },
      {
       "t": "biger",
       "why": "Не хватает второй *g*: одна гласная + одна согласная — удваиваем: *bigger*."
      },
      {
       "t": "more big",
       "why": "*big* — короткое слово: *bigger*, без more."
      }
     ],
     "retry": {
      "q": "This summer was ___ than last summer.",
      "opts": [
       {
        "t": "hotter",
        "why": "*hot*: одна гласная + одна согласная — удваиваем: *hotter*.",
        "ok": true
       },
       {
        "t": "hoter",
        "why": "Не хватает второй *t*: одна гласная + одна согласная — удваиваем: *hotter*."
       },
       {
        "t": "more hot",
        "why": "*hot* — короткое слово: *hotter*, без more."
       }
      ]
     }
    },
    {
     "q": "Friday is the ___ day of the week for me — only three lessons!",
     "opts": [
      {
       "t": "easiest",
       "why": "*easy*: согласная + y → i: *the easiest*.",
       "ok": true
      },
      {
       "t": "easyest",
       "why": "Согласная + y → *i*: eas*i*est."
      },
      {
       "t": "most easy",
       "why": "*easy* — два слога на -y: берёт -est: *the easiest*."
      }
     ],
     "retry": {
      "q": "Monday is the ___ day of the week for our teachers.",
      "opts": [
       {
        "t": "busiest",
        "why": "*busy*: согласная + y → i: *the busiest*.",
        "ok": true
       },
       {
        "t": "busyest",
        "why": "Согласная + y → *i*: bus*i*est."
       },
       {
        "t": "most busy",
        "why": "*busy* — два слога на -y: берёт -est: *the busiest*."
       }
      ]
     }
    },
    {
     "q": "Working in an office is ___ than working on a building site.",
     "opts": [
      {
       "t": "safer",
       "why": "*safe* кончается на -e — добавляем только *-r*: *safer*.",
       "ok": true
      },
      {
       "t": "safeer",
       "why": "e уже есть — добавляем только *-r*: *safer*."
      },
      {
       "t": "saffer",
       "why": "Удваиваем только после одной гласной + одной согласной. *safe* кончается на -e: *safer*."
      }
     ],
     "retry": {
      "q": "My new school is ___ than my old one.",
      "opts": [
       {
        "t": "larger",
        "why": "*large* кончается на -e — добавляем только *-r*: *larger*.",
        "ok": true
       },
       {
        "t": "largeer",
        "why": "e уже есть — добавляем только *-r*: *larger*."
       },
       {
        "t": "more large",
        "why": "*large* — короткое слово: *larger*, без more."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Слово дано в скобках. Пиши только пропущенное.",
   "hint": "-e → + r / st; одна гласная + одна согласная → удвой; согласная + y → i.",
   "items": [
    {
     "q": "Mr Green is the ___ (nice) teacher in our school.",
     "answers": [
      "nicest"
     ],
     "why": "*nice* кончается на -e — добавляем только *-st*: *the nicest*.",
     "wrong": [
      {
       "a": [
        "niceest"
       ],
       "why": "e уже есть — добавляем только *-st*: *nicest*."
      },
      {
       "a": [
        "most nice"
       ],
       "why": "*nice* — короткое слово: *nicest*, без most."
      }
     ],
     "other": "На -e — только -st.",
     "retry": {
      "q": "That's the ___ (large) school in our area.",
      "answers": [
       "largest"
      ],
      "why": "*large* кончается на -e — добавляем только *-st*: *the largest*.",
      "wrong": [
       {
        "a": [
         "largeest"
        ],
        "why": "e уже есть — добавляем только *-st*: *largest*."
       },
       {
        "a": [
         "most large"
        ],
        "why": "*large* — короткое слово: *largest*, без most."
       }
      ],
      "other": "На -e — только -st."
     }
    },
    {
     "q": "Our PE teacher is ___ (fit) than most of his pupils.",
     "answers": [
      "fitter"
     ],
     "why": "*fit*: одна гласная + одна согласная — удваиваем: *fitter*.",
     "wrong": [
      {
       "a": [
        "fiter"
       ],
       "why": "Не хватает второй *t*: *fitter*."
      },
      {
       "a": [
        "more fit"
       ],
       "why": "*fit* — короткое слово: *fitter*, без more."
      }
     ],
     "other": "Одна гласная + одна согласная — удваиваем.",
     "retry": {
      "q": "Yesterday was the ___ (wet) day of the month.",
      "answers": [
       "wettest"
      ],
      "why": "*wet*: одна гласная + одна согласная — удваиваем: *the wettest*.",
      "wrong": [
       {
        "a": [
         "wetest"
        ],
        "why": "Не хватает второй *t*: *wettest*."
       },
       {
        "a": [
         "most wet"
        ],
        "why": "*wet* — короткое слово: *wettest*, без most."
       }
      ],
      "other": "Одна гласная + одна согласная — удваиваем."
     }
    },
    {
     "q": "My little brother is the ___ (lazy) person in our family.",
     "answers": [
      "laziest"
     ],
     "why": "*lazy*: согласная + y → i: *the laziest*.",
     "wrong": [
      {
       "a": [
        "lazyest"
       ],
       "why": "Согласная + y → *i*: *laziest*."
      },
      {
       "a": [
        "most lazy"
       ],
       "why": "*lazy* — два слога на -y: *laziest*."
      }
     ],
     "other": "Согласная + y → i.",
     "retry": {
      "q": "Our classroom is ___ (tidy) than yours.",
      "answers": [
       "tidier"
      ],
      "why": "*tidy*: согласная + y → i: *tidier*.",
      "wrong": [
       {
        "a": [
         "tidyer"
        ],
        "why": "Согласная + y → *i*: *tidier*."
       },
       {
        "a": [
         "more tidy"
        ],
        "why": "*tidy* — два слога на -y: *tidier*."
       }
      ],
      "other": "Согласная + y → i."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди пару",
   "say": "Соедини слово с его формой «более…».",
   "hint": "Удвоение (big → bigger), только -r (nice → nicer), y → i (easy → easier), два способа (clever).",
   "items": [
    {
     "pairs": [
      {
       "l": "big",
       "r": "bigger",
       "why": "Удваиваем: bi*gg*er."
      },
      {
       "l": "easy",
       "r": "easier",
       "why": "y → i: eas*i*er."
      },
      {
       "l": "nice",
       "r": "nicer",
       "why": "На -e — только *-r*."
      },
      {
       "l": "clever",
       "r": "cleverer / more clever",
       "why": "Два способа — оба верны."
      },
      {
       "l": "thin",
       "r": "thinner",
       "why": "Удваиваем: thi*nn*er."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "sad",
        "r": "sadder",
        "why": "Удваиваем: sa*dd*er."
       },
       {
        "l": "busy",
        "r": "busier",
        "why": "y → i: bus*i*er."
       },
       {
        "l": "wide",
        "r": "wider",
        "why": "На -e — только *-r*."
       },
       {
        "l": "quiet",
        "r": "quieter / more quiet",
        "why": "Два способа — оба верны."
       },
       {
        "l": "funny",
        "r": "funnier",
        "why": "y → i: funn*i*er."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая школа",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Одна гласная + одна согласная — удвой; на -e — только -r / -st; согласная + y → i. Нельзя *more* и *-er* вместе.",
   "items": [
    {
     "names": [
      "Emily",
      "Jake"
     ],
     "scene": "Эмили перешла в новую школу. Джейк расспрашивает её.",
     "lines": [
      {
       "who": 1,
       "t": "So is your new school ___ than the old one?",
       "opts": [
        {
         "t": "bigger",
         "why": "*big*: удваиваем — *bigger*.",
         "ok": true
        },
        {
         "t": "biger",
         "why": "Не хватает второй *g*: *bigger*."
        },
        {
         "t": "more big",
         "why": "*big* — короткое слово: *bigger*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, much bigger! And the teachers are ___ too.",
       "opts": [
        {
         "t": "friendlier",
         "why": "*friendly*: y → i — *friendlier* (можно и *more friendly*).",
         "ok": true
        },
        {
         "t": "friendlyer",
         "why": "Согласная + y → *i*: friendl*i*er."
        },
        {
         "t": "more friendlier",
         "why": "Либо *friendlier*, либо *more friendly* — вместе нельзя."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about the homework?"
      },
      {
       "who": 0,
       "t": "It's ___. We get less of it.",
       "opts": [
        {
         "t": "easier",
         "why": "*easy*: y → i — *easier*.",
         "ok": true
        },
        {
         "t": "easyer",
         "why": "Согласная + y → *i*: eas*i*er."
        },
        {
         "t": "more easy",
         "why": "*easy* — два слога на -y: *easier*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky you! Our new Maths teacher is the ___ man in the world. He never has time for us.",
       "opts": [
        {
         "t": "busiest",
         "why": "*busy*: y → i — *the busiest*.",
         "ok": true
        },
        {
         "t": "busyest",
         "why": "Согласная + y → *i*: bus*i*est."
        },
        {
         "t": "most busy",
         "why": "*busy* — два слога на -y: *the busiest*."
        }
       ]
      }
     ],
     "why": "big → bigger; friendly → friendlier (или more friendly); easy → easier; busy → the busiest.",
     "retry": {
      "names": [
       "Rosie",
       "Tim"
      ],
      "scene": "Рози и Тим обсуждают летнюю подработку.",
      "lines": [
       {
        "who": 1,
        "t": "How's your job at the bakery?"
       },
       {
        "who": 0,
        "t": "It's fine, but the kitchen is ___ than our classroom!",
        "opts": [
         {
          "t": "hotter",
          "why": "*hot*: удваиваем — *hotter*.",
          "ok": true
         },
         {
          "t": "hoter",
          "why": "Не хватает второй *t*: *hotter*."
         },
         {
          "t": "more hot",
          "why": "*hot* — короткое слово: *hotter*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My job at the library is much ___.",
        "opts": [
         {
          "t": "quieter",
          "why": "*quiet* — можно *quieter* (и *more quiet*).",
          "ok": true
         },
         {
          "t": "quietter",
          "why": "Удваиваем, только если перед согласной одна гласная. В *quiet* две гласные: *quieter*."
         },
         {
          "t": "more quieter",
          "why": "Либо *quieter*, либо *more quiet* — вместе нельзя."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is it boring?"
       },
       {
        "who": 1,
        "t": "No! The readers are the ___ people I know.",
        "opts": [
         {
          "t": "nicest",
          "why": "*nice*: на -e — только *-st*: *the nicest*.",
          "ok": true
         },
         {
          "t": "niceest",
          "why": "e уже есть — добавляем только *-st*: *nicest*."
         },
         {
          "t": "most nice",
          "why": "*nice* — короткое слово: *the nicest*."
         }
        ]
       },
       {
        "who": 0,
        "t": "You're ___ than me, then!",
        "opts": [
         {
          "t": "luckier",
          "why": "*lucky*: y → i — *luckier*.",
          "ok": true
         },
         {
          "t": "luckyer",
          "why": "Согласная + y → *i*: luck*i*er."
         },
         {
          "t": "more lucky",
          "why": "*lucky* — два слога на -y: *luckier*."
         }
        ]
       }
      ],
      "why": "hot → hotter; quiet → quieter (или more quiet); nice → the nicest; lucky → luckier."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в написании",
   "hint": "Проверь каждое слово на -er / -est: нужно ли удвоение, не забыли ли y → i.",
   "items": [
    {
     "task": "Нажми на слова, в которых ошибка в написании.",
     "text": "My new school is biger than my old one. The classrooms are nicer and the corridors are wider. The teachers are friendlyer too. Even the lunches are tastier!",
     "ok": [
      4,
      21
     ],
     "notes": {
      "4": "Удваиваем: *bigger*.",
      "21": "y → i: *friendlier*.",
      "12": "*nicer* — верно: на -e только -r.",
      "17": "*wider* — верно: на -e только -r.",
      "27": "*tastier* — верно: y → i."
     },
     "why": "biger → bigger; friendlyer → friendlier.",
     "retry": {
      "task": "Нажми на слова, в которых ошибка в написании.",
      "text": "Today was the hotest day of the term. The busiest place in our school was the canteen. My friend is lazyer than me, so I carried our bags. But it was the happiest day of the week.",
      "ok": [
       3,
       20
      ],
      "notes": {
       "3": "Удваиваем: *hottest*.",
       "20": "y → i: *lazier*.",
       "9": "*busiest* — верно: y → i.",
       "32": "*happiest* — верно: y → i."
      },
      "why": "hotest → hottest; lazyer → lazier."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*more quiet* = *quieter*. «Самый» — *the -est*, не забудь про написание: удвоение, y → i.",
   "items": [
    {
     "src": "This classroom is more quiet than the music room.",
     "task": "Скажи другим способом — через -er.",
     "answers": [
      "This classroom is quieter than the music room."
     ],
     "why": "*quiet* сравнивают двумя способами: *more quiet* = *quieter*.",
     "wrong": [
      {
       "a": [
        "This classroom is more quieter than the music room."
       ],
       "why": "Либо *more*, либо *-er* — вместе нельзя: *quieter*."
      },
      {
       "a": [
        "This classroom is quietter than the music room."
       ],
       "why": "В *quiet* перед t две гласные — не удваиваем: *quieter*."
      }
     ],
     "other": "Замени more quiet на quieter.",
     "retry": {
      "src": "Kate is more clever than her brother.",
      "task": "Скажи другим способом — через -er.",
      "answers": [
       "Kate is cleverer than her brother."
      ],
      "why": "*clever* сравнивают двумя способами: *more clever* = *cleverer*.",
      "wrong": [
       {
        "a": [
         "Kate is more cleverer than her brother."
        ],
        "why": "Либо *more*, либо *-er* — вместе нельзя: *cleverer*."
       },
       {
        "a": [
         "Kate is cleverrer than her brother."
        ],
        "why": "Не удваиваем: *clever* + *er* = *cleverer*."
       }
      ],
      "other": "Замени more clever на cleverer."
     }
    },
    {
     "src": "No other day this week was as hot as Tuesday.",
     "task": "Скажи по-другому: Tuesday was…",
     "answers": [
      "Tuesday was the hottest day this week.",
      "Tuesday was the hottest day of the week.",
      "Tuesday was the hottest day of this week."
     ],
     "why": "«Самый жаркий», *hot* — удваиваем: *the hottest*.",
     "wrong": [
      {
       "a": [
        "Tuesday was the hotest day this week.",
        "Tuesday was the hotest day of the week."
       ],
       "why": "Не хватает второй *t*: *hottest*."
      },
      {
       "a": [
        "Tuesday was the most hot day this week.",
        "Tuesday was the most hot day of the week."
       ],
       "why": "*hot* — короткое слово: *the hottest*."
      }
     ],
     "other": "Начни: Tuesday was the …-est day this week.",
     "retry": {
      "src": "No other job in the company is as easy as Ben's.",
      "task": "Скажи по-другому: Ben's job is…",
      "answers": [
       "Ben's job is the easiest in the company.",
       "Ben's job is the easiest job in the company.",
       "Ben's job is the easiest one in the company."
      ],
      "why": "«Самая лёгкая», *easy* — y → i: *the easiest*.",
      "wrong": [
       {
        "a": [
         "Ben's job is the easyest in the company.",
         "Ben's job is the easyest job in the company."
        ],
        "why": "Согласная + y → *i*: *easiest*."
       },
       {
        "a": [
         "Ben's job is the most easy in the company.",
         "Ben's job is the most easy job in the company."
        ],
        "why": "*easy* — два слога на -y: *the easiest*."
       }
      ],
      "other": "Начни: Ben's job is the …-est in the company."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь написание каждого слова: удвоение, -e, y → i.",
   "items": [
    {
     "q": "Какое слово написано неправильно?",
     "cards": [
      {
       "t": "happyer",
       "why": "Согласная + y → *i*: *happier*. Поэтому лишнее.",
       "ok": true
      },
      {
       "t": "bigger",
       "why": "Верно: удваиваем."
      },
      {
       "t": "nicer",
       "why": "Верно: на -e — только -r."
      },
      {
       "t": "thinner",
       "why": "Верно: удваиваем."
      },
      {
       "t": "cleverer",
       "why": "Верно: *clever* можно и *cleverer*, и *more clever*."
      }
     ],
     "why": "Удвоение после одной гласной + одной согласной; -e → + r; согласная + y → i.",
     "retry": {
      "q": "Какое слово написано неправильно?",
      "cards": [
       {
        "t": "the wetest",
        "why": "Одна гласная + одна согласная — удваиваем: *the wettest*. Поэтому лишнее.",
        "ok": true
       },
       {
        "t": "the busiest",
        "why": "Верно: y → i."
       },
       {
        "t": "the largest",
        "why": "Верно: на -e — только -st."
       },
       {
        "t": "the simplest",
        "why": "Верно: *simple* — на -e, только -st (можно и *the most simple*)."
       },
       {
        "t": "the narrowest",
        "why": "Верно: *narrow* можно и *the narrowest*, и *the most narrow*."
       }
      ],
      "why": "Удвоение после одной гласной + одной согласной; -e → + st; согласная + y → i."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь написание. И помни: clever, quiet, friendly, polite, simple, narrow можно и с -er, и с more.",
   "items": [
    {
     "q": "Правильно ли написано?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Lucy is friendlier than her sister.",
       "ok": true,
       "why": "Всё верно: y → i — *friendlier*.",
       "brief": "friendlier."
      },
      {
       "s": "Lucy is more friendly than her sister.",
       "ok": true,
       "why": "Тоже верно: *friendly* сравнивают двумя способами.",
       "brief": "more friendly — тоже можно."
      },
      {
       "s": "This road is narrower than ours.",
       "ok": true,
       "why": "Всё верно: *narrow* + *-er*.",
       "brief": "narrower."
      },
      {
       "s": "Our classroom is more hot than yours.",
       "ok": false,
       "why": "*hot* — короткое слово, удваиваем: *hotter*.",
       "brief": "Нужно hotter."
      },
      {
       "s": "This is the easyest exercise in the book.",
       "ok": false,
       "why": "Согласная + y → *i*: *the easiest*.",
       "brief": "Нужно easiest."
      }
     ],
     "why": "Удвоение, -e → + r / st, y → i. clever, quiet, friendly, polite, simple, narrow — два способа, оба верны.",
     "retry": {
      "q": "Правильно ли написано?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Tom is cleverer than me.",
        "ok": true,
        "why": "Всё верно: *clever* + *-er*.",
        "brief": "cleverer."
       },
       {
        "s": "Tom is more clever than me.",
        "ok": true,
        "why": "Тоже верно: *clever* сравнивают двумя способами.",
        "brief": "more clever — тоже можно."
       },
       {
        "s": "This test is simpler than the last one.",
        "ok": true,
        "why": "Всё верно: на -e — только *-r*.",
        "brief": "simpler."
       },
       {
        "s": "Today is more wet than yesterday.",
        "ok": false,
        "why": "*wet* — короткое слово, удваиваем: *wetter*.",
        "brief": "Нужно wetter."
       },
       {
        "s": "She's the busyest teacher in our school.",
        "ok": false,
        "why": "Согласная + y → *i*: *the busiest*.",
        "brief": "Нужно busiest."
       }
      ],
      "why": "Удвоение, -e → + r / st, y → i. clever, quiet, friendly, polite, simple, narrow — два способа, оба верны."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Ищи слово на -er / -est и проверь написание: удвоение, y → i.",
   "items": [
    {
     "s": "My new desk is biger than my old one.",
     "bad": 4,
     "fix": [
      "bigger"
     ],
     "why": "Одна гласная + одна согласная — удваиваем: *bigger*.",
     "wrong": [
      {
       "a": [
        "more big"
       ],
       "why": "*big* — короткое слово: *bigger*, без more."
      }
     ],
     "pick": {
      "5": "*than* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "This is the hotest classroom in the school.",
      "bad": 3,
      "fix": [
       "hottest"
      ],
      "why": "Одна гласная + одна согласная — удваиваем: *hottest*.",
      "wrong": [
       {
        "a": [
         "most hot"
        ],
        "why": "*hot* — короткое слово: *hottest*, без most."
       }
      ],
      "pick": {
       "2": "*the* на месте. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "This exercise is easyer than the last one.",
     "bad": 3,
     "fix": [
      "easier"
     ],
     "why": "Согласная + y → *i*: *easier*.",
     "wrong": [
      {
       "a": [
        "more easy"
       ],
       "why": "*easy* — два слога на -y: *easier*."
      }
     ],
     "pick": {
      "4": "*than* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Ben is the funnyest boy in our class.",
      "bad": 3,
      "fix": [
       "funniest"
      ],
      "why": "Согласная + y → *i*: *funniest*.",
      "wrong": [
       {
        "a": [
         "most funny"
        ],
        "why": "*funny* — два слога на -y: *funniest*."
       }
      ],
      "pick": {
       "2": "*the* на месте. Ошибка в слове после него."
      }
     }
    }
   ]
  }
 ]
};
