/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-past-simple-irregular",
 "grade": 5,
 "group": "10+",
 "module": "Module 9 · Modern living",
 "topic": "Past Simple",
 "title": "Past Simple: неправильные глаголы",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "У неправильных глаголов прошедшее время — *особое слово*, без -ed. Его надо запомнить: go → went, see → saw. Форма одна для всех: I, he, they went.",
  "table": {
   "title": "Неправильные глаголы этого урока",
   "head": [
    "Глагол",
    "Прошлое",
    "По-русски"
   ],
   "rows": [
    [
     "go",
     "{o:went}",
     "пошёл, поехал"
    ],
    [
     "see",
     "{o:saw}",
     "увидел"
    ],
    [
     "buy",
     "{o:bought}",
     "купил"
    ],
    [
     "eat",
     "{o:ate}",
     "съел"
    ],
    [
     "drink",
     "{o:drank}",
     "выпил"
    ],
    [
     "make",
     "{o:made}",
     "сделал, приготовил"
    ],
    [
     "have",
     "{o:had}",
     "имел, ел"
    ],
    [
     "come",
     "{o:came}",
     "пришёл"
    ],
    [
     "get",
     "{o:got}",
     "получил"
    ],
    [
     "give",
     "{o:gave}",
     "дал, подарил"
    ],
    [
     "take",
     "{o:took}",
     "взял"
    ],
    [
     "meet",
     "{o:met}",
     "встретил"
    ],
    [
     "write",
     "{o:wrote}",
     "написал"
    ],
    [
     "swim",
     "{o:swam}",
     "плавал"
    ],
    [
     "win",
     "{o:won}",
     "выиграл"
    ],
    [
     "sing",
     "{o:sang}",
     "спел"
    ]
   ]
  },
  "tables": [
   {
    "title": "Правильный или неправильный?",
    "head": [
     "",
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "правильный",
      "+ {o:ed}",
      "We play{o:ed} games.\nМы играли в игры."
     ],
     [
      "неправильный",
      "особая форма",
      "We {o:went} to the cinema.\nМы ходили в кино."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We goed to the zoo.",
    "good": "We went to the zoo.",
    "why": "*go* — неправильный: *went*."
   },
   {
    "bad": "Yesterday I buy a present.",
    "good": "Yesterday I bought a present.",
    "why": "*yesterday* — прошлое: *bought*."
   },
   {
    "bad": "She eated a pizza.",
    "good": "She ate a pizza.",
    "why": "*eat* — неправильный: *ate*."
   }
  ],
  "remember": "К неправильным глаголам *-ed не добавляем*: go → {o:went}, а не goed. Формы учим по таблице.",
  "note": "Полный список — в таблице Irregular Verbs в конце учебника.",
  "examples": [
   {
    "en": "We went to the cinema last Saturday.",
    "ru": "В прошлую субботу мы ходили в кино."
   },
   {
    "en": "I saw a great film yesterday.",
    "ru": "Вчера я посмотрел отличный фильм."
   },
   {
    "en": "Mum made a cake for my birthday.",
    "ru": "Мама испекла торт на мой день рождения."
   },
   {
    "en": "He bought a present for his sister.",
    "ru": "Он купил подарок для сестры."
   },
   {
    "en": "They had pizza for dinner.",
    "ru": "На ужин у них была пицца."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Глагол и его прошедшее время",
   "say": "Соедини глагол с его формой прошедшего времени.",
   "hint": "У неправильных глаголов прошедшее время — особое слово. Вспомни таблицу в памятке.",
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
       "l": "buy",
       "r": "bought",
       "why": "buy → *bought*."
      },
      {
       "l": "eat",
       "r": "ate",
       "why": "eat → *ate*."
      },
      {
       "l": "make",
       "r": "made",
       "why": "make → *made*."
      },
      {
       "l": "give",
       "r": "gave",
       "why": "give → *gave*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "have",
        "r": "had",
        "why": "have → *had*."
       },
       {
        "l": "come",
        "r": "came",
        "why": "come → *came*."
       },
       {
        "l": "drink",
        "r": "drank",
        "why": "drink → *drank*."
       },
       {
        "l": "take",
        "r": "took",
        "why": "take → *took*."
       },
       {
        "l": "write",
        "r": "wrote",
        "why": "write → *wrote*."
       },
       {
        "l": "meet",
        "r": "met",
        "why": "meet → *met*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Прошлое (yesterday, last…) → особая форма неправильного глагола, без -ed.",
   "items": [
    {
     "q": "Last Saturday we ___ to the theme park.",
     "opts": [
      {
       "t": "went",
       "ok": true,
       "why": "go — неправильный: *went*."
      },
      {
       "t": "goed",
       "why": "*go* — неправильный глагол, -ed к нему не добавляем: *went*."
      },
      {
       "t": "go",
       "why": "*Last Saturday* — прошлое: *went*."
      }
     ],
     "retry": {
      "q": "Yesterday my dad ___ to work by bus.",
      "opts": [
       {
        "t": "went",
        "ok": true,
        "why": "go — неправильный: *went*."
       },
       {
        "t": "goed",
        "why": "*go* — неправильный глагол, -ed к нему не добавляем: *went*."
       },
       {
        "t": "goes",
        "why": "*Yesterday* — прошлое: *went*."
       }
      ]
     }
    },
    {
     "q": "I ___ a funny film at the cinema yesterday.",
     "opts": [
      {
       "t": "saw",
       "ok": true,
       "why": "see — неправильный: *saw*."
      },
      {
       "t": "seed",
       "why": "*see* — неправильный глагол, -ed к нему не добавляем: *saw*."
      },
      {
       "t": "see",
       "why": "*yesterday* — прошлое: *saw*."
      }
     ],
     "retry": {
      "q": "We ___ a big shark at the aquarium last week.",
      "opts": [
       {
        "t": "saw",
        "ok": true,
        "why": "see — неправильный: *saw*."
       },
       {
        "t": "seed",
        "why": "*see* — неправильный глагол, -ed к нему не добавляем: *saw*."
       },
       {
        "t": "see",
        "why": "*last week* — прошлое: *saw*."
       }
      ]
     }
    },
    {
     "q": "Granny ___ me a nice present last week.",
     "opts": [
      {
       "t": "gave",
       "ok": true,
       "why": "give — неправильный: *gave*."
      },
      {
       "t": "gived",
       "why": "*give* — неправильный глагол, -ed к нему не добавляем: *gave*."
      },
      {
       "t": "gives",
       "why": "*last week* — прошлое: *gave*."
      }
     ],
     "retry": {
      "q": "Tom ___ me a letter last month.",
      "opts": [
       {
        "t": "wrote",
        "ok": true,
        "why": "write — неправильный: *wrote*."
       },
       {
        "t": "writed",
        "why": "*write* — неправильный глагол, -d к нему не добавляем: *wrote*."
       },
       {
        "t": "writes",
        "why": "*last month* — прошлое: *wrote*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правильный или неправильный?",
   "say": "Разложи глаголы по столбикам.",
   "hint": "Правильный глагол в прошедшем времени получает *-ed* (played). Неправильный меняется целиком (go → went).",
   "items": [
    {
     "cols": [
      "*правильный* (+ed)",
      "*неправильный*"
     ],
     "why": "Правильные — +ed; неправильные — особая форма.",
     "cards": [
      {
       "t": "play",
       "c": 0,
       "why": "play → play*ed*."
      },
      {
       "t": "visit",
       "c": 0,
       "why": "visit → visit*ed*."
      },
      {
       "t": "watch",
       "c": 0,
       "why": "watch → watch*ed*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "go → *went*."
      },
      {
       "t": "see",
       "c": 1,
       "why": "see → *saw*."
      },
      {
       "t": "buy",
       "c": 1,
       "why": "buy → *bought*."
      },
      {
       "t": "eat",
       "c": 1,
       "why": "eat → *ate*."
      }
     ],
     "retry": {
      "cols": [
       "*правильный* (+ed)",
       "*неправильный*"
      ],
      "why": "Правильные — +ed; неправильные — особая форма.",
      "cards": [
       {
        "t": "dance",
        "c": 0,
        "why": "dance → dance*d*."
       },
       {
        "t": "cook",
        "c": 0,
        "why": "cook → cook*ed*."
       },
       {
        "t": "help",
        "c": 0,
        "why": "help → help*ed*."
       },
       {
        "t": "have",
        "c": 1,
        "why": "have → *had*."
       },
       {
        "t": "make",
        "c": 1,
        "why": "make → *made*."
       },
       {
        "t": "come",
        "c": 1,
        "why": "come → *came*."
       },
       {
        "t": "drink",
        "c": 1,
        "why": "drink → *drank*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в прошедшее время",
   "say": "Напиши глагол из скобок в прошедшем времени.",
   "hint": "Это неправильные глаголы: -ed не добавляем, берём особую форму из таблицы.",
   "items": [
    {
     "q": "We ___ (have) pizza for dinner last night.",
     "answers": [
      "had"
     ],
     "why": "have → *had*.",
     "wrong": [
      {
       "a": [
        "haved"
       ],
       "why": "*have* — неправильный: *had*."
      },
      {
       "a": [
        "have"
       ],
       "why": "*last night* — прошлое: *had*."
      }
     ],
     "other": "Вспомни прошедшее время глагола have.",
     "retry": {
      "q": "Mum ___ (make) a chocolate cake yesterday.",
      "answers": [
       "made"
      ],
      "why": "make → *made*.",
      "wrong": [
       {
        "a": [
         "maked"
        ],
        "why": "*make* — неправильный: *made*."
       },
       {
        "a": [
         "makes"
        ],
        "why": "*yesterday* — прошлое: *made*."
       }
      ],
      "other": "Вспомни прошедшее время глагола make."
     }
    },
    {
     "q": "I ___ (buy) a new T-shirt last Saturday.",
     "answers": [
      "bought"
     ],
     "why": "buy → *bought*.",
     "wrong": [
      {
       "a": [
        "buyed"
       ],
       "why": "*buy* — неправильный: *bought*."
      },
      {
       "a": [
        "buy"
       ],
       "why": "*last Saturday* — прошлое: *bought*."
      }
     ],
     "other": "Вспомни прошедшее время глагола buy.",
     "retry": {
      "q": "My sister ___ (get) a puppy for her birthday last week.",
      "answers": [
       "got"
      ],
      "why": "get → *got*.",
      "wrong": [
       {
        "a": [
         "getted"
        ],
        "why": "*get* — неправильный: *got*."
       },
       {
        "a": [
         "gets"
        ],
        "why": "*last week* — прошлое: *got*."
       }
      ],
      "other": "Вспомни прошедшее время глагола get."
     }
    },
    {
     "q": "The children ___ (eat) all the sandwiches at the party yesterday.",
     "answers": [
      "ate"
     ],
     "why": "eat → *ate*.",
     "wrong": [
      {
       "a": [
        "eated"
       ],
       "why": "*eat* — неправильный: *ate*."
      },
      {
       "a": [
        "eat"
       ],
       "why": "*yesterday* — прошлое: *ate*."
      }
     ],
     "other": "Вспомни прошедшее время глагола eat.",
     "retry": {
      "q": "We ___ (drink) hot chocolate at the café yesterday.",
      "answers": [
       "drank"
      ],
      "why": "drink → *drank*.",
      "wrong": [
       {
        "a": [
         "drinked"
        ],
        "why": "*drink* — неправильный: *drank*."
       },
       {
        "a": [
         "drink"
        ],
        "why": "*yesterday* — прошлое: *drank*."
       }
      ],
      "other": "Вспомни прошедшее время глагола drink."
     }
    },
    {
     "q": "My friends ___ (come) to my party last Sunday.",
     "answers": [
      "came"
     ],
     "why": "come → *came*.",
     "wrong": [
      {
       "a": [
        "comed"
       ],
       "why": "*come* — неправильный: *came*."
      },
      {
       "a": [
        "come"
       ],
       "why": "*last Sunday* — прошлое: *came*."
      }
     ],
     "other": "Вспомни прошедшее время глагола come.",
     "retry": {
      "q": "Tom ___ (take) lots of photos at the zoo yesterday.",
      "answers": [
       "took"
      ],
      "why": "take → *took*.",
      "wrong": [
       {
        "a": [
         "taked"
        ],
        "why": "*take* — неправильный: *took*."
       },
       {
        "a": [
         "takes"
        ],
        "why": "*yesterday* — прошлое: *took*."
       }
      ],
      "other": "Вспомни прошедшее время глагола take."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди неправильные глаголы",
   "hint": "Неправильные глаголы в прошедшем времени не кончаются на -ed: went, bought, had. Глаголы с -ed — правильные.",
   "items": [
    {
     "task": "Нажми на все неправильные глаголы в прошедшем времени. Глаголы с -ed не отмечай.",
     "text": "Last Sunday Ben went to the cinema with his dad. They bought popcorn and watched a cartoon. Ben laughed a lot. After the film they had pizza.",
     "ok": [
      3,
      11,
      25
     ],
     "notes": {
      "14": "*watched* — прошедшее время, но правильный глагол (+ed).",
      "18": "*laughed* — прошедшее время, но правильный глагол (+ed).",
      "0": "*Last* — подсказка прошлого, а не глагол."
     },
     "why": "went (go), bought (buy), had (have) — неправильные; watched, laughed — правильные.",
     "retry": {
      "task": "Нажми на все неправильные глаголы в прошедшем времени. Глаголы с -ed не отмечай.",
      "text": "Yesterday Kate met her friends in the park. They played football and ate sandwiches. Then Kate came home and wrote a story.",
      "ok": [
       2,
       12,
       16,
       19
      ],
      "notes": {
       "9": "*played* — прошедшее время, но правильный глагол (+ed).",
       "0": "*Yesterday* — подсказка прошлого, а не глагол."
      },
      "why": "met (meet), ate (eat), came (come), wrote (write) — неправильные; played — правильный."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Отличные новости",
   "say": "Выбери глагол в каждой реплике с пропуском.",
   "hint": "Неправильный глагол в прошедшем времени — особое слово, без -ed.",
   "items": [
    {
     "names": [
      "Sophie",
      "Jack"
     ],
     "scene": "Софи рассказывает Джеку о своём дне рождения.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Jack! It was my birthday yesterday!"
      },
      {
       "who": 1,
       "t": "Happy birthday, Sophie! Tell me about it!"
      },
      {
       "who": 0,
       "t": "My parents ___ me a new bike!",
       "opts": [
        {
         "t": "gave",
         "ok": true,
         "why": "give → *gave*."
        },
        {
         "t": "gived",
         "why": "*give* — неправильный: *gave*."
        },
        {
         "t": "give",
         "why": "Это было вчера — нужно *gave*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! I ___ a new bike last year too.",
       "opts": [
        {
         "t": "got",
         "ok": true,
         "why": "get → *got*."
        },
        {
         "t": "getted",
         "why": "*get* — неправильный: *got*."
        },
        {
         "t": "get",
         "why": "*last year* — прошлое: *got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And Mum ___ a big chocolate cake.",
       "opts": [
        {
         "t": "made",
         "ok": true,
         "why": "make → *made*."
        },
        {
         "t": "maked",
         "why": "*make* — неправильный: *made*."
        },
        {
         "t": "makes",
         "why": "Это было вчера — нужно *made*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Mmm! Was it good?"
      },
      {
       "who": 0,
       "t": "Yes! My friends and I ___ it all in ten minutes!",
       "opts": [
        {
         "t": "ate",
         "ok": true,
         "why": "eat → *ate*."
        },
        {
         "t": "eated",
         "why": "*eat* — неправильный: *ate*."
        },
        {
         "t": "eat",
         "why": "Это было вчера — нужно *ate*."
        }
       ]
      }
     ],
     "why": "gave, got, made, ate — неправильные глаголы, без -ed.",
     "retry": {
      "names": [
       "Emma",
       "Tom"
      ],
      "scene": "Эмма рассказывает Тому о поездке в Лондон.",
      "lines": [
       {
        "who": 0,
        "t": "Last weekend we ___ to London!",
        "opts": [
         {
          "t": "went",
          "ok": true,
          "why": "go → *went*."
         },
         {
          "t": "goed",
          "why": "*go* — неправильный: *went*."
         },
         {
          "t": "go",
          "why": "*Last weekend* — прошлое: *went*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! Tell me everything!"
       },
       {
        "who": 0,
        "t": "We ___ Big Ben and the London Eye.",
        "opts": [
         {
          "t": "saw",
          "ok": true,
          "why": "see → *saw*."
         },
         {
          "t": "seed",
          "why": "*see* — неправильный: *saw*."
         },
         {
          "t": "see",
          "why": "Это было в выходные — нужно *saw*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lucky you!"
       },
       {
        "who": 0,
        "t": "I ___ a T-shirt with a red bus on it.",
        "opts": [
         {
          "t": "bought",
          "ok": true,
          "why": "buy → *bought*."
         },
         {
          "t": "buyed",
          "why": "*buy* — неправильный: *bought*."
         },
         {
          "t": "buy",
          "why": "Это было в выходные — нужно *bought*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Nice! Was the food good?"
       },
       {
        "who": 0,
        "t": "Yes! We ___ fish and chips.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "have → *had*."
         },
         {
          "t": "haved",
          "why": "*have* — неправильный: *had*."
         },
         {
          "t": "have",
          "why": "Это было в выходные — нужно *had*."
         }
        ]
       }
      ],
      "why": "went, saw, bought, had — неправильные глаголы, без -ed."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Это было в прошлом",
   "say": "Перепиши предложение целиком. Слово времени можно поставить в начало или в конец.",
   "hint": "Замени слово времени (every … → last … / yesterday) и поставь глагол в прошедшее время по таблице. -s в прошедшем не нужно.",
   "items": [
    {
     "src": "I go to the swimming pool every Saturday.",
     "task": "Вместо every Saturday — last Saturday.",
     "answers": [
      "I went to the swimming pool last Saturday.",
      "Last Saturday I went to the swimming pool."
     ],
     "why": "go → *went*.",
     "wrong": [
      {
       "a": [
        "I goed to the swimming pool last Saturday.",
        "Last Saturday I goed to the swimming pool."
       ],
       "why": "*go* — неправильный: *went*."
      },
      {
       "a": [
        "I go to the swimming pool last Saturday.",
        "Last Saturday I go to the swimming pool."
       ],
       "why": "*last Saturday* — прошлое: *went*."
      }
     ],
     "other": "Поменяй every на last и поставь глагол в прошедшее время.",
     "retry": {
      "src": "We see our granny every Sunday.",
      "task": "Вместо every Sunday — last Sunday.",
      "answers": [
       "We saw our granny last Sunday.",
       "Last Sunday we saw our granny."
      ],
      "why": "see → *saw*.",
      "wrong": [
       {
        "a": [
         "We seed our granny last Sunday.",
         "Last Sunday we seed our granny."
        ],
        "why": "*see* — неправильный: *saw*."
       },
       {
        "a": [
         "We see our granny last Sunday.",
         "Last Sunday we see our granny."
        ],
        "why": "*last Sunday* — прошлое: *saw*."
       }
      ],
      "other": "Поменяй every на last и поставь глагол в прошедшее время."
     }
    },
    {
     "src": "Tom eats a sandwich every day.",
     "task": "Вместо every day — yesterday.",
     "answers": [
      "Tom ate a sandwich yesterday.",
      "Yesterday Tom ate a sandwich."
     ],
     "why": "eat → *ate*; -s в прошедшем не нужно.",
     "wrong": [
      {
       "a": [
        "Tom eated a sandwich yesterday.",
        "Yesterday Tom eated a sandwich."
       ],
       "why": "*eat* — неправильный: *ate*."
      },
      {
       "a": [
        "Tom eats a sandwich yesterday.",
        "Yesterday Tom eats a sandwich."
       ],
       "why": "*yesterday* — прошлое: *ate*."
      }
     ],
     "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время.",
     "retry": {
      "src": "My sister drinks milk every day.",
      "task": "Вместо every day — yesterday.",
      "answers": [
       "My sister drank milk yesterday.",
       "Yesterday my sister drank milk."
      ],
      "why": "drink → *drank*; -s в прошедшем не нужно.",
      "wrong": [
       {
        "a": [
         "My sister drinked milk yesterday.",
         "Yesterday my sister drinked milk."
        ],
        "why": "*drink* — неправильный: *drank*."
       },
       {
        "a": [
         "My sister drinks milk yesterday.",
         "Yesterday my sister drinks milk."
        ],
        "why": "*yesterday* — прошлое: *drank*."
       }
      ],
      "other": "Поменяй every day на yesterday и поставь глагол в прошедшее время."
     }
    },
    {
     "src": "They swim in the sea every summer.",
     "task": "Вместо every summer — last summer.",
     "answers": [
      "They swam in the sea last summer.",
      "Last summer they swam in the sea."
     ],
     "why": "swim → *swam*.",
     "wrong": [
      {
       "a": [
        "They swimmed in the sea last summer.",
        "Last summer they swimmed in the sea."
       ],
       "why": "*swim* — неправильный: *swam*."
      },
      {
       "a": [
        "They swim in the sea last summer.",
        "Last summer they swim in the sea."
       ],
       "why": "*last summer* — прошлое: *swam*."
      }
     ],
     "other": "Поменяй every на last и поставь глагол в прошедшее время.",
     "retry": {
      "src": "Kate sings in the school concert every year.",
      "task": "Вместо every year — last year.",
      "answers": [
       "Kate sang in the school concert last year.",
       "Last year Kate sang in the school concert."
      ],
      "why": "sing → *sang*; -s в прошедшем не нужно.",
      "wrong": [
       {
        "a": [
         "Kate singed in the school concert last year.",
         "Last year Kate singed in the school concert."
        ],
        "why": "*sing* — неправильный: *sang*."
       },
       {
        "a": [
         "Kate sings in the school concert last year.",
         "Last year Kate sings in the school concert."
        ],
        "why": "*last year* — прошлое: *sang*."
       }
      ],
      "other": "Поменяй every на last и поставь глагол в прошедшее время."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Неправильные глаголы в прошедшем времени — особые слова. Правильные кончаются на -ed.",
   "items": [
    {
     "q": "Три слова — прошедшее время неправильных глаголов. Какое лишнее?",
     "cards": [
      {
       "t": "went",
       "why": "go → went — неправильный. Подходит."
      },
      {
       "t": "saw",
       "why": "see → saw — неправильный. Подходит."
      },
      {
       "t": "bought",
       "why": "buy → bought — неправильный. Подходит."
      },
      {
       "t": "walked",
       "ok": true,
       "why": "walk → walk*ed* — правильный глагол. Это лишнее."
      }
     ],
     "why": "went, saw, bought — неправильные; walked — правильный (+ed).",
     "retry": {
      "q": "Три слова — прошедшее время неправильных глаголов. Какое лишнее?",
      "cards": [
       {
        "t": "came",
        "why": "come → came — неправильный. Подходит."
       },
       {
        "t": "ate",
        "why": "eat → ate — неправильный. Подходит."
       },
       {
        "t": "made",
        "why": "make → made — неправильный. Подходит."
       },
       {
        "t": "cooked",
        "ok": true,
        "why": "cook → cook*ed* — правильный глагол. Это лишнее."
       }
      ],
      "why": "came, ate, made — неправильные; cooked — правильный (+ed)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "Проверь глагол: прошлое ли это и правильная ли форма неправильного глагола.",
   "items": [
    {
     "s": "Yesterday we goed to the zoo.",
     "bad": 2,
     "fix": [
      "went"
     ],
     "why": "go → *went*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "*Yesterday* — прошлое: *went*."
      }
     ],
     "pick": {
      "0": "*Yesterday* — верно: подсказка, что нужно прошедшее время."
     },
     "retry": {
      "s": "Last week Dad taked us to the museum.",
      "bad": 3,
      "fix": [
       "took"
      ],
      "why": "take → *took*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "*Last week* — прошлое: *took*."
       }
      ],
      "pick": {
       "0": "*Last* — верно: last week — подсказка прошлого."
      }
     }
    },
    {
     "s": "Last Saturday I see a great film.",
     "bad": 3,
     "fix": [
      "saw"
     ],
     "why": "*Last Saturday* — прошлое: see → *saw*.",
     "wrong": [
      {
       "a": [
        "seed"
       ],
       "why": "*see* — неправильный: *saw*."
      }
     ],
     "pick": {
      "6": "*film* — верно, ошибка в глаголе."
     },
     "retry": {
      "s": "Yesterday my brother buy a comic.",
      "bad": 3,
      "fix": [
       "bought"
      ],
      "why": "*Yesterday* — прошлое: buy → *bought*.",
      "wrong": [
       {
        "a": [
         "buyed"
        ],
        "why": "*buy* — неправильный: *bought*."
       }
      ],
      "pick": {
       "5": "*comic* — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "We eated pizza at the party last night.",
     "bad": 1,
     "fix": [
      "ate"
     ],
     "why": "eat → *ate*.",
     "wrong": [
      {
       "a": [
        "eat"
       ],
       "why": "*last night* — прошлое: *ate*."
      }
     ],
     "pick": {
      "6": "*last* — верно: last night — подсказка прошлого."
     },
     "retry": {
      "s": "My friends comed to the cinema with me yesterday.",
      "bad": 2,
      "fix": [
       "came"
      ],
      "why": "come → *came*.",
      "wrong": [
       {
        "a": [
         "come"
        ],
        "why": "*yesterday* — прошлое: *came*."
       }
      ],
      "pick": {
       "8": "*yesterday* — верно: подсказка прошлого."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + глагол в прошедшем времени + остальное + когда. Неправильный глагол — по таблице.",
   "items": [
    {
     "ru": "Мы ходили в кино в прошлую пятницу.",
     "words": [
      "we",
      "went",
      "to",
      "the",
      "cinema",
      "last",
      "Friday"
     ],
     "extra": [
      "go"
     ],
     "answer": "We went to the cinema last Friday.",
     "alt": [
      "Last Friday we went to the cinema."
     ],
     "why": "*last Friday* — прошлое: go → *went*.",
     "extraWhy": {
      "go": "*last Friday* — прошлое, нужно *went*."
     },
     "retry": {
      "ru": "Мама купила мне новый свитер вчера.",
      "words": [
       "Mum",
       "bought",
       "me",
       "a",
       "new",
       "jumper",
       "yesterday"
      ],
      "extra": [
       "buy"
      ],
      "answer": "Mum bought me a new jumper yesterday.",
      "alt": [
       "Yesterday Mum bought me a new jumper."
      ],
      "why": "*yesterday* — прошлое: buy → *bought*.",
      "extraWhy": {
       "buy": "*yesterday* — прошлое, нужно *bought*."
      }
     }
    },
    {
     "ru": "Вчера я встретил своих друзей в парке.",
     "words": [
      "I",
      "met",
      "my",
      "friends",
      "in",
      "the",
      "park",
      "yesterday"
     ],
     "extra": [
      "meet"
     ],
     "answer": "I met my friends in the park yesterday.",
     "alt": [
      "Yesterday I met my friends in the park."
     ],
     "why": "*yesterday* — прошлое: meet → *met*.",
     "extraWhy": {
      "meet": "*yesterday* — прошлое, нужно *met*."
     },
     "retry": {
      "ru": "На прошлой неделе мой брат выиграл приз.",
      "words": [
       "my",
       "brother",
       "won",
       "a",
       "prize",
       "last",
       "week"
      ],
      "extra": [
       "win"
      ],
      "answer": "My brother won a prize last week.",
      "alt": [
       "Last week my brother won a prize."
      ],
      "why": "*last week* — прошлое: win → *won*.",
      "extraWhy": {
       "win": "*last week* — прошлое, нужно *won*."
      }
     }
    }
   ]
  }
 ]
};
