/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-perfect-period",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect",
 "title": "Present Perfect: today, this week, so far",
 "memo": {
  "rule": "Период *ещё не закончился* (today, this week, so far) — {b:Present Perfect}. Закончился (yesterday, last week) — {o:Past Simple}.",
  "table": {
   "head": [
    "",
    "{b:Present Perfect}",
    "{o:Past Simple}"
   ],
   "rows": [
    [
     "Период",
     "{g:ещё идёт}\ntoday, this week, this year, so far\nI {b:have drunk} two cups of tea today.\nСегодня я выпил две чашки чая.",
     "{r:закончился}\nyesterday, last week, in 2020\nI {o:drank} three cups yesterday.\nВчера я выпил три чашки."
    ],
    [
     "Сколько раз",
     "This week she {b:has called} me {p:seven times}.\nНа этой неделе она звонила мне семь раз.",
     "Last week she {o:called} me {p:five times}.\nНа прошлой неделе она звонила мне пять раз."
    ]
   ]
  },
  "tables": [
   {
    "title": "this morning — смотри на часы",
    "head": [
     "Сейчас",
     "Пример"
    ],
    "rows": [
     [
      "ещё утро",
      "I {b:have had} two coffees this morning.\nЯ выпил две чашки кофе за утро (утро ещё идёт)."
     ],
     [
      "уже вечер",
      "I {o:had} two coffees this morning.\nУтром я выпил две чашки кофе (утро прошло)."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I have seen this film three times last month.",
    "good": "I saw this film three times last month.",
    "why": "last month закончился — Past Simple."
   },
   {
    "bad": "So far we visited five museums.",
    "good": "So far we have visited five museums.",
    "why": "*so far* — «пока что, на сегодня»: Present Perfect."
   }
  ],
  "remember": "Период ещё идёт → {b:have / has + V3}. Закончился → {o:V2 / -ed}. Сколько раз — число + *times*.",
  "note": "so far — «пока что, к этому моменту»; можно в начале или в конце: So far I've read two books. = I've read two books so far.",
  "examples": [
   {
    "en": "He has drunk two cups of coffee today.",
    "ru": "Сегодня он выпил две чашки кофе."
   },
   {
    "en": "My aunt has phoned three times this morning.",
    "ru": "Тётя звонила уже три раза за утро."
   },
   {
    "en": "We've had two family dinners this week.",
    "ru": "На этой неделе у нас было уже два семейных ужина."
   },
   {
    "en": "So far I've written ten invitations for the party.",
    "ru": "Пока что я написала десять приглашений на праздник."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Период идёт или закончился?",
   "hint": "so far, today, this week — период ещё идёт: have / has + V3. yesterday, last week — закончился: Past Simple.",
   "items": [
    {
     "q": "So far today, my little sister ___ three glasses of juice.",
     "opts": [
      {
       "t": "has drunk",
       "ok": true,
       "why": "*so far today* — день ещё идёт: *has drunk* (drink – drank – drunk)."
      },
      {
       "t": "drank",
       "why": "*so far* — «пока что, к этому моменту»: с ним Present Perfect — *has drunk*."
      },
      {
       "t": "has drank",
       "why": "*drank* — вторая форма. После has нужна третья: *drunk*."
      }
     ],
     "retry": {
      "q": "So far this week, Dad ___ dinner four times.",
      "opts": [
       {
        "t": "has cooked",
        "ok": true,
        "why": "*so far this week* — неделя ещё идёт: *has cooked*."
       },
       {
        "t": "cooked",
        "why": "*so far* — «пока что, к этому моменту»: с ним Present Perfect — *has cooked*."
       },
       {
        "t": "have cooked",
        "why": "Dad — he: *has*."
       }
      ]
     }
    },
    {
     "q": "Last week my cousin ___ me five times.",
     "opts": [
      {
       "t": "called",
       "ok": true,
       "why": "*last week* — неделя закончилась: Past Simple *called*."
      },
      {
       "t": "has called",
       "why": "Прошлая неделя закончилась — Present Perfect не ставят: *called*."
      },
      {
       "t": "calls",
       "why": "*calls* — настоящее время. Это было на прошлой неделе: *called*."
      }
     ],
     "retry": {
      "q": "Yesterday Grandma ___ two pies.",
      "opts": [
       {
        "t": "baked",
        "ok": true,
        "why": "*yesterday* — день закончился: Past Simple *baked*."
       },
       {
        "t": "has baked",
        "why": "Вчерашний день закончился — Present Perfect не ставят: *baked*."
       },
       {
        "t": "bakes",
        "why": "*bakes* — настоящее время. Это было вчера: *baked*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Период ещё идёт",
   "hint": "Ищи слова о периоде, который ещё *не закончился*: today, this week, so far… А yesterday и last … — период уже прошёл.",
   "items": [
    {
     "task": "Нажми на все слова, которые показывают, что период ещё *не закончился*.",
     "text": "This week Dad has worked late four times. Today Mum has cooked for ten guests. Yesterday we went to Gran's. So far nobody has had a rest!",
     "ok": [
      0,
      1,
      8,
      20,
      21
     ],
     "notes": {
      "0": "This week — неделя ещё идёт.",
      "1": "This week — неделя ещё идёт.",
      "8": "Today — сегодня ещё не закончилось.",
      "15": "Yesterday — вчера уже прошло, поэтому went (Past Simple).",
      "20": "So far — «пока что», период идёт.",
      "21": "So far — «пока что», период идёт."
     },
     "why": "Период ещё идёт: *This week*, *Today*, *So far* — с ними Present Perfect. Yesterday — прошло, там Past Simple (went).",
     "retry": {
      "task": "Нажми на все слова, которые показывают, что период ещё *не закончился*.",
      "text": "It's only Wednesday, but this week I have had three tests. Today I have eaten only sandwiches. Last week was much easier. So far I have got good marks.",
      "ok": [
       4,
       5,
       11,
       22,
       23
      ],
      "notes": {
       "4": "this week — неделя ещё идёт.",
       "5": "this week — неделя ещё идёт.",
       "11": "Today — сегодня ещё не закончилось.",
       "17": "Last week — неделя прошла, поэтому was (Past Simple).",
       "18": "Last week — неделя уже прошла.",
       "22": "So far — «пока что», период идёт.",
       "23": "So far — «пока что», период идёт."
      },
      "why": "Период ещё идёт: *this week*, *Today*, *So far* — с ними Present Perfect. Last week — прошла, там Past Simple (was)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "say": "Впиши глагол в Present Perfect.",
   "hint": "Период ещё идёт (утро, день, so far) — have / has + V3.",
   "items": [
    {
     "q": "It's only 11 am, and Mum ___ (phone) Granny three times this morning.",
     "answers": [
      "has phoned",
      "'s phoned"
     ],
     "why": "Утро ещё идёт (только 11 часов): *has phoned*.",
     "wrong": [
      {
       "a": [
        "phoned"
       ],
       "why": "Утро ещё не кончилось — нужен Present Perfect: *has phoned*."
      },
      {
       "a": [
        "have phoned"
       ],
       "why": "Mum — she: *has*."
      },
      {
       "a": [
        "phones"
       ],
       "why": "Это уже случилось трижды — *has phoned*."
      }
     ],
     "other": "Нужно has + phoned.",
     "retry": {
      "q": "It's only 10 o'clock, and my brother ___ (eat) four sandwiches today!",
      "answers": [
       "has eaten",
       "'s eaten"
      ],
      "why": "День ещё идёт: *has eaten* (eat – ate – eaten).",
      "wrong": [
       {
        "a": [
         "ate"
        ],
        "why": "День ещё не кончился — нужен Present Perfect: *has eaten*."
       },
       {
        "a": [
         "has ate"
        ],
        "why": "*ate* — вторая форма. Нужна третья: *eaten*."
       },
       {
        "a": [
         "have eaten"
        ],
        "why": "my brother — he: *has*."
       }
      ],
      "other": "Нужно has + eaten."
     }
    },
    {
     "q": "So far we ___ (send) thirty invitations to the wedding.",
     "answers": [
      "have sent",
      "'ve sent"
     ],
     "why": "*so far* — «пока что»: *have sent* (send – sent – sent).",
     "wrong": [
      {
       "a": [
        "sent"
       ],
       "why": "С *so far* — Present Perfect: *have sent*."
      },
      {
       "a": [
        "have sended"
       ],
       "why": "send — неправильный глагол: *sent*."
      },
      {
       "a": [
        "has sent"
       ],
       "why": "we — *have*."
      }
     ],
     "other": "Нужно have + sent.",
     "retry": {
      "q": "So far this year, I ___ (read) twelve books.",
      "answers": [
       "have read",
       "'ve read"
      ],
      "why": "*so far this year* — год ещё идёт: *have read* (read – read – read).",
      "wrong": [
       {
        "a": [
         "read"
        ],
        "why": "С *so far* нужен Present Perfect: *have read*."
       },
       {
        "a": [
         "have readed"
        ],
        "why": "read — неправильный глагол: *read*."
       },
       {
        "a": [
         "has read"
        ],
        "why": "С I — *have*."
       }
      ],
      "other": "Нужно have + read."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время?",
   "say": "Разложи выражения: с каким временем их используют?",
   "hint": "Период ещё идёт — Present Perfect. Период уже прошёл — Past Simple.",
   "items": [
    {
     "cols": [
      "Ещё идёт → Present Perfect",
      "Закончился → Past Simple"
     ],
     "why": "today, this…, so far — период идёт. yesterday, last…, ago, in 2022 — прошёл.",
     "cards": [
      {
       "t": "today",
       "c": 0,
       "why": "Сегодня ещё не закончилось."
      },
      {
       "t": "this week",
       "c": 0,
       "why": "Неделя ещё идёт."
      },
      {
       "t": "so far",
       "c": 0,
       "why": "«Пока что» — к этому моменту."
      },
      {
       "t": "this year",
       "c": 0,
       "why": "Год ещё идёт."
      },
      {
       "t": "yesterday",
       "c": 1,
       "why": "Вчера уже прошло."
      },
      {
       "t": "last month",
       "c": 1,
       "why": "Прошлый месяц закончился."
      },
      {
       "t": "in 2022",
       "c": 1,
       "why": "2022 год закончился."
      },
      {
       "t": "two days ago",
       "c": 1,
       "why": "ago — «назад», это уже прошло."
      }
     ],
     "retry": {
      "cols": [
       "Ещё идёт → Present Perfect",
       "Закончился → Past Simple"
      ],
      "why": "today, this…, so far — период идёт. yesterday, last…, ago — прошёл.",
      "cards": [
       {
        "t": "this month",
        "c": 0,
        "why": "Месяц ещё идёт."
       },
       {
        "t": "so far this term",
        "c": 0,
        "why": "Четверть ещё идёт."
       },
       {
        "t": "this morning (it's 9 am now)",
        "c": 0,
        "why": "Сейчас 9 утра — утро ещё идёт."
       },
       {
        "t": "last night",
        "c": 1,
        "why": "Прошлая ночь закончилась."
       },
       {
        "t": "last summer",
        "c": 1,
        "why": "Прошлое лето закончилось."
       },
       {
        "t": "this morning (it's 6 pm now)",
        "c": 1,
        "why": "Сейчас 6 вечера — утро уже прошло."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свадебные хлопоты",
   "say": "Выбери, что подходит в пропуск.",
   "hint": "this week, so far — Present Perfect. last weekend, yesterday — Past Simple.",
   "items": [
    {
     "names": [
      "Grace",
      "Leo"
     ],
     "scene": "Лео спрашивает Грейс, как её семья готовится к свадьбе её старшей сестры.",
     "lines": [
      {
       "who": 1,
       "t": "How are the wedding plans going?"
      },
      {
       "who": 0,
       "t": "Busy! This week we ___ three cake shops.",
       "opts": [
        {
         "t": "have visited",
         "ok": true,
         "why": "*this week* — неделя ещё идёт: *have visited*."
        },
        {
         "t": "visited",
         "why": "Неделя ещё не закончилась — Present Perfect: *have visited*."
        },
        {
         "t": "have visit",
         "why": "После have — третья форма: *visited*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! And has your sister chosen a dress?"
      },
      {
       "who": 0,
       "t": "Not yet. She ___ on five dresses so far, but she doesn't like any.",
       "opts": [
        {
         "t": "has tried",
         "ok": true,
         "why": "*so far* — «пока что»: *has tried*."
        },
        {
         "t": "tried",
         "why": "С *so far* — Present Perfect: *has tried*."
        },
        {
         "t": "has try",
         "why": "После has — третья форма: *tried*."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's nothing! Last weekend my cousin ___ to six shops for one dress!",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "*last weekend* — закончились: Past Simple *went*."
        },
        {
         "t": "has gone",
         "why": "Прошлые выходные закончились — Present Perfect не ставят: *went*."
        },
        {
         "t": "goes",
         "why": "*goes* — настоящее время. Это было в прошлые выходные: *went*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! So we're not the only ones!"
      }
     ],
     "why": "Период ещё идёт (this week, so far) — Present Perfect. Закончился (last weekend) — Past Simple.",
     "retry": {
      "names": [
       "Grace",
       "Leo"
      ],
      "scene": "Грейс спрашивает Лео, как проходит семейный отпуск.",
      "lines": [
       {
        "who": 0,
        "t": "How's your holiday with your family?"
       },
       {
        "who": 1,
        "t": "Great! This week we ___ two castles.",
        "opts": [
         {
          "t": "have seen",
          "ok": true,
          "why": "*this week* — неделя ещё идёт: *have seen*."
         },
         {
          "t": "saw",
          "why": "Неделя ещё не закончилась — Present Perfect: *have seen*."
         },
         {
          "t": "have saw",
          "why": "*saw* — вторая форма. После have нужна третья: *seen*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And has your dad relaxed at all?"
       },
       {
        "who": 1,
        "t": "No! He ___ about two hundred photos so far.",
        "opts": [
         {
          "t": "has taken",
          "ok": true,
          "why": "*so far* — «пока что»: *has taken* (take – took – taken)."
         },
         {
          "t": "took",
          "why": "С *so far* — Present Perfect: *has taken*."
         },
         {
          "t": "has took",
          "why": "*took* — вторая форма. После has нужна третья: *taken*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha! And the weather?"
       },
       {
        "who": 1,
        "t": "Yesterday it ___ all day, but today it's sunny.",
        "opts": [
         {
          "t": "rained",
          "ok": true,
          "why": "*yesterday* — день закончился: Past Simple *rained*."
         },
         {
          "t": "has rained",
          "why": "Вчерашний день закончился — Present Perfect не ставят: *rained*."
         },
         {
          "t": "rains",
          "why": "*rains* — настоящее время. Это было вчера: *rained*."
         }
        ]
       }
      ],
      "why": "Период ещё идёт (this week, so far) — Present Perfect. Закончился (yesterday) — Past Simple."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши предложение",
   "say": "Перепиши так, как сказано в задании.",
   "hint": "Период ещё идёт — have / has + V3. Сколько раз — число + times.",
   "items": [
    {
     "src": "Tom called me on Monday, on Tuesday and on Wednesday. Today is Wednesday. (three times this week)",
     "task": "Скажи, сколько раз. Начни так: Tom has …",
     "answers": [
      "Tom has called me three times this week.",
      "Tom's called me three times this week."
     ],
     "why": "Неделя ещё идёт, важно количество: *Tom has called me three times this week*.",
     "wrong": [
      {
       "a": [
        "Tom called me three times this week."
       ],
       "why": "Неделя ещё не закончилась — нужен Present Perfect: *has called*."
      },
      {
       "a": [
        "Tom has called me three times last week."
       ],
       "why": "Прошлая неделя закончилась. Здесь — *this week*."
      },
      {
       "a": [
        "Tom has call me three times this week."
       ],
       "why": "После has — третья форма: *called*."
      }
     ],
     "other": "Нужно: Tom has called me three times this week.",
     "retry": {
      "src": "Gran made a cup of tea at 8, at 11 and at 2. It's 3 o'clock now. (three cups of tea today)",
      "task": "Скажи, сколько. Начни так: Gran has …",
      "answers": [
       "Gran has made three cups of tea today.",
       "Gran's made three cups of tea today."
      ],
      "why": "День ещё идёт, важно количество: *Gran has made three cups of tea today*.",
      "wrong": [
       {
        "a": [
         "Gran made three cups of tea today."
        ],
        "why": "День ещё не закончился — нужен Present Perfect: *has made*."
       },
       {
        "a": [
         "Gran has maked three cups of tea today."
        ],
        "why": "make — неправильный глагол: *made*."
       },
       {
        "a": [
         "Gran have made three cups of tea today."
        ],
        "why": "Gran — she: *has*."
       }
      ],
      "other": "Нужно: Gran has made three cups of tea today."
     }
    },
    {
     "src": "We visited four museums last week. (so far this week)",
     "task": "Замени last week на so far this week и поменяй время.",
     "answers": [
      "We have visited four museums so far this week.",
      "We've visited four museums so far this week.",
      "So far this week we have visited four museums.",
      "So far this week we've visited four museums."
     ],
     "why": "*so far this week* — неделя ещё идёт: *have visited*.",
     "wrong": [
      {
       "a": [
        "We visited four museums so far this week."
       ],
       "why": "С *so far* — Present Perfect: *have visited*."
      },
      {
       "a": [
        "We have visited four museums last week."
       ],
       "why": "Нужно заменить last week на *so far this week*."
      },
      {
       "a": [
        "We has visited four museums so far this week."
       ],
       "why": "we — *have*."
      }
     ],
     "other": "Нужно: We have visited four museums so far this week.",
     "retry": {
      "src": "My uncle sold ten cars last month. (so far this month)",
      "task": "Замени last month на so far this month и поменяй время.",
      "answers": [
       "My uncle has sold ten cars so far this month.",
       "My uncle's sold ten cars so far this month.",
       "So far this month my uncle has sold ten cars.",
       "So far this month my uncle's sold ten cars."
      ],
      "why": "*so far this month* — месяц ещё идёт: *has sold*.",
      "wrong": [
       {
        "a": [
         "My uncle sold ten cars so far this month."
        ],
        "why": "С *so far* — Present Perfect: *has sold*."
       },
       {
        "a": [
         "My uncle has sold ten cars last month."
        ],
        "why": "Нужно заменить last month на *so far this month*."
       },
       {
        "a": [
         "My uncle has selled ten cars so far this month."
        ],
        "why": "sell — неправильный глагол: *sold*."
       }
      ],
      "other": "Нужно: My uncle has sold ten cars so far this month."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли выбрано время?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "this week, this year, so far — Present Perfect. last week, yesterday — Past Simple.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I've had three tests this week.",
       "ok": true,
       "why": "*this week* — неделя идёт: *have had*.",
       "brief": "Верно."
      },
      {
       "s": "My dad has worked late four times last week.",
       "ok": false,
       "why": "*last week* — неделя закончилась: *My dad worked late four times last week.*",
       "brief": "last week — Past Simple."
      },
      {
       "s": "So far she has written two chapters.",
       "ok": true,
       "why": "*so far* — Present Perfect: *has written*.",
       "brief": "Верно."
      },
      {
       "s": "Yesterday we have played tennis twice.",
       "ok": false,
       "why": "*yesterday* — Past Simple: *Yesterday we played tennis twice.*",
       "brief": "yesterday — Past Simple."
      },
      {
       "s": "My cousins have visited us twice this year.",
       "ok": true,
       "why": "*this year* — год идёт: *have visited*.",
       "brief": "Верно."
      }
     ],
     "why": "Период ещё идёт — Present Perfect. Закончился — Past Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We have eaten out twice this month.",
        "ok": true,
        "why": "*this month* — месяц идёт: *have eaten*.",
        "brief": "Верно."
       },
       {
        "s": "Last year my sister has passed five exams.",
        "ok": false,
        "why": "*last year* закончился: *Last year my sister passed five exams.*",
        "brief": "last year — Past Simple."
       },
       {
        "s": "I've seen my grandparents three times so far this month.",
        "ok": true,
        "why": "*so far this month* — Present Perfect.",
        "brief": "Верно."
       },
       {
        "s": "So far I watched two films today.",
        "ok": false,
        "why": "*so far*, *today* — Present Perfect: *So far I've watched two films today.*",
        "brief": "so far — Present Perfect."
       }
      ],
      "why": "Период ещё идёт — Present Perfect. Закончился — Past Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Present Perfect — с периодом, который ещё идёт.",
   "items": [
    {
     "q": "С четырьмя выражениями можно поставить Present Perfect. С одним — нет. С каким?",
     "cards": [
      {
       "t": "today",
       "why": "Подходит: сегодня ещё идёт."
      },
      {
       "t": "this week",
       "why": "Подходит: неделя ещё идёт."
      },
      {
       "t": "so far",
       "why": "Подходит: «пока что» — к этому моменту."
      },
      {
       "t": "this year",
       "why": "Подходит: год ещё идёт."
      },
      {
       "t": "last Sunday",
       "ok": true,
       "why": "Лишнее: прошлое воскресенье закончилось — только Past Simple."
      }
     ],
     "why": "last Sunday — период закончился, с ним Past Simple.",
     "retry": {
      "q": "С четырьмя выражениями можно поставить Present Perfect. С одним — нет. С каким?",
      "cards": [
       {
        "t": "this month",
        "why": "Подходит: месяц ещё идёт."
       },
       {
        "t": "so far this term",
        "why": "Подходит: четверть ещё идёт."
       },
       {
        "t": "today",
        "why": "Подходит: сегодня ещё идёт."
       },
       {
        "t": "this year",
        "why": "Подходит: год ещё идёт."
       },
       {
        "t": "two days ago",
        "ok": true,
        "why": "Лишнее: ago — «назад», это уже прошло — только Past Simple."
       }
      ],
      "why": "two days ago — время в прошлом, с ним Past Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Present Perfect — с периодом, который ещё идёт (this…, today, so far). После have / has — V3.",
   "items": [
    {
     "s": "Mum has made pancakes three times last week.",
     "bad": 6,
     "fix": [
      "this"
     ],
     "why": "Present Perfect — с периодом, который ещё идёт: *this week*.",
     "wrong": [
      {
       "a": [
        "next"
       ],
       "why": "*next week* — будущее. Нужно *this week*."
      },
      {
       "a": [
        "every"
       ],
       "why": "*every week* — «каждую неделю», это привычка. Нужно *this week*."
      }
     ],
     "pick": {
      "1": "*has made* — верно, если неделя ещё идёт. Ошибка в слове о времени.",
      "2": "*made* — верно: make – made – made."
     },
     "retry": {
      "s": "I have seen my grandparents twice last month.",
      "bad": 6,
      "fix": [
       "this"
      ],
      "why": "Present Perfect — с периодом, который ещё идёт: *this month*.",
      "wrong": [
       {
        "a": [
         "next"
        ],
        "why": "*next month* — будущее. Нужно *this month*."
       },
       {
        "a": [
         "every"
        ],
        "why": "*every month* — «каждый месяц», это привычка. Нужно *this month*."
       }
      ],
      "pick": {
       "1": "*have seen* — верно, если месяц ещё идёт. Ошибка в слове о времени.",
       "2": "*seen* — верно: see – saw – seen."
      }
     }
    },
    {
     "s": "So far we have visit five countries on our trip.",
     "bad": 4,
     "fix": [
      "visited"
     ],
     "why": "После have — третья форма: *visited*.",
     "wrong": [
      {
       "a": [
        "visiting"
       ],
       "why": "После have нужна третья форма, не -ing: *visited*."
      },
      {
       "a": [
        "visits"
       ],
       "why": "После have нужна третья форма: *visited*."
      }
     ],
     "pick": {
      "3": "*have* — верно: we, so far. Ошибка в глаголе после него.",
      "1": "*so far* — верно."
     },
     "retry": {
      "s": "My brother has drank four glasses of milk today.",
      "bad": 3,
      "fix": [
       "drunk"
      ],
      "why": "*drank* — вторая форма. После has нужна третья: drink – drank – *drunk*.",
      "wrong": [
       {
        "a": [
         "drinked"
        ],
        "why": "drink — неправильный глагол: *drunk*."
       },
       {
        "a": [
         "drink"
        ],
        "why": "После has нужна третья форма: *drunk*."
       }
      ],
      "pick": {
       "2": "*has* — верно: my brother, today. Ошибка в глаголе после него.",
       "8": "*today* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Период ещё идёт — have / has + V3. Время — в конце предложения или в начале.",
   "items": [
    {
     "ru": "Сегодня я дважды звонил бабушке.",
     "words": [
      "I",
      "have",
      "called",
      "my",
      "grandma",
      "twice",
      "today"
     ],
     "answer": "I have called my grandma twice today.",
     "alt": [
      "Today I have called my grandma twice."
     ],
     "extra": [
      "yesterday"
     ],
     "extraWhy": {
      "yesterday": "С yesterday Present Perfect не ставят. Здесь «сегодня» — *today*."
     },
     "why": "*today* — день идёт: *have called*.",
     "other": "Начни с I have called…",
     "retry": {
      "ru": "Пока что мы купили пять подарков.",
      "words": [
       "So",
       "far",
       "we",
       "have",
       "bought",
       "five",
       "presents"
      ],
      "answer": "So far we have bought five presents.",
      "alt": [
       "We have bought five presents so far."
      ],
      "extra": [
       "ago"
      ],
      "extraWhy": {
       "ago": "*ago* — «назад», с Present Perfect не ставят. Здесь «пока что» — *so far*."
      },
      "why": "*so far* — «пока что»: *have bought*.",
      "other": "Начни с So far we have…"
     }
    }
   ]
  }
 ]
};
