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
  "rule": "Спрашиваем «У тебя есть …?» — ставим {p:Have} *первым*: {p:Have} you got a dog?",
  "tables": [
   {
    "title": "Вопрос и короткий ответ",
    "head": [
     "",
     "Как сказать"
    ],
    "rows": [
     [
      "Вопрос",
      "{p:Have} you got a dog?\nУ тебя есть собака?"
     ],
     [
      "{g:Да}",
      "{g:Yes}, I {g:have}.\nДа, есть."
     ],
     [
      "{r:Нет}",
      "{r:No}, I {r:haven't}.\nНет."
     ]
    ]
   },
   {
    "title": "Рассказ или вопрос?",
    "head": [
     "",
     "Как сказать"
    ],
    "rows": [
     [
      "Про меня",
      "{b:I've} got a dog.\nУ меня есть собака."
     ],
     [
      "Про тебя",
      "{b:You've} got a dog.\nУ тебя есть собака."
     ],
     [
      "Вопрос",
      "{p:Have} you got a dog?\nУ тебя есть собака?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You have got a dog?",
    "good": "Have you got a dog?",
    "why": "В вопросе *Have* — первым."
   },
   {
    "bad": "Yes, I've.",
    "good": "Yes, I have.",
    "why": "В коротком ответе не сокращаем."
   },
   {
    "bad": "No, I haven't got.",
    "good": "No, I haven't.",
    "why": "*got* в коротком ответе не нужен."
   }
  ],
  "remember": "Спросили *Have you got …?* — отвечай коротко: {g:Yes, I have.} / {r:No, I haven't.}",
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
    "en": "Have you got a ball? — Yes, I have. It's red.",
    "ru": "У тебя есть мяч? — Да, есть. Он красный."
   },
   {
    "en": "Have you got a cat? — No, I haven't. I've got a dog.",
    "ru": "У тебя есть кошка? — Нет. У меня есть собака."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Что у тебя есть?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "В вопросе *Have* стоит первым: *Have you got …?* Ответ «да» — *Yes, I have*, «нет» — *No, I haven't*. got в ответе не нужен.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Nanny Shine спрашивает Ларри про его вещи.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, ___ got a ball?",
       "opts": [
        {
         "t": "have you",
         "ok": true,
         "why": "В вопросе *Have* стоит первым, перед you: *Have you got …?*"
        },
        {
         "t": "you have",
         "why": "Так получилось «у тебя есть» — это не вопрос. В вопросе *Have* стоит первым, перед you: *Have you got …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. It's red!",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Ответ «да» — *Yes, I have*."
        },
        {
         "t": "haven't",
         "why": "*haven't* — это «нет». С *Yes* говорим *have*: Yes, I have."
        },
        {
         "t": "have got",
         "why": "*got* в коротком ответе не повторяем: Yes, I have."
        }
       ]
      },
      {
       "who": 0,
       "t": "Have you got a dog?"
      },
      {
       "who": 1,
       "t": "No, I ___.",
       "opts": [
        {
         "t": "haven't",
         "ok": true,
         "why": "*No* — «нет», значит *haven't*: No, I haven't."
        },
        {
         "t": "have",
         "why": "*No* — «нет», а have — «да». Нужно *haven't*: No, I haven't."
        },
        {
         "t": "haven't got",
         "why": "*got* в коротком ответе не повторяем: No, I haven't."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you, Nanny Shine? ___ you got a dog?",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "Спрашиваем «У тебя есть …?» — *Have you got …?*"
        },
        {
         "t": "Are",
         "why": "Так не спрашивают, есть ли у тебя что-то. «У тебя есть …?» — *Have you got …?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, I ___. I've got a big dog!",
       "opts": [
        {
         "t": "have",
         "ok": true,
         "why": "Ответ «да» — *Yes, I have*."
        },
        {
         "t": "haven't",
         "why": "*haven't* — это «нет». С *Yes* говорим *have*: Yes, I have."
        }
       ]
      }
     ],
     "why": "*Have you got …?* — *Have* первым. Ответ: Yes, I have. / No, I haven't. *got* в ответе не нужен.",
     "retry": {
      "names": [
       "Grandma",
       "Lulu"
      ],
      "scene": "Бабушка спрашивает Лулу про её игрушки.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, ___ got a doll?",
        "opts": [
         {
          "t": "have you",
          "ok": true,
          "why": "В вопросе *Have* стоит первым, перед you: *Have you got …?*"
         },
         {
          "t": "you have",
          "why": "Так получилось «у тебя есть» — это не вопрос. В вопросе *Have* стоит первым, перед you: *Have you got …?*"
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
          "why": "Ответ «да» — *Yes, I have*."
         },
         {
          "t": "haven't",
          "why": "*haven't* — это «нет». С *Yes* говорим *have*: Yes, I have."
         },
         {
          "t": "have got",
          "why": "*got* в коротком ответе не повторяем: Yes, I have."
         }
        ]
       },
       {
        "who": 0,
        "t": "Have you got a car?"
       },
       {
        "who": 1,
        "t": "No, I ___.",
        "opts": [
         {
          "t": "haven't",
          "ok": true,
          "why": "*No* — «нет», значит *haven't*: No, I haven't."
         },
         {
          "t": "have",
          "why": "*No* — «нет», а have — «да». Нужно *haven't*: No, I haven't."
         },
         {
          "t": "haven't got",
          "why": "*got* в коротком ответе не повторяем: No, I haven't."
         }
        ]
       },
       {
        "who": 1,
        "t": "And you, Grandma? ___ you got a car?",
        "opts": [
         {
          "t": "Have",
          "ok": true,
          "why": "Спрашиваем «У тебя есть …?» — *Have you got …?*"
         },
         {
          "t": "Are",
          "why": "Так не спрашивают, есть ли у тебя что-то. «У тебя есть …?» — *Have you got …?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, I ___. I've got a blue car!",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Ответ «да» — *Yes, I have*."
         },
         {
          "t": "haven't",
          "why": "*haven't* — это «нет». С *Yes* говорим *have*: Yes, I have."
         }
        ]
       }
      ],
      "why": "*Have you got …?* — *Have* первым. Ответ: Yes, I have. / No, I haven't. *got* в ответе не нужен."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Вопрос или рассказ?",
   "say": "Разложи фразы: где спрашивают, а где рассказывают?",
   "hint": "Посмотри, какое слово стоит *первым*. *Have* первым — это вопрос.",
   "items": [
    {
     "cols": [
      "Вопрос: *у тебя есть …?*",
      "Рассказ: *у меня / у тебя есть …*"
     ],
     "why": "Вопрос начинается с *Have*: Have you got …? Рассказ начинается с того, у кого есть: I've got … / You've got …",
     "cards": [
      {
       "t": "Have you got a dog",
       "c": 0,
       "why": "Спрашиваем — *Have* стоит первым. «У тебя есть собака?»"
      },
      {
       "t": "You've got a dog",
       "c": 1,
       "why": "Рассказываем — сначала кто: *I've got* / *You've got*. «У тебя есть собака.»"
      },
      {
       "t": "I've got a cat",
       "c": 1,
       "why": "Рассказываем — сначала кто: *I've got* / *You've got*. «У меня есть кошка.»"
      },
      {
       "t": "Have you got a sister",
       "c": 0,
       "why": "Спрашиваем — *Have* стоит первым. «У тебя есть сестра?»"
      },
      {
       "t": "I've got a brother",
       "c": 1,
       "why": "Рассказываем — сначала кто: *I've got* / *You've got*. «У меня есть брат.»"
      },
      {
       "t": "Have you got a red ball",
       "c": 0,
       "why": "Спрашиваем — *Have* стоит первым. «У тебя есть красный мяч?»"
      }
     ],
     "retry": {
      "cols": [
       "Вопрос: *у тебя есть …?*",
       "Рассказ: *у меня / у тебя есть …*"
      ],
      "why": "Вопрос начинается с *Have*: Have you got …? Рассказ начинается с того, у кого есть: I've got … / You've got …",
      "cards": [
       {
        "t": "Have you got a doll",
        "c": 0,
        "why": "Спрашиваем — *Have* стоит первым. «У тебя есть кукла?»"
       },
       {
        "t": "You've got a doll",
        "c": 1,
        "why": "Рассказываем — сначала кто: *I've got* / *You've got*. «У тебя есть кукла.»"
       },
       {
        "t": "I've got a teddy bear",
        "c": 1,
        "why": "Рассказываем — сначала кто: *I've got* / *You've got*. «У меня есть плюшевый мишка.»"
       },
       {
        "t": "Have you got a brother",
        "c": 0,
        "why": "Спрашиваем — *Have* стоит первым. «У тебя есть брат?»"
       },
       {
        "t": "I've got a sister",
        "c": 1,
        "why": "Рассказываем — сначала кто: *I've got* / *You've got*. «У меня есть сестра.»"
       },
       {
        "t": "Have you got a green car",
        "c": 0,
        "why": "Спрашиваем — *Have* стоит первым. «У тебя есть зелёная машинка?»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери короткий ответ",
   "hint": "Ответ «да» — *Yes, I have*. Ответ «нет» — *No, I haven't*. Не сокращаем и не говорим got. В вопросе *Have* — первым.",
   "items": [
    {
     "q": "Have you got a sister? — Yes, ___",
     "opts": [
      {
       "t": "I have.",
       "ok": true,
       "why": "Верно: Yes, I have."
      },
      {
       "t": "I've.",
       "why": "В коротком ответе не сокращаем: не Yes, I've, а *Yes, I have*."
      },
      {
       "t": "I have got.",
       "why": "*got* в коротком ответе не повторяем: Yes, I have."
      }
     ],
     "retry": {
      "q": "Have you got a dog? — Yes, ___",
      "opts": [
       {
        "t": "I have.",
        "ok": true,
        "why": "Верно: Yes, I have."
       },
       {
        "t": "I've.",
        "why": "В коротком ответе не сокращаем: не Yes, I've, а *Yes, I have*."
       },
       {
        "t": "I have got.",
        "why": "*got* в коротком ответе не повторяем: Yes, I have."
       }
      ]
     }
    },
    {
     "q": "Have you got a cat? — No, ___",
     "opts": [
      {
       "t": "I haven't.",
       "ok": true,
       "why": "Верно: No, I haven't."
      },
      {
       "t": "I have.",
       "why": "*No* — «нет», а I have — «да, есть». Нужно *I haven't*."
      },
      {
       "t": "I haven't got.",
       "why": "*got* в коротком ответе не повторяем: No, I haven't."
      }
     ],
     "retry": {
      "q": "Have you got a brother? — No, ___",
      "opts": [
       {
        "t": "I haven't.",
        "ok": true,
        "why": "Верно: No, I haven't."
       },
       {
        "t": "I have.",
        "why": "*No* — «нет», а I have — «да, есть». Нужно *I haven't*."
       },
       {
        "t": "I haven't got.",
        "why": "*got* в коротком ответе не повторяем: No, I haven't."
       }
      ]
     }
    },
    {
     "q": "Как спросить «У тебя есть мяч?»",
     "opts": [
      {
       "t": "Have you got a ball?",
       "ok": true,
       "why": "Верно: *Have* первым, потом you got."
      },
      {
       "t": "You have got a ball?",
       "why": "Так получилось «у тебя есть» — это не вопрос. В вопросе *Have* стоит первым: Have you got a ball?"
      },
      {
       "t": "Have got you a ball?",
       "why": "После *Have* сразу идёт *you*, а потом got: Have you got a ball?"
      }
     ],
     "retry": {
      "q": "Как спросить «У тебя есть кукла?»",
      "opts": [
       {
        "t": "Have you got a doll?",
        "ok": true,
        "why": "Верно: *Have* первым, потом you got."
       },
       {
        "t": "You have got a doll?",
        "why": "Так получилось «у тебя есть» — это не вопрос. В вопросе *Have* стоит первым: Have you got a doll?"
       },
       {
        "t": "Have got you a doll?",
        "why": "После *Have* сразу идёт *you*, а потом got: Have you got a doll?"
       }
      ]
     }
    },
    {
     "q": "У Ларри есть красная машинка. Его спрашивают: *Have you got a car?* Что он ответит?",
     "opts": [
      {
       "t": "Yes, I have.",
       "ok": true,
       "why": "Есть — значит «да»: *Yes, I have*."
      },
      {
       "t": "No, I haven't.",
       "why": "Но ведь у него есть! Ответ «да»: *Yes, I have*."
      },
      {
       "t": "Yes, I haven't.",
       "why": "*Yes* — «да», а haven't — «нет». Так не бывает: Yes, I have. / No, I haven't."
      }
     ],
     "retry": {
      "q": "У Лулу нет собаки. Её спрашивают: *Have you got a dog?* Что она ответит?",
      "opts": [
       {
        "t": "No, I haven't.",
        "ok": true,
        "why": "Нет — значит «нет»: *No, I haven't*."
       },
       {
        "t": "Yes, I have.",
        "why": "Но ведь у неё этого нет! Ответ «нет»: *No, I haven't*."
       },
       {
        "t": "Yes, I haven't.",
        "why": "*Yes* — «да», а haven't — «нет». Так не бывает: Yes, I have. / No, I haven't."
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
   "hint": "В вопросе *Have* стоит первым. Потом *you got* и то, о чём спрашиваем.",
   "items": [
    {
     "ru": "У тебя есть мяч?",
     "words": [
      "Have",
      "you",
      "got",
      "a",
      "ball"
     ],
     "extra": [
      "I"
     ],
     "answer": "Have you got a ball?",
     "why": "Вопрос: *Have* первым, потом *you got* и что есть: Have you got a ball?",
     "wrong": [
      {
       "a": "You have got a ball",
       "why": "Так получилось «у тебя есть …» — это не вопрос. В вопросе *Have* стоит перед you."
      }
     ],
     "extraWhy": {
      "I": "Спрашиваем тебя — нужно *you*, а не I: Have *you* got …?"
     },
     "retry": {
      "ru": "У тебя есть кошка?",
      "words": [
       "Have",
       "you",
       "got",
       "a",
       "cat"
      ],
      "extra": [
       "I"
      ],
      "answer": "Have you got a cat?",
      "why": "Вопрос: *Have* первым, потом *you got* и что есть: Have you got a cat?",
      "wrong": [
       {
        "a": "You have got a cat",
        "why": "Так получилось «у тебя есть …» — это не вопрос. В вопросе *Have* стоит перед you."
       }
      ],
      "extraWhy": {
       "I": "Спрашиваем тебя — нужно *you*, а не I: Have *you* got …?"
      }
     }
    },
    {
     "ru": "У тебя есть сестра?",
     "words": [
      "Have",
      "you",
      "got",
      "a",
      "sister"
     ],
     "extra": [
      "haven't"
     ],
     "answer": "Have you got a sister?",
     "why": "Вопрос: *Have* первым, потом *you got* и что есть: Have you got a sister?",
     "wrong": [
      {
       "a": "You have got a sister",
       "why": "Так получилось «у тебя есть …» — это не вопрос. В вопросе *Have* стоит перед you."
      }
     ],
     "extraWhy": {
      "haven't": "*haven't* — это «нет», оно бывает в ответе. В вопросе — *Have*."
     },
     "retry": {
      "ru": "У тебя есть плюшевый мишка?",
      "words": [
       "Have",
       "you",
       "got",
       "a",
       "teddy",
       "bear"
      ],
      "extra": [
       "haven't"
      ],
      "answer": "Have you got a teddy bear?",
      "why": "Вопрос: *Have* первым, потом *you got* и что есть: Have you got a teddy bear?",
      "wrong": [
       {
        "a": "You have got a teddy bear",
        "why": "Так получилось «у тебя есть …» — это не вопрос. В вопросе *Have* стоит перед you."
       }
      ],
      "extraWhy": {
       "haven't": "*haven't* — это «нет», оно бывает в ответе. В вопросе — *Have*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вопрос: *Have you got …?* — Have первым. Ответ: *Yes, I have.* / *No, I haven't.* Без сокращения и без got.",
   "items": [
    {
     "q": "*Have you got a dog?* Три ответа подходят, один — нет. Найди его.",
     "cards": [
      {
       "t": "Yes, I have.",
       "why": "Ответ «да»: Yes, I have. Подходит."
      },
      {
       "t": "No, I haven't.",
       "why": "Ответ «нет»: No, I haven't. Подходит."
      },
      {
       "t": "No, I haven't. I've got a cat.",
       "why": "No, I haven't — верно, а потом можно рассказать, что у тебя есть. Подходит."
      },
      {
       "t": "Yes, I've.",
       "ok": true,
       "why": "В коротком ответе не сокращаем: не Yes, I've, а *Yes, I have*. Этот ответ лишний."
      }
     ],
     "why": "На *Have you got …?* отвечаем: Yes, I have. / No, I haven't. «Yes, I've» не бывает.",
     "retry": {
      "q": "*Have you got a sister?* Три ответа подходят, один — нет. Найди его.",
      "cards": [
       {
        "t": "Yes, I have.",
        "why": "Ответ «да»: Yes, I have. Подходит."
       },
       {
        "t": "Yes, I have got.",
        "ok": true,
        "why": "*got* в коротком ответе не повторяем: *Yes, I have*. Этот ответ лишний."
       },
       {
        "t": "No, I haven't.",
        "why": "Ответ «нет»: No, I haven't. Подходит."
       },
       {
        "t": "No, I haven't. I've got a brother.",
        "why": "No, I haven't — верно, а потом можно рассказать, кто у тебя есть. Подходит."
       }
      ],
      "why": "На *Have you got …?* отвечаем: Yes, I have. / No, I haven't. got в ответе не нужен."
     }
    },
    {
     "q": "Три вопроса составлены правильно, один — нет. Найди его.",
     "cards": [
      {
       "t": "Have you got a cat?",
       "why": "Have первым, потом you got. Правильно."
      },
      {
       "t": "Have got you a dog?",
       "ok": true,
       "why": "После *Have* сразу идёт *you*: Have you got a dog? Этот вопрос с ошибкой."
      },
      {
       "t": "Have you got a red ball?",
       "why": "Have первым, потом you got. Правильно."
      },
      {
       "t": "Have you got a sister?",
       "why": "Have первым, потом you got. Правильно."
      }
     ],
     "why": "Вопрос строим так: *Have* → *you* → *got* → что есть.",
     "retry": {
      "q": "Три вопроса составлены правильно, один — нет. Найди его.",
      "cards": [
       {
        "t": "Have you got a brother?",
        "why": "Have первым, потом you got. Правильно."
       },
       {
        "t": "Have you got a green car?",
        "why": "Have первым, потом you got. Правильно."
       },
       {
        "t": "Have got you a doll?",
        "ok": true,
        "why": "После *Have* сразу идёт *you*: Have you got a doll? Этот вопрос с ошибкой."
       },
       {
        "t": "Have you got a ball?",
        "why": "Have первым, потом you got. Правильно."
       }
      ],
      "why": "Вопрос строим так: *Have* → *you* → *got* → что есть."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит? Соедини",
   "hint": "Знак вопроса и *Have* первым — это вопрос. *I've got* — у меня есть, *You've got* — у тебя есть.",
   "items": [
    {
     "pairs": [
      {
       "l": "Спрашиваем: «У тебя есть кошка?»",
       "r": "Have you got a cat?",
       "why": "Вопрос — *Have* первым: Have you got …?"
      },
      {
       "l": "Рассказываем: «У тебя есть кошка.»",
       "r": "You've got a cat.",
       "why": "Это не вопрос, а рассказ про тебя: *You've got* …"
      },
      {
       "l": "У меня есть кошка.",
       "r": "I've got a cat.",
       "why": "Рассказ про себя: *I've got* …"
      },
      {
       "l": "Да, есть.",
       "r": "Yes, I have.",
       "why": "Короткий ответ «да»: Yes, I have."
      },
      {
       "l": "Нет.",
       "r": "No, I haven't.",
       "why": "Короткий ответ «нет»: No, I haven't."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Спрашиваем: «У тебя есть собака?»",
        "r": "Have you got a dog?",
        "why": "Вопрос — *Have* первым: Have you got …?"
       },
       {
        "l": "Рассказываем: «У тебя есть собака.»",
        "r": "You've got a dog.",
        "why": "Это не вопрос, а рассказ про тебя: *You've got* …"
       },
       {
        "l": "У меня есть собака.",
        "r": "I've got a dog.",
        "why": "Рассказ про себя: *I've got* …"
       },
       {
        "l": "Да, есть.",
        "r": "Yes, I have.",
        "why": "Короткий ответ «да»: Yes, I have."
       },
       {
        "l": "Нет.",
        "r": "No, I haven't.",
        "why": "Короткий ответ «нет»: No, I haven't."
       }
      ]
     }
    }
   ]
  }
 ]
};
