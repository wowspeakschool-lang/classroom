/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-didnt-have-to-neednt",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "have to",
 "title": "didn't have to и needn't: «не пришлось» и «не нужно»",
 "memo": {
  "rule": "Говорим, что делать что-то *не обязательно*: можно, но не нужно. Сейчас или потом — {b:needn't} или {b:don't / doesn't need to}. В прошлом — {o:didn't have to}.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*Сейчас,\nпотом*",
     "{b:needn't} + глагол\n(для всех: I, he, they…)",
     "You {b:needn't} *call* the police.\nНе нужно звонить в полицию."
    ],
    [
     "*Сейчас,\nпотом*",
     "{b:don't / doesn't need to} + глагол",
     "She {b:doesn't need to} *worry*.\nЕй не нужно волноваться."
    ],
    [
     "*В прошлом*",
     "{o:didn't have to} + глагол",
     "We {o:didn't have to} *leave* the building.\nНам не нужно было выходить из здания."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не путай: needn't и mustn't",
    "head": [
     "",
     "Значит",
     "Пример"
    ],
    "rows": [
     [
      "{g:needn't}",
      "не нужно,\nно *можно*",
      "You {g:needn't} *run*. We've got time.\nНе нужно бежать, время есть."
     ],
     [
      "{r:mustn't}",
      "*нельзя*,\nзапрещено",
      "You {r:mustn't} *run* near the pool.\nУ бассейна бегать нельзя."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She needn't takes a coat.",
    "good": "She needn't take a coat.",
    "why": "После *needn't* — глагол как в словаре, без -s и без to."
   },
   {
    "bad": "He doesn't need take a torch.",
    "good": "He doesn't need to take a torch.",
    "why": "После *don't / doesn't need* — *to* + глагол."
   },
   {
    "bad": "Yesterday we needn't wait long.",
    "good": "Yesterday we didn't have to wait long.",
    "why": "О прошлом — *didn't have to*."
   }
  ],
  "remember": "{b:needn't} — без to: needn't *go*. {b:don't need} — с to: don't need *to go*. О прошлом — {o:didn't have to} go.",
  "note": "Вместо didn't have to можно сказать *didn't need to* — смысл тот же. Сделали всё-таки или нет — из этих слов не ясно. После didn't — *have*, а не had.",
  "examples": [
   {
    "en": "You needn't take an umbrella. It isn't going to rain.",
    "ru": "Не нужно брать зонт. Дождя не будет."
   },
   {
    "en": "He doesn't need to call an ambulance. It's only a small cut.",
    "ru": "Ему не нужно вызывать скорую. Это всего лишь небольшой порез."
   },
   {
    "en": "The fire alarm went off, but we didn't have to leave the classroom.",
    "ru": "Сработала пожарная сигнализация, но нам не пришлось выходить из класса."
   },
   {
    "en": "We didn't have to wait long for the police.",
    "ru": "Нам не пришлось долго ждать полицию."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "needn't, didn't have to или mustn't?",
   "hint": "Сейчас или потом не нужно — *needn't* (или don't need to). В прошлом не нужно было — *didn't have to*. Запрет «нельзя» — *mustn't*.",
   "items": [
    {
     "q": "The cut on your finger is very small. You ___ go to hospital.",
     "opts": [
      {
       "t": "needn't",
       "ok": true,
       "why": "Порез маленький — ехать в больницу сейчас *не нужно*: *needn't go*."
      },
      {
       "t": "didn't have to",
       "why": "*didn't have to* — о прошлом («не нужно было»). А здесь речь о том, что сейчас: *needn't*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя», запрет. В больницу ехать не запрещено, просто не нужно: *needn't*."
      }
     ],
     "retry": {
      "q": "The fire in the bin is out now. You ___ call the fire brigade.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "Огонь уже потух — звонить пожарным сейчас *не нужно*: *needn't call*."
       },
       {
        "t": "didn't have to",
        "why": "*didn't have to* — о прошлом («не нужно было»). А здесь речь о том, что сейчас: *needn't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя», запрет. Звонить пожарным не запрещено, просто не нужно: *needn't*."
       }
      ]
     }
    },
    {
     "q": "Luckily, the storm wasn't bad, so we ___ leave our house last night.",
     "opts": [
      {
       "t": "didn't have to",
       "ok": true,
       "why": "Last night — прошлое: «нам *не пришлось* уходить» — *didn't have to leave*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — о настоящем и будущем. А last night — прошлое: *didn't have to*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя», запрет. А здесь «не нужно было» в прошлом: *didn't have to*."
      }
     ],
     "retry": {
      "q": "The lift was working again, so Grandma ___ walk up to the tenth floor yesterday.",
      "opts": [
       {
        "t": "didn't have to",
        "ok": true,
        "why": "Yesterday — прошлое: «бабушке *не пришлось* идти пешком» — *didn't have to walk*."
       },
       {
        "t": "needn't",
        "why": "*needn't* — о настоящем и будущем. А yesterday — прошлое: *didn't have to*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя», запрет. А здесь «не нужно было» в прошлом: *didn't have to*."
       }
      ]
     }
    },
    {
     "q": "This is a very busy road. You ___ cross it when the light is red.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Переходить на красный *нельзя* — это запрет: *mustn't cross*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно, но можно». Переходить на красный не «необязательно» — это запрещено: *mustn't*."
      },
      {
       "t": "didn't have to",
       "why": "*didn't have to* — «не нужно было» в прошлом. А здесь правило и запрет: *mustn't*."
      }
     ],
     "retry": {
      "q": "The sea is dangerous today. You ___ swim when the red flag is up.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Купаться при красном флаге *нельзя* — это запрет: *mustn't swim*."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно, но можно». Купаться при красном флаге не «необязательно» — это запрещено: *mustn't*."
       },
       {
        "t": "didn't have to",
        "why": "*didn't have to* — «не нужно было» в прошлом. А здесь правило и запрет: *mustn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в прошлом?",
   "hint": "*needn't*, *don't / doesn't need to* — о настоящем и будущем. *didn't have to*, *didn't need to* — о прошлом.",
   "items": [
    {
     "cols": [
      "Не нужно (сейчас или потом)",
      "Не нужно было (в прошлом)"
     ],
     "cards": [
      {
       "t": "You needn't lock the window.",
       "c": 0,
       "why": "*needn't* — о настоящем и будущем: «не нужно запирать»."
      },
      {
       "t": "We didn't have to show our tickets.",
       "c": 1,
       "why": "*didn't have to* — о прошлом: «нам не нужно было показывать билеты»."
      },
      {
       "t": "He doesn't need to see a doctor.",
       "c": 0,
       "why": "*doesn't need to* — о настоящем: «ему не нужно к врачу»."
      },
      {
       "t": "They didn't need to call for help.",
       "c": 1,
       "why": "*didn't need to* — тоже прошлое, как didn't have to."
      },
      {
       "t": "You don't need to bring a map tomorrow.",
       "c": 0,
       "why": "*don't need to* + tomorrow — о будущем."
      },
      {
       "t": "I didn't have to stay in hospital.",
       "c": 1,
       "why": "*didn't have to* — о прошлом: «мне не пришлось оставаться в больнице»."
      }
     ],
     "why": "needn't и don't / doesn't need to — сейчас или потом; didn't have to и didn't need to — в прошлом.",
     "retry": {
      "cols": [
       "Не нужно (сейчас или потом)",
       "Не нужно было (в прошлом)"
      ],
      "cards": [
       {
        "t": "She needn't wear a helmet here.",
        "c": 0,
        "why": "*needn't* — о настоящем: «здесь ей не нужно надевать шлем»."
       },
       {
        "t": "We didn't have to wait for the bus.",
        "c": 1,
        "why": "*didn't have to* — о прошлом: «нам не пришлось ждать автобус»."
       },
       {
        "t": "Tom doesn't need to stay at home.",
        "c": 0,
        "why": "*doesn't need to* — о настоящем: «Тому не нужно сидеть дома»."
       },
       {
        "t": "I didn't need to use the first-aid kit.",
        "c": 1,
        "why": "*didn't need to* — тоже прошлое, как didn't have to."
       },
       {
        "t": "You don't need to come early next week.",
        "c": 0,
        "why": "*don't need to* + next week — о будущем."
       },
       {
        "t": "They didn't have to leave the building.",
        "c": 1,
        "why": "*didn't have to* — о прошлом: «им не пришлось выходить из здания»."
       }
      ],
      "why": "needn't и don't / doesn't need to — сейчас или потом; didn't have to и didn't need to — в прошлом."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши, чего делать не нужно",
   "hint": "Сейчас или потом — *needn't* (без to) или *don't / doesn't need to*. О прошлом — *didn't have to*.",
   "items": [
    {
     "q": "Don't panic! The spider is harmless. You ___ be scared of it.",
     "answers": [
      "needn't",
      "need not",
      "don't need to",
      "do not need to"
     ],
     "why": "Бояться сейчас *не нужно*: *needn't be* (или don't need to be).",
     "wrong": [
      {
       "a": [
        "didn't have to",
        "didn't need to"
       ],
       "why": "Это о прошлом. А паук здесь, сейчас: *needn't*."
      },
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». Бояться не запрещено, просто не нужно: *needn't*."
      },
      {
       "a": [
        "needn't to"
       ],
       "why": "После *needn't* — без to: needn't *be*."
      },
      {
       "a": [
        "don't need"
       ],
       "why": "После *don't need* нужно *to*: don't need *to* be."
      }
     ],
     "other": "Сейчас не нужно — needn't (без to) или don't need to.",
     "retry": {
      "q": "Relax! The dog won't bite you. You ___ be afraid.",
      "answers": [
       "needn't",
       "need not",
       "don't need to",
       "do not need to"
      ],
      "why": "Бояться сейчас *не нужно*: *needn't be* (или don't need to be).",
      "wrong": [
       {
        "a": [
         "didn't have to",
         "didn't need to"
        ],
        "why": "Это о прошлом. А собака здесь, сейчас: *needn't*."
       },
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». Бояться не запрещено, просто не нужно: *needn't*."
       },
       {
        "a": [
         "needn't to"
        ],
        "why": "После *needn't* — без to: needn't *be*."
       },
       {
        "a": [
         "don't need"
        ],
        "why": "После *don't need* нужно *to*: don't need *to* be."
       }
      ],
      "other": "Сейчас не нужно — needn't (без to) или don't need to."
     }
    },
    {
     "q": "There was a lot of smoke, but luckily we ___ call the fire brigade. The fire went out by itself.",
     "answers": [
      "didn't have to",
      "did not have to",
      "didn't need to",
      "did not need to"
     ],
     "why": "Это прошлое (was, went out): «нам *не пришлось* звонить» — *didn't have to call*.",
     "wrong": [
      {
       "a": [
        "needn't",
        "need not",
        "don't need to",
        "don't have to"
       ],
       "why": "Так говорят о настоящем и будущем. А пожар уже был: *didn't have to*."
      },
      {
       "a": [
        "didn't had to",
        "didn't has to"
       ],
       "why": "После *didn't* — *have*, а не had: didn't have to."
      },
      {
       "a": [
        "hadn't to"
       ],
       "why": "Так не говорят. «Не нужно было» — *didn't have to*."
      }
     ],
     "other": "О прошлом — didn't have to + глагол.",
     "retry": {
      "q": "Dad hurt his arm, but it wasn't broken, so he ___ stay in hospital.",
      "answers": [
       "didn't have to",
       "did not have to",
       "didn't need to",
       "did not need to"
      ],
      "why": "Это прошлое (hurt, wasn't): «ему *не пришлось* оставаться в больнице» — *didn't have to stay*.",
      "wrong": [
       {
        "a": [
         "needn't",
         "need not",
         "doesn't need to",
         "doesn't have to"
        ],
        "why": "Так говорят о настоящем и будущем. А это уже было: *didn't have to*."
       },
       {
        "a": [
         "didn't had to",
         "didn't has to"
        ],
        "why": "После *didn't* — *have*, а не had: didn't have to."
       },
       {
        "a": [
         "hadn't to"
        ],
        "why": "Так не говорят. «Не нужно было» — *didn't have to*."
       }
      ],
      "other": "О прошлом — didn't have to + глагол."
     }
    },
    {
     "q": "Our guide has got a map, so Jack doesn't ___ to bring one.",
     "answers": [
      "need",
      "have"
     ],
     "why": "*doesn't need to* — «не нужно»: после doesn't — *need* без -s (можно и doesn't have to).",
     "wrong": [
      {
       "a": [
        "needs",
        "has"
       ],
       "why": "После *doesn't* глагол без -s: doesn't *need* to."
      },
      {
       "a": [
        "needn't"
       ],
       "why": "*needn't* не ставят после doesn't: или Jack *needn't* bring one, или Jack doesn't *need* to bring one."
      }
     ],
     "other": "После doesn't — need (без -s), потом to.",
     "retry": {
      "q": "The hotel gives you towels, so you don't ___ to pack any.",
      "answers": [
       "need",
       "have"
      ],
      "why": "*don't need to* — «не нужно»: после don't — *need* (можно и don't have to).",
      "wrong": [
       {
        "a": [
         "needs",
         "has"
        ],
        "why": "После *don't* глагол без -s: don't *need* to."
       },
       {
        "a": [
         "needn't"
        ],
        "why": "*needn't* не ставят после don't: или you *needn't* pack any, или you don't *need* to pack any."
       }
      ],
      "other": "После don't — need, потом to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Скалодром",
   "hint": "Сейчас или потом не нужно — *needn't* (или don't need to). В прошлом не нужно было — *didn't have to*. Запрет «нельзя» — *mustn't*.",
   "items": [
    {
     "names": [
      "Mike",
      "Kate"
     ],
     "scene": "Майк завтра впервые идёт на скалодром. Кейт была там на прошлой неделе.",
     "lines": [
      {
       "who": 0,
       "t": "I'm going to the climbing centre tomorrow. Do I need to take a helmet?"
      },
      {
       "who": 1,
       "t": "No, you ___ take one. They give you everything there.",
       "opts": [
        {
         "t": "needn't",
         "ok": true,
         "why": "Завтра — будущее: «тебе *не нужно* брать шлем» — *needn't take*."
        },
        {
         "t": "didn't have to",
         "why": "*didn't have to* — о прошлом. А Майк идёт завтра: *needn't*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Брать шлем не запрещено, просто не нужно: *needn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. Did you have to pay much last week?"
      },
      {
       "who": 1,
       "t": "No, we ___ pay at all. It was a free day!",
       "opts": [
        {
         "t": "didn't have to",
         "ok": true,
         "why": "Last week — прошлое: «нам *не пришлось* платить» — *didn't have to pay*."
        },
        {
         "t": "needn't",
         "why": "*needn't* — о настоящем и будущем. А это было на прошлой неделе: *didn't have to*."
        },
        {
         "t": "don't need to",
         "why": "*don't need to* — о настоящем. А это было на прошлой неделе: *didn't have to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! And do beginners have to book a lesson?"
      },
      {
       "who": 1,
       "t": "No, beginners ___ book a lesson. An instructor is always there.",
       "opts": [
        {
         "t": "don't need to",
         "ok": true,
         "why": "Правило сейчас, beginners — много людей: *don't need to book*."
        },
        {
         "t": "doesn't need to",
         "why": "*doesn't* — только с he / she / it. Beginners — много людей: *don't need to*."
        },
        {
         "t": "didn't have to",
         "why": "*didn't have to* — о прошлом. А это правило, которое действует сейчас: *don't need to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Anything else?"
      },
      {
       "who": 1,
       "t": "Yes! You ___ forget your trainers. You can't climb in boots.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Забывать кроссовки *нельзя* — без них не пустят: *mustn't forget*."
        },
        {
         "t": "needn't",
         "why": "*needn't* — «не нужно, но можно». Но без кроссовок лазать нельзя: *mustn't forget*."
        },
        {
         "t": "didn't have to",
         "why": "*didn't have to* — о прошлом. А Кейт предупреждает на будущее: *mustn't forget*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Got it. Thanks, Kate!"
      }
     ],
     "why": "needn't take (завтра не нужно), didn't have to pay (на прошлой неделе не пришлось), don't need to book (правило: не нужно), mustn't forget (нельзя).",
     "retry": {
      "names": [
       "Sam",
       "Lucy"
      ],
      "scene": "Сэм в субботу идёт в поход в горы. Люси ходила туда в прошлом месяце.",
      "lines": [
       {
        "who": 0,
        "t": "I'm going hiking in the mountains on Saturday. Do I need to take a tent?"
       },
       {
        "who": 1,
        "t": "No, you ___ take a tent. You'll sleep in a mountain hut.",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Суббота — будущее: «тебе *не нужно* брать палатку» — *needn't take*."
         },
         {
          "t": "didn't have to",
          "why": "*didn't have to* — о прошлом. А поход в субботу: *needn't*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». Брать палатку не запрещено, просто не нужно: *needn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you have to carry a lot of food last month?"
       },
       {
        "who": 1,
        "t": "No, we ___ carry much. The hut had a kitchen.",
        "opts": [
         {
          "t": "didn't have to",
          "ok": true,
          "why": "Last month — прошлое: «нам *не пришлось* нести много» — *didn't have to carry*."
         },
         {
          "t": "needn't",
          "why": "*needn't* — о настоящем и будущем. А это было в прошлом месяце: *didn't have to*."
         },
         {
          "t": "don't need to",
          "why": "*don't need to* — о настоящем. А это было в прошлом месяце: *didn't have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And do hikers have to bring sleeping bags?"
       },
       {
        "who": 1,
        "t": "No, hikers ___ bring them. There are blankets in the hut.",
        "opts": [
         {
          "t": "don't need to",
          "ok": true,
          "why": "Правило сейчас, hikers — много людей: *don't need to bring*."
         },
         {
          "t": "doesn't need to",
          "why": "*doesn't* — только с he / she / it. Hikers — много людей: *don't need to*."
         },
         {
          "t": "didn't have to",
          "why": "*didn't have to* — о прошлом. А это правило, которое действует сейчас: *don't need to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Anything else?"
       },
       {
        "who": 1,
        "t": "Yes! You ___ leave the path. It's dangerous.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Сходить с тропы *нельзя* — опасно: *mustn't leave*."
         },
         {
          "t": "needn't",
          "why": "*needn't* — «не нужно, но можно». Но сходить с тропы опасно, это запрет: *mustn't leave*."
         },
         {
          "t": "didn't have to",
          "why": "*didn't have to* — о прошлом. А Люси предупреждает на будущее: *mustn't leave*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Got it. Thanks, Lucy!"
       }
      ],
      "why": "needn't take (в субботу не нужно), didn't have to carry (в прошлом месяце не пришлось), don't need to bring (правило: не нужно), mustn't leave (нельзя)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи короче",
   "hint": "Сейчас — *needn't* + глагол без to. О прошлом — *didn't have to* + глагол.",
   "items": [
    {
     "src": "It isn't necessary for you to bring any food.",
     "task": "Скажи то же с needn't. Начни с You.",
     "answers": [
      "You needn't bring any food.",
      "You need not bring any food."
     ],
     "why": "«Нет необходимости» сейчас (isn't) — *You needn't bring*: после needn't глагол без to.",
     "wrong": [
      {
       "a": [
        "You needn't to bring any food."
       ],
       "why": "После *needn't* — без to: needn't *bring*."
      },
      {
       "a": [
        "You didn't have to bring any food."
       ],
       "why": "Так было бы о прошлом. А здесь isn't — настоящее: *needn't*."
      },
      {
       "a": [
        "You mustn't bring any food."
       ],
       "why": "*mustn't* — «нельзя». А здесь «не нужно»: *needn't*."
      }
     ],
     "other": "Начни с You needn't, потом глагол без to.",
     "retry": {
      "src": "It isn't necessary for you to call a taxi.",
      "task": "Скажи то же с needn't. Начни с You.",
      "answers": [
       "You needn't call a taxi.",
       "You need not call a taxi."
      ],
      "why": "«Нет необходимости» сейчас (isn't) — *You needn't call*: после needn't глагол без to.",
      "wrong": [
       {
        "a": [
         "You needn't to call a taxi."
        ],
        "why": "После *needn't* — без to: needn't *call*."
       },
       {
        "a": [
         "You didn't have to call a taxi."
        ],
        "why": "Так было бы о прошлом. А здесь isn't — настоящее: *needn't*."
       },
       {
        "a": [
         "You mustn't call a taxi."
        ],
        "why": "*mustn't* — «нельзя». А здесь «не нужно»: *needn't*."
       }
      ],
      "other": "Начни с You needn't, потом глагол без to."
     }
    },
    {
     "src": "It wasn't necessary for us to stay at the police station.",
     "task": "Скажи то же с didn't have to. Начни с We.",
     "answers": [
      "We didn't have to stay at the police station.",
      "We did not have to stay at the police station."
     ],
     "why": "wasn't — прошлое: *We didn't have to stay*.",
     "wrong": [
      {
       "a": [
        "We needn't stay at the police station."
       ],
       "why": "*needn't* — о настоящем. А wasn't — прошлое: *didn't have to*."
      },
      {
       "a": [
        "We didn't had to stay at the police station."
       ],
       "why": "После *didn't* — *have*, а не had."
      },
      {
       "a": [
        "We hadn't to stay at the police station."
       ],
       "why": "Так не говорят. «Не нужно было» — *didn't have to*."
      }
     ],
     "other": "Начни с We didn't have to, потом глагол.",
     "retry": {
      "src": "It wasn't necessary for them to wait for the bus.",
      "task": "Скажи то же с didn't have to. Начни с They.",
      "answers": [
       "They didn't have to wait for the bus.",
       "They did not have to wait for the bus."
      ],
      "why": "wasn't — прошлое: *They didn't have to wait*.",
      "wrong": [
       {
        "a": [
         "They needn't wait for the bus."
        ],
        "why": "*needn't* — о настоящем. А wasn't — прошлое: *didn't have to*."
       },
       {
        "a": [
         "They didn't had to wait for the bus."
        ],
        "why": "После *didn't* — *have*, а не had."
       },
       {
        "a": [
         "They hadn't to wait for the bus."
        ],
        "why": "Так не говорят. «Не нужно было» — *didn't have to*."
       }
      ],
      "other": "Начни с They didn't have to, потом глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что делать не обязательно?",
   "hint": "*needn't*, *don't need to*, *didn't have to* — не обязательно. *have to* — надо. *mustn't* — нельзя.",
   "items": [
    {
     "task": "Нажми на все действия (глаголы), которые делать *не обязательно*.",
     "text": "At the swimming pool you have to wear a cap, but you needn't bring your own. Children don't need to book a lesson. You mustn't run near the water. Last Sunday we didn't have to queue at all.",
     "ok": [
      13,
      20,
      35
     ],
     "notes": {
      "7": "*have to wear* — надевать шапочку *обязательно*.",
      "25": "*mustn't run* — бегать *нельзя*. Это запрет, а не «не обязательно».",
      "13": "*needn't bring* — приносить свою не нужно.",
      "20": "*don't need to book* — записываться не нужно.",
      "35": "*didn't have to queue* — стоять в очереди не пришлось."
     },
     "why": "Не обязательно: needn't bring, don't need to book, didn't have to queue. А have to wear — надо, mustn't run — нельзя.",
     "retry": {
      "task": "Нажми на все действия (глаголы), которые делать *не обязательно*.",
      "text": "At the museum you have to leave your bag in the cloakroom, but you needn't pay for it. Students don't need to buy a ticket. You mustn't touch the paintings. Yesterday we didn't have to wait at the entrance.",
      "ok": [
       15,
       22,
       35
      ],
      "notes": {
       "6": "*have to leave* — оставить сумку *обязательно*.",
       "27": "*mustn't touch* — трогать картины *нельзя*. Это запрет, а не «не обязательно».",
       "15": "*needn't pay* — платить не нужно.",
       "22": "*don't need to buy* — покупать билет не нужно.",
       "35": "*didn't have to wait* — ждать не пришлось."
      },
      "why": "Не обязательно: needn't pay, don't need to buy, didn't have to wait. А have to leave — надо, mustn't touch — нельзя."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "После *needn't* — глагол как в словаре. О прошлом — *didn't have to*.",
   "items": [
    {
     "s": "Your sister needn't takes a coat today.",
     "bad": 3,
     "fix": [
      "take"
     ],
     "why": "После *needn't* — глагол как в словаре, без -s: needn't *take*.",
     "wrong": [
      {
       "a": [
        "to take",
        "taking"
       ],
       "why": "После *needn't* — просто глагол, без to и без -ing: *take*."
      }
     ],
     "pick": {
      "2": "*needn't* — верно: сегодня не нужно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Your brother needn't brings his passport.",
      "bad": 3,
      "fix": [
       "bring"
      ],
      "why": "После *needn't* — глагол как в словаре, без -s: needn't *bring*.",
      "wrong": [
       {
        "a": [
         "to bring",
         "bringing"
        ],
        "why": "После *needn't* — просто глагол, без to и без -ing: *bring*."
       }
      ],
      "pick": {
       "2": "*needn't* — верно: не нужно. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Last year we needn't wear a school uniform.",
     "bad": 3,
     "fix": [
      "didn't have to",
      "didn't need to",
      "did not have to",
      "did not need to"
     ],
     "why": "Last year — прошлое: *didn't have to wear*.",
     "wrong": [
      {
       "a": [
        "don't have to",
        "don't need to",
        "doesn't need to"
       ],
       "why": "Это настоящее. А last year — прошлое: *didn't have to*."
      },
      {
       "a": [
        "mustn't"
       ],
       "why": "*mustn't* — «нельзя». А здесь «не нужно было»: *didn't have to*."
      }
     ],
     "pick": {
      "4": "*wear* — верно: глагол без изменений. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Yesterday Ann needn't get up early.",
      "bad": 2,
      "fix": [
       "didn't have to",
       "didn't need to",
       "did not have to",
       "did not need to"
      ],
      "why": "Yesterday — прошлое: *didn't have to get up*.",
      "wrong": [
       {
        "a": [
         "don't have to",
         "doesn't need to",
         "doesn't have to"
        ],
        "why": "Это настоящее. А yesterday — прошлое: *didn't have to*."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "*mustn't* — «нельзя». А здесь «не нужно было»: *didn't have to*."
       }
      ],
      "pick": {
       "3": "*get up* — верно: глагол без изменений. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "needn't + глагол без to; don't / doesn't need *to* + глагол; о прошлом — didn't have to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "You needn't phone me tonight.",
       "ok": true,
       "why": "Всё верно: needn't + глагол без to.",
       "brief": "needn't + phone."
      },
      {
       "s": "She doesn't needs to hurry.",
       "ok": false,
       "why": "После *doesn't* — *need* без -s: She doesn't need to hurry.",
       "brief": "doesn't need, без -s."
      },
      {
       "s": "We didn't have to call an ambulance.",
       "ok": true,
       "why": "Всё верно: прошлое — didn't have to call.",
       "brief": "Прошлое — didn't have to."
      },
      {
       "s": "Yesterday I needn't go to school.",
       "ok": false,
       "why": "Yesterday — прошлое: I *didn't have to* go to school.",
       "brief": "Прошлое — didn't have to."
      },
      {
       "s": "You don't need to bring your bike.",
       "ok": true,
       "why": "Всё верно: don't need *to* + глагол.",
       "brief": "don't need to + глагол."
      },
      {
       "s": "They didn't had to wait.",
       "ok": false,
       "why": "После *didn't* — *have*: They didn't have to wait.",
       "brief": "didn't have, не had."
      }
     ],
     "why": "needn't + глагол; don't / doesn't need to + глагол; прошлое — didn't have to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "He needn't come to the meeting.",
        "ok": true,
        "why": "Всё верно: needn't + глагол без to.",
        "brief": "needn't + come."
       },
       {
        "s": "My dad doesn't needs to work today.",
        "ok": false,
        "why": "После *doesn't* — *need* без -s: My dad doesn't need to work today.",
        "brief": "doesn't need, без -s."
       },
       {
        "s": "I didn't have to pay for the lesson.",
        "ok": true,
        "why": "Всё верно: прошлое — didn't have to pay.",
        "brief": "Прошлое — didn't have to."
       },
       {
        "s": "Last night we needn't cook dinner.",
        "ok": false,
        "why": "Last night — прошлое: we *didn't have to* cook dinner.",
        "brief": "Прошлое — didn't have to."
       },
       {
        "s": "You don't need to explain.",
        "ok": true,
        "why": "Всё верно: don't need *to* + глагол.",
        "brief": "don't need to + глагол."
       },
       {
        "s": "She didn't had to stay late.",
        "ok": false,
        "why": "После *didn't* — *have*: She didn't have to stay late.",
        "brief": "didn't have, не had."
       }
      ],
      "why": "needn't + глагол; don't / doesn't need to + глагол; прошлое — didn't have to."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "«Не нужно» — needn't, don't need to, didn't have to. «Нельзя» — mustn't.",
   "items": [
    {
     "q": "Четыре фразы значат «не нужно (было)». Какая значит другое?",
     "cards": [
      {
       "t": "mustn't shout",
       "ok": true,
       "why": "*mustn't* — «нельзя», запрет: кричать нельзя."
      },
      {
       "t": "needn't shout",
       "why": "*needn't* — «не нужно кричать», но можно."
      },
      {
       "t": "don't need to shout",
       "why": "*don't need to* — «не нужно кричать»."
      },
      {
       "t": "didn't have to shout",
       "why": "*didn't have to* — «не нужно было кричать» (прошлое)."
      },
      {
       "t": "doesn't need to shout",
       "why": "*doesn't need to* — «ему / ей не нужно кричать»."
      }
     ],
     "why": "needn't, don't / doesn't need to, didn't have to — нет необходимости. mustn't — запрет.",
     "retry": {
      "q": "Четыре фразы значат «не нужно (было)». Какая значит другое?",
      "cards": [
       {
        "t": "mustn't run",
        "ok": true,
        "why": "*mustn't* — «нельзя», запрет: бегать нельзя."
       },
       {
        "t": "needn't run",
        "why": "*needn't* — «не нужно бежать», но можно."
       },
       {
        "t": "don't need to run",
        "why": "*don't need to* — «не нужно бежать»."
       },
       {
        "t": "didn't have to run",
        "why": "*didn't have to* — «не нужно было бежать» (прошлое)."
       },
       {
        "t": "didn't need to run",
        "why": "*didn't need to* — тоже «не нужно было бежать» (прошлое)."
       }
      ],
      "why": "needn't, don't need to, didn't have to, didn't need to — нет необходимости. mustn't — запрет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "needn't + глагол без to. О прошлом — didn't have to + глагол.",
   "items": [
    {
     "ru": "Тебе не нужно звонить в полицию.",
     "words": [
      "you",
      "needn't",
      "call",
      "the",
      "police"
     ],
     "extra": [
      "to"
     ],
     "answer": "You needn't call the police.",
     "why": "«Не нужно» сейчас — *needn't* + глагол без to: needn't call.",
     "extraWhy": {
      "to": "После *needn't* — без to: needn't call."
     },
     "wrong": [
      {
       "a": "You call needn't the police.",
       "why": "Сначала *needn't*, потом глагол: needn't call."
      }
     ],
     "other": "Начни с You needn't, потом глагол.",
     "retry": {
      "ru": "Тебе не нужно брать фонарик.",
      "words": [
       "you",
       "needn't",
       "take",
       "a",
       "torch"
      ],
      "extra": [
       "to"
      ],
      "answer": "You needn't take a torch.",
      "why": "«Не нужно» сейчас — *needn't* + глагол без to: needn't take.",
      "extraWhy": {
       "to": "После *needn't* — без to: needn't take."
      },
      "wrong": [
       {
        "a": "You take needn't a torch.",
        "why": "Сначала *needn't*, потом глагол: needn't take."
       }
      ],
      "other": "Начни с You needn't, потом глагол."
     }
    },
    {
     "ru": "Нам не пришлось ждать скорую.",
     "words": [
      "we",
      "didn't",
      "have",
      "to",
      "wait",
      "for",
      "the",
      "ambulance"
     ],
     "extra": [
      "had"
     ],
     "answer": "We didn't have to wait for the ambulance.",
     "why": "О прошлом — *didn't have to* + глагол: didn't have to wait.",
     "extraWhy": {
      "had": "После *didn't* — *have*, а не had."
     },
     "wrong": [
      {
       "a": "We didn't to have wait for the ambulance.",
       "why": "Порядок такой: didn't *have to* wait."
      }
     ],
     "other": "Начни с We didn't have to, потом wait for the ambulance.",
     "retry": {
      "ru": "Ей не пришлось оставаться в больнице.",
      "words": [
       "she",
       "didn't",
       "have",
       "to",
       "stay",
       "in",
       "hospital"
      ],
      "extra": [
       "had"
      ],
      "answer": "She didn't have to stay in hospital.",
      "why": "О прошлом — *didn't have to* + глагол: didn't have to stay.",
      "extraWhy": {
       "had": "После *didn't* — *have*, а не had."
      },
      "wrong": [
       {
        "a": "She didn't to have stay in hospital.",
        "why": "Порядок такой: didn't *have to* stay."
       }
      ],
      "other": "Начни с She didn't have to, потом stay in hospital."
     }
    }
   ]
  }
 ]
};
