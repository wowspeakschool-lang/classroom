/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-present-simple-negative",
 "grade": 4,
 "group": "7-9",
 "module": "Module 2 · A working day",
 "topic": "Present Simple",
 "title": "I don't work, he doesn't work",
 "video": "7+/Free time+like -ing.mp4",
 "memo": {
  "rule": "Хотим сказать «*не* делаю» — ставим {r:don't} или {r:doesn't} перед словом-действием.",
  "table": {
   "head": [
    "",
    "{g:Да}",
    "{r:Нет}"
   ],
   "rows": [
    [
     "*I, you,*\n*we, they*",
     "I work on Sunday.\nЯ работаю в воскресенье.",
     "I {r:don't} work on Sunday.\nЯ не работаю в воскресенье."
    ],
    [
     "{b:he, she, it}",
     "He work{o:s} on Sunday.\nОн работает в воскресенье.",
     "He {r:doesn't} work on Sunday.\nОн не работает в воскресенье."
    ]
   ]
  },
  "tables": [
   {
    "title": "Коротко и полностью",
    "head": [
     "Коротко",
     "Полностью"
    ],
    "rows": [
     [
      "{r:don't}",
      "{r:do not}"
     ],
     [
      "{r:doesn't}",
      "{r:does not}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mum don't work on Saturday.",
    "good": "Mum doesn't work on Saturday.",
    "why": "Мама — она (*she*): *doesn't*."
   },
   {
    "bad": "Dad doesn't cooks.",
    "good": "Dad doesn't cook.",
    "why": "После *doesn't* буква -s не нужна."
   },
   {
    "bad": "I not get up early.",
    "good": "I don't get up early.",
    "why": "Одного not мало — нужно *don't*."
   }
  ],
  "remember": "Про одного — {r:doesn't} work. Буква -s ушла в doe{o:s}n't, поэтому у *work* её нет!",
  "examples": [
   {
    "en": "Dad doesn't work on Sunday.",
    "ru": "Папа не работает в воскресенье."
   },
   {
    "en": "We don't get up early on Sunday.",
    "ru": "Мы не встаём рано в воскресенье."
   },
   {
    "en": "The vet doesn't work at a hospital.",
    "ru": "Ветеринар не работает в больнице."
   },
   {
    "en": "My parents don't cook in the morning.",
    "ru": "Мои родители не готовят утром."
   },
   {
    "en": "Lulu does not play football.",
    "ru": "Лулу не играет в футбол."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английское предложение с переводом.",
   "hint": "*don't* и *doesn't* — это «не». Смотри, *кто* делает: I, we, they или он, она.",
   "items": [
    {
     "pairs": [
      {
       "l": "Dad works at a café.",
       "r": "Папа работает в кафе.",
       "why": "*works* без don't / doesn't — работает."
      },
      {
       "l": "Dad doesn't work at a café.",
       "r": "Папа не работает в кафе.",
       "why": "*doesn't work* — не работает."
      },
      {
       "l": "I don't work at a café.",
       "r": "Я не работаю в кафе.",
       "why": "*I don't work* — я не работаю."
      },
      {
       "l": "We work at a café.",
       "r": "Мы работаем в кафе.",
       "why": "*We work* — мы работаем."
      },
      {
       "l": "We don't work at a café.",
       "r": "Мы не работаем в кафе.",
       "why": "*We don't work* — мы не работаем."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Lulu helps Grandma.",
        "r": "Лулу помогает бабушке.",
        "why": "*helps* без don't / doesn't — помогает."
       },
       {
        "l": "Lulu doesn't help Grandma.",
        "r": "Лулу не помогает бабушке.",
        "why": "*doesn't help* — не помогает."
       },
       {
        "l": "I don't help Grandma.",
        "r": "Я не помогаю бабушке.",
        "why": "*I don't help* — я не помогаю."
       },
       {
        "l": "They help Grandma.",
        "r": "Они помогают бабушке.",
        "why": "*They help* — они помогают."
       },
       {
        "l": "They don't help Grandma.",
        "r": "Они не помогают бабушке.",
        "why": "*They don't help* — они не помогают."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ура, воскресенье!",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про одного (he, she) — *doesn't*. С I, we, they — *don't*. После них — слово-действие без -s.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Воскресное утро. Ларри и Лулу радуются выходному.",
     "lines": [
      {
       "who": 0,
       "t": "It's Sunday! Dad ___ work on Sunday.",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Папа — он (*he*), поэтому *doesn't*: Dad doesn't work."
        },
        {
         "t": "don't",
         "why": "*don't* — для I, we, they. Про папу (he) — *doesn't*: Dad doesn't work."
        }
       ]
      },
      {
       "who": 1,
       "t": "And we ___ get up early!",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "*We* — мы, поэтому *don't*: we don't get up early."
        },
        {
         "t": "doesn't",
         "why": "*doesn't* — для he и she. С *we* — *don't*: we don't get up early."
        }
       ]
      },
      {
       "who": 0,
       "t": "Grandpa doesn't ___ on the farm on Sunday.",
       "opts": [
        {
         "t": "work",
         "ok": true,
         "why": "После *doesn't* — просто *work*, без -s."
        },
        {
         "t": "works",
         "why": "После *doesn't* буква -s не нужна: Grandpa doesn't work."
        }
       ]
      },
      {
       "who": 1,
       "t": "And Mum ___ cook on Sunday. We eat pizza! Yummy!",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Мама — она (*she*), поэтому *doesn't*: Mum doesn't cook."
        },
        {
         "t": "don't",
         "why": "*don't* — для I, we, they. Про маму (she) — *doesn't*: Mum doesn't cook."
        },
        {
         "t": "isn't",
         "why": "*isn't* — «не» от is: Mum isn't sad — «Мама не грустная». А «не готовит» — *doesn't cook*."
        }
       ]
      }
     ],
     "why": "He, she — *doesn't*. I, we, they — *don't*. После них — слово-действие без -s: doesn't work.",
     "retry": {
      "names": [
       "Mum",
       "Lulu"
      ],
      "scene": "Мама и Лулу проходят мимо кафе. В понедельник оно закрыто.",
      "lines": [
       {
        "who": 0,
        "t": "The café is closed on Monday. The waiters ___ work on Monday.",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "Официантов несколько (*they*), поэтому *don't*."
         },
         {
          "t": "doesn't",
          "why": "*doesn't* — для he и she. Официантов несколько (they) — *don't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the cook ___ cook on Monday!",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Повар один (*he*), поэтому *doesn't*: the cook doesn't cook."
         },
         {
          "t": "don't",
          "why": "*don't* — для I, we, they. Повар один (he) — *doesn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes. And I ___ work on Saturday.",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "С *I* — *don't*: I don't work on Saturday."
         },
         {
          "t": "doesn't",
          "why": "*doesn't* — для he и she. С *I* — *don't*."
         },
         {
          "t": "not",
          "why": "Одного *not* мало. Нужно *don't*: I don't work on Saturday."
         }
        ]
       },
       {
        "who": 1,
        "t": "Dad doesn't ___ on Saturday. Hooray!",
        "opts": [
         {
          "t": "work",
          "ok": true,
          "why": "После *doesn't* — просто *work*, без -s."
         },
         {
          "t": "works",
          "why": "После *doesn't* буква -s не нужна: Dad doesn't work."
         }
        ]
       }
      ],
      "why": "He, she — *doesn't*. I, we, they — *don't*. После них — слово-действие без -s: doesn't work."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неправильное слово, а потом выбери, каким оно должно быть.",
   "hint": "Про одного (he, she) — *doesn't*, с I, we, they — *don't*. После них — слово-действие без -s.",
   "items": [
    {
     "s": "Mum don't work on Sunday.",
     "bad": 1,
     "fix": [
      "doesn't"
     ],
     "opts": [
      "doesn't",
      "isn't"
     ],
     "why": "Мама — она (*she*), нужно *doesn't*: Mum doesn't work on Sunday.",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "*isn't* — «не» от is: Mum isn't sad. А «не работает» — *doesn't work*."
      }
     ],
     "retry": {
      "s": "Grandpa don't cook.",
      "bad": 1,
      "fix": [
       "doesn't"
      ],
      "opts": [
       "doesn't",
       "aren't"
      ],
      "why": "Дедушка — он (*he*), нужно *doesn't*: Grandpa doesn't cook.",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "*aren't* — «не» от are, и оно для многих. «Не готовит» — *doesn't cook*."
       }
      ]
     }
    },
    {
     "s": "Larry doesn't plays football on Monday.",
     "bad": 2,
     "fix": [
      "play"
     ],
     "opts": [
      "play",
      "playing"
     ],
     "why": "После *doesn't* — просто *play*, без -s: Larry doesn't play football.",
     "wrong": [
      {
       "a": [
        "playing"
       ],
       "why": "После *doesn't* — просто *play*, без -ing: Larry doesn't play football."
      }
     ],
     "retry": {
      "s": "Lulu doesn't reads books in the morning.",
      "bad": 2,
      "fix": [
       "read"
      ],
      "opts": [
       "read",
       "reading"
      ],
      "why": "После *doesn't* — просто *read*, без -s: Lulu doesn't read books.",
      "wrong": [
       {
        "a": [
         "reading"
        ],
        "why": "После *doesn't* — просто *read*, без -ing: Lulu doesn't read books."
       }
      ]
     }
    },
    {
     "s": "We doesn't get up early on Sunday.",
     "bad": 1,
     "fix": [
      "don't"
     ],
     "opts": [
      "don't",
      "not"
     ],
     "why": "*We* — мы, нужно *don't*: We don't get up early on Sunday.",
     "wrong": [
      {
       "a": [
        "not"
       ],
       "why": "Одного *not* мало: нужно *don't* — We don't get up early."
      }
     ],
     "retry": {
      "s": "They doesn't work at a hospital.",
      "bad": 1,
      "fix": [
       "don't"
      ],
      "opts": [
       "don't",
       "not"
      ],
      "why": "*They* — они, нужно *don't*: They don't work at a hospital.",
      "wrong": [
       {
        "a": [
         "not"
        ],
        "why": "Одного *not* мало: нужно *don't* — They don't work at a hospital."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Кто лишний?",
   "say": "Все, кроме одного, подходят к одному и тому же слову. Найди лишнего!",
   "hint": "*doesn't* — про одного: он, она (he, she). *don't* — с I, you, we, they и про двоих.",
   "items": [
    {
     "q": "Кто лишний? Все они — *doesn't work*, кроме одного.",
     "cards": [
      {
       "t": "Mum",
       "why": "Подходит: мама — она (*she*): Mum doesn't work."
      },
      {
       "t": "the vet",
       "why": "Подходит: ветеринар один (*he* или *she*): the vet doesn't work."
      },
      {
       "t": "my brother",
       "why": "Подходит: брат — он (*he*): my brother doesn't work."
      },
      {
       "t": "my parents",
       "ok": true,
       "why": "Родители — их двое (*they*), поэтому *don't*: my parents don't work."
      },
      {
       "t": "he",
       "why": "Подходит: *he* — он: he doesn't work."
      }
     ],
     "why": "Про одного (he, she) — *doesn't*. Про двоих и больше (they) — *don't*.",
     "retry": {
      "q": "Кто лишний? Все они — *don't cook*, кроме одного.",
      "cards": [
       {
        "t": "I",
        "why": "Подходит: I don't cook."
       },
       {
        "t": "we",
        "why": "Подходит: we don't cook."
       },
       {
        "t": "Larry and Lulu",
        "why": "Подходит: их двое (*they*): Larry and Lulu don't cook."
       },
       {
        "t": "you",
        "why": "Подходит: you don't cook."
       },
       {
        "t": "Grandma",
        "ok": true,
        "why": "Бабушка — она (*she*), поэтому *doesn't*: Grandma doesn't cook."
       }
      ],
      "why": "I, you, we, they и про двоих — *don't*. Про одного (he, she) — *doesn't*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Про одного — *doesn't*, с I, we, they — *don't*. После них — слово-действие без -s.",
   "items": [
    {
     "ru": "Папа не работает в воскресенье.",
     "words": [
      "Dad",
      "doesn't",
      "work",
      "on",
      "Sunday"
     ],
     "extra": [
      "works"
     ],
     "answer": "Dad doesn't work on Sunday.",
     "alt": [
      "On Sunday Dad doesn't work."
     ],
     "why": "Папа — он, поэтому *doesn't*. После doesn't — просто *work*.",
     "wrong": [
      {
       "a": "doesn't Dad work on Sunday",
       "why": "Так получился вопрос. А нужно просто сказать: Dad doesn't work on Sunday."
      }
     ],
     "extraWhy": {
      "works": "После *doesn't* буква -s не нужна: Dad doesn't work."
     },
     "retry": {
      "ru": "Бабушка не готовит утром.",
      "words": [
       "Grandma",
       "doesn't",
       "cook",
       "in",
       "the",
       "morning"
      ],
      "extra": [
       "cooks"
      ],
      "answer": "Grandma doesn't cook in the morning.",
      "alt": [
       "In the morning Grandma doesn't cook."
      ],
      "why": "Бабушка — она, поэтому *doesn't*. После doesn't — просто *cook*.",
      "wrong": [
       {
        "a": "doesn't Grandma cook in the morning",
        "why": "Так получился вопрос. А нужно просто сказать: Grandma doesn't cook in the morning."
       }
      ],
      "extraWhy": {
       "cooks": "После *doesn't* буква -s не нужна: Grandma doesn't cook."
      }
     }
    },
    {
     "ru": "Мы не встаём рано.",
     "words": [
      "We",
      "don't",
      "get",
      "up",
      "early"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "We don't get up early.",
     "why": "*We* — мы, поэтому *don't*: We don't get up early.",
     "wrong": [
      {
       "a": "We get up don't early",
       "why": "*don't* ставим перед словом-действием: We don't get up early."
      }
     ],
     "extraWhy": {
      "doesn't": "*doesn't* — для he и she. С *we* — *don't*."
     },
     "retry": {
      "ru": "Они не работают в больнице.",
      "words": [
       "They",
       "don't",
       "work",
       "at",
       "a",
       "hospital"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "They don't work at a hospital.",
      "why": "*They* — они, поэтому *don't*: They don't work at a hospital.",
      "wrong": [
       {
        "a": "They work don't at a hospital",
        "why": "*don't* ставим перед словом-действием: They don't work at a hospital."
       }
      ],
      "extraWhy": {
       "doesn't": "*doesn't* — для he и she. С *they* — *don't*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Про одного — *doesn't*, с I, we, they — *don't*. После них — без -s.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The doctor doesn't work on Sunday.",
       "ok": true,
       "why": "Доктор один, поэтому *doesn't*, а после него — *work*. Всё верно.",
       "brief": "Один — *doesn't work*."
      },
      {
       "s": "I doesn't like milk.",
       "ok": false,
       "why": "С *I* — *don't*: I don't like milk.",
       "brief": "С I — *don't*."
      },
      {
       "s": "My parents don't work at a café.",
       "ok": true,
       "why": "Родителей двое (*they*), поэтому *don't*. Всё верно.",
       "brief": "Двое — *don't*."
      },
      {
       "s": "Lulu don't play tennis.",
       "ok": false,
       "why": "Лулу — она (*she*), нужно *doesn't*: Lulu doesn't play tennis.",
       "brief": "Она — *doesn't*."
      },
      {
       "s": "Dad does not cook.",
       "ok": true,
       "why": "*does not* — то же, что doesn't, только полностью. Всё верно.",
       "brief": "*does not* = doesn't."
      },
      {
       "s": "Larry doesn't gets up early.",
       "ok": false,
       "why": "После *doesn't* буква -s не нужна: Larry doesn't get up early.",
       "brief": "После doesn't — без -s."
      }
     ],
     "why": "Про одного — *doesn't* (does not), с I, we, they — *don't* (do not). После них — слово-действие без -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We don't get up at six.",
        "ok": true,
        "why": "*We* — мы, поэтому *don't*. Всё верно.",
        "brief": "С we — *don't*."
       },
       {
        "s": "She don't cook in the morning.",
        "ok": false,
        "why": "*She* — она, нужно *doesn't*: She doesn't cook in the morning.",
        "brief": "Она — *doesn't*."
       },
       {
        "s": "Grandma does not work.",
        "ok": true,
        "why": "*does not* — то же, что doesn't, только полностью. Всё верно.",
        "brief": "*does not* = doesn't."
       },
       {
        "s": "My friends doesn't play football.",
        "ok": false,
        "why": "Друзей несколько (*they*), нужно *don't*: My friends don't play football.",
        "brief": "Много — *don't*."
       },
       {
        "s": "The baker doesn't work on Monday.",
        "ok": true,
        "why": "Пекарь один, поэтому *doesn't*, а после него — *work*. Всё верно.",
        "brief": "Один — *doesn't work*."
       },
       {
        "s": "I don't helps Mum.",
        "ok": false,
        "why": "После *don't* буква -s не нужна: I don't help Mum.",
        "brief": "После don't — без -s."
       }
      ],
      "why": "Про одного — *doesn't* (does not), с I, we, they — *don't* (do not). После них — слово-действие без -s."
     }
    }
   ]
  }
 ]
};
