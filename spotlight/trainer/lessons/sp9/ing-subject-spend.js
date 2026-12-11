/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-ing-subject-spend",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: Living here is fun. I spend hours reading.",
 "memo": {
  "rule": "Хотим назвать *занятие* и сказать о нём что-то («Жить у моря — здорово») — ставим в начало глагол с {o:‑ing}. И после *spend / waste / lose* + время или деньги — тоже {o:‑ing}.",
  "table": {
   "head": [
    "",
    "Как",
    "Пример"
   ],
   "rows": [
    [
     "Занятие в начале",
     "{o:V‑ing} + {b:is / was}",
     "{o:Living} in a big city {b:is} exciting.\nЖить в большом городе интересно."
    ],
    [
     "spend",
     "spend + время / деньги + {o:V‑ing}",
     "I {p:spend} an hour {o:doing} my homework.\nЯ трачу час на домашнее задание."
    ],
    [
     "waste",
     "waste + время / деньги + {o:V‑ing}",
     "Don't {p:waste} time {o:arguing}.\nНе трать время на споры."
    ],
    [
     "lose",
     "lose + время + {o:V‑ing}",
     "We {p:lost} an hour {o:looking} for the keys.\nМы потеряли час, пока искали ключи."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Live in the country is quiet.",
    "good": "Living in the country is quiet.",
    "why": "Занятие в начале — с ‑ing."
   },
   {
    "bad": "Cleaning windows are boring.",
    "good": "Cleaning windows is boring.",
    "why": "Занятие одно — дальше *is*, как после it."
   },
   {
    "bad": "I spend an hour to tidy my room.",
    "good": "I spend an hour tidying my room.",
    "why": "После spend + время — сразу ‑ing, без to."
   }
  ],
  "remember": "Занятие на {o:‑ing} — это *одно* дело, даже если дальше много слов: {o:Cleaning} the windows {b:is} boring.",
  "note": "Время и деньги называем как угодно: two hours, the whole day, all my pocket money, a lot of money. She spends a lot of money buying clothes.",
  "examples": [
   {
    "en": "Sharing a room with my brother isn't easy.",
    "ru": "Жить в одной комнате с братом нелегко."
   },
   {
    "en": "Hoovering the stairs is my least favourite chore.",
    "ru": "Пылесосить лестницу — моя самая нелюбимая домашняя обязанность."
   },
   {
    "en": "Dad spent the whole weekend painting the fence.",
    "ru": "Папа все выходные красил забор."
   },
   {
    "en": "Don't waste your money buying things you don't need.",
    "ru": "Не трать деньги на вещи, которые тебе не нужны."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Занятие в начале — глагол с -ing. Занятие — одно дело, поэтому дальше is.",
   "items": [
    {
     "q": "___ in the countryside is good for your health.",
     "opts": [
      {
       "t": "Living",
       "ok": true,
       "why": "Занятие в начале — с -ing: *Living* in the countryside is…"
      },
      {
       "t": "Live",
       "why": "Без -ing это просьба или приказ («Живи!»). Занятие в начале — *Living*."
      },
      {
       "t": "Lives",
       "why": "*lives* — «живёт» (он / она). Здесь нужно занятие: *Living*."
      }
     ],
     "retry": {
      "q": "___ the dishes after dinner is my job.",
      "opts": [
       {
        "t": "Washing",
        "ok": true,
        "why": "Занятие в начале — с -ing: *Washing* the dishes is my job."
       },
       {
        "t": "Wash",
        "why": "Без -ing это просьба или приказ («Помой!»). Занятие в начале — *Washing*."
       },
       {
        "t": "Washes",
        "why": "*washes* — «моет» (он / она). Здесь нужно занятие: *Washing*."
       }
      ]
     }
    },
    {
     "q": "Doing chores ___ boring.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "*Doing chores* — одно занятие, поэтому *is*."
      },
      {
       "t": "are",
       "why": "chores — много, но занятие одно: *Doing chores* is boring."
      },
      {
       "t": "be",
       "why": "Нужна форма глагола be для одного: *is*."
      }
     ],
     "retry": {
      "q": "Walking dogs ___ a good way to earn some pocket money.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "*Walking dogs* — одно занятие, поэтому *is*."
       },
       {
        "t": "are",
        "why": "собак много, но занятие одно: *Walking dogs* is…"
       },
       {
        "t": "be",
        "why": "Нужна форма глагола be для одного: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди предложение с ошибкой",
   "hint": "Занятие в начале — с -ing. После spend / waste / lose + время — -ing, без to.",
   "items": [
    {
     "q": "Какое предложение составлено с ошибкой?",
     "why": "Swimming is healthy — занятие в начале с -ing. Остальные предложения верные.",
     "cards": [
      {
       "t": "Swim is healthy.",
       "ok": true,
       "why": "Ошибка: занятие в начале — с -ing: *Swimming* is healthy."
      },
      {
       "t": "Cooking is fun.",
       "why": "Верно: занятие с -ing + is."
      },
      {
       "t": "Gardening relaxes me.",
       "why": "Верно: занятие с -ing + relaxes (как после it)."
      },
      {
       "t": "Reading helps me sleep.",
       "why": "Верно: занятие с -ing + helps (как после it)."
      },
      {
       "t": "Shopping takes ages.",
       "why": "Верно: занятие с -ing + takes (как после it)."
      }
     ],
     "retry": {
      "q": "Какое предложение составлено с ошибкой?",
      "why": "После spend + время — сразу -ing: I spend hours *chatting* online. Остальные предложения верные.",
      "cards": [
       {
        "t": "I spend hours to chat online.",
        "ok": true,
        "why": "Ошибка: после spend + время — -ing, без to: I spend hours *chatting* online."
       },
       {
        "t": "We wasted an hour waiting.",
        "why": "Верно: waste + время + -ing."
       },
       {
        "t": "She spends her money buying clothes.",
        "why": "Верно: spend + деньги + -ing."
       },
       {
        "t": "I lost a day looking for my passport.",
        "why": "Верно: lose + время + -ing."
       },
       {
        "t": "They spend weekends fishing.",
        "why": "Верно: spend + время + -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с -ing",
   "hint": "Занятие в начале — с -ing (с большой буквы!). После spend / waste / lose + время или деньги — -ing. Правописание: tidy — tidying, have — having.",
   "items": [
    {
     "q": "I spend about an hour a day ___ (tidy) my room.",
     "answers": [
      "tidying"
     ],
     "why": "После *spend* + время — -ing. y сохраняется: *tidying*.",
     "wrong": [
      {
       "a": [
        "tidy",
        "to tidy"
       ],
       "why": "После spend + время — только -ing: *tidying*."
      },
      {
       "a": [
        "tidiing",
        "tiding"
       ],
       "why": "y перед -ing сохраняется: tidy — *tidying*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "My brother spends all his pocket money ___ (buy) games.",
      "answers": [
       "buying"
      ],
      "why": "После *spend* + деньги — -ing: *buying*.",
      "wrong": [
       {
        "a": [
         "buy",
         "to buy"
        ],
        "why": "После spend + деньги — только -ing: *buying*."
       },
       {
        "a": [
         "bought"
        ],
        "why": "После spend + деньги нужна форма -ing: *buying*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    },
    {
     "q": "___ (live) next to a busy road is really noisy.",
     "answers": [
      "Living"
     ],
     "why": "Занятие в начале — с -ing. Немая -e уходит: *Living*.",
     "wrong": [
      {
       "a": [
        "Live"
       ],
       "why": "Занятие в начале — с -ing: *Living*."
      },
      {
       "a": [
        "To live"
       ],
       "why": "Так тоже можно сказать, но звучит книжно, а здесь нужно слово на -ing: *Living*."
      },
      {
       "a": [
        "Liveing"
       ],
       "why": "Немая -e уходит: live — *living*."
      }
     ],
     "other": "Одно слово на -ing, с большой буквы.",
     "retry": {
      "q": "___ (have) a dog is a big responsibility.",
      "answers": [
       "Having"
      ],
      "why": "Занятие в начале — с -ing. Немая -e уходит: *Having*.",
      "wrong": [
       {
        "a": [
         "Have"
        ],
        "why": "Занятие в начале — с -ing: *Having*."
       },
       {
        "a": [
         "To have"
        ],
        "why": "Так тоже можно сказать, но звучит книжно, а здесь нужно слово на -ing: *Having*."
       },
       {
        "a": [
         "Haveing"
        ],
        "why": "Немая -e уходит: have — *having*."
       }
      ],
      "other": "Одно слово на -ing, с большой буквы."
     }
    },
    {
     "q": "Don't waste your time ___ (argue) with him.",
     "answers": [
      "arguing"
     ],
     "why": "После *waste* + время — -ing. Немая -e уходит: *arguing*.",
     "wrong": [
      {
       "a": [
        "argue",
        "to argue"
       ],
       "why": "После waste + время — только -ing: *arguing*."
      },
      {
       "a": [
        "argueing"
       ],
       "why": "Немая -e уходит: argue — *arguing*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "We lost two hours ___ (look) for a parking space.",
      "answers": [
       "looking"
      ],
      "why": "После *lose* + время — -ing: *looking*.",
      "wrong": [
       {
        "a": [
         "look",
         "to look"
        ],
        "why": "После lose + время — только -ing: *looking*."
       },
       {
        "a": [
         "looked"
        ],
        "why": "После lose + время нужна форма -ing: *looking*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Опять за компьютером!",
   "hint": "После spend / waste + время — -ing. Занятие в начале — тоже -ing.",
   "items": [
    {
     "names": [
      "Mum",
      "Jake"
     ],
     "scene": "Мама недовольна, что Джейк всё время играет в компьютерные игры.",
     "lines": [
      {
       "who": 0,
       "t": "Jake, you spend far too much time ___ computer games!",
       "opts": [
        {
         "t": "playing",
         "ok": true,
         "why": "После *spend* + время — -ing: *playing*."
        },
        {
         "t": "to play",
         "why": "После spend + время to не ставят: *playing*."
        },
        {
         "t": "play",
         "why": "После spend + время нужна форма -ing: *playing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But Mum, ___ games helps me relax.",
       "opts": [
        {
         "t": "playing",
         "ok": true,
         "why": "Занятие в начале своей части предложения — с -ing: *playing* games helps…"
        },
        {
         "t": "play",
         "why": "Занятие в роли «что помогает?» — с -ing: *playing* games."
        },
        {
         "t": "plays",
         "why": "*plays* — «играет» (он / она). Здесь занятие: *playing* games."
        }
       ]
      },
      {
       "who": 0,
       "t": "Maybe, but ___ outside is much better for you.",
       "opts": [
        {
         "t": "being",
         "ok": true,
         "why": "Занятие — с -ing: *being* outside is better…"
        },
        {
         "t": "be",
         "why": "Занятие в роли «что лучше?» — с -ing: *being* outside."
        },
        {
         "t": "is",
         "why": "*is* уже есть дальше. В начале нужно занятие: *being* outside."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, OK. I won't waste the whole weekend ___ in my room.",
       "opts": [
        {
         "t": "sitting",
         "ok": true,
         "why": "После *waste* + время — -ing: *sitting*."
        },
        {
         "t": "to sit",
         "why": "После waste + время to не ставят: *sitting*."
        },
        {
         "t": "sit",
         "why": "После waste + время нужна форма -ing: *sitting*."
        }
       ]
      }
     ],
     "why": "spend time playing, Playing games helps, Being outside is, waste the weekend sitting — везде -ing.",
     "retry": {
      "names": [
       "Dad",
       "Lily"
      ],
      "scene": "Папа с мамой сделали ремонт в комнате Лили, пока она была у бабушки.",
      "lines": [
       {
        "who": 0,
        "t": "Surprise! We spent the whole weekend ___ your room!",
        "opts": [
         {
          "t": "painting",
          "ok": true,
          "why": "После *spend* + время — -ing: *painting*."
         },
         {
          "t": "to paint",
          "why": "После spend + время to не ставят: *painting*."
         },
         {
          "t": "paint",
          "why": "После spend + время нужна форма -ing: *painting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow, thanks! ___ a room of my own is amazing.",
        "opts": [
         {
          "t": "Having",
          "ok": true,
          "why": "Занятие в начале — с -ing: *Having* a room of my own is…"
         },
         {
          "t": "Have",
          "why": "Без -ing это не занятие. В начале — *Having*."
         },
         {
          "t": "Has",
          "why": "*has* — «имеет» (он / она). В начале нужно занятие: *Having*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But we lost a lot of time ___ for the right colour.",
        "opts": [
         {
          "t": "looking",
          "ok": true,
          "why": "После *lose* + время — -ing: *looking*."
         },
         {
          "t": "to look",
          "why": "После lose + время to не ставят: *looking*."
         },
         {
          "t": "look",
          "why": "После lose + время нужна форма -ing: *looking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well, ___ the right colour is never easy!",
        "opts": [
         {
          "t": "choosing",
          "ok": true,
          "why": "Занятие в начале своей части предложения — с -ing: *choosing* the right colour is…"
         },
         {
          "t": "choose",
          "why": "Занятие в роли «что нелегко?» — с -ing: *choosing*."
         },
         {
          "t": "chose",
          "why": "*chose* — «выбрал» (прошедшее время). Здесь занятие: *choosing*."
         }
        ]
       }
      ],
      "why": "spent the weekend painting, Having a room is, lost time looking, Choosing is — везде -ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "is или are?",
   "hint": "Занятие на -ing — одно дело, даже если в нём много предметов: is. Люди или вещи во множественном числе — are.",
   "items": [
    {
     "cols": [
      "… is fun",
      "… are fun"
     ],
     "why": "Занятие на -ing (watching, collecting, living) — одно дело: is. Cousins, houses, neighbours — их много: are.",
     "cards": [
      {
       "t": "Watching cartoons",
       "c": 0,
       "why": "Занятие — одно дело: *Watching cartoons is* fun."
      },
      {
       "t": "Collecting stamps",
       "c": 0,
       "why": "Занятие — одно дело: *Collecting stamps is* fun."
      },
      {
       "t": "Living with my grandparents",
       "c": 0,
       "why": "Занятие — одно дело: *Living with my grandparents is* fun."
      },
      {
       "t": "My cousins",
       "c": 1,
       "why": "Двоюродных братьев много: *My cousins are* fun."
      },
      {
       "t": "Old houses",
       "c": 1,
       "why": "Домов много: *Old houses are* fun."
      },
      {
       "t": "Our new neighbours",
       "c": 1,
       "why": "Соседей много: *Our new neighbours are* fun."
      }
     ],
     "retry": {
      "cols": [
       "… is fun",
       "… are fun"
      ],
      "why": "Занятие на -ing (washing, going, taking) — одно дело: is. Brothers, flats, parents — их много: are.",
      "cards": [
       {
        "t": "Washing cars",
        "c": 0,
        "why": "Занятие — одно дело: *Washing cars is* fun."
       },
       {
        "t": "Going to bed late",
        "c": 0,
        "why": "Занятие — одно дело: *Going to bed late is* fun."
       },
       {
        "t": "Taking photos of my pets",
        "c": 0,
        "why": "Занятие — одно дело: *Taking photos of my pets is* fun."
       },
       {
        "t": "My little brothers",
        "c": 1,
        "why": "Братьев много: *My little brothers are* fun."
       },
       {
        "t": "Our school trips",
        "c": 1,
        "why": "Поездок много: *Our school trips are* fun."
       },
       {
        "t": "My parents",
        "c": 1,
        "why": "Родителей двое: *My parents are* fun."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "It's … to do → Doing … is … . It takes me (time) to do → I spend (time) doing.",
   "items": [
    {
     "src": "It's fun to live in a big city.",
     "task": "Начни с занятия на -ing.",
     "answers": [
      "Living in a big city is fun."
     ],
     "why": "Занятие ставим в начало с -ing: *Living in a big city* is fun.",
     "wrong": [
      {
       "a": [
        "Live in a big city is fun."
       ],
       "why": "Занятие в начале — с -ing: *Living*."
      },
      {
       "a": [
        "Living in a big city are fun."
       ],
       "why": "Занятие одно — *is*."
      }
     ],
     "other": "Living in a big city …",
     "retry": {
      "src": "It's hard to share a room with your brother.",
      "task": "Начни с занятия на -ing.",
      "answers": [
       "Sharing a room with your brother is hard."
      ],
      "why": "Занятие ставим в начало с -ing: *Sharing a room with your brother* is hard.",
      "wrong": [
       {
        "a": [
         "Share a room with your brother is hard."
        ],
        "why": "Занятие в начале — с -ing: *Sharing*."
       },
       {
        "a": [
         "Sharing a room with your brother are hard."
        ],
        "why": "Занятие одно — *is*."
       }
      ],
      "other": "Sharing a room with your brother …"
     }
    },
    {
     "src": "It takes me an hour to do the washing-up.",
     "task": "Скажи с глаголом spend. Начни с *I spend…*",
     "answers": [
      "I spend an hour doing the washing-up."
     ],
     "why": "*It takes me (время) to do* = *I spend (время) doing*: I spend an hour *doing* the washing-up.",
     "wrong": [
      {
       "a": [
        "I spend an hour to do the washing-up."
       ],
       "why": "После spend + время — -ing, без to: *doing*."
      },
      {
       "a": [
        "I spend an hour do the washing-up."
       ],
       "why": "После spend + время нужна форма -ing: *doing*."
      }
     ],
     "other": "I spend an hour + doing the washing-up.",
     "retry": {
      "src": "It took us all day to clean the garage.",
      "task": "Скажи с глаголом spend. Начни с *We spent…*",
      "answers": [
       "We spent all day cleaning the garage.",
       "We spent the whole day cleaning the garage."
      ],
      "why": "*It took us (время) to do* = *We spent (время) doing*: We spent all day *cleaning* the garage.",
      "wrong": [
       {
        "a": [
         "We spent all day to clean the garage."
        ],
        "why": "После spend + время — -ing, без to: *cleaning*."
       },
       {
        "a": [
         "We spent all day clean the garage."
        ],
        "why": "После spend + время нужна форма -ing: *cleaning*."
       }
      ],
      "other": "We spent all day + cleaning the garage."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Занятие в начале — с -ing, дальше is. После spend / waste + время или деньги — -ing, без to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Занятие в начале — -ing + is. spend / waste + время — -ing.",
     "rows": [
      {
       "s": "Cleaning the windows is my least favourite chore.",
       "ok": true,
       "why": "Верно: занятие с -ing + is.",
       "brief": "Да: Cleaning … is."
      },
      {
       "s": "Living in a small flat are difficult.",
       "ok": false,
       "why": "Занятие одно — is: Living in a small flat *is* difficult.",
       "brief": "Нужно: is."
      },
      {
       "s": "I spend an hour a day practising the piano.",
       "ok": true,
       "why": "Верно: spend + время + -ing.",
       "brief": "Да: spend an hour practising."
      },
      {
       "s": "My dad wasted the whole morning to fix the car.",
       "ok": false,
       "why": "После waste + время — -ing: wasted the whole morning *fixing* the car.",
       "brief": "Нужно: wasted … fixing."
      },
      {
       "s": "Grow vegetables is a great hobby.",
       "ok": false,
       "why": "Занятие в начале — с -ing: *Growing* vegetables is a great hobby.",
       "brief": "Нужно: Growing."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Занятие в начале — -ing + is. spend / waste + время или деньги — -ing.",
      "rows": [
       {
        "s": "Taking out the rubbish is my brother's job.",
        "ok": true,
        "why": "Верно: занятие с -ing + is.",
        "brief": "Да: Taking out … is."
       },
       {
        "s": "Moving house are always stressful.",
        "ok": false,
        "why": "Занятие одно — is: Moving house *is* always stressful.",
        "brief": "Нужно: is."
       },
       {
        "s": "We wasted two hours waiting for the plumber.",
        "ok": true,
        "why": "Верно: waste + время + -ing.",
        "brief": "Да: wasted two hours waiting."
       },
       {
        "s": "She spends a lot of money to buy clothes.",
        "ok": false,
        "why": "После spend + деньги — -ing: spends a lot of money *buying* clothes.",
        "brief": "Нужно: spends … buying."
       },
       {
        "s": "Walk to school takes me ten minutes.",
        "ok": false,
        "why": "Занятие в начале — с -ing: *Walking* to school takes me ten minutes.",
        "brief": "Нужно: Walking."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь первое слово: занятие — с -ing? После spend / waste + время — -ing? После занятия — is, не are.",
   "items": [
    {
     "s": "Share a room with my sister is not easy.",
     "bad": 0,
     "fix": [
      "Sharing",
      "To share"
     ],
     "why": "Занятие в начале — с -ing: *Sharing* a room…",
     "wrong": [
      {
       "a": [
        "Shared"
       ],
       "why": "Занятие в начале — с -ing: *Sharing*."
      }
     ],
     "retry": {
      "s": "Hoover the stairs is hard work.",
      "bad": 0,
      "fix": [
       "Hoovering",
       "To hoover"
      ],
      "why": "Занятие в начале — с -ing: *Hoovering* the stairs…",
      "wrong": [
       {
        "a": [
         "Hoovered"
        ],
        "why": "Занятие в начале — с -ing: *Hoovering*."
       }
      ]
     }
    },
    {
     "s": "I spend every Saturday morning help my granddad in the garden.",
     "bad": 5,
     "fix": [
      "helping"
     ],
     "why": "После spend + время — -ing: *helping*.",
     "wrong": [
      {
       "a": [
        "helped",
        "to help"
       ],
       "why": "После spend + время — только -ing: *helping*."
      }
     ],
     "pick": {
      "1": "*spend* на месте. Ошибка — в глаголе после времени."
     },
     "retry": {
      "s": "They wasted the whole evening watch TV.",
      "bad": 5,
      "fix": [
       "watching"
      ],
      "why": "После waste + время — -ing: *watching*.",
      "wrong": [
       {
        "a": [
         "watched",
         "to watch"
        ],
        "why": "После waste + время — только -ing: *watching*."
       }
      ],
      "pick": {
       "1": "*wasted* на месте. Ошибка — в глаголе после времени."
      }
     }
    },
    {
     "s": "Keeping pets are a lot of work.",
     "bad": 2,
     "fix": [
      "is"
     ],
     "why": "Занятие на -ing — одно дело: Keeping pets *is* a lot of work.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "Нужна форма для одного: *is*."
      }
     ],
     "pick": {
      "1": "*pets* — на месте. Питомцев много, но занятие одно — ошибка в глаголе после."
     },
     "retry": {
      "s": "Doing the washing-up are boring.",
      "bad": 3,
      "fix": [
       "is"
      ],
      "why": "Занятие на -ing — одно дело: Doing the washing-up *is* boring.",
      "wrong": [
       {
        "a": [
         "be"
        ],
        "why": "Нужна форма для одного: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "hint": "-ing в начале — «занятие» (чтение, жить, ухаживать). После spend / waste / lose — «тратить время / деньги на…».",
   "items": [
    {
     "pairs": [
      {
       "l": "I spend hours reading.",
       "r": "Я часами читаю.",
       "why": "*spend hours reading* — проводить часы за чтением."
      },
      {
       "l": "Reading is my hobby.",
       "r": "Чтение — моё хобби.",
       "why": "*Reading* в начале — занятие: «чтение»."
      },
      {
       "l": "Don't waste time reading that!",
       "r": "Не трать время на это чтиво!",
       "why": "*waste time reading* — тратить время на чтение."
      },
      {
       "l": "We lost an hour looking for the cat.",
       "r": "Мы потеряли час, пока искали кота.",
       "why": "*lose an hour looking* — потерять час на поиски."
      },
      {
       "l": "Looking after a cat is easy.",
       "r": "Ухаживать за кошкой легко.",
       "why": "*Looking after* в начале — занятие: «ухаживать»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She spends her money buying books.",
        "r": "Она тратит деньги на книги.",
        "why": "*spend money buying* — тратить деньги на покупку."
       },
       {
        "l": "Buying books is expensive.",
        "r": "Покупать книги дорого.",
        "why": "*Buying* в начале — занятие: «покупать»."
       },
       {
        "l": "Don't waste money buying junk.",
        "r": "Не трать деньги на всякий хлам.",
        "why": "*waste money buying* — тратить деньги впустую."
       },
       {
        "l": "Painting the fence took all day.",
        "r": "Покраска забора заняла весь день.",
        "why": "*Painting* в начале — занятие: «покраска»."
       },
       {
        "l": "We spent all day painting the fence.",
        "r": "Мы весь день красили забор.",
        "why": "*spend all day painting* — провести весь день за покраской."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Занятие на -ing в начале + is. spend + время / деньги + -ing — без to и без for.",
   "items": [
    {
     "ru": "Жить в деревне — спокойно.",
     "words": [
      "Living",
      "in",
      "a",
      "village",
      "is",
      "peaceful"
     ],
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "Занятие одно — *is*, а не are."
     },
     "answer": "Living in a village is peaceful.",
     "why": "Занятие в начале — с -ing, дальше is: *Living in a village is* peaceful.",
     "other": "Начни с Living …",
     "retry": {
      "ru": "Ходить по магазинам с мамой утомительно.",
      "words": [
       "Going",
       "shopping",
       "with",
       "my",
       "mum",
       "is",
       "tiring"
      ],
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "Занятие одно — *is*, а не are."
      },
      "answer": "Going shopping with my mum is tiring.",
      "why": "Занятие в начале — с -ing, дальше is: *Going shopping with my mum is* tiring.",
      "other": "Начни с Going shopping …"
     }
    },
    {
     "ru": "Я трачу много времени на дорогу в школу.",
     "words": [
      "I",
      "spend",
      "a",
      "lot",
      "of",
      "time",
      "travelling",
      "to",
      "school"
     ],
     "extra": [
      "for"
     ],
     "extraWhy": {
      "for": "После spend + время сразу -ing, без for."
     },
     "answer": "I spend a lot of time travelling to school.",
     "why": "spend + время + -ing: I spend a lot of time *travelling* to school.",
     "other": "Начни с I spend a lot of time …",
     "retry": {
      "ru": "Мой брат тратит все карманные деньги на сладости.",
      "words": [
       "My",
       "brother",
       "spends",
       "all",
       "his",
       "pocket",
       "money",
       "buying",
       "sweets"
      ],
      "extra": [
       "for"
      ],
      "extraWhy": {
       "for": "После spend + деньги сразу -ing, без for."
      },
      "answer": "My brother spends all his pocket money buying sweets.",
      "why": "spend + деньги + -ing: My brother spends all his pocket money *buying* sweets.",
      "other": "Начни с My brother spends all his pocket money …"
     }
    }
   ]
  }
 ]
};
