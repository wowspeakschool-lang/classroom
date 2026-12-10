/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-will-hopes",
 "grade": 7,
 "group": "10+",
 "module": "Module 5 · What the future holds",
 "topic": "Future Simple (will)",
 "title": "will: надежды, страхи, помощь и то, что случится само",
 "memo": {
  "rule": "*will* + глагол нужен, когда мы *надеемся* или *боимся*, *предлагаем помощь*, говорим, каким что-то *будет*, — и когда что-то *случится само*, от нас это не зависит.",
  "table": {
   "head": [
    "",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{g:Надежда}",
     "надеюсь, что…",
     "I {g:hope} you{b:'ll} get better soon.\nНадеюсь, ты скоро поправишься."
    ],
    [
     "{r:Страх}",
     "боюсь, что…",
     "I'm {r:afraid} we{b:'ll} be late.\nБоюсь, мы опоздаем."
    ],
    [
     "{o:Помощь}",
     "давай я…",
     "Your bag looks heavy. I{b:'ll} carry it.\nСумка тяжёлая. Давай я понесу."
    ],
    [
     "{p:Оценка}",
     "каким что-то будет",
     "It{b:'ll} be a great party!\nБудет классная вечеринка!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Случится само — от нас не зависит",
    "head": [
     "Сигналы",
     "Пример"
    ],
    "rows": [
     [
      "{p:soon, tonight, tomorrow}",
      "It {b:will} be dark {p:soon}.\nСкоро стемнеет."
     ],
     [
      "{p:next week / month / year}",
      "I{b:'ll} *be* 13 {p:next year}.\nВ следующем году мне будет 13."
     ],
     [
      "{p:in a week / in a month}",
      "The holidays {b:will} start {p:in a week}.\nКаникулы начнутся через неделю."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My cousin will 14 next week.",
    "good": "My cousin will be 14 next week.",
    "why": "Возраст — с *be*: «будет 14» = will *be* 14."
   },
   {
    "bad": "Don't worry, I help you.",
    "good": "Don't worry, I'll help you.",
    "why": "Предлагаем помощь — *I'll*."
   },
   {
    "bad": "I'm afraid we will to be late.",
    "good": "I'm afraid we will be late.",
    "why": "После *will* — без to."
   }
  ],
  "remember": "Надеюсь ({g:I hope}), боюсь ({r:I'm afraid}), «давай я помогу», «будет весело», «мне будет 13» — всё это {b:will} + глагол без to.",
  "note": "После *I hope* можно сказать и без will: I hope you get better soon. Это тоже верно, но в этом уроке тренируем will.",
  "examples": [
   {
    "en": "I hope you'll like my present.",
    "ru": "Надеюсь, тебе понравится мой подарок."
   },
   {
    "en": "I'm afraid we'll miss the bus.",
    "ru": "Боюсь, мы опоздаем на автобус."
   },
   {
    "en": "Don't worry, I'll help you.",
    "ru": "Не волнуйся, я тебе помогу."
   },
   {
    "en": "My sister will be ten in May.",
    "ru": "В мае моей сестре будет десять."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Зачем здесь will?",
   "hint": "Надежда и страх — I hope, I'm afraid. Помощь — «давай я сделаю». Само случится — то, на что мы не влияем: возраст, время года, темнота, восход солнца.",
   "items": [
    {
     "cols": [
      "Надеюсь / боюсь",
      "Предлагаю помощь",
      "Случится само"
     ],
     "why": "I hope / I'm afraid — надежда или страх. «Давай я…» — помощь. Возраст, время года, темнота, восход — случится само.",
     "cards": [
      {
       "t": "I hope you'll like my present.",
       "c": 0,
       "why": "*I hope* — «надеюсь»."
      },
      {
       "t": "I'm afraid we'll be late.",
       "c": 0,
       "why": "*I'm afraid* — «боюсь, что»."
      },
      {
       "t": "Your bag looks heavy. I'll carry it.",
       "c": 1,
       "why": "«Давай я понесу» — предлагаем помощь."
      },
      {
       "t": "Don't worry, I'll help you with your homework.",
       "c": 1,
       "why": "«Я тебе помогу» — предлагаем помощь."
      },
      {
       "t": "My sister will be ten in May.",
       "c": 2,
       "why": "Возраст от нас не зависит — в мае ей будет десять в любом случае."
      },
      {
       "t": "It will be winter soon.",
       "c": 2,
       "why": "Зима наступит сама — от нас это не зависит."
      }
     ],
     "retry": {
      "cols": [
       "Надеюсь / боюсь",
       "Предлагаю помощь",
       "Случится само"
      ],
      "why": "I hope / I'm afraid — надежда или страх. «Давай я…» — помощь. Возраст, время года, темнота, восход — случится само.",
      "cards": [
       {
        "t": "I hope it'll be sunny on Saturday.",
        "c": 0,
        "why": "*I hope* — «надеюсь»."
       },
       {
        "t": "I'm afraid the shop will be closed.",
        "c": 0,
        "why": "*I'm afraid* — «боюсь, что»."
       },
       {
        "t": "You look tired. I'll make you some tea.",
        "c": 1,
        "why": "«Давай я сделаю тебе чаю» — предлагаем помощь."
       },
       {
        "t": "I'll lend you my bike.",
        "c": 1,
        "why": "«Я одолжу тебе велосипед» — предлагаем помощь."
       },
       {
        "t": "I'll be 13 next month.",
        "c": 2,
        "why": "Возраст от нас не зависит — в следующем месяце будет 13 в любом случае."
       },
       {
        "t": "The sun will rise at six tomorrow.",
        "c": 2,
        "why": "Солнце взойдёт само — от нас это не зависит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "*will* одинаково для всех, после него — глагол без to, без -s и без -ing. Возраст — *will be*.",
   "items": [
    {
     "q": "I hope you ___ a great time in London!",
     "opts": [
      {
       "t": "will have",
       "ok": true,
       "why": "Надежда: I hope + *will have*."
      },
      {
       "t": "will to have",
       "why": "После *will* — глагол *без to*. Правильно: will have."
      },
      {
       "t": "will having",
       "why": "После *will* глагол без -ing: will have."
      }
     ],
     "retry": {
      "q": "I hope it ___ sunny tomorrow.",
      "opts": [
       {
        "t": "will be",
        "ok": true,
        "why": "Надежда: I hope + *will be*."
       },
       {
        "t": "will to be",
        "why": "После *will* — глагол *без to*. Правильно: will be."
       },
       {
        "t": "will is",
        "why": "После *will* — простая форма *be*, а не is."
       }
      ]
     }
    },
    {
     "q": "Next year my brother ___ 16.",
     "opts": [
      {
       "t": "will be",
       "ok": true,
       "why": "Возраст в будущем — *will be* 16: от нас это не зависит."
      },
      {
       "t": "will is",
       "why": "После *will* — простая форма *be*, а не is: will be 16."
      },
      {
       "t": "wills be",
       "why": "*will* не меняется: I will, he will, my brother will."
      }
     ],
     "retry": {
      "q": "My grandad ___ 70 next month.",
      "opts": [
       {
        "t": "will be",
        "ok": true,
        "why": "Возраст в будущем — *will be* 70: от нас это не зависит."
       },
       {
        "t": "will is",
        "why": "После *will* — простая форма *be*, а не is: will be 70."
       },
       {
        "t": "wills be",
        "why": "*will* не меняется: I will, he will, my grandad will."
       }
      ]
     }
    },
    {
     "q": "Your phone's battery is dead? ___ you mine.",
     "opts": [
      {
       "t": "I'll lend",
       "ok": true,
       "why": "Предлагаем помощь прямо сейчас — *I'll lend*."
      },
      {
       "t": "I lend",
       "why": "*I lend* — «я (обычно) одалживаю». Предлагаем помощь — *I'll lend*."
      },
      {
       "t": "I will to lend",
       "why": "После *will* — глагол *без to*. Правильно: I'll lend."
      }
     ],
     "retry": {
      "q": "You can't find your pen? ___ you one.",
      "opts": [
       {
        "t": "I'll give",
        "ok": true,
        "why": "Предлагаем помощь прямо сейчас — *I'll give*."
       },
       {
        "t": "I give",
        "why": "*I give* — «я (обычно) даю». Предлагаем помощь — *I'll give*."
       },
       {
        "t": "I will to give",
        "why": "После *will* — глагол *без to*. Правильно: I'll give."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Переезд",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Надеюсь, боюсь, «давай я помогу», «мне будет…», «будет здорово» — *will* + глагол без to, -s и -ing.",
   "items": [
    {
     "names": [
      "Nick",
      "Sophie"
     ],
     "scene": "Софи завтра переезжает в другой город. Ник пришёл попрощаться.",
     "lines": [
      {
       "who": 0,
       "t": "So you're moving to Manchester tomorrow?"
      },
      {
       "who": 1,
       "t": "Yes, and I'm a bit scared. I'm afraid I ___ lonely there.",
       "opts": [
        {
         "t": "will be",
         "ok": true,
         "why": "Страх: I'm afraid + *will be*."
        },
        {
         "t": "will to be",
         "why": "После *will* — глагол *без to*. Правильно: will be."
        },
        {
         "t": "will am",
         "why": "После *will* — простая форма *be*, а не am."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry! I hope you ___ lots of new friends.",
       "opts": [
        {
         "t": "will make",
         "ok": true,
         "why": "Надежда: I hope + *will make*."
        },
        {
         "t": "will making",
         "why": "После *will* глагол без -ing: will make."
        },
        {
         "t": "wills make",
         "why": "*will* не меняется: I will, you will."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks. But I've got so many boxes to carry!"
      },
      {
       "who": 0,
       "t": "No problem. ___ you.",
       "opts": [
        {
         "t": "I'll help",
         "ok": true,
         "why": "Ник предлагает помощь — *I'll help*."
        },
        {
         "t": "I help",
         "why": "*I help* — «я (обычно) помогаю». Предлагаем помощь — *I'll help*."
        },
        {
         "t": "I will helps",
         "why": "После *will* глагол без -s: I'll help."
        }
       ]
      },
      {
       "who": 1,
       "t": "You're the best! Oh, and in two weeks I ___ thirteen!",
       "opts": [
        {
         "t": "will be",
         "ok": true,
         "why": "Возраст в будущем — *will be*: от нас это не зависит."
        },
        {
         "t": "will",
         "why": "Пропущено *be*: возраст — will *be* thirteen."
        },
        {
         "t": "be",
         "why": "Без *will* нет будущего: will be thirteen."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! It ___ your first birthday in Manchester!",
       "opts": [
        {
         "t": "will be",
         "ok": true,
         "why": "Говорим, каким будет праздник, — *will be*."
        },
        {
         "t": "will to be",
         "why": "После *will* — глагол *без to*. Правильно: will be."
        },
        {
         "t": "will is",
         "why": "После *will* — простая форма *be*, а не is."
        }
       ]
      }
     ],
     "why": "Надежда (I hope), страх (I'm afraid), помощь (I'll help), возраст (will be 13), «каким будет» (It will be…) — везде *will* + глагол.",
     "retry": {
      "names": [
       "Emma",
       "Dan"
      ],
      "scene": "Завтра школьный концерт. Дэн будет петь и очень волнуется.",
      "lines": [
       {
        "who": 1,
        "t": "The concert is tomorrow, and I'm really nervous. I'm afraid I ___ the words of my song!",
        "opts": [
         {
          "t": "will forget",
          "ok": true,
          "why": "Страх: I'm afraid + *will forget*."
         },
         {
          "t": "will forgets",
          "why": "После *will* глагол без -s: will forget."
         },
         {
          "t": "will to forget",
          "why": "После *will* — глагол *без to*. Правильно: will forget."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry! I hope everything ___ well.",
        "opts": [
         {
          "t": "will go",
          "ok": true,
          "why": "Надежда: I hope + *will go*."
         },
         {
          "t": "will goes",
          "why": "После *will* глагол без -s: will go."
         },
         {
          "t": "will going",
          "why": "После *will* глагол без -ing: will go."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my guitar is so old…"
       },
       {
        "who": 0,
        "t": "___ you mine. It's new!",
        "opts": [
         {
          "t": "I'll lend",
          "ok": true,
          "why": "Эмма предлагает помощь — *I'll lend*."
         },
         {
          "t": "I lend",
          "why": "*I lend* — «я (обычно) одалживаю». Предлагаем помощь — *I'll lend*."
         },
         {
          "t": "I will lending",
          "why": "После *will* глагол без -ing: I'll lend."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks! Mum says the hall ___ full of people.",
        "opts": [
         {
          "t": "will be",
          "ok": true,
          "why": "Говорим, каким будет зал завтра, — *will be*."
         },
         {
          "t": "will is",
          "why": "После *will* — простая форма *be*, а не is."
         },
         {
          "t": "be",
          "why": "Без *will* нет будущего: will be."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! It ___ an amazing evening!",
        "opts": [
         {
          "t": "will be",
          "ok": true,
          "why": "Говорим, каким будет вечер, — *will be*."
         },
         {
          "t": "will to be",
          "why": "После *will* — глагол *без to*. Правильно: will be."
         },
         {
          "t": "was",
          "why": "*was* — «был», это прошлое. Концерт завтра: *will be*."
         }
        ]
       }
      ],
      "why": "Страх (I'm afraid), надежда (I hope), помощь (I'll lend), «каким будет» (It will be…) — везде *will* + глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши will + глагол",
   "say": "Впиши будущее время глагола из скобок. Можно полностью (will) или коротко ('ll).",
   "hint": "*will* / *'ll* + глагол без to и без -s. Возраст, время года — *will be*.",
   "items": [
    {
     "q": "I'm afraid the concert tickets ___ (be) very expensive next summer.",
     "answers": [
      "will be",
      "'ll be"
     ],
     "why": "Страх о будущем (I'm afraid, next summer) — *will be*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*are* — «стоят сейчас». А речь о следующем лете: *will be*."
      },
      {
       "a": [
        "will is"
       ],
       "why": "После *will* — простая форма *be*, а не is."
      },
      {
       "a": [
        "will to be"
       ],
       "why": "После *will* — глагол *без to*."
      }
     ],
     "other": "Впиши will (или 'll) и глагол из скобок.",
     "retry": {
      "q": "I'm afraid it ___ (snow) tomorrow, so we can't go cycling.",
      "answers": [
       "will snow",
       "'ll snow"
      ],
      "why": "Страх о будущем (I'm afraid, tomorrow) — *will snow*.",
      "wrong": [
       {
        "a": [
         "snows"
        ],
        "why": "*snows* — «идёт (обычно)». А речь о завтра: *will snow*."
       },
       {
        "a": [
         "will snows",
         "'ll snows"
        ],
        "why": "После *will* глагол без -s: will snow."
       },
       {
        "a": [
         "will to snow"
        ],
        "why": "После *will* — глагол *без to*."
       }
      ],
      "other": "Впиши will (или 'll) и глагол из скобок."
     }
    },
    {
     "q": "My little brother ___ (be) five next month.",
     "answers": [
      "will be",
      "'ll be"
     ],
     "why": "Возраст в будущем — *will be*: от нас это не зависит.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "Пропущено *be*: возраст — will *be* five."
      },
      {
       "a": [
        "will is"
       ],
       "why": "После *will* — простая форма *be*, а не is."
      },
      {
       "a": [
        "be"
       ],
       "why": "Без *will* нет будущего: will be."
      }
     ],
     "other": "Впиши will (или 'll) и глагол из скобок.",
     "retry": {
      "q": "It's November now. It ___ (be) winter soon.",
      "answers": [
       "will be",
       "'ll be"
      ],
      "why": "Зима наступит сама (soon) — *will be*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — сейчас. А зима ещё впереди (soon): *will be*."
       },
       {
        "a": [
         "will is"
        ],
        "why": "После *will* — простая форма *be*, а не is."
       },
       {
        "a": [
         "be"
        ],
        "why": "Без *will* нет будущего: will be."
       }
      ],
      "other": "Впиши will (или 'll) и глагол из скобок."
     }
    },
    {
     "q": "You look tired. I ___ (make) you a cup of tea.",
     "answers": [
      "will make",
      "'ll make"
     ],
     "why": "Предлагаем помощь — *I'll make*.",
     "wrong": [
      {
       "a": [
        "make"
       ],
       "why": "*I make* — «я (обычно) делаю». Предлагаем помощь — *I'll make*."
      },
      {
       "a": [
        "am making",
        "'m making"
       ],
       "why": "*I'm making* — «делаю сейчас, в процессе». А мы только предлагаем: *I'll make*."
      },
      {
       "a": [
        "will to make"
       ],
       "why": "После *will* — глагол *без to*."
      }
     ],
     "other": "Впиши will (или 'll) и глагол из скобок.",
     "retry": {
      "q": "That box looks heavy. I ___ (carry) it for you.",
      "answers": [
       "will carry",
       "'ll carry"
      ],
      "why": "Предлагаем помощь — *I'll carry*.",
      "wrong": [
       {
        "a": [
         "carry"
        ],
        "why": "*I carry* — «я (обычно) ношу». Предлагаем помощь — *I'll carry*."
       },
       {
        "a": [
         "am carrying",
         "'m carrying"
        ],
        "why": "*I'm carrying* — «несу сейчас, в процессе». А мы только предлагаем: *I'll carry*."
       },
       {
        "a": [
         "will to carry"
        ],
        "why": "После *will* — глагол *без to*."
       }
      ],
      "other": "Впиши will (или 'll) и глагол из скобок."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Скоро праздник!",
   "hint": "Будущее показывают слова «завтра», «сегодня вечером», «скоро», «в следующем…». Прошлое (last year, yesterday) — не нажимай.",
   "items": [
    {
     "task": "Нажми на все слова, которые показывают, что речь о будущем. В сочетании вроде next year нажимай на next.",
     "text": "My cousin Kate will be 14 tomorrow. Her party will start at six tonight. I hope it'll be fun! I'm afraid it'll get dark soon, so Dad will drive us home. Last year Kate had her party in a café, but next year she'll have it at home.",
     "ok": [
      6,
      13,
      24,
      41
     ],
     "why": "Сигналы будущего: *tomorrow* (завтра), *tonight* (сегодня вечером), *soon* (скоро), *next year* (в следующем году). А *last year* — «в прошлом году», это прошлое.",
     "notes": {
      "31": "*last year* — «в прошлом году»: это прошлое, а не будущее."
     },
     "retry": {
      "task": "Нажми на все слова, которые показывают, что речь о будущем. В сочетании вроде next month нажимай на next.",
      "text": "The summer holidays will start soon. My sister will be 12 next month. Yesterday we bought her a present, and I hope she'll like it! I'm afraid it will rain tomorrow, so the party will be at home. Mum says it will be a long party, and we'll go to bed late tomorrow!",
      "ok": [
       5,
       11,
       30,
       52
      ],
      "why": "Сигналы будущего: *soon* (скоро), *next month* (в следующем месяце), *tomorrow* (завтра) — он встречается дважды. А *yesterday* — «вчера», это прошлое.",
      "notes": {
       "13": "*yesterday* — «вчера»: это прошлое, а не будущее."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Что будет?",
   "hint": "Возраст и то, что случится само, — *will be*. Надежда — *I hope* + will.",
   "items": [
    {
     "src": "Tom is 11 now. (next year)",
     "task": "Скажи о будущем с will. Используй слова из скобок.",
     "answers": [
      "Tom will be 12 next year.",
      "He will be 12 next year.",
      "Tom'll be 12 next year.",
      "He'll be 12 next year.",
      "Next year Tom will be 12.",
      "Next year he will be 12.",
      "Next year he'll be 12.",
      "Tom will be twelve next year.",
      "He'll be twelve next year.",
      "Tom will be 12 years old next year.",
      "He'll be 12 years old next year.",
      "He will be 12 years old next year.",
      "Next year Tom will be 12 years old.",
      "Next year Tom will be twelve.",
      "Tom will be twelve years old next year.",
      "Next year Tom will be twelve years old.",
      "Next year Tom'll be 12.",
      "Tom'll be 12 years old next year.",
      "Next year Tom'll be 12 years old.",
      "Tom'll be twelve next year.",
      "Next year Tom'll be twelve.",
      "Tom'll be twelve years old next year.",
      "Next year Tom'll be twelve years old.",
      "Next year he will be 12 years old.",
      "He will be twelve next year.",
      "Next year he will be twelve.",
      "He will be twelve years old next year.",
      "Next year he will be twelve years old.",
      "Next year he'll be 12 years old.",
      "Next year he'll be twelve.",
      "He'll be twelve years old next year.",
      "Next year he'll be twelve years old."
     ],
     "why": "Возраст в будущем — *will be* 12.",
     "wrong": [
      {
       "a": [
        "Tom will 12 next year.",
        "He will 12 next year.",
        "He'll 12 next year."
       ],
       "why": "Пропущено *be*: возраст — will *be* 12."
      },
      {
       "a": [
        "Tom will be 11 next year.",
        "He will be 11 next year.",
        "He'll be 11 next year."
       ],
       "why": "Сейчас Тому 11, значит, в следующем году будет 12."
      },
      {
       "a": [
        "Tom is 12 next year.",
        "He is 12 next year.",
        "He's 12 next year."
       ],
       "why": "Так тоже иногда говорят, но здесь тренируем will: Tom *will be* 12 next year."
      }
     ],
     "other": "Начни с Tom will be…",
     "retry": {
      "src": "My sister is 6 now. (next month)",
      "task": "Скажи о будущем с will. Используй слова из скобок.",
      "answers": [
       "My sister will be 7 next month.",
       "She will be 7 next month.",
       "She'll be 7 next month.",
       "Next month my sister will be 7.",
       "Next month she will be 7.",
       "Next month she'll be 7.",
       "My sister will be seven next month.",
       "She'll be seven next month.",
       "My sister will be 7 years old next month.",
       "She'll be 7 years old next month.",
       "She will be 7 years old next month.",
       "Next month My sister will be 7.",
       "Next month My sister will be 7 years old.",
       "Next month My sister will be seven.",
       "My sister will be seven years old next month.",
       "Next month My sister will be seven years old.",
       "Next month she will be 7 years old.",
       "She will be seven next month.",
       "Next month she will be seven.",
       "She will be seven years old next month.",
       "Next month she will be seven years old.",
       "Next month she'll be 7 years old.",
       "Next month she'll be seven.",
       "She'll be seven years old next month.",
       "Next month she'll be seven years old."
      ],
      "why": "Возраст в будущем — *will be* 7.",
      "wrong": [
       {
        "a": [
         "My sister will 7 next month.",
         "She will 7 next month.",
         "She'll 7 next month."
        ],
        "why": "Пропущено *be*: возраст — will *be* 7."
       },
       {
        "a": [
         "My sister will be 6 next month.",
         "She will be 6 next month.",
         "She'll be 6 next month."
        ],
        "why": "Сейчас ей 6, значит, через месяц будет 7."
       },
       {
        "a": [
         "My sister is 7 next month.",
         "She is 7 next month.",
         "She's 7 next month."
        ],
        "why": "Так тоже иногда говорят, но здесь тренируем will: She *will be* 7 next month."
       }
      ],
      "other": "Начни с My sister will be…"
     }
    },
    {
     "src": "It's the end of August now. (autumn / soon)",
     "task": "Скажи о будущем с will. Используй слова из скобок.",
     "answers": [
      "It will be autumn soon.",
      "It'll be autumn soon.",
      "Soon it will be autumn.",
      "Soon it'll be autumn.",
      "Autumn will come soon.",
      "Autumn will be here soon.",
      "Autumn will start soon."
     ],
     "why": "Осень наступит сама — *It will be* autumn soon.",
     "wrong": [
      {
       "a": [
        "It is autumn soon.",
        "It's autumn soon."
       ],
       "why": "*is* — сейчас. Осень ещё впереди: It *will be* autumn soon."
      },
      {
       "a": [
        "It will autumn soon.",
        "It'll autumn soon."
       ],
       "why": "Пропущено *be*: It will *be* autumn soon."
      }
     ],
     "other": "Начни с It will be…",
     "retry": {
      "src": "It's 8 pm, and the sun is going down. (dark / soon)",
      "task": "Скажи о будущем с will. Используй слова из скобок.",
      "answers": [
       "It will be dark soon.",
       "It'll be dark soon.",
       "Soon it will be dark.",
       "Soon it'll be dark.",
       "It will get dark soon.",
       "It'll get dark soon."
      ],
      "why": "Стемнеет само — *It will be* dark soon.",
      "wrong": [
       {
        "a": [
         "It is dark soon.",
         "It's dark soon."
        ],
        "why": "*is* — сейчас. Темнота ещё впереди: It *will be* dark soon."
       },
       {
        "a": [
         "It will dark soon.",
         "It'll dark soon."
        ],
        "why": "Пропущено *be*: It will *be* dark soon."
       }
      ],
      "other": "Начни с It will be…"
     }
    },
    {
     "src": "Your friend has got a cold. (I / hope / you / get better / soon)",
     "task": "Скажи о будущем с will. Используй слова из скобок.",
     "answers": [
      "I hope you'll get better soon.",
      "I hope you will get better soon.",
      "I hope you get better soon."
     ],
     "why": "Надежда: *I hope* + you'll get better.",
     "wrong": [
      {
       "a": [
        "I hope you will to get better soon.",
        "I hope you'll to get better soon."
       ],
       "why": "После *will* — глагол *без to*."
      },
      {
       "a": [
        "I hope you will gets better soon.",
        "I hope you'll gets better soon."
       ],
       "why": "После *will* глагол без -s: will get."
      }
     ],
     "other": "Начни с I hope you'll…",
     "retry": {
      "src": "Your class has a football match tomorrow. (I / hope / we / win)",
      "task": "Скажи о будущем с will. Используй слова из скобок.",
      "answers": [
       "I hope we'll win.",
       "I hope we will win.",
       "I hope we win."
      ],
      "why": "Надежда: *I hope* + we'll win.",
      "wrong": [
       {
        "a": [
         "I hope we will to win.",
         "I hope we'll to win."
        ],
        "why": "После *will* — глагол *без to*."
       },
       {
        "a": [
         "I hope we will winning.",
         "I hope we'll winning."
        ],
        "why": "После *will* глагол без -ing: will win."
       }
      ],
      "other": "Начни с I hope we'll…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери ответ",
   "say": "Соедини ситуацию и подходящую реплику.",
   "hint": "Друг болеет — надеемся. Опаздываем — боимся. Кому-то тяжело — предлагаем помощь. Возраст — will be.",
   "items": [
    {
     "pairs": [
      {
       "l": "Your friend is ill.",
       "r": "I hope you'll get better soon.",
       "why": "Желаем выздоровления — надежда: I hope + will."
      },
      {
       "l": "Your gran's bag is very heavy.",
       "r": "I'll carry it for you.",
       "why": "Предлагаем помощь — I'll + глагол."
      },
      {
       "l": "It's 8:58, and the bus leaves at 9.",
       "r": "I'm afraid we'll miss it.",
       "why": "Боимся опоздать — I'm afraid + will."
      },
      {
       "l": "Your cousin is 12 now.",
       "r": "She'll be 13 next year.",
       "why": "Возраст в будущем — will be."
      },
      {
       "l": "We've got music, games and pizza for Saturday!",
       "r": "It'll be a great party!",
       "why": "Говорим, каким будет праздник, — It'll be…"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Your brother has got a test tomorrow.",
        "r": "I hope he'll pass it.",
        "why": "Желаем удачи — надежда: I hope + will."
       },
       {
        "l": "Mum is very tired after work.",
        "r": "I'll make dinner tonight.",
        "why": "Предлагаем помощь — I'll + глагол."
       },
       {
        "l": "The film starts at 7, and it's 6:55 now.",
        "r": "I'm afraid we'll be late.",
        "why": "Боимся опоздать — I'm afraid + will."
       },
       {
        "l": "It's 31 August today.",
        "r": "School will start tomorrow.",
        "why": "Учебный год начнётся сам — от нас это не зависит: will start."
       },
       {
        "l": "Look, the hotel has got a pool and a beach!",
        "r": "It'll be a fantastic holiday!",
        "why": "Говорим, каким будет отдых, — It'll be…"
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
   "hint": "Возраст — will *be*. Предлагаем помощь — *I'll*. После will — глагол без -s и -ing.",
   "items": [
    {
     "s": "My cousin will 14 next week.",
     "bad": 3,
     "fix": [
      "be 14",
      "be fourteen"
     ],
     "why": "Возраст — с *be*: will *be 14*.",
     "wrong": [
      {
       "a": [
        "is 14"
       ],
       "why": "После *will* — простая форма *be*, а не is: will be 14."
      }
     ],
     "retry": {
      "s": "Our dog will 3 in June.",
      "bad": 3,
      "fix": [
       "be 3",
       "be three"
      ],
      "why": "Возраст — с *be*: will *be 3*.",
      "wrong": [
       {
        "a": [
         "is 3"
        ],
        "why": "После *will* — простая форма *be*, а не is: will be 3."
       }
      ]
     }
    },
    {
     "s": "Don't worry, I help you with your project.",
     "bad": 3,
     "fix": [
      "will help",
      "'ll help"
     ],
     "why": "Предлагаем помощь — *I'll help* (I will help).",
     "wrong": [
      {
       "a": [
        "am helping",
        "'m helping"
       ],
       "why": "*I'm helping* — «помогаю сейчас, в процессе». А мы предлагаем помощь: *I'll help*."
      }
     ],
     "retry": {
      "s": "You look hungry. I make you a sandwich.",
      "bad": 4,
      "fix": [
       "will make",
       "'ll make"
      ],
      "why": "Предлагаем помощь — *I'll make* (I will make).",
      "wrong": [
       {
        "a": [
         "am making",
         "'m making"
        ],
        "why": "*I'm making* — «делаю сейчас, в процессе». А мы предлагаем: *I'll make*."
       }
      ]
     }
    },
    {
     "s": "I'm afraid we will missing the bus.",
     "bad": 4,
     "fix": [
      "miss"
     ],
     "why": "После *will* глагол без -ing: will *miss*.",
     "wrong": [
      {
       "a": [
        "will miss"
       ],
       "why": "*will* уже есть в предложении — исправь только слово с ошибкой. Нужно miss."
      }
     ],
     "retry": {
      "s": "I hope you will enjoys the film.",
      "bad": 4,
      "fix": [
       "enjoy"
      ],
      "why": "После *will* глагол без -s: will *enjoy*.",
      "wrong": [
       {
        "a": [
         "will enjoy"
        ],
        "why": "*will* уже есть в предложении — исправь только слово с ошибкой. Нужно enjoy."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь: есть ли will, есть ли be в возрасте, нет ли после will to, -s или -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I hope you'll have a great time at the party.",
       "ok": true,
       "why": "Всё верно: надежда — I hope + *'ll have*.",
       "brief": "I hope + will."
      },
      {
       "s": "Don't worry, I'll help you.",
       "ok": true,
       "why": "Всё верно: предлагаем помощь — *I'll help*.",
       "brief": "Помощь — I'll."
      },
      {
       "s": "My cousin will 14 next week.",
       "ok": false,
       "why": "Пропущено *be*: My cousin *will be* 14 next week.",
       "brief": "Возраст — will be."
      },
      {
       "s": "I'm afraid we will to miss the train.",
       "ok": false,
       "why": "После will не нужно to: we *will miss* the train.",
       "brief": "Без to: will miss."
      },
      {
       "s": "It will be spring soon.",
       "ok": true,
       "why": "Всё верно: весна наступит сама — *will be*.",
       "brief": "Случится само — will."
      }
     ],
     "why": "Надежда, страх, помощь, возраст, то, что случится само, — will + глагол без to, -s и -ing; возраст — will be.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I'm afraid it'll be cold tomorrow.",
        "ok": true,
        "why": "Всё верно: страх — I'm afraid + *'ll be*.",
        "brief": "I'm afraid + will."
       },
       {
        "s": "Your bag looks heavy. I'll carry it.",
        "ok": true,
        "why": "Всё верно: предлагаем помощь — *I'll carry*.",
        "brief": "Помощь — I'll."
       },
       {
        "s": "Grandma will 80 in May.",
        "ok": false,
        "why": "Пропущено *be*: Grandma *will be* 80 in May.",
        "brief": "Возраст — will be."
       },
       {
        "s": "I hope she will likes my present.",
        "ok": false,
        "why": "После will глагол без -s: she *will like*.",
        "brief": "Без -s: will like."
       },
       {
        "s": "The holidays will start next week.",
        "ok": true,
        "why": "Всё верно: каникулы начнутся сами — *will start*.",
        "brief": "Случится само — will."
       }
      ],
      "why": "Надежда, страх, помощь, возраст, то, что случится само, — will + глагол без to, -s и -ing; возраст — will be."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "«Случится само» — то, на что мы не влияем: возраст, время года, темнота. «Помощь» — то, что я сам решаю сделать для другого.",
   "items": [
    {
     "q": "Три предложения — о том, что случится само, от нас не зависит. А одно — нет. Найди его.",
     "cards": [
      {
       "t": "I'll carry your bag for you.",
       "ok": true,
       "why": "Это предложение помощи: человек сам решает понести сумку. От него это зависит."
      },
      {
       "t": "It will be dark soon.",
       "why": "Темнота наступит сама — от нас не зависит."
      },
      {
       "t": "My brother will be ten in March.",
       "why": "Возраст от нас не зависит."
      },
      {
       "t": "Summer will come soon.",
       "why": "Лето наступит само — от нас не зависит."
      }
     ],
     "why": "Три предложения — о том, что произойдёт само. Лишнее — предложение помощи.",
     "retry": {
      "q": "Три предложения — предложения помощи. А одно — нет. Найди его.",
      "cards": [
       {
        "t": "I'll be 12 next month.",
        "ok": true,
        "why": "Это не помощь, а возраст: в следующем месяце будет 12 — это случится само."
       },
       {
        "t": "I'll open the door for you.",
        "why": "«Давай я открою тебе дверь» — помощь."
       },
       {
        "t": "I'll help you with your bags.",
        "why": "«Давай я помогу с сумками» — помощь."
       },
       {
        "t": "Don't worry, I'll lend you some money.",
        "why": "«Я одолжу тебе денег» — помощь."
       }
      ],
      "why": "Три предложения — помощь (I'll + глагол). Лишнее — о возрасте, это случится само."
     }
    },
    {
     "q": "Три предложения построены верно, а в одном — ошибка. Найди его.",
     "cards": [
      {
       "t": "I hope you will to come.",
       "ok": true,
       "why": "Ошибка: после will не нужно to. Правильно: I hope you will come."
      },
      {
       "t": "I hope you'll like it.",
       "why": "Верно: I hope + 'll + глагол."
      },
      {
       "t": "I'm afraid it'll be cold.",
       "why": "Верно: I'm afraid + 'll be."
      },
      {
       "t": "I'm afraid we'll be late.",
       "why": "Верно: I'm afraid + 'll be."
      }
     ],
     "why": "После will — глагол без to, без -s и без -ing.",
     "retry": {
      "q": "Три предложения построены верно, а в одном — ошибка. Найди его.",
      "cards": [
       {
        "t": "I'm afraid he will forgets.",
        "ok": true,
        "why": "Ошибка: после will глагол без -s. Правильно: I'm afraid he will forget."
       },
       {
        "t": "I hope it'll be sunny.",
        "why": "Верно: I hope + 'll be."
       },
       {
        "t": "I hope they'll win.",
        "why": "Верно: I hope + 'll + глагол."
       },
       {
        "t": "I'm afraid the shop will be closed.",
        "why": "Верно: I'm afraid + will be."
       }
      ],
      "why": "После will — глагол без to, без -s и без -ing."
     }
    }
   ]
  }
 ]
};
