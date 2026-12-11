/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-comparatives-spelling",
 "grade": 9,
 "group": "10+",
 "module": "Module 5 · Art & Literature",
 "topic": "Comparatives & Superlatives",
 "title": "bigger, happier, cleverer: как пишутся -er и -est",
 "memo": {
  "rule": "Как пишется -er / -est: иногда согласная удваивается, -e не повторяется, а -y меняется на -i. Некоторые двусложные слова тоже получают -er / -est, а у части слов два способа: -er или more.",
  "table": {
   "head": [
    "На конце",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "обычно",
     "+ {o:er} / {o:est}",
     "tall → tall{o:er}\nвыше"
    ],
    [
     "{p:-e}",
     "+ {o:r} / {o:st}",
     "nice → nice{o:r}\nмилее"
    ],
    [
     "1 гласная +\n1 согласная",
     "согласная {o:удваивается}",
     "big → bi{o:gg}er\nбольше"
    ],
    [
     "согласная + {p:y}",
     "{p:y} → {o:i}",
     "easy → eas{o:ier}\nлегче"
    ]
   ]
  },
  "tables": [
   {
    "title": "Двусложные слова",
    "head": [
     "",
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "на {p:-y}",
      "y → i + er / est",
      "pretty → prett{o:ier}\nкрасивее"
     ],
     [
      "на {p:‑er}, {p:‑ow}",
      "+ er / est\n(можно и more / most)",
      "narrow → narrow{o:er}\nуже"
     ],
     [
      "{g:два способа}",
      "clever, cruel, friendly, gentle, narrow, quiet, shallow, simple, stupid",
      "quiet{o:er} = {o:more} quiet\nтише"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "biger",
    "good": "bigger",
    "why": "1 гласная + 1 согласная — согласная удваивается."
   },
   {
    "bad": "easyer",
    "good": "easier",
    "why": "Согласная + y — y меняется на i."
   },
   {
    "bad": "niceer",
    "good": "nicer",
    "why": "На -e — только -r / -st."
   }
  ],
  "remember": "*-e* → +r / +st; 1 гласная + 1 согласная → удвоение (big → bigger); согласная + *y* → *i* (easy → easier). А clever, quiet, friendly, simple, narrow… — можно и -er, и more.",
  "note": "Удвоения нет, если гласных две или согласных две: cheap → cheaper, quiet → quieter, cold → colder. w в конце не удваивается: slow → slower, narrow → narrower.",
  "examples": [
   {
    "en": "The new gallery is bigger than the old one.",
    "ru": "Новая галерея больше старой."
   },
   {
    "en": "This exercise is easier than the last one.",
    "ru": "Это упражнение легче прошлого."
   },
   {
    "en": "It's the funniest comedy I've ever seen.",
    "ru": "Это самая смешная комедия, которую я видел."
   },
   {
    "en": "Kate is cleverer than her brother. = Kate is more clever than her brother.",
    "ru": "Кейт умнее своего брата."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется?",
   "say": "Разложи слова: что происходит с ними при -er / -est?",
   "hint": "На *-e* — только +r / +st. 1 гласная + 1 согласная на конце — удвоение. Согласная + *y* — y → i.",
   "items": [
    {
     "cols": [
      "+r / +st",
      "удвоение",
      "y → i"
     ],
     "cards": [
      {
       "t": "nice",
       "c": 0,
       "why": "*nice* кончается на -e: nicer, the nicest."
      },
      {
       "t": "big",
       "c": 1,
       "why": "*big*: i + g — 1 гласная + 1 согласная, удвоение: bigger, the biggest."
      },
      {
       "t": "easy",
       "c": 2,
       "why": "*easy*: согласная + y — y → i: easier, the easiest."
      },
      {
       "t": "wide",
       "c": 0,
       "why": "*wide* кончается на -e: wider, the widest."
      },
      {
       "t": "hot",
       "c": 1,
       "why": "*hot*: o + t — удвоение: hotter, the hottest."
      },
      {
       "t": "happy",
       "c": 2,
       "why": "*happy*: согласная + y — y → i: happier, the happiest."
      }
     ],
     "why": "На -e — +r / +st; 1 гласная + 1 согласная — удвоение; согласная + y — y → i.",
     "retry": {
      "cols": [
       "+r / +st",
       "удвоение",
       "y → i"
      ],
      "cards": [
       {
        "t": "large",
        "c": 0,
        "why": "*large* кончается на -e: larger, the largest."
       },
       {
        "t": "thin",
        "c": 1,
        "why": "*thin*: i + n — удвоение: thinner, the thinnest."
       },
       {
        "t": "funny",
        "c": 2,
        "why": "*funny*: согласная + y — y → i: funnier, the funniest."
       },
       {
        "t": "safe",
        "c": 0,
        "why": "*safe* кончается на -e: safer, the safest."
       },
       {
        "t": "sad",
        "c": 1,
        "why": "*sad*: a + d — удвоение: sadder, the saddest."
       },
       {
        "t": "busy",
        "c": 2,
        "why": "*busy*: согласная + y — y → i: busier, the busiest."
       }
      ],
      "why": "На -e — +r / +st; 1 гласная + 1 согласная — удвоение; согласная + y — y → i."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму",
   "say": "Поставь слово из скобок в нужную форму. Для «самый» добавь the.",
   "hint": "1 гласная + 1 согласная — удвоение (big → bigger). Согласная + y — y → i. На -e — только -r / -st.",
   "items": [
    {
     "q": "Today is ___ (hot) than yesterday.",
     "answers": [
      "hotter"
     ],
     "why": "*hot*: 1 гласная + 1 согласная — t удваивается: *hotter*.",
     "wrong": [
      {
       "a": [
        "hoter"
       ],
       "why": "На конце 1 гласная + 1 согласная — согласная удваивается: ho*tt*er."
      },
      {
       "a": [
        "more hot"
       ],
       "why": "hot — короткое слово: *hotter*, без more."
      }
     ],
     "other": "Посмотри на конец слова: o + t.",
     "retry": {
      "q": "My bag is ___ (big) than yours.",
      "answers": [
       "bigger"
      ],
      "why": "*big*: 1 гласная + 1 согласная — g удваивается: *bigger*.",
      "wrong": [
       {
        "a": [
         "biger"
        ],
        "why": "На конце 1 гласная + 1 согласная — согласная удваивается: bi*gg*er."
       },
       {
        "a": [
         "more big"
        ],
        "why": "big — короткое слово: *bigger*, без more."
       }
      ],
      "other": "Посмотри на конец слова: i + g."
     }
    },
    {
     "q": "Maths is ___ (easy) than physics for me.",
     "answers": [
      "easier"
     ],
     "why": "*easy*: согласная + y — y → i: *easier*.",
     "wrong": [
      {
       "a": [
        "easyer"
       ],
       "why": "Согласная + y — y меняется на i: eas*ier*."
      },
      {
       "a": [
        "more easy"
       ],
       "why": "easy — двусложное слово на -y: *easier*."
      }
     ],
     "other": "Слово кончается на согласную + y.",
     "retry": {
      "q": "This film is ___ (funny) than the book.",
      "answers": [
       "funnier"
      ],
      "why": "*funny*: согласная + y — y → i: *funnier*.",
      "wrong": [
       {
        "a": [
         "funnyer"
        ],
        "why": "Согласная + y — y меняется на i: funn*ier*."
       },
       {
        "a": [
         "more funny"
        ],
        "why": "funny — двусложное слово на -y: *funnier*."
       }
      ],
      "other": "Слово кончается на согласную + y."
     }
    },
    {
     "q": "The river is ___ (wide) here than in the town.",
     "answers": [
      "wider"
     ],
     "why": "*wide* кончается на -e — добавляем только -r: *wider*.",
     "wrong": [
      {
       "a": [
        "wideer"
       ],
       "why": "На -e добавляем только *-r*: wide*r*."
      },
      {
       "a": [
        "more wide"
       ],
       "why": "wide — короткое слово: *wider*, без more."
      }
     ],
     "other": "Слово уже кончается на -e.",
     "retry": {
      "q": "The new museum is ___ (large) than the old one.",
      "answers": [
       "larger"
      ],
      "why": "*large* кончается на -e — добавляем только -r: *larger*.",
      "wrong": [
       {
        "a": [
         "largeer"
        ],
        "why": "На -e добавляем только *-r*: large*r*."
       },
       {
        "a": [
         "more large"
        ],
        "why": "large — короткое слово: *larger*, без more."
       }
      ],
      "other": "Слово уже кончается на -e."
     }
    },
    {
     "q": "It was ___ (sad) film I've ever seen.",
     "answers": [
      "the saddest"
     ],
     "why": "*sad*: 1 гласная + 1 согласная — d удваивается, плюс the: *the saddest*.",
     "wrong": [
      {
       "a": [
        "the sadest",
        "sadest"
       ],
       "why": "На конце 1 гласная + 1 согласная — согласная удваивается: sa*dd*est."
      },
      {
       "a": [
        "saddest"
       ],
       "why": "Перед превосходной степенью нужен *the*: the saddest."
      },
      {
       "a": [
        "the most sad",
        "most sad"
       ],
       "why": "sad — короткое слово: *the saddest*."
      }
     ],
     "other": "Самый … из всех — нужен the. Посмотри на конец слова: a + d.",
     "retry": {
      "q": "It's ___ (thin) book on the shelf.",
      "answers": [
       "the thinnest"
      ],
      "why": "*thin*: 1 гласная + 1 согласная — n удваивается, плюс the: *the thinnest*.",
      "wrong": [
       {
        "a": [
         "the thinest",
         "thinest"
        ],
        "why": "На конце 1 гласная + 1 согласная — согласная удваивается: thi*nn*est."
       },
       {
        "a": [
         "thinnest"
        ],
        "why": "Перед превосходной степенью нужен *the*: the thinnest."
       },
       {
        "a": [
         "the most thin",
         "most thin"
        ],
        "why": "thin — короткое слово: *the thinnest*."
       }
      ],
      "other": "Самый … из всех — нужен the. Посмотри на конец слова: i + n."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Удваиваем, только если на конце *1 гласная + 1 согласная*. Две гласные или w на конце — без удвоения.",
   "items": [
    {
     "q": "В четырёх словах при -er согласная удваивается. В каком — нет?",
     "cards": [
      {
       "t": "cheap",
       "ok": true,
       "why": "*cheap*: две гласные (ea) — удвоения нет: cheaper. Это слово лишнее."
      },
      {
       "t": "big",
       "why": "big → bigger — удвоение."
      },
      {
       "t": "hot",
       "why": "hot → hotter — удвоение."
      },
      {
       "t": "sad",
       "why": "sad → sadder — удвоение."
      },
      {
       "t": "thin",
       "why": "thin → thinner — удвоение."
      }
     ],
     "why": "Удвоение — только после *одной* гласной: big → bigger. Две гласные (cheap, quiet) — без удвоения.",
     "retry": {
      "q": "В четырёх словах при -er согласная удваивается. В каком — нет?",
      "cards": [
       {
        "t": "slow",
        "ok": true,
        "why": "*slow*: w на конце не удваивается — slower. Это слово лишнее."
       },
       {
        "t": "red",
        "why": "red → redder — удвоение."
       },
       {
        "t": "wet",
        "why": "wet → wetter — удвоение."
       },
       {
        "t": "fit",
        "why": "fit → fitter — удвоение."
       },
       {
        "t": "big",
        "why": "big → bigger — удвоение."
       }
      ],
      "why": "Удвоение — после одной гласной: red → redder. *w* на конце не удваивается: slow → slower."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как правильно написать?",
   "hint": "Согласная + y → i. w и r на конце двусложных слов не удваиваются: narrower, cleverer.",
   "items": [
    {
     "q": "This is the ___ painting in the exhibition.",
     "opts": [
      {
       "t": "prettiest",
       "ok": true,
       "why": "*pretty*: согласная + y — y → i: the prettiest."
      },
      {
       "t": "prettyest",
       "why": "Согласная + y — y меняется на i: pretti*est*."
      },
      {
       "t": "pretiest",
       "why": "Буквы tt в слове pretty остаются: pre*tt*iest."
      }
     ],
     "retry": {
      "q": "It was the ___ day of my life!",
      "opts": [
       {
        "t": "happiest",
        "ok": true,
        "why": "*happy*: согласная + y — y → i: the happiest."
       },
       {
        "t": "happyest",
        "why": "Согласная + y — y меняется на i: happi*est*."
       },
       {
        "t": "hapiest",
        "why": "Буквы pp в слове happy остаются: ha*pp*iest."
       }
      ]
     }
    },
    {
     "q": "The streets in the old town are ___ than in the new town.",
     "opts": [
      {
       "t": "narrower",
       "ok": true,
       "why": "*narrow* — на -ow: просто + er, w не удваивается: narrower."
      },
      {
       "t": "narrowwer",
       "why": "*w* на конце не удваивается: narrow*er*."
      },
      {
       "t": "narrowest",
       "why": "Дальше *than* — сравниваем двоих: сравнительная степень *narrower*."
      }
     ],
     "retry": {
      "q": "The lake is ___ than the river here.",
      "opts": [
       {
        "t": "shallower",
        "ok": true,
        "why": "*shallow* — на -ow: просто + er, w не удваивается: shallower."
       },
       {
        "t": "shallowwer",
        "why": "*w* на конце не удваивается: shallow*er*."
       },
       {
        "t": "shallowest",
        "why": "Дальше *than* — сравниваем двоих: сравнительная степень *shallower*."
       }
      ]
     }
    },
    {
     "q": "Lucy is the ___ girl in our class.",
     "opts": [
      {
       "t": "cleverest",
       "ok": true,
       "why": "*clever* — на -er: просто + est, r не удваивается: the cleverest (можно и the most clever)."
      },
      {
       "t": "cleverrest",
       "why": "*r* в конце clever не удваивается: clever*est*."
      },
      {
       "t": "most cleverest",
       "why": "most и -est вместе не ставят: *the cleverest* или the most clever."
      }
     ],
     "retry": {
      "q": "He's the ___ boy in the class — he never talks!",
      "opts": [
       {
        "t": "quietest",
        "ok": true,
        "why": "*quiet*: две гласные (ie) — без удвоения: the quietest (можно и the most quiet)."
       },
       {
        "t": "quiettest",
        "why": "Перед t две гласные (ie) — удвоения нет: quiet*est*."
       },
       {
        "t": "most quietest",
        "why": "most и -est вместе не ставят: *the quietest* или the most quiet."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где удвоение?",
   "hint": "Удвоение — когда короткое слово кончается на 1 гласную + 1 согласную: hot → hotter. Две гласные, две согласные или y → i — без удвоения.",
   "items": [
    {
     "task": "Нажми на все слова, где при -er / -est *удвоилась* согласная.",
     "text": "Yesterday was the hottest day of the summer, so we went to the art museum. It was bigger and quieter than I thought. The saddest picture showed a thin old man. My sister liked the funnier ones.",
     "ok": [
      3,
      17,
      24
     ],
     "notes": {
      "3": "hot → ho*tt*est — удвоение.",
      "17": "big → bi*gg*er — удвоение.",
      "24": "sad → sa*dd*est — удвоение.",
      "19": "*quieter* — две гласные (ie), удвоения нет.",
      "35": "*funnier* — y → i; nn было уже в funny.",
      "28": "*thin* — само слово, а не форма с -er / -est."
     },
     "why": "Удвоение: hot → hottest, big → bigger, sad → saddest. quiet → quieter (две гласные), funny → funnier (y → i).",
     "retry": {
      "task": "Нажми на все слова, где при -er / -est *удвоилась* согласная.",
      "text": "The art club meets in the biggest room in the school. Today it's wetter and colder than yesterday, so everyone is inside. The busiest teacher is Mr Hall, and the nicest is Ms Green. The reddest painting is mine!",
      "ok": [
       6,
       13,
       35
      ],
      "notes": {
       "6": "big → bi*gg*est — удвоение.",
       "13": "wet → we*tt*er — удвоение.",
       "35": "red → re*dd*est — удвоение.",
       "15": "*colder* — две согласные (ld), удвоения нет.",
       "23": "*busiest* — y → i, удвоения нет.",
       "30": "*nicest* — на -e добавили только -st."
      },
      "why": "Удвоение: big → biggest, wet → wetter, red → reddest. cold → colder (две согласные), busy → busiest (y → i), nice → nicest (-e)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Конкурс рисунков",
   "hint": "-e → +r / +st; 1 гласная + 1 согласная → удвоение; согласная + y → i; r и w на конце не удваиваются.",
   "items": [
    {
     "names": [
      "Mia",
      "Sam"
     ],
     "scene": "Миа и Сэм смотрят работы на школьном конкурсе рисунков.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this picture! It's ___ than mine. I love the colours!",
       "opts": [
        {
         "t": "nicer",
         "ok": true,
         "why": "*nice* кончается на -e — только -r: nicer."
        },
        {
         "t": "niceer",
         "why": "На -e добавляем только *-r*: nice*r*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yours is good too. And it's ___ — the cat in it makes me laugh!",
       "opts": [
        {
         "t": "funnier",
         "ok": true,
         "why": "*funny*: согласная + y — y → i: funnier."
        },
        {
         "t": "funnyer",
         "why": "Согласная + y — y меняется на i: funn*ier*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Who painted the ___ picture in the hall?",
       "opts": [
        {
         "t": "biggest",
         "ok": true,
         "why": "*big*: 1 гласная + 1 согласная — удвоение: biggest."
        },
        {
         "t": "bigest",
         "why": "На конце 1 гласная + 1 согласная — g удваивается: bi*gg*est."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucy. She's the ___ girl in our class.",
       "opts": [
        {
         "t": "cleverest",
         "ok": true,
         "why": "*clever* — + est, r не удваивается: cleverest."
        },
        {
         "t": "cleverrest",
         "why": "*r* в конце clever не удваивается: clever*est*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And she's ___ than all of us — she says hello to everyone!",
       "opts": [
        {
         "t": "friendlier",
         "ok": true,
         "why": "*friendly*: согласная + y — y → i: friendlier (можно и more friendly)."
        },
        {
         "t": "friendlyer",
         "why": "Согласная + y — y меняется на i: friendl*ier*."
        }
       ]
      }
     ],
     "why": "nice → nicer, funny → funnier, big → biggest, clever → cleverest, friendly → friendlier.",
     "retry": {
      "names": [
       "Leo",
       "Anna"
      ],
      "scene": "Лео и Анна выбирают, в какой музей пойти в субботу.",
      "lines": [
       {
        "who": 0,
        "t": "The science museum is always ___ than the art museum.",
        "opts": [
         {
          "t": "busier",
          "ok": true,
          "why": "*busy*: согласная + y — y → i: busier."
         },
         {
          "t": "busyer",
          "why": "Согласная + y — y меняется на i: bus*ier*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, the art museum is ___. I like quiet places.",
        "opts": [
         {
          "t": "quieter",
          "ok": true,
          "why": "*quiet*: две гласные (ie) — без удвоения: quieter."
         },
         {
          "t": "quietter",
          "why": "Перед t две гласные (ie) — удвоения нет: quiet*er*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's also ___ to our house.",
        "opts": [
         {
          "t": "closer",
          "ok": true,
          "why": "*close* кончается на -e — только -r: closer."
         },
         {
          "t": "closeer",
          "why": "На -e добавляем только *-r*: close*r*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And it has the ___ café in town!",
        "opts": [
         {
          "t": "nicest",
          "ok": true,
          "why": "*nice* кончается на -e — только -st: nicest."
         },
         {
          "t": "niceest",
          "why": "На -e добавляем только *-st*: nice*st*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the tickets are the ___ in the city. Let's go there!",
        "opts": [
         {
          "t": "cheapest",
          "ok": true,
          "why": "*cheap*: две гласные (ea) — без удвоения: cheapest."
         },
         {
          "t": "cheappest",
          "why": "Перед p две гласные (ea) — удвоения нет: cheap*est*."
         }
        ]
       }
      ],
      "why": "busy → busier, quiet → quieter, close → closer, nice → nicest, cheap → cheapest."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ищи слово на -er / -est и проверь написание: удвоение, -e, y → i.",
   "items": [
    {
     "s": "Today is hoter than yesterday.",
     "bad": 2,
     "fix": [
      "hotter"
     ],
     "why": "*hot*: 1 гласная + 1 согласная — удвоение: ho*tt*er.",
     "pick": {
      "3": "*than* на месте. Ошибка в написании слова перед ним."
     },
     "retry": {
      "s": "The second book was thiner than the first.",
      "bad": 4,
      "fix": [
       "thinner"
      ],
      "why": "*thin*: 1 гласная + 1 согласная — удвоение: thi*nn*er.",
      "pick": {
       "5": "*than* на месте. Ошибка в написании слова перед ним."
      }
     }
    },
    {
     "s": "This poem is easyer to learn than that one.",
     "bad": 3,
     "fix": [
      "easier"
     ],
     "why": "*easy*: согласная + y — y → i: eas*ier*.",
     "pick": {
      "6": "*than* на месте. Ошибка в написании слова раньше."
     },
     "retry": {
      "s": "Your joke was funnyer than mine.",
      "bad": 3,
      "fix": [
       "funnier"
      ],
      "why": "*funny*: согласная + y — y → i: funn*ier*.",
      "pick": {
       "4": "*than* на месте. Ошибка в написании слова перед ним."
      }
     }
    },
    {
     "s": "The new bridge is wideer than the old one.",
     "bad": 4,
     "fix": [
      "wider"
     ],
     "why": "*wide* кончается на -e — добавляем только -r: wide*r*.",
     "pick": {
      "5": "*than* на месте. Ошибка в написании слова перед ним."
     },
     "retry": {
      "s": "Our new house is largeer than the old one.",
      "bad": 4,
      "fix": [
       "larger"
      ],
      "why": "*large* кончается на -e — добавляем только -r: large*r*.",
      "pick": {
       "5": "*than* на месте. Ошибка в написании слова перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи другим способом",
   "hint": "У clever, quiet, friendly, simple, narrow, gentle, cruel, shallow, stupid два способа: *-er / -est* или *more / most*. Вместе — никогда.",
   "items": [
    {
     "src": "Kate is cleverer than Ben.",
     "task": "Скажи то же с *more*.",
     "answers": [
      "Kate is more clever than Ben."
     ],
     "why": "У clever два способа: cleverer = *more clever*.",
     "wrong": [
      {
       "a": [
        "Kate is more cleverer than Ben."
       ],
       "why": "more и -er вместе не ставят: *more clever* или cleverer."
      }
     ],
     "other": "Схема: Kate is + more clever + than Ben.",
     "retry": {
      "src": "Our street is narrower than yours.",
      "task": "Скажи то же с *more*.",
      "answers": [
       "Our street is more narrow than yours."
      ],
      "why": "У narrow два способа: narrower = *more narrow*.",
      "wrong": [
       {
        "a": [
         "Our street is more narrower than yours."
        ],
        "why": "more и -er вместе не ставят: *more narrow* или narrower."
       }
      ],
      "other": "Схема: Our street is + more narrow + than yours."
     }
    },
    {
     "src": "This is the simplest poem in the book.",
     "task": "Скажи то же с *most*.",
     "answers": [
      "This is the most simple poem in the book."
     ],
     "why": "У simple два способа: the simplest = *the most simple*.",
     "wrong": [
      {
       "a": [
        "This is the most simplest poem in the book."
       ],
       "why": "most и -est вместе не ставят: *the most simple* или the simplest."
      },
      {
       "a": [
        "This is most simple poem in the book."
       ],
       "why": "Перед превосходной степенью нужен *the*: the most simple."
      }
     ],
     "other": "Схема: This is + the most simple poem + in the book.",
     "retry": {
      "src": "She is the friendliest girl in our class.",
      "task": "Скажи то же с *most*.",
      "answers": [
       "She is the most friendly girl in our class."
      ],
      "why": "У friendly два способа: the friendliest = *the most friendly*.",
      "wrong": [
       {
        "a": [
         "She is the most friendliest girl in our class."
        ],
        "why": "most и -est вместе не ставят: *the most friendly* или the friendliest."
       },
       {
        "a": [
         "She is most friendly girl in our class."
        ],
        "why": "Перед превосходной степенью нужен *the*: the most friendly."
       }
      ],
      "other": "Схема: She is + the most friendly girl + in our class."
     }
    },
    {
     "src": "My little brother is more quiet than me.",
     "task": "Скажи то же с *-er*.",
     "answers": [
      "My little brother is quieter than me."
     ],
     "why": "У quiet два способа: more quiet = *quieter*. Две гласные (ie) — без удвоения.",
     "wrong": [
      {
       "a": [
        "My little brother is quietter than me."
       ],
       "why": "Перед t две гласные (ie) — удвоения нет: quiet*er*."
      },
      {
       "a": [
        "My little brother is more quieter than me."
       ],
       "why": "more и -er вместе не ставят: просто *quieter*."
      }
     ],
     "other": "Схема: My little brother is + quieter + than me.",
     "retry": {
      "src": "This village is more friendly than the city.",
      "task": "Скажи то же с *-er*.",
      "answers": [
       "This village is friendlier than the city."
      ],
      "why": "У friendly два способа: more friendly = *friendlier* (y → i).",
      "wrong": [
       {
        "a": [
         "This village is friendlyer than the city."
        ],
        "why": "Согласная + y — y меняется на i: friendl*ier*."
       },
       {
        "a": [
         "This village is more friendlier than the city."
        ],
        "why": "more и -er вместе не ставят: просто *friendlier*."
       }
      ],
      "other": "Схема: This village is + friendlier + than the city."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь написание (удвоение, -e, y → i). У clever, quiet, friendly, narrow… верны оба способа.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "This picture is prettier than that one.",
       "ok": true,
       "why": "Всё верно: pretty → prettier (y → i).",
       "brief": "y → i — верно."
      },
      {
       "s": "Our town is biger than yours.",
       "ok": false,
       "why": "big → bi*gg*er: 1 гласная + 1 согласная — удвоение.",
       "brief": "Нужно bigger."
      },
      {
       "s": "Lucy is the most friendly person I know.",
       "ok": true,
       "why": "Всё верно: у friendly два способа — the most friendly = the friendliest.",
       "brief": "Можно и the friendliest."
      },
      {
       "s": "The music was more loud than yesterday.",
       "ok": false,
       "why": "loud — короткое слово, у него только -er: *louder*.",
       "brief": "Нужно louder."
      },
      {
       "s": "Ben is cleverer than his brother.",
       "ok": true,
       "why": "Всё верно: clever → cleverer (можно и more clever).",
       "brief": "Можно и more clever."
      },
      {
       "s": "It was the hapiest day of my life.",
       "ok": false,
       "why": "Буквы pp в happy остаются: ha*pp*iest.",
       "brief": "Нужно happiest."
      }
     ],
     "why": "Удвоение после 1 гласной + 1 согласной, -e → +r / +st, y → i. У clever, friendly, quiet… — два способа.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Today is hotter than yesterday.",
        "ok": true,
        "why": "Всё верно: hot → hotter (удвоение).",
        "brief": "Удвоение — верно."
       },
       {
        "s": "This test is easyer than the last one.",
        "ok": false,
        "why": "Согласная + y — y меняется на i: *easier*.",
        "brief": "Нужно easier."
       },
       {
        "s": "My sister is quieter than me.",
        "ok": true,
        "why": "Всё верно: quiet → quieter (можно и more quiet).",
        "brief": "Можно и more quiet."
       },
       {
        "s": "Your room is more narrow than mine.",
        "ok": true,
        "why": "Всё верно: у narrow два способа — more narrow = narrower.",
        "brief": "Можно и narrower."
       },
       {
        "s": "The weather is more cold today.",
        "ok": false,
        "why": "cold — короткое слово, у него только -er: *colder*.",
        "brief": "Нужно colder."
       },
       {
        "s": "It's the bigest painting in the gallery.",
        "ok": false,
        "why": "big → bi*gg*est: удвоение.",
        "brief": "Нужно biggest."
       }
      ],
      "why": "Удвоение после 1 гласной + 1 согласной, -e → +r / +st, y → i. У clever, friendly, quiet… — два способа."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Выбери правильно написанное слово: одно слово лишнее — с ошибкой в написании.",
   "items": [
    {
     "ru": "Это самая смешная книга, которую я читал.",
     "words": [
      "this",
      "is",
      "the",
      "funniest",
      "book",
      "I've",
      "ever",
      "read"
     ],
     "extra": [
      "funnyest"
     ],
     "answer": "This is the funniest book I've ever read.",
     "why": "«Самая смешная» — *the funniest*: y → i.",
     "wrong": [
      {
       "a": "This is the funniest book I've read ever.",
       "why": "*ever* стоит перед read: I've ever read."
      }
     ],
     "extraWhy": {
      "funnyest": "Согласная + y — y меняется на i: *funniest*."
     },
     "other": "Начни с This is the funniest book, потом I've ever read.",
     "retry": {
      "ru": "Сегодня самый жаркий день в году.",
      "words": [
       "today",
       "is",
       "the",
       "hottest",
       "day",
       "of",
       "the",
       "year"
      ],
      "extra": [
       "hotest"
      ],
      "answer": "Today is the hottest day of the year.",
      "why": "«Самый жаркий» — *the hottest*: t удваивается.",
      "wrong": [
       {
        "a": "Today is the hottest of the year day.",
        "why": "Сначала *the hottest day*, потом of the year."
       }
      ],
      "extraWhy": {
       "hotest": "hot: 1 гласная + 1 согласная — удвоение: *hottest*."
      },
      "other": "Начни с Today is the hottest day, потом of the year."
     }
    },
    {
     "ru": "Новая галерея больше старой.",
     "words": [
      "the",
      "new",
      "gallery",
      "is",
      "bigger",
      "than",
      "the",
      "old",
      "one"
     ],
     "extra": [
      "biger"
     ],
     "answer": "The new gallery is bigger than the old one.",
     "why": "«Больше, чем» — *bigger than*: g удваивается.",
     "wrong": [
      {
       "a": "The old gallery is bigger than the new one.",
       "why": "Так получится «старая галерея больше». По условию больше *новая*: The new gallery is bigger …"
      }
     ],
     "extraWhy": {
      "biger": "big: 1 гласная + 1 согласная — удвоение: *bigger*."
     },
     "other": "Начни с The new gallery is, потом bigger than the old one.",
     "retry": {
      "ru": "Это упражнение легче, чем то.",
      "words": [
       "this",
       "exercise",
       "is",
       "easier",
       "than",
       "that",
       "one"
      ],
      "extra": [
       "easyer"
      ],
      "answer": "This exercise is easier than that one.",
      "why": "«Легче, чем» — *easier than*: y → i.",
      "wrong": [
       {
        "a": "That exercise is easier than this one.",
        "why": "Так получится «то упражнение легче». По условию легче *это*: This exercise is easier …"
       }
      ],
      "extraWhy": {
       "easyer": "Согласная + y — y меняется на i: *easier*."
      },
      "other": "Начни с This exercise is, потом easier than that one."
     }
    }
   ]
  }
 ]
};
