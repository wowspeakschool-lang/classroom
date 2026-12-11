/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-ing-or-to-meaning-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive vs -ing (difference in meaning)",
 "title": "try to do / try doing: try, mean, go on",
 "memo": {
  "rule": "После *try, mean, go on* можно поставить и {b:to V}, и {o:V-ing} — но смысл будет разный.",
  "table": {
   "head": [
    "",
    "+ to V",
    "+ V-ing"
   ],
   "rows": [
    [
     "*try*",
     "*стараться, пытаться*\nI tried hard {b:to open} the jar.\nЯ изо всех сил пытался открыть банку.",
     "*попробовать — вдруг поможет*\nTry {o:drinking} warm milk.\nПопробуй выпить тёплого молока."
    ],
    [
     "*mean*",
     "*собираться, хотеть*\nI meant {b:to call} you.\nЯ собирался тебе позвонить.",
     "*означать*\nA dog means {o:walking} it every day.\nСобака — значит гулять с ней каждый день."
    ],
    [
     "*go on*",
     "*потом перейти к другому*\nThen he went on {b:to talk} about sport.\nПотом он перешёл к спорту.",
     "*продолжать то же*\nShe went on {o:talking}.\nОна продолжала говорить."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I tried hard opening the jar.",
    "good": "I tried hard to open the jar.",
    "why": "Стараться изо всех сил — try to + глагол."
   },
   {
    "bad": "A dog means to walk it every day.",
    "good": "A dog means walking it every day.",
    "why": "«Означает» — mean + V-ing."
   },
   {
    "bad": "Don't stop — go on to read!",
    "good": "Don't stop — go on reading!",
    "why": "Продолжать то же самое — go on + V-ing."
   }
  ],
  "remember": "try {b:to} — стараюсь: *получится ли?* try {o:-ing} — пробую способ: *поможет ли?*",
  "note": "go on *to* V часто говорят о жизни: She started as a shop assistant and *went on to become* a famous designer. — …а потом стала известным дизайнером.",
  "examples": [
   {
    "en": "I tried to save some money, but it was really hard.",
    "ru": "Я пытался накопить денег, но это было очень трудно."
   },
   {
    "en": "If your phone is slow, try switching it off and on again.",
    "ru": "Если телефон тормозит, попробуй выключить и снова включить."
   },
   {
    "en": "Sorry, I meant to tell you about the sale.",
    "ru": "Извини, я собирался рассказать тебе о распродаже."
   },
   {
    "en": "A part-time job means having less free time.",
    "ru": "Подработка — это меньше свободного времени."
   },
   {
    "en": "After the break, the teacher went on to explain the next rule.",
    "ru": "После перемены учитель перешёл к следующему правилу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "try to — стараться (трудно). try + V-ing — попробовать способ. mean to — собираться.",
   "items": [
    {
     "q": "The jar was stuck. I tried hard ___ it, but I couldn't.",
     "opts": [
      {
       "t": "to open",
       "ok": true,
       "why": "Старался изо всех сил — tried hard *to open*."
      },
      {
       "t": "opening",
       "why": "try + V-ing — «попробовать способ». А тут усилие, которое не помогло: *to open*."
      },
      {
       "t": "open",
       "why": "После try нужно to + глагол или -ing. Здесь: *to open*."
      }
     ],
     "retry": {
      "q": "Sam tried his best ___ the exam, but he failed.",
      "opts": [
       {
        "t": "to pass",
        "ok": true,
        "why": "Старался изо всех сил — tried his best *to pass*."
       },
       {
        "t": "passing",
        "why": "try + V-ing — «попробовать способ». А тут усилие: *to pass*."
       },
       {
        "t": "pass",
        "why": "После try нужно to + глагол или -ing. Здесь: *to pass*."
       }
      ]
     }
    },
    {
     "q": "If your laptop is slow, try ___ it off and on again.",
     "opts": [
      {
       "t": "switching",
       "ok": true,
       "why": "Совет «попробуй — вдруг поможет»: try *switching*."
      },
      {
       "t": "to switch",
       "why": "try to — «стараться». А тут совет попробовать способ: *switching*."
      },
      {
       "t": "switch",
       "why": "После try нужно to + глагол или -ing. Здесь: *switching*."
      }
     ],
     "retry": {
      "q": "If you can't sleep, try ___ a warm drink before bed.",
      "opts": [
       {
        "t": "having",
        "ok": true,
        "why": "Совет «попробуй — вдруг поможет»: try *having*."
       },
       {
        "t": "to have",
        "why": "try to — «стараться». А тут совет попробовать способ: *having*."
       },
       {
        "t": "have",
        "why": "После try нужно to + глагол или -ing. Здесь: *having*."
       }
      ]
     }
    },
    {
     "q": "Sorry, I meant ___ you back, but I forgot.",
     "opts": [
      {
       "t": "to call",
       "ok": true,
       "why": "Собирался — meant *to call*."
      },
      {
       "t": "calling",
       "why": "mean + V-ing — «означать». А тут «собирался»: *to call*."
      },
      {
       "t": "call",
       "why": "После mean нужно to + глагол или -ing. Здесь: *to call*."
      }
     ],
     "retry": {
      "q": "We meant ___ early, but we overslept.",
      "opts": [
       {
        "t": "to leave",
        "ok": true,
        "why": "Собирались — meant *to leave*."
       },
       {
        "t": "leaving",
        "why": "mean + V-ing — «означать». А тут «собирались»: *to leave*."
       },
       {
        "t": "leave",
        "why": "После mean нужно to + глагол или -ing. Здесь: *to leave*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "try to — старался, но трудно. try -ing — совет попробовать. mean to — собирался. mean -ing — означает. go on -ing — продолжал.",
   "items": [
    {
     "pairs": [
      {
       "l": "I tried to fix my bike,",
       "r": "but it was too difficult for me.",
       "why": "try to — пытался, но не вышло."
      },
      {
       "l": "Try oiling the chain —",
       "r": "maybe that's the problem.",
       "why": "try + V-ing — совет попробовать способ."
      },
      {
       "l": "I meant to save money,",
       "r": "but I spent it all.",
       "why": "mean to — собирался, но не сделал."
      },
      {
       "l": "Saving money means",
       "r": "spending less on snacks.",
       "why": "mean + V-ing — означает."
      },
      {
       "l": "Jo went on talking",
       "r": "even when the teacher came in.",
       "why": "go on + V-ing — продолжала то же самое."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Dan tried to lift the sofa,",
        "r": "but it was too heavy.",
        "why": "try to — пытался, но не вышло."
       },
       {
        "l": "Try asking Dad —",
        "r": "he might know the answer.",
        "why": "try + V-ing — совет попробовать способ."
       },
       {
        "l": "I meant to buy Mum a card,",
        "r": "but I forgot.",
        "why": "mean to — собирался, но не сделал."
       },
       {
        "l": "A part-time job means",
        "r": "having less free time.",
        "why": "mean + V-ing — означает."
       },
       {
        "l": "After the song, the singer went on",
        "r": "to tell a funny story.",
        "why": "go on to — перешёл к другому."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "Стараться — try *to* V; попробовать способ — try V-ing. Означать — mean V-ing. Продолжать — go on V-ing; перейти к другому — go on *to* V.",
   "items": [
    {
     "q": "Ann is trying ___ (concentrate), so please be quiet.",
     "answers": [
      "to concentrate"
     ],
     "why": "Старается — trying *to concentrate*.",
     "wrong": [
      {
       "a": [
        "concentrating"
       ],
       "why": "try + V-ing — «попробовать способ». Анна старается сосредоточиться: *to concentrate*."
      },
      {
       "a": [
        "concentrate"
       ],
       "why": "Нужно to + глагол: *to concentrate*."
      }
     ],
     "other": "Стараться — to + глагол.",
     "retry": {
      "q": "I'm trying ___ (save) for a new laptop, but it's hard.",
      "answers": [
       "to save"
      ],
      "why": "Стараюсь, но трудно, — trying *to save*.",
      "wrong": [
       {
        "a": [
         "saving"
        ],
        "why": "try + V-ing — «попробовать способ». Тут усилие: *to save*."
       },
       {
        "a": [
         "save"
        ],
        "why": "Нужно to + глагол: *to save*."
       }
      ],
      "other": "Стараться — to + глагол."
     }
    },
    {
     "q": "Why don't you try ___ (add) some lemon? It might taste better.",
     "answers": [
      "adding"
     ],
     "why": "Совет попробовать способ — try *adding*.",
     "wrong": [
      {
       "a": [
        "to add"
       ],
       "why": "try to — «стараться». А тут совет «попробуй, вдруг вкуснее»: *adding*."
      },
      {
       "a": [
        "add"
       ],
       "why": "Нужна форма -ing: *adding*."
      }
     ],
     "other": "Попробовать способ — V-ing.",
     "retry": {
      "q": "Try ___ (put) your coins in a jar — then you won't spend them.",
      "answers": [
       "putting"
      ],
      "why": "Совет попробовать способ — try *putting*.",
      "wrong": [
       {
        "a": [
         "to put"
        ],
        "why": "try to — «стараться». А тут совет «попробуй, вдруг поможет»: *putting*."
       },
       {
        "a": [
         "puting",
         "put"
        ],
        "why": "Нужна форма -ing: *putting* (в ней две t)."
       }
      ],
      "other": "Попробовать способ — V-ing."
     }
    },
    {
     "q": "Getting a dog means ___ (walk) it twice a day.",
     "answers": [
      "walking"
     ],
     "why": "Означает — means *walking*.",
     "wrong": [
      {
       "a": [
        "to walk"
       ],
       "why": "mean + to V — «собираться». А тут «собака — это значит гулять»: *walking*."
      },
      {
       "a": [
        "walk"
       ],
       "why": "Нужна форма -ing: *walking*."
      }
     ],
     "other": "Означать — V-ing.",
     "retry": {
      "q": "Going to university in London will mean ___ (live) away from home.",
      "answers": [
       "living"
      ],
      "why": "Означает — mean *living*.",
      "wrong": [
       {
        "a": [
         "to live"
        ],
        "why": "mean + to V — «собираться». А тут «это будет значить жить вдали от дома»: *living*."
       },
       {
        "a": [
         "liveing",
         "live"
        ],
        "why": "Нужна форма -ing: *living* (e выпадает)."
       }
      ],
      "other": "Означать — V-ing."
     }
    },
    {
     "q": "Don't stop! Go on ___ (play) — it sounds great!",
     "answers": [
      "playing"
     ],
     "why": "Продолжай то же — go on *playing*.",
     "wrong": [
      {
       "a": [
        "to play"
       ],
       "why": "go on to — «перейти к другому». А тут «продолжай играть»: *playing*."
      },
      {
       "a": [
        "play"
       ],
       "why": "Нужна форма -ing: *playing*."
      }
     ],
     "other": "Продолжать — V-ing.",
     "retry": {
      "q": "After the break, the teacher went on ___ (explain) the next rule.",
      "answers": [
       "to explain"
      ],
      "why": "Перешёл к другому — went on *to explain*.",
      "wrong": [
       {
        "a": [
         "explaining"
        ],
        "why": "go on + V-ing — «продолжал то же». А учитель перешёл к новому правилу: *to explain*."
       },
       {
        "a": [
         "explain"
        ],
        "why": "Нужно to + глагол: *to explain*."
       }
      ],
      "other": "Перейти к другому — to + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как накопить?",
   "hint": "try to — стараться; try V-ing — попробовать способ. mean to — собираться; mean V-ing — означать. go on V-ing — продолжать; go on to V — потом перейти к другому.",
   "items": [
    {
     "names": [
      "Kate",
      "Mum"
     ],
     "scene": "Кейт копит на новый телефон, но ничего не выходит.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, I tried really hard ___ money this month, but I've spent everything again!",
       "opts": [
        {
         "t": "to save",
         "ok": true,
         "why": "Старалась изо всех сил — tried hard *to save*."
        },
        {
         "t": "saving",
         "why": "try + V-ing — «попробовать способ». Кейт старалась изо всех сил: *to save*."
        },
        {
         "t": "save",
         "why": "Нужно to + глагол: *to save*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Why don't you try ___ a list of everything you buy?",
       "opts": [
        {
         "t": "keeping",
         "ok": true,
         "why": "Совет попробовать способ — try *keeping*."
        },
        {
         "t": "to keep",
         "why": "try to — «стараться». Мама советует попробовать способ: *keeping*."
        },
        {
         "t": "keep",
         "why": "Нужна форма -ing: *keeping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. But that means ___ every receipt!",
       "opts": [
        {
         "t": "keeping",
         "ok": true,
         "why": "Означает — means *keeping*."
        },
        {
         "t": "to keep",
         "why": "mean + to V — «собираться». А тут «это значит хранить чеки»: *keeping*."
        },
        {
         "t": "keep",
         "why": "Нужна форма -ing: *keeping*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Exactly. Start today and go on ___ it every day. You'll see where your money goes.",
       "opts": [
        {
         "t": "doing",
         "ok": true,
         "why": "Продолжай то же — go on *doing*."
        },
        {
         "t": "to do",
         "why": "go on to — «перейти к другому». А тут «продолжай вести список»: *doing*."
        },
        {
         "t": "do",
         "why": "Нужна форма -ing: *doing*."
        }
       ]
      }
     ],
     "why": "Старалась — tried *to save*; попробуй способ — try *keeping*; означает — means *keeping*; продолжай — go on *doing*.",
     "retry": {
      "names": [
       "Jack",
       "Coach"
      ],
      "scene": "Джек пропустил тренировку по футболу.",
      "lines": [
       {
        "who": 0,
        "t": "Sorry, Coach. I meant ___ to training yesterday, but I was ill.",
        "opts": [
         {
          "t": "to come",
          "ok": true,
          "why": "Собирался — meant *to come*."
         },
         {
          "t": "coming",
          "why": "mean + V-ing — «означать». А Джек собирался прийти: *to come*."
         },
         {
          "t": "come",
          "why": "Нужно to + глагол: *to come*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, but being in the team means ___ every week, Jack.",
        "opts": [
         {
          "t": "training",
          "ok": true,
          "why": "Означает — means *training*."
         },
         {
          "t": "to train",
          "why": "mean + to V — «собираться». А тут «быть в команде — значит тренироваться»: *training*."
         },
         {
          "t": "train",
          "why": "Нужна форма -ing: *training*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I know. My knee still hurts a bit, though."
       },
       {
        "who": 1,
        "t": "Try ___ some ice on it after training. Now, first we'll practise passing, and then we'll go on to practise shooting.",
        "opts": [
         {
          "t": "putting",
          "ok": true,
          "why": "Совет попробовать способ — try *putting*."
         },
         {
          "t": "to put",
          "why": "try to — «стараться». Тренер советует попробовать способ: *putting*."
         },
         {
          "t": "put",
          "why": "Нужна форма -ing: *putting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! I tried ___ ten goals in a row last week and scored eight!",
        "opts": [
         {
          "t": "to score",
          "ok": true,
          "why": "Старался — tried *to score*: хотел забить десять, забил восемь."
         },
         {
          "t": "scoring",
          "why": "try + V-ing — «попробовать способ». А Джек старался забить: *to score*."
         },
         {
          "t": "score",
          "why": "Нужно to + глагол: *to score*."
         }
        ]
       }
      ],
      "why": "Собирался — meant *to come*; означает — means *training*; попробуй способ — try *putting*; потом перейдём — go on *to practise*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to V или V-ing?",
   "hint": "to V: стараться, собираться, перейти к другому. V-ing: попробовать способ, означать, продолжать то же.",
   "items": [
    {
     "cols": [
      "+ to V",
      "+ V-ing"
     ],
     "why": "try / mean / go on + to V — стараться / собираться / перейти к другому. + V-ing — попробовать / означать / продолжать.",
     "cards": [
      {
       "t": "try: пытался открыть, но не смог",
       "c": 0,
       "why": "Усилие — try *to* open."
      },
      {
       "t": "try: попробуй добавить соль — вдруг вкуснее",
       "c": 1,
       "why": "Попробовать способ — try add*ing*."
      },
      {
       "t": "mean: собирался позвонить",
       "c": 0,
       "why": "Собираться — mean *to* call."
      },
      {
       "t": "mean: работа — значит вставать рано",
       "c": 1,
       "why": "Означать — mean gett*ing* up."
      },
      {
       "t": "go on: потом перешёл к другой теме",
       "c": 0,
       "why": "Перейти к другому — go on *to* talk about."
      },
      {
       "t": "go on: продолжал говорить",
       "c": 1,
       "why": "Продолжать то же — go on talk*ing*."
      }
     ],
     "retry": {
      "cols": [
       "+ to V",
       "+ V-ing"
      ],
      "why": "try / mean / go on + to V — стараться / собираться / перейти к другому. + V-ing — попробовать / означать / продолжать.",
      "cards": [
       {
        "t": "try: изо всех сил старалась не смеяться",
        "c": 0,
        "why": "Усилие — try *not to* laugh."
       },
       {
        "t": "try: попробуй выключить и включить",
        "c": 1,
        "why": "Попробовать способ — try switch*ing*."
       },
       {
        "t": "mean: хотели уйти пораньше",
        "c": 0,
        "why": "Собираться — mean *to* leave."
       },
       {
        "t": "mean: переезд — значит новая школа",
        "c": 1,
        "why": "Означать — mean chang*ing* schools."
       },
       {
        "t": "go on: потом стала знаменитой",
        "c": 0,
        "why": "Перейти к новому — went on *to* become famous."
       },
       {
        "t": "go on: продолжали играть под дождём",
        "c": 1,
        "why": "Продолжать то же — go on play*ing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Совет «попробуй» — Try + V-ing. «Собирался» — meant to V. «Не переставал» — went on V-ing.",
   "items": [
    {
     "src": "My advice: drink some water. It might help your headache.",
     "task": "Используй try: Try …",
     "answers": [
      "Try drinking some water.",
      "Try drinking some water. It might help your headache."
     ],
     "why": "Совет попробовать способ — *Try drinking*.",
     "wrong": [
      {
       "a": [
        "Try to drink some water.",
        "Try to drink some water. It might help your headache."
       ],
       "why": "try to — «постарайся», как будто это трудно. Совет «попробуй» — *Try drinking*."
      }
     ],
     "other": "Схема: Try + V-ing …",
     "retry": {
      "src": "My advice: go to bed earlier. It might help.",
      "task": "Используй try: Try …",
      "answers": [
       "Try going to bed earlier.",
       "Try going to bed earlier. It might help."
      ],
      "why": "Совет попробовать способ — *Try going*.",
      "wrong": [
       {
        "a": [
         "Try to go to bed earlier.",
         "Try to go to bed earlier. It might help."
        ],
        "why": "try to — «постарайся», как будто это трудно. Совет «попробуй» — *Try going*."
       }
      ],
      "other": "Схема: Try + V-ing …"
     }
    },
    {
     "src": "I wanted to phone you, but I didn't.",
     "task": "Используй mean: I meant …",
     "answers": [
      "I meant to phone you.",
      "I meant to phone you, but I didn't."
     ],
     "why": "Собирался, но не сделал — *meant to phone*.",
     "wrong": [
      {
       "a": [
        "I meant phoning you.",
        "I meant phoning you, but I didn't."
       ],
       "why": "mean + V-ing — «означать». Собирался — *meant to phone*."
      }
     ],
     "other": "Схема: I meant to + глагол …",
     "retry": {
      "src": "We wanted to visit Gran, but we didn't have time.",
      "task": "Используй mean: We meant …",
      "answers": [
       "We meant to visit Gran.",
       "We meant to visit Gran, but we didn't have time."
      ],
      "why": "Собирались, но не сделали — *meant to visit*.",
      "wrong": [
       {
        "a": [
         "We meant visiting Gran.",
         "We meant visiting Gran, but we didn't have time."
        ],
        "why": "mean + V-ing — «означать». Собирались — *meant to visit*."
       }
      ],
      "other": "Схема: We meant to + глагол …"
     }
    },
    {
     "src": "Lucy didn't stop dancing.",
     "task": "Используй go on: Lucy went on …",
     "answers": [
      "Lucy went on dancing."
     ],
     "why": "Продолжала то же — *went on dancing*.",
     "wrong": [
      {
       "a": [
        "Lucy went on to dance."
       ],
       "why": "go on to — «потом перешла к другому». А Люси просто не останавливалась: *dancing*."
      }
     ],
     "other": "Схема: Lucy went on + V-ing.",
     "retry": {
      "src": "The boys didn't stop playing football in the rain.",
      "task": "Используй go on: The boys went on …",
      "answers": [
       "The boys went on playing football in the rain."
      ],
      "why": "Продолжали то же — *went on playing*.",
      "wrong": [
       {
        "a": [
         "The boys went on to play football in the rain."
        ],
        "why": "go on to — «потом перешли к другому». А мальчики просто не останавливались: *playing*."
       }
      ],
      "other": "Схема: The boys went on + V-ing …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Попробуй вот так!",
   "hint": "Отмечай только try + V-ing — «попробовать способ». try (hard) to V — «стараться», его не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы после try, которые значат «попробовать способ — вдруг поможет».",
     "text": "Ben's laptop was very slow. He tried to fix it himself, but he couldn't. His sister said, \"Try restarting it.\" Then Dad said, \"Try deleting some old games.\" Ben tried hard to understand the instructions, and in the end he tried asking his friend for help.",
     "ok": [
      18,
      24,
      41
     ],
     "notes": {
      "8": "tried *to fix* — пытался починить, но не смог. Это усилие, не способ.",
      "32": "tried hard *to understand* — старался понять. Это усилие, не способ."
     },
     "why": "Способы попробовать: try *restarting*, try *deleting*, tried *asking*. А *tried to fix*, *tried hard to understand* — «пытался, старался».",
     "retry": {
      "task": "Нажми на все глаголы после try, которые значат «попробовать способ — вдруг поможет».",
      "text": "Meg wanted to bake a cake. She tried to follow the recipe, but the cake was too dry. Gran said, \"Try adding more milk.\" Her brother said, \"Try baking it for less time.\" Meg tried hard to remember everything, and next time she tried using a smaller tin.",
      "ok": [
       21,
       28,
       44
      ],
      "notes": {
       "9": "tried *to follow* — пыталась следовать рецепту. Это усилие, не способ.",
       "37": "tried hard *to remember* — старалась запомнить. Это усилие, не способ.",
       "3": "wanted *to bake* — это не try, тут просто «хотела испечь»."
      },
      "why": "Способы попробовать: try *adding*, try *baking*, tried *using*. А *tried to follow*, *tried hard to remember* — «пыталась, старалась»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Стараться — try to V; совет «попробуй» — try V-ing; означать — mean V-ing; продолжать — go on V-ing.",
   "items": [
    {
     "s": "I tried hard open the window, but it was stuck.",
     "bad": 3,
     "fix": [
      "to open"
     ],
     "why": "Старался изо всех сил — tried hard *to open*.",
     "wrong": [
      {
       "a": [
        "opening"
       ],
       "why": "try + V-ing — «попробовать способ». А тут усилие, которое не помогло: *to open*."
      }
     ],
     "pick": {
      "1": "*tried hard* стоит правильно — ошибка в форме глагола после него.",
      "9": "*stuck* стоит правильно."
     },
     "retry": {
      "s": "She tried her best win the race.",
      "bad": 4,
      "fix": [
       "to win"
      ],
      "why": "Старалась изо всех сил — tried her best *to win*.",
      "wrong": [
       {
        "a": [
         "winning"
        ],
        "why": "try + V-ing — «попробовать способ». А тут усилие: *to win*."
       }
      ],
      "pick": {
       "1": "*tried her best* стоит правильно — ошибка в форме глагола.",
       "6": "*race* стоит правильно."
      }
     }
    },
    {
     "s": "If you feel tired, try go to bed earlier.",
     "bad": 5,
     "fix": [
      "going"
     ],
     "why": "Совет попробовать способ — try *going*.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "try to — «постарайся», как будто это трудно. Совет «попробуй» — *going*."
      }
     ],
     "pick": {
      "4": "*try* стоит правильно — ошибка в форме глагола после него.",
      "3": "*tired* стоит правильно."
     },
     "retry": {
      "s": "If your plant is dying, try give it more water.",
      "bad": 6,
      "fix": [
       "giving"
      ],
      "why": "Совет попробовать способ — try *giving*.",
      "wrong": [
       {
        "a": [
         "to give"
        ],
        "why": "try to — «постарайся», как будто это трудно. Совет «попробуй» — *giving*."
       }
      ],
      "pick": {
       "5": "*try* стоит правильно — ошибка в форме глагола после него.",
       "4": "*dying* стоит правильно."
      }
     }
    },
    {
     "s": "Having a puppy means get up early every day.",
     "bad": 4,
     "fix": [
      "getting"
     ],
     "why": "Означает — means *getting*.",
     "wrong": [
      {
       "a": [
        "to get"
       ],
       "why": "mean + to V — «собираться». А тут «щенок — это значит вставать рано»: *getting*."
      }
     ],
     "pick": {
      "3": "*means* стоит правильно — ошибка в форме глагола после него.",
      "0": "*Having a puppy* стоит правильно: -ing в начале предложения."
     },
     "retry": {
      "s": "Don't stop now — go on tell your story!",
      "bad": 6,
      "fix": [
       "telling"
      ],
      "why": "Продолжай то же — go on *telling*.",
      "wrong": [
       {
        "a": [
         "to tell"
        ],
        "why": "go on to — «перейти к другому». А тут «продолжай рассказывать»: *telling*."
       }
      ],
      "pick": {
       "1": "*Don't stop* стоит правильно.",
       "8": "*story* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как всё было?",
   "hint": "meant to — собирался (но не сделал). try V-ing — совет попробовать. went on V-ing — продолжали то же; went on to V — потом перешли к другому.",
   "items": [
    {
     "q": "*Ben:* «Last week I meant to start saving, but I bought a new game instead. Then Mum said, \"Try putting £5 in a jar every week.\" Saving for a bike means buying fewer sweets, but it's OK!» Верно ли это?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*meant to start* — собирался, но не начал. *Try putting* — мамин совет. *means buying fewer sweets* — придётся покупать меньше сладкого.",
     "rows": [
      {
       "s": "Ben started saving last week.",
       "ok": false,
       "why": "I *meant to* start saving, but I bought a game — собирался, но не начал.",
       "brief": "meant to — только собирался."
      },
      {
       "s": "Ben bought a new game last week.",
       "ok": true,
       "why": "I bought a new game instead — купил игру.",
       "brief": "Да, купил."
      },
      {
       "s": "Mum suggested a way to save money.",
       "ok": true,
       "why": "*Try putting* £5 in a jar — совет попробовать способ.",
       "brief": "try + -ing — совет."
      },
      {
       "s": "Saving for a bike means buying more sweets.",
       "ok": false,
       "why": "means buying *fewer* sweets — меньше сладкого, а не больше.",
       "brief": "fewer — меньше."
      }
     ],
     "retry": {
      "q": "*Jo:* «At the school concert Amy sang two songs. People went on clapping for five minutes! Then she went on to play the piano. I meant to film it, but my phone was dead.» Верно ли это?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*went on clapping* — долго хлопали. *went on to play* — потом перешла к пианино. *meant to film* — собиралась, но не сняла.",
      "rows": [
       {
        "s": "People clapped for a long time.",
        "ok": true,
        "why": "went on *clapping* for five minutes — хлопали и хлопали.",
        "brief": "Да, долго."
       },
       {
        "s": "Amy sang a third song after the clapping.",
        "ok": false,
        "why": "she went on *to play the piano* — потом перешла к пианино, а не пела.",
        "brief": "Перешла к пианино."
       },
       {
        "s": "Amy played the piano.",
        "ok": true,
        "why": "went on *to play* the piano — потом сыграла на пианино.",
        "brief": "Да, сыграла."
       },
       {
        "s": "Jo filmed the concert.",
        "ok": false,
        "why": "I *meant to* film it, but my phone was dead — собиралась, но не сняла.",
        "brief": "meant to — не сняла."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Собирался — meant *to* V. Совет «попробуй» — Try + V-ing.",
   "items": [
    {
     "ru": "Я собирался тебе позвонить, но забыл.",
     "words": [
      "I",
      "meant",
      "to",
      "call",
      "you,",
      "but",
      "I",
      "forgot"
     ],
     "extra": [
      "calling"
     ],
     "extraWhy": {
      "calling": "mean + V-ing — «означать». Собирался — *to call*."
     },
     "answer": "I meant to call you, but I forgot.",
     "why": "Собирался — meant *to call*.",
     "other": "Начни с I meant …",
     "retry": {
      "ru": "Мы собирались прийти пораньше.",
      "words": [
       "We",
       "meant",
       "to",
       "come",
       "early"
      ],
      "extra": [
       "coming"
      ],
      "extraWhy": {
       "coming": "mean + V-ing — «означать». Собирались — *to come*."
      },
      "answer": "We meant to come early.",
      "why": "Собирались — meant *to come*.",
      "other": "Начни с We meant …"
     }
    },
    {
     "ru": "Попробуй выключить его и снова включить.",
     "words": [
      "Try",
      "switching",
      "it",
      "off",
      "and",
      "on",
      "again"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "try to — «постарайся». Совет «попробуй» — Try *switching*, без to."
     },
     "answer": "Try switching it off and on again.",
     "why": "Совет попробовать способ — Try *switching*.",
     "other": "Начни с Try …",
     "retry": {
      "ru": "Попробуй спросить учителя.",
      "words": [
       "Try",
       "asking",
       "the",
       "teacher"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "try to — «постарайся». Совет «попробуй» — Try *asking*, без to."
      },
      "answer": "Try asking the teacher.",
      "why": "Совет попробовать способ — Try *asking*.",
      "other": "Начни с Try …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "try V-ing — попробовать способ; try to V — стараться. go on V-ing — продолжать; go on to V — потом перейти к другому.",
   "items": [
    {
     "q": "В четырёх фразах try значит «попробовать способ». В одной — «стараться изо всех сил». Найди её.",
     "why": "*I tried hard to stay awake* — «изо всех сил старался не уснуть»: try to V. В остальных try + V-ing — совет попробовать.",
     "cards": [
      {
       "t": "I tried hard to stay awake.",
       "ok": true,
       "why": "Лишнее: try to — старался изо всех сил."
      },
      {
       "t": "Try adding some salt.",
       "why": "Подходит: попробуй добавить соль."
      },
      {
       "t": "Try asking Dad.",
       "why": "Подходит: попробуй спросить папу."
      },
      {
       "t": "Try drinking some water.",
       "why": "Подходит: попробуй выпить воды."
      },
      {
       "t": "Try restarting your phone.",
       "why": "Подходит: попробуй перезагрузить телефон."
      }
     ],
     "retry": {
      "q": "В четырёх фразах go on значит «продолжать то же». В одной — «потом перейти к другому». Найди её.",
      "why": "*She went on to become a writer* — «потом стала писательницей»: go on to V. В остальных go on + V-ing — продолжали то же.",
      "cards": [
       {
        "t": "She went on to become a writer.",
        "ok": true,
        "why": "Лишнее: go on to — потом перешла к новому."
       },
       {
        "t": "He went on talking.",
        "why": "Подходит: продолжал говорить."
       },
       {
        "t": "They went on playing.",
        "why": "Подходит: продолжали играть."
       },
       {
        "t": "We went on walking.",
        "why": "Подходит: продолжали идти."
       },
       {
        "t": "She went on reading.",
        "why": "Подходит: продолжала читать."
       }
      ]
     }
    }
   ]
  }
 ]
};
