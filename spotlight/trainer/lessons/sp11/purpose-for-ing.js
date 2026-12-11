/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-purpose-for-ing",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Clauses of purpose",
 "title": "for + -ing, with the aim of, prevent from, avoid",
 "memo": {
  "rule": "Во всех этих выражениях после маленького слова идёт глагол с {o:‑ing}: для чего предмет, с какой целью, помешать, избегать.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{b:Для чего предмет}",
     "for + {o:‑ing}\n(или for + сущ.)",
     "This liquid is for remov{o:ing} paint.\nЭта жидкость — для удаления краски."
    ],
    [
     "{g:С целью}\n(официально)",
     "with the aim of + {o:‑ing}\nwith a view to + {o:‑ing}",
     "He moved to London with the aim of find{o:ing} a job.\nОн переехал в Лондон с целью найти работу."
    ],
    [
     "{r:Помешать}",
     "prevent + кто / что\n+ (from) + {o:‑ing}",
     "The rain prevented us from go{o:ing} out.\nДождь помешал нам выйти."
    ],
    [
     "{r:Избегать}",
     "avoid + {o:‑ing}",
     "I avoid eat{o:ing} late at night.\nЯ стараюсь не есть поздно вечером."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "This knife is for cut bread.",
    "good": "This knife is for cutting bread.",
    "why": "Для чего предмет — *for* + -ing."
   },
   {
    "bad": "She joined the club with a view to make friends.",
    "good": "She joined the club with a view to making friends.",
    "why": "Здесь *to* — часть выражения, после него -ing."
   },
   {
    "bad": "Stress prevented him to sleep.",
    "good": "Stress prevented him from sleeping.",
    "why": "*prevent* + кто + *from* + -ing."
   }
  ],
  "remember": "for {o:cutting}, with the aim of {o:finding}, with a view to {o:making}, prevent from {o:sleeping}, avoid {o:eating} — везде {o:-ing}!",
  "note": "Цель *человека* — обычно to: I went out *to buy* scissors. А for + -ing — для чего нужен *предмет*: Scissors are *for cutting* paper. from после prevent можно опустить: The noise prevented me (from) sleeping.",
  "examples": [
   {
    "en": "A stress ball is for squeezing when you feel nervous.",
    "ru": "Мячик-антистресс — чтобы сжимать его, когда нервничаешь."
   },
   {
    "en": "She took a summer job with the aim of saving money.",
    "ru": "Она устроилась на летнюю работу, чтобы накопить денег."
   },
   {
    "en": "Her cold prevented her from taking part in the race.",
    "ru": "Простуда помешала ей участвовать в забеге."
   },
   {
    "en": "Try to avoid drinking coffee before an exam.",
    "ru": "Старайся не пить кофе перед экзаменом."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери вариант",
   "hint": "После *for* (назначение), *with the aim of*, *with a view to*, *prevent … from*, *avoid* — глагол с -ing.",
   "items": [
    {
     "q": "A stress ball is a soft ball ___ stress.",
     "opts": [
      {
       "t": "for relieving",
       "ok": true,
       "why": "Для чего предмет — *for* + -ing: for relieving."
      },
      {
       "t": "for relieve",
       "why": "После for глагол идёт с -ing: for *relieving*."
      },
      {
       "t": "for to relieve",
       "why": "for to не бывает. Для чего предмет — *for relieving*."
      }
     ],
     "retry": {
      "q": "A planner is a notebook ___ your time.",
      "opts": [
       {
        "t": "for organising",
        "ok": true,
        "why": "Для чего предмет — *for* + -ing: for organising."
       },
       {
        "t": "for organise",
        "why": "После for глагол идёт с -ing: for *organising*."
       },
       {
        "t": "for to organise",
        "why": "for to не бывает. Для чего предмет — *for organising*."
       }
      ]
     }
    },
    {
     "q": "Max started running with the aim of ___ fitter.",
     "opts": [
      {
       "t": "getting",
       "ok": true,
       "why": "После *with the aim of* — -ing: getting."
      },
      {
       "t": "get",
       "why": "После of глагол идёт с -ing: with the aim of *getting*."
      },
      {
       "t": "to get",
       "why": "После of to не ставят: with the aim of *getting*."
      }
     ],
     "retry": {
      "q": "Sophie took a part-time job with a view to ___ money for university.",
      "opts": [
       {
        "t": "saving",
        "ok": true,
        "why": "*with a view to* + -ing: здесь to — часть выражения, поэтому saving."
       },
       {
        "t": "save",
        "why": "В выражении with a view to после to идёт -ing: *saving*."
       },
       {
        "t": "to save",
        "why": "to уже есть в выражении, второе не нужно: with a view to *saving*."
       }
      ]
     }
    },
    {
     "q": "The loud music prevented me ___ asleep.",
     "opts": [
      {
       "t": "from falling",
       "ok": true,
       "why": "*prevent* + кто + *from* + -ing: prevented me from falling asleep."
      },
      {
       "t": "to fall",
       "why": "После prevent не ставят to: prevented me *from falling*."
      },
      {
       "t": "fall",
       "why": "После prevent me нужно (from) + -ing: *from falling*."
      }
     ],
     "retry": {
      "q": "Heavy snow prevented us ___ to school.",
      "opts": [
       {
        "t": "from getting",
        "ok": true,
        "why": "*prevent* + кто + *from* + -ing: prevented us from getting."
       },
       {
        "t": "to get",
        "why": "После prevent не ставят to: prevented us *from getting*."
       },
       {
        "t": "get",
        "why": "После prevent us нужно (from) + -ing: *from getting*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Для чего это?",
   "hint": "Для чего нужен предмет — *for* + -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Earplugs are",
       "r": "for blocking out noise.",
       "why": "Беруши — чтобы не слышать шум."
      },
      {
       "l": "A highlighter is",
       "r": "for marking important words.",
       "why": "Маркер — чтобы выделять важное."
      },
      {
       "l": "A kettle is",
       "r": "for boiling water.",
       "why": "Чайник — чтобы кипятить воду."
      },
      {
       "l": "An alarm clock is",
       "r": "for waking you up.",
       "why": "Будильник — чтобы будить."
      },
      {
       "l": "A stress ball is",
       "r": "for squeezing when you're nervous.",
       "why": "Мячик-антистресс — чтобы сжимать, когда нервничаешь."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A ruler is",
        "r": "for drawing straight lines.",
        "why": "Линейка — чтобы чертить прямые линии."
       },
       {
        "l": "Sun cream is",
        "r": "for protecting your skin.",
        "why": "Крем от солнца — чтобы защищать кожу."
       },
       {
        "l": "A charger is",
        "r": "for charging your phone.",
        "why": "Зарядка — чтобы заряжать телефон."
       },
       {
        "l": "A sleeping bag is",
        "r": "for sleeping outdoors.",
        "why": "Спальный мешок — чтобы спать на улице."
       },
       {
        "l": "A rucksack is",
        "r": "for carrying things on your back.",
        "why": "Рюкзак — чтобы носить вещи на спине."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "say": "Впиши форму глагола (можно с from, где нужно).",
   "hint": "avoid + -ing; prevent + кто + (from) + -ing; with the aim of / with a view to + -ing.",
   "items": [
    {
     "q": "Try to avoid ___ (drink) coffee before an exam.",
     "answers": [
      "drinking"
     ],
     "why": "После *avoid* — -ing: drinking.",
     "wrong": [
      {
       "a": [
        "to drink",
        "drink"
       ],
       "why": "После avoid глагол идёт с -ing: avoid *drinking*."
      }
     ],
     "other": "Какая форма после avoid?",
     "retry": {
      "q": "Doctors say we should avoid ___ (eat) junk food.",
      "answers": [
       "eating"
      ],
      "why": "После *avoid* — -ing: eating.",
      "wrong": [
       {
        "a": [
         "to eat",
         "eat"
        ],
        "why": "После avoid глагол идёт с -ing: avoid *eating*."
       }
      ],
      "other": "Какая форма после avoid?"
     }
    },
    {
     "q": "Bad weather prevented the plane ___ (land).",
     "answers": [
      "from landing",
      "landing"
     ],
     "why": "*prevent* + что + *from* + -ing: from landing.",
     "wrong": [
      {
       "a": [
        "to land",
        "land",
        "from land"
       ],
       "why": "После prevent — (from) + -ing: *from landing*."
      }
     ],
     "other": "prevent + что + (from) + …",
     "retry": {
      "q": "Her cold prevented her ___ (take) part in the race.",
      "answers": [
       "from taking",
       "taking"
      ],
      "why": "*prevent* + кто + *from* + -ing: from taking.",
      "wrong": [
       {
        "a": [
         "to take",
         "take",
         "from take"
        ],
        "why": "После prevent — (from) + -ing: *from taking*."
       }
      ],
      "other": "prevent + кто + (from) + …"
     }
    },
    {
     "q": "Liam is studying hard with a view to ___ (get) into a good university.",
     "answers": [
      "getting"
     ],
     "why": "*with a view to* + -ing: getting.",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "Здесь to — часть выражения with a view to, после него -ing: *getting*."
      }
     ],
     "other": "Какая форма после with a view to?",
     "retry": {
      "q": "Our class organised a concert with the aim of ___ (raise) money for charity.",
      "answers": [
       "raising"
      ],
      "why": "*with the aim of* + -ing: raising.",
      "wrong": [
       {
        "a": [
         "raise",
         "to raise"
        ],
        "why": "После of глагол идёт с -ing: *raising*."
       }
      ],
      "other": "Какая форма после with the aim of?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Предмет или человек?",
   "hint": "Для чего нужен *предмет* — for + -ing. Зачем *человек* что-то сделал — to + глагол.",
   "items": [
    {
     "cols": [
      "Для чего предмет (for + -ing)",
      "Зачем человек (to + глагол)"
     ],
     "why": "for + -ing — назначение предмета; to + глагол — цель человека.",
     "cards": [
      {
       "t": "This app is *for planning* your week.",
       "c": 0,
       "why": "Для чего приложение — for planning."
      },
      {
       "t": "I downloaded the app *to plan* my week.",
       "c": 1,
       "why": "Зачем я скачал — to plan."
      },
      {
       "t": "This cream is *for treating* sunburn.",
       "c": 0,
       "why": "Для чего крем — for treating."
      },
      {
       "t": "She went to the chemist's *to buy* some cream.",
       "c": 1,
       "why": "Зачем она пошла — to buy."
      },
      {
       "t": "These boxes are *for storing* old books.",
       "c": 0,
       "why": "Для чего коробки — for storing."
      },
      {
       "t": "We bought boxes *to store* our old books.",
       "c": 1,
       "why": "Зачем мы купили — to store."
      }
     ],
     "retry": {
      "cols": [
       "Для чего предмет (for + -ing)",
       "Зачем человек (to + глагол)"
      ],
      "why": "for + -ing — назначение предмета; to + глагол — цель человека.",
      "cards": [
       {
        "t": "A sharpener is *for sharpening* pencils.",
        "c": 0,
        "why": "Для чего точилка — for sharpening."
       },
       {
        "t": "I borrowed a sharpener *to sharpen* my pencil.",
        "c": 1,
        "why": "Зачем я взял — to sharpen."
       },
       {
        "t": "This spray is *for cleaning* windows.",
        "c": 0,
        "why": "Для чего спрей — for cleaning."
       },
       {
        "t": "Mum opened the window *to let* in some fresh air.",
        "c": 1,
        "why": "Зачем мама открыла — to let."
       },
       {
        "t": "The big bag is *for carrying* sports kit.",
        "c": 0,
        "why": "Для чего сумка — for carrying."
       },
       {
        "t": "He phoned his coach *to ask* about training.",
        "c": 1,
        "why": "Зачем он позвонил — to ask."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перефразируй",
   "hint": "Назначение предмета — *is for* + -ing; «не дал» — *prevented … from* + -ing; «потому что хотел» — *with the aim of* + -ing.",
   "items": [
    {
     "src": "This liquid removes paint.",
     "task": "Скажи, для чего предмет: is for + -ing.",
     "answers": [
      "This liquid is for removing paint."
     ],
     "why": "Назначение предмета — *is for removing*.",
     "wrong": [
      {
       "a": [
        "This liquid is for remove paint.",
        "This liquid is for to remove paint."
       ],
       "why": "После for — -ing: for *removing*."
      }
     ],
     "other": "This liquid is for …",
     "retry": {
      "src": "This brush cleans shoes.",
      "task": "Скажи, для чего предмет: is for + -ing.",
      "answers": [
       "This brush is for cleaning shoes."
      ],
      "why": "Назначение предмета — *is for cleaning*.",
      "wrong": [
       {
        "a": [
         "This brush is for clean shoes.",
         "This brush is for to clean shoes."
        ],
        "why": "После for — -ing: for *cleaning*."
       }
      ],
      "other": "This brush is for …"
     }
    },
    {
     "src": "The noise didn't let me sleep.",
     "task": "Перепиши с prevented.",
     "answers": [
      "The noise prevented me from sleeping.",
      "The noise prevented me sleeping."
     ],
     "why": "prevent + кто + *from* + -ing.",
     "wrong": [
      {
       "a": [
        "The noise prevented me to sleep.",
        "The noise prevented me from sleep."
       ],
       "why": "После prevent — (from) + -ing: *from sleeping*."
      }
     ],
     "other": "The noise prevented me …",
     "retry": {
      "src": "The rain didn't let us play tennis.",
      "task": "Перепиши с prevented.",
      "answers": [
       "The rain prevented us from playing tennis.",
       "The rain prevented us playing tennis."
      ],
      "why": "prevent + кто + *from* + -ing.",
      "wrong": [
       {
        "a": [
         "The rain prevented us to play tennis.",
         "The rain prevented us from play tennis."
        ],
        "why": "После prevent — (from) + -ing: *from playing*."
       }
      ],
      "other": "The rain prevented us …"
     }
    },
    {
     "src": "He joined the gym because he wanted to lose weight.",
     "task": "Перепиши с with the aim of.",
     "answers": [
      "He joined the gym with the aim of losing weight."
     ],
     "why": "with the aim of + -ing: *losing*.",
     "wrong": [
      {
       "a": [
        "He joined the gym with the aim of lose weight.",
        "He joined the gym with the aim of to lose weight."
       ],
       "why": "После of — -ing: with the aim of *losing*."
      }
     ],
     "other": "He joined the gym with the aim of …",
     "retry": {
      "src": "She moved to Spain because she wanted to learn Spanish.",
      "task": "Перепиши с with the aim of.",
      "answers": [
       "She moved to Spain with the aim of learning Spanish."
      ],
      "why": "with the aim of + -ing: *learning*.",
      "wrong": [
       {
        "a": [
         "She moved to Spain with the aim of learn Spanish.",
         "She moved to Spain with the aim of to learn Spanish."
        ],
        "why": "После of — -ing: with the aim of *learning*."
       }
      ],
      "other": "She moved to Spain with the aim of …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как справиться со стрессом",
   "hint": "После for (назначение), avoid, prevent … from, with the aim of — глагол с -ing.",
   "items": [
    {
     "names": [
      "Emily",
      "Josh"
     ],
     "scene": "Emily sees a strange soft ball on Josh's desk.",
     "lines": [
      {
       "who": 0,
       "t": "What's that ball for, Josh?"
      },
      {
       "who": 1,
       "t": "It's a stress ball. It's for ___ stress before exams.",
       "opts": [
        {
         "t": "relieving",
         "ok": true,
         "why": "Для чего предмет — for + -ing: *relieving*."
        },
        {
         "t": "relieve",
         "why": "После for — -ing: *relieving*."
        },
        {
         "t": "to relieve",
         "why": "После for to не ставят: for *relieving*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool. I try to avoid ___ my phone after ten.",
       "opts": [
        {
         "t": "using",
         "ok": true,
         "why": "После avoid — -ing: *using*."
        },
        {
         "t": "to use",
         "why": "После avoid не ставят to: avoid *using*."
        },
        {
         "t": "use",
         "why": "После avoid глагол с -ing: *using*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. Last night the noise from the street prevented me ___ asleep.",
       "opts": [
        {
         "t": "from falling",
         "ok": true,
         "why": "prevent + кто + from + -ing: *from falling*."
        },
        {
         "t": "to fall",
         "why": "После prevent не ставят to: *from falling*."
        },
        {
         "t": "fall",
         "why": "После prevent me — (from) + -ing: *from falling*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Try earplugs! And I've started yoga with the aim of ___ calmer.",
       "opts": [
        {
         "t": "feeling",
         "ok": true,
         "why": "with the aim of + -ing: *feeling*."
        },
        {
         "t": "feel",
         "why": "После of — -ing: *feeling*."
        },
        {
         "t": "to feel",
         "why": "После of to не ставят: *feeling*."
        }
       ]
      }
     ],
     "why": "for (назначение), avoid, prevent … from, with the aim of — везде глагол с -ing.",
     "retry": {
      "names": [
       "Zoe",
       "Leo"
      ],
      "scene": "Zoe and Leo are getting ready for a charity fun run at school.",
      "lines": [
       {
        "who": 0,
        "t": "Our class is organising a fun run with the aim of ___ money for Childline.",
        "opts": [
         {
          "t": "raising",
          "ok": true,
          "why": "with the aim of + -ing: *raising*."
         },
         {
          "t": "raise",
          "why": "После of — -ing: *raising*."
         },
         {
          "t": "to raise",
          "why": "После of to не ставят: *raising*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great! What are those boxes for?"
       },
       {
        "who": 0,
        "t": "They're for ___ the T-shirts.",
        "opts": [
         {
          "t": "keeping",
          "ok": true,
          "why": "Для чего предмет — for + -ing: *keeping*."
         },
         {
          "t": "keep",
          "why": "После for — -ing: *keeping*."
         },
         {
          "t": "to keep",
          "why": "После for to не ставят: for *keeping*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I hope the rain doesn't prevent us ___ the race.",
        "opts": [
         {
          "t": "from running",
          "ok": true,
          "why": "prevent + кто + from + -ing: *from running*."
         },
         {
          "t": "to run",
          "why": "После prevent не ставят to: *from running*."
         },
         {
          "t": "run",
          "why": "После prevent us — (from) + -ing: *from running*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Me too. And wear good trainers to avoid ___ your feet.",
        "opts": [
         {
          "t": "hurting",
          "ok": true,
          "why": "После avoid — -ing: *hurting*."
         },
         {
          "t": "to hurt",
          "why": "После avoid не ставят to: avoid *hurting*."
         },
         {
          "t": "hurt",
          "why": "После avoid глагол с -ing: *hurting*."
         }
        ]
       }
      ],
      "why": "with the aim of, for (назначение), prevent … from, avoid — везде глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После for (назначение), prevent … from, with a view to — глагол с -ing.",
   "items": [
    {
     "s": "This app is for plan your homework.",
     "bad": 4,
     "fix": [
      "planning"
     ],
     "why": "Для чего предмет — for + -ing: *planning*.",
     "wrong": [
      {
       "a": [
        "to plan"
       ],
       "why": "После for — -ing: *planning*."
      }
     ],
     "retry": {
      "s": "These scissors are for cut paper.",
      "bad": 4,
      "fix": [
       "cutting"
      ],
      "why": "Для чего предмет — for + -ing: *cutting*.",
      "wrong": [
       {
        "a": [
         "to cut",
         "cuting"
        ],
        "why": "После for — -ing, и t удваивается: *cutting*."
       }
      ]
     }
    },
    {
     "s": "The storm prevented us from leave the house.",
     "bad": 5,
     "fix": [
      "leaving"
     ],
     "why": "prevent + кто + from + -ing: *leaving*.",
     "wrong": [
      {
       "a": [
        "to leave",
        "leaveing"
       ],
       "why": "После from — -ing, e уходит: *leaving*."
      }
     ],
     "retry": {
      "s": "Her injury prevented her from play in the final.",
      "bad": 5,
      "fix": [
       "playing"
      ],
      "why": "prevent + кто + from + -ing: *playing*.",
      "wrong": [
       {
        "a": [
         "to play",
         "played"
        ],
        "why": "После from — -ing: *playing*."
       }
      ]
     }
    },
    {
     "s": "He saved money with a view to buy a car.",
     "bad": 7,
     "fix": [
      "buying"
     ],
     "why": "with a view to + -ing: *buying*.",
     "wrong": [
      {
       "a": [
        "buys",
        "bought"
       ],
       "why": "to здесь — часть выражения with a view to, после него -ing: *buying*."
      }
     ],
     "retry": {
      "s": "She started a blog with a view to share her ideas.",
      "bad": 8,
      "fix": [
       "sharing"
      ],
      "why": "with a view to + -ing: *sharing*.",
      "wrong": [
       {
        "a": [
         "shares",
         "shared"
        ],
        "why": "to здесь — часть выражения with a view to, после него -ing: *sharing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "После avoid, prevent … from, with the aim of / a view to и for (назначение) — глагол с -ing.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "This liquid is for removing paint.",
       "ok": true,
       "why": "Верно: назначение предмета — for + -ing.",
       "brief": "for + -ing — для чего предмет."
      },
      {
       "s": "I try to avoid to eat sweets.",
       "ok": false,
       "why": "После avoid — -ing: avoid *eating* sweets.",
       "brief": "Да: avoid eating."
      },
      {
       "s": "The fog prevented us from seeing the road.",
       "ok": true,
       "why": "Верно: prevent + кто + from + -ing.",
       "brief": "prevent … from + -ing."
      },
      {
       "s": "She joined the club with the aim of make friends.",
       "ok": false,
       "why": "После with the aim of — -ing: *making* friends.",
       "brief": "Да: нужно making."
      },
      {
       "s": "He is learning Chinese with a view to working in Beijing.",
       "ok": true,
       "why": "Верно: with a view to + -ing.",
       "brief": "with a view to + -ing."
      },
      {
       "s": "The noise prevented me to concentrate.",
       "ok": false,
       "why": "После prevent не ставят to: prevented me *from concentrating*.",
       "brief": "Да: from concentrating."
      }
     ],
     "why": "for (назначение), avoid, prevent … from, with the aim of / with a view to — + -ing.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "A thermos is for keeping drinks hot.",
        "ok": true,
        "why": "Верно: назначение предмета — for + -ing.",
        "brief": "for + -ing — для чего предмет."
       },
       {
        "s": "You should avoid to stay up late before exams.",
        "ok": false,
        "why": "После avoid — -ing: avoid *staying* up late.",
        "brief": "Да: avoid staying."
       },
       {
        "s": "The strike prevented the trains from running.",
        "ok": true,
        "why": "Верно: prevent + что + from + -ing.",
        "brief": "prevent … from + -ing."
       },
       {
        "s": "We went to the meeting with the aim of ask questions.",
        "ok": false,
        "why": "После with the aim of — -ing: *asking* questions.",
        "brief": "Да: нужно asking."
       },
       {
        "s": "She is saving money with a view to buying a laptop.",
        "ok": true,
        "why": "Верно: with a view to + -ing.",
        "brief": "with a view to + -ing."
       },
       {
        "s": "His fear of heights prevented him to climb the tower.",
        "ok": false,
        "why": "После prevent не ставят to: prevented him *from climbing*.",
        "brief": "Да: from climbing."
       }
      ],
      "why": "for (назначение), avoid, prevent … from, with the aim of / with a view to — + -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "for + -ing — для чего предмет; prevent + кто + from + -ing. Одно слово лишнее.",
   "items": [
    {
     "ru": "Эта жидкость — для удаления краски.",
     "words": [
      "This",
      "liquid",
      "is",
      "for",
      "removing",
      "paint"
     ],
     "extra": [
      "remove"
     ],
     "answer": "This liquid is for removing paint.",
     "alt": [],
     "why": "Назначение предмета — *for removing*.",
     "extraWhy": {
      "remove": "После for — -ing: removing, а не remove."
     },
     "wrong": [],
     "retry": {
      "ru": "Эти очки — для плавания.",
      "words": [
       "These",
       "glasses",
       "are",
       "for",
       "swimming"
      ],
      "extra": [
       "swim"
      ],
      "answer": "These glasses are for swimming.",
      "alt": [],
      "why": "Назначение предмета — *for swimming*.",
      "extraWhy": {
       "swim": "После for — -ing: swimming, а не swim."
      },
      "wrong": []
     }
    },
    {
     "ru": "Дождь помешал нам пойти в парк.",
     "words": [
      "The",
      "rain",
      "prevented",
      "us",
      "from",
      "going",
      "to",
      "the",
      "park"
     ],
     "extra": [
      "go"
     ],
     "answer": "The rain prevented us from going to the park.",
     "alt": [],
     "why": "prevent + кто + from + -ing: *from going*.",
     "extraWhy": {
      "go": "После from — -ing: going, а не go."
     },
     "wrong": [],
     "retry": {
      "ru": "Шум помешал мне сосредоточиться.",
      "words": [
       "The",
       "noise",
       "prevented",
       "me",
       "from",
       "concentrating"
      ],
      "extra": [
       "concentrate"
      ],
      "answer": "The noise prevented me from concentrating.",
      "alt": [],
      "why": "prevent + кто + from + -ing: *from concentrating*.",
      "extraWhy": {
       "concentrate": "После from — -ing: concentrating, а не concentrate."
      },
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди -ing после этих выражений",
   "hint": "Ищи глаголы с -ing сразу после *for*, *prevent … from*, *avoid*, *with the aim of*, *with a view to*.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после for, prevent … from, avoid, with the aim of или with a view to.",
     "text": "I'm reading a book about sleep. It says earplugs are great for blocking out noise. Last week the traffic prevented me from sleeping, so I bought some. I also avoid drinking cola in the evening, and I've started yoga with the aim of feeling calmer.",
     "ok": [
      12,
      22,
      30,
      43
     ],
     "notes": {
      "1": "*I'm reading* — «я читаю сейчас»: перед reading стоит am, а не for / avoid / from."
     },
     "why": "for blocking, prevented me from sleeping, avoid drinking, with the aim of feeling. А reading — это «читаю сейчас».",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после for, prevent … from, avoid, with the aim of или with a view to.",
      "text": "My sister is studying for her exams. She has a special app for planning her day. She avoids checking social media in the evening. Last month a bad cold prevented her from revising, but now she's working hard with a view to getting top marks.",
      "ok": [
       13,
       18,
       32,
       42
      ],
      "notes": {
       "3": "*is studying* — «занимается сейчас»: перед studying стоит is, а не for / avoid / from."
      },
      "why": "for planning, avoids checking, prevented her from revising, with a view to getting. А studying — это «занимается сейчас»."
     }
    }
   ]
  }
 ]
};
