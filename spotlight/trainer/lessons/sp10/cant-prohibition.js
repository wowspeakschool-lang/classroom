/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-cant-prohibition",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "can (permission/request)",
 "title": "You can't park here — запрет с can't",
 "video": "10+/Can, can't - permission and possibility+holiday travel rules.mp4",
 "memo": {
  "rule": "*can't* + глагол = «{r:нельзя}». Так говорят о правилах и запретах: в парке, в школе, в поездке, на табличках.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:can}\nможно",
     "You {g:can} camp here.\nЗдесь можно ставить палатки."
    ],
    [
     "{r:can't}\nнельзя",
     "You {r:can't} light fires here.\nЗдесь нельзя разводить костры."
    ]
   ]
  },
  "tables": [
   {
    "title": "Одна форма для всех",
    "head": [
     "Кто",
     "Пример"
    ],
    "rows": [
     [
      "I, you,\nwe, they",
      "We {r:can't} swim here.\nНам здесь нельзя купаться."
     ],
     [
      "he, she, it",
      "He {r:can't} {b:take} his dog inside.\nЕму нельзя брать собаку внутрь."
     ]
    ]
   },
   {
    "title": "Спросили — отказали",
    "head": [
     "Вопрос",
     "Ответ «нет»"
    ],
    "rows": [
     [
      "Can we feed the ducks?\nМожно покормить уток?",
      "No, you {r:can't}.\nНет, нельзя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You don't can swim here.",
    "good": "You can't swim here.",
    "why": "С can не нужен don't: просто can't."
   },
   {
    "bad": "She can't takes photos.",
    "good": "She can't take photos.",
    "why": "После can't — глагол без -s."
   },
   {
    "bad": "You can't to drop litter.",
    "good": "You can't drop litter.",
    "why": "После can't — глагол без to."
   }
  ],
  "remember": "{r:can't} = {r:cannot} = «нельзя». Полная форма пишется *слитно*: cannot.",
  "note": "Запрет можно сказать и через mustn't: You mustn't drop litter. — Нельзя мусорить.",
  "examples": [
   {
    "en": "You can't park here.",
    "ru": "Здесь нельзя парковаться."
   },
   {
    "en": "Visitors can't feed the animals.",
    "ru": "Посетителям нельзя кормить животных."
   },
   {
    "en": "Can I bring my dog? — Sorry, you can't.",
    "ru": "Можно взять с собой собаку? — Извините, нельзя."
   },
   {
    "en": "You can't pick flowers in the national park.",
    "ru": "В национальном парке нельзя рвать цветы."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "q": "There's a bin over there. You ___ drop litter in the park.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Мусорить нельзя — запрет: *can't*."
      },
      {
       "t": "don't can",
       "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
      },
      {
       "t": "can",
       "why": "*can* — «можно». Но мусорить в парке, конечно, нельзя: *can't*."
      }
     ],
     "retry": {
      "q": "This path is for walkers only. You ___ ride bikes on it.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Ездить на велосипеде нельзя — запрет: *can't*."
       },
       {
        "t": "don't can",
        "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
       },
       {
        "t": "can",
        "why": "*can* — «можно». А дорожка только для пешеходов: *can't*."
       }
      ]
     }
    },
    {
     "q": "Visitors can't ___ the animals in the safari park.",
     "opts": [
      {
       "t": "feed",
       "ok": true,
       "why": "После can't — глагол без to: *can't feed*."
      },
      {
       "t": "to feed",
       "why": "После can't to не ставят: *can't feed*."
      },
      {
       "t": "feeding",
       "why": "После can't — глагол без -ing: *can't feed*."
      }
     ],
     "retry": {
      "q": "Tourists can't ___ fires in the forest.",
      "opts": [
       {
        "t": "light",
        "ok": true,
        "why": "После can't — глагол без to: *can't light*."
       },
       {
        "t": "to light",
        "why": "После can't to не ставят: *can't light*."
       },
       {
        "t": "lighting",
        "why": "После can't — глагол без -ing: *can't light*."
       }
      ]
     }
    },
    {
     "q": "Sam ___ take his phone into the exam room.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Запрет, форма одна для всех: Sam *can't* take…"
      },
      {
       "t": "doesn't can",
       "why": "С can не нужен doesn't — даже с he / she. Просто *can't*."
      },
      {
       "t": "not can",
       "why": "*not can* — так не говорят. not ставится после can и сливается с ним: *can't*."
      }
     ],
     "retry": {
      "q": "Ella ___ bring her dog into the café.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Запрет, форма одна для всех: Ella *can't* bring…"
       },
       {
        "t": "doesn't can",
        "why": "С can не нужен doesn't — даже с he / she. Просто *can't*."
       },
       {
        "t": "not can",
        "why": "*not can* — так не говорят. not ставится после can и сливается с ним: *can't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где какое правило?",
   "say": "Соедини место и запрет, который там действует.",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "In the library,",
       "r": "you can't talk loudly.",
       "why": "В библиотеке нельзя громко разговаривать."
      },
      {
       "l": "In the national park,",
       "r": "you can't light fires.",
       "why": "В национальном парке нельзя разводить костры."
      },
      {
       "l": "At the swimming pool,",
       "r": "you can't run near the water.",
       "why": "У бассейна нельзя бегать возле воды."
      },
      {
       "l": "In the museum,",
       "r": "you can't touch the paintings.",
       "why": "В музее нельзя трогать картины."
      },
      {
       "l": "On the plane,",
       "r": "you can't use your phone during take-off.",
       "why": "В самолёте нельзя пользоваться телефоном во время взлёта."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "At the zoo,",
        "r": "you can't feed the animals.",
        "why": "В зоопарке нельзя кормить животных."
       },
       {
        "l": "In the cinema,",
        "r": "you can't talk during the film.",
        "why": "В кинотеатре нельзя разговаривать во время фильма."
       },
       {
        "l": "At school,",
        "r": "you can't use your phone in class.",
        "why": "В школе нельзя пользоваться телефоном на уроке."
       },
       {
        "l": "In the forest,",
        "r": "you can't cut down trees.",
        "why": "В лесу нельзя рубить деревья."
       },
       {
        "l": "On the beach,",
        "r": "you can't leave your rubbish.",
        "why": "На пляже нельзя оставлять мусор."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "can или can't?",
   "say": "Впиши can или can't. В последнем предложении — can't и глагол из скобок.",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "q": "This is a protected area. You ___ cut down trees here.",
     "answers": [
      "can't",
      "cannot",
      "mustn't",
      "must not"
     ],
     "why": "Охраняемая территория — рубить деревья нельзя: *can't*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*can* — «можно». А в охраняемой зоне рубить деревья нельзя: *can't*."
      },
      {
       "a": [
        "don't",
        "can not"
       ],
       "why": "«Нельзя» — *can't* или слитно *cannot*."
      }
     ],
     "other": "Разрешено — *can*, запрещено — *can't* (cannot) + глагол без to.",
     "retry": {
      "q": "There are turtle nests on this beach. You ___ walk on the sand at night.",
      "answers": [
       "can't",
       "cannot",
       "mustn't",
       "must not"
      ],
      "why": "Здесь гнёзда черепах — ходить по песку ночью нельзя: *can't*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "*can* — «можно». А на пляже гнёзда черепах: *can't*."
       },
       {
        "a": [
         "don't",
         "can not"
        ],
        "why": "«Нельзя» — *can't* или слитно *cannot*."
       }
      ],
      "other": "Разрешено — *can*, запрещено — *can't* (cannot) + глагол без to."
     }
    },
    {
     "q": "Swimming is allowed in this lake. You ___ swim here.",
     "answers": [
      "can",
      "may"
     ],
     "why": "Купаться разрешено: *can*.",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "*can't* — «нельзя». А купаться как раз разрешено: *can*."
      }
     ],
     "other": "Разрешено — *can*, запрещено — *can't* (cannot) + глагол без to.",
     "retry": {
      "q": "Picnics are welcome in this park. You ___ have lunch here.",
      "answers": [
       "can",
       "may"
      ],
      "why": "Пикники здесь приветствуются: *can*.",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "*can't* — «нельзя». А пикники как раз приветствуются: *can*."
       }
      ],
      "other": "Разрешено — *can*, запрещено — *can't* (cannot) + глагол без to."
     }
    },
    {
     "q": "Visitors ___ (not / feed) the dolphins.",
     "answers": [
      "can't feed",
      "cannot feed",
      "mustn't feed",
      "must not feed"
     ],
     "why": "Запрет: *can't feed* — глагол без to и без -s.",
     "wrong": [
      {
       "a": [
        "don't can feed"
       ],
       "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
      },
      {
       "a": [
        "can't to feed",
        "cannot to feed"
       ],
       "why": "После can't to не ставят: *can't feed*."
      },
      {
       "a": [
        "can't feeds",
        "cannot feeds"
       ],
       "why": "После can't — глагол без -s: *can't feed*."
      }
     ],
     "other": "Разрешено — *can*, запрещено — *can't* (cannot) + глагол без to.",
     "retry": {
      "q": "Fans ___ (not / take) bottles into the stadium.",
      "answers": [
       "can't take",
       "cannot take",
       "mustn't take",
       "must not take"
      ],
      "why": "Запрет: *can't take* — глагол без to и без -s.",
      "wrong": [
       {
        "a": [
         "don't can take"
        ],
        "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
       },
       {
        "a": [
         "can't to take",
         "cannot to take"
        ],
        "why": "После can't to не ставят: *can't take*."
       },
       {
        "a": [
         "can't takes",
         "cannot takes"
        ],
        "why": "После can't — глагол без -s: *can't take*."
       }
      ],
      "other": "Разрешено — *can*, запрещено — *can't* (cannot) + глагол без to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Правила кемпинга",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "names": [
      "Nick",
      "Mrs Lake"
     ],
     "scene": "Ник с семьёй приехал в кемпинг. Миссис Лейк рассказывает правила.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! Can we put our tent near the lake?"
      },
      {
       "who": 1,
       "t": "Yes, you can. But you ___ light fires anywhere on the campsite.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Костры запрещены: *can't*."
        },
        {
         "t": "don't can",
         "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, OK. Can we bring our dog?"
      },
      {
       "who": 1,
       "t": "Sorry, you ___. Dogs aren't allowed here.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Отказ — короткий ответ: *Sorry, you can't.*"
        },
        {
         "t": "don't",
         "why": "На вопрос с can отвечают с can: *Sorry, you can't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Can we swim in the lake?"
      },
      {
       "who": 1,
       "t": "Yes, but children can't ___ without an adult.",
       "opts": [
        {
         "t": "swim",
         "ok": true,
         "why": "После can't — глагол без -s: *can't swim*."
        },
        {
         "t": "swims",
         "why": "После can't глагол не меняется: *swim*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And can we play music in the evening?"
      },
      {
       "who": 1,
       "t": "Yes, but you ___ play it after ten o'clock.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "После десяти — нельзя: *can't*."
        },
        {
         "t": "not can",
         "why": "*not can* — так не говорят. not ставится после can и сливается с ним: *can't*."
        }
       ]
      }
     ],
     "why": "Запрет — *can't* + глагол без to и -s. Без don't / doesn't.",
     "retry": {
      "names": [
       "Lily",
       "Mr Reed"
      ],
      "scene": "Лили с классом пришла в ботанический сад. Мистер Рид рассказывает правила.",
      "lines": [
       {
        "who": 0,
        "t": "Good morning! Can we walk on the grass?"
       },
       {
        "who": 1,
        "t": "Yes, you can. But you ___ pick the flowers.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Рвать цветы запрещено: *can't*."
         },
         {
          "t": "don't can",
          "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can we have a picnic here?"
       },
       {
        "who": 1,
        "t": "Sorry, you ___. There's a picnic area near the gate.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Отказ — короткий ответ: *Sorry, you can't.*"
         },
         {
          "t": "don't",
          "why": "На вопрос с can отвечают с can: *Sorry, you can't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Can we go into the glasshouse?"
       },
       {
        "who": 1,
        "t": "Yes, but visitors can't ___ the plants there.",
        "opts": [
         {
          "t": "touch",
          "ok": true,
          "why": "После can't — глагол без -s: *can't touch*."
         },
         {
          "t": "touches",
          "why": "После can't глагол не меняется: *touch*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And can we take photos?"
       },
       {
        "who": 1,
        "t": "Yes, but you ___ use the flash.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Вспышку нельзя: *can't*."
         },
         {
          "t": "not can",
          "why": "*not can* — так не говорят. not ставится после can и сливается с ним: *can't*."
         }
        ]
       }
      ],
      "why": "Запрет — *can't* + глагол без to и -s. Без don't / doesn't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи правило с can't",
   "say": "Перепиши правило с can't. Можно писать и cannot.",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "src": "Don't park here.",
     "task": "Начни так: You …",
     "answers": [
      "You can't park here.",
      "You cannot park here."
     ],
     "why": "«Не паркуйтесь» = «Здесь нельзя парковаться»: *You can't park* here.",
     "wrong": [
      {
       "a": [
        "You don't can park here."
       ],
       "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
      },
      {
       "a": [
        "You can't to park here."
       ],
       "why": "После can't to не ставят: *can't park*."
      }
     ],
     "other": "Запрет — *can't* + глагол без to: You can't park here.",
     "retry": {
      "src": "Don't pick the flowers.",
      "task": "Начни так: You …",
      "answers": [
       "You can't pick the flowers.",
       "You cannot pick the flowers."
      ],
      "why": "«Не рвите цветы» = «Нельзя рвать цветы»: *You can't pick* the flowers.",
      "wrong": [
       {
        "a": [
         "You don't can pick the flowers."
        ],
        "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
       },
       {
        "a": [
         "You can't to pick the flowers."
        ],
        "why": "После can't to не ставят: *can't pick*."
       }
      ],
      "other": "Запрет — *can't* + глагол без to: You can't park here."
     }
    },
    {
     "src": "Visitors are not allowed to feed the animals.",
     "task": "Начни так: Visitors …",
     "answers": [
      "Visitors can't feed the animals.",
      "Visitors cannot feed the animals."
     ],
     "why": "«Не разрешается» = *can't*: Visitors *can't feed* the animals.",
     "wrong": [
      {
       "a": [
        "Visitors don't can feed the animals."
       ],
       "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
      },
      {
       "a": [
        "Visitors can't to feed the animals."
       ],
       "why": "После can't to не ставят: *can't feed*."
      }
     ],
     "other": "Запрет — *can't* + глагол без to: You can't park here.",
     "retry": {
      "src": "Tourists are not allowed to climb the old wall.",
      "task": "Начни так: Tourists …",
      "answers": [
       "Tourists can't climb the old wall.",
       "Tourists cannot climb the old wall."
      ],
      "why": "«Не разрешается» = *can't*: Tourists *can't climb* the old wall.",
      "wrong": [
       {
        "a": [
         "Tourists don't can climb the old wall."
        ],
        "why": "С can не нужен don't / doesn't. «Нельзя» — просто *can't*."
       },
       {
        "a": [
         "Tourists can't to climb the old wall."
        ],
        "why": "После can't to не ставят: *can't climb*."
       }
      ],
      "other": "Запрет — *can't* + глагол без to: You can't park here."
     }
    },
    {
     "src": "Ben's mum: \"No computer games after nine, Ben!\"",
     "task": "Начни так: Ben …",
     "answers": [
      "Ben can't play computer games after nine.",
      "Ben cannot play computer games after nine."
     ],
     "why": "Запрет для Бена: *Ben can't play* computer games after nine. Глагол без -s.",
     "wrong": [
      {
       "a": [
        "Ben can't plays computer games after nine."
       ],
       "why": "После can't — глагол без -s: *can't play*."
      },
      {
       "a": [
        "Ben doesn't can play computer games after nine."
       ],
       "why": "С can не нужен doesn't: *Ben can't play*."
      }
     ],
     "other": "Запрет: *Ben can't play* computer games after nine.",
     "retry": {
      "src": "Kim's dad: \"No sweets before dinner, Kim!\"",
      "task": "Начни так: Kim …",
      "answers": [
       "Kim can't eat sweets before dinner.",
       "Kim cannot eat sweets before dinner.",
       "Kim can't have sweets before dinner.",
       "Kim cannot have sweets before dinner."
      ],
      "why": "Запрет для Ким: *Kim can't eat* sweets before dinner. Глагол без -s.",
      "wrong": [
       {
        "a": [
         "Kim can't eats sweets before dinner."
        ],
        "why": "После can't — глагол без -s: *can't eat*."
       },
       {
        "a": [
         "Kim doesn't can eat sweets before dinner."
        ],
        "why": "С can не нужен doesn't: *Kim can't eat*."
       }
      ],
      "other": "Запрет: *Kim can't eat* sweets before dinner."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно или нельзя?",
   "say": "Как сказать это по-английски — с can или с can't?",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "cols": [
      "Можно — can",
      "Нельзя — can't"
     ],
     "cards": [
      {
       "t": "Здесь можно ставить палатки.",
       "c": 0,
       "why": "«Можно» — You *can* camp here."
      },
      {
       "t": "Здесь нельзя рвать цветы.",
       "c": 1,
       "why": "«Нельзя» — You *can't* pick flowers here."
      },
      {
       "t": "Тут нельзя кормить животных.",
       "c": 1,
       "why": "«Нельзя» — You *can't* feed the animals."
      },
      {
       "t": "Здесь можно ловить рыбу.",
       "c": 0,
       "why": "«Можно» — You *can* fish here."
      },
      {
       "t": "Нельзя оставлять мусор на пляже.",
       "c": 1,
       "why": "«Нельзя» — You *can't* leave rubbish on the beach."
      },
      {
       "t": "По этой дорожке можно ездить на велосипеде.",
       "c": 0,
       "why": "«Можно» — You *can* ride a bike on this path."
      }
     ],
     "why": "«Можно» — *can*, «нельзя» — *can't*.",
     "retry": {
      "cols": [
       "Можно — can",
       "Нельзя — can't"
      ],
      "cards": [
       {
        "t": "Здесь можно купаться.",
        "c": 0,
        "why": "«Можно» — You *can* swim here."
       },
       {
        "t": "Здесь нельзя разводить костёр.",
        "c": 1,
        "why": "«Нельзя» — You *can't* light a fire here."
       },
       {
        "t": "В музее нельзя фотографировать.",
        "c": 1,
        "why": "«Нельзя» — You *can't* take photos in the museum."
       },
       {
        "t": "Здесь можно устроить пикник.",
        "c": 0,
        "why": "«Можно» — You *can* have a picnic here."
       },
       {
        "t": "Нельзя рубить деревья в лесу.",
        "c": 1,
        "why": "«Нельзя» — You *can't* cut down trees in the forest."
       },
       {
        "t": "На этом озере можно кататься на лодке.",
        "c": 0,
        "why": "«Можно» — You *can* go boating on this lake."
       }
      ],
      "why": "«Можно» — *can*, «нельзя» — *can't*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "s": "She can't takes her dog into the shop.",
     "bad": 2,
     "fix": [
      "take"
     ],
     "why": "После can't — глагол без -s: *can't take*.",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "После can't to не ставят: *take*."
      }
     ],
     "pick": {
      "1": "can't здесь верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "He can't uses his phone in class.",
      "bad": 2,
      "fix": [
       "use"
      ],
      "why": "После can't — глагол без -s: *can't use*.",
      "wrong": [
       {
        "a": [
         "to use"
        ],
        "why": "После can't to не ставят: *use*."
       }
      ],
      "pick": {
       "1": "can't здесь верно. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "This parking space is for buses only. You can park here.",
     "bad": 8,
     "fix": [
      "can't",
      "cannot"
     ],
     "why": "Место только для автобусов — значит, вам парковаться нельзя: *can't*.",
     "wrong": [
      {
       "a": [
        "don't",
        "not"
       ],
       "why": "«Нельзя» — *can't* (cannot)."
      }
     ],
     "pick": {
      "6": "only — верно: место только для автобусов. Ошибка в другом слове."
     },
     "retry": {
      "s": "Look at the No fishing sign! You can fish here.",
      "bad": 7,
      "fix": [
       "can't",
       "cannot"
      ],
      "why": "Табличка No fishing — рыбачить нельзя: *can't*.",
      "wrong": [
       {
        "a": [
         "don't",
         "not"
        ],
        "why": "«Нельзя» — *can't* (cannot)."
       }
      ],
      "pick": {
       "5": "sign — верно, это табличка. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "You can't feeding the animals at the zoo.",
     "bad": 2,
     "fix": [
      "feed"
     ],
     "why": "После can't — глагол без -ing: *can't feed*.",
     "wrong": [
      {
       "a": [
        "to feed"
       ],
       "why": "После can't to не ставят: *feed*."
      }
     ],
     "pick": {
      "1": "can't здесь верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "You can't lighting fires on the beach.",
      "bad": 2,
      "fix": [
       "light"
      ],
      "why": "После can't — глагол без -ing: *can't light*.",
      "wrong": [
       {
        "a": [
         "to light"
        ],
        "why": "После can't to не ставят: *light*."
       }
      ],
      "pick": {
       "1": "can't здесь верно. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли понято правило?",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "q": "Верно ли переведено каждое правило?",
     "rows": [
      {
       "s": "You can't swim here. — Здесь нельзя купаться.",
       "ok": true,
       "why": "can't — «нельзя». Верно.",
       "brief": "can't — «нельзя»."
      },
      {
       "s": "You can camp here. — Здесь нельзя ставить палатки.",
       "ok": false,
       "why": "can — «можно»: «Здесь *можно* ставить палатки».",
       "brief": "can — «можно»."
      },
      {
       "s": "Visitors can't take photos. — Посетителям нельзя фотографировать.",
       "ok": true,
       "why": "can't — «нельзя». Верно.",
       "brief": "can't — «нельзя»."
      },
      {
       "s": "You can't park here. — Здесь можно парковаться.",
       "ok": false,
       "why": "can't — «нельзя»: «Здесь *нельзя* парковаться».",
       "brief": "can't — «нельзя»."
      },
      {
       "s": "Cars cannot enter the park. — Машинам нельзя въезжать в парк.",
       "ok": true,
       "why": "cannot = can't — «нельзя». Верно.",
       "brief": "cannot = can't."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*can* — «можно», *can't* / *cannot* — «нельзя».",
     "retry": {
      "q": "Верно ли переведено каждое правило?",
      "rows": [
       {
        "s": "You can't fish in this river. — В этой реке нельзя ловить рыбу.",
        "ok": true,
        "why": "can't — «нельзя». Верно.",
        "brief": "can't — «нельзя»."
       },
       {
        "s": "You can ride bikes here. — Здесь нельзя кататься на велосипеде.",
        "ok": false,
        "why": "can — «можно»: «Здесь *можно* кататься на велосипеде».",
        "brief": "can — «можно»."
       },
       {
        "s": "Dogs can't come into the shop. — Собакам нельзя в магазин.",
        "ok": true,
        "why": "can't — «нельзя». Верно.",
        "brief": "can't — «нельзя»."
       },
       {
        "s": "You can't eat in the library. — В библиотеке можно есть.",
        "ok": false,
        "why": "can't — «нельзя»: «В библиотеке *нельзя* есть».",
        "brief": "can't — «нельзя»."
       },
       {
        "s": "Children cannot swim without an adult. — Детям нельзя плавать без взрослых.",
        "ok": true,
        "why": "cannot = can't — «нельзя». Верно.",
        "brief": "cannot = can't."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*can* — «можно», *can't* / *cannot* — «нельзя»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери правило",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Запрет «нельзя» — *can't* (cannot) + глагол без to и без -s. Одна форма для всех: I / he / they *can't*. Без don't и doesn't.",
   "items": [
    {
     "ru": "Здесь нельзя кататься на скейтборде.",
     "words": [
      "you",
      "can't",
      "skateboard",
      "here"
     ],
     "answer": "You can't skateboard here.",
     "why": "Запрет: *You can't skateboard* here.",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "С can не нужен don't: просто can't."
     },
     "other": "Запрет: кто + *can't* + глагол без to + остальное.",
     "retry": {
      "ru": "Здесь нельзя ловить рыбу.",
      "words": [
       "you",
       "can't",
       "fish",
       "here"
      ],
      "answer": "You can't fish here.",
      "why": "Запрет: *You can't fish* here.",
      "extra": [
       "don't"
      ],
      "extraWhy": {
       "don't": "С can не нужен don't: просто can't."
      },
      "other": "Запрет: кто + *can't* + глагол без to + остальное."
     }
    },
    {
     "ru": "В заповеднике нельзя рвать цветы.",
     "words": [
      "you",
      "can't",
      "pick",
      "flowers",
      "in",
      "the",
      "nature",
      "reserve"
     ],
     "answer": "You can't pick flowers in the nature reserve.",
     "why": "Запрет: *You can't pick* flowers…",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После can't to не ставят."
     },
     "alt": [
      "In the nature reserve, you can't pick flowers."
     ],
     "other": "Запрет: кто + *can't* + глагол без to + остальное.",
     "retry": {
      "ru": "В музее нельзя трогать картины.",
      "words": [
       "you",
       "can't",
       "touch",
       "the",
       "paintings",
       "in",
       "the",
       "museum"
      ],
      "answer": "You can't touch the paintings in the museum.",
      "why": "Запрет: *You can't touch* the paintings…",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После can't to не ставят."
      },
      "alt": [
       "In the museum, you can't touch the paintings."
      ],
      "other": "Запрет: кто + *can't* + глагол без to + остальное."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Запрет «нельзя» — *can't* + глагол. Но *I can't swim* может значить и «я не умею» — это уже не правило.",
   "items": [
    {
     "q": "Четыре предложения — запреты «нельзя». Одно — нет. Найди его.",
     "cards": [
      {
       "t": "You can't swim here.",
       "why": "Подходит: «Здесь нельзя купаться» — запрет."
      },
      {
       "t": "Visitors can't feed the bears.",
       "why": "Подходит: «Посетителям нельзя кормить медведей» — запрет."
      },
      {
       "t": "You can camp here.",
       "why": "Лишнее: can — «можно». Это разрешение, а не запрет.",
       "ok": true
      },
      {
       "t": "Cyclists can't use this path.",
       "why": "Подходит: «Велосипедистам нельзя ездить по этой дорожке» — запрет."
      },
      {
       "t": "You cannot light fires.",
       "why": "Подходит: cannot = can't, «нельзя разводить костры» — запрет."
      }
     ],
     "why": "Запрет — *can't*. *can* — разрешение.",
     "retry": {
      "q": "Четыре предложения — правила-запреты. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "You can't park here.",
        "why": "Подходит: «Здесь нельзя парковаться» — запрет."
       },
       {
        "t": "I can't swim very well.",
        "why": "Лишнее: «Я не очень хорошо плаваю» — это о том, что человек не умеет, а не о правиле.",
        "ok": true
       },
       {
        "t": "Dogs can't come into the café.",
        "why": "Подходит: «Собакам нельзя в кафе» — запрет."
       },
       {
        "t": "You can't pick the flowers.",
        "why": "Подходит: «Нельзя рвать цветы» — запрет."
       },
       {
        "t": "Visitors cannot touch the exhibits.",
        "why": "Подходит: «Посетителям нельзя трогать экспонаты» — запрет."
       }
      ],
      "why": "Правила-запреты — *can't* «нельзя». «Я не умею плавать» — тоже can't, но это не запрет."
     }
    }
   ]
  }
 ]
};
