/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-like-ing",
 "grade": 2,
 "group": "7-9",
 "module": "Module 3 · My Animals!",
 "topic": "Infinitive / -ing form",
 "title": "I like swimming",
 "memo": {
  "rule": "Люблю *делать* что-то: после *like* — действие с {o:-ing}. А после *can* — без -ing.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "like\nlikes",
     "действие\nс {o:-ing}",
     "I like swim{o:ming}.\nЯ люблю плавать."
    ],
    [
     "can",
     "действие\nбез -ing",
     "I can swim.\nЯ умею плавать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как приделать -ing",
    "head": [
     "",
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "Просто\nдобавь",
      "jump — прыгать\nsing — петь\nclimb — лазить",
      "jump{o:ing}\nsing{o:ing}\nclimb{o:ing}"
     ],
     [
      "Удвой\nбукву",
      "swim — плавать\nrun — бегать",
      "swim{o:ming}\nrun{o:ning}"
     ],
     [
      "Убери e",
      "dance — танцевать",
      "danc{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I like jump.",
    "good": "I like jumping.",
    "why": "После *like* — с *-ing*."
   },
   {
    "bad": "I can jumping.",
    "good": "I can jump.",
    "why": "После *can* -ing не нужно."
   },
   {
    "bad": "I like swiming.",
    "good": "I like swimming.",
    "why": "В swim буква *m* удваивается."
   }
  ],
  "remember": "*Люблю* делать → like + {o:-ing}: I like danc{o:ing}.\n*Умею* делать → can без -ing: I can dance.",
  "examples": [
   {
    "en": "I like dancing!",
    "ru": "Я люблю танцевать!"
   },
   {
    "en": "Chuckles likes climbing trees.",
    "ru": "Чаклз любит лазить по деревьям."
   },
   {
    "en": "Larry likes running.",
    "ru": "Ларри любит бегать."
   },
   {
    "en": "Do you like swimming? — Yes, I do!",
    "ru": "Ты любишь плавать? — Да!"
   },
   {
    "en": "I can sing. I like singing!",
    "ru": "Я умею петь. Я люблю петь!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Добавь -ing",
   "say": "Соедини действие и его форму с -ing.",
   "hint": "Ищи слово, которое начинается так же, как действие, а на конце у него *-ing*.",
   "items": [
    {
     "pairs": [
      {
       "l": "swim",
       "r": "swimming",
       "why": "swim → *swimming*: буква m на конце удваивается."
      },
      {
       "l": "dance",
       "r": "dancing",
       "why": "dance → *dancing*: буква e на конце пропадает."
      },
      {
       "l": "jump",
       "r": "jumping",
       "why": "jump → *jumping*."
      },
      {
       "l": "sing",
       "r": "singing",
       "why": "sing → *singing*."
      },
      {
       "l": "run",
       "r": "running",
       "why": "run → *running*: буква n на конце удваивается."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "climb",
        "r": "climbing",
        "why": "climb → *climbing*."
       },
       {
        "l": "run",
        "r": "running",
        "why": "run → *running*: буква n на конце удваивается."
       },
       {
        "l": "swim",
        "r": "swimming",
        "why": "swim → *swimming*: буква m на конце удваивается."
       },
       {
        "l": "sing",
        "r": "singing",
        "why": "sing → *singing*."
       },
       {
        "l": "dance",
        "r": "dancing",
        "why": "dance → *dancing*: буква e на конце пропадает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "После *like* — действие с *-ing*: like swimming. После *can* — без -ing: can swim.",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "I like swimming.",
       "ok": true,
       "why": "После *like* — с -ing: I like swimming. Всё верно.",
       "brief": "like + -ing — верно."
      },
      {
       "s": "I like jump.",
       "ok": false,
       "why": "После *like* нужно *-ing*: I like *jumping*.",
       "brief": "Нужно: I like jumping."
      },
      {
       "s": "Chuckles likes climbing trees.",
       "ok": true,
       "why": "Chuckles — он, поэтому *likes*, а дальше *climbing* с -ing. Всё верно.",
       "brief": "likes climbing — верно."
      },
      {
       "s": "Lulu likes sing.",
       "ok": false,
       "why": "После *likes* нужно *-ing*: Lulu likes *singing*.",
       "brief": "Нужно: Lulu likes singing."
      },
      {
       "s": "I can jumping.",
       "ok": false,
       "why": "После *can* -ing не нужно: I can *jump*.",
       "brief": "Нужно: I can jump."
      },
      {
       "s": "I can run. I like running!",
       "ok": true,
       "why": "После can — без -ing (can run), после like — с -ing (like running). Всё верно.",
       "brief": "can run, like running — верно."
      }
     ],
     "why": "После *like* / *likes* — действие с *-ing*: like swimming. После *can* — без -ing: can swim.",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "I like dancing.",
        "ok": true,
        "why": "После *like* — с -ing: I like dancing. Всё верно.",
        "brief": "like + -ing — верно."
       },
       {
        "s": "I like run.",
        "ok": false,
        "why": "После *like* нужно *-ing*: I like *running*.",
        "brief": "Нужно: I like running."
       },
       {
        "s": "Larry likes jumping.",
        "ok": true,
        "why": "Larry — он, поэтому *likes*, а дальше *jumping* с -ing. Всё верно.",
        "brief": "likes jumping — верно."
       },
       {
        "s": "Nanny Shine likes swim.",
        "ok": false,
        "why": "После *likes* нужно *-ing*: Nanny Shine likes *swimming*.",
        "brief": "Нужно: likes swimming."
       },
       {
        "s": "I can singing.",
        "ok": false,
        "why": "После *can* -ing не нужно: I can *sing*.",
        "brief": "Нужно: I can sing."
       },
       {
        "s": "I can climb trees. I like climbing trees!",
        "ok": true,
        "why": "После can — без -ing (can climb), после like — с -ing (like climbing). Всё верно.",
        "brief": "can climb, like climbing — верно."
       }
      ],
      "why": "После *like* / *likes* — действие с *-ing*: like swimming. После *can* — без -ing: can swim."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "После *like* — действие с *-ing*.",
   "items": [
    {
     "ru": "Я люблю плавать.",
     "words": [
      "I",
      "like",
      "swimming"
     ],
     "extra": [
      "swim"
     ],
     "answer": "I like swimming.",
     "why": "После *like* — действие с -ing: I like swimming.",
     "extraWhy": {
      "swim": "После *like* нужно *-ing*: I like swimming, а не «like swim»."
     },
     "retry": {
      "ru": "Я люблю бегать.",
      "words": [
       "I",
       "like",
       "running"
      ],
      "extra": [
       "run"
      ],
      "answer": "I like running.",
      "why": "После *like* — действие с -ing: I like running.",
      "extraWhy": {
       "run": "После *like* нужно *-ing*: I like running, а не «like run»."
      }
     }
    },
    {
     "ru": "Чаклз любит лазить по деревьям.",
     "words": [
      "Chuckles",
      "likes",
      "climbing",
      "trees"
     ],
     "extra": [
      "climb"
     ],
     "answer": "Chuckles likes climbing trees.",
     "why": "После *likes* — действие с -ing: Chuckles likes climbing trees.",
     "extraWhy": {
      "climb": "После *likes* нужно *-ing*: likes climbing trees, а не «likes climb trees»."
     },
     "retry": {
      "ru": "Ларри любит прыгать.",
      "words": [
       "Larry",
       "likes",
       "jumping"
      ],
      "extra": [
       "jump"
      ],
      "answer": "Larry likes jumping.",
      "why": "После *likes* — действие с -ing: Larry likes jumping.",
      "extraWhy": {
       "jump": "После *likes* нужно *-ing*: Larry likes jumping, а не «likes jump»."
      }
     }
    },
    {
     "ru": "Ты любишь петь?",
     "words": [
      "Do",
      "you",
      "like",
      "singing"
     ],
     "extra": [
      "sing"
     ],
     "answer": "Do you like singing?",
     "why": "Вопрос начинается с *Do*, а после like — действие с -ing: Do you like singing?",
     "wrong": [
      {
       "a": "You do like singing",
       "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do you like singing?"
      }
     ],
     "extraWhy": {
      "sing": "После *like* нужно *-ing*: Do you like singing?"
     },
     "retry": {
      "ru": "Ты любишь лазить по деревьям?",
      "words": [
       "Do",
       "you",
       "like",
       "climbing",
       "trees"
      ],
      "extra": [
       "climb"
      ],
      "answer": "Do you like climbing trees?",
      "why": "Вопрос начинается с *Do*, а после like — действие с -ing: Do you like climbing trees?",
      "wrong": [
       {
        "a": "You do like climbing trees",
        "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do you like climbing trees?"
       }
      ],
      "extraWhy": {
       "climb": "После *like* нужно *-ing*: Do you like climbing trees?"
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Какое слово НЕ подходит после *I like …*?",
   "hint": "После like нужно слово с *-ing* на конце.",
   "items": [
    {
     "q": "I like …",
     "cards": [
      {
       "t": "swimming",
       "why": "*swimming* — с -ing, подходит: I like swimming."
      },
      {
       "t": "dancing",
       "why": "*dancing* — с -ing, подходит: I like dancing."
      },
      {
       "t": "jump",
       "ok": true,
       "why": "После like нужно *-ing*: I like *jumping*. Просто jump сюда не подходит."
      },
      {
       "t": "singing",
       "why": "*singing* — с -ing, подходит: I like singing."
      }
     ],
     "why": "После *like* — действие с *-ing*: swimming, dancing, singing, jumping.",
     "retry": {
      "q": "I like …",
      "cards": [
       {
        "t": "running",
        "why": "*running* — с -ing, подходит: I like running."
       },
       {
        "t": "climb trees",
        "ok": true,
        "why": "После like нужно *-ing*: I like *climbing* trees. Просто climb сюда не подходит."
       },
       {
        "t": "jumping",
        "why": "*jumping* — с -ing, подходит: I like jumping."
       },
       {
        "t": "dancing",
        "why": "*dancing* — с -ing, подходит: I like dancing."
       }
      ],
      "why": "После *like* — действие с *-ing*: running, jumping, dancing, climbing trees."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В парке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "После *like* — с *-ing*: like dancing. После *can* — без -ing: can jump.",
   "items": [
    {
     "names": [
      "Larry",
      "Chuckles"
     ],
     "scene": "Ларри и обезьянка Чаклз играют в парке.",
     "lines": [
      {
       "who": 0,
       "t": "Chuckles, do you like swimming?"
      },
      {
       "who": 1,
       "t": "No, I don't. I like ___ trees!",
       "opts": [
        {
         "t": "climbing",
         "ok": true,
         "why": "После *like* — действие с -ing: I like climbing trees."
        },
        {
         "t": "climb",
         "why": "После *like* нужно *-ing*: I like *climbing* trees."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can you jump?"
      },
      {
       "who": 1,
       "t": "Yes, I can! I can ___ like a frog!",
       "opts": [
        {
         "t": "jump",
         "ok": true,
         "why": "После *can* -ing не нужно: I can jump."
        },
        {
         "t": "jumping",
         "why": "После *can* -ing не ставим: I can *jump*. А -ing — после like."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you, Larry? Do you like ___?",
       "opts": [
        {
         "t": "singing",
         "ok": true,
         "why": "После *like* — действие с -ing: Do you like singing?"
        },
        {
         "t": "sing",
         "why": "После *like* нужно *-ing*: Do you like *singing*?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, I ___! I like singing and dancing!",
       "opts": [
        {
         "t": "do",
         "ok": true,
         "why": "Спросили *Do you like …?* — отвечаем *Yes, I do.*"
        },
        {
         "t": "like",
         "why": "В кратком ответе like не повторяем: не «Yes, I like», а *Yes, I do.*"
        }
       ]
      }
     ],
     "why": "После *like* — действие с *-ing* (like climbing, like singing). После *can* — без -ing (can jump). На Do you …? — Yes, I do.",
     "retry": {
      "names": [
       "Grandpa",
       "Lulu"
      ],
      "scene": "Лулу и дедушка пришли на речку.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, do you like swimming?"
       },
       {
        "who": 1,
        "t": "Yes, I do! I like ___!",
        "opts": [
         {
          "t": "swimming",
          "ok": true,
          "why": "После *like* — действие с -ing: I like swimming."
         },
         {
          "t": "swim",
          "why": "После *like* нужно *-ing*: I like *swimming*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can you swim?"
       },
       {
        "who": 1,
        "t": "Yes, I can! I can ___!",
        "opts": [
         {
          "t": "swim",
          "ok": true,
          "why": "После *can* -ing не нужно: I can swim."
         },
         {
          "t": "swimming",
          "why": "После *can* -ing не ставим: I can *swim*. А -ing — после like."
         }
        ]
       },
       {
        "who": 1,
        "t": "And you, Grandpa? Do you like ___?",
        "opts": [
         {
          "t": "running",
          "ok": true,
          "why": "После *like* — действие с -ing: Do you like running?"
         },
         {
          "t": "run",
          "why": "После *like* нужно *-ing*: Do you like *running*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "No, I ___. I like singing!",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "*No* — «нет». Про себя (I): *No, I don't.*"
         },
         {
          "t": "do",
          "why": "*No* — это «нет», значит нужно *don't*: No, I don't."
         }
        ]
       }
      ],
      "why": "После *like* — действие с *-ing* (like swimming, like running). После *can* — без -ing (can swim). На Do you …? — Yes, I do / No, I don't."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "like или can?",
   "say": "Что встанет после *I like …*, а что после *I can …*? Разложи карточки.",
   "hint": "После *like* — с *-ing*. После *can* — без -ing.",
   "items": [
    {
     "cols": [
      "I like …",
      "I can …"
     ],
     "why": "После *like* — действие с *-ing*: I like swimming. После *can* — без -ing: I can swim.",
     "cards": [
      {
       "t": "swimming",
       "c": 0,
       "why": "С -ing — после like: I like swimming."
      },
      {
       "t": "swim",
       "c": 1,
       "why": "Без -ing — после can: I can swim."
      },
      {
       "t": "singing",
       "c": 0,
       "why": "С -ing — после like: I like singing."
      },
      {
       "t": "sing",
       "c": 1,
       "why": "Без -ing — после can: I can sing."
      },
      {
       "t": "climbing trees",
       "c": 0,
       "why": "С -ing — после like: I like climbing trees."
      },
      {
       "t": "climb trees",
       "c": 1,
       "why": "Без -ing — после can: I can climb trees."
      },
      {
       "t": "running",
       "c": 0,
       "why": "С -ing — после like: I like running."
      },
      {
       "t": "run",
       "c": 1,
       "why": "Без -ing — после can: I can run."
      }
     ],
     "retry": {
      "cols": [
       "I like …",
       "I can …"
      ],
      "why": "После *like* — действие с *-ing*: I like swimming. После *can* — без -ing: I can swim.",
      "cards": [
       {
        "t": "jumping",
        "c": 0,
        "why": "С -ing — после like: I like jumping."
       },
       {
        "t": "jump",
        "c": 1,
        "why": "Без -ing — после can: I can jump."
       },
       {
        "t": "singing",
        "c": 0,
        "why": "С -ing — после like: I like singing."
       },
       {
        "t": "sing",
        "c": 1,
        "why": "Без -ing — после can: I can sing."
       },
       {
        "t": "swimming",
        "c": 0,
        "why": "С -ing — после like: I like swimming."
       },
       {
        "t": "swim",
        "c": 1,
        "why": "Без -ing — после can: I can swim."
       },
       {
        "t": "running",
        "c": 0,
        "why": "С -ing — после like: I like running."
       },
       {
        "t": "run",
        "c": 1,
        "why": "Без -ing — после can: I can run."
       }
      ]
     }
    }
   ]
  }
 ]
};
