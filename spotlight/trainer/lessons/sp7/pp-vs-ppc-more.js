/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-pp-vs-ppc-more",
 "grade": 7,
 "group": "10+",
 "module": "Module 9 · Shopping time",
 "topic": "Present Perfect vs Present Perfect Continuous",
 "title": "I've known, а не been knowing; Who's been using my phone?!",
 "memo": {
  "rule": "Глаголы-*состояния* (know, like, love, have — «иметь») не бывают в Continuous: даже о том, как долго, говорим {b:have + V3}. А {o:have been + -ing} умеет ещё и *сердиться*: «Кто опять брал мой телефон?!»",
  "table": {
   "title": "Состояния — только Present Perfect",
   "head": [
    "Глагол",
    "Пример"
   ],
   "rows": [
    [
     "{p:know}\nзнать",
     "I {b:have known} Tom for five years.\nЯ знаю Тома пять лет."
    ],
    [
     "{p:like}\nнравиться",
     "We {b:have liked} this café for years.\nНам давно нравится это кафе."
    ],
    [
     "{p:love}\nлюбить",
     "She {b:has loved} music since she was six.\nОна любит музыку с шести лет."
    ],
    [
     "{p:have}\nиметь",
     "He {b:has had} his bike since May.\nУ него этот велосипед с мая."
    ]
   ]
  },
  "tables": [
   {
    "title": "been + -ing — когда сердимся",
    "head": [
     "Спокойно",
     "С раздражением"
    ],
    "rows": [
     [
      "Has anyone {b:used} my phone?\nКто-нибудь брал мой телефон?",
      "Who {o:has been using} my phone?!\nКто опять брал мой телефон?!"
     ],
     [
      "Someone {b:has eaten} my sweets.\nКто-то съел мои конфеты.",
      "Someone {o:has been eating} my sweets!\nКто-то таскает мои конфеты!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I've been knowing her for years.",
    "good": "I've known her for years.",
    "why": "*know* — состояние, Continuous нельзя."
   },
   {
    "bad": "He's been having this bike since May.",
    "good": "He's had this bike since May.",
    "why": "*have* = «иметь» — только *has had*."
   },
   {
    "bad": "I know Tom since 2019.",
    "good": "I've known Tom since 2019.",
    "why": "С since / for — *have known*, а не know."
   }
  ],
  "remember": "know, like, love, have («иметь») + for / since → {b:have + V3}. Злимся, что кто-то что-то делал, — {o:have been + -ing}.",
  "note": "Если have значит не «иметь», а «есть, проводить время» (have lunch, have fun), Continuous можно: We've been having fun!",
  "examples": [
   {
    "en": "I've known Kate since we were six.",
    "ru": "Я знаю Кейт с шести лет."
   },
   {
    "en": "Dad has had this car for ten years.",
    "ru": "У папы эта машина уже десять лет."
   },
   {
    "en": "Who's been using my phone?!",
    "ru": "Кто опять брал мой телефон?!"
   },
   {
    "en": "Someone has been wearing my new T-shirt!",
    "ru": "Кто-то носил мою новую футболку!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Действие или состояние?",
   "say": "Разложи глаголы по столбикам.",
   "hint": "Можно ли «заниматься этим» прямо сейчас, как процессом? Играть, ждать — да. Знать, любить, иметь — это состояние.",
   "items": [
    {
     "cols": [
      "Можно have been + -ing",
      "Только have + V3"
     ],
     "why": "Действия (play, wait, shop) бывают в Continuous. Состояния (know, like, love, have — «иметь») — только have + V3.",
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "Играть — действие: I've been playing."
      },
      {
       "t": "know",
       "c": 1,
       "why": "Знать — состояние: только I've known."
      },
      {
       "t": "shop",
       "c": 0,
       "why": "Ходить по магазинам — действие: I've been shopping."
      },
      {
       "t": "like",
       "c": 1,
       "why": "Нравиться — состояние: только I've liked."
      },
      {
       "t": "wait",
       "c": 0,
       "why": "Ждать — действие: I've been waiting."
      },
      {
       "t": "have (иметь)",
       "c": 1,
       "why": "Иметь — состояние: только I've had."
      }
     ],
     "retry": {
      "cols": [
       "Можно have been + -ing",
       "Только have + V3"
      ],
      "why": "Действия (play, wait, shop) бывают в Continuous. Состояния (know, like, love, have — «иметь») — только have + V3.",
      "cards": [
       {
        "t": "swim",
        "c": 0,
        "why": "Плавать — действие: I've been swimming."
       },
       {
        "t": "love",
        "c": 1,
        "why": "Любить — состояние: только I've loved."
       },
       {
        "t": "save",
        "c": 0,
        "why": "Копить — действие: I've been saving."
       },
       {
        "t": "like",
        "c": 1,
        "why": "Нравиться — состояние: только I've liked."
       },
       {
        "t": "walk",
        "c": 0,
        "why": "Гулять, идти — действие: I've been walking."
       },
       {
        "t": "know",
        "c": 1,
        "why": "Знать — состояние: только I've known."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "know, like, love, have («иметь») — состояния: только *have + V3*, даже с for/since. Злимся, что кто-то что-то делал без спроса, — *have been + -ing*.",
   "items": [
    {
     "q": "I ___ my best friend Sam since we were five.",
     "opts": [
      {
       "t": "have known",
       "ok": true,
       "why": "*know* — состояние, Continuous нельзя: *have known*."
      },
      {
       "t": "have been knowing",
       "why": "*know* в Continuous не бывает, даже с since: *have known*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ this house for forty years.",
      "opts": [
       {
        "t": "have had",
        "ok": true,
        "why": "*have* = «иметь» — состояние: *have had*."
       },
       {
        "t": "have been having",
        "why": "*have* в значении «иметь» в Continuous не бывает: *have had*."
       }
      ]
     }
    },
    {
     "q": "Who ___ my computer? There are crisps all over the keyboard!",
     "opts": [
      {
       "t": "has been using",
       "ok": true,
       "why": "Злимся: кто-то брал без спроса, и видны следы — *has been using*."
      },
      {
       "t": "uses",
       "why": "*uses* — «пользуется обычно». А мы видим крошки и сердимся, кто это делал: *has been using*."
      }
     ],
     "retry": {
      "q": "Someone ___ my diary! It's open on my bed!",
      "opts": [
       {
        "t": "has been reading",
        "ok": true,
        "why": "Злимся: кто-то читал без спроса, и видны следы — *has been reading*."
       },
       {
        "t": "reads",
        "why": "*reads* — «читает обычно». А мы видим следы и сердимся: *has been reading*."
       }
      ]
     }
    },
    {
     "q": "We ___ this café for years. The pizza is great!",
     "opts": [
      {
       "t": "have liked",
       "ok": true,
       "why": "*like* — состояние: *have liked*."
      },
      {
       "t": "have been liking",
       "why": "*like* в Continuous не бывает: *have liked*."
      }
     ],
     "retry": {
      "q": "Emma ___ horses since she was little.",
      "opts": [
       {
        "t": "has loved",
        "ok": true,
        "why": "*love* — состояние: *has loved*."
       },
       {
        "t": "has been loving",
        "why": "*love* в Continuous не бывает: *has loved*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто это сделал?!",
   "say": "Выбери подходящую форму.",
   "hint": "know, like, love, have («иметь») — состояния: только *have + V3*, даже с for/since. Злимся, что кто-то что-то делал без спроса, — *have been + -ing*.",
   "items": [
    {
     "names": [
      "Ella",
      "Max"
     ],
     "scene": "Элла сердится на младшего брата Макса.",
     "lines": [
      {
       "who": 0,
       "t": "Max! Somebody ___ my laptop! There are biscuit crumbs on it!",
       "opts": [
        {
         "t": "has been using",
         "ok": true,
         "why": "Элла сердится и видит следы — *has been using*."
        },
        {
         "t": "uses",
         "why": "*uses* — «пользуется обычно». А Элла видит крошки и сердится: *has been using*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Not me! I ___ my own laptop since my birthday.",
       "opts": [
        {
         "t": "have had",
         "ok": true,
         "why": "*have* = «иметь» — состояние: *have had*."
        },
        {
         "t": "have been having",
         "why": "*have* в значении «иметь» в Continuous не бывает: *have had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Hmm. And who ___ my chocolate? Half of it is gone!",
       "opts": [
        {
         "t": "has been eating",
         "ok": true,
         "why": "Кто-то таскал шоколад — Элла сердится: *has been eating*."
        },
        {
         "t": "eats",
         "why": "*eats* — «ест обычно». А Элла сердится, кто таскал её шоколад: *has been eating*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Maybe Dad? He ___ chocolate all his life!",
       "opts": [
        {
         "t": "has loved",
         "ok": true,
         "why": "*love* — состояние: *has loved*."
        },
        {
         "t": "has been loving",
         "why": "*love* в Continuous не бывает: *has loved*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha! I ___ Dad for twelve years — and he always does that!",
       "opts": [
        {
         "t": "have known",
         "ok": true,
         "why": "*know* — состояние: *have known*."
        },
        {
         "t": "have been knowing",
         "why": "*know* в Continuous не бывает: *have known*."
        }
       ]
      }
     ],
     "why": "know, like, love, have («иметь») — только *have + V3*. Сердимся, что кто-то что-то делал, — *have been + -ing*.",
     "retry": {
      "names": [
       "Mia",
       "Mum"
      ],
      "scene": "Мия жалуется маме на младшую сестру.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, someone ___ my T-shirts! They're all over the floor!",
        "opts": [
         {
          "t": "has been wearing",
          "ok": true,
          "why": "Мия сердится и видит следы — *has been wearing*."
         },
         {
          "t": "wears",
          "why": "*wears* — «носит обычно». А Мия видит беспорядок и сердится: *has been wearing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's your sister. She ___ your blue T-shirt since she first saw it.",
        "opts": [
         {
          "t": "has liked",
          "ok": true,
          "why": "*like* — состояние: *has liked*."
         },
         {
          "t": "has been liking",
          "why": "*like* в Continuous не бывает: *has liked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But I ___ it for only a week!",
        "opts": [
         {
          "t": "have had",
          "ok": true,
          "why": "*have* = «иметь» — состояние: *have had*."
         },
         {
          "t": "have been having",
          "why": "*have* в значении «иметь» в Continuous не бывает: *have had*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And who ___ my shampoo? The bottle is nearly empty!",
        "opts": [
         {
          "t": "has been using",
          "ok": true,
          "why": "Мия сердится, шампунь почти кончился — *has been using*."
         },
         {
          "t": "uses",
          "why": "*uses* — «пользуется обычно». А Мия сердится, кто брал её шампунь: *has been using*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, OK. I'll talk to her."
       }
      ],
      "why": "know, like, love, have («иметь») — только *have + V3*. Сердимся, что кто-то что-то делал, — *have been + -ing*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "say": "Впиши have/has и глагол из скобок.",
   "hint": "know, like, love, have («иметь») — состояния: только *have + V3*, даже с for/since. Злимся, что кто-то что-то делал без спроса, — *have been + -ing*.",
   "items": [
    {
     "q": "I ___ (know) Lucy since primary school.",
     "answers": [
      "have known",
      "'ve known"
     ],
     "why": "*know* — состояние: *have known*.",
     "wrong": [
      {
       "a": [
        "have been knowing",
        "'ve been knowing"
       ],
       "why": "*know* в Continuous не бывает: *have known*."
      },
      {
       "a": [
        "know"
       ],
       "why": "С since — *have known*: знаю с начальной школы до сих пор."
      }
     ],
     "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing.",
     "retry": {
      "q": "We ___ (like) this shop since it opened.",
      "answers": [
       "have liked",
       "'ve liked"
      ],
      "why": "*like* — состояние: *have liked*.",
      "wrong": [
       {
        "a": [
         "have been liking",
         "'ve been liking"
        ],
        "why": "*like* в Continuous не бывает: *have liked*."
       },
       {
        "a": [
         "like"
        ],
        "why": "С since — *have liked*: нравится с открытия до сих пор."
       }
      ],
      "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing."
     }
    },
    {
     "q": "Somebody ___ (eat) my biscuits! There are only two left!",
     "answers": [
      "has been eating",
      "'s been eating"
     ],
     "why": "Кто-то таскал печенье, мы сердимся — *has been eating*.",
     "wrong": [
      {
       "a": [
        "has eaten",
        "'s eaten"
       ],
       "why": "*has eaten* — спокойное «съел» (обычно всё). А тут кто-то потихоньку таскал, и мы сердимся: *has been eating*."
      },
      {
       "a": [
        "eats"
       ],
       "why": "*eats* — «ест обычно». Мы сердимся на то, что уже случилось: *has been eating*."
      }
     ],
     "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing.",
     "retry": {
      "q": "Someone ___ (sit) on my bed! It's all untidy!",
      "answers": [
       "has been sitting",
       "'s been sitting"
      ],
      "why": "Кто-то сидел на кровати без спроса, мы сердимся — *has been sitting*.",
      "wrong": [
       {
        "a": [
         "has sat",
         "'s sat"
        ],
        "why": "Мы видим следы и сердимся, кто это делал: *has been sitting*."
       },
       {
        "a": [
         "sits"
        ],
        "why": "*sits* — «сидит обычно». Мы сердимся на то, что уже случилось: *has been sitting*."
       }
      ],
      "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing."
     }
    },
    {
     "q": "My cousin ___ (have) her cat for six years.",
     "answers": [
      "has had",
      "'s had"
     ],
     "why": "*have* = «иметь» — состояние: *has had*.",
     "wrong": [
      {
       "a": [
        "has been having",
        "'s been having"
       ],
       "why": "*have* в значении «иметь» в Continuous не бывает: *has had*."
      },
      {
       "a": [
        "has have",
        "has has"
       ],
       "why": "После has — третья форма: *had*."
      }
     ],
     "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing.",
     "retry": {
      "q": "Dad ___ (have) the same phone for five years.",
      "answers": [
       "has had",
       "'s had"
      ],
      "why": "*have* = «иметь» — состояние: *has had*.",
      "wrong": [
       {
        "a": [
         "has been having",
         "'s been having"
        ],
        "why": "*have* в значении «иметь» в Continuous не бывает: *has had*."
       },
       {
        "a": [
         "has have",
         "has has"
        ],
        "why": "После has — третья форма: *had*."
       }
      ],
      "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing."
     }
    },
    {
     "q": "Who ___ (wear) my trainers? They're all muddy!",
     "answers": [
      "has been wearing",
      "'s been wearing"
     ],
     "why": "Кроссовки в грязи, мы сердимся — *has been wearing*.",
     "wrong": [
      {
       "a": [
        "has worn",
        "'s worn"
       ],
       "why": "Мы видим следы и сердимся, кто это делал: *has been wearing*."
      },
      {
       "a": [
        "wears"
       ],
       "why": "*wears* — «носит обычно». Мы сердимся на то, что уже случилось: *has been wearing*."
      }
     ],
     "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing.",
     "retry": {
      "q": "Who ___ (play) with my camera? The battery is dead!",
      "answers": [
       "has been playing",
       "'s been playing"
      ],
      "why": "Батарея села, мы сердимся — *has been playing*.",
      "wrong": [
       {
        "a": [
         "has played",
         "'s played"
        ],
        "why": "Мы видим следы и сердимся, кто это делал: *has been playing*."
       },
       {
        "a": [
         "plays"
        ],
        "why": "*plays* — «играет обычно». Мы сердимся на то, что уже случилось: *has been playing*."
       }
      ],
      "other": "Состояние (know, like, love, have — «иметь») — have/has + V3. Сердимся, что кто-то что-то делал, — have/has been + -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди состояния",
   "hint": "Состояния: know, like, love, have («иметь»). Они стоят в форме have + V3.",
   "items": [
    {
     "task": "Нажми на все глаголы-состояния в форме have + V3 (их не ставят в Continuous).",
     "text": "I have known Paul for three years. He has had a dog since he was eight. Today we have been walking it all morning, and now we are tired. Paul has loved animals all his life.",
     "ok": [
      2,
      9,
      31
     ],
     "notes": {
      "20": "*walk* — действие, поэтому здесь можно have been walking."
     },
     "why": "Состояния: *known*, *had*, *loved* — только have + V3. А walk — действие: have been walking.",
     "retry": {
      "task": "Нажми на все глаголы-состояния в форме have + V3 (их не ставят в Continuous).",
      "text": "My aunt has had her shop for ten years. I have liked it since I was little. Today I have been helping her all day. She has known all her customers for years!",
      "ok": [
       3,
       11,
       27
      ],
      "notes": {
       "21": "*help* — действие, поэтому здесь можно have been helping."
      },
      "why": "Состояния: *had*, *liked*, *known* — только have + V3. А help — действие: have been helping."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "say": "Напиши всё предложение целиком.",
   "hint": "know, like, love, have («иметь») — состояния: только *have + V3*, даже с for/since. Злимся, что кто-то что-то делал без спроса, — *have been + -ing*.",
   "items": [
    {
     "src": "I know Ben. We met three years ago.",
     "task": "Скажи: я знаю Бена три года (for three years).",
     "answers": [
      "I've known Ben for three years.",
      "I have known Ben for three years."
     ],
     "why": "*know* — состояние: I *have known* Ben for three years.",
     "wrong": [
      {
       "a": [
        "I've been knowing Ben for three years.",
        "I have been knowing Ben for three years."
       ],
       "why": "*know* в Continuous не бывает: I've *known*."
      },
      {
       "a": [
        "I know Ben for three years."
       ],
       "why": "С for — *have known*: знаю три года до сих пор."
      }
     ],
     "other": "I've known Ben for three years.",
     "retry": {
      "src": "I like this café. I first came here two years ago.",
      "task": "Скажи: мне нравится это кафе два года (for two years).",
      "answers": [
       "I've liked this café for two years.",
       "I have liked this café for two years.",
       "I've liked this cafe for two years.",
       "I have liked this cafe for two years."
      ],
      "why": "*like* — состояние: I *have liked* this café for two years.",
      "wrong": [
       {
        "a": [
         "I've been liking this café for two years.",
         "I have been liking this café for two years.",
         "I've been liking this cafe for two years."
        ],
        "why": "*like* в Continuous не бывает: I've *liked*."
       },
       {
        "a": [
         "I like this café for two years.",
         "I like this cafe for two years."
        ],
        "why": "С for — *have liked*."
       }
      ],
      "other": "I've liked this café for two years."
     }
    },
    {
     "src": "Someone has used my phone.",
     "task": "Скажи это сердито — с been + -ing.",
     "answers": [
      "Someone has been using my phone!",
      "Someone's been using my phone!"
     ],
     "why": "Сердимся — *has been using*: Someone has been using my phone!",
     "wrong": [
      {
       "a": [
        "Someone has been used my phone!",
        "Someone has been used my phone."
       ],
       "why": "После been нужен глагол с *-ing*: been *using*."
      },
      {
       "a": [
        "Someone is using my phone!",
        "Someone is using my phone."
       ],
       "why": "Это «сейчас пользуется». А мы сердимся на то, что уже было: *has been using*."
      }
     ],
     "other": "Someone has been using my phone!",
     "retry": {
      "src": "Someone has eaten my cake.",
      "task": "Скажи это сердито — с been + -ing.",
      "answers": [
       "Someone has been eating my cake!",
       "Someone's been eating my cake!"
      ],
      "why": "Сердимся — *has been eating*: Someone has been eating my cake!",
      "wrong": [
       {
        "a": [
         "Someone has been eaten my cake!",
         "Someone has been eaten my cake."
        ],
        "why": "После been нужен глагол с *-ing*: been *eating*."
       },
       {
        "a": [
         "Someone is eating my cake!",
         "Someone is eating my cake."
        ],
        "why": "Это «сейчас ест». А мы сердимся на то, что уже было: *has been eating*."
       }
      ],
      "other": "Someone has been eating my cake!"
     }
    },
    {
     "src": "Tom has a bike. He got it in May.",
     "task": "Скажи: у Тома велосипед с мая (since May).",
     "answers": [
      "Tom has had a bike since May.",
      "Tom's had a bike since May.",
      "Tom has had his bike since May.",
      "Tom's had his bike since May."
     ],
     "why": "*have* = «иметь» — состояние: Tom *has had* a bike since May.",
     "wrong": [
      {
       "a": [
        "Tom has been having a bike since May.",
        "Tom has been having his bike since May."
       ],
       "why": "*have* в значении «иметь» в Continuous не бывает: has *had*."
      },
      {
       "a": [
        "Tom has a bike since May.",
        "Tom has his bike since May."
       ],
       "why": "С since — *has had*."
      }
     ],
     "other": "Tom has had a bike since May.",
     "retry": {
      "src": "Kate knows Anna. They met in 2020.",
      "task": "Скажи: Кейт знает Анну с 2020 года (since 2020).",
      "answers": [
       "Kate has known Anna since 2020.",
       "Kate's known Anna since 2020."
      ],
      "why": "*know* — состояние: Kate *has known* Anna since 2020.",
      "wrong": [
       {
        "a": [
         "Kate has been knowing Anna since 2020."
        ],
        "why": "*know* в Continuous не бывает: has *known*."
       },
       {
        "a": [
         "Kate knows Anna since 2020."
        ],
        "why": "С since — *has known*."
       }
      ],
      "other": "Kate has known Anna since 2020."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "know, like, love, have («иметь») — только have + V3. Сердитое «кто это делал?!» — have been + -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I've been knowing Mike since I was six.",
       "ok": false,
       "why": "*know* — состояние: I've *known* Mike since I was six.",
       "brief": "know — have known."
      },
      {
       "s": "Who's been using my laptop?!",
       "ok": true,
       "why": "Всё верно: сердимся — *has been using*.",
       "brief": "Сердимся — been + -ing."
      },
      {
       "s": "We've had our dog for two years.",
       "ok": true,
       "why": "Всё верно: *have* = «иметь» — have had.",
       "brief": "иметь — have had."
      },
      {
       "s": "She's been liking pop music for years.",
       "ok": false,
       "why": "*like* — состояние: She's *liked* pop music for years.",
       "brief": "like — has liked."
      },
      {
       "s": "My brother has been playing computer games all day!",
       "ok": true,
       "why": "Всё верно: play — действие, можно Continuous.",
       "brief": "play — действие."
      }
     ],
     "why": "know, like, love, have («иметь») — только have + V3. Сердитое «кто это делал?!» — have been + -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "They've known each other for ages.",
        "ok": true,
        "why": "Всё верно: *know* — have known.",
        "brief": "know — have known."
       },
       {
        "s": "He's been having this phone since Christmas.",
        "ok": false,
        "why": "*have* = «иметь» — He's *had* this phone since Christmas.",
        "brief": "иметь — has had."
       },
       {
        "s": "Someone has been reading my diary!",
        "ok": true,
        "why": "Всё верно: сердимся — *has been reading*.",
        "brief": "Сердимся — been + -ing."
       },
       {
        "s": "I've been loving this band since 2022.",
        "ok": false,
        "why": "*love* — состояние: I've *loved* this band since 2022.",
        "brief": "love — have loved."
       },
       {
        "s": "We've been waiting for you for an hour!",
        "ok": true,
        "why": "Всё верно: wait — действие, можно Continuous.",
        "brief": "wait — действие."
       }
      ],
      "why": "know, like, love, have («иметь») — только have + V3. Сердитое «кто это делал?!» — have been + -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "know, like, love, have («иметь») — состояния: только *have + V3*, даже с for/since. Злимся, что кто-то что-то делал без спроса, — *have been + -ing*.",
   "items": [
    {
     "ru": "Я знаю Анну пять лет.",
     "words": [
      "I",
      "have",
      "known",
      "Anna",
      "for",
      "five",
      "years"
     ],
     "extra": [
      "been"
     ],
     "answer": "I have known Anna for five years.",
     "why": "*know* — состояние: I have known…",
     "extraWhy": {
      "been": "*know* в Continuous не бывает — been не нужен."
     },
     "other": "Начни с I have known.",
     "retry": {
      "ru": "У нас эта машина с 2019 года.",
      "words": [
       "we",
       "have",
       "had",
       "this",
       "car",
       "since",
       "2019"
      ],
      "extra": [
       "been"
      ],
      "answer": "We have had this car since 2019.",
      "why": "*have* = «иметь» — состояние: We have had…",
      "extraWhy": {
       "been": "*have* в значении «иметь» в Continuous не бывает — been не нужен."
      },
      "other": "Начни с We have had.",
      "alt": [
       "Since 2019 we have had this car."
      ]
     }
    },
    {
     "ru": "Кто опять катался на моём велосипеде?!",
     "words": [
      "who",
      "has",
      "been",
      "riding",
      "my",
      "bike"
     ],
     "extra": [
      "ridden"
     ],
     "answer": "Who has been riding my bike?",
     "why": "Сердимся — *has been riding*.",
     "extraWhy": {
      "ridden": "Сердитый вопрос «кто это делал?!» — been + *-ing*: has been riding."
     },
     "other": "Начни с Who has been.",
     "retry": {
      "ru": "Кто таскал моё печенье?!",
      "words": [
       "who",
       "has",
       "been",
       "eating",
       "my",
       "biscuits"
      ],
      "extra": [
       "eaten"
      ],
      "answer": "Who has been eating my biscuits?",
      "why": "Сердимся — *has been eating*.",
      "extraWhy": {
       "eaten": "Сердитый вопрос «кто это делал?!» — been + *-ing*: has been eating."
      },
      "other": "Начни с Who has been."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Какой глагол — действие, а не состояние?",
   "items": [
    {
     "q": "Какой глагол можно поставить в have been + -ing?",
     "cards": [
      {
       "t": "play",
       "ok": true,
       "why": "*play* — действие: have been playing. Остальные — состояния."
      },
      {
       "t": "know",
       "why": "*know* — состояние: только have known."
      },
      {
       "t": "like",
       "why": "*like* — состояние: только have liked."
      },
      {
       "t": "have (иметь)",
       "why": "*have* = «иметь» — состояние: только have had."
      },
      {
       "t": "love",
       "why": "*love* — состояние: только have loved."
      }
     ],
     "why": "Лишнее — *play*: это действие, с ним можно have been playing. Остальные — состояния.",
     "retry": {
      "q": "Какой глагол можно поставить в have been + -ing?",
      "cards": [
       {
        "t": "shop",
        "ok": true,
        "why": "*shop* — действие: have been shopping. Остальные — состояния."
       },
       {
        "t": "know",
        "why": "*know* — состояние: только have known."
       },
       {
        "t": "like",
        "why": "*like* — состояние: только have liked."
       },
       {
        "t": "have (иметь)",
        "why": "*have* = «иметь» — состояние: только have had."
       },
       {
        "t": "love",
        "why": "*love* — состояние: только have loved."
       }
      ],
      "why": "Лишнее — *shop*: это действие, с ним можно have been shopping. Остальные — состояния."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на глагол с ошибкой и напиши, как правильно (можно два слова).",
   "hint": "know, like, love, have («иметь») — состояния: только *have + V3*, даже с for/since. Злимся, что кто-то что-то делал без спроса, — *have been + -ing*.",
   "items": [
    {
     "s": "I know Tom since 2019.",
     "bad": 1,
     "fix": [
      "have known"
     ],
     "why": "С since — *have known*: I have known Tom since 2019.",
     "wrong": [
      {
       "a": [
        "have been knowing"
       ],
       "why": "*know* в Continuous не бывает: *have known*."
      }
     ],
     "retry": {
      "s": "We like this band since last summer.",
      "bad": 1,
      "fix": [
       "have liked"
      ],
      "why": "С since — *have liked*: We have liked this band since last summer.",
      "wrong": [
       {
        "a": [
         "have been liking"
        ],
        "why": "*like* в Continuous не бывает: *have liked*."
       }
      ]
     }
    },
    {
     "s": "My grandma has this clock for fifty years.",
     "bad": 2,
     "fix": [
      "has had"
     ],
     "why": "С for — *has had*: My grandma has had this clock for fifty years.",
     "wrong": [
      {
       "a": [
        "has been having"
       ],
       "why": "*have* в значении «иметь» в Continuous не бывает: *has had*."
      }
     ],
     "retry": {
      "s": "Lucy has a cat since she was seven.",
      "bad": 1,
      "fix": [
       "has had"
      ],
      "why": "С since — *has had*: Lucy has had a cat since she was seven.",
      "wrong": [
       {
        "a": [
         "has been having"
        ],
        "why": "*have* в значении «иметь» в Continuous не бывает: *has had*."
       }
      ]
     }
    },
    {
     "s": "Who has used my headphones? They're all over the floor again!",
     "bad": 2,
     "fix": [
      "been using"
     ],
     "why": "Сердимся, видны следы — Who has *been using* my headphones?",
     "wrong": [
      {
       "a": [
        "using"
       ],
       "why": "Не хватает *been*: has *been using*."
      }
     ],
     "retry": {
      "s": "Who has played with my phone? The battery is dead again!",
      "bad": 2,
      "fix": [
       "been playing"
      ],
      "why": "Сердимся, видны следы — Who has *been playing* with my phone?",
      "wrong": [
       {
        "a": [
         "playing"
        ],
        "why": "Не хватает *been*: has *been playing*."
       }
      ]
     }
    }
   ]
  }
 ]
};
