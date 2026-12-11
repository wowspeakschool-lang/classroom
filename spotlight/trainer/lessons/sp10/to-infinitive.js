/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-to-infinitive",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive / -ing form",
 "title": "to-infinitive: decided to save, lucky to find, went out to buy",
 "video": "10+/10+/13+/Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4",
 "memo": {
  "rule": "После некоторых глаголов и прилагательных действие идёт с {b:to}: decide {b:to} save, happy {b:to} help. И {b:to} + глагол значит «чтобы»: I went out {b:to} buy bread.",
  "table": {
   "head": [
    "",
    "После чего",
    "Пример"
   ],
   "rows": [
    [
     "Глаголы",
     "agree, decide, expect, hope, plan, promise, refuse, want",
     "We {p:decided} {b:to} save money.\nМы решили копить деньги."
    ],
    [
     "Прилага-\nтельные",
     "happy, eager, kind, lucky, easy, nice…",
     "I was {p:lucky} {b:to} find a cheap ticket.\nМне повезло найти дешёвый билет."
    ],
    [
     "Цель —\n«чтобы»",
     "{b:to} + глагол",
     "She went to the bank {b:to} get some cash.\nОна пошла в банк, чтобы снять деньги."
    ]
   ]
  },
  "tables": [
   {
    "title": "Фразы с It: It was kind of you to…, It's easy to…",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "It was kind\nof you {b:to}…",
      "It was kind of you {b:to} help me.\nМило с твоей стороны, что ты мне помог."
     ],
     [
      "It's easy / hard\n{b:to}…",
      "It's easy {b:to} spend money.\nТратить деньги легко."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Tom promised helping me.",
    "good": "Tom promised to help me.",
    "why": "После *promise* — to + глагол."
   },
   {
    "bad": "I went to the shop for buy bread.",
    "good": "I went to the shop to buy bread.",
    "why": "«чтобы» — просто *to*, без for."
   },
   {
    "bad": "It was kind of you helping me.",
    "good": "It was kind of you to help me.",
    "why": "После *kind of you* — to + глагол."
   }
  ],
  "remember": "Глагол после {b:to} — в простой форме, без -ing и без -s: decided {b:to go}, happy {b:to help}, went out {b:to buy}.",
  "note": "for + вещь (без глагола) тоже бывает: I'm saving money *for* a laptop. Но с действием — только *to*: saving money *to buy* a laptop.",
  "examples": [
   {
    "en": "My parents agreed to give me more pocket money.",
    "ru": "Родители согласились давать мне больше карманных денег."
   },
   {
    "en": "I'm eager to start my new part-time job.",
    "ru": "Мне не терпится начать новую подработку."
   },
   {
    "en": "It was nice of you to remember my birthday.",
    "ru": "Мило с твоей стороны, что ты вспомнил о моём дне рождения."
   },
   {
    "en": "Kate got a part-time job to earn some money.",
    "ru": "Кейт устроилась на подработку, чтобы заработать немного денег."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "После decide, refuse, hope… и после happy, kind of you, lucky… — to + глагол. «чтобы» — тоже *to*.",
   "items": [
    {
     "q": "We've decided ___ for a new tent.",
     "opts": [
      {
       "t": "to save",
       "ok": true,
       "why": "После *decide* — to + глагол: decided *to save*."
      },
      {
       "t": "saving",
       "why": "После *decide* -ing не ставят: *to save*."
      },
      {
       "t": "save",
       "why": "Пропущено *to*: decided *to save*."
      }
     ],
     "retry": {
      "q": "My brother refused ___ his room.",
      "opts": [
       {
        "t": "to tidy",
        "ok": true,
        "why": "После *refuse* — to + глагол: refused *to tidy*."
       },
       {
        "t": "tidying",
        "why": "После *refuse* -ing не ставят: *to tidy*."
       },
       {
        "t": "tidy",
        "why": "Пропущено *to*: refused *to tidy*."
       }
      ]
     }
    },
    {
     "q": "It was very kind of you ___ me with the shopping.",
     "opts": [
      {
       "t": "to help",
       "ok": true,
       "why": "*It was kind of you* + to + глагол: *to help*."
      },
      {
       "t": "helping",
       "why": "После *kind of you* -ing не ставят: *to help*."
      },
      {
       "t": "help",
       "why": "Пропущено *to*: kind of you *to help*."
      }
     ],
     "retry": {
      "q": "I'm really happy ___ you again!",
      "opts": [
       {
        "t": "to see",
        "ok": true,
        "why": "После *happy* — to + глагол: happy *to see*."
       },
       {
        "t": "seeing",
        "why": "После *happy* -ing не ставят: *to see*."
       },
       {
        "t": "see",
        "why": "Пропущено *to*: happy *to see*."
       }
      ]
     }
    },
    {
     "q": "Mia went to the shopping centre ___ a present for her mum.",
     "opts": [
      {
       "t": "to buy",
       "ok": true,
       "why": "Зачем пошла? Чтобы купить: *to buy*."
      },
      {
       "t": "for buy",
       "why": "«чтобы» — просто *to*, без for: *to buy*."
      },
      {
       "t": "for buying",
       "why": "«чтобы» с действием — *to buy*, а не for buying."
      }
     ],
     "retry": {
      "q": "Dad went to the bank ___ some money.",
      "opts": [
       {
        "t": "to get",
        "ok": true,
        "why": "Зачем пошёл? Чтобы снять деньги: *to get*."
       },
       {
        "t": "for get",
        "why": "«чтобы» — просто *to*, без for: *to get*."
       },
       {
        "t": "for getting",
        "why": "«чтобы» с действием — *to get*, а не for getting."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери предложение",
   "say": "Соедини начало и конец по смыслу.",
   "hint": "Все концы начинаются с to — выбирай по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "Lucy hopes",
       "r": "to become a vet one day.",
       "why": "Люси надеется когда-нибудь стать ветеринаром."
      },
      {
       "l": "Ben refused",
       "r": "to lend me his new phone.",
       "why": "Бен отказался одолжить мне свой новый телефон."
      },
      {
       "l": "It was kind of Mum",
       "r": "to make me breakfast in bed.",
       "why": "Мило со стороны мамы — завтрак в постель."
      },
      {
       "l": "I'm saving my pocket money",
       "r": "to buy a new laptop.",
       "why": "Коплю карманные деньги, чтобы купить ноутбук."
      },
      {
       "l": "We were lucky",
       "r": "to get the last two tickets.",
       "why": "Нам повезло достать последние два билета."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "My parents agreed",
        "r": "to let me stay up late on Saturday.",
        "why": "Родители согласились разрешить мне в субботу лечь попозже."
       },
       {
        "l": "Tom promised",
        "r": "to give me back my book tomorrow.",
        "why": "Том пообещал завтра вернуть мне мою книгу."
       },
       {
        "l": "It was nice of you",
        "r": "to remember my birthday.",
        "why": "Мило, что ты вспомнил о моём дне рождения."
       },
       {
        "l": "Dad went to the cash machine",
        "r": "to get some money.",
        "why": "Папа пошёл к банкомату, чтобы снять деньги."
       },
       {
        "l": "I'm eager",
        "r": "to start my new hobby.",
        "why": "Мне не терпится начать новое хобби."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол с to.",
   "hint": "После hope, plan, easy, lucky — to + глагол. «чтобы» — тоже to + глагол.",
   "items": [
    {
     "q": "I hope ___ (pass) my exams with good marks.",
     "answers": [
      "to pass"
     ],
     "why": "После *hope* — to + глагол: *to pass*.",
     "wrong": [
      {
       "a": [
        "pass"
       ],
       "why": "Пропущено *to*: hope *to pass*."
      },
      {
       "a": [
        "passing"
       ],
       "why": "После *hope* -ing не ставят: *to pass*."
      }
     ],
     "other": "Нужно to + глагол.",
     "retry": {
      "q": "We plan ___ (visit) our grandparents in May.",
      "answers": [
       "to visit"
      ],
      "why": "После *plan* — to + глагол: *to visit*.",
      "wrong": [
       {
        "a": [
         "visit"
        ],
        "why": "Пропущено *to*: plan *to visit*."
       },
       {
        "a": [
         "visiting"
        ],
        "why": "После *plan* -ing не ставят: *to visit*."
       }
      ],
      "other": "Нужно to + глагол."
     }
    },
    {
     "q": "It's easy ___ (spend) money and hard to save it.",
     "answers": [
      "to spend"
     ],
     "why": "*It's easy* + to + глагол: *to spend*.",
     "wrong": [
      {
       "a": [
        "spend"
       ],
       "why": "Пропущено *to*: easy *to spend*."
      },
      {
       "a": [
        "spending"
       ],
       "why": "После *It's easy* -ing не ставят: *to spend*."
      }
     ],
     "other": "Нужно to + глагол.",
     "retry": {
      "q": "I was lucky ___ (find) such a cheap jacket.",
      "answers": [
       "to find"
      ],
      "why": "После *lucky* — to + глагол: *to find*.",
      "wrong": [
       {
        "a": [
         "find"
        ],
        "why": "Пропущено *to*: lucky *to find*."
       },
       {
        "a": [
         "finding"
        ],
        "why": "После *lucky* -ing не ставят: *to find*."
       }
      ],
      "other": "Нужно to + глагол."
     }
    },
    {
     "q": "Kate took a part-time job ___ (earn) some extra money.",
     "answers": [
      "to earn"
     ],
     "why": "Зачем? Чтобы заработать: *to earn*.",
     "wrong": [
      {
       "a": [
        "for earn",
        "for earning"
       ],
       "why": "«чтобы» — просто *to*, без for: *to earn*."
      },
      {
       "a": [
        "earn",
        "earning"
       ],
       "why": "«чтобы» — *to* + глагол: *to earn*."
      }
     ],
     "other": "Нужно to + глагол.",
     "retry": {
      "q": "We went to the market ___ (buy) fresh vegetables.",
      "answers": [
       "to buy"
      ],
      "why": "Зачем? Чтобы купить: *to buy*.",
      "wrong": [
       {
        "a": [
         "for buy",
         "for buying"
        ],
        "why": "«чтобы» — просто *to*, без for: *to buy*."
       },
       {
        "a": [
         "buy",
         "buying"
        ],
        "why": "«чтобы» — *to* + глагол: *to buy*."
       }
      ],
      "other": "Нужно to + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Билеты на концерт",
   "hint": "После agree, want, promise, kind of you, lucky — to + глагол. «чтобы» — тоже to.",
   "items": [
    {
     "names": [
      "Lily",
      "Mum"
     ],
     "scene": "Лили очень хочет на концерт любимой группы, но денег не хватает.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, my favourite band is coming to our city! I really want ___ them.",
       "opts": [
        {
         "t": "to see",
         "ok": true,
         "why": "После *want* — to + глагол: want *to see*."
        },
        {
         "t": "seeing",
         "why": "После *want* -ing не ставят: *to see*."
        },
        {
         "t": "see",
         "why": "Пропущено *to*: want *to see*."
        }
       ]
      },
      {
       "who": 1,
       "t": "How much are the tickets?"
      },
      {
       "who": 0,
       "t": "Forty pounds. I've got twenty. Could you lend me the rest? I promise ___ you back next month.",
       "opts": [
        {
         "t": "to pay",
         "ok": true,
         "why": "После *promise* — to + глагол: promise *to pay*."
        },
        {
         "t": "paying",
         "why": "После *promise* -ing не ставят: *to pay*."
        },
        {
         "t": "pay",
         "why": "Пропущено *to*: promise *to pay*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, I agree ___ you the money. But you must do the washing-up all week!",
       "opts": [
        {
         "t": "to lend",
         "ok": true,
         "why": "После *agree* — to + глагол: agree *to lend*."
        },
        {
         "t": "lending",
         "why": "После *agree* -ing не ставят: *to lend*."
        },
        {
         "t": "lend",
         "why": "Пропущено *to*: agree *to lend*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Deal! It's really kind of you ___ me, Mum!",
       "opts": [
        {
         "t": "to help",
         "ok": true,
         "why": "*kind of you* + to + глагол: *to help*."
        },
        {
         "t": "helping",
         "why": "После *kind of you* -ing не ставят: *to help*."
        },
        {
         "t": "help",
         "why": "Пропущено *to*: kind of you *to help*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Go online now ___ the tickets before they sell out!",
       "opts": [
        {
         "t": "to buy",
         "ok": true,
         "why": "Зачем? Чтобы купить: *to buy*."
        },
        {
         "t": "for buy",
         "why": "«чтобы» — просто *to*, без for: *to buy*."
        },
        {
         "t": "for buying",
         "why": "«чтобы» с действием — *to buy*, а не for buying."
        }
       ]
      }
     ],
     "why": "want *to see*, promise *to pay*, agree *to lend*, kind of you *to help*, go online *to buy* (= чтобы).",
     "retry": {
      "names": [
       "Sam",
       "Grandma"
      ],
      "scene": "Сэм рассказывает бабушке, что нашёл подработку.",
      "lines": [
       {
        "who": 0,
        "t": "Grandma, I've got a part-time job! I walk my neighbour's dog ___ some money.",
        "opts": [
         {
          "t": "to earn",
          "ok": true,
          "why": "Зачем? Чтобы заработать: *to earn*."
         },
         {
          "t": "for earn",
          "why": "«чтобы» — просто *to*, без for: *to earn*."
         },
         {
          "t": "for earning",
          "why": "«чтобы» с действием — *to earn*, а не for earning."
         }
        ]
       },
       {
        "who": 1,
        "t": "Well done! What do you plan ___ with it?",
        "opts": [
         {
          "t": "to do",
          "ok": true,
          "why": "После *plan* — to + глагол: plan *to do*."
         },
         {
          "t": "doing",
          "why": "После *plan* -ing не ставят: *to do*."
         },
         {
          "t": "do",
          "why": "Пропущено *to*: plan *to do*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I hope ___ a new bike by the summer.",
        "opts": [
         {
          "t": "to buy",
          "ok": true,
          "why": "После *hope* — to + глагол: hope *to buy*."
         },
         {
          "t": "buying",
          "why": "После *hope* -ing не ставят: *to buy*."
         },
         {
          "t": "buy",
          "why": "Пропущено *to*: hope *to buy*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Your neighbour is lucky ___ such a helpful boy next door!",
        "opts": [
         {
          "t": "to have",
          "ok": true,
          "why": "После *lucky* — to + глагол: lucky *to have*."
         },
         {
          "t": "having",
          "why": "После *lucky* -ing не ставят: *to have*."
         },
         {
          "t": "have",
          "why": "Пропущено *to*: lucky *to have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks, Grandma! I'm eager ___ more jobs like this.",
        "opts": [
         {
          "t": "to find",
          "ok": true,
          "why": "После *eager* — to + глагол: eager *to find*."
         },
         {
          "t": "finding",
          "why": "После *eager* -ing не ставят: *to find*."
         },
         {
          "t": "find",
          "why": "Пропущено *to*: eager *to find*."
         }
        ]
       }
      ],
      "why": "walk the dog *to earn* (= чтобы), plan *to do*, hope *to buy*, lucky *to have*, eager *to find*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После большинства слов здесь — to + глагол. После одного — -ing.",
   "items": [
    {
     "q": "После четырёх слов глагол идёт с to, а после одного — с -ing. Найди его.",
     "cards": [
      {
       "t": "decide",
       "why": "Подходит: decide + to (decide to go)."
      },
      {
       "t": "hope",
       "why": "Подходит: hope + to (hope to win)."
      },
      {
       "t": "refuse",
       "why": "Подходит: refuse + to (refuse to pay)."
      },
      {
       "t": "avoid",
       "ok": true,
       "why": "Лишнее: после *avoid* — -ing (avoid eating). Остальные — с to."
      },
      {
       "t": "promise",
       "why": "Подходит: promise + to (promise to call)."
      }
     ],
     "why": "decide, hope, refuse, promise + to; avoid + -ing.",
     "retry": {
      "q": "После четырёх слов глагол идёт с to, а после одного — с -ing. Найди его.",
      "cards": [
       {
        "t": "happy",
        "why": "Подходит: happy + to (happy to help)."
       },
       {
        "t": "eager",
        "why": "Подходит: eager + to (eager to start)."
       },
       {
        "t": "lucky",
        "why": "Подходит: lucky + to (lucky to win)."
       },
       {
        "t": "interested in",
        "ok": true,
        "why": "Лишнее: после предлога *in* — -ing (interested in learning). Остальные — с to."
       },
       {
        "t": "kind of you",
        "why": "Подходит: kind of you + to (kind of you to come)."
       }
      ],
      "why": "happy, eager, lucky, kind of you + to; interested in + -ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши верное.",
   "hint": "После promise, agree, kind of you, happy — to + глагол. «чтобы» — to, а не for.",
   "items": [
    {
     "s": "Tom promised helping me with my homework.",
     "bad": 2,
     "fix": [
      "to help"
     ],
     "why": "После *promise* — to + глагол: promised *to help*.",
     "wrong": [
      {
       "a": [
        "help"
       ],
       "why": "Пропущено *to*: promised *to help*."
      }
     ],
     "pick": {
      "1": "*promised* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "They agreed meeting at the café at six.",
      "bad": 2,
      "fix": [
       "to meet"
      ],
      "why": "После *agree* — to + глагол: agreed *to meet*.",
      "wrong": [
       {
        "a": [
         "meet"
        ],
        "why": "Пропущено *to*: agreed *to meet*."
       }
      ],
      "pick": {
       "1": "*agreed* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "It was kind of you inviting me to your party.",
     "bad": 5,
     "fix": [
      "to invite"
     ],
     "why": "*kind of you* + to + глагол: *to invite*.",
     "wrong": [
      {
       "a": [
        "invite"
       ],
       "why": "Пропущено *to*: kind of you *to invite*."
      }
     ],
     "pick": {
      "2": "*kind of you* — верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "We were happy hearing the good news.",
      "bad": 3,
      "fix": [
       "to hear"
      ],
      "why": "После *happy* — to + глагол: happy *to hear*.",
      "wrong": [
       {
        "a": [
         "hear"
        ],
        "why": "Пропущено *to*: happy *to hear*."
       }
      ],
      "pick": {
       "2": "*happy* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "I went to the shop for buy some bread.",
     "bad": 5,
     "fix": [
      "to"
     ],
     "why": "«чтобы» — *to*: to the shop *to buy*.",
     "wrong": [
      {
       "a": [
        "for to"
       ],
       "why": "for здесь не нужен: просто *to buy*."
      }
     ],
     "pick": {
      "6": "*buy* — верно. Ошибка перед ним: нужно to, а не for.",
      "2": "Это *to* показывает, куда пошёл, — оно верно."
     },
     "retry": {
      "s": "She called her friend for ask about the homework.",
      "bad": 4,
      "fix": [
       "to"
      ],
      "why": "«чтобы» — *to*: called *to ask*.",
      "wrong": [
       {
        "a": [
         "for to"
        ],
        "why": "for здесь не нужен: просто *to ask*."
       }
      ],
      "pick": {
       "5": "*ask* — верно. Ошибка перед ним: нужно to, а не for."
      }
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Почему здесь to?",
   "say": "Разложи предложения по столбикам.",
   "hint": "decide, promise… — глаголы. happy, kind, lucky, easy — прилагательные. Если можно сказать «чтобы» — это цель.",
   "items": [
    {
     "cols": [
      "После глагола",
      "После прилагательного",
      "«чтобы» — цель"
     ],
     "why": "to + глагол стоит после глаголов (decide, promise…), после прилагательных (happy, kind, lucky…) и в значении «чтобы».",
     "cards": [
      {
       "t": "Max decided to save money.",
       "c": 0,
       "why": "*decided* — глагол, после него to."
      },
      {
       "t": "They promised to help.",
       "c": 0,
       "why": "*promised* — глагол, после него to."
      },
      {
       "t": "I'm happy to see you.",
       "c": 1,
       "why": "*happy* — прилагательное, после него to."
      },
      {
       "t": "It was kind of you to call.",
       "c": 1,
       "why": "*kind (of you)* — прилагательное, после него to."
      },
      {
       "t": "She went to the bank to get some cash.",
       "c": 2,
       "why": "Пошла в банк, *чтобы* снять деньги."
      },
      {
       "t": "I'm saving money to buy a laptop.",
       "c": 2,
       "why": "Коплю, *чтобы* купить ноутбук."
      }
     ],
     "retry": {
      "cols": [
       "После глагола",
       "После прилагательного",
       "«чтобы» — цель"
      ],
      "why": "to + глагол стоит после глаголов (plan, refuse…), после прилагательных (lucky, easy…) и в значении «чтобы».",
      "cards": [
       {
        "t": "We plan to visit Rome.",
        "c": 0,
        "why": "*plan* — глагол, после него to."
       },
       {
        "t": "He refused to pay.",
        "c": 0,
        "why": "*refused* — глагол, после него to."
       },
       {
        "t": "I was lucky to find a cheap ticket.",
        "c": 1,
        "why": "*lucky* — прилагательное, после него to."
       },
       {
        "t": "It's easy to make mistakes.",
        "c": 1,
        "why": "*easy* — прилагательное: It's easy to…"
       },
       {
        "t": "Tom went to the shop to buy milk.",
        "c": 2,
        "why": "Пошёл в магазин, *чтобы* купить молоко."
       },
       {
        "t": "She got a part-time job to earn some money.",
        "c": 2,
        "why": "Устроилась на работу, *чтобы* заработать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одной фразой",
   "say": "Перескажи одним предложением, начав с данных слов.",
   "hint": "decide / plan + to + глагол. It was kind of you + to + глагол. «чтобы» — to + глагол.",
   "items": [
    {
     "src": "We are going to visit Spain this summer. That's our plan.",
     "task": "Начни так: We plan …",
     "answers": [
      "We plan to visit Spain this summer."
     ],
     "why": "После *plan* — to + глагол: plan *to visit*.",
     "wrong": [
      {
       "a": [
        "We plan visiting Spain this summer."
       ],
       "why": "После *plan* -ing не ставят: *to visit*."
      },
      {
       "a": [
        "We plan visit Spain this summer."
       ],
       "why": "Пропущено *to*: plan *to visit*."
      }
     ],
     "other": "Используй to + глагол.",
     "retry": {
      "src": "My parents are going to buy a car. They decided it yesterday.",
      "task": "Начни так: Yesterday my parents decided …",
      "answers": [
       "Yesterday my parents decided to buy a car."
      ],
      "why": "После *decide* — to + глагол: decided *to buy*.",
      "wrong": [
       {
        "a": [
         "Yesterday my parents decided buying a car."
        ],
        "why": "После *decide* -ing не ставят: *to buy*."
       },
       {
        "a": [
         "Yesterday my parents decided buy a car."
        ],
        "why": "Пропущено *to*: decided *to buy*."
       }
      ],
      "other": "Используй to + глагол."
     }
    },
    {
     "src": "You helped me. That was very kind of you.",
     "task": "Начни так: It was very kind of you …",
     "answers": [
      "It was very kind of you to help me."
     ],
     "why": "*kind of you* + to + глагол: *to help*.",
     "wrong": [
      {
       "a": [
        "It was very kind of you helping me."
       ],
       "why": "После *kind of you* -ing не ставят: *to help*."
      },
      {
       "a": [
        "It was very kind of you help me."
       ],
       "why": "Пропущено *to*: kind of you *to help*."
      }
     ],
     "other": "Используй to + глагол.",
     "retry": {
      "src": "You invited us to your party. That was nice of you.",
      "task": "Начни так: It was nice of you …",
      "answers": [
       "It was nice of you to invite us to your party."
      ],
      "why": "*nice of you* + to + глагол: *to invite*.",
      "wrong": [
       {
        "a": [
         "It was nice of you inviting us to your party."
        ],
        "why": "После *nice of you* -ing не ставят: *to invite*."
       },
       {
        "a": [
         "It was nice of you invite us to your party."
        ],
        "why": "Пропущено *to*: nice of you *to invite*."
       }
      ],
      "other": "Используй to + глагол."
     }
    },
    {
     "src": "Mike went to the shop. He wanted to buy some milk.",
     "task": "Начни так: Mike went to the shop …",
     "answers": [
      "Mike went to the shop to buy some milk."
     ],
     "why": "Зачем пошёл? Чтобы купить: *to buy*.",
     "wrong": [
      {
       "a": [
        "Mike went to the shop for buy some milk.",
        "Mike went to the shop for buying some milk."
       ],
       "why": "«чтобы» — просто *to*: to buy."
      }
     ],
     "other": "Используй to + глагол.",
     "retry": {
      "src": "Kate got a part-time job. She wanted to earn some money.",
      "task": "Начни так: Kate got a part-time job …",
      "answers": [
       "Kate got a part-time job to earn some money."
      ],
      "why": "Зачем? Чтобы заработать: *to earn*.",
      "wrong": [
       {
        "a": [
         "Kate got a part-time job for earn some money.",
         "Kate got a part-time job for earning some money."
        ],
        "why": "«чтобы» — просто *to*: to earn."
       }
      ],
      "other": "Используй to + глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «чтобы»",
   "hint": "Подставь «чтобы»: если смысл сохраняется — это цель. *went to the shop* — to показывает, куда. *wanted to, decided to* — после глагола, это не цель.",
   "items": [
    {
     "task": "Нажми на все to, которые значат «чтобы».",
     "text": "Last Saturday Kate went to the shopping centre to buy a dress. Then she went to the café to meet her friends. She wanted to stay longer, but she went home to help her mum.",
     "ok": [
      8,
      18,
      31
     ],
     "notes": {
      "8": "Пошла в торговый центр, *чтобы* купить платье.",
      "18": "Пошла в кафе, *чтобы* встретиться с друзьями.",
      "31": "Пошла домой, *чтобы* помочь маме.",
      "4": "*went to the shopping centre* — to показывает, куда пошла, а не «чтобы».",
      "15": "*went to the café* — to показывает, куда пошла.",
      "24": "*wanted to* — to после глагола want, а не «чтобы»."
     },
     "why": "«чтобы»: *to buy*, *to meet*, *to help*. А went *to the…* — куда; wanted *to* — после глагола.",
     "retry": {
      "task": "Нажми на все to, которые значат «чтобы».",
      "text": "On Monday Ben went to the library to return his books. He decided to stay there for an hour. Then he went to the park to play football with his friends.",
      "ok": [
       7,
       25
      ],
      "notes": {
       "7": "Пошёл в библиотеку, *чтобы* вернуть книги.",
       "25": "Пошёл в парк, *чтобы* поиграть в футбол.",
       "4": "*went to the library* — to показывает, куда пошёл.",
       "13": "*decided to* — to после глагола decide, а не «чтобы».",
       "22": "*went to the park* — to показывает, куда пошёл."
      },
      "why": "«чтобы»: *to return*, *to play*. А went *to the…* — куда; decided *to* — после глагола."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши: составлено ли предложение правильно.",
   "hint": "После decide, hope, plan, refuse, happy, eager, kind of you — to + глагол. «чтобы» — to, без for.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "We decided to go to the concert.",
       "ok": true,
       "why": "decide + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "I hope seeing you soon.",
       "ok": false,
       "why": "После *hope* — to + глагол: I hope *to see* you soon.",
       "brief": "Нужно to see."
      },
      {
       "s": "It was kind of him to help us.",
       "ok": true,
       "why": "kind of him + to — верно.",
       "brief": "Верно."
      },
      {
       "s": "She went out for buy some bread.",
       "ok": false,
       "why": "«чтобы» — просто *to*: She went out *to buy* some bread.",
       "brief": "Нужно to buy."
      },
      {
       "s": "I'm happy to help you.",
       "ok": true,
       "why": "happy + to — верно.",
       "brief": "Верно."
      }
     ],
     "why": "decide, hope, kind of him, happy + to; «чтобы» — to, без for.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "They refused to answer my question.",
        "ok": true,
        "why": "refuse + to — верно.",
        "brief": "Верно."
       },
       {
        "s": "I'm eager starting the course.",
        "ok": false,
        "why": "После *eager* — to + глагол: I'm eager *to start* the course.",
        "brief": "Нужно to start."
       },
       {
        "s": "He takes the bus to get to school.",
        "ok": true,
        "why": "to get = «чтобы добраться» — верно.",
        "brief": "Верно."
       },
       {
        "s": "We plan visiting Rome next year.",
        "ok": false,
        "why": "После *plan* — to + глагол: We plan *to visit* Rome next year.",
        "brief": "Нужно to visit."
       },
       {
        "s": "It's easy to learn this game.",
        "ok": true,
        "why": "It's easy + to — верно.",
        "brief": "Верно."
       }
      ],
      "why": "refuse, eager, plan, It's easy + to; «чтобы» — to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "It was kind of you + to + глагол. «чтобы» — to + глагол.",
   "items": [
    {
     "ru": "Было очень мило с твоей стороны прийти.",
     "words": [
      "it",
      "was",
      "very",
      "kind",
      "of",
      "you",
      "to",
      "come"
     ],
     "extra": [
      "coming"
     ],
     "answer": "It was very kind of you to come.",
     "why": "*kind of you* + to + глагол: *to come*.",
     "extraWhy": {
      "coming": "После *kind of you* -ing не ставят: *to come*."
     },
     "other": "It was very kind of you + to + действие.",
     "retry": {
      "ru": "Было мило с его стороны помочь нам.",
      "words": [
       "it",
       "was",
       "nice",
       "of",
       "him",
       "to",
       "help",
       "us"
      ],
      "extra": [
       "helping"
      ],
      "answer": "It was nice of him to help us.",
      "why": "*nice of him* + to + глагол: *to help*.",
      "extraWhy": {
       "helping": "После *nice of him* -ing не ставят: *to help*."
      },
      "other": "It was nice of him + to + действие + кому."
     }
    },
    {
     "ru": "Я пошёл в магазин, чтобы купить хлеба.",
     "words": [
      "I",
      "went",
      "to",
      "the",
      "shop",
      "to",
      "buy",
      "some",
      "bread"
     ],
     "extra": [
      "for"
     ],
     "answer": "I went to the shop to buy some bread.",
     "why": "«чтобы» — *to*: to the shop *to buy*.",
     "extraWhy": {
      "for": "«чтобы» — просто *to*, без for."
     },
     "other": "Кто + went to + куда + to + что сделать.",
     "retry": {
      "ru": "Она копила деньги, чтобы купить велосипед.",
      "words": [
       "she",
       "saved",
       "money",
       "to",
       "buy",
       "a",
       "bike"
      ],
      "extra": [
       "for"
      ],
      "answer": "She saved money to buy a bike.",
      "why": "«чтобы» — *to*: saved money *to buy*.",
      "extraWhy": {
       "for": "«чтобы» с действием — просто *to*, без for."
      },
      "other": "Кто + saved money + to + что сделать."
     }
    }
   ]
  }
 ]
};
