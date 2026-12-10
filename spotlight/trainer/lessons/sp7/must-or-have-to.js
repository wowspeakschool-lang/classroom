/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-must-or-have-to",
 "grade": 7,
 "group": "10+",
 "module": "Module 8 · Green issues",
 "topic": "must/mustn't",
 "title": "must или have to? had to и «You must see it!»",
 "memo": {
  "rule": "*must* — «должен»: правило, закон, долг. *have to* — «приходится»: так сложились обстоятельства. О прошлом — только *had to*: у must прошедшего нет.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{b:must}",
     "правило, закон, надпись, долг",
     "Drivers {b:must} stop at a red light.\nВодители должны останавливаться на красный."
    ],
    [
     "{o:have to}",
     "так сложилось, обстоятельства",
     "The lift is broken, so I {o:have to} walk.\nЛифт сломан, поэтому мне приходится идти пешком."
    ],
    [
     "{p:had to}",
     "в прошлом — вместо must и have to",
     "Yesterday I {p:had to} walk.\nВчера мне пришлось идти пешком.\nI {p:didn't have to} walk.\nМне не пришлось идти пешком."
    ]
   ]
  },
  "tables": [
   {
    "title": "must — ещё и настойчивый совет",
    "head": [
     "Пример"
    ],
    "rows": [
     [
      "You {b:must} see this film!\nОбязательно посмотри этот фильм!"
     ],
     [
      "You {b:must} try this cake!\nОбязательно попробуй этот торт!"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Yesterday I must stay at home.",
    "good": "Yesterday I had to stay at home.",
    "why": "У must нет прошедшего — *had to*."
   },
   {
    "bad": "Last week she has to help her dad.",
    "good": "Last week she had to help her dad.",
    "why": "Прошлое — *had to* для всех."
   },
   {
    "bad": "We musted finish the poster.",
    "good": "We had to finish the poster.",
    "why": "Формы musted нет — *had to*."
   }
  ],
  "remember": "Сейчас: {b:must} или {o:have to}. Вчера, в прошлом году: только {p:had to}.",
  "note": "В разговоре must и have to часто можно поменять местами — смысл почти не меняется.",
  "examples": [
   {
    "en": "Visitors must keep their dogs on a lead.",
    "ru": "Посетители должны держать собак на поводке."
   },
   {
    "en": "It's raining, so we have to stay inside.",
    "ru": "Идёт дождь, поэтому нам приходится сидеть дома."
   },
   {
    "en": "Last summer we had to save water.",
    "ru": "Прошлым летом нам приходилось экономить воду."
   },
   {
    "en": "You must visit the nature park — it's beautiful!",
    "ru": "Обязательно съезди в природный парк — там очень красиво!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "must или have to?",
   "say": "Разложи предложения: что лучше подходит на место пропуска?",
   "hint": "Правило, закон, надпись, долг — *must*. Так сложились обстоятельства (что-то сломалось, закрыто, нет транспорта) — *have to*.",
   "items": [
    {
     "cols": [
      "*must* — правило, долг",
      "*have to* — обстоятельства"
     ],
     "why": "must — правило, закон, долг. have to — «приходится» из-за обстоятельств.",
     "cards": [
      {
       "t": "Sign in the park: Dogs … stay on a lead.",
       "c": 0,
       "why": "Надпись, правило парка — *must*."
      },
      {
       "t": "Drivers … wear a seatbelt. It's the law.",
       "c": 0,
       "why": "Закон — *must*."
      },
      {
       "t": "We … protect wild animals.",
       "c": 0,
       "why": "Наш долг — *must*."
      },
      {
       "t": "The lift is broken, so we … use the stairs.",
       "c": 1,
       "why": "Лифт сломался — *приходится*: have to."
      },
      {
       "t": "There's no bus today, so I … walk.",
       "c": 1,
       "why": "Автобуса нет — *приходится*: have to."
      },
      {
       "t": "The shop is closed, so they … go to the market.",
       "c": 1,
       "why": "Магазин закрыт — *приходится*: have to."
      }
     ],
     "retry": {
      "cols": [
       "*must* — правило, долг",
       "*have to* — обстоятельства"
      ],
      "why": "must — правило, закон, долг. have to — «приходится» из-за обстоятельств.",
      "cards": [
       {
        "t": "Sign at the pool: Swimmers … wear a cap.",
        "c": 0,
        "why": "Надпись, правило бассейна — *must*."
       },
       {
        "t": "Cyclists … stop at a red light. It's the law.",
        "c": 0,
        "why": "Закон — *must*."
       },
       {
        "t": "People … look after the planet.",
        "c": 0,
        "why": "Наш долг — *must*."
       },
       {
        "t": "My bike is broken, so I … walk to school.",
        "c": 1,
        "why": "Велосипед сломался — *приходится*: have to."
       },
       {
        "t": "It's raining, so we … stay inside.",
        "c": 1,
        "why": "Идёт дождь — *приходится*: have to."
       },
       {
        "t": "The road is closed, so they … go another way.",
        "c": 1,
        "why": "Дорога закрыта — *приходится*: have to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Сейчас или в прошлом?",
   "say": "Найди в предложении подсказку времени.",
   "hint": "yesterday, last week, when … was young — прошлое: *had to*. У must прошедшего нет.",
   "items": [
    {
     "q": "Last summer it didn't rain for weeks, so we ___ water the garden every evening.",
     "opts": [
      {
       "t": "had to",
       "ok": true,
       "why": "*Last summer* — прошлое: had to."
      },
      {
       "t": "must",
       "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
      },
      {
       "t": "have to",
       "why": "*have to* — о настоящем. А *last summer* — прошлое: had to."
      }
     ],
     "retry": {
      "q": "Yesterday the bus didn't come, so I ___ walk to school.",
      "opts": [
       {
        "t": "had to",
        "ok": true,
        "why": "*Yesterday* — прошлое: had to."
       },
       {
        "t": "must",
        "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
       },
       {
        "t": "have to",
        "why": "*have to* — о настоящем. А *yesterday* — прошлое: had to."
       }
      ]
     }
    },
    {
     "q": "When my grandma was young, she ___ carry water from the river.",
     "opts": [
      {
       "t": "had to",
       "ok": true,
       "why": "*When … was young* — прошлое: had to."
      },
      {
       "t": "has to",
       "why": "*has to* — о настоящем. А бабушка была молодой давно: had to."
      },
      {
       "t": "musted",
       "why": "Формы *musted* не существует. О прошлом — had to."
      }
     ],
     "retry": {
      "q": "When my dad was at school, he ___ wear a uniform.",
      "opts": [
       {
        "t": "had to",
        "ok": true,
        "why": "*When … was at school* — прошлое: had to."
       },
       {
        "t": "has to",
        "why": "*has to* — о настоящем. А папа учился в школе давно: had to."
       },
       {
        "t": "musted",
        "why": "Формы *musted* не существует. О прошлом — had to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Почему тебя не было?",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "Прошлое — *had to*. Настойчивый совет — *You must…!* Сейчас приходится — *have to*.",
   "items": [
    {
     "names": [
      "Jake",
      "Holly"
     ],
     "scene": "Вчера класс убирал парк, а Холли не пришла. Джейк рассказывает, как всё прошло.",
     "lines": [
      {
       "who": 0,
       "t": "Where were you yesterday? We cleaned the park!"
      },
      {
       "who": 1,
       "t": "Sorry, I ___ look after my little brother. Mum was at work.",
       "opts": [
        {
         "t": "had to",
         "ok": true,
         "why": "Это было вчера — прошлое: had to."
        },
        {
         "t": "must",
         "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
        },
        {
         "t": "have to",
         "why": "*have to* — о настоящем. А это было вчера: had to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, OK. We collected twenty bags of rubbish!"
      },
      {
       "who": 1,
       "t": "Wow! Have you got any photos?"
      },
      {
       "who": 0,
       "t": "Yes! You ___ see them. They're amazing!",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Настойчивый совет: «обязательно посмотри!» — must."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». А Джейк, наоборот, очень советует посмотреть: must."
        },
        {
         "t": "had to",
         "why": "*had to* — о прошлом. А Джейк советует посмотреть сейчас: must."
        }
       ]
      },
      {
       "who": 1,
       "t": "Send them to me later. Oh no, it's six o'clock! The last bus is at ten past, so I ___ go now.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "Автобус скоро уходит — *приходится* идти сейчас: have to."
        },
        {
         "t": "had to",
         "why": "*had to* — о прошлом. А идти нужно сейчас: have to."
        },
        {
         "t": "has to",
         "why": "С *I* — have to, а не has to."
        }
       ]
      }
     ],
     "why": "Прошлое — *had to*. Настойчивый совет — *must*. Сейчас приходится — *have to*.",
     "retry": {
      "names": [
       "Lily",
       "Dan"
      ],
      "scene": "В субботу была экскурсия в заповедник, а Дэн не поехал. Лили рассказывает, как всё прошло.",
      "lines": [
       {
        "who": 0,
        "t": "Why didn't you come on the trip on Saturday?"
       },
       {
        "who": 1,
        "t": "I ___ help my dad. His car broke down.",
        "opts": [
         {
          "t": "had to",
          "ok": true,
          "why": "Это было в субботу — прошлое: had to."
         },
         {
          "t": "must",
          "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
         },
         {
          "t": "have to",
          "why": "*have to* — о настоящем. А это было в субботу: had to."
         }
        ]
       },
       {
        "who": 0,
        "t": "What a pity! We saw two deer and a fox!"
       },
       {
        "who": 1,
        "t": "Really? I love foxes!"
       },
       {
        "who": 0,
        "t": "Then you ___ go there. It's a great place!",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Настойчивый совет: «обязательно съезди!» — must."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». А Лили, наоборот, очень советует съездить: must."
         },
         {
          "t": "had to",
          "why": "*had to* — о прошлом. А Лили советует съездить в будущем: must."
         }
        ]
       },
       {
        "who": 1,
        "t": "I will! But my dad's car is still at the garage, so I ___ walk home.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Машина в ремонте — сейчас *приходится* идти пешком: have to."
         },
         {
          "t": "had to",
          "why": "*had to* — о прошлом. А идти пешком нужно сейчас: have to."
         },
         {
          "t": "has to",
          "why": "С *I* — have to, а не has to."
         }
        ]
       }
      ],
      "why": "Прошлое — *had to*. Настойчивый совет — *must*. Сейчас приходится — *have to*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Расскажи о прошлом",
   "say": "Поставь have to в прошедшее время.",
   "hint": "Прошлое: *had to* — «пришлось». *didn't have to* — «не пришлось, не нужно было». После didn't — have.",
   "items": [
    {
     "q": "When my grandad was young, he ___ (have to) walk five kilometres to school.",
     "answers": [
      "had to"
     ],
     "why": "Прошлое: *had to*. *had to* — одна форма для всех: I had to, she had to.",
     "wrong": [
      {
       "a": [
        "has to",
        "have to"
       ],
       "why": "Это о настоящем. А дедушка был молодым давно: had to."
      },
      {
       "a": [
        "must",
        "musted"
       ],
       "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
      }
     ],
     "other": "Подумай, когда это было. В прошлом — had to (или didn't have to).",
     "retry": {
      "q": "Last weekend we ___ (have to) clean the beach after the storm.",
      "answers": [
       "had to"
      ],
      "why": "Прошлое: *had to*. *had to* — одна форма для всех: I had to, she had to.",
      "wrong": [
       {
        "a": [
         "has to",
         "have to"
        ],
        "why": "Это о настоящем. А *last weekend* — прошлое: had to."
       },
       {
        "a": [
         "must",
         "musted"
        ],
        "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
       }
      ],
      "other": "Подумай, когда это было. В прошлом — had to (или didn't have to)."
     }
    },
    {
     "q": "There was a lot of snow yesterday, so we ___ (not have to) go to school.",
     "answers": [
      "didn't have to",
      "did not have to"
     ],
     "why": "Прошлое, отрицание: *didn't have to*.",
     "wrong": [
      {
       "a": [
        "don't have to",
        "doesn't have to"
       ],
       "why": "Это о настоящем. А *yesterday* — прошлое: didn't have to."
      },
      {
       "a": [
        "didn't had to",
        "did not had to"
       ],
       "why": "После didn't — *have*: didn't have to."
      },
      {
       "a": [
        "hadn't to"
       ],
       "why": "Отрицание делаем через *didn't*: didn't have to."
      }
     ],
     "other": "Подумай, когда это было. В прошлом — had to (или didn't have to).",
     "retry": {
      "q": "Dad took us to the camp by car, so we ___ (not have to) carry our bags.",
      "answers": [
       "didn't have to",
       "did not have to"
      ],
      "why": "Прошлое, отрицание: *didn't have to*.",
      "wrong": [
       {
        "a": [
         "don't have to",
         "doesn't have to"
        ],
        "why": "Это о настоящем. А папа отвёз нас — это уже было: didn't have to."
       },
       {
        "a": [
         "didn't had to",
         "did not had to"
        ],
        "why": "После didn't — *have*: didn't have to."
       },
       {
        "a": [
         "hadn't to"
        ],
        "why": "Отрицание делаем через *didn't*: didn't have to."
       }
      ],
      "other": "Подумай, когда это было. В прошлом — had to (или didn't have to)."
     }
    },
    {
     "q": "My sister was ill last week, so she ___ (have to) stay in bed.",
     "answers": [
      "had to"
     ],
     "why": "Прошлое: *had to*. *had to* — одна форма для всех: I had to, she had to.",
     "wrong": [
      {
       "a": [
        "has to",
        "have to"
       ],
       "why": "Это о настоящем. А *last week* — прошлое: had to."
      },
      {
       "a": [
        "must",
        "musted"
       ],
       "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
      }
     ],
     "other": "Подумай, когда это было. В прошлом — had to (или didn't have to).",
     "retry": {
      "q": "The museum was closed on Monday, so Ben ___ (have to) go home.",
      "answers": [
       "had to"
      ],
      "why": "Прошлое: *had to*. *had to* — одна форма для всех: I had to, she had to.",
      "wrong": [
       {
        "a": [
         "has to",
         "have to"
        ],
        "why": "Это о настоящем. А музей был закрыт в понедельник — прошлое: had to."
       },
       {
        "a": [
         "must",
         "musted"
        ],
        "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
       }
      ],
      "other": "Подумай, когда это было. В прошлом — had to (или didn't have to)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что значит это предложение?",
   "hint": "*must* — правило, долг или настойчивый совет. *have to* — приходится сейчас. *had to* — пришлось в прошлом.",
   "items": [
    {
     "q": "Верно ли объяснение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "*You must visit the nature park — it's beautiful!* — это настойчивый совет.",
       "ok": true,
       "why": "Верно: must здесь — «обязательно сходи», совет другу.",
       "brief": "must — настойчивый совет."
      },
      {
       "s": "*I had to stay at home.* — это о том, что будет завтра.",
       "ok": false,
       "why": "*had to* — прошедшее время: «Мне пришлось остаться дома».",
       "brief": "had to — прошлое."
      },
      {
       "s": "*Drivers must stop at a red light.* — это правило, закон.",
       "ok": true,
       "why": "Верно: must — правило для всех водителей.",
       "brief": "must — правило."
      },
      {
       "s": "*You must try this pizza!* — это запрет.",
       "ok": false,
       "why": "Запрет — mustn't. А *You must try…!* — настойчивый совет: «Обязательно попробуй!»",
       "brief": "must — совет, а не запрет."
      },
      {
       "s": "*It's raining, so we have to stay inside.* — приходится из-за погоды.",
       "ok": true,
       "why": "Верно: have to — так сложились обстоятельства (дождь).",
       "brief": "have to — обстоятельства."
      }
     ],
     "why": "must — правило, долг, настойчивый совет. have to — обстоятельства. had to — прошлое.",
     "retry": {
      "q": "Верно ли объяснение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "*You must read this book — it's great!* — это настойчивый совет.",
        "ok": true,
        "why": "Верно: must здесь — «обязательно прочитай», совет другу.",
        "brief": "must — настойчивый совет."
       },
       {
        "s": "*We had to walk home.* — это о том, что происходит сейчас.",
        "ok": false,
        "why": "*had to* — прошедшее время: «Нам пришлось идти домой пешком».",
        "brief": "had to — прошлое."
       },
       {
        "s": "*Visitors must buy a ticket.* — это правило.",
        "ok": true,
        "why": "Верно: must — правило для всех посетителей.",
        "brief": "must — правило."
       },
       {
        "s": "*You must come to my party!* — это запрет.",
        "ok": false,
        "why": "Запрет — mustn't. А *You must come…!* — настойчивое приглашение: «Обязательно приходи!»",
        "brief": "must — приглашение, а не запрет."
       },
       {
        "s": "*The lift is broken, so I have to use the stairs.* — приходится из-за поломки.",
        "ok": true,
        "why": "Верно: have to — так сложились обстоятельства (лифт сломан).",
        "brief": "have to — обстоятельства."
       }
      ],
      "why": "must — правило, долг, настойчивый совет. have to — обстоятельства. had to — прошлое."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перенеси в прошлое",
   "say": "Перепиши предложение о вчерашнем дне. Напиши его целиком.",
   "hint": "must и have to в прошлом — *had to*. today → yesterday.",
   "items": [
    {
     "src": "We must finish the poster today.",
     "task": "Замени today на yesterday.",
     "answers": [
      "We had to finish the poster yesterday.",
      "Yesterday we had to finish the poster."
     ],
     "why": "У must нет прошедшего — берём *had to*.",
     "wrong": [
      {
       "a": [
        "We must finish the poster yesterday."
       ],
       "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
      },
      {
       "a": [
        "We musted finish the poster yesterday."
       ],
       "why": "Формы *musted* нет. О прошлом — had to."
      }
     ],
     "other": "Начни так: We had to …",
     "retry": {
      "src": "I must call my grandma today.",
      "task": "Замени today на yesterday.",
      "answers": [
       "I had to call my grandma yesterday.",
       "Yesterday I had to call my grandma."
      ],
      "why": "У must нет прошедшего — берём *had to*.",
      "wrong": [
       {
        "a": [
         "I must call my grandma yesterday."
        ],
        "why": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
       },
       {
        "a": [
         "I musted call my grandma yesterday."
        ],
        "why": "Формы *musted* нет. О прошлом — had to."
       }
      ],
      "other": "Начни так: I had to …"
     }
    },
    {
     "src": "Emma has to take the bus today.",
     "task": "Замени today на yesterday.",
     "answers": [
      "Emma had to take the bus yesterday.",
      "Yesterday Emma had to take the bus."
     ],
     "why": "has to в прошлом — *had to*.",
     "wrong": [
      {
       "a": [
        "Emma has to take the bus yesterday."
       ],
       "why": "Это было в прошлом — нужно *had to*."
      },
      {
       "a": [
        "Emma haded to take the bus yesterday.",
        "Emma has had to take the bus yesterday."
       ],
       "why": "Прошлое — просто *had to*."
      }
     ],
     "other": "Начни так: Emma had to …",
     "retry": {
      "src": "My dad has to work late today.",
      "task": "Замени today на yesterday.",
      "answers": [
       "My dad had to work late yesterday.",
       "Yesterday my dad had to work late."
      ],
      "why": "has to в прошлом — *had to*.",
      "wrong": [
       {
        "a": [
         "My dad has to work late yesterday."
        ],
        "why": "Это было в прошлом — нужно *had to*."
       },
       {
        "a": [
         "My dad haded to work late yesterday.",
         "My dad has had to work late yesterday."
        ],
        "why": "Прошлое — просто *had to*."
       }
      ],
      "other": "Начни так: My dad had to …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Дай совет",
   "say": "Соедини проблему с настойчивым советом.",
   "hint": "*You must…!* — «тебе обязательно надо…». Подумай, какой совет поможет в каждой ситуации.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've got a terrible cough.",
       "r": "You must see a doctor.",
       "why": "Сильный кашель — обязательно к врачу."
      },
      {
       "l": "My room is full of old plastic bottles.",
       "r": "You must take them to the recycling bin.",
       "why": "Пластиковые бутылки — в контейнер для переработки."
      },
      {
       "l": "I'm always tired in the morning.",
       "r": "You must go to bed earlier.",
       "why": "Устаёшь утром — ложись раньше."
      },
      {
       "l": "I love animals, but I don't know what to do at the weekend.",
       "r": "You must help at the animal shelter!",
       "why": "Любишь животных — помоги в приюте."
      },
      {
       "l": "I'm really cold.",
       "r": "You must put on a jumper.",
       "why": "Холодно — надень свитер."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I've got a bad toothache.",
        "r": "You must go to the dentist.",
        "why": "Болит зуб — обязательно к стоматологу."
       },
       {
        "l": "Our kitchen is full of old newspapers.",
        "r": "You must recycle them.",
        "why": "Старые газеты — в переработку."
       },
       {
        "l": "I've got a test tomorrow.",
        "r": "You must study tonight.",
        "why": "Завтра контрольная — позанимайся сегодня."
       },
       {
        "l": "I want to help the planet.",
        "r": "You must join our Green Club!",
        "why": "Хочешь помочь планете — вступай в «Зелёный клуб»."
       },
       {
        "l": "I'm so thirsty.",
        "r": "You must drink some water.",
        "why": "Хочется пить — выпей воды."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Где must не подходит?",
   "hint": "У must нет прошедшего времени. Ищи подсказку прошлого: yesterday, last…, ago.",
   "items": [
    {
     "q": "В трёх предложениях на месте пропуска может стоять must. В каком нельзя?",
     "cards": [
      {
       "t": "Yesterday I … stay at home.",
       "ok": true,
       "why": "*Yesterday* — прошлое. must здесь нельзя: Yesterday I *had to* stay at home."
      },
      {
       "t": "You … see this film!",
       "why": "Настойчивый совет — must подходит."
      },
      {
       "t": "Visitors … switch off their phones.",
       "why": "Правило — must подходит."
      },
      {
       "t": "We … protect wild animals.",
       "why": "Наш долг — must подходит."
      }
     ],
     "why": "У must нет прошедшего времени, поэтому с yesterday — только had to.",
     "retry": {
      "q": "В трёх предложениях на месте пропуска может стоять must. В каком нельзя?",
      "cards": [
       {
        "t": "Last week we … clean the classroom.",
        "ok": true,
        "why": "*Last week* — прошлое. must здесь нельзя: Last week we *had to* clean the classroom."
       },
       {
        "t": "You … try this ice cream!",
        "why": "Настойчивый совет — must подходит."
       },
       {
        "t": "Drivers … wear a seatbelt.",
        "why": "Правило, закон — must подходит."
       },
       {
        "t": "We … look after our planet.",
        "why": "Наш долг — must подходит."
       }
      ],
      "why": "У must нет прошедшего времени, поэтому с last week — только had to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "О прошлом — *had to* + глагол. must в прошлом не бывает.",
   "items": [
    {
     "ru": "Вчера нам пришлось ехать в школу на автобусе.",
     "words": [
      "yesterday",
      "we",
      "had",
      "to",
      "go",
      "to",
      "school",
      "by",
      "bus"
     ],
     "extra": [
      "must"
     ],
     "answer": "Yesterday we had to go to school by bus.",
     "alt": [
      "We had to go to school by bus yesterday."
     ],
     "why": "Прошлое — *had to*: we had to go.",
     "extraWhy": {
      "must": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
     },
     "other": "Начни с Yesterday we had to …",
     "retry": {
      "ru": "В прошлое воскресенье моей сестре пришлось помогать бабушке.",
      "words": [
       "last",
       "Sunday",
       "my",
       "sister",
       "had",
       "to",
       "help",
       "our",
       "grandma"
      ],
      "extra": [
       "must"
      ],
      "answer": "Last Sunday my sister had to help our grandma.",
      "alt": [
       "My sister had to help our grandma last Sunday."
      ],
      "why": "Прошлое — *had to*: my sister had to help.",
      "extraWhy": {
       "must": "У *must* нет прошедшего времени. О прошлом говорим *had to*."
      },
      "other": "Начни с Last Sunday my sister had to …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно (можно двумя словами).",
   "hint": "Найди подсказку времени. В прошлом — *had to*: у must прошедшего нет.",
   "items": [
    {
     "s": "Last week Tom must help his dad in the garden.",
     "bad": 3,
     "fix": [
      "had to"
     ],
     "why": "*Last week* — прошлое: Tom *had to* help.",
     "wrong": [
      {
       "a": [
        "musted"
       ],
       "why": "Формы musted нет. О прошлом — had to."
      },
      {
       "a": [
        "has to",
        "have to"
       ],
       "why": "Это о настоящем. А *last week* — прошлое: had to."
      }
     ],
     "retry": {
      "s": "Two days ago I must clean the fish tank.",
      "bad": 4,
      "fix": [
       "had to"
      ],
      "why": "*Two days ago* — прошлое: I *had to* clean.",
      "wrong": [
       {
        "a": [
         "musted"
        ],
        "why": "Формы musted нет. О прошлом — had to."
       },
       {
        "a": [
         "has to",
         "have to"
        ],
        "why": "Это о настоящем. А *two days ago* — прошлое: had to."
       }
      ]
     }
    },
    {
     "s": "Yesterday we have to walk home in the rain.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "*Yesterday* — прошлое: we *had* to walk.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "*has* — о настоящем (и с he/she/it). Здесь прошлое: had to."
      }
     ],
     "retry": {
      "s": "Last year my sister has to wear glasses.",
      "bad": 4,
      "fix": [
       "had"
      ],
      "why": "*Last year* — прошлое: she *had* to wear.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "*have* — о настоящем. *Last year* — прошлое: had to."
       }
      ]
     }
    }
   ]
  }
 ]
};
