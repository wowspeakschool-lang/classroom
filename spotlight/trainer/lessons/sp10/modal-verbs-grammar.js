/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-modal-verbs-grammar",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "Modal verbs (overview)",
 "title": "Modal verbs: Must we…? can't; must be sleeping, must have left",
 "memo": {
  "rule": "Вопрос и отрицание с модальными строим *без do*. А о каком времени речь — сейчас, в процессе или в прошлом — показывает *форма глагола после модального*.",
  "table": {
   "head": [
    "",
    "Как строим",
    "Пример"
   ],
   "rows": [
    [
     "Вопрос",
     "{b:модальный} + кто + глагол\n(без do)",
     "{b:Can} we swim here?\nЗдесь можно купаться?"
    ],
    [
     "Отрицание",
     "модальный + {r:not}",
     "You {r:mustn't} feed the deer.\nОленей кормить нельзя.\n{r:can't}, {r:shouldn't}, {r:won't}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Что идёт после модального",
    "head": [
     "Форма",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{g:V}",
      "сейчас,\nв будущем",
      "He must {g:be} tired.\nОн, должно быть, устал."
     ],
     [
      "{o:be}\n{o:+ V-ing}",
      "прямо сейчас,\nв процессе",
      "He must {o:be sleeping}.\nОн, наверное, спит."
     ],
     [
      "{p:have}\n{p:+ V3}",
      "в прошлом",
      "He must {p:have left}.\nОн, должно быть, ушёл."
     ],
     [
      "{p:have been\n+ V-ing}",
      "долго — до момента в прошлом",
      "He must {p:have been working} all day.\nОн, должно быть, работал весь день."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Do we must recycle this?",
    "good": "Must we recycle this?",
    "why": "С модальными do не нужен."
   },
   {
    "bad": "You don't should waste water.",
    "good": "You shouldn't waste water.",
    "why": "not — сразу после модального."
   },
   {
    "bad": "He must left early.",
    "good": "He must have left early.",
    "why": "О прошлом — have + V3."
   }
  ],
  "remember": "После модального всегда {p:have}, никогда не has и не had: she must {p:have} gone.",
  "note": "В вопросе вперёд выходит только модальный: Could she *have seen* the whale? — have остаётся на месте.",
  "examples": [
   {
    "en": "Can I throw this bottle in the green bin?",
    "ru": "Можно выбросить эту бутылку в зелёный контейнер?"
   },
   {
    "en": "Tourists shouldn't leave rubbish in the forest.",
    "ru": "Туристам не следует оставлять мусор в лесу."
   },
   {
    "en": "Listen! Someone must be cutting down a tree.",
    "ru": "Слушай! Кто-то, наверное, рубит дерево."
   },
   {
    "en": "The streets are wet. It must have rained in the night.",
    "ru": "Улицы мокрые. Должно быть, ночью шёл дождь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Вопрос: модальный + кто + глагол (без do). Отрицание: модальный + not. После модального: сейчас — V; в процессе — be + V-ing; о прошлом — have + V3; долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "q": "___ throw this plastic bottle in the green bin?",
     "opts": [
      {
       "t": "Can I",
       "ok": true,
       "why": "Вопрос с модальным: *Can* + I + глагол. do не нужен."
      },
      {
       "t": "Do I can",
       "why": "С модальными do / does / did не используют. Вопрос: *Can I* throw…?"
      },
      {
       "t": "I can",
       "why": "Это порядок утверждения. В вопросе модальный ставят вперёд: *Can I*…?"
      }
     ],
     "retry": {
      "q": "___ help at the beach clean-up on Sunday?",
      "opts": [
       {
        "t": "Should we",
        "ok": true,
        "why": "Вопрос с модальным: *Should* + we + глагол. do не нужен."
       },
       {
        "t": "Do we should",
        "why": "С модальными do / does / did не используют. Вопрос: *Should we* help…?"
       },
       {
        "t": "We should",
        "why": "Это порядок утверждения. В вопросе модальный ставят вперёд: *Should we*…?"
       }
      ]
     }
    },
    {
     "q": "You ___ feed the animals in the nature reserve.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Отрицание: must + not = *mustn't*."
      },
      {
       "t": "don't must",
       "why": "С модальными do / does / did не используют. Отрицание: *mustn't*."
      },
      {
       "t": "must don't",
       "why": "not ставят сразу после модального: *mustn't*, без do."
      }
     ],
     "retry": {
      "q": "People ___ throw rubbish into the sea.",
      "opts": [
       {
        "t": "shouldn't",
        "ok": true,
        "why": "Отрицание: should + not = *shouldn't*."
       },
       {
        "t": "don't should",
        "why": "С модальными do / does / did не используют. Отрицание: *shouldn't*."
       },
       {
        "t": "should don't",
        "why": "not ставят сразу после модального: *shouldn't*, без do."
       }
      ]
     }
    },
    {
     "q": "The river is dirty. A factory must ___ chemicals into it.",
     "opts": [
      {
       "t": "have dumped",
       "ok": true,
       "why": "Вывод о прошлом: must + *have* + V3 — *must have dumped*."
      },
      {
       "t": "dumped",
       "why": "После модального не бывает V2. О прошлом — *have* + V3: must have dumped."
      },
      {
       "t": "has dumped",
       "why": "После модального — всегда *have*, не has: *must have dumped*."
      }
     ],
     "retry": {
      "q": "The ice on the lake has melted. It must ___ warm last night.",
      "opts": [
       {
        "t": "have been",
        "ok": true,
        "why": "О прошлом (last night): must + *have* + V3 — *must have been*."
       },
       {
        "t": "was",
        "why": "После модального не бывает V2. О прошлом — *have* + V3: must have been."
       },
       {
        "t": "be",
        "why": "*must be* — о настоящем. А здесь last night: *must have been*."
       }
      ]
     }
    },
    {
     "q": "Listen! Someone must ___ down a tree outside.",
     "opts": [
      {
       "t": "be cutting",
       "ok": true,
       "why": "Прямо сейчас, в процессе: must + *be* + V-ing — *must be cutting*."
      },
      {
       "t": "cutting",
       "why": "После модального -ing не ставят без be: *must be cutting*."
      },
      {
       "t": "cuts",
       "why": "После модального — без -s. А действие идёт прямо сейчас: *must be cutting*."
      }
     ],
     "retry": {
      "q": "Look at the smoke! Somebody might ___ rubbish in their garden.",
      "opts": [
       {
        "t": "be burning",
        "ok": true,
        "why": "Прямо сейчас, в процессе: might + *be* + V-ing — *might be burning*."
       },
       {
        "t": "burning",
        "why": "После модального -ing не ставят без be: *might be burning*."
       },
       {
        "t": "burns",
        "why": "После модального — без -s. А действие идёт прямо сейчас: *might be burning*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме после модального.",
   "hint": "Сейчас — модальный + V. Прямо сейчас, в процессе — be + V-ing. О прошлом — have + V3. Долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "q": "Tom isn't answering his phone. He might ___ (sleep).",
     "answers": [
      "be sleeping"
     ],
     "why": "Прямо сейчас, в процессе: might + *be sleeping*.",
     "wrong": [
      {
       "a": [
        "sleeping"
       ],
       "why": "Без be -ing после модального не ставят: *be sleeping*."
      },
      {
       "a": [
        "sleep",
        "sleeps"
       ],
       "why": "Речь о том, что происходит прямо сейчас: *be sleeping*."
      },
      {
       "a": [
        "have slept"
       ],
       "why": "have + V3 — о прошлом. А Том спит сейчас: *be sleeping*."
      }
     ],
     "other": "Посмотри, о каком времени речь: сейчас, прямо сейчас (в процессе), в прошлом или долго до момента в прошлом.",
     "retry": {
      "q": "Don't call Ann now. She may ___ (work).",
      "answers": [
       "be working"
      ],
      "why": "Прямо сейчас, в процессе: may + *be working*.",
      "wrong": [
       {
        "a": [
         "working"
        ],
        "why": "Без be -ing после модального не ставят: *be working*."
       },
       {
        "a": [
         "work",
         "works"
        ],
        "why": "Речь о том, что происходит прямо сейчас: *be working*."
       },
       {
        "a": [
         "have worked"
        ],
        "why": "have + V3 — о прошлом. А Энн работает сейчас: *be working*."
       }
      ],
      "other": "Посмотри, о каком времени речь: сейчас, прямо сейчас (в процессе), в прошлом или долго до момента в прошлом."
     }
    },
    {
     "q": "The streets are wet. It must ___ (rain) in the night.",
     "answers": [
      "have rained"
     ],
     "why": "О прошлом (in the night): must + *have rained*.",
     "wrong": [
      {
       "a": [
        "rained"
       ],
       "why": "После модального не бывает V2. О прошлом — *have rained*."
      },
      {
       "a": [
        "rain",
        "be raining"
       ],
       "why": "Дождь был ночью — это прошлое: *have rained*."
      },
      {
       "a": [
        "has rained"
       ],
       "why": "После модального — всегда *have*: *have rained*."
      }
     ],
     "other": "Посмотри, о каком времени речь: сейчас, прямо сейчас (в процессе), в прошлом или долго до момента в прошлом.",
     "retry": {
      "q": "The lake is almost empty. The water must ___ (disappear) during the heatwave.",
      "answers": [
       "have disappeared"
      ],
      "why": "О прошлом (во время жары): must + *have disappeared*.",
      "wrong": [
       {
        "a": [
         "disappeared"
        ],
        "why": "После модального не бывает V2. О прошлом — *have disappeared*."
       },
       {
        "a": [
         "disappear",
         "be disappearing"
        ],
        "why": "Жара уже прошла — это прошлое: *have disappeared*."
       },
       {
        "a": [
         "has disappeared"
        ],
        "why": "После модального — всегда *have*: *have disappeared*."
       }
      ],
      "other": "Посмотри, о каком времени речь: сейчас, прямо сейчас (в процессе), в прошлом или долго до момента в прошлом."
     }
    },
    {
     "q": "Her eyes are red. She must ___ (cry) for a long time.",
     "answers": [
      "have been crying",
      "have cried"
     ],
     "why": "Долго, до этого момента: *have been crying* (можно и have cried).",
     "wrong": [
      {
       "a": [
        "be crying"
       ],
       "why": "be crying — плачет прямо сейчас. А «долго, до этого» — *have been crying*."
      },
      {
       "a": [
        "cried",
        "cry"
       ],
       "why": "О прошлом после модального — have + V3 или *have been crying*."
      }
     ],
     "other": "Посмотри, о каком времени речь: сейчас, прямо сейчас (в процессе), в прошлом или долго до момента в прошлом.",
     "retry": {
      "q": "Jack is covered in mud. He must ___ (plant) trees all morning.",
      "answers": [
       "have been planting",
       "have planted"
      ],
      "why": "Долго, всё утро до этого момента: *have been planting* (можно и have planted).",
      "wrong": [
       {
        "a": [
         "be planting"
        ],
        "why": "be planting — сажает прямо сейчас. А «всё утро, до этого» — *have been planting*."
       },
       {
        "a": [
         "planted",
         "plant"
        ],
        "why": "О прошлом после модального — have + V3 или *have been planting*."
       }
      ],
      "other": "Посмотри, о каком времени речь: сейчас, прямо сейчас (в процессе), в прошлом или долго до момента в прошлом."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Настоящее или прошлое?",
   "say": "Разложи: предложение о том, что сейчас, или о том, что было?",
   "hint": "Сейчас — модальный + V. Прямо сейчас, в процессе — be + V-ing. О прошлом — have + V3. Долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "cols": [
      "О настоящем",
      "О прошлом"
     ],
     "why": "Модальный + V или be + V-ing — о настоящем. Модальный + have + V3 — о прошлом.",
     "cards": [
      {
       "t": "She must be at the protest.",
       "c": 0,
       "why": "must + be — о настоящем: «она, должно быть, на митинге»."
      },
      {
       "t": "She must have been at the protest.",
       "c": 1,
       "why": "must + have been — о прошлом: «она, должно быть, была на митинге»."
      },
      {
       "t": "They might be sleeping in the tent.",
       "c": 0,
       "why": "might + be + V-ing — о том, что происходит сейчас."
      },
      {
       "t": "They might have slept in the tent.",
       "c": 1,
       "why": "might + have + V3 — о прошлом: «возможно, спали в палатке»."
      },
      {
       "t": "He can't be serious.",
       "c": 0,
       "why": "can't + be — о настоящем: «не может быть, чтобы он говорил серьёзно»."
      },
      {
       "t": "He can't have said that.",
       "c": 1,
       "why": "can't + have + V3 — о прошлом: «не может быть, чтобы он это сказал»."
      }
     ],
     "retry": {
      "cols": [
       "О настоящем",
       "О прошлом"
      ],
      "why": "Модальный + V или be + V-ing — о настоящем. Модальный + have + V3 — о прошлом.",
      "cards": [
       {
        "t": "Tom must be at home.",
        "c": 0,
        "why": "must + be — о настоящем: «Том, должно быть, дома»."
       },
       {
        "t": "Tom must have been at home.",
        "c": 1,
        "why": "must + have been — о прошлом: «Том, должно быть, был дома»."
       },
       {
        "t": "Kate may be watching a documentary.",
        "c": 0,
        "why": "may + be + V-ing — о том, что происходит сейчас."
       },
       {
        "t": "Kate may have watched the documentary.",
        "c": 1,
        "why": "may + have + V3 — о прошлом: «возможно, посмотрела»."
       },
       {
        "t": "They can't be lost.",
        "c": 0,
        "why": "can't + be — о настоящем: «не может быть, чтобы они заблудились (сейчас)»."
       },
       {
        "t": "They can't have got lost.",
        "c": 1,
        "why": "can't + have + V3 — о прошлом: «не может быть, чтобы они заблудились»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вопрос или отрицание",
   "say": "Переделай предложение, как сказано в задании. Сокращения (can't, won't) тоже засчитаем.",
   "hint": "Вопрос с модальным — модальный ставим перед «кто», без do. Отрицание — not сразу после модального: can't, mustn't, shouldn't, won't.",
   "items": [
    {
     "src": "We should take the bus.",
     "task": "Сделай вопрос.",
     "answers": [
      "Should we take the bus?"
     ],
     "why": "Модальный ставим вперёд: *Should we* take…?",
     "wrong": [
      {
       "a": [
        "Do we should take the bus?"
       ],
       "why": "С модальными do / does / did не используют. *Should we* take the bus?"
      },
      {
       "a": [
        "We should take the bus?"
       ],
       "why": "Порядок слов не изменился. В вопросе модальный — первым: *Should we*…?"
      }
     ],
     "other": "Вопрос — модальный вперёд, без do. Отрицание — not сразу после модального.",
     "retry": {
      "src": "I can recycle this box.",
      "task": "Сделай вопрос.",
      "answers": [
       "Can I recycle this box?"
      ],
      "why": "Модальный ставим вперёд: *Can I* recycle…?",
      "wrong": [
       {
        "a": [
         "Do I can recycle this box?"
        ],
        "why": "С модальными do / does / did не используют. *Can I* recycle this box?"
       },
       {
        "a": [
         "I can recycle this box?"
        ],
        "why": "Порядок слов не изменился. В вопросе модальный — первым: *Can I*…?"
       }
      ],
      "other": "Вопрос — модальный вперёд, без do. Отрицание — not сразу после модального."
     }
    },
    {
     "src": "Visitors can feed the animals.",
     "task": "Сделай отрицание.",
     "answers": [
      "Visitors can't feed the animals.",
      "Visitors cannot feed the animals."
     ],
     "why": "not сразу после модального: *can't* (cannot).",
     "wrong": [
      {
       "a": [
        "Visitors don't can feed the animals.",
        "Visitors do not can feed the animals."
       ],
       "why": "С модальными do / does / did не используют. *can't feed*."
      },
      {
       "a": [
        "Visitors can't to feed the animals."
       ],
       "why": "После модального to не нужен: *can't feed*."
      }
     ],
     "other": "Вопрос — модальный вперёд, без do. Отрицание — not сразу после модального.",
     "retry": {
      "src": "We will use plastic bags.",
      "task": "Сделай отрицание.",
      "answers": [
       "We won't use plastic bags.",
       "We will not use plastic bags."
      ],
      "why": "not сразу после модального: *won't* (will not).",
      "wrong": [
       {
        "a": [
         "We don't will use plastic bags.",
         "We do not will use plastic bags."
        ],
        "why": "С модальными do / does / did не используют. *won't use*."
       },
       {
        "a": [
         "We willn't use plastic bags."
        ],
        "why": "Сокращение от will not — *won't*."
       }
      ],
      "other": "Вопрос — модальный вперёд, без do. Отрицание — not сразу после модального."
     }
    },
    {
     "src": "She could have seen the whale.",
     "task": "Сделай вопрос.",
     "answers": [
      "Could she have seen the whale?"
     ],
     "why": "Модальный — вперёд, have + V3 остаются на месте: *Could she have seen*…?",
     "wrong": [
      {
       "a": [
        "Did she could have seen the whale?"
       ],
       "why": "С модальными do / does / did не используют. *Could she have seen*…?"
      },
      {
       "a": [
        "Could she has seen the whale?"
       ],
       "why": "После модального — всегда *have*: Could she *have* seen…?"
      },
      {
       "a": [
        "Could have she seen the whale?"
       ],
       "why": "Вперёд выходит только модальный, have остаётся после she: *Could she have seen*…?"
      }
     ],
     "other": "Вопрос — модальный вперёд, без do. Отрицание — not сразу после модального.",
     "retry": {
      "src": "He could have taken the train.",
      "task": "Сделай вопрос.",
      "answers": [
       "Could he have taken the train?"
      ],
      "why": "Модальный — вперёд, have + V3 остаются на месте: *Could he have taken*…?",
      "wrong": [
       {
        "a": [
         "Did he could have taken the train?"
        ],
        "why": "С модальными do / does / did не используют. *Could he have taken*…?"
       },
       {
        "a": [
         "Could he has taken the train?"
        ],
        "why": "После модального — всегда *have*: Could he *have* taken…?"
       },
       {
        "a": [
         "Could have he taken the train?"
        ],
        "why": "Вперёд выходит только модальный, have остаётся после he: *Could he have taken*…?"
       }
      ],
      "other": "Вопрос — модальный вперёд, без do. Отрицание — not сразу после модального."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "say": "Форма глагола после must подсказывает, о каком времени речь.",
   "hint": "Сейчас — модальный + V. Прямо сейчас, в процессе — be + V-ing. О прошлом — have + V3. Долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "He must be tired.",
       "r": "Он, должно быть, устал (сейчас).",
       "why": "must + be — состояние сейчас."
      },
      {
       "l": "He must be working.",
       "r": "Он, должно быть, сейчас работает.",
       "why": "must + be + V-ing — действие прямо сейчас."
      },
      {
       "l": "He must have worked hard.",
       "r": "Он, должно быть, много поработал (тогда).",
       "why": "must + have + V3 — о прошлом."
      },
      {
       "l": "He must have been working all day.",
       "r": "Он, должно быть, работал весь день (до этого момента).",
       "why": "must + have been + V-ing — долго до момента в прошлом."
      },
      {
       "l": "He mustn't work so hard.",
       "r": "Ему нельзя так много работать.",
       "why": "mustn't + V — запрет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She might be ill.",
        "r": "Она, возможно, болеет (сейчас).",
        "why": "might + be — состояние сейчас."
       },
       {
        "l": "She might be sleeping.",
        "r": "Она, возможно, сейчас спит.",
        "why": "might + be + V-ing — действие прямо сейчас."
       },
       {
        "l": "She might have slept badly.",
        "r": "Она, возможно, плохо спала (тогда).",
        "why": "might + have + V3 — о прошлом."
       },
       {
        "l": "She might have been reading all night.",
        "r": "Она, возможно, читала всю ночь (до этого момента).",
        "why": "might + have been + V-ing — долго до момента в прошлом."
       },
       {
        "l": "Might she know the answer?",
        "r": "Может, она знает ответ?",
        "why": "Вопрос: might вперёд, без do."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Сейчас — модальный + V. Прямо сейчас, в процессе — be + V-ing. О прошлом — have + V3. Долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "s": "He must left the lights on all night.",
     "bad": 2,
     "fix": [
      "have left"
     ],
     "why": "О прошлом — модальный + *have* + V3: must have left.",
     "wrong": [
      {
       "a": [
        "leave",
        "leaving"
       ],
       "why": "Свет горел всю ночь — это прошлое: *have left*."
      }
     ],
     "pick": {
      "1": "must стоит правильно — ошибка в глаголе после него."
     },
     "retry": {
      "s": "The bird must flew away.",
      "bad": 3,
      "fix": [
       "have flown"
      ],
      "why": "О прошлом — модальный + *have* + V3: must have flown (fly — flew — flown).",
      "wrong": [
       {
        "a": [
         "have flew"
        ],
        "why": "После have — третья форма: fly — flew — *flown*."
       },
       {
        "a": [
         "fly",
         "flying"
        ],
        "why": "Птица уже улетела — это прошлое: *have flown*."
       }
      ],
      "pick": {
       "2": "must стоит правильно — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "She might be sleep now.",
     "bad": 3,
     "fix": [
      "sleeping"
     ],
     "why": "Прямо сейчас — be + V-ing: *be sleeping*.",
     "wrong": [
      {
       "a": [
        "sleeps",
        "slept"
       ],
       "why": "После be нужна форма -ing: *sleeping*."
      }
     ],
     "pick": {
      "2": "be стоит правильно: прямо сейчас — be + V-ing."
     },
     "retry": {
      "s": "Dad may be work in the garden now.",
      "bad": 3,
      "fix": [
       "working"
      ],
      "why": "Прямо сейчас — be + V-ing: *be working*.",
      "wrong": [
       {
        "a": [
         "works",
         "worked"
        ],
        "why": "После be нужна форма -ing: *working*."
       }
      ],
      "pick": {
       "2": "be стоит правильно: прямо сейчас — be + V-ing."
      }
     }
    },
    {
     "s": "They can't has heard the news.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После модального — всегда *have*, не has: can't have heard.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "После модального — начальная форма *have*."
      }
     ],
     "pick": {
      "3": "heard — правильная V3 (hear — heard — heard)."
     },
     "retry": {
      "s": "She couldn't has known about the fire.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После модального — всегда *have*, не has: couldn't have known.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После модального — начальная форма *have*."
       }
      ],
      "pick": {
       "3": "known — правильная V3 (know — knew — known)."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В заповеднике",
   "hint": "Вопрос: модальный + кто + глагол (без do). Отрицание: модальный + not. После модального: сейчас — V; в процессе — be + V-ing; о прошлом — have + V3; долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "names": [
      "Lily",
      "Jake"
     ],
     "scene": "Лили и Джейк с классом на экскурсии в заповеднике.",
     "lines": [
      {
       "who": 0,
       "t": "Jake, ___ feed the deer?",
       "opts": [
        {
         "t": "can we",
         "ok": true,
         "why": "Вопрос: *can* + we, без do."
        },
        {
         "t": "do we can",
         "why": "С модальными do / does / did не используют. Правильно: *can we*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we ___. Look at the sign: «Do not feed the animals».",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Отрицание: can + not = *can't*."
        },
        {
         "t": "don't can",
         "why": "С модальными do / does / did не используют. Правильно: *can't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Where's our guide? I can't see her."
      },
      {
       "who": 1,
       "t": "She must ___ to the other group over there.",
       "opts": [
        {
         "t": "be talking",
         "ok": true,
         "why": "Прямо сейчас, в процессе: *be talking*."
        },
        {
         "t": "talking",
         "why": "Без be -ing после модального не ставят: *be talking*."
        },
        {
         "t": "talks",
         "why": "После модального — без -s. И это происходит сейчас: *be talking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And where's Ben? He was here a minute ago."
      },
      {
       "who": 1,
       "t": "He might ___ to the café.",
       "opts": [
        {
         "t": "have gone",
         "ok": true,
         "why": "Ушёл уже — это прошлое: *have gone*."
        },
        {
         "t": "went",
         "why": "После модального не бывает V2. О прошлом — *have gone*."
        },
        {
         "t": "has gone",
         "why": "После модального — всегда *have*: *have gone*."
        }
       ]
      }
     ],
     "why": "Вопрос и отрицание с модальными — без do. После модального: be + V-ing — сейчас, have + V3 — о прошлом.",
     "retry": {
      "names": [
       "Max",
       "Ella"
      ],
      "scene": "Макс и Элла участвуют в уборке пляжа.",
      "lines": [
       {
        "who": 0,
        "t": "Ella, ___ use these gloves?",
        "opts": [
         {
          "t": "may I",
          "ok": true,
          "why": "Вопрос: *may* + I, без do."
         },
         {
          "t": "do I may",
          "why": "С модальными do / does / did не используют. Правильно: *may I*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. But you ___ touch broken glass without them.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Отрицание: must + not = *mustn't*."
         },
         {
          "t": "don't must",
          "why": "С модальными do / does / did не используют. Правильно: *mustn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look at all this plastic! Where is it from?"
       },
       {
        "who": 1,
        "t": "The tide must ___ it in last night.",
        "opts": [
         {
          "t": "have brought",
          "ok": true,
          "why": "Ночью — это прошлое: *have brought*."
         },
         {
          "t": "brought",
          "why": "После модального не бывает V2. О прошлом — *have brought*."
         },
         {
          "t": "has brought",
          "why": "После модального — всегда *have*: *have brought*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where's Mr Brown? I can't see him."
       },
       {
        "who": 1,
        "t": "He might ___ the bags to the truck.",
        "opts": [
         {
          "t": "be carrying",
          "ok": true,
          "why": "Прямо сейчас, в процессе: *be carrying*."
         },
         {
          "t": "carrying",
          "why": "Без be -ing после модального не ставят: *be carrying*."
         },
         {
          "t": "carries",
          "why": "После модального — без -s. И это происходит сейчас: *be carrying*."
         }
        ]
       }
      ],
      "why": "Вопрос и отрицание с модальными — без do. После модального: be + V-ing — сейчас, have + V3 — о прошлом."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Вопрос: модальный + кто + глагол (без do). Отрицание: модальный + not. После модального: сейчас — V; в процессе — be + V-ing; о прошлом — have + V3; долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "ru": "Нам нужно сдавать эти бутылки на переработку?",
     "words": [
      "must",
      "we",
      "recycle",
      "these",
      "bottles"
     ],
     "extra": [
      "do"
     ],
     "answer": "Must we recycle these bottles?",
     "why": "Вопрос: *Must we* recycle…?",
     "extraWhy": {
      "do": "С модальными do / does / did не используют. Must we…?"
     },
     "other": "Вопрос — модальный первым. О прошлом — модальный + have + V3. Прямо сейчас — модальный + be + V-ing.",
     "retry": {
      "ru": "Можно нам купаться в этом озере?",
      "words": [
       "can",
       "we",
       "swim",
       "in",
       "this",
       "lake"
      ],
      "extra": [
       "do"
      ],
      "answer": "Can we swim in this lake?",
      "why": "Вопрос: *Can we* swim…?",
      "extraWhy": {
       "do": "С модальными do / does / did не используют. Can we…?"
      },
      "other": "Вопрос — модальный первым. О прошлом — модальный + have + V3. Прямо сейчас — модальный + be + V-ing."
     }
    },
    {
     "ru": "Он, должно быть, забыл про собрание.",
     "words": [
      "he",
      "must",
      "have",
      "forgotten",
      "about",
      "the",
      "meeting"
     ],
     "extra": [
      "forgot"
     ],
     "answer": "He must have forgotten about the meeting.",
     "why": "О прошлом: *must have forgotten*.",
     "extraWhy": {
      "forgot": "После модального V2 не бывает: *have forgotten*."
     },
     "other": "Вопрос — модальный первым. О прошлом — модальный + have + V3. Прямо сейчас — модальный + be + V-ing.",
     "retry": {
      "ru": "Она, должно быть, опоздала на автобус.",
      "words": [
       "she",
       "must",
       "have",
       "missed",
       "the",
       "bus"
      ],
      "extra": [
       "has"
      ],
      "answer": "She must have missed the bus.",
      "why": "О прошлом: *must have missed*.",
      "extraWhy": {
       "has": "После модального — всегда *have*."
      },
      "other": "Вопрос — модальный первым. О прошлом — модальный + have + V3. Прямо сейчас — модальный + be + V-ing."
     }
    },
    {
     "ru": "Они, наверное, сейчас сажают деревья.",
     "words": [
      "they",
      "might",
      "be",
      "planting",
      "trees",
      "now"
     ],
     "extra": [
      "planted"
     ],
     "answer": "They might be planting trees now.",
     "why": "Прямо сейчас: *might be planting*.",
     "extraWhy": {
      "planted": "Прямо сейчас — be + V-ing: *be planting*."
     },
     "other": "Вопрос — модальный первым. О прошлом — модальный + have + V3. Прямо сейчас — модальный + be + V-ing.",
     "alt": [
      "Now they might be planting trees."
     ],
     "retry": {
      "ru": "Он, может быть, сейчас смотрит новости.",
      "words": [
       "he",
       "may",
       "be",
       "watching",
       "the",
       "news",
       "now"
      ],
      "extra": [
       "watches"
      ],
      "answer": "He may be watching the news now.",
      "why": "Прямо сейчас: *may be watching*.",
      "extraWhy": {
       "watches": "Прямо сейчас — be + V-ing: *be watching*."
      },
      "other": "Вопрос — модальный первым. О прошлом — модальный + have + V3. Прямо сейчас — модальный + be + V-ing.",
      "alt": [
       "Now he may be watching the news."
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Сейчас — модальный + V. Прямо сейчас, в процессе — be + V-ing. О прошлом — have + V3. Долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "q": "Четыре фразы — о прошлом. Одна — нет. Найди её.",
     "cards": [
      {
       "t": "must have seen",
       "why": "Подходит: have + V3 — о прошлом."
      },
      {
       "t": "might have left",
       "why": "Подходит: have + V3 — о прошлом."
      },
      {
       "t": "can't have known",
       "why": "Подходит: have + V3 — о прошлом."
      },
      {
       "t": "should be working",
       "why": "Лишнее: be + V-ing — о том, что происходит сейчас, а не о прошлом.",
       "ok": true
      },
      {
       "t": "could have taken",
       "why": "Подходит: have + V3 — о прошлом."
      }
     ],
     "why": "О прошлом — модальный + have + V3. Модальный + be + V-ing — сейчас, в процессе.",
     "retry": {
      "q": "Четыре фразы — о прошлом. Одна — нет. Найди её.",
      "cards": [
       {
        "t": "might have lost",
        "why": "Подходит: have + V3 — о прошлом."
       },
       {
        "t": "must be raining",
        "why": "Лишнее: be + V-ing — о том, что происходит сейчас, а не о прошлом.",
        "ok": true
       },
       {
        "t": "can't have gone",
        "why": "Подходит: have + V3 — о прошлом."
       },
       {
        "t": "may have heard",
        "why": "Подходит: have + V3 — о прошлом."
       },
       {
        "t": "could have helped",
        "why": "Подходит: have + V3 — о прошлом."
       }
      ],
      "why": "О прошлом — модальный + have + V3. Модальный + be + V-ing — сейчас, в процессе."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Вопрос: модальный + кто + глагол (без do). Отрицание: модальный + not. После модального: сейчас — V; в процессе — be + V-ing; о прошлом — have + V3; долго до момента в прошлом — have been + V-ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Must I wear gloves?",
       "ok": true,
       "why": "Вопрос: must вперёд, без do — верно.",
       "brief": "Must I…? — верно."
      },
      {
       "s": "Do we should recycle glass?",
       "ok": false,
       "why": "С модальными do / does / did не используют. Правильно: *Should we recycle glass?*",
       "brief": "Без do: Should we…?"
      },
      {
       "s": "He can't have seen the bear.",
       "ok": true,
       "why": "can't + have + V3 — о прошлом, верно.",
       "brief": "can't have seen — верно."
      },
      {
       "s": "She must has forgotten.",
       "ok": false,
       "why": "После модального — всегда have: *must have forgotten*.",
       "brief": "must have, не must has."
      },
      {
       "s": "They may be working in the garden now.",
       "ok": true,
       "why": "may + be + V-ing — прямо сейчас, верно.",
       "brief": "may be working — верно."
      }
     ],
     "why": "Вопрос и отрицание с модальными — без do. После модального: have (не has) + V3 — о прошлом; be + V-ing — сейчас.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Should we turn off the computers?",
        "ok": true,
        "why": "Вопрос: should вперёд, без do — верно.",
        "brief": "Should we…? — верно."
       },
       {
        "s": "You don't can swim here.",
        "ok": false,
        "why": "С модальными do / does / did не используют. Правильно: *You can't swim here.*",
        "brief": "Не don't can, а can't."
       },
       {
        "s": "The storm might have damaged the trees.",
        "ok": true,
        "why": "might + have + V3 — о прошлом, верно.",
        "brief": "might have damaged — верно."
       },
       {
        "s": "He must be sleep now.",
        "ok": false,
        "why": "Прямо сейчас — be + V-ing: *must be sleeping*.",
        "brief": "be sleeping, не be sleep."
       },
       {
        "s": "She could have been waiting for hours.",
        "ok": true,
        "why": "could + have been + V-ing — долго до момента в прошлом, верно.",
        "brief": "could have been waiting — верно."
       }
      ],
      "why": "Вопрос и отрицание с модальными — без do. После модального: be + V-ing — сейчас; have + V3 и have been + V-ing — о прошлом."
     }
    }
   ]
  }
 ]
};
