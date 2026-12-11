/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-past-simple-time",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Past Simple",
 "title": "Past Simple: yesterday, ago, in 1999 — когда это было",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Past Simple — когда действие *было и закончилось* в прошлом и понятно *когда*: вчера, неделю назад, в 1999 году. Названо время в прошлом — глагол в Past Simple: {g:saw}, {g:visited}, {g:was}.",
  "table": {
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "вчера — {b:yesterday}\nвчера вечером — {b:yesterday} evening",
     "I {g:saw} a fox {b:yesterday}.\nЯ видел лису вчера."
    ],
    [
     "прошлой ночью — {b:last} night\nна прошлой неделе — {b:last} week\n(без *the* и без предлога)",
     "We {g:visited} the castle {b:last} summer.\nМы ездили в замок прошлым летом."
    ],
    [
     "два дня назад — two days {b:ago}\n(*ago* — после срока)",
     "It {g:happened} two days {b:ago}.\nЭто случилось два дня назад."
    ],
    [
     "в 1999 году — {b:in} 1999\nв понедельник — {b:on} Monday\nв 5 часов — {b:at} 5 o'clock",
     "They {g:found} it {b:in} 1999.\nОни нашли это в 1999 году."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I saw it ago two days.",
    "good": "I saw it two days ago.",
    "why": "*ago* ставится после срока: two days *ago*."
   },
   {
    "bad": "We met a strange man yesterday night.",
    "good": "We met a strange man last night.",
    "why": "«Вчера вечером, прошлой ночью» — *last night*."
   },
   {
    "bad": "I have seen a ghost here two years ago.",
    "good": "I saw a ghost here two years ago.",
    "why": "Названо время в прошлом — только Past Simple."
   }
  ],
  "remember": "Видишь *yesterday*, *ago*, *last …*, *in 1999* — ставь глагол в {g:Past Simple}. Перед *last* не нужны *the* и *in*: last week, а не in the last week.",
  "note": "*the day before yesterday* — позавчера. Год — с *in* и без слова «год»: in 1999 (не in 1999 year). *When did it happen?* — Когда это случилось? — *Two days ago.*",
  "examples": [
   {
    "en": "In 1933 a couple saw a strange animal in Loch Ness.",
    "ru": "В 1933 году одна пара увидела странное животное в озере Лох-Несс."
   },
   {
    "en": "My cousin took a photo of a UFO two weeks ago.",
    "ru": "Мой двоюродный брат сфотографировал НЛО две недели назад."
   },
   {
    "en": "Last night I had a terrible nightmare.",
    "ru": "Прошлой ночью мне приснился ужасный кошмар."
   },
   {
    "en": "We visited the haunted castle yesterday afternoon.",
    "ru": "Мы побывали в замке с привидениями вчера днём."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Когда это было?",
   "say": "Сопоставь русские выражения с английскими.",
   "hint": "ago ставится после срока; перед last не нужны the и in; год — с in.",
   "items": [
    {
     "pairs": [
      {
       "l": "два дня назад",
       "r": "two days ago",
       "why": "*ago* — после срока: two days *ago*."
      },
      {
       "l": "прошлой ночью",
       "r": "last night",
       "why": "«Прошлой ночью» — *last night*, без the."
      },
      {
       "l": "вчера утром",
       "r": "yesterday morning",
       "why": "«Вчера утром» — *yesterday morning*."
      },
      {
       "l": "в 1999 году",
       "r": "in 1999",
       "why": "Год — с *in*, слово «год» не нужно."
      },
      {
       "l": "в прошлую субботу",
       "r": "last Saturday",
       "why": "«В прошлую субботу» — *last Saturday*, без on и the."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "неделю назад",
        "r": "a week ago",
        "why": "*ago* — после срока: a week *ago*."
       },
       {
        "l": "вчера вечером",
        "r": "yesterday evening",
        "why": "«Вчера вечером» — *yesterday evening*."
       },
       {
        "l": "прошлым летом",
        "r": "last summer",
        "why": "«Прошлым летом» — *last summer*, без in и the."
       },
       {
        "l": "в 2015 году",
        "r": "in 2015",
        "why": "Год — с *in*, слово «год» не нужно."
       },
       {
        "l": "позавчера",
        "r": "the day before yesterday",
        "why": "«Позавчера» — *the day before yesterday*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери выражение времени",
   "hint": "ago — после срока. Год — с in. Перед last не нужны ни the, ни предлог.",
   "items": [
    {
     "q": "I saw the strange light in the sky ___.",
     "opts": [
      {
       "t": "two nights ago",
       "ok": true,
       "why": "Срок + *ago*: two nights ago — две ночи назад."
      },
      {
       "t": "ago two nights",
       "why": "*ago* ставится после срока: two nights *ago*."
      },
      {
       "t": "after two nights",
       "why": "*after two nights* — «спустя две ночи», а не «назад». Нужно: two nights *ago*."
      }
     ],
     "retry": {
      "q": "Our neighbour found huge footprints in his garden ___.",
      "opts": [
       {
        "t": "three days ago",
        "ok": true,
        "why": "Срок + *ago*: three days ago — три дня назад."
       },
       {
        "t": "ago three days",
        "why": "*ago* ставится после срока: three days *ago*."
       },
       {
        "t": "after three days",
        "why": "*after three days* — «спустя три дня», а не «назад». Нужно: three days *ago*."
       }
      ]
     }
    },
    {
     "q": "My grandparents moved to this village ___.",
     "opts": [
      {
       "t": "in 1985",
       "ok": true,
       "why": "Год — с *in*: in 1985."
      },
      {
       "t": "at 1985",
       "why": "*at* — с часами (at 5 o'clock). С годом — *in*."
      },
      {
       "t": "on 1985",
       "why": "*on* — с днями и датами (on Monday). С годом — *in*."
      }
     ],
     "retry": {
      "q": "Scientists explored the lake with special cameras ___.",
      "opts": [
       {
        "t": "in 2018",
        "ok": true,
        "why": "Год — с *in*: in 2018."
       },
       {
        "t": "at 2018",
        "why": "*at* — с часами (at 5 o'clock). С годом — *in*."
       },
       {
        "t": "on 2018",
        "why": "*on* — с днями и датами (on Monday). С годом — *in*."
       }
      ]
     }
    },
    {
     "q": "We watched a really scary film ___.",
     "opts": [
      {
       "t": "last night",
       "ok": true,
       "why": "«Прошлой ночью, вчера вечером» — *last night*."
      },
      {
       "t": "the last night",
       "why": "С the получается «последняя ночь» (например, отпуска). «Вчера вечером» — *last night* без the."
      },
      {
       "t": "yesterday night",
       "why": "Так не говорят. «Вчера вечером / ночью» — *last night*."
      }
     ],
     "retry": {
      "q": "My brother had a terrible nightmare ___.",
      "opts": [
       {
        "t": "last week",
        "ok": true,
        "why": "«На прошлой неделе» — *last week*."
       },
       {
        "t": "the last week",
        "why": "С the получается «последняя неделя». «На прошлой неделе» — *last week* без the."
       },
       {
        "t": "in last week",
        "why": "Перед *last* предлог не нужен: *last week*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Past Simple",
   "say": "Поставь глагол из скобок в Past Simple.",
   "hint": "Ищи время в прошлом: ago, last…, yesterday, in + год. Неправильные глаголы — 2-я форма из таблицы.",
   "items": [
    {
     "q": "Two years ago a farmer ___ (see) a strange creature in the lake.",
     "answers": [
      "saw"
     ],
     "why": "*Two years ago* — время в прошлом: Past Simple. see — *saw* (неправильный глагол).",
     "wrong": [
      {
       "a": [
        "seed"
       ],
       "why": "see — неправильный глагол, -ed не добавляем: *saw*."
      },
      {
       "a": [
        "sees"
       ],
       "why": "*ago* — это прошлое: нужно *saw*."
      },
      {
       "a": [
        "has seen",
        "has saw"
       ],
       "why": "Названо время в прошлом — Present Perfect с ним не употребляется, нужен Past Simple: *saw*."
      }
     ],
     "other": "Нужен Past Simple неправильного глагола see.",
     "retry": {
      "q": "Last week my cousin ___ (take) a photo of a UFO.",
      "answers": [
       "took"
      ],
      "why": "*Last week* — время в прошлом: Past Simple. take — *took* (неправильный глагол).",
      "wrong": [
       {
        "a": [
         "taked"
        ],
        "why": "take — неправильный глагол, -ed не добавляем: *took*."
       },
       {
        "a": [
         "takes"
        ],
        "why": "*last week* — это прошлое: нужно *took*."
       },
       {
        "a": [
         "has taken",
         "has took"
        ],
        "why": "Названо время в прошлом — Present Perfect с ним не употребляется, нужен Past Simple: *took*."
       }
      ],
      "other": "Нужен Past Simple неправильного глагола take."
     }
    },
    {
     "q": "In 2003 scientists ___ (search) the whole lake with special cameras.",
     "answers": [
      "searched"
     ],
     "why": "*In 2003* — время в прошлом: Past Simple. search — *searched*.",
     "wrong": [
      {
       "a": [
        "search"
       ],
       "why": "*In 2003* — это прошлое: нужно *searched*."
      },
      {
       "a": [
        "have searched"
       ],
       "why": "Названо время в прошлом — Present Perfect с ним не употребляется, нужен Past Simple: *searched*."
      }
     ],
     "other": "Нужен Past Simple правильного глагола: + -ed.",
     "retry": {
      "q": "In 1967 two men ___ (film) a big hairy creature in the forest.",
      "answers": [
       "filmed"
      ],
      "why": "*In 1967* — время в прошлом: Past Simple. film — *filmed*.",
      "wrong": [
       {
        "a": [
         "film"
        ],
        "why": "*In 1967* — это прошлое: нужно *filmed*."
       },
       {
        "a": [
         "have filmed"
        ],
        "why": "Названо время в прошлом — Present Perfect с ним не употребляется, нужен Past Simple: *filmed*."
       }
      ],
      "other": "Нужен Past Simple правильного глагола: + -ed."
     }
    },
    {
     "q": "The day before yesterday we ___ (hear) a strange noise in the attic.",
     "answers": [
      "heard"
     ],
     "why": "*The day before yesterday* — позавчера, время в прошлом: hear — *heard*.",
     "wrong": [
      {
       "a": [
        "heared"
       ],
       "why": "hear — неправильный глагол: *heard*."
      },
      {
       "a": [
        "hear"
       ],
       "why": "Позавчера — это прошлое: нужно *heard*."
      },
      {
       "a": [
        "have heard"
       ],
       "why": "Названо время в прошлом — Present Perfect с ним не употребляется, нужен Past Simple: *heard*."
      }
     ],
     "other": "Нужен Past Simple неправильного глагола hear.",
     "retry": {
      "q": "Yesterday morning I ___ (find) strange footprints in our garden.",
      "answers": [
       "found"
      ],
      "why": "*Yesterday morning* — время в прошлом: find — *found*.",
      "wrong": [
       {
        "a": [
         "finded"
        ],
        "why": "find — неправильный глагол: *found*."
       },
       {
        "a": [
         "find"
        ],
        "why": "*Yesterday morning* — это прошлое: нужно *found*."
       },
       {
        "a": [
         "have found"
        ],
        "why": "Названо время в прошлом — Present Perfect с ним не употребляется, нужен Past Simple: *found*."
       }
      ],
      "other": "Нужен Past Simple неправильного глагола find."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прошлое или нет?",
   "say": "Разложи выражения времени по столбикам.",
   "hint": "Сигналы прошлого: yesterday, ago, last…, in + прошедший год.",
   "items": [
    {
     "cols": [
      "Сигнал прошлого → Past Simple",
      "Не сигнал прошлого"
     ],
     "why": "yesterday, ago, last…, in + прошедший год — сигналы Past Simple. now, every day, tomorrow, next…, in two days — не про прошлое.",
     "cards": [
      {
       "t": "yesterday evening",
       "c": 0,
       "why": "Вчера вечером — прошлое."
      },
      {
       "t": "two weeks ago",
       "c": 0,
       "why": "Две недели назад — прошлое."
      },
      {
       "t": "in 1999",
       "c": 0,
       "why": "1999 год — прошлое."
      },
      {
       "t": "last summer",
       "c": 0,
       "why": "Прошлым летом — прошлое."
      },
      {
       "t": "every day",
       "c": 1,
       "why": "Каждый день — сигнал привычки в настоящем (Present Simple), а не прошлого."
      },
      {
       "t": "tomorrow",
       "c": 1,
       "why": "Завтра — будущее."
      },
      {
       "t": "right now",
       "c": 1,
       "why": "Прямо сейчас — настоящее."
      },
      {
       "t": "next week",
       "c": 1,
       "why": "На следующей неделе — будущее."
      }
     ],
     "retry": {
      "cols": [
       "Сигнал прошлого → Past Simple",
       "Не сигнал прошлого"
      ],
      "why": "yesterday, ago, last…, in + прошедший год — сигналы Past Simple. now, every day, tomorrow, next…, in two days — не про прошлое.",
      "cards": [
       {
        "t": "last night",
        "c": 0,
        "why": "Прошлой ночью — прошлое."
       },
       {
        "t": "a month ago",
        "c": 0,
        "why": "Месяц назад — прошлое."
       },
       {
        "t": "the day before yesterday",
        "c": 0,
        "why": "Позавчера — прошлое."
       },
       {
        "t": "in 2010",
        "c": 0,
        "why": "2010 год — прошлое."
       },
       {
        "t": "at the moment",
        "c": 1,
        "why": "Сейчас, в данный момент — настоящее."
       },
       {
        "t": "next year",
        "c": 1,
        "why": "В следующем году — будущее."
       },
       {
        "t": "in two days",
        "c": 1,
        "why": "*in two days* — «через два дня», это будущее. «Два дня назад» — two days ago."
       },
       {
        "t": "tomorrow morning",
        "c": 1,
        "why": "Завтра утром — будущее."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Я видел НЛО!",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Рассказ о прошлом — Past Simple. ago — после срока, last — перед словом.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Лео уверен, что видел НЛО. Кейт расспрашивает его.",
     "lines": [
      {
       "who": 1,
       "t": "Kate, I ___ a UFO!",
       "opts": [
        {
         "t": "saw",
         "ok": true,
         "why": "Лео рассказывает о том, что было в прошлом (дальше — когда именно): *saw*."
        },
        {
         "t": "see",
         "why": "Это уже случилось — нужен Past Simple: *saw*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Really? When?"
      },
      {
       "who": 1,
       "t": "Three nights ___. I was in the garden with my telescope.",
       "opts": [
        {
         "t": "ago",
         "ok": true,
         "why": "Срок + *ago*: three nights ago — три ночи назад."
        },
        {
         "t": "last",
         "why": "*last* ставится перед словом: last night. «Три ночи назад» — three nights *ago*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What ___ it look like?",
       "opts": [
        {
         "t": "did",
         "ok": true,
         "why": "Вопрос о прошлом — *did*: What did it look like?"
        },
        {
         "t": "does",
         "why": "Это было в прошлом — нужно *did*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It was round and silver. It ___ over our house and then disappeared.",
       "opts": [
        {
         "t": "flew",
         "ok": true,
         "why": "fly — неправильный глагол: *flew*."
        },
        {
         "t": "flied",
         "why": "fly — неправильный глагол, -ed не добавляем: *flew*."
        },
        {
         "t": "flies",
         "why": "Это было в прошлом — нужен Past Simple: *flew*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Leo, I think it was a plane!"
      }
     ],
     "why": "Рассказ о том, что случилось в прошлом, — Past Simple. ago — после срока: three nights ago.",
     "retry": {
      "names": [
       "Mia",
       "Tom"
      ],
      "scene": "Мия видела в лесу огромного зверя. Том не верит.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, I ___ a huge hairy creature in the forest!",
        "opts": [
         {
          "t": "saw",
          "ok": true,
          "why": "Мия рассказывает о том, что уже случилось: *saw*."
         },
         {
          "t": "see",
          "why": "Это уже случилось — нужен Past Simple: *saw*."
         }
        ]
       },
       {
        "who": 1,
        "t": "When was that?"
       },
       {
        "who": 0,
        "t": "___ Sunday. I was there with my dog.",
        "opts": [
         {
          "t": "Last",
          "ok": true,
          "why": "«В прошлое воскресенье» — *last Sunday*."
         },
         {
          "t": "Ago",
          "why": "*ago* ставится после срока (two days ago). «В прошлое воскресенье» — *last Sunday*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And what ___ your dog do?",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Вопрос о прошлом — *did*: What did your dog do?"
         },
         {
          "t": "does",
          "why": "Это было в прошлом — нужно *did*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It ___ away!",
        "opts": [
         {
          "t": "ran",
          "ok": true,
          "why": "run — неправильный глагол: *ran*."
         },
         {
          "t": "runned",
          "why": "run — неправильный глагол, -ed не добавляем: *ran*."
         },
         {
          "t": "runs",
          "why": "Это было в прошлом — нужен Past Simple: *ran*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Maybe it was just a big bear!"
       }
      ],
      "why": "Рассказ о том, что случилось в прошлом, — Past Simple. last Sunday — без the и on."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Сигналы прошлого: yesterday, ago, last…, in + год. ago — после срока, перед last нет предлога.",
   "items": [
    {
     "q": "Какое выражение НЕ подходит к Past Simple?",
     "cards": [
      {
       "t": "next week",
       "ok": true,
       "why": "*next week* — на следующей неделе, это будущее. С Past Simple не сочетается."
      },
      {
       "t": "last night",
       "why": "Прошлой ночью — прошлое, подходит."
      },
      {
       "t": "a week ago",
       "why": "Неделю назад — прошлое, подходит."
      },
      {
       "t": "in 2010",
       "why": "2010 год — прошлое, подходит."
      },
      {
       "t": "yesterday afternoon",
       "why": "Вчера днём — прошлое, подходит."
      }
     ],
     "retry": {
      "q": "Какое выражение НЕ подходит к Past Simple?",
      "cards": [
       {
        "t": "tomorrow morning",
        "ok": true,
        "why": "*tomorrow morning* — завтра утром, это будущее. С Past Simple не сочетается."
       },
       {
        "t": "the day before yesterday",
        "why": "Позавчера — прошлое, подходит."
       },
       {
        "t": "two hours ago",
        "why": "Два часа назад — прошлое, подходит."
       },
       {
        "t": "last month",
        "why": "В прошлом месяце — прошлое, подходит."
       },
       {
        "t": "in 1995",
        "why": "1995 год — прошлое, подходит."
       }
      ]
     }
    },
    {
     "q": "Какое выражение написано с ошибкой?",
     "cards": [
      {
       "t": "ago three years",
       "ok": true,
       "why": "*ago* ставится после срока: three years *ago*."
      },
      {
       "t": "three years ago",
       "why": "Срок + ago — верно."
      },
      {
       "t": "last Friday",
       "why": "last + день — верно."
      },
      {
       "t": "in 2020",
       "why": "in + год — верно."
      },
      {
       "t": "yesterday morning",
       "why": "yesterday + часть дня — верно."
      }
     ],
     "retry": {
      "q": "Какое выражение написано с ошибкой?",
      "cards": [
       {
        "t": "in last year",
        "ok": true,
        "why": "Перед *last* предлог не нужен: *last year*."
       },
       {
        "t": "a month ago",
        "why": "Срок + ago — верно."
       },
       {
        "t": "last winter",
        "why": "last + время года — верно."
       },
       {
        "t": "in 1988",
        "why": "in + год — верно."
       },
       {
        "t": "yesterday evening",
        "why": "yesterday + часть дня — верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Есть время в прошлом — глагол в Past Simple. Проверь и само выражение времени.",
   "items": [
    {
     "s": "We visit the haunted castle last Saturday.",
     "bad": 1,
     "fix": [
      "visited"
     ],
     "why": "*last Saturday* — прошлое: Past Simple, *visited*.",
     "wrong": [
      {
       "a": [
        "visits"
       ],
       "why": "*last Saturday* — прошлое, нужно *visited*."
      }
     ],
     "pick": {
      "5": "*last Saturday* — верно. Раз время прошлое, ошибка в глаголе."
     },
     "retry": {
      "s": "My friends watch a film about Bigfoot two days ago.",
      "bad": 2,
      "fix": [
       "watched"
      ],
      "why": "*two days ago* — прошлое: Past Simple, *watched*.",
      "wrong": [
       {
        "a": [
         "watches"
        ],
        "why": "*two days ago* — прошлое, нужно *watched*."
       }
      ],
      "pick": {
       "9": "*two days ago* — верно. Раз время прошлое, ошибка в глаголе."
      }
     }
    },
    {
     "s": "My grandad sees a UFO in 1978.",
     "bad": 2,
     "fix": [
      "saw"
     ],
     "why": "*in 1978* — прошлое: see — *saw*.",
     "wrong": [
      {
       "a": [
        "seed"
       ],
       "why": "see — неправильный глагол: *saw*."
      },
      {
       "a": [
        "see"
       ],
       "why": "*in 1978* — прошлое: нужно *saw*."
      }
     ],
     "retry": {
      "s": "Lucy has a strange dream last night.",
      "bad": 1,
      "fix": [
       "had"
      ],
      "why": "*last night* — прошлое: have — *had*.",
      "wrong": [
       {
        "a": [
         "haved"
        ],
        "why": "have — неправильный глагол: *had*."
       },
       {
        "a": [
         "have"
        ],
        "why": "*last night* — прошлое: нужно *had*."
       }
      ]
     }
    },
    {
     "s": "I saw a fox in our garden yesterday night.",
     "bad": 7,
     "fix": [
      "last"
     ],
     "why": "«Вчера ночью» — *last night*.",
     "wrong": [
      {
       "a": [
        "the"
       ],
       "why": "*the night* — просто «ночь». «Вчера ночью» — *last night*."
      }
     ],
     "pick": {
      "1": "*saw* — верно, это прошлое. Ошибка в выражении времени."
     },
     "retry": {
      "s": "We heard a strange scream in the forest yesterday night.",
      "bad": 8,
      "fix": [
       "last"
      ],
      "why": "«Вчера ночью» — *last night*.",
      "wrong": [
       {
        "a": [
         "the"
        ],
        "why": "*the night* — просто «ночь». «Вчера ночью» — *last night*."
       }
      ],
      "pick": {
       "1": "*heard* — верно, это прошлое. Ошибка в выражении времени."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, когда это было",
   "hint": "Время в прошлом — глагол в Past Simple. ago — после срока.",
   "items": [
    {
     "src": "I usually walk my dog in the park.",
     "task": "Расскажи, что было вчера вечером. Начни с Yesterday evening, слово usually убери.",
     "answers": [
      "Yesterday evening I walked my dog in the park."
     ],
     "why": "*Yesterday evening* — прошлое: walk — *walked*.",
     "wrong": [
      {
       "a": [
        "Yesterday evening I walk my dog in the park."
       ],
       "why": "Время в прошлом — нужен Past Simple: *walked*."
      },
      {
       "a": [
        "Yesterday evening I usually walked my dog in the park."
       ],
       "why": "usually нужно убрать: речь об одном вечере."
      }
     ],
     "other": "Начни так: Yesterday evening I …",
     "retry": {
      "src": "We often go to the old castle.",
      "task": "Расскажи, что было в прошлую субботу. Начни с Last Saturday, слово often убери.",
      "answers": [
       "Last Saturday we went to the old castle."
      ],
      "why": "*Last Saturday* — прошлое: go — *went*.",
      "wrong": [
       {
        "a": [
         "Last Saturday we go to the old castle."
        ],
        "why": "Время в прошлом — нужен Past Simple: *went*."
       },
       {
        "a": [
         "Last Saturday we goed to the old castle."
        ],
        "why": "go — неправильный глагол: *went*."
       }
      ],
      "other": "Начни так: Last Saturday we …"
     }
    },
    {
     "src": "It happened. (two days)",
     "task": "Скажи, когда это случилось: добавь в конец время со словом ago.",
     "answers": [
      "It happened two days ago."
     ],
     "why": "Срок + *ago*: two days ago.",
     "wrong": [
      {
       "a": [
        "It happened ago two days."
       ],
       "why": "*ago* — после срока: two days *ago*."
      }
     ],
     "other": "Допиши в конец: two days ago.",
     "retry": {
      "src": "We moved here. (five years)",
      "task": "Скажи, когда это случилось: добавь в конец время со словом ago.",
      "answers": [
       "We moved here five years ago."
      ],
      "why": "Срок + *ago*: five years ago.",
      "wrong": [
       {
        "a": [
         "We moved here ago five years."
        ],
        "why": "*ago* — после срока: five years *ago*."
       }
      ],
      "other": "Допиши в конец: five years ago."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чудовища и тайны",
   "hint": "Past Simple — действие в прошлом, обычно рядом есть время: in 1933, last year.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple.",
     "text": "Every year thousands of tourists visit Loch Ness. In 1933 a couple saw a huge animal in the water. A year later, a doctor took a famous photo of the 'monster'. In 1994 people learnt that it was a fake, but tourists still come and look for Nessie.",
     "ok": [
      12,
      24,
      34,
      37
     ],
     "notes": {
      "5": "*visit* — Present Simple: туристы приезжают каждый год (every year), это и сейчас так.",
      "43": "*come* — Present Simple: туристы приезжают и сейчас (still).",
      "45": "*look* — Present Simple: ищут и сейчас."
     },
     "why": "В Past Simple то, что было в названное время: in 1933 *saw*, a year later *took*, in 1994 *learnt*, *was*. visit, come, look — это происходит и сейчас (Present Simple).",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple.",
      "text": "Many people believe that Bigfoot lives in the forests of North America. In 1967 two men filmed a big hairy creature there. Their short film became very famous. Last year a scientist studied the film again, but she still has no answer.",
      "ok": [
       16,
       25,
       32
      ],
      "notes": {
       "2": "*believe* — Present Simple: люди верят и сейчас.",
       "5": "*lives* — Present Simple: по мнению этих людей, Бигфут живёт там и сейчас.",
       "39": "*has* — Present Simple: ответа нет и сейчас (still)."
      },
      "why": "В Past Simple то, что было в названное время: in 1967 *filmed*, *became*, last year *studied*. believe, lives, has — это и сейчас так (Present Simple)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь и выражение времени, и форму глагола.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I had a terrible nightmare last night.",
       "ok": true,
       "why": "Всё верно: last night — прошлое, have — had.",
       "brief": "last night + Past Simple."
      },
      {
       "s": "We visited Scotland in 2019 year.",
       "ok": false,
       "why": "Слово year после числа не нужно: *in 2019*.",
       "brief": "in 2019 — без year."
      },
      {
       "s": "Two weeks ago my sister saw a ghost in the attic.",
       "ok": true,
       "why": "Всё верно: two weeks ago — прошлое, see — saw.",
       "brief": "ago + Past Simple."
      },
      {
       "s": "I have met Bigfoot yesterday.",
       "ok": false,
       "why": "С yesterday — только Past Simple: *I met Bigfoot yesterday*.",
       "brief": "yesterday — только Past Simple."
      },
      {
       "s": "My parents moved to Kazan the last year.",
       "ok": false,
       "why": "Перед *last* не нужно the: *last year*.",
       "brief": "last year — без the."
      }
     ],
     "why": "Время в прошлом (yesterday, ago, last…, in + год) — глагол в Past Simple. ago — после срока, перед last — ни the, ни предлога.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My uncle took this photo in 1998.",
        "ok": true,
        "why": "Всё верно: in 1998 — прошлое, take — took.",
        "brief": "in + год + Past Simple."
       },
       {
        "s": "Ago a month we went to an old castle.",
        "ok": false,
        "why": "*ago* — после срока: *A month ago* we went…",
        "brief": "a month ago."
       },
       {
        "s": "Yesterday afternoon we explored the caves.",
        "ok": true,
        "why": "Всё верно: yesterday afternoon — прошлое, explore — explored.",
        "brief": "yesterday + Past Simple."
       },
       {
        "s": "Last summer I travel to Egypt.",
        "ok": false,
        "why": "*Last summer* — прошлое: *travelled*.",
        "brief": "last summer + Past Simple."
       },
       {
        "s": "We heard a scream the day before yesterday.",
        "ok": true,
        "why": "Всё верно: the day before yesterday — позавчера, hear — heard.",
        "brief": "позавчера + Past Simple."
       }
      ],
      "why": "Время в прошлом (yesterday, ago, last…, in + год) — глагол в Past Simple. ago — после срока, перед last — ни the, ни предлога."
     }
    }
   ]
  }
 ]
};
