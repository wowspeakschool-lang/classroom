/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-question-tags",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Question tags",
 "title": "Question tags: wasn't it? can't you? didn't they?",
 "video": "10+/10+/Animals body parts. Tag questions/Tag questions + animal body parts.mp4",
 "memo": {
  "rule": "Хвостик «…, да? / не так ли?» = *помощник из предложения + местоимение*. Предложение {g:+} → хвостик {r:−}; предложение {r:−} → хвостик {g:+}.",
  "table": {
   "head": [
    "В предложении",
    "Хвостик",
    "Пример"
   ],
   "rows": [
    [
     "*is / are*\n*was / were*",
     "{r:isn't / aren't}\n{r:wasn't / weren't}",
     "The climb *was* hard, {r:wasn't} *it*?\nПодъём был трудным, правда?"
    ],
    [
     "*can / will*\n*should*",
     "{r:can't / won't}\n{r:shouldn't}",
     "Kate *can* swim well, {r:can't} *she*?\nКейт хорошо плавает, да?"
    ],
    [
     "глагол сейчас\n(train, trains)",
     "{r:don't / doesn't}",
     "Mark *trains* every day, {r:doesn't} *he*?\nМарк тренируется каждый день, да?"
    ],
    [
     "глагол в прошлом\n(won, climbed)",
     "{r:didn't}",
     "They *won* the race, {r:didn't} *they*?\nОни выиграли гонку, да?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Знаки — наоборот",
    "head": [
     "",
     "Предложение",
     "Хвостик"
    ],
    "rows": [
     [
      "{g:+}",
      "Tom *can* ski,\nТом умеет кататься на лыжах,",
      "{r:can't} he?\nда?"
     ],
     [
      "{r:−}",
      "Tom *can't* ski,\nТом не умеет кататься на лыжах,",
      "{g:can} he?\nда?"
     ],
     [
      "{r:−}",
      "They *didn't* win,\nОни не выиграли,",
      "{g:did} they?\nправда?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mark trains every day, isn't he?",
    "good": "Mark trains every day, doesn't he?",
    "why": "Помощника нет, глагол trains — берём *does*."
   },
   {
    "bad": "You can't swim, can't you?",
    "good": "You can't swim, can you?",
    "why": "Предложение «−» → хвостик без not."
   },
   {
    "bad": "Your brother is a climber, isn't your brother?",
    "good": "Your brother is a climber, isn't he?",
    "why": "В хвостике — местоимение."
   }
  ],
  "remember": "Хвостик = *помощник + местоимение*. Нет помощника → {b:do / does / did}. Знаки противоположные: {g:+} → {r:−}, {r:−} → {g:+}.",
  "note": "Местоимение: Mark → he, Kate → she, the rope → it, the boys → they. В хвостике с not всегда сокращаем: isn't, don't, didn't.",
  "examples": [
   {
    "en": "The expedition was difficult, wasn't it?",
    "ru": "Экспедиция была трудной, правда?"
   },
   {
    "en": "You can read a map, can't you?",
    "ru": "Ты ведь умеешь читать карту?"
   },
   {
    "en": "Lucy likes rock climbing, doesn't she?",
    "ru": "Люси любит скалолазание, да?"
   },
   {
    "en": "They didn't get lost, did they?",
    "ru": "Они ведь не заблудились?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери хвостик",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "q": "Kate trains every day, ___?",
     "opts": [
      {
       "t": "doesn't she",
       "ok": true,
       "why": "Помощника нет, глагол *trains* (сейчас, she) — берём *does*; предложение «+» → *doesn't she*."
      },
      {
       "t": "isn't she",
       "why": "*is* в предложении нет. Глагол *trains* — помощник *does*: *doesn't she*."
      },
      {
       "t": "don't she",
       "why": "Для she нужен *does*, а не do: *doesn't she*."
      }
     ],
     "retry": {
      "q": "Your parents live in Scotland, ___?",
      "opts": [
       {
        "t": "don't they",
        "ok": true,
        "why": "Помощника нет, глагол *live* (сейчас, they) — берём *do*; предложение «+» → *don't they*."
       },
       {
        "t": "aren't they",
        "why": "*are* в предложении нет. Глагол *live* — помощник *do*: *don't they*."
       },
       {
        "t": "doesn't they",
        "why": "Для they нужен *do*, а не does: *don't they*."
       }
      ]
     }
    },
    {
     "q": "The boys didn't get lost, ___?",
     "opts": [
      {
       "t": "did they",
       "ok": true,
       "why": "В предложении *didn't* — это «−», значит хвостик без not: *did they*."
      },
      {
       "t": "didn't they",
       "why": "Предложение уже с not (didn't) — хвостик должен быть *без* not: *did they*."
      },
      {
       "t": "were they",
       "why": "Помощник в предложении — *did*, его и берём: *did they*."
      }
     ],
     "retry": {
      "q": "Mark won't be late, ___?",
      "opts": [
       {
        "t": "will he",
        "ok": true,
        "why": "В предложении *won't* — это «−», значит хвостик без not: *will he*."
       },
       {
        "t": "won't he",
        "why": "Предложение уже с not (won't) — хвостик должен быть *без* not: *will he*."
       },
       {
        "t": "does he",
        "why": "Помощник в предложении — *will* (won't = will not), его и берём: *will he*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой будет хвостик?",
   "hint": "Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "cols": [
      "Хвостик с not (isn't, can't…)",
      "Хвостик без not (is, can…)"
     ],
     "cards": [
      {
       "t": "You're tired, …",
       "c": 0,
       "why": "«+» → хвостик с not: aren't you?"
      },
      {
       "t": "She can't ski, …",
       "c": 1,
       "why": "«−» (can't) → хвостик без not: can she?"
      },
      {
       "t": "They climbed the hill, …",
       "c": 0,
       "why": "«+» → хвостик с not: didn't they?"
      },
      {
       "t": "He doesn't like snakes, …",
       "c": 1,
       "why": "«−» (doesn't) → хвостик без not: does he?"
      },
      {
       "t": "We'll be late, …",
       "c": 0,
       "why": "«+» → хвостик с not: won't we?"
      },
      {
       "t": "It wasn't easy, …",
       "c": 1,
       "why": "«−» (wasn't) → хвостик без not: was it?"
      }
     ],
     "why": "Предложение «+» → хвостик с not; «−» → без not.",
     "retry": {
      "cols": [
       "Хвостик с not (isn't, can't…)",
       "Хвостик без not (is, can…)"
      ],
      "cards": [
       {
        "t": "Kate is your sister, …",
        "c": 0,
        "why": "«+» → хвостик с not: isn't she?"
       },
       {
        "t": "You won't tell anyone, …",
        "c": 1,
        "why": "«−» (won't) → хвостик без not: will you?"
       },
       {
        "t": "Mark plays the drums, …",
        "c": 0,
        "why": "«+» → хвостик с not: doesn't he?"
       },
       {
        "t": "They didn't call, …",
        "c": 1,
        "why": "«−» (didn't) → хвостик без not: did they?"
       },
       {
        "t": "You can swim, …",
        "c": 0,
        "why": "«+» → хвостик с not: can't you?"
       },
       {
        "t": "The tents weren't wet, …",
        "c": 1,
        "why": "«−» (weren't) → хвостик без not: were they?"
       }
      ],
      "why": "Предложение «+» → хвостик с not; «−» → без not."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Допиши хвостик",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "q": "Sam was the captain of the team, ___?",
     "answers": [
      "wasn't he"
     ],
     "why": "В предложении *was*, «+» → *wasn't he*.",
     "wrong": [
      {
       "a": [
        "isn't he"
       ],
       "why": "Предложение в прошлом (*was*) — и хвостик с was: *wasn't he*."
      },
      {
       "a": [
        "didn't he"
       ],
       "why": "Помощник в предложении есть — *was*. Его и берём: *wasn't he*."
      },
      {
       "a": [
        "was he"
       ],
       "why": "Предложение «+» → хвостик с not: *wasn't he*."
      },
      {
       "a": [
        "wasn't Sam"
       ],
       "why": "В хвостике — местоимение: Sam → *he*."
      }
     ],
     "other": "Возьми was из предложения, добавь not и he.",
     "retry": {
      "q": "The tents were wet in the morning, ___?",
      "answers": [
       "weren't they"
      ],
      "why": "В предложении *were*, «+» → *weren't they*.",
      "wrong": [
       {
        "a": [
         "aren't they"
        ],
        "why": "Предложение в прошлом (*were*) — и хвостик с were: *weren't they*."
       },
       {
        "a": [
         "didn't they"
        ],
        "why": "Помощник в предложении есть — *were*. Его и берём: *weren't they*."
       },
       {
        "a": [
         "were they"
        ],
        "why": "Предложение «+» → хвостик с not: *weren't they*."
       },
       {
        "a": [
         "weren't the tents",
         "weren't it"
        ],
        "why": "В хвостике — местоимение: the tents → *they*."
       }
      ],
      "other": "Возьми were из предложения, добавь not и they."
     }
    },
    {
     "q": "You can read a map, ___?",
     "answers": [
      "can't you"
     ],
     "why": "В предложении *can*, «+» → *can't you*.",
     "wrong": [
      {
       "a": [
        "can you"
       ],
       "why": "Предложение «+» → хвостик с not: *can't you*."
      },
      {
       "a": [
        "don't you"
       ],
       "why": "Помощник в предложении есть — *can*. Его и берём: *can't you*."
      }
     ],
     "other": "Возьми can из предложения, добавь not и you.",
     "retry": {
      "q": "Lucy should take a warm jacket, ___?",
      "answers": [
       "shouldn't she"
      ],
      "why": "В предложении *should*, «+» → *shouldn't she*.",
      "wrong": [
       {
        "a": [
         "should she"
        ],
        "why": "Предложение «+» → хвостик с not: *shouldn't she*."
       },
       {
        "a": [
         "doesn't she"
        ],
        "why": "Помощник в предложении есть — *should*. Его и берём: *shouldn't she*."
       },
       {
        "a": [
         "shouldn't Lucy"
        ],
        "why": "В хвостике — местоимение: Lucy → *she*."
       }
      ],
      "other": "Возьми should из предложения, добавь not и she."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После экспедиции",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "names": [
      "Jenny",
      "Tom"
     ],
     "scene": "Том вернулся из похода с ночёвкой. Дженни расспрашивает его в школе.",
     "lines": [
      {
       "who": 0,
       "t": "You went on the expedition last weekend, ___?",
       "opts": [
        {
         "t": "didn't you",
         "ok": true,
         "why": "*went* — прошлое без помощника, берём *did*; «+» → *didn't you*."
        },
        {
         "t": "weren't you",
         "why": "*were* в предложении нет. Глагол *went* — помощник *did*: *didn't you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! It was hard, but great."
      },
      {
       "who": 0,
       "t": "You walked thirty kilometres, ___?",
       "opts": [
        {
         "t": "didn't you",
         "ok": true,
         "why": "*walked* — прошлое, «+» → *didn't you*."
        },
        {
         "t": "did you",
         "why": "Предложение «+» → хвостик с not: *didn't you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, and it rained all day!"
      },
      {
       "who": 0,
       "t": "Oh no! But your tent wasn't wet, ___?",
       "opts": [
        {
         "t": "was it",
         "ok": true,
         "why": "*wasn't* — это «−», значит хвостик без not: *was it*."
        },
        {
         "t": "wasn't it",
         "why": "Предложение уже с not (wasn't) — хвостик без not: *was it*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, it was fine. But Mark can't cook, ___?",
       "opts": [
        {
         "t": "can he",
         "ok": true,
         "why": "*can't* — это «−», значит хвостик без not: *can he*."
        },
        {
         "t": "can't he",
         "why": "Предложение уже с not (can't) — хвостик без not: *can he*."
        }
       ]
      }
     ],
     "why": "Помощник из предложения (или did) + местоимение; знаки противоположные.",
     "retry": {
      "names": [
       "Kate",
       "Ben"
      ],
      "scene": "Бен бежал благотворительный забег. Кейт звонит ему вечером.",
      "lines": [
       {
        "who": 0,
        "t": "You ran in the charity race today, ___?",
        "opts": [
         {
          "t": "didn't you",
          "ok": true,
          "why": "*ran* — прошлое без помощника, берём *did*; «+» → *didn't you*."
         },
         {
          "t": "weren't you",
          "why": "*were* в предложении нет. Глагол *ran* — помощник *did*: *didn't you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! I finished in two hours."
       },
       {
        "who": 0,
        "t": "You raised a lot of money, ___?",
        "opts": [
         {
          "t": "didn't you",
          "ok": true,
          "why": "*raised* — прошлое, «+» → *didn't you*."
         },
         {
          "t": "did you",
          "why": "Предложение «+» → хвостик с not: *didn't you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, three hundred pounds!"
       },
       {
        "who": 0,
        "t": "Wow! The weather wasn't too hot, ___?",
        "opts": [
         {
          "t": "was it",
          "ok": true,
          "why": "*wasn't* — это «−», значит хвостик без not: *was it*."
         },
         {
          "t": "wasn't it",
          "why": "Предложение уже с not (wasn't) — хвостик без not: *was it*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, it was perfect. You won't miss the next race, ___?",
        "opts": [
         {
          "t": "will you",
          "ok": true,
          "why": "*won't* — это «−», значит хвостик без not: *will you*."
         },
         {
          "t": "won't you",
          "why": "Предложение уже с not (won't) — хвостик без not: *will you*."
         }
        ]
       }
      ],
      "why": "Помощник из предложения (или did) + местоимение; знаки противоположные."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Подбери хвостик",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "pairs": [
      {
       "l": "Your sister is a nurse,",
       "r": "isn't she?",
       "why": "*is*, «+» → isn't she?"
      },
      {
       "l": "Mark plays the guitar,",
       "r": "doesn't he?",
       "why": "*plays* — помощник does, «+» → doesn't he?"
      },
      {
       "l": "They left early,",
       "r": "didn't they?",
       "why": "*left* — прошлое, помощник did → didn't they?"
      },
      {
       "l": "You'll help me,",
       "r": "won't you?",
       "why": "*'ll* = will, «+» → won't you?"
      },
      {
       "l": "We can't stay here,",
       "r": "can we?",
       "why": "*can't* — «−» → can we?"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The boys are ready,",
        "r": "aren't they?",
        "why": "*are*, «+» → aren't they?"
       },
       {
        "l": "Kate likes hiking,",
        "r": "doesn't she?",
        "why": "*likes* — помощник does, «+» → doesn't she?"
       },
       {
        "l": "You found the map,",
        "r": "didn't you?",
        "why": "*found* — прошлое, помощник did → didn't you?"
       },
       {
        "l": "He won't be late,",
        "r": "will he?",
        "why": "*won't* — «−» → will he?"
       },
       {
        "l": "I shouldn't go alone,",
        "r": "should I?",
        "why": "*shouldn't* — «−» → should I?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь хвостик",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "src": "The river is very deep.",
     "task": "Добавь хвостик «…, да?»",
     "answers": [
      "The river is very deep, isn't it?"
     ],
     "why": "*is*, «+» → *isn't it*; the river → it.",
     "wrong": [
      {
       "a": [
        "The river is very deep, is it?"
       ],
       "why": "Предложение «+» → хвостик с not: *isn't it*."
      },
      {
       "a": [
        "The river is very deep, doesn't it?"
       ],
       "why": "Помощник в предложении есть — *is*: *isn't it*."
      },
      {
       "a": [
        "The river is very deep, isn't the river?"
       ],
       "why": "В хвостике — местоимение: the river → *it*."
      }
     ],
     "other": "Перепиши предложение, поставь запятую и добавь isn't + it.",
     "retry": {
      "src": "The rope is strong enough.",
      "task": "Добавь хвостик «…, да?»",
      "answers": [
       "The rope is strong enough, isn't it?"
      ],
      "why": "*is*, «+» → *isn't it*; the rope → it.",
      "wrong": [
       {
        "a": [
         "The rope is strong enough, is it?"
        ],
        "why": "Предложение «+» → хвостик с not: *isn't it*."
       },
       {
        "a": [
         "The rope is strong enough, doesn't it?"
        ],
        "why": "Помощник в предложении есть — *is*: *isn't it*."
       },
       {
        "a": [
         "The rope is strong enough, isn't the rope?"
        ],
        "why": "В хвостике — местоимение: the rope → *it*."
       }
      ],
      "other": "Перепиши предложение, поставь запятую и добавь isn't + it."
     }
    },
    {
     "src": "Your friends climbed Ben Nevis.",
     "task": "Добавь хвостик «…, да?»",
     "answers": [
      "Your friends climbed Ben Nevis, didn't they?"
     ],
     "why": "*climbed* — прошлое без помощника: *did*; «+» → *didn't they*.",
     "wrong": [
      {
       "a": [
        "Your friends climbed Ben Nevis, weren't they?"
       ],
       "why": "*were* в предложении нет. Глагол *climbed* — помощник *did*: *didn't they*."
      },
      {
       "a": [
        "Your friends climbed Ben Nevis, did they?"
       ],
       "why": "Предложение «+» → хвостик с not: *didn't they*."
      },
      {
       "a": [
        "Your friends climbed Ben Nevis, don't they?"
       ],
       "why": "*climbed* — прошлое, нужен *did*: *didn't they*."
      }
     ],
     "other": "Перепиши предложение, поставь запятую и добавь didn't + they.",
     "retry": {
      "src": "Kate's brother lives in Wales.",
      "task": "Добавь хвостик «…, да?»",
      "answers": [
       "Kate's brother lives in Wales, doesn't he?"
      ],
      "why": "*lives* — сейчас, he, без помощника: *does*; «+» → *doesn't he*.",
      "wrong": [
       {
        "a": [
         "Kate's brother lives in Wales, isn't he?"
        ],
        "why": "*is* в предложении нет. Глагол *lives* — помощник *does*: *doesn't he*."
       },
       {
        "a": [
         "Kate's brother lives in Wales, doesn't she?"
        ],
        "why": "Брат — это *he*, а не she: Kate's только говорит, чей это брат."
       },
       {
        "a": [
         "Kate's brother lives in Wales, don't he?"
        ],
        "why": "Для he нужен *does*: *doesn't he*."
       }
      ],
      "other": "Перепиши предложение, поставь запятую и добавь doesn't + he."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где хвостик неправильный?",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "task": "Нажми на глагол в хвостике, если хвостик *неправильный*.",
     "text": "You're from Scotland, aren't you? Kate can swim, can't she? Tom likes maps, isn't he? They won the cup, didn't they? It wasn't cold, wasn't it?",
     "ok": [
      13,
      24
     ],
     "notes": {
      "3": "Верно: you're = you are, «+» → aren't you.",
      "8": "Верно: can, «+» → can't she.",
      "19": "Верно: won — прошлое, «+» → didn't they."
     },
     "why": "Неверны два хвостика. Правильно: *Tom likes maps, doesn't he?* (помощник does) и *It wasn't cold, was it?* («−» → хвостик без not).",
     "retry": {
      "task": "Нажми на глагол в хвостике, если хвостик *неправильный*.",
      "text": "Your dad is a pilot, isn't he? You didn't see the bear, didn't you? Lucy will come, won't she? The boys play rugby, aren't they? We should go now, shouldn't we?",
      "ok": [
       12,
       23
      ],
      "notes": {
       "5": "Верно: is, «+» → isn't he.",
       "17": "Верно: will, «+» → won't she.",
       "29": "Верно: should, «+» → shouldn't we."
      },
      "why": "Неверны два хвостика. Правильно: *You didn't see the bear, did you?* («−» → без not) и *The boys play rugby, don't they?* (помощник do)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "s": "Mark lives near the lake, isn't he?",
     "bad": 5,
     "fix": [
      "doesn't"
     ],
     "why": "*lives* — сейчас, he, без помощника: *doesn't he*.",
     "wrong": [
      {
       "a": [
        "don't"
       ],
       "why": "Для he нужен *does*: *doesn't*."
      }
     ],
     "pick": {
      "1": "*lives* на месте. Ошибка — в хвостике."
     },
     "retry": {
      "s": "Your cousins play tennis, aren't they?",
      "bad": 4,
      "fix": [
       "don't"
      ],
      "why": "*play* — сейчас, they, без помощника: *don't they*.",
      "wrong": [
       {
        "a": [
         "doesn't"
        ],
        "why": "Для they нужен *do*: *don't*."
       }
      ],
      "pick": {
       "2": "*play* на месте. Ошибка — в хвостике."
      }
     }
    },
    {
     "s": "Lucy can't come today, can't she?",
     "bad": 4,
     "fix": [
      "can"
     ],
     "why": "Предложение «−» (can't) → хвостик без not: *can she*.",
     "wrong": [
      {
       "a": [
        "does"
       ],
       "why": "Помощник в предложении — *can*: *can she*."
      }
     ],
     "pick": {
      "1": "Первое *can't* на месте: Люси не может прийти. Ошибка — в хвостике."
     },
     "retry": {
      "s": "They weren't at home, weren't they?",
      "bad": 4,
      "fix": [
       "were"
      ],
      "why": "Предложение «−» (weren't) → хвостик без not: *were they*.",
      "wrong": [
       {
        "a": [
         "did"
        ],
        "why": "Помощник в предложении — *were*: *were they*."
       }
      ],
      "pick": {
       "1": "Первое *weren't* на месте: их не было дома. Ошибка — в хвостике."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Сначала всё предложение, потом хвостик: помощник с not + местоимение. Одно слово лишнее.",
   "items": [
    {
     "ru": "Ты ведь умеешь пользоваться компасом, да?",
     "words": [
      "you",
      "can",
      "use",
      "a",
      "compass",
      "can't",
      "you"
     ],
     "extra": [
      "don't"
     ],
     "answer": "You can use a compass, can't you?",
     "why": "*can*, «+» → *can't you*.",
     "extraWhy": {
      "don't": "Помощник в предложении — *can*, поэтому хвостик *can't you*, а не don't you."
     },
     "wrong": [],
     "other": "Начни с You can use a compass, в конце — can't you.",
     "retry": {
      "ru": "Ты ведь умеешь ставить палатку, да?",
      "words": [
       "you",
       "can",
       "put",
       "up",
       "a",
       "tent",
       "can't",
       "you"
      ],
      "extra": [
       "don't"
      ],
      "answer": "You can put up a tent, can't you?",
      "why": "*can*, «+» → *can't you*.",
      "extraWhy": {
       "don't": "Помощник в предложении — *can*, поэтому хвостик *can't you*, а не don't you."
      },
      "wrong": [],
      "other": "Начни с You can put up a tent, в конце — can't you."
     }
    },
    {
     "ru": "Они ведь вчера выиграли, да?",
     "words": [
      "they",
      "won",
      "yesterday",
      "didn't",
      "they"
     ],
     "extra": [
      "weren't"
     ],
     "answer": "They won yesterday, didn't they?",
     "why": "*won* — прошлое без помощника: *didn't they*.",
     "extraWhy": {
      "weren't": "*were* в предложении нет. *won* — прошлое, помощник *did*: didn't they."
     },
     "wrong": [],
     "other": "Начни с They won yesterday, в конце — didn't they.",
     "retry": {
      "ru": "Она ведь вчера ходила в поход, да?",
      "words": [
       "she",
       "went",
       "hiking",
       "yesterday",
       "didn't",
       "she"
      ],
      "extra": [
       "wasn't"
      ],
      "answer": "She went hiking yesterday, didn't she?",
      "why": "*went* — прошлое без помощника: *didn't she*.",
      "extraWhy": {
       "wasn't": "*was* в предложении нет. *went* — прошлое, помощник *did*: didn't she."
      },
      "wrong": [],
      "other": "Начни с She went hiking yesterday, в конце — didn't she."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Хвостик = *помощник из предложения + местоимение*. Есть is, was, can, will, should — берём его. Нет помощника — *do / does / did*. Знаки противоположные: предложение «+» → хвостик с not; предложение «−» → хвостик без not.",
   "items": [
    {
     "q": "Правильный ли хвостик?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The mountain is very high, isn't it?",
       "ok": true,
       "why": "Всё верно: is, «+» → isn't it.",
       "brief": "is → isn't it."
      },
      {
       "s": "Ben likes camping, isn't he?",
       "ok": false,
       "why": "*likes* — помощник does: Ben likes camping, *doesn't he*?",
       "brief": "likes → doesn't he."
      },
      {
       "s": "You didn't forget the torch, did you?",
       "ok": true,
       "why": "Всё верно: didn't — «−» → did you.",
       "brief": "«−» → без not."
      },
      {
       "s": "Kate can't ski, can't she?",
       "ok": false,
       "why": "Предложение «−» → хвостик без not: Kate can't ski, *can she*?",
       "brief": "«−» → без not."
      },
      {
       "s": "The guides were very helpful, weren't they?",
       "ok": true,
       "why": "Всё верно: were, «+» → weren't they.",
       "brief": "were → weren't they."
      },
      {
       "s": "Your sister works in a hospital, doesn't your sister?",
       "ok": false,
       "why": "В хвостике — местоимение: …, *doesn't she*?",
       "brief": "Местоимение: she."
      }
     ],
     "why": "Помощник из предложения (или do / does / did) + местоимение; знаки противоположные.",
     "retry": {
      "q": "Правильный ли хвостик?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The lake was frozen, wasn't it?",
        "ok": true,
        "why": "Всё верно: was, «+» → wasn't it.",
        "brief": "was → wasn't it."
       },
       {
        "s": "Your friends live in York, aren't they?",
        "ok": false,
        "why": "*live* — помощник do: Your friends live in York, *don't they*?",
        "brief": "live → don't they."
       },
       {
        "s": "Mark won't forget, will he?",
        "ok": true,
        "why": "Всё верно: won't — «−» → will he.",
        "brief": "«−» → без not."
       },
       {
        "s": "They didn't win, didn't they?",
        "ok": false,
        "why": "Предложение «−» → хвостик без not: They didn't win, *did they*?",
        "brief": "«−» → без not."
       },
       {
        "s": "You should drink more water, shouldn't you?",
        "ok": true,
        "why": "Всё верно: should, «+» → shouldn't you.",
        "brief": "should → shouldn't you."
       },
       {
        "s": "Lucy found the way, didn't Lucy?",
        "ok": false,
        "why": "В хвостике — местоимение: …, *didn't she*?",
        "brief": "Местоимение: she."
       }
      ],
      "why": "Помощник из предложения (или do / does / did) + местоимение; знаки противоположные."
     }
    }
   ]
  }
 ]
};
