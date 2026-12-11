/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reporting-verbs-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reporting verbs",
 "title": "Reporting verbs: He denied taking it. She explained how to… I wondered where…",
 "memo": {
  "rule": "Ещё три модели пересказа: глагол ({p:+ предлог}) + {o:-ing}; глагол + {g:that} + предложение; {b:explain / wonder} + вопросительное слово.",
  "tables": [
   {
    "title": "Глагол (+ предлог) + -ing",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:deny}\nотрицать",
      "\"I didn't take it!\" → He {b:denied} {o:taking} it.\nОн отрицал, что взял это."
     ],
     [
      "{b:admit}\nпризнаться",
      "\"Yes, I ate it.\" → She {b:admitted} {o:eating} it.\nОна призналась, что съела это."
     ],
     [
      "{b:apologise} {p:for}\nизвиниться за",
      "\"Sorry I'm late.\" → She {b:apologised} {p:for} {o:being} late.\nОна извинилась за опоздание."
     ],
     [
      "{b:accuse} *sb* {p:of}\nобвинить в",
      "\"You cheated!\" → He {b:accused} *me* {p:of} {o:cheating}.\nОн обвинил меня в жульничестве."
     ],
     [
      "{b:insist} {p:on}\nнастоять на",
      "\"I'll pay!\" → Dad {b:insisted} {p:on} {o:paying}.\nПапа настоял на том, чтобы заплатить самому."
     ],
     [
      "{b:boast} {p:about}\nхвастаться",
      "He {b:boasted} {p:about} {o:winning}.\nОн хвастался победой."
     ]
    ]
   },
   {
    "title": "Глагол + that",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:explain, claim,\npromise, complain}",
      "She {b:explained} {g:that} the road was closed.\nОна объяснила, что дорога закрыта."
     ],
     [
      "{b:inform} *sb*\nсообщить",
      "They {b:informed} *us* {g:that} the bus had left.\nНам сообщили, что автобус ушёл."
     ]
    ]
   },
   {
    "title": "explain / wonder + вопросительное слово",
    "head": [
     "Глагол",
     "Пример"
    ],
    "rows": [
     [
      "{b:explain} {p:to} *sb*",
      "He {b:explained} {p:to} *us* how {g:to light} a fire.\nОн объяснил нам, как разжечь костёр."
     ],
     [
      "{b:wonder}\nзадаваться вопросом",
      "I {b:wondered} where the path {o:was}.\nЯ думал: где же тропа?\nI {b:wondered} whether {g:to call} home.\nЯ думал, позвонить ли домой."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He denied to take the money.",
    "good": "He denied taking the money.",
    "why": "После *deny* — *-ing*."
   },
   {
    "bad": "He explained me how to do it.",
    "good": "He explained to me how to do it.",
    "why": "*explain* {p:to} sb — с to."
   },
   {
    "bad": "I wondered where was the path.",
    "good": "I wondered where the path was.",
    "why": "После wonder — прямой порядок слов."
   }
  ],
  "remember": "После предлога ({p:of, for, on, about}) — всегда {o:-ing}. *Объяснить кому* — {b:explain} {p:to} *sb*.",
  "note": "Перед to + глагол после wonder ставят *whether*, а не if: I wondered {g:whether to} go.",
  "examples": [
   {
    "en": "The boy denied breaking the window.",
    "ru": "Мальчик отрицал, что разбил окно."
   },
   {
    "en": "Our guide insisted on carrying the heavy bag.",
    "ru": "Наш гид настоял на том, чтобы самому нести тяжёлую сумку."
   },
   {
    "en": "The instructor explained to us how to read a compass.",
    "ru": "Инструктор объяснил нам, как пользоваться компасом."
   },
   {
    "en": "We wondered how to get back to the camp.",
    "ru": "Мы не знали, как вернуться в лагерь."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Какой предлог?",
   "hint": "accuse sb *of*, apologise *for*, insist *on* — после предлога всегда -ing.",
   "items": [
    {
     "cols": [
      "of",
      "for",
      "on"
     ],
     "cards": [
      {
       "t": "accused me … cheating",
       "c": 0,
       "why": "*accuse sb of*: accused me of cheating."
      },
      {
       "t": "apologised … being late",
       "c": 1,
       "why": "*apologise for*: apologised for being late."
      },
      {
       "t": "insisted … paying",
       "c": 2,
       "why": "*insist on*: insisted on paying."
      },
      {
       "t": "accused him … lying",
       "c": 0,
       "why": "*accuse sb of*: accused him of lying."
      },
      {
       "t": "apologised … forgetting my birthday",
       "c": 1,
       "why": "*apologise for*: apologised for forgetting."
      },
      {
       "t": "insisted … helping us",
       "c": 2,
       "why": "*insist on*: insisted on helping."
      }
     ],
     "why": "accuse sb of, apologise for, insist on + -ing.",
     "retry": {
      "cols": [
       "of",
       "for",
       "on"
      ],
      "cards": [
       {
        "t": "accused the boy … stealing",
        "c": 0,
        "why": "*accuse sb of*: accused the boy of stealing."
       },
       {
        "t": "apologised … waking us up",
        "c": 1,
        "why": "*apologise for*: apologised for waking us up."
       },
       {
        "t": "insisted … carrying the bags",
        "c": 2,
        "why": "*insist on*: insisted on carrying."
       },
       {
        "t": "accused her … breaking it",
        "c": 0,
        "why": "*accuse sb of*: accused her of breaking it."
       },
       {
        "t": "apologised … shouting",
        "c": 1,
        "why": "*apologise for*: apologised for shouting."
       },
       {
        "t": "insisted … driving us home",
        "c": 2,
        "why": "*insist on*: insisted on driving."
       }
      ],
      "why": "accuse sb of, apologise for, insist on + -ing."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После *apologise for, accuse sb of, insist on, admit* — глагол с -ing.",
   "items": [
    {
     "q": "\"I'm sorry I broke your torch,\" said Ben. → Ben apologised ___ my torch.",
     "opts": [
      {
       "t": "for breaking",
       "ok": true,
       "why": "*apologise for* + -ing: apologised for breaking."
      },
      {
       "t": "to break",
       "why": "После *apologise* не ставят to + глагол. Нужно *for breaking*."
      },
      {
       "t": "for break",
       "why": "После предлога *for* — форма *-ing*: for breaking."
      }
     ],
     "retry": {
      "q": "\"Sorry I didn't call you,\" said Mia. → Mia apologised ___ me.",
      "opts": [
       {
        "t": "for not calling",
        "ok": true,
        "why": "*apologise for* + -ing; «что не позвонила» — *for not calling*."
       },
       {
        "t": "to not call",
        "why": "После *apologise* не ставят to + глагол. Нужно *for not calling*."
       },
       {
        "t": "for not call",
        "why": "После предлога *for* — форма *-ing*: for not calling."
       }
      ]
     }
    },
    {
     "q": "\"You cheated in the race!\" Sue said to Pete. → Sue accused Pete ___ in the race.",
     "opts": [
      {
       "t": "of cheating",
       "ok": true,
       "why": "*accuse sb of* + -ing: accused Pete of cheating."
      },
      {
       "t": "for cheating",
       "why": "С *accuse* предлог *of*, а не for: accused Pete of cheating."
      },
      {
       "t": "to cheat",
       "why": "После *accuse sb* — *of* + -ing: of cheating."
      }
     ],
     "retry": {
      "q": "\"I'll pay for the pizza, no arguments!\" said Dad. → Dad insisted ___ for the pizza.",
      "opts": [
       {
        "t": "on paying",
        "ok": true,
        "why": "*insist on* + -ing: insisted on paying."
       },
       {
        "t": "to pay",
        "why": "После *insist* не ставят to + глагол. Нужно *on paying*."
       },
       {
        "t": "for paying",
        "why": "С *insist* предлог *on*, а не for: insisted on paying."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Заблудились!",
   "hint": "После *wonder* — прямой порядок; *whether to* (не if to). *explain to sb how to …*; explain + that.",
   "items": [
    {
     "names": [
      "Noah",
      "Daisy"
     ],
     "scene": "Дейзи рассказывает Ною, как её группа заблудилась в походе.",
     "lines": [
      {
       "who": 0,
       "t": "So what happened on the hike?"
      },
      {
       "who": 1,
       "t": "We lost the path. For a minute I wondered ___.",
       "opts": [
        {
         "t": "where we were",
         "ok": true,
         "why": "После *wonder* — прямой порядок: where *we were*."
        },
        {
         "t": "where were we",
         "why": "Это порядок вопроса. После wonder — *where we were*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Mark said he knew the way, but I wondered ___ believe him.",
       "opts": [
        {
         "t": "whether to",
         "ok": true,
         "why": "*wonder whether to* + глагол — «думала, верить ли»."
        },
        {
         "t": "if to",
         "why": "Перед *to* + глагол ставят только *whether*, не if."
        }
       ]
      },
      {
       "who": 0,
       "t": "And did you find the way?"
      },
      {
       "who": 1,
       "t": "Yes! A farmer explained ___ to the road.",
       "opts": [
        {
         "t": "to us how to get",
         "ok": true,
         "why": "*explain to sb how to …*: explained to us how to get."
        },
        {
         "t": "us how to get",
         "why": "*explain* без «кому» напрямую: нужно *to us*."
        }
       ]
      },
      {
       "who": 1,
       "t": "He also explained ___ dangerous after dark.",
       "opts": [
        {
         "t": "that the path was",
         "ok": true,
         "why": "*explain that* + предложение: that the path was dangerous."
        },
        {
         "t": "that was the path",
         "why": "После *explain* «кому» без to не ставят: нужно *to us*."
        }
       ]
      }
     ],
     "why": "wonder + прямой порядок / whether to; explain to sb how to; explain that …",
     "retry": {
      "names": [
       "Ruby",
       "Sam"
      ],
      "scene": "Сэм рассказывает Руби о первом уроке на каяке.",
      "lines": [
       {
        "who": 0,
        "t": "How was your kayak lesson?"
       },
       {
        "who": 1,
        "t": "At first I wondered ___ hold the paddle.",
        "opts": [
         {
          "t": "how to",
          "ok": true,
          "why": "*wonder how to* + глагол — «не знал, как держать»."
         },
         {
          "t": "how I to",
          "why": "После *how* — либо *to + глагол*, либо *I should*. Нужно *how to hold*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then the instructor explained ___ turn the kayak.",
        "opts": [
         {
          "t": "to us how to",
          "ok": true,
          "why": "*explain to sb how to …*: explained to us how to turn."
         },
         {
          "t": "us how to",
          "why": "После *explain* «кому» без to не ставят: нужно *to us*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you fall in?"
       },
       {
        "who": 1,
        "t": "No, but I wondered ___ fall in all the time!",
        "opts": [
         {
          "t": "whether I would",
          "ok": true,
          "why": "После *whether* — прямой порядок: *I would*."
         },
         {
          "t": "whether would I",
          "why": "После *whether* — прямой порядок: *I would*, не would I."
         }
        ]
       },
       {
        "who": 1,
        "t": "She explained ___ the water was only one metre deep there.",
        "opts": [
         {
          "t": "that",
          "ok": true,
          "why": "*explain that* + предложение."
         },
         {
          "t": "what",
          "why": "*what* — «что именно?», вопрос. Здесь сообщение — *that*."
         }
        ]
       }
      ],
      "why": "wonder how to / whether + прямой порядок; explain to sb how to; explain that …"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужной форме",
   "hint": "После *deny* — -ing. *boast* — с предлогом *about / of* + -ing.",
   "items": [
    {
     "q": "\"I didn't take your phone!\" said Kate. → Kate denied ___ (take) my phone.",
     "answers": [
      "taking",
      "having taken"
     ],
     "why": "*deny* + -ing: denied taking.",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "После *deny* не ставят to + глагол: denied *taking*."
      },
      {
       "a": [
        "take"
       ],
       "why": "После *deny* нужна форма *-ing*: taking."
      },
      {
       "a": [
        "not taking"
       ],
       "why": "*deny* уже значит «отрицать, что сделал» — not не нужно: denied *taking*."
      }
     ],
     "other": "Впиши глагол с -ing.",
     "retry": {
      "q": "\"I didn't break the window!\" said the boy. → The boy denied ___ (break) the window.",
      "answers": [
       "breaking",
       "having broken"
      ],
      "why": "*deny* + -ing: denied breaking.",
      "wrong": [
       {
        "a": [
         "to break"
        ],
        "why": "После *deny* не ставят to + глагол: denied *breaking*."
       },
       {
        "a": [
         "break"
        ],
        "why": "После *deny* нужна форма *-ing*: breaking."
       },
       {
        "a": [
         "not breaking"
        ],
        "why": "*deny* уже значит «отрицать, что сделал» — not не нужно: denied *breaking*."
       }
      ],
      "other": "Впиши глагол с -ing."
     }
    },
    {
     "q": "\"We've got the best team in the school!\" said Joe. → Joe boasted ___ (have) the best team in the school.",
     "answers": [
      "about having",
      "of having"
     ],
     "why": "*boast about / of* + -ing: boasted about having.",
     "wrong": [
      {
       "a": [
        "having"
       ],
       "why": "Нужен предлог: boasted *about* having."
      },
      {
       "a": [
        "to have"
       ],
       "why": "После *boast* — предлог + -ing: about having."
      }
     ],
     "other": "Впиши предлог и глагол с -ing.",
     "retry": {
      "q": "\"I'm the fastest runner in the class!\" said Pete. → Pete boasted ___ (be) the fastest runner in the class.",
      "answers": [
       "about being",
       "of being"
      ],
      "why": "*boast about / of* + -ing: boasted about being.",
      "wrong": [
       {
        "a": [
         "being"
        ],
        "why": "Нужен предлог: boasted *about* being."
       },
       {
        "a": [
         "to be"
        ],
        "why": "После *boast* — предлог + -ing: about being."
       }
      ],
      "other": "Впиши предлог и глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Закончи предложение",
   "hint": "accuse sb *of*, apologise *for*, insist *on* + -ing; deny + -ing; explain + that / how to.",
   "items": [
    {
     "pairs": [
      {
       "l": "He accused me",
       "r": "of lying.",
       "why": "*accuse sb of* + -ing."
      },
      {
       "l": "She apologised",
       "r": "for being late.",
       "why": "*apologise for* + -ing."
      },
      {
       "l": "They insisted",
       "r": "on helping us.",
       "why": "*insist on* + -ing."
      },
      {
       "l": "He denied",
       "r": "breaking the vase.",
       "why": "*deny* + -ing, без предлога."
      },
      {
       "l": "She explained",
       "r": "that the bus had left.",
       "why": "*explain that* + предложение."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The guard accused the man",
        "r": "of stealing a bike.",
        "why": "*accuse sb of* + -ing."
       },
       {
        "l": "The neighbours complained",
        "r": "about the loud music.",
        "why": "*complain about* + существительное или -ing."
       },
       {
        "l": "Mum insisted",
        "r": "on driving us to school.",
        "why": "*insist on* + -ing."
       },
       {
        "l": "The boy admitted",
        "r": "eating all the biscuits.",
        "why": "*admit* + -ing."
       },
       {
        "l": "The guide explained",
        "r": "how to read a compass.",
        "why": "*explain how to* + глагол."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "*inform sb that / explain that* + предложение со сдвигом. После *wonder* — прямой порядок.",
   "items": [
    {
     "src": "\"The road is closed because of the snow,\" the police officer told us.",
     "task": "Перескажи с inform: The police officer informed us that …",
     "answers": [
      "The police officer informed us that the road was closed because of the snow."
     ],
     "why": "*inform sb that* + сдвиг: is → *was*.",
     "wrong": [
      {
       "a": [
        "The police officer informed us that the road is closed because of the snow."
       ],
       "why": "После informed время сдвигается: is → *was*."
      },
      {
       "a": [
        "The police officer informed us that was the road closed because of the snow."
       ],
       "why": "После *that* — обычный порядок: the road *was* closed."
      }
     ],
     "other": "Начни: The police officer informed us that the road …",
     "retry": {
      "src": "\"The bus has already left,\" the driver said.",
      "task": "Перескажи с explain: The driver explained that …",
      "answers": [
       "The driver explained that the bus had already left."
      ],
      "why": "*explain that* + сдвиг: has left → *had left*.",
      "wrong": [
       {
        "a": [
         "The driver explained that the bus has already left."
        ],
        "why": "После explained время сдвигается: has left → *had left*."
       },
       {
        "a": [
         "The driver explained us that the bus had already left."
        ],
        "why": "*explain* не ставят с «кому» напрямую. Здесь просто: explained that …"
       }
      ],
      "other": "Начни: The driver explained that the bus …"
     }
    },
    {
     "src": "Ann thought: \"Where is my passport?\"",
     "task": "Перескажи с wonder: Ann wondered where …",
     "answers": [
      "Ann wondered where her passport was."
     ],
     "why": "После *wonder* — прямой порядок: where *her passport was*.",
     "wrong": [
      {
       "a": [
        "Ann wondered where was her passport."
       ],
       "why": "Это порядок вопроса. После wonder — *her passport was*."
      },
      {
       "a": [
        "Ann wondered where her passport is."
       ],
       "why": "После wondered время сдвигается: is → *was*."
      },
      {
       "a": [
        "Ann wondered where my passport was."
       ],
       "why": "Аня думала о своём паспорте: *my* → *her*."
      }
     ],
     "other": "Начни: Ann wondered where her passport …",
     "retry": {
      "src": "Tom thought: \"Why is the shop closed?\"",
      "task": "Перескажи с wonder: Tom wondered why …",
      "answers": [
       "Tom wondered why the shop was closed."
      ],
      "why": "После *wonder* — прямой порядок: why *the shop was* closed.",
      "wrong": [
       {
        "a": [
         "Tom wondered why was the shop closed."
        ],
        "why": "Это порядок вопроса. После wonder — *the shop was* closed."
       },
       {
        "a": [
         "Tom wondered why the shop is closed."
        ],
        "why": "После wondered время сдвигается: is → *was*."
       }
      ],
      "other": "Начни: Tom wondered why the shop …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь предлог (of / for / on) и -ing; explain *to* sb; после wonder — прямой порядок.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "He denied stealing the money.",
       "ok": true,
       "why": "Всё верно: *deny* + -ing.",
       "brief": "denied stealing."
      },
      {
       "s": "She apologised for forgetting my birthday.",
       "ok": true,
       "why": "Всё верно: *apologise for* + -ing.",
       "brief": "apologised for forgetting."
      },
      {
       "s": "They accused him for lying.",
       "ok": false,
       "why": "С *accuse* предлог *of*: accused him *of* lying.",
       "brief": "accused him of lying."
      },
      {
       "s": "He explained me how to use the compass.",
       "ok": false,
       "why": "*explain to sb*: explained *to me* how to use.",
       "brief": "explained to me."
      },
      {
       "s": "I wondered whether to call the police.",
       "ok": true,
       "why": "Всё верно: *wonder whether to* + глагол.",
       "brief": "wondered whether to."
      },
      {
       "s": "She insisted to pay for dinner.",
       "ok": false,
       "why": "*insist on* + -ing: insisted *on paying*.",
       "brief": "insisted on paying."
      }
     ],
     "why": "deny + -ing; apologise for, accuse sb of, insist on + -ing; explain to sb; wonder whether to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The boy admitted breaking the window.",
        "ok": true,
        "why": "Всё верно: *admit* + -ing.",
        "brief": "admitted breaking."
       },
       {
        "s": "She complained about the noise.",
        "ok": true,
        "why": "Всё верно: *complain about* + существительное.",
        "brief": "complained about."
       },
       {
        "s": "He denied to eat the cake.",
        "ok": false,
        "why": "После *deny* — -ing: denied *eating* the cake.",
        "brief": "denied eating."
       },
       {
        "s": "The teacher explained to us how to do the task.",
        "ok": true,
        "why": "Всё верно: *explain to sb how to*.",
        "brief": "explained to us how to."
       },
       {
        "s": "I wondered what should I wear.",
        "ok": false,
        "why": "После *wonder* — прямой порядок: what *I should* wear (или what to wear).",
        "brief": "what I should wear."
       },
       {
        "s": "They boasted about winning the match.",
        "ok": true,
        "why": "Всё верно: *boast about* + -ing.",
        "brief": "boasted about winning."
       }
      ],
      "why": "deny, admit + -ing; complain / boast about; explain to sb how to; wonder + прямой порядок."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "*explain to sb* — с to. После предлога (for, on, of) — глагол с -ing.",
   "items": [
    {
     "s": "The coach explained us how to tie the rope.",
     "bad": 3,
     "fix": [
      "to us"
     ],
     "why": "*explain to sb*: explained *to us* how to tie.",
     "wrong": [
      {
       "a": [
        "for us"
       ],
       "why": "С *explain* предлог *to*: explained to us."
      }
     ],
     "pick": {
      "4": "*how to tie* — верно. Ошибка раньше."
     },
     "retry": {
      "s": "Our teacher explained them how to find north.",
      "bad": 3,
      "fix": [
       "to them"
      ],
      "why": "*explain to sb*: explained *to them* how to find.",
      "wrong": [
       {
        "a": [
         "for them"
        ],
        "why": "С *explain* предлог *to*: explained to them."
       }
      ],
      "pick": {
       "4": "*how to find* — верно. Ошибка раньше."
      }
     }
    },
    {
     "s": "Lisa apologised for be rude.",
     "bad": 3,
     "fix": [
      "being"
     ],
     "why": "После предлога *for* — -ing: apologised for being rude.",
     "wrong": [
      {
       "a": [
        "to be"
       ],
       "why": "После *for* не ставят to + глагол: for *being*."
      }
     ],
     "pick": {
      "2": "*for* — верно: apologise for. Ошибка дальше."
     },
     "retry": {
      "s": "The man insisted on pay the bill.",
      "bad": 4,
      "fix": [
       "paying"
      ],
      "why": "После предлога *on* — -ing: insisted on paying.",
      "wrong": [
       {
        "a": [
         "to pay"
        ],
        "why": "После *on* не ставят to + глагол: on *paying*."
       }
      ],
      "pick": {
       "3": "*on* — верно: insist on. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "deny и suggest — без предлога: denied taking, suggested going. Остальные — с предлогом.",
   "items": [
    {
     "q": "После четырёх глаголов перед -ing нужен предлог. Какой глагол лишний?",
     "cards": [
      {
       "t": "deny",
       "ok": true,
       "why": "*deny* — без предлога: denied taking it. Он лишний."
      },
      {
       "t": "apologise",
       "why": "*apologise for* + -ing."
      },
      {
       "t": "insist",
       "why": "*insist on* + -ing."
      },
      {
       "t": "accuse sb",
       "why": "*accuse sb of* + -ing."
      },
      {
       "t": "complain",
       "why": "*complain about* + -ing."
      }
     ],
     "why": "deny + -ing; apologise for, insist on, accuse sb of, complain about + -ing.",
     "retry": {
      "q": "После четырёх глаголов перед -ing нужен предлог. Какой глагол лишний?",
      "cards": [
       {
        "t": "suggest",
        "ok": true,
        "why": "*suggest* — без предлога: suggested going. Он лишний."
       },
       {
        "t": "boast",
        "why": "*boast about / of* + -ing."
       },
       {
        "t": "insist",
        "why": "*insist on* + -ing."
       },
       {
        "t": "apologise",
        "why": "*apologise for* + -ing."
       },
       {
        "t": "accuse sb",
        "why": "*accuse sb of* + -ing."
       }
      ],
      "why": "suggest + -ing; boast about, insist on, apologise for, accuse sb of + -ing."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "*explain to sb how to* + глагол; *wonder where to* + глагол. Одно слово лишнее.",
   "items": [
    {
     "ru": "Он объяснил нам, как разжечь костёр.",
     "words": [
      "he",
      "explained",
      "to",
      "us",
      "how",
      "to",
      "light",
      "a",
      "fire"
     ],
     "extra": [
      "that"
     ],
     "answer": "He explained to us how to light a fire.",
     "why": "*explain to sb how to* + глагол.",
     "extraWhy": {
      "that": "Перед *how* слово that не нужно: explained to us how to light."
     },
     "wrong": [],
     "other": "Начни: He explained to us how …",
     "retry": {
      "ru": "Я думал, где поставить палатку.",
      "words": [
       "I",
       "wondered",
       "where",
       "to",
       "put",
       "the",
       "tent"
      ],
      "extra": [
       "if"
      ],
      "answer": "I wondered where to put the tent.",
      "why": "*wonder where to* + глагол.",
      "extraWhy": {
       "if": "После *wondered* здесь нужно *where*, а if не нужен: wondered where to put."
      },
      "wrong": [],
      "other": "Начни: I wondered where …"
     }
    }
   ]
  }
 ]
};
