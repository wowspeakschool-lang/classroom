/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reported-speech",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported Speech",
 "title": "Reported Speech: He said (that) he was busy — шаг назад, now → then",
 "memo": {
  "rule": "Пересказываем чужие слова: кавычки убираем, после *said* можно поставить *that*, а можно и не ставить. Время делает *шаг назад*, а слова времени и места меняются, ведь пересказываем мы позже и в другом месте.",
  "table": {
   "title": "Время — шаг назад",
   "head": [
    "Было",
    "Стало",
    "Пример"
   ],
   "rows": [
    [
     "{b:am / is / are}\n{b:work}",
     "{o:was / were}\n{o:worked}",
     "\"I {b:am} tired.\"\nShe said she {o:was} tired.\nОна сказала, что устала."
    ],
    [
     "{b:am working}",
     "{o:was working}",
     "\"I {b:am working}.\"\nHe said he {o:was working}.\nОн сказал, что работает."
    ],
    [
     "{b:have lost}",
     "{o:had lost}",
     "\"I {b:have lost} my phone.\"\nShe said she {o:had lost} her phone.\nОна сказала, что потеряла телефон."
    ],
    [
     "{b:bought}",
     "{o:had bought}\nили {o:bought}",
     "\"I {b:bought} a laptop.\"\nHe said he {o:had bought} a laptop.\nОн сказал, что купил ноутбук."
    ],
    [
     "{b:was playing}",
     "{o:had been playing}\nили {o:was playing}",
     "\"I {b:was playing}.\"\nHe said he {o:had been playing}.\nОн сказал, что играл."
    ],
    [
     "{b:will}",
     "{o:would}",
     "\"I {b:will} call you.\"\nShe said she {o:would} call me.\nОна сказала, что позвонит мне."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова времени и места",
    "head": [
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "{b:now}",
      "{o:then}"
     ],
     [
      "{b:today}",
      "{o:that day}"
     ],
     [
      "{b:yesterday}",
      "{o:the day before} / {o:the previous day}"
     ],
     [
      "{b:tomorrow}",
      "{o:the next day} / {o:the following day}"
     ],
     [
      "{b:this week}",
      "{o:that week}"
     ],
     [
      "{b:last week}",
      "{o:the week before} / {o:the previous week}"
     ],
     [
      "{b:next week}",
      "{o:the week after} / {o:the following week}"
     ],
     [
      "two days {b:ago}",
      "two days {o:before}"
     ],
     [
      "{b:here}",
      "{o:there}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Tom said he is tired.",
    "good": "Tom said he was tired.",
    "why": "После *said* — шаг назад: is → was."
   },
   {
    "bad": "She said she will help me.",
    "good": "She said she would help me.",
    "why": "will → *would*."
   },
   {
    "bad": "He said he had bought it two days ago.",
    "good": "He said he had bought it two days before.",
    "why": "ago → *before*."
   }
  ],
  "remember": "Пересказываем через *said* → время на шаг назад: is → {o:was}, has done → {o:had done}, will → {o:would}. Местоимения меняем по смыслу: \"I like {b:my} phone,\" Kate said. → Kate said {o:she} liked {o:her} phone.",
  "note": "*that* после said ставить не обязательно: He said (that) he was busy. Past Simple можно оставить как есть или сделать had + V3: He said he (had) bought a laptop.",
  "examples": [
   {
    "en": "\"I'm downloading a game,\" said Tom. → Tom said (that) he was downloading a game.",
    "ru": "Том сказал, что скачивает игру."
   },
   {
    "en": "\"I've broken the printer,\" said Dad. → Dad said he had broken the printer.",
    "ru": "Папа сказал, что сломал принтер."
   },
   {
    "en": "\"I'll fix it tomorrow,\" said Mum. → Mum said she would fix it the next day.",
    "ru": "Мама сказала, что починит его на следующий день."
   },
   {
    "en": "\"We moved here a year ago,\" said Anna. → Anna said they had moved there a year before.",
    "ru": "Анна сказала, что они переехали туда за год до этого."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Слова времени и места",
   "say": "Что станет с этими словами в пересказе?",
   "hint": "Пересказываем позже и в другом месте: «сейчас» превращается в «тогда», «здесь» — в «там».",
   "items": [
    {
     "pairs": [
      {
       "l": "now",
       "r": "then",
       "why": "now → *then* («тогда»)."
      },
      {
       "l": "yesterday",
       "r": "the day before",
       "why": "yesterday → *the day before* («накануне»)."
      },
      {
       "l": "tomorrow",
       "r": "the next day",
       "why": "tomorrow → *the next day* («на следующий день»)."
      },
      {
       "l": "here",
       "r": "there",
       "why": "here → *there* («там»)."
      },
      {
       "l": "two days ago",
       "r": "two days before",
       "why": "ago → *before* («до того»)."
      },
      {
       "l": "next week",
       "r": "the week after",
       "why": "next week → *the week after* («через неделю после того»)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "today",
        "r": "that day",
        "why": "today → *that day* («в тот день»)."
       },
       {
        "l": "last week",
        "r": "the week before",
        "why": "last week → *the week before* («за неделю до того»)."
       },
       {
        "l": "this week",
        "r": "that week",
        "why": "this week → *that week* («на той неделе»)."
       },
       {
        "l": "tomorrow",
        "r": "the following day",
        "why": "tomorrow → *the following day* («на следующий день»)."
       },
       {
        "l": "yesterday",
        "r": "the previous day",
        "why": "yesterday → *the previous day* («накануне»)."
       },
       {
        "l": "next week",
        "r": "the following week",
        "why": "next week → *the following week* («на следующей неделе после того»)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Шаг назад",
   "hint": "После *said* время делает шаг назад: am → was, am doing → was doing, have done → had done, will → would.",
   "items": [
    {
     "q": "\"I'm downloading a new game,\" said Tom. → Tom said he ___ a new game.",
     "opts": [
      {
       "t": "was downloading",
       "ok": true,
       "why": "am downloading → *was downloading*: Present Continuous делает шаг назад в Past Continuous."
      },
      {
       "t": "is downloading",
       "why": "После *said* время делает шаг назад: is downloading → *was downloading*."
      },
      {
       "t": "downloaded",
       "why": "*downloaded* — «скачал», а Том говорил «скачиваю» (процесс): *was downloading*."
      }
     ],
     "retry": {
      "q": "\"We're watching a film online,\" said the girls. → The girls said they ___ a film online.",
      "opts": [
       {
        "t": "were watching",
        "ok": true,
        "why": "are watching → *were watching*: шаг назад в Past Continuous."
       },
       {
        "t": "are watching",
        "why": "После *said* время делает шаг назад: are watching → *were watching*."
       },
       {
        "t": "watched",
        "why": "*watched* — «посмотрели», а девочки говорили «смотрим» (процесс): *were watching*."
       }
      ]
     }
    },
    {
     "q": "\"I've lost my phone,\" said Anna. → Anna said she ___ her phone.",
     "opts": [
      {
       "t": "had lost",
       "ok": true,
       "why": "have lost → *had lost*: Present Perfect делает шаг назад в Past Perfect."
      },
      {
       "t": "has lost",
       "why": "После *said* время делает шаг назад: has lost → *had lost*."
      },
      {
       "t": "have lost",
       "why": "Это форма из прямой речи, и к she не подходит. В пересказе — *had lost*."
      }
     ],
     "retry": {
      "q": "\"I've broken the printer,\" said Dad. → Dad said he ___ the printer.",
      "opts": [
       {
        "t": "had broken",
        "ok": true,
        "why": "have broken → *had broken*: шаг назад в Past Perfect."
       },
       {
        "t": "has broken",
        "why": "После *said* время делает шаг назад: has broken → *had broken*."
       },
       {
        "t": "have broken",
        "why": "Это форма из прямой речи, и к he не подходит. В пересказе — *had broken*."
       }
      ]
     }
    },
    {
     "q": "\"I'll fix your laptop,\" my brother said. → My brother said he ___ my laptop.",
     "opts": [
      {
       "t": "would fix",
       "ok": true,
       "why": "will → *would*."
      },
      {
       "t": "will fix",
       "why": "После *said* will делает шаг назад: *would* fix."
      },
      {
       "t": "fixes",
       "why": "Брат обещал на будущее («починю»). Будущее в пересказе — *would* fix."
      }
     ],
     "retry": {
      "q": "\"The new phone will be cheaper,\" the shop assistant said. → The shop assistant said the new phone ___ cheaper.",
      "opts": [
       {
        "t": "would be",
        "ok": true,
        "why": "will → *would*."
       },
       {
        "t": "will be",
        "why": "После *said* will делает шаг назад: *would* be."
       },
       {
        "t": "is",
        "why": "Продавец говорил о будущем («будет»). Будущее в пересказе — *would* be."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пересказ",
   "say": "Сокращения (she'd) не нужны — пиши полностью.",
   "hint": "am / is → was, like → liked, bought → had bought (или bought), was playing → had been playing (или was playing).",
   "items": [
    {
     "q": "\"I love this app,\" said Kate. → Kate said she ___ that app.",
     "answers": [
      "loved"
     ],
     "why": "love → *loved*: Present Simple делает шаг назад в Past Simple.",
     "wrong": [
      {
       "a": [
        "love",
        "loves"
       ],
       "why": "После *said* время делает шаг назад: love → *loved*."
      },
      {
       "a": [
        "had loved"
       ],
       "why": "had + V3 — шаг назад от *прошедшего* времени. Кейт говорила в настоящем (love) — значит, *loved*."
      }
     ],
     "other": "Present Simple → Past Simple.",
     "retry": {
      "q": "\"My laptop works perfectly,\" said Sam. → Sam said his laptop ___ perfectly.",
      "answers": [
       "worked"
      ],
      "why": "works → *worked*: Present Simple делает шаг назад в Past Simple.",
      "wrong": [
       {
        "a": [
         "work",
         "works"
        ],
        "why": "После *said* время делает шаг назад: works → *worked*."
       },
       {
        "a": [
         "had worked"
        ],
        "why": "had + V3 — шаг назад от *прошедшего* времени. Сэм говорил в настоящем (works) — значит, *worked*."
       }
      ],
      "other": "Present Simple → Past Simple."
     }
    },
    {
     "q": "\"I bought a smartwatch,\" said Mike. → Mike said he ___ a smartwatch.",
     "answers": [
      "had bought",
      "bought"
     ],
     "why": "bought → *had bought* (можно оставить и bought): Past Simple в пересказе становится Past Perfect или не меняется.",
     "wrong": [
      {
       "a": [
        "has bought",
        "have bought"
       ],
       "why": "Это Present Perfect. Шаг назад от прошедшего — *had bought*."
      },
      {
       "a": [
        "buys",
        "buy",
        "had buy",
        "had buyed"
       ],
       "why": "Нужна форма прошедшего: *had bought* (buy — bought — bought)."
      }
     ],
     "other": "Past Simple → Past Perfect (или без изменений).",
     "retry": {
      "q": "\"We visited the Science Museum,\" the students said. → The students said they ___ the Science Museum.",
      "answers": [
       "had visited",
       "visited"
      ],
      "why": "visited → *had visited* (можно оставить и visited): Past Simple в пересказе становится Past Perfect или не меняется.",
      "wrong": [
       {
        "a": [
         "have visited",
         "has visited"
        ],
        "why": "Это Present Perfect. Шаг назад от прошедшего — *had visited*."
       },
       {
        "a": [
         "visit",
         "visits"
        ],
        "why": "Ученики говорили о прошлом. В пересказе — *had visited*."
       }
      ],
      "other": "Past Simple → Past Perfect (или без изменений)."
     }
    },
    {
     "q": "\"I was playing a game online,\" said Ben. → Ben said he ___ a game online.",
     "answers": [
      "had been playing",
      "was playing"
     ],
     "why": "was playing → *had been playing* (можно оставить и was playing).",
     "wrong": [
      {
       "a": [
        "is playing",
        "has been playing"
       ],
       "why": "Бен говорил о прошлом. Шаг назад от was playing — *had been playing*."
      },
      {
       "a": [
        "had played",
        "played"
       ],
       "why": "Бен говорил о процессе («играл, был занят игрой») — нужно *had been playing*."
      }
     ],
     "other": "Past Continuous → Past Perfect Continuous (или без изменений).",
     "retry": {
      "q": "\"I was chatting with my friends,\" Jane said. → Jane said she ___ with her friends.",
      "answers": [
       "had been chatting",
       "was chatting"
      ],
      "why": "was chatting → *had been chatting* (можно оставить и was chatting).",
      "wrong": [
       {
        "a": [
         "is chatting",
         "has been chatting"
        ],
        "why": "Джейн говорила о прошлом. Шаг назад от was chatting — *had been chatting*."
       },
       {
        "a": [
         "had chatted",
         "chatted"
        ],
        "why": "Джейн говорила о процессе («переписывалась») — нужно *had been chatting*."
       }
      ],
      "other": "Past Continuous → Past Perfect Continuous (или без изменений)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что он тогда сказал?",
   "hint": "Это было месяц назад: время — шаг назад, ago → *before*, tomorrow → *the next day*, your → по смыслу.",
   "items": [
    {
     "names": [
      "Mia",
      "Leo"
     ],
     "scene": "Мия и Лео вспоминают, что месяц назад рассказывал их друг Макс о своём новом телефоне.",
     "lines": [
      {
       "who": 0,
       "t": "Do you remember what Max told us about his new phone last month?"
      },
      {
       "who": 1,
       "t": "Yes. He said he ___ it the day before.",
       "opts": [
        {
         "t": "had bought",
         "ok": true,
         "why": "Макс сказал «I *bought* it yesterday» → в пересказе *had bought* (шаг назад)."
        },
        {
         "t": "has bought",
         "why": "*has bought* — Present Perfect. Шаг назад от прошедшего — *had bought*."
        },
        {
         "t": "buys",
         "why": "Покупка уже была в прошлом. В пересказе — *had bought*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Right! And he said he was going to bring it to school ___.",
       "opts": [
        {
         "t": "the next day",
         "ok": true,
         "why": "Макс сказал «tomorrow», а мы пересказываем через месяц: tomorrow → *the next day*."
        },
        {
         "t": "tomorrow",
         "why": "Тот «завтра» давно прошёл. В пересказе tomorrow → *the next day*."
        },
        {
         "t": "the day before",
         "why": "*the day before* — «накануне», это замена для yesterday. Для tomorrow — *the next day*."
        }
       ]
      },
      {
       "who": 1,
       "t": "But then he dropped it in a puddle! He said he had dropped it two days ___.",
       "opts": [
        {
         "t": "before",
         "ok": true,
         "why": "В пересказе ago → *before*: «за два дня до того»."
        },
        {
         "t": "ago",
         "why": "*ago* считается от сегодняшнего дня. В пересказе — *before*."
        },
        {
         "t": "later",
         "why": "*later* — «позже». Он уронил телефон раньше — ago → *before*."
        }
       ]
      }
     ],
     "why": "Пересказ того, что было давно: время на шаг назад (bought → had bought), tomorrow → the next day, ago → before.",
     "retry": {
      "names": [
       "Sam",
       "Zoe"
      ],
      "scene": "Зоя пересказывает Сэму, что на прошлой неделе говорила их учительница информатики миссис Кларк.",
      "lines": [
       {
        "who": 0,
        "t": "What did Mrs Clark tell your group last week?"
       },
       {
        "who": 1,
        "t": "She said she ___ new computers for our classroom.",
        "opts": [
         {
          "t": "had ordered",
          "ok": true,
          "why": "Миссис Кларк сказала «I *have ordered*» → в пересказе *had ordered* (шаг назад)."
         },
         {
          "t": "has ordered",
          "why": "После *said* время делает шаг назад: has ordered → *had ordered*."
         },
         {
          "t": "orders",
          "why": "Заказ уже был сделан. В пересказе — *had ordered*."
         }
        ]
       },
       {
        "who": 0,
        "t": "When did she say they would arrive?"
       },
       {
        "who": 1,
        "t": "She said they would arrive ___.",
        "opts": [
         {
          "t": "the following week",
          "ok": true,
          "why": "Она сказала «next week», а пересказываем позже: next week → *the following week*."
         },
         {
          "t": "next week",
          "why": "«Следующая неделя» считалась от того дня. В пересказе — *the following week*."
         },
         {
          "t": "the week before",
          "why": "*the week before* — «за неделю до того», замена для last week. Для next week — *the following week*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Did she say anything about our robot project?"
       },
       {
        "who": 1,
        "t": "Yes! She said ___ project was the best in the class!",
        "opts": [
         {
          "t": "our",
          "ok": true,
          "why": "Учительница сказала нам «*Your* project…». Зоя пересказывает о себе и Сэме — *our* project."
         },
         {
          "t": "your",
          "why": "*your* — слово из прямой речи учительницы. Зоя говорит о своём с Сэмом проекте — *our*."
         },
         {
          "t": "her",
          "why": "*her* — «её», это был бы проект учительницы. А проект Зои и Сэма — *our*."
         }
        ]
       }
      ],
      "why": "Время на шаг назад (have ordered → had ordered), next week → the following week, местоимения — по смыслу: your → our."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "Перескажи так, как если бы это было давно. that после said — по желанию.",
   "hint": "Убери кавычки, время — шаг назад, местоимения — по смыслу, now → then, here → there, ago → before.",
   "items": [
    {
     "src": "\"I'm writing an email now,\" said Kate.",
     "task": "Начни так: Kate said …",
     "answers": [
      "Kate said she was writing an email then.",
      "Kate said she was writing an email at that moment.",
      "Kate said that she was writing an email then.",
      "Kate said that she was writing an email at that moment."
     ],
     "why": "am writing → *was writing*, I → *she*, now → *then*: Kate said (that) she was writing an email then.",
     "wrong": [
      {
       "a": [
        "Kate said she is writing an email then.",
        "Kate said she is writing an email now.",
        "Kate said that she is writing an email then.",
        "Kate said that she is writing an email now."
       ],
       "why": "После *said* время делает шаг назад: is writing → *was writing*."
      },
      {
       "a": [
        "Kate said she was writing an email now.",
        "Kate said that she was writing an email now."
       ],
       "why": "now в пересказе → *then*."
      },
      {
       "a": [
        "Kate said I was writing an email then.",
        "Kate said I am writing an email now.",
        "Kate said that I was writing an email then.",
        "Kate said that I am writing an email now."
       ],
       "why": "Кейт говорила о себе — в пересказе *she*."
      }
     ],
     "other": "Схема: Kate said (that) she was … then.",
     "retry": {
      "src": "\"I'm charging my phone now,\" said Max.",
      "task": "Начни так: Max said …",
      "answers": [
       "Max said he was charging his phone then.",
       "Max said he was charging his phone at that moment.",
       "Max said that he was charging his phone then.",
       "Max said that he was charging his phone at that moment."
      ],
      "why": "am charging → *was charging*, I / my → *he / his*, now → *then*.",
      "wrong": [
       {
        "a": [
         "Max said he is charging his phone then.",
         "Max said he is charging his phone now.",
         "Max said that he is charging his phone then.",
         "Max said that he is charging his phone now."
        ],
        "why": "После *said* время делает шаг назад: is charging → *was charging*."
       },
       {
        "a": [
         "Max said he was charging his phone now.",
         "Max said that he was charging his phone now."
        ],
        "why": "now в пересказе → *then*."
       },
       {
        "a": [
         "Max said he was charging my phone then.",
         "Max said I was charging my phone then.",
         "Max said that he was charging my phone then.",
         "Max said that I was charging my phone then."
        ],
        "why": "Макс говорил о себе и своём телефоне — в пересказе *he* и *his*."
       }
      ],
      "other": "Схема: Max said (that) he was … then."
     }
    },
    {
     "src": "\"We moved here two years ago,\" said Tom.",
     "task": "Начни так: Tom said …",
     "answers": [
      "Tom said they had moved there two years before.",
      "Tom said they moved there two years before.",
      "Tom said that they had moved there two years before.",
      "Tom said that they moved there two years before."
     ],
     "why": "moved → *had moved* (или moved), we → *they*, here → *there*, ago → *before*.",
     "wrong": [
      {
       "a": [
        "Tom said they had moved there two years ago.",
        "Tom said they moved there two years ago.",
        "Tom said that they had moved there two years ago.",
        "Tom said that they moved there two years ago."
       ],
       "why": "ago в пересказе → *before*."
      },
      {
       "a": [
        "Tom said they had moved here two years before.",
        "Tom said they moved here two years before.",
        "Tom said they had moved here two years ago.",
        "Tom said that they had moved here two years before.",
        "Tom said that they moved here two years before.",
        "Tom said that they had moved here two years ago."
       ],
       "why": "here в пересказе → *there*."
      },
      {
       "a": [
        "Tom said we had moved there two years before.",
        "Tom said we moved there two years before.",
        "Tom said that we had moved there two years before.",
        "Tom said that we moved there two years before."
       ],
       "why": "Том говорил о своей семье — в пересказе *they*."
      }
     ],
     "other": "Схема: Tom said (that) they had moved there … before.",
     "retry": {
      "src": "\"I came here a week ago,\" said Lily.",
      "task": "Начни так: Lily said …",
      "answers": [
       "Lily said she had come there a week before.",
       "Lily said she came there a week before.",
       "Lily said that she had come there a week before.",
       "Lily said that she came there a week before."
      ],
      "why": "came → *had come* (или came), I → *she*, here → *there*, ago → *before*.",
      "wrong": [
       {
        "a": [
         "Lily said she had come there a week ago.",
         "Lily said she came there a week ago.",
         "Lily said that she had come there a week ago.",
         "Lily said that she came there a week ago."
        ],
        "why": "ago в пересказе → *before*."
       },
       {
        "a": [
         "Lily said she had come here a week before.",
         "Lily said she came here a week before.",
         "Lily said she had come here a week ago.",
         "Lily said that she had come here a week before.",
         "Lily said that she came here a week before.",
         "Lily said that she had come here a week ago."
        ],
        "why": "here в пересказе → *there*."
       },
       {
        "a": [
         "Lily said she had came there a week before.",
         "Lily said that she had came there a week before."
        ],
        "why": "После *had* — третья форма: come — came — *come*."
       }
      ],
      "other": "Схема: Lily said (that) she had come there … before."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что забыли поменять?",
   "hint": "Ищи глаголы в настоящем (is, has, will) и слова ago, tomorrow, next week — в пересказе их меняют.",
   "items": [
    {
     "task": "Ника пересказывает разговор, который был месяц назад. Нажми на все слова, которые она забыла поменять.",
     "text": "Jack said he has bought a new laptop two days ago. He said it is very fast. He said he would bring it to school tomorrow.",
     "ok": [
      3,
      10,
      14,
      25
     ],
     "notes": {
      "3": "has bought → *had bought*: после said время делает шаг назад.",
      "10": "ago → *before*.",
      "14": "is → *was*.",
      "20": "*would* уже поменяли (will → would) — здесь всё верно.",
      "25": "tomorrow → *the next day*: тот «завтра» давно прошёл."
     },
     "why": "В пересказе: has bought → had bought, is → was, will → would, ago → before, tomorrow → the next day.",
     "retry": {
      "task": "Ника пересказывает разговор, который был месяц назад. Нажми на все слова, которые она забыла поменять.",
      "text": "Emma said she is learning to make websites. She said she had started a month before. She said she will show us her first website next week.",
      "ok": [
       3,
       19,
       25
      ],
      "notes": {
       "3": "is learning → *was learning*: после said время делает шаг назад.",
       "11": "*had started* уже поменяли (started → had started) — верно.",
       "15": "*before* уже поменяли (ago → before) — верно.",
       "19": "will → *would*.",
       "25": "next week → *the following week*."
      },
      "why": "В пересказе: is learning → was learning, will → would, next week → the following week, ago → before."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Во что превратится?",
   "say": "Подумай, какой станет форма глагола в пересказе через said.",
   "hint": "am / is / are и обычный глагол → Past Simple; have / has + V3 → had + V3; will → would.",
   "items": [
    {
     "cols": [
      "was / were / -ed",
      "had + V3",
      "would"
     ],
     "cards": [
      {
       "t": "\"I am tired.\"",
       "c": 0,
       "why": "am → *was*: She said she was tired."
      },
      {
       "t": "\"I have finished.\"",
       "c": 1,
       "why": "have finished → *had finished*."
      },
      {
       "t": "\"I will help you.\"",
       "c": 2,
       "why": "will → *would*: He said he would help me."
      },
      {
       "t": "\"I like this game.\"",
       "c": 0,
       "why": "like → *liked*."
      },
      {
       "t": "\"She has left.\"",
       "c": 1,
       "why": "has left → *had left*."
      },
      {
       "t": "\"We won't be late.\"",
       "c": 2,
       "why": "won't → *wouldn't*."
      }
     ],
     "why": "Present Simple → Past Simple, Present Perfect → Past Perfect, will → would.",
     "retry": {
      "cols": [
       "was / were / -ed",
       "had + V3",
       "would"
      ],
      "cards": [
       {
        "t": "\"I'm hungry.\"",
        "c": 0,
        "why": "am → *was*: He said he was hungry."
       },
       {
        "t": "\"I've lost my keys.\"",
        "c": 1,
        "why": "have lost → *had lost*."
       },
       {
        "t": "\"It will rain.\"",
        "c": 2,
        "why": "will → *would*: She said it would rain."
       },
       {
        "t": "\"I know the answer.\"",
        "c": 0,
        "why": "know → *knew*."
       },
       {
        "t": "\"He has called twice.\"",
        "c": 1,
        "why": "has called → *had called*."
       },
       {
        "t": "\"I'll be back soon.\"",
        "c": 2,
        "why": "will → *would*: He said he would be back soon."
       }
      ],
      "why": "Present Simple → Past Simple, Present Perfect → Past Perfect, will → would."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "Проверь время после said и слова времени (ago → before).",
   "items": [
    {
     "s": "Tom said that he is tired after the long journey.",
     "bad": 4,
     "fix": [
      "was"
     ],
     "why": "После *said* время делает шаг назад: is → *was*.",
     "wrong": [
      {
       "a": [
        "had been"
       ],
       "why": "Том говорил «I *am* tired» (сейчас). Шаг назад от am — *was*."
      }
     ],
     "pick": {
      "2": "*that* после said можно ставить, можно опускать — здесь ошибки нет."
     },
     "retry": {
      "s": "Lucy said she likes her new headphones.",
      "bad": 3,
      "fix": [
       "liked"
      ],
      "why": "После *said* время делает шаг назад: likes → *liked*.",
      "wrong": [
       {
        "a": [
         "like"
        ],
        "why": "Нужен шаг назад: *liked*."
       },
       {
        "a": [
         "had liked"
        ],
        "why": "Люси говорила в настоящем (I like). Шаг назад — *liked*."
       }
      ],
      "pick": {
       "4": "*her* — верно: Люси говорила «my headphones», в пересказе — her."
      }
     }
    },
    {
     "s": "Mark said he had sent the email two hours ago.",
     "bad": 9,
     "fix": [
      "before"
     ],
     "why": "В пересказе ago → *before*.",
     "wrong": [
      {
       "a": [
        "later"
       ],
       "why": "*later* — «позже». Нужно «за два часа до того» — *before*."
      }
     ],
     "pick": {
      "3": "*had sent* — верно: шаг назад от sent."
     },
     "retry": {
      "s": "Anna said she had visited that website a week ago.",
      "bad": 9,
      "fix": [
       "before"
      ],
      "why": "В пересказе ago → *before*.",
      "wrong": [
       {
        "a": [
         "later"
        ],
        "why": "*later* — «позже». Нужно «за неделю до того» — *before*."
       }
      ],
      "pick": {
       "3": "*had visited* — верно: шаг назад от visited."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "Проверь три вещи: время (шаг назад), местоимения (I → she / he) и слова времени (today → that day).",
   "items": [
    {
     "q": "*Kate* (неделю назад): «I've just bought a new phone. I'm going to download some apps today.» Верно ли пересказали её слова?",
     "rows": [
      {
       "s": "Kate said she had just bought a new phone.",
       "ok": true,
       "why": "have bought → *had bought*, I → *she*. Всё верно.",
       "brief": "Верно: had bought."
      },
      {
       "s": "Kate said she has just bought a new phone.",
       "ok": false,
       "why": "После said время делает шаг назад: has bought → *had bought*.",
       "brief": "Нужно had bought."
      },
      {
       "s": "Kate said that she was going to download some apps that day.",
       "ok": true,
       "why": "am going → *was going*, today → *that day*. Верно.",
       "brief": "Верно: was going, that day."
      },
      {
       "s": "Kate said she was going to download some apps today.",
       "ok": false,
       "why": "today в пересказе → *that day*: тот день уже прошёл.",
       "brief": "Нужно that day."
      },
      {
       "s": "Kate said I had just bought a new phone.",
       "ok": false,
       "why": "Кейт говорила о себе — в пересказе *she*, а не I.",
       "brief": "Нужно she."
      }
     ],
     "why": "Шаг назад во времени, местоимения по смыслу, today → that day.",
     "retry": {
      "q": "*Ben* (неделю назад): «I'm working on my robot now. I finished the arms yesterday.» Верно ли пересказали его слова?",
      "rows": [
       {
        "s": "Ben said he was working on his robot then.",
        "ok": true,
        "why": "am working → *was working*, my → *his*, now → *then*. Верно.",
        "brief": "Верно: was working, then."
       },
       {
        "s": "Ben said he is working on his robot then.",
        "ok": false,
        "why": "После said время делает шаг назад: is working → *was working*.",
        "brief": "Нужно was working."
       },
       {
        "s": "Ben said he had finished the arms the day before.",
        "ok": true,
        "why": "finished → *had finished*, yesterday → *the day before*. Верно.",
        "brief": "Верно: the day before."
       },
       {
        "s": "Ben said he had finished the arms yesterday.",
        "ok": false,
        "why": "yesterday в пересказе → *the day before*.",
        "brief": "Нужно the day before."
       },
       {
        "s": "Ben said he was working on my robot then.",
        "ok": false,
        "why": "Бен говорил о своём роботе — в пересказе *his* robot.",
        "brief": "Нужно his."
       }
      ],
      "why": "Шаг назад во времени, местоимения по смыслу, now → then, yesterday → the day before."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + said + кто + глагол на шаг назад + остальное.",
   "items": [
    {
     "ru": "Ник сказал, что его компьютер завис.",
     "words": [
      "nick",
      "said",
      "his",
      "computer",
      "had",
      "crashed"
     ],
     "extra": [
      "has"
     ],
     "answer": "Nick said his computer had crashed.",
     "why": "Ник сказал «My computer *has crashed*» → в пересказе *had crashed*.",
     "extraWhy": {
      "has": "*has* — из прямой речи. После said — шаг назад: *had* crashed."
     },
     "other": "Схема: Nick said + his computer + had crashed.",
     "retry": {
      "ru": "Эмма сказала, что потеряла наушники.",
      "words": [
       "emma",
       "said",
       "she",
       "had",
       "lost",
       "her",
       "headphones"
      ],
      "extra": [
       "has"
      ],
      "answer": "Emma said she had lost her headphones.",
      "why": "Эмма сказала «I've *lost* my headphones» → в пересказе *had lost*.",
      "extraWhy": {
       "has": "*has* — из прямой речи. После said — шаг назад: *had* lost."
      },
      "other": "Схема: Emma said + she had lost + her headphones."
     }
    },
    {
     "ru": "Папа сказал, что починит принтер на следующий день.",
     "words": [
      "dad",
      "said",
      "he",
      "would",
      "fix",
      "the",
      "printer",
      "the",
      "next",
      "day"
     ],
     "extra": [
      "will"
     ],
     "answer": "Dad said he would fix the printer the next day.",
     "why": "Папа сказал «I'*ll* fix it tomorrow» → *would* fix, tomorrow → *the next day*.",
     "extraWhy": {
      "will": "После said will делает шаг назад: *would*."
     },
     "other": "Схема: Dad said + he would fix the printer + the next day.",
     "retry": {
      "ru": "Учительница сказала, что тест будет на следующей неделе.",
      "words": [
       "the",
       "teacher",
       "said",
       "the",
       "test",
       "would",
       "be",
       "the",
       "following",
       "week"
      ],
      "extra": [
       "will"
      ],
      "answer": "The teacher said the test would be the following week.",
      "why": "Учительница сказала «The test *will* be next week» → *would* be, next week → *the following week*.",
      "extraWhy": {
       "will": "После said will делает шаг назад: *would*."
      },
      "other": "Схема: The teacher said + the test would be + the following week."
     }
    }
   ]
  }
 ]
};
