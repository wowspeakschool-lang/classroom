/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-modals-form",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "Modal verbs (general)",
 "title": "Модальные глаголы: must go, Can you…?, can't",
 "memo": {
  "rule": "{b:can, could, may, might, must, should, will, would} — особые глаголы: у них {r:нет ‑s, ‑ing, ‑ed}, а следующий глагол идёт {g:без to}. Вопрос и «не» — тоже без do / does.",
  "tables": [
   {
    "title": "Форма",
    "head": [
     "",
     "Так",
     "Не так"
    ],
    "rows": [
     [
      "he / she / it",
      "She {b:must} go.\nЕй надо идти.",
      "{r:She musts go.}"
     ],
     [
      "глагол после",
      "You {b:should} {g:rest}.\nТебе стоит отдохнуть.",
      "{r:You should to rest.}\n{r:You should resting.}"
     ]
    ]
   },
   {
    "title": "Вопрос и отрицание",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:+}",
      "You {b:can} help.\nТы можешь помочь."
     ],
     [
      "{r:−} not",
      "You {b:can't} (can{r:not}) help.\nТы не можешь помочь."
     ],
     [
      "{p:?} вперёд",
      "{b:Can} you help?\nТы можешь помочь?"
     ],
     [
      "{p:?} со словом",
      "{p:Where} {b:should} we meet?\nГде нам встретиться?"
     ]
    ]
   },
   {
    "title": "Короткие «не»",
    "head": [
     "Полностью",
     "Коротко"
    ],
    "rows": [
     [
      "cannot · could not",
      "{b:can't} · {b:couldn't}"
     ],
     [
      "must not · should not",
      "{b:mustn't} · {b:shouldn't}"
     ],
     [
      "will not · would not",
      "{b:won't} · {b:wouldn't}"
     ],
     [
      "may not · might not",
      "may not · {b:mightn't}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cans speak French.",
    "good": "He can speak French.",
    "why": "Модальный глагол не получает ‑s, даже с he / she."
   },
   {
    "bad": "You must to wear a uniform.",
    "good": "You must wear a uniform.",
    "why": "После модального глагола — без *to*."
   },
   {
    "bad": "Do you can help me?",
    "good": "Can you help me?",
    "why": "Без do: сам модальный глагол встаёт вперёд."
   }
  ],
  "remember": "Модальный + глагол {g:без to}: {b:must} go, {b:can} swim. Вопрос — модальный {p:вперёд}: {b:Can} you…? Отрицание — {r:not}: can't, mustn't.",
  "note": "Исключение: *ought to* — с to: You ought to rest. «Не» от may — только may not (без сокращения).",
  "examples": [
   {
    "en": "Volunteers can make a big difference.",
    "ru": "Волонтёры могут многое изменить."
   },
   {
    "en": "We shouldn't leave rubbish in the park.",
    "ru": "Нам не стоит оставлять мусор в парке."
   },
   {
    "en": "Could you help me with these boxes?",
    "ru": "Ты не мог бы помочь мне с этими коробками?"
   },
   {
    "en": "Where should we put the new bins?",
    "ru": "Куда нам поставить новые мусорные баки?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери верную форму",
   "hint": "Модальный глагол — без -s, а после него глагол без to и без -ing.",
   "items": [
    {
     "q": "Our neighbour ___ play the piano really well.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Модальный без -s, глагол после — без to: *can* play."
      },
      {
       "t": "cans",
       "why": "У модальных глаголов нет -s, даже с he / she: *can* play."
      },
      {
       "t": "can to",
       "why": "После can глагол идёт без to: can *play*."
      }
     ],
     "retry": {
      "q": "Kate ___ come to the charity fair tomorrow.",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "Модальный без -s, глагол после — без to: *might* come."
       },
       {
        "t": "mights",
        "why": "У модальных глаголов нет -s: *might* come."
       },
       {
        "t": "might to",
        "why": "После might глагол идёт без to: might *come*."
       }
      ]
     }
    },
    {
     "q": "You should ___ more vegetables.",
     "opts": [
      {
       "t": "eat",
       "ok": true,
       "why": "После should — глагол без to: should *eat*."
      },
      {
       "t": "to eat",
       "why": "После should — без to: should *eat*."
      },
      {
       "t": "eating",
       "why": "После модального — простая форма глагола, без -ing: should *eat*."
      }
     ],
     "retry": {
      "q": "We must ___ the rubbish out tonight.",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "После must — глагол без to: must *take*."
       },
       {
        "t": "to take",
        "why": "После must — без to: must *take*."
       },
       {
        "t": "taking",
        "why": "После модального — простая форма глагола, без -ing: must *take*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без?",
   "hint": "После can, could, may, might, must, should, will — без to. С to: ought to, want to, would like to.",
   "items": [
    {
     "cols": [
      "Без to",
      "С to"
     ],
     "cards": [
      {
       "t": "You must … go.",
       "c": 0,
       "why": "*must* — модальный: must go."
      },
      {
       "t": "It might … rain.",
       "c": 0,
       "why": "*might* — модальный: might rain."
      },
      {
       "t": "He can … swim.",
       "c": 0,
       "why": "*can* — модальный: can swim."
      },
      {
       "t": "You ought … rest.",
       "c": 1,
       "why": "Исключение: *ought to* — с to: ought to rest."
      },
      {
       "t": "I want … help.",
       "c": 1,
       "why": "*want* — обычный глагол: want to help."
      },
      {
       "t": "I would like … come.",
       "c": 1,
       "why": "*would like* — «хотел бы», с to: would like to come."
      }
     ],
     "why": "must, might, can — без to. ought to, want to, would like to — с to.",
     "retry": {
      "cols": [
       "Без to",
       "С to"
      ],
      "cards": [
       {
        "t": "We should … leave.",
        "c": 0,
        "why": "*should* — модальный: should leave."
       },
       {
        "t": "I will … call you.",
        "c": 0,
        "why": "*will* — модальный: will call."
       },
       {
        "t": "She may … be late.",
        "c": 0,
        "why": "*may* — модальный: may be late."
       },
       {
        "t": "We ought … help.",
        "c": 1,
        "why": "Исключение: *ought to* — с to: ought to help."
       },
       {
        "t": "I'd love … go.",
        "c": 1,
        "why": "*would love* — «очень хотел бы», с to: I'd love to go."
       },
       {
        "t": "Would you like … dance?",
        "c": 1,
        "why": "*would like* — с to: Would you like to dance?"
       }
      ],
      "why": "should, will, may — без to. ought to, would love to, would like to — с to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Сделай вопрос или отрицание",
   "hint": "Вопрос — модальный вперёд. Отрицание — not после модального (can't, won't). do / does не нужны.",
   "items": [
    {
     "src": "You can park here.",
     "task": "Сделай отрицание.",
     "answers": [
      "You can't park here.",
      "You cannot park here."
     ],
     "why": "can + not = *can't* (cannot): You can't park here.",
     "wrong": [
      {
       "a": [
        "You don't can park here."
       ],
       "why": "С модальными do не нужен: You *can't* park here."
      },
      {
       "a": [
        "You can't to park here."
       ],
       "why": "После can't — без to: can't *park*."
      }
     ],
     "other": "You … park here.",
     "retry": {
      "src": "He will help us.",
      "task": "Сделай отрицание.",
      "answers": [
       "He won't help us.",
       "He will not help us."
      ],
      "why": "will + not = *won't*: He won't help us.",
      "wrong": [
       {
        "a": [
         "He doesn't will help us."
        ],
        "why": "С модальными does не нужен: He *won't* help us."
       },
       {
        "a": [
         "He willn't help us."
        ],
        "why": "Сокращение от will not — *won't*."
       }
      ],
      "other": "He … help us."
     }
    },
    {
     "src": "She should call the police.",
     "task": "Сделай вопрос.",
     "answers": [
      "Should she call the police?"
     ],
     "why": "Модальный вперёд: *Should she* call the police?",
     "wrong": [
      {
       "a": [
        "Does she should call the police?"
       ],
       "why": "С модальными does не нужен: *Should she* call…?"
      },
      {
       "a": [
        "She should call the police?"
       ],
       "why": "В вопросе should встаёт вперёд: *Should she*…?"
      }
     ],
     "other": "Should she …?",
     "retry": {
      "src": "We must be quiet in the library.",
      "task": "Сделай вопрос.",
      "answers": [
       "Must we be quiet in the library?"
      ],
      "why": "Модальный вперёд: *Must we* be quiet…?",
      "wrong": [
       {
        "a": [
         "Do we must be quiet in the library?"
        ],
        "why": "С модальными do не нужен: *Must we*…?"
       },
       {
        "a": [
         "We must be quiet in the library?"
        ],
        "why": "В вопросе must встаёт вперёд: *Must we*…?"
       }
      ],
      "other": "Must we …?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Помощь соседям",
   "hint": "Вопрос — модальный вперёд (Can you…?). «Не» — can't, mustn't. Глагол после — без to и без -s.",
   "items": [
    {
     "names": [
      "Lily",
      "Mark"
     ],
     "scene": "Лили собирает волонтёров для благотворительного магазина.",
     "lines": [
      {
       "who": 0,
       "t": "Mark, ___ help at the charity shop on Saturday?",
       "opts": [
        {
         "t": "can you",
         "ok": true,
         "why": "Вопрос — модальный вперёд: *Can you* help?"
        },
        {
         "t": "do you can",
         "why": "С модальными do не нужен: *Can you* help?"
        },
        {
         "t": "you can",
         "why": "В вопросе can встаёт вперёд: *Can you*…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "I'd love to, but I ___ in the morning. I've got a piano lesson.",
       "opts": [
        {
         "t": "can't come",
         "ok": true,
         "why": "Отрицание — not после can: I *can't come*."
        },
        {
         "t": "don't can come",
         "why": "С модальными do не нужен: I *can't* come."
        },
        {
         "t": "can't to come",
         "why": "После can't — без to: can't *come*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No problem. You ___ after lunch.",
       "opts": [
        {
         "t": "could come",
         "ok": true,
         "why": "После could — глагол без to: could *come*."
        },
        {
         "t": "could to come",
         "why": "После could — без to: could *come*."
        },
        {
         "t": "coulds come",
         "why": "У модальных нет -s: *could* come."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. What ___ bring?",
       "opts": [
        {
         "t": "should I",
         "ok": true,
         "why": "Вопрос со словом: What + *should I*…?"
        },
        {
         "t": "I should",
         "why": "В вопросе should встаёт перед I: What *should I* bring?"
        },
        {
         "t": "do I should",
         "why": "С модальными do не нужен: What *should I* bring?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Some warm clothes. People who live on the street ___ very cold in winter.",
       "opts": [
        {
         "t": "can get",
         "ok": true,
         "why": "После can — глагол без to и без -s: can *get*."
        },
        {
         "t": "cans get",
         "why": "У модальных нет -s: *can* get."
        },
        {
         "t": "can to get",
         "why": "После can — без to: can *get*."
        }
       ]
      }
     ],
     "why": "Can you…? — модальный вперёд; can't come, could come — без to; What should I…?; can get — без -s и без to.",
     "retry": {
      "names": [
       "Dad",
       "Zoe"
      ],
      "scene": "Соседи убирают парк в воскресенье.",
      "lines": [
       {
        "who": 0,
        "t": "Zoe, the neighbours are cleaning the park on Sunday. ___ join them?",
        "opts": [
         {
          "t": "Shall we",
          "ok": true,
          "why": "Предложение — *Shall we* join them?"
         },
         {
          "t": "Do we shall",
          "why": "С модальными do не нужен: *Shall we*…?"
         },
         {
          "t": "We shall",
          "why": "В вопросе shall встаёт вперёд: *Shall we*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure! ___ bring my friend Max too?",
        "opts": [
         {
          "t": "May I",
          "ok": true,
          "why": "Просим разрешения — *May I* bring…?"
         },
         {
          "t": "Do I may",
          "why": "С модальными do не нужен: *May I*…?"
         },
         {
          "t": "I may",
          "why": "В вопросе may встаёт вперёд: *May I*…?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course. But you ___ late this time!",
        "opts": [
         {
          "t": "mustn't be",
          "ok": true,
          "why": "Отрицание — must + not: you *mustn't be* late."
         },
         {
          "t": "don't must be",
          "why": "С модальными do не нужен: you *mustn't* be late."
         },
         {
          "t": "mustn't to be",
          "why": "После mustn't — без to: mustn't *be*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. And we ___ some gloves.",
        "opts": [
         {
          "t": "should take",
          "ok": true,
          "why": "После should — глагол без to: should *take*."
         },
         {
          "t": "should to take",
          "why": "После should — без to: should *take*."
         },
         {
          "t": "shoulds take",
          "why": "У модальных нет -s: *should* take."
         }
        ]
       }
      ],
      "why": "Shall we…? May I…? — модальный вперёд; mustn't be — без do и без to; should take — без to."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово или форму",
   "hint": "Вопрос начинается с самого модального глагола. «Не» — mustn't, shouldn't, can't.",
   "items": [
    {
     "q": "___ you speak any other languages? — Yes, I can speak Spanish.",
     "answers": [
      "Can"
     ],
     "why": "Ответ «I can speak» — значит, вопрос *Can you* speak…?",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "Do you speak…? — тоже бывает, но ответ «I can» подсказывает: *Can* you speak…?"
      },
      {
       "a": [
        "Are"
       ],
       "why": "Ответ «I can» подсказывает: *Can* you speak…?"
      }
     ],
     "other": "Один модальный глагол.",
     "retry": {
      "q": "___ I open the window? — Yes, of course you may.",
      "answers": [
       "May",
       "Can",
       "Could"
      ],
      "why": "Ответ «you may» — значит, вопрос *May I* open…? (можно и Can I, Could I).",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "Ответ «you may» подсказывает модальный глагол: *May I* open the window?"
       },
       {
        "a": [
         "Am"
        ],
        "why": "Нужен модальный глагол: *May I* open…?"
       }
      ],
      "other": "Один модальный глагол."
     }
    },
    {
     "q": "We ___ (should / not) waste water.",
     "answers": [
      "shouldn't",
      "should not"
     ],
     "why": "should + not = *shouldn't*.",
     "wrong": [
      {
       "a": [
        "don't should"
       ],
       "why": "С модальными do не нужен: we *shouldn't*."
      },
      {
       "a": [
        "not should"
       ],
       "why": "*not* ставим после модального: *shouldn't*."
      }
     ],
     "other": "should + not.",
     "retry": {
      "q": "You ___ (must / not) tell anyone my secret!",
      "answers": [
       "mustn't",
       "must not"
      ],
      "why": "must + not = *mustn't*.",
      "wrong": [
       {
        "a": [
         "don't must"
        ],
        "why": "С модальными do не нужен: you *mustn't*."
       },
       {
        "a": [
         "not must"
        ],
        "why": "*not* ставим после модального: *mustn't*."
       }
      ],
      "other": "must + not."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "После модального — глагол без to, без -s, без -ing. У самого модального нет -s. do / does с ним не нужны.",
   "items": [
    {
     "task": "Нажми на все неверные слова.",
     "text": "My sister cans play the guitar. She says I should to learn too. But I don't can find the time! Maybe I will starting next week.",
     "ok": [
      2,
      10,
      15,
      23
     ],
     "notes": {
      "9": "*should* на месте. Ошибка — в слове после него.",
      "22": "*will* на месте. Ошибка — в слове после него.",
      "16": "*can* на месте, а лишнее — don't перед ним: I can't find."
     },
     "why": "Ошибки: cans → can; should to learn → should learn; don't can → can't; will starting → will start.",
     "retry": {
      "task": "Нажми на все неверные слова.",
      "text": "Our neighbour Mr Hill musts walk his dog every morning. He can walks for hours! He might to join our charity run. Does he can run fast?",
      "ok": [
       4,
       12,
       17,
       22
      ],
      "notes": {
       "16": "*might* на месте. Ошибка — в слове после него.",
       "24": "*can* на месте, но вопрос с ним строится без does."
      },
      "why": "Ошибки: musts → must; can walks → can walk; might to join → might join; Does he can…? → Can he…?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: (слово) + модальный + кто + глагол. Отрицание: модальный + not + глагол.",
   "items": [
    {
     "ru": "Куда нам поставить мусорные баки?",
     "words": [
      "where",
      "should",
      "we",
      "put",
      "the",
      "bins"
     ],
     "answer": "Where should we put the bins?",
     "why": "Where + *should* + we + put…?",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "С модальными do не нужен: Where should we put…?"
     },
     "other": "Начни с Where should …",
     "retry": {
      "ru": "Что я могу сделать, чтобы помочь?",
      "words": [
       "what",
       "can",
       "I",
       "do",
       "to",
       "help"
      ],
      "answer": "What can I do to help?",
      "why": "What + *can* + I + do…?",
      "extra": [
       "does"
      ],
      "extraWhy": {
       "does": "С модальными does не нужен: What can I do…?"
      },
      "other": "Начни с What can …"
     }
    },
    {
     "ru": "Тебе нельзя оставлять здесь велосипед.",
     "words": [
      "you",
      "mustn't",
      "leave",
      "your",
      "bike",
      "here"
     ],
     "answer": "You mustn't leave your bike here.",
     "why": "You + *mustn't* + leave… — без to.",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После mustn't — без to: mustn't leave."
     },
     "other": "Начни с You mustn't …",
     "retry": {
      "ru": "Она, может быть, не придёт сегодня.",
      "words": [
       "she",
       "might",
       "not",
       "come",
       "today"
      ],
      "answer": "She might not come today.",
      "why": "She + *might not* + come — без doesn't.",
      "extra": [
       "doesn't"
      ],
      "extraWhy": {
       "doesn't": "С модальными does не нужен: She might not come."
      },
      "other": "Начни с She might …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. У модального нет -s; после него — простая форма глагола.",
   "items": [
    {
     "s": "My cousin cans speak three languages.",
     "bad": 2,
     "fix": [
      "can"
     ],
     "why": "У модальных нет -s: My cousin *can* speak…",
     "wrong": [
      {
       "a": [
        "can to"
       ],
       "why": "После can — без to. Нужно просто *can*."
      }
     ],
     "pick": {
      "3": "*speak* на месте: после can — простая форма. Ошибка в самом can."
     },
     "retry": {
      "s": "Our dog musts stay in the garden.",
      "bad": 2,
      "fix": [
       "must"
      ],
      "why": "У модальных нет -s: Our dog *must* stay…",
      "wrong": [
       {
        "a": [
         "must to"
        ],
        "why": "После must — без to. Нужно просто *must*."
       }
      ],
      "pick": {
       "3": "*stay* на месте: после must — простая форма. Ошибка в самом must."
      }
     }
    },
    {
     "s": "You should wearing a helmet on your bike.",
     "bad": 2,
     "fix": [
      "wear"
     ],
     "why": "После should — простая форма: should *wear*.",
     "wrong": [
      {
       "a": [
        "to wear"
       ],
       "why": "После should — без to: should *wear*."
      },
      {
       "a": [
        "wears"
       ],
       "why": "После модального — без -s: should *wear*."
      }
     ],
     "pick": {
      "1": "*should* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We might visiting Grandma at the weekend.",
      "bad": 2,
      "fix": [
       "visit"
      ],
      "why": "После might — простая форма: might *visit*.",
      "wrong": [
       {
        "a": [
         "to visit"
        ],
        "why": "После might — без to: might *visit*."
       },
       {
        "a": [
         "visits"
        ],
        "why": "После модального — без -s: might *visit*."
       }
      ],
      "pick": {
       "1": "*might* на месте. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Модальный + глагол без to. Вопрос — модальный вперёд, без do / does.",
   "items": [
    {
     "q": "Какая фраза составлена неверно?",
     "cards": [
      {
       "t": "must go",
       "why": "Верно: must + глагол без to."
      },
      {
       "t": "should rest",
       "why": "Верно: should + глагол без to."
      },
      {
       "t": "can swim",
       "why": "Верно: can + глагол без to."
      },
      {
       "t": "might to come",
       "why": "Ошибка: после might — без to: might *come*.",
       "ok": true
      },
      {
       "t": "will help",
       "why": "Верно: will + глагол без to."
      }
     ],
     "why": "Лишнее — might to come: после модального to не нужен.",
     "retry": {
      "q": "Какой вопрос составлен неверно?",
      "cards": [
       {
        "t": "Can you…?",
        "why": "Верно: can — вперёд."
       },
       {
        "t": "Should I…?",
        "why": "Верно: should — вперёд."
       },
       {
        "t": "Does he must…?",
        "why": "Ошибка: с модальными does не нужен — *Must he*…?",
        "ok": true
       },
       {
        "t": "May I…?",
        "why": "Верно: may — вперёд."
       },
       {
        "t": "Will they…?",
        "why": "Верно: will — вперёд."
       }
      ],
      "why": "Лишнее — Does he must…?: с модальными do / does не нужны."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Без -s, без to (кроме ought to), без do / does.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "He can speaks English.",
       "ok": false,
       "why": "После can — без -s: He can *speak* English.",
       "brief": "Нужно: can speak."
      },
      {
       "s": "Can you help me with my bag?",
       "ok": true,
       "why": "Верно: can — вперёд.",
       "brief": "Да: Can you…?"
      },
      {
       "s": "You don't must shout.",
       "ok": false,
       "why": "С модальными do не нужен: You *mustn't* shout.",
       "brief": "Нужно: mustn't."
      },
      {
       "s": "We might go to the concert.",
       "ok": true,
       "why": "Верно: might + глагол без to.",
       "brief": "Да: might go."
      },
      {
       "s": "She ought to rest.",
       "ok": true,
       "why": "Верно: ought — исключение, с to.",
       "brief": "Да: ought to."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "can speak, mustn't — без -s и без do; ought to — с to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Does he can drive?",
        "ok": false,
        "why": "С модальными does не нужен: *Can he* drive?",
        "brief": "Нужно: Can he drive?"
       },
       {
        "s": "You shouldn't eat so many sweets.",
        "ok": true,
        "why": "Верно: shouldn't + глагол без to.",
        "brief": "Да: shouldn't eat."
       },
       {
        "s": "I will to call you later.",
        "ok": false,
        "why": "После will — без to: I will *call* you.",
        "brief": "Нужно: will call."
       },
       {
        "s": "Could you open the door, please?",
        "ok": true,
        "why": "Верно: could — вперёд.",
        "brief": "Да: Could you…?"
       },
       {
        "s": "They mustn't be late.",
        "ok": true,
        "why": "Верно: mustn't + be.",
        "brief": "Да: mustn't be."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Can he…? — без does; will call — без to."
     }
    }
   ]
  }
 ]
};
