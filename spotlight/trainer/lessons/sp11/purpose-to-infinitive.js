/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-purpose-to-infinitive",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Clauses of purpose",
 "title": "Цель: to, in order to, so as (not) to",
 "memo": {
  "rule": "Чтобы сказать, *зачем* человек что-то делает, ставим {b:to} + глагол. По-русски это «чтобы».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{g:Чтобы…}",
     "{b:to} + глагол\n(чаще всего)",
     "Jack got up early {b:to} revise.\nДжек встал рано, чтобы позаниматься."
    ],
    [
     "{g:Чтобы…}\nофициальнее",
     "{b:in order to} + глагол\n{b:so as to} + глагол",
     "She made a plan {b:in order to} save time.\nОна составила план, чтобы сэкономить время."
    ],
    [
     "{r:Чтобы не…}",
     "{r:in order not to} + глагол\n{r:so as not to} + глагол",
     "I left early {r:so as not to} be late.\nЯ вышел пораньше, чтобы не опоздать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что важно",
    "head": [
     "Правило",
     "Пример"
    ],
    "rows": [
     [
      "После to — глагол в начальной форме",
      "to {b:buy}, to {b:ask}\nне to bought, не to asking"
     ],
     [
      "*not* стоит перед to",
      "in order {r:not} to, so as {r:not} to"
     ],
     [
      "Короткий ответ на Why? — с to",
      "— Why did you go out?\n— {b:To} buy some bread.\n— Чтобы купить хлеба."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I went to the shop for to buy milk.",
    "good": "I went to the shop to buy milk.",
    "why": "«Для того чтобы» — просто *to*, без for."
   },
   {
    "bad": "I went to the library for revising.",
    "good": "I went to the library to revise.",
    "why": "Зачем человек что-то делает — *to* + глагол."
   },
   {
    "bad": "She took notes so as not forget anything.",
    "good": "She took notes so as not to forget anything.",
    "why": "После so as not / in order not — обязательно *to*."
   }
  ],
  "remember": "Зачем? — {b:to / in order to / so as to} + глагол. Чтобы не? — {r:in order not to / so as not to} + глагол.",
  "note": "Так говорят, когда «кто делает» и «кто хочет результата» — *один и тот же человек*: I left early so as not to be late (вышел я — и не опоздаю тоже я).",
  "examples": [
   {
    "en": "Emma goes jogging every morning to relax.",
    "ru": "Эмма бегает по утрам, чтобы расслабиться."
   },
   {
    "en": "I made a timetable in order to organise my time.",
    "ru": "Я составил расписание, чтобы распределить время."
   },
   {
    "en": "Jack switched off his phone so as not to be distracted.",
    "ru": "Джек выключил телефон, чтобы не отвлекаться."
   },
   {
    "en": "'Why did you call Kate?' — 'To ask about the homework.'",
    "ru": "«Зачем ты звонил Кейт?» — «Чтобы спросить про домашнее задание»."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Чтобы или чтобы не?",
   "hint": "Зачем? — *to* + глагол (for не нужен). Если цель «чтобы НЕ» — *so as not to / in order not to*, и после not обязательно to.",
   "items": [
    {
     "q": "Emma goes jogging every morning ___ clear her head before school.",
     "opts": [
      {
       "t": "to",
       "ok": true,
       "why": "Цель — «чтобы проветрить голову»: *to* + глагол."
      },
      {
       "t": "for",
       "why": "for с глаголом в значении «чтобы» не ставят. Нужно *to* clear."
      },
      {
       "t": "for to",
       "why": "«Для того чтобы» по-английски — просто *to*. for здесь лишнее."
      }
     ],
     "retry": {
      "q": "Jack joined the school chess club ___ make new friends.",
      "opts": [
       {
        "t": "to",
        "ok": true,
        "why": "Цель — «чтобы найти новых друзей»: *to* + глагол."
       },
       {
        "t": "for",
        "why": "for с глаголом в значении «чтобы» не ставят. Нужно *to* make."
       },
       {
        "t": "for to",
        "why": "«Для того чтобы» — просто *to*. for здесь лишнее."
       }
      ]
     }
    },
    {
     "q": "Liz put her phone in another room ___ get distracted while she was revising.",
     "opts": [
      {
       "t": "so as not to",
       "ok": true,
       "why": "Лиз НЕ хочет отвлекаться — «чтобы не»: *so as not to* get."
      },
      {
       "t": "so as to",
       "why": "so as to — «чтобы». Получилось бы «чтобы отвлекаться». Нужно *so as not to*."
      },
      {
       "t": "so as not",
       "why": "После not нужно to: so as not *to* get."
      }
     ],
     "retry": {
      "q": "Ben wrote the date of the exam in his diary ___ forget it.",
      "opts": [
       {
        "t": "in order not to",
        "ok": true,
        "why": "Бен НЕ хочет забыть — «чтобы не»: *in order not to* forget."
       },
       {
        "t": "in order to",
        "why": "in order to — «чтобы». Получилось бы «чтобы забыть». Нужно *in order not to*."
       },
       {
        "t": "in order not",
        "why": "После not нужно to: in order not *to* forget."
       }
      ]
     }
    },
    {
     "q": "'Why did you go to the school counsellor?' — '___ ask for some advice.'",
     "opts": [
      {
       "t": "To",
       "ok": true,
       "why": "Короткий ответ на Why? о цели — *To* + глагол: To ask for some advice."
      },
      {
       "t": "For",
       "why": "for с глаголом в значении «чтобы» не ставят. Нужно *To* ask."
      },
      {
       "t": "Because to",
       "why": "because — «потому что», после него идёт целое предложение. Цель — просто *To* ask."
      }
     ],
     "retry": {
      "q": "'Why are you going to the library?' — '___ return these books.'",
      "opts": [
       {
        "t": "To",
        "ok": true,
        "why": "Короткий ответ на Why? о цели — *To* + глагол: To return these books."
       },
       {
        "t": "For",
        "why": "for с глаголом в значении «чтобы» не ставят. Нужно *To* return."
       },
       {
        "t": "Because to",
        "why": "because — «потому что», после него идёт целое предложение. Цель — просто *To* return."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Перед экзаменами",
   "hint": "Цель «чтобы» — *to / in order to / so as to* + глагол. «Чтобы не» — *in order not to / so as not to*: not стоит перед to.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "It's a week before the exams. Emma meets Jack in the school corridor.",
     "lines": [
      {
       "who": 0,
       "t": "You look exhausted, Jack. Are you OK?"
      },
      {
       "who": 1,
       "t": "Not really. I've been staying up late ___ finish my history project.",
       "opts": [
        {
         "t": "to",
         "ok": true,
         "why": "Джек засиживается, *чтобы* закончить проект: to finish."
        },
        {
         "t": "for",
         "why": "for с глаголом в значении «чтобы» не ставят: *to* finish."
        },
        {
         "t": "so as not to",
         "why": "Получилось бы «чтобы НЕ закончить». А Джек хочет закончить: *to* finish."
        }
       ]
      },
      {
       "who": 0,
       "t": "You need sleep! I always go to bed before eleven ___ feel tired in class.",
       "opts": [
        {
         "t": "so as not to",
         "ok": true,
         "why": "Эмма ложится рано, *чтобы не* быть уставшей: so as not to feel."
        },
        {
         "t": "so as to",
         "why": "Получилось бы «чтобы быть уставшей на уроке». Нужно «чтобы НЕ»: *so as not to*."
        },
        {
         "t": "for not",
         "why": "Так не говорят. «Чтобы не» — *so as not to* feel."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know, but I've got a lot to do."
      },
      {
       "who": 0,
       "t": "Try making a timetable. I made one last month ___ organise my time better.",
       "opts": [
        {
         "t": "in order to",
         "ok": true,
         "why": "Эмма составила расписание, *чтобы* лучше распределить время: in order to organise."
        },
        {
         "t": "in order not to",
         "why": "Получилось бы «чтобы НЕ распределять время». Нужно *in order to*."
        },
        {
         "t": "in order for",
         "why": "После in order в значении «чтобы» идёт *to* + глагол: in order to organise."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. And I'll switch off my phone ___ be disturbed.",
       "opts": [
        {
         "t": "in order not to",
         "ok": true,
         "why": "Джек выключит телефон, *чтобы его не* отвлекали: in order not to be disturbed."
        },
        {
         "t": "not in order to",
         "why": "not стоит внутри выражения, перед to: in order *not to*."
        },
        {
         "t": "in order to",
         "why": "Получилось бы «чтобы его отвлекали». Нужно «чтобы НЕ»: *in order not to*."
        }
       ]
      }
     ],
     "why": "«Чтобы» — to / in order to / so as to + глагол; «чтобы не» — in order not to / so as not to + глагол.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Mia and Sam are talking after school. Sam has a big swimming competition on Saturday.",
      "lines": [
       {
        "who": 0,
        "t": "Are you nervous about Saturday, Sam?"
       },
       {
        "who": 1,
        "t": "A bit. I go to the pool every morning ___ practise my turns.",
        "opts": [
         {
          "t": "to",
          "ok": true,
          "why": "Сэм ходит в бассейн, *чтобы* тренироваться: to practise."
         },
         {
          "t": "for",
          "why": "for с глаголом в значении «чтобы» не ставят: *to* practise."
         },
         {
          "t": "so as not to",
          "why": "Получилось бы «чтобы НЕ тренироваться». Нужно *to* practise."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't forget to rest. My sister always went to bed early before races ___ feel tired.",
        "opts": [
         {
          "t": "so as not to",
          "ok": true,
          "why": "Она рано ложилась, *чтобы не* чувствовать усталость: so as not to feel."
         },
         {
          "t": "so as to",
          "why": "Получилось бы «чтобы чувствовать усталость». Нужно *so as not to*."
         },
         {
          "t": "for not",
          "why": "Так не говорят. «Чтобы не» — *so as not to* feel."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good point. I'm also eating more pasta this week."
       },
       {
        "who": 0,
        "t": "Pasta? Oh, I see — ___ have more energy!",
        "opts": [
         {
          "t": "in order to",
          "ok": true,
          "why": "Макароны — *чтобы* было больше сил: in order to have."
         },
         {
          "t": "in order not to",
          "why": "Получилось бы «чтобы НЕ было сил». Нужно *in order to*."
         },
         {
          "t": "in order for",
          "why": "После in order в значении «чтобы» идёт *to* + глагол: in order to have."
         }
        ]
       },
       {
        "who": 1,
        "t": "Exactly. And I'll leave home early on Saturday ___ be late.",
        "opts": [
         {
          "t": "in order not to",
          "ok": true,
          "why": "Сэм выйдет пораньше, *чтобы не* опоздать: in order not to be late."
         },
         {
          "t": "not in order to",
          "why": "not стоит внутри выражения, перед to: in order *not to*."
         },
         {
          "t": "in order to",
          "why": "Получилось бы «чтобы опоздать». Нужно «чтобы НЕ»: *in order not to*."
         }
        ]
       }
      ],
      "why": "«Чтобы» — to / in order to / so as to + глагол; «чтобы не» — in order not to / so as not to + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Цель — *to* / *in order to* / *so as to* + глагол; «чтобы не» — *so as not to*: not перед to. for здесь не нужен.",
   "items": [
    {
     "ru": "Я составил расписание, чтобы не отставать.",
     "words": [
      "I",
      "made",
      "a",
      "timetable",
      "so",
      "as",
      "not",
      "to",
      "fall",
      "behind"
     ],
     "extra": [
      "for"
     ],
     "answer": "I made a timetable so as not to fall behind.",
     "alt": [],
     "why": "«чтобы не отставать» = *so as not to fall behind*: not перед to.",
     "extraWhy": {
      "for": "«Чтобы не» — so as not to, for здесь не нужен."
     },
     "wrong": [
      {
       "a": "I made a timetable so as to not fall behind.",
       "why": "not ставим перед to: so as *not to* fall behind."
      }
     ],
     "retry": {
      "ru": "Она встала рано, чтобы не опоздать на автобус.",
      "words": [
       "She",
       "got",
       "up",
       "early",
       "so",
       "as",
       "not",
       "to",
       "miss",
       "the",
       "bus"
      ],
      "extra": [
       "for"
      ],
      "answer": "She got up early so as not to miss the bus.",
      "alt": [],
      "why": "«чтобы не опоздать» = *so as not to miss*: not перед to.",
      "extraWhy": {
       "for": "«Чтобы не» — so as not to, for здесь не нужен."
      },
      "wrong": [
       {
        "a": "She got up early so as to not miss the bus.",
        "why": "not ставим перед to: so as *not to* miss."
       }
      ]
     }
    },
    {
     "ru": "Том поговорил с учителем, чтобы получить совет.",
     "words": [
      "Tom",
      "talked",
      "to",
      "his",
      "teacher",
      "in",
      "order",
      "to",
      "get",
      "some",
      "advice"
     ],
     "extra": [
      "for"
     ],
     "answer": "Tom talked to his teacher in order to get some advice.",
     "alt": [],
     "why": "«чтобы получить» = *in order to get*.",
     "extraWhy": {
      "for": "«Чтобы» — in order to, for здесь не нужен."
     },
     "wrong": [],
     "retry": {
      "ru": "Мы вышли рано, чтобы успеть на первый поезд.",
      "words": [
       "We",
       "left",
       "early",
       "in",
       "order",
       "to",
       "catch",
       "the",
       "first",
       "train"
      ],
      "extra": [
       "for"
      ],
      "answer": "We left early in order to catch the first train.",
      "alt": [],
      "why": "«чтобы успеть» = *in order to catch*.",
      "extraWhy": {
       "for": "«Чтобы» — in order to, for здесь не нужен."
      },
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Проверь: нет ли лишнего for, стоит ли to после not, начальная ли форма глагола после to.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "I went to the library to revise for my test.",
       "ok": true,
       "why": "Верно: цель — *to* revise.",
       "brief": "to + глагол — «чтобы»."
      },
      {
       "s": "She goes to the gym for to keep fit.",
       "ok": false,
       "why": "for не нужен: She goes to the gym *to* keep fit.",
       "brief": "Да: for to так не говорят."
      },
      {
       "s": "He took notes so as not to forget anything.",
       "ok": true,
       "why": "Верно: «чтобы не» — *so as not to*.",
       "brief": "so as not to — «чтобы не»."
      },
      {
       "s": "We left early in order not miss the bus.",
       "ok": false,
       "why": "После not нужно to: in order not *to* miss.",
       "brief": "Да: не хватает to."
      },
      {
       "s": "'Why did you call Kate?' — 'To ask about the homework.'",
       "ok": true,
       "why": "Верно: короткий ответ о цели — *To* + глагол.",
       "brief": "Короткий ответ: To ask…"
      },
      {
       "s": "I'm learning Spanish for talking to my grandparents.",
       "ok": false,
       "why": "Зачем человек что-то делает — *to* + глагол: I'm learning Spanish *to talk* to my grandparents.",
       "brief": "Да: нужно to talk."
      }
     ],
     "why": "Цель — to / in order to / so as to + глагол без for; «чтобы не» — in order not to / so as not to.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "Kate phoned her friend to ask for help.",
        "ok": true,
        "why": "Верно: цель — *to* ask.",
        "brief": "to + глагол — «чтобы»."
       },
       {
        "s": "Dan saves money for to buy a new bike.",
        "ok": false,
        "why": "for не нужен: Dan saves money *to* buy a new bike.",
        "brief": "Да: for to так не говорят."
       },
       {
        "s": "I spoke quietly in order not to wake the baby.",
        "ok": true,
        "why": "Верно: «чтобы не» — *in order not to*.",
        "brief": "in order not to — «чтобы не»."
       },
       {
        "s": "She set two alarms so as not oversleep.",
        "ok": false,
        "why": "После not нужно to: so as not *to* oversleep.",
        "brief": "Да: не хватает to."
       },
       {
        "s": "'Why are you going out?' — 'To buy some bread.'",
        "ok": true,
        "why": "Верно: короткий ответ о цели — *To* + глагол.",
        "brief": "Короткий ответ: To buy…"
       },
       {
        "s": "He joined a club for meeting new people.",
        "ok": false,
        "why": "Зачем человек что-то делает — *to* + глагол: He joined a club *to meet* new people.",
        "brief": "Да: нужно to meet."
       }
      ],
      "why": "Цель — to / in order to / so as to + глагол без for; «чтобы не» — in order not to / so as not to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Впиши одно или несколько слов.",
   "hint": "Цель «чтобы» — *to* (или in order to / so as to). «Чтобы не» — not перед to. После to — глагол в начальной форме.",
   "items": [
    {
     "q": "Jack turned off the TV so as ___ be distracted.",
     "answers": [
      "not to"
     ],
     "why": "Джек НЕ хочет отвлекаться — «чтобы не»: so as *not to*.",
     "wrong": [
      {
       "a": [
        "to"
       ],
       "why": "so as to — «чтобы»: получилось бы «чтобы отвлекаться». Нужно so as *not to*."
      },
      {
       "a": [
        "not"
       ],
       "why": "После not нужно to: so as *not to* be distracted."
      }
     ],
     "other": "Подумай: Джек хочет отвлекаться или нет? И что идёт после not?",
     "retry": {
      "q": "Amy wrote everything down in order ___ forget it.",
      "answers": [
       "not to"
      ],
      "why": "Эми НЕ хочет забыть — «чтобы не»: in order *not to*.",
      "wrong": [
       {
        "a": [
         "to"
        ],
        "why": "in order to — «чтобы»: получилось бы «чтобы забыть». Нужно in order *not to*."
       },
       {
        "a": [
         "not"
        ],
        "why": "После not нужно to: in order *not to* forget."
       }
      ],
      "other": "Подумай: Эми хочет забыть или нет? И что идёт после not?"
     }
    },
    {
     "q": "Mike joined a football team ___ get fitter.",
     "answers": [
      "to",
      "in order to",
      "so as to"
     ],
     "why": "Цель — «чтобы стать спортивнее»: *to* get (или in order to / so as to).",
     "wrong": [
      {
       "a": [
        "for",
        "for to"
       ],
       "why": "for с глаголом в значении «чтобы» не ставят. Нужно *to* get."
      }
     ],
     "other": "Цель — «чтобы». Какое слово ставится перед глаголом?",
     "retry": {
      "q": "Sara went to the market ___ buy some fruit.",
      "answers": [
       "to",
       "in order to",
       "so as to"
      ],
      "why": "Цель — «чтобы купить»: *to* buy (или in order to / so as to).",
      "wrong": [
       {
        "a": [
         "for",
         "for to"
        ],
        "why": "for с глаголом в значении «чтобы» не ставят. Нужно *to* buy."
       }
      ],
      "other": "Цель — «чтобы». Какое слово ставится перед глаголом?"
     }
    },
    {
     "q": "Kate went to the counsellor to ___ (talk) about her stress.",
     "answers": [
      "talk"
     ],
     "why": "После to — глагол в начальной форме: to *talk*.",
     "wrong": [
      {
       "a": [
        "talked",
        "talking",
        "talks"
       ],
       "why": "После to глагол не меняется: to *talk*."
      }
     ],
     "other": "Какая форма глагола стоит после to?",
     "retry": {
      "q": "Max is saving money to ___ (buy) a new laptop.",
      "answers": [
       "buy"
      ],
      "why": "После to — глагол в начальной форме: to *buy*.",
      "wrong": [
       {
        "a": [
         "bought",
         "buying",
         "buys"
        ],
        "why": "После to глагол не меняется: to *buy*."
       }
      ],
      "other": "Какая форма глагола стоит после to?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Какое to значит «чтобы»?",
   "hint": "to + глагол отвечает на вопрос «зачем?». А to перед местом (to the library) — это «куда».",
   "items": [
    {
     "task": "Нажми на каждое to, которое значит «чтобы» (отвечает на вопрос «зачем?»).",
     "text": "Last Saturday Jack went to the library to revise for his exams. He sat near the window to get more light. At two o'clock he went to the café to have a sandwich. Then he walked back to the library and worked until six.",
     "ok": [
      7,
      17,
      29
     ],
     "notes": {
      "4": "*to the library* — «в библиотеку»: это куда, а не зачем.",
      "26": "*to the café* — «в кафе»: это куда, а не зачем.",
      "37": "*back to the library* — «обратно в библиотеку»: это куда."
     },
     "why": "to revise, to get, to have — «чтобы позаниматься, чтобы было светлее, чтобы перекусить». to the library / to the café — «куда».",
     "retry": {
      "task": "Нажми на каждое to, которое значит «чтобы» (отвечает на вопрос «зачем?»).",
      "text": "On Monday Emma went to the sports centre to swim. She arrived early to get a good lane. After that she cycled to her friend's house to help her with maths. Then they both went to the park.",
      "ok": [
       8,
       13,
       26
      ],
      "notes": {
       "4": "*to the sports centre* — «в спортивный центр»: это куда, а не зачем.",
       "22": "*to her friend's house* — «к подруге»: это куда.",
       "35": "*to the park* — «в парк»: это куда."
      },
      "why": "to swim, to get, to help — «чтобы поплавать, чтобы занять хорошую дорожку, чтобы помочь». to + место — «куда»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "hint": "Второе предложение — это цель. «Хотел сделать» → *in order to / so as to* + глагол; «не хотел» → *in order not to / so as not to*.",
   "items": [
    {
     "src": "Tom got up early. He wanted to catch the first bus.",
     "task": "Соедини с помощью in order to.",
     "answers": [
      "Tom got up early in order to catch the first bus."
     ],
     "why": "«Хотел успеть» → *in order to catch*.",
     "wrong": [
      {
       "a": [
        "Tom got up early for to catch the first bus.",
        "Tom got up early in order for catch the first bus."
       ],
       "why": "Нужно *in order to* + глагол, без for."
      },
      {
       "a": [
        "Tom got up early to catch the first bus."
       ],
       "why": "Так тоже правильно, но в задании просят *in order to*."
      }
     ],
     "other": "Начни с Tom got up early, потом in order to + глагол из второго предложения.",
     "retry": {
      "src": "Anna went to the library. She wanted to find a book about stress.",
      "task": "Соедини с помощью in order to.",
      "answers": [
       "Anna went to the library in order to find a book about stress."
      ],
      "why": "«Хотела найти» → *in order to find*.",
      "wrong": [
       {
        "a": [
         "Anna went to the library for to find a book about stress.",
         "Anna went to the library in order for find a book about stress."
        ],
        "why": "Нужно *in order to* + глагол, без for."
       },
       {
        "a": [
         "Anna went to the library to find a book about stress."
        ],
        "why": "Так тоже правильно, но в задании просят *in order to*."
       }
      ],
      "other": "Начни с Anna went to the library, потом in order to + глагол."
     }
    },
    {
     "src": "Kate wrote the phone number down. She didn't want to forget it.",
     "task": "Соедини с помощью so as.",
     "answers": [
      "Kate wrote the phone number down so as not to forget it.",
      "Kate wrote down the phone number so as not to forget it."
     ],
     "why": "«Не хотела забыть» → *so as not to forget*.",
     "wrong": [
      {
       "a": [
        "Kate wrote the phone number down so as to forget it."
       ],
       "why": "Получилось «чтобы забыть». Нужно «чтобы НЕ»: *so as not to* forget."
      },
      {
       "a": [
        "Kate wrote the phone number down so as not forget it."
       ],
       "why": "После not нужно to: so as *not to* forget."
      },
      {
       "a": [
        "Kate wrote the phone number down so as to not forget it."
       ],
       "why": "not ставим перед to: so as *not to* forget."
      }
     ],
     "other": "Она НЕ хотела забыть — значит, so as not to + глагол.",
     "retry": {
      "src": "Ben spoke quietly. He didn't want to wake his little sister.",
      "task": "Соедини с помощью so as.",
      "answers": [
       "Ben spoke quietly so as not to wake his little sister."
      ],
      "why": "«Не хотел разбудить» → *so as not to wake*.",
      "wrong": [
       {
        "a": [
         "Ben spoke quietly so as to wake his little sister."
        ],
        "why": "Получилось «чтобы разбудить». Нужно *so as not to* wake."
       },
       {
        "a": [
         "Ben spoke quietly so as not wake his little sister."
        ],
        "why": "После not нужно to: so as *not to* wake."
       },
       {
        "a": [
         "Ben spoke quietly so as to not wake his little sister."
        ],
        "why": "not ставим перед to: so as *not to* wake."
       }
      ],
      "other": "Он НЕ хотел разбудить — значит, so as not to + глагол."
     }
    },
    {
     "src": "We left home early. We didn't want to be late for the concert.",
     "task": "Соедини с помощью in order.",
     "answers": [
      "We left home early in order not to be late for the concert."
     ],
     "why": "«Не хотели опоздать» → *in order not to be late*.",
     "wrong": [
      {
       "a": [
        "We left home early in order to be late for the concert."
       ],
       "why": "Получилось «чтобы опоздать». Нужно *in order not to*."
      },
      {
       "a": [
        "We left home early in order not be late for the concert."
       ],
       "why": "После not нужно to: in order *not to* be late."
      },
      {
       "a": [
        "We left home early in order to not be late for the concert."
       ],
       "why": "not ставим перед to: in order *not to* be late."
      }
     ],
     "other": "Вы НЕ хотели опоздать — значит, in order not to + глагол.",
     "retry": {
      "src": "Lucy took a map. She didn't want to get lost.",
      "task": "Соедини с помощью in order.",
      "answers": [
       "Lucy took a map in order not to get lost."
      ],
      "why": "«Не хотела заблудиться» → *in order not to get lost*.",
      "wrong": [
       {
        "a": [
         "Lucy took a map in order to get lost."
        ],
        "why": "Получилось «чтобы заблудиться». Нужно *in order not to*."
       },
       {
        "a": [
         "Lucy took a map in order not get lost."
        ],
        "why": "После not нужно to: in order *not to* get lost."
       },
       {
        "a": [
         "Lucy took a map in order to not get lost."
        ],
        "why": "not ставим перед to: in order *not to* get lost."
       }
      ],
      "other": "Она НЕ хотела заблудиться — значит, in order not to + глагол."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Зачем они это сделали?",
   "hint": "Подбирай цель по смыслу. «Чтобы не…» — so as not to / in order not to.",
   "items": [
    {
     "pairs": [
      {
       "l": "I set two alarms",
       "r": "so as not to oversleep.",
       "why": "Два будильника — *чтобы не проспать*."
      },
      {
       "l": "We whispered",
       "r": "in order not to wake the baby.",
       "why": "Шептали — *чтобы не разбудить* малыша."
      },
      {
       "l": "He's saving his pocket money",
       "r": "to buy a new bike.",
       "why": "Копит деньги — *чтобы купить* велосипед."
      },
      {
       "l": "She went to the library",
       "r": "to borrow a book on stress.",
       "why": "В библиотеку — *чтобы взять* книгу."
      },
      {
       "l": "They arrived at the stadium early",
       "r": "so as to get good seats.",
       "why": "Пришли рано — *чтобы занять* хорошие места."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Jack wore a hat",
        "r": "so as not to get sunburnt.",
        "why": "Шляпа — *чтобы не обгореть*."
       },
       {
        "l": "Mia walked slowly on the ice",
        "r": "in order not to fall.",
        "why": "Шла медленно — *чтобы не упасть*."
       },
       {
        "l": "Dad went to the bakery",
        "r": "to buy fresh bread.",
        "why": "В булочную — *чтобы купить* хлеб."
       },
       {
        "l": "I phoned my teacher",
        "r": "to ask about the test.",
        "why": "Позвонил — *чтобы спросить* про контрольную."
       },
       {
        "l": "We booked tickets online",
        "r": "so as to save money.",
        "why": "Купили онлайн — *чтобы сэкономить*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "«Чтобы» — to, без for. После to — глагол в начальной форме. Если по смыслу «чтобы НЕ» — нужен not перед to.",
   "items": [
    {
     "s": "Emma went to the shop for buy some juice.",
     "bad": 5,
     "fix": [
      "to",
      "in order to",
      "so as to"
     ],
     "why": "«Чтобы» — *to* + глагол, а не for.",
     "wrong": [
      {
       "a": [
        "for to"
       ],
       "why": "for здесь лишний — просто *to* buy."
      }
     ],
     "retry": {
      "s": "Jack went to the library for find a book about exams.",
      "bad": 5,
      "fix": [
       "to",
       "in order to",
       "so as to"
      ],
      "why": "«Чтобы» — *to* + глагол, а не for.",
      "wrong": [
       {
        "a": [
         "for to"
        ],
        "why": "for здесь лишний — просто *to* find."
       }
      ]
     }
    },
    {
     "s": "Jack stayed at school after lessons to finished his project.",
     "bad": 7,
     "fix": [
      "finish"
     ],
     "why": "После to — глагол в начальной форме: to *finish*.",
     "wrong": [
      {
       "a": [
        "finishing",
        "finishes"
       ],
       "why": "После to глагол не меняется: to *finish*."
      }
     ],
     "retry": {
      "s": "Kate called her friend in order to asking for help.",
      "bad": 7,
      "fix": [
       "ask"
      ],
      "why": "После to — глагол в начальной форме: to *ask*.",
      "wrong": [
       {
        "a": [
         "asked",
         "asks"
        ],
        "why": "После to глагол не меняется: to *ask*."
       }
      ]
     }
    },
    {
     "s": "I wrote the date in my diary so as to forget it.",
     "bad": 9,
     "fix": [
      "not to"
     ],
     "opts": [
      "not to",
      "for not",
      "not"
     ],
     "why": "Записал, *чтобы не* забыть: so as *not to* forget.",
     "wrong": [
      {
       "a": [
        "for not"
       ],
       "why": "Так не говорят: «чтобы не» — so as *not to*."
      },
      {
       "a": [
        "not"
       ],
       "why": "После not нужно to: so as *not to* forget."
      }
     ],
     "pick": {
      "7": "so здесь на месте: ошибка в смысле — «чтобы забыть». Посмотри дальше.",
      "10": "forget — нужный глагол. Ошибка перед ним: «чтобы забыть» вместо «чтобы не забыть»."
     },
     "retry": {
      "s": "I put on a warm coat so as to catch a cold.",
      "bad": 8,
      "fix": [
       "not to"
      ],
      "opts": [
       "not to",
       "for not",
       "not"
      ],
      "why": "Надел пальто, *чтобы не* простудиться: so as *not to* catch a cold.",
      "wrong": [
       {
        "a": [
         "for not"
        ],
        "why": "Так не говорят: «чтобы не» — so as *not to*."
       },
       {
        "a": [
         "not"
        ],
        "why": "После not нужно to: so as *not to* catch."
       }
      ],
      "pick": {
       "6": "so здесь на месте: ошибка в смысле — «чтобы простудиться». Посмотри дальше.",
       "9": "catch — нужный глагол. Ошибка перед ним: «чтобы простудиться» вместо «чтобы не простудиться»."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Цель: to / in order to / so as to + глагол, без for. «Чтобы не» — so as not to / in order not to.",
   "items": [
    {
     "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "to revise",
       "why": "Верно: «чтобы позаниматься»."
      },
      {
       "t": "in order to revise",
       "why": "Верно: «чтобы позаниматься», официальнее."
      },
      {
       "t": "so as to revise",
       "why": "Верно: «чтобы позаниматься», официальнее."
      },
      {
       "t": "for to revise",
       "ok": true,
       "why": "Ошибка: «для того чтобы» — просто *to*, без for."
      }
     ],
     "why": "to / in order to / so as to + глагол — «чтобы»; for to не бывает.",
     "retry": {
      "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "to relax",
        "why": "Верно: «чтобы отдохнуть»."
       },
       {
        "t": "in order to relax",
        "why": "Верно: «чтобы отдохнуть», официальнее."
       },
       {
        "t": "for relax",
        "ok": true,
        "why": "Ошибка: «чтобы» — *to* relax, без for."
       },
       {
        "t": "so as to relax",
        "why": "Верно: «чтобы отдохнуть», официальнее."
       }
      ],
      "why": "to / in order to / so as to + глагол — «чтобы»; for + глагол так не говорят."
     }
    },
    {
     "q": "Три выражения значат «чтобы», одно — «чтобы не». Найди его.",
     "cards": [
      {
       "t": "to win",
       "why": "Подходит: «чтобы победить»."
      },
      {
       "t": "in order to win",
       "why": "Подходит: «чтобы победить»."
      },
      {
       "t": "so as not to lose",
       "ok": true,
       "why": "Лишнее: *so as not to* — «чтобы не» (проиграть)."
      },
      {
       "t": "so as to win",
       "why": "Подходит: «чтобы победить»."
      }
     ],
     "why": "to / in order to / so as to — «чтобы»; so as not to / in order not to — «чтобы не».",
     "retry": {
      "q": "Три выражения значат «чтобы», одно — «чтобы не». Найди его.",
      "cards": [
       {
        "t": "in order not to panic",
        "ok": true,
        "why": "Лишнее: *in order not to* — «чтобы не» (паниковать)."
       },
       {
        "t": "to calm down",
        "why": "Подходит: «чтобы успокоиться»."
       },
       {
        "t": "so as to relax",
        "why": "Подходит: «чтобы расслабиться»."
       },
       {
        "t": "in order to rest",
        "why": "Подходит: «чтобы отдохнуть»."
       }
      ],
      "why": "to / in order to / so as to — «чтобы»; so as not to / in order not to — «чтобы не»."
     }
    }
   ]
  }
 ]
};
