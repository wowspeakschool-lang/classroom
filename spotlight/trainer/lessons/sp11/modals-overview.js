/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-modals-overview",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "Modal verbs (general)",
 "title": "Модальные глаголы и их заменители: обзор",
 "memo": {
  "rule": "Модальный глагол добавляет к действию *смысл*: умею, можно, нельзя, надо, не надо, советую, возможно. У многих модальных есть *заменители* — выражения с тем же смыслом.",
  "table": {
   "title": "Что означает модальный глагол",
   "head": [
    "",
    "Глагол и пример"
   ],
   "rows": [
    [
     "умею, могу",
     "{b:can, could}\nI {b:can} swim. — Я умею плавать."
    ],
    [
     "можно",
     "{g:can, may}\n{g:May} I come in? — Можно войти?"
    ],
    [
     "нельзя",
     "{r:mustn't, can't}\nYou {r:mustn't} park here. — Здесь нельзя парковаться."
    ],
    [
     "надо",
     "{b:must}\nI {b:must} finish it today. — Я должен закончить это сегодня."
    ],
    [
     "не надо",
     "{g:needn't, don't have to}\nYou {g:needn't} hurry. — Можно не спешить."
    ],
    [
     "советую",
     "{b:should, ought to}\nYou {b:should} see a doctor. — Тебе стоит сходить к врачу."
    ],
    [
     "возможно",
     "{b:may, might, could}\nIt {b:might} rain. — Возможно, пойдёт дождь."
    ],
    [
     "предлагаю",
     "{b:Shall I…? We could…}\n{b:Shall} I open the window? — Открыть окно?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Заменители модальных",
    "head": [
     "Заменитель",
     "=",
     "Пример"
    ],
    "rows": [
     [
      "{o:need to}",
      "must",
      "I {o:need to} buy a new phone.\nМне нужно купить новый телефон."
     ],
     [
      "{o:have (got) to}",
      "must",
      "I've {o:got to} see the doctor.\nМне надо к врачу."
     ],
     [
      "{o:had better}",
      "should",
      "You'd {o:better} take a coat.\nЛучше возьми куртку."
     ],
     [
      "{o:be able to}",
      "can",
      "Will you {o:be able to} help me?\nТы сможешь мне помочь?"
     ],
     [
      "{o:used to}",
      "would",
      "We {o:used to} play here every day.\nРаньше мы каждый день здесь играли."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You don't have to touch it — it's hot!",
    "good": "You mustn't touch it — it's hot!",
    "why": "Нельзя — *mustn't*. don't have to — «не обязательно»."
   },
   {
    "bad": "I will can help you tomorrow.",
    "good": "I will be able to help you tomorrow.",
    "why": "Будущее от can — *will be able to*."
   },
   {
    "bad": "You had better to go home.",
    "good": "You had better go home.",
    "why": "После had better — глагол *без to*."
   }
  ],
  "remember": "После модальных и {o:had better} — глагол *без to*: must go, should go, had better go. С to — только {b:ought to} и заменители: have to, need to, be able to, used to.",
  "note": "Модальный глагол не меняется: he can (не cans), без -ing и -ed. А заменители меняются: he has to, she was able to, I'll be able to.",
  "examples": [
   {
    "en": "I've got to see the doctor.",
    "ru": "Мне надо сходить к врачу."
   },
   {
    "en": "You'd better tell your parents.",
    "ru": "Тебе лучше рассказать родителям."
   },
   {
    "en": "Will you be able to help me?",
    "ru": "Ты сможешь мне помочь?"
   },
   {
    "en": "You mustn't park here, but you can park round the corner.",
    "ru": "Здесь парковаться нельзя, но можно за углом."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что значит модальный глагол?",
   "say": "Соедини предложение с его значением.",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "pairs": [
      {
       "l": "You mustn't run in the corridor.",
       "r": "нельзя",
       "why": "*mustn't* — нельзя, запрещено."
      },
      {
       "l": "You needn't bring any food.",
       "r": "не нужно",
       "why": "*needn't* — не нужно, нет необходимости."
      },
      {
       "l": "You should talk to your parents.",
       "r": "совет",
       "why": "*should* — совет: «тебе стоит»."
      },
      {
       "l": "It might snow tonight.",
       "r": "возможно",
       "why": "*might* — возможно, может быть."
      },
      {
       "l": "May I use your phone?",
       "r": "просьба разрешить",
       "why": "*May I…?* — вежливо просим разрешения."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You can't smoke on the bus.",
        "r": "нельзя",
        "why": "*can't* — нельзя, против правил."
       },
       {
        "l": "You don't have to wear a tie.",
        "r": "не нужно",
        "why": "*don't have to* — не нужно, не обязательно."
       },
       {
        "l": "You'd better see a doctor.",
        "r": "совет",
        "why": "*had better* — совет: «тебе лучше»."
       },
       {
        "l": "The shop may be closed.",
        "r": "возможно",
        "why": "*may* — возможно."
       },
       {
        "l": "Can I open the window?",
        "r": "просьба разрешить",
        "why": "*Can I…?* — просим разрешения."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери по смыслу",
   "say": "Выбери глагол, который подходит по смыслу.",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "q": "The sign says \"No swimming\". You ___ swim here.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Табличка запрещает — нельзя: *mustn't*."
      },
      {
       "t": "don't have to",
       "why": "*don't have to* — «не обязательно». А табличка запрещает: *mustn't*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно». А тут запрет: *mustn't*."
      }
     ],
     "retry": {
      "q": "This is a library. You ___ talk loudly here.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "В библиотеке громко говорить нельзя — *mustn't*."
       },
       {
        "t": "don't have to",
        "why": "*don't have to* — «не обязательно». А тут нельзя: *mustn't*."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно». А тут запрет: *mustn't*."
       }
      ]
     }
    },
    {
     "q": "— I've had a terrible toothache for two days. — You ___ see a dentist.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "Совет — *should*: «тебе стоит сходить к зубному»."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». Но к зубному как раз надо: *should*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно». Но с больным зубом к врачу надо: *should*."
      }
     ],
     "retry": {
      "q": "— I feel really tired. — You ___ go to bed early tonight.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "Совет — *should*: «тебе стоит лечь пораньше»."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». А это совет: *should*."
       },
       {
        "t": "can't",
        "why": "*can't* — «не можешь / нельзя». А это совет: *should*."
       }
      ]
     }
    },
    {
     "q": "Tomorrow is Saturday, so I ___ get up early.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "В субботу не нужно рано вставать — *don't have to*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». Вставать рано не запрещено, просто не нужно: *don't have to*."
      },
      {
       "t": "can't",
       "why": "*can't* — «не могу». А тут «не нужно»: *don't have to*."
      }
     ],
     "retry": {
      "q": "We've got plenty of milk. You ___ buy any.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "Молока много — покупать не нужно: *needn't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». Покупать молоко не запрещено, просто не нужно: *needn't*."
       },
       {
        "t": "can't",
        "why": "*can't* — «не можешь». А тут «не нужно»: *needn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой модальный он заменяет?",
   "say": "Разложи предложения: какой модальный глагол здесь заменён?",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "cols": [
      "= must (надо)",
      "= should (совет)",
      "= can (могу)"
     ],
     "cards": [
      {
       "t": "I've got to finish my project.",
       "c": 0,
       "why": "*have got to* = must — надо."
      },
      {
       "t": "You'd better hurry.",
       "c": 1,
       "why": "*had better* = should — совет: «лучше поторопись»."
      },
      {
       "t": "Will you be able to come?",
       "c": 2,
       "why": "*be able to* = can — «сможешь»."
      },
      {
       "t": "I need to call my mum.",
       "c": 0,
       "why": "*need to* = must — нужно."
      },
      {
       "t": "She was able to fix the bike.",
       "c": 2,
       "why": "*was able to* = could — смогла."
      },
      {
       "t": "You ought to say sorry.",
       "c": 1,
       "why": "*ought to* = should — совет: «тебе следует извиниться»."
      }
     ],
     "why": "*have (got) to, need to* = must; *had better, ought to* = should; *be able to* = can.",
     "retry": {
      "cols": [
       "= must (надо)",
       "= should (совет)",
       "= can (могу)"
      ],
      "cards": [
       {
        "t": "We have to leave at six.",
        "c": 0,
        "why": "*have to* = must — надо."
       },
       {
        "t": "You'd better take an umbrella.",
        "c": 1,
        "why": "*had better* = should — совет: «лучше возьми»."
       },
       {
        "t": "I'll be able to help you tomorrow.",
        "c": 2,
        "why": "*be able to* = can — «смогу»."
       },
       {
        "t": "He needs to see a doctor.",
        "c": 0,
        "why": "*need to* = must — нужно."
       },
       {
        "t": "They weren't able to find the key.",
        "c": 2,
        "why": "*weren't able to* = couldn't — не смогли."
       },
       {
        "t": "You ought to be more careful.",
        "c": 1,
        "why": "*ought to* = should — совет: «тебе следует быть осторожнее»."
       }
      ],
      "why": "*have to, need to* = must; *had better, ought to* = should; *be able to* = can."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши заменитель",
   "say": "Впиши заменитель модального глагола из скобок.",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "q": "I can't come today, but I'll ___ come on Sunday. (= can)",
     "answers": [
      "be able to"
     ],
     "why": "Будущее от can — *will be able to*: I'll be able to come.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*will can* не бывает: у can нет будущего времени. Нужно *be able to*."
      },
      {
       "a": [
        "able to"
       ],
       "why": "Не хватает be: will *be able to*."
      }
     ],
     "other": "will + be able to + глагол.",
     "retry": {
      "q": "If you practise every day, you'll ___ play this song by the summer. (= can)",
      "answers": [
       "be able to"
      ],
      "why": "Будущее от can — *will be able to*: you'll be able to play.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "*will can* не бывает: у can нет будущего времени. Нужно *be able to*."
       },
       {
        "a": [
         "able to"
        ],
        "why": "Не хватает be: will *be able to*."
       }
      ],
      "other": "will + be able to + глагол."
     }
    },
    {
     "q": "It's getting dark. We ___ go home now. (= should, 2 слова)",
     "answers": [
      "had better",
      "'d better",
      "ought to"
     ],
     "why": "Совет «нам лучше» — *had better* + глагол без to. Подойдёт и *ought to*.",
     "wrong": [
      {
       "a": [
        "should"
       ],
       "why": "should подходит по смыслу, но нужен заменитель из двух слов: *had better*."
      },
      {
       "a": [
        "have better"
       ],
       "why": "Выражение всегда с *had*: *had better*."
      },
      {
       "a": [
        "better to"
       ],
       "why": "После had better — глагол без to, и нужен had: *had better* go."
      }
     ],
     "other": "had better + глагол без to.",
     "retry": {
      "q": "You look ill. You ___ stay in bed today. (= should, 2 слова)",
      "answers": [
       "had better",
       "'d better",
       "ought to"
      ],
      "why": "Совет «тебе лучше» — *had better* + глагол без to. Подойдёт и *ought to*.",
      "wrong": [
       {
        "a": [
         "should"
        ],
        "why": "should подходит по смыслу, но нужен заменитель из двух слов: *had better*."
       },
       {
        "a": [
         "have better"
        ],
        "why": "Выражение всегда с *had*: *had better*."
       },
       {
        "a": [
         "better to"
        ],
        "why": "После had better — глагол без to, и нужен had: *had better* stay."
       }
      ],
      "other": "had better + глагол без to."
     }
    },
    {
     "q": "When my grandad was a boy, he ___ walk five kilometres to school every day. (= would, 2 слова)",
     "answers": [
      "used to"
     ],
     "why": "Раньше регулярно, а теперь нет — *used to* + глагол.",
     "wrong": [
      {
       "a": [
        "use to"
       ],
       "why": "Пишется с -d: *used to*."
      },
      {
       "a": [
        "would"
       ],
       "why": "would подходит по смыслу, но нужен заменитель из двух слов: *used to*."
      }
     ],
     "other": "used to + глагол.",
     "retry": {
      "q": "When I was little, I ___ play in this park every afternoon. (= would, 2 слова)",
      "answers": [
       "used to"
      ],
      "why": "Раньше регулярно, а теперь нет — *used to* + глагол.",
      "wrong": [
       {
        "a": [
         "use to"
        ],
        "why": "Пишется с -d: *used to*."
       },
       {
        "a": [
         "would"
        ],
        "why": "would подходит по смыслу, но нужен заменитель из двух слов: *used to*."
       }
      ],
      "other": "used to + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Уборка в парке",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "names": [
      "Kate",
      "Tom"
     ],
     "scene": "Кейт и Том хотят навести порядок в парке возле своего дома.",
     "lines": [
      {
       "who": 0,
       "t": "The park near our flats is full of litter. We ___ do something about it!",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Совет, «нам стоит что-то сделать» — *should*."
        },
        {
         "t": "needn't",
         "why": "*needn't* — «не нужно». А Кейт как раз считает, что надо что-то сделать: *should*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea. ___ I make a poster for the neighbours?",
       "opts": [
        {
         "t": "Shall",
         "ok": true,
         "why": "Предлагаем помощь — *Shall I…?*"
        },
        {
         "t": "Must",
         "why": "*Must I…?* — «я обязан?». А Том предлагает сам: *Shall I…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, please! Write that people ___ bring gloves — we've got plenty.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Перчаток много — приносить не обязательно: *don't have to*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Приносить перчатки не запрещено, просто не нужно: *don't have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. We could ask the council for rubbish bags. They ___ give us some for free.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "Мы не знаем точно — возможно: *might*."
        },
        {
         "t": "must",
         "why": "*must* — «почти наверняка». А мы не знаем, дадут ли: *might*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. I'm busy on Saturday morning, but I'll ___ come after lunch.",
       "opts": [
        {
         "t": "be able to",
         "ok": true,
         "why": "Будущее от can — *will be able to*."
        },
        {
         "t": "can",
         "why": "*will can* не бывает. Будущее от can — *will be able to*."
        }
       ]
      }
     ],
     "why": "Совет — *should*; предложение — *Shall I…?*; не нужно — *don't have to*; возможно — *might*; смогу — *will be able to*.",
     "retry": {
      "names": [
       "Max",
       "Alice"
      ],
      "scene": "Макс и Алиса помогают в приюте для бездомных животных.",
      "lines": [
       {
        "who": 0,
        "t": "The shelter needs volunteers this weekend. We ___ help them!",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Совет, «нам стоит помочь» — *should*."
         },
         {
          "t": "needn't",
          "why": "*needn't* — «не нужно». А Макс считает, что надо помочь: *should*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. ___ I call them and ask what to bring?",
        "opts": [
         {
          "t": "Shall",
          "ok": true,
          "why": "Предлагаем помощь — *Shall I…?*"
         },
         {
          "t": "Must",
          "why": "*Must I…?* — «я обязан?». А Алиса предлагает сама: *Shall I…?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, but remember: visitors ___ feed the dogs. It's against the rules.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Против правил — нельзя: *mustn't*."
         },
         {
          "t": "don't have to",
          "why": "*don't have to* — «не обязательно». А тут запрет по правилам: *mustn't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. It ___ be cold there, so let's take warm clothes.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "Мы не знаем точно — возможно: *might*."
         },
         {
          "t": "must",
          "why": "*must* — «почти наверняка». А мы не знаем: *might*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good idea. I hope we'll ___ take one of the dogs for a walk.",
        "opts": [
         {
          "t": "be able to",
          "ok": true,
          "why": "Будущее от can — *will be able to*."
         },
         {
          "t": "can",
          "why": "*will can* не бывает. Будущее от can — *will be able to*."
         }
        ]
       }
      ],
      "why": "Совет — *should*; предложение — *Shall I…?*; нельзя — *mustn't*; возможно — *might*; смогу — *will be able to*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано в задании. Смысл должен остаться тем же.",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "src": "It isn't necessary for you to come early.",
     "task": "Начни так: You …",
     "answers": [
      "You don't have to come early.",
      "You needn't come early.",
      "You don't need to come early.",
      "You do not have to come early.",
      "You need not come early.",
      "You do not need to come early."
     ],
     "why": "Не нужно — *You don't have to* (needn't, don't need to) come early.",
     "wrong": [
      {
       "a": [
        "You mustn't come early.",
        "You must not come early."
       ],
       "why": "*mustn't* — «нельзя». А тут «не нужно»: *don't have to* / *needn't*."
      }
     ],
     "other": "Не нужно — don't have to / needn't / don't need to + глагол.",
     "retry": {
      "src": "It isn't necessary for us to buy tickets.",
      "task": "Начни так: We …",
      "answers": [
       "We don't have to buy tickets.",
       "We needn't buy tickets.",
       "We don't need to buy tickets.",
       "We do not have to buy tickets.",
       "We need not buy tickets.",
       "We do not need to buy tickets."
      ],
      "why": "Не нужно — *We don't have to* (needn't, don't need to) buy tickets.",
      "wrong": [
       {
        "a": [
         "We mustn't buy tickets.",
         "We must not buy tickets."
        ],
        "why": "*mustn't* — «нельзя». А тут «не нужно»: *don't have to* / *needn't*."
       }
      ],
      "other": "Не нужно — don't have to / needn't / don't need to + глагол."
     }
    },
    {
     "src": "Can you help me tomorrow?",
     "task": "Начни так: Will you …",
     "answers": [
      "Will you be able to help me tomorrow?"
     ],
     "why": "Будущее от can — *Will you be able to* help me tomorrow?",
     "wrong": [
      {
       "a": [
        "Will you can help me tomorrow?"
       ],
       "why": "*will can* не бывает. Будущее от can — *will be able to*."
      },
      {
       "a": [
        "Will you able to help me tomorrow?"
       ],
       "why": "Не хватает be: Will you *be able to*…?"
      }
     ],
     "other": "Will + кто + be able to + глагол?",
     "retry": {
      "src": "Can you finish the project by Monday?",
      "task": "Начни так: Will you …",
      "answers": [
       "Will you be able to finish the project by Monday?"
      ],
      "why": "Будущее от can — *Will you be able to* finish the project by Monday?",
      "wrong": [
       {
        "a": [
         "Will you can finish the project by Monday?"
        ],
        "why": "*will can* не бывает. Будущее от can — *will be able to*."
       },
       {
        "a": [
         "Will you able to finish the project by Monday?"
        ],
        "why": "Не хватает be: Will you *be able to*…?"
       }
      ],
      "other": "Will + кто + be able to + глагол?"
     }
    },
    {
     "src": "It's a good idea for you to call your parents.",
     "task": "Начни так: You'd …",
     "answers": [
      "You'd better call your parents.",
      "You had better call your parents."
     ],
     "why": "Совет «тебе лучше» — *You'd better call* your parents.",
     "wrong": [
      {
       "a": [
        "You'd better to call your parents.",
        "You had better to call your parents."
       ],
       "why": "После had better — глагол *без to*: You'd better *call*."
      },
      {
       "a": [
        "You'd better calling your parents."
       ],
       "why": "После had better — начальная форма глагола: *call*."
      }
     ],
     "other": "had better + глагол без to.",
     "retry": {
      "src": "It's a good idea for you to wear a helmet.",
      "task": "Начни так: You'd …",
      "answers": [
       "You'd better wear a helmet.",
       "You had better wear a helmet."
      ],
      "why": "Совет «тебе лучше» — *You'd better wear* a helmet.",
      "wrong": [
       {
        "a": [
         "You'd better to wear a helmet.",
         "You had better to wear a helmet."
        ],
        "why": "После had better — глагол *без to*: You'd better *wear*."
       },
       {
        "a": [
         "You'd better wearing a helmet."
        ],
        "why": "После had better — начальная форма глагола: *wear*."
       }
      ],
      "other": "had better + глагол без to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "s": "You had better taking a map.",
     "bad": 3,
     "fix": [
      "take"
     ],
     "why": "После had better — глагол без to и без -ing: *take*.",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "После had better — глагол *без to*: take."
      }
     ],
     "pick": {
      "1": "had better — верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We had better leaving now.",
      "bad": 3,
      "fix": [
       "leave"
      ],
      "why": "После had better — глагол без to и без -ing: *leave*.",
      "wrong": [
       {
        "a": [
         "to leave"
        ],
        "why": "После had better — глагол *без to*: leave."
       }
      ],
      "pick": {
       "1": "had better — верно. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "I will can visit you next week.",
     "bad": 2,
     "fix": [
      "be able to"
     ],
     "why": "У can нет будущего времени: will *be able to*.",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "*will could* тоже не бывает. Будущее от can — *be able to*."
      }
     ],
     "pick": {
      "1": "will — верно: речь о будущем. Ошибка в can: нужно be able to."
     },
     "retry": {
      "s": "She will can walk again soon.",
      "bad": 2,
      "fix": [
       "be able to"
      ],
      "why": "У can нет будущего времени: will *be able to*.",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "*will could* тоже не бывает. Будущее от can — *be able to*."
       }
      ],
      "pick": {
       "1": "will — верно: речь о будущем. Ошибка в can: нужно be able to."
      }
     }
    },
    {
     "s": "He musts finish his homework tonight.",
     "bad": 1,
     "fix": [
      "must"
     ],
     "why": "Модальный глагол не меняется: he *must*, без -s.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "has finish — так нельзя. Можно has to finish, но проще всего — *must*."
      }
     ],
     "pick": {
      "2": "finish — верно: после must глагол без изменений. Ошибка в must."
     },
     "retry": {
      "s": "My sister cans speak three languages.",
      "bad": 2,
      "fix": [
       "can"
      ],
      "why": "Модальный глагол не меняется: she *can*, без -s.",
      "wrong": [
       {
        "a": [
         "is able"
        ],
        "why": "is able speak — так нельзя: нужно is able *to* speak. Проще всего — *can*."
       }
      ],
      "pick": {
       "3": "speak — верно: после can глагол без изменений. Ошибка в can."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли понято?",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "q": "Правильно ли переведено каждое предложение?",
     "rows": [
      {
       "s": "You don't have to wear a uniform. — Носить форму нельзя.",
       "ok": false,
       "why": "*don't have to* — «не обязательно»: форму носить *не нужно*. «Нельзя» — mustn't.",
       "brief": "don't have to — не нужно."
      },
      {
       "s": "You mustn't use your phone in the exam. — На экзамене нельзя пользоваться телефоном.",
       "ok": true,
       "why": "Верно: *mustn't* — нельзя.",
       "brief": "mustn't — нельзя."
      },
      {
       "s": "You'd better leave now. — Тебе лучше уйти сейчас.",
       "ok": true,
       "why": "Верно: *had better* — «лучше…», совет.",
       "brief": "had better — совет."
      },
      {
       "s": "She used to live in Leeds. — Она живёт в Лидсе.",
       "ok": false,
       "why": "*used to live* — «раньше жила», а теперь нет.",
       "brief": "used to — раньше, а теперь нет."
      },
      {
       "s": "He might be at home. — Он точно дома.",
       "ok": false,
       "why": "*might* — «возможно», а не «точно».",
       "brief": "might — возможно."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "*don't have to* — не нужно; *mustn't* — нельзя; *had better* — лучше; *used to* — раньше; *might* — возможно.",
     "retry": {
      "q": "Правильно ли переведено каждое предложение?",
      "rows": [
       {
        "s": "You needn't bring anything. — Ничего приносить нельзя.",
        "ok": false,
        "why": "*needn't* — «не нужно»: можно ничего не приносить. «Нельзя» — mustn't.",
        "brief": "needn't — не нужно."
       },
       {
        "s": "You can't park here. — Здесь нельзя парковаться.",
        "ok": true,
        "why": "Верно: *can't* — нельзя, против правил.",
        "brief": "can't — нельзя."
       },
       {
        "s": "We used to play football here. — Раньше мы играли здесь в футбол.",
        "ok": true,
        "why": "Верно: *used to* — раньше регулярно, а теперь нет.",
        "brief": "used to — раньше."
       },
       {
        "s": "I'll be able to come. — Я смогу прийти.",
        "ok": true,
        "why": "Верно: *will be able to* — смогу.",
        "brief": "will be able to — смогу."
       },
       {
        "s": "It may snow. — Точно пойдёт снег.",
        "ok": false,
        "why": "*may* — «возможно», а не «точно».",
        "brief": "may — возможно."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "*needn't* — не нужно; *can't* — нельзя; *used to* — раньше; *will be able to* — смогу; *may* — возможно."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что надо сделать?",
   "say": "Нажми на все слова, которые значат «надо, нужно» (have to — нажми на have, have got to — на got).",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "task": "Нажми на все модальные глаголы и заменители со значением «надо, нужно».",
     "text": "Before our trip I must pack my bag. Mum says we have to be at the station by eight. I need to buy a new torch, and I mustn't forget my ticket. We don't have to take any food — there's a café on the train.",
     "ok": [
      4,
      11,
      20
     ],
     "notes": {
      "28": "mustn't — «нельзя», а не «надо».",
      "34": "don't have to — «не надо», а не «надо»."
     },
     "why": "*must, have to, need to* — «надо». mustn't — нельзя, don't have to — не надо.",
     "retry": {
      "task": "Нажми на все модальные глаголы и заменители со значением «надо, нужно».",
      "text": "Our class is going to the museum tomorrow. We have to be at school at nine. I've got to bring my notebook, and I need to charge my phone. We mustn't touch the paintings. We don't need to bring lunch, because the school will give us sandwiches.",
      "ok": [
       9,
       17,
       24
      ],
      "notes": {
       "30": "mustn't — «нельзя», а не «надо».",
       "36": "don't need to — «не нужно», а не «надо»."
      },
      "why": "*have to, have got to, need to* — «надо». mustn't — нельзя, don't need to — не нужно."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Смотри на смысл: можно — *can / may*; нельзя — *mustn't / can't*; надо — *must / have to / need to*; не надо — *needn't / don't have to*; совет — *should / ought to / had better*; возможно — *may / might / could*; смогу — *will be able to*.",
   "items": [
    {
     "ru": "Тебе лучше пойти домой.",
     "words": [
      "you",
      "had",
      "better",
      "go",
      "home"
     ],
     "answer": "You had better go home.",
     "why": "Совет «лучше» — *had better* + глагол без to.",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После had better — глагол без to: had better *go*."
     },
     "retry": {
      "ru": "Нам лучше взять такси.",
      "words": [
       "we",
       "had",
       "better",
       "take",
       "a",
       "taxi"
      ],
      "answer": "We had better take a taxi.",
      "why": "Совет «лучше» — *had better* + глагол без to.",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После had better — глагол без to: had better *take*."
      }
     }
    },
    {
     "ru": "Ты сможешь прийти завтра?",
     "words": [
      "will",
      "you",
      "be",
      "able",
      "to",
      "come",
      "tomorrow"
     ],
     "answer": "Will you be able to come tomorrow?",
     "why": "Будущее от can — *Will you be able to* + глагол?",
     "extra": [
      "can"
     ],
     "extraWhy": {
      "can": "*will can* не бывает. Будущее от can — be able to."
     },
     "retry": {
      "ru": "Она сможет помочь нам в субботу.",
      "words": [
       "she",
       "will",
       "be",
       "able",
       "to",
       "help",
       "us",
       "on",
       "Saturday"
      ],
      "answer": "She will be able to help us on Saturday.",
      "why": "Будущее от can — *will be able to* + глагол.",
      "extra": [
       "can"
      ],
      "extraWhy": {
       "can": "*will can* не бывает. Будущее от can — be able to."
      },
      "alt": [
       "On Saturday she will be able to help us."
      ]
     }
    }
   ]
  }
 ]
};
