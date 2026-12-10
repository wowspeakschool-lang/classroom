/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-bare-infinitive",
 "grade": 8,
 "group": "10+",
 "module": "Module 5 · Global Issues",
 "topic": "Infinitive / -ing form",
 "title": "Bare infinitive: you must go, made me laugh, saw him cross / crossing",
 "memo": {
  "rule": "После некоторых слов глагол идёт *без to*: после {p:must, can, should}, {p:had better}, {p:would rather}, после {p:let / make} + кто и {p:see / hear / feel} + кто.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{p:must, can, should…}",
     "You {p:must} {b:stay} inside.\nТебе нужно оставаться дома."
    ],
    [
     "{p:had better}\nлучше бы",
     "You{p:'d better} {b:take} an umbrella.\nТебе лучше взять зонт."
    ],
    [
     "{p:would rather}\nя бы предпочёл",
     "I{p:'d rather} {b:walk}.\nЯ бы лучше прошёлся пешком."
    ],
    [
     "{p:let} + кто\nразрешить",
     "Mum {p:let} me {b:go} out.\nМама разрешила мне пойти гулять."
    ],
    [
     "{p:make} + кто\nзаставить",
     "The film {p:made} me {b:cry}.\nФильм довёл меня до слёз."
    ],
    [
     "{p:help} + кто\nс to и без",
     "He {p:helped} me {b:carry} / {b:to carry} the bags.\nОн помог мне донести сумки."
    ]
   ]
  },
  "tables": [
   {
    "title": "В пассиве to появляется",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:обычно}",
      "They {p:made} him {b:wait}.\nЕго заставили ждать."
     ],
     [
      "{o:в пассиве}",
      "He {p:was made} {o:to wait}.\nЕго заставили ждать."
     ],
     [
      "{o:в пассиве}",
      "She {p:was seen} {o:to leave} the house.\nВидели, как она вышла из дома."
     ]
    ]
   },
   {
    "title": "see, hear, watch, feel: целиком или в процессе",
    "head": [
     "",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "{b:без to}",
      "I saw him {b:cross} the street.\nЯ видел, как он перешёл улицу.",
      "видел *всё действие*, от начала до конца"
     ],
     [
      "{o:-ing}",
      "I saw him {o:crossing} the street.\nЯ видел, как он переходил улицу.",
      "видел *часть*: действие шло"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to wear a helmet.",
    "good": "You must wear a helmet.",
    "why": "После *must, can, should* — без to."
   },
   {
    "bad": "My parents let me to stay up late.",
    "good": "My parents let me stay up late.",
    "why": "*let* + кто + глагол без to."
   },
   {
    "bad": "He was made clean his room.",
    "good": "He was made to clean his room.",
    "why": "В пассиве (*was made*) — с to."
   }
  ],
  "remember": "{p:make} me {b:do} — без to, но {p:was made} {o:to do} — с to!",
  "note": "You'd better = You had better, I'd rather = I would rather.",
  "examples": [
   {
    "en": "You'd better stay indoors during the storm.",
    "ru": "Во время бури тебе лучше оставаться дома."
   },
   {
    "en": "The teacher let us leave early.",
    "ru": "Учитель отпустил нас пораньше."
   },
   {
    "en": "We felt the ground shake.",
    "ru": "Мы почувствовали, как задрожала земля."
   },
   {
    "en": "The children were made to wait outside.",
    "ru": "Детей заставили ждать на улице."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Без to — после *can, must, should*, *had better*, *would rather*, после *let / make* + кто и *see / hear / feel* + кто. В пассиве (*was made*) — с to. После *help* — можно и так, и так.",
   "items": [
    {
     "q": "It's going to rain. You'd better ___ an umbrella.",
     "opts": [
      {
       "t": "take",
       "ok": true,
       "why": "После *had better* ('d better) — глагол без to: *take*."
      },
      {
       "t": "to take",
       "why": "После *had better* to не ставим: You'd better *take*."
      },
      {
       "t": "taking",
       "why": "После *had better* — начальная форма без -ing: *take*."
      }
     ],
     "retry": {
      "q": "I'm tired. I'd rather ___ at home tonight.",
      "opts": [
       {
        "t": "stay",
        "ok": true,
        "why": "После *would rather* ('d rather) — глагол без to: *stay*."
       },
       {
        "t": "to stay",
        "why": "После *would rather* to не ставим: I'd rather *stay*."
       },
       {
        "t": "staying",
        "why": "После *would rather* — начальная форма без -ing: *stay*."
       }
      ]
     }
    },
    {
     "q": "The teacher made us ___ the text again.",
     "opts": [
      {
       "t": "read",
       "ok": true,
       "why": "*make* + кто + глагол без to: made us *read*."
      },
      {
       "t": "to read",
       "why": "После *made us* to не ставим: made us *read*."
      },
      {
       "t": "reading",
       "why": "После *made us* — начальная форма без -ing: *read*."
      }
     ],
     "retry": {
      "q": "Dad let me ___ his laptop.",
      "opts": [
       {
        "t": "use",
        "ok": true,
        "why": "*let* + кто + глагол без to: let me *use*."
       },
       {
        "t": "to use",
        "why": "После *let me* to не ставим: let me *use*."
       },
       {
        "t": "using",
        "why": "После *let me* — начальная форма без -ing: *use*."
       }
      ]
     }
    },
    {
     "q": "We were made ___ for an hour.",
     "opts": [
      {
       "t": "to wait",
       "ok": true,
       "why": "В пассиве (*were made*) — с to: were made *to wait*."
      },
      {
       "t": "wait",
       "why": "Без to — только в *made us wait*. В пассиве (*were made*) нужно *to wait*."
      },
      {
       "t": "waiting",
       "why": "В пассиве (*were made*) — to + глагол: *to wait*."
      }
     ],
     "retry": {
      "q": "He was made ___ the money back.",
      "opts": [
       {
        "t": "to give",
        "ok": true,
        "why": "В пассиве (*was made*) — с to: was made *to give*."
       },
       {
        "t": "give",
        "why": "Без to — только в *made him give*. В пассиве (*was made*) нужно *to give*."
       },
       {
        "t": "giving",
        "why": "В пассиве (*was made*) — to + глагол: *to give*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Целиком или в процессе?",
   "say": "Разложи предложения по смыслу.",
   "hint": "После *see, hear, watch, feel* + кто: глагол без to — действие целиком (упал, хлопнула). -ing — действие шло, ты застал его часть.",
   "items": [
    {
     "cols": [
      "Всё действие целиком",
      "Часть действия, в процессе"
     ],
     "why": "Глагол без to — видел или слышал всё действие от начала до конца. -ing — застал часть, действие шло.",
     "cards": [
      {
       "t": "I saw a tree fall onto the road.",
       "c": 0,
       "why": "*fall* — видел, как дерево упало: всё действие."
      },
      {
       "t": "We heard the bell ring twice.",
       "c": 0,
       "why": "*ring twice* — слышали оба звонка целиком."
      },
      {
       "t": "I saw her drop the vase.",
       "c": 0,
       "why": "*drop* — видел, как уронила: всё действие."
      },
      {
       "t": "I saw people running to the shelter.",
       "c": 1,
       "why": "*running* — люди бежали, я видел часть."
      },
      {
       "t": "We heard the wind blowing all night.",
       "c": 1,
       "why": "*blowing* — ветер дул, действие шло."
      },
      {
       "t": "He watched the firefighters putting out the fire.",
       "c": 1,
       "why": "*putting out* — пожарные тушили, он смотрел на процесс."
      }
     ],
     "retry": {
      "cols": [
       "Всё действие целиком",
       "Часть действия, в процессе"
      ],
      "why": "Глагол без to — видел или слышал всё действие от начала до конца. -ing — застал часть, действие шло.",
      "cards": [
       {
        "t": "I watched the man climb the ladder.",
        "c": 0,
        "why": "*climb* — видел, как он залез: всё действие."
       },
       {
        "t": "We heard the door slam.",
        "c": 0,
        "why": "*slam* — дверь хлопнула: всё действие."
       },
       {
        "t": "She felt the house shake once.",
        "c": 0,
        "why": "*shake once* — дом тряхнуло один раз: всё действие."
       },
       {
        "t": "I heard the rain falling on the roof.",
        "c": 1,
        "why": "*falling* — дождь шёл, я слышал часть."
       },
       {
        "t": "We saw the children playing in the snow.",
        "c": 1,
        "why": "*playing* — дети играли, мы видели часть."
       },
       {
        "t": "She felt the wind blowing in her face.",
        "c": 1,
        "why": "*blowing* — ветер дул, действие шло."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "С to или без?",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Без to — после *can, must, should*, *had better*, *would rather*, после *let / make* + кто и *see / hear / feel* + кто. В пассиве (*was made*) — с to. После *help* — можно и так, и так.",
   "items": [
    {
     "q": "You shouldn't ___ (go) out in this storm.",
     "answers": [
      "go"
     ],
     "why": "После *should / shouldn't* — без to: shouldn't *go*.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После *shouldn't* to не ставим: shouldn't *go*."
      },
      {
       "a": [
        "going",
        "goes"
       ],
       "why": "После *shouldn't* — начальная форма: *go*."
      }
     ],
     "other": "После should — глагол в начальной форме без to.",
     "retry": {
      "q": "We can ___ (see) the volcano from our hotel.",
      "answers": [
       "see"
      ],
      "why": "После *can* — без to: can *see*.",
      "wrong": [
       {
        "a": [
         "to see"
        ],
        "why": "После *can* to не ставим: can *see*."
       },
       {
        "a": [
         "seeing",
         "sees"
        ],
        "why": "После *can* — начальная форма: *see*."
       }
      ],
      "other": "После can — глагол в начальной форме без to."
     }
    },
    {
     "q": "My parents won't let me ___ (stay) out late.",
     "answers": [
      "stay"
     ],
     "why": "*let* + кто + глагол без to: let me *stay*.",
     "wrong": [
      {
       "a": [
        "to stay"
       ],
       "why": "После *let me* to не ставим: let me *stay*."
      },
      {
       "a": [
        "staying"
       ],
       "why": "После *let me* — начальная форма: *stay*."
      }
     ],
     "other": "let + кто + глагол без to.",
     "retry": {
      "q": "The sad film made my sister ___ (cry).",
      "answers": [
       "cry"
      ],
      "why": "*make* + кто + глагол без to: made my sister *cry*.",
      "wrong": [
       {
        "a": [
         "to cry"
        ],
        "why": "После *made my sister* to не ставим: *cry*."
       },
       {
        "a": [
         "crying",
         "cried"
        ],
        "why": "После *made my sister* — начальная форма: *cry*."
       }
      ],
      "other": "make + кто + глагол без to."
     }
    },
    {
     "q": "The pupils were made ___ (stay) after school.",
     "answers": [
      "to stay"
     ],
     "why": "В пассиве (*were made*) — с to: *to stay*.",
     "wrong": [
      {
       "a": [
        "stay"
       ],
       "why": "Без to — только *made them stay*. В пассиве (*were made*) — *to stay*."
      },
      {
       "a": [
        "staying"
       ],
       "why": "В пассиве (*were made*) — to + глагол: *to stay*."
      }
     ],
     "other": "be made + to + глагол.",
     "retry": {
      "q": "The boy was made ___ (apologise) to his teacher.",
      "answers": [
       "to apologise",
       "to apologize"
      ],
      "why": "В пассиве (*was made*) — с to: *to apologise*.",
      "wrong": [
       {
        "a": [
         "apologise",
         "apologize"
        ],
        "why": "Без to — только *made him apologise*. В пассиве (*was made*) — *to apologise*."
       },
       {
        "a": [
         "apologising",
         "apologizing"
        ],
        "why": "В пассиве (*was made*) — to + глагол: *to apologise*."
       }
      ],
      "other": "be made + to + глагол."
     }
    },
    {
     "q": "Can you help me ___ (carry) these boxes?",
     "answers": [
      "carry",
      "to carry"
     ],
     "why": "После *help* + кто можно и без to, и с to: help me *carry* / *to carry*.",
     "wrong": [
      {
       "a": [
        "carrying"
       ],
       "why": "После *help me* не ставим -ing: *carry* или *to carry*."
      }
     ],
     "other": "help + кто + глагол (с to или без).",
     "retry": {
      "q": "My brother helped me ___ (fix) my bike.",
      "answers": [
       "fix",
       "to fix"
      ],
      "why": "После *help* + кто можно и без to, и с to: helped me *fix* / *to fix*.",
      "wrong": [
       {
        "a": [
         "fixing",
         "fixed"
        ],
        "why": "После *helped me* — начальная форма: *fix* или *to fix*."
       }
      ],
      "other": "help + кто + глагол (с to или без)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ночная буря",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Без to — после *can, must, should*, *had better*, *would rather*, после *let / make* + кто и *see / hear / feel* + кто. В пассиве (*was made*) — с to. После *help* — можно и так, и так.",
   "items": [
    {
     "names": [
      "Grace",
      "Max"
     ],
     "scene": "Грейс и Макс обсуждают бурю, которая была ночью.",
     "lines": [
      {
       "who": 0,
       "t": "Did you hear the storm last night?"
      },
      {
       "who": 1,
       "t": "Yes! I heard the wind ___ for hours.",
       "opts": [
        {
         "t": "howling",
         "ok": true,
         "why": "Ветер выл, действие шло долго — *howling*."
        },
        {
         "t": "to howl",
         "why": "После *hear* + кто to не ставим. Здесь действие шло — *howling*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Me too. Mum wouldn't let me ___ out of the window.",
       "opts": [
        {
         "t": "look",
         "ok": true,
         "why": "*let* + кто + глагол без to: let me *look*."
        },
        {
         "t": "to look",
         "why": "После *let me* to не ставим: let me *look*."
        }
       ]
      },
      {
       "who": 1,
       "t": "At two in the morning I saw a big branch ___ onto our car!",
       "opts": [
        {
         "t": "fall",
         "ok": true,
         "why": "Ветка упала — всё действие целиком: saw a branch *fall*."
        },
        {
         "t": "to fall",
         "why": "После *see* + кто to не ставим: saw a branch *fall*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! You'd better ___ your dad.",
       "opts": [
        {
         "t": "tell",
         "ok": true,
         "why": "После *had better* — без to: *tell*."
        },
        {
         "t": "to tell",
         "why": "После *had better* to не ставим: You'd better *tell*."
        },
        {
         "t": "telling",
         "why": "После *had better* — начальная форма: *tell*."
        }
       ]
      },
      {
       "who": 1,
       "t": "He knows. And the firefighters made us ___ inside until morning.",
       "opts": [
        {
         "t": "stay",
         "ok": true,
         "why": "*make* + кто + глагол без to: made us *stay*."
        },
        {
         "t": "to stay",
         "why": "После *made us* to не ставим: made us *stay*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I'd rather ___ in a flat than in a house with big trees around it!",
       "opts": [
        {
         "t": "live",
         "ok": true,
         "why": "После *would rather* — без to: I'd rather *live*."
        },
        {
         "t": "to live",
         "why": "После *would rather* to не ставим: I'd rather *live*."
        },
        {
         "t": "living",
         "why": "После *would rather* — начальная форма: *live*."
        }
       ]
      }
     ],
     "why": "Без to — после *let / make* + кто, *had better*, *would rather*, *see* + кто (всё действие). Действие шло — *hear* + кто + -ing.",
     "retry": {
      "names": [
       "Ella",
       "Nick"
      ],
      "scene": "Ник рассказывает Элле о поездке в музей вулканов.",
      "lines": [
       {
        "who": 0,
        "t": "How was the trip to the volcano museum?"
       },
       {
        "who": 1,
        "t": "Amazing! They let us ___ inside a model volcano.",
        "opts": [
         {
          "t": "go",
          "ok": true,
          "why": "*let* + кто + глагол без to: let us *go*."
         },
         {
          "t": "to go",
          "why": "После *let us* to не ставим: let us *go*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! What else?"
       },
       {
        "who": 1,
        "t": "In one room we felt the floor ___, like in a real earthquake!",
        "opts": [
         {
          "t": "shake",
          "ok": true,
          "why": "После *feel* + кто/что — глагол без to: felt the floor *shake*."
         },
         {
          "t": "to shake",
          "why": "После *feel* + что to не ставим: felt the floor *shake*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Scary! Did you take any photos?"
       },
       {
        "who": 1,
        "t": "No, we were made ___ our phones in our bags.",
        "opts": [
         {
          "t": "to keep",
          "ok": true,
          "why": "В пассиве (*were made*) — с to: *to keep*."
         },
         {
          "t": "keep",
          "why": "Без to — только *made us keep*. В пассиве (*were made*) — *to keep*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Pity. I'd love to go there too."
       },
       {
        "who": 1,
        "t": "You should ___ our teacher. Maybe she'll organise a trip for your class.",
        "opts": [
         {
          "t": "ask",
          "ok": true,
          "why": "После *should* — без to: should *ask*."
         },
         {
          "t": "to ask",
          "why": "После *should* to не ставим: should *ask*."
         },
         {
          "t": "asking",
          "why": "После *should* — начальная форма: *ask*."
         }
        ]
       }
      ],
      "why": "Без to — после *let* + кто, *feel* + что, *should*. В пассиве (*were made*) — с to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "hint": "*had better* — «лучше бы», *would rather* — «я бы предпочёл», *let* — «разрешить, отпустить», *make* — «заставить», *see* + кто — «видеть, как…».",
   "items": [
    {
     "pairs": [
      {
       "l": "You'd better go.",
       "r": "Тебе лучше уйти.",
       "why": "*had better* — совет «лучше бы»."
      },
      {
       "l": "I'd rather go.",
       "r": "Я бы предпочёл уйти.",
       "why": "*would rather* — «я бы предпочёл»."
      },
      {
       "l": "Let me go!",
       "r": "Отпусти меня!",
       "why": "*let* + кто — «разрешить, отпустить»."
      },
      {
       "l": "They made me go.",
       "r": "Меня заставили уйти.",
       "why": "*make* + кто — «заставить»."
      },
      {
       "l": "I saw him go.",
       "r": "Я видел, как он ушёл.",
       "why": "*see* + кто + глагол — «видеть, как…»"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You'd better stay.",
        "r": "Тебе лучше остаться.",
        "why": "*had better* — совет «лучше бы»."
       },
       {
        "l": "I'd rather stay.",
        "r": "Я бы предпочёл остаться.",
        "why": "*would rather* — «я бы предпочёл»."
       },
       {
        "l": "Let them stay.",
        "r": "Пусть они останутся.",
        "why": "*let* + кто — «пусть, разрешить»."
       },
       {
        "l": "They made us stay.",
        "r": "Нас заставили остаться.",
        "why": "*make* + кто — «заставить»."
       },
       {
        "l": "I heard her laugh.",
        "r": "Я слышал, как она засмеялась.",
        "why": "*hear* + кто + глагол — «слышать, как…»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "Без to — после *can, must, should*, *had better*, *would rather*, после *let / make* + кто и *see / hear / feel* + кто. В пассиве (*was made*) — с to. После *help* — можно и так, и так.",
   "items": [
    {
     "src": "They made us wait outside.",
     "task": "Начни так: We were made …",
     "answers": [
      "We were made to wait outside."
     ],
     "why": "В пассиве (*were made*) — с to: We were made *to wait* outside.",
     "wrong": [
      {
       "a": [
        "We were made wait outside."
       ],
       "why": "В пассиве to появляется: were made *to wait*."
      },
      {
       "a": [
        "We were made waiting outside."
       ],
       "why": "В пассиве — to + глагол: *to wait*."
      }
     ],
     "other": "We were made to + глагол …",
     "retry": {
      "src": "The coach made the players run ten laps.",
      "task": "Начни так: The players were made …",
      "answers": [
       "The players were made to run ten laps."
      ],
      "why": "В пассиве (*were made*) — с to: The players were made *to run* ten laps.",
      "wrong": [
       {
        "a": [
         "The players were made run ten laps."
        ],
        "why": "В пассиве to появляется: were made *to run*."
       },
       {
        "a": [
         "The players were made running ten laps."
        ],
        "why": "В пассиве — to + глагол: *to run*."
       }
      ],
      "other": "The players were made to + глагол …"
     }
    },
    {
     "src": "It's a good idea to wear a coat.",
     "task": "Дай совет. Начни так: You'd better …",
     "answers": [
      "You'd better wear a coat.",
      "You had better wear a coat."
     ],
     "why": "После *had better* — без to: You'd better *wear* a coat.",
     "wrong": [
      {
       "a": [
        "You'd better to wear a coat.",
        "You had better to wear a coat."
       ],
       "why": "После *had better* to не ставим: *wear*."
      },
      {
       "a": [
        "You'd better wearing a coat."
       ],
       "why": "После *had better* — начальная форма: *wear*."
      }
     ],
     "other": "You'd better + глагол без to …",
     "retry": {
      "src": "It's a good idea to call your mum.",
      "task": "Дай совет. Начни так: You'd better …",
      "answers": [
       "You'd better call your mum.",
       "You had better call your mum."
      ],
      "why": "После *had better* — без to: You'd better *call* your mum.",
      "wrong": [
       {
        "a": [
         "You'd better to call your mum.",
         "You had better to call your mum."
        ],
        "why": "После *had better* to не ставим: *call*."
       },
       {
        "a": [
         "You'd better calling your mum."
        ],
        "why": "После *had better* — начальная форма: *call*."
       }
      ],
      "other": "You'd better + глагол без to …"
     }
    },
    {
     "src": "I saw the boy. He climbed the tree. (Я видел всё, от начала до конца.)",
     "task": "Соедини. Начни так: I saw the boy …",
     "answers": [
      "I saw the boy climb the tree."
     ],
     "why": "Видел всё действие целиком — глагол без to: I saw the boy *climb* the tree.",
     "wrong": [
      {
       "a": [
        "I saw the boy to climb the tree."
       ],
       "why": "После *see* + кто to не ставим: *climb*."
      },
      {
       "a": [
        "I saw the boy climbing the tree."
       ],
       "why": "*climbing* — если видел только часть. А здесь видел всё: *climb*."
      },
      {
       "a": [
        "I saw the boy climbed the tree."
       ],
       "why": "После *see* + кто — начальная форма: *climb*."
      }
     ],
     "other": "I saw the boy + глагол без to …",
     "retry": {
      "src": "I heard the girl. She was singing. (Я слышал, как она пела, — часть песни.)",
      "task": "Соедини. Начни так: I heard the girl …",
      "answers": [
       "I heard the girl singing."
      ],
      "why": "Действие шло, слышал часть — *-ing*: I heard the girl *singing*.",
      "wrong": [
       {
        "a": [
         "I heard the girl to sing."
        ],
        "why": "После *hear* + кто to не ставим. Действие шло — *singing*."
       },
       {
        "a": [
         "I heard the girl sing."
        ],
        "why": "*sing* — если слышал всю песню целиком. А здесь — часть: *singing*."
       }
      ],
      "other": "I heard the girl + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "Без to — после *can, must, should*, *had better*, *would rather*, после *let / make* + кто и *see / hear / feel* + кто. В пассиве (*was made*) — с to. После *help* — можно и так, и так.",
   "items": [
    {
     "s": "The teacher made us writing an essay.",
     "bad": 4,
     "fix": [
      "write"
     ],
     "why": "*make* + кто + глагол без to: The teacher made us *write* an essay.",
     "wrong": [
      {
       "a": [
        "to write"
       ],
       "why": "После *made us* to не ставим: *write*."
      }
     ],
     "pick": {
      "2": "*made* на месте. Ошибка дальше.",
      "3": "*us* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Our coach let us going home early.",
      "bad": 4,
      "fix": [
       "go"
      ],
      "why": "*let* + кто + глагол без to: Our coach let us *go* home early.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После *let us* to не ставим: *go*."
       }
      ],
      "pick": {
       "3": "*us* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "He was made apologise to the teacher.",
     "bad": 3,
     "fix": [
      "to apologise",
      "to apologize"
     ],
     "why": "В пассиве (*was made*) — с to: He was made *to apologise*.",
     "wrong": [
      {
       "a": [
        "apologising",
        "apologizing"
       ],
       "why": "В пассиве — to + глагол: *to apologise*."
      }
     ],
     "pick": {
      "2": "*made* на месте: was made. Ошибка в следующем слове."
     },
     "retry": {
      "s": "We were made stay after school.",
      "bad": 3,
      "fix": [
       "to stay"
      ],
      "why": "В пассиве (*were made*) — с to: We were made *to stay* after school.",
      "wrong": [
       {
        "a": [
         "staying"
        ],
        "why": "В пассиве — to + глагол: *to stay*."
       }
      ],
      "pick": {
       "2": "*made* на месте: were made. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "You'd better taking a map with you.",
     "bad": 2,
     "fix": [
      "take"
     ],
     "why": "После *had better* — без to: You'd better *take* a map.",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "После *had better* to не ставим: *take*."
      }
     ],
     "pick": {
      "1": "*better* на месте: You'd better. Ошибка в следующем слове."
     },
     "retry": {
      "s": "I'd rather walking than take the bus.",
      "bad": 2,
      "fix": [
       "walk"
      ],
      "why": "После *would rather* — без to: I'd rather *walk* than take the bus.",
      "wrong": [
       {
        "a": [
         "to walk"
        ],
        "why": "После *would rather* to не ставим: *walk*."
       }
      ],
      "pick": {
       "4": "*take* на месте: rather walk than *take*."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы без to",
   "hint": "Ищи *must, can't, let, make, had better, would rather*. Глагол сразу после них (или после кто: me, us) — без to.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят без to после must, can't, let, make, had better, would rather.",
     "text": "Our teacher made us write a story about a flood. She let us work in pairs. We must finish it by Friday, so you'd better help me!",
     "ok": [
      4,
      13,
      18,
      25
     ],
     "notes": {
      "2": "*made* — «заставила». Отмечать нужно глагол после *made us*: write.",
      "11": "*let* — «разрешила». Отмечать нужно глагол после *let us*: work.",
      "17": "*must* — само слово отмечать не нужно, только глагол после него: finish."
     },
     "why": "made us *write*, let us *work*, must *finish*, you'd better *help* — везде без to.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят без to после must, can't, let, make, had better, would rather.",
      "text": "Dad made me clean my room. Then he let me play computer games. I'd rather go to the park, but I can't go out in this rain.",
      "ok": [
       3,
       10,
       15,
       22
      ],
      "notes": {
       "1": "*made* — «заставил». Отмечать нужно глагол после *made me*: clean.",
       "8": "*let* — «разрешил». Отмечать нужно глагол после *let me*: play.",
       "16": "*to the park* — «в парк», это не глагол."
      },
      "why": "made me *clean*, let me *play*, I'd rather *go*, can't *go* — везде без to."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Без to — после *can, must, should*, *had better*, *would rather*, после *let / make* + кто и *see / hear / feel* + кто. В пассиве (*was made*) — с to. После *help* — можно и так, и так.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "You should see a doctor.",
       "ok": true,
       "why": "Всё верно: после *should* — без to.",
       "brief": "should + глагол без to."
      },
      {
       "s": "They let us to use our phones.",
       "ok": false,
       "why": "После *let us* — без to: They let us *use* our phones.",
       "brief": "let + кто + без to."
      },
      {
       "s": "She was made to repeat the test.",
       "ok": true,
       "why": "Всё верно: в пассиве (*was made*) — с to.",
       "brief": "was made + to."
      },
      {
       "s": "I'd rather to go by bike.",
       "ok": false,
       "why": "После *would rather* — без to: I'd rather *go* by bike.",
       "brief": "would rather + без to."
      },
      {
       "s": "Can you help me to find my keys?",
       "ok": true,
       "why": "Всё верно: после *help* + кто можно с to (и без to).",
       "brief": "help + (to) + глагол."
      }
     ],
     "why": "Без to — после модальных, *had better, would rather, let / make* + кто. В пассиве (*was made, was seen*) — с to. После *help* — и так, и так.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We must leave now.",
        "ok": true,
        "why": "Всё верно: после *must* — без to.",
        "brief": "must + глагол без to."
       },
       {
        "s": "The film made me to laugh.",
        "ok": false,
        "why": "После *made me* — без to: The film made me *laugh*.",
        "brief": "make + кто + без to."
       },
       {
        "s": "He was seen to enter the building.",
        "ok": true,
        "why": "Всё верно: в пассиве (*was seen*) — с to.",
        "brief": "was seen + to."
       },
       {
        "s": "You'd better to hurry.",
        "ok": false,
        "why": "После *had better* — без to: You'd better *hurry*.",
        "brief": "had better + без to."
       },
       {
        "s": "My friend helped me move the furniture.",
        "ok": true,
        "why": "Всё верно: после *help* + кто можно без to (и с to).",
        "brief": "help + (to) + глагол."
       }
      ],
      "why": "Без to — после модальных, *had better, would rather, let / make* + кто. В пассиве (*was made, was seen*) — с to. После *help* — и так, и так."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Без to — после *can, must, should*, *had better*, *would rather*, после *let / make* + кто и *see / hear / feel* + кто. В пассиве (*was made*) — с to. После *help* — можно и так, и так.",
   "items": [
    {
     "ru": "Мама разрешила мне пойти на концерт.",
     "words": [
      "Mum",
      "let",
      "me",
      "go",
      "to",
      "the",
      "concert"
     ],
     "extra": [
      "going"
     ],
     "answer": "Mum let me go to the concert.",
     "why": "*let* + кто + глагол без to: Mum let me *go* to the concert.",
     "extraWhy": {
      "going": "После *let me* — начальная форма без -ing: *go*."
     },
     "other": "Mum let me + глагол без to …",
     "retry": {
      "ru": "Буря заставила нас остаться дома.",
      "words": [
       "The",
       "storm",
       "made",
       "us",
       "stay",
       "at",
       "home"
      ],
      "extra": [
       "staying"
      ],
      "answer": "The storm made us stay at home.",
      "why": "*make* + кто + глагол без to: The storm made us *stay* at home.",
      "extraWhy": {
       "staying": "После *made us* — начальная форма без -ing: *stay*."
      },
      "other": "The storm made us + глагол без to …"
     }
    },
    {
     "ru": "Нас заставили выключить телефоны.",
     "words": [
      "We",
      "were",
      "made",
      "to",
      "switch",
      "off",
      "our",
      "phones"
     ],
     "extra": [
      "switching"
     ],
     "answer": "We were made to switch off our phones.",
     "why": "В пассиве (*were made*) — с to: We were made *to switch* off our phones.",
     "extraWhy": {
      "switching": "В пассиве — to + глагол: *to switch*."
     },
     "other": "We were made to + глагол …",
     "alt": [
      "We were made to switch our phones off."
     ],
     "retry": {
      "ru": "Его заставили заплатить за окно.",
      "words": [
       "He",
       "was",
       "made",
       "to",
       "pay",
       "for",
       "the",
       "window"
      ],
      "extra": [
       "paying"
      ],
      "answer": "He was made to pay for the window.",
      "why": "В пассиве (*was made*) — с to: He was made *to pay* for the window.",
      "extraWhy": {
       "paying": "В пассиве — to + глагол: *to pay*."
      },
      "other": "He was made to + глагол …"
     }
    }
   ]
  }
 ]
};
