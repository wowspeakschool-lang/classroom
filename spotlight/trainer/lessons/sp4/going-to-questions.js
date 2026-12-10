/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-going-to-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 8 · Places to go",
 "topic": "be going to",
 "title": "I'm not going to, Are you going to…?",
 "memo": {
  "rule": "«Не собираюсь» — после am / is / are ставим {r:not}. Вопрос — {b:Am / Is / Are} переходит *в начало*.",
  "table": {
   "head": [
    "",
    "{r:Нет −}",
    "*Вопрос ?*"
   ],
   "rows": [
    [
     "I",
     "I{b:'m} {r:not} going to swim.\nЯ не собираюсь плавать.",
     "{b:Am} I going to swim?\nЯ собираюсь плавать?"
    ],
    [
     "he / she / it",
     "She {b:is}{r:n't} going to swim.\nОна не собирается плавать.",
     "{b:Is} she going to swim?\nОна собирается плавать?"
    ],
    [
     "we / you / they",
     "They {o:are}{r:n't} going to swim.\nОни не собираются плавать.",
     "{o:Are} they going to swim?\nОни собираются плавать?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "She not going to swim.",
    "good": "She isn't going to swim.",
    "why": "Нужно *is* + not = *isn't*."
   },
   {
    "bad": "You are going to swim?",
    "good": "Are you going to swim?",
    "why": "В вопросе *Are* — первое слово."
   },
   {
    "bad": "I amn't going to swim.",
    "good": "I'm not going to swim.",
    "why": "Слова amn't нет — только *I'm not*."
   }
  ],
  "remember": "Вопрос: {b:Am / Is} / {o:Are} + кто + *going to* + глагол. Is Larry going to {g:swim}?",
  "note": "Полностью: I am not, she is not, they are not going to… Коротко: I'm not, she isn't, they aren't going to…",
  "examples": [
   {
    "en": "I'm not going to watch TV tonight.",
    "ru": "Я не собираюсь смотреть телевизор сегодня вечером."
   },
   {
    "en": "Larry isn't going to play football.",
    "ru": "Ларри не собирается играть в футбол."
   },
   {
    "en": "Are you going to visit Grandma?",
    "ru": "Ты собираешься навестить бабушку?"
   },
   {
    "en": "Is Lulu going to swim in the sea?",
    "ru": "Лулу собирается плавать в море?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Полностью и коротко",
   "say": "Соедини полную форму с короткой.",
   "hint": "*am not* → 'm not. *is not* → isn't. *are not* → aren't.",
   "items": [
    {
     "pairs": [
      {
       "l": "I am not going to",
       "r": "I'm not going to",
       "why": "I am not → *I'm not*."
      },
      {
       "l": "she is not going to",
       "r": "she isn't going to",
       "why": "is not → *isn't*: she isn't going to."
      },
      {
       "l": "we are not going to",
       "r": "we aren't going to",
       "why": "are not → *aren't*: we aren't going to."
      },
      {
       "l": "it is not going to",
       "r": "it isn't going to",
       "why": "is not → *isn't*: it isn't going to."
      },
      {
       "l": "they are not going to",
       "r": "they aren't going to",
       "why": "are not → *aren't*: they aren't going to."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "he is not going to",
        "r": "he isn't going to",
        "why": "is not → *isn't*: he isn't going to."
       },
       {
        "l": "you are not going to",
        "r": "you aren't going to",
        "why": "are not → *aren't*: you aren't going to."
       },
       {
        "l": "I am not going to",
        "r": "I'm not going to",
        "why": "I am not → *I'm not*."
       },
       {
        "l": "Lulu is not going to",
        "r": "Lulu isn't going to",
        "why": "is not → *isn't*: Lulu isn't going to."
       },
       {
        "l": "they are not going to",
        "r": "they aren't going to",
        "why": "are not → *aren't*: they aren't going to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что будем делать в субботу?",
   "say": "Выбери, что сказать в каждом пропуске.",
   "hint": "Вопрос начинается с *Am / Is / Are*. «Не собирается» — *'m not / isn't / aren't*. I — am, один — is, много — are.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Суббота. Ларри спрашивает Лулу о её планах.",
     "lines": [
      {
       "who": 0,
       "t": "___ you going to go to the park today?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "С *you* — *Are*: Are you going to…?"
        },
        {
         "t": "Is",
         "why": "*Is* — для одного (he, she). С you — *Are*."
        },
        {
         "t": "Do",
         "why": "*Do* с going to не говорят. Про план: *Are* you going to…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, ___ going to go to the park. It's cold! I'm going to read a book.",
       "opts": [
        {
         "t": "I'm not",
         "ok": true,
         "why": "С I — *I'm not* going to."
        },
        {
         "t": "I not",
         "why": "Пропало *am*: I'*m* not going to."
        },
        {
         "t": "I amn't",
         "why": "Слова amn't нет. Правильно — *I'm not*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ Chuckles going to read with you?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Чаклз один — *Is* Chuckles going to…?"
        },
        {
         "t": "Are",
         "why": "*Are* — для много. Чаклз один — *Is*."
        },
        {
         "t": "Does",
         "why": "*Does* с going to не говорят. Про план: *Is* Chuckles going to…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___ going to read. He's going to sleep!",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "He — один: *isn't* going to."
        },
        {
         "t": "aren't",
         "why": "*aren't* — для много. He — *isn't*."
        },
        {
         "t": "doesn't",
         "why": "*doesn't* с going to не говорят. He *isn't* going to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! And ___ your mum and dad going to cook?",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Мама и папа — их двое: *are* they going to…?"
        },
        {
         "t": "is",
         "why": "*is* — для одного. Мама и папа — *are*."
        },
        {
         "t": "do",
         "why": "*do* с going to не говорят. Про план: *are* … going to?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! They're going to make a pizza. Come and see us!"
      }
     ],
     "why": "Вопрос: *Am / Is / Are* + кто + going to…? «Не собирается»: *I'm not / isn't / aren't* going to.",
     "retry": {
      "names": [
       "Lulu",
       "Mum"
      ],
      "scene": "Лулу спрашивает маму, как они поедут к бабушке.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, ___ we going to visit Grandma today?",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "С *we* — *are*: are we going to…?"
         },
         {
          "t": "is",
          "why": "*is* — для одного. С we — *are*."
         },
         {
          "t": "do",
          "why": "*do* с going to не говорят. Про план: *are* we going to…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we ___ going to visit her today. We're going to visit her tomorrow.",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "С *we* — *aren't* going to."
         },
         {
          "t": "isn't",
          "why": "*isn't* — для одного. С we — *aren't*."
         },
         {
          "t": "don't",
          "why": "*don't* с going to не говорят. We *aren't* going to."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Dad going to drive us?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Папа один — *Is* Dad going to…?"
         },
         {
          "t": "Are",
          "why": "*Are* — для много. Папа один — *Is*."
         },
         {
          "t": "Does",
          "why": "*Does* с going to не говорят. Про план: *Is* Dad going to…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, he ___ going to drive. We're going to go by bus.",
        "opts": [
         {
          "t": "isn't",
          "ok": true,
          "why": "He — один: *isn't* going to."
         },
         {
          "t": "aren't",
          "why": "*aren't* — для много. He — *isn't*."
         },
         {
          "t": "doesn't",
          "why": "*doesn't* с going to не говорят. He *isn't* going to."
         }
        ]
       },
       {
        "who": 0,
        "t": "And ___ I going to take Chuckles?",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "С *I* — *am*: am I going to…?"
         },
         {
          "t": "is",
          "why": "*is* — для одного (he, she). С I — *am*."
         },
         {
          "t": "do",
          "why": "*do* с going to не говорят. Про план: *am* I going to…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! Grandma loves Chuckles."
       }
      ],
      "why": "Вопрос: *Am / Is / Are* + кто + going to…? «Не собирается»: *I'm not / isn't / aren't* going to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Вопрос: *Am / Is / Are* + кто + going to + действие. «Не собирается»: кто + *isn't / aren't* + going to.",
   "items": [
    {
     "ru": "Ты собираешься играть в футбол?",
     "words": [
      "Are",
      "you",
      "going",
      "to",
      "play",
      "football"
     ],
     "extra": [
      "do"
     ],
     "answer": "Are you going to play football?",
     "why": "Вопрос: *Are you going to* play football?",
     "wrong": [
      {
       "a": "You are going to play football",
       "why": "Получилось не вопрос. В вопросе *Are* — первое слово."
      }
     ],
     "extraWhy": {
      "do": "*do* с going to не говорят. Вопрос: *Are* you going to…?"
     },
     "retry": {
      "ru": "Лулу собирается рисовать?",
      "words": [
       "Is",
       "Lulu",
       "going",
       "to",
       "draw"
      ],
      "extra": [
       "does"
      ],
      "answer": "Is Lulu going to draw?",
      "why": "Вопрос: *Is Lulu going to* draw?",
      "wrong": [
       {
        "a": "Lulu is going to draw",
        "why": "Получилось не вопрос. В вопросе *Is* — первое слово."
       }
      ],
      "extraWhy": {
       "does": "*does* с going to не говорят. Вопрос: *Is* Lulu going to…?"
      }
     }
    },
    {
     "ru": "Мы не собираемся смотреть телевизор.",
     "words": [
      "We",
      "aren't",
      "going",
      "to",
      "watch",
      "TV"
     ],
     "extra": [
      "don't"
     ],
     "answer": "We aren't going to watch TV.",
     "why": "С *we* — *aren't going to*: We aren't going to watch TV.",
     "wrong": [
      {
       "a": "We going aren't to watch TV",
       "why": "Сначала *aren't*, потом going to: We *aren't going to* watch TV."
      }
     ],
     "extraWhy": {
      "don't": "*don't* с going to не говорят. «Не собираемся» — *aren't* going to."
     },
     "retry": {
      "ru": "Ларри не собирается спать.",
      "words": [
       "Larry",
       "isn't",
       "going",
       "to",
       "sleep"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "Larry isn't going to sleep.",
      "why": "Ларри один — *isn't going to*: Larry isn't going to sleep.",
      "wrong": [
       {
        "a": "Larry going isn't to sleep",
        "why": "Сначала *isn't*, потом going to: Larry *isn't going to* sleep."
       }
      ],
      "extraWhy": {
       "doesn't": "*doesn't* с going to не говорят. «Не собирается» — *isn't* going to."
      }
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как сказать?",
   "say": "Выбери правильное предложение.",
   "hint": "В вопросе *Am / Is / Are* — первое слово. «Не» — *'m not / isn't / aren't*. *do* и *does* с going to не нужны.",
   "items": [
    {
     "q": "Спроси Ларри: «Ты собираешься плавать?»",
     "opts": [
      {
       "t": "Are you going to swim?",
       "ok": true,
       "why": "*Are* — первое слово, с you — are. Верно."
      },
      {
       "t": "You are going to swim?",
       "why": "В вопросе *Are* — первое слово: Are you going to swim?"
      },
      {
       "t": "Do you going to swim?",
       "why": "*Do* с going to не говорят: *Are* you going to swim?"
      },
      {
       "t": "Is you going to swim?",
       "why": "С *you* — are: *Are* you going to swim?"
      }
     ],
     "retry": {
      "q": "Спроси про Лулу: «Она собирается рисовать?»",
      "opts": [
       {
        "t": "Is she going to draw?",
        "ok": true,
        "why": "*Is* — первое слово, she — одна. Верно."
       },
       {
        "t": "She is going to draw?",
        "why": "В вопросе *Is* — первое слово: Is she going to draw?"
       },
       {
        "t": "Does she going to draw?",
        "why": "*Does* с going to не говорят: *Is* she going to draw?"
       },
       {
        "t": "Are she going to draw?",
        "why": "She — одна: *Is* she going to draw?"
       }
      ]
     }
    },
    {
     "q": "Как сказать: «Я не собираюсь плавать»?",
     "opts": [
      {
       "t": "I'm not going to swim.",
       "ok": true,
       "why": "I am not = *I'm not*. Верно."
      },
      {
       "t": "I amn't going to swim.",
       "why": "Слова amn't нет. Правильно — *I'm not*."
      },
      {
       "t": "I not going to swim.",
       "why": "Пропало *am*: I'*m* not going to swim."
      },
      {
       "t": "I don't going to swim.",
       "why": "*don't* с going to не говорят: I'*m not* going to swim."
      }
     ],
     "retry": {
      "q": "Как сказать: «Они не собираются играть»?",
      "opts": [
       {
        "t": "They aren't going to play.",
        "ok": true,
        "why": "They — *aren't*. Верно."
       },
       {
        "t": "They isn't going to play.",
        "why": "*isn't* — для одного. They — *aren't*."
       },
       {
        "t": "They not going to play.",
        "why": "Пропало *are*: They *aren't* going to play."
       },
       {
        "t": "They don't going to play.",
        "why": "*don't* с going to не говорят: They *aren't* going to play."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой, потом выбери правильное.",
   "hint": "Один — *is / isn't*, много — *are / aren't*. *do / does* с going to не нужны.",
   "items": [
    {
     "s": "Is they going to build a sandcastle?",
     "bad": 0,
     "fix": [
      "Are"
     ],
     "opts": [
      "Are",
      "Do"
     ],
     "why": "They — много: *Are* they going to build a sandcastle?",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "*Do* с going to не говорят. С they — *Are*."
      }
     ],
     "retry": {
      "s": "Are Lulu going to swim today?",
      "bad": 0,
      "fix": [
       "Is"
      ],
      "opts": [
       "Is",
       "Does"
      ],
      "why": "Лулу одна: *Is* Lulu going to swim today?",
      "wrong": [
       {
        "a": [
         "Does"
        ],
        "why": "*Does* с going to не говорят. Лулу одна — *Is*."
       }
      ]
     }
    },
    {
     "s": "Mum not going to cook tonight.",
     "bad": 1,
     "fix": [
      "isn't"
     ],
     "opts": [
      "isn't",
      "doesn't"
     ],
     "why": "Мама одна: Mum *isn't* (is not) going to cook tonight.",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "*doesn't* с going to не говорят. «Не собирается» — *isn't* going to."
      }
     ],
     "retry": {
      "s": "We not going to play today.",
      "bad": 1,
      "fix": [
       "aren't"
      ],
      "opts": [
       "aren't",
       "don't"
      ],
      "why": "С we — *aren't*: We aren't (are not) going to play today.",
      "wrong": [
       {
        "a": [
         "don't"
        ],
        "why": "*don't* с going to не говорят. «Не собираемся» — *aren't* going to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Вопрос начинается с *Am / Is / Are*. «Не» — *'m not / isn't / aren't*. Подходит ли слово к тому, кто собирается?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I'm not going to swim today.",
       "ok": true,
       "why": "*I'm not going to* — всё верно.",
       "brief": "I'm not going to."
      },
      {
       "s": "Is Larry going to play tennis?",
       "ok": true,
       "why": "Ларри один — *Is* в начале. Всё верно.",
       "brief": "Один — *Is*."
      },
      {
       "s": "She aren't going to read.",
       "ok": false,
       "why": "She — одна: She *isn't* going to read.",
       "brief": "She — *isn't*."
      },
      {
       "s": "Do you going to visit Grandma?",
       "ok": false,
       "why": "*Do* с going to не говорят: *Are* you going to visit Grandma?",
       "brief": "Нужно *Are*."
      },
      {
       "s": "They not going to watch TV.",
       "ok": false,
       "why": "Пропало *are*: They *aren't* going to watch TV.",
       "brief": "They *aren't*."
      },
      {
       "s": "Are you going to make a cake?",
       "ok": true,
       "why": "С you — *Are* в начале. Всё верно.",
       "brief": "You — *Are*."
      }
     ],
     "why": "Вопрос: *Am / Is / Are* + кто + going to. «Не»: *I'm not*, *isn't*, *aren't*. Do и does не нужны.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We aren't going to go to the zoo.",
        "ok": true,
        "why": "С we — *aren't*. Всё верно.",
        "brief": "We *aren't*."
       },
       {
        "s": "Is they going to swim?",
        "ok": false,
        "why": "They — много: *Are* they going to swim?",
        "brief": "They — *Are*."
       },
       {
        "s": "Are Mum and Dad going to cook?",
        "ok": true,
        "why": "Мама и папа — двое: *Are* в начале. Всё верно.",
        "brief": "Двое — *Are*."
       },
       {
        "s": "I amn't going to play.",
        "ok": false,
        "why": "Слова amn't нет: *I'm not* going to play.",
        "brief": "Только *I'm not*."
       },
       {
        "s": "He isn't going to sleep.",
        "ok": true,
        "why": "He — *isn't*. Всё верно.",
        "brief": "He *isn't*."
       },
       {
        "s": "Does Lulu going to draw?",
        "ok": false,
        "why": "*Does* с going to не говорят: *Is* Lulu going to draw?",
        "brief": "Нужно *Is*."
       }
      ],
      "why": "Вопрос: *Am / Is / Are* + кто + going to. «Не»: *I'm not*, *isn't*, *aren't*. Do и does не нужны."
     }
    }
   ]
  }
 ]
};
