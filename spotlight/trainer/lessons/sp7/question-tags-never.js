/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-question-tags-never",
 "grade": 7,
 "group": "10+",
 "module": "Module 8 · Green issues",
 "topic": "Question tags",
 "title": "Question tags: He never calls, does he?",
 "video": "10+/Question tags special cases.mp4",
 "memo": {
  "rule": "*never, hardly, seldom, rarely* уже делают предложение отрицательным по смыслу, хотя *not* в нём нет. Поэтому хвостик — {g:без not}.",
  "table": {
   "head": [
    "Слово",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{r:never}",
     "никогда",
     "He {r:never} calls, {g:does} he?\nОн никогда не звонит, да?"
    ],
    [
     "{r:hardly}",
     "почти не",
     "You can {r:hardly} see the stars here, {g:can} you?\nЗдесь почти не видно звёзд, правда?"
    ],
    [
     "{r:seldom}",
     "редко",
     "They {r:seldom} visit the zoo, {g:do} they?\nОни редко ходят в зоопарк, да?"
    ],
    [
     "{r:rarely}",
     "редко",
     "It {r:rarely} snows here, {g:does} it?\nЗдесь редко идёт снег, правда?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Сравни",
    "head": [
     "",
     "Предложение",
     "Хвостик"
    ],
    "rows": [
     [
      "{g:+}",
      "He *always* calls,\nОн всегда звонит,",
      "{r:doesn't} he?"
     ],
     [
      "{r:−}",
      "He *doesn't* call,\nОн не звонит,",
      "{g:does} he?"
     ],
     [
      "{r:−}",
      "He *never* calls,\nОн никогда не звонит,",
      "{g:does} he?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You never listen to me, don't you?",
    "good": "You never listen to me, do you?",
    "why": "*never* — это уже «−», хвостик без not."
   },
   {
    "bad": "Tom hardly ever eats vegetables, doesn't he?",
    "good": "Tom hardly ever eats vegetables, does he?",
    "why": "*hardly* — это уже «−», хвостик без not."
   },
   {
    "bad": "They seldom recycle, are they?",
    "good": "They seldom recycle, do they?",
    "why": "*recycle* — обычный глагол, помощник — do."
   }
  ],
  "remember": "{r:never, hardly, seldom, rarely} = «−» → хвостик {g:без not}. А always, often, usually, sometimes — обычное «+» → хвостик с not.",
  "note": "Помощник берём как всегда: обычный глагол → do / does / did, is → is, can → can, have → have. hardly ever — «почти никогда».",
  "examples": [
   {
    "en": "You never listen to what I say, do you?",
    "ru": "Ты никогда не слушаешь, что я говорю, правда?"
   },
   {
    "en": "Ben rarely eats meat, does he?",
    "ru": "Бен редко ест мясо, да?"
   },
   {
    "en": "We can hardly see the stars in the city, can we?",
    "ru": "В городе почти не видно звёзд, правда?"
   },
   {
    "en": "Your dad has never been to London, has he?",
    "ru": "Твой папа никогда не был в Лондоне, да?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери хвостик",
   "hint": "never, hardly, seldom, rarely — это уже «−». Значит, хвостик без not. Помощник — из предложения.",
   "items": [
    {
     "q": "Kevin never drops litter, ___?",
     "opts": [
      {
       "t": "does he",
       "ok": true,
       "why": "*never* — уже «−», хвостик без not; drops — обычный глагол: *does he*?"
      },
      {
       "t": "doesn't he",
       "why": "*never* делает предложение отрицательным. Хвостик — без not: *does he*?"
      },
      {
       "t": "isn't he",
       "why": "В предложении нет is. drops — обычный глагол: *does he*?"
      }
     ],
     "retry": {
      "q": "Your sister rarely watches TV, ___?",
      "opts": [
       {
        "t": "does she",
        "ok": true,
        "why": "*rarely* — уже «−», хвостик без not; watches — обычный глагол: *does she*?"
       },
       {
        "t": "doesn't she",
        "why": "*rarely* делает предложение отрицательным. Хвостик — без not: *does she*?"
       },
       {
        "t": "is she",
        "why": "В предложении нет is. watches — обычный глагол: *does she*?"
       }
      ]
     }
    },
    {
     "q": "You've never seen a whale, ___?",
     "opts": [
      {
       "t": "have you",
       "ok": true,
       "why": "*You've* = you *have*; never — «−», значит *have you*?"
      },
      {
       "t": "haven't you",
       "why": "*never* делает предложение отрицательным. Хвостик — без not: *have you*?"
      },
      {
       "t": "did you",
       "why": "В предложении есть have (You've seen) — его и берём: *have you*?"
      }
     ],
     "retry": {
      "q": "They have never planted a tree, ___?",
      "opts": [
       {
        "t": "have they",
        "ok": true,
        "why": "В предложении *have*; never — «−», значит *have they*?"
       },
       {
        "t": "haven't they",
        "why": "*never* делает предложение отрицательным. Хвостик — без not: *have they*?"
       },
       {
        "t": "do they",
        "why": "В предложении есть have (have planted) — его и берём: *have they*?"
       }
      ]
     }
    },
    {
     "q": "We can hardly hear the birds in the city, ___?",
     "opts": [
      {
       "t": "can we",
       "ok": true,
       "why": "В предложении *can*; hardly — «−», значит *can we*?"
      },
      {
       "t": "can't we",
       "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *can we*?"
      },
      {
       "t": "do we",
       "why": "В предложении есть can — его и берём: *can we*?"
      }
     ],
     "retry": {
      "q": "Grandpa can hardly walk without his stick, ___?",
      "opts": [
       {
        "t": "can he",
        "ok": true,
        "why": "В предложении *can*; hardly — «−», значит *can he*?"
       },
       {
        "t": "can't he",
        "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *can he*?"
       },
       {
        "t": "does he",
        "why": "В предложении есть can — его и берём: *can he*?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С not или без?",
   "say": "Разложи начала предложений: хвостик будет с not или без?",
   "hint": "never, hardly, seldom, rarely — «−», хвостик без not. always, often, usually, sometimes — «+», хвостик с not.",
   "items": [
    {
     "cols": [
      "Хвостик с {r:not}",
      "Хвостик {g:без not}"
     ],
     "why": "never, hardly, seldom, rarely делают предложение отрицательным → хвостик без not. always, often, usually, sometimes — нет.",
     "cards": [
      {
       "t": "You always recycle, …",
       "c": 0,
       "why": "*always* — «+» → *don't you?*"
      },
      {
       "t": "They often plant trees, …",
       "c": 0,
       "why": "*often* — «+» → *don't they?*"
      },
      {
       "t": "You sometimes forget, …",
       "c": 0,
       "why": "*sometimes* — «+» → *don't you?*"
      },
      {
       "t": "We usually save water, …",
       "c": 0,
       "why": "*usually* — «+» → *don't we?*"
      },
      {
       "t": "Tom never walks to school, …",
       "c": 1,
       "why": "*never* — «−» → *does he?*"
      },
      {
       "t": "She rarely eats fast food, …",
       "c": 1,
       "why": "*rarely* — «−» → *does she?*"
      },
      {
       "t": "He hardly ever cycles, …",
       "c": 1,
       "why": "*hardly* — «−» → *does he?*"
      },
      {
       "t": "It seldom rains here, …",
       "c": 1,
       "why": "*seldom* — «−» → *does it?*"
      }
     ],
     "retry": {
      "cols": [
       "Хвостик с {r:not}",
       "Хвостик {g:без not}"
      ],
      "why": "never, hardly, seldom, rarely делают предложение отрицательным → хвостик без not. always, often, usually, sometimes — нет.",
      "cards": [
       {
        "t": "Ann usually walks to school, …",
        "c": 0,
        "why": "*usually* — «+» → *doesn't she?*"
       },
       {
        "t": "Your dog often barks, …",
        "c": 0,
        "why": "*often* — «+» → *doesn't it?*"
       },
       {
        "t": "We always switch off the lights, …",
        "c": 0,
        "why": "*always* — «+» → *don't we?*"
       },
       {
        "t": "Dad sometimes cooks dinner, …",
        "c": 0,
        "why": "*sometimes* — «+» → *doesn't he?*"
       },
       {
        "t": "You seldom go to the cinema, …",
        "c": 1,
        "why": "*seldom* — «−» → *do you?*"
       },
       {
        "t": "Kate never drinks cola, …",
        "c": 1,
        "why": "*never* — «−» → *does she?*"
       },
       {
        "t": "They rarely visit us, …",
        "c": 1,
        "why": "*rarely* — «−» → *do they?*"
       },
       {
        "t": "Sam hardly ever reads, …",
        "c": 1,
        "why": "*hardly* — «−» → *does he?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свет опять горит!",
   "hint": "never, hardly, seldom, rarely — хвостик без not. Обычное «+» (always) — хвостик с not.",
   "items": [
    {
     "names": [
      "Mum",
      "Ben"
     ],
     "scene": "Мама замечает, что в доме опять везде горит свет.",
     "lines": [
      {
       "who": 0,
       "t": "Ben, you never switch off the lights, ___?",
       "opts": [
        {
         "t": "do you",
         "ok": true,
         "why": "*never* — уже «−», хвостик без not: *do you*?"
        },
        {
         "t": "don't you",
         "why": "*never* делает предложение отрицательным. Хвостик — без not: *do you*?"
        },
        {
         "t": "are you",
         "why": "В предложении нет are. switch — обычный глагол: *do you*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry, Mum. But Dad hardly ever switches them off, ___?",
       "opts": [
        {
         "t": "does he",
         "ok": true,
         "why": "*hardly* — уже «−»; switches — обычный глагол: *does he*?"
        },
        {
         "t": "doesn't he",
         "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *does he*?"
        },
        {
         "t": "is he",
         "why": "В предложении нет is. switches — обычный глагол: *does he*?"
        }
       ]
      },
      {
       "who": 0,
       "t": "That's true. And your sister's lights are always on, ___?",
       "opts": [
        {
         "t": "aren't they",
         "ok": true,
         "why": "*always* — обычное «+», хвостик с not: *aren't they*?"
        },
        {
         "t": "are they",
         "why": "*always* — не «−». Предложение «+», значит хвостик с not: *aren't they*?"
        },
        {
         "t": "isn't she",
         "why": "Речь о лампах (lights) — это they, и глагол are: *aren't they*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! We can hardly save energy like this, ___?",
       "opts": [
        {
         "t": "can we",
         "ok": true,
         "why": "*hardly* — уже «−», хвостик без not: *can we*?"
        },
        {
         "t": "can't we",
         "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *can we*?"
        },
        {
         "t": "do we",
         "why": "В предложении есть can — его и берём: *can we*?"
        }
       ]
      },
      {
       "who": 0,
       "t": "No, we can't. From today, we switch off the lights!"
      }
     ],
     "why": "never, hardly → хвостик без not (do you, does he, can we). always — обычное «+» → aren't they.",
     "retry": {
      "names": [
       "Lily",
       "Jack"
      ],
      "scene": "Лили и Джек из эко-клуба обсуждают одноклассника Тома.",
      "lines": [
       {
        "who": 0,
        "t": "Tom never recycles his bottles, ___?",
        "opts": [
         {
          "t": "does he",
          "ok": true,
          "why": "*never* — уже «−»; recycles — обычный глагол: *does he*?"
         },
         {
          "t": "doesn't he",
          "why": "*never* делает предложение отрицательным. Хвостик — без not: *does he*?"
         },
         {
          "t": "is he",
          "why": "В предложении нет is. recycles — обычный глагол: *does he*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No. And he's never been to our eco-club meetings, ___?",
        "opts": [
         {
          "t": "has he",
          "ok": true,
          "why": "*he's been* = he *has* been; never — «−»: *has he*?"
         },
         {
          "t": "hasn't he",
          "why": "*never* делает предложение отрицательным. Хвостик — без not: *has he*?"
         },
         {
          "t": "is he",
          "why": "Здесь 's — это has (he has been), а не is: *has he*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Never. But his sister always comes, ___?",
        "opts": [
         {
          "t": "doesn't she",
          "ok": true,
          "why": "*always* — обычное «+», хвостик с not: *doesn't she*?"
         },
         {
          "t": "does she",
          "why": "*always* — не «−». Предложение «+», значит хвостик с not: *doesn't she*?"
         },
         {
          "t": "isn't she",
          "why": "В предложении нет is. comes — обычный глагол: *doesn't she*?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. We can hardly change Tom, ___?",
        "opts": [
         {
          "t": "can we",
          "ok": true,
          "why": "*hardly* — уже «−», хвостик без not: *can we*?"
         },
         {
          "t": "can't we",
          "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *can we*?"
         },
         {
          "t": "do we",
          "why": "В предложении есть can — его и берём: *can we*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Maybe we can! Let's invite him again."
       }
      ],
      "why": "never, hardly → хвостик без not (does he, has he, can we). always — обычное «+» → doesn't she."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Допиши хвостик",
   "say": "Напиши два слова: глагол-помощник и местоимение, например: does he.",
   "hint": "never, hardly, seldom, rarely — «−», поэтому хвостик без not. Помощник — из предложения; обычный глагол → do / does.",
   "items": [
    {
     "q": "Your brother never helps with the recycling, ___?",
     "answers": [
      "does he"
     ],
     "why": "*never* — уже «−»; helps — обычный глагол: *does he*?",
     "wrong": [
      {
       "a": [
        "doesn't he"
       ],
       "why": "*never* делает предложение отрицательным. Хвостик — без not: *does he*?"
      },
      {
       "a": [
        "is he"
       ],
       "why": "В предложении нет is. helps — обычный глагол: *does he*?"
      },
      {
       "a": [
        "does your brother"
       ],
       "why": "В хвостике — местоимение: *does he*?"
      }
     ],
     "other": "never — «−». Нужно: does + местоимение вместо your brother.",
     "retry": {
      "q": "Mia never forgets her reusable bag, ___?",
      "answers": [
       "does she"
      ],
      "why": "*never* — уже «−»; forgets — обычный глагол: *does she*?",
      "wrong": [
       {
        "a": [
         "doesn't she"
        ],
        "why": "*never* делает предложение отрицательным. Хвостик — без not: *does she*?"
       },
       {
        "a": [
         "is she"
        ],
        "why": "В предложении нет is. forgets — обычный глагол: *does she*?"
       },
       {
        "a": [
         "does Mia"
        ],
        "why": "В хвостике — местоимение: *does she*?"
       }
      ],
      "other": "never — «−». Нужно: does + местоимение вместо Mia."
     }
    },
    {
     "q": "It rarely snows in London, ___?",
     "answers": [
      "does it"
     ],
     "why": "*rarely* — уже «−»; snows — обычный глагол: *does it*?",
     "wrong": [
      {
       "a": [
        "doesn't it"
       ],
       "why": "*rarely* делает предложение отрицательным. Хвостик — без not: *does it*?"
      },
      {
       "a": [
        "is it"
       ],
       "why": "В предложении нет is. snows — обычный глагол: *does it*?"
      }
     ],
     "other": "rarely — «−». Нужно: does + it.",
     "retry": {
      "q": "Pandas seldom have babies, ___?",
      "answers": [
       "do they"
      ],
      "why": "*seldom* — уже «−»; have здесь — обычный глагол: *do they*?",
      "wrong": [
       {
        "a": [
         "don't they"
        ],
        "why": "*seldom* делает предложение отрицательным. Хвостик — без not: *do they*?"
       },
       {
        "a": [
         "have they",
         "haven't they"
        ],
        "why": "Здесь have — обычный глагол («рожать, иметь»), без got и без V3. Помощник — do: *do they*?"
       },
       {
        "a": [
         "does it",
         "do it"
        ],
        "why": "Панд много — *they*: *do they*?"
       }
      ],
      "other": "seldom — «−». Нужно: do + they."
     }
    },
    {
     "q": "Sam was never late for school, ___?",
     "answers": [
      "was he"
     ],
     "why": "В предложении *was*; never — «−»: *was he*?",
     "wrong": [
      {
       "a": [
        "wasn't he"
       ],
       "why": "*never* делает предложение отрицательным. Хвостик — без not: *was he*?"
      },
      {
       "a": [
        "did he"
       ],
       "why": "В предложении есть was — его и берём: *was he*?"
      }
     ],
     "other": "never — «−». Помощник — was.",
     "retry": {
      "q": "The children were never bored at the eco-camp, ___?",
      "answers": [
       "were they"
      ],
      "why": "В предложении *were*; never — «−»: *were they*?",
      "wrong": [
       {
        "a": [
         "weren't they"
        ],
        "why": "*never* делает предложение отрицательным. Хвостик — без not: *were they*?"
       },
       {
        "a": [
         "did they"
        ],
        "why": "В предложении есть were — его и берём: *were they*?"
       },
       {
        "a": [
         "was they"
        ],
        "why": "Дети — they, с ними *were*: *were they*?"
       }
      ],
      "other": "never — «−». Помощник — were."
     }
    },
    {
     "q": "You hardly ever eat meat, ___?",
     "answers": [
      "do you"
     ],
     "why": "*hardly* — уже «−»; eat — обычный глагол: *do you*?",
     "wrong": [
      {
       "a": [
        "don't you"
       ],
       "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *do you*?"
      },
      {
       "a": [
        "are you"
       ],
       "why": "В предложении нет are. eat — обычный глагол: *do you*?"
      }
     ],
     "other": "hardly — «−». Нужно: do + you.",
     "retry": {
      "q": "We hardly ever use plastic bags, ___?",
      "answers": [
       "do we"
      ],
      "why": "*hardly* — уже «−»; use — обычный глагол: *do we*?",
      "wrong": [
       {
        "a": [
         "don't we"
        ],
        "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *do we*?"
       },
       {
        "a": [
         "are we"
        ],
        "why": "В предложении нет are. use — обычный глагол: *do we*?"
       }
      ],
      "other": "hardly — «−». Нужно: do + we."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «отрицательные» слова",
   "hint": "Ищи never, hardly, seldom, rarely. always, often, usually, sometimes отрицательными не делают.",
   "items": [
    {
     "task": "Нажми на все слова, из-за которых хвостик будет без not.",
     "text": "My friend Alex never drops litter. He rarely uses plastic bags, and he often rides his bike to school. His brother always forgets to switch off the lights, but Alex hardly ever forgets.",
     "ok": [
      3,
      7,
      30
     ],
     "notes": {
      "13": "*often* — «часто», это обычное «+»: хвостик с not (doesn't he?).",
      "21": "*always* — «всегда», это обычное «+»: хвостик с not (doesn't he?)."
     },
     "why": "*never, rarely, hardly* делают предложение отрицательным — хвостик к ним будет без not.",
     "retry": {
      "task": "Нажми на все слова, из-за которых хвостик будет без not.",
      "text": "Our town is very green. People usually walk or cycle, and there are seldom traffic jams. Cars rarely park on the grass. We sometimes find litter in the park, but we never leave it there.",
      "ok": [
       13,
       17,
       31
      ],
      "notes": {
       "6": "*usually* — «обычно», это обычное «+»: хвостик с not (don't they?).",
       "23": "*sometimes* — «иногда», это обычное «+»: хвостик с not (don't we?)."
      },
      "why": "*seldom, rarely, never* делают предложение отрицательным — хвостик к ним будет без not."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "say": "Правильно ли составлен вопрос с хвостиком?",
   "hint": "never, hardly, seldom, rarely — хвостик без not. Помощник — из предложения, в хвостике — местоимение.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "You never listen to me, do you?",
       "ok": true,
       "why": "never — «−» → do you. Всё верно.",
       "brief": "never → do you."
      },
      {
       "s": "She rarely watches TV, doesn't she?",
       "ok": false,
       "why": "*rarely* — уже «−», хвостик без not: *does she*?",
       "brief": "Нужно does she."
      },
      {
       "s": "They hardly ever recycle, do they?",
       "ok": true,
       "why": "hardly — «−» → do they. Всё верно.",
       "brief": "hardly → do they."
      },
      {
       "s": "He seldom walks to school, is he?",
       "ok": false,
       "why": "walks — обычный глагол: *does he*?",
       "brief": "Нужно does he."
      },
      {
       "s": "You've never been to Scotland, have you?",
       "ok": true,
       "why": "have + never → have you. Всё верно.",
       "brief": "never → have you."
      }
     ],
     "why": "never, hardly, seldom, rarely — «−», хвостик без not. Помощник — из предложения.",
     "retry": {
      "q": "Правильно ли составлен вопрос?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Your cat never sleeps on the sofa, does it?",
        "ok": true,
        "why": "never — «−» → does it. Всё верно.",
        "brief": "never → does it."
       },
       {
        "s": "We can hardly see the sea from here, can't we?",
        "ok": false,
        "why": "*hardly* — уже «−», хвостик без not: *can we*?",
        "brief": "Нужно can we."
       },
       {
        "s": "Ann rarely drinks fizzy drinks, does she?",
        "ok": true,
        "why": "rarely — «−» → does she. Всё верно.",
        "brief": "rarely → does she."
       },
       {
        "s": "Tom never forgets his bag, does Tom?",
        "ok": false,
        "why": "В хвостике — местоимение: *does he*?",
        "brief": "Нужно does he."
       },
       {
        "s": "Lions seldom attack people, do they?",
        "ok": true,
        "why": "seldom — «−» → do they. Всё верно.",
        "brief": "seldom → do they."
       }
      ],
      "why": "never, hardly, seldom, rarely — «−», хвостик без not. В хвостике — местоимение."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку в хвостике",
   "say": "Нажми на неверное слово и выбери правильное.",
   "hint": "Есть never, hardly, seldom или rarely? Тогда в хвостике не должно быть not. И помощник — тот, что в предложении.",
   "items": [
    {
     "s": "Jim never takes the bus, doesn't he?",
     "bad": 5,
     "fix": [
      "does"
     ],
     "why": "*never* — уже «−», хвостик без not: *does he*?",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "В предложении нет is. takes — обычный глагол: *does he*?"
      },
      {
       "a": [
        "did"
       ],
       "why": "Речь о настоящем (takes) — *does*: does he?"
      }
     ],
     "opts": [
      "does",
      "is",
      "did"
     ],
     "pick": {
      "1": "*never* — верно, но именно из-за него хвостик должен быть без not."
     },
     "retry": {
      "s": "Your parents rarely drive to work, don't they?",
      "bad": 6,
      "fix": [
       "do"
      ],
      "why": "*rarely* — уже «−», хвостик без not: *do they*?",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "В предложении нет are. drive — обычный глагол: *do they*?"
       },
       {
        "a": [
         "does"
        ],
        "why": "Родители — they: *do they*?"
       }
      ],
      "opts": [
       "do",
       "are",
       "does"
      ],
      "pick": {
       "2": "*rarely* — верно, но именно из-за него хвостик должен быть без not."
      }
     }
    },
    {
     "s": "Kate hardly ever eats sweets, isn't she?",
     "bad": 5,
     "fix": [
      "does"
     ],
     "why": "*eats* — обычный глагол, а hardly — «−»: *does she*?",
     "wrong": [
      {
       "a": [
        "doesn't"
       ],
       "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *does she*?"
      },
      {
       "a": [
        "is"
       ],
       "why": "В предложении нет is. eats — обычный глагол: *does she*?"
      }
     ],
     "opts": [
      "does",
      "doesn't",
      "is"
     ],
     "pick": {
      "1": "*hardly* — верно, но именно из-за него хвостик должен быть без not."
     },
     "retry": {
      "s": "Mark seldom plays computer games, isn't he?",
      "bad": 5,
      "fix": [
       "does"
      ],
      "why": "*plays* — обычный глагол, а seldom — «−»: *does he*?",
      "wrong": [
       {
        "a": [
         "doesn't"
        ],
        "why": "*seldom* делает предложение отрицательным. Хвостик — без not: *does he*?"
       },
       {
        "a": [
         "is"
        ],
        "why": "В предложении нет is. plays — обычный глагол: *does he*?"
       }
      ],
      "opts": [
       "does",
       "doesn't",
       "is"
      ],
      "pick": {
       "1": "*seldom* — верно, но именно из-за него хвостик должен быть без not."
      }
     }
    },
    {
     "s": "You've never met a famous person, haven't you?",
     "bad": 6,
     "fix": [
      "have"
     ],
     "why": "*You've* = you have; never — «−»: *have you*?",
     "wrong": [
      {
       "a": [
        "did"
       ],
       "why": "В предложении есть have (You've met) — его и берём: *have you*?"
      },
      {
       "a": [
        "do"
       ],
       "why": "В предложении есть have (You've met) — его и берём: *have you*?"
      }
     ],
     "opts": [
      "have",
      "did",
      "do"
     ],
     "pick": {
      "1": "*never* — верно, но именно из-за него хвостик должен быть без not."
     },
     "retry": {
      "s": "We've never visited a recycling centre, haven't we?",
      "bad": 6,
      "fix": [
       "have"
      ],
      "why": "*We've* = we have; never — «−»: *have we*?",
      "wrong": [
       {
        "a": [
         "did"
        ],
        "why": "В предложении есть have (We've visited) — его и берём: *have we*?"
       },
       {
        "a": [
         "do"
        ],
        "why": "В предложении есть have (We've visited) — его и берём: *have we*?"
       }
      ],
      "opts": [
       "have",
       "did",
       "do"
      ],
      "pick": {
       "1": "*never* — верно, но именно из-за него хвостик должен быть без not."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь хвостик",
   "say": "Перепиши предложение целиком и добавь в конце хвостик.",
   "hint": "Предложение не меняется. never, hardly, seldom, rarely — хвостик без not.",
   "items": [
    {
     "src": "Tom never eats breakfast.",
     "task": "Добавь хвостик.",
     "answers": [
      "Tom never eats breakfast, does he?"
     ],
     "why": "*never* — «−»; eats — обычный глагол: *does he*?",
     "wrong": [
      {
       "a": [
        "Tom never eats breakfast, doesn't he?"
       ],
       "why": "*never* делает предложение отрицательным. Хвостик — без not: *does he*?"
      },
      {
       "a": [
        "Tom never eats breakfast, does Tom?"
       ],
       "why": "В хвостике — местоимение: *does he*?"
      }
     ],
     "other": "Нужно: Tom never eats breakfast, + does he?",
     "retry": {
      "src": "Emma never drinks cola.",
      "task": "Добавь хвостик.",
      "answers": [
       "Emma never drinks cola, does she?"
      ],
      "why": "*never* — «−»; drinks — обычный глагол: *does she*?",
      "wrong": [
       {
        "a": [
         "Emma never drinks cola, doesn't she?"
        ],
        "why": "*never* делает предложение отрицательным. Хвостик — без not: *does she*?"
       },
       {
        "a": [
         "Emma never drinks cola, does Emma?"
        ],
        "why": "В хвостике — местоимение: *does she*?"
       }
      ],
      "other": "Нужно: Emma never drinks cola, + does she?"
     }
    },
    {
     "src": "You can hardly hear the music.",
     "task": "Добавь хвостик.",
     "answers": [
      "You can hardly hear the music, can you?"
     ],
     "why": "*can* + hardly («−») → *can you*?",
     "wrong": [
      {
       "a": [
        "You can hardly hear the music, can't you?"
       ],
       "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *can you*?"
      },
      {
       "a": [
        "You can hardly hear the music, do you?"
       ],
       "why": "В предложении есть can — его и берём: *can you*?"
      }
     ],
     "other": "Нужно: You can hardly hear the music, + can you?",
     "retry": {
      "src": "We can hardly see in this fog.",
      "task": "Добавь хвостик.",
      "answers": [
       "We can hardly see in this fog, can we?"
      ],
      "why": "*can* + hardly («−») → *can we*?",
      "wrong": [
       {
        "a": [
         "We can hardly see in this fog, can't we?"
        ],
        "why": "*hardly* делает предложение отрицательным. Хвостик — без not: *can we*?"
       },
       {
        "a": [
         "We can hardly see in this fog, do we?"
        ],
        "why": "В предложении есть can — его и берём: *can we*?"
       }
      ],
      "other": "Нужно: We can hardly see in this fog, + can we?"
     }
    },
    {
     "src": "Your grandparents rarely use the internet.",
     "task": "Добавь хвостик.",
     "answers": [
      "Your grandparents rarely use the internet, do they?"
     ],
     "why": "*rarely* — «−»; use — обычный глагол: *do they*?",
     "wrong": [
      {
       "a": [
        "Your grandparents rarely use the internet, don't they?"
       ],
       "why": "*rarely* делает предложение отрицательным. Хвостик — без not: *do they*?"
      },
      {
       "a": [
        "Your grandparents rarely use the internet, does they?"
       ],
       "why": "Бабушка и дедушка — they: *do they*?"
      }
     ],
     "other": "Нужно: Your grandparents rarely use the internet, + do they?",
     "retry": {
      "src": "The twins seldom argue.",
      "task": "Добавь хвостик.",
      "answers": [
       "The twins seldom argue, do they?"
      ],
      "why": "*seldom* — «−»; argue — обычный глагол: *do they*?",
      "wrong": [
       {
        "a": [
         "The twins seldom argue, don't they?"
        ],
        "why": "*seldom* делает предложение отрицательным. Хвостик — без not: *do they*?"
       },
       {
        "a": [
         "The twins seldom argue, are they?"
        ],
        "why": "В предложении нет are. argue — обычный глагол: *do they*?"
       }
      ],
      "other": "Нужно: The twins seldom argue, + do they?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Посмотри на слово «как часто»: never, hardly, seldom, rarely — «−», остальные — «+».",
   "items": [
    {
     "q": "У четырёх предложений хвостик будет без not, у одного — с not. Найди его.",
     "cards": [
      {
       "t": "You never call me, …",
       "why": "Подходит: never → do you?"
      },
      {
       "t": "She rarely smiles, …",
       "why": "Подходит: rarely → does she?"
      },
      {
       "t": "He hardly ever cooks, …",
       "why": "Подходит: hardly → does he?"
      },
      {
       "t": "They seldom go out, …",
       "why": "Подходит: seldom → do they?"
      },
      {
       "t": "We often recycle, …",
       "ok": true,
       "why": "Лишнее: *often* — обычное «+», хвостик с not: *don't we?*"
      }
     ],
     "why": "never, hardly, seldom, rarely → хвостик без not. often — «+» → хвостик с not.",
     "retry": {
      "q": "У четырёх предложений хвостик будет без not, у одного — с not. Найди его.",
      "cards": [
       {
        "t": "It never rains here, …",
        "why": "Подходит: never → does it?"
       },
       {
        "t": "You hardly know him, …",
        "why": "Подходит: hardly → do you?"
       },
       {
        "t": "Dad usually drives, …",
        "ok": true,
        "why": "Лишнее: *usually* — обычное «+», хвостик с not: *doesn't he?*"
       },
       {
        "t": "Kate rarely complains, …",
        "why": "Подходит: rarely → does she?"
       },
       {
        "t": "Bears seldom come here, …",
        "why": "Подходит: seldom → do they?"
       }
      ],
      "why": "never, hardly, seldom, rarely → хвостик без not. usually — «+» → хвостик с not."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сначала всё предложение, потом запятая и хвостик. С never, hardly, seldom, rarely — без not.",
   "items": [
    {
     "ru": "Ты никогда не слушаешь, что я говорю, правда?",
     "words": [
      "you",
      "never",
      "listen",
      "to",
      "what",
      "I",
      "say,",
      "do",
      "you?"
     ],
     "extra": [
      "don't"
     ],
     "answer": "You never listen to what I say, do you?",
     "why": "*never* — «−» → *do you*?",
     "extraWhy": {
      "don't": "*never* — уже «−», хвостик без not: *do you*?"
     },
     "other": "Начни с You never listen…, хвостик — в конце.",
     "retry": {
      "ru": "Он почти никогда не опаздывает, да?",
      "words": [
       "he",
       "is",
       "hardly",
       "ever",
       "late,",
       "is",
       "he?"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "He is hardly ever late, is he?",
      "why": "*hardly* — «−» → *is he*?",
      "extraWhy": {
       "isn't": "*hardly* — уже «−», хвостик без not: *is he*?"
      },
      "other": "Начни с He is hardly ever late, хвостик — в конце."
     }
    },
    {
     "ru": "Ты никогда не был в Шотландии, да?",
     "words": [
      "you",
      "have",
      "never",
      "been",
      "to",
      "Scotland,",
      "have",
      "you?"
     ],
     "extra": [
      "haven't"
     ],
     "answer": "You have never been to Scotland, have you?",
     "why": "*never* — «−» → *have you*?",
     "extraWhy": {
      "haven't": "*never* — уже «−», хвостик без not: *have you*?"
     },
     "other": "Начни с You have never been…, хвостик — в конце.",
     "retry": {
      "ru": "Она редко ездит на машине, правда?",
      "words": [
       "she",
       "rarely",
       "travels",
       "by",
       "car,",
       "does",
       "she?"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "She rarely travels by car, does she?",
      "why": "*rarely* — «−» → *does she*?",
      "extraWhy": {
       "doesn't": "*rarely* — уже «−», хвостик без not: *does she*?"
      },
      "other": "Начни с She rarely travels…, хвостик — в конце."
     }
    }
   ]
  }
 ]
};
