/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditionals-type-2-were",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I were…, If I were you, I'd…",
 "memo": {
  "rule": "Во 2-м типе с глаголом *be* после if для *I, he, she, it* можно сказать {b:were} или {b:was}: {b:were} — правильнее и официальнее, {b:was} — в разговоре. С *you, we, they* — только {b:were}. А совет «на твоём месте я бы…» — всегда *If I {b:were} you*.",
  "table": {
   "head": [
    "Кто",
    "Пример"
   ],
   "rows": [
    [
     "*I, he, she, it*\n{b:were} / was",
     "If it {b:were} (was) warmer, we'd swim.\nЕсли бы было теплее, мы бы искупались."
    ],
    [
     "*you, we, they*\nтолько {b:were}",
     "If they {b:were} here, they'd help.\nЕсли бы они были здесь, они бы помогли."
    ]
   ]
  },
  "tables": [
   {
    "title": "Совет: «На твоём месте я бы…»",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:сделай}",
      "If I {b:were} you, I{p:'d} call 999.\nНа твоём месте я бы позвонил по номеру 999."
     ],
     [
      "{r:не делай}",
      "If I {b:were} you, I {p:wouldn't} swim here.\nНа твоём месте я бы здесь не купался."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I was you, I'd see a doctor.",
    "good": "If I were you, I'd see a doctor.",
    "why": "В совете — только *were*."
   },
   {
    "bad": "If they was here, they'd help us.",
    "good": "If they were here, they'd help us.",
    "why": "you / we / they — только *were*."
   },
   {
    "bad": "If I were you, I will call the police.",
    "good": "If I were you, I would call the police.",
    "why": "Во второй части — *would* ('d)."
   }
  ],
  "remember": "*If I {b:were} you* — готовая формула совета. После неё: {p:I'd} (I would) / {p:I wouldn't} + V.",
  "note": "В заданиях с I, he, she, it засчитываем и were, и was. В формуле совета и с you, we, they — только were.",
  "examples": [
   {
    "en": "If I were you, I'd wear a helmet.",
    "ru": "На твоём месте я бы надел шлем."
   },
   {
    "en": "If my brother were here, he would know what to do.",
    "ru": "Если бы мой брат был здесь, он бы знал, что делать."
   },
   {
    "en": "If it was sunny, we could go to the beach.",
    "ru": "Если бы было солнечно, мы могли бы пойти на пляж. (разговорный вариант)"
   },
   {
    "en": "If I were you, I wouldn't walk home alone.",
    "ru": "На твоём месте я бы не шёл домой один."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Во 2-м типе после if — were (с I, he, she, it можно и was). В совете — только If I were you. Во второй части — would / 'd.",
   "items": [
    {
     "q": "It's a dangerous road. If I ___ you, I'd wear a helmet.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "Совет «на твоём месте» — готовая формула *If I were you*."
      },
      {
       "t": "was",
       "why": "С I обычно можно was, но в формуле совета — только *If I were you*."
      },
      {
       "t": "am",
       "why": "*am* — настоящее. «На твоём месте я бы…» — *If I were you*."
      }
     ],
     "retry": {
      "q": "The water is very cold. If I ___ you, I wouldn't swim there.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "Совет «на твоём месте» — готовая формула *If I were you*."
       },
       {
        "t": "was",
        "why": "С I обычно можно was, но в формуле совета — только *If I were you*."
       },
       {
        "t": "am",
        "why": "*am* — настоящее. «На твоём месте я бы…» — *If I were you*."
       }
      ]
     }
    },
    {
     "q": "If my brother ___ here, he would know what to do.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "2-й тип: «если бы был» → *were* (с he в разговоре можно и was)."
      },
      {
       "t": "is",
       "why": "*is* — настоящее, так строят 1-й тип. Брата здесь нет, мы представляем: *were*."
      },
      {
       "t": "would be",
       "why": "would в часть с if не ставим: *were*."
      }
     ],
     "retry": {
      "q": "If it ___ warmer, we could go swimming.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "2-й тип: «если бы было теплее» → *were* (с it в разговоре можно и was)."
       },
       {
        "t": "is",
        "why": "*is* — настоящее, так строят 1-й тип. Сейчас не тепло, мы представляем: *were*."
       },
       {
        "t": "would be",
        "why": "would в часть с if не ставим: *were*."
       }
      ]
     }
    },
    {
     "q": "If we ___ on holiday now, we'd be on the beach.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "we — только *were*: «если бы мы были в отпуске»."
      },
      {
       "t": "was",
       "why": "was бывает только с I, he, she, it. С we — только *were*."
      },
      {
       "t": "are",
       "why": "*are* — настоящее. Мы не в отпуске, представляем: *were*."
      }
     ],
     "retry": {
      "q": "If they ___ more careful, they wouldn't have so many accidents.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "they — только *were*: «если бы они были осторожнее»."
       },
       {
        "t": "was",
        "why": "was бывает только с I, he, she, it. С they — только *were*."
       },
       {
        "t": "are",
        "why": "*are* — настоящее. Они не осторожны, представляем: *were*."
       }
      ]
     }
    },
    {
     "q": "You look really ill. If I were you, I ___ to the doctor.",
     "opts": [
      {
       "t": "would go",
       "ok": true,
       "why": "После *If I were you* — *would* + V: «я бы сходил»."
      },
      {
       "t": "will go",
       "why": "*will* — для реального будущего. В совете «я бы» — *would go*."
      },
      {
       "t": "went",
       "why": "*went* — прошедшее. В совете «я бы сходил» — *would go*."
      }
     ],
     "retry": {
      "q": "That ladder is broken. If I were you, I ___ it.",
      "opts": [
       {
        "t": "wouldn't climb",
        "ok": true,
        "why": "После *If I were you* — *wouldn't* + V: «я бы не лез»."
       },
       {
        "t": "won't climb",
        "why": "*won't* — для реального будущего. В совете «я бы не» — *wouldn't climb*."
       },
       {
        "t": "didn't climb",
        "why": "*didn't climb* — прошедшее. В совете «я бы не полез» — *wouldn't climb*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Проблема и совет",
   "say": "Друг рассказывает о проблеме. Подбери подходящий совет.",
   "hint": "If I were you, I'd… — «на твоём месте я бы…»; I wouldn't… — «я бы не…». Подбери по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "I've left my bag on the bus.",
       "r": "If I were you, I'd call the bus company.",
       "why": "Забыл сумку в автобусе — позвонить в автобусную компанию."
      },
      {
       "l": "I feel dizzy.",
       "r": "If I were you, I'd sit down for a minute.",
       "why": "Кружится голова — присесть на минутку."
      },
      {
       "l": "A stranger keeps calling me.",
       "r": "If I were you, I wouldn't answer the phone.",
       "why": "Звонит незнакомец — не отвечать на звонок."
      },
      {
       "l": "There's smoke coming from the kitchen!",
       "r": "If I were you, I'd call the fire brigade.",
       "why": "Дым из кухни — вызвать пожарных."
      },
      {
       "l": "I'm scared of the dark.",
       "r": "If I were you, I'd keep a torch by the bed.",
       "why": "Страшно в темноте — держать фонарик у кровати."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I've cut my finger.",
        "r": "If I were you, I'd put a plaster on it.",
        "why": "Порезал палец — наклеить пластырь."
       },
       {
        "l": "My bike lights don't work.",
        "r": "If I were you, I wouldn't ride in the dark.",
        "why": "Не работают фары — не ездить в темноте."
       },
       {
        "l": "Someone is following me.",
        "r": "If I were you, I'd go into a shop and ask for help.",
        "why": "Кто-то идёт следом — зайти в магазин и попросить помощи."
       },
       {
        "l": "There's a huge spider in my room!",
        "r": "If I were you, I'd ask Dad to take it outside.",
        "why": "Паук в комнате — попросить папу вынести его."
       },
       {
        "l": "The ice on the lake looks thin.",
        "r": "If I were you, I wouldn't walk on it.",
        "why": "Тонкий лёд — не ходить по нему."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Где подходят и were, и was, засчитаем оба. Сокращения (wouldn't, 'd) тоже.",
   "hint": "be после if во 2-м типе: I / he / she / it — were или was; you / we / they — were; в совете — If I were you. Во второй части — would / wouldn't + V.",
   "items": [
    {
     "q": "If Dad ___ (be) at home, he would fix the lock.",
     "answers": [
      "were",
      "was"
     ],
     "why": "2-й тип с he: *were* (правильнее) или *was* (разговорный) — засчитываем оба.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is* — настоящее (1-й тип). Папы дома нет, мы представляем: *were / was*."
      },
      {
       "a": [
        "would be"
       ],
       "why": "would в часть с if не ставим: *were / was*."
      },
      {
       "a": [
        "be",
        "been"
       ],
       "why": "Нужна прошедшая форма be: *were* (или was)."
      }
     ],
     "other": "После if — were (с he можно was).",
     "retry": {
      "q": "If the river ___ (be) less deep, we could walk across it.",
      "answers": [
       "were",
       "was"
      ],
      "why": "2-й тип с it (the river): *were* (правильнее) или *was* (разговорный) — засчитываем оба.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — настоящее (1-й тип). Река глубокая, мы представляем: *were / was*."
       },
       {
        "a": [
         "would be"
        ],
        "why": "would в часть с if не ставим: *were / was*."
       },
       {
        "a": [
         "be",
         "been"
        ],
        "why": "Нужна прошедшая форма be: *were* (или was)."
       }
      ],
      "other": "После if — were (с it можно was)."
     }
    },
    {
     "q": "If you ___ (be) more careful, you wouldn't fall off your bike so often.",
     "answers": [
      "were"
     ],
     "why": "you — только *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "was бывает только с I, he, she, it. С you — только *were*."
      },
      {
       "a": [
        "are"
       ],
       "why": "*are* — настоящее (1-й тип). Здесь «если бы ты был»: *were*."
      },
      {
       "a": [
        "would be"
       ],
       "why": "would в часть с if не ставим: *were*."
      }
     ],
     "other": "you — were.",
     "retry": {
      "q": "If my friends ___ (be) here, they would help me.",
      "answers": [
       "were"
      ],
      "why": "they (my friends) — только *were*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "was бывает только с I, he, she, it. С they — только *were*."
       },
       {
        "a": [
         "are"
        ],
        "why": "*are* — настоящее (1-й тип). Здесь «если бы были»: *were*."
       },
       {
        "a": [
         "would be"
        ],
        "why": "would в часть с if не ставим: *were*."
       }
      ],
      "other": "they — were."
     }
    },
    {
     "q": "Somebody's at the door? If I ___ (be) you, I wouldn't open it to strangers.",
     "answers": [
      "were"
     ],
     "why": "Совет «на твоём месте» — *If I were you*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "С I обычно можно was, но в формуле совета — только *were*."
      },
      {
       "a": [
        "am"
       ],
       "why": "*am* — настоящее. Формула совета: *If I were you*."
      }
     ],
     "other": "If I were you — только were.",
     "retry": {
      "q": "You've lost your bus pass? If I ___ (be) you, I'd ask at the ticket office.",
      "answers": [
       "were"
      ],
      "why": "Совет «на твоём месте» — *If I were you*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С I обычно можно was, но в формуле совета — только *were*."
       },
       {
        "a": [
         "am"
        ],
        "why": "*am* — настоящее. Формула совета: *If I were you*."
       }
      ],
      "other": "If I were you — только were."
     }
    },
    {
     "q": "There's a storm coming. If I were you, I ___ (not/go) out tonight.",
     "answers": [
      "wouldn't go",
      "would not go"
     ],
     "why": "После *If I were you* — *wouldn't* + V: «я бы не выходил».",
     "wrong": [
      {
       "a": [
        "won't go",
        "will not go"
       ],
       "why": "*won't* — для реального будущего. В совете «я бы не» — *wouldn't go*."
      },
      {
       "a": [
        "didn't go",
        "did not go",
        "wasn't go",
        "was not go",
        "weren't go",
        "were not go"
       ],
       "why": "Во второй части — *wouldn't* + V: *wouldn't go*."
      },
      {
       "a": [
        "wouldn't went",
        "would not went",
        "wouldn't going",
        "would not going"
       ],
       "why": "После wouldn't — начальная форма: *go*."
      }
     ],
     "other": "Совет: I wouldn't + V.",
     "retry": {
      "q": "The path is very long. If I were you, I ___ (take) a first aid kit.",
      "answers": [
       "would take",
       "'d take"
      ],
      "why": "После *If I were you* — *would* + V: «я бы взял».",
      "wrong": [
       {
        "a": [
         "will take"
        ],
        "why": "*will* — для реального будущего. В совете «я бы» — *would take*."
       },
       {
        "a": [
         "took",
         "take",
         "taken"
        ],
        "why": "Во второй части — *would* + V: *would take*."
       },
       {
        "a": [
         "would took",
         "would taking"
        ],
        "why": "После would — начальная форма: *take*."
       }
      ],
      "other": "Совет: I would ('d) + V."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Совет подруги",
   "hint": "Совет — If I were you, I'd / I wouldn't… С you — только were; с it — were или was.",
   "items": [
    {
     "names": [
      "Ryan",
      "Liz"
     ],
     "scene": "Райан порезал палец, пока готовил ужин. Его подруга Лиз даёт советы.",
     "lines": [
      {
       "who": 0,
       "t": "Ouch! I've cut my finger!"
      },
      {
       "who": 1,
       "t": "Let me see. If I ___ you, I'd wash it under cold water.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Формула совета — *If I were you*."
        },
        {
         "t": "was",
         "why": "В формуле совета — только *were*."
        },
        {
         "t": "am",
         "why": "*am* — настоящее. Совет: *If I were you*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. It's bleeding a lot. Should I go to hospital?"
      },
      {
       "who": 1,
       "t": "No, it's only a small cut. If it ___ a deep cut, I'd say yes.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Порез неглубокий, мы представляем: *If it were* (в разговоре можно и was)."
        },
        {
         "t": "is",
         "why": "*is* — для реальной ситуации. Порез маленький, Лиз представляет: *were*."
        },
        {
         "t": "would be",
         "why": "would в часть с if не ставим: *were*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And if I were you, I ___ a plaster on it.",
       "opts": [
        {
         "t": "would put",
         "ok": true,
         "why": "После *If I were you* — *would* + V: «я бы наклеила»."
        },
        {
         "t": "will put",
         "why": "*will* — для реального будущего. В совете — *would put*."
        },
        {
         "t": "putting",
         "why": "Во второй части нужно *would* + V: *would put*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks, Liz. If you ___ here, I wouldn't know what to do!",
       "opts": [
        {
         "t": "weren't",
         "ok": true,
         "why": "you — только *were*: «если бы тебя не было здесь» → *weren't*."
        },
        {
         "t": "wasn't",
         "why": "was бывает только с I, he, she, it. С you — *weren't*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — настоящее. Лиз рядом, Райан представляет: *weren't*."
        }
       ]
      }
     ],
     "why": "Совет — If I were you, I'd… С you — только were; с it — were (или was).",
     "retry": {
      "names": [
       "Kate",
       "Dan"
      ],
      "scene": "Кейт собирается одна пойти в горы. Дэн её отговаривает.",
      "lines": [
       {
        "who": 0,
        "t": "I'm going hiking in the mountains alone tomorrow."
       },
       {
        "who": 1,
        "t": "Alone? If I ___ you, I wouldn't go alone.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Формула совета — *If I were you*."
         },
         {
          "t": "was",
          "why": "В формуле совета — только *were*."
         },
         {
          "t": "am",
          "why": "*am* — настоящее. Совет: *If I were you*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But my brother is busy. If he ___ free, he'd come with me.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Брат занят, Кейт представляет: *If he were* (в разговоре можно и was)."
         },
         {
          "t": "is",
          "why": "*is* — для реальной ситуации. Брат занят, это «если бы»: *were*."
         },
         {
          "t": "be",
          "why": "Нужна прошедшая форма: *were*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then if I were you, I ___ a friend from school.",
        "opts": [
         {
          "t": "would ask",
          "ok": true,
          "why": "После *If I were you* — *would* + V: «я бы позвал»."
         },
         {
          "t": "will ask",
          "why": "*will* — для реального будущего. В совете — *would ask*."
         },
         {
          "t": "asked",
          "why": "*asked* — прошедшее. В совете — *would ask*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea! And if you ___ so busy, I'd ask you!",
        "opts": [
         {
          "t": "weren't",
          "ok": true,
          "why": "you — только *were*: «если бы ты не был так занят» → *weren't*."
         },
         {
          "t": "wasn't",
          "why": "was бывает только с I, he, she, it. С you — *weren't*."
         },
         {
          "t": "aren't",
          "why": "*aren't* — настоящее. Дэн занят, Кейт представляет: *weren't*."
         }
        ]
       }
      ],
      "why": "Совет — If I were you, I'd… С you — только were; с he — were (или was)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Перепиши по заданию. Сокращения ('d, wouldn't) тоже засчитаем.",
   "hint": "Совет: If I were you, I'd / I wouldn't + V. Всё наоборот: isn't here → If … were here; can't → could.",
   "items": [
    {
     "src": "You should call the police.",
     "task": "Перепиши как совет с *If I were you…*",
     "answers": [
      "If I were you, I would call the police.",
      "If I were you, I'd call the police.",
      "I would call the police if I were you.",
      "I'd call the police if I were you."
     ],
     "why": "Совет: *If I were you, I'd* + V.",
     "wrong": [
      {
       "a": [
        "If I was you, I would call the police.",
        "If I was you, I'd call the police."
       ],
       "why": "В формуле совета — только *were*."
      },
      {
       "a": [
        "If I were you, I will call the police.",
        "If I were you, I'll call the police."
       ],
       "why": "Во второй части — *would* ('d), не will."
      },
      {
       "a": [
        "If I am you, I would call the police."
       ],
       "why": "Формула: *If I were you*."
      }
     ],
     "other": "Нужно: If I were you, I'd call the police.",
     "retry": {
      "src": "You shouldn't swim in this river.",
      "task": "Перепиши как совет с *If I were you…*",
      "answers": [
       "If I were you, I wouldn't swim in this river.",
       "If I were you, I would not swim in this river.",
       "I wouldn't swim in this river if I were you.",
       "I would not swim in this river if I were you."
      ],
      "why": "Совет «не делай»: *If I were you, I wouldn't* + V.",
      "wrong": [
       {
        "a": [
         "If I was you, I wouldn't swim in this river.",
         "If I was you, I would not swim in this river."
        ],
        "why": "В формуле совета — только *were*."
       },
       {
        "a": [
         "If I were you, I won't swim in this river.",
         "If I were you, I will not swim in this river."
        ],
        "why": "Во второй части — *wouldn't*, не won't."
       },
       {
        "a": [
         "If I were you, I would swim in this river."
        ],
        "why": "Совет «не купайся» → *I wouldn't swim*."
       }
      ],
      "other": "Нужно: If I were you, I wouldn't swim in this river."
     }
    },
    {
     "src": "My sister isn't here, so she can't help us.",
     "task": "Начни с *If my sister…*",
     "answers": [
      "If my sister were here, she could help us.",
      "If my sister was here, she could help us.",
      "If my sister were here, she would help us.",
      "If my sister was here, she would help us."
     ],
     "why": "Сестры нет → *If my sister were (was) here*; не может → *she could help us*.",
     "wrong": [
      {
       "a": [
        "If my sister is here, she could help us.",
        "If my sister is here, she can help us."
       ],
       "why": "*is* — для реального. Сестры нет, представляем: *were* (или was)."
      },
      {
       "a": [
        "If my sister were here, she can help us.",
        "If my sister was here, she can help us."
       ],
       "why": "*can* — о реальном. Во 2-м типе: *could*."
      },
      {
       "a": [
        "If my sister were here, she couldn't help us.",
        "If my sister were here, she could not help us.",
        "If my sister was here, she couldn't help us.",
        "If my sister was here, she could not help us."
       ],
       "why": "Всё наоборот: на деле не может → в «если бы» *could*."
      }
     ],
     "other": "Нужно: If my sister were here, she could help us.",
     "retry": {
      "src": "It isn't warm, so we can't swim in the sea.",
      "task": "Начни с *If it…*",
      "answers": [
       "If it were warm, we could swim in the sea.",
       "If it was warm, we could swim in the sea.",
       "If it were warmer, we could swim in the sea.",
       "If it was warmer, we could swim in the sea."
      ],
      "why": "Не тепло → *If it were (was) warm*; не можем → *we could swim*.",
      "wrong": [
       {
        "a": [
         "If it is warm, we could swim in the sea.",
         "If it is warm, we can swim in the sea."
        ],
        "why": "*is* — для реального. Сейчас не тепло, представляем: *were* (или was)."
       },
       {
        "a": [
         "If it were warm, we can swim in the sea.",
         "If it was warm, we can swim in the sea."
        ],
        "why": "*can* — о реальном. Во 2-м типе: *could*."
       },
       {
        "a": [
         "If it were warm, we couldn't swim in the sea.",
         "If it were warm, we could not swim in the sea.",
         "If it was warm, we couldn't swim in the sea.",
         "If it was warm, we could not swim in the sea."
        ],
        "why": "Всё наоборот: на деле не можем → в «если бы» *could*."
       }
      ],
      "other": "Нужно: If it were warm, we could swim in the sea."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "was можно поставить вместо were только с I, he, she, it — и не в формуле совета.",
   "items": [
    {
     "q": "В каком начале *нельзя* поставить was — только were?",
     "cards": [
      {
       "t": "If they ___ here,",
       "ok": true,
       "why": "they — только *were*. В остальных подходят и were, и was."
      },
      {
       "t": "If I ___ rich,",
       "why": "I — можно *were* и *was*. Подходит к остальным."
      },
      {
       "t": "If he ___ taller,",
       "why": "he — можно *were* и *was*. Подходит к остальным."
      },
      {
       "t": "If it ___ sunny,",
       "why": "it — можно *were* и *was*. Подходит к остальным."
      },
      {
       "t": "If she ___ older,",
       "why": "she — можно *were* и *was*. Подходит к остальным."
      }
     ],
     "why": "С I, he, she, it во 2-м типе — were или was. С you, we, they — только were.",
     "retry": {
      "q": "В каком начале *нельзя* поставить was — только were?",
      "cards": [
       {
        "t": "If I ___ you,",
        "ok": true,
        "why": "Это формула совета — только *If I were you*. В остальных подходят и were, и was."
       },
       {
        "t": "If she ___ at home,",
        "why": "she — можно *were* и *was*. Подходит к остальным."
       },
       {
        "t": "If the sea ___ calm,",
        "why": "the sea (it) — можно *were* и *was*. Подходит к остальным."
       },
       {
        "t": "If my dad ___ here,",
        "why": "my dad (he) — можно *were* и *was*. Подходит к остальным."
       },
       {
        "t": "If it ___ Sunday,",
        "why": "it — можно *were* и *was*. Подходит к остальным."
       }
      ],
      "why": "С I, he, she, it во 2-м типе — were или was. Но в совете — только If I were you."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "If I were you, I'd / I wouldn't + V. If + кто + were, кто + would / could + V.",
   "items": [
    {
     "ru": "На твоём месте я бы не открывал дверь незнакомым людям.",
     "words": [
      "if",
      "I",
      "were",
      "you",
      "I",
      "wouldn't",
      "open",
      "the",
      "door",
      "to",
      "strangers"
     ],
     "extra": [
      "was"
     ],
     "answer": "If I were you, I wouldn't open the door to strangers.",
     "alt": [
      "I wouldn't open the door to strangers if I were you."
     ],
     "why": "Совет: *If I were you, I wouldn't* + V.",
     "extraWhy": {
      "was": "В формуле совета — только *were*: If I were you."
     },
     "other": "Схема: If I were you, I wouldn't + V.",
     "retry": {
      "ru": "На твоём месте я бы надел спасательный жилет.",
      "words": [
       "if",
       "I",
       "were",
       "you",
       "I'd",
       "wear",
       "a",
       "life",
       "jacket"
      ],
      "extra": [
       "was"
      ],
      "answer": "If I were you, I'd wear a life jacket.",
      "alt": [
       "I'd wear a life jacket if I were you."
      ],
      "why": "Совет: *If I were you, I'd* + V.",
      "extraWhy": {
       "was": "В формуле совета — только *were*: If I were you."
      },
      "other": "Схема: If I were you, I'd + V."
     }
    },
    {
     "ru": "Если бы мои родители были здесь, они бы знали, что делать.",
     "words": [
      "if",
      "my",
      "parents",
      "were",
      "here",
      "they",
      "would",
      "know",
      "what",
      "to",
      "do"
     ],
     "extra": [
      "was"
     ],
     "answer": "If my parents were here, they would know what to do.",
     "why": "my parents (they) — только *were*; результат: *would know*.",
     "extraWhy": {
      "was": "my parents — это they, а с they — только *were*."
     },
     "other": "Схема: If + кто + were, кто + would + V.",
     "retry": {
      "ru": "Если бы было теплее, мы могли бы пойти на пляж.",
      "words": [
       "if",
       "it",
       "were",
       "warmer",
       "we",
       "could",
       "go",
       "to",
       "the",
       "beach"
      ],
      "extra": [
       "is"
      ],
      "answer": "If it were warmer, we could go to the beach.",
      "alt": [
       "We could go to the beach if it were warmer."
      ],
      "why": "«Если бы было» — *If it were*; результат: *could go*.",
      "extraWhy": {
       "is": "*is* — для реальной ситуации. Здесь «если бы»: *were*."
      },
      "other": "Схема: If + кто + were, кто + could + V."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "was — только с I, he, she, it и не в формуле совета. Во второй части — would / 'd.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If I were you, I'd call the police.",
       "ok": true,
       "why": "Формула совета: *If I were you, I'd…* Всё верно.",
       "brief": "Верная формула совета."
      },
      {
       "s": "If I was you, I'd call the police.",
       "ok": false,
       "why": "В формуле совета — только *were*: If I were you.",
       "brief": "Нужно: If I were you."
      },
      {
       "s": "If she was older, she could drive a car.",
       "ok": true,
       "why": "С she в разговоре можно *was* (или were). Всё верно.",
       "brief": "С she можно was."
      },
      {
       "s": "If they was here, they'd help us.",
       "ok": false,
       "why": "they — только *were*: If they were here.",
       "brief": "they — только were."
      },
      {
       "s": "If I were you, I will see a doctor.",
       "ok": false,
       "why": "Во второй части — *would* ('d): I'd see a doctor.",
       "brief": "Нужно: I'd see."
      }
     ],
     "why": "was можно с I, he, she, it, но не в совете If I were you и не с you, we, they.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If he were taller, he could reach the shelf.",
        "ok": true,
        "why": "С he — *were* (или was). Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "If we was rich, we'd travel round the world.",
        "ok": false,
        "why": "we — только *were*: If we were rich.",
        "brief": "we — только were."
       },
       {
        "s": "If I were you, I wouldn't walk home alone.",
        "ok": true,
        "why": "Формула совета: *If I were you, I wouldn't…* Всё верно.",
        "brief": "Верная формула совета."
       },
       {
        "s": "If it was sunny, we'd go to the beach.",
        "ok": true,
        "why": "С it в разговоре можно *was* (или were). Всё верно.",
        "brief": "С it можно was."
       },
       {
        "s": "If I was you, I wouldn't do that.",
        "ok": false,
        "why": "В формуле совета — только *were*: If I were you.",
        "brief": "Нужно: If I were you."
       }
      ],
      "why": "was можно с I, he, she, it, но не в совете If I were you и не с you, we, they."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь: совет — If I were you; you / we / they — were; во второй части — would / wouldn't.",
   "items": [
    {
     "s": "If I was you, I'd take an umbrella.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "В формуле совета — только *were*: If I were you.",
     "wrong": [
      {
       "a": [
        "am",
        "be"
       ],
       "why": "Формула совета: *If I were you*."
      }
     ],
     "retry": {
      "s": "If I am you, I wouldn't climb that tree.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "Формула совета: *If I were you*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С I обычно можно was, но в совете — только *were*."
       }
      ]
     }
    },
    {
     "s": "If you was more careful, you wouldn't lose your keys.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "you — только *were*.",
     "wrong": [
      {
       "a": [
        "are",
        "be"
       ],
       "why": "Во 2-м типе нужна прошедшая форма: you *were*."
      }
     ],
     "retry": {
      "s": "If my parents was here, they'd know what to do.",
      "bad": 3,
      "fix": [
       "were"
      ],
      "why": "my parents (they) — только *were*.",
      "wrong": [
       {
        "a": [
         "are",
         "be"
        ],
        "why": "Во 2-м типе нужна прошедшая форма: they *were*."
       }
      ]
     }
    },
    {
     "s": "If I were you, I will stay at home tonight.",
     "bad": 5,
     "fix": [
      "would",
      "'d"
     ],
     "why": "После *If I were you* — *would* + V: I would stay.",
     "wrong": [
      {
       "a": [
        "shall",
        "did"
       ],
       "why": "Во второй части — *would*: I would stay."
      }
     ],
     "retry": {
      "s": "If I were you, I won't go out in the storm.",
      "bad": 5,
      "fix": [
       "wouldn't",
       "would not"
      ],
      "why": "После *If I were you* — *wouldn't* + V: I wouldn't go.",
      "wrong": [
       {
        "a": [
         "don't",
         "didn't"
        ],
        "why": "Во второй части — *wouldn't*: I wouldn't go."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Совет или просто «если бы»?",
   "say": "Разложи: говорящий даёт совет или просто представляет?",
   "hint": "If I were you — совет («на твоём месте»). Другие начала — просто воображаемая ситуация.",
   "items": [
    {
     "cols": [
      "Совет",
      "Просто «если бы»"
     ],
     "why": "If I were you, I'd / I wouldn't… — это совет. Остальное — воображаемая ситуация.",
     "cards": [
      {
       "t": "If I were you, I'd stay at home.",
       "c": 0,
       "why": "*If I were you* — совет: «на твоём месте я бы остался дома»."
      },
      {
       "t": "If I were a bird, I'd fly over the sea.",
       "c": 1,
       "why": "Я представляю себя птицей — это не совет."
      },
      {
       "t": "If I were you, I wouldn't touch it.",
       "c": 0,
       "why": "*If I were you* — совет: «на твоём месте я бы не трогал»."
      },
      {
       "t": "If it were Saturday, I'd sleep late.",
       "c": 1,
       "why": "Просто «если бы была суббота» — не совет."
      },
      {
       "t": "If I were you, I'd ask a teacher.",
       "c": 0,
       "why": "*If I were you* — совет: «на твоём месте я бы спросил учителя»."
      },
      {
       "t": "If he were here, he'd help us.",
       "c": 1,
       "why": "Просто «если бы он был здесь» — не совет."
      }
     ],
     "retry": {
      "cols": [
       "Совет",
       "Просто «если бы»"
      ],
      "why": "If I were you, I'd / I wouldn't… — это совет. Остальное — воображаемая ситуация.",
      "cards": [
       {
        "t": "If I were you, I'd call a doctor.",
        "c": 0,
        "why": "*If I were you* — совет: «на твоём месте я бы вызвал врача»."
       },
       {
        "t": "If I were rich, I'd buy a yacht.",
        "c": 1,
        "why": "Я представляю себя богатым — это не совет."
       },
       {
        "t": "If I were you, I wouldn't go there alone.",
        "c": 0,
        "why": "*If I were you* — совет: «на твоём месте я бы не ходил туда один»."
       },
       {
        "t": "If the sea were calm, we'd go sailing.",
        "c": 1,
        "why": "Просто «если бы море было спокойным» — не совет."
       },
       {
        "t": "If I were you, I'd lock the door.",
        "c": 0,
        "why": "*If I were you* — совет: «на твоём месте я бы запер дверь»."
       },
       {
        "t": "If my sister were older, she'd come with us.",
        "c": 1,
        "why": "Просто «если бы сестра была старше» — не совет."
       }
      ]
     }
    }
   ]
  }
 ]
};
