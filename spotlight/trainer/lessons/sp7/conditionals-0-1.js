/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-conditionals-0-1",
 "grade": 7,
 "group": "10+",
 "module": "Module 5 · What the future holds",
 "topic": "Conditionals (Type 0)",
 "title": "Conditionals 0 и 1: If you heat ice, it melts. If it rains, we'll stay.",
 "video": "10+/Conditionals type 0 and type 1.mp4",
 "memo": {
  "rule": "Предложение с *if* («если») бывает двух видов. *Тип 0* — так бывает *всегда*: факты, законы природы. *Тип 1* — что *может случиться* в будущем.",
  "table": {
   "head": [
    "",
    "Часть с if",
    "Результат"
   ],
   "rows": [
    [
     "Тип 0\nвсегда",
     "If + {b:Present Simple}\nIf you {b:heat} ice,\nЕсли нагреть лёд,",
     "{b:Present Simple}\nit {b:melts}.\nон тает."
    ],
    [
     "Тип 1\nв будущем",
     "If + {b:Present Simple}\nIf it {b:rains} tomorrow,\nЕсли завтра пойдёт дождь,",
     "{o:will} + глагол\nwe {o:will stay} at home.\nмы останемся дома."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "If it will rain, we will stay at home.",
    "good": "If it rains, we will stay at home.",
    "why": "После *if* — Present Simple, даже если речь о будущем."
   },
   {
    "bad": "If you don't water plants, they dies.",
    "good": "If you don't water plants, they die.",
    "why": "Тип 0 — обычный Present Simple: they *die*, it *dies*."
   },
   {
    "bad": "If I see Tom tomorrow, I give him the book.",
    "good": "If I see Tom tomorrow, I'll give him the book.",
    "why": "Тип 1 — результат в будущем: *will* + глагол."
   }
  ],
  "remember": "В части с *if* {r:will} не ставим никогда. {o:will} — только в результате, в типе 1.",
  "note": "'ll = will: I'll, you'll, we'll, it'll.",
  "examples": [
   {
    "en": "If you heat water to 100 degrees, it boils.",
    "ru": "Если нагреть воду до 100 градусов, она закипает. (тип 0)"
   },
   {
    "en": "If you mix blue and yellow, you get green.",
    "ru": "Если смешать синий и жёлтый, получится зелёный. (тип 0)"
   },
   {
    "en": "If it's sunny tomorrow, we'll go to the beach.",
    "ru": "Если завтра будет солнечно, мы пойдём на пляж. (тип 1)"
   },
   {
    "en": "If robots do the housework, people will have more free time.",
    "ru": "Если роботы будут делать работу по дому, у людей будет больше свободного времени. (тип 1)"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "В части с if — Present Simple. Результат: всегда так бывает — Present Simple, в будущем — will + глагол.",
   "items": [
    {
     "q": "If you heat ice, it ___.",
     "opts": [
      {
       "t": "melts",
       "ok": true,
       "why": "Так бывает всегда — тип 0: Present Simple *melts* (it — с -s)."
      },
      {
       "t": "melted",
       "why": "*melted* — прошлое. А это факт, который верен всегда: *melts*."
      },
      {
       "t": "will melts",
       "why": "После will глагол без -s. А для факта проще всего Present Simple: *melts*."
      }
     ],
     "retry": {
      "q": "If you mix red and white paint, you ___ pink.",
      "opts": [
       {
        "t": "get",
        "ok": true,
        "why": "Так бывает всегда — тип 0: Present Simple *get*."
       },
       {
        "t": "got",
        "why": "*got* — прошлое. А это факт, который верен всегда: *get*."
       },
       {
        "t": "will gets",
        "why": "После will глагол без -s. А для факта проще всего Present Simple: *get*."
       }
      ]
     }
    },
    {
     "q": "If it ___ tomorrow, we'll stay at home and play board games.",
     "opts": [
      {
       "t": "rains",
       "ok": true,
       "why": "Часть с if — Present Simple, даже о будущем: *rains*."
      },
      {
       "t": "will rain",
       "why": "В части с if *will* не ставим — там Present Simple: *rains*."
      },
      {
       "t": "rained",
       "why": "*rained* — прошлое. А речь о завтрашнем дне: if it *rains*."
      }
     ],
     "retry": {
      "q": "If the weather ___ nice on Saturday, we'll have a picnic.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "Часть с if — Present Simple, даже о будущем: *is*."
       },
       {
        "t": "will be",
        "why": "В части с if *will* не ставим — там Present Simple: *is*."
       },
       {
        "t": "was",
        "why": "*was* — прошлое. А речь о субботе, которая впереди: if the weather *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Законы природы",
   "say": "Соедини начало и конец.",
   "hint": "Это тип 0 — так бывает всегда. В обеих частях Present Simple.",
   "items": [
    {
     "pairs": [
      {
       "l": "If you heat water to 100 degrees,",
       "r": "it boils.",
       "why": "Вода закипает при 100 градусах — факт: it *boils*."
      },
      {
       "l": "If you put oil in water,",
       "r": "it floats.",
       "why": "Масло всегда остаётся на поверхности воды: it *floats*."
      },
      {
       "l": "If plants don't get water,",
       "r": "they die.",
       "why": "Без воды растения погибают — факт: they *die*."
      },
      {
       "l": "If you drop a glass,",
       "r": "it breaks.",
       "why": "Стакан разбивается — так бывает всегда: it *breaks*."
      },
      {
       "l": "If you mix blue and yellow,",
       "r": "you get green.",
       "why": "Синий + жёлтый = зелёный: you *get* green."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If you freeze water,",
        "r": "it turns into ice.",
        "why": "Замёрзшая вода становится льдом: it *turns* into ice."
       },
       {
        "l": "If you heat chocolate,",
        "r": "it melts.",
        "why": "Шоколад от тепла тает: it *melts*."
       },
       {
        "l": "If you don't eat,",
        "r": "you get hungry.",
        "why": "Без еды становишься голодным: you *get* hungry."
       },
       {
        "l": "If you mix red and yellow,",
        "r": "you get orange.",
        "why": "Красный + жёлтый = оранжевый."
       },
       {
        "l": "If the sun goes down,",
        "r": "it gets dark.",
        "why": "Солнце садится — темнеет: it *gets* dark."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "Часть с if — всегда Present Simple. Результат в будущем — will + глагол.",
   "items": [
    {
     "q": "If you ___ (not / water) plants, they die.",
     "answers": [
      "don't water",
      "do not water"
     ],
     "why": "Часть с if — Present Simple, отрицание с you: *don't water*.",
     "wrong": [
      {
       "a": [
        "won't water",
        "will not water"
       ],
       "why": "В части с if *will* не ставим — там Present Simple: *don't water*."
      },
      {
       "a": [
        "doesn't water",
        "does not water"
       ],
       "why": "С *you* — don't: *don't water*."
      }
     ],
     "retry": {
      "q": "If you ___ (not / eat) breakfast, you get hungry before lunch.",
      "answers": [
       "don't eat",
       "do not eat"
      ],
      "why": "Часть с if — Present Simple, отрицание с you: *don't eat*.",
      "wrong": [
       {
        "a": [
         "won't eat",
         "will not eat"
        ],
        "why": "В части с if *will* не ставим — там Present Simple: *don't eat*."
       },
       {
        "a": [
         "doesn't eat",
         "does not eat"
        ],
        "why": "С *you* — don't: *don't eat*."
       }
      ]
     }
    },
    {
     "q": "If we ___ (leave) now, we'll catch the bus.",
     "answers": [
      "leave"
     ],
     "why": "Часть с if — Present Simple, даже о будущем: *leave*.",
     "wrong": [
      {
       "a": [
        "will leave",
        "'ll leave"
       ],
       "why": "В части с if *will* не ставим — там Present Simple: *leave*."
      },
      {
       "a": [
        "leaves"
       ],
       "why": "С *we* — без -s: *leave*."
      }
     ],
     "retry": {
      "q": "If we ___ (take) a taxi, we'll get there on time.",
      "answers": [
       "take"
      ],
      "why": "Часть с if — Present Simple, даже о будущем: *take*.",
      "wrong": [
       {
        "a": [
         "will take",
         "'ll take"
        ],
        "why": "В части с if *will* не ставим — там Present Simple: *take*."
       },
       {
        "a": [
         "takes"
        ],
        "why": "С *we* — без -s: *take*."
       }
      ]
     }
    },
    {
     "q": "If it's sunny on Sunday, we ___ (go) to the beach.",
     "answers": [
      "will go",
      "'ll go"
     ],
     "why": "Результат в будущем (в воскресенье) — тип 1: *will go*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Речь о конкретном будущем (Sunday) — в результате нужен *will*: *will go*."
      },
      {
       "a": [
        "went"
       ],
       "why": "*went* — прошлое. А воскресенье впереди: *will go*."
      }
     ],
     "retry": {
      "q": "If the robot works, Sam ___ (win) the science competition.",
      "answers": [
       "will win",
       "'ll win"
      ],
      "why": "Результат в будущем — тип 1: *will win*.",
      "wrong": [
       {
        "a": [
         "wins"
        ],
        "why": "Речь о будущем конкурсе — в результате нужен *will*: *will win*."
       },
       {
        "a": [
         "won"
        ],
        "why": "*won* — прошлое. А конкурс впереди: *will win*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выставка роботов",
   "hint": "В части с if will нет. Результат в будущем — will, то, что бывает всегда, — Present Simple.",
   "items": [
    {
     "names": [
      "Lucy",
      "Ben"
     ],
     "scene": "Люси зовёт Бена на школьную выставку роботов.",
     "lines": [
      {
       "who": 0,
       "t": "Are you coming to the robot show on Saturday?"
      },
      {
       "who": 1,
       "t": "If I ___ my homework on Friday, I'll come.",
       "opts": [
        {
         "t": "finish",
         "ok": true,
         "why": "Часть с if — Present Simple: *finish*."
        },
        {
         "t": "will finish",
         "why": "В части с if *will* не ставим — там Present Simple: *finish*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! If you come, I ___ you my new robot.",
       "opts": [
        {
         "t": "'ll show",
         "ok": true,
         "why": "Результат в будущем (в субботу) — тип 1: *I'll show*."
        },
        {
         "t": "showed",
         "why": "*showed* — прошлое. А суббота впереди: *I'll show*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Does it really clean your room?"
      },
      {
       "who": 0,
       "t": "Yes! If you press the green button, it ___ to move. It always works!",
       "opts": [
        {
         "t": "starts",
         "ok": true,
         "why": "Так бывает всегда (It always works) — Present Simple: it *starts*."
        },
        {
         "t": "start",
         "why": "*it* — значит, с -s: it *starts*."
        },
        {
         "t": "started",
         "why": "*started* — прошлое. А это бывает всегда: it *starts*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! See you on Saturday."
      }
     ],
     "why": "If I finish… I'll come (тип 1); If you press…, it starts (тип 0 — всегда).",
     "retry": {
      "names": [
       "Mike",
       "Kate"
      ],
      "scene": "Кейт и Майк решают, что делать в воскресенье.",
      "lines": [
       {
        "who": 0,
        "t": "What are we going to do on Sunday?"
       },
       {
        "who": 1,
        "t": "If the weather ___ good, we'll go to the forest.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Часть с if — Present Simple: *is*."
         },
         {
          "t": "will be",
          "why": "В части с if *will* не ставим — там Present Simple: *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And if it rains?"
       },
       {
        "who": 1,
        "t": "If it rains, we ___ a film at my place.",
        "opts": [
         {
          "t": "'ll watch",
          "ok": true,
          "why": "Результат в будущем (в воскресенье) — тип 1: *we'll watch*."
         },
         {
          "t": "watched",
          "why": "*watched* — прошлое. А воскресенье впереди: *we'll watch*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. I'll take some water."
       },
       {
        "who": 1,
        "t": "Good idea. If you walk a lot, you ___ thirsty.",
        "opts": [
         {
          "t": "get",
          "ok": true,
          "why": "Так бывает всегда — Present Simple: you *get*."
         },
         {
          "t": "gets",
          "why": "С *you* — без -s: you *get*."
         },
         {
          "t": "got",
          "why": "*got* — прошлое. А это бывает всегда: you *get*."
         }
        ]
       }
      ],
      "why": "If the weather is…, we'll go (тип 1); If you walk a lot, you get thirsty (тип 0 — всегда)."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Тип 0 или тип 1?",
   "hint": "Тип 0 — факт, так бывает всегда (в обеих частях Present Simple). Тип 1 — может случиться в будущем (результат с will).",
   "items": [
    {
     "cols": [
      "Тип 0: всегда",
      "Тип 1: в будущем"
     ],
     "why": "Тип 0 — факты; тип 1 — что может случиться.",
     "cards": [
      {
       "t": "If you heat ice, it melts.",
       "c": 0,
       "why": "Так бывает всегда — тип 0: в обеих частях Present Simple."
      },
      {
       "t": "If it snows tomorrow, we'll make a snowman.",
       "c": 1,
       "why": "Речь о том, что может случиться, — тип 1: результат с will."
      },
      {
       "t": "If you don't sleep, you feel tired.",
       "c": 0,
       "why": "Так бывает всегда — тип 0: в обеих частях Present Simple."
      },
      {
       "t": "If you help me, I'll help you.",
       "c": 1,
       "why": "Речь о том, что может случиться, — тип 1: результат с will."
      },
      {
       "t": "If you mix blue and yellow, you get green.",
       "c": 0,
       "why": "Так бывает всегда — тип 0: в обеих частях Present Simple."
      },
      {
       "t": "If we miss the bus, we'll be late for school.",
       "c": 1,
       "why": "Речь о том, что может случиться, — тип 1: результат с will."
      }
     ],
     "retry": {
      "cols": [
       "Тип 0: всегда",
       "Тип 1: в будущем"
      ],
      "why": "Тип 0 — факты; тип 1 — что может случиться.",
      "cards": [
       {
        "t": "If people don't eat, they get hungry.",
        "c": 0,
        "why": "Так бывает всегда — тип 0: в обеих частях Present Simple."
       },
       {
        "t": "If Mum agrees, I'll go to the party.",
        "c": 1,
        "why": "Речь о том, что может случиться, — тип 1: результат с will."
       },
       {
        "t": "If you press this button, the light comes on.",
        "c": 0,
        "why": "Так бывает всегда — тип 0: в обеих частях Present Simple."
       },
       {
        "t": "If it's cold tomorrow, I'll wear my coat.",
        "c": 1,
        "why": "Речь о том, что может случиться, — тип 1: результат с will."
       },
       {
        "t": "If water gets very cold, it turns into ice.",
        "c": 0,
        "why": "Так бывает всегда — тип 0: в обеих частях Present Simple."
       },
       {
        "t": "If you study hard, you'll pass your exam.",
        "c": 1,
        "why": "Речь о том, что может случиться, — тип 1: результат с will."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь окончание -s: he, she, it — с -s; I, you, we, they — без.",
   "items": [
    {
     "s": "If it rain tomorrow, we'll stay at home.",
     "bad": 2,
     "fix": [
      "rains"
     ],
     "why": "Часть с if — Present Simple, *it* — с -s: if it *rains*.",
     "wrong": [
      {
       "a": [
        "will rain"
       ],
       "why": "В части с if *will* не ставим — там Present Simple: *rains*."
      }
     ],
     "pick": {
      "5": "*we'll* — верно: результат в будущем."
     },
     "retry": {
      "s": "If Tom miss the bus, he'll be late.",
      "bad": 2,
      "fix": [
       "misses"
      ],
      "why": "Часть с if — Present Simple, *Tom* (he) — с -es: if Tom *misses*.",
      "wrong": [
       {
        "a": [
         "will miss"
        ],
        "why": "В части с if *will* не ставим — там Present Simple: *misses*."
       },
       {
        "a": [
         "miss's",
         "misss"
        ],
        "why": "miss → *misses*: на -ss добавляем -es."
       }
      ],
      "pick": {
       "5": "*he'll* — верно: результат в будущем."
      }
     }
    },
    {
     "s": "If you heat ice, it melt.",
     "bad": 5,
     "fix": [
      "melts"
     ],
     "why": "Тип 0 — Present Simple, *it* — с -s: it *melts*.",
     "wrong": [
      {
       "a": [
        "melted"
       ],
       "why": "*melted* — прошлое. А это факт: it *melts*."
      }
     ],
     "pick": {
      "2": "*heat* — верно: с you без -s."
     },
     "retry": {
      "s": "If you mix red and blue, you gets purple.",
      "bad": 7,
      "fix": [
       "get"
      ],
      "why": "Тип 0 — Present Simple, с *you* без -s: you *get*.",
      "wrong": [
       {
        "a": [
         "got"
        ],
        "why": "*got* — прошлое. А это факт: you *get*."
       }
      ],
      "pick": {
       "2": "*mix* — верно: с you без -s."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "В части с if нет will. Тип 0 — Present Simple в обеих частях; тип 1 — will в результате.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If you heat water, it boils.",
       "ok": true,
       "why": "Верно: факт — тип 0, Present Simple в обеих частях.",
       "brief": "тип 0 — факт."
      },
      {
       "s": "If it will be sunny, we'll go to the beach.",
       "ok": false,
       "why": "В части с if will не ставим: *If it is sunny*, we'll go…",
       "brief": "после if без will."
      },
      {
       "s": "If you study hard, you'll pass the test.",
       "ok": true,
       "why": "Верно: тип 1 — if + Present Simple, результат с will.",
       "brief": "тип 1 — всё на месте."
      },
      {
       "s": "If plants don't get light, they dies.",
       "ok": false,
       "why": "*they* — без -s: they *die*.",
       "brief": "they die."
      },
      {
       "s": "If I see Tom tomorrow, I give him the book.",
       "ok": false,
       "why": "Конкретное будущее (tomorrow) — результат с will: *I'll give*.",
       "brief": "нужно I'll give."
      }
     ],
     "why": "if + Present Simple; результат: факт — Present Simple, будущее — will + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If you drop an egg, it breaks.",
        "ok": true,
        "why": "Верно: факт — тип 0, Present Simple в обеих частях.",
        "brief": "тип 0 — факт."
       },
       {
        "s": "If Dad will come home early, we'll play chess.",
        "ok": false,
        "why": "В части с if will не ставим: *If Dad comes* home early…",
        "brief": "после if без will."
       },
       {
        "s": "If you call me tonight, I'll tell you the news.",
        "ok": true,
        "why": "Верно: тип 1 — if + Present Simple, результат с will.",
        "brief": "тип 1 — всё на месте."
       },
       {
        "s": "If water get very cold, it turns into ice.",
        "ok": false,
        "why": "*water* (it) — с -s: if water *gets* very cold.",
        "brief": "water gets."
       },
       {
        "s": "If we win the match on Saturday, we have a party.",
        "ok": false,
        "why": "Конкретное будущее (Saturday) — результат с will: *we'll have*.",
        "brief": "нужно we'll have."
       }
      ],
      "why": "if + Present Simple; результат: факт — Present Simple, будущее — will + глагол."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение с if",
   "say": "Объедини два предложения в одно, начни с If.",
   "hint": "В части с if — Present Simple, без will.",
   "items": [
    {
     "src": "Maybe we'll miss the bus. Then we'll be late.",
     "answers": [
      "If we miss the bus, we'll be late.",
      "If we miss the bus, we will be late.",
      "We'll be late if we miss the bus.",
      "We will be late if we miss the bus."
     ],
     "why": "Тип 1: *If we miss* the bus, *we'll be* late. В части с if — без will.",
     "wrong": [
      {
       "a": [
        "If we will miss the bus, we'll be late.",
        "If we will miss the bus, we will be late."
       ],
       "why": "В части с if *will* не ставим — там Present Simple: *If we miss*."
      },
      {
       "a": [
        "If we miss the bus, we are late."
       ],
       "why": "Это о конкретном будущем — результат с will: *we'll be late*."
      }
     ],
     "other": "Начни так: If we miss the bus, …",
     "retry": {
      "src": "Maybe it'll be sunny tomorrow. Then we'll have a picnic.",
      "answers": [
       "If it's sunny tomorrow, we'll have a picnic.",
       "If it's sunny tomorrow, we will have a picnic.",
       "If it is sunny tomorrow, we'll have a picnic.",
       "If it is sunny tomorrow, we will have a picnic.",
       "We'll have a picnic if it's sunny tomorrow.",
       "We will have a picnic if it's sunny tomorrow.",
       "We'll have a picnic if it is sunny tomorrow.",
       "We will have a picnic if it is sunny tomorrow."
      ],
      "why": "Тип 1: *If it's sunny* tomorrow, *we'll have* a picnic. В части с if — без will.",
      "wrong": [
       {
        "a": [
         "If it will be sunny tomorrow, we'll have a picnic.",
         "If it will be sunny tomorrow, we will have a picnic."
        ],
        "why": "В части с if *will* не ставим — там Present Simple: *If it's sunny*."
       },
       {
        "a": [
         "If it's sunny tomorrow, we have a picnic.",
         "If it is sunny tomorrow, we have a picnic."
        ],
        "why": "Это о конкретном будущем — результат с will: *we'll have*."
       }
      ],
      "other": "Начни так: If it's sunny tomorrow, …"
     }
    },
    {
     "src": "You mix blue and yellow paint. You get green. (так бывает всегда)",
     "answers": [
      "If you mix blue and yellow paint, you get green.",
      "If you mix blue and yellow paint, you'll get green.",
      "If you mix blue and yellow paint, you will get green.",
      "You get green if you mix blue and yellow paint.",
      "You'll get green if you mix blue and yellow paint.",
      "You will get green if you mix blue and yellow paint."
     ],
     "why": "Тип 0 — факт: *If you mix* blue and yellow paint, *you get* green.",
     "wrong": [
      {
       "a": [
        "If you will mix blue and yellow paint, you get green.",
        "If you will mix blue and yellow paint, you will get green."
       ],
       "why": "В части с if *will* не ставим — там Present Simple: *If you mix*."
      },
      {
       "a": [
        "If you mixed blue and yellow paint, you got green."
       ],
       "why": "Это факт, который верен всегда, — Present Simple: *If you mix…, you get…*"
      }
     ],
     "other": "Начни так: If you mix blue and yellow paint, …",
     "retry": {
      "src": "You don't water plants. They die. (так бывает всегда)",
      "answers": [
       "If you don't water plants, they die.",
       "If you don't water plants, they'll die.",
       "If you don't water plants, they will die.",
       "If you do not water plants, they die.",
       "If you do not water plants, they'll die.",
       "If you do not water plants, they will die.",
       "They die if you don't water plants.",
       "They'll die if you don't water plants.",
       "They will die if you don't water plants.",
       "They die if you do not water plants.",
       "They'll die if you do not water plants.",
       "They will die if you do not water plants."
      ],
      "why": "Тип 0 — факт: *If you don't water* plants, *they die*.",
      "wrong": [
       {
        "a": [
         "If you won't water plants, they die.",
         "If you won't water plants, they will die."
        ],
        "why": "В части с if *will* не ставим — там Present Simple: *If you don't water*."
       },
       {
        "a": [
         "If you don't water plants, they dies."
        ],
        "why": "*they* — без -s: they *die*."
       }
      ],
      "other": "Начни так: If you don't water plants, …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Лишний will",
   "hint": "will бывает только в результате. В части с if will — ошибка.",
   "items": [
    {
     "task": "Это инструкция к роботу. Нажми на все will, которые стоят не на месте.",
     "text": "If you will press the red button, the robot will clean your room. If it will finish early, it will make you a sandwich. If you clap your hands, it will stop.",
     "ok": [
      2,
      15
     ],
     "notes": {
      "9": "*will clean* — результат в будущем, will на месте.",
      "19": "*will make* — результат в будущем, will на месте.",
      "30": "*will stop* — результат в будущем, will на месте."
     },
     "why": "В частях с if will не нужен: If you press…, If it finishes… В результатах will на месте.",
     "retry": {
      "task": "Это план на выходные. Нажми на все will, которые стоят не на месте.",
      "text": "If the weather will be good tomorrow, we will go to the lake. If Dad will finish work early, he will drive us there. If it rains, we will stay at home.",
      "ok": [
       3,
       15
      ],
      "notes": {
       "8": "*will go* — результат в будущем, will на месте.",
       "20": "*will drive* — результат в будущем, will на месте.",
       "28": "*will stay* — результат в будущем, will на месте."
      },
      "why": "В частях с if will не нужен: If the weather is…, If Dad finishes… В результатах will на месте."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Тип 0 — так бывает всегда. Тип 1 — конкретная ситуация в будущем, с will.",
   "items": [
    {
     "q": "Три предложения — о том, что бывает всегда (тип 0). Какое лишнее?",
     "cards": [
      {
       "t": "If you heat ice, it melts.",
       "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
      },
      {
       "t": "If you drop an egg, it breaks.",
       "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
      },
      {
       "t": "If it rains on Sunday, we'll stay at home.",
       "ok": true,
       "why": "Это о конкретном воскресенье и с will — тип 1. Остальные — факты."
      },
      {
       "t": "If you don't eat, you get hungry.",
       "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
      }
     ],
     "why": "Три факта (тип 0) и одна ситуация в будущем (тип 1).",
     "retry": {
      "q": "Три предложения — о том, что бывает всегда (тип 0). Какое лишнее?",
      "cards": [
       {
        "t": "If you heat water, it boils.",
        "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
       },
       {
        "t": "If I get a new phone, I'll call you.",
        "ok": true,
        "why": "Это о будущем и с will — тип 1. Остальные — факты."
       },
       {
        "t": "If you mix red and white, you get pink.",
        "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
       },
       {
        "t": "If the sun goes down, it gets dark.",
        "why": "Факт, Present Simple в обеих частях — тип 0. Подходит."
       }
      ],
      "why": "Три факта (тип 0) и одна ситуация в будущем (тип 1)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "В части с if — Present Simple без will. Will — в результате.",
   "items": [
    {
     "ru": "Если завтра пойдёт снег, мы слепим снеговика.",
     "words": [
      "if",
      "it",
      "snows",
      "tomorrow",
      "we'll",
      "make",
      "a",
      "snowman"
     ],
     "extra": [
      "will"
     ],
     "answer": "If it snows tomorrow, we'll make a snowman.",
     "alt": [
      "We'll make a snowman if it snows tomorrow."
     ],
     "why": "If it *snows* (без will), *we'll make* (результат в будущем).",
     "extraWhy": {
      "will": "В части с if will не нужен: if it *snows*. А в результате он уже есть — we'll."
     },
     "retry": {
      "ru": "Если ты нажмёшь эту кнопку, робот начнёт танцевать.",
      "words": [
       "if",
       "you",
       "press",
       "this",
       "button",
       "the",
       "robot",
       "will",
       "start",
       "dancing"
      ],
      "extra": [
       "presses"
      ],
      "answer": "If you press this button, the robot will start dancing.",
      "alt": [
       "The robot will start dancing if you press this button."
      ],
      "why": "If you *press* (Present Simple), the robot *will start* (результат в будущем).",
      "extraWhy": {
       "presses": "С *you* — без -es: you *press*."
      }
     }
    }
   ]
  }
 ]
};
