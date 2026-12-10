/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-can-ability",
 "grade": 3,
 "group": "7-9",
 "module": "Module 5 · Furry friends!",
 "topic": "can (ability)",
 "title": "can, can't, cannot: что умеют звери",
 "memo": {
  "rule": "{g:can} — «умею, умеет». {r:can't} и {r:cannot} — «не умею, не умеет». Слово одно для всех, а после него сразу действие.",
  "table": {
   "head": [
    "",
    "{g:Умеет}",
    "{r:Не умеет}"
   ],
   "rows": [
    [
     "*I, you*",
     "I {g:can} swim.\nЯ умею плавать.",
     "I {r:can't} fly.\nЯ не умею летать."
    ],
    [
     "*he, she, it*",
     "A frog {g:can} jump.\nЛягушка умеет прыгать.",
     "A fish {r:can't} run.\nРыба не умеет бегать."
    ],
    [
     "*we, they*",
     "Chimps {g:can} climb.\nШимпанзе умеют лазать.",
     "They {r:can't} fly.\nОни не умеют летать."
    ]
   ]
  },
  "tables": [
   {
    "title": "«Не умеет» — два способа",
    "head": [
     "Полностью",
     "Коротко"
    ],
    "rows": [
     [
      "He {r:cannot} sing.\nОн не умеет петь.",
      "He {r:can't} sing.\nОн не умеет петь."
     ],
     [
      "{r:cannot} — одним словом",
      "{r:can't} = can + not"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "A parrot cans talk.",
    "good": "A parrot can talk.",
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
  "remember": "{g:can} / {r:can't} / {r:cannot} + действие — и всё! Без to и без -s: He can *swim*.",
  "examples": [
   {
    "en": "A parrot can talk.",
    "ru": "Попугай умеет говорить."
   },
   {
    "en": "Chuckles can climb trees.",
    "ru": "Чаклз умеет лазать по деревьям."
   },
   {
    "en": "A fish can swim, but it cannot walk.",
    "ru": "Рыба умеет плавать, но не умеет ходить."
   },
   {
    "en": "We can't fly.",
    "ru": "Мы не умеем летать."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Умеет или не умеет?",
   "say": "Прочитай и разложи предложения по столбикам.",
   "hint": "Ищи слово перед действием: *can* — умеет; *can't* или *cannot* — не умеет.",
   "items": [
    {
     "cols": [
      "Умеет",
      "Не умеет"
     ],
     "why": "*can* — умеет. *can't* и *cannot* — не умеет (это одно и то же: коротко и полностью).",
     "cards": [
      {
       "t": "A fish can swim.",
       "c": 0,
       "why": "Здесь *can* — «умеет»: A fish can swim."
      },
      {
       "t": "A fish cannot walk.",
       "c": 1,
       "why": "Здесь *cannot* — «не умеет»: A fish cannot walk."
      },
      {
       "t": "A parrot can talk.",
       "c": 0,
       "why": "Здесь *can* — «умеет»: A parrot can talk."
      },
      {
       "t": "A frog can't fly.",
       "c": 1,
       "why": "Здесь *can't* — «не умеет»: A frog can't fly."
      },
      {
       "t": "Chuckles can climb trees.",
       "c": 0,
       "why": "Здесь *can* — «умеет»: Chuckles can climb trees."
      },
      {
       "t": "A horse cannot sing.",
       "c": 1,
       "why": "Здесь *cannot* — «не умеет»: A horse cannot sing."
      }
     ],
     "retry": {
      "cols": [
       "Умеет",
       "Не умеет"
      ],
      "why": "*can* — умеет. *can't* и *cannot* — не умеет (это одно и то же: коротко и полностью).",
      "cards": [
       {
        "t": "A rabbit can jump.",
        "c": 0,
        "why": "Здесь *can* — «умеет»: A rabbit can jump."
       },
       {
        "t": "A rabbit can't fly.",
        "c": 1,
        "why": "Здесь *can't* — «не умеет»: A rabbit can't fly."
       },
       {
        "t": "A lizard can run.",
        "c": 0,
        "why": "Здесь *can* — «умеет»: A lizard can run."
       },
       {
        "t": "A lizard cannot talk.",
        "c": 1,
        "why": "Здесь *cannot* — «не умеет»: A lizard cannot talk."
       },
       {
        "t": "Lulu can dance.",
        "c": 0,
        "why": "Здесь *can* — «умеет»: Lulu can dance."
       },
       {
        "t": "Nanny Shine can't climb trees.",
        "c": 1,
        "why": "Здесь *can't* — «не умеет»: Nanny Shine can't climb trees."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В зоопарке",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "После *can* — действие без to и без -s. «Не умеет» — *can't* или *cannot*.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу в зоопарке смотрят на зверей.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Lulu! The chimp ___ climb trees!",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "*can* одно для всех: the chimp *can* climb trees."
        },
        {
         "t": "cans",
         "why": "*can* одно для всех — без -s, даже с he, she, it: the chimp *can* climb trees."
        },
        {
         "t": "can to",
         "why": "После *can* не ставим to: the chimp *can* climb trees."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the parrot can ___!",
       "opts": [
        {
         "t": "talk",
         "ok": true,
         "why": "После *can* — действие как есть: can *talk*."
        },
        {
         "t": "talks",
         "why": "После *can* действие без -s: can *talk*."
        },
        {
         "t": "to talk",
         "why": "После *can* не ставим to: can *talk*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look at the fish. It can swim, but it ___ walk.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Рыба *не умеет* ходить — *can't*."
        },
        {
         "t": "can",
         "why": "Рыба ходить *не умеет*. «Не умеет» — *can't*: it can't walk."
        },
        {
         "t": "isn't",
         "why": "*isn't* — про то, какой кто-то: The fish isn't big — «Рыба не большая». А «не умеет» — *can't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I can swim too! And I ___ dance!",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "«Я умею» — *I can* + действие: I can dance."
        },
        {
         "t": "am can",
         "why": "*am* здесь не нужно. «Я умею» — просто *I can* dance."
        },
        {
         "t": "can to",
         "why": "После *can* не ставим to: I *can* dance."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! Lulu can dance like a chimp!"
      }
     ],
     "why": "Умеет — *can*, не умеет — *can't* / *cannot*. После них — действие без to и без -s.",
     "retry": {
      "names": [
       "Lulu",
       "Nanny Shine"
      ],
      "scene": "Лулу и Нэнни Шайн на ферме смотрят на зверей.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Nanny Shine! The horse ___ run fast!",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "*can* одно для всех: the horse *can* run."
         },
         {
          "t": "cans",
          "why": "*can* одно для всех — без -s, даже с he, she, it: the horse *can* run."
         },
         {
          "t": "can to",
          "why": "После *can* не ставим to: the horse *can* run."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And the rabbit can ___.",
        "opts": [
         {
          "t": "jump",
          "ok": true,
          "why": "После *can* — действие как есть: can *jump*."
         },
         {
          "t": "jumps",
          "why": "После *can* действие без -s: can *jump*."
         },
         {
          "t": "to jump",
          "why": "После *can* не ставим to: can *jump*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The rabbit can jump, but it ___ fly.",
        "opts": [
         {
          "t": "cannot",
          "ok": true,
          "why": "Кролик *не умеет* летать — *cannot* (коротко *can't*)."
         },
         {
          "t": "can",
          "why": "Кролик летать *не умеет*. «Не умеет» — *cannot*: it cannot fly."
         },
         {
          "t": "not can",
          "why": "Так не говорят. «Не умеет» — *cannot*: it cannot fly."
         }
        ]
       },
       {
        "who": 1,
        "t": "Look at me, Lulu! I ___ jump too!",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "«Я умею» — *I can* + действие: I can jump."
         },
         {
          "t": "am can",
          "why": "*am* здесь не нужно. «Я умею» — просто *I can* jump."
         },
         {
          "t": "can to",
          "why": "После *can* не ставим to: I *can* jump."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha! Nanny Shine can jump like a rabbit!"
       }
      ],
      "why": "Умеет — *can*, не умеет — *can't* / *cannot*. После них — действие без to и без -s."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Переведи",
   "say": "Соедини русское предложение с английским.",
   "hint": "«Умеет» — *can*, «не умеет» — *can't* или *cannot*. Посмотри и на то, кто умеет: я, он, она, они.",
   "items": [
    {
     "pairs": [
      {
       "l": "Я умею петь.",
       "r": "I can sing.",
       "why": "«Я умею» — *I can*: I can sing."
      },
      {
       "l": "Я не умею петь.",
       "r": "I can't sing.",
       "why": "«Я не умею» — *I can't*: I can't sing."
      },
      {
       "l": "Она умеет плавать.",
       "r": "She can swim.",
       "why": "«Она умеет» — *She can*: She can swim."
      },
      {
       "l": "Они не умеют плавать.",
       "r": "They cannot swim.",
       "why": "«Они не умеют» — *They cannot*: They cannot swim."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Он умеет танцевать.",
        "r": "He can dance.",
        "why": "«Он умеет» — *He can*: He can dance."
       },
       {
        "l": "Он не умеет танцевать.",
        "r": "He can't dance.",
        "why": "«Он не умеет» — *He can't*: He can't dance."
       },
       {
        "l": "Мы умеем прыгать.",
        "r": "We can jump.",
        "why": "«Мы умеем» — *We can*: We can jump."
       },
       {
        "l": "Мы не умеем прыгать.",
        "r": "We cannot jump.",
        "why": "«Мы не умеем» — *We cannot*: We cannot jump."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Сначала кто, потом *can* или *cannot*, потом действие — без to и без -s.",
   "items": [
    {
     "ru": "Мой попугай умеет петь и танцевать.",
     "words": [
      "My",
      "parrot",
      "can",
      "sing",
      "and",
      "dance"
     ],
     "extra": [
      "sings"
     ],
     "answer": "My parrot can sing and dance.",
     "why": "Кто → *can* → что умеет: My parrot can sing and dance.",
     "extraWhy": {
      "sings": "После *can* действие без -s: can *sing*."
     },
     "alt": [
      "My parrot can dance and sing."
     ],
     "wrong": [
      {
       "a": "My parrot sing can and dance",
       "why": "*can* стоит перед действием: My parrot *can sing* …"
      }
     ],
     "retry": {
      "ru": "Чаклз умеет лазать по деревьям.",
      "words": [
       "Chuckles",
       "can",
       "climb",
       "trees"
      ],
      "extra": [
       "climbs"
      ],
      "answer": "Chuckles can climb trees.",
      "why": "Кто → *can* → что умеет: Chuckles can climb trees.",
      "extraWhy": {
       "climbs": "После *can* действие без -s: can *climb*."
      },
      "wrong": [
       {
        "a": "Chuckles climb can trees",
        "why": "*can* стоит перед действием: Chuckles *can climb* trees."
       }
      ]
     }
    },
    {
     "ru": "Лягушка не умеет летать.",
     "words": [
      "A",
      "frog",
      "cannot",
      "fly"
     ],
     "extra": [
      "can"
     ],
     "answer": "A frog cannot fly.",
     "why": "Кто → *cannot* → действие: A frog cannot fly.",
     "extraWhy": {
      "can": "*can* — «умеет», а лягушка летать *не умеет*. Нужно *cannot*."
     },
     "retry": {
      "ru": "Рыба не умеет бегать.",
      "words": [
       "A",
       "fish",
       "cannot",
       "run"
      ],
      "extra": [
       "can"
      ],
      "answer": "A fish cannot run.",
      "why": "Кто → *cannot* → действие: A fish cannot run.",
      "extraWhy": {
       "can": "*can* — «умеет», а рыба бегать *не умеет*. Нужно *cannot*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "*can* — без -s. После can — действие без to и без -s.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Larry can swim.",
       "ok": true,
       "why": "Всё верно: *can* / *can't* / *cannot* + действие без to и без -s.",
       "brief": "Верно."
      },
      {
       "s": "Lulu cans dance.",
       "ok": false,
       "why": "*can* одно для всех — без -s, даже с he, she, it: Lulu *can* dance.",
       "brief": "Без -s: can."
      },
      {
       "s": "A horse can runs.",
       "ok": false,
       "why": "После *can* действие без -s: A horse can *run*.",
       "brief": "Без -s: run."
      },
      {
       "s": "A fish cannot walk.",
       "ok": true,
       "why": "Всё верно: *can* / *can't* / *cannot* + действие без to и без -s.",
       "brief": "Верно."
      },
      {
       "s": "A rabbit can to jump.",
       "ok": false,
       "why": "После *can* не ставим to: A rabbit can *jump*.",
       "brief": "Без to."
      },
      {
       "s": "Chuckles can't fly.",
       "ok": true,
       "why": "Всё верно: *can* / *can't* / *cannot* + действие без to и без -s.",
       "brief": "Верно."
      }
     ],
     "why": "*can* одно для всех, без -s. После *can* / *can't* / *cannot* — действие без to и без -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Nanny Shine can sing.",
        "ok": true,
        "why": "Всё верно: *can* / *can't* / *cannot* + действие без to и без -s.",
        "brief": "Верно."
       },
       {
        "s": "A parrot cans talk.",
        "ok": false,
        "why": "*can* одно для всех — без -s, даже с he, she, it: A parrot *can* talk.",
        "brief": "Без -s: can."
       },
       {
        "s": "A lizard can to run.",
        "ok": false,
        "why": "После *can* не ставим to: A lizard can *run*.",
        "brief": "Без to."
       },
       {
        "s": "A rabbit cannot fly.",
        "ok": true,
        "why": "Всё верно: *can* / *can't* / *cannot* + действие без to и без -s.",
        "brief": "Верно."
       },
       {
        "s": "A chimp can climbs trees.",
        "ok": false,
        "why": "После *can* действие без -s: A chimp can *climb* trees.",
        "brief": "Без -s: climb."
       },
       {
        "s": "I can't fly.",
        "ok": true,
        "why": "Всё верно: *can* / *can't* / *cannot* + действие без to и без -s.",
        "brief": "Верно."
       }
      ],
      "why": "*can* одно для всех, без -s. После *can* / *can't* / *cannot* — действие без to и без -s."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "*can* — без -s. После *can* и *can't* — действие тоже без -s.",
   "items": [
    {
     "text": "This is my parrot Polly. Polly cans talk and she can sings. She can't swim, but she can fly!",
     "ok": [
      6,
      11
     ],
     "notes": {
      "6": "*can* — без -s, даже с she: Polly *can* talk.",
      "11": "После *can* действие без -s: she can *sing*.",
      "14": "*swim* стоит правильно: после can't — без -s.",
      "18": "*fly* стоит правильно: после can — без -s."
     },
     "task": "Нажми на все слова с ошибкой.",
     "why": "*can* одно для всех, без -s. После can / can't действие тоже без -s: Polly can talk, she can sing.",
     "retry": {
      "text": "This is my frog Freddy. He can jumps very well. He can swim too. He can't flies!",
      "ok": [
       7,
       16
      ],
      "notes": {
       "7": "После *can* действие без -s: he can *jump*.",
       "16": "После *can't* действие тоже без -s: he can't *fly*.",
       "12": "*swim* стоит правильно: после can — без -s."
      },
      "task": "Нажми на все слова с ошибкой.",
      "why": "После can / can't действие без -s: he can jump, he can't fly."
     }
    }
   ]
  }
 ]
};
