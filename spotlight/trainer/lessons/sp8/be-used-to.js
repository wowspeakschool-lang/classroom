/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-be-used-to",
 "grade": 8,
 "group": "10+",
 "module": "Module 5 · Global Issues",
 "topic": "used to / be used to / get used to",
 "title": "be / get used to: I'm used to getting up early",
 "memo": {
  "rule": "{p:be used to} + {o:-ing} — *привык* (уже не трудно). {p:get used to} + {o:-ing} — *привыкаю* (пока трудно). А просто {p:used to} + {b:глагол} — «раньше делал, теперь нет».",
  "table": {
   "head": [
    "",
    "Схема",
    "Пример"
   ],
   "rows": [
    [
     "*привык*",
     "{p:am / is / are used to}\n+ {o:-ing}",
     "I'm used to {o:getting} up early.\nЯ привык рано вставать."
    ],
    [
     "*привыкаю*",
     "{p:get used to}\n+ {o:-ing}",
     "I'm getting used to {o:living} here.\nЯ привыкаю жить здесь."
    ],
    [
     "*раньше, теперь нет*",
     "{p:used to}\n+ {b:глагол}",
     "I used to {b:live} in a village.\nРаньше я жил в деревне."
    ]
   ]
  },
  "tables": [
   {
    "title": "Почему после to то глагол, то -ing",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "{p:used to} {b:V}",
      "She used to {b:walk} to school.\nРаньше она ходила в школу пешком.",
      "to — как в want to go: дальше глагол"
     ],
     [
      "{p:is used to} {o:V-ing}",
      "She is used to {o:walking} to school.\nОна привыкла ходить в школу пешком.",
      "to — это «к»: привыкла *к чему?* — к ходьбе"
     ]
    ]
   },
   {
    "title": "be и get меняются по времени",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:сейчас}",
      "I'm used to it. / I'm getting used to it.\nЯ привык. / Я привыкаю."
     ],
     [
      "{o:в прошлом}",
      "I was used to it. / I got used to it.\nЯ был привычен. / Я привык (со временем)."
     ],
     [
      "{b:в будущем}",
      "You'll get used to it.\nТы привыкнешь."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm used to get up early.",
    "good": "I'm used to getting up early.",
    "why": "После *be used to* — -ing."
   },
   {
    "bad": "I used to living in a village.",
    "good": "I used to live in a village.",
    "why": "«Раньше жил» — *used to* + глагол без -ing."
   },
   {
    "bad": "I'm use to it.",
    "good": "I'm used to it.",
    "why": "Всегда *used*, с -d на конце."
   }
  ],
  "remember": "Перед used to есть *am / is / are / was* или *get* → дальше {o:-ing}. Нет → дальше {b:глагол} без -ing.",
  "note": "После *be / get used to* может стоять и предмет: I'm used to {o:the cold}. — Я привык к холоду.",
  "examples": [
   {
    "en": "Farmers here are used to working in the heat.",
    "ru": "Здешние фермеры привыкли работать в жару."
   },
   {
    "en": "It took my dad a month to get used to driving on the left.",
    "ru": "Папе понадобился месяц, чтобы привыкнуть ездить по левой стороне."
   },
   {
    "en": "Don't worry, you'll soon get used to your new school.",
    "ru": "Не волнуйся, ты скоро привыкнешь к новой школе."
   },
   {
    "en": "We used to have lots of snow in winter.",
    "ru": "Раньше у нас зимой было много снега."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Раньше, привык или привыкаю?",
   "say": "Разложи предложения по смыслу.",
   "hint": "Смотри, что стоит перед used to: ничего — «раньше»; *am / is / are* — «привык»; *get / getting* — «привыкаю».",
   "items": [
    {
     "cols": [
      "Раньше, теперь нет",
      "Привык",
      "Привыкаю"
     ],
     "why": "*used to* + глагол — раньше, теперь нет. *be used to* — привык. *get used to* — привыкаю.",
     "cards": [
      {
       "t": "I used to play the piano.",
       "c": 0,
       "why": "*used to play* — раньше играл, теперь нет."
      },
      {
       "t": "We used to live by the sea.",
       "c": 0,
       "why": "*used to live* — раньше жили у моря."
      },
      {
       "t": "She is used to working at night.",
       "c": 1,
       "why": "*is used to working* — привыкла работать ночью."
      },
      {
       "t": "I'm used to the noise.",
       "c": 1,
       "why": "*I'm used to* — привык к шуму."
      },
      {
       "t": "He's getting used to his new glasses.",
       "c": 2,
       "why": "*getting used to* — привыкает к новым очкам."
      },
      {
       "t": "You'll soon get used to wearing a uniform.",
       "c": 2,
       "why": "*get used to* — привыкнешь носить форму."
      }
     ],
     "retry": {
      "cols": [
       "Раньше, теперь нет",
       "Привык",
       "Привыкаю"
      ],
      "why": "*used to* + глагол — раньше, теперь нет. *be used to* — привык. *get used to* — привыкаю.",
      "cards": [
       {
        "t": "My dad used to smoke.",
        "c": 0,
        "why": "*used to smoke* — раньше курил, теперь нет."
       },
       {
        "t": "There used to be a cinema here.",
        "c": 0,
        "why": "*used to be* — раньше здесь был кинотеатр."
       },
       {
        "t": "They are used to cold winters.",
        "c": 1,
        "why": "*are used to* — привыкли к холодным зимам."
       },
       {
        "t": "I'm used to walking to school.",
        "c": 1,
        "why": "*I'm used to walking* — привык ходить пешком."
       },
       {
        "t": "We're getting used to our new teacher.",
        "c": 2,
        "why": "*getting used to* — привыкаем к новому учителю."
       },
       {
        "t": "It took me a week to get used to the time difference.",
        "c": 2,
        "why": "*get used to* — привыкнуть к разнице во времени."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужный вариант",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
   "items": [
    {
     "q": "My mum is a nurse. She's used to ___ at night.",
     "opts": [
      {
       "t": "working",
       "ok": true,
       "why": "*is used to* — «привыкла»: дальше -ing, *working*."
      },
      {
       "t": "work",
       "why": "*used to work* без is — «раньше работала». А здесь *She's* used to — «привыкла»: *working*."
      }
     ],
     "retry": {
      "q": "Our neighbours are farmers. They're used to ___ up at five.",
      "opts": [
       {
        "t": "getting",
        "ok": true,
        "why": "*are used to* — «привыкли»: дальше -ing, *getting*."
       },
       {
        "t": "get",
        "why": "*used to get* без are — «раньше вставали». А здесь *They're* used to — «привыкли»: *getting*."
       }
      ]
     }
    },
    {
     "q": "When I was little, I used to ___ scared of the dark.",
     "opts": [
      {
       "t": "be",
       "ok": true,
       "why": "Перед used to нет am/is — «раньше»: used to *be*."
      },
      {
       "t": "being",
       "why": "*-ing* — после *am / is used to* («привык»). А здесь «раньше боялся»: used to *be*."
      }
     ],
     "retry": {
      "q": "There used to ___ a big forest here, but now there are houses.",
      "opts": [
       {
        "t": "be",
        "ok": true,
        "why": "Перед used to нет am/is — «раньше»: used to *be*."
       },
       {
        "t": "being",
        "why": "*-ing* — после *am / is used to* («привык»). А здесь «раньше был лес»: used to *be*."
       }
      ]
     }
    },
    {
     "q": "Ben moved to Spain last month. He's still getting used ___ the heat.",
     "opts": [
      {
       "t": "to",
       "ok": true,
       "why": "Привыкать *к* чему — *get used to*."
      },
      {
       "t": "with",
       "why": "С with так не говорят. Привыкать к чему — *used to*."
      },
      {
       "t": "for",
       "why": "С for так не говорят. Привыкать к чему — *used to*."
      }
     ],
     "retry": {
      "q": "Are you used ___ the cold weather yet?",
      "opts": [
       {
        "t": "to",
        "ok": true,
        "why": "Привык *к* чему — *be used to*."
       },
       {
        "t": "with",
        "why": "С with так не говорят. Привык к чему — *used to*."
       },
       {
        "t": "at",
        "why": "С at так не говорят. Привык к чему — *used to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет. И не забудь: всегда *used*, с -d.",
   "items": [
    {
     "q": "Mark has lived in London for years. He's used to ___ (drive) in heavy traffic.",
     "answers": [
      "driving"
     ],
     "why": "*He's used to* — «привык»: дальше -ing, *driving*.",
     "wrong": [
      {
       "a": [
        "drive",
        "to drive"
       ],
       "why": "После *is used to* — -ing: *driving*."
      }
     ],
     "other": "После be used to — глагол с -ing.",
     "retry": {
      "q": "My grandma is used to ___ (live) on her own.",
      "answers": [
       "living"
      ],
      "why": "*is used to* — «привыкла»: дальше -ing, *living*.",
      "wrong": [
       {
        "a": [
         "live",
         "to live"
        ],
        "why": "После *is used to* — -ing: *living*."
       }
      ],
      "other": "После be used to — глагол с -ing."
     }
    },
    {
     "q": "When we lived in the village, we used to ___ (go) to the river every day.",
     "answers": [
      "go"
     ],
     "why": "Перед used to нет am/is — «раньше ходили»: used to *go*.",
     "wrong": [
      {
       "a": [
        "going"
       ],
       "why": "-ing — после *be used to* («привык»). А здесь «раньше ходили»: *go*."
      },
      {
       "a": [
        "went"
       ],
       "why": "После *used to* — начальная форма: *go*."
      }
     ],
     "other": "used to + глагол в начальной форме.",
     "retry": {
      "q": "Tom used to ___ (have) long hair.",
      "answers": [
       "have"
      ],
      "why": "Перед used to нет am/is — «раньше были»: used to *have*.",
      "wrong": [
       {
        "a": [
         "having"
        ],
        "why": "-ing — после *be used to* («привык»). А здесь «раньше были длинные волосы»: *have*."
       },
       {
        "a": [
         "had"
        ],
        "why": "После *used to* — начальная форма: *have*."
       }
      ],
      "other": "used to + глагол в начальной форме."
     }
    },
    {
     "q": "I can't get used to ___ (wear) a school uniform.",
     "answers": [
      "wearing"
     ],
     "why": "*get used to* — «привыкнуть»: дальше -ing, *wearing*.",
     "wrong": [
      {
       "a": [
        "wear",
        "to wear"
       ],
       "why": "После *get used to* — -ing: *wearing*."
      }
     ],
     "other": "После get used to — глагол с -ing.",
     "retry": {
      "q": "It took her a long time to get used to ___ (speak) English every day.",
      "answers": [
       "speaking"
      ],
      "why": "*get used to* — «привыкнуть»: дальше -ing, *speaking*.",
      "wrong": [
       {
        "a": [
         "speak",
         "to speak"
        ],
        "why": "После *get used to* — -ing: *speaking*."
       }
      ],
      "other": "После get used to — глагол с -ing."
     }
    },
    {
     "q": "Don't worry, you'll soon get ___ (use) to it.",
     "answers": [
      "used"
     ],
     "why": "Выражение всегда с -d: get *used* to.",
     "wrong": [
      {
       "a": [
        "use",
        "using"
       ],
       "why": "Выражение не меняется: всегда *used* to."
      }
     ],
     "other": "get used to — всегда used.",
     "retry": {
      "q": "Kate isn't ___ (use) to the noise of the city yet.",
      "answers": [
       "used"
      ],
      "why": "Выражение всегда с -d: isn't *used* to.",
      "wrong": [
       {
        "a": [
         "use",
         "using"
        ],
        "why": "Выражение не меняется: всегда *used* to."
       }
      ],
      "other": "be used to — всегда used."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На новом месте",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
   "items": [
    {
     "names": [
      "Lucy",
      "Tom"
     ],
     "scene": "Семья Тома переехала в другой город. Люси спрашивает, как ему там.",
     "lines": [
      {
       "who": 0,
       "t": "How's life in your new town, Tom?"
      },
      {
       "who": 1,
       "t": "Great, but I'm still getting ___ to it.",
       "opts": [
        {
         "t": "used",
         "ok": true,
         "why": "Выражение всегда с -d: getting *used* to."
        },
        {
         "t": "use",
         "why": "Выражение не меняется: всегда *used* to."
        }
       ]
      },
      {
       "who": 0,
       "t": "What's difficult?"
      },
      {
       "who": 1,
       "t": "Well, I'm not used to ___ so much rain! It rains every day.",
       "opts": [
        {
         "t": "having",
         "ok": true,
         "why": "*I'm not used to* — «не привык»: дальше -ing, *having*."
        },
        {
         "t": "have",
         "why": "*used to have* без am — «раньше было». А здесь *I'm* not used to — «не привык»: *having*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Didn't it rain much in your old town?"
      },
      {
       "who": 1,
       "t": "No, it used to ___ sunny almost all year.",
       "opts": [
        {
         "t": "be",
         "ok": true,
         "why": "Перед used to нет is — «раньше было»: used to *be*."
        },
        {
         "t": "being",
         "why": "-ing — после *is used to* («привык»). А здесь «раньше было солнечно»: *be*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And school?"
      },
      {
       "who": 1,
       "t": "I'm getting used to ___ in a big class. My old class was tiny.",
       "opts": [
        {
         "t": "studying",
         "ok": true,
         "why": "*getting used to* — «привыкаю»: дальше -ing, *studying*."
        },
        {
         "t": "study",
         "why": "После *get used to* — -ing: *studying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry, you'll soon get used ___ everything.",
       "opts": [
        {
         "t": "to",
         "ok": true,
         "why": "Привыкнуть *к* чему — *get used to*."
        },
        {
         "t": "with",
         "why": "С with так не говорят. Привыкнуть к чему — *used to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I hope so!"
      }
     ],
     "why": "*be / get used to* + -ing (или предмет) — привык, привыкаю. *used to* + глагол — раньше. И всегда *used*, с -d.",
     "retry": {
      "names": [
       "Ann",
       "Jack"
      ],
      "scene": "Джек помогает в приюте для собак. Энн расспрашивает его.",
      "lines": [
       {
        "who": 0,
        "t": "Jack, how's your volunteer job at the dog shelter?"
       },
       {
        "who": 1,
        "t": "Hard at first, but I'm getting used to ___ up at six.",
        "opts": [
         {
          "t": "getting",
          "ok": true,
          "why": "*getting used to* — «привыкаю»: дальше -ing, *getting*."
         },
         {
          "t": "get",
          "why": "После *get used to* — -ing: *getting* up."
         }
        ]
       },
       {
        "who": 0,
        "t": "Six! I could never get ___ to that.",
        "opts": [
         {
          "t": "used",
          "ok": true,
          "why": "Выражение всегда с -d: get *used* to."
         },
         {
          "t": "use",
          "why": "Выражение не меняется: всегда *used* to."
         }
        ]
       },
       {
        "who": 1,
        "t": "You'd be surprised. I used to ___ in bed till ten!",
        "opts": [
         {
          "t": "stay",
          "ok": true,
          "why": "Перед used to нет am — «раньше валялся»: used to *stay*."
         },
         {
          "t": "staying",
          "why": "-ing — после *am used to* («привык»). А здесь «раньше»: used to *stay*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what are the dogs like?"
       },
       {
        "who": 1,
        "t": "They're used to ___ lots of people, so they're very friendly.",
        "opts": [
         {
          "t": "seeing",
          "ok": true,
          "why": "*They're used to* — «привыкли»: дальше -ing, *seeing*."
         },
         {
          "t": "see",
          "why": "*used to see* без are — «раньше видели». А здесь *They're* used to — «привыкли»: *seeing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I'd love to come and help!"
       }
      ],
      "why": "*be / get used to* + -ing — привык, привыкаю. *used to* + глагол — раньше. И всегда *used*, с -d."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где «раньше»?",
   "hint": "«Раньше, теперь нет» — перед used нет *am / is / was / get*, а после to — глагол без -ing.",
   "items": [
    {
     "task": "Нажми на слова *used*, которые значат «раньше, теперь нет».",
     "text": "My grandad used to be a fisherman. He was used to getting up very early. He used to sail far out to sea. Now he lives in town, and he's getting used to a quiet life.",
     "ok": [
      2,
      16
     ],
     "notes": {
      "9": "*was used to getting* — «привык»: перед used стоит was, после to — -ing.",
      "31": "*getting used to* — «привыкает», а не «раньше»."
     },
     "why": "*used to be*, *used to sail* — раньше, теперь нет. *was used to getting* — привык. *getting used to* — привыкает.",
     "retry": {
      "task": "Нажми на слова *used*, которые значат «раньше, теперь нет».",
      "text": "When I was small, we used to live in the mountains. I was used to walking a lot. Then we moved to the city. I'm still getting used to the traffic, and I miss the walks we used to take.",
      "ok": [
       5,
       37
      ],
      "notes": {
       "13": "*was used to walking* — «привык»: перед used стоит was, после to — -ing.",
       "27": "*getting used to* — «привыкаю», а не «раньше»."
      },
      "why": "*used to live*, *used to take* — раньше, теперь нет. *was used to walking* — привык. *getting used to* — привыкаю."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
   "items": [
    {
     "src": "Living in a big city isn't strange for me any more.",
     "task": "Начни так: I'm used to …",
     "answers": [
      "I'm used to living in a big city.",
      "I am used to living in a big city."
     ],
     "why": "Уже не странно — привык: I'm used to *living* in a big city.",
     "wrong": [
      {
       "a": [
        "I'm used to live in a big city.",
        "I am used to live in a big city."
       ],
       "why": "После *am used to* — -ing: *living*."
      }
     ],
     "other": "I'm used to + -ing …",
     "retry": {
      "src": "Getting up early isn't difficult for my mum any more.",
      "task": "Начни так: My mum is used to …",
      "answers": [
       "My mum is used to getting up early.",
       "My mum's used to getting up early."
      ],
      "why": "Уже не трудно — привыкла: My mum is used to *getting* up early.",
      "wrong": [
       {
        "a": [
         "My mum is used to get up early."
        ],
        "why": "После *is used to* — -ing: *getting*."
       }
      ],
      "other": "My mum is used to + -ing …"
     }
    },
    {
     "src": "I played football every day when I was younger. Now I don't.",
     "task": "Начни так: I used to …",
     "answers": [
      "I used to play football every day.",
      "I used to play football every day when I was younger."
     ],
     "why": "Раньше, теперь нет — *used to* + глагол: I used to *play* football every day.",
     "wrong": [
      {
       "a": [
        "I used to playing football every day.",
        "I used to playing football every day when I was younger."
       ],
       "why": "«Раньше играл» — used to + глагол без -ing: *play*."
      },
      {
       "a": [
        "I used to played football every day.",
        "I used to played football every day when I was younger."
       ],
       "why": "После *used to* — начальная форма: *play*."
      }
     ],
     "other": "I used to + глагол …",
     "retry": {
      "src": "My sister had a pet rabbit when she was little. Now she doesn't.",
      "task": "Начни так: My sister used to …",
      "answers": [
       "My sister used to have a pet rabbit.",
       "My sister used to have a pet rabbit when she was little."
      ],
      "why": "Раньше, теперь нет — *used to* + глагол: My sister used to *have* a pet rabbit.",
      "wrong": [
       {
        "a": [
         "My sister used to having a pet rabbit.",
         "My sister used to having a pet rabbit when she was little."
        ],
        "why": "«Раньше был» — used to + глагол без -ing: *have*."
       },
       {
        "a": [
         "My sister used to had a pet rabbit.",
         "My sister used to had a pet rabbit when she was little."
        ],
        "why": "После *used to* — начальная форма: *have*."
       }
      ],
      "other": "My sister used to + глагол …"
     }
    },
    {
     "src": "Wearing glasses is still strange for Max, but it's getting easier.",
     "task": "Начни так: Max is getting used to …",
     "answers": [
      "Max is getting used to wearing glasses.",
      "Max's getting used to wearing glasses."
     ],
     "why": "Пока непривычно, но легче — привыкает: Max is getting used to *wearing* glasses.",
     "wrong": [
      {
       "a": [
        "Max is getting used to wear glasses."
       ],
       "why": "После *getting used to* — -ing: *wearing*."
      },
      {
       "a": [
        "Max is getting use to wearing glasses."
       ],
       "why": "Всегда *used*, с -d."
      }
     ],
     "other": "Max is getting used to + -ing …",
     "retry": {
      "src": "Sleeping in a tent is still strange for Emma, but it's getting easier.",
      "task": "Начни так: Emma is getting used to …",
      "answers": [
       "Emma is getting used to sleeping in a tent.",
       "Emma's getting used to sleeping in a tent."
      ],
      "why": "Пока непривычно, но легче — привыкает: Emma is getting used to *sleeping* in a tent.",
      "wrong": [
       {
        "a": [
         "Emma is getting used to sleep in a tent."
        ],
        "why": "После *getting used to* — -ing: *sleeping*."
       },
       {
        "a": [
         "Emma is getting use to sleeping in a tent."
        ],
        "why": "Всегда *used*, с -d."
       }
      ],
      "other": "Emma is getting used to + -ing …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
   "items": [
    {
     "q": "Где used to значит «раньше»?",
     "cards": [
      {
       "t": "She is used to hard work.",
       "why": "*is used to* — «привыкла к тяжёлой работе»."
      },
      {
       "t": "I'm used to it.",
       "why": "*I'm used to it* — «я привык»."
      },
      {
       "t": "We used to live here.",
       "ok": true,
       "why": "*used to live* без am/is — «раньше жили здесь». Остальные — «привык, привыкает»."
      },
      {
       "t": "He's getting used to the cold.",
       "why": "*getting used to* — «привыкает к холоду»."
      },
      {
       "t": "They were used to waiting.",
       "why": "*were used to waiting* — «привыкли ждать»."
      }
     ],
     "why": "Лишнее — *We used to live here*: «раньше». В остальных be / get used to — «привык, привыкает».",
     "retry": {
      "q": "Где ошибка?",
      "cards": [
       {
        "t": "I'm used to cooking.",
        "why": "Верно: *I'm used to* + -ing."
       },
       {
        "t": "She used to sing.",
        "why": "Верно: *used to* + глагол — «раньше пела»."
       },
       {
        "t": "We're getting used to it.",
        "why": "Верно: *getting used to it* — «привыкаем»."
       },
       {
        "t": "He is used to work late.",
        "ok": true,
        "why": "Ошибка: после *is used to* — -ing: He is used to *working* late."
       },
       {
        "t": "I used to have a cat.",
        "why": "Верно: *used to* + глагол — «раньше была кошка»."
       }
      ],
      "why": "Лишнее — *He is used to work late*: нужно *working*. Остальные составлены верно."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
   "items": [
    {
     "s": "My dad is used to work long hours.",
     "bad": 5,
     "fix": [
      "working"
     ],
     "why": "*is used to* — «привык»: дальше -ing, My dad is used to *working* long hours.",
     "wrong": [
      {
       "a": [
        "works",
        "worked"
       ],
       "why": "После *is used to* — -ing: *working*."
      }
     ],
     "pick": {
      "4": "*to* на месте: is used to. Ошибка в следующем слове.",
      "3": "*used* на месте. Ошибка дальше."
     },
     "retry": {
      "s": "Sailors are used to spend months at sea.",
      "bad": 4,
      "fix": [
       "spending"
      ],
      "why": "*are used to* — «привыкли»: дальше -ing, Sailors are used to *spending* months at sea.",
      "wrong": [
       {
        "a": [
         "spends",
         "spent"
        ],
        "why": "После *are used to* — -ing: *spending*."
       }
      ],
      "pick": {
       "3": "*to* на месте: are used to. Ошибка в следующем слове.",
       "2": "*used* на месте. Ошибка дальше."
      }
     }
    },
    {
     "s": "When I was a child, I used to living near the sea.",
     "bad": 8,
     "fix": [
      "live"
     ],
     "why": "«Раньше жил» — *used to* + глагол: I used to *live* near the sea.",
     "wrong": [
      {
       "a": [
        "lived",
        "lives"
       ],
       "why": "После *used to* — начальная форма: *live*."
      }
     ],
     "pick": {
      "6": "*used* на месте. Ошибка дальше.",
      "7": "*to* на месте. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Years ago, people used to writing letters by hand.",
      "bad": 5,
      "fix": [
       "write"
      ],
      "why": "«Раньше писали» — *used to* + глагол: people used to *write* letters.",
      "wrong": [
       {
        "a": [
         "wrote",
         "writes"
        ],
        "why": "После *used to* — начальная форма: *write*."
       }
      ],
      "pick": {
       "3": "*used* на месте. Ошибка дальше.",
       "4": "*to* на месте. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Don't worry, you'll get use to it.",
     "bad": 4,
     "fix": [
      "used"
     ],
     "why": "Выражение всегда с -d: you'll get *used* to it.",
     "wrong": [
      {
       "a": [
        "using",
        "uses"
       ],
       "why": "Выражение не меняется: всегда *used* to."
      }
     ],
     "pick": {
      "3": "*get* на месте: get used to. Ошибка в следующем слове.",
      "5": "*to* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "I'm not use to the noise yet.",
      "bad": 2,
      "fix": [
       "used"
      ],
      "why": "Выражение всегда с -d: I'm not *used* to the noise.",
      "wrong": [
       {
        "a": [
         "using",
         "uses"
        ],
        "why": "Выражение не меняется: всегда *used* to."
       }
      ],
      "pick": {
       "1": "*not* на месте. Ошибка в следующем слове.",
       "3": "*to* на месте. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm used to sleeping with the window open.",
       "ok": true,
       "why": "Всё верно: *I'm used to* + -ing.",
       "brief": "be used to + -ing."
      },
      {
       "s": "We used to going camping every summer.",
       "ok": false,
       "why": "«Раньше ездили» — used to + глагол: We used to *go* camping.",
       "brief": "used to + глагол."
      },
      {
       "s": "She's getting used to her new job.",
       "ok": true,
       "why": "Всё верно: *getting used to* + предмет.",
       "brief": "get used to + предмет."
      },
      {
       "s": "He is used to wake up early.",
       "ok": false,
       "why": "После *is used to* — -ing: He is used to *waking* up early.",
       "brief": "be used to + -ing."
      },
      {
       "s": "There used to be a lake here.",
       "ok": true,
       "why": "Всё верно: *used to be* — раньше был.",
       "brief": "used to + глагол."
      }
     ],
     "why": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "They are used to the hot weather.",
        "ok": true,
        "why": "Всё верно: *are used to* + предмет.",
        "brief": "be used to + предмет."
       },
       {
        "s": "I used to collecting stamps.",
        "ok": false,
        "why": "«Раньше собирал» — used to + глагол: I used to *collect* stamps.",
        "brief": "used to + глагол."
       },
       {
        "s": "It took me ages to get used to the new timetable.",
        "ok": true,
        "why": "Всё верно: *get used to* + предмет.",
        "brief": "get used to + предмет."
       },
       {
        "s": "Are you used to speak English all day?",
        "ok": false,
        "why": "После *be used to* — -ing: Are you used to *speaking* English?",
        "brief": "be used to + -ing."
       },
       {
        "s": "My grandma used to tell me stories.",
        "ok": true,
        "why": "Всё верно: *used to tell* — раньше рассказывала.",
        "brief": "used to + глагол."
       }
      ],
      "why": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "*be used to* + -ing — привык; *get used to* + -ing — привыкаю. *used to* + глагол (без am/is/get) — раньше делал, теперь нет.",
   "items": [
    {
     "ru": "Я привык рано вставать.",
     "words": [
      "I'm",
      "used",
      "to",
      "getting",
      "up",
      "early"
     ],
     "extra": [
      "get"
     ],
     "answer": "I'm used to getting up early.",
     "why": "Привык — *I'm used to* + -ing: I'm used to *getting* up early.",
     "extraWhy": {
      "get": "После *I'm used to* — -ing: *getting*, не get."
     },
     "other": "I'm used to + -ing …",
     "retry": {
      "ru": "Мы привыкаем к новой квартире.",
      "words": [
       "We're",
       "getting",
       "used",
       "to",
       "our",
       "new",
       "flat"
      ],
      "extra": [
       "use"
      ],
      "answer": "We're getting used to our new flat.",
      "why": "Привыкаем — *getting used to*: We're getting used to our new flat.",
      "extraWhy": {
       "use": "Выражение всегда с -d: getting *used* to."
      },
      "other": "We're getting used to + что …"
     }
    },
    {
     "ru": "Раньше я играл в шахматы.",
     "words": [
      "I",
      "used",
      "to",
      "play",
      "chess"
     ],
     "extra": [
      "playing"
     ],
     "answer": "I used to play chess.",
     "why": "Раньше, теперь нет — *used to* + глагол: I used to *play* chess.",
     "extraWhy": {
      "playing": "«Раньше играл» — used to + глагол без -ing: *play*."
     },
     "other": "I used to + глагол …",
     "retry": {
      "ru": "Раньше здесь был парк.",
      "words": [
       "There",
       "used",
       "to",
       "be",
       "a",
       "park",
       "here"
      ],
      "extra": [
       "being"
      ],
      "answer": "There used to be a park here.",
      "why": "Раньше, теперь нет — *used to* + глагол: There used to *be* a park here.",
      "extraWhy": {
       "being": "«Раньше был» — used to + глагол без -ing: *be*."
      },
      "other": "There used to be …"
     }
    }
   ]
  }
 ]
};
