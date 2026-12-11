/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-prefer-rather",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Expressing preference (prefer / would rather)",
 "title": "I'd prefer to…, I'd rather…: что выберу сейчас",
 "memo": {
  "rule": "Что я выберу *сейчас, в этот раз*: I'd like / I'd love / I'd prefer {b:to} + глагол, I'd rather + глагол {r:без to}. А *prefer to … rather than …* — о том, что выбираешь всегда.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "Хочу,\nвыбираю\nсейчас",
     "*I'd like / I'd love / I'd prefer*\n+ {b:to} + глагол",
     "I'd prefer {b:to} stay in tonight.\nЯ бы предпочёл сегодня остаться дома."
    ],
    [
     "Лучше бы…\nсейчас",
     "*I'd rather* + глагол\n(без to)",
     "I'd rather {g:stay} in tonight.\nЯ бы лучше остался сегодня дома."
    ],
    [
     "Всегда,\nвообще",
     "*prefer* + {b:to} + глагол",
     "I prefer {b:to} cycle to school.\nЯ предпочитаю ездить в школу на велосипеде."
    ]
   ]
  },
  "tables": [
   {
    "title": "«чем» — а не другое",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "I'd rather …\n{p:than} …",
      "I'd rather walk {p:than} take the bus.\nЯ бы лучше пошёл пешком, чем поехал на автобусе."
     ],
     [
      "(I'd) prefer to …\n{p:rather than} …",
      "I'd prefer to walk {p:rather than} take the bus.\nЯ бы предпочёл пойти пешком, а не ехать на автобусе."
     ],
     [
      "I'd prefer + вещь\n{p:rather than} + вещь",
      "I'd prefer tea {p:rather than} coffee.\nЯ бы предпочёл чай, а не кофе."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'd rather to stay at home.",
    "good": "I'd rather stay at home.",
    "why": "После *I'd rather* — глагол без to."
   },
   {
    "bad": "I'd prefer go out.",
    "good": "I'd prefer to go out.",
    "why": "После *I'd prefer* (и I'd like, I'd love) — *to* + глагол."
   },
   {
    "bad": "I'd rather walk then take the bus.",
    "good": "I'd rather walk than take the bus.",
    "why": "«чем» — *than* (с а), а не then («потом»)."
   }
  ],
  "remember": "I'd rather — *без to*: I'd rather {g:go}. I'd like / I'd love / I'd prefer — {b:с to}: I'd prefer {b:to go}. После rather than и than — глагол без to: than {g:take}.",
  "note": "I'd = I would. Вопрос: Would you like to come? Would you rather stay or go? Would you prefer tea or coffee?",
  "examples": [
   {
    "en": "Would you like to come shopping with me?",
    "ru": "Хочешь пойти со мной по магазинам?"
   },
   {
    "en": "I'd love to, but I'd rather go on Sunday.",
    "ru": "С удовольствием, но я бы лучше пошёл в воскресенье."
   },
   {
    "en": "I'd prefer to save my money rather than buy new trainers.",
    "ru": "Я бы предпочёл накопить деньги, а не покупать новые кроссовки."
   },
   {
    "en": "My brother prefers to play football rather than watch it.",
    "ru": "Мой брат предпочитает играть в футбол, а не смотреть его."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "I'd rather — без to. I'd like / I'd love / I'd prefer — с to. «чем» после I'd prefer — *rather than*.",
   "items": [
    {
     "q": "It's so hot! I'd rather ___ to the beach than stay in the city.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "После *I'd rather* — глагол без to: I'd rather *go*."
      },
      {
       "t": "to go",
       "why": "После *I'd rather* to не ставят: I'd rather *go*."
      },
      {
       "t": "going",
       "why": "После *I'd rather* — простой глагол без -ing: *go*."
      }
     ],
     "retry": {
      "q": "It's raining. I'd rather ___ a taxi than walk home.",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "После *I'd rather* — глагол без to: I'd rather *take*."
       },
       {
        "t": "to take",
        "why": "После *I'd rather* to не ставят: I'd rather *take*."
       },
       {
        "t": "taking",
        "why": "После *I'd rather* — простой глагол без -ing: *take*."
       }
      ]
     }
    },
    {
     "q": "Thanks for inviting me, but I'd prefer ___ at home this evening.",
     "opts": [
      {
       "t": "to stay",
       "ok": true,
       "why": "После *I'd prefer* — to + глагол: *to stay*."
      },
      {
       "t": "stay",
       "why": "После *I'd prefer* нужно *to*: I'd prefer *to stay*. Без to — только после I'd rather."
      },
      {
       "t": "stays",
       "why": "После *I'd prefer* — to + глагол: *to stay*."
      }
     ],
     "retry": {
      "q": "Would you prefer ___ by train or by plane?",
      "opts": [
       {
        "t": "to travel",
        "ok": true,
        "why": "После *would prefer* — to + глагол: *to travel*."
       },
       {
        "t": "travel",
        "why": "После *would prefer* нужно *to*: *to travel*. Без to — только после would rather."
       },
       {
        "t": "travels",
        "why": "После *would prefer* — to + глагол: *to travel*."
       }
      ]
     }
    },
    {
     "q": "I'd prefer a cheese sandwich ___ a burger, please.",
     "opts": [
      {
       "t": "rather than",
       "ok": true,
       "why": "*I'd prefer* A *rather than* B: «а не»."
      },
      {
       "t": "than",
       "why": "Просто *than* — после I'd rather. С *I'd prefer* — *rather than*."
      },
      {
       "t": "as",
       "why": "*as* здесь не подходит. С *I'd prefer* — *rather than*."
      }
     ],
     "retry": {
      "q": "I'd prefer pasta ___ rice tonight.",
      "opts": [
       {
        "t": "rather than",
        "ok": true,
        "why": "*I'd prefer* A *rather than* B: «а не»."
       },
       {
        "t": "than",
        "why": "Просто *than* — после I'd rather. С *I'd prefer* — *rather than*."
       },
       {
        "t": "as",
        "why": "*as* здесь не подходит. С *I'd prefer* — *rather than*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Всегда или в этот раз?",
   "say": "Разложи предложения: человек говорит о привычке или о том, что выберет сейчас?",
   "hint": "*prefer* (без 'd) — вообще, всегда. *I'd prefer, I'd rather, I'd like, Would you like…?* — сейчас, в этот раз.",
   "items": [
    {
     "cols": [
      "Вообще, всегда",
      "Сейчас, в этот раз"
     ],
     "why": "prefer — о привычке, вообще; I'd (= I would) prefer / rather / like — о выборе сейчас.",
     "cards": [
      {
       "t": "I prefer to cycle to school rather than take the bus.",
       "c": 0,
       "why": "*prefer* без 'd — так бывает всегда."
      },
      {
       "t": "My dad prefers to cook at home rather than eat out.",
       "c": 0,
       "why": "*prefers* — его привычка, вообще."
      },
      {
       "t": "Kate prefers to save her money rather than spend it.",
       "c": 0,
       "why": "*prefers* — так Кейт делает всегда."
      },
      {
       "t": "I'd prefer to stay in tonight — I'm tired.",
       "c": 1,
       "why": "*I'd prefer* + tonight — выбор на этот вечер."
      },
      {
       "t": "I'd rather have pizza than pasta today.",
       "c": 1,
       "why": "*I'd rather* + today — выбор на сегодня."
      },
      {
       "t": "Would you like to come shopping with me now?",
       "c": 1,
       "why": "*Would you like* + now — предложение сейчас."
      }
     ],
     "retry": {
      "cols": [
       "Вообще, всегда",
       "Сейчас, в этот раз"
      ],
      "why": "prefer — о привычке, вообще; I'd (= I would) prefer / rather / like — о выборе сейчас.",
      "cards": [
       {
        "t": "I prefer to walk rather than drive.",
        "c": 0,
        "why": "*prefer* без 'd — так бывает всегда."
       },
       {
        "t": "My sister prefers to read e-books rather than buy paper ones.",
        "c": 0,
        "why": "*prefers* — её привычка."
       },
       {
        "t": "Our grandparents prefer to stay at home in the evenings.",
        "c": 0,
        "why": "*prefer* + in the evenings — обычно, всегда."
       },
       {
        "t": "I'd rather watch a comedy than a horror film tonight.",
        "c": 1,
        "why": "*I'd rather* + tonight — выбор на этот вечер."
       },
       {
        "t": "I'd prefer to sit by the window, please.",
        "c": 1,
        "why": "*I'd prefer* — просьба сейчас."
       },
       {
        "t": "I'd love to go to the concert on Saturday!",
        "c": 1,
        "why": "*I'd love* — хочу сейчас, на эту субботу."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме или пропущенное слово.",
   "hint": "I'd rather + глагол без to. I'd like / I'd love / I'd prefer + to + глагол. После I'd rather «чем» — *than*.",
   "items": [
    {
     "q": "I'm really tired. I'd rather ___ (stay) in tonight.",
     "answers": [
      "stay"
     ],
     "why": "После *I'd rather* — глагол без to: *stay*.",
     "wrong": [
      {
       "a": [
        "to stay"
       ],
       "why": "После *I'd rather* to не ставят: *stay*."
      },
      {
       "a": [
        "staying",
        "stays"
       ],
       "why": "После *I'd rather* — простой глагол: *stay*."
      }
     ],
     "other": "Нужен глагол без to.",
     "retry": {
      "q": "It's cold outside. I'd rather ___ (watch) a film at home.",
      "answers": [
       "watch"
      ],
      "why": "После *I'd rather* — глагол без to: *watch*.",
      "wrong": [
       {
        "a": [
         "to watch"
        ],
        "why": "После *I'd rather* to не ставят: *watch*."
       },
       {
        "a": [
         "watching",
         "watches"
        ],
        "why": "После *I'd rather* — простой глагол: *watch*."
       }
      ],
      "other": "Нужен глагол без to."
     }
    },
    {
     "q": "Would you like ___ (come) to the shopping centre with us?",
     "answers": [
      "to come"
     ],
     "why": "После *would like* — to + глагол: *to come*.",
     "wrong": [
      {
       "a": [
        "come"
       ],
       "why": "После *would like* нужно *to*: *to come*."
      },
      {
       "a": [
        "coming"
       ],
       "why": "После *would like* — не -ing, а to + глагол: *to come*."
      }
     ],
     "other": "Нужно to + глагол.",
     "retry": {
      "q": "I'd love ___ (see) your new room!",
      "answers": [
       "to see"
      ],
      "why": "После *I'd love* — to + глагол: *to see*.",
      "wrong": [
       {
        "a": [
         "see"
        ],
        "why": "После *I'd love* нужно *to*: *to see*."
       },
       {
        "a": [
         "seeing"
        ],
        "why": "После *I'd love* (= хочу сейчас) — to + глагол: *to see*."
       }
      ],
      "other": "Нужно to + глагол."
     }
    },
    {
     "q": "I'd rather walk ___ take the bus.",
     "answers": [
      "than"
     ],
     "why": "*I'd rather* A *than* B: walk *than* take.",
     "wrong": [
      {
       "a": [
        "then"
       ],
       "why": "*then* — «потом». «чем» — *than*."
      },
      {
       "a": [
        "rather than"
       ],
       "why": "*rather* уже есть в I'd rather — второй раз не нужно. Просто *than*."
      }
     ],
     "other": "Одно слово: «чем».",
     "retry": {
      "q": "My sister would rather play tennis ___ go swimming.",
      "answers": [
       "than"
      ],
      "why": "*would rather* A *than* B: play *than* go.",
      "wrong": [
       {
        "a": [
         "then"
        ],
        "why": "*then* — «потом». «чем» — *than*."
       },
       {
        "a": [
         "rather than"
        ],
        "why": "*rather* уже есть в would rather — второй раз не нужно. Просто *than*."
       }
      ],
      "other": "Одно слово: «чем»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Подарок для Тома",
   "hint": "I'd rather — без to. I'd like / I'd love / I'd prefer — с to. «чем»: I'd rather … *than*; I'd prefer … *rather than*.",
   "items": [
    {
     "names": [
      "Kate",
      "Mum"
     ],
     "scene": "Кейт с мамой выбирают подарок на день рождения брату Тому.",
     "lines": [
      {
       "who": 1,
       "t": "Tom's birthday is on Friday. Shall we buy him a video game?"
      },
      {
       "who": 0,
       "t": "Hmm, I'd rather ___ him something for his bike.",
       "opts": [
        {
         "t": "buy",
         "ok": true,
         "why": "После *I'd rather* — глагол без to: *buy*."
        },
        {
         "t": "to buy",
         "why": "После *I'd rather* to не ставят: *buy*."
        },
        {
         "t": "buying",
         "why": "После *I'd rather* — простой глагол: *buy*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. Would you like ___ to the sports shop with me tomorrow?",
       "opts": [
        {
         "t": "to come",
         "ok": true,
         "why": "После *would like* — to + глагол: *to come*."
        },
        {
         "t": "come",
         "why": "После *would like* нужно *to*: *to come*."
        },
        {
         "t": "coming",
         "why": "После *would like* — не -ing, а *to come*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I'd love to! But I'd prefer ___ after school, not in the morning.",
       "opts": [
        {
         "t": "to go",
         "ok": true,
         "why": "После *I'd prefer* — to + глагол: *to go*."
        },
        {
         "t": "go",
         "why": "После *I'd prefer* нужно *to*. Без to — только после I'd rather."
        },
        {
         "t": "going",
         "why": "После *I'd prefer* (выбор сейчас) — to + глагол: *to go*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Fine. And shall we take the car?"
      },
      {
       "who": 0,
       "t": "No, I'd rather walk ___ drive. It's a lovely day!",
       "opts": [
        {
         "t": "than",
         "ok": true,
         "why": "*I'd rather* A *than* B."
        },
        {
         "t": "then",
         "why": "*then* — «потом». «чем» — *than*."
        },
        {
         "t": "rather than",
         "why": "*rather* уже есть в I'd rather — второй раз не нужно: *than*."
        }
       ]
      }
     ],
     "why": "I'd rather *buy*, would like *to come*, I'd prefer *to go*, I'd rather walk *than* drive.",
     "retry": {
      "names": [
       "Dan",
       "Amy"
      ],
      "scene": "Дэн и Эми решают, куда пойти в субботу.",
      "lines": [
       {
        "who": 0,
        "t": "Amy, would you like ___ to the cinema on Saturday?",
        "opts": [
         {
          "t": "to go",
          "ok": true,
          "why": "После *would like* — to + глагол: *to go*."
         },
         {
          "t": "go",
          "why": "После *would like* нужно *to*: *to go*."
         },
         {
          "t": "going",
          "why": "После *would like* — не -ing, а *to go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Thanks, but I'd rather ___ outside. The weather will be great.",
        "opts": [
         {
          "t": "be",
          "ok": true,
          "why": "После *I'd rather* — глагол без to: *be*."
         },
         {
          "t": "to be",
          "why": "После *I'd rather* to не ставят: *be*."
         },
         {
          "t": "being",
          "why": "После *I'd rather* — простой глагол: *be*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. Would you prefer ___ cycling or go to the skatepark?",
        "opts": [
         {
          "t": "to go",
          "ok": true,
          "why": "После *would prefer* — to + глагол: *to go*."
         },
         {
          "t": "go",
          "why": "После *would prefer* нужно *to*. Без to — только после would rather."
         },
         {
          "t": "going",
          "why": "После *would prefer* — to + глагол: *to go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I'd prefer to go cycling ___ skate. I'm not good at skating!",
        "opts": [
         {
          "t": "rather than",
          "ok": true,
          "why": "*I'd prefer to* A *rather than* B."
         },
         {
          "t": "than",
          "why": "Просто *than* — после I'd rather. С *I'd prefer* — *rather than*."
         },
         {
          "t": "then",
          "why": "*then* — «потом». Здесь нужно *rather than*."
         }
        ]
       }
      ],
      "why": "would like *to go*, I'd rather *be*, would prefer *to go*, I'd prefer to go cycling *rather than* skate."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перескажи с другим выражением, смысл тот же. Можно I'd или I would.",
   "hint": "I'd rather + глагол без to … *than* …; I'd prefer + *to* + глагол … *rather than* …",
   "items": [
    {
     "src": "I'd prefer to stay at home tonight.",
     "task": "Начни так: I'd rather …",
     "answers": [
      "I'd rather stay at home tonight.",
      "I would rather stay at home tonight."
     ],
     "why": "После *I'd rather* — глагол без to: *stay*.",
     "wrong": [
      {
       "a": [
        "I'd rather to stay at home tonight.",
        "I would rather to stay at home tonight."
       ],
       "why": "После *I'd rather* to не ставят: I'd rather *stay*."
      }
     ],
     "other": "Помни: I'd rather + глагол (than + глагол); I'd prefer + to + глагол (rather than + глагол).",
     "retry": {
      "src": "I'd prefer to watch a film tonight.",
      "task": "Начни так: I'd rather …",
      "answers": [
       "I'd rather watch a film tonight.",
       "I would rather watch a film tonight."
      ],
      "why": "После *I'd rather* — глагол без to: *watch*.",
      "wrong": [
       {
        "a": [
         "I'd rather to watch a film tonight.",
         "I would rather to watch a film tonight."
        ],
        "why": "После *I'd rather* to не ставят: I'd rather *watch*."
       }
      ],
      "other": "Помни: I'd rather + глагол (than + глагол); I'd prefer + to + глагол (rather than + глагол)."
     }
    },
    {
     "src": "I'd rather walk than take the bus.",
     "task": "Начни так: I'd prefer …",
     "answers": [
      "I'd prefer to walk rather than take the bus.",
      "I would prefer to walk rather than take the bus."
     ],
     "why": "*I'd prefer* + to + глагол, «чем» — *rather than* + глагол без to.",
     "wrong": [
      {
       "a": [
        "I'd prefer to walk than take the bus.",
        "I would prefer to walk than take the bus."
       ],
       "why": "С *I'd prefer* «чем» — *rather than*."
      },
      {
       "a": [
        "I'd prefer walk rather than take the bus.",
        "I would prefer walk rather than take the bus."
       ],
       "why": "После *I'd prefer* нужно *to*: to walk."
      }
     ],
     "other": "Помни: I'd rather + глагол (than + глагол); I'd prefer + to + глагол (rather than + глагол).",
     "retry": {
      "src": "I'd rather cook dinner than order pizza.",
      "task": "Начни так: I'd prefer …",
      "answers": [
       "I'd prefer to cook dinner rather than order pizza.",
       "I would prefer to cook dinner rather than order pizza."
      ],
      "why": "*I'd prefer* + to + глагол, «чем» — *rather than* + глагол без to.",
      "wrong": [
       {
        "a": [
         "I'd prefer to cook dinner than order pizza.",
         "I would prefer to cook dinner than order pizza."
        ],
        "why": "С *I'd prefer* «чем» — *rather than*."
       },
       {
        "a": [
         "I'd prefer cook dinner rather than order pizza.",
         "I would prefer cook dinner rather than order pizza."
        ],
        "why": "После *I'd prefer* нужно *to*: to cook."
       }
      ],
      "other": "Помни: I'd rather + глагол (than + глагол); I'd prefer + to + глагол (rather than + глагол)."
     }
    },
    {
     "src": "I'd prefer to eat at home rather than go to a café.",
     "task": "Начни так: I'd rather …",
     "answers": [
      "I'd rather eat at home than go to a café.",
      "I would rather eat at home than go to a café.",
      "I'd rather eat at home than go to a cafe.",
      "I would rather eat at home than go to a cafe."
     ],
     "why": "*I'd rather* + глагол без to, «чем» — просто *than*.",
     "wrong": [
      {
       "a": [
        "I'd rather eat at home rather than go to a café.",
        "I'd rather eat at home rather than go to a cafe."
       ],
       "why": "*rather* уже есть в I'd rather — «чем» здесь просто *than*."
      },
      {
       "a": [
        "I'd rather to eat at home than go to a café.",
        "I'd rather to eat at home than go to a cafe."
       ],
       "why": "После *I'd rather* to не ставят: eat."
      }
     ],
     "other": "Помни: I'd rather + глагол (than + глагол); I'd prefer + to + глагол (rather than + глагол).",
     "retry": {
      "src": "I'd prefer to save my money rather than buy new trainers.",
      "task": "Начни так: I'd rather …",
      "answers": [
       "I'd rather save my money than buy new trainers.",
       "I would rather save my money than buy new trainers."
      ],
      "why": "*I'd rather* + глагол без to, «чем» — просто *than*.",
      "wrong": [
       {
        "a": [
         "I'd rather save my money rather than buy new trainers."
        ],
        "why": "*rather* уже есть в I'd rather — «чем» здесь просто *than*."
       },
       {
        "a": [
         "I'd rather to save my money than buy new trainers."
        ],
        "why": "После *I'd rather* to не ставят: save."
       }
      ],
      "other": "Помни: I'd rather + глагол (than + глагол); I'd prefer + to + глагол (rather than + глагол)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "I'd rather — без to; I'd like / I'd love / I'd prefer — с to.",
   "items": [
    {
     "q": "Четыре предложения составлены правильно, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "I'd rather stay in tonight.",
       "why": "Верно: I'd rather + глагол без to."
      },
      {
       "t": "I'd prefer to go out.",
       "why": "Верно: I'd prefer + to + глагол."
      },
      {
       "t": "I'd like to see that film.",
       "why": "Верно: I'd like + to + глагол."
      },
      {
       "t": "I'd rather to go home now.",
       "ok": true,
       "why": "Ошибка: после *I'd rather* to не ставят. Правильно: I'd rather *go* home now."
      },
      {
       "t": "I'd love to come to your party.",
       "why": "Верно: I'd love + to + глагол."
      }
     ],
     "why": "I'd rather — без to; I'd like / love / prefer — с to.",
     "retry": {
      "q": "Четыре предложения составлены правильно, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "I'd prefer to walk rather than drive.",
        "why": "Верно: I'd prefer to … rather than + глагол."
       },
       {
        "t": "I'd rather read than watch TV.",
        "why": "Верно: I'd rather … than …, оба глагола без to."
       },
       {
        "t": "I'd love to help you.",
        "why": "Верно: I'd love + to + глагол."
       },
       {
        "t": "I'd prefer go by bus.",
        "ok": true,
        "why": "Ошибка: после *I'd prefer* нужно *to*. Правильно: I'd prefer *to go* by bus."
       },
       {
        "t": "Would you like to dance?",
        "why": "Верно: would like + to + глагол."
       }
      ],
      "why": "I'd rather — без to; I'd like / love / prefer — с to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши верное.",
   "hint": "I'd rather + глагол без to. Would like + to + глагол. «чем» — than, а не then.",
   "items": [
    {
     "s": "I'd rather staying at home tonight.",
     "bad": 2,
     "fix": [
      "stay"
     ],
     "why": "После *I'd rather* — простой глагол: *stay*.",
     "wrong": [
      {
       "a": [
        "to stay"
       ],
       "why": "После *I'd rather* to не ставят: *stay*."
      }
     ],
     "pick": {
      "1": "*I'd rather* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We'd rather going to the park than stay inside.",
      "bad": 2,
      "fix": [
       "go"
      ],
      "why": "После *We'd rather* — простой глагол: *go*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После *would rather* to не ставят: *go*."
       }
      ],
      "pick": {
       "7": "*stay* — верно: после than — глагол без to.",
       "6": "*than* на месте."
      }
     }
    },
    {
     "s": "Would you like coming to my party on Saturday?",
     "bad": 3,
     "fix": [
      "to come"
     ],
     "why": "После *would like* — to + глагол: *to come*.",
     "wrong": [
      {
       "a": [
        "come"
       ],
       "why": "Не хватает *to*: would like *to come*."
      }
     ],
     "pick": {
      "2": "*like* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Would you like going to the concert with us?",
      "bad": 3,
      "fix": [
       "to go"
      ],
      "why": "После *would like* — to + глагол: *to go*.",
      "wrong": [
       {
        "a": [
         "go"
        ],
        "why": "Не хватает *to*: would like *to go*."
       }
      ],
      "pick": {
       "2": "*like* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "I'd rather walk then take the bus.",
     "bad": 3,
     "fix": [
      "than"
     ],
     "why": "«чем» — *than*. *then* значит «потом».",
     "wrong": [
      {
       "a": [
        "rather than"
       ],
       "why": "*rather* уже есть в I'd rather: просто *than*."
      }
     ],
     "pick": {
      "4": "*take* — верно: после than — глагол без to.",
      "2": "*walk* — верно: после I'd rather — без to."
     },
     "retry": {
      "s": "She'd rather read a book then go out.",
      "bad": 5,
      "fix": [
       "than"
      ],
      "why": "«чем» — *than*. *then* значит «потом».",
      "wrong": [
       {
        "a": [
         "rather than"
        ],
        "why": "*rather* уже есть в she'd rather: просто *than*."
       }
      ],
      "pick": {
       "6": "*go* — верно: после than — глагол без to.",
       "2": "*read* — верно: после she'd rather — без to."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Ответь на предложение",
   "say": "Соедини вопрос с подходящим ответом.",
   "hint": "Смотри на смысл: что предлагают и что человек выбирает вместо этого.",
   "items": [
    {
     "pairs": [
      {
       "l": "Shall we go out tonight or stay in?",
       "r": "I'd rather stay in — I'm tired.",
       "why": "Спрашивают, пойти гулять или остаться дома, — отвечает, что лучше останется дома."
      },
      {
       "l": "Tea or coffee?",
       "r": "I'd prefer tea, please.",
       "why": "Выбор напитка — I'd prefer tea."
      },
      {
       "l": "Shall we take the bus?",
       "r": "I'd rather walk — it's a lovely day.",
       "why": "Предлагают автобус — лучше пройтись пешком."
      },
      {
       "l": "Would you like to come to my party?",
       "r": "I'd love to!",
       "why": "Приглашают — «с удовольствием»: I'd love to."
      },
      {
       "l": "Are you going to buy those jeans?",
       "r": "No, I'd prefer to save my money.",
       "why": "Спрашивают про покупку — лучше накопить деньги."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Shall we play tennis or go swimming?",
        "r": "I'd rather go swimming.",
        "why": "Предлагают теннис или бассейн — лучше поплавать."
       },
       {
        "l": "Pizza or pasta?",
        "r": "I'd prefer pizza, please.",
        "why": "Выбор блюда — I'd prefer pizza."
       },
       {
        "l": "Shall we watch a horror film?",
        "r": "I'd rather watch a comedy.",
        "why": "Предлагают ужастик — лучше комедию."
       },
       {
        "l": "Would you like to join our book club?",
        "r": "I'd love to!",
        "why": "Приглашают — «с удовольствием»: I'd love to."
       },
       {
        "l": "Do you want to go shopping on Saturday?",
        "r": "I'd prefer to go on Sunday.",
        "why": "Зовут в субботу — удобнее в воскресенье."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши: составлено ли предложение правильно.",
   "hint": "I'd rather + глагол без to (than …). I'd like / I'd love / I'd prefer + to + глагол (rather than …).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'd rather have a salad than a burger.",
       "ok": true,
       "why": "I'd rather + глагол без to … than … — верно.",
       "brief": "Верно."
      },
      {
       "s": "I'd prefer stay at home today.",
       "ok": false,
       "why": "После *I'd prefer* нужно *to*: I'd prefer *to stay* at home today.",
       "brief": "Нужно to stay."
      },
      {
       "s": "Would you like to go skating?",
       "ok": true,
       "why": "would like + to + глагол — верно.",
       "brief": "Верно."
      },
      {
       "s": "We'd rather to go by train.",
       "ok": false,
       "why": "После *would rather* to не ставят: We'd rather *go* by train.",
       "brief": "Без to."
      },
      {
       "s": "I prefer to cycle rather than take the bus.",
       "ok": true,
       "why": "prefer to … rather than + глагол без to — верно.",
       "brief": "Верно."
      }
     ],
     "why": "I'd rather — без to; I'd like / love / prefer — с to; «чем»: than / rather than.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I'd rather stay in than go to the party.",
        "ok": true,
        "why": "I'd rather + глагол без to … than … — верно.",
        "brief": "Верно."
       },
       {
        "s": "Would you prefer to sit here?",
        "ok": true,
        "why": "would prefer + to + глагол — верно.",
        "brief": "Верно."
       },
       {
        "s": "I'd love going to the concert tonight.",
        "ok": false,
        "why": "О желании сейчас — *I'd love to go* to the concert tonight.",
        "brief": "Нужно to go."
       },
       {
        "s": "She'd rather to buy a new phone.",
        "ok": false,
        "why": "После *would rather* to не ставят: She'd rather *buy* a new phone.",
        "brief": "Без to."
       },
       {
        "s": "I'd prefer to read rather than watch TV.",
        "ok": true,
        "why": "I'd prefer to … rather than + глагол без to — верно.",
        "brief": "Верно."
       }
      ],
      "why": "I'd rather — без to; I'd like / love / prefer — с to; «чем»: than / rather than."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "I'd rather + глагол + than + глагол. I'd prefer + to + глагол + rather than + глагол.",
   "items": [
    {
     "ru": "Я бы лучше посмотрел телевизор, чем пошёл гулять.",
     "words": [
      "I'd",
      "rather",
      "watch",
      "TV",
      "than",
      "go",
      "for",
      "a",
      "walk"
     ],
     "extra": [
      "to"
     ],
     "answer": "I'd rather watch TV than go for a walk.",
     "why": "*I'd rather* + глагол без to … *than* + глагол без to.",
     "extraWhy": {
      "to": "После *I'd rather* и после *than* to не ставят."
     },
     "other": "I'd rather + что сделать + than + что сделать.",
     "retry": {
      "ru": "Я бы лучше пошёл пешком, чем поехал на автобусе.",
      "words": [
       "I'd",
       "rather",
       "walk",
       "than",
       "take",
       "the",
       "bus"
      ],
      "extra": [
       "to"
      ],
      "answer": "I'd rather walk than take the bus.",
      "why": "*I'd rather* + глагол без to … *than* + глагол без to.",
      "extraWhy": {
       "to": "После *I'd rather* и после *than* to не ставят."
      },
      "other": "I'd rather + что сделать + than + что сделать."
     }
    },
    {
     "ru": "Я бы предпочла купить подарок, а не делать его самой.",
     "words": [
      "I'd",
      "prefer",
      "to",
      "buy",
      "a",
      "present",
      "rather",
      "than",
      "make",
      "one"
     ],
     "extra": [
      "making"
     ],
     "answer": "I'd prefer to buy a present rather than make one.",
     "why": "*I'd prefer to* + глагол … *rather than* + глагол без to.",
     "extraWhy": {
      "making": "После *rather than* — глагол без to и без -ing: make."
     },
     "other": "I'd prefer to + что сделать + rather than + что сделать.",
     "retry": {
      "ru": "Я бы предпочёл поехать на поезде, а не лететь.",
      "words": [
       "I'd",
       "prefer",
       "to",
       "go",
       "by",
       "train",
       "rather",
       "than",
       "fly"
      ],
      "extra": [
       "flying"
      ],
      "answer": "I'd prefer to go by train rather than fly.",
      "why": "*I'd prefer to* + глагол … *rather than* + глагол без to.",
      "extraWhy": {
       "flying": "После *rather than* — глагол без to и без -ing: fly."
      },
      "other": "I'd prefer to + что сделать + rather than + что сделать."
     }
    }
   ]
  }
 ]
};
