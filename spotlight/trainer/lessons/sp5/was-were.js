/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-was-were",
 "grade": 5,
 "group": "10+",
 "module": "Module 9 · Modern living",
 "topic": "to be (Past: was/were)",
 "title": "was / were: был, была, были",
 "memo": {
  "rule": "*was / were* — это am / is / are в прошлом: «был, была, были». В вопросе was / were ставим на первое место.",
  "table": {
   "head": [
    "",
    "Был(-а, -и)",
    "Не был(-а, -и)"
   ],
   "rows": [
    [
     "I, he, she, it\nодин человек или предмет",
     "I {b:was} at the zoo.\nЯ был в зоопарке.",
     "She {b:was}{r:n't} at home.\nЕё не было дома."
    ],
    [
     "you, we, they\nты, вы и много",
     "We {o:were} at the cinema.\nМы были в кино.",
     "They {o:were}{r:n't} at school.\nИх не было в школе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопросы и короткие ответы",
    "head": [
     "Вопрос",
     "Да",
     "Нет"
    ],
    "rows": [
     [
      "{b:Was} he at the museum?\nОн был в музее?",
      "Yes, he {b:was}.",
      "No, he {b:was}{r:n't}."
     ],
     [
      "{o:Were} you in the park?\nТы был в парке?",
      "Yes, I {b:was}.",
      "No, I {b:was}{r:n't}."
     ],
     [
      "{o:Were} they at the zoo?\nОни были в зоопарке?",
      "Yes, they {o:were}.",
      "No, they {o:were}{r:n't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My friends was at the theme park.",
    "good": "My friends were at the theme park.",
    "why": "Друзей много — *were*."
   },
   {
    "bad": "Were you at home? — Yes, I were.",
    "good": "Were you at home? — Yes, I was.",
    "why": "Отвечаем про себя — *I was*."
   },
   {
    "bad": "Where you were yesterday?",
    "good": "Where were you yesterday?",
    "why": "В вопросе *were* — перед *you*."
   }
  ],
  "remember": "Один (I, he, she, it) → {b:was}. *You* и много (we, they) → {o:were}. Не был → {b:wasn't} / {o:weren't}.",
  "note": "wasn't = was not, weren't = were not. Слова-подсказки прошлого: *yesterday, last week, last Saturday*.",
  "examples": [
   {
    "en": "I was at the aquarium yesterday.",
    "ru": "Вчера я был в океанариуме."
   },
   {
    "en": "The film wasn't very good.",
    "ru": "Фильм был не очень хороший."
   },
   {
    "en": "Were your friends at the party? — Yes, they were.",
    "ru": "Твои друзья были на празднике? — Да."
   },
   {
    "en": "Where were you last Sunday?",
    "ru": "Где ты был в прошлое воскресенье?"
   },
   {
    "en": "Was it cold? — No, it wasn't.",
    "ru": "Было холодно? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "was или were?",
   "hint": "I, he, she, it, один предмет → *was*. You, we, they, много → *were*. Прошлое (yesterday, last…) — значит was / were, а не am / is / are.",
   "items": [
    {
     "q": "My friends ___ at the bowling alley yesterday.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "Друзей много (they) → *were*."
      },
      {
       "t": "was",
       "why": "*was* — для одного. Друзей много → *were*."
      },
      {
       "t": "are",
       "why": "*yesterday* — это прошлое, нужно *were*, а не are."
      }
     ],
     "retry": {
      "q": "Tom and Sally ___ at the ice rink last Saturday.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "Том и Салли — двое (they) → *were*."
       },
       {
        "t": "was",
        "why": "*was* — для одного. Тут двое → *were*."
       },
       {
        "t": "are",
        "why": "*last Saturday* — это прошлое, нужно *were*, а не are."
       }
      ]
     }
    },
    {
     "q": "I ___ at the art gallery last weekend.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "С *I* в прошлом — *was*."
      },
      {
       "t": "were",
       "why": "С *I* — *was*: I was."
      },
      {
       "t": "am",
       "why": "*last weekend* — это прошлое, нужно *was*, а не am."
      }
     ],
     "retry": {
      "q": "My sister ___ at the aquarium yesterday.",
      "opts": [
       {
        "t": "was",
        "ok": true,
        "why": "Сестра одна (she) → *was*."
       },
       {
        "t": "were",
        "why": "Сестра одна (she) → *was*."
       },
       {
        "t": "is",
        "why": "*yesterday* — это прошлое, нужно *was*, а не is."
       }
      ]
     }
    },
    {
     "q": "___ you at the cinema last night?",
     "opts": [
      {
       "t": "Were",
       "ok": true,
       "why": "С *you* всегда *were* — даже если «ты» один."
      },
      {
       "t": "Was",
       "why": "С *you* всегда *were*, даже если спрашиваем одного человека."
      },
      {
       "t": "Are",
       "why": "*last night* — это прошлое, нужно *Were*, а не Are."
      }
     ],
     "retry": {
      "q": "___ your mum at home yesterday?",
      "opts": [
       {
        "t": "Was",
        "ok": true,
        "why": "Мама одна (she) → *Was*."
       },
       {
        "t": "Were",
        "why": "Мама одна (she) → *Was*. Were — для you и для многих."
       },
       {
        "t": "Is",
        "why": "*yesterday* — это прошлое, нужно *Was*, а не Is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "say": "Что будет на месте точек: was или were?",
   "hint": "Один человек или предмет → *was*. You и много → *were*.",
   "items": [
    {
     "cols": [
      "*was*",
      "*were*"
     ],
     "why": "I, he, she, it и один предмет → was; you, we, they и много → were.",
     "cards": [
      {
       "t": "I … at home.",
       "c": 0,
       "why": "*I* → was."
      },
      {
       "t": "My brother … at school.",
       "c": 0,
       "why": "Брат один (he) → was."
      },
      {
       "t": "The museum … closed.",
       "c": 0,
       "why": "Музей один (it) → was."
      },
      {
       "t": "You … late!",
       "c": 1,
       "why": "*You* → всегда were."
      },
      {
       "t": "We … at the zoo.",
       "c": 1,
       "why": "*We* → were."
      },
      {
       "t": "Kate and Jack … at the cinema.",
       "c": 1,
       "why": "Двое (they) → were."
      },
      {
       "t": "The tickets … cheap.",
       "c": 1,
       "why": "Билетов много (they) → were."
      }
     ],
     "retry": {
      "cols": [
       "*was*",
       "*were*"
      ],
      "why": "I, he, she, it и один предмет → was; you, we, they и много → were.",
      "cards": [
       {
        "t": "She … at the ice rink.",
        "c": 0,
        "why": "*She* → was."
       },
       {
        "t": "The theme park … great.",
        "c": 0,
        "why": "Парк один (it) → was."
       },
       {
        "t": "My mum … at work.",
        "c": 0,
        "why": "Мама одна (she) → was."
       },
       {
        "t": "They … at the museum.",
        "c": 1,
        "why": "*They* → were."
       },
       {
        "t": "You … right.",
        "c": 1,
        "why": "*You* → всегда were."
       },
       {
        "t": "My friends … at the party.",
        "c": 1,
        "why": "Друзей много (they) → were."
       },
       {
        "t": "Tom and I … at the aquarium.",
        "c": 1,
        "why": "Том и я — это we → were."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши was, were, wasn't или weren't",
   "say": "Напиши одно слово: was, were, wasn't или weren't.",
   "hint": "Один → *was / wasn't*, you и много → *were / weren't*. Смотри по смыслу: был или не был.",
   "items": [
    {
     "q": "We ___ at school yesterday. It was Sunday!",
     "answers": [
      "weren't",
      "were not"
     ],
     "why": "В воскресенье в школу не ходят — значит «не были». С *we* — *weren't*.",
     "wrong": [
      {
       "a": [
        "wasn't",
        "was not"
       ],
       "why": "С *we* — *were*: *weren't*."
      },
      {
       "a": [
        "were"
       ],
       "why": "Было воскресенье — в школе не были. Нужно отрицание: *weren't*."
      }
     ],
     "other": "По смыслу «не были», а *we* — это много.",
     "retry": {
      "q": "The children ___ at school last Saturday. It was a holiday.",
      "answers": [
       "weren't",
       "were not"
      ],
      "why": "Был выходной — значит «не были». Детей много (they) — *weren't*.",
      "wrong": [
       {
        "a": [
         "wasn't",
         "was not"
        ],
        "why": "Детей много (they) — *weren't*."
       },
       {
        "a": [
         "were"
        ],
        "why": "Был выходной — в школе не были. Нужно отрицание: *weren't*."
       }
      ],
      "other": "По смыслу «не были», а детей много."
     }
    },
    {
     "q": "The film ___ very good. It was boring.",
     "answers": [
      "wasn't",
      "was not"
     ],
     "why": "Фильм был скучный — значит «не очень хороший». Фильм один (it) — *wasn't*.",
     "wrong": [
      {
       "a": [
        "weren't",
        "were not"
       ],
       "why": "Фильм один (it) — *wasn't*."
      },
      {
       "a": [
        "was"
       ],
       "why": "Фильм был скучный, значит «не хороший». Нужно отрицание: *wasn't*."
      }
     ],
     "other": "По смыслу «не был», а фильм один.",
     "retry": {
      "q": "The ice rink ___ open yesterday. It was closed.",
      "answers": [
       "wasn't",
       "was not"
      ],
      "why": "Каток был закрыт — значит «не был открыт». Каток один (it) — *wasn't*.",
      "wrong": [
       {
        "a": [
         "weren't",
         "were not"
        ],
        "why": "Каток один (it) — *wasn't*."
       },
       {
        "a": [
         "was"
        ],
        "why": "Каток был закрыт, значит «не был открыт». Нужно отрицание: *wasn't*."
       }
      ],
      "other": "По смыслу «не был», а каток один."
     }
    },
    {
     "q": "Where ___ you yesterday?",
     "answers": [
      "were"
     ],
     "why": "С *you* — *were*: Where were you?",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "С *you* всегда *were*, даже если спрашиваем одного."
      },
      {
       "a": [
        "are"
       ],
       "why": "*yesterday* — прошлое, нужно *were*."
      }
     ],
     "other": "Вопрос о прошлом, и спрашиваем *you*.",
     "retry": {
      "q": "Where ___ Ann last night?",
      "answers": [
       "was"
      ],
      "why": "Энн одна (she) — *was*: Where was Ann?",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "Энн одна (she) — *was*."
       },
       {
        "a": [
         "is"
        ],
        "why": "*last night* — прошлое, нужно *was*."
       }
      ],
      "other": "Вопрос о прошлом, а Энн — одна."
     }
    },
    {
     "q": "— Was it hot yesterday? — No, it ___.",
     "answers": [
      "wasn't",
      "was not"
     ],
     "why": "Короткий ответ «нет»: *No, it wasn't.*",
     "wrong": [
      {
       "a": [
        "weren't"
       ],
       "why": "С *it* — *was*: No, it *wasn't*."
      },
      {
       "a": [
        "was"
       ],
       "why": "Ответ начинается с No — нужно *wasn't*."
      }
     ],
     "other": "Ответ «нет» про *it* — повтори глагол из вопроса с n't.",
     "retry": {
      "q": "— Were they at the zoo? — Yes, they ___.",
      "answers": [
       "were"
      ],
      "why": "Короткий ответ «да»: *Yes, they were.*",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С *they* — *were*: Yes, they *were*."
       },
       {
        "a": [
         "weren't"
        ],
        "why": "Ответ начинается с Yes — нужно *were*, без n't."
       }
      ],
      "other": "Ответ «да» про *they* — повтори глагол из вопроса."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был в выходные?",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "I, he, she, it → *was*; you, we, they → *were*. Смотри по смыслу: был или не был.",
   "items": [
    {
     "names": [
      "Lucy",
      "Ben"
     ],
     "scene": "Понедельник. Люси и Бен рассказывают, где были в выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Ben! Where ___ you on Saturday?",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "С *you* — *were*."
        },
        {
         "t": "was",
         "why": "С *you* всегда *were*, даже если спрашиваем одного."
        },
        {
         "t": "are",
         "why": "Суббота уже прошла — нужно *were*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ at the new theme park with my cousins.",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "С *I* — *was*."
        },
        {
         "t": "were",
         "why": "С *I* — *was*."
        },
        {
         "t": "am",
         "why": "Это было в субботу, в прошлом — нужно *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! ___ it fun?",
       "opts": [
        {
         "t": "Was",
         "ok": true,
         "why": "*it* (парк, поездка) — *Was*."
        },
        {
         "t": "Were",
         "why": "С *it* — *Was*. Were — для you и для многих."
        },
        {
         "t": "Is",
         "why": "Речь о субботе, о прошлом — нужно *Was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! The rides ___ really fast. And you?",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Аттракционов много (they) — *were*."
        },
        {
         "t": "was",
         "why": "Аттракционов много — *were*."
        },
        {
         "t": "are",
         "why": "Бен рассказывает про субботу — нужно *were*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I was ill, so I ___ at home all weekend.",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "С *I* — *was*. Болела — значит была дома."
        },
        {
         "t": "were",
         "why": "С *I* — *was*."
        },
        {
         "t": "wasn't",
         "why": "По смыслу Люси болела — значит *была* дома: *was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! ___ your parents at home too?",
       "opts": [
        {
         "t": "Were",
         "ok": true,
         "why": "Родителей двое (they) — *Were*."
        },
        {
         "t": "Was",
         "why": "Родителей двое (they) — *Were*."
        },
        {
         "t": "Are",
         "why": "Речь о выходных, о прошлом — нужно *Were*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, they ___. They were at work.",
       "opts": [
        {
         "t": "weren't",
         "ok": true,
         "why": "Короткий ответ «нет» про *they*: *No, they weren't.*"
        },
        {
         "t": "wasn't",
         "why": "С *they* — *weren't*."
        },
        {
         "t": "aren't",
         "why": "Речь о прошлом — нужно *weren't*."
        }
       ]
      }
     ],
     "why": "I, he, she, it → was / wasn't; you, we, they → were / weren't.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Мия и Сэм болтают на перемене о вчерашнем дне.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, where ___ you yesterday afternoon?",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "С *you* — *were*."
         },
         {
          "t": "was",
          "why": "С *you* всегда *were*, даже если спрашиваем одного."
         },
         {
          "t": "are",
          "why": "Вчера — прошлое, нужно *were*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ at the aquarium with my dad.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "С *I* — *was*."
         },
         {
          "t": "were",
          "why": "С *I* — *was*."
         },
         {
          "t": "am",
          "why": "Это было вчера — нужно *was*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! ___ it interesting?",
        "opts": [
         {
          "t": "Was",
          "ok": true,
          "why": "*it* — *Was*."
         },
         {
          "t": "Were",
          "why": "С *it* — *Was*. Were — для you и для многих."
         },
         {
          "t": "Is",
          "why": "Речь о вчерашнем дне — нужно *Was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! The sharks ___ huge. Where were you?",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Акул много (they) — *were*."
         },
         {
          "t": "was",
          "why": "Акул много — *were*."
         },
         {
          "t": "are",
          "why": "Сэм рассказывает про вчера — нужно *were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I wasn't well, so I ___ at home.",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "С *I* — *was*. Плохо себя чувствовала — значит была дома."
         },
         {
          "t": "were",
          "why": "С *I* — *was*."
         },
         {
          "t": "wasn't",
          "why": "По смыслу Мия плохо себя чувствовала — значит *была* дома: *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Poor you! ___ your brothers at home too?",
        "opts": [
         {
          "t": "Were",
          "ok": true,
          "why": "Братьев много (they) — *Were*."
         },
         {
          "t": "Was",
          "why": "Братьев много (they) — *Were*."
         },
         {
          "t": "Are",
          "why": "Речь о вчерашнем дне — нужно *Were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, they ___. They were at football practice.",
        "opts": [
         {
          "t": "weren't",
          "ok": true,
          "why": "Короткий ответ «нет» про *they*: *No, they weren't.*"
         },
         {
          "t": "wasn't",
          "why": "С *they* — *weren't*."
         },
         {
          "t": "aren't",
          "why": "Речь о прошлом — нужно *weren't*."
         }
        ]
       }
      ],
      "why": "I, he, she, it → was / wasn't; you, we, they → were / weren't."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение целиком.",
   "hint": "Отрицание: *was → wasn't*, *were → weren't*. Вопрос: *was / were* ставим на первое место.",
   "items": [
    {
     "src": "Kate was at the museum yesterday.",
     "task": "Сделай отрицание.",
     "answers": [
      "Kate wasn't at the museum yesterday.",
      "Kate was not at the museum yesterday."
     ],
     "why": "Отрицание: *was → wasn't*.",
     "wrong": [
      {
       "a": [
        "Kate weren't at the museum yesterday."
       ],
       "why": "Кейт одна (she) — *wasn't*."
      },
      {
       "a": [
        "Kate not was at the museum yesterday.",
        "Kate didn't was at the museum yesterday."
       ],
       "why": "Просто добавь *n't* к was: *wasn't*."
      }
     ],
     "other": "Оставь предложение как есть, только вместо was поставь *wasn't*.",
     "retry": {
      "src": "Tom was at the bowling alley last Sunday.",
      "task": "Сделай отрицание.",
      "answers": [
       "Tom wasn't at the bowling alley last Sunday.",
       "Tom was not at the bowling alley last Sunday."
      ],
      "why": "Отрицание: *was → wasn't*.",
      "wrong": [
       {
        "a": [
         "Tom weren't at the bowling alley last Sunday."
        ],
        "why": "Том один (he) — *wasn't*."
       },
       {
        "a": [
         "Tom not was at the bowling alley last Sunday.",
         "Tom didn't was at the bowling alley last Sunday."
        ],
        "why": "Просто добавь *n't* к was: *wasn't*."
       }
      ],
      "other": "Оставь предложение как есть, только вместо was поставь *wasn't*."
     }
    },
    {
     "src": "They were at the aquarium last weekend.",
     "task": "Задай вопрос.",
     "answers": [
      "Were they at the aquarium last weekend?"
     ],
     "why": "В вопросе *were* ставим на первое место: *Were they …?*",
     "wrong": [
      {
       "a": [
        "Was they at the aquarium last weekend?"
       ],
       "why": "С *they* — *Were*."
      },
      {
       "a": [
        "They were at the aquarium last weekend?"
       ],
       "why": "В вопросе *were* выходит вперёд: *Were they …?*"
      }
     ],
     "other": "Поставь *were* в начало, потом *they* и остальное.",
     "retry": {
      "src": "Your friends were at the cinema yesterday.",
      "task": "Задай вопрос.",
      "answers": [
       "Were your friends at the cinema yesterday?"
      ],
      "why": "В вопросе *were* ставим на первое место: *Were your friends …?*",
      "wrong": [
       {
        "a": [
         "Was your friends at the cinema yesterday?"
        ],
        "why": "Друзей много — *Were*."
       },
       {
        "a": [
         "Your friends were at the cinema yesterday?"
        ],
        "why": "В вопросе *were* выходит вперёд: *Were your friends …?*"
       }
      ],
      "other": "Поставь *were* в начало, потом *your friends* и остальное."
     }
    },
    {
     "src": "The tickets were expensive.",
     "task": "Сделай отрицание.",
     "answers": [
      "The tickets weren't expensive.",
      "The tickets were not expensive."
     ],
     "why": "Отрицание: *were → weren't*.",
     "wrong": [
      {
       "a": [
        "The tickets wasn't expensive."
       ],
       "why": "Билетов много — *weren't*."
      },
      {
       "a": [
        "The tickets not were expensive.",
        "The tickets didn't were expensive."
       ],
       "why": "Просто добавь *n't* к were: *weren't*."
      }
     ],
     "other": "Оставь предложение как есть, только вместо were поставь *weren't*.",
     "retry": {
      "src": "The shops were open.",
      "task": "Сделай отрицание.",
      "answers": [
       "The shops weren't open.",
       "The shops were not open."
      ],
      "why": "Отрицание: *were → weren't*.",
      "wrong": [
       {
        "a": [
         "The shops wasn't open."
        ],
        "why": "Магазинов много — *weren't*."
       },
       {
        "a": [
         "The shops not were open.",
         "The shops didn't were open."
        ],
        "why": "Просто добавь *n't* к were: *weren't*."
       }
      ],
      "other": "Оставь предложение как есть, только вместо were поставь *weren't*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и короткий ответ",
   "say": "Соедини вопрос с подходящим ответом.",
   "hint": "В коротком ответе повторяем *was / were* из вопроса. Спрашивают «you» — отвечаем про себя: *I was*. Смотри, о ком вопрос: he, she, it, we, they.",
   "items": [
    {
     "pairs": [
      {
       "l": "Were you at the zoo, Tom?",
       "r": "Yes, I was.",
       "why": "Спрашивают Тома (you) — он отвечает про себя: *I was*."
      },
      {
       "l": "Was Ann at the party?",
       "r": "No, she wasn't.",
       "why": "Энн — *she*: No, she *wasn't*."
      },
      {
       "l": "Were your parents at home?",
       "r": "Yes, they were.",
       "why": "Родители — *they*: Yes, they *were*."
      },
      {
       "l": "Was the film good?",
       "r": "No, it wasn't.",
       "why": "Фильм — *it*: No, it *wasn't*."
      },
      {
       "l": "Was your dad at work?",
       "r": "Yes, he was.",
       "why": "Папа — *he*: Yes, he *was*."
      },
      {
       "l": "Were you and Sam in the park?",
       "r": "No, we weren't.",
       "why": "Ты и Сэм — это *we*: No, we *weren't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Were you at the ice rink, Kate?",
        "r": "No, I wasn't.",
        "why": "Спрашивают Кейт (you) — она отвечает про себя: *I wasn't*."
       },
       {
        "l": "Was Jack at school?",
        "r": "Yes, he was.",
        "why": "Джек — *he*: Yes, he *was*."
       },
       {
        "l": "Were the children at the museum?",
        "r": "No, they weren't.",
        "why": "Дети — *they*: No, they *weren't*."
       },
       {
        "l": "Was it cold yesterday?",
        "r": "Yes, it was.",
        "why": "*it*: Yes, it *was*."
       },
       {
        "l": "Was your sister at the cinema?",
        "r": "No, she wasn't.",
        "why": "Сестра — *she*: No, she *wasn't*."
       },
       {
        "l": "Were you and your brother at home?",
        "r": "Yes, we were.",
        "why": "Ты и брат — это *we*: Yes, we *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "В вопросе сначала *where*, потом *was / were*, потом о ком спрашиваем. Один → was, you и много → were.",
   "items": [
    {
     "ru": "Где ты был вчера?",
     "words": [
      "where",
      "were",
      "you",
      "yesterday"
     ],
     "extra": [
      "was"
     ],
     "answer": "Where were you yesterday?",
     "why": "С *you* — *were*; в вопросе were стоит перед you.",
     "wrong": [
      {
       "a": "where you were yesterday",
       "why": "В вопросе *were* ставим перед *you*: Where were you…?"
      }
     ],
     "extraWhy": {
      "was": "С *you* всегда *were*, даже если спрашиваем одного."
     },
     "retry": {
      "ru": "Где был твой брат в субботу?",
      "words": [
       "where",
       "was",
       "your",
       "brother",
       "on",
       "Saturday"
      ],
      "extra": [
       "were"
      ],
      "answer": "Where was your brother on Saturday?",
      "why": "Брат один (he) — *was*; в вопросе was стоит перед your brother.",
      "wrong": [
       {
        "a": "where your brother was on Saturday",
        "why": "В вопросе *was* ставим перед *your brother*: Where was your brother…?"
       }
      ],
      "extraWhy": {
       "were": "Брат один (he) — *was*."
      }
     }
    },
    {
     "ru": "Мы не были в музее в прошлое воскресенье.",
     "words": [
      "we",
      "weren't",
      "at",
      "the",
      "museum",
      "last",
      "Sunday"
     ],
     "extra": [
      "wasn't"
     ],
     "answer": "We weren't at the museum last Sunday.",
     "alt": [
      "Last Sunday we weren't at the museum."
     ],
     "why": "С *we* — *weren't*.",
     "extraWhy": {
      "wasn't": "С *we* — *weren't*."
     },
     "retry": {
      "ru": "Мамы не было дома вчера вечером.",
      "words": [
       "my",
       "mum",
       "wasn't",
       "at",
       "home",
       "last",
       "night"
      ],
      "extra": [
       "weren't"
      ],
      "answer": "My mum wasn't at home last night.",
      "alt": [
       "Last night my mum wasn't at home."
      ],
      "why": "Мама одна (she) — *wasn't*.",
      "extraWhy": {
       "weren't": "Мама одна (she) — *wasn't*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Один → *was*, you и много → *were*. В ответе на «Were you…?» говорим *I was / I wasn't*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "I was at the theme park on Sunday.",
       "ok": true,
       "why": "Здесь всё верно: с *I* — *was*.",
       "brief": "I → was."
      },
      {
       "s": "My friends was at the zoo.",
       "ok": false,
       "why": "Друзей много — *were*: My friends *were* at the zoo.",
       "brief": "много → were."
      },
      {
       "s": "Were you at home yesterday? — Yes, I were.",
       "ok": false,
       "why": "Отвечаем про себя — *I was*: Yes, I *was*.",
       "brief": "I → was."
      },
      {
       "s": "The museum wasn't open on Monday.",
       "ok": true,
       "why": "Здесь всё верно: музей один — *wasn't*.",
       "brief": "один → wasn't."
      },
      {
       "s": "Was the tickets cheap?",
       "ok": false,
       "why": "Билетов много — *Were*: *Were* the tickets cheap?",
       "brief": "много → were."
      },
      {
       "s": "We weren't at school last Saturday.",
       "ok": true,
       "why": "Здесь всё верно: с *we* — *weren't*.",
       "brief": "we → weren't."
      }
     ],
     "why": "I, he, she, it → was; you, we, they → were.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "She was at the art gallery yesterday.",
        "ok": true,
        "why": "Здесь всё верно: с *she* — *was*.",
        "brief": "she → was."
       },
       {
        "s": "The children was at the ice rink.",
        "ok": false,
        "why": "Детей много — *were*: The children *were* at the ice rink.",
        "brief": "много → were."
       },
       {
        "s": "Were you at the cinema? — No, I weren't.",
        "ok": false,
        "why": "Отвечаем про себя — *I wasn't*: No, I *wasn't*.",
        "brief": "I → wasn't."
       },
       {
        "s": "It wasn't cold last weekend.",
        "ok": true,
        "why": "Здесь всё верно: с *it* — *wasn't*.",
        "brief": "it → wasn't."
       },
       {
        "s": "Was your parents at home?",
        "ok": false,
        "why": "Родителей двое — *Were*: *Were* your parents at home?",
        "brief": "много → were."
       },
       {
        "s": "They were at the bowling alley on Friday.",
        "ok": true,
        "why": "Здесь всё верно: с *they* — *were*.",
        "brief": "they → were."
       }
      ],
      "why": "I, he, she, it → was; you, we, they → were."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "Посмотри, о ком речь: один → *was*, you и много → *were*.",
   "items": [
    {
     "s": "Ben and Lucy was at the aquarium yesterday.",
     "bad": 3,
     "fix": [
      "were"
     ],
     "why": "Бен и Люси — двое (they) → *were*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*yesterday* — прошлое, нужно *were*."
      }
     ],
     "pick": {
      "7": "*yesterday* — верно: это слово прошлого, поэтому was / were."
     },
     "retry": {
      "s": "My cousins was at the theme park last week.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "Двоюродных братьев и сестёр несколько (they) → *were*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*last week* — прошлое, нужно *were*."
       }
      ],
      "pick": {
       "0": "*My* — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "Where was you last Saturday?",
     "bad": 1,
     "fix": [
      "were"
     ],
     "why": "С *you* всегда *were*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*last Saturday* — прошлое, нужно *were*."
      }
     ],
     "pick": {
      "0": "*Where* — верно: вопросительное слово стоит первым."
     },
     "retry": {
      "s": "Was you at the party yesterday?",
      "bad": 0,
      "fix": [
       "Were"
      ],
      "why": "С *you* всегда *Were*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*yesterday* — прошлое, нужно *Were*."
       }
      ],
      "pick": {
       "1": "*you* — верно, ошибка в глаголе перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "You, we, they и много людей или предметов → *were*. Один предмет или человек → *was*.",
   "items": [
    {
     "q": "В трёх предложениях пропущено *were*. Где нужно *was*?",
     "cards": [
      {
       "t": "My parents … at work.",
       "why": "Родителей двое (they) → *were*. Подходит."
      },
      {
       "t": "You … late!",
       "why": "*You* → *were*. Подходит."
      },
      {
       "t": "We … at the zoo.",
       "why": "*We* → *were*. Подходит."
      },
      {
       "t": "The film … very long.",
       "ok": true,
       "why": "Фильм один (it) → *was*. Это лишнее."
      }
     ],
     "why": "you, we, they, много → were; один → was.",
     "retry": {
      "q": "В трёх предложениях пропущено *were*. Где нужно *was*?",
      "cards": [
       {
        "t": "They … at home.",
        "why": "*They* → *were*. Подходит."
       },
       {
        "t": "Kate and I … at the museum.",
        "why": "Кейт и я — это we → *were*. Подходит."
       },
       {
        "t": "You … right.",
        "why": "*You* → *were*. Подходит."
       },
       {
        "t": "It … a great day.",
        "ok": true,
        "why": "*It* → *was*. Это лишнее."
       }
      ],
      "why": "you, we, they, много → were; один → was."
     }
    }
   ]
  }
 ]
};
