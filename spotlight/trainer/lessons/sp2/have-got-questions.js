/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-have-got-questions",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "have got",
 "title": "Have you got …? Вопросы и ответы",
 "video": "7+/Have got Yes No questions  animals.mp4",
 "memo": {
  "rule": "*Вопрос:* have или has ставим *первым*, перед тем, о ком спрашиваем: *Have* you got a dog? *Has* Lulu got a cat?\n*Have* — с you. *Has* — с he, she и с одним человеком или зверьком: *Has* Larry got …?\n*Короткий ответ:* Yes или No + кто + have или has. Слово *got* в ответе не повторяем!\nСпросили тебя (*Have you got …?*) — отвечай про себя: Yes, I have. / No, I haven't.",
  "table": {
   "head": [
    "Вопрос",
    "Да",
    "Нет"
   ],
   "rows": [
    [
     "*Have* you got a dog?",
     "Yes, I *have*.",
     "No, I *haven't*."
    ],
    [
     "*Has* he got a ball?",
     "Yes, he *has*.",
     "No, he *hasn't*."
    ],
    [
     "*Has* she got a cat?",
     "Yes, she *has*.",
     "No, she *hasn't*."
    ]
   ]
  },
  "note": "В ответе «да» не сокращаем и не говорим got: *Yes, I have.* (а не Yes, I've. и не Yes, I have got.)",
  "examples": [
   {
    "en": "Have you got a dog? — Yes, I have.",
    "ru": "У тебя есть собака? — Да, есть."
   },
   {
    "en": "Have you got a brother? — No, I haven't.",
    "ru": "У тебя есть брат? — Нет."
   },
   {
    "en": "Has Lulu got a doll? — Yes, she has.",
    "ru": "У Лулу есть кукла? — Да, есть."
   },
   {
    "en": "Has Chuckles got a ball? — No, he hasn't.",
    "ru": "У Чаклза есть мяч? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "У кого есть питомец?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "С *you* — *Have you got …?* С he, she и именем одного человека — *Has … got?* В ответе — то же слово: have или has.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Nanny Shine расспрашивает Ларри про питомцев.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, ___ you got a pet?",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "С *you* — *Have you got …?*"
        },
        {
         "t": "has",
         "why": "*has* — для he, she. С *you* — *have*: Have you got a pet?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. I've got Chuckles!",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Спросили *Have you got …?* — отвечаем про себя: Yes, I *have*."
        },
        {
         "t": "has",
         "why": "*has* — для he, she. С *I* — *have*: Yes, I have."
        },
        {
         "t": "am",
         "why": "*Yes, I am* — ответ на вопрос *Are you …?* А спросили *Have you got …?* — Yes, I *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ your friend Ben got a pet?",
       "opts": [
        {
         "t": "Has",
         "ok": true,
         "why": "Бен один — это *he*, поэтому *Has*: Has Ben got …?"
        },
        {
         "t": "Have",
         "why": "*Have* — с you. Бен один (*he*) — *Has your friend Ben got …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, he ___. He's got a dog.",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "Спросили *Has … got?* — отвечаем *has*: Yes, he has."
        },
        {
         "t": "have",
         "why": "С *he* — *has*: Yes, he has."
        },
        {
         "t": "is",
         "why": "*Yes, he is* — ответ на вопрос *Is he …?* А спросили *Has … got?* — Yes, he *has*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Has he got a cat too?"
      },
      {
       "who": 1,
       "t": "No, he ___.",
       "opts": [
        {
         "t": "hasn't",
         "ok": true,
         "why": "*No* — значит с not: No, he *hasn't*."
        },
        {
         "t": "haven't",
         "why": "*haven't* — для I, you. С *he* — *hasn't*: No, he hasn't."
        },
        {
         "t": "isn't",
         "why": "*isn't* — ответ на вопрос *Is he …?* А спросили *Has he got …?* — No, he *hasn't*."
        }
       ]
      }
     ],
     "why": "*Have you got …?* — Yes, I have. / No, I haven't. *Has he/she got …?* — Yes, he has. / No, he hasn't.",
     "retry": {
      "names": [
       "Grandma",
       "Lulu"
      ],
      "scene": "Бабушка расспрашивает Лулу про её подругу Кейт.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, ___ you got a doll?",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "С *you* — *Have you got …?*"
         },
         {
          "t": "has",
          "why": "*has* — для he, she. С *you* — *have*: Have you got a doll?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. I've got two dolls!",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Спросили *Have you got …?* — отвечаем про себя: Yes, I *have*."
         },
         {
          "t": "has",
          "why": "*has* — для he, she. С *I* — *have*: Yes, I have."
         },
         {
          "t": "am",
          "why": "*Yes, I am* — ответ на вопрос *Are you …?* А спросили *Have you got …?* — Yes, I *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ your friend Kate got a doll?",
        "opts": [
         {
          "t": "Has",
          "ok": true,
          "why": "Кейт одна — это *she*, поэтому *Has*: Has Kate got …?"
         },
         {
          "t": "Have",
          "why": "*Have* — с you. Кейт одна (*she*) — *Has your friend Kate got …?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She's got a teddy bear.",
        "opts": [
         {
          "t": "hasn't",
          "ok": true,
          "why": "*No* — значит с not: No, she *hasn't*."
         },
         {
          "t": "haven't",
          "why": "*haven't* — для I, you. С *she* — *hasn't*: No, she hasn't."
         },
         {
          "t": "isn't",
          "why": "*isn't* — ответ на вопрос *Is she …?* А спросили *Has … got?* — No, she *hasn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Has her brother got a teddy bear too?"
       },
       {
        "who": 1,
        "t": "Yes, he ___. He's got a big brown teddy!",
        "opts": [
         {
          "t": "has",
          "ok": true,
          "why": "Спросили *Has … got?* — отвечаем *has*: Yes, he has."
         },
         {
          "t": "have",
          "why": "С *he* — *has*: Yes, he has."
         },
         {
          "t": "is",
          "why": "*Yes, he is* — ответ на вопрос *Is he …?* А спросили *Has … got?* — Yes, he *has*."
         }
        ]
       }
      ],
      "why": "*Have you got …?* — Yes, I have. / No, I haven't. *Has he/she got …?* — Yes, she has. / No, she hasn't."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой ответ подходит?",
   "say": "Разложи вопросы: к какому ответу каждый?",
   "hint": "Спрашивают тебя (*you*) — отвечаешь *I have*. Про мальчика, папу, дедушку — *he has*. Про девочку, маму, бабушку — *she has*.",
   "items": [
    {
     "cols": [
      "Yes, I *have*.",
      "Yes, he *has*.",
      "Yes, she *has*."
     ],
     "why": "Have you got …? → Yes, I have. Has + он → Yes, he has. Has + она → Yes, she has.",
     "cards": [
      {
       "t": "Have you got a dog?",
       "c": 0,
       "why": "Спрашивают тебя — отвечаешь про себя: Yes, I have."
      },
      {
       "t": "Has Larry got a ball?",
       "c": 1,
       "why": "Ларри — мальчик, *he*: Yes, he has."
      },
      {
       "t": "Has Lulu got a doll?",
       "c": 2,
       "why": "Лулу — девочка, *she*: Yes, she has."
      },
      {
       "t": "Has Grandpa got a cat?",
       "c": 1,
       "why": "Дедушка — *he*: Yes, he has."
      },
      {
       "t": "Have you got a sister?",
       "c": 0,
       "why": "Спрашивают тебя — отвечаешь про себя: Yes, I have."
      },
      {
       "t": "Has Mum got a red car?",
       "c": 2,
       "why": "Мама — *she*: Yes, she has."
      }
     ],
     "retry": {
      "cols": [
       "Yes, I *have*.",
       "Yes, he *has*.",
       "Yes, she *has*."
      ],
      "why": "Have you got …? → Yes, I have. Has + он → Yes, he has. Has + она → Yes, she has.",
      "cards": [
       {
        "t": "Have you got a fish?",
        "c": 0,
        "why": "Спрашивают тебя — отвечаешь про себя: Yes, I have."
       },
       {
        "t": "Has Chuckles got a ball?",
        "c": 1,
        "why": "Чаклз — *he*: Yes, he has."
       },
       {
        "t": "Has Grandma got a dog?",
        "c": 2,
        "why": "Бабушка — *she*: Yes, she has."
       },
       {
        "t": "Has Dad got a car?",
        "c": 1,
        "why": "Папа — *he*: Yes, he has."
       },
       {
        "t": "Have you got a brother?",
        "c": 0,
        "why": "Спрашивают тебя — отвечаешь про себя: Yes, I have."
       },
       {
        "t": "Has Nanny Shine got a cat?",
        "c": 2,
        "why": "Nanny Shine — *she*: Yes, she has."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери короткий ответ",
   "hint": "На *Have you got …?* отвечай про себя: Yes, I have. / No, I haven't. На *Has he/she got …?* — Yes, he has. / No, she hasn't. *got* в коротком ответе не нужен.",
   "items": [
    {
     "q": "Have you got a sister? — Yes, ___",
     "opts": [
      {
       "t": "I have.",
       "ok": true,
       "why": "Спросили тебя — отвечаешь про себя: Yes, I have."
      },
      {
       "t": "I've.",
       "why": "В ответе «да» не сокращаем: не Yes, I've, а *Yes, I have*."
      },
      {
       "t": "I am.",
       "why": "*I am* — ответ на *Are you …?* А спросили *Have you got …?* — Yes, I *have*."
      }
     ],
     "retry": {
      "q": "Have you got a dog? — Yes, ___",
      "opts": [
       {
        "t": "I have.",
        "ok": true,
        "why": "Спросили тебя — отвечаешь про себя: Yes, I have."
       },
       {
        "t": "I've.",
        "why": "В ответе «да» не сокращаем: не Yes, I've, а *Yes, I have*."
       },
       {
        "t": "I am.",
        "why": "*I am* — ответ на *Are you …?* А спросили *Have you got …?* — Yes, I *have*."
       }
      ]
     }
    },
    {
     "q": "Have you got a fish? — No, ___",
     "opts": [
      {
       "t": "I haven't.",
       "ok": true,
       "why": "*No* — «нет», значит с not: No, I haven't."
      },
      {
       "t": "I hasn't.",
       "why": "*hasn't* — для he, she. С *I* — *haven't*."
      },
      {
       "t": "I have.",
       "why": "*No* — «нет», значит нужно not: No, I *haven't*."
      }
     ],
     "retry": {
      "q": "Have you got a bird? — No, ___",
      "opts": [
       {
        "t": "I haven't.",
        "ok": true,
        "why": "*No* — «нет», значит с not: No, I haven't."
       },
       {
        "t": "I hasn't.",
        "why": "*hasn't* — для he, she. С *I* — *haven't*."
       },
       {
        "t": "I have.",
        "why": "*No* — «нет», значит нужно not: No, I *haven't*."
       }
      ]
     }
    },
    {
     "q": "Has Larry got a ball? — Yes, ___",
     "opts": [
      {
       "t": "he has.",
       "ok": true,
       "why": "Ларри — *he*, спросили *Has* — отвечаем: Yes, he has."
      },
      {
       "t": "he have.",
       "why": "С *he* — *has*: Yes, he has."
      },
      {
       "t": "he has got.",
       "why": "*got* в коротком ответе не повторяем: Yes, he has."
      }
     ],
     "retry": {
      "q": "Has Lulu got a doll? — Yes, ___",
      "opts": [
       {
        "t": "she has.",
        "ok": true,
        "why": "Лулу — *she*, спросили *Has* — отвечаем: Yes, she has."
       },
       {
        "t": "she have.",
        "why": "С *she* — *has*: Yes, she has."
       },
       {
        "t": "she has got.",
        "why": "*got* в коротком ответе не повторяем: Yes, she has."
       }
      ]
     }
    },
    {
     "q": "Has Grandma got a cat? — No, ___",
     "opts": [
      {
       "t": "she hasn't.",
       "ok": true,
       "why": "Бабушка — *she*: No, she hasn't."
      },
      {
       "t": "he hasn't.",
       "why": "Бабушка — она, значит *she*, а не he."
      },
      {
       "t": "she haven't.",
       "why": "С *she* — *hasn't*: No, she hasn't."
      }
     ],
     "retry": {
      "q": "Has Grandpa got a dog? — No, ___",
      "opts": [
       {
        "t": "he hasn't.",
        "ok": true,
        "why": "Дедушка — *he*: No, he hasn't."
       },
       {
        "t": "she hasn't.",
        "why": "Дедушка — он, значит *he*, а не she."
       },
       {
        "t": "he haven't.",
        "why": "С *he* — *hasn't*: No, he hasn't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее.",
   "hint": "В вопросе *Have* или *Has* стоит первым. С you — *Have*, с одним человеком — *Has*.",
   "items": [
    {
     "ru": "У тебя есть собака?",
     "words": [
      "Have",
      "you",
      "got",
      "a",
      "dog"
     ],
     "extra": [
      "Has"
     ],
     "answer": "Have you got a dog?",
     "why": "С *you* — *Have*, и в вопросе оно стоит первым: Have you got a dog?",
     "wrong": [
      {
       "a": "You have got a dog",
       "why": "Так получилось «У тебя есть собака» — это не вопрос. В вопросе *Have* встаёт перед you."
      }
     ],
     "extraWhy": {
      "Has": "*Has* — для he, she. С *you* — *Have*."
     },
     "retry": {
      "ru": "У тебя есть сестра?",
      "words": [
       "Have",
       "you",
       "got",
       "a",
       "sister"
      ],
      "extra": [
       "Has"
      ],
      "answer": "Have you got a sister?",
      "why": "С *you* — *Have*, и в вопросе оно стоит первым: Have you got a sister?",
      "wrong": [
       {
        "a": "You have got a sister",
        "why": "Так получилось «У тебя есть сестра» — это не вопрос. В вопросе *Have* встаёт перед you."
       }
      ],
      "extraWhy": {
       "Has": "*Has* — для he, she. С *you* — *Have*."
      }
     }
    },
    {
     "ru": "У Лулу есть кукла?",
     "words": [
      "Has",
      "Lulu",
      "got",
      "a",
      "doll"
     ],
     "extra": [
      "Have"
     ],
     "answer": "Has Lulu got a doll?",
     "why": "Лулу одна (*she*) — *Has*, и в вопросе оно стоит первым: Has Lulu got a doll?",
     "wrong": [
      {
       "a": "Lulu has got a doll",
       "why": "Так получилось «У Лулу есть кукла» — это не вопрос. В вопросе *Has* встаёт перед Lulu."
      }
     ],
     "extraWhy": {
      "Have": "*Have* — для you. Лулу одна (*she*) — *Has*."
     },
     "retry": {
      "ru": "У Ларри есть мяч?",
      "words": [
       "Has",
       "Larry",
       "got",
       "a",
       "ball"
      ],
      "extra": [
       "Have"
      ],
      "answer": "Has Larry got a ball?",
      "why": "Ларри один (*he*) — *Has*, и в вопросе оно стоит первым: Has Larry got a ball?",
      "wrong": [
       {
        "a": "Larry has got a ball",
        "why": "Так получилось «У Ларри есть мяч» — это не вопрос. В вопросе *Has* встаёт перед Larry."
       }
      ],
      "extraWhy": {
       "Have": "*Have* — для you. Ларри один (*he*) — *Has*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой ответ не подходит?",
   "say": "Три ответа подходят к вопросу, один — нет.",
   "hint": "На *Have you got …?* отвечай про себя: Yes, I have. / No, I haven't. На *Has he/she got …?* — Yes, he has. / No, she hasn't. *got* в коротком ответе не нужен.",
   "items": [
    {
     "q": "Has Larry got a ball?",
     "cards": [
      {
       "t": "Yes, he has.",
       "why": "Ларри — *he*, спросили *Has*: Yes, he has. Подходит."
      },
      {
       "t": "No, he hasn't.",
       "why": "Ларри — *he*: No, he hasn't. Подходит."
      },
      {
       "t": "Yes, he has. It's red.",
       "why": "Yes, he has — верно, а дальше можно рассказать больше. Подходит."
      },
      {
       "t": "Yes, he is.",
       "ok": true,
       "why": "*Yes, he is* — ответ на вопрос *Is he …?* А спросили *Has Larry got …?* — нужно *has*. Этот ответ лишний."
      }
     ],
     "why": "На *Has he got …?* отвечаем *has*: Yes, he has. / No, he hasn't.",
     "retry": {
      "q": "Has Lulu got a doll?",
      "cards": [
       {
        "t": "Yes, she has.",
        "why": "Лулу — *she*, спросили *Has*: Yes, she has. Подходит."
       },
       {
        "t": "No, she hasn't.",
        "why": "Лулу — *she*: No, she hasn't. Подходит."
       },
       {
        "t": "Yes, she has. She's got two dolls.",
        "why": "Yes, she has — верно, а дальше можно рассказать больше. Подходит."
       },
       {
        "t": "Yes, she is.",
        "ok": true,
        "why": "*Yes, she is* — ответ на вопрос *Is she …?* А спросили *Has Lulu got …?* — нужно *has*. Этот ответ лишний."
       }
      ],
      "why": "На *Has she got …?* отвечаем *has*: Yes, she has. / No, she hasn't."
     }
    },
    {
     "q": "Have you got a cat?",
     "cards": [
      {
       "t": "Yes, I have.",
       "why": "Спросили тебя — отвечаешь про себя: Yes, I have. Подходит."
      },
      {
       "t": "No, I haven't.",
       "why": "No, I haven't — «Нет». Подходит."
      },
      {
       "t": "Yes, I've.",
       "ok": true,
       "why": "В ответе «да» не сокращаем: не Yes, I've, а *Yes, I have*. Этот ответ лишний."
      },
      {
       "t": "No, I haven't. I've got a dog.",
       "why": "No, I haven't — верно, а дальше можно рассказать, что у тебя есть. Подходит."
      }
     ],
     "why": "На *Have you got …?* отвечаем полностью: Yes, I have. / No, I haven't. «Yes, I've» не бывает.",
     "retry": {
      "q": "Have you got a brother?",
      "cards": [
       {
        "t": "Yes, I have.",
        "why": "Спросили тебя — отвечаешь про себя: Yes, I have. Подходит."
       },
       {
        "t": "No, I haven't. I've got a sister.",
        "why": "No, I haven't — верно, а дальше можно рассказать, кто у тебя есть. Подходит."
       },
       {
        "t": "No, I haven't.",
        "why": "No, I haven't — «Нет». Подходит."
       },
       {
        "t": "Yes, I've.",
        "ok": true,
        "why": "В ответе «да» не сокращаем: не Yes, I've, а *Yes, I have*. Этот ответ лишний."
       }
      ],
      "why": "На *Have you got …?* отвечаем полностью: Yes, I have. / No, I haven't. «Yes, I've» не бывает."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит? Соедини",
   "hint": "*Have you* — у тебя? *Has he* — у него? *Has she* — у неё? В ответе: *I* — у меня, *he* — у него, *she* — у неё.",
   "items": [
    {
     "pairs": [
      {
       "l": "У тебя есть кот?",
       "r": "Have you got a cat?",
       "why": "Спрашиваем тебя — *Have you got …?*"
      },
      {
       "l": "У него есть кот?",
       "r": "Has he got a cat?",
       "why": "Про него (*he*) — *Has he got …?*"
      },
      {
       "l": "У неё есть кот?",
       "r": "Has she got a cat?",
       "why": "Про неё (*she*) — *Has she got …?*"
      },
      {
       "l": "Да, у меня есть.",
       "r": "Yes, I have.",
       "why": "Про себя — *I*: Yes, I have."
      },
      {
       "l": "Нет, у него нет.",
       "r": "No, he hasn't.",
       "why": "Про него — *he*, «нет» — *hasn't*: No, he hasn't."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "У тебя есть собака?",
        "r": "Have you got a dog?",
        "why": "Спрашиваем тебя — *Have you got …?*"
       },
       {
        "l": "У неё есть собака?",
        "r": "Has she got a dog?",
        "why": "Про неё (*she*) — *Has she got …?*"
       },
       {
        "l": "У него есть собака?",
        "r": "Has he got a dog?",
        "why": "Про него (*he*) — *Has he got …?*"
       },
       {
        "l": "Нет, у меня нет.",
        "r": "No, I haven't.",
        "why": "Про себя — *I*, «нет» — *haven't*: No, I haven't."
       },
       {
        "l": "Да, у неё есть.",
        "r": "Yes, she has.",
        "why": "Про неё — *she*: Yes, she has."
       }
      ]
     }
    }
   ]
  }
 ]
};
