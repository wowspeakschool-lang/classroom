/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-present-perfect-continuous",
 "grade": 7,
 "group": "10+",
 "module": "Module 8 · Green issues",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: I've been waiting for an hour",
 "memo": {
  "rule": "*Present Perfect Continuous* — действие началось в прошлом и *всё ещё идёт* (говорим, сколько оно уже длится) или только что закончилось и *видны его следы*.",
  "table": {
   "head": [
    "Кто",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I, you,\nwe, they",
     "{o:have been}\n+ V{o:-ing}",
     "We{o:'ve been planting} trees {b:since} 9 o'clock.\nМы сажаем деревья с девяти часов."
    ],
    [
     "he, she, it",
     "{o:has been}\n+ V{o:-ing}",
     "She{o:'s been working} {b:for} two hours.\nОна работает уже два часа."
    ],
    [
     "Вопрос",
     "{p:How long}\n{o:have} you {o:been}…?",
     "{p:How long} {o:have} you {o:been learning} English?\nСколько ты уже учишь английский?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда так говорят",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Сколько\nуже идёт",
      "I{o:'ve been waiting} {b:for an hour}.\nЯ жду уже час (и ещё жду)."
     ],
     [
      "Видны\nследы",
      "Your hands are dirty. {o:Have} you {o:been painting}?\nУ тебя грязные руки. Ты рисовал?"
     ]
    ]
   },
   {
    "title": "since или for?",
    "head": [
     "{b:since} — с какого момента",
     "{b:for} — сколько времени"
    ],
    "rows": [
     [
      "since 9 o'clock, since Monday, since 2020",
      "for an hour, for two days, for years"
     ]
    ]
   },
   {
    "title": "live, work, teach, feel — можно и так, и так",
    "head": [
     "Present Perfect",
     "Present Perfect Continuous"
    ],
    "rows": [
     [
      "She {o:has lived} here for ten years.\nОна живёт здесь десять лет.",
      "She {o:has been living} here for ten years.\nТо же самое."
     ],
     [
      "He {o:has worked} at the zoo since 2019.\nОн работает в зоопарке с 2019 года.",
      "He {o:has been working} at the zoo since 2019.\nТо же самое."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am waiting for an hour.",
    "good": "I have been waiting for an hour.",
    "why": "По-русски «жду уже час», а по-английски — have been + -ing."
   },
   {
    "bad": "She has been work since 8 o'clock.",
    "good": "She has been working since 8 o'clock.",
    "why": "После been — глагол с -ing."
   },
   {
    "bad": "We have been cleaning the park since two hours.",
    "good": "We have been cleaning the park for two hours.",
    "why": "Сколько времени — *for*; since — с какого момента."
   }
  ],
  "remember": "{o:have / has been + -ing} — «уже столько-то идёт». {b:since} — с какого момента, {b:for} — сколько времени.",
  "note": "С глаголами *live, work, teach, feel* смысл не меняется: has lived = has been living. С другими глаголами разница есть, её разберём в Module 9.",
  "examples": [
   {
    "en": "I've been playing the piano for three years.",
    "ru": "Я играю на пианино уже три года."
   },
   {
    "en": "We've been cleaning the beach since 10 o'clock.",
    "ru": "Мы убираем пляж с десяти часов."
   },
   {
    "en": "Your hands are dirty. Have you been gardening?",
    "ru": "У тебя грязные руки. Ты работал в саду?"
   },
   {
    "en": "My aunt has been living in Canada for ten years.",
    "ru": "Моя тётя живёт в Канаде десять лет (= has lived — смысл тот же)."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Действие идёт до сих пор — *have / has been* + глагол с *-ing*. he, she, it — has; I, you, we, they — have. since — с какого момента, for — сколько.",
   "items": [
    {
     "q": "We ___ litter on the beach since 10 o'clock. We're so tired!",
     "opts": [
      {
       "t": "have been picking up",
       "ok": true,
       "why": "Начали в 10 и всё ещё собираем — *have been picking up*."
      },
      {
       "t": "are picking up",
       "why": "По-русски «собираем с десяти», а по-английски, когда говорим, сколько длится, — *have been* + -ing."
      },
      {
       "t": "have been pick up",
       "why": "После been нужен глагол с -ing: *picking up*."
      }
     ],
     "retry": {
      "q": "Our eco-club ___ trees in the park since this morning.",
      "opts": [
       {
        "t": "has been planting",
        "ok": true,
        "why": "Начали утром и всё ещё сажаем — *has been planting* (club — it, поэтому has)."
       },
       {
        "t": "is planting",
        "why": "По-русски «сажает с утра», а по-английски с since — *has been* + -ing."
       },
       {
        "t": "has been plant",
        "why": "После been нужен глагол с -ing: *planting*."
       }
      ]
     }
    },
    {
     "q": "Kate ___ about rainforests for her school project since Monday.",
     "opts": [
      {
       "t": "has been reading",
       "ok": true,
       "why": "Kate — she, поэтому *has been reading*."
      },
      {
       "t": "have been reading",
       "why": "have — для I, you, we, they. Kate — she: *has been reading*."
      },
      {
       "t": "is reading",
       "why": "Есть since Monday — говорим, сколько уже длится: *has been reading*."
      }
     ],
     "retry": {
      "q": "My parents ___ energy at home for a year. They always turn off the lights!",
      "opts": [
       {
        "t": "have been saving",
        "ok": true,
        "why": "Parents — they, поэтому *have been saving*."
       },
       {
        "t": "has been saving",
        "why": "has — для he, she, it. Parents — they: *have been saving*."
       },
       {
        "t": "are saving",
        "why": "Есть for a year — говорим, сколько уже длится: *have been saving*."
       }
      ]
     }
    },
    {
     "q": "Tom has been recycling plastic ___ 2022.",
     "opts": [
      {
       "t": "since",
       "ok": true,
       "why": "2022 — момент, *с которого* всё началось: *since*."
      },
      {
       "t": "for",
       "why": "*for* — сколько времени (for two years). 2022 — это момент: *since*."
      },
      {
       "t": "from",
       "why": "С Present Perfect Continuous «с какого-то момента» — *since*, а не from."
      }
     ],
     "retry": {
      "q": "We've been collecting old paper ___ three weeks.",
      "opts": [
       {
        "t": "for",
        "ok": true,
        "why": "three weeks — *сколько* времени: *for*."
       },
       {
        "t": "since",
        "why": "*since* — с какого момента (since Monday). Три недели — это сколько: *for*."
       },
       {
        "t": "during",
        "why": "*during* — «во время чего-то». Сколько уже длится — *for*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "since или for?",
   "say": "Разложи: с каким словом скажем «с какого момента», а с каким — «сколько времени»?",
   "hint": "since — момент, *с которого* началось (since Monday). for — *сколько* длится (for two days).",
   "items": [
    {
     "cols": [
      "since",
      "for"
     ],
     "why": "since + момент (час, день, год, событие); for + отрезок времени (сколько).",
     "cards": [
      {
       "t": "9 o'clock",
       "c": 0,
       "why": "9 часов — момент: *since* 9 o'clock."
      },
      {
       "t": "Monday",
       "c": 0,
       "why": "Понедельник — момент: *since* Monday."
      },
      {
       "t": "2020",
       "c": 0,
       "why": "2020 год — момент: *since* 2020."
      },
      {
       "t": "I was six",
       "c": 0,
       "why": "«Когда мне было шесть» — момент: *since* I was six."
      },
      {
       "t": "an hour",
       "c": 1,
       "why": "Час — сколько времени: *for* an hour."
      },
      {
       "t": "two days",
       "c": 1,
       "why": "Два дня — сколько времени: *for* two days."
      },
      {
       "t": "ages",
       "c": 1,
       "why": "«Целую вечность» — сколько времени: *for* ages."
      },
      {
       "t": "ten minutes",
       "c": 1,
       "why": "Десять минут — сколько времени: *for* ten minutes."
      }
     ],
     "retry": {
      "cols": [
       "since",
       "for"
      ],
      "why": "since + момент (час, день, год, событие); for + отрезок времени (сколько).",
      "cards": [
       {
        "t": "last summer",
        "c": 0,
        "why": "Прошлое лето — момент: *since* last summer."
       },
       {
        "t": "breakfast",
        "c": 0,
        "why": "Завтрак — момент: *since* breakfast."
       },
       {
        "t": "May",
        "c": 0,
        "why": "Май — момент: *since* May."
       },
       {
        "t": "3 o'clock",
        "c": 0,
        "why": "3 часа — момент: *since* 3 o'clock."
       },
       {
        "t": "a long time",
        "c": 1,
        "why": "Долгое время — сколько: *for* a long time."
       },
       {
        "t": "three weeks",
        "c": 1,
        "why": "Три недели — сколько: *for* three weeks."
       },
       {
        "t": "half an hour",
        "c": 1,
        "why": "Полчаса — сколько: *for* half an hour."
       },
       {
        "t": "five years",
        "c": 1,
        "why": "Пять лет — сколько: *for* five years."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что ты делал?",
   "hint": "Видны следы или «сколько уже» — *have / has been* + -ing. he, she, it — has.",
   "items": [
    {
     "names": [
      "Mum",
      "Jack"
     ],
     "scene": "Джек пришёл домой из сада у дедушки. Мама удивлена.",
     "lines": [
      {
       "who": 0,
       "t": "Jack, why are your hands so dirty?"
      },
      {
       "who": 1,
       "t": "___ in Grandpa's garden.",
       "opts": [
        {
         "t": "I've been working",
         "ok": true,
         "why": "Работал до прихода, и следы видны (грязные руки) — *I've been working*."
        },
        {
         "t": "I'm working",
         "why": "Джек уже дома, сейчас он не работает. Видны следы — *I've been working*."
        },
        {
         "t": "I've been work",
         "why": "После been нужен глагол с -ing: *working*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What ___ there?",
       "opts": [
        {
         "t": "have you been doing",
         "ok": true,
         "why": "Джек уже дома, а следы видны — *What have you been doing*?"
        },
        {
         "t": "are you doing",
         "why": "Сейчас Джек ничего там не делает, он дома. Видны следы — *have you been doing*."
        },
        {
         "t": "you have been doing",
         "why": "В вопросе have стоит перед you: *have you been doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We've been planting potatoes ___ lunch.",
       "opts": [
        {
         "t": "since",
         "ok": true,
         "why": "Обед — момент, с которого начали: *since* lunch."
        },
        {
         "t": "for",
         "why": "*for* — сколько времени (for two hours). Обед — это момент: *since*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about Grandpa?"
      },
      {
       "who": 1,
       "t": "He ___ the fence all day. Now it's green!",
       "opts": [
        {
         "t": "has been painting",
         "ok": true,
         "why": "He — *has been painting*. Красил весь день — видно по зелёному забору."
        },
        {
         "t": "have been painting",
         "why": "have — для I, you, we, they. He — *has been painting*."
        },
        {
         "t": "has been paint",
         "why": "После been нужен глагол с -ing: *painting*."
        }
       ]
      }
     ],
     "why": "Видны следы или «сколько уже» — have / has been + -ing. С he — has. since + момент.",
     "retry": {
      "names": [
       "Dad",
       "Lily"
      ],
      "scene": "Лили вернулась с уборки пляжа со своим эко-клубом. Папа её встречает.",
      "lines": [
       {
        "who": 0,
        "t": "Lily, you're all wet! What ___?",
        "opts": [
         {
          "t": "have you been doing",
          "ok": true,
          "why": "Следы видны (мокрая) — *What have you been doing*?"
         },
         {
          "t": "are you doing",
          "why": "Сейчас Лили ничего не делает, она уже дома. Следы видны — *have you been doing*."
         },
         {
          "t": "have you been do",
          "why": "После been нужен глагол с -ing: *doing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ the beach with my eco-club.",
        "opts": [
         {
          "t": "We've been cleaning",
          "ok": true,
          "why": "Убирали до прихода, видны следы — *We've been cleaning*."
         },
         {
          "t": "We're cleaning",
          "why": "Лили уже дома, сейчас они не убирают. Видны следы — *We've been cleaning*."
         },
         {
          "t": "We've cleaning",
          "why": "Пропущено been: *We've been cleaning*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Really? ___ there all day?",
        "opts": [
         {
          "t": "Have you been working",
          "ok": true,
          "why": "Работали весь день, следы видны — *Have you been working*?"
         },
         {
          "t": "Are you working",
          "why": "Лили уже дома, сейчас она не работает. Нужно *Have you been working*?"
         },
         {
          "t": "Has you been working",
          "why": "you — с have: *Have you been working*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, ___ eight o'clock this morning!",
        "opts": [
         {
          "t": "since",
          "ok": true,
          "why": "Восемь часов — момент: *since* eight o'clock."
         },
         {
          "t": "for",
          "why": "*for* — сколько времени (for three hours). 8 часов — это момент: *since*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well done! And Tom?"
       },
       {
        "who": 1,
        "t": "He ___ plastic bottles all day.",
        "opts": [
         {
          "t": "has been collecting",
          "ok": true,
          "why": "He — *has been collecting*."
         },
         {
          "t": "have been collecting",
          "why": "have — для I, you, we, they. He — *has been collecting*."
         },
         {
          "t": "is been collecting",
          "why": "Форма — *has been* + -ing, is здесь не ставят."
         }
        ]
       }
      ],
      "why": "Видны следы или «сколько уже» — have / has been + -ing. С he — has. since + момент."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в Present Perfect Continuous (have / has been + -ing). Где в скобках два слова — построй вопрос.",
   "hint": "I, you, we, they — have been; he, she, it — has been. Дальше глагол с -ing. В вопросе have / has — перед тем, кто делает.",
   "items": [
    {
     "q": "Mia ___ (volunteer) at the animal shelter since September.",
     "answers": [
      "has been volunteering",
      "'s been volunteering"
     ],
     "why": "Mia — she: *has been volunteering*. Начала в сентябре и помогает до сих пор.",
     "wrong": [
      {
       "a": [
        "is volunteering"
       ],
       "why": "По-русски «помогает с сентября», а по-английски с since — *has been* + -ing."
      },
      {
       "a": [
        "have been volunteering"
       ],
       "why": "have — для I, you, we, they. Mia — she: *has been volunteering*."
      },
      {
       "a": [
        "has been volunteer"
       ],
       "why": "После been нужен глагол с -ing: *volunteering*."
      }
     ],
     "other": "Нужно: has been + volunteer + -ing.",
     "retry": {
      "q": "Ben ___ (recycle) plastic bottles since last year.",
      "answers": [
       "has been recycling",
       "'s been recycling"
      ],
      "why": "Ben — he: *has been recycling*.",
      "wrong": [
       {
        "a": [
         "is recycling"
        ],
        "why": "По-русски «сдаёт с прошлого года», а по-английски с since — *has been* + -ing."
       },
       {
        "a": [
         "have been recycling"
        ],
        "why": "have — для I, you, we, they. Ben — he: *has been recycling*."
       },
       {
        "a": [
         "has been recycle",
         "has been recycleing"
        ],
        "why": "После been — глагол с -ing; немая e отпадает: *recycling*."
       }
      ],
      "other": "Нужно: has been + recycle + -ing (e отпадает)."
     }
    },
    {
     "q": "How long ___ (you / learn) English?",
     "answers": [
      "have you been learning"
     ],
     "why": "Вопрос «сколько уже»: How long + *have you been learning*?",
     "wrong": [
      {
       "a": [
        "are you learning"
       ],
       "why": "Вопрос «сколько длится» — How long + *have you been* + -ing."
      },
      {
       "a": [
        "do you learn"
       ],
       "why": "Present Simple — о том, что бывает обычно. «Сколько уже» — *have you been learning*."
      },
      {
       "a": [
        "you have been learning"
       ],
       "why": "В вопросе have стоит перед you: *have you been learning*."
      }
     ],
     "other": "Нужно: have + you + been + learn-ing.",
     "retry": {
      "q": "How long ___ (she / collect) old batteries?",
      "answers": [
       "has she been collecting"
      ],
      "why": "Вопрос «сколько уже»: How long + *has she been collecting*?",
      "wrong": [
       {
        "a": [
         "is she collecting"
        ],
        "why": "Вопрос «сколько длится» — How long + *has she been* + -ing."
       },
       {
        "a": [
         "have she been collecting"
        ],
        "why": "she — с has: *has she been collecting*."
       },
       {
        "a": [
         "she has been collecting"
        ],
        "why": "В вопросе has стоит перед she: *has she been collecting*."
       }
      ],
      "other": "Нужно: has + she + been + collect-ing."
     }
    },
    {
     "q": "Your shoes are dirty. ___ (you / run) in the park?",
     "answers": [
      "Have you been running"
     ],
     "why": "Видны следы (грязная обувь) — *Have you been running*?",
     "wrong": [
      {
       "a": [
        "Are you running"
       ],
       "why": "Сейчас ты не бегаешь, ты стоишь здесь. Видны следы — *Have you been running*?"
      },
      {
       "a": [
        "Have you been runing"
       ],
       "why": "run: одна гласная + одна согласная — согласная удваивается: *running*."
      },
      {
       "a": [
        "Has you been running"
       ],
       "why": "you — с have: *Have you been running*?"
      }
     ],
     "other": "Нужно: Have + you + been + run-ing (n удваивается).",
     "retry": {
      "q": "Your face is red. ___ (you / sit) in the sun?",
      "answers": [
       "Have you been sitting"
      ],
      "why": "Видны следы (красное лицо) — *Have you been sitting*?",
      "wrong": [
       {
        "a": [
         "Are you sitting"
        ],
        "why": "Сейчас ты не сидишь на солнце. Видны следы — *Have you been sitting*?"
       },
       {
        "a": [
         "Have you been siting"
        ],
        "why": "sit: одна гласная + одна согласная — согласная удваивается: *sitting*."
       },
       {
        "a": [
         "Has you been sitting"
        ],
        "why": "you — с have: *Have you been sitting*?"
       }
      ],
      "other": "Нужно: Have + you + been + sit-ing (t удваивается)."
     }
    },
    {
     "q": "Mr Brown ___ (teach) at our school for twenty years.",
     "answers": [
      "has been teaching",
      "has taught",
      "'s been teaching",
      "'s taught"
     ],
     "why": "Mr Brown — he: *has been teaching*. С teach можно и *has taught* — смысл тот же.",
     "wrong": [
      {
       "a": [
        "is teaching"
       ],
       "why": "По-русски «преподаёт двадцать лет», а по-английски с for — *has been teaching* (или has taught)."
      },
      {
       "a": [
        "have been teaching",
        "have taught"
       ],
       "why": "have — для I, you, we, they. Mr Brown — he: *has been teaching*."
      }
     ],
     "other": "Нужно: has been + teach-ing (с teach можно и has taught).",
     "retry": {
      "q": "My cousin ___ (work) as a park ranger for three years.",
      "answers": [
       "has been working",
       "has worked",
       "'s been working",
       "'s worked"
      ],
      "why": "My cousin — he или she: *has been working*. С work можно и *has worked* — смысл тот же.",
      "wrong": [
       {
        "a": [
         "is working"
        ],
        "why": "По-русски «работает три года», а по-английски с for — *has been working* (или has worked)."
       },
       {
        "a": [
         "have been working",
         "have worked"
        ],
        "why": "have — для I, you, we, they. My cousin — один человек (he или she): *has been working*."
       }
      ],
      "other": "Нужно: has been + work-ing (с work можно и has worked)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Откуда следы?",
   "say": "Соедини то, что видно сейчас, с тем, что человек делал до этого.",
   "hint": "Следы видны сейчас, а действие шло до этого — have / has been + -ing. Подумай, что к чему приводит.",
   "items": [
    {
     "pairs": [
      {
       "l": "Your hands are dirty.",
       "r": "You've been gardening.",
       "why": "Грязные руки — работал в саду."
      },
      {
       "l": "Her eyes are red.",
       "r": "She's been crying.",
       "why": "Красные глаза — плакала."
      },
      {
       "l": "He's out of breath.",
       "r": "He's been running.",
       "why": "Запыхался — бегал."
      },
      {
       "l": "The ground is wet.",
       "r": "It's been raining.",
       "why": "Мокрая земля — шёл дождь."
      },
      {
       "l": "They're very tired.",
       "r": "They've been cleaning the beach all day.",
       "why": "Устали — весь день убирали пляж."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "His face is red.",
        "r": "He's been sitting in the sun.",
        "why": "Красное лицо — сидел на солнце."
       },
       {
        "l": "Her clothes are covered in paint.",
        "r": "She's been painting the fence.",
        "why": "Одежда в краске — красила забор."
       },
       {
        "l": "The kitchen smells of cake.",
        "r": "Mum has been baking.",
        "why": "На кухне пахнет пирогом — мама пекла."
       },
       {
        "l": "The dog is very dirty.",
        "r": "It's been playing in the mud.",
        "why": "Грязная собака — играла в грязи."
       },
       {
        "l": "My feet hurt.",
        "r": "I've been walking all day.",
        "why": "Болят ноги — ходил весь день."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Present Perfect Continuous",
   "hint": "Ищи цепочку *have / has been* + глагол с -ing. Если перед -ing стоит is / are или like, love — это другое.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят в Present Perfect Continuous (после have / has been).",
     "text": "Our eco-club has been working in the park since 9 o'clock. Emma and Jack have been planting trees, and I have been collecting rubbish. Now it is raining, but we don't mind. We like helping nature!",
     "ok": [
      4,
      16,
      22
     ],
     "notes": {
      "27": "*is raining* — Present Continuous: что происходит прямо сейчас.",
      "34": "*like helping* — после like глагол с -ing, но это не Present Perfect Continuous."
     },
     "why": "Present Perfect Continuous: has been *working*, have been *planting*, have been *collecting*.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят в Present Perfect Continuous (после have / has been).",
      "text": "Grandpa has been gardening all morning. Look, his boots are dirty! Grandma has been making apple jam, and now she is washing the jars. They both love growing their own vegetables.",
      "ok": [
       3,
       14
      ],
      "notes": {
       "21": "*is washing* — Present Continuous: что бабушка делает прямо сейчас.",
       "27": "*love growing* — после love глагол с -ing, но это не Present Perfect Continuous."
      },
      "why": "Present Perfect Continuous: has been *gardening*, has been *making*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "say": "Соедини два предложения в одно с since или for — или задай вопрос с How long.",
   "hint": "Начал раньше и всё ещё делает — have / has been + -ing. since + момент, for + сколько. Вопрос: How long + have / has + кто + been + -ing?",
   "items": [
    {
     "src": "Kate started cleaning her room at 10 o'clock. She is still cleaning it.",
     "task": "Используй since. Начни так: Kate …",
     "answers": [
      "Kate has been cleaning her room since 10 o'clock.",
      "Kate's been cleaning her room since 10 o'clock.",
      "Kate has been cleaning her room since ten o'clock.",
      "Kate's been cleaning her room since ten o'clock.",
      "Kate has been cleaning her room since 10.",
      "Kate has been cleaning it since 10 o'clock.",
      "Kate's been cleaning it since 10 o'clock.",
      "Kate's been cleaning her room since 10."
     ],
     "why": "Начала в 10 и убирает до сих пор — *has been cleaning since 10 o'clock*.",
     "wrong": [
      {
       "a": [
        "Kate is cleaning her room since 10 o'clock."
       ],
       "why": "С since — *has been* + -ing: Kate has been cleaning…"
      },
      {
       "a": [
        "Kate has been cleaning her room for 10 o'clock."
       ],
       "why": "10 часов — момент: *since*, а не for."
      }
     ],
     "other": "Нужно: Kate + has been cleaning + her room + since 10 o'clock.",
     "retry": {
      "src": "Ann started playing the guitar at 4 o'clock. She is still playing.",
      "task": "Используй since. Начни так: Ann …",
      "answers": [
       "Ann has been playing the guitar since 4 o'clock.",
       "Ann's been playing the guitar since 4 o'clock.",
       "Ann has been playing the guitar since four o'clock.",
       "Ann's been playing the guitar since four o'clock.",
       "Ann has been playing the guitar since 4.",
       "Ann's been playing the guitar since 4."
      ],
      "why": "Начала в 4 и играет до сих пор — *has been playing since 4 o'clock*.",
      "wrong": [
       {
        "a": [
         "Ann is playing the guitar since 4 o'clock."
        ],
        "why": "С since — *has been* + -ing: Ann has been playing…"
       },
       {
        "a": [
         "Ann has been playing the guitar for 4 o'clock."
        ],
        "why": "4 часа — момент: *since*, а не for."
       }
      ],
      "other": "Нужно: Ann + has been playing + the guitar + since 4 o'clock."
     }
    },
    {
     "src": "We started recycling two years ago. We still recycle.",
     "task": "Используй for. Начни так: We …",
     "answers": [
      "We have been recycling for two years.",
      "We've been recycling for two years."
     ],
     "why": "Начали два года назад и до сих пор — *have been recycling for two years*.",
     "wrong": [
      {
       "a": [
        "We are recycling for two years."
       ],
       "why": "«Сколько уже» — *have been* + -ing: We have been recycling…"
      },
      {
       "a": [
        "We have been recycling since two years."
       ],
       "why": "Два года — это сколько: *for*, а не since."
      }
     ],
     "other": "Нужно: We + have been recycling + for two years.",
     "retry": {
      "src": "They started building the new sports centre three months ago. They are still building it.",
      "task": "Используй for. Начни так: They …",
      "answers": [
       "They have been building the new sports centre for three months.",
       "They've been building the new sports centre for three months.",
       "They have been building it for three months.",
       "They've been building it for three months."
      ],
      "why": "Начали три месяца назад и строят до сих пор — *have been building for three months*.",
      "wrong": [
       {
        "a": [
         "They are building the new sports centre for three months."
        ],
        "why": "«Сколько уже» — *have been* + -ing: They have been building…"
       },
       {
        "a": [
         "They have been building the new sports centre since three months."
        ],
        "why": "Три месяца — это сколько: *for*, а не since."
       }
      ],
      "other": "Нужно: They + have been building + the new sports centre + for three months."
     }
    },
    {
     "src": "Tom is waiting for the bus.",
     "task": "Спроси, сколько он уже ждёт. Начни так: How long …?",
     "answers": [
      "How long has Tom been waiting for the bus?",
      "How long has he been waiting for the bus?",
      "How long has Tom been waiting?",
      "How long has he been waiting?"
     ],
     "why": "«Сколько уже» — How long + *has Tom been waiting*?",
     "wrong": [
      {
       "a": [
        "How long is Tom waiting for the bus?"
       ],
       "why": "Вопрос «сколько длится» — How long + *has* + Tom + *been* + -ing."
      },
      {
       "a": [
        "How long have Tom been waiting for the bus?"
       ],
       "why": "Tom — he, поэтому *has*: How long has Tom been waiting…?"
      },
      {
       "a": [
        "How long Tom has been waiting for the bus?"
       ],
       "why": "В вопросе has стоит перед Tom: How long *has Tom* been waiting…?"
      }
     ],
     "other": "Нужно: How long + has + Tom + been waiting + for the bus?",
     "retry": {
      "src": "The children are planting trees.",
      "task": "Спроси, сколько они уже сажают деревья. Начни так: How long …?",
      "answers": [
       "How long have the children been planting trees?",
       "How long have they been planting trees?",
       "How long have the children been planting?",
       "How long have they been planting?"
      ],
      "why": "«Сколько уже» — How long + *have the children been planting*?",
      "wrong": [
       {
        "a": [
         "How long are the children planting trees?"
        ],
        "why": "Вопрос «сколько длится» — How long + *have* + the children + *been* + -ing."
       },
       {
        "a": [
         "How long has the children been planting trees?"
        ],
        "why": "children — они (they), поэтому *have*."
       },
       {
        "a": [
         "How long the children have been planting trees?"
        ],
        "why": "В вопросе have стоит перед the children: How long *have the children* been planting…?"
       }
      ],
      "other": "Нужно: How long + have + the children + been planting + trees?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "say": "Правильно ли составлено предложение?",
   "hint": "Проверь: have / has been + -ing; since + момент, for + сколько. С live, work, teach, feel верны обе формы.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "She has lived here since 2015.",
       "ok": true,
       "why": "*live* — можно и has lived, и has been living. Всё верно.",
       "brief": "С live верны обе формы."
      },
      {
       "s": "He has been teaching at this school for ten years.",
       "ok": true,
       "why": "has been + teaching, for + сколько. Всё верно.",
       "brief": "has been + -ing, for."
      },
      {
       "s": "I am living in this town for five years.",
       "ok": false,
       "why": "С for — *have been living* (или have lived): I have been living in this town for five years.",
       "brief": "Нужно have been living."
      },
      {
       "s": "They have been play football since 3 o'clock.",
       "ok": false,
       "why": "После been — глагол с -ing: They have been *playing* football.",
       "brief": "Нужно playing."
      },
      {
       "s": "How long have you been waiting?",
       "ok": true,
       "why": "How long + have you been + -ing. Всё верно.",
       "brief": "Вопрос составлен верно."
      }
     ],
     "why": "have / has been + глагол с -ing; since + момент, for + сколько. С live, work, teach, feel можно и Present Perfect.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "My uncle has worked at the zoo for twelve years.",
        "ok": true,
        "why": "*work* — можно и has worked, и has been working. Всё верно.",
        "brief": "С work верны обе формы."
       },
       {
        "s": "We have been planting trees since two hours.",
        "ok": false,
        "why": "Два часа — это сколько: *for* two hours.",
        "brief": "Нужно for."
       },
       {
        "s": "She feels ill since Monday.",
        "ok": false,
        "why": "С since — *has been feeling* (или has felt): She has been feeling ill since Monday.",
        "brief": "Нужно has been feeling."
       },
       {
        "s": "How long has it been raining?",
        "ok": true,
        "why": "How long + has it been + -ing. Всё верно.",
        "brief": "Вопрос составлен верно."
       },
       {
        "s": "Your shoes are muddy. Have you been playing football?",
        "ok": true,
        "why": "Видны следы — Have you been + -ing. Всё верно.",
        "brief": "Следы видны — так и спрашиваем."
       }
      ],
      "why": "have / has been + глагол с -ing; since + момент, for + сколько. С live, work, teach, feel можно и Present Perfect."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "По учебнику только у четырёх глаголов смысл не меняется: live, work, teach, feel.",
   "items": [
    {
     "q": "В четырёх парах обе формы значат одно и то же. В одной паре смысл разный. Найди её.",
     "cards": [
      {
       "t": "has lived / has been living",
       "why": "Подходит: live — смысл один и тот же."
      },
      {
       "t": "has worked / has been working",
       "why": "Подходит: work — смысл один и тот же."
      },
      {
       "t": "has taught / has been teaching",
       "why": "Подходит: teach — смысл один и тот же."
      },
      {
       "t": "has felt / has been feeling",
       "why": "Подходит: feel — смысл один и тот же."
      },
      {
       "t": "has read / has been reading",
       "ok": true,
       "why": "Лишнее: *has read* the book — дочитал(а); *has been reading* — читает и ещё не дочитал(а). Смысл разный."
      }
     ],
     "why": "Только с live, work, teach, feel Present Perfect и Present Perfect Continuous значат одно и то же.",
     "retry": {
      "q": "В четырёх парах обе формы значат одно и то же. В одной паре смысл разный. Найди её.",
      "cards": [
       {
        "t": "have worked / have been working",
        "why": "Подходит: work — смысл один и тот же."
       },
       {
        "t": "have painted / have been painting",
        "ok": true,
        "why": "Лишнее: *have painted* the fence — докрасили; *have been painting* — красили (может, ещё не докрасили, но руки в краске). Смысл разный."
       },
       {
        "t": "have lived / have been living",
        "why": "Подходит: live — смысл один и тот же."
       },
       {
        "t": "have felt / have been feeling",
        "why": "Подходит: feel — смысл один и тот же."
       },
       {
        "t": "have taught / have been teaching",
        "why": "Подходит: teach — смысл один и тот же."
       }
      ],
      "why": "Только с live, work, teach, feel Present Perfect и Present Perfect Continuous значат одно и то же."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "have / has + been + глагол с -ing. В вопросе: How long + have / has + кто + been + -ing?",
   "items": [
    {
     "ru": "Сколько ты уже ждёшь?",
     "words": [
      "how",
      "long",
      "have",
      "you",
      "been",
      "waiting?"
     ],
     "extra": [
      "are"
     ],
     "answer": "How long have you been waiting?",
     "why": "«Сколько уже» — How long + have you been + -ing.",
     "extraWhy": {
      "are": "По-русски «ждёшь», но «сколько уже» — *have you been waiting*. are не нужен."
     },
     "other": "Начни с How long have…",
     "retry": {
      "ru": "Сколько она уже работает в приюте для животных?",
      "words": [
       "how",
       "long",
       "has",
       "she",
       "been",
       "working",
       "at",
       "the",
       "animal",
       "shelter?"
      ],
      "extra": [
       "is"
      ],
      "answer": "How long has she been working at the animal shelter?",
      "why": "«Сколько уже» — How long + has she been + -ing.",
      "extraWhy": {
       "is": "«Сколько уже» — *has she been working*. is не нужен."
      },
      "other": "Начни с How long has…"
     }
    },
    {
     "ru": "Мы сажаем деревья с самого утра.",
     "words": [
      "we",
      "have",
      "been",
      "planting",
      "trees",
      "since",
      "this",
      "morning."
     ],
     "extra": [
      "for"
     ],
     "answer": "We have been planting trees since this morning.",
     "why": "Начали утром и сажаем до сих пор — *have been planting* + since.",
     "extraWhy": {
      "for": "Утро — это момент, с которого начали: *since* this morning."
     },
     "other": "Начни с We have been…",
     "retry": {
      "ru": "Они убирают пляж уже два часа.",
      "words": [
       "they",
       "have",
       "been",
       "cleaning",
       "the",
       "beach",
       "for",
       "two",
       "hours."
      ],
      "extra": [
       "since"
      ],
      "answer": "They have been cleaning the beach for two hours.",
      "why": "Убирают до сих пор — *have been cleaning* + for.",
      "extraWhy": {
       "since": "Два часа — это сколько: *for* two hours."
      },
      "other": "Начни с They have been…"
     }
    }
   ]
  }
 ]
};
