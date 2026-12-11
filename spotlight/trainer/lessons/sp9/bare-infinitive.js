/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-bare-infinitive",
 "grade": 9,
 "group": "10+",
 "module": "Module 2 · Life & Living",
 "topic": "Infinitive / -ing form",
 "title": "Инфинитив без to: had better, would rather, help, dare",
 "memo": {
  "rule": "Иногда глагол идёт *без to*: после *can, must, should*, после *had better* и *would rather*. После *help* — можно и с *to*, и без. У *dare* всё зависит от смысла. А если два действия соединены *and / or*, второй *to* обычно не повторяют.",
  "table": {
   "head": [
    "Модель",
    "Пример"
   ],
   "rows": [
    [
     "can, must, should…\n+ V",
     "You {p:should} {b:ask} the neighbours.\nТебе стоит спросить соседей."
    ],
    [
     "{p:had better} + V\nлучше бы (совет)",
     "You'{p:d better} {b:hurry}.\nТебе лучше поторопиться."
    ],
    [
     "{p:would rather} + V\nя бы лучше",
     "I'{p:d rather} {b:stay} in.\nЯ бы лучше остался дома."
    ],
    [
     "{p:help} + ({o:to}) V\nи так, и так",
     "Help me ({o:to}) {b:carry} it.\nПомоги мне это донести."
    ]
   ]
  },
  "tables": [
   {
    "title": "dare — смелость, угроза, вызов",
    "head": [
     "Смысл",
     "Пример"
    ],
    "rows": [
     [
      "осмелиться\n{o:to} — можно и без",
      "I don't dare ({o:to}) {b:tell} Mum.\nЯ не решаюсь сказать маме."
     ],
     [
      "угроза\n{r:без to}",
      "Don't you dare {b:touch} my phone!\nТолько посмей тронуть мой телефон!"
     ],
     [
      "вызов «слабо?»\n{g:с to}",
      "I dare you {g:to jump} in!\nСлабо прыгнуть?"
     ]
    ]
   },
   {
    "title": "Два действия через and / or",
    "head": [
     "Связка",
     "Пример"
    ],
    "rows": [
     [
      "{p:and}",
      "I want to stay in {p:and} {b:watch} a film.\nХочу остаться дома и посмотреть фильм."
     ],
     [
      "{p:or}",
      "Do you want to walk {p:or} {b:take} the bus?\nПойдёшь пешком или поедешь на автобусе?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You'd better to go home.",
    "good": "You'd better go home.",
    "why": "После *had better* — без to."
   },
   {
    "bad": "I'd rather staying in.",
    "good": "I'd rather stay in.",
    "why": "После *would rather* — начальная форма."
   },
   {
    "bad": "You'd better don't be late.",
    "good": "You'd better not be late.",
    "why": "Отрицание: *had better not* + V."
   }
  ],
  "remember": "*'d better* = had better (совет), *'d rather* = would rather (я бы лучше). После обоих — V без to, отрицание — *not* + V: You'd better *not be* late.",
  "note": "*How dare you…!* — «Как ты смеешь…!», тоже без to: How dare you *read* my diary! Второй to после and / or повторить не ошибка, но обычно так не говорят.",
  "examples": [
   {
    "en": "You'd better turn your music down — the neighbours are complaining.",
    "ru": "Сделай-ка музыку потише — соседи жалуются."
   },
   {
    "en": "I'd rather live in a cottage than in a block of flats.",
    "ru": "Я бы лучше жил в коттедже, чем в многоэтажке."
   },
   {
    "en": "Can you help me (to) move the sofa?",
    "ru": "Поможешь мне передвинуть диван?"
   },
   {
    "en": "Don't you dare open my door without knocking!",
    "ru": "Только попробуй открыть мою дверь без стука!"
   },
   {
    "en": "We decided to sell our flat and move to the country.",
    "ru": "Мы решили продать квартиру и переехать в деревню."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "После *had better* и *would rather* — V без to. Отрицание: *had better not* + V.",
   "items": [
    {
     "q": "It's getting dark. You'd better ___ home now.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "После *had better* — V без to: You'd better *go*."
      },
      {
       "t": "to go",
       "why": "После *had better* частицу *to* не ставим: *go*."
      },
      {
       "t": "going",
       "why": "После *had better* — начальная форма, без -ing: *go*."
      }
     ],
     "retry": {
      "q": "The floor is wet. You'd better ___ careful.",
      "opts": [
       {
        "t": "be",
        "ok": true,
        "why": "После *had better* — V без to: You'd better *be* careful."
       },
       {
        "t": "to be",
        "why": "После *had better* частицу *to* не ставим: *be*."
       },
       {
        "t": "being",
        "why": "После *had better* — начальная форма, без -ing: *be*."
       }
      ]
     }
    },
    {
     "q": "I'd rather ___ in a quiet village than in a big noisy city.",
     "opts": [
      {
       "t": "live",
       "ok": true,
       "why": "После *would rather* — V без to: I'd rather *live*."
      },
      {
       "t": "to live",
       "why": "После *would rather* частицу *to* не ставим: *live*."
      },
      {
       "t": "living",
       "why": "После *would rather* — начальная форма, без -ing: *live*."
      }
     ],
     "retry": {
      "q": "It's raining. We'd rather ___ the bus than walk.",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "После *would rather* — V без to: We'd rather *take*."
       },
       {
        "t": "to take",
        "why": "После *would rather* частицу *to* не ставим: *take*."
       },
       {
        "t": "taking",
        "why": "После *would rather* — начальная форма, без -ing: *take*."
       }
      ]
     }
    },
    {
     "q": "You'd better ___ late for dinner — Grandma's coming!",
     "opts": [
      {
       "t": "not be",
       "ok": true,
       "why": "Отрицание: *had better not* + V: You'd better *not be* late."
      },
      {
       "t": "not to be",
       "why": "После *had better not* частицу *to* не ставим: *not be*."
      },
      {
       "t": "don't be",
       "why": "*don't* здесь не нужно. Отрицание — просто *not*: You'd better *not be*."
      }
     ],
     "retry": {
      "q": "You'd better ___ the neighbours' dog — it bites!",
      "opts": [
       {
        "t": "not touch",
        "ok": true,
        "why": "Отрицание: *had better not* + V: You'd better *not touch*."
       },
       {
        "t": "not to touch",
        "why": "После *had better not* частицу *to* не ставим: *not touch*."
       },
       {
        "t": "don't touch",
        "why": "*don't* здесь не нужно. Отрицание — просто *not*: You'd better *not touch*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму. Если подходят два варианта — впиши любой.",
   "hint": "После *must, should, can* — V без to. После *help* — можно с to и без. *dare*: вызов («слабо?») — с to, угроза («только посмей!») — без to.",
   "items": [
    {
     "q": "Could you help me ___ (move) the sofa?",
     "answers": [
      "move",
      "to move"
     ],
     "why": "После *help* — V с to или без: *move* и *to move* — оба верно.",
     "wrong": [
      {
       "a": [
        "moving"
       ],
       "why": "После *help* -ing не ставим: *move* или *to move*."
      }
     ],
     "other": "Нужна начальная форма глагола (с to или без).",
     "retry": {
      "q": "My older brother helped me ___ (paint) my room.",
      "answers": [
       "paint",
       "to paint"
      ],
      "why": "После *help* — V с to или без: *paint* и *to paint* — оба верно.",
      "wrong": [
       {
        "a": [
         "painting"
        ],
        "why": "После *help* -ing не ставим: *paint* или *to paint*."
       },
       {
        "a": [
         "painted"
        ],
        "why": "Прошедшее время уже показано в *helped*. Дальше — начальная форма: *paint* или *to paint*."
       }
      ],
      "other": "Нужна начальная форма глагола (с to или без)."
     }
    },
    {
     "q": "You must ___ (switch) off the lights when you leave the room.",
     "answers": [
      "switch"
     ],
     "why": "После *must* — V без to: *switch*.",
     "wrong": [
      {
       "a": [
        "to switch"
       ],
       "why": "После модальных глаголов (*must, can, should*) частицу *to* не ставим."
      },
      {
       "a": [
        "switching"
       ],
       "why": "После *must* — начальная форма: *switch*."
      }
     ],
     "other": "После must — начальная форма без to.",
     "retry": {
      "q": "Children shouldn't ___ (play) near the busy road.",
      "answers": [
       "play"
      ],
      "why": "После *shouldn't* — V без to: *play*.",
      "wrong": [
       {
        "a": [
         "to play"
        ],
        "why": "После модальных глаголов (*should, must, can*) частицу *to* не ставим."
       },
       {
        "a": [
         "playing"
        ],
        "why": "После *shouldn't* — начальная форма: *play*."
       }
      ],
      "other": "После should — начальная форма без to."
     }
    },
    {
     "q": "I dare you ___ (jump) into the cold lake!",
     "answers": [
      "to jump"
     ],
     "why": "Вызов («слабо?») — *dare + кто + to V*: I dare you *to jump*.",
     "wrong": [
      {
       "a": [
        "jump"
       ],
       "why": "В значении вызова после *dare you* нужна частица *to*: *to jump*."
      },
      {
       "a": [
        "jumping"
       ],
       "why": "После *dare you* — *to V*: *to jump*."
      }
     ],
     "other": "Вызов — dare + кто + to V.",
     "retry": {
      "q": "My sister dared me ___ (eat) a whole lemon.",
      "answers": [
       "to eat"
      ],
      "why": "Вызов («слабо?») — *dare + кто + to V*: dared me *to eat*.",
      "wrong": [
       {
        "a": [
         "eat"
        ],
        "why": "В значении вызова после *dared me* нужна частица *to*: *to eat*."
       },
       {
        "a": [
         "eating"
        ],
        "why": "После *dared me* — *to V*: *to eat*."
       }
      ],
      "other": "Вызов — dare + кто + to V."
     }
    },
    {
     "q": "Don't you dare ___ (read) my diary!",
     "answers": [
      "read"
     ],
     "why": "Угроза («только посмей!») — *Don't you dare* + V без to: *read*.",
     "wrong": [
      {
       "a": [
        "to read"
       ],
       "why": "В угрозе *Don't you dare* частицу *to* не ставим: *read*."
      },
      {
       "a": [
        "reading"
       ],
       "why": "После *dare* — начальная форма: *read*."
      }
     ],
     "other": "Угроза — Don't you dare + V без to.",
     "retry": {
      "q": "Don't you dare ___ (laugh) at my new haircut!",
      "answers": [
       "laugh"
      ],
      "why": "Угроза («только посмей!») — *Don't you dare* + V без to: *laugh*.",
      "wrong": [
       {
        "a": [
         "to laugh"
        ],
        "why": "В угрозе *Don't you dare* частицу *to* не ставим: *laugh*."
       },
       {
        "a": [
         "laughing"
        ],
        "why": "После *dare* — начальная форма: *laugh*."
       }
      ],
      "other": "Угроза — Don't you dare + V без to."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без?",
   "say": "Нужна ли частица to перед глаголом? Разложи по столбикам.",
   "hint": "Без to: *had better, would rather, must, should*, угроза *Don't you dare*. С to: *would like*, вызов *I dare you*. И так, и так: *help*, *don't dare* («не решаюсь»).",
   "items": [
    {
     "cols": [
      "с to",
      "без to",
      "и так, и так"
     ],
     "cards": [
      {
       "t": "You'd better … hurry.",
       "c": 1,
       "why": "После *had better* — без to: You'd better *hurry*."
      },
      {
       "t": "I'd like … rent a flat.",
       "c": 0,
       "why": "*would like* — с to: I'd like *to rent*."
      },
      {
       "t": "Help me … tidy up, please.",
       "c": 2,
       "why": "После *help* — и так, и так: Help me (to) tidy up."
      },
      {
       "t": "We'd rather … stay in.",
       "c": 1,
       "why": "После *would rather* — без to: We'd rather *stay* in."
      },
      {
       "t": "I dare you … climb that tree!",
       "c": 0,
       "why": "Вызов — с to: I dare you *to climb*."
      },
      {
       "t": "Don't you dare … shout at me!",
       "c": 1,
       "why": "Угроза — без to: Don't you dare *shout*."
      },
      {
       "t": "She doesn't dare … tell her dad.",
       "c": 2,
       "why": "«Не решается» — можно и так, и так: She doesn't dare (to) tell."
      }
     ],
     "why": "Без to — had better, would rather, модальные, угроза Don't you dare. С to — would like, вызов I dare you. Можно и так, и так — help и dare в значении «осмелиться».",
     "retry": {
      "cols": [
       "с to",
       "без to",
       "и так, и так"
      ],
      "cards": [
       {
        "t": "We'd better … leave now.",
        "c": 1,
        "why": "После *had better* — без to: We'd better *leave*."
       },
       {
        "t": "Would you like … stay for dinner?",
        "c": 0,
        "why": "*would like* — с to: Would you like *to stay*?"
       },
       {
        "t": "Dad helped me … fix my bike.",
        "c": 2,
        "why": "После *help* — и так, и так: helped me (to) fix."
       },
       {
        "t": "You must … knock before you come in.",
        "c": 1,
        "why": "После *must* — без to: You must *knock*."
       },
       {
        "t": "I dare you … ring the doorbell!",
        "c": 0,
        "why": "Вызов — с to: I dare you *to ring*."
       },
       {
        "t": "Don't you dare … use my laptop!",
        "c": 1,
        "why": "Угроза — без to: Don't you dare *use*."
       },
       {
        "t": "I didn't dare … ask the teacher.",
        "c": 2,
        "why": "«Не решился» — можно и так, и так: I didn't dare (to) ask."
       }
      ],
      "why": "Без to — had better, would rather, модальные, угроза Don't you dare. С to — would like, вызов I dare you. Можно и так, и так — help и dare в значении «осмелиться»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто будет убирать?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "*had better / would rather* + V без to; *help* + (to) V; угроза *Don't you dare* — без to; вызов *I dare you* — с to.",
   "items": [
    {
     "names": [
      "Lily",
      "Tom"
     ],
     "scene": "Лили и Том одни дома, а в гостиной полный беспорядок.",
     "lines": [
      {
       "who": 1,
       "t": "Mum and Dad will be home at six. We'd better ___ the living room.",
       "opts": [
        {
         "t": "tidy",
         "ok": true,
         "why": "После *had better* — V без to: *tidy*."
        },
        {
         "t": "to tidy",
         "why": "После *had better* частицу *to* не ставим."
        },
        {
         "t": "tidying",
         "why": "После *had better* — начальная форма: *tidy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "I'd rather ___ the washing-up. You do the living room.",
       "opts": [
        {
         "t": "do",
         "ok": true,
         "why": "После *would rather* — V без to: *do*."
        },
        {
         "t": "to do",
         "why": "После *would rather* частицу *to* не ставим."
        },
        {
         "t": "doing",
         "why": "После *would rather* — начальная форма: *do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, but help me ___ the sofa first. It's really heavy.",
       "opts": [
        {
         "t": "move",
         "ok": true,
         "why": "После *help me* — V (можно и *to move*): *move*."
        },
        {
         "t": "moving",
         "why": "После *help* -ing не ставим: *move* или *to move*."
        },
        {
         "t": "moved",
         "why": "После *help me* — начальная форма: *move*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Fine. But don't you dare ___ my room — it's private!",
       "opts": [
        {
         "t": "go into",
         "ok": true,
         "why": "Угроза *don't you dare* — V без to: *go into*."
        },
        {
         "t": "to go into",
         "why": "В угрозе после *dare* частицу *to* не ставим."
        },
        {
         "t": "going into",
         "why": "После *dare* — начальная форма: *go into*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha! Then I dare you ___ it in ten minutes!",
       "opts": [
        {
         "t": "to tidy",
         "ok": true,
         "why": "Вызов «слабо?» — *dare you + to V*: *to tidy*."
        },
        {
         "t": "tidy",
         "why": "В вызове после *dare you* нужна частица *to*."
        },
        {
         "t": "tidying",
         "why": "После *dare you* — *to V*: *to tidy*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Deal!"
      }
     ],
     "why": "had better / would rather + V без to; help me + V; Don't you dare + V без to; I dare you + to V.",
     "retry": {
      "names": [
       "Jake",
       "Amy"
      ],
      "scene": "Джейк и Эми собираются в гости к новым соседям.",
      "lines": [
       {
        "who": 0,
        "t": "It's nearly seven. We'd better ___ now.",
        "opts": [
         {
          "t": "go",
          "ok": true,
          "why": "После *had better* — V без to: *go*."
         },
         {
          "t": "to go",
          "why": "После *had better* частицу *to* не ставим."
         },
         {
          "t": "going",
          "why": "После *had better* — начальная форма: *go*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wait! Help me ___ a present for them.",
        "opts": [
         {
          "t": "choose",
          "ok": true,
          "why": "После *help me* — V (можно и *to choose*): *choose*."
         },
         {
          "t": "choosing",
          "why": "После *help* -ing не ставим: *choose* или *to choose*."
         },
         {
          "t": "chose",
          "why": "После *help me* — начальная форма: *choose*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Flowers? Or would you rather ___ them a cake?",
        "opts": [
         {
          "t": "take",
          "ok": true,
          "why": "После *would rather* — V без to: *take*."
         },
         {
          "t": "to take",
          "why": "После *would rather* частицу *to* не ставим."
         },
         {
          "t": "taking",
          "why": "После *would rather* — начальная форма: *take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "A cake. And don't you dare ___ it on the way!",
        "opts": [
         {
          "t": "eat",
          "ok": true,
          "why": "Угроза *don't you dare* — V без to: *eat*."
         },
         {
          "t": "to eat",
          "why": "В угрозе после *dare* частицу *to* не ставим."
         },
         {
          "t": "eating",
          "why": "После *dare* — начальная форма: *eat*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Ha-ha. I dare you ___ to their giant dog!",
        "opts": [
         {
          "t": "to say hello",
          "ok": true,
          "why": "Вызов «слабо?» — *dare you + to V*: *to say hello*."
         },
         {
          "t": "say hello",
          "why": "В вызове после *dare you* нужна частица *to*."
         },
         {
          "t": "saying hello",
          "why": "После *dare you* — *to V*: *to say hello*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No way!"
       }
      ],
      "why": "had better / would rather + V без to; help me + V; Don't you dare + V без to; I dare you + to V."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *had better, would rather* — начальная форма без to и без -ing. Вызов *I dare you* — с *to*.",
   "items": [
    {
     "s": "We'd better leaving now or we'll miss the train.",
     "bad": 2,
     "fix": [
      "leave"
     ],
     "why": "После *had better* — начальная форма: better *leave*.",
     "wrong": [
      {
       "a": [
        "to leave"
       ],
       "why": "После *had better* частицу *to* не ставим: *leave*."
      }
     ],
     "pick": {
      "1": "*'d better* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "You'd better calling the plumber — the kitchen is flooded!",
      "bad": 2,
      "fix": [
       "call"
      ],
      "why": "После *had better* — начальная форма: better *call*.",
      "wrong": [
       {
        "a": [
         "to call"
        ],
        "why": "После *had better* частицу *to* не ставим: *call*."
       }
      ],
      "pick": {
       "1": "*'d better* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "I'd rather staying at home tonight.",
     "bad": 2,
     "fix": [
      "stay"
     ],
     "why": "После *would rather* — начальная форма: rather *stay*.",
     "wrong": [
      {
       "a": [
        "to stay"
       ],
       "why": "После *would rather* частицу *to* не ставим: *stay*."
      }
     ],
     "pick": {
      "1": "*'d rather* на месте. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "My dad would rather lives in the country.",
      "bad": 4,
      "fix": [
       "live"
      ],
      "why": "После *would rather* — начальная форма, без -s: rather *live*.",
      "wrong": [
       {
        "a": [
         "to live"
        ],
        "why": "После *would rather* частицу *to* не ставим: *live*."
       }
      ],
      "pick": {
       "3": "*rather* на месте. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "I dare you touch that big spider!",
     "bad": 3,
     "fix": [
      "to touch"
     ],
     "why": "Вызов («слабо?») — *dare you + to V*: *to touch*.",
     "wrong": [
      {
       "a": [
        "touching"
       ],
       "why": "После *dare you* — *to V*: *to touch*."
      }
     ],
     "pick": {
      "1": "*dare* на месте. Ошибка в глаголе после *you*."
     },
     "retry": {
      "s": "Tom dared me ring the doorbell of the old empty house.",
      "bad": 3,
      "fix": [
       "to ring"
      ],
      "why": "Вызов («слабо?») — *dare + кто + to V*: dared me *to ring*.",
      "wrong": [
       {
        "a": [
         "ringing"
        ],
        "why": "После *dared me* — *to V*: *to ring*."
       }
      ],
      "pick": {
       "1": "*dared* на месте. Ошибка в глаголе после *me*."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини английскую фразу с переводом.",
   "hint": "*had better* — совет; *would rather* — «я бы лучше»; *Don't you dare* — угроза; *I dare you to* — вызов; *don't dare* — «не решаюсь».",
   "items": [
    {
     "pairs": [
      {
       "l": "You'd better go.",
       "r": "Тебе лучше уйти.",
       "why": "*had better* — совет: «тебе лучше…»."
      },
      {
       "l": "I'd rather go.",
       "r": "Я бы лучше пошёл.",
       "why": "*would rather* — «я бы лучше…»."
      },
      {
       "l": "Don't you dare go!",
       "r": "Только посмей уйти!",
       "why": "*Don't you dare* — угроза: «только посмей!»."
      },
      {
       "l": "I dare you to go!",
       "r": "Слабо пойти?",
       "why": "*I dare you to* — вызов: «слабо?»."
      },
      {
       "l": "I don't dare to go.",
       "r": "Я не решаюсь пойти.",
       "why": "*don't dare (to)* — «не решаюсь»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You'd better tell him.",
        "r": "Тебе лучше ему сказать.",
        "why": "*had better* — совет: «тебе лучше…»."
       },
       {
        "l": "I'd rather tell him myself.",
        "r": "Я бы лучше сам ему сказал.",
        "why": "*would rather* — «я бы лучше…»."
       },
       {
        "l": "Don't you dare tell him!",
        "r": "Только посмей ему сказать!",
        "why": "*Don't you dare* — угроза: «только посмей!»."
       },
       {
        "l": "I dare you to tell him!",
        "r": "Слабо ему сказать?",
        "why": "*I dare you to* — вызов: «слабо?»."
       },
       {
        "l": "I don't dare tell him.",
        "r": "Я не решаюсь ему сказать.",
        "why": "*don't dare* — «не решаюсь»; to можно и не ставить."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Без to — после had better, would rather, модальных. Второй глагол после *and / or* — без to и без -ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I want to go out and buy some new curtains.",
       "ok": true,
       "why": "Всё верно: два действия через *and* — второй *to* не нужен.",
       "brief": "to go out and buy."
      },
      {
       "s": "You'd better not to forget your keys.",
       "ok": false,
       "why": "После *had better not* — без to: You'd better not *forget*.",
       "brief": "Нужно better not forget."
      },
      {
       "s": "Can you help me to carry these bags?",
       "ok": true,
       "why": "Всё верно: после *help* можно и с to, и без.",
       "brief": "help me (to) carry."
      },
      {
       "s": "Would you rather to live in a flat or a house?",
       "ok": false,
       "why": "После *would rather* — без to: Would you rather *live*…?",
       "brief": "Нужно rather live."
      },
      {
       "s": "We decided to sell our old car and buying a new one.",
       "ok": false,
       "why": "Второй глагол после *and* — в той же форме, что первый: to sell … and *buy*.",
       "brief": "Нужно and buy."
      }
     ],
     "why": "had better / would rather / модальные + V без to; help + (to) V; после and / or второй глагол — в той же начальной форме.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Do you want to stay here or go home?",
        "ok": true,
        "why": "Всё верно: два действия через *or* — второй *to* не нужен.",
        "brief": "to stay or go."
       },
       {
        "s": "You'd better to turn the music down.",
        "ok": false,
        "why": "После *had better* — без to: You'd better *turn*.",
        "brief": "Нужно better turn."
       },
       {
        "s": "I'd rather walk than take the bus.",
        "ok": true,
        "why": "Всё верно: *would rather* + V без to.",
        "brief": "rather walk."
       },
       {
        "s": "She helped her grandma clean the windows.",
        "ok": true,
        "why": "Всё верно: после *help* можно и без to.",
        "brief": "helped her grandma (to) clean."
       },
       {
        "s": "I'd like to visit my aunt and staying with her for a week.",
        "ok": false,
        "why": "Второй глагол после *and* — в той же форме: to visit … and *stay*.",
        "brief": "Нужно and stay."
       }
      ],
      "why": "had better / would rather / модальные + V без to; help + (to) V; после and / or второй глагол — в той же начальной форме."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*You should…* → *You'd better + V*. *I prefer to…* → *I'd rather + V*. *Don't…!* → *You'd better not + V*.",
   "items": [
    {
     "src": "You should take an umbrella.",
     "task": "Скажи с had better.",
     "answers": [
      "You'd better take an umbrella.",
      "You had better take an umbrella."
     ],
     "why": "*had better* + V без to: You'd better *take*.",
     "wrong": [
      {
       "a": [
        "You'd better to take an umbrella.",
        "You had better to take an umbrella."
       ],
       "why": "После *had better* частицу *to* не ставим."
      },
      {
       "a": [
        "You'd better taking an umbrella.",
        "You had better taking an umbrella."
       ],
       "why": "После *had better* — начальная форма: *take*."
      }
     ],
     "other": "Начни так: You'd better … — дальше глагол без to.",
     "retry": {
      "src": "You should ask the neighbours first.",
      "task": "Скажи с had better.",
      "answers": [
       "You'd better ask the neighbours first.",
       "You had better ask the neighbours first."
      ],
      "why": "*had better* + V без to: You'd better *ask*.",
      "wrong": [
       {
        "a": [
         "You'd better to ask the neighbours first.",
         "You had better to ask the neighbours first."
        ],
        "why": "После *had better* частицу *to* не ставим."
       },
       {
        "a": [
         "You'd better asking the neighbours first.",
         "You had better asking the neighbours first."
        ],
        "why": "После *had better* — начальная форма: *ask*."
       }
      ],
      "other": "Начни так: You'd better … — дальше глагол без to."
     }
    },
    {
     "src": "I prefer to walk today.",
     "task": "Скажи с would rather.",
     "answers": [
      "I'd rather walk today.",
      "I would rather walk today."
     ],
     "why": "*would rather* + V без to: I'd rather *walk*.",
     "wrong": [
      {
       "a": [
        "I'd rather to walk today.",
        "I would rather to walk today."
       ],
       "why": "После *would rather* частицу *to* не ставим."
      },
      {
       "a": [
        "I'd rather walking today.",
        "I would rather walking today."
       ],
       "why": "После *would rather* — начальная форма: *walk*."
      }
     ],
     "other": "Начни так: I'd rather … — дальше глагол без to.",
     "retry": {
      "src": "We prefer to eat at home tonight.",
      "task": "Скажи с would rather.",
      "answers": [
       "We'd rather eat at home tonight.",
       "We would rather eat at home tonight."
      ],
      "why": "*would rather* + V без to: We'd rather *eat*.",
      "wrong": [
       {
        "a": [
         "We'd rather to eat at home tonight.",
         "We would rather to eat at home tonight."
        ],
        "why": "После *would rather* частицу *to* не ставим."
       },
       {
        "a": [
         "We'd rather eating at home tonight.",
         "We would rather eating at home tonight."
        ],
        "why": "После *would rather* — начальная форма: *eat*."
       }
      ],
      "other": "Начни так: We'd rather … — дальше глагол без to."
     }
    },
    {
     "src": "Don't be late for the bus!",
     "task": "Предупреди с had better not. Начни: You'd better…",
     "answers": [
      "You'd better not be late for the bus.",
      "You had better not be late for the bus."
     ],
     "why": "Отрицание: *had better not* + V: You'd better *not be* late.",
     "wrong": [
      {
       "a": [
        "You'd better don't be late for the bus.",
        "You had better don't be late for the bus."
       ],
       "why": "*don't* здесь не нужно — просто *not*: better *not be*."
      },
      {
       "a": [
        "You'd better not to be late for the bus.",
        "You had better not to be late for the bus."
       ],
       "why": "После *had better not* частицу *to* не ставим."
      },
      {
       "a": [
        "You'd not better be late for the bus.",
        "You had not better be late for the bus."
       ],
       "why": "*not* стоит после *better*: You'd better *not* be."
      }
     ],
     "other": "Начни так: You'd better not … ",
     "retry": {
      "src": "Don't leave the window open!",
      "task": "Предупреди с had better not. Начни: You'd better…",
      "answers": [
       "You'd better not leave the window open.",
       "You had better not leave the window open."
      ],
      "why": "Отрицание: *had better not* + V: You'd better *not leave*.",
      "wrong": [
       {
        "a": [
         "You'd better don't leave the window open.",
         "You had better don't leave the window open."
        ],
        "why": "*don't* здесь не нужно — просто *not*: better *not leave*."
       },
       {
        "a": [
         "You'd better not to leave the window open.",
         "You had better not to leave the window open."
        ],
        "why": "После *had better not* частицу *to* не ставим."
       },
       {
        "a": [
         "You'd not better leave the window open.",
         "You had not better leave the window open."
        ],
        "why": "*not* стоит после *better*: You'd better *not* leave."
       }
      ],
      "other": "Начни так: You'd better not … "
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Без to: *had better, would rather, must, can, should*, угроза *Don't you dare*. С to: *would like*, вызов *I dare you*.",
   "items": [
    {
     "q": "После какого начала нужна частица to?",
     "cards": [
      {
       "t": "I'd like …",
       "ok": true,
       "why": "*would like* + *to V*: I'd like *to go*. Поэтому лишнее."
      },
      {
       "t": "I'd rather …",
       "why": "*would rather* + V без to: I'd rather *go*."
      },
      {
       "t": "You'd better …",
       "why": "*had better* + V без to: You'd better *go*."
      },
      {
       "t": "You must …",
       "why": "*must* + V без to: You must *go*."
      },
      {
       "t": "We can …",
       "why": "*can* + V без to: We can *go*."
      }
     ],
     "why": "После *would like* — to V; после *would rather, had better, must, can* — без to.",
     "retry": {
      "q": "После какого начала нужна частица to?",
      "cards": [
       {
        "t": "I dare you …",
        "ok": true,
        "why": "Вызов «слабо?» — *I dare you + to V*: I dare you *to try*. Поэтому лишнее."
       },
       {
        "t": "Don't you dare …",
        "why": "Угроза — без to: Don't you dare *try*."
       },
       {
        "t": "You should …",
        "why": "*should* + V без to: You should *try*."
       },
       {
        "t": "We'd rather …",
        "why": "*would rather* + V без to: We'd rather *try*."
       },
       {
        "t": "You'd better not …",
        "why": "*had better not* + V без to: You'd better not *try*."
       }
      ],
      "why": "Вызов *I dare you* — с to; угроза *Don't you dare*, *should*, *would rather*, *had better not* — без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Два действия через *and / or*: *to* — только перед первым глаголом. После *would rather* *to* не нужен вовсе.",
   "items": [
    {
     "ru": "Я хочу остаться дома и посмотреть фильм.",
     "words": [
      "I",
      "want",
      "to",
      "stay",
      "at",
      "home",
      "and",
      "watch",
      "a",
      "film"
     ],
     "extra": [
      "watching"
     ],
     "answer": "I want to stay at home and watch a film.",
     "why": "Два действия через *and*: to stay … and *watch* — второй to не нужен.",
     "extraWhy": {
      "watching": "Второй глагол — в той же начальной форме: and *watch*."
     },
     "other": "Начни с I want to stay at home, потом and + глагол.",
     "retry": {
      "ru": "Мы решили продать квартиру и переехать в деревню.",
      "words": [
       "we",
       "decided",
       "to",
       "sell",
       "our",
       "flat",
       "and",
       "move",
       "to",
       "the",
       "country"
      ],
      "extra": [
       "moving"
      ],
      "answer": "We decided to sell our flat and move to the country.",
      "why": "Два действия через *and*: to sell … and *move* — второй to не нужен.",
      "extraWhy": {
       "moving": "Второй глагол — в той же начальной форме: and *move*."
      },
      "other": "Начни с We decided to sell our flat, потом and + глагол."
     }
    },
    {
     "ru": "Ты хочешь пойти пешком или поехать на автобусе?",
     "words": [
      "do",
      "you",
      "want",
      "to",
      "walk",
      "or",
      "take",
      "the",
      "bus"
     ],
     "extra": [
      "taking"
     ],
     "answer": "Do you want to walk or take the bus?",
     "why": "Два действия через *or*: to walk or *take* — второй to не нужен.",
     "extraWhy": {
      "taking": "Второй глагол — в той же начальной форме: or *take*."
     },
     "other": "Начни с Do you want to walk, потом or + глагол.",
     "retry": {
      "ru": "Ты бы предпочёл остаться или уйти?",
      "words": [
       "would",
       "you",
       "rather",
       "stay",
       "or",
       "go"
      ],
      "extra": [
       "to"
      ],
      "answer": "Would you rather stay or go?",
      "why": "*would rather* + V без to: rather *stay* or *go*.",
      "extraWhy": {
       "to": "После *would rather* частица *to* не нужна."
      },
      "other": "Начни с Would you rather, потом два глагола через or.",
      "alt": [
       "Would you rather go or stay?"
      ]
     },
     "alt": [
      "Do you want to take the bus or walk?"
     ]
    }
   ]
  }
 ]
};
