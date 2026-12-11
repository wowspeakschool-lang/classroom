/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-modals-deduction",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "Modal verbs (deduction)",
 "title": "He must be at home. It can't be true. She may be late",
 "memo": {
  "rule": "Точно не знаем, но делаем *вывод*. Насколько мы уверены — показывает модальный глагол: {g:must} — почти точно да, {o:may / might / could} — может быть, {r:can't} — точно нет.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:Почти точно да}:\nmust",
     "He {g:must} be at home — his bike is here.\nОн, наверное, дома: его велосипед здесь."
    ],
    [
     "{o:Может быть}:\nmay / might / could",
     "She {o:might} be at the shop.\nМожет быть, она в магазине."
    ],
    [
     "{r:Точно нет}:\ncan't / couldn't",
     "That {r:can't} be Tom — he's in Paris.\nЭто не может быть Том: он в Париже."
    ]
   ]
  },
  "tables": [
   {
    "title": "О будущем: will или should?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:100%}:\nwill",
      "The parcel {g:will} arrive tomorrow.\nПосылка придёт завтра."
     ],
     [
      "{b:около 90%}:\nshould / ought to",
      "The weather {b:should} get better tomorrow.\nЗавтра погода, скорее всего, наладится."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He mustn't be at home.",
    "good": "He can't be at home.",
    "why": "«Точно нет» в выводах — *can't*, а не mustn't (mustn't — «нельзя»)."
   },
   {
    "bad": "She can be at home now.",
    "good": "She may / might / could be at home now.",
    "why": "«Может быть, она дома» — *may, might, could*, а не can."
   },
   {
    "bad": "She may is busy.",
    "good": "She may be busy.",
    "why": "После модального — *be*, а не is / are."
   }
  ],
  "remember": "Уверен — {g:must}. Не уверен — {o:may / might / could}. Уверен, что нет, — {r:can't}. Вывод «точно нет» — никогда не mustn't.",
  "note": "*should / ought to* в значении «скорее всего» — только о будущем: Our team should win on Saturday.",
  "examples": [
   {
    "en": "You've been walking all day. You must be tired.",
    "ru": "Ты гулял весь день. Ты, наверное, устал."
   },
   {
    "en": "Someone's at the door. It might be the postman.",
    "ru": "Кто-то у двери. Может быть, это почтальон."
   },
   {
    "en": "That can't be Kate's phone. Hers is new.",
    "ru": "Это не может быть телефон Кейт. У неё новый."
   },
   {
    "en": "The new library should open next month.",
    "ru": "Новая библиотека, скорее всего, откроется в следующем месяце."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Насколько ты уверен?",
   "hint": "Уверен — must. Может быть — may / might / could. Точно нет — can't. mustn't в выводах не бывает.",
   "items": [
    {
     "q": "The lights are off and nobody answers the door. They ___ be out.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Всё говорит о том, что дома никого: почти точно — *must*."
      },
      {
       "t": "can't",
       "why": "*can't* — «точно нет». А тут почти точно да: they *must* be out."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя», в выводах его нет. Почти точно да — *must*."
      }
     ],
     "retry": {
      "q": "Her bag is still here, so she ___ be far away.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Сумка здесь — значит, далеко уйти не могла: *can't*."
       },
       {
        "t": "must",
        "why": "*must be far away* — «наверняка далеко», а сумка-то здесь. Точно нет — *can't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя», в выводах его нет. Точно нет — *can't*."
       }
      ]
     }
    },
    {
     "q": "I'm not sure where Max is. He ___ be at the library.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "«Не уверен» — значит, может быть: *might*."
      },
      {
       "t": "must",
       "why": "*must* — «почти точно». Но ты не уверен: *might*."
      },
      {
       "t": "can't",
       "why": "*can't* — «точно нет». А тут «может быть»: *might*."
      }
     ],
     "retry": {
      "q": "I don't know who's at the door. It ___ be the postman.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "«Не знаю» — значит, может быть: *could*."
       },
       {
        "t": "must",
        "why": "*must* — «почти точно». Но ты не знаешь: *could*."
       },
       {
        "t": "can't",
        "why": "*can't* — «точно нет». А тут «может быть»: *could*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Какой вывод?",
   "hint": "Факт → вывод: уверен — must, может быть — might, точно нет — can't, о будущем — should / will.",
   "items": [
    {
     "pairs": [
      {
       "l": "He's been running for an hour.",
       "r": "He must be tired.",
       "why": "Бегал час — почти наверняка устал: *must*."
      },
      {
       "l": "She's only eight years old.",
       "r": "She can't be a doctor.",
       "why": "Восьмилетняя — точно не врач: *can't*."
      },
      {
       "l": "I'm not sure where Ann is.",
       "r": "She might be at school.",
       "why": "Не уверен — *might*."
      },
      {
       "l": "The forecast says it'll be warm.",
       "r": "It should be sunny tomorrow.",
       "why": "О будущем, почти уверены — *should*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Tom's coat is on the hook.",
        "r": "He must be at home.",
        "why": "Куртка на месте — почти наверняка дома: *must*."
       },
       {
        "l": "Tom is in Paris this week.",
        "r": "That can't be him in the street.",
        "why": "Он в Париже — точно не он: *can't*."
       },
       {
        "l": "I don't know who's calling.",
        "r": "It could be Grandma.",
        "why": "Не знаю — *could*."
       },
       {
        "l": "The train is always on time.",
        "r": "It will arrive at six.",
        "why": "Поезд всегда по расписанию — 100%: *will*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальный глагол",
   "hint": "Почти точно да — must. Точно нет — can't (couldn't). mustn't в выводах не бывает.",
   "items": [
    {
     "q": "This old phone ___ be Kate's — hers is brand new.",
     "answers": [
      "can't",
      "couldn't",
      "cannot"
     ],
     "why": "У Кейт новый — значит, этот точно не её: *can't*.",
     "wrong": [
      {
       "a": [
        "mustn't"
       ],
       "why": "*mustn't* — «нельзя», в выводах его нет. Точно нет — *can't*."
      },
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка её». Но у неё новый: *can't*."
      }
     ],
     "other": "Одно слово: «точно нет».",
     "retry": {
      "q": "That ___ be Mr Hill — he's much taller.",
      "answers": [
       "can't",
       "couldn't",
       "cannot"
      ],
      "why": "Мистер Хилл выше — значит, это точно не он: *can't*.",
      "wrong": [
       {
        "a": [
         "mustn't"
        ],
        "why": "*mustn't* — «нельзя», в выводах его нет. Точно нет — *can't*."
       },
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка он». Но он выше: *can't*."
       }
      ],
      "other": "Одно слово: «точно нет»."
     }
    },
    {
     "q": "Ben has been working since seven in the morning. He ___ be exhausted.",
     "answers": [
      "must"
     ],
     "why": "С семи утра работает — почти наверняка устал: *must*.",
     "wrong": [
      {
       "a": [
        "can't"
       ],
       "why": "*can't* — «точно нет». А с семи утра работает — почти наверняка устал: *must*."
      },
      {
       "a": [
        "should"
       ],
       "why": "*should* в значении «скорее всего» — о будущем. О настоящем, когда уверен, — *must*."
      }
     ],
     "other": "Одно слово: «почти точно да».",
     "retry": {
      "q": "Look at all those presents! It ___ be her birthday.",
      "answers": [
       "must"
      ],
      "why": "Столько подарков — почти наверняка день рождения: *must*.",
      "wrong": [
       {
        "a": [
         "can't"
        ],
        "why": "*can't* — «точно нет». А подарки говорят: почти наверняка — *must*."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "*mustn't* — «нельзя», в выводах его нет. Почти точно да — *must*."
       }
      ],
      "other": "Одно слово: «почти точно да»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новые соседи",
   "hint": "Уверен — must. Не уверен — might. Точно нет — can't. О будущем — should.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия и Лео смотрят в окно: рядом кто-то переезжает.",
     "lines": [
      {
       "who": 0,
       "t": "Look, a removal van! Someone ___ be moving in next door.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Фургон для переезда — почти наверняка кто-то въезжает: *must*."
        },
        {
         "t": "can't",
         "why": "*can't* — «точно нет». А фургон у дома — почти точно да: *must*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя», в выводах его нет. Почти точно да — *must*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'm not sure, but the woman ___ be a musician — I saw a guitar.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "«Не уверен» — *might*."
        },
        {
         "t": "must",
         "why": "*must* — «почти точно». Но Лео не уверен: *might*."
        },
        {
         "t": "can't",
         "why": "*can't* — «точно нет». А тут «может быть»: *might*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the boy with her ___ be her husband — he looks about twelve!",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Ему лет двенадцать — точно не муж: *can't*."
        },
        {
         "t": "must",
         "why": "*must* — «наверняка муж». Но мальчику двенадцать: *can't*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя», в выводах его нет. Точно нет — *can't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha! Let's go and say hello."
      }
     ],
     "why": "must be moving in — почти точно; might be a musician — может быть; can't be her husband — точно нет.",
     "retry": {
      "names": [
       "Zoe",
       "Sam"
      ],
      "scene": "Зоя и Сэм видят собаку в саду.",
      "lines": [
       {
        "who": 0,
        "t": "Is that Rex in the garden? No, it ___ be him — he's at the vet's today.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Рекс у ветеринара — точно не он: *can't*."
         },
         {
          "t": "must",
          "why": "*must* — «наверняка он». Но он у ветеринара: *can't*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя», в выводах его нет. Точно нет — *can't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then it ___ be the neighbours' dog. I'm not sure.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "«Не уверен» — *might*."
         },
         {
          "t": "must",
          "why": "*must* — «почти точно». Но Сэм не уверен: *might*."
         },
         {
          "t": "can't",
          "why": "*can't* — «точно нет». А тут «может быть»: *might*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Will Rex be home soon?"
       },
       {
        "who": 1,
        "t": "Yes. The vet says he ___ be fine by Friday.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "О будущем, почти уверены (около 90%) — *should*."
         },
         {
          "t": "must",
          "why": "*must* — вывод о настоящем. О будущем «скорее всего» — *should*."
         },
         {
          "t": "can't",
          "why": "*can't* — «точно нет», а ветеринар обещает хорошее: *should*."
         }
        ]
       }
      ],
      "why": "can't be him — точно нет; might be — может быть; should be fine by Friday — о будущем, около 90%."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Насколько уверен?",
   "hint": "must — почти точно да; may / might / could — может быть; can't / couldn't — точно нет.",
   "items": [
    {
     "cols": [
      "Почти точно да",
      "Может быть",
      "Точно нет"
     ],
     "cards": [
      {
       "t": "He must be tired.",
       "c": 0,
       "why": "*must* — почти точно да."
      },
      {
       "t": "You must be joking!",
       "c": 0,
       "why": "*must* — почти точно да: «Ты, наверное, шутишь!»"
      },
      {
       "t": "She might be at work.",
       "c": 1,
       "why": "*might* — может быть."
      },
      {
       "t": "It could be true.",
       "c": 1,
       "why": "*could* — может быть."
      },
      {
       "t": "That can't be right.",
       "c": 2,
       "why": "*can't* — точно нет."
      },
      {
       "t": "He couldn't be the thief.",
       "c": 2,
       "why": "*couldn't* — точно нет."
      }
     ],
     "why": "must — да; might, could — может быть; can't, couldn't — нет.",
     "retry": {
      "cols": [
       "Почти точно да",
       "Может быть",
       "Точно нет"
      ],
      "cards": [
       {
        "t": "They must be at the beach.",
        "c": 0,
        "why": "*must* — почти точно да."
       },
       {
        "t": "This must be your bag.",
        "c": 0,
        "why": "*must* — почти точно да."
       },
       {
        "t": "It may be the postman.",
        "c": 1,
        "why": "*may* — может быть."
       },
       {
        "t": "He might be ill.",
        "c": 1,
        "why": "*might* — может быть."
       },
       {
        "t": "She can't be twenty.",
        "c": 2,
        "why": "*can't* — точно нет."
       },
       {
        "t": "That couldn't be Mum.",
        "c": 2,
        "why": "*couldn't* — точно нет."
       }
      ],
      "why": "must — да; may, might — может быть; can't, couldn't — нет."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным глаголом",
   "hint": "I'm sure … → must. Perhaps … → may / might / could. I'm sure … isn't → can't. … will probably … (о будущем) → should.",
   "items": [
    {
     "src": "I'm sure he's at home.",
     "task": "Скажи то же с модальным глаголом: He … at home.",
     "answers": [
      "He must be at home."
     ],
     "why": "«Уверен» — *must*: He must be at home.",
     "wrong": [
      {
       "a": [
        "He mustn't be at home."
       ],
       "why": "*mustn't* — «нельзя». Уверен, что да, — *must*."
      },
      {
       "a": [
        "He must is at home."
       ],
       "why": "После must — *be*, а не is."
      }
     ],
     "other": "He must …",
     "retry": {
      "src": "Perhaps she's ill.",
      "task": "Скажи то же с модальным глаголом: She … ill.",
      "answers": [
       "She may be ill.",
       "She might be ill.",
       "She could be ill."
      ],
      "why": "«Может быть» — *may / might / could*: She might be ill.",
      "wrong": [
       {
        "a": [
         "She must be ill."
        ],
        "why": "*must* — «почти точно». А perhaps — «может быть»: may / might / could."
       },
       {
        "a": [
         "She might is ill."
        ],
        "why": "После might — *be*, а не is."
       }
      ],
      "other": "She might …"
     }
    },
    {
     "src": "I'm sure it isn't true.",
     "task": "Скажи то же с модальным глаголом: It … true.",
     "answers": [
      "It can't be true.",
      "It cannot be true.",
      "It couldn't be true."
     ],
     "why": "«Уверен, что нет» — *can't*: It can't be true.",
     "wrong": [
      {
       "a": [
        "It mustn't be true."
       ],
       "why": "*mustn't* — «нельзя», в выводах его нет. Точно нет — *can't*."
      },
      {
       "a": [
        "It can't is true."
       ],
       "why": "После can't — *be*, а не is."
      }
     ],
     "other": "It can't …",
     "retry": {
      "src": "Our team will probably win on Saturday.",
      "task": "Скажи то же с should: Our team … on Saturday.",
      "answers": [
       "Our team should win on Saturday.",
       "Our team ought to win on Saturday."
      ],
      "why": "О будущем, около 90% — *should*: Our team should win.",
      "wrong": [
       {
        "a": [
         "Our team should to win on Saturday."
        ],
        "why": "После should — без to: should *win* (с to — только ought to)."
       },
       {
        "a": [
         "Our team must win on Saturday."
        ],
        "why": "*must win* звучит как «обязана победить». «Скорее всего» о будущем — *should*."
       }
      ],
      "other": "Our team should …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Может быть…",
   "hint": "«Может быть» — may, might, could. must — почти точно да, can't — точно нет.",
   "items": [
    {
     "task": "Нажми на все слова со значением «может быть».",
     "text": "That man in the photo must be Lucy's dad. The woman next to him might be her aunt, or she could be a friend. She can't be her mum. Her mum is blonde. The baby may be Lucy!",
     "ok": [
      14,
      20,
      35
     ],
     "notes": {
      "5": "*must* — «почти точно», а не «может быть».",
      "25": "*can't* — «точно нет», а не «может быть»."
     },
     "why": "«Может быть»: might be her aunt, could be a friend, may be Lucy. must — почти точно; can't — точно нет.",
     "retry": {
      "task": "Нажми на все слова со значением «может быть».",
      "text": "The light is on, so someone must be at home. It might be Dad, or it could be my brother. It can't be Mum. She's at work. She may be back at six.",
      "ok": [
       11,
       16,
       28
      ],
      "notes": {
       "6": "*must* — «почти точно», а не «может быть».",
       "21": "*can't* — «точно нет», а не «может быть»."
      },
      "why": "«Может быть»: might be Dad, could be my brother, may be back. must — почти точно; can't — точно нет."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "may / might / could — может быть; must — почти точно да; can't — точно нет.",
   "items": [
    {
     "q": "Три слова значат «может быть». Какое лишнее?",
     "cards": [
      {
       "t": "may",
       "why": "*may* — может быть."
      },
      {
       "t": "might",
       "why": "*might* — может быть."
      },
      {
       "t": "could",
       "why": "*could* — может быть."
      },
      {
       "t": "can't",
       "why": "*can't* — «точно нет», а не «может быть».",
       "ok": true
      }
     ],
     "why": "may, might, could — может быть. can't — точно нет.",
     "retry": {
      "q": "Три слова значат «может быть». Какое лишнее?",
      "cards": [
       {
        "t": "might",
        "why": "*might* — может быть."
       },
       {
        "t": "must",
        "why": "*must* — «почти точно да», а не «может быть».",
        "ok": true
       },
       {
        "t": "could",
        "why": "*could* — может быть."
       },
       {
        "t": "may",
        "why": "*may* — может быть."
       }
      ],
      "why": "might, could, may — может быть. must — почти точно да."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. «Точно нет» — can't. После модального — be.",
   "items": [
    {
     "s": "He mustn't be at home — his car isn't here.",
     "bad": 1,
     "fix": [
      "can't",
      "couldn't",
      "cannot"
     ],
     "why": "«Точно нет» — *can't*: He can't be at home.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must be at home* — «наверняка дома». А машины нет: *can't*."
      }
     ],
     "pick": {
      "2": "*be* на месте. Ошибка в модальном глаголе перед ним."
     },
     "retry": {
      "s": "That mustn't be Tom's bike — his is red.",
      "bad": 1,
      "fix": [
       "can't",
       "couldn't",
       "cannot"
      ],
      "why": "«Точно нет» — *can't*: That can't be Tom's bike.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must be* — «наверняка его». А у Тома красный: *can't*."
       }
      ],
      "pick": {
       "2": "*be* на месте. Ошибка в модальном глаголе перед ним."
      }
     }
    },
    {
     "s": "She may is at the gym.",
     "bad": 2,
     "fix": [
      "be"
     ],
     "why": "После may — *be*: She may be at the gym.",
     "wrong": [
      {
       "a": [
        "to be"
       ],
       "why": "После may — без to: may *be*."
      }
     ],
     "pick": {
      "1": "*may* на месте. Ошибка в слове после него."
     },
     "retry": {
      "s": "They might are on holiday.",
      "bad": 2,
      "fix": [
       "be"
      ],
      "why": "После might — *be*: They might be on holiday.",
      "wrong": [
       {
        "a": [
         "to be"
        ],
        "why": "После might — без to: might *be*."
       }
      ],
      "pick": {
       "1": "*might* на месте. Ошибка в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "must — уверен, may / might / could — может быть, can't — точно нет, should — о будущем. Не mustn't и не can в выводах «может быть».",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "He can't be hungry — he's just had lunch.",
       "ok": true,
       "why": "Верно: только что ел — точно не голоден: can't.",
       "brief": "Да: can't."
      },
      {
       "s": "She mustn't be at home — the lights are off.",
       "ok": false,
       "why": "«Точно нет» — *can't*: She can't be at home.",
       "brief": "Нужно: can't."
      },
      {
       "s": "Maybe it's Kate. → It can be Kate.",
       "ok": false,
       "why": "«Может быть» — *may / might / could*: It might be Kate.",
       "brief": "Нужно: might / could."
      },
      {
       "s": "You must be tired after the long trip.",
       "ok": true,
       "why": "Верно: после долгой поездки почти наверняка устал — must.",
       "brief": "Да: must."
      },
      {
       "s": "The new bridge should open next year.",
       "ok": true,
       "why": "Верно: о будущем, около 90% — should.",
       "brief": "Да: should."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "can't, must, should — верно. mustn't и can в выводах — ошибки.",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "The parcel should arrive tomorrow.",
        "ok": true,
        "why": "Верно: о будущем, около 90% — should.",
        "brief": "Да: should."
       },
       {
        "s": "He must to be at work.",
        "ok": false,
        "why": "После must — без to: He must *be* at work.",
        "brief": "Нужно: must be."
       },
       {
        "s": "It might rain later.",
        "ok": true,
        "why": "Верно: может быть — might.",
        "brief": "Да: might."
       },
       {
        "s": "We're not sure, but she must be ill.",
        "ok": false,
        "why": "«Не уверены» — *might / may / could*: she might be ill.",
        "brief": "Нужно: might."
       },
       {
        "s": "That can't be true!",
        "ok": true,
        "why": "Верно: точно нет — can't.",
        "brief": "Да: can't."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "should, might, can't — верно. must to be и must при «не уверены» — ошибки."
     }
    }
   ]
  }
 ]
};
