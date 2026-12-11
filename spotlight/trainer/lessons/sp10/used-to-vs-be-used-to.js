/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-used-to-vs-be-used-to",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "used to",
 "title": "used to do vs be / get used to doing",
 "memo": {
  "rule": "Похоже, но смысл разный. {p:used to} + {b:V} — «*раньше* (а теперь нет)». {g:be} used to + {o:V‑ing} — «*привык*». {g:get} used to + {o:V‑ing} — «*привыкаю, привыкну*».",
  "table": {
   "head": [
    "",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "{p:used to} + {b:V}",
     "*раньше* было,\nтеперь нет",
     "I {p:used to} {b:live} in a village.\nРаньше я жил в деревне."
    ],
    [
     "{g:be} used to + {o:V‑ing}",
     "*привык*,\nмне это нормально",
     "I{g:'m} used to {o:living} in a city.\nЯ привык жить в городе."
    ],
    [
     "{g:get} used to + {o:V‑ing}",
     "*привыкаю*,\nпривыкну",
     "I'm {g:getting} used to {o:living} here.\nЯ привыкаю жить здесь."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I'm used to get up early.",
    "good": "I'm used to getting up early.",
    "why": "Есть *be* — дальше *-ing*."
   },
   {
    "bad": "We used to going to the park.",
    "good": "We used to go to the park.",
    "why": "«Раньше» — глагол без *-ing*."
   },
   {
    "bad": "I used to the noise now.",
    "good": "I'm used to the noise now.",
    "why": "«Привык» — обязательно с *be*: I'm used to."
   }
  ],
  "remember": "Есть {g:be} или {g:get} перед used to — дальше {o:V‑ing} или слово (the noise, it). Нет be / get — дальше {b:глагол без -ing}, и это «раньше».",
  "note": "*be* и *get* меняются по времени: I'm used to it, I was used to it; I'm getting used to it, I got used to it, you'll get used to it.",
  "examples": [
   {
    "en": "My grandad used to work in a bank.",
    "ru": "Раньше мой дедушка работал в банке."
   },
   {
    "en": "Students are used to living on a small budget.",
    "ru": "Студенты привыкли жить на небольшие деньги."
   },
   {
    "en": "I'm getting used to paying for my own phone.",
    "ru": "Я привыкаю сам платить за свой телефон."
   },
   {
    "en": "Don't worry, you'll soon get used to the new timetable.",
    "ru": "Не переживай, ты скоро привыкнешь к новому расписанию."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Раньше, привык или привыкаю?",
   "say": "Разложи предложения по смыслу.",
   "hint": "Смотри, что стоит перед used to: ничего, am / is / are или get / getting / got.",
   "items": [
    {
     "cols": [
      "Раньше (теперь нет)",
      "Привык",
      "Привыкаю / привыкну"
     ],
     "cards": [
      {
       "t": "I used to live in a small village.",
       "c": 0,
       "why": "Нет be / get, дальше *live* — «раньше жил»."
      },
      {
       "t": "I'm used to living in a big city now.",
       "c": 1,
       "why": "*'m used to living* — «привык»."
      },
      {
       "t": "I'm slowly getting used to the noise.",
       "c": 2,
       "why": "*getting used to* — «привыкаю»."
      },
      {
       "t": "My dad used to have long hair.",
       "c": 0,
       "why": "Нет be / get, дальше *have* — «раньше были»."
      },
      {
       "t": "Nurses are used to working at night.",
       "c": 1,
       "why": "*are used to working* — «привыкли»."
      },
      {
       "t": "You'll soon get used to your new school.",
       "c": 2,
       "why": "*will get used to* — «привыкнешь»."
      }
     ],
     "why": "Нет be / get — «раньше». be used to — «привык». get used to (getting, got, will get) — «привыкаю, привыкну».",
     "retry": {
      "cols": [
       "Раньше (теперь нет)",
       "Привык",
       "Привыкаю / привыкну"
      ],
      "cards": [
       {
        "t": "We used to have a dog.",
        "c": 0,
        "why": "Нет be / get, дальше *have* — «раньше была»."
       },
       {
        "t": "Mum is used to driving in heavy traffic.",
        "c": 1,
        "why": "*is used to driving* — «привыкла»."
       },
       {
        "t": "Jack is getting used to his new job.",
        "c": 2,
        "why": "*getting used to* — «привыкает»."
       },
       {
        "t": "This shop used to sell toys.",
        "c": 0,
        "why": "Нет be / get, дальше *sell* — «раньше продавал»."
       },
       {
        "t": "Farmers are used to getting up early.",
        "c": 1,
        "why": "*are used to getting* — «привыкли»."
       },
       {
        "t": "She got used to the cold weather in a week.",
        "c": 2,
        "why": "*got used to* — «привыкла» (процесс закончился)."
       }
      ],
      "why": "Нет be / get — «раньше». be used to — «привык». get used to (getting, got, will get) — «привыкаю, привыкну»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Есть be / get перед used to — дальше *-ing*. Нет — глагол без -ing, и это «раньше».",
   "items": [
    {
     "q": "When I was little, I used to ___ (spend) all my pocket money on sweets.",
     "answers": [
      "spend"
     ],
     "why": "«Раньше» — *used to + глагол без -ing*: used to *spend*.",
     "wrong": [
      {
       "a": [
        "spending"
       ],
       "why": "Перед used to нет be / get — это «раньше». Глагол без -ing: *spend*."
      },
      {
       "a": [
        "spent"
       ],
       "why": "Прошлое уже показано в *used to*. Дальше — просто *spend*."
      }
     ],
     "other": "Нет be / get — глагол без -ing.",
     "retry": {
      "q": "My sister used to ___ (buy) a new phone every year.",
      "answers": [
       "buy"
      ],
      "why": "«Раньше» — *used to + глагол без -ing*: used to *buy*.",
      "wrong": [
       {
        "a": [
         "buying"
        ],
        "why": "Перед used to нет be / get — это «раньше». Глагол без -ing: *buy*."
       },
       {
        "a": [
         "bought"
        ],
        "why": "Прошлое уже показано в *used to*. Дальше — просто *buy*."
       }
      ],
      "other": "Нет be / get — глагол без -ing."
     }
    },
    {
     "q": "Grandma lives alone, so she is used to ___ (cook) for one person.",
     "answers": [
      "cooking"
     ],
     "why": "Есть *is* — «привыкла»: is used to *cooking*.",
     "wrong": [
      {
       "a": [
        "cook"
       ],
       "why": "Перед used to есть *is* — значит, «привыкла», и дальше *-ing*: *cooking*."
      },
      {
       "a": [
        "cooked"
       ],
       "why": "После *be used to* — форма с *-ing*: *cooking*."
      }
     ],
     "other": "Есть be — V-ing.",
     "retry": {
      "q": "Shop assistants are used to ___ (stand) all day.",
      "answers": [
       "standing"
      ],
      "why": "Есть *are* — «привыкли»: are used to *standing*.",
      "wrong": [
       {
        "a": [
         "stand"
        ],
        "why": "Перед used to есть *are* — значит, «привыкли», и дальше *-ing*: *standing*."
       },
       {
        "a": [
         "stood"
        ],
        "why": "После *be used to* — форма с *-ing*: *standing*."
       }
      ],
      "other": "Есть be — V-ing."
     }
    },
    {
     "q": "It took me a month to get used to ___ (wake) up at six.",
     "answers": [
      "waking"
     ],
     "why": "*get used to* — «привыкнуть», дальше *-ing*: get used to *waking* up.",
     "wrong": [
      {
       "a": [
        "wake"
       ],
       "why": "Перед used to есть *get* — дальше *-ing*: *waking*."
      },
      {
       "a": [
        "woke"
       ],
       "why": "После *get used to* — форма с *-ing*: *waking*."
      }
     ],
     "other": "Есть get — V-ing.",
     "retry": {
      "q": "Our cat can't get used to ___ (live) in a flat.",
      "answers": [
       "living"
      ],
      "why": "*get used to* — «привыкнуть», дальше *-ing*: get used to *living*.",
      "wrong": [
       {
        "a": [
         "live"
        ],
        "why": "Перед used to есть *get* — дальше *-ing*: *living*."
       },
       {
        "a": [
         "lived"
        ],
        "why": "После *get used to* — форма с *-ing*: *living*."
       }
      ],
      "other": "Есть get — V-ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Жизнь в Лондоне",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Есть be / get перед used to — дальше *-ing*. Нет — глагол без -ing («раньше»).",
   "items": [
    {
     "names": [
      "Anna",
      "Mark"
     ],
     "scene": "Анна переехала учиться в Лондон. Марк звонит ей из дома.",
     "lines": [
      {
       "who": 1,
       "t": "So how's life in London?"
      },
      {
       "who": 0,
       "t": "Expensive! I'm still getting used to ___ so much for everything.",
       "opts": [
        {
         "t": "paying",
         "why": "*getting used to* — дальше *-ing*: *paying*.",
         "ok": true
        },
        {
         "t": "pay",
         "why": "Перед used to есть *getting* — значит, дальше *-ing*: *paying*."
        },
        {
         "t": "paid",
         "why": "После *get used to* — форма с *-ing*: *paying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the Underground? It's always so crowded."
      },
      {
       "who": 0,
       "t": "That's OK. Now I'm used to ___ it every day.",
       "opts": [
        {
         "t": "taking",
         "why": "*'m used to* — «привыкла», дальше *-ing*: *taking*.",
         "ok": true
        },
        {
         "t": "take",
         "why": "Перед used to есть *'m* — значит, «привыкла», и дальше *-ing*: *taking*."
        },
        {
         "t": "took",
         "why": "После *be used to* — форма с *-ing*: *taking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Do you miss home?"
      },
      {
       "who": 0,
       "t": "Sometimes. I used to ___ my friends every day, and now I only text them.",
       "opts": [
        {
         "t": "see",
         "why": "Нет be / get — «раньше»: used to *see*.",
         "ok": true
        },
        {
         "t": "seeing",
         "why": "Перед used to нет be / get — это «раньше». Глагол без -ing: *see*."
        },
        {
         "t": "saw",
         "why": "Прошлое уже показано в *used to*. Дальше — просто *see*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Don't worry — you'll soon get ___ to it.",
       "opts": [
        {
         "t": "used",
         "why": "*get used to* — «привыкнуть»: you'll get *used* to it.",
         "ok": true
        },
        {
         "t": "use",
         "why": "В этом выражении всегда *used*: get *used* to it."
        },
        {
         "t": "using",
         "why": "В этом выражении всегда *used*: get *used* to it."
        }
       ]
      }
     ],
     "why": "used to + V — раньше; be used to + -ing — привык; get used to + -ing — привыкаю, привыкну.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Кейт рассказывает Бену о своей подработке в супермаркете.",
      "lines": [
       {
        "who": 1,
        "t": "How's your job at the supermarket?"
       },
       {
        "who": 0,
        "t": "Tiring. I'm still getting used to ___ on my feet all day.",
        "opts": [
         {
          "t": "being",
          "why": "*getting used to* — дальше *-ing*: *being*.",
          "ok": true
         },
         {
          "t": "be",
          "why": "Перед used to есть *getting* — значит, дальше *-ing*: *being*."
         },
         {
          "t": "been",
          "why": "После *get used to* — форма с *-ing*: *being*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What about the customers?"
       },
       {
        "who": 0,
        "t": "They're fine. I'm used to ___ with people.",
        "opts": [
         {
          "t": "talking",
          "why": "*'m used to* — «привыкла», дальше *-ing*: *talking*.",
          "ok": true
         },
         {
          "t": "talk",
          "why": "Перед used to есть *'m* — значит, «привыкла», и дальше *-ing*: *talking*."
         },
         {
          "t": "talked",
          "why": "После *be used to* — форма с *-ing*: *talking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Do you have any free time now?"
       },
       {
        "who": 0,
        "t": "Not much. I used to ___ every Saturday, but now I work.",
        "opts": [
         {
          "t": "swim",
          "why": "Нет be / get — «раньше»: used to *swim*.",
          "ok": true
         },
         {
          "t": "swimming",
          "why": "Перед used to нет be / get — это «раньше». Глагол без -ing: *swim*."
         },
         {
          "t": "swam",
          "why": "Прошлое уже показано в *used to*. Дальше — просто *swim*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well, I'm sure you'll get ___ to it.",
        "opts": [
         {
          "t": "used",
          "why": "*get used to* — «привыкнуть»: you'll get *used* to it.",
          "ok": true
         },
         {
          "t": "use",
          "why": "В этом выражении всегда *used*: get *used* to it."
         },
         {
          "t": "using",
          "why": "В этом выражении всегда *used*: get *used* to it."
         }
        ]
       }
      ],
      "why": "used to + V — раньше; be used to + -ing — привык; get used to + -ing — привыкаю, привыкну."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери, что подходит по смыслу",
   "hint": "«Раньше, теперь нет» — used to + V. «Мне это нормально» — be used to + -ing. «Привык со временем» — get / got used to.",
   "items": [
    {
     "q": "My grandparents ___ on a farm, but now they live in town.",
     "opts": [
      {
       "t": "used to live",
       "why": "Раньше жили, а теперь нет — *used to + V*.",
       "ok": true
      },
      {
       "t": "are used to living",
       "why": "*are used to living* — «привыкли жить» (сейчас). А тут: раньше жили, теперь нет — *used to live*."
      },
      {
       "t": "used to living",
       "why": "Без be после used to — глагол без -ing: *used to live*."
      }
     ],
     "retry": {
      "q": "This café ___ cheap sandwiches, but now it's a bank.",
      "opts": [
       {
        "t": "used to sell",
        "why": "Раньше продавало, а теперь нет — *used to + V*.",
        "ok": true
       },
       {
        "t": "is used to selling",
        "why": "*is used to selling* — «привыкло продавать» (сейчас). А кафе больше нет — *used to sell*."
       },
       {
        "t": "used to selling",
        "why": "Без be после used to — глагол без -ing: *used to sell*."
       }
      ]
     }
    },
    {
     "q": "Don't worry about the early start. I ___ up early.",
     "opts": [
      {
       "t": "'m used to getting",
       "why": "Мне это нормально — «привык»: I*'m used to getting* up early.",
       "ok": true
      },
      {
       "t": "used to get",
       "why": "*used to get* — «раньше вставал, а теперь нет». А тут: мне это не трудно — *'m used to getting*."
      },
      {
       "t": "'m used to get",
       "why": "После *be used to* — *-ing*: *getting*."
      }
     ],
     "retry": {
      "q": "The loud music doesn't bother me. I ___ in a noisy flat.",
      "opts": [
       {
        "t": "'m used to living",
        "why": "Мне это нормально — «привык»: I*'m used to living*.",
        "ok": true
       },
       {
        "t": "used to live",
        "why": "*used to live* — «раньше жил, а теперь нет». А тут: шум не мешает — привык, *'m used to living*."
       },
       {
        "t": "'m used to live",
        "why": "После *be used to* — *-ing*: *living*."
       }
      ]
     }
    },
    {
     "q": "At first the new flat felt strange, but we ___ it quickly.",
     "opts": [
      {
       "t": "got used to",
       "why": "Процесс привыкания в прошлом — *got used to*: быстро привыкли.",
       "ok": true
      },
      {
       "t": "used to",
       "why": "*used to it* без be / get не бывает. «Привыкли» — *got used to it*."
      },
      {
       "t": "were used",
       "why": "Не хватает *to*, и «быстро привыкли» — это процесс: *got used to*."
      }
     ],
     "retry": {
      "q": "The new uniform was uncomfortable, but I ___ it after a week.",
      "opts": [
       {
        "t": "got used to",
        "why": "Процесс привыкания в прошлом — *got used to*: через неделю привык.",
        "ok": true
       },
       {
        "t": "used to",
        "why": "*used to it* без be / get не бывает. «Привык» — *got used to it*."
       },
       {
        "t": "was used",
        "why": "Не хватает *to*, и «через неделю привык» — это процесс: *got used to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Раньше и теперь",
   "hint": "Посмотри на слово перед used: если там нет is / am / are / getting — это «раньше».",
   "items": [
    {
     "task": "Нажми на все used, которые значат «раньше» (а теперь нет).",
     "text": "When Lucy moved to Moscow, everything was new. She used to live in a quiet town. Now she is used to busy streets. She used to walk to school, but now she takes the metro. She is getting used to it.",
     "ok": [
      9,
      24
     ],
     "notes": {
      "19": "*is used to* — «привыкла». Перед used стоит *is*.",
      "38": "*getting used to* — «привыкает». Перед used стоит *getting*."
     },
     "why": "«Раньше» — used to без be / get перед ним: used to live, used to walk.",
     "retry": {
      "task": "Нажми на все used, которые значат «раньше» (а теперь нет).",
      "text": "Tom works in a café now. He used to hate early mornings. Now he is used to them. He used to spend his money on games, but now he saves it. He is getting used to his new life.",
      "ok": [
       7,
       19
      ],
      "notes": {
       "15": "*is used to* — «привык». Перед used стоит *is*.",
       "34": "*getting used to* — «привыкает». Перед used стоит *getting*."
      },
      "why": "«Раньше» — used to без be / get перед ним: used to hate, used to spend."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "«Уже не странно» = be used to + -ing. «Раньше было, теперь нет» = used to + V.",
   "items": [
    {
     "src": "Living alone isn't strange for me any more.",
     "task": "Скажи с be used to. Начни: I'm used to…",
     "answers": [
      "I'm used to living alone.",
      "I am used to living alone."
     ],
     "why": "«Мне это уже не странно» = «привык»: I'm used to *living* alone.",
     "wrong": [
      {
       "a": [
        "I'm used to live alone.",
        "I am used to live alone."
       ],
       "why": "После *be used to* — *-ing*: *living*."
      },
      {
       "a": [
        "I used to live alone."
       ],
       "why": "*I used to live* — «раньше жил». А нужно «привык»: I*'m* used to *living*."
      }
     ],
     "other": "Начни: I'm used to — дальше глагол с -ing.",
     "retry": {
      "src": "Working at weekends isn't strange for Kate any more.",
      "task": "Скажи с be used to. Начни: Kate is used to…",
      "answers": [
       "Kate is used to working at weekends.",
       "Kate's used to working at weekends."
      ],
      "why": "«Ей это уже не странно» = «привыкла»: Kate is used to *working*.",
      "wrong": [
       {
        "a": [
         "Kate is used to work at weekends.",
         "Kate's used to work at weekends."
        ],
        "why": "После *be used to* — *-ing*: *working*."
       },
       {
        "a": [
         "Kate used to work at weekends."
        ],
        "why": "*Kate used to work* — «раньше работала». А нужно «привыкла»: Kate *is* used to *working*."
       }
      ],
      "other": "Начни: Kate is used to — дальше глагол с -ing."
     }
    },
    {
     "src": "In the past Sam bought lots of clothes, but he doesn't now.",
     "task": "Скажи с used to. Начни: Sam used to…",
     "answers": [
      "Sam used to buy lots of clothes."
     ],
     "why": "Раньше было, теперь нет — *used to + V*: used to *buy*.",
     "wrong": [
      {
       "a": [
        "Sam used to buying lots of clothes."
       ],
       "why": "Без be перед used to — глагол без -ing: *buy*."
      },
      {
       "a": [
        "Sam used to bought lots of clothes."
       ],
       "why": "Прошлое уже в *used to*. Дальше — *buy*."
      }
     ],
     "other": "Начни: Sam used to — дальше глагол без -ing.",
     "retry": {
      "src": "In the past my mum worked in a bank, but she doesn't now.",
      "task": "Скажи с used to. Начни: My mum used to…",
      "answers": [
       "My mum used to work in a bank."
      ],
      "why": "Раньше было, теперь нет — *used to + V*: used to *work*.",
      "wrong": [
       {
        "a": [
         "My mum used to working in a bank."
        ],
        "why": "Без be перед used to — глагол без -ing: *work*."
       },
       {
        "a": [
         "My mum used to worked in a bank."
        ],
        "why": "Прошлое уже в *used to*. Дальше — *work*."
       }
      ],
      "other": "Начни: My mum used to — дальше глагол без -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английскую фразу с переводом.",
   "hint": "used to + V — раньше; be used to — привык; getting used to — привыкаю; got / will get used to — привык / привыкну.",
   "items": [
    {
     "pairs": [
      {
       "l": "I used to live in Spain.",
       "r": "Раньше я жил в Испании.",
       "why": "*used to + V* — раньше, теперь нет."
      },
      {
       "l": "I'm used to living in Spain.",
       "r": "Я привык жить в Испании.",
       "why": "*be used to + -ing* — привык."
      },
      {
       "l": "I'm getting used to living in Spain.",
       "r": "Я привыкаю жить в Испании.",
       "why": "*getting used to* — привыкаю."
      },
      {
       "l": "I got used to the heat quickly.",
       "r": "Я быстро привык к жаре.",
       "why": "*got used to* — привык (со временем)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She used to work at night.",
        "r": "Раньше она работала по ночам.",
        "why": "*used to + V* — раньше, теперь нет."
       },
       {
        "l": "She's used to working at night.",
        "r": "Она привыкла работать по ночам.",
        "why": "*be used to + -ing* — привыкла."
       },
       {
        "l": "She's getting used to working at night.",
        "r": "Она привыкает работать по ночам.",
        "why": "*getting used to* — привыкает."
       },
       {
        "l": "She'll get used to it.",
        "r": "Она привыкнет.",
        "why": "*will get used to* — привыкнет."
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
   "hint": "Есть be / get перед used to — дальше -ing. Нет — дальше глагол без -ing.",
   "items": [
    {
     "s": "I'm used to get up at seven, even at weekends.",
     "bad": 3,
     "fix": [
      "getting"
     ],
     "why": "Есть *'m* — «привык», дальше *-ing*: used to *getting*.",
     "wrong": [
      {
       "a": [
        "got"
       ],
       "why": "После *be used to* — форма с *-ing*: *getting*."
      }
     ],
     "pick": {
      "1": "*used* на месте. Ошибка в глаголе после *to*: есть be — нужно -ing."
     },
     "retry": {
      "s": "She is used to wear a uniform at work.",
      "bad": 4,
      "fix": [
       "wearing"
      ],
      "why": "Есть *is* — «привыкла», дальше *-ing*: used to *wearing*.",
      "wrong": [
       {
        "a": [
         "wore"
        ],
        "why": "После *be used to* — форма с *-ing*: *wearing*."
       }
      ],
      "pick": {
       "2": "*used* на месте. Ошибка в глаголе после *to*: есть be — нужно -ing."
      }
     }
    },
    {
     "s": "We used to going to the cinema every Friday, but now we stay at home.",
     "bad": 3,
     "fix": [
      "go"
     ],
     "why": "Нет be / get — «раньше»: used to *go*.",
     "wrong": [
      {
       "a": [
        "went"
       ],
       "why": "Прошлое уже в *used to*. Дальше — *go*."
      }
     ],
     "pick": {
      "1": "*used* на месте. Ошибка в глаголе после *to*: «раньше» — глагол без -ing."
     },
     "retry": {
      "s": "My brother used to playing football, but now he prefers tennis.",
      "bad": 4,
      "fix": [
       "play"
      ],
      "why": "Нет be / get — «раньше»: used to *play*.",
      "wrong": [
       {
        "a": [
         "played"
        ],
        "why": "Прошлое уже в *used to*. Дальше — *play*."
       }
      ],
      "pick": {
       "2": "*used* на месте. Ошибка в глаголе после *to*: «раньше» — глагол без -ing."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Смотри, есть ли be / get перед used to, и какая форма глагола после to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "My uncle used to have a sweet shop.",
       "ok": true,
       "why": "Всё верно: «раньше» — *used to + V*.",
       "brief": "used to have."
      },
      {
       "s": "I'm used to share a room with my brother.",
       "ok": false,
       "why": "Есть *'m* — дальше *-ing*: used to *sharing*.",
       "brief": "Нужно used to sharing."
      },
      {
       "s": "Are you getting used to your new school?",
       "ok": true,
       "why": "Всё верно: *getting used to* + слово.",
       "brief": "getting used to + слово."
      },
      {
       "s": "We used to living in the country.",
       "ok": false,
       "why": "Нет be — «раньше»: used to *live*.",
       "brief": "Нужно used to live."
      },
      {
       "s": "Teachers are used to answering lots of questions.",
       "ok": true,
       "why": "Всё верно: *are used to* + *-ing*.",
       "brief": "are used to answering."
      }
     ],
     "why": "used to + V — раньше; be / get used to + -ing — привык / привыкаю.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "This street used to be very quiet.",
        "ok": true,
        "why": "Всё верно: «раньше» — *used to + V*.",
        "brief": "used to be."
       },
       {
        "s": "He is used to do his homework late.",
        "ok": false,
        "why": "Есть *is* — дальше *-ing*: used to *doing*.",
        "brief": "Нужно used to doing."
       },
       {
        "s": "I got used to the new timetable in a week.",
        "ok": true,
        "why": "Всё верно: *got used to* + слово.",
        "brief": "got used to + слово."
       },
       {
        "s": "My parents used to buying newspapers every day.",
        "ok": false,
        "why": "Нет be — «раньше»: used to *buy*.",
        "brief": "Нужно used to buy."
       },
       {
        "s": "Pilots are used to flying at night.",
        "ok": true,
        "why": "Всё верно: *are used to* + *-ing*.",
        "brief": "are used to flying."
       }
      ],
      "why": "used to + V — раньше; be / get used to + -ing — привык / привыкаю."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "«Привыкли» — be used to + -ing. «Раньше» — used to + V.",
   "items": [
    {
     "ru": "Студенты привыкли жить на небольшие деньги.",
     "words": [
      "Students",
      "are",
      "used",
      "to",
      "living",
      "on",
      "a",
      "small",
      "budget"
     ],
     "extra": [
      "live"
     ],
     "answer": "Students are used to living on a small budget.",
     "why": "«Привыкли» — *are used to + -ing*: *living*.",
     "extraWhy": {
      "live": "После *be used to* — *-ing*: *living*."
     },
     "other": "Начни с Students are used to, потом глагол с -ing.",
     "retry": {
      "ru": "Она привыкла работать допоздна.",
      "words": [
       "She's",
       "used",
       "to",
       "working",
       "late"
      ],
      "extra": [
       "work"
      ],
      "answer": "She's used to working late.",
      "why": "«Привыкла» — *'s used to + -ing*: *working*.",
      "extraWhy": {
       "work": "После *be used to* — *-ing*: *working*."
      },
      "other": "Начни с She's used to, потом глагол с -ing."
     }
    },
    {
     "ru": "Раньше мы жили в маленькой квартире.",
     "words": [
      "We",
      "used",
      "to",
      "live",
      "in",
      "a",
      "small",
      "flat"
     ],
     "extra": [
      "living"
     ],
     "answer": "We used to live in a small flat.",
     "why": "«Раньше» — *used to + V*: used to *live*.",
     "extraWhy": {
      "living": "Без be перед used to — глагол без -ing: *live*."
     },
     "other": "Начни с We used to, потом глагол без -ing.",
     "retry": {
      "ru": "Раньше он тратил все свои деньги на игры.",
      "words": [
       "He",
       "used",
       "to",
       "spend",
       "all",
       "his",
       "money",
       "on",
       "games"
      ],
      "extra": [
       "spending"
      ],
      "answer": "He used to spend all his money on games.",
      "why": "«Раньше» — *used to + V*: used to *spend*.",
      "extraWhy": {
       "spending": "Без be перед used to — глагол без -ing: *spend*."
      },
      "other": "Начни с He used to, потом глагол без -ing."
     }
    }
   ]
  }
 ]
};
