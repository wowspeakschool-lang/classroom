/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-present-simple-uses",
 "grade": 6,
 "group": "10+",
 "module": "Module 4 · Day after day",
 "topic": "Present Simple",
 "title": "Present Simple: когда его употребляем",
 "memo": {
  "rule": "*Present Simple* — не про «прямо сейчас». Он про то, что бывает *регулярно*, что так есть *постоянно*, и про то, что *правда всегда* — законы природы.",
  "table": {
   "head": [
    "Когда",
    "Пример",
    "Как узнать"
   ],
   "rows": [
    [
     "*Привычки, распорядок дня*",
     "I {b:get up} at seven {p:every day}.\nЯ встаю в семь каждый день.",
     "{p:every day}, {p:on Mondays}, {p:often}, {p:rarely}…"
    ],
    [
     "*Постоянное*",
     "My aunt {b:lives} in Paris.\nМоя тётя живёт в Париже.",
     "где живёт, где работает, что любит"
    ],
    [
     "*Законы природы*",
     "The sun {b:sets} in the west.\nСолнце садится на западе.",
     "правда для всех и всегда"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Every day I am go to school.",
    "good": "Every day I go to school.",
    "why": "В Present Simple *am / is / are* перед глаголом не ставим."
   },
   {
    "bad": "Water boil at 100 °C.",
    "good": "Water boils at 100 °C.",
    "why": "Вода — это *it*, нужно {o:-s}."
   },
   {
    "bad": "She like sweets.",
    "good": "She likes sweets.",
    "why": "*She* — глагол с {o:-s}."
   }
  ],
  "remember": "Во всех трёх случаях форма одна: глагол как в словаре, а после *he, she, it* — с {o:-s / -es}.",
  "note": "*seldom* и *rarely* («редко») — тоже подсказки Present Simple: He seldom eats fast food.",
  "examples": [
   {
    "en": "Kate has piano lessons on Tuesdays.",
    "ru": "По вторникам у Кейт уроки фортепиано."
   },
   {
    "en": "My uncle works in a bank.",
    "ru": "Мой дядя работает в банке."
   },
   {
    "en": "Water freezes at 0 °C.",
    "ru": "Вода замерзает при 0 °C."
   },
   {
    "en": "The Earth goes round the Sun.",
    "ru": "Земля вращается вокруг Солнца."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Зачем здесь Present Simple?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Делают регулярно — привычка. Так есть долго (живёт, работает, любит) — постоянное. Правда всегда — закон природы.",
   "items": [
    {
     "cols": [
      "*Привычка*",
      "*Постоянное*",
      "*Закон природы*"
     ],
     "why": "Привычка — делаем регулярно. Постоянное — так есть: где живёт, что любит. Закон природы — правда всегда и для всех.",
     "cards": [
      {
       "t": "I brush my teeth twice a day.",
       "c": 0,
       "why": "Делаю регулярно, два раза в день — привычка."
      },
      {
       "t": "Kate has piano lessons on Tuesdays.",
       "c": 0,
       "why": "Каждый вторник — распорядок, привычка."
      },
      {
       "t": "My uncle works in a bank.",
       "c": 1,
       "why": "Где работает — постоянное."
      },
      {
       "t": "Tom likes chocolate.",
       "c": 1,
       "why": "Что любит — постоянное."
      },
      {
       "t": "Water boils at 100 °C.",
       "c": 2,
       "why": "Так всегда и везде — закон природы."
      },
      {
       "t": "The sun sets in the west.",
       "c": 2,
       "why": "Так всегда — закон природы."
      }
     ],
     "retry": {
      "cols": [
       "*Привычка*",
       "*Постоянное*",
       "*Закон природы*"
      ],
      "why": "Привычка — делаем регулярно. Постоянное — так есть: где живёт, что любит. Закон природы — правда всегда и для всех.",
      "cards": [
       {
        "t": "We have dinner at seven every evening.",
        "c": 0,
        "why": "Каждый вечер — распорядок, привычка."
       },
       {
        "t": "Dad rarely cooks.",
        "c": 0,
        "why": "Как часто готовит — привычка."
       },
       {
        "t": "My grandparents live in Moscow.",
        "c": 1,
        "why": "Где живут — постоянное."
       },
       {
        "t": "My sister knows three languages.",
        "c": 1,
        "why": "Что знает — постоянное."
       },
       {
        "t": "Cows eat grass.",
        "c": 2,
        "why": "Так всегда — закон природы."
       },
       {
        "t": "The Earth goes round the Sun.",
        "c": 2,
        "why": "Так всегда — закон природы."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Привычки Марка",
   "hint": "Привычка — то, что делают регулярно. Где живёт и где работает — это постоянное.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые говорят о привычках Марка — о том, что он делает регулярно.",
     "text": "Mark lives in Bristol. He usually gets up at seven, and he goes to the swimming pool on Mondays. He rarely eats fast food. In the evening he often reads.",
     "ok": [
      6,
      12,
      21,
      29
     ],
     "notes": {
      "1": "*lives* — тоже Present Simple, но это постоянное: где он живёт, а не привычка.",
      "5": "*usually* — подсказка привычки, но не глагол. Отмечай глагол рядом: *gets*."
     },
     "why": "Привычки: *gets up, goes, eats, reads*. *lives* — постоянное.",
     "retry": {
      "task": "Нажми на все глаголы, которые говорят о привычках Энн — о том, что она делает регулярно.",
      "text": "Ann works in a hospital. She always starts work at eight. She seldom has lunch at home. At the weekend she plays tennis.",
      "ok": [
       7,
       13,
       21
      ],
      "notes": {
       "1": "*works* — тоже Present Simple, но это постоянное: где она работает, а не привычка.",
       "6": "*always* — подсказка привычки, но не глагол. Отмечай глагол рядом: *starts*."
      },
      "why": "Привычки: *starts, has, plays*. *works* — постоянное."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери предложение",
   "say": "Прочитай вопрос и выбери предложение.",
   "hint": "Привычка — регулярно (every day, often). Постоянное — где живёт, работает, что любит. Закон природы — правда всегда.",
   "items": [
    {
     "q": "Какое предложение — про закон природы?",
     "opts": [
      {
       "t": "Water boils at 100 °C.",
       "ok": true,
       "why": "Так всегда и везде — закон природы."
      },
      {
       "t": "My dad boils water for tea every morning.",
       "why": "Это привычка папы — каждое утро."
      },
      {
       "t": "Tom likes hot tea.",
       "why": "Это постоянное — что любит Том."
      }
     ],
     "retry": {
      "q": "Какое предложение — про закон природы?",
      "opts": [
       {
        "t": "Plants need water and light.",
        "ok": true,
        "why": "Так всегда и для всех растений — закон природы."
       },
       {
        "t": "Granny waters her plants on Sundays.",
        "why": "Это привычка бабушки — по воскресеньям."
       },
       {
        "t": "My mum loves flowers.",
        "why": "Это постоянное — что любит мама."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — про постоянное, а не про привычку?",
     "opts": [
      {
       "t": "My cousin lives in Canada.",
       "ok": true,
       "why": "Где живёт — постоянное."
      },
      {
       "t": "My cousin goes to the gym on Fridays.",
       "why": "По пятницам — регулярно, это привычка."
      },
      {
       "t": "My cousin often visits us.",
       "why": "*often* — «часто», это привычка."
      }
     ],
     "retry": {
      "q": "Какое предложение — про постоянное, а не про привычку?",
      "opts": [
       {
        "t": "My aunt works at a school.",
        "ok": true,
        "why": "Где работает — постоянное."
       },
       {
        "t": "My aunt gets up at six every day.",
        "why": "Каждый день — привычка, распорядок."
       },
       {
        "t": "My aunt seldom watches TV.",
        "why": "*seldom* — «редко», это привычка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Законы природы",
   "say": "Соедини начало и конец предложения.",
   "hint": "Вспомни, как устроен мир: где встаёт солнце, когда замерзает вода.",
   "items": [
    {
     "pairs": [
      {
       "l": "The sun rises",
       "r": "in the east.",
       "why": "Солнце встаёт на востоке."
      },
      {
       "l": "Water freezes",
       "r": "at 0 °C.",
       "why": "Вода замерзает при 0 °C."
      },
      {
       "l": "Bees",
       "r": "make honey.",
       "why": "Пчёлы делают мёд."
      },
      {
       "l": "Plants",
       "r": "need water and light.",
       "why": "Растениям нужны вода и свет."
      },
      {
       "l": "The Moon goes",
       "r": "round the Earth.",
       "why": "Луна вращается вокруг Земли."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The sun sets",
        "r": "in the west.",
        "why": "Солнце садится на западе."
       },
       {
        "l": "Water boils",
        "r": "at 100 °C.",
        "why": "Вода кипит при 100 °C."
       },
       {
        "l": "Fish",
        "r": "live in water.",
        "why": "Рыбы живут в воде."
       },
       {
        "l": "Ice",
        "r": "melts in the sun.",
        "why": "Лёд тает на солнце."
       },
       {
        "l": "The Earth goes",
        "r": "round the Sun.",
        "why": "Земля вращается вокруг Солнца."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Present Simple: без am / is / are. После he / she / it — с -s / -es.",
   "items": [
    {
     "q": "The Earth ___ round the Sun. *(go)*",
     "answers": [
      "goes"
     ],
     "why": "Закон природы — Present Simple. Земля — *it*: *goes*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "The Earth — это it, нужно окончание: *goes*."
      },
      {
       "a": [
        "gos"
       ],
       "why": "После -o — *es*: goes."
      },
      {
       "a": [
        "is go",
        "is going"
       ],
       "why": "Это правда всегда — Present Simple, без is: *goes*."
      }
     ],
     "other": "Present Simple: глагол как в словаре, после he / she / it — с -s / -es.",
     "retry": {
      "q": "Water ___ at 0 °C. *(freeze)*",
      "answers": [
       "freezes"
      ],
      "why": "Закон природы — Present Simple. Вода — *it*: *freezes*.",
      "wrong": [
       {
        "a": [
         "freeze"
        ],
        "why": "Water — это it, нужно окончание: *freezes*."
       },
       {
        "a": [
         "is freeze",
         "is freezing"
        ],
        "why": "Это правда всегда — Present Simple, без is: *freezes*."
       }
      ],
      "other": "Present Simple: глагол как в словаре, после he / she / it — с -s / -es."
     }
    },
    {
     "q": "My grandparents ___ in a village near the sea. *(live)*",
     "answers": [
      "live"
     ],
     "why": "Постоянное — Present Simple. Бабушка и дедушка — *they*: *live*.",
     "wrong": [
      {
       "a": [
        "lives"
       ],
       "why": "Их двое — they, -s не нужно: *live*."
      },
      {
       "a": [
        "are live",
        "are living"
       ],
       "why": "Где живут постоянно — Present Simple, без are: *live*."
      }
     ],
     "other": "Present Simple: глагол как в словаре, после he / she / it — с -s / -es.",
     "retry": {
      "q": "My brother ___ basketball every Saturday. *(play)*",
      "answers": [
       "plays"
      ],
      "why": "Привычка — Present Simple. Брат — *he*: *plays*.",
      "wrong": [
       {
        "a": [
         "play"
        ],
        "why": "Брат — he, нужно -s: *plays*."
       },
       {
        "a": [
         "is play",
         "is playing"
        ],
        "why": "Каждую субботу — привычка, Present Simple без is: *plays*."
       }
      ],
      "other": "Present Simple: глагол как в словаре, после he / she / it — с -s / -es."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Друг по переписке",
   "say": "Выбери правильную форму глагола.",
   "hint": "Present Simple: без am / is / are. После he / she / it — с -s.",
   "items": [
    {
     "names": [
      "Kate",
      "Paolo"
     ],
     "scene": "Кейт общается по видеосвязи с другом по переписке из Италии.",
     "lines": [
      {
       "who": 0,
       "t": "Where do you live, Paolo?"
      },
      {
       "who": 1,
       "t": "I ___ in Rome with my family.",
       "opts": [
        {
         "t": "live",
         "ok": true,
         "why": "Где живёт — постоянное, Present Simple: *I live*."
        },
        {
         "t": "am live",
         "why": "В Present Simple am перед глаголом не ставим: *I live*."
        },
        {
         "t": "lives",
         "why": "После I — без -s: *I live*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What do you do after school?"
      },
      {
       "who": 1,
       "t": "I usually ___ my friends in the park.",
       "opts": [
        {
         "t": "meet",
         "ok": true,
         "why": "*usually* — привычка, Present Simple: *I meet*."
        },
        {
         "t": "meets",
         "why": "После I — без -s: *I meet*."
        },
        {
         "t": "am meet",
         "why": "В Present Simple am перед глаголом не ставим: *I meet*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And my dad ___ Italian food. He cooks pasta every Sunday!",
       "opts": [
        {
         "t": "loves",
         "ok": true,
         "why": "Что любит — постоянное. Папа — he: *loves*."
        },
        {
         "t": "love",
         "why": "Папа — he, нужно -s: *loves*."
        },
        {
         "t": "is love",
         "why": "В Present Simple is перед глаголом не ставим: *loves*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yum! Here in England it often ___ in autumn.",
       "opts": [
        {
         "t": "rains",
         "ok": true,
         "why": "*often* — то, что бывает регулярно. It: *rains*."
        },
        {
         "t": "rain",
         "why": "It — нужно -s: *rains*."
        }
       ]
      }
     ],
     "why": "Где живём, что любим, что делаем регулярно, что правда всегда — Present Simple: глагол как в словаре, после he / she / it — с -s.",
     "retry": {
      "names": [
       "Emma",
       "Lena"
      ],
      "scene": "Эмма общается по видеосвязи с подругой по переписке из Германии.",
      "lines": [
       {
        "who": 0,
        "t": "Where do you live, Lena?"
       },
       {
        "who": 1,
        "t": "I ___ in Berlin with my parents.",
        "opts": [
         {
          "t": "live",
          "ok": true,
          "why": "Где живёт — постоянное, Present Simple: *I live*."
         },
         {
          "t": "am live",
          "why": "В Present Simple am перед глаголом не ставим: *I live*."
         },
         {
          "t": "lives",
          "why": "После I — без -s: *I live*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What do you do at the weekend?"
       },
       {
        "who": 1,
        "t": "I often ___ my bike in the forest.",
        "opts": [
         {
          "t": "ride",
          "ok": true,
          "why": "*often* — привычка, Present Simple: *I ride*."
         },
         {
          "t": "rides",
          "why": "После I — без -s: *I ride*."
         },
         {
          "t": "am ride",
          "why": "В Present Simple am перед глаголом не ставим: *I ride*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And my mum ___ in a big museum. She's a guide.",
        "opts": [
         {
          "t": "works",
          "ok": true,
          "why": "Где работает — постоянное. Мама — she: *works*."
         },
         {
          "t": "work",
          "why": "Мама — she, нужно -s: *works*."
         },
         {
          "t": "is work",
          "why": "В Present Simple is перед глаголом не ставим: *works*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Here in Scotland it often ___ in winter.",
        "opts": [
         {
          "t": "snows",
          "ok": true,
          "why": "*often* — то, что бывает регулярно. It: *snows*."
         },
         {
          "t": "snow",
          "why": "It — нужно -s: *snows*."
         }
        ]
       }
      ],
      "why": "Где живём, что любим, что делаем регулярно, что правда всегда — Present Simple: глагол как в словаре, после he / she / it — с -s."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Present Simple — про то, что бывает регулярно. Какое слово — про один раз в прошлом?",
   "items": [
    {
     "q": "Какое слово или выражение не подсказывает Present Simple?",
     "cards": [
      {
       "t": "every day",
       "why": "Подходит: «каждый день» — привычка."
      },
      {
       "t": "on Mondays",
       "why": "Подходит: «по понедельникам» — распорядок."
      },
      {
       "t": "usually",
       "why": "Подходит: «обычно» — привычка."
      },
      {
       "t": "yesterday",
       "why": "Лишнее: «вчера» — это прошлое, а не то, что бывает регулярно.",
       "ok": true
      },
      {
       "t": "seldom",
       "why": "Подходит: «редко» — как часто это бывает."
      }
     ],
     "why": "Подсказки Present Simple говорят, *как часто* или *когда обычно* что-то бывает.",
     "retry": {
      "q": "Какое слово или выражение не подсказывает Present Simple?",
      "cards": [
       {
        "t": "every week",
        "why": "Подходит: «каждую неделю» — привычка."
       },
       {
        "t": "at the weekend",
        "why": "Подходит: «по выходным» — распорядок."
       },
       {
        "t": "last year",
        "why": "Лишнее: «в прошлом году» — это прошлое, а не то, что бывает регулярно.",
        "ok": true
       },
       {
        "t": "rarely",
        "why": "Подходит: «редко» — как часто это бывает."
       },
       {
        "t": "in the evening",
        "why": "Подходит: «по вечерам» — распорядок."
       }
      ],
      "why": "Подсказки Present Simple говорят, *как часто* или *когда обычно* что-то бывает."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли сказано?",
   "hint": "Привычка — регулярно. Постоянное — живёт, работает, любит. Закон природы — правда всегда.",
   "items": [
    {
     "q": "Верно ли определено, зачем здесь Present Simple?",
     "rows": [
      {
       "s": "«Water boils at 100 °C» — закон природы.",
       "ok": true,
       "why": "Да: так всегда и везде.",
       "brief": "закон природы."
      },
      {
       "s": "«I get up at seven every day» — закон природы.",
       "ok": false,
       "why": "Это привычка, распорядок дня: *every day*.",
       "brief": "привычка."
      },
      {
       "s": "«My aunt lives in Paris» — постоянное.",
       "ok": true,
       "why": "Да: где живёт — постоянное.",
       "brief": "постоянное."
      },
      {
       "s": "«She rarely drinks cola» — привычка.",
       "ok": true,
       "why": "Да: *rarely* — как часто, это привычка.",
       "brief": "привычка."
      },
      {
       "s": "«The sun rises in the east» — привычка.",
       "ok": false,
       "why": "Это закон природы: так всегда и для всех.",
       "brief": "закон природы."
      }
     ],
     "why": "Привычка — регулярно. Постоянное — так есть долго. Закон природы — правда всегда.",
     "retry": {
      "q": "Верно ли определено, зачем здесь Present Simple?",
      "rows": [
       {
        "s": "«Bees make honey» — закон природы.",
        "ok": true,
        "why": "Да: так всегда, у всех пчёл.",
        "brief": "закон природы."
       },
       {
        "s": "«We have PE on Fridays» — постоянное.",
        "ok": false,
        "why": "Это распорядок, привычка: *on Fridays*.",
        "brief": "привычка."
       },
       {
        "s": "«My dad works in a hospital» — постоянное.",
        "ok": true,
        "why": "Да: где работает — постоянное.",
        "brief": "постоянное."
       },
       {
        "s": "«Tom often plays chess» — привычка.",
        "ok": true,
        "why": "Да: *often* — как часто, это привычка.",
        "brief": "привычка."
       },
       {
        "s": "«Ice melts in the sun» — постоянное.",
        "ok": false,
        "why": "Это закон природы: так всегда и везде.",
        "brief": "закон природы."
       }
      ],
      "why": "Привычка — регулярно. Постоянное — так есть долго. Закон природы — правда всегда."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши правильное.",
   "hint": "Один предмет или животное — это it: глагол с -s.",
   "items": [
    {
     "s": "The sun rise in the east and sets in the west.",
     "bad": 2,
     "fix": [
      "rises"
     ],
     "why": "Солнце — *it*: *rises*.",
     "wrong": [
      {
       "a": [
        "rising",
        "is rising"
       ],
       "why": "Это закон природы — Present Simple: *rises*."
      }
     ],
     "pick": {
      "7": "*sets* — верно: it + s.",
      "5": "*east* — верно: на востоке."
     },
     "retry": {
      "s": "A cat sleep a lot and hunts at night.",
      "bad": 2,
      "fix": [
       "sleeps"
      ],
      "why": "Кошка — *it*: *sleeps*.",
      "wrong": [
       {
        "a": [
         "sleeping",
         "is sleeping"
        ],
        "why": "Это правда про всех кошек — Present Simple: *sleeps*."
       }
      ],
      "pick": {
       "6": "*hunts* — верно: it + s.",
       "8": "*night* — верно: at night."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Present Simple — без am / is / are.",
   "items": [
    {
     "ru": "Луна вращается вокруг Земли.",
     "words": [
      "the",
      "Moon",
      "goes",
      "round",
      "the",
      "Earth"
     ],
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "В Present Simple is перед глаголом не ставим: *The Moon goes…*"
     },
     "answer": "The Moon goes round the Earth.",
     "why": "Закон природы — Present Simple: *goes*.",
     "wrong": [],
     "other": "Сначала кто, потом глагол, потом остальное.",
     "retry": {
      "ru": "Мой двоюродный брат живёт в Канаде.",
      "words": [
       "my",
       "cousin",
       "lives",
       "in",
       "Canada"
      ],
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "В Present Simple is перед глаголом не ставим: *My cousin lives…*"
      },
      "answer": "My cousin lives in Canada.",
      "why": "Где живёт — постоянное, Present Simple: *lives*.",
      "wrong": [],
      "other": "Сначала кто, потом глагол, потом остальное."
     }
    }
   ]
  }
 ]
};
