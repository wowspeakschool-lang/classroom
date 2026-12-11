/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-passive-two-objects",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Passive Voice",
 "title": "I was given… Who was it written by?",
 "memo": {
  "rule": "У глаголов {b:give, send, offer, show, tell, teach, lend, promise} два «кого-что»: *кому* и *что*. Поэтому пассив бывает двух видов — и чаще его начинают {g:с человека}.",
  "tables": [
   {
    "title": "Два дополнения — два пассива",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Актив",
      "They gave {b:the nurse} {o:a medal}.\nМедсестре вручили медаль."
     ],
     [
      "{g:Чаще}:\nс человека",
      "{b:The nurse} was given {o:a medal}.\nМедсестре вручили медаль."
     ],
     [
      "Реже:\nс предмета",
      "{o:A medal} was given {p:to} {b:the nurse}.\nМедаль вручили медсестре."
     ],
     [
      "me → *I*\nus → *we*",
      "They showed {b:us} the cave. → {b:We} were shown the cave.\nНам показали пещеру."
     ]
    ]
   },
   {
    "title": "Вопрос «кем?» — by в конце",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:Who}",
      "{p:Who} was the book written {p:by}?\nКем написана эта книга?"
     ],
     [
      "{p:Which}",
      "{p:Which} company was the bridge built {p:by}?\nКакая компания построила мост?"
     ],
     [
      "{r:Без by}",
      "{r:Who was the book written?} — так нельзя: «кем?» потерялось."
     ]
    ]
   },
   {
    "title": "Эти глаголы в пассиве не бывают",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "нет «кого? что?»:\nhappen, arrive, die, fall",
      "The accident {b:happened} at night.\nАвария случилась ночью."
     ],
     [
      "have, fit, suit,\nresemble, lack",
      "Kate {b:resembles} her mum.\nКейт похожа на маму."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Us were shown the way.",
    "good": "We were shown the way.",
    "why": "В начале предложения — *we*, а не us (me → I, him → he)."
   },
   {
    "bad": "The accident was happened at night.",
    "good": "The accident happened at night.",
    "why": "*happen* в пассиве не бывает."
   },
   {
    "bad": "Who was the book written?",
    "good": "Who was the book written by?",
    "why": "Спрашиваем «кем?» — *by* в конце обязателен."
   }
  ],
  "remember": "give, send, offer, show… → начинай пассив {g:с человека}: {b:I} was given… В вопросе «кем?» не теряй {p:by} в конце. happen, arrive, have, fit, suit, resemble — {r:без пассива}.",
  "note": "Если пассив начинается с предмета, перед человеком нужен *to*: A letter was sent *to* Tom.",
  "examples": [
   {
    "en": "Florence Nightingale was given an award for her work.",
    "ru": "Флоренс Найтингейл наградили за её работу."
   },
   {
    "en": "The injured climber was offered a helicopter ride.",
    "ru": "Раненому альпинисту предложили полёт на вертолёте."
   },
   {
    "en": "Who was The Adventures of Tom Sawyer written by?",
    "ru": "Кем написаны «Приключения Тома Сойера»?"
   },
   {
    "en": "The accident happened on a mountain road.",
    "ru": "Авария произошла на горной дороге."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кому помогли?",
   "hint": "me → I, us → we, him → he, her → she, them → they. I / he / she — was, we / they — were.",
   "items": [
    {
     "pairs": [
      {
       "l": "They offered me help.",
       "r": "I was offered help.",
       "why": "me → *I*: I was offered help."
      },
      {
       "l": "They offered us help.",
       "r": "We were offered help.",
       "why": "us → *we*, и с we — *were*."
      },
      {
       "l": "They offered him help.",
       "r": "He was offered help.",
       "why": "him → *he*: He was offered help."
      },
      {
       "l": "They offered her help.",
       "r": "She was offered help.",
       "why": "her → *she*: She was offered help."
      },
      {
       "l": "They offered them help.",
       "r": "They were offered help.",
       "why": "them → *they*, и с they — *were*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "They showed me the way out.",
        "r": "I was shown the way out.",
        "why": "me → *I*: I was shown the way out."
       },
       {
        "l": "They showed us the way out.",
        "r": "We were shown the way out.",
        "why": "us → *we*, и с we — *were*."
       },
       {
        "l": "They showed him the way out.",
        "r": "He was shown the way out.",
        "why": "him → *he*: He was shown the way out."
       },
       {
        "l": "They showed her the way out.",
        "r": "She was shown the way out.",
        "why": "her → *she*: She was shown the way out."
       },
       {
        "l": "They showed them the way out.",
        "r": "They were shown the way out.",
        "why": "them → *they*, и с they — *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как сказать в пассиве?",
   "hint": "Начни с человека: *кто* + was / were + V3 + *что*. Если начинаешь с предмета, перед человеком нужен to.",
   "items": [
    {
     "q": "They offered the injured climber a helicopter ride.",
     "opts": [
      {
       "t": "The injured climber was offered a helicopter ride.",
       "ok": true,
       "why": "Начали с человека: the climber *was offered* a ride — так чаще всего и говорят."
      },
      {
       "t": "A helicopter ride was offered the injured climber.",
       "why": "Если начинаешь с предмета, перед человеком нужен *to*: … was offered *to* the injured climber. Но чаще начинают с человека."
      },
      {
       "t": "The injured climber offered a helicopter ride.",
       "why": "Это актив: получилось, что *альпинист* сам предложил полёт. Нужен пассив: was offered."
      }
     ],
     "retry": {
      "q": "They sent the rescue team a map of the area.",
      "opts": [
       {
        "t": "The rescue team was sent a map of the area.",
        "ok": true,
        "why": "Начали с людей: the rescue team *was sent* a map."
       },
       {
        "t": "A map of the area was sent the rescue team.",
        "why": "С предмета — только с *to*: … was sent *to* the rescue team. Но чаще начинают с людей."
       },
       {
        "t": "The rescue team sent a map of the area.",
        "why": "Это актив: получилось, что спасатели *сами* отправили карту. Нужен пассив: was sent."
       }
      ]
     }
    },
    {
     "q": "Someone told us the news at the hospital.",
     "opts": [
      {
       "t": "We were told the news at the hospital.",
       "ok": true,
       "why": "us → *we*, с we — *were*: We were told the news."
      },
      {
       "t": "Us were told the news at the hospital.",
       "why": "В начале предложения — *we*, а не us."
      },
      {
       "t": "We was told the news at the hospital.",
       "why": "С *we* нужно *were*, а не was."
      }
     ],
     "retry": {
      "q": "The nurse gave me some painkillers.",
      "opts": [
       {
        "t": "I was given some painkillers.",
        "ok": true,
        "why": "me → *I*: I was given some painkillers."
       },
       {
        "t": "Me was given some painkillers.",
        "why": "В начале предложения — *I*, а не me."
       },
       {
        "t": "I was gave some painkillers.",
        "why": "После was нужна третья форма: *given*, а не gave."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши в пассиве",
   "hint": "Начни с человека. Время не меняется: gave → was / were given, will show → will be shown.",
   "items": [
    {
     "src": "The doctors gave Ann some medicine.",
     "task": "Перепиши в пассиве. Начни с Ann.",
     "answers": [
      "Ann was given some medicine.",
      "Ann was given some medicine by the doctors."
     ],
     "why": "Ann *was given* some medicine — кто дал (врачи), и так понятно.",
     "wrong": [
      {
       "a": [
        "Ann was gave some medicine."
       ],
       "why": "После was нужна третья форма: *given*, а не gave."
      },
      {
       "a": [
        "Ann gave some medicine."
       ],
       "why": "Это актив: получилось, что *Энн* дала лекарство. Нужно: Ann was given…"
      },
      {
       "a": [
        "Ann is given some medicine."
       ],
       "why": "В исходном предложении прошедшее время (gave) — значит, *was* given."
      }
     ],
     "other": "Ann was … some medicine.",
     "retry": {
      "src": "The teacher gave Max a first aid kit.",
      "task": "Перепиши в пассиве. Начни с Max.",
      "answers": [
       "Max was given a first aid kit.",
       "Max was given a first aid kit by the teacher."
      ],
      "why": "Max *was given* a first aid kit.",
      "wrong": [
       {
        "a": [
         "Max was gave a first aid kit."
        ],
        "why": "После was нужна третья форма: *given*, а не gave."
       },
       {
        "a": [
         "Max gave a first aid kit."
        ],
        "why": "Это актив: получилось, что *Макс* дал аптечку. Нужно: Max was given…"
       },
       {
        "a": [
         "Max is given a first aid kit."
        ],
        "why": "В исходном предложении прошедшее время (gave) — значит, *was* given."
       }
      ],
      "other": "Max was … a first aid kit."
     }
    },
    {
     "src": "The guide will show the visitors the cave.",
     "task": "Перепиши в пассиве. Начни с The visitors.",
     "answers": [
      "The visitors will be shown the cave.",
      "The visitors will be shown the cave by the guide."
     ],
     "why": "Будущее: *will be* + V3 — The visitors will be shown the cave.",
     "wrong": [
      {
       "a": [
        "The visitors will show the cave."
       ],
       "why": "Это актив: получилось, что *посетители* покажут пещеру. Нужно: will be shown."
      },
      {
       "a": [
        "The visitors will be showed the cave."
       ],
       "why": "Третья форма от show — *shown*."
      },
      {
       "a": [
        "The visitors were shown the cave."
       ],
       "why": "В исходном предложении будущее (will show) — значит, *will be* shown."
      }
     ],
     "other": "The visitors will be … the cave.",
     "retry": {
      "src": "The coach will teach the children first aid.",
      "task": "Перепиши в пассиве. Начни с The children.",
      "answers": [
       "The children will be taught first aid.",
       "The children will be taught first aid by the coach."
      ],
      "why": "Будущее: *will be* + V3 — The children will be taught first aid.",
      "wrong": [
       {
        "a": [
         "The children will teach first aid."
        ],
        "why": "Это актив: получилось, что *дети* будут учить. Нужно: will be taught."
       },
       {
        "a": [
         "The children will be teached first aid."
        ],
        "why": "Третья форма от teach — *taught*."
       },
       {
        "a": [
         "The children were taught first aid."
        ],
        "why": "В исходном предложении будущее (will teach) — значит, *will be* taught."
       }
      ],
      "other": "The children will be … first aid."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Книга от дедушки",
   "hint": "Вопрос «кем?» — Who … by? happen в пассиве не бывает. Пассив: be + V3.",
   "items": [
    {
     "names": [
      "Kate",
      "Max"
     ],
     "scene": "Кейт видит у Макса старую книгу.",
     "lines": [
      {
       "who": 0,
       "t": "What are you reading, Max?"
      },
      {
       "who": 1,
       "t": "The Adventures of Tom Sawyer. Do you know who it was written ___?",
       "opts": [
        {
         "t": "by",
         "ok": true,
         "why": "«Кем написана» — written *by*."
        },
        {
         "t": "from",
         "why": "*from* — «от, из». «Кем написана» — written *by*."
        },
        {
         "t": "with",
         "why": "*with* — «чем, с помощью чего». Кто написал — *by*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Mark Twain, of course! And who ___?",
       "opts": [
        {
         "t": "were you given it by",
         "ok": true,
         "why": "«Кто тебе её подарил?» в пассиве — Who were you given it *by*?"
        },
        {
         "t": "were you given it",
         "why": "Без *by* вопрос «кем?» не получается: Who were you given it *by*?"
        },
        {
         "t": "gave you it by",
         "why": "*gave* — это актив, by к нему не нужен. В пассиве: Who were you given it by?"
        }
       ]
      },
      {
       "who": 1,
       "t": "My grandad. It ___ to him when he was a boy.",
       "opts": [
        {
         "t": "was given",
         "ok": true,
         "why": "Книгу подарили ему: It *was given* to him."
        },
        {
         "t": "gave",
         "why": "*It gave* — «книга подарила». Книгу подарили: was given."
        },
        {
         "t": "was give",
         "why": "После was нужна третья форма: *given*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it exciting?"
      },
      {
       "who": 1,
       "t": "Very! Tom and Becky get lost in a cave, and something terrible ___ there.",
       "opts": [
        {
         "t": "happens",
         "ok": true,
         "why": "*happen* в пассиве не бывает: something happens."
        },
        {
         "t": "is happened",
         "why": "*happen* в пассиве не бывает: something *happens*."
        },
        {
         "t": "is happening by",
         "why": "*by* здесь не к чему, и happen в пассиве не бывает: something *happens*."
        }
       ]
      }
     ],
     "why": "written by — «кем написана»; Who were you given it by? — «кем?» с by в конце; It was given to him — пассив; happen — без пассива.",
     "retry": {
      "names": [
       "Lucy",
       "Dan"
      ],
      "scene": "Люси и Дэн смотрят на плакат о Флоренс Найтингейл.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Dan. That's Florence Nightingale. She ___ many awards.",
        "opts": [
         {
          "t": "was given",
          "ok": true,
          "why": "Её наградили: She *was given* awards."
         },
         {
          "t": "gave",
          "why": "*She gave awards* — «она вручала награды». Её наградили: was given."
         },
         {
          "t": "was gived",
          "why": "Третья форма от give — *given*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Who was she given them ___?",
        "opts": [
         {
          "t": "by",
          "ok": true,
          "why": "«Кем?» — *by* в конце вопроса."
         },
         {
          "t": "to",
          "why": "*to* — «кому». Спрашиваем «кем?» — *by*."
         },
         {
          "t": "from",
          "why": "*from* — «от, из». В пассивном вопросе «кем?» — *by*."
         }
        ]
       },
       {
        "who": 0,
        "t": "By Queen Victoria and other people. She ___ nurses how to care for patients.",
        "opts": [
         {
          "t": "taught",
          "ok": true,
          "why": "Тут она сама учила — актив: She *taught* nurses."
         },
         {
          "t": "was taught",
          "why": "*She was taught* — «её учили». А учила она сама: She taught nurses."
         },
         {
          "t": "was teached",
          "why": "Третья форма от teach — taught, и здесь вообще нужен актив: She taught nurses."
         }
        ]
       },
       {
        "who": 1,
        "t": "What ___ to her in the end?",
        "opts": [
         {
          "t": "happened",
          "ok": true,
          "why": "*happen* в пассиве не бывает: What happened?"
         },
         {
          "t": "was happened",
          "why": "*happen* в пассиве не бывает: What *happened*?"
         },
         {
          "t": "was happen",
          "why": "*happen* в пассиве не бывает: What *happened*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "She lived to the age of ninety!"
       }
      ],
      "why": "was given awards — пассив; Who … by? — «кем?»; she taught nurses — она сама учила, актив; happen — без пассива."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно в пассив?",
   "hint": "Есть «кого? что?» после глагола — пассив можно. happen, arrive, die, have, fit, suit, resemble — нельзя.",
   "items": [
    {
     "cols": [
      "Можно в пассив",
      "Нельзя в пассив"
     ],
     "cards": [
      {
       "t": "They sent him a parcel.",
       "c": 0,
       "why": "He was sent a parcel. — можно."
      },
      {
       "t": "They told us the truth.",
       "c": 0,
       "why": "We were told the truth. — можно."
      },
      {
       "t": "They lent me a bike.",
       "c": 0,
       "why": "I was lent a bike. — можно."
      },
      {
       "t": "The accident happened at five.",
       "c": 1,
       "why": "*happen* — нет «кого? что?», пассива нет."
      },
      {
       "t": "Kate resembles her dad.",
       "c": 1,
       "why": "*resemble* в пассиве не бывает."
      },
      {
       "t": "This jacket doesn't fit me.",
       "c": 1,
       "why": "*fit* в пассиве не бывает."
      }
     ],
     "why": "send, tell, lend — пассив можно. happen, resemble, fit — нельзя.",
     "retry": {
      "cols": [
       "Можно в пассив",
       "Нельзя в пассив"
      ],
      "cards": [
       {
        "t": "They showed the tourists the bridge.",
        "c": 0,
        "why": "The tourists were shown the bridge. — можно."
       },
       {
        "t": "They offered me a job.",
        "c": 0,
        "why": "I was offered a job. — можно."
       },
       {
        "t": "They brought the patient some water.",
        "c": 0,
        "why": "The patient was brought some water. — можно."
       },
       {
        "t": "The plane arrived late.",
        "c": 1,
        "why": "*arrive* — нет «кого? что?», пассива нет."
       },
       {
        "t": "Tom has a dog.",
        "c": 1,
        "why": "*have* («иметь») в пассиве не бывает."
       },
       {
        "t": "Red suits you.",
        "c": 1,
        "why": "*suit* в пассиве не бывает."
       }
      ],
      "why": "show, offer, bring — пассив можно. arrive, have, suit — нельзя."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в пассиве",
   "hint": "be в нужном времени + V3. Много людей — were, будущее — will be.",
   "items": [
    {
     "q": "After the rescue, the climbers ___ (give) hot tea and blankets.",
     "answers": [
      "were given"
     ],
     "why": "Прошлое, много людей: the climbers *were given*.",
     "wrong": [
      {
       "a": [
        "was given"
       ],
       "why": "climbers — их много: *were* given."
      },
      {
       "a": [
        "gave"
       ],
       "why": "*The climbers gave* — «альпинисты дали». Им дали: were given."
      },
      {
       "a": [
        "are given"
       ],
       "why": "Речь о прошлом (after the rescue): *were* given."
      }
     ],
     "other": "be + V3, прошедшее время.",
     "retry": {
      "q": "After the storm, the families ___ (offer) a place to stay.",
      "answers": [
       "were offered"
      ],
      "why": "Прошлое, много людей: the families *were offered*.",
      "wrong": [
       {
        "a": [
         "was offered"
        ],
        "why": "families — их много: *were* offered."
       },
       {
        "a": [
         "offered"
        ],
        "why": "*The families offered* — «семьи предложили». Им предложили: were offered."
       },
       {
        "a": [
         "are offered"
        ],
        "why": "Речь о прошлом (after the storm): *were* offered."
       }
      ],
      "other": "be + V3, прошедшее время."
     }
    },
    {
     "q": "Tomorrow the winners ___ (send) their prizes by post.",
     "answers": [
      "will be sent"
     ],
     "why": "Будущее: the winners *will be sent* their prizes.",
     "wrong": [
      {
       "a": [
        "will send"
       ],
       "why": "*The winners will send* — «победители отправят». Им отправят: will be sent."
      },
      {
       "a": [
        "were sent"
       ],
       "why": "Речь о будущем (tomorrow): *will be* sent."
      },
      {
       "a": [
        "will be send"
       ],
       "why": "После be нужна третья форма: *sent*."
      }
     ],
     "other": "will be + V3.",
     "retry": {
      "q": "Next week the new students ___ (show) the school.",
      "answers": [
       "will be shown"
      ],
      "why": "Будущее: the new students *will be shown* the school.",
      "wrong": [
       {
        "a": [
         "will show"
        ],
        "why": "*The students will show* — «ученики покажут». Им покажут: will be shown."
       },
       {
        "a": [
         "were shown"
        ],
        "why": "Речь о будущем (next week): *will be* shown."
       },
       {
        "a": [
         "will be showed"
        ],
        "why": "Третья форма от show — *shown*."
       }
      ],
      "other": "will be + V3."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой пассив невозможен?",
   "hint": "Пассив невозможен с глаголами без «кого? что?» и с have, fit, suit, resemble, lack.",
   "items": [
    {
     "q": "Найди фразу, которой в английском не бывает.",
     "cards": [
      {
       "t": "I was given",
       "why": "give — можно: I was given a present."
      },
      {
       "t": "we were shown",
       "why": "show — можно: We were shown the cave."
      },
      {
       "t": "he was offered",
       "why": "offer — можно: He was offered a job."
      },
      {
       "t": "she is resembled",
       "why": "*resemble* в пассиве не бывает: Kate resembles her mum.",
       "ok": true
      },
      {
       "t": "they were told",
       "why": "tell — можно: They were told the news."
      }
     ],
     "why": "give, show, offer, tell — пассив есть. resemble — нет.",
     "retry": {
      "q": "Найди фразу, которой в английском не бывает.",
      "cards": [
       {
        "t": "I was lent",
        "why": "lend — можно: I was lent a torch."
       },
       {
        "t": "it was happened",
        "why": "*happen* в пассиве не бывает: it happened.",
        "ok": true
       },
       {
        "t": "she was sent",
        "why": "send — можно: She was sent a letter."
       },
       {
        "t": "we were promised",
        "why": "promise — можно: We were promised a reward."
       },
       {
        "t": "he was taught",
        "why": "teach — можно: He was taught first aid."
       }
      ],
      "why": "lend, send, promise, teach — пассив есть. happen — нет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос «кем?»",
   "hint": "Who / Which … + was / were + что + V3 + by?",
   "items": [
    {
     "ru": "Кем был построен этот мост?",
     "words": [
      "who",
      "was",
      "this",
      "bridge",
      "built",
      "by"
     ],
     "answer": "Who was this bridge built by?",
     "why": "Who + was + this bridge + built + *by*?",
     "extra": [
      "from"
     ],
     "extraWhy": {
      "from": "*from* — «от, из». «Кем?» — by."
     },
     "other": "Начни с Who was this bridge …",
     "retry": {
      "ru": "Кем написана эта песня?",
      "words": [
       "who",
       "was",
       "this",
       "song",
       "written",
       "by"
      ],
      "answer": "Who was this song written by?",
      "why": "Who + was + this song + written + *by*?",
      "extra": [
       "with"
      ],
      "extraWhy": {
       "with": "*with* — «чем, с помощью чего». «Кем?» — by."
      },
      "other": "Начни с Who was this song …"
     }
    },
    {
     "ru": "Кем тебе был дан этот совет?",
     "words": [
      "who",
      "were",
      "you",
      "given",
      "this",
      "advice",
      "by"
     ],
     "answer": "Who were you given this advice by?",
     "why": "Who + were + you + given + this advice + *by*?",
     "extra": [
      "did"
     ],
     "extraWhy": {
      "did": "*did* не нужен: в пассиве вопрос строится с were — Who were you given…"
     },
     "other": "Начни с Who were you given …",
     "retry": {
      "ru": "Какая компания предложила тебе эту работу?",
      "words": [
       "which",
       "company",
       "were",
       "you",
       "offered",
       "the",
       "job",
       "by"
      ],
      "answer": "Which company were you offered the job by?",
      "why": "Which company + were + you + offered + the job + *by*?",
      "extra": [
       "did"
      ],
      "extraWhy": {
       "did": "*did* не нужен: в пассиве вопрос строится с were — Which company were you offered…"
      },
      "other": "Начни с Which company were you …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное. В начале — I / we / he, после was / were — V3.",
   "items": [
    {
     "s": "Us were shown the way out of the cave.",
     "bad": 0,
     "fix": [
      "We"
     ],
     "why": "В начале предложения — *We*: We were shown the way out.",
     "wrong": [
      {
       "a": [
        "Our"
       ],
       "why": "*our* — «наш». Нужно «мы»: We were shown…"
      }
     ],
     "pick": {
      "1": "*were* на месте: с we — were. Ошибка в первом слове.",
      "2": "*shown* — верная третья форма. Ошибка в первом слове."
     },
     "retry": {
      "s": "Him was offered a lift home.",
      "bad": 0,
      "fix": [
       "He"
      ],
      "why": "В начале предложения — *He*: He was offered a lift.",
      "wrong": [
       {
        "a": [
         "His"
        ],
        "why": "*his* — «его» (чей?). Нужно «он»: He was offered…"
       }
      ],
      "pick": {
       "1": "*was* на месте: с he — was. Ошибка в первом слове.",
       "2": "*offered* — верная форма. Ошибка в первом слове."
      }
     }
    },
    {
     "s": "The patient was gave some painkillers.",
     "bad": 3,
     "fix": [
      "given"
     ],
     "why": "После was нужна третья форма: *given*.",
     "wrong": [
      {
       "a": [
        "give"
       ],
       "why": "После was нужна третья форма: *given*."
      }
     ],
     "pick": {
      "2": "*was* на месте. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "A map was sended to the rescue team.",
      "bad": 3,
      "fix": [
       "sent"
      ],
      "why": "Третья форма от send — *sent*.",
      "wrong": [
       {
        "a": [
         "send"
        ],
        "why": "После was нужна третья форма: *sent*."
       }
      ],
      "pick": {
       "4": "*to* на месте: начали с предмета — перед людьми нужно to. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Which company was the new bridge built with?",
     "bad": 7,
     "fix": [
      "by"
     ],
     "why": "Вопрос «кем?» — *by* в конце: Which company was the bridge built by?",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "*from* — «от, из». «Кем построен?» — by."
      }
     ],
     "pick": {
      "6": "*built* на месте. Ошибка в последнем слове."
     },
     "retry": {
      "s": "Who was the patient examined from?",
      "bad": 5,
      "fix": [
       "by"
      ],
      "why": "Вопрос «кем?» — *by* в конце: Who was the patient examined by?",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "*with* — «чем, с помощью чего». «Кем осмотрен?» — by."
       }
      ],
      "pick": {
       "4": "*examined* на месте. Ошибка в последнем слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Начинай с человека (I, we, he…). Who … by? — by в конце. happen, arrive, have, fit, suit, resemble — без пассива.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The boys were promised a reward.",
       "ok": true,
       "why": "Верно: начали с людей — the boys were promised.",
       "brief": "Да: were promised."
      },
      {
       "s": "The fire was happened at midnight.",
       "ok": false,
       "why": "*happen* в пассиве не бывает: The fire *happened* at midnight.",
       "brief": "Нужно: The fire happened."
      },
      {
       "s": "Who was the photo taken by?",
       "ok": true,
       "why": "Верно: «кем?» — by в конце.",
       "brief": "Да: by на месте."
      },
      {
       "s": "A letter was sent the hospital.",
       "ok": false,
       "why": "С предмета — только с *to*: A letter was sent *to* the hospital.",
       "brief": "Нужно: sent to the hospital."
      },
      {
       "s": "These shoes don't fit me.",
       "ok": true,
       "why": "Верно: fit — без пассива, тут актив.",
       "brief": "Да: fit — актив."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "were promised, Who … by? — верно. happen — без пассива; начали с предмета — нужен to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "We were lent two torches.",
        "ok": true,
        "why": "Верно: начали с людей — we were lent.",
        "brief": "Да: were lent."
       },
       {
        "s": "The ambulance was arrived quickly.",
        "ok": false,
        "why": "*arrive* в пассиве не бывает: The ambulance *arrived* quickly.",
        "brief": "Нужно: The ambulance arrived."
       },
       {
        "s": "Which team was the match won by?",
        "ok": true,
        "why": "Верно: «какой командой?» — by в конце.",
        "brief": "Да: by на месте."
       },
       {
        "s": "A medal was given the nurse.",
        "ok": false,
        "why": "С предмета — только с *to*: A medal was given *to* the nurse.",
        "brief": "Нужно: given to the nurse."
       },
       {
        "s": "Her mum is resembled by Kate.",
        "ok": false,
        "why": "*resemble* в пассиве не бывает: Kate *resembles* her mum.",
        "brief": "Нужно: Kate resembles her mum."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "were lent, Which … by? — верно. arrive, resemble — без пассива; начали с предмета — нужен to."
     }
    }
   ]
  }
 ]
};
