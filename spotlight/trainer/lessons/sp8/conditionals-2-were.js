/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-conditionals-2-were",
 "grade": 8,
 "group": "10+",
 "module": "Module 8 · Pastimes",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I were…, If I were you, I'd…",
 "memo": {
  "rule": "Во 2-м типе («если бы сейчас…») глагол *be* в части с if — {b:were} для всех. С *I, he, she, it* можно сказать и {o:was}. А совет «на твоём месте я бы…» — всегда *If I {b:were} you*.",
  "table": {
   "head": [
    "",
    "Если бы…",
    "Пример"
   ],
   "rows": [
    [
     "*I, he,\nshe, it*",
     "{b:were}\nили {o:was}",
     "If he {b:were} / {o:was} older, he could join the club.\nЕсли бы он был старше, он мог бы записаться в клуб."
    ],
    [
     "*you, we,\nthey*",
     "только {b:were}",
     "If they {b:were} here, we would play volleyball.\nЕсли бы они были здесь, мы бы сыграли в волейбол."
    ],
    [
     "Совет",
     "If I {b:were} you —\nтолько {b:were}",
     "If I {b:were} you, I'd buy a helmet.\nНа твоём месте я бы купил шлем."
    ]
   ]
  },
  "tables": [
   {
    "title": "Совет: «на твоём месте я бы…»",
    "head": [
     "",
     "Как сказать",
     "Пример"
    ],
    "rows": [
     [
      "{g:Сделай}",
      "If I were you,\nI {p:would} (I{p:'d}) + глагол",
      "If I were you, I{p:'d} join the drama club.\nНа твоём месте я бы записался в театральный кружок."
     ],
     [
      "{r:Не делай}",
      "If I were you,\nI {r:wouldn't} + глагол",
      "If I were you, I {r:wouldn't} go surfing today.\nНа твоём месте я бы не пошёл сегодня на серфинг."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I am you, I would take up chess.",
    "good": "If I were you, I would take up chess.",
    "why": "Я — не ты, это воображаемое. В совете только *were*."
   },
   {
    "bad": "If she would be older, she could go to the camp.",
    "good": "If she were older, she could go to the camp.",
    "why": "В части с if *would* не бывает."
   },
   {
    "bad": "If I were you, I would to buy new skis.",
    "good": "If I were you, I would buy new skis.",
    "why": "После *would* — глагол без to."
   }
  ],
  "remember": "*If I were you* — готовая фраза для совета, в ней только {b:were}. В других предложениях с *I, he, she, it* можно и {b:were}, и {o:was}: were — вариант для письма и экзамена, was — разговорный.",
  "note": "Часть с if может стоять второй: I'd buy a helmet if I were you. Тогда запятая не нужна.",
  "examples": [
   {
    "en": "If I were you, I'd take up rock climbing.",
    "ru": "На твоём месте я бы занялся скалолазанием."
   },
   {
    "en": "If my brother wasn't so busy, he would come to the match with us.",
    "ru": "Если бы мой брат не был так занят, он бы пошёл с нами на матч."
   },
   {
    "en": "If it were sunny today, we could go kayaking.",
    "ru": "Если бы сегодня было солнечно, мы могли бы покататься на каяках."
   },
   {
    "en": "If I were you, I wouldn't go diving alone.",
    "ru": "На твоём месте я бы не нырял один."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "В части с if — *were* (с I, he, she, it можно и was, но в совете — только were). Во второй части — *would / could* + глагол.",
   "items": [
    {
     "q": "Ann loves basketball, but she's quite short. If she ___ taller, she would be in the school team.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "Это воображаемое (на самом деле всё не так), поэтому в части с if — *were*."
      },
      {
       "t": "is",
       "why": "*is* — о том, что есть на самом деле. А Энн невысокая, «если бы она была выше» — это воображаемое: *were*."
      },
      {
       "t": "would be",
       "why": "*would* в часть с if не ставят. Нужно *were*."
      }
     ],
     "retry": {
      "q": "Tom wants to go to the teen camp, but he's only eleven. If he ___ older, he could go.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "Это воображаемое (на самом деле всё не так), поэтому в части с if — *were*."
       },
       {
        "t": "is",
        "why": "*is* — о том, что есть на самом деле. А Тому всего одиннадцать, «если бы он был старше» — это воображаемое: *were*."
       },
       {
        "t": "would be",
        "why": "*would* в часть с if не ставят. Нужно *were*."
       }
      ]
     }
    },
    {
     "q": "If I ___ you, I'd buy a new racket.",
     "opts": [
      {
       "t": "were",
       "ok": true,
       "why": "Совет «на твоём месте» — готовая фраза *If I were you*."
      },
      {
       "t": "am",
       "why": "*am* — о реальном настоящем. Но я — не ты, это воображаемое: *If I were you*."
      },
      {
       "t": "was",
       "why": "С I обычно можно и was, но в совете говорят только *were*: If I were you."
      }
     ],
     "retry": {
      "q": "If I ___ you, I wouldn't go snowboarding without a helmet.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "Совет «на твоём месте» — готовая фраза *If I were you*."
       },
       {
        "t": "am",
        "why": "*am* — о реальном настоящем. Но я — не ты, это воображаемое: *If I were you*."
       },
       {
        "t": "was",
        "why": "С I обычно можно и was, но в совете говорят только *were*: If I were you."
       }
      ]
     }
    },
    {
     "q": "It's too cold today. If it ___ so cold, we would go to the beach.",
     "opts": [
      {
       "t": "weren't",
       "ok": true,
       "why": "Это воображаемое (на самом деле всё не так), поэтому в части с if — *weren't*."
      },
      {
       "t": "isn't",
       "why": "*isn't* — о том, что есть на самом деле. А сегодня холодно, «если бы не было так холодно» — это воображаемое: *weren't*."
      },
      {
       "t": "wouldn't be",
       "why": "*would* в часть с if не ставят. Нужно *weren't*."
      }
     ],
     "retry": {
      "q": "The sea is freezing. If the water ___ so cold, we could go surfing.",
      "opts": [
       {
        "t": "weren't",
        "ok": true,
        "why": "Это воображаемое (на самом деле всё не так), поэтому в части с if — *weren't*."
       },
       {
        "t": "isn't",
        "why": "*isn't* — о том, что есть на самом деле. А вода ледяная, «если бы она не была такой холодной» — это воображаемое: *weren't*."
       },
       {
        "t": "wouldn't be",
        "why": "*would* в часть с if не ставят. Нужно *weren't*."
       }
      ]
     }
    },
    {
     "q": "If I were you, I ___ to the drama club.",
     "opts": [
      {
       "t": "would go",
       "ok": true,
       "why": "Вторая часть 2-го типа: *would* + глагол — «я бы пошёл»."
      },
      {
       "t": "will go",
       "why": "*will* — о реальном будущем (1-й тип). После If I were you — *would*."
      },
      {
       "t": "went",
       "why": "*went* — прошедшая форма, так строят часть с if. Во второй части — *would* + глагол."
      }
     ],
     "retry": {
      "q": "If I were you, I ___ that old skateboard.",
      "opts": [
       {
        "t": "wouldn't buy",
        "ok": true,
        "why": "Вторая часть 2-го типа: *wouldn't* + глагол — «я бы не покупал»."
       },
       {
        "t": "won't buy",
        "why": "*won't* — о реальном будущем (1-й тип). После If I were you — *wouldn't*."
       },
       {
        "t": "didn't buy",
        "why": "*didn't buy* — прошедшая форма, так строят часть с if. Во второй части — *wouldn't* + глагол."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Так можно сказать?",
   "hint": "*was* — только с I, he, she, it и не в совете. С you, we, they — только *were*. После would — глагол без to.",
   "items": [
    {
     "q": "Реши, правильно ли составлено каждое предложение.",
     "rows": [
      {
       "s": "If my sister was older, she could go to the climbing centre with me.",
       "ok": true,
       "why": "С *she* можно и was, и were — оба варианта правильные.",
       "brief": "С she можно was и were."
      },
      {
       "s": "If I was you, I'd join the chess club.",
       "ok": false,
       "why": "Это совет, а в совете только *If I were you*.",
       "brief": "В совете — только were."
      },
      {
       "s": "If they was here, we would play football.",
       "ok": false,
       "why": "*they* — это «они», много людей. Тут только *were*: If they were here.",
       "brief": "С they — только were."
      },
      {
       "s": "If Ben were taller, he would be good at basketball.",
       "ok": true,
       "why": "*were* подходит всем, и Ben (he) тоже.",
       "brief": "were с he — правильно."
      },
      {
       "s": "If I were you, I wouldn't to go scuba diving alone.",
       "ok": false,
       "why": "После *wouldn't* — глагол без to: I wouldn't go.",
       "brief": "После wouldn't — без to."
      }
     ],
     "why": "*were* — с любым лицом. *was* — только с I, he, she, it и не в совете If I were you.",
     "retry": {
      "q": "Реши, правильно ли составлено каждое предложение.",
      "rows": [
       {
        "s": "If it was warmer, we could go kayaking.",
        "ok": true,
        "why": "С *it* можно и was, и were — оба варианта правильные.",
        "brief": "С it можно was и were."
       },
       {
        "s": "If I was you, I would buy a wetsuit.",
        "ok": false,
        "why": "Это совет, а в совете только *If I were you*.",
        "brief": "В совете — только were."
       },
       {
        "s": "If we was faster, we would win the race.",
        "ok": false,
        "why": "*we* — это «мы», много людей. Тут только *were*: If we were faster.",
        "brief": "С we — только were."
       },
       {
        "s": "If my dad were here, he would help us with the tent.",
        "ok": true,
        "why": "*were* подходит всем, и my dad (he) тоже.",
        "brief": "were с he — правильно."
       },
       {
        "s": "If I were you, I would took up photography.",
        "ok": false,
        "why": "После *would* — начальная форма глагола: I would take up.",
        "brief": "После would — начальная форма."
       }
      ],
      "why": "*were* — с любым лицом. *was* — только с I, he, she, it и не в совете If I were you."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Проблема и совет",
   "say": "Подбери к каждой проблеме подходящий совет.",
   "hint": "Совет: *If I were you, I'd* … или *I wouldn't* … Подумай, какой совет решает именно эту проблему.",
   "items": [
    {
     "pairs": [
      {
       "l": "«I'm always bored at weekends.»",
       "r": "If I were you, I'd join the drama club.",
       "why": "Скучно по выходным — запишись в театральный кружок."
      },
      {
       "l": "«My old trainers hurt my feet.»",
       "r": "If I were you, I'd buy new ones.",
       "why": "Старые кроссовки натирают — купи новые."
      },
      {
       "l": "«I want to try rock climbing, but I'm scared.»",
       "r": "If I were you, I'd start at a climbing centre.",
       "why": "Страшно лезть на скалы — начни на скалодроме."
      },
      {
       "l": "«The sea is really rough today.»",
       "r": "If I were you, I wouldn't go surfing.",
       "why": "Сильные волны — лучше не ходить на серфинг."
      },
      {
       "l": "«I always lose at chess.»",
       "r": "If I were you, I'd practise more.",
       "why": "Всё время проигрываешь в шахматы — тренируйся больше."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "«I can't swim very well.»",
        "r": "If I were you, I'd take swimming lessons.",
        "why": "Плохо плаваешь — возьми уроки плавания."
       },
       {
        "l": "«My skateboard is broken.»",
        "r": "If I were you, I'd buy a new one.",
        "why": "Скейт сломался — купи новый."
       },
       {
        "l": "«I always feel tired at training.»",
        "r": "If I were you, I'd go to bed earlier.",
        "why": "Устаёшь на тренировках — ложись спать раньше."
       },
       {
        "l": "«It's going to rain this afternoon.»",
        "r": "If I were you, I wouldn't go for a bike ride.",
        "why": "Будет дождь — лучше не ехать кататься на велосипеде."
       },
       {
        "l": "«I want to take better photos.»",
        "r": "If I were you, I'd join a photography club.",
        "why": "Хочешь лучше фотографировать — запишись в фотоклуб."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения (wouldn't) тоже засчитаем.",
   "hint": "Часть с if: *were* (с I, he, she, it можно was; в совете If I ___ you — только were). Во второй части — *would* + глагол.",
   "items": [
    {
     "q": "My cousin is in Spain now. If he ___ (be) here, he would teach us to juggle.",
     "answers": [
      "were",
      "was"
     ],
     "why": "Часть с if во 2-м типе. С *he* можно и *were*, и *was*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is* — о реальном настоящем. Кузена здесь нет, это воображаемое: *were* (или was)."
      },
      {
       "a": [
        "would be"
       ],
       "why": "*would* в часть с if не ставят. Нужно *were* (или was)."
      },
      {
       "a": [
        "be",
        "been"
       ],
       "why": "Нужна прошедшая форма be: *were* (или was)."
      }
     ],
     "other": "Нужна прошедшая форма be: were (с he можно was).",
     "retry": {
      "q": "It's cold and grey today. If the weather ___ (be) better, we would go rafting.",
      "answers": [
       "were",
       "was"
      ],
      "why": "Часть с if во 2-м типе. С *the weather* (it) можно и *were*, и *was*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — о реальном настоящем. Погода плохая, это воображаемое: *were* (или was)."
       },
       {
        "a": [
         "would be"
        ],
        "why": "*would* в часть с if не ставят. Нужно *were* (или was)."
       },
       {
        "a": [
         "be",
         "been"
        ],
        "why": "Нужна прошедшая форма be: *were* (или was)."
       }
      ],
      "other": "Нужна прошедшая форма be: were (с it можно was)."
     }
    },
    {
     "q": "If I ___ (be) you, I would take up yoga.",
     "answers": [
      "were"
     ],
     "why": "Совет — готовая фраза *If I were you*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "С I обычно можно и was, но в совете — только *were*: If I were you."
      },
      {
       "a": [
        "am",
        "'m"
       ],
       "why": "*am* — о реальном. Я — не ты, это воображаемое: *If I were you*."
      },
      {
       "a": [
        "would be"
       ],
       "why": "*would* в часть с if не ставят: *If I were you*."
      }
     ],
     "other": "Совет: If I were you.",
     "retry": {
      "q": "If I ___ (be) you, I wouldn't miss the match on Saturday.",
      "answers": [
       "were"
      ],
      "why": "Совет — готовая фраза *If I were you*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С I обычно можно и was, но в совете — только *were*: If I were you."
       },
       {
        "a": [
         "am",
         "'m"
        ],
        "why": "*am* — о реальном. Я — не ты, это воображаемое: *If I were you*."
       },
       {
        "a": [
         "would be"
        ],
        "why": "*would* в часть с if не ставят: *If I were you*."
       }
      ],
      "other": "Совет: If I were you."
     }
    },
    {
     "q": "If we ___ (be) better at volleyball, we could play in the tournament.",
     "answers": [
      "were"
     ],
     "why": "С *we* во 2-м типе — только *were*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "*was* — только с I, he, she, it. *we* — это много людей: *were*."
      },
      {
       "a": [
        "are"
       ],
       "why": "*are* — о реальном настоящем. А это воображаемое: *were*."
      },
      {
       "a": [
        "would be"
       ],
       "why": "*would* в часть с if не ставят. Нужно *were*."
      }
     ],
     "other": "С we — только were.",
     "retry": {
      "q": "If my friends ___ (be) free today, we could go bowling.",
      "answers": [
       "were"
      ],
      "why": "С *my friends* (they) во 2-м типе — только *were*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "*was* — только с I, he, she, it. *my friends* — это много людей: *were*."
       },
       {
        "a": [
         "are"
        ],
        "why": "*are* — о реальном настоящем. А это воображаемое: *were*."
       },
       {
        "a": [
         "would be"
        ],
        "why": "*would* в часть с if не ставят. Нужно *were*."
       }
      ],
      "other": "С they (my friends) — только were."
     }
    },
    {
     "q": "If I were you, I ___ (not/go) diving without an instructor.",
     "answers": [
      "wouldn't go",
      "would not go"
     ],
     "why": "Совет «не делай»: I *wouldn't* + глагол.",
     "wrong": [
      {
       "a": [
        "won't go",
        "will not go"
       ],
       "why": "*won't* — о реальном будущем (1-й тип). После If I were you — *wouldn't go*."
      },
      {
       "a": [
        "didn't go",
        "did not go"
       ],
       "why": "*didn't go* — прошедшее время. Во второй части — *wouldn't* + глагол."
      },
      {
       "a": [
        "wouldn't to go",
        "would not to go",
        "wouldn't went",
        "wouldn't going"
       ],
       "why": "После wouldn't — начальная форма без to: *wouldn't go*."
      }
     ],
     "other": "Схема: I wouldn't + глагол.",
     "retry": {
      "q": "If I were you, I ___ (buy) a warmer wetsuit.",
      "answers": [
       "would buy"
      ],
      "why": "Совет «сделай»: I *would* + глагол.",
      "wrong": [
       {
        "a": [
         "will buy"
        ],
        "why": "*will* — о реальном будущем (1-й тип). После If I were you — *would buy*."
       },
       {
        "a": [
         "bought"
        ],
        "why": "*bought* — прошедшее время. Во второй части — *would* + глагол."
       },
       {
        "a": [
         "would to buy",
         "would bought",
         "would buying"
        ],
        "why": "После would — начальная форма без to: *would buy*."
       }
      ],
      "other": "Схема: I would + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дай совет другу",
   "hint": "Совет: If I *were* you, I'd / I wouldn't + глагол. Воображаемое: If + *were*, … would + глагол.",
   "items": [
    {
     "names": [
      "Max",
      "Lily"
     ],
     "scene": "Макс не знает, чем заняться летом. Лили даёт ему советы.",
     "lines": [
      {
       "who": 0,
       "t": "I've got nothing to do this summer. I'm so bored!"
      },
      {
       "who": 1,
       "t": "If I ___ you, I'd go to a teen camp.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Совет — готовая фраза *If I were you*."
        },
        {
         "t": "was",
         "why": "С I обычно можно и was, но в совете — только *were*."
        },
        {
         "t": "am",
         "why": "*am* — о реальном. Я — не ты, это воображаемое: *If I were you*."
        }
       ]
      },
      {
       "who": 0,
       "t": "A camp? I don't know anyone there. If I ___ more confident, I would go.",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "Макс неуверен в себе — «если бы я был увереннее» — воображаемое: *were*."
        },
        {
         "t": "am",
         "why": "*am* — о реальном. А Макс как раз неуверен, это воображаемое: *were*."
        },
        {
         "t": "would be",
         "why": "*would* в часть с if не ставят. Нужно *were*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Come on! If I were you, I ___ about it. You'll make new friends.",
       "opts": [
        {
         "t": "wouldn't worry",
         "ok": true,
         "why": "Совет «не делай»: I *wouldn't* + глагол."
        },
        {
         "t": "won't worry",
         "why": "*won't* — о реальном будущем. После If I were you — *wouldn't worry*."
        },
        {
         "t": "didn't worry",
         "why": "*didn't* — прошедшее время. Во второй части — *wouldn't* + глагол."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, you're right. And if kayaking ___ so expensive, I'd try that too!",
       "opts": [
        {
         "t": "weren't",
         "ok": true,
         "why": "Каякинг дорогой — «если бы он не был таким дорогим» — воображаемое: *weren't*."
        },
        {
         "t": "isn't",
         "why": "*isn't* — о реальном. А каякинг как раз дорогой, это воображаемое: *weren't*."
        },
        {
         "t": "wouldn't be",
         "why": "*would* в часть с if не ставят. Нужно *weren't*."
        }
       ]
      }
     ],
     "why": "Совет — *If I were you*, I'd / I wouldn't + глагол. Воображаемое — If + *were*, … would + глагол.",
     "retry": {
      "names": [
       "Emma",
       "Jack"
      ],
      "scene": "Эмма хочет попробовать сноуборд и советуется с Джеком.",
      "lines": [
       {
        "who": 0,
        "t": "I'd love to try snowboarding, but I'm scared of falling."
       },
       {
        "who": 1,
        "t": "If I ___ you, I'd take some lessons first.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Совет — готовая фраза *If I were you*."
         },
         {
          "t": "was",
          "why": "С I обычно можно и was, но в совете — только *were*."
         },
         {
          "t": "am",
          "why": "*am* — о реальном. Я — не ты, это воображаемое: *If I were you*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. My sister is away now. If she ___ here, she could come with me.",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "Сестры нет — «если бы она была здесь» — воображаемое: *were*."
         },
         {
          "t": "is",
          "why": "*is* — о реальном. А сестры нет, это воображаемое: *were*."
         },
         {
          "t": "would be",
          "why": "*would* в часть с if не ставят. Нужно *were*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And if I were you, I ___ a helmet.",
        "opts": [
         {
          "t": "would wear",
          "ok": true,
          "why": "Совет «сделай»: I *would* + глагол."
         },
         {
          "t": "will wear",
          "why": "*will* — о реальном будущем. После If I were you — *would wear*."
         },
         {
          "t": "wore",
          "why": "*wore* — прошедшее время. Во второй части — *would* + глагол."
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course! And if the slopes ___ so crowded, I'd go this weekend.",
        "opts": [
         {
          "t": "weren't",
          "ok": true,
          "why": "Склоны переполнены — «если бы там не было так людно» — воображаемое: *weren't*."
         },
         {
          "t": "aren't",
          "why": "*aren't* — о реальном. А склоны как раз переполнены, это воображаемое: *weren't*."
         },
         {
          "t": "wouldn't be",
          "why": "*would* в часть с if не ставят. Нужно *weren't*."
         }
        ]
       }
      ],
      "why": "Совет — *If I were you*, I'd + глагол. Воображаемое — If + *were*, … would / could + глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "were или was?",
   "say": "Разложи предложения: где можно сказать и were, и was, а где — только were?",
   "hint": "*was* — только с I, he, she, it. С you, we, they и в совете If I ___ you — только *were*.",
   "items": [
    {
     "cols": [
      "Можно *were* и *was*",
      "Только *were*"
     ],
     "why": "*was* бывает только с I, he, she, it. С you, we, they и в совете *If I were you* — только were.",
     "cards": [
      {
       "t": "If my brother ___ here, he would help us.",
       "c": 0,
       "why": "my brother = he: можно и were, и was."
      },
      {
       "t": "If I ___ you, I'd buy those skis.",
       "c": 1,
       "why": "Совет *If I were you* — только were."
      },
      {
       "t": "If they ___ older, they could go rafting.",
       "c": 1,
       "why": "*they* — много людей: только were."
      },
      {
       "t": "If it ___ sunny, we would go cycling.",
       "c": 0,
       "why": "*it*: можно и were, и was."
      },
      {
       "t": "If you ___ in our team, we would win.",
       "c": 1,
       "why": "С *you* — только were."
      },
      {
       "t": "If I ___ taller, I would play basketball.",
       "c": 0,
       "why": "Это не совет, а мечта: с I можно и were, и was."
      }
     ],
     "retry": {
      "cols": [
       "Можно *were* и *was*",
       "Только *were*"
      ],
      "why": "*was* бывает только с I, he, she, it. С you, we, they и в совете *If I were you* — только were.",
      "cards": [
       {
        "t": "If she ___ less busy, she would join the club.",
        "c": 0,
        "why": "*she*: можно и were, и was."
       },
       {
        "t": "If I ___ you, I wouldn't go there alone.",
        "c": 1,
        "why": "Совет *If I were you* — только were."
       },
       {
        "t": "If we ___ at the beach, we would go surfing.",
        "c": 1,
        "why": "*we* — много людей: только were."
       },
       {
        "t": "If the water ___ warmer, we could swim.",
        "c": 0,
        "why": "the water = it: можно и were, и was."
       },
       {
        "t": "If my parents ___ at home, they would watch the match.",
        "c": 1,
        "why": "my parents = they: только were."
       },
       {
        "t": "If I ___ good at chess, I would enter the competition.",
        "c": 0,
        "why": "Это не совет, а мечта: с I можно и were, и was."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Если бы всё было иначе…",
   "say": "Перепиши как предложение 2-го типа. С I, he, she, it засчитаем и were, и was. Сокращения тоже засчитаем.",
   "hint": "Было «да» — станет «не», было «не» — станет «да». If + *were* …, … *would / could* + глагол. Совет — If I *were* you.",
   "items": [
    {
     "src": "I'm not tall enough, so I can't play in the basketball team.",
     "task": "Начни так: If I …",
     "answers": [
      "If I were taller, I could play in the basketball team.",
      "If I were taller, I would be able to play in the basketball team.",
      "If I were tall enough, I could play in the basketball team.",
      "If I were tall enough, I would be able to play in the basketball team.",
      "If I was taller, I could play in the basketball team.",
      "If I was taller, I would be able to play in the basketball team.",
      "If I was tall enough, I could play in the basketball team.",
      "If I was tall enough, I would be able to play in the basketball team.",
      "If I were taller, I would play in the basketball team.",
      "If I were taller, I'd play in the basketball team.",
      "If I were taller, I'd be able to play in the basketball team.",
      "If I were tall enough, I would play in the basketball team.",
      "If I were tall enough, I'd play in the basketball team.",
      "If I were tall enough, I'd be able to play in the basketball team.",
      "If I was taller, I would play in the basketball team.",
      "If I was taller, I'd play in the basketball team.",
      "If I was taller, I'd be able to play in the basketball team.",
      "If I was tall enough, I would play in the basketball team.",
      "If I was tall enough, I'd play in the basketball team.",
      "If I was tall enough, I'd be able to play in the basketball team."
     ],
     "why": "Факт «переворачиваем»: невысокий → *If I were taller*; не могу играть → *I could play*. С I можно и was.",
     "wrong": [
      {
       "a": [
        "If I am taller, I can play in the basketball team.",
        "If I am taller, I will be able to play in the basketball team.",
        "If I am tall enough, I can play in the basketball team.",
        "If I am tall enough, I will be able to play in the basketball team.",
        "If I'm taller, I can play in the basketball team.",
        "If I'm taller, I will be able to play in the basketball team.",
        "If I'm tall enough, I can play in the basketball team.",
        "If I'm tall enough, I will be able to play in the basketball team."
       ],
       "why": "Это реальное условие (1-й тип). А на самом деле ты невысокий — это воображаемое: *If I were taller, I could play*."
      },
      {
       "a": [
        "If I were taller, I can play in the basketball team.",
        "If I were tall enough, I can play in the basketball team.",
        "If I was taller, I can play in the basketball team.",
        "If I was tall enough, I can play in the basketball team."
       ],
       "why": "Вторая часть тоже воображаемая: *could* play."
      },
      {
       "a": [
        "If I would be taller, I could play in the basketball team.",
        "If I would be taller, I would play in the basketball team.",
        "If I would be tall enough, I could play in the basketball team.",
        "If I would be tall enough, I would play in the basketball team."
       ],
       "why": "*would* в часть с if не ставят: *If I were taller*…"
      }
     ],
     "other": "Схема: If I were + прилагательное, I could + глагол …",
     "retry": {
      "src": "My brother is very busy, so he can't come to the match.",
      "task": "Начни так: If my brother …",
      "answers": [
       "If my brother weren't so busy, he could come to the match.",
       "If my brother weren't so busy, he would come to the match.",
       "If my brother weren't very busy, he could come to the match.",
       "If my brother weren't very busy, he would come to the match.",
       "If my brother weren't busy, he could come to the match.",
       "If my brother weren't busy, he would come to the match.",
       "If my brother wasn't so busy, he could come to the match.",
       "If my brother wasn't so busy, he would come to the match.",
       "If my brother wasn't very busy, he could come to the match.",
       "If my brother wasn't very busy, he would come to the match.",
       "If my brother wasn't busy, he could come to the match.",
       "If my brother wasn't busy, he would come to the match.",
       "If my brother were not so busy, he could come to the match.",
       "If my brother were not so busy, he would come to the match.",
       "If my brother were not very busy, he could come to the match.",
       "If my brother were not very busy, he would come to the match.",
       "If my brother were not busy, he could come to the match.",
       "If my brother were not busy, he would come to the match.",
       "If my brother was not so busy, he could come to the match.",
       "If my brother was not so busy, he would come to the match.",
       "If my brother was not very busy, he could come to the match.",
       "If my brother was not very busy, he would come to the match.",
       "If my brother was not busy, he could come to the match.",
       "If my brother was not busy, he would come to the match.",
       "If my brother weren't so busy, he'd come to the match.",
       "If my brother weren't very busy, he'd come to the match.",
       "If my brother weren't busy, he'd come to the match.",
       "If my brother wasn't so busy, he'd come to the match.",
       "If my brother wasn't very busy, he'd come to the match.",
       "If my brother wasn't busy, he'd come to the match.",
       "If my brother were not so busy, he'd come to the match.",
       "If my brother were not very busy, he'd come to the match.",
       "If my brother were not busy, he'd come to the match.",
       "If my brother was not so busy, he'd come to the match.",
       "If my brother was not very busy, he'd come to the match.",
       "If my brother was not busy, he'd come to the match."
      ],
      "why": "Занят → *weren't (wasn't) busy*; не может прийти → *could come*. С he можно и were, и was.",
      "wrong": [
       {
        "a": [
         "If my brother isn't so busy, he can come to the match.",
         "If my brother isn't so busy, he will come to the match.",
         "If my brother isn't very busy, he can come to the match.",
         "If my brother isn't very busy, he will come to the match.",
         "If my brother isn't busy, he can come to the match.",
         "If my brother isn't busy, he will come to the match.",
         "If my brother is not so busy, he can come to the match.",
         "If my brother is not so busy, he will come to the match.",
         "If my brother is not very busy, he can come to the match.",
         "If my brother is not very busy, he will come to the match.",
         "If my brother is not busy, he can come to the match.",
         "If my brother is not busy, he will come to the match."
        ],
        "why": "Это реальное условие (1-й тип). А брат на самом деле занят: *If my brother weren't busy, he could come*."
       },
       {
        "a": [
         "If my brother weren't so busy, he can come to the match.",
         "If my brother weren't very busy, he can come to the match.",
         "If my brother weren't busy, he can come to the match.",
         "If my brother wasn't so busy, he can come to the match.",
         "If my brother wasn't very busy, he can come to the match.",
         "If my brother wasn't busy, he can come to the match.",
         "If my brother were not so busy, he can come to the match.",
         "If my brother were not very busy, he can come to the match.",
         "If my brother were not busy, he can come to the match.",
         "If my brother was not so busy, he can come to the match.",
         "If my brother was not very busy, he can come to the match.",
         "If my brother was not busy, he can come to the match."
        ],
        "why": "Вторая часть тоже воображаемая: *could* come."
       },
       {
        "a": [
         "If my brother were so busy, he could come to the match.",
         "If my brother were so busy, he would come to the match.",
         "If my brother were very busy, he could come to the match.",
         "If my brother were very busy, he would come to the match.",
         "If my brother were busy, he could come to the match.",
         "If my brother were busy, he would come to the match.",
         "If my brother was so busy, he could come to the match.",
         "If my brother was so busy, he would come to the match.",
         "If my brother was very busy, he could come to the match.",
         "If my brother was very busy, he would come to the match.",
         "If my brother was busy, he could come to the match.",
         "If my brother was busy, he would come to the match."
        ],
        "why": "Факт нужно «перевернуть»: брат занят → *weren't busy*."
       }
      ],
      "other": "Схема: If my brother weren't busy, he could + глагол …"
     }
    },
    {
     "src": "The tickets are too expensive, so we won't go to the concert.",
     "task": "Начни так: If the tickets …",
     "answers": [
      "If the tickets weren't so expensive, we would go to the concert.",
      "If the tickets weren't so expensive, we'd go to the concert.",
      "If the tickets weren't too expensive, we would go to the concert.",
      "If the tickets weren't too expensive, we'd go to the concert.",
      "If the tickets weren't very expensive, we would go to the concert.",
      "If the tickets weren't very expensive, we'd go to the concert.",
      "If the tickets weren't expensive, we would go to the concert.",
      "If the tickets weren't expensive, we'd go to the concert.",
      "If the tickets were not so expensive, we would go to the concert.",
      "If the tickets were not so expensive, we'd go to the concert.",
      "If the tickets were not too expensive, we would go to the concert.",
      "If the tickets were not too expensive, we'd go to the concert.",
      "If the tickets were not very expensive, we would go to the concert.",
      "If the tickets were not very expensive, we'd go to the concert.",
      "If the tickets were not expensive, we would go to the concert.",
      "If the tickets were not expensive, we'd go to the concert.",
      "If the tickets were cheaper, we would go to the concert.",
      "If the tickets were cheaper, we'd go to the concert.",
      "If the tickets weren't so expensive, we could go to the concert.",
      "If the tickets weren't too expensive, we could go to the concert.",
      "If the tickets weren't very expensive, we could go to the concert.",
      "If the tickets weren't expensive, we could go to the concert.",
      "If the tickets were not so expensive, we could go to the concert.",
      "If the tickets were not too expensive, we could go to the concert.",
      "If the tickets were not very expensive, we could go to the concert.",
      "If the tickets were not expensive, we could go to the concert.",
      "If the tickets were cheaper, we could go to the concert."
     ],
     "why": "Дорогие → *weren't so expensive*; не пойдём → *would go*. *tickets* — много, только were.",
     "wrong": [
      {
       "a": [
        "If the tickets wasn't so expensive, we would go to the concert.",
        "If the tickets wasn't so expensive, we'd go to the concert.",
        "If the tickets wasn't too expensive, we would go to the concert.",
        "If the tickets wasn't too expensive, we'd go to the concert.",
        "If the tickets wasn't very expensive, we would go to the concert.",
        "If the tickets wasn't very expensive, we'd go to the concert.",
        "If the tickets wasn't expensive, we would go to the concert.",
        "If the tickets wasn't expensive, we'd go to the concert.",
        "If the tickets was not so expensive, we would go to the concert.",
        "If the tickets was not so expensive, we'd go to the concert.",
        "If the tickets was not too expensive, we would go to the concert.",
        "If the tickets was not too expensive, we'd go to the concert.",
        "If the tickets was not very expensive, we would go to the concert.",
        "If the tickets was not very expensive, we'd go to the concert.",
        "If the tickets was not expensive, we would go to the concert.",
        "If the tickets was not expensive, we'd go to the concert."
       ],
       "why": "*tickets* — много билетов, а was — только с I, he, she, it. Нужно *weren't*."
      },
      {
       "a": [
        "If the tickets aren't so expensive, we will go to the concert.",
        "If the tickets aren't so expensive, we'll go to the concert.",
        "If the tickets aren't too expensive, we will go to the concert.",
        "If the tickets aren't too expensive, we'll go to the concert.",
        "If the tickets aren't very expensive, we will go to the concert.",
        "If the tickets aren't very expensive, we'll go to the concert.",
        "If the tickets aren't expensive, we will go to the concert.",
        "If the tickets aren't expensive, we'll go to the concert.",
        "If the tickets are not so expensive, we will go to the concert.",
        "If the tickets are not so expensive, we'll go to the concert.",
        "If the tickets are not too expensive, we will go to the concert.",
        "If the tickets are not too expensive, we'll go to the concert.",
        "If the tickets are not very expensive, we will go to the concert.",
        "If the tickets are not very expensive, we'll go to the concert.",
        "If the tickets are not expensive, we will go to the concert.",
        "If the tickets are not expensive, we'll go to the concert."
       ],
       "why": "Это реальное условие (1-й тип). А билеты на самом деле дорогие: *weren't … would go*."
      },
      {
       "a": [
        "If the tickets weren't so expensive, we will go to the concert.",
        "If the tickets weren't so expensive, we'll go to the concert.",
        "If the tickets weren't too expensive, we will go to the concert.",
        "If the tickets weren't too expensive, we'll go to the concert.",
        "If the tickets weren't very expensive, we will go to the concert.",
        "If the tickets weren't very expensive, we'll go to the concert.",
        "If the tickets weren't expensive, we will go to the concert.",
        "If the tickets weren't expensive, we'll go to the concert.",
        "If the tickets were not so expensive, we will go to the concert.",
        "If the tickets were not so expensive, we'll go to the concert.",
        "If the tickets were not too expensive, we will go to the concert.",
        "If the tickets were not too expensive, we'll go to the concert.",
        "If the tickets were not very expensive, we will go to the concert.",
        "If the tickets were not very expensive, we'll go to the concert.",
        "If the tickets were not expensive, we will go to the concert.",
        "If the tickets were not expensive, we'll go to the concert."
       ],
       "why": "Вторая часть тоже воображаемая: *would* go."
      }
     ],
     "other": "Схема: If the tickets weren't …, we would + глагол …",
     "retry": {
      "src": "It's very windy, so we can't go sailing.",
      "task": "Начни так: If it …",
      "answers": [
       "If it weren't so windy, we could go sailing.",
       "If it weren't so windy, we would go sailing.",
       "If it weren't very windy, we could go sailing.",
       "If it weren't very windy, we would go sailing.",
       "If it weren't too windy, we could go sailing.",
       "If it weren't too windy, we would go sailing.",
       "If it weren't windy, we could go sailing.",
       "If it weren't windy, we would go sailing.",
       "If it wasn't so windy, we could go sailing.",
       "If it wasn't so windy, we would go sailing.",
       "If it wasn't very windy, we could go sailing.",
       "If it wasn't very windy, we would go sailing.",
       "If it wasn't too windy, we could go sailing.",
       "If it wasn't too windy, we would go sailing.",
       "If it wasn't windy, we could go sailing.",
       "If it wasn't windy, we would go sailing.",
       "If it were not so windy, we could go sailing.",
       "If it were not so windy, we would go sailing.",
       "If it were not very windy, we could go sailing.",
       "If it were not very windy, we would go sailing.",
       "If it were not too windy, we could go sailing.",
       "If it were not too windy, we would go sailing.",
       "If it were not windy, we could go sailing.",
       "If it were not windy, we would go sailing.",
       "If it was not so windy, we could go sailing.",
       "If it was not so windy, we would go sailing.",
       "If it was not very windy, we could go sailing.",
       "If it was not very windy, we would go sailing.",
       "If it was not too windy, we could go sailing.",
       "If it was not too windy, we would go sailing.",
       "If it was not windy, we could go sailing.",
       "If it was not windy, we would go sailing.",
       "If it weren't so windy, we'd go sailing.",
       "If it weren't very windy, we'd go sailing.",
       "If it weren't too windy, we'd go sailing.",
       "If it weren't windy, we'd go sailing.",
       "If it wasn't so windy, we'd go sailing.",
       "If it wasn't very windy, we'd go sailing.",
       "If it wasn't too windy, we'd go sailing.",
       "If it wasn't windy, we'd go sailing.",
       "If it were not so windy, we'd go sailing.",
       "If it were not very windy, we'd go sailing.",
       "If it were not too windy, we'd go sailing.",
       "If it were not windy, we'd go sailing.",
       "If it was not so windy, we'd go sailing.",
       "If it was not very windy, we'd go sailing.",
       "If it was not too windy, we'd go sailing.",
       "If it was not windy, we'd go sailing."
      ],
      "why": "Ветрено → *weren't (wasn't) so windy*; не можем → *could go*. С it можно и were, и was.",
      "wrong": [
       {
        "a": [
         "If it isn't so windy, we can go sailing.",
         "If it isn't so windy, we will go sailing.",
         "If it isn't very windy, we can go sailing.",
         "If it isn't very windy, we will go sailing.",
         "If it isn't too windy, we can go sailing.",
         "If it isn't too windy, we will go sailing.",
         "If it isn't windy, we can go sailing.",
         "If it isn't windy, we will go sailing.",
         "If it is not so windy, we can go sailing.",
         "If it is not so windy, we will go sailing.",
         "If it is not very windy, we can go sailing.",
         "If it is not very windy, we will go sailing.",
         "If it is not too windy, we can go sailing.",
         "If it is not too windy, we will go sailing.",
         "If it is not windy, we can go sailing.",
         "If it is not windy, we will go sailing."
        ],
        "why": "Это реальное условие (1-й тип). А ветер на самом деле сильный: *If it weren't so windy, we could go*."
       },
       {
        "a": [
         "If it weren't so windy, we can go sailing.",
         "If it weren't very windy, we can go sailing.",
         "If it weren't too windy, we can go sailing.",
         "If it weren't windy, we can go sailing.",
         "If it wasn't so windy, we can go sailing.",
         "If it wasn't very windy, we can go sailing.",
         "If it wasn't too windy, we can go sailing.",
         "If it wasn't windy, we can go sailing.",
         "If it were not so windy, we can go sailing.",
         "If it were not very windy, we can go sailing.",
         "If it were not too windy, we can go sailing.",
         "If it were not windy, we can go sailing.",
         "If it was not so windy, we can go sailing.",
         "If it was not very windy, we can go sailing.",
         "If it was not too windy, we can go sailing.",
         "If it was not windy, we can go sailing."
        ],
        "why": "Вторая часть тоже воображаемая: *could* go."
       },
       {
        "a": [
         "If it were so windy, we could go sailing.",
         "If it were so windy, we would go sailing.",
         "If it were very windy, we could go sailing.",
         "If it were very windy, we would go sailing.",
         "If it were too windy, we could go sailing.",
         "If it were too windy, we would go sailing.",
         "If it were windy, we could go sailing.",
         "If it were windy, we would go sailing.",
         "If it was so windy, we could go sailing.",
         "If it was so windy, we would go sailing.",
         "If it was very windy, we could go sailing.",
         "If it was very windy, we would go sailing.",
         "If it was too windy, we could go sailing.",
         "If it was too windy, we would go sailing.",
         "If it was windy, we could go sailing.",
         "If it was windy, we would go sailing."
        ],
        "why": "Факт нужно «перевернуть»: ветрено → *weren't so windy*."
       }
      ],
      "other": "Схема: If it weren't …, we could + глагол …"
     }
    },
    {
     "src": "Advice: Don't buy those expensive trainers.",
     "task": "Дай тот же совет, начни так: If I were you, …",
     "answers": [
      "If I were you, I wouldn't buy those expensive trainers.",
      "If I were you, I would not buy those expensive trainers."
     ],
     "why": "Совет «не делай»: *If I were you, I wouldn't* + глагол.",
     "wrong": [
      {
       "a": [
        "If I was you, I wouldn't buy those expensive trainers.",
        "If I was you, I would not buy those expensive trainers."
       ],
       "why": "В совете — только *were*: If I were you."
      },
      {
       "a": [
        "If I were you, I won't buy those expensive trainers.",
        "If I were you, I will not buy those expensive trainers.",
        "If I were you, I don't buy those expensive trainers.",
        "If I were you, I do not buy those expensive trainers."
       ],
       "why": "Во второй части совета — *wouldn't* + глагол."
      },
      {
       "a": [
        "If I were you, I would buy those expensive trainers.",
        "If I were you, I'd buy those expensive trainers."
       ],
       "why": "Совет «не покупай» — значит, *wouldn't* buy."
      }
     ],
     "other": "Схема: If I were you, I wouldn't + глагол …",
     "retry": {
      "src": "Advice: Take up photography.",
      "task": "Дай тот же совет, начни так: If I were you, …",
      "answers": [
       "If I were you, I'd take up photography.",
       "If I were you, I would take up photography."
      ],
      "why": "Совет «сделай»: *If I were you, I'd* (I would) + глагол.",
      "wrong": [
       {
        "a": [
         "If I was you, I'd take up photography.",
         "If I was you, I would take up photography."
        ],
        "why": "В совете — только *were*: If I were you."
       },
       {
        "a": [
         "If I were you, I will take up photography.",
         "If I were you, I'll take up photography.",
         "If I were you, I take up photography."
        ],
        "why": "Во второй части совета — *would* ('d) + глагол."
       },
       {
        "a": [
         "If I were you, I wouldn't take up photography.",
         "If I were you, I would not take up photography."
        ],
        "why": "Совет «займись» — значит, *would* take up, без not."
       }
      ],
      "other": "Схема: If I were you, I'd + глагол …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где можно was?",
   "hint": "*was* бывает только с I, he, she, it. Совет *If I were you* — только were. Смотри, кто стоит перед were.",
   "items": [
    {
     "task": "Нажми на все were, вместо которых можно сказать was.",
     "text": "My friends were at the climbing centre yesterday. If I were you, I'd go with them next time. If my dad were less busy, he would drive us there. If it were closer, we could walk.",
     "ok": [
      21,
      31
     ],
     "notes": {
      "2": "My friends were — «друзья были»: друзей много, тут только were.",
      "10": "If I were you — совет, в нём только were.",
      "21": "my dad = he: можно и were, и was.",
      "31": "it: можно и were, и was."
     },
     "why": "*was* вместо were — только с I, he, she, it и не в совете *If I were you*.",
     "retry": {
      "task": "Нажми на все were, вместо которых можно сказать was.",
      "text": "Last summer my cousins were at a teen camp. If I were you, I'd go there too. If my sister were older, she could go with you. If the camp were cheaper, more kids would go.",
      "ok": [
       20,
       30
      ],
      "notes": {
       "4": "my cousins were — кузенов много, тут только were.",
       "11": "If I were you — совет, в нём только were.",
       "20": "my sister = she: можно и were, и was.",
       "30": "the camp = it: можно и were, и was."
      },
      "why": "*was* вместо were — только с I, he, she, it и не в совете *If I were you*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сначала часть с *if*: If + кто + *were* …, потом: *would / could* + глагол.",
   "items": [
    {
     "ru": "На твоём месте я бы не ходил на скалодром без инструктора.",
     "words": [
      "if",
      "I",
      "were",
      "you",
      "I",
      "wouldn't",
      "go",
      "to",
      "the",
      "climbing",
      "centre",
      "without",
      "an",
      "instructor"
     ],
     "extra": [
      "was"
     ],
     "answer": "If I were you, I wouldn't go to the climbing centre without an instructor.",
     "alt": [
      "I wouldn't go to the climbing centre without an instructor if I were you."
     ],
     "why": "Совет: *If I were you*, I *wouldn't* + глагол.",
     "extraWhy": {
      "was": "В совете If I were you — только *were*."
     },
     "other": "Начни с If I were you, потом: I wouldn't + глагол …",
     "retry": {
      "ru": "На твоём месте я бы записался в шахматный клуб.",
      "words": [
       "if",
       "I",
       "were",
       "you",
       "I",
       "would",
       "join",
       "the",
       "chess",
       "club"
      ],
      "extra": [
       "was"
      ],
      "answer": "If I were you, I would join the chess club.",
      "alt": [
       "I would join the chess club if I were you."
      ],
      "why": "Совет: *If I were you*, I *would* + глагол.",
      "extraWhy": {
       "was": "В совете If I were you — только *were*."
      },
      "other": "Начни с If I were you, потом: I would + глагол …"
     }
    },
    {
     "ru": "Если бы погода была лучше, мы могли бы пойти в поход.",
     "words": [
      "if",
      "the",
      "weather",
      "were",
      "better",
      "we",
      "could",
      "go",
      "hiking"
     ],
     "extra": [
      "is"
     ],
     "answer": "If the weather were better, we could go hiking.",
     "alt": [
      "We could go hiking if the weather were better."
     ],
     "why": "Погода плохая — это воображаемое: If the weather *were* better, we *could* go …",
     "extraWhy": {
      "is": "*is* — о реальном настоящем. А это воображаемое: *were*."
     },
     "other": "Схема: If + кто/что + were …, we could + глагол …",
     "retry": {
      "ru": "Если бы Кейт была здесь, она научила бы нас жонглировать.",
      "words": [
       "if",
       "Kate",
       "were",
       "here",
       "she",
       "would",
       "teach",
       "us",
       "to",
       "juggle"
      ],
      "extra": [
       "will"
      ],
      "answer": "If Kate were here, she would teach us to juggle.",
      "why": "Кейт здесь нет — это воображаемое: If Kate *were* here, she *would* teach …",
      "extraWhy": {
       "will": "*will* — для реального будущего. Во 2-м типе — *would*."
      },
      "other": "Схема: If Kate were …, she would + глагол …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь: в части с if — *were* (не am/is/are; с they, we — не was); в совете — только were; во второй части — *would* + начальная форма.",
   "items": [
    {
     "s": "If I am you, I would take up tennis.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "Совет «на твоём месте» — *If I were you*.",
     "wrong": [
      {
       "a": [
        "was"
       ],
       "why": "С I обычно можно и was, но в совете — только *were*."
      },
      {
       "a": [
        "be",
        "would be"
       ],
       "why": "Нужна форма *were*: If I were you."
      }
     ],
     "pick": {
      "5": "would + глагол во второй части — верно."
     },
     "retry": {
      "s": "If I are you, I wouldn't go skydiving.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "Совет «на твоём месте» — *If I were you*.",
      "wrong": [
       {
        "a": [
         "was"
        ],
        "why": "С I обычно можно и was, но в совете — только *were*."
       },
       {
        "a": [
         "am",
         "be"
        ],
        "why": "Это воображаемое: *If I were you*."
       }
      ],
      "pick": {
       "5": "wouldn't + глагол во второй части — верно."
      }
     }
    },
    {
     "s": "If they was in our team, we would win the cup.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "*they* — много людей, с they только *were*.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Это воображаемое — нужна прошедшая форма: *were*."
      }
     ],
     "pick": {
      "7": "would + глагол во второй части — верно."
     },
     "retry": {
      "s": "If we was older, we could go to the concert alone.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "*we* — много людей, с we только *were*.",
      "wrong": [
       {
        "a": [
         "are",
         "is"
        ],
        "why": "Это воображаемое — нужна прошедшая форма: *were*."
       }
      ],
      "pick": {
       "5": "could + глагол во второй части — верно."
      }
     }
    },
    {
     "s": "My sister is at work now. If she were here, she will help us with the tent.",
     "bad": 11,
     "fix": [
      "would",
      "could"
     ],
     "why": "Сестра на работе — это воображаемое, 2-й тип: во второй части *would*: she would help.",
     "wrong": [
      {
       "a": [
        "can",
        "shall"
       ],
       "why": "Это воображаемое: нужно *would* (или could)."
      }
     ],
     "pick": {
      "8": "were с she — верно (можно и was): сестры здесь нет, это воображаемое."
     },
     "retry": {
      "s": "It's only ten degrees today. If it were warmer, we will go swimming in the lake.",
      "bad": 10,
      "fix": [
       "would",
       "could"
      ],
      "why": "На самом деле холодно — это воображаемое, 2-й тип: во второй части *would*: we would go.",
      "wrong": [
       {
        "a": [
         "can",
         "shall"
        ],
        "why": "Это воображаемое: нужно *would* (или could)."
       }
      ],
      "pick": {
       "7": "were с it — верно (можно и was): теплее не стало, это воображаемое."
      }
     }
    },
    {
     "s": "If Ben were taller, he would played basketball for the school.",
     "bad": 6,
     "fix": [
      "play"
     ],
     "why": "После *would* — начальная форма глагола: would play.",
     "wrong": [
      {
       "a": [
        "plays",
        "playing",
        "to play"
       ],
       "why": "После would — просто начальная форма: *play*."
      }
     ],
     "pick": {
      "2": "were с he — верно (можно и was)."
     },
     "retry": {
      "s": "If I were you, I would took a map on the hike.",
      "bad": 6,
      "fix": [
       "take"
      ],
      "why": "После *would* — начальная форма глагола: would take.",
      "wrong": [
       {
        "a": [
         "takes",
         "taking",
         "taken",
         "to take"
        ],
        "why": "После would — просто начальная форма: *take*."
       }
      ],
      "pick": {
       "2": "If I were you — верно."
      }
     }
    }
   ]
  }
 ]
};
