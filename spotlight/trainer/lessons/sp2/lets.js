/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-lets",
 "grade": 2,
 "group": "7-9",
 "module": "Module 4 · My Toys!",
 "topic": "Let's",
 "title": "Let's play!",
 "memo": {
  "rule": "*Let's* — «давай(те)», «пойдём». Так зовём друга сделать что-то *вместе*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Давай…",
     "Let{p:'s} {b:play}!\nДавай играть!"
    ],
    [
     "Давай…",
     "Let{p:'s} {b:sing} a song!\nДавай споём песенку!"
    ],
    [
     "Пойдём…",
     "Let{p:'s} {b:go} to the park!\nПойдём в парк!"
    ],
    [
     "Что\nбудем там\nделать",
     "Let{p:'s} {b:go} to the zoo.\nWe can {b:see} the monkeys there.\nПойдём в зоопарк. Там мы можем посмотреть на обезьян."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Let's to sing!",
    "good": "Let's sing!",
    "why": "Без *to*."
   },
   {
    "bad": "Let's dancing!",
    "good": "Let's dance!",
    "why": "Без *-ing* и без *-s*."
   },
   {
    "bad": "Lets go!",
    "good": "Let's go!",
    "why": "Не забудь значок {p:'}."
   }
  ],
  "remember": "После *Let's* — действие *как в словаре*: без to, без -s, без -ing.",
  "examples": [
   {
    "en": "Let's play with my teddy bear!",
    "ru": "Давай поиграем с моим мишкой!"
   },
   {
    "en": "Let's go to the park!",
    "ru": "Пойдём в парк!"
   },
   {
    "en": "Let's sing a song!",
    "ru": "Давай споём песенку!"
   },
   {
    "en": "Let's go to the cinema. We can see a film there.",
    "ru": "Пойдём в кино. Там мы можем посмотреть фильм."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Найди ошибку",
   "say": "Три карточки правильные, одна — с ошибкой. Нажми на неё!",
   "hint": "После *Let's* — простое действие, как в словаре: без to, без -s, без -ing.",
   "items": [
    {
     "q": "Какая карточка с ошибкой?",
     "cards": [
      {
       "t": "Let's play!",
       "why": "Всё верно: *Let's play!* — Let's + простое действие."
      },
      {
       "t": "Let's dance!",
       "why": "Всё верно: *Let's dance!* — Let's + простое действие."
      },
      {
       "t": "Let's to sing!",
       "ok": true,
       "why": "После *Let's* слово *to* не нужно. Правильно: *Let's sing!*"
      },
      {
       "t": "Let's go!",
       "why": "Всё верно: *Let's go!* — Let's + простое действие."
      }
     ],
     "why": "После *Let's* сразу идёт действие: Let's play! Let's sing! Слово *to* не ставим.",
     "retry": {
      "q": "Какая карточка с ошибкой?",
      "cards": [
       {
        "t": "Let's run!",
        "why": "Всё верно: *Let's run!* — Let's + простое действие."
       },
       {
        "t": "Let's jump!",
        "why": "Всё верно: *Let's jump!* — Let's + простое действие."
       },
       {
        "t": "Let's to swim!",
        "ok": true,
        "why": "После *Let's* слово *to* не нужно. Правильно: *Let's swim!*"
       },
       {
        "t": "Let's sing!",
        "why": "Всё верно: *Let's sing!* — Let's + простое действие."
       }
      ],
      "why": "После *Let's* сразу идёт действие: Let's run! Let's swim! Слово *to* не ставим."
     }
    },
    {
     "q": "Какая карточка с ошибкой?",
     "cards": [
      {
       "t": "Let's swim!",
       "why": "Всё верно: *Let's swim!* — Let's + простое действие."
      },
      {
       "t": "Let's go to the park!",
       "why": "Всё верно: *Let's go to the park!* — Let's + простое действие."
      },
      {
       "t": "Let's dancing!",
       "ok": true,
       "why": "После *Let's* не добавляем *-ing*. Правильно: *Let's dance!*"
      },
      {
       "t": "Let's climb!",
       "why": "Всё верно: *Let's climb!* — Let's + простое действие."
      }
     ],
     "why": "После *Let's* — простое слово, как в словаре: dance, а не dancing.",
     "retry": {
      "q": "Какая карточка с ошибкой?",
      "cards": [
       {
        "t": "Let's eat!",
        "why": "Всё верно: *Let's eat!* — Let's + простое действие."
       },
       {
        "t": "Let's go to the zoo!",
        "why": "Всё верно: *Let's go to the zoo!* — Let's + простое действие."
       },
       {
        "t": "Let's jumping!",
        "ok": true,
        "why": "После *Let's* не добавляем *-ing*. Правильно: *Let's jump!*"
       },
       {
        "t": "Let's sing!",
        "why": "Всё верно: *Let's sing!* — Let's + простое действие."
       }
      ],
      "why": "После *Let's* — простое слово, как в словаре: jump, а не jumping."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "hint": "*Let's* — «давай(те)», «пойдём». Смотри на действие: что будем делать вместе?",
   "items": [
    {
     "pairs": [
      {
       "l": "Давай петь!",
       "r": "Let's sing!",
       "why": "Петь — *sing*: Let's sing!"
      },
      {
       "l": "Давай танцевать!",
       "r": "Let's dance!",
       "why": "Танцевать — *dance*: Let's dance!"
      },
      {
       "l": "Пойдём!",
       "r": "Let's go!",
       "why": "Идти — *go*: Let's go!"
      },
      {
       "l": "Давай играть!",
       "r": "Let's play!",
       "why": "Играть — *play*: Let's play!"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Давай прыгать!",
        "r": "Let's jump!",
        "why": "Прыгать — *jump*: Let's jump!"
       },
       {
        "l": "Давай плавать!",
        "r": "Let's swim!",
        "why": "Плавать — *swim*: Let's swim!"
       },
       {
        "l": "Давай бегать!",
        "r": "Let's run!",
        "why": "Бегать — *run*: Let's run!"
       },
       {
        "l": "Давай поедим!",
        "r": "Let's eat!",
        "why": "Поесть — *eat*: Let's eat!"
       }
      ]
     }
    },
    {
     "pairs": [
      {
       "l": "Let's go to the cinema.",
       "r": "We can see a film there.",
       "why": "В кино смотрят фильм: *We can see a film there.*"
      },
      {
       "l": "Let's go to the park.",
       "r": "We can run and jump there.",
       "why": "В парке можно бегать и прыгать: *We can run and jump there.*"
      },
      {
       "l": "Let's go to the zoo.",
       "r": "We can see the monkeys there.",
       "why": "В зоопарке живут обезьянки: *We can see the monkeys there.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Let's go to the kitchen.",
        "r": "We can eat cake there.",
        "why": "На кухне едят: *We can eat cake there.*"
       },
       {
        "l": "Let's go to the garden.",
        "r": "We can climb trees there.",
        "why": "Деревья растут в саду: *We can climb trees there.*"
       },
       {
        "l": "Let's go to the beach.",
        "r": "We can swim there.",
        "why": "На пляже купаются: *We can swim there.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Во что поиграем?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Зовём вместе — *Let's* (с апострофом). После *Let's* — простое действие, как в словаре: без to, без -s, без -ing.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу дома. Что будем делать?",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, ___ play with my car!",
       "opts": [
        {
         "t": "let's",
         "ok": true,
         "why": "Зовём Лулу играть вместе — *let's* (с апострофом)."
        },
        {
         "t": "lets",
         "why": "*lets* без апострофа — это другое слово. Зовём вместе — *let's*, со значком *'*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, Larry. Let's ___ to the park!",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После *Let's* — простое слово: *Let's go*."
        },
        {
         "t": "going",
         "why": "После *Let's* не добавляем *-ing*: не going, а *go*."
        },
        {
         "t": "goes",
         "why": "После *Let's* не добавляем *-s*: не goes, а *go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK! Let's go!"
      },
      {
       "who": 1,
       "t": "Look, a big tree! ___ climb it!",
       "opts": [
        {
         "t": "Let's",
         "ok": true,
         "why": "*Let's* + действие: *Let's climb it!*"
        },
        {
         "t": "Let's to",
         "why": "Слово *to* после Let's не нужно: *Let's climb it!*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And then let's ___ an ice cream!",
       "opts": [
        {
         "t": "eat",
         "ok": true,
         "why": "После *let's* — простое слово: *let's eat* an ice cream."
        },
        {
         "t": "eating",
         "why": "После *let's* не добавляем *-ing*: не eating, а *eat*."
        },
        {
         "t": "to eat",
         "why": "Слово *to* после let's не нужно: *let's eat*."
        }
       ]
      }
     ],
     "why": "Зовём вместе — *Let's* (с апострофом). После него — простое действие: Let's go! Let's eat an ice cream!",
     "retry": {
      "names": [
       "Chuckles",
       "Larry"
      ],
      "scene": "Обезьянка Чаклз хочет поиграть с Ларри.",
      "lines": [
       {
        "who": 0,
        "t": "Larry, ___ play!",
        "opts": [
         {
          "t": "let's",
          "ok": true,
          "why": "Чаклз зовёт Ларри играть вместе — *let's* (с апострофом)."
         },
         {
          "t": "lets",
          "why": "*lets* без апострофа — это другое слово. Зовём вместе — *let's*, со значком *'*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Chuckles! Let's ___ with my ball!",
        "opts": [
         {
          "t": "play",
          "ok": true,
          "why": "После *Let's* — простое слово: *Let's play*."
         },
         {
          "t": "playing",
          "why": "После *Let's* не добавляем *-ing*: не playing, а *play*."
         },
         {
          "t": "plays",
          "why": "После *Let's* не добавляем *-s*: не plays, а *play*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No! Let's go to the garden!"
       },
       {
        "who": 1,
        "t": "OK! ___ climb the big tree!",
        "opts": [
         {
          "t": "Let's",
          "ok": true,
          "why": "*Let's* + действие: *Let's climb* the big tree!"
         },
         {
          "t": "Let's to",
          "why": "Слово *to* после Let's не нужно: *Let's climb* the big tree!"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And then let's ___ bananas!",
        "opts": [
         {
          "t": "eat",
          "ok": true,
          "why": "После *let's* — простое слово: *let's eat* bananas."
         },
         {
          "t": "eating",
          "why": "После *let's* не добавляем *-ing*: не eating, а *eat*."
         },
         {
          "t": "to eat",
          "why": "Слово *to* после let's не нужно: *let's eat*."
         }
        ]
       }
      ],
      "why": "Зовём вместе — *Let's* (с апострофом). После него — простое действие: Let's play! Let's eat bananas!"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала *Let's*, потом действие, потом — с чем или куда. После *Let's* — простое действие, как в словаре: без to, без -s, без -ing.",
   "items": [
    {
     "ru": "Давай поиграем с моей куклой!",
     "words": [
      "Let's",
      "play",
      "with",
      "my",
      "doll"
     ],
     "extra": [
      "to"
     ],
     "answer": "Let's play with my doll!",
     "why": "*Let's* + действие (play) + с чем (with my doll).",
     "wrong": [
      {
       "a": "Let's with my doll play",
       "why": "Сначала действие: *Let's play*, потом — с чем: with my doll."
      }
     ],
     "extraWhy": {
      "to": "После *Let's* слово *to* не нужно: Let's play."
     },
     "retry": {
      "ru": "Пойдём в зоопарк!",
      "words": [
       "Let's",
       "go",
       "to",
       "the",
       "zoo"
      ],
      "extra": [
       "going"
      ],
      "answer": "Let's go to the zoo!",
      "why": "*Let's* + действие (go) + куда (to the zoo).",
      "wrong": [
       {
        "a": "Let's to the zoo go",
        "why": "Сначала действие: *Let's go*, потом — куда: to the zoo."
       }
      ],
      "extraWhy": {
       "going": "После *Let's* — простое слово: go, а не going."
      }
     }
    },
    {
     "ru": "Давай споём песенку!",
     "words": [
      "Let's",
      "sing",
      "a",
      "song"
     ],
     "extra": [
      "sings"
     ],
     "answer": "Let's sing a song!",
     "why": "*Let's* + действие (sing) + что (a song).",
     "wrong": [
      {
       "a": "Let's a song sing",
       "why": "По-английски сначала действие: *Let's sing*, потом — что: a song."
      }
     ],
     "extraWhy": {
      "sings": "После *Let's* не добавляем *-s*: Let's sing."
     },
     "retry": {
      "ru": "Давай поиграем в саду!",
      "words": [
       "Let's",
       "play",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "playing"
      ],
      "answer": "Let's play in the garden!",
      "why": "*Let's* + действие (play) + где (in the garden).",
      "wrong": [
       {
        "a": "Let's in the garden play",
        "why": "Сначала действие: *Let's play*, потом — где: in the garden."
       }
      ],
      "extraWhy": {
       "playing": "После *Let's* — простое слово: play, а не playing."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в записке",
   "hint": "Проверь слово сразу после каждого *Let's*. После *Let's* — простое действие, как в словаре: без to, без -s, без -ing.",
   "items": [
    {
     "task": "В записке две ошибки. Нажми на неправильные слова.",
     "text": "Hi, Lulu! Let's go to the park. Let's to play there. Then let's eating ice cream!",
     "ok": [
      8,
      13
     ],
     "notes": {
      "3": "*go* — правильно: Let's go.",
      "4": "Здесь *to* стоит правильно: go *to* the park — «идти в парк».",
      "8": "После *Let's* слово *to* не ставим: Let's play.",
      "13": "После *let's* не добавляем *-ing*: let's eat ice cream."
     },
     "why": "После *Let's* — простое действие: Let's go, Let's play, let's eat. Без to и без -ing.",
     "retry": {
      "task": "В записке две ошибки. Нажми на неправильные слова.",
      "text": "Hello, Larry! Let's go to the zoo. Let's to see the monkeys. Then let's going home!",
      "ok": [
       8,
       14
      ],
      "notes": {
       "3": "*go* — правильно: Let's go.",
       "4": "Здесь *to* стоит правильно: go *to* the zoo — «идти в зоопарк».",
       "8": "После *Let's* слово *to* не ставим: Let's see.",
       "14": "После *let's* не добавляем *-ing*: let's go home."
      },
      "why": "После *Let's* — простое действие: Let's go, Let's see. Без to и без -ing."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Проверь три вещи: есть ли апостроф в *Let's*, нет ли лишнего *to*, нет ли *-s* или *-ing* у действия.",
   "items": [
    {
     "q": "Правильно ли написано?",
     "rows": [
      {
       "s": "Let's play with my teddy bear!",
       "ok": true,
       "why": "Let's + play — всё верно.",
       "brief": "Let's + простое действие."
      },
      {
       "s": "Let's to dance!",
       "ok": false,
       "why": "Слово *to* лишнее. Правильно: *Let's dance!*",
       "brief": "Без to: Let's dance!"
      },
      {
       "s": "Lets go to the park!",
       "ok": false,
       "why": "Нет апострофа. Правильно: *Let's* go to the park!",
       "brief": "Пишем *Let's* с апострофом."
      },
      {
       "s": "Let's sing a song!",
       "ok": true,
       "why": "Let's + sing — всё верно.",
       "brief": "Let's + простое действие."
      },
      {
       "s": "Let's jumping!",
       "ok": false,
       "why": "После *Let's* не добавляем -ing. Правильно: *Let's jump!*",
       "brief": "Без -ing: Let's jump!"
      },
      {
       "s": "Let's go to the cinema. We can see a film there.",
       "ok": true,
       "why": "Let's go — верно, и дальше сказано, что будем делать в кино.",
       "brief": "Let's go + что будем там делать."
      }
     ],
     "why": "*Let's* (с апострофом) + простое действие: Let's play! Let's go! Без to, -s и -ing.",
     "retry": {
      "q": "Правильно ли написано?",
      "rows": [
       {
        "s": "Let's play with my car!",
        "ok": true,
        "why": "Let's + play — всё верно.",
        "brief": "Let's + простое действие."
       },
       {
        "s": "Let's to go to the zoo!",
        "ok": false,
        "why": "После *Let's* слово *to* не нужно. Правильно: *Let's go* to the zoo!",
        "brief": "Без to: Let's go!"
       },
       {
        "s": "Let's dances!",
        "ok": false,
        "why": "После *Let's* не добавляем -s. Правильно: *Let's dance!*",
        "brief": "Без -s: Let's dance!"
       },
       {
        "s": "Let's swim in the sea!",
        "ok": true,
        "why": "Let's + swim — всё верно.",
        "brief": "Let's + простое действие."
       },
       {
        "s": "Lets play ball!",
        "ok": false,
        "why": "Нет апострофа. Правильно: *Let's* play ball!",
        "brief": "Пишем *Let's* с апострофом."
       },
       {
        "s": "Let's go to the park. We can run there.",
        "ok": true,
        "why": "Let's go — верно, и дальше сказано, что будем делать в парке.",
        "brief": "Let's go + что будем там делать."
       }
      ],
      "why": "*Let's* (с апострофом) + простое действие: Let's swim! Let's go! Без to, -s и -ing."
     }
    }
   ]
  }
 ]
};
