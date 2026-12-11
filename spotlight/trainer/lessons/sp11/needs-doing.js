/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form (difference in meaning)",
 "title": "need, want + -ing: My car needs washing",
 "memo": {
  "rule": "Если *вещь* нуждается в том, чтобы с ней что-то сделали, после {p:need, want, require} ставим {o:-ing} или {g:to be + V3}. Если *человеку* надо сделать что-то самому — {b:to + глагол}.",
  "table": {
   "head": [
    "",
    "Пример",
    "Что значит"
   ],
   "rows": [
    [
     "{b:Человек}\nделает сам",
     "I need {b:to wash} my car.\nМне нужно помыть машину.",
     "+ {b:to} + глагол"
    ],
    [
     "{o:Вещь}",
     "My car needs {o:washing}.\nМашину надо помыть.",
     "+ {o:-ing}"
    ],
    [
     "{o:Вещь}",
     "My car needs {g:to be washed}.\nМашину надо помыть.",
     "+ {g:to be + V3}\n(то же самое)"
    ],
    [
     "{p:want, require}",
     "The car wants {o:washing}.\nМашину пора помыть.\nThe form requires {o:signing}.\nАнкету надо подписать.",
     "= needs {o:-ing}"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "My bike needs to repair.",
    "good": "My bike needs repairing. / My bike needs to be repaired.",
    "why": "Велосипед сам себя не чинит: *-ing* или *to be + V3*."
   },
   {
    "bad": "My hair needs cut.",
    "good": "My hair needs cutting.",
    "why": "После *needs* — *-ing* или *to be cut*."
   },
   {
    "bad": "I need washing my hands.",
    "good": "I need to wash my hands.",
    "why": "Человек делает сам — *need to*."
   }
  ],
  "remember": "*Вещь* needs {o:-ing} = needs {g:to be + V3}. *Человек* needs {b:to + глагол}.",
  "note": "*want + -ing* в значении «нужно» — разговорное, британское: The car wants cleaning = The car needs cleaning. Не путай с I want *to clean* — «я хочу помыть».",
  "examples": [
   {
    "en": "The grass is too long. It needs cutting.",
    "ru": "Трава слишком высокая. Её надо подстричь."
   },
   {
    "en": "The broken window needs to be repaired.",
    "ru": "Разбитое окно нужно починить."
   },
   {
    "en": "These plants want watering every day.",
    "ru": "Эти растения нужно поливать каждый день."
   },
   {
    "en": "We need to clean up the park.",
    "ru": "Нам нужно убрать парк."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Вещь — *needs -ing* или *needs to be + V3*. Человек — *needs to + глагол*.",
   "items": [
    {
     "q": "The grass is very long. It needs ___.",
     "opts": [
      {
       "t": "cutting",
       "ok": true,
       "why": "Траву подстригает кто-то другой — после needs *-ing*: needs *cutting*."
      },
      {
       "t": "to cut",
       "why": "*needs to cut* — как будто трава сама что-то стрижёт. О вещи — *needs cutting* (или needs to be cut)."
      },
      {
       "t": "cut",
       "why": "После needs нужно *-ing*, *to be + V3* или *to* + глагол. О траве — *cutting*."
      }
     ],
     "retry": {
      "q": "This shirt is dirty. It needs ___.",
      "opts": [
       {
        "t": "washing",
        "ok": true,
        "why": "Рубашку стирает кто-то другой — после needs *-ing*: needs *washing*."
       },
       {
        "t": "to wash",
        "why": "*needs to wash* — как будто рубашка сама что-то стирает. О вещи — *needs washing* (или needs to be washed)."
       },
       {
        "t": "wash",
        "why": "После needs нужно *-ing*, *to be + V3* или *to* + глагол. О рубашке — *washing*."
       }
      ]
     }
    },
    {
     "q": "I'm so late! I need ___ now.",
     "opts": [
      {
       "t": "to go",
       "ok": true,
       "why": "Человек делает *сам* — *need to* + глагол: need *to go*."
      },
      {
       "t": "going",
       "why": "*need -ing* — о вещи, с которой что-то делают. Человек идёт сам: *need to go*."
      },
      {
       "t": "to be gone",
       "why": "*to be + V3* — о вещи, с которой что-то сделают. Человек идёт сам: *need to go*."
      }
     ],
     "retry": {
      "q": "Jake's room is a mess. He needs ___ it before his friends arrive.",
      "opts": [
       {
        "t": "to tidy",
        "ok": true,
        "why": "Джек убирает *сам* — *need to* + глагол: needs *to tidy*."
       },
       {
        "t": "tidying",
        "why": "*needs tidying* говорят о вещи: The room needs tidying. А здесь «он должен прибрать» — *needs to tidy*."
       },
       {
        "t": "to be tidied",
        "why": "*to be + V3* — о вещи, с которой что-то сделают. Здесь Джек убирает сам: *needs to tidy*."
       }
      ]
     }
    },
    {
     "q": "The windows are dirty. They need to be ___.",
     "opts": [
      {
       "t": "cleaned",
       "ok": true,
       "why": "После *need to be* — третья форма глагола (V3): to be *cleaned*."
      },
      {
       "t": "cleaning",
       "why": "После *to be* в этом значении ставят V3: to be *cleaned*."
      },
      {
       "t": "clean",
       "why": "После *to be* в этом значении ставят V3: to be *cleaned*."
      }
     ],
     "retry": {
      "q": "The fence is broken. It needs to be ___.",
      "opts": [
       {
        "t": "repaired",
        "ok": true,
        "why": "После *needs to be* — третья форма глагола (V3): to be *repaired*."
       },
       {
        "t": "repairing",
        "why": "После *to be* в этом значении ставят V3: to be *repaired*."
       },
       {
        "t": "repair",
        "why": "После *to be* в этом значении ставят V3: to be *repaired*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что нужно сделать?",
   "hint": "О вещи — *needs / wants / requires -ing* или *needs to be + V3*. О себе — *I need to …*",
   "items": [
    {
     "pairs": [
      {
       "l": "The grass is too long.",
       "r": "It needs cutting.",
       "why": "Траву надо подстричь — needs *cutting*."
      },
      {
       "l": "The car is dirty.",
       "r": "It wants washing.",
       "why": "Машину пора помыть — wants *washing*."
      },
      {
       "l": "The walls look old.",
       "r": "They need painting.",
       "why": "Стены надо покрасить — need *painting*."
      },
      {
       "l": "The tap is dripping.",
       "r": "It needs to be fixed.",
       "why": "Кран надо починить — needs *to be fixed*."
      },
      {
       "l": "I've got a test tomorrow.",
       "r": "I need to revise.",
       "why": "Человек делает сам — need *to revise*."
      },
      {
       "l": "The form isn't signed.",
       "r": "It requires signing.",
       "why": "Анкету надо подписать — requires *signing*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My jeans are too long.",
        "r": "They need shortening.",
        "why": "Джинсы надо укоротить — need *shortening*."
       },
       {
        "l": "The cat is hungry.",
        "r": "It needs feeding.",
        "why": "Кошку надо покормить — needs *feeding*."
       },
       {
        "l": "The plants are dry.",
        "r": "They want watering.",
        "why": "Цветы пора полить — want *watering*."
       },
       {
        "l": "The roof is leaking.",
        "r": "It needs to be repaired.",
        "why": "Крышу надо починить — needs *to be repaired*."
       },
       {
        "l": "My phone battery is low.",
        "r": "I need to charge it.",
        "why": "Человек делает сам — need *to charge*."
       },
       {
        "l": "The bins are full.",
        "r": "They need emptying.",
        "why": "Мусорные баки надо опустошить — need *emptying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в нужной форме. Если подходят два варианта — впиши любой.",
   "hint": "Вещь: needs *-ing* или needs *to be + V3*. Человек: needs *to + глагол*. *wants* в значении «нужно» — только *-ing*.",
   "items": [
    {
     "q": "The kitchen floor is really dirty. It needs ___ (wash).",
     "answers": [
      "washing",
      "to be washed"
     ],
     "why": "Пол моет кто-то другой: needs *washing* = needs *to be washed*.",
     "wrong": [
      {
       "a": [
        "to wash"
       ],
       "why": "*needs to wash* — как будто пол сам что-то моет. О вещи — *washing* или *to be washed*."
      },
      {
       "a": [
        "wash"
       ],
       "why": "После needs — *washing* или *to be washed*."
      }
     ],
     "other": "О вещи — -ing или to be + V3.",
     "retry": {
      "q": "Our old sofa is broken. It needs ___ (repair).",
      "answers": [
       "repairing",
       "to be repaired"
      ],
      "why": "Диван чинит кто-то другой: needs *repairing* = needs *to be repaired*.",
      "wrong": [
       {
        "a": [
         "to repair"
        ],
        "why": "*needs to repair* — как будто диван сам что-то чинит. О вещи — *repairing* или *to be repaired*."
       },
       {
        "a": [
         "repair"
        ],
        "why": "После needs — *repairing* или *to be repaired*."
       }
      ],
      "other": "О вещи — -ing или to be + V3."
     }
    },
    {
     "q": "I need ___ (buy) a present for Mum's birthday.",
     "answers": [
      "to buy"
     ],
     "why": "Человек делает *сам* — need *to buy*.",
     "wrong": [
      {
       "a": [
        "buying"
       ],
       "why": "*need -ing* — о вещи, с которой что-то делают. Ты покупаешь сам: *need to buy*."
      },
      {
       "a": [
        "buy"
       ],
       "why": "После need нужно *to* + глагол: *to buy*."
      }
     ],
     "other": "Человек сам — need to + глагол.",
     "retry": {
      "q": "We need ___ (leave) at seven, or we'll miss the train.",
      "answers": [
       "to leave"
      ],
      "why": "Люди делают *сами* — need *to leave*.",
      "wrong": [
       {
        "a": [
         "leaving"
        ],
        "why": "*need -ing* — о вещи, с которой что-то делают. Мы уходим сами: *need to leave*."
       },
       {
        "a": [
         "leave"
        ],
        "why": "После need нужно *to* + глагол: *to leave*."
       }
      ],
      "other": "Человек сам — need to + глагол."
     }
    },
    {
     "q": "Look at the car! It really wants ___ (clean).",
     "answers": [
      "cleaning"
     ],
     "why": "*wants* здесь значит «нужно»: машину пора помыть — wants *cleaning*.",
     "wrong": [
      {
       "a": [
        "to clean"
       ],
       "why": "*want to clean* — «хотеть помыть». Машина ничего не хочет — её пора помыть: *wants cleaning*."
      },
      {
       "a": [
        "clean"
       ],
       "why": "После wants в значении «нужно» — *-ing*: *cleaning*."
      }
     ],
     "other": "wants в значении «нужно» — -ing.",
     "retry": {
      "q": "These plants want ___ (water) every day.",
      "answers": [
       "watering"
      ],
      "why": "*want* здесь значит «нужно»: растения надо поливать — want *watering*.",
      "wrong": [
       {
        "a": [
         "to water"
        ],
        "why": "*want to water* — «хотеть полить». Растения ничего не хотят — их надо поливать: *want watering*."
       },
       {
        "a": [
         "water"
        ],
        "why": "После want в значении «нужно» — *-ing*: *watering*."
       }
      ],
      "other": "want в значении «нужно» — -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бабушка приезжает!",
   "hint": "Вещь — needs / wants *-ing* или needs *to be + V3*. Человек — need *to + глагол*.",
   "items": [
    {
     "names": [
      "Dad",
      "Mia"
     ],
     "scene": "В воскресенье приезжает бабушка, а дома беспорядок.",
     "lines": [
      {
       "who": 0,
       "t": "Mia, Gran is coming on Sunday, and the whole house needs ___!",
       "opts": [
        {
         "t": "tidying",
         "ok": true,
         "why": "Дом убирает кто-то — о вещи: needs *-ing*."
        },
        {
         "t": "to tidy",
         "why": "*needs to tidy* — как будто дом сам убирается. О вещи — *needs tidying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know. I need ___ my room first.",
       "opts": [
        {
         "t": "to clean",
         "ok": true,
         "why": "Мия делает *сама* — need *to* + глагол."
        },
        {
         "t": "cleaning",
         "why": "*need -ing* — о вещи. Мия убирает сама: *need to clean*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good. And the grass in the garden needs to be ___.",
       "opts": [
        {
         "t": "cut",
         "ok": true,
         "why": "После *to be* — V3: to be *cut*."
        },
        {
         "t": "cutting",
         "why": "После *to be* в этом значении ставят V3: to be *cut*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I can do it! But the lawnmower wants ___. It's making a terrible noise.",
       "opts": [
        {
         "t": "fixing",
         "ok": true,
         "why": "*wants* = «нужно»: газонокосилку пора чинить — *wants fixing*."
        },
        {
         "t": "to fix",
         "why": "*wants to fix* — «хочет починить», как будто газонокосилка чего-то хочет. Нужно *wants fixing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then I need ___ to the shop for a new one.",
       "opts": [
        {
         "t": "to go",
         "ok": true,
         "why": "Папа идёт *сам* — need *to go*."
        },
        {
         "t": "going",
         "why": "*need -ing* — о вещи. Папа идёт сам: *need to go*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Gran will love the garden."
      }
     ],
     "why": "О вещи — needs / wants *-ing* или needs *to be + V3*. О человеке — need *to + глагол*.",
     "retry": {
      "names": [
       "Tom",
       "Anna"
      ],
      "scene": "Том хочет взять у сестры велосипед: его собственный сломан.",
      "lines": [
       {
        "who": 0,
        "t": "Anna, can I borrow your bike? Mine needs ___.",
        "opts": [
         {
          "t": "repairing",
          "ok": true,
          "why": "Велосипед чинит кто-то — о вещи: needs *-ing*."
         },
         {
          "t": "to repair",
          "why": "*needs to repair* — как будто велосипед сам что-то чинит. О вещи — *needs repairing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure, but the tyres need ___ up first.",
        "opts": [
         {
          "t": "pumping",
          "ok": true,
          "why": "Шины накачивает кто-то — о вещи: need *-ing*."
         },
         {
          "t": "to pump",
          "why": "*need to pump* — как будто шины сами что-то накачивают. О вещи — *need pumping up*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No problem. I need ___ to the library before six.",
        "opts": [
         {
          "t": "to get",
          "ok": true,
          "why": "Том едет *сам* — need *to* + глагол."
         },
         {
          "t": "getting",
          "why": "*need -ing* — о вещи. Том едет сам: *need to get*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Also, the chain wants ___. It's very dirty.",
        "opts": [
         {
          "t": "cleaning",
          "ok": true,
          "why": "*wants* = «нужно»: цепь пора почистить — *wants cleaning*."
         },
         {
          "t": "to clean",
          "why": "*wants to clean* — «хочет почистить», как будто цепь чего-то хочет. Нужно *wants cleaning*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK, I'll do it. And my own bike needs to be ___ by Saturday — I've got a race!",
        "opts": [
         {
          "t": "fixed",
          "ok": true,
          "why": "После *to be* — V3: to be *fixed*."
         },
         {
          "t": "fixing",
          "why": "После *to be* в этом значении ставят V3: to be *fixed*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good luck!"
       }
      ],
      "why": "О вещи — needs / wants *-ing* или needs *to be + V3*. О человеке — need *to + глагол*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто делает?",
   "say": "Человек делает сам — to + глагол. С вещью (или с кем-то) что-то сделают — -ing.",
   "hint": "Спроси: кто это сделает? Сам тот, о ком речь, — *to*. Кто-то другой сделает с ним — *-ing*.",
   "items": [
    {
     "cols": [
      "to + глагол",
      "-ing"
     ],
     "cards": [
      {
       "t": "I need … (finish) my essay tonight.",
       "c": 0,
       "why": "Я сам заканчиваю — need *to finish*."
      },
      {
       "t": "This essay needs … (check) again.",
       "c": 1,
       "why": "Сочинение проверит кто-то — needs *checking*."
      },
      {
       "t": "The car wants … (service).",
       "c": 1,
       "why": "Машину обслужит механик — wants *servicing*."
      },
      {
       "t": "We need … (book) the tickets today.",
       "c": 0,
       "why": "Мы сами бронируем — need *to book*."
      },
      {
       "t": "The baby's nappy needs … (change).",
       "c": 1,
       "why": "Подгузник поменяет кто-то — needs *changing*."
      },
      {
       "t": "My brother needs … (practise) the piano more.",
       "c": 0,
       "why": "Брат занимается сам — needs *to practise*."
      }
     ],
     "why": "Делает сам — need *to*. С вещью что-то сделают — need / want *-ing*.",
     "retry": {
      "cols": [
       "to + глагол",
       "-ing"
      ],
      "cards": [
       {
        "t": "You need … (wear) a helmet on your bike.",
        "c": 0,
        "why": "Ты сам надеваешь — need *to wear*."
       },
       {
        "t": "The windows need … (clean).",
        "c": 1,
        "why": "Окна помоет кто-то — need *cleaning*."
       },
       {
        "t": "Your hair needs … (cut).",
        "c": 1,
        "why": "Волосы подстрижёт парикмахер — needs *cutting*."
       },
       {
        "t": "The dog needs … (walk) twice a day.",
        "c": 1,
        "why": "С собакой гуляет кто-то — needs *walking*."
       },
       {
        "t": "I need … (call) the dentist.",
        "c": 0,
        "why": "Я звоню сам — need *to call*."
       },
       {
        "t": "Grandad needs … (rest) after his operation.",
        "c": 0,
        "why": "Дедушка отдыхает сам — needs *to rest*."
       }
      ],
      "why": "Делает сам — need *to*. С кем-то или с вещью что-то сделают — need *-ing*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "needs *-ing* = needs *to be + V3* — смысл один и тот же.",
   "items": [
    {
     "src": "The fridge needs to be cleaned.",
     "task": "Перепиши с -ing, начни так: The fridge needs …",
     "answers": [
      "The fridge needs cleaning."
     ],
     "why": "needs to be cleaned = needs *cleaning*.",
     "wrong": [
      {
       "a": [
        "The fridge needs to clean."
       ],
       "why": "*needs to clean* — как будто холодильник сам что-то моет. Нужно *needs cleaning*."
      },
      {
       "a": [
        "The fridge needs clean."
       ],
       "why": "После needs — форма *-ing*: *cleaning*."
      }
     ],
     "other": "Начни так: The fridge needs … и поставь глагол в форму -ing.",
     "retry": {
      "src": "The car needs to be repaired.",
      "task": "Перепиши с -ing, начни так: The car needs …",
      "answers": [
       "The car needs repairing."
      ],
      "why": "needs to be repaired = needs *repairing*.",
      "wrong": [
       {
        "a": [
         "The car needs to repair."
        ],
        "why": "*needs to repair* — как будто машина сама что-то чинит. Нужно *needs repairing*."
       },
       {
        "a": [
         "The car needs repair."
        ],
        "why": "После needs глагол ставят в форму *-ing*: *repairing*."
       }
      ],
      "other": "Начни так: The car needs … и поставь глагол в форму -ing."
     }
    },
    {
     "src": "The walls need painting.",
     "task": "Перепиши с to be, начни так: The walls need …",
     "answers": [
      "The walls need to be painted."
     ],
     "why": "need painting = need *to be painted* (V3).",
     "wrong": [
      {
       "a": [
        "The walls need to be painting."
       ],
       "why": "После *to be* в этом значении — V3: to be *painted*."
      },
      {
       "a": [
        "The walls need to paint."
       ],
       "why": "*need to paint* — как будто стены сами что-то красят. Нужно *need to be painted*."
      }
     ],
     "other": "Начни так: The walls need to be … и поставь V3.",
     "retry": {
      "src": "The grass needs mowing.",
      "task": "Перепиши с to be, начни так: The grass needs …",
      "answers": [
       "The grass needs to be mowed.",
       "The grass needs to be mown."
      ],
      "why": "needs mowing = needs *to be mowed* (V3).",
      "wrong": [
       {
        "a": [
         "The grass needs to be mowing."
        ],
        "why": "После *to be* в этом значении — V3: to be *mowed*."
       },
       {
        "a": [
         "The grass needs to mow."
        ],
        "why": "*needs to mow* — как будто трава сама что-то косит. Нужно *needs to be mowed*."
       }
      ],
      "other": "Начни так: The grass needs to be … и поставь V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что надо сделать в доме?",
   "hint": "*needs / wants + -ing* — с вещью что-то должны сделать. *need to + глагол* — человек сделает сам.",
   "items": [
    {
     "task": "Нажми на глаголы, которые показывают: с *вещью* что-то должны сделать (а не человек делает сам).",
     "text": "Our house is a mess! The kitchen needs cleaning, and the walls need painting. Dad says he needs to call a builder. The old roof wants repairing too. And I need to tidy my room!",
     "ok": [
      8,
      13,
      26
     ],
     "notes": {
      "19": "*needs to call* — папа позвонит *сам*. Это не о вещи.",
      "32": "*need to tidy* — я уберу *сам*. Это не о вещи."
     },
     "why": "Кухню, стены, крышу приведут в порядок — needs *cleaning*, need *painting*, wants *repairing*. А need *to call*, need *to tidy* — человек сделает сам.",
     "retry": {
      "task": "Нажми на глаголы, которые показывают: с *вещью* что-то должны сделать (а не человек делает сам).",
      "text": "Our school garden needs a lot of work. The plants need watering every day. We need to buy new tools. The fence wants painting, and the paths need sweeping. I need to bring gloves tomorrow.",
      "ok": [
       11,
       23,
       28
      ],
      "notes": {
       "17": "*need to buy* — мы купим *сами*. Это не о вещи.",
       "32": "*need to bring* — я принесу *сам*. Это не о вещи."
      },
      "why": "Растения, забор, дорожки — need *watering*, wants *painting*, need *sweeping*. А need *to buy*, need *to bring* — человек сделает сам."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "О вещи — needs *-ing* или needs *to be + V3*.",
   "items": [
    {
     "ru": "Мою машину нужно помыть.",
     "words": [
      "My",
      "car",
      "needs",
      "washing"
     ],
     "extra": [
      "to wash"
     ],
     "extraWhy": {
      "to wash": "*needs to wash* — как будто машина сама моет. О вещи — *needs washing*."
     },
     "answer": "My car needs washing.",
     "why": "О вещи — needs *washing*.",
     "other": "Начни с My car needs …",
     "retry": {
      "ru": "Эти брюки нужно погладить.",
      "words": [
       "These",
       "trousers",
       "need",
       "ironing"
      ],
      "extra": [
       "to iron"
      ],
      "extraWhy": {
       "to iron": "*need to iron* — как будто брюки сами гладят. О вещи — *need ironing*."
      },
      "answer": "These trousers need ironing.",
      "why": "О вещи — need *ironing*.",
      "other": "Начни с These trousers need …"
     }
    },
    {
     "ru": "Окно нужно починить.",
     "words": [
      "The",
      "window",
      "needs",
      "to",
      "be",
      "repaired"
     ],
     "extra": [
      "repairing"
     ],
     "extraWhy": {
      "repairing": "После *to be* — V3: to be *repaired*."
     },
     "answer": "The window needs to be repaired.",
     "why": "О вещи — needs *to be repaired*.",
     "other": "Начни с The window needs …",
     "retry": {
      "ru": "Крышу нужно покрасить.",
      "words": [
       "The",
       "roof",
       "needs",
       "to",
       "be",
       "painted"
      ],
      "extra": [
       "painting"
      ],
      "extraWhy": {
       "painting": "После *to be* — V3: to be *painted*."
      },
      "answer": "The roof needs to be painted.",
      "why": "О вещи — needs *to be painted*.",
      "other": "Начни с The roof needs …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Вещь: needs *-ing* или *to be + V3*. Человек: need *to + глагол*.",
   "items": [
    {
     "q": "Правильно ли построено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "My bike needs repairing.",
       "ok": true,
       "why": "Всё верно: о вещи — needs repairing.",
       "brief": "Вещь — -ing."
      },
      {
       "s": "My bike needs to repair.",
       "ok": false,
       "why": "Велосипед сам себя не чинит: needs *repairing* или *to be repaired*.",
       "brief": "Вещь — -ing / to be V3."
      },
      {
       "s": "The grass needs to be cut.",
       "ok": true,
       "why": "Всё верно: to be + V3 (cut).",
       "brief": "Вещь — to be V3."
      },
      {
       "s": "I need cleaning my teeth.",
       "ok": false,
       "why": "Человек делает сам: need *to clean*.",
       "brief": "Человек — need to."
      },
      {
       "s": "The car really wants washing.",
       "ok": true,
       "why": "Всё верно: wants = «нужно», после него -ing.",
       "brief": "wants -ing — верно."
      },
      {
       "s": "The letter needs to be sign.",
       "ok": false,
       "why": "После *to be* — V3: to be *signed*.",
       "brief": "to be + V3."
      }
     ],
     "why": "Вещь — needs -ing или needs to be + V3. Человек — need to + глагол.",
     "retry": {
      "q": "Правильно ли построено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The windows need cleaning.",
        "ok": true,
        "why": "Всё верно: о вещи — need cleaning.",
        "brief": "Вещь — -ing."
       },
       {
        "s": "This sofa needs to clean.",
        "ok": false,
        "why": "Диван сам себя не чистит: needs *cleaning* или *to be cleaned*.",
        "brief": "Вещь — -ing / to be V3."
       },
       {
        "s": "These shoes need to be polished.",
        "ok": true,
        "why": "Всё верно: to be + V3 (polished).",
        "brief": "Вещь — to be V3."
       },
       {
        "s": "We need buying more milk.",
        "ok": false,
        "why": "Человек делает сам: need *to buy*.",
        "brief": "Человек — need to."
       },
       {
        "s": "The garden wants tidying.",
        "ok": true,
        "why": "Всё верно: wants = «нужно», после него -ing.",
        "brief": "wants -ing — верно."
       },
       {
        "s": "The form needs to be fill in.",
        "ok": false,
        "why": "После *to be* — V3: to be *filled* in.",
        "brief": "to be + V3."
       }
      ],
      "why": "Вещь — needs -ing или needs to be + V3. Человек — need to + глагол."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "О вещи после needs — *-ing* (или to be + V3). О человеке — *to + глагол*.",
   "items": [
    {
     "s": "My hair is too long — it needs cut.",
     "bad": 8,
     "fix": [
      "cutting",
      "to be cut"
     ],
     "why": "О вещи после needs — *-ing* или *to be + V3*: needs *cutting*.",
     "wrong": [
      {
       "a": [
        "to cut"
       ],
       "why": "*needs to cut* — как будто волосы сами что-то стригут. Нужно *cutting* или *to be cut*."
      }
     ],
     "pick": {
      "7": "*needs* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "These shoes are dirty — they need clean.",
      "bad": 7,
      "fix": [
       "cleaning",
       "to be cleaned"
      ],
      "why": "О вещи после need — *-ing* или *to be + V3*: need *cleaning*.",
      "wrong": [
       {
        "a": [
         "to clean"
        ],
        "why": "*need to clean* — как будто ботинки сами что-то чистят. Нужно *cleaning* или *to be cleaned*."
       }
      ],
      "pick": {
       "6": "*need* на месте. Ошибка в форме глагола после него."
      }
     }
    },
    {
     "s": "I need finishing my project by Friday.",
     "bad": 2,
     "fix": [
      "to finish"
     ],
     "why": "Человек делает сам — need *to finish*.",
     "wrong": [
      {
       "a": [
        "finish"
       ],
       "why": "После need нужно *to* + глагол: *to finish*."
      }
     ],
     "pick": {
      "1": "*need* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "We need leaving now, or we'll be late.",
      "bad": 2,
      "fix": [
       "to leave"
      ],
      "why": "Люди делают сами — need *to leave*.",
      "wrong": [
       {
        "a": [
         "leave"
        ],
        "why": "После need нужно *to* + глагол: *to leave*."
       }
      ],
      "pick": {
       "1": "*need* на месте. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  }
 ],
 "id": "sp11-needs-doing",
 "grade": 11,
 "group": "10+"
};
