/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-reported-speech-time",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech",
 "title": "Reported Speech: now → then, yesterday → the day before; he says…",
 "memo": {
  "rule": "Пересказываем *позже и в другом месте*? Тогда вместе со временем глагола меняем и слова времени и места: now → then, here → there… А если пересказ начинается с *says* (говорит сейчас), время *не меняем*.",
  "table": {
   "head": [
    "Прямая речь",
    "Пересказ с said"
   ],
   "rows": [
    [
     "{b:now}\nсейчас",
     "{o:then}\nтогда"
    ],
    [
     "{b:today}\nсегодня",
     "{o:that day}\nв тот день"
    ],
    [
     "{b:yesterday}\nвчера",
     "{o:the day before} / {o:the previous day}\nнакануне"
    ],
    [
     "{b:tomorrow}\nзавтра",
     "{o:the next day} / {o:the following day}\nна следующий день"
    ],
    [
     "{b:this week}\nна этой неделе",
     "{o:that week}\nна той неделе"
    ],
    [
     "{b:last week}\nна прошлой неделе",
     "{o:the week before} / {o:the previous week}\nна предыдущей неделе"
    ],
    [
     "{b:next week}\nна следующей неделе",
     "{o:the week after} / {o:the following week}\nна следующей неделе (после той)"
    ],
    [
     "two days {b:ago}\nдва дня назад",
     "two days {o:before}\nза два дня до того"
    ],
    [
     "{b:here}\nздесь",
     "{o:there}\nтам"
    ]
   ]
  },
  "tables": [
   {
    "title": "says или said?",
    "head": [
     "",
     "Пример",
     "Время глагола"
    ],
    "rows": [
     [
      "{g:says}\nговорит сейчас",
      "Anna {g:says} she {b:is} tired.\nАнна говорит, что устала.",
      "{g:не меняется}"
     ],
     [
      "{o:said}\nсказала раньше",
      "Anna {o:said} she {o:was} tired.\nАнна сказала, что устала.",
      "{o:шаг назад}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Anna said she had arrived two days ago.",
    "good": "Anna said she had arrived two days before.",
    "why": "ago → before."
   },
   {
    "bad": "Kate said she was leaving tomorrow.",
    "good": "Kate said she was leaving the next day.",
    "why": "Пересказываем позже: tomorrow → the next day."
   },
   {
    "bad": "Listen! Tom says he was hungry.",
    "good": "Listen! Tom says he is hungry.",
    "why": "says — говорит сейчас, время не меняем."
   }
  ],
  "remember": "{g:says} → время и слова как были. {o:said} → время на шаг назад, и now, today, here… тоже меняются.",
  "note": "В заданиях пересказ с said — всегда позже и в другом месте, поэтому now, today, here меняем.",
  "examples": [
   {
    "en": "Kate said she had arrived in London the day before.",
    "ru": "Кейт сказала, что приехала в Лондон накануне."
   },
   {
    "en": "Ben said he would visit the museum the next day.",
    "ru": "Бен сказал, что пойдёт в музей на следующий день."
   },
   {
    "en": "Lucy said she had been there two years before.",
    "ru": "Люси сказала, что была там за два года до этого."
   },
   {
    "en": "Mum says dinner is ready.",
    "ru": "Мама говорит, что ужин готов."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что чем заменить?",
   "say": "Пересказываем через неделю и в другом месте. Соедини слово из прямой речи с его заменой.",
   "hint": "В пересказе «сегодня» становится «в тот день», «здесь» — «там», «назад» — «до того».",
   "items": [
    {
     "pairs": [
      {
       "l": "now",
       "r": "then",
       "why": "*now* («сейчас») → *then* («тогда»)."
      },
      {
       "l": "today",
       "r": "that day",
       "why": "*today* («сегодня») → *that day* («в тот день»)."
      },
      {
       "l": "yesterday",
       "r": "the day before",
       "why": "*yesterday* («вчера») → *the day before* («накануне»)."
      },
      {
       "l": "tomorrow",
       "r": "the next day",
       "why": "*tomorrow* («завтра») → *the next day* («на следующий день»)."
      },
      {
       "l": "two days ago",
       "r": "two days before",
       "why": "*ago* («назад») → *before* («до того»)."
      },
      {
       "l": "here",
       "r": "there",
       "why": "*here* («здесь») → *there* («там»)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "this week",
        "r": "that week",
        "why": "*this week* → *that week* («на той неделе»)."
       },
       {
        "l": "last week",
        "r": "the previous week",
        "why": "*last week* («на прошлой неделе») → *the previous week* (или the week before)."
       },
       {
        "l": "next week",
        "r": "the following week",
        "why": "*next week* → *the following week* (или the week after)."
       },
       {
        "l": "yesterday",
        "r": "the previous day",
        "why": "*yesterday* → *the previous day* (или the day before)."
       },
       {
        "l": "tomorrow",
        "r": "the following day",
        "why": "*tomorrow* → *the following day* (или the next day)."
       },
       {
        "l": "today",
        "r": "that day",
        "why": "*today* → *that day*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "say": "Пересказываем через неделю и в другом месте.",
   "hint": "now → then, here → there, ago → before, yesterday → the day before, tomorrow → the next day.",
   "items": [
    {
     "q": "\"I'm flying to Paris tomorrow,\" said Kate. → Kate said she was flying to Paris ___.",
     "opts": [
      {
       "t": "the next day",
       "ok": true,
       "why": "*tomorrow* в пересказе → *the next day* (или the following day)."
      },
      {
       "t": "tomorrow",
       "why": "Пересказываем позже — «завтра» Кейт уже прошло. tomorrow → *the next day*."
      },
      {
       "t": "the day before",
       "why": "*the day before* — «накануне», это замена для yesterday. Для tomorrow — *the next day*."
      }
     ],
     "retry": {
      "q": "\"I got back from Scotland yesterday,\" said Tom. → Tom said he had got back from Scotland ___.",
      "opts": [
       {
        "t": "the day before",
        "ok": true,
        "why": "*yesterday* в пересказе → *the day before* (или the previous day)."
       },
       {
        "t": "yesterday",
        "why": "Пересказываем позже, поэтому yesterday → *the day before*."
       },
       {
        "t": "the next day",
        "why": "*the next day* — «на следующий день», это замена для tomorrow. Для yesterday — *the day before*."
       }
      ]
     }
    },
    {
     "q": "\"I'm staying here for a week,\" said Ben. → Ben said he was staying ___ for a week.",
     "opts": [
      {
       "t": "there",
       "ok": true,
       "why": "*here* («здесь») в пересказе → *there* («там»)."
      },
      {
       "t": "here",
       "why": "Пересказываем в другом месте: here → *there*."
      },
      {
       "t": "then",
       "why": "*then* — «тогда», это о времени. Для места: here → *there*."
      }
     ],
     "retry": {
      "q": "\"I'm very busy now,\" said Anna. → Anna said she was very busy ___.",
      "opts": [
       {
        "t": "then",
        "ok": true,
        "why": "*now* («сейчас») в пересказе → *then* («тогда»)."
       },
       {
        "t": "now",
        "why": "Пересказываем позже: now → *then*."
       },
       {
        "t": "there",
        "why": "*there* — «там», это о месте. Для времени: now → *then*."
       }
      ]
     }
    },
    {
     "q": "\"I moved to London ten years ago,\" said Mr Hill. → Mr Hill said he had moved to London ten years ___.",
     "opts": [
      {
       "t": "before",
       "ok": true,
       "why": "*ago* в пересказе → *before*: ten years before — «за десять лет до того»."
      },
      {
       "t": "ago",
       "why": "В пересказе ago меняем на *before*."
      },
      {
       "t": "after",
       "why": "*after* — «после». ago («назад») меняем на *before*."
      }
     ],
     "retry": {
      "q": "\"We arrived three days ago,\" said Lucy. → Lucy said they had arrived three days ___.",
      "opts": [
       {
        "t": "before",
        "ok": true,
        "why": "*ago* в пересказе → *before*."
       },
       {
        "t": "ago",
        "why": "В пересказе ago меняем на *before*."
       },
       {
        "t": "after",
        "why": "*after* — «после». ago («назад») меняем на *before*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "says или said?",
   "say": "Как начинается пересказ? Разложи начала по столбикам.",
   "hint": "Если пересказ начинается с says / tells (настоящее время) — время глагола остаётся. С said / told — шаг назад.",
   "items": [
    {
     "cols": [
      "Время не меняется",
      "Время — шаг назад"
     ],
     "why": "says / tells (говорит сейчас) — время глагола не меняем. said / told (сказал раньше) — шаг назад.",
     "cards": [
      {
       "t": "Anna says…",
       "c": 0,
       "why": "*says* — говорит сейчас (Present Simple), время глагола не меняем."
      },
      {
       "t": "Anna said…",
       "c": 1,
       "why": "*said* — сказал раньше (Past Simple), время делает шаг назад."
      },
      {
       "t": "My friend tells me…",
       "c": 0,
       "why": "*tells* — говорит сейчас (Present Simple), время глагола не меняем."
      },
      {
       "t": "Tom told me…",
       "c": 1,
       "why": "*told* — сказал раньше (Past Simple), время делает шаг назад."
      },
      {
       "t": "The guide says…",
       "c": 0,
       "why": "*says* — говорит сейчас (Present Simple), время глагола не меняем."
      },
      {
       "t": "The guide said…",
       "c": 1,
       "why": "*said* — сказал раньше (Past Simple), время делает шаг назад."
      }
     ],
     "retry": {
      "cols": [
       "Время не меняется",
       "Время — шаг назад"
      ],
      "why": "says / tells (говорит сейчас) — время глагола не меняем. said / told (сказал раньше) — шаг назад.",
      "cards": [
       {
        "t": "Dad says…",
        "c": 0,
        "why": "*says* — говорит сейчас (Present Simple), время глагола не меняем."
       },
       {
        "t": "Dad said…",
        "c": 1,
        "why": "*said* — сказал раньше (Past Simple), время делает шаг назад."
       },
       {
        "t": "Kate tells us…",
        "c": 0,
        "why": "*tells* — говорит сейчас (Present Simple), время глагола не меняем."
       },
       {
        "t": "Kate told us…",
        "c": 1,
        "why": "*told* — сказал раньше (Past Simple), время делает шаг назад."
       },
       {
        "t": "The teacher says…",
        "c": 0,
        "why": "*says* — говорит сейчас (Present Simple), время глагола не меняем."
       },
       {
        "t": "The pilot said…",
        "c": 1,
        "why": "*said* — сказал раньше (Past Simple), время делает шаг назад."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слова времени",
   "say": "Пересказываем через неделю. Если подходят два варианта, засчитаем любой.",
   "hint": "today → that day, yesterday → the day before, tomorrow → the next day, this week → that week, last week → the week before, next week → the week after.",
   "items": [
    {
     "q": "\"I'm meeting my host family today,\" said Anna. → Anna said she was meeting her host family ___.",
     "answers": [
      "that day"
     ],
     "why": "*today* в пересказе → *that day* («в тот день»).",
     "wrong": [
      {
       "a": [
        "today"
       ],
       "why": "Пересказываем позже: today → *that day*."
      },
      {
       "a": [
        "the day before",
        "the next day",
        "the previous day",
        "the following day"
       ],
       "why": "Это замены для yesterday и tomorrow. Для today — *that day*."
      },
      {
       "a": [
        "this day"
       ],
       "why": "Говорим *that day* — «в тот день»."
      }
     ],
     "other": "Два слова: замена для today.",
     "retry": {
      "q": "\"We're going to the theatre this week,\" said the girls. → The girls said they were going to the theatre ___.",
      "answers": [
       "that week"
      ],
      "why": "*this week* в пересказе → *that week* («на той неделе»).",
      "wrong": [
       {
        "a": [
         "this week"
        ],
        "why": "Пересказываем позже: this week → *that week*."
       },
       {
        "a": [
         "the week before",
         "the week after",
         "the previous week",
         "the following week"
        ],
        "why": "Это замены для last week и next week. Для this week — *that week*."
       }
      ],
      "other": "Два слова: замена для this week."
     }
    },
    {
     "q": "\"I lost my wallet yesterday,\" said Tom. → Tom said he had lost his wallet ___.",
     "answers": [
      "the day before",
      "the previous day"
     ],
     "why": "*yesterday* в пересказе → *the day before* или *the previous day* («накануне»).",
     "wrong": [
      {
       "a": [
        "yesterday"
       ],
       "why": "Пересказываем позже: yesterday → *the day before*."
      },
      {
       "a": [
        "the next day",
        "the following day"
       ],
       "why": "Это «на следующий день» — замена для tomorrow. Для yesterday — *the day before*."
      },
      {
       "a": [
        "day before"
       ],
       "why": "Не теряй *the*: the day before."
      }
     ],
     "other": "Три слова: замена для yesterday.",
     "retry": {
      "q": "\"I visited Edinburgh last week,\" said Kate. → Kate said she had visited Edinburgh ___.",
      "answers": [
       "the week before",
       "the previous week"
      ],
      "why": "*last week* в пересказе → *the week before* или *the previous week*.",
      "wrong": [
       {
        "a": [
         "last week"
        ],
        "why": "Пересказываем позже: last week → *the week before*."
       },
       {
        "a": [
         "the week after",
         "the following week",
         "next week"
        ],
        "why": "Это про следующую неделю — замена для next week (а next week — слово из прямой речи). Для last week — *the week before*."
       }
      ],
      "other": "Три слова: замена для last week."
     }
    },
    {
     "q": "\"I'll call you tomorrow,\" Ben said to me. → Ben said he would call me ___.",
     "answers": [
      "the next day",
      "the following day"
     ],
     "why": "*tomorrow* в пересказе → *the next day* или *the following day*.",
     "wrong": [
      {
       "a": [
        "tomorrow"
       ],
       "why": "Пересказываем позже: tomorrow → *the next day*."
      },
      {
       "a": [
        "the day before",
        "the previous day"
       ],
       "why": "Это «накануне» — замена для yesterday. Для tomorrow — *the next day*."
      },
      {
       "a": [
        "next day"
       ],
       "why": "Не теряй *the*: the next day."
      }
     ],
     "other": "Три слова: замена для tomorrow.",
     "retry": {
      "q": "\"We're leaving next week,\" said Mr and Mrs Hill. → Mr and Mrs Hill said they were leaving ___.",
      "answers": [
       "the week after",
       "the following week"
      ],
      "why": "*next week* в пересказе → *the week after* или *the following week*.",
      "wrong": [
       {
        "a": [
         "next week"
        ],
        "why": "Пересказываем позже: next week → *the following week*."
       },
       {
        "a": [
         "the week before",
         "the previous week"
        ],
        "why": "Это замена для last week. Для next week — *the following week*."
       }
      ],
      "other": "Три слова: замена для next week."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Передай, что она говорит",
   "hint": "Слова передают сразу, с *says* — время глагола не меняем.",
   "items": [
    {
     "names": [
      "Lucy",
      "Tom"
     ],
     "scene": "Том говорит по телефону с Анной и тут же передаёт её слова Люси.",
     "lines": [
      {
       "who": 0,
       "t": "Is that Anna? What does she say?"
      },
      {
       "who": 1,
       "t": "She says she ___ on the train.",
       "opts": [
        {
         "t": "is",
         "why": "Анна говорит сейчас: \"I'm on the train.\" С says время не меняем: *is*.",
         "ok": true
        },
        {
         "t": "was",
         "why": "says — говорит сейчас, шаг назад не нужен: she *is* on the train."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is her train late?"
      },
      {
       "who": 1,
       "t": "A bit. She says it ___ in ten minutes.",
       "opts": [
        {
         "t": "will arrive",
         "why": "Анна говорит: \"It will arrive in ten minutes.\" С says will не меняется.",
         "ok": true
        },
        {
         "t": "would arrive",
         "why": "would нужен после said. С says остаётся *will*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Has she had lunch?"
      },
      {
       "who": 1,
       "t": "Yes, she says she ___ a sandwich on the train.",
       "opts": [
        {
         "t": "has had",
         "why": "Анна говорит: \"I've had a sandwich.\" С says Present Perfect не меняется: *has had*.",
         "ok": true
        },
        {
         "t": "had had",
         "why": "Past Perfect нужен после said. С says остаётся *has had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Tell her we're coming to meet her."
      }
     ],
     "why": "says — говорит сейчас, поэтому время глагола не меняем: is, will arrive, has had.",
     "retry": {
      "names": [
       "Ben",
       "Kate"
      ],
      "scene": "Кейт читает Бену сообщение от гида — оно только что пришло.",
      "lines": [
       {
        "who": 0,
        "t": "What does the guide say?"
       },
       {
        "who": 1,
        "t": "He says the tour ___ at ten.",
        "opts": [
         {
          "t": "starts",
          "why": "Гид пишет: \"The tour starts at ten.\" С says время не меняем: *starts*.",
          "ok": true
         },
         {
          "t": "started",
          "why": "says — пишет сейчас, шаг назад не нужен: the tour *starts*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where do we meet him?"
       },
       {
        "who": 1,
        "t": "He says he ___ for us outside the museum.",
        "opts": [
         {
          "t": "will wait",
          "why": "Гид пишет: \"I'll wait for you outside the museum.\" С says will не меняется.",
          "ok": true
         },
         {
          "t": "would wait",
          "why": "would нужен после said. С says остаётся *will*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do we need tickets?"
       },
       {
        "who": 1,
        "t": "No, he says he ___ them already.",
        "opts": [
         {
          "t": "has bought",
          "why": "Гид пишет: \"I've bought them already.\" С says остаётся *has bought*.",
          "ok": true
         },
         {
          "t": "had bought",
          "why": "Past Perfect нужен после said. С says остаётся *has bought*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Perfect!"
       }
      ],
      "why": "says — говорит сейчас, поэтому время глагола не меняем: starts, will wait, has bought."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "С said — шаг назад во времени и замена now, here, ago… С says — всё остаётся как было, меняется только местоимение.",
   "items": [
    {
     "src": "\"I'm tired now,\" said Ben. → Ben said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Ben said that he was tired then.",
      "Ben said he was tired then."
     ],
     "why": "am → *was*, now → *then*.",
     "wrong": [
      {
       "a": [
        "Ben said that he was tired now.",
        "Ben said he was tired now."
       ],
       "why": "Пересказываем позже: now → *then*."
      },
      {
       "a": [
        "Ben said that he is tired then.",
        "Ben said he is tired then.",
        "Ben said that he is tired now.",
        "Ben said he is tired now."
       ],
       "why": "После said время делает шаг назад: am → *was*."
      }
     ],
     "other": "Ben said (that) he was …",
     "retry": {
      "src": "\"I'm busy now,\" said Kate. → Kate said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Kate said that she was busy then.",
       "Kate said she was busy then."
      ],
      "why": "am → *was*, now → *then*.",
      "wrong": [
       {
        "a": [
         "Kate said that she was busy now.",
         "Kate said she was busy now."
        ],
        "why": "Пересказываем позже: now → *then*."
       },
       {
        "a": [
         "Kate said that she is busy then.",
         "Kate said she is busy then.",
         "Kate said that she is busy now.",
         "Kate said she is busy now."
        ],
        "why": "После said время делает шаг назад: am → *was*."
       }
      ],
      "other": "Kate said (that) she was …"
     }
    },
    {
     "src": "\"I'm waiting for you here,\" Lucy said to me. → Lucy said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Lucy said that she was waiting for me there.",
      "Lucy said she was waiting for me there."
     ],
     "why": "'m waiting → *was waiting*, you → *me*, here → *there*.",
     "wrong": [
      {
       "a": [
        "Lucy said that she was waiting for me here.",
        "Lucy said she was waiting for me here."
       ],
       "why": "Пересказываем в другом месте: here → *there*."
      },
      {
       "a": [
        "Lucy said that she was waiting for you there.",
        "Lucy said she was waiting for you there."
       ],
       "why": "Люси говорила мне — значит, you → *me*."
      }
     ],
     "other": "Lucy said (that) she was waiting …",
     "retry": {
      "src": "\"We're having a great time here,\" said the boys. → The boys said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "The boys said that they were having a great time there.",
       "The boys said they were having a great time there."
      ],
      "why": "'re having → *were having*, we → *they*, here → *there*.",
      "wrong": [
       {
        "a": [
         "The boys said that they were having a great time here.",
         "The boys said they were having a great time here."
        ],
        "why": "Пересказываем в другом месте: here → *there*."
       },
       {
        "a": [
         "The boys said that they are having a great time there.",
         "The boys said they are having a great time there.",
         "The boys said that they are having a great time here.",
         "The boys said they are having a great time here."
        ],
        "why": "После said время делает шаг назад: are having → *were having*."
       }
      ],
      "other": "The boys said (that) they were …"
     }
    },
    {
     "src": "\"I arrived in London two days ago,\" said Anna. → Anna said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Anna said that she had arrived in London two days before.",
      "Anna said she had arrived in London two days before."
     ],
     "why": "arrived → *had arrived*, ago → *before*.",
     "wrong": [
      {
       "a": [
        "Anna said that she had arrived in London two days ago.",
        "Anna said she had arrived in London two days ago."
       ],
       "why": "Пересказываем позже: ago → *before*."
      },
      {
       "a": [
        "Anna said that she arrived in London two days before.",
        "Anna said she arrived in London two days before."
       ],
       "why": "Past Simple после said → Past Perfect: *had arrived*."
      }
     ],
     "other": "Anna said (that) she had arrived …",
     "retry": {
      "src": "\"I started learning English five years ago,\" said Tom. → Tom said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Tom said that he had started learning English five years before.",
       "Tom said he had started learning English five years before."
      ],
      "why": "started → *had started*, ago → *before*.",
      "wrong": [
       {
        "a": [
         "Tom said that he had started learning English five years ago.",
         "Tom said he had started learning English five years ago."
        ],
        "why": "Пересказываем позже: ago → *before*."
       },
       {
        "a": [
         "Tom said that he started learning English five years before.",
         "Tom said he started learning English five years before."
        ],
        "why": "Past Simple после said → Past Perfect: *had started*."
       }
      ],
      "other": "Tom said (that) he had started …"
     }
    },
    {
     "src": "\"I'm hungry.\" (Бен говорит это прямо сейчас) → Ben says …",
     "task": "Передай слова сразу, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Ben says that he is hungry.",
      "Ben says that he's hungry.",
      "Ben says he is hungry.",
      "Ben says he's hungry."
     ],
     "why": "says — говорит сейчас, время не меняем: *he is hungry*. Меняется только I → he.",
     "wrong": [
      {
       "a": [
        "Ben says that he was hungry.",
        "Ben says he was hungry."
       ],
       "why": "С says шаг назад не нужен: he *is* hungry."
      },
      {
       "a": [
        "Ben says that I am hungry.",
        "Ben says that I'm hungry.",
        "Ben says I am hungry.",
        "Ben says I'm hungry."
       ],
       "why": "Бен говорит о себе — значит, I → *he*."
      }
     ],
     "other": "Ben says (that) he …",
     "retry": {
      "src": "\"I love London.\" (Кейт пишет это прямо сейчас) → Kate says …",
      "task": "Передай слова сразу, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Kate says that she loves London.",
       "Kate says she loves London."
      ],
      "why": "says — говорит сейчас, время не меняем: *she loves*. Меняется только I → she.",
      "wrong": [
       {
        "a": [
         "Kate says that she loved London.",
         "Kate says she loved London."
        ],
        "why": "С says шаг назад не нужен: she *loves* London."
       },
       {
        "a": [
         "Kate says that she love London.",
         "Kate says she love London."
        ],
        "why": "She — она одна: *loves*, с -s."
       },
       {
        "a": [
         "Kate says that I love London.",
         "Kate says I love London."
        ],
        "why": "Кейт говорит о себе — значит, I → *she*."
       }
      ],
      "other": "Kate says (that) she …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди замены",
   "hint": "Ищи слова, которыми заменили now, here, ago, yesterday, tomorrow. Слова рассказчика (когда звонили, писали) не отмечай.",
   "items": [
    {
     "task": "Анна звонила из Лондона. Нажми на все слова времени и места, которые появились при пересказе вместо её now, here, ago, tomorrow.",
     "text": "Anna phoned me last month. She said she was in London then. She said she had arrived there three days before. She said she would go to Oxford the next day.",
     "ok": [
      11,
      17,
      20,
      28,
      29,
      30
     ],
     "notes": {
      "3": "*last month* — слова рассказчика: когда Анна звонила. В её словах этого не было.",
      "4": "*last month* — слова рассказчика: когда Анна звонила. В её словах этого не было."
     },
     "why": "Замены: then (вместо now), there (вместо here), before (вместо ago), the next day (вместо tomorrow).",
     "retry": {
      "task": "Том писал из Шотландии. Нажми на все слова времени и места, которые появились при пересказе вместо его now, here, yesterday, next week.",
      "text": "Tom wrote to me in May. He said he was very busy then. He said he had visited a castle the day before. He said he would stay there until the following week.",
      "ok": [
       12,
       20,
       21,
       22,
       28,
       30,
       31,
       32
      ],
      "notes": {
       "4": "*in May* — слова рассказчика: когда Том писал. В его письме этого не было.",
       "5": "*in May* — слова рассказчика: когда Том писал. В его письме этого не было."
      },
      "why": "Замены: then (вместо now), the day before (вместо yesterday), there (вместо here), the following week (вместо next week)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "С said меняем слова времени и места (now, here, ago). С says время глагола не меняем.",
   "items": [
    {
     "s": "Anna said she had arrived in London two days ago.",
     "bad": 9,
     "fix": [
      "before"
     ],
     "why": "В пересказе с said ago → *before*.",
     "wrong": [
      {
       "a": [
        "after"
       ],
       "why": "*after* — «после». Вместо ago — *before*."
      }
     ],
     "retry": {
      "s": "Tom said he had moved to London ten years ago.",
      "bad": 9,
      "fix": [
       "before"
      ],
      "why": "В пересказе с said ago → *before*.",
      "wrong": [
       {
        "a": [
         "after"
        ],
        "why": "*after* — «после». Вместо ago — *before*."
       }
      ]
     }
    },
    {
     "s": "Kate said she was very tired now.",
     "bad": 6,
     "fix": [
      "then"
     ],
     "why": "Пересказываем позже: now → *then*.",
     "wrong": [
      {
       "a": [
        "there"
       ],
       "why": "*there* — «там», о месте. «Тогда» — *then*."
      }
     ],
     "retry": {
      "s": "Ben said he was staying here for a week.",
      "bad": 5,
      "fix": [
       "there"
      ],
      "why": "Пересказываем в другом месте: here → *there*.",
      "wrong": [
       {
        "a": [
         "then"
        ],
        "why": "*then* — «тогда», о времени. «Там» — *there*."
       }
      ]
     }
    },
    {
     "s": "Listen! Dad says dinner was ready.",
     "bad": 4,
     "fix": [
      "is"
     ],
     "why": "says — говорит сейчас, время не меняем: dinner *is* ready.",
     "wrong": [
      {
       "a": [
        "were"
       ],
       "why": "Dinner — один: *is*."
      }
     ],
     "retry": {
      "s": "Look, Lucy has texted me. She says she was at the station.",
      "bad": 8,
      "fix": [
       "is"
      ],
      "why": "says — пишет сейчас, время не меняем: she *is* at the station.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "She — она одна: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "С said пересказываем позже: меняем время и слова now, today, yesterday, tomorrow, ago, here. С says ничего не сдвигаем.",
   "items": [
    {
     "q": "Верно ли пересказаны слова героя? (said — пересказ через неделю, says — прямо сейчас)",
     "labels": [
      "Верно",
      "Ошибка"
     ],
     "why": "said → шаг назад и замена слов времени и места; says → время то же.",
     "rows": [
      {
       "s": "Kate: \"I'm tired now.\" → Kate said she was tired then.",
       "ok": true,
       "why": "am → was, now → then — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Tom: \"I saw Lucy yesterday.\" → Tom said he had seen Lucy yesterday.",
       "ok": false,
       "why": "yesterday → *the day before*: Tom said he had seen Lucy the day before.",
       "brief": "Нужно the day before."
      },
      {
       "s": "Ben: \"I'll call you tomorrow.\" → Ben said he would call me the next day.",
       "ok": true,
       "why": "will → would, tomorrow → the next day — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Anna: \"I'm happy.\" → Anna says she was happy.",
       "ok": false,
       "why": "says — говорит сейчас, время не меняем: Anna says she *is* happy.",
       "brief": "Нужно is."
      },
      {
       "s": "Lucy: \"I left Moscow a week ago.\" → Lucy said she had left Moscow a week before.",
       "ok": true,
       "why": "left → had left, ago → before — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Mr Hill: \"I live here.\" → Mr Hill said he lived here.",
       "ok": false,
       "why": "Пересказываем в другом месте: here → *there*.",
       "brief": "Нужно there."
      }
     ],
     "retry": {
      "q": "Верно ли пересказаны слова героя? (said — пересказ через неделю, says — прямо сейчас)",
      "labels": [
       "Верно",
       "Ошибка"
      ],
      "why": "said → шаг назад и замена слов времени и места; says → время то же.",
      "rows": [
       {
        "s": "Ben: \"I'm busy today.\" → Ben said he was busy that day.",
        "ok": true,
        "why": "am → was, today → that day — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Kate: \"I'm leaving tomorrow.\" → Kate said she was leaving tomorrow.",
        "ok": false,
        "why": "tomorrow → *the next day*: Kate said she was leaving the next day.",
        "brief": "Нужно the next day."
       },
       {
        "s": "Tom: \"I'm lost.\" → Tom says he is lost.",
        "ok": true,
        "why": "says — время не меняем: he is lost. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Anna: \"I met Lucy two years ago.\" → Anna said she had met Lucy two years ago.",
        "ok": false,
        "why": "ago → *before*: two years before.",
        "brief": "Нужно before."
       },
       {
        "s": "Lucy: \"I lost my map yesterday.\" → Lucy said she had lost her map the day before.",
        "ok": true,
        "why": "lost → had lost, yesterday → the day before — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Mrs Hill: \"I work here.\" → Mrs Hill said she worked there.",
        "ok": true,
        "why": "work → worked, here → there — всё верно.",
        "brief": "Всё верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "now → then, today → that day, yesterday → the day before, tomorrow → the next day, ago → before, here → there.",
   "items": [
    {
     "q": "Три пары составлены верно, а одна — нет. Какая лишняя?",
     "cards": [
      {
       "t": "tomorrow → the day before",
       "ok": true,
       "why": "Неверная пара: the day before — замена для yesterday. tomorrow → *the next day*."
      },
      {
       "t": "now → then",
       "why": "Верная пара: «сейчас» → «тогда»."
      },
      {
       "t": "here → there",
       "why": "Верная пара: «здесь» → «там»."
      },
      {
       "t": "ago → before",
       "why": "Верная пара: «назад» → «до того»."
      }
     ],
     "why": "tomorrow в пересказе — the next day или the following day.",
     "retry": {
      "q": "Три пары составлены верно, а одна — нет. Какая лишняя?",
      "cards": [
       {
        "t": "last week → the week after",
        "ok": true,
        "why": "Неверная пара: the week after — замена для next week. last week → *the week before*."
       },
       {
        "t": "today → that day",
        "why": "Верная пара: «сегодня» → «в тот день»."
       },
       {
        "t": "yesterday → the previous day",
        "why": "Верная пара: «вчера» → «накануне»."
       },
       {
        "t": "next week → the following week",
        "why": "Верная пара: «на следующей неделе» → «на неделе после того»."
       }
      ],
      "why": "last week в пересказе — the week before или the previous week."
     }
    },
    {
     "q": "Какое слово НЕ может появиться в пересказе с said вместо слов из прямой речи?",
     "cards": [
      {
       "t": "yesterday",
       "ok": true,
       "why": "*yesterday* — само слово из прямой речи. В пересказе его меняют на the day before."
      },
      {
       "t": "the day before",
       "why": "Подходит: замена для yesterday."
      },
      {
       "t": "the next day",
       "why": "Подходит: замена для tomorrow."
      },
      {
       "t": "that day",
       "why": "Подходит: замена для today."
      }
     ],
     "why": "yesterday в пересказе с said меняют на the day before.",
     "retry": {
      "q": "Какое слово НЕ может появиться в пересказе с said вместо слов из прямой речи?",
      "cards": [
       {
        "t": "here",
        "ok": true,
        "why": "*here* — само слово из прямой речи. В пересказе его меняют на there."
       },
       {
        "t": "there",
        "why": "Подходит: замена для here."
       },
       {
        "t": "then",
        "why": "Подходит: замена для now."
       },
       {
        "t": "before",
        "why": "Подходит: замена для ago."
       }
      ],
      "why": "here в пересказе с said меняют на there."
     }
    }
   ]
  }
 ]
};
