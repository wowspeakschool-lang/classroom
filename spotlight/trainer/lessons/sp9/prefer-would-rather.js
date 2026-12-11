/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-prefer-would-rather",
 "grade": 9,
 "group": "10+",
 "module": "Module 5 · Art & Literature",
 "topic": "Expressing preference (prefer / would rather)",
 "title": "prefer и would rather: что нравится больше",
 "memo": {
  "rule": "Говорим, что нам нравится *больше*. *Вообще, всегда* — I prefer. *Сейчас, в этот раз* — I'd prefer или I'd rather. Главное — какое слово ставить перед вторым вариантом: {o:to}, {o:rather than} или {o:than}.",
  "tables": [
   {
    "title": "Вообще (всегда так)",
    "head": [
     "Как строим",
     "Пример"
    ],
    "rows": [
     [
      "prefer {b:X} {o:to} {b:Y}\n(X, Y — слово или -ing)",
      "I prefer {b:jazz} {o:to} {b:rock}.\nЯ больше люблю джаз, чем рок.\nShe prefers {b:painting} {o:to} {b:drawing}.\nЕй больше нравится писать красками, чем рисовать."
     ],
     [
      "prefer {b:to + глагол}\n{o:rather than} + {b:глагол}",
      "I prefer {b:to read} the book {o:rather than} {b:watch} the film.\nЯ больше люблю читать книгу, чем смотреть фильм."
     ]
    ]
   },
   {
    "title": "Сейчас, в этот раз (I'd = I would)",
    "head": [
     "Как строим",
     "Пример"
    ],
    "rows": [
     [
      "I'd prefer {b:to + глагол}\n({o:rather than} + {b:глагол})",
      "I'd prefer {b:to stay} in {o:rather than} {b:go} out tonight.\nСегодня я бы лучше остался дома, чем пошёл гулять."
     ],
     [
      "I'd prefer {b:X}\n({o:rather than} {b:Y})",
      "I'd prefer {b:a comedy} {o:rather than} {b:a horror film}.\nЯ бы выбрал комедию, а не ужастик."
     ],
     [
      "I'd rather {b:глагол}\n({o:than} + {b:глагол})",
      "I'd rather {b:go} to the concert {o:than} {b:stay} at home.\nЯ бы лучше пошёл на концерт, чем сидел дома."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I prefer painting than drawing.",
    "good": "I prefer painting to drawing.",
    "why": "prefer X … Y — между ними *to*, а не than."
   },
   {
    "bad": "I'd rather to stay at home.",
    "good": "I'd rather stay at home.",
    "why": "После *would rather* — глагол без to."
   },
   {
    "bad": "I'd prefer go to the cinema.",
    "good": "I'd prefer to go to the cinema.",
    "why": "После *I'd prefer* — to + глагол."
   }
  ],
  "remember": "prefer X {o:to} Y · prefer to do {o:rather than} do · I'd rather do {o:than} do. После *I'd rather* и после *rather than* глагол — без to.",
  "note": "«Вообще» — без would: I prefer, she prefers. «Сейчас, в этот раз» — с would: I'd prefer, I'd rather.",
  "examples": [
   {
    "en": "I prefer classical music to pop.",
    "ru": "Я больше люблю классическую музыку, чем поп."
   },
   {
    "en": "My sister prefers drawing to painting.",
    "ru": "Моей сестре больше нравится рисовать карандашом, чем красками."
   },
   {
    "en": "Tom prefers to write poems rather than read them.",
    "ru": "Том больше любит писать стихи, чем читать их."
   },
   {
    "en": "I'd prefer to visit the gallery on Saturday.",
    "ru": "Я бы лучше сходил в галерею в субботу."
   },
   {
    "en": "I'd rather listen to jazz than watch a play tonight.",
    "ru": "Сегодня я бы лучше послушал джаз, чем смотрел спектакль."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Вообще или сейчас?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Без would (I prefer, she prefers) — так бывает *всегда*. С would (I'd prefer, I'd rather) — выбор *сейчас, в этот раз*.",
   "items": [
    {
     "cols": [
      "Вообще (всегда)",
      "Сейчас, в этот раз"
     ],
     "why": "I prefer / she prefers — вообще; I'd prefer / I'd rather — сейчас, в конкретной ситуации.",
     "cards": [
      {
       "t": "I prefer comedies to dramas.",
       "c": 0,
       "why": "*I prefer* без would — так всегда: комедии нравятся больше."
      },
      {
       "t": "I'd prefer to sit near the stage tonight.",
       "c": 1,
       "why": "*I'd prefer* + tonight — выбор на этот раз."
      },
      {
       "t": "She prefers sculpture to painting.",
       "c": 0,
       "why": "*She prefers* — её вкус вообще."
      },
      {
       "t": "I'd rather go home now. I'm tired.",
       "c": 1,
       "why": "*I'd rather* + now — решение прямо сейчас."
      },
      {
       "t": "Tom prefers to draw rather than paint.",
       "c": 0,
       "why": "*Tom prefers* без would — так ему нравится всегда."
      },
      {
       "t": "We'd prefer a table by the window, please.",
       "c": 1,
       "why": "*We'd prefer* — просьба в кафе, на этот раз."
      }
     ],
     "retry": {
      "cols": [
       "Вообще (всегда)",
       "Сейчас, в этот раз"
      ],
      "why": "I prefer / he prefers — вообще; I'd prefer / I'd rather — сейчас, в конкретной ситуации.",
      "cards": [
       {
        "t": "My dad prefers rock to jazz.",
        "c": 0,
        "why": "*My dad prefers* — его вкус вообще."
       },
       {
        "t": "I'd rather stay in this evening.",
        "c": 1,
        "why": "*I'd rather* + this evening — выбор на этот раз."
       },
       {
        "t": "Kate prefers reading poems to writing them.",
        "c": 0,
        "why": "*Kate prefers* без would — так всегда."
       },
       {
        "t": "I'd prefer to see the exhibition on Sunday.",
        "c": 1,
        "why": "*I'd prefer* — выбор дня, на этот раз."
       },
       {
        "t": "Most people prefer to watch the film rather than read the book.",
        "c": 0,
        "why": "*prefer* без would — так вообще бывает."
       },
       {
        "t": "Tea? Thanks, but I'd prefer juice.",
        "c": 1,
        "why": "*I'd prefer* — выбор прямо сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "prefer X *to* Y · prefer to do *rather than* do · I'd prefer *to* + глагол · I'd rather + глагол *than* + глагол.",
   "items": [
    {
     "q": "I prefer folk music ___ heavy metal.",
     "opts": [
      {
       "t": "to",
       "ok": true,
       "why": "prefer X *to* Y: I prefer folk music to heavy metal."
      },
      {
       "t": "than",
       "why": "После prefer второй вариант вводят словом *to*, а не than."
      },
      {
       "t": "from",
       "why": "*from* здесь не ставят. Нужно prefer X *to* Y."
      }
     ],
     "retry": {
      "q": "Emma prefers acting ___ singing.",
      "opts": [
       {
        "t": "to",
        "ok": true,
        "why": "prefer X *to* Y: prefers acting to singing."
       },
       {
        "t": "than",
        "why": "После prefer второй вариант вводят словом *to*, а не than."
       },
       {
        "t": "from",
        "why": "*from* здесь не ставят. Нужно prefer X *to* Y."
       }
      ]
     }
    },
    {
     "q": "I'd rather walk to the theatre ___ take a taxi.",
     "opts": [
      {
       "t": "than",
       "ok": true,
       "why": "I'd rather + глагол *than* + глагол."
      },
      {
       "t": "to",
       "why": "После *would rather* сравниваем через *than*, а не to."
      },
      {
       "t": "then",
       "why": "*then* — «потом». Для сравнения нужно *than*."
      }
     ],
     "retry": {
      "q": "I'd rather watch the musical ___ go to the opera.",
      "opts": [
       {
        "t": "than",
        "ok": true,
        "why": "I'd rather + глагол *than* + глагол."
       },
       {
        "t": "to",
        "why": "После *would rather* сравниваем через *than*, а не to."
       },
       {
        "t": "then",
        "why": "*then* — «потом». Для сравнения нужно *than*."
       }
      ]
     }
    },
    {
     "q": "Tonight I'd prefer ___ at home rather than go out.",
     "opts": [
      {
       "t": "to stay",
       "ok": true,
       "why": "После *I'd prefer* — to + глагол: to stay."
      },
      {
       "t": "stay",
       "why": "Глагол без to — после *I'd rather*. После *I'd prefer* нужно *to stay*."
      },
      {
       "t": "staying",
       "why": "Здесь выбор на сегодня (tonight) с I'd prefer — нужно *to stay*."
      }
     ],
     "retry": {
      "q": "I'd prefer ___ the exhibition on Saturday rather than on Sunday.",
      "opts": [
       {
        "t": "to visit",
        "ok": true,
        "why": "После *I'd prefer* — to + глагол: to visit."
       },
       {
        "t": "visit",
        "why": "Глагол без to — после *I'd rather*. После *I'd prefer* нужно *to visit*."
       },
       {
        "t": "visiting",
        "why": "Здесь выбор на этот раз с I'd prefer — нужно *to visit*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "to, than или rather than?",
   "say": "Впиши to, than или rather than.",
   "hint": "Два предмета или два -ing после prefer — *to*. prefer to + глагол — *rather than*. would rather — *than*.",
   "items": [
    {
     "q": "I prefer novels ___ short stories.",
     "answers": [
      "to"
     ],
     "why": "prefer X *to* Y: novels to short stories.",
     "wrong": [
      {
       "a": [
        "than"
       ],
       "why": "После prefer второй вариант вводят словом *to*, а не than."
      },
      {
       "a": [
        "rather than"
       ],
       "why": "*rather than* — после prefer *to + глагол*. Здесь два предмета (novels, short stories) — нужно *to*."
      }
     ],
     "other": "Два предмета после prefer — между ними *to*.",
     "retry": {
      "q": "My brother prefers cartoons ___ documentaries.",
      "answers": [
       "to"
      ],
      "why": "prefer X *to* Y: cartoons to documentaries.",
      "wrong": [
       {
        "a": [
         "than"
        ],
        "why": "После prefer второй вариант вводят словом *to*, а не than."
       },
       {
        "a": [
         "rather than"
        ],
        "why": "*rather than* — после prefer *to + глагол*. Здесь два предмета — нужно *to*."
       }
      ],
      "other": "Два предмета после prefer — между ними *to*."
     }
    },
    {
     "q": "I prefer to paint landscapes ___ draw portraits.",
     "answers": [
      "rather than"
     ],
     "why": "prefer *to paint* … *rather than* draw.",
     "wrong": [
      {
       "a": [
        "than"
       ],
       "why": "После prefer *to + глагол* нужно *rather than*, одного than мало."
      },
      {
       "a": [
        "to"
       ],
       "why": "*to* ставим между двумя предметами или -ing (painting to drawing). Здесь prefer to paint — нужно *rather than*."
      }
     ],
     "other": "prefer to + глагол — потом *rather than* + глагол.",
     "retry": {
      "q": "Mia prefers to write poems ___ read them.",
      "answers": [
       "rather than"
      ],
      "why": "prefers *to write* … *rather than* read.",
      "wrong": [
       {
        "a": [
         "than"
        ],
        "why": "После prefer *to + глагол* нужно *rather than*, одного than мало."
       },
       {
        "a": [
         "to"
        ],
        "why": "*to* ставим между двумя предметами или -ing. Здесь prefers to write — нужно *rather than*."
       }
      ],
      "other": "prefer to + глагол — потом *rather than* + глагол."
     }
    },
    {
     "q": "I'd rather see a play ___ watch TV.",
     "answers": [
      "than"
     ],
     "why": "I'd rather + глагол *than* + глагол.",
     "wrong": [
      {
       "a": [
        "rather than"
       ],
       "why": "rather уже есть в начале (I'd rather) — дальше просто *than*."
      },
      {
       "a": [
        "to"
       ],
       "why": "После *would rather* сравниваем через *than*, а не to."
      }
     ],
     "other": "После I'd rather второй вариант вводят словом *than*.",
     "retry": {
      "q": "We'd rather go to the art gallery ___ stay at home.",
      "answers": [
       "than"
      ],
      "why": "We'd rather + глагол *than* + глагол.",
      "wrong": [
       {
        "a": [
         "rather than"
        ],
        "why": "rather уже есть в начале (We'd rather) — дальше просто *than*."
       },
       {
        "a": [
         "to"
        ],
        "why": "После *would rather* сравниваем через *than*, а не to."
       }
      ],
      "other": "После would rather второй вариант вводят словом *than*."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Куда пойдём?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "I'd rather + глагол без to; prefer X *to* Y; I'd prefer *to* + глагол.",
   "items": [
    {
     "names": [
      "Sally",
      "Nick"
     ],
     "scene": "Салли и Ник решают, чем заняться вечером.",
     "lines": [
      {
       "who": 0,
       "t": "There's a jazz concert at the town hall tonight. Do you want to go?"
      },
      {
       "who": 1,
       "t": "Hmm, I'd rather ___ to the cinema.",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После *I'd rather* — глагол без to: go."
        },
        {
         "t": "to go",
         "why": "После *would rather* to не ставят: I'd rather go."
        },
        {
         "t": "going",
         "why": "После *would rather* — простой глагол, без -ing: go."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Do you like horror films?"
      },
      {
       "who": 1,
       "t": "Not really. I prefer comedies ___ horror films.",
       "opts": [
        {
         "t": "to",
         "ok": true,
         "why": "prefer X *to* Y: comedies to horror films."
        },
        {
         "t": "than",
         "why": "После prefer второй вариант вводят словом *to*, а не than."
        },
        {
         "t": "rather",
         "why": "Одного rather мало. Между двумя предметами после prefer — *to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Me too. Shall we get a pizza first?"
      },
      {
       "who": 1,
       "t": "I'd prefer ___ after the film.",
       "opts": [
        {
         "t": "to eat",
         "ok": true,
         "why": "После *I'd prefer* — to + глагол: to eat."
        },
        {
         "t": "eat",
         "why": "Без to — после I'd rather. После *I'd prefer* — *to eat*."
        },
        {
         "t": "eating",
         "why": "Выбор на этот раз с I'd prefer — нужно *to eat*."
        }
       ]
      }
     ],
     "why": "I'd rather + глагол без to; prefer X to Y — вообще; I'd prefer to + глагол — в этот раз.",
     "retry": {
      "names": [
       "Lucy",
       "Ben"
      ],
      "scene": "Люси и Бен планируют субботу.",
      "lines": [
       {
        "who": 0,
        "t": "Let's go to the art museum on Saturday!"
       },
       {
        "who": 1,
        "t": "I'd rather ___ the new exhibition at the gallery.",
        "opts": [
         {
          "t": "see",
          "ok": true,
          "why": "После *I'd rather* — глагол без to: see."
         },
         {
          "t": "to see",
          "why": "После *would rather* to не ставят: I'd rather see."
         },
         {
          "t": "seeing",
          "why": "После *would rather* — простой глагол, без -ing: see."
         }
        ]
       },
       {
        "who": 0,
        "t": "Fine. Is it paintings or sculpture?"
       },
       {
        "who": 1,
        "t": "Sculpture. You know I prefer sculpture ___ painting.",
        "opts": [
         {
          "t": "to",
          "ok": true,
          "why": "prefer X *to* Y: sculpture to painting."
         },
         {
          "t": "than",
          "why": "После prefer второй вариант вводят словом *to*, а не than."
         },
         {
          "t": "rather",
          "why": "Одного rather мало. Между двумя предметами после prefer — *to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Shall we take the bus?"
       },
       {
        "who": 1,
        "t": "I'd prefer ___. It's not far.",
        "opts": [
         {
          "t": "to walk",
          "ok": true,
          "why": "После *I'd prefer* — to + глагол: to walk."
         },
         {
          "t": "walk",
          "why": "Без to — после I'd rather. После *I'd prefer* — *to walk*."
         },
         {
          "t": "walking",
          "why": "Выбор на этот раз с I'd prefer — нужно *to walk*."
         }
        ]
       }
      ],
      "why": "I'd rather + глагол без to; prefer X to Y — вообще; I'd prefer to + глагол — в этот раз."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение по заданию.",
   "hint": "Вообще: prefer X *to* Y. Сейчас: I'd rather + глагол *than* + глагол (без to).",
   "items": [
    {
     "src": "I like poetry more than prose.",
     "task": "Скажи то же самое с *prefer … to*.",
     "answers": [
      "I prefer poetry to prose."
     ],
     "why": "«Нравится больше» вообще — prefer X *to* Y.",
     "wrong": [
      {
       "a": [
        "I prefer poetry than prose."
       ],
       "why": "После prefer второй вариант вводят словом *to*, а не than."
      },
      {
       "a": [
        "I'd prefer poetry to prose."
       ],
       "why": "Это вкус вообще — без would: I prefer."
      }
     ],
     "other": "Схема: I prefer + poetry + to + prose.",
     "retry": {
      "src": "Ben likes playing the guitar more than playing the piano.",
      "task": "Скажи то же самое с *prefers … to*.",
      "answers": [
       "Ben prefers playing the guitar to playing the piano.",
       "Ben prefers playing the guitar to the piano."
      ],
      "why": "Вкус вообще — prefers X *to* Y: playing the guitar to playing the piano.",
      "wrong": [
       {
        "a": [
         "Ben prefers playing the guitar than playing the piano."
        ],
        "why": "После prefer второй вариант вводят словом *to*, а не than."
       },
       {
        "a": [
         "Ben prefer playing the guitar to playing the piano."
        ],
        "why": "Ben — он, нужно *prefers* с -s."
       }
      ],
      "other": "Схема: Ben prefers + playing the guitar + to + playing the piano."
     }
    },
    {
     "src": "I'd prefer to stay in tonight rather than go out.",
     "task": "Скажи то же самое с *I'd rather … than*.",
     "answers": [
      "I'd rather stay in tonight than go out.",
      "I would rather stay in tonight than go out."
     ],
     "why": "I'd rather + глагол без to (stay) + *than* + глагол (go).",
     "wrong": [
      {
       "a": [
        "I'd rather to stay in tonight than go out."
       ],
       "why": "После *would rather* to не ставят: I'd rather stay."
      },
      {
       "a": [
        "I'd rather stay in tonight to go out."
       ],
       "why": "После would rather второй вариант вводят словом *than*."
      }
     ],
     "other": "Схема: I'd rather stay in tonight than go out.",
     "retry": {
      "src": "I'd prefer to walk rather than take the bus.",
      "task": "Скажи то же самое с *I'd rather … than*.",
      "answers": [
       "I'd rather walk than take the bus.",
       "I would rather walk than take the bus."
      ],
      "why": "I'd rather + глагол без to (walk) + *than* + глагол (take).",
      "wrong": [
       {
        "a": [
         "I'd rather to walk than take the bus."
        ],
        "why": "После *would rather* to не ставят: I'd rather walk."
       },
       {
        "a": [
         "I'd rather walk to take the bus."
        ],
        "why": "После would rather второй вариант вводят словом *than*."
       }
      ],
      "other": "Схема: I'd rather walk than take the bus."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини половинки",
   "say": "Соедини начало предложения с концом.",
   "hint": "Смотри на начало: prefer + предмет → *to*; I'd rather + глагол → *than*; prefer to + глагол → *rather than*; I'd prefer + предмет → *rather than* + предмет.",
   "items": [
    {
     "pairs": [
      {
       "l": "I prefer rock music",
       "r": "to classical music.",
       "why": "prefer X *to* Y: rock music to classical music."
      },
      {
       "l": "I'd rather stay at home",
       "r": "than go out.",
       "why": "I'd rather + глагол *than* + глагол."
      },
      {
       "l": "I prefer to draw",
       "r": "rather than paint.",
       "why": "prefer to + глагол *rather than* + глагол."
      },
      {
       "l": "I'd prefer a ticket for Saturday",
       "r": "rather than for Sunday.",
       "why": "I'd prefer + предмет *rather than* + предмет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My sister prefers ballet",
        "r": "to opera.",
        "why": "prefer X *to* Y: ballet to opera."
       },
       {
        "l": "I'd rather walk",
        "r": "than take the bus.",
        "why": "I'd rather + глагол *than* + глагол."
       },
       {
        "l": "Max prefers to write stories",
        "r": "rather than read them.",
        "why": "prefer to + глагол *rather than* + глагол."
       },
       {
        "l": "I'd prefer a seat in the front row",
        "r": "rather than at the back.",
        "why": "I'd prefer + предмет *rather than* + другой вариант."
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
   "hint": "prefer X *to* Y (не than). После I'd rather — глагол без to и без -ing.",
   "items": [
    {
     "s": "I prefer sculpture than painting.",
     "bad": 3,
     "fix": [
      "to"
     ],
     "why": "prefer X *to* Y: sculpture to painting.",
     "wrong": [
      {
       "a": [
        "rather than"
       ],
       "why": "Два предмета после prefer — между ними *to*."
      }
     ],
     "pick": {
      "1": "*prefer* на месте. Ошибка — в слове между двумя вариантами."
     },
     "retry": {
      "s": "My mum prefers classical music than pop.",
      "bad": 5,
      "fix": [
       "to"
      ],
      "why": "prefer X *to* Y: classical music to pop.",
      "wrong": [
       {
        "a": [
         "rather than"
        ],
        "why": "Два предмета после prefer — между ними *to*."
       }
      ],
      "pick": {
       "2": "*prefers* на месте. Ошибка — в слове между двумя вариантами."
      }
     }
    },
    {
     "s": "I'd rather going to the concert than stay at home.",
     "bad": 2,
     "fix": [
      "go"
     ],
     "why": "После *I'd rather* — глагол без to и без -ing: go.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После *would rather* to не ставят: I'd rather go."
      }
     ],
     "pick": {
      "6": "*than* на месте: I'd rather … than …"
     },
     "retry": {
      "s": "I'd rather reading a book than watch the film.",
      "bad": 2,
      "fix": [
       "read"
      ],
      "why": "После *I'd rather* — глагол без to и без -ing: read.",
      "wrong": [
       {
        "a": [
         "to read"
        ],
        "why": "После *would rather* to не ставят: I'd rather read."
       }
      ],
      "pick": {
       "5": "*than* на месте: I'd rather … than …"
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*I'd rather* + глагол без to. *I'd prefer* и *prefer* + to + глагол.",
   "items": [
    {
     "q": "Какое начало НЕ подходит к продолжению «… to see the play»?",
     "cards": [
      {
       "t": "I'd rather",
       "ok": true,
       "why": "После *I'd rather* глагол без to: I'd rather see the play."
      },
      {
       "t": "I'd prefer",
       "why": "Подходит: I'd prefer to see the play."
      },
      {
       "t": "We'd prefer",
       "why": "Подходит: We'd prefer to see the play."
      },
      {
       "t": "Would you prefer",
       "why": "Подходит: Would you prefer to see the play?"
      },
      {
       "t": "They prefer",
       "why": "Подходит: They prefer to see the play (rather than read it)."
      }
     ],
     "why": "После I'd rather — see, после prefer — to see.",
     "retry": {
      "q": "Какое начало НЕ подходит к продолжению «… go to the museum»?",
      "cards": [
       {
        "t": "I'd prefer",
        "ok": true,
        "why": "После *I'd prefer* нужно *to go*: I'd prefer to go to the museum."
       },
       {
        "t": "I'd rather",
        "why": "Подходит: I'd rather go to the museum."
       },
       {
        "t": "We'd rather",
        "why": "Подходит: We'd rather go to the museum."
       },
       {
        "t": "Would you rather",
        "why": "Подходит: Would you rather go to the museum?"
       },
       {
        "t": "She'd rather",
        "why": "Подходит: She'd rather go to the museum."
       }
      ],
      "why": "После I'd rather — go, после I'd prefer — to go."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "prefer X *to* Y; prefer to do *rather than* do; I'd prefer *to* + глагол; I'd rather + глагол *than* + глагол.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I prefer pop music to rap.",
       "ok": true,
       "why": "Всё верно: prefer X *to* Y.",
       "brief": "prefer … to."
      },
      {
       "s": "I'd rather to visit the museum.",
       "ok": false,
       "why": "После *would rather* to не ставят: I'd rather visit the museum.",
       "brief": "I'd rather visit."
      },
      {
       "s": "She'd prefer to sit in the front row.",
       "ok": true,
       "why": "Всё верно: *She'd prefer* + to + глагол.",
       "brief": "She'd prefer to sit."
      },
      {
       "s": "I prefer watching films than reading books.",
       "ok": false,
       "why": "Между двумя -ing после prefer — *to*: watching films to reading books.",
       "brief": "prefer … to, не than."
      },
      {
       "s": "I'd rather paint than draw.",
       "ok": true,
       "why": "Всё верно: I'd rather + глагол *than* + глагол.",
       "brief": "would rather … than."
      }
     ],
     "why": "prefer X to Y; I'd prefer to + глагол; I'd rather + глагол (без to) than + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "He prefers comics to novels.",
        "ok": true,
        "why": "Всё верно: prefers X *to* Y.",
        "brief": "prefer … to."
       },
       {
        "s": "I'd prefer go to the theatre tonight.",
        "ok": false,
        "why": "После *I'd prefer* нужно to: I'd prefer to go.",
        "brief": "I'd prefer to go."
       },
       {
        "s": "We'd rather take the bus than walk.",
        "ok": true,
        "why": "Всё верно: would rather + глагол *than* + глагол.",
        "brief": "would rather … than."
       },
       {
        "s": "I prefer to sing rather than dance.",
        "ok": true,
        "why": "Всё верно: prefer to + глагол *rather than* + глагол.",
        "brief": "prefer to … rather than."
       },
       {
        "s": "They prefer reading than writing.",
        "ok": false,
        "why": "Между двумя -ing после prefer — *to*: reading to writing.",
        "brief": "prefer … to, не than."
       }
      ],
      "why": "prefer X to Y; I'd prefer to + глагол; I'd rather + глагол (без to) than + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "I'd rather + глагол *than* + глагол. prefer X *to* Y.",
   "items": [
    {
     "ru": "Я бы лучше посмотрел балет, чем оперу.",
     "words": [
      "I'd",
      "rather",
      "see",
      "a",
      "ballet",
      "than",
      "an",
      "opera"
     ],
     "extra": [
      "to"
     ],
     "answer": "I'd rather see a ballet than an opera.",
     "why": "I'd rather + глагол без to (see) + *than* + второй вариант.",
     "extraWhy": {
      "to": "После *would rather* to не ставят, а сравниваем через *than*."
     },
     "wrong": [
      {
       "a": "I'd rather a ballet see than an opera.",
       "why": "Сразу после I'd rather — глагол: I'd rather see a ballet."
      }
     ],
     "other": "Начни с I'd rather see, потом a ballet than an opera.",
     "retry": {
      "ru": "Мы бы лучше пошли пешком, чем поехали на такси.",
      "words": [
       "We'd",
       "rather",
       "walk",
       "than",
       "take",
       "a",
       "taxi"
      ],
      "extra": [
       "to"
      ],
      "answer": "We'd rather walk than take a taxi.",
      "why": "We'd rather + глагол без to (walk) + *than* + глагол (take).",
      "extraWhy": {
       "to": "После *would rather* to не ставят, а сравниваем через *than*."
      },
      "wrong": [
       {
        "a": "We'd rather take a taxi than walk.",
        "why": "Наоборот: пешком — лучше. We'd rather walk than take a taxi."
       }
      ],
      "other": "Начни с We'd rather walk, потом than take a taxi."
     }
    },
    {
     "ru": "Я больше люблю скульптуру, чем живопись.",
     "words": [
      "I",
      "prefer",
      "sculpture",
      "to",
      "painting"
     ],
     "extra": [
      "than"
     ],
     "answer": "I prefer sculpture to painting.",
     "why": "Вкус вообще — prefer X *to* Y.",
     "extraWhy": {
      "than": "После prefer второй вариант вводят словом *to*, а не than."
     },
     "wrong": [
      {
       "a": "I prefer painting to sculpture.",
       "why": "Наоборот: скульптура нравится больше. I prefer sculpture to painting."
      }
     ],
     "other": "Начни с I prefer sculpture, потом to painting.",
     "retry": {
      "ru": "Мой брат больше любит рисовать, чем петь.",
      "words": [
       "My",
       "brother",
       "prefers",
       "drawing",
       "to",
       "singing"
      ],
      "extra": [
       "than"
      ],
      "answer": "My brother prefers drawing to singing.",
      "why": "Вкус вообще — prefers X *to* Y: drawing to singing.",
      "extraWhy": {
       "than": "После prefer второй вариант вводят словом *to*, а не than."
      },
      "wrong": [
       {
        "a": "My brother prefers singing to drawing.",
        "why": "Наоборот: рисовать нравится больше. prefers drawing to singing."
       }
      ],
      "other": "Начни с My brother prefers drawing, потом to singing."
     }
    }
   ]
  }
 ]
};
