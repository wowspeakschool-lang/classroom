/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-ing-form-more",
 "grade": 8,
 "group": "10+",
 "module": "Module 5 · Global Issues",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: Swimming is fun. I spent two hours doing it.",
 "memo": {
  "rule": "Форма *‑ing* может стоять *в начале предложения* — отвечать на вопрос «что?»: {o:Recycling} is easy. А ещё ‑ing ставим после *spend / waste / lose* + время или деньги: spent two hours {o:cleaning}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*-ing в начале* (что?)",
     "{o:Recycling} {b:is} easy.\nПерерабатывать мусор легко."
    ],
    [
     "*-ing в начале* + слова",
     "{o:Saving} water {b:helps} the planet.\nЭкономия воды помогает планете."
    ],
    [
     "*spend* + время + ‑ing",
     "I {b:spent} two hours {o:cleaning} the beach.\nЯ два часа убирал пляж."
    ],
    [
     "*waste* + время / деньги + ‑ing",
     "Don't {b:waste} time {o:worrying}.\nНе трать время на переживания."
    ],
    [
     "*lose* + время + ‑ing",
     "We {b:lost} an hour {o:looking} for the keys.\nМы потеряли час, пока искали ключи."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Recycle is important.",
    "good": "Recycling is important.",
    "why": "В начале предложения, как «что?», — форма *‑ing*."
   },
   {
    "bad": "I spent two hours to clean my room.",
    "good": "I spent two hours cleaning my room.",
    "why": "После spend + время — *‑ing*, без to."
   },
   {
    "bad": "Swimming are good for you.",
    "good": "Swimming is good for you.",
    "why": "‑ing в начале — как «оно»: *is*, а не are."
   }
  ],
  "remember": "{o:Swimming} {b:is} fun. После ‑ing в начале глагол — как для «оно»: {b:is}, {b:helps}, {b:makes}.",
  "note": "Сравни: I spent two hours *on* my project (на что?), но I spent two hours *doing* my project (делая что?).",
  "examples": [
   {
    "en": "Planting trees is a great way to help nature.",
    "ru": "Сажать деревья — отличный способ помочь природе."
   },
   {
    "en": "Living in a big city can be stressful.",
    "ru": "Жить в большом городе бывает непросто."
   },
   {
    "en": "We spent the whole weekend collecting litter.",
    "ru": "Мы все выходные собирали мусор."
   },
   {
    "en": "Don't waste money buying bottled water.",
    "ru": "Не трать деньги на воду в бутылках."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "В начале предложения как «что?» — *-ing*, и глагол после него — как для «оно» (is). После spend / waste / lose + время — *-ing*.",
   "items": [
    {
     "q": "___ plastic bottles is very easy.",
     "opts": [
      {
       "t": "Recycling",
       "ok": true,
       "why": "В начале как «что?» — -ing: *Recycling* plastic bottles is easy."
      },
      {
       "t": "Recycle",
       "why": "*Recycle* — «перерабатывай!», приказ. А нужно «перерабатывать — легко»: *Recycling*."
      },
      {
       "t": "Recycles",
       "why": "*Recycles* — «он перерабатывает». В начале как «что?» нужно *Recycling*."
      }
     ],
     "retry": {
      "q": "___ to music helps me relax.",
      "opts": [
       {
        "t": "Listening",
        "ok": true,
        "why": "В начале как «что?» — -ing: *Listening* to music helps me relax."
       },
       {
        "t": "Listen",
        "why": "*Listen* — «слушай!», приказ. Нужно *Listening*."
       },
       {
        "t": "Listens",
        "why": "*Listens* — «он слушает». В начале как «что?» нужно *Listening*."
       }
      ]
     }
    },
    {
     "q": "Swimming in the sea ___ fun.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "-ing в начале — как «оно»: Swimming *is* fun."
      },
      {
       "t": "are",
       "why": "Swimming — одно занятие, как «оно»: *is*."
      },
      {
       "t": "be",
       "why": "Нужна форма для «оно»: *is*."
      }
     ],
     "retry": {
      "q": "Reading comics ___ my favourite hobby.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "-ing в начале — как «оно»: Reading comics *is* my hobby. Comics — не главное слово."
       },
       {
        "t": "are",
        "why": "Главное слово — *Reading* (одно занятие), а не comics: *is*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Здесь «оно»: *is*."
       }
      ]
     }
    },
    {
     "q": "I spent the whole evening ___ my project.",
     "opts": [
      {
       "t": "finishing",
       "ok": true,
       "why": "*spend* + время + -ing: spent the evening *finishing*."
      },
      {
       "t": "to finish",
       "why": "После spend + время to не ставят: *finishing*."
      },
      {
       "t": "finish",
       "why": "После spend + время — форма -ing: *finishing*."
      }
     ],
     "retry": {
      "q": "She spent three hours ___ for the test.",
      "opts": [
       {
        "t": "revising",
        "ok": true,
        "why": "*spend* + время + -ing: spent three hours *revising*."
       },
       {
        "t": "to revise",
        "why": "После spend + время to не ставят: *revising*."
       },
       {
        "t": "revise",
        "why": "После spend + время — форма -ing: *revising*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол с -ing",
   "hint": "-ing — в начале предложения или после spend / waste / lose + время. Помни правописание: save – saving, protect – protecting.",
   "items": [
    {
     "q": "___ (save) energy is important for our planet.",
     "answers": [
      "Saving"
     ],
     "why": "В начале как «что?» — -ing. Немая -e уходит: *Saving*.",
     "wrong": [
      {
       "a": [
        "Save",
        "To save"
       ],
       "why": "В начале как «что?» — форма -ing: *Saving*."
      },
      {
       "a": [
        "Saveing"
       ],
       "why": "Немая -e уходит: save – *saving*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "___ (protect) endangered animals is everyone's job.",
      "answers": [
       "Protecting"
      ],
      "why": "В начале как «что?» — -ing: *Protecting*.",
      "wrong": [
       {
        "a": [
         "Protect",
         "To protect"
        ],
        "why": "В начале как «что?» — форма -ing: *Protecting*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    },
    {
     "q": "We wasted a lot of time ___ (wait) for the bus.",
     "answers": [
      "waiting"
     ],
     "why": "*waste* + время + -ing: wasted time *waiting*.",
     "wrong": [
      {
       "a": [
        "wait",
        "to wait",
        "waited"
       ],
       "why": "После waste + время — форма -ing: *waiting*."
      },
      {
       "a": [
        "waitting"
       ],
       "why": "t не удваивается после двух гласных: *waiting*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "Don't waste your money ___ (buy) things you don't need.",
      "answers": [
       "buying"
      ],
      "why": "*waste* + деньги + -ing: waste money *buying*.",
      "wrong": [
       {
        "a": [
         "buy",
         "to buy",
         "bought"
        ],
        "why": "После waste + деньги — форма -ing: *buying*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    },
    {
     "q": "Tom lost half an hour ___ (look) for his phone.",
     "answers": [
      "looking"
     ],
     "why": "*lose* + время + -ing: lost half an hour *looking*.",
     "wrong": [
      {
       "a": [
        "look",
        "to look",
        "looked"
       ],
       "why": "После lose + время — форма -ing: *looking*."
      }
     ],
     "other": "Одно слово на -ing.",
     "retry": {
      "q": "I lost a whole day ___ (fix) my computer.",
      "answers": [
       "fixing"
      ],
      "why": "*lose* + время + -ing: lost a day *fixing*.",
      "wrong": [
       {
        "a": [
         "fix",
         "to fix",
         "fixed"
        ],
        "why": "После lose + время — форма -ing: *fixing*."
       },
       {
        "a": [
         "fixxing"
        ],
        "why": "x не удваивается: *fixing*."
       }
      ],
      "other": "Одно слово на -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выходные с пользой",
   "hint": "spent / wasted / lost + время + *-ing*. В начале предложения как «что?» — тоже *-ing*.",
   "items": [
    {
     "names": [
      "Dan",
      "Mia"
     ],
     "scene": "Дэн спрашивает Мию, как она провела выходные.",
     "lines": [
      {
       "who": 0,
       "t": "How was your weekend, Mia?"
      },
      {
       "who": 1,
       "t": "Busy! I spent the whole Saturday ___ litter on the beach.",
       "opts": [
        {
         "t": "collecting",
         "ok": true,
         "why": "*spend* + время + -ing: spent Saturday *collecting*."
        },
        {
         "t": "to collect",
         "why": "После spend + время to не ставят: *collecting*."
        },
        {
         "t": "collect",
         "why": "После spend + время — форма -ing: *collecting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow. ___ a beach must be hard work.",
       "opts": [
        {
         "t": "Cleaning",
         "ok": true,
         "why": "В начале как «что?» — -ing: *Cleaning* a beach must be hard work."
        },
        {
         "t": "Clean",
         "why": "*Clean* — «убирай!», приказ. В начале как «что?» нужно *Cleaning*."
        },
        {
         "t": "Cleans",
         "why": "*Cleans* — «он убирает». Нужно *Cleaning*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It is, but ___ the beach clean again makes me happy.",
       "opts": [
        {
         "t": "seeing",
         "ok": true,
         "why": "«Видеть пляж снова чистым» — это «что?», -ing: *seeing* … makes me happy."
        },
        {
         "t": "see",
         "why": "Здесь «что меня радует?» — нужна форма -ing: *seeing*."
        },
        {
         "t": "sees",
         "why": "*sees* — «он видит». Нужно *seeing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good for you! I just wasted my weekend ___ computer games.",
       "opts": [
        {
         "t": "playing",
         "ok": true,
         "why": "*waste* + время + -ing: wasted my weekend *playing*."
        },
        {
         "t": "to play",
         "why": "После waste + время to не ставят: *playing*."
        },
        {
         "t": "play",
         "why": "После waste + время — форма -ing: *playing*."
        }
       ]
      }
     ],
     "why": "spent the day collecting, Cleaning the beach, seeing the beach, wasted my weekend playing — везде -ing.",
     "retry": {
      "names": [
       "Kate",
       "Tom"
      ],
      "scene": "Кейт и Том говорят о мусоре и переработке.",
      "lines": [
       {
        "who": 0,
        "t": "Yesterday we lost an hour ___ for a recycling bin in the park!",
        "opts": [
         {
          "t": "looking",
          "ok": true,
          "why": "*lose* + время + -ing: lost an hour *looking*."
         },
         {
          "t": "to look",
          "why": "После lose + время to не ставят: *looking*."
         },
         {
          "t": "look",
          "why": "После lose + время — форма -ing: *looking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Really? ___ is so important these days.",
        "opts": [
         {
          "t": "Recycling",
          "ok": true,
          "why": "В начале как «что?» — -ing: *Recycling* is important."
         },
         {
          "t": "Recycle",
          "why": "*Recycle* — «перерабатывай!», приказ. Нужно *Recycling*."
         },
         {
          "t": "Recycles",
          "why": "*Recycles* — «он перерабатывает». Нужно *Recycling*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My mum spends a lot of time ___ our rubbish.",
        "opts": [
         {
          "t": "sorting",
          "ok": true,
          "why": "*spend* + время + -ing: spends time *sorting*."
         },
         {
          "t": "to sort",
          "why": "После spend + время to не ставят: *sorting*."
         },
         {
          "t": "sort",
          "why": "После spend + время — форма -ing: *sorting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good for her! ___ rubbish properly helps a lot.",
        "opts": [
         {
          "t": "Sorting",
          "ok": true,
          "why": "В начале как «что?» — -ing: *Sorting* rubbish helps a lot."
         },
         {
          "t": "Sort",
          "why": "*Sort* — «сортируй!», приказ. Нужно *Sorting*."
         },
         {
          "t": "Sorts",
          "why": "*Sorts* — «он сортирует». Нужно *Sorting*."
         }
        ]
       }
      ],
      "why": "lost an hour looking, Recycling is, spends time sorting, Sorting rubbish helps — везде -ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Где здесь -ing? Разложи",
   "hint": "Если -ing стоит в начале и отвечает на «что?» — первый столбик. Если после spend / waste / lose + время или деньги — второй.",
   "items": [
    {
     "cols": [
      "-ing в начале (что?)",
      "После spend / waste / lose"
     ],
     "why": "Cycling, Saving, Planting — в начале как «что?». spent, wasted, lost + время + -ing — второй столбик.",
     "cards": [
      {
       "t": "Cycling to school is healthy.",
       "c": 0,
       "why": "*Cycling* — в начале, «что полезно?»."
      },
      {
       "t": "Saving water helps the planet.",
       "c": 0,
       "why": "*Saving* water — в начале, «что помогает?»."
      },
      {
       "t": "Planting trees makes cities greener.",
       "c": 0,
       "why": "*Planting* trees — в начале, «что делает города зеленее?»."
      },
      {
       "t": "I spent an hour cycling.",
       "c": 1,
       "why": "*spent an hour* + cycling."
      },
      {
       "t": "Don't waste time arguing.",
       "c": 1,
       "why": "*waste time* + arguing."
      },
      {
       "t": "We lost a day travelling.",
       "c": 1,
       "why": "*lost a day* + travelling."
      }
     ],
     "retry": {
      "cols": [
       "-ing в начале (что?)",
       "После spend / waste / lose"
      ],
      "why": "Walking, Recycling, Learning — в начале как «что?». spent, wasted, lost + время / деньги + -ing — второй столбик.",
      "cards": [
       {
        "t": "Walking is good for you.",
        "c": 0,
        "why": "*Walking* — в начале, «что полезно?»."
       },
       {
        "t": "Recycling paper saves trees.",
        "c": 0,
        "why": "*Recycling* paper — в начале, «что спасает деревья?»."
       },
       {
        "t": "Learning languages is fun.",
        "c": 0,
        "why": "*Learning* languages — в начале, «что весело?»."
       },
       {
        "t": "She spent all day painting.",
        "c": 1,
        "why": "*spent all day* + painting."
       },
       {
        "t": "He wasted his money buying sweets.",
        "c": 1,
        "why": "*wasted his money* + buying."
       },
       {
        "t": "They lost an hour queuing.",
        "c": 1,
        "why": "*lost an hour* + queuing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "В начале как «что?» — *-ing*, а глагол после него — *is* (как для «оно»). После spend / waste / lose + время — *-ing*.",
   "items": [
    {
     "s": "Recycle paper saves trees.",
     "bad": 0,
     "fix": [
      "Recycling"
     ],
     "why": "В начале как «что?» — -ing: *Recycling* paper saves trees.",
     "wrong": [
      {
       "a": [
        "Recycles",
        "To recycle"
       ],
       "why": "В начале как «что?» — форма -ing: *Recycling*."
      }
     ],
     "retry": {
      "s": "Protect animals is important.",
      "bad": 0,
      "fix": [
       "Protecting"
      ],
      "why": "В начале как «что?» — -ing: *Protecting* animals is important.",
      "wrong": [
       {
        "a": [
         "Protects",
         "To protect"
        ],
        "why": "В начале как «что?» — форма -ing: *Protecting*."
       }
      ]
     }
    },
    {
     "s": "I spent two hours do my homework.",
     "bad": 4,
     "fix": [
      "doing"
     ],
     "why": "*spend* + время + -ing: spent two hours *doing*.",
     "wrong": [
      {
       "a": [
        "did",
        "done",
        "to do"
       ],
       "why": "После spend + время — форма -ing: *doing*."
      }
     ],
     "retry": {
      "s": "We wasted an hour wait for the train.",
      "bad": 4,
      "fix": [
       "waiting"
      ],
      "why": "*waste* + время + -ing: wasted an hour *waiting*.",
      "wrong": [
       {
        "a": [
         "waited",
         "to wait"
        ],
        "why": "После waste + время — форма -ing: *waiting*."
       }
      ]
     }
    },
    {
     "s": "Swimming are my favourite sport.",
     "bad": 1,
     "fix": [
      "is"
     ],
     "why": "-ing в начале — как «оно»: Swimming *is*.",
     "wrong": [
      {
       "a": [
        "am",
        "be"
       ],
       "why": "Нужна форма для «оно»: *is*."
      }
     ],
     "retry": {
      "s": "Walking in the rain are fun.",
      "bad": 4,
      "fix": [
       "is"
      ],
      "why": "-ing в начале — как «оно»: Walking *is* fun. Rain — не главное слово.",
      "wrong": [
       {
        "a": [
         "am",
         "be"
        ],
        "why": "Нужна форма для «оно»: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Начни так, как сказано в задании. В начале — *-ing* + is. После spend / lose + время — *-ing*.",
   "items": [
    {
     "src": "It is important to save water.",
     "task": "Начни с *Saving…*",
     "answers": [
      "Saving water is important."
     ],
     "why": "-ing в начале как «что?»: *Saving water is important.*",
     "wrong": [
      {
       "a": [
        "Saving water are important."
       ],
       "why": "-ing в начале — как «оно»: *is*."
      },
      {
       "a": [
        "Saving water it is important."
       ],
       "why": "*it* не нужно: Saving water — и есть «что?»."
      }
     ],
     "other": "Saving water + is important.",
     "retry": {
      "src": "It is fun to learn languages.",
      "task": "Начни с *Learning…*",
      "answers": [
       "Learning languages is fun."
      ],
      "why": "-ing в начале как «что?»: *Learning languages is fun.*",
      "wrong": [
       {
        "a": [
         "Learning languages are fun."
        ],
        "why": "Главное слово — *Learning* (одно занятие): *is*."
       },
       {
        "a": [
         "Learning languages it is fun."
        ],
        "why": "*it* не нужно: Learning languages — и есть «что?»."
       }
      ],
      "other": "Learning languages + is fun."
     }
    },
    {
     "src": "I cleaned my room. It took me two hours.",
     "task": "Скажи одним предложением. Начни с *I spent two hours…*",
     "answers": [
      "I spent two hours cleaning my room."
     ],
     "why": "*spend* + время + -ing: *I spent two hours cleaning my room.*",
     "wrong": [
      {
       "a": [
        "I spent two hours to clean my room."
       ],
       "why": "После spend + время to не ставят: *cleaning*."
      },
      {
       "a": [
        "I spent two hours clean my room."
       ],
       "why": "После spend + время — форма -ing: *cleaning*."
      }
     ],
     "other": "I spent two hours + cleaning my room.",
     "retry": {
      "src": "We looked for the cat. We lost an hour.",
      "task": "Скажи одним предложением. Начни с *We lost an hour…*",
      "answers": [
       "We lost an hour looking for the cat."
      ],
      "why": "*lose* + время + -ing: *We lost an hour looking for the cat.*",
      "wrong": [
       {
        "a": [
         "We lost an hour to look for the cat."
        ],
        "why": "После lose + время to не ставят: *looking*."
       },
       {
        "a": [
         "We lost an hour look for the cat."
        ],
        "why": "После lose + время — форма -ing: *looking*."
       }
      ],
      "other": "We lost an hour + looking for the cat."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "-ing в начале + *is*; spend / waste / lose + время + *-ing* (без to).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "-ing может быть «что?» в начале (тогда is), и -ing ставим после spend / waste / lose + время.",
     "rows": [
      {
       "s": "Skateboarding is my favourite hobby.",
       "ok": true,
       "why": "Верно: -ing в начале + *is*.",
       "brief": "Да, -ing + is."
      },
      {
       "s": "Recycle is very important.",
       "ok": false,
       "why": "В начале как «что?» — -ing: *Recycling* is very important.",
       "brief": "Нужно: Recycling."
      },
      {
       "s": "I spent the afternoon reading.",
       "ok": true,
       "why": "Верно: spent + время + -ing.",
       "brief": "Да, spent + время + -ing."
      },
      {
       "s": "We wasted an hour to wait.",
       "ok": false,
       "why": "После waste + время — -ing: We wasted an hour *waiting*.",
       "brief": "Нужно: waiting."
      },
      {
       "s": "Planting trees are fun.",
       "ok": false,
       "why": "Главное слово — *Planting*: *is* fun.",
       "brief": "Нужно: is."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "-ing может быть «что?» в начале (тогда is), и -ing ставим после spend / waste / lose + время.",
      "rows": [
       {
        "s": "Dancing makes me happy.",
        "ok": true,
        "why": "Верно: -ing в начале + *makes* (как для «оно»).",
        "brief": "Да, -ing + makes."
       },
       {
        "s": "Save energy is easy.",
        "ok": false,
        "why": "В начале как «что?» — -ing: *Saving* energy is easy.",
        "brief": "Нужно: Saving."
       },
       {
        "s": "He lost a day fixing his bike.",
        "ok": true,
        "why": "Верно: lost + время + -ing.",
        "brief": "Да, lost + время + -ing."
       },
       {
        "s": "She spent two hours to tidy her room.",
        "ok": false,
        "why": "После spend + время — -ing: She spent two hours *tidying* her room.",
        "brief": "Нужно: tidying."
       },
       {
        "s": "Watching the news make me sad.",
        "ok": false,
        "why": "-ing в начале — как «оно»: Watching the news *makes* me sad.",
        "brief": "Нужно: makes."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "-ing в начале + *is*. После spend / waste + время — *-ing*, без to.",
   "items": [
    {
     "ru": "Перерабатывать мусор полезно для планеты.",
     "words": [
      "Recycling",
      "rubbish",
      "is",
      "good",
      "for",
      "the",
      "planet"
     ],
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "-ing в начале — как «оно»: *is*, а не are."
     },
     "answer": "Recycling rubbish is good for the planet.",
     "why": "-ing в начале как «что?»: *Recycling rubbish is* …",
     "wrong": [
      {
       "a": "Is recycling rubbish good for the planet",
       "why": "Это вопрос. А нужно утверждение: *Recycling rubbish is* …"
      }
     ],
     "other": "Начни с Recycling rubbish …",
     "retry": {
      "ru": "Сажать деревья — отличная идея.",
      "words": [
       "Planting",
       "trees",
       "is",
       "a",
       "great",
       "idea"
      ],
      "extra": [
       "are"
      ],
      "extraWhy": {
       "are": "-ing в начале — как «оно»: *is*, а не are."
      },
      "answer": "Planting trees is a great idea.",
      "why": "-ing в начале как «что?»: *Planting trees is* …",
      "wrong": [
       {
        "a": "Is planting trees a great idea",
        "why": "Это вопрос. А нужно утверждение: *Planting trees is* …"
       }
      ],
      "other": "Начни с Planting trees …"
     }
    },
    {
     "ru": "Я потратил весь день на уборку своей комнаты.",
     "words": [
      "I",
      "spent",
      "the",
      "whole",
      "day",
      "cleaning",
      "my",
      "room"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После spend + время to не ставят: *cleaning*."
     },
     "answer": "I spent the whole day cleaning my room.",
     "why": "*spend* + время + -ing: spent the whole day *cleaning*.",
     "wrong": [
      {
       "a": "I spent cleaning my room the whole day",
       "why": "Сначала время, потом -ing: spent *the whole day* cleaning."
      }
     ],
     "other": "Начни с I spent the whole day …",
     "retry": {
      "ru": "Не трать время на переживания из-за теста.",
      "words": [
       "Don't",
       "waste",
       "time",
       "worrying",
       "about",
       "the",
       "test"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После waste + время to не ставят: *worrying*."
      },
      "answer": "Don't waste time worrying about the test.",
      "why": "*waste* + время + -ing: waste time *worrying*.",
      "wrong": [
       {
        "a": "Don't waste worrying time about the test",
        "why": "Сначала время, потом -ing: waste *time* worrying."
       }
      ],
      "other": "Начни с Don't waste time …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди -ing в роли «что?»",
   "hint": "Нажимай на -ing в начале предложения, которое отвечает на вопрос «что?». -ing после is / are (сейчас делает) не отмечай.",
   "items": [
    {
     "task": "Нажми на все -ing формы, которые стоят в начале предложения и отвечают на вопрос «что?».",
     "text": "Recycling is not difficult. Saving energy helps too. My brother is learning about the environment. Planting trees is his favourite activity.",
     "ok": [
      0,
      4,
      15
     ],
     "notes": {
      "11": "*is learning* — «сейчас изучает» (Present Continuous), а не «что?» в начале."
     },
     "why": "Recycling, Saving, Planting — «что?» в начале предложения. is learning — «сейчас изучает», это другое.",
     "retry": {
      "task": "Нажми на все -ing формы, которые стоят в начале предложения и отвечают на вопрос «что?».",
      "text": "Walking to school is good for you. Cycling is even faster. My sister is cycling to school right now. Driving causes a lot of pollution.",
      "ok": [
       0,
       7,
       19
      ],
      "notes": {
       "14": "*is cycling* — «сейчас едет» (Present Continuous), а не «что?» в начале."
      },
      "why": "Walking, Cycling, Driving — «что?» в начале предложения. is cycling — «сейчас едет», это другое."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "-ing в начале + is; spend / waste / lose + время + -ing.",
   "items": [
    {
     "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
     "why": "В начале как «что?» — -ing: *Reading* books is fun.",
     "cards": [
      {
       "t": "Read books is fun.",
       "ok": true,
       "why": "Ошибка: в начале как «что?» нужно *Reading*."
      },
      {
       "t": "Reading is my hobby.",
       "why": "-ing в начале + is — всё верно."
      },
      {
       "t": "I spent an hour reading.",
       "why": "spent + время + -ing — всё верно."
      },
      {
       "t": "We wasted time talking.",
       "why": "wasted + время + -ing — всё верно."
      }
     ],
     "retry": {
      "q": "В трёх предложениях всё верно, а в одном — ошибка. Найди её.",
      "why": "После lose + время — -ing: She lost an hour *looking* for her bag.",
      "cards": [
       {
        "t": "She lost an hour to look for her bag.",
        "ok": true,
        "why": "Ошибка: после lose + время — *looking*, без to."
       },
       {
        "t": "Running is healthy.",
        "why": "-ing в начале + is — всё верно."
       },
       {
        "t": "Don't waste money buying junk food.",
        "why": "waste + деньги + -ing — всё верно."
       },
       {
        "t": "Dancing makes me happy.",
        "why": "-ing в начале + makes — всё верно."
       }
      ]
     }
    },
    {
     "q": "В трёх предложениях -ing стоит в начале как «что?», а в одном — нет. Какое лишнее?",
     "why": "Skiing, Shopping, Learning — «что?» в начале. В лишнем -ing стоит после spent all day.",
     "cards": [
      {
       "t": "I spent all day skiing.",
       "ok": true,
       "why": "Здесь -ing после *spent all day*, а не в начале. В остальных -ing — «что?» в начале."
      },
      {
       "t": "Skiing is exciting.",
       "why": "*Skiing* — в начале, «что?»."
      },
      {
       "t": "Shopping online saves time.",
       "why": "*Shopping* online — в начале, «что?»."
      },
      {
       "t": "Learning English is fun.",
       "why": "*Learning* English — в начале, «что?»."
      }
     ],
     "retry": {
      "q": "В трёх предложениях -ing стоит после spend / waste / lose, а в одном — нет. Какое лишнее?",
      "why": "wasted, spent, lost + время / деньги + -ing. В лишнем -ing — «что?» в начале.",
      "cards": [
       {
        "t": "Travelling is expensive.",
        "ok": true,
        "why": "Здесь *Travelling* — «что?» в начале. В остальных -ing после spend / waste / lose."
       },
       {
        "t": "We wasted an hour waiting.",
        "why": "*wasted an hour* + waiting."
       },
       {
        "t": "He spent all his money travelling.",
        "why": "*spent all his money* + travelling."
       },
       {
        "t": "I lost a day fixing my bike.",
        "why": "*lost a day* + fixing."
       }
      ]
     }
    }
   ]
  }
 ]
};
