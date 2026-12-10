/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditionals-type-1",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals (Type 1)",
 "title": "Conditionals Type 1: If you touch it, you'll get a shock.",
 "video": "10+/Conditionals type 0 and type 1.mp4",
 "memo": {
  "rule": "*Если …, то …* — о том, что *реально может случиться* сейчас или в будущем. Это 1-й тип условных предложений. Главное: после *if* — {b:настоящее время}, хотя по-русски «если *пойдёт* дождь».",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{b:if} …\n«если»",
     "*Present Simple*\nV / V-s\ndon't / doesn't + V",
     "If you {b:touch} the wire,\nЕсли ты дотронешься до провода,"
    ],
    [
     "результат\n«то»",
     "{p:will} + V\n{p:won't} + V",
     "you{p:'ll get} a shock.\nтебя ударит током."
    ]
   ]
  },
  "tables": [
   {
    "title": "Части можно менять местами",
    "head": [
     "Порядок",
     "Пример"
    ],
    "rows": [
     [
      "сначала *if*",
      "If it {b:snows}, we {p:won't go} out.\nЕсли пойдёт снег, мы не пойдём гулять."
     ],
     [
      "*if* в конце",
      "We {p:won't go} out if it {b:snows}.\nМы не пойдём гулять, если пойдёт снег."
     ]
    ]
   },
   {
    "title": "Реально или «если бы»?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:1-й тип}\nможет\nслучиться",
      "If Kate {b:misses} the bus, she{p:'ll take} a taxi.\nЕсли Кейт опоздает на автобус, она возьмёт такси."
     ],
     [
      "{r:не 1-й тип}\nвоображаем",
      "If I {b:had} wings, I {p:would} fly.\nЕсли бы у меня были крылья, я бы летал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If it will rain, we'll stay at home.",
    "good": "If it rains, we'll stay at home.",
    "why": "После *if* — настоящее время, без will."
   },
   {
    "bad": "If he don't wear a helmet, …",
    "good": "If he doesn't wear a helmet, …",
    "why": "he / she / it — *doesn't*, *-s*."
   },
   {
    "bad": "If you leave the door open, the cat run away.",
    "good": "If you leave the door open, the cat will run away.",
    "why": "В результате — *will* + V."
   }
  ],
  "remember": "В части с {b:if} — настоящее время. {p:will} — только в другой части.",
  "note": "'ll = will: you'll, we'll, she'll. won't = will not.",
  "examples": [
   {
    "en": "If you touch that wire, you'll get an electric shock.",
    "ru": "Если ты дотронешься до этого провода, тебя ударит током."
   },
   {
    "en": "If it rains tomorrow, we won't go to the mountains.",
    "ru": "Если завтра пойдёт дождь, мы не поедем в горы."
   },
   {
    "en": "Jack will hurt himself if he doesn't wear a helmet.",
    "ru": "Джек поранится, если не наденет шлем."
   },
   {
    "en": "If we get lost, we'll phone for help.",
    "ru": "Если мы заблудимся, мы позвоним и попросим помощи."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "В части с if — Present Simple (без will; he/she/it — с -s). В другой части — will / won't + глагол.",
   "items": [
    {
     "q": "If you ___ that wire, you'll get an electric shock.",
     "opts": [
      {
       "t": "touch",
       "ok": true,
       "why": "После *if* — Present Simple: *If you touch*, хотя по-русски «если дотронешься»."
      },
      {
       "t": "will touch",
       "why": "После *if* will не ставят, даже если речь о будущем. Правильно: *If you touch*."
      },
      {
       "t": "touched",
       "why": "*touched* — прошедшее время. Это реально может случиться сейчас: *If you touch*."
      }
     ],
     "retry": {
      "q": "If Mia ___ the cooker on, the soup will burn.",
      "opts": [
       {
        "t": "leaves",
        "ok": true,
        "why": "После *if* — Present Simple; Mia — она → *leaves*."
       },
       {
        "t": "will leave",
        "why": "После *if* will не ставят. Правильно: *If Mia leaves*."
       },
       {
        "t": "leave",
        "why": "Mia — она (he/she/it), нужно окончание *-s*: *leaves*."
       }
      ]
     }
    },
    {
     "q": "If you don't lock the door tonight, a burglar ___ in.",
     "opts": [
      {
       "t": "will get",
       "ok": true,
       "why": "Результат в будущем — *will* + V: *will get in*."
      },
      {
       "t": "get",
       "why": "В части с результатом нужно *will*: *a burglar will get in*."
      },
      {
       "t": "got",
       "why": "*got* — прошедшее время. Речь о сегодняшней ночи, результат — *will get*."
      }
     ],
     "retry": {
      "q": "If Ben doesn't wear his helmet tomorrow, his mum ___ angry.",
      "opts": [
       {
        "t": "will be",
        "ok": true,
        "why": "Результат в будущем — *will* + V: *will be angry*."
       },
       {
        "t": "is",
        "why": "Речь о завтрашнем дне — в результате нужно *will be*."
       },
       {
        "t": "be",
        "why": "Одно *be* без will здесь не годится: *will be angry*."
       }
      ]
     }
    },
    {
     "q": "If it ___ tomorrow, we won't go to the mountains.",
     "opts": [
      {
       "t": "snows",
       "ok": true,
       "why": "После *if* — Present Simple; it → *snows*."
      },
      {
       "t": "will snow",
       "why": "После *if* will не ставят, хотя речь о завтра: *If it snows*."
      },
      {
       "t": "snow",
       "why": "it — с окончанием *-s*: *snows*."
      }
     ],
     "retry": {
      "q": "If Dad ___ home late tonight, I'll lock the door myself.",
      "opts": [
       {
        "t": "gets",
        "ok": true,
        "why": "После *if* — Present Simple; Dad — он → *gets*."
       },
       {
        "t": "will get",
        "why": "После *if* will не ставят: *If Dad gets*."
       },
       {
        "t": "get",
        "why": "Dad — он (he), нужно окончание *-s*: *gets*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что будет, если…",
   "say": "Соедини условие с результатом, чтобы получилось логично.",
   "hint": "Подумай, что из чего реально может получиться. Условие — с if, результат — с will / won't.",
   "items": [
    {
     "pairs": [
      {
       "l": "If you swim too far from the beach,",
       "r": "the lifeguard will call you back.",
       "why": "Заплывёшь далеко — спасатель позовёт обратно."
      },
      {
       "l": "If you touch the hot iron,",
       "r": "you'll burn your hand.",
       "why": "Тронешь горячий утюг — обожжёшь руку."
      },
      {
       "l": "If we get lost in the forest,",
       "r": "we'll phone for help.",
       "why": "Заблудимся — позвоним и попросим помощи."
      },
      {
       "l": "If Jack doesn't wear his helmet,",
       "r": "his mum won't let him ride his bike.",
       "why": "Не наденет шлем — мама не разрешит кататься."
      },
      {
       "l": "If it gets dark,",
       "r": "we'll switch on our torches.",
       "why": "Стемнеет — включим фонарики."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If you leave the tap on,",
        "r": "the bathroom will flood.",
        "why": "Оставишь кран открытым — ванную затопит."
       },
       {
        "l": "If you don't put on sun cream,",
        "r": "you'll get sunburnt.",
        "why": "Не намажешься кремом — обгоришь."
       },
       {
        "l": "If a stranger knocks at the door,",
        "r": "I won't open it.",
        "why": "Постучит незнакомец — я не открою."
       },
       {
        "l": "If the smoke alarm goes off,",
        "r": "we'll leave the building at once.",
        "why": "Сработает пожарная сигнализация — сразу выйдем из здания."
       },
       {
        "l": "If Kate walks home alone at night,",
        "r": "her parents will worry.",
        "why": "Пойдёт ночью домой одна — родители будут волноваться."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения ('ll, won't, doesn't) тоже засчитаем.",
   "hint": "Часть с if — Present Simple (don't / doesn't в отрицании). Другая часть — will / won't + V.",
   "items": [
    {
     "q": "If you ___ (leave) your bike unlocked, someone will steal it.",
     "answers": [
      "leave"
     ],
     "why": "После *if* — Present Simple: *If you leave*.",
     "wrong": [
      {
       "a": [
        "will leave"
       ],
       "why": "После *if* will не ставят: *If you leave*."
      },
      {
       "a": [
        "left"
       ],
       "why": "*left* — прошедшее. Речь о реальном будущем: *If you leave*."
      },
      {
       "a": [
        "leaves"
       ],
       "why": "you — без окончания -s: *leave*."
      }
     ],
     "other": "После if — Present Simple.",
     "retry": {
      "q": "If Sam ___ (forget) his keys again, he'll have to wait outside.",
      "answers": [
       "forgets"
      ],
      "why": "После *if* — Present Simple; Sam — он → *forgets*.",
      "wrong": [
       {
        "a": [
         "will forget"
        ],
        "why": "После *if* will не ставят: *If Sam forgets*."
       },
       {
        "a": [
         "forget"
        ],
        "why": "Sam — он (he), нужно *-s*: *forgets*."
       },
       {
        "a": [
         "forgot"
        ],
        "why": "*forgot* — прошедшее. Речь о будущем: *forgets*."
       }
      ],
      "other": "После if — Present Simple."
     }
    },
    {
     "q": "If Grandma climbs onto that old chair, she ___ (fall).",
     "answers": [
      "will fall",
      "'ll fall"
     ],
     "why": "Результат в будущем — *will* + V: *will fall*.",
     "wrong": [
      {
       "a": [
        "falls",
        "fall"
       ],
       "why": "Это предсказание о будущем — нужно *will*: *will fall*."
      },
      {
       "a": [
        "will falls",
        "will fell",
        "will falling"
       ],
       "why": "После will — глагол в начальной форме: *will fall*."
      },
      {
       "a": [
        "would fall"
       ],
       "why": "*would* — для воображаемого («упала бы»). А это реально может случиться: *will fall*."
      }
     ],
     "other": "В результате — will + V.",
     "retry": {
      "q": "If Leo eats those wild mushrooms, he ___ (get) ill.",
      "answers": [
       "will get",
       "'ll get"
      ],
      "why": "Результат в будущем — *will* + V: *will get*.",
      "wrong": [
       {
        "a": [
         "gets",
         "get"
        ],
        "why": "Это предсказание о будущем — нужно *will*: *will get*."
       },
       {
        "a": [
         "will gets",
         "will got",
         "will getting"
        ],
        "why": "После will — глагол в начальной форме: *will get*."
       },
       {
        "a": [
         "would get"
        ],
        "why": "*would* — для воображаемого («заболел бы»). А это реально может случиться: *will get*."
       }
      ],
      "other": "В результате — will + V."
     }
    },
    {
     "q": "If you wear a seatbelt, you ___ (not/get) badly hurt in an accident.",
     "answers": [
      "won't get",
      "will not get"
     ],
     "why": "Результат с отрицанием — *won't* + V: *won't get*.",
     "wrong": [
      {
       "a": [
        "don't get",
        "do not get",
        "doesn't get",
        "does not get"
       ],
       "why": "В результате нужно *will*: отрицание — *won't get*."
      },
      {
       "a": [
        "won't gets",
        "won't got",
        "will not gets"
       ],
       "why": "После won't — глагол в начальной форме: *won't get*."
      },
      {
       "a": [
        "will get"
       ],
       "why": "В скобках *not* — нужно отрицание: *won't get*."
      }
     ],
     "other": "Результат: won't + V.",
     "retry": {
      "q": "If we take a map, we ___ (not/get) lost.",
      "answers": [
       "won't get",
       "will not get"
      ],
      "why": "Результат с отрицанием — *won't* + V: *won't get*.",
      "wrong": [
       {
        "a": [
         "don't get",
         "do not get",
         "doesn't get",
         "does not get"
        ],
        "why": "В результате нужно *will*: отрицание — *won't get*."
       },
       {
        "a": [
         "won't gets",
         "won't got",
         "will not gets"
        ],
        "why": "После won't — глагол в начальной форме: *won't get*."
       },
       {
        "a": [
         "will get"
        ],
        "why": "В скобках *not* — нужно отрицание: *won't get*."
       }
      ],
      "other": "Результат: won't + V."
     }
    },
    {
     "q": "If Tom ___ (not/listen) to the instructor, he'll have an accident.",
     "answers": [
      "doesn't listen",
      "does not listen"
     ],
     "why": "После *if* — Present Simple; Tom — он → *doesn't listen*.",
     "wrong": [
      {
       "a": [
        "won't listen",
        "will not listen"
       ],
       "why": "После *if* will (won't) не ставят: *doesn't listen*."
      },
      {
       "a": [
        "don't listen",
        "do not listen"
       ],
       "why": "Tom — он (he) → *doesn't*."
      },
      {
       "a": [
        "didn't listen",
        "did not listen",
        "doesn't listens",
        "does not listens"
       ],
       "why": "Нужно настоящее время: *doesn't listen* (после doesn't — без -s)."
      }
     ],
     "other": "После if — doesn't / don't + V.",
     "retry": {
      "q": "If you ___ (not/switch) off the cooker, the kitchen will fill with smoke.",
      "answers": [
       "don't switch",
       "do not switch"
      ],
      "why": "После *if* — Present Simple; you → *don't switch*.",
      "wrong": [
       {
        "a": [
         "won't switch",
         "will not switch"
        ],
        "why": "После *if* will (won't) не ставят: *don't switch*."
       },
       {
        "a": [
         "doesn't switch",
         "does not switch"
        ],
        "why": "you → *don't* (doesn't — для he/she/it)."
       },
       {
        "a": [
         "didn't switch",
         "did not switch"
        ],
        "why": "Нужно настоящее время: *don't switch*."
       }
      ],
      "other": "После if — don't / doesn't + V."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Перед походом",
   "hint": "В части с if — настоящее время, без will. В другой части — will / 'll.",
   "items": [
    {
     "names": [
      "Ben",
      "Mum"
     ],
     "scene": "Бен с друзьями завтра идёт в поход в горы. Мама волнуется.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, we're going hiking in the mountains tomorrow."
      },
      {
       "who": 1,
       "t": "OK, but if it ___, you'll come home at once.",
       "opts": [
        {
         "t": "rains",
         "ok": true,
         "why": "После *if* — Present Simple: *if it rains*."
        },
        {
         "t": "will rain",
         "why": "После *if* will не ставят: *if it rains*."
        },
        {
         "t": "rain",
         "why": "it — с окончанием *-s*: *rains*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry. If it starts raining, we ___ in the hut.",
       "opts": [
        {
         "t": "will stay",
         "ok": true,
         "why": "Результат — *will* + V: *we'll stay*."
        },
        {
         "t": "stayed",
         "why": "*stayed* — прошедшее. Речь о завтра: *we'll stay*."
        },
        {
         "t": "stays",
         "why": "we — без -s, и в результате нужно will: *we'll stay*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And take your phone. If you get lost, you ___ us.",
       "opts": [
        {
         "t": "will call",
         "ok": true,
         "why": "Результат — *will* + V: *you'll call*."
        },
        {
         "t": "called",
         "why": "*called* — прошедшее. Речь о будущем: *you'll call*."
        },
        {
         "t": "calls",
         "why": "you — без -s, и в результате нужно will: *you'll call*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sure. And if I ___ my phone, Alex has got his.",
       "opts": [
        {
         "t": "lose",
         "ok": true,
         "why": "После *if* — Present Simple: *if I lose*."
        },
        {
         "t": "will lose",
         "why": "После *if* will не ставят: *if I lose*."
        },
        {
         "t": "lost",
         "why": "*lost* — прошедшее. Речь о будущем: *if I lose*."
        }
       ]
      }
     ],
     "why": "После if — Present Simple (rains, lose), в другой части — will ('ll stay, 'll call).",
     "retry": {
      "names": [
       "Lucy",
       "Dad"
      ],
      "scene": "Люси хочет поехать в парк на велосипеде. Папа даёт советы.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, can I ride my bike to the park?"
       },
       {
        "who": 1,
        "t": "Yes, but if you ___ your helmet, you'll be safer.",
        "opts": [
         {
          "t": "wear",
          "ok": true,
          "why": "После *if* — Present Simple: *if you wear*."
         },
         {
          "t": "will wear",
          "why": "После *if* will не ставят: *if you wear*."
         },
         {
          "t": "wore",
          "why": "*wore* — прошедшее. Речь о сегодняшней поездке: *if you wear*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. If the roads are busy, I ___ on the cycle path.",
        "opts": [
         {
          "t": "will ride",
          "ok": true,
          "why": "Результат — *will* + V: *I'll ride*."
         },
         {
          "t": "rides",
          "why": "I — без -s, и в результате нужно will: *I'll ride*."
         },
         {
          "t": "rode",
          "why": "*rode* — прошедшее. Речь о будущем: *I'll ride*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good. If you ___ home by six, I won't worry.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "После *if* — Present Simple: *if you are home*."
         },
         {
          "t": "will be",
          "why": "После *if* will не ставят: *if you are home*."
         },
         {
          "t": "were",
          "why": "*were* — прошедшее. Речь о реальном вечере сегодня: *if you are*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry, Dad! If I'm late, I ___ you.",
        "opts": [
         {
          "t": "will text",
          "ok": true,
          "why": "Результат — *will* + V: *I'll text*."
         },
         {
          "t": "text",
          "why": "В результате нужно *will*: *I'll text you*."
         },
         {
          "t": "texted",
          "why": "*texted* — прошедшее. Речь о будущем: *I'll text*."
         }
        ]
       }
      ],
      "why": "После if — Present Simple (wear, are), в другой части — will ('ll ride, 'll text)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "if + Present Simple, will / won't + V. Часть с if может стоять и в начале, и в конце.",
   "items": [
    {
     "ru": "Если ты оставишь окно открытым, в дом залезет вор.",
     "words": [
      "if",
      "you",
      "leave",
      "the",
      "window",
      "open",
      "a",
      "burglar",
      "will",
      "get",
      "in"
     ],
     "extra": [
      "leaves"
     ],
     "answer": "If you leave the window open, a burglar will get in.",
     "alt": [
      "A burglar will get in if you leave the window open."
     ],
     "why": "Условие: *if you leave* (Present Simple), результат: *will get in*.",
     "extraWhy": {
      "leaves": "you — без окончания -s: *you leave*."
     },
     "other": "Схема: If + кто + Present Simple, кто + will + V.",
     "retry": {
      "ru": "Если Ник перейдёт дорогу на красный, полицейский его остановит.",
      "words": [
       "if",
       "Nick",
       "crosses",
       "the",
       "road",
       "on",
       "red",
       "the",
       "police",
       "officer",
       "will",
       "stop",
       "him"
      ],
      "extra": [
       "cross"
      ],
      "answer": "If Nick crosses the road on red, the police officer will stop him.",
      "alt": [
       "The police officer will stop him if Nick crosses the road on red."
      ],
      "why": "Условие: *if Nick crosses* (Present Simple, -es), результат: *will stop*.",
      "extraWhy": {
       "cross": "Nick — он (he), нужно *crosses*."
      },
      "other": "Схема: If + кто + Present Simple, кто + will + V."
     }
    },
    {
     "ru": "Мы не пойдём купаться, если море будет бурным.",
     "words": [
      "we",
      "won't",
      "go",
      "swimming",
      "if",
      "the",
      "sea",
      "is",
      "rough"
     ],
     "extra": [
      "will"
     ],
     "answer": "We won't go swimming if the sea is rough.",
     "alt": [
      "If the sea is rough, we won't go swimming."
     ],
     "why": "Результат: *won't go*, условие: *if the sea is* (Present Simple), хотя по-русски «будет».",
     "extraWhy": {
      "will": "После *if* will не ставят: *if the sea is rough*, хотя по-русски «будет бурным»."
     },
     "other": "Схема: кто + won't + V + if + кто + Present Simple.",
     "retry": {
      "ru": "Я позвоню в пожарную службу, если увижу дым.",
      "words": [
       "I'll",
       "call",
       "the",
       "fire",
       "brigade",
       "if",
       "I",
       "see",
       "smoke"
      ],
      "extra": [
       "will"
      ],
      "answer": "I'll call the fire brigade if I see smoke.",
      "alt": [
       "If I see smoke, I'll call the fire brigade."
      ],
      "why": "Результат: *I'll call*, условие: *if I see* (Present Simple), хотя по-русски «увижу».",
      "extraWhy": {
       "will": "После *if* will не ставят: *if I see smoke*, хотя по-русски «увижу»."
      },
      "other": "Схема: кто + will + V + if + кто + Present Simple."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: нет ли will после if? Есть ли -s у he / she / it? Есть ли will в результате?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If you touch the wire, you'll get a shock.",
       "ok": true,
       "why": "*If you touch* — Present Simple, *you'll get* — will + V. Всё верно.",
       "brief": "Схема соблюдена."
      },
      {
       "s": "If it will snow tomorrow, the school will close.",
       "ok": false,
       "why": "После *if* will не ставят: *If it snows tomorrow*.",
       "brief": "Нужно: If it snows."
      },
      {
       "s": "If Anna doesn't take an umbrella, she'll get wet.",
       "ok": true,
       "why": "*doesn't take* — Present Simple, *she'll get* — will + V. Всё верно.",
       "brief": "Схема соблюдена."
      },
      {
       "s": "If he forget his phone, his mum will worry.",
       "ok": false,
       "why": "he — с окончанием -s: *If he forgets*.",
       "brief": "Нужно: he forgets."
      },
      {
       "s": "The dog will bite you if you pull its tail.",
       "ok": true,
       "why": "*will bite* — результат, *if you pull* — Present Simple. Часть с if может стоять в конце. Всё верно.",
       "brief": "Схема соблюдена."
      }
     ],
     "why": "if + Present Simple (без will), результат — will / won't + V.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If you eat that old fish, you'll be ill.",
        "ok": true,
        "why": "*If you eat* — Present Simple, *you'll be* — will + V. Всё верно.",
        "brief": "Схема соблюдена."
       },
       {
        "s": "If the sea is rough, we won't swim.",
        "ok": true,
        "why": "*If the sea is* — Present Simple, *won't swim* — will not + V. Всё верно.",
        "brief": "Схема соблюдена."
       },
       {
        "s": "If she will call me, I'll tell her the news.",
        "ok": false,
        "why": "После *if* will не ставят: *If she calls me*.",
        "brief": "Нужно: If she calls."
       },
       {
        "s": "If Max doesn't hurry, he miss the bus.",
        "ok": false,
        "why": "В результате нужно will: *he'll miss the bus*.",
        "brief": "Нужно: he'll miss."
       },
       {
        "s": "I'll lock the door if you go out.",
        "ok": true,
        "why": "*I'll lock* — результат, *if you go* — Present Simple. Всё верно.",
        "brief": "Схема соблюдена."
       }
      ],
      "why": "if + Present Simple (без will), результат — will / won't + V."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Два предложения — в одно",
   "say": "Составь одно предложение с if. Сокращения ('ll, don't, won't) тоже засчитаем.",
   "hint": "«Maybe … will …» в части с if превращается в Present Simple: Maybe it will rain → If it rains.",
   "items": [
    {
     "src": "Maybe it will rain. Then we'll stay at home.",
     "task": "Начни с *If it…*",
     "answers": [
      "If it rains, we'll stay at home.",
      "If it rains, we will stay at home."
     ],
     "why": "После *if* — Present Simple: *If it rains*, результат — *we'll stay*.",
     "wrong": [
      {
       "a": [
        "If it will rain, we'll stay at home.",
        "If it will rain, we will stay at home."
       ],
       "why": "После *if* will не ставят: *If it rains*."
      },
      {
       "a": [
        "If it rain, we'll stay at home.",
        "If it rain, we will stay at home."
       ],
       "why": "it — с окончанием -s: *If it rains*."
      }
     ],
     "other": "Нужно: If it rains, we'll stay at home.",
     "retry": {
      "src": "Maybe Kate will miss the last bus. Then she'll take a taxi.",
      "task": "Начни с *If Kate…*",
      "answers": [
       "If Kate misses the last bus, she'll take a taxi.",
       "If Kate misses the last bus, she will take a taxi."
      ],
      "why": "После *if* — Present Simple: *If Kate misses*, результат — *she'll take*.",
      "wrong": [
       {
        "a": [
         "If Kate will miss the last bus, she'll take a taxi.",
         "If Kate will miss the last bus, she will take a taxi."
        ],
        "why": "После *if* will не ставят: *If Kate misses*."
       },
       {
        "a": [
         "If Kate miss the last bus, she'll take a taxi.",
         "If Kate miss the last bus, she will take a taxi."
        ],
        "why": "Kate — она, нужно *misses*."
       }
      ],
      "other": "Нужно: If Kate misses the last bus, she'll take a taxi."
     }
    },
    {
     "src": "Maybe we won't take a map. Then we'll get lost.",
     "task": "Начни с *If we…*",
     "answers": [
      "If we don't take a map, we'll get lost.",
      "If we don't take a map, we will get lost.",
      "If we do not take a map, we'll get lost.",
      "If we do not take a map, we will get lost."
     ],
     "why": "Отрицание после *if* — *don't* + V: *If we don't take*, результат — *we'll get lost*.",
     "wrong": [
      {
       "a": [
        "If we won't take a map, we'll get lost.",
        "If we won't take a map, we will get lost.",
        "If we will not take a map, we'll get lost.",
        "If we will not take a map, we will get lost."
       ],
       "why": "После *if* won't не ставят: *If we don't take*."
      },
      {
       "a": [
        "If we doesn't take a map, we'll get lost.",
        "If we doesn't take a map, we will get lost.",
        "If we does not take a map, we'll get lost.",
        "If we does not take a map, we will get lost."
       ],
       "why": "we → *don't* (doesn't — для he/she/it)."
      }
     ],
     "other": "Нужно: If we don't take a map, we'll get lost.",
     "retry": {
      "src": "Maybe Sam won't wear a helmet. Then he'll hurt his head.",
      "task": "Начни с *If Sam…*",
      "answers": [
       "If Sam doesn't wear a helmet, he'll hurt his head.",
       "If Sam doesn't wear a helmet, he will hurt his head.",
       "If Sam does not wear a helmet, he'll hurt his head.",
       "If Sam does not wear a helmet, he will hurt his head."
      ],
      "why": "Отрицание после *if* — *doesn't* + V: *If Sam doesn't wear*, результат — *he'll hurt*.",
      "wrong": [
       {
        "a": [
         "If Sam won't wear a helmet, he'll hurt his head.",
         "If Sam won't wear a helmet, he will hurt his head.",
         "If Sam will not wear a helmet, he'll hurt his head.",
         "If Sam will not wear a helmet, he will hurt his head."
        ],
        "why": "После *if* won't не ставят: *If Sam doesn't wear*."
       },
       {
        "a": [
         "If Sam don't wear a helmet, he'll hurt his head.",
         "If Sam don't wear a helmet, he will hurt his head.",
         "If Sam do not wear a helmet, he'll hurt his head.",
         "If Sam do not wear a helmet, he will hurt his head."
        ],
        "why": "Sam — он → *doesn't*."
       }
      ],
      "other": "Нужно: If Sam doesn't wear a helmet, he'll hurt his head."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишние will",
   "hint": "will нужен в результате, но не в части с if.",
   "items": [
    {
     "text": "If it will rain tomorrow, we will stay at home. If Dad will come home early, he will make pizza. We will watch a film if we will have time.",
     "ok": [
      2,
      12,
      27
     ],
     "notes": {
      "6": "Это результат — здесь will нужен: *we will stay*.",
      "17": "Это результат — здесь will нужен: *he will make*.",
      "21": "Это результат — здесь will нужен: *We will watch*."
     },
     "task": "Ученик ошибся: нажми на все *will*, которые стоят не на своём месте.",
     "why": "В части с if — Present Simple: if it rains, if Dad comes, if we have. will — только в результате.",
     "retry": {
      "text": "If the sea will be calm, we will go sailing. Mum will make sandwiches if she will have time. If you will forget your life jacket, the instructor won't let you on the boat.",
      "ok": [
       3,
       16,
       21
      ],
      "notes": {
       "7": "Это результат — здесь will нужен: *we will go*.",
       "11": "Это результат — здесь will нужен: *Mum will make*.",
       "28": "Это результат — здесь won't нужен: *won't let*."
      },
      "task": "Ученик ошибся: нажми на все *will*, которые стоят не на своём месте.",
      "why": "В части с if — Present Simple: if the sea is, if she has, if you forget. will — только в результате."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильный вариант (можно два слова).",
   "hint": "if + Present Simple (he/she/it — с -s), результат — will + V.",
   "items": [
    {
     "s": "If Kate forget her phone, her parents will worry.",
     "bad": 2,
     "fix": [
      "forgets"
     ],
     "why": "После *if* — Present Simple; Kate — она → *forgets*.",
     "wrong": [
      {
       "a": [
        "will forget"
       ],
       "why": "После *if* will не ставят: *forgets*."
      },
      {
       "a": [
        "forgot"
       ],
       "why": "Нужно настоящее время: *forgets*."
      }
     ],
     "retry": {
      "s": "If the baby touch the cooker, he'll burn his hand.",
      "bad": 3,
      "fix": [
       "touches"
      ],
      "why": "После *if* — Present Simple; the baby — он → *touches*.",
      "wrong": [
       {
        "a": [
         "will touch"
        ],
        "why": "После *if* will не ставят: *touches*."
       },
       {
        "a": [
         "touchs",
         "touched"
        ],
        "why": "Нужно *touches* (после ch — -es)."
       }
      ]
     }
    },
    {
     "s": "If we don't leave now, we miss the last train.",
     "bad": 6,
     "fix": [
      "will miss",
      "'ll miss"
     ],
     "why": "Результат в будущем — *will* + V: *will miss*.",
     "wrong": [
      {
       "a": [
        "missed",
        "misses"
       ],
       "why": "Нужно будущее: *will miss*."
      },
      {
       "a": [
        "would miss"
       ],
       "why": "*would* — для воображаемого. Это реально может случиться: *will miss*."
      }
     ],
     "retry": {
      "s": "If you open the door to strangers, your mum be angry.",
      "bad": 9,
      "fix": [
       "will be",
       "'ll be"
      ],
      "why": "Результат в будущем — *will* + V: *will be*.",
      "wrong": [
       {
        "a": [
         "is",
         "was"
        ],
        "why": "Нужно будущее: *will be*."
       },
       {
        "a": [
         "would be"
        ],
        "why": "*would* — для воображаемого. Это реально может случиться: *will be*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "1-й тип — о том, что реально может случиться: if + Present Simple, will + V.",
   "items": [
    {
     "q": "Какое предложение — не 1-й тип (не о реальной ситуации)?",
     "cards": [
      {
       "t": "If I had wings, I would fly to school.",
       "ok": true,
       "why": "Крыльев нет — это воображаемая ситуация: *had … would*. Это уже не 1-й тип."
      },
      {
       "t": "If it rains, we'll stay in.",
       "why": "Дождь реально может пойти: *rains … 'll stay*. Это 1-й тип."
      },
      {
       "t": "If you hurry, you'll catch the bus.",
       "why": "Успеть на автобус реально: *hurry … 'll catch*. Это 1-й тип."
      },
      {
       "t": "If she calls, I'll answer.",
       "why": "Она реально может позвонить: *calls … 'll answer*. Это 1-й тип."
      }
     ],
     "why": "1-й тип — реальная, вероятная ситуация: if + Present Simple, will + V. Если мы только воображаем (had … would) — это не 1-й тип.",
     "retry": {
      "q": "Какое предложение — не 1-й тип (не о реальной ситуации)?",
      "cards": [
       {
        "t": "If I lived on the moon, I would never go to school.",
        "ok": true,
        "why": "Жить на Луне — воображаемая ситуация: *lived … would*. Это уже не 1-й тип."
       },
       {
        "t": "If the bus is late, I'll walk.",
        "why": "Автобус реально может опоздать: *is … 'll walk*. Это 1-й тип."
       },
       {
        "t": "If we leave now, we'll be on time.",
        "why": "Выйти сейчас — реально: *leave … 'll be*. Это 1-й тип."
       },
       {
        "t": "If Tom wins, he'll get a medal.",
        "why": "Том реально может выиграть: *wins … 'll get*. Это 1-й тип."
       }
      ],
      "why": "1-й тип — реальная, вероятная ситуация: if + Present Simple, will + V. Если мы только воображаем (lived … would) — это не 1-й тип."
     }
    }
   ]
  }
 ]
};
