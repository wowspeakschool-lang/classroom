/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-past-simple-irregular-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 7 · Days to remember",
 "topic": "Past Simple",
 "title": "Past Simple: didn't go, Did you see?",
 "memo": {
  "rule": "Чтобы сказать «*не* было» или спросить «было?», берём {p:did}. После него глагол — {b:как в словаре}: {b:go}, {b:see}, {b:make}, {b:have}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Да +}",
     "We went to the zoo.\nМы ходили в зоопарк."
    ],
    [
     "{r:Нет −}",
     "We {r:didn't} {b:go} to the zoo.\nМы не ходили в зоопарк."
    ],
    [
     "*Вопрос ?*",
     "{p:Did} you {b:go} to the zoo?\nВы ходили в зоопарк?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Было → не было → вопрос",
    "head": [
     "Было",
     "Не было",
     "Вопрос"
    ],
    "rows": [
     [
      "went\nходил",
      "{r:didn't} {b:go}",
      "{p:Did} … {b:go}?"
     ],
     [
      "saw\nвидел",
      "{r:didn't} {b:see}",
      "{p:Did} … {b:see}?"
     ],
     [
      "made\nсделал",
      "{r:didn't} {b:make}",
      "{p:Did} … {b:make}?"
     ],
     [
      "had\nимел, ел",
      "{r:didn't} {b:have}",
      "{p:Did} … {b:have}?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't went to the park.",
    "good": "I didn't go to the park.",
    "why": "После *didn't* — *go*, как в словаре."
   },
   {
    "bad": "Did you saw the clown?",
    "good": "Did you see the clown?",
    "why": "После *Did* — *see*, как в словаре."
   },
   {
    "bad": "You had fun?",
    "good": "Did you have fun?",
    "why": "Вопрос начинаем с *Did*."
   }
  ],
  "remember": "{p:did} уже значит «было». Поэтому после {r:didn't} и {p:Did} глагол {b:как в словаре}: {r:didn't} {b:go}, {p:Did} you {b:see}?",
  "note": "didn't = did not. Коротко ответить: Yes, I did. — Да. / No, I didn't. — Нет.",
  "examples": [
   {
    "en": "Larry didn't go to the party.",
    "ru": "Ларри не ходил на праздник."
   },
   {
    "en": "Did you see the elephants? — Yes, I did.",
    "ru": "Ты видел слонов? — Да."
   },
   {
    "en": "We didn't have lunch at school.",
    "ru": "Мы не обедали в школе."
   },
   {
    "en": "Did Mum make a cake? — No, she didn't.",
    "ru": "Мама испекла торт? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Было — не было",
   "say": "Соедини: что было — и как сказать по-другому.",
   "hint": "*did* уже значит «было». Значит, после него глагол — какой, как в словаре?",
   "items": [
    {
     "pairs": [
      {
       "l": "went",
       "r": "didn't go",
       "why": "went — от *go*. «Не ходил» — didn't *go*."
      },
      {
       "l": "saw",
       "r": "didn't see",
       "why": "saw — от *see*. «Не видел» — didn't *see*."
      },
      {
       "l": "made",
       "r": "didn't make",
       "why": "made — от *make*. «Не сделал» — didn't *make*."
      },
      {
       "l": "had",
       "r": "didn't have",
       "why": "had — от *have*. «Не было, не ел» — didn't *have*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "saw",
        "r": "Did … see?",
        "why": "saw — от *see*. Вопрос — Did … *see*?"
       },
       {
        "l": "had",
        "r": "Did … have?",
        "why": "had — от *have*. Вопрос — Did … *have*?"
       },
       {
        "l": "went",
        "r": "Did … go?",
        "why": "went — от *go*. Вопрос — Did … *go*?"
       },
       {
        "l": "made",
        "r": "Did … make?",
        "why": "made — от *make*. Вопрос — Did … *make*?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошёл праздник?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Вопрос о прошлом начинается с *Did*. После *Did* и *didn't* — глагол как в словаре. Ответ — *did* или *didn't*.",
   "items": [
    {
     "names": [
      "Lulu",
      "Larry"
     ],
     "scene": "Лулу не была на празднике у Тома и спрашивает Ларри.",
     "lines": [
      {
       "who": 0,
       "t": "___ you go to Tom's party, Larry?",
       "opts": [
        {
         "t": "Did",
         "why": "Вопрос о прошлом начинается с *Did*: Did you go…?",
         "ok": true
        },
        {
         "t": "Do",
         "why": "*Do* — вопрос про «обычно, всегда». А праздник уже был — *Did* you go…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. It was great!",
       "opts": [
        {
         "t": "did",
         "why": "Ларри говорит *Yes* — значит *did*: Yes, I did.",
         "ok": true
        },
        {
         "t": "didn't",
         "why": "*didn't* — это «нет». А Ларри говорит *Yes* — нужно *did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you ___ the clown?",
       "opts": [
        {
         "t": "see",
         "why": "После *Did you* — глагол как в словаре: Did you *see*?",
         "ok": true
        },
        {
         "t": "saw",
         "why": "*saw* уже значит «было», а «было» уже показывает *Did*. Нужно *see*, как в словаре."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. There wasn't a clown.",
       "opts": [
        {
         "t": "didn't",
         "why": "Ларри говорит *No* — значит *didn't*: No, I didn't.",
         "ok": true
        },
        {
         "t": "did",
         "why": "*did* — это «да». А Ларри говорит *No* — нужно *didn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you have cake?"
      },
      {
       "who": 1,
       "t": "Yes! But I didn't ___ ice cream.",
       "opts": [
        {
         "t": "have",
         "why": "После *didn't* — глагол как в словаре: didn't *have*.",
         "ok": true
        },
        {
         "t": "had",
         "why": "*had* уже значит «было», а «было» уже показывает *didn't*. Нужно *have*, как в словаре."
        }
       ]
      }
     ],
     "why": "Вопрос — *Did* you *go* / *see*? Ответ — Yes, I did / No, I didn't. После *didn't* — *have*, как в словаре.",
     "retry": {
      "names": [
       "Dad",
       "Lulu"
      ],
      "scene": "Папа спрашивает Лулу, как класс ходил в зоопарк.",
      "lines": [
       {
        "who": 0,
        "t": "___ you go to the zoo with your class, Lulu?",
        "opts": [
         {
          "t": "Did",
          "why": "Поход уже был. Вопрос о прошлом начинается с *Did*: Did you go…?",
          "ok": true
         },
         {
          "t": "Do",
          "why": "*Do* — вопрос про «обычно, всегда». А поход уже был — *Did* you go…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. It was fun!",
        "opts": [
         {
          "t": "did",
          "why": "Лулу говорит *Yes* — значит *did*: Yes, I did.",
          "ok": true
         },
         {
          "t": "didn't",
          "why": "*didn't* — это «нет». А Лулу говорит *Yes* — нужно *did*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you ___ the lions?",
        "opts": [
         {
          "t": "see",
          "why": "После *Did you* — глагол как в словаре: Did you *see*?",
          "ok": true
         },
         {
          "t": "saw",
          "why": "*saw* уже значит «было», а «было» уже показывает *Did*. Нужно *see*, как в словаре."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we ___. They were asleep.",
        "opts": [
         {
          "t": "didn't",
          "why": "Лулу говорит *No* — значит *didn't*: No, we didn't.",
          "ok": true
         },
         {
          "t": "did",
          "why": "*did* — это «да». А Лулу говорит *No* — нужно *didn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh! Did you have lunch at the zoo?"
       },
       {
        "who": 1,
        "t": "No, we didn't ___ lunch there. We had lunch at school.",
        "opts": [
         {
          "t": "have",
          "why": "После *didn't* — глагол как в словаре: didn't *have*.",
          "ok": true
         },
         {
          "t": "had",
          "why": "*had* уже значит «было», а «было» уже показывает *didn't*. Нужно *have*, как в словаре."
         }
        ]
       }
      ],
      "why": "Вопрос — *Did* you *go* / *see*? Ответ — Yes, I did / No, we didn't. После *didn't* — *have*, как в словаре."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три слова подходят, одно — нет.",
   "hint": "После *didn't* и *Did* глагол стоит в той же форме, что и в словаре.",
   "items": [
    {
     "q": "Какое слово НЕ подходит после *didn't* …?",
     "cards": [
      {
       "t": "go",
       "why": "*go* — глагол как в словаре: didn't go. Подходит."
      },
      {
       "t": "see",
       "why": "*see* — глагол как в словаре: didn't see. Подходит."
      },
      {
       "t": "make",
       "why": "*make* — глагол как в словаре: didn't make. Подходит."
      },
      {
       "t": "had",
       "why": "*had* — это уже «было». После *didn't* так нельзя: didn't *have*.",
       "ok": true
      }
     ],
     "why": "После *didn't* — глагол как в словаре: didn't go, didn't see, didn't make, didn't have.",
     "retry": {
      "q": "Какое слово НЕ подходит после *Did you* …?",
      "cards": [
       {
        "t": "have",
        "why": "*have* — глагол как в словаре: Did you have…? Подходит."
       },
       {
        "t": "go",
        "why": "*go* — глагол как в словаре: Did you go…? Подходит."
       },
       {
        "t": "saw",
        "why": "*saw* — это уже «было». После *Did you* так нельзя: Did you *see*?",
        "ok": true
       },
       {
        "t": "make",
        "why": "*make* — глагол как в словаре: Did you make…? Подходит."
       }
      ],
      "why": "После *Did you* — глагол как в словаре: Did you have, go, see, make?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Вопрос о прошлом начинается с *Did*. А глагол после него — как в словаре.",
   "items": [
    {
     "ru": "Ты видел слона?",
     "words": [
      "did",
      "you",
      "see",
      "the",
      "elephant"
     ],
     "extra": [
      "saw"
     ],
     "answer": "Did you see the elephant?",
     "why": "Вопрос о прошлом: *Did* + you + *see*, как в словаре.",
     "extraWhy": {
      "saw": "*saw* уже значит «было». После *Did you* нужно *see*, как в словаре."
     },
     "wrong": [
      {
       "a": "you did see the elephant",
       "why": "В вопросе *Did* ставим первым: *Did you* see…?"
      }
     ],
     "retry": {
      "ru": "Мама испекла торт?",
      "words": [
       "did",
       "Mum",
       "make",
       "a",
       "cake"
      ],
      "extra": [
       "made"
      ],
      "answer": "Did Mum make a cake?",
      "why": "Вопрос о прошлом: *Did* + Mum + *make*, как в словаре.",
      "extraWhy": {
       "made": "*made* уже значит «было». После *Did Mum* нужно *make*, как в словаре."
      },
      "wrong": [
       {
        "a": "Mum did make a cake",
        "why": "В вопросе *Did* ставим первым: *Did Mum* make…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "Посмотри на глагол после *didn't* и *Did*: он как в словаре или уже «было»?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "We didn't go to the park.",
       "ok": true,
       "why": "*didn't* + *go*, как в словаре. Всё верно.",
       "brief": "didn't go — верно."
      },
      {
       "s": "Did you saw the film?",
       "ok": false,
       "why": "После *Did* — глагол как в словаре: Did you *see* the film?",
       "brief": "Нужно see."
      },
      {
       "s": "Larry didn't had breakfast.",
       "ok": false,
       "why": "После *didn't* — глагол как в словаре: Larry didn't *have* breakfast.",
       "brief": "Нужно have."
      },
      {
       "s": "Did Granny make pancakes?",
       "ok": true,
       "why": "*Did* + Granny + *make*, как в словаре. Всё верно.",
       "brief": "Did … make — верно."
      },
      {
       "s": "Lulu didn't went to school.",
       "ok": false,
       "why": "После *didn't* — глагол как в словаре: Lulu didn't *go* to school.",
       "brief": "Нужно go."
      }
     ],
     "why": "«Было» уже показывает *did*. Поэтому после *didn't* и *Did* — глагол как в словаре: go, see, make, have.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "I didn't see the clown.",
        "ok": true,
        "why": "*didn't* + *see*, как в словаре. Всё верно.",
        "brief": "didn't see — верно."
       },
       {
        "s": "Did they went to the zoo?",
        "ok": false,
        "why": "После *Did* — глагол как в словаре: Did they *go* to the zoo?",
        "brief": "Нужно go."
       },
       {
        "s": "Mum didn't make a cake.",
        "ok": true,
        "why": "*didn't* + *make*, как в словаре. Всё верно.",
        "brief": "didn't make — верно."
       },
       {
        "s": "Did you had fun?",
        "ok": false,
        "why": "После *Did* — глагол как в словаре: Did you *have* fun?",
        "brief": "Нужно have."
       },
       {
        "s": "Larry didn't saw the film.",
        "ok": false,
        "why": "После *didn't* — глагол как в словаре: Larry didn't *see* the film.",
        "brief": "Нужно see."
       }
      ],
      "why": "«Было» уже показывает *did*. Поэтому после *didn't* и *Did* — глагол как в словаре: go, see, make, have."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "Нажми на слово с ошибкой, потом выбери правильное.",
   "hint": "Найди *didn't* или *Did*. Посмотри на глагол рядом.",
   "items": [
    {
     "s": "Lulu didn't made a card for Granny.",
     "bad": 2,
     "fix": [
      "make"
     ],
     "opts": [
      "make",
      "makes"
     ],
     "why": "После *didn't* — глагол как в словаре: Lulu didn't *make* a card.",
     "wrong": [
      {
       "a": [
        "makes"
       ],
       "why": "После *didn't* глагол без *-s*: didn't *make*."
      }
     ],
     "pick": {
      "0": "*Lulu* стоит правильно. Ошибка — в глаголе.",
      "1": "*didn't* стоит правильно: это «не». Ошибка — в глаголе после него.",
      "4": "*card* стоит правильно. Ошибка — в глаголе.",
      "6": "*Granny* стоит правильно. Ошибка — в глаголе."
     },
     "retry": {
      "s": "Did Larry went to the park?",
      "bad": 2,
      "fix": [
       "go"
      ],
      "opts": [
       "go",
       "goes"
      ],
      "why": "После *Did* — глагол как в словаре: Did Larry *go* to the park?",
      "wrong": [
       {
        "a": [
         "goes"
        ],
        "why": "После *Did* глагол без *-es*: Did Larry *go*?"
       }
      ],
      "pick": {
       "0": "*Did* стоит правильно: вопрос о прошлом начинается с Did. Ошибка — в глаголе.",
       "1": "*Larry* стоит правильно. Ошибка — в глаголе.",
       "5": "*park* стоит правильно. Ошибка — в глаголе."
      }
     }
    }
   ]
  }
 ]
};
