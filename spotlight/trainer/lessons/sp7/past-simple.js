/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-past-simple",
 "grade": 7,
 "group": "10+",
 "module": "Module 2 · Tale time",
 "topic": "Past Simple",
 "title": "Past Simple: правильные и неправильные глаголы",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "*Past Simple* — то, что {b:случилось в прошлом} и закончилось: вчера, давно, однажды. Форма {b:одна для всех}: I, he, they — walk{o:ed}, {p:went}.",
  "table": {
   "head": [
    "",
    "Как образуется",
    "Пример"
   ],
   "rows": [
    [
     "Правильные\nглаголы",
     "глагол + {o:-ed}\n(на -e — только {o:-d})",
     "walk → walk{o:ed}\nходить → ходил\nlive → live{o:d}\nжить → жил"
    ],
    [
     "Неправильные\nглаголы",
     "{p:особая форма} — учим наизусть",
     "go → {p:went}\nидти → пошёл\nsee → {p:saw}\nвидеть → увидел"
    ],
    [
     "Для всех\nодинаково",
     "I, you, he, she, it, we, they",
     "The prince {o:looked} at the dragon.\nПринц посмотрел на дракона."
    ]
   ]
  },
  "tables": [
   {
    "title": "Неправильные глаголы из этого урока",
    "head": [
     "Глагол → Past Simple",
     "Глагол → Past Simple"
    ],
    "rows": [
     [
      "go → {p:went}",
      "see → {p:saw}"
     ],
     [
      "come → {p:came}",
      "take → {p:took}"
     ],
     [
      "find → {p:found}",
      "give → {p:gave}"
     ],
     [
      "tell → {p:told}",
      "make → {p:made}"
     ],
     [
      "eat → {p:ate}",
      "run → {p:ran}"
     ],
     [
      "fall → {p:fell}",
      "fly → {p:flew}"
     ],
     [
      "meet → {p:met}",
      "leave → {p:left}"
     ],
     [
      "get → {p:got}",
      "have → {p:had}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The knight goed into the cave.",
    "good": "The knight went into the cave.",
    "why": "*go* — неправильный глагол: *went*, а не goed."
   },
   {
    "bad": "Once upon a time a witch lives in the forest.",
    "good": "Once upon a time a witch lived in the forest.",
    "why": "Это было в прошлом — нужен Past Simple: *lived*."
   },
   {
    "bad": "The girl liveed in a castle.",
    "good": "The girl lived in a castle.",
    "why": "Глагол кончается на -e — добавляем только *-d*."
   }
  ],
  "remember": "Правильный глагол — добавь {o:-ed}. Неправильный — возьми {p:форму из таблицы}. Для I, he, she, they форма одна и та же.",
  "note": "У read и put форма не меняется: read → read (читается [red]), put → put. У некоторых глаголов две формы, и обе верны: learnt / learned, dreamt / dreamed, burnt / burned.",
  "examples": [
   {
    "en": "Once upon a time, a poor girl lived in a small village.",
    "ru": "Жила-была в маленькой деревне бедная девушка."
   },
   {
    "en": "One day she went into the forest and saw a wolf.",
    "ru": "Однажды она пошла в лес и увидела волка."
   },
   {
    "en": "The wolf opened its mouth, but the girl shouted and ran away.",
    "ru": "Волк открыл пасть, но девушка закричала и убежала."
   },
   {
    "en": "Yesterday I read a story about Sherlock Holmes.",
    "ru": "Вчера я прочитал рассказ о Шерлоке Холмсе."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини глагол и его прошедшую форму",
   "hint": "Это неправильные глаголы — их формы смотри в таблице памятки.",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "went",
       "why": "go → *went*."
      },
      {
       "l": "see",
       "r": "saw",
       "why": "see → *saw*."
      },
      {
       "l": "find",
       "r": "found",
       "why": "find → *found*."
      },
      {
       "l": "tell",
       "r": "told",
       "why": "tell → *told*."
      },
      {
       "l": "eat",
       "r": "ate",
       "why": "eat → *ate*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "come",
        "r": "came",
        "why": "come → *came*."
       },
       {
        "l": "take",
        "r": "took",
        "why": "take → *took*."
       },
       {
        "l": "give",
        "r": "gave",
        "why": "give → *gave*."
       },
       {
        "l": "make",
        "r": "made",
        "why": "make → *made*."
       },
       {
        "l": "run",
        "r": "ran",
        "why": "run → *ran*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Сказка — о прошлом. Правильный глагол + -ed, неправильный — особая форма.",
   "items": [
    {
     "q": "Once upon a time, a poor girl ___ in a small house.",
     "opts": [
      {
       "t": "lived",
       "ok": true,
       "why": "Сказка — о прошлом. *live* — правильный, на -e добавляем только -d: *lived*."
      },
      {
       "t": "lives",
       "why": "Это было в прошлом — нужна форма прошедшего времени: live → *lived*."
      },
      {
       "t": "liveed",
       "why": "*live* кончается на -e — добавляем только *-d*: lived."
      }
     ],
     "retry": {
      "q": "Long ago, a king ___ three beautiful daughters.",
      "opts": [
       {
        "t": "had",
        "ok": true,
        "why": "Это было давно — Past Simple. *have* — неправильный: *had*."
       },
       {
        "t": "haved",
        "why": "*have* — неправильный глагол: have → *had*. Окончание -ed к нему не добавляют."
       },
       {
        "t": "has",
        "why": "Это было в прошлом — нужна форма прошедшего времени: have → *had*."
       }
      ]
     }
    },
    {
     "q": "The fox ___ the cheese and ran away.",
     "opts": [
      {
       "t": "took",
       "ok": true,
       "why": "*take* — неправильный глагол: *took*."
      },
      {
       "t": "taked",
       "why": "*take* — неправильный глагол: take → *took*. Окончание -ed к нему не добавляют."
      },
      {
       "t": "takes",
       "why": "Рядом *ran* — значит, всё было в прошлом: take → *took*."
      }
     ],
     "retry": {
      "q": "The boy ___ a magic ring in the forest and put it on.",
      "opts": [
       {
        "t": "found",
        "ok": true,
        "why": "*find* — неправильный глагол: *found*."
       },
       {
        "t": "finded",
        "why": "*find* — неправильный глагол: find → *found*. Окончание -ed к нему не добавляют."
       },
       {
        "t": "finds",
        "why": "Рядом *put* в прошедшем — значит, всё было в прошлом: find → *found*."
       }
      ]
     }
    },
    {
     "q": "Late at night, the prince ___ at the castle door.",
     "opts": [
      {
       "t": "knocked",
       "ok": true,
       "why": "*knock* — правильный глагол: + -ed, *knocked*."
      },
      {
       "t": "knock",
       "why": "Это было в прошлом — нужна форма прошедшего времени: knock → *knocked*."
      },
      {
       "t": "knocks",
       "why": "Это было в прошлом — нужна форма прошедшего времени: knock → *knocked*."
      }
     ],
     "retry": {
      "q": "The little bear ___ the door and went into the house.",
      "opts": [
       {
        "t": "opened",
        "ok": true,
        "why": "*open* — правильный глагол: + -ed, *opened*."
       },
       {
        "t": "open",
        "why": "Рядом *went* — значит, всё было в прошлом: open → *opened*."
       },
       {
        "t": "opens",
        "why": "Рядом *went* — значит, всё было в прошлом: open → *opened*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правильный или неправильный?",
   "say": "Все слова — в Past Simple. Разложи их по столбикам.",
   "hint": "Кончается на -ed — правильный. Форма совсем другая (went, saw) — неправильный.",
   "items": [
    {
     "cols": [
      "Правильные (-ed)",
      "Неправильные"
     ],
     "why": "Правильные получают -ed (walked, opened, lived, decided). Неправильные меняются целиком (went, saw, found, ate).",
     "cards": [
      {
       "t": "walked",
       "c": 0,
       "why": "walk → *walked*: правильный глагол, + -ed."
      },
      {
       "t": "went",
       "c": 1,
       "why": "go → *went*: неправильный глагол, особая форма."
      },
      {
       "t": "opened",
       "c": 0,
       "why": "open → *opened*: правильный глагол, + -ed."
      },
      {
       "t": "saw",
       "c": 1,
       "why": "see → *saw*: неправильный глагол, особая форма."
      },
      {
       "t": "lived",
       "c": 0,
       "why": "live → *lived*: правильный глагол, + -ed."
      },
      {
       "t": "found",
       "c": 1,
       "why": "find → *found*: неправильный глагол, особая форма."
      },
      {
       "t": "decided",
       "c": 0,
       "why": "decide → *decided*: правильный глагол, + -ed."
      },
      {
       "t": "ate",
       "c": 1,
       "why": "eat → *ate*: неправильный глагол, особая форма."
      }
     ],
     "retry": {
      "cols": [
       "Правильные (-ed)",
       "Неправильные"
      ],
      "why": "Правильные получают -ed (shouted, arrived, climbed, wanted). Неправильные меняются целиком (came, took, gave, ran).",
      "cards": [
       {
        "t": "shouted",
        "c": 0,
        "why": "shout → *shouted*: правильный глагол, + -ed."
       },
       {
        "t": "came",
        "c": 1,
        "why": "come → *came*: неправильный глагол, особая форма."
       },
       {
        "t": "arrived",
        "c": 0,
        "why": "arrive → *arrived*: правильный глагол, + -ed."
       },
       {
        "t": "took",
        "c": 1,
        "why": "take → *took*: неправильный глагол, особая форма."
       },
       {
        "t": "climbed",
        "c": 0,
        "why": "climb → *climbed*: правильный глагол, + -ed."
       },
       {
        "t": "gave",
        "c": 1,
        "why": "give → *gave*: неправильный глагол, особая форма."
       },
       {
        "t": "wanted",
        "c": 0,
        "why": "want → *wanted*: правильный глагол, + -ed."
       },
       {
        "t": "ran",
        "c": 1,
        "why": "run → *ran*: неправильный глагол, особая форма."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple.",
   "hint": "Правильный — + -ed (на -e — только -d). Неправильный — форма из таблицы.",
   "items": [
    {
     "q": "Last night I ___ (read) a really scary ghost story.",
     "answers": [
      "read"
     ],
     "why": "*read* — неправильный глагол, форма пишется так же: read → *read*, но читается [red].",
     "wrong": [
      {
       "a": [
        "readed"
       ],
       "why": "*read* — неправильный: прошедшая форма пишется так же — *read*."
      },
      {
       "a": [
        "reads"
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: read → *read*."
      }
     ],
     "other": "Подсказка: у этого глагола прошедшая форма пишется так же.",
     "retry": {
      "q": "Yesterday Tom ___ (put) his book on the table and fell asleep.",
      "answers": [
       "put"
      ],
      "why": "*put* — неправильный глагол, форма не меняется: put → *put*.",
      "wrong": [
       {
        "a": [
         "putted",
         "puted"
        ],
        "why": "*put* — неправильный: прошедшая форма такая же — *put*."
       },
       {
        "a": [
         "puts"
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: put → *put*."
       }
      ],
      "other": "Подсказка: у этого глагола прошедшая форма такая же."
     }
    },
    {
     "q": "The old wizard ___ (live) in a tall tower.",
     "answers": [
      "lived"
     ],
     "why": "*live* — правильный, на -e добавляем только -d: *lived*.",
     "wrong": [
      {
       "a": [
        "liveed"
       ],
       "why": "*live* кончается на -e — добавляем только *-d*: lived."
      },
      {
       "a": [
        "lives",
        "live"
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: live → *lived*."
      }
     ],
     "other": "Правильный глагол: + -ed (на -e — только -d).",
     "retry": {
      "q": "The children ___ (decide) to follow the strange black cat.",
      "answers": [
       "decided"
      ],
      "why": "*decide* — правильный, на -e добавляем только -d: *decided*.",
      "wrong": [
       {
        "a": [
         "decideed"
        ],
        "why": "*decide* кончается на -e — добавляем только *-d*: decided."
       },
       {
        "a": [
         "decide",
         "decides"
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: decide → *decided*."
       }
      ],
      "other": "Правильный глагол: + -ed (на -e — только -d)."
     }
    },
    {
     "q": "Alice ___ (fall) down a rabbit hole.",
     "answers": [
      "fell"
     ],
     "why": "*fall* — неправильный глагол: *fell*.",
     "wrong": [
      {
       "a": [
        "falled"
       ],
       "why": "*fall* — неправильный глагол: fall → *fell*. Окончание -ed к нему не добавляют."
      },
      {
       "a": [
        "falls",
        "fall"
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: fall → *fell*."
      }
     ],
     "other": "Это неправильный глагол — посмотри таблицу.",
     "retry": {
      "q": "A big black bird ___ (fly) over the castle.",
      "answers": [
       "flew"
      ],
      "why": "*fly* — неправильный глагол: *flew*.",
      "wrong": [
       {
        "a": [
         "flyed",
         "flied"
        ],
        "why": "*fly* — неправильный глагол: fly → *flew*. Окончание -ed к нему не добавляют."
       },
       {
        "a": [
         "flies",
         "fly"
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: fly → *flew*."
       }
      ],
      "other": "Это неправильный глагол — посмотри таблицу."
     }
    },
    {
     "q": "My grandad ___ (learn) to read when he was four.",
     "answers": [
      "learnt",
      "learned"
     ],
     "why": "*learn* — бывает в двух формах, обе верны: *learnt* и *learned*.",
     "wrong": [
      {
       "a": [
        "learns",
        "learn"
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: learn → *learnt / learned*."
      }
     ],
     "other": "Здесь подходят две формы.",
     "retry": {
      "q": "Last night I ___ (dream) about a friendly dragon.",
      "answers": [
       "dreamt",
       "dreamed"
      ],
      "why": "*dream* — бывает в двух формах, обе верны: *dreamt* и *dreamed*.",
      "wrong": [
       {
        "a": [
         "dreams",
         "dream"
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: dream → *dreamt / dreamed*."
       }
      ],
      "other": "Здесь подходят две формы."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Бабушкина сказка",
   "hint": "Сказка — о прошлом: правильный глагол + -ed, неправильный — особая форма.",
   "items": [
    {
     "names": [
      "Lily",
      "Grandma"
     ],
     "scene": "Вечер. Лили просит бабушку рассказать сказку.",
     "lines": [
      {
       "who": 0,
       "t": "Grandma, tell me the story about the brave girl!"
      },
      {
       "who": 1,
       "t": "OK. Once upon a time, a girl ___ in a small village near a dark forest.",
       "opts": [
        {
         "t": "lived",
         "ok": true,
         "why": "Сказка — о прошлом: live → *lived*."
        },
        {
         "t": "lives",
         "why": "Это было в прошлом — нужна форма прошедшего времени: live → *lived*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What happened then?"
      },
      {
       "who": 1,
       "t": "One day she ___ into the forest to look for her lost goat.",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "*go* — неправильный: *went*."
        },
        {
         "t": "goed",
         "why": "*go* — неправильный глагол: go → *went*. Окончание -ed к нему не добавляют."
        }
       ]
      },
      {
       "who": 0,
       "t": "Alone? Wasn't she scared?"
      },
      {
       "who": 1,
       "t": "A little. Suddenly she ___ a big grey wolf!",
       "opts": [
        {
         "t": "saw",
         "ok": true,
         "why": "*see* — неправильный: *saw*."
        },
        {
         "t": "seed",
         "why": "*see* — неправильный глагол: see → *saw*. Окончание -ed к нему не добавляют."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no!"
      },
      {
       "who": 1,
       "t": "But the girl ___ at the wolf: \"Go away!\" And the wolf ran away.",
       "opts": [
        {
         "t": "shouted",
         "ok": true,
         "why": "*shout* — правильный: + -ed, *shouted*."
        },
        {
         "t": "shout",
         "why": "Это было в прошлом — нужна форма прошедшего времени: shout → *shouted*."
        }
       ]
      }
     ],
     "why": "В сказке все события — в Past Simple: lived, shouted (правильные), went, saw (неправильные).",
     "retry": {
      "names": [
       "Mia",
       "Dan"
      ],
      "scene": "Мия спрашивает Дэна, что он делал на выходных.",
      "lines": [
       {
        "who": 0,
        "t": "What did you do at the weekend, Dan?"
       },
       {
        "who": 1,
        "t": "I ___ a great book about Sherlock Holmes.",
        "opts": [
         {
          "t": "read",
          "ok": true,
          "why": "*read* — неправильный, форма пишется так же: *read* [red]."
         },
         {
          "t": "readed",
          "why": "*read* — неправильный глагол: read → *read*. Окончание -ed к нему не добавляют."
         }
        ]
       },
       {
        "who": 0,
        "t": "What's it about?"
       },
       {
        "who": 1,
        "t": "A rich man ___ a strange letter.",
        "opts": [
         {
          "t": "got",
          "ok": true,
          "why": "*get* — неправильный: *got*."
         },
         {
          "t": "getted",
          "why": "*get* — неправильный глагол: get → *got*. Окончание -ed к нему не добавляют."
         }
        ]
       },
       {
        "who": 0,
        "t": "And then?"
       },
       {
        "who": 1,
        "t": "He ___ Sherlock Holmes for help.",
        "opts": [
         {
          "t": "asked",
          "ok": true,
          "why": "*ask* — правильный: + -ed, *asked*."
         },
         {
          "t": "ask",
          "why": "Это было в прошлом — нужна форма прошедшего времени: ask → *asked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Did Holmes solve the mystery?"
       },
       {
        "who": 1,
        "t": "Of course! He ___ the answer in two days.",
        "opts": [
         {
          "t": "found",
          "ok": true,
          "why": "*find* — неправильный: *found*."
         },
         {
          "t": "finded",
          "why": "*find* — неправильный глагол: find → *found*. Окончание -ed к нему не добавляют."
         }
        ]
       }
      ],
      "why": "Дэн рассказывает о прошлом: asked (правильный), read, got, found (неправильные)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Неправильные глаголы в сказке",
   "hint": "Правильные кончаются на -ed — их не отмечай. Ищи особые формы.",
   "items": [
    {
     "task": "Нажми на все неправильные глаголы в Past Simple.",
     "text": "Once upon a time, a poor boy lived with his mother. One day he took their cow to the market. On the way he met a strange old man. The man gave him five magic beans. The boy ran home and showed the beans to his mother.",
     "ok": [
      14,
      24,
      31,
      38
     ],
     "notes": {
      "14": "took — от take: неправильный.",
      "24": "met — от meet: неправильный.",
      "31": "gave — от give: неправильный.",
      "38": "ran — от run: неправильный.",
      "7": "lived — от live: правильный, + -d.",
      "41": "showed — от show: правильный, + -ed."
     },
     "why": "Неправильные: took, met, gave, ran. Правильные: lived, showed.",
     "retry": {
      "task": "Нажми на все неправильные глаголы в Past Simple.",
      "text": "Once upon a time, three little pigs left home. The first pig built a house of straw. One day a wolf came and knocked at the door. The pig opened a window and shouted: \"Go away!\" The wolf blew the house down.",
      "ok": [
       7,
       12,
       21,
       38
      ],
      "notes": {
       "7": "left — от leave: неправильный.",
       "12": "built — от build: неправильный.",
       "21": "came — от come: неправильный.",
       "38": "blew — от blow: неправильный.",
       "23": "knocked — от knock: правильный, + -ed.",
       "29": "opened — от open: правильный, + -ed.",
       "33": "shouted — от shout: правильный, + -ed.",
       "34": "Go away! — это приказ «Уходи!», а не прошедшее время."
      },
      "why": "Неправильные: left, built, came, blew. Правильные: knocked, opened, shouted."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Выбери правильную прошедшую форму. Неправильная форма с -ed — лишняя.",
   "items": [
    {
     "ru": "Однажды мальчик нашёл волшебную лампу.",
     "words": [
      "one",
      "day",
      "a",
      "boy",
      "found",
      "a",
      "magic",
      "lamp"
     ],
     "extra": [
      "finded"
     ],
     "answer": "One day a boy found a magic lamp.",
     "why": "*find* — неправильный: *found*.",
     "extraWhy": {
      "finded": "*find* — неправильный глагол: find → *found*. Окончание -ed к нему не добавляют."
     },
     "other": "Порядок: кто + глагол в Past Simple + остальное.",
     "alt": [
      "A boy found a magic lamp one day."
     ],
     "retry": {
      "ru": "Принцесса открыла старую коробку.",
      "words": [
       "the",
       "princess",
       "opened",
       "an",
       "old",
       "box"
      ],
      "extra": [
       "open"
      ],
      "answer": "The princess opened an old box.",
      "why": "*open* — правильный: + -ed, *opened*.",
      "extraWhy": {
       "open": "Это было в прошлом — нужна форма прошедшего времени: open → *opened*."
      },
      "other": "Порядок: кто + глагол в Past Simple + остальное."
     }
    },
    {
     "ru": "Вчера мы смотрели фильм о драконах.",
     "words": [
      "yesterday",
      "we",
      "watched",
      "a",
      "film",
      "about",
      "dragons"
     ],
     "extra": [
      "watch"
     ],
     "answer": "Yesterday we watched a film about dragons.",
     "why": "*watch* — правильный: + -ed, *watched*.",
     "extraWhy": {
      "watch": "Это было в прошлом — нужна форма прошедшего времени: watch → *watched*."
     },
     "other": "Порядок: кто + глагол в Past Simple + остальное.",
     "alt": [
      "We watched a film about dragons yesterday."
     ],
     "retry": {
      "ru": "Ведьма улетела на своей метле.",
      "words": [
       "the",
       "witch",
       "flew",
       "away",
       "on",
       "her",
       "broom"
      ],
      "extra": [
       "flied"
      ],
      "answer": "The witch flew away on her broom.",
      "why": "*fly* — неправильный: *flew*.",
      "extraWhy": {
       "flied": "*fly* — неправильный глагол: fly → *flew*. Окончание -ed к нему не добавляют."
      },
      "other": "Порядок: кто + глагол в Past Simple + остальное."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи о прошлом",
   "say": "Перепиши предложение в Past Simple с новым словом-подсказкой.",
   "hint": "Правильный глагол + -ed, неправильный — форма из таблицы. Окончание -s убираем.",
   "items": [
    {
     "src": "Every day the king walks in his garden.",
     "task": "Замени every day на yesterday.",
     "answers": [
      "Yesterday the king walked in his garden.",
      "The king walked in his garden yesterday."
     ],
     "why": "*walk* — правильный: + -ed, *walked*.",
     "wrong": [
      {
       "a": [
        "Yesterday the king walks in his garden.",
        "The king walks in his garden yesterday."
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: walk → *walked*."
      },
      {
       "a": [
        "Yesterday the king walkeds in his garden."
       ],
       "why": "В Past Simple окончание -s не нужно: *walked*."
      }
     ],
     "other": "Начни так: Yesterday the king …",
     "retry": {
      "src": "Every evening Grandpa tells us a story.",
      "task": "Замени every evening на yesterday.",
      "answers": [
       "Yesterday Grandpa told us a story.",
       "Grandpa told us a story yesterday."
      ],
      "why": "*tell* — неправильный: *told*.",
      "wrong": [
       {
        "a": [
         "Yesterday Grandpa telled us a story.",
         "Grandpa telled us a story yesterday."
        ],
        "why": "*tell* — неправильный глагол: tell → *told*. Окончание -ed к нему не добавляют."
       },
       {
        "a": [
         "Yesterday Grandpa tells us a story.",
         "Grandpa tells us a story yesterday."
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: tell → *told*."
       }
      ],
      "other": "Начни так: Yesterday Grandpa …"
     }
    },
    {
     "src": "The witch makes a magic potion.",
     "task": "Начни: Last night …",
     "answers": [
      "Last night the witch made a magic potion."
     ],
     "why": "*make* — неправильный: *made*.",
     "wrong": [
      {
       "a": [
        "Last night the witch maked a magic potion."
       ],
       "why": "*make* — неправильный глагол: make → *made*. Окончание -ed к нему не добавляют."
      },
      {
       "a": [
        "Last night the witch makes a magic potion."
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: make → *made*."
      }
     ],
     "other": "Начни так: Last night the witch …",
     "retry": {
      "src": "The dog barks at the ghost.",
      "task": "Начни: Last night …",
      "answers": [
       "Last night the dog barked at the ghost."
      ],
      "why": "*bark* — правильный: + -ed, *barked*.",
      "wrong": [
       {
        "a": [
         "Last night the dog barks at the ghost."
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: bark → *barked*."
       },
       {
        "a": [
         "Last night the dog barkeds at the ghost."
        ],
        "why": "В Past Simple окончание -s не нужно: *barked*."
       }
      ],
      "other": "Начни так: Last night the dog …"
     }
    },
    {
     "src": "The children see a ghost in the castle.",
     "task": "Начни: Last week …",
     "answers": [
      "Last week the children saw a ghost in the castle."
     ],
     "why": "*see* — неправильный: *saw*.",
     "wrong": [
      {
       "a": [
        "Last week the children seed a ghost in the castle.",
        "Last week the children seeed a ghost in the castle."
       ],
       "why": "*see* — неправильный глагол: see → *saw*. Окончание -ed к нему не добавляют."
      },
      {
       "a": [
        "Last week the children see a ghost in the castle."
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: see → *saw*."
      }
     ],
     "other": "Начни так: Last week the children …",
     "retry": {
      "src": "Tom eats all the magic apples.",
      "task": "Начни: Yesterday …",
      "answers": [
       "Yesterday Tom ate all the magic apples."
      ],
      "why": "*eat* — неправильный: *ate*.",
      "wrong": [
       {
        "a": [
         "Yesterday Tom eated all the magic apples."
        ],
        "why": "*eat* — неправильный глагол: eat → *ate*. Окончание -ed к нему не добавляют."
       },
       {
        "a": [
         "Yesterday Tom eats all the magic apples."
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: eat → *ate*."
       }
      ],
      "other": "Начни так: Yesterday Tom …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь глагол: правильный — с -ed, неправильный — особая форма, а не -ed.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The prince rode to the castle.",
       "ok": true,
       "why": "*ride* — неправильный: rode. Всё верно.",
       "brief": "ride → rode."
      },
      {
       "s": "Cinderella losed her shoe.",
       "ok": false,
       "why": "*lose* — неправильный: *lost*. Правильно: Cinderella *lost* her shoe.",
       "brief": "lose → lost."
      },
      {
       "s": "The girl walked through the forest.",
       "ok": true,
       "why": "*walk* — правильный: walked. Всё верно.",
       "brief": "walk → walked."
      },
      {
       "s": "Yesterday I see a strange film.",
       "ok": false,
       "why": "Yesterday — это прошлое. Правильно: Yesterday I *saw* a strange film.",
       "brief": "see → saw."
      },
      {
       "s": "The giant decideed to sleep.",
       "ok": false,
       "why": "*decide* кончается на -e — только -d. Правильно: The giant *decided* to sleep.",
       "brief": "decide → decided."
      }
     ],
     "why": "Правильные: walked, decided (на -e — только -d). Неправильные: rode, lost, saw.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "The cat catched a mouse.",
        "ok": false,
        "why": "*catch* — неправильный: *caught*. Правильно: The cat *caught* a mouse.",
        "brief": "catch → caught."
       },
       {
        "s": "Robin Hood helped poor people.",
        "ok": true,
        "why": "*help* — правильный: helped. Всё верно.",
        "brief": "help → helped."
       },
       {
        "s": "Last summer we go to the seaside.",
        "ok": false,
        "why": "Last summer — это прошлое. Правильно: Last summer we *went* to the seaside.",
        "brief": "go → went."
       },
       {
        "s": "The witch laughed loudly.",
        "ok": true,
        "why": "*laugh* — правильный: laughed. Всё верно.",
        "brief": "laugh → laughed."
       },
       {
        "s": "The old man gived the boy a coin.",
        "ok": false,
        "why": "*give* — неправильный: *gave*. Правильно: The old man *gave* the boy a coin.",
        "brief": "give → gave."
       }
      ],
      "why": "Правильные: helped, laughed. Неправильные: caught, went, gave."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Это было в прошлом? Правильный глагол + -ed, неправильный — особая форма.",
   "items": [
    {
     "s": "Once upon a time a dragon lives in a cave.",
     "bad": 6,
     "fix": [
      "lived"
     ],
     "why": "*Once upon a time* — это давнее прошлое: *lived*.",
     "wrong": [
      {
       "a": [
        "live"
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: live → *lived*."
      },
      {
       "a": [
        "liveed"
       ],
       "why": "На -e добавляем только *-d*: lived."
      }
     ],
     "pick": {
      "0": "*Once upon a time* — «жил-был», это верно. Ошибка — в глаголе."
     },
     "retry": {
      "s": "Long ago a giant lives on the top of a mountain.",
      "bad": 4,
      "fix": [
       "lived"
      ],
      "why": "*Long ago* — давно, в прошлом: *lived*.",
      "wrong": [
       {
        "a": [
         "live"
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: live → *lived*."
       },
       {
        "a": [
         "liveed"
        ],
        "why": "На -e добавляем только *-d*: lived."
       }
      ],
      "pick": {
       "0": "*Long ago* — «давным-давно», это верно. Ошибка — в глаголе."
      }
     }
    },
    {
     "s": "The princess goed to the ball.",
     "bad": 2,
     "fix": [
      "went"
     ],
     "why": "*go* — неправильный глагол: go → *went*. Окончание -ed к нему не добавляют.",
     "wrong": [
      {
       "a": [
        "go",
        "goes"
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: go → *went*."
      }
     ],
     "retry": {
      "s": "The boy runned home as fast as he could.",
      "bad": 2,
      "fix": [
       "ran"
      ],
      "why": "*run* — неправильный глагол: run → *ran*. Окончание -ed к нему не добавляют.",
      "wrong": [
       {
        "a": [
         "run",
         "runs"
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: run → *ran*."
       }
      ],
      "pick": {
       "8": "*could* — прошедшая форма от can, она верна."
      }
     }
    },
    {
     "s": "The wolf eated all the cakes.",
     "bad": 2,
     "fix": [
      "ate"
     ],
     "why": "*eat* — неправильный глагол: eat → *ate*. Окончание -ed к нему не добавляют.",
     "wrong": [
      {
       "a": [
        "eat",
        "eats"
       ],
       "why": "Это было в прошлом — нужна форма прошедшего времени: eat → *ate*."
      }
     ],
     "retry": {
      "s": "The girl writed a letter to the king.",
      "bad": 2,
      "fix": [
       "wrote"
      ],
      "why": "*write* — неправильный глагол: write → *wrote*. Окончание -ed к нему не добавляют.",
      "wrong": [
       {
        "a": [
         "write",
         "writes"
        ],
        "why": "Это было в прошлом — нужна форма прошедшего времени: write → *wrote*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Правильные глаголы кончаются на -ed, неправильные — нет.",
   "items": [
    {
     "q": "Четыре глагола — правильные, один — неправильный. Найди его.",
     "cards": [
      {
       "t": "jumped",
       "why": "jump → jumped: правильный."
      },
      {
       "t": "played",
       "why": "play → played: правильный."
      },
      {
       "t": "took",
       "ok": true,
       "why": "*took* — от take: неправильный. Остальные — правильные, с -ed."
      },
      {
       "t": "wanted",
       "why": "want → wanted: правильный."
      },
      {
       "t": "laughed",
       "why": "laugh → laughed: правильный."
      }
     ],
     "why": "jumped, played, wanted, laughed — правильные; took — неправильный.",
     "retry": {
      "q": "Четыре глагола — неправильные, один — правильный. Найди его.",
      "cards": [
       {
        "t": "went",
        "why": "go → went: неправильный."
       },
       {
        "t": "saw",
        "why": "see → saw: неправильный."
       },
       {
        "t": "came",
        "why": "come → came: неправильный."
       },
       {
        "t": "opened",
        "ok": true,
        "why": "*opened* — от open: правильный, с -ed. Остальные — неправильные."
       },
       {
        "t": "found",
        "why": "find → found: неправильный."
       }
      ],
      "why": "went, saw, came, found — неправильные; opened — правильный."
     }
    }
   ]
  }
 ]
};
