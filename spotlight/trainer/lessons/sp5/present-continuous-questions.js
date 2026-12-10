/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-present-continuous-questions",
 "grade": 5,
 "group": "10+",
 "module": "Module 6 · Round the clock",
 "topic": "Present Continuous",
 "title": "Present Continuous: isn't working, Are you…? Yes, I am",
 "memo": {
  "rule": "Чтобы сказать «*не* делает сейчас», после {b:am / is / are} ставим {r:not}. Чтобы спросить — переносим {b:Am / Is / Are} в начало.",
  "table": {
   "head": [
    "",
    "{r:Нет}",
    "Вопрос и краткий ответ"
   ],
   "rows": [
    [
     "I",
     "I{b:'m} {r:not} sleeping.\nЯ не сплю.",
     "{b:Am} I sitting in your seat?\nЯ сижу на твоём месте?\nYes, you {b:are}. / No, you{b:'re} {r:not}."
    ],
    [
     "he / she / it",
     "She {b:is}{r:n't} cooking.\nОна не готовит.",
     "{b:Is} she cooking?\nОна готовит?\nYes, she {b:is}. / No, she {b:is}{r:n't}."
    ],
    [
     "we / you / they",
     "They {b:are}{r:n't} playing.\nОни не играют.",
     "{b:Are} they playing?\nОни играют?\nYes, they {b:are}. / No, they {b:are}{r:n't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Кто в кратком ответе",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "Are {p:you} reading?\nТы читаешь?",
      "Yes, {p:I} am. / No, {p:I}'m not."
     ],
     [
      "Am {p:I} talking too loudly?\nЯ слишком громко говорю?",
      "Yes, {p:you} are. / No, {p:you}'re not."
     ],
     [
      "Is {p:your mum} working?\nТвоя мама работает?",
      "Yes, {p:she} is. / No, {p:she} isn't."
     ],
     [
      "Are {p:the boys} swimming?\nМальчики плавают?",
      "Yes, {p:they} are. / No, {p:they} aren't."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I amn't reading.",
    "good": "I'm not reading.",
    "why": "*amn't* не бывает — только *I'm not*."
   },
   {
    "bad": "Is they playing?",
    "good": "Are they playing?",
    "why": "С they — *Are*."
   },
   {
    "bad": "Yes, I'm.",
    "good": "Yes, I am.",
    "why": "В кратком «да» не сокращаем."
   }
  ],
  "remember": "В кратком ответе глагол с -ing не повторяем: *Is he cooking? — Yes, he is.*",
  "note": "Вместо имени в ответе — он, она, они: Is *your dad* working? — Yes, *he* is. Полные формы тоже верны: is not, are not.",
  "examples": [
   {
    "en": "I'm not watching TV, I'm reading.",
    "ru": "Я не смотрю телевизор, я читаю."
   },
   {
    "en": "Is Dad cooking dinner? — Yes, he is.",
    "ru": "Папа готовит ужин? — Да."
   },
   {
    "en": "Are you listening to me? — No, I'm not. Sorry!",
    "ru": "Ты меня слушаешь? — Нет. Извини!"
   },
   {
    "en": "The children aren't sleeping.",
    "ru": "Дети не спят."
   },
   {
    "en": "Am I doing it right? — Yes, you are.",
    "ru": "Я правильно делаю? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "say": "Выбери, чего не хватает.",
   "hint": "«Не»: *I'm not*, he/she/it *isn't*, we/you/they *aren't* + глагол с -ing. Слова amn't нет. Вопрос: *Am / Is / Are* — в начало, потом кто, потом глагол с -ing: *Is* Tom *playing*?",
   "items": [
    {
     "q": "___ your brother playing computer games?",
     "opts": [
      {
       "t": "Is",
       "ok": true,
       "why": "Brother — один (he) → *Is*: Is your brother playing…?"
      },
      {
       "t": "Are",
       "why": "*Are* — для you, we, they. Brother — один → *Is*."
      },
      {
       "t": "Does",
       "why": "Здесь глагол с -ing (playing) — значит, вопрос с *Is*, а не does."
      }
     ],
     "retry": {
      "q": "___ your sister doing her homework?",
      "opts": [
       {
        "t": "Is",
        "ok": true,
        "why": "Sister — одна (she) → *Is*: Is your sister doing…?"
       },
       {
        "t": "Are",
        "why": "*Are* — для you, we, they. Sister — одна → *Is*."
       },
       {
        "t": "Does",
        "why": "Здесь глагол с -ing (doing) — значит, вопрос с *Is*, а не does."
       }
      ]
     }
    },
    {
     "q": "I ___ watching TV, I'm doing my homework.",
     "opts": [
      {
       "t": "'m not",
       "ok": true,
       "why": "С I — *I'm not*: I'm not watching TV."
      },
      {
       "t": "amn't",
       "why": "Слова *amn't* нет. Правильно: *I'm not*."
      },
      {
       "t": "don't",
       "why": "Здесь глагол с -ing (watching) — значит, *I'm not*, а не don't."
      }
     ],
     "retry": {
      "q": "I ___ sleeping, I'm just lying in bed.",
      "opts": [
       {
        "t": "'m not",
        "ok": true,
        "why": "С I — *I'm not*: I'm not sleeping."
       },
       {
        "t": "amn't",
        "why": "Слова *amn't* нет. Правильно: *I'm not*."
       },
       {
        "t": "don't",
        "why": "Здесь глагол с -ing (sleeping) — значит, *I'm not*, а не don't."
       }
      ]
     }
    },
    {
     "q": "Are you listening to music? — Yes, ___.",
     "opts": [
      {
       "t": "I am",
       "ok": true,
       "why": "Краткое «да» — без сокращения: *Yes, I am.*"
      },
      {
       "t": "I'm",
       "why": "В кратком «да» сокращать нельзя: *Yes, I am.*"
      },
      {
       "t": "I do",
       "why": "Вопрос с *Are* — ответ тоже с am/is/are: *Yes, I am.*"
      }
     ],
     "retry": {
      "q": "Are you having lunch? — Yes, ___.",
      "opts": [
       {
        "t": "I am",
        "ok": true,
        "why": "Краткое «да» — без сокращения: *Yes, I am.*"
       },
       {
        "t": "I'm",
        "why": "В кратком «да» сокращать нельзя: *Yes, I am.*"
       },
       {
        "t": "you are",
        "why": "Спросили *you* (ты) — отвечаешь про себя: *Yes, I am.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и краткий ответ",
   "say": "Соедини вопрос с кратким ответом. Смотри, о ком спрашивают.",
   "hint": "Краткий ответ: Yes/No + он, она, они… + *am / is / are* (без -ing). В «да» не сокращаем: Yes, I *am* (не Yes, I'm). В «нет»: No, I'm not / he isn't / they aren't / you're not.",
   "items": [
    {
     "pairs": [
      {
       "l": "Is your dad working?",
       "r": "Yes, he is.",
       "why": "Dad → *he*; вопрос с Is — ответ с is."
      },
      {
       "l": "Are the girls dancing?",
       "r": "No, they aren't.",
       "why": "Girls → *they*; Are → aren't."
      },
      {
       "l": "Is the cat sleeping?",
       "r": "Yes, it is.",
       "why": "Cat → *it*."
      },
      {
       "l": "Are you reading?",
       "r": "No, I'm not.",
       "why": "Спросили «ты» — отвечаешь *I*: No, I'm not."
      },
      {
       "l": "Am I singing badly?",
       "r": "No, you're not.",
       "why": "Спросили «я» — отвечают *you*: No, you're not."
      },
      {
       "l": "Is Kate cooking?",
       "r": "No, she isn't.",
       "why": "Kate → *she*; Is → isn't."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Is Grandpa reading?",
        "r": "No, he isn't.",
        "why": "Grandpa → *he*; Is → isn't."
       },
       {
        "l": "Are your friends playing?",
        "r": "Yes, they are.",
        "why": "Friends → *they*."
       },
       {
        "l": "Is the dog barking?",
        "r": "No, it isn't.",
        "why": "Dog → *it*."
       },
       {
        "l": "Are you listening?",
        "r": "Yes, I am.",
        "why": "Спросили «ты» — отвечаешь *I*: Yes, I am."
       },
       {
        "l": "Am I talking too loudly?",
        "r": "Yes, you are.",
        "why": "Спросили «я» — отвечают *you*: Yes, you are."
       },
       {
        "l": "Is Mum working?",
        "r": "Yes, she is.",
        "why": "Mum → *she*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши всё предложение.",
   "hint": "«Не»: *I'm not*, he/she/it *isn't*, we/you/they *aren't* + глагол с -ing. Слова amn't нет. Вопрос: *Am / Is / Are* — в начало, потом кто, потом глагол с -ing: *Is* Tom *playing*?",
   "items": [
    {
     "src": "Tom is riding his bike.",
     "task": "Скажи, что Том *не* катается.",
     "answers": [
      "Tom isn't riding his bike.",
      "Tom is not riding his bike.",
      "Tom's not riding his bike."
     ],
     "why": "he/she/it → *isn't* + riding.",
     "wrong": [
      {
       "a": [
        "Tom doesn't riding his bike."
       ],
       "why": "Глагол с -ing — значит, *isn't*, а не doesn't."
      },
      {
       "a": [
        "Tom not riding his bike."
       ],
       "why": "Нужно *is* + not: Tom *isn't* riding."
      },
      {
       "a": [
        "Tom aren't riding his bike."
       ],
       "why": "Tom — один → *isn't*."
      }
     ],
     "other": "Поставь not после is: Tom is not (isn't) riding his bike.",
     "retry": {
      "src": "Kate is drawing a picture.",
      "task": "Скажи, что Кейт *не* рисует.",
      "answers": [
       "Kate isn't drawing a picture.",
       "Kate is not drawing a picture.",
       "Kate's not drawing a picture."
      ],
      "why": "he/she/it → *isn't* + drawing.",
      "wrong": [
       {
        "a": [
         "Kate doesn't drawing a picture."
        ],
        "why": "Глагол с -ing — значит, *isn't*, а не doesn't."
       },
       {
        "a": [
         "Kate not drawing a picture."
        ],
        "why": "Нужно *is* + not: Kate *isn't* drawing."
       },
       {
        "a": [
         "Kate aren't drawing a picture."
        ],
        "why": "Kate — одна → *isn't*."
       }
      ],
      "other": "Поставь not после is: Kate is not (isn't) drawing a picture."
     }
    },
    {
     "src": "The children are swimming.",
     "task": "Задай вопрос: дети плавают?",
     "answers": [
      "Are the children swimming?"
     ],
     "why": "*Are* — в начало, потом the children, потом swimming.",
     "wrong": [
      {
       "a": [
        "Is the children swimming?"
       ],
       "why": "Children — много → *Are*."
      },
      {
       "a": [
        "The children are swimming?"
       ],
       "why": "В вопросе *Are* ставим в начало: *Are* the children swimming?"
      },
      {
       "a": [
        "Do the children swimming?"
       ],
       "why": "Глагол с -ing — значит, вопрос с *Are*, а не do."
      }
     ],
     "other": "Перенеси Are в начало: Are the children swimming?",
     "retry": {
      "src": "Your parents are working.",
      "task": "Задай вопрос: твои родители работают?",
      "answers": [
       "Are your parents working?"
      ],
      "why": "*Are* — в начало, потом your parents, потом working.",
      "wrong": [
       {
        "a": [
         "Is your parents working?"
        ],
        "why": "Parents — много → *Are*."
       },
       {
        "a": [
         "Your parents are working?"
        ],
        "why": "В вопросе *Are* ставим в начало: *Are* your parents working?"
       },
       {
        "a": [
         "Do your parents working?"
        ],
        "why": "Глагол с -ing — значит, вопрос с *Are*, а не do."
       }
      ],
      "other": "Перенеси Are в начало: Are your parents working?"
     }
    },
    {
     "src": "I am having breakfast.",
     "task": "Скажи, что ты *не* завтракаешь.",
     "answers": [
      "I'm not having breakfast.",
      "I am not having breakfast."
     ],
     "why": "С I — *I'm not* + having.",
     "wrong": [
      {
       "a": [
        "I amn't having breakfast."
       ],
       "why": "Слова *amn't* нет. Правильно: *I'm not*."
      },
      {
       "a": [
        "I don't having breakfast."
       ],
       "why": "Глагол с -ing — значит, *I'm not*, а не don't."
      },
      {
       "a": [
        "I not having breakfast."
       ],
       "why": "Нужно *am* + not: *I'm not* having."
      }
     ],
     "other": "Поставь not после am: I am not (I'm not) having breakfast.",
     "retry": {
      "src": "I am wearing my coat.",
      "task": "Скажи, что ты *не* в пальто (не носишь его сейчас).",
      "answers": [
       "I'm not wearing my coat.",
       "I am not wearing my coat."
      ],
      "why": "С I — *I'm not* + wearing.",
      "wrong": [
       {
        "a": [
         "I amn't wearing my coat."
        ],
        "why": "Слова *amn't* нет. Правильно: *I'm not*."
       },
       {
        "a": [
         "I don't wearing my coat."
        ],
        "why": "Глагол с -ing — значит, *I'm not*, а не don't."
       },
       {
        "a": [
         "I not wearing my coat."
        ],
        "why": "Нужно *am* + not: *I'm not* wearing."
       }
      ],
      "other": "Поставь not после am: I am not (I'm not) wearing my coat."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мама звонит домой",
   "hint": "Вопрос: *Am / Is / Are* — в начало, потом кто, потом глагол с -ing: *Is* Tom *playing*? Краткий ответ: Yes/No + он, она, они… + *am / is / are* (без -ing). В «да» не сокращаем: Yes, I *am* (не Yes, I'm). В «нет»: No, I'm not / he isn't / they aren't / you're not.",
   "items": [
    {
     "names": [
      "Mum",
      "Jack"
     ],
     "scene": "Мама звонит Джеку с работы.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! ___ you doing your homework?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "You → *Are*: Are you doing…?"
        },
        {
         "t": "Is",
         "why": "*Is* — для he, she, it. С you — *Are*."
        },
        {
         "t": "Do",
         "why": "Глагол с -ing (doing) — значит, вопрос с *Are*, а не do."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, ___. I'm watching a cartoon.",
       "opts": [
        {
         "t": "I'm not",
         "ok": true,
         "why": "Спросили «ты» — отвечаешь *I*: No, I'm not."
        },
        {
         "t": "I amn't",
         "why": "Слова *amn't* нет: *No, I'm not*."
        },
        {
         "t": "I don't",
         "why": "Вопрос с *Are* — ответ с am: *No, I'm not*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, Jack! And ___ Lucy sleeping?",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Lucy — одна (she) → *is*."
        },
        {
         "t": "are",
         "why": "*are* — для you, we, they. Lucy — одна → *is*."
        },
        {
         "t": "does",
         "why": "Глагол с -ing (sleeping) — значит, *is*, а не does."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, she ___. She's reading a book.",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Lucy — *she* → No, she *isn't*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — для you, we, they. She → *isn't*."
        },
        {
         "t": "doesn't",
         "why": "Вопрос с *is* — ответ тоже с is: *No, she isn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good for her! And you, turn off the TV, please."
      }
     ],
     "why": "Are you…? — No, I'm not. Is Lucy…? — No, she isn't.",
     "retry": {
      "names": [
       "Dad",
       "Emma"
      ],
      "scene": "Папа звонит Эмме из магазина.",
      "lines": [
       {
        "who": 0,
        "t": "Emma, ___ Mum cooking dinner?",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Mum — одна (she) → *is*."
         },
         {
          "t": "are",
          "why": "*are* — для you, we, they. Mum — одна → *is*."
         },
         {
          "t": "does",
          "why": "Глагол с -ing (cooking) — значит, *is*, а не does."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, she ___. She's making soup.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Краткое «да»: *Yes, she is.*"
         },
         {
          "t": "are",
          "why": "Mum — *she* → *is*, а не are: *Yes, she is.*"
         },
         {
          "t": "does",
          "why": "Вопрос с *is* — ответ тоже с is: *Yes, she is.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. ___ the twins playing in the garden?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "Twins — двое (they) → *Are*."
         },
         {
          "t": "Is",
          "why": "*Is* — для he, she, it. Twins — двое → *Are*."
         },
         {
          "t": "Do",
          "why": "Глагол с -ing (playing) — значит, вопрос с *Are*, а не do."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, they ___. They're watching TV.",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Twins — *they* → No, they *aren't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — для he, she, it. They → *aren't*."
         },
         {
          "t": "don't",
          "why": "Вопрос с *Are* — ответ тоже с are: *No, they aren't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. See you soon!"
       }
      ],
      "why": "Is Mum…? — Yes, she is. Are the twins…? — No, they aren't."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Закончи краткий ответ",
   "say": "Впиши, чем закончить ответ: is, isn't, are, aren't…",
   "hint": "Краткий ответ: Yes/No + он, она, они… + *am / is / are* (без -ing). В «да» не сокращаем: Yes, I *am* (не Yes, I'm). В «нет»: No, I'm not / he isn't / they aren't / you're not.",
   "items": [
    {
     "q": "Is Grandpa watching the news? — Yes, he ___.",
     "answers": [
      "is"
     ],
     "why": "Краткое «да»: *Yes, he is.*",
     "wrong": [
      {
       "a": [
        "'s"
       ],
       "why": "В кратком «да» не сокращаем: *Yes, he is.*"
      },
      {
       "a": [
        "is watching"
       ],
       "why": "В кратком ответе глагол с -ing не повторяем: *Yes, he is.*"
      },
      {
       "a": [
        "does"
       ],
       "why": "Вопрос с *Is* — ответ с is: *Yes, he is.*"
      }
     ],
     "other": "Ответ — одно слово из вопроса.",
     "retry": {
      "q": "Is your sister practising the piano? — Yes, she ___.",
      "answers": [
       "is"
      ],
      "why": "Краткое «да»: *Yes, she is.*",
      "wrong": [
       {
        "a": [
         "'s"
        ],
        "why": "В кратком «да» не сокращаем: *Yes, she is.*"
       },
       {
        "a": [
         "is practising"
        ],
        "why": "В кратком ответе глагол с -ing не повторяем: *Yes, she is.*"
       },
       {
        "a": [
         "does"
        ],
        "why": "Вопрос с *Is* — ответ с is: *Yes, she is.*"
       }
      ],
      "other": "Ответ — одно слово из вопроса."
     }
    },
    {
     "q": "Are your friends playing football? — No, they ___.",
     "answers": [
      "aren't",
      "are not",
      "'re not"
     ],
     "why": "Friends — *they* → *No, they aren't.*",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "*isn't* — для he, she, it. They → *aren't*."
      },
      {
       "a": [
        "don't"
       ],
       "why": "Вопрос с *Are* — ответ с are: *No, they aren't.*"
      },
      {
       "a": [
        "not"
       ],
       "why": "Не хватает are: *No, they aren't.*"
      }
     ],
     "other": "Нужно are + not.",
     "retry": {
      "q": "Are the boys swimming? — No, they ___.",
      "answers": [
       "aren't",
       "are not",
       "'re not"
      ],
      "why": "Boys — *they* → *No, they aren't.*",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — для he, she, it. They → *aren't*."
       },
       {
        "a": [
         "don't"
        ],
        "why": "Вопрос с *Are* — ответ с are: *No, they aren't.*"
       },
       {
        "a": [
         "not"
        ],
        "why": "Не хватает are: *No, they aren't.*"
       }
      ],
      "other": "Нужно are + not."
     }
    },
    {
     "q": "Am I sitting in your seat? — No, you ___.",
     "answers": [
      "aren't",
      "'re not",
      "are not"
     ],
     "why": "Спросили «я» — отвечают *you*: *No, you aren't* (или *you're not*).",
     "wrong": [
      {
       "a": [
        "'m not"
       ],
       "why": "Спрашивает «я», а отвечают ему «ты» — *you*: No, you *aren't*."
      },
      {
       "a": [
        "isn't"
       ],
       "why": "*isn't* — для he, she, it. You → *aren't*."
      },
      {
       "a": [
        "amn't"
       ],
       "why": "Слова amn't нет. С you — *aren't*."
      }
     ],
     "other": "С you — are + not.",
     "retry": {
      "q": "Am I talking too loudly? — No, you ___.",
      "answers": [
       "aren't",
       "'re not",
       "are not"
      ],
      "why": "Спросили «я» — отвечают *you*: *No, you aren't* (или *you're not*).",
      "wrong": [
       {
        "a": [
         "'m not"
        ],
        "why": "Спрашивает «я», а отвечают ему «ты» — *you*: No, you *aren't*."
       },
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — для he, she, it. You → *aren't*."
       },
       {
        "a": [
         "amn't"
        ],
        "why": "Слова amn't нет. С you — *aren't*."
       }
      ],
      "other": "С you — are + not."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего они не делают?",
   "hint": "Ищи глаголы с -ing после *isn't, aren't, I'm not*.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые говорят, чего люди *не* делают.",
     "text": "It's Saturday morning. Dad isn't working today, he is reading the newspaper. Mum and Kate aren't sleeping, they are making breakfast. I'm not helping, I'm drawing!",
     "ok": [
      5,
      16,
      23
     ],
     "notes": {
      "9": "*he is reading* — папа читает, это «да».",
      "19": "*they are making* — готовят, это «да».",
      "25": "*I'm drawing* — рисую, это «да».",
      "4": "Отмечай не isn't, а глагол с -ing после него: *working*."
     },
     "why": "isn't working, aren't sleeping, I'm not helping — «не делают». is reading, are making, I'm drawing — делают.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые говорят, чего люди *не* делают.",
      "text": "It's Sunday afternoon. Grandma isn't cooking, she is sitting in the garden. My brothers aren't doing their homework, they are playing football. I'm not watching TV, I'm reading!",
      "ok": [
       5,
       15,
       24
      ],
      "notes": {
       "8": "*she is sitting* — бабушка сидит, это «да».",
       "20": "*they are playing* — играют, это «да».",
       "27": "*I'm reading* — читаю, это «да».",
       "4": "Отмечай не isn't, а глагол с -ing после него: *cooking*."
      },
      "why": "isn't cooking, aren't doing, I'm not watching — «не делают». is sitting, are playing, I'm reading — делают."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "«Не»: *I'm not*, he/she/it *isn't*, we/you/they *aren't* + глагол с -ing. Слова amn't нет. Краткий ответ: Yes/No + он, она, они… + *am / is / are* (без -ing). В «да» не сокращаем: Yes, I *am* (не Yes, I'm). В «нет»: No, I'm not / he isn't / they aren't / you're not.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос или ответ?",
     "rows": [
      {
       "s": "Are you reading? — Yes, I'm.",
       "ok": false,
       "why": "В кратком «да» не сокращаем: *Yes, I am.*",
       "brief": "Yes, I am."
      },
      {
       "s": "Is the dog sleeping? — No, it isn't.",
       "ok": true,
       "why": "Верно: dog → *it*, Is → isn't.",
       "brief": "it isn't."
      },
      {
       "s": "Am I talking too loudly? — Yes, you are.",
       "ok": true,
       "why": "Верно: спросили «я» — отвечают *you are*.",
       "brief": "you are."
      },
      {
       "s": "Are your sisters dancing? — No, she isn't.",
       "ok": false,
       "why": "Sisters — много → *they*: *No, they aren't.*",
       "brief": "they aren't."
      },
      {
       "s": "I amn't watching TV.",
       "ok": false,
       "why": "Слова amn't нет: *I'm not watching TV.*",
       "brief": "I'm not."
      },
      {
       "s": "Is Tom playing the guitar?",
       "ok": true,
       "why": "Верно: Tom → *Is*, потом playing.",
       "brief": "Is Tom playing."
      }
     ],
     "why": "Yes, I am (без сокращения); No, I'm not; he/she/it isn't; they aren't; amn't не бывает.",
     "retry": {
      "q": "Правильно ли составлен вопрос или ответ?",
      "rows": [
       {
        "s": "Is your mum working? — Yes, she's.",
        "ok": false,
        "why": "В кратком «да» не сокращаем: *Yes, she is.*",
        "brief": "Yes, she is."
       },
       {
        "s": "Are the kids swimming? — No, they aren't.",
        "ok": true,
        "why": "Верно: kids → *they*, Are → aren't.",
        "brief": "they aren't."
       },
       {
        "s": "Am I doing it right? — No, you're not.",
        "ok": true,
        "why": "Верно: спросили «я» — отвечают *you're not*.",
        "brief": "you're not."
       },
       {
        "s": "Is Ben listening? — No, they aren't.",
        "ok": false,
        "why": "Ben — один → *he*: *No, he isn't.*",
        "brief": "he isn't."
       },
       {
        "s": "She not cooking now.",
        "ok": false,
        "why": "Нужно *is* + not: *She isn't cooking now.*",
        "brief": "She isn't."
       },
       {
        "s": "Are you having lunch?",
        "ok": true,
        "why": "Верно: you → *Are*, потом having.",
        "brief": "Are you having."
       }
      ],
      "why": "Yes, she is (без сокращения); he/she/it isn't; they aren't; you're not; в «нет» нужно is/are + not."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Проверь: подходит ли *Am / Is / Are* к тому, о ком речь, и есть ли is/are перед not.",
   "items": [
    {
     "s": "Is the children playing outside?",
     "bad": 0,
     "fix": [
      "Are"
     ],
     "opts": [
      "Are",
      "Am",
      "Do"
     ],
     "why": "Children — много (they) → *Are* the children playing?",
     "wrong": [
      {
       "a": [
        "Am"
       ],
       "why": "*Am* — только с I. Children — много → *Are*."
      },
      {
       "a": [
        "Do"
       ],
       "why": "Глагол с -ing — значит, вопрос с *Are*, а не do."
      }
     ],
     "pick": {
      "3": "*playing* — верно. Ошибка в первом слове."
     },
     "retry": {
      "s": "Is your friends coming to the party?",
      "bad": 0,
      "fix": [
       "Are"
      ],
      "opts": [
       "Are",
       "Am",
       "Do"
      ],
      "why": "Friends — много (they) → *Are* your friends coming?",
      "wrong": [
       {
        "a": [
         "Am"
        ],
        "why": "*Am* — только с I. Friends — много → *Are*."
       },
       {
        "a": [
         "Do"
        ],
        "why": "Глагол с -ing — значит, вопрос с *Are*, а не do."
       }
      ],
      "pick": {
       "3": "*coming* — верно. Ошибка в первом слове."
      }
     }
    },
    {
     "s": "She not doing her homework now.",
     "bad": 1,
     "fix": [
      "isn't",
      "is not"
     ],
     "opts": [
      "isn't",
      "aren't",
      "doesn't"
     ],
     "why": "Нужно *is* + not: She *isn't* doing her homework.",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "*aren't* — для you, we, they. She → *isn't*."
      },
      {
       "a": [
        "doesn't"
       ],
       "why": "Глагол с -ing — значит, *isn't*, а не doesn't."
      }
     ],
     "pick": {
      "2": "*doing* — верно. Ошибка: перед not не хватает is."
     },
     "retry": {
      "s": "My dad not working today.",
      "bad": 2,
      "fix": [
       "isn't",
       "is not"
      ],
      "opts": [
       "isn't",
       "aren't",
       "doesn't"
      ],
      "why": "Нужно *is* + not: My dad *isn't* working today.",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "*aren't* — для you, we, they. Dad → *isn't*."
       },
       {
        "a": [
         "doesn't"
        ],
        "why": "Глагол с -ing — значит, *isn't*, а не doesn't."
       }
      ],
      "pick": {
       "3": "*working* — верно. Ошибка: перед not не хватает is."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Вопрос: *Am / Is / Are* — в начало, потом кто, потом глагол с -ing: *Is* Tom *playing*?",
   "items": [
    {
     "ru": "Твоя сестра смотрит телевизор?",
     "words": [
      "is",
      "your",
      "sister",
      "watching",
      "TV"
     ],
     "extra": [
      "does"
     ],
     "answer": "Is your sister watching TV?",
     "why": "Sister — она → *Is* в начале, потом your sister, потом watching.",
     "wrong": [
      {
       "a": "your sister is watching TV",
       "why": "Это утверждение. В вопросе *Is* ставим в начало."
      }
     ],
     "extraWhy": {
      "does": "Глагол с -ing — значит, вопрос с *Is*, а не does."
     },
     "other": "Порядок: Is + your sister + watching + TV?",
     "retry": {
      "ru": "Твой брат играет в футбол?",
      "words": [
       "is",
       "your",
       "brother",
       "playing",
       "football"
      ],
      "extra": [
       "does"
      ],
      "answer": "Is your brother playing football?",
      "why": "Brother — он → *Is* в начале, потом your brother, потом playing.",
      "wrong": [
       {
        "a": "your brother is playing football",
        "why": "Это утверждение. В вопросе *Is* ставим в начало."
       }
      ],
      "extraWhy": {
       "does": "Глагол с -ing — значит, вопрос с *Is*, а не does."
      },
      "other": "Порядок: Is + your brother + playing + football?"
     }
    },
    {
     "ru": "Твои родители сегодня работают?",
     "words": [
      "are",
      "your",
      "parents",
      "working",
      "today"
     ],
     "extra": [
      "is"
     ],
     "answer": "Are your parents working today?",
     "why": "Parents — много → *Are* в начале, потом your parents, потом working.",
     "wrong": [
      {
       "a": "your parents are working today",
       "why": "Это утверждение. В вопросе *Are* ставим в начало."
      }
     ],
     "extraWhy": {
      "is": "Parents — много → *Are*, а не is."
     },
     "other": "Порядок: Are + your parents + working + today?",
     "retry": {
      "ru": "Дети сейчас спят?",
      "words": [
       "are",
       "the",
       "children",
       "sleeping",
       "now"
      ],
      "extra": [
       "is"
      ],
      "answer": "Are the children sleeping now?",
      "why": "Children — много → *Are* в начале, потом the children, потом sleeping.",
      "wrong": [
       {
        "a": "the children are sleeping now",
        "why": "Это утверждение. В вопросе *Are* ставим в начало."
       }
      ],
      "extraWhy": {
       "is": "Children — много → *Are*, а не is."
      },
      "other": "Порядок: Are + the children + sleeping + now?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Краткий ответ: Yes/No + он, она, они… + *am / is / are* (без -ing). В «да» не сокращаем: Yes, I *am* (не Yes, I'm). В «нет»: No, I'm not / he isn't / they aren't / you're not.",
   "items": [
    {
     "q": "Вопрос: *Is your dad cooking?* Три ответа подходят. Какой — нет?",
     "cards": [
      {
       "t": "Yes, he is.",
       "why": "Подходит: dad → he, Is → is."
      },
      {
       "t": "No, he isn't.",
       "why": "Подходит: dad → he, Is → isn't."
      },
      {
       "t": "Yes, he's.",
       "ok": true,
       "why": "Не подходит: в кратком «да» не сокращаем — *Yes, he is.*"
      },
      {
       "t": "No, he's not.",
       "why": "Подходит: he's not = he isn't."
      }
     ],
     "why": "Yes, he is / No, he isn't / No, he's not — верно; Yes, he's — так нельзя.",
     "retry": {
      "q": "Вопрос: *Are you listening?* Три ответа подходят. Какой — нет?",
      "cards": [
       {
        "t": "Yes, I am.",
        "why": "Подходит: you → I, Are → am."
       },
       {
        "t": "No, I'm not.",
        "why": "Подходит: you → I, нет — I'm not."
       },
       {
        "t": "No, I amn't.",
        "ok": true,
        "why": "Не подходит: слова amn't нет — *No, I'm not.*"
       },
       {
        "t": "No, I am not.",
        "why": "Подходит: полная форма I am not тоже верна."
       }
      ],
      "why": "Yes, I am / No, I'm not / No, I am not — верно; amn't не бывает."
     }
    }
   ]
  }
 ]
};
