/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-bare-infinitive",
 "grade": 10,
 "group": "10+",
 "module": "Module 2 · Living & Spending",
 "topic": "Infinitive / -ing form",
 "title": "Глагол без to: must pay, had better hurry, would rather stay; dare, help (to)",
 "memo": {
  "rule": "После модальных глаголов, *had better* и *would rather* второй глагол идёт {r:без to}: You must {b:pay}, You'd better {b:hurry}, I'd rather {b:stay}. После *help* — как хочешь, с to или без. У *dare* — зависит от смысла.",
  "table": {
   "title": "Глагол без to",
   "head": [
    "",
    "Слова",
    "Пример"
   ],
   "rows": [
    [
     "*модальные*",
     "{p:can, could, may, might, must, should, will, would}",
     "You {p:can} {b:pay} by card.\nМожно заплатить картой."
    ],
    [
     "*совет: «лучше бы…»*",
     "{p:had better} ('d better)",
     "You{p:'d better} {b:hurry}.\nТебе лучше поторопиться."
    ],
    [
     "*«я бы лучше…»*",
     "{p:would rather} ('d rather)",
     "I{p:'d rather} {b:stay} in than {b:go} out.\nЯ бы лучше остался дома, чем пошёл гулять."
    ],
    [
     "*помочь*",
     "{p:help} + кто + {b:(to)} V",
     "Dad helped me {b:(to) choose} a bike.\nПапа помог мне выбрать велосипед."
    ]
   ]
  },
  "tables": [
   {
    "title": "dare — с to или без?",
    "head": [
     "",
     "Как",
     "Пример"
    ],
    "rows": [
     [
      "*осмелиться*",
      "{g:с to или без}",
      "He didn't {p:dare} {b:(to) ask}.\nОн не осмелился спросить."
     ],
     [
      "*угроза, возмущение*",
      "{r:без to}",
      "{p:How dare} you {b:read} my diary!\nКак ты смеешь читать мой дневник!\n{p:Don't you dare} {b:touch} it!\nТолько попробуй это тронуть!"
     ],
     [
      "*вызов: «слабо?»*",
      "{g:с to}",
      "I {p:dare} you {b:to jump} in the lake!\nСлабо прыгнуть в озеро?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to pay at the till.",
    "good": "You must pay at the till.",
    "why": "После модальных глаголов to не ставят."
   },
   {
    "bad": "You'd better to save some money.",
    "good": "You'd better save some money.",
    "why": "После *had better* — глагол без to."
   },
   {
    "bad": "I'd rather to stay at home.",
    "good": "I'd rather stay at home.",
    "why": "После *would rather* — глагол без to."
   }
  ],
  "remember": "Исключения с to: {p:ought} {b:to} save, {p:have} {b:to} pay (должен). Остальные модальные — {r:без to}.",
  "note": "«Лучше не…» — not после better / rather: You'd better *not* be late. I'd rather *not* go.",
  "examples": [
   {
    "en": "You should keep the receipt.",
    "ru": "Тебе стоит сохранить чек."
   },
   {
    "en": "We'd better leave now or we'll miss the bus.",
    "ru": "Нам лучше выйти сейчас, а то опоздаем на автобус."
   },
   {
    "en": "I'd rather save my money than spend it on sweets.",
    "ru": "Я бы лучше копил деньги, чем тратил их на сладости."
   },
   {
    "en": "Can you help me carry these bags?",
    "ru": "Поможешь мне донести эти сумки?"
   },
   {
    "en": "How dare you take my phone!",
    "ru": "Как ты смеешь брать мой телефон!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После модальных глаголов, *had better* и *would rather* — глагол без to.",
   "items": [
    {
     "q": "You ___ by card or in cash.",
     "opts": [
      {
       "t": "can pay",
       "ok": true,
       "why": "После *can* — глагол без to: can *pay*."
      },
      {
       "t": "can to pay",
       "why": "После модальных глаголов to не ставят: can *pay*."
      },
      {
       "t": "can paying",
       "why": "После *can* -ing не ставят: can *pay*."
      }
     ],
     "retry": {
      "q": "Customers ___ their receipts.",
      "opts": [
       {
        "t": "should keep",
        "ok": true,
        "why": "После *should* — глагол без to: should *keep*."
       },
       {
        "t": "should to keep",
        "why": "После модальных глаголов to не ставят: should *keep*."
       },
       {
        "t": "should keeping",
        "why": "После *should* -ing не ставят: should *keep*."
       }
      ]
     }
    },
    {
     "q": "You'd better ___ before the shops close.",
     "opts": [
      {
       "t": "hurry",
       "ok": true,
       "why": "После *had better* — глагол без to: *hurry*."
      },
      {
       "t": "to hurry",
       "why": "После *had better* to не ставят: *hurry*."
      },
      {
       "t": "hurrying",
       "why": "После *had better* -ing не ставят: *hurry*."
      }
     ],
     "retry": {
      "q": "It's late. We'd better ___ a taxi.",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "После *had better* — глагол без to: *take*."
       },
       {
        "t": "to take",
        "why": "После *had better* to не ставят: *take*."
       },
       {
        "t": "taking",
        "why": "После *had better* -ing не ставят: *take*."
       }
      ]
     }
    },
    {
     "q": "I'd rather ___ my money than spend it on sweets.",
     "opts": [
      {
       "t": "save",
       "ok": true,
       "why": "После *would rather* — глагол без to: *save*."
      },
      {
       "t": "to save",
       "why": "После *would rather* to не ставят: *save*."
      },
      {
       "t": "saving",
       "why": "После *would rather* -ing не ставят: *save*."
      }
     ],
     "retry": {
      "q": "Jo would rather ___ at home tonight.",
      "opts": [
       {
        "t": "stay",
        "ok": true,
        "why": "После *would rather* — глагол без to: *stay*."
       },
       {
        "t": "to stay",
        "why": "После *would rather* to не ставят: *stay*."
       },
       {
        "t": "staying",
        "why": "После *would rather* -ing не ставят: *stay*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без?",
   "hint": "Модальные глаголы, had better, would rather — без to. ought, have (= должен), want, decide — с to.",
   "items": [
    {
     "cols": [
      "+ глагол без to",
      "+ to + глагол"
     ],
     "why": "Без to — после модальных, *had better*, *would rather*. С to — *ought to*, *have to*, *want to*.",
     "cards": [
      {
       "t": "You must …",
       "c": 0,
       "why": "*must* — модальный: must pay, без to."
      },
      {
       "t": "You'd better …",
       "c": 0,
       "why": "*had better* — без to: you'd better hurry."
      },
      {
       "t": "I'd rather …",
       "c": 0,
       "why": "*would rather* — без to: I'd rather stay."
      },
      {
       "t": "You ought …",
       "c": 1,
       "why": "*ought* — исключение: ought *to* save."
      },
      {
       "t": "You have … (= должен)",
       "c": 1,
       "why": "*have to* = «должен»: have *to* pay."
      },
      {
       "t": "I want …",
       "c": 1,
       "why": "*want* — обычный глагол: want *to* buy."
      }
     ],
     "retry": {
      "cols": [
       "+ глагол без to",
       "+ to + глагол"
      ],
      "why": "Без to — после модальных, *had better*, *would rather*. С to — *ought to*, *have to*, *decide to*.",
      "cards": [
       {
        "t": "You should …",
        "c": 0,
        "why": "*should* — модальный: should keep, без to."
       },
       {
        "t": "She might …",
        "c": 0,
        "why": "*might* — модальный: might come, без to."
       },
       {
        "t": "We'd rather …",
        "c": 0,
        "why": "*would rather* — без to: we'd rather walk."
       },
       {
        "t": "We ought …",
        "c": 1,
        "why": "*ought* — исключение: ought *to* help."
       },
       {
        "t": "She has … (= должна)",
        "c": 1,
        "why": "*has to* = «должна»: has *to* work."
       },
       {
        "t": "We decided …",
        "c": 1,
        "why": "*decide* — обычный глагол: decided *to* go."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "hint": "После модальных, *had better*, *would rather* — глагол без to. После *help* можно и так, и так.",
   "items": [
    {
     "q": "You shouldn't ___ (spend) all your pocket money at once.",
     "answers": [
      "spend"
     ],
     "why": "После *shouldn't* — глагол без to: *spend*.",
     "wrong": [
      {
       "a": [
        "to spend"
       ],
       "why": "После модальных глаголов to не ставят: *spend*."
      },
      {
       "a": [
        "spending"
       ],
       "why": "После shouldn't -ing не ставят: *spend*."
      }
     ],
     "other": "Нужен глагол без to: spend.",
     "retry": {
      "q": "You may ___ (try) on three items at a time.",
      "answers": [
       "try"
      ],
      "why": "После *may* — глагол без to: *try*.",
      "wrong": [
       {
        "a": [
         "to try"
        ],
        "why": "После модальных глаголов to не ставят: *try*."
       },
       {
        "a": [
         "trying"
        ],
        "why": "После may -ing не ставят: *try*."
       }
      ],
      "other": "Нужен глагол без to: try."
     }
    },
    {
     "q": "We'd better not ___ (be) late for the film.",
     "answers": [
      "be"
     ],
     "why": "После *had better not* — глагол без to: *be*.",
     "wrong": [
      {
       "a": [
        "to be"
       ],
       "why": "После had better to не ставят: *be*."
      },
      {
       "a": [
        "being"
       ],
       "why": "После had better -ing не ставят: *be*."
      }
     ],
     "other": "Нужен глагол без to: be.",
     "retry": {
      "q": "You'd better ___ (keep) the receipt.",
      "answers": [
       "keep"
      ],
      "why": "После *had better* — глагол без to: *keep*.",
      "wrong": [
       {
        "a": [
         "to keep"
        ],
        "why": "После had better to не ставят: *keep*."
       },
       {
        "a": [
         "keeping"
        ],
        "why": "После had better -ing не ставят: *keep*."
       }
      ],
      "other": "Нужен глагол без to: keep."
     }
    },
    {
     "q": "I'd rather ___ (walk) than take the bus.",
     "answers": [
      "walk"
     ],
     "why": "После *would rather* — глагол без to: *walk*.",
     "wrong": [
      {
       "a": [
        "to walk"
       ],
       "why": "После would rather to не ставят: *walk*."
      },
      {
       "a": [
        "walking"
       ],
       "why": "После would rather -ing не ставят: *walk*."
      }
     ],
     "other": "Нужен глагол без to: walk.",
     "retry": {
      "q": "Kate would rather ___ (buy) one good coat than three cheap ones.",
      "answers": [
       "buy"
      ],
      "why": "После *would rather* — глагол без to: *buy*.",
      "wrong": [
       {
        "a": [
         "to buy"
        ],
        "why": "После would rather to не ставят: *buy*."
       },
       {
        "a": [
         "buying"
        ],
        "why": "После would rather -ing не ставят: *buy*."
       }
      ],
      "other": "Нужен глагол без to: buy."
     }
    },
    {
     "q": "My brother helped me ___ (choose) a new phone.",
     "answers": [
      "choose",
      "to choose"
     ],
     "why": "После *help* + кто — глагол с to или без: helped me *(to) choose*. Оба варианта верны.",
     "wrong": [
      {
       "a": [
        "choosing"
       ],
       "why": "После help -ing не ставят: helped me *(to) choose*."
      }
     ],
     "other": "Нужен глагол: choose или to choose.",
     "retry": {
      "q": "Can you help me ___ (carry) these bags?",
      "answers": [
       "carry",
       "to carry"
      ],
      "why": "После *help* + кто — глагол с to или без: help me *(to) carry*. Оба варианта верны.",
      "wrong": [
       {
        "a": [
         "carrying"
        ],
        "why": "После help -ing не ставят: help me *(to) carry*."
       }
      ],
      "other": "Нужен глагол: carry или to carry."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Брат и сестра",
   "hint": "*How dare you / Don't you dare* — без to. *dare* «осмелиться» — с to или без. *had better* — без to.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма застала младшего брата со своим телефоном.",
     "lines": [
      {
       "who": 0,
       "t": "Jack! How dare you ___ my phone!",
       "opts": [
        {
         "t": "take",
         "ok": true,
         "why": "*How dare you* — возмущение, глагол без to: *take*."
        },
        {
         "t": "to take",
         "why": "После *How dare you* to не ставят: *take*."
        },
        {
         "t": "taking",
         "why": "После *How dare you* -ing не ставят: *take*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry! I just wanted to check the time."
      },
      {
       "who": 0,
       "t": "Don't you dare ___ it again!",
       "opts": [
        {
         "t": "touch",
         "ok": true,
         "why": "*Don't you dare* — угроза, глагол без to: *touch*."
        },
        {
         "t": "to touch",
         "why": "В угрозе *Don't you dare* to не ставят: *touch*."
        },
        {
         "t": "touching",
         "why": "После *dare* -ing не ставят: *touch*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, OK. By the way, can you lend me £10? I didn't dare ___ Mum.",
       "opts": [
        {
         "t": "to ask",
         "ok": true,
         "why": "*dare* «осмелиться» — с to или без: didn't dare *(to) ask*. Здесь с to — тоже верно."
        },
        {
         "t": "asking",
         "why": "После *dare* -ing не ставят: didn't dare *(to) ask*."
        },
        {
         "t": "asked",
         "why": "После *didn't dare* — простая форма: *(to) ask*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No way! You'd better ___ Mum yourself.",
       "opts": [
        {
         "t": "ask",
         "ok": true,
         "why": "После *had better* — глагол без to: *ask*."
        },
        {
         "t": "to ask",
         "why": "После had better to не ставят: *ask*."
        },
        {
         "t": "asking",
         "why": "После had better -ing не ставят: *ask*."
        }
       ]
      }
     ],
     "why": "Угроза и возмущение (*How dare you, Don't you dare*) — без to. «Осмелиться» — dare (to). *had better* — без to.",
     "retry": {
      "names": [
       "Ben",
       "Liz"
      ],
      "scene": "Бен и Лиз на озере. Вода холодная.",
      "lines": [
       {
        "who": 0,
        "t": "Liz, I dare you ___ into the lake!",
        "opts": [
         {
          "t": "to jump",
          "ok": true,
          "why": "*I dare you* — вызов, «слабо?»: глагол с to — *to jump*."
         },
         {
          "t": "jump",
          "why": "В вызове *I dare you* нужно to: *to jump*."
         },
         {
          "t": "jumping",
          "why": "После *dare* -ing не ставят: *to jump*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No way! The water's freezing. I'd rather ___ on the beach.",
        "opts": [
         {
          "t": "sit",
          "ok": true,
          "why": "После *would rather* — глагол без to: *sit*."
         },
         {
          "t": "to sit",
          "why": "После would rather to не ставят: *sit*."
         },
         {
          "t": "sitting",
          "why": "После would rather -ing не ставят: *sit*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then help me ___ my sunglasses. I've lost them.",
        "opts": [
         {
          "t": "find",
          "ok": true,
          "why": "После *help* + кто — с to или без: help me *(to) find*. Здесь без to — тоже верно."
         },
         {
          "t": "finding",
          "why": "После help -ing не ставят: help me *(to) find*."
         },
         {
          "t": "found",
          "why": "После help me — простая форма: *(to) find*."
         }
        ]
       },
       {
        "who": 1,
        "t": "They're on your head! You'd better ___ more careful.",
        "opts": [
         {
          "t": "be",
          "ok": true,
          "why": "После *had better* — глагол без to: *be*."
         },
         {
          "t": "to be",
          "why": "После had better to не ставят: *be*."
         },
         {
          "t": "being",
          "why": "После had better -ing не ставят: *be*."
         }
        ]
       }
      ],
      "why": "Вызов (*I dare you*) — с to. *had better*, *would rather* — без to. *help* — с to или без."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Совет → *You'd better* + V. Предпочтение → *I'd rather* + V. «Лучше не» → *better not*. Сокращения ('d, had, would) засчитаем.",
   "items": [
    {
     "src": "It's a good idea for you to save some money for the holidays.",
     "task": "Используй had better: You …",
     "answers": [
      "You'd better save some money for the holidays.",
      "You had better save some money for the holidays."
     ],
     "why": "Совет: *You'd better* + глагол без to: You'd better *save*.",
     "wrong": [
      {
       "a": [
        "You'd better to save some money for the holidays.",
        "You had better to save some money for the holidays."
       ],
       "why": "После had better to не ставят: You'd better *save*."
      },
      {
       "a": [
        "You'd better saving some money for the holidays.",
        "You had better saving some money for the holidays."
       ],
       "why": "После had better -ing не ставят: You'd better *save*."
      }
     ],
     "other": "Схема: You'd better + глагол …",
     "retry": {
      "src": "It's a good idea for you to take an umbrella.",
      "task": "Используй had better: You …",
      "answers": [
       "You'd better take an umbrella.",
       "You had better take an umbrella."
      ],
      "why": "Совет: *You'd better* + глагол без to: You'd better *take*.",
      "wrong": [
       {
        "a": [
         "You'd better to take an umbrella.",
         "You had better to take an umbrella."
        ],
        "why": "После had better to не ставят: You'd better *take*."
       },
       {
        "a": [
         "You'd better taking an umbrella.",
         "You had better taking an umbrella."
        ],
        "why": "После had better -ing не ставят: You'd better *take*."
       }
      ],
      "other": "Схема: You'd better + глагол …"
     }
    },
    {
     "src": "I'd prefer to stay at home tonight.",
     "task": "Используй would rather: I …",
     "answers": [
      "I'd rather stay at home tonight.",
      "I would rather stay at home tonight.",
      "I'd rather stay home tonight.",
      "I would rather stay home tonight."
     ],
     "why": "*I'd rather* + глагол без to: I'd rather *stay*.",
     "wrong": [
      {
       "a": [
        "I'd rather to stay at home tonight.",
        "I would rather to stay at home tonight."
       ],
       "why": "После would rather to не ставят: I'd rather *stay*."
      },
      {
       "a": [
        "I'd rather staying at home tonight.",
        "I would rather staying at home tonight."
       ],
       "why": "После would rather -ing не ставят: I'd rather *stay*."
      }
     ],
     "other": "Схема: I'd rather + глагол …",
     "retry": {
      "src": "I'd prefer to walk to school today.",
      "task": "Используй would rather: I …",
      "answers": [
       "I'd rather walk to school today.",
       "I would rather walk to school today."
      ],
      "why": "*I'd rather* + глагол без to: I'd rather *walk*.",
      "wrong": [
       {
        "a": [
         "I'd rather to walk to school today.",
         "I would rather to walk to school today."
        ],
        "why": "После would rather to не ставят: I'd rather *walk*."
       },
       {
        "a": [
         "I'd rather walking to school today.",
         "I would rather walking to school today."
        ],
        "why": "После would rather -ing не ставят: I'd rather *walk*."
       }
      ],
      "other": "Схема: I'd rather + глагол …"
     }
    },
    {
     "src": "It's a bad idea for you to be late.",
     "task": "Используй had better not: You …",
     "answers": [
      "You'd better not be late.",
      "You had better not be late."
     ],
     "why": "«Лучше не» — *better not* + глагол: You'd better *not be* late.",
     "wrong": [
      {
       "a": [
        "You'd better don't be late.",
        "You had better don't be late."
       ],
       "why": "don't здесь не ставят. Просто *not*: You'd better not be late."
      },
      {
       "a": [
        "You'd not better be late.",
        "You hadn't better be late."
       ],
       "why": "*not* ставят после better: You'd better *not* be late."
      }
     ],
     "other": "Схема: You'd better not + глагол …",
     "retry": {
      "src": "It's a bad idea for you to spend all your money.",
      "task": "Используй had better not: You …",
      "answers": [
       "You'd better not spend all your money.",
       "You had better not spend all your money."
      ],
      "why": "«Лучше не» — *better not* + глагол: You'd better *not spend* all your money.",
      "wrong": [
       {
        "a": [
         "You'd better don't spend all your money.",
         "You had better don't spend all your money."
        ],
        "why": "don't здесь не ставят. Просто *not*: You'd better not spend…"
       },
       {
        "a": [
         "You'd not better spend all your money.",
         "You hadn't better spend all your money."
        ],
        "why": "*not* ставят после better: You'd better *not* spend…"
       }
      ],
      "other": "Схема: You'd better not + глагол …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глаголы без to",
   "hint": "Ищи глагол сразу после модального, *had better* или *would rather*. Глаголы после want to, have to, what to — с to, их не отмечай.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят без to после модальных глаголов, had better и would rather.",
     "text": "Lucy can't decide what to wear. Her mum says, \"You'd better hurry. We have to leave at six.\" Lucy would rather stay at home, but she must go to the party.",
     "ok": [
      2,
      11,
      21,
      27
     ],
     "notes": {
      "5": "what *to wear* — здесь to есть.",
      "15": "have *to leave* — после have to глагол с to."
     },
     "why": "Без to: can't *decide*, 'd better *hurry*, would rather *stay*, must *go*. А *to wear* и *to leave* — с to.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят без to после модальных глаголов, had better и would rather.",
      "text": "Max wants to buy new trainers. Dad says, \"You should save your money. You might need it later.\" Max would rather spend it now, but he'd better listen to Dad.",
      "ok": [
       10,
       15,
       21,
       27
      ],
      "notes": {
       "3": "wants *to buy* — после want глагол с to."
      },
      "why": "Без to: should *save*, might *need*, would rather *spend*, 'd better *listen*. А *to buy* — с to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После модальных, *had better*, *would rather*, *How dare you / Don't you dare* — простой глагол, без to и без -ing.",
   "items": [
    {
     "s": "You must showing your ticket at the door.",
     "bad": 2,
     "fix": [
      "show"
     ],
     "why": "После *must* — глагол без to: must *show*.",
     "wrong": [
      {
       "a": [
        "to show"
       ],
       "why": "После модальных глаголов to не ставят: *show*."
      }
     ],
     "pick": {
      "1": "*must* стоит правильно — ошибка в глаголе после него.",
      "4": "*ticket* стоит правильно."
     },
     "retry": {
      "s": "We can paying by card here.",
      "bad": 2,
      "fix": [
       "pay"
      ],
      "why": "После *can* — глагол без to: can *pay*.",
      "wrong": [
       {
        "a": [
         "to pay"
        ],
        "why": "После модальных глаголов to не ставят: *pay*."
       }
      ],
      "pick": {
       "1": "*can* стоит правильно — ошибка в глаголе после него.",
       "4": "*card* стоит правильно."
      }
     }
    },
    {
     "s": "You'd better not going out alone.",
     "bad": 3,
     "fix": [
      "go"
     ],
     "why": "После *had better not* — глагол без to: *go*.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После had better to не ставят: *go*."
      }
     ],
     "pick": {
      "1": "*better* стоит правильно — ошибка в глаголе.",
      "2": "*not* стоит правильно: «лучше не»."
     },
     "retry": {
      "s": "I'd rather staying at home tonight.",
      "bad": 2,
      "fix": [
       "stay"
      ],
      "why": "После *would rather* — глагол без to: *stay*.",
      "wrong": [
       {
        "a": [
         "to stay"
        ],
        "why": "После would rather to не ставят: *stay*."
       }
      ],
      "pick": {
       "1": "*rather* стоит правильно — ошибка в глаголе после него.",
       "4": "*home* стоит правильно."
      }
     }
    },
    {
     "s": "Don't you dare touching my laptop!",
     "bad": 3,
     "fix": [
      "touch"
     ],
     "why": "Угроза *Don't you dare* — глагол без to: *touch*.",
     "wrong": [
      {
       "a": [
        "to touch"
       ],
       "why": "В угрозе *Don't you dare* to не ставят: *touch*."
      }
     ],
     "pick": {
      "2": "*dare* стоит правильно — ошибка в глаголе после него.",
      "5": "*laptop* стоит правильно."
     },
     "retry": {
      "s": "How dare you reading my messages!",
      "bad": 3,
      "fix": [
       "read"
      ],
      "why": "Возмущение *How dare you* — глагол без to: *read*.",
      "wrong": [
       {
        "a": [
         "to read"
        ],
        "why": "После *How dare you* to не ставят: *read*."
       }
      ],
      "pick": {
       "1": "*dare* стоит правильно — ошибка в глаголе после него.",
       "5": "*messages* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Без to: модальные, had better, would rather, угроза с dare. С to: вызов I dare you to… С to или без: help, dare «осмелиться».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "После модальных, had better, would rather — без to. После help и dare «осмелиться» — можно и так, и так. Вызов I dare you — с to.",
     "rows": [
      {
       "s": "You must to wear a school uniform.",
       "ok": false,
       "why": "После *must* to не ставят: You must *wear*…",
       "brief": "Нужно must wear."
      },
      {
       "s": "We'd better hurry.",
       "ok": true,
       "why": "had better + глагол без to — верно.",
       "brief": "Верно."
      },
      {
       "s": "Can you help me to carry this box?",
       "ok": true,
       "why": "help + to + глагол — тоже верно (можно и без to).",
       "brief": "Верно: help (to)."
      },
      {
       "s": "I'd rather to stay in.",
       "ok": false,
       "why": "После *would rather* to не ставят: I'd rather *stay* in.",
       "brief": "Нужно rather stay."
      },
      {
       "s": "I dare you to jump into the pool!",
       "ok": true,
       "why": "Вызов *I dare you* — с to, верно.",
       "brief": "Верно: dare you to."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "После модальных, had better, would rather — без to. После help и dare «осмелиться» — можно и так, и так. Угроза Don't you dare — без to.",
      "rows": [
       {
        "s": "You should to save money.",
        "ok": false,
        "why": "После *should* to не ставят: You should *save* money.",
        "brief": "Нужно should save."
       },
       {
        "s": "She helped me choose a present.",
        "ok": true,
        "why": "help + глагол без to — тоже верно (можно и с to).",
        "brief": "Верно: help (to)."
       },
       {
        "s": "You'd better not be late.",
        "ok": true,
        "why": "had better not + глагол — верно.",
        "brief": "Верно."
       },
       {
        "s": "Don't you dare to touch my bag!",
        "ok": false,
        "why": "В угрозе *Don't you dare* to не ставят: Don't you dare *touch*…",
        "brief": "Нужно dare touch."
       },
       {
        "s": "He didn't dare to ask for more money.",
        "ok": true,
        "why": "dare «осмелиться» — с to или без, верно.",
        "brief": "Верно: dare (to)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "hint": "had better — «лучше бы»; would rather — «я бы лучше»; How dare you — возмущение; I dare you to — вызов.",
   "items": [
    {
     "pairs": [
      {
       "l": "You'd better hurry.",
       "r": "Тебе лучше поторопиться.",
       "why": "*had better* — совет: «тебе лучше…»."
      },
      {
       "l": "I'd rather walk.",
       "r": "Я бы лучше пошёл пешком.",
       "why": "*would rather* — «я бы лучше…»."
      },
      {
       "l": "How dare you!",
       "r": "Как ты смеешь!",
       "why": "*How dare you* — возмущение."
      },
      {
       "l": "I dare you to jump!",
       "r": "Слабо прыгнуть?",
       "why": "*I dare you to* — вызов."
      },
      {
       "l": "He didn't dare ask.",
       "r": "Он не осмелился спросить.",
       "why": "*dare* — «осмелиться»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You'd better not tell Mum.",
        "r": "Лучше не говори маме.",
        "why": "*had better not* — «лучше не…»."
       },
       {
        "l": "I'd rather stay in.",
        "r": "Я бы лучше осталась дома.",
        "why": "*would rather* — «я бы лучше…»."
       },
       {
        "l": "Don't you dare touch it!",
        "r": "Только попробуй это тронуть!",
        "why": "*Don't you dare* — угроза."
       },
       {
        "l": "I dare you to sing!",
        "r": "Слабо спеть?",
        "why": "*I dare you to* — вызов."
       },
       {
        "l": "She didn't dare say no.",
        "r": "Она не осмелилась отказать.",
        "why": "*dare* — «осмелиться»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. После *had better* и *would rather* — глагол без to.",
   "items": [
    {
     "ru": "Тебе лучше не тратить все деньги сразу.",
     "words": [
      "You'd",
      "better",
      "not",
      "spend",
      "all",
      "your",
      "money",
      "at",
      "once"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После had better to не ставят: better not *spend*."
     },
     "answer": "You'd better not spend all your money at once.",
     "why": "*had better not* + глагол без to: You'd better not *spend*…",
     "other": "Начни с You'd better not …",
     "retry": {
      "ru": "Тебе лучше взять с собой зонт.",
      "words": [
       "You'd",
       "better",
       "take",
       "an",
       "umbrella",
       "with",
       "you"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После had better to не ставят: better *take*."
      },
      "answer": "You'd better take an umbrella with you.",
      "why": "*had better* + глагол без to: You'd better *take*…",
      "other": "Начни с You'd better …"
     }
    },
    {
     "ru": "Я бы лучше осталась дома, чем пошла по магазинам.",
     "words": [
      "I'd",
      "rather",
      "stay",
      "at",
      "home",
      "than",
      "go",
      "shopping"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После would rather to не ставят: rather *stay* … than *go*."
     },
     "answer": "I'd rather stay at home than go shopping.",
     "why": "*would rather* + глагол без to … *than* + глагол без to.",
     "other": "Начни с I'd rather …",
     "retry": {
      "ru": "Он бы лучше пошёл пешком, чем поехал на автобусе.",
      "words": [
       "He'd",
       "rather",
       "walk",
       "than",
       "take",
       "the",
       "bus"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После would rather to не ставят: rather *walk* … than *take*."
      },
      "answer": "He'd rather walk than take the bus.",
      "why": "*would rather* + глагол без to … *than* + глагол без to.",
      "other": "Начни с He'd rather …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Почти все модальные глаголы — без to. Исключения: *ought to*, *have to*.",
   "items": [
    {
     "q": "После четырёх слов глагол идёт без to. После одного — с to. Найди его.",
     "why": "*ought* — исключение: You ought *to* save money. Остальные — без to.",
     "cards": [
      {
       "t": "You ought …",
       "ok": true,
       "why": "Лишнее: ought *to* save — с to."
      },
      {
       "t": "You must …",
       "why": "Подходит: must save — без to."
      },
      {
       "t": "You should …",
       "why": "Подходит: should save — без to."
      },
      {
       "t": "You'd better …",
       "why": "Подходит: 'd better save — без to."
      },
      {
       "t": "You can …",
       "why": "Подходит: can save — без to."
      }
     ],
     "retry": {
      "q": "После четырёх слов глагол идёт без to. После одного — с to. Найди его.",
      "why": "*have* в значении «должен» — с to: You have *to* pay. Остальные — без to.",
      "cards": [
       {
        "t": "You have … (= должен)",
        "ok": true,
        "why": "Лишнее: have *to* pay — с to."
       },
       {
        "t": "You might …",
        "why": "Подходит: might pay — без to."
       },
       {
        "t": "I'd rather …",
        "why": "Подходит: 'd rather pay — без to."
       },
       {
        "t": "You will …",
        "why": "Подходит: will pay — без to."
       },
       {
        "t": "You could …",
        "why": "Подходит: could pay — без to."
       }
      ]
     }
    }
   ]
  }
 ]
};
