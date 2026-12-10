/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-can-ability",
 "grade": 2,
 "group": "7-9",
 "module": "Module 3 · My Animals!",
 "topic": "can (ability)",
 "title": "can и can't: умею — не умею",
 "memo": {
  "rule": "{g:can} — «умею», {r:can't} — «не умею». Это слово одно для всех: I can, Larry can, a frog can. После него сразу действие.",
  "table": {
   "head": [
    "{g:can} — умеет",
    "{r:can't} — не умеет"
   ],
   "rows": [
    [
     "I {g:can} swim.\nЯ умею плавать.",
     "I {r:can't} fly.\nЯ не умею летать."
    ],
    [
     "Larry {g:can} dance.\nЛарри умеет танцевать.",
     "Larry {r:can't} sing.\nЛарри не умеет петь."
    ],
    [
     "A frog {g:can} jump.\nЛягушка умеет прыгать.",
     "A frog {r:can't} fly.\nЛягушка не умеет летать."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Lulu cans sing.",
    "good": "Lulu can sing.",
    "why": "*can* одно для всех — без -s."
   },
   {
    "bad": "A frog can jumps.",
    "good": "A frog can jump.",
    "why": "После *can* действие без -s."
   },
   {
    "bad": "A fish can to swim.",
    "good": "A fish can swim.",
    "why": "После *can* не нужно to."
   }
  ],
  "remember": "{g:can} / {r:can't} + действие — и всё! Без to и без -s.",
  "examples": [
   {
    "en": "I can jump like a frog.",
    "ru": "Я умею прыгать, как лягушка."
   },
   {
    "en": "Larry can dance.",
    "ru": "Ларри умеет танцевать."
   },
   {
    "en": "A fish can swim. It can't walk.",
    "ru": "Рыба умеет плавать. Она не умеет ходить."
   },
   {
    "en": "Chuckles can climb, but he can't fly.",
    "ru": "Чаклз умеет лазать, но не умеет летать."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Умею или не умею?",
   "say": "Соедини английское предложение с русским.",
   "hint": "*can* — умеет. *can't* — не умеет.",
   "items": [
    {
     "pairs": [
      {
       "l": "I can swim.",
       "r": "Я умею плавать.",
       "why": "*can* — умею: I can swim — я умею плавать."
      },
      {
       "l": "I can't swim.",
       "r": "Я не умею плавать.",
       "why": "*can't* — не умею: I can't swim — я не умею плавать."
      },
      {
       "l": "Lulu can sing.",
       "r": "Лулу умеет петь.",
       "why": "*can* — умеет: Lulu can sing — Лулу умеет петь."
      },
      {
       "l": "Lulu can't dance.",
       "r": "Лулу не умеет танцевать.",
       "why": "*can't* — не умеет: Lulu can't dance — Лулу не умеет танцевать."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I can climb trees.",
        "r": "Я умею лазать по деревьям.",
        "why": "*can* — умею: I can climb trees — я умею лазать по деревьям."
       },
       {
        "l": "I can't climb trees.",
        "r": "Я не умею лазать по деревьям.",
        "why": "*can't* — не умею: I can't climb trees — я не умею лазать по деревьям."
       },
       {
        "l": "Larry can jump.",
        "r": "Ларри умеет прыгать.",
        "why": "*can* — умеет: Larry can jump — Ларри умеет прыгать."
       },
       {
        "l": "Larry can't sing.",
        "r": "Ларри не умеет петь.",
        "why": "*can't* — не умеет: Larry can't sing — Ларри не умеет петь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Животные: умеет или нет?",
   "say": "Разложи по столбикам: умеет животное это делать или нет?",
   "hint": "Вспомни, что это животное умеет в жизни. Умеет — *can*, не умеет — *can't*.",
   "items": [
    {
     "cols": [
      "*can* — умеет",
      "*can't* — не умеет"
     ],
     "why": "*can* — что животное умеет. *can't* — чего оно не умеет.",
     "cards": [
      {
       "t": "bird — fly",
       "c": 0,
       "why": "Птица умеет летать: A bird *can* fly."
      },
      {
       "t": "frog — jump",
       "c": 0,
       "why": "Лягушка умеет прыгать: A frog *can* jump."
      },
      {
       "t": "fish — swim",
       "c": 0,
       "why": "Рыба умеет плавать: A fish *can* swim."
      },
      {
       "t": "horse — run",
       "c": 0,
       "why": "Лошадь умеет бегать: A horse *can* run."
      },
      {
       "t": "fish — walk",
       "c": 1,
       "why": "Рыба не умеет ходить: A fish *can't* walk."
      },
      {
       "t": "horse — fly",
       "c": 1,
       "why": "Лошадь не умеет летать: A horse *can't* fly."
      },
      {
       "t": "frog — fly",
       "c": 1,
       "why": "Лягушка не умеет летать: A frog *can't* fly."
      }
     ],
     "retry": {
      "cols": [
       "*can* — умеет",
       "*can't* — не умеет"
      ],
      "why": "*can* — что животное умеет. *can't* — чего оно не умеет.",
      "cards": [
       {
        "t": "chimp — climb",
        "c": 0,
        "why": "Шимпанзе умеет лазать: A chimp *can* climb."
       },
       {
        "t": "dog — run",
        "c": 0,
        "why": "Собака умеет бегать: A dog *can* run."
       },
       {
        "t": "frog — swim",
        "c": 0,
        "why": "Лягушка умеет плавать: A frog *can* swim."
       },
       {
        "t": "bird — sing",
        "c": 0,
        "why": "Птица умеет петь: A bird *can* sing."
       },
       {
        "t": "fish — run",
        "c": 1,
        "why": "Рыба не умеет бегать: A fish *can't* run."
       },
       {
        "t": "dog — fly",
        "c": 1,
        "why": "Собака не умеет летать: A dog *can't* fly."
       },
       {
        "t": "horse — climb trees",
        "c": 1,
        "why": "Лошадь не умеет лазать по деревьям: A horse *can't* climb trees."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После *can* и *can't* сразу идёт действие — без -s и без to. *can* одинаковое для всех.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Larry can dance.",
       "ok": true,
       "why": "Всё верно: *can* + действие: Larry can dance.",
       "brief": "*can* + dance — верно."
      },
      {
       "s": "Lulu cans sing.",
       "ok": false,
       "why": "*can* не меняется, -s к нему не добавляем: Lulu *can* sing.",
       "brief": "Не cans, а *can*."
      },
      {
       "s": "A frog can jumps.",
       "ok": false,
       "why": "После *can* действие без -s: A frog can *jump*.",
       "brief": "После can — *jump* без -s."
      },
      {
       "s": "I can't fly.",
       "ok": true,
       "why": "Всё верно: *can't* + действие. «Я не умею летать».",
       "brief": "*can't* + fly — верно."
      },
      {
       "s": "A fish can to swim.",
       "ok": false,
       "why": "После *can* не ставим to: A fish can *swim*.",
       "brief": "Без to: can *swim*."
      },
      {
       "s": "Chuckles can climb.",
       "ok": true,
       "why": "Всё верно: *can* + действие: Chuckles can climb.",
       "brief": "*can* + climb — верно."
      }
     ],
     "why": "*can* / *can't* + действие. Без -s, без to. *can* одинаковое для всех.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Lulu can sing.",
        "ok": true,
        "why": "Всё верно: *can* + действие: Lulu can sing.",
        "brief": "*can* + sing — верно."
       },
       {
        "s": "Larry cans jump.",
        "ok": false,
        "why": "*can* не меняется, -s к нему не добавляем: Larry *can* jump.",
        "brief": "Не cans, а *can*."
       },
       {
        "s": "A horse can runs.",
        "ok": false,
        "why": "После *can* действие без -s: A horse can *run*.",
        "brief": "После can — *run* без -s."
       },
       {
        "s": "A fish can't walk.",
        "ok": true,
        "why": "Всё верно: *can't* + действие. «Рыба не умеет ходить».",
        "brief": "*can't* + walk — верно."
       },
       {
        "s": "I can to dance.",
        "ok": false,
        "why": "После *can* не ставим to: I can *dance*.",
        "brief": "Без to: can *dance*."
       },
       {
        "s": "A bird can fly.",
        "ok": true,
        "why": "Всё верно: *can* + действие: A bird can fly.",
        "brief": "*can* + fly — верно."
       }
      ],
      "why": "*can* / *can't* + действие. Без -s, без to. *can* одинаковое для всех."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Сначала — кто, потом *can* или *can't*, потом действие.",
   "items": [
    {
     "ru": "Я умею прыгать, как лягушка.",
     "words": [
      "I",
      "can",
      "jump",
      "like",
      "a",
      "frog"
     ],
     "extra": [
      "to"
     ],
     "answer": "I can jump like a frog.",
     "why": "Кто (*I*) → *can* → действие (*jump*). to после can не нужно.",
     "wrong": [
      {
       "a": "Can I jump like a frog",
       "why": "Так получился вопрос «Я умею…?». А нам нужно сказать «я умею»: *I can* jump …"
      }
     ],
     "extraWhy": {
      "to": "После *can* сразу действие, без to: I can *jump*."
     },
     "retry": {
      "ru": "Я умею плавать, как рыба.",
      "words": [
       "I",
       "can",
       "swim",
       "like",
       "a",
       "fish"
      ],
      "extra": [
       "to"
      ],
      "answer": "I can swim like a fish.",
      "why": "Кто (*I*) → *can* → действие (*swim*). to после can не нужно.",
      "wrong": [
       {
        "a": "Can I swim like a fish",
        "why": "Так получился вопрос «Я умею…?». А нам нужно сказать «я умею»: *I can* swim …"
       }
      ],
      "extraWhy": {
       "to": "После *can* сразу действие, без to: I can *swim*."
      }
     }
    },
    {
     "ru": "Рыба не умеет ходить.",
     "words": [
      "A",
      "fish",
      "can't",
      "walk"
     ],
     "extra": [
      "walks"
     ],
     "answer": "A fish can't walk.",
     "why": "Кто (*a fish*) → *can't* → действие без -s (*walk*).",
     "extraWhy": {
      "walks": "После *can't* действие без -s: can't *walk*."
     },
     "retry": {
      "ru": "Лошадь не умеет летать.",
      "words": [
       "A",
       "horse",
       "can't",
       "fly"
      ],
      "extra": [
       "flies"
      ],
      "answer": "A horse can't fly.",
      "why": "Кто (*a horse*) → *can't* → действие без -s (*fly*).",
      "extraWhy": {
       "flies": "После *can't* действие без -s: can't *fly*."
      }
     }
    },
    {
     "ru": "Ларри умеет танцевать.",
     "words": [
      "Larry",
      "can",
      "dance"
     ],
     "extra": [
      "cans"
     ],
     "answer": "Larry can dance.",
     "why": "Кто (*Larry*) → *can* → действие (*dance*).",
     "extraWhy": {
      "cans": "*can* не меняется: Larry *can*, а не cans."
     },
     "retry": {
      "ru": "Лулу умеет петь.",
      "words": [
       "Lulu",
       "can",
       "sing"
      ],
      "extra": [
       "cans"
      ],
      "answer": "Lulu can sing.",
      "why": "Кто (*Lulu*) → *can* → действие (*sing*).",
      "extraWhy": {
       "cans": "*can* не меняется: Lulu *can*, а не cans."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Что лишнее?",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Вспомни, что это животное умеет в жизни, а что — нет.",
   "items": [
    {
     "q": "*A horse can't …*",
     "cards": [
      {
       "t": "fly",
       "why": "Лошадь не умеет летать: A horse can't fly. Подходит."
      },
      {
       "t": "sing",
       "why": "Лошадь не умеет петь: A horse can't sing. Подходит."
      },
      {
       "t": "climb trees",
       "why": "Лошадь не умеет лазать по деревьям: A horse can't climb trees. Подходит."
      },
      {
       "t": "run",
       "ok": true,
       "why": "Лошадь *умеет* бегать! Значит, A horse *can* run, а не can't."
      }
     ],
     "why": "*can't* — то, чего животное не умеет. Бегать лошадь умеет: A horse can run.",
     "retry": {
      "q": "*A fish can't …*",
      "cards": [
       {
        "t": "walk",
        "why": "Рыба не умеет ходить: A fish can't walk. Подходит."
       },
       {
        "t": "run",
        "why": "Рыба не умеет бегать: A fish can't run. Подходит."
       },
       {
        "t": "climb trees",
        "why": "Рыба не умеет лазать по деревьям: A fish can't climb trees. Подходит."
       },
       {
        "t": "swim",
        "ok": true,
        "why": "Рыба *умеет* плавать! Значит, A fish *can* swim, а не can't."
       }
      ],
      "why": "*can't* — то, чего животное не умеет. Плавать рыба умеет: A fish can swim."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди, что умеют делать",
   "hint": "То, что умеют делать, стоит после *can*. То, чего не умеют, — после *can't*.",
   "items": [
    {
     "task": "Нажми на всё, что Чаклз *умеет* делать.",
     "text": "Chuckles is a monkey. He can climb and he can jump. He can't fly. He can run, but he can't dance!",
     "ok": [
      6,
      10,
      16
     ],
     "notes": {
      "13": "*fly* стоит после *can't* — летать Чаклз не умеет.",
      "20": "*dance* стоит после *can't* — танцевать Чаклз не умеет.",
      "5": "*can* — это «умеет», а само действие — следующее слово.",
      "9": "*can* — это «умеет», а само действие — следующее слово.",
      "15": "*can* — это «умеет», а само действие — следующее слово."
     },
     "why": "Чаклз умеет: *climb, jump, run* — они стоят после can. Не умеет: fly, dance — они стоят после can't.",
     "retry": {
      "task": "Нажми на всё, что лошадь *умеет* делать.",
      "text": "Grandpa has got a horse. It can run and it can jump. It can't fly. It can't climb trees, but it can swim!",
      "ok": [
       7,
       11,
       22
      ],
      "notes": {
       "14": "*fly* стоит после *can't* — летать лошадь не умеет.",
       "17": "*climb* стоит после *can't* — лазать по деревьям лошадь не умеет.",
       "6": "*can* — это «умеет», а само действие — следующее слово.",
       "10": "*can* — это «умеет», а само действие — следующее слово.",
       "21": "*can* — это «умеет», а само действие — следующее слово."
      },
      "why": "Лошадь умеет: *run, jump, swim* — они стоят после can. Не умеет: fly, climb — они стоят после can't."
     }
    }
   ]
  }
 ]
};
