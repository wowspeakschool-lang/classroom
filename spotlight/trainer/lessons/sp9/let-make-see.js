/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-let-make-see",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form",
 "title": "let, make, see + кто + V: made me cry, was made to cry",
 "memo": {
  "rule": "После *let, make* и *see, hear, watch, notice, feel* идёт кто-то + глагол *без to*: Mum *made me tidy* my room. Но в пассиве *to* возвращается: I *was made to tidy* my room.",
  "table": {
   "head": [
    "Глагол",
    "Пример"
   ],
   "rows": [
    [
     "{p:let} + кто + V\nразрешать",
     "Mum {p:lets} me {b:stay} up late.\nМама разрешает мне ложиться поздно."
    ],
    [
     "{p:make} + кто + V\nзаставлять",
     "Dad {p:made} us {b:wash} the car.\nПапа заставил нас помыть машину."
    ],
    [
     "{p:see, hear, watch,}\n{p:notice, feel} + кто + V",
     "I {p:heard} him {b:close} the door.\nЯ слышал, как он закрыл дверь."
    ]
   ]
  },
  "tables": [
   {
    "title": "В пассиве — с to",
    "head": [
     "Обычно",
     "Пассив"
    ],
    "rows": [
     [
      "They made him {b:wait}.\nЕго заставили ждать.",
      "He was made {g:to wait}.\nЕго заставили ждать."
     ],
     [
      "We saw her {b:leave}.\nМы видели, как она ушла.",
      "She was seen {g:to leave}.\nВидели, как она ушла."
     ]
    ]
   },
   {
    "title": "V или V-ing после see, hear, watch, feel?",
    "head": [
     "",
     "Что видел",
     "Пример"
    ],
    "rows": [
     [
      "V",
      "всё действие, от начала до конца",
      "I saw him {b:cross} the road.\nЯ видел, как он перешёл дорогу."
     ],
     [
      "V{o:-ing}",
      "кусочек, процесс",
      "I saw him {o:crossing} the road.\nЯ видел, как он переходил дорогу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mum made me to tidy my room.",
    "good": "Mum made me tidy my room.",
    "why": "После *make* + кто — без to."
   },
   {
    "bad": "I was made tidy my room.",
    "good": "I was made to tidy my room.",
    "why": "В пассиве — с *to*."
   },
   {
    "bad": "Dad let me to go out.",
    "good": "Dad let me go out.",
    "why": "После *let* + кто — без to."
   }
  ],
  "remember": "Обычное предложение — *без to*: made me {b:wait}. Пассив (*was made, was seen, was heard*) — *с to*: was made {g:to wait}.",
  "note": "У *let* пассива нет — вместо него *be allowed to*: I *was allowed to* stay up late.",
  "examples": [
   {
    "en": "Our landlord doesn't let us keep pets in the flat.",
    "ru": "Хозяин квартиры не разрешает нам держать домашних животных."
   },
   {
    "en": "The sad ending made my mum cry.",
    "ru": "Грустный конец довёл маму до слёз."
   },
   {
    "en": "We were made to wait outside in the rain.",
    "ru": "Нас заставили ждать на улице под дождём."
   },
   {
    "en": "I watched the builders put the new roof on our house.",
    "ru": "Я смотрел, как строители поставили новую крышу на наш дом."
   },
   {
    "en": "As I passed the kitchen, I heard Dad singing.",
    "ru": "Проходя мимо кухни, я слышал, как папа поёт."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "*let / make* + кто + V без to. В пассиве (*was made*) — с *to*.",
   "items": [
    {
     "q": "My parents never let me ___ my phone at dinner.",
     "opts": [
      {
       "t": "use",
       "ok": true,
       "why": "*let* + кто + V без to: let me *use*."
      },
      {
       "t": "to use",
       "why": "После *let me* частицу *to* не ставим: *use*."
      },
      {
       "t": "using",
       "why": "После *let me* — начальная форма: *use*."
      }
     ],
     "retry": {
      "q": "Our landlord doesn't let us ___ pets in the flat.",
      "opts": [
       {
        "t": "keep",
        "ok": true,
        "why": "*let* + кто + V без to: let us *keep*."
       },
       {
        "t": "to keep",
        "why": "После *let us* частицу *to* не ставим: *keep*."
       },
       {
        "t": "keeping",
        "why": "После *let us* — начальная форма: *keep*."
       }
      ]
     }
    },
    {
     "q": "The film was so sad that it made my mum ___.",
     "opts": [
      {
       "t": "cry",
       "ok": true,
       "why": "*make* + кто + V без to: made my mum *cry*."
      },
      {
       "t": "to cry",
       "why": "После *made my mum* частицу *to* не ставим: *cry*."
      },
      {
       "t": "crying",
       "why": "После *make* + кто — начальная форма: *cry*."
      }
     ],
     "retry": {
      "q": "The smell of fresh bread always makes me ___ hungry.",
      "opts": [
       {
        "t": "feel",
        "ok": true,
        "why": "*make* + кто + V без to: makes me *feel*."
       },
       {
        "t": "to feel",
        "why": "После *makes me* частицу *to* не ставим: *feel*."
       },
       {
        "t": "feeling",
        "why": "После *make* + кто — начальная форма: *feel*."
       }
      ]
     }
    },
    {
     "q": "When I was little, I was made ___ all my vegetables.",
     "opts": [
      {
       "t": "to eat",
       "ok": true,
       "why": "Пассив *was made* — с to: was made *to eat*."
      },
      {
       "t": "eat",
       "why": "Это пассив (*was made*), а в пассиве *to* возвращается: *to eat*."
      },
      {
       "t": "eating",
       "why": "После *was made* — *to V*: *to eat*."
      }
     ],
     "retry": {
      "q": "The boys were made ___ for the broken window.",
      "opts": [
       {
        "t": "to pay",
        "ok": true,
        "why": "Пассив *were made* — с to: were made *to pay*."
       },
       {
        "t": "pay",
        "why": "Это пассив (*were made*), а в пассиве *to* возвращается: *to pay*."
       },
       {
        "t": "paying",
        "why": "После *were made* — *to V*: *to pay*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму: V или to + V.",
   "hint": "*let / make / see / hear* + кто + V без to. Пассив *was made / was seen* — с *to*.",
   "items": [
    {
     "q": "Mum makes me ___ (do) the washing-up every evening.",
     "answers": [
      "do"
     ],
     "why": "*make* + кто + V без to: makes me *do*.",
     "wrong": [
      {
       "a": [
        "to do"
       ],
       "why": "После *makes me* частицу *to* не ставим: *do*."
      },
      {
       "a": [
        "doing"
       ],
       "why": "После *make* + кто — начальная форма: *do*."
      }
     ],
     "other": "Нужна начальная форма без to.",
     "retry": {
      "q": "Will your parents let you ___ (go) to the party on Saturday?",
      "answers": [
       "go"
      ],
      "why": "*let* + кто + V без to: let you *go*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После *let you* частицу *to* не ставим: *go*."
       },
       {
        "a": [
         "going"
        ],
        "why": "После *let* + кто — начальная форма: *go*."
       }
      ],
      "other": "Нужна начальная форма без to."
     }
    },
    {
     "q": "Tom was seen ___ (leave) the building at midnight.",
     "answers": [
      "to leave"
     ],
     "why": "Пассив *was seen* — с to: was seen *to leave*.",
     "wrong": [
      {
       "a": [
        "leave"
       ],
       "why": "Это пассив (*was seen*), а в пассиве нужна частица *to*: *to leave*."
      },
      {
       "a": [
        "leaving"
       ],
       "why": "Здесь нужно *to + V*: was seen *to leave*."
      }
     ],
     "other": "Это пассив — нужна форма to + V.",
     "retry": {
      "q": "We were made ___ (wait) outside in the rain.",
      "answers": [
       "to wait"
      ],
      "why": "Пассив *were made* — с to: were made *to wait*.",
      "wrong": [
       {
        "a": [
         "wait"
        ],
        "why": "Это пассив (*were made*), а в пассиве нужна частица *to*: *to wait*."
       },
       {
        "a": [
         "waiting"
        ],
        "why": "После *were made* — *to V*: *to wait*."
       }
      ],
      "other": "Это пассив — нужна форма to + V."
     }
    },
    {
     "q": "The loud music next door made the walls ___ (shake).",
     "answers": [
      "shake"
     ],
     "why": "*make* + что-то + V без to: made the walls *shake*.",
     "wrong": [
      {
       "a": [
        "to shake"
       ],
       "why": "После *made the walls* частицу *to* не ставим: *shake*."
      },
      {
       "a": [
        "shaking"
       ],
       "why": "После *make* + кто / что — начальная форма: *shake*."
      },
      {
       "a": [
        "shook"
       ],
       "why": "Прошедшее время уже показано в *made*. Дальше — начальная форма: *shake*."
      }
     ],
     "other": "Нужна начальная форма без to.",
     "retry": {
      "q": "Dad let my little brother ___ (help) him wash the car.",
      "answers": [
       "help"
      ],
      "why": "*let* + кто + V без to: let my little brother *help*.",
      "wrong": [
       {
        "a": [
         "to help"
        ],
        "why": "После *let my little brother* частицу *to* не ставим: *help*."
       },
       {
        "a": [
         "helping"
        ],
        "why": "После *let* + кто — начальная форма: *help*."
       },
       {
        "a": [
         "helped"
        ],
        "why": "Прошедшее время уже показано в *let*. Дальше — начальная форма: *help*."
       }
      ],
      "other": "Нужна начальная форма без to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой в пассив",
   "hint": "*made us + V* → *We were made to + V*. *saw him + V* → *He was seen to + V*. В пассиве — с *to*.",
   "items": [
    {
     "src": "The teacher made us rewrite the essay.",
     "task": "Перестрой в пассив. Начни: We were made…",
     "answers": [
      "We were made to rewrite the essay."
     ],
     "why": "Пассив: *were made + to V*: We were made *to rewrite* the essay.",
     "wrong": [
      {
       "a": [
        "We were made rewrite the essay."
       ],
       "why": "В пассиве *to* возвращается: were made *to rewrite*."
      },
      {
       "a": [
        "We were made rewriting the essay."
       ],
       "why": "После *were made* — *to V*: *to rewrite*."
      },
      {
       "a": [
        "We were made to rewrote the essay."
       ],
       "why": "После *to* — начальная форма: *to rewrite*."
      }
     ],
     "other": "Начни так: We were made to … — дальше без изменений.",
     "retry": {
      "src": "Their mum made them apologise to the neighbours.",
      "task": "Перестрой в пассив. Начни: They were made…",
      "answers": [
       "They were made to apologise to the neighbours."
      ],
      "why": "Пассив: *were made + to V*: They were made *to apologise*.",
      "wrong": [
       {
        "a": [
         "They were made apologise to the neighbours."
        ],
        "why": "В пассиве *to* возвращается: were made *to apologise*."
       },
       {
        "a": [
         "They were made apologising to the neighbours."
        ],
        "why": "После *were made* — *to V*: *to apologise*."
       },
       {
        "a": [
         "They were made to apologised to the neighbours."
        ],
        "why": "После *to* — начальная форма: *to apologise*."
       }
      ],
      "other": "Начни так: They were made to … — дальше без изменений."
     }
    },
    {
     "src": "Someone saw the thief climb over the fence.",
     "task": "Перестрой в пассив. Начни: The thief was seen…",
     "answers": [
      "The thief was seen to climb over the fence."
     ],
     "why": "Пассив: *was seen + to V*: The thief was seen *to climb*.",
     "wrong": [
      {
       "a": [
        "The thief was seen climb over the fence."
       ],
       "why": "В пассиве *to* возвращается: was seen *to climb*."
      },
      {
       "a": [
        "The thief was seen to climbed over the fence."
       ],
       "why": "После *to* — начальная форма: *to climb*."
      }
     ],
     "other": "Начни так: The thief was seen to … — дальше без изменений.",
     "retry": {
      "src": "People heard him shout for help.",
      "task": "Перестрой в пассив. Начни: He was heard…",
      "answers": [
       "He was heard to shout for help."
      ],
      "why": "Пассив: *was heard + to V*: He was heard *to shout*.",
      "wrong": [
       {
        "a": [
         "He was heard shout for help."
        ],
        "why": "В пассиве *to* возвращается: was heard *to shout*."
       },
       {
        "a": [
         "He was heard to shouted for help."
        ],
        "why": "После *to* — начальная форма: *to shout*."
       }
      ],
      "other": "Начни так: He was heard to … — дальше без изменений."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Всё действие или процесс?",
   "say": "Как видели или слышали: целиком или в процессе? Разложи по столбикам.",
   "hint": "Видел действие целиком, от начала до конца — V. Видел кусочек, действие шло — V-ing. Подсказки: *as I passed, when I looked out* — кусочек; *the whole song, and then* — целиком.",
   "items": [
    {
     "cols": [
      "всё действие (V)",
      "процесс, кусочек (V-ing)"
     ],
     "cards": [
      {
       "t": "I saw him cross the road and go into the shop.",
       "c": 0,
       "why": "Видел целиком: перешёл и зашёл — *cross … go*."
      },
      {
       "t": "When I looked out, I saw him crossing the road.",
       "c": 1,
       "why": "Выглянул — и застал кусочек: он как раз переходил — *crossing*."
      },
      {
       "t": "We heard her sing the whole song.",
       "c": 0,
       "why": "Слышали всю песню от начала до конца — *sing*."
      },
      {
       "t": "As I passed her room, I heard her singing.",
       "c": 1,
       "why": "Проходил мимо — услышал кусочек: она пела — *singing*."
      },
      {
       "t": "We watched the builders finish the roof.",
       "c": 0,
       "why": "Смотрели, как закончили крышу, — действие завершено: *finish*."
      },
      {
       "t": "Suddenly I felt something crawling up my leg.",
       "c": 1,
       "why": "Почувствовал в процессе: что-то ползло — *crawling*."
      }
     ],
     "why": "Целиком, от начала до конца — see / hear + кто + V. Застали в процессе — + V-ing.",
     "retry": {
      "cols": [
       "всё действие (V)",
       "процесс, кусочек (V-ing)"
      ],
      "cards": [
       {
        "t": "I saw the cat jump onto the roof and disappear.",
        "c": 0,
        "why": "Видел целиком: прыгнула и исчезла — *jump … disappear*."
       },
       {
        "t": "I saw the cat sitting on the roof.",
        "c": 1,
        "why": "Видел кусочек: кошка сидела — *sitting*."
       },
       {
        "t": "We heard the neighbours shut their door.",
        "c": 0,
        "why": "Слышали всё действие: закрыли дверь — *shut*."
       },
       {
        "t": "All night we heard the neighbours arguing.",
        "c": 1,
        "why": "Слышали, как шёл спор, — процесс: *arguing*."
       },
       {
        "t": "I watched Grandma plant the roses.",
        "c": 0,
        "why": "Смотрел, как бабушка посадила розы, от начала до конца — *plant*."
       },
       {
        "t": "I noticed a man standing by our gate.",
        "c": 1,
        "why": "Заметил кусочек: мужчина стоял — *standing*."
       }
      ],
      "why": "Целиком, от начала до конца — see / hear + кто + V. Застали в процессе — + V-ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Строгие родители",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "*let / make* + кто + V без to. *see* + кто + V. Пассив *was made* — с *to*.",
   "items": [
    {
     "names": [
      "Ella",
      "Max"
     ],
     "scene": "Элла и Макс жалуются друг другу на домашние правила.",
     "lines": [
      {
       "who": 0,
       "t": "Do your parents let you ___ out late at weekends?",
       "opts": [
        {
         "t": "stay",
         "ok": true,
         "why": "*let* + кто + V без to: let you *stay*."
        },
        {
         "t": "to stay",
         "why": "После *let you* частицу *to* не ставим."
        },
        {
         "t": "staying",
         "why": "После *let* + кто — начальная форма: *stay*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No way! And last Saturday Dad made me ___ my room for two hours!",
       "opts": [
        {
         "t": "tidy",
         "ok": true,
         "why": "*make* + кто + V без to: made me *tidy*."
        },
        {
         "t": "to tidy",
         "why": "После *made me* частицу *to* не ставим."
        },
        {
         "t": "tidying",
         "why": "После *make* + кто — начальная форма: *tidy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Two hours? Why?"
      },
      {
       "who": 1,
       "t": "Because Mum saw me ___ all my clothes under the bed.",
       "opts": [
        {
         "t": "push",
         "ok": true,
         "why": "*see* + кто + V без to: saw me *push*."
        },
        {
         "t": "to push",
         "why": "После *saw me* частицу *to* не ставим."
        },
        {
         "t": "pushed",
         "why": "Прошедшее время уже показано в *saw*. Дальше — начальная форма: *push*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! When I was little, I was made ___ my bed every morning.",
       "opts": [
        {
         "t": "to make",
         "ok": true,
         "why": "Пассив *was made* — с to: was made *to make*."
        },
        {
         "t": "make",
         "why": "Это пассив (*was made*), а в пассиве нужна частица *to*."
        },
        {
         "t": "making",
         "why": "После *was made* — *to V*: *to make*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Our parents should meet!"
      }
     ],
     "why": "let / make / see + кто + V без to; в пассиве was made — с to.",
     "retry": {
      "names": [
       "Ruby",
       "Dan"
      ],
      "scene": "Руби и Дэн обсуждают летний лагерь.",
      "lines": [
       {
        "who": 0,
        "t": "Did they let you ___ your phones at the camp?",
        "opts": [
         {
          "t": "use",
          "ok": true,
          "why": "*let* + кто + V без to: let you *use*."
         },
         {
          "t": "to use",
          "why": "После *let you* частицу *to* не ставим."
         },
         {
          "t": "using",
          "why": "После *let* + кто — начальная форма: *use*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Only for an hour a day. And they made us ___ up at seven!",
        "opts": [
         {
          "t": "get",
          "ok": true,
          "why": "*make* + кто + V без to: made us *get* up."
         },
         {
          "t": "to get",
          "why": "После *made us* частицу *to* не ставим."
         },
         {
          "t": "getting",
          "why": "После *make* + кто — начальная форма: *get*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Seven? That's early!"
       },
       {
        "who": 1,
        "t": "Once our leader heard us ___ at midnight, and we were punished.",
        "opts": [
         {
          "t": "laugh",
          "ok": true,
          "why": "*hear* + кто + V без to: heard us *laugh*."
         },
         {
          "t": "to laugh",
          "why": "После *heard us* частицу *to* не ставим."
         },
         {
          "t": "laughed",
          "why": "Прошедшее время уже показано в *heard*. Дальше — начальная форма: *laugh*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What happened?"
       },
       {
        "who": 1,
        "t": "We were made ___ all the dishes the next day!",
        "opts": [
         {
          "t": "to wash",
          "ok": true,
          "why": "Пассив *were made* — с to: were made *to wash*."
         },
         {
          "t": "wash",
          "why": "Это пассив (*were made*), а в пассиве нужна частица *to*."
         },
         {
          "t": "washing",
          "why": "После *were made* — *to V*: *to wash*."
         }
        ]
       }
      ],
      "why": "let / make / hear + кто + V без to; в пассиве were made — с to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *let / make* + кто — начальная форма. Пассив *was made / was heard* — с *to*. «Мне разрешили» — *I was allowed to*, а не was let.",
   "items": [
    {
     "s": "Our teacher let us using our phones in class.",
     "bad": 4,
     "fix": [
      "use"
     ],
     "why": "*let* + кто + V без to: let us *use*.",
     "wrong": [
      {
       "a": [
        "to use"
       ],
       "why": "После *let us* частицу *to* не ставим: *use*."
      }
     ],
     "pick": {
      "2": "*let* на месте. Ошибка в глаголе после *us*."
     },
     "retry": {
      "s": "The funny film made everyone laughing.",
      "bad": 5,
      "fix": [
       "laugh"
      ],
      "why": "*make* + кто + V без to: made everyone *laugh*.",
      "wrong": [
       {
        "a": [
         "to laugh"
        ],
        "why": "После *made everyone* частицу *to* не ставим: *laugh*."
       }
      ],
      "pick": {
       "4": "*everyone* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "He was made apologise to his sister.",
     "bad": 3,
     "fix": [
      "to apologise"
     ],
     "why": "Пассив *was made* — с to: was made *to apologise*.",
     "wrong": [
      {
       "a": [
        "apologising"
       ],
       "why": "После *was made* — *to V*: *to apologise*."
      }
     ],
     "pick": {
      "2": "*made* на месте. Ошибка в глаголе после него: в пассиве нужна частица to."
     },
     "retry": {
      "s": "She was heard say something rude about the neighbours.",
      "bad": 3,
      "fix": [
       "to say"
      ],
      "why": "Пассив *was heard* — с to: was heard *to say*.",
      "wrong": [
       {
        "a": [
         "saying"
        ],
        "why": "После *was heard* в этой модели — *to V*: *to say*."
       }
      ],
      "pick": {
       "2": "*heard* на месте. Ошибка в глаголе после него: в пассиве нужна частица to."
      }
     }
    },
    {
     "s": "We were let to stay up late on New Year's Eve.",
     "bad": 2,
     "fix": [
      "allowed"
     ],
     "why": "У *let* пассива нет. «Нам разрешили» — We were *allowed* to stay up.",
     "wrong": [
      {
       "a": [
        "made"
       ],
       "why": "*were made to* — «нас заставили». А по смыслу — «нам разрешили»: *allowed*."
      }
     ],
     "retry": {
      "s": "I was let to use Dad's laptop for my project.",
      "bad": 2,
      "fix": [
       "allowed"
      ],
      "why": "У *let* пассива нет. «Мне разрешили» — I was *allowed* to use.",
      "wrong": [
       {
        "a": [
         "made"
        ],
        "why": "*was made to* — «меня заставили». А по смыслу — «мне разрешили»: *allowed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Игра в прятки",
   "hint": "Ищи *let / make / see / hear / watch* + кто, а за ними — глагол в начальной форме. Глагол с -ing — это процесс, не то, что нужно.",
   "items": [
    {
     "task": "Нажми на все глаголы без to, которые идут после let / make / hear / watch + кто.",
     "text": "Yesterday my little sister made me play hide-and-seek with her. Mum let us use the whole house. I heard her giggling behind the curtains, so I found her at once! Then I watched her run into the garden and hide in the shed.",
     "ok": [
      6,
      13,
      34,
      39
     ],
     "why": "made me *play*, let us *use*, watched her *run … hide* — глагол без to. *giggling* — форма -ing (процесс).",
     "notes": {
      "20": "*giggling* — форма с -ing: слышал, как она *хихикала* (процесс). Это не начальная форма."
     },
     "retry": {
      "task": "Нажми на все глаголы без to, которые идут после let / make / see / feel + кто.",
      "text": "Late last night I felt the floor shake and saw a big lorry stop outside. Our new neighbours were moving in! Dad let me watch from the window. I noticed a boy carrying a huge box. His mum made him take it back to the lorry!",
      "ok": [
       7,
       13,
       24,
       40
      ],
      "why": "felt the floor *shake*, saw a lorry *stop*, let me *watch*, made him *take* — глагол без to. *carrying* — форма -ing (процесс).",
      "notes": {
       "32": "*carrying* — форма с -ing: заметил, как он *нёс* коробку (процесс). Это не начальная форма."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычное предложение с *let / make / see / hear* — без to. Пассив *was made / was seen* — с *to*.",
   "items": [
    {
     "q": "В каком предложении перед глаголом нужна частица to?",
     "cards": [
      {
       "t": "She was made … wait.",
       "ok": true,
       "why": "Пассив *was made* — с to: She was made *to wait*. Поэтому лишнее."
      },
      {
       "t": "They made her … wait.",
       "why": "*make* + кто + V без to: made her *wait*."
      },
      {
       "t": "Mum let me … go.",
       "why": "*let* + кто + V без to: let me *go*."
      },
      {
       "t": "I saw him … fall.",
       "why": "*see* + кто + V без to: saw him *fall*."
      },
      {
       "t": "The noise made us … jump.",
       "why": "*make* + кто + V без to: made us *jump*."
      }
     ],
     "why": "Только в пассиве (*was made*) — to V; в остальных — V без to.",
     "retry": {
      "q": "В каком предложении перед глаголом нужна частица to?",
      "cards": [
       {
        "t": "He was seen … steal the bike.",
        "ok": true,
        "why": "Пассив *was seen* — с to: He was seen *to steal*. Поэтому лишнее."
       },
       {
        "t": "We saw him … steal the bike.",
        "why": "*see* + кто + V без to: saw him *steal*."
       },
       {
        "t": "I heard her … scream.",
        "why": "*hear* + кто + V без to: heard her *scream*."
       },
       {
        "t": "Don't make me … laugh!",
        "why": "*make* + кто + V без to: make me *laugh*."
       },
       {
        "t": "Let them … play outside.",
        "why": "*let* + кто + V без to: let them *play*."
       }
      ],
      "why": "Только в пассиве (*was seen*) — to V; в остальных — V без to."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Обычное предложение — без to: made me *wait*. Пассив — с to: was made *to wait*. Вместо пассива от *let* — *was allowed to*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "My parents let me paint my room purple.",
       "ok": true,
       "why": "Всё верно: *let* + кто + V без to.",
       "brief": "let me paint."
      },
      {
       "s": "The teacher made us to stay after school.",
       "ok": false,
       "why": "После *made us* — без to: made us *stay*.",
       "brief": "Нужно made us stay."
      },
      {
       "s": "I heard someone open the front door.",
       "ok": true,
       "why": "Всё верно: *hear* + кто + V без to — слышал всё действие.",
       "brief": "heard someone open."
      },
      {
       "s": "We were made clean the classroom.",
       "ok": false,
       "why": "Пассив — с to: We were made *to clean* the classroom.",
       "brief": "Нужно were made to clean."
      },
      {
       "s": "I was allowed to have a party at home.",
       "ok": true,
       "why": "Всё верно: вместо пассива от *let* — *was allowed to*.",
       "brief": "was allowed to have."
      }
     ],
     "why": "let / make / see / hear + кто + V без to; в пассиве — с to; у let пассива нет.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Dad made me switch off the computer.",
        "ok": true,
        "why": "Всё верно: *make* + кто + V без to.",
        "brief": "made me switch off."
       },
       {
        "s": "Will your mum let you to sleep over?",
        "ok": false,
        "why": "После *let you* — без to: let you *sleep* over.",
        "brief": "Нужно let you sleep."
       },
       {
        "s": "The boy was seen to break the window.",
        "ok": true,
        "why": "Всё верно: пассив *was seen* — с to.",
        "brief": "was seen to break."
       },
       {
        "s": "I was let to go to the concert.",
        "ok": false,
        "why": "У *let* пассива нет: I *was allowed to* go to the concert.",
        "brief": "Нужно was allowed to go."
       },
       {
        "s": "As I walked past, I saw them playing football.",
        "ok": true,
        "why": "Всё верно: *see* + кто + V-ing — застал в процессе.",
        "brief": "saw them playing — процесс."
       }
      ],
      "why": "let / make / see / hear + кто + V без to; в пассиве — с to; у let пассива нет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Обычное предложение: кто + *let / made* + кто + V. Пассив: кто + *was / were made* + *to* + V.",
   "items": [
    {
     "ru": "Мама не разрешает мне смотреть телевизор после девяти.",
     "words": [
      "Mum",
      "doesn't",
      "let",
      "me",
      "watch",
      "TV",
      "after",
      "nine"
     ],
     "extra": [
      "to"
     ],
     "answer": "Mum doesn't let me watch TV after nine.",
     "why": "*let* + кто + V без to: let me *watch*.",
     "extraWhy": {
      "to": "После *let me* частица *to* не нужна."
     },
     "other": "Начни с Mum doesn't let me, потом глагол.",
     "retry": {
      "ru": "Учитель заставил нас переписать сочинение.",
      "words": [
       "the",
       "teacher",
       "made",
       "us",
       "rewrite",
       "the",
       "essay"
      ],
      "extra": [
       "to"
      ],
      "answer": "The teacher made us rewrite the essay.",
      "why": "*make* + кто + V без to: made us *rewrite*.",
      "extraWhy": {
       "to": "После *made us* частица *to* не нужна."
      },
      "other": "Начни с The teacher made us, потом глагол."
     }
    },
    {
     "ru": "Нас заставили ждать два часа.",
     "words": [
      "we",
      "were",
      "made",
      "to",
      "wait",
      "for",
      "two",
      "hours"
     ],
     "extra": [
      "waiting"
     ],
     "answer": "We were made to wait for two hours.",
     "why": "Пассив *were made* — с to: were made *to wait*.",
     "extraWhy": {
      "waiting": "После *were made* — *to V*: *to wait*."
     },
     "other": "Начни с We were made, потом to + глагол.",
     "retry": {
      "ru": "Видели, как он вышел из дома в восемь.",
      "words": [
       "he",
       "was",
       "seen",
       "to",
       "leave",
       "the",
       "house",
       "at",
       "eight"
      ],
      "extra": [
       "leaving"
      ],
      "answer": "He was seen to leave the house at eight.",
      "why": "Пассив *was seen* — с to: was seen *to leave*.",
      "extraWhy": {
       "leaving": "После *was seen* в этой модели — *to V*: *to leave*."
      },
      "other": "Начни с He was seen, потом to + глагол."
     }
    }
   ]
  }
 ]
};
