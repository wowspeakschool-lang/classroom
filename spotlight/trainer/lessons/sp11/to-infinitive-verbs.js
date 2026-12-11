/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-to-infinitive-verbs",
 "grade": 11,
 "group": "10+",
 "module": "Module 3 · Responsibility",
 "topic": "Infinitive / -ing form",
 "title": "to-infinitive: decide to go, happy to help, kind of you to…",
 "video": "10+/10+/13+/Gerunds and infinitives, experiences/06.04 Webinar_13+_Gerunds and infinitives, experiences.mp4",
 "memo": {
  "rule": "После глаголов о *планах и решениях* и после многих *прилагательных* второй глагол идёт с {b:to}: decide {b:to} go, happy {b:to} help.",
  "table": {
   "head": [
    "",
    "После каких слов",
    "Пример"
   ],
   "rows": [
    [
     "Глаголы",
     "*agree, decide, expect, hope, plan, promise, refuse, want*",
     "The thief {b:refused to} answer.\nВор отказался отвечать."
    ],
    [
     "Чувства, удача",
     "*happy, glad, sad, eager, reluctant, willing, lucky*",
     "I was {b:lucky to} find my wallet.\nМне повезло найти кошелёк."
    ],
    [
     "Оценка поступка",
     "It was *kind, nice, clever, silly, rude* + {p:of} you",
     "It was {b:kind of you to} help.\nОчень мило, что ты помог."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He refused answering.",
    "good": "He refused to answer.",
    "why": "После *refuse* — to + глагол."
   },
   {
    "bad": "We decided going home.",
    "good": "We decided to go home.",
    "why": "После *decide* — to + глагол."
   },
   {
    "bad": "It was kind from you to help.",
    "good": "It was kind of you to help.",
    "why": "Говорят *of you*, не from you."
   }
  ],
  "remember": "После этих слов — {b:to} + глагол *без* окончаний: to go, to help (не to going, не to helped).",
  "note": "Отрицание — {r:not} перед to: He promised {r:not} to be late.",
  "examples": [
   {
    "en": "The witness agreed to speak in court.",
    "ru": "Свидетель согласился выступить в суде."
   },
   {
    "en": "We hope to see you again soon.",
    "ru": "Надеемся скоро увидеть тебя снова."
   },
   {
    "en": "Tom was eager to join the volunteer team.",
    "ru": "Том очень хотел попасть в команду волонтёров."
   },
   {
    "en": "It was nice of you to remember my birthday.",
    "ru": "Очень мило, что ты вспомнил о моём дне рождения."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму глагола",
   "hint": "После agree, decide, expect, hope, plan, promise, refuse, want и после happy, lucky, eager… — to + глагол.",
   "items": [
    {
     "q": "The witness agreed ___ in court.",
     "opts": [
      {
       "t": "to speak",
       "ok": true,
       "why": "После *agreed* — to + глагол: to speak."
      },
      {
       "t": "speaking",
       "why": "После *agreed* -ing не ставят. Нужно to + глагол: *to speak*."
      },
      {
       "t": "speak",
       "why": "Здесь не хватает *to*: после *agreed* — *to speak*."
      }
     ],
     "retry": {
      "q": "The man refused ___ the police his name.",
      "opts": [
       {
        "t": "to tell",
        "ok": true,
        "why": "После *refused* — to + глагол: to tell."
       },
       {
        "t": "telling",
        "why": "После *refused* -ing не ставят. Нужно to + глагол: *to tell*."
       },
       {
        "t": "tell",
        "why": "Здесь не хватает *to*: после *refused* — *to tell*."
       }
      ]
     }
    },
    {
     "q": "We were lucky ___ the last bus home.",
     "opts": [
      {
       "t": "to catch",
       "ok": true,
       "why": "После *lucky* — to + глагол: to catch."
      },
      {
       "t": "catching",
       "why": "После *lucky* -ing не ставят. Нужно to + глагол: *to catch*."
      },
      {
       "t": "catch",
       "why": "Здесь не хватает *to*: после *lucky* — *to catch*."
      }
     ],
     "retry": {
      "q": "Tom was eager ___ the volunteer team.",
      "opts": [
       {
        "t": "to join",
        "ok": true,
        "why": "После *eager* — to + глагол: to join."
       },
       {
        "t": "joining",
        "why": "После *eager* -ing не ставят. Нужно to + глагол: *to join*."
       },
       {
        "t": "join",
        "why": "Здесь не хватает *to*: после *eager* — *to join*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Ситуация и реакция",
   "hint": "It was kind / silly / rude *of* you (him, her) *to* … — оценка поступка. happy / lucky *to* … — чувство.",
   "items": [
    {
     "pairs": [
      {
       "l": "Thanks for carrying my bags!",
       "r": "It was kind of you to help me.",
       "why": "Помощь — добрый поступок: It was *kind* of you to help."
      },
      {
       "l": "You left the front door open all night!",
       "r": "It was silly of you to forget.",
       "why": "Забыть закрыть дверь — глупо: It was *silly* of you to forget."
      },
      {
       "l": "He shouted at the old lady.",
       "r": "It was rude of him to do that.",
       "why": "Кричать на пожилую даму — грубо: It was *rude* of him."
      },
      {
       "l": "She solved the puzzle in a minute.",
       "r": "It was clever of her to find the answer so fast.",
       "why": "Быстро решила — умно: It was *clever* of her."
      },
      {
       "l": "We got the last two tickets!",
       "r": "We were lucky to get them.",
       "why": "Последние билеты — повезло: *lucky to* get them."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Thank you for the flowers!",
        "r": "It was nice of you to remember my birthday.",
        "why": "Цветы — приятный поступок: It was *nice* of you to remember."
       },
       {
        "l": "He told the teacher a lie.",
        "r": "It was wrong of him to lie.",
        "why": "Солгать учителю — плохо: It was *wrong* of him to lie."
       },
       {
        "l": "She lent me her notes before the exam.",
        "r": "It was generous of her to share them.",
        "why": "Поделилась конспектами — щедро: *generous* of her to share."
       },
       {
        "l": "I've passed my driving test!",
        "r": "I'm so happy to hear that!",
        "why": "Хорошая новость — радость: *happy to* hear that."
       },
       {
        "l": "The burglar was caught in an hour.",
        "r": "The police were quick to arrive.",
        "why": "Поймали быстро — полиция быстро приехала: *quick to* arrive."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "Впиши to и глагол из скобок (без окончаний).",
   "items": [
    {
     "q": "The police expect ___ (find) the stolen car soon.",
     "answers": [
      "to find"
     ],
     "why": "После *expect* — to + глагол: *to find*.",
     "wrong": [
      {
       "a": [
        "finding"
       ],
       "why": "После *expect* -ing не ставят: *to find*."
      },
      {
       "a": [
        "find"
       ],
       "why": "Не хватает *to*: *to find*."
      }
     ],
     "other": "Впиши to и глагол find.",
     "retry": {
      "q": "Do you plan ___ (study) law at university?",
      "answers": [
       "to study"
      ],
      "why": "После *plan* — to + глагол: *to study*.",
      "wrong": [
       {
        "a": [
         "studying"
        ],
        "why": "После *plan* -ing не ставят: *to study*."
       },
       {
        "a": [
         "study"
        ],
        "why": "Не хватает *to*: *to study*."
       }
      ],
      "other": "Впиши to и глагол study."
     }
    },
    {
     "q": "I'm glad ___ (hear) you're feeling better.",
     "answers": [
      "to hear"
     ],
     "why": "После *glad* — to + глагол: *to hear*.",
     "wrong": [
      {
       "a": [
        "hearing"
       ],
       "why": "После *glad* -ing не ставят: *to hear*."
      },
      {
       "a": [
        "hear"
       ],
       "why": "Не хватает *to*: *to hear*."
      }
     ],
     "other": "Впиши to и глагол hear.",
     "retry": {
      "q": "She was reluctant ___ (talk) about the accident.",
      "answers": [
       "to talk"
      ],
      "why": "После *reluctant* — to + глагол: *to talk*.",
      "wrong": [
       {
        "a": [
         "talking"
        ],
        "why": "После *reluctant* -ing не ставят: *to talk*."
       },
       {
        "a": [
         "talk"
        ],
        "why": "Не хватает *to*: *to talk*."
       }
      ],
      "other": "Впиши to и глагол talk."
     }
    },
    {
     "q": "It was very kind of you ___ (help) the old man.",
     "answers": [
      "to help"
     ],
     "why": "После *kind of you* — to + глагол: *to help*.",
     "wrong": [
      {
       "a": [
        "helping"
       ],
       "why": "После *kind of you* -ing не ставят: *to help*."
      },
      {
       "a": [
        "help"
       ],
       "why": "Не хватает *to*: *to help*."
      }
     ],
     "other": "Впиши to и глагол help.",
     "retry": {
      "q": "It was silly of him ___ (leave) his bike unlocked.",
      "answers": [
       "to leave"
      ],
      "why": "После *silly of him* — to + глагол: *to leave*.",
      "wrong": [
       {
        "a": [
         "leaving"
        ],
        "why": "После *silly of him* -ing не ставят: *to leave*."
       },
       {
        "a": [
         "leave"
        ],
        "why": "Не хватает *to*: *to leave*."
       }
      ],
      "other": "Впиши to и глагол leave."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Найденный кошелёк",
   "hint": "decide, want, hope, agree, promise + to; happy, honest of you + to.",
   "items": [
    {
     "names": [
      "Jake",
      "Amy"
     ],
     "scene": "Эми рассказывает Джейку, что нашла кошелёк.",
     "lines": [
      {
       "who": 0,
       "t": "What happened yesterday, Amy?"
      },
      {
       "who": 1,
       "t": "I found a wallet in the park, so I decided ___ it to the police station.",
       "opts": [
        {
         "t": "to take",
         "ok": true,
         "why": "После *decided* — to + глагол: to take."
        },
        {
         "t": "taking",
         "why": "После *decided* -ing не ставят: *to take*."
        },
        {
         "t": "take",
         "why": "Не хватает *to*: *to take*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! Was there much money in it?"
      },
      {
       "who": 1,
       "t": "Yes, lots. But I didn't want ___ any of it, of course.",
       "opts": [
        {
         "t": "to keep",
         "ok": true,
         "why": "После *want* — to + глагол: to keep."
        },
        {
         "t": "keeping",
         "why": "После *want* -ing не ставят: *to keep*."
        },
        {
         "t": "keep",
         "why": "Не хватает *to*: *to keep*."
        }
       ]
      },
      {
       "who": 0,
       "t": "It was really honest of you ___ that.",
       "opts": [
        {
         "t": "to do",
         "ok": true,
         "why": "После *honest of you* — to + глагол: to do."
        },
        {
         "t": "doing",
         "why": "После *honest of you* -ing не ставят: *to do*."
        },
        {
         "t": "do",
         "why": "Не хватает *to*: *to do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thanks! The owner was very happy ___ it back.",
       "opts": [
        {
         "t": "to get",
         "ok": true,
         "why": "После *happy* — to + глагол: to get."
        },
        {
         "t": "getting",
         "why": "После *happy* -ing не ставят: *to get*."
        },
        {
         "t": "get",
         "why": "Не хватает *to*: *to get*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I bet she was!"
      }
     ],
     "why": "decided to take, want to keep, honest of you to do, happy to get — везде to + глагол.",
     "retry": {
      "names": [
       "Rob",
       "Nina"
      ],
      "scene": "Нина рассказывает Робу о приюте для животных.",
      "lines": [
       {
        "who": 0,
        "t": "Are you still volunteering at the animal shelter, Nina?"
       },
       {
        "who": 1,
        "t": "Yes! I've agreed ___ there every Saturday.",
        "opts": [
         {
          "t": "to work",
          "ok": true,
          "why": "После *agreed* — to + глагол: to work."
         },
         {
          "t": "working",
          "why": "После *agreed* -ing не ставят: *to work*."
         },
         {
          "t": "work",
          "why": "Не хватает *to*: *to work*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Isn't it hard?"
       },
       {
        "who": 1,
        "t": "Sometimes, but I'm always happy ___ the dogs.",
        "opts": [
         {
          "t": "to see",
          "ok": true,
          "why": "После *happy* — to + глагол: to see."
         },
         {
          "t": "seeing",
          "why": "После *happy* -ing не ставят: *to see*."
         },
         {
          "t": "see",
          "why": "Не хватает *to*: *to see*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do they need more people?"
       },
       {
        "who": 1,
        "t": "Yes, they hope ___ ten new volunteers this year.",
        "opts": [
         {
          "t": "to find",
          "ok": true,
          "why": "После *hope* — to + глагол: to find."
         },
         {
          "t": "finding",
          "why": "После *hope* -ing не ставят: *to find*."
         },
         {
          "t": "find",
          "why": "Не хватает *to*: *to find*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then count me in! And I promise ___ late.",
        "opts": [
         {
          "t": "not to be",
          "ok": true,
          "why": "Отрицание — *not* перед to: promise not to be late."
         },
         {
          "t": "not being",
          "why": "После *promise* -ing не ставят: promise *not to be*."
         },
         {
          "t": "to be not",
          "why": "*not* ставят перед to: promise *not to be* late."
         }
        ]
       }
      ],
      "why": "agreed to work, happy to see, hope to find, promise not to be — to + глагол; not — перед to."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни: agree, decide, expect, hope, plan, promise, refuse, want — с to. avoid, deny, mind, suggest — с -ing.",
   "items": [
    {
     "q": "После какого глагола второй глагол НЕ идёт с to?",
     "cards": [
      {
       "t": "avoid",
       "why": "После *avoid* — -ing: avoid going. Остальные — с to.",
       "ok": true
      },
      {
       "t": "decide",
       "why": "*decide* + to: decide to go."
      },
      {
       "t": "hope",
       "why": "*hope* + to: hope to win."
      },
      {
       "t": "refuse",
       "why": "*refuse* + to: refuse to answer."
      },
      {
       "t": "promise",
       "why": "*promise* + to: promise to help."
      }
     ],
     "why": "avoid going — с -ing. decide, hope, refuse, promise — с to.",
     "retry": {
      "q": "После какого глагола второй глагол НЕ идёт с to?",
      "cards": [
       {
        "t": "deny",
        "why": "После *deny* — -ing: deny stealing. Остальные — с to.",
        "ok": true
       },
       {
        "t": "plan",
        "why": "*plan* + to: plan to travel."
       },
       {
        "t": "expect",
        "why": "*expect* + to: expect to pass."
       },
       {
        "t": "agree",
        "why": "*agree* + to: agree to help."
       },
       {
        "t": "want",
        "why": "*want* + to: want to leave."
       }
      ],
      "why": "deny stealing — с -ing. plan, expect, agree, want — с to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Нажми на неверное слово и впиши правильное (можно два слова, например to go).",
   "items": [
    {
     "s": "We decided going to the police station.",
     "bad": 2,
     "fix": [
      "to go"
     ],
     "why": "После *decide* — to + глагол: decided *to go*.",
     "wrong": [
      {
       "a": [
        "go"
       ],
       "why": "Не хватает *to*: decided *to go*."
      }
     ],
     "pick": {
      "1": "*decided* на месте. Ошибка — в форме глагола после него."
     },
     "retry": {
      "s": "The man refused giving his name.",
      "bad": 3,
      "fix": [
       "to give"
      ],
      "why": "После *refuse* — to + глагол: refused *to give*.",
      "wrong": [
       {
        "a": [
         "give"
        ],
        "why": "Не хватает *to*: refused *to give*."
       }
      ],
      "pick": {
       "2": "*refused* на месте. Ошибка — в форме глагола после него."
      }
     }
    },
    {
     "s": "It was kind from you to call me.",
     "bad": 3,
     "fix": [
      "of"
     ],
     "why": "Говорят *kind of you*, не from you.",
     "wrong": [
      {
       "a": [
        "for"
       ],
       "why": "Говорят *kind of you* — «мило с твоей стороны»."
      }
     ],
     "retry": {
      "s": "It was clever from her to bring a map.",
      "bad": 3,
      "fix": [
       "of"
      ],
      "why": "Говорят *clever of her*, не from her.",
      "wrong": [
       {
        "a": [
         "for"
        ],
        "why": "Говорят *clever of her* — «умно с её стороны»."
       }
      ]
     }
    },
    {
     "s": "We were lucky finding a seat on the train.",
     "bad": 3,
     "fix": [
      "to find"
     ],
     "why": "После *lucky* — to + глагол: lucky *to find*.",
     "wrong": [
      {
       "a": [
        "find"
       ],
       "why": "Не хватает *to*: lucky *to find*."
      }
     ],
     "retry": {
      "s": "I'm glad meeting you at last.",
      "bad": 2,
      "fix": [
       "to meet"
      ],
      "why": "После *glad* — to + глагол: glad *to meet*.",
      "wrong": [
       {
        "a": [
         "meet"
        ],
        "why": "Не хватает *to*: glad *to meet*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "to + глагол или -ing?",
   "hint": "agree, decide, expect, hope, plan, promise, refuse, want и прилагательные (glad, eager, kind of you) — to. avoid, deny, mind, suggest, it's no use, can't help и предлоги — -ing.",
   "items": [
    {
     "cols": [
      "+ to + глагол",
      "+ -ing"
     ],
     "cards": [
      {
       "t": "decide",
       "c": 0,
       "why": "decide *to* go."
      },
      {
       "t": "promise",
       "c": 0,
       "why": "promise *to* help."
      },
      {
       "t": "eager",
       "c": 0,
       "why": "eager *to* start."
      },
      {
       "t": "It was kind of you",
       "c": 0,
       "why": "It was kind of you *to* come."
      },
      {
       "t": "avoid",
       "c": 1,
       "why": "avoid go*ing*."
      },
      {
       "t": "deny",
       "c": 1,
       "why": "deny steal*ing*."
      },
      {
       "t": "it's no use",
       "c": 1,
       "why": "it's no use cry*ing*."
      },
      {
       "t": "look forward to",
       "c": 1,
       "why": "look forward to see*ing* — здесь to предлог."
      }
     ],
     "why": "С to: decide, promise, eager, kind of you. С -ing: avoid, deny, it's no use, look forward to.",
     "retry": {
      "cols": [
       "+ to + глагол",
       "+ -ing"
      ],
      "cards": [
       {
        "t": "expect",
        "c": 0,
        "why": "expect *to* pass."
       },
       {
        "t": "plan",
        "c": 0,
        "why": "plan *to* travel."
       },
       {
        "t": "glad",
        "c": 0,
        "why": "glad *to* hear."
       },
       {
        "t": "willing",
        "c": 0,
        "why": "willing *to* help."
       },
       {
        "t": "suggest",
        "c": 1,
        "why": "suggest go*ing*."
       },
       {
        "t": "mind",
        "c": 1,
        "why": "mind wait*ing*."
       },
       {
        "t": "can't help",
        "c": 1,
        "why": "can't help laugh*ing*."
       },
       {
        "t": "object to",
        "c": 1,
        "why": "object to pay*ing* — здесь to предлог."
       }
      ],
      "why": "С to: expect, plan, glad, willing. С -ing: suggest, mind, can't help, object to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "Начни так, как просят, и поставь to + глагол. Не забудь поменять I → he / she, you → me.",
   "items": [
    {
     "src": "'I'll help you,' Ben said to me.",
     "task": "Начни с Ben promised …",
     "answers": [
      "Ben promised to help me."
     ],
     "why": "После *promise* — to + глагол: Ben promised to help me.",
     "wrong": [
      {
       "a": [
        "Ben promised helping me."
       ],
       "why": "После *promise* -ing не ставят: *to help*."
      },
      {
       "a": [
        "Ben promised to help you."
       ],
       "why": "Бен обещал помочь *мне*: you → me."
      }
     ],
     "other": "Ben promised to …",
     "retry": {
      "src": "'OK, I'll drive you to the station,' Dad said to me.",
      "task": "Начни с Dad agreed …",
      "answers": [
       "Dad agreed to drive me to the station."
      ],
      "why": "После *agree* — to + глагол: Dad agreed to drive me to the station.",
      "wrong": [
       {
        "a": [
         "Dad agreed driving me to the station."
        ],
        "why": "После *agree* -ing не ставят: *to drive*."
       },
       {
        "a": [
         "Dad agreed to drive you to the station."
        ],
        "why": "Папа отвезёт *меня*: you → me."
       }
      ],
      "other": "Dad agreed to …"
     }
    },
    {
     "src": "'I won't tell you my name,' the man said to us.",
     "task": "Начни с The man refused …",
     "answers": [
      "The man refused to tell us his name."
     ],
     "why": "После *refuse* — to + глагол: The man refused to tell us his name.",
     "wrong": [
      {
       "a": [
        "The man refused telling us his name."
       ],
       "why": "После *refuse* -ing не ставят: *to tell*."
      },
      {
       "a": [
        "The man refused to tell us my name."
       ],
       "why": "Имя его: my → *his*."
      }
     ],
     "other": "The man refused to …",
     "retry": {
      "src": "'I'll be home by ten,' said Kate.",
      "task": "Начни с Kate promised …",
      "answers": [
       "Kate promised to be home by ten."
      ],
      "why": "После *promise* — to + глагол: Kate promised to be home by ten.",
      "wrong": [
       {
        "a": [
         "Kate promised being home by ten."
        ],
        "why": "После *promise* -ing не ставят: *to be*."
       }
      ],
      "other": "Kate promised to …"
     }
    },
    {
     "src": "You helped me. That was kind.",
     "task": "Начни с It was kind of you …",
     "answers": [
      "It was kind of you to help me."
     ],
     "why": "It was kind *of you to* help me.",
     "wrong": [
      {
       "a": [
        "It was kind for you to help me."
       ],
       "why": "Говорят *of you*, не for you."
      },
      {
       "a": [
        "It was kind of you helping me."
       ],
       "why": "После kind of you — *to* + глагол: to help."
      }
     ],
     "other": "It was kind of you to …",
     "retry": {
      "src": "You forgot your passport. That was silly.",
      "task": "Начни с It was silly of you …",
      "answers": [
       "It was silly of you to forget your passport."
      ],
      "why": "It was silly *of you to* forget your passport.",
      "wrong": [
       {
        "a": [
         "It was silly for you to forget your passport."
        ],
        "why": "Говорят *of you*, не for you."
       },
       {
        "a": [
         "It was silly of you forgetting your passport."
        ],
        "why": "После silly of you — *to* + глагол: to forget."
       }
      ],
      "other": "It was silly of you to …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После agree, decide, expect, hope, plan, promise, refuse, want и после прилагательных — to + глагол.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The suspect refused to answer any questions.",
       "ok": true,
       "why": "Верно: refuse + to.",
       "brief": "Да: refused to answer."
      },
      {
       "s": "We hope seeing you again soon.",
       "ok": false,
       "why": "После *hope* — to: We hope *to see* you again soon.",
       "brief": "Нужно: hope to see."
      },
      {
       "s": "It was nice of you to call.",
       "ok": true,
       "why": "Верно: nice of you to + глагол.",
       "brief": "Да: nice of you to call."
      },
      {
       "s": "I'm eager to start my new job.",
       "ok": true,
       "why": "Верно: eager + to.",
       "brief": "Да: eager to start."
      },
      {
       "s": "They planned visiting the museum.",
       "ok": false,
       "why": "После *plan* — to: They planned *to visit* the museum.",
       "brief": "Нужно: planned to visit."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "refuse, hope, plan, eager, nice of you — после всех to + глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "He decided to become a police officer.",
        "ok": true,
        "why": "Верно: decide + to.",
        "brief": "Да: decided to become."
       },
       {
        "s": "I expect hearing from you soon.",
        "ok": false,
        "why": "После *expect* — to: I expect *to hear* from you soon.",
        "brief": "Нужно: expect to hear."
       },
       {
        "s": "You were lucky to escape!",
        "ok": true,
        "why": "Верно: lucky + to.",
        "brief": "Да: lucky to escape."
       },
       {
        "s": "It was rude of him to interrupt.",
        "ok": true,
        "why": "Верно: rude of him to + глагол.",
        "brief": "Да: rude of him to interrupt."
       },
       {
        "s": "She wants joining the club.",
        "ok": false,
        "why": "После *want* — to: She wants *to join* the club.",
        "brief": "Нужно: wants to join."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "decide, expect, want, lucky, rude of him — после всех to + глагол."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "После agree, decide и прилагательных — to + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Свидетель согласился помочь полиции.",
     "words": [
      "The",
      "witness",
      "agreed",
      "to",
      "help",
      "the",
      "police"
     ],
     "extra": [
      "helping"
     ],
     "extraWhy": {
      "helping": "После *agree* -ing не ставят: *to help*."
     },
     "answer": "The witness agreed to help the police.",
     "why": "После *agree* — to + глагол: agreed to help.",
     "other": "Начни с The witness agreed …",
     "retry": {
      "ru": "Они решили сообщить о краже.",
      "words": [
       "They",
       "decided",
       "to",
       "report",
       "the",
       "theft"
      ],
      "extra": [
       "reporting"
      ],
      "extraWhy": {
       "reporting": "После *decide* -ing не ставят: *to report*."
      },
      "answer": "They decided to report the theft.",
      "why": "После *decide* — to + глагол: decided to report.",
      "other": "Начни с They decided …"
     }
    },
    {
     "ru": "Очень мило с твоей стороны, что ты пришёл.",
     "words": [
      "It",
      "was",
      "very",
      "kind",
      "of",
      "you",
      "to",
      "come"
     ],
     "extra": [
      "for"
     ],
     "extraWhy": {
      "for": "Говорят *of you*, не for you."
     },
     "answer": "It was very kind of you to come.",
     "why": "It was kind *of you to* come.",
     "other": "Начни с It was very kind …",
     "retry": {
      "ru": "Мне было грустно услышать эту новость.",
      "words": [
       "I",
       "was",
       "sad",
       "to",
       "hear",
       "the",
       "news"
      ],
      "extra": [
       "hearing"
      ],
      "extraWhy": {
       "hearing": "После *sad* -ing не ставят: *to hear*."
      },
      "answer": "I was sad to hear the news.",
      "why": "После *sad* — to + глагол: sad to hear.",
      "other": "Начни с I was sad …"
     }
    }
   ]
  }
 ]
};
