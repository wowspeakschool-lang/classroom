/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-can-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "can (ability)",
 "title": "Can it swim? Yes, it can",
 "video": "7+/Can questions + actions.mp4",
 "memo": {
  "rule": "Спрашиваем «умеет ли?» — ставим {p:Can} *в начало*. Отвечаем коротко: Yes, … {g:can}. / No, … {r:can't}.",
  "table": {
   "head": [
    "Вопрос",
    "{g:Да}",
    "{r:Нет}"
   ],
   "rows": [
    [
     "{p:Can} *you* swim?\nТы умеешь плавать?",
     "Yes, *I* {g:can}.",
     "No, *I* {r:can't}."
    ],
    [
     "{p:Can} *Larry* sing?\nЛарри умеет петь?",
     "Yes, *he* {g:can}.",
     "No, *he* {r:can't}."
    ],
    [
     "{p:Can} *Lulu* dance?\nЛулу умеет танцевать?",
     "Yes, *she* {g:can}.",
     "No, *she* {r:can't}."
    ],
    [
     "{p:Can} *a frog* jump?\nЛягушка умеет прыгать?",
     "Yes, *it* {g:can}.",
     "No, *it* {r:can't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Кто в вопросе — кто в ответе",
    "head": [
     "Спросили про…",
     "Отвечаем"
    ],
    "rows": [
     [
      "*you* — тебя",
      "*I*"
     ],
     [
      "Larry, папу — мальчика или мужчину",
      "*he*"
     ],
     [
      "Lulu, Nanny Shine, маму — девочку или женщину",
      "*she*"
     ],
     [
      "a frog, a horse — животное",
      "*it*"
     ],
     [
      "Larry and Lulu, chimps — многих",
      "*they*"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You can swim?",
    "good": "Can you swim?",
    "why": "В вопросе *Can* — первым."
   },
   {
    "bad": "Can a frog jumps?",
    "good": "Can a frog jump?",
    "why": "После *can* действие без -s."
   },
   {
    "bad": "Can Larry swim? — Yes, she can.",
    "good": "Can Larry swim? — Yes, he can.",
    "why": "Ларри — мальчик: *he*."
   }
  ],
  "remember": "В коротком ответе действие не повторяем: Yes, it {g:can}. No, it {r:can't}.\n*Yes* — с {g:can}, *No* — с {r:can't}.",
  "examples": [
   {
    "en": "Can you climb trees? — Yes, I can.",
    "ru": "Ты умеешь лазать по деревьям? — Да, умею."
   },
   {
    "en": "Can Lulu sing? — Yes, she can.",
    "ru": "Лулу умеет петь? — Да, умеет."
   },
   {
    "en": "Can a fish walk? — No, it can't.",
    "ru": "Рыба умеет ходить? — Нет, не умеет."
   },
   {
    "en": "Can chimps swim? — No, they can't.",
    "ru": "Шимпанзе умеют плавать? — Нет, не умеют."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Интервью с Чаклзом",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "В вопросе *Can* — первым. Отвечаем: Yes, … *can*. / No, … *can't*. Про девочку — *she*, про мальчика — *he*.",
   "items": [
    {
     "names": [
      "Larry",
      "Chuckles"
     ],
     "scene": "Ларри берёт интервью у Чаклза для школьной газеты.",
     "lines": [
      {
       "who": 0,
       "t": "Chuckles, ___ climb trees?",
       "opts": [
        {
         "t": "can you",
         "ok": true,
         "why": "В вопросе *Can* стоит первым: *Can you* climb trees?"
        },
        {
         "t": "you can",
         "why": "Так получилось «ты умеешь» — это не вопрос. В вопросе *Can* стоит первым: *Can you* climb trees?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. I'm a very good climber!",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Спросили с *can* — и отвечаем с *can*: Yes, I can."
        },
        {
         "t": "am",
         "why": "*am* сюда не подходит: спросили с *can* — и отвечаем с *can*: Yes, I can."
        },
        {
         "t": "can't",
         "why": "*Yes* — всегда с *can*: Yes, I can. *can't* идёт с No."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can you fly?"
      },
      {
       "who": 1,
       "t": "No, I ___. I haven't got wings!",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "*No* — всегда с *can't*: No, I can't."
        },
        {
         "t": "can",
         "why": "*No* — всегда с *can't*: No, I can't. *can* идёт с Yes."
        },
        {
         "t": "don't can",
         "why": "Так не говорят. *No* — всегда с *can't*: No, I can't."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can Lulu climb trees?"
      },
      {
       "who": 1,
       "t": "Yes, ___ can! Look at her!",
       "opts": [
        {
         "t": "she",
         "ok": true,
         "why": "Лулу — девочка: *she*. Yes, she can."
        },
        {
         "t": "he",
         "why": "*he* — про мальчика. Лулу — девочка: Yes, *she* can."
        },
        {
         "t": "it",
         "why": "*it* — про животное или вещь. Лулу — девочка: Yes, *she* can."
        }
       ]
      }
     ],
     "why": "Вопрос: *Can* + кто + действие? Ответ: Yes, … can. / No, … can't. Лулу — *she*, Ларри — *he*, ты — *I*.",
     "retry": {
      "names": [
       "Lulu",
       "Nanny Shine"
      ],
      "scene": "Лулу задаёт Нэнни Шайн вопросы для школьной газеты.",
      "lines": [
       {
        "who": 0,
        "t": "Nanny Shine, ___ swim?",
        "opts": [
         {
          "t": "can you",
          "ok": true,
          "why": "В вопросе *Can* стоит первым: *Can you* swim?"
         },
         {
          "t": "you can",
          "why": "Так получилось «ты умеешь» — это не вопрос. В вопросе *Can* стоит первым: *Can you* swim?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. I swim every day!",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Спросили с *can* — и отвечаем с *can*: Yes, I can."
         },
         {
          "t": "am",
          "why": "*am* сюда не подходит: спросили с *can* — и отвечаем с *can*: Yes, I can."
         },
         {
          "t": "can't",
          "why": "*Yes* — всегда с *can*: Yes, I can. *can't* идёт с No."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can Larry dance?"
       },
       {
        "who": 1,
        "t": "No, ___ can't. But he can sing!",
        "opts": [
         {
          "t": "he",
          "ok": true,
          "why": "Ларри — мальчик: *he*. No, he can't."
         },
         {
          "t": "she",
          "why": "*she* — про девочку. Ларри — мальчик: No, *he* can't."
         },
         {
          "t": "it",
          "why": "*it* — про животное или вещь. Ларри — мальчик: No, *he* can't."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can Chuckles fly?"
       },
       {
        "who": 1,
        "t": "No, he ___. He's a monkey!",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "*No* — всегда с *can't*: No, he can't."
         },
         {
          "t": "can",
          "why": "*No* — всегда с *can't*: No, he can't. *can* идёт с Yes."
         },
         {
          "t": "isn't",
          "why": "*isn't* сюда не подходит: спросили с *can* — и отвечаем с *can't*: No, he can't."
         }
        ]
       }
      ],
      "why": "Вопрос: *Can* + кто + действие? Ответ: Yes, … can. / No, … can't. Ларри — *he*, ты — *I*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "he, she или it?",
   "say": "Какой ответ подойдёт к вопросу? Разложи вопросы по столбикам.",
   "hint": "Посмотри, про кого вопрос: мальчик — *he*, девочка — *she*, животное — *it*.",
   "items": [
    {
     "cols": [
      "Yes, *he* can.",
      "Yes, *she* can.",
      "Yes, *it* can."
     ],
     "why": "Мальчик, мужчина — *he*. Девочка, женщина — *she*. Животное — *it*.",
     "cards": [
      {
       "t": "Can Larry swim?",
       "c": 0,
       "why": "Ларри — мальчик, значит *he*: Yes, he can."
      },
      {
       "t": "Can your dad dance?",
       "c": 0,
       "why": "Папа — мужчина, значит *he*: Yes, he can."
      },
      {
       "t": "Can Lulu sing?",
       "c": 1,
       "why": "Лулу — девочка, значит *she*: Yes, she can."
      },
      {
       "t": "Can Nanny Shine climb trees?",
       "c": 1,
       "why": "Нэнни Шайн — женщина, значит *she*: Yes, she can."
      },
      {
       "t": "Can a frog jump?",
       "c": 2,
       "why": "Лягушка — животное, значит *it*: Yes, it can."
      },
      {
       "t": "Can a parrot talk?",
       "c": 2,
       "why": "Попугай — животное, значит *it*: Yes, it can."
      }
     ],
     "retry": {
      "cols": [
       "Yes, *he* can.",
       "Yes, *she* can.",
       "Yes, *it* can."
      ],
      "why": "Мальчик, мужчина — *he*. Девочка, женщина — *she*. Животное — *it*.",
      "cards": [
       {
        "t": "Can your brother run?",
        "c": 0,
        "why": "Брат — мальчик, значит *he*: Yes, he can."
       },
       {
        "t": "Can your grandpa swim?",
        "c": 0,
        "why": "Дедушка — мужчина, значит *he*: Yes, he can."
       },
       {
        "t": "Can your mum swim?",
        "c": 1,
        "why": "Мама — женщина, значит *she*: Yes, she can."
       },
       {
        "t": "Can your sister dance?",
        "c": 1,
        "why": "Сестра — девочка, значит *she*: Yes, she can."
       },
       {
        "t": "Can a horse jump?",
        "c": 2,
        "why": "Лошадь — животное, значит *it*: Yes, it can."
       },
       {
        "t": "Can a fish swim?",
        "c": 2,
        "why": "Рыба — животное, значит *it*: Yes, it can."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее!",
   "hint": "*Can* — первым, потом кто, потом действие без -s.",
   "items": [
    {
     "ru": "Твой попугай умеет говорить?",
     "words": [
      "Can",
      "your",
      "parrot",
      "talk"
     ],
     "extra": [
      "talks"
     ],
     "answer": "Can your parrot talk?",
     "why": "*Can* → кто (your parrot) → действие (talk)?",
     "extraWhy": {
      "talks": "После *can* действие без -s: Can your parrot *talk*?"
     },
     "wrong": [
      {
       "a": "Your parrot can talk",
       "why": "Так получилось «Твой попугай умеет говорить» — это не вопрос. В вопросе *Can* стоит первым: Can your parrot talk?"
      }
     ],
     "retry": {
      "ru": "Твой кролик умеет плавать?",
      "words": [
       "Can",
       "your",
       "rabbit",
       "swim"
      ],
      "extra": [
       "swims"
      ],
      "answer": "Can your rabbit swim?",
      "why": "*Can* → кто (your rabbit) → действие (swim)?",
      "extraWhy": {
       "swims": "После *can* действие без -s: Can your rabbit *swim*?"
      },
      "wrong": [
       {
        "a": "Your rabbit can swim",
        "why": "Так получилось «Твой кролик умеет плавать» — это не вопрос. В вопросе *Can* стоит первым: Can your rabbit swim?"
       }
      ]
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
      "Is"
     ],
     "answer": "Can a horse jump?",
     "why": "*Can* → кто (a horse) → действие (jump)?",
     "extraWhy": {
      "Is": "Спрашиваем про умение — начинаем с *Can*, is не нужно: Can a horse jump?"
     },
     "wrong": [
      {
       "a": "A horse can jump",
       "why": "Так получилось «Лошадь умеет прыгать» — это не вопрос. В вопросе *Can* стоит первым: Can a horse jump?"
      }
     ],
     "retry": {
      "ru": "Ящерица умеет бегать?",
      "words": [
       "Can",
       "a",
       "lizard",
       "run"
      ],
      "extra": [
       "Are"
      ],
      "answer": "Can a lizard run?",
      "why": "*Can* → кто (a lizard) → действие (run)?",
      "extraWhy": {
       "Are": "Спрашиваем про умение — начинаем с *Can*, are не нужно: Can a lizard run?"
      },
      "wrong": [
       {
        "a": "A lizard can run",
        "why": "Так получилось «Ящерица умеет бегать» — это не вопрос. В вопросе *Can* стоит первым: Can a lizard run?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос с ответом.",
   "hint": "Посмотри, про кого вопрос: тебя спросили — *I*, мальчик — *he*, девочка — *she*, животное — *it*, много — *they*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Can you swim?",
       "r": "Yes, I can.",
       "why": "Спросили тебя (*you*) — отвечаешь про себя: Yes, *I* can."
      },
      {
       "l": "Can Larry fly?",
       "r": "No, he can't.",
       "why": "Ларри — мальчик: No, *he* can't."
      },
      {
       "l": "Can Lulu dance?",
       "r": "Yes, she can.",
       "why": "Лулу — девочка: Yes, *she* can."
      },
      {
       "l": "Can a fish walk?",
       "r": "No, it can't.",
       "why": "Рыба — животное: No, *it* can't."
      },
      {
       "l": "Can chimps climb trees?",
       "r": "Yes, they can.",
       "why": "Шимпанзе много (chimp*s*): Yes, *they* can."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Can you fly?",
        "r": "No, I can't.",
        "why": "Спросили тебя (*you*) — отвечаешь про себя: No, *I* can't."
       },
       {
        "l": "Can your brother climb trees?",
        "r": "Yes, he can.",
        "why": "Брат — мальчик: Yes, *he* can."
       },
       {
        "l": "Can Nanny Shine fly?",
        "r": "No, she can't.",
        "why": "Нэнни Шайн — женщина: No, *she* can't."
       },
       {
        "l": "Can a rabbit jump?",
        "r": "Yes, it can.",
        "why": "Кролик — животное: Yes, *it* can."
       },
       {
        "l": "Can horses talk?",
        "r": "No, they can't.",
        "why": "Лошадей много (horse*s*): No, *they* can't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный ли ответ?",
   "hint": "Проверь две вещи: кто в ответе (I, he, she, it, they) и *Yes — can*, *No — can't*.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Can you jump? — Yes, I can.",
       "ok": true,
       "why": "Всё верно: спросили тебя — *I*, Yes — с *can*.",
       "brief": "Верно."
      },
      {
       "s": "Can Larry dance? — Yes, she can.",
       "ok": false,
       "why": "Ларри — мальчик: Yes, *he* can.",
       "brief": "Ларри — *he*."
      },
      {
       "s": "Can a fish fly? — No, it can't.",
       "ok": true,
       "why": "Всё верно: рыба — *it*, No — с *can't*.",
       "brief": "Верно."
      },
      {
       "s": "Can a horse sing? — No, it can.",
       "ok": false,
       "why": "*No* — всегда с *can't*: No, it *can't*.",
       "brief": "No — с can't."
      },
      {
       "s": "Can you swim? — Yes, you can.",
       "ok": false,
       "why": "Спросили тебя — отвечаешь про себя: Yes, *I* can.",
       "brief": "Отвечаем *I*."
      },
      {
       "s": "Can chimps climb? — Yes, they can.",
       "ok": true,
       "why": "Всё верно: шимпанзе много — *they*, Yes — с *can*.",
       "brief": "Верно."
      }
     ],
     "why": "Спросили тебя — *I*; мальчик — *he*; девочка — *she*; животное — *it*; много — *they*. Yes — с can, No — с can't.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Can Lulu swim? — Yes, she can.",
        "ok": true,
        "why": "Всё верно: Лулу — *she*, Yes — с *can*.",
        "brief": "Верно."
       },
       {
        "s": "Can you fly? — No, you can't.",
        "ok": false,
        "why": "Спросили тебя — отвечаешь про себя: No, *I* can't.",
        "brief": "Отвечаем *I*."
       },
       {
        "s": "Can a frog jump? — Yes, it can't.",
        "ok": false,
        "why": "*Yes* — всегда с *can*: Yes, it *can*.",
        "brief": "Yes — с can."
       },
       {
        "s": "Can Larry sing? — No, he can't.",
        "ok": true,
        "why": "Всё верно: Ларри — *he*, No — с *can't*.",
        "brief": "Верно."
       },
       {
        "s": "Can Nanny Shine dance? — Yes, he can.",
        "ok": false,
        "why": "Нэнни Шайн — женщина: Yes, *she* can.",
        "brief": "Нэнни Шайн — *she*."
       },
       {
        "s": "Can rabbits jump? — Yes, they can.",
        "ok": true,
        "why": "Всё верно: кроликов много — *they*, Yes — с *can*.",
        "brief": "Верно."
       }
      ],
      "why": "Спросили тебя — *I*; мальчик — *he*; девочка — *she*; животное — *it*; много — *they*. Yes — с can, No — с can't."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "say": "Три ответа составлены правильно, один — нет.",
   "hint": "*Yes* всегда идёт с *can*, *No* — с *can't*.",
   "items": [
    {
     "q": "Какой ответ составлен *неправильно*?",
     "cards": [
      {
       "t": "Yes, I can.",
       "why": "Правильно: Yes — с *can*, No — с *can't*."
      },
      {
       "t": "No, he can't.",
       "why": "Правильно: Yes — с *can*, No — с *can't*."
      },
      {
       "t": "Yes, they can.",
       "why": "Правильно: Yes — с *can*, No — с *can't*."
      },
      {
       "t": "No, it can.",
       "ok": true,
       "why": "*No* — всегда с *can't*: No, it *can't*."
      }
     ],
     "why": "Yes — с can, No — с can't: No, it can't.",
     "retry": {
      "q": "Какой ответ составлен *неправильно*?",
      "cards": [
       {
        "t": "Yes, she can.",
        "why": "Правильно: Yes — с *can*, No — с *can't*."
       },
       {
        "t": "No, I can't.",
        "why": "Правильно: Yes — с *can*, No — с *can't*."
       },
       {
        "t": "Yes, it can't.",
        "ok": true,
        "why": "*Yes* — всегда с *can*: Yes, it *can*."
       },
       {
        "t": "No, they can't.",
        "why": "Правильно: Yes — с *can*, No — с *can't*."
       }
      ],
      "why": "Yes — с can, No — с can't: Yes, it can."
     }
    }
   ]
  }
 ]
};
