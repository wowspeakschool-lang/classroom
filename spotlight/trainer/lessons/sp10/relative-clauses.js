/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-relative-clauses",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: who, which, that, whose, when, where, why",
 "video": "10+/Relative pronouns and adverbs.mp4",
 "memo": {
  "rule": "Хотим уточнить, *какой именно* человек, предмет, место или день? Ставим после него слово-связку — по-русски это «который», «чей», «где», «когда», «почему».",
  "table": {
   "head": [
    "Связка",
    "О чём",
    "Пример"
   ],
   "rows": [
    [
     "{b:who}\n{b:that}",
     "люди",
     "the *man* {b:who} invented the phone\nчеловек, который изобрёл телефон"
    ],
    [
     "{b:which}\n{b:that}",
     "предметы и животные",
     "the *laptop* {b:which} I bought\nноутбук, который я купил"
    ],
    [
     "{b:whose}",
     "*чей* — о людях, животных и предметах",
     "the *girl* {b:whose} robot won\nдевочка, чей робот победил"
    ],
    [
     "{b:where}",
     "место",
     "the *lab* {b:where} she works\nлаборатория, где она работает"
    ],
    [
     "{b:when}\n{b:that}",
     "время",
     "the *day* {b:when} my laptop crashed\nдень, когда сломался мой ноутбук"
    ],
    [
     "{b:why}",
     "причина — после the reason",
     "the *reason* {b:why} it stopped\nпричина, по которой он перестал работать"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда связку можно убрать",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "{g:Можно}",
      "The phone ({b:that}) *I* bought is great.\nТелефон, (который) я купил, — отличный.",
      "после связки — *новое «кто»* (I)"
     ],
     [
      "{r:Нельзя}",
      "The man {b:who} *fixed* it was kind.\nЧеловек, который его починил, был добрым.",
      "после связки сразу *глагол*"
     ],
     [
      "{r:Нельзя}",
      "the girl {b:whose} phone…",
      "*whose* не убирается никогда"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "the robot who cleans the floor",
    "good": "the robot which cleans the floor",
    "why": "*who* — только о людях."
   },
   {
    "bad": "the shop which I bought my laptop",
    "good": "the shop where I bought my laptop",
    "why": "О месте — *where*."
   },
   {
    "bad": "the boy who his phone was stolen",
    "good": "the boy whose phone was stolen",
    "why": "«чей» — *whose*, и без his / her."
   }
  ],
  "remember": "Связку *who / which / that* можно убрать, только если после неё идёт {g:новое «кто»} (I, we, my dad…). Сразу глагол — {r:нельзя}.",
  "note": "*whom* — книжная форма who, когда о человеке можно спросить «кого? кому?»: the engineer whom we met. В разговоре чаще who, that или без связки.",
  "examples": [
   {
    "en": "Alexander Graham Bell was the man who invented the telephone.",
    "ru": "Александр Белл — человек, который изобрёл телефон."
   },
   {
    "en": "I've lost the charger (that) you gave me.",
    "ru": "Я потерял зарядку, которую ты мне дал."
   },
   {
    "en": "That's the girl whose robot won the competition.",
    "ru": "Это девочка, чей робот победил в соревновании."
   },
   {
    "en": "This is the shop where I bought my tablet.",
    "ru": "Это магазин, где я купил свой планшет."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Объясни слово",
   "say": "Соедини начало и конец определения.",
   "hint": "Человек → *who*, предмет → *which*, место → *where*, время → *when*, «чей» → *whose*.",
   "items": [
    {
     "pairs": [
      {
       "l": "An inventor is a person",
       "r": "who creates new things.",
       "why": "Person — человек: *who*."
      },
      {
       "l": "A printer is a machine",
       "r": "which puts words and pictures on paper.",
       "why": "Machine — предмет: *which*."
      },
      {
       "l": "A computer lab is a room",
       "r": "where students use computers.",
       "why": "Room — место: *where*."
      },
      {
       "l": "Launch day is the day",
       "r": "when a new gadget goes on sale.",
       "why": "Day — время: *when*."
      },
      {
       "l": "An online friend is a friend",
       "r": "whose face you may never see.",
       "why": "«Чьё лицо» — *whose*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A programmer is a person",
        "r": "who writes computer programs.",
        "why": "Person — человек: *who*."
       },
       {
        "l": "A smartphone is a phone",
        "r": "which can connect to the internet.",
        "why": "Phone — предмет: *which*."
       },
       {
        "l": "An internet café is a place",
        "r": "where you can go online.",
        "why": "Place — место: *where*."
       },
       {
        "l": "The weekend is the time",
        "r": "when most of us play video games.",
        "why": "Time — время: *when*."
       },
       {
        "l": "A YouTuber is a person",
        "r": "whose videos are watched online.",
        "why": "«Чьи видео» — *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "who, which или whose?",
   "say": "Выбери связку.",
   "hint": "*who* — о людях, *which* — о предметах и животных, *whose* — «чей» (после него сразу то, что кому-то принадлежит).",
   "items": [
    {
     "q": "Alexander Graham Bell was the man ___ invented the telephone.",
     "opts": [
      {
       "t": "who",
       "ok": true,
       "why": "The man — человек: *who*."
      },
      {
       "t": "which",
       "why": "*which* — о предметах. О человеке — *who*."
      },
      {
       "t": "whose",
       "why": "*whose* — «чей»: после него идёт то, что кому-то принадлежит. А здесь «который изобрёл» — *who*."
      }
     ],
     "retry": {
      "q": "Tim Berners-Lee is the scientist ___ created the World Wide Web.",
      "opts": [
       {
        "t": "who",
        "ok": true,
        "why": "The scientist — человек: *who*."
       },
       {
        "t": "which",
        "why": "*which* — о предметах. О человеке — *who*."
       },
       {
        "t": "where",
        "why": "*where* — о месте. О человеке — *who*."
       }
      ]
     }
    },
    {
     "q": "I can't find the charger ___ came with my phone.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "The charger — предмет: *which*."
      },
      {
       "t": "who",
       "why": "*who* — только о людях. Зарядка — предмет: *which*."
      },
      {
       "t": "where",
       "why": "*where* — о месте. Зарядка — предмет: *which*."
      }
     ],
     "retry": {
      "q": "This is the app ___ helps me learn English.",
      "opts": [
       {
        "t": "that",
        "ok": true,
        "why": "The app — предмет: *that* (или which)."
       },
       {
        "t": "who",
        "why": "*who* — только о людях. Приложение — предмет: *that* / which."
       },
       {
        "t": "whose",
        "why": "*whose* — «чей». А здесь «которое помогает» — *that*."
       }
      ]
     }
    },
    {
     "q": "That's the boy ___ laptop was stolen.",
     "opts": [
      {
       "t": "whose",
       "ok": true,
       "why": "«Мальчик, *чей* ноутбук» — *whose*."
      },
      {
       "t": "who",
       "why": "После связки сразу laptop — то, что принадлежит мальчику. «Чей» — *whose*."
      },
      {
       "t": "who's",
       "why": "*who's* = who is. А нужно «чей» — *whose*."
      }
     ],
     "retry": {
      "q": "She's the girl ___ robot won first prize.",
      "opts": [
       {
        "t": "whose",
        "ok": true,
        "why": "«Девочка, *чей* робот» — *whose*."
       },
       {
        "t": "who",
        "why": "После связки сразу robot — то, что принадлежит девочке. «Чей» — *whose*."
       },
       {
        "t": "which",
        "why": "*which* — о предметах. «Чей» — *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Место, время или причина?",
   "say": "Впиши связку. Если подходят два слова, засчитаем любое.",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason.",
   "items": [
    {
     "q": "This is the shop ___ I bought my new tablet.",
     "answers": [
      "where"
     ],
     "why": "The shop — место: «магазин, где» — *where*.",
     "wrong": [
      {
       "a": [
        "which",
        "that"
       ],
       "why": "После which / that здесь не хватает предлога (bought it in). О месте проще и правильнее — *where*."
      },
      {
       "a": [
        "when"
       ],
       "why": "*when* — о времени. Магазин — место: *where*."
      }
     ],
     "other": "Место — where, время — when, причина — why.",
     "retry": {
      "q": "This is the café ___ we can use free Wi-Fi.",
      "answers": [
       "where"
      ],
      "why": "The café — место: «кафе, где» — *where*.",
      "wrong": [
       {
        "a": [
         "which",
         "that"
        ],
        "why": "После which / that здесь не хватает предлога (use it in). О месте — *where*."
       },
       {
        "a": [
         "when"
        ],
        "why": "*when* — о времени. Кафе — место: *where*."
       }
      ],
      "other": "Место — where, время — when, причина — why."
     }
    },
    {
     "q": "I'll never forget the day ___ my computer crashed before the exam.",
     "answers": [
      "when",
      "that"
     ],
     "why": "The day — время: «день, когда» — *when* (или that).",
     "wrong": [
      {
       "a": [
        "where"
       ],
       "why": "*where* — о месте. День — время: *when*."
      },
      {
       "a": [
        "which"
       ],
       "why": "О времени — *when*: the day when."
      }
     ],
     "other": "Время — when (или that).",
     "retry": {
      "q": "2007 was the year ___ the first iPhone came out.",
      "answers": [
       "when",
       "that"
      ],
      "why": "The year — время: «год, когда» — *when* (или that).",
      "wrong": [
       {
        "a": [
         "where"
        ],
        "why": "*where* — о месте. Год — время: *when*."
       },
       {
        "a": [
         "which"
        ],
        "why": "О времени — *when*: the year when."
       }
      ],
      "other": "Время — when (или that)."
     }
    },
    {
     "q": "Nobody knows the reason ___ the website stopped working.",
     "answers": [
      "why",
      "that"
     ],
     "why": "После the reason — *why*: «причина, по которой».",
     "wrong": [
      {
       "a": [
        "because"
       ],
       "why": "После the reason ставят *why*, а не because."
      },
      {
       "a": [
        "which",
        "where"
       ],
       "why": "После the reason — *why*."
      }
     ],
     "other": "После the reason — why.",
     "retry": {
      "q": "Can you tell me the reason ___ your phone is always off?",
      "answers": [
       "why",
       "that"
      ],
      "why": "После the reason — *why*: «причина, по которой».",
      "wrong": [
       {
        "a": [
         "because"
        ],
        "why": "После the reason ставят *why*, а не because."
       },
       {
        "a": [
         "which",
         "where"
        ],
        "why": "После the reason — *why*."
       }
      ],
      "other": "После the reason — why."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно ли убрать связку?",
   "say": "Можно ли выкинуть выделенное слово, не сломав предложение? Разложи по столбикам.",
   "hint": "Смотри, что идёт сразу после связки. Новое «кто» (I, we, my brother) — связку можно убрать. Сразу глагол — нельзя. *whose* не убирается никогда.",
   "items": [
    {
     "cols": [
      "Можно убрать",
      "Нельзя убрать"
     ],
     "cards": [
      {
       "t": "The game *that* I downloaded is great.",
       "c": 0,
       "why": "После that — новое «кто» (I): можно сказать The game I downloaded…"
      },
      {
       "t": "The phone *which* my dad bought is very fast.",
       "c": 0,
       "why": "После which — новое «кто» (my dad): The phone my dad bought…"
      },
      {
       "t": "The engineer *who* we met was friendly.",
       "c": 0,
       "why": "После who — новое «кто» (we): The engineer we met…"
      },
      {
       "t": "The man *who* fixed my laptop was very kind.",
       "c": 1,
       "why": "После who сразу глагол (fixed) — убрать нельзя."
      },
      {
       "t": "The robot *which* won the prize can dance.",
       "c": 1,
       "why": "После which сразу глагол (won) — убрать нельзя."
      },
      {
       "t": "The girl *whose* tablet broke was upset.",
       "c": 1,
       "why": "*whose* не убирается никогда."
      }
     ],
     "why": "Новое «кто» после связки — можно убрать. Сразу глагол или whose — нельзя.",
     "retry": {
      "cols": [
       "Можно убрать",
       "Нельзя убрать"
      ],
      "cards": [
       {
        "t": "The website *that* we use for homework is down.",
        "c": 0,
        "why": "После that — новое «кто» (we): The website we use…"
       },
       {
        "t": "The video *which* Tom made got lots of views.",
        "c": 0,
        "why": "После which — новое «кто» (Tom): The video Tom made…"
       },
       {
        "t": "The teacher *who* I asked didn't know.",
        "c": 0,
        "why": "После who — новое «кто» (I): The teacher I asked…"
       },
       {
        "t": "The app *that* tells you the weather is free.",
        "c": 1,
        "why": "После that сразу глагол (tells) — убрать нельзя."
       },
       {
        "t": "The boy *who* sits next to me loves gadgets.",
        "c": 1,
        "why": "После who сразу глагол (sits) — убрать нельзя."
       },
       {
        "t": "The scientist *whose* invention changed the world was poor.",
        "c": 1,
        "why": "*whose* не убирается никогда."
       }
      ],
      "why": "Новое «кто» после связки — можно убрать. Сразу глагол или whose — нельзя."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выставка технологий",
   "say": "Выбери подходящую связку в каждой реплике.",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason.",
   "items": [
    {
     "names": [
      "Chloe",
      "Ryan"
     ],
     "scene": "Хлоя и Райан пришли на школьную выставку технологий.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Ryan! That's the robot ___ won first prize.",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "Robot — предмет: *which*."
        },
        {
         "t": "who",
         "why": "*who* — только о людях. Робот — предмет: *which*."
        },
        {
         "t": "where",
         "why": "*where* — о месте. Робот — предмет: *which*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And who's the girl ___ is standing next to it?",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "Girl — человек: *who*."
        },
        {
         "t": "which",
         "why": "*which* — о предметах. О человеке — *who*."
        },
        {
         "t": "whose",
         "why": "*whose* — «чей». А здесь «которая стоит» — *who*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's Amy, the girl ___ dad is an engineer.",
       "opts": [
        {
         "t": "whose",
         "ok": true,
         "why": "«Девочка, *чей* папа» — *whose*."
        },
        {
         "t": "who",
         "why": "После связки сразу dad — тот, кто ей «принадлежит». «Чей» — *whose*."
        },
        {
         "t": "who's",
         "why": "*who's* = who is. А нужно «чей» — *whose*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow. Is this the room ___ they built it?",
       "opts": [
        {
         "t": "where",
         "ok": true,
         "why": "Room — место: «комната, где» — *where*."
        },
        {
         "t": "which",
         "why": "После which здесь не хватает in. О месте — *where*."
        },
        {
         "t": "when",
         "why": "*when* — о времени. Комната — место: *where*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And Friday is the day ___ they're showing it on TV!",
       "opts": [
        {
         "t": "when",
         "ok": true,
         "why": "Day — время: «день, когда» — *when*."
        },
        {
         "t": "where",
         "why": "*where* — о месте. День — время: *when*."
        },
        {
         "t": "which",
         "why": "О времени — *when*: the day when."
        }
       ]
      }
     ],
     "why": "who — люди, which — предметы, whose — «чей», where — место, when — время.",
     "retry": {
      "names": [
       "Harry",
       "Zoe"
      ],
      "scene": "Гарри и Зоя спорят, какое изобретение самое важное.",
      "lines": [
       {
        "who": 0,
        "t": "I think it's the computer — the machine ___ changed everything.",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "Machine — предмет: *which*."
         },
         {
          "t": "who",
          "why": "*who* — только о людях. Машина — предмет: *which*."
         },
         {
          "t": "where",
          "why": "*where* — о месте. Машина — предмет: *which*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe. But what about the man ___ invented the telephone?",
        "opts": [
         {
          "t": "who",
          "ok": true,
          "why": "Man — человек: *who*."
         },
         {
          "t": "which",
          "why": "*which* — о предметах. О человеке — *who*."
         },
         {
          "t": "whose",
          "why": "*whose* — «чей». А здесь «который изобрёл» — *who*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Bell? He was the inventor ___ first phone call was to his assistant.",
        "opts": [
         {
          "t": "whose",
          "ok": true,
          "why": "«Изобретатель, *чей* первый звонок» — *whose*."
         },
         {
          "t": "who",
          "why": "После связки — first phone call, то, что «принадлежит» Беллу. «Чей» — *whose*."
         },
         {
          "t": "who's",
          "why": "*who's* = who is. А нужно «чей» — *whose*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Right. I love museums ___ you can see old gadgets.",
        "opts": [
         {
          "t": "where",
          "ok": true,
          "why": "Museums — место: «музеи, где» — *where*."
         },
         {
          "t": "which",
          "why": "После which здесь не хватает in. О месте — *where*."
         },
         {
          "t": "when",
          "why": "*when* — о времени. Музей — место: *where*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Me too! Do you remember the day ___ we visited the Science Museum?",
        "opts": [
         {
          "t": "when",
          "ok": true,
          "why": "Day — время: «день, когда» — *when*."
         },
         {
          "t": "where",
          "why": "*where* — о месте. День — время: *when*."
         },
         {
          "t": "which",
          "why": "О времени — *when*: the day when."
         }
        ]
       }
      ],
      "why": "which — предметы, who — люди, whose — «чей», where — место, when — время."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения в одно",
   "say": "Сделай из двух предложений одно.",
   "hint": "Второе предложение становится частью первого: he / she → *who*, it → *which*, his / her → *whose*.",
   "items": [
    {
     "src": "This is the woman. She designed our school website.",
     "task": "Соедини в одно предложение с who.",
     "answers": [
      "This is the woman who designed our school website.",
      "This is the woman that designed our school website."
     ],
     "why": "She → *who*: This is the woman *who designed* our school website.",
     "wrong": [
      {
       "a": [
        "This is the woman which designed our school website."
       ],
       "why": "*which* — о предметах. О человеке — *who*."
      },
      {
       "a": [
        "This is the woman who she designed our school website."
       ],
       "why": "who уже заменило she — второй раз she не нужно."
      }
     ],
     "other": "Вместо she — who, сразу после the woman.",
     "retry": {
      "src": "That's the engineer. He fixed our printer.",
      "task": "Соедини в одно предложение с who.",
      "answers": [
       "That's the engineer who fixed our printer.",
       "That's the engineer that fixed our printer."
      ],
      "why": "He → *who*: That's the engineer *who fixed* our printer.",
      "wrong": [
       {
        "a": [
         "That's the engineer which fixed our printer."
        ],
        "why": "*which* — о предметах. О человеке — *who*."
       },
       {
        "a": [
         "That's the engineer who he fixed our printer."
        ],
        "why": "who уже заменило he — второй раз he не нужно."
       }
      ],
      "other": "Вместо he — who, сразу после the engineer."
     }
    },
    {
     "src": "I've got a new phone. It has an amazing camera.",
     "task": "Соедини в одно предложение с which.",
     "answers": [
      "I've got a new phone which has an amazing camera.",
      "I've got a new phone that has an amazing camera."
     ],
     "why": "It → *which*: a new phone *which has* an amazing camera.",
     "wrong": [
      {
       "a": [
        "I've got a new phone who has an amazing camera."
       ],
       "why": "*who* — о людях. Телефон — предмет: *which*."
      },
      {
       "a": [
        "I've got a new phone which it has an amazing camera."
       ],
       "why": "which уже заменило it — второй раз it не нужно."
      }
     ],
     "other": "Вместо it — which, сразу после phone.",
     "retry": {
      "src": "We bought a robot. It can clean the floor.",
      "task": "Соедини в одно предложение с which.",
      "answers": [
       "We bought a robot which can clean the floor.",
       "We bought a robot that can clean the floor."
      ],
      "why": "It → *which*: a robot *which can* clean the floor.",
      "wrong": [
       {
        "a": [
         "We bought a robot who can clean the floor."
        ],
        "why": "*who* — о людях. Робот — предмет: *which*."
       },
       {
        "a": [
         "We bought a robot which it can clean the floor."
        ],
        "why": "which уже заменило it — второй раз it не нужно."
       }
      ],
      "other": "Вместо it — which, сразу после robot."
     }
    },
    {
     "src": "That's the boy. His drone crashed into a tree.",
     "task": "Соедини в одно предложение с whose.",
     "answers": [
      "That's the boy whose drone crashed into a tree."
     ],
     "why": "His → *whose*: the boy *whose drone* crashed.",
     "wrong": [
      {
       "a": [
        "That's the boy whose his drone crashed into a tree."
       ],
       "why": "whose уже значит «чей» — his не нужно."
      },
      {
       "a": [
        "That's the boy who his drone crashed into a tree."
       ],
       "why": "«Чей» — *whose*, а не who his."
      }
     ],
     "other": "Вместо his — whose.",
     "retry": {
      "src": "I know a girl. Her brother makes video games.",
      "task": "Соедини в одно предложение с whose.",
      "answers": [
       "I know a girl whose brother makes video games."
      ],
      "why": "Her → *whose*: a girl *whose brother* makes video games.",
      "wrong": [
       {
        "a": [
         "I know a girl whose her brother makes video games."
        ],
        "why": "whose уже значит «чей» — her не нужно."
       },
       {
        "a": [
         "I know a girl who her brother makes video games."
        ],
        "why": "«Чей» — *whose*, а не who her."
       }
      ],
      "other": "Вместо her — whose."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Новый ноутбук",
   "hint": "Смотри, что идёт сразу после связки. Новое «кто» (I, we, my brother) — связку можно убрать. Сразу глагол — нельзя. *whose* не убирается никогда.",
   "items": [
    {
     "task": "Нажми на связки, которые можно убрать.",
     "text": "The laptop that I got for my birthday is amazing. The man who sold it to me was very helpful. The games which my brother plays on it are really fast. My friend whose laptop is very old is jealous! The camera that I use for video calls is great too.",
     "ok": [
      2,
      22,
      42
     ],
     "notes": {
      "12": "После who сразу глагол (sold) — убрать нельзя.",
      "33": "*whose* не убирается никогда."
     },
     "why": "Можно убрать: that I got, which my brother plays, that I use — после них новое «кто». После who сразу глагол, whose не убирается.",
     "retry": {
      "task": "Нажми на связки, которые можно убрать.",
      "text": "The robot that we built at school can talk. The teacher who helped us is an engineer. The program which Sam wrote makes the robot dance. A girl whose dad works for a TV channel filmed it. The video that she made got lots of views.",
      "ok": [
       2,
       19,
       39
      ],
      "notes": {
       "11": "После who сразу глагол (helped) — убрать нельзя.",
       "28": "*whose* не убирается никогда."
      },
      "why": "Можно убрать: that we built, which Sam wrote, that she made — после них новое «кто». После who сразу глагол, whose не убирается."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason.",
   "items": [
    {
     "s": "The robot who cleans our floor is very quiet.",
     "bad": 2,
     "fix": [
      "which",
      "that"
     ],
     "why": "Robot — предмет: *which* или *that*.",
     "wrong": [
      {
       "a": [
        "whose",
        "where"
       ],
       "why": "«Робот, который убирает» — *which* / that."
      }
     ],
     "pick": {
      "3": "cleans стоит правильно. Ошибка в связке."
     },
     "retry": {
      "s": "I lost the USB stick who had all my homework on it.",
      "bad": 5,
      "fix": [
       "which",
       "that"
      ],
      "why": "USB stick — предмет: *which* или *that*.",
      "wrong": [
       {
        "a": [
         "whose",
         "where"
        ],
        "why": "«Флешка, на которой была» — *which* / that."
       }
      ],
      "pick": {
       "6": "had стоит правильно. Ошибка в связке."
      }
     }
    },
    {
     "s": "This is the shop which I bought my laptop.",
     "bad": 4,
     "fix": [
      "where"
     ],
     "why": "The shop — место: *where*.",
     "wrong": [
      {
       "a": [
        "when",
        "that"
       ],
       "why": "О месте — *where*: the shop where I bought…"
      }
     ],
     "pick": {
      "6": "bought стоит правильно. Ошибка в связке."
     },
     "retry": {
      "s": "That's the lab which my mum works.",
      "bad": 3,
      "fix": [
       "where"
      ],
      "why": "The lab — место: *where*.",
      "wrong": [
       {
        "a": [
         "when",
         "that"
        ],
        "why": "О месте — *where*: the lab where my mum works."
       }
      ],
      "pick": {
       "6": "works стоит правильно. Ошибка в связке."
      }
     }
    },
    {
     "s": "That's the boy who's phone was stolen.",
     "bad": 3,
     "fix": [
      "whose"
     ],
     "why": "«Чей телефон» — *whose*. who's = who is.",
     "wrong": [
      {
       "a": [
        "who",
        "which"
       ],
       "why": "Телефон принадлежит мальчику: «чей» — *whose*."
      }
     ],
     "pick": {
      "4": "phone стоит правильно. Ошибка в связке."
     },
     "retry": {
      "s": "I met a woman who robot can cook dinner.",
      "bad": 4,
      "fix": [
       "whose"
      ],
      "why": "«Чей робот» — *whose*.",
      "wrong": [
       {
        "a": [
         "which",
         "who's"
        ],
        "why": "Робот принадлежит женщине: «чей» — *whose*."
       }
      ],
      "pick": {
       "5": "robot стоит правильно. Ошибка в связке."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "*who / that* — люди, *which / that* — предметы и животные, *whose* — «чей», *where* — место, *when* — время, *why* — после the reason. Связку перед глаголом не убираем.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The man who invented the telephone was born in Scotland.",
       "ok": true,
       "why": "Man — человек, *who*. Верно.",
       "brief": "Человек → who."
      },
      {
       "s": "I can't find the charger who came with my phone.",
       "ok": false,
       "why": "Charger — предмет: *the charger which / that came…*",
       "brief": "Предмет → which / that."
      },
      {
       "s": "The tablet I bought last week is broken.",
       "ok": true,
       "why": "После tablet — новое «кто» (I), связку можно убрать. Верно.",
       "brief": "Связку можно убрать."
      },
      {
       "s": "This is the café which we always meet.",
       "ok": false,
       "why": "Café — место: *the café where we always meet*.",
       "brief": "Место → where."
      },
      {
       "s": "That's the girl whose drone won the race.",
       "ok": true,
       "why": "«Чей дрон» — whose. Верно.",
       "brief": "«Чей» → whose."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "who — люди, which — предметы, whose — «чей», where — место. Связку можно убрать, если дальше новое «кто».",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The app which I use most is free.",
        "ok": true,
        "why": "App — предмет, *which*. Верно.",
        "brief": "Предмет → which."
       },
       {
        "s": "The boy who his laptop broke is sad.",
        "ok": false,
        "why": "«Чей ноутбук» — *the boy whose laptop broke*.",
        "brief": "«Чей» → whose."
       },
       {
        "s": "The engineer who fixed it was very quick.",
        "ok": true,
        "why": "Engineer — человек, *who*; после who глагол — связка нужна. Верно.",
        "brief": "Человек → who."
       },
       {
        "s": "I remember the day where I got my first phone.",
        "ok": false,
        "why": "Day — время: *the day when I got…*",
        "brief": "Время → when."
       },
       {
        "s": "The game my brother made is really fun.",
        "ok": true,
        "why": "После game — новое «кто» (my brother), связку можно убрать. Верно.",
        "brief": "Связку можно убрать."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "who — люди, which — предметы, whose — «чей», when — время. Связку можно убрать, если дальше новое «кто»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Человек → *who*, «чей» → *whose*, место → *where*, время → *when*. Связка стоит сразу после слова, которое уточняет. Одно слово лишнее.",
   "items": [
    {
     "ru": "Это человек, который изобрёл телефон.",
     "words": [
      "this",
      "is",
      "the",
      "man",
      "who",
      "invented",
      "the",
      "telephone"
     ],
     "answer": "This is the man who invented the telephone.",
     "why": "Man — человек: *who*.",
     "extra": [
      "which"
     ],
     "extraWhy": {
      "which": "*which* — о предметах. О человеке — who."
     },
     "other": "Начни с This is the man …",
     "retry": {
      "ru": "Это девочка, чей робот победил.",
      "words": [
       "this",
       "is",
       "the",
       "girl",
       "whose",
       "robot",
       "won"
      ],
      "answer": "This is the girl whose robot won.",
      "why": "«Чей робот» — *whose*.",
      "extra": [
       "who"
      ],
      "extraWhy": {
       "who": "«Чей» — whose, а не who."
      },
      "other": "Начни с This is the girl …"
     }
    },
    {
     "ru": "Это магазин, где я купил свой телефон.",
     "words": [
      "this",
      "is",
      "the",
      "shop",
      "where",
      "I",
      "bought",
      "my",
      "phone"
     ],
     "answer": "This is the shop where I bought my phone.",
     "why": "Shop — место: *where*.",
     "extra": [
      "which"
     ],
     "extraWhy": {
      "which": "После which здесь не хватало бы in. О месте — where."
     },
     "other": "Начни с This is the shop …",
     "retry": {
      "ru": "Это день, когда вышла новая игра.",
      "words": [
       "this",
       "is",
       "the",
       "day",
       "when",
       "the",
       "new",
       "game",
       "came",
       "out"
      ],
      "answer": "This is the day when the new game came out.",
      "why": "Day — время: *when*.",
      "extra": [
       "where"
      ],
      "extraWhy": {
       "where": "*where* — о месте. О времени — when."
      },
      "other": "Начни с This is the day …"
     }
    }
   ]
  }
 ]
};
