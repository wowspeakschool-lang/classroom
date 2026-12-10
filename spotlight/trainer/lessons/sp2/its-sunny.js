/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-its-sunny",
 "grade": 2,
 "group": "7-9",
 "module": "Module 5 · My Holidays!",
 "topic": "Impersonal it (weather)",
 "title": "It's sunny! It's hot!",
 "memo": {
  "rule": "По-русски «Жарко!», а по-английски в начале обязательно {b:It's}: {b:It's} hot!",
  "table": {
   "head": [
    "По-русски",
    "По-английски"
   ],
   "rows": [
    [
     "☀️ Солнечно!",
     "{b:It's} sunny!"
    ],
    [
     "🥵 Жарко!",
     "{b:It's} hot!"
    ],
    [
     "🥶 Холодно!",
     "{b:It's} cold!"
    ],
    [
     "💨 Ветрено!",
     "{b:It's} windy!"
    ],
    [
     "🌧️ Идёт дождь!",
     "{b:It's} raining!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Погода или предмет?",
    "head": [
     "",
     "Как сказать",
     "Пример"
    ],
    "rows": [
     [
      "Погода",
      "It's + погода\n{r:без a}",
      "It's cold!\nХолодно!"
     ],
     [
      "Предмет",
      "It's {p:a} + предмет",
      "It's {p:a} ball.\nЭто мяч."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Is hot!",
    "good": "It's hot!",
    "why": "Нужно *It's*, а не просто is."
   },
   {
    "bad": "It cold!",
    "good": "It's cold!",
    "why": "Не забудь *'s*."
   },
   {
    "bad": "It's a hot!",
    "good": "It's hot!",
    "why": "Про погоду *a* не ставим."
   }
  ],
  "remember": "Погода = {b:It's} + слово: It's sunny! It's raining!",
  "note": "Спросить о погоде: *What's the weather like?* — Какая погода?",
  "examples": [
   {
    "en": "It's hot today!",
    "ru": "Сегодня жарко!"
   },
   {
    "en": "Look! It's sunny!",
    "ru": "Смотри! Солнечно!"
   },
   {
    "en": "What's the weather like? — It's windy!",
    "ru": "Какая погода? — Ветрено!"
   },
   {
    "en": "Oh no! It's raining!",
    "ru": "Ой, нет! Идёт дождь!"
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Какая сегодня погода?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про погоду начинаем с *It's*: It's hot! It's sunny! Без It нельзя, и *a* не ставим.",
   "items": [
    {
     "names": [
      "Grandma",
      "Larry"
     ],
     "scene": "Ларри на каникулах у моря. Бабушка звонит ему.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Larry! What's the weather like?"
      },
      {
       "who": 1,
       "t": "Hi, Grandma! ___ sunny!",
       "opts": [
        {
         "t": "It's",
         "ok": true,
         "why": "Про погоду начинаем с *It's*: It's sunny!"
        },
        {
         "t": "Is",
         "why": "Пропало слово *It*. По-английски нужно *It's*: It's sunny!"
        },
        {
         "t": "It",
         "why": "Пропало *'s*. Нужно *It's* (it is): It's sunny!"
        }
       ]
      },
      {
       "who": 1,
       "t": "And it's hot! I can swim in the sea."
      },
      {
       "who": 0,
       "t": "How nice! ___ cold here.",
       "opts": [
        {
         "t": "It's",
         "ok": true,
         "why": "Про погоду — *It's*: It's cold here."
        },
        {
         "t": "It's a",
         "why": "*a* ставим перед одним предметом: a ball, a doll. Погода — не предмет: *It's cold*."
        },
        {
         "t": "Is",
         "why": "Пропало слово *It*. Нужно *It's*: It's cold here."
        }
       ]
      },
      {
       "who": 0,
       "t": "And now ___ raining!",
       "opts": [
        {
         "t": "it's",
         "ok": true,
         "why": "*it's raining* — «идёт дождь»."
        },
        {
         "t": "it",
         "why": "Пропало *'s*. Нужно *it's raining*."
        },
        {
         "t": "is",
         "why": "Пропало слово *it*. Нужно *it's raining*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Come to the sea, Grandma!"
      }
     ],
     "why": "Про погоду всегда начинаем с *It's*: It's sunny! It's cold! It's raining! Без *a*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Утро. Лулу смотрит в окно.",
      "lines": [
       {
        "who": 0,
        "t": "Good morning, Lulu! What's the weather like today?"
       },
       {
        "who": 1,
        "t": "Good morning! ___ windy!",
        "opts": [
         {
          "t": "It's",
          "ok": true,
          "why": "Про погоду начинаем с *It's*: It's windy!"
         },
         {
          "t": "Is",
          "why": "Пропало слово *It*. По-английски нужно *It's*: It's windy!"
         },
         {
          "t": "It",
          "why": "Пропало *'s*. Нужно *It's* (it is): It's windy!"
         }
        ]
       },
       {
        "who": 0,
        "t": "Brr! ___ cold too!",
        "opts": [
         {
          "t": "It's",
          "ok": true,
          "why": "Про погоду — *It's*: It's cold too!"
         },
         {
          "t": "It's a",
          "why": "*a* ставим перед одним предметом: a ball, a doll. Погода — не предмет: *It's cold*."
         },
         {
          "t": "Is",
          "why": "Пропало слово *It*. Нужно *It's*: It's cold too!"
         }
        ]
       },
       {
        "who": 1,
        "t": "And look! ___ raining!",
        "opts": [
         {
          "t": "It's",
          "ok": true,
          "why": "*It's raining* — «идёт дождь»."
         },
         {
          "t": "It",
          "why": "Пропало *'s*. Нужно *It's raining*."
         },
         {
          "t": "Is",
          "why": "Пропало слово *It*. Нужно *It's raining*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's play at home today!"
       }
      ],
      "why": "Про погоду всегда начинаем с *It's*: It's windy! It's cold! It's raining! Без *a*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Погода или предмет?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Про погоду — *It's* + погода (hot, cold), без *a*. Про предмет — *It's a* … (a ball) или *It's my* … .",
   "items": [
    {
     "cols": [
      "Погода",
      "Предмет"
     ],
     "cards": [
      {
       "t": "It's windy!",
       "c": 0,
       "why": "*windy* — ветрено. Это погода, поэтому без a."
      },
      {
       "t": "It's cold!",
       "c": 0,
       "why": "*cold* — холодно. Это погода, поэтому без a."
      },
      {
       "t": "It's raining!",
       "c": 0,
       "why": "*It's raining* — идёт дождь. Это погода."
      },
      {
       "t": "It's a ball.",
       "c": 1,
       "why": "*a ball* — мяч, предмет. Перед одним предметом — *a*."
      },
      {
       "t": "It's a doll.",
       "c": 1,
       "why": "*a doll* — кукла, предмет. Перед одним предметом — *a*."
      },
      {
       "t": "It's a hat.",
       "c": 1,
       "why": "*a hat* — шляпа, предмет. Перед одним предметом — *a*."
      }
     ],
     "why": "Про погоду: *It's* + погода, без a (It's cold!). Про предмет: *It's a* … (It's a ball.).",
     "retry": {
      "cols": [
       "Погода",
       "Предмет"
      ],
      "cards": [
       {
        "t": "It's sunny!",
        "c": 0,
        "why": "*sunny* — солнечно. Это погода, поэтому без a."
       },
       {
        "t": "It's hot today!",
        "c": 0,
        "why": "*hot* — жарко. Это погода, поэтому без a."
       },
       {
        "t": "It's windy today!",
        "c": 0,
        "why": "*windy* — ветрено. Это погода, поэтому без a."
       },
       {
        "t": "It's a teddy bear.",
        "c": 1,
        "why": "*a teddy bear* — мишка, предмет. Перед одним предметом — *a*."
       },
       {
        "t": "It's a car.",
        "c": 1,
        "why": "*a car* — машинка, предмет. Перед одним предметом — *a*."
       },
       {
        "t": "It's my jacket.",
        "c": 1,
        "why": "*my jacket* — моя куртка, предмет."
       }
      ],
      "why": "Про погоду: *It's* + погода, без a (It's sunny!). Про предмет: *It's a* … или *It's my* … ."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Какая погода?",
   "say": "Соедини картинку со словами.",
   "hint": "sunny — солнечно, hot — жарко, cold — холодно, windy — ветрено, raining — идёт дождь. И всегда впереди *It's*.",
   "items": [
    {
     "pairs": [
      {
       "l": "☀️ Солнечно!",
       "r": "It's sunny!",
       "why": "Солнечно — *It's sunny!*"
      },
      {
       "l": "🥵 Жарко!",
       "r": "It's hot!",
       "why": "Жарко — *It's hot!*"
      },
      {
       "l": "🥶 Холодно!",
       "r": "It's cold!",
       "why": "Холодно — *It's cold!*"
      },
      {
       "l": "💨 Ветрено!",
       "r": "It's windy!",
       "why": "Ветрено — *It's windy!*"
      },
      {
       "l": "🌧️ Идёт дождь!",
       "r": "It's raining!",
       "why": "Идёт дождь — *It's raining!*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "☀️ Сегодня солнечно.",
        "r": "It's sunny today.",
        "why": "Солнечно — *It's sunny* today."
       },
       {
        "l": "🥵 Сегодня жарко.",
        "r": "It's hot today.",
        "why": "Жарко — *It's hot* today."
       },
       {
        "l": "🥶 Сегодня холодно.",
        "r": "It's cold today.",
        "why": "Холодно — *It's cold* today."
       },
       {
        "l": "💨 Сегодня ветрено.",
        "r": "It's windy today.",
        "why": "Ветрено — *It's windy* today."
       },
       {
        "l": "🌧️ Ой, идёт дождь!",
        "r": "Oh, it's raining!",
        "why": "Идёт дождь — *it's raining*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Про погоду начинаем с *It's*: It's hot! It's sunny! Без It нельзя, и *a* не ставим. И не забудь *'s*: It's.",
   "items": [
    {
     "q": "Правильно ли сказано про погоду?",
     "rows": [
      {
       "s": "It's sunny!",
       "ok": true,
       "why": "It's + sunny — всё верно.",
       "brief": "It's + погода."
      },
      {
       "s": "Is hot!",
       "ok": false,
       "why": "Пропало слово *It*. Правильно: *It's hot!*",
       "brief": "Нужно It's: It's hot!"
      },
      {
       "s": "It's windy today!",
       "ok": true,
       "why": "It's + windy — всё верно.",
       "brief": "It's + погода."
      },
      {
       "s": "It cold!",
       "ok": false,
       "why": "Пропало *'s*. Правильно: *It's cold!*",
       "brief": "Нужно It's: It's cold!"
      },
      {
       "s": "It's raining!",
       "ok": true,
       "why": "It's raining — «Идёт дождь». Всё верно.",
       "brief": "It's raining — готовая фраза."
      }
     ],
     "why": "Про погоду всегда начинаем с *It's*: It's sunny! It's cold!",
     "retry": {
      "q": "Правильно ли сказано про погоду?",
      "rows": [
       {
        "s": "It's hot today!",
        "ok": true,
        "why": "It's + hot — всё верно.",
        "brief": "It's + погода."
       },
       {
        "s": "Is sunny!",
        "ok": false,
        "why": "Пропало слово *It*. Правильно: *It's sunny!*",
        "brief": "Нужно It's: It's sunny!"
       },
       {
        "s": "It windy!",
        "ok": false,
        "why": "Пропало *'s*. Правильно: *It's windy!*",
        "brief": "Нужно It's: It's windy!"
       },
       {
        "s": "It's cold!",
        "ok": true,
        "why": "It's + cold — всё верно.",
        "brief": "It's + погода."
       },
       {
        "s": "Oh no! It's raining!",
        "ok": true,
        "why": "It's raining — «Идёт дождь». Всё верно.",
        "brief": "It's raining — готовая фраза."
       }
      ],
      "why": "Про погоду всегда начинаем с *It's*: It's hot! It's windy!"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "say": "Три карточки правильные, одна — с ошибкой.",
   "hint": "Про погоду начинаем с *It's*: It's hot! It's sunny! Без It нельзя, и *a* не ставим.",
   "items": [
    {
     "q": "Какая карточка с ошибкой?",
     "cards": [
      {
       "t": "It's cold!",
       "why": "Всё верно: *It's* + погода."
      },
      {
       "t": "It's windy!",
       "why": "Всё верно: *It's* + погода."
      },
      {
       "t": "It's a hot!",
       "ok": true,
       "why": "Про погоду *a* не ставим. Правильно: *It's hot!*"
      },
      {
       "t": "It's raining!",
       "why": "Всё верно: *It's raining* — идёт дождь."
      }
     ],
     "why": "Погода — не предмет, поэтому без *a*: It's hot! It's cold!",
     "retry": {
      "q": "Какая карточка с ошибкой?",
      "cards": [
       {
        "t": "It's sunny!",
        "why": "Всё верно: *It's* + погода."
       },
       {
        "t": "It's a windy!",
        "ok": true,
        "why": "Про погоду *a* не ставим. Правильно: *It's windy!*"
       },
       {
        "t": "It's cold!",
        "why": "Всё верно: *It's* + погода."
       },
       {
        "t": "It's hot today!",
        "why": "Всё верно: *It's* + погода."
       }
      ],
      "why": "Погода — не предмет, поэтому без *a*: It's windy! It's sunny!"
     }
    },
    {
     "q": "Какая карточка с ошибкой?",
     "cards": [
      {
       "t": "Is cold!",
       "ok": true,
       "why": "Пропало слово *It*. Правильно: *It's cold!*"
      },
      {
       "t": "It's sunny!",
       "why": "Всё верно: *It's* + погода."
      },
      {
       "t": "It's windy today!",
       "why": "Всё верно: *It's* + погода."
      },
      {
       "t": "It's raining!",
       "why": "Всё верно: *It's raining* — идёт дождь."
      }
     ],
     "why": "Про погоду всегда начинаем с *It's*: It's cold! It's sunny!",
     "retry": {
      "q": "Какая карточка с ошибкой?",
      "cards": [
       {
        "t": "It's cold today!",
        "why": "Всё верно: *It's* + погода."
       },
       {
        "t": "It's hot!",
        "why": "Всё верно: *It's* + погода."
       },
       {
        "t": "It's windy!",
        "why": "Всё верно: *It's* + погода."
       },
       {
        "t": "It raining!",
        "ok": true,
        "why": "Пропало *'s*. Правильно: *It's raining!*"
       }
      ],
      "why": "Про погоду всегда начинаем с *It's*: It's raining! It's hot!"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сначала *It's*, потом погода.",
   "items": [
    {
     "ru": "Сегодня жарко!",
     "words": [
      "It's",
      "hot",
      "today"
     ],
     "extra": [
      "Is"
     ],
     "answer": "It's hot today!",
     "alt": [
      "Today it's hot!"
     ],
     "why": "Сначала *It's*, потом погода (hot). Today — в конце (можно и в самом начале: Today it's hot!).",
     "wrong": [
      {
       "a": "It's today hot",
       "why": "Сначала погода, потом today: *It's hot today!*"
      }
     ],
     "extraWhy": {
      "Is": "Без *It* нельзя: нужно *It's*, а не Is."
     },
     "retry": {
      "ru": "Сегодня ветрено!",
      "words": [
       "It's",
       "windy",
       "today"
      ],
      "extra": [
       "Is"
      ],
      "answer": "It's windy today!",
      "alt": [
       "Today it's windy!"
      ],
      "why": "Сначала *It's*, потом погода (windy). Today — в конце (можно и в самом начале: Today it's windy!).",
      "wrong": [
       {
        "a": "It's today windy",
        "why": "Сначала погода, потом today: *It's windy today!*"
       }
      ],
      "extraWhy": {
       "Is": "Без *It* нельзя: нужно *It's*, а не Is."
      }
     }
    },
    {
     "ru": "Солнечно и жарко!",
     "words": [
      "It's",
      "sunny",
      "and",
      "hot"
     ],
     "extra": [
      "It"
     ],
     "answer": "It's sunny and hot!",
     "alt": [
      "It's hot and sunny!"
     ],
     "why": "Сначала *It's*, потом погода: sunny and hot.",
     "wrong": [
      {
       "a": "Sunny and hot it's",
       "why": "*It's* стоит в начале: *It's sunny and hot!*"
      }
     ],
     "extraWhy": {
      "It": "Одного *It* мало — нужно *It's* (it is). А It's уже есть."
     },
     "retry": {
      "ru": "Холодно и ветрено!",
      "words": [
       "It's",
       "cold",
       "and",
       "windy"
      ],
      "extra": [
       "It"
      ],
      "answer": "It's cold and windy!",
      "alt": [
       "It's windy and cold!"
      ],
      "why": "Сначала *It's*, потом погода: cold and windy.",
      "wrong": [
       {
        "a": "Cold and windy it's",
        "why": "*It's* стоит в начале: *It's cold and windy!*"
       }
      ],
      "extraWhy": {
       "It": "Одного *It* мало — нужно *It's* (it is). А It's уже есть."
      }
     }
    }
   ]
  }
 ]
};
