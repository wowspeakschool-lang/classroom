/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-simple-ed",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Simple",
 "title": "Past Simple: как пишется -ed (stopped, tried, stayed)",
 "video": "10+/Places to go+Past Simple regular verbs.mp4",
 "memo": {
  "rule": "У правильных глаголов в Past Simple на конце {o:-ed}. Но смотри, *чем кончается слово*: иногда пишем только {o:-d}, иногда y меняется на {o:i}, а иногда последняя буква {o:удваивается}.",
  "table": {
   "head": [
    "Глагол кончается на…",
    "Что делаем",
    "Пример"
   ],
   "rows": [
    [
     "обычно",
     "+ {o:ed}",
     "walk → walk{o:ed}\nгулял"
    ],
    [
     "-e",
     "+ {o:d}",
     "arrive → arrive{o:d}\nприехал"
    ],
    [
     "согласная + y",
     "y → {o:ied}",
     "try → tr{o:ied}\nпопробовал"
    ],
    [
     "гласная + y",
     "+ {o:ed},\ny остаётся",
     "stay → stay{o:ed}\nостановился, жил"
    ],
    [
     "одна гласная +\nодна согласная\n(короткое слово)",
     "согласную {o:удваиваем} + ed",
     "stop → sto{o:pped}\nостановился"
    ],
    [
     "одна гласная + l",
     "l {o:удваиваем} + ed",
     "travel → trave{o:lled}\nпутешествовал"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "We stoped at a café.",
    "good": "We stopped at a café.",
    "why": "stop: одна гласная o + одна согласная p → *pp*."
   },
   {
    "bad": "My sister studyed in London.",
    "good": "My sister studied in London.",
    "why": "d + y — согласная перед y → *ied*."
   },
   {
    "bad": "We staied in a hotel.",
    "good": "We stayed in a hotel.",
    "why": "a + y — гласная перед y → просто *ed*."
   }
  ],
  "remember": "Удваиваем, только если в конце *одна* гласная + *одна* согласная: st*op* → sto{o:pp}ed. Две гласные (r*ai*n) или две согласные (he*lp*) — не удваиваем: rained, helped.",
  "note": "Никогда не удваиваем w, x, y: snowed, fixed, played. И не удваиваем, если ударение на первом слоге: visit → visited, open → opened. Исключение — l: travel → travelled.",
  "examples": [
   {
    "en": "We stopped at a little café in the old town.",
    "ru": "Мы остановились в маленьком кафе в старом городе."
   },
   {
    "en": "My sister tried snails in Paris!",
    "ru": "Моя сестра попробовала улиток в Париже!"
   },
   {
    "en": "We stayed at the campsite for a week.",
    "ru": "Мы жили в кемпинге неделю."
   },
   {
    "en": "Last year we travelled around Scotland by bike.",
    "ru": "В прошлом году мы путешествовали по Шотландии на велосипедах."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как пишется?",
   "hint": "Посмотри на конец глагола: -e, -y, одна гласная + одна согласная?",
   "items": [
    {
     "q": "We ___ at a little café for lunch.",
     "opts": [
      {
       "t": "stopped",
       "ok": true,
       "why": "stop: одна гласная o + одна согласная p → удваиваем: *stopped*."
      },
      {
       "t": "stoped",
       "why": "В stop одна гласная + одна согласная — p удваиваем: *stopped*."
      },
      {
       "t": "stopd",
       "why": "-d без e пишем только после -e (like → liked). Здесь: *stopped*."
      }
     ],
     "retry": {
      "q": "Mum ___ our trip to London very carefully.",
      "opts": [
       {
        "t": "planned",
        "ok": true,
        "why": "plan: одна гласная a + одна согласная n → удваиваем: *planned*."
       },
       {
        "t": "planed",
        "why": "В plan одна гласная + одна согласная — n удваиваем: *planned*."
       },
       {
        "t": "plannd",
        "why": "Окончание пишем полностью: plan → *planned*."
       }
      ]
     }
    },
    {
     "q": "I ___ to call you, but my phone was dead.",
     "opts": [
      {
       "t": "tried",
       "ok": true,
       "why": "try: согласная r + y → y меняем на ied: *tried*."
      },
      {
       "t": "tryed",
       "why": "Перед y согласная (r) → y меняем: *tried*."
      },
      {
       "t": "tride",
       "why": "Такой формы нет: try → *tried*."
      }
     ],
     "retry": {
      "q": "My cousin ___ Spanish in Madrid last summer.",
      "opts": [
       {
        "t": "studied",
        "ok": true,
        "why": "study: согласная d + y → ied: *studied*."
       },
       {
        "t": "studyed",
        "why": "Перед y согласная (d) → y меняем: *studied*."
       },
       {
        "t": "studed",
        "why": "y не пропадает, а меняется на i: *studied*."
       }
      ]
     }
    },
    {
     "q": "We ___ the boat trip very much.",
     "opts": [
      {
       "t": "enjoyed",
       "ok": true,
       "why": "enjoy: гласная o + y → просто + ed: *enjoyed*."
      },
      {
       "t": "enjoied",
       "why": "Перед y гласная (o) → y не меняем: *enjoyed*."
      },
      {
       "t": "enjoyd",
       "why": "Окончание пишем полностью: enjoy + *ed*."
      }
     ],
     "retry": {
      "q": "They ___ volleyball on the beach all day.",
      "opts": [
       {
        "t": "played",
        "ok": true,
        "why": "play: гласная a + y → просто + ed: *played*."
       },
       {
        "t": "plaied",
        "why": "Перед y гласная (a) → y не меняем: *played*."
       },
       {
        "t": "playd",
        "why": "Окончание пишем полностью: play + *ed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Разложи по правилам",
   "say": "Как получится Past Simple? Разложи глаголы.",
   "hint": "-e → + d; согласная + y → ied; одна гласная + одна согласная → удвоить. Остальные — просто + ed.",
   "items": [
    {
     "cols": [
      "+ ed",
      "+ d",
      "y → ied",
      "удвоить + ed"
     ],
     "why": "rained (две гласные — не удваиваем), danced, hoped (на -e), carried, hurried (согласная + y), shopped, jogged (удвоение).",
     "cards": [
      {
       "t": "rain",
       "c": 0,
       "why": "ai — две гласные, не удваиваем: *rained*."
      },
      {
       "t": "dance",
       "c": 1,
       "why": "На -e: *danced*."
      },
      {
       "t": "carry",
       "c": 2,
       "why": "r + y: *carried*."
      },
      {
       "t": "shop",
       "c": 3,
       "why": "o + p: *shopped*."
      },
      {
       "t": "visit",
       "c": 0,
       "why": "Ударение на VI — не удваиваем: *visited*."
      },
      {
       "t": "hope",
       "c": 1,
       "why": "На -e: *hoped*."
      },
      {
       "t": "hurry",
       "c": 2,
       "why": "r + y: *hurried*."
      },
      {
       "t": "jog",
       "c": 3,
       "why": "o + g: *jogged*."
      }
     ],
     "retry": {
      "cols": [
       "+ ed",
       "+ d",
       "y → ied",
       "удвоить + ed"
      ],
      "why": "helped, enjoyed (+ ed), smiled, closed (на -e), cried, worried (согласная + y), dropped, chatted (удвоение).",
      "cards": [
       {
        "t": "help",
        "c": 0,
        "why": "lp — две согласные, не удваиваем: *helped*."
       },
       {
        "t": "smile",
        "c": 1,
        "why": "На -e: *smiled*."
       },
       {
        "t": "cry",
        "c": 2,
        "why": "r + y: *cried*."
       },
       {
        "t": "drop",
        "c": 3,
        "why": "o + p: *dropped*."
       },
       {
        "t": "enjoy",
        "c": 0,
        "why": "o + y — гласная перед y: *enjoyed*."
       },
       {
        "t": "close",
        "c": 1,
        "why": "На -e: *closed*."
       },
       {
        "t": "worry",
        "c": 2,
        "why": "r + y: *worried*."
       },
       {
        "t": "chat",
        "c": 3,
        "why": "a + t: *chatted*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple. Следи за написанием!",
   "hint": "-e → + d; согласная + y → ied; одна гласная + одна согласная или -l → удвоить.",
   "items": [
    {
     "q": "Last summer we ___ around Italy by train. (travel)",
     "answers": [
      "travelled"
     ],
     "why": "travel кончается на -l → l удваиваем: *travelled*.",
     "wrong": [
      {
       "a": [
        "traveled"
       ],
       "why": "Так пишут в Америке. В британском английском (и в нашем учебнике) l удваивают: *travelled*."
      },
      {
       "a": [
        "travel",
        "travels"
       ],
       "why": "Это было прошлым летом → Past Simple: *travelled*."
      }
     ],
     "other": "travel + l + ed.",
     "retry": {
      "q": "Dad ___ along the beach every morning of our holiday. (jog)",
      "answers": [
       "jogged"
      ],
      "why": "jog: одна гласная + одна согласная → g удваиваем: *jogged*.",
      "wrong": [
       {
        "a": [
         "joged"
        ],
        "why": "В jog одна гласная + одна согласная — g удваиваем: *jogged*."
       },
       {
        "a": [
         "jog",
         "jogs"
        ],
        "why": "Это было на каникулах → Past Simple: *jogged*."
       }
      ],
      "other": "jog + g + ed."
     }
    },
    {
     "q": "The baby ___ all night on the plane. (cry)",
     "answers": [
      "cried"
     ],
     "why": "cry: согласная r + y → ied: *cried*.",
     "wrong": [
      {
       "a": [
        "cryed"
       ],
       "why": "Перед y согласная (r) → y меняем на i: *cried*."
      },
      {
       "a": [
        "cry",
        "cries"
       ],
       "why": "Это было в самолёте, в прошлом → *cried*."
      }
     ],
     "other": "cry: y → ied.",
     "retry": {
      "q": "Tom ___ my heavy suitcase to the taxi. (carry)",
      "answers": [
       "carried"
      ],
      "why": "carry: согласная r + y → ied: *carried*.",
      "wrong": [
       {
        "a": [
         "carryed"
        ],
        "why": "Перед y согласная (r) → y меняем на i: *carried*."
       },
       {
        "a": [
         "carry",
         "carries"
        ],
        "why": "Это уже было → *carried*."
       }
      ],
      "other": "carry: y → ied."
     }
    },
    {
     "q": "We ___ at the campsite at midnight. (arrive)",
     "answers": [
      "arrived"
     ],
     "why": "arrive кончается на -e → только + d: *arrived*.",
     "wrong": [
      {
       "a": [
        "arriveed"
       ],
       "why": "На -e добавляем только d: *arrived*."
      },
      {
       "a": [
        "arrive",
        "arrives"
       ],
       "why": "Это уже было → *arrived*."
      }
     ],
     "other": "arrive + d.",
     "retry": {
      "q": "Everyone ___ at the beach party. (dance)",
      "answers": [
       "danced"
      ],
      "why": "dance кончается на -e → только + d: *danced*.",
      "wrong": [
       {
        "a": [
         "danceed"
        ],
        "why": "На -e добавляем только d: *danced*."
       },
       {
        "a": [
         "dance",
         "dances"
        ],
        "why": "Вечеринка уже прошла → *danced*."
       }
      ],
      "other": "dance + d."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни, когда удваиваем согласную и когда меняем y на i.",
   "items": [
    {
     "q": "Четыре глагола образуют прошлое по одному правилу, один — по другому. Найди его.",
     "cards": [
      {
       "t": "stop → stopped",
       "why": "Одна гласная + одна согласная → удвоение."
      },
      {
       "t": "plan → planned",
       "why": "Одна гласная + одна согласная → удвоение."
      },
      {
       "t": "rain → rained",
       "ok": true,
       "why": "Лишнее: в rain *две* гласные (ai) — не удваиваем, просто + ed."
      },
      {
       "t": "shop → shopped",
       "why": "Одна гласная + одна согласная → удвоение."
      },
      {
       "t": "skip → skipped",
       "why": "Одна гласная + одна согласная → удвоение."
      }
     ],
     "why": "stopped, planned, shopped, skipped — удвоение. В rain две гласные, поэтому rained.",
     "retry": {
      "q": "Четыре глагола образуют прошлое по одному правилу, один — по другому. Найди его.",
      "cards": [
       {
        "t": "try → tried",
        "why": "Согласная + y → ied."
       },
       {
        "t": "carry → carried",
        "why": "Согласная + y → ied."
       },
       {
        "t": "study → studied",
        "why": "Согласная + y → ied."
       },
       {
        "t": "play → played",
        "ok": true,
        "why": "Лишнее: перед y *гласная* (a) — y остаётся, просто + ed."
       },
       {
        "t": "hurry → hurried",
        "why": "Согласная + y → ied."
       }
      ],
      "why": "tried, carried, studied, hurried — согласная + y → ied. В play перед y гласная, поэтому played."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Выходные в городе",
   "hint": "-e → + d; согласная + y → ied; гласная + y → + ed; одна гласная + одна согласная → удвоить.",
   "items": [
    {
     "names": [
      "Sam",
      "Zoe"
     ],
     "scene": "Сэм и Зоя в понедельник рассказывают друг другу о выходных.",
     "lines": [
      {
       "who": 1,
       "t": "What did you do at the weekend, Sam?"
      },
      {
       "who": 0,
       "t": "I ___ the old town with my cousin.",
       "opts": [
        {
         "t": "explored",
         "ok": true,
         "why": "explore на -e → + d: *explored*."
        },
        {
         "t": "exploreed",
         "why": "На -e добавляем только d: *explored*."
        },
        {
         "t": "explorred",
         "why": "В explore на конце -e — ничего не удваиваем: *explored*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Did you go to the shops?"
      },
      {
       "who": 0,
       "t": "Yes, we ___ for hours!",
       "opts": [
        {
         "t": "shopped",
         "ok": true,
         "why": "shop: одна гласная + одна согласная → *shopped*."
        },
        {
         "t": "shoped",
         "why": "В shop одна гласная + одна согласная — p удваиваем: *shopped*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then it ___, so we went to the cinema.",
       "opts": [
        {
         "t": "rained",
         "ok": true,
         "why": "rain: две гласные (ai) — не удваиваем: *rained*."
        },
        {
         "t": "rainned",
         "why": "В rain две гласные (ai) — n не удваиваем: *rained*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sounds fun! I just ___ at home all weekend.",
       "opts": [
        {
         "t": "stayed",
         "ok": true,
         "why": "stay: гласная a + y → + ed: *stayed*."
        },
        {
         "t": "staied",
         "why": "Перед y гласная (a) — y не меняем: *stayed*."
        },
        {
         "t": "stayd",
         "why": "Окончание пишем полностью: stay + *ed*."
        }
       ]
      }
     ],
     "why": "explored (на -e), shopped (удвоение), rained (две гласные), stayed (гласная + y).",
     "retry": {
      "names": [
       "Max",
       "Ella"
      ],
      "scene": "Макс вернулся из Лондона и рассказывает Элле о поездке.",
      "lines": [
       {
        "who": 1,
        "t": "How was London, Max?"
       },
       {
        "who": 0,
        "t": "Great! We ___ the British Museum.",
        "opts": [
         {
          "t": "visited",
          "ok": true,
          "why": "visit: ударение на VI — не удваиваем: *visited*."
         },
         {
          "t": "visitted",
          "why": "В visit ударение на первом слоге — t не удваиваем: *visited*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then we ___ to catch a boat on the river.",
        "opts": [
         {
          "t": "hurried",
          "ok": true,
          "why": "hurry: согласная r + y → ied: *hurried*."
         },
         {
          "t": "hurryed",
          "why": "Перед y согласная (r) — y меняем: *hurried*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you like it?"
       },
       {
        "who": 0,
        "t": "I ___ every minute!",
        "opts": [
         {
          "t": "enjoyed",
          "ok": true,
          "why": "enjoy: гласная o + y → + ed: *enjoyed*."
         },
         {
          "t": "enjoied",
          "why": "Перед y гласная (o) — y не меняем: *enjoyed*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But my little brother ___ all the way home. He was so tired!",
        "opts": [
         {
          "t": "cried",
          "ok": true,
          "why": "cry: согласная r + y → ied: *cried*."
         },
         {
          "t": "cryed",
          "why": "Перед y согласная (r) — y меняем: *cried*."
         },
         {
          "t": "cryd",
          "why": "Такой формы нет: cry → *cried*."
         }
        ]
       }
      ],
      "why": "visited (не удваиваем), hurried, cried (согласная + y), enjoyed (гласная + y)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши его правильно.",
   "hint": "Ошибка в написании окончания: удвоение, -ied или -ed.",
   "items": [
    {
     "s": "On Saturday we stoped at a lovely little market.",
     "bad": 3,
     "fix": [
      "stopped"
     ],
     "why": "stop: одна гласная + одна согласная → p удваиваем: *stopped*.",
     "wrong": [
      {
       "a": [
        "stopt",
        "stopd"
       ],
       "why": "Окончание -ed пишем полностью, p удваиваем: *stopped*."
      }
     ],
     "pick": {
      "6": "lovely — прилагательное, оно верно.",
      "7": "little — верно."
     },
     "retry": {
      "s": "Last week my aunt planed a trip to Paris.",
      "bad": 4,
      "fix": [
       "planned"
      ],
      "why": "plan: одна гласная + одна согласная → n удваиваем: *planned*.",
      "wrong": [
       {
        "a": [
         "plannd"
        ],
        "why": "Окончание пишем полностью: *planned*."
       }
      ],
      "pick": {
       "6": "trip — существительное, оно верно."
      }
     }
    },
    {
     "s": "My brother studyed hard for his exams.",
     "bad": 2,
     "fix": [
      "studied"
     ],
     "why": "study: согласная d + y → ied: *studied*.",
     "wrong": [
      {
       "a": [
        "studed"
       ],
       "why": "y не пропадает, а меняется на i: *studied*."
      }
     ],
     "pick": {
      "3": "hard — верно: «усердно»."
     },
     "retry": {
      "s": "We enjoied the concert in the park.",
      "bad": 1,
      "fix": [
       "enjoyed"
      ],
      "why": "enjoy: гласная o + y → y остаётся: *enjoyed*.",
      "wrong": [
       {
        "a": [
         "enjoyd"
        ],
        "why": "Окончание пишем полностью: *enjoyed*."
       }
      ],
      "pick": {
       "3": "concert — верно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждый глагол на -ed: нужно ли удвоение? меняется ли y?",
   "items": [
    {
     "task": "Нажми на все глаголы, написанные *с ошибкой*.",
     "text": "Last Sunday we visitted the zoo. We stoped at the café and I tryed a huge ice cream. Then it rained, so we hurried home.",
     "ok": [
      3,
      7,
      13
     ],
     "notes": {
      "20": "*rained* — верно: в rain две гласные, не удваиваем.",
      "23": "*hurried* — верно: r + y → ied."
     },
     "why": "Ошибки: visitted → visited (ударение на VI), stoped → stopped (удвоение), tryed → tried (согласная + y). rained и hurried написаны верно.",
     "retry": {
      "task": "Нажми на все глаголы, написанные *с ошибкой*.",
      "text": "Last summer we travelled to Spain. We staied in a small hotel and shoped at the market every day. My sister danceed every night, and I relaxed on the beach.",
      "ok": [
       7,
       13,
       21
      ],
      "notes": {
       "3": "*travelled* — верно: l удваивается.",
       "26": "*relaxed* — верно: x не удваиваем."
      },
      "why": "Ошибки: staied → stayed (гласная + y), shoped → shopped (удвоение), danceed → danced (на -e только d). travelled и relaxed написаны верно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "say": "Перепиши предложение целиком, начиная с данного слова.",
   "hint": "Глагол — в Past Simple. Проверь написание окончания.",
   "items": [
    {
     "src": "I jog in the park.",
     "task": "Начни с *Yesterday*.",
     "answers": [
      "Yesterday I jogged in the park."
     ],
     "why": "jog: одна гласная + одна согласная → *jogged*.",
     "wrong": [
      {
       "a": [
        "Yesterday I joged in the park."
       ],
       "why": "В jog g удваиваем: *jogged*."
      },
      {
       "a": [
        "Yesterday I jog in the park."
       ],
       "why": "Yesterday — прошлое: *jogged*."
      }
     ],
     "other": "Yesterday + I + jogged + in the park.",
     "retry": {
      "src": "We chat on the bus.",
      "task": "Начни с *Yesterday*.",
      "answers": [
       "Yesterday we chatted on the bus."
      ],
      "why": "chat: одна гласная + одна согласная → *chatted*.",
      "wrong": [
       {
        "a": [
         "Yesterday we chated on the bus."
        ],
        "why": "В chat t удваиваем: *chatted*."
       },
       {
        "a": [
         "Yesterday we chat on the bus."
        ],
        "why": "Yesterday — прошлое: *chatted*."
       }
      ],
      "other": "Yesterday + we + chatted + on the bus."
     }
    },
    {
     "src": "They hurry to the station.",
     "task": "Начни с *Yesterday*.",
     "answers": [
      "Yesterday they hurried to the station."
     ],
     "why": "hurry: согласная r + y → *hurried*.",
     "wrong": [
      {
       "a": [
        "Yesterday they hurryed to the station."
       ],
       "why": "Перед y согласная — y меняем: *hurried*."
      },
      {
       "a": [
        "Yesterday they hurry to the station."
       ],
       "why": "Yesterday — прошлое: *hurried*."
      }
     ],
     "other": "Yesterday + they + hurried + to the station.",
     "retry": {
      "src": "We plan a picnic by the lake.",
      "task": "Начни с *Yesterday*.",
      "answers": [
       "Yesterday we planned a picnic by the lake."
      ],
      "why": "plan: одна гласная + одна согласная → *planned*.",
      "wrong": [
       {
        "a": [
         "Yesterday we planed a picnic by the lake."
        ],
        "why": "В plan n удваиваем: *planned*."
       },
       {
        "a": [
         "Yesterday we plan a picnic by the lake."
        ],
        "why": "Yesterday — прошлое: *planned*."
       }
      ],
      "other": "Yesterday + we + planned + a picnic by the lake."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или ошибка?",
   "say": "Проверь, верно ли написана форма Past Simple.",
   "hint": "Одна гласная + одна согласная → удвоить; -l → удвоить; согласная + y → ied; гласная + y → ed.",
   "items": [
    {
     "q": "Верно ли написан глагол?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "skip → skipped",
       "ok": true,
       "why": "i + p → удвоение. Верно.",
       "brief": "skipped — верно."
      },
      {
       "s": "enjoy → enjoied",
       "ok": false,
       "why": "Перед y гласная — y не меняем: *enjoyed*.",
       "brief": "Нужно: enjoyed."
      },
      {
       "s": "travel → travelled",
       "ok": true,
       "why": "-l удваиваем. Верно.",
       "brief": "travelled — верно."
      },
      {
       "s": "rain → rainned",
       "ok": false,
       "why": "Две гласные (ai) — не удваиваем: *rained*.",
       "brief": "Нужно: rained."
      },
      {
       "s": "hope → hoped",
       "ok": true,
       "why": "На -e — только d. Верно.",
       "brief": "hoped — верно."
      }
     ],
     "why": "skipped, travelled — удвоение; enjoyed — гласная + y; rained — две гласные; hoped — на -e.",
     "retry": {
      "q": "Верно ли написан глагол?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "study → studied",
        "ok": true,
        "why": "d + y → ied. Верно.",
        "brief": "studied — верно."
       },
       {
        "s": "play → plaied",
        "ok": false,
        "why": "Перед y гласная — y не меняем: *played*.",
        "brief": "Нужно: played."
       },
       {
        "s": "dance → danced",
        "ok": true,
        "why": "На -e — только d. Верно.",
        "brief": "danced — верно."
       },
       {
        "s": "visit → visitted",
        "ok": false,
        "why": "Ударение на VI — не удваиваем: *visited*.",
        "brief": "Нужно: visited."
       },
       {
        "s": "clap → clapped",
        "ok": true,
        "why": "a + p → удвоение. Верно.",
        "brief": "clapped — верно."
       }
      ],
      "why": "studied — согласная + y; played — гласная + y; danced — на -e; visited — без удвоения; clapped — удвоение."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Какое правило?",
   "say": "Соедини глагол с правилом, по которому пишется его прошедшая форма.",
   "hint": "Смотри на последние буквы глагола.",
   "items": [
    {
     "pairs": [
      {
       "l": "hope",
       "r": "+ d",
       "why": "На -e: *hoped*."
      },
      {
       "l": "cry",
       "r": "y → ied",
       "why": "Согласная + y: *cried*."
      },
      {
       "l": "plan",
       "r": "удвоить n + ed",
       "why": "Одна гласная + одна согласная: *planned*."
      },
      {
       "l": "enjoy",
       "r": "+ ed, y остаётся",
       "why": "Гласная + y: *enjoyed*."
      },
      {
       "l": "travel",
       "r": "удвоить l + ed",
       "why": "-l удваиваем: *travelled*."
      },
      {
       "l": "fix",
       "r": "+ ed, x не удваиваем",
       "why": "x не удваиваем: *fixed*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "smile",
        "r": "+ d",
        "why": "На -e: *smiled*."
       },
       {
        "l": "worry",
        "r": "y → ied",
        "why": "Согласная + y: *worried*."
       },
       {
        "l": "drop",
        "r": "удвоить p + ed",
        "why": "Одна гласная + одна согласная: *dropped*."
       },
       {
        "l": "stay",
        "r": "+ ed, y остаётся",
        "why": "Гласная + y: *stayed*."
       },
       {
        "l": "cancel",
        "r": "удвоить l + ed",
        "why": "-l удваиваем: *cancelled*."
       },
       {
        "l": "snow",
        "r": "+ ed, w не удваиваем",
        "why": "w не удваиваем: *snowed*."
       }
      ]
     }
    }
   ]
  }
 ]
};
