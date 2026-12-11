/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-should-ought-to",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "should/shouldn't",
 "title": "ought to = should: совет и долг",
 "video": "10+/10+/Should ought to had better/Should ought to had better 20.11.mp4",
 "memo": {
  "rule": "{b:ought to} = {b:should}: «следует, стоит». Так дают *совет* и говорят о *долге* — как правильно, как *положено* поступать. Это мягче, чем must.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*Совет*\n(как лучше\nдля тебя)",
     "{b:should} + V\n{b:ought to} + V",
     "You {b:ought to} *wear* a helmet.\nТебе стоит надевать шлем."
    ],
    [
     "*Долг*\n(как правильно\nпоступать)",
     "{b:should} + V\n{b:ought to} + V",
     "We {b:ought to} *protect* wildlife.\nМы должны защищать дикую природу."
    ]
   ]
  },
  "tables": [
   {
    "title": "Смысл один — форма разная",
    "head": [
     "",
     "Форма",
     "Пример"
    ],
    "rows": [
     [
      "{b:should}",
      "should + V\n*без to*",
      "We {b:should} *help*.\nНам следует помочь."
     ],
     [
      "{b:ought}",
      "ought + {o:to} + V\n*с to*",
      "We {b:ought} {o:to} *help*.\nНам следует помочь."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You ought recycle more.",
    "good": "You ought to recycle more.",
    "why": "После ought всегда *to*."
   },
   {
    "bad": "She oughts to help.",
    "good": "She ought to help.",
    "why": "У ought нет -s."
   },
   {
    "bad": "We should to obey the rules.",
    "good": "We should obey the rules.",
    "why": "После should — без *to*."
   }
  ],
  "remember": "{b:should} — без to, {b:ought} — с to: should *go* = ought *to go*. Ни should, ни ought не меняются: he should, she ought to.",
  "note": "Долг — это не закон и не приказ, а то, как правильно поступать: помогать людям, беречь природу, соблюдать правила.",
  "examples": [
   {
    "en": "You ought to abide by the rules.",
    "ru": "Тебе следует соблюдать правила."
   },
   {
    "en": "Everyone should help to keep the city clean.",
    "ru": "Каждый должен помогать поддерживать чистоту в городе."
   },
   {
    "en": "We ought to look after our planet.",
    "ru": "Нам следует беречь нашу планету."
   },
   {
    "en": "You look tired. You ought to go to bed early.",
    "ru": "Ты выглядишь усталым. Тебе стоит лечь пораньше."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Совет или долг?",
   "say": "Это совет, как лучше для человека, или долг — как правильно поступать? Разложи по столбикам.",
   "hint": "Совет — помогает самому человеку (здоровье, учёба, удобство). Долг — так *правильно* поступать по отношению к людям, природе, правилам.",
   "items": [
    {
     "cols": [
      "Совет (как лучше для тебя)",
      "Долг (как правильно поступать)"
     ],
     "cards": [
      {
       "t": "You look ill. You ought to see a doctor.",
       "c": 0,
       "why": "Это совет: сходить к врачу полезно самому человеку."
      },
      {
       "t": "It's going to rain. You should take an umbrella.",
       "c": 0,
       "why": "Это совет: с зонтом не промокнёшь."
      },
      {
       "t": "You've got an exam tomorrow. You ought to go to bed early.",
       "c": 0,
       "why": "Это совет: выспаться полезно перед экзаменом."
      },
      {
       "t": "We ought to help people in need.",
       "c": 1,
       "why": "Это долг: помогать людям — правильно."
      },
      {
       "t": "Everyone should obey the law.",
       "c": 1,
       "why": "Это долг: соблюдать закон — правильно."
      },
      {
       "t": "Young people ought to respect older people.",
       "c": 1,
       "why": "Это долг: уважать старших — правильно."
      }
     ],
     "why": "Форма та же — should / ought to. Совет помогает самому человеку, долг — это как правильно поступать.",
     "retry": {
      "cols": [
       "Совет (как лучше для тебя)",
       "Долг (как правильно поступать)"
      ],
      "cards": [
       {
        "t": "Your tooth hurts. You should go to the dentist.",
        "c": 0,
        "why": "Это совет: стоматолог поможет самому человеку."
       },
       {
        "t": "It's cold outside. You ought to wear a coat.",
        "c": 0,
        "why": "Это совет: в пальто не замёрзнешь."
       },
       {
        "t": "You're always tired. You should drink more water.",
        "c": 0,
        "why": "Это совет: пить больше воды полезно самому человеку."
       },
       {
        "t": "We ought to look after the planet.",
        "c": 1,
        "why": "Это долг: беречь планету — правильно."
       },
       {
        "t": "Everyone should tell the truth.",
        "c": 1,
        "why": "Это долг: говорить правду — правильно."
       },
       {
        "t": "Tourists ought to respect local traditions.",
        "c": 1,
        "why": "Это долг: уважать местные традиции — правильно."
       }
      ],
      "why": "Форма та же — should / ought to. Совет помогает самому человеку, долг — это как правильно поступать."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "*should* + V — без to. *ought to* + V — с to. Ни should, ни ought не меняются: без -s.",
   "items": [
    {
     "q": "You look tired. You ___ go to bed early.",
     "opts": [
      {
       "t": "ought to",
       "ok": true,
       "why": "ought + *to* + V: ought to go."
      },
      {
       "t": "ought",
       "why": "После ought всегда *to*: ought to go."
      },
      {
       "t": "oughts to",
       "why": "У ought нет -s: you ought to."
      }
     ],
     "retry": {
      "q": "Your bike is old and dangerous. You ___ get a new one.",
      "opts": [
       {
        "t": "ought to",
        "ok": true,
        "why": "ought + *to* + V: ought to get."
       },
       {
        "t": "ought",
        "why": "После ought всегда *to*: ought to get."
       },
       {
        "t": "oughts to",
        "why": "У ought нет -s: you ought to."
       }
      ]
     }
    },
    {
     "q": "Litter is a big problem. Everyone ___ keep the streets clean.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "should + V без to: should keep."
      },
      {
       "t": "should to",
       "why": "После should — без to: should *keep*."
      },
      {
       "t": "shoulds",
       "why": "У should нет -s, даже с everyone: should keep."
      }
     ],
     "retry": {
      "q": "Our planet is in danger. We all ___ protect it.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "should + V без to: should protect."
       },
       {
        "t": "should to",
        "why": "После should — без to: should *protect*."
       },
       {
        "t": "ought",
        "why": "После ought нужен *to*: ought to protect. А should — без to."
       }
      ]
     }
    },
    {
     "q": "Tom's grandparents are getting old. He ___ help them more.",
     "opts": [
      {
       "t": "ought to",
       "ok": true,
       "why": "Долг: «ему следует помогать» — ought *to* + V."
      },
      {
       "t": "should to",
       "why": "После should — без to. Можно should help или ought to help."
      },
      {
       "t": "ought",
       "why": "После ought всегда *to*: ought to help."
      }
     ],
     "retry": {
      "q": "Sue broke the vase. She ___ tell her mum the truth.",
      "opts": [
       {
        "t": "ought to",
        "ok": true,
        "why": "Долг: «ей следует сказать правду» — ought *to* + V."
       },
       {
        "t": "should to",
        "why": "После should — без to. Можно should tell или ought to tell."
       },
       {
        "t": "oughts to",
        "why": "У ought нет -s, даже с she: ought to tell."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши ought to и глагол из скобок. Should + глагол тоже засчитаем — смысл тот же.",
   "hint": "ought + *to* + глагол как в словаре. Should — без to. Без -s.",
   "items": [
    {
     "q": "Everyone ___ (obey) the rules of the road.",
     "answers": [
      "ought to obey",
      "should obey"
     ],
     "why": "Долг: ought to obey — «следует соблюдать».",
     "wrong": [
      {
       "a": [
        "ought obey"
       ],
       "why": "После ought нужен *to*: ought to obey."
      },
      {
       "a": [
        "ought to obeys",
        "should obeys"
       ],
       "why": "После ought to / should — глагол как в словаре, без -s: obey."
      },
      {
       "a": [
        "oughts to obey",
        "shoulds obey"
       ],
       "why": "У ought и should нет -s."
      },
      {
       "a": [
        "should to obey"
       ],
       "why": "После should — без to: should obey. А с to — ought to obey."
      }
     ],
     "other": "Нужно ought to obey (или should obey).",
     "retry": {
      "q": "You ___ (wear) a helmet when you ride a bike.",
      "answers": [
       "ought to wear",
       "should wear"
      ],
      "why": "Совет: ought to wear — «стоит надевать».",
      "wrong": [
       {
        "a": [
         "ought wear"
        ],
        "why": "После ought нужен *to*: ought to wear."
       },
       {
        "a": [
         "ought to wears",
         "should wears"
        ],
        "why": "После ought to / should — глагол как в словаре, без -s: wear."
       },
       {
        "a": [
         "oughts to wear",
         "shoulds wear"
        ],
        "why": "У ought и should нет -s."
       },
       {
        "a": [
         "should to wear"
        ],
        "why": "После should — без to: should wear. А с to — ought to wear."
       }
      ],
      "other": "Нужно ought to wear (или should wear)."
     }
    },
    {
     "q": "We ___ (save) energy at home.",
     "answers": [
      "ought to save",
      "should save"
     ],
     "why": "Долг: ought to save — «следует экономить».",
     "wrong": [
      {
       "a": [
        "ought save"
       ],
       "why": "После ought нужен *to*: ought to save."
      },
      {
       "a": [
        "ought to saves",
        "should saves"
       ],
       "why": "После ought to / should — глагол как в словаре, без -s: save."
      },
      {
       "a": [
        "oughts to save",
        "shoulds save"
       ],
       "why": "У ought и should нет -s."
      },
      {
       "a": [
        "should to save"
       ],
       "why": "После should — без to: should save. А с to — ought to save."
      }
     ],
     "other": "Нужно ought to save (или should save).",
     "retry": {
      "q": "People ___ (help) animals in danger.",
      "answers": [
       "ought to help",
       "should help"
      ],
      "why": "Долг: ought to help — «следует помогать».",
      "wrong": [
       {
        "a": [
         "ought help"
        ],
        "why": "После ought нужен *to*: ought to help."
       },
       {
        "a": [
         "ought to helps",
         "should helps"
        ],
        "why": "После ought to / should — глагол как в словаре, без -s: help."
       },
       {
        "a": [
         "oughts to help",
         "shoulds help"
        ],
        "why": "У ought и should нет -s."
       },
       {
        "a": [
         "should to help"
        ],
        "why": "После should — без to: should help. А с to — ought to help."
       }
      ],
      "other": "Нужно ought to help (или should help)."
     }
    },
    {
     "q": "Tourists ___ (take) their rubbish home with them.",
     "answers": [
      "ought to take",
      "should take"
     ],
     "why": "Долг: ought to take — «следует забирать».",
     "wrong": [
      {
       "a": [
        "ought take"
       ],
       "why": "После ought нужен *to*: ought to take."
      },
      {
       "a": [
        "ought to takes",
        "should takes"
       ],
       "why": "После ought to / should — глагол как в словаре, без -s: take."
      },
      {
       "a": [
        "oughts to take",
        "shoulds take"
       ],
       "why": "У ought и should нет -s."
      },
      {
       "a": [
        "should to take"
       ],
       "why": "После should — без to: should take. А с to — ought to take."
      }
     ],
     "other": "Нужно ought to take (или should take).",
     "retry": {
      "q": "Factories ___ (protect) the rivers near them.",
      "answers": [
       "ought to protect",
       "should protect"
      ],
      "why": "Долг: ought to protect — «следует защищать».",
      "wrong": [
       {
        "a": [
         "ought protect"
        ],
        "why": "После ought нужен *to*: ought to protect."
       },
       {
        "a": [
         "ought to protects",
         "should protects"
        ],
        "why": "После ought to / should — глагол как в словаре, без -s: protect."
       },
       {
        "a": [
         "oughts to protect",
         "shoulds protect"
        ],
        "why": "У ought и should нет -s."
       },
       {
        "a": [
         "should to protect"
        ],
        "why": "После should — без to: should protect. А с to — ought to protect."
       }
      ],
      "other": "Нужно ought to protect (или should protect)."
     }
    },
    {
     "q": "Ben broke his sister's phone. He ___ (apologise) to her.",
     "answers": [
      "ought to apologise",
      "should apologise"
     ],
     "why": "Долг: ought to apologise — «ему следует извиниться».",
     "wrong": [
      {
       "a": [
        "ought apologise"
       ],
       "why": "После ought нужен *to*: ought to apologise."
      },
      {
       "a": [
        "ought to apologises",
        "should apologises"
       ],
       "why": "После ought to / should — глагол как в словаре, без -s: apologise."
      },
      {
       "a": [
        "oughts to apologise",
        "shoulds apologise"
       ],
       "why": "У ought и should нет -s."
      },
      {
       "a": [
        "should to apologise"
       ],
       "why": "После should — без to: should apologise. А с to — ought to apologise."
      }
     ],
     "other": "Нужно ought to apologise (или should apologise).",
     "retry": {
      "q": "Our neighbours helped us a lot. We ___ (thank) them.",
      "answers": [
       "ought to thank",
       "should thank"
      ],
      "why": "Долг: ought to thank — «нам следует поблагодарить».",
      "wrong": [
       {
        "a": [
         "ought thank"
        ],
        "why": "После ought нужен *to*: ought to thank."
       },
       {
        "a": [
         "ought to thanks",
         "should thanks"
        ],
        "why": "После ought to / should — глагол как в словаре, без -s: thank."
       },
       {
        "a": [
         "oughts to thank",
         "shoulds thank"
        ],
        "why": "У ought и should нет -s."
       },
       {
        "a": [
         "should to thank"
        ],
        "why": "После should — без to: should thank. А с to — ought to thank."
       }
      ],
      "other": "Нужно ought to thank (или should thank)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что думает герой?",
   "say": "Прочитай и реши, верно ли каждое утверждение.",
   "hint": "*should / ought to* — как правильно или как лучше. Это не значит, что так и сделали. И это не закон, а мнение говорящего.",
   "items": [
    {
     "q": "*Mr Green:* «Everyone ought to recycle, but my neighbours throw everything into one bin. They should know better!» Верно ли это?",
     "rows": [
      {
       "s": "Mr Green thinks recycling is the right thing to do.",
       "ok": true,
       "why": "Everyone *ought to* recycle — по его мнению, сортировать мусор правильно.",
       "brief": "ought to — так правильно."
      },
      {
       "s": "His neighbours sort their rubbish.",
       "ok": false,
       "why": "Соседи бросают всё в один бак — то есть не сортируют. Ought to — о том, как *следует*, а не как есть.",
       "brief": "Не сортируют: всё в один бак."
      },
      {
       "s": "Mr Green is talking about a law.",
       "ok": false,
       "why": "ought to — о долге, «как правильно», а не о законе.",
       "brief": "Это долг, а не закон."
      },
      {
       "s": "Mr Green isn't happy with his neighbours.",
       "ok": true,
       "why": "They *should* know better! — «им следовало бы понимать». Он ими недоволен.",
       "brief": "Да, он недоволен."
      }
     ],
     "why": "should / ought to — как правильно поступать. Это не закон и не значит, что так поступают.",
     "retry": {
      "q": "*Grandma:* «Young people ought to give their seats to older people on the bus. Yesterday a boy gave me his seat. He was very polite!» Верно ли это?",
      "rows": [
       {
        "s": "Grandma thinks it's right to give your seat to older people.",
        "ok": true,
        "why": "Young people *ought to* give their seats… — по её мнению, так правильно.",
        "brief": "ought to — так правильно."
       },
       {
        "s": "Grandma had to stand on the bus yesterday.",
        "ok": false,
        "why": "Мальчик уступил ей место — значит, она сидела.",
        "brief": "Ей уступили место."
       },
       {
        "s": "The boy did the right thing.",
        "ok": true,
        "why": "Он поступил так, как *следует*: уступил место. Бабушка его хвалит.",
        "brief": "Да, он поступил правильно."
       },
       {
        "s": "Grandma is talking about a law.",
        "ok": false,
        "why": "ought to — о долге, «как правильно», а не о законе.",
        "brief": "Это долг, а не закон."
       }
      ],
      "why": "should / ought to — как правильно поступать. Это не закон."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение, как сказано в задании. Смысл должен остаться тем же.",
   "hint": "should + V = ought *to* + V. Глагол — как в словаре.",
   "items": [
    {
     "src": "You should turn off your phone in the cinema.",
     "task": "Скажи то же с ought: You …",
     "answers": [
      "You ought to turn off your phone in the cinema.",
      "You ought to turn your phone off in the cinema."
     ],
     "why": "should = *ought to*: You ought to turn off…",
     "wrong": [
      {
       "a": [
        "You ought turn off your phone in the cinema.",
        "You ought turn your phone off in the cinema."
       ],
       "why": "После ought нужен *to*: ought to turn off."
      },
      {
       "a": [
        "You ought to should turn off your phone in the cinema."
       ],
       "why": "should убираем: ought to уже значит то же самое."
      }
     ],
     "other": "Нужно: You ought to turn off your phone in the cinema.",
     "retry": {
      "src": "We should plant more trees in our town.",
      "task": "Скажи то же с ought: We …",
      "answers": [
       "We ought to plant more trees in our town."
      ],
      "why": "should = *ought to*: We ought to plant…",
      "wrong": [
       {
        "a": [
         "We ought plant more trees in our town."
        ],
        "why": "После ought нужен *to*: ought to plant."
       },
       {
        "a": [
         "We oughts to plant more trees in our town."
        ],
        "why": "У ought нет -s: we ought to."
       }
      ],
      "other": "Нужно: We ought to plant more trees in our town."
     }
    },
    {
     "src": "Mark ought to help his mum with the housework.",
     "task": "Скажи то же с should: Mark …",
     "answers": [
      "Mark should help his mum with the housework."
     ],
     "why": "ought to = *should*, без to: Mark should help…",
     "wrong": [
      {
       "a": [
        "Mark should to help his mum with the housework."
       ],
       "why": "После should — без to: should *help*."
      },
      {
       "a": [
        "Mark shoulds help his mum with the housework."
       ],
       "why": "У should нет -s, даже с he: Mark should."
      },
      {
       "a": [
        "Mark should helps his mum with the housework."
       ],
       "why": "После should — глагол без -s: should *help*."
      }
     ],
     "other": "Нужно: Mark should help his mum with the housework.",
     "retry": {
      "src": "Kate ought to visit her grandmother more often.",
      "task": "Скажи то же с should: Kate …",
      "answers": [
       "Kate should visit her grandmother more often."
      ],
      "why": "ought to = *should*, без to: Kate should visit…",
      "wrong": [
       {
        "a": [
         "Kate should to visit her grandmother more often."
        ],
        "why": "После should — без to: should *visit*."
       },
       {
        "a": [
         "Kate shoulds visit her grandmother more often."
        ],
        "why": "У should нет -s, даже с she: Kate should."
       },
       {
        "a": [
         "Kate should visits her grandmother more often."
        ],
        "why": "После should — глагол без -s: should *visit*."
       }
      ],
      "other": "Нужно: Kate should visit her grandmother more often."
     }
    },
    {
     "src": "It's right to tell the truth.",
     "task": "Скажи о долге: People …",
     "answers": [
      "People ought to tell the truth.",
      "People should tell the truth."
     ],
     "why": "Долг: People *ought to* (или *should*) tell the truth.",
     "wrong": [
      {
       "a": [
        "People ought tell the truth."
       ],
       "why": "После ought нужен *to*: ought to tell."
      },
      {
       "a": [
        "People should to tell the truth."
       ],
       "why": "После should — без to: should *tell*."
      }
     ],
     "other": "Нужно: People ought to tell the truth.",
     "retry": {
      "src": "It's right to keep your promises.",
      "task": "Скажи о долге: People …",
      "answers": [
       "People ought to keep their promises.",
       "People should keep their promises."
      ],
      "why": "Долг: People *ought to* (или *should*) keep their promises.",
      "wrong": [
       {
        "a": [
         "People ought keep their promises."
        ],
        "why": "После ought нужен *to*: ought to keep."
       },
       {
        "a": [
         "People should to keep their promises."
        ],
        "why": "После should — без to: should *keep*."
       },
       {
        "a": [
         "People ought to keep your promises.",
         "People should keep your promises."
        ],
        "why": "People — они, значит, обещания *их*: their promises."
       }
      ],
      "other": "Нужно: People ought to keep their promises."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Почему дедушка собирает мусор?",
   "hint": "ought + *to* + V; should + V без to. Подумай и о смысле: стоит или не стоит?",
   "items": [
    {
     "names": [
      "Daisy",
      "Grandpa"
     ],
     "scene": "Дейзи гуляет с дедушкой в парке. Дедушка поднимает чужой мусор.",
     "lines": [
      {
       "who": 0,
       "t": "Grandpa, why do you always pick up litter in the park?"
      },
      {
       "who": 1,
       "t": "Because everyone ___ look after the place where they live.",
       "opts": [
        {
         "t": "ought to",
         "ok": true,
         "why": "Долг: «каждый должен беречь» — ought *to* + V."
        },
        {
         "t": "ought",
         "why": "После ought всегда *to*: ought to look after."
        },
        {
         "t": "oughts to",
         "why": "У ought нет -s, даже с everyone: ought to."
        }
       ]
      },
      {
       "who": 0,
       "t": "But it isn't your rubbish!"
      },
      {
       "who": 1,
       "t": "That doesn't matter. We ___ think only about ourselves.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "«Не следует думать только о себе» — *shouldn't* + V."
        },
        {
         "t": "should",
         "why": "*should* — «следует». А дедушка говорит, что так *не* следует: shouldn't."
        },
        {
         "t": "shouldn't to",
         "why": "После shouldn't — без to: shouldn't *think*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You're right. Maybe I ___ help you next time.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "«Мне стоит помочь» — should + V без to."
        },
        {
         "t": "should to",
         "why": "После should — без to: should *help*."
        },
        {
         "t": "ought",
         "why": "После ought нужен *to*: ought to help. Или should help."
        }
       ]
      }
     ],
     "why": "should + V, ought to + V — «следует»: совет и долг.",
     "retry": {
      "names": [
       "Max",
       "Mum"
      ],
      "scene": "Мама просит Макса помочь пожилой соседке, а он не хочет.",
      "lines": [
       {
        "who": 1,
        "t": "Max, Mrs Brown can't carry her shopping. You ___ help her.",
        "opts": [
         {
          "t": "ought to",
          "ok": true,
          "why": "Долг: «тебе следует помочь» — ought *to* + V."
         },
         {
          "t": "ought",
          "why": "После ought всегда *to*: ought to help."
         },
         {
          "t": "should to",
          "why": "После should — без to. Можно should help или ought to help."
         }
        ]
       },
       {
        "who": 0,
        "t": "But I'm playing a computer game!"
       },
       {
        "who": 1,
        "t": "Max! We ___ always help our neighbours.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Долг: «мы должны помогать соседям» — should + V."
         },
         {
          "t": "shoulds",
          "why": "У should нет -s: we should."
         },
         {
          "t": "should to",
          "why": "После should — без to: should *help*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK, OK. Sorry, Mum. I ___ be so lazy.",
        "opts": [
         {
          "t": "shouldn't",
          "ok": true,
          "why": "«Мне не следует лениться» — *shouldn't* + V."
         },
         {
          "t": "should",
          "why": "*should* — «следует». А Макс понимает, что лениться *не* следует: shouldn't."
         },
         {
          "t": "shouldn't to",
          "why": "После shouldn't — без to: shouldn't *be*."
         }
        ]
       }
      ],
      "why": "should + V, ought to + V — «следует»: совет и долг."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "should + V — без to; ought + *to* + V. У обоих нет -s.",
   "items": [
    {
     "q": "Четыре предложения составлены правильно. В одном ошибка. Найди его.",
     "cards": [
      {
       "t": "You ought to recycle.",
       "why": "Подходит: ought to + recycle — верно."
      },
      {
       "t": "We should help animals.",
       "why": "Подходит: should + help — верно."
      },
      {
       "t": "She ought to obey the rules.",
       "why": "Подходит: ought to, без -s — верно."
      },
      {
       "t": "He ought respect his teachers.",
       "ok": true,
       "why": "Лишнее — здесь ошибка: после ought нужен *to*. Правильно: He ought to respect his teachers."
      },
      {
       "t": "They should save water.",
       "why": "Подходит: should + save — верно."
      }
     ],
     "why": "should + V без to; ought + to + V.",
     "retry": {
      "q": "Четыре предложения составлены правильно. В одном ошибка. Найди его.",
      "cards": [
       {
        "t": "Kids should help at home.",
        "why": "Подходит: should + help — верно."
       },
       {
        "t": "You ought to be polite.",
        "why": "Подходит: ought to + be — верно."
       },
       {
        "t": "We should to protect forests.",
        "ok": true,
        "why": "Лишнее — здесь ошибка: после should *to* не ставят. Правильно: We should protect forests."
       },
       {
        "t": "He ought to tell the truth.",
        "why": "Подходит: ought to, без -s — верно."
       },
       {
        "t": "Everyone should be kind.",
        "why": "Подходит: should + be — верно."
       }
      ],
      "why": "should + V без to; ought + to + V."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что следует делать?",
   "hint": "Ищи глагол сразу после *should* и после *ought to*. Глаголы после want to, need to не считаются.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после should или ought to.",
     "text": "Our eco club has a simple message. Everyone ought to care about the planet. We should save water and energy. People ought to use their cars less. We all want to help!",
     "ok": [
      10,
      16,
      23
     ],
     "notes": {
      "10": "care — после ought to: «следует заботиться».",
      "16": "save — после should: «следует экономить».",
      "23": "use — после ought to: «следует меньше ездить».",
      "29": "want — обычный глагол «хотеть», не should и не ought to.",
      "31": "help стоит после want to, а не после should / ought to."
     },
     "why": "После *should* и *ought to* — глагол как в словаре: care, save, use.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после should или ought to.",
      "text": "Grandma always gives me advice. I ought to read more books. I should spend less time online. Children ought to respect older people. I need to think about it!",
      "ok": [
       8,
       13,
       20
      ],
      "notes": {
       "8": "read — после ought to: «следует читать».",
       "13": "spend — после should: «следует проводить».",
       "20": "respect — после ought to: «следует уважать».",
       "24": "need — это не should и не ought to.",
       "26": "think стоит после need to, а не после should / ought to."
      },
      "why": "После *should* и *ought to* — глагол как в словаре: read, spend, respect."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное (можно два слова).",
   "hint": "После ought — *to*. У ought и should нет -s. После should / ought to — глагол без -s.",
   "items": [
    {
     "s": "You ought recycle your old clothes.",
     "bad": 2,
     "fix": [
      "to recycle"
     ],
     "why": "После ought нужен *to*: ought to recycle.",
     "wrong": [
      {
       "a": [
        "recycling",
        "recycles"
       ],
       "why": "После ought — *to* + глагол как в словаре: ought to recycle."
      }
     ],
     "pick": {
      "1": "ought — верно, но после него нужен to.",
      "5": "clothes — верно."
     },
     "retry": {
      "s": "Tourists ought respect local traditions.",
      "bad": 2,
      "fix": [
       "to respect"
      ],
      "why": "После ought нужен *to*: ought to respect.",
      "wrong": [
       {
        "a": [
         "respecting",
         "respects"
        ],
        "why": "После ought — *to* + глагол как в словаре: ought to respect."
       }
      ],
      "pick": {
       "1": "ought — верно, но после него нужен to.",
       "4": "traditions — верно."
      }
     }
    },
    {
     "s": "Everyone oughts to obey the rules.",
     "bad": 1,
     "fix": [
      "ought"
     ],
     "why": "У ought нет -s: everyone *ought* to.",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "После should to не ставят. Здесь нужно *ought*: everyone ought to obey."
      }
     ],
     "pick": {
      "2": "to — верно: ought *to*.",
      "3": "obey — верно: глагол как в словаре."
     },
     "retry": {
      "s": "My brother oughts to tidy his room.",
      "bad": 2,
      "fix": [
       "ought"
      ],
      "why": "У ought нет -s: my brother *ought* to.",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "После should to не ставят. Здесь нужно *ought*: my brother ought to tidy."
       }
      ],
      "pick": {
       "3": "to — верно: ought *to*.",
       "4": "tidy — верно: глагол как в словаре."
      }
     }
    },
    {
     "s": "We should protects endangered animals.",
     "bad": 2,
     "fix": [
      "protect"
     ],
     "why": "После should — глагол как в словаре: should *protect*.",
     "wrong": [
      {
       "a": [
        "to protect"
       ],
       "why": "После should — без to: should *protect*."
      }
     ],
     "pick": {
      "1": "should — верно: так говорят о долге.",
      "3": "endangered — верно: «исчезающие»."
     },
     "retry": {
      "s": "Everyone should helps their neighbours.",
      "bad": 2,
      "fix": [
       "help"
      ],
      "why": "После should — глагол как в словаре: should *help*.",
      "wrong": [
       {
        "a": [
         "to help"
        ],
        "why": "После should — без to: should *help*."
       }
      ],
      "pick": {
       "1": "should — верно: так говорят о долге.",
       "4": "neighbours — верно."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Как следует поступить?",
   "say": "Соедини ситуацию и подходящий совет.",
   "hint": "Подумай, что будет правильно или полезно в каждой ситуации.",
   "items": [
    {
     "pairs": [
      {
       "l": "Your neighbour is old and can't carry her shopping.",
       "r": "You ought to help her.",
       "why": "Соседке тяжело — *следует* помочь."
      },
      {
       "l": "You've got a bad cough.",
       "r": "You should see a doctor.",
       "why": "Сильный кашель — *стоит* сходить к врачу."
      },
      {
       "l": "You've found a wallet in the street.",
       "r": "You ought to take it to the police.",
       "why": "Нашёл кошелёк — *следует* отнести его в полицию."
      },
      {
       "l": "You've broken your friend's phone.",
       "r": "You should say sorry.",
       "why": "Сломал чужой телефон — *следует* извиниться."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "There's a lot of litter on the beach.",
        "r": "We ought to pick it up.",
        "why": "На пляже мусор — *следует* его собрать."
       },
       {
        "l": "Your little brother can't do his maths homework.",
        "r": "You should help him.",
        "why": "Брат не справляется — *стоит* ему помочь."
       },
       {
        "l": "You've got an exam tomorrow.",
        "r": "You ought to go to bed early.",
        "why": "Завтра экзамен — *стоит* лечь пораньше."
       },
       {
        "l": "Your bike lights don't work.",
        "r": "You should fix them before it gets dark.",
        "why": "Фары не работают — *стоит* починить их до темноты."
       }
      ]
     }
    }
   ]
  }
 ]
};
