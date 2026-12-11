/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-need-doing",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive vs -ing (difference in meaning)",
 "title": "need doing: The walls need painting, My car wants cleaning",
 "memo": {
  "rule": "Кто делает? Если {b:человек сам} должен что-то сделать — {b:need to + V}. Если {o:с вещью} надо что-то сделать (помыть, починить, покрасить) — {p:need} {o:V‑ing} или {p:need} {o:to be + V3}.",
  "table": {
   "head": [
    "",
    "Модель",
    "Пример"
   ],
   "rows": [
    [
     "Человек сам",
     "{b:need to} + V",
     "I {b:need to wash} my bike.\nМне нужно помыть велосипед."
    ],
    [
     "С вещью",
     "{p:need} + V{o:‑ing}",
     "My bike {p:needs} {o:washing}.\nВелосипед нужно помыть."
    ],
    [
     "С вещью",
     "{p:need} + {o:to be} V3",
     "My bike {p:needs} {o:to be washed}.\nВелосипед нужно помыть."
    ]
   ]
  },
  "tables": [
   {
    "title": "need, want, require + V‑ing — «надо сделать с вещью»",
    "head": [
     "Слово",
     "Как звучит",
     "Пример"
    ],
    "rows": [
     [
      "{p:need}",
      "обычное «нужно»",
      "The fence needs {o:painting}.\nЗабор нужно покрасить."
     ],
     [
      "{p:want}",
      "разговорное, британское",
      "My car wants {o:cleaning}.\nМашину пора почистить."
     ],
     [
      "{p:require}",
      "официальное «требует»",
      "The roof requires {o:repairing}.\nКрыша требует ремонта."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My jeans need to wash.",
    "good": "My jeans need washing.",
    "why": "Джинсы сами не стирают — *need -ing* (или *to be washed*)."
   },
   {
    "bad": "I need cleaning my room.",
    "good": "I need to clean my room.",
    "why": "Делаю *я сам* — *need to + V*."
   },
   {
    "bad": "The fence needs being painted.",
    "good": "The fence needs painting / to be painted.",
    "why": "После *need* — *-ing* или *to be + V3*, без being."
   }
  ],
  "remember": "Вещь + {p:need} {o:V‑ing} = вещь + {p:need} {o:to be + V3}: The car needs {o:washing} = The car needs {o:to be washed}.",
  "note": "*want + -ing* значит не «хотеть», а «требует, пора»: My shoes want cleaning — туфли пора почистить. «Хотеть» — want to: I want to clean my shoes.",
  "examples": [
   {
    "en": "The kitchen walls need painting.",
    "ru": "Стены на кухне нужно покрасить."
   },
   {
    "en": "These shirts need to be ironed.",
    "ru": "Эти рубашки нужно погладить."
   },
   {
    "en": "I need to save money for a new laptop.",
    "ru": "Мне нужно копить деньги на новый ноутбук."
   },
   {
    "en": "My old trainers want cleaning.",
    "ru": "Мои старые кроссовки пора почистить."
   },
   {
    "en": "The washing machine requires repairing.",
    "ru": "Стиральная машина требует ремонта."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Кто делает?",
   "hint": "С вещью надо что-то сделать — *need / want + -ing*. Человек сам должен — *need to + V*.",
   "items": [
    {
     "q": "The chain on my bike is very dirty. It needs ___.",
     "opts": [
      {
       "t": "cleaning",
       "why": "С вещью (цепью) надо что-то сделать — *need + -ing*: needs *cleaning*.",
       "ok": true
      },
      {
       "t": "to clean",
       "why": "*need to clean* — человек сам должен почистить. Цепь сама себя не чистит: needs *cleaning*."
      },
      {
       "t": "clean",
       "why": "После *need* голый глагол нельзя: needs *cleaning*."
      }
     ],
     "retry": {
      "q": "The grass in our garden is too long. It needs ___.",
      "opts": [
       {
        "t": "cutting",
        "why": "С вещью (травой) надо что-то сделать — *need + -ing*: needs *cutting*.",
        "ok": true
       },
       {
        "t": "to cut",
        "why": "*need to cut* — человек сам должен подстричь. Трава сама себя не стрижёт: needs *cutting*."
       },
       {
        "t": "cut",
        "why": "После *need* голый глагол нельзя: needs *cutting*."
       }
      ]
     }
    },
    {
     "q": "My friends are coming at six, so I need ___ my room.",
     "opts": [
      {
       "t": "to tidy",
       "why": "Делаю *я сам* — *need to + V*: need *to tidy*.",
       "ok": true
      },
      {
       "t": "tidying",
       "why": "*need + -ing* — когда с вещью что-то надо сделать. Тут делаю *я сам*: need *to tidy*."
      },
      {
       "t": "to be tidied",
       "why": "*to be + V3* — про вещь: My room needs to be tidied. После *I need* — *to tidy*."
      }
     ],
     "retry": {
      "q": "Our curtains are too old. We need ___ new ones.",
      "opts": [
       {
        "t": "to buy",
        "why": "Делаем *мы сами* — *need to + V*: need *to buy*.",
        "ok": true
       },
       {
        "t": "buying",
        "why": "*need + -ing* — когда с вещью что-то надо сделать. Тут делаем *мы сами*: need *to buy*."
       },
       {
        "t": "to be bought",
        "why": "*to be + V3* — про вещь: New curtains need to be bought. После *We need* — *to buy*."
       }
      ]
     }
    },
    {
     "q": "This jacket is torn. It wants ___.",
     "opts": [
      {
       "t": "mending",
       "why": "*want + -ing* — «требует, пора»: wants *mending* — куртку пора зашить.",
       "ok": true
      },
      {
       "t": "to mend",
       "why": "*want to mend* — «хочет зашить». Куртка ничего не хочет: wants *mending*."
      },
      {
       "t": "mend",
       "why": "После *want* голый глагол нельзя: wants *mending*."
      }
     ],
     "retry": {
      "q": "Your shoes are covered in mud. They want ___.",
      "opts": [
       {
        "t": "cleaning",
        "why": "*want + -ing* — «требует, пора»: want *cleaning* — туфли пора почистить.",
        "ok": true
       },
       {
        "t": "to clean",
        "why": "*want to clean* — «хотят почистить». Туфли ничего не хотят: want *cleaning*."
       },
       {
        "t": "clean",
        "why": "После *want* голый глагол нельзя: want *cleaning*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Старая квартира",
   "hint": "Ищи *need / want / require* + *-ing* после названия вещи. *need to + V* — человек делает сам.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые значат: «с вещью надо это сделать».",
     "text": "Our old flat needs a lot of work. The kitchen walls need painting, and the windows want cleaning. My brother is helping me, but I need to buy more paint. The front door requires repairing too.",
     "ok": [
      12,
      17,
      34
     ],
     "notes": {
      "21": "*is helping* — брат помогает сам, это просто Present Continuous.",
      "27": "*need to buy* — покупаю я сам. Это не про вещь.",
      "12": "*need painting* — стены надо покрасить.",
      "17": "*want cleaning* — окна пора помыть.",
      "34": "*requires repairing* — дверь требует ремонта."
     },
     "why": "need painting, want cleaning, requires repairing — с вещью надо что-то сделать. is helping и need to buy — человек делает сам.",
     "retry": {
      "task": "Нажми на все глаголы, которые значат: «с вещью надо это сделать».",
      "text": "Grandad's car is in a terrible state. The tyres need changing, and the seats want washing. He is fixing the lights himself, but he needs to find a mechanic. The engine requires checking as well.",
      "ok": [
       10,
       15,
       32
      ],
      "notes": {
       "18": "*is fixing* — дедушка чинит сам, это просто Present Continuous.",
       "26": "*needs to find* — найти должен он сам. Это не про вещь.",
       "10": "*need changing* — шины надо поменять.",
       "15": "*want washing* — сиденья пора помыть.",
       "32": "*requires checking* — двигатель требует проверки."
      },
      "why": "need changing, want washing, requires checking — с вещью надо что-то сделать. is fixing и needs to find — человек делает сам."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму",
   "say": "Поставь глагол из скобок в нужную форму. Если подходят две формы — впиши любую.",
   "hint": "Кто делает? Человек сам — *need to + V*. С вещью — *V-ing* или *to be + V3*.",
   "items": [
    {
     "q": "The fridge is empty. Mum needs ___ (go) shopping.",
     "answers": [
      "to go"
     ],
     "why": "Мама *сама* пойдёт за покупками — *need to + V*: needs *to go*.",
     "wrong": [
      {
       "a": [
        "going"
       ],
       "why": "*need + -ing* — когда с вещью что-то надо сделать. Мама делает сама — *to go*."
      },
      {
       "a": [
        "go"
       ],
       "why": "Нужна частица *to*: needs *to go*."
      }
     ],
     "other": "Человек сам — need to + V.",
     "retry": {
      "q": "I want a new laptop, so I need ___ (save) money.",
      "answers": [
       "to save"
      ],
      "why": "Копить буду *я сам* — *need to + V*: need *to save*.",
      "wrong": [
       {
        "a": [
         "saving"
        ],
        "why": "*need + -ing* — когда с вещью что-то надо сделать. Делаю я сам — *to save*."
       },
       {
        "a": [
         "save"
        ],
        "why": "Нужна частица *to*: need *to save*."
       }
      ],
      "other": "Человек сам — need to + V."
     }
    },
    {
     "q": "These shirts are creased. They need ___ (iron).",
     "answers": [
      "ironing",
      "to be ironed"
     ],
     "why": "С вещью (рубашками) надо что-то сделать: need *ironing* или need *to be ironed*.",
     "wrong": [
      {
       "a": [
        "to iron"
       ],
       "why": "*need to iron* — рубашки сами должны гладить? Нет: *ironing* или *to be ironed*."
      },
      {
       "a": [
        "iron"
       ],
       "why": "После *need* голый глагол нельзя: *ironing* или *to be ironed*."
      }
     ],
     "other": "С вещью — V-ing или to be + V3.",
     "retry": {
      "q": "The plants on the balcony are dry. They need ___ (water).",
      "answers": [
       "watering",
       "to be watered"
      ],
      "why": "С вещью (растениями) надо что-то сделать: need *watering* или need *to be watered*.",
      "wrong": [
       {
        "a": [
         "to water"
        ],
        "why": "*need to water* — растения сами должны поливать? Нет: *watering* или *to be watered*."
       },
       {
        "a": [
         "water"
        ],
        "why": "После *need* голый глагол нельзя: *watering* или *to be watered*."
       }
      ],
      "other": "С вещью — V-ing или to be + V3."
     }
    },
    {
     "q": "Water is coming through the ceiling. The roof requires ___ (fix).",
     "answers": [
      "fixing",
      "to be fixed"
     ],
     "why": "С вещью (крышей) надо что-то сделать: requires *fixing* или *to be fixed*.",
     "wrong": [
      {
       "a": [
        "to fix"
       ],
       "why": "Крыша сама ничего не чинит: *fixing* или *to be fixed*."
      },
      {
       "a": [
        "fix"
       ],
       "why": "После *require* голый глагол нельзя: *fixing* или *to be fixed*."
      }
     ],
     "other": "С вещью — V-ing или to be + V3.",
     "retry": {
      "q": "Our old sofa is very dusty. It requires ___ (clean).",
      "answers": [
       "cleaning",
       "to be cleaned"
      ],
      "why": "С вещью (диваном) надо что-то сделать: requires *cleaning* или *to be cleaned*.",
      "wrong": [
       {
        "a": [
         "to clean"
        ],
        "why": "Диван сам ничего не чистит: *cleaning* или *to be cleaned*."
       },
       {
        "a": [
         "clean"
        ],
        "why": "После *require* голый глагол нельзя: *cleaning* или *to be cleaned*."
       }
      ],
      "other": "С вещью — V-ing или to be + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Человек или вещь?",
   "say": "Какая форма нужна на месте пропуска? Разложи по столбикам.",
   "hint": "Посмотри, кто стоит перед need: человек, который сам что-то делает, или вещь, с которой что-то надо сделать.",
   "items": [
    {
     "cols": [
      "Человек сам: need to + V",
      "С вещью: need / want + V-ing"
     ],
     "cards": [
      {
       "t": "I need … (wash) my hair.",
       "c": 0,
       "why": "Мою *я сам* — need *to wash*."
      },
      {
       "t": "My hair needs … (wash).",
       "c": 1,
       "why": "С волосами надо что-то сделать — needs *washing*."
      },
      {
       "t": "Dad needs … (call) the plumber.",
       "c": 0,
       "why": "Звонит *папа сам* — needs *to call*."
      },
      {
       "t": "The car needs … (service).",
       "c": 1,
       "why": "С машиной надо что-то сделать — needs *servicing*."
      },
      {
       "t": "These trousers want … (shorten).",
       "c": 1,
       "why": "Брюки пора укоротить — want *shortening*."
      },
      {
       "t": "We need … (pay) the electricity bill.",
       "c": 0,
       "why": "Платим *мы сами* — need *to pay*."
      }
     ],
     "why": "Человек сам — need to + V. С вещью надо что-то сделать — need / want + V-ing.",
     "retry": {
      "cols": [
       "Человек сам: need to + V",
       "С вещью: need / want + V-ing"
      ],
      "cards": [
       {
        "t": "You need … (charge) your phone.",
        "c": 0,
        "why": "Заряжаешь *ты сам* — need *to charge*."
       },
       {
        "t": "Your phone needs … (charge).",
        "c": 1,
        "why": "С телефоном надо что-то сделать — needs *charging*."
       },
       {
        "t": "Mum needs … (sew) on a button.",
        "c": 0,
        "why": "Пришивает *мама сама* — needs *to sew*."
       },
       {
        "t": "The carpet wants … (hoover).",
        "c": 1,
        "why": "Ковёр пора пропылесосить — wants *hoovering*."
       },
       {
        "t": "The bathroom tap needs … (fix).",
        "c": 1,
        "why": "С краном надо что-то сделать — needs *fixing*."
       },
       {
        "t": "I need … (return) these books to the library.",
        "c": 0,
        "why": "Возвращаю *я сам* — need *to return*."
       }
      ],
      "why": "Человек сам — need to + V. С вещью надо что-то сделать — need / want + V-ing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*needs washing* = *needs to be washed*. Если начинаешь с вещи — *need -ing* или *need to be + V3*.",
   "items": [
    {
     "src": "The car needs washing.",
     "task": "Скажи то же самое с to be + V3. Начни: The car needs…",
     "answers": [
      "The car needs to be washed."
     ],
     "why": "*need -ing* = *need to be + V3*: needs *to be washed*.",
     "wrong": [
      {
       "a": [
        "The car needs to wash."
       ],
       "why": "*needs to wash* — как будто машина сама моет. Нужно *to be washed*."
      },
      {
       "a": [
        "The car needs being washed."
       ],
       "why": "*being* здесь не ставим: *to be washed*."
      }
     ],
     "other": "Начни: The car needs to be … и третья форма глагола.",
     "retry": {
      "src": "The fence needs painting.",
      "task": "Скажи то же самое с to be + V3. Начни: The fence needs…",
      "answers": [
       "The fence needs to be painted."
      ],
      "why": "*need -ing* = *need to be + V3*: needs *to be painted*.",
      "wrong": [
       {
        "a": [
         "The fence needs to paint."
        ],
        "why": "*needs to paint* — как будто забор сам красит. Нужно *to be painted*."
       },
       {
        "a": [
         "The fence needs being painted."
        ],
        "why": "*being* здесь не ставим: *to be painted*."
       }
      ],
      "other": "Начни: The fence needs to be … и третья форма глагола."
     }
    },
    {
     "src": "Somebody needs to repair the washing machine.",
     "task": "Начни с вещи: The washing machine needs… (дальше -ing или to be + V3)",
     "answers": [
      "The washing machine needs repairing.",
      "The washing machine needs to be repaired."
     ],
     "why": "Начали с вещи — значит, *needs repairing* (или *needs to be repaired*).",
     "wrong": [
      {
       "a": [
        "The washing machine needs to repair."
       ],
       "why": "Машина сама себя не чинит: *needs repairing* или *to be repaired*."
      },
      {
       "a": [
        "The washing machine needs repair it."
       ],
       "why": "Лишнее *it* и голый глагол. Нужно: needs *repairing*."
      }
     ],
     "other": "Начни: The washing machine needs … + -ing (или to be + V3).",
     "retry": {
      "src": "Somebody needs to cut the grass.",
      "task": "Начни с вещи: The grass needs… (дальше -ing или to be + V3)",
      "answers": [
       "The grass needs cutting.",
       "The grass needs to be cut."
      ],
      "why": "Начали с вещи — значит, *needs cutting* (или *needs to be cut*).",
      "wrong": [
       {
        "a": [
         "The grass needs to cut."
        ],
        "why": "Трава сама себя не стрижёт: *needs cutting* или *to be cut*."
       },
       {
        "a": [
         "The grass needs to be cutted."
        ],
        "why": "*cut* — неправильный глагол, третья форма тоже *cut*: *to be cut*."
       }
      ],
      "other": "Начни: The grass needs … + -ing (или to be + V3)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Велосипед на продажу",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Кто делает? С вещью — *V-ing* (или *to be + V3*). Человек сам — *need to + V*.",
   "items": [
    {
     "names": [
      "Ella",
      "Tom"
     ],
     "scene": "Элла хочет продать свой старый велосипед. Том осматривает его.",
     "lines": [
      {
       "who": 1,
       "t": "Hmm, your bike looks a bit sad."
      },
      {
       "who": 0,
       "t": "I know. The chain needs ___.",
       "opts": [
        {
         "t": "oiling",
         "why": "С цепью надо что-то сделать — needs *oiling*.",
         "ok": true
        },
        {
         "t": "to oil",
         "why": "Цепь сама себя не смазывает: needs *oiling*."
        },
        {
         "t": "oil",
         "why": "После *need* голый глагол нельзя: *oiling*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the tyres are flat."
      },
      {
       "who": 0,
       "t": "Yes, they want ___ as well.",
       "opts": [
        {
         "t": "pumping up",
         "why": "*want + -ing* — «пора»: шины пора накачать — want *pumping up*.",
         "ok": true
        },
        {
         "t": "to pump up",
         "why": "*want to pump up* — «хотят накачать». Шины ничего не хотят: want *pumping up*."
        },
        {
         "t": "pump up",
         "why": "После *want* голый глагол нельзя: *pumping up*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I can help with that. I just need ___ my tools.",
       "opts": [
        {
         "t": "to get",
         "why": "Принесёт *Том сам* — need *to get*.",
         "ok": true
        },
        {
         "t": "getting",
         "why": "*need + -ing* — про вещь. Том делает сам: need *to get*."
        },
        {
         "t": "to be got",
         "why": "*to be + V3* — про вещь. Том делает сам: need *to get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks! And the seat needs ___ — it's much too low.",
       "opts": [
        {
         "t": "raising",
         "why": "С сиденьем надо что-то сделать — needs *raising*.",
         "ok": true
        },
        {
         "t": "to raise",
         "why": "Сиденье само себя не поднимает: needs *raising*."
        },
        {
         "t": "raise",
         "why": "После *need* голый глагол нельзя: *raising*."
        }
       ]
      }
     ],
     "why": "С вещью — need / want + V-ing. Человек сам — need to + V.",
     "retry": {
      "names": [
       "Sophie",
       "Dan"
      ],
      "scene": "Софи и Дэн помогают бабушке убрать дом перед праздником.",
      "lines": [
       {
        "who": 0,
        "t": "Where shall we start?"
       },
       {
        "who": 1,
        "t": "The windows are really dirty. They need ___.",
        "opts": [
         {
          "t": "washing",
          "why": "С окнами надо что-то сделать — need *washing*.",
          "ok": true
         },
         {
          "t": "to wash",
          "why": "Окна сами себя не моют: need *washing*."
         },
         {
          "t": "wash",
          "why": "После *need* голый глагол нельзя: *washing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And look at the carpet! It wants ___.",
        "opts": [
         {
          "t": "hoovering",
          "why": "*want + -ing* — «пора»: ковёр пора пропылесосить — wants *hoovering*.",
          "ok": true
         },
         {
          "t": "to hoover",
          "why": "*want to hoover* — «хочет пылесосить». Ковёр ничего не хочет: wants *hoovering*."
         },
         {
          "t": "hoover",
          "why": "После *want* голый глагол нельзя: *hoovering*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. I need ___ some cleaning stuff first.",
        "opts": [
         {
          "t": "to buy",
          "why": "Купит *Дэн сам* — need *to buy*.",
          "ok": true
         },
         {
          "t": "buying",
          "why": "*need + -ing* — про вещь. Дэн делает сам: need *to buy*."
         },
         {
          "t": "to be bought",
          "why": "*to be + V3* — про вещь. Дэн делает сам: need *to buy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. And the curtains need to be ___ too.",
        "opts": [
         {
          "t": "washed",
          "why": "*need to be + V3*: need to be *washed*.",
          "ok": true
         },
         {
          "t": "washing",
          "why": "После *to be* здесь нужна третья форма: to be *washed*."
         },
         {
          "t": "wash",
          "why": "После *to be* нужна третья форма: to be *washed*."
         }
        ]
       }
      ],
      "why": "С вещью — need / want + V-ing или need to be + V3. Человек сам — need to + V."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Человек сам — *need to + V*. Вещь — *need / want / require + -ing*.",
   "items": [
    {
     "s": "I need tidying my desk before the exam.",
     "bad": 2,
     "fix": [
      "to tidy"
     ],
     "why": "Делаю *я сам* — *need to + V*: need *to tidy*.",
     "wrong": [
      {
       "a": [
        "tidy"
       ],
       "why": "Нужна частица *to*: need *to tidy*."
      }
     ],
     "pick": {
      "1": "*need* на месте. Ошибка в глаголе после него: я делаю сам — нужен to + V."
     },
     "retry": {
      "s": "We need painting the fence ourselves this weekend.",
      "bad": 2,
      "fix": [
       "to paint"
      ],
      "why": "Делаем *мы сами* (ourselves) — *need to + V*: need *to paint*.",
      "wrong": [
       {
        "a": [
         "paint"
        ],
        "why": "Нужна частица *to*: need *to paint*."
       }
      ],
      "pick": {
       "1": "*need* на месте. Ошибка в глаголе после него: мы делаем сами — нужен to + V."
      }
     }
    },
    {
     "s": "These old boots want mend before winter.",
     "bad": 4,
     "fix": [
      "mending"
     ],
     "why": "С вещью надо что-то сделать — *want + -ing*: want *mending*.",
     "wrong": [
      {
       "a": [
        "to mend"
       ],
       "why": "*want to mend* — «хотят зашить». Ботинки ничего не хотят: want *mending*."
      }
     ],
     "pick": {
      "3": "*want* на месте: здесь оно значит «пора». Ошибка в глаголе после него."
     },
     "retry": {
      "s": "The kitchen tap requires fix as soon as possible.",
      "bad": 4,
      "fix": [
       "fixing"
      ],
      "why": "С вещью надо что-то сделать — *require + -ing*: requires *fixing*.",
      "wrong": [
       {
        "a": [
         "to fix"
        ],
        "why": "Кран сам себя не чинит: requires *fixing* (или *to be fixed*)."
       }
      ],
      "pick": {
       "3": "*requires* на месте. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри, кто стоит перед need: человек или вещь.",
   "items": [
    {
     "q": "В каком предложении делает сам человек, а не «с вещью надо что-то сделать»?",
     "cards": [
      {
       "t": "I need to paint the walls.",
       "why": "Здесь *я сам* должен покрасить — *need to + V*. Поэтому лишнее.",
       "ok": true
      },
      {
       "t": "The walls need painting.",
       "why": "Подходит: со стенами надо что-то сделать — *need -ing*."
      },
      {
       "t": "The walls need to be painted.",
       "why": "Подходит: *need to be + V3* — то же, что *need painting*."
      },
      {
       "t": "The walls want painting.",
       "why": "Подходит: *want -ing* — «пора покрасить»."
      },
      {
       "t": "The walls require painting.",
       "why": "Подходит: *require -ing* — «требуют покраски»."
      }
     ],
     "why": "need / want / require + -ing и need to be + V3 — с вещью надо что-то сделать; need to + V — человек сам.",
     "retry": {
      "q": "Какое предложение составлено неправильно?",
      "cards": [
       {
        "t": "My bike needs to repair.",
        "why": "Велосипед сам себя не чинит: needs *repairing* или *to be repaired*. Поэтому лишнее.",
        "ok": true
       },
       {
        "t": "My bike needs repairing.",
        "why": "Верно: с вещью — *need -ing*."
       },
       {
        "t": "My bike needs to be repaired.",
        "why": "Верно: *need to be + V3*."
       },
       {
        "t": "I need to repair my bike.",
        "why": "Верно: я сам — *need to + V*."
       },
       {
        "t": "My bike wants repairing.",
        "why": "Верно: *want -ing* — «пора починить»."
       }
      ],
      "why": "Вещь + need + -ing / to be + V3; человек + need to + V."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Кто стоит перед need: человек или вещь? От этого зависит форма.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "My jeans need washing.",
       "ok": true,
       "why": "Всё верно: с вещью — *need -ing*.",
       "brief": "need + -ing."
      },
      {
       "s": "The printer needs to fix.",
       "ok": false,
       "why": "Принтер сам себя не чинит: needs *fixing* / *to be fixed*.",
       "brief": "Нужно needs fixing."
      },
      {
       "s": "I need to finish my project tonight.",
       "ok": true,
       "why": "Всё верно: я сам — *need to + V*.",
       "brief": "need to + V."
      },
      {
       "s": "This old armchair wants cleaning.",
       "ok": true,
       "why": "Всё верно: *want -ing* — «пора почистить».",
       "brief": "want + -ing."
      },
      {
       "s": "We need booking a table for Saturday.",
       "ok": false,
       "why": "Мы сами — *need to + V*: need *to book*.",
       "brief": "Нужно need to book."
      }
     ],
     "why": "С вещью — need / want / require + V-ing или need to be + V3; человек сам — need to + V.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The dog needs walking twice a day.",
        "ok": true,
        "why": "Всё верно: с собакой надо что-то делать — *need -ing*.",
        "brief": "need + -ing."
       },
       {
        "s": "My phone needs to charge.",
        "ok": false,
        "why": "Телефон сам себя не заряжает: needs *charging* / *to be charged*.",
        "brief": "Нужно needs charging."
       },
       {
        "s": "You need to see a doctor.",
        "ok": true,
        "why": "Всё верно: ты сам — *need to + V*.",
        "brief": "need to + V."
       },
       {
        "s": "The windows need to be cleaned.",
        "ok": true,
        "why": "Всё верно: *need to be + V3*.",
        "brief": "need to be + V3."
       },
       {
        "s": "I need finding a part-time job.",
        "ok": false,
        "why": "Я сам — *need to + V*: need *to find*.",
        "brief": "Нужно need to find."
       }
      ],
      "why": "С вещью — need / want / require + V-ing или need to be + V3; человек сам — need to + V."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "С вещью: *need to be + V3* или *want + -ing*.",
   "items": [
    {
     "ru": "Окна нужно помыть до выходных.",
     "words": [
      "The",
      "windows",
      "need",
      "to",
      "be",
      "cleaned",
      "before",
      "the",
      "weekend"
     ],
     "extra": [
      "being"
     ],
     "answer": "The windows need to be cleaned before the weekend.",
     "why": "С вещью: *need to be + V3* — need *to be cleaned*.",
     "extraWhy": {
      "being": "*being* здесь не ставим: need *to be cleaned*."
     },
     "other": "Начни с The windows need, потом to be + V3.",
     "retry": {
      "ru": "Крышу нужно отремонтировать до зимы.",
      "words": [
       "The",
       "roof",
       "needs",
       "to",
       "be",
       "repaired",
       "before",
       "winter"
      ],
      "extra": [
       "being"
      ],
      "answer": "The roof needs to be repaired before winter.",
      "why": "С вещью: *need to be + V3* — needs *to be repaired*.",
      "extraWhy": {
       "being": "*being* здесь не ставим: needs *to be repaired*."
      },
      "other": "Начни с The roof needs, потом to be + V3."
     }
    },
    {
     "ru": "Мою машину пора почистить.",
     "words": [
      "My",
      "car",
      "wants",
      "cleaning"
     ],
     "extra": [
      "to"
     ],
     "answer": "My car wants cleaning.",
     "why": "*want + -ing* — «пора»: wants *cleaning*.",
     "extraWhy": {
      "to": "*to* не нужно: после *want* в значении «пора» — просто -ing."
     },
     "other": "Начни с My car wants, потом глагол с -ing.",
     "retry": {
      "ru": "Эти джинсы пора постирать.",
      "words": [
       "These",
       "jeans",
       "want",
       "washing"
      ],
      "extra": [
       "to"
      ],
      "answer": "These jeans want washing.",
      "why": "*want + -ing* — «пора»: want *washing*.",
      "extraWhy": {
       "to": "*to* не нужно: после *want* в значении «пора» — просто -ing."
      },
      "other": "Начни с These jeans want, потом глагол с -ing."
     }
    }
   ]
  }
 ]
};
