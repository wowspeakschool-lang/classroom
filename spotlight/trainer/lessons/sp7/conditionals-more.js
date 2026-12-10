/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-conditionals-more",
 "grade": 7,
 "group": "10+",
 "module": "Module 5 · What the future holds",
 "topic": "Conditionals (Type 1)",
 "title": "Conditionals: when, unless, If…, call me!",
 "memo": {
  "rule": "Ещё четыре правила про *if*: когда вместо if можно сказать *when*, что значит *unless*, каким бывает результат и где ставить запятую.",
  "table": {
   "head": [
    "",
    "Пример",
    "Что важно"
   ],
   "rows": [
    [
     "{b:when}\nвместо if",
     "{b:When} you heat ice, it melts.\nКогда нагреваешь лёд, он тает.",
     "только если так бывает *всегда* (тип 0)"
    ],
    [
     "{p:unless}\n= if not",
     "We'll be late {p:unless} we hurry.\nМы опоздаем, если не поторопимся.",
     "после unless — *без* not"
    ],
    [
     "Результат:\nприказ",
     "If you see Tom, {g:tell} him to call me.\nЕсли увидишь Тома, скажи ему, чтобы позвонил мне.",
     "глагол *без to*"
    ],
    [
     "Результат:\ncan, must, may",
     "If you finish early, you {g:can go} home.\nЕсли закончишь раньше, можешь идти домой.",
     "can / must / may + глагол *без to*"
    ]
   ]
  },
  "tables": [
   {
    "title": "Запятая",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "if впереди —\n{g:запятая}",
      "If it rains{g:,} we'll stay at home.\nЕсли пойдёт дождь, мы останемся дома."
     ],
     [
      "if в конце —\n{r:без запятой}",
      "We'll stay at home if it rains.\nМы останемся дома, если пойдёт дождь."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Unless you don't hurry, you'll miss the bus.",
    "good": "Unless you hurry, you'll miss the bus.",
    "why": "unless уже значит «если *не*» — второе not не нужно."
   },
   {
    "bad": "If you finish early, you can to go home.",
    "good": "If you finish early, you can go home.",
    "why": "После can, must, may — глагол *без to*."
   },
   {
    "bad": "We'll stay at home, if it rains.",
    "good": "We'll stay at home if it rains.",
    "why": "Часть с if в конце — запятая не нужна."
   }
  ],
  "remember": "{p:unless} = if … not. В приказе и после {g:can / must / may} — глагол без to. Часть с if впереди — ставим запятую.",
  "examples": [
   {
    "en": "When you mix red and yellow, you get orange.",
    "ru": "Когда смешиваешь красный и жёлтый, получается оранжевый."
   },
   {
    "en": "She will not finish her article in time unless she works hard.",
    "ru": "Она не закончит статью вовремя, если не будет усердно работать."
   },
   {
    "en": "If you're tired, go to bed.",
    "ru": "Если устал, ложись спать."
   },
   {
    "en": "If you finish your project, you may leave early.",
    "ru": "Если закончите проект, можете уйти пораньше."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужное",
   "hint": "unless = «если не». В приказе — глагол без to.",
   "items": [
    {
     "q": "You'll miss the bus ___ you hurry.",
     "opts": [
      {
       "t": "unless",
       "ok": true,
       "why": "«Опоздаешь, *если не* поторопишься» — *unless* = if not."
      },
      {
       "t": "if",
       "why": "if you hurry — «если поторопишься», тогда как раз не опоздаешь. По смыслу нужно «если не»: *unless*."
      }
     ],
     "retry": {
      "q": "We can't go out ___ we tidy our room.",
      "opts": [
       {
        "t": "unless",
        "ok": true,
        "why": "«Не пойдём гулять, *если не* уберём комнату» — *unless* = if not."
       },
       {
        "t": "if",
        "why": "if we tidy — «если уберём», и тогда гулять как раз можно. По смыслу нужно «если не»: *unless*."
       }
      ]
     }
    },
    {
     "q": "If you feel ill, ___ to the school nurse.",
     "opts": [
      {
       "t": "go",
       "ok": true,
       "why": "Результат — приказ, совет: глагол без to — *go*."
      },
      {
       "t": "to go",
       "why": "В приказе to не ставим: просто *go*."
      },
      {
       "t": "going",
       "why": "Приказ — глагол в начальной форме, без -ing: *go*."
      }
     ],
     "retry": {
      "q": "If you see a fire, ___ the fire brigade.",
      "opts": [
       {
        "t": "call",
        "ok": true,
        "why": "Результат — приказ: глагол без to — *call*."
       },
       {
        "t": "to call",
        "why": "В приказе to не ставим: просто *call*."
       },
       {
        "t": "calling",
        "why": "Приказ — глагол в начальной форме, без -ing: *call*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужна ли запятая?",
   "say": "Запятые убраны. Разложи предложения.",
   "hint": "Смотри, где стоит часть с if (unless, when): впереди — запятая, в конце — без запятой.",
   "items": [
    {
     "cols": [
      "Нужна запятая",
      "Без запятой"
     ],
     "why": "If-часть впереди — запятая; в конце — без неё.",
     "cards": [
      {
       "t": "If it rains we'll stay at home.",
       "c": 0,
       "why": "Часть с if стоит впереди — после неё запятая. If it rains*,* we'll…"
      },
      {
       "t": "We'll stay at home if it rains.",
       "c": 1,
       "why": "Часть с if стоит в конце — запятая не нужна."
      },
      {
       "t": "Unless you hurry you'll be late.",
       "c": 0,
       "why": "Часть с unless впереди — запятая: Unless you hurry*,* you'll…"
      },
      {
       "t": "You'll be late unless you hurry.",
       "c": 1,
       "why": "Часть с unless в конце — запятая не нужна."
      },
      {
       "t": "When you heat ice it melts.",
       "c": 0,
       "why": "Часть с when впереди — запятая: When you heat ice*,* it melts."
      },
      {
       "t": "Call me if you need help.",
       "c": 1,
       "why": "Часть с if стоит в конце — запятая не нужна."
      }
     ],
     "retry": {
      "cols": [
       "Нужна запятая",
       "Без запятой"
      ],
      "why": "If-часть впереди — запятая; в конце — без неё.",
      "cards": [
       {
        "t": "If you're hungry have a sandwich.",
        "c": 0,
        "why": "Часть с if стоит впереди — после неё запятая. If you're hungry*,* have…"
       },
       {
        "t": "Have a sandwich if you're hungry.",
        "c": 1,
        "why": "Часть с if стоит в конце — запятая не нужна."
       },
       {
        "t": "Unless we leave now we'll miss the film.",
        "c": 0,
        "why": "Часть с unless впереди — запятая: Unless we leave now*,* we'll…"
       },
       {
        "t": "We'll miss the film unless we leave now.",
        "c": 1,
        "why": "Часть с unless в конце — запятая не нужна."
       },
       {
        "t": "If you finish early you can go home.",
        "c": 0,
        "why": "Часть с if стоит впереди — после неё запятая. If you finish early*,* you can…"
       },
       {
        "t": "You can borrow my bike if you want.",
        "c": 1,
        "why": "Часть с if стоит в конце — запятая не нужна."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "hint": "После can / must / may и в приказе — глагол без to. unless = if not.",
   "items": [
    {
     "q": "If you finish the test early, you ___ (can / go) home.",
     "answers": [
      "can go"
     ],
     "why": "can + глагол без to: *can go*.",
     "wrong": [
      {
       "a": [
        "can to go"
       ],
       "why": "После can, must, may — глагол без to: *can go*."
      },
      {
       "a": [
        "can going",
        "can goes"
       ],
       "why": "После can — начальная форма глагола: *can go*."
      }
     ],
     "retry": {
      "q": "If you want to swim in the lake, you ___ (must / ask) your parents first.",
      "answers": [
       "must ask"
      ],
      "why": "must + глагол без to: *must ask*.",
      "wrong": [
       {
        "a": [
         "must to ask"
        ],
        "why": "После can, must, may — глагол без to: *must ask*."
       },
       {
        "a": [
         "must asking",
         "must asks"
        ],
        "why": "После must — начальная форма глагола: *must ask*."
       }
      ]
     }
    },
    {
     "q": "___ you hurry, you'll miss the train. (= If you don't hurry)",
     "answers": [
      "unless"
     ],
     "why": "If you don't = *unless*: «если не».",
     "wrong": [
      {
       "a": [
        "if"
       ],
       "why": "if you hurry — «если поторопишься». А нужно «если не»: *unless*."
      },
      {
       "a": [
        "when"
       ],
       "why": "when — «когда». А нужно «если не»: *unless*."
      }
     ],
     "retry": {
      "q": "___ it rains, we'll play tennis tomorrow. (= If it doesn't rain)",
      "answers": [
       "unless"
      ],
      "why": "If it doesn't = *unless*: «если не».",
      "wrong": [
       {
        "a": [
         "if"
        ],
        "why": "if it rains — «если пойдёт дождь». А нужно «если не»: *unless*."
       },
       {
        "a": [
         "when"
        ],
        "why": "when — «когда». А нужно «если не»: *unless*."
       }
      ]
     }
    },
    {
     "q": "If you're cold, ___ (put on) your jacket.",
     "answers": [
      "put on"
     ],
     "why": "Результат — совет, приказ: глагол без to — *put on*.",
     "wrong": [
      {
       "a": [
        "to put on"
       ],
       "why": "В приказе to не ставим: *put on*."
      },
      {
       "a": [
        "putting on",
        "puts on"
       ],
       "why": "Приказ — начальная форма глагола: *put on*."
      }
     ],
     "retry": {
      "q": "If you're thirsty, ___ (drink) some water.",
      "answers": [
       "drink"
      ],
      "why": "Результат — совет, приказ: глагол без to — *drink*.",
      "wrong": [
       {
        "a": [
         "to drink"
        ],
        "why": "В приказе to не ставим: *drink*."
       },
       {
        "a": [
         "drinking",
         "drinks"
        ],
        "why": "Приказ — начальная форма глагола: *drink*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мама уходит на работу",
   "hint": "Приказ и can / must / may — глагол без to. unless = «если не».",
   "items": [
    {
     "names": [
      "Mum",
      "Tom"
     ],
     "scene": "Мама уходит на работу и оставляет Тому указания.",
     "lines": [
      {
       "who": 0,
       "t": "Tom, if you get hungry, ___ the pizza in the fridge.",
       "opts": [
        {
         "t": "eat",
         "ok": true,
         "why": "Совет-приказ — глагол без to: *eat*."
        },
        {
         "t": "to eat",
         "why": "В приказе to не ставим: просто *eat*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Can I play computer games?"
      },
      {
       "who": 0,
       "t": "Only after your homework. ___ you finish it, you can't play.",
       "opts": [
        {
         "t": "Unless",
         "ok": true,
         "why": "«Не будешь играть, *если не* закончишь» — *Unless* = if not."
        },
        {
         "t": "If",
         "why": "If you finish it, you can't play — «если закончишь, играть нельзя». Нет смысла! Нужно *Unless*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And what if Grandma calls?"
      },
      {
       "who": 0,
       "t": "If she calls, you ___ her I'm at work.",
       "opts": [
        {
         "t": "can tell",
         "ok": true,
         "why": "can + глагол без to: *can tell*."
        },
        {
         "t": "can to tell",
         "why": "После can, must, may — глагол без to: *can tell*."
        },
        {
         "t": "can telling",
         "why": "После can — начальная форма глагола: *can tell*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, Mum. Bye!"
      }
     ],
     "why": "eat (приказ), Unless (= if not), can tell (can + глагол без to).",
     "retry": {
      "names": [
       "Coach",
       "Max"
      ],
      "scene": "Тренер даёт команде советы перед матчем.",
      "lines": [
       {
        "who": 0,
        "t": "Listen, everybody! If you feel tired, ___ me.",
        "opts": [
         {
          "t": "tell",
          "ok": true,
          "why": "Приказ — глагол без to: *tell*."
         },
         {
          "t": "to tell",
          "why": "В приказе to не ставим: просто *tell*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can we drink water during the game?"
       },
       {
        "who": 0,
        "t": "Yes. If you're thirsty, you ___ some water.",
        "opts": [
         {
          "t": "may drink",
          "ok": true,
          "why": "may + глагол без to: *may drink*."
         },
         {
          "t": "may to drink",
          "why": "После can, must, may — глагол без to: *may drink*."
         },
         {
          "t": "may drinking",
          "why": "После may — начальная форма глагола: *may drink*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK!"
       },
       {
        "who": 0,
        "t": "And remember: ___ you play as a team, you won't win.",
        "opts": [
         {
          "t": "unless",
          "ok": true,
          "why": "«Не победите, *если не* будете играть командой» — *unless* = if not."
         },
         {
          "t": "if",
          "why": "if you play as a team, you won't win — «если будете играть командой, не победите». Нет смысла! Нужно *unless*."
         }
        ]
       }
      ],
      "why": "tell (приказ), may drink (may + глагол без to), unless (= if not)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "unless = if … not",
   "say": "Найди пару с тем же смыслом.",
   "hint": "unless = if … not. Не забудь: he, she, it — doesn't, остальные — don't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Unless you study,",
       "r": "If you don't study,",
       "why": "unless you study = if you *don't* study."
      },
      {
       "l": "Unless it rains,",
       "r": "If it doesn't rain,",
       "why": "it — *doesn't*: if it doesn't rain."
      },
      {
       "l": "Unless Mum helps us,",
       "r": "If Mum doesn't help us,",
       "why": "Mum (she) — *doesn't*: if Mum doesn't help us."
      },
      {
       "l": "Unless we leave now,",
       "r": "If we don't leave now,",
       "why": "we — *don't*: if we don't leave now."
      },
      {
       "l": "Unless Tom calls,",
       "r": "If Tom doesn't call,",
       "why": "Tom (he) — *doesn't*: if Tom doesn't call."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Unless you hurry,",
        "r": "If you don't hurry,",
        "why": "unless you hurry = if you *don't* hurry."
       },
       {
        "l": "Unless it snows,",
        "r": "If it doesn't snow,",
        "why": "it — *doesn't*: if it doesn't snow."
       },
       {
        "l": "Unless Dad agrees,",
        "r": "If Dad doesn't agree,",
        "why": "Dad (he) — *doesn't*: if Dad doesn't agree."
       },
       {
        "l": "Unless they invite us,",
        "r": "If they don't invite us,",
        "why": "they — *don't*: if they don't invite us."
       },
       {
        "l": "Unless Kate comes,",
        "r": "If Kate doesn't come,",
        "why": "Kate (she) — *doesn't*: if Kate doesn't come."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с unless",
   "say": "Перепиши предложение, используя unless.",
   "hint": "if … don't / doesn't → unless + глагол *без* not.",
   "items": [
    {
     "src": "If you don't water the plants, they'll die.",
     "answers": [
      "Unless you water the plants, they'll die.",
      "Unless you water the plants, they will die.",
      "They'll die unless you water the plants.",
      "They will die unless you water the plants."
     ],
     "why": "If you don't water = *Unless you water*.",
     "wrong": [
      {
       "a": [
        "Unless you don't water the plants, they'll die.",
        "Unless you don't water the plants, they will die."
       ],
       "why": "unless уже значит «если не» — второе not не нужно."
      },
      {
       "a": [
        "Unless you will water the plants, they'll die."
       ],
       "why": "В части с unless will не ставим, как и с if: *Unless you water*."
      }
     ],
     "other": "Начни так: Unless you water the plants, …",
     "retry": {
      "src": "If you don't wear a coat, you'll get cold.",
      "answers": [
       "Unless you wear a coat, you'll get cold.",
       "Unless you wear a coat, you will get cold.",
       "You'll get cold unless you wear a coat.",
       "You will get cold unless you wear a coat."
      ],
      "why": "If you don't wear = *Unless you wear*.",
      "wrong": [
       {
        "a": [
         "Unless you don't wear a coat, you'll get cold.",
         "Unless you don't wear a coat, you will get cold."
        ],
        "why": "unless уже значит «если не» — второе not не нужно."
       },
       {
        "a": [
         "Unless you will wear a coat, you'll get cold."
        ],
        "why": "В части с unless will не ставим, как и с if: *Unless you wear*."
       }
      ],
      "other": "Начни так: Unless you wear a coat, …"
     }
    },
    {
     "src": "If we don't leave now, we'll miss the start of the film.",
     "answers": [
      "Unless we leave now, we'll miss the start of the film.",
      "Unless we leave now, we will miss the start of the film.",
      "We'll miss the start of the film unless we leave now.",
      "We will miss the start of the film unless we leave now."
     ],
     "why": "If we don't leave = *Unless we leave*.",
     "wrong": [
      {
       "a": [
        "Unless we don't leave now, we'll miss the start of the film.",
        "Unless we don't leave now, we will miss the start of the film."
       ],
       "why": "unless уже значит «если не» — второе not не нужно."
      },
      {
       "a": [
        "Unless we will leave now, we'll miss the start of the film."
       ],
       "why": "В части с unless will не ставим: *Unless we leave*."
      }
     ],
     "other": "Начни так: Unless we leave now, …",
     "retry": {
      "src": "If Sam doesn't train hard, he won't win the race.",
      "answers": [
       "Unless Sam trains hard, he won't win the race.",
       "Unless Sam trains hard, he will not win the race.",
       "Sam won't win the race unless he trains hard.",
       "Sam will not win the race unless he trains hard."
      ],
      "why": "If Sam doesn't train = *Unless Sam trains* (he — с -s).",
      "wrong": [
       {
        "a": [
         "Unless Sam doesn't train hard, he won't win the race.",
         "Unless Sam doesn't train hard, he will not win the race."
        ],
        "why": "unless уже значит «если не» — второе not не нужно."
       },
       {
        "a": [
         "Unless Sam train hard, he won't win the race.",
         "Unless Sam train hard, he will not win the race."
        ],
        "why": "Sam (he) — с -s: *Unless Sam trains*."
       }
      ],
      "other": "Начни так: Unless Sam trains hard, …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "В приказе и после can / must / may — глагол в начальной форме: без to, без -s, без -ing.",
   "items": [
    {
     "s": "If you see Kate, tells her about the party.",
     "bad": 4,
     "fix": [
      "tell"
     ],
     "why": "Результат — приказ: начальная форма глагола, *tell*.",
     "wrong": [
      {
       "a": [
        "to tell"
       ],
       "why": "В приказе to не ставим: *tell*."
      },
      {
       "a": [
        "telling"
       ],
       "why": "Приказ — без -ing: *tell*."
      }
     ],
     "pick": {
      "2": "*see* — верно: с you без -s."
     },
     "retry": {
      "s": "If you're cold, closes the window.",
      "bad": 3,
      "fix": [
       "close"
      ],
      "why": "Результат — приказ: начальная форма глагола, *close*.",
      "wrong": [
       {
        "a": [
         "to close"
        ],
        "why": "В приказе to не ставим: *close*."
       },
       {
        "a": [
         "closing"
        ],
        "why": "Приказ — без -ing: *close*."
       }
      ],
      "pick": {
       "1": "*you're* — верно."
      }
     }
    },
    {
     "s": "If you finish your homework, you can watches TV.",
     "bad": 7,
     "fix": [
      "watch"
     ],
     "why": "После can — начальная форма глагола: *can watch*.",
     "wrong": [
      {
       "a": [
        "to watch"
       ],
       "why": "После can, must, may — глагол без to: *can watch*."
      },
      {
       "a": [
        "watching"
       ],
       "why": "После can — без -ing: *can watch*."
      }
     ],
     "pick": {
      "2": "*finish* — верно: с you без -es."
     },
     "retry": {
      "s": "If you feel ill, you must stays at home.",
      "bad": 6,
      "fix": [
       "stay"
      ],
      "why": "После must — начальная форма глагола: *must stay*.",
      "wrong": [
       {
        "a": [
         "to stay"
        ],
        "why": "После can, must, may — глагол без to: *must stay*."
       },
       {
        "a": [
         "staying"
        ],
        "why": "После must — без -ing: *must stay*."
       }
      ],
      "pick": {
       "2": "*feel* — верно: с you без -s."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь запятую, unless без not, глагол без to, а when — только для того, что бывает всегда.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "When you heat ice, it melts.",
       "ok": true,
       "why": "Верно: так бывает всегда — вместо if можно when.",
       "brief": "всегда — можно when."
      },
      {
       "s": "Unless you don't study, you'll fail the test.",
       "ok": false,
       "why": "unless уже значит «если не»: *Unless you study*, you'll fail.",
       "brief": "лишнее not."
      },
      {
       "s": "We'll go to the park if the weather is nice.",
       "ok": true,
       "why": "Верно: if-часть в конце — без запятой.",
       "brief": "if в конце — без запятой."
      },
      {
       "s": "If it snows we'll make a snowman.",
       "ok": false,
       "why": "if-часть впереди — нужна запятая: If it snows*,* we'll…",
       "brief": "нужна запятая."
      },
      {
       "s": "You can to borrow my bike if you want.",
       "ok": false,
       "why": "После can — без to: *You can borrow*.",
       "brief": "can без to."
      },
      {
       "s": "If you see Ann, give her this book.",
       "ok": true,
       "why": "Верно: результат — приказ без to, после if-части запятая.",
       "brief": "приказ — всё верно."
      }
     ],
     "why": "unless без not; can / must / may и приказ — без to; if впереди — запятая.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "When you mix blue and yellow, you get green.",
        "ok": true,
        "why": "Верно: так бывает всегда — вместо if можно when.",
        "brief": "всегда — можно when."
       },
       {
        "s": "Unless it doesn't rain, we'll have a barbecue.",
        "ok": false,
        "why": "unless уже значит «если не»: *Unless it rains*, we'll…",
        "brief": "лишнее not."
       },
       {
        "s": "Call me if you need help.",
        "ok": true,
        "why": "Верно: приказ без to, if-часть в конце — без запятой.",
        "brief": "всё верно."
       },
       {
        "s": "If you finish early you may leave.",
        "ok": false,
        "why": "if-часть впереди — нужна запятая: If you finish early*,* you may leave.",
        "brief": "нужна запятая."
       },
       {
        "s": "If you're ill, you must to stay in bed.",
        "ok": false,
        "why": "После must — без to: *you must stay*.",
        "brief": "must без to."
       }
      ],
      "why": "unless без not; can / must / may и приказ — без to; if впереди — запятая."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где запятая?",
   "hint": "Запятая ставится после части с if (when, unless), если эта часть стоит впереди.",
   "items": [
    {
     "task": "Запятые пропали. Нажми на слова, после которых нужна запятая.",
     "text": "If it's sunny tomorrow we'll go to the beach. We'll take a picnic if Mum makes sandwiches. If you want to come call me tonight.",
     "ok": [
      3,
      21
     ],
     "notes": {
      "12": "*picnic* — дальше if-часть, но она в конце: запятая не нужна.",
      "16": "if-часть в конце предложения — запятая не нужна."
     },
     "why": "If it's sunny tomorrow*,* we'll go… If you want to come*,* call me… Во втором предложении if-часть в конце — без запятой.",
     "retry": {
      "task": "Запятые пропали. Нажми на слова, после которых нужна запятая.",
      "text": "If you finish early you can help me. I'll make pancakes if you buy some eggs. When you heat butter it melts.",
      "ok": [
       3,
       19
      ],
      "notes": {
       "10": "*pancakes* — дальше if-часть, но она в конце: запятая не нужна.",
       "15": "if-часть в конце предложения — запятая не нужна."
      },
      "why": "If you finish early*,* you can… When you heat butter*,* it melts. Во втором предложении if-часть в конце — без запятой."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "when вместо if — только когда так бывает всегда.",
   "items": [
    {
     "q": "В трёх предложениях if можно заменить на when. Где нельзя?",
     "cards": [
      {
       "t": "If you heat ice, it melts.",
       "why": "Так бывает всегда — можно When you heat ice… Подходит."
      },
      {
       "t": "If you mix blue and yellow, you get green.",
       "why": "Так бывает всегда — можно When you mix… Подходит."
      },
      {
       "t": "If you drop a glass, it breaks.",
       "why": "Так бывает всегда — можно When you drop… Подходит."
      },
      {
       "t": "If it rains tomorrow, we'll stay at home.",
       "ok": true,
       "why": "Это не факт, а то, что *может* случиться завтра. When значило бы «когда точно пойдёт дождь» — смысл другой."
      }
     ],
     "why": "when вместо if — только в типе 0, когда так бывает всегда.",
     "retry": {
      "q": "В трёх предложениях if можно заменить на when. Где нельзя?",
      "cards": [
       {
        "t": "If you don't eat, you get hungry.",
        "why": "Так бывает всегда — можно When you don't eat… Подходит."
       },
       {
        "t": "If you heat water, it boils.",
        "why": "Так бывает всегда — можно When you heat… Подходит."
       },
       {
        "t": "If Dad agrees, we'll go camping.",
        "ok": true,
        "why": "Это не факт: папа *может* и не согласиться. When значило бы «когда папа точно согласится» — смысл другой."
       },
       {
        "t": "If the sun goes down, it gets dark.",
        "why": "Так бывает всегда — можно When the sun goes down… Подходит."
       }
      ],
      "why": "when вместо if — только в типе 0, когда так бывает всегда."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Приказ и can / must / may — глагол без to.",
   "items": [
    {
     "ru": "Если увидишь Тома, скажи ему, чтобы позвонил мне.",
     "words": [
      "if",
      "you",
      "see",
      "Tom",
      "tell",
      "him",
      "to",
      "call",
      "me"
     ],
     "extra": [
      "will"
     ],
     "answer": "If you see Tom, tell him to call me.",
     "alt": [
      "Tell him to call me if you see Tom."
     ],
     "why": "If you see Tom (Present Simple), tell him… (приказ).",
     "extraWhy": {
      "will": "В части с if will не ставим, а приказ строится без will: просто *tell*."
     },
     "retry": {
      "ru": "Ты можешь взять мой велосипед, если хочешь.",
      "words": [
       "you",
       "can",
       "borrow",
       "my",
       "bike",
       "if",
       "you",
       "want"
      ],
      "extra": [
       "to"
      ],
      "answer": "You can borrow my bike if you want.",
      "alt": [
       "If you want, you can borrow my bike."
      ],
      "why": "can + глагол без to: *can borrow*. If-часть в конце — без запятой.",
      "extraWhy": {
       "to": "После can, must, may — глагол без to: *can borrow*."
      }
     }
    }
   ]
  }
 ]
};
