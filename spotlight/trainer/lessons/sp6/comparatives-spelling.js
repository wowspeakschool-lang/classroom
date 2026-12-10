/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-comparatives-spelling",
 "grade": 6,
 "group": "10+",
 "module": "Module 8 · Rules & regulations",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: bigger, safer, earlier, narrower — как пишется",
 "memo": {
  "rule": "Когда добавляем *-er* («более») или *-est* («самый»), конец слова иногда меняется. Смотри на *последние буквы* слова.",
  "table": {
   "head": [
    "Конец слова",
    "Как пишем",
    "Ещё так же"
   ],
   "rows": [
    [
     "Буква *-e*\nsaf{o:e}",
     "только {o:-r/-st}:\nsafe{o:r}, the safe{o:st}\nбезопаснее, самый безопасный",
     "nice, large, wide, late"
    ],
    [
     "Согласная + *y*\nearl{o:y}",
     "{o:y → i}:\nearl{o:i}er, the earl{o:i}est\nраньше, самый ранний",
     "easy, happy, heavy, busy, funny"
    ],
    [
     "Одна гласная +\nодна согласная\nb{o:ig}",
     "согласную {o:удваиваем}:\nbi{o:gg}er, the bi{o:gg}est\nбольше, самый большой",
     "hot, thin, wet, sad"
    ],
    [
     "Всё остальное\ntall, cool, long",
     "просто {b:-er/-est}:\ntall{b:er}, the tall{b:est}\nвыше, самый высокий",
     "high, cold, cheap, quiet"
    ]
   ]
  },
  "tables": [
   {
    "title": "Два слога на -y, -er, -ow — тоже -er/-est (не more!)",
    "head": [
     "Слово",
     "Как пишем"
    ],
    "rows": [
     [
      "prett{o:y}\nкрасивый",
      "prett{o:ier}, the prett{o:iest}\nкрасивее, самый красивый"
     ],
     [
      "clev{o:er}\nумный",
      "clever{o:er}, the clever{o:est}\nумнее, самый умный"
     ],
     [
      "narr{o:ow}\nузкий",
      "narrow{o:er}, the narrow{o:est}\nуже, самый узкий"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "the bigest building",
    "good": "the biggest building",
    "why": "b-i-g: одна гласная + одна согласная → удваиваем *g*."
   },
   {
    "bad": "This bag is heavyer.",
    "good": "This bag is heavier.",
    "why": "Согласная + y → *y* меняем на *i*."
   },
   {
    "bad": "Kate is more pretty than her sister.",
    "good": "Kate is prettier than her sister.",
    "why": "*pretty* — два слога на -y: -er, а не more."
   }
  ],
  "remember": "Сначала посмотри на конец слова: {o:-e}? согласная + {o:y}? одна гласная + одна согласная? Если ничего из этого — просто -er/-est.",
  "note": "Удваиваем только после *одной* гласной: big → bigger, но cool → cooler (две гласные), long → longer (две согласные). Буквы *w* и *y* не удваиваем: narrow → narrower.",
  "examples": [
   {
    "en": "The new bridge is wider than the old one.",
    "ru": "Новый мост шире старого."
   },
   {
    "en": "It's safer to cross the road at the traffic lights.",
    "ru": "Переходить дорогу безопаснее на светофоре."
   },
   {
    "en": "Jim is the cleverest boy in our class.",
    "ru": "Джим — самый умный мальчик в нашем классе."
   },
   {
    "en": "Our street is narrower and quieter than this one.",
    "ru": "Наша улица уже и тише, чем эта."
   },
   {
    "en": "July is the hottest month of the year.",
    "ru": "Июль — самый жаркий месяц в году."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Какое правило?",
   "say": "Разложи слова по тому, как они меняются при -er / -est.",
   "hint": "Смотри на конец слова: -e → только -r / -st; согласная + y → i; одна гласная + одна согласная → удвоение; остальное — просто -er.",
   "items": [
    {
     "cols": [
      "только -r / -st",
      "y → i",
      "удваиваем",
      "просто -er"
     ],
     "why": "Правило выбираем по последним буквам слова.",
     "cards": [
      {
       "t": "safe",
       "c": 0,
       "why": "На -e: safe → safe*r*, the safe*st*."
      },
      {
       "t": "wide",
       "c": 0,
       "why": "На -e: wide → wide*r*, the wide*st*."
      },
      {
       "t": "busy",
       "c": 1,
       "why": "Согласная + y: busy → bus*i*er, the bus*i*est."
      },
      {
       "t": "early",
       "c": 1,
       "why": "Согласная + y: early → earl*i*er, the earl*i*est."
      },
      {
       "t": "thin",
       "c": 2,
       "why": "Одна гласная + одна согласная: thin → thi*nn*er."
      },
      {
       "t": "wet",
       "c": 2,
       "why": "Одна гласная + одна согласная: wet → we*tt*er."
      },
      {
       "t": "cool",
       "c": 3,
       "why": "Перед l две гласные (oo) — не удваиваем: cool → cooler."
      },
      {
       "t": "narrow",
       "c": 3,
       "why": "На -ow — просто -er: narrow → narrower. *w* не удваиваем."
      }
     ],
     "retry": {
      "cols": [
       "только -r / -st",
       "y → i",
       "удваиваем",
       "просто -er"
      ],
      "why": "Правило выбираем по последним буквам слова.",
      "cards": [
       {
        "t": "nice",
        "c": 0,
        "why": "На -e: nice → nice*r*, the nice*st*."
       },
       {
        "t": "late",
        "c": 0,
        "why": "На -e: late → late*r*, the late*st*."
       },
       {
        "t": "heavy",
        "c": 1,
        "why": "Согласная + y: heavy → heav*i*er, the heav*i*est."
       },
       {
        "t": "funny",
        "c": 1,
        "why": "Согласная + y: funny → funn*i*er, the funn*i*est."
       },
       {
        "t": "hot",
        "c": 2,
        "why": "Одна гласная + одна согласная: hot → ho*tt*er."
       },
       {
        "t": "sad",
        "c": 2,
        "why": "Одна гласная + одна согласная: sad → sa*dd*er."
       },
       {
        "t": "long",
        "c": 3,
        "why": "На конце две согласные (ng) — ничего не меняем: long → longer."
       },
       {
        "t": "clever",
        "c": 3,
        "why": "На -er — просто -er: clever → cleverer."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как пишется?",
   "hint": "-e → добавь только -r / -st; согласная + y → i; одна гласная + одна согласная → удвой согласную.",
   "items": [
    {
     "q": "The road near our school is ___ than the road near the park. (busy)",
     "opts": [
      {
       "t": "busier",
       "ok": true,
       "why": "Согласная + y → *y* меняем на *i*: busy → *busier*."
      },
      {
       "t": "busyer",
       "why": "Перед y стоит согласная s — y меняем на i: *busier*."
      },
      {
       "t": "more busy",
       "why": "busy — слово из двух слогов на -y, к нему добавляем -er: *busier*, а не more."
      }
     ],
     "retry": {
      "q": "My bag is heavy, but Tom's bag is ___. (heavy)",
      "opts": [
       {
        "t": "heavier",
        "ok": true,
        "why": "Согласная + y → *y* меняем на *i*: heavy → *heavier*."
       },
       {
        "t": "heavyer",
        "why": "Перед y стоит согласная v — y меняем на i: *heavier*."
       },
       {
        "t": "more heavy",
        "why": "heavy — слово на -y, к нему добавляем -er: *heavier*, а не more."
       }
      ]
     }
    },
    {
     "q": "This is the ___ building in our town. (big)",
     "opts": [
      {
       "t": "biggest",
       "ok": true,
       "why": "b-i-g: одна гласная + одна согласная → удваиваем g: *biggest*."
      },
      {
       "t": "bigest",
       "why": "Забыли удвоить g: одна гласная + одна согласная → *biggest*."
      },
      {
       "t": "most big",
       "why": "big — короткое слово, к нему добавляем -est: *the biggest*."
      }
     ],
     "retry": {
      "q": "Today is the ___ day of the summer. (hot)",
      "opts": [
       {
        "t": "hottest",
        "ok": true,
        "why": "h-o-t: одна гласная + одна согласная → удваиваем t: *hottest*."
       },
       {
        "t": "hotest",
        "why": "Забыли удвоить t: одна гласная + одна согласная → *hottest*."
       },
       {
        "t": "most hot",
        "why": "hot — короткое слово, к нему добавляем -est: *the hottest*."
       }
      ]
     }
    },
    {
     "q": "It's ___ to cross the road at the traffic lights. (safe)",
     "opts": [
      {
       "t": "safer",
       "ok": true,
       "why": "safe кончается на -e — добавляем только -r: *safer*."
      },
      {
       "t": "safeer",
       "why": "Второе e не нужно: на -e добавляем только *-r* — *safer*."
      },
      {
       "t": "saffer",
       "why": "Удваиваем только после одной гласной + одной согласной. safe кончается на -e — просто *safer*."
      }
     ],
     "retry": {
      "q": "Our new flat is ___ than the old one. (large)",
      "opts": [
       {
        "t": "larger",
        "ok": true,
        "why": "large кончается на -e — добавляем только -r: *larger*."
       },
       {
        "t": "largeer",
        "why": "Второе e не нужно: на -e добавляем только *-r* — *larger*."
       },
       {
        "t": "more large",
        "why": "large — короткое слово, к нему добавляем -r: *larger*, а не more."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму слова в скобках",
   "say": "Это двусложные слова и слова с удвоением. Подумай, как меняется конец.",
   "hint": "Двусложные на -y, -er, -ow тоже берут -er / -est. y после согласной → i. Буквы w и y не удваиваем.",
   "items": [
    {
     "q": "This street is ___ than our street. (narrow)",
     "answers": [
      "narrower"
     ],
     "why": "narrow кончается на -ow — просто добавляем -er: *narrower*.",
     "wrong": [
      {
       "a": [
        "narrowwer"
       ],
       "why": "Букву *w* не удваиваем: *narrower*."
      },
      {
       "a": [
        "more narrow"
       ],
       "why": "Слова из двух слогов на -ow берут -er: *narrower*."
      }
     ],
     "other": "narrow + -er, конец слова не меняется.",
     "retry": {
      "q": "Ann is the ___ girl in our class. (clever)",
      "answers": [
       "cleverest"
      ],
      "why": "clever кончается на -er — просто добавляем -est: *the cleverest*.",
      "wrong": [
       {
        "a": [
         "cleverrest"
        ],
        "why": "r не удваиваем: удвоение бывает в коротких словах вроде big, hot. Здесь просто *cleverest*."
       },
       {
        "a": [
         "most clever"
        ],
        "why": "Слова из двух слогов на -er берут -est: *the cleverest*."
       }
      ],
      "other": "clever + -est, конец слова не меняется."
     }
    },
    {
     "q": "Kate is ___ than her sister. (pretty)",
     "answers": [
      "prettier"
     ],
     "why": "pretty — два слога на -y: y → i и -er: *prettier*.",
     "wrong": [
      {
       "a": [
        "prettyer"
       ],
       "why": "Перед y согласная t — y меняем на i: *prettier*."
      },
      {
       "a": [
        "more pretty"
       ],
       "why": "Слова из двух слогов на -y берут -er: *prettier*."
      }
     ],
     "other": "pretty: y → i, потом -er.",
     "retry": {
      "q": "For me, Maths is ___ than English. (easy)",
      "answers": [
       "easier"
      ],
      "why": "easy — два слога на -y: y → i и -er: *easier*.",
      "wrong": [
       {
        "a": [
         "easyer"
        ],
        "why": "Перед y согласная s — y меняем на i: *easier*."
       },
       {
        "a": [
         "more easy"
        ],
        "why": "Слова из двух слогов на -y берут -er: *easier*."
       }
      ],
      "other": "easy: y → i, потом -er."
     }
    },
    {
     "q": "Today is ___ than yesterday. (wet)",
     "answers": [
      "wetter"
     ],
     "why": "w-e-t: одна гласная + одна согласная → удваиваем t: *wetter*.",
     "wrong": [
      {
       "a": [
        "weter"
       ],
       "why": "Забыли удвоить t: *wetter*."
      },
      {
       "a": [
        "more wet"
       ],
       "why": "wet — короткое слово: *wetter*, а не more."
      }
     ],
     "other": "Одна гласная + одна согласная — удвой последнюю букву.",
     "retry": {
      "q": "My brother is ___ than me. (thin)",
      "answers": [
       "thinner"
      ],
      "why": "t-h-i-n: одна гласная + одна согласная → удваиваем n: *thinner*.",
      "wrong": [
       {
        "a": [
         "thiner"
        ],
        "why": "Забыли удвоить n: *thinner*."
       },
       {
        "a": [
         "more thin"
        ],
        "why": "thin — короткое слово: *thinner*, а не more."
       }
      ],
      "other": "Одна гласная + одна согласная — удвой последнюю букву."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как идти в школу?",
   "hint": "Проверь конец слова: -e, согласная + y, одна гласная + одна согласная — или ничего не меняется.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Миа и Лео решают, как идти в школу: по главной улице или через парк.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go through the park. It's ___ than the High Street.",
       "opts": [
        {
         "t": "quieter",
         "ok": true,
         "why": "quiet: перед t две гласные (ie) — ничего не удваиваем: *quieter*."
        },
        {
         "t": "quietter",
         "why": "Удваиваем только после одной гласной. В quiet перед t две гласные — *quieter*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But the path in the park is ___ than the street.",
       "opts": [
        {
         "t": "narrower",
         "ok": true,
         "why": "narrow — просто -er: *narrower*."
        },
        {
         "t": "narrowwer",
         "why": "Букву w не удваиваем: *narrower*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, but it's ___. There are no cars!",
       "opts": [
        {
         "t": "safer",
         "ok": true,
         "why": "safe кончается на -e — только -r: *safer*."
        },
        {
         "t": "safeer",
         "why": "На -e добавляем только -r: *safer*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. And it's the ___ way. It's only ten minutes.",
       "opts": [
        {
         "t": "shortest",
         "ok": true,
         "why": "short: на конце две согласные (rt) — просто -est: *shortest*."
        },
        {
         "t": "shorttest",
         "why": "Перед t стоит ещё одна согласная r — ничего не удваиваем: *shortest*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And tomorrow let's leave a bit ___.",
       "opts": [
        {
         "t": "earlier",
         "ok": true,
         "why": "early: согласная + y → i: *earlier*."
        },
        {
         "t": "earlyer",
         "why": "Перед y согласная l — y меняем на i: *earlier*."
        }
       ]
      }
     ],
     "why": "quiet, narrow, short — просто -er / -est; safe — только -r; early — y → i.",
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Миа и Лео выбирают, в какой бассейн пойти в субботу.",
      "lines": [
       {
        "who": 0,
        "t": "Let's go to the new pool. It's ___ than the old one.",
        "opts": [
         {
          "t": "bigger",
          "ok": true,
          "why": "big: одна гласная + одна согласная → *bigger*."
         },
         {
          "t": "biger",
          "why": "Забыли удвоить g: *bigger*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and the water is ___ there.",
        "opts": [
         {
          "t": "warmer",
          "ok": true,
          "why": "warm: на конце две согласные (rm) — просто -er: *warmer*."
         },
         {
          "t": "warmmer",
          "why": "Перед m стоит ещё одна согласная r — ничего не удваиваем: *warmer*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But it's the ___ pool in town on Saturdays.",
        "opts": [
         {
          "t": "busiest",
          "ok": true,
          "why": "busy: согласная + y → i: *busiest*."
         },
         {
          "t": "busyest",
          "why": "Перед y согласная s — y меняем на i: *busiest*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then let's go on Sunday. It's ___.",
        "opts": [
         {
          "t": "nicer",
          "ok": true,
          "why": "nice кончается на -e — только -r: *nicer*."
         },
         {
          "t": "niceer",
          "why": "На -e добавляем только -r: *nicer*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea! The ___ way is by bus.",
        "opts": [
         {
          "t": "easiest",
          "ok": true,
          "why": "easy: согласная + y → i: *easiest*."
         },
         {
          "t": "easyest",
          "why": "Перед y согласная s — y меняем на i: *easiest*."
         }
        ]
       }
      ],
      "why": "big — удвоение; warm — просто -er; busy, easy — y → i; nice — только -r."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ошибка — в написании формы на -er / -est. Вспомни: -e → -r / -st; y → i; одна гласная + одна согласная → удвоение.",
   "items": [
    {
     "s": "This is the bigest swimming pool in our town.",
     "bad": 3,
     "fix": [
      "biggest"
     ],
     "why": "big: одна гласная + одна согласная → удваиваем g: *biggest*.",
     "wrong": [
      {
       "a": [
        "bigger"
       ],
       "why": "*bigger* — «больше», когда сравниваем двух. После the — «самый»: *biggest*."
      }
     ],
     "retry": {
      "s": "July is the hotest month of the year.",
      "bad": 3,
      "fix": [
       "hottest"
      ],
      "why": "hot: одна гласная + одна согласная → удваиваем t: *hottest*.",
      "wrong": [
       {
        "a": [
         "hotter"
        ],
        "why": "*hotter* — «жарче», когда сравниваем двух. После the — «самый»: *hottest*."
       }
      ]
     }
    },
    {
     "s": "My new trainers are niceer than my old ones.",
     "bad": 4,
     "fix": [
      "nicer"
     ],
     "why": "nice кончается на -e — добавляем только -r: *nicer*.",
     "wrong": [
      {
       "a": [
        "more nice"
       ],
       "why": "nice — короткое слово: *nicer*, а не more."
      }
     ],
     "retry": {
      "s": "This road is wideer than that one.",
      "bad": 3,
      "fix": [
       "wider"
      ],
      "why": "wide кончается на -e — добавляем только -r: *wider*.",
      "wrong": [
       {
        "a": [
         "more wide"
        ],
        "why": "wide — короткое слово: *wider*, а не more."
       }
      ]
     }
    },
    {
     "s": "Tom is the funnyest boy in our class.",
     "bad": 3,
     "fix": [
      "funniest"
     ],
     "why": "funny: согласная + y → i: *funniest*.",
     "wrong": [
      {
       "a": [
        "funnier"
       ],
       "why": "*funnier* — «смешнее», когда сравниваем двух. После the — «самый»: *funniest*."
      }
     ],
     "retry": {
      "s": "Saturday is the busyest day of the week.",
      "bad": 3,
      "fix": [
       "busiest"
      ],
      "why": "busy: согласная + y → i: *busiest*.",
      "wrong": [
       {
        "a": [
         "busier"
        ],
        "why": "*busier* — «более загруженный», когда сравниваем двух. После the — «самый»: *busiest*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где изменилось написание?",
   "hint": "Отмечай только формы, где кроме -er / -est что-то поменялось: удвоилась буква, y стала i или e слилась с -er / -est.",
   "items": [
    {
     "task": "Нажми на формы, в которых при -er / -est *изменилось написание* слова (удвоение, y → i, у слова на -e — только -r / -st).",
     "text": "Our town is bigger than your village, but it is quieter. The streets are narrower and safer. The busiest place is the market.",
     "ok": [
      3,
      16,
      18
     ],
     "notes": {
      "3": "big → bi*gg*er: удвоение.",
      "10": "quiet → quieter: просто -er, написание не изменилось.",
      "14": "narrow → narrower: просто -er, w не удваиваем.",
      "16": "safe → safe*r*: у слова на -e — только -r.",
      "18": "busy → bus*i*est: y → i."
     },
     "why": "Написание меняется в трёх случаях: удвоение (bigger), y → i (busiest), у слова на -e — только -r / -st (safer).",
     "retry": {
      "task": "Нажми на формы, в которых при -er / -est *изменилось написание* слова (удвоение, y → i, у слова на -e — только -r / -st).",
      "text": "Yesterday was hotter than today, but today is windier. The new bridge is longer and wider than the old one. It is the newest bridge in our city.",
      "ok": [
       2,
       8,
       15
      ],
      "notes": {
       "2": "hot → ho*tt*er: удвоение.",
       "8": "windy → wind*i*er: y → i.",
       "13": "long → longer: просто -er, написание не изменилось.",
       "15": "wide → wide*r*: у слова на -e — только -r.",
       "23": "new → newest: просто -est, w не удваиваем."
      },
      "why": "Написание меняется в трёх случаях: удвоение (hotter), y → i (windier), у слова на -e — только -r / -st (wider)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни и напиши",
   "hint": "Двух сравниваем через -er + than, «самый» — the -est. Не забудь про написание: y → i, -e → -r / -st.",
   "items": [
    {
     "src": "The red box is heavy. The blue box is very heavy.",
     "task": "Сравни коробки. Начни с *The blue box* (heavy).",
     "answers": [
      "The blue box is heavier than the red box.",
      "The blue box is heavier than the red one."
     ],
     "why": "Сравниваем двух — heavier + than. heavy: y → i.",
     "wrong": [
      {
       "a": [
        "The blue box is heavyer than the red box.",
        "The blue box is heavyer than the red one."
       ],
       "why": "y после согласной меняем на i: *heavier*."
      },
      {
       "a": [
        "The blue box is more heavy than the red box.",
        "The blue box is more heavy than the red one."
       ],
       "why": "heavy — слово на -y, берёт -er: *heavier*."
      }
     ],
     "other": "Образец: The blue box is …er than the red box.",
     "retry": {
      "src": "The old road is wide. The new road is very wide.",
      "task": "Сравни дороги. Начни с *The new road* (wide).",
      "answers": [
       "The new road is wider than the old road.",
       "The new road is wider than the old one."
      ],
      "why": "Сравниваем двух — wider + than. wide кончается на -e — только -r.",
      "wrong": [
       {
        "a": [
         "The new road is wideer than the old road.",
         "The new road is wideer than the old one."
        ],
        "why": "На -e добавляем только -r: *wider*."
       },
       {
        "a": [
         "The new road is more wide than the old road.",
         "The new road is more wide than the old one."
        ],
        "why": "wide — короткое слово: *wider*."
       }
      ],
      "other": "Образец: The new road is …er than the old road."
     }
    },
    {
     "src": "Ann is clever. Kate is cleverer. Mary is very, very clever.",
     "task": "Скажи, что Мэри — самая умная девочка в классе. Начни с *Mary is the…* (in our class).",
     "answers": [
      "Mary is the cleverest girl in our class.",
      "Mary is the cleverest in our class."
     ],
     "why": "«Самая» — the -est: clever кончается на -er, поэтому просто *the cleverest*.",
     "wrong": [
      {
       "a": [
        "Mary is the most clever girl in our class.",
        "Mary is the most clever in our class."
       ],
       "why": "Слова из двух слогов на -er берут -est: *the cleverest*."
      },
      {
       "a": [
        "Mary is the cleverer girl in our class.",
        "Mary is cleverer in our class."
       ],
       "why": "cleverer — «умнее» (двух). «Самая» — *the cleverest*."
      }
     ],
     "other": "Образец: Mary is the …est girl in our class.",
     "retry": {
      "src": "Monday is a busy day. Tuesday is busier. Friday is very, very busy.",
      "task": "Скажи, что пятница — самый загруженный день недели. Начни с *Friday is the…* (of the week).",
      "answers": [
       "Friday is the busiest day of the week."
      ],
      "why": "«Самый» — the -est: busy, y → i — *the busiest*.",
      "wrong": [
       {
        "a": [
         "Friday is the busyest day of the week."
        ],
        "why": "y после согласной меняем на i: *busiest*."
       },
       {
        "a": [
         "Friday is the most busy day of the week."
        ],
        "why": "busy — слово на -y, берёт -est: *the busiest*."
       }
      ],
      "other": "Образец: Friday is the …est day of the week."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Написано правильно?",
   "hint": "Проверь каждую форму: удвоение после одной гласной + одной согласной, y → i, у слов на -e — только -r / -st, двусложные на -y, -er, -ow — с -er.",
   "items": [
    {
     "q": "Правильно ли написана форма?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Moscow is bigger than my town.",
       "ok": true,
       "why": "Здесь всё верно: big → *bigger*.",
       "brief": "big → bigger."
      },
      {
       "s": "This is the safeest way to school.",
       "ok": false,
       "why": "На -e добавляем только -st: the *safest*.",
       "brief": "Только -st: safest."
      },
      {
       "s": "My bag is heavier than yours.",
       "ok": true,
       "why": "Здесь всё верно: heavy → *heavier*.",
       "brief": "y → i: heavier."
      },
      {
       "s": "The river is narrowwer here.",
       "ok": false,
       "why": "w не удваиваем: *narrower*.",
       "brief": "w не удваиваем."
      },
      {
       "s": "Ann is more pretty than her sister.",
       "ok": false,
       "why": "pretty — два слога на -y: *prettier*.",
       "brief": "pretty → prettier."
      }
     ],
     "retry": {
      "q": "Правильно ли написана форма?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Today is hotter than yesterday.",
        "ok": true,
        "why": "Здесь всё верно: hot → *hotter*.",
        "brief": "hot → hotter."
       },
       {
        "s": "This is the bigest park in the city.",
        "ok": false,
        "why": "Удваиваем g: the *biggest*.",
        "brief": "Удвоение: biggest."
       },
       {
        "s": "Our house is larger than theirs.",
        "ok": true,
        "why": "Здесь всё верно: large → *larger*.",
        "brief": "Только -r: larger."
       },
       {
        "s": "Leo is the funnyest boy in the class.",
        "ok": false,
        "why": "y после согласной → i: the *funniest*.",
        "brief": "y → i: funniest."
       },
       {
        "s": "Kate is the cleverest girl in our class.",
        "ok": true,
        "why": "Здесь всё верно: clever → *the cleverest*.",
        "brief": "clever → cleverest."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Согласную удваиваем, только если перед ней одна гласная. Две гласные или две согласные на конце — ничего не удваиваем.",
   "items": [
    {
     "q": "У четырёх слов при -er последняя согласная удваивается. Какое слово лишнее?",
     "cards": [
      {
       "t": "big",
       "why": "big → bigger: удваиваем g. Подходит."
      },
      {
       "t": "hot",
       "why": "hot → hotter: удваиваем t. Подходит."
      },
      {
       "t": "wet",
       "why": "wet → wetter: удваиваем t. Подходит."
      },
      {
       "t": "sad",
       "why": "sad → sadder: удваиваем d. Подходит."
      },
      {
       "t": "cool",
       "ok": true,
       "why": "cool → cooler: перед l две гласные (oo), поэтому ничего не удваиваем."
      }
     ],
     "why": "big, hot, wet, sad — одна гласная + одна согласная, удваиваем. cool — две гласные, не удваиваем.",
     "retry": {
      "q": "У четырёх слов при -er буква y меняется на i. Какое слово лишнее?",
      "cards": [
       {
        "t": "busy",
        "why": "busy → busier: y → i. Подходит."
       },
       {
        "t": "happy",
        "why": "happy → happier: y → i. Подходит."
       },
       {
        "t": "early",
        "why": "early → earlier: y → i. Подходит."
       },
       {
        "t": "pretty",
        "why": "pretty → prettier: y → i. Подходит."
       },
       {
        "t": "narrow",
        "ok": true,
        "why": "narrow → narrower: на конце нет y, просто добавляем -er."
       }
      ],
      "why": "busy, happy, early, pretty — согласная + y, y → i. narrow — просто -er."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно написано с ошибкой.",
   "hint": "Двух сравниваем: …er + than. «Самый» — the …est + in / of. Лишнее слово написано неправильно.",
   "items": [
    {
     "ru": "Эта улица уже, чем наша.",
     "words": [
      "this",
      "street",
      "is",
      "narrower",
      "than",
      "ours"
     ],
     "extra": [
      "narrowwer"
     ],
     "extraWhy": {
      "narrowwer": "w не удваиваем: *narrower*."
     },
     "answer": "This street is narrower than ours.",
     "why": "Сравниваем две улицы: *narrower* + than.",
     "other": "Сначала кто/что, потом is, потом форма сравнения.",
     "retry": {
      "ru": "Эта сумка тяжелее, чем моя.",
      "words": [
       "this",
       "bag",
       "is",
       "heavier",
       "than",
       "mine"
      ],
      "extra": [
       "heavyer"
      ],
      "extraWhy": {
       "heavyer": "y после согласной → i: *heavier*."
      },
      "answer": "This bag is heavier than mine.",
      "why": "Сравниваем две сумки: *heavier* + than.",
      "other": "Сначала кто/что, потом is, потом форма сравнения."
     }
    },
    {
     "ru": "Сегодня самый жаркий день лета.",
     "words": [
      "today",
      "is",
      "the",
      "hottest",
      "day",
      "of",
      "the",
      "summer"
     ],
     "extra": [
      "hotest"
     ],
     "extraWhy": {
      "hotest": "Удваиваем t: *hottest*."
     },
     "answer": "Today is the hottest day of the summer.",
     "why": "«Самый» — *the hottest*: hot, удваиваем t.",
     "other": "Сначала кто/что, потом is, потом форма сравнения.",
     "retry": {
      "ru": "Это самое безопасное место в парке.",
      "words": [
       "this",
       "is",
       "the",
       "safest",
       "place",
       "in",
       "the",
       "park"
      ],
      "extra": [
       "safeest"
      ],
      "extraWhy": {
       "safeest": "На -e добавляем только -st: *safest*."
      },
      "answer": "This is the safest place in the park.",
      "why": "«Самое» — *the safest*: safe, только -st.",
      "other": "Сначала кто/что, потом is, потом форма сравнения."
     }
    }
   ]
  }
 ]
};
