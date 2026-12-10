/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-ing-form",
 "grade": 8,
 "group": "10+",
 "module": "Module 5 · Global Issues",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: I enjoy helping, look forward to seeing, it's no use crying",
 "video": "10+/10+/13+/Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4",
 "memo": {
  "rule": "После некоторых глаголов, после выражений вроде *it's no use* и *после любого предлога* второй глагол стоит в форме *‑ing*: enjoy {o:swimming}, look forward to {o:seeing}.",
  "table": {
   "head": [
    "",
    "Слова",
    "Пример"
   ],
   "rows": [
    [
     "*глаголы*",
     "avoid, admit, deny, consider, fancy, imagine, mind, miss, practise, suggest, go",
     "We should {b:avoid} {o:using} plastic bags.\nНам стоит избегать пластиковых пакетов."
    ],
    [
     "*нравится / нет* (вообще)",
     "like, love, enjoy, prefer, dislike, hate",
     "I {b:enjoy} {o:helping} animals.\nМне нравится помогать животным."
    ],
    [
     "*после предлога*",
     "look forward {p:to}, be used {p:to}, object {p:to}, good {p:at}, interested {p:in}",
     "I'm looking forward {p:to} {o:seeing} you.\nЖду встречи с тобой."
    ],
    [
     "*выражения*",
     "it's no use, it's (not) worth, there's no point (in), can't help, can't stand, be busy",
     "{b:It's no use} {o:crying}.\nПлакать бесполезно."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I look forward to see you.",
    "good": "I look forward to seeing you.",
    "why": "Здесь *to* — предлог, а после предлога — ‑ing."
   },
   {
    "bad": "She suggested to go to the park.",
    "good": "She suggested going to the park.",
    "why": "После *suggest* — только ‑ing."
   },
   {
    "bad": "It's no use to worry.",
    "good": "It's no use worrying.",
    "why": "После *it's no use* — ‑ing."
   }
  ],
  "remember": "После *любого предлога* — глагол с {o:‑ing}. Даже после {p:to} в look forward to, be used to, object to!",
  "note": "*go* + ‑ing — про занятия: go swimming, go shopping, go camping. *can't help* — «не могу не…»: I can't help laughing — не могу не смеяться.",
  "examples": [
   {
    "en": "Have you considered volunteering at the animal shelter?",
    "ru": "Ты не думал стать волонтёром в приюте для животных?"
   },
   {
    "en": "I can't help worrying about the floods.",
    "ru": "Не могу не волноваться из-за наводнений."
   },
   {
    "en": "We're looking forward to hearing from you.",
    "ru": "Ждём вашего ответа."
   },
   {
    "en": "It's not worth buying bottled water.",
    "ru": "Не стоит покупать воду в бутылках."
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Найди глаголы с -ing после «сигналов»",
   "hint": "Сигналы: enjoy, suggest, avoid, consider…; предлоги (to в look forward to, at, in); выражения it's no use, can't help.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после глагола, предлога или выражения из памятки.",
     "text": "Kate enjoys helping people. Last month she suggested collecting old clothes for the local charity. Now she is looking forward to starting an eco club at school. She says it's no use complaining about pollution.",
     "ok": [
      2,
      8,
      21,
      32
     ],
     "notes": {
      "18": "*is looking* — это Present Continuous («сейчас ждёт»), а не -ing после сигнала."
     },
     "why": "enjoys helping, suggested collecting, looking forward to starting, it's no use complaining — после каждого сигнала -ing.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после глагола, предлога или выражения из памятки.",
      "text": "Tom is crazy about cycling. He avoids using the car and he can't stand sitting in traffic jams. He is thinking about organising a bike ride for his class.",
      "ok": [
       4,
       7,
       14,
       22
      ],
      "notes": {
       "20": "*is thinking* — это Present Continuous («сейчас думает»), а не -ing после сигнала."
      },
      "why": "about cycling, avoids using, can't stand sitting, about organising — после каждого сигнала -ing."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму глагола",
   "hint": "После fancy, deny, mind, admit — -ing. В *be used to, object to* to — предлог, после него тоже -ing.",
   "items": [
    {
     "q": "Do you fancy ___ to the cinema tonight?",
     "opts": [
      {
       "t": "going",
       "ok": true,
       "why": "После *fancy* — -ing: fancy *going*."
      },
      {
       "t": "to go",
       "why": "После *fancy* to не ставят — только -ing: *going*."
      },
      {
       "t": "go",
       "why": "После *fancy* нужна форма -ing: *going*."
      }
     ],
     "retry": {
      "q": "Would you mind ___ the window?",
      "opts": [
       {
        "t": "opening",
        "ok": true,
        "why": "После *mind* — -ing: mind *opening*."
       },
       {
        "t": "to open",
        "why": "После *mind* to не ставят — только -ing: *opening*."
       },
       {
        "t": "open",
        "why": "После *mind* нужна форма -ing: *opening*."
       }
      ]
     }
    },
    {
     "q": "He denied ___ the window.",
     "opts": [
      {
       "t": "breaking",
       "ok": true,
       "why": "После *deny* — -ing: denied *breaking*."
      },
      {
       "t": "to break",
       "why": "После *deny* to не ставят — только -ing: *breaking*."
      },
      {
       "t": "break",
       "why": "После *deny* нужна форма -ing: *breaking*."
      }
     ],
     "retry": {
      "q": "She admitted ___ the last biscuit.",
      "opts": [
       {
        "t": "eating",
        "ok": true,
        "why": "После *admit* — -ing: admitted *eating*."
       },
       {
        "t": "to eat",
        "why": "После *admit* to не ставят — только -ing: *eating*."
       },
       {
        "t": "eat",
        "why": "После *admit* нужна форма -ing: *eating*."
       }
      ]
     }
    },
    {
     "q": "I'm used to ___ up early.",
     "opts": [
      {
       "t": "getting",
       "ok": true,
       "why": "*be used to* — «привык к»; to здесь предлог, после него -ing: *getting*."
      },
      {
       "t": "get",
       "why": "В *be used to* to — предлог, а не часть глагола. После предлога — *getting*."
      },
      {
       "t": "got",
       "why": "После предлога нужна форма -ing: *getting*."
      }
     ],
     "retry": {
      "q": "Many people object to ___ so much rubbish.",
      "opts": [
       {
        "t": "throwing away",
        "ok": true,
        "why": "*object to* — «возражать против»; to здесь предлог, после него -ing: *throwing away*."
       },
       {
        "t": "throw away",
        "why": "В *object to* to — предлог. После предлога — *throwing away*."
       },
       {
        "t": "threw away",
        "why": "После предлога нужна форма -ing: *throwing away*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что «включает» -ing? Разложи",
   "hint": "Глаголы: avoid, deny, enjoy, suggest… Предлоги: to (look forward to), at, in, about. Выражения: it's no use, can't help, there's no point…",
   "items": [
    {
     "cols": [
      "Глагол + -ing",
      "Предлог + -ing",
      "Выражение + -ing"
     ],
     "why": "Перед -ing стоит глагол (avoid, deny), предлог (to, at) или выражение (it's no use, can't help).",
     "cards": [
      {
       "t": "avoid using plastic",
       "c": 0,
       "why": "*avoid* — глагол, после него -ing."
      },
      {
       "t": "deny breaking it",
       "c": 0,
       "why": "*deny* — глагол, после него -ing."
      },
      {
       "t": "look forward to meeting",
       "c": 1,
       "why": "*to* в look forward to — предлог, после него -ing."
      },
      {
       "t": "good at drawing",
       "c": 1,
       "why": "*at* — предлог, после него -ing."
      },
      {
       "t": "it's no use crying",
       "c": 2,
       "why": "*it's no use* — выражение, после него -ing."
      },
      {
       "t": "can't help laughing",
       "c": 2,
       "why": "*can't help* — выражение, после него -ing."
      }
     ],
     "retry": {
      "cols": [
       "Глагол + -ing",
       "Предлог + -ing",
       "Выражение + -ing"
      ],
      "why": "Перед -ing стоит глагол (suggest, miss), предлог (to, in) или выражение (it's not worth, there's no point).",
      "cards": [
       {
        "t": "suggest going",
        "c": 0,
        "why": "*suggest* — глагол, после него -ing."
       },
       {
        "t": "miss playing",
        "c": 0,
        "why": "*miss* — глагол, после него -ing."
       },
       {
        "t": "be used to living",
        "c": 1,
        "why": "*to* в be used to — предлог, после него -ing."
       },
       {
        "t": "interested in learning",
        "c": 1,
        "why": "*in* — предлог, после него -ing."
       },
       {
        "t": "it's not worth waiting",
        "c": 2,
        "why": "*it's not worth* — выражение, после него -ing."
       },
       {
        "t": "there's no point arguing",
        "c": 2,
        "why": "*there's no point* — выражение, после него -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с -ing",
   "hint": "После avoid, consider, look forward to, it's no use, there's no point (in) — -ing. Не забудь правописание: worry – worrying, argue – arguing.",
   "items": [
    {
     "q": "We should avoid ___ (use) plastic bags.",
     "answers": [
      "using"
     ],
     "why": "После *avoid* — -ing. use без -e: *using*.",
     "wrong": [
      {
       "a": [
        "use",
        "to use"
       ],
       "why": "После *avoid* — только -ing: *using*."
      },
      {
       "a": [
        "useing"
       ],
       "why": "Немая -e уходит: use – *using*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "Have you considered ___ (join) the eco club?",
      "answers": [
       "joining"
      ],
      "why": "После *consider* — -ing: *joining*.",
      "wrong": [
       {
        "a": [
         "join",
         "to join"
        ],
        "why": "После *consider* — только -ing: *joining*."
       },
       {
        "a": [
         "joinning"
        ],
        "why": "n не удваивается: join – *joining*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    },
    {
     "q": "I'm looking forward to ___ (meet) the new volunteers.",
     "answers": [
      "meeting"
     ],
     "why": "*to* в look forward to — предлог, после него -ing: *meeting*.",
     "wrong": [
      {
       "a": [
        "meet",
        "to meet"
       ],
       "why": "Здесь to — предлог, после него -ing: *meeting*."
      },
      {
       "a": [
        "meetting"
       ],
       "why": "t не удваивается после двух гласных: *meeting*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "Thank you for your letter. I look forward to ___ (hear) from you.",
      "answers": [
       "hearing"
      ],
      "why": "*to* в look forward to — предлог, после него -ing: *hearing*.",
      "wrong": [
       {
        "a": [
         "hear",
         "to hear"
        ],
        "why": "Здесь to — предлог, после него -ing: *hearing*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    },
    {
     "q": "It's no use ___ (worry) about the exam now.",
     "answers": [
      "worrying"
     ],
     "why": "После *it's no use* — -ing. y сохраняется: *worrying*.",
     "wrong": [
      {
       "a": [
        "worry",
        "to worry"
       ],
       "why": "После *it's no use* — только -ing: *worrying*."
      },
      {
       "a": [
        "worring",
        "worriing"
       ],
       "why": "y перед -ing сохраняется: worry – *worrying*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "There's no point in ___ (argue) about it.",
      "answers": [
       "arguing"
      ],
      "why": "После *there's no point in* — -ing. Немая -e уходит: *arguing*.",
      "wrong": [
       {
        "a": [
         "argue",
         "to argue"
        ],
        "why": "После предлога *in* — только -ing: *arguing*."
       },
       {
        "a": [
         "argueing"
        ],
        "why": "Немая -e уходит: argue – *arguing*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Уборка пляжа",
   "hint": "После fancy, enjoy, suggest, can't help, it's not worth, there's no point — -ing. После предлогов (to в look forward to, at) — тоже -ing.",
   "items": [
    {
     "names": [
      "Liz",
      "Sam"
     ],
     "scene": "Лиз зовёт Сэма убирать мусор на пляже.",
     "lines": [
      {
       "who": 0,
       "t": "Do you fancy ___ to the beach clean-up on Saturday?",
       "opts": [
        {
         "t": "coming",
         "ok": true,
         "why": "После *fancy* — -ing: *coming*."
        },
        {
         "t": "to come",
         "why": "После *fancy* to не ставят: *coming*."
        },
        {
         "t": "come",
         "why": "После *fancy* нужна форма -ing: *coming*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure! I really enjoy ___ outside.",
       "opts": [
        {
         "t": "working",
         "ok": true,
         "why": "После *enjoy* — -ing: *working*."
        },
        {
         "t": "to work",
         "why": "После *enjoy* to не ставят: *working*."
        },
        {
         "t": "work",
         "why": "После *enjoy* нужна форма -ing: *working*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. And it's not worth ___ new gloves — I've got lots.",
       "opts": [
        {
         "t": "buying",
         "ok": true,
         "why": "После *it's not worth* — -ing: *buying*."
        },
        {
         "t": "to buy",
         "why": "После *it's not worth* — только -ing: *buying*."
        },
        {
         "t": "buy",
         "why": "После *it's not worth* нужна форма -ing: *buying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! I'm looking forward to ___ everyone there.",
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
         "t": "to see",
         "why": "to уже есть: look forward *to seeing*."
        }
       ]
      }
     ],
     "why": "fancy coming, enjoy working, not worth buying, looking forward to seeing — везде -ing.",
     "retry": {
      "names": [
       "Ella",
       "Max"
      ],
      "scene": "Элла и Макс смотрели новости об урагане.",
      "lines": [
       {
        "who": 0,
        "t": "I keep thinking about the hurricane on the news."
       },
       {
        "who": 1,
        "t": "Me too. I can't help ___ about the people there.",
        "opts": [
         {
          "t": "worrying",
          "ok": true,
          "why": "После *can't help* — -ing: *worrying* («не могу не волноваться»)."
         },
         {
          "t": "to worry",
          "why": "После *can't help* to не ставят: *worrying*."
         },
         {
          "t": "worry",
          "why": "После *can't help* нужна форма -ing: *worrying*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's do something. There's no point in just ___ about it.",
        "opts": [
         {
          "t": "talking",
          "ok": true,
          "why": "После *there's no point in* — -ing: *talking*."
         },
         {
          "t": "talk",
          "why": "После предлога *in* — -ing: *talking*."
         },
         {
          "t": "to talk",
          "why": "После предлога *in* to не ставят: *talking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "You're right. I suggest ___ money for the Red Cross.",
        "opts": [
         {
          "t": "collecting",
          "ok": true,
          "why": "После *suggest* — -ing: *collecting*."
         },
         {
          "t": "to collect",
          "why": "После *suggest* to не ставят — частая ошибка! Нужно *collecting*."
         },
         {
          "t": "collect",
          "why": "После *suggest* нужна форма -ing: *collecting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea! And I'm good at ___ posters.",
        "opts": [
         {
          "t": "making",
          "ok": true,
          "why": "После предлога *at* — -ing: *making*."
         },
         {
          "t": "make",
          "why": "После предлога *at* — -ing: *making*."
         },
         {
          "t": "to make",
          "why": "После предлога *at* to не ставят: *making*."
         }
        ]
       }
      ],
      "why": "can't help worrying, no point in talking, suggest collecting, good at making — везде -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Ищи глагол после сигнала: look forward to, mind, it's not worth, be used to… Он должен быть с -ing.",
   "items": [
    {
     "s": "I look forward to see you soon.",
     "bad": 4,
     "fix": [
      "seeing"
     ],
     "why": "*to* в look forward to — предлог, после него -ing: *seeing*.",
     "wrong": [
      {
       "a": [
        "to see",
        "saw"
       ],
       "why": "После предлога — форма -ing: *seeing*."
      }
     ],
     "pick": {
      "3": "*to* стоит верно: look forward *to*. Ошибка — в глаголе после него."
     },
     "retry": {
      "s": "We're looking forward to visit you.",
      "bad": 4,
      "fix": [
       "visiting"
      ],
      "why": "*to* в look forward to — предлог, после него -ing: *visiting*.",
      "wrong": [
       {
        "a": [
         "to visit",
         "visited"
        ],
        "why": "После предлога — форма -ing: *visiting*."
       }
      ],
      "pick": {
       "3": "*to* стоит верно: look forward *to*. Ошибка — в глаголе после него."
      }
     }
    },
    {
     "s": "Would you mind open the door?",
     "bad": 3,
     "fix": [
      "opening"
     ],
     "why": "После *mind* — -ing: *opening*.",
     "wrong": [
      {
       "a": [
        "to open",
        "opened"
       ],
       "why": "После *mind* — только -ing: *opening*."
      }
     ],
     "retry": {
      "s": "He denied break the vase.",
      "bad": 2,
      "fix": [
       "breaking"
      ],
      "why": "После *deny* — -ing: *breaking*.",
      "wrong": [
       {
        "a": [
         "to break",
         "broke"
        ],
        "why": "После *deny* — только -ing: *breaking*."
       }
      ]
     }
    },
    {
     "s": "It's not worth buy a new phone.",
     "bad": 3,
     "fix": [
      "buying"
     ],
     "why": "После *it's not worth* — -ing: *buying*.",
     "wrong": [
      {
       "a": [
        "to buy",
        "bought"
       ],
       "why": "После *it's not worth* — только -ing: *buying*."
      }
     ],
     "retry": {
      "s": "It's no use cry about it.",
      "bad": 3,
      "fix": [
       "crying"
      ],
      "why": "После *it's no use* — -ing: *crying*.",
      "wrong": [
       {
        "a": [
         "to cry",
         "cried",
         "criing"
        ],
        "why": "После *it's no use* — -ing, y сохраняется: *crying*."
       }
      ]
     }
    },
    {
     "s": "Tom is used to get up early.",
     "bad": 4,
     "fix": [
      "getting"
     ],
     "why": "*be used to* — «привык»; to — предлог, после него -ing: *getting*.",
     "wrong": [
      {
       "a": [
        "geting",
        "got"
       ],
       "why": "Форма -ing от get — *getting* (t удваивается)."
      }
     ],
     "retry": {
      "s": "I'm not used to wear a uniform.",
      "bad": 4,
      "fix": [
       "wearing"
      ],
      "why": "*be used to* — «привык»; to — предлог, после него -ing: *wearing*.",
      "wrong": [
       {
        "a": [
         "wore",
         "worn"
        ],
        "why": "После предлога — форма -ing: *wearing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После глаголов из памятки, после предлогов (to в look forward to, be used to — тоже!) и после выражений it's no use, there's no point — -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Глаголы avoid, mind, suggest, выражения there's no point, предлоги (at, to в be used to) — дальше -ing.",
     "rows": [
      {
       "s": "I love reading about wild animals.",
       "ok": true,
       "why": "Верно: после *love* (вообще нравится) — -ing.",
       "brief": "Да, love + -ing."
      },
      {
       "s": "Do you mind to wait a minute?",
       "ok": false,
       "why": "После *mind* — только -ing: Do you mind *waiting* a minute?",
       "brief": "Нужно: mind waiting."
      },
      {
       "s": "She's really good at swimming.",
       "ok": true,
       "why": "Верно: после предлога *at* — -ing.",
       "brief": "Да, at + -ing."
      },
      {
       "s": "There's no point to complain.",
       "ok": false,
       "why": "Правильно: There's no point *in complaining* (или no point complaining).",
       "brief": "Нужно: no point in complaining."
      },
      {
       "s": "I'm used to living in a big city.",
       "ok": true,
       "why": "Верно: *be used to* + -ing — «привык жить».",
       "brief": "Да, be used to + -ing."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Глаголы avoid, imagine, suggest, выражения it's not worth, предлоги (in, to в look forward to) — дальше -ing.",
      "rows": [
       {
        "s": "My brother hates getting up early.",
        "ok": true,
        "why": "Верно: после *hate* (вообще не нравится) — -ing.",
        "brief": "Да, hate + -ing."
       },
       {
        "s": "Imagine to live on a desert island!",
        "ok": false,
        "why": "После *imagine* — только -ing: Imagine *living* on a desert island!",
        "brief": "Нужно: imagine living."
       },
       {
        "s": "Are you interested in learning Spanish?",
        "ok": true,
        "why": "Верно: после предлога *in* — -ing.",
        "brief": "Да, in + -ing."
       },
       {
        "s": "It's not worth to wait for the bus.",
        "ok": false,
        "why": "После *it's not worth* — -ing: It's not worth *waiting* for the bus.",
        "brief": "Нужно: not worth waiting."
       },
       {
        "s": "We're looking forward to meeting you.",
        "ok": true,
        "why": "Верно: *to* в look forward to — предлог, после него -ing.",
        "brief": "Да, look forward to + -ing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит? Соедини",
   "hint": "Вспомни памятку: эти глаголы и выражения требуют после себя -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "avoid doing sth",
       "r": "избегать",
       "why": "*avoid* — избегать: avoid using plastic."
      },
      {
       "l": "deny doing sth",
       "r": "отрицать",
       "why": "*deny* — отрицать: He denied breaking it."
      },
      {
       "l": "admit doing sth",
       "r": "признавать",
       "why": "*admit* — признавать: She admitted eating it."
      },
      {
       "l": "fancy doing sth",
       "r": "хотеть, быть не прочь",
       "why": "*fancy* — быть не прочь: Do you fancy going out?"
      },
      {
       "l": "mind doing sth",
       "r": "возражать",
       "why": "*mind* — возражать: Do you mind waiting?"
      },
      {
       "l": "suggest doing sth",
       "r": "предлагать",
       "why": "*suggest* — предлагать: I suggest leaving now."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "consider doing sth",
        "r": "обдумывать",
        "why": "*consider* — обдумывать: I'm considering joining the club."
       },
       {
        "l": "imagine doing sth",
        "r": "представлять",
        "why": "*imagine* — представлять: Imagine living on Mars!"
       },
       {
        "l": "miss doing sth",
        "r": "скучать по",
        "why": "*miss* — скучать: I miss playing football."
       },
       {
        "l": "practise doing sth",
        "r": "тренироваться",
        "why": "*practise* — тренироваться: Practise speaking every day."
       },
       {
        "l": "can't help doing sth",
        "r": "не могу не…",
        "why": "*can't help* — не могу не: I can't help laughing."
       },
       {
        "l": "it's no use doing sth",
        "r": "бесполезно",
        "why": "*it's no use* — бесполезно: It's no use crying."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "После сигнала (fancy, look forward to, it's no use…) — глагол с -ing.",
   "items": [
    {
     "ru": "Не хочешь сходить в кино?",
     "words": [
      "Do",
      "you",
      "fancy",
      "going",
      "to",
      "the",
      "cinema"
     ],
     "extra": [
      "go"
     ],
     "extraWhy": {
      "go": "После *fancy* нужна форма -ing: *going*."
     },
     "answer": "Do you fancy going to the cinema?",
     "why": "После *fancy* — -ing: fancy *going*.",
     "wrong": [
      {
       "a": "Do you fancy to the cinema going",
       "why": "*going* стоит сразу после fancy: fancy going to the cinema."
      }
     ],
     "other": "Начни с Do you fancy …",
     "retry": {
      "ru": "Не хочешь пойти поплавать?",
      "words": [
       "Do",
       "you",
       "fancy",
       "going",
       "swimming"
      ],
      "extra": [
       "swim"
      ],
      "extraWhy": {
       "swim": "go + -ing про занятия: go *swimming*."
      },
      "answer": "Do you fancy going swimming?",
      "why": "После *fancy* — -ing, и go + -ing про занятия: *going swimming*.",
      "wrong": [
       {
        "a": "Do you fancy swimming going",
        "why": "Сначала *going*, потом занятие: going swimming."
       }
      ],
      "other": "Начни с Do you fancy …"
     }
    },
    {
     "ru": "Я с нетерпением жду встречи с двоюродными братьями.",
     "words": [
      "I'm",
      "looking",
      "forward",
      "to",
      "seeing",
      "my",
      "cousins"
     ],
     "extra": [
      "see"
     ],
     "extraWhy": {
      "see": "После предлога *to* нужна форма -ing: *seeing*."
     },
     "answer": "I'm looking forward to seeing my cousins.",
     "why": "*to* — предлог, после него -ing: looking forward to *seeing*.",
     "wrong": [
      {
       "a": "I'm looking to forward seeing my cousins",
       "why": "Выражение не разрывается: *looking forward to* + seeing."
      }
     ],
     "other": "Начни с I'm looking forward to …",
     "retry": {
      "ru": "Я привыкла рано вставать.",
      "words": [
       "I'm",
       "used",
       "to",
       "getting",
       "up",
       "early"
      ],
      "extra": [
       "get"
      ],
      "extraWhy": {
       "get": "После предлога *to* нужна форма -ing: *getting*."
      },
      "answer": "I'm used to getting up early.",
      "why": "*be used to* — «привыкла», to — предлог, после него -ing: *getting up*.",
      "wrong": [
       {
        "a": "I'm used to early getting up",
        "why": "*early* ставим в конце: getting up early."
       }
      ],
      "other": "Начни с I'm used to …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "-ing после avoid, enjoy, suggest, look forward to, can't help, it's no use… А после want, decide — to + глагол.",
   "items": [
    {
     "q": "После трёх слов нужен глагол с -ing, а после одного — нет. Какое лишнее?",
     "why": "avoid, enjoy, look forward to — + -ing. want — + to + глагол (want to go).",
     "cards": [
      {
       "t": "want",
       "ok": true,
       "why": "После *want* — to + глагол: want *to go*. После остальных — -ing."
      },
      {
       "t": "avoid",
       "why": "*avoid* + -ing: avoid going."
      },
      {
       "t": "enjoy",
       "why": "*enjoy* + -ing: enjoy going."
      },
      {
       "t": "look forward to",
       "why": "*look forward to* + -ing: look forward to going."
      }
     ],
     "retry": {
      "q": "После трёх слов нужен глагол с -ing, а после одного — нет. Какое лишнее?",
      "why": "suggest, can't help, it's no use — + -ing. decide — + to + глагол (decide to go).",
      "cards": [
       {
        "t": "decide",
        "ok": true,
        "why": "После *decide* — to + глагол: decide *to go*. После остальных — -ing."
       },
       {
        "t": "suggest",
        "why": "*suggest* + -ing: suggest going."
       },
       {
        "t": "can't help",
        "why": "*can't help* + -ing: can't help laughing."
       },
       {
        "t": "it's no use",
        "why": "*it's no use* + -ing: it's no use crying."
       }
      ]
     }
    },
    {
     "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
     "why": "После suggest — -ing: She suggested going home.",
     "cards": [
      {
       "t": "She suggested to go home.",
       "ok": true,
       "why": "Ошибка: после *suggest* — -ing: suggested *going*."
      },
      {
       "t": "It's no use crying.",
       "why": "*it's no use* + -ing — всё верно."
      },
      {
       "t": "I'm good at drawing.",
       "why": "*good at* + -ing — всё верно."
      },
      {
       "t": "He can't help laughing.",
       "why": "*can't help* + -ing — всё верно."
      }
     ],
     "retry": {
      "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
      "why": "После practise — -ing: Practise speaking English every day.",
      "cards": [
       {
        "t": "Practise to speak English every day.",
        "ok": true,
        "why": "Ошибка: после *practise* — -ing: practise *speaking*."
       },
       {
        "t": "I miss playing with my dog.",
        "why": "*miss* + -ing — всё верно."
       },
       {
        "t": "It's not worth waiting.",
        "why": "*it's not worth* + -ing — всё верно."
       },
       {
        "t": "We're interested in recycling.",
        "why": "*interested in* + -ing — всё верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Начни так, как сказано в задании, и поставь глагол в форму -ing.",
   "items": [
    {
     "src": "Don't worry — it doesn't help.",
     "task": "Скажи иначе. Начни с *It's no use…*",
     "answers": [
      "It's no use worrying.",
      "It's no use worrying about it."
     ],
     "why": "После *it's no use* — -ing: It's no use *worrying*.",
     "wrong": [
      {
       "a": [
        "It's no use to worry.",
        "It's no use worry."
       ],
       "why": "После *it's no use* — только -ing: *worrying*."
      }
     ],
     "other": "It's no use + worrying.",
     "retry": {
      "src": "Don't cry — it doesn't help.",
      "task": "Скажи иначе. Начни с *It's no use…*",
      "answers": [
       "It's no use crying.",
       "It's no use crying about it."
      ],
      "why": "После *it's no use* — -ing: It's no use *crying*.",
      "wrong": [
       {
        "a": [
         "It's no use to cry.",
         "It's no use cry."
        ],
        "why": "После *it's no use* — только -ing: *crying*."
       }
      ],
      "other": "It's no use + crying."
     }
    },
    {
     "src": "Let's go swimming.",
     "task": "Спроси иначе. Начни с *Do you fancy…?*",
     "answers": [
      "Do you fancy going swimming?"
     ],
     "why": "После *fancy* — -ing: Do you fancy *going* swimming?",
     "wrong": [
      {
       "a": [
        "Do you fancy to go swimming?",
        "Do you fancy go swimming?"
       ],
       "why": "После *fancy* — только -ing: *going*."
      }
     ],
     "other": "Do you fancy + going swimming?",
     "retry": {
      "src": "Let's watch a film.",
      "task": "Спроси иначе. Начни с *Do you fancy…?*",
      "answers": [
       "Do you fancy watching a film?"
      ],
      "why": "После *fancy* — -ing: Do you fancy *watching* a film?",
      "wrong": [
       {
        "a": [
         "Do you fancy to watch a film?",
         "Do you fancy watch a film?"
        ],
        "why": "После *fancy* — только -ing: *watching*."
       }
      ],
      "other": "Do you fancy + watching a film?"
     }
    }
   ]
  }
 ]
};
