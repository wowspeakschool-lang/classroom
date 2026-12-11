/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-ing-form",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: avoid doing, it's no use arguing, look forward to moving",
 "video": "10+/10+/13+/Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4",
 "memo": {
  "rule": "После некоторых глаголов, после выражений вроде *it's no use* и после *любого предлога* второй глагол стоит в форме {o:‑ing}: avoid {o:doing}, look forward to {o:moving}.",
  "table": {
   "head": [
    "",
    "Слова",
    "Пример"
   ],
   "rows": [
    [
     "*глаголы*",
     "admit, avoid, consider, deny, fancy, imagine, mind, miss, practise, suggest; go (go shopping)",
     "I always {b:avoid} {o:doing} the ironing.\nЯ всегда увиливаю от глажки."
    ],
    [
     "*нравится / нет* (вообще)",
     "like, love, enjoy, prefer, dislike, hate",
     "My dad {b:enjoys} {o:cooking}.\nМой папа любит готовить."
    ],
    [
     "*выражения*",
     "it's no use, it's (not) worth, there's no point (in), can't help, can't stand, be busy, have difficulty (in)",
     "{b:It's not worth} {o:fixing} this old fridge.\nЭтот старый холодильник не стоит чинить."
    ],
    [
     "*после предлога*",
     "look forward {p:to}, object {p:to}, be used {p:to}, think {p:of}, apologise {p:for}, prefer … {p:to}",
     "We're thinking {p:of} {o:moving} to the country.\nМы подумываем переехать за город."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I look forward to move into our new flat.",
    "good": "I look forward to moving into our new flat.",
    "why": "Здесь *to* — предлог, а после предлога — ‑ing."
   },
   {
    "bad": "Mum suggested to hire a cleaner.",
    "good": "Mum suggested hiring a cleaner.",
    "why": "После *suggest* — только ‑ing."
   },
   {
    "bad": "I prefer walking than driving.",
    "good": "I prefer walking to driving.",
    "why": "prefer A *to* B, а не than."
   }
  ],
  "remember": "После *любого предлога* — {o:‑ing}. Даже после {p:to} в look forward to, object to, be used to, prefer … to!",
  "note": "*go* + ‑ing — про занятия: go shopping, go jogging. *can't help* — «не могу не…»: I can't help laughing. prefer A *to* B — «A больше, чем B»: I prefer walking to driving.",
  "examples": [
   {
    "en": "Would you mind taking the rubbish out?",
    "ru": "Ты не мог бы вынести мусор?"
   },
   {
    "en": "My gran prefers living in the country to living in the city.",
    "ru": "Бабушке больше нравится жить за городом, чем в городе."
   },
   {
    "en": "There's no point in arguing with our neighbours.",
    "ru": "Нет смысла спорить с нашими соседями."
   },
   {
    "en": "Tom apologised for breaking the kitchen window.",
    "ru": "Том извинился за то, что разбил окно на кухне."
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Найди -ing после «сигналов»",
   "hint": "Сигналы: глаголы (miss, hate, enjoy…), выражения (it's no use, can't stand…) и предлоги (of, to, for, about). Но is / are + -ing — это «сейчас делает», не то.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после глагола, выражения или предлога из памятки.",
     "text": "My parents are thinking of moving to the country. Mum hates living in a noisy flat, and Dad misses having a garden. At first I objected to leaving my friends, but now I'm looking forward to having my own room!",
     "ok": [
      5,
      11,
      19,
      27,
      36
     ],
     "notes": {
      "3": "*are thinking* — «сейчас думают», это время Present Continuous, а не -ing после сигнала.",
      "33": "*I'm looking forward* — «жду с нетерпением», это время Present Continuous. А вот после *to* дальше — having."
     },
     "why": "of moving, hates living, misses having, objected to leaving, looking forward to having — после каждого сигнала -ing.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после глагола, выражения или предлога из памятки.",
      "text": "My brother Tom is crazy about cooking. He enjoys trying new recipes, but he can't stand washing up. Yesterday he apologised for leaving a mess in the kitchen. It's no use asking him to clean up — he's always busy watching cooking shows!",
      "ok": [
       6,
       9,
       16,
       22,
       31,
       40
      ],
      "notes": {
       "41": "*cooking shows* — «кулинарные передачи»: здесь cooking описывает слово shows, а не стоит после сигнала."
      },
      "why": "about cooking, enjoys trying, can't stand washing up, apologised for leaving, it's no use asking, busy watching — после каждого сигнала -ing."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После consider, imagine и после предлогов (for, of) — -ing. prefer A to B — с to, не than.",
   "items": [
    {
     "q": "We should consider ___ a dishwasher.",
     "opts": [
      {
       "t": "buying",
       "ok": true,
       "why": "После *consider* — -ing: consider *buying*."
      },
      {
       "t": "to buy",
       "why": "После *consider* to не ставят — только -ing: *buying*."
      },
      {
       "t": "buy",
       "why": "После *consider* нужна форма -ing: *buying*."
      }
     ],
     "retry": {
      "q": "Imagine ___ in a house on a lake!",
      "opts": [
       {
        "t": "living",
        "ok": true,
        "why": "После *imagine* — -ing: imagine *living*."
       },
       {
        "t": "to live",
        "why": "После *imagine* to не ставят — только -ing: *living*."
       },
       {
        "t": "live",
        "why": "После *imagine* нужна форма -ing: *living*."
       }
      ]
     }
    },
    {
     "q": "Dad apologised for ___ so late.",
     "opts": [
      {
       "t": "being",
       "ok": true,
       "why": "*for* — предлог, после него -ing: apologised for *being*."
      },
      {
       "t": "to be",
       "why": "После предлога *for* to не ставят — только -ing: *being*."
      },
      {
       "t": "be",
       "why": "После предлога *for* нужна форма -ing: *being*."
      }
     ],
     "retry": {
      "q": "Are you thinking of ___ your room?",
      "opts": [
       {
        "t": "painting",
        "ok": true,
        "why": "*of* — предлог, после него -ing: thinking of *painting*."
       },
       {
        "t": "to paint",
        "why": "После предлога *of* to не ставят — только -ing: *painting*."
       },
       {
        "t": "paint",
        "why": "После предлога *of* нужна форма -ing: *painting*."
       }
      ]
     }
    },
    {
     "q": "I prefer walking ___ taking the bus.",
     "opts": [
      {
       "t": "to",
       "ok": true,
       "why": "prefer A *to* B: prefer walking *to* taking the bus. to здесь — предлог, поэтому дальше taking."
      },
      {
       "t": "than",
       "why": "С prefer говорят *to*, а не than: prefer walking *to* taking the bus."
      },
      {
       "t": "from",
       "why": "С prefer говорят *to*: prefer walking *to* taking the bus."
      }
     ],
     "retry": {
      "q": "Gran prefers reading ___ watching TV.",
      "opts": [
       {
        "t": "to",
        "ok": true,
        "why": "prefer A *to* B: prefers reading *to* watching TV. to здесь — предлог, поэтому дальше watching."
       },
       {
        "t": "than",
        "why": "С prefer говорят *to*, а не than: prefers reading *to* watching TV."
       },
       {
        "t": "from",
        "why": "С prefer говорят *to*: prefers reading *to* watching TV."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что «включает» -ing? Разложи",
   "hint": "Глаголы: admit, practise, suggest, miss… Выражения: it's worth, there's no point, be busy, have difficulty… Предлоги: for, to, of, at.",
   "items": [
    {
     "cols": [
      "Глагол + -ing",
      "Выражение + -ing",
      "Предлог + -ing"
     ],
     "why": "Перед -ing стоит глагол (admit, practise), выражение (it's worth, have difficulty) или предлог (for, to).",
     "cards": [
      {
       "t": "admit breaking the vase",
       "c": 0,
       "why": "*admit* — глагол, после него -ing."
      },
      {
       "t": "practise playing the drums",
       "c": 0,
       "why": "*practise* — глагол, после него -ing."
      },
      {
       "t": "it's worth visiting",
       "c": 1,
       "why": "*it's worth* — выражение, после него -ing."
      },
      {
       "t": "have difficulty sleeping",
       "c": 1,
       "why": "*have difficulty* — выражение, после него -ing."
      },
      {
       "t": "apologise for shouting",
       "c": 2,
       "why": "*for* — предлог, после него -ing."
      },
      {
       "t": "object to doing the chores",
       "c": 2,
       "why": "*to* в object to — предлог, после него -ing."
      }
     ],
     "retry": {
      "cols": [
       "Глагол + -ing",
       "Выражение + -ing",
       "Предлог + -ing"
      ],
      "why": "Перед -ing стоит глагол (suggest, miss), выражение (there's no point, be busy) или предлог (of, at).",
      "cards": [
       {
        "t": "suggest hiring a van",
        "c": 0,
        "why": "*suggest* — глагол, после него -ing."
       },
       {
        "t": "miss living by the sea",
        "c": 0,
        "why": "*miss* — глагол, после него -ing."
       },
       {
        "t": "there's no point waiting",
        "c": 1,
        "why": "*there's no point* — выражение, после него -ing."
       },
       {
        "t": "be busy cleaning",
        "c": 1,
        "why": "*be busy* — выражение, после него -ing."
       },
       {
        "t": "think of moving",
        "c": 2,
        "why": "*of* — предлог, после него -ing."
       },
       {
        "t": "good at fixing things",
        "c": 2,
        "why": "*at* — предлог, после него -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с -ing",
   "hint": "После it's (not) worth, it's no use, can't help, have difficulty и после предлогов (to в look forward to, object to) — -ing. Правописание: argue — arguing, do — doing.",
   "items": [
    {
     "q": "Our neighbours never listen. It's not worth ___ (argue) with them.",
     "answers": [
      "arguing"
     ],
     "why": "После *it's not worth* — -ing. Немая -e уходит: *arguing*.",
     "wrong": [
      {
       "a": [
        "argue",
        "to argue"
       ],
       "why": "После *it's not worth* — только -ing: *arguing*."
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
      "q": "The washing machine is very old. It's no use ___ (repair) it.",
      "answers": [
       "repairing"
      ],
      "why": "После *it's no use* — -ing: *repairing*.",
      "wrong": [
       {
        "a": [
         "repair",
         "to repair"
        ],
        "why": "После *it's no use* — только -ing: *repairing*."
       },
       {
        "a": [
         "repairring"
        ],
        "why": "r не удваивается: repair — *repairing*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    },
    {
     "q": "We're really looking forward to ___ (move) into our new house.",
     "answers": [
      "moving"
     ],
     "why": "*to* в look forward to — предлог, после него -ing. Немая -e уходит: *moving*.",
     "wrong": [
      {
       "a": [
        "move",
        "to move"
       ],
       "why": "Здесь to — предлог, после него -ing: *moving*."
      },
      {
       "a": [
        "moveing"
       ],
       "why": "Немая -e уходит: move — *moving*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "I object to ___ (do) all the washing-up on my own!",
      "answers": [
       "doing"
      ],
      "why": "*to* в object to — предлог, после него -ing: *doing*.",
      "wrong": [
       {
        "a": [
         "do",
         "to do"
        ],
        "why": "Здесь to — предлог, после него -ing: *doing*."
       },
       {
        "a": [
         "did",
         "done"
        ],
        "why": "После предлога нужна форма -ing: *doing*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    },
    {
     "q": "I can't help ___ (laugh) when my cat chases its tail.",
     "answers": [
      "laughing"
     ],
     "why": "После *can't help* («не могу не…») — -ing: *laughing*.",
     "wrong": [
      {
       "a": [
        "laugh",
        "to laugh"
       ],
       "why": "После *can't help* — только -ing: *laughing*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "My little brother had difficulty ___ (fall) asleep in the new house.",
      "answers": [
       "falling"
      ],
      "why": "После *have difficulty* — -ing: *falling*.",
      "wrong": [
       {
        "a": [
         "fall",
         "to fall"
        ],
        "why": "После *have difficulty* — только -ing: *falling*."
       },
       {
        "a": [
         "fell",
         "fallen"
        ],
        "why": "После *have difficulty* нужна форма -ing: *falling*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто что делает дома?",
   "hint": "После dislike, mind, suggest, miss, fancy, it's no use и после предлогов (to, of) — -ing.",
   "items": [
    {
     "names": [
      "Lucy",
      "Ben"
     ],
     "scene": "Сестра и брат делят домашние дела, пока мама на работе.",
     "lines": [
      {
       "who": 0,
       "t": "Mum's coming home at six. Shall we tidy the flat?"
      },
      {
       "who": 1,
       "t": "OK, but I really dislike ___ the floor.",
       "opts": [
        {
         "t": "hoovering",
         "ok": true,
         "why": "После *dislike* — -ing: *hoovering*."
        },
        {
         "t": "to hoover",
         "why": "После *dislike* to не ставят: *hoovering*."
        },
        {
         "t": "hoover",
         "why": "После *dislike* нужна форма -ing: *hoovering*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Fine. I don't mind ___ it if you do the washing-up.",
       "opts": [
        {
         "t": "doing",
         "ok": true,
         "why": "После *mind* — -ing: *doing*."
        },
        {
         "t": "to do",
         "why": "После *mind* to не ставят: *doing*."
        },
        {
         "t": "do",
         "why": "После *mind* нужна форма -ing: *doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Deal! And then I suggest ___ a pizza as a surprise.",
       "opts": [
        {
         "t": "ordering",
         "ok": true,
         "why": "После *suggest* — -ing: *ordering*."
        },
        {
         "t": "to order",
         "why": "После *suggest* to не ставят — частая ошибка! Нужно *ordering*."
        },
        {
         "t": "order",
         "why": "После *suggest* нужна форма -ing: *ordering*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great idea! I'm looking forward to ___ Mum's face!",
       "opts": [
        {
         "t": "seeing",
         "ok": true,
         "why": "*to* в look forward to — предлог, после него -ing: *seeing*."
        },
        {
         "t": "see",
         "why": "Здесь to — предлог, после него -ing: *seeing*."
        },
        {
         "t": "saw",
         "why": "После предлога нужна форма -ing: *seeing*."
        }
       ]
      }
     ],
     "why": "dislike hoovering, mind doing, suggest ordering, looking forward to seeing — везде -ing.",
     "retry": {
      "names": [
       "Anna",
       "Max"
      ],
      "scene": "Семья Макса переезжает в деревню. Анна расспрашивает его.",
      "lines": [
       {
        "who": 0,
        "t": "Max, is it true? Are you moving to a village?"
       },
       {
        "who": 1,
        "t": "Yes! My parents are tired of ___ in the city.",
        "opts": [
         {
          "t": "living",
          "ok": true,
          "why": "*of* — предлог, после него -ing: tired of *living*."
         },
         {
          "t": "live",
          "why": "После предлога *of* нужна форма -ing: *living*."
         },
         {
          "t": "to live",
          "why": "После предлога *of* to не ставят: *living*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Won't you miss ___ your friends every day?",
        "opts": [
         {
          "t": "seeing",
          "ok": true,
          "why": "После *miss* — -ing: *seeing*."
         },
         {
          "t": "to see",
          "why": "После *miss* to не ставят: *seeing*."
         },
         {
          "t": "see",
          "why": "После *miss* нужна форма -ing: *seeing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "A bit, but it's no use ___ about it. And there's a lake there!",
        "opts": [
         {
          "t": "worrying",
          "ok": true,
          "why": "После *it's no use* — -ing: *worrying*."
         },
         {
          "t": "to worry",
          "why": "После *it's no use* — только -ing: *worrying*."
         },
         {
          "t": "worry",
          "why": "После *it's no use* нужна форма -ing: *worrying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! I fancy ___ you in the summer.",
        "opts": [
         {
          "t": "visiting",
          "ok": true,
          "why": "После *fancy* — -ing: *visiting*."
         },
         {
          "t": "to visit",
          "why": "После *fancy* to не ставят: *visiting*."
         },
         {
          "t": "visit",
          "why": "После *fancy* нужна форма -ing: *visiting*."
         }
        ]
       }
      ],
      "why": "tired of living, miss seeing, no use worrying, fancy visiting — везде -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ищи глагол после «сигнала»: предлога (to, for, of), выражения (it's not worth, there's no point in). Он должен быть с -ing.",
   "items": [
    {
     "s": "I'm looking forward to see my new bedroom.",
     "bad": 4,
     "fix": [
      "seeing"
     ],
     "why": "*to* в look forward to — предлог, после него -ing: *seeing*.",
     "wrong": [
      {
       "a": [
        "saw",
        "seen"
       ],
       "why": "После предлога — форма -ing: *seeing*."
      }
     ],
     "pick": {
      "3": "*to* стоит верно: look forward *to*. Ошибка — в глаголе после него."
     },
     "retry": {
      "s": "We object to pay so much for electricity.",
      "bad": 3,
      "fix": [
       "paying"
      ],
      "why": "*to* в object to — предлог, после него -ing: *paying*.",
      "wrong": [
       {
        "a": [
         "paid"
        ],
        "why": "После предлога — форма -ing: *paying*."
       }
      ],
      "pick": {
       "2": "*to* стоит верно: object *to*. Ошибка — в глаголе после него."
      }
     }
    },
    {
     "s": "Tom apologised for break the lamp.",
     "bad": 3,
     "fix": [
      "breaking"
     ],
     "why": "*for* — предлог, после него -ing: apologised for *breaking*.",
     "wrong": [
      {
       "a": [
        "broke",
        "broken"
       ],
       "why": "После предлога — форма -ing: *breaking*."
      }
     ],
     "pick": {
      "2": "*for* стоит верно: apologise *for*. Ошибка — в глаголе после него."
     },
     "retry": {
      "s": "Have you thought of paint your room blue?",
      "bad": 4,
      "fix": [
       "painting"
      ],
      "why": "*of* — предлог, после него -ing: thought of *painting*.",
      "wrong": [
       {
        "a": [
         "painted"
        ],
        "why": "После предлога — форма -ing: *painting*."
       }
      ],
      "pick": {
       "3": "*of* стоит верно: think *of*. Ошибка — в глаголе после него."
      }
     }
    },
    {
     "s": "It's not worth fix this old TV.",
     "bad": 3,
     "fix": [
      "fixing"
     ],
     "why": "После *it's not worth* — -ing: *fixing*.",
     "wrong": [
      {
       "a": [
        "fixed"
       ],
       "why": "После *it's not worth* — форма -ing: *fixing*."
      }
     ],
     "retry": {
      "s": "There's no point in call him now — he's asleep.",
      "bad": 4,
      "fix": [
       "calling"
      ],
      "why": "После *there's no point in* — -ing: *calling*.",
      "wrong": [
       {
        "a": [
         "called"
        ],
        "why": "После предлога *in* — форма -ing: *calling*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит? Соедини",
   "hint": "Все эти выражения требуют после себя -ing. Вспомни, что значит каждое.",
   "items": [
    {
     "pairs": [
      {
       "l": "I can't help laughing.",
       "r": "Не могу не смеяться.",
       "why": "*can't help* + -ing — «не могу не…»."
      },
      {
       "l": "It's no use crying.",
       "r": "Плакать бесполезно.",
       "why": "*it's no use* + -ing — «бесполезно…»."
      },
      {
       "l": "It's not worth waiting.",
       "r": "Не стоит ждать.",
       "why": "*it's not worth* + -ing — «не стоит…»."
      },
      {
       "l": "I can't stand queuing.",
       "r": "Терпеть не могу стоять в очереди.",
       "why": "*can't stand* + -ing — «терпеть не могу…»."
      },
      {
       "l": "I have difficulty sleeping.",
       "r": "Мне трудно уснуть.",
       "why": "*have difficulty* + -ing — «мне трудно…»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "He denied breaking it.",
        "r": "Он отрицал, что сломал это.",
        "why": "*deny* + -ing — «отрицать, что…»."
       },
       {
        "l": "He admitted taking it.",
        "r": "Он признал, что взял это.",
        "why": "*admit* + -ing — «признать, что…»."
       },
       {
        "l": "We're considering moving.",
        "r": "Мы обдумываем переезд.",
        "why": "*consider* + -ing — «обдумывать…»."
       },
       {
        "l": "Do you fancy going out?",
        "r": "Не хочешь куда-нибудь сходить?",
        "why": "*fancy* + -ing — «хотеть, быть не прочь…»."
       },
       {
        "l": "I miss living by the sea.",
        "r": "Я скучаю по жизни у моря.",
        "why": "*miss* + -ing — «скучать по…»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После глаголов из памятки, выражений и любых предлогов (of, for, to в prefer … to) — -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "mind, enjoy, prefer — дальше -ing; think of, prefer … to — после предлога -ing; it's worth — -ing.",
     "rows": [
      {
       "s": "My grandparents enjoy living in the country.",
       "ok": true,
       "why": "Верно: после *enjoy* — -ing.",
       "brief": "Да: enjoy + -ing."
      },
      {
       "s": "Would you mind to turn the music down?",
       "ok": false,
       "why": "После *mind* — только -ing: Would you mind *turning* the music down?",
       "brief": "Нужно: mind turning."
      },
      {
       "s": "I prefer walking to taking the bus.",
       "ok": true,
       "why": "Верно: prefer A *to* B, после to — -ing.",
       "brief": "Да: prefer … to + -ing."
      },
      {
       "s": "We're thinking of to move to Kazan.",
       "ok": false,
       "why": "После предлога *of* — -ing: We're thinking of *moving* to Kazan.",
       "brief": "Нужно: thinking of moving."
      },
      {
       "s": "It's worth visiting the old town.",
       "ok": true,
       "why": "Верно: после *it's worth* — -ing.",
       "brief": "Да: it's worth + -ing."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "apologise for — после предлога -ing; dislike, suggest, consider — -ing; be busy — -ing.",
      "rows": [
       {
        "s": "Dad apologised for forgetting my birthday.",
        "ok": true,
        "why": "Верно: после предлога *for* — -ing.",
        "brief": "Да: for + -ing."
       },
       {
        "s": "I dislike to wait in queues.",
        "ok": false,
        "why": "После *dislike* — только -ing: I dislike *waiting* in queues.",
        "brief": "Нужно: dislike waiting."
       },
       {
        "s": "Mum suggested painting the walls yellow.",
        "ok": true,
        "why": "Верно: после *suggest* — -ing.",
        "brief": "Да: suggest + -ing."
       },
       {
        "s": "Kate is busy to do her homework.",
        "ok": false,
        "why": "После *be busy* — -ing: Kate is busy *doing* her homework.",
        "brief": "Нужно: busy doing."
       },
       {
        "s": "Have you ever considered living abroad?",
        "ok": true,
        "why": "Верно: после *consider* — -ing.",
        "brief": "Да: consider + -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Начни так, как сказано в задании. После suggest и there's no point (in) — -ing.",
   "items": [
    {
     "src": "Mum said, \"Let's paint the kitchen.\"",
     "task": "Передай её предложение. Начни с *Mum suggested…*",
     "answers": [
      "Mum suggested painting the kitchen.",
      "Mum suggested that we paint the kitchen.",
      "Mum suggested that we should paint the kitchen.",
      "Mum suggested we paint the kitchen.",
      "Mum suggested we should paint the kitchen."
     ],
     "why": "После *suggest* — -ing: Mum suggested *painting* the kitchen.",
     "wrong": [
      {
       "a": [
        "Mum suggested to paint the kitchen."
       ],
       "why": "После *suggest* to не ставят — только -ing: *painting*."
      },
      {
       "a": [
        "Mum suggested paint the kitchen."
       ],
       "why": "После *suggest* нужна форма -ing: *painting*."
      }
     ],
     "other": "Mum suggested + painting the kitchen.",
     "retry": {
      "src": "Dad said, \"Let's move to the country.\"",
      "task": "Передай его предложение. Начни с *Dad suggested…*",
      "answers": [
       "Dad suggested moving to the country.",
       "Dad suggested that we move to the country.",
       "Dad suggested that we should move to the country.",
       "Dad suggested we move to the country.",
       "Dad suggested we should move to the country."
      ],
      "why": "После *suggest* — -ing: Dad suggested *moving* to the country.",
      "wrong": [
       {
        "a": [
         "Dad suggested to move to the country."
        ],
        "why": "После *suggest* to не ставят — только -ing: *moving*."
       },
       {
        "a": [
         "Dad suggested move to the country."
        ],
        "why": "После *suggest* нужна форма -ing: *moving*."
       }
      ],
      "other": "Dad suggested + moving to the country."
     }
    },
    {
     "src": "Don't argue — it's pointless.",
     "task": "Скажи иначе. Начни с *There's no point…*",
     "answers": [
      "There's no point arguing.",
      "There's no point in arguing.",
      "There is no point arguing.",
      "There is no point in arguing."
     ],
     "why": "После *there's no point (in)* — -ing: There's no point (in) *arguing*.",
     "wrong": [
      {
       "a": [
        "There's no point to argue.",
        "There's no point in argue."
       ],
       "why": "После *there's no point (in)* — только -ing: *arguing*."
      }
     ],
     "other": "There's no point (in) + arguing.",
     "retry": {
      "src": "Don't complain — it's pointless.",
      "task": "Скажи иначе. Начни с *There's no point…*",
      "answers": [
       "There's no point complaining.",
       "There's no point in complaining.",
       "There is no point complaining.",
       "There is no point in complaining."
      ],
      "why": "После *there's no point (in)* — -ing: There's no point (in) *complaining*.",
      "wrong": [
       {
        "a": [
         "There's no point to complain.",
         "There's no point in complain."
        ],
        "why": "После *there's no point (in)* — только -ing: *complaining*."
       }
      ],
      "other": "There's no point (in) + complaining."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди фразу с ошибкой",
   "hint": "После глаголов из памятки, выражений и предлогов — -ing.",
   "items": [
    {
     "q": "Какая фраза составлена с ошибкой?",
     "why": "look forward to + -ing: look forward to *seeing* you. В остальных фразах -ing стоит верно.",
     "cards": [
      {
       "t": "look forward to see you",
       "ok": true,
       "why": "Ошибка: *to* здесь предлог, после него -ing — look forward to *seeing* you."
      },
      {
       "t": "enjoy cooking",
       "why": "Верно: enjoy + -ing."
      },
      {
       "t": "avoid doing chores",
       "why": "Верно: avoid + -ing."
      },
      {
       "t": "can't help laughing",
       "why": "Верно: can't help + -ing."
      },
      {
       "t": "it's worth trying",
       "why": "Верно: it's worth + -ing."
      }
     ],
     "retry": {
      "q": "Какая фраза составлена с ошибкой?",
      "why": "object to + -ing: object to *paying*. В остальных фразах -ing стоит верно.",
      "cards": [
       {
        "t": "object to pay",
        "ok": true,
        "why": "Ошибка: *to* здесь предлог, после него -ing — object to *paying*."
       },
       {
        "t": "apologise for being late",
        "why": "Верно: for + -ing."
       },
       {
        "t": "miss playing",
        "why": "Верно: miss + -ing."
       },
       {
        "t": "there's no point waiting",
        "why": "Верно: there's no point + -ing."
       },
       {
        "t": "practise speaking",
        "why": "Верно: practise + -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "prefer A to B: оба глагола с -ing. После предлога (to, of) — -ing.",
   "items": [
    {
     "ru": "Я больше люблю ходить пешком, чем ездить на автобусе.",
     "words": [
      "I",
      "prefer",
      "walking",
      "to",
      "taking",
      "the",
      "bus"
     ],
     "extra": [
      "than"
     ],
     "extraWhy": {
      "than": "С prefer говорят *to*, а не than."
     },
     "answer": "I prefer walking to taking the bus.",
     "why": "prefer A *to* B: I prefer walking *to* taking the bus.",
     "wrong": [
      {
       "a": "I prefer taking the bus to walking.",
       "why": "Наоборот: сначала то, что нравится больше (walking), потом *to* + то, что меньше."
      }
     ],
     "other": "Начни с I prefer walking …",
     "retry": {
      "ru": "Моя сестра больше любит читать, чем смотреть телевизор.",
      "words": [
       "My",
       "sister",
       "prefers",
       "reading",
       "to",
       "watching",
       "TV"
      ],
      "extra": [
       "than"
      ],
      "extraWhy": {
       "than": "С prefer говорят *to*, а не than."
      },
      "answer": "My sister prefers reading to watching TV.",
      "why": "prefer A *to* B: My sister prefers reading *to* watching TV.",
      "wrong": [
       {
        "a": "My sister prefers watching TV to reading.",
        "why": "Наоборот: сначала то, что нравится больше (reading), потом *to* + то, что меньше."
       }
      ],
      "other": "Начни с My sister prefers reading …"
     }
    },
    {
     "ru": "Мы с нетерпением ждём переезда в новую квартиру.",
     "words": [
      "We're",
      "looking",
      "forward",
      "to",
      "moving",
      "into",
      "our",
      "new",
      "flat"
     ],
     "extra": [
      "move"
     ],
     "extraWhy": {
      "move": "После предлога *to* нужна форма -ing: *moving*."
     },
     "answer": "We're looking forward to moving into our new flat.",
     "why": "*to* в look forward to — предлог, после него -ing: *moving*.",
     "other": "Начни с We're looking forward to …",
     "retry": {
      "ru": "Папа подумывает купить велосипед.",
      "words": [
       "Dad",
       "is",
       "thinking",
       "of",
       "buying",
       "a",
       "bike"
      ],
      "extra": [
       "buy"
      ],
      "extraWhy": {
       "buy": "После предлога *of* нужна форма -ing: *buying*."
      },
      "answer": "Dad is thinking of buying a bike.",
      "why": "*of* — предлог, после него -ing: thinking of *buying*.",
      "other": "Начни с Dad is thinking of …"
     }
    }
   ]
  }
 ]
};
