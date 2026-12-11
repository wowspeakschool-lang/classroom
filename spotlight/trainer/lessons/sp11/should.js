/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-should",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "should/shouldn't",
 "title": "should: советы",
 "video": "10+/Shouldn't+safety and crime prevention.mp4",
 "memo": {
  "rule": "Даём совет — {g:should} + глагол как в словаре: «стоит, следует, лучше бы». Советуем чего-то *не* делать — {r:shouldn't} + глагол.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Стоит",
     "{g:should} + V\n(без to, без -s)",
     "You {g:should} *lock* the door at night.\nДверь на ночь стоит запирать."
    ],
    [
     "Не стоит",
     "{r:shouldn't} + V\n= should not + V",
     "You {r:shouldn't} *leave* your keys under the mat.\nНе стоит оставлять ключи под ковриком."
    ]
   ]
  },
  "tables": [
   {
    "title": "should — одинаково для всех",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "I, you,\nwe, they",
      "We {g:should} *get* to know our neighbours.\nНам стоит познакомиться с соседями."
     ],
     [
      "he, she, it",
      "She {g:should} *call* the police.\nЕй стоит позвонить в полицию.\n(не {r:shoulds}, не {r:calls})"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You should to lock the door.",
    "good": "You should lock the door.",
    "why": "После should — без *to*."
   },
   {
    "bad": "He should locks his bike.",
    "good": "He should lock his bike.",
    "why": "После should — глагол без *-s*."
   },
   {
    "bad": "She shoulds ask her neighbours.",
    "good": "She should ask her neighbours.",
    "why": "У should нет *-s*, даже с she."
   }
  ],
  "remember": "{g:should} + глагол *как в словаре*: без to, без -s. Should одинаков для всех: I should, she should, they should.",
  "note": "Совет звучит мягче с *I think* или *Maybe*: I think you should… / Maybe you should…",
  "examples": [
   {
    "en": "You should lock all the windows before you go on holiday.",
    "ru": "Перед отпуском стоит закрыть все окна."
   },
   {
    "en": "I think you should talk to your neighbours about the noise.",
    "ru": "Думаю, тебе стоит поговорить с соседями о шуме."
   },
   {
    "en": "Everyone should know the emergency number.",
    "ru": "Каждому следует знать номер экстренной службы."
   },
   {
    "en": "You shouldn't open the door to strangers.",
    "ru": "Не стоит открывать дверь незнакомцам."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Совет — *should* + глагол как в словаре. После should — без to и без -s. У самого should -s не бывает.",
   "items": [
    {
     "q": "Someone tried to break into our garage last night. — You ___ call the police.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "Позвонить в полицию — хороший совет: *should* + V."
      },
      {
       "t": "should to",
       "why": "После should — без to: should *call*."
      },
      {
       "t": "shouldn't",
       "why": "*shouldn't* — «не стоит». А звонить в полицию как раз стоит: *should*."
      }
     ],
     "retry": {
      "q": "Your bike is outside in the street. — You ___ lock it.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "Запереть велосипед — хороший совет: *should* + V."
       },
       {
        "t": "should to",
        "why": "После should — без to: should *lock*."
       },
       {
        "t": "shouldn't",
        "why": "*shouldn't* — «не стоит». А запереть велосипед как раз стоит: *should*."
       }
      ]
     }
    },
    {
     "q": "My neighbour ___ turn down his music. It's two in the morning!",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "Сосед — he, но should одинаков для всех: he *should* turn down."
      },
      {
       "t": "shoulds",
       "why": "У should нет -s, даже с he: he *should*."
      },
      {
       "t": "should to",
       "why": "После should — без to: should *turn*."
      }
     ],
     "retry": {
      "q": "Our new flatmate ___ clean the kitchen after she cooks. It's always a mess!",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "Соседка — she, но should одинаков для всех: she *should* clean."
       },
       {
        "t": "shoulds",
        "why": "У should нет -s, даже с she: she *should*."
       },
       {
        "t": "should to",
        "why": "После should — без to: should *clean*."
       }
      ]
     }
    },
    {
     "q": "Kate wants to feel safer at home. She should ___ a good lock on the front door.",
     "opts": [
      {
       "t": "put",
       "ok": true,
       "why": "После should — глагол как в словаре: should *put*."
      },
      {
       "t": "puts",
       "why": "После should — глагол без -s, даже с she: should *put*."
      },
      {
       "t": "to put",
       "why": "После should — без to: should *put*."
      }
     ],
     "retry": {
      "q": "Tom is always tired in the morning. He should ___ to bed earlier.",
      "opts": [
       {
        "t": "go",
        "ok": true,
        "why": "После should — глагол как в словаре: should *go*."
       },
       {
        "t": "goes",
        "why": "После should — глагол без -s, даже с he: should *go*."
       },
       {
        "t": "to go",
        "why": "После should — без to: should *go*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери совет",
   "say": "Соедини проблему и подходящий совет.",
   "hint": "Подумай, что поможет в каждой ситуации. Совет — *should* + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "My neighbours are very noisy.",
       "r": "You should talk to them politely.",
       "why": "Шумные соседи — *стоит* вежливо с ними поговорить."
      },
      {
       "l": "I always forget my keys.",
       "r": "You should leave a spare key with a friend.",
       "why": "Забываешь ключи — *стоит* оставить запасной ключ у друга."
      },
      {
       "l": "There's a strange car outside our house every night.",
       "r": "You should tell the police.",
       "why": "Подозрительная машина каждую ночь — *стоит* сообщить в полицию."
      },
      {
       "l": "I don't know anyone in my new street.",
       "r": "You should invite your neighbours for tea.",
       "why": "Никого не знаешь — *стоит* пригласить соседей на чай."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Our street is very dark at night.",
        "r": "The council should put up more lights.",
        "why": "На улице темно — властям *стоит* поставить больше фонарей."
       },
       {
        "l": "I'm going on holiday for two weeks.",
        "r": "You should ask a neighbour to collect your post.",
        "why": "Уезжаешь надолго — *стоит* попросить соседа забирать почту."
       },
       {
        "l": "My flat is too small for my family.",
        "r": "You should look for a bigger one.",
        "why": "Квартира мала — *стоит* поискать побольше."
       },
       {
        "l": "Someone stole my bike from the garden.",
        "r": "You should buy a strong lock next time.",
        "why": "Украли велосипед — *стоит* купить надёжный замок."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Дай совет",
   "say": "Впиши should + глагол из скобок.",
   "hint": "*should* + глагол как в словаре: без to, без -s — даже с he и she.",
   "items": [
    {
     "q": "Your front door is very old. You ___ (change) the lock.",
     "answers": [
      "should change"
     ],
     "why": "Совет «стоит сменить замок»: *should change*.",
     "wrong": [
      {
       "a": [
        "should to change"
       ],
       "why": "После should — без to: should *change*."
      },
      {
       "a": [
        "should changes"
       ],
       "why": "После should — глагол без -s: should *change*."
      },
      {
       "a": [
        "shoulds change"
       ],
       "why": "У should нет -s: *should* change."
      },
      {
       "a": [
        "shouldn't change",
        "should not change"
       ],
       "why": "Дверь старая — замок как раз *стоит* сменить: should change."
      }
     ],
     "other": "Нужно should change.",
     "retry": {
      "q": "Your phone is always in your back pocket. You ___ (keep) it in your bag.",
      "answers": [
       "should keep"
      ],
      "why": "Совет «стоит держать в сумке»: *should keep*.",
      "wrong": [
       {
        "a": [
         "should to keep"
        ],
        "why": "После should — без to: should *keep*."
       },
       {
        "a": [
         "should keeps"
        ],
        "why": "После should — глагол без -s: should *keep*."
       },
       {
        "a": [
         "shoulds keep"
        ],
        "why": "У should нет -s: *should* keep."
       },
       {
        "a": [
         "shouldn't keep",
         "should not keep"
        ],
        "why": "Держать телефон в сумке как раз *стоит*: should keep."
       }
      ],
      "other": "Нужно should keep."
     }
    },
    {
     "q": "Ann cares a lot about her street. She ___ (join) the neighbourhood watch.",
     "answers": [
      "should join"
     ],
     "why": "Ann = she, но should без изменений: she *should join*.",
     "wrong": [
      {
       "a": [
        "should to join"
       ],
       "why": "После should — без to: should *join*."
      },
      {
       "a": [
        "should joins"
       ],
       "why": "После should — глагол без -s: should *join*."
      },
      {
       "a": [
        "shoulds join"
       ],
       "why": "У should нет -s: *should* join."
      }
     ],
     "other": "Нужно should join.",
     "retry": {
      "q": "Mark's car has been stolen twice! He ___ (fit) an alarm in it.",
      "answers": [
       "should fit"
      ],
      "why": "Mark = he, но should без изменений: he *should fit*.",
      "wrong": [
       {
        "a": [
         "should to fit"
        ],
        "why": "После should — без to: should *fit*."
       },
       {
        "a": [
         "should fits"
        ],
        "why": "После should — глагол без -s: should *fit*."
       },
       {
        "a": [
         "shoulds fit"
        ],
        "why": "У should нет -s: *should* fit."
       }
      ],
      "other": "Нужно should fit."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новая квартира",
   "hint": "Хороший совет — *should* + V. Плохая идея — *shouldn't* + V. Без to, без -s, без doesn't.",
   "items": [
    {
     "names": [
      "Lily",
      "Max"
     ],
     "scene": "Лили только что переехала. Её сосед Макс подсказывает, как сделать квартиру безопаснее.",
     "lines": [
      {
       "who": 0,
       "t": "Max, I've never lived alone before. How can I keep my flat safe?"
      },
      {
       "who": 1,
       "t": "Well, first you ___ fit a strong lock on the front door.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Поставить надёжный замок — хороший совет: *should* + V."
        },
        {
         "t": "should to",
         "why": "После should — без to: should *fit*."
        },
        {
         "t": "shouldn't",
         "why": "*shouldn't* — «не стоит». А замок как раз стоит поставить: *should*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. What else?"
      },
      {
       "who": 1,
       "t": "You ___ leave your windows open when you go out.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "Открытые окна, когда тебя нет дома, — плохая идея: *shouldn't* + V."
        },
        {
         "t": "should",
         "why": "*should* — «стоит». А оставлять окна открытыми не стоит: *shouldn't*."
        },
        {
         "t": "don't should",
         "why": "Так не говорят. «Не стоит» — *shouldn't*, без don't."
        }
       ]
      },
      {
       "who": 0,
       "t": "And my bike? It's in the garden now."
      },
      {
       "who": 1,
       "t": "It ___ stay in the hall, not outside.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Совет: велосипеду лучше стоять в прихожей — *should* + V."
        },
        {
         "t": "shoulds",
         "why": "У should нет -s, даже с it: it *should* stay."
        },
        {
         "t": "should to",
         "why": "После should — без to: should *stay*."
        }
       ]
      }
     ],
     "why": "should + V — стоит; shouldn't + V — не стоит. Без to, без -s, без don't.",
     "retry": {
      "names": [
       "Nick",
       "Olivia"
      ],
      "scene": "Ник жалуется Оливии на шумных соседей.",
      "lines": [
       {
        "who": 0,
        "t": "My neighbours have parties every weekend. I can't sleep!"
       },
       {
        "who": 1,
        "t": "I think you ___ talk to them first.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Сначала поговорить — хороший совет: *should* + V."
         },
         {
          "t": "should to",
          "why": "После should — без to: should *talk*."
         },
         {
          "t": "shouldn't",
          "why": "*shouldn't* — «не стоит». А поговорить как раз стоит: *should*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Maybe I'll just bang on the wall."
       },
       {
        "who": 1,
        "t": "No, you ___ do that. Be polite.",
        "opts": [
         {
          "t": "shouldn't",
          "ok": true,
          "why": "Стучать в стену — плохая идея: *shouldn't* + V."
         },
         {
          "t": "should",
          "why": "*should* — «стоит». А стучать в стену не стоит: *shouldn't*."
         },
         {
          "t": "don't should",
          "why": "Так не говорят. «Не стоит» — *shouldn't*, без don't."
         }
        ]
       },
       {
        "who": 0,
        "t": "And if they don't listen?"
       },
       {
        "who": 1,
        "t": "Then your landlord ___ speak to them.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Хозяин квартиры — he, но should одинаков для всех: *should* speak."
         },
         {
          "t": "shoulds",
          "why": "У should нет -s, даже с he: *should* speak."
         },
         {
          "t": "should to",
          "why": "После should — без to: should *speak*."
         }
        ]
       }
      ],
      "why": "should + V — стоит; shouldn't + V — не стоит. Без to, без -s, без don't."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После *should* — глагол как в словаре: без to, без -s. У самого should тоже нет -s.",
   "items": [
    {
     "q": "Четыре совета составлены правильно. В одном ошибка. Найди его.",
     "cards": [
      {
       "t": "You should lock the back door.",
       "why": "Подходит: should + lock — верно."
      },
      {
       "t": "She should get a dog.",
       "why": "Подходит: should + get — верно, без -s."
      },
      {
       "t": "We should meet our neighbours.",
       "why": "Подходит: should + meet — верно."
      },
      {
       "t": "He should to fit an alarm.",
       "ok": true,
       "why": "Лишнее — здесь ошибка: после should *to* не ставят. Правильно: He should fit an alarm."
      },
      {
       "t": "They should keep a spare key.",
       "why": "Подходит: should + keep — верно."
      }
     ],
     "why": "should + глагол как в словаре — без to и без -s.",
     "retry": {
      "q": "Четыре совета составлены правильно. В одном ошибка. Найди его.",
      "cards": [
       {
        "t": "You should close the gate.",
        "why": "Подходит: should + close — верно."
       },
       {
        "t": "He shoulds call the police.",
        "ok": true,
        "why": "Лишнее — здесь ошибка: у should нет -s. Правильно: He should call the police."
       },
       {
        "t": "We should paint the fence.",
        "why": "Подходит: should + paint — верно."
       },
       {
        "t": "She should ask for help.",
        "why": "Подходит: should + ask — верно, без -s."
       },
       {
        "t": "People should look after their street.",
        "why": "Подходит: should + look after — верно."
       }
      ],
      "why": "should + глагол как в словаре — без to и без -s."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи как совет",
   "say": "Перепиши как совет с should.",
   "hint": "«Это хорошая идея» = *should* + глагол как в словаре.",
   "items": [
    {
     "src": "It's a good idea to lock your bike.",
     "task": "Дай совет: You …",
     "answers": [
      "You should lock your bike."
     ],
     "why": "Хорошая идея → *should* + V: You should lock…",
     "wrong": [
      {
       "a": [
        "You should to lock your bike."
       ],
       "why": "После should — без to: should *lock*."
      },
      {
       "a": [
        "You shouldn't lock your bike.",
        "You should not lock your bike."
       ],
       "why": "Это хорошая идея — нужно *should*, а не shouldn't."
      }
     ],
     "other": "Нужно: You should lock your bike.",
     "retry": {
      "src": "It's a good idea to get to know your neighbours.",
      "task": "Дай совет: You …",
      "answers": [
       "You should get to know your neighbours."
      ],
      "why": "Хорошая идея → *should* + V: You should get to know…",
      "wrong": [
       {
        "a": [
         "You should to get to know your neighbours."
        ],
        "why": "После should — без to: should *get*."
       },
       {
        "a": [
         "You shouldn't get to know your neighbours.",
         "You should not get to know your neighbours."
        ],
        "why": "Это хорошая идея — нужно *should*, а не shouldn't."
       }
      ],
      "other": "Нужно: You should get to know your neighbours."
     }
    },
    {
     "src": "It's a good idea for Kate to ask her landlord for help.",
     "task": "Дай совет: Kate …",
     "answers": [
      "Kate should ask her landlord for help."
     ],
     "why": "Kate = she, но should без изменений: Kate *should ask*…",
     "wrong": [
      {
       "a": [
        "Kate should asks her landlord for help."
       ],
       "why": "После should — глагол без -s: should *ask*."
      },
      {
       "a": [
        "Kate shoulds ask her landlord for help."
       ],
       "why": "У should нет -s: Kate *should* ask."
      },
      {
       "a": [
        "Kate should to ask her landlord for help."
       ],
       "why": "После should — без to: should *ask*."
      }
     ],
     "other": "Нужно: Kate should ask her landlord for help.",
     "retry": {
      "src": "It's a good idea for Paul to move to a quieter street.",
      "task": "Дай совет: Paul …",
      "answers": [
       "Paul should move to a quieter street."
      ],
      "why": "Paul = he, но should без изменений: Paul *should move*…",
      "wrong": [
       {
        "a": [
         "Paul should moves to a quieter street."
        ],
        "why": "После should — глагол без -s: should *move*."
       },
       {
        "a": [
         "Paul shoulds move to a quieter street."
        ],
        "why": "У should нет -s: Paul *should* move."
       },
       {
        "a": [
         "Paul should to move to a quieter street."
        ],
        "why": "После should — без to: should *move*."
       }
      ],
      "other": "Нужно: Paul should move to a quieter street."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Советы новичку",
   "hint": "Ищи глагол сразу после *should*.",
   "items": [
    {
     "task": "Соседи пишут новичку. Нажми на все глаголы-советы (после should).",
     "text": "Welcome to Green Street! Here are some tips from your neighbours. You should join our street group online. You should put your bins out on Monday evening. The shop on the corner closes at nine, so you should buy your milk early!",
     "ok": [
      13,
      20,
      38
     ],
     "notes": {
      "13": "should join — совет: вступить в группу улицы.",
      "20": "should put — совет: выставлять мусорные баки в понедельник вечером.",
      "32": "closes — не совет, а просто факт: магазин закрывается в девять.",
      "38": "should buy — совет: покупать молоко пораньше."
     },
     "why": "Совет — глагол сразу после *should*. Остальные глаголы — просто факты.",
     "retry": {
      "task": "Нажми на все глаголы-советы (после should).",
      "text": "Moving into a new flat? Our advice is simple. You should check all the locks. You should meet the people next door. The landlord lives far away, so you should keep his phone number.",
      "ok": [
       11,
       17,
       30
      ],
      "notes": {
       "11": "should check — совет: проверить все замки.",
       "17": "should meet — совет: познакомиться с соседями.",
       "24": "lives — не совет, а просто факт: хозяин живёт далеко.",
       "30": "should keep — совет: сохранить его номер."
      },
      "why": "Совет — глагол сразу после *should*. Остальные глаголы — просто факты."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "У should нет -s. После should — глагол как в словаре.",
   "items": [
    {
     "s": "My brother shoulds tidy his room more often.",
     "bad": 2,
     "fix": [
      "should"
     ],
     "why": "У should нет -s, даже с he: *should* tidy.",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "После should — без to: should tidy."
      }
     ],
     "pick": {
      "3": "tidy — верно: после should глагол как в словаре.",
      "5": "room — верно: «комната»."
     },
     "retry": {
      "s": "Our neighbour shoulds cut the grass in his garden.",
      "bad": 2,
      "fix": [
       "should"
      ],
      "why": "У should нет -s, даже с he: *should* cut.",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "После should — без to: should cut."
       }
      ],
      "pick": {
       "3": "cut — верно: после should глагол как в словаре.",
       "7": "his — верно: «свой» (о соседе)."
      }
     }
    },
    {
     "s": "You should locks the door when you go out.",
     "bad": 2,
     "fix": [
      "lock"
     ],
     "why": "После should — глагол без -s: *lock*.",
     "wrong": [
      {
       "a": [
        "locking"
       ],
       "why": "После should — глагол без -ing: *lock*."
      },
      {
       "a": [
        "to lock"
       ],
       "why": "После should — без to: *lock*."
      }
     ],
     "pick": {
      "1": "should — верно: совет.",
      "7": "go — верно: you go out."
     },
     "retry": {
      "s": "She should keeps her money in a safe place.",
      "bad": 2,
      "fix": [
       "keep"
      ],
      "why": "После should — глагол без -s, даже с she: *keep*.",
      "wrong": [
       {
        "a": [
         "keeping"
        ],
        "why": "После should — глагол без -ing: *keep*."
       },
       {
        "a": [
         "to keep"
        ],
        "why": "После should — без to: *keep*."
       }
      ],
      "pick": {
       "1": "should — верно: совет.",
       "3": "her — верно: «свои» (о ней)."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлен каждый совет.",
   "hint": "*should* + глагол как в словаре. Без to, без -s — ни у should, ни у глагола.",
   "items": [
    {
     "q": "Правильно ли составлен совет?",
     "rows": [
      {
       "s": "You should call a locksmith.",
       "ok": true,
       "why": "should + call — верно.",
       "brief": "should call — верно."
      },
      {
       "s": "He should to buy a new lock.",
       "ok": false,
       "why": "После should — без to: He should *buy* a new lock.",
       "brief": "Без to."
      },
      {
       "s": "She should asks for help.",
       "ok": false,
       "why": "После should — глагол без -s: She should *ask* for help.",
       "brief": "should ask, без -s."
      },
      {
       "s": "We should look after our street.",
       "ok": true,
       "why": "should + look after — верно.",
       "brief": "should look after — верно."
      },
      {
       "s": "They shoulds plant some trees.",
       "ok": false,
       "why": "У should нет -s: They *should* plant some trees.",
       "brief": "should, без -s."
      },
      {
       "s": "I think you should talk to him.",
       "ok": true,
       "why": "I think you should + talk — верно, совет звучит мягче.",
       "brief": "should talk — верно."
      }
     ],
     "why": "should + глагол как в словаре: без to, без -s.",
     "retry": {
      "q": "Правильно ли составлен совет?",
      "rows": [
       {
        "s": "You should close the windows.",
        "ok": true,
        "why": "should + close — верно.",
        "brief": "should close — верно."
       },
       {
        "s": "She shoulds move house.",
        "ok": false,
        "why": "У should нет -s: She *should* move house.",
        "brief": "should, без -s."
       },
       {
        "s": "We should help our elderly neighbours.",
        "ok": true,
        "why": "should + help — верно.",
        "brief": "should help — верно."
       },
       {
        "s": "He should to tell his parents.",
        "ok": false,
        "why": "После should — без to: He should *tell* his parents.",
        "brief": "Без to."
       },
       {
        "s": "You should keeps calm.",
        "ok": false,
        "why": "После should — глагол без -s: You should *keep* calm.",
        "brief": "should keep, без -s."
       },
       {
        "s": "Maybe you should get a dog.",
        "ok": true,
        "why": "Maybe you should + get — верно, совет звучит мягче.",
        "brief": "should get — верно."
       }
      ],
      "why": "should + глагол как в словаре: без to, без -s."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери совет",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + *should* + глагол как в словаре + остальное.",
   "items": [
    {
     "ru": "Тебе стоит поговорить со своими соседями.",
     "words": [
      "you",
      "should",
      "talk",
      "to",
      "your",
      "neighbours"
     ],
     "extra": [
      "talks"
     ],
     "answer": "You should talk to your neighbours.",
     "why": "*should* + глагол как в словаре: should talk.",
     "extraWhy": {
      "talks": "После should — без -s: talk."
     },
     "other": "You + should + talk + с кем.",
     "retry": {
      "ru": "Тебе стоит повесить фонарь над дверью.",
      "words": [
       "you",
       "should",
       "put",
       "a",
       "light",
       "over",
       "the",
       "door"
      ],
      "extra": [
       "puts"
      ],
      "answer": "You should put a light over the door.",
      "why": "*should* + глагол как в словаре: should put.",
      "extraWhy": {
       "puts": "После should — без -s: put."
      },
      "other": "You + should + put + что + где."
     }
    },
    {
     "ru": "Думаю, Анне стоит переехать в квартиру побольше.",
     "words": [
      "I",
      "think",
      "Anna",
      "should",
      "move",
      "to",
      "a",
      "bigger",
      "flat"
     ],
     "extra": [
      "moves"
     ],
     "answer": "I think Anna should move to a bigger flat.",
     "why": "I think + Anna + *should* + move…",
     "extraWhy": {
      "moves": "После should — без -s, даже с she: move."
     },
     "other": "I think + кто + should + move + куда.",
     "retry": {
      "ru": "Думаю, Тому стоит купить замок для велосипеда.",
      "words": [
       "I",
       "think",
       "Tom",
       "should",
       "buy",
       "a",
       "bike",
       "lock"
      ],
      "extra": [
       "buys"
      ],
      "answer": "I think Tom should buy a bike lock.",
      "why": "I think + Tom + *should* + buy…",
      "extraWhy": {
       "buys": "После should — без -s, даже с he: buy."
      },
      "other": "I think + кто + should + buy + что."
     }
    }
   ]
  }
 ]
};
