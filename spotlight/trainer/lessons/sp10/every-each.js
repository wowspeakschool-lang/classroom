/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-every-each",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Determiners (every/each)",
 "title": "Every / each: every room, each side",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "{b:every} и {o:each} — «каждый». После обоих — существительное *в единственном числе* и глагол как для одного. {b:every} — все вместе, без исключения (= all). {o:each} — каждый по отдельности. Если предметов *два* — только {o:each}.",
  "table": {
   "head": [
    "",
    "Смысл",
    "Пример"
   ],
   "rows": [
    [
     "{b:every}",
     "все вместе\n= all",
     "{b:Every} room {b:has} a balcony.\nВо всех номерах есть балкон."
    ],
    [
     "{o:each}",
     "каждый по отдельности, по одному",
     "The guide gave {o:each} tourist a map.\nГид дал каждому туристу карту."
    ]
   ]
  },
  "tables": [
   {
    "title": "Двое или больше?",
    "head": [
     "",
     "{o:each}",
     "{b:every}"
    ],
    "rows": [
     [
      "Двое",
      "{g:можно}\nShe had a bag in {o:each} hand.\nУ неё в каждой руке было по сумке.",
      "{r:нельзя}"
     ],
     [
      "Трое\nи больше",
      "{g:можно}\n(каждый по отдельности)",
      "{g:можно}\n(все вместе)"
     ]
    ]
   },
   {
    "title": "Что идёт после",
    "head": [
     "",
     "Существительное",
     "Глагол"
    ],
    "rows": [
     [
      "{b:every}\n{o:each}",
      "room, guest, bus\n(*один*)",
      "{b:has, is, was, gets}\nEach bus {b:is} full.\nКаждый автобус полон."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Every rooms have a TV.",
    "good": "Every room has a TV.",
    "why": "После *every* — ед. ч. и глагол как для одного."
   },
   {
    "bad": "Each tourist have a ticket.",
    "good": "Each tourist has a ticket.",
    "why": "*each tourist* — один турист → *has*."
   },
   {
    "bad": "There were trees on every side of the road.",
    "good": "There were trees on each side of the road.",
    "why": "У дороги две стороны → только *each*."
   }
  ],
  "remember": "{b:every} / {o:each} + *одно* существительное + глагол *как для одного*. Двое (руки, стороны) → только {o:each}.",
  "note": "Со словами *almost, nearly* (почти) — только every: *almost every* day. Every — ещё и о повторении: *every summer* — каждое лето.",
  "examples": [
   {
    "en": "Every room in the hotel has a sea view.",
    "ru": "Из каждого номера в отеле видно море."
   },
   {
    "en": "The guide gave each tourist a map and a ticket.",
    "ru": "Гид дал каждому туристу карту и билет."
   },
   {
    "en": "There are cafés on each side of the river.",
    "ru": "На обоих берегах реки есть кафе."
   },
   {
    "en": "Every summer we go camping in the mountains.",
    "ru": "Каждое лето мы ходим в поход в горы."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное",
   "say": "Выбери вариант для пропуска.",
   "hint": "После every / each — ед. ч. и глагол как для одного. О двух — только *each*. С almost, nearly — только *every*.",
   "items": [
    {
     "q": "Every ___ in our hotel has a balcony.",
     "opts": [
      {
       "t": "room",
       "ok": true,
       "why": "После *every* — ед. ч.: *every room*."
      },
      {
       "t": "rooms",
       "why": "После *every* мн. ч. не ставят: *every room*."
      }
     ],
     "retry": {
      "q": "Each ___ got a free bottle of water.",
      "opts": [
       {
        "t": "passenger",
        "ok": true,
        "why": "После *each* — ед. ч.: *each passenger*."
       },
       {
        "t": "passengers",
        "why": "После *each* мн. ч. не ставят: *each passenger*."
       }
      ]
     }
    },
    {
     "q": "Each tent ___ a small lamp inside.",
     "opts": [
      {
       "t": "has",
       "ok": true,
       "why": "*each tent* — одна палатка → *has*."
      },
      {
       "t": "have",
       "why": "*each tent* — одна палатка, глагол как для одного: *has*."
      }
     ],
     "retry": {
      "q": "Every train to London ___ at this station.",
      "opts": [
       {
        "t": "stops",
        "ok": true,
        "why": "*every train* — один поезд → *stops*."
       },
       {
        "t": "stop",
        "why": "*every train* — один поезд, глагол как для одного: *stops*."
       }
      ]
     }
    },
    {
     "q": "Mia was carrying a suitcase in ___ hand.",
     "opts": [
      {
       "t": "each",
       "ok": true,
       "why": "Рук две → только *each*: *in each hand*."
      },
      {
       "t": "every",
       "why": "О двух предметах every не говорят. Рук две → *each hand*."
      }
     ],
     "retry": {
      "q": "There are tall trees on ___ side of the road.",
      "opts": [
       {
        "t": "each",
        "ok": true,
        "why": "У дороги две стороны → только *each*: *each side*."
       },
       {
        "t": "every",
        "why": "О двух предметах every не говорят. Сторон две → *each side*."
       }
      ]
     }
    },
    {
     "q": "The concert was great — almost ___ seat was taken.",
     "opts": [
      {
       "t": "every",
       "ok": true,
       "why": "*almost* (почти) говорят только с every: *almost every seat*."
      },
      {
       "t": "each",
       "why": "С *almost* each не употребляют: *almost every seat*."
      }
     ],
     "retry": {
      "q": "Nearly ___ student in our class has been to Spain.",
      "opts": [
       {
        "t": "every",
        "ok": true,
        "why": "*nearly* (почти) говорят только с every: *nearly every student*."
       },
       {
        "t": "each",
        "why": "С *nearly* each не употребляют: *nearly every student*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "После every / each — ед. ч. (room, not rooms) и глагол как для одного (has, not have).",
   "items": [
    {
     "task": "В рассказе три ошибки. Нажми на неверные слова.",
     "text": "On our school trip every student have a backpack. Each backpack has a water bottle and a map. Every days we visit a new town. The bus has a door at each end, and every seats has a seatbelt.",
     "ok": [
      6,
      19,
      35
     ],
     "notes": {
      "31": "*each end* — у автобуса два конца, поэтому each — верно."
     },
     "why": "*every student has*, *every day*, *every seat* — после every ед. ч. и глагол как для одного.",
     "retry": {
      "task": "В рассказе три ошибки. Нажми на неверные слова.",
      "text": "Every hotel in our town have a pool. Each room has a balcony with a view. We swim every mornings before breakfast. Dad carries a towel in each hand. Each guests gets a free ice cream on Sunday.",
      "ok": [
       5,
       19,
       30
      ],
      "notes": {
       "27": "*each hand* — рук две, поэтому each — верно."
      },
      "why": "*every hotel has*, *every morning*, *each guest* — после every / each ед. ч. и глагол как для одного."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "every / each + существительное — это *один*: глагол как для he / she / it.",
   "items": [
    {
     "q": "Every passenger ___ (need) a passport to fly abroad.",
     "answers": [
      "needs"
     ],
     "why": "*every passenger* — один человек → *needs*.",
     "wrong": [
      {
       "a": [
        "need"
       ],
       "why": "После *every passenger* глагол как для одного: *needs* (с -s)."
      }
     ],
     "other": "Глагол как для he: добавь -s.",
     "retry": {
      "q": "Each ticket ___ (cost) €15.",
      "answers": [
       "costs"
      ],
      "why": "*each ticket* — один билет → *costs*.",
      "wrong": [
       {
        "a": [
         "cost"
        ],
        "why": "После *each ticket* глагол как для одного: *costs* (с -s)."
       }
      ],
      "other": "Глагол как для it: добавь -s."
     }
    },
    {
     "q": "Each room ___ (have) its own bathroom.",
     "answers": [
      "has"
     ],
     "why": "*each room* — одна комната → *has*.",
     "wrong": [
      {
       "a": [
        "have",
        "haves"
       ],
       "why": "После *each room* глагол как для одного: *has*."
      }
     ],
     "other": "have для одного — особая форма.",
     "retry": {
      "q": "Every guest ___ (have) breakfast on the terrace.",
      "answers": [
       "has"
      ],
      "why": "*every guest* — один гость → *has*.",
      "wrong": [
       {
        "a": [
         "have",
         "haves"
        ],
        "why": "После *every guest* глагол как для одного: *has*."
       }
      ],
      "other": "have для одного — особая форма."
     }
    },
    {
     "q": "Every hotel in the town ___ (be) full last week.",
     "answers": [
      "was"
     ],
     "why": "*every hotel* — один отель, прошлое → *was*.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "После *every hotel* глагол как для одного: *was*, а не were."
      },
      {
       "a": [
        "is"
       ],
       "why": "Речь о прошлой неделе (last week) → *was*."
      }
     ],
     "other": "Прошлое время, как для it.",
     "retry": {
      "q": "Each bag ___ (be) checked at the airport yesterday.",
      "answers": [
       "was"
      ],
      "why": "*each bag* — одна сумка, прошлое → *was*.",
      "wrong": [
       {
        "a": [
         "were"
        ],
        "why": "После *each bag* глагол как для одного: *was*, а не were."
       },
       {
        "a": [
         "is"
        ],
        "why": "Речь о вчерашнем дне (yesterday) → *was*."
       }
      ],
      "other": "Прошлое время, как для it."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что подходит?",
   "say": "Разложи сочетания по столбикам.",
   "hint": "Два предмета → только *each*. almost / nearly → только *every*. В остальных случаях подходят оба.",
   "items": [
    {
     "cols": [
      "Только each",
      "Только every",
      "Подходят оба"
     ],
     "cards": [
      {
       "t": "a bag in ___ hand",
       "c": 0,
       "why": "Рук две → только *each*."
      },
      {
       "t": "on ___ side of the river",
       "c": 0,
       "why": "У реки два берега → только *each*."
      },
      {
       "t": "almost ___ house",
       "c": 1,
       "why": "С almost — только *every*."
      },
      {
       "t": "nearly ___ tourist",
       "c": 1,
       "why": "С nearly — только *every*."
      },
      {
       "t": "___ room has a TV",
       "c": 2,
       "why": "Номеров много: *every room* (все) и *each room* (каждый) — оба верны."
      },
      {
       "t": "The guide spoke to ___ child.",
       "c": 2,
       "why": "Детей много: *every child* и *each child* — оба верны."
      }
     ],
     "why": "О двух — each; с almost / nearly — every; о трёх и больше подходят оба.",
     "retry": {
      "cols": [
       "Только each",
       "Только every",
       "Подходят оба"
      ],
      "cards": [
       {
        "t": "an earphone in ___ ear",
        "c": 0,
        "why": "Ушей два → только *each*."
       },
       {
        "t": "on ___ side of the road",
        "c": 0,
        "why": "У дороги две стороны → только *each*."
       },
       {
        "t": "almost ___ day",
        "c": 1,
        "why": "С almost — только *every*."
       },
       {
        "t": "nearly ___ hotel",
        "c": 1,
        "why": "С nearly — только *every*."
       },
       {
        "t": "___ student got a map",
        "c": 2,
        "why": "Учеников много: *every student* и *each student* — оба верны."
       },
       {
        "t": "The doctor checked ___ climber.",
        "c": 2,
        "why": "Альпинистов много: *every climber* и *each climber* — оба верны."
       }
      ],
      "why": "О двух — each; с almost / nearly — every; о трёх и больше подходят оба."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сборы в поездку",
   "hint": "every / each + ед. ч. + глагол как для одного (does, has). О двух — each. С almost / nearly — every.",
   "items": [
    {
     "names": [
      "Mr Ford",
      "Lily"
     ],
     "scene": "Мистер Форд везёт класс на экскурсию. Лили задаёт вопросы.",
     "lines": [
      {
       "who": 0,
       "t": "Right, everyone! ___ student needs a passport tomorrow.",
       "opts": [
        {
         "t": "Every",
         "ok": true,
         "why": "*every student* — ед. ч., всё сходится."
        },
        {
         "t": "All",
         "why": "*all* — с мн. ч. (all students). С ед. ч. student — *every*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Mr Ford, ___ room at the hotel have a TV?",
       "opts": [
        {
         "t": "does every",
         "ok": true,
         "why": "*every room* — одна комната → вопрос с *does*."
        },
        {
         "t": "do every",
         "why": "*every room* — одна комната, поэтому *does*, а не do."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, and every room ___ a balcony too.",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "*every room* — одна комната → *has*."
        },
        {
         "t": "have",
         "why": "*every room* — одна комната, глагол как для одного: *has*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! My new bag has a pocket on ___ side, so I can take two bottles of water.",
       "opts": [
        {
         "t": "each",
         "ok": true,
         "why": "Карманы по бокам, бутылки две — значит, сторон две → только *each*."
        },
        {
         "t": "every",
         "why": "О двух сторонах every не говорят → *each side*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. It's sunny there almost ___ day in July.",
       "opts": [
        {
         "t": "every",
         "ok": true,
         "why": "С *almost* — только every: *almost every day*."
        },
        {
         "t": "each",
         "why": "С *almost* each не употребляют: *almost every day*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I can't wait!"
      }
     ],
     "why": "every student, does every room, every room has — ед. ч. и глагол как для одного; each side — сторон две; almost every day.",
     "retry": {
      "names": [
       "Ms Hart",
       "Tom"
      ],
      "scene": "Мисс Харт — тренер. Том спрашивает про форму перед турниром.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, ___ player in the team needs a red T-shirt.",
        "opts": [
         {
          "t": "every",
          "ok": true,
          "why": "*every player* — ед. ч., всё сходится."
         },
         {
          "t": "all",
          "why": "*all* — с мн. ч. (all players). С ед. ч. player — *every*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And ___ player get a number?",
        "opts": [
         {
          "t": "does each",
          "ok": true,
          "why": "*each player* — один игрок → вопрос с *does*."
         },
         {
          "t": "do each",
          "why": "*each player* — один игрок, поэтому *does*, а не do."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, each player ___ a number on the back.",
        "opts": [
         {
          "t": "gets",
          "ok": true,
          "why": "*each player* — один игрок → *gets*."
         },
         {
          "t": "get",
          "why": "*each player* — один игрок, глагол как для одного: *gets*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Can I wear a wristband on ___ arm?",
        "opts": [
         {
          "t": "each",
          "ok": true,
          "why": "Рук две → только *each*."
         },
         {
          "t": "every",
          "why": "О двух руках every не говорят → *each arm*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sure. Nearly ___ team in the league wears them.",
        "opts": [
         {
          "t": "every",
          "ok": true,
          "why": "С *nearly* — только every: *nearly every team*."
         },
         {
          "t": "each",
          "why": "С *nearly* each не употребляют: *nearly every team*."
         }
        ]
       }
      ],
      "why": "every player, does each player, each player gets — ед. ч. и глагол как для одного; each arm — рук две; nearly every team."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение по подсказке.",
   "hint": "*all the* + мн. ч. = *every* + ед. ч. (и глагол как для одного). *both* (оба) → *each* + ед. ч.",
   "items": [
    {
     "src": "All the buses to the airport were late yesterday.",
     "task": "Скажи то же с every: Every …",
     "answers": [
      "Every bus to the airport was late yesterday."
     ],
     "why": "*all the buses* = *every bus*: ед. ч., и *were* → *was*.",
     "wrong": [
      {
       "a": [
        "Every buses to the airport were late yesterday.",
        "Every bus to the airport were late yesterday."
       ],
       "why": "После *every* — ед. ч. (bus) и глагол как для одного (*was*)."
      },
      {
       "a": [
        "Every buses to the airport was late yesterday."
       ],
       "why": "После *every* — ед. ч.: bus, без -es."
      }
     ],
     "other": "Every + bus + … was …",
     "retry": {
      "src": "All the shops in the old town close at six.",
      "task": "Скажи то же с every: Every …",
      "answers": [
       "Every shop in the old town closes at six."
      ],
      "why": "*all the shops* = *every shop*: ед. ч., и *close* → *closes*.",
      "wrong": [
       {
        "a": [
         "Every shops in the old town close at six.",
         "Every shop in the old town close at six."
        ],
        "why": "После *every* — ед. ч. (shop) и глагол как для одного (*closes*)."
       },
       {
        "a": [
         "Every shops in the old town closes at six."
        ],
        "why": "После *every* — ед. ч.: shop, без -s."
       }
      ],
      "other": "Every + shop + … closes …"
     }
    },
    {
     "src": "There were flowers on both sides of the path.",
     "task": "Скажи с each: There were flowers on …",
     "answers": [
      "There were flowers on each side of the path."
     ],
     "why": "Сторон две → *each side* (ед. ч.).",
     "wrong": [
      {
       "a": [
        "There were flowers on every side of the path."
       ],
       "why": "О двух сторонах every не говорят → *each side*."
      },
      {
       "a": [
        "There were flowers on each sides of the path."
       ],
       "why": "После *each* — ед. ч.: *each side*."
      }
     ],
     "other": "There were flowers on each …",
     "retry": {
      "src": "She was holding an ice cream in both hands.",
      "task": "Скажи с each: She was holding an ice cream in …",
      "answers": [
       "She was holding an ice cream in each hand."
      ],
      "why": "Рук две → *each hand* (ед. ч.).",
      "wrong": [
       {
        "a": [
         "She was holding an ice cream in every hand."
        ],
        "why": "О двух руках every не говорят → *each hand*."
       },
       {
        "a": [
         "She was holding an ice cream in each hands."
        ],
        "why": "После *each* — ед. ч.: *each hand*."
       }
      ],
      "other": "She was holding an ice cream in each …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "О двух — только each. После every / each — ед. ч.",
   "items": [
    {
     "q": "Какое сочетание составлено неверно?",
     "cards": [
      {
       "t": "on every side of the river",
       "ok": true,
       "why": "У реки два берега — every о двух не говорят: *on each side*. Эта карточка лишняя."
      },
      {
       "t": "on each side of the river",
       "why": "Берегов два — each. Верно."
      },
      {
       "t": "every room",
       "why": "every + ед. ч. Верно."
      },
      {
       "t": "each guest",
       "why": "each + ед. ч. Верно."
      },
      {
       "t": "almost every shop",
       "why": "almost + every. Верно."
      }
     ],
     "why": "О двух предметах — только *each*: on each side of the river.",
     "retry": {
      "q": "Какое сочетание составлено неверно?",
      "cards": [
       {
        "t": "every tourists",
        "ok": true,
        "why": "После *every* — ед. ч.: *every tourist*. Эта карточка лишняя."
       },
       {
        "t": "each hand",
        "why": "Рук две — each. Верно."
       },
       {
        "t": "every hotel",
        "why": "every + ед. ч. Верно."
       },
       {
        "t": "each passenger",
        "why": "each + ед. ч. Верно."
       },
       {
        "t": "almost every day",
        "why": "almost + every. Верно."
       }
      ],
      "why": "После every / each — только ед. ч.: every tourist."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "every / each + ед. ч. + глагол как для одного. О двух — each.",
   "items": [
    {
     "s": "Every tourists in our group got a free guidebook.",
     "bad": 1,
     "fix": [
      "tourist"
     ],
     "why": "После *every* — ед. ч.: *every tourist*.",
     "wrong": [
      {
       "a": [
        "touristes"
       ],
       "why": "Нужно ед. ч.: *tourist*, без окончания."
      }
     ],
     "pick": {
      "5": "*got* на месте: в прошедшем времени форма одна. Ошибка — в существительном после every."
     },
     "retry": {
      "s": "Each passengers has to show a ticket.",
      "bad": 1,
      "fix": [
       "passenger"
      ],
      "why": "После *each* — ед. ч.: *each passenger*.",
      "wrong": [
       {
        "a": [
         "passengeres"
        ],
        "why": "Нужно ед. ч.: *passenger*, без окончания."
       }
      ],
      "pick": {
       "2": "*has* на месте: each passenger — один. Ошибка — в существительном после each."
      }
     }
    },
    {
     "s": "Each hotel room have a fridge and a kettle.",
     "bad": 3,
     "fix": [
      "has"
     ],
     "why": "*each hotel room* — одна комната → *has*.",
     "wrong": [
      {
       "a": [
        "haves"
       ],
       "why": "Для одного у have особая форма — *has*."
      }
     ],
     "pick": {
      "0": "*Each* на месте. Ошибка — в глаголе."
     },
     "retry": {
      "s": "Every museum in the city are free on Sundays.",
      "bad": 5,
      "fix": [
       "is"
      ],
      "why": "*every museum* — один музей → *is*.",
      "wrong": [
       {
        "a": [
         "am",
         "be"
        ],
        "why": "*every museum* — как it → *is*."
       }
      ],
      "pick": {
       "0": "*Every* на месте. Ошибка — в глаголе."
      }
     }
    },
    {
     "s": "There are lamps on every side of the bridge.",
     "bad": 4,
     "fix": [
      "each"
     ],
     "why": "У моста две стороны → только *each*.",
     "wrong": [
      {
       "a": [
        "all",
        "both"
       ],
       "why": "После all / both было бы мн. ч. (sides). С ед. ч. side о двух — *each*."
      }
     ],
     "pick": {
      "2": "*lamps* на месте: фонарей много. Ошибка — в слове перед side."
     },
     "retry": {
      "s": "He had a heavy bag in every hand.",
      "bad": 6,
      "fix": [
       "each"
      ],
      "why": "Рук две → только *each*.",
      "wrong": [
       {
        "a": [
         "all",
         "both"
        ],
        "why": "После all / both было бы мн. ч. (hands). С ед. ч. hand о двух — *each*."
       }
      ],
      "pick": {
       "1": "*had* на месте. Ошибка — в слове перед hand."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: ед. ч. после every / each? глагол как для одного? не о двух ли с every? almost / nearly — только с every.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Every hotel in the town is full.",
       "ok": true,
       "why": "Всё верно: every + ед. ч. + is.",
       "brief": "every + ед. ч. + is."
      },
      {
       "s": "Each students got a map.",
       "ok": false,
       "why": "После *each* — ед. ч.: *Each student got a map*.",
       "brief": "each + ед. ч."
      },
      {
       "s": "She had a ring on every hand.",
       "ok": false,
       "why": "Рук две → *on each hand*.",
       "brief": "О двух — each."
      },
      {
       "s": "Almost every shop was open on Sunday.",
       "ok": true,
       "why": "Всё верно: almost + every.",
       "brief": "almost every."
      },
      {
       "s": "The teacher spoke to each pupil one by one.",
       "ok": true,
       "why": "Всё верно: каждому по отдельности — each.",
       "brief": "each — по одному."
      },
      {
       "s": "Every room have a shower.",
       "ok": false,
       "why": "*every room* — одна комната: *has a shower*.",
       "brief": "every room → has."
      }
     ],
     "why": "every / each + ед. ч. + глагол как для одного; о двух — each; almost every.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Each guest gets a free drink.",
        "ok": true,
        "why": "Всё верно: each + ед. ч. + gets.",
        "brief": "each + ед. ч. + gets."
       },
       {
        "s": "Every tourists need a visa.",
        "ok": false,
        "why": "После *every* — ед. ч. и глагол как для одного: *Every tourist needs a visa*.",
        "brief": "every tourist needs."
       },
       {
        "s": "There were shops on each side of the street.",
        "ok": true,
        "why": "Всё верно: у улицы две стороны — each.",
        "brief": "О двух — each."
       },
       {
        "s": "Almost each house had a garden.",
        "ok": false,
        "why": "С almost — только every: *Almost every house…*",
        "brief": "almost every."
       },
       {
        "s": "Every bus was late yesterday.",
        "ok": true,
        "why": "Всё верно: every + ед. ч. + was.",
        "brief": "every + ед. ч. + was."
       },
       {
        "s": "He wore a glove on every hand.",
        "ok": false,
        "why": "Рук две → *on each hand*.",
        "brief": "О двух — each."
       }
      ],
      "why": "every / each + ед. ч. + глагол как для одного; о двух — each; almost every."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "every / each + ед. ч. + глагол как для одного. О двух — each.",
   "items": [
    {
     "ru": "Почти в каждом номере есть балкон.",
     "words": [
      "Almost",
      "every",
      "room",
      "has",
      "a",
      "balcony"
     ],
     "extra": [
      "have"
     ],
     "answer": "Almost every room has a balcony.",
     "why": "almost every + ед. ч. + *has*.",
     "extraWhy": {
      "have": "*every room* — одна комната → *has*, а не have."
     },
     "wrong": [],
     "retry": {
      "ru": "Почти каждый день шёл дождь.",
      "words": [
       "It",
       "rained",
       "almost",
       "every",
       "day"
      ],
      "extra": [
       "days"
      ],
      "answer": "It rained almost every day.",
      "alt": [
       "Almost every day it rained."
      ],
      "why": "almost every + ед. ч.: *every day*.",
      "extraWhy": {
       "days": "После *every* — ед. ч.: *every day*."
      },
      "wrong": []
     }
    },
    {
     "ru": "По обеим сторонам дороги росли деревья.",
     "words": [
      "There",
      "were",
      "trees",
      "on",
      "each",
      "side",
      "of",
      "the",
      "road"
     ],
     "extra": [
      "every"
     ],
     "answer": "There were trees on each side of the road.",
     "why": "Сторон две → *each side*.",
     "extraWhy": {
      "every": "У дороги две стороны — every о двух не говорят → *each side*."
     },
     "wrong": [],
     "retry": {
      "ru": "У неё в каждой руке было по чемодану.",
      "words": [
       "She",
       "had",
       "a",
       "suitcase",
       "in",
       "each",
       "hand"
      ],
      "extra": [
       "every"
      ],
      "answer": "She had a suitcase in each hand.",
      "why": "Рук две → *each hand*.",
      "extraWhy": {
       "every": "Рук две — every о двух не говорят → *each hand*."
      },
      "wrong": []
     }
    }
   ]
  }
 ]
};
