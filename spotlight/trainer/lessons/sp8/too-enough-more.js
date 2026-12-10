/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-too-enough-more",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "too / enough",
 "title": "too / enough: enough money, too young to drive",
 "memo": {
  "rule": "*enough* бывает и с существительным — тогда оно стоит *перед* ним: {o:enough} money. А после too и enough часто идёт {g:to} + глагол — что именно получится или не получится.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*хватает*",
     "{o:enough} + сущ.",
     "We've got {o:enough} *time*.\nУ нас достаточно времени."
    ],
    [
     "*не хватает*",
     "{r:not} … {o:enough} + сущ.",
     "There {r:aren't} {o:enough} *chairs*.\nНе хватает стульев."
    ]
   ]
  },
  "tables": [
   {
    "title": "too / enough + to + глагол",
    "head": [
     "",
     "Пример",
     "Смысл"
    ],
    "rows": [
     [
      "{b:too} … {g:to}",
      "I'm {b:too} busy {g:to see} you.\nЯ слишком занят, чтобы встретиться с тобой.",
      "{r:не получится}"
     ],
     [
      "… {o:enough} {g:to}",
      "She's old {o:enough} {g:to drive}.\nОна достаточно взрослая, чтобы водить машину.",
      "{g:получится}"
     ],
     [
      "{r:not} … {o:enough} {g:to}",
      "Tom {r:isn't} old {o:enough} {g:to drive}.\nТом недостаточно взрослый, чтобы водить машину.",
      "{r:не получится}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We haven't got money enough.",
    "good": "We haven't got enough money.",
    "why": "С существительным *enough* — *перед* ним."
   },
   {
    "bad": "He's too young for drive.",
    "good": "He's too young to drive.",
    "why": "«Чтобы» — *to* + глагол, а не for."
   },
   {
    "bad": "She's old enough to driving.",
    "good": "She's old enough to drive.",
    "why": "После *to* — глагол без окончаний."
   }
  ],
  "remember": "{o:enough} *перед* существительным (enough money), но *после* прилагательного (old enough). Дальше — {g:to} + глагол.",
  "note": "*too … to* уже значит «не могу»: I'm too tired to walk — Я слишком устал, чтобы идти (не могу идти). Слово not не нужно.",
  "examples": [
   {
    "en": "We haven't got enough time to go shopping.",
    "ru": "У нас не хватает времени, чтобы сходить по магазинам."
   },
   {
    "en": "Tom is not old enough to drive yet.",
    "ru": "Том ещё недостаточно взрослый, чтобы водить машину."
   },
   {
    "en": "I was too busy to call you yesterday.",
    "ru": "Вчера я был слишком занят, чтобы тебе позвонить."
   },
   {
    "en": "Are there enough chairs for everyone?",
    "ru": "Всем хватит стульев?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Где стоит enough?",
   "hint": "С существительным *enough* — *перед* ним (enough money). С прилагательным — *после* него (old enough).",
   "items": [
    {
     "q": "We can't buy the jacket. We haven't got ___.",
     "opts": [
      {
       "t": "enough money",
       "ok": true,
       "why": "*money* — существительное, поэтому *enough* стоит перед ним: *enough money*."
      },
      {
       "t": "money enough",
       "why": "С существительным *enough* ставят *перед* ним: *enough money*."
      },
      {
       "t": "too money",
       "why": "*too* ставят перед прилагательным (too expensive), а не перед существительным. «Не хватает денег» — *not enough money*."
      }
     ],
     "retry": {
      "q": "Let's go home. There isn't ___ to watch another film.",
      "opts": [
       {
        "t": "enough time",
        "ok": true,
        "why": "*time* — существительное, поэтому *enough* стоит перед ним: *enough time*."
       },
       {
        "t": "time enough",
        "why": "С существительным *enough* ставят *перед* ним: *enough time*."
       },
       {
        "t": "too time",
        "why": "*too* ставят перед прилагательным, а не перед существительным. «Не хватает времени» — *not enough time*."
       }
      ]
     }
    },
    {
     "q": "My cousin is 18. She's ___ to vote.",
     "opts": [
      {
       "t": "old enough",
       "ok": true,
       "why": "*old* — прилагательное, поэтому *enough* стоит после него: *old enough*."
      },
      {
       "t": "enough old",
       "why": "С прилагательным *enough* ставят *после* него: *old enough*."
      },
      {
       "t": "too old",
       "why": "*too old to vote* — «слишком взрослая, чтобы голосовать», так не бывает. В 18 лет она *достаточно* взрослая: *old enough*."
      }
     ],
     "retry": {
      "q": "Jack is very tall. He's ___ to reach the top shelf.",
      "opts": [
       {
        "t": "tall enough",
        "ok": true,
        "why": "*tall* — прилагательное, поэтому *enough* стоит после него: *tall enough*."
       },
       {
        "t": "enough tall",
        "why": "С прилагательным *enough* ставят *после* него: *tall enough*."
       },
       {
        "t": "too tall",
        "why": "*too tall to reach* — «слишком высокий, чтобы достать» — не получится. А высокий как раз достаёт: *tall enough*."
       }
      ]
     }
    },
    {
     "q": "Sorry, there aren't ___ for everyone. Some people have to stand.",
     "opts": [
      {
       "t": "enough chairs",
       "ok": true,
       "why": "*chairs* — существительное: *enough chairs* (enough перед ним)."
      },
      {
       "t": "chairs enough",
       "why": "С существительным *enough* ставят *перед* ним: *enough chairs*."
      },
      {
       "t": "too chairs",
       "why": "*too* не ставят перед существительным. «Не хватает стульев» — *not enough chairs*."
      }
     ],
     "retry": {
      "q": "We need more milk. There isn't ___ for a cake.",
      "opts": [
       {
        "t": "enough milk",
        "ok": true,
        "why": "*milk* — существительное: *enough milk* (enough перед ним)."
       },
       {
        "t": "milk enough",
        "why": "С существительным *enough* ставят *перед* ним: *enough milk*."
       },
       {
        "t": "too milk",
        "why": "*too* не ставят перед существительным. «Не хватает молока» — *not enough milk*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Получится или нет?",
   "hint": "*too … to* — не получится. *… enough to* — получится. *not … enough to* — не получится.",
   "items": [
    {
     "cols": [
      "Получится",
      "Не получится"
     ],
     "why": "too … to и not … enough to — не получится; … enough to — получится.",
     "cards": [
      {
       "t": "She's old enough to drive.",
       "c": 0,
       "why": "*old enough to drive* — достаточно взрослая: водить может."
      },
      {
       "t": "He's too short to reach the shelf.",
       "c": 1,
       "why": "*too short to reach* — слишком низкий: не достанет."
      },
      {
       "t": "I'm not strong enough to lift this box.",
       "c": 1,
       "why": "*not strong enough* — недостаточно сильный: не поднимет."
      },
      {
       "t": "We've got enough time to have lunch.",
       "c": 0,
       "why": "*enough time* — времени хватает: пообедать успеем."
      },
      {
       "t": "It's too cold to swim today.",
       "c": 1,
       "why": "*too cold to swim* — слишком холодно: купаться не получится."
      },
      {
       "t": "This coat is warm enough to wear in winter.",
       "c": 0,
       "why": "*warm enough to wear* — достаточно тёплое: носить зимой можно."
      }
     ],
     "retry": {
      "cols": [
       "Получится",
       "Не получится"
      ],
      "why": "too … to и not … enough to — не получится; … enough to — получится.",
      "cards": [
       {
        "t": "He's tall enough to play basketball.",
        "c": 0,
        "why": "*tall enough to play* — достаточно высокий: играть может."
       },
       {
        "t": "I'm too tired to go out tonight.",
        "c": 1,
        "why": "*too tired to go out* — слишком устал: никуда не пойдёт."
       },
       {
        "t": "We haven't got enough money to buy a new phone.",
        "c": 1,
        "why": "*haven't got enough money* — денег не хватает: не купим."
       },
       {
        "t": "The bag is light enough to carry.",
        "c": 0,
        "why": "*light enough to carry* — достаточно лёгкая: унести можно."
       },
       {
        "t": "The film is too long to watch tonight.",
        "c": 1,
        "why": "*too long to watch* — слишком длинный: сегодня не посмотрим."
       },
       {
        "t": "There's enough room to dance.",
        "c": 0,
        "why": "*enough room* — места хватает: потанцевать можно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "hint": "В скобках — подсказка. «Достаточно» с существительным — *enough* перед ним. «Чтобы …» после too/enough — *to* + глагол.",
   "items": [
    {
     "q": "There aren't ___ (достаточно) cups for all the guests.",
     "answers": [
      "enough"
     ],
     "why": "*not enough* + существительное: *aren't enough cups*.",
     "wrong": [
      {
       "a": [
        "too"
       ],
       "why": "*too* — «слишком», его не ставят перед существительным. Нужно *enough*."
      },
      {
       "a": [
        "enougth",
        "enogh",
        "enouhg",
        "enuf"
       ],
       "why": "Пишется *enough*: e-n-o-u-g-h."
      }
     ],
     "other": "Нужно одно слово «достаточно».",
     "retry": {
      "q": "Have we got ___ (достаточно) bread for sandwiches?",
      "answers": [
       "enough"
      ],
      "why": "*enough* + существительное: *enough bread*.",
      "wrong": [
       {
        "a": [
         "too"
        ],
        "why": "*too* — «слишком», его не ставят перед существительным. Нужно *enough*."
       },
       {
        "a": [
         "enougth",
         "enogh",
         "enouhg",
         "enuf"
        ],
        "why": "Пишется *enough*: e-n-o-u-g-h."
       }
      ],
      "other": "Нужно одно слово «достаточно»."
     }
    },
    {
     "q": "I'm too tired ___ (идти) to the party tonight.",
     "answers": [
      "to go"
     ],
     "why": "После *too tired* — *to* + глагол: *to go*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Не хватает *to*: too tired *to go*."
      },
      {
       "a": [
        "going",
        "to going"
       ],
       "why": "После too … нужно *to* + глагол без окончаний: *to go*."
      },
      {
       "a": [
        "for go",
        "for going"
       ],
       "why": "«Чтобы» — не for, а *to*: *to go*."
      }
     ],
     "other": "Нужно два слова: to + глагол «идти».",
     "retry": {
      "q": "It's too dark ___ (читать) in here.",
      "answers": [
       "to read"
      ],
      "why": "После *too dark* — *to* + глагол: *to read*.",
      "wrong": [
       {
        "a": [
         "read"
        ],
        "why": "Не хватает *to*: too dark *to read*."
       },
       {
        "a": [
         "reading",
         "to reading"
        ],
        "why": "После too … нужно *to* + глагол без окончаний: *to read*."
       },
       {
        "a": [
         "for read",
         "for reading"
        ],
        "why": "«Чтобы» — не for, а *to*: *to read*."
       }
      ],
      "other": "Нужно два слова: to + глагол «читать»."
     }
    },
    {
     "q": "My little brother isn't old enough ___ (ходить) to school.",
     "answers": [
      "to go"
     ],
     "why": "После *old enough* — *to* + глагол: *to go*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Не хватает *to*: old enough *to go*."
      },
      {
       "a": [
        "going",
        "to going"
       ],
       "why": "После enough нужно *to* + глагол без окончаний: *to go*."
      },
      {
       "a": [
        "for go",
        "for going"
       ],
       "why": "«Чтобы» — не for, а *to*: *to go*."
      }
     ],
     "other": "Нужно два слова: to + глагол «ходить».",
     "retry": {
      "q": "Is the water warm enough ___ (плавать)?",
      "answers": [
       "to swim"
      ],
      "why": "После *warm enough* — *to* + глагол: *to swim*.",
      "wrong": [
       {
        "a": [
         "swim"
        ],
        "why": "Не хватает *to*: warm enough *to swim*."
       },
       {
        "a": [
         "swimming",
         "to swimming"
        ],
        "why": "После enough нужно *to* + глагол без окончаний: *to swim*."
       },
       {
        "a": [
         "for swim",
         "for swimming"
        ],
        "why": "«Чтобы» — не for, а *to*: *to swim*."
       }
      ],
      "other": "Нужно два слова: to + глагол «плавать»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Готовимся к вечеринке",
   "hint": "*enough* + существительное (enough chairs); прилагательное + *enough to* …; *too* + прилагательное + *to* …",
   "items": [
    {
     "names": [
      "Lucy",
      "Sam"
     ],
     "scene": "Люси и Сэм готовят вечеринку в честь дня рождения друга.",
     "lines": [
      {
       "who": 0,
       "t": "We've invited twenty people. Have we got ___?",
       "opts": [
        {
         "t": "enough chairs",
         "ok": true,
         "why": "*chairs* — существительное, *enough* стоит перед ним."
        },
        {
         "t": "chairs enough",
         "why": "С существительным *enough* — *перед* ним: *enough chairs*."
        },
        {
         "t": "too chairs",
         "why": "*too* не ставят перед существительным. Нужно *enough chairs*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we haven't. And there isn't enough room ___ in the living room.",
       "opts": [
        {
         "t": "to dance",
         "ok": true,
         "why": "После *enough room* — *to* + глагол: *to dance*."
        },
        {
         "t": "for dance",
         "why": "«Чтобы потанцевать» — *to dance*, не for."
        },
        {
         "t": "dancing",
         "why": "После enough + существительное нужно *to* + глагол: *to dance*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's have the party in the garden, then."
      },
      {
       "who": 1,
       "t": "In November? It's ___ to sit outside!",
       "opts": [
        {
         "t": "too cold",
         "ok": true,
         "why": "Сидеть на улице не получится — *слишком* холодно: *too cold to sit*."
        },
        {
         "t": "cold enough",
         "why": "*cold enough to sit outside* — «достаточно холодно, чтобы сидеть на улице» — так не говорят. Нельзя, потому что *too cold*."
        },
        {
         "t": "enough cold",
         "why": "*enough* не ставят перед прилагательным, да и смысл другой: «слишком холодно» — *too cold*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You're right. Let's ask my uncle. His café is ___ for twenty people.",
       "opts": [
        {
         "t": "big enough",
         "ok": true,
         "why": "Кафе подходит — *достаточно* большое: *big enough*."
        },
        {
         "t": "enough big",
         "why": "С прилагательным *enough* — *после* него: *big enough*."
        },
        {
         "t": "too big",
         "why": "*too big* — «слишком большое», это проблема. А кафе как раз подходит — *big enough*."
        }
       ]
      }
     ],
     "why": "enough + существительное; прилагательное + enough; too + прилагательное + to + глагол.",
     "retry": {
      "names": [
       "Ann",
       "Mark"
      ],
      "scene": "Анна и Марк собираются в поход с классом.",
      "lines": [
       {
        "who": 0,
        "t": "Have we got ___ for the whole class?",
        "opts": [
         {
          "t": "enough tents",
          "ok": true,
          "why": "*tents* — существительное, *enough* стоит перед ним."
         },
         {
          "t": "tents enough",
          "why": "С существительным *enough* — *перед* ним: *enough tents*."
         },
         {
          "t": "too tents",
          "why": "*too* не ставят перед существительным. Нужно *enough tents*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, we have. But we haven't got enough time ___ to the lake today.",
        "opts": [
         {
          "t": "to walk",
          "ok": true,
          "why": "После *enough time* — *to* + глагол: *to walk*."
         },
         {
          "t": "for walk",
          "why": "«Чтобы дойти» — *to walk*, не for."
         },
         {
          "t": "walking",
          "why": "После enough + существительное нужно *to* + глагол: *to walk*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about the bus?"
       },
       {
        "who": 1,
        "t": "It's ___ to take a bus. The tickets cost twenty pounds each!",
        "opts": [
         {
          "t": "too expensive",
          "ok": true,
          "why": "Ехать на автобусе не получится — *слишком* дорого: *too expensive to take*."
         },
         {
          "t": "expensive enough",
          "why": "*expensive enough* — «достаточно дорого» — смысл не тот. Не получится, потому что *too expensive*."
         },
         {
          "t": "enough expensive",
          "why": "*enough* не ставят перед прилагательным, да и смысл другой: «слишком дорого» — *too expensive*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then let's go tomorrow. We'll be ___ to walk all day.",
        "opts": [
         {
          "t": "strong enough",
          "ok": true,
          "why": "Отдохнут и смогут — *достаточно* сильные: *strong enough to walk*."
         },
         {
          "t": "enough strong",
          "why": "С прилагательным *enough* — *после* него: *strong enough*."
         },
         {
          "t": "too strong",
          "why": "*too strong to walk* — «слишком сильные, чтобы идти» — бессмыслица. Нужно *strong enough*."
         }
        ]
       }
      ],
      "why": "enough + существительное; прилагательное + enough; too + прилагательное + to + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*enough* — перед существительным, но после прилагательного. Потом *to* + глагол.",
   "items": [
    {
     "ru": "У нас не хватает денег, чтобы купить новый телефон.",
     "words": [
      "we",
      "haven't",
      "got",
      "enough",
      "money",
      "to",
      "buy",
      "a",
      "new",
      "phone"
     ],
     "answer": "We haven't got enough money to buy a new phone.",
     "why": "*enough money* — enough перед существительным; дальше *to buy*.",
     "extra": [
      "for"
     ],
     "extraWhy": {
      "for": "«Чтобы купить» — *to buy*, for здесь не нужно."
     },
     "wrong": [
      {
       "a": "we haven't got money enough to buy a new phone",
       "why": "С существительным *enough* — *перед* ним: *enough money*."
      }
     ],
     "other": "Начни с We haven't got enough money …, затем to buy.",
     "retry": {
      "ru": "У нас не хватает времени, чтобы посмотреть фильм.",
      "words": [
       "we",
       "haven't",
       "got",
       "enough",
       "time",
       "to",
       "watch",
       "the",
       "film"
      ],
      "answer": "We haven't got enough time to watch the film.",
      "why": "*enough time* — enough перед существительным; дальше *to watch*.",
      "extra": [
       "for"
      ],
      "extraWhy": {
       "for": "«Чтобы посмотреть» — *to watch*, for здесь не нужно."
      },
      "wrong": [
       {
        "a": "we haven't got time enough to watch the film",
        "why": "С существительным *enough* — *перед* ним: *enough time*."
       }
      ],
      "other": "Начни с We haven't got enough time …, затем to watch."
     }
    },
    {
     "ru": "Моя сестра слишком маленькая, чтобы смотреть этот фильм.",
     "words": [
      "my",
      "sister",
      "is",
      "too",
      "young",
      "to",
      "watch",
      "this",
      "film"
     ],
     "answer": "My sister is too young to watch this film.",
     "why": "*too young to watch* — too перед прилагательным, затем to + глагол.",
     "extra": [
      "enough"
     ],
     "extraWhy": {
      "enough": "*enough* — «достаточно». Здесь «слишком маленькая» — *too young*."
     },
     "wrong": [
      {
       "a": "my sister is young too to watch this film",
       "why": "*too* стоит *перед* прилагательным: *too young*."
      }
     ],
     "other": "Начни с My sister is too young …, затем to watch.",
     "retry": {
      "ru": "Эта коробка слишком тяжёлая, чтобы её нести.",
      "words": [
       "this",
       "box",
       "is",
       "too",
       "heavy",
       "to",
       "carry"
      ],
      "answer": "This box is too heavy to carry.",
      "why": "*too heavy to carry* — too перед прилагательным, затем to + глагол.",
      "extra": [
       "enough"
      ],
      "extraWhy": {
       "enough": "*enough* — «достаточно». Здесь «слишком тяжёлая» — *too heavy*."
      },
      "wrong": [
       {
        "a": "this box is heavy too to carry",
        "why": "*too* стоит *перед* прилагательным: *too heavy*."
       }
      ],
      "other": "Начни с This box is too heavy …, затем to carry."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*enough* перед существительным, после прилагательного. После too/enough — *to* + глагол без окончаний.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "enough + существительное; прилагательное + enough; после too/enough — to + глагол без окончаний.",
     "rows": [
      {
       "s": "There isn't enough milk for pancakes.",
       "ok": true,
       "why": "*enough milk* — enough перед существительным. Всё верно.",
       "brief": "enough перед milk."
      },
      {
       "s": "We haven't got chairs enough.",
       "ok": false,
       "why": "С существительным *enough* — *перед* ним: *enough chairs*.",
       "brief": "Нужно enough chairs."
      },
      {
       "s": "He's too young to drive.",
       "ok": true,
       "why": "*too young to drive* — всё верно.",
       "brief": "too … to + глагол."
      },
      {
       "s": "I'm not tall enough for reach the shelf.",
       "ok": false,
       "why": "«Чтобы достать» — *to reach*: tall enough *to reach*.",
       "brief": "Нужно to reach."
      },
      {
       "s": "She's old enough to travel alone.",
       "ok": true,
       "why": "*old enough to travel* — всё верно.",
       "brief": "enough to + глагол."
      },
      {
       "s": "It's too hot to playing football.",
       "ok": false,
       "why": "После *to* — глагол без окончаний: *to play*.",
       "brief": "Нужно to play."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "enough + существительное; прилагательное + enough; после too/enough — to + глагол без окончаний.",
      "rows": [
       {
        "s": "Have we got enough plates?",
        "ok": true,
        "why": "*enough plates* — enough перед существительным. Всё верно.",
        "brief": "enough перед plates."
       },
       {
        "s": "There isn't time enough.",
        "ok": false,
        "why": "С существительным *enough* — *перед* ним: *enough time*.",
        "brief": "Нужно enough time."
       },
       {
        "s": "The tea is too hot to drink.",
        "ok": true,
        "why": "*too hot to drink* — всё верно.",
        "brief": "too … to + глагол."
       },
       {
        "s": "He isn't strong enough for lift it.",
        "ok": false,
        "why": "«Чтобы поднять» — *to lift*: strong enough *to lift* it.",
        "brief": "Нужно to lift."
       },
       {
        "s": "You're old enough to know better.",
        "ok": true,
        "why": "*old enough to know* — всё верно.",
        "brief": "enough to + глагол."
       },
       {
        "s": "I'm too busy to helping you.",
        "ok": false,
        "why": "После *to* — глагол без окончаний: *to help*.",
        "brief": "Нужно to help."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "hint": "Слово в скобках подскажет: *too* + прилагательное + *to* … или прилагательное/«enough + существительное» + *to* …",
   "items": [
    {
     "src": "He is very young. He can't drive. (too)",
     "task": "Соедини в одно предложение со словом *too*.",
     "answers": [
      "He is too young to drive.",
      "He's too young to drive."
     ],
     "why": "*too young to drive* — «слишком молод, чтобы водить». not не нужно: too уже значит «не может».",
     "wrong": [
      {
       "a": [
        "He isn't too young to drive.",
        "He is not too young to drive.",
        "He's not too young to drive."
       ],
       "why": "*too … to* уже значит «не может». not не нужно: *He is too young to drive*."
      },
      {
       "a": [
        "He is too young for drive.",
        "He is too young for driving.",
        "He's too young for drive."
       ],
       "why": "После too + прилагательное — *to* + глагол: *to drive*. (for drive — ошибка, а for driving так почти не говорят.)"
      },
      {
       "a": [
        "He is too young drive.",
        "He's too young drive."
       ],
       "why": "Не хватает *to*: too young *to drive*."
      }
     ],
     "other": "Начни с He is too young … и закончи to drive.",
     "retry": {
      "src": "The soup is very hot. I can't eat it. (too)",
      "task": "Соедини в одно предложение со словом *too*.",
      "answers": [
       "The soup is too hot to eat.",
       "The soup's too hot to eat."
      ],
      "why": "*too hot to eat* — «слишком горячий, чтобы есть». it в конце не нужно: суп уже назван в начале.",
      "wrong": [
       {
        "a": [
         "The soup isn't too hot to eat.",
         "The soup is not too hot to eat."
        ],
        "why": "*too … to* уже значит «нельзя». not не нужно: *The soup is too hot to eat*."
       },
       {
        "a": [
         "The soup is too hot for eat.",
         "The soup is too hot for eating."
        ],
        "why": "После too + прилагательное — *to* + глагол: *to eat*. (for eat — ошибка, а for eating так почти не говорят.)"
       },
       {
        "a": [
         "The soup is too hot to eat it."
        ],
        "why": "*it* в конце лишнее: суп уже назван в начале предложения — *too hot to eat*."
       }
      ],
      "other": "Начни с The soup is too hot … и закончи to eat."
     }
    },
    {
     "src": "Kate is tall. She can reach the top shelf. (enough)",
     "task": "Соедини в одно предложение со словом *enough*.",
     "answers": [
      "Kate is tall enough to reach the top shelf.",
      "Kate's tall enough to reach the top shelf."
     ],
     "why": "*tall enough to reach* — enough после прилагательного, потом to + глагол.",
     "wrong": [
      {
       "a": [
        "Kate is enough tall to reach the top shelf."
       ],
       "why": "С прилагательным *enough* — *после* него: *tall enough*."
      },
      {
       "a": [
        "Kate is tall enough for reach the top shelf.",
        "Kate is tall enough reach the top shelf."
       ],
       "why": "После enough — *to* + глагол: *to reach*."
      }
     ],
     "other": "Начни с Kate is tall enough … и закончи to reach the top shelf.",
     "retry": {
      "src": "Mike is strong. He can carry the bags. (enough)",
      "task": "Соедини в одно предложение со словом *enough*.",
      "answers": [
       "Mike is strong enough to carry the bags.",
       "Mike's strong enough to carry the bags."
      ],
      "why": "*strong enough to carry* — enough после прилагательного, потом to + глагол.",
      "wrong": [
       {
        "a": [
         "Mike is enough strong to carry the bags."
        ],
        "why": "С прилагательным *enough* — *после* него: *strong enough*."
       },
       {
        "a": [
         "Mike is strong enough for carry the bags.",
         "Mike is strong enough carry the bags."
        ],
        "why": "После enough — *to* + глагол: *to carry*."
       }
      ],
      "other": "Начни с Mike is strong enough … и закончи to carry the bags."
     }
    },
    {
     "src": "We haven't got much time. We can't see the museum. (enough)",
     "task": "Соедини в одно предложение со словом *enough*.",
     "answers": [
      "We haven't got enough time to see the museum.",
      "We have not got enough time to see the museum.",
      "We don't have enough time to see the museum.",
      "We do not have enough time to see the museum."
     ],
     "why": "*enough time to see* — enough перед существительным, потом to + глагол.",
     "wrong": [
      {
       "a": [
        "We haven't got time enough to see the museum."
       ],
       "why": "С существительным *enough* — *перед* ним: *enough time*."
      },
      {
       "a": [
        "We haven't got enough time for see the museum.",
        "We haven't got enough time see the museum."
       ],
       "why": "После enough time — *to* + глагол: *to see*."
      }
     ],
     "other": "Начни с We haven't got enough time … и закончи to see the museum.",
     "retry": {
      "src": "I haven't got much money. I can't buy these boots. (enough)",
      "task": "Соедини в одно предложение со словом *enough*.",
      "answers": [
       "I haven't got enough money to buy these boots.",
       "I have not got enough money to buy these boots.",
       "I don't have enough money to buy these boots.",
       "I do not have enough money to buy these boots."
      ],
      "why": "*enough money to buy* — enough перед существительным, потом to + глагол.",
      "wrong": [
       {
        "a": [
         "I haven't got money enough to buy these boots."
        ],
        "why": "С существительным *enough* — *перед* ним: *enough money*."
       },
       {
        "a": [
         "I haven't got enough money for buy these boots.",
         "I haven't got enough money buy these boots."
        ],
        "why": "После enough money — *to* + глагол: *to buy*."
       }
      ],
      "other": "Начни с I haven't got enough money … и закончи to buy these boots."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "С существительным *enough* — *перед* ним, с прилагательным — *после* него.",
   "items": [
    {
     "q": "Три фразы составлены правильно, одна — с ошибкой. Найди её.",
     "why": "enough money, enough chairs, enough time — enough перед существительным; old enough — после прилагательного.",
     "cards": [
      {
       "t": "money enough",
       "ok": true,
       "why": "Ошибка: с существительным *enough* — *перед* ним: *enough money*."
      },
      {
       "t": "enough chairs",
       "why": "Верно: enough перед существительным."
      },
      {
       "t": "old enough",
       "why": "Верно: enough после прилагательного."
      },
      {
       "t": "enough time",
       "why": "Верно: enough перед существительным."
      }
     ],
     "retry": {
      "q": "Три фразы составлены правильно, одна — с ошибкой. Найди её.",
      "why": "enough plates, enough room — enough перед существительным; warm enough — после прилагательного.",
      "cards": [
       {
        "t": "food enough",
        "ok": true,
        "why": "Ошибка: с существительным *enough* — *перед* ним: *enough food*."
       },
       {
        "t": "enough plates",
        "why": "Верно: enough перед существительным."
       },
       {
        "t": "warm enough",
        "why": "Верно: enough после прилагательного."
       },
       {
        "t": "enough room",
        "why": "Верно: enough перед существительным."
       }
      ]
     }
    },
    {
     "q": "В трёх фразах после too/enough всё верно, в одной — ошибка. Найди её.",
     "why": "После too/enough — *to* + глагол, не for.",
     "cards": [
      {
       "t": "too tired for walk",
       "ok": true,
       "why": "Ошибка: «чтобы идти» — *to walk*: too tired *to walk*."
      },
      {
       "t": "too busy to help",
       "why": "Верно: too + прилагательное + to + глагол."
      },
      {
       "t": "old enough to vote",
       "why": "Верно: прилагательное + enough + to + глагол."
      },
      {
       "t": "enough time to eat",
       "why": "Верно: enough + существительное + to + глагол."
      }
     ],
     "retry": {
      "q": "В трёх фразах после too/enough всё верно, в одной — ошибка. Найди её.",
      "why": "После too/enough — *to* + глагол без окончаний.",
      "cards": [
       {
        "t": "strong enough to lifting",
        "ok": true,
        "why": "Ошибка: после *to* — глагол без окончаний: *to lift*."
       },
       {
        "t": "too cold to swim",
        "why": "Верно: too + прилагательное + to + глагол."
       },
       {
        "t": "tall enough to reach",
        "why": "Верно: прилагательное + enough + to + глагол."
       },
       {
        "t": "enough money to buy",
        "why": "Верно: enough + существительное + to + глагол."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После too/enough — *to* + глагол без окончаний (не for, не -ing).",
   "items": [
    {
     "s": "My brother is too young for drive a car.",
     "bad": 5,
     "fix": [
      "to"
     ],
     "why": "«Чтобы водить» — *to drive*.",
     "wrong": [
      {
       "a": [
        "to the"
       ],
       "why": "Нужно одно слово: *to*."
      }
     ],
     "pick": {
      "4": "*young* стоит правильно: too young.",
      "3": "*too* стоит правильно: too young."
     },
     "retry": {
      "s": "It's too cold for swim in the sea today.",
      "bad": 3,
      "fix": [
       "to"
      ],
      "why": "«Чтобы плавать» — *to swim*.",
      "wrong": [
       {
        "a": [
         "to the"
        ],
        "why": "Нужно одно слово: *to*."
       }
      ],
      "pick": {
       "2": "*cold* стоит правильно: too cold.",
       "1": "*too* стоит правильно: too cold."
      }
     }
    },
    {
     "s": "We're too tired to walking home.",
     "bad": 4,
     "fix": [
      "walk"
     ],
     "why": "После *to* — глагол без окончаний: *to walk*.",
     "wrong": [
      {
       "a": [
        "walks",
        "walked"
       ],
       "why": "После *to* — глагол без окончаний: *walk*."
      }
     ],
     "pick": {
      "2": "*tired* стоит правильно: too tired.",
      "3": "*to* стоит правильно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "She isn't old enough to watching this film.",
      "bad": 5,
      "fix": [
       "watch"
      ],
      "why": "После *to* — глагол без окончаний: *to watch*.",
      "wrong": [
       {
        "a": [
         "watches",
         "watched"
        ],
        "why": "После *to* — глагол без окончаний: *watch*."
       }
      ],
      "pick": {
       "3": "*enough* стоит правильно: old enough.",
       "4": "*to* стоит правильно. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини половинки",
   "hint": "Подумай по смыслу: *too … to* — не получится, *… enough to* — получится.",
   "items": [
    {
     "pairs": [
      {
       "l": "The box is too heavy",
       "r": "to carry.",
       "why": "Коробка слишком тяжёлая, чтобы её нести."
      },
      {
       "l": "My cousin is 15. She isn't old enough",
       "r": "to vote.",
       "why": "Кузине 15 — она ещё недостаточно взрослая, чтобы голосовать."
      },
      {
       "l": "I haven't got enough money",
       "r": "to pay for the pizza.",
       "why": "Не хватает денег, чтобы заплатить за пиццу."
      },
      {
       "l": "The water is too cold",
       "r": "to swim in.",
       "why": "Вода слишком холодная, чтобы в ней плавать."
      },
      {
       "l": "He's tall enough",
       "r": "to play basketball.",
       "why": "Он достаточно высокий, чтобы играть в баскетбол."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The tea is too hot",
        "r": "to drink.",
        "why": "Чай слишком горячий, чтобы его пить."
       },
       {
        "l": "Tom is only 14. He isn't old enough",
        "r": "to drive a car.",
        "why": "Тому всего 14 — он ещё недостаточно взрослый, чтобы водить машину."
       },
       {
        "l": "We haven't got enough time",
        "r": "to finish the game.",
        "why": "Не хватает времени, чтобы закончить игру."
       },
       {
        "l": "It's too dark",
        "r": "to read in here.",
        "why": "Здесь слишком темно, чтобы читать."
       },
       {
        "l": "She's strong enough",
        "r": "to lift the bag.",
        "why": "Она достаточно сильная, чтобы поднять сумку."
       }
      ]
     }
    }
   ]
  }
 ]
};
