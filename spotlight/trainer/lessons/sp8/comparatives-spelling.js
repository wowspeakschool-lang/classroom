/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-comparatives-spelling",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Comparatives & Superlatives",
 "title": "Comparatives & Superlatives: bigger, nicer, happier, cleverer / more clever",
 "memo": {
  "rule": "Когда добавляем *-er / -est*, у некоторых слов меняется написание. А несколько слов можно сравнивать *двумя способами* — оба верны.",
  "table": {
   "head": [
    "Слово кончается на…",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "{b:-e}\n(nice, large)",
     "добавляем только\n{o:-r} / {o:-st}",
     "nice{o:r}, the nice{o:st}\nмилее, самый милый"
    ],
    [
     "одна гласная +\nсогласная\n(big, hot, thin)",
     "удваиваем\nсогласную",
     "bi{o:gg}er, the bi{o:gg}est\nбольше, самый большой"
    ],
    [
     "согласная + {b:y}\n(easy, funny)",
     "y → {o:i}",
     "funn{o:i}er, the funn{o:i}est\nсмешнее, самый смешной"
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
      "gentle — мягкий",
      "gentle{o:r}",
      "{o:more} gentle"
     ],
     [
      "narrow — узкий",
      "narrow{o:er}",
      "{o:more} narrow"
     ],
     [
      "simple — простой",
      "simple{o:r}",
      "{o:more} simple"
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
    "bad": "happyer",
    "good": "happier",
    "why": "Согласная + y → *i*: happ*i*er."
   },
   {
    "bad": "the niceest",
    "good": "the nicest",
    "why": "e уже есть — добавляем только *-st*."
   }
  ],
  "remember": "Удваиваем, только если перед последней согласной *одна* гласная: big → bi{o:gg}er, но cheap → cheaper (две гласные), old → older (две согласные).",
  "note": "Так же и «самый»: the cleverest или the most clever, the friendliest или the most friendly. Двумя способами сравнивают и shallow (мелкий).",
  "examples": [
   {
    "en": "My brother is bigger than me.",
    "ru": "Мой брат крупнее меня."
   },
   {
    "en": "This test is easier than the last one.",
    "ru": "Этот тест легче, чем прошлый."
   },
   {
    "en": "Ben is the funniest boy in our class.",
    "ru": "Бен — самый смешной мальчик в нашем классе."
   },
   {
    "en": "Lucy is friendlier (more friendly) than her sister.",
    "ru": "Люси дружелюбнее своей сестры."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Как пишется -er?",
   "hint": "Кончается на -e — добавь только -r. Одна гласная + одна согласная — удвой согласную. Согласная + y — y меняем на i.",
   "items": [
    {
     "cols": [
      "удваиваем: big → bigger",
      "-e: + r / + st",
      "y → i: easy → easier"
     ],
     "why": "bigger, hotter, thinner — удвоение; nicer, ruder, larger — только -r; funnier, lazier, curlier — y → i.",
     "cards": [
      {
       "t": "big",
       "c": 0,
       "why": "*big* → *bigger*: одна гласная + одна согласная — удваиваем."
      },
      {
       "t": "hot",
       "c": 0,
       "why": "*hot* → *hotter*: одна гласная + одна согласная — удваиваем."
      },
      {
       "t": "thin",
       "c": 0,
       "why": "*thin* → *thinner*: одна гласная + одна согласная — удваиваем."
      },
      {
       "t": "nice",
       "c": 1,
       "why": "*nice* → *nicer*: e уже есть — добавляем только -r."
      },
      {
       "t": "rude",
       "c": 1,
       "why": "*rude* → *ruder*: e уже есть — добавляем только -r."
      },
      {
       "t": "large",
       "c": 1,
       "why": "*large* → *larger*: e уже есть — добавляем только -r."
      },
      {
       "t": "funny",
       "c": 2,
       "why": "*funny* → *funnier*: согласная + y — меняем y на i."
      },
      {
       "t": "lazy",
       "c": 2,
       "why": "*lazy* → *lazier*: согласная + y — меняем y на i."
      },
      {
       "t": "curly",
       "c": 2,
       "why": "*curly* → *curlier*: согласная + y — меняем y на i."
      }
     ],
     "retry": {
      "cols": [
       "удваиваем: big → bigger",
       "-e: + r / + st",
       "y → i: easy → easier"
      ],
      "why": "sadder, wetter, fitter — удвоение; braver, wider, safer — только -r; easier, busier, noisier — y → i.",
      "cards": [
       {
        "t": "sad",
        "c": 0,
        "why": "*sad* → *sadder*: одна гласная + одна согласная — удваиваем."
       },
       {
        "t": "wet",
        "c": 0,
        "why": "*wet* → *wetter*: одна гласная + одна согласная — удваиваем."
       },
       {
        "t": "fit",
        "c": 0,
        "why": "*fit* → *fitter*: одна гласная + одна согласная — удваиваем."
       },
       {
        "t": "brave",
        "c": 1,
        "why": "*brave* → *braver*: e уже есть — добавляем только -r."
       },
       {
        "t": "wide",
        "c": 1,
        "why": "*wide* → *wider*: e уже есть — добавляем только -r."
       },
       {
        "t": "safe",
        "c": 1,
        "why": "*safe* → *safer*: e уже есть — добавляем только -r."
       },
       {
        "t": "easy",
        "c": 2,
        "why": "*easy* → *easier*: согласная + y — меняем y на i."
       },
       {
        "t": "busy",
        "c": 2,
        "why": "*busy* → *busier*: согласная + y — меняем y на i."
       },
       {
        "t": "noisy",
        "c": 2,
        "why": "*noisy* → *noisier*: согласная + y — меняем y на i."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери, как правильно",
   "hint": "thin → thinner (удвоение), safe → safer (только -r), easy → easier (y → i). Короткие слова — без more.",
   "items": [
    {
     "q": "This summer is ___ than last summer.",
     "opts": [
      {
       "t": "hotter",
       "ok": true,
       "why": "hot: одна гласная + одна согласная — удваиваем: *hotter*."
      },
      {
       "t": "hoter",
       "why": "Забыли удвоить t: одна гласная + одна согласная → *hotter*."
      },
      {
       "t": "more hot",
       "why": "hot — короткое слово, с more не сравнивают: *hotter*."
      }
     ],
     "retry": {
      "q": "Your bag is ___ than mine.",
      "opts": [
       {
        "t": "bigger",
        "ok": true,
        "why": "big: одна гласная + одна согласная — удваиваем: *bigger*."
       },
       {
        "t": "biger",
        "why": "Забыли удвоить g: одна гласная + одна согласная → *bigger*."
       },
       {
        "t": "more big",
        "why": "big — короткое слово, с more не сравнивают: *bigger*."
       }
      ]
     }
    },
    {
     "q": "Our cat is the ___ cat in the world! It sleeps all day.",
     "opts": [
      {
       "t": "laziest",
       "ok": true,
       "why": "lazy: согласная + y → i: *laziest*."
      },
      {
       "t": "lazyest",
       "why": "y после согласной меняем на i: *laziest*."
      },
      {
       "t": "lazest",
       "why": "y не выбрасываем, а меняем на i: *laziest*."
      }
     ],
     "retry": {
      "q": "Ben is the ___ boy in our class. He makes everyone laugh.",
      "opts": [
       {
        "t": "funniest",
        "ok": true,
        "why": "funny: согласная + y → i: *funniest*."
       },
       {
        "t": "funnyest",
        "why": "y после согласной меняем на i: *funniest*."
       },
       {
        "t": "funnest",
        "why": "y не выбрасываем, а меняем на i: *funniest*."
       }
      ]
     }
    },
    {
     "q": "Our new house is ___ than the old one.",
     "opts": [
      {
       "t": "larger",
       "ok": true,
       "why": "large кончается на -e — добавляем только -r: *larger*."
      },
      {
       "t": "largeer",
       "why": "e уже есть — второе e не нужно: *larger*."
      },
      {
       "t": "more large",
       "why": "large — короткое слово, с more не сравнивают: *larger*."
      }
     ],
     "retry": {
      "q": "This road is ___ than the road in our village.",
      "opts": [
       {
        "t": "wider",
        "ok": true,
        "why": "wide кончается на -e — добавляем только -r: *wider*."
       },
       {
        "t": "wideer",
        "why": "e уже есть — второе e не нужно: *wider*."
       },
       {
        "t": "more wide",
        "why": "wide — короткое слово, с more не сравнивают: *wider*."
       }
      ]
     }
    },
    {
     "q": "Какое слово можно сравнивать двумя способами?",
     "opts": [
      {
       "t": "clever: cleverer / more clever",
       "ok": true,
       "why": "*clever* — одно из особых слов: верно и cleverer, и more clever."
      },
      {
       "t": "big: bigger / more big",
       "why": "big — короткое слово, только *bigger*. more big — ошибка."
      },
      {
       "t": "happy: happier / more happy",
       "why": "Для happy правильно *happier*. Два способа — у clever, quiet, friendly, gentle, narrow, simple."
      }
     ],
     "retry": {
      "q": "Какое слово можно сравнивать двумя способами?",
      "opts": [
       {
        "t": "quiet: quieter / more quiet",
        "ok": true,
        "why": "*quiet* — одно из особых слов: верно и quieter, и more quiet."
       },
       {
        "t": "nice: nicer / more nice",
        "why": "nice — короткое слово, только *nicer*. more nice — ошибка."
       },
       {
        "t": "hot: hotter / more hot",
        "why": "hot — короткое слово, только *hotter*. more hot — ошибка."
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
   "hint": "-e → + r / st; одна гласная + одна согласная → удвой; согласная + y → i. clever, quiet, friendly, gentle, narrow, simple — двумя способами.",
   "items": [
    {
     "q": "My hair is ___ (curly) than my mum's.",
     "answers": [
      "curlier"
     ],
     "why": "curly: согласная + y → i: *curlier*.",
     "wrong": [
      {
       "a": [
        "curlyer"
       ],
       "why": "y после согласной меняем на i: *curlier*."
      },
      {
       "a": [
        "more curly",
        "curliest"
       ],
       "why": "Сравниваем двоих (than): *curlier*."
      }
     ],
     "other": "curly → curl + i + er.",
     "retry": {
      "q": "This test is ___ (easy) than the last one.",
      "answers": [
       "easier"
      ],
      "why": "easy: согласная + y → i: *easier*.",
      "wrong": [
       {
        "a": [
         "easyer"
        ],
        "why": "y после согласной меняем на i: *easier*."
       },
       {
        "a": [
         "more easy",
         "easiest"
        ],
        "why": "Сравниваем двоих (than): *easier*."
       }
      ],
      "other": "easy → eas + i + er."
     }
    },
    {
     "q": "It's the ___ (sad) song on the album.",
     "answers": [
      "saddest"
     ],
     "why": "sad: одна гласная + одна согласная — удваиваем: the *saddest*.",
     "wrong": [
      {
       "a": [
        "sadest"
       ],
       "why": "Забыли удвоить d: *saddest*."
      },
      {
       "a": [
        "sadder",
        "most sad"
       ],
       "why": "После the — «самый»: *saddest*."
      }
     ],
     "other": "sad → sa + dd + est.",
     "retry": {
      "q": "July is the ___ (hot) month of the year.",
      "answers": [
       "hottest"
      ],
      "why": "hot: одна гласная + одна согласная — удваиваем: the *hottest*.",
      "wrong": [
       {
        "a": [
         "hotest"
        ],
        "why": "Забыли удвоить t: *hottest*."
       },
       {
        "a": [
         "hotter",
         "most hot"
        ],
        "why": "После the — «самый»: *hottest*."
       }
      ],
      "other": "hot → ho + tt + est."
     }
    },
    {
     "q": "My new teacher is ___ (nice) than my old one.",
     "answers": [
      "nicer"
     ],
     "why": "nice кончается на -e — добавляем только -r: *nicer*.",
     "wrong": [
      {
       "a": [
        "niceer",
        "nicier"
       ],
       "why": "e уже есть — добавляем только -r: *nicer*."
      },
      {
       "a": [
        "more nice",
        "nicest"
       ],
       "why": "Сравниваем двоих (than): *nicer*."
      }
     ],
     "other": "nice → nice + r.",
     "retry": {
      "q": "Our neighbour's puppy is the ___ (cute) dog in the street.",
      "answers": [
       "cutest"
      ],
      "why": "cute кончается на -e — добавляем только -st: the *cutest*.",
      "wrong": [
       {
        "a": [
         "cuteest",
         "cutiest"
        ],
        "why": "e уже есть — добавляем только -st: *cutest*."
       },
       {
        "a": [
         "cuter",
         "most cute"
        ],
        "why": "После the — «самый»: *cutest*."
       }
      ],
      "other": "cute → cute + st."
     }
    },
    {
     "q": "Lucy is ___ (friendly) than her brother.",
     "answers": [
      "friendlier",
      "more friendly"
     ],
     "why": "friendly — особое слово: *friendlier* или *more friendly*, оба верны.",
     "wrong": [
      {
       "a": [
        "friendlyer"
       ],
       "why": "y после согласной меняем на i: *friendlier* (или more friendly)."
      },
      {
       "a": [
        "friendliest",
        "most friendly"
       ],
       "why": "Сравниваем двоих (than): *friendlier* или *more friendly*."
      }
     ],
     "other": "friendlier или more friendly.",
     "retry": {
      "q": "Our village is ___ (quiet) than the city.",
      "answers": [
       "quieter",
       "more quiet"
      ],
      "why": "quiet — особое слово: *quieter* или *more quiet*, оба верны.",
      "wrong": [
       {
        "a": [
         "quiter",
         "quietter"
        ],
        "why": "quiet + er, ничего не удваиваем и не теряем: *quieter* (или more quiet)."
       },
       {
        "a": [
         "quietest",
         "most quiet"
        ],
        "why": "Сравниваем двоих (than): *quieter* или *more quiet*."
       }
      ],
      "other": "quieter или more quiet."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Удваиваем, только если перед последней согласной одна гласная. y → i — только после согласной.",
   "items": [
    {
     "q": "В трёх словах при -er согласная удваивается. В каком — нет?",
     "why": "big, hot, thin — одна гласная + одна согласная: bigger, hotter, thinner. cheap — две гласные: cheaper.",
     "cards": [
      {
       "t": "big",
       "why": "Подходит: *bigger* — удваиваем g."
      },
      {
       "t": "hot",
       "why": "Подходит: *hotter* — удваиваем t."
      },
      {
       "t": "thin",
       "why": "Подходит: *thinner* — удваиваем n."
      },
      {
       "t": "cheap",
       "ok": true,
       "why": "В cheap две гласные (ea) — не удваиваем: *cheaper*."
      }
     ],
     "retry": {
      "q": "В трёх словах при -er буква y меняется на i. В каком — нет?",
      "why": "happy, busy, heavy — согласная + y: happier, busier, heavier. В grey перед y гласная: greyer.",
      "cards": [
       {
        "t": "happy",
        "why": "Подходит: *happier* — y → i."
       },
       {
        "t": "busy",
        "why": "Подходит: *busier* — y → i."
       },
       {
        "t": "heavy",
        "why": "Подходит: *heavier* — y → i."
       },
       {
        "t": "grey",
        "ok": true,
        "why": "В grey перед y гласная e — y не меняем: *greyer*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Семейные фото",
   "hint": "Одна гласная + одна согласная — удвой; на -e — только -r / -st; согласная + y — y → i. friendly и quiet можно сравнивать двумя способами.",
   "items": [
    {
     "names": [
      "Zoe",
      "Max"
     ],
     "scene": "Зои показывает Максу фотографии родственников.",
     "lines": [
      {
       "who": 0,
       "t": "This is my cousin Tim. He's much ___ than me now!",
       "opts": [
        {
         "t": "bigger",
         "ok": true,
         "why": "big: одна гласная + одна согласная — удваиваем: *bigger*."
        },
        {
         "t": "biger",
         "why": "Забыли удвоить g: *bigger*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! And this girl has got the ___ hair in the photo!",
       "opts": [
        {
         "t": "curliest",
         "ok": true,
         "why": "curly: согласная + y → i: *curliest*."
        },
        {
         "t": "curlyest",
         "why": "y после согласной меняем на i: *curliest*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's Anna. She's the ___ person in our family. She always makes us laugh.",
       "opts": [
        {
         "t": "funniest",
         "ok": true,
         "why": "funny: согласная + y → i: *funniest*."
        },
        {
         "t": "funnyest",
         "why": "y после согласной меняем на i: *funniest*."
        },
        {
         "t": "funnest",
         "why": "y не выбрасываем, а меняем на i: *funniest*."
        }
       ]
      },
      {
       "who": 1,
       "t": "She looks ___ than your other cousins.",
       "opts": [
        {
         "t": "friendlier",
         "ok": true,
         "why": "friendly → *friendlier* (можно и more friendly)."
        },
        {
         "t": "friendlyer",
         "why": "y после согласной меняем на i: *friendlier* (или more friendly)."
        }
       ]
      },
      {
       "who": 0,
       "t": "She is! They live in Spain. It's much ___ there than here.",
       "opts": [
        {
         "t": "hotter",
         "ok": true,
         "why": "hot: одна гласная + одна согласная — удваиваем: *hotter*."
        },
        {
         "t": "hoter",
         "why": "Забыли удвоить t: *hotter*."
        }
       ]
      }
     ],
     "why": "bigger, hotter — удвоение; curliest, funniest, friendlier — y → i.",
     "retry": {
      "names": [
       "Ella",
       "Liam"
      ],
      "scene": "Элла рассказывает Лиаму о новом щенке.",
      "lines": [
       {
        "who": 0,
        "t": "Meet Buddy, my new puppy! He's ___ than our old dog.",
        "opts": [
         {
          "t": "cuter",
          "ok": true,
          "why": "cute кончается на -e — добавляем только -r: *cuter*."
         },
         {
          "t": "cuteer",
          "why": "e уже есть — добавляем только -r: *cuter*."
         }
        ]
       },
       {
        "who": 1,
        "t": "He's lovely! But I think he's the ___ dog in the street.",
        "opts": [
         {
          "t": "noisiest",
          "ok": true,
          "why": "noisy: согласная + y → i: *noisiest*."
         },
         {
          "t": "noisyest",
          "why": "y после согласной меняем на i: *noisiest*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha, yes! But he's ___ at night. He sleeps on my bed.",
        "opts": [
         {
          "t": "quieter",
          "ok": true,
          "why": "quiet → *quieter* (можно и more quiet)."
         },
         {
          "t": "quiter",
          "why": "quiet + er — буквы не теряем: *quieter* (или more quiet)."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is he ___ than your cat?",
        "opts": [
         {
          "t": "bigger",
          "ok": true,
          "why": "big: одна гласная + одна согласная — удваиваем: *bigger*."
         },
         {
          "t": "biger",
          "why": "Забыли удвоить g: *bigger*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Not yet. But he's definitely ___ than her!",
        "opts": [
         {
          "t": "happier",
          "ok": true,
          "why": "happy: согласная + y → i: *happier*."
         },
         {
          "t": "happyer",
          "why": "y после согласной меняем на i: *happier*."
         }
        ]
       }
      ],
      "why": "cuter — только -r; bigger — удвоение; noisiest, happier — y → i; quieter — особое слово (можно more quiet)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сравни",
   "hint": "Двое — форма на -er + than, «самый» — the -est. Не забудь про написание: удвоение, -e, y → i.",
   "items": [
    {
     "src": "This box is heavy. That box is very, very heavy. (that box / heavy / this box)",
     "task": "Напиши одно предложение со сравнением.",
     "answers": [
      "That box is heavier than this box.",
      "That box is heavier than this one."
     ],
     "why": "heavy: согласная + y → i: That box is *heavier than* this box.",
     "wrong": [
      {
       "a": [
        "That box is heavyer than this box.",
        "That box is heavyer than this one."
       ],
       "why": "y после согласной меняем на i: *heavier*."
      },
      {
       "a": [
        "That box is more heavy than this box."
       ],
       "why": "heavy сравнивают с -er: *heavier*."
      }
     ],
     "other": "Схема: That box is + heavier + than + this box.",
     "retry": {
      "src": "Ann's room is very tidy. My room is a bit messy. (Ann's room / tidy / my room)",
      "task": "Напиши одно предложение со сравнением.",
      "answers": [
       "Ann's room is tidier than my room.",
       "Ann's room is tidier than mine."
      ],
      "why": "tidy: согласная + y → i: Ann's room is *tidier than* my room.",
      "wrong": [
       {
        "a": [
         "Ann's room is tidyer than my room.",
         "Ann's room is tidyer than mine."
        ],
        "why": "y после согласной меняем на i: *tidier*."
       },
       {
        "a": [
         "Ann's room is more tidy than my room."
        ],
        "why": "tidy сравнивают с -er: *tidier*."
       }
      ],
      "other": "Схема: Ann's room is + tidier + than + my room."
     }
    },
    {
     "src": "Monday was hot. Tuesday was very hot. (Tuesday / hot / Monday)",
     "task": "Напиши одно предложение со сравнением.",
     "answers": [
      "Tuesday was hotter than Monday."
     ],
     "why": "hot: удваиваем t: Tuesday was *hotter than* Monday.",
     "wrong": [
      {
       "a": [
        "Tuesday was hoter than Monday."
       ],
       "why": "Забыли удвоить t: *hotter*."
      },
      {
       "a": [
        "Tuesday was more hot than Monday."
       ],
       "why": "hot — короткое слово: *hotter*."
      }
     ],
     "other": "Схема: Tuesday was + hotter + than + Monday.",
     "retry": {
      "src": "My old phone was big. My new phone is very big. (my new phone / big / my old phone)",
      "task": "Напиши одно предложение со сравнением.",
      "answers": [
       "My new phone is bigger than my old phone.",
       "My new phone is bigger than my old one."
      ],
      "why": "big: удваиваем g: My new phone is *bigger than* my old phone.",
      "wrong": [
       {
        "a": [
         "My new phone is biger than my old phone.",
         "My new phone is biger than my old one."
        ],
        "why": "Забыли удвоить g: *bigger*."
       },
       {
        "a": [
         "My new phone is more big than my old phone."
        ],
        "why": "big — короткое слово: *bigger*."
       }
      ],
      "other": "Схема: My new phone is + bigger + than + my old phone."
     }
    },
    {
     "src": "Mia hardly ever speaks in class. (Mia / quiet / girl / in our class)",
     "task": "Напиши, кто самый.",
     "answers": [
      "Mia is the quietest girl in our class.",
      "Mia is the most quiet girl in our class."
     ],
     "why": "quiet — особое слово: *the quietest* или *the most quiet*.",
     "wrong": [
      {
       "a": [
        "Mia is the quitest girl in our class.",
        "Mia is the quiettest girl in our class."
       ],
       "why": "quiet + est — ничего не удваиваем и не теряем: *quietest*."
      },
      {
       "a": [
        "Mia is quietest girl in our class."
       ],
       "why": "Перед «самым» нужно *the*: the quietest."
      }
     ],
     "other": "Схема: Mia is + the quietest + girl + in our class.",
     "retry": {
      "src": "Sam always gets top marks. (Sam / clever / student / in our group)",
      "task": "Напиши, кто самый.",
      "answers": [
       "Sam is the cleverest student in our group.",
       "Sam is the most clever student in our group."
      ],
      "why": "clever — особое слово: *the cleverest* или *the most clever*.",
      "wrong": [
       {
        "a": [
         "Sam is the cleverrest student in our group."
        ],
        "why": "clever + est — ничего не удваиваем: *cleverest*."
       },
       {
        "a": [
         "Sam is cleverest student in our group."
        ],
        "why": "Перед «самым» нужно *the*: the cleverest."
       }
      ],
      "other": "Схема: Sam is + the cleverest + student + in our group."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в написании",
   "hint": "Проверь каждое слово на -er / -est: нужно ли удвоение, нет ли лишнего e, поменяли ли y на i.",
   "items": [
    {
     "text": "My best friend Jess is funnyer than me. She's got the curlyest hair in our class, and she's nicer than anyone. Her brother is biger and lazyer than her!",
     "ok": [
      5,
      11,
      24,
      26
     ],
     "notes": {
      "18": "*nicer* написано верно: nice + r."
     },
     "task": "Нажми на все слова, в которых ошибка в написании.",
     "why": "Правильно: funnier, curliest, bigger, lazier. nicer написано верно.",
     "retry": {
      "text": "Today is hoter than yesterday. It's the sunnyest day of the month! My dog is happyer than ever, and my cat is lazier than usual.",
      "ok": [
       2,
       7,
       15
      ],
      "notes": {
       "22": "*lazier* написано верно: lazy → lazier."
      },
      "task": "Нажми на все слова, в которых ошибка в написании.",
      "why": "Правильно: hotter, sunniest, happier. lazier написано верно."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди пару",
   "hint": "Удвоение (wet → wetter), только -r (safe → safer), y → i (lazy → lazier).",
   "items": [
    {
     "pairs": [
      {
       "l": "big",
       "r": "bigger",
       "why": "Удваиваем g."
      },
      {
       "l": "nice",
       "r": "nicer",
       "why": "e уже есть — только -r."
      },
      {
       "l": "happy",
       "r": "happier",
       "why": "y → i."
      },
      {
       "l": "thin",
       "r": "thinner",
       "why": "Удваиваем n."
      },
      {
       "l": "wide",
       "r": "wider",
       "why": "e уже есть — только -r."
      },
      {
       "l": "busy",
       "r": "busier",
       "why": "y → i."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "hot",
        "r": "hotter",
        "why": "Удваиваем t."
       },
       {
        "l": "large",
        "r": "larger",
        "why": "e уже есть — только -r."
       },
       {
        "l": "easy",
        "r": "easier",
        "why": "y → i."
       },
       {
        "l": "sad",
        "r": "sadder",
        "why": "Удваиваем d."
       },
       {
        "l": "cute",
        "r": "cuter",
        "why": "e уже есть — только -r."
       },
       {
        "l": "heavy",
        "r": "heavier",
        "why": "y → i."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Ищи слово на -er / -est и проверь написание: удвоение, лишнее e, y → i.",
   "items": [
    {
     "s": "My little sister is happyer than me today.",
     "bad": 4,
     "fix": [
      "happier"
     ],
     "why": "Согласная + y → i: *happier*.",
     "wrong": [
      {
       "a": [
        "happyier"
       ],
       "why": "y меняем на i, а не оставляем: *happier*."
      }
     ],
     "retry": {
      "s": "This bag is heavyer than that one.",
      "bad": 3,
      "fix": [
       "heavier"
      ],
      "why": "Согласная + y → i: *heavier*.",
      "wrong": [
       {
        "a": [
         "heavyier"
        ],
        "why": "y меняем на i, а не оставляем: *heavier*."
       }
      ]
     }
    },
    {
     "s": "Yesterday was the hotest day of the summer.",
     "bad": 3,
     "fix": [
      "hottest"
     ],
     "why": "Одна гласная + одна согласная — удваиваем: *hottest*.",
     "wrong": [
      {
       "a": [
        "hotter"
       ],
       "why": "После the — «самый»: *hottest*."
      }
     ],
     "retry": {
      "s": "My dad is thiner than my uncle.",
      "bad": 3,
      "fix": [
       "thinner"
      ],
      "why": "Одна гласная + одна согласная — удваиваем: *thinner*.",
      "wrong": [
       {
        "a": [
         "thinnest"
        ],
        "why": "Сравниваем двоих (than): *thinner*."
       }
      ]
     }
    },
    {
     "s": "This is the niceest café in town.",
     "bad": 3,
     "fix": [
      "nicest"
     ],
     "why": "e уже есть — добавляем только -st: *nicest*.",
     "wrong": [
      {
       "a": [
        "nicer"
       ],
       "why": "После the — «самый»: *nicest*."
      }
     ],
     "retry": {
      "s": "The river is wideer here than in the town.",
      "bad": 3,
      "fix": [
       "wider"
      ],
      "why": "e уже есть — добавляем только -r: *wider*.",
      "wrong": [
       {
        "a": [
         "widest"
        ],
        "why": "Сравниваем (than): *wider*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь написание. И помни: clever, quiet, friendly, gentle, narrow, simple можно сравнивать двумя способами.",
   "items": [
    {
     "q": "Правильно ли написано?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Удвоение после одной гласной, -e → только -r / -st, согласная + y → i; особые слова — двумя способами.",
     "rows": [
      {
       "s": "Tom is cleverer than his brother.",
       "ok": true,
       "why": "clever — особое слово: *cleverer* (или more clever). Верно.",
       "brief": "cleverer — верно."
      },
      {
       "s": "This café is more quiet than the old one.",
       "ok": true,
       "why": "quiet — особое слово: *more quiet* (или quieter). Верно.",
       "brief": "more quiet — верно."
      },
      {
       "s": "The new park is biger than the old one.",
       "ok": false,
       "why": "Одна гласная + одна согласная — удваиваем: *bigger*.",
       "brief": "Нужно bigger."
      },
      {
       "s": "My cat is the laziest cat in the street.",
       "ok": true,
       "why": "lazy → *laziest*: y → i. Верно.",
       "brief": "laziest — верно."
      },
      {
       "s": "Today is the sunnyest day of the week.",
       "ok": false,
       "why": "Согласная + y → i: *sunniest*.",
       "brief": "Нужно sunniest."
      },
      {
       "s": "Your dog is cuteer than mine.",
       "ok": false,
       "why": "e уже есть — добавляем только -r: *cuter*.",
       "brief": "Нужно cuter."
      }
     ],
     "retry": {
      "q": "Правильно ли написано?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Удвоение после одной гласной, -e → только -r / -st, согласная + y → i; особые слова — двумя способами.",
      "rows": [
       {
        "s": "Lisa is friendlier than her sister.",
        "ok": true,
        "why": "friendly → *friendlier* (или more friendly). Верно.",
        "brief": "friendlier — верно."
       },
       {
        "s": "This puzzle is more simple than that one.",
        "ok": true,
        "why": "simple — особое слово: *more simple* (или simpler). Верно.",
        "brief": "more simple — верно."
       },
       {
        "s": "The sea is hoter today.",
        "ok": false,
        "why": "Одна гласная + одна согласная — удваиваем: *hotter*.",
        "brief": "Нужно hotter."
       },
       {
        "s": "This is the busyest street in town.",
        "ok": false,
        "why": "Согласная + y → i: *busiest*.",
        "brief": "Нужно busiest."
       },
       {
        "s": "My hair is wavier than yours.",
        "ok": true,
        "why": "wavy → *wavier*: y → i. Верно.",
        "brief": "wavier — верно."
       },
       {
        "s": "This is the largeest room in the house.",
        "ok": false,
        "why": "e уже есть — добавляем только -st: *largest*.",
        "brief": "Нужно largest."
       }
      ]
     }
    }
   ]
  }
 ]
};
