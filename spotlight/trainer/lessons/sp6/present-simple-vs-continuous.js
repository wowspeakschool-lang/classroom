/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-present-simple-vs-continuous",
 "grade": 6,
 "group": "10+",
 "module": "Module 6 · Leisure activities",
 "topic": "Present Simple vs Present Continuous",
 "title": "Present Simple или Present Continuous: обычно или сейчас?",
 "memo": {
  "rule": "*Present Simple* — то, что бывает *обычно*, по привычке, или так *всегда* (постоянно). *Present Continuous* — то, что происходит *сейчас* или только *в эти дни* (временно).",
  "table": {
   "head": [
    "",
    "*Present Simple*\nобычно, постоянно",
    "*Present Continuous*\nсейчас, временно"
   ],
   "rows": [
    [
     "Как строится",
     "I {b:play}\nhe {b:play}{o:s}",
     "I {b:am} play{o:ing}\nhe {b:is} play{o:ing}\nthey {b:are} play{o:ing}"
    ],
    [
     "Слова-подсказки",
     "{p:every day, usually, often, always, never, on Saturdays}",
     "{p:now, at the moment, Look!, these days, this week, at present}"
    ],
    [
     "Привычка или сейчас",
     "Sarah {b:start}{o:s} school at 8.\nУ Сары уроки начинаются в 8.",
     "Peter{b:'s} watch{o:ing} TV {p:at the moment}.\nПитер сейчас смотрит телевизор."
    ],
    [
     "Постоянно или временно",
     "He {b:live}{o:s} near the park.\nОн живёт рядом с парком.",
     "{p:This week} he{b:'s} stay{o:ing} with his aunt.\nНа этой неделе он живёт у тёти."
    ]
   ]
  },
  "tables": [
   {
    "title": "Нет и вопрос",
    "head": [
     "",
     "*Present Simple*",
     "*Present Continuous*"
    ],
    "rows": [
     [
      "{r:Нет}",
      "She {r:doesn't} paint.\nОна не рисует (вообще).",
      "She {r:isn't} paint{o:ing}.\nОна (сейчас) не рисует."
     ],
     [
      "{p:Вопрос}",
      "{p:Do} you collect stamps?\nТы собираешь марки?",
      "{p:Are} you play{o:ing} chess?\nТы (сейчас) играешь в шахматы?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Look! Tom plays chess with Dad.",
    "good": "Look! Tom is playing chess with Dad.",
    "why": "*Look!* — прямо сейчас → Present Continuous."
   },
   {
    "bad": "I am often making models.",
    "good": "I often make models.",
    "why": "*often* — привычка → Present Simple."
   },
   {
    "bad": "She is go to the club every Monday.",
    "good": "She goes to the club every Monday.",
    "why": "*every Monday* → Present Simple; is тут не нужно."
   }
  ],
  "remember": "Спроси себя: это бывает *обычно, всегда* (every day, usually) или происходит *сейчас, в эти дни* (now, these days, this week)?",
  "note": "*these days, this week, at present* — только в этот период, временно: Dad usually works in Moscow, but this week he's working in London.",
  "examples": [
   {
    "en": "My brother collects coins. At the moment he's cleaning an old coin.",
    "ru": "Мой брат собирает монеты. Сейчас он чистит старую монету."
   },
   {
    "en": "We usually play board games on Fridays.",
    "ru": "По пятницам мы обычно играем в настольные игры."
   },
   {
    "en": "Kate lives in Oxford, but this month she's staying in London.",
    "ru": "Кейт живёт в Оксфорде, но в этом месяце она живёт в Лондоне."
   },
   {
    "en": "He's studying for his exams these days.",
    "ru": "В эти дни он готовится к экзаменам."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Разложи слова-подсказки",
   "say": "С какими словами обычно Present Simple, а с какими — Present Continuous?",
   "hint": "Обычно, всегда, регулярно — Present Simple. Сейчас и только в эти дни — Present Continuous.",
   "items": [
    {
     "cols": [
      "Present Simple",
      "Present Continuous"
     ],
     "why": "Обычно и регулярно — Present Simple; сейчас и временно — Present Continuous.",
     "cards": [
      {
       "t": "every Saturday",
       "c": 0,
       "why": "*every Saturday* — каждую субботу: регулярно."
      },
      {
       "t": "at the moment",
       "c": 1,
       "why": "*at the moment* — в данный момент."
      },
      {
       "t": "usually",
       "c": 0,
       "why": "*usually* — обычно: привычка."
      },
      {
       "t": "these days",
       "c": 1,
       "why": "*these days* — в эти дни: временно."
      },
      {
       "t": "never",
       "c": 0,
       "why": "*never* — никогда: говорим о привычке."
      },
      {
       "t": "Look!",
       "c": 1,
       "why": "*Look!* — это происходит на глазах."
      }
     ],
     "retry": {
      "cols": [
       "Present Simple",
       "Present Continuous"
      ],
      "why": "Обычно и регулярно — Present Simple; сейчас и временно — Present Continuous.",
      "cards": [
       {
        "t": "often",
        "c": 0,
        "why": "*often* — часто: привычка."
       },
       {
        "t": "now",
        "c": 1,
        "why": "*now* — сейчас."
       },
       {
        "t": "on Sundays",
        "c": 0,
        "why": "*on Sundays* — по воскресеньям: регулярно."
       },
       {
        "t": "this week",
        "c": 1,
        "why": "*this week* — только на этой неделе: временно."
       },
       {
        "t": "always",
        "c": 0,
        "why": "*always* — всегда."
       },
       {
        "t": "Listen!",
        "c": 1,
        "why": "*Listen!* — это слышно прямо сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери время",
   "hint": "Найди слово-подсказку. Обычно, часто, каждый… — Present Simple. Сейчас, Look!, в эти дни — Present Continuous.",
   "items": [
    {
     "q": "My dad ___ chess every Sunday evening.",
     "opts": [
      {
       "t": "plays",
       "why": "*every Sunday evening* — регулярно → Present Simple, he → *plays*.",
       "ok": true
      },
      {
       "t": "is playing",
       "why": "Так бывает каждое воскресенье — это привычка → *plays*."
      },
      {
       "t": "play",
       "why": "Dad — он: в Present Simple нужно -s → *plays*."
      }
     ],
     "retry": {
      "q": "Emma ___ her bike to the park on Saturdays.",
      "opts": [
       {
        "t": "rides",
        "why": "*on Saturdays* — регулярно → Present Simple, she → *rides*.",
        "ok": true
       },
       {
        "t": "is riding",
        "why": "Так бывает каждую субботу — это привычка → *rides*."
       },
       {
        "t": "ride",
        "why": "Emma — она: в Present Simple нужно -s → *rides*."
       }
      ]
     }
    },
    {
     "q": "Be quiet! The baby ___.",
     "opts": [
      {
       "t": "is sleeping",
       "why": "*Be quiet!* — малыш спит прямо сейчас → *is sleeping*.",
       "ok": true
      },
      {
       "t": "sleeps",
       "why": "Это происходит сейчас, поэтому «тише!» → *is sleeping*."
      },
      {
       "t": "sleeping",
       "why": "Пропущено *is*: the baby *is sleeping*."
      }
     ],
     "retry": {
      "q": "Look! The boys ___ a kite in the park.",
      "opts": [
       {
        "t": "are flying",
        "why": "*Look!* — прямо сейчас → *are flying*.",
        "ok": true
       },
       {
        "t": "fly",
        "why": "*Look!* — это происходит сейчас → *are flying*."
       },
       {
        "t": "flying",
        "why": "Пропущено *are*: the boys *are flying*."
       }
      ]
     }
    },
    {
     "q": "Ann usually goes to the drama club, but this month she ___ a dance class.",
     "opts": [
      {
       "t": "is taking",
       "why": "*this month* — только в этом месяце, временно → *is taking*.",
       "ok": true
      },
      {
       "t": "takes",
       "why": "Обычно она ходит в драмкружок, а в этом месяце — временно иначе → *is taking*."
      },
      {
       "t": "take",
       "why": "Здесь временная ситуация → *is taking*. И с she без -s нельзя."
      }
     ],
     "retry": {
      "q": "Ben normally lives in Leeds, but these days he ___ with his grandparents.",
      "opts": [
       {
        "t": "is staying",
        "why": "*these days* — в эти дни, временно → *is staying*.",
        "ok": true
       },
       {
        "t": "stays",
        "why": "Обычно он живёт в Лидсе, а в эти дни — временно у бабушки с дедушкой → *is staying*."
       },
       {
        "t": "stay",
        "why": "Здесь временная ситуация → *is staying*. И с he без -s нельзя."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Временно или сейчас",
   "hint": "Обычно и постоянно — Present Simple (lives, goes). Сейчас и в эти дни — Present Continuous (is staying). Отмечай сам глагол с -ing, а не he's.",
   "items": [
    {
     "text": "My cousin Jack lives in Leeds, but this month he's staying with us. He usually goes to school by bus, but these days he's walking with me. He collects stamps, and at the moment he's showing me his album.",
     "ok": [
      10,
      24,
      35
     ],
     "notes": {
      "3": "*lives* — постоянно → Present Simple. Не отмечаем.",
      "9": "*he's* = he is — это помощник. Отмечай сам глагол с -ing.",
      "23": "*he's* = he is — это помощник. Отмечай сам глагол с -ing.",
      "34": "*he's* = he is — это помощник. Отмечай сам глагол с -ing.",
      "15": "*usually goes* — обычно → Present Simple. Не отмечаем.",
      "28": "*collects* — это его хобби, постоянно → Present Simple. Не отмечаем.",
      "10": "*this month* — временно → he's staying.",
      "24": "*these days* — временно → he's walking.",
      "35": "*at the moment* — сейчас → he's showing."
     },
     "task": "Нажми на глаголы, которые говорят о том, что происходит *сейчас* или только *в эти дни* (временно).",
     "why": "Сейчас и временно: staying, walking, showing. Обычно и постоянно: lives, goes, collects.",
     "retry": {
      "text": "Mrs Green teaches art at our school, but this week she's working at a summer camp. She often paints flowers, but today she's painting a big ship. Her son Tom plays the piano, and right now he's practising.",
      "ok": [
       11,
       23,
       37
      ],
      "notes": {
       "2": "*teaches* — это её работа, постоянно → Present Simple. Не отмечаем.",
       "10": "*she's* = she is — это помощник. Отмечай сам глагол с -ing.",
       "22": "*she's* = she is — это помощник. Отмечай сам глагол с -ing.",
       "36": "*he's* = he is — это помощник. Отмечай сам глагол с -ing.",
       "18": "*often paints* — часто, привычка → Present Simple. Не отмечаем.",
       "30": "*plays* — он вообще умеет и играет → Present Simple. Не отмечаем.",
       "11": "*this week* — временно → she's working.",
       "23": "*today* — сегодня, не как обычно → she's painting.",
       "37": "*right now* — прямо сейчас → he's practising."
      },
      "task": "Нажми на глаголы, которые говорят о том, что происходит *сейчас* или только *в эти дни* (временно).",
      "why": "Сейчас и временно: working, painting, practising. Обычно и постоянно: teaches, paints, plays."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужном времени",
   "say": "Поставь глагол в скобках в Present Simple или Present Continuous.",
   "hint": "Обычно — Present Simple (he/she + -s). Сейчас, временно — am / is / are + -ing. Можно сокращённо: 's, 're.",
   "items": [
    {
     "q": "Sam ___ (make) a model plane at the moment.",
     "answers": [
      "is making",
      "'s making"
     ],
     "why": "*at the moment* — сейчас → *is making*. make → making: -e убираем.",
     "wrong": [
      {
       "a": [
        "makes"
       ],
       "why": "*at the moment* — сейчас → Present Continuous: *is making*."
      },
      {
       "a": [
        "making"
       ],
       "why": "Пропущено *is*: Sam *is making*."
      },
      {
       "a": [
        "is makeing",
        "'s makeing"
       ],
       "why": "make → *making*: немое -e перед -ing убираем."
      }
     ],
     "other": "Сейчас → is + глагол с -ing.",
     "retry": {
      "q": "Listen! Somebody ___ (play) the drums upstairs.",
      "answers": [
       "is playing",
       "'s playing"
      ],
      "why": "*Listen!* — сейчас → *is playing*.",
      "wrong": [
       {
        "a": [
         "plays"
        ],
        "why": "*Listen!* — это слышно сейчас → *is playing*."
       },
       {
        "a": [
         "playing"
        ],
        "why": "Пропущено *is*: somebody *is playing*."
       },
       {
        "a": [
         "are playing"
        ],
        "why": "Somebody — кто-то один → *is playing*."
       }
      ],
      "other": "Сейчас → is + глагол с -ing."
     }
    },
    {
     "q": "My sister ___ (collect) old postcards. She's got two hundred!",
     "answers": [
      "collects"
     ],
     "why": "Это её хобби, постоянно → Present Simple, she → *collects*.",
     "wrong": [
      {
       "a": [
        "is collecting",
        "'s collecting"
       ],
       "why": "Это её хобби вообще, а не «сейчас» → Present Simple: *collects*."
      },
      {
       "a": [
        "collect"
       ],
       "why": "My sister — она → в Present Simple нужно -s: *collects*."
      }
     ],
     "other": "Хобби, постоянно → Present Simple, she + -s.",
     "retry": {
      "q": "We ___ (go) camping every summer.",
      "answers": [
       "go"
      ],
      "why": "*every summer* — каждое лето, регулярно → Present Simple, we → *go*.",
      "wrong": [
       {
        "a": [
         "are going",
         "'re going"
        ],
        "why": "*every summer* — регулярно → Present Simple: *go*."
       },
       {
        "a": [
         "goes"
        ],
        "why": "С we -es не нужно: we *go*."
       }
      ],
      "other": "Регулярно → Present Simple."
     }
    },
    {
     "q": "Dad usually works in an office, but this week he ___ (work) from home.",
     "answers": [
      "is working",
      "'s working"
     ],
     "why": "*this week* — временно → *is working*.",
     "wrong": [
      {
       "a": [
        "works"
       ],
       "why": "Обычно — works, а на этой неделе временно иначе → *is working*."
      },
      {
       "a": [
        "working"
       ],
       "why": "Пропущено *is*: he *is working*."
      }
     ],
     "other": "Временно → is + глагол с -ing.",
     "retry": {
      "q": "Ann usually reads comics, but these days she ___ (read) a long book about horses.",
      "answers": [
       "is reading",
       "'s reading"
      ],
      "why": "*these days* — временно → *is reading*.",
      "wrong": [
       {
        "a": [
         "reads"
        ],
        "why": "Обычно — reads, а в эти дни временно → *is reading*."
       },
       {
        "a": [
         "reading"
        ],
        "why": "Пропущено *is*: she *is reading*."
       }
      ],
      "other": "Временно → is + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чем ты занят?",
   "hint": "Спрашивают о том, что сейчас, — Present Continuous. О хобби и привычках — Present Simple.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия звонит Лео в субботу днём.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Leo! What ___?",
       "opts": [
        {
         "t": "are you doing",
         "why": "Мия спрашивает, что Лео делает *сейчас* → *are you doing*.",
         "ok": true
        },
        {
         "t": "do you do",
         "why": "*What do you do?* — «Чем ты занимаешься (вообще)?». А Мия спрашивает о том, что сейчас: *are you doing*."
        },
        {
         "t": "you are doing",
         "why": "В вопросе are стоит перед you: What *are you doing*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ a puppet for the school show.",
       "opts": [
        {
         "t": "'m making",
         "why": "Лео делает куклу прямо сейчас → *'m making*.",
         "ok": true
        },
        {
         "t": "make",
         "why": "*I make* — «я делаю (обычно)». А сейчас: *'m making*."
        },
        {
         "t": "making",
         "why": "Пропущено *am*: I*'m making*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Do you often make puppets?"
      },
      {
       "who": 1,
       "t": "Yes, I ___ one every month. It's my hobby.",
       "opts": [
        {
         "t": "make",
         "why": "*every month* — регулярно → Present Simple: *make*.",
         "ok": true
        },
        {
         "t": "'m making",
         "why": "*every month* — это привычка, а не «сейчас» → *make*."
        },
        {
         "t": "makes",
         "why": "С I -s не нужно: I *make*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! My brother usually plays football on Saturdays, but this week he ___ in the school show.",
       "opts": [
        {
         "t": "is singing",
         "why": "*this week* — только на этой неделе, временно → *is singing*.",
         "ok": true
        },
        {
         "t": "sings",
         "why": "Обычно он играет в футбол, а на этой неделе — временно иначе → *is singing*."
        },
        {
         "t": "singing",
         "why": "Пропущено *is*: he *is singing*."
        }
       ]
      }
     ],
     "why": "Сейчас — are you doing, 'm making; привычка — make (every month); временно — is singing (this week).",
     "retry": {
      "names": [
       "Zoe",
       "Sam"
      ],
      "scene": "Зои заглядывает к Сэму, а у него на столе куча марок.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Sam! What ___ at the moment?",
        "opts": [
         {
          "t": "are you doing",
          "why": "*at the moment* — сейчас → *are you doing*.",
          "ok": true
         },
         {
          "t": "do you do",
          "why": "*at the moment* — про сейчас, а не про привычку → *are you doing*."
         },
         {
          "t": "you are doing",
          "why": "В вопросе are стоит перед you: What *are you doing*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ my stamps into a new album.",
        "opts": [
         {
          "t": "'m putting",
          "why": "Сэм делает это прямо сейчас → *'m putting*.",
          "ok": true
         },
         {
          "t": "put",
          "why": "*I put* — обычно. А сейчас: *'m putting*."
         },
         {
          "t": "putting",
          "why": "Пропущено *am*: I*'m putting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! How often ___ new stamps?",
        "opts": [
         {
          "t": "do you buy",
          "why": "*How often?* — как часто, привычка → Present Simple: *do you buy*.",
          "ok": true
         },
         {
          "t": "are you buying",
          "why": "*How often?* спрашивает о привычке → *do you buy*."
         },
         {
          "t": "you buy",
          "why": "В вопросе нужно *do*: How often *do you buy*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "I usually ___ them at the market on Sundays.",
        "opts": [
         {
          "t": "buy",
          "why": "*usually, on Sundays* — привычка → *buy*.",
          "ok": true
         },
         {
          "t": "'m buying",
          "why": "*usually* — привычка, а не «сейчас» → *buy*."
         },
         {
          "t": "buys",
          "why": "С I -s не нужно: I *buy*."
         }
        ]
       }
      ],
      "why": "Сейчас — are you doing, 'm putting; привычка — do you buy, buy."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Поменяй слово-подсказку",
   "hint": "*now, at the moment* → am / is / are + -ing. *usually, every…* → Present Simple (he / she + -s).",
   "items": [
    {
     "src": "I play chess with my grandpa every Sunday.",
     "task": "Перепиши с *at the moment* вместо *every Sunday*.",
     "answers": [
      "I am playing chess with my grandpa at the moment.",
      "I'm playing chess with my grandpa at the moment.",
      "At the moment I am playing chess with my grandpa.",
      "At the moment I'm playing chess with my grandpa."
     ],
     "why": "*at the moment* → Present Continuous: I*'m playing*.",
     "wrong": [
      {
       "a": [
        "I play chess with my grandpa at the moment."
       ],
       "why": "*at the moment* — сейчас → *I'm playing*."
      },
      {
       "a": [
        "I am play chess with my grandpa at the moment.",
        "I playing chess with my grandpa at the moment."
       ],
       "why": "Нужны оба: *am* + глагол с -ing → I'm playing."
      }
     ],
     "other": "Сейчас → am + -ing.",
     "retry": {
      "src": "Kate draws cartoons every evening.",
      "task": "Перепиши с *now* вместо *every evening*.",
      "answers": [
       "Kate is drawing cartoons now.",
       "Kate's drawing cartoons now.",
       "Now Kate is drawing cartoons.",
       "Now Kate's drawing cartoons."
      ],
      "why": "*now* → Present Continuous: Kate *is drawing*.",
      "wrong": [
       {
        "a": [
         "Kate draws cartoons now."
        ],
        "why": "*now* — сейчас → *is drawing*."
       },
       {
        "a": [
         "Kate is draw cartoons now.",
         "Kate drawing cartoons now."
        ],
        "why": "Нужны оба: *is* + глагол с -ing → is drawing."
       }
      ],
      "other": "Сейчас → is + -ing."
     }
    },
    {
     "src": "Tom is swimming in the lake now.",
     "task": "Перепиши с *every morning* вместо *now*.",
     "answers": [
      "Tom swims in the lake every morning.",
      "Every morning Tom swims in the lake."
     ],
     "why": "*every morning* → Present Simple, he → *swims*.",
     "wrong": [
      {
       "a": [
        "Tom is swimming in the lake every morning."
       ],
       "why": "*every morning* — регулярно → Present Simple: *swims*."
      },
      {
       "a": [
        "Tom swim in the lake every morning."
       ],
       "why": "Tom — он: нужно -s → *swims*."
      }
     ],
     "other": "Регулярно → Present Simple, he + -s.",
     "retry": {
      "src": "The girls are watching a film at the moment.",
      "task": "Перепиши с *on Fridays* вместо *at the moment*.",
      "answers": [
       "The girls watch a film on Fridays.",
       "On Fridays the girls watch a film."
      ],
      "why": "*on Fridays* → Present Simple, they → *watch*.",
      "wrong": [
       {
        "a": [
         "The girls are watching a film on Fridays."
        ],
        "why": "*on Fridays* — регулярно → Present Simple: *watch*."
       },
       {
        "a": [
         "The girls watches a film on Fridays."
        ],
        "why": "The girls — они: -es не нужно → *watch*."
       }
      ],
      "other": "Регулярно → Present Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Три предложения — о том, что бывает обычно или всегда. Одно — о том, что происходит сейчас или временно.",
   "items": [
    {
     "q": "Три предложения — в Present Simple. Какое лишнее?",
     "cards": [
      {
       "t": "We go to the chess club on Tuesdays.",
       "why": "*on Tuesdays* — регулярно → Present Simple. Подходит."
      },
      {
       "t": "He's painting a picture of his dog.",
       "why": "*He's painting* = is + -ing — это происходит сейчас (Present Continuous). Лишнее.",
       "ok": true
      },
      {
       "t": "My aunt lives in Scotland.",
       "why": "Живёт там постоянно → Present Simple. Подходит."
      },
      {
       "t": "I never play computer games at night.",
       "why": "*never* — привычка → Present Simple. Подходит."
      }
     ],
     "why": "He's painting — Present Continuous (сейчас); остальные — Present Simple.",
     "retry": {
      "q": "Три предложения — в Present Continuous. Какое лишнее?",
      "cards": [
       {
        "t": "Look! The cat is climbing the tree.",
        "why": "*Look!* + is climbing — сейчас → Present Continuous. Подходит."
       },
       {
        "t": "I'm learning to play the guitar these days.",
        "why": "*these days* — временно → Present Continuous. Подходит."
       },
       {
        "t": "My dad often goes fishing.",
        "why": "*often goes* — привычка → Present Simple. Лишнее.",
        "ok": true
       },
       {
        "t": "They're having a picnic at the moment.",
        "why": "*at the moment* — сейчас → Present Continuous. Подходит."
       }
      ],
      "why": "My dad often goes fishing — Present Simple (привычка); остальные — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Время выбрано верно?",
   "hint": "Найди слово-подсказку: обычно, всегда, каждый… — Present Simple; сейчас, Look!, в эти дни — Present Continuous.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "rows": [
      {
       "s": "Sarah starts school at eight o'clock.",
       "ok": true,
       "why": "Здесь всё верно: так каждый день → Present Simple.",
       "brief": "регулярно → starts."
      },
      {
       "s": "Look! Our cat climbs the tree.",
       "ok": false,
       "why": "*Look!* — прямо сейчас → Our cat *is climbing* the tree.",
       "brief": "Look! → is climbing."
      },
      {
       "s": "He lives near the hospital.",
       "ok": true,
       "why": "Здесь всё верно: живёт там постоянно → *lives*.",
       "brief": "постоянно → lives."
      },
      {
       "s": "I'm usually going to the pool on Mondays.",
       "ok": false,
       "why": "*usually, on Mondays* — привычка → I usually *go* to the pool on Mondays.",
       "brief": "usually → go."
      },
      {
       "s": "This month my mum is learning to drive.",
       "ok": true,
       "why": "Здесь всё верно: *this month* — временно → is learning.",
       "brief": "this month → is learning."
      },
      {
       "s": "Peter watches TV at the moment.",
       "ok": false,
       "why": "*at the moment* — сейчас → Peter *is watching* TV at the moment.",
       "brief": "at the moment → is watching."
      }
     ],
     "why": "Обычно и постоянно — Present Simple; сейчас и временно — Present Continuous.",
     "retry": {
      "q": "Правильно ли выбрано время?",
      "rows": [
       {
        "s": "My brother goes to judo twice a week.",
        "ok": true,
        "why": "Здесь всё верно: *twice a week* — регулярно → goes.",
        "brief": "регулярно → goes."
       },
       {
        "s": "Listen! Somebody knocks at the door.",
        "ok": false,
        "why": "*Listen!* — прямо сейчас → Somebody *is knocking* at the door.",
        "brief": "Listen! → is knocking."
       },
       {
        "s": "These days Emma is helping at the animal shelter.",
        "ok": true,
        "why": "Здесь всё верно: *these days* — временно → is helping.",
        "brief": "these days → is helping."
       },
       {
        "s": "We are often playing board games in the evening.",
        "ok": false,
        "why": "*often* — привычка → We often *play* board games in the evening.",
        "brief": "often → play."
       },
       {
        "s": "They're making a snowman right now.",
        "ok": true,
        "why": "Здесь всё верно: *right now* — сейчас → are making.",
        "brief": "right now → are making."
       },
       {
        "s": "My cousins are living in Australia. It's their home.",
        "ok": false,
        "why": "Это их дом, они живут там постоянно → My cousins *live* in Australia.",
        "brief": "постоянно → live."
       }
      ],
      "why": "Обычно и постоянно — Present Simple; сейчас и временно — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь: подходит ли время (обычно или сейчас?) и правильно ли оно построено (is + -ing, he / she + -s).",
   "items": [
    {
     "s": "Look! Dad cooks pancakes for us.",
     "bad": 2,
     "fix": [
      "is cooking"
     ],
     "opts": [
      "is cooking",
      "cooking",
      "cook"
     ],
     "why": "*Look!* — прямо сейчас → Dad *is cooking*.",
     "wrong": [
      {
       "a": [
        "cooking"
       ],
       "why": "Пропущено *is*: Dad *is cooking*."
      },
      {
       "a": [
        "cook"
       ],
       "why": "Это происходит сейчас → *is cooking*."
      }
     ],
     "pick": {
      "0": "*Look!* — на месте: это подсказка, что всё происходит сейчас."
     },
     "retry": {
      "s": "Shh! The children sleep upstairs.",
      "bad": 3,
      "fix": [
       "are sleeping"
      ],
      "opts": [
       "are sleeping",
       "sleeping",
       "sleeps"
      ],
      "why": "*Shh!* — дети спят прямо сейчас → *are sleeping*.",
      "wrong": [
       {
        "a": [
         "sleeping"
        ],
        "why": "Пропущено *are*: the children *are sleeping*."
       },
       {
        "a": [
         "sleeps"
        ],
        "why": "The children — они, и это сейчас → *are sleeping*."
       }
      ],
      "pick": {
       "0": "*Shh!* — на месте: это подсказка, что всё происходит сейчас."
      }
     }
    },
    {
     "s": "My grandma make jam every summer.",
     "bad": 2,
     "fix": [
      "makes"
     ],
     "opts": [
      "makes",
      "is making",
      "making"
     ],
     "why": "*every summer* — регулярно → Present Simple, she → Grandma *makes*.",
     "wrong": [
      {
       "a": [
        "is making"
       ],
       "why": "*every summer* — регулярно, это не «сейчас» → Present Simple: *makes*."
      },
      {
       "a": [
        "making"
       ],
       "why": "*every summer* — регулярно → Present Simple: *makes*."
      }
     ],
     "pick": {
      "4": "*every* — на месте: это подсказка, что так бывает регулярно."
     },
     "retry": {
      "s": "Tom walk his dog every morning.",
      "bad": 1,
      "fix": [
       "walks"
      ],
      "opts": [
       "walks",
       "is walking",
       "walking"
      ],
      "why": "*every morning* — регулярно → Present Simple, he → Tom *walks*.",
      "wrong": [
       {
        "a": [
         "is walking"
        ],
        "why": "*every morning* — регулярно, это не «сейчас» → Present Simple: *walks*."
       },
       {
        "a": [
         "walking"
        ],
        "why": "*every morning* — регулярно → Present Simple: *walks*."
       }
      ],
      "pick": {
       "4": "*every* — на месте: это подсказка, что так бывает регулярно."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Обычно — Present Simple; в эти дни, сейчас — am / is / are + -ing. Слово-время обычно в конце.",
   "items": [
    {
     "ru": "В эти дни мой брат учится играть в гольф.",
     "words": [
      "my",
      "brother",
      "is",
      "learning",
      "to",
      "play",
      "golf",
      "these",
      "days"
     ],
     "answer": "My brother is learning to play golf these days.",
     "alt": [
      "These days my brother is learning to play golf."
     ],
     "extra": [
      "learns"
     ],
     "extraWhy": {
      "learns": "*these days* — временно → is *learning*, а не learns."
     },
     "why": "*these days* — временно → My brother *is learning*…",
     "other": "Порядок: My brother + is learning + to play golf + these days.",
     "retry": {
      "ru": "Сейчас мы играем в настольную игру.",
      "words": [
       "we",
       "are",
       "playing",
       "a",
       "board",
       "game",
       "now"
      ],
      "answer": "We are playing a board game now.",
      "alt": [
       "Now we are playing a board game."
      ],
      "extra": [
       "play"
      ],
      "extraWhy": {
       "play": "*now* — сейчас → are *playing*, а не play."
      },
      "why": "*now* — сейчас → We *are playing*…",
      "other": "Порядок: We + are playing + a board game + now."
     }
    }
   ]
  }
 ]
};
