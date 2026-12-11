/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-passive-modals-get",
 "grade": 11,
 "group": "10+",
 "module": "Module 4 · Danger!",
 "topic": "Passive Voice",
 "title": "Passive Voice: must be done, can be seen; got hurt",
 "memo": {
  "rule": "После *can, must, should, may* и после *have to, need to* пассив — *be + V3*. В разговоре вместо be часто говорят *get*, когда что-то случилось *неожиданно* (got hurt, got lost).",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "can / must / should / may",
     "+ {b:be} + {o:V3}",
     "The castle {b:can be} {o:seen} from here.\nЗамок видно отсюда."
    ],
    [
     "has to / have to / need to",
     "+ {b:be} + {o:V3}",
     "This form {b:has to be} {o:signed}.\nЭту форму нужно подписать."
    ],
    [
     "нельзя",
     "{r:mustn't / must not}\n+ {b:be} + {o:V3}",
     "Medicines {r:mustn't} {b:be} {o:left} near children.\nЛекарства нельзя оставлять рядом с детьми."
    ]
   ]
  },
  "tables": [
   {
    "title": "get вместо be",
    "head": [
     "",
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "{b:be}",
      "обычный пассив, в любом стиле",
      "He {b:was} {o:hurt} in the accident.\nОн пострадал в аварии."
     ],
     [
      "{g:get}",
      "разговорно: случилось *неожиданно*, часто неприятно",
      "He {g:got} {o:hurt} playing football.\nОн ушибся, играя в футбол."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Medicines must be keep in a safe place.",
    "good": "Medicines must be kept in a safe place.",
    "why": "После be — *V3*: kept."
   },
   {
    "bad": "This form has to signed.",
    "good": "This form has to be signed.",
    "why": "После has to — *be* + V3."
   },
   {
    "bad": "We got lose in the forest.",
    "good": "We got lost in the forest.",
    "why": "После get — *V3*: lost."
   }
  ],
  "remember": "Модальный + {b:be} + {o:V3}: can be seen, must be kept, has to be done. {g:get} + {o:V3} — разговорно, когда что-то случилось неожиданно: got hurt, got lost.",
  "note": "be после модальных не меняется: не must is, не can are — всегда be. Частые сочетания с get: got hurt, got lost, got stuck, got bitten, got stolen.",
  "examples": [
   {
    "en": "A burn should be cooled with cold water.",
    "ru": "Ожог нужно охладить холодной водой."
   },
   {
    "en": "The lift must not be used in case of fire.",
    "ru": "При пожаре лифтом пользоваться нельзя."
   },
   {
    "en": "We got lost in the mountains.",
    "ru": "Мы заблудились в горах."
   },
   {
    "en": "My brother got bitten by a dog last summer.",
    "ru": "Прошлым летом моего брата укусила собака."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "can / must / should + be + V3; has to / have to + be + V3. После be — всегда V3.",
   "items": [
    {
     "q": "First aid tip: a burn ___ with cold water for ten minutes.",
     "opts": [
      {
       "t": "should be cooled",
       "ok": true,
       "why": "should + *be* + V3: *should be cooled*."
      },
      {
       "t": "should cooled",
       "why": "После модального — *be* + V3: should *be* cooled."
      },
      {
       "t": "should be cool",
       "why": "После be — *V3* (3-я форма): should be *cooled*."
      }
     ],
     "retry": {
      "q": "First aid tip: a deep cut ___ by a doctor.",
      "opts": [
       {
        "t": "should be checked",
        "ok": true,
        "why": "should + *be* + V3: *should be checked*."
       },
       {
        "t": "should checked",
        "why": "После модального — *be* + V3: should *be* checked."
       },
       {
        "t": "should be check",
        "why": "После be — *V3* (3-я форма): should be *checked*."
       }
      ]
     }
    },
    {
     "q": "On a clear day, the top of the mountain ___ from our window.",
     "opts": [
      {
       "t": "can be seen",
       "ok": true,
       "why": "can + *be* + V3: *can be seen*."
      },
      {
       "t": "can see",
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: the top of the mountain *can be seen*."
      },
      {
       "t": "can be saw",
       "why": "После be — *V3* (3-я форма): can be *seen* (saw — это Past Simple)."
      }
     ],
     "retry": {
      "q": "In June, wild strawberries ___ in this forest.",
      "opts": [
       {
        "t": "can be found",
        "ok": true,
        "why": "can + *be* + V3: *can be found*."
       },
       {
        "t": "can find",
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: wild strawberries *can be found*."
       },
       {
        "t": "can be find",
        "why": "После be — *V3* (3-я форма): can be *found*."
       }
      ]
     }
    },
    {
     "q": "This form ___ by one of your parents.",
     "opts": [
      {
       "t": "has to be signed",
       "ok": true,
       "why": "has to + *be* + V3: *has to be signed*."
      },
      {
       "t": "has to sign",
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: This form *has to be signed*."
      },
      {
       "t": "has be signed",
       "why": "После has нужно *to*: has *to* be signed."
      }
     ],
     "retry": {
      "q": "All mobile phones ___ off before the exam.",
      "opts": [
       {
        "t": "have to be switched",
        "ok": true,
        "why": "have to + *be* + V3: *have to be switched* off."
       },
       {
        "t": "have to switch",
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: All mobile phones *have to be switched* off."
       },
       {
        "t": "has to be switched",
        "why": "Phones — много: *have* to be switched."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пассив с модальным",
   "say": "Впиши модальный, be и V3 глагола.",
   "hint": "Модальный из скобок + be + V3 глагола. mustn't / must not + be + V3 — нельзя. Plastic, project — одно: has to; много — have to.",
   "items": [
    {
     "q": "Medicines ___ (must / keep) in a safe place.",
     "answers": [
      "must be kept"
     ],
     "why": "must + *be* + V3: *must be kept*.",
     "wrong": [
      {
       "a": [
        "must keep"
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: Medicines *must be kept*."
      },
      {
       "a": [
        "must be keep"
       ],
       "why": "После be — *V3* (3-я форма): must be *kept*."
      },
      {
       "a": [
        "must kept"
       ],
       "why": "После модального — *be* + V3: must *be* kept."
      }
     ],
     "other": "Впиши must be и V3 глагола keep.",
     "retry": {
      "q": "Sharp knives ___ (must / store) out of children's reach.",
      "answers": [
       "must be stored"
      ],
      "why": "must + *be* + V3: *must be stored*.",
      "wrong": [
       {
        "a": [
         "must store"
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: Sharp knives *must be stored*."
       },
       {
        "a": [
         "must be store"
        ],
        "why": "После be — *V3* (3-я форма): must be *stored*."
       },
       {
        "a": [
         "must stored"
        ],
        "why": "После модального — *be* + V3: must *be* stored."
       }
      ],
      "other": "Впиши must be и V3 глагола store."
     }
    },
    {
     "q": "In case of fire, the lift ___ (must not / use).",
     "answers": [
      "must not be used",
      "mustn't be used"
     ],
     "why": "Нельзя: must not + *be* + V3 — *must not be used*.",
     "wrong": [
      {
       "a": [
        "must not use",
        "mustn't use"
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: the lift *must not be used*."
      },
      {
       "a": [
        "must not be use",
        "mustn't be use"
       ],
       "why": "После be — *V3* (3-я форма): must not be *used*."
      }
     ],
     "other": "Впиши must not be и V3 глагола use.",
     "retry": {
      "q": "Fireworks ___ (must not / sell) to children.",
      "answers": [
       "must not be sold",
       "mustn't be sold"
      ],
      "why": "Нельзя: must not + *be* + V3 — *must not be sold*.",
      "wrong": [
       {
        "a": [
         "must not sell",
         "mustn't sell"
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: Fireworks *must not be sold*."
       },
       {
        "a": [
         "must not be sell",
         "mustn't be sell",
         "must not be selled",
         "mustn't be selled"
        ],
        "why": "После be — *V3* (3-я форма): must not be *sold*."
       }
      ],
      "other": "Впиши must not be и V3 глагола sell."
     }
    },
    {
     "q": "Plastic ___ (have to / wash) before it goes in the recycling bin.",
     "answers": [
      "has to be washed"
     ],
     "why": "Plastic — одно: has to + *be* + V3 — *has to be washed*.",
     "wrong": [
      {
       "a": [
        "have to be washed"
       ],
       "why": "Plastic — одно: *has* to be washed."
      },
      {
       "a": [
        "has to wash"
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: Plastic *has to be washed*."
      },
      {
       "a": [
        "has to be wash"
       ],
       "why": "После be — *V3* (3-я форма): has to be *washed*."
      }
     ],
     "other": "Впиши has to be и V3 глагола wash.",
     "retry": {
      "q": "Your project ___ (have to / hand) in by Friday.",
      "answers": [
       "has to be handed"
      ],
      "why": "Project — один: has to + *be* + V3 — *has to be handed* in.",
      "wrong": [
       {
        "a": [
         "have to be handed"
        ],
        "why": "Project — один: *has* to be handed in."
       },
       {
        "a": [
         "has to hand"
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: Your project *has to be handed* in."
       },
       {
        "a": [
         "has to be hand"
        ],
        "why": "После be — *V3* (3-я форма): has to be *handed*."
       },
       {
        "a": [
         "has to be handed in"
        ],
        "why": "in уже стоит после пропуска — впиши только *has to be handed*."
       }
      ],
      "other": "Впиши has to be и V3 глагола hand."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Из активного — в пассив",
   "say": "Напиши предложение целиком.",
   "hint": "Модальный остаётся тот же, после него — be + V3. You, we не пишем.",
   "items": [
    {
     "src": "You must wash this cut with clean water.",
     "task": "Перепиши в пассиве. Начни с This cut…",
     "answers": [
      "This cut must be washed with clean water."
     ],
     "why": "must wash → *must be washed*.",
     "wrong": [
      {
       "a": [
        "This cut must wash with clean water."
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: This cut *must be washed*."
      },
      {
       "a": [
        "This cut must be wash with clean water."
       ],
       "why": "После be — *V3* (3-я форма): must be *washed*."
      },
      {
       "a": [
        "This cut must washed with clean water."
       ],
       "why": "После модального — *be* + V3: must *be* washed."
      }
     ],
     "other": "Начни с This cut must be…",
     "retry": {
      "src": "You should cool a burn with cold water.",
      "task": "Перепиши в пассиве. Начни с A burn…",
      "answers": [
       "A burn should be cooled with cold water."
      ],
      "why": "should cool → *should be cooled*.",
      "wrong": [
       {
        "a": [
         "A burn should cool with cold water."
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: A burn *should be cooled*."
       },
       {
        "a": [
         "A burn should be cool with cold water."
        ],
        "why": "После be — *V3* (3-я форма): should be *cooled*."
       },
       {
        "a": [
         "A burn should cooled with cold water."
        ],
        "why": "После модального — *be* + V3: should *be* cooled."
       }
      ],
      "other": "Начни с A burn should be…"
     }
    },
    {
     "src": "We have to clean the beach after the storm.",
     "task": "Перепиши в пассиве. Начни с The beach…",
     "answers": [
      "The beach has to be cleaned after the storm."
     ],
     "why": "have to clean → *has to be cleaned*; beach — один: has.",
     "wrong": [
      {
       "a": [
        "The beach have to be cleaned after the storm."
       ],
       "why": "The beach — один: *has* to be cleaned."
      },
      {
       "a": [
        "The beach has to clean after the storm."
       ],
       "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The beach *has to be cleaned*."
      },
      {
       "a": [
        "The beach has be cleaned after the storm."
       ],
       "why": "После has нужно *to*: has *to* be cleaned."
      }
     ],
     "other": "Начни с The beach has to be…",
     "retry": {
      "src": "We need to repair the roof before winter.",
      "task": "Перепиши в пассиве. Начни с The roof…",
      "answers": [
       "The roof needs to be repaired before winter."
      ],
      "why": "need to repair → *needs to be repaired*; roof — одна: needs.",
      "wrong": [
       {
        "a": [
         "The roof need to be repaired before winter."
        ],
        "why": "The roof — одна: *needs* to be repaired."
       },
       {
        "a": [
         "The roof needs to repair before winter."
        ],
        "why": "Так выходит, что предмет *сам* это делает. А с ним это делают — нужен пассив: The roof *needs to be repaired*."
       },
       {
        "a": [
         "The roof needs to be repair before winter."
        ],
        "why": "После be — *V3* (3-я форма): needs to be *repaired*."
       }
      ],
      "other": "Начни с The roof needs to be…"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ну и выходные!",
   "hint": "get + V3 — случилось неожиданно: got lost, got bitten, got hurt. После get — V3.",
   "items": [
    {
     "names": [
      "Jack",
      "Mia"
     ],
     "scene": "Джек рассказывает Мие о походе.",
     "lines": [
      {
       "who": 1,
       "t": "How was the camping trip?"
      },
      {
       "who": 0,
       "t": "Terrible! First, we ___ in the forest for three hours.",
       "opts": [
        {
         "t": "got lost",
         "ok": true,
         "why": "Заблудились — случилось неожиданно: *got lost*."
        },
        {
         "t": "got lose",
         "why": "После get — *V3* (3-я форма): got *lost*."
        },
        {
         "t": "lost",
         "why": "We lost — «мы потеряли» (что-то). «Заблудились» — *got lost*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Then what?"
      },
      {
       "who": 0,
       "t": "Then Tom ___ by a snake!",
       "opts": [
        {
         "t": "got bitten",
         "ok": true,
         "why": "Тома укусили — случилось неожиданно: *got bitten*."
        },
        {
         "t": "got bit",
         "why": "После get — *V3* (3-я форма): got *bitten*."
        },
        {
         "t": "bit",
         "why": "Tom bit — «Том укусил». А его укусили: *got bitten*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Is he OK?"
      },
      {
       "who": 0,
       "t": "Yes, it wasn't dangerous. But my tent ___ in the storm.",
       "opts": [
        {
         "t": "got damaged",
         "ok": true,
         "why": "Палатку повредило — случилось неожиданно: *got damaged*."
        },
        {
         "t": "got damage",
         "why": "После get — *V3* (3-я форма): got *damaged*."
        },
        {
         "t": "damaged",
         "why": "Палатка сама ничего не повредила — нужно get: *got damaged*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What a trip!"
      }
     ],
     "why": "get + V3 — разговорно, о неожиданном: got lost, got bitten, got damaged.",
     "retry": {
      "names": [
       "Ella",
       "Sam"
      ],
      "scene": "Элла спрашивает Сэма о футбольном матче.",
      "lines": [
       {
        "who": 0,
        "t": "Why are you limping?"
       },
       {
        "who": 1,
        "t": "I ___ in the match yesterday.",
        "opts": [
         {
          "t": "got hurt",
          "ok": true,
          "why": "Ушибся — случилось неожиданно: *got hurt*."
         },
         {
          "t": "got hurted",
          "why": "После get — *V3* (3-я форма): got *hurt* (hurt — hurt — hurt)."
         },
         {
          "t": "hurt",
          "why": "I hurt — нужно сказать, что именно (I hurt my leg). «Я ушибся» — *got hurt*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did you win at least?"
       },
       {
        "who": 1,
        "t": "No. And two of our players ___ off for arguing with the referee!",
        "opts": [
         {
          "t": "got sent",
          "ok": true,
          "why": "Их удалили — случилось неожиданно: *got sent* off."
         },
         {
          "t": "got send",
          "why": "После get — *V3* (3-я форма): got *sent* off."
         },
         {
          "t": "sent",
          "why": "Так выходит, что игроки *сами* кого-то удалили. А удалили их: *got sent* off."
         }
        ]
       },
       {
        "who": 0,
        "t": "What a day!"
       },
       {
        "who": 1,
        "t": "And on the way home, our bus ___ in traffic for an hour.",
        "opts": [
         {
          "t": "got stuck",
          "ok": true,
          "why": "Застряли — случилось неожиданно: *got stuck*."
         },
         {
          "t": "got stick",
          "why": "После get — *V3* (3-я форма): got *stuck*."
         },
         {
          "t": "stuck",
          "why": "Без get (или be) так нельзя: автобус *застрял* — *got stuck*."
         }
        ]
       }
      ],
      "why": "get + V3 — разговорно, о неожиданном: got hurt, got sent off, got stuck."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно, нужно или нельзя?",
   "say": "Разложи правила по столбикам.",
   "hint": "can / may + be + V3 — можно; must / has to + be + V3 — нужно; mustn't / must not + be + V3 — нельзя.",
   "items": [
    {
     "cols": [
      "можно",
      "нужно",
      "нельзя"
     ],
     "why": "can / may — можно; must / has to — нужно; mustn't / must not — нельзя.",
     "cards": [
      {
       "t": "Tickets can be bought online.",
       "c": 0,
       "why": "can be bought — билеты можно купить."
      },
      {
       "t": "The museum may be visited for free on Sundays.",
       "c": 0,
       "why": "may be visited — по воскресеньям можно бесплатно."
      },
      {
       "t": "All bags must be checked at the entrance.",
       "c": 1,
       "why": "must be checked — сумки нужно проверить."
      },
      {
       "t": "This medicine has to be taken after meals.",
       "c": 1,
       "why": "has to be taken — лекарство нужно принимать после еды."
      },
      {
       "t": "Phones mustn't be used during the exam.",
       "c": 2,
       "why": "mustn't be used — телефонами пользоваться нельзя."
      },
      {
       "t": "Food must not be taken into the wards.",
       "c": 2,
       "why": "must not be taken — еду в палаты нельзя."
      }
     ],
     "retry": {
      "cols": [
       "можно",
       "нужно",
       "нельзя"
      ],
      "why": "can / may — можно; must / has to — нужно; mustn't / must not — нельзя.",
      "cards": [
       {
        "t": "Wild animals can be seen in the park.",
        "c": 0,
        "why": "can be seen — животных можно увидеть."
       },
       {
        "t": "Bikes may be left outside the school.",
        "c": 0,
        "why": "may be left — велосипеды можно оставить."
       },
       {
        "t": "Your passport must be shown at the gate.",
        "c": 1,
        "why": "must be shown — паспорт нужно показать."
       },
       {
        "t": "The rubbish has to be taken out every evening.",
        "c": 1,
        "why": "has to be taken out — мусор нужно выносить."
       },
       {
        "t": "Dogs mustn't be left in hot cars.",
        "c": 2,
        "why": "mustn't be left — собак нельзя оставлять."
       },
       {
        "t": "Fires must not be lit in the forest.",
        "c": 2,
        "why": "must not be lit — костры разводить нельзя."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "Модальный + be + V3. После has to / should — не забудь be. После get — V3.",
   "items": [
    {
     "s": "The medicine must be keep in a cool place.",
     "bad": 4,
     "fix": [
      "kept"
     ],
     "why": "После be — *V3* (3-я форма): must be *kept*.",
     "wrong": [
      {
       "a": [
        "keeping",
        "keeped"
       ],
       "why": "После be — *V3* (3-я форма): *kept* (keep — kept — kept)."
      }
     ],
     "pick": {
      "3": "be — на месте; ошибка в V3 после него."
     },
     "retry": {
      "s": "The rubbish has to be take out every day.",
      "bad": 5,
      "fix": [
       "taken"
      ],
      "why": "После be — *V3* (3-я форма): has to be *taken* out.",
      "wrong": [
       {
        "a": [
         "took",
         "taking"
        ],
        "why": "После be — *V3* (3-я форма): *taken* (take — took — taken)."
       }
      ],
      "pick": {
       "4": "be — на месте; ошибка в V3 после него."
      }
     }
    },
    {
     "s": "This letter has to signed by your parents.",
     "bad": 4,
     "fix": [
      "be signed"
     ],
     "why": "После has to — *be* + V3: has to *be signed*.",
     "wrong": [
      {
       "a": [
        "sign"
       ],
       "why": "Письмо само не подписывает — нужен пассив: has to *be signed*."
      }
     ],
     "pick": {
      "3": "to — на месте; не хватает be."
     },
     "retry": {
      "s": "These plants should watered every day.",
      "bad": 3,
      "fix": [
       "be watered"
      ],
      "why": "После модального — *be* + V3: should *be watered*.",
      "wrong": [
       {
        "a": [
         "water"
        ],
        "why": "Растения сами не поливают — нужен пассив: should *be watered*."
       }
      ],
      "pick": {
       "2": "should — на месте; не хватает be."
      }
     }
    },
    {
     "s": "We got lose on our way to the campsite.",
     "bad": 2,
     "fix": [
      "lost"
     ],
     "why": "После get — *V3* (3-я форма): We got *lost*.",
     "wrong": [
      {
       "a": [
        "losed",
        "losing"
       ],
       "why": "После get — *V3* (3-я форма): *lost* (lose — lost — lost)."
      }
     ],
     "pick": {
      "1": "got — на месте; ошибка в V3 после него."
     },
     "retry": {
      "s": "My brother got bite by a dog last summer.",
      "bad": 3,
      "fix": [
       "bitten"
      ],
      "why": "После get — *V3* (3-я форма): got *bitten*.",
      "wrong": [
       {
        "a": [
         "bit",
         "bited"
        ],
        "why": "После get — *V3* (3-я форма): *bitten* (bite — bit — bitten)."
       }
      ],
      "pick": {
       "2": "got — на месте; ошибка в V3 после него."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Что + модальный + be + V3; или кто + got + V3.",
   "items": [
    {
     "ru": "Этот замок видно из окна.",
     "words": [
      "The",
      "castle",
      "can",
      "be",
      "seen",
      "from",
      "the",
      "window."
     ],
     "extra": [
      "see"
     ],
     "answer": "The castle can be seen from the window.",
     "alt": [],
     "why": "can + *be* + V3: *can be seen*.",
     "wrong": [],
     "extraWhy": {
      "see": "После be — V3 seen; see здесь лишнее."
     },
     "other": "Начни с The castle can…",
     "retry": {
      "ru": "Билеты можно купить онлайн.",
      "words": [
       "Tickets",
       "can",
       "be",
       "bought",
       "online."
      ],
      "extra": [
       "buy"
      ],
      "answer": "Tickets can be bought online.",
      "alt": [],
      "why": "can + *be* + V3: *can be bought*.",
      "wrong": [],
      "extraWhy": {
       "buy": "После be — V3 bought; buy здесь лишнее."
      },
      "other": "Начни с Tickets can…"
     }
    },
    {
     "ru": "Мы заблудились в лесу.",
     "words": [
      "We",
      "got",
      "lost",
      "in",
      "the",
      "forest."
     ],
     "extra": [
      "lose"
     ],
     "answer": "We got lost in the forest.",
     "alt": [],
     "why": "Заблудились — *got lost*.",
     "wrong": [],
     "extraWhy": {
      "lose": "После got — V3 lost; lose здесь лишнее."
     },
     "other": "Начни с We got…",
     "retry": {
      "ru": "Мой брат ушибся на футболе.",
      "words": [
       "My",
       "brother",
       "got",
       "hurt",
       "playing",
       "football."
      ],
      "extra": [
       "hurted"
      ],
      "answer": "My brother got hurt playing football.",
      "alt": [],
      "why": "Ушибся — *got hurt*.",
      "wrong": [],
      "extraWhy": {
       "hurted": "V3 от hurt — hurt; слова hurted нет."
      },
      "other": "Начни с My brother got…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что случилось?",
   "hint": "Ищи V3 сразу после get / got: got lost, got stung. got + прилагательное или место (got angry, got home) — не то.",
   "items": [
    {
     "task": "Нажми на V3 после got (что с ними случилось).",
     "text": "What a weekend! On Saturday we got lost in the mountains. Then my little brother got stung by a bee. On Sunday our car got stuck in the mud, and Dad got very angry.",
     "ok": [
      7,
      16,
      25
     ],
     "notes": {
      "7": "got lost — заблудились.",
      "16": "got stung — его ужалила пчела.",
      "25": "got stuck — машина застряла.",
      "33": "got angry — «рассердился»: angry — прилагательное, не V3.",
      "6": "got — нажимать нужно на V3 после него.",
      "19": "by a bee — кто ужалил, это не V3."
     },
     "why": "get + V3: got lost, got stung, got stuck. Got angry — прилагательное, не V3.",
     "retry": {
      "task": "Нажми на V3 после got (что с ней случилось).",
      "text": "Poor Lily! Yesterday her phone got stolen on the bus. Then she got caught in the rain, and her new shoes got ruined. In the evening she got home late and went straight to bed.",
      "ok": [
       6,
       13,
       22
      ],
      "notes": {
       "6": "got stolen — телефон украли.",
       "13": "got caught in the rain — попала под дождь.",
       "22": "got ruined — туфли испортились.",
       "28": "got home — «добралась домой»: home — не V3.",
       "31": "went — Past Simple, не после got.",
       "5": "got — нажимать нужно на V3 после него."
      },
      "why": "get + V3: got stolen, got caught, got ruined. Got home — «добралась», не V3."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Модальный + be + V3 (can be seen, must be taken). get + V3 (got hurt, got lost).",
   "items": [
    {
     "q": "В каком предложении ошибка?",
     "cards": [
      {
       "t": "The windows can be opened.",
       "why": "can be + V3 — верно."
      },
      {
       "t": "This form has to be filled in.",
       "why": "has to be + V3 — верно."
      },
      {
       "t": "The castle can be see from here.",
       "ok": true,
       "why": "После be — V3: can be *seen*. Остальные — без ошибок."
      },
      {
       "t": "The rubbish must be taken out.",
       "why": "must be + V3 — верно."
      }
     ],
     "why": "После be — всегда V3: can be *seen*.",
     "retry": {
      "q": "В каком предложении ошибка?",
      "cards": [
       {
        "t": "He got hurted in the match.",
        "ok": true,
        "why": "V3 от hurt — *hurt*: He got hurt. Остальные — без ошибок."
       },
       {
        "t": "We got lost in the city.",
        "why": "got + V3 lost — верно."
       },
       {
        "t": "My bike got stolen.",
        "why": "got + V3 stolen — верно."
       },
       {
        "t": "She got stung by a bee.",
        "why": "got + V3 stung — верно."
       }
      ],
      "why": "После get — V3: hurt — hurt — hurt."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Собери правило",
   "say": "Соедини начало и конец.",
   "hint": "После has to / should — be + V3; после got — V3; по смыслу: что можно увидеть, чем нельзя пользоваться.",
   "items": [
    {
     "pairs": [
      {
       "l": "In case of fire, the lift",
       "r": "must not be used.",
       "why": "При пожаре лифтом пользоваться нельзя."
      },
      {
       "l": "This medicine has to",
       "r": "be taken three times a day.",
       "why": "has to + be + V3: лекарство нужно принимать."
      },
      {
       "l": "On my first day in London, I got",
       "r": "lost on the Underground.",
       "why": "got lost — заблудился в метро."
      },
      {
       "l": "From the top of the tower, the whole city",
       "r": "can be seen.",
       "why": "can be seen — город видно."
      },
      {
       "l": "Children under twelve",
       "r": "are not allowed in the wards.",
       "why": "Детей до двенадцати в палаты не пускают."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Wet clothes should",
        "r": "be dried in the sun.",
        "why": "should + be + V3: одежду нужно сушить на солнце."
       },
       {
        "l": "In the forest, fires",
        "r": "must not be lit.",
        "why": "Костры в лесу разводить нельзя."
       },
       {
        "l": "Rare birds",
        "r": "can be seen on the island.",
        "why": "can be seen — птиц можно увидеть."
       },
       {
        "l": "During the storm, our cat got",
        "r": "stuck in a tree.",
        "why": "got stuck — кошка застряла на дереве."
       },
       {
        "l": "Your passport",
        "r": "has to be shown at the gate.",
        "why": "has to be shown — паспорт нужно показать."
       }
      ]
     }
    }
   ]
  }
 ]
};
