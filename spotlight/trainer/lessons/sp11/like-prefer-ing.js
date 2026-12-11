/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-like-prefer-ing",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form",
 "title": "I like swimming. I prefer tea to coffee",
 "video": "10+/10+/13+/Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4",
 "memo": {
  "rule": "Говорим, что нравится *вообще* (всегда, как привычка)? После {b:like, love, enjoy, prefer, dislike, hate} — глагол с {o:‑ing}. Сравниваем — {b:prefer} A {p:to} B.",
  "table": {
   "head": [
    "Слово",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{b:like}\n{b:love}",
     "нравится\nобожаю",
     "I {b:love} read{o:ing} detective stories.\nОбожаю читать детективы."
    ],
    [
     "{b:enjoy}",
     "получаю удовольствие",
     "She {b:enjoys} help{o:ing} people.\nЕй нравится помогать людям."
    ],
    [
     "{b:dislike}\n{b:hate}",
     "не люблю\nтерпеть не могу",
     "He {b:hates} wait{o:ing}.\nОн терпеть не может ждать."
    ]
   ]
  },
  "tables": [
   {
    "title": "prefer A to B — что нравится больше",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "вещи",
      "I {b:prefer} tea {p:to} coffee.\nЯ больше люблю чай, чем кофе."
     ],
     [
      "действия",
      "I {b:prefer} walk{o:ing} {p:to} driv{o:ing}.\nЯ больше люблю ходить пешком, чем ездить."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I enjoy to play chess.",
    "good": "I enjoy playing chess.",
    "why": "После *enjoy* — только -ing."
   },
   {
    "bad": "I prefer tea than coffee.",
    "good": "I prefer tea to coffee.",
    "why": "prefer A *to* B, не than."
   },
   {
    "bad": "She prefers reading to watch TV.",
    "good": "She prefers reading to watching TV.",
    "why": "После *to* в prefer … to — тоже -ing."
   }
  ],
  "remember": "*enjoy* и *dislike* — {r:только} ‑ing. В prefer A {p:to} B оба действия с {o:‑ing}.",
  "note": "После like, love, hate, prefer бывает и to + глагол (I like to get up early) — это тоже верно. Но после enjoy и dislike — только -ing.",
  "examples": [
   {
    "en": "My brother enjoys repairing old bikes.",
    "ru": "Моему брату нравится чинить старые велосипеды."
   },
   {
    "en": "I hate doing the washing-up.",
    "ru": "Терпеть не могу мыть посуду."
   },
   {
    "en": "She prefers rock music to jazz.",
    "ru": "Рок ей нравится больше, чем джаз."
   },
   {
    "en": "We prefer cycling to taking the bus.",
    "ru": "Мы больше любим ездить на велосипеде, чем на автобусе."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После enjoy и dislike — только -ing. prefer A *to* B (не than).",
   "items": [
    {
     "q": "My brother really enjoys ___ old cars.",
     "opts": [
      {
       "t": "repairing",
       "ok": true,
       "why": "После *enjoys* — глагол с -ing: repairing."
      },
      {
       "t": "to repair",
       "why": "После *enjoys* to + глагол не ставят — только -ing: *repairing*."
      },
      {
       "t": "repair",
       "why": "Глагол без окончания после *enjoys* не ставят. Нужно -ing: *repairing*."
      }
     ],
     "retry": {
      "q": "Most teenagers dislike ___ the washing-up.",
      "opts": [
       {
        "t": "doing",
        "ok": true,
        "why": "После *dislike* — глагол с -ing: doing."
       },
       {
        "t": "to do",
        "why": "После *dislike* to + глагол не ставят — только -ing: *doing*."
       },
       {
        "t": "do",
        "why": "Глагол без окончания после *dislike* не ставят. Нужно -ing: *doing*."
       }
      ]
     }
    },
    {
     "q": "I prefer cycling ___ taking the bus.",
     "opts": [
      {
       "t": "to",
       "ok": true,
       "why": "prefer A *to* B — сравниваем с помощью *to*."
      },
      {
       "t": "than",
       "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
      },
      {
       "t": "from",
       "why": "*from* после prefer не ставят. Правильно: prefer A *to* B."
      }
     ],
     "retry": {
      "q": "She prefers rock music ___ jazz.",
      "opts": [
       {
        "t": "to",
        "ok": true,
        "why": "prefer A *to* B — сравниваем с помощью *to*."
       },
       {
        "t": "than",
        "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
       },
       {
        "t": "from",
        "why": "*from* после prefer не ставят. Правильно: prefer A *to* B."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "Впиши глагол из скобок с -ing. Не забудь про орфографию: swim — swimming, make — making.",
   "items": [
    {
     "q": "Do you enjoy ___ (look after) your little sister?",
     "answers": [
      "looking after"
     ],
     "why": "После *enjoy* — -ing: enjoy looking after.",
     "wrong": [
      {
       "a": [
        "to look after"
       ],
       "why": "После *enjoy* to + глагол не ставят — только -ing: *looking after*."
      },
      {
       "a": [
        "look after"
       ],
       "why": "После *enjoy* — -ing: *looking after*."
      }
     ],
     "other": "Глагол look after с -ing.",
     "retry": {
      "q": "My grandad dislikes ___ (use) mobile phones.",
      "answers": [
       "using"
      ],
      "why": "После *dislike* — -ing: dislikes using (e уходит).",
      "wrong": [
       {
        "a": [
         "to use"
        ],
        "why": "После *dislike* to + глагол не ставят — только -ing: *using*."
       },
       {
        "a": [
         "useing"
        ],
        "why": "Перед -ing немое e уходит: use → *using*."
       },
       {
        "a": [
         "use"
        ],
        "why": "После *dislike* — -ing: *using*."
       }
      ],
      "other": "Глагол use с -ing."
     }
    },
    {
     "q": "I prefer staying at home to ___ (go) to noisy parties.",
     "answers": [
      "going"
     ],
     "why": "В prefer … *to* … второе действие тоже с -ing. Prefer staying … to *going*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *going*."
      },
      {
       "a": [
        "to go"
       ],
       "why": "*to* уже стоит. После него — -ing: *going*."
      }
     ],
     "other": "Глагол go с -ing.",
     "retry": {
      "q": "Dad prefers cooking to ___ (eat) out.",
      "answers": [
       "eating"
      ],
      "why": "В prefer … *to* … второе действие тоже с -ing. Prefers cooking to *eating* out.",
      "wrong": [
       {
        "a": [
         "eat"
        ],
        "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *eating*."
       },
       {
        "a": [
         "to eat"
        ],
        "why": "*to* уже стоит. После него — -ing: *eating*."
       }
      ],
      "other": "Глагол eat с -ing."
     }
    },
    {
     "q": "Kate loves ___ (swim) in the sea.",
     "answers": [
      "swimming",
      "to swim"
     ],
     "why": "После *love* — -ing: loves swimming (m удваивается). Можно и loves to swim.",
     "wrong": [
      {
       "a": [
        "swiming"
       ],
       "why": "В swim перед -ing удваивается m: *swimming*."
      },
      {
       "a": [
        "swim"
       ],
       "why": "После *love* — -ing: *swimming*."
      }
     ],
     "other": "Глагол swim с -ing.",
     "retry": {
      "q": "My little brother hates ___ (make) his bed.",
      "answers": [
       "making",
       "to make"
      ],
      "why": "После *hate* — -ing: hates making (e уходит). Можно и hates to make.",
      "wrong": [
       {
        "a": [
         "makeing"
        ],
        "why": "Перед -ing немое e уходит: make → *making*."
       },
       {
        "a": [
         "make"
        ],
        "why": "После *hate* — -ing: *making*."
       }
      ],
      "other": "Глагол make с -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что они любят?",
   "hint": "Отмечай -ing после like, love, enjoy, prefer, dislike, hate и после to в prefer … to. Слова вроде nothing, morning — не глаголы.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing после like, love, enjoy, prefer, dislike, hate или после to в prefer … to.",
     "text": "My family is very different. Dad loves fishing, but Mum hates getting up early. My sister prefers painting to singing. And me? I enjoy doing nothing!",
     "ok": [
      7,
      11,
      17,
      19,
      24
     ],
     "notes": {
      "25": "*nothing* — «ничего», это не глагол с -ing."
     },
     "why": "Пять действий: loves *fishing*, hates *getting* up, prefers *painting* to *singing*, enjoy *doing*. nothing — не глагол.",
     "retry": {
      "task": "Нажми на все глаголы с -ing после like, love, enjoy, prefer, dislike, hate или после to в prefer … to.",
      "text": "Our neighbours are funny. Mr Brown enjoys gardening, but he dislikes mowing the lawn. Mrs Brown prefers reading to watching TV. Their son is always singing in the morning!",
      "ok": [
       7,
       11,
       17,
       19
      ],
      "notes": {
       "25": "*is always singing* — Present Continuous, а не -ing после like / love / enjoy…",
       "28": "*morning* — «утро», это не глагол."
      },
      "why": "Четыре действия: enjoys *gardening*, dislikes *mowing*, prefers *reading* to *watching*. is singing — другое время, morning — не глагол."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правильно или с ошибкой?",
   "hint": "enjoy, dislike — только -ing. prefer A to B (не than); после to — тоже -ing.",
   "items": [
    {
     "cols": [
      "Правильно",
      "С ошибкой"
     ],
     "cards": [
      {
       "t": "enjoy cooking",
       "c": 0,
       "why": "Верно: enjoy + -ing."
      },
      {
       "t": "prefer tea to coffee",
       "c": 0,
       "why": "Верно: prefer A to B."
      },
      {
       "t": "dislike waiting",
       "c": 0,
       "why": "Верно: dislike + -ing."
      },
      {
       "t": "enjoy to cook",
       "c": 1,
       "why": "После *enjoy* — только -ing: enjoy cooking."
      },
      {
       "t": "prefer tea than coffee",
       "c": 1,
       "why": "prefer A *to* B: prefer tea to coffee."
      },
      {
       "t": "prefer walking to drive",
       "c": 1,
       "why": "После *to* — тоже -ing: walking to driving."
      }
     ],
     "why": "Верно: enjoy cooking, prefer tea to coffee, dislike waiting. Ошибки: enjoy to cook, than, to drive.",
     "retry": {
      "cols": [
       "Правильно",
       "С ошибкой"
      ],
      "cards": [
       {
        "t": "love dancing",
        "c": 0,
        "why": "Верно: love + -ing."
       },
       {
        "t": "prefer books to films",
        "c": 0,
        "why": "Верно: prefer A to B."
       },
       {
        "t": "hate losing",
        "c": 0,
        "why": "Верно: hate + -ing."
       },
       {
        "t": "dislike to lose",
        "c": 1,
        "why": "После *dislike* — только -ing: dislike losing."
       },
       {
        "t": "prefer cats than dogs",
        "c": 1,
        "why": "prefer A *to* B: prefer cats to dogs."
       },
       {
        "t": "prefer running to swim",
        "c": 1,
        "why": "После *to* — тоже -ing: running to swimming."
       }
      ],
      "why": "Верно: love dancing, prefer books to films, hate losing. Ошибки: dislike to lose, than, to swim."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто что любит делать",
   "hint": "После like, love, enjoy, dislike, hate — -ing. prefer A to B; после to — тоже -ing.",
   "items": [
    {
     "names": [
      "Mark",
      "Lily"
     ],
     "scene": "Марк и Лили говорят о домашних делах.",
     "lines": [
      {
       "who": 0,
       "t": "Do you help at home, Lily?"
      },
      {
       "who": 1,
       "t": "Yes. I don't mind cooking, and I really enjoy ___ cakes.",
       "opts": [
        {
         "t": "baking",
         "ok": true,
         "why": "После *enjoy* — -ing: enjoy baking."
        },
        {
         "t": "to bake",
         "why": "После *enjoy* to + глагол не ставят — только -ing: *baking*."
        },
        {
         "t": "bake",
         "why": "После *enjoy* — -ing: *baking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I hate ___ the washing-up.",
       "opts": [
        {
         "t": "doing",
         "ok": true,
         "why": "После *hate* — -ing: hate doing."
        },
        {
         "t": "do",
         "why": "После *hate* — -ing: *doing*."
        },
        {
         "t": "did",
         "why": "После *hate* прошедшее время не ставят: *doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Me too! I prefer vacuuming ___ washing dishes.",
       "opts": [
        {
         "t": "to",
         "ok": true,
         "why": "prefer A *to* B: vacuuming to washing."
        },
        {
         "t": "than",
         "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
        },
        {
         "t": "from",
         "why": "*from* после prefer не ставят. Правильно: prefer A *to* B."
        }
       ]
      },
      {
       "who": 0,
       "t": "And my brother dislikes ___ his room!",
       "opts": [
        {
         "t": "tidying",
         "ok": true,
         "why": "После *dislike* — -ing: dislikes tidying."
        },
        {
         "t": "to tidy",
         "why": "После *dislike* to + глагол не ставят — только -ing: *tidying*."
        },
        {
         "t": "tidy",
         "why": "После *dislike* — -ing: *tidying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha! Mine prefers making a mess to ___ it up!",
       "opts": [
        {
         "t": "cleaning",
         "ok": true,
         "why": "В prefer … *to* … второе действие тоже с -ing. Making a mess to *cleaning*."
        },
        {
         "t": "clean",
         "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *cleaning*."
        },
        {
         "t": "cleaned",
         "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *cleaning*."
        }
       ]
      }
     ],
     "why": "enjoy baking, hate doing, prefer vacuuming to washing, dislikes tidying, prefers making … to cleaning.",
     "retry": {
      "names": [
       "Zoe",
       "Alex"
      ],
      "scene": "Зои и Алекс говорят о спорте.",
      "lines": [
       {
        "who": 0,
        "t": "What sports do you like, Alex?"
       },
       {
        "who": 1,
        "t": "I love ___ basketball. And you?",
        "opts": [
         {
          "t": "playing",
          "ok": true,
          "why": "После *love* — -ing: love playing."
         },
         {
          "t": "play",
          "why": "После *love* — -ing: *playing*."
         },
         {
          "t": "played",
          "why": "После *love* прошедшее время не ставят: *playing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I prefer tennis ___ basketball.",
        "opts": [
         {
          "t": "to",
          "ok": true,
          "why": "prefer A *to* B: tennis to basketball."
         },
         {
          "t": "than",
          "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
         },
         {
          "t": "from",
          "why": "*from* после prefer не ставят. Правильно: prefer A *to* B."
         }
        ]
       },
       {
        "who": 1,
        "t": "Do you enjoy ___ to matches too?",
        "opts": [
         {
          "t": "going",
          "ok": true,
          "why": "После *enjoy* — -ing: enjoy going."
         },
         {
          "t": "to go",
          "why": "После *enjoy* to + глагол не ставят — только -ing: *going*."
         },
         {
          "t": "go",
          "why": "После *enjoy* — -ing: *going*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Not really. I dislike ___ in crowds.",
        "opts": [
         {
          "t": "standing",
          "ok": true,
          "why": "После *dislike* — -ing: dislike standing."
         },
         {
          "t": "to stand",
          "why": "После *dislike* to + глагол не ставят — только -ing: *standing*."
         },
         {
          "t": "stand",
          "why": "После *dislike* — -ing: *standing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I see. You prefer playing to ___!",
        "opts": [
         {
          "t": "watching",
          "ok": true,
          "why": "В prefer … *to* … второе действие тоже с -ing. Playing to *watching*."
         },
         {
          "t": "watch",
          "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *watching*."
         },
         {
          "t": "watched",
          "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *watching*."
         }
        ]
       }
      ],
      "why": "love playing, prefer tennis to basketball, enjoy going, dislike standing, prefer playing to watching."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. enjoy, dislike + -ing; prefer A to B; после to — -ing.",
   "items": [
    {
     "s": "She enjoys cook for her family.",
     "bad": 2,
     "fix": [
      "cooking"
     ],
     "why": "После *enjoy* — -ing: enjoys *cooking*.",
     "wrong": [
      {
       "a": [
        "to cook"
       ],
       "why": "После *enjoy* to + глагол не ставят — только -ing: *cooking*."
      }
     ],
     "retry": {
      "s": "He dislikes wear a uniform.",
      "bad": 2,
      "fix": [
       "wearing"
      ],
      "why": "После *dislike* — -ing: dislikes *wearing*.",
      "wrong": [
       {
        "a": [
         "to wear"
        ],
        "why": "После *dislike* to + глагол не ставят — только -ing: *wearing*."
       }
      ]
     }
    },
    {
     "s": "I prefer football than hockey.",
     "bad": 3,
     "fix": [
      "to"
     ],
     "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "*from* после prefer не ставят. Правильно: prefer A *to* B."
      }
     ],
     "retry": {
      "s": "We prefer the sea than the mountains.",
      "bad": 4,
      "fix": [
       "to"
      ],
      "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "*from* после prefer не ставят. Правильно: prefer A *to* B."
       }
      ]
     }
    },
    {
     "s": "Ann prefers writing emails to call people.",
     "bad": 5,
     "fix": [
      "calling"
     ],
     "why": "В prefer … *to* … второе действие тоже с -ing. Writing to *calling*.",
     "pick": {
      "4": "*to* на месте: prefer A to B. Ошибка — в глаголе после него."
     },
     "retry": {
      "s": "Tom prefers walking to take the bus.",
      "bad": 4,
      "fix": [
       "taking"
      ],
      "why": "В prefer … *to* … второе действие тоже с -ing. Walking to *taking*.",
      "pick": {
       "3": "*to* на месте: prefer A to B. Ошибка — в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Какой у них характер?",
   "hint": "Подбери к человеку его привычку. Обрати внимание: после love, enjoy, hate, dislike, prefer — -ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "Sam is very sporty.",
       "r": "He enjoys running and swimming.",
       "why": "Спортивный — любит бегать и плавать: *enjoys running*."
      },
      {
       "l": "Ella is a night owl.",
       "r": "She hates getting up early.",
       "why": "«Сова» — не любит рано вставать: *hates getting up*."
      },
      {
       "l": "Max is very shy.",
       "r": "He dislikes speaking in public.",
       "why": "Застенчивый — не любит выступать: *dislikes speaking*."
      },
      {
       "l": "Nina is a bookworm.",
       "r": "She prefers reading to going out.",
       "why": "Книжный червь — книги вместо прогулок: *prefers reading to going out*."
      },
      {
       "l": "Ben is a born chef.",
       "r": "He loves cooking for his friends.",
       "why": "Прирождённый повар — любит готовить: *loves cooking*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mia is an animal lover.",
        "r": "She enjoys walking dogs at the shelter.",
        "why": "Любит животных — гуляет с собаками: *enjoys walking*."
       },
       {
        "l": "Leo is very lazy.",
        "r": "He hates doing housework.",
        "why": "Лентяй — не любит домашние дела: *hates doing*."
       },
       {
        "l": "Kate is a city girl.",
        "r": "She prefers shopping to walking in the countryside.",
        "why": "Городская — магазины вместо деревни: *prefers shopping to walking*."
       },
       {
        "l": "Paul is an early bird.",
        "r": "He loves getting up at dawn.",
        "why": "«Жаворонок» — любит вставать на рассвете: *loves getting up*."
       },
       {
        "l": "Ann is very quiet.",
        "r": "She dislikes going to noisy parties.",
        "why": "Тихоня — не любит шумные вечеринки: *dislikes going*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с prefer",
   "hint": "Что нравится больше — сразу после prefer, что меньше — после to. Действия — с -ing.",
   "items": [
    {
     "src": "I like coffee. But I like tea more.",
     "task": "Скажи с prefer … to …",
     "answers": [
      "I prefer tea to coffee."
     ],
     "why": "Больше нравится чай: I prefer *tea to coffee*.",
     "wrong": [
      {
       "a": [
        "I prefer tea than coffee."
       ],
       "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
      },
      {
       "a": [
        "I prefer coffee to tea."
       ],
       "why": "Наоборот: больше нравится чай — он идёт сразу после prefer."
      }
     ],
     "other": "I prefer tea …",
     "retry": {
      "src": "I like dogs. But I like cats more.",
      "task": "Скажи с prefer … to …",
      "answers": [
       "I prefer cats to dogs."
      ],
      "why": "Больше нравятся кошки: I prefer *cats to dogs*.",
      "wrong": [
       {
        "a": [
         "I prefer cats than dogs."
        ],
        "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
       },
       {
        "a": [
         "I prefer dogs to cats."
        ],
        "why": "Наоборот: больше нравятся кошки — они идут сразу после prefer."
       }
      ],
      "other": "I prefer cats …"
     }
    },
    {
     "src": "I like walking. But I like cycling more.",
     "task": "Скажи с prefer … to …",
     "answers": [
      "I prefer cycling to walking."
     ],
     "why": "Больше нравится велосипед: I prefer *cycling to walking*.",
     "wrong": [
      {
       "a": [
        "I prefer cycling to walk."
       ],
       "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *walking*."
      },
      {
       "a": [
        "I prefer cycling than walking."
       ],
       "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
      },
      {
       "a": [
        "I prefer walking to cycling."
       ],
       "why": "Наоборот: больше нравится cycling — он идёт сразу после prefer."
      }
     ],
     "other": "I prefer cycling …",
     "retry": {
      "src": "Ben likes watching films. But he likes reading books more.",
      "task": "Скажи с prefer … to …",
      "answers": [
       "Ben prefers reading books to watching films.",
       "He prefers reading books to watching films."
      ],
      "why": "Больше нравится читать: Ben prefers *reading books to watching films*.",
      "wrong": [
       {
        "a": [
         "Ben prefers reading books to watch films."
        ],
        "why": "В prefer … *to* … второе действие тоже с -ing. Нужно *watching*."
       },
       {
        "a": [
         "Ben prefers reading books than watching films."
        ],
        "why": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
       },
       {
        "a": [
         "Ben prefer reading books to watching films."
        ],
        "why": "Ben — он: prefer*s*."
       }
      ],
      "other": "Ben prefers reading books …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "enjoy, dislike — только -ing. prefer A to B (не than), после to — -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My dad enjoys fishing at the weekend.",
       "ok": true,
       "why": "Верно: enjoy + -ing.",
       "brief": "Да: enjoys fishing."
      },
      {
       "s": "I dislike to get up early.",
       "ok": false,
       "why": "После *dislike* — только -ing: I dislike *getting* up early.",
       "brief": "Нужно: dislike getting."
      },
      {
       "s": "She prefers summer to winter.",
       "ok": true,
       "why": "Верно: prefer A to B.",
       "brief": "Да: summer to winter."
      },
      {
       "s": "We prefer staying in to going out.",
       "ok": true,
       "why": "Верно: оба действия с -ing.",
       "brief": "Да: staying in to going out."
      },
      {
       "s": "Do you prefer tea than coffee?",
       "ok": false,
       "why": "prefer A *to* B: Do you prefer tea *to* coffee?",
       "brief": "Нужно: tea to coffee."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "enjoy fishing, dislike getting up, prefer summer to winter, staying in to going out — верно; than после prefer — ошибка.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My mum hates driving in the rain.",
        "ok": true,
        "why": "Верно: hate + -ing.",
        "brief": "Да: hates driving."
       },
       {
        "s": "He enjoys to play the guitar.",
        "ok": false,
        "why": "После *enjoy* — только -ing: He enjoys *playing* the guitar.",
        "brief": "Нужно: enjoys playing."
       },
       {
        "s": "I prefer books to films.",
        "ok": true,
        "why": "Верно: prefer A to B.",
        "brief": "Да: books to films."
       },
       {
        "s": "They prefer swimming to run.",
        "ok": false,
        "why": "В prefer … *to* … второе действие тоже с -ing. Swimming to *running*.",
        "brief": "Нужно: to running."
       },
       {
        "s": "Kids love playing in the snow.",
        "ok": true,
        "why": "Верно: love + -ing.",
        "brief": "Да: love playing."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "hate driving, prefer books to films, love playing — верно; enjoy to play и to run — ошибки."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "После enjoy, hate — -ing. prefer A to B (не than). Одно слово лишнее.",
   "items": [
    {
     "ru": "Моему брату нравится играть в шахматы.",
     "words": [
      "My",
      "brother",
      "enjoys",
      "playing",
      "chess"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *enjoy* to не ставят — только -ing."
     },
     "answer": "My brother enjoys playing chess.",
     "why": "После *enjoy* — -ing: enjoys playing.",
     "other": "Начни с My brother enjoys …",
     "retry": {
      "ru": "Моя сестра терпеть не может мыть посуду.",
      "words": [
       "My",
       "sister",
       "hates",
       "washing",
       "the",
       "dishes"
      ],
      "extra": [
       "wash"
      ],
      "extraWhy": {
       "wash": "После *hate* — -ing: *washing*, а не wash."
      },
      "answer": "My sister hates washing the dishes.",
      "why": "После *hate* — -ing: hates washing.",
      "other": "Начни с My sister hates …"
     }
    },
    {
     "ru": "Я больше люблю ходить пешком, чем ездить на автобусе.",
     "words": [
      "I",
      "prefer",
      "walking",
      "to",
      "taking",
      "the",
      "bus"
     ],
     "extra": [
      "than"
     ],
     "extraWhy": {
      "than": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
     },
     "answer": "I prefer walking to taking the bus.",
     "why": "prefer A *to* B, оба действия с -ing.",
     "other": "Начни с I prefer walking …",
     "retry": {
      "ru": "Она больше любит рисовать, чем петь.",
      "words": [
       "She",
       "prefers",
       "drawing",
       "to",
       "singing"
      ],
      "extra": [
       "than"
      ],
      "extraWhy": {
       "than": "После *prefer* сравнивают с помощью *to*: prefer A to B. than здесь не ставят."
      },
      "answer": "She prefers drawing to singing.",
      "why": "prefer A *to* B, оба действия с -ing.",
      "other": "Начни с She prefers drawing …"
     }
    }
   ]
  }
 ]
};
