/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-be-going-to",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "be going to",
 "title": "be going to: планы и предсказания по признакам",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*am / is / are going to* + глагол — когда говоришь о том, что *уже собираешься* сделать (план), и когда *видишь признаки*, что что-то вот-вот случится.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "План,\nнамерение",
     "уже решил(а)\nзаранее",
     "I'm {b:going to} study IT at college.\nЯ собираюсь изучать IT в колледже."
    ],
    [
     "Предсказание\nпо признакам",
     "вижу или знаю\nфакты сейчас",
     "Look at those clouds! It's {b:going to} rain.\nПосмотри на тучи! Сейчас пойдёт дождь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма",
    "head": [
     "",
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "I",
      "{p:am} going to + V",
      "I{p:'m} going to apply.\nЯ собираюсь подать заявку."
     ],
     [
      "he / she / it",
      "{b:is} going to + V",
      "She{b:'s} going to be a vet.\nОна собирается стать ветеринаром."
     ],
     [
      "we / you / they",
      "{o:are} going to + V",
      "They{o:'re} going to win.\nОни сейчас выиграют."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I going to apply for the job.",
    "good": "I'm going to apply for the job.",
    "why": "Не забывай *am / is / are*."
   },
   {
    "bad": "She's going to studies law.",
    "good": "She's going to study law.",
    "why": "После going to — глагол без *-s*."
   },
   {
    "bad": "Look at the sky! It will rain.",
    "good": "Look at the sky! It's going to rain.",
    "why": "Видишь признаки — *going to*."
   }
  ],
  "remember": "Признаки видно прямо сейчас (тучи, кто-то падает, автобуса нет) — {b:going to}. План решён заранее — тоже {b:going to}.",
  "note": "После going to — глагол в начальной форме: going to *study*, going to *rain* (без -s, без -ing).",
  "examples": [
   {
    "en": "I'm going to work at a summer camp this year.",
    "ru": "Этим летом я собираюсь работать в летнем лагере."
   },
   {
    "en": "My parents are going to visit my school on Friday.",
    "ru": "В пятницу мои родители собираются прийти в школу."
   },
   {
    "en": "Look! That boy is going to fall off his bike.",
    "ru": "Смотри! Тот мальчик сейчас упадёт с велосипеда."
   },
   {
    "en": "It's 8.55 and the bus isn't here. We're going to be late.",
    "ru": "Уже 8:55, а автобуса нет. Мы опоздаем."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что сейчас случится?",
   "say": "Посмотри на признаки и подбери, что сейчас произойдёт.",
   "hint": "Видно, что вот-вот случится, — *is / are going to* + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "Look at those black clouds!",
       "r": "It's going to rain.",
       "why": "Тучи — признак дождя: *It's going to rain*."
      },
      {
       "l": "Tom is running too fast on the wet floor.",
       "r": "He's going to fall.",
       "why": "Бежит по мокрому полу — сейчас упадёт: *He's going to fall*."
      },
      {
       "l": "It's 8.55, and the school bus hasn't come.",
       "r": "We're going to be late.",
       "why": "Автобуса нет — опоздаем: *We're going to be late*."
      },
      {
       "l": "Ann has studied every day for a month.",
       "r": "She's going to pass the exam.",
       "why": "Мы знаем факт: она много занималась. Значит, *She's going to pass*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The baby is rubbing her eyes.",
        "r": "She's going to fall asleep.",
        "why": "Трёт глаза — сейчас уснёт: *She's going to fall asleep*."
       },
       {
        "l": "The glass is at the very edge of the table.",
        "r": "It's going to fall.",
        "why": "Стакан на краю — упадёт: *It's going to fall*."
       },
       {
        "l": "Ben's team is winning 5–0 with one minute left.",
        "r": "They're going to win the match.",
        "why": "5:0 за минуту до конца — *They're going to win*."
       },
       {
        "l": "That car is going much too fast!",
        "r": "It's going to crash.",
        "why": "Машина несётся — сейчас врежется: *It's going to crash*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "I *am*, he / she / it *is*, we / you / they *are* + going *to* + глагол.",
   "items": [
    {
     "q": "I've decided what to do next summer. ___ apply for a job at the zoo.",
     "opts": [
      {
       "t": "I'm going to",
       "ok": true,
       "why": "План, решённый заранее: *I'm going to apply*."
      },
      {
       "t": "I going to",
       "why": "Без am нельзя: *I'm going to*."
      },
      {
       "t": "I'm going",
       "why": "После going нужен to: *I'm going to apply*."
      }
     ],
     "retry": {
      "q": "Sue has made up her mind. ___ study medicine at university.",
      "opts": [
       {
        "t": "She's going to",
        "ok": true,
        "why": "План, решённый заранее: *She's going to study*."
       },
       {
        "t": "She going to",
        "why": "Без is нельзя: *She's going to*."
       },
       {
        "t": "She's going",
        "why": "После going нужен to: *She's going to study*."
       }
      ]
     }
    },
    {
     "q": "Look at the sky! It ___ snow.",
     "opts": [
      {
       "t": "is going to",
       "ok": true,
       "why": "Видно по небу — *it is going to snow*."
      },
      {
       "t": "going to",
       "why": "Без is нельзя: it *is* going to."
      },
      {
       "t": "are going to",
       "why": "С it — *is*: it is going to."
      }
     ],
     "retry": {
      "q": "Careful! Those books ___ fall off the shelf!",
      "opts": [
       {
        "t": "are going to",
        "ok": true,
        "why": "Книги вот-вот упадут: *those books are going to fall*."
       },
       {
        "t": "is going to",
        "why": "books — их много, значит *are*: are going to."
       },
       {
        "t": "going to",
        "why": "Без are нельзя: books *are* going to."
       }
      ]
     }
    },
    {
     "q": "My parents ___ buy me a new laptop for my birthday. They told me yesterday.",
     "opts": [
      {
       "t": "are going to",
       "ok": true,
       "why": "План родителей: *they are going to buy*."
      },
      {
       "t": "is going to",
       "why": "parents — их двое, значит *are*."
      },
      {
       "t": "are going",
       "why": "После going нужен to: *are going to buy*."
      }
     ],
     "retry": {
      "q": "Our teacher ___ give us a test on Friday. She told us today.",
      "opts": [
       {
        "t": "is going to",
        "ok": true,
        "why": "План учительницы: *she is going to give*."
       },
       {
        "t": "are going to",
        "why": "teacher — один человек, значит *is*."
       },
       {
        "t": "is going",
        "why": "После going нужен to: *is going to give*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "План или признаки?",
   "say": "Разложи фразы по столбикам.",
   "hint": "План — человек уже решил, что сделает. Предсказание по признакам — что-то видно или известно прямо сейчас (Look!, Watch out!).",
   "items": [
    {
     "cols": [
      "План",
      "Предсказание по признакам"
     ],
     "why": "going to — и для планов, и для предсказаний по тому, что видно сейчас.",
     "cards": [
      {
       "t": "I'm going to learn to drive next summer.",
       "c": 0,
       "why": "Человек уже решил — это план."
      },
      {
       "t": "Look at Jack! He's going to drop those plates.",
       "c": 1,
       "why": "Видно прямо сейчас — предсказание по признакам."
      },
      {
       "t": "We're going to visit a university open day on Saturday.",
       "c": 0,
       "why": "Решено заранее — план."
      },
      {
       "t": "Watch out! You're going to hit that tree!",
       "c": 1,
       "why": "Видно, что сейчас случится, — предсказание по признакам."
      },
      {
       "t": "Kate is going to work as a volunteer this summer.",
       "c": 0,
       "why": "Кейт уже решила — план."
      },
      {
       "t": "The sky is grey. It's going to snow.",
       "c": 1,
       "why": "Небо серое — признак снега."
      }
     ],
     "retry": {
      "cols": [
       "План",
       "Предсказание по признакам"
      ],
      "why": "going to — и для планов, и для предсказаний по тому, что видно сейчас.",
      "cards": [
       {
        "t": "My brother is going to become a firefighter.",
        "c": 0,
        "why": "Брат уже решил — это план, намерение."
       },
       {
        "t": "Look at the queue! We're going to wait for ages.",
        "c": 1,
        "why": "Очередь видно — предсказание по признакам."
       },
       {
        "t": "I'm going to start a part-time job next month.",
        "c": 0,
        "why": "Решено заранее — план."
       },
       {
        "t": "Oh no! The milk is going to boil over!",
        "c": 1,
        "why": "Видно, что сейчас случится, — предсказание по признакам."
       },
       {
        "t": "They're going to paint the classroom in the holidays.",
        "c": 0,
        "why": "Решено заранее — план."
       },
       {
        "t": "Mark hasn't studied at all. He's going to fail the test.",
        "c": 1,
        "why": "Мы знаем факт: он не занимался. Предсказание по признакам."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши am / is / are going to + глагол из скобок. Короткие формы ('m, 's, 're) тоже засчитаем.",
   "hint": "I *am*, he / she / it *is*, we / you / they *are* + going to + глагол без -s.",
   "items": [
    {
     "q": "I ___ (study) computer science at college. I decided last year.",
     "answers": [
      "am going to study",
      "'m going to study"
     ],
     "why": "План, решённый заранее: *am going to study*.",
     "wrong": [
      {
       "a": [
        "going to study"
       ],
       "why": "Без am нельзя: *am going to study*."
      },
      {
       "a": [
        "am going study"
       ],
       "why": "После going нужен to: *am going to study*."
      },
      {
       "a": [
        "am going to studies",
        "am going to studying"
       ],
       "why": "После going to — глагол без -s и без -ing: *study*."
      },
      {
       "a": [
        "will study"
       ],
       "why": "*will* — когда решаешь в момент речи. План решён заранее — *am going to study*."
      }
     ],
     "other": "Нужно am going to study.",
     "retry": {
      "q": "We ___ (have) a school party on Friday. It's all organised.",
      "answers": [
       "are going to have",
       "'re going to have"
      ],
      "why": "План, решённый заранее: *are going to have*.",
      "wrong": [
       {
        "a": [
         "going to have"
        ],
        "why": "Без are нельзя: *are going to have*."
       },
       {
        "a": [
         "is going to have"
        ],
        "why": "С we — *are*: are going to have."
       },
       {
        "a": [
         "are going to has",
         "are going to having"
        ],
        "why": "После going to — начальная форма: *have*."
       },
       {
        "a": [
         "will have"
        ],
        "why": "*will* — когда решаешь в момент речи. Здесь всё решено заранее: *are going to have*."
       }
      ],
      "other": "Нужно are going to have."
     }
    },
    {
     "q": "Look at that man on the ladder! He ___ (fall)!",
     "answers": [
      "is going to fall",
      "'s going to fall"
     ],
     "why": "Видно, что сейчас случится: *is going to fall*.",
     "wrong": [
      {
       "a": [
        "going to fall"
       ],
       "why": "Без is нельзя: *is going to fall*."
      },
      {
       "a": [
        "are going to fall"
       ],
       "why": "С he — *is*: is going to fall."
      },
      {
       "a": [
        "will fall"
       ],
       "why": "Признаки видно прямо сейчас — *is going to fall*."
      },
      {
       "a": [
        "falls",
        "is falling"
       ],
       "why": "Он ещё не падает, но вот-вот упадёт: *is going to fall*."
      }
     ],
     "other": "Нужно is going to fall.",
     "retry": {
      "q": "Look at the time! We ___ (miss) the train!",
      "answers": [
       "are going to miss",
       "'re going to miss"
      ],
      "why": "Видно по часам: *are going to miss*.",
      "wrong": [
       {
        "a": [
         "going to miss"
        ],
        "why": "Без are нельзя: *are going to miss*."
       },
       {
        "a": [
         "is going to miss"
        ],
        "why": "С we — *are*: are going to miss."
       },
       {
        "a": [
         "will miss"
        ],
        "why": "Признаки видно прямо сейчас (часы) — *are going to miss*."
       },
       {
        "a": [
         "miss",
         "are missing"
        ],
        "why": "Поезд ещё не ушёл, но мы вот-вот опоздаем: *are going to miss*."
       }
      ],
      "other": "Нужно are going to miss."
     }
    },
    {
     "q": "Emma ___ (become) a vet. She has already chosen her university.",
     "answers": [
      "is going to become",
      "'s going to become"
     ],
     "why": "Намерение, решённое заранее: *is going to become*.",
     "wrong": [
      {
       "a": [
        "are going to become"
       ],
       "why": "Emma — один человек, значит *is*."
      },
      {
       "a": [
        "going to become"
       ],
       "why": "Без is нельзя: *is going to become*."
      },
      {
       "a": [
        "is going to becomes",
        "is going to becoming"
       ],
       "why": "После going to — начальная форма: *become*."
      }
     ],
     "other": "Нужно is going to become.",
     "retry": {
      "q": "My cousins ___ (move) to Canada. They have already sold their house.",
      "answers": [
       "are going to move",
       "'re going to move"
      ],
      "why": "План, решённый заранее: *are going to move*.",
      "wrong": [
       {
        "a": [
         "is going to move"
        ],
        "why": "cousins — их несколько, значит *are*."
       },
       {
        "a": [
         "going to move"
        ],
        "why": "Без are нельзя: *are going to move*."
       },
       {
        "a": [
         "are going to moves",
         "are going to moving"
        ],
        "why": "После going to — начальная форма: *move*."
       }
      ],
      "other": "Нужно are going to move."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на лето",
   "hint": "I'm / he's / she's / it's / we're / they're + going to + глагол.",
   "items": [
    {
     "names": [
      "Jake",
      "Lily"
     ],
     "scene": "Последний день учебного года. Джейк и Лили говорят о планах на лето.",
     "lines": [
      {
       "who": 1,
       "t": "So, what are your plans for the summer, Jake?"
      },
      {
       "who": 0,
       "t": "___ work at my uncle's café. I've already said yes.",
       "opts": [
        {
         "t": "I'm going to",
         "ok": true,
         "why": "План: *I'm going to work…*"
        },
        {
         "t": "I going to",
         "why": "Без am нельзя: *I'm going to*."
        },
        {
         "t": "I'm going",
         "why": "После going нужен to: *I'm going to work*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! My sister and I ___ do a Spanish course.",
       "opts": [
        {
         "t": "are going to",
         "ok": true,
         "why": "My sister and I = we, значит *are going to*."
        },
        {
         "t": "is going to",
         "why": "Двое (my sister and I) — *are*, а не is."
        },
        {
         "t": "am going to",
         "why": "am — только с I. А тут двое: *are going to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. Oh, look at the sky! ___ rain.",
       "opts": [
        {
         "t": "It's going to",
         "ok": true,
         "why": "Признак — небо: *It's going to rain*."
        },
        {
         "t": "It going to",
         "why": "Без is нельзя: *It's going to*."
        },
        {
         "t": "It's going",
         "why": "После going нужен to: *It's going to rain*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And I haven't got an umbrella! ___ get wet!",
       "opts": [
        {
         "t": "I'm going to",
         "ok": true,
         "why": "Признаки видно: *I'm going to get wet*."
        },
        {
         "t": "I'm going",
         "why": "После going нужен to: *I'm going to get*."
        },
        {
         "t": "I'm go to",
         "why": "Нужно *going*: I'm going to get wet."
        }
       ]
      }
     ],
     "why": "Планы: I'm going to work, are going to do. Признаки: It's going to rain, I'm going to get wet.",
     "retry": {
      "names": [
       "Mia",
       "Dad"
      ],
      "scene": "Мия рассказывает папе, что решила насчёт будущей профессии.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, I've made a decision. ___ be an architect!",
        "opts": [
         {
          "t": "I'm going to",
          "ok": true,
          "why": "Намерение: *I'm going to be…*"
         },
         {
          "t": "I going to",
          "why": "Без am нельзя: *I'm going to*."
         },
         {
          "t": "I'm going",
          "why": "После going нужен to: *I'm going to be*."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's great! So you ___ study maths and art?",
        "opts": [
         {
          "t": "are going to",
          "ok": true,
          "why": "С you — *are going to*."
         },
         {
          "t": "is going to",
          "why": "С you — *are*, а не is."
         },
         {
          "t": "going to",
          "why": "Без are нельзя: you *are* going to."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes. Mr Brown ___ help me prepare for the exams.",
        "opts": [
         {
          "t": "is going to",
          "ok": true,
          "why": "Mr Brown — один человек: *is going to*."
         },
         {
          "t": "are going to",
          "why": "Mr Brown — один человек, значит *is*."
         },
         {
          "t": "is going",
          "why": "После going нужен to: *is going to help*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Watch out, Mia! Your glass! ___ fall off the table!",
        "opts": [
         {
          "t": "It's going to",
          "ok": true,
          "why": "Стакан на краю — признак: *It's going to fall*."
         },
         {
          "t": "It's going",
          "why": "После going нужен to: *It's going to fall*."
         },
         {
          "t": "They're going to",
          "why": "Стакан один — *it*: It's going to fall."
         }
        ]
       }
      ],
      "why": "Планы: I'm going to be, are going to study, is going to help. Признаки: It's going to fall."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "План — решено заранее. Предсказание по признакам — видно прямо сейчас (Look!, Look out!).",
   "items": [
    {
     "q": "Четыре фразы — планы, одна — предсказание по признакам. Найди её.",
     "cards": [
      {
       "t": "I'm going to take a gap year.",
       "why": "План: человек уже решил."
      },
      {
       "t": "We're going to visit Oxford in May.",
       "why": "План: поездка решена заранее."
      },
      {
       "t": "She's going to study economics.",
       "why": "План, намерение."
      },
      {
       "t": "Look out! That vase is going to fall!",
       "ok": true,
       "why": "Это предсказание по признакам: видно, что ваза вот-вот упадёт. Остальные — планы."
      },
      {
       "t": "They're going to open a new sports centre here.",
       "why": "План: решение уже принято."
      }
     ],
     "why": "going to: планы (уже решили) и предсказания по признакам (видно сейчас).",
     "retry": {
      "q": "Четыре фразы — планы, одна — предсказание по признакам. Найди её.",
      "cards": [
       {
        "t": "Our team is going to practise every day.",
        "why": "План: команда уже решила."
       },
       {
        "t": "I'm going to apply for the job.",
        "why": "План, намерение."
       },
       {
        "t": "Look at Tom! He's going to drop the plates!",
        "ok": true,
        "why": "Это предсказание по признакам: видно, что Том сейчас уронит тарелки. Остальные — планы."
       },
       {
        "t": "Dad's going to paint my room.",
        "why": "План: папа уже решил."
       },
       {
        "t": "We're going to have a picnic on Sunday.",
        "why": "План: пикник решён заранее."
       }
      ],
      "why": "going to: планы (уже решили) и предсказания по признакам (видно сейчас)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с going to",
   "say": "Перепиши так, как сказано в задании.",
   "hint": "Кто + *am / is / are going to* + глагол без -s.",
   "items": [
    {
     "src": "I plan to apply for a job at the library.",
     "task": "Скажи о плане с *going to*.",
     "answers": [
      "I'm going to apply for a job at the library.",
      "I am going to apply for a job at the library."
     ],
     "why": "План: *I'm going to apply…*",
     "wrong": [
      {
       "a": [
        "I going to apply for a job at the library."
       ],
       "why": "Без am нельзя: *I'm going to apply*."
      },
      {
       "a": [
        "I'm going to applying for a job at the library.",
        "I'm going to applies for a job at the library."
       ],
       "why": "После going to — начальная форма: *apply*."
      },
      {
       "a": [
        "I'm going apply for a job at the library."
       ],
       "why": "После going нужен to: *going to apply*."
      }
     ],
     "other": "Схема: I'm going to apply for a job at the library.",
     "retry": {
      "src": "My sister plans to learn Chinese.",
      "task": "Скажи о плане с *going to*.",
      "answers": [
       "My sister is going to learn Chinese.",
       "My sister's going to learn Chinese."
      ],
      "why": "План: *My sister is going to learn…*",
      "wrong": [
       {
        "a": [
         "My sister are going to learn Chinese."
        ],
        "why": "sister — один человек, значит *is*."
       },
       {
        "a": [
         "My sister going to learn Chinese."
        ],
        "why": "Без is нельзя: *is going to learn*."
       },
       {
        "a": [
         "My sister is going to learns Chinese.",
         "My sister is going to learning Chinese."
        ],
        "why": "После going to — начальная форма: *learn*."
       }
      ],
      "other": "Схема: My sister is going to learn Chinese."
     }
    },
    {
     "src": "There are dark clouds in the sky. (rain)",
     "task": "Скажи, что сейчас будет: начни с *It…*",
     "answers": [
      "It's going to rain.",
      "It is going to rain."
     ],
     "why": "Признаки видно: *It's going to rain*.",
     "wrong": [
      {
       "a": [
        "It going to rain."
       ],
       "why": "Без is нельзя: *It's going to rain*."
      },
      {
       "a": [
        "It's going to rains.",
        "It's going to raining."
       ],
       "why": "После going to — начальная форма: *rain*."
      },
      {
       "a": [
        "It will rain."
       ],
       "why": "Тучи видно прямо сейчас — это признак. Тогда говорят *It's going to rain*."
      }
     ],
     "other": "Схема: It's going to rain.",
     "retry": {
      "src": "The boy is climbing too high in the tree. (fall)",
      "task": "Скажи, что сейчас будет: начни с *He…*",
      "answers": [
       "He's going to fall.",
       "He is going to fall."
      ],
      "why": "Признаки видно: *He's going to fall*.",
      "wrong": [
       {
        "a": [
         "He going to fall."
        ],
        "why": "Без is нельзя: *He's going to fall*."
       },
       {
        "a": [
         "He's going to falls.",
         "He's going to falling."
        ],
        "why": "После going to — начальная форма: *fall*."
       },
       {
        "a": [
         "He will fall."
        ],
        "why": "Мы видим, как он лезет всё выше, — это признак. Тогда говорят *He's going to fall*."
       }
      ],
      "other": "Схема: He's going to fall."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что собираются сделать?",
   "hint": "Найди *going to* и отметь глагол сразу после to.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после going to.",
     "text": "Sam: I'm going to study law. My parents are going to help me. Look at the clouds! It's going to rain.",
     "ok": [
      4,
      11,
      20
     ],
     "notes": {
      "2": "going — часть going to. Отметить нужно глагол после to.",
      "9": "going — часть going to. Отметить нужно глагол после to.",
      "18": "going — часть going to. Отметить нужно глагол после to.",
      "8": "are — часть are going to, это не тот глагол.",
      "13": "Look — без going to: «Посмотри!»",
      "4": "study — план Сэма.",
      "11": "help — план родителей.",
      "20": "rain — предсказание по тучам."
     },
     "why": "После going to — глагол в начальной форме: going to *study*, going to *help*, going to *rain*.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после going to.",
      "text": "Ella: We're going to visit a college on Monday. I'm going to ask about the courses. Oh no, look at the time! We're going to miss the bus.",
      "ok": [
       4,
       12,
       25
      ],
      "notes": {
       "2": "going — часть going to. Отметить нужно глагол после to.",
       "10": "going — часть going to. Отметить нужно глагол после to.",
       "23": "going — часть going to. Отметить нужно глагол после to.",
       "18": "look — без going to: «посмотри!»",
       "4": "visit — план.",
       "12": "ask — план.",
       "25": "miss — предсказание: видно по часам."
      },
      "why": "После going to — глагол в начальной форме: going to *visit*, going to *ask*, going to *miss*."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь am / is / are (кто?) и глагол после going to — без -s и без -ing.",
   "items": [
    {
     "s": "My brother are going to start university in September.",
     "bad": 2,
     "fix": [
      "is"
     ],
     "why": "brother — один человек: *is* going to.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "am — только с I. С brother — *is*."
      }
     ],
     "pick": {
      "3": "*going* на месте — ошибка в слове перед ним.",
      "5": "*start* на месте: после going to — начальная форма."
     },
     "retry": {
      "s": "My friends is going to have a party.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "friends — их много: *are* going to.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "am — только с I. С friends — *are*."
       }
      ],
      "pick": {
       "3": "*going* на месте — ошибка в слове перед ним.",
       "5": "*have* на месте: после going to — начальная форма."
      }
     }
    },
    {
     "s": "Look! The cat is going to jumps on the table.",
     "bad": 6,
     "fix": [
      "jump"
     ],
     "why": "После going to — начальная форма: going to *jump*.",
     "wrong": [
      {
       "a": [
        "jumping",
        "jumped"
       ],
       "why": "После going to — начальная форма: *jump*."
      }
     ],
     "pick": {
      "3": "*is* на месте: the cat — is.",
      "4": "*going* на месте — ошибка в глаголе после to."
     },
     "retry": {
      "s": "We're going to visiting the science museum on Friday.",
      "bad": 3,
      "fix": [
       "visit"
      ],
      "why": "После going to — начальная форма: going to *visit*.",
      "wrong": [
       {
        "a": [
         "visits",
         "visited"
        ],
        "why": "После going to — начальная форма: *visit*."
       }
      ],
      "pick": {
       "0": "*We're* на месте: we — are.",
       "1": "*going* на месте — ошибка в глаголе после to."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + am / is / are + going to + глагол.",
   "items": [
    {
     "ru": "Я собираюсь стать журналистом.",
     "words": [
      "I'm",
      "going",
      "to",
      "become",
      "a",
      "journalist"
     ],
     "extra": [
      "will"
     ],
     "answer": "I'm going to become a journalist.",
     "why": "Намерение: *I'm going to become…*",
     "extraWhy": {
      "will": "will здесь лишнее: going to уже говорит о будущем."
     },
     "wrong": [
      {
       "a": "I'm going become to a journalist.",
       "why": "Сначала going to, потом глагол: *going to become*."
      }
     ],
     "other": "Схема: I'm going to become a journalist.",
     "retry": {
      "ru": "Мы собираемся пойти на ярмарку профессий.",
      "words": [
       "we're",
       "going",
       "to",
       "visit",
       "the",
       "careers",
       "fair"
      ],
      "extra": [
       "will"
      ],
      "answer": "We're going to visit the careers fair.",
      "why": "План: *We're going to visit…*",
      "extraWhy": {
       "will": "will здесь лишнее: going to уже говорит о будущем."
      },
      "wrong": [
       {
        "a": "We're going visit to the careers fair.",
        "why": "Сначала going to, потом глагол: *going to visit*."
       }
      ],
      "other": "Схема: We're going to visit the careers fair."
     }
    },
    {
     "ru": "Осторожно, ты сейчас уронишь телефон!",
     "words": [
      "careful,",
      "you're",
      "going",
      "to",
      "drop",
      "your",
      "phone"
     ],
     "extra": [
      "drops"
     ],
     "answer": "Careful, you're going to drop your phone!",
     "why": "Признаки видно: *you're going to drop…*",
     "extraWhy": {
      "drops": "После going to -s не ставят: going to *drop*."
     },
     "wrong": [
      {
       "a": "Careful, you're going to your phone drop!",
       "why": "Глагол сразу после going to: *going to drop your phone*."
      }
     ],
     "other": "Начни с Careful, потом you're going to…",
     "retry": {
      "ru": "Смотри, сейчас пойдёт снег.",
      "words": [
       "look,",
       "it's",
       "going",
       "to",
       "snow"
      ],
      "extra": [
       "snows"
      ],
      "answer": "Look, it's going to snow.",
      "why": "Признаки видно: *it's going to snow*.",
      "extraWhy": {
       "snows": "После going to -s не ставят: going to *snow*."
      },
      "wrong": [
       {
        "a": "Look, going to it's snow.",
        "why": "Сначала it's, потом going to + глагол: *it's going to snow*."
       }
      ],
      "other": "Начни с Look, потом it's going to…"
     }
    }
   ]
  }
 ]
};
