/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-can-questions",
 "grade": 2,
 "group": "7-9",
 "module": "Module 3 · My Animals!",
 "topic": "can (ability)",
 "title": "Can you swim? Вопросы с can",
 "video": "7+/Can questions + actions.mp4",
 "memo": {
  "rule": "Спрашиваем «Ты умеешь…?» — ставим {p:Can} в начало: {p:Can} you swim?",
  "mistakes": [
   {
    "bad": "You can swim?",
    "good": "Can you swim?",
    "why": "В вопросе *can* — в начале."
   },
   {
    "bad": "Can you swim? — Yes, you can.",
    "good": "Can you swim? — Yes, I can.",
    "why": "Спросили тебя — отвечай про себя: *I*."
   },
   {
    "bad": "Can a bird sings?",
    "good": "Can a bird sing?",
    "why": "После *can* действие без -s."
   }
  ],
  "remember": "Спросили тебя (*you*) — отвечай *I*. Спросили про животное — отвечай *it*.",
  "note": "*Yes* — всегда с {g:can}, *No* — всегда с {r:can't}.",
  "examples": [
   {
    "en": "Can you jump? — Yes, I can.",
    "ru": "Ты умеешь прыгать? — Да."
   },
   {
    "en": "Can you fly? — No, I can't.",
    "ru": "Ты умеешь летать? — Нет."
   },
   {
    "en": "Can a horse run? — Yes, it can.",
    "ru": "Лошадь умеет бегать? — Да."
   },
   {
    "en": "Can a frog fly? — No, it can't.",
    "ru": "Лягушка умеет летать? — Нет."
   }
  ],
  "tables": [
   {
    "title": "Спрашивают тебя",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Вопрос",
      "{p:Can} you jump?\nТы умеешь прыгать?"
     ],
     [
      "{g:Да}",
      "Yes, *I* {g:can}.\nДа, умею."
     ],
     [
      "{r:Нет}",
      "No, *I* {r:can't}.\nНет, не умею."
     ]
    ]
   },
   {
    "title": "Спрашивают про животное",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Вопрос",
      "{p:Can} a frog swim?\nЛягушка умеет плавать?"
     ],
     [
      "{g:Да}",
      "Yes, *it* {g:can}.\nДа, умеет."
     ],
     [
      "{r:Нет}",
      "No, *it* {r:can't}.\nНет, не умеет."
     ]
    ]
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Что ты умеешь?",
   "say": "Выбери ответ для каждого пропуска.",
   "hint": "В вопросе *can* стоит в начале. Ответ: Yes или No + *I* или *it* + *can* или *can't*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Lulu"
     ],
     "scene": "Нэнни Шайн спрашивает Лулу, что она умеет.",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, ___ swim?",
       "opts": [
        {
         "t": "can you",
         "ok": true,
         "why": "Это вопрос — *can* встаёт в начало, перед you: Can you …?"
        },
        {
         "t": "you can",
         "why": "*you can* — так говорят «ты умеешь». А здесь вопрос, значит *can* — в начале: can you …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, ___! I can swim like a fish.",
       "opts": [
        {
         "t": "I can",
         "ok": true,
         "why": "Спросили тебя (Can you…?) — отвечаешь про себя: Yes, *I can*."
        },
        {
         "t": "you can",
         "why": "Спросили тебя — отвечаешь про себя, с *I*: Yes, I can."
        },
        {
         "t": "I can't",
         "why": "*Yes* — это «да», поэтому *can*: Yes, I can. *can't* — для ответа No."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can you climb trees?"
      },
      {
       "who": 1,
       "t": "No, ___. But Chuckles can!",
       "opts": [
        {
         "t": "I can't",
         "ok": true,
         "why": "*No* — «нет, не умею», поэтому *can't*: No, I can't."
        },
        {
         "t": "I can",
         "why": "*can* — «умею». А ответ начинается с No — значит *can't*: No, I can't."
        }
       ]
      },
      {
       "who": 1,
       "t": "Nanny Shine, can a frog fly?"
      },
      {
       "who": 0,
       "t": "No, ___ can't. But it can jump!",
       "opts": [
        {
         "t": "it",
         "ok": true,
         "why": "Про животное говорим *it*: No, it can't."
        },
        {
         "t": "I",
         "why": "*I* — это «я». А спросили про лягушку — говорим *it*."
        },
        {
         "t": "you",
         "why": "*you* — это «ты». А спросили про лягушку — говорим *it*."
        }
       ]
      }
     ],
     "why": "Вопрос: *Can* + кто + действие? Ответ: Yes, I can. / No, I can't. Про животное — *it*: No, it can't.",
     "retry": {
      "names": [
       "Grandpa",
       "Larry"
      ],
      "scene": "Дедушка и Ларри гуляют в парке. Что умеет Ларри?",
      "lines": [
       {
        "who": 0,
        "t": "Larry, ___ jump?",
        "opts": [
         {
          "t": "can you",
          "ok": true,
          "why": "Это вопрос — *can* встаёт в начало, перед you: Can you …?"
         },
         {
          "t": "you can",
          "why": "*you can* — так говорят «ты умеешь». А здесь вопрос, значит *can* — в начале: can you …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, ___! I can jump like a frog.",
        "opts": [
         {
          "t": "I can",
          "ok": true,
          "why": "Спросили тебя (Can you…?) — отвечаешь про себя: Yes, *I can*."
         },
         {
          "t": "you can",
          "why": "Спросили тебя — отвечаешь про себя, с *I*: Yes, I can."
         },
         {
          "t": "I can't",
          "why": "*Yes* — это «да», поэтому *can*: Yes, I can. *can't* — для ответа No."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can you fly?"
       },
       {
        "who": 1,
        "t": "No, ___. But a bird can!",
        "opts": [
         {
          "t": "I can't",
          "ok": true,
          "why": "*No* — «нет, не умею», поэтому *can't*: No, I can't."
         },
         {
          "t": "I can",
          "why": "*can* — «умею». А ответ начинается с No — значит *can't*: No, I can't."
         }
        ]
       },
       {
        "who": 1,
        "t": "Grandpa, can a fish walk?"
       },
       {
        "who": 0,
        "t": "No, ___ can't. But it can swim!",
        "opts": [
         {
          "t": "it",
          "ok": true,
          "why": "Про животное говорим *it*: No, it can't."
         },
         {
          "t": "I",
          "why": "*I* — это «я». А спросили про рыбу — говорим *it*."
         },
         {
          "t": "you",
          "why": "*you* — это «ты». А спросили про рыбу — говорим *it*."
         }
        ]
       }
      ],
      "why": "Вопрос: *Can* + кто + действие? Ответ: Yes, I can. / No, I can't. Про животное — *it*: No, it can't."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди вопрос с ошибкой",
   "say": "Три вопроса составлены правильно, один — нет.",
   "hint": "Вопрос: *Can* + кто + действие? После can действие без -s.",
   "items": [
    {
     "q": "Какой вопрос составлен *неправильно*?",
     "cards": [
      {
       "t": "Can you swim?",
       "why": "Правильно: Can + you + swim?"
      },
      {
       "t": "Can a bird fly?",
       "why": "Правильно: Can + a bird + fly?"
      },
      {
       "t": "Can a fish walk?",
       "why": "Вопрос составлен правильно: Can + a fish + walk? А ответ на него — No, it can't."
      },
      {
       "t": "Can you dances?",
       "ok": true,
       "why": "После *can* действие без -s: Can you *dance*?"
      }
     ],
     "why": "Вопрос: *Can* + кто + действие без -s? Can you dance? Can a fish walk?",
     "retry": {
      "q": "Какой вопрос составлен *неправильно*?",
      "cards": [
       {
        "t": "Can you jump?",
        "why": "Правильно: Can + you + jump?"
       },
       {
        "t": "Can a horse run?",
        "why": "Правильно: Can + a horse + run?"
       },
       {
        "t": "Can a frog fly?",
        "why": "Вопрос составлен правильно: Can + a frog + fly? А ответ на него — No, it can't."
       },
       {
        "t": "Can a bird sings?",
        "ok": true,
        "why": "После *can* действие без -s: Can a bird *sing*?"
       }
      ],
      "why": "Вопрос: *Can* + кто + действие без -s? Can a bird sing? Can a frog fly?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос или ответ",
   "say": "Одно слово лишнее!",
   "hint": "Вопрос начинается с *can*. Короткий ответ: Yes или No, потом *I* или *it*, потом can или can't.",
   "items": [
    {
     "ru": "Ты умеешь плавать?",
     "words": [
      "Can",
      "you",
      "swim"
     ],
     "extra": [
      "to"
     ],
     "answer": "Can you swim?",
     "why": "Вопрос: *Can* → кто (*you*) → действие (*swim*)?",
     "wrong": [
      {
       "a": "You can swim",
       "why": "Так получилось «Ты умеешь плавать». В вопросе *can* стоит в начале: Can you swim?"
      }
     ],
     "extraWhy": {
      "to": "После *can* не нужно to: Can you *swim*?"
     },
     "retry": {
      "ru": "Ты умеешь петь?",
      "words": [
       "Can",
       "you",
       "sing"
      ],
      "extra": [
       "to"
      ],
      "answer": "Can you sing?",
      "why": "Вопрос: *Can* → кто (*you*) → действие (*sing*)?",
      "wrong": [
       {
        "a": "You can sing",
        "why": "Так получилось «Ты умеешь петь». В вопросе *can* стоит в начале: Can you sing?"
       }
      ],
      "extraWhy": {
       "to": "После *can* не нужно to: Can you *sing*?"
      }
     }
    },
    {
     "ru": "Лошадь умеет прыгать?",
     "words": [
      "Can",
      "a",
      "horse",
      "jump"
     ],
     "extra": [
      "jumps"
     ],
     "answer": "Can a horse jump?",
     "why": "Вопрос: *Can* → кто (*a horse*) → действие (*jump*)?",
     "wrong": [
      {
       "a": "A horse can jump",
       "why": "Так получилось «Лошадь умеет прыгать». В вопросе *can* стоит в начале: Can a horse jump?"
      }
     ],
     "extraWhy": {
      "jumps": "После *can* действие без -s: Can a horse *jump*?"
     },
     "retry": {
      "ru": "Птица умеет петь?",
      "words": [
       "Can",
       "a",
       "bird",
       "sing"
      ],
      "extra": [
       "sings"
      ],
      "answer": "Can a bird sing?",
      "why": "Вопрос: *Can* → кто (*a bird*) → действие (*sing*)?",
      "wrong": [
       {
        "a": "A bird can sing",
        "why": "Так получилось «Птица умеет петь». В вопросе *can* стоит в начале: Can a bird sing?"
       }
      ],
      "extraWhy": {
       "sings": "После *can* действие без -s: Can a bird *sing*?"
      }
     }
    },
    {
     "ru": "Can you fly? — Нет, не умею.",
     "words": [
      "No",
      "I",
      "can't"
     ],
     "extra": [
      "you"
     ],
     "answer": "No, I can't.",
     "why": "Спросили тебя — отвечаешь про себя: *No, I can't.*",
     "extraWhy": {
      "you": "Спросили тебя (Can you…?) — отвечаешь про себя, с *I*: No, I can't."
     },
     "retry": {
      "ru": "Can a frog jump? — Да, умеет.",
      "words": [
       "Yes",
       "it",
       "can"
      ],
      "extra": [
       "I"
      ],
      "answer": "Yes, it can.",
      "why": "Спросили про лягушку — отвечаем с *it*: *Yes, it can.*",
      "extraWhy": {
       "I": "*I* — это «я». Про лягушку говорим *it*: Yes, it can."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли ответили?",
   "hint": "Вспомни, что умеет животное в жизни. Про животное отвечаем с *it*, про себя — с *I*.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Can a fish swim? — Yes, it can.",
       "ok": true,
       "why": "Верно: рыба умеет плавать. Про животное отвечаем с *it*: Yes, it can.",
       "brief": "Рыба умеет плавать — Yes, it can."
      },
      {
       "s": "Can a horse fly? — Yes, it can.",
       "ok": false,
       "why": "Лошадь не умеет летать. Правильно: *No, it can't.*",
       "brief": "Лошадь не летает — No, it can't."
      },
      {
       "s": "Can a bird fly? — No, it can't.",
       "ok": false,
       "why": "Птица умеет летать. Правильно: *Yes, it can.*",
       "brief": "Птица летает — Yes, it can."
      },
      {
       "s": "Can a frog jump? — Yes, it can.",
       "ok": true,
       "why": "Лягушка умеет прыгать: Yes, it can.",
       "brief": "Лягушка прыгает — Yes, it can."
      },
      {
       "s": "Can you swim? — Yes, you can.",
       "ok": false,
       "why": "Спросили тебя — отвечаешь про себя, с *I*: Yes, I can.",
       "brief": "Про себя — *I*: Yes, I can."
      }
     ],
     "why": "Да — *Yes, it can.* Нет — *No, it can't.* Спросили тебя — отвечаешь с *I*: Yes, I can.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Can a chimp climb? — Yes, it can.",
        "ok": true,
        "why": "Шимпанзе умеет лазать: Yes, it can.",
        "brief": "Шимпанзе лазает — Yes, it can."
       },
       {
        "s": "Can a fish run? — Yes, it can.",
        "ok": false,
        "why": "Рыба не умеет бегать. Правильно: *No, it can't.*",
        "brief": "Рыба не бегает — No, it can't."
       },
       {
        "s": "Can a horse run? — No, it can't.",
        "ok": false,
        "why": "Лошадь умеет бегать. Правильно: *Yes, it can.*",
        "brief": "Лошадь бегает — Yes, it can."
       },
       {
        "s": "Can a frog fly? — No, it can't.",
        "ok": true,
        "why": "Лягушка не умеет летать: No, it can't.",
        "brief": "Лягушка не летает — No, it can't."
       },
       {
        "s": "Can you jump? — No, you can't.",
        "ok": false,
        "why": "Спросили тебя — отвечаешь про себя, с *I*: No, I can't.",
        "brief": "Про себя — *I*: No, I can't."
       }
      ],
      "why": "Да — *Yes, it can.* Нет — *No, it can't.* Спросили тебя — отвечаешь с *I*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Yes или No?",
   "say": "Разложи вопросы: какой ответ правильный?",
   "hint": "Вспомни, что это животное умеет в жизни. Умеет — *Yes, it can*. Не умеет — *No, it can't*.",
   "items": [
    {
     "cols": [
      "*Yes, it can.*",
      "*No, it can't.*"
     ],
     "why": "Животное умеет — *Yes, it can.* Не умеет — *No, it can't.*",
     "cards": [
      {
       "t": "Can a frog jump?",
       "c": 0,
       "why": "Лягушка умеет прыгать — *Yes, it can.*"
      },
      {
       "t": "Can a dog run?",
       "c": 0,
       "why": "Собака умеет бегать — *Yes, it can.*"
      },
      {
       "t": "Can a chimp climb?",
       "c": 0,
       "why": "Шимпанзе умеет лазать — *Yes, it can.*"
      },
      {
       "t": "Can a bird fly?",
       "c": 0,
       "why": "Птица умеет летать — *Yes, it can.*"
      },
      {
       "t": "Can a dog fly?",
       "c": 1,
       "why": "Собака не умеет летать — *No, it can't.*"
      },
      {
       "t": "Can a fish walk?",
       "c": 1,
       "why": "Рыба не умеет ходить — *No, it can't.*"
      },
      {
       "t": "Can a horse climb trees?",
       "c": 1,
       "why": "Лошадь не умеет лазать по деревьям — *No, it can't.*"
      }
     ],
     "retry": {
      "cols": [
       "*Yes, it can.*",
       "*No, it can't.*"
      ],
      "why": "Животное умеет — *Yes, it can.* Не умеет — *No, it can't.*",
      "cards": [
       {
        "t": "Can a fish swim?",
        "c": 0,
        "why": "Рыба умеет плавать — *Yes, it can.*"
       },
       {
        "t": "Can a horse run?",
        "c": 0,
        "why": "Лошадь умеет бегать — *Yes, it can.*"
       },
       {
        "t": "Can a cat climb trees?",
        "c": 0,
        "why": "Кошка умеет лазать по деревьям — *Yes, it can.*"
       },
       {
        "t": "Can a frog swim?",
        "c": 0,
        "why": "Лягушка умеет плавать — *Yes, it can.*"
       },
       {
        "t": "Can a frog fly?",
        "c": 1,
        "why": "Лягушка не умеет летать — *No, it can't.*"
       },
       {
        "t": "Can a fish run?",
        "c": 1,
        "why": "Рыба не умеет бегать — *No, it can't.*"
       },
       {
        "t": "Can a chimp fly?",
        "c": 1,
        "why": "Шимпанзе не умеет летать — *No, it can't.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Соедини вопрос с правильным ответом.",
   "hint": "Спросили тебя (*you*) — ответ с *I*. Спросили про животное — ответ с *it*. Подумай, умеет или нет.",
   "items": [
    {
     "pairs": [
      {
       "l": "Can you fly?",
       "r": "No, I can't.",
       "why": "Спросили тебя — ответ с *I*. Люди не умеют летать: No, I can't."
      },
      {
       "l": "Can you jump?",
       "r": "Yes, I can.",
       "why": "Спросили тебя — ответ с *I*. Прыгать ты умеешь: Yes, I can."
      },
      {
       "l": "Can a bird fly?",
       "r": "Yes, it can.",
       "why": "Спросили про птицу — ответ с *it*. Птица летает: Yes, it can."
      },
      {
       "l": "Can a fish walk?",
       "r": "No, it can't.",
       "why": "Спросили про рыбу — ответ с *it*. Рыба не ходит: No, it can't."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Can you fly like a bird?",
        "r": "No, I can't.",
        "why": "Спросили тебя — ответ с *I*. Люди не умеют летать: No, I can't."
       },
       {
        "l": "Can you run?",
        "r": "Yes, I can.",
        "why": "Спросили тебя — ответ с *I*. Бегать ты умеешь: Yes, I can."
       },
       {
        "l": "Can a horse run?",
        "r": "Yes, it can.",
        "why": "Спросили про лошадь — ответ с *it*. Лошадь бегает: Yes, it can."
       },
       {
        "l": "Can a horse fly?",
        "r": "No, it can't.",
        "why": "Спросили про лошадь — ответ с *it*. Лошадь не летает: No, it can't."
       }
      ]
     }
    }
   ]
  }
 ]
};
