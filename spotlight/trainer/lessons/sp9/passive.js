/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-passive",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Passive Voice",
 "title": "Passive Voice: is made, was built (by / with)",
 "memo": {
  "rule": "Пассив — когда главное не *кто* делает, а *что происходит* с предметом: «мост построили», «улицы убирают». Форма: *be + 3-я форма глагола*.",
  "tables": [
   {
    "title": "be + V3",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Сейчас, регулярно\n{b:am / is / are} + {g:V3}",
      "The streets {b:are} {g:cleaned} every morning.\nУлицы убирают каждое утро."
     ],
     [
      "Прошлое\n{b:was / were} + {g:V3}",
      "The bridge {b:was} {g:built} in 1890.\nМост построили в 1890 году."
     ],
     [
      "{r:Нет}",
      "The bins {r:weren't} {g:emptied} last week.\nНа прошлой неделе мусор не вывезли."
     ],
     [
      "{p:Вопрос}",
      "{p:Was} the library {g:built} last year?\nБиблиотеку построили в прошлом году?"
     ]
    ]
   },
   {
    "title": "Как переделать (кто делает → by)",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Кто делает",
      "Volunteers {b:clean} the park.\nВолонтёры убирают парк."
     ],
     [
      "Пассив",
      "The park {b:is} {g:cleaned} {o:by} volunteers.\nПарк убирают волонтёры."
     ]
    ]
   },
   {
    "title": "by или with?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{o:by} — кто",
      "The mural was painted {o:by} local children.\nРоспись сделали местные дети."
     ],
     [
      "{p:with} — чем",
      "The mural was painted {p:with} spray paint.\nРоспись сделали баллончиком с краской."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The bridge built in 1890.",
    "good": "The bridge was built in 1890.",
    "why": "Без *be* пассива нет: was built."
   },
   {
    "bad": "The letter was wrote by Tom.",
    "good": "The letter was written by Tom.",
    "why": "Нужна 3-я форма: written."
   },
   {
    "bad": "The soup was made by fresh vegetables.",
    "good": "The soup was made with fresh vegetables.",
    "why": "Из чего, чем — *with*; by — кто."
   }
  ],
  "remember": "Предмет — в начало, *be* — в том же времени, что был глагол (clean → is cleaned, cleaned → was cleaned), тот, кто делает, — после *by*.",
  "note": "is / are — один предмет или много: The bridge is…, The streets are… То же в прошлом: was / were.",
  "examples": [
   {
    "en": "Our town hall was built in 1905.",
    "ru": "Нашу ратушу построили в 1905 году."
   },
   {
    "en": "Rubbish is collected every Tuesday.",
    "ru": "Мусор вывозят каждый вторник."
   },
   {
    "en": "The new library was opened by the mayor.",
    "ru": "Новую библиотеку открыл мэр."
   },
   {
    "en": "The posters were made with recycled paper.",
    "ru": "Плакаты сделали из переработанной бумаги."
   },
   {
    "en": "Are the bins emptied on Mondays?",
    "ru": "Мусорные баки опустошают по понедельникам?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "be + V3. Прошлое — was / were, сейчас и регулярно — is / are. Кто — by, чем — with.",
   "items": [
    {
     "q": "The Eiffel Tower ___ in 1889.",
     "opts": [
      {
       "t": "was built",
       "ok": true,
       "why": "Башню построили (её строили люди) в прошлом: *was built*."
      },
      {
       "t": "built",
       "why": "Без was получается, что башня сама что-то построила. Нужно *was built*."
      },
      {
       "t": "is built",
       "why": "1889 — прошлое: *was built*."
      }
     ],
     "retry": {
      "q": "The Statue of Liberty ___ to the USA by France.",
      "opts": [
       {
        "t": "was given",
        "ok": true,
        "why": "Статую подарили в прошлом: *was given*."
       },
       {
        "t": "gave",
        "why": "Без was получается, что статуя сама что-то подарила. Нужно *was given*."
       },
       {
        "t": "is given",
        "why": "Это было в прошлом: *was given*."
       }
      ]
     }
    },
    {
     "q": "Our school newspaper ___ by students every month.",
     "opts": [
      {
       "t": "is written",
       "ok": true,
       "why": "Регулярно (every month): *is written*."
      },
      {
       "t": "writes",
       "why": "Газета сама не пишет — её пишут: *is written*."
      },
      {
       "t": "was written",
       "why": "every month — так бывает регулярно сейчас: *is written*."
      }
     ],
     "retry": {
      "q": "In our town, the streets ___ every morning.",
      "opts": [
       {
        "t": "are cleaned",
        "ok": true,
        "why": "Регулярно, streets — много: *are cleaned*."
       },
       {
        "t": "clean",
        "why": "Улицы сами не убирают — их убирают: *are cleaned*."
       },
       {
        "t": "is cleaned",
        "why": "streets — много: *are*, а не is."
       }
      ]
     }
    },
    {
     "q": "The hole in the wall was made ___ a hammer.",
     "opts": [
      {
       "t": "with",
       "ok": true,
       "why": "Молоток — инструмент, «чем»: *with* a hammer."
      },
      {
       "t": "by",
       "why": "*by* — кто сделал (человек). Чем сделали — *with*."
      }
     ],
     "retry": {
      "q": "The posters were painted ___ a big brush.",
      "opts": [
       {
        "t": "with",
        "ok": true,
        "why": "Кисть — инструмент, «чем»: *with* a big brush."
       },
       {
        "t": "by",
        "why": "*by* — кто сделал (человек). Чем сделали — *with*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь в пассив",
   "say": "Впиши глагол из скобок в пассиве.",
   "hint": "be + V3. Регулярно — is / are; прошлое — was / were; «нет» — isn't / wasn't / weren't.",
   "items": [
    {
     "q": "The town festival ___ (hold) every July.",
     "answers": [
      "is held"
     ],
     "why": "Регулярно (every July): is + V3 — *is held*.",
     "wrong": [
      {
       "a": [
        "holds"
       ],
       "why": "Фестиваль сам ничего не проводит — его проводят: *is held*."
      },
      {
       "a": [
        "is hold"
       ],
       "why": "hold — неправильный глагол: hold – held – *held*."
      },
      {
       "a": [
        "was held"
       ],
       "why": "every July — регулярно сейчас: *is held*."
      }
     ],
     "other": "Регулярно — is / are + V3.",
     "retry": {
      "q": "The rubbish bins ___ (empty) every Tuesday.",
      "answers": [
       "are emptied"
      ],
      "why": "Регулярно (every Tuesday), bins — много: *are emptied*.",
      "wrong": [
       {
        "a": [
         "empty"
        ],
        "why": "Баки сами ничего не опустошают — их опустошают: *are emptied*."
       },
       {
        "a": [
         "is emptied"
        ],
        "why": "bins — много: *are*."
       },
       {
        "a": [
         "were emptied"
        ],
        "why": "every Tuesday — регулярно сейчас: *are emptied*."
       }
      ],
      "other": "Регулярно — is / are + V3."
     }
    },
    {
     "q": "The old cinema ___ (knock down) in 2015.",
     "answers": [
      "was knocked down"
     ],
     "why": "Прошлое (in 2015): was + V3 — *was knocked down*.",
     "wrong": [
      {
       "a": [
        "knocked down"
       ],
       "why": "Кинотеатр сам ничего не сносил — его снесли: *was knocked down*."
      },
      {
       "a": [
        "is knocked down"
       ],
       "why": "in 2015 — прошлое: *was*."
      }
     ],
     "other": "Прошлое — was / were + V3.",
     "retry": {
      "q": "These houses ___ (build) in the 19th century.",
      "answers": [
       "were built"
      ],
      "why": "Прошлое, houses — много: *were built*.",
      "wrong": [
       {
        "a": [
         "was built"
        ],
        "why": "houses — много: *were*."
       },
       {
        "a": [
         "built"
        ],
        "why": "Дома сами не строили — их построили: *were built*."
       },
       {
        "a": [
         "were build"
        ],
        "why": "build — неправильный глагол: 3-я форма *built*."
       }
      ],
      "other": "Прошлое — was / were + V3."
     }
    },
    {
     "q": "The rubbish ___ (not / collect) last week, and the street smelled terrible.",
     "answers": [
      "wasn't collected",
      "was not collected"
     ],
     "why": "Прошлое + «нет»: *wasn't collected*.",
     "wrong": [
      {
       "a": [
        "didn't collect"
       ],
       "why": "Мусор сам ничего не собирал — его не вывезли: *wasn't collected*."
      },
      {
       "a": [
        "weren't collected",
        "were not collected"
       ],
       "why": "rubbish — одно: *wasn't*."
      }
     ],
     "other": "Прошлое, «нет» — wasn't / weren't + V3.",
     "retry": {
      "q": "The broken street lights ___ (not / repair) last month.",
      "answers": [
       "weren't repaired",
       "were not repaired"
      ],
      "why": "Прошлое + «нет», lights — много: *weren't repaired*.",
      "wrong": [
       {
        "a": [
         "didn't repair"
        ],
        "why": "Фонари сами ничего не чинили — их не починили: *weren't repaired*."
       },
       {
        "a": [
         "wasn't repaired",
         "was not repaired"
        ],
        "why": "lights — много: *weren't*."
       }
      ],
      "other": "Прошлое, «нет» — wasn't / weren't + V3."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Переделай в пассив",
   "say": "Соедини предложение с его пассивным вариантом.",
   "hint": "Предмет — в начало, be в том же времени, кто делает — после by.",
   "items": [
    {
     "pairs": [
      {
       "l": "Local artists painted the mural.",
       "r": "The mural was painted by local artists.",
       "why": "painted (прошлое) → *was painted*."
      },
      {
       "l": "Volunteers clean the beach every weekend.",
       "r": "The beach is cleaned by volunteers every weekend.",
       "why": "clean (регулярно) → *is cleaned*."
      },
      {
       "l": "The mayor opened the new park.",
       "r": "The new park was opened by the mayor.",
       "why": "opened (прошлое) → *was opened*."
      },
      {
       "l": "Students run the school café.",
       "r": "The school café is run by students.",
       "why": "run (сейчас) → *is run*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "A famous architect designed the library.",
        "r": "The library was designed by a famous architect.",
        "why": "designed (прошлое) → *was designed*."
       },
       {
        "l": "The postman delivers our letters.",
        "r": "Our letters are delivered by the postman.",
        "why": "delivers (регулярно), letters — много → *are delivered*."
       },
       {
        "l": "Firefighters rescued the cat.",
        "r": "The cat was rescued by firefighters.",
        "why": "rescued (прошлое) → *was rescued*."
       },
       {
        "l": "Children planted these trees.",
        "r": "These trees were planted by children.",
        "why": "planted (прошлое), trees — много → *were planted*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Перепиши предложение по заданию.",
   "hint": "Предмет — в начало; be в том же времени (built → was built, decorate → is decorated); кто — после by. Вопрос: Was / Is + предмет + V3?",
   "items": [
    {
     "src": "A local company built the new sports centre.",
     "task": "Переделай в пассив. Начни с *The new sports centre…*",
     "answers": [
      "The new sports centre was built by a local company."
     ],
     "why": "built — прошлое: *was built* + by a local company.",
     "wrong": [
      {
       "a": [
        "The new sports centre built by a local company."
       ],
       "why": "Без was пассива нет: was built."
      },
      {
       "a": [
        "The new sports centre is built by a local company."
       ],
       "why": "built — прошлое: *was*, а не is."
      },
      {
       "a": [
        "The new sports centre was build by a local company."
       ],
       "why": "Нужна 3-я форма: built."
      }
     ],
     "other": "Схема: The new sports centre + was built + by a local company.",
     "retry": {
      "src": "Students decorate the school hall every December.",
      "task": "Переделай в пассив. Начни с *The school hall…*",
      "answers": [
       "The school hall is decorated by students every December."
      ],
      "why": "decorate — регулярно, сейчас: *is decorated* + by students.",
      "wrong": [
       {
        "a": [
         "The school hall decorated by students every December."
        ],
        "why": "Без is пассива нет: is decorated."
       },
       {
        "a": [
         "The school hall was decorated by students every December."
        ],
        "why": "decorate — настоящее: *is*, а не was."
       }
      ],
      "other": "Схема: The school hall + is decorated + by students + every December."
     }
    },
    {
     "src": "The town hall was built in 1905.",
     "task": "Задай вопрос: *Was…?*",
     "answers": [
      "Was the town hall built in 1905?"
     ],
     "why": "Вопрос: Was + предмет + V3?",
     "wrong": [
      {
       "a": [
        "Did the town hall build in 1905?"
       ],
       "why": "В пассиве вопрос с was, а не did: Was the town hall built?"
      },
      {
       "a": [
        "Was the town hall build in 1905?"
       ],
       "why": "Нужна 3-я форма: built."
      }
     ],
     "other": "Схема: Was + the town hall + built + in 1905?",
     "retry": {
      "src": "The streets are cleaned every day.",
      "task": "Задай вопрос: *Are…?*",
      "answers": [
       "Are the streets cleaned every day?"
      ],
      "why": "Вопрос: Are + предмет + V3?",
      "wrong": [
       {
        "a": [
         "Do the streets clean every day?"
        ],
        "why": "В пассиве вопрос с are, а не do: Are the streets cleaned?"
       },
       {
        "a": [
         "Is the streets cleaned every day?"
        ],
        "why": "streets — много: *Are*."
       }
      ],
      "other": "Схема: Are + the streets + cleaned + every day?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Экскурсия по городу",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "be + V3; кто — by, чем — with.",
   "items": [
    {
     "names": [
      "Mrs Hall",
      "Leo"
     ],
     "scene": "Миссис Холл проводит для Лео экскурсию по городу.",
     "lines": [
      {
       "who": 0,
       "t": "This is the old bridge. It ___ in 1890.",
       "opts": [
        {
         "t": "was built",
         "ok": true,
         "why": "Прошлое: *was built*."
        },
        {
         "t": "built",
         "why": "Мост сам ничего не строил — его построили: *was built*."
        },
        {
         "t": "is built",
         "why": "1890 — прошлое: *was built*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It's beautiful! And what's that building?"
      },
      {
       "who": 0,
       "t": "That's the town museum. It ___ by thousands of tourists every year.",
       "opts": [
        {
         "t": "is visited",
         "ok": true,
         "why": "Регулярно (every year): *is visited*."
        },
        {
         "t": "visits",
         "why": "Музей сам никого не посещает — его посещают: *is visited*."
        },
        {
         "t": "was visited",
         "why": "every year — регулярно сейчас: *is visited*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look at that statue! Who made it?"
      },
      {
       "who": 0,
       "t": "It was carved ___ a famous local artist.",
       "opts": [
        {
         "t": "by",
         "ok": true,
         "why": "Художник — человек, «кто»: *by*."
        },
        {
         "t": "with",
         "why": "*with* — чем (инструмент). Художник — кто: *by*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the colours on the wall behind it?"
      },
      {
       "who": 0,
       "t": "They were added ___ spray paint.",
       "opts": [
        {
         "t": "with",
         "ok": true,
         "why": "Краска — «чем»: *with*."
        },
        {
         "t": "by",
         "why": "*by* — кто. Краска — чем: *with*."
        }
       ]
      }
     ],
     "why": "was / is + V3; by — кто, with — чем.",
     "retry": {
      "names": [
       "Mia",
       "Mr Ford"
      ],
      "scene": "Мия спрашивает библиотекаря мистера Форда о новой библиотеке.",
      "lines": [
       {
        "who": 0,
        "t": "Is this library new?"
       },
       {
        "who": 1,
        "t": "Yes, it ___ last year.",
        "opts": [
         {
          "t": "was built",
          "ok": true,
          "why": "Прошлое: *was built*."
         },
         {
          "t": "built",
          "why": "Библиотека сама ничего не строила — её построили: *was built*."
         },
         {
          "t": "is built",
          "why": "last year — прошлое: *was built*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Who opened it?"
       },
       {
        "who": 1,
        "t": "It was opened ___ the mayor.",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "Мэр — человек, «кто»: *by*."
         },
         {
          "t": "with",
          "why": "*with* — чем. Мэр — кто: *by*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And who looks after it now?"
       },
       {
        "who": 1,
        "t": "It ___ by volunteers.",
        "opts": [
         {
          "t": "is run",
          "ok": true,
          "why": "Сейчас: *is run* by volunteers."
         },
         {
          "t": "runs",
          "why": "Библиотека сама ничего не ведёт — её ведут: *is run*."
         },
         {
          "t": "was run",
          "why": "now — сейчас: *is run*."
         }
        ]
       },
       {
        "who": 0,
        "t": "The walls look amazing!"
       },
       {
        "who": 1,
        "t": "They were painted ___ recycled paint.",
        "opts": [
         {
          "t": "with",
          "ok": true,
          "why": "Краска — «чем»: *with*."
         },
         {
          "t": "by",
          "why": "*by* — кто. Краска — чем: *with*."
         }
        ]
       }
      ],
      "why": "was / is + V3; by — кто, with — чем."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди пассив",
   "hint": "Пассив — am / is / are / was / were + 3-я форма. Если после be стоит описание (old, happy), это не пассив.",
   "items": [
    {
     "task": "Нажми на глаголы в пассиве (3-я форма после am / is / are / was / were).",
     "text": "Our town is very old. The church was built in 1450, and the market square was designed by an Italian architect. Today the historic houses are visited by many tourists. Local people love their town.",
     "ok": [
      8,
      16,
      26
     ],
     "notes": {
      "4": "*is very old* — is + описание (какой?). Это не пассив.",
      "32": "*love* — обычный глагол: люди любят сами."
     },
     "why": "was *built*, was *designed*, are *visited* — пассив. is old — просто описание.",
     "retry": {
      "task": "Нажми на глаголы в пассиве (3-я форма после am / is / are / was / were).",
      "text": "The festival is held every summer. Last year it was opened by a famous singer. The stage was decorated with flowers. Everyone was happy.",
      "ok": [
       3,
       10,
       18
      ],
      "notes": {
       "23": "*was happy* — was + описание (какой?). Это не пассив."
      },
      "why": "is *held*, was *opened*, was *decorated* — пассив. was happy — просто описание."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После be — 3-я форма (built, written). Чем — with, кто — by.",
   "items": [
    {
     "s": "The castle was build in the 12th century.",
     "bad": 3,
     "fix": [
      "built"
     ],
     "why": "was + *V3*: build – built – built.",
     "wrong": [
      {
       "a": [
        "builded"
       ],
       "why": "build — неправильный глагол: 3-я форма *built*."
      }
     ],
     "pick": {
      "2": "*was* на месте: прошлое. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "This song was wrote by a local band.",
      "bad": 3,
      "fix": [
       "written"
      ],
      "why": "was + *V3*: write – wrote – written.",
      "wrong": [
       {
        "a": [
         "writed"
        ],
        "why": "write — неправильный глагол: 3-я форма *written*."
       }
      ],
      "pick": {
       "2": "*was* на месте: прошлое. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "The cake was decorated by chocolate.",
     "bad": 4,
     "fix": [
      "with"
     ],
     "why": "Шоколад — «чем»: *with* chocolate.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "Чем украсили — *with* chocolate."
      }
     ],
     "pick": {
      "3": "*decorated* на месте. Ошибка в маленьком слове перед chocolate."
     },
     "retry": {
      "s": "The wall was painted by a roller.",
      "bad": 4,
      "fix": [
       "with"
      ],
      "why": "Валик — инструмент, «чем»: *with* a roller.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "Чем покрасили — *with* a roller."
       }
      ],
      "pick": {
       "3": "*painted* на месте. Ошибка в маленьком слове перед a roller."
      }
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "by или with?",
   "say": "Что нужно на месте пропуска? Разложи по столбикам.",
   "hint": "*by* — кто сделал (человек, люди). *with* — чем сделали (инструмент, материал).",
   "items": [
    {
     "cols": [
      "by (кто)",
      "with (чем)"
     ],
     "why": "by — человек, который сделал; with — инструмент или материал.",
     "cards": [
      {
       "t": "The play was written … a local teacher.",
       "c": 0,
       "why": "Учитель — кто: *by*."
      },
      {
       "t": "The salad was made … fresh tomatoes.",
       "c": 1,
       "why": "Помидоры — из чего: *with*."
      },
      {
       "t": "The park was designed … a famous gardener.",
       "c": 0,
       "why": "Садовник — кто: *by*."
      },
      {
       "t": "The door was opened … a key.",
       "c": 1,
       "why": "Ключ — чем: *with*."
      },
      {
       "t": "The bridge was painted … volunteers.",
       "c": 0,
       "why": "Волонтёры — кто: *by*."
      },
      {
       "t": "The streets were decorated … flags.",
       "c": 1,
       "why": "Флаги — чем: *with*."
      }
     ],
     "retry": {
      "cols": [
       "by (кто)",
       "with (чем)"
      ],
      "why": "by — человек, который сделал; with — инструмент или материал.",
      "cards": [
       {
        "t": "The new road was built … a big company.",
        "c": 0,
        "why": "Компания — кто: *by*."
       },
       {
        "t": "The letter was written … a pencil.",
        "c": 1,
        "why": "Карандаш — чем: *with*."
       },
       {
        "t": "The prize was given … the mayor.",
        "c": 0,
        "why": "Мэр — кто: *by*."
       },
       {
        "t": "The box was tied … a ribbon.",
        "c": 1,
        "why": "Лента — чем: *with*."
       },
       {
        "t": "The photos were taken … my cousin.",
        "c": 0,
        "why": "Двоюродный брат — кто: *by*."
       },
       {
        "t": "The table was covered … a white cloth.",
        "c": 1,
        "why": "Скатерть — чем: *with*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "be + V3; прошлое — was / were; кто — by, чем — with.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The bridge was built in 1890.",
       "ok": true,
       "why": "Всё верно: was + V3.",
       "brief": "was + V3."
      },
      {
       "s": "The museum visited by many people.",
       "ok": false,
       "why": "Без be пассива нет: The museum *is visited* by many people.",
       "brief": "is visited."
      },
      {
       "s": "The pizza was cut with a knife.",
       "ok": true,
       "why": "Всё верно: нож — чем, *with*.",
       "brief": "with — чем."
      },
      {
       "s": "This book was writed by my uncle.",
       "ok": false,
       "why": "write — неправильный глагол: was *written*.",
       "brief": "was written."
      },
      {
       "s": "Are the bins emptied every week?",
       "ok": true,
       "why": "Всё верно: Are + предмет + V3?",
       "brief": "Are … emptied?"
      }
     ],
     "why": "be + V3; прошлое — was / were; кто — by, чем — with.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Rubbish is collected on Fridays.",
        "ok": true,
        "why": "Всё верно: is + V3.",
        "brief": "is + V3."
       },
       {
        "s": "The town hall is built in 1905.",
        "ok": false,
        "why": "1905 — прошлое: The town hall *was built* in 1905.",
        "brief": "was built."
       },
       {
        "s": "The cake was made by my grandmother.",
        "ok": true,
        "why": "Всё верно: бабушка — кто, *by*.",
        "brief": "by — кто."
       },
       {
        "s": "The picture was painted by a thin brush.",
        "ok": false,
        "why": "Кисть — чем: painted *with* a thin brush.",
        "brief": "with — чем."
       },
       {
        "s": "Was the new park designed by a famous gardener?",
        "ok": true,
        "why": "Всё верно: Was + предмет + V3?",
        "brief": "Was … designed?"
       }
      ],
      "why": "be + V3; прошлое — was / were; кто — by, чем — with."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Предмет + be (was / is / are) + V3.",
   "items": [
    {
     "ru": "Этот мост построили в 1890 году.",
     "words": [
      "This",
      "bridge",
      "was",
      "built",
      "in",
      "1890"
     ],
     "extra": [
      "build"
     ],
     "answer": "This bridge was built in 1890.",
     "why": "Прошлое: was + V3.",
     "extraWhy": {
      "build": "После was — 3-я форма *built*."
     },
     "wrong": [
      {
       "a": "This bridge built was in 1890.",
       "why": "Порядок: сначала was, потом V3 — was built."
      }
     ],
     "other": "Начни с This bridge was built, потом in 1890.",
     "retry": {
      "ru": "Эту церковь построили 500 лет назад.",
      "words": [
       "This",
       "church",
       "was",
       "built",
       "500",
       "years",
       "ago"
      ],
      "extra": [
       "is"
      ],
      "answer": "This church was built 500 years ago.",
      "why": "Прошлое: was + V3.",
      "extraWhy": {
       "is": "500 years ago — прошлое: was, а не is."
      },
      "wrong": [
       {
        "a": "This church built was 500 years ago.",
        "why": "Порядок: сначала was, потом V3 — was built."
       }
      ],
      "other": "Начни с This church was built, потом 500 years ago.",
      "alt": [
       "500 years ago this church was built."
      ]
     },
     "alt": [
      "In 1890 this bridge was built."
     ]
    },
    {
     "ru": "Улицы убирают каждое утро.",
     "words": [
      "The",
      "streets",
      "are",
      "cleaned",
      "every",
      "morning"
     ],
     "extra": [
      "is"
     ],
     "answer": "The streets are cleaned every morning.",
     "why": "Регулярно, много: are + V3.",
     "extraWhy": {
      "is": "streets — много: are, а не is."
     },
     "wrong": [
      {
       "a": "The streets cleaned are every morning.",
       "why": "Порядок: сначала are, потом V3 — are cleaned."
      }
     ],
     "other": "Начни с The streets are cleaned, потом every morning.",
     "retry": {
      "ru": "Письма доставляют каждый день.",
      "words": [
       "Letters",
       "are",
       "delivered",
       "every",
       "day"
      ],
      "extra": [
       "is"
      ],
      "answer": "Letters are delivered every day.",
      "why": "Регулярно, много: are + V3.",
      "extraWhy": {
       "is": "letters — много: are, а не is."
      },
      "wrong": [
       {
        "a": "Letters delivered are every day.",
        "why": "Порядок: сначала are, потом V3 — are delivered."
       }
      ],
      "other": "Начни с Letters are delivered, потом every day.",
      "alt": [
       "Every day letters are delivered."
      ]
     },
     "alt": [
      "Every morning the streets are cleaned."
     ]
    }
   ]
  }
 ]
};
