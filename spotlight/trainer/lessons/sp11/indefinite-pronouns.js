/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-indefinite-pronouns",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Indefinite pronouns (some-/any-/no-/every-)",
 "title": "somebody, anything, nowhere; hardly any",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "Слова на {b:some-}, {o:any-}, {r:no-} — «кто-то, что-нибудь, нигде». Конец слова говорит, о чём речь: *-body / -one* — люди, *-thing* — вещи, *-where* — места.",
  "table": {
   "head": [
    "",
    "Слова",
    "Пример"
   ],
   "rows": [
    [
     "{b:some-}\nв «+»",
     "somebody,\nsomeone,\nsomething,\nsomewhere",
     "Somebody called you.\nТебе кто-то звонил."
    ],
    [
     "{o:any-}\nв «?» и после not",
     "anybody,\nanyone,\nanything,\nanywhere",
     "I didn't buy {o:anything}.\nЯ ничего не купил."
    ],
    [
     "{r:no-}\n= not any-",
     "nobody,\nno one,\nnothing,\nnowhere",
     "I bought {r:nothing}.\nЯ ничего не купил."
    ]
   ]
  },
  "tables": [
   {
    "title": "Одно «нет» на предложение",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{r:not} + {o:any-}",
      "There {r:wasn't} {o:anybody} there.\nТам никого не было."
     ],
     [
      "{r:no-}\n(глагол без not)",
      "There {g:was} {r:nobody} there.\nТам никого не было."
     ],
     [
      "{p:hardly any}\n«почти нет»",
      "There's {p:hardly any} milk left.\nМолока почти не осталось."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't see nobody.",
    "good": "I didn't see anybody. / I saw nobody.",
    "why": "Два «нет» в одном предложении нельзя: not + *any-* или *no-*."
   },
   {
    "bad": "There is hardly no bread.",
    "good": "There is hardly any bread.",
    "why": "hardly уже значит «почти не» — дальше *any*."
   },
   {
    "bad": "We haven't got hardly any time.",
    "good": "We've got hardly any time.",
    "why": "С hardly any глагол — *без not*."
   }
  ],
  "remember": "В английском одно отрицание: {r:not} … {o:any-} ИЛИ {r:no-} (глагол без not). Никогда not + no-.",
  "note": "somebody = someone, nobody = no one (пишется в два слова). hardly any — с неисчисляемыми и мн. ч.: hardly any money, hardly any tourists.",
  "examples": [
   {
    "en": "They didn't buy anything. / They bought nothing.",
    "ru": "Они ничего не купили."
   },
   {
    "en": "There was nobody at the bus stop.",
    "ru": "На остановке никого не было."
   },
   {
    "en": "I can't find my ticket anywhere!",
    "ru": "Я нигде не могу найти свой билет!"
   },
   {
    "en": "There were hardly any tourists in the old town.",
    "ru": "В старом городе почти не было туристов."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Слово и перевод",
   "hint": "-body / -one — люди, -thing — вещи, -where — места. some- — «кто-то», any- — «кто-нибудь» (в вопросе), no- — «никто».",
   "items": [
    {
     "pairs": [
      {
       "l": "кто-то",
       "r": "somebody",
       "why": "some- + -body (люди): somebody — кто-то."
      },
      {
       "l": "что-нибудь (в вопросе)",
       "r": "anything",
       "why": "any- + -thing (вещи): Is there anything…? — Есть что-нибудь?"
      },
      {
       "l": "нигде",
       "r": "nowhere",
       "why": "no- + -where (места): nowhere — нигде."
      },
      {
       "l": "ничего",
       "r": "nothing",
       "why": "no- + -thing (вещи): nothing — ничего."
      },
      {
       "l": "где-то",
       "r": "somewhere",
       "why": "some- + -where (места): somewhere — где-то."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "никто",
        "r": "nobody",
        "why": "no- + -body (люди): nobody — никто."
       },
       {
        "l": "что-то",
        "r": "something",
        "why": "some- + -thing (вещи): something — что-то."
       },
       {
        "l": "кто-нибудь (в вопросе)",
        "r": "anybody",
        "why": "any- + -body (люди): Is anybody here? — Здесь кто-нибудь есть?"
       },
       {
        "l": "где-нибудь (в вопросе)",
        "r": "anywhere",
        "why": "any- + -where (места): Is there a café anywhere? — Тут где-нибудь есть кафе?"
       },
       {
        "l": "почти нет",
        "r": "hardly any",
        "why": "hardly any — почти нет: hardly any time."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Люди — -body, вещи — -thing, места — -where. После not — any-; без not — no-. «Почти нет» — hardly any.",
   "items": [
    {
     "q": "I'm hungry. Is there ___ to eat?",
     "opts": [
      {
       "t": "anything",
       "ok": true,
       "why": "Вопрос о вещи (to eat): *anything*."
      },
      {
       "t": "anywhere",
       "why": "anywhere — о месте. Тут речь о еде, о вещи: *anything*."
      },
      {
       "t": "anybody",
       "why": "anybody — о людях. Тут речь о еде, о вещи: *anything*."
      }
     ],
     "retry": {
      "q": "Has ___ seen my phone?",
      "opts": [
       {
        "t": "anybody",
        "ok": true,
        "why": "Вопрос о человеке (кто видел?): *anybody*."
       },
       {
        "t": "anything",
        "why": "anything — о вещах. Тут спрашивают, кто видел: *anybody*."
       },
       {
        "t": "anywhere",
        "why": "anywhere — о месте. Тут спрашивают, кто видел: *anybody*."
       }
      ]
     }
    },
    {
     "q": "I've lost my keys. I can't find them ___.",
     "opts": [
      {
       "t": "anywhere",
       "ok": true,
       "why": "В предложении уже есть not (can't) — значит any-: *anywhere*."
      },
      {
       "t": "nowhere",
       "why": "can't уже даёт «не». Два отрицания нельзя: can't … *anywhere*."
      },
      {
       "t": "somewhere",
       "why": "После not ставят any-: can't find them *anywhere*."
      }
     ],
     "retry": {
      "q": "We didn't go ___ at the weekend.",
      "opts": [
       {
        "t": "anywhere",
        "ok": true,
        "why": "В предложении уже есть not (didn't) — значит any-: *anywhere*."
       },
       {
        "t": "nowhere",
        "why": "didn't уже даёт «не». Два отрицания нельзя: didn't go *anywhere*."
       },
       {
        "t": "somewhere",
        "why": "После not ставят any-: didn't go *anywhere*."
       }
      ]
     }
    },
    {
     "q": "There's ___ milk left. Let's buy some.",
     "opts": [
      {
       "t": "hardly any",
       "ok": true,
       "why": "«Почти не осталось» — *hardly any* milk."
      },
      {
       "t": "hardly no",
       "why": "hardly уже значит «почти не», дальше *any*: hardly any milk."
      },
      {
       "t": "any",
       "why": "В утверждении «почти нет» — *hardly any*. Одно any тут не подходит."
      }
     ],
     "retry": {
      "q": "There were ___ tourists in the museum. It was almost empty.",
      "opts": [
       {
        "t": "hardly any",
        "ok": true,
        "why": "«Почти не было» — *hardly any* tourists."
       },
       {
        "t": "hardly no",
        "why": "hardly уже значит «почти не», дальше *any*: hardly any tourists."
       },
       {
        "t": "any",
        "why": "В утверждении «почти нет» — *hardly any*. Одно any тут не подходит."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "not … any- = no- (тогда глагол без not). «Почти нет» — hardly any, глагол без not.",
   "items": [
    {
     "src": "There wasn't anybody at the station.",
     "task": "Скажи то же со словом nobody.",
     "answers": [
      "There was nobody at the station."
     ],
     "why": "nobody уже значит «никто», поэтому глагол без not: There *was nobody*.",
     "wrong": [
      {
       "a": [
        "There wasn't nobody at the station."
       ],
       "why": "Два отрицания нельзя: с nobody глагол без not — *was*."
      }
     ],
     "other": "There was nobody …",
     "retry": {
      "src": "I didn't buy anything at the market.",
      "task": "Скажи то же со словом nothing.",
      "answers": [
       "I bought nothing at the market."
      ],
      "why": "nothing уже значит «ничего», поэтому глагол без not: I *bought nothing*.",
      "wrong": [
       {
        "a": [
         "I didn't buy nothing at the market."
        ],
        "why": "Два отрицания нельзя: с nothing глагол без not — *bought*."
       }
      ],
      "other": "I bought nothing …"
     }
    },
    {
     "src": "There isn't anywhere to sit.",
     "task": "Скажи то же со словом nowhere.",
     "answers": [
      "There is nowhere to sit.",
      "There's nowhere to sit."
     ],
     "why": "nowhere уже значит «негде», глагол без not: There *is nowhere*.",
     "wrong": [
      {
       "a": [
        "There isn't nowhere to sit."
       ],
       "why": "Два отрицания нельзя: с nowhere глагол без not — *is*."
      }
     ],
     "other": "There is nowhere …",
     "retry": {
      "src": "I haven't got anything to read.",
      "task": "Скажи то же со словом nothing.",
      "answers": [
       "I've got nothing to read.",
       "I have got nothing to read.",
       "I have nothing to read."
      ],
      "why": "nothing уже значит «ничего», глагол без not: I*'ve got nothing*.",
      "wrong": [
       {
        "a": [
         "I haven't got nothing to read."
        ],
        "why": "Два отрицания нельзя: с nothing глагол без not — *I've got*."
       }
      ],
      "other": "I've got nothing …"
     }
    },
    {
     "src": "There are almost no tourists here in winter.",
     "task": "Скажи то же с hardly any.",
     "answers": [
      "There are hardly any tourists here in winter."
     ],
     "why": "«Почти нет» — *hardly any*, глагол без not.",
     "wrong": [
      {
       "a": [
        "There aren't hardly any tourists here in winter."
       ],
       "why": "С hardly any глагол без not: There *are* hardly any."
      },
      {
       "a": [
        "There are hardly no tourists here in winter."
       ],
       "why": "После hardly — *any*, а не no."
      }
     ],
     "other": "There are hardly any …",
     "retry": {
      "src": "We have almost no money left.",
      "task": "Скажи то же с hardly any.",
      "answers": [
       "We have hardly any money left.",
       "We've got hardly any money left.",
       "We have got hardly any money left."
      ],
      "why": "«Почти нет» — *hardly any*, глагол без not.",
      "wrong": [
       {
        "a": [
         "We haven't got hardly any money left.",
         "We don't have hardly any money left."
        ],
        "why": "С hardly any глагол без not: We *have* hardly any money."
       },
       {
        "a": [
         "We have hardly no money left."
        ],
        "why": "После hardly — *any*, а не no."
       }
      ],
      "other": "We have hardly any …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где паспорт?",
   "hint": "Люди — -body, вещи — -thing, места — -where. После not — any-, без not — no-. «Почти нет» — hardly any.",
   "items": [
    {
     "names": [
      "Ella",
      "Dan"
     ],
     "scene": "Ella and Dan are at the airport. Dan can't find his passport.",
     "lines": [
      {
       "who": 1,
       "t": "Oh no! I can't find my passport ___!",
       "opts": [
        {
         "t": "anywhere",
         "ok": true,
         "why": "can't — отрицание, значит any-: *anywhere*."
        },
        {
         "t": "nowhere",
         "why": "can't уже даёт «не». Два отрицания нельзя: *anywhere*."
        },
        {
         "t": "somewhere",
         "why": "После not — any-: can't find it *anywhere*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't panic. Let's look in your bag. Hmm, there's ___ in this pocket.",
       "opts": [
        {
         "t": "nothing",
         "ok": true,
         "why": "Глагол без not (there's) — значит no-: *nothing* (о вещах)."
        },
        {
         "t": "anything",
         "why": "anything — после not. Тут глагол без not: there's *nothing*."
        },
        {
         "t": "nobody",
         "why": "nobody — о людях. В сумке ищут вещь: *nothing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I put it ___ safe this morning, but where?",
       "opts": [
        {
         "t": "somewhere",
         "ok": true,
         "why": "Утверждение, место: *somewhere* — куда-то."
        },
        {
         "t": "anywhere",
         "why": "В утверждении «куда-то» — some-: *somewhere*."
        },
        {
         "t": "nowhere",
         "why": "nowhere — «никуда». А он положил его куда-то: *somewhere*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look! ___ is waving at us. It's the man from the café!",
       "opts": [
        {
         "t": "Somebody",
         "ok": true,
         "why": "Утверждение, человек: *Somebody* — кто-то."
        },
        {
         "t": "Anybody",
         "why": "В утверждении «кто-то» — some-: *Somebody*."
        },
        {
         "t": "Something",
         "why": "something — о вещах. Машет человек: *Somebody*."
        }
       ]
      },
      {
       "who": 1,
       "t": "He's got my passport! Now there's ___ time left. Let's run!",
       "opts": [
        {
         "t": "hardly any",
         "ok": true,
         "why": "«Почти не осталось» — *hardly any* time."
        },
        {
         "t": "hardly no",
         "why": "После hardly — any: *hardly any* time."
        },
        {
         "t": "not hardly any",
         "why": "С hardly any not не нужен: there's *hardly any* time."
        }
       ]
      }
     ],
     "why": "-body — люди, -thing — вещи, -where — места; после not — any-, без not — no-; «почти нет» — hardly any.",
     "retry": {
      "names": [
       "Nina",
       "Leo"
      ],
      "scene": "Nina and Leo arrive at their hotel late at night.",
      "lines": [
       {
        "who": 0,
        "t": "The reception desk is empty. There's ___ here.",
        "opts": [
         {
          "t": "nobody",
          "ok": true,
          "why": "Глагол без not, о людях: *nobody* — никого."
         },
         {
          "t": "anybody",
          "why": "anybody — после not. Тут глагол без not: there's *nobody*."
         },
         {
          "t": "nothing",
          "why": "nothing — о вещах. Тут нет людей: *nobody*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's ring the bell. Maybe ___ will come.",
        "opts": [
         {
          "t": "somebody",
          "ok": true,
          "why": "Утверждение, человек: *somebody* — кто-то."
         },
         {
          "t": "anybody",
          "why": "В утверждении «кто-то» — some-: *somebody*."
         },
         {
          "t": "something",
          "why": "something — о вещах. Придёт человек: *somebody*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I'm so hungry. I've had ___ to eat since lunch.",
        "opts": [
         {
          "t": "nothing",
          "ok": true,
          "why": "Глагол без not (I've had) — значит no-: *nothing*."
         },
         {
          "t": "anything",
          "why": "anything — после not. Тут глагол без not: I've had *nothing*."
         },
         {
          "t": "nowhere",
          "why": "nowhere — о месте. Речь о еде: *nothing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And there are hardly ___ cafés open now.",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "hardly *any* — почти нет."
         },
         {
          "t": "no",
          "why": "После hardly — any: hardly *any* cafés."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, look! ___ is coming.",
        "opts": [
         {
          "t": "Somebody",
          "ok": true,
          "why": "Утверждение, человек: *Somebody* — кто-то."
         },
         {
          "t": "Anybody",
          "why": "В утверждении «кто-то» — some-: *Somebody*."
         },
         {
          "t": "Nowhere",
          "why": "nowhere — о месте. Идёт человек: *Somebody*."
         }
        ]
       }
      ],
      "why": "-body — люди, -thing — вещи, -where — места; после not — any-, без not — no-; «почти нет» — hardly any."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Люди, вещи или места?",
   "hint": "-body / -one — люди, -thing — вещи, -where — места.",
   "items": [
    {
     "cols": [
      "Люди",
      "Вещи",
      "Места"
     ],
     "why": "-body / -one — люди; -thing — вещи; -where — места.",
     "cards": [
      {
       "t": "somebody",
       "c": 0,
       "why": "-body — люди: кто-то."
      },
      {
       "t": "nothing",
       "c": 1,
       "why": "-thing — вещи: ничего."
      },
      {
       "t": "anywhere",
       "c": 2,
       "why": "-where — места: где-нибудь."
      },
      {
       "t": "no one",
       "c": 0,
       "why": "-one — люди: никто."
      },
      {
       "t": "something",
       "c": 1,
       "why": "-thing — вещи: что-то."
      },
      {
       "t": "nowhere",
       "c": 2,
       "why": "-where — места: нигде."
      }
     ],
     "retry": {
      "cols": [
       "Люди",
       "Вещи",
       "Места"
      ],
      "why": "-body / -one — люди; -thing — вещи; -where — места.",
      "cards": [
       {
        "t": "anyone",
        "c": 0,
        "why": "-one — люди: кто-нибудь."
       },
       {
        "t": "anything",
        "c": 1,
        "why": "-thing — вещи: что-нибудь."
       },
       {
        "t": "somewhere",
        "c": 2,
        "why": "-where — места: где-то."
       },
       {
        "t": "nobody",
        "c": 0,
        "why": "-body — люди: никто."
       },
       {
        "t": "nothing",
        "c": 1,
        "why": "-thing — вещи: ничего."
       },
       {
        "t": "anywhere",
        "c": 2,
        "why": "-where — места: где-нибудь."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "hint": "Перевод подскажет: люди, вещи или места. Глагол без not — no-; после not — any-.",
   "items": [
    {
     "q": "I'm bored. There's ___ to do here. (ничего)",
     "answers": [
      "nothing"
     ],
     "why": "Глагол без not (there's) — *nothing*.",
     "wrong": [
      {
       "a": [
        "anything"
       ],
       "why": "anything ставят после not. Тут глагол без not: there's *nothing*."
      },
      {
       "a": [
        "no thing"
       ],
       "why": "nothing пишется слитно."
      }
     ],
     "other": "«Ничего» без not — no- + -thing.",
     "retry": {
      "q": "The fridge is empty. There's ___ to eat. (ничего)",
      "answers": [
       "nothing"
      ],
      "why": "Глагол без not (there's) — *nothing*.",
      "wrong": [
       {
        "a": [
         "anything"
        ],
        "why": "anything ставят после not. Тут глагол без not: there's *nothing*."
       },
       {
        "a": [
         "no thing"
        ],
        "why": "nothing пишется слитно."
       }
      ],
      "other": "«Ничего» без not — no- + -thing."
     }
    },
    {
     "q": "I knocked on the door, but ___ answered. (никто)",
     "answers": [
      "nobody",
      "no one",
      "no-one"
     ],
     "why": "Глагол без not (answered) — *nobody* / *no one*.",
     "wrong": [
      {
       "a": [
        "anybody",
        "anyone"
       ],
       "why": "anybody ставят после not. Тут глагол без not: *nobody* answered."
      },
      {
       "a": [
        "noone"
       ],
       "why": "no one пишется в два слова (или nobody)."
      }
     ],
     "other": "«Никто» без not — nobody / no one.",
     "retry": {
      "q": "We waited for an hour, but ___ came. (никто)",
      "answers": [
       "nobody",
       "no one",
       "no-one"
      ],
      "why": "Глагол без not (came) — *nobody* / *no one*.",
      "wrong": [
       {
        "a": [
         "anybody",
         "anyone"
        ],
        "why": "anybody ставят после not. Тут глагол без not: *nobody* came."
       },
       {
        "a": [
         "noone"
        ],
        "why": "no one пишется в два слова (или nobody)."
       }
      ],
      "other": "«Никто» без not — nobody / no one."
     }
    },
    {
     "q": "I can't find my glasses ___. (нигде)",
     "answers": [
      "anywhere"
     ],
     "why": "В предложении есть not (can't) — *anywhere*.",
     "wrong": [
      {
       "a": [
        "nowhere"
       ],
       "why": "can't уже даёт «не». Два отрицания нельзя: *anywhere*."
      }
     ],
     "other": "После not — any- + -where.",
     "retry": {
      "q": "She doesn't want to go ___ tonight. (никуда)",
      "answers": [
       "anywhere"
      ],
      "why": "В предложении есть not (doesn't) — *anywhere*.",
      "wrong": [
       {
        "a": [
         "nowhere"
        ],
        "why": "doesn't уже даёт «не». Два отрицания нельзя: *anywhere*."
       }
      ],
      "other": "После not — any- + -where."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Одно отрицание на предложение: not + any- или no-. После hardly — any.",
   "items": [
    {
     "task": "Нажми на все слова с ошибкой.",
     "text": "I didn't see nobody on the beach this morning. There were hardly no people in the town either. I wanted to buy something, but the shops were closed. I couldn't find an open café anywhere!",
     "ok": [
      3,
      12
     ],
     "notes": {
      "22": "*something* — верно: утверждение, some-.",
      "34": "*anywhere* — верно: после not (couldn't) — any-."
     },
     "why": "Ошибки: didn't see nobody → didn't see *anybody*; hardly no → hardly *any*.",
     "retry": {
      "task": "Нажми на все слова с ошибкой.",
      "text": "We arrived at the campsite, but there wasn't nobody at reception. There was hardly no water in the showers. We didn't have anything to eat, so we went somewhere else.",
      "ok": [
       8,
       14
      ],
      "notes": {
       "22": "*anything* — верно: после not (didn't) — any-.",
       "28": "*somewhere* — верно: утверждение, some-."
      },
      "why": "Ошибки: wasn't nobody → wasn't *anybody*; hardly no → hardly *any*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Одно отрицание: not + any- или no-. hardly any — без not.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "There was nobody in the room.",
       "ok": true,
       "why": "Верно: no- и глагол без not.",
       "brief": "was nobody."
      },
      {
       "s": "I don't know nothing about it.",
       "ok": false,
       "why": "Два отрицания: I don't know *anything* / I know *nothing*.",
       "brief": "Да: don't know anything."
      },
      {
       "s": "Is there anything in the box?",
       "ok": true,
       "why": "Верно: в вопросе — any-.",
       "brief": "anything в вопросе."
      },
      {
       "s": "There's hardly any petrol left.",
       "ok": true,
       "why": "Верно: hardly any + глагол без not.",
       "brief": "hardly any."
      },
      {
       "s": "We haven't got hardly any money.",
       "ok": false,
       "why": "С hardly any not не нужен: We've got hardly any money.",
       "brief": "Да: без not."
      },
      {
       "s": "She lives somewhere near the station.",
       "ok": true,
       "why": "Верно: утверждение — some-.",
       "brief": "somewhere в «+»."
      }
     ],
     "why": "not + any- или no-; hardly any — без not.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "I saw nothing.",
        "ok": true,
        "why": "Верно: no- и глагол без not.",
        "brief": "saw nothing."
       },
       {
        "s": "He didn't say nothing.",
        "ok": false,
        "why": "Два отрицания: He didn't say *anything* / He said *nothing*.",
        "brief": "Да: didn't say anything."
       },
       {
        "s": "Have you got anything to drink?",
        "ok": true,
        "why": "Верно: в вопросе — any-.",
        "brief": "anything в вопросе."
       },
       {
        "s": "There are hardly no trains on Sunday.",
        "ok": false,
        "why": "После hardly — any: hardly *any* trains.",
        "brief": "Да: hardly any."
       },
       {
        "s": "We can't find the hotel anywhere.",
        "ok": true,
        "why": "Верно: после not — any-.",
        "brief": "can't … anywhere."
       },
       {
        "s": "No one came to the party.",
        "ok": true,
        "why": "Верно: no one и глагол без not.",
        "brief": "No one came."
       }
      ],
      "why": "not + any- или no-; после hardly — any."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Одно отрицание: not + any- или no-. После hardly — any. -body — люди, -thing — вещи, -where — места.",
   "items": [
    {
     "s": "I didn't buy nothing at the airport.",
     "bad": 3,
     "fix": [
      "anything"
     ],
     "why": "После didn't — any-: didn't buy *anything*.",
     "wrong": [
      {
       "a": [
        "something"
       ],
       "why": "После not — *anything*."
      }
     ],
     "retry": {
      "s": "She didn't tell nobody about the trip.",
      "bad": 3,
      "fix": [
       "anybody",
       "anyone"
      ],
      "why": "После didn't — any-: didn't tell *anybody*.",
      "wrong": [
       {
        "a": [
         "somebody",
         "someone"
        ],
        "why": "После not — *anybody*."
       }
      ]
     }
    },
    {
     "s": "There were hardly no seats on the train.",
     "bad": 3,
     "fix": [
      "any"
     ],
     "why": "После hardly — *any*: hardly any seats.",
     "wrong": [],
     "retry": {
      "s": "We had hardly no time to see the city.",
      "bad": 3,
      "fix": [
       "any"
      ],
      "why": "После hardly — *any*: hardly any time.",
      "wrong": []
     }
    },
    {
     "s": "Is there anybody to eat?",
     "bad": 2,
     "fix": [
      "anything"
     ],
     "why": "Еда — вещь: *anything* to eat.",
     "wrong": [
      {
       "a": [
        "anywhere"
       ],
       "why": "anywhere — о месте. Еда — вещь: *anything*."
      }
     ],
     "retry": {
      "s": "Let's go something quiet for dinner.",
      "bad": 2,
      "fix": [
       "somewhere"
      ],
      "why": "Куда пойти — место: *somewhere* quiet.",
      "wrong": [
       {
        "a": [
         "anywhere"
        ],
        "why": "В утверждении — some-: *somewhere*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "-body / -one — люди, -thing — вещи, -where — места. Одно отрицание на предложение.",
   "items": [
    {
     "q": "Три слова — о людях, одно — нет. Найди его.",
     "cards": [
      {
       "t": "somebody",
       "why": "О людях: кто-то."
      },
      {
       "t": "no one",
       "why": "О людях: никто."
      },
      {
       "t": "anything",
       "ok": true,
       "why": "Лишнее: -thing — о вещах (что-нибудь)."
      },
      {
       "t": "anybody",
       "why": "О людях: кто-нибудь."
      }
     ],
     "why": "-body / -one — люди; -thing — вещи.",
     "retry": {
      "q": "Три слова — о людях, одно — нет. Найди его.",
      "cards": [
       {
        "t": "nobody",
        "why": "О людях: никто."
       },
       {
        "t": "someone",
        "why": "О людях: кто-то."
       },
       {
        "t": "nowhere",
        "ok": true,
        "why": "Лишнее: -where — о местах (нигде)."
       },
       {
        "t": "anyone",
        "why": "О людях: кто-нибудь."
       }
      ],
      "why": "-body / -one — люди; -where — места."
     }
    },
    {
     "q": "Три предложения верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "I saw nobody.",
       "why": "Верно: no- без not."
      },
      {
       "t": "I didn't see anybody.",
       "why": "Верно: not + any-."
      },
      {
       "t": "I didn't see nobody.",
       "ok": true,
       "why": "Ошибка: два отрицания. Нужно didn't see *anybody*."
      },
      {
       "t": "There were hardly any people.",
       "why": "Верно: hardly any без not."
      }
     ],
     "why": "Одно отрицание: not + any- или no-.",
     "retry": {
      "q": "Три предложения верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "We found nothing.",
        "why": "Верно: no- без not."
       },
       {
        "t": "We didn't find anything.",
        "why": "Верно: not + any-."
       },
       {
        "t": "We didn't find nothing.",
        "ok": true,
        "why": "Ошибка: два отрицания. Нужно didn't find *anything*."
       },
       {
        "t": "There was hardly any food.",
        "why": "Верно: hardly any без not."
       }
      ],
      "why": "Одно отрицание: not + any- или no-."
     }
    }
   ]
  }
 ]
};
