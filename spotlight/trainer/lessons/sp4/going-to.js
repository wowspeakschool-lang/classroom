/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-going-to",
 "grade": 4,
 "group": "7-9",
 "module": "Module 8 · Places to go",
 "topic": "be going to",
 "title": "I'm going to…",
 "video": "7+/Holidays+going to.mp4",
 "memo": {
  "rule": "*going to* — когда у нас уже есть *план*: «собираюсь», «буду». Перед going to обязательно {b:am}, {b:is} или {o:are}.",
  "table": {
   "head": [
    "Кто",
    "Полностью",
    "Коротко"
   ],
   "rows": [
    [
     "I",
     "I {b:am} going to swim.\nЯ собираюсь плавать.",
     "I{b:'m} going to swim."
    ],
    [
     "he / she / it",
     "She {b:is} going to swim.\nОна собирается плавать.",
     "She{b:'s} going to swim."
    ],
    [
     "we / you / they",
     "They {o:are} going to swim.\nОни собираются плавать.",
     "They{o:'re} going to swim."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I going to swim.",
    "good": "I'm going to swim.",
    "why": "Не забудь *am / is / are*."
   },
   {
    "bad": "He is going to swims.",
    "good": "He is going to swim.",
    "why": "После *going to* — глагол без -s."
   },
   {
    "bad": "They is going to swim.",
    "good": "They are going to swim.",
    "why": "They — их много: *are*."
   }
  ],
  "remember": "{b:am / is} / {o:are} + *going to* + глагол *как в словаре*: I'm going to {g:play}, Lulu is going to {g:swim}.",
  "note": "Про планы часто говорят: tonight — сегодня вечером · tomorrow — завтра · this summer — этим летом · next week — на следующей неделе.",
  "examples": [
   {
    "en": "I'm going to swim in the sea this summer.",
    "ru": "Этим летом я собираюсь плавать в море."
   },
   {
    "en": "Lulu is going to take a lot of photos.",
    "ru": "Лулу собирается сделать много фотографий."
   },
   {
    "en": "We're going to visit Grandma next week.",
    "ru": "На следующей неделе мы собираемся навестить бабушку."
   },
   {
    "en": "Larry and Lulu are going to build a sandcastle.",
    "ru": "Ларри и Лулу собираются построить замок из песка."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Am, is или are?",
   "say": "Кто что говорит? Разложи по столбикам.",
   "hint": "*I* — am. Один человек или зверёк (he, she, it) — is. Много (we, you, they) — are.",
   "items": [
    {
     "cols": [
      "{b:am} going to",
      "{b:is} going to",
      "{o:are} going to"
     ],
     "why": "I — *am*; один (he, she, it) — *is*; много, а ещё we, you, they — *are*.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — всегда *am*: I am going to…"
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "Лулу одна (*she*) — *is*: Lulu is going to…"
      },
      {
       "t": "Dad",
       "c": 1,
       "why": "Папа один (*he*) — *is*: Dad is going to…"
      },
      {
       "t": "my cat",
       "c": 1,
       "why": "Кошка одна (*it*) — *is*: my cat is going to…"
      },
      {
       "t": "we",
       "c": 2,
       "why": "С *we* — *are*: we are going to…"
      },
      {
       "t": "you",
       "c": 2,
       "why": "С *you* — *are*: you are going to…"
      },
      {
       "t": "Larry and Lulu",
       "c": 2,
       "why": "Ларри и Лулу — их двое (*they*) — *are*."
      },
      {
       "t": "my friends",
       "c": 2,
       "why": "Друзей много (*they*) — *are*: my friends are going to…"
      }
     ],
     "retry": {
      "cols": [
       "{b:am} going to",
       "{b:is} going to",
       "{o:are} going to"
      ],
      "why": "I — *am*; один (he, she, it) — *is*; много, а ещё we, you, they — *are*.",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "С *I* — всегда *am*: I am going to…"
       },
       {
        "t": "Grandma",
        "c": 1,
        "why": "Бабушка одна (*she*) — *is*: Grandma is going to…"
       },
       {
        "t": "Chuckles",
        "c": 1,
        "why": "Чаклз один (*he*) — *is*: Chuckles is going to…"
       },
       {
        "t": "she",
        "c": 1,
        "why": "С *she* — *is*: she is going to…"
       },
       {
        "t": "they",
        "c": 2,
        "why": "С *they* — *are*: they are going to…"
       },
       {
        "t": "Mum and Dad",
        "c": 2,
        "why": "Мама и папа — их двое (*they*) — *are*."
       },
       {
        "t": "the children",
        "c": 2,
        "why": "Детей много (*they*) — *are*: the children are going to…"
       },
       {
        "t": "we",
        "c": 2,
        "why": "С *we* — *are*: we are going to…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждое *am / is / are*: подходит ли оно к тому, кто собирается? И слово после *going to* — без -s.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "This summer Larry and Lulu are going to go to the sea. Lulu is going to swims every day. Larry are going to play beach volleyball. Mum is going to take photos.",
     "ok": [
      16,
      20
     ],
     "notes": {
      "5": "Ларри и Лулу — их двое: *are* стоит правильно.",
      "13": "Лулу одна: *is* стоит правильно.",
      "16": "После going to — без -s: going to *swim*.",
      "20": "Ларри один (*he*) — нужно *is*: Larry is going to play.",
      "30": "*going to take* — верно."
     },
     "why": "Один (he, she) — *is*, много — *are*. После *going to* — глагол как в словаре: swim, play.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "Next week Grandma is going to visit us. She are going to make a big cake. We are going to play games and Dad is going to cooks dinner.",
      "ok": [
       9,
       27
      ],
      "notes": {
       "3": "Бабушка одна: *is* стоит правильно.",
       "9": "*She* — одна, нужно *is*: She is going to make.",
       "17": "С *we* — *are*: стоит правильно.",
       "27": "После going to — без -s: going to *cook*."
      },
      "why": "Один (he, she) — *is*, много (we, they) — *are*. После *going to* — глагол как в словаре: make, cook."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Планы на лето",
   "say": "Выбери, что сказать в каждом пропуске.",
   "hint": "I — *am*, один — *is*, много — *are*. После *going to* — глагол как в словаре.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Скоро лето! Ларри и Лулу рассказывают друг другу о своих планах.",
     "lines": [
      {
       "who": 0,
       "t": "What are you going to do this summer, Lulu?"
      },
      {
       "who": 1,
       "t": "I ___ going to visit Grandma. She lives by the sea!",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "С *I* — *am*: I am going to visit."
        },
        {
         "t": "is",
         "why": "*is* — для одного: he, she. С *I* — *am*."
        },
        {
         "t": "are",
         "why": "*are* — для we, you, they. С *I* — *am*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Mum and Dad ___ going to take me to the mountains.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Мама и папа — их двое (*they*): *are* going to."
        },
        {
         "t": "is",
         "why": "*is* — для одного. Мама и папа — двое: *are*."
        },
        {
         "t": "am",
         "why": "*am* — только с I. Мама и папа — *are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! And what about Chuckles?"
      },
      {
       "who": 0,
       "t": "He ___ going to stay with Grandpa.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "*He* — один: *is* going to."
        },
        {
         "t": "are",
         "why": "*are* — для много. He — один: *is*."
        },
        {
         "t": "am",
         "why": "*am* — только с I. He — *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And I'm going to ___ a lot of photos!",
       "opts": [
        {
         "t": "take",
         "ok": true,
         "why": "После *going to* — глагол как в словаре: going to *take*."
        },
        {
         "t": "takes",
         "why": "После going to -s не ставим: going to *take*."
        },
        {
         "t": "taking",
         "why": "После going to — без -ing: going to *take*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Send them to me!"
      }
     ],
     "why": "I *am*, he/she *is*, we/you/they *are* + going to + глагол как в словаре.",
     "retry": {
      "names": [
       "Lulu",
       "Mum"
      ],
      "scene": "У бабушки в воскресенье день рождения. Лулу и мама строят планы.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, I ___ going to make a cake for Grandma!",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "С *I* — *am*: I am going to make."
         },
         {
          "t": "is",
          "why": "*is* — для одного: he, she. С *I* — *am*."
         },
         {
          "t": "are",
          "why": "*are* — для we, you, they. С *I* — *am*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good idea! Dad and I ___ going to help you.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Папа и я — нас двое (*we*): *are* going to."
         },
         {
          "t": "is",
          "why": "*is* — для одного. Папа и я — двое: *are*."
         },
         {
          "t": "am",
          "why": "*am* — только с одним I. Папа и я — *are*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! And Larry ___ going to buy some flowers.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Ларри один (*he*): *is* going to."
         },
         {
          "t": "are",
          "why": "*are* — для много. Ларри один: *is*."
         },
         {
          "t": "am",
          "why": "*am* — только с I. Ларри — *is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lovely! We're going to ___ Grandma on Sunday.",
        "opts": [
         {
          "t": "visit",
          "ok": true,
          "why": "После *going to* — глагол как в словаре: going to *visit*."
         },
         {
          "t": "visits",
          "why": "После going to -s не ставим: going to *visit*."
         },
         {
          "t": "visiting",
          "why": "После going to — без -ing: going to *visit*."
         }
        ]
       },
       {
        "who": 0,
        "t": "She's going to be so happy!"
       }
      ],
      "why": "I *am*, he/she *is*, we/you/they *are* + going to + глагол как в словаре."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*is* — для одного (he, she, it). *are* — для we, you, they и когда много.",
   "items": [
    {
     "q": "Кому подходит *is going to*? Одно слово лишнее.",
     "cards": [
      {
       "t": "Lulu",
       "why": "Лулу одна — *Lulu is going to*. Подходит."
      },
      {
       "t": "Dad",
       "why": "Папа один — *Dad is going to*. Подходит."
      },
      {
       "t": "Chuckles",
       "why": "Чаклз один — *Chuckles is going to*. Подходит."
      },
      {
       "t": "we",
       "ok": true,
       "why": "С *we* — *are*: we are going to. Здесь лишнее."
      }
     ],
     "why": "*is going to* — один: Lulu, Dad, Chuckles. С *we* — are.",
     "retry": {
      "q": "Кому подходит *are going to*? Одно слово лишнее.",
      "cards": [
       {
        "t": "we",
        "why": "С *we* — *are*: we are going to. Подходит."
       },
       {
        "t": "they",
        "why": "С *they* — *are*: they are going to. Подходит."
       },
       {
        "t": "Larry and Lulu",
        "why": "Ларри и Лулу — двое: *are going to*. Подходит."
       },
       {
        "t": "Grandma",
        "ok": true,
        "why": "Бабушка одна — *is*: Grandma is going to. Здесь лишнее."
       }
      ],
      "why": "*are going to* — we, they, много. Бабушка одна — is."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Кто + *am / is / are* + *going to* + действие как в словаре.",
   "items": [
    {
     "ru": "Мы собираемся навестить бабушку.",
     "words": [
      "We",
      "are",
      "going",
      "to",
      "visit",
      "Grandma"
     ],
     "extra": [
      "is"
     ],
     "answer": "We are going to visit Grandma.",
     "why": "С *we* — *are*: We are going to visit Grandma.",
     "wrong": [
      {
       "a": "We are going to Grandma visit",
       "why": "Сразу после going to — действие: going to *visit* Grandma."
      }
     ],
     "extraWhy": {
      "is": "*is* — для одного. С *we* — *are*."
     },
     "retry": {
      "ru": "Лулу собирается построить замок из песка.",
      "words": [
       "Lulu",
       "is",
       "going",
       "to",
       "build",
       "a",
       "sandcastle"
      ],
      "extra": [
       "are"
      ],
      "answer": "Lulu is going to build a sandcastle.",
      "why": "Лулу одна — *is*: Lulu is going to build a sandcastle.",
      "wrong": [
       {
        "a": "Lulu is going to a sandcastle build",
        "why": "Сразу после going to — действие: going to *build* a sandcastle."
       }
      ],
      "extraWhy": {
       "are": "*are* — для много. Лулу одна — *is*."
      }
     }
    },
    {
     "ru": "Папа собирается фотографировать.",
     "words": [
      "Dad",
      "is",
      "going",
      "to",
      "take",
      "photos"
     ],
     "extra": [
      "takes"
     ],
     "answer": "Dad is going to take photos.",
     "why": "После *going to* — глагол как в словаре: going to *take*.",
     "wrong": [
      {
       "a": "Dad going is to take photos",
       "why": "Сначала *is*, потом going to: Dad *is going to* take."
      }
     ],
     "extraWhy": {
      "takes": "После going to -s не ставим: going to *take*."
     },
     "retry": {
      "ru": "Ларри собирается плавать в море.",
      "words": [
       "Larry",
       "is",
       "going",
       "to",
       "swim",
       "in",
       "the",
       "sea"
      ],
      "extra": [
       "swims"
      ],
      "answer": "Larry is going to swim in the sea.",
      "why": "После *going to* — глагол как в словаре: going to *swim*.",
      "wrong": [
       {
        "a": "Larry going is to swim in the sea",
        "why": "Сначала *is*, потом going to: Larry *is going to* swim."
       }
      ],
      "extraWhy": {
       "swims": "После going to -s не ставим: going to *swim*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Есть ли *am / is / are*? Подходит ли оно? Нет ли -s после *going to*?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I am going to swim in the sea.",
       "ok": true,
       "why": "С I — *am*, после going to — swim. Всё верно.",
       "brief": "I *am* going to."
      },
      {
       "s": "Lulu is going to visits Grandma.",
       "ok": false,
       "why": "После going to — без -s: Lulu is going to *visit* Grandma.",
       "brief": "После going to — без -s."
      },
      {
       "s": "We're going to play in the park.",
       "ok": true,
       "why": "*We're* = we are. Всё верно.",
       "brief": "We're = we are."
      },
      {
       "s": "Dad going to take photos.",
       "ok": false,
       "why": "Пропало *is*: Dad *is* going to take photos.",
       "brief": "Нужно *is*."
      },
      {
       "s": "They is going to build a sandcastle.",
       "ok": false,
       "why": "They — много: They *are* going to build a sandcastle.",
       "brief": "They — *are*."
      },
      {
       "s": "Chuckles is going to eat a banana.",
       "ok": true,
       "why": "Чаклз один — *is*. Всё верно.",
       "brief": "Один — *is*."
      }
     ],
     "why": "I *am*, he/she/it *is*, we/you/they *are* + going to + глагол как в словаре.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Mum is going to make a cake.",
        "ok": true,
        "why": "Мама одна — *is*, после going to — make. Всё верно.",
        "brief": "Один — *is*."
       },
       {
        "s": "I going to visit Grandma.",
        "ok": false,
        "why": "Пропало *am*: I *am* (I'm) going to visit Grandma.",
        "brief": "Нужно *am*."
       },
       {
        "s": "Larry and Lulu are going to swim.",
        "ok": true,
        "why": "Их двое — *are*. Всё верно.",
        "brief": "Двое — *are*."
       },
       {
        "s": "She is going to plays tennis.",
        "ok": false,
        "why": "После going to — без -s: She is going to *play* tennis.",
        "brief": "После going to — без -s."
       },
       {
        "s": "We are going to go to the beach.",
        "ok": true,
        "why": "С we — *are*, после going to — go. Всё верно.",
        "brief": "We *are* going to."
       },
       {
        "s": "He are going to take photos.",
        "ok": false,
        "why": "He — один: He *is* going to take photos.",
        "brief": "He — *is*."
       }
      ],
      "why": "I *am*, he/she/it *is*, we/you/they *are* + going to + глагол как в словаре."
     }
    }
   ]
  }
 ]
};
