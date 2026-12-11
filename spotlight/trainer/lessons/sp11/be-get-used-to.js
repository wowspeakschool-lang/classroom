/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-be-get-used-to",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "be/get used to",
 "title": "be / get used to: I'm used to working hard",
 "memo": {
  "rule": "*be used to* + глагол-{o:ing} — «привык, для меня это обычно». *get used to* + глагол-{o:ing} — «привыкаю, привыкнуть» (раньше было непривычно).",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{g:привык}",
     "{b:am / is / are used to}\n+ V-{o:ing}",
     "I{b:'m used to} work{o:ing} very hard.\nЯ привык много работать."
    ],
    [
     "{r:не привык}",
     "{r:am not / isn't / aren't used to}\n+ V-{o:ing}",
     "Gran {r:isn't used to} writ{o:ing} texts.\nБабушка не привыкла писать сообщения."
    ],
    [
     "{p:привыкаю}",
     "{p:get used to} + V-{o:ing}\nI'm getting used to…\nI got used to…",
     "I{p:'m getting used to} liv{o:ing} in a big family.\nЯ привыкаю жить в большой семье."
    ]
   ]
  },
  "tables": [
   {
    "title": "be или get?",
    "head": [
     "",
     "{b:be used to}",
     "{p:get used to}"
    ],
    "rows": [
     [
      "Что",
      "*уже* привык, это обычно",
      "*процесс*: привыкаю, привык со временем"
     ],
     [
      "Пример",
      "She{b:'s used to} gett{o:ing} up early.\nОна привыкла рано вставать.",
      "She{p:'s getting used to} gett{o:ing} up early.\nОна привыкает рано вставать."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I'm used to work hard.",
    "good": "I'm used to working hard.",
    "why": "После *be used to* — глагол с *-ing*."
   },
   {
    "bad": "My brother is get used to his new school.",
    "good": "My brother is getting used to his new school.",
    "why": "Привыкает сейчас — *is getting* used to."
   },
   {
    "bad": "Gran is used with having guests.",
    "good": "Gran is used to having guests.",
    "why": "Только *to*: used *to*."
   }
  ],
  "remember": "*to* здесь — предлог (как «к» в «привык к»), поэтому после него глагол с {o:-ing}: be / get used to + {o:doing}.",
  "note": "После used to может стоять и слово-предмет: I'm used to the noise. I'm getting used to it.",
  "examples": [
   {
    "en": "I'm used to working very hard. (It's my habit.)",
    "ru": "Я привык много работать. (Это моя привычка.)"
   },
   {
    "en": "My aunt has five children, so she's used to cooking for a lot of people.",
    "ru": "У тёти пятеро детей, так что она привыкла готовить на много людей."
   },
   {
    "en": "We moved to Scotland in May, and we're still getting used to the weather.",
    "ru": "Мы переехали в Шотландию в мае и всё ещё привыкаем к погоде."
   },
   {
    "en": "After a few weeks, I got used to sharing a room with my brother.",
    "ru": "Через несколько недель я привык жить в одной комнате с братом."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Привык или привыкает?",
   "say": "Разложи предложения по смыслу.",
   "hint": "is / are used to — уже привык. is / are getting used to — ещё привыкает.",
   "items": [
    {
     "cols": [
      "уже привык (be used to)",
      "привыкает (get used to)"
     ],
     "why": "am / is / are used to — уже привык, это обычно. am / is / are getting used to — процесс: человек только привыкает.",
     "cards": [
      {
       "t": "Dad is used to driving on the left.",
       "c": 0,
       "why": "is used to — уже привык."
      },
      {
       "t": "My cousin is getting used to living in Britain.",
       "c": 1,
       "why": "is getting used to — ещё привыкает."
      },
      {
       "t": "Gran is used to having lots of visitors.",
       "c": 0,
       "why": "is used to — для бабушки это обычно."
      },
      {
       "t": "I'm slowly getting used to sharing a room with my brother.",
       "c": 1,
       "why": "'m getting used to — привыкаю (slowly)."
      },
      {
       "t": "We're used to eating dinner late.",
       "c": 0,
       "why": "'re used to — для нас это обычно."
      },
      {
       "t": "Our new neighbours are getting used to the noise from the street.",
       "c": 1,
       "why": "are getting used to — соседи новые, ещё привыкают."
      }
     ],
     "retry": {
      "cols": [
       "уже привык (be used to)",
       "привыкает (get used to)"
      ],
      "why": "am / is / are used to — уже привык, это обычно. am / is / are getting used to — процесс: человек только привыкает.",
      "cards": [
       {
        "t": "My mum is used to working at night.",
        "c": 0,
        "why": "is used to — уже привыкла."
       },
       {
        "t": "Tom is getting used to wearing glasses.",
        "c": 1,
        "why": "is getting used to — ещё привыкает."
       },
       {
        "t": "My grandparents are used to living in a small village.",
        "c": 0,
        "why": "are used to — для них это обычно."
       },
       {
        "t": "We're getting used to our new flat.",
        "c": 1,
        "why": "'re getting used to — квартира новая, привыкаем."
       },
       {
        "t": "I'm used to looking after my little sister.",
        "c": 0,
        "why": "'m used to — я уже привык."
       },
       {
        "t": "Lucy is getting used to cooking for herself.",
        "c": 1,
        "why": "is getting used to — Люси только привыкает."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери подходящий вариант",
   "hint": "Уже привык — am / is / are used to + -ing. Привыкает сейчас — am / is / are getting used to + -ing. После used to — глагол с -ing.",
   "items": [
    {
     "q": "My sister lives in London, so she ___ in heavy traffic.",
     "opts": [
      {
       "t": "is used to driving",
       "ok": true,
       "why": "Для неё это обычно — *is used to driving*."
      },
      {
       "t": "is used to drive",
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): is used to *driving*."
      },
      {
       "t": "used to driving",
       "why": "Нужно *am / is / are*: «привык» — be used to: she *is used to* driving."
      }
     ],
     "retry": {
      "q": "Grandad has been a farmer all his life, so he ___ up at five.",
      "opts": [
       {
        "t": "is used to getting",
        "ok": true,
        "why": "Для дедушки это обычно — *is used to getting* up."
       },
       {
        "t": "is used to get",
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): is used to *getting* up."
       },
       {
        "t": "used to getting",
        "why": "Нужно *am / is / are*: «привык» — be used to: he *is used to* getting up."
       }
      ]
     }
    },
    {
     "q": "We moved to Scotland a month ago. We ___ the cold weather slowly.",
     "opts": [
      {
       "t": "are getting used to",
       "ok": true,
       "why": "Переехали недавно, привыкают постепенно (slowly) — *are getting used to*."
      },
      {
       "t": "are used to",
       "why": "*be used to* — уже привык. А здесь человек только привыкает — *are getting used to*."
      },
      {
       "t": "are get used to",
       "why": "Привыкает сейчас — *am / is / are getting* used to: we *are getting* used to."
      }
     ],
     "retry": {
      "q": "Mia has just started at a new school. She ___ wearing a uniform.",
      "opts": [
       {
        "t": "is getting used to",
        "ok": true,
        "why": "Только начала учиться — ещё привыкает: *is getting used to*."
       },
       {
        "t": "is used to",
        "why": "*be used to* — уже привык. А здесь человек только привыкает — *is getting used to*."
       },
       {
        "t": "is get used to",
        "why": "Привыкает сейчас — *am / is / are getting* used to: she *is getting* used to."
       }
      ]
     }
    },
    {
     "q": "Gran ___ text messages, so she always phones us.",
     "opts": [
      {
       "t": "isn't used to writing",
       "ok": true,
       "why": "Бабушка не привыкла — *isn't used to writing*."
      },
      {
       "t": "isn't used to write",
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): isn't used to *writing*."
      },
      {
       "t": "doesn't used to writing",
       "why": "Нужно *isn't*: «не привыкла» — isn't used to writing."
      }
     ],
     "retry": {
      "q": "My little brother ___ to bed late, so he's very tired today.",
      "opts": [
       {
        "t": "isn't used to going",
        "ok": true,
        "why": "Брат не привык — *isn't used to going*."
       },
       {
        "t": "isn't used to go",
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): isn't used to *going*."
       },
       {
        "t": "doesn't used to going",
        "why": "Нужно *isn't*: «не привык» — isn't used to going."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Глагол после used to",
   "say": "Впиши глагол из скобок в нужной форме.",
   "hint": "be / get used to + глагол с -ing: used to having, used to living.",
   "items": [
    {
     "q": "My cousin is from Spain, so she is used to ___ (have) dinner at 10 pm.",
     "answers": [
      "having"
     ],
     "why": "После *be used to* — глагол с -ing: *having* (have → having).",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *having*."
      },
      {
       "a": [
        "had"
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *having*."
      }
     ],
     "other": "Впиши глагол с -ing.",
     "retry": {
      "q": "Emma has three brothers, so she is used to ___ (share) everything.",
      "answers": [
       "sharing"
      ],
      "why": "После *be used to* — глагол с -ing: *sharing* (share → sharing).",
      "wrong": [
       {
        "a": [
         "share"
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *sharing*."
       },
       {
        "a": [
         "shared"
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *sharing*."
       }
      ],
      "other": "Впиши глагол с -ing."
     }
    },
    {
     "q": "After a few weeks, I got used to ___ (live) with my aunt.",
     "answers": [
      "living"
     ],
     "why": "После *get used to* — глагол с -ing: *living*.",
     "wrong": [
      {
       "a": [
        "live"
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *living*."
      },
      {
       "a": [
        "lived"
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *living*."
      }
     ],
     "other": "Впиши глагол с -ing.",
     "retry": {
      "q": "It took Dad a year to get used to ___ (work) from home.",
      "answers": [
       "working"
      ],
      "why": "После *get used to* — глагол с -ing: *working*.",
      "wrong": [
       {
        "a": [
         "work"
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *working*."
       },
       {
        "a": [
         "worked"
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *working*."
       }
      ],
      "other": "Впиши глагол с -ing."
     }
    },
    {
     "q": "Grandma isn't used to ___ (use) a computer, so I help her.",
     "answers": [
      "using"
     ],
     "why": "После *isn't used to* — глагол с -ing: *using*.",
     "wrong": [
      {
       "a": [
        "use"
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *using*."
      },
      {
       "a": [
        "used"
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *using*."
      }
     ],
     "other": "Впиши глагол с -ing.",
     "retry": {
      "q": "Tom isn't used to ___ (look) after his baby sister, so he's a bit nervous.",
      "answers": [
       "looking"
      ],
      "why": "После *isn't used to* — глагол с -ing: *looking*.",
      "wrong": [
       {
        "a": [
         "look"
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *looking*."
       },
       {
        "a": [
         "looked"
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *looking*."
       }
      ],
      "other": "Впиши глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Жизнь в новой семье",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Уже привык / не привык — am / is / are (not) used to + -ing. Привыкаю — am / is / are getting used to. Привыкнешь — will get used to.",
   "items": [
    {
     "names": [
      "Kate",
      "Max"
     ],
     "scene": "Кейт расспрашивает Макса, который месяц живёт в британской семье по обмену.",
     "lines": [
      {
       "who": 0,
       "t": "How's life with your host family, Max?"
      },
      {
       "who": 1,
       "t": "Great, but ___ dinner at six. At home we eat at eight!",
       "opts": [
        {
         "t": "I'm not used to having",
         "ok": true,
         "why": "Для Макса это непривычно — *I'm not used to having*."
        },
        {
         "t": "I'm not used to have",
         "why": "После *used to* здесь глагол с *-ing* (to — предлог): I'm not used to *having*."
        },
        {
         "t": "I not used to having",
         "why": "Нужно *am*: I'm not used to having."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the weather?"
      },
      {
       "who": 1,
       "t": "Rain every day! But ___ it.",
       "opts": [
        {
         "t": "I'm getting used to",
         "ok": true,
         "why": "Привыкаю сейчас — *I'm getting used to* it."
        },
        {
         "t": "I'm get used to",
         "why": "Привыкает сейчас — *am / is / are getting* used to: I'm *getting* used to."
        },
        {
         "t": "I'm getting used",
         "why": "Пропущено *to*: getting used *to* it."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about your host brother?"
      },
      {
       "who": 1,
       "t": "He's really kind. He ___ with foreign students. His family has had six!",
       "opts": [
        {
         "t": "is used to living",
         "ok": true,
         "why": "Для него это обычно — *is used to living*."
        },
        {
         "t": "is used to live",
         "why": "После *used to* здесь глагол с *-ing* (to — предлог): is used to *living*."
        },
        {
         "t": "used to living",
         "why": "Нужно *am / is / are*: «привык» — be used to: he *is used to* living."
        }
       ]
      }
     ],
     "why": "Привык — be used to + -ing; привыкаю — am / is / are getting used to.",
     "retry": {
      "names": [
       "Anna",
       "Gran"
      ],
      "scene": "Анна помогает бабушке с её новым смартфоном.",
      "lines": [
       {
        "who": 0,
        "t": "Gran, do you like your new smartphone?"
       },
       {
        "who": 1,
        "t": "Not yet. ___ such tiny buttons.",
        "opts": [
         {
          "t": "I'm not used to pressing",
          "ok": true,
          "why": "Для бабушки это непривычно — *I'm not used to pressing*."
         },
         {
          "t": "I'm not used to press",
          "why": "После *used to* здесь глагол с *-ing* (to — предлог): I'm not used to *pressing*."
         },
         {
          "t": "I don't used to pressing",
          "why": "Нужно *am not*: I'm not used to pressing."
         }
        ]
       },
       {
        "who": 0,
        "t": "Don't worry, ___ it soon!",
        "opts": [
         {
          "t": "you'll get used to",
          "ok": true,
          "why": "Привыкнешь со временем — *you'll get used to* it."
         },
         {
          "t": "you'll getting used to",
          "why": "После *will* — начальная форма: you'll *get* used to it."
         },
         {
          "t": "you'll get use to",
          "why": "Пишется *used* — с -d: get used to."
         }
        ]
       },
       {
        "who": 1,
        "t": "I hope so. Your grandad ___ it already. He sends me photos all day!",
        "opts": [
         {
          "t": "is used to",
          "ok": true,
          "why": "Дедушка уже привык — *is used to* it."
         },
         {
          "t": "is use to",
          "why": "Пишется *used* — с -d: is used to."
         },
         {
          "t": "used to",
          "why": "Нужно *is*: «уже привык» — is used to it."
         }
        ]
       }
      ],
      "why": "Привык — be used to; привыкаю / привыкнешь — get used to. После used to — -ing или слово-предмет (it)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди глагол после used to",
   "hint": "После be used to и get used to глагол стоит с -ing. getting в «getting used to» — часть выражения, а не тот глагол.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят сразу после used to.",
     "text": "My cousin Olga moved to London last year. At first she wasn't used to driving on the left. Now she is used to taking the Tube every day. She is still getting used to eating fish and chips!",
     "ok": [
      14,
      23,
      34
     ],
     "notes": {
      "14": "wasn't used to driving — не привыкла водить по левой стороне.",
      "23": "is used to taking — привыкла ездить на метро.",
      "34": "getting used to eating — привыкает есть фиш-энд-чипс.",
      "31": "getting — часть get used to (привыкает); нажимать нужно глагол после used to.",
      "3": "moved — просто прошлое: переехала."
     },
     "why": "После used to — глагол с -ing: driving, taking, eating.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят сразу после used to.",
      "text": "Our new neighbour, Mr Brown, is a nurse. He is used to working at night. His children are getting used to playing quietly in the mornings. We are getting used to seeing him at the bus stop at 8 am!",
      "ok": [
       12,
       21,
       31
      ],
      "notes": {
       "12": "is used to working — привык работать ночью.",
       "21": "getting used to playing — привыкают тихо играть.",
       "31": "getting used to seeing — привыкаем видеть его.",
       "18": "getting — часть get used to (привыкают); нажимать нужно глагол после used to.",
       "28": "getting — часть get used to (привыкаем); нажимать нужно глагол после used to."
      },
      "why": "После used to — глагол с -ing: working, playing, seeing."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с used to",
   "say": "Напиши предложение целиком.",
   "hint": "Это обычно для меня — I'm used to + -ing. Это новое, но становится легче — I'm getting used to + -ing.",
   "items": [
    {
     "src": "It's normal for me to get up early.",
     "task": "Скажи то же с be used to. Начни с I'm used to…",
     "answers": [
      "I'm used to getting up early.",
      "I am used to getting up early."
     ],
     "why": "Это обычно — *I'm used to getting* up early.",
     "wrong": [
      {
       "a": [
        "I'm used to get up early.",
        "I am used to get up early."
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *getting* up."
      },
      {
       "a": [
        "I used to get up early."
       ],
       "why": "*used to + глагол* — «раньше вставал, а теперь нет». А нужно «привык»: I'm used to getting up early."
      }
     ],
     "other": "Начни с I'm used to…",
     "retry": {
      "src": "It's normal for Gran to walk five miles a day.",
      "task": "Скажи то же с be used to. Начни с Gran is used to…",
      "answers": [
       "Gran is used to walking five miles a day.",
       "Gran's used to walking five miles a day."
      ],
      "why": "Это обычно — *Gran is used to walking*.",
      "wrong": [
       {
        "a": [
         "Gran is used to walk five miles a day."
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *walking*."
       },
       {
        "a": [
         "Gran used to walk five miles a day."
        ],
        "why": "*used to + глагол* — «раньше ходила, а теперь нет». А нужно «привыкла»: Gran is used to walking."
       }
      ],
      "other": "Начни с Gran is used to…"
     }
    },
    {
     "src": "Living in a big family is new for me, but it's getting easier.",
     "task": "Скажи с get used to. Начни с I'm getting used to…",
     "answers": [
      "I'm getting used to living in a big family.",
      "I am getting used to living in a big family."
     ],
     "why": "Новое, но привыкаю — *I'm getting used to living*.",
     "wrong": [
      {
       "a": [
        "I'm getting used to live in a big family."
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *living*."
      },
      {
       "a": [
        "I'm used to living in a big family."
       ],
       "why": "*be used to* — уже привык. А здесь человек только привыкает — *I'm getting used to*."
      }
     ],
     "other": "Начни с I'm getting used to…",
     "retry": {
      "src": "Sharing a room with my sister is new for me, but it's getting easier.",
      "task": "Скажи с get used to. Начни с I'm getting used to…",
      "answers": [
       "I'm getting used to sharing a room with my sister.",
       "I am getting used to sharing a room with my sister."
      ],
      "why": "Новое, но привыкаю — *I'm getting used to sharing*.",
      "wrong": [
       {
        "a": [
         "I'm getting used to share a room with my sister."
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): used to *sharing*."
       },
       {
        "a": [
         "I'm used to sharing a room with my sister."
        ],
        "why": "*be used to* — уже привык. А здесь человек только привыкает — *I'm getting used to*."
       }
      ],
      "other": "Начни с I'm getting used to…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Почему привык?",
   "say": "Соедини начало и конец предложения.",
   "hint": "Подбери конец по смыслу: что для этого человека обычно или к чему он привыкает. После used to — глагол с -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Dad is a pilot, so he's used to",
       "r": "flying all over the world.",
       "why": "Пилот — привык летать по всему миру."
      },
      {
       "l": "My aunt has five children, so she's used to",
       "r": "cooking for a lot of people.",
       "why": "Пятеро детей — привыкла готовить на многих."
      },
      {
       "l": "Gran lives alone, so she's used to",
       "r": "doing everything herself.",
       "why": "Живёт одна — привыкла всё делать сама."
      },
      {
       "l": "We've just moved to the city, so we're getting used to",
       "r": "living in a flat.",
       "why": "Только переехали в город — привыкаем жить в квартире."
      },
      {
       "l": "My cousin has just started university, so he's getting used to",
       "r": "studying on his own.",
       "why": "Только поступил — привыкает учиться самостоятельно."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mum is a teacher, so she's used to",
        "r": "speaking in front of big groups.",
        "why": "Учитель — привыкла говорить перед классом."
       },
       {
        "l": "My uncle is a chef, so he's used to",
        "r": "working in a hot kitchen.",
        "why": "Повар — привык работать на горячей кухне."
       },
       {
        "l": "I'm the oldest child, so I'm used to",
        "r": "looking after my brothers.",
        "why": "Старший ребёнок — привык присматривать за братьями."
       },
       {
        "l": "Lucy has just got a puppy, so she's getting used to",
        "r": "getting up early to walk it.",
        "why": "Щенок появился недавно — привыкает рано вставать."
       },
       {
        "l": "My parents have just retired, so they're getting used to",
        "r": "having lots of free time.",
        "why": "Только вышли на пенсию — привыкают к свободному времени."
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
   "hint": "be / get used to + глагол с -ing. Привыкает сейчас — is getting. Предлог — только to.",
   "items": [
    {
     "s": "I'm used to walk to school on my own.",
     "bad": 3,
     "fix": [
      "walking"
     ],
     "why": "После *used to* здесь глагол с *-ing* (to — предлог): I'm used to *walking*.",
     "wrong": [
      {
       "a": [
        "walked",
        "walks"
       ],
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): *walking*."
      }
     ],
     "pick": {
      "0": "I'm — на месте: «привык» — am used to."
     },
     "retry": {
      "s": "My parents are used to work long hours.",
      "bad": 5,
      "fix": [
       "working"
      ],
      "why": "После *used to* здесь глагол с *-ing* (to — предлог): are used to *working*.",
      "wrong": [
       {
        "a": [
         "worked",
         "works"
        ],
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): *working*."
       }
      ],
      "pick": {
       "2": "are — на месте: «привыкли» — are used to."
      }
     }
    },
    {
     "s": "My brother is get used to his new glasses.",
     "bad": 3,
     "fix": [
      "getting"
     ],
     "why": "Привыкает сейчас — *am / is / are getting* used to: is *getting* used to.",
     "wrong": [
      {
       "a": [
        "got",
        "gets"
       ],
       "why": "Привыкает сейчас — *am / is / are getting* used to: is *getting* used to."
      }
     ],
     "pick": {
      "4": "used — на месте: get used to."
     },
     "retry": {
      "s": "We are get used to our new teacher.",
      "bad": 2,
      "fix": [
       "getting"
      ],
      "why": "Привыкает сейчас — *am / is / are getting* used to: are *getting* used to.",
      "wrong": [
       {
        "a": [
         "got",
         "gets"
        ],
        "why": "Привыкает сейчас — *am / is / are getting* used to: are *getting* used to."
       }
      ],
      "pick": {
       "3": "used — на месте: get used to."
      }
     }
    },
    {
     "s": "I'm slowly getting used of my new school.",
     "bad": 4,
     "fix": [
      "to"
     ],
     "why": "Предлог — только *to*: getting used *to* my new school.",
     "wrong": [
      {
       "a": [
        "with",
        "for"
       ],
       "why": "Предлог — только *to*: used to."
      }
     ],
     "pick": {
      "2": "getting — на месте: привыкаю — getting used to."
     },
     "retry": {
      "s": "Gran is used with having guests every weekend.",
      "bad": 3,
      "fix": [
       "to"
      ],
      "why": "Предлог — только *to*: is used *to* having guests.",
      "wrong": [
       {
        "a": [
         "of",
         "for"
        ],
        "why": "Предлог — только *to*: used to."
       }
      ],
      "pick": {
       "4": "having — на месте: после used to — глагол с -ing."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "be used to + -ing — привык; get used to + -ing — привыкаю. Нужны am / is / are; после used to — -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm used to doing my homework after dinner.",
       "ok": true,
       "why": "Всё верно: am used to + doing.",
       "brief": "Верно: be used to + -ing."
      },
      {
       "s": "She is used to live in a big city.",
       "ok": false,
       "why": "После *used to* здесь глагол с *-ing* (to — предлог): She is used to *living*.",
       "brief": "Нужно -ing."
      },
      {
       "s": "We're getting used to our new neighbours.",
       "ok": true,
       "why": "Всё верно: are getting used to + слово-предмет.",
       "brief": "Верно: get used to."
      },
      {
       "s": "My dad is get used to his new job.",
       "ok": false,
       "why": "Привыкает сейчас — *am / is / are getting* used to: is *getting* used to.",
       "brief": "Нужно getting."
      },
      {
       "s": "Tom is used to cycling to school in the rain.",
       "ok": true,
       "why": "Всё верно: is used to + cycling.",
       "brief": "Верно: be used to + -ing."
      }
     ],
     "why": "be used to + -ing — привык; am / is / are getting used to + -ing — привыкаю.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My aunt is used to working at weekends.",
        "ok": true,
        "why": "Всё верно: is used to + working.",
        "brief": "Верно: be used to + -ing."
       },
       {
        "s": "I'm getting used to wake up at six.",
        "ok": false,
        "why": "После *used to* здесь глагол с *-ing* (to — предлог): I'm getting used to *waking* up.",
        "brief": "Нужно -ing."
       },
       {
        "s": "Gran is used to having all the family for Sunday lunch.",
        "ok": true,
        "why": "Всё верно: is used to + having.",
        "brief": "Верно: be used to + -ing."
       },
       {
        "s": "They are used of living in the country.",
        "ok": false,
        "why": "Предлог — только *to*: are used *to* living.",
        "brief": "Нужно to."
       },
       {
        "s": "Ben is getting used to his new school.",
        "ok": true,
        "why": "Всё верно: is getting used to + слово-предмет.",
        "brief": "Верно: get used to."
       }
      ],
      "why": "be used to + -ing — привык; am / is / are getting used to + -ing — привыкаю."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Кто + am / is / are (getting) used to + глагол с -ing + остальное.",
   "items": [
    {
     "ru": "Я привык много работать.",
     "words": [
      "I",
      "am",
      "used",
      "to",
      "working",
      "very",
      "hard."
     ],
     "extra": [
      "work"
     ],
     "answer": "I am used to working very hard.",
     "alt": [],
     "why": "Привык — *am used to working*.",
     "wrong": [],
     "extraWhy": {
      "work": "После used to здесь глагол с -ing — working, work лишнее."
     },
     "other": "Начни с I am used to…",
     "retry": {
      "ru": "Моя сестра привыкла рано вставать.",
      "words": [
       "My",
       "sister",
       "is",
       "used",
       "to",
       "getting",
       "up",
       "early."
      ],
      "extra": [
       "get"
      ],
      "answer": "My sister is used to getting up early.",
      "alt": [],
      "why": "Привыкла — *is used to getting* up.",
      "wrong": [],
      "extraWhy": {
       "get": "После used to здесь глагол с -ing — getting, get лишнее."
      },
      "other": "Начни с My sister is used to…"
     }
    },
    {
     "ru": "Мы привыкаем жить в деревне.",
     "words": [
      "We",
      "are",
      "getting",
      "used",
      "to",
      "living",
      "in",
      "the",
      "country."
     ],
     "extra": [
      "live"
     ],
     "answer": "We are getting used to living in the country.",
     "alt": [],
     "why": "Привыкаем — *are getting used to living*.",
     "wrong": [
      {
       "a": "We are used to getting living in the country.",
       "why": "Сначала *getting*, потом *used to*: are getting used to."
      }
     ],
     "extraWhy": {
      "live": "После used to здесь глагол с -ing — living, live лишнее."
     },
     "other": "Начни с We are getting…",
     "retry": {
      "ru": "Мой двоюродный брат привыкает водить машину по левой стороне.",
      "words": [
       "My",
       "cousin",
       "is",
       "getting",
       "used",
       "to",
       "driving",
       "on",
       "the",
       "left."
      ],
      "extra": [
       "drive"
      ],
      "answer": "My cousin is getting used to driving on the left.",
      "alt": [],
      "why": "Привыкает — *is getting used to driving*.",
      "wrong": [
       {
        "a": "My cousin is used to getting driving on the left.",
        "why": "Сначала *getting*, потом *used to*: is getting used to."
       }
      ],
      "extraWhy": {
       "drive": "После used to здесь глагол с -ing — driving, drive лишнее."
      },
      "other": "Начни с My cousin is getting…"
     }
    }
   ]
  }
 ]
};
