/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-continuous",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: как долго и что видно",
 "video": "10+/10+/Present Perfect Continuous + eco-helping activities/Webinar 10+ 02.10 Present Perfect Cont+eco helping activities.mp4",
 "memo": {
  "rule": "Present Perfect Continuous ({g:have / has} {b:been} V{o:‑ing}) нужен, когда важно, *как долго* идёт действие (началось в прошлом и идёт до сих пор), или когда сейчас видны *следы* долгого действия.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*как долго*",
     "началось раньше, идёт сейчас:\n{p:for} + сколько\n{p:since} + с какого момента",
     "I{g:'ve} {b:been} learn{o:ing} karate {p:for} three years.\nЯ занимаюсь карате уже три года.\nKate{g:'s} {b:been} wait{o:ing} {p:since} five.\nКейт ждёт с пяти."
    ],
    [
     "*вопрос*",
     "{p:How long} + have / has … been V‑ing?",
     "{p:How long} {g:have} you {b:been} play{o:ing} chess?\nСколько ты уже играешь в шахматы?"
    ],
    [
     "*следы*",
     "сейчас видно ← долго что-то делал (может, уже закончил)",
     "Your eyes are red. {g:Have} you {b:been} cry{o:ing}?\nУ тебя красные глаза. Ты плакала?"
    ]
   ]
  },
  "tables": [
   {
    "title": "for или since?",
    "head": [
     "",
     "Что после",
     "Пример"
    ],
    "rows": [
     [
      "{p:for}",
      "*сколько* времени: срок",
      "for ten minutes, for a month,\nfor ages\nдесять минут, месяц, целую вечность"
     ],
     [
      "{p:since}",
      "*с какого* момента: начало",
      "since Monday, since 2023,\nsince I was six\nс понедельника, с 2023 года, с шести лет"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am learning English since I was seven.",
    "good": "I have been learning English since I was seven.",
    "why": "С since / for — не am / is / are, а *have been* + V‑ing."
   },
   {
    "bad": "She's been chatting online since an hour.",
    "good": "She's been chatting online for an hour.",
    "why": "Срок (an hour) — *for*; since — только с начала: since six o'clock."
   },
   {
    "bad": "How long do you play the guitar?",
    "good": "How long have you been playing the guitar?",
    "why": "How long + *have / has* … *been* + V‑ing?"
   }
  ],
  "remember": "По-русски — настоящее время («жду уже час», «занимаюсь с сентября»), а по-английски — {g:have / has} {b:been} + V{o:‑ing}.",
  "note": "Следы: красные глаза, грязные руки, запыхался — это видно сейчас, а само действие могло уже закончиться: You're out of breath. Have you been running?",
  "examples": [
   {
    "en": "Max and I have been playing in the same band for two years.",
    "ru": "Мы с Максом уже два года играем в одной группе."
   },
   {
    "en": "My sister has been doing gymnastics since she was five.",
    "ru": "Моя сестра занимается гимнастикой с пяти лет."
   },
   {
    "en": "How long have you been waiting for the bus?",
    "ru": "Сколько ты уже ждёшь автобус?"
   },
   {
    "en": "Your hands are dirty. Have you been working in the garden?",
    "ru": "У тебя грязные руки. Ты работал в саду?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Началось в прошлом и идёт до сих пор (for / since) — have / has been + V-ing.",
   "items": [
    {
     "q": "Mia ___ the guitar for three years.",
     "opts": [
      {
       "t": "has been playing",
       "ok": true,
       "why": "Играет уже три года и до сих пор: *has been playing*."
      },
      {
       "t": "is playing",
       "why": "*is playing* — только «прямо сейчас». С for (как долго) — *has been playing*."
      },
      {
       "t": "plays",
       "why": "plays — просто «играет». «Уже три года» — *has been playing*."
      }
     ],
     "retry": {
      "q": "Where are you? We ___ for the bus for twenty minutes!",
      "opts": [
       {
        "t": "have been waiting",
        "ok": true,
        "why": "Ждём уже двадцать минут и до сих пор: *have been waiting*."
       },
       {
        "t": "are waiting",
        "why": "*are waiting* — только «прямо сейчас». С for (как долго) — *have been waiting*."
       },
       {
        "t": "wait",
        "why": "wait — просто «ждём». «Уже двадцать минут» — *have been waiting*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что случилось?",
   "say": "Соедини то, что видно сейчас, с объяснением: что человек долго делал?",
   "hint": "Видны следы долгого действия — have / has been + V-ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Your hands are black.",
       "r": "I've been fixing my bike.",
       "why": "Руки чёрные — потому что чинил велосипед."
      },
      {
       "l": "Ann's eyes are red.",
       "r": "She's been crying.",
       "why": "Глаза красные — потому что плакала."
      },
      {
       "l": "You're out of breath.",
       "r": "I've been running.",
       "why": "Запыхался — потому что бегал."
      },
      {
       "l": "The streets are wet.",
       "r": "It's been raining.",
       "why": "Улицы мокрые — потому что шёл дождь."
      },
      {
       "l": "Max looks really tired.",
       "r": "He's been studying all night.",
       "why": "Усталый вид — потому что занимался всю ночь."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There's flour on your nose.",
        "r": "I've been baking a cake.",
        "why": "Мука на носу — потому что пёк торт."
       },
       {
        "l": "Your face is red.",
        "r": "I've been sitting in the sun.",
        "why": "Лицо красное — потому что сидел на солнце."
       },
       {
        "l": "The boys are covered in mud.",
        "r": "They've been playing football.",
        "why": "Мальчики в грязи — потому что играли в футбол."
       },
       {
        "l": "Your clothes smell of smoke.",
        "r": "We've been sitting by the campfire.",
        "why": "Одежда пахнет дымом — потому что сидели у костра."
       },
       {
        "l": "Kate looks so sleepy.",
        "r": "She's been playing computer games for hours.",
        "why": "Кейт сонная — потому что часами играла в компьютерные игры."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол или for / since",
   "say": "Поставь глагол в Present Perfect Continuous или впиши for / since. Сокращения тоже засчитаем.",
   "hint": "have / has been + V-ing. for — сколько времени, since — с какого момента.",
   "items": [
    {
     "q": "I ___ (learn) Spanish since I was ten.",
     "answers": [
      "have been learning",
      "'ve been learning"
     ],
     "why": "Учу с десяти лет и до сих пор: *have been learning*.",
     "wrong": [
      {
       "a": [
        "am learning"
       ],
       "why": "С since — не am, а *have been learning*."
      },
      {
       "a": [
        "learn"
       ],
       "why": "«Учу с десяти лет» — *have been learning*."
      },
      {
       "a": [
        "has been learning"
       ],
       "why": "С I — *have*, не has."
      }
     ],
     "other": "Нужно: have been learning.",
     "retry": {
      "q": "My dad ___ (repair) the roof since lunch.",
      "answers": [
       "has been repairing",
       "'s been repairing"
      ],
      "why": "Чинит с обеда и до сих пор: *has been repairing*.",
      "wrong": [
       {
        "a": [
         "is repairing"
        ],
        "why": "С since — не is, а *has been repairing*."
       },
       {
        "a": [
         "repairs"
        ],
        "why": "«Чинит с обеда» — *has been repairing*."
       },
       {
        "a": [
         "have been repairing"
        ],
        "why": "dad — он (he) → *has*."
       }
      ],
      "other": "Нужно: has been repairing."
     }
    },
    {
     "q": "We've been chatting online ___ two hours.",
     "answers": [
      "for"
     ],
     "why": "two hours — срок (сколько) → *for*.",
     "wrong": [
      {
       "a": [
        "since"
       ],
       "why": "since — с какого момента. two hours — срок → *for*."
      }
     ],
     "other": "Нужно: for.",
     "retry": {
      "q": "She's been training ___ Monday.",
      "answers": [
       "since"
      ],
      "why": "Monday — момент начала → *since*.",
      "wrong": [
       {
        "a": [
         "for"
        ],
        "why": "for — срок (сколько). Monday — момент начала → *since*."
       }
      ],
      "other": "Нужно: since."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "for или since?",
   "say": "Разложи: что идёт после for, а что после since?",
   "hint": "for — сколько времени (срок). since — с какого момента (начало).",
   "items": [
    {
     "cols": [
      "for",
      "since"
     ],
     "cards": [
      {
       "t": "two hours",
       "c": 0,
       "why": "two hours — срок → *for*."
      },
      {
       "t": "ages",
       "c": 0,
       "why": "ages — «целую вечность», срок → *for*."
      },
      {
       "t": "a long time",
       "c": 0,
       "why": "a long time — срок → *for*."
      },
      {
       "t": "last summer",
       "c": 1,
       "why": "last summer — момент начала → *since*."
      },
      {
       "t": "I was seven",
       "c": 1,
       "why": "I was seven — момент начала → *since*."
      },
      {
       "t": "10 o'clock",
       "c": 1,
       "why": "10 o'clock — момент начала → *since*."
      }
     ],
     "why": "for two hours / ages / a long time; since last summer / I was seven / 10 o'clock.",
     "retry": {
      "cols": [
       "for",
       "since"
      ],
      "cards": [
       {
        "t": "a week",
        "c": 0,
        "why": "a week — срок → *for*."
       },
       {
        "t": "three years",
        "c": 0,
        "why": "three years — срок → *for*."
       },
       {
        "t": "twenty minutes",
        "c": 0,
        "why": "twenty minutes — срок → *for*."
       },
       {
        "t": "Monday",
        "c": 1,
        "why": "Monday — момент начала → *since*."
       },
       {
        "t": "2022",
        "c": 1,
        "why": "2022 — момент начала → *since*."
       },
       {
        "t": "breakfast",
        "c": 1,
        "why": "breakfast — момент начала → *since*."
       }
      ],
      "why": "for a week / three years / twenty minutes; since Monday / 2022 / breakfast."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что ты делал?",
   "hint": "Как долго или видны следы — have / has been + V-ing. How long have you been…? for — срок, since — начало.",
   "items": [
    {
     "names": [
      "Lily",
      "Dan"
     ],
     "scene": "Лили встречает в парке Дэна — он весь красный и запыхался.",
     "lines": [
      {
       "who": 0,
       "t": "Dan, you're all red! What ___?",
       "opts": [
        {
         "t": "have you been doing",
         "ok": true,
         "why": "Видны следы долгого действия → *have you been doing*?"
        },
        {
         "t": "are you doing",
         "why": "Дэн уже остановился, а следы видны → *have you been doing*?"
        },
        {
         "t": "have you been do",
         "why": "После been — глагол с -ing: *doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ around the park. I'm training for a race.",
       "opts": [
        {
         "t": "I've been running",
         "ok": true,
         "why": "Бегал долго, следы видны: *I've been running*."
        },
        {
         "t": "I'm running",
         "why": "Дэн уже не бежит — стоит и разговаривает. Нужно *I've been running*."
        },
        {
         "t": "I've been run",
         "why": "После been — глагол с -ing: *running*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! How long ___ for it?",
       "opts": [
        {
         "t": "have you been training",
         "ok": true,
         "why": "How long + *have you been training*?"
        },
        {
         "t": "are you training",
         "why": "How long — как долго до сих пор → *have you been training*?"
        },
        {
         "t": "you have been training",
         "why": "В вопросе have стоит перед you: *have you* been training?"
        }
       ]
      },
      {
       "who": 1,
       "t": "___ March. Do you want to join me?",
       "opts": [
        {
         "t": "Since",
         "ok": true,
         "why": "March — момент начала → *Since* March."
        },
        {
         "t": "For",
         "why": "for — срок (сколько). March — момент начала → *Since*."
        }
       ]
      }
     ],
     "why": "have you been doing, I've been running, have you been training, since March.",
     "retry": {
      "names": [
       "Ella",
       "Max"
      ],
      "scene": "Элла заходит к Максу — у него руки в синей краске.",
      "lines": [
       {
        "who": 0,
        "t": "Max, your hands are blue! ___ painting?",
        "opts": [
         {
          "t": "Have you been",
          "ok": true,
          "why": "Следы видны → *Have you been* painting?"
         },
         {
          "t": "Are you been",
          "why": "Вопрос начинается с *Have*: Have you been painting?"
         },
         {
          "t": "Has you been",
          "why": "you → *Have*, не has."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, ___ my room since this morning.",
        "opts": [
         {
          "t": "I've been decorating",
          "ok": true,
          "why": "С утра и до сих пор: *I've been decorating*."
         },
         {
          "t": "I'm decorating",
          "why": "С since — не am, а *I've been decorating*."
         },
         {
          "t": "I've been decorate",
          "why": "После been — глагол с -ing: *decorating*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! How long ___ this?",
        "opts": [
         {
          "t": "have you been planning",
          "ok": true,
          "why": "How long + *have you been planning*?"
         },
         {
          "t": "do you plan",
          "why": "How long — как долго до сих пор → *have you been planning*?"
         },
         {
          "t": "have you planning",
          "why": "Без *been* нельзя: have you *been* planning?"
         }
        ]
       },
       {
        "who": 1,
        "t": "___ ages! Come and see.",
        "opts": [
         {
          "t": "For",
          "ok": true,
          "why": "ages — срок («целую вечность») → *For* ages."
         },
         {
          "t": "Since",
          "why": "since — с какого момента. ages — срок → *For*."
         }
        ]
       }
      ],
      "why": "Have you been painting, I've been decorating, have you been planning, for ages."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Переделай предложение, как сказано. Сокращения тоже засчитаем.",
   "hint": "How long + have / has + кто + been + V-ing? for — срок, since — начало.",
   "items": [
    {
     "src": "Kate is waiting for the bus.",
     "task": "Спроси, как долго: How long …?",
     "answers": [
      "How long has Kate been waiting for the bus?"
     ],
     "why": "How long + *has Kate been waiting* for the bus?",
     "wrong": [
      {
       "a": [
        "How long is Kate waiting for the bus?"
       ],
       "why": "How long (до сих пор) — не is, а *has … been waiting*."
      },
      {
       "a": [
        "How long Kate has been waiting for the bus?"
       ],
       "why": "В вопросе has стоит перед Kate: How long *has Kate* been waiting?"
      },
      {
       "a": [
        "How long have Kate been waiting for the bus?"
       ],
       "why": "Kate — она (she) → *has*."
      }
     ],
     "other": "Нужно: How long has Kate been waiting for the bus?",
     "retry": {
      "src": "They are playing tennis.",
      "task": "Спроси, как долго: How long …?",
      "answers": [
       "How long have they been playing tennis?"
      ],
      "why": "How long + *have they been playing* tennis?",
      "wrong": [
       {
        "a": [
         "How long are they playing tennis?"
        ],
        "why": "How long (до сих пор) — не are, а *have … been playing*."
       },
       {
        "a": [
         "How long they have been playing tennis?"
        ],
        "why": "В вопросе have стоит перед they: How long *have they* been playing?"
       },
       {
        "a": [
         "How long has they been playing tennis?"
        ],
        "why": "they → *have*, не has."
       }
      ],
      "other": "Нужно: How long have they been playing tennis?"
     }
    },
    {
     "src": "I started reading this book at three o'clock. I'm still reading it.",
     "task": "Одним предложением с since: I … this book since three o'clock.",
     "answers": [
      "I have been reading this book since three o'clock.",
      "I've been reading this book since three o'clock.",
      "I have been reading this book since 3 o'clock.",
      "I've been reading this book since 3 o'clock."
     ],
     "why": "Началось в три и идёт до сих пор: *I've been reading* this book since three o'clock.",
     "wrong": [
      {
       "a": [
        "I am reading this book since three o'clock.",
        "I'm reading this book since three o'clock."
       ],
       "why": "С since — не am, а *have been reading*."
      },
      {
       "a": [
        "I have been reading this book for three o'clock.",
        "I've been reading this book for three o'clock."
       ],
       "why": "three o'clock — момент начала → *since*."
      }
     ],
     "other": "Нужно: I've been reading this book since three o'clock.",
     "retry": {
      "src": "Ben started learning to surf two years ago. He's still learning.",
      "task": "Одним предложением с for: Ben … to surf for two years.",
      "answers": [
       "Ben has been learning to surf for two years.",
       "Ben's been learning to surf for two years."
      ],
      "why": "Учится уже два года и до сих пор: *Ben has been learning* to surf for two years.",
      "wrong": [
       {
        "a": [
         "Ben is learning to surf for two years."
        ],
        "why": "С for — не is, а *has been learning*."
       },
       {
        "a": [
         "Ben has been learning to surf since two years."
        ],
        "why": "two years — срок → *for*."
       },
       {
        "a": [
         "Ben have been learning to surf for two years."
        ],
        "why": "Ben — он (he) → *has*."
       }
      ],
      "other": "Нужно: Ben has been learning to surf for two years."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "for / since, How long — have / has been + V-ing. for — срок, since — начало.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I've been waiting for you for ages!",
       "ok": true,
       "why": "Жду уже целую вечность: *have been waiting* + for ages. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "She is studying English since 2020.",
       "ok": false,
       "why": "С since — не is, а *has been studying*: She has been studying English since 2020.",
       "brief": "Нужно has been studying."
      },
      {
       "s": "Your shoes are muddy. Have you been walking in the forest?",
       "ok": true,
       "why": "Следы видны → *Have you been walking*? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "They've been chatting since two hours.",
       "ok": false,
       "why": "two hours — срок → *for*: for two hours.",
       "brief": "Нужно for."
      },
      {
       "s": "How long are you learning the piano?",
       "ok": false,
       "why": "How long + *have you been learning* the piano?",
       "brief": "Нужно have you been learning."
      }
     ],
     "why": "for ages, since 2020, for two hours; How long have you been…? — have / has been + V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "He's been playing chess since he was six.",
        "ok": true,
        "why": "С шести лет и до сих пор: *has been playing* + since. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "I am waiting here for twenty minutes.",
        "ok": false,
        "why": "С for — не am, а *have been waiting*: I've been waiting here for twenty minutes.",
        "brief": "Нужно have been waiting."
       },
       {
        "s": "You look tired. Have you been working hard?",
        "ok": true,
        "why": "Следы видны → *Have you been working*? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "We've been skateboarding for this morning.",
        "ok": false,
        "why": "this morning — момент начала → *since*: since this morning.",
        "brief": "Нужно since."
       },
       {
        "s": "How long has she been running?",
        "ok": true,
        "why": "How long + *has she been running*? Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "since he was six, for twenty minutes, since this morning; How long has she been…?"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "for — сколько времени, since — с какого момента.",
   "items": [
    {
     "s": "Max has been playing the drums since three hours.",
     "bad": 6,
     "fix": [
      "for"
     ],
     "why": "three hours — срок → *for*: for three hours.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "from здесь не говорят. Срок → *for* three hours."
      }
     ],
     "pick": {
      "3": "*has been playing* — форма верная. Ошибка в маленьком слове перед three hours."
     },
     "retry": {
      "s": "We have been waiting for the taxi for six o'clock.",
      "bad": 7,
      "fix": [
       "since"
      ],
      "why": "six o'clock — момент начала → *since*: since six o'clock.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "from здесь не говорят. С какого момента → *since* six o'clock."
       }
      ],
      "pick": {
       "3": "*have been waiting* — форма верная. Ошибка в маленьком слове перед six o'clock."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "for — сколько времени (срок). since — с какого момента (начало).",
   "items": [
    {
     "q": "Три слова подходят к *since*. Какое — нет?",
     "cards": [
      {
       "t": "two weeks",
       "ok": true,
       "why": "Лишнее: two weeks — срок, с ним *for*: for two weeks."
      },
      {
       "t": "Monday",
       "why": "Подходит: since Monday — с понедельника."
      },
      {
       "t": "2020",
       "why": "Подходит: since 2020 — с 2020 года."
      },
      {
       "t": "I was ten",
       "why": "Подходит: since I was ten — с десяти лет."
      }
     ],
     "why": "since Monday / 2020 / I was ten — с какого момента. for two weeks — срок.",
     "retry": {
      "q": "Три слова подходят к *for*. Какое — нет?",
      "cards": [
       {
        "t": "yesterday",
        "ok": true,
        "why": "Лишнее: yesterday — момент начала, с ним *since*: since yesterday."
       },
       {
        "t": "ages",
        "why": "Подходит: for ages — целую вечность."
       },
       {
        "t": "a month",
        "why": "Подходит: for a month — месяц."
       },
       {
        "t": "ten minutes",
        "why": "Подходит: for ten minutes — десять минут."
       }
      ],
      "why": "for ages / a month / ten minutes — срок. since yesterday — с какого момента."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + have / has been + V-ing + … + for / since.",
   "items": [
    {
     "ru": "Я занимаюсь скалолазанием уже два года.",
     "words": [
      "I've",
      "been",
      "doing",
      "rock",
      "climbing",
      "for",
      "two",
      "years."
     ],
     "extra": [
      "since"
     ],
     "answer": "I've been doing rock climbing for two years.",
     "why": "Два года — срок: *I've been doing* rock climbing *for* two years.",
     "extraWhy": {
      "since": "two years — срок → *for*, не since."
     },
     "other": "Начни с I've been doing …",
     "retry": {
      "ru": "Мы гуляем в парке с обеда.",
      "words": [
       "We've",
       "been",
       "walking",
       "in",
       "the",
       "park",
       "since",
       "lunch."
      ],
      "extra": [
       "for"
      ],
      "answer": "We've been walking in the park since lunch.",
      "why": "С обеда — момент начала: *We've been walking* in the park *since* lunch.",
      "extraWhy": {
       "for": "lunch — момент начала → *since*, не for."
      },
      "other": "Начни с We've been walking …"
     }
    }
   ]
  }
 ]
};
