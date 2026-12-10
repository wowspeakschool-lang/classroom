/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-comparatives-spelling",
 "grade": 7,
 "group": "10+",
 "module": "Module 7 · In the spotlight",
 "topic": "Comparatives & Superlatives",
 "title": "bigger, happier, narrower; cleverer или more clever",
 "memo": {
  "rule": "Когда дописываем *-er / -est*, слово иногда меняется: буква удваивается, y превращается в i, а у слов на -e добавляем только -r / -st. Некоторые слова сравнивают двумя способами.",
  "table": {
   "head": [
    "Слово",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "обычное:\n*tall*",
     "+ {o:er} / {o:est}",
     "tall{o:er}\ntall{o:est}"
    ],
    [
     "на {p:-e}:\n*wide*",
     "+ {o:r} / {o:st}",
     "wide{o:r}\nwide{o:st}"
    ],
    [
     "одна гласная + одна согласная:\n*big, hot*",
     "согласную *удваиваем*",
     "bi{o:gg}er, bi{o:gg}est\nho{o:tt}er, ho{o:tt}est"
    ],
    [
     "согласная + {p:y}:\n*ugly, funny*",
     "y → {o:i}",
     "ugl{o:i}er, ugl{o:i}est\nfunn{o:i}er, funn{o:i}est"
    ],
    [
     "два слога на {p:-ow}, {p:-er}:\n*narrow, clever*",
     "+ {o:er} / {o:est}",
     "narrow{o:er}\nclever{o:er}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Можно и так, и так",
    "head": [
     "Слово",
     "-er / -est",
     "more / most"
    ],
    "rows": [
     [
      "*clever*\nумный",
      "clever{o:er}\nthe clever{o:est}",
      "{o:more} clever\nthe {o:most} clever"
     ],
     [
      "*quiet*\nтихий",
      "quiet{o:er}\nthe quiet{o:est}",
      "{o:more} quiet\nthe {o:most} quiet"
     ],
     [
      "*friendly*\nдружелюбный",
      "friendl{o:i}er\nthe friendl{o:i}est",
      "{o:more} friendly\nthe {o:most} friendly"
     ],
     [
      "*polite*\nвежливый",
      "polite{o:r}\nthe polite{o:st}",
      "{o:more} polite\nthe {o:most} polite"
     ],
     [
      "*simple*\nпростой",
      "simple{o:r}\nthe simple{o:st}",
      "{o:more} simple\nthe {o:most} simple"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "biger",
    "good": "bigger",
    "why": "Одна гласная + одна согласная — удваиваем."
   },
   {
    "bad": "happyer",
    "good": "happier",
    "why": "Согласная + y → i."
   },
   {
    "bad": "wideer",
    "good": "wider",
    "why": "На -e — только -r."
   }
  ],
  "remember": "Удваиваем, только если в конце *одна гласная + одна согласная*: big → bigger, но cheap → cheaper (две гласные), fast → faster (две согласные). w не удваиваем: slow → slower.",
  "note": "Двумя способами сравнивают и common, cruel, gentle, pleasant, stupid.",
  "examples": [
   {
    "en": "July is the hottest month of the year.",
    "ru": "Июль — самый жаркий месяц в году."
   },
   {
    "en": "This comedy is funnier than the last one.",
    "ru": "Эта комедия смешнее, чем прошлая."
   },
   {
    "en": "The river is narrower here.",
    "ru": "Здесь река более узкая."
   },
   {
    "en": "My cat is cleverer than my dog. / My cat is more clever than my dog.",
    "ru": "Моя кошка умнее, чем моя собака."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Удваиваем или нет?",
   "hint": "Удваиваем последнюю согласную, только если перед ней *одна* гласная: big — bigger. Две гласные, две согласные или w — не удваиваем.",
   "items": [
    {
     "cols": [
      "удваиваем",
      "не удваиваем"
     ],
     "why": "Одна гласная + одна согласная в конце — удваиваем (big → bigger). Иначе — просто -er.",
     "cards": [
      {
       "t": "big",
       "c": 0,
       "why": "*big* — одна гласная + одна согласная, удваиваем: *bigger*."
      },
      {
       "t": "hot",
       "c": 0,
       "why": "*hot* — одна гласная + одна согласная, удваиваем: *hotter*."
      },
      {
       "t": "thin",
       "c": 0,
       "why": "*thin* — одна гласная + одна согласная, удваиваем: *thinner*."
      },
      {
       "t": "fast",
       "c": 1,
       "why": "*fast* — в конце две согласные, не удваиваем: *faster*."
      },
      {
       "t": "cheap",
       "c": 1,
       "why": "*cheap* — перед p две гласные, не удваиваем: *cheaper*."
      },
      {
       "t": "slow",
       "c": 1,
       "why": "*slow* — w не удваивается, не удваиваем: *slower*."
      }
     ],
     "retry": {
      "cols": [
       "удваиваем",
       "не удваиваем"
      ],
      "why": "Одна гласная + одна согласная в конце — удваиваем (sad → sadder). Иначе — просто -er.",
      "cards": [
       {
        "t": "sad",
        "c": 0,
        "why": "*sad* — одна гласная + одна согласная, удваиваем: *sadder*."
       },
       {
        "t": "wet",
        "c": 0,
        "why": "*wet* — одна гласная + одна согласная, удваиваем: *wetter*."
       },
       {
        "t": "fit",
        "c": 0,
        "why": "*fit* — одна гласная + одна согласная, удваиваем: *fitter*."
       },
       {
        "t": "short",
        "c": 1,
        "why": "*short* — в конце две согласные, не удваиваем: *shorter*."
       },
       {
        "t": "loud",
        "c": 1,
        "why": "*loud* — перед d две гласные, не удваиваем: *louder*."
       },
       {
        "t": "new",
        "c": 1,
        "why": "*new* — w не удваивается, не удваиваем: *newer*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Какое правило сработало?",
   "say": "Соедини пару форм с правилом.",
   "hint": "Посмотри на конец слова: -e, -y, одна гласная + согласная или два слога на -ow.",
   "items": [
    {
     "pairs": [
      {
       "l": "big → bigger",
       "r": "удвоили согласную",
       "why": "big: одна гласная + одна согласная — удваиваем g."
      },
      {
       "l": "funny → funnier",
       "r": "y → i",
       "why": "funny: согласная + y — меняем y на i."
      },
      {
       "l": "nice → nicer",
       "r": "добавили только -r",
       "why": "nice кончается на -e — добавляем только -r."
      },
      {
       "l": "narrow → narrower",
       "r": "два слога на -ow: + -er",
       "why": "narrow — два слога на -ow, поэтому -er, а не more."
      },
      {
       "l": "quiet → quieter / more quiet",
       "r": "можно двумя способами",
       "why": "quiet — из слов, которые сравнивают двумя способами."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "hot → hotter",
        "r": "удвоили согласную",
        "why": "hot: одна гласная + одна согласная — удваиваем t."
       },
       {
        "l": "easy → easier",
        "r": "y → i",
        "why": "easy: согласная + y — меняем y на i."
       },
       {
        "l": "wide → wider",
        "r": "добавили только -r",
        "why": "wide кончается на -e — добавляем только -r."
       },
       {
        "l": "clever → cleverer",
        "r": "два слога на -er: + -er",
        "why": "clever — два слога на -er, поэтому можно cleverer."
       },
       {
        "l": "polite → politer / more polite",
        "r": "можно двумя способами",
        "why": "polite — из слов, которые сравнивают двумя способами."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь слово в нужную форму",
   "say": "Если подходят два варианта, засчитаем любой.",
   "hint": "Удвоение после одной гласной, y → i после согласной, -e → только -r. clever, quiet, friendly, polite, simple — двумя способами.",
   "items": [
    {
     "q": "Summer days are ___ (hot) than winter days.",
     "answers": [
      "hotter"
     ],
     "why": "hot: одна гласная + одна согласная — удваиваем t: *hotter*.",
     "wrong": [
      {
       "a": [
        "hoter"
       ],
       "why": "Перед t одна гласная — t удваиваем: *hotter*."
      },
      {
       "a": [
        "more hot"
       ],
       "why": "hot — короткое слово: *hotter*, без more."
      }
     ],
     "other": "Есть *than* — нужна форма «жарче». Не забудь про удвоение.",
     "retry": {
      "q": "This box is ___ (big) than that one.",
      "answers": [
       "bigger"
      ],
      "why": "big: одна гласная + одна согласная — удваиваем g: *bigger*.",
      "wrong": [
       {
        "a": [
         "biger"
        ],
        "why": "Перед g одна гласная — g удваиваем: *bigger*."
       },
       {
        "a": [
         "more big"
        ],
        "why": "big — короткое слово: *bigger*, без more."
       }
      ],
      "other": "Есть *than* — нужна форма «больше». Не забудь про удвоение."
     }
    },
    {
     "q": "This is the ___ (funny) comedy I've ever seen.",
     "answers": [
      "funniest"
     ],
     "why": "funny: согласная + y → i: *the funniest*.",
     "wrong": [
      {
       "a": [
        "funnyest"
       ],
       "why": "Перед y согласная — меняем y на i: *funniest*."
      },
      {
       "a": [
        "most funny"
       ],
       "why": "funny кончается на -y — сравниваем через -est: *funniest*."
      },
      {
       "a": [
        "funnier"
       ],
       "why": "*funnier* — «смешнее», для двоих. После the — «самый»: *funniest*."
      }
     ],
     "other": "Перед пропуском *the* — нужна форма «самый смешной».",
     "retry": {
      "q": "Saturday is the ___ (busy) day of the week in our café.",
      "answers": [
       "busiest"
      ],
      "why": "busy: согласная + y → i: *the busiest*.",
      "wrong": [
       {
        "a": [
         "busyest"
        ],
        "why": "Перед y согласная — меняем y на i: *busiest*."
       },
       {
        "a": [
         "most busy"
        ],
        "why": "busy кончается на -y — сравниваем через -est: *busiest*."
       },
       {
        "a": [
         "busier"
        ],
        "why": "*busier* — «загруженнее», для двоих. После the — «самый»: *busiest*."
       }
      ],
      "other": "Перед пропуском *the* — нужна форма «самый загруженный»."
     }
    },
    {
     "q": "My sister is ___ (clever) than me.",
     "answers": [
      "cleverer",
      "more clever"
     ],
     "why": "clever сравнивают двумя способами: *cleverer* или *more clever*.",
     "wrong": [
      {
       "a": [
        "cleverrer"
       ],
       "why": "clever — два слога, r не удваиваем: *cleverer* (или more clever)."
      },
      {
       "a": [
        "cleverest",
        "most clever"
       ],
       "why": "Это «самый умный». Здесь сравниваем двоих (than me): *cleverer* или *more clever*."
      }
     ],
     "other": "Есть *than* — нужна форма «умнее». Подойдёт любой из двух способов.",
     "retry": {
      "q": "The library is ___ (quiet) than the canteen.",
      "answers": [
       "quieter",
       "more quiet"
      ],
      "why": "quiet сравнивают двумя способами: *quieter* или *more quiet*.",
      "wrong": [
       {
        "a": [
         "quietter"
        ],
        "why": "Перед t две гласные (ie) — t не удваиваем: *quieter* (или more quiet)."
       },
       {
        "a": [
         "quietest",
         "most quiet"
        ],
        "why": "Это «самый тихий». Здесь сравниваем двоих (than the canteen): *quieter* или *more quiet*."
       }
      ],
      "other": "Есть *than* — нужна форма «тише». Подойдёт любой из двух способов."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в написании",
   "hint": "Проверь каждое слово на -er / -est: нужно ли удвоение? y после согласной → i? слово на -e → только -r / -st?",
   "items": [
    {
     "task": "Нажми на все слова на -er / -est, которые написаны *с ошибкой*.",
     "text": "Our new flat is biger than the old one. The kitchen is wider and the windows are larger. My room is the sunnyest in the flat, and the street outside is quieter.",
     "ok": [
      4,
      22
     ],
     "notes": {
      "4": "*biger* — ошибка: одна гласная + g, удваиваем: bigger.",
      "22": "*sunnyest* — ошибка: согласная + y → i: sunniest.",
      "12": "*wider* — верно: wide кончается на -e, добавили только -r.",
      "17": "*larger* — верно: large кончается на -e, добавили только -r.",
      "31": "*quieter* — верно: перед t две гласные, удвоения нет."
     },
     "why": "Ошибки: biger → *bigger* (удвоение), sunnyest → *sunniest* (y → i). wider, larger, quieter написаны верно.",
     "retry": {
      "task": "Нажми на все слова на -er / -est, которые написаны *с ошибкой*.",
      "text": "Today is hoter than yesterday. The sky is clearer and the wind is weaker. It is the happyest day of my holiday, and the sea is the nicest I have seen.",
      "ok": [
       2,
       17
      ],
      "notes": {
       "2": "*hoter* — ошибка: одна гласная + t, удваиваем: hotter.",
       "17": "*happyest* — ошибка: согласная + y → i: happiest.",
       "8": "*clearer* — верно: перед r две гласные, удвоения нет.",
       "13": "*weaker* — верно: перед k две гласные, удвоения нет.",
       "27": "*nicest* — верно: nice кончается на -e, добавили только -st."
      },
      "why": "Ошибки: hoter → *hotter* (удвоение), happyest → *happiest* (y → i). clearer, weaker, nicest написаны верно."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как пишется?",
   "hint": "Удвоение — после одной гласной; y после согласной → i; на -e — только -r / -st.",
   "items": [
    {
     "q": "July is usually the ___ month of the year.",
     "opts": [
      {
       "t": "hottest",
       "ok": true,
       "why": "hot: одна гласная + t — удваиваем: *hottest*."
      },
      {
       "t": "hotest",
       "why": "Перед t одна гласная — t удваиваем: *hottest*."
      },
      {
       "t": "most hot",
       "why": "hot — короткое слово: *the hottest*, без most."
      }
     ],
     "retry": {
      "q": "This is the ___ song on the album.",
      "opts": [
       {
        "t": "saddest",
        "ok": true,
        "why": "sad: одна гласная + d — удваиваем: *saddest*."
       },
       {
        "t": "sadest",
        "why": "Перед d одна гласная — d удваиваем: *saddest*."
       },
       {
        "t": "most sad",
        "why": "sad — короткое слово: *the saddest*, без most."
       }
      ]
     }
    },
    {
     "q": "My new phone is ___ to use than my old one.",
     "opts": [
      {
       "t": "easier",
       "ok": true,
       "why": "easy: согласная + y → i: *easier*."
      },
      {
       "t": "easyer",
       "why": "Перед y согласная (s) — меняем y на i: *easier*."
      },
      {
       "t": "more easy",
       "why": "easy кончается на -y — сравниваем через -er: *easier*."
      }
     ],
     "retry": {
      "q": "I'm ___ at my new school than at my old one.",
      "opts": [
       {
        "t": "happier",
        "ok": true,
        "why": "happy: согласная + y → i: *happier*."
       },
       {
        "t": "happyer",
        "why": "Перед y согласная (p) — меняем y на i: *happier*."
       },
       {
        "t": "more happy",
        "why": "happy кончается на -y — сравниваем через -er: *happier*."
       }
      ]
     }
    },
    {
     "q": "The river is ___ here, so we can swim across.",
     "opts": [
      {
       "t": "narrower",
       "ok": true,
       "why": "narrow — два слога на -ow: *narrower*. w не удваиваем."
      },
      {
       "t": "narrowwer",
       "why": "w никогда не удваиваем: *narrower*."
      },
      {
       "t": "narrowier",
       "why": "y → i меняем только у слов на -y. narrow + er = *narrower*."
      }
     ],
     "retry": {
      "q": "The streets in the old town are ___ than in the new town.",
      "opts": [
       {
        "t": "narrower",
        "ok": true,
        "why": "narrow — два слога на -ow: *narrower*. w не удваиваем."
       },
       {
        "t": "narrowwer",
        "why": "w никогда не удваиваем: *narrower*."
       },
       {
        "t": "narrowest",
        "why": "*narrowest* — «самый узкий», с the. Здесь сравниваем (than): *narrower*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи другим способом",
   "hint": "clever, quiet, friendly, polite, simple сравнивают двумя способами: -er или more. Смысл не меняется.",
   "items": [
    {
     "src": "Ann is cleverer than her brother.",
     "task": "Скажи то же самое через *more*.",
     "answers": [
      "Ann is more clever than her brother."
     ],
     "why": "clever можно сравнить двумя способами: cleverer = *more clever*.",
     "wrong": [
      {
       "a": [
        "Ann is more cleverer than her brother."
       ],
       "why": "-er и more вместе не ставят: *more clever*."
      },
      {
       "a": [
        "Ann is the most clever than her brother."
       ],
       "why": "*the most clever* — «самая умная». Для двоих с than — *more clever*."
      }
     ],
     "other": "Замени cleverer на *more* + clever, остальное не меняй.",
     "retry": {
      "src": "Our village is quieter than the town.",
      "task": "Скажи то же самое через *more*.",
      "answers": [
       "Our village is more quiet than the town."
      ],
      "why": "quiet можно сравнить двумя способами: quieter = *more quiet*.",
      "wrong": [
       {
        "a": [
         "Our village is more quieter than the town."
        ],
        "why": "-er и more вместе не ставят: *more quiet*."
       },
       {
        "a": [
         "Our village is the most quiet than the town."
        ],
        "why": "*the most quiet* — «самая тихая». Для двоих с than — *more quiet*."
       }
      ],
      "other": "Замени quieter на *more* + quiet, остальное не меняй."
     }
    },
    {
     "src": "Tom is more friendly than Jack.",
     "task": "Скажи то же самое через *-er*.",
     "answers": [
      "Tom is friendlier than Jack."
     ],
     "why": "friendly: согласная + y → i: *friendlier*.",
     "wrong": [
      {
       "a": [
        "Tom is friendlyer than Jack."
       ],
       "why": "Перед y согласная (l) — меняем y на i: *friendlier*."
      },
      {
       "a": [
        "Tom is more friendlier than Jack."
       ],
       "why": "-er и more вместе не ставят: *friendlier*."
      }
     ],
     "other": "Убери more и допиши -er к friendly (не забудь y → i).",
     "retry": {
      "src": "This exercise is more simple than that one.",
      "task": "Скажи то же самое через *-er*.",
      "answers": [
       "This exercise is simpler than that one."
      ],
      "why": "simple кончается на -e — добавляем только -r: *simpler*.",
      "wrong": [
       {
        "a": [
         "This exercise is simpleer than that one."
        ],
        "why": "simple кончается на -e — добавляем только -r: *simpler*."
       },
       {
        "a": [
         "This exercise is more simpler than that one."
        ],
        "why": "-er и more вместе не ставят: *simpler*."
       }
      ],
      "other": "Убери more и допиши -r к simple."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенький в классе",
   "hint": "Удвоение после одной гласной, y → i, -e → -r / -st. polite, friendly — двумя способами.",
   "items": [
    {
     "names": [
      "Sam",
      "Lily"
     ],
     "scene": "Сэм и Лили обсуждают нового одноклассника.",
     "lines": [
      {
       "who": 0,
       "t": "Have you met the new boy, Alex? He's ___ than the rest of us.",
       "opts": [
        {
         "t": "taller and thinner",
         "ok": true,
         "why": "thin: одна гласная + n — удваиваем: *thinner*. tall — просто -er."
        },
        {
         "t": "taller and thiner",
         "why": "thin: перед n одна гласная — n удваиваем: *thinner*."
        },
        {
         "t": "more tall and thinner",
         "why": "tall — короткое слово: *taller*, без more."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, and he's very nice. I think he's the ___ boy in our class.",
       "opts": [
        {
         "t": "friendliest",
         "ok": true,
         "why": "friendly: согласная + y → i: *the friendliest* (можно и the most friendly)."
        },
        {
         "t": "friendlyest",
         "why": "Перед y согласная — меняем y на i: *friendliest*."
        },
        {
         "t": "friendlier",
         "why": "*friendlier* — «дружелюбнее», для двоих. После the … in our class — *friendliest*."
        }
       ]
      },
      {
       "who": 0,
       "t": "He's ___ than Max, that's for sure!",
       "opts": [
        {
         "t": "more polite",
         "ok": true,
         "why": "polite сравнивают двумя способами: *more polite* (или politer)."
        },
        {
         "t": "politter",
         "why": "polite кончается на -e — добавляем только -r: politer. Удвоения нет."
        },
        {
         "t": "the most polite",
         "why": "Здесь сравниваем двоих (than Max): *more polite*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha! And he tells the ___ jokes. Everybody laughs.",
       "opts": [
        {
         "t": "funniest",
         "ok": true,
         "why": "funny: согласная + y → i: *the funniest*."
        },
        {
         "t": "funnyest",
         "why": "Перед y согласная — меняем y на i: *funniest*."
        },
        {
         "t": "most funny",
         "why": "funny кончается на -y — сравниваем через -est: *funniest*."
        }
       ]
      }
     ],
     "why": "thin → *thinner* (удвоение), friendly → *friendliest* (y → i), polite → *more polite* / politer, funny → *funniest*.",
     "retry": {
      "names": [
       "Nina",
       "Paul"
      ],
      "scene": "Нина и Пол выбирают кафе после уроков.",
      "lines": [
       {
        "who": 0,
        "t": "Let's go to Rosa's café. It's ___ than the one near school.",
        "opts": [
         {
          "t": "bigger and nicer",
          "ok": true,
          "why": "big: одна гласная + g — *bigger*; nice на -e — только -r: *nicer*."
         },
         {
          "t": "biger and nicer",
          "why": "big: перед g одна гласная — g удваиваем: *bigger*."
         },
         {
          "t": "bigger and niceer",
          "why": "nice кончается на -e — добавляем только -r: *nicer*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Is it ___ too? I need to do my homework.",
        "opts": [
         {
          "t": "quieter",
          "ok": true,
          "why": "quiet: перед t две гласные — без удвоения: *quieter* (можно и more quiet)."
         },
         {
          "t": "quietter",
          "why": "Перед t две гласные (ie) — t не удваиваем: *quieter*."
         },
         {
          "t": "quietest",
          "why": "*quietest* — «самый тихий», с the. Здесь сравниваем двоих: *quieter*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and the waiters are the ___ in town.",
        "opts": [
         {
          "t": "politest",
          "ok": true,
          "why": "polite на -e — добавляем только -st: *the politest* (можно и the most polite)."
         },
         {
          "t": "politeest",
          "why": "polite кончается на -e — добавляем только -st: *politest*."
         },
         {
          "t": "politter",
          "why": "Удвоения нет, и после the нужна форма «самый»: *politest*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great. And their cakes are the ___ I know!",
        "opts": [
         {
          "t": "tastiest",
          "ok": true,
          "why": "tasty: согласная + y → i: *the tastiest*."
         },
         {
          "t": "tastyest",
          "why": "Перед y согласная — меняем y на i: *tastiest*."
         },
         {
          "t": "tastier",
          "why": "*tastier* — «вкуснее», для двоих. После the — «самые вкусные»: *tastiest*."
         }
        ]
       }
      ],
      "why": "big → *bigger*, nice → *nicer*, quiet → *quieter*, polite → *politest*, tasty → *tastiest*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь слова на -er / -est: удвоение, y → i, w не удваиваем.",
   "items": [
    {
     "s": "This road is narrowwer than the old one.",
     "bad": 3,
     "fix": [
      "narrower"
     ],
     "why": "w не удваиваем: *narrower*.",
     "wrong": [
      {
       "a": [
        "more narrow"
       ],
       "why": "narrow — два слога на -ow, по учебнику сравниваем через -er: *narrower*."
      }
     ],
     "retry": {
      "s": "The yellow dress is prettyer than the red one.",
      "bad": 4,
      "fix": [
       "prettier"
      ],
      "why": "pretty: согласная + y → i: *prettier*.",
      "wrong": [
       {
        "a": [
         "more pretty"
        ],
        "why": "pretty кончается на -y — сравниваем через -er: *prettier*."
       }
      ]
     }
    },
    {
     "s": "Yesterday was the hotest day of the year.",
     "bad": 3,
     "fix": [
      "hottest"
     ],
     "why": "hot: одна гласная + t — удваиваем: *hottest*.",
     "wrong": [
      {
       "a": [
        "most hot"
       ],
       "why": "hot — короткое слово: *hottest*, без most."
      }
     ],
     "retry": {
      "s": "He was the thinest boy in the class.",
      "bad": 3,
      "fix": [
       "thinnest"
      ],
      "why": "thin: одна гласная + n — удваиваем: *thinnest*.",
      "wrong": [
       {
        "a": [
         "most thin"
        ],
        "why": "thin — короткое слово: *thinnest*, без most."
       }
      ]
     }
    },
    {
     "s": "Ann is the busyest person I know.",
     "bad": 3,
     "fix": [
      "busiest"
     ],
     "why": "busy: согласная + y → i: *busiest*.",
     "wrong": [
      {
       "a": [
        "most busy"
       ],
       "why": "busy кончается на -y — сравниваем через -est: *busiest*."
      }
     ],
     "retry": {
      "s": "That was the scaryest film I have ever seen.",
      "bad": 3,
      "fix": [
       "scariest"
      ],
      "why": "scary: согласная + y → i: *scariest*.",
      "wrong": [
       {
        "a": [
         "most scary"
        ],
        "why": "scary кончается на -y — сравниваем через -est: *scariest*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Выбери правильно написанную форму: удвоение, y → i.",
   "items": [
    {
     "ru": "Наш новый дом больше старого.",
     "words": [
      "our",
      "new",
      "house",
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
     "answer": "Our new house is bigger than the old one.",
     "why": "big: одна гласная + g — удваиваем: *bigger*.",
     "extraWhy": {
      "biger": "*biger* написано с ошибкой: g нужно удвоить — *bigger*."
     },
     "other": "Схема: Our new house + is + bigger + than + the old one.",
     "retry": {
      "ru": "Сегодня жарче, чем вчера.",
      "words": [
       "today",
       "is",
       "hotter",
       "than",
       "yesterday"
      ],
      "extra": [
       "hoter"
      ],
      "answer": "Today is hotter than yesterday.",
      "why": "hot: одна гласная + t — удваиваем: *hotter*.",
      "extraWhy": {
       "hoter": "*hoter* написано с ошибкой: t нужно удвоить — *hotter*."
      },
      "other": "Схема: Today + is + hotter + than + yesterday."
     }
    },
    {
     "ru": "Это самый счастливый день в моей жизни.",
     "words": [
      "this",
      "is",
      "the",
      "happiest",
      "day",
      "of",
      "my",
      "life"
     ],
     "extra": [
      "happyest"
     ],
     "answer": "This is the happiest day of my life.",
     "why": "happy: согласная + y → i: *the happiest*.",
     "extraWhy": {
      "happyest": "*happyest* написано с ошибкой: y меняем на i — *happiest*."
     },
     "other": "Схема: This is + the happiest + day + of my life.",
     "retry": {
      "ru": "Это самое лёгкое задание в тесте.",
      "words": [
       "this",
       "is",
       "the",
       "easiest",
       "task",
       "in",
       "the",
       "test"
      ],
      "extra": [
       "easyest"
      ],
      "answer": "This is the easiest task in the test.",
      "why": "easy: согласная + y → i: *the easiest*.",
      "extraWhy": {
       "easyest": "*easyest* написано с ошибкой: y меняем на i — *easiest*."
      },
      "other": "Схема: This is + the easiest + task + in the test."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри, как образована каждая форма.",
   "items": [
    {
     "q": "В четырёх словах согласная удвоилась, в одном — нет. Найди его.",
     "cards": [
      {
       "t": "bigger",
       "why": "Подходит: big → bi*gg*er."
      },
      {
       "t": "hotter",
       "why": "Подходит: hot → ho*tt*er."
      },
      {
       "t": "thinner",
       "why": "Подходит: thin → thi*nn*er."
      },
      {
       "t": "cheaper",
       "ok": true,
       "why": "*cheaper* — без удвоения: перед p две гласные (ea). В остальных согласная удвоилась."
      },
      {
       "t": "sadder",
       "why": "Подходит: sad → sa*dd*er."
      }
     ],
     "why": "Удваиваем после одной гласной (big → bigger). После двух гласных (cheap) — нет.",
     "retry": {
      "q": "В четырёх словах y поменялась на i, в одном — нет. Найди его.",
      "cards": [
       {
        "t": "funnier",
        "why": "Подходит: funny → funn*i*er."
       },
       {
        "t": "easier",
        "why": "Подходит: easy → eas*i*er."
       },
       {
        "t": "happier",
        "why": "Подходит: happy → happ*i*er."
       },
       {
        "t": "slower",
        "ok": true,
        "why": "*slower* — slow кончается на w, а не на y: просто -er. В остальных y → i."
       },
       {
        "t": "busier",
        "why": "Подходит: busy → bus*i*er."
       }
      ],
      "why": "Согласная + y → i (funny → funnier). У slow нет y — просто slower."
     }
    }
   ]
  }
 ]
};
