/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-modal-infinitive-forms",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "Modal verbs (general)",
 "title": "must be doing, should have done: формы после модальных",
 "memo": {
  "rule": "После модального глагола (must, may, might, could, can't, should) глагол бывает в четырёх формах. Форма показывает *время*: {b:play} — сейчас или потом, {o:have played} — в прошлом.",
  "table": {
   "head": [
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "простая:\n{b:play}",
     "He might {b:play} tennis tomorrow.\nМожет, он сыграет в теннис завтра."
    ],
    [
     "длительная:\n{b:be} + -{b:ing}",
     "He might {b:be playing} tennis now.\nМожет, он сейчас играет в теннис."
    ],
    [
     "перфектная:\n{o:have} + {o:V3}",
     "He might {o:have played} yesterday.\nМожет, он играл вчера."
    ],
    [
     "перфектная длительная:\n{o:have been} + -{o:ing}",
     "He might {o:have been playing} all day.\nМожет, он весь день играл."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сейчас / потом или в прошлом?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:Сейчас,\nпотом}",
      "You should {b:call} her.\nТебе стоит ей позвонить."
     ],
     [
      "{o:В прошлом}",
      "You should {o:have called} her.\nТебе стоило ей позвонить (а ты не позвонил)."
     ],
     [
      "{b:Сейчас}",
      "She must {b:be} at home.\nОна, наверное, дома."
     ],
     [
      "{o:В прошлом}",
      "She must {o:have been} at home.\nОна, наверное, была дома."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She must has left.",
    "good": "She must have left.",
    "why": "После модального — всегда *have*, даже с she / he."
   },
   {
    "bad": "He must have went home.",
    "good": "He must have gone home.",
    "why": "После have — третья форма: *gone*."
   },
   {
    "bad": "They might be work now.",
    "good": "They might be working now.",
    "why": "Длительная форма: be + *-ing*."
   }
  ],
  "remember": "Модальный + {b:глагол} — о настоящем и будущем. Модальный + {o:have + V3} — о прошлом. После модального всегда {o:have}, не has.",
  "note": "Перфектная длительная (have been + ‑ing) — когда действие длилось какое-то время: She must have been waiting for ages.",
  "examples": [
   {
    "en": "The neighbours must be having a party.",
    "ru": "У соседей, наверное, вечеринка."
   },
   {
    "en": "I can't find my keys. I must have left them at school.",
    "ru": "Не могу найти ключи. Наверное, я оставил их в школе."
   },
   {
    "en": "You should have told me about the problem.",
    "ru": "Тебе стоило рассказать мне о проблеме."
   },
   {
    "en": "His eyes are red. He must have been crying.",
    "ru": "У него красные глаза. Наверное, он плакал."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что это значит?",
   "hint": "be + -ing — сейчас; просто глагол — потом; have + V3 — в прошлом; have been + -ing — долго в прошлом.",
   "items": [
    {
     "pairs": [
      {
       "l": "He might be working now.",
       "r": "Может, он сейчас работает.",
       "why": "*be working* — длительная форма: действие идёт сейчас."
      },
      {
       "l": "He might work tomorrow.",
       "r": "Может, он поработает завтра.",
       "why": "*work* — простая форма: о будущем (tomorrow)."
      },
      {
       "l": "He might have worked yesterday.",
       "r": "Может, он работал вчера.",
       "why": "*have worked* — перфектная форма: о прошлом."
      },
      {
       "l": "He might have been working all day.",
       "r": "Может, он весь день работал.",
       "why": "*have been working* — долго, весь день, в прошлом."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She must be sleeping.",
        "r": "Она, наверное, сейчас спит.",
        "why": "*be sleeping* — длительная форма: действие идёт сейчас."
       },
       {
        "l": "She must be tired.",
        "r": "Она, наверное, устала.",
        "why": "*be tired* — простая форма: о том, что сейчас."
       },
       {
        "l": "She must have slept well.",
        "r": "Она, наверное, хорошо выспалась.",
        "why": "*have slept* — перфектная форма: о прошлом, уже закончилось."
       },
       {
        "l": "She must have been sleeping for hours.",
        "r": "Она, наверное, проспала несколько часов.",
        "why": "*have been sleeping* — долго, несколько часов."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Сейчас идёт — be + -ing. В прошлом — have + V3. После модального всегда have, не has.",
   "items": [
    {
     "q": "Listen to that music! The neighbours must ___ a party.",
     "opts": [
      {
       "t": "be having",
       "ok": true,
       "why": "Музыка слышна сейчас — длительная форма: must *be having*."
      },
      {
       "t": "having",
       "why": "Без be не получится: длительная форма — *be having*."
      },
      {
       "t": "be have",
       "why": "После be нужна форма на -ing: *be having*."
      }
     ],
     "retry": {
      "q": "Don't call Tom now — he might ___ his homework.",
      "opts": [
       {
        "t": "be doing",
        "ok": true,
        "why": "Прямо сейчас — длительная форма: might *be doing*."
       },
       {
        "t": "doing",
        "why": "Без be не получится: длительная форма — *be doing*."
       },
       {
        "t": "be do",
        "why": "После be нужна форма на -ing: *be doing*."
       }
      ]
     }
    },
    {
     "q": "I can't find my keys. I must ___ them at school.",
     "opts": [
      {
       "t": "have left",
       "ok": true,
       "why": "Ключи оставил раньше — о прошлом: must *have left*."
      },
      {
       "t": "have leave",
       "why": "После have — третья форма: *left*."
      },
      {
       "t": "has left",
       "why": "После модального всегда *have*, не has."
      }
     ],
     "retry": {
      "q": "Sam isn't here. He may ___ home early.",
      "opts": [
       {
        "t": "have gone",
        "ok": true,
        "why": "Ушёл раньше — о прошлом: may *have gone*."
       },
       {
        "t": "have went",
        "why": "После have — третья форма: *gone*, а не went."
       },
       {
        "t": "has gone",
        "why": "После модального всегда *have*, не has."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "hint": "Было в прошлом — have + V3. Длилось долго — have been + -ing.",
   "items": [
    {
     "q": "You look tired. You should ___ (go) to bed earlier last night.",
     "answers": [
      "have gone"
     ],
     "why": "Вчера вечером — в прошлом: should *have gone*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Речь о прошлом (last night) — нужно *have gone*."
      },
      {
       "a": [
        "have went"
       ],
       "why": "После have — третья форма: *gone*."
      },
      {
       "a": [
        "has gone"
       ],
       "why": "После модального всегда *have*."
      }
     ],
     "other": "have + V3.",
     "retry": {
      "q": "We missed the start of the film. We should ___ (take) a taxi.",
      "answers": [
       "have taken"
      ],
      "why": "Уже опоздали — о прошлом: should *have taken*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "Речь о прошлом (уже опоздали) — нужно *have taken*."
       },
       {
        "a": [
         "have took"
        ],
        "why": "После have — третья форма: *taken*."
       },
       {
        "a": [
         "has taken"
        ],
        "why": "После модального всегда *have*."
       }
      ],
      "other": "have + V3."
     }
    },
    {
     "q": "Anna has been at the bus stop since six. She must ___ (wait) for ages.",
     "answers": [
      "have been waiting",
      "have waited"
     ],
     "why": "Ждала долго — лучше всего перфектная длительная: must *have been waiting* (можно и have waited).",
     "wrong": [
      {
       "a": [
        "be waiting"
       ],
       "why": "*be waiting* — просто «ждёт сейчас». А тут «ждала очень долго»: *have been waiting*."
      },
      {
       "a": [
        "has been waiting"
       ],
       "why": "После модального всегда *have*."
      }
     ],
     "other": "have been + -ing.",
     "retry": {
      "q": "His eyes are red. He must ___ (cry).",
      "answers": [
       "have been crying",
       "have cried"
      ],
      "why": "Плакал какое-то время, глаза красные — лучше всего *have been crying* (можно и have cried).",
      "wrong": [
       {
        "a": [
         "be crying"
        ],
        "why": "*be crying* — «плачет прямо сейчас». А красные глаза — след того, что он плакал: *have been crying*."
       },
       {
        "a": [
         "has been crying"
        ],
        "why": "После модального всегда *have*."
       }
      ],
      "other": "have been + -ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Когда это?",
   "hint": "Просто глагол или be + -ing — сейчас / потом. have + V3 или have been + -ing — в прошлом.",
   "items": [
    {
     "cols": [
      "Сейчас или потом",
      "В прошлом"
     ],
     "cards": [
      {
       "t": "might come",
       "c": 0,
       "why": "Простая форма — о будущем или настоящем."
      },
      {
       "t": "must be sleeping",
       "c": 0,
       "why": "be + -ing — прямо сейчас."
      },
      {
       "t": "may be working",
       "c": 0,
       "why": "be + -ing — прямо сейчас."
      },
      {
       "t": "should have told",
       "c": 1,
       "why": "have + V3 — о прошлом."
      },
      {
       "t": "can't have seen",
       "c": 1,
       "why": "have + V3 — о прошлом."
      },
      {
       "t": "could have helped",
       "c": 1,
       "why": "have + V3 — о прошлом."
      }
     ],
     "why": "might come, must be sleeping, may be working — сейчас / потом. have + V3 — в прошлом.",
     "retry": {
      "cols": [
       "Сейчас или потом",
       "В прошлом"
      ],
      "cards": [
       {
        "t": "should call",
        "c": 0,
        "why": "Простая форма — о настоящем или будущем."
       },
       {
        "t": "might be watching",
        "c": 0,
        "why": "be + -ing — прямо сейчас."
       },
       {
        "t": "must be",
        "c": 0,
        "why": "Простая форма — о настоящем."
       },
       {
        "t": "must have been",
        "c": 1,
        "why": "have + V3 — о прошлом."
       },
       {
        "t": "may have forgotten",
        "c": 1,
        "why": "have + V3 — о прошлом."
       },
       {
        "t": "might have been running",
        "c": 1,
        "why": "have been + -ing — о прошлом."
       }
      ],
      "why": "should call, might be watching, must be — сейчас / потом. must have been, may have forgotten, might have been running — в прошлом."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где же сосед?",
   "hint": "Сейчас — модальный + be / be + -ing. Раньше — модальный + have + V3.",
   "items": [
    {
     "names": [
      "Lucy",
      "Tom"
     ],
     "scene": "Люси и Том гадают, куда делся сосед мистер Грин.",
     "lines": [
      {
       "who": 0,
       "t": "Mr Green's car isn't here. He ___ to work already.",
       "opts": [
        {
         "t": "must have gone",
         "ok": true,
         "why": "Уже уехал — о прошлом: must *have gone*."
        },
        {
         "t": "must go",
         "why": "*must go* — «должен идти» (сейчас или потом). Он уже уехал: must *have gone*."
        },
        {
         "t": "must have went",
         "why": "После have — третья форма: *gone*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But listen! Someone ___ the piano in his house.",
       "opts": [
        {
         "t": "must be playing",
         "ok": true,
         "why": "Играют прямо сейчас — must *be playing*."
        },
        {
         "t": "must have played",
         "why": "*have played* — о прошлом, а музыку слышно сейчас: must *be playing*."
        },
        {
         "t": "must playing",
         "why": "Без be не получится: must *be playing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, that ___ his granddaughter. She's staying with him this week.",
       "opts": [
        {
         "t": "might be",
         "ok": true,
         "why": "О настоящем — простая форма: might *be*."
        },
        {
         "t": "might have be",
         "why": "После have нужна третья форма — been. Но здесь речь о настоящем: might *be*."
        },
        {
         "t": "might being",
         "why": "После модального — без -ing: might *be*."
        }
       ]
      },
      {
       "who": 1,
       "t": "She plays well. She ___ for years!",
       "opts": [
        {
         "t": "must have been practising",
         "ok": true,
         "why": "Занимается уже много лет — *have been practising*."
        },
        {
         "t": "must be practise",
         "why": "После be нужна форма на -ing; и речь о многих годах: *have been practising*."
        },
        {
         "t": "must has been practising",
         "why": "После модального всегда *have*."
        }
       ]
      }
     ],
     "why": "must have gone — уже уехал; must be playing — играет сейчас; might be — сейчас; must have been practising — долго, много лет.",
     "retry": {
      "names": [
       "Kate",
       "Dan"
      ],
      "scene": "Подруга Анна не отвечает на звонки.",
      "lines": [
       {
        "who": 0,
        "t": "Anna isn't answering her phone. She ___ it at home.",
        "opts": [
         {
          "t": "must have left",
          "ok": true,
          "why": "Оставила раньше — о прошлом: must *have left*."
         },
         {
          "t": "must leave",
          "why": "*must leave* — «должна уйти». Она уже оставила телефон: must *have left*."
         },
         {
          "t": "must has left",
          "why": "После модального всегда *have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Or she ___ a shower right now.",
        "opts": [
         {
          "t": "might be having",
          "ok": true,
          "why": "Прямо сейчас — might *be having*."
         },
         {
          "t": "might have had",
          "why": "*have had* — о прошлом, а тут right now: might *be having*."
         },
         {
          "t": "might having",
          "why": "Без be не получится: might *be having*."
         }
        ]
       },
       {
        "who": 0,
        "t": "She ___ us she'd be busy!",
        "opts": [
         {
          "t": "should have told",
          "ok": true,
          "why": "Не сказала — упрёк о прошлом: should *have told*."
         },
         {
          "t": "should tell",
          "why": "*should tell* — «стоит сказать» сейчас или потом. Речь о прошлом: should *have told*."
         },
         {
          "t": "should have tell",
          "why": "После have — третья форма: *told*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. She'll call back soon."
       }
      ],
      "why": "must have left — уже оставила; might be having — сейчас; should have told — стоило сказать раньше."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи о прошлом",
   "hint": "О прошлом — модальный + have + V3: must be → must have been, should call → should have called.",
   "items": [
    {
     "src": "He must be at home.",
     "task": "Скажи то же о вчерашнем дне: … yesterday.",
     "answers": [
      "He must have been at home yesterday."
     ],
     "why": "О прошлом: must *have been* at home yesterday.",
     "wrong": [
      {
       "a": [
        "He must be at home yesterday."
       ],
       "why": "yesterday — прошлое: нужно *have been*."
      },
      {
       "a": [
        "He must has been at home yesterday."
       ],
       "why": "После модального всегда *have*."
      }
     ],
     "other": "He must have … yesterday.",
     "retry": {
      "src": "She might be ill.",
      "task": "Скажи то же о вчерашнем дне: … yesterday.",
      "answers": [
       "She might have been ill yesterday."
      ],
      "why": "О прошлом: might *have been* ill yesterday.",
      "wrong": [
       {
        "a": [
         "She might be ill yesterday."
        ],
        "why": "yesterday — прошлое: нужно *have been*."
       },
       {
        "a": [
         "She might have be ill yesterday."
        ],
        "why": "После have — третья форма: *been*."
       }
      ],
      "other": "She might have … yesterday."
     }
    },
    {
     "src": "You should call her.",
     "task": "Скажи, что звонить надо было раньше (но ты не позвонил).",
     "answers": [
      "You should have called her."
     ],
     "why": "Упрёк о прошлом: should *have called*.",
     "wrong": [
      {
       "a": [
        "You should called her."
       ],
       "why": "Пропущено *have*: should have called."
      },
      {
       "a": [
        "You should have call her."
       ],
       "why": "После have — третья форма: *called*."
      }
     ],
     "other": "You should have …",
     "retry": {
      "src": "We could ask for help.",
      "task": "Скажи, что могли попросить раньше (но не попросили).",
      "answers": [
       "We could have asked for help."
      ],
      "why": "О прошлом: could *have asked*.",
      "wrong": [
       {
        "a": [
         "We could asked for help."
        ],
        "why": "Пропущено *have*: could have asked."
       },
       {
        "a": [
         "We could have ask for help."
        ],
        "why": "После have — третья форма: *asked*."
       }
      ],
      "other": "We could have …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "После модального: глагол, be + -ing, have + V3 или have been + -ing. Всегда have, не has.",
   "items": [
    {
     "task": "Нажми на все неверные слова.",
     "text": "Tom isn't here yet. He must has missed the bus. Or he might be sleep! He should have came earlier. Now we must waiting for him.",
     "ok": [
      6,
      14,
      18,
      23
     ],
     "notes": {
      "5": "*must* на месте. Ошибка — в слове после него.",
      "16": "*should have* — на месте. Ошибка в форме глагола после have."
     },
     "why": "Ошибки: must has → must have; might be sleep → might be sleeping; should have came → should have come; must waiting → must wait.",
     "retry": {
      "task": "Нажми на все неверные слова.",
      "text": "Anna's light is still on. She must be study for her exam. She can't has finished yet. She might have been work all night. I should have call her earlier.",
      "ok": [
       8,
       14,
       21,
       27
      ],
      "notes": {
       "13": "*can't* на месте. Ошибка — в слове после него.",
       "20": "*have been* — на месте. Ошибка в глаголе после него."
      },
      "why": "Ошибки: must be study → must be studying; can't has → can't have; have been work → have been working; should have call → should have called."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Модальный + have been + -ing — долго в прошлом. Модальный + be + -ing — сейчас.",
   "items": [
    {
     "ru": "Он, должно быть, ждал нас весь день.",
     "words": [
      "he",
      "must",
      "have",
      "been",
      "waiting",
      "for",
      "us",
      "all",
      "day"
     ],
     "answer": "He must have been waiting for us all day.",
     "why": "Долго в прошлом: must *have been waiting*.",
     "extra": [
      "has"
     ],
     "extraWhy": {
      "has": "После модального всегда *have*, не has."
     },
     "other": "Начни с He must have been …",
     "retry": {
      "ru": "Они, наверное, весь вечер смотрели телевизор.",
      "words": [
       "they",
       "must",
       "have",
       "been",
       "watching",
       "TV",
       "all",
       "evening"
      ],
      "answer": "They must have been watching TV all evening.",
      "why": "Долго в прошлом: must *have been watching*.",
      "extra": [
       "has"
      ],
      "extraWhy": {
       "has": "После модального всегда *have*, не has."
      },
      "other": "Начни с They must have been …"
     }
    },
    {
     "ru": "Они, наверное, сейчас смотрят фильм.",
     "words": [
      "they",
      "must",
      "be",
      "watching",
      "a",
      "film",
      "now"
     ],
     "answer": "They must be watching a film now.",
     "why": "Сейчас: must *be watching*.",
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "После модального — *be*, а не are: must be watching."
     },
     "other": "Начни с They must be …",
     "retry": {
      "ru": "Она, может быть, сейчас готовит ужин.",
      "words": [
       "she",
       "might",
       "be",
       "cooking",
       "dinner",
       "now"
      ],
      "answer": "She might be cooking dinner now.",
      "why": "Сейчас: might *be cooking*.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "После модального — *be*, а не is: might be cooking."
      },
      "other": "Начни с She might be …",
      "alt": [
       "Now she might be cooking dinner."
      ]
     },
     "alt": [
      "Now they must be watching a film."
     ]
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. После модального — have (не has), после have — V3.",
   "items": [
    {
     "s": "She must has forgotten about the meeting.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После модального всегда *have*: must have forgotten.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "После модального — *have*, не had."
      }
     ],
     "pick": {
      "3": "*forgotten* — верная третья форма. Ошибка перед ней."
     },
     "retry": {
      "s": "He can't has seen us in the dark.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После модального всегда *have*: can't have seen.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После модального — *have*, не had."
       }
      ],
      "pick": {
       "3": "*seen* — верная третья форма. Ошибка перед ней."
      }
     }
    },
    {
     "s": "You should have ask for directions.",
     "bad": 3,
     "fix": [
      "asked"
     ],
     "why": "После have — третья форма: *asked*.",
     "wrong": [
      {
       "a": [
        "asking"
       ],
       "why": "После have — третья форма: *asked*."
      }
     ],
     "pick": {
      "2": "*have* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We could have win the match!",
      "bad": 3,
      "fix": [
       "won"
      ],
      "why": "После have — третья форма: *won*.",
      "wrong": [
       {
        "a": [
         "winning"
        ],
        "why": "После have — третья форма: *won*."
       },
       {
        "a": [
         "wins"
        ],
        "why": "После have — третья форма: *won*."
       }
      ],
      "pick": {
       "2": "*have* на месте. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Простая форма и be + -ing — сейчас / потом. have + V3 — прошлое. Всегда have.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The baby must be sleeping — it's very quiet.",
       "ok": true,
       "why": "Верно: тихо сейчас — must be sleeping.",
       "brief": "Да: be + -ing."
      },
      {
       "s": "They might has gone to the cinema.",
       "ok": false,
       "why": "После модального — *have*: might have gone.",
       "brief": "Нужно: might have gone."
      },
      {
       "s": "You should have locked the door last night.",
       "ok": true,
       "why": "Верно: о прошлом — should have locked.",
       "brief": "Да: have + V3."
      },
      {
       "s": "She must have went home early.",
       "ok": false,
       "why": "После have — третья форма: must have *gone*.",
       "brief": "Нужно: have gone."
      },
      {
       "s": "He may be working late tonight.",
       "ok": true,
       "why": "Верно: be + -ing.",
       "brief": "Да: may be working."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "must be sleeping, should have locked, may be working — верно. might has, have went — ошибки.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "She can't have heard the doorbell.",
        "ok": true,
        "why": "Верно: о прошлом — can't have heard.",
        "brief": "Да: have + V3."
       },
       {
        "s": "We should call Grandma yesterday.",
        "ok": false,
        "why": "yesterday — прошлое: should *have called*.",
        "brief": "Нужно: should have called."
       },
       {
        "s": "They must be playing football in the park.",
        "ok": true,
        "why": "Верно: сейчас — must be playing.",
        "brief": "Да: be + -ing."
       },
       {
        "s": "He might be work in the garden.",
        "ok": false,
        "why": "После be — форма на -ing: might be *working*.",
        "brief": "Нужно: be working."
       },
       {
        "s": "You must have been waiting for hours!",
        "ok": true,
        "why": "Верно: долго — have been waiting.",
        "brief": "Да: have been + -ing."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "can't have heard, must be playing, must have been waiting — верно. should call yesterday, be work — ошибки."
     }
    }
   ]
  }
 ]
};
