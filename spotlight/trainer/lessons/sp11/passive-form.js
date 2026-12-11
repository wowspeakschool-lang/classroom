/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-passive-form",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Passive Voice",
 "title": "Passive Voice: is made, was built — by и with",
 "memo": {
  "rule": "Пассив — когда важно, *что делают* с предметом, а не *кто* делает. Форма: *be* в нужном времени + *V3* (3-я форма глагола).",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Present Simple",
     "{b:am / is / are}\n+ {o:V3}",
     "Plastic {b:is} {o:recycled} here.\nЗдесь перерабатывают пластик."
    ],
    [
     "Past Simple",
     "{b:was / were}\n+ {o:V3}",
     "The hospital {b:was} {o:built} in 1890.\nБольницу построили в 1890 году."
    ],
    [
     "Вопрос",
     "{p:Is / Are / Was / Were}\n+ что + {o:V3}?",
     "{p:Was} the driver {o:hurt}?\nВодитель пострадал?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Из активного — в пассив",
    "head": [
     "",
     "Активный",
     "Пассив"
    ],
    "rows": [
     [
      "Пример",
      "Firefighters {b:rescued} the boy.\nПожарные спасли мальчика.",
      "The boy {b:was rescued} {g:by} firefighters.\nМальчика спасли пожарные."
     ],
     [
      "Что делаем",
      "кто делает — в начале",
      "*с кем* делают — в начало;\nвремя то же: rescued → {b:was rescued};\nкто делает — после {g:by} или убираем"
     ]
    ]
   },
   {
    "title": "by или with?",
    "head": [
     "",
     "Что после",
     "Пример"
    ],
    "rows": [
     [
      "{g:by}",
      "*кто* делает",
      "The cut was cleaned {g:by} a nurse.\nПорез промыла медсестра."
     ],
     [
      "{p:with}",
      "*чем*: инструмент, материал",
      "The cut was cleaned {p:with} warm water.\nПорез промыли тёплой водой."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The bridge built in 1890.",
    "good": "The bridge was built in 1890.",
    "why": "Мост сам не строил — нужно *was* + V3."
   },
   {
    "bad": "The boy was rescue by firefighters.",
    "good": "The boy was rescued by firefighters.",
    "why": "После was — *V3*: rescued."
   },
   {
    "bad": "The cut was cleaned by warm water.",
    "good": "The cut was cleaned with warm water.",
    "why": "Чем — *with*, кто — *by*."
   }
  ],
  "remember": "Пассив = {b:be} + {o:V3}. Время показывает be: {b:is / are} — обычно, всегда; {b:was / were} — в прошлом. Кто — {g:by}, чем — {p:with}.",
  "examples": [
   {
    "en": "Millions of plastic bottles are thrown away every year.",
    "ru": "Каждый год выбрасывают миллионы пластиковых бутылок."
   },
   {
    "en": "Two climbers were rescued by a helicopter crew.",
    "ru": "Двух альпинистов спасла команда вертолёта."
   },
   {
    "en": "Oliver Twist was written by Charles Dickens.",
    "ru": "«Оливера Твиста» написал Чарльз Диккенс."
   },
   {
    "en": "The burn was cooled with cold water.",
    "ru": "Ожог охладили холодной водой."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Кто делает — или что с ним делают?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Пассив — be + V3 (was cleaned, are planted): с предметом что-то делают. Активный — кто-то сам делает (cleaned, plant).",
   "items": [
    {
     "cols": [
      "Активный: делает сам",
      "Пассив: с ним делают"
     ],
     "why": "Пассив — be + V3: с предметом что-то делают. Активный — кто-то сам делает.",
     "cards": [
      {
       "t": "The nurse cleaned the cut.",
       "c": 0,
       "why": "Медсестра сама промыла порез — активный."
      },
      {
       "t": "The cut was cleaned.",
       "c": 1,
       "why": "was cleaned — порез промыли: пассив."
      },
      {
       "t": "Millions of trees are planted every year.",
       "c": 1,
       "why": "are planted — деревья сажают: пассив."
      },
      {
       "t": "Volunteers plant trees every year.",
       "c": 0,
       "why": "Волонтёры сами сажают — активный."
      },
      {
       "t": "The boy was bitten by a snake.",
       "c": 1,
       "why": "was bitten — мальчика укусили: пассив."
      },
      {
       "t": "A snake bit the boy.",
       "c": 0,
       "why": "Змея сама укусила — активный."
      }
     ],
     "retry": {
      "cols": [
       "Активный: делает сам",
       "Пассив: с ним делают"
      ],
      "why": "Пассив — be + V3: с предметом что-то делают. Активный — кто-то сам делает.",
      "cards": [
       {
        "t": "Firefighters rescued the cat.",
        "c": 0,
        "why": "Пожарные сами спасли — активный."
       },
       {
        "t": "The cat was rescued.",
        "c": 1,
        "why": "was rescued — кошку спасли: пассив."
       },
       {
        "t": "Plastic bags are recycled here.",
        "c": 1,
        "why": "are recycled — пакеты перерабатывают: пассив."
       },
       {
        "t": "We recycle plastic bags.",
        "c": 0,
        "why": "Мы сами перерабатываем — активный."
       },
       {
        "t": "The climbers were found by a helicopter crew.",
        "c": 1,
        "why": "were found — альпинистов нашли: пассив."
       },
       {
        "t": "A helicopter crew found the climbers.",
        "c": 0,
        "why": "Команда сама нашла — активный."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "be + V3. Много — are / were, одно — is / was. Обычно, всегда — is / are; в прошлом — was / were.",
   "items": [
    {
     "q": "Every summer, lots of tourists ___ by jellyfish on this beach.",
     "opts": [
      {
       "t": "are stung",
       "ok": true,
       "why": "Обычно (every summer), туристов много: *are stung*."
      },
      {
       "t": "is stung",
       "why": "Tourists — много: *are* stung."
      },
      {
       "t": "are sting",
       "why": "После are — V3: are *stung*."
      }
     ],
     "retry": {
      "q": "Every year, hundreds of climbers ___ from the mountains by rescue teams.",
      "opts": [
       {
        "t": "are rescued",
        "ok": true,
        "why": "Обычно (every year), альпинистов много: *are rescued*."
       },
       {
        "t": "is rescued",
        "why": "Climbers — много: *are* rescued."
       },
       {
        "t": "are rescue",
        "why": "После are — V3: are *rescued*."
       }
      ]
     }
    },
    {
     "q": "The old hospital ___ in 1890.",
     "opts": [
      {
       "t": "was built",
       "ok": true,
       "why": "В 1890 году — прошлое: *was built*."
      },
      {
       "t": "is built",
       "why": "In 1890 — прошлое: *was* built."
      },
      {
       "t": "built",
       "why": "Предмет сам этого не делает — нужен пассив *be + V3*: The hospital *was built*."
      }
     ],
     "retry": {
      "q": "Penicillin ___ by Alexander Fleming in 1928.",
      "opts": [
       {
        "t": "was discovered",
        "ok": true,
        "why": "В 1928 году — прошлое: *was discovered*."
       },
       {
        "t": "is discovered",
        "why": "In 1928 — прошлое: *was* discovered."
       },
       {
        "t": "discovered",
        "why": "Предмет сам этого не делает — нужен пассив *be + V3*: Penicillin *was discovered*."
       }
      ]
     }
    },
    {
     "q": "Two people ___ in the accident last night.",
     "opts": [
      {
       "t": "were injured",
       "ok": true,
       "why": "Last night — прошлое, двое — *were injured*."
      },
      {
       "t": "was injured",
       "why": "Two people — много: *were* injured."
      },
      {
       "t": "are injured",
       "why": "Last night — прошлое: *were* injured."
      }
     ],
     "retry": {
      "q": "Three houses ___ in the flood last spring.",
      "opts": [
       {
        "t": "were damaged",
        "ok": true,
        "why": "Last spring — прошлое, три дома — *were damaged*."
       },
       {
        "t": "was damaged",
        "why": "Three houses — много: *were* damaged."
       },
       {
        "t": "are damaged",
        "why": "Last spring — прошлое: *were* damaged."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди пассив",
   "hint": "Пассив — be (is, are, was, were) + V3. Нажимай на V3 после be.",
   "items": [
    {
     "task": "Нажми на V3 в пассиве (после is / are / was / were).",
     "text": "Every year millions of plastic bottles are thrown away. Only a few of them are recycled. Most bottles end up in the sea. Last summer tons of plastic were collected from our beach by volunteers.",
     "ok": [
      7,
      15,
      29
     ],
     "notes": {
      "7": "are thrown away — бутылки выбрасывают.",
      "15": "are recycled — их перерабатывают.",
      "29": "were collected — пластик собрали.",
      "18": "end up — бутылки сами «оказываются» в море; перед end нет be — это не пассив.",
      "6": "are — это be; нажимать нужно на V3 после него.",
      "34": "volunteers — кто собирал (после by); это не глагол."
     },
     "why": "Пассив: are thrown, are recycled, were collected. End up — обычный (активный) глагол.",
     "retry": {
      "task": "Нажми на V3 в пассиве (после is / are / was / were).",
      "text": "Our first aid kit is kept in the kitchen. New plasters are bought every month. Last week Dad cut his finger. The cut was cleaned and a plaster was put on it.",
      "ok": [
       5,
       12,
       24,
       29
      ],
      "notes": {
       "5": "is kept — аптечку держат на кухне.",
       "12": "are bought — пластыри покупают.",
       "24": "was cleaned — порез промыли.",
       "29": "was put on — пластырь наклеили.",
       "18": "Dad cut his finger — папа сам порезался; перед cut нет be — это не пассив.",
       "4": "is — это be; нажимать нужно на V3 после него."
      },
      "why": "Пассив: is kept, are bought, was cleaned, was put. Dad cut his finger — активный."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пассиве",
   "say": "Впиши глагол в пассиве (одно-два слова).",
   "hint": "be + V3. Посмотри, о прошлом ли речь (in 1965, last night) и сколько предметов: один — is / was, много — are / were.",
   "items": [
    {
     "q": "Our school ___ (build) in 1965.",
     "answers": [
      "was built"
     ],
     "why": "In 1965 — прошлое: *was built*.",
     "wrong": [
      {
       "a": [
        "is built"
       ],
       "why": "In 1965 — прошлое: *was* built."
      },
      {
       "a": [
        "built"
       ],
       "why": "Предмет сам этого не делает — нужен пассив *be + V3*: Our school *was built*."
      },
      {
       "a": [
        "was build",
        "was builded"
       ],
       "why": "После was — V3: *built*."
      }
     ],
     "other": "Впиши was и V3 глагола build.",
     "retry": {
      "q": "This bridge ___ (open) in 1894.",
      "answers": [
       "was opened"
      ],
      "why": "In 1894 — прошлое: *was opened*.",
      "wrong": [
       {
        "a": [
         "is opened"
        ],
        "why": "In 1894 — прошлое: *was* opened."
       },
       {
        "a": [
         "opened"
        ],
        "why": "Предмет сам этого не делает — нужен пассив *be + V3*: This bridge *was opened*."
       }
      ],
      "other": "Впиши was и V3 глагола open."
     }
    },
    {
     "q": "In our town, glass and paper ___ (collect) every Monday.",
     "answers": [
      "are collected"
     ],
     "why": "Обычно (every Monday), стекло и бумага — две вещи: *are collected*.",
     "wrong": [
      {
       "a": [
        "is collected"
       ],
       "why": "Glass and paper — две вещи: *are* collected."
      },
      {
       "a": [
        "are collect"
       ],
       "why": "После are — V3: *collected*."
      },
      {
       "a": [
        "were collected"
       ],
       "why": "Every Monday — так обычно, сейчас: *are* collected."
      }
     ],
     "other": "Впиши are и V3 глагола collect.",
     "retry": {
      "q": "Every day, about two hundred patients ___ (treat) in this hospital.",
      "answers": [
       "are treated"
      ],
      "why": "Обычно (every day), пациентов много: *are treated*.",
      "wrong": [
       {
        "a": [
         "is treated"
        ],
        "why": "Patients — много: *are* treated."
       },
       {
        "a": [
         "are treat"
        ],
        "why": "После are — V3: *treated*."
       },
       {
        "a": [
         "were treated"
        ],
        "why": "Every day — так обычно, сейчас: *are* treated."
       }
      ],
      "other": "Впиши are и V3 глагола treat."
     }
    },
    {
     "q": "The car crashed into a tree last night. ___ the driver hurt?",
     "answers": [
      "Was"
     ],
     "why": "Вопрос в пассиве — с be, о прошлом и об одном человеке: *Was* the driver hurt?",
     "wrong": [
      {
       "a": [
        "Did"
       ],
       "why": "В пассиве вопрос строится с be, не с did: *Was* the driver hurt?"
      },
      {
       "a": [
        "Were"
       ],
       "why": "The driver — один человек: *Was*."
      },
      {
       "a": [
        "Is"
       ],
       "why": "Авария была вчера (last night) — спрашиваем о прошлом: *Was*."
      }
     ],
     "other": "Впиши was или were.",
     "retry": {
      "q": "There was a fire at the school last night. ___ any students injured?",
      "answers": [
       "Were"
      ],
      "why": "Вопрос в пассиве — с be, о прошлом и о многих: *Were* any students injured?",
      "wrong": [
       {
        "a": [
         "Did"
        ],
        "why": "В пассиве вопрос строится с be, не с did: *Were* any students injured?"
       },
       {
        "a": [
         "Was"
        ],
        "why": "Students — много: *Were*."
       },
       {
        "a": [
         "Are"
        ],
        "why": "Пожар был вчера (last night) — спрашиваем о прошлом: *Were*."
       }
      ],
      "other": "Впиши was или were."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "by или with?",
   "hint": "by — кто сделал (человек, животное). with — чем сделали (вода, пластырь, нож).",
   "items": [
    {
     "names": [
      "Ella",
      "Max"
     ],
     "scene": "Элла видит у Макса пластырь на коленке.",
     "lines": [
      {
       "who": 0,
       "t": "What happened to your knee?"
      },
      {
       "who": 1,
       "t": "I fell over in PE. I was taken to the nurse ___ my friend Tom.",
       "opts": [
        {
         "t": "by",
         "ok": true,
         "why": "Tom — кто отвёл: *by* my friend Tom."
        },
        {
         "t": "with",
         "why": "*with* — чем (инструмент, материал). Кто делает — *by*: taken to the nurse *by* my friend Tom."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did it hurt?"
      },
      {
       "who": 1,
       "t": "A bit. The cut was cleaned ___ some special water.",
       "opts": [
        {
         "t": "with",
         "ok": true,
         "why": "Вода — чем промыли: *with* some special water."
        },
        {
         "t": "by",
         "why": "*by* — кто делает. Чем (инструмент, материал) — *with*: cleaned *with* some special water."
        }
       ]
      },
      {
       "who": 0,
       "t": "And then?"
      },
      {
       "who": 1,
       "t": "Then it was covered ___ a big plaster. Look!",
       "opts": [
        {
         "t": "with",
         "ok": true,
         "why": "Пластырь — чем закрыли: *with* a big plaster."
        },
        {
         "t": "by",
         "why": "*by* — кто делает. Чем (инструмент, материал) — *with*: covered *with* a big plaster."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you!"
      }
     ],
     "why": "by + кто сделал (my friend Tom); with + чем сделали (special water, a plaster).",
     "retry": {
      "names": [
       "Ruby",
       "Leo"
      ],
      "scene": "Руби рассказывает Лео о походе.",
      "lines": [
       {
        "who": 0,
        "t": "On our hike, Dad was stung ___ a wasp!",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "Оса сама ужалила — это исполнитель: *by* a wasp."
         },
         {
          "t": "with",
          "why": "*with* — чем (инструмент, материал). Кто делает — *by*: stung *by* a wasp."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! What did you do?"
       },
       {
        "who": 0,
        "t": "The sting was washed ___ cold water from my bottle.",
        "opts": [
         {
          "t": "with",
          "ok": true,
          "why": "Вода — чем промыли: *with* cold water."
         },
         {
          "t": "by",
          "why": "*by* — кто делает. Чем (инструмент, материал) — *with*: washed *with* cold water."
         }
        ]
       },
       {
        "who": 1,
        "t": "Was he OK?"
       },
       {
        "who": 0,
        "t": "Yes. Later he was checked ___ a doctor in the village.",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "Доктор — кто осмотрел: *by* a doctor."
         },
         {
          "t": "with",
          "why": "*with* — чем (инструмент, материал). Кто делает — *by*: checked *by* a doctor."
         }
        ]
       },
       {
        "who": 1,
        "t": "That's good!"
       }
      ],
      "why": "by + кто сделал (a wasp, a doctor); with + чем сделали (cold water)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Из активного — в пассив",
   "say": "Напиши предложение целиком.",
   "hint": "Тот, с кем делают, — в начало. Время не меняется: rescued → was/were rescued, recycle → is/are recycled. Кто делает — после by или убираем (people, they).",
   "items": [
    {
     "src": "Firefighters rescued two children from the burning house.",
     "task": "Перепиши в пассиве. Начни с Two children…, исполнителя оставь в конце с by.",
     "answers": [
      "Two children were rescued from the burning house by firefighters.",
      "Two children were rescued by firefighters from the burning house."
     ],
     "why": "rescued (прошлое) → *were rescued*; двое детей — were; firefighters — после *by*.",
     "wrong": [
      {
       "a": [
        "Two children was rescued from the burning house by firefighters."
       ],
       "why": "Two children — много: *were* rescued."
      },
      {
       "a": [
        "Two children are rescued from the burning house by firefighters."
       ],
       "why": "Время сохраняем: rescued — прошлое, значит *were* rescued."
      },
      {
       "a": [
        "Two children rescued from the burning house by firefighters."
       ],
       "why": "Предмет сам этого не делает — нужен пассив *be + V3*: Two children *were rescued*."
      }
     ],
     "other": "Начни с Two children were rescued…",
     "retry": {
      "src": "The police found the missing climbers.",
      "task": "Перепиши в пассиве. Начни с The missing climbers…, исполнителя оставь в конце с by.",
      "answers": [
       "The missing climbers were found by the police."
      ],
      "why": "found (прошлое) → *were found*; climbers — много: were; the police — после *by*.",
      "wrong": [
       {
        "a": [
         "The missing climbers was found by the police."
        ],
        "why": "Climbers — много: *were* found."
       },
       {
        "a": [
         "The missing climbers are found by the police."
        ],
        "why": "Время сохраняем: found — прошлое, значит *were* found."
       },
       {
        "a": [
         "The missing climbers were find by the police."
        ],
        "why": "После were — V3: *found*."
       }
      ],
      "other": "Начни с The missing climbers were…"
     }
    },
    {
     "src": "People recycle millions of cans every year.",
     "task": "Перепиши в пассиве. Начни с Millions of cans… People не пиши.",
     "answers": [
      "Millions of cans are recycled every year."
     ],
     "why": "recycle (обычно) → *are recycled*; кто делает — просто «люди», его не пишем.",
     "wrong": [
      {
       "a": [
        "Millions of cans are recycled every year by people.",
        "Millions of cans are recycled by people every year."
       ],
       "why": "*by people* не пишут: и так понятно, что это делают люди."
      },
      {
       "a": [
        "Millions of cans were recycled every year."
       ],
       "why": "Время сохраняем: recycle — Present Simple, значит *are* recycled."
      },
      {
       "a": [
        "Millions of cans is recycled every year."
       ],
       "why": "Millions of cans — много: *are* recycled."
      }
     ],
     "other": "Начни с Millions of cans are…",
     "retry": {
      "src": "They make these bags from old plastic bottles.",
      "task": "Перепиши в пассиве. Начни с These bags… They не пиши.",
      "answers": [
       "These bags are made from old plastic bottles."
      ],
      "why": "make (обычно) → *are made*; кто делает — просто «они», его не пишем.",
      "wrong": [
       {
        "a": [
         "These bags are made from old plastic bottles by them.",
         "These bags are made by them from old plastic bottles."
        ],
        "why": "*by them* не пишут: неважно, кто именно."
       },
       {
        "a": [
         "These bags were made from old plastic bottles."
        ],
        "why": "Время сохраняем: make — Present Simple, значит *are* made."
       },
       {
        "a": [
         "These bags is made from old plastic bottles."
        ],
        "why": "These bags — много: *are* made."
       }
      ],
      "other": "Начни с These bags are…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "by — кто сделал; with — чем сделали.",
   "items": [
    {
     "q": "В каком предложении ошибка с by / with?",
     "cards": [
      {
       "t": "The bread was cut with a knife.",
       "why": "Нож — чем резали: with — верно."
      },
      {
       "t": "The patient was examined by a doctor.",
       "why": "Врач — кто осмотрел: by — верно."
      },
      {
       "t": "The fence was painted with a brush.",
       "why": "Кисть — чем красили: with — верно."
      },
      {
       "t": "The wound was cleaned by warm water.",
       "ok": true,
       "why": "Вода — это *чем* промыли: *with* warm water. Остальные — без ошибок."
      }
     ],
     "why": "by — кто сделал (врач, мастер); with — чем (нож, кисть, вода).",
     "retry": {
      "q": "В каком предложении ошибка с by / with?",
      "cards": [
       {
        "t": "The soup was made with fresh vegetables.",
        "why": "Овощи — из чего сварили: with — верно."
       },
       {
        "t": "The boy was saved with a lifeguard.",
        "ok": true,
        "why": "Спасатель — это *кто* спас: *by* a lifeguard. Остальные — без ошибок."
       },
       {
        "t": "Oliver Twist was written by Charles Dickens.",
        "why": "Диккенс — кто написал: by — верно."
       },
       {
        "t": "The door was opened with a key.",
        "why": "Ключ — чем открыли: with — верно."
       }
      ],
      "why": "by — кто сделал (писатель, спасатель); with — чем (ключ, овощи)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Что (с чем делают) + be + V3 + остальное. Кто — by, чем — with.",
   "items": [
    {
     "ru": "Эту больницу построили в 1890 году.",
     "words": [
      "This",
      "hospital",
      "was",
      "built",
      "in",
      "1890."
     ],
     "extra": [
      "build"
     ],
     "answer": "This hospital was built in 1890.",
     "alt": [
      "In 1890 this hospital was built."
     ],
     "why": "Прошлое: *was built*.",
     "wrong": [],
     "extraWhy": {
      "build": "После was — V3 built; build здесь лишнее."
     },
     "other": "Начни с This hospital was…",
     "retry": {
      "ru": "Этот мост построили в 1894 году.",
      "words": [
       "This",
       "bridge",
       "was",
       "built",
       "in",
       "1894."
      ],
      "extra": [
       "is"
      ],
      "answer": "This bridge was built in 1894.",
      "alt": [
       "In 1894 this bridge was built."
      ],
      "why": "Прошлое: *was built*.",
      "wrong": [],
      "extraWhy": {
       "is": "In 1894 — прошлое, нужно was; is здесь лишнее."
      },
      "other": "Начни с This bridge was…"
     }
    },
    {
     "ru": "Порезы промывают тёплой водой.",
     "words": [
      "Cuts",
      "are",
      "cleaned",
      "with",
      "warm",
      "water."
     ],
     "extra": [
      "by"
     ],
     "answer": "Cuts are cleaned with warm water.",
     "alt": [],
     "why": "Обычно: *are cleaned*; вода — чем: *with*.",
     "wrong": [],
     "extraWhy": {
      "by": "Вода — это чем промывают: with; by здесь лишнее."
     },
     "other": "Начни с Cuts are…",
     "retry": {
      "ru": "Ожоги охлаждают холодной водой.",
      "words": [
       "Burns",
       "are",
       "cooled",
       "with",
       "cold",
       "water."
      ],
      "extra": [
       "by"
      ],
      "answer": "Burns are cooled with cold water.",
      "alt": [],
      "why": "Обычно: *are cooled*; вода — чем: *with*.",
      "wrong": [],
      "extraWhy": {
       "by": "Вода — это чем охлаждают: with; by здесь лишнее."
      },
      "other": "Начни с Burns are…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: есть ли be, стоит ли после него V3, верно ли выбраны by и with.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The museum was opened in 2010.",
       "ok": true,
       "why": "Верно: was + V3 opened.",
       "brief": "was opened — верно."
      },
      {
       "s": "Paper is recycle in this factory.",
       "ok": false,
       "why": "После is — V3: Paper is *recycled*.",
       "brief": "Нужно recycled."
      },
      {
       "s": "These photos were taken by my uncle.",
       "ok": true,
       "why": "Верно: were + V3, кто — by.",
       "brief": "were taken by — верно."
      },
      {
       "s": "The window broke by the storm.",
       "ok": false,
       "why": "Окно разбило бурей — нужен пассив: The window *was broken* by the storm.",
       "brief": "Нужно was broken."
      },
      {
       "s": "Tea is grown in India.",
       "ok": true,
       "why": "Верно: is + V3 grown.",
       "brief": "is grown — верно."
      }
     ],
     "why": "Пассив = be + V3; кто — by, чем — with.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The thief was caught by the police.",
        "ok": true,
        "why": "Верно: was + V3, кто — by.",
        "brief": "was caught by — верно."
       },
       {
        "s": "English is speak all over the world.",
        "ok": false,
        "why": "После is — V3: English is *spoken*.",
        "brief": "Нужно spoken."
       },
       {
        "s": "The cut was cleaned with soap and water.",
        "ok": true,
        "why": "Верно: мыло и вода — чем: with.",
        "brief": "with — верно."
       },
       {
        "s": "My bike stolen last night.",
        "ok": false,
        "why": "Велосипед сам не крал — нужно be: My bike *was stolen*.",
        "brief": "Нужно was stolen."
       },
       {
        "s": "These toys are made in China.",
        "ok": true,
        "why": "Верно: are + V3 made.",
        "brief": "are made — верно."
       }
      ],
      "why": "Пассив = be + V3; кто — by, чем — with."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Пассив = be + V3. Не забудь be; после be — именно V3 (stolen, written). Кто — by, чем — with.",
   "items": [
    {
     "s": "This castle built in the 12th century.",
     "bad": 2,
     "fix": [
      "was built"
     ],
     "why": "Предмет сам этого не делает — нужен пассив *be + V3*: This castle *was built*.",
     "wrong": [
      {
       "a": [
        "is built"
       ],
       "why": "In the 12th century — прошлое: *was* built."
      }
     ],
     "pick": {
      "1": "castle — на месте; не хватает be перед V3."
     },
     "retry": {
      "s": "The museum opened by the Queen in 1990.",
      "bad": 2,
      "fix": [
       "was opened"
      ],
      "why": "Музей открыла королева — музей сам не открывал: *was opened* by the Queen.",
      "wrong": [
       {
        "a": [
         "is opened"
        ],
        "why": "In 1990 — прошлое: *was* opened."
       }
      ],
      "pick": {
       "3": "by — на месте: кто открыл — королева."
      }
     }
    },
    {
     "s": "Our car was stealed last night.",
     "bad": 3,
     "fix": [
      "stolen"
     ],
     "why": "V3 от steal — *stolen*.",
     "wrong": [
      {
       "a": [
        "stole",
        "steal"
       ],
       "why": "После was — V3: *stolen*."
      }
     ],
     "pick": {
      "2": "was — на месте; ошибка в V3."
     },
     "retry": {
      "s": "The letter was wrote in 1850.",
      "bad": 3,
      "fix": [
       "written"
      ],
      "why": "V3 от write — *written*.",
      "wrong": [
       {
        "a": [
         "write",
         "writed"
        ],
        "why": "После was — V3: *written*."
       }
      ],
      "pick": {
       "2": "was — на месте; ошибка в V3."
      }
     }
    },
    {
     "s": "The burn was cooled by cold water.",
     "bad": 4,
     "fix": [
      "with"
     ],
     "why": "Вода — чем охладили: cooled *with* cold water.",
     "wrong": [
      {
       "a": [
        "from",
        "of"
       ],
       "why": "Чем сделали — *with*."
      }
     ],
     "pick": {
      "3": "cooled — на месте: was + V3."
     },
     "retry": {
      "s": "The patient was examined with a doctor.",
      "bad": 4,
      "fix": [
       "by"
      ],
      "why": "Врач — кто осмотрел: examined *by* a doctor.",
      "wrong": [
       {
        "a": [
         "from",
         "of"
        ],
        "why": "Кто сделал — *by*."
       }
      ],
      "pick": {
       "3": "examined — на месте: was + V3."
      }
     }
    }
   ]
  }
 ]
};
