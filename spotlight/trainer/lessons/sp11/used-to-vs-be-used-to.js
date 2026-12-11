/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-used-to-vs-be-used-to",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "be/get used to",
 "title": "used to do или be used to doing?",
 "memo": {
  "rule": "Два похожих выражения — разный смысл. {b:used to} + глагол — «раньше делал, а теперь нет». {o:be / get used to} + глагол-{o:ing} — «привык / привыкаю».",
  "table": {
   "head": [
    "",
    "{b:used to}\n+ глагол",
    "{o:be used to}\n+ V-{o:ing}"
   ],
   "rows": [
    [
     "Значит",
     "*раньше* делал, а теперь нет",
     "*привык*, для меня это обычно"
    ],
    [
     "Перед used",
     "ничего:\nI {b:used to}…",
     "am / is / are:\nI{o:'m used to}…"
    ],
    [
     "После to",
     "глагол как в словаре:\nwork",
     "глагол с *-ing*:\nwork{o:ing}"
    ],
    [
     "Пример",
     "I {b:used to} work very hard.\nРаньше я очень много работал. (Теперь нет.)",
     "I{o:'m used to} work{o:ing} very hard.\nЯ привык очень много работать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Как проверить",
    "head": [
     "Можно сказать по-русски…",
     "Значит"
    ],
    "rows": [
     [
      "«*раньше* …, а теперь нет»",
      "{b:used to} + глагол\nWe {b:used to} live in York."
     ],
     [
      "«*привык*»",
      "{o:am / is / are used to} + -ing\nWe{o:'re used to} liv{o:ing} in York."
     ],
     [
      "«*привыкаю*, привык со временем»",
      "{o:get used to} + -ing\nWe{o:'re getting used to} liv{o:ing} in York."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I used to living in a village.",
    "good": "I used to live in a village.",
    "why": "«Раньше жил» — used to + глагол без -ing."
   },
   {
    "bad": "I'm used to live in a village.",
    "good": "I'm used to living in a village.",
    "why": "«Привык» — am used to + глагол с -ing."
   },
   {
    "bad": "She used to getting up early now.",
    "good": "She is used to getting up early now.",
    "why": "«Привыкла» — нужно is: is used to + -ing."
   }
  ],
  "remember": "Есть {o:am / is / are} или {o:get} перед used to — дальше {o:-ing}. Нет — дальше глагол как в словаре: {b:used to work}.",
  "note": "Почему так: в «used to work» to — просто часть глагола (как в to work). А в «be used to» to значит «к» (привык к чему-то), поэтому дальше -ing или слово-предмет: I'm used to it.",
  "examples": [
   {
    "en": "I used to work very hard. (I don't any more.)",
    "ru": "Раньше я очень много работал. (Теперь нет.)"
   },
   {
    "en": "I'm used to working very hard. (It's my habit.)",
    "ru": "Я привык очень много работать. (Это моя привычка.)"
   },
   {
    "en": "My grandparents used to live in India, but now they live in London.",
    "ru": "Бабушка с дедушкой раньше жили в Индии, а теперь живут в Лондоне."
   },
   {
    "en": "They're getting used to the cold weather.",
    "ru": "Они привыкают к холодной погоде."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Раньше или привык?",
   "say": "Разложи предложения по смыслу.",
   "hint": "Нет am / is / are перед used to и дальше глагол как в словаре — «раньше». Есть am / is / are (getting) и дальше -ing — «привык / привыкает».",
   "items": [
    {
     "cols": [
      "раньше, а теперь нет (used to + глагол)",
      "привык / привыкает (be / get used to + -ing)"
     ],
     "why": "used to + глагол — «раньше…, а теперь нет». am / is / are (getting) used to + -ing — «привык / привыкает».",
     "cards": [
      {
       "t": "My grandparents used to live in India.",
       "c": 0,
       "why": "used to live — раньше жили, теперь нет."
      },
      {
       "t": "My grandparents are used to living in a cold country now.",
       "c": 1,
       "why": "are used to living — привыкли."
      },
      {
       "t": "I used to walk to school with my brother.",
       "c": 0,
       "why": "used to walk — раньше ходил, теперь нет."
      },
      {
       "t": "I'm used to walking to school on my own.",
       "c": 1,
       "why": "'m used to walking — привык."
      },
      {
       "t": "Dad used to play the guitar at family parties.",
       "c": 0,
       "why": "used to play — раньше играл, теперь нет."
      },
      {
       "t": "Dad is getting used to working from home.",
       "c": 1,
       "why": "is getting used to working — привыкает."
      }
     ],
     "retry": {
      "cols": [
       "раньше, а теперь нет (used to + глагол)",
       "привык / привыкает (be / get used to + -ing)"
      ],
      "why": "used to + глагол — «раньше…, а теперь нет». am / is / are (getting) used to + -ing — «привык / привыкает».",
      "cards": [
       {
        "t": "My aunt used to teach at our school.",
        "c": 0,
        "why": "used to teach — раньше преподавала, теперь нет."
       },
       {
        "t": "My aunt is used to teaching big classes.",
        "c": 1,
        "why": "is used to teaching — привыкла."
       },
       {
        "t": "We used to have dinner at Gran's every Sunday.",
        "c": 0,
        "why": "used to have — раньше обедали, теперь нет."
       },
       {
        "t": "We're getting used to having dinner without Gran.",
        "c": 1,
        "why": "'re getting used to having — привыкаем."
       },
       {
        "t": "Ben used to fall out with his sister all the time.",
        "c": 0,
        "why": "used to fall out — раньше ссорился, теперь нет."
       },
       {
        "t": "Ben is used to sharing his room with his sister.",
        "c": 1,
        "why": "is used to sharing — привык."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Глагол как в словаре или с -ing?",
   "say": "Впиши глагол из скобок: как в словаре или с -ing.",
   "hint": "used to + глагол как в словаре (раньше…). am / is / are used to, get used to + глагол с -ing (привык, привыкаю).",
   "items": [
    {
     "q": "I used to ___ (spend) every summer with my cousins, but now they live in Canada.",
     "answers": [
      "spend"
     ],
     "why": "Раньше, а теперь нет — *used to spend*.",
     "wrong": [
      {
       "a": [
        "spending"
       ],
       "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *spend*."
      },
      {
       "a": [
        "spent"
       ],
       "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *spend*."
      }
     ],
     "other": "Впиши глагол в нужной форме.",
     "retry": {
      "q": "My mum used to ___ (sing) in a choir, but she stopped last year.",
      "answers": [
       "sing"
      ],
      "why": "Раньше, а теперь нет — *used to sing*.",
      "wrong": [
       {
        "a": [
         "singing"
        ],
        "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *sing*."
       },
       {
        "a": [
         "sang"
        ],
        "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *sing*."
       }
      ],
      "other": "Впиши глагол в нужной форме."
     }
    },
    {
     "q": "My cousins live on a farm, so they are used to ___ (get) up early.",
     "answers": [
      "getting"
     ],
     "why": "Привыкли — *are used to getting* up.",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: are used to *getting* up."
      },
      {
       "a": [
        "got"
       ],
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *getting*."
      }
     ],
     "other": "Впиши глагол в нужной форме.",
     "retry": {
      "q": "Our teacher has three kids, so she is used to ___ (hear) a lot of noise.",
      "answers": [
       "hearing"
      ],
      "why": "Привыкла — *is used to hearing*.",
      "wrong": [
       {
        "a": [
         "hear"
        ],
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *hearing*."
       },
       {
        "a": [
         "heard"
        ],
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *hearing*."
       }
      ],
      "other": "Впиши глагол в нужной форме."
     }
    },
    {
     "q": "It was hard at first, but I soon got used to ___ (sleep) in a tent.",
     "answers": [
      "sleeping"
     ],
     "why": "Привык со временем — *got used to sleeping*.",
     "wrong": [
      {
       "a": [
        "sleep"
       ],
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: got used to *sleeping*."
      },
      {
       "a": [
        "slept"
       ],
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *sleeping*."
      }
     ],
     "other": "Впиши глагол в нужной форме.",
     "retry": {
      "q": "It took my brother months to get used to ___ (wear) a suit to work.",
      "answers": [
       "wearing"
      ],
      "why": "Привыкнуть — *get used to wearing*.",
      "wrong": [
       {
        "a": [
         "wear"
        ],
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: get used to *wearing*."
       },
       {
        "a": [
         "wore"
        ],
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *wearing*."
       }
      ],
      "other": "Впиши глагол в нужной форме."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дедушка переехал к нам",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Раньше, а теперь нет — used to + глагол. Привык / не привык — am / is / are (not) used to + -ing. Привыкаю — am getting used to + -ing.",
   "items": [
    {
     "names": [
      "Lily",
      "Sam"
     ],
     "scene": "Лили расспрашивает Сэма о дедушке, который переехал к ним жить.",
     "lines": [
      {
       "who": 0,
       "t": "Is it true your grandad lives with you now?"
      },
      {
       "who": 1,
       "t": "Yes. He ___ in a big house by the sea, but it was too much for him.",
       "opts": [
        {
         "t": "used to live",
         "ok": true,
         "why": "Раньше жил, а теперь нет — *used to live*."
        },
        {
         "t": "is used to living",
         "why": "*is used to living* — «привык жить». А тут «раньше жил, а теперь нет»: *used to live*."
        },
        {
         "t": "used to living",
         "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *live*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is he happy with you?"
      },
      {
       "who": 1,
       "t": "Mostly. But he ___ in a small flat yet.",
       "opts": [
        {
         "t": "isn't used to living",
         "ok": true,
         "why": "Ещё не привык — *isn't used to living*."
        },
        {
         "t": "isn't used to live",
         "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: isn't used to *living*."
        },
        {
         "t": "used to live",
         "why": "Здесь «не привык», а не «раньше жил»: *isn't used to living*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about you?"
      },
      {
       "who": 1,
       "t": "___ sharing my room with him. He snores!",
       "opts": [
        {
         "t": "I'm getting used to",
         "ok": true,
         "why": "Привыкаю — *I'm getting used to* sharing."
        },
        {
         "t": "I used to",
         "why": "*I used to* — «раньше», и после него не бывает -ing. Здесь «привыкаю»: I'm getting used to sharing."
        },
        {
         "t": "I'm getting used",
         "why": "Пропущено *to*: getting used *to* sharing."
        }
       ]
      }
     ],
     "why": "Раньше, а теперь нет — used to + глагол; привык / привыкаю — am / is / are (getting) used to + -ing.",
     "retry": {
      "names": [
       "Olivia",
       "Leo"
      ],
      "scene": "Оливия спрашивает Лео о маме, которая сменила работу.",
      "lines": [
       {
        "who": 0,
        "t": "Your mum is a doctor now, isn't she?"
       },
       {
        "who": 1,
        "t": "Yes! She ___ in a bank, but she changed jobs.",
        "opts": [
         {
          "t": "used to work",
          "ok": true,
          "why": "Раньше работала, а теперь нет — *used to work*."
         },
         {
          "t": "is used to working",
          "why": "*is used to working* — «привыкла работать». А тут «раньше работала»: *used to work*."
         },
         {
          "t": "used to working",
          "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *work*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Does she mind working at night?"
       },
       {
        "who": 1,
        "t": "Not really. She ___ at night now. She's done it for two years.",
        "opts": [
         {
          "t": "is used to working",
          "ok": true,
          "why": "Уже привыкла — *is used to working*."
         },
         {
          "t": "used to work",
          "why": "*used to work* — «раньше работала, теперь нет». А тут «привыкла»: *is used to working*."
         },
         {
          "t": "is used to work",
          "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *working*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your dad?"
       },
       {
        "who": 1,
        "t": "He ___ dinner for all of us. He's not bad at it!",
        "opts": [
         {
          "t": "is getting used to cooking",
          "ok": true,
          "why": "Привыкает — *is getting used to cooking*."
         },
         {
          "t": "is getting used to cook",
          "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is getting used to *cooking*."
         },
         {
          "t": "used to cooking",
          "why": "После *used to* без is / get не бывает -ing. Здесь «привыкает»: *is getting used to cooking*."
         }
        ]
       }
      ],
      "why": "Раньше, а теперь нет — used to + глагол; привык / привыкает — is (getting) used to + -ing."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Что это значит? Что подходит?",
   "hint": "used to + глагол — «раньше…, а теперь нет». am / is / are used to + -ing — «привык». getting used to — «привыкаю».",
   "items": [
    {
     "q": "«I'm used to working very hard.» Что это значит?",
     "opts": [
      {
       "t": "Я привык много работать.",
       "ok": true,
       "why": "*I'm used to* + -ing — «привык»."
      },
      {
       "t": "Раньше я много работал, а теперь нет.",
       "why": "Так было бы *I used to work* very hard — без am и без -ing."
      },
      {
       "t": "Я привыкаю много работать.",
       "why": "Так было бы *I'm getting used to* working hard."
      }
     ],
     "retry": {
      "q": "«My dad used to cycle to work.» Что это значит?",
      "opts": [
       {
        "t": "Раньше папа ездил на работу на велосипеде, а теперь нет.",
        "ok": true,
        "why": "*used to* + глагол — «раньше…, а теперь нет»."
       },
       {
        "t": "Папа привык ездить на работу на велосипеде.",
        "why": "Так было бы *My dad is used to cycling* to work."
       },
       {
        "t": "Папа привыкает ездить на работу на велосипеде.",
        "why": "Так было бы *My dad is getting used to cycling* to work."
       }
      ]
     }
    },
    {
     "q": "When I was little, I ___ with the light on. Now I don't need it.",
     "opts": [
      {
       "t": "used to sleep",
       "ok": true,
       "why": "Раньше, а теперь нет — *used to sleep*."
      },
      {
       "t": "used to sleeping",
       "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *sleep*."
      },
      {
       "t": "am used to sleep",
       "why": "Нужно «раньше спал» — *used to sleep* (без am)."
      }
     ],
     "retry": {
      "q": "Before my sister was born, I ___ all my parents' attention.",
      "opts": [
       {
        "t": "used to get",
        "ok": true,
        "why": "Раньше, а теперь нет — *used to get*."
       },
       {
        "t": "used to getting",
        "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *get*."
       },
       {
        "t": "am used to get",
        "why": "Нужно «раньше получал» — *used to get* (без am)."
       }
      ]
     }
    },
    {
     "q": "Grandad has lived alone for years, so he ___ for himself.",
     "opts": [
      {
       "t": "is used to cooking",
       "ok": true,
       "why": "Живёт один давно — привык: *is used to cooking*."
      },
      {
       "t": "used to cook",
       "why": "*used to cook* — «раньше готовил, теперь нет». А он готовит и сейчас, привык: *is used to cooking*."
      },
      {
       "t": "is used to cook",
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *cooking*."
      }
     ],
     "retry": {
      "q": "My aunt has lived in Japan for ten years, so she ___ chopsticks.",
      "opts": [
       {
        "t": "is used to using",
        "ok": true,
        "why": "Давно живёт в Японии — привыкла: *is used to using*."
       },
       {
        "t": "used to use",
        "why": "*used to use* — «раньше пользовалась, теперь нет». А она привыкла: *is used to using*."
       },
       {
        "t": "is used to use",
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *using*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "used to + глагол — «раньше…, а теперь нет». am / is / are used to + -ing — «привык».",
   "items": [
    {
     "q": "Три предложения — о том, что было раньше, а теперь нет. Одно — о том, к чему человек привык. Найди его.",
     "cards": [
      {
       "t": "I used to live in Moscow.",
       "why": "used to live — раньше жил."
      },
      {
       "t": "We used to argue a lot.",
       "why": "used to argue — раньше спорили."
      },
      {
       "t": "Mia is used to living alone.",
       "ok": true,
       "why": "is used to living — «привыкла жить одна», а не «раньше жила»."
      },
      {
       "t": "Tom used to cycle to school.",
       "why": "used to cycle — раньше ездил."
      }
     ],
     "why": "used to + глагол — «раньше…»; is used to + -ing — «привык».",
     "retry": {
      "q": "Три предложения — о том, что было раньше, а теперь нет. Одно — о том, к чему человек привык. Найди его.",
      "cards": [
       {
        "t": "I'm used to getting up at six.",
        "ok": true,
        "why": "'m used to getting up — «привык вставать», а не «раньше вставал»."
       },
       {
        "t": "Gran used to bake on Sundays.",
        "why": "used to bake — раньше пекла."
       },
       {
        "t": "Dad used to work in a bank.",
        "why": "used to work — раньше работал."
       },
       {
        "t": "My cousins used to visit us every summer.",
        "why": "used to visit — раньше приезжали."
       }
      ],
      "why": "used to + глагол — «раньше…»; am used to + -ing — «привык»."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Напиши предложение целиком.",
   "hint": "Раньше, а теперь нет — кто + used to + глагол. Это обычно для кого-то — кто + am / is / are used to + -ing.",
   "items": [
    {
     "src": "I lived in the country, but I don't now.",
     "task": "Скажи одним предложением с used to.",
     "answers": [
      "I used to live in the country."
     ],
     "why": "Раньше, а теперь нет — *I used to live*.",
     "wrong": [
      {
       "a": [
        "I'm used to living in the country.",
        "I am used to living in the country."
       ],
       "why": "*I'm used to living* — «привык жить». А нужно «раньше жил»: I used to live."
      },
      {
       "a": [
        "I used to living in the country."
       ],
       "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *live*."
      }
     ],
     "other": "Начни с I used to…",
     "retry": {
      "src": "Dad worked in a factory, but he doesn't now.",
      "task": "Скажи одним предложением с used to.",
      "answers": [
       "Dad used to work in a factory."
      ],
      "why": "Раньше, а теперь нет — *Dad used to work*.",
      "wrong": [
       {
        "a": [
         "Dad is used to working in a factory."
        ],
        "why": "*is used to working* — «привык работать». А нужно «раньше работал»: Dad used to work."
       },
       {
        "a": [
         "Dad used to working in a factory."
        ],
        "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *work*."
       }
      ],
      "other": "Начни с Dad used to…"
     }
    },
    {
     "src": "Getting up early is normal for me.",
     "task": "Скажи с be used to. Начни с I'm used to…",
     "answers": [
      "I'm used to getting up early.",
      "I am used to getting up early."
     ],
     "why": "Привык — *I'm used to getting* up early.",
     "wrong": [
      {
       "a": [
        "I used to get up early."
       ],
       "why": "*I used to get up* — «раньше вставал, а теперь нет». А нужно «привык»: I'm used to getting up."
      },
      {
       "a": [
        "I'm used to get up early."
       ],
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: I'm used to *getting* up."
      }
     ],
     "other": "Начни с I'm used to…",
     "retry": {
      "src": "Living in a big family is normal for Tom.",
      "task": "Скажи с be used to. Начни с Tom is used to…",
      "answers": [
       "Tom is used to living in a big family.",
       "Tom's used to living in a big family."
      ],
      "why": "Привык — *Tom is used to living*.",
      "wrong": [
       {
        "a": [
         "Tom used to live in a big family."
        ],
        "why": "*Tom used to live* — «раньше жил, а теперь нет». А нужно «привык»: Tom is used to living."
       },
       {
        "a": [
         "Tom is used to live in a big family."
        ],
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *living*."
       }
      ],
      "other": "Начни с Tom is used to…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "say": "Соедини предложение и перевод.",
   "hint": "used to + глагол — «раньше…». am / is / are used to + -ing — «привык». getting used to + -ing — «привыкаю».",
   "items": [
    {
     "pairs": [
      {
       "l": "I used to drive on the left.",
       "r": "Раньше я ездил по левой стороне.",
       "why": "used to drive — раньше ездил."
      },
      {
       "l": "I'm used to driving on the left.",
       "r": "Я привык ездить по левой стороне.",
       "why": "'m used to driving — привык."
      },
      {
       "l": "I'm getting used to driving on the left.",
       "r": "Я привыкаю ездить по левой стороне.",
       "why": "'m getting used to — привыкаю."
      },
      {
       "l": "She used to live with her aunt.",
       "r": "Раньше она жила у тёти.",
       "why": "used to live — раньше жила."
      },
      {
       "l": "She's used to living with her aunt.",
       "r": "Она привыкла жить у тёти.",
       "why": "'s used to living — привыкла."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We used to share a room.",
        "r": "Раньше мы жили в одной комнате.",
        "why": "used to share — раньше жили вместе."
       },
       {
        "l": "We're used to sharing a room.",
        "r": "Мы привыкли жить в одной комнате.",
        "why": "'re used to sharing — привыкли."
       },
       {
        "l": "We're getting used to sharing a room.",
        "r": "Мы привыкаем жить в одной комнате.",
        "why": "'re getting used to — привыкаем."
       },
       {
        "l": "He used to cook for the family.",
        "r": "Раньше он готовил на всю семью.",
        "why": "used to cook — раньше готовил."
       },
       {
        "l": "He's used to cooking for the family.",
        "r": "Он привык готовить на всю семью.",
        "why": "'s used to cooking — привык."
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
   "hint": "used to + глагол как в словаре. am / is / are (getting) used to + глагол с -ing.",
   "items": [
    {
     "s": "I used to playing chess with Grandad, but he lives far away now.",
     "bad": 3,
     "fix": [
      "play"
     ],
     "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: I used to *play* chess.",
     "wrong": [
      {
       "a": [
        "played",
        "plays"
       ],
       "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *play*."
      }
     ],
     "pick": {
      "1": "used — на месте: «раньше играл» — used to."
     },
     "retry": {
      "s": "We used to having picnics in the park every Sunday when I was little.",
      "bad": 3,
      "fix": [
       "have"
      ],
      "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: We used to *have* picnics.",
      "wrong": [
       {
        "a": [
         "had",
         "has"
        ],
        "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: used to *have*."
       }
      ],
      "pick": {
       "1": "used — на месте: «раньше устраивали» — used to."
      }
     }
    },
    {
     "s": "My sister is used to share her things with me, so she doesn't mind.",
     "bad": 5,
     "fix": [
      "sharing"
     ],
     "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *sharing*.",
     "wrong": [
      {
       "a": [
        "shared",
        "shares"
       ],
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *sharing*."
      }
     ],
     "pick": {
      "2": "is — на месте: «привыкла» — is used to."
     },
     "retry": {
      "s": "Mum is used to cook for six people, so a big party doesn't scare her.",
      "bad": 4,
      "fix": [
       "cooking"
      ],
      "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *cooking*.",
      "wrong": [
       {
        "a": [
         "cooked",
         "cooks"
        ],
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *cooking*."
       }
      ],
      "pick": {
       "1": "is — на месте: «привыкла» — is used to."
      }
     }
    },
    {
     "s": "My dad is used to worked at night.",
     "bad": 5,
     "fix": [
      "working"
     ],
     "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *working*.",
     "wrong": [
      {
       "a": [
        "work",
        "works"
       ],
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *working*."
      }
     ],
     "retry": {
      "s": "I'm used to went to bed late.",
      "bad": 3,
      "fix": [
       "going"
      ],
      "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: I'm used to *going* to bed.",
      "wrong": [
       {
        "a": [
         "go",
         "goes"
        ],
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: *going*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "used to + глагол как в словаре — «раньше». am / is / are (getting) used to + -ing — «привык / привыкаю».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "My parents used to live in Leeds.",
       "ok": true,
       "why": "Всё верно: used to + live — раньше жили.",
       "brief": "Верно: used to + глагол."
      },
      {
       "s": "My parents are used to live in London now.",
       "ok": false,
       "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: are used to *living*.",
       "brief": "Нужно -ing."
      },
      {
       "s": "I used to going to the cinema with my cousin.",
       "ok": false,
       "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: I used to *go*.",
       "brief": "Нужно go."
      },
      {
       "s": "I'm getting used to my new school.",
       "ok": true,
       "why": "Всё верно: getting used to + слово-предмет.",
       "brief": "Верно: привыкаю."
      },
      {
       "s": "Gran is used to having all the grandchildren at Christmas.",
       "ok": true,
       "why": "Всё верно: is used to + having.",
       "brief": "Верно: be used to + -ing."
      }
     ],
     "why": "used to + глагол — «раньше…»; am / is / are (getting) used to + -ing — «привык / привыкаю».",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We used to spend Christmas at Gran's.",
        "ok": true,
        "why": "Всё верно: used to + spend.",
        "brief": "Верно: used to + глагол."
       },
       {
        "s": "My brother is used to work late.",
        "ok": false,
        "why": "Есть am / is / are (или get) перед used to — дальше глагол с *-ing*: is used to *working*.",
        "brief": "Нужно -ing."
       },
       {
        "s": "Tom used to playing in a band.",
        "ok": false,
        "why": "Нет am / is / are перед used — это «раньше…»: после to глагол как в словаре: Tom used to *play*.",
        "brief": "Нужно play."
       },
       {
        "s": "My cousin is getting used to living in Britain.",
        "ok": true,
        "why": "Всё верно: is getting used to + living.",
        "brief": "Верно: привыкает."
       },
       {
        "s": "I'm used to walking my dog twice a day.",
        "ok": true,
        "why": "Всё верно: am used to + walking.",
        "brief": "Верно: be used to + -ing."
       }
      ],
      "why": "used to + глагол — «раньше…»; am / is / are (getting) used to + -ing — «привык / привыкаю»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "«Раньше…» — кто + used to + глагол как в словаре. «Привык» — кто + am / is / are used to + глагол с -ing.",
   "items": [
    {
     "ru": "Раньше я жил с бабушкой. (Теперь нет.)",
     "words": [
      "I",
      "used",
      "to",
      "live",
      "with",
      "my",
      "grandmother."
     ],
     "extra": [
      "living"
     ],
     "answer": "I used to live with my grandmother.",
     "alt": [],
     "why": "Раньше, а теперь нет — *used to live*.",
     "wrong": [],
     "extraWhy": {
      "living": "После used to (без am) — глагол как в словаре: live. living лишнее."
     },
     "other": "Начни с I used to…",
     "retry": {
      "ru": "Раньше мы каждое лето ездили в лагерь. (Теперь нет.)",
      "words": [
       "We",
       "used",
       "to",
       "go",
       "to",
       "camp",
       "every",
       "summer."
      ],
      "extra": [
       "going"
      ],
      "answer": "We used to go to camp every summer.",
      "alt": [
       "Every summer we used to go to camp."
      ],
      "why": "Раньше, а теперь нет — *used to go*.",
      "wrong": [],
      "extraWhy": {
       "going": "После used to (без are) — глагол как в словаре: go. going лишнее."
      },
      "other": "Начни с We used to…"
     }
    },
    {
     "ru": "Я привык жить с бабушкой.",
     "words": [
      "I",
      "am",
      "used",
      "to",
      "living",
      "with",
      "my",
      "grandmother."
     ],
     "extra": [
      "live"
     ],
     "answer": "I am used to living with my grandmother.",
     "alt": [],
     "why": "Привык — *am used to living*.",
     "wrong": [],
     "extraWhy": {
      "live": "После am used to — глагол с -ing: living. live лишнее."
     },
     "other": "Начни с I am used to…",
     "retry": {
      "ru": "Мы привыкли каждое лето ездить в лагерь.",
      "words": [
       "We",
       "are",
       "used",
       "to",
       "going",
       "to",
       "camp",
       "every",
       "summer."
      ],
      "extra": [
       "go"
      ],
      "answer": "We are used to going to camp every summer.",
      "alt": [],
      "why": "Привыкли — *are used to going*.",
      "wrong": [],
      "extraWhy": {
       "go": "После are used to — глагол с -ing: going. go лишнее."
      },
      "other": "Начни с We are used to…"
     }
    }
   ]
  }
 ]
};
