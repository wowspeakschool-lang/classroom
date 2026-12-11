/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-relative-clauses",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Relative pronouns / Relative clauses",
 "title": "Relative clauses: who, which, that, whose",
 "video": "10+/Relative pronouns and adverbs.mp4",
 "memo": {
  "rule": "Хотим уточнить, *какой именно* человек или предмет? Сразу после него ставим связку: «который» — {b:who / which / that}, «чей» — {b:whose}.",
  "table": {
   "head": [
    "Связка",
    "О ком, о чём",
    "Пример"
   ],
   "rows": [
    [
     "{b:who}\n{b:that}",
     "люди",
     "a *friend* {b:who} helps me\nдруг, который мне помогает"
    ],
    [
     "{b:whom}",
     "люди, «кого? кому?» — книжно",
     "the *teacher* {b:whom} we asked\nучитель, которого мы спросили"
    ],
    [
     "{b:which}\n{b:that}",
     "предметы и животные",
     "the *exam* {b:which} I passed\nэкзамен, который я сдал"
    ],
    [
     "{b:whose}",
     "*чей* — о людях, животных и предметах",
     "the *girl* {b:whose} phone rang\nдевочка, чей телефон зазвонил"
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
      "The book ({b:that}) *you* lent me is great.\nКнига, которую ты мне одолжил, — отличная.",
      "после связки — *новое «кто»* (you)"
     ],
     [
      "{r:Нельзя}",
      "The boy {b:who} *lives* next door is nice.\nМальчик, который живёт рядом, — милый.",
      "после связки сразу *глагол*"
     ],
     [
      "{r:Нельзя}",
      "the girl {b:whose} dad…",
      "*whose* не убирается никогда"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "the girl which sits next to me",
    "good": "the girl who sits next to me",
    "why": "*which* — о предметах. О людях — *who / that*."
   },
   {
    "bad": "the boy who his bike was stolen",
    "good": "the boy whose bike was stolen",
    "why": "«чей» — *whose*, и без his / her."
   },
   {
    "bad": "The man lives next door is a doctor.",
    "good": "The man who lives next door is a doctor.",
    "why": "После связки сразу глагол — убирать её нельзя."
   }
  ],
  "remember": "Связку *who / which / that* можно убрать, только если после неё идёт {g:новое «кто»} (I, you, my mum…). Сразу глагол — {r:нельзя}. {b:whose} не убирается никогда.",
  "note": "*whom* — книжный вариант who, когда о человеке спрашиваем «кого? кому?»: the student whom I helped. В разговоре чаще who, that или вообще без связки.",
  "examples": [
   {
    "en": "A counsellor is a person who helps students with their problems.",
    "ru": "Школьный психолог — это человек, который помогает ученикам с их проблемами."
   },
   {
    "en": "Jane Eyre is a novel which tells the story of a brave orphan.",
    "ru": "«Джейн Эйр» — роман, который рассказывает историю смелой сироты."
   },
   {
    "en": "I've got a friend whose parents are both doctors.",
    "ru": "У меня есть друг, у которого оба родителя врачи."
   },
   {
    "en": "The advice (that) my mum gave me really helped.",
    "ru": "Совет, который дала мне мама, правда помог."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это? Кто это?",
   "hint": "Человек → *who*, предмет → *which*, «чей» → *whose*. И смотри на смысл.",
   "items": [
    {
     "pairs": [
      {
       "l": "A tutor is a teacher",
       "r": "who gives private lessons.",
       "why": "Учитель — человек: *who* gives private lessons."
      },
      {
       "l": "An orphan is a child",
       "r": "whose parents have died.",
       "why": "«Ребёнок, чьи родители умерли» — *whose* parents."
      },
      {
       "l": "A helpline is a phone service",
       "r": "which gives free advice to people in trouble.",
       "why": "Служба — не человек: *which* gives free advice."
      },
      {
       "l": "A widow is a woman",
       "r": "whose husband has died.",
       "why": "«Женщина, чей муж умер» — *whose* husband."
      },
      {
       "l": "A planner is a notebook",
       "r": "which helps you organise your time.",
       "why": "Блокнот — предмет: *which* helps you."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A classmate is a person",
        "r": "who studies in the same class as you.",
        "why": "Человек — *who*: одноклассник учится с тобой в одном классе."
       },
       {
        "l": "A volunteer is someone",
        "r": "who works without pay.",
        "why": "Человек — *who*: волонтёр работает бесплатно."
       },
       {
        "l": "A stress ball is a soft ball",
        "r": "which you squeeze when you feel nervous.",
        "why": "Мячик — предмет: *which* you squeeze."
       },
       {
        "l": "A lucky person is someone",
        "r": "whose wishes often come true.",
        "why": "«Человек, чьи желания сбываются» — *whose* wishes."
       },
       {
        "l": "An alarm clock is a clock",
        "r": "which wakes you up in the morning.",
        "why": "Часы — предмет: *which* wakes you up."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "who, which или whose?",
   "hint": "*who* — о людях, *which* — о предметах, *whose* — «чей» (после него сразу слово: whose house). *who's* = who is.",
   "items": [
    {
     "q": "Jane Eyre is a novel ___ tells the story of a brave orphan girl.",
     "opts": [
      {
       "t": "which",
       "ok": true,
       "why": "Роман — это книга, предмет: *which* tells the story."
      },
      {
       "t": "who",
       "why": "*who* — только о людях, а роман — книга: *which*."
      },
      {
       "t": "whose",
       "why": "*whose* — «чей», после него идёт слово (whose hero). Здесь «роман, который рассказывает» — *which*."
      }
     ],
     "retry": {
      "q": "Charlotte Brontë was the writer ___ created Jane Eyre.",
      "opts": [
       {
        "t": "who",
        "ok": true,
        "why": "Писательница — человек: *who* created."
       },
       {
        "t": "which",
        "why": "*which* — о предметах, а писательница — человек: *who*."
       },
       {
        "t": "whose",
        "why": "*whose* — «чей», после него идёт слово. Здесь «писательница, которая создала» — *who*."
       }
      ]
     }
    },
    {
     "q": "Mrs Reed is the aunt ___ house Jane lives in as a child.",
     "opts": [
      {
       "t": "whose",
       "ok": true,
       "why": "«Тётя, в чьём доме живёт Джейн» — *whose* house."
      },
      {
       "t": "who",
       "why": "*who house* так не говорят. «Чей дом» — *whose* house."
      },
      {
       "t": "who's",
       "why": "*who's* = who is («кто есть»). «Чей дом» — *whose*."
      }
     ],
     "retry": {
      "q": "Helen is the girl ___ friendship helps Jane at Lowood School.",
      "opts": [
       {
        "t": "whose",
        "ok": true,
        "why": "«Девочка, чья дружба помогает Джейн» — *whose* friendship."
       },
       {
        "t": "who",
        "why": "*who friendship* так не говорят. «Чья дружба» — *whose* friendship."
       },
       {
        "t": "who's",
        "why": "*who's* = who is («кто есть»). «Чья дружба» — *whose*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку",
   "hint": "Люди — *who* или *that*, предметы — *which* или *that*, «чей» — *whose*. В этих предложениях связку убрать нельзя — впиши её.",
   "items": [
    {
     "q": "People ___ are under a lot of stress often sleep badly.",
     "answers": [
      "who",
      "that"
     ],
     "why": "Люди — *who* (или *that*): people who are under stress.",
     "wrong": [
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а people — люди: *who* или *that*."
      },
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей», после него нужно слово (whose parents). Здесь «люди, которые» — *who*."
      }
     ],
     "other": "Одно слово — «которые» о людях.",
     "retry": {
      "q": "Students ___ do some sport usually cope with exam stress better.",
      "answers": [
       "who",
       "that"
      ],
      "why": "Ученики — люди: *who* (или *that*) do some sport.",
      "wrong": [
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а students — люди: *who* или *that*."
       },
       {
        "a": [
         "whose"
        ],
        "why": "*whose* — «чей», после него нужно слово. Здесь «ученики, которые» — *who*."
       }
      ],
      "other": "Одно слово — «которые» о людях."
     }
    },
    {
     "q": "Writing a to-do list is a simple trick ___ helps you feel calmer.",
     "answers": [
      "which",
      "that"
     ],
     "why": "Приём (trick) — не человек: *which* (или *that*) helps.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "*who* — только о людях, а trick — приём: *which* или *that*."
      },
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей», после него нужно слово. Здесь «приём, который помогает» — *which*."
      }
     ],
     "other": "Одно слово — «который» о предмете.",
     "retry": {
      "q": "Yoga is an activity ___ can help you relax.",
      "answers": [
       "which",
       "that"
      ],
      "why": "Занятие — не человек: *which* (или *that*) can help.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "*who* — только о людях, а yoga — занятие: *which* или *that*."
       },
       {
        "a": [
         "whose"
        ],
        "why": "*whose* — «чей», после него нужно слово. Здесь «занятие, которое помогает» — *which*."
       }
      ],
      "other": "Одно слово — «которое» о предмете."
     }
    },
    {
     "q": "I have a friend ___ parents are both doctors.",
     "answers": [
      "whose"
     ],
     "why": "«Друг, чьи родители врачи» — *whose* parents.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "*who parents* так не говорят. «Чьи родители» — *whose*."
      },
      {
       "a": [
        "who's"
       ],
       "why": "*who's* = who is. «Чьи родители» — *whose*."
      },
      {
       "a": [
        "that"
       ],
       "why": "*that* = «который», а здесь «чьи родители» — *whose*."
      }
     ],
     "other": "Одно слово — «чей».",
     "retry": {
      "q": "That's the boy ___ dog bit my little sister.",
      "answers": [
       "whose"
      ],
      "why": "«Мальчик, чья собака укусила» — *whose* dog.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "*who dog* так не говорят. «Чья собака» — *whose*."
       },
       {
        "a": [
         "who's"
        ],
        "why": "*who's* = who is. «Чья собака» — *whose*."
       },
       {
        "a": [
         "that"
        ],
        "why": "*that* = «который», а здесь «чья собака» — *whose*."
       }
      ],
      "other": "Одно слово — «чей»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Перед контрольной",
   "hint": "*who* — люди, *which* — предметы, *whose* — «чей». Если после связки идёт новое «кто» (she, I), связку можно убрать.",
   "items": [
    {
     "names": [
      "Kate",
      "Tom"
     ],
     "scene": "Кейт замечает, что Том волнуется перед контрольной.",
     "lines": [
      {
       "who": 0,
       "t": "You look worried, Tom. What's wrong?"
      },
      {
       "who": 1,
       "t": "It's the maths test ___ we've got on Friday.",
       "opts": [
        {
         "t": "which",
         "ok": true,
         "why": "Контрольная — предмет: *which* (можно и that, и вообще без связки)."
        },
        {
         "t": "who",
         "why": "*who* — о людях, а контрольная — не человек: *which*."
        },
        {
         "t": "whose",
         "why": "*whose* — «чей», после него нужно слово. Здесь «контрольная, которая у нас» — *which*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Why don't you talk to Mrs Green? She's the teacher ___ helps students with stress.",
       "opts": [
        {
         "t": "who",
         "ok": true,
         "why": "Учительница — человек: *who* helps."
        },
        {
         "t": "which",
         "why": "*which* — о предметах, а учительница — человек: *who*."
        },
        {
         "t": "whose",
         "why": "*whose* — «чей», после него нужно слово. Здесь «учительница, которая помогает» — *who*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Isn't she the woman ___ son is in our class?",
       "opts": [
        {
         "t": "whose",
         "ok": true,
         "why": "«Женщина, чей сын в нашем классе» — *whose* son."
        },
        {
         "t": "who's",
         "why": "*who's* = who is. «Чей сын» — *whose*."
        },
        {
         "t": "who",
         "why": "*who son* так не говорят. «Чей сын» — *whose*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And she's really kind. The tips ___ last year really worked.",
       "opts": [
        {
         "t": "she gave me",
         "ok": true,
         "why": "После tips идёт новое «кто» — she, поэтому связку можно убрать: the tips she gave me."
        },
        {
         "t": "who she gave me",
         "why": "*who* — о людях, а tips (советы) — не люди. Да и связку здесь можно убрать: the tips she gave me."
        },
        {
         "t": "she gave me them",
         "why": "*them* лишнее: «которые» уже заложено в конструкции — the tips she gave me."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, I'll go and see her after lunch."
      }
     ],
     "why": "test which — предмет; the teacher who — человек; the woman whose son — «чей»; the tips she gave me — связку убрали, потому что дальше новое «кто» (she).",
     "retry": {
      "names": [
       "Max",
       "Lucy"
      ],
      "scene": "Макс видит, что Люси читает толстую книгу.",
      "lines": [
       {
        "who": 0,
        "t": "What are you reading, Lucy?"
       },
       {
        "who": 1,
        "t": "It's a book ___ my grandma gave me — Jane Eyre.",
        "opts": [
         {
          "t": "which",
          "ok": true,
          "why": "Книга — предмет: *which* (можно и that, и без связки)."
         },
         {
          "t": "who",
          "why": "*who* — о людях, а книга — предмет: *which*."
         },
         {
          "t": "whose",
          "why": "*whose* — «чей», после него нужно слово. Здесь «книга, которую подарила бабушка» — *which*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is that the story about the girl ___ goes to a very strict school?",
        "opts": [
         {
          "t": "who",
          "ok": true,
          "why": "Девочка — человек: *who* goes."
         },
         {
          "t": "which",
          "why": "*which* — о предметах, а девочка — человек: *who*."
         },
         {
          "t": "whose",
          "why": "*whose* — «чей», после него нужно слово. Здесь «девочка, которая ходит в школу» — *who*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. Her best friend there is Helen, a girl ___ kindness changes Jane's life.",
        "opts": [
         {
          "t": "whose",
          "ok": true,
          "why": "«Девочка, чья доброта меняет жизнь Джейн» — *whose* kindness."
         },
         {
          "t": "who",
          "why": "*who kindness* так не говорят. «Чья доброта» — *whose*."
         },
         {
          "t": "who's",
          "why": "*who's* = who is. «Чья доброта» — *whose*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sounds sad. Is it a good film too?"
       },
       {
        "who": 1,
        "t": "Yes! The film ___ in 2011 is great.",
        "opts": [
         {
          "t": "they made",
          "ok": true,
          "why": "После film идёт новое «кто» — they, поэтому связку можно убрать: the film they made."
         },
         {
          "t": "who they made",
          "why": "*who* — о людях, а фильм — не человек. Да и связку здесь можно убрать: the film they made."
         },
         {
          "t": "they made it",
          "why": "*it* лишнее: «который» уже заложено в конструкции — the film they made."
         }
        ]
       }
      ],
      "why": "book which — предмет; the girl who — человек; a girl whose kindness — «чей»; the film they made — связку убрали, потому что дальше новое «кто» (they)."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно убрать связку?",
   "hint": "Посмотри на слово сразу после связки. Новое «кто» (we, I, you, my mum) — можно убрать. Сразу глагол — нельзя. *whose* — нельзя никогда.",
   "items": [
    {
     "cols": [
      "Можно убрать",
      "Нельзя убрать"
     ],
     "cards": [
      {
       "t": "the exam *that* we took on Monday",
       "c": 0,
       "why": "После связки новое «кто» — we: the exam we took."
      },
      {
       "t": "the girl *who* I sit next to",
       "c": 0,
       "why": "После связки новое «кто» — I: the girl I sit next to."
      },
      {
       "t": "the book *which* you lent me",
       "c": 0,
       "why": "После связки новое «кто» — you: the book you lent me."
      },
      {
       "t": "the boy *who* lives next door",
       "c": 1,
       "why": "После *who* сразу глагол lives — без связки непонятно, кто живёт."
      },
      {
       "t": "the app *which* helps me sleep",
       "c": 1,
       "why": "После *which* сразу глагол helps — связку оставляем."
      },
      {
       "t": "the teacher *whose* lessons I love",
       "c": 1,
       "why": "*whose* не убирается никогда."
      }
     ],
     "why": "Убрать можно, если дальше новое «кто»: we took, I sit, you lent. Сразу глагол (lives, helps) или whose — нельзя.",
     "retry": {
      "cols": [
       "Можно убрать",
       "Нельзя убрать"
      ],
      "cards": [
       {
        "t": "the advice *that* my mum gave me",
        "c": 0,
        "why": "После связки новое «кто» — my mum: the advice my mum gave me."
       },
       {
        "t": "the friend *who* I called last night",
        "c": 0,
        "why": "После связки новое «кто» — I: the friend I called."
       },
       {
        "t": "the film *which* we watched in class",
        "c": 0,
        "why": "После связки новое «кто» — we: the film we watched."
       },
       {
        "t": "the pupils *who* won the prize",
        "c": 1,
        "why": "После *who* сразу глагол won — связку оставляем."
       },
       {
        "t": "the club *which* meets on Fridays",
        "c": 1,
        "why": "После *which* сразу глагол meets — связку оставляем."
       },
       {
        "t": "the woman *whose* son is a doctor",
        "c": 1,
        "why": "*whose* не убирается никогда."
       }
      ],
      "why": "Убрать можно, если дальше новое «кто»: my mum gave, I called, we watched. Сразу глагол (won, meets) или whose — нельзя."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. Люди — who, предметы — which, «чей» — whose, who's = who is.",
   "items": [
    {
     "s": "I've got a new planner who helps me organise my week.",
     "bad": 5,
     "fix": [
      "which",
      "that"
     ],
     "why": "Ежедневник — предмет: *which* (или *that*) helps.",
     "wrong": [
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей», а здесь «ежедневник, который помогает» — *which*."
      }
     ],
     "pick": {
      "4": "*planner* на месте. Ошибка — в связке после него."
     },
     "retry": {
      "s": "Is this the bus who goes to the city centre?",
      "bad": 4,
      "fix": [
       "which",
       "that"
      ],
      "why": "Автобус — не человек: *which* (или *that*) goes.",
      "wrong": [
       {
        "a": [
         "whose"
        ],
        "why": "*whose* — «чей», а здесь «автобус, который идёт» — *which*."
       }
      ],
      "pick": {
       "3": "*bus* на месте. Ошибка — в связке после него."
      }
     }
    },
    {
     "s": "He's the student who's essay won the prize.",
     "bad": 3,
     "fix": [
      "whose"
     ],
     "why": "*who's* = who is. «Чьё сочинение» — *whose* essay.",
     "wrong": [
      {
       "a": [
        "who"
       ],
       "why": "*who essay* так не говорят. «Чьё сочинение» — *whose*."
      },
      {
       "a": [
        "which"
       ],
       "why": "*which* — о предметах, а здесь «чьё сочинение» — *whose*."
      }
     ],
     "retry": {
      "s": "I know a girl who's mother is a famous singer.",
      "bad": 4,
      "fix": [
       "whose"
      ],
      "why": "*who's* = who is. «Чья мама» — *whose* mother.",
      "wrong": [
       {
        "a": [
         "who"
        ],
        "why": "*who mother* так не говорят. «Чья мама» — *whose*."
       },
       {
        "a": [
         "which"
        ],
        "why": "*which* — о предметах, а здесь «чья мама» — *whose*."
       }
      ]
     }
    },
    {
     "s": "People which do sport feel less stressed.",
     "bad": 1,
     "fix": [
      "who",
      "that"
     ],
     "why": "People — люди: *who* (или *that*) do sport.",
     "wrong": [
      {
       "a": [
        "whose"
       ],
       "why": "*whose* — «чей», а здесь «люди, которые занимаются спортом» — *who*."
      }
     ],
     "retry": {
      "s": "Students which revise every day do better in exams.",
      "bad": 1,
      "fix": [
       "who",
       "that"
      ],
      "why": "Students — люди: *who* (или *that*) revise.",
      "wrong": [
       {
        "a": [
         "whose"
        ],
        "why": "*whose* — «чей», а здесь «ученики, которые повторяют» — *who*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Какие связки можно убрать?",
   "hint": "Связку можно убрать, если сразу после неё идёт новое «кто» (we, I, my teacher). Если сразу глагол — нельзя.",
   "items": [
    {
     "task": "Нажми на все связки, которые можно убрать без потери смысла.",
     "text": "The exam that we had yesterday was hard. The girl who sits next to me cried. But the tips which my teacher gave me helped. I'm proud of the mark that I got!",
     "ok": [
      2,
      19,
      30
     ],
     "notes": {
      "10": "После *who* сразу глагол sits — убирать нельзя."
     },
     "why": "Убрать можно: the exam (that) we had, the tips (which) my teacher gave, the mark (that) I got. А the girl *who sits* — сразу глагол, нельзя.",
     "retry": {
      "task": "Нажми на все связки, которые можно убрать без потери смысла.",
      "text": "My cousin Sam is a boy who worries a lot. The test that he took last week went well. The friend who he called that night was me! The advice which I gave him was simple: relax.",
      "ok": [
       12,
       21,
       30
      ],
      "notes": {
       "6": "После *who* сразу глагол worries — убирать нельзя."
      },
      "why": "Убрать можно: the test (that) he took, the friend (who) he called, the advice (which) I gave. А a boy *who worries* — сразу глагол, нельзя."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "hint": "Связка заменяет he / she / it / his / her: второе такое слово не нужно. Если сразу после связки глагол — её не убирают.",
   "items": [
    {
     "src": "I've got a friend. Her mum is a psychologist.",
     "task": "Соедини с помощью whose.",
     "answers": [
      "I've got a friend whose mum is a psychologist.",
      "I have got a friend whose mum is a psychologist."
     ],
     "why": "*her mum* → *whose mum*: I've got a friend whose mum is a psychologist.",
     "wrong": [
      {
       "a": [
        "I've got a friend who her mum is a psychologist."
       ],
       "why": "«Чья мама» — одним словом *whose*, без who и her."
      },
      {
       "a": [
        "I've got a friend whose her mum is a psychologist."
       ],
       "why": "*whose* уже значит «чья» — her лишнее."
      }
     ],
     "other": "I've got a friend whose …",
     "retry": {
      "src": "This is the boy. His essay won the competition.",
      "task": "Соедини с помощью whose.",
      "answers": [
       "This is the boy whose essay won the competition."
      ],
      "why": "*his essay* → *whose essay*: This is the boy whose essay won the competition.",
      "wrong": [
       {
        "a": [
         "This is the boy who his essay won the competition."
        ],
        "why": "«Чьё сочинение» — одним словом *whose*, без who и his."
       },
       {
        "a": [
         "This is the boy whose his essay won the competition."
        ],
        "why": "*whose* уже значит «чьё» — his лишнее."
       }
      ],
      "other": "This is the boy whose …"
     }
    },
    {
     "src": "The teacher helped me with my project. She is very kind.",
     "task": "Соедини с помощью who. Начни с The teacher who …",
     "answers": [
      "The teacher who helped me with my project is very kind.",
      "The teacher that helped me with my project is very kind."
     ],
     "why": "The teacher *who* helped me with my project *is* very kind — she уже не нужно.",
     "wrong": [
      {
       "a": [
        "The teacher helped me with my project is very kind."
       ],
       "why": "После teacher сразу глагол helped — связку *who* убирать нельзя."
      },
      {
       "a": [
        "The teacher who helped me with my project she is very kind."
       ],
       "why": "*she* лишнее: учительница уже названа в начале — The teacher … is very kind."
      }
     ],
     "other": "The teacher who helped me … is …",
     "retry": {
      "src": "The app helps me sleep. It is free.",
      "task": "Соедини с помощью which. Начни с The app which …",
      "answers": [
       "The app which helps me sleep is free.",
       "The app that helps me sleep is free."
      ],
      "why": "The app *which* helps me sleep *is* free — it уже не нужно.",
      "wrong": [
       {
        "a": [
         "The app helps me sleep is free."
        ],
        "why": "После app сразу глагол helps — связку *which* убирать нельзя."
       },
       {
        "a": [
         "The app which helps me sleep it is free."
        ],
        "why": "*it* лишнее: приложение уже названо в начале — The app … is free."
       }
      ],
      "other": "The app which helps me sleep is …"
     }
    },
    {
     "src": "The book which you lent me is great.",
     "task": "Скажи короче: убери связку.",
     "answers": [
      "The book you lent me is great."
     ],
     "why": "После which идёт новое «кто» — you, поэтому связку можно убрать: The book you lent me is great.",
     "wrong": [
      {
       "a": [
        "The book which you lent me is great."
       ],
       "why": "Это правильное предложение, но задание — убрать связку: The book you lent me is great."
      },
      {
       "a": [
        "The book lent me is great."
       ],
       "why": "Убрать можно только связку, а *you* нужно: The book you lent me is great."
      }
     ],
     "other": "The book you …",
     "retry": {
      "src": "The girl who I met at the camp is from Kazan.",
      "task": "Скажи короче: убери связку.",
      "answers": [
       "The girl I met at the camp is from Kazan."
      ],
      "why": "После who идёт новое «кто» — I, поэтому связку можно убрать: The girl I met at the camp is from Kazan.",
      "wrong": [
       {
        "a": [
         "The girl who I met at the camp is from Kazan."
        ],
        "why": "Это правильное предложение, но задание — убрать связку: The girl I met at the camp …"
       },
       {
        "a": [
         "The girl met at the camp is from Kazan."
        ],
        "why": "Убрать можно только связку, а *I* нужно: The girl I met at the camp …"
       }
      ],
      "other": "The girl I …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Люди — who / that, предметы — which / that, «чей» — whose. Связку убирают, только если дальше новое «кто».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Exams are a problem which most students worry about.",
       "ok": true,
       "why": "Верно: problem — не человек, *which* подходит.",
       "brief": "Да: a problem which."
      },
      {
       "s": "A counsellor is a person which helps students with problems.",
       "ok": false,
       "why": "Человек — *who*: a person *who* helps.",
       "brief": "Нужно: a person who."
      },
      {
       "s": "The pupil whose phone rang during the test was upset.",
       "ok": true,
       "why": "Верно: «ученик, чей телефон зазвонил» — whose phone.",
       "brief": "Да: whose phone."
      },
      {
       "s": "The test we did on Friday was easy.",
       "ok": true,
       "why": "Верно: после test идёт we — связку можно убрать.",
       "brief": "Да: связку убрали правильно."
      },
      {
       "s": "The boy helped me is my neighbour.",
       "ok": false,
       "why": "После boy сразу глагол helped — нужна связка: The boy *who* helped me…",
       "brief": "Нужно: The boy who helped me."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "who — люди, which — предметы, whose — «чей». Связку убирают только перед новым «кто» (we did), не перед глаголом (helped).",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Lowood is the school which Jane Eyre goes to.",
        "ok": true,
        "why": "Верно: школа — не человек, *which* подходит.",
        "brief": "Да: the school which."
       },
       {
        "s": "Mr Brocklehurst is a man which is cruel to the girls.",
        "ok": false,
        "why": "Человек — *who*: a man *who* is cruel.",
        "brief": "Нужно: a man who."
       },
       {
        "s": "Jane is a girl whose life is very hard.",
        "ok": true,
        "why": "Верно: «девочка, чья жизнь» — whose life.",
        "brief": "Да: whose life."
       },
       {
        "s": "The friend Jane makes at school is called Helen.",
        "ok": true,
        "why": "Верно: после friend идёт Jane — связку можно убрать.",
        "brief": "Да: связку убрали правильно."
       },
       {
        "s": "The girl was kind to Jane died young.",
        "ok": false,
        "why": "После girl сразу глагол was — нужна связка: The girl *who* was kind to Jane…",
        "brief": "Нужно: The girl who was kind."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "who — люди, which — предметы, whose — «чей». Связку убирают только перед новым «кто» (Jane makes), не перед глаголом (was)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "«Чей» — whose + слово. «Который» перед новым «кто» можно не говорить — и тогда it / him не нужно.",
   "items": [
    {
     "ru": "Мальчик, чей папа — врач, помог мне.",
     "words": [
      "the",
      "boy",
      "whose",
      "dad",
      "is",
      "a",
      "doctor",
      "helped",
      "me"
     ],
     "answer": "The boy whose dad is a doctor helped me.",
     "why": "«Мальчик, чей папа» — *whose dad*.",
     "extra": [
      "who"
     ],
     "extraWhy": {
      "who": "«Чей папа» — *whose* dad, *who* тут не нужно."
     },
     "wrong": [
      {
       "a": "The boy whose dad helped me is a doctor.",
       "why": "Так получится «папа помог мне». А помог мальчик: The boy whose dad is a doctor helped me."
      }
     ],
     "other": "Начни с The boy whose dad …",
     "retry": {
      "ru": "Это девочка, чей рассказ победил.",
      "words": [
       "this",
       "is",
       "the",
       "girl",
       "whose",
       "story",
       "won"
      ],
      "answer": "This is the girl whose story won.",
      "why": "«Девочка, чей рассказ» — *whose story*.",
      "extra": [
       "who"
      ],
      "extraWhy": {
       "who": "«Чей рассказ» — *whose* story, *who* тут не нужно."
      },
      "other": "Начни с This is the girl whose …"
     }
    },
    {
     "ru": "Подарок, который ты мне сделал, — чудесный.",
     "words": [
      "the",
      "present",
      "you",
      "gave",
      "me",
      "is",
      "lovely"
     ],
     "answer": "The present you gave me is lovely.",
     "why": "После present идёт новое «кто» — you: связку можно не ставить.",
     "extra": [
      "it"
     ],
     "extraWhy": {
      "it": "*it* лишнее: «который» уже заложено в конструкции — the present you gave me."
     },
     "other": "Начни с The present you …",
     "retry": {
      "ru": "Фильм, который мы посмотрели, был скучным.",
      "words": [
       "the",
       "film",
       "we",
       "watched",
       "was",
       "boring"
      ],
      "answer": "The film we watched was boring.",
      "why": "После film идёт новое «кто» — we: связку можно не ставить.",
      "extra": [
       "it"
      ],
      "extraWhy": {
       "it": "*it* лишнее: «который» уже заложено в конструкции — the film we watched."
      },
      "other": "Начни с The film we …"
     }
    }
   ]
  }
 ]
};
