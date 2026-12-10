/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-be-going-to",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "be going to",
 "title": "be going to: I'm going to buy it — я уже решил",
 "memo": {
  "rule": "*be going to* + глагол — «собираюсь сделать»: решение *уже принято* заранее, и сделаем мы это скоро.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*I*",
     "{b:am} going to + глагол\nкоротко {b:I'm}",
     "I{b:'m} going to buy a new phone.\nЯ собираюсь купить новый телефон."
    ],
    [
     "*he, she, it*",
     "{b:is} going to + глагол\nкоротко {b:'s}",
     "Kate{b:'s} going to join the drama club.\nКейт собирается записаться в театральный кружок."
    ],
    [
     "*you, we, they*",
     "{o:are} going to + глагол\nкоротко {o:'re}",
     "We{o:'re} going to have a party on Saturday.\nВ субботу мы устраиваем вечеринку."
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда так говорим",
    "head": [
     "Сначала решил…",
     "…потом говоришь"
    ],
    "rows": [
     [
      "I've decided to learn Spanish.\nЯ решил учить испанский.",
      "I{b:'m} {g:going to} learn Spanish.\nЯ собираюсь учить испанский."
     ],
     [
      "My parents have bought paint.\nРодители купили краску.",
      "They{o:'re} {g:going to} paint the kitchen this weekend.\nВ эти выходные они будут красить кухню."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I going to buy it.",
    "good": "I'm going to buy it.",
    "why": "Без am / is / are нельзя."
   },
   {
    "bad": "She is going to buys a dress.",
    "good": "She is going to buy a dress.",
    "why": "После to — глагол без -s."
   },
   {
    "bad": "They is going to come.",
    "good": "They are going to come.",
    "why": "you, we, they — *are*."
   }
  ],
  "remember": "Формула: {b:am} / {b:is} / {o:are} + going to + глагол. «Я уже решил, что сделаю» = I{b:'m} going to…",
  "note": "*going to* здесь — не «идти», а «собираться»: I'm going to go = я собираюсь пойти.",
  "examples": [
   {
    "en": "Look at this jacket! I've decided — I'm going to buy it.",
    "ru": "Посмотри на эту куртку! Я решил — куплю её."
   },
   {
    "en": "Kate is going to join the drama club.",
    "ru": "Кейт собирается записаться в театральный кружок."
   },
   {
    "en": "My parents are going to paint the kitchen this weekend.",
    "ru": "Родители собираются покрасить кухню в эти выходные."
   },
   {
    "en": "We're going to visit Granny on Sunday.",
    "ru": "В воскресенье мы навестим бабушку."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как сказать?",
   "hint": "{b:am} — I; {b:is} — he, she, it и один человек; {o:are} — you, we, they и несколько человек. Потом going to + глагол без -s и без -ing.",
   "items": [
    {
     "q": "Ты ещё вчера решил, что сегодня вечером уберёшь в комнате. Как сказать?",
     "opts": [
      {
       "t": "I'm going to tidy my room tonight.",
       "ok": true,
       "why": "Решение принято заранее — *I'm going to* + глагол."
      },
      {
       "t": "I going to tidy my room tonight.",
       "why": "Без am нельзя: *I'm* going to."
      },
      {
       "t": "I'm going to tidying my room tonight.",
       "why": "После going to — простой глагол: *tidy*."
      }
     ],
     "retry": {
      "q": "Твоя сестра уже решила, что купит новую куртку в субботу. Как сказать?",
      "opts": [
       {
        "t": "She's going to buy a new jacket on Saturday.",
        "ok": true,
        "why": "Решение принято заранее — *she's going to* + глагол."
       },
       {
        "t": "She are going to buy a new jacket on Saturday.",
        "why": "she — одна: *is* (she's) going to."
       },
       {
        "t": "She's going to buys a new jacket on Saturday.",
        "why": "После going to — глагол без -s: *buy*."
       }
      ]
     }
    },
    {
     "q": "My parents ___ going to visit Granny this weekend.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "*my parents* — они (they) → *are*."
      },
      {
       "t": "is",
       "why": "*is* — для одного. Родителей двое — *are*."
      },
      {
       "t": "am",
       "why": "*am* — только с I."
      }
     ],
     "retry": {
      "q": "I ___ going to learn to play the guitar.",
      "opts": [
       {
        "t": "am",
        "ok": true,
        "why": "С *I* — *am*."
       },
       {
        "t": "is",
        "why": "*is* — для he, she, it. С I — *am*."
       },
       {
        "t": "are",
        "why": "*are* — для you, we, they. С I — *am*."
       }
      ]
     }
    },
    {
     "q": "Ben is going ___ a new bike.",
     "opts": [
      {
       "t": "to buy",
       "ok": true,
       "why": "going *to* + простой глагол: going to buy."
      },
      {
       "t": "buy",
       "why": "Без to нельзя: going *to* buy."
      },
      {
       "t": "to buying",
       "why": "После going to — глагол без -ing: *to buy*."
      }
     ],
     "retry": {
      "q": "We're going ___ a picnic on Sunday.",
      "opts": [
       {
        "t": "to have",
        "ok": true,
        "why": "going *to* + простой глагол: going to have."
       },
       {
        "t": "have",
        "why": "Без to нельзя: going *to* have."
       },
       {
        "t": "to having",
        "why": "После going to — глагол без -ing: *to have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "am, is или are? Разложи по столбикам",
   "hint": "Подумай, кто это: я (I), он/она/оно (he, she, it) или они/мы/ты (they, we, you).",
   "items": [
    {
     "cols": [
      "am going to",
      "is going to",
      "are going to"
     ],
     "why": "am — только с I; is — с he, she, it (и с одним человеком: Kate, my dad); are — с you, we, they (и с несколькими: my friends, Tom and Ann).",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С I — только *am*."
      },
      {
       "t": "Kate",
       "c": 1,
       "why": "Kate — она (she) → *is*."
      },
      {
       "t": "Mr Brown",
       "c": 1,
       "why": "Mr Brown — он (he) → *is*."
      },
      {
       "t": "my cat",
       "c": 1,
       "why": "my cat — оно (it) → *is*."
      },
      {
       "t": "my friends",
       "c": 2,
       "why": "my friends — они (they) → *are*."
      },
      {
       "t": "you",
       "c": 2,
       "why": "С you — всегда *are*."
      },
      {
       "t": "Tom and I",
       "c": 2,
       "why": "Tom and I — это мы (we) → *are*."
      }
     ],
     "retry": {
      "cols": [
       "am going to",
       "is going to",
       "are going to"
      ],
      "why": "am — только с I; is — с he, she, it (и с одним человеком: Kate, my dad); are — с you, we, they (и с несколькими: my friends, Tom and Ann).",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "С I — только *am*."
       },
       {
        "t": "Dad",
        "c": 1,
        "why": "Dad — он (he) → *is*."
       },
       {
        "t": "my sister",
        "c": 1,
        "why": "my sister — она (she) → *is*."
       },
       {
        "t": "the dog",
        "c": 1,
        "why": "the dog — оно (it) → *is*."
       },
       {
        "t": "my parents",
        "c": 2,
        "why": "my parents — они (they) → *are*."
       },
       {
        "t": "we",
        "c": 2,
        "why": "С we — *are*."
       },
       {
        "t": "Emma and I",
        "c": 2,
        "why": "Emma and I — это мы (we) → *are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши be going to + глагол",
   "say": "Впиши am / is / are, going to и глагол из скобок.",
   "hint": "{b:am} — I; {b:is} — he, she, it и один человек; {o:are} — you, we, they и несколько человек. Потом going to + глагол без -s и без -ing.",
   "items": [
    {
     "q": "Kate ___ (learn) to dance — she's already found a dance school.",
     "answers": [
      "is going to learn",
      "'s going to learn"
     ],
     "why": "Решение уже принято: Kate → *is going to learn*.",
     "wrong": [
      {
       "a": [
        "going to learn"
       ],
       "why": "Без is нельзя: Kate *is* going to learn."
      },
      {
       "a": [
        "is going to learns"
       ],
       "why": "После going to — глагол без -s: *learn*."
      },
      {
       "a": [
        "are going to learn"
       ],
       "why": "Kate — она одна: *is*."
      }
     ],
     "other": "Нужно is + going to + learn.",
     "retry": {
      "q": "My brother ___ (sell) his old bike — he's already put an advert online.",
      "answers": [
       "is going to sell",
       "'s going to sell"
      ],
      "why": "Решение уже принято: my brother → *is going to sell*.",
      "wrong": [
       {
        "a": [
         "going to sell"
        ],
        "why": "Без is нельзя: My brother *is* going to sell."
       },
       {
        "a": [
         "is going to sells"
        ],
        "why": "После going to — глагол без -s: *sell*."
       },
       {
        "a": [
         "are going to sell"
        ],
        "why": "Брат один: *is*."
       }
      ],
      "other": "Нужно is + going to + sell."
     }
    },
    {
     "q": "We ___ (have) a party on Saturday. We've already invited everyone!",
     "answers": [
      "are going to have",
      "'re going to have"
     ],
     "why": "Решение уже принято: we → *are going to have*.",
     "wrong": [
      {
       "a": [
        "is going to have"
       ],
       "why": "С we — *are*."
      },
      {
       "a": [
        "are going to having"
       ],
       "why": "После going to — глагол без -ing: *have*."
      },
      {
       "a": [
        "going to have"
       ],
       "why": "Без are нельзя: we *are* going to have."
      }
     ],
     "other": "Нужно are + going to + have.",
     "retry": {
      "q": "My friends ___ (meet) at the café after school. They've already decided.",
      "answers": [
       "are going to meet"
      ],
      "why": "Решение уже принято: my friends → *are going to meet*.",
      "wrong": [
       {
        "a": [
         "is going to meet"
        ],
        "why": "Друзей несколько (they) — *are*."
       },
       {
        "a": [
         "are going to meeting"
        ],
        "why": "После going to — глагол без -ing: *meet*."
       },
       {
        "a": [
         "going to meet"
        ],
        "why": "Без are нельзя: my friends *are* going to meet."
       }
      ],
      "other": "Нужно are + going to + meet."
     }
    },
    {
     "q": "I ___ (start) a new hobby this month. I've chosen photography!",
     "answers": [
      "am going to start",
      "'m going to start"
     ],
     "why": "Решение уже принято: I → *am going to start*.",
     "wrong": [
      {
       "a": [
        "is going to start"
       ],
       "why": "С I — *am*."
      },
      {
       "a": [
        "going to start"
       ],
       "why": "Без am нельзя: I *am* going to start."
      },
      {
       "a": [
        "am going to starting"
       ],
       "why": "После going to — глагол без -ing: *start*."
      }
     ],
     "other": "Нужно am + going to + start.",
     "retry": {
      "q": "I ___ (join) the school choir. I've already talked to the music teacher.",
      "answers": [
       "am going to join",
       "'m going to join"
      ],
      "why": "Решение уже принято: I → *am going to join*.",
      "wrong": [
       {
        "a": [
         "is going to join",
         "are going to join"
        ],
        "why": "С I — *am*."
       },
       {
        "a": [
         "going to join"
        ],
        "why": "Без am нельзя: I *am* going to join."
       }
      ],
      "other": "Нужно am + going to + join."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на выходные",
   "hint": "{b:am} — I; {b:is} — he, she, it и один человек; {o:are} — you, we, they и несколько человек. Потом going to + глагол без -s и без -ing.",
   "items": [
    {
     "names": [
      "Tom",
      "Lucy"
     ],
     "scene": "Том рассказывает Люси, что он решил сделать в выходные.",
     "lines": [
      {
       "who": 1,
       "t": "Any plans for the weekend, Tom?"
      },
      {
       "who": 0,
       "t": "Yes! I've decided — ___ to paint my room.",
       "opts": [
        {
         "t": "I'm going",
         "ok": true,
         "why": "I + am → *I'm going to*."
        },
        {
         "t": "I going",
         "why": "Без am нельзя: *I'm* going to."
        },
        {
         "t": "I'm go",
         "why": "Формула — be *going* to: I'm going to paint."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! What colour?"
      },
      {
       "who": 0,
       "t": "Blue. My dad ___ going to help me.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "my dad — он (he) → *is*."
        },
        {
         "t": "are",
         "why": "*are* — для нескольких. Папа один — *is*."
        },
        {
         "t": "am",
         "why": "*am* — только с I."
        }
       ]
      },
      {
       "who": 1,
       "t": "Nice! My sister and I ___ going to bake biscuits for Granny.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "My sister and I — это мы (we) → *are*."
        },
        {
         "t": "am",
         "why": "*am* — только с одним I. My sister and I — это мы: *are*."
        },
        {
         "t": "is",
         "why": "Их двое (we) — *are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yum! Save some for me!"
      },
      {
       "who": 1,
       "t": "OK! And on Sunday we're going to ___ a film. Do you want to come?",
       "opts": [
        {
         "t": "watch",
         "ok": true,
         "why": "После going to — простой глагол: *watch*."
        },
        {
         "t": "watching",
         "why": "После going to — глагол без -ing: *watch*."
        },
        {
         "t": "watches",
         "why": "После going to — глагол без -s: *watch*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, please!"
      }
     ],
     "why": "am / is / are + going to + глагол: I'm going to paint, my dad is going to help, my sister and I are going to bake, we're going to watch.",
     "retry": {
      "names": [
       "Emma",
       "Jack"
      ],
      "scene": "Эмма рассказывает Джеку, что решила изменить в своей жизни.",
      "lines": [
       {
        "who": 1,
        "t": "You look happy, Emma!"
       },
       {
        "who": 0,
        "t": "I am! I've made some decisions. I ___ going to get up earlier every day.",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "С I — *am*."
         },
         {
          "t": "is",
          "why": "*is* — для he, she, it. С I — *am*."
         },
         {
          "t": "are",
          "why": "*are* — для you, we, they. С I — *am*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! What else?"
       },
       {
        "who": 0,
        "t": "My best friend and I ___ going to run in the park every morning.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "My best friend and I — это мы (we) → *are*."
         },
         {
          "t": "is",
          "why": "Их двое (we) — *are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great idea! I've decided — I'm going ___ you!",
        "opts": [
         {
          "t": "to join",
          "ok": true,
          "why": "going *to* + простой глагол: going to join."
         },
         {
          "t": "join",
          "why": "Без to нельзя: going *to* join."
         },
         {
          "t": "to joining",
          "why": "После going to — глагол без -ing: *to join*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Brilliant! And my mum ___ going to make healthy breakfasts for us.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "my mum — она (she) → *is*."
         },
         {
          "t": "are",
          "why": "Мама одна — *is*."
         }
        ]
       }
      ],
      "why": "am / is / are + going to + глагол: I am going to get up, my friend and I are going to run, I'm going to join, my mum is going to make."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + am / is / are + going to + глагол без -s и без -ing.",
   "items": [
    {
     "ru": "Я собираюсь купить эту куртку.",
     "words": [
      "I'm",
      "going",
      "to",
      "buy",
      "this",
      "jacket"
     ],
     "extra": [
      "buying"
     ],
     "extraWhy": {
      "buying": "После going to — глагол без -ing: *buy*."
     },
     "answer": "I'm going to buy this jacket.",
     "why": "I'm going to + buy: решение уже принято.",
     "wrong": [
      {
       "a": "I'm going this jacket to buy",
       "why": "going to + глагол стоят рядом: going to buy this jacket."
      }
     ],
     "other": "Начни с I'm going to …",
     "retry": {
      "ru": "Мы собираемся навестить бабушку в субботу.",
      "words": [
       "We're",
       "going",
       "to",
       "visit",
       "Granny",
       "on",
       "Saturday"
      ],
      "extra": [
       "visiting"
      ],
      "extraWhy": {
       "visiting": "После going to — глагол без -ing: *visit*."
      },
      "answer": "We're going to visit Granny on Saturday.",
      "alt": [
       "On Saturday we're going to visit Granny."
      ],
      "why": "We're going to + visit: решение уже принято.",
      "wrong": [
       {
        "a": "We're going Granny to visit on Saturday",
        "why": "going to + глагол стоят рядом: going to visit Granny."
       }
      ],
      "other": "Начни с We're going to …"
     }
    },
    {
     "ru": "Мой брат собирается вступить в футбольную команду.",
     "words": [
      "My",
      "brother",
      "is",
      "going",
      "to",
      "join",
      "the",
      "football",
      "team"
     ],
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "My brother — он один: *is*, не are."
     },
     "answer": "My brother is going to join the football team.",
     "why": "My brother → is going to + join.",
     "other": "Начни с My brother is going to …",
     "retry": {
      "ru": "Мои друзья собираются устроить вечеринку.",
      "words": [
       "My",
       "friends",
       "are",
       "going",
       "to",
       "have",
       "a",
       "party"
      ],
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "My friends — их несколько: *are*, не is."
      },
      "answer": "My friends are going to have a party.",
      "why": "My friends → are going to + have.",
      "other": "Начни с My friends are going to …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что они собираются сделать?",
   "hint": "Отмечай глагол, который стоит сразу после going to.",
   "items": [
    {
     "task": "Нажми на глаголы, которые стоят после going to — что собираются сделать.",
     "text": "I've made some plans for this weekend. On Saturday I'm going to clean my room. Then my best friend and I are going to make a birthday cake for my mum. On Sunday Dad is going to take us to the cinema.",
     "ok": [
      12,
      24,
      37
     ],
     "notes": {
      "10": "*going* — часть going to. Отмечай глагол после to: clean.",
      "1": "*made* — «составил» (I've made plans): это уже сделано, это не после going to.",
      "9": "*I'm* = I am — часть формулы. Отмечай глагол после going to."
     },
     "why": "После going to — глагол без -s и без -ing: clean, make, take.",
     "retry": {
      "task": "Нажми на глаголы, которые стоят после going to — что собираются сделать.",
      "text": "My family has made a big decision. We're going to move to a new flat in June! My parents are going to paint all the rooms. My little sister is going to choose the colour for her bedroom.",
      "ok": [
       10,
       22,
       32
      ],
      "notes": {
       "8": "*going* — часть going to. Отмечай глагол после to: move.",
       "3": "*made* — «приняла» (has made a decision): это уже сделано, это не после going to.",
       "7": "*We're* = we are — часть формулы. Отмечай глагол после going to."
      },
      "why": "После going to — глагол без -s и без -ing: move, paint, choose."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи через be going to",
   "hint": "«Решил сделать» → am / is / are + going to + глагол. Кто решил — тот и в начале.",
   "items": [
    {
     "src": "I've decided to learn Spanish.",
     "task": "Скажи то же через *be going to*: начни с I'm going to…",
     "answers": [
      "I'm going to learn Spanish.",
      "I am going to learn Spanish."
     ],
     "why": "Решение уже принято: I'm going to + learn.",
     "wrong": [
      {
       "a": [
        "I going to learn Spanish."
       ],
       "why": "Без am нельзя: *I'm* going to."
      },
      {
       "a": [
        "I'm going to learning Spanish."
       ],
       "why": "После going to — глагол без -ing: *learn*."
      }
     ],
     "other": "I'm going to + learn Spanish.",
     "retry": {
      "src": "Kate has decided to buy a new phone.",
      "task": "Скажи то же через *be going to*.",
      "answers": [
       "Kate is going to buy a new phone.",
       "Kate's going to buy a new phone."
      ],
      "why": "Решение уже принято: Kate is going to + buy.",
      "wrong": [
       {
        "a": [
         "Kate are going to buy a new phone."
        ],
        "why": "Kate — она одна: *is*."
       },
       {
        "a": [
         "Kate is going to buys a new phone."
        ],
        "why": "После going to — глагол без -s: *buy*."
       }
      ],
      "other": "Kate is going to + buy a new phone."
     }
    },
    {
     "src": "My parents have decided to paint the house.",
     "task": "Скажи то же через *be going to*.",
     "answers": [
      "My parents are going to paint the house."
     ],
     "why": "Решение уже принято: my parents are going to + paint.",
     "wrong": [
      {
       "a": [
        "My parents is going to paint the house."
       ],
       "why": "Родителей двое — *are*."
      },
      {
       "a": [
        "My parents are going to painting the house."
       ],
       "why": "После going to — глагол без -ing: *paint*."
      }
     ],
     "other": "My parents are going to + paint the house.",
     "retry": {
      "src": "Tom and I have decided to start a band.",
      "task": "Скажи то же через *be going to*.",
      "answers": [
       "Tom and I are going to start a band."
      ],
      "why": "Решение уже принято: Tom and I (= we) are going to + start.",
      "wrong": [
       {
        "a": [
         "Tom and I am going to start a band."
        ],
        "why": "Tom and I — это мы (we): *are*."
       },
       {
        "a": [
         "Tom and I are going to starting a band."
        ],
        "why": "После going to — глагол без -ing: *start*."
       }
      ],
      "other": "Tom and I are going to + start a band."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "{b:am} — I; {b:is} — he, she, it и один человек; {o:are} — you, we, they и несколько человек. Потом going to + глагол без -s и без -ing.",
   "items": [
    {
     "q": "В одном предложении ошибка. Найди его.",
     "cards": [
      {
       "t": "I'm going to call her.",
       "why": "I + am + going to call — верно."
      },
      {
       "t": "She's going to cook dinner.",
       "why": "she + is + going to cook — верно."
      },
      {
       "t": "They're going to swim.",
       "why": "they + are + going to swim — верно."
      },
      {
       "t": "He are going to help.",
       "ok": true,
       "why": "he — он один: He *is* going to help. Остальные — без ошибок."
      },
      {
       "t": "We're going to win.",
       "why": "we + are + going to win — верно."
      }
     ],
     "why": "am — I; is — he, she, it; are — you, we, they.",
     "retry": {
      "q": "В одном предложении ошибка. Найди его.",
      "cards": [
       {
        "t": "Dad is going to wash the car.",
        "why": "Dad + is + going to wash — верно."
       },
       {
        "t": "We going to dance.",
        "ok": true,
        "why": "Без are нельзя: We*'re* going to dance. Остальные — без ошибок."
       },
       {
        "t": "Ann's going to sing.",
        "why": "Ann + 's (is) + going to sing — верно."
       },
       {
        "t": "They're going to leave.",
        "why": "they + are + going to leave — верно."
       },
       {
        "t": "I'm going to read it.",
        "why": "I + am + going to read — верно."
       }
      ],
      "why": "Без am / is / are нельзя: I'm, he's, we're going to…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой, потом исправь его.",
   "hint": "{b:am} — I; {b:is} — he, she, it и один человек; {o:are} — you, we, they и несколько человек. Потом going to + глагол без -s и без -ing.",
   "items": [
    {
     "s": "She is going to buys a new dress.",
     "bad": 4,
     "fix": [
      "buy"
     ],
     "why": "После going to — глагол без -s: going to *buy*.",
     "wrong": [
      {
       "a": [
        "buying"
       ],
       "why": "После going to — глагол без -ing: *buy*."
      }
     ],
     "pick": {
      "1": "*is* — верно: she → is."
     },
     "retry": {
      "s": "Mark is going to plays in the concert.",
      "bad": 4,
      "fix": [
       "play"
      ],
      "why": "После going to — глагол без -s: going to *play*.",
      "wrong": [
       {
        "a": [
         "playing"
        ],
        "why": "После going to — глагол без -ing: *play*."
       }
      ],
      "pick": {
       "1": "*is* — верно: Mark → he → is."
      }
     }
    },
    {
     "s": "My friends is going to watch the match.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "opts": [
      "are",
      "am",
      "be"
     ],
     "why": "*my friends* — они (they): *are* going to.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I."
      },
      {
       "a": [
        "be"
       ],
       "why": "*be* так не ставят. С they — *are*."
      }
     ],
     "pick": {
      "5": "*watch* — верно: после going to глагол без -s."
     },
     "retry": {
      "s": "I is going to tidy my room.",
      "bad": 1,
      "fix": [
       "am"
      ],
      "opts": [
       "am",
       "are",
       "be"
      ],
      "why": "С *I* — *am*: I am (I'm) going to.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*are* — для you, we, they. С I — *am*."
       },
       {
        "a": [
         "be"
        ],
        "why": "*be* так не ставят. С I — *am*."
       }
      ],
      "pick": {
       "4": "*tidy* — верно: после going to глагол без -s."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "{b:am} — I; {b:is} — he, she, it и один человек; {o:are} — you, we, they и несколько человек. Потом going to + глагол без -s и без -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "am / is / are + going to + глагол без -s и без -ing.",
     "rows": [
      {
       "s": "I'm going to take the bus.",
       "ok": true,
       "why": "I'm + going to + take. Всё верно.",
       "brief": "I'm going to + глагол."
      },
      {
       "s": "We is going to play tennis.",
       "ok": false,
       "why": "С we — *are*: We are going to play tennis.",
       "brief": "Нужно are."
      },
      {
       "s": "She's going to visit her aunt.",
       "ok": true,
       "why": "She's (she is) + going to + visit. Всё верно.",
       "brief": "She's going to + глагол."
      },
      {
       "s": "They going to move house.",
       "ok": false,
       "why": "Без are нельзя: They *are* going to move house.",
       "brief": "Нужно are."
      },
      {
       "s": "He's going to cooking pasta.",
       "ok": false,
       "why": "После going to — глагол без -ing: He's going to *cook* pasta.",
       "brief": "Нужно cook."
      },
      {
       "s": "My parents are going to buy a car.",
       "ok": true,
       "why": "my parents + are + going to buy. Всё верно.",
       "brief": "are going to + глагол."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "am / is / are + going to + глагол без -s и без -ing.",
      "rows": [
       {
        "s": "I'm going to learn to swim.",
        "ok": true,
        "why": "I'm + going to + learn. Всё верно.",
        "brief": "I'm going to + глагол."
       },
       {
        "s": "Kate are going to bake a cake.",
        "ok": false,
        "why": "Kate — она одна: Kate *is* going to bake a cake.",
        "brief": "Нужно is."
       },
       {
        "s": "We're going to fly to Spain.",
        "ok": true,
        "why": "We're (we are) + going to + fly. Всё верно.",
        "brief": "We're going to + глагол."
       },
       {
        "s": "He going to call you.",
        "ok": false,
        "why": "Без is нельзя: He*'s* going to call you.",
        "brief": "Нужно is."
       },
       {
        "s": "Ann is going to sings in the choir.",
        "ok": false,
        "why": "После going to — глагол без -s: Ann is going to *sing*.",
        "brief": "Нужно sing."
       },
       {
        "s": "You're going to meet my cousin.",
        "ok": true,
        "why": "You're (you are) + going to + meet. Всё верно.",
        "brief": "You're going to + глагол."
       }
      ]
     }
    }
   ]
  }
 ]
};
