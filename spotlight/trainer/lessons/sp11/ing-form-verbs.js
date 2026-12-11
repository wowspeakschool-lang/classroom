/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-ing-form-verbs",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form",
 "title": "-ing form: avoid doing, it's no use crying, look forward to seeing",
 "video": "10+/10+/13+/Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4",
 "memo": {
  "rule": "После некоторых глаголов, выражений и *любых предлогов* второй глагол идёт с {o:‑ing}: avoid walk{o:ing}, it's no use cry{o:ing}, look forward to see{o:ing}.",
  "table": {
   "head": [
    "",
    "Слова",
    "Пример"
   ],
   "rows": [
    [
     "Глаголы",
     "admit, avoid, consider, deny, fancy, go, imagine, mind, miss, practise, suggest",
     "He {b:denied} steal{o:ing} the bike.\nОн отрицал, что украл велосипед."
    ],
    [
     "Выражения",
     "it's no use, it's (not) worth, can't help, there's no point (in), can't stand",
     "{b:It's no use} cry{o:ing}.\nПлакать бесполезно."
    ],
    [
     "Предлоги",
     "look forward {p:to}, be used {p:to}, object {p:to}, think {p:of}, apologise {p:for}",
     "I'm looking forward {p:to} see{o:ing} you.\nЖду не дождусь встречи с тобой."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I'm looking forward to see you.",
    "good": "I'm looking forward to seeing you.",
    "why": "Здесь *to* — предлог, после него -ing."
   },
   {
    "bad": "She avoided to answer.",
    "good": "She avoided answering.",
    "why": "После *avoid* — только -ing."
   },
   {
    "bad": "It's no use to call him now.",
    "good": "It's no use calling him now.",
    "why": "После *it's no use* — -ing."
   }
  ],
  "remember": "Как проверить *to*: если после него можно поставить существительное (look forward to {g:the holidays}), это предлог — и глагол после него с {o:-ing}.",
  "note": "*go* + -ing — о занятиях: go shopping, go skating. Отрицание — not перед -ing: Imagine not having a phone!",
  "examples": [
   {
    "en": "The suspect denied breaking the window.",
    "ru": "Подозреваемый отрицал, что разбил окно."
   },
   {
    "en": "Do you fancy going to the cinema tonight?",
    "ru": "Хочешь сходить сегодня в кино?"
   },
   {
    "en": "It's not worth arguing with him.",
    "ru": "С ним не стоит спорить."
   },
   {
    "en": "My dad is used to working at night.",
    "ru": "Мой папа привык работать по ночам."
   },
   {
    "en": "Thank you for helping me.",
    "ru": "Спасибо, что помог мне."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму глагола",
   "hint": "После admit, avoid, deny, mind, suggest… и после it's no use, there's no point… — глагол с -ing.",
   "items": [
    {
     "q": "The suspect denied ___ the shop window.",
     "opts": [
      {
       "t": "breaking",
       "ok": true,
       "why": "После *denied* — глагол с -ing: breaking."
      },
      {
       "t": "to break",
       "why": "После *denied* не ставят to + глагол. Нужно -ing: breaking."
      },
      {
       "t": "break",
       "why": "Глагол без окончания после *denied* не ставят. Нужно -ing: breaking."
      }
     ],
     "retry": {
      "q": "The boy admitted ___ the sweets from the shop.",
      "opts": [
       {
        "t": "taking",
        "ok": true,
        "why": "После *admitted* — глагол с -ing: taking."
       },
       {
        "t": "to take",
        "why": "После *admitted* не ставят to + глагол. Нужно -ing: taking."
       },
       {
        "t": "take",
        "why": "Глагол без окончания после *admitted* не ставят. Нужно -ing: taking."
       }
      ]
     }
    },
    {
     "q": "It's no use ___ about it now — the money is gone.",
     "opts": [
      {
       "t": "worrying",
       "ok": true,
       "why": "После *it's no use* — глагол с -ing: worrying."
      },
      {
       "t": "to worry",
       "why": "После *it's no use* не ставят to + глагол. Нужно -ing: worrying."
      },
      {
       "t": "worry",
       "why": "Глагол без окончания после *it's no use* не ставят. Нужно -ing: worrying."
      }
     ],
     "retry": {
      "q": "There's no point ___ the police — they can't help.",
      "opts": [
       {
        "t": "calling",
        "ok": true,
        "why": "После *there's no point* — глагол с -ing: calling."
       },
       {
        "t": "to call",
        "why": "После *there's no point* не ставят to + глагол. Нужно -ing: calling."
       },
       {
        "t": "call",
        "why": "Глагол без окончания после *there's no point* не ставят. Нужно -ing: calling."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "Впиши глагол из скобок с -ing. Помни: в be used to, object to, look forward to *to* — предлог.",
   "items": [
    {
     "q": "Have you considered ___ (become) a lawyer?",
     "answers": [
      "becoming"
     ],
     "why": "После *consider* — -ing: considered becoming.",
     "wrong": [
      {
       "a": [
        "to become"
       ],
       "why": "После *consider* не ставят to: considered *becoming*."
      },
      {
       "a": [
        "become"
       ],
       "why": "После *consider* — -ing: *becoming*."
      }
     ],
     "other": "Глагол become с -ing.",
     "retry": {
      "q": "Would you mind ___ (close) the window?",
      "answers": [
       "closing"
      ],
      "why": "После *mind* — -ing: mind closing.",
      "wrong": [
       {
        "a": [
         "to close"
        ],
        "why": "После *mind* не ставят to: mind *closing*."
       },
       {
        "a": [
         "close"
        ],
        "why": "После *mind* — -ing: *closing*."
       }
      ],
      "other": "Глагол close с -ing."
     }
    },
    {
     "q": "My dad is used to ___ (work) night shifts at the police station.",
     "answers": [
      "working"
     ],
     "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Is used to *working*.",
     "wrong": [
      {
       "a": [
        "work"
       ],
       "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Нужно *working*."
      },
      {
       "a": [
        "to work"
       ],
       "why": "*to* уже стоит. После предлога to — -ing: *working*."
      }
     ],
     "other": "Глагол work с -ing.",
     "retry": {
      "q": "Most people object to ___ (pay) higher taxes.",
      "answers": [
       "paying"
      ],
      "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Object to *paying*.",
      "wrong": [
       {
        "a": [
         "pay"
        ],
        "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Нужно *paying*."
       },
       {
        "a": [
         "to pay"
        ],
        "why": "*to* уже стоит. После предлога to — -ing: *paying*."
       }
      ],
      "other": "Глагол pay с -ing."
     }
    },
    {
     "q": "It isn't worth ___ (argue) with him — he never listens.",
     "answers": [
      "arguing"
     ],
     "why": "После *it isn't worth* — -ing: arguing.",
     "wrong": [
      {
       "a": [
        "to argue"
       ],
       "why": "После *worth* не ставят to: worth *arguing*."
      },
      {
       "a": [
        "argue"
       ],
       "why": "После *worth* — -ing: *arguing*."
      }
     ],
     "other": "Глагол argue с -ing.",
     "retry": {
      "q": "I can't help ___ (laugh) when I see that video.",
      "answers": [
       "laughing"
      ],
      "why": "После *can't help* («не могу удержаться») — -ing: laughing.",
      "wrong": [
       {
        "a": [
         "to laugh"
        ],
        "why": "*can't help to* так не говорят: can't help *laughing*."
       },
       {
        "a": [
         "laugh"
        ],
        "why": "После *can't help* — -ing: *laughing*."
       }
      ],
      "other": "Глагол laugh с -ing."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни список: admit, avoid, consider, deny, fancy, go, imagine, mind, miss, practise, suggest — после них -ing.",
   "items": [
    {
     "q": "После какого глагола второй глагол НЕ идёт с -ing?",
     "cards": [
      {
       "t": "want",
       "why": "После *want* — to + глагол: want to go. Остальные — с -ing.",
       "ok": true
      },
      {
       "t": "avoid",
       "why": "*avoid* + -ing: avoid walking."
      },
      {
       "t": "deny",
       "why": "*deny* + -ing: deny stealing."
      },
      {
       "t": "fancy",
       "why": "*fancy* + -ing: fancy going out."
      },
      {
       "t": "practise",
       "why": "*practise* + -ing: practise speaking."
      }
     ],
     "why": "want to go — с to. avoid, deny, fancy, practise — с -ing.",
     "retry": {
      "q": "После какого глагола второй глагол НЕ идёт с -ing?",
      "cards": [
       {
        "t": "agree",
        "why": "После *agree* — to + глагол: agree to help. Остальные — с -ing.",
        "ok": true
       },
       {
        "t": "suggest",
        "why": "*suggest* + -ing: suggest going."
       },
       {
        "t": "miss",
        "why": "*miss* + -ing: miss living at home."
       },
       {
        "t": "imagine",
        "why": "*imagine* + -ing: imagine winning."
       },
       {
        "t": "mind",
        "why": "*mind* + -ing: mind waiting."
       }
      ],
      "why": "agree to help — с to. suggest, miss, imagine, mind — с -ing."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пропал велосипед",
   "hint": "После can't help, admit, suggest, fancy, mind, it's worth — глагол с -ing. И после предлогов: of, to (look forward to, be used to).",
   "items": [
    {
     "names": [
      "Dan",
      "Kate"
     ],
     "scene": "Дэн видит, что Кейт расстроена.",
     "lines": [
      {
       "who": 0,
       "t": "Why are you so upset, Kate?"
      },
      {
       "who": 1,
       "t": "Someone stole my bike! I can't help ___ about it.",
       "opts": [
        {
         "t": "thinking",
         "ok": true,
         "why": "После *can't help* — -ing: thinking."
        },
        {
         "t": "to think",
         "why": "После *can't help* не ставят to. Нужно *thinking*."
        },
        {
         "t": "think",
         "why": "После *can't help* — -ing: *thinking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Did you lock it?"
      },
      {
       "who": 1,
       "t": "No... I admit ___ it outside the shop for an hour.",
       "opts": [
        {
         "t": "leaving",
         "ok": true,
         "why": "После *admit* — -ing: leaving."
        },
        {
         "t": "to leave",
         "why": "После *admit* не ставят to. Нужно *leaving*."
        },
        {
         "t": "leave",
         "why": "После *admit* — -ing: *leaving*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Have you thought of ___ it to the police?",
       "opts": [
        {
         "t": "reporting",
         "ok": true,
         "why": "После предлога *of* — -ing: thought of reporting."
        },
        {
         "t": "to report",
         "why": "После предлога *of* не ставят to: thought of *reporting*."
        },
        {
         "t": "report",
         "why": "После предлога *of* — -ing: *reporting*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I have. And Mum suggested ___ a new one with my savings.",
       "opts": [
        {
         "t": "buying",
         "ok": true,
         "why": "После *suggested* — -ing: buying."
        },
        {
         "t": "to buy",
         "why": "После *suggested* не ставят to. Нужно *buying*."
        },
        {
         "t": "buy",
         "why": "После *suggested* — -ing: *buying*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. And always lock it!"
      }
     ],
     "why": "can't help thinking, admit leaving, thought of reporting, suggested buying — везде -ing.",
     "retry": {
      "names": [
       "Sam",
       "Liz"
      ],
      "scene": "Лиз зовёт Сэма отмывать граффити в парке.",
      "lines": [
       {
        "who": 0,
        "t": "What are you doing on Saturday, Liz?"
       },
       {
        "who": 1,
        "t": "Our class is cleaning graffiti off the park walls. Do you fancy ___ us?",
        "opts": [
         {
          "t": "joining",
          "ok": true,
          "why": "После *fancy* — -ing: joining."
         },
         {
          "t": "to join",
          "why": "После *fancy* не ставят to. Нужно *joining*."
         },
         {
          "t": "join",
          "why": "После *fancy* — -ing: *joining*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Hmm, I'm not used to ___ up early at weekends.",
        "opts": [
         {
          "t": "getting",
          "ok": true,
          "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Not used to *getting* up."
         },
         {
          "t": "get",
          "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Нужно *getting*."
         },
         {
          "t": "to get",
          "why": "*to* уже стоит. После предлога to — -ing: *getting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Come on! It's worth ___ — the park looks awful.",
        "opts": [
         {
          "t": "doing",
          "ok": true,
          "why": "После *it's worth* — -ing: doing."
         },
         {
          "t": "to do",
          "why": "После *it's worth* не ставят to. Нужно *doing*."
         },
         {
          "t": "do",
          "why": "После *it's worth* — -ing: *doing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. I don't mind ___ if there's pizza after!",
        "opts": [
         {
          "t": "helping",
          "ok": true,
          "why": "После *don't mind* — -ing: helping."
         },
         {
          "t": "to help",
          "why": "После *don't mind* не ставят to. Нужно *helping*."
         },
         {
          "t": "help",
          "why": "После *don't mind* — -ing: *helping*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Deal! I'm looking forward to ___ you there.",
        "opts": [
         {
          "t": "seeing",
          "ok": true,
          "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Looking forward to *seeing*."
         },
         {
          "t": "see",
          "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Нужно *seeing*."
         }
        ]
       }
      ],
      "why": "fancy joining, used to getting up, worth doing, don't mind helping, look forward to seeing — везде -ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что требует -ing?",
   "hint": "Глагол (avoid, deny, fancy…), выражение (it's no use, can't help…) или предлог (to, for, of, in)?",
   "items": [
    {
     "cols": [
      "Глагол",
      "Выражение",
      "Предлог"
     ],
     "cards": [
      {
       "t": "She avoided looking at the judge.",
       "c": 0,
       "why": "-ing после глагола *avoid*."
      },
      {
       "t": "He denied robbing the bank.",
       "c": 0,
       "why": "-ing после глагола *deny*."
      },
      {
       "t": "It's no use shouting at him.",
       "c": 1,
       "why": "-ing после выражения *it's no use*."
      },
      {
       "t": "There's no point complaining.",
       "c": 1,
       "why": "-ing после выражения *there's no point*."
      },
      {
       "t": "We object to paying for parking.",
       "c": 2,
       "why": "-ing после предлога *to* в object to."
      },
      {
       "t": "Thank you for helping me.",
       "c": 2,
       "why": "-ing после предлога *for*."
      }
     ],
     "why": "avoid, deny — глаголы; it's no use, there's no point — выражения; object to, for — предлоги.",
     "retry": {
      "cols": [
       "Глагол",
       "Выражение",
       "Предлог"
      ],
      "cards": [
       {
        "t": "Do you fancy going out?",
        "c": 0,
        "why": "-ing после глагола *fancy*."
       },
       {
        "t": "Imagine living without a phone!",
        "c": 0,
        "why": "-ing после глагола *imagine*."
       },
       {
        "t": "It's not worth fixing that old bike.",
        "c": 1,
        "why": "-ing после выражения *it's not worth*."
       },
       {
        "t": "I can't help feeling sorry for him.",
        "c": 1,
        "why": "-ing после выражения *can't help*."
       },
       {
        "t": "He apologised for breaking the window.",
        "c": 2,
        "why": "-ing после предлога *for* в apologise for."
       },
       {
        "t": "She's used to working late.",
        "c": 2,
        "why": "-ing после предлога *to* в be used to."
       }
      ],
      "why": "fancy, imagine — глаголы; it's not worth, can't help — выражения; apologise for, be used to — предлоги."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. После этих глаголов, выражений и предлогов — -ing.",
   "items": [
    {
     "s": "I'm looking forward to meet my new classmates.",
     "bad": 4,
     "fix": [
      "meeting"
     ],
     "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Looking forward to *meeting*.",
     "pick": {
      "3": "*to* на месте — это предлог. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "She is used to drive on the left.",
      "bad": 4,
      "fix": [
       "driving"
      ],
      "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Is used to *driving*.",
      "pick": {
       "3": "*to* на месте — это предлог. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Would you mind open the door, please?",
     "bad": 3,
     "fix": [
      "opening"
     ],
     "why": "После *mind* — -ing: mind *opening*.",
     "wrong": [
      {
       "a": [
        "to open"
       ],
       "why": "После *mind* не ставят to: *opening*."
      }
     ],
     "retry": {
      "s": "He denied steal the purse.",
      "bad": 2,
      "fix": [
       "stealing"
      ],
      "why": "После *deny* — -ing: denied *stealing*.",
      "wrong": [
       {
        "a": [
         "to steal"
        ],
        "why": "После *deny* не ставят to: *stealing*."
       }
      ]
     }
    },
    {
     "s": "It's no use call him — he's not at home.",
     "bad": 3,
     "fix": [
      "calling"
     ],
     "why": "После *it's no use* — -ing: *calling*.",
     "wrong": [
      {
       "a": [
        "to call"
       ],
       "why": "После *it's no use* не ставят to: *calling*."
      }
     ],
     "retry": {
      "s": "There's no point argue with the referee.",
      "bad": 3,
      "fix": [
       "arguing"
      ],
      "why": "После *there's no point* — -ing: *arguing* (или in arguing).",
      "wrong": [
       {
        "a": [
         "to argue"
        ],
        "why": "После *there's no point* не ставят to: *arguing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди -ing после «требователя»",
   "hint": "Отмечай -ing, перед которым стоит глагол из списка, выражение или предлог. am / is / are + -ing — это Present Continuous, его не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после глагола, выражения или предлога.",
     "text": "The police are looking for a thief. One witness admitted seeing him near the shop, but she can't imagine him stealing anything. The officer suggested checking the cameras. It's worth trying!",
     "ok": [
      10,
      20,
      25,
      30
     ],
     "notes": {
      "3": "*are looking* — Present Continuous («ищут сейчас»), а не -ing после «требователя»."
     },
     "why": "Нужные: admitted *seeing*, imagine him *stealing*, suggested *checking*, worth *trying*. are *looking* — Present Continuous.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после глагола, выражения или предлога.",
      "text": "Mia is studying law at university. She's interested in becoming a judge one day. She misses living at home, but she's used to cooking for herself. She never avoids doing her homework.",
      "ok": [
       9,
       16,
       23,
       29
      ],
      "notes": {
       "2": "*is studying* — Present Continuous («учится сейчас»), а не -ing после «требователя»."
      },
      "why": "Нужные: interested in *becoming*, misses *living*, used to *cooking*, avoids *doing*. is *studying* — Present Continuous."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Начни так, как просят, и поставь глагол с -ing (не to + глагол).",
   "items": [
    {
     "src": "Don't argue with him. It's no use.",
     "task": "Начни с It's no use …",
     "answers": [
      "It's no use arguing with him.",
      "It is no use arguing with him."
     ],
     "why": "После *it's no use* — -ing: It's no use arguing with him.",
     "wrong": [
      {
       "a": [
        "It's no use to argue with him."
       ],
       "why": "После *it's no use* не ставят to: *arguing*."
      }
     ],
     "other": "It's no use arguing …",
     "retry": {
      "src": "Don't wait for the bus. It's not worth it.",
      "task": "Начни с It's not worth …",
      "answers": [
       "It's not worth waiting for the bus.",
       "It is not worth waiting for the bus.",
       "It isn't worth waiting for the bus."
      ],
      "why": "После *it's not worth* — -ing: It's not worth waiting for the bus.",
      "wrong": [
       {
        "a": [
         "It's not worth to wait for the bus."
        ],
        "why": "После *worth* не ставят to: *waiting*."
       }
      ],
      "other": "It's not worth waiting …"
     }
    },
    {
     "src": "I'll see you soon. I can't wait!",
     "task": "Скажи с I'm looking forward to …",
     "answers": [
      "I'm looking forward to seeing you soon.",
      "I am looking forward to seeing you soon.",
      "I'm looking forward to seeing you."
     ],
     "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. I'm looking forward to seeing you soon.",
     "wrong": [
      {
       "a": [
        "I'm looking forward to see you soon."
       ],
       "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Нужно *seeing*."
      }
     ],
     "other": "I'm looking forward to seeing …",
     "retry": {
      "src": "We'll go on holiday next week. We can't wait!",
      "task": "Скажи с We're looking forward to …",
      "answers": [
       "We're looking forward to going on holiday next week.",
       "We are looking forward to going on holiday next week.",
       "We're looking forward to going on holiday."
      ],
      "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. We're looking forward to going on holiday.",
      "wrong": [
       {
        "a": [
         "We're looking forward to go on holiday next week."
        ],
        "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Нужно *going*."
       }
      ],
      "other": "We're looking forward to going …"
     }
    },
    {
     "src": "'Let's call the police,' said Ann.",
     "task": "Начни с Ann suggested …",
     "answers": [
      "Ann suggested calling the police.",
      "Ann suggested that we call the police.",
      "Ann suggested that we should call the police.",
      "Ann suggested we call the police.",
      "Ann suggested we should call the police."
     ],
     "why": "После *suggest* — -ing: Ann suggested calling the police.",
     "wrong": [
      {
       "a": [
        "Ann suggested to call the police."
       ],
       "why": "После *suggest* не ставят to: *calling*."
      }
     ],
     "other": "Ann suggested calling …",
     "retry": {
      "src": "'I broke the window,' said Jack.",
      "task": "Начни с Jack admitted …",
      "answers": [
       "Jack admitted breaking the window.",
       "Jack admitted having broken the window.",
       "Jack admitted to breaking the window."
      ],
      "why": "После *admit* — -ing: Jack admitted breaking the window.",
      "wrong": [
       {
        "a": [
         "Jack admitted to break the window."
        ],
        "why": "После *admit* не ставят to + глагол: *breaking*."
       }
      ],
      "other": "Jack admitted breaking …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: после этих глаголов, выражений и предлогов — -ing, а не to + глагол.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "She avoided answering the officer's questions.",
       "ok": true,
       "why": "Верно: avoid + -ing.",
       "brief": "Да: avoided answering."
      },
      {
       "s": "Would you mind to wait here for a moment?",
       "ok": false,
       "why": "После *mind* — -ing: Would you mind *waiting* here?",
       "brief": "Нужно: mind waiting."
      },
      {
       "s": "I'm looking forward to hearing from you.",
       "ok": true,
       "why": "Верно: to — предлог, после него -ing.",
       "brief": "Да: forward to hearing."
      },
      {
       "s": "It's worth to read this book.",
       "ok": false,
       "why": "После *worth* — -ing: It's worth *reading* this book.",
       "brief": "Нужно: worth reading."
      },
      {
       "s": "He can't help worrying about the trial.",
       "ok": true,
       "why": "Верно: can't help + -ing.",
       "brief": "Да: can't help worrying."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "mind, avoid, can't help, worth, look forward to — после всех -ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "They went skating on Sunday.",
        "ok": true,
        "why": "Верно: go + -ing о занятиях.",
        "brief": "Да: went skating."
       },
       {
        "s": "She suggested to meet at six.",
        "ok": false,
        "why": "После *suggest* — -ing: She suggested *meeting* at six.",
        "brief": "Нужно: suggested meeting."
       },
       {
        "s": "Thank you for helping me.",
        "ok": true,
        "why": "Верно: после предлога for — -ing.",
        "brief": "Да: for helping."
       },
       {
        "s": "There's no point to complain.",
        "ok": false,
        "why": "После *there's no point* — -ing: There's no point *complaining* (или in complaining).",
        "brief": "Нужно: no point complaining."
       },
       {
        "s": "Imagine winning a million!",
        "ok": true,
        "why": "Верно: imagine + -ing.",
        "brief": "Да: imagine winning."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "go, suggest, imagine, there's no point и любой предлог (for) — после них -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Глагол после admit, deny, there's no point и после предлога to — с -ing. Одно слово лишнее.",
   "items": [
    {
     "ru": "Он отрицал, что разбил окно.",
     "words": [
      "He",
      "denied",
      "breaking",
      "the",
      "window"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *deny* to не ставят — сразу -ing."
     },
     "answer": "He denied breaking the window.",
     "why": "После *deny* — -ing: He denied breaking the window.",
     "other": "Начни с He denied …",
     "retry": {
      "ru": "Она призналась, что солгала полицейскому.",
      "words": [
       "She",
       "admitted",
       "lying",
       "to",
       "the",
       "police",
       "officer"
      ],
      "extra": [
       "lie"
      ],
      "extraWhy": {
       "lie": "После *admit* — -ing: *lying*, а не lie."
      },
      "answer": "She admitted lying to the police officer.",
      "why": "После *admit* — -ing: She admitted lying.",
      "other": "Начни с She admitted …"
     }
    },
    {
     "ru": "Нет смысла спорить с судьёй.",
     "words": [
      "There's",
      "no",
      "point",
      "arguing",
      "with",
      "the",
      "judge"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После *there's no point* to не ставят — сразу -ing."
     },
     "answer": "There's no point arguing with the judge.",
     "why": "После *there's no point* — -ing: There's no point arguing.",
     "other": "Начни с There's no point …",
     "retry": {
      "ru": "Я жду не дождусь встречи с бабушкой.",
      "words": [
       "I'm",
       "looking",
       "forward",
       "to",
       "seeing",
       "my",
       "grandma"
      ],
      "extra": [
       "see"
      ],
      "extraWhy": {
       "see": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Нужно *seeing*."
      },
      "answer": "I'm looking forward to seeing my grandma.",
      "why": "Здесь *to* — предлог (после него можно поставить существительное), поэтому глагол с -ing. Looking forward to seeing.",
      "other": "Начни с I'm looking forward to …"
     }
    }
   ]
  }
 ]
};
