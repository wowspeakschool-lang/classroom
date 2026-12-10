/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-used-to-vs-past-simple",
 "grade": 7,
 "group": "10+",
 "module": "Module 2 · Tale time",
 "topic": "used to",
 "title": "used to или Past Simple? (один раз или много)",
 "memo": {
  "rule": "{b:used to} — о том, что в прошлом *повторялось много раз* или *длилось долго*. Если действие случилось *один раз* (вчера, в прошлое воскресенье, два дня назад) — только {o:Past Simple}.",
  "table": {
   "head": [
    "",
    "{b:used to}",
    "{o:Past Simple}"
   ],
   "rows": [
    [
     "*много раз*\nevery summer, often, when I was little",
     "{g:можно}\nI {b:used to visit} Gran every summer.\nЯ каждое лето ездил к бабушке.",
     "{g:можно}\nI {o:visited} Gran every summer.\nЯ каждое лето ездил к бабушке."
    ],
    [
     "*один раз*\nyesterday, last Sunday, two days ago",
     "{r:нельзя}",
     "{g:только так}\nI {o:visited} Gran last Sunday.\nЯ ездил к бабушке в прошлое воскресенье."
    ]
   ]
  },
  "tables": [
   {
    "title": "Сколько раз? Подсказки",
    "head": [
     "Много раз → можно {b:used to}",
     "Один раз → только {o:Past Simple}"
    ],
    "rows": [
     [
      "every day / every summer\nкаждый день / каждое лето",
      "yesterday / last Friday\nвчера / в прошлую пятницу"
     ],
     [
      "often, on Sundays\nчасто, по воскресеньям",
      "two days ago, last night\nдва дня назад, вчера вечером"
     ],
     [
      "when I was little\nкогда я был маленьким",
      "once, one day\nодин раз, однажды"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He used to walk to work yesterday.",
    "good": "He walked to work yesterday.",
    "why": "yesterday — один раз: Past Simple."
   },
   {
    "bad": "Last Sunday we used to win the match.",
    "good": "Last Sunday we won the match.",
    "why": "Выиграли один раз — Past Simple."
   },
   {
    "bad": "One day I used to find a wallet.",
    "good": "One day I found a wallet.",
    "why": "Однажды нашёл — один раз: Past Simple."
   }
  ],
  "remember": "Спроси себя: *сколько раз?* Много раз или долго — можно {b:used to} (и {o:Past Simple} тоже). Один раз — *только* {o:Past Simple}.",
  "note": "used to нельзя сказать о том, что случилось в один момент: сломал руку, нашёл кошелёк, выиграл матч вчера.",
  "examples": [
   {
    "en": "When I was little, I used to spend every summer at my gran's.",
    "ru": "Когда я был маленьким, я каждое лето проводил у бабушки."
   },
   {
    "en": "One summer I found a secret door in her attic.",
    "ru": "Однажды летом я нашёл потайную дверь у неё на чердаке."
   },
   {
    "en": "We used to play chess every evening.",
    "ru": "Мы раньше играли в шахматы каждый вечер."
   },
   {
    "en": "Yesterday we played chess again.",
    "ru": "Вчера мы снова сыграли в шахматы."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно ли used to?",
   "say": "Нажми на предложение, потом на столбик: можно ли здесь сказать used to?",
   "hint": "Ищи подсказку: много раз (every…, often, when I was little) или один раз (yesterday, last…, ago, one day)?",
   "items": [
    {
     "cols": [
      "Можно used to",
      "Только Past Simple"
     ],
     "why": "Повторялось много раз — можно used to (и Past Simple тоже). Случилось один раз — только Past Simple.",
     "cards": [
      {
       "t": "I visited my gran every summer.",
       "c": 0,
       "why": "every summer — много раз: можно *I used to visit my gran every summer*."
      },
      {
       "t": "I visited my gran last Sunday.",
       "c": 1,
       "why": "last Sunday — один раз: только Past Simple."
      },
      {
       "t": "We played in the snow every winter.",
       "c": 0,
       "why": "every winter — много раз: можно *We used to play…*."
      },
      {
       "t": "Tom broke his arm two weeks ago.",
       "c": 1,
       "why": "Сломал руку один раз — только Past Simple."
      },
      {
       "t": "When I was little, I hated milk.",
       "c": 0,
       "why": "Долго, всё детство — можно *I used to hate milk*."
      },
      {
       "t": "Yesterday Ann lost her keys.",
       "c": 1,
       "why": "yesterday — один раз: только Past Simple."
      }
     ],
     "retry": {
      "cols": [
       "Можно used to",
       "Только Past Simple"
      ],
      "why": "Повторялось много раз — можно used to (и Past Simple тоже). Случилось один раз — только Past Simple.",
      "cards": [
       {
        "t": "Dad cycled to work every day.",
        "c": 0,
        "why": "every day — много раз: можно *Dad used to cycle…*."
       },
       {
        "t": "Dad cycled to work yesterday.",
        "c": 1,
        "why": "yesterday — один раз: только Past Simple."
       },
       {
        "t": "We often went fishing with Grandad.",
        "c": 0,
        "why": "often — много раз: можно *We used to go fishing…*."
       },
       {
        "t": "Kate won a prize last Friday.",
        "c": 1,
        "why": "last Friday — один раз: только Past Simple."
       },
       {
        "t": "When Max was small, he had long hair.",
        "c": 0,
        "why": "Долго, всё детство — можно *he used to have long hair*."
       },
       {
        "t": "One day the dog ran away.",
        "c": 1,
        "why": "one day — однажды, один раз: только Past Simple."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Какое предложение верное?",
   "hint": "Один раз (yesterday, last…, ago, one day) — только Past Simple. used to — только для того, что повторялось или длилось.",
   "items": [
    {
     "opts": [
      {
       "t": "He walked to work yesterday.",
       "ok": true,
       "why": "yesterday — один раз: *walked*."
      },
      {
       "t": "He used to walk to work yesterday.",
       "why": "used to — для того, что повторялось. yesterday — один раз: *He walked…*."
      },
      {
       "t": "He use to walk to work yesterday.",
       "why": "Здесь не нужен used to вообще (один раз), да и пишется он с d. Правильно: *He walked to work yesterday.*"
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "She phoned me last night.",
        "ok": true,
        "why": "last night — один раз: *phoned*."
       },
       {
        "t": "She used to phone me last night.",
        "why": "used to — для того, что повторялось. last night — один раз: *She phoned…*."
       },
       {
        "t": "She use to phone me last night.",
        "why": "Здесь не нужен used to (один раз), да и пишется он с d. Правильно: *She phoned me last night.*"
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "We used to go camping every summer.",
       "ok": true,
       "why": "every summer — много раз: *used to go* подходит."
      },
      {
       "t": "We used to went camping every summer.",
       "why": "После used to — начальная форма: *used to go*."
      },
      {
       "t": "We use to go camping every summer.",
       "why": "Пишется с d: *used to go*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "I used to read in bed every night.",
        "ok": true,
        "why": "every night — много раз: *used to read* подходит."
       },
       {
        "t": "I used to reading in bed every night.",
        "why": "После used to — начальная форма, без -ing: *used to read*."
       },
       {
        "t": "I use to read in bed every night.",
        "why": "Пишется с d: *used to read*."
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "Two days ago I broke my phone.",
       "ok": true,
       "why": "two days ago — один раз: *broke*."
      },
      {
       "t": "Two days ago I used to break my phone.",
       "why": "Сломал один раз — used to нельзя: *I broke my phone*."
      },
      {
       "t": "Two days ago I used to broke my phone.",
       "why": "Сломал один раз — used to нельзя, нужен Past Simple: *I broke my phone*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "Last Saturday Mike fell off his bike.",
        "ok": true,
        "why": "Упал один раз: *fell*."
       },
       {
        "t": "Last Saturday Mike used to fall off his bike.",
        "why": "Упал один раз — used to нельзя: *Mike fell off his bike*."
       },
       {
        "t": "Last Saturday Mike used to fell off his bike.",
        "why": "Упал один раз — used to нельзя, нужен Past Simple: *Mike fell off his bike*."
       }
      ]
     }
    },
    {
     "opts": [
      {
       "t": "One day a stranger knocked at the door.",
       "ok": true,
       "why": "one day — однажды, один раз: *knocked*."
      },
      {
       "t": "One day a stranger used to knock at the door.",
       "why": "one day — один раз, used to нельзя: *knocked*."
      },
      {
       "t": "One day a stranger use to knock at the door.",
       "why": "one day — один раз, нужен Past Simple: *knocked*."
      }
     ],
     "retry": {
      "opts": [
       {
        "t": "One night the old clock stopped.",
        "ok": true,
        "why": "one night — однажды ночью, один раз: *stopped*."
       },
       {
        "t": "One night the old clock used to stop.",
        "why": "one night — один раз, used to нельзя: *stopped*."
       },
       {
        "t": "One night the old clock use to stop.",
        "why": "one night — один раз, нужен Past Simple: *stopped*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Каникулы у бабушки",
   "hint": "Много раз — used to + начальная форма. Один раз — Past Simple.",
   "items": [
    {
     "names": [
      "Ruby",
      "Josh"
     ],
     "scene": "Руби рассказывает Джошу, как ездила в детстве к бабушке на ферму.",
     "lines": [
      {
       "who": 1,
       "t": "Where did you spend your summers when you were little?"
      },
      {
       "who": 0,
       "t": "At my gran's farm. I ___ the hens every morning.",
       "opts": [
        {
         "t": "used to feed",
         "ok": true,
         "why": "every morning — много раз: *used to feed*."
        },
        {
         "t": "used to fed",
         "why": "После used to — начальная форма: *feed*."
        },
        {
         "t": "use to feed",
         "why": "Пишется с d: *used to feed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! Did anything exciting happen?"
      },
      {
       "who": 0,
       "t": "Yes! One night a fox ___ into the hen house!",
       "opts": [
        {
         "t": "got",
         "ok": true,
         "why": "one night — один раз: Past Simple *got*."
        },
        {
         "t": "used to get",
         "why": "Это случилось один раз — used to нельзя: *got*."
        },
        {
         "t": "use to get",
         "why": "Это случилось один раз — нужен Past Simple *got*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! What did you do?"
      },
      {
       "who": 0,
       "t": "I ___ and woke everybody up.",
       "opts": [
        {
         "t": "shouted",
         "ok": true,
         "why": "Крикнула один раз, той ночью: *shouted*."
        },
        {
         "t": "used to shout",
         "why": "Это было один раз, той ночью — used to нельзя: *shouted*."
        },
        {
         "t": "used to shouted",
         "why": "Один раз — нужен просто Past Simple: *shouted*."
        }
       ]
      },
      {
       "who": 1,
       "t": "You're a hero!"
      },
      {
       "who": 0,
       "t": "Ha! Gran ___ me that story every summer after that.",
       "opts": [
        {
         "t": "used to tell",
         "ok": true,
         "why": "every summer — много раз: *used to tell*."
        },
        {
         "t": "used to told",
         "why": "После used to — начальная форма: *tell*."
        },
        {
         "t": "use to tell",
         "why": "Пишется с d: *used to tell*."
        }
       ]
      }
     ],
     "why": "Повторялось (every morning, every summer) — used to. Случилось один раз (one night, той ночью) — Past Simple.",
     "retry": {
      "names": [
       "Leo",
       "Amy"
      ],
      "scene": "Лео рассказывает Эми, как раньше ходил в школу через лес.",
      "lines": [
       {
        "who": 1,
        "t": "How did you get to your old school?"
       },
       {
        "who": 0,
        "t": "I ___ through the forest every day.",
        "opts": [
         {
          "t": "used to walk",
          "ok": true,
          "why": "every day — много раз: *used to walk*."
         },
         {
          "t": "used to walked",
          "why": "После used to — начальная форма: *walk*."
         },
         {
          "t": "use to walk",
          "why": "Пишется с d: *used to walk*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wasn't it scary?"
       },
       {
        "who": 0,
        "t": "Not really. But one day I ___ a bear!",
        "opts": [
         {
          "t": "saw",
          "ok": true,
          "why": "one day — один раз: Past Simple *saw*."
         },
         {
          "t": "used to see",
          "why": "Это случилось один раз — used to нельзя: *saw*."
         },
         {
          "t": "used to saw",
          "why": "Один раз — нужен просто Past Simple: *saw*."
         }
        ]
       },
       {
        "who": 1,
        "t": "A bear?! What did you do?"
       },
       {
        "who": 0,
        "t": "I ___ all the way home!",
        "opts": [
         {
          "t": "ran",
          "ok": true,
          "why": "Бежал один раз, в тот день: *ran*."
         },
         {
          "t": "used to run",
          "why": "Это было один раз — used to нельзя: *ran*."
         },
         {
          "t": "use to run",
          "why": "Это было один раз — нужен Past Simple *ran*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And after that?"
       },
       {
        "who": 0,
        "t": "After that, Dad ___ me to school by car.",
        "opts": [
         {
          "t": "used to take",
          "ok": true,
          "why": "После того случая — много раз, каждый день: *used to take*."
         },
         {
          "t": "used to took",
          "why": "После used to — начальная форма: *take*."
         },
         {
          "t": "use to take",
          "why": "Пишется с d: *used to take*."
         }
        ]
       }
      ],
      "why": "Повторялось (every day, каждый день после того) — used to. Случилось один раз (one day) — Past Simple."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "used to или Past Simple?",
   "say": "Впиши глагол из скобок: used to + глагол или Past Simple. Если подходят оба — засчитаем любой.",
   "hint": "Один раз — только Past Simple. Много раз — можно used to (и Past Simple тоже).",
   "items": [
    {
     "q": "Yesterday I ___ (go) to the dentist.",
     "answers": [
      "went"
     ],
     "why": "yesterday — один раз: только *went*.",
     "wrong": [
      {
       "a": [
        "used to go"
       ],
       "why": "yesterday — один раз, used to нельзя: *went*."
      },
      {
       "a": [
        "goed",
        "used to went",
        "go"
       ],
       "why": "Past Simple от go — *went*."
      }
     ],
     "other": "Это было один раз. Нужна прошедшая форма go.",
     "retry": {
      "q": "Last Monday Sam ___ (get) a letter from his pen friend.",
      "answers": [
       "got"
      ],
      "why": "last Monday — один раз: только *got*.",
      "wrong": [
       {
        "a": [
         "used to get"
        ],
        "why": "last Monday — один раз, used to нельзя: *got*."
       },
       {
        "a": [
         "getted",
         "used to got",
         "get"
        ],
        "why": "Past Simple от get — *got*."
       }
      ],
      "other": "Это было один раз. Нужна прошедшая форма get."
     }
    },
    {
     "q": "When I was a child, I ___ (go) to the park every Sunday.",
     "answers": [
      "used to go",
      "went"
     ],
     "why": "every Sunday — много раз: подходят и *used to go*, и *went*.",
     "wrong": [
      {
       "a": [
        "use to go"
       ],
       "why": "Пишется с d: *used to go* (или просто went)."
      },
      {
       "a": [
        "used to went"
       ],
       "why": "После used to — начальная форма: *used to go*."
      }
     ],
     "other": "Это повторялось много раз: used to + go или прошедшая форма go.",
     "retry": {
      "q": "When we lived in Kazan, we ___ (swim) in the river every day.",
      "answers": [
       "used to swim",
       "swam"
      ],
      "why": "every day — много раз: подходят и *used to swim*, и *swam*.",
      "wrong": [
       {
        "a": [
         "use to swim"
        ],
        "why": "Пишется с d: *used to swim* (или просто swam)."
       },
       {
        "a": [
         "used to swam",
         "swimmed"
        ],
        "why": "used to + *swim* или Past Simple *swam*."
       }
      ],
      "other": "Это повторялось много раз: used to + swim или прошедшая форма swim."
     }
    },
    {
     "q": "Two weeks ago my sister ___ (lose) her phone.",
     "answers": [
      "lost"
     ],
     "why": "two weeks ago — один раз: только *lost*.",
     "wrong": [
      {
       "a": [
        "used to lose"
       ],
       "why": "Потеряла один раз — used to нельзя: *lost*."
      },
      {
       "a": [
        "losed",
        "used to lost",
        "lose"
       ],
       "why": "Past Simple от lose — *lost*."
      }
     ],
     "other": "Это было один раз. Нужна прошедшая форма lose.",
     "retry": {
      "q": "Three days ago our team ___ (win) the cup.",
      "answers": [
       "won"
      ],
      "why": "three days ago — один раз: только *won*.",
      "wrong": [
       {
        "a": [
         "used to win"
        ],
        "why": "Выиграли один раз — used to нельзя: *won*."
       },
       {
        "a": [
         "winned",
         "used to won",
         "win"
        ],
        "why": "Past Simple от win — *won*."
       }
      ],
      "other": "Это было один раз. Нужна прошедшая форма win."
     }
    },
    {
     "q": "My grandpa ___ (read) me a fairy tale every night.",
     "answers": [
      "used to read",
      "read"
     ],
     "why": "every night — много раз: подходят и *used to read*, и *read* (Past Simple).",
     "wrong": [
      {
       "a": [
        "use to read"
       ],
       "why": "Пишется с d: *used to read*."
      },
      {
       "a": [
        "readed",
        "used to readed",
        "reads"
       ],
       "why": "used to + *read* или Past Simple *read* (пишется так же, читается [red])."
      }
     ],
     "other": "Это повторялось много раз: used to + read или прошедшая форма read.",
     "retry": {
      "q": "My aunt ___ (send) me a postcard every summer.",
      "answers": [
       "used to send",
       "sent"
      ],
      "why": "every summer — много раз: подходят и *used to send*, и *sent*.",
      "wrong": [
       {
        "a": [
         "use to send"
        ],
        "why": "Пишется с d: *used to send*."
       },
       {
        "a": [
         "sended",
         "used to sent",
         "sends"
        ],
        "why": "used to + *send* или Past Simple *sent*."
       }
      ],
      "other": "Это повторялось много раз: used to + send или прошедшая форма send."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "used to — только для того, что повторялось или длилось. Один раз — Past Simple.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "Last Monday I used to miss the bus.",
       "ok": false,
       "why": "last Monday — один раз: Last Monday I *missed* the bus.",
       "brief": "Один раз — *missed*."
      },
      {
       "s": "I used to miss the bus every Monday.",
       "ok": true,
       "why": "Здесь всё верно: every Monday — много раз, used to подходит.",
       "brief": "every Monday — много раз."
      },
      {
       "s": "Dad used to have a beard.",
       "ok": true,
       "why": "Здесь всё верно: долгое состояние в прошлом — used to подходит.",
       "brief": "Долго — можно used to."
      },
      {
       "s": "One day Mum used to bake a huge cake.",
       "ok": false,
       "why": "one day — один раз: One day Mum *baked* a huge cake.",
       "brief": "Один раз — *baked*."
      },
      {
       "s": "Last night we watched a scary film.",
       "ok": true,
       "why": "Здесь всё верно: last night — один раз, Past Simple.",
       "brief": "Один раз — Past Simple."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Yesterday Jane used to fall asleep in class.",
        "ok": false,
        "why": "yesterday — один раз: Yesterday Jane *fell* asleep in class.",
        "brief": "Один раз — *fell*."
       },
       {
        "s": "Jane used to fall asleep in maths lessons.",
        "ok": true,
        "why": "Здесь всё верно: это повторялось, used to подходит.",
        "brief": "Повторялось — можно used to."
       },
       {
        "s": "We used to have a big garden.",
        "ok": true,
        "why": "Здесь всё верно: долгое состояние в прошлом — used to подходит.",
        "brief": "Долго — можно used to."
       },
       {
        "s": "Two years ago I used to meet a famous writer.",
        "ok": false,
        "why": "Встретил один раз: Two years ago I *met* a famous writer.",
        "brief": "Один раз — *met*."
       },
       {
        "s": "Last week Kim found an old coin.",
        "ok": true,
        "why": "Здесь всё верно: last week — один раз, Past Simple.",
        "brief": "Один раз — Past Simple."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Исправь предложение",
   "say": "В каждом предложении used to стоит там, где действие было один раз. Перепиши предложение в Past Simple.",
   "hint": "Убери used to и поставь глагол в Past Simple: used to walk → walked, used to break → broke.",
   "items": [
    {
     "src": "He used to walk to work yesterday.",
     "task": "Исправь ошибку.",
     "answers": [
      "He walked to work yesterday.",
      "Yesterday he walked to work."
     ],
     "why": "yesterday — один раз: *walked*.",
     "wrong": [
      {
       "a": [
        "He walk to work yesterday.",
        "He used to walked to work yesterday."
       ],
       "why": "Нужен Past Simple: *walked*, без used to."
      }
     ],
     "other": "Начни так: He walked …",
     "retry": {
      "src": "She used to call me last night.",
      "task": "Исправь ошибку.",
      "answers": [
       "She called me last night.",
       "Last night she called me."
      ],
      "why": "last night — один раз: *called*.",
      "wrong": [
       {
        "a": [
         "She call me last night.",
         "She used to called me last night."
        ],
        "why": "Нужен Past Simple: *called*, без used to."
       }
      ],
      "other": "Начни так: She called …"
     }
    },
    {
     "src": "Last summer I used to break my arm.",
     "task": "Исправь ошибку.",
     "answers": [
      "Last summer I broke my arm.",
      "I broke my arm last summer."
     ],
     "why": "Сломал один раз: *broke*.",
     "wrong": [
      {
       "a": [
        "Last summer I breaked my arm.",
        "Last summer I used to broke my arm."
       ],
       "why": "Past Simple от break — *broke*, без used to."
      }
     ],
     "other": "Начни так: Last summer I …",
     "retry": {
      "src": "Last week Tom used to lose his wallet.",
      "task": "Исправь ошибку.",
      "answers": [
       "Last week Tom lost his wallet.",
       "Tom lost his wallet last week."
      ],
      "why": "Потерял один раз: *lost*.",
      "wrong": [
       {
        "a": [
         "Last week Tom losed his wallet.",
         "Last week Tom used to lost his wallet."
        ],
        "why": "Past Simple от lose — *lost*, без used to."
       }
      ],
      "other": "Начни так: Last week Tom …"
     }
    },
    {
     "src": "One day we used to find a kitten in the garden.",
     "task": "Исправь ошибку.",
     "answers": [
      "One day we found a kitten in the garden.",
      "We found a kitten in the garden one day."
     ],
     "why": "one day — один раз: *found*.",
     "wrong": [
      {
       "a": [
        "One day we finded a kitten in the garden.",
        "One day we used to found a kitten in the garden."
       ],
       "why": "Past Simple от find — *found*, без used to."
      }
     ],
     "other": "Начни так: One day we …",
     "retry": {
      "src": "One morning Ben used to see a fox in the street.",
      "task": "Исправь ошибку.",
      "answers": [
       "One morning Ben saw a fox in the street.",
       "Ben saw a fox in the street one morning."
      ],
      "why": "one morning — один раз: *saw*.",
      "wrong": [
       {
        "a": [
         "One morning Ben seed a fox in the street.",
         "One morning Ben used to saw a fox in the street."
        ],
        "why": "Past Simple от see — *saw*, без used to."
       }
      ],
      "other": "Начни так: One morning Ben …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "used to — про то, что повторялось. Какое выражение говорит про один раз?",
   "items": [
    {
     "q": "С четырьмя выражениями можно сказать We used to play… С каким — нельзя?",
     "cards": [
      {
       "t": "every summer",
       "why": "Много раз — used to подходит."
      },
      {
       "t": "when we were little",
       "why": "Долго, всё детство — used to подходит."
      },
      {
       "t": "on Sundays",
       "why": "По воскресеньям — много раз, used to подходит."
      },
      {
       "t": "yesterday",
       "why": "yesterday — один раз: только Past Simple (We played…).",
       "ok": true
      },
      {
       "t": "every evening",
       "why": "Много раз — used to подходит."
      }
     ],
     "why": "used to — только про повторявшееся или долгое. yesterday — один раз.",
     "retry": {
      "q": "С четырьмя выражениями можно сказать I used to go… С каким — нельзя?",
      "cards": [
       {
        "t": "every weekend",
        "why": "Много раз — used to подходит."
       },
       {
        "t": "two days ago",
        "why": "two days ago — один раз: только Past Simple (I went…).",
        "ok": true
       },
       {
        "t": "often",
        "why": "Часто — много раз, used to подходит."
       },
       {
        "t": "when I was ten",
        "why": "Долго, тот год — used to подходит."
       },
       {
        "t": "every morning",
        "why": "Много раз — used to подходит."
       }
      ],
      "why": "used to — только про повторявшееся или долгое. two days ago — один раз."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Один раз или много?",
   "hint": "Найди глаголы, которые рассказывают о том, что случилось один раз. Их нельзя заменить на used to.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые *нельзя* заменить на used to.",
     "text": "As a child, I lived by the sea. Every morning I swam before breakfast. One day I found a bottle with a message inside. My dad read it to me. We often played on that beach.",
     "ok": [
      17,
      26
     ],
     "notes": {
      "17": "Нашёл один раз (one day) — только Past Simple.",
      "26": "Прочитал записку один раз — только Past Simple.",
      "4": "Жил долго — можно *used to live*.",
      "11": "Every morning — много раз: можно *used to swim*.",
      "32": "often — много раз: можно *used to play*."
     },
     "why": "found и read — один раз, только Past Simple. lived, swam, played — долго или много раз, можно used to.",
     "retry": {
      "task": "Нажми на все глаголы, которые *нельзя* заменить на used to.",
      "text": "As a girl, my mum had a pony. She rode it every day. One winter the pony got very ill. A vet came and helped it. After that, Mum always gave the pony extra carrots.",
      "ok": [
       17,
       22,
       24
      ],
      "notes": {
       "17": "Заболел той зимой, один раз — только Past Simple.",
       "22": "Ветеринар пришёл один раз — только Past Simple.",
       "24": "Помог один раз — только Past Simple.",
       "5": "Пони был долго — можно *used to have*.",
       "9": "every day — много раз: можно *used to ride*.",
       "30": "always — много раз: можно *used to give*."
      },
      "why": "got, came, helped — один раз, только Past Simple. had, rode, gave — долго или много раз, можно used to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Один раз — Past Simple, без used to. Много раз — used to + начальная форма.",
   "items": [
    {
     "ru": "Вчера я встретил старого друга.",
     "words": [
      "I",
      "met",
      "an",
      "old",
      "friend",
      "yesterday"
     ],
     "answer": "I met an old friend yesterday.",
     "alt": [
      "Yesterday I met an old friend."
     ],
     "extra": [
      "used"
     ],
     "extraWhy": {
      "used": "Встретил один раз — used to нельзя."
     },
     "why": "yesterday — один раз: *met*.",
     "other": "Начни с I met … или с Yesterday …",
     "retry": {
      "ru": "В прошлую субботу мы выиграли матч.",
      "words": [
       "we",
       "won",
       "the",
       "match",
       "last",
       "Saturday"
      ],
      "answer": "We won the match last Saturday.",
      "alt": [
       "Last Saturday we won the match."
      ],
      "extra": [
       "used"
      ],
      "extraWhy": {
       "used": "Выиграли один раз — used to нельзя."
      },
      "why": "last Saturday — один раз: *won*.",
      "other": "Начни с We won … или с Last Saturday …"
     }
    },
    {
     "ru": "Раньше мы каждую зиму катались на лыжах.",
     "words": [
      "we",
      "used",
      "to",
      "go",
      "skiing",
      "every",
      "winter"
     ],
     "answer": "We used to go skiing every winter.",
     "extra": [
      "use"
     ],
     "extraWhy": {
      "use": "Пишется с d: *used* to."
     },
     "why": "every winter — много раз: *used to go*.",
     "other": "Начни с We used to go …",
     "retry": {
      "ru": "Раньше бабушка каждое утро пекла блины.",
      "words": [
       "Granny",
       "used",
       "to",
       "make",
       "pancakes",
       "every",
       "morning"
      ],
      "answer": "Granny used to make pancakes every morning.",
      "extra": [
       "making"
      ],
      "extraWhy": {
       "making": "После used to — начальная форма *make*, без -ing."
      },
      "why": "every morning — много раз: *used to make*.",
      "other": "Начни с Granny used to make …",
      "alt": [
       "Every morning Granny used to make pancakes."
      ]
     },
     "alt": [
      "Every winter we used to go skiing."
     ]
    },
    {
     "ru": "Однажды наша кошка залезла на крышу.",
     "words": [
      "one",
      "day",
      "our",
      "cat",
      "climbed",
      "onto",
      "the",
      "roof"
     ],
     "answer": "One day our cat climbed onto the roof.",
     "extra": [
      "used"
     ],
     "extraWhy": {
      "used": "Однажды — один раз, used to нельзя."
     },
     "why": "one day — один раз: *climbed*.",
     "other": "Начни с One day our cat …",
     "retry": {
      "ru": "Однажды папа нашёл старую карту.",
      "words": [
       "one",
       "day",
       "Dad",
       "found",
       "an",
       "old",
       "map"
      ],
      "answer": "One day Dad found an old map.",
      "extra": [
       "used"
      ],
      "extraWhy": {
       "used": "Однажды — один раз, used to нельзя."
      },
      "why": "one day — один раз: *found*.",
      "other": "Начни с One day Dad …",
      "alt": [
       "Dad found an old map one day."
      ]
     },
     "alt": [
      "Our cat climbed onto the roof one day."
     ]
    }
   ]
  }
 ]
};
