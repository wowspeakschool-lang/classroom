/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-uncountable-traps",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Countable / Uncountable nouns",
 "title": "Ловушки: advice, news, luggage; maths, flu; homework",
 "memo": {
  "rule": "По-русски «совет», «новость», «чемодан» можно посчитать, а в английском эти слова — {r:неисчисляемые}: без a / an, без -s, глагол {b:is / was}.",
  "table": {
   "title": "Слова-ловушки",
   "head": [
    "Слово",
    "Пример"
   ],
   "rows": [
    [
     "*advice*\nсовет, советы",
     "Can you give me {g:some} advice?\nДай мне совет."
    ],
    [
     "*information*\nсведения",
     "I need {g:some} information.\nМне нужна информация."
    ],
    [
     "*news*\nновость, новости",
     "The news {b:is} good.\nНовости хорошие."
    ],
    [
     "*luggage, baggage*\nбагаж, чемоданы",
     "My luggage {b:is} heavy.\nМои чемоданы тяжёлые."
    ],
    [
     "*furniture*\nмебель",
     "The furniture {b:is} new.\nМебель новая."
    ],
    [
     "*money*\nденьги",
     "Money {b:isn't} everything.\nДеньги — не главное."
    ],
    [
     "*accommodation*\nжильё",
     "cheap accommodation\nдешёвое жильё"
    ],
    [
     "*traffic, weather,\ntravel, behaviour,\nstationery*",
     "The weather {b:was} bad.\nПогода была плохая."
    ]
   ]
  },
  "tables": [
   {
    "title": "Целые группы — тоже неисчисляемые",
    "head": [
     "Группа",
     "Пример"
    ],
    "rows": [
     [
      "Предметы",
      "maths, physics, history\nMaths {b:is} easy for me.\nМатематика даётся мне легко."
     ],
     [
      "Языки",
      "French, Chinese\nChinese {b:is} difficult.\nКитайский трудный."
     ],
     [
      "Игры и спорт",
      "football, cycling, chess\nCycling {b:is} fun.\nКататься на велосипеде весело."
     ],
     [
      "Болезни",
      "flu, measles, chickenpox\nMeasles {b:is} dangerous.\nКорь опасна."
     ],
     [
      "Природа",
      "fog, snow, sunlight, darkness\nтуман, снег, солнечный свет, темнота"
     ],
     [
      "Чувства,\nкачества",
      "anger, beauty, love\nгнев, красота, любовь"
     ],
     [
      "Составные\nслова",
      "homework, housework,\ncountryside, seaside\nMy homework {b:is} done.\nДомашка сделана."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She gave me an advice.",
    "good": "She gave me some advice.",
    "why": "advice — без a и без -s."
   },
   {
    "bad": "The news are good.",
    "good": "The news is good.",
    "why": "news — неисчисляемое, хоть и на -s: *is*."
   },
   {
    "bad": "We had a great travel to Spain.",
    "good": "We had a great trip to Spain.",
    "why": "travel — неисчисляемое; «поездка» — *a trip*."
   }
  ],
  "remember": "advice, news, luggage, furniture, money, homework… — никогда {r:a} и {r:-s}, глагол {b:is / was}. Вместо «один» — {g:some}: some advice.",
  "note": "news, maths, physics, economics, measles кончаются на -s, но глагол всё равно *is*. Одну штуку можно выделить словом *piece*: a piece of advice, a piece of furniture.",
  "examples": [
   {
    "en": "Can you give me some information about trains to Edinburgh?",
    "ru": "Можете дать мне информацию о поездах в Эдинбург?"
   },
   {
    "en": "Our luggage is too heavy to carry.",
    "ru": "Наш багаж слишком тяжёлый, его не унести."
   },
   {
    "en": "Physics is my favourite subject.",
    "ru": "Физика — мой любимый предмет."
   },
   {
    "en": "We've got a lot of homework this weekend.",
    "ru": "На выходные нам задали много домашки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное",
   "hint": "advice, information, news, luggage, travel… — без a и без -s; глагол *is*. «Поездка» — *a trip*.",
   "items": [
    {
     "q": "Can you give me some ___ about hotels in London?",
     "opts": [
      {
       "t": "advice",
       "ok": true,
       "why": "advice — неисчисляемое: some *advice*."
      },
      {
       "t": "advices",
       "why": "У advice нет мн. ч.: some *advice*."
      },
      {
       "t": "an advice",
       "why": "advice — неисчисляемое, an не ставят: some *advice*."
      }
     ],
     "retry": {
      "q": "I need some ___ about trains to Paris.",
      "opts": [
       {
        "t": "information",
        "ok": true,
        "why": "information — неисчисляемое: some *information*."
       },
       {
        "t": "informations",
        "why": "У information нет мн. ч.: some *information*."
       },
       {
        "t": "an information",
        "why": "information — неисчисляемое, an не ставят: some *information*."
       }
      ]
     }
    },
    {
     "q": "Great! The news ___ really good!",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "news — неисчисляемое, хоть и на -s: The news *is*."
      },
      {
       "t": "are",
       "why": "news кончается на -s, но это не мн. ч.: The news *is*."
      }
     ],
     "retry": {
      "q": "Maths ___ my favourite subject.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "Учебные предметы — неисчисляемые: Maths *is*."
       },
       {
        "t": "are",
        "why": "maths кончается на -s, но это не мн. ч.: Maths *is*."
       }
      ]
     }
    },
    {
     "q": "We had a great ___ to Italy last summer.",
     "opts": [
      {
       "t": "trip",
       "ok": true,
       "why": "«Поездка» — исчисляемое *trip*: a great trip."
      },
      {
       "t": "travel",
       "why": "travel — неисчисляемое («путешествия вообще»), с a нельзя. Нужно a *trip*."
      },
      {
       "t": "travels",
       "why": "travel — неисчисляемое, у него нет мн. ч. «Поездка» — a *trip*."
      }
     ],
     "retry": {
      "q": "How was your ___ to Scotland?",
      "opts": [
       {
        "t": "trip",
        "ok": true,
        "why": "«Поездка» — исчисляемое *trip*: your trip to Scotland."
       },
       {
        "t": "travel",
        "why": "travel — неисчисляемое («путешествия вообще»). Об одной поездке — *trip*."
       },
       {
        "t": "travels",
        "why": "travel — неисчисляемое, у него нет мн. ч. Об одной поездке — *trip*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно посчитать или нет?",
   "hint": "Похожие по смыслу слова: одно исчисляемое (a suitcase), другое — неисчисляемое (luggage).",
   "items": [
    {
     "cols": [
      "Исчисляемые",
      "Неисчисляемые"
     ],
     "why": "suitcase, chair, trip, coin — исчисляемые; luggage, furniture, travel, money — неисчисляемые.",
     "cards": [
      {
       "t": "suitcase",
       "c": 0,
       "why": "Можно посчитать: two suitcases."
      },
      {
       "t": "luggage",
       "c": 1,
       "why": "Ловушка: luggage — неисчисляемое, без -s."
      },
      {
       "t": "chair",
       "c": 0,
       "why": "Можно посчитать: four chairs."
      },
      {
       "t": "furniture",
       "c": 1,
       "why": "Ловушка: furniture — неисчисляемое, без -s."
      },
      {
       "t": "trip",
       "c": 0,
       "why": "Можно посчитать: a trip, two trips."
      },
      {
       "t": "travel",
       "c": 1,
       "why": "Ловушка: travel — неисчисляемое, a travel нельзя."
      },
      {
       "t": "coin",
       "c": 0,
       "why": "Можно посчитать: five coins."
      },
      {
       "t": "money",
       "c": 1,
       "why": "Ловушка: money — неисчисляемое, без -s."
      }
     ],
     "retry": {
      "cols": [
       "Исчисляемые",
       "Неисчисляемые"
      ],
      "why": "bag, pen, car, room — исчисляемые; baggage, stationery, traffic, accommodation — неисчисляемые.",
      "cards": [
       {
        "t": "bag",
        "c": 0,
        "why": "Можно посчитать: two bags."
       },
       {
        "t": "baggage",
        "c": 1,
        "why": "Ловушка: baggage — неисчисляемое, без -s."
       },
       {
        "t": "pen",
        "c": 0,
        "why": "Можно посчитать: three pens."
       },
       {
        "t": "stationery",
        "c": 1,
        "why": "Ловушка: stationery (канцтовары) — неисчисляемое."
       },
       {
        "t": "car",
        "c": 0,
        "why": "Можно посчитать: ten cars."
       },
       {
        "t": "traffic",
        "c": 1,
        "why": "Ловушка: traffic — неисчисляемое, без -s."
       },
       {
        "t": "room",
        "c": 0,
        "why": "Можно посчитать: two rooms."
       },
       {
        "t": "accommodation",
        "c": 1,
        "why": "Ловушка: accommodation — неисчисляемое, без -s."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "hint": "Неисчисляемые (и на -s тоже: news, maths, measles) — глагол *is*. homework, housework — без -s.",
   "items": [
    {
     "q": "Look! Your luggage ___ (be) too heavy.",
     "answers": [
      "is",
      "'s"
     ],
     "why": "luggage — неисчисляемое: *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "luggage — неисчисляемое, это не мн. ч.: *is*."
      }
     ],
     "other": "Неисчисляемое — форма be в ед. ч.",
     "retry": {
      "q": "This furniture ___ (be) new — we bought it last week.",
      "answers": [
       "is",
       "'s"
      ],
      "why": "furniture — неисчисляемое: *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "furniture — неисчисляемое, это не мн. ч.: *is*."
       }
      ],
      "other": "Неисчисляемое — форма be в ед. ч."
     }
    },
    {
     "q": "Measles ___ (be) a dangerous illness.",
     "answers": [
      "is"
     ],
     "why": "Болезни — неисчисляемые: Measles *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "measles кончается на -s, но это не мн. ч.: *is*."
      }
     ],
     "other": "Болезнь — форма be в ед. ч.",
     "retry": {
      "q": "Physics ___ (be) difficult for me.",
      "answers": [
       "is"
      ],
      "why": "Учебные предметы — неисчисляемые: Physics *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "physics кончается на -s, но это не мн. ч.: *is*."
       }
      ],
      "other": "Предмет — форма be в ед. ч."
     }
    },
    {
     "q": "I've got a lot of ___ (homework) tonight.",
     "answers": [
      "homework"
     ],
     "why": "homework — неисчисляемое: a lot of *homework*.",
     "wrong": [
      {
       "a": [
        "homeworks"
       ],
       "why": "У homework нет мн. ч.: a lot of *homework*."
      }
     ],
     "other": "Неисчисляемое — без -s.",
     "retry": {
      "q": "We did all the ___ (housework) on Saturday.",
      "answers": [
       "housework"
      ],
      "why": "housework — неисчисляемое: all the *housework*.",
      "wrong": [
       {
        "a": [
         "houseworks"
        ],
        "why": "У housework нет мн. ч.: all the *housework*."
       }
      ],
      "other": "Неисчисляемое — без -s."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В туристическом центре",
   "hint": "information, accommodation, luggage, advice, money, news — без a и без -s; глагол *is*.",
   "items": [
    {
     "names": [
      "Max",
      "Ann"
     ],
     "scene": "Max has just arrived in York. Ann works at the tourist information centre.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! Can you give me some ___ about the city?",
       "opts": [
        {
         "t": "information",
         "ok": true,
         "why": "information — неисчисляемое, без a и без -s."
        },
        {
         "t": "informations",
         "why": "У information нет мн. ч.: some *information*."
        },
        {
         "t": "an information",
         "why": "information — неисчисляемое, an не ставят."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course. Are you looking for ___?",
       "opts": [
        {
         "t": "accommodation",
         "ok": true,
         "why": "accommodation — неисчисляемое, без a и без -s."
        },
        {
         "t": "accommodations",
         "why": "В британском английском accommodation — без -s."
        },
        {
         "t": "an accommodation",
         "why": "accommodation — неисчисляемое, an не ставят."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, something cheap. And where can I leave my ___?",
       "opts": [
        {
         "t": "luggage",
         "ok": true,
         "why": "luggage — неисчисляемое, без a и без -s."
        },
        {
         "t": "luggages",
         "why": "У luggage нет мн. ч.: my *luggage*."
        },
        {
         "t": "a luggage",
         "why": "luggage — неисчисляемое, a не ставят."
        }
       ]
      },
      {
       "who": 1,
       "t": "In the room over there. And here's some ___: don't drive in the city centre.",
       "opts": [
        {
         "t": "advice",
         "ok": true,
         "why": "advice — неисчисляемое, без a и без -s."
        },
        {
         "t": "advices",
         "why": "У advice нет мн. ч.: some *advice*."
        },
        {
         "t": "an advice",
         "why": "advice — неисчисляемое, an не ставят."
        }
       ]
      },
      {
       "who": 1,
       "t": "The traffic ___ terrible in the mornings.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "traffic — неисчисляемое: *is*."
        },
        {
         "t": "are",
         "why": "traffic — неисчисляемое, это не мн. ч.: *is*."
        }
       ]
      }
     ],
     "why": "information, accommodation, luggage, advice, traffic — неисчисляемые: без a, без -s, глагол is.",
     "retry": {
      "names": [
       "Olivia",
       "Jake"
      ],
      "scene": "Olivia and Jake are on holiday by the sea.",
      "lines": [
       {
        "who": 0,
        "t": "Have you heard? There's ___ bad news: it's going to rain tomorrow.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "news — неисчисляемое: *some* bad news."
         },
         {
          "t": "a",
          "why": "news — неисчисляемое, a не ставят: *some* bad news."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! But the weather ___ so nice today.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "weather — неисчисляемое: *is*."
         },
         {
          "t": "are",
          "why": "weather — неисчисляемое, это не мн. ч.: *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then let's go to the ___ now! It's our last sunny day.",
        "opts": [
         {
          "t": "seaside",
          "ok": true,
          "why": "seaside — неисчисляемое: the *seaside*."
         },
         {
          "t": "seasides",
          "why": "У seaside нет мн. ч.: the *seaside*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea. Have we got enough ___ for lunch at a café?",
        "opts": [
         {
          "t": "money",
          "ok": true,
          "why": "money — неисчисляемое, без a и без -s."
         },
         {
          "t": "moneys",
          "why": "У money нет мн. ч.: enough *money*."
         },
         {
          "t": "a money",
          "why": "money — неисчисляемое, a не ставят."
         }
        ]
       }
      ],
      "why": "news, weather, seaside, money — неисчисляемые: без a, без -s, глагол is."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Помни ловушки: advice, news, luggage, furniture, information, weather — неисчисляемые.",
   "items": [
    {
     "q": "Три слова — неисчисляемые, одно — исчисляемое. Найди его.",
     "cards": [
      {
       "t": "advice",
       "why": "Неисчисляемое: some advice."
      },
      {
       "t": "news",
       "why": "Неисчисляемое: the news is…"
      },
      {
       "t": "suitcase",
       "ok": true,
       "why": "Лишнее: suitcase — исчисляемое, two suitcases."
      },
      {
       "t": "furniture",
       "why": "Неисчисляемое: some furniture."
      }
     ],
     "why": "advice, news, furniture — неисчисляемые; suitcase — исчисляемое.",
     "retry": {
      "q": "Три слова — неисчисляемые, одно — исчисляемое. Найди его.",
      "cards": [
       {
        "t": "information",
        "why": "Неисчисляемое: some information."
       },
       {
        "t": "trip",
        "ok": true,
        "why": "Лишнее: trip — исчисляемое, a trip."
       },
       {
        "t": "luggage",
        "why": "Неисчисляемое: my luggage is…"
       },
       {
        "t": "homework",
        "why": "Неисчисляемое: a lot of homework."
       }
      ],
      "why": "information, luggage, homework — неисчисляемые; trip — исчисляемое."
     }
    },
    {
     "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "some good news",
       "why": "Верно: news без a."
      },
      {
       "t": "a lot of homework",
       "why": "Верно: homework без -s."
      },
      {
       "t": "a useful advice",
       "ok": true,
       "why": "Ошибка: advice без a — some useful advice."
      },
      {
       "t": "new furniture",
       "why": "Верно: furniture без -s."
      }
     ],
     "why": "Слова-ловушки — без a и без -s.",
     "retry": {
      "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "some information",
        "why": "Верно: information без -s."
       },
       {
        "t": "heavy luggage",
        "why": "Верно: luggage без -s."
       },
       {
        "t": "a bad weather",
        "ok": true,
        "why": "Ошибка: weather без a — bad weather."
       },
       {
        "t": "cheap accommodation",
        "why": "Верно: accommodation без a."
       }
      ],
      "why": "Слова-ловушки — без a и без -s."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди неисчисляемые",
   "hint": "Неисчисляемые: ловушки (news, weather…), предметы, языки, игры, болезни, природа, составные (homework, countryside).",
   "items": [
    {
     "task": "Нажми на все неисчисляемые существительные.",
     "text": "I love the countryside. Last summer we stayed in a small house near a lake. The weather was perfect and there was no traffic. Every evening we listened to the news and played chess. I forgot all about my homework!",
     "ok": [
      3,
      16,
      23,
      30,
      33,
      39
     ],
     "notes": {
      "11": "house — исчисляемое: a small house."
     },
     "why": "Неисчисляемые: countryside, weather, traffic, news, chess, homework.",
     "retry": {
      "task": "Нажми на все неисчисляемые существительные.",
      "text": "My cousin has got flu, so we can't go to the seaside tomorrow. Cycling is his favourite sport, but now he can't ride his bike. So he's learning Chinese and helping with the housework.",
      "ok": [
       4,
       11,
       13,
       28,
       33
      ],
      "notes": {
       "17": "sport — здесь исчисляемое: his favourite sport (один вид спорта).",
       "24": "bike — исчисляемое: his bike."
      },
      "why": "Неисчисляемые: flu, seaside, cycling, Chinese, housework."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи то же другим словом",
   "hint": "luggage, furniture, advice, information — неисчисляемые: без -s, глагол *is*, this (не these).",
   "items": [
    {
     "src": "My suitcases are very heavy.",
     "task": "Скажи то же со словом luggage.",
     "answers": [
      "My luggage is very heavy."
     ],
     "why": "luggage — неисчисляемое: My *luggage is* very heavy.",
     "wrong": [
      {
       "a": [
        "My luggages are very heavy.",
        "My luggage are very heavy."
       ],
       "why": "luggage — без -s, глагол в ед. ч.: My luggage *is*."
      }
     ],
     "other": "My luggage … very heavy.",
     "retry": {
      "src": "These chairs and tables are new.",
      "task": "Скажи то же со словом furniture. Начни с This…",
      "answers": [
       "This furniture is new."
      ],
      "why": "furniture — неисчисляемое: *This furniture is* new.",
      "wrong": [
       {
        "a": [
         "These furnitures are new.",
         "This furniture are new.",
         "These furniture are new.",
         "These furniture is new."
        ],
        "why": "furniture — без -s, с this, глагол в ед. ч.: This furniture *is* new."
       }
      ],
      "other": "This furniture … new."
     }
    },
    {
     "src": "Here are some tips for your trip.",
     "task": "Скажи то же со словом advice. Начни с Here is…",
     "answers": [
      "Here is some advice for your trip.",
      "Here's some advice for your trip."
     ],
     "why": "advice — неисчисляемое: Here *is some advice*.",
     "wrong": [
      {
       "a": [
        "Here is some advices for your trip.",
        "Here are some advices for your trip.",
        "Here is an advice for your trip.",
        "Here is a advice for your trip."
       ],
       "why": "advice — без -s и без a: Here is *some advice*."
      }
     ],
     "other": "Here is some … for your trip.",
     "retry": {
      "src": "These facts about the hotel are useful.",
      "task": "Скажи то же со словом information. Начни с This…",
      "answers": [
       "This information about the hotel is useful."
      ],
      "why": "information — неисчисляемое: *This information* … *is* useful.",
      "wrong": [
       {
        "a": [
         "These informations about the hotel are useful.",
         "This information about the hotel are useful.",
         "These information about the hotel are useful."
        ],
        "why": "information — без -s, с this, глагол в ед. ч.: This information … *is*."
       }
      ],
      "other": "This information about the hotel … useful."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Ловушки, предметы, болезни, составные слова — без a, без -s, глагол *is*.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "Physics is my favourite subject.",
       "ok": true,
       "why": "Верно: предмет — неисчисляемое, is.",
       "brief": "Physics is."
      },
      {
       "s": "We had a terrible weather in Wales.",
       "ok": false,
       "why": "weather — без a: We had terrible weather.",
       "brief": "Да: без a."
      },
      {
       "s": "Measles is a serious illness.",
       "ok": true,
       "why": "Верно: болезнь — неисчисляемое, is.",
       "brief": "Measles is."
      },
      {
       "s": "How much luggage have you got?",
       "ok": true,
       "why": "Верно: luggage — неисчисляемое, how much.",
       "brief": "much luggage."
      },
      {
       "s": "I need an information about flights.",
       "ok": false,
       "why": "information — без an: I need some information.",
       "brief": "Да: some information."
      },
      {
       "s": "The countryside is beautiful in May.",
       "ok": true,
       "why": "Верно: countryside — неисчисляемое, is.",
       "brief": "countryside is."
      }
     ],
     "why": "physics, measles, luggage, countryside — неисчисляемые; weather и information — без a.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "Economics is a difficult subject.",
        "ok": true,
        "why": "Верно: предмет — неисчисляемое, is.",
        "brief": "Economics is."
       },
       {
        "s": "He gave me a good advice.",
        "ok": false,
        "why": "advice — без a: He gave me some good advice.",
        "brief": "Да: some good advice."
       },
       {
        "s": "Flu is common in winter.",
        "ok": true,
        "why": "Верно: болезнь — неисчисляемое, is.",
        "brief": "Flu is."
       },
       {
        "s": "How much money have you got?",
        "ok": true,
        "why": "Верно: money — неисчисляемое, how much.",
        "brief": "much money."
       },
       {
        "s": "The news are on at nine.",
        "ok": false,
        "why": "news — неисчисляемое: The news is on at nine.",
        "brief": "Да: the news is."
       },
       {
        "s": "We had a great travel to Spain.",
        "ok": false,
        "why": "travel — без a; «поездка» — a trip: We had a great trip.",
        "brief": "Да: a great trip."
       }
      ],
      "why": "economics, flu, money — неисчисляемые; advice, news, travel — без a, глагол is."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ловушки — без a / an и без -s. Слова на -s (news, maths) — глагол *is*.",
   "items": [
    {
     "s": "Can you give me an advice?",
     "bad": 4,
     "fix": [
      "some"
     ],
     "why": "advice — неисчисляемое: some advice.",
     "wrong": [
      {
       "a": [
        "a"
       ],
       "why": "advice — неисчисляемое, a тоже нельзя: *some* advice."
      }
     ],
     "retry": {
      "s": "I'd like an information about buses.",
      "bad": 2,
      "fix": [
       "some"
      ],
      "why": "information — неисчисляемое: some information.",
      "wrong": [
       {
        "a": [
         "a"
        ],
        "why": "information — неисчисляемое, a тоже нельзя: *some* information."
       }
      ]
     }
    },
    {
     "s": "The news are on TV at six.",
     "bad": 2,
     "fix": [
      "is"
     ],
     "why": "news — неисчисляемое: The news *is*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "news — неисчисляемое: нужна форма ед. ч. — *is*."
      }
     ],
     "retry": {
      "s": "Maths are my best subject.",
      "bad": 1,
      "fix": [
       "is"
      ],
      "why": "Учебный предмет — неисчисляемое: Maths *is*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Предмет — неисчисляемое: нужна форма ед. ч. — *is*."
       }
      ]
     }
    },
    {
     "s": "We have a lot of homeworks this week.",
     "bad": 5,
     "fix": [
      "homework"
     ],
     "why": "homework — неисчисляемое: a lot of *homework*.",
     "wrong": [],
     "retry": {
      "s": "Our hotel room had very old furnitures.",
      "bad": 6,
      "fix": [
       "furniture"
      ],
      "why": "furniture — неисчисляемое: old *furniture*.",
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди пару",
   "hint": "Слева — исчисляемое слово (одна вещь), справа — неисчисляемое слово-ловушка с близким смыслом.",
   "items": [
    {
     "pairs": [
      {
       "l": "a suitcase",
       "r": "luggage",
       "why": "a suitcase — чемодан; все чемоданы вместе — luggage."
      },
      {
       "l": "a chair",
       "r": "furniture",
       "why": "a chair — стул; мебель вообще — furniture."
      },
      {
       "l": "a trip",
       "r": "travel",
       "why": "a trip — поездка; путешествия вообще — travel."
      },
      {
       "l": "a coin",
       "r": "money",
       "why": "a coin — монета; деньги — money."
      },
      {
       "l": "a tip",
       "r": "advice",
       "why": "a tip — совет-подсказка; советы — advice."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "a fact",
        "r": "information",
        "why": "a fact — факт; сведения — information."
       },
       {
        "l": "a job",
        "r": "work",
        "why": "a job — должность, место работы; работа вообще — work."
       },
       {
        "l": "a hotel room",
        "r": "accommodation",
        "why": "a hotel room — номер; жильё — accommodation."
       },
       {
        "l": "a pen",
        "r": "stationery",
        "why": "a pen — ручка; канцтовары — stationery."
       },
       {
        "l": "a car",
        "r": "traffic",
        "why": "a car — машина; движение на дороге — traffic."
       }
      ]
     }
    }
   ]
  }
 ]
};
