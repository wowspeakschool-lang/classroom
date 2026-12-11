/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-modal-verbs-form",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "Modal verbs (overview)",
 "title": "Modal verbs: can save, must stop — без -s и без to",
 "video": "10+/10+/Rules must-mustnt/24.04 Webinar_10-12_Rules must-mustnt.mp4",
 "memo": {
  "rule": "Модальные глаголы (*can, could, may, might, must, should, will, would*) — особые: они *никогда не меняются*, а глагол после них стоит в начальной форме — *без to*.",
  "table": {
   "head": [
    "Правило",
    "Пример"
   ],
   "rows": [
    [
     "У модального\nнет -s\n(даже с he, she)",
     "She {b:can} {g:recycle} plastic.\nОна может сдавать пластик на переработку.\n(не {r:cans})"
    ],
    [
     "После него —\nбез to",
     "We {b:must} {g:save} water.\nМы должны беречь воду.\n(не must {r:to} save)"
    ],
    [
     "Глагол после него —\nбез -s,\n-ing, -ed",
     "He {b:should} {g:walk} to school.\nЕму следует ходить в школу пешком.\n(не should {r:walks})"
    ],
    [
     "Исключение:\n{p:ought to}",
     "We {p:ought to} {g:plant} trees.\nНам следует сажать деревья."
    ]
   ]
  },
  "tables": [
   {
    "title": "Модальные глаголы",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:can / could}",
      "Pollution {b:can} {g:harm} animals.\nЗагрязнение может вредить животным."
     ],
     [
      "{b:may / might}",
      "This species {b:might} {g:disappear}.\nЭтот вид может исчезнуть."
     ],
     [
      "{b:must}",
      "Factories {b:mustn't} {g:pollute} rivers.\nЗаводы не должны загрязнять реки."
     ],
     [
      "{b:should / will / would}",
      "You {b:should} {g:turn off} the lights.\nТебе следует выключать свет."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cans recycle old phones.",
    "good": "He can recycle old phones.",
    "why": "У модального нет -s."
   },
   {
    "bad": "We must to stop pollution.",
    "good": "We must stop pollution.",
    "why": "После модального to не ставят."
   },
   {
    "bad": "She should recycles paper.",
    "good": "She should recycle paper.",
    "why": "После модального — начальная форма, без -s."
   }
  ],
  "remember": "Модальный глагол + {g:глагол как в словаре}: без to, без -s, без -ing. Только {p:ought} — с to.",
  "note": "Обычные глаголы want, decide, try — с to: We want *to* help. Модальные — без: We can help.",
  "examples": [
   {
    "en": "Everyone should save energy.",
    "ru": "Всем следует экономить энергию."
   },
   {
    "en": "She can recycle almost everything.",
    "ru": "Она может сдать на переработку почти всё."
   },
   {
    "en": "Factories mustn't pollute the rivers.",
    "ru": "Заводы не должны загрязнять реки."
   },
   {
    "en": "We ought to plant more trees.",
    "ru": "Нам следует сажать больше деревьев."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "После can, could, may, might, must, should, will, would — глагол в начальной форме: без *to*, без -s, -ing, -ed. У самого модального тоже нет -s. Исключение — *ought to*.",
   "items": [
    {
     "q": "Everyone should ___ water.",
     "opts": [
      {
       "t": "save",
       "ok": true,
       "why": "После *should* — глагол в начальной форме, без to: *save*."
      },
      {
       "t": "to save",
       "why": "После *should* to не ставят: should *save*."
      },
      {
       "t": "saves",
       "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: should *save*."
      }
     ],
     "retry": {
      "q": "Our school can ___ more paper.",
      "opts": [
       {
        "t": "recycle",
        "ok": true,
        "why": "После *can* — глагол в начальной форме, без to: *recycle*."
       },
       {
        "t": "to recycle",
        "why": "После *can* to не ставят: can *recycle*."
       },
       {
        "t": "recycling",
        "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: can *recycle*."
       }
      ]
     }
    },
    {
     "q": "She ___ ride a bike to school.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "*can* не меняется: she *can*. После него — ride без to."
      },
      {
       "t": "cans",
       "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: she *can*."
      },
      {
       "t": "can to",
       "why": "После модального глагол идёт без to. Правильно: she *can* ride."
      }
     ],
     "retry": {
      "q": "He ___ turn off the lights when he leaves the room.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "*must* не меняется: he *must*. После него — turn без to."
       },
       {
        "t": "musts",
        "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: he *must*."
       },
       {
        "t": "must to",
        "why": "После модального глагол идёт без to. Правильно: he *must* turn off."
       }
      ]
     }
    },
    {
     "q": "Factories ___ the rivers.",
     "opts": [
      {
       "t": "mustn't pollute",
       "ok": true,
       "why": "После *mustn't* — начальная форма без to: *mustn't pollute*."
      },
      {
       "t": "mustn't to pollute",
       "why": "После модального глагол идёт без to. Правильно: *mustn't pollute*."
      },
      {
       "t": "mustn't polluting",
       "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *mustn't pollute*."
      }
     ],
     "retry": {
      "q": "We ___ litter in the park.",
      "opts": [
       {
        "t": "shouldn't drop",
        "ok": true,
        "why": "После *shouldn't* — начальная форма без to: *shouldn't drop*."
       },
       {
        "t": "shouldn't to drop",
        "why": "После модального глагол идёт без to. Правильно: *shouldn't drop*."
       },
       {
        "t": "shouldn't dropping",
        "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *shouldn't drop*."
       }
      ]
     }
    },
    {
     "q": "We ___ plant more trees.",
     "opts": [
      {
       "t": "ought to",
       "ok": true,
       "why": "*ought* — исключение: после него всегда *to*: ought to plant."
      },
      {
       "t": "ought",
       "why": "*ought* без to не употребляют — это исключение: *ought to* plant."
      },
      {
       "t": "oughts to",
       "why": "У модальных глаголов нет окончания -s даже с he / she / it. Да и с we -s не бывает. Правильно: *ought to*."
      }
     ],
     "retry": {
      "q": "People ___ use public transport more often.",
      "opts": [
       {
        "t": "ought to",
        "ok": true,
        "why": "*ought* — исключение: после него всегда *to*: ought to use."
       },
       {
        "t": "ought",
        "why": "*ought* без to не употребляют — это исключение: *ought to* use."
       },
       {
        "t": "oughts to",
        "why": "У модальных глаголов нет окончания -s даже с he / she / it. Да и с people -s не бывает. Правильно: *ought to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужен to или нет?",
   "say": "Разложи фразы: какое слово должно стоять в пропуске — to или ничего?",
   "hint": "После модальных (can, must, should, may, might, will…) to не нужен. Исключение — ought to. А обычные глаголы want, decide, try требуют to.",
   "items": [
    {
     "cols": [
      "Нужен to",
      "Без to"
     ],
     "why": "Модальные глаголы — без to (кроме ought to). Обычные глаголы want, decide, try — с to.",
     "cards": [
      {
       "t": "We must ___ recycle more.",
       "c": 1,
       "why": "must — модальный: *must recycle*, без to."
      },
      {
       "t": "We want ___ recycle more.",
       "c": 0,
       "why": "want — обычный глагол: *want to recycle*."
      },
      {
       "t": "You should ___ save energy.",
       "c": 1,
       "why": "should — модальный: *should save*, без to."
      },
      {
       "t": "You ought ___ save energy.",
       "c": 0,
       "why": "ought — исключение: *ought to save*."
      },
      {
       "t": "They can ___ help the animals.",
       "c": 1,
       "why": "can — модальный: *can help*, без to."
      },
      {
       "t": "They decided ___ help the animals.",
       "c": 0,
       "why": "decide — обычный глагол: *decided to help*."
      }
     ],
     "retry": {
      "cols": [
       "Нужен to",
       "Без to"
      ],
      "why": "Модальные глаголы — без to (кроме ought to). Обычные глаголы want, decide, try — с to.",
      "cards": [
       {
        "t": "Tom might ___ join the eco-club.",
        "c": 1,
        "why": "might — модальный: *might join*, без to."
       },
       {
        "t": "Tom wants ___ join the eco-club.",
        "c": 0,
        "why": "want — обычный глагол: *wants to join*."
       },
       {
        "t": "We ought ___ protect the forests.",
        "c": 0,
        "why": "ought — исключение: *ought to protect*."
       },
       {
        "t": "We will ___ protect the forests.",
        "c": 1,
        "why": "will — модальный: *will protect*, без to."
       },
       {
        "t": "Kate tries ___ walk to school.",
        "c": 0,
        "why": "try — обычный глагол: *tries to walk*."
       },
       {
        "t": "Kate could ___ walk to school.",
        "c": 1,
        "why": "could — модальный: *could walk*, без to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол из скобок в правильной форме.",
   "hint": "После can, could, may, might, must, should, will, would — глагол в начальной форме: без *to*, без -s, -ing, -ed. У самого модального тоже нет -s. Исключение — *ought to*.",
   "items": [
    {
     "q": "Dad says we should ___ (use) less plastic.",
     "answers": [
      "use"
     ],
     "why": "После *should* — начальная форма: *use*.",
     "wrong": [
      {
       "a": [
        "to use"
       ],
       "why": "После модального глагол идёт без to. Правильно: should *use*."
      },
      {
       "a": [
        "uses",
        "using",
        "used"
       ],
       "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: should *use*."
      }
     ],
     "other": "После модального — глагол в начальной форме: без to, без -s, -ing, -ed. У самого модального -s не бывает.",
     "retry": {
      "q": "My little brother can ___ (sort) the rubbish himself.",
      "answers": [
       "sort"
      ],
      "why": "После *can* — начальная форма: *sort*.",
      "wrong": [
       {
        "a": [
         "to sort"
        ],
        "why": "После модального глагол идёт без to. Правильно: can *sort*."
       },
       {
        "a": [
         "sorts",
         "sorting",
         "sorted"
        ],
        "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: can *sort*."
       }
      ],
      "other": "После модального — глагол в начальной форме: без to, без -s, -ing, -ed. У самого модального -s не бывает."
     }
    },
    {
     "q": "Everybody ___ (must / recycle) paper and glass.",
     "answers": [
      "must recycle"
     ],
     "why": "*must* не меняется, после него — начальная форма: *must recycle*.",
     "wrong": [
      {
       "a": [
        "musts recycle"
       ],
       "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *must recycle*."
      },
      {
       "a": [
        "must recycles",
        "must recycling"
       ],
       "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *must recycle*."
      },
      {
       "a": [
        "must to recycle"
       ],
       "why": "После модального глагол идёт без to. Правильно: *must recycle*."
      }
     ],
     "other": "После модального — глагол в начальной форме: без to, без -s, -ing, -ed. У самого модального -s не бывает.",
     "retry": {
      "q": "The council ___ (should / clean) the beach.",
      "answers": [
       "should clean"
      ],
      "why": "*should* не меняется, после него — начальная форма: *should clean*.",
      "wrong": [
       {
        "a": [
         "shoulds clean"
        ],
        "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *should clean*."
       },
       {
        "a": [
         "should cleans",
         "should cleaning"
        ],
        "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *should clean*."
       },
       {
        "a": [
         "should to clean"
        ],
        "why": "После модального глагол идёт без to. Правильно: *should clean*."
       }
      ],
      "other": "После модального — глагол в начальной форме: без to, без -s, -ing, -ed. У самого модального -s не бывает."
     }
    },
    {
     "q": "Our school ___ (may / open) an eco-club next year.",
     "answers": [
      "may open"
     ],
     "why": "*may* не меняется, после него — начальная форма: *may open*.",
     "wrong": [
      {
       "a": [
        "mays open"
       ],
       "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *may open*."
      },
      {
       "a": [
        "may opens",
        "may opening"
       ],
       "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *may open*."
      },
      {
       "a": [
        "may to open"
       ],
       "why": "После модального глагол идёт без to. Правильно: *may open*."
      }
     ],
     "other": "После модального — глагол в начальной форме: без to, без -s, -ing, -ed. У самого модального -s не бывает.",
     "retry": {
      "q": "This species ___ (might / disappear) soon.",
      "answers": [
       "might disappear"
      ],
      "why": "*might* не меняется, после него — начальная форма: *might disappear*.",
      "wrong": [
       {
        "a": [
         "mights disappear"
        ],
        "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *might disappear*."
       },
       {
        "a": [
         "might disappears",
         "might disappearing"
        ],
        "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *might disappear*."
       },
       {
        "a": [
         "might to disappear"
        ],
        "why": "После модального глагол идёт без to. Правильно: *might disappear*."
       }
      ],
      "other": "После модального — глагол в начальной форме: без to, без -s, -ing, -ed. У самого модального -s не бывает."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глагол после модального",
   "hint": "Найди can, must, should, mustn't, might, could, ought to — и нажми на глагол сразу после них.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят сразу после модальных глаголов.",
     "text": "Our planet is in danger, so we must act now. We should recycle more, and we can use less plastic. Factories mustn't pollute rivers, and people ought to plant more trees.",
     "ok": [
      8,
      12,
      17,
      22,
      28
     ],
     "notes": {
      "2": "is — обычный глагол, перед ним нет модального.",
      "7": "must — сам модальный глагол. Отметить нужно глагол после него: act.",
      "11": "should — сам модальный. Глагол после него — recycle.",
      "16": "can — сам модальный. Глагол после него — use.",
      "8": "act — после must, начальная форма.",
      "12": "recycle — после should, начальная форма.",
      "17": "use — после can, начальная форма.",
      "22": "pollute — после mustn't, начальная форма.",
      "28": "plant — после ought to, начальная форма."
     },
     "why": "После модального глагол всегда в начальной форме: must act, should recycle, can use, mustn't pollute, ought to plant.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят сразу после модальных глаголов.",
      "text": "Pandas might disappear one day. We must protect them. People could plant bamboo forests, and tourists shouldn't leave rubbish. Every school ought to teach children about wildlife.",
      "ok": [
       2,
       7,
       11,
       17,
       23
      ],
      "notes": {
       "1": "might — сам модальный. Глагол после него — disappear.",
       "6": "must — сам модальный. Глагол после него — protect.",
       "10": "could — сам модальный. Глагол после него — plant.",
       "2": "disappear — после might, начальная форма.",
       "7": "protect — после must, начальная форма.",
       "11": "plant — после could, начальная форма.",
       "17": "leave — после shouldn't, начальная форма.",
       "23": "teach — после ought to, начальная форма."
      },
      "why": "После модального глагол всегда в начальной форме: might disappear, must protect, could plant, shouldn't leave, ought to teach."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "После can, could, may, might, must, should, will, would — глагол в начальной форме: без *to*, без -s, -ing, -ed. У самого модального тоже нет -s. Исключение — *ought to*.",
   "items": [
    {
     "s": "Our town should builds a new recycling centre.",
     "bad": 3,
     "fix": [
      "build"
     ],
     "why": "После *should* — начальная форма: *build*.",
     "wrong": [
      {
       "a": [
        "building",
        "built",
        "to build"
       ],
       "why": "После should — начальная форма без to: *build*."
      }
     ],
     "pick": {
      "2": "should стоит правильно — ошибка в глаголе после него."
     },
     "retry": {
      "s": "The government must protects endangered animals.",
      "bad": 3,
      "fix": [
       "protect"
      ],
      "why": "После *must* — начальная форма: *protect*.",
      "wrong": [
       {
        "a": [
         "protecting",
         "protected",
         "to protect"
        ],
        "why": "После must — начальная форма без to: *protect*."
       }
      ],
      "pick": {
       "2": "must стоит правильно — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "This plant mights disappear soon.",
     "bad": 2,
     "fix": [
      "might"
     ],
     "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *might*.",
     "wrong": [
      {
       "a": [
        "might to"
       ],
       "why": "После модального глагол идёт без to."
      }
     ],
     "pick": {
      "3": "disappear стоит правильно — после might начальная форма."
     },
     "retry": {
      "s": "Pollution cans harm wildlife.",
      "bad": 1,
      "fix": [
       "can"
      ],
      "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *can*.",
      "wrong": [
       {
        "a": [
         "can to"
        ],
        "why": "После модального глагол идёт без to."
       }
      ],
      "pick": {
       "2": "harm стоит правильно — после can начальная форма."
      }
     }
    },
    {
     "s": "We must recycling more plastic.",
     "bad": 2,
     "fix": [
      "recycle"
     ],
     "why": "После *must* — начальная форма, без -ing: *recycle*.",
     "wrong": [
      {
       "a": [
        "recycles",
        "recycled",
        "to recycle"
       ],
       "why": "После must — начальная форма без to: *recycle*."
      }
     ],
     "pick": {
      "1": "must стоит правильно — ошибка в глаголе после него."
     },
     "retry": {
      "s": "You should switching off your computer at night.",
      "bad": 2,
      "fix": [
       "switch"
      ],
      "why": "После *should* — начальная форма, без -ing: *switch*.",
      "wrong": [
       {
        "a": [
         "switches",
         "switched",
         "to switch"
        ],
        "why": "После should — начальная форма без to: *switch*."
       }
      ],
      "pick": {
       "1": "should стоит правильно — ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Плакат для эко-клуба",
   "hint": "Модальный глагол не меняется, после него — начальная форма без to. Только ought — с to.",
   "items": [
    {
     "names": [
      "Ann",
      "Mike"
     ],
     "scene": "Энн и Майк готовят плакат об охране природы для школьной ярмарки.",
     "lines": [
      {
       "who": 0,
       "t": "Mike, our eco-club ___ a poster for the school fair.",
       "opts": [
        {
         "t": "must make",
         "ok": true,
         "why": "*must* + начальная форма: must make."
        },
        {
         "t": "must makes",
         "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *must make*."
        },
        {
         "t": "must to make",
         "why": "После модального глагол идёт без to. Правильно: *must make*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea! My sister ___ draw really well. She'll help us.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "*can* не меняется и с she: she can draw."
        },
        {
         "t": "cans",
         "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *can*."
        },
        {
         "t": "can to",
         "why": "После модального глагол идёт без to. Правильно: *can* draw."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great. And we ___ some facts about plastic in the ocean.",
       "opts": [
        {
         "t": "should add",
         "ok": true,
         "why": "*should* + начальная форма: should add."
        },
        {
         "t": "should adding",
         "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *should add*."
        },
        {
         "t": "should added",
         "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *should add*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And people ___ bring their own bags to the shops. Let's write that too.",
       "opts": [
        {
         "t": "ought to",
         "ok": true,
         "why": "*ought* — исключение: всегда с to: ought to bring."
        },
        {
         "t": "ought",
         "why": "*ought* без to не бывает: *ought to* bring."
        }
       ]
      },
      {
       "who": 0,
       "t": "Perfect. Let's start today!"
      }
     ],
     "why": "Модальные глаголы не меняются и не берут to (кроме ought to); глагол после них — в начальной форме.",
     "retry": {
      "names": [
       "Sam",
       "Lucy"
      ],
      "scene": "Сэм и Люси обсуждают, как их класс может помочь местному парку.",
      "lines": [
       {
        "who": 0,
        "t": "Lucy, our class ___ the park on Saturday.",
        "opts": [
         {
          "t": "could clean",
          "ok": true,
          "why": "*could* + начальная форма: could clean."
         },
         {
          "t": "could cleans",
          "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *could clean*."
         },
         {
          "t": "could to clean",
          "why": "После модального глагол идёт без to. Правильно: *could clean*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! Mr Green ___ bring some gloves and bags.",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "*may* не меняется и с he: Mr Green may bring."
         },
         {
          "t": "mays",
          "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *may*."
         },
         {
          "t": "may to",
          "why": "После модального глагол идёт без to. Правильно: *may* bring."
         }
        ]
       },
       {
        "who": 0,
        "t": "And we ___ the rubbish into bags for recycling.",
        "opts": [
         {
          "t": "should sort",
          "ok": true,
          "why": "*should* + начальная форма: should sort."
         },
         {
          "t": "should sorting",
          "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *should sort*."
         },
         {
          "t": "should sorted",
          "why": "После модального — начальная форма глагола, без -s, -ing, -ed. Правильно: *should sort*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Everyone ___ take their rubbish home. Let's put up a sign!",
        "opts": [
         {
          "t": "ought to",
          "ok": true,
          "why": "*ought* — исключение: всегда с to: ought to take."
         },
         {
          "t": "ought",
          "why": "*ought* без to не бывает: *ought to* take."
         }
        ]
       },
       {
        "who": 0,
        "t": "Brilliant. See you on Saturday!"
       }
      ],
      "why": "Модальные глаголы не меняются и не берут to (кроме ought to); глагол после них — в начальной форме."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь модальный глагол",
   "say": "Перепиши предложение с модальным глаголом из скобок. Сокращения (shouldn't) тоже засчитаем.",
   "hint": "После can, could, may, might, must, should, will, would — глагол в начальной форме: без *to*, без -s, -ing, -ed. У самого модального тоже нет -s. Исключение — *ought to*.",
   "items": [
    {
     "src": "She recycles old newspapers. (should)",
     "task": "Начни так: She should …",
     "answers": [
      "She should recycle old newspapers."
     ],
     "why": "should + начальная форма: *should recycle* (без -s).",
     "wrong": [
      {
       "a": [
        "She should recycles old newspapers."
       ],
       "why": "После should -s у глагола пропадает: *should recycle*."
      },
      {
       "a": [
        "She should to recycle old newspapers."
       ],
       "why": "После модального глагол идёт без to. *should recycle*."
      }
     ],
     "other": "Вставь модальный глагол из скобок. Глагол после него — в начальной форме.",
     "retry": {
      "src": "He walks to school. (could)",
      "task": "Начни так: He could …",
      "answers": [
       "He could walk to school."
      ],
      "why": "could + начальная форма: *could walk* (без -s).",
      "wrong": [
       {
        "a": [
         "He could walks to school."
        ],
        "why": "После could -s у глагола пропадает: *could walk*."
       },
       {
        "a": [
         "He could to walk to school."
        ],
        "why": "После модального глагол идёт без to. *could walk*."
       }
      ],
      "other": "Вставь модальный глагол из скобок. Глагол после него — в начальной форме."
     }
    },
    {
     "src": "We use too much plastic. (mustn't)",
     "task": "Начни так: We mustn't …",
     "answers": [
      "We mustn't use too much plastic.",
      "We must not use too much plastic."
     ],
     "why": "mustn't + начальная форма: *mustn't use*.",
     "wrong": [
      {
       "a": [
        "We mustn't to use too much plastic.",
        "We must not to use too much plastic."
       ],
       "why": "После модального глагол идёт без to. *mustn't use*."
      },
      {
       "a": [
        "We mustn't using too much plastic."
       ],
       "why": "После модального — начальная форма глагола, без -s, -ing, -ed. *mustn't use*."
      }
     ],
     "other": "Вставь модальный глагол из скобок. Глагол после него — в начальной форме.",
     "retry": {
      "src": "Tom wastes water. (shouldn't)",
      "task": "Начни так: Tom shouldn't …",
      "answers": [
       "Tom shouldn't waste water.",
       "Tom should not waste water."
      ],
      "why": "shouldn't + начальная форма: *shouldn't waste* (без -s).",
      "wrong": [
       {
        "a": [
         "Tom shouldn't wastes water.",
         "Tom should not wastes water."
        ],
        "why": "После shouldn't -s у глагола пропадает: *shouldn't waste*."
       },
       {
        "a": [
         "Tom shouldn't to waste water.",
         "Tom should not to waste water."
        ],
        "why": "После модального глагол идёт без to. *shouldn't waste*."
       }
      ],
      "other": "Вставь модальный глагол из скобок. Глагол после него — в начальной форме."
     }
    },
    {
     "src": "The government protects forests. (ought to)",
     "task": "Начни так: The government ought …",
     "answers": [
      "The government ought to protect forests.",
      "The government ought to protect the forests."
     ],
     "why": "ought to + начальная форма: *ought to protect* (без -s).",
     "wrong": [
      {
       "a": [
        "The government ought protect forests.",
        "The government ought protect the forests."
       ],
       "why": "*ought* — исключение, без to не бывает: *ought to protect*."
      },
      {
       "a": [
        "The government ought to protects forests.",
        "The government ought to protects the forests."
       ],
       "why": "После ought to -s у глагола пропадает: *ought to protect*."
      }
     ],
     "other": "Вставь модальный глагол из скобок. Глагол после него — в начальной форме.",
     "retry": {
      "src": "Our city plants more trees. (ought to)",
      "task": "Начни так: Our city ought …",
      "answers": [
       "Our city ought to plant more trees."
      ],
      "why": "ought to + начальная форма: *ought to plant* (без -s).",
      "wrong": [
       {
        "a": [
         "Our city ought plant more trees."
        ],
        "why": "*ought* — исключение, без to не бывает: *ought to plant*."
       },
       {
        "a": [
         "Our city ought to plants more trees."
        ],
        "why": "После ought to -s у глагола пропадает: *ought to plant*."
       }
      ],
      "other": "Вставь модальный глагол из скобок. Глагол после него — в начальной форме."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "После can, could, may, might, must, should, will, would — глагол в начальной форме: без *to*, без -s, -ing, -ed. У самого модального тоже нет -s. Исключение — *ought to*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Pandas may disappear from the wild.",
       "ok": true,
       "why": "may + начальная форма disappear — верно.",
       "brief": "may + disappear — верно."
      },
      {
       "s": "He cans recycle old phones.",
       "ok": false,
       "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *He can recycle*.",
       "brief": "У can нет -s."
      },
      {
       "s": "We ought to save water.",
       "ok": true,
       "why": "ought — исключение, с to: ought to save — верно.",
       "brief": "ought to + save — верно."
      },
      {
       "s": "You should to turn off the tap.",
       "ok": false,
       "why": "После модального глагол идёт без to. Правильно: *should turn off*.",
       "brief": "После should — без to."
      },
      {
       "s": "People must protect the oceans.",
       "ok": true,
       "why": "must + начальная форма protect — верно.",
       "brief": "must + protect — верно."
      }
     ],
     "why": "Модальные глаголы не меняются и не берут to (кроме ought to); глагол после них — в начальной форме.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Solar panels can produce clean energy.",
        "ok": true,
        "why": "can + начальная форма produce — верно.",
        "brief": "can + produce — верно."
       },
       {
        "s": "She musts sort her rubbish.",
        "ok": false,
        "why": "У модальных глаголов нет окончания -s даже с he / she / it. Правильно: *She must sort*.",
        "brief": "У must нет -s."
       },
       {
        "s": "We should plant more trees.",
        "ok": true,
        "why": "should + начальная форма plant — верно.",
        "brief": "should + plant — верно."
       },
       {
        "s": "The river might to flood again.",
        "ok": false,
        "why": "После модального глагол идёт без to. Правильно: *might flood*.",
        "brief": "После might — без to."
       },
       {
        "s": "Tourists ought to respect nature.",
        "ok": true,
        "why": "ought — исключение, с to: ought to respect — верно.",
        "brief": "ought to + respect — верно."
       }
      ],
      "why": "Модальные глаголы не меняются и не берут to (кроме ought to); глагол после них — в начальной форме."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После can, could, may, might, must, should, will, would — глагол в начальной форме: без *to*, без -s, -ing, -ed. У самого модального тоже нет -s. Исключение — *ought to*.",
   "items": [
    {
     "q": "В четырёх фразах форма правильная, в одной — ошибка. Найди её.",
     "cards": [
      {
       "t": "can swim",
       "why": "Подходит: can + начальная форма."
      },
      {
       "t": "must go",
       "why": "Подходит: must + начальная форма."
      },
      {
       "t": "should recycle",
       "why": "Подходит: should + начальная форма."
      },
      {
       "t": "might rains",
       "why": "Лишнее: после might — начальная форма без -s: *might rain*.",
       "ok": true
      },
      {
       "t": "ought to help",
       "why": "Подходит: ought — исключение, с to."
      }
     ],
     "why": "После модального глагол в начальной форме, без to (кроме ought to) и без -s.",
     "retry": {
      "q": "В четырёх фразах форма правильная, в одной — ошибка. Найди её.",
      "cards": [
       {
        "t": "may visit",
        "why": "Подходит: may + начальная форма."
       },
       {
        "t": "could save",
        "why": "Подходит: could + начальная форма."
       },
       {
        "t": "will protect",
        "why": "Подходит: will + начальная форма."
       },
       {
        "t": "must to stop",
        "why": "Лишнее: после must to не ставят: *must stop*.",
        "ok": true
       },
       {
        "t": "ought to plant",
        "why": "Подходит: ought — исключение, с to."
       }
      ],
      "why": "После модального глагол в начальной форме, без to (кроме ought to) и без -s."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "После can, could, may, might, must, should, will, would — глагол в начальной форме: без *to*, без -s, -ing, -ed. У самого модального тоже нет -s. Исключение — *ought to*.",
   "items": [
    {
     "ru": "Мы должны беречь воду.",
     "words": [
      "we",
      "must",
      "save",
      "water"
     ],
     "extra": [
      "to"
     ],
     "answer": "We must save water.",
     "why": "must + начальная форма: *must save*.",
     "extraWhy": {
      "to": "После модального глагол идёт без to. must save."
     },
     "other": "Модальный глагол, потом глагол в начальной форме. to — только после ought.",
     "retry": {
      "ru": "Им следует сдавать стекло на переработку.",
      "words": [
       "they",
       "should",
       "recycle",
       "glass"
      ],
      "extra": [
       "to"
      ],
      "answer": "They should recycle glass.",
      "why": "should + начальная форма: *should recycle*.",
      "extraWhy": {
       "to": "После модального глагол идёт без to. should recycle."
      },
      "other": "Модальный глагол, потом глагол в начальной форме. to — только после ought."
     }
    },
    {
     "ru": "Этот вид может исчезнуть.",
     "words": [
      "this",
      "species",
      "might",
      "disappear"
     ],
     "extra": [
      "disappears"
     ],
     "answer": "This species might disappear.",
     "why": "might + начальная форма: *might disappear*.",
     "extraWhy": {
      "disappears": "После модального — начальная форма глагола, без -s, -ing, -ed. might disappear."
     },
     "other": "Модальный глагол, потом глагол в начальной форме. to — только после ought.",
     "retry": {
      "ru": "Загрязнение может вредить животным.",
      "words": [
       "pollution",
       "can",
       "harm",
       "animals"
      ],
      "extra": [
       "cans"
      ],
      "answer": "Pollution can harm animals.",
      "why": "can + начальная форма: *can harm*.",
      "extraWhy": {
       "cans": "У модальных глаголов нет окончания -s даже с he / she / it."
      },
      "other": "Модальный глагол, потом глагол в начальной форме. to — только после ought."
     }
    },
    {
     "ru": "Тебе следует выключать свет.",
     "words": [
      "you",
      "ought",
      "to",
      "turn",
      "off",
      "the",
      "lights"
     ],
     "extra": [
      "turns"
     ],
     "answer": "You ought to turn off the lights.",
     "why": "ought to + начальная форма: *ought to turn off*.",
     "extraWhy": {
      "turns": "После модального — начальная форма глагола, без -s, -ing, -ed. ought to turn off."
     },
     "other": "Модальный глагол, потом глагол в начальной форме. to — только после ought.",
     "alt": [
      "You ought to turn the lights off."
     ],
     "retry": {
      "ru": "Нам следует защищать диких животных.",
      "words": [
       "we",
       "ought",
       "to",
       "protect",
       "wild",
       "animals"
      ],
      "extra": [
       "protecting"
      ],
      "answer": "We ought to protect wild animals.",
      "why": "ought to + начальная форма: *ought to protect*.",
      "extraWhy": {
       "protecting": "После модального — начальная форма глагола, без -s, -ing, -ed. ought to protect."
      },
      "other": "Модальный глагол, потом глагол в начальной форме. to — только после ought."
     }
    }
   ]
  }
 ]
};
