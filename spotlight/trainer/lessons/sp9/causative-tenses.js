/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-causative-tenses",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Causative (have something done)",
 "title": "have something done во всех временах",
 "memo": {
  "rule": "*have + что + 3-я форма* работает во всех временах. Время показывает только {o:have}: are having, has had, will have… Последний глагол (V3) не меняется никогда.",
  "tables": [
   {
    "title": "have в разных временах",
    "head": [
     "Время",
     "Пример"
    ],
    "rows": [
     [
      "Сейчас, процесс\n{o:am / is / are having}",
      "We{o:'re having} the house {g:painted}.\nНам (сейчас) красят дом."
     ],
     [
      "Уже сделали\n{o:have / has had}",
      "I{o:'ve had} my eyes {g:tested}.\nМне (уже) проверили зрение."
     ],
     [
      "Шёл процесс в прошлом\n{o:was / were having}",
      "She {o:was having} her hair {g:done} when I called.\nЕй делали причёску, когда я позвонил."
     ],
     [
      "Сделали раньше другого\n{o:had had}",
      "They {o:had had} the roof {g:fixed} before the storm.\nКрышу им починили ещё до бури."
     ],
     [
      "Будущее\n{o:will have}",
      "I{o:'ll have} it {g:fixed} tomorrow.\nМне починят это завтра."
     ],
     [
      "Будет идти в будущем\n{o:will be having}",
      "This time next week we{o:'ll be having} the kitchen {g:painted}.\nЧерез неделю нам как раз будут красить кухню."
     ]
    ]
   },
   {
    "title": "После других слов",
    "head": [
     "После",
     "Пример"
    ],
    "rows": [
     [
      "{p:must, should, can}\n+ {o:have}",
      "You {p:should} {o:have} your eyes {g:checked}.\nТебе стоит проверить зрение."
     ],
     [
      "{p:need, want, be going}\n+ {o:to have}",
      "I {p:need} {o:to have} my phone {g:repaired}.\nМне надо отдать телефон в ремонт."
     ],
     [
      "{p:like, hate, enjoy}\n+ {o:having}",
      "I {p:hate} {o:having} my photo {g:taken}.\nТерпеть не могу, когда меня фотографируют."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We are having painted the house.",
    "good": "We are having the house painted.",
    "why": "Сначала *что* (the house), потом V3."
   },
   {
    "bad": "I need have my bike repaired.",
    "good": "I need to have my bike repaired.",
    "why": "need + *to have*."
   },
   {
    "bad": "She has had her hair cutting.",
    "good": "She has had her hair cut.",
    "why": "В конце — 3-я форма, а не -ing."
   }
  ],
  "remember": "Время меняем только у *have*. После must / should / can — have, после need / want / going — to have, после like / hate / enjoy — having.",
  "examples": [
   {
    "en": "We're having our kitchen painted this week.",
    "ru": "На этой неделе нам красят кухню."
   },
   {
    "en": "I've just had my hair cut.",
    "ru": "Я только что подстригся."
   },
   {
    "en": "The council will be having the old bridge repaired all summer.",
    "ru": "Всё лето городские власти будут ремонтировать старый мост."
   },
   {
    "en": "You should have your eyes tested.",
    "ru": "Тебе стоит проверить зрение."
   },
   {
    "en": "I hate having my photo taken.",
    "ru": "Терпеть не могу, когда меня фотографируют."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Смотри на слова-подсказки: right now — are having; уже (looks new) — have had; после should — have, после need — to have.",
   "items": [
    {
     "q": "Sorry, you can't come in. We ___ the living room painted right now.",
     "opts": [
      {
       "t": "are having",
       "ok": true,
       "why": "right now — процесс: *are having* the living room painted."
      },
      {
       "t": "have had",
       "why": "have had — «уже покрасили». А здесь right now — идёт сейчас: *are having*."
      },
      {
       "t": "had",
       "why": "had — прошлое. right now — *are having*."
      }
     ],
     "retry": {
      "q": "Look! Our neighbours ___ a new fence put up.",
      "opts": [
       {
        "t": "are having",
        "ok": true,
        "why": "Look! — происходит прямо сейчас: *are having* a fence put up."
       },
       {
        "t": "have",
        "why": "have — так бывает регулярно. Look! — прямо сейчас: *are having*."
       },
       {
        "t": "had",
        "why": "had — прошлое. Look! — прямо сейчас: *are having*."
       }
      ]
     }
    },
    {
     "q": "Your bike looks new! ___ it repaired?",
     "opts": [
      {
       "t": "Have you had",
       "ok": true,
       "why": "Велосипед уже как новый — результат: *Have you had* it repaired?"
      },
      {
       "t": "Have you",
       "why": "Have you it repaired — так не говорят. Нужен Present Perfect: *Have you had* it repaired?"
      },
      {
       "t": "Had you",
       "why": "Had you it — так не говорят. Нужно *Have you had* it repaired?"
      }
     ],
     "retry": {
      "q": "Your hair looks different! ___ it dyed?",
      "opts": [
       {
        "t": "Have you had",
        "ok": true,
        "why": "Волосы уже другие — результат: *Have you had* it dyed?"
       },
       {
        "t": "Have you",
        "why": "Have you it dyed — так не говорят. Нужен Present Perfect: *Have you had* it dyed?"
       },
       {
        "t": "Had you",
        "why": "Had you it — так не говорят. Нужно *Have you had* it dyed?"
       }
      ]
     }
    },
    {
     "q": "My phone screen is broken. I need ___.",
     "opts": [
      {
       "t": "to have it fixed",
       "ok": true,
       "why": "need + *to have* + что + V3."
      },
      {
       "t": "have it fixed",
       "why": "После need нужно *to*: need to have it fixed."
      },
      {
       "t": "having fixed it",
       "why": "Нужно need + to have + *что* + V3: to have it fixed."
      }
     ],
     "retry": {
      "q": "The car is making a strange noise. You should ___.",
      "opts": [
       {
        "t": "have it checked",
        "ok": true,
        "why": "should + *have* (без to) + что + V3."
       },
       {
        "t": "to have it checked",
        "why": "После should to не ставят: should have it checked."
       },
       {
        "t": "have checked it",
        "why": "have checked it — «(уже) проверить самому». Порядок: have *it* checked."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши have в нужной форме",
   "say": "Впиши have в нужной форме.",
   "hint": "Процесс в момент в прошлом — was / were having. Раньше другого события — had had. Будущее — will have.",
   "items": [
    {
     "q": "When I phoned, Grandma ___ (have) her hair done, so she couldn't talk.",
     "answers": [
      "was having"
     ],
     "why": "В момент звонка шёл процесс: *was having*.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "had — просто «сделали». А в момент звонка процесс ещё шёл: *was having*."
      },
      {
       "a": [
        "is having"
       ],
       "why": "Речь о прошлом (phoned): *was having*."
      }
     ],
     "other": "Процесс в момент в прошлом — was / were having.",
     "retry": {
      "q": "At 5 o'clock yesterday we ___ (have) our new sofa delivered.",
      "answers": [
       "were having"
      ],
      "why": "В 5 часов вчера — процесс: *were having*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "had — просто «привезли». А at 5 o'clock yesterday — процесс в тот момент: *were having*."
       },
       {
        "a": [
         "was having"
        ],
        "why": "we — *were having*."
       },
       {
        "a": [
         "are having"
        ],
        "why": "Речь о прошлом (yesterday): *were having*."
       }
      ],
      "other": "Процесс в момент в прошлом — was / were having."
     }
    },
    {
     "q": "By the time the storm started, we ___ (have) the roof fixed.",
     "answers": [
      "had had"
     ],
     "why": "Крышу починили раньше, чем началась буря: *had had*.",
     "wrong": [
      {
       "a": [
        "have had"
       ],
       "why": "Речь о прошлом (started): *had had*."
      },
      {
       "a": [
        "had"
       ],
       "why": "By the time … — сделано раньше другого события в прошлом: *had had*."
      }
     ],
     "other": "Раньше другого события в прошлом — had had.",
     "retry": {
      "q": "By the time the guests arrived, Mum ___ (have) the cake delivered.",
      "answers": [
       "had had"
      ],
      "why": "Торт привезли раньше, чем пришли гости: *had had*.",
      "wrong": [
       {
        "a": [
         "have had"
        ],
        "why": "Речь о прошлом (arrived): *had had*."
       },
       {
        "a": [
         "had"
        ],
        "why": "By the time … — сделано раньше другого события в прошлом: *had had*."
       }
      ],
      "other": "Раньше другого события в прошлом — had had."
     }
    },
    {
     "q": "Don't worry about the broken window. I ___ (have) it replaced tomorrow.",
     "answers": [
      "will have",
      "'ll have",
      "am going to have",
      "'m going to have"
     ],
     "why": "Будущее (tomorrow): *will have* it replaced.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "tomorrow — будущее: *will have*."
      },
      {
       "a": [
        "had"
       ],
       "why": "had — прошлое. tomorrow — *will have*."
      }
     ],
     "other": "Будущее — will have + что + V3.",
     "retry": {
      "q": "The car is dirty. We ___ (have) it washed next weekend.",
      "answers": [
       "will have",
       "'ll have",
       "are going to have",
       "'re going to have"
      ],
      "why": "Будущее (next weekend): *will have* it washed.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "next weekend — будущее: *will have*."
       },
       {
        "a": [
         "had"
        ],
        "why": "had — прошлое. next weekend — *will have*."
       }
      ],
      "other": "Будущее — will have + что + V3."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Когда это происходит?",
   "say": "Соедини ситуацию с предложением.",
   "hint": "Сейчас — are having; уже — have had; будущее — will have; процесс в будущем — will be having; прошлое — had.",
   "items": [
    {
     "pairs": [
      {
       "l": "Окна моют прямо сейчас",
       "r": "We're having the windows cleaned.",
       "why": "Процесс сейчас — *are having*."
      },
      {
       "l": "Окна уже помыли",
       "r": "We've had the windows cleaned.",
       "why": "Уже, результат — *have had*."
      },
      {
       "l": "Окна помоют завтра",
       "r": "We'll have the windows cleaned tomorrow.",
       "why": "Будущее — *will have*."
      },
      {
       "l": "Завтра в это время окна будут мыть",
       "r": "We'll be having the windows cleaned at this time tomorrow.",
       "why": "Процесс в момент в будущем — *will be having*."
      },
      {
       "l": "Окна помыли в прошлый понедельник",
       "r": "We had the windows cleaned last Monday.",
       "why": "Прошлое — *had*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ковры чистят прямо сейчас",
        "r": "We're having the carpets cleaned.",
        "why": "Процесс сейчас — *are having*."
       },
       {
        "l": "Ковры уже почистили",
        "r": "We've had the carpets cleaned.",
        "why": "Уже, результат — *have had*."
       },
       {
        "l": "Ковры почистят в субботу",
        "r": "We'll have the carpets cleaned on Saturday.",
        "why": "Будущее — *will have*."
       },
       {
        "l": "В субботу в 10 ковры будут чистить",
        "r": "We'll be having the carpets cleaned at 10 on Saturday.",
        "why": "Процесс в момент в будущем — *will be having*."
       },
       {
        "l": "Ковры почистили в прошлом месяце",
        "r": "We had the carpets cleaned last month.",
        "why": "Прошлое — *had*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ремонт",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Сейчас — are having; уже — have had; после want / need — to have.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Джек спрашивает Эмму, почему она живёт у бабушки.",
     "lines": [
      {
       "who": 0,
       "t": "Why are you staying at your gran's this week?"
      },
      {
       "who": 1,
       "t": "Because we ___ our flat redecorated.",
       "opts": [
        {
         "t": "are having",
         "ok": true,
         "why": "Ремонт идёт сейчас: *are having*."
        },
        {
         "t": "have had",
         "why": "have had — «уже сделали». Но тогда незачем жить у бабушки: ремонт идёт — *are having*."
        },
        {
         "t": "had",
         "why": "had — прошлое. Ремонт идёт сейчас: *are having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! How's it going?"
      },
      {
       "who": 1,
       "t": "Good. We ___ the kitchen painted already, and now they're doing the floors.",
       "opts": [
        {
         "t": "have had",
         "ok": true,
         "why": "already — уже сделали: *have had*."
        },
        {
         "t": "are having",
         "why": "already — кухню уже покрасили: *have had*."
        },
        {
         "t": "had had",
         "why": "had had — «раньше другого события в прошлом». Здесь результат сейчас: *have had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Are you going to buy new furniture?"
      },
      {
       "who": 1,
       "t": "Yes, and Mum wants ___ a new sofa made.",
       "opts": [
        {
         "t": "to have",
         "ok": true,
         "why": "want + *to have* + что + V3."
        },
        {
         "t": "have",
         "why": "После want нужно *to*: wants to have."
        },
        {
         "t": "having",
         "why": "После want — *to have*, не -ing."
        }
       ]
      }
     ],
     "why": "are having — процесс сейчас; have had — уже сделали; want + to have.",
     "retry": {
      "names": [
       "Sophie",
       "Ben"
      ],
      "scene": "Софи спрашивает Бена про его велосипед.",
      "lines": [
       {
        "who": 0,
        "t": "Where's your bike? Is it broken?"
       },
       {
        "who": 1,
        "t": "Yes, I ___ it repaired at the moment.",
        "opts": [
         {
          "t": "am having",
          "ok": true,
          "why": "at the moment — процесс: *am having*."
         },
         {
          "t": "have had",
          "why": "have had — «уже починили». А at the moment — ещё чинят: *am having*."
         },
         {
          "t": "will have",
          "why": "will have — будущее. at the moment — *am having*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no. Will it be ready for Saturday's ride?"
       },
       {
        "who": 1,
        "t": "I hope so. While it's there, I'm going to ___ the brakes checked too.",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "going to + *have* + что + V3."
         },
         {
          "t": "having",
          "why": "После going to — *have*, не -ing."
         },
         {
          "t": "had",
          "why": "После going to — начальная форма *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. I really need ___ my bike serviced too.",
        "opts": [
         {
          "t": "to have",
          "ok": true,
          "why": "need + *to have* + что + V3."
         },
         {
          "t": "have",
          "why": "После need нужно *to*: need to have."
         },
         {
          "t": "having",
          "why": "После need — *to have*."
         }
        ]
       }
      ],
      "why": "am having — процесс сейчас; going to + have; need + to have."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение по заданию.",
   "hint": "Кто делает — уходит. have ставим в то же время, что был глагол: is repairing → are having … repaired; has fixed → have had … fixed.",
   "items": [
    {
     "src": "A builder is repairing our garage at the moment.",
     "task": "Начни с *We…*",
     "answers": [
      "We are having our garage repaired at the moment.",
      "We're having our garage repaired at the moment.",
      "We are having our garage repaired by a builder at the moment.",
      "We're having our garage repaired by a builder at the moment."
     ],
     "why": "Процесс сейчас: are having + что + V3.",
     "wrong": [
      {
       "a": [
        "We are having repaired our garage at the moment."
       ],
       "why": "Сначала *что* (our garage), потом V3: are having our garage repaired."
      },
      {
       "a": [
        "We have our garage repaired at the moment."
       ],
       "why": "at the moment — процесс: *are having*."
      }
     ],
     "other": "Схема: We are having + our garage + repaired + at the moment.",
     "retry": {
      "src": "Someone is cleaning our carpets right now.",
      "task": "Начни с *We…*",
      "answers": [
       "We are having our carpets cleaned right now.",
       "We're having our carpets cleaned right now.",
       "We are having our carpets cleaned by someone right now.",
       "We're having our carpets cleaned by someone right now."
      ],
      "why": "Процесс сейчас: are having + что + V3.",
      "wrong": [
       {
        "a": [
         "We are having cleaned our carpets right now."
        ],
        "why": "Сначала *что* (our carpets), потом V3: are having our carpets cleaned."
       },
       {
        "a": [
         "We have our carpets cleaned right now."
        ],
        "why": "right now — процесс: *are having*."
       }
      ],
      "other": "Схема: We are having + our carpets + cleaned + right now."
     }
    },
    {
     "src": "A mechanic has fixed my scooter.",
     "task": "Начни с *I…*",
     "answers": [
      "I have had my scooter fixed.",
      "I've had my scooter fixed.",
      "I have had my scooter fixed by a mechanic.",
      "I've had my scooter fixed by a mechanic."
     ],
     "why": "Уже, результат: have had + что + V3.",
     "wrong": [
      {
       "a": [
        "I have my scooter fixed."
       ],
       "why": "has fixed — «уже» (Present Perfect): нужно *have had*."
      },
      {
       "a": [
        "I have had fixed my scooter."
       ],
       "why": "Сначала *что* (my scooter), потом V3: have had my scooter fixed."
      }
     ],
     "other": "Схема: I have had + my scooter + fixed.",
     "retry": {
      "src": "A hairdresser has dyed Kate's hair.",
      "task": "Начни с *Kate…*",
      "answers": [
       "Kate has had her hair dyed.",
       "Kate has had her hair dyed by a hairdresser."
      ],
      "why": "Уже, результат: has had + что + V3.",
      "wrong": [
       {
        "a": [
         "Kate has her hair dyed."
        ],
        "why": "has dyed — «уже» (Present Perfect): нужно *has had*."
       },
       {
        "a": [
         "Kate has had dyed her hair."
        ],
        "why": "Сначала *что* (her hair), потом V3: has had her hair dyed."
       }
      ],
      "other": "Схема: Kate has had + her hair + dyed."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "have, to have или having?",
   "say": "Что нужно на месте пропуска? Разложи по столбикам.",
   "hint": "После must / should / can — *have*. После need / want / going / decide — *to have*. После like / hate / enjoy / mind / of — *having*.",
   "items": [
    {
     "cols": [
      "have",
      "to have",
      "having"
     ],
     "why": "must / should / can + have; need / want / going + to have; hate / thinking of + having.",
     "cards": [
      {
       "t": "You must … your teeth checked.",
       "c": 0,
       "why": "must + *have* (без to)."
      },
      {
       "t": "I'm going … my hair cut.",
       "c": 1,
       "why": "going + *to have*: I'm going to have my hair cut."
      },
      {
       "t": "She hates … her photo taken.",
       "c": 2,
       "why": "hate + *having*."
      },
      {
       "t": "We need … the roof repaired.",
       "c": 1,
       "why": "need + *to have*."
      },
      {
       "t": "You should … your eyes tested.",
       "c": 0,
       "why": "should + *have* (без to)."
      },
      {
       "t": "He's thinking of … his car painted.",
       "c": 2,
       "why": "После of — *having*."
      }
     ],
     "retry": {
      "cols": [
       "have",
       "to have",
       "having"
      ],
      "why": "can / must + have; want / decide + to have; enjoy / mind + having.",
      "cards": [
       {
        "t": "You can … your shopping delivered.",
        "c": 0,
        "why": "can + *have* (без to)."
       },
       {
        "t": "I want … my bike serviced.",
        "c": 1,
        "why": "want + *to have*."
       },
       {
        "t": "Mum enjoys … her nails done.",
        "c": 2,
        "why": "enjoy + *having*."
       },
       {
        "t": "They decided … the fence painted.",
        "c": 1,
        "why": "decide + *to have*."
       },
       {
        "t": "We must … the windows cleaned.",
        "c": 0,
        "why": "must + *have* (без to)."
       },
       {
        "t": "I don't mind … my hair cut short.",
        "c": 2,
        "why": "mind + *having*."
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
   "hint": "В конце — 3-я форма. После need / want — to have.",
   "items": [
    {
     "s": "We are having our house paint this week.",
     "bad": 5,
     "fix": [
      "painted"
     ],
     "why": "are having + что + *V3*: our house painted.",
     "wrong": [
      {
       "a": [
        "painting"
       ],
       "why": "Не -ing, а 3-я форма: painted."
      }
     ],
     "pick": {
      "2": "*are having* на месте: процесс сейчас. Ошибка в последнем глаголе."
     },
     "retry": {
      "s": "They are having their kitchen redecorate.",
      "bad": 5,
      "fix": [
       "redecorated"
      ],
      "why": "are having + что + *V3*: their kitchen redecorated.",
      "wrong": [
       {
        "a": [
         "redecorating"
        ],
        "why": "Не -ing, а 3-я форма: redecorated."
       }
      ],
      "pick": {
       "2": "*are having* на месте: процесс сейчас. Ошибка в последнем глаголе."
      }
     }
    },
    {
     "s": "I need have my eyes tested.",
     "bad": 2,
     "fix": [
      "to have"
     ],
     "why": "need + *to have* + что + V3.",
     "wrong": [
      {
       "a": [
        "having"
       ],
       "why": "После need — *to have*."
      }
     ],
     "pick": {
      "5": "*tested* на месте: 3-я форма в конце."
     },
     "retry": {
      "s": "Dad wants have his car serviced.",
      "bad": 2,
      "fix": [
       "to have"
      ],
      "why": "want + *to have* + что + V3.",
      "wrong": [
       {
        "a": [
         "having"
        ],
        "why": "После want — *to have*."
       }
      ],
      "pick": {
       "5": "*serviced* на месте: 3-я форма в конце."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди предложение с ошибкой",
   "hint": "Порядок всегда: have (в любом времени) + *что* + V3.",
   "items": [
    {
     "q": "Три предложения верные. Какое — с ошибкой?",
     "cards": [
      {
       "t": "They have had painted the fence.",
       "ok": true,
       "why": "Порядок неверный: сначала что, потом V3 — They have had *the fence painted*."
      },
      {
       "t": "We're having the house painted.",
       "why": "Верно: are having + что + V3."
      },
      {
       "t": "I've had my hair cut.",
       "why": "Верно: have had + что + V3."
      },
      {
       "t": "She'll have her dress made.",
       "why": "Верно: will have + что + V3."
      }
     ],
     "why": "have в любом времени + что + V3.",
     "retry": {
      "q": "Три предложения верные. Какое — с ошибкой?",
      "cards": [
       {
        "t": "She is having cut her hair.",
        "ok": true,
        "why": "Порядок неверный: She is having *her hair cut*."
       },
       {
        "t": "He's having his car washed.",
        "why": "Верно: is having + что + V3."
       },
       {
        "t": "We had the pizza delivered.",
        "why": "Верно: had + что + V3."
       },
       {
        "t": "I'll be having my teeth checked at 3 tomorrow.",
        "why": "Верно: will be having + что + V3."
       }
      ],
      "why": "have в любом времени + что + V3."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Время — только у have. Вчера — had (не have had). После going / need / want — to have; после hate / like — having.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We're having a new kitchen fitted this month.",
       "ok": true,
       "why": "Всё верно: are having + что + V3.",
       "brief": "are having + что + V3."
      },
      {
       "s": "I've had my hair cut yesterday.",
       "ok": false,
       "why": "С yesterday — прошлое: I *had* my hair cut yesterday.",
       "brief": "yesterday — had."
      },
      {
       "s": "You should have your eyes tested.",
       "ok": true,
       "why": "Всё верно: should + have + что + V3.",
       "brief": "should have."
      },
      {
       "s": "She doesn't like having her photo taken.",
       "ok": true,
       "why": "Всё верно: like + having + что + V3.",
       "brief": "like having."
      },
      {
       "s": "I want have my jacket cleaned.",
       "ok": false,
       "why": "После want — *to have*: I want to have my jacket cleaned.",
       "brief": "want to have."
      }
     ],
     "why": "have в нужном времени + что + V3; going to / need + to have.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Dad is having the car serviced today.",
        "ok": true,
        "why": "Всё верно: is having + что + V3.",
        "brief": "is having + что + V3."
       },
       {
        "s": "We have had the windows cleaned last week.",
        "ok": false,
        "why": "С last week — прошлое: We *had* the windows cleaned last week.",
        "brief": "last week — had."
       },
       {
        "s": "You must have your passport photo taken.",
        "ok": true,
        "why": "Всё верно: must + have + что + V3.",
        "brief": "must have."
       },
       {
        "s": "I'm going to having my bike repaired.",
        "ok": false,
        "why": "После going to — *have*: I'm going to have my bike repaired.",
        "brief": "going to have."
       },
       {
        "s": "I hate having my teeth checked.",
        "ok": true,
        "why": "Всё верно: hate + having + что + V3.",
        "brief": "hate having."
       }
      ],
      "why": "have в нужном времени + что + V3; going to / need + to have."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "have (в нужном времени) + что + V3.",
   "items": [
    {
     "ru": "Сейчас нам ремонтируют крышу.",
     "words": [
      "We",
      "are",
      "having",
      "our",
      "roof",
      "repaired",
      "at",
      "the",
      "moment"
     ],
     "extra": [
      "repairing"
     ],
     "answer": "We are having our roof repaired at the moment.",
     "why": "Процесс сейчас: are having + что + V3.",
     "extraWhy": {
      "repairing": "В конце — 3-я форма *repaired*, не -ing."
     },
     "wrong": [
      {
       "a": "We are having repaired our roof at the moment.",
       "why": "Сначала *что* (our roof), потом V3: are having our roof repaired."
      }
     ],
     "other": "Начни с We are having our roof, потом repaired at the moment.",
     "retry": {
      "ru": "Сейчас Анне делают причёску.",
      "words": [
       "Anna",
       "is",
       "having",
       "her",
       "hair",
       "done",
       "at",
       "the",
       "moment"
      ],
      "extra": [
       "doing"
      ],
      "answer": "Anna is having her hair done at the moment.",
      "why": "Процесс сейчас: is having + что + V3.",
      "extraWhy": {
       "doing": "В конце — 3-я форма *done*, не -ing."
      },
      "wrong": [
       {
        "a": "Anna is having done her hair at the moment.",
        "why": "Сначала *что* (her hair), потом V3: is having her hair done."
       }
      ],
      "other": "Начни с Anna is having her hair, потом done at the moment.",
      "alt": [
       "At the moment Anna is having her hair done."
      ]
     },
     "alt": [
      "At the moment we are having our roof repaired."
     ]
    },
    {
     "ru": "Тебе нужно проверить зрение.",
     "words": [
      "You",
      "need",
      "to",
      "have",
      "your",
      "eyes",
      "checked"
     ],
     "extra": [
      "having"
     ],
     "answer": "You need to have your eyes checked.",
     "why": "need + to have + что + V3.",
     "extraWhy": {
      "having": "После need — *to have*, не having."
     },
     "wrong": [
      {
       "a": "You need to have checked your eyes.",
       "why": "Сначала *что* (your eyes), потом V3: to have your eyes checked."
      }
     ],
     "other": "Начни с You need to have, потом your eyes checked.",
     "retry": {
      "ru": "Мне надо починить телефон (в мастерской).",
      "words": [
       "I",
       "need",
       "to",
       "have",
       "my",
       "phone",
       "repaired"
      ],
      "extra": [
       "having"
      ],
      "answer": "I need to have my phone repaired.",
      "why": "need + to have + что + V3.",
      "extraWhy": {
       "having": "После need — *to have*, не having."
      },
      "wrong": [
       {
        "a": "I need to have repaired my phone.",
        "why": "Сначала *что* (my phone), потом V3: to have my phone repaired."
       }
      ],
      "other": "Начни с I need to have, потом my phone repaired."
     }
    }
   ]
  }
 ]
};
