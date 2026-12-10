/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-conditionals-2",
 "grade": 8,
 "group": "10+",
 "module": "Module 8 · Pastimes",
 "topic": "Conditionals (Type 2)",
 "title": "Conditionals Type 2: If I had a million, I would travel.",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы…* — 2-й тип условных предложений. Представляем то, чего *нет* сейчас, или то, что *вряд ли* случится. По-русски в обеих частях — «бы».",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*if* — условие\n«если бы»",
     "{b:Past Simple}\n(V2)",
     "If I {b:had} more free time,\nЕсли бы у меня было больше свободного времени,"
    ],
    [
     "результат\n«…бы»",
     "{p:would} + глагол",
     "I {p:would learn} to play the drums.\nя бы научился играть на барабанах."
    ],
    [
     "«мог бы»",
     "{p:could} + глагол",
     "we {p:could go} skiing.\nмы могли бы покататься на лыжах."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might} + глагол",
     "you {p:might enjoy} it.\nтебе, возможно, понравилось бы."
    ]
   ]
  },
  "tables": [
   {
    "title": "На самом деле — всё наоборот",
    "head": [
     "Факт",
     "Если бы…"
    ],
    "rows": [
     [
      "I {r:don't have} a dog.\nУ меня нет собаки.",
      "If I {g:had} a dog, I {g:would walk} it every day.\nЕсли бы у меня была собака, я бы гулял с ней каждый день."
     ],
     [
      "We {r:don't live} by the sea.\nМы живём не у моря.",
      "If we {g:lived} by the sea, we {g:could go} surfing.\nЕсли бы мы жили у моря, мы могли бы заниматься сёрфингом."
     ]
    ]
   },
   {
    "title": "Тип 1 или тип 2?",
    "head": [
     "",
     "Пример",
     "Значит"
    ],
    "rows": [
     [
      "*Тип 1*",
      "If I {b:win}, {o:I'll buy} a new bike.\nЕсли выиграю, куплю новый велосипед.",
      "вполне может случиться"
     ],
     [
      "*Тип 2*",
      "If I {b:won} a million, {p:I'd buy} a yacht.\nЕсли бы я выиграл миллион, я бы купил яхту.",
      "вряд ли случится — мечтаем"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If I would have more time, I would read more.",
    "good": "If I had more time, I would read more.",
    "why": "В части с if *would* не ставим — там Past Simple."
   },
   {
    "bad": "If we had a boat, we will go fishing.",
    "good": "If we had a boat, we would go fishing.",
    "why": "Тип 2 — в результате *would*, а не will."
   },
   {
    "bad": "If I knew his number, I would called him.",
    "good": "If I knew his number, I would call him.",
    "why": "После would — глагол в начальной форме: would *call*."
   }
  ],
  "remember": "Past Simple здесь — *не прошлое*! If I {b:had} = «если бы у меня *сейчас* было». В части с if {r:would} не ставим.",
  "note": "'d = would: I'd, we'd, they'd. could — «мог бы», might — «возможно, …бы».",
  "examples": [
   {
    "en": "If I had a million dollars, I would travel around the world.",
    "ru": "Если бы у меня был миллион долларов, я бы путешествовал по всему миру."
   },
   {
    "en": "If we lived near the mountains, we could go skiing every weekend.",
    "ru": "Если бы мы жили рядом с горами, мы могли бы кататься на лыжах каждые выходные."
   },
   {
    "en": "If you tried snowboarding, you might love it.",
    "ru": "Если бы ты попробовал сноуборд, возможно, он бы тебе очень понравился."
   },
   {
    "en": "If they built a skate park here, I would go there every day.",
    "ru": "Если бы здесь построили скейт-парк, я бы ходил туда каждый день."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "В части с if — Past Simple (had, lived, won). В результате — would / could / might + глагол.",
   "items": [
    {
     "q": "If I ___ more free time, I would learn to play the drums.",
     "opts": [
      {
       "t": "had",
       "ok": true,
       "why": "«Если бы было» — в части с if Past Simple: *had*."
      },
      {
       "t": "have",
       "why": "*have* — это тип 1 (реально). А тут мечта, в результате would: *had*."
      },
      {
       "t": "would have",
       "why": "В части с if *would* не ставим — там Past Simple: *had*."
      }
     ],
     "retry": {
      "q": "If we ___ near the mountains, we would go skiing every weekend.",
      "opts": [
       {
        "t": "lived",
        "ok": true,
        "why": "«Если бы жили» — в части с if Past Simple: *lived*."
       },
       {
        "t": "live",
        "why": "*live* — это тип 1. А тут «если бы», в результате would: *lived*."
       },
       {
        "t": "would live",
        "why": "В части с if *would* не ставим — там Past Simple: *lived*."
       }
      ]
     }
    },
    {
     "q": "If you practised more, you ___ the competition.",
     "opts": [
      {
       "t": "would win",
       "ok": true,
       "why": "Тип 2 — в результате would + глагол: *would win*."
      },
      {
       "t": "will win",
       "why": "*will* — для типа 1. В части с if Past Simple (practised) — значит, *would win*."
      },
      {
       "t": "won",
       "why": "В результате нужен would: *would win*. won — это «выиграл» (прошлое)."
      }
     ],
     "retry": {
      "q": "If they opened a climbing centre in our town, I ___ there every day.",
      "opts": [
       {
        "t": "would go",
        "ok": true,
        "why": "Тип 2 — в результате would + глагол: *would go*."
       },
       {
        "t": "will go",
        "why": "*will* — для типа 1. В части с if Past Simple (opened) — значит, *would go*."
       },
       {
        "t": "went",
        "why": "В результате нужен would: *would go*. went — это «ходил» (прошлое)."
       }
      ]
     }
    },
    {
     "q": "If we had a tent, we ___ go camping this weekend.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "«Могли бы» в типе 2 — *could* + глагол."
      },
      {
       "t": "can",
       "why": "*can* — для реальных ситуаций. Тут «если бы» (had) — значит, *could*."
      },
      {
       "t": "could to",
       "why": "После could — глагол без to: *could go*."
      }
     ],
     "retry": {
      "q": "If you asked your dad, he ___ lend you his camera.",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "«Возможно, одолжил бы» — *might* + глагол."
       },
       {
        "t": "will",
        "why": "*will* — для типа 1. Тут Past Simple (asked) — значит, *might* (или would)."
       },
       {
        "t": "might to",
        "why": "После might — глагол без to: *might lend*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Мечты и планы",
   "say": "Соедини начало и конец по смыслу.",
   "hint": "Ищи, что логично следует из условия. В части с if — Past Simple, в результате — would / could / might.",
   "items": [
    {
     "pairs": [
      {
       "l": "If I had a guitar,",
       "r": "I would join a band.",
       "why": "Была бы гитара — играл бы в группе."
      },
      {
       "l": "If we had more money,",
       "r": "we could travel more.",
       "why": "Были бы деньги — могли бы больше путешествовать."
      },
      {
       "l": "If you went to bed earlier,",
       "r": "you wouldn't feel so tired.",
       "why": "Ложился бы раньше — не уставал бы так."
      },
      {
       "l": "If our school had a pool,",
       "r": "we could have swimming lessons.",
       "why": "Был бы бассейн — могли бы заниматься плаванием."
      },
      {
       "l": "If it snowed here in winter,",
       "r": "we would build snowmen.",
       "why": "Шёл бы снег — лепили бы снеговиков."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If I knew how to knit,",
        "r": "I would make you a scarf.",
        "why": "Умел бы вязать — связал бы шарф."
       },
       {
        "l": "If you lived closer,",
        "r": "we could meet every day.",
        "why": "Жил бы ближе — могли бы видеться каждый день."
       },
       {
        "l": "If they didn't have homework,",
        "r": "they would play outside.",
        "why": "Не было бы домашки — играли бы на улице."
       },
       {
        "l": "If the tickets weren't so expensive,",
        "r": "we might go to the concert.",
        "why": "Были бы билеты дешевле — возможно, пошли бы на концерт."
       },
       {
        "l": "If my brother had a car,",
        "r": "he would drive us to the lake.",
        "why": "Была бы машина — отвёз бы на озеро."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "В части с if — Past Simple (вторая форма). В результате — would + глагол в начальной форме.",
   "items": [
    {
     "q": "If I ___ (have) a camera, I would take photos of birds.",
     "answers": [
      "had"
     ],
     "why": "Часть с if в типе 2 — Past Simple: *had*.",
     "wrong": [
      {
       "a": [
        "have",
        "has"
       ],
       "why": "Тут «если бы» (в результате would) — нужен Past Simple: *had*."
      },
      {
       "a": [
        "would have"
       ],
       "why": "В части с if *would* не ставим: *had*."
      }
     ],
     "other": "Часть с if — Past Simple.",
     "retry": {
      "q": "If Tom ___ (know) the answer, he would tell us.",
      "answers": [
       "knew"
      ],
      "why": "Часть с if в типе 2 — Past Simple: know – *knew*.",
      "wrong": [
       {
        "a": [
         "know",
         "knows"
        ],
        "why": "Тут «если бы» (в результате would) — нужен Past Simple: *knew*."
       },
       {
        "a": [
         "knowed"
        ],
        "why": "know — неправильный глагол: know – *knew*."
       },
       {
        "a": [
         "would know"
        ],
        "why": "В части с if *would* не ставим: *knew*."
       }
      ],
      "other": "Часть с if — Past Simple."
     }
    },
    {
     "q": "If my parents ___ (buy) me a skateboard, I would ride it every day.",
     "answers": [
      "bought"
     ],
     "why": "Часть с if в типе 2 — Past Simple: buy – *bought*.",
     "wrong": [
      {
       "a": [
        "buy",
        "buys"
       ],
       "why": "Тут «если бы» (в результате would) — нужен Past Simple: *bought*."
      },
      {
       "a": [
        "buyed"
       ],
       "why": "buy — неправильный глагол: buy – *bought*."
      },
      {
       "a": [
        "would buy"
       ],
       "why": "В части с if *would* не ставим: *bought*."
      }
     ],
     "other": "Часть с if — Past Simple.",
     "retry": {
      "q": "If our town ___ (build) an ice rink, we would go skating every weekend.",
      "answers": [
       "built"
      ],
      "why": "Часть с if в типе 2 — Past Simple: build – *built*.",
      "wrong": [
       {
        "a": [
         "build",
         "builds"
        ],
        "why": "Тут «если бы» (в результате would) — нужен Past Simple: *built*."
       },
       {
        "a": [
         "builded"
        ],
        "why": "build — неправильный глагол: build – *built*."
       },
       {
        "a": [
         "would build"
        ],
        "why": "В части с if *would* не ставим: *built*."
       }
      ],
      "other": "Часть с if — Past Simple."
     }
    },
    {
     "q": "If we had a dog, we ___ (take) it for long walks.",
     "answers": [
      "would take",
      "'d take"
     ],
     "why": "Результат в типе 2 — would + глагол: *would take*.",
     "wrong": [
      {
       "a": [
        "will take"
       ],
       "why": "*will* — для типа 1. В части с if Past Simple (had) — *would take*."
      },
      {
       "a": [
        "took"
       ],
       "why": "took — «взял» (прошлое). В результате нужен would: *would take*."
      },
      {
       "a": [
        "would took",
        "would takes"
       ],
       "why": "После would — начальная форма глагола: *would take*."
      }
     ],
     "other": "Результат — would + глагол.",
     "retry": {
      "q": "If I won the lottery, I ___ (give) half the money to charity.",
      "answers": [
       "would give",
       "'d give"
      ],
      "why": "Результат в типе 2 — would + глагол: *would give*.",
      "wrong": [
       {
        "a": [
         "will give"
        ],
        "why": "*will* — для типа 1. В части с if Past Simple (won) — *would give*."
       },
       {
        "a": [
         "gave"
        ],
        "why": "gave — «отдал» (прошлое). В результате нужен would: *would give*."
       },
       {
        "a": [
         "would gave",
         "would gives"
        ],
        "why": "После would — начальная форма глагола: *would give*."
       }
      ],
      "other": "Результат — would + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Целый месяц каникул",
   "hint": "В части с if — Past Simple. В результате — would / might + глагол в начальной форме.",
   "items": [
    {
     "names": [
      "Sophie",
      "Dan"
     ],
     "scene": "Софи и Дэн мечтают, что бы они делали, если бы у них был целый свободный месяц.",
     "lines": [
      {
       "who": 0,
       "t": "What would you do if you ___ a whole month off school?",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "«Если бы был» — Past Simple: *had*."
        },
        {
         "t": "have",
         "why": "Это мечта (в начале would) — нужен Past Simple: *had*."
        },
        {
         "t": "would have",
         "why": "В части с if *would* не ставим: *had*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ to Australia and learn to surf.",
       "opts": [
        {
         "t": "would go",
         "ok": true,
         "why": "Результат в типе 2 — *would go*."
        },
        {
         "t": "will go",
         "why": "Это мечта, а не план — нужен *would go*."
        },
        {
         "t": "went",
         "why": "went — «поехал» (прошлое). Нужно «поехал бы»: *would go*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! And what would you do if you ___ a shark?",
       "opts": [
        {
         "t": "saw",
         "ok": true,
         "why": "«Если бы увидел» — Past Simple: see – *saw*."
        },
        {
         "t": "see",
         "why": "Это воображаемая ситуация — нужен Past Simple: *saw*."
        },
        {
         "t": "would see",
         "why": "В части с if *would* не ставим: *saw*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ out of the water very fast!",
       "opts": [
        {
         "t": "would get",
         "ok": true,
         "why": "Результат в типе 2 — would + начальная форма: *would get*."
        },
        {
         "t": "would got",
         "why": "После would — начальная форма: *would get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! If I had a month, I ___ learn to play the guitar.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "«Возможно, научилась бы» — *might learn*."
        },
        {
         "t": "will",
         "why": "*will* — для типа 1. Тут «если бы» (had) — *might* (или would)."
        }
       ]
      }
     ],
     "why": "If you had…, I would go…; if you saw…, I would get… — тип 2: мечтаем о том, чего нет.",
     "retry": {
      "names": [
       "Max",
       "Ella"
      ],
      "scene": "Макс и Элла мечтают, что бы они сделали с миллионом фунтов.",
      "lines": [
       {
        "who": 0,
        "t": "What would you do if you ___ a million pounds?",
        "opts": [
         {
          "t": "won",
          "ok": true,
          "why": "«Если бы выиграла» — Past Simple: win – *won*."
         },
         {
          "t": "win",
          "why": "Это мечта (в начале would) — нужен Past Simple: *won*."
         },
         {
          "t": "would win",
          "why": "В части с if *would* не ставим: *won*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ a big house with a swimming pool.",
        "opts": [
         {
          "t": "would buy",
          "ok": true,
          "why": "Результат в типе 2 — *would buy*."
         },
         {
          "t": "will buy",
          "why": "Это мечта, а не план — нужен *would buy*."
         },
         {
          "t": "bought",
          "why": "bought — «купила» (прошлое). Нужно «купила бы»: *would buy*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what if your friends ___ to stay with you?",
        "opts": [
         {
          "t": "wanted",
          "ok": true,
          "why": "«Если бы захотели» — Past Simple: *wanted*."
         },
         {
          "t": "want",
          "why": "Это воображаемая ситуация — нужен Past Simple: *wanted*."
         },
         {
          "t": "would want",
          "why": "В части с if *would* не ставим: *wanted*."
         }
        ]
       },
       {
        "who": 1,
        "t": "They ___ stay as long as they liked!",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "«Могли бы» в типе 2 — *could stay*."
         },
         {
          "t": "can",
          "why": "*can* — для реальных ситуаций. Тут мечта — *could*."
         },
         {
          "t": "could to",
          "why": "После could — глагол без to: *could stay*."
         }
        ]
       }
      ],
      "why": "If you won…, I would buy…; if your friends wanted…, they could stay… — тип 2."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Тип 1 или тип 2?",
   "hint": "Тип 1 — может случиться: if + Present Simple, will. Тип 2 — «если бы»: if + Past Simple, would / could / might.",
   "items": [
    {
     "cols": [
      "Тип 1: может случиться",
      "Тип 2: если бы…"
     ],
     "why": "Тип 1 — Present Simple + will; тип 2 — Past Simple + would.",
     "cards": [
      {
       "t": "If it rains tomorrow, we'll stay at home.",
       "c": 0,
       "why": "Вполне может случиться: rains + will — тип 1."
      },
      {
       "t": "If we finish early, we'll go to the cinema.",
       "c": 0,
       "why": "Вполне может случиться: finish + will — тип 1."
      },
      {
       "t": "If you come to the party, you'll meet my cousin.",
       "c": 0,
       "why": "Вполне может случиться: come + will — тип 1."
      },
      {
       "t": "If I had wings, I would fly to school.",
       "c": 1,
       "why": "Крыльев нет — фантазия: had + would — тип 2."
      },
      {
       "t": "If we lived in Spain, we would speak Spanish.",
       "c": 1,
       "why": "Мы не живём в Испании: lived + would — тип 2."
      },
      {
       "t": "If my cat spoke English, it would complain all day.",
       "c": 1,
       "why": "Кошки не говорят — фантазия: spoke + would — тип 2."
      }
     ],
     "retry": {
      "cols": [
       "Тип 1: может случиться",
       "Тип 2: если бы…"
      ],
      "why": "Тип 1 — Present Simple + will; тип 2 — Past Simple + would.",
      "cards": [
       {
        "t": "If you join the team, you'll make new friends.",
        "c": 0,
        "why": "Вполне может случиться: join + will — тип 1."
       },
       {
        "t": "If Dad has time, he'll help us.",
        "c": 0,
        "why": "Вполне может случиться: has + will — тип 1."
       },
       {
        "t": "If the shop is open, I'll buy some batteries.",
        "c": 0,
        "why": "Вполне может случиться: is + will — тип 1."
       },
       {
        "t": "If I had a time machine, I would visit the dinosaurs.",
        "c": 1,
        "why": "Машины времени нет — фантазия: had + would — тип 2."
       },
       {
        "t": "If we didn't have school, we would play all day.",
        "c": 1,
        "why": "Школа есть — это «если бы»: didn't have + would — тип 2."
       },
       {
        "t": "If people lived on Mars, they would need special houses.",
        "c": 1,
        "why": "Люди не живут на Марсе: lived + would — тип 2."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "А если бы…?",
   "say": "На самом деле всё не так. Скажи, что было бы, если бы…",
   "hint": "Нет → есть, не живём → живём. В части с if — Past Simple, в результате — would / could + глагол.",
   "items": [
    {
     "src": "I don't have a bike, so I can't cycle to school.",
     "task": "Начни так: If I had…",
     "answers": [
      "If I had a bike, I could cycle to school.",
      "If I had a bike, I would cycle to school.",
      "If I had a bike, I'd cycle to school."
     ],
     "why": "Тип 2: *If I had* a bike, I *could cycle* to school.",
     "wrong": [
      {
       "a": [
        "If I had a bike, I can cycle to school.",
        "If I had a bike, I will cycle to school."
       ],
       "why": "Тип 2 — в результате *could* или *would*, а не can / will."
      },
      {
       "a": [
        "If I have a bike, I can cycle to school.",
        "If I have a bike, I will cycle to school."
       ],
       "why": "Велосипеда нет — это «если бы»: *If I had*…, I could…"
      },
      {
       "a": [
        "If I had a bike, I could cycled to school.",
        "If I had a bike, I would cycled to school."
       ],
       "why": "После could / would — начальная форма: *cycle*."
      }
     ],
     "other": "Схема: If I had a bike, I could / would + глагол …",
     "retry": {
      "src": "We don't live near the sea, so we don't go surfing.",
      "task": "Начни так: If we lived…",
      "answers": [
       "If we lived near the sea, we would go surfing.",
       "If we lived near the sea, we'd go surfing.",
       "If we lived near the sea, we could go surfing."
      ],
      "why": "Тип 2: *If we lived* near the sea, we *would go* surfing.",
      "wrong": [
       {
        "a": [
         "If we lived near the sea, we will go surfing."
        ],
        "why": "Тип 2 — в результате *would*, а не will."
       },
       {
        "a": [
         "If we live near the sea, we will go surfing."
        ],
        "why": "Мы не живём у моря — это «если бы»: *If we lived*…, we would…"
       },
       {
        "a": [
         "If we lived near the sea, we went surfing."
        ],
        "why": "В результате нужен would: *we would go* surfing."
       }
      ],
      "other": "Схема: If we lived near the sea, we would + глагол …"
     }
    },
    {
     "src": "She doesn't know his number, so she won't call him.",
     "task": "Начни так: If she knew…",
     "answers": [
      "If she knew his number, she would call him.",
      "If she knew his number, she'd call him.",
      "If she knew his number, she could call him."
     ],
     "why": "Тип 2: *If she knew* his number, she *would call* him.",
     "wrong": [
      {
       "a": [
        "If she knew his number, she will call him."
       ],
       "why": "Тип 2 — в результате *would*, а не will."
      },
      {
       "a": [
        "If she knows his number, she will call him."
       ],
       "why": "Номера она не знает — это «если бы»: *If she knew*…, she would…"
      },
      {
       "a": [
        "If she knew his number, she would called him.",
        "If she knew his number, she would calls him."
       ],
       "why": "После would — начальная форма: *call*."
      }
     ],
     "other": "Схема: If she knew his number, she would + глагол …",
     "retry": {
      "src": "They don't have enough money, so they won't go on holiday.",
      "task": "Начни так: If they had…",
      "answers": [
       "If they had enough money, they would go on holiday.",
       "If they had enough money, they'd go on holiday.",
       "If they had enough money, they could go on holiday."
      ],
      "why": "Тип 2: *If they had* enough money, they *would go* on holiday.",
      "wrong": [
       {
        "a": [
         "If they had enough money, they will go on holiday."
        ],
        "why": "Тип 2 — в результате *would*, а не will."
       },
       {
        "a": [
         "If they have enough money, they will go on holiday."
        ],
        "why": "Денег нет — это «если бы»: *If they had*…, they would…"
       },
       {
        "a": [
         "If they had enough money, they would went on holiday."
        ],
        "why": "После would — начальная форма: *go*."
       }
      ],
      "other": "Схема: If they had enough money, they would + глагол …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "В части с if — Past Simple, без would. В результате — would / could / might + начальная форма глагола.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "If I had more time, I would read more books.",
       "ok": true,
       "why": "Верно: had + would read — тип 2.",
       "brief": "тип 2 — всё на месте."
      },
      {
       "s": "If we would live in London, we would visit lots of museums.",
       "ok": false,
       "why": "В части с if would не ставим: *If we lived* in London…",
       "brief": "после if без would."
      },
      {
       "s": "If you asked him, he might help you.",
       "ok": true,
       "why": "Верно: asked + might help — «возможно, помог бы».",
       "brief": "might + глагол."
      },
      {
       "s": "If I knew the answer, I will tell you.",
       "ok": false,
       "why": "Тип 2 — в результате would: I *would tell* you.",
       "brief": "нужно would."
      },
      {
       "s": "If they had a garden, they could grow vegetables.",
       "ok": true,
       "why": "Верно: had + could grow — «могли бы».",
       "brief": "could + глагол."
      }
     ],
     "why": "Тип 2: if + Past Simple, результат — would / could / might + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "If my sister had a phone, she would call me every day.",
        "ok": true,
        "why": "Верно: had + would call — тип 2.",
        "brief": "тип 2 — всё на месте."
       },
       {
        "s": "If I win a million, I would buy a castle.",
        "ok": false,
        "why": "С would в результате — в части с if Past Simple: *If I won* a million…",
        "brief": "нужно won."
       },
       {
        "s": "If we went to the mountains, we could go snowboarding.",
        "ok": true,
        "why": "Верно: went + could go — «могли бы».",
        "brief": "could + глагол."
       },
       {
        "s": "If you trained harder, you would won the match.",
        "ok": false,
        "why": "После would — начальная форма: you would *win* the match.",
        "brief": "would win."
       },
       {
        "s": "If people walked more, they would be healthier.",
        "ok": true,
        "why": "Верно: walked + would be — тип 2.",
        "brief": "тип 2 — всё на месте."
       }
      ],
      "why": "Тип 2: if + Past Simple, результат — would / could / might + глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Past Simple — не всегда прошлое",
   "hint": "После if в типе 2 Past Simple значит «если бы» — это о настоящем или будущем. Реальное прошлое — со словами last year, yesterday, ago.",
   "items": [
    {
     "task": "Нажми на глаголы в Past Simple, которые значат «если бы», а не прошлое.",
     "text": "I love music. If I had a guitar, I would play it all day. If my parents bought me some drums, our neighbours would be very angry! Last year I played the piano in the school concert.",
     "ok": [
      5,
      17
     ],
     "notes": {
      "30": "*played* — реальное прошлое (last year): я правда играл. Это не «если бы»."
     },
     "why": "«Если бы»: had, bought — после if в типе 2. А played (last year) — обычное прошлое.",
     "retry": {
      "task": "Нажми на глаголы в Past Simple, которые значат «если бы», а не прошлое.",
      "text": "My dream is to travel. If I had a lot of money, I would go to Japan. If we lived by the sea, I would learn to sail. Last summer we went to Spain.",
      "ok": [
       7,
       19
      ],
      "notes": {
       "31": "*went* — реальное прошлое (last summer): мы правда ездили. Это не «если бы»."
      },
      "why": "«Если бы»: had, lived — после if в типе 2. А went (last summer) — обычное прошлое."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "В части с if — Past Simple, в результате — would / could / might + глагол.",
   "items": [
    {
     "ru": "Если бы у меня был свободный день, я бы пошёл на рыбалку.",
     "words": [
      "if",
      "I",
      "had",
      "a",
      "free",
      "day",
      "I",
      "would",
      "go",
      "fishing"
     ],
     "extra": [
      "have"
     ],
     "answer": "If I had a free day, I would go fishing.",
     "alt": [
      "I would go fishing if I had a free day."
     ],
     "why": "If I *had* (Past Simple), I *would go* (would + глагол).",
     "extraWhy": {
      "have": "«Если бы был» — Past Simple: *had*, а не have."
     },
     "retry": {
      "ru": "Если бы мы жили в деревне, у нас была бы лошадь.",
      "words": [
       "if",
       "we",
       "lived",
       "in",
       "the",
       "countryside",
       "we",
       "would",
       "have",
       "a",
       "horse"
      ],
      "extra": [
       "live"
      ],
      "answer": "If we lived in the countryside, we would have a horse.",
      "alt": [
       "We would have a horse if we lived in the countryside."
      ],
      "why": "If we *lived* (Past Simple), we *would have* (would + глагол).",
      "extraWhy": {
       "live": "«Если бы жили» — Past Simple: *lived*, а не live."
      }
     }
    },
    {
     "ru": "Если бы ты попробовал, тебе, возможно, понравилось бы.",
     "words": [
      "if",
      "you",
      "tried",
      "it",
      "you",
      "might",
      "like",
      "it"
     ],
     "extra": [
      "will"
     ],
     "answer": "If you tried it, you might like it.",
     "alt": [
      "You might like it if you tried it."
     ],
     "why": "If you *tried* (Past Simple), you *might like* — «возможно, …бы».",
     "extraWhy": {
      "will": "will — для типа 1. В типе 2 — *might* (или would)."
     },
     "retry": {
      "ru": "Если бы у нас была лодка, мы могли бы покататься по озеру.",
      "words": [
       "if",
       "we",
       "had",
       "a",
       "boat",
       "we",
       "could",
       "sail",
       "on",
       "the",
       "lake"
      ],
      "extra": [
       "can"
      ],
      "answer": "If we had a boat, we could sail on the lake.",
      "alt": [
       "We could sail on the lake if we had a boat."
      ],
      "why": "If we *had* (Past Simple), we *could sail* — «могли бы».",
      "extraWhy": {
       "can": "can — для реальных ситуаций. «Могли бы» — *could*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Тип 2: в части с if — Past Simple, в результате — would / could / might, а не will.",
   "items": [
    {
     "s": "We can't have pets in our flat. If I have a dog, I would call it Rex.",
     "bad": 9,
     "fix": [
      "had"
     ],
     "why": "Питомцев держать нельзя — это «если бы», тип 2: в части с if Past Simple: *had*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "Нужен Past Simple: *had*."
      }
     ],
     "pick": {
      "13": "*would* — верно: собаки нет и не будет, это «если бы» — тип 2."
     },
     "retry": {
      "s": "Our flat is very small. If we live in a big house, we would have a games room.",
      "bad": 7,
      "fix": [
       "lived"
      ],
      "why": "Квартира маленькая, большого дома нет — это «если бы», тип 2: в части с if Past Simple: *lived*.",
      "wrong": [
       {
        "a": [
         "lives"
        ],
        "why": "Нужен Past Simple: *lived*."
       }
      ],
      "pick": {
       "13": "*would* — верно: большого дома нет, это «если бы» — тип 2."
      }
     }
    },
    {
     "s": "My friends live in another city. If they came round, we will play board games all night.",
     "bad": 11,
     "fix": [
      "would",
      "could",
      "might"
     ],
     "why": "Друзья живут в другом городе — это «если бы», тип 2: в части с if Past Simple (came), в результате *would* (could, might).",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "can — для реальных ситуаций. В типе 2 — *would* или *could*."
      }
     ],
     "pick": {
      "8": "*came* — верно: друзья далеко, это «если бы» — Past Simple в части с if."
     },
     "retry": {
      "s": "It's the middle of July. If it snowed tomorrow, we will build a snowman.",
      "bad": 10,
      "fix": [
       "would",
       "could",
       "might"
      ],
      "why": "Снег в июле почти невозможен — это «если бы», тип 2: в части с if Past Simple (snowed), в результате *would* (could, might).",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "can — для реальных ситуаций. В типе 2 — *would* или *could*."
       }
      ],
      "pick": {
       "7": "*snowed* — верно: снег в июле почти невозможен, это «если бы» — Past Simple в части с if."
      }
     }
    }
   ]
  }
 ]
};
