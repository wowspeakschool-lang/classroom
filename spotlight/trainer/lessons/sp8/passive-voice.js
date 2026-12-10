/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-passive-voice",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Passive Voice",
 "title": "Passive Voice: is made, was built",
 "memo": {
  "rule": "Важно не *кто* делает, а *что* происходит с предметом? Это пассив (страдательный залог): {b:be} + 3-я форма глагола ({o:V3}). Kilts {b:are} {o:worn} in Scotland — «Килты носят в Шотландии».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*сейчас, обычно*\nPresent Simple",
     "{b:am / is / are} + {o:V3}",
     "Silk {b:is} {o:made} in China.\nШёлк производят в Китае."
    ],
    [
     "*в прошлом*\nPast Simple",
     "{b:was / were} + {o:V3}",
     "These jeans {b:were} {o:made} in 1960.\nЭти джинсы сшили в 1960 году."
    ],
    [
     "*нет*",
     "{b:is}{r:n't} / {b:was}{r:n't} + {o:V3}",
     "My shirt {b:was}{r:n't} {o:washed}.\nМою рубашку не постирали."
    ],
    [
     "*вопрос*",
     "{b:Is / Was} … + {o:V3}?",
     "{b:Was} the bridge {o:built} in 1890?\nМост построили в 1890 году?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как сделать из обычного предложения пассив",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Было",
      "{g:Mum} washes {p:my jeans}.\nМама стирает мои джинсы."
     ],
     [
      "Стало",
      "{p:My jeans} {b:are} {o:washed} by {g:Mum}.\nМои джинсы стирает мама."
     ],
     [
      "Как",
      "{p:что} — в начало, потом {b:be} + {o:V3}, а {g:кто} — после by или совсем убрать"
     ]
    ]
   },
   {
    "title": "Когда «кто» не называем",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "*неизвестно*",
      "My bike {b:was} {o:stolen}.\nМой велосипед украли.",
      "кто украл — не знаем"
     ],
     [
      "*неважно*",
      "Cotton {b:is} {o:grown} in India.\nХлопок выращивают в Индии.",
      "кто выращивает — неважно"
     ],
     [
      "*и так ясно*",
      "The thief {b:was} {o:arrested}.\nВора арестовали.",
      "ясно, что полиция"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Kilts are wear in Scotland.",
    "good": "Kilts are worn in Scotland.",
    "why": "После be — *V3*: wear → worn."
   },
   {
    "bad": "The bridge built in 1890.",
    "good": "The bridge was built in 1890.",
    "why": "Без *be* (was) пассива нет."
   },
   {
    "bad": "These shoes was made in Italy.",
    "good": "These shoes were made in Italy.",
    "why": "shoes — много: *were*."
   }
  ],
  "remember": "Пассив = {b:be} + {o:V3}. Время показывает {b:be}: is / are — сейчас, was / were — в прошлом.",
  "note": "V3 правильных глаголов — с -ed (washed, recycled). Неправильные — из 3-й колонки таблицы: wear – wore – {o:worn}, make – made – {o:made}, steal – stole – {o:stolen}.",
  "examples": [
   {
    "en": "English is spoken all over the world.",
    "ru": "На английском говорят во всём мире."
   },
   {
    "en": "The bridge was built in 1890.",
    "ru": "Мост построили в 1890 году."
   },
   {
    "en": "Kilts are worn in Scotland on special occasions.",
    "ru": "В Шотландии килты надевают по особым случаям."
   },
   {
    "en": "My bike was stolen yesterday.",
    "ru": "Вчера у меня украли велосипед."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "is, are, was или were?",
   "hint": "Сейчас, обычно — *is* (один) / *are* (много). В прошлом — *was* (один) / *were* (много).",
   "items": [
    {
     "q": "Kilts ___ worn in Scotland on special days.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "Килты носят и сейчас, их много — *are worn*."
      },
      {
       "t": "is",
       "why": "*kilts* — много, поэтому *are*, а не is."
      },
      {
       "t": "were",
       "why": "*were* — прошлое. А килты носят и сейчас — *are*."
      }
     ],
     "retry": {
      "q": "Tea ___ grown in India and China.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "Чай выращивают и сейчас, tea — одно (неисчисляемое) — *is grown*."
       },
       {
        "t": "are",
        "why": "*tea* — неисчисляемое, с ним *is*, а не are."
       },
       {
        "t": "was",
        "why": "*was* — прошлое. А чай выращивают и сейчас — *is*."
       }
      ]
     }
    },
    {
     "q": "This castle ___ built in the 15th century.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "В 15 веке — прошлое, castle — один: *was built*."
      },
      {
       "t": "is",
       "why": "*is* — настоящее. А замок построили в 15 веке — *was*."
      },
      {
       "t": "were",
       "why": "*were* — для многих. Castle — один: *was*."
      }
     ],
     "retry": {
      "q": "The first jeans ___ made in 1873.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "В 1873 году — прошлое, jeans — много: *were made*."
       },
       {
        "t": "are",
        "why": "*are* — настоящее. А в 1873 году — прошлое: *were*."
       },
       {
        "t": "was",
        "why": "*jeans* — множественное число: *were*."
       }
      ]
     }
    },
    {
     "q": "My phone ___ stolen last week.",
     "opts": [
      {
       "t": "was",
       "ok": true,
       "why": "На прошлой неделе — прошлое, phone — один: *was stolen*."
      },
      {
       "t": "is",
       "why": "*is* — настоящее. «На прошлой неделе» — прошлое: *was*."
      },
      {
       "t": "were",
       "why": "*were* — для многих. Phone — один: *was*."
      }
     ],
     "retry": {
      "q": "Our windows ___ cleaned yesterday.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "Вчера — прошлое, windows — много: *were cleaned*."
       },
       {
        "t": "are",
        "why": "*are* — настоящее. «Вчера» — прошлое: *were*."
       },
       {
        "t": "was",
        "why": "*windows* — много: *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди 3-ю форму (V3)",
   "hint": "V3 — третья колонка таблицы неправильных глаголов: make – made – *made*.",
   "items": [
    {
     "pairs": [
      {
       "l": "wear",
       "r": "worn",
       "why": "wear – wore – *worn*."
      },
      {
       "l": "make",
       "r": "made",
       "why": "make – made – *made*."
      },
      {
       "l": "steal",
       "r": "stolen",
       "why": "steal – stole – *stolen*."
      },
      {
       "l": "build",
       "r": "built",
       "why": "build – built – *built*."
      },
      {
       "l": "grow",
       "r": "grown",
       "why": "grow – grew – *grown*."
      },
      {
       "l": "speak",
       "r": "spoken",
       "why": "speak – spoke – *spoken*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "write",
        "r": "written",
        "why": "write – wrote – *written*."
       },
       {
        "l": "sell",
        "r": "sold",
        "why": "sell – sold – *sold*."
       },
       {
        "l": "break",
        "r": "broken",
        "why": "break – broke – *broken*."
       },
       {
        "l": "find",
        "r": "found",
        "why": "find – found – *found*."
       },
       {
        "l": "give",
        "r": "given",
        "why": "give – gave – *given*."
       },
       {
        "l": "buy",
        "r": "bought",
        "why": "buy – bought – *bought*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в пассив",
   "hint": "*be* в нужном времени + *V3*. Смотри на подсказки времени: every year, now — is/are; yesterday, in 1890 — was/were.",
   "items": [
    {
     "q": "Cotton ___ (grow) in Egypt and India.",
     "answers": [
      "is grown"
     ],
     "why": "Обычно, cotton — одно: *is grown* (grow – grew – grown).",
     "wrong": [
      {
       "a": [
        "is grow",
        "is growed",
        "is grew"
       ],
       "why": "После is — *V3*: grow – grew – *grown*."
      },
      {
       "a": [
        "grows",
        "grown"
       ],
       "why": "В пассиве нужно *be*: *is grown*."
      },
      {
       "a": [
        "are grown"
       ],
       "why": "*cotton* — неисчисляемое: *is*."
      },
      {
       "a": [
        "was grown"
       ],
       "why": "Это происходит и сейчас — *is grown*."
      }
     ],
     "other": "Нужно два слова: is + V3 от grow.",
     "retry": {
      "q": "Rice ___ (eat) all over Asia.",
      "answers": [
       "is eaten"
      ],
      "why": "Обычно, rice — одно: *is eaten* (eat – ate – eaten).",
      "wrong": [
       {
        "a": [
         "is eat",
         "is ate",
         "is eated"
        ],
        "why": "После is — *V3*: eat – ate – *eaten*."
       },
       {
        "a": [
         "eats",
         "eaten"
        ],
        "why": "В пассиве нужно *be*: *is eaten*."
       },
       {
        "a": [
         "are eaten"
        ],
        "why": "*rice* — неисчисляемое: *is*."
       },
       {
        "a": [
         "was eaten"
        ],
        "why": "Это происходит и сейчас — *is eaten*."
       }
      ],
      "other": "Нужно два слова: is + V3 от eat."
     }
    },
    {
     "q": "The Eiffel Tower ___ (build) in 1889.",
     "answers": [
      "was built"
     ],
     "why": "В 1889 году — прошлое, башня одна: *was built*.",
     "wrong": [
      {
       "a": [
        "was build",
        "was builded"
       ],
       "why": "После was — *V3*: build – built – *built*."
      },
      {
       "a": [
        "built"
       ],
       "why": "Без *be* пассива нет: *was built*."
      },
      {
       "a": [
        "is built"
       ],
       "why": "1889 год — прошлое: *was*."
      },
      {
       "a": [
        "were built"
       ],
       "why": "Башня — одна: *was*."
      }
     ],
     "other": "Нужно два слова: was + V3 от build.",
     "retry": {
      "q": "These photos ___ (take) in London last summer.",
      "answers": [
       "were taken"
      ],
      "why": "Прошлым летом — прошлое, photos — много: *were taken*.",
      "wrong": [
       {
        "a": [
         "were take",
         "were took",
         "were taked"
        ],
        "why": "После were — *V3*: take – took – *taken*."
       },
       {
        "a": [
         "taken",
         "took"
        ],
        "why": "Без *be* пассива нет: *were taken*."
       },
       {
        "a": [
         "are taken"
        ],
        "why": "«Прошлым летом» — прошлое: *were*."
       },
       {
        "a": [
         "was taken"
        ],
        "why": "*photos* — много: *were*."
       }
      ],
      "other": "Нужно два слова: were + V3 от take."
     }
    },
    {
     "q": "Plastic bottles ___ (recycle) in our town every week.",
     "answers": [
      "are recycled"
     ],
     "why": "Каждую неделю — обычно, bottles — много: *are recycled*.",
     "wrong": [
      {
       "a": [
        "are recycle"
       ],
       "why": "После are — *V3*: recycle → *recycled*."
      },
      {
       "a": [
        "is recycled"
       ],
       "why": "*bottles* — много: *are*."
      },
      {
       "a": [
        "were recycled"
       ],
       "why": "every week — регулярно, сейчас: *are*."
      },
      {
       "a": [
        "recycled",
        "recycle"
       ],
       "why": "Нужно *be*: *are recycled*."
      }
     ],
     "other": "Нужно два слова: are + V3 от recycle.",
     "retry": {
      "q": "The classrooms ___ (clean) every evening.",
      "answers": [
       "are cleaned"
      ],
      "why": "Каждый вечер — обычно, classrooms — много: *are cleaned*.",
      "wrong": [
       {
        "a": [
         "are clean"
        ],
        "why": "После are — *V3*: clean → *cleaned*."
       },
       {
        "a": [
         "is cleaned"
        ],
        "why": "*classrooms* — много: *are*."
       },
       {
        "a": [
         "were cleaned"
        ],
        "why": "every evening — регулярно, сейчас: *are*."
       },
       {
        "a": [
         "cleaned",
         "clean"
        ],
        "why": "Нужно *be*: *are cleaned*."
       }
      ],
      "other": "Нужно два слова: are + V3 от clean."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди пассив",
   "hint": "Пассив — это *be* (is, are, was, were) + *V3*. Ищи V3 сразу после be.",
   "items": [
    {
     "task": "Нажми на все глаголы в 3-й форме (V3), которые стоят в пассиве.",
     "text": "This T-shirt is made from plastic bottles. The bottles are collected from beaches. Then they are cleaned and cut into small pieces. The company was started by two friends in 2015. Today they sell their clothes online.",
     "ok": [
      3,
      10,
      16,
      18,
      25
     ],
     "why": "Пассив: is *made*, are *collected*, are *cleaned* and *cut*, was *started*. sell — обычное действие: they sell.",
     "notes": {
      "33": "*sell* — обычное (активное) действие: они продают. Перед ним нет be.",
      "18": "*cut* — тоже пассив: are cleaned and *cut* (be одно на два глагола; cut – cut – cut)."
     },
     "retry": {
      "task": "Нажми на все глаголы в 3-й форме (V3), которые стоят в пассиве.",
      "text": "This jacket is made from old jeans. The jeans are washed and cut into pieces. Then the pieces are sewn together by hand. The jacket was designed by a young designer. Now she teaches other people.",
      "ok": [
       3,
       10,
       12,
       19,
       26
      ],
      "why": "Пассив: is *made*, are *washed* and *cut*, are *sewn*, was *designed*. teaches — обычное действие: she teaches.",
      "notes": {
       "33": "*teaches* — обычное (активное) действие: она учит. Перед ним нет be.",
       "12": "*cut* — тоже пассив: are washed and *cut* (be одно на два глагола; cut – cut – cut)."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Винтажная куртка",
   "hint": "Пассив — *be* + *V3*. Прошлое — was/were, сейчас — is/are. Кто сделал, неизвестно — просто без by.",
   "items": [
    {
     "names": [
      "Emma",
      "Josh"
     ],
     "scene": "Эмма показывает Джошу куртку, которую купила в магазине винтажной одежды.",
     "lines": [
      {
       "who": 1,
       "t": "Cool jacket! Is it new?"
      },
      {
       "who": 0,
       "t": "No, it's really old. It ___ in the 1980s.",
       "opts": [
        {
         "t": "was made",
         "ok": true,
         "why": "В 1980-х — прошлое: *was made*."
        },
        {
         "t": "is made",
         "why": "*is made* — настоящее. А куртку сшили в 1980-х — *was made*."
        },
        {
         "t": "made",
         "why": "Без *be* пассива нет. Куртку *сшили* — *was made*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Where was it made?"
      },
      {
       "who": 0,
       "t": "In Italy. Lots of good leather jackets ___ in Italy.",
       "opts": [
        {
         "t": "are made",
         "ok": true,
         "why": "Это и сейчас так, jackets — много: *are made*."
        },
        {
         "t": "is made",
         "why": "*jackets* — много: *are made*."
        },
        {
         "t": "make",
         "why": "Куртки сами ничего не делают, их *делают*: *are made*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I wanted a jacket like this last year, but my bike ___, so I spent my money on a new one.",
       "opts": [
        {
         "t": "was stolen",
         "ok": true,
         "why": "Кто украл — неизвестно, поэтому пассив: *was stolen*."
        },
        {
         "t": "stole",
         "why": "*stole* — «украл». Велосипед сам ничего не крал — его *украли*: *was stolen*."
        },
        {
         "t": "was steal",
         "why": "После was — *V3*: steal – stole – *stolen*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! ___ the thief caught?",
       "opts": [
        {
         "t": "Was",
         "ok": true,
         "why": "Вопрос в прошлом, thief — один: *Was* the thief caught?"
        },
        {
         "t": "Did",
         "why": "В пассиве вопрос строят с *be*: *Was* the thief caught?"
        },
        {
         "t": "Were",
         "why": "*thief* — один: *Was*."
        }
       ]
      }
     ],
     "why": "Пассив: was made, are made, was stolen, Was … caught? Время показывает be.",
     "retry": {
      "names": [
       "Lily",
       "Max"
      ],
      "scene": "Лили показывает Максу старинное кольцо своей бабушки.",
      "lines": [
       {
        "who": 1,
        "t": "What a beautiful ring! Is it new?"
       },
       {
        "who": 0,
        "t": "No, it's very old. It ___ in 1920.",
        "opts": [
         {
          "t": "was made",
          "ok": true,
          "why": "В 1920 году — прошлое: *was made*."
         },
         {
          "t": "is made",
          "why": "*is made* — настоящее. А кольцо сделали в 1920 году — *was made*."
         },
         {
          "t": "made",
          "why": "Без *be* пассива нет. Кольцо *сделали* — *was made*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Where is it from?"
       },
       {
        "who": 0,
        "t": "From Russia. Lots of beautiful rings ___ there.",
        "opts": [
         {
          "t": "are made",
          "ok": true,
          "why": "Это и сейчас так, rings — много: *are made*."
         },
         {
          "t": "is made",
          "why": "*rings* — много: *are made*."
         },
         {
          "t": "make",
          "why": "Кольца сами ничего не делают, их *делают*: *are made*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My grandma had a ring like that, but it ___ from her house years ago.",
        "opts": [
         {
          "t": "was stolen",
          "ok": true,
          "why": "Кто украл — неизвестно, поэтому пассив: *was stolen*."
         },
         {
          "t": "stole",
          "why": "*stole* — «украл». Кольцо само ничего не крало — его *украли*: *was stolen*."
         },
         {
          "t": "was steal",
          "why": "После was — *V3*: steal – stole – *stolen*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How sad! ___ it ever found?",
        "opts": [
         {
          "t": "Was",
          "ok": true,
          "why": "Вопрос в прошлом, it — одно: *Was* it ever found?"
         },
         {
          "t": "Did",
          "why": "В пассиве вопрос строят с *be*: *Was* it ever found?"
         },
         {
          "t": "Were",
          "why": "*it* — одно: *Was*."
         }
        ]
       }
      ],
      "why": "Пассив: was made, are made, was stolen, Was … found? Время показывает be."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай в пассив",
   "hint": "*Что* — в начало, потом *be* + *V3* в том же времени. they, people, someone — убираем; если «кто» важен — *by* + кто.",
   "items": [
    {
     "src": "They grow cotton in Egypt.",
     "task": "Начни с *Cotton …*. Кто выращивает — неважно.",
     "answers": [
      "Cotton is grown in Egypt."
     ],
     "why": "*is grown*: grow — настоящее, значит is + V3. they убираем — кто выращивает, неважно.",
     "wrong": [
      {
       "a": [
        "Cotton is grown in Egypt by them.",
        "Cotton is grown by them in Egypt."
       ],
       "why": "*by them* не нужно: кто выращивает — неважно, просто *Cotton is grown in Egypt*."
      },
      {
       "a": [
        "Cotton is grow in Egypt.",
        "Cotton grown in Egypt."
       ],
       "why": "Пассив — *is* + V3: *is grown*."
      },
      {
       "a": [
        "Cotton was grown in Egypt."
       ],
       "why": "grow — настоящее время, значит *is grown*, а не was."
      }
     ],
     "other": "Нужно: Cotton + is + V3 от grow + in Egypt.",
     "retry": {
      "src": "People speak English in Australia.",
      "task": "Начни с *English …*. Кто говорит — и так ясно.",
      "answers": [
       "English is spoken in Australia."
      ],
      "why": "*is spoken*: speak — настоящее, значит is + V3. people убираем — и так ясно.",
      "wrong": [
       {
        "a": [
         "English is spoken by people in Australia.",
         "English is spoken in Australia by people."
        ],
        "why": "*by people* не нужно: и так ясно, что говорят люди."
       },
       {
        "a": [
         "English is speak in Australia.",
         "English spoken in Australia.",
         "English is spoke in Australia."
        ],
        "why": "Пассив — *is* + V3: speak – spoke – *spoken*."
       },
       {
        "a": [
         "English was spoken in Australia."
        ],
        "why": "speak — настоящее время, значит *is spoken*."
       }
      ],
      "other": "Нужно: English + is + V3 от speak + in Australia."
     }
    },
    {
     "src": "Someone stole my wallet yesterday.",
     "task": "Начни с *My wallet …*. Кто украл — неизвестно.",
     "answers": [
      "My wallet was stolen yesterday."
     ],
     "why": "*was stolen*: stole — прошлое, значит was + V3. someone убираем — кто украл, неизвестно.",
     "wrong": [
      {
       "a": [
        "My wallet was stolen by someone yesterday.",
        "My wallet was stolen yesterday by someone."
       ],
       "why": "*by someone* не нужно: раз неизвестно кто — просто *was stolen*."
      },
      {
       "a": [
        "My wallet was stole yesterday.",
        "My wallet stolen yesterday.",
        "My wallet was steal yesterday."
       ],
       "why": "Пассив — *was* + V3: steal – stole – *stolen*."
      },
      {
       "a": [
        "My wallet is stolen yesterday."
       ],
       "why": "yesterday — прошлое: *was stolen*."
      }
     ],
     "other": "Нужно: My wallet + was + V3 от steal + yesterday.",
     "retry": {
      "src": "Someone broke the window last night.",
      "task": "Начни с *The window …*. Кто разбил — неизвестно.",
      "answers": [
       "The window was broken last night."
      ],
      "why": "*was broken*: broke — прошлое, значит was + V3. someone убираем — кто разбил, неизвестно.",
      "wrong": [
       {
        "a": [
         "The window was broken by someone last night.",
         "The window was broken last night by someone."
        ],
        "why": "*by someone* не нужно: раз неизвестно кто — просто *was broken*."
       },
       {
        "a": [
         "The window was broke last night.",
         "The window broken last night.",
         "The window was break last night."
        ],
        "why": "Пассив — *was* + V3: break – broke – *broken*."
       },
       {
        "a": [
         "The window is broken last night."
        ],
        "why": "last night — прошлое: *was broken*."
       }
      ],
      "other": "Нужно: The window + was + V3 от break + last night."
     }
    },
    {
     "src": "Coco Chanel designed this dress.",
     "task": "Начни с *This dress …*. Кто создал — важно, оставь его.",
     "answers": [
      "This dress was designed by Coco Chanel."
     ],
     "why": "*was designed by Coco Chanel*: designed — прошлое; кто создал — важно, поэтому *by* Coco Chanel.",
     "wrong": [
      {
       "a": [
        "This dress was designed."
       ],
       "why": "Здесь важно, *кто* создал платье, — добавь *by Coco Chanel*."
      },
      {
       "a": [
        "This dress is designed by Coco Chanel."
       ],
       "why": "designed — прошлое: *was designed*."
      },
      {
       "a": [
        "This dress designed by Coco Chanel.",
        "This dress was design by Coco Chanel."
       ],
       "why": "Пассив — *was* + V3: *was designed*."
      }
     ],
     "other": "Нужно: This dress + was + designed + by Coco Chanel.",
     "retry": {
      "src": "Leonardo da Vinci painted the Mona Lisa.",
      "task": "Начни с *The Mona Lisa …*. Кто написал — важно, оставь его.",
      "answers": [
       "The Mona Lisa was painted by Leonardo da Vinci."
      ],
      "why": "*was painted by Leonardo da Vinci*: painted — прошлое; кто написал — важно, поэтому *by* Leonardo da Vinci.",
      "wrong": [
       {
        "a": [
         "The Mona Lisa was painted."
        ],
        "why": "Здесь важно, *кто* написал картину, — добавь *by Leonardo da Vinci*."
       },
       {
        "a": [
         "The Mona Lisa is painted by Leonardo da Vinci."
        ],
        "why": "painted — прошлое: *was painted*."
       },
       {
        "a": [
         "The Mona Lisa painted by Leonardo da Vinci.",
         "The Mona Lisa was paint by Leonardo da Vinci."
        ],
        "why": "Пассив — *was* + V3: *was painted*."
       }
      ],
      "other": "Нужно: The Mona Lisa + was + painted + by Leonardo da Vinci."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто делает или что происходит?",
   "hint": "Пассив — *be* + *V3*: предмет ничего не делает, с ним что-то делают. Обычное предложение — кто-то сам делает действие.",
   "items": [
    {
     "cols": [
      "Кто-то делает сам",
      "С ним что-то делают (пассив)"
     ],
     "why": "be + V3 — пассив: предмет действие не делает. Нет be + V3 — кто-то делает сам.",
     "cards": [
      {
       "t": "Silk is made in China.",
       "c": 1,
       "why": "*is made* — be + V3: шёлк производят."
      },
      {
       "t": "My grandma makes jam.",
       "c": 0,
       "why": "Бабушка сама делает варенье — обычное предложение."
      },
      {
       "t": "The museum was opened in 1900.",
       "c": 1,
       "why": "*was opened* — be + V3: музей открыли."
      },
      {
       "t": "We wore our new hoodies.",
       "c": 0,
       "why": "Мы сами надели толстовки — обычное предложение."
      },
      {
       "t": "These boots were made in Italy.",
       "c": 1,
       "why": "*were made* — be + V3: ботинки сделали."
      },
      {
       "t": "Kate washed her jeans.",
       "c": 0,
       "why": "Кейт сама постирала джинсы — обычное предложение."
      }
     ],
     "retry": {
      "cols": [
       "Кто-то делает сам",
       "С ним что-то делают (пассив)"
      ],
      "why": "be + V3 — пассив: предмет действие не делает. Нет be + V3 — кто-то делает сам.",
      "cards": [
       {
        "t": "Wool is used for warm sweaters.",
        "c": 1,
        "why": "*is used* — be + V3: шерсть используют."
       },
       {
        "t": "Dad cooks dinner on Sundays.",
        "c": 0,
        "why": "Папа сам готовит ужин — обычное предложение."
       },
       {
        "t": "The letter was written in 1850.",
        "c": 1,
        "why": "*was written* — be + V3: письмо написали."
       },
       {
        "t": "Tom bought a new cap.",
        "c": 0,
        "why": "Том сам купил кепку — обычное предложение."
       },
       {
        "t": "The old clothes were sent to a charity shop.",
        "c": 1,
        "why": "*were sent* — be + V3: одежду отправили."
       },
       {
        "t": "My friends visited the castle.",
        "c": 0,
        "why": "Друзья сами посетили замок — обычное предложение."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала *что* (о чём речь), потом *be* + *V3*, потом где или когда.",
   "items": [
    {
     "ru": "Мост построили в 1890 году.",
     "words": [
      "the",
      "bridge",
      "was",
      "built",
      "in",
      "1890"
     ],
     "answer": "The bridge was built in 1890.",
     "why": "*was built* — be в прошлом + V3.",
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "*is* — настоящее. А в 1890 году — прошлое: *was built*."
     },
     "wrong": [
      {
       "a": "the bridge built was in 1890",
       "why": "Сначала *be*, потом V3: *was built*."
      }
     ],
     "other": "Начни с The bridge, затем was built и in 1890.",
     "retry": {
      "ru": "Этот замок построили в 1500 году.",
      "words": [
       "this",
       "castle",
       "was",
       "built",
       "in",
       "1500"
      ],
      "answer": "This castle was built in 1500.",
      "why": "*was built* — be в прошлом + V3.",
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "*is* — настоящее. А в 1500 году — прошлое: *was built*."
      },
      "wrong": [
       {
        "a": "this castle built was in 1500",
        "why": "Сначала *be*, потом V3: *was built*."
       }
      ],
      "other": "Начни с This castle, затем was built и in 1500."
     }
    },
    {
     "ru": "Джинсы носят во всём мире.",
     "words": [
      "jeans",
      "are",
      "worn",
      "all",
      "over",
      "the",
      "world"
     ],
     "answer": "Jeans are worn all over the world.",
     "why": "*are worn* — be в настоящем + V3 (wear – wore – worn).",
     "extra": [
      "wear"
     ],
     "extraWhy": {
      "wear": "После are нужна 3-я форма: *worn*, а не wear."
     },
     "wrong": [
      {
       "a": "jeans worn are all over the world",
       "why": "Сначала *be*, потом V3: *are worn*."
      }
     ],
     "other": "Начни с Jeans are worn …",
     "retry": {
      "ru": "На английском говорят во многих странах.",
      "words": [
       "English",
       "is",
       "spoken",
       "in",
       "many",
       "countries"
      ],
      "answer": "English is spoken in many countries.",
      "why": "*is spoken* — be в настоящем + V3 (speak – spoke – spoken).",
      "extra": [
       "speak"
      ],
      "extraWhy": {
       "speak": "После is нужна 3-я форма: *spoken*, а не speak."
      },
      "wrong": [
       {
        "a": "english spoken is in many countries",
        "why": "Сначала *be*, потом V3: *is spoken*."
       }
      ],
      "other": "Начни с English is spoken …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь две вещи: после be стоит *V3*, а be подходит по числу (is/was — один, are/were — много).",
   "items": [
    {
     "s": "Kilts are wear in Scotland on special days.",
     "bad": 2,
     "fix": [
      "worn"
     ],
     "why": "После are — *V3*: wear – wore – *worn*.",
     "wrong": [
      {
       "a": [
        "wore",
        "weared",
        "wearing"
       ],
       "why": "Нужна 3-я форма: wear – wore – *worn*."
      }
     ],
     "pick": {
      "1": "*are* стоит правильно: kilts — много.",
      "0": "*Kilts* стоит правильно."
     },
     "retry": {
      "s": "English is speak in many countries.",
      "bad": 2,
      "fix": [
       "spoken"
      ],
      "why": "После is — *V3*: speak – spoke – *spoken*.",
      "wrong": [
       {
        "a": [
         "spoke",
         "speaked",
         "speaking"
        ],
        "why": "Нужна 3-я форма: speak – spoke – *spoken*."
       }
      ],
      "pick": {
       "1": "*is* стоит правильно: English — одно.",
       "0": "*English* стоит правильно."
      }
     }
    },
    {
     "s": "These shoes was made in Italy last year.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "*shoes* — много: *were made*.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "last year — прошлое: нужно *were*."
      }
     ],
     "pick": {
      "3": "*made* стоит правильно: make – made – made.",
      "1": "*shoes* стоит правильно."
     },
     "retry": {
      "s": "These photos was taken in Paris.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "*photos* — много: *were taken*.",
      "wrong": [
       {
        "a": [
         "is",
         "are"
        ],
        "why": "Это прошлое (уже сфотографировали): нужно *were*."
       }
      ],
      "pick": {
       "3": "*taken* стоит правильно: take – took – taken.",
       "1": "*photos* стоит правильно."
      }
     }
    },
    {
     "s": "The letter was wrote by my great-grandfather.",
     "bad": 3,
     "fix": [
      "written"
     ],
     "why": "После was — *V3*: write – wrote – *written*.",
     "wrong": [
      {
       "a": [
        "write",
        "writed",
        "writen"
       ],
       "why": "Нужна 3-я форма: write – wrote – *written* (две t)."
      }
     ],
     "pick": {
      "2": "*was* стоит правильно: letter — одно, прошлое.",
      "1": "*letter* стоит правильно."
     },
     "retry": {
      "s": "My bag was stole on the bus.",
      "bad": 3,
      "fix": [
       "stolen"
      ],
      "why": "После was — *V3*: steal – stole – *stolen*.",
      "wrong": [
       {
        "a": [
         "steal",
         "stealed",
         "stoled"
        ],
        "why": "Нужна 3-я форма: steal – stole – *stolen*."
       }
      ],
      "pick": {
       "2": "*was* стоит правильно: bag — одна, прошлое.",
       "1": "*bag* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Пассив — *be* (по времени и числу) + *V3*. Без be пассива нет.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Пассив — be в нужном времени и числе + V3.",
     "rows": [
      {
       "s": "Rice is grown in China.",
       "ok": true,
       "why": "*is grown* — be + V3. Всё верно.",
       "brief": "is + V3."
      },
      {
       "s": "My jeans was washed yesterday.",
       "ok": false,
       "why": "*jeans* — много: My jeans *were* washed yesterday.",
       "brief": "Нужно were."
      },
      {
       "s": "The bridge built in 1890.",
       "ok": false,
       "why": "Без be пассива нет: The bridge *was built* in 1890.",
       "brief": "Нужно was built."
      },
      {
       "s": "Paper is made from wood.",
       "ok": true,
       "why": "*is made* — be + V3. Всё верно.",
       "brief": "is + V3."
      },
      {
       "s": "The car is wash every Sunday.",
       "ok": false,
       "why": "После is — V3: The car is *washed* every Sunday.",
       "brief": "Нужно washed."
      },
      {
       "s": "Was the thief caught?",
       "ok": true,
       "why": "Вопрос в пассиве: *Was* + кто + V3. Всё верно.",
       "brief": "Was … caught?"
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Пассив — be в нужном времени и числе + V3.",
      "rows": [
       {
        "s": "Coffee is grown in Brazil.",
        "ok": true,
        "why": "*is grown* — be + V3. Всё верно.",
        "brief": "is + V3."
       },
       {
        "s": "The windows was cleaned on Monday.",
        "ok": false,
        "why": "*windows* — много: The windows *were* cleaned on Monday.",
        "brief": "Нужно were."
       },
       {
        "s": "The museum opened by the Queen in 1950.",
        "ok": false,
        "why": "Без be пассива нет: The museum *was opened* by the Queen.",
        "brief": "Нужно was opened."
       },
       {
        "s": "Cheese is made from milk.",
        "ok": true,
        "why": "*is made* — be + V3. Всё верно.",
        "brief": "is + V3."
       },
       {
        "s": "The plants are water every day.",
        "ok": false,
        "why": "После are — V3: The plants are *watered* every day.",
        "brief": "Нужно watered."
       },
       {
        "s": "Were the tickets sold?",
        "ok": true,
        "why": "Вопрос в пассиве: *Were* + что + V3. Всё верно.",
        "brief": "Were … sold?"
       }
      ]
     }
    }
   ]
  }
 ]
};
