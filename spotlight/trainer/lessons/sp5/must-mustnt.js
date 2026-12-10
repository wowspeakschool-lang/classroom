/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-must-mustnt",
 "grade": 5,
 "group": "10+",
 "module": "Module 9 · Modern living",
 "topic": "must/mustn't",
 "title": "must / mustn't: надо и нельзя",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*must* — «надо, должен»: так нужно делать. *mustn't* — «нельзя»: это запрещено. После них глагол в начальной форме, *без to*.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:must}\nнадо, должен",
     "You {g:must} {b:be} careful in the street.\nНа улице надо быть осторожным."
    ],
    [
     "{r:mustn't}\nнельзя",
     "You {r:mustn't} {b:speak} loudly in here.\nЗдесь нельзя громко разговаривать."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма одна для всех",
    "head": [
     "",
     "{g:+} надо",
     "{r:−} нельзя"
    ],
    "rows": [
     [
      "I, you, we, they",
      "We {g:must} {b:go}.\nНам надо идти.",
      "We {r:mustn't} {b:run}.\nНам нельзя бегать."
     ],
     [
      "he, she, it",
      "She {g:must} {b:go}.\nЕй надо идти.",
      "She {r:mustn't} {b:run}.\nЕй нельзя бегать."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to be quiet.",
    "good": "You must be quiet.",
    "why": "После must — *без to*."
   },
   {
    "bad": "She musts wear a uniform.",
    "good": "She must wear a uniform.",
    "why": "must не меняется: *без -s* и с he, she, it."
   },
   {
    "bad": "He must goes home.",
    "good": "He must go home.",
    "why": "После must — начальная форма: *go*."
   }
  ],
  "remember": "{r:mustn't} — это не «можно не делать», а строгое *«нельзя!»*: You {r:mustn't} touch the paintings. — Картины трогать *нельзя*.",
  "note": "mustn't = must not. В mustn't первое t не произносится: [ˈmʌsnt].",
  "examples": [
   {
    "en": "You must be careful in the street.",
    "ru": "На улице надо быть осторожным."
   },
   {
    "en": "You mustn't speak loudly in the library.",
    "ru": "В библиотеке нельзя громко разговаривать."
   },
   {
    "en": "We must wear a uniform at school.",
    "ru": "В школе мы должны носить форму."
   },
   {
    "en": "Visitors mustn't feed the animals.",
    "ru": "Посетителям нельзя кормить животных."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Надо или нельзя?",
   "say": "Прочитай предложение целиком и выбери must или mustn't.",
   "hint": "Так нужно делать, это правильно — *must*. Это запрещено, опасно, мешает другим — *mustn't*.",
   "items": [
    {
     "q": "It's dangerous! You ___ play near the road.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Играть у дороги опасно — это запрещено: *mustn't play*."
      },
      {
       "t": "must",
       "why": "must — «надо». Но играть у дороги не надо, а *нельзя*: *mustn't play*."
      }
     ],
     "retry": {
      "q": "The water is very deep. You ___ swim here.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Глубоко и опасно — плавать здесь запрещено: *mustn't swim*."
       },
       {
        "t": "must",
        "why": "must — «надо». Но плавать на глубине не надо, а *нельзя*: *mustn't swim*."
       }
      ]
     }
    },
    {
     "q": "The light is red. You ___ stop and wait.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "На красный свет *надо* остановиться: *must stop*."
      },
      {
       "t": "mustn't",
       "why": "mustn't — «нельзя». А остановиться на красный не запрещено, а *нужно*: *must stop*."
      }
     ],
     "retry": {
      "q": "It's cold today. You ___ wear your warm coat.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "В холод *надо* надеть тёплое пальто: *must wear*."
       },
       {
        "t": "mustn't",
        "why": "mustn't — «нельзя». А пальто в холод не запрещено, а *нужно* надеть: *must wear*."
       }
      ]
     }
    },
    {
     "q": "My brother ___ do his homework before dinner.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "must одно для всех, и с he тоже: *He must do…*"
      },
      {
       "t": "musts",
       "why": "must никогда не меняется: никаких -s, даже с he, she, it. Правильно: *must do*."
      },
      {
       "t": "must to",
       "why": "После must не ставят *to*: *must do*."
      }
     ],
     "retry": {
      "q": "Ann ___ feed her cat every morning.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "must одно для всех, и с she тоже: *Ann must feed…*"
       },
       {
        "t": "musts",
        "why": "must никогда не меняется: никаких -s, даже с he, she, it. Правильно: *must feed*."
       },
       {
        "t": "must to",
        "why": "После must не ставят *to*: *must feed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что значит табличка?",
   "say": "Соедини табличку с правилом.",
   "hint": "Табличка «No …» — это запрет (*mustn't*). Табличка, которая говорит, что делать, — это *must*.",
   "items": [
    {
     "pairs": [
      {
       "l": "NO PHOTOS",
       "r": "You mustn't take photos.",
       "why": "No photos — фотографировать *нельзя*: mustn't take photos."
      },
      {
       "l": "QUIET, PLEASE",
       "r": "You mustn't speak loudly.",
       "why": "Просят тишины — громко говорить *нельзя*."
      },
      {
       "l": "NO FOOD OR DRINK",
       "r": "You mustn't eat or drink here.",
       "why": "No food — есть и пить здесь *нельзя*."
      },
      {
       "l": "BUY TICKETS HERE",
       "r": "You must buy a ticket.",
       "why": "Билет *надо* купить: must buy."
      },
      {
       "l": "STOP",
       "r": "You must stop here.",
       "why": "Stop — здесь *надо* остановиться: must stop."
      },
      {
       "l": "DON'T TOUCH",
       "r": "You mustn't touch it.",
       "why": "Don't touch — трогать *нельзя*: mustn't touch."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "NO DOGS",
        "r": "You mustn't bring your dog.",
        "why": "No dogs — собак приводить *нельзя*."
       },
       {
        "l": "NO SWIMMING",
        "r": "You mustn't swim here.",
        "why": "No swimming — плавать *нельзя*."
       },
       {
        "l": "SHOW YOUR TICKET",
        "r": "You must show your ticket.",
        "why": "Билет *надо* показать: must show."
       },
       {
        "l": "WAIT HERE",
        "r": "You must wait here.",
        "why": "Wait here — здесь *надо* подождать: must wait."
       },
       {
        "l": "DON'T FEED THE ANIMALS",
        "r": "You mustn't feed the animals.",
        "why": "Кормить животных *нельзя*: mustn't feed."
       },
       {
        "l": "NO RUNNING",
        "r": "You mustn't run.",
        "why": "No running — бегать *нельзя*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Правила для всех",
   "say": "Впиши must или mustn't и глагол из скобок. Подумай, надо это или нельзя.",
   "hint": "«Надо» — *must* + глагол, «нельзя» — *mustn't* + глагол. Глагол в начальной форме, без to.",
   "items": [
    {
     "q": "Shh! This is a library. You ___ (talk) loudly.",
     "answers": [
      "mustn't talk",
      "must not talk"
     ],
     "why": "В библиотеке громко говорить *нельзя*: *mustn't talk*.",
     "wrong": [
      {
       "a": [
        "must talk"
       ],
       "why": "*must* — «надо». А здесь по смыслу «нельзя»: *mustn't talk*."
      },
      {
       "a": [
        "mustn't to talk",
        "must not to talk"
       ],
       "why": "После must / mustn't — *без to*: *mustn't talk*."
      }
     ],
     "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме.",
     "retry": {
      "q": "The baby is sleeping. You ___ (shout).",
      "answers": [
       "mustn't shout",
       "must not shout"
      ],
      "why": "Малыш спит — кричать *нельзя*: *mustn't shout*.",
      "wrong": [
       {
        "a": [
         "must shout"
        ],
        "why": "*must* — «надо». А здесь по смыслу «нельзя»: *mustn't shout*."
       },
       {
        "a": [
         "mustn't to shout",
         "must not to shout"
        ],
        "why": "После must / mustn't — *без to*: *mustn't shout*."
       }
      ],
      "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме."
     }
    },
    {
     "q": "Look left and right! You ___ (be) careful in the street.",
     "answers": [
      "must be"
     ],
     "why": "На улице *надо* быть осторожным: *must be*.",
     "wrong": [
      {
       "a": [
        "mustn't be",
        "must not be"
       ],
       "why": "*mustn't* — «нельзя». А здесь по смыслу «надо»: *must be*."
      },
      {
       "a": [
        "must to be"
       ],
       "why": "После must / mustn't — *без to*: *must be*."
      }
     ],
     "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме.",
     "retry": {
      "q": "It's late. We ___ (go) home now.",
      "answers": [
       "must go"
      ],
      "why": "Поздно — *надо* идти домой: *must go*.",
      "wrong": [
       {
        "a": [
         "mustn't go",
         "must not go"
        ],
        "why": "*mustn't* — «нельзя». А здесь по смыслу «надо»: *must go*."
       },
       {
        "a": [
         "must to go"
        ],
        "why": "После must / mustn't — *без to*: *must go*."
       }
      ],
      "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме."
     }
    },
    {
     "q": "Tom is ill. He ___ (stay) in bed.",
     "answers": [
      "must stay"
     ],
     "why": "Том болеет — ему *надо* лежать в постели: *must stay*.",
     "wrong": [
      {
       "a": [
        "mustn't stay",
        "must not stay"
       ],
       "why": "*mustn't* — «нельзя». А здесь по смыслу «надо»: *must stay*."
      },
      {
       "a": [
        "must to stay"
       ],
       "why": "После must / mustn't — *без to*: *must stay*."
      }
     ],
     "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме.",
     "retry": {
      "q": "The test is tomorrow. Kate ___ (study) tonight.",
      "answers": [
       "must study"
      ],
      "why": "Завтра контрольная — Кейт *надо* заниматься: *must study*.",
      "wrong": [
       {
        "a": [
         "mustn't study",
         "must not study"
        ],
        "why": "*mustn't* — «нельзя». А здесь по смыслу «надо»: *must study*."
       },
       {
        "a": [
         "must to study"
        ],
        "why": "После must / mustn't — *без to*: *must study*."
       }
      ],
      "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме."
     }
    },
    {
     "q": "This is a museum. Visitors ___ (touch) the paintings.",
     "answers": [
      "mustn't touch",
      "must not touch"
     ],
     "why": "В музее картины трогать *нельзя*: *mustn't touch*.",
     "wrong": [
      {
       "a": [
        "must touch"
       ],
       "why": "*must* — «надо». А здесь по смыслу «нельзя»: *mustn't touch*."
      },
      {
       "a": [
        "mustn't to touch",
        "must not to touch"
       ],
       "why": "После must / mustn't — *без to*: *mustn't touch*."
      }
     ],
     "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме.",
     "retry": {
      "q": "Be careful at the zoo! You ___ (feed) the bears.",
      "answers": [
       "mustn't feed",
       "must not feed"
      ],
      "why": "Медведей кормить *нельзя*: *mustn't feed*.",
      "wrong": [
       {
        "a": [
         "must feed"
        ],
        "why": "*must* — «надо». А здесь по смыслу «нельзя»: *mustn't feed*."
       },
       {
        "a": [
         "mustn't to feed",
         "must not to feed"
        ],
        "why": "После must / mustn't — *без to*: *mustn't feed*."
       }
      ],
      "other": "Напиши два слова: *must* или *mustn't* и глагол из скобок в начальной форме."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Экскурсия в музей",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "«Надо» — *must*, «нельзя» — *mustn't*. После них глагол в начальной форме, без to.",
   "items": [
    {
     "names": [
      "Mrs Brown",
      "Jack"
     ],
     "scene": "Класс приехал в музей. Учительница, миссис Браун, рассказывает о правилах.",
     "lines": [
      {
       "who": 0,
       "t": "Listen, everyone! In the museum you ___ stay with the group.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Держаться группы *надо*: *must stay*."
        },
        {
         "t": "mustn't",
         "why": "mustn't — «нельзя». А держаться группы не запрещено, а нужно: *must stay*."
        },
        {
         "t": "must to",
         "why": "После must не ставят to: *must stay*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Can I take photos, Mrs Brown?"
      },
      {
       "who": 0,
       "t": "No, Jack. Look at the sign: you ___ take photos here.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "На табличке запрет — фотографировать *нельзя*: *mustn't take*."
        },
        {
         "t": "must",
         "why": "must — «надо». Но фотографировать никто не обязан — это запрещено: *mustn't take*."
        },
        {
         "t": "mustn't to",
         "why": "После mustn't не ставят to: *mustn't take*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. And can I touch the old cars?"
      },
      {
       "who": 0,
       "t": "Oh no! You mustn't ___ anything.",
       "opts": [
        {
         "t": "touch",
         "ok": true,
         "why": "После mustn't — начальная форма: *mustn't touch*."
        },
        {
         "t": "touches",
         "why": "После mustn't глагол без -s: *touch*."
        },
        {
         "t": "to touch",
         "why": "После mustn't не ставят to: *mustn't touch*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Right. And what about lunch?"
      },
      {
       "who": 0,
       "t": "We ___ eat in the halls. We can eat in the café.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "В залах есть *нельзя*, а в кафе можно: *mustn't eat*."
        },
        {
         "t": "must",
         "why": "must — «надо». Но есть в залах не нужно, а запрещено: *mustn't eat*."
        }
       ]
      }
     ],
     "why": "must — «надо», mustn't — «нельзя». После них — начальная форма глагола без to.",
     "retry": {
      "names": [
       "Dad",
       "Lily"
      ],
      "scene": "Папа и Лили идут в бассейн. Папа объясняет правила.",
      "lines": [
       {
        "who": 0,
        "t": "Lily, at the pool you ___ wear a swimming cap.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Шапочку *надо* надеть: *must wear*."
         },
         {
          "t": "mustn't",
          "why": "mustn't — «нельзя». А шапочку не запрещено, а нужно надеть: *must wear*."
         },
         {
          "t": "must to",
          "why": "После must не ставят to: *must wear*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Dad. Can I run to the water?"
       },
       {
        "who": 0,
        "t": "No! The floor is wet. You ___ run.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Пол мокрый — бегать *нельзя*: *mustn't run*."
         },
         {
          "t": "must",
          "why": "must — «надо». Но бегать по мокрому полу не нужно, а опасно: *mustn't run*."
         },
         {
          "t": "mustn't to",
          "why": "После mustn't не ставят to: *mustn't run*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can I swim in the big pool?"
       },
       {
        "who": 0,
        "t": "Not without me. You mustn't ___ there alone.",
        "opts": [
         {
          "t": "swim",
          "ok": true,
          "why": "После mustn't — начальная форма: *mustn't swim*."
         },
         {
          "t": "swims",
          "why": "После mustn't глагол без -s: *swim*."
         },
         {
          "t": "to swim",
          "why": "После mustn't не ставят to: *mustn't swim*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. And after that?"
       },
       {
        "who": 0,
        "t": "After that we ___ have a shower.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "После бассейна *надо* принять душ: *must have*."
         },
         {
          "t": "mustn't",
          "why": "mustn't — «нельзя». А душ принять не запрещено, а нужно: *must have*."
         }
        ]
       }
      ],
      "why": "must — «надо», mustn't — «нельзя». После них — начальная форма глагола без to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши просьбу как правило с must или mustn't.",
   "hint": "«Делай!» → *You must …*; «Не делай!» (Don't …) → *You mustn't …*. Глагол тот же, без to.",
   "items": [
    {
     "src": "Don't run in the corridor!",
     "task": "Перепиши как правило: начни с *You* и используй must или mustn't.",
     "answers": [
      "You mustn't run in the corridor.",
      "You must not run in the corridor."
     ],
     "why": "Don't = запрет → *You mustn't run…*",
     "wrong": [
      {
       "a": [
        "You must run in the corridor."
       ],
       "why": "Don't — это запрет, значит *mustn't*: You mustn't run…"
      },
      {
       "a": [
        "You mustn't to run in the corridor.",
        "You must not to run in the corridor."
       ],
       "why": "После mustn't — без to: *mustn't run*."
      },
      {
       "a": [
        "You don't must run in the corridor.",
        "You must don't run in the corridor."
       ],
       "why": "Отрицание — одним словом: *mustn't*."
      }
     ],
     "other": "Начни с You, потом *mustn't* и глагол run.",
     "retry": {
      "src": "Don't eat in the computer room!",
      "task": "Перепиши как правило: начни с *You* и используй must или mustn't.",
      "answers": [
       "You mustn't eat in the computer room.",
       "You must not eat in the computer room."
      ],
      "why": "Don't = запрет → *You mustn't eat…*",
      "wrong": [
       {
        "a": [
         "You must eat in the computer room."
        ],
        "why": "Don't — это запрет, значит *mustn't*: You mustn't eat…"
       },
       {
        "a": [
         "You mustn't to eat in the computer room.",
         "You must not to eat in the computer room."
        ],
        "why": "После mustn't — без to: *mustn't eat*."
       },
       {
        "a": [
         "You don't must eat in the computer room.",
         "You must don't eat in the computer room."
        ],
        "why": "Отрицание — одним словом: *mustn't*."
       }
      ],
      "other": "Начни с You, потом *mustn't* и глагол eat."
     }
    },
    {
     "src": "Be quiet in the library.",
     "task": "Перепиши как правило: начни с *You* и используй must или mustn't.",
     "answers": [
      "You must be quiet in the library."
     ],
     "why": "Просьба что-то делать → *You must be…*",
     "wrong": [
      {
       "a": [
        "You mustn't be quiet in the library.",
        "You must not be quiet in the library."
       ],
       "why": "Получилось «нельзя быть тихим». А нужно «надо»: *must be*."
      },
      {
       "a": [
        "You must to be quiet in the library."
       ],
       "why": "После must — без to: *must be*."
      },
      {
       "a": [
        "You must are quiet in the library.",
        "You must is quiet in the library."
       ],
       "why": "После must — начальная форма: *be*, а не are / is."
      }
     ],
     "other": "Начни с You, потом *must* и be quiet.",
     "retry": {
      "src": "Wash your hands before lunch.",
      "task": "Перепиши как правило: начни с *You* и используй must или mustn't.",
      "answers": [
       "You must wash your hands before lunch."
      ],
      "why": "Просьба что-то делать → *You must wash…*",
      "wrong": [
       {
        "a": [
         "You mustn't wash your hands before lunch.",
         "You must not wash your hands before lunch."
        ],
        "why": "Получилось «нельзя мыть руки». А нужно «надо»: *must wash*."
       },
       {
        "a": [
         "You must to wash your hands before lunch."
        ],
        "why": "После must — без to: *must wash*."
       }
      ],
      "other": "Начни с You, потом *must* и глагол wash."
     }
    },
    {
     "src": "Don't touch the animals!",
     "task": "Перепиши как правило: начни с *You* и используй must или mustn't.",
     "answers": [
      "You mustn't touch the animals.",
      "You must not touch the animals."
     ],
     "why": "Don't = запрет → *You mustn't touch…*",
     "wrong": [
      {
       "a": [
        "You must touch the animals."
       ],
       "why": "Don't — это запрет, значит *mustn't*: You mustn't touch…"
      },
      {
       "a": [
        "You mustn't to touch the animals.",
        "You must not to touch the animals."
       ],
       "why": "После mustn't — без to: *mustn't touch*."
      },
      {
       "a": [
        "You don't must touch the animals.",
        "You must don't touch the animals."
       ],
       "why": "Отрицание — одним словом: *mustn't*."
      }
     ],
     "other": "Начни с You, потом *mustn't* и глагол touch.",
     "retry": {
      "src": "Don't take photos in the museum!",
      "task": "Перепиши как правило: начни с *You* и используй must или mustn't.",
      "answers": [
       "You mustn't take photos in the museum.",
       "You must not take photos in the museum."
      ],
      "why": "Don't = запрет → *You mustn't take…*",
      "wrong": [
       {
        "a": [
         "You must take photos in the museum."
        ],
        "why": "Don't — это запрет, значит *mustn't*: You mustn't take…"
       },
       {
        "a": [
         "You mustn't to take photos in the museum.",
         "You must not to take photos in the museum."
        ],
        "why": "После mustn't — без to: *mustn't take*."
       },
       {
        "a": [
         "You don't must take photos in the museum.",
         "You must don't take photos in the museum."
        ],
        "why": "Отрицание — одним словом: *mustn't*."
       }
      ],
      "other": "Начни с You, потом *mustn't* и глагол take."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что надо сделать?",
   "hint": "«Надо» — это глагол после *must*. После *mustn't* — то, что делать нельзя.",
   "items": [
    {
     "task": "Нажми на глаголы, которые говорят, что посетители *должны* делать (не то, что запрещено).",
     "text": "Zoo rules: Visitors must buy a ticket. You mustn't feed the animals. You must keep your dog on a lead. You mustn't climb the fences.",
     "ok": [
      4,
      14
     ],
     "notes": {
      "4": "*must buy* — билет купить надо.",
      "14": "*must keep* — собаку надо держать на поводке.",
      "9": "*mustn't feed* — кормить животных нельзя, это запрет.",
      "22": "*mustn't climb* — лазить на ограду нельзя, это запрет.",
      "3": "*must* — это «надо». Отметь сам глагол после него.",
      "8": "*mustn't* — это «нельзя». После него запрет, его не отмечаем."
     },
     "why": "Надо: must buy, must keep. Нельзя: mustn't feed, mustn't climb.",
     "retry": {
      "task": "Нажми на глаголы, которые говорят, что читатели *должны* делать (не то, что запрещено).",
      "text": "Library rules: Readers must show their card. You mustn't eat or drink here. You must return books on time. You mustn't talk on the phone.",
      "ok": [
       4,
       15
      ],
      "notes": {
       "4": "*must show* — читательский билет надо показать.",
       "15": "*must return* — книги надо вернуть вовремя.",
       "9": "*mustn't eat* — есть здесь нельзя, это запрет.",
       "11": "*drink* — тоже после mustn't: пить нельзя.",
       "21": "*mustn't talk* — говорить по телефону нельзя, это запрет.",
       "3": "*must* — это «надо». Отметь сам глагол после него."
      },
      "why": "Надо: must show, must return. Нельзя: mustn't eat or drink, mustn't talk."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Проверь: нет ли *to* или -s после must, и подходит ли по смыслу must («надо») или mustn't («нельзя»).",
   "items": [
    {
     "s": "Sam musts clean his room today.",
     "bad": 1,
     "fix": [
      "must"
     ],
     "opts": [
      "must",
      "mustn't",
      "must to"
     ],
     "why": "must не меняется: *Sam must clean…*",
     "wrong": [
      {
       "a": [
        "mustn't"
       ],
       "why": "По смыслу комнату убрать *надо*, а не нельзя: *must*."
      },
      {
       "a": [
        "must to"
       ],
       "why": "После must не ставят to."
      }
     ],
     "pick": {
      "2": "*clean* стоит верно — после must начальная форма. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "My sister musts walk the dog.",
      "bad": 2,
      "fix": [
       "must"
      ],
      "opts": [
       "must",
       "mustn't",
       "must to"
      ],
      "why": "must не меняется: *My sister must walk…*",
      "wrong": [
       {
        "a": [
         "mustn't"
        ],
        "why": "По смыслу собаку выгулять *надо*, а не нельзя: *must*."
       },
       {
        "a": [
         "must to"
        ],
        "why": "После must не ставят to."
       }
      ],
      "pick": {
       "3": "*walk* стоит верно — после must начальная форма. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "You must wears a helmet on your bike.",
     "bad": 2,
     "fix": [
      "wear"
     ],
     "opts": [
      "wear",
      "wearing",
      "to wear"
     ],
     "why": "После must — начальная форма: *must wear*.",
     "wrong": [
      {
       "a": [
        "wearing"
       ],
       "why": "После must — начальная форма, без -ing: *wear*."
      },
      {
       "a": [
        "to wear"
       ],
       "why": "После must не ставят to: *wear*."
      }
     ],
     "pick": {
      "1": "*must* стоит верно: шлем надеть надо. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Kate must does her homework now.",
      "bad": 2,
      "fix": [
       "do"
      ],
      "opts": [
       "do",
       "doing",
       "to do"
      ],
      "why": "После must — начальная форма: *must do*.",
      "wrong": [
       {
        "a": [
         "doing"
        ],
        "why": "После must — начальная форма, без -ing: *do*."
       },
       {
        "a": [
         "to do"
        ],
        "why": "После must не ставят to: *do*."
       }
      ],
      "pick": {
       "1": "*must* стоит верно: домашку сделать надо. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Shh! You must talk in the library.",
     "bad": 2,
     "fix": [
      "mustn't"
     ],
     "opts": [
      "mustn't",
      "musts",
      "don't"
     ],
     "why": "В библиотеке разговаривать *нельзя*: *You mustn't talk*.",
     "wrong": [
      {
       "a": [
        "musts"
       ],
       "why": "must не меняется, и по смыслу здесь «нельзя»: *mustn't*."
      },
      {
       "a": [
        "don't"
       ],
       "why": "«You don't talk» — «ты не разговариваешь», а нужен запрет: *mustn't*."
      }
     ],
     "pick": {
      "3": "*talk* стоит верно. Ошибка в том, что разговаривать здесь не надо, а нельзя."
     },
     "retry": {
      "s": "Careful! You must cross the road here. The light is red.",
      "bad": 2,
      "fix": [
       "mustn't"
      ],
      "opts": [
       "mustn't",
       "musts",
       "don't"
      ],
      "why": "На красный свет переходить *нельзя*: *You mustn't cross*.",
      "wrong": [
       {
        "a": [
         "musts"
        ],
        "why": "must не меняется, и по смыслу здесь «нельзя»: *mustn't*."
       },
       {
        "a": [
         "don't"
        ],
        "why": "«You don't cross» — «ты не переходишь», а нужен запрет: *mustn't*."
       }
      ],
      "pick": {
       "3": "*cross* стоит верно. Ошибка в том, что переходить на красный не надо, а нельзя."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно понял?",
   "hint": "*must* — «надо, должен», *mustn't* — «нельзя». «Можно не делать» — это не mustn't.",
   "items": [
    {
     "q": "Верно ли переведено правило?",
     "rows": [
      {
       "s": "You mustn't run here. — Здесь нельзя бегать.",
       "ok": true,
       "why": "Всё верно: mustn't — *нельзя*.",
       "brief": "mustn't = нельзя."
      },
      {
       "s": "You must be careful. — Ты должен быть осторожным.",
       "ok": true,
       "why": "Всё верно: must — *должен, надо*.",
       "brief": "must = должен."
      },
      {
       "s": "You mustn't wear a uniform. — Можно не носить форму.",
       "ok": false,
       "why": "mustn't — это запрет: «Форму носить *нельзя*». «Можно не носить» — совсем другой смысл.",
       "brief": "mustn't = нельзя, а не «можно не»."
      },
      {
       "s": "We must go home. — Нам нельзя идти домой.",
       "ok": false,
       "why": "must — «надо»: «Нам *надо* идти домой».",
       "brief": "must = надо."
      },
      {
       "s": "Visitors mustn't feed the animals. — Посетителям нельзя кормить животных.",
       "ok": true,
       "why": "Всё верно: mustn't feed — *нельзя кормить*.",
       "brief": "mustn't = нельзя."
      }
     ],
     "why": "must — «надо, должен»; mustn't — «нельзя» (запрет).",
     "retry": {
      "q": "Верно ли переведено правило?",
      "rows": [
       {
        "s": "You mustn't shout. — Нельзя кричать.",
        "ok": true,
        "why": "Всё верно: mustn't — *нельзя*.",
        "brief": "mustn't = нельзя."
       },
       {
        "s": "He must help his mum. — Он должен помогать маме.",
        "ok": true,
        "why": "Всё верно: must — *должен*.",
        "brief": "must = должен."
       },
       {
        "s": "You mustn't swim here. — Здесь можно не плавать.",
        "ok": false,
        "why": "mustn't — это запрет: «Здесь плавать *нельзя*».",
        "brief": "mustn't = нельзя, а не «можно не»."
       },
       {
        "s": "We must buy tickets. — Нам нельзя покупать билеты.",
        "ok": false,
        "why": "must — «надо»: «Нам *надо* купить билеты».",
        "brief": "must = надо."
       },
       {
        "s": "You must wear a helmet. — Надо надеть шлем.",
        "ok": true,
        "why": "Всё верно: must wear — *надо надеть*.",
        "brief": "must = надо."
       }
      ],
      "why": "must — «надо, должен»; mustn't — «нельзя» (запрет)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери правило",
   "hint": "Порядок: кто + *must / mustn't* + глагол + остальное. to после must не нужен.",
   "items": [
    {
     "ru": "В кино нельзя громко разговаривать.",
     "words": [
      "you",
      "mustn't",
      "talk",
      "loudly",
      "in",
      "the",
      "cinema"
     ],
     "extra": [
      "to"
     ],
     "answer": "You mustn't talk loudly in the cinema.",
     "why": "Запрет: *You mustn't talk…*",
     "wrong": [
      {
       "a": "you talk mustn't loudly in the cinema",
       "why": "*mustn't* стоит перед глаголом: *mustn't talk*."
      },
      {
       "a": "mustn't you talk loudly in the cinema",
       "why": "Это правило, а не вопрос: сначала *You*, потом *mustn't talk*."
      }
     ],
     "extraWhy": {
      "to": "После mustn't не ставят to: *mustn't talk*."
     },
     "retry": {
      "ru": "В магазине нельзя бегать.",
      "words": [
       "you",
       "mustn't",
       "run",
       "in",
       "the",
       "shop"
      ],
      "extra": [
       "to"
      ],
      "answer": "You mustn't run in the shop.",
      "why": "Запрет: *You mustn't run…*",
      "wrong": [
       {
        "a": "you run mustn't in the shop",
        "why": "*mustn't* стоит перед глаголом: *mustn't run*."
       },
       {
        "a": "mustn't you run in the shop",
        "why": "Это правило, а не вопрос: сначала *You*, потом *mustn't run*."
       }
      ],
      "extraWhy": {
       "to": "После mustn't не ставят to: *mustn't run*."
      }
     }
    },
    {
     "ru": "Мы должны носить школьную форму.",
     "words": [
      "we",
      "must",
      "wear",
      "a",
      "school",
      "uniform"
     ],
     "extra": [
      "to"
     ],
     "answer": "We must wear a school uniform.",
     "why": "Обязанность: *We must wear…*",
     "wrong": [
      {
       "a": "we wear must a school uniform",
       "why": "*must* стоит перед глаголом: *must wear*."
      },
      {
       "a": "must we wear a school uniform",
       "why": "Это утверждение, а не вопрос: сначала *We*, потом *must wear*."
      }
     ],
     "extraWhy": {
      "to": "После must не ставят to: *must wear*."
     },
     "retry": {
      "ru": "Ты должен слушать учителя.",
      "words": [
       "you",
       "must",
       "listen",
       "to",
       "the",
       "teacher"
      ],
      "extra": [
       "musts"
      ],
      "answer": "You must listen to the teacher.",
      "why": "Обязанность: *You must listen…*",
      "wrong": [
       {
        "a": "you listen must to the teacher",
        "why": "*must* стоит перед глаголом: *must listen*."
       },
       {
        "a": "must you listen to the teacher",
        "why": "Это утверждение, а не вопрос: сначала *You*, потом *must listen*."
       }
      ],
      "extraWhy": {
       "musts": "Слова musts нет: must никогда не меняется."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Подумай, что здесь надо делать, а что запрещено.",
   "items": [
    {
     "q": "В трёх правилах нужно *mustn't*, в одном — *must*. Какое лишнее?",
     "cards": [
      {
       "t": "You … shout in the hospital.",
       "why": "В больнице кричать нельзя → *mustn't*. Подходит."
      },
      {
       "t": "You … eat in the computer room.",
       "why": "В компьютерном классе есть нельзя → *mustn't*. Подходит."
      },
      {
       "t": "You … show your ticket.",
       "ok": true,
       "why": "Билет показать *надо* → *must*. Поэтому это правило лишнее."
      },
      {
       "t": "You … touch the paintings.",
       "why": "Картины трогать нельзя → *mustn't*. Подходит."
      }
     ],
     "why": "Три запрета (mustn't) и одна обязанность: You must show your ticket.",
     "retry": {
      "q": "В трёх правилах нужно *must*, в одном — *mustn't*. Какое лишнее?",
      "cards": [
       {
        "t": "You … wash your hands.",
        "why": "Руки мыть надо → *must*. Подходит."
       },
       {
        "t": "You … do your homework.",
        "why": "Домашку делать надо → *must*. Подходит."
       },
       {
        "t": "You … play with matches.",
        "ok": true,
        "why": "Играть со спичками *нельзя* → *mustn't*. Поэтому это правило лишнее."
       },
       {
        "t": "You … listen to your teacher.",
        "why": "Учителя слушать надо → *must*. Подходит."
       }
      ],
      "why": "Три обязанности (must) и один запрет: You mustn't play with matches."
     }
    }
   ]
  }
 ]
};
