/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-past-simple-irregular-questions",
 "grade": 6,
 "group": "10+",
 "module": "Module 7 · Now and then",
 "topic": "Past Simple",
 "title": "Past Simple: didn't go и Did … go?",
 "memo": {
  "rule": "В отрицании и вопросе неправильный глагол *возвращается в начальную форму*: прошлое уже показывает did. went → didn't {b:go} → Did … {b:go}?",
  "table": {
   "head": [
    "Было",
    "Не было",
    "Было?"
   ],
   "rows": [
    [
     "We {p:went}.\nМы ходили.",
     "We {r:didn't} {b:go}.\nМы не ходили.",
     "*Did* we {b:go}?\nМы ходили?"
    ],
    [
     "She {p:saw} it.\nОна это видела.",
     "She {r:didn't} {b:see} it.\nОна этого не видела.",
     "*Did* she {b:see} it?\nОна это видела?"
    ],
    [
     "He {p:bought} it.\nОн это купил.",
     "He {r:didn't} {b:buy} it.\nОн этого не купил.",
     "*Did* he {b:buy} it?\nОн это купил?"
    ],
    [
     "They {p:ate}.\nОни поели.",
     "They {r:didn't} {b:eat}.\nОни не ели.",
     "*Did* they {b:eat}?\nОни поели?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как строим",
    "head": [
     "",
     "Схема"
    ],
    "rows": [
     [
      "{r:Не было}",
      "кто + {r:didn't} + {b:начальная форма}"
     ],
     [
      "Вопрос",
      "*Did* + кто + {b:начальная форма} …?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't went to school.",
    "good": "I didn't go to school.",
    "why": "После *didn't* — начальная форма *go*."
   },
   {
    "bad": "Did you saw the film?",
    "good": "Did you see the film?",
    "why": "После *Did* — начальная форма *see*."
   },
   {
    "bad": "Kate didn't bought a ticket.",
    "good": "Kate didn't buy a ticket.",
    "why": "Прошлое показывает didn't — *buy* без изменений."
   }
  ],
  "remember": "Формы {p:went}, {p:saw}, {p:bought} — только в утверждении. После {r:didn't} и *Did* всегда начальная форма: didn't {b:go}, Did you {b:see}?",
  "note": "didn't = did not. Для всех одинаково: I, he, she, we, they didn't go.",
  "examples": [
   {
    "en": "We didn't go to the beach. It rained all day.",
    "ru": "Мы не пошли на пляж. Весь день шёл дождь."
   },
   {
    "en": "Did you take your umbrella?",
    "ru": "Ты взял зонт?"
   },
   {
    "en": "Tom didn't find his keys.",
    "ru": "Том не нашёл свои ключи."
   },
   {
    "en": "Did your grandad fly to London?",
    "ru": "Твой дедушка летал в Лондон?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После *didn't* и *Did* — начальная форма глагола, как в словаре: go, see, buy.",
   "items": [
    {
     "q": "I ___ my phone at the station. Look, it's in my bag!",
     "opts": [
      {
       "t": "didn't lose",
       "why": "Отрицание в прошлом: *didn't* + начальная форма *lose*.",
       "ok": true
      },
      {
       "t": "didn't lost",
       "why": "После *didn't* — начальная форма: *lose*, а не lost. Прошлое уже показывает didn't."
      },
      {
       "t": "not lost",
       "why": "Отрицание в прошлом строим с помощником: *didn't lose*."
      }
     ],
     "retry": {
      "q": "Ben ___ his homework. He was ill.",
      "opts": [
       {
        "t": "didn't do",
        "why": "Отрицание в прошлом: *didn't* + начальная форма *do*.",
        "ok": true
       },
       {
        "t": "didn't did",
        "why": "После *didn't* — начальная форма: *do*, а не did. Прошлое уже показывает didn't."
       },
       {
        "t": "not did",
        "why": "Отрицание в прошлом строим с помощником: *didn't do*."
       }
      ]
     }
    },
    {
     "q": "Did you ___ the new cartoon about dinosaurs?",
     "opts": [
      {
       "t": "see",
       "why": "После *Did* — начальная форма *see*.",
       "ok": true
      },
      {
       "t": "saw",
       "why": "После *Did* — начальная форма: *see*, а не saw. Прошлое уже показывает Did."
      },
      {
       "t": "seen",
       "why": "*seen* в Past Simple не ставят. После *Did* — начальная форма *see*."
      }
     ],
     "retry": {
      "q": "Did your parents ___ a new car last year?",
      "opts": [
       {
        "t": "buy",
        "why": "После *Did* — начальная форма *buy*.",
        "ok": true
       },
       {
        "t": "bought",
        "why": "После *Did* — начальная форма: *buy*, а не bought. Прошлое уже показывает Did."
       },
       {
        "t": "buys",
        "why": "После *Did* глагол без окончаний: *buy*."
       }
      ]
     }
    },
    {
     "q": "___ Steve come to your birthday party last Saturday?",
     "opts": [
      {
       "t": "Did",
       "why": "Вопрос о прошлом начинаем с *Did*.",
       "ok": true
      },
      {
       "t": "Does",
       "why": "*Does* — для настоящего. Вечеринка уже была — нужен *Did*."
      },
      {
       "t": "Was",
       "why": "*come* — обычный глагол, вопрос строим через *Did*: Did Steve come…?"
      }
     ],
     "retry": {
      "q": "___ you write to your pen friend last week?",
      "opts": [
       {
        "t": "Did",
        "why": "*last week* — прошлое. Вопрос начинаем с *Did*.",
        "ok": true
       },
       {
        "t": "Do",
        "why": "*Do* — для настоящего. last week — прошлое, нужен *Did*."
       },
       {
        "t": "Were",
        "why": "*write* — обычный глагол, вопрос строим через *Did*: Did you write…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какая форма куда?",
   "say": "Разложи формы глаголов по столбикам.",
   "hint": "После did / didn't — начальная форма (go). Без did, в утверждении о прошлом — форма прошлого (went).",
   "items": [
    {
     "cols": [
      "После did / didn't",
      "Без did: вчера я…"
     ],
     "why": "Did you go? / didn't go — начальная форма. Yesterday I went — форма прошлого.",
     "cards": [
      {
       "t": "go",
       "c": 0,
       "why": "*go* — начальная форма: Did you go? I didn't go."
      },
      {
       "t": "went",
       "c": 1,
       "why": "*went* — форма прошлого: Yesterday I went…"
      },
      {
       "t": "saw",
       "c": 1,
       "why": "*saw* — форма прошлого: Yesterday I saw…"
      },
      {
       "t": "see",
       "c": 0,
       "why": "*see* — начальная форма: Did you see? I didn't see."
      },
      {
       "t": "buy",
       "c": 0,
       "why": "*buy* — начальная форма: Did you buy? I didn't buy."
      },
      {
       "t": "bought",
       "c": 1,
       "why": "*bought* — форма прошлого: Yesterday I bought…"
      }
     ],
     "retry": {
      "cols": [
       "После did / didn't",
       "Без did: вчера я…"
      ],
      "why": "Did you take? / didn't take — начальная форма. Yesterday I took — форма прошлого.",
      "cards": [
       {
        "t": "take",
        "c": 0,
        "why": "*take* — начальная форма: Did you take? I didn't take."
       },
       {
        "t": "took",
        "c": 1,
        "why": "*took* — форма прошлого: Yesterday I took…"
       },
       {
        "t": "made",
        "c": 1,
        "why": "*made* — форма прошлого: Yesterday I made…"
       },
       {
        "t": "make",
        "c": 0,
        "why": "*make* — начальная форма: Did you make? I didn't make."
       },
       {
        "t": "find",
        "c": 0,
        "why": "*find* — начальная форма: Did you find? I didn't find."
       },
       {
        "t": "found",
        "c": 1,
        "why": "*found* — форма прошлого: Yesterday I found…"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Всё было не так",
   "say": "Перепиши предложение в отрицательной форме.",
   "hint": "Отрицание: *didn't* + начальная форма глагола. saw → didn't see, ate → didn't eat.",
   "items": [
    {
     "src": "We went to the museum on Saturday.",
     "task": "Сделай отрицание.",
     "answers": [
      "We didn't go to the museum on Saturday.",
      "We did not go to the museum on Saturday."
     ],
     "why": "*didn't* + начальная форма: went → didn't *go*.",
     "wrong": [
      {
       "a": [
        "We didn't went to the museum on Saturday."
       ],
       "why": "После *didn't* — начальная форма: *go*, а не went. Прошлое уже показывает didn't."
      },
      {
       "a": [
        "We didn't goed to the museum on Saturday."
       ],
       "why": "Начальная форма — просто *go*, без окончаний."
      }
     ],
     "other": "Поставь *didn't* и верни глагол в начальную форму.",
     "retry": {
      "src": "Lucy took the bus to school.",
      "task": "Сделай отрицание.",
      "answers": [
       "Lucy didn't take the bus to school.",
       "Lucy did not take the bus to school."
      ],
      "why": "*didn't* + начальная форма: took → didn't *take*.",
      "wrong": [
       {
        "a": [
         "Lucy didn't took the bus to school."
        ],
        "why": "После *didn't* — начальная форма: *take*, а не took. Прошлое уже показывает didn't."
       },
       {
        "a": [
         "Lucy doesn't take the bus to school."
        ],
        "why": "*doesn't* — для настоящего. took — прошлое: *didn't take*."
       }
      ],
      "other": "Поставь *didn't* и верни глагол в начальную форму."
     }
    },
    {
     "src": "My brother broke the window.",
     "task": "Сделай отрицание.",
     "answers": [
      "My brother didn't break the window.",
      "My brother did not break the window."
     ],
     "why": "*didn't* + начальная форма: broke → didn't *break*.",
     "wrong": [
      {
       "a": [
        "My brother didn't broke the window."
       ],
       "why": "После *didn't* — начальная форма: *break*, а не broke. Прошлое уже показывает didn't."
      },
      {
       "a": [
        "My brother doesn't break the window."
       ],
       "why": "*doesn't* — для настоящего. broke — прошлое: *didn't break*."
      }
     ],
     "other": "Поставь *didn't* и верни глагол в начальную форму.",
     "retry": {
      "src": "Grandma made pancakes for breakfast.",
      "task": "Сделай отрицание.",
      "answers": [
       "Grandma didn't make pancakes for breakfast.",
       "Grandma did not make pancakes for breakfast."
      ],
      "why": "*didn't* + начальная форма: made → didn't *make*.",
      "wrong": [
       {
        "a": [
         "Grandma didn't made pancakes for breakfast."
        ],
        "why": "После *didn't* — начальная форма: *make*, а не made. Прошлое уже показывает didn't."
       },
       {
        "a": [
         "Grandma doesn't make pancakes for breakfast."
        ],
        "why": "*doesn't* — для настоящего. made — прошлое: *didn't make*."
       }
      ],
      "other": "Поставь *didn't* и верни глагол в начальную форму."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бюро находок",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "После *Did* и *didn't* — начальная форма глагола. Вопрос о прошлом начинается с *Did*.",
   "items": [
    {
     "names": [
      "Clerk",
      "Emma"
     ],
     "scene": "Эмма потеряла рюкзак и пришла в бюро находок на вокзале.",
     "lines": [
      {
       "who": 0,
       "t": "Hello. Can I help you?"
      },
      {
       "who": 1,
       "t": "Yes, please. I lost my rucksack. I think I ___ it on the train.",
       "opts": [
        {
         "t": "left",
         "why": "В утверждении о прошлом — форма прошлого: leave → *left*.",
         "ok": true
        },
        {
         "t": "leave",
         "why": "Здесь нет did, это утверждение о прошлом: нужна форма *left*."
        },
        {
         "t": "leaved",
         "why": "leave — неправильный глагол: прошлое *left*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ you take the 10 o'clock train from Oxford?",
       "opts": [
        {
         "t": "Did",
         "why": "Вопрос о прошлом начинаем с *Did*.",
         "ok": true
        },
        {
         "t": "Do",
         "why": "*Do* — для настоящего. Поездка уже была: *Did*."
        },
        {
         "t": "Were",
         "why": "*take* — обычный глагол, вопрос строим через *Did*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, that's right."
      },
      {
       "who": 0,
       "t": "Did you ___ anything in it? Money, a phone?",
       "opts": [
        {
         "t": "put",
         "why": "После *Did* — начальная форма *put*.",
         "ok": true
        },
        {
         "t": "puts",
         "why": "После *Did* глагол без окончаний: *put*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I didn't ___ my phone in it. Only my books and a sandwich.",
       "opts": [
        {
         "t": "put",
         "why": "После *didn't* — начальная форма *put*.",
         "ok": true
        },
        {
         "t": "putted",
         "why": "put — неправильный глагол, -ed не бывает. А после didn't — просто *put*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it this red one?"
      },
      {
       "who": 1,
       "t": "Yes! Thank you! I ___ think I'd see it again!",
       "opts": [
        {
         "t": "didn't",
         "why": "Отрицание в прошлом: *didn't* + think.",
         "ok": true
        },
        {
         "t": "don't",
         "why": "Речь о том, что Эмма думала раньше, — прошлое: *didn't*."
        },
        {
         "t": "wasn't",
         "why": "*think* — обычный глагол, отрицание строим через *didn't*."
        }
       ]
      }
     ],
     "why": "Did + кто + начальная форма; didn't + начальная форма; в утверждении — форма прошлого (left).",
     "retry": {
      "names": [
       "Mum",
       "Jack"
      ],
      "scene": "Джек вернулся со школьной экскурсии. Мама расспрашивает его.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Jack! ___ you have a good day?",
        "opts": [
         {
          "t": "Did",
          "why": "Вопрос о прошлом начинаем с *Did*.",
          "ok": true
         },
         {
          "t": "Do",
          "why": "*Do* — для настоящего. Экскурсия уже прошла: *Did*."
         },
         {
          "t": "Were",
          "why": "*have* — обычный глагол, вопрос строим через *Did*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! We ___ to the science museum.",
        "opts": [
         {
          "t": "went",
          "why": "В утверждении о прошлом — форма прошлого: go → *went*.",
          "ok": true
         },
         {
          "t": "go",
          "why": "Здесь нет did, это утверждение о прошлом: нужна форма *went*."
         },
         {
          "t": "goed",
          "why": "go — неправильный глагол: прошлое *went*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you ___ your lunch?",
        "opts": [
         {
          "t": "eat",
          "why": "После *Did* — начальная форма *eat*.",
          "ok": true
         },
         {
          "t": "ate",
          "why": "После *Did* — начальная форма: *eat*, а не ate. Прошлое уже показывает Did."
         },
         {
          "t": "eats",
          "why": "После *Did* глагол без окончаний: *eat*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I didn't ___ time. We were too busy!",
        "opts": [
         {
          "t": "have",
          "why": "После *didn't* — начальная форма *have*.",
          "ok": true
         },
         {
          "t": "had",
          "why": "После *didn't* — начальная форма: *have*, а не had. Прошлое уже показывает didn't."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh dear! Did you ___ anything in the shop?",
        "opts": [
         {
          "t": "buy",
          "why": "После *Did* — начальная форма *buy*.",
          "ok": true
         },
         {
          "t": "bought",
          "why": "После *Did* — начальная форма: *buy*, а не bought. Прошлое уже показывает Did."
         },
         {
          "t": "buys",
          "why": "После *Did* глагол без окончаний: *buy*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, a robot for my little sister!"
       }
      ],
      "why": "Did + кто + начальная форма; didn't + начальная форма; в утверждении — форма прошлого (went)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "say": "Подумай, есть ли перед пропуском did / didn't.",
   "hint": "После did / didn't — начальная форма (go, see). Без did, в утверждении о прошлом — форма прошлого (went, saw).",
   "items": [
    {
     "q": "Kate didn't ___ (wear) her new dress to the party.",
     "answers": [
      "wear"
     ],
     "why": "После *didn't* — начальная форма *wear*.",
     "wrong": [
      {
       "a": [
        "wore"
       ],
       "why": "После *didn't* — начальная форма: *wear*, а не wore. Прошлое уже показывает didn't."
      },
      {
       "a": [
        "worn"
       ],
       "why": "*worn* в Past Simple не ставят. После didn't — *wear*."
      }
     ],
     "other": "Перед пропуском didn't — какая нужна форма?",
     "retry": {
      "q": "Mark didn't ___ (sleep) well last night.",
      "answers": [
       "sleep"
      ],
      "why": "После *didn't* — начальная форма *sleep*.",
      "wrong": [
       {
        "a": [
         "slept"
        ],
        "why": "После *didn't* — начальная форма: *sleep*, а не slept. Прошлое уже показывает didn't."
       },
       {
        "a": [
         "sleeped"
        ],
        "why": "Такой формы нет. После didn't — начальная форма *sleep*."
       }
      ],
      "other": "Перед пропуском didn't — какая нужна форма?"
     }
    },
    {
     "q": "Did the boys ___ (win) the match?",
     "answers": [
      "win"
     ],
     "why": "После *Did* — начальная форма *win*.",
     "wrong": [
      {
       "a": [
        "won"
       ],
       "why": "После *Did* — начальная форма: *win*, а не won. Прошлое уже показывает Did."
      },
      {
       "a": [
        "wins"
       ],
       "why": "После *Did* глагол без окончаний: *win*."
      }
     ],
     "other": "Перед пропуском — Did. Какая нужна форма?",
     "retry": {
      "q": "Did Granny ___ (send) you a card?",
      "answers": [
       "send"
      ],
      "why": "После *Did* — начальная форма *send*.",
      "wrong": [
       {
        "a": [
         "sent"
        ],
        "why": "После *Did* — начальная форма: *send*, а не sent. Прошлое уже показывает Did."
       },
       {
        "a": [
         "sends"
        ],
        "why": "После *Did* глагол без окончаний: *send*."
       }
      ],
      "other": "Перед пропуском — Did. Какая нужна форма?"
     }
    },
    {
     "q": "We didn't go to the park. We ___ (stay) at home.",
     "answers": [
      "stayed"
     ],
     "why": "Здесь нет did — обычное утверждение о прошлом: *stayed*.",
     "wrong": [
      {
       "a": [
        "stay"
       ],
       "why": "Перед пропуском нет did — нужна форма прошлого: *stayed*."
      }
     ],
     "other": "Перед пропуском нет did. Какая нужна форма?",
     "retry": {
      "q": "Tom didn't take the bus. He ___ (ride) his bike.",
      "answers": [
       "rode"
      ],
      "why": "Здесь нет did — обычное утверждение о прошлом: ride → *rode*.",
      "wrong": [
       {
        "a": [
         "ride"
        ],
        "why": "Перед пропуском нет did — нужна форма прошлого: *rode*."
       },
       {
        "a": [
         "rided"
        ],
        "why": "ride — неправильный глагол: прошлое *rode*."
       }
      ],
      "other": "Перед пропуском нет did. Какая нужна форма?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После didn't — только начальная форма глагола.",
   "items": [
    {
     "q": "Три фразы написаны верно. Какая — с ошибкой?",
     "cards": [
      {
       "t": "didn't go",
       "why": "*didn't go* — верно: начальная форма после didn't."
      },
      {
       "t": "didn't see",
       "why": "*didn't see* — верно."
      },
      {
       "t": "didn't took",
       "why": "После didn't — начальная форма: *didn't take*. Это лишнее.",
       "ok": true
      },
      {
       "t": "didn't eat",
       "why": "*didn't eat* — верно."
      }
     ],
     "why": "После didn't — начальная форма: go, see, eat; took — форма прошлого, ей тут не место.",
     "retry": {
      "q": "Три фразы написаны верно. Какая — с ошибкой?",
      "cards": [
       {
        "t": "didn't buy",
        "why": "*didn't buy* — верно: начальная форма после didn't."
       },
       {
        "t": "didn't came",
        "why": "После didn't — начальная форма: *didn't come*. Это лишнее.",
        "ok": true
       },
       {
        "t": "didn't write",
        "why": "*didn't write* — верно."
       },
       {
        "t": "didn't drink",
        "why": "*didn't drink* — верно."
       }
      ],
      "why": "После didn't — начальная форма: buy, write, drink; came — форма прошлого, ей тут не место."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Вопрос: *Did* + кто + начальная форма. Отрицание: кто + *didn't* + начальная форма.",
   "items": [
    {
     "ru": "Ты видел мои очки?",
     "words": [
      "did",
      "you",
      "see",
      "my",
      "glasses"
     ],
     "extra": [
      "saw"
     ],
     "answer": "Did you see my glasses?",
     "why": "Did + you + see (начальная форма).",
     "wrong": [
      {
       "a": "you did see my glasses",
       "why": "В вопросе *Did* стоит на первом месте."
      }
     ],
     "extraWhy": {
      "saw": "После *Did* — начальная форма *see*, а не saw."
     },
     "other": "Начни с Did, потом кто, потом глагол.",
     "retry": {
      "ru": "Твоя сестра нашла кошку?",
      "words": [
       "did",
       "your",
       "sister",
       "find",
       "the",
       "cat"
      ],
      "extra": [
       "found"
      ],
      "answer": "Did your sister find the cat?",
      "why": "Did + your sister + find (начальная форма).",
      "wrong": [
       {
        "a": "your sister did find the cat",
        "why": "В вопросе *Did* стоит на первом месте."
       }
      ],
      "extraWhy": {
       "found": "После *Did* — начальная форма *find*, а не found."
      },
      "other": "Начни с Did, потом кто, потом глагол."
     }
    },
    {
     "ru": "Мы не пели на концерте.",
     "words": [
      "we",
      "didn't",
      "sing",
      "at",
      "the",
      "concert"
     ],
     "extra": [
      "sang"
     ],
     "answer": "We didn't sing at the concert.",
     "why": "We + didn't + sing (начальная форма).",
     "wrong": [
      {
       "a": "didn't we sing at the concert",
       "why": "Это не вопрос: сначала кто (We), потом didn't."
      }
     ],
     "extraWhy": {
      "sang": "После *didn't* — начальная форма *sing*, а не sang."
     },
     "other": "Сначала кто, потом didn't, потом глагол.",
     "retry": {
      "ru": "Она не знала ответ.",
      "words": [
       "she",
       "didn't",
       "know",
       "the",
       "answer"
      ],
      "extra": [
       "knew"
      ],
      "answer": "She didn't know the answer.",
      "why": "She + didn't + know (начальная форма).",
      "wrong": [
       {
        "a": "didn't she know the answer",
        "why": "Это не вопрос: сначала кто (She), потом didn't."
       }
      ],
      "extraWhy": {
       "knew": "После *didn't* — начальная форма *know*, а не knew."
      },
      "other": "Сначала кто, потом didn't, потом глагол."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Задай вопрос",
   "say": "Перепиши предложение вопросом.",
   "hint": "Вопрос: *Did* + кто + начальная форма + остальное. saw → Did … see?",
   "items": [
    {
     "src": "Your uncle flew to New York.",
     "task": "Задай вопрос.",
     "answers": [
      "Did your uncle fly to New York?"
     ],
     "why": "*Did* + кто + начальная форма: flew → Did … *fly*?",
     "wrong": [
      {
       "a": [
        "Did your uncle flew to New York?"
       ],
       "why": "После *Did* — начальная форма: *fly*, а не flew. Прошлое уже показывает Did."
      },
      {
       "a": [
        "Does your uncle fly to New York?"
       ],
       "why": "*Does* — для настоящего. flew — прошлое: *Did*."
      }
     ],
     "other": "Начни с *Did*, потом кто, потом глагол в начальной форме.",
     "retry": {
      "src": "The children drank all the juice.",
      "task": "Задай вопрос.",
      "answers": [
       "Did the children drink all the juice?"
      ],
      "why": "*Did* + кто + начальная форма: drank → Did … *drink*?",
      "wrong": [
       {
        "a": [
         "Did the children drank all the juice?"
        ],
        "why": "После *Did* — начальная форма: *drink*, а не drank. Прошлое уже показывает Did."
       },
       {
        "a": [
         "Do the children drink all the juice?"
        ],
        "why": "*Do* — для настоящего. drank — прошлое: *Did*."
       }
      ],
      "other": "Начни с *Did*, потом кто, потом глагол в начальной форме."
     }
    },
    {
     "src": "Ann wrote a poem about the sea.",
     "task": "Задай вопрос.",
     "answers": [
      "Did Ann write a poem about the sea?"
     ],
     "why": "*Did* + кто + начальная форма: wrote → Did … *write*?",
     "wrong": [
      {
       "a": [
        "Did Ann wrote a poem about the sea?"
       ],
       "why": "После *Did* — начальная форма: *write*, а не wrote. Прошлое уже показывает Did."
      },
      {
       "a": [
        "Does Ann write a poem about the sea?"
       ],
       "why": "*Does* — для настоящего. wrote — прошлое: *Did*."
      }
     ],
     "other": "Начни с *Did*, потом кто, потом глагол в начальной форме.",
     "retry": {
      "src": "Mark caught a big fish.",
      "task": "Задай вопрос.",
      "answers": [
       "Did Mark catch a big fish?"
      ],
      "why": "*Did* + кто + начальная форма: caught → Did … *catch*?",
      "wrong": [
       {
        "a": [
         "Did Mark caught a big fish?"
        ],
        "why": "После *Did* — начальная форма: *catch*, а не caught. Прошлое уже показывает Did."
       },
       {
        "a": [
         "Does Mark catch a big fish?"
        ],
        "why": "*Does* — для настоящего. caught — прошлое: *Did*."
       }
      ],
      "other": "Начни с *Did*, потом кто, потом глагол в начальной форме."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "После *Did / didn't* — начальная форма. В утверждении без did — форма прошлого.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Did you hear that noise?",
       "ok": true,
       "why": "Здесь всё верно: Did + you + hear.",
       "brief": "Did + hear."
      },
      {
       "s": "We didn't knew the way.",
       "ok": false,
       "why": "После *didn't* — начальная форма: We didn't *know* the way.",
       "brief": "didn't know."
      },
      {
       "s": "Did Ann gave you the book?",
       "ok": false,
       "why": "После *Did* — начальная форма: Did Ann *give* you the book?",
       "brief": "Did … give."
      },
      {
       "s": "Tom didn't feel well yesterday.",
       "ok": true,
       "why": "Здесь всё верно: didn't + feel.",
       "brief": "didn't feel."
      },
      {
       "s": "Do you go to the cinema last night?",
       "ok": false,
       "why": "*last night* — прошлое: *Did* you go to the cinema last night?",
       "brief": "Прошлое → Did."
      }
     ],
     "why": "Did / didn't + начальная форма глагола.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Did they build a snowman?",
        "ok": true,
        "why": "Здесь всё верно: Did + they + build.",
        "brief": "Did + build."
       },
       {
        "s": "I didn't forgot your birthday!",
        "ok": false,
        "why": "После *didn't* — начальная форма: I didn't *forget* your birthday!",
        "brief": "didn't forget."
       },
       {
        "s": "Did Kate ran in the race?",
        "ok": false,
        "why": "После *Did* — начальная форма: Did Kate *run* in the race?",
        "brief": "Did … run."
       },
       {
        "s": "My dad didn't drive to work today.",
        "ok": true,
        "why": "Здесь всё верно: didn't + drive.",
        "brief": "didn't drive."
       },
       {
        "s": "Does Ben lose his keys yesterday?",
        "ok": false,
        "why": "*yesterday* — прошлое: *Did* Ben lose his keys yesterday?",
        "brief": "Прошлое → Did."
       }
      ],
      "why": "Did / didn't + начальная форма глагола."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "После did / didn't ищи глагол в форме прошлого — его надо вернуть в начальную форму.",
   "items": [
    {
     "s": "My friends didn't came to the party.",
     "bad": 3,
     "fix": [
      "come"
     ],
     "why": "После *didn't* — начальная форма: *come*, а не came. Прошлое уже показывает didn't.",
     "wrong": [
      {
       "a": [
        "comes"
       ],
       "why": "После *didn't* глагол без окончаний: *come*."
      }
     ],
     "pick": {
      "2": "*didn't* — верно: так строим отрицание в прошлом. Ошибка дальше."
     },
     "retry": {
      "s": "The girls didn't told us the secret.",
      "bad": 3,
      "fix": [
       "tell"
      ],
      "why": "После *didn't* — начальная форма: *tell*, а не told. Прошлое уже показывает didn't.",
      "wrong": [
       {
        "a": [
         "tells"
        ],
        "why": "После *didn't* глагол без окончаний: *tell*."
       }
      ],
      "pick": {
       "2": "*didn't* — верно: так строим отрицание в прошлом. Ошибка дальше."
      }
     }
    },
    {
     "s": "Did you spent all your pocket money?",
     "bad": 2,
     "fix": [
      "spend"
     ],
     "why": "После *Did* — начальная форма: *spend*, а не spent. Прошлое уже показывает Did.",
     "wrong": [
      {
       "a": [
        "spends"
       ],
       "why": "После *Did* глагол без окончаний: *spend*."
      }
     ],
     "pick": {
      "0": "*Did* — верно: вопрос о прошлом. Ошибка в глаголе."
     },
     "retry": {
      "s": "Did Steve brought his guitar?",
      "bad": 2,
      "fix": [
       "bring"
      ],
      "why": "После *Did* — начальная форма: *bring*, а не brought. Прошлое уже показывает Did.",
      "wrong": [
       {
        "a": [
         "brings"
        ],
        "why": "После *Did* глагол без окончаний: *bring*."
       }
      ],
      "pick": {
       "0": "*Did* — верно: вопрос о прошлом. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Lucy doesn't go to school last Monday.",
     "bad": 1,
     "fix": [
      "didn't",
      "did not"
     ],
     "why": "*last Monday* — прошлое: Lucy *didn't* go.",
     "wrong": [
      {
       "a": [
        "don't"
       ],
       "why": "*don't* — для настоящего. last Monday — прошлое: *didn't*."
      }
     ],
     "pick": {
      "2": "*go* — верно: после didn't нужна начальная форма. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "We don't see the match yesterday.",
      "bad": 1,
      "fix": [
       "didn't",
       "did not"
      ],
      "why": "*yesterday* — прошлое: We *didn't* see.",
      "wrong": [
       {
        "a": [
         "doesn't"
        ],
        "why": "*doesn't* — для настоящего. yesterday — прошлое: *didn't*."
       }
      ],
      "pick": {
       "2": "*see* — верно: после didn't нужна начальная форма. Ошибка в слове перед ним."
      }
     }
    }
   ]
  }
 ]
};
