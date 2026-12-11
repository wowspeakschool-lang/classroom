/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-modals-infinitive",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Modal verbs (overview)",
 "title": "must be, must be doing, must have done: модальный глагол + инфинитив",
 "memo": {
  "rule": "После модального глагола (must, might, could, can't, should) глагол стоит *без to*. Но форма у него бывает разная — она показывает, *когда* было действие: сейчас или уже в прошлом.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "сейчас,\nвообще",
     "{b:be}, {b:know}…\n(просто глагол)",
     "He must {b:be} scared.\nОн, наверное, напуган."
    ],
    [
     "сейчас,\nв процессе",
     "{b:be} + V-{o:ing}",
     "She might {b:be} sleep{o:ing}.\nМожет, она сейчас спит."
    ],
    [
     "уже было",
     "{p:have} + V3",
     "They must {p:have left}.\nОни, наверное, ушли."
    ],
    [
     "уже было,\nдолго",
     "{p:have been} + V-{o:ing}",
     "You must {p:have been} wait{o:ing} for ages!\nТы, наверное, долго ждал!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Сейчас или в прошлом?",
    "head": [
     "",
     "Сейчас",
     "В прошлом"
    ],
    "rows": [
     [
      "must",
      "She must {b:be} at home.\nОна, наверное, дома.",
      "She must {p:have been} at home.\nОна, наверное, была дома."
     ],
     [
      "can't",
      "It can't {b:be} a burglar.\nЭто не может быть грабитель.",
      "It can't {p:have been} a burglar.\nНе может быть, что это был грабитель."
     ],
     [
      "should",
      "You should {b:call} 999.\nТебе нужно позвонить в 999.",
      "You should {p:have called} 999.\nТебе следовало позвонить в 999 (а ты не позвонил)."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He must to be at home.",
    "good": "He must be at home.",
    "why": "После модального глагола — без *to*."
   },
   {
    "bad": "She must have forgot her keys.",
    "good": "She must have forgotten her keys.",
    "why": "После *have* — 3-я форма: forget — forgot — *forgotten*."
   },
   {
    "bad": "They might be sleep now.",
    "good": "They might be sleeping now.",
    "why": "Процесс сейчас: *be* + V-*ing*."
   }
  ],
  "remember": "Модальный глагол сам не меняется. Время показывает глагол после него: {b:be / do / be doing} — сейчас, {p:have done / have been doing} — уже было.",
  "note": "must — «наверняка, скорее всего»; might, could — «может быть»; can't — «не может быть»; should — «следует». После модального глагола всегда *have*, а не has.",
  "examples": [
   {
    "en": "The lights are off. They must be asleep.",
    "ru": "Свет выключен. Они, наверное, спят."
   },
   {
    "en": "Listen! Someone might be trying to get in.",
    "ru": "Слушай! Может быть, кто-то пытается забраться внутрь."
   },
   {
    "en": "The window is broken. A burglar must have got in.",
    "ru": "Окно разбито. Наверное, забрался грабитель."
   },
   {
    "en": "His clothes are wet. He must have been walking in the rain.",
    "ru": "У него мокрая одежда. Наверное, он гулял под дождём."
   },
   {
    "en": "You should have locked the door.",
    "ru": "Тебе следовало запереть дверь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Сейчас — *be* или *be* + V-ing. Уже было — *have* + V3 или *have been* + V-ing. Ищи подсказки: now, last night, all night.",
   "items": [
    {
     "q": "Don't phone Kate now. It's 2 a.m. She ___.",
     "opts": [
      {
       "t": "must be sleeping",
       "ok": true,
       "why": "Действие идёт прямо сейчас, в 2 часа ночи, — *be* + V-ing: must be sleeping."
      },
      {
       "t": "must have slept",
       "why": "*have slept* — о прошлом. А речь о том, что происходит сейчас: must be sleeping."
      },
      {
       "t": "must sleeping",
       "why": "Без *be* так нельзя: must *be* sleeping."
      }
     ],
     "retry": {
      "q": "Don't ring the doorbell. The baby ___.",
      "opts": [
       {
        "t": "might be sleeping",
        "ok": true,
        "why": "Действие идёт прямо сейчас — *be* + V-ing: might be sleeping."
       },
       {
        "t": "might have slept",
        "why": "*have slept* — о прошлом. А малыш, может быть, спит сейчас: might be sleeping."
       },
       {
        "t": "might sleeping",
        "why": "Без *be* так нельзя: might *be* sleeping."
       }
      ]
     }
    },
    {
     "q": "Mark's bike isn't in the garage. Someone ___ it last night.",
     "opts": [
      {
       "t": "must have stolen",
       "ok": true,
       "why": "Last night — прошлое: *must have* + V3. steal — stole — *stolen*."
      },
      {
       "t": "must steal",
       "why": "*must steal* — о настоящем или будущем. А велосипед пропал прошлой ночью: must have stolen."
      },
      {
       "t": "must have stole",
       "why": "После *have* — 3-я форма: steal — stole — *stolen*."
      }
     ],
     "retry": {
      "q": "The front door is open and the TV has gone. Burglars ___ in last night.",
      "opts": [
       {
        "t": "must have broken",
        "ok": true,
        "why": "Last night — прошлое: *must have* + V3. break — broke — *broken*."
       },
       {
        "t": "must break",
        "why": "*must break* — о настоящем или будущем. А взлом был прошлой ночью: must have broken."
       },
       {
        "t": "must have broke",
        "why": "После *have* — 3-я форма: break — broke — *broken*."
       }
      ]
     }
    },
    {
     "q": "Your clothes are wet and muddy. You ___ in the rain for hours!",
     "opts": [
      {
       "t": "must have been walking",
       "ok": true,
       "why": "Долго длилось в прошлом (for hours), а след виден сейчас — *have been* + V-ing."
      },
      {
       "t": "must be walk",
       "why": "Такой формы нет. Долгое действие в прошлом: must have been walking."
      },
      {
       "t": "must walk",
       "why": "*must walk* — «должен идти» сейчас. А прогулка уже была: must have been walking."
      }
     ],
     "retry": {
      "q": "Tom looks exhausted. He ___ for the exam all night.",
      "opts": [
       {
        "t": "must have been studying",
        "ok": true,
        "why": "Долго длилось в прошлом (all night), а след виден сейчас — *have been* + V-ing."
       },
       {
        "t": "must be study",
        "why": "Такой формы нет. Долгое действие в прошлом: must have been studying."
       },
       {
        "t": "must study",
        "why": "*must study* — «должен учиться» сейчас. А ночь уже прошла: must have been studying."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини с переводом",
   "say": "Обрати внимание на форму глагола после модального.",
   "hint": "*be* — сейчас; *be* + V-ing — сейчас в процессе; *have* + V3 — уже было; *have been* + V-ing — долго длилось в прошлом.",
   "items": [
    {
     "pairs": [
      {
       "l": "He might be at the police station.",
       "r": "Может быть, он сейчас в полиции.",
       "why": "*be* — просто «быть» сейчас."
      },
      {
       "l": "He might be talking to the police.",
       "r": "Может быть, он сейчас разговаривает с полицией.",
       "why": "*be talking* — разговор идёт сейчас."
      },
      {
       "l": "He might have talked to the police.",
       "r": "Может быть, он поговорил с полицией.",
       "why": "*have talked* — уже было."
      },
      {
       "l": "He might have been talking to the police for hours.",
       "r": "Может быть, он несколько часов разговаривал с полицией.",
       "why": "*have been talking* — долго длилось в прошлом."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "They must be on the mountain.",
        "r": "Они, наверное, на горе.",
        "why": "*be* — просто «быть» сейчас."
       },
       {
        "l": "They must be climbing the mountain.",
        "r": "Они, наверное, сейчас поднимаются на гору.",
        "why": "*be climbing* — подъём идёт сейчас."
       },
       {
        "l": "They must have climbed the mountain.",
        "r": "Они, наверное, поднялись на гору.",
        "why": "*have climbed* — уже было."
       },
       {
        "l": "They must have been climbing all day.",
        "r": "Они, наверное, весь день поднимались в гору.",
        "why": "*have been climbing* — долго длилось в прошлом."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши модальный глагол и глагол в нужной форме.",
   "hint": "Сначала реши, о каком времени речь. Сейчас — *be*, глагол или *be* + V-ing. Уже было — *have* + V3.",
   "items": [
    {
     "q": "Look, smoke is coming out of the kitchen! Something ___ (must / burn)!",
     "answers": [
      "must be burning"
     ],
     "why": "Дым идёт прямо сейчас — процесс: *must be* + V-ing.",
     "wrong": [
      {
       "a": [
        "must burn"
       ],
       "why": "*must burn* — «должно гореть» вообще. А горит прямо сейчас: must be burning."
      },
      {
       "a": [
        "must have burnt",
        "must have burned",
        "must have been burning"
       ],
       "why": "Это о прошлом. А дым идёт сейчас: must be burning."
      },
      {
       "a": [
        "must be burn",
        "must burning"
       ],
       "why": "Процесс сейчас = *be* + V-*ing*: must be burning."
      }
     ],
     "other": "Процесс сейчас: must be + V-ing.",
     "retry": {
      "q": "Can you hear that noise? Someone ___ (might / try) to open the window!",
      "answers": [
       "might be trying"
      ],
      "why": "Шум слышен прямо сейчас — процесс: *might be* + V-ing.",
      "wrong": [
       {
        "a": [
         "might try"
        ],
        "why": "*might try* — «может попробовать» когда-нибудь. А это происходит сейчас: might be trying."
       },
       {
        "a": [
         "might have tried",
         "might have been trying"
        ],
        "why": "Это о прошлом. А шум слышен сейчас: might be trying."
       },
       {
        "a": [
         "might be try",
         "might trying"
        ],
        "why": "Процесс сейчас = *be* + V-*ing*: might be trying."
       }
      ],
      "other": "Процесс сейчас: might be + V-ing."
     }
    },
    {
     "q": "Jack isn't answering his phone. He ___ (might / leave) it at home this morning.",
     "answers": [
      "might have left"
     ],
     "why": "Это было утром — уже в прошлом: *might have* + V3. leave — left — *left*.",
     "wrong": [
      {
       "a": [
        "might leave"
       ],
       "why": "*might leave* — о настоящем или будущем. Утро уже прошло: might have left."
      },
      {
       "a": [
        "might have leaved",
        "might have leave"
       ],
       "why": "leave — неправильный глагол: leave — left — *left*."
      },
      {
       "a": [
        "might left"
       ],
       "why": "Без *have* нельзя: might *have* left."
      }
     ],
     "other": "Уже было: might have + V3.",
     "retry": {
      "q": "Emma didn't come to football training. She ___ (could / forget) about it.",
      "answers": [
       "could have forgotten"
      ],
      "why": "Тренировка уже прошла — *could have* + V3. forget — forgot — *forgotten*.",
      "wrong": [
       {
        "a": [
         "could forget"
        ],
        "why": "*could forget* — о настоящем или будущем. Тренировка уже была: could have forgotten."
       },
       {
        "a": [
         "could have forgot",
         "could have forget",
         "could have forgetted"
        ],
        "why": "forget — неправильный глагол: forget — forgot — *forgotten*."
       },
       {
        "a": [
         "could forgotten"
        ],
        "why": "Без *have* нельзя: could *have* forgotten."
       }
      ],
      "other": "Уже было: could have + V3."
     }
    },
    {
     "q": "Look at that thing in the grass! — It ___ (can't / be) a snake. There aren't any snakes in Ireland.",
     "answers": [
      "can't be",
      "cannot be"
     ],
     "why": "Смотрим на это сейчас — простая форма: *can't be*.",
     "wrong": [
      {
       "a": [
        "can't have been",
        "cannot have been"
       ],
       "why": "*can't have been* — о прошлом. А «это» лежит в траве сейчас: can't be."
      },
      {
       "a": [
        "can't to be",
        "cannot to be"
       ],
       "why": "После модального глагола — без *to*: can't be."
      },
      {
       "a": [
        "can't being",
        "can't is",
        "can't been"
       ],
       "why": "После модального глагола — начальная форма: can't *be*."
      }
     ],
     "other": "Сейчас: can't + be.",
     "retry": {
      "q": "Look at that light in the sky! — It ___ (can't / be) a star. Stars don't move so fast.",
      "answers": [
       "can't be",
       "cannot be"
      ],
      "why": "Смотрим на это сейчас — простая форма: *can't be*.",
      "wrong": [
       {
        "a": [
         "can't have been",
         "cannot have been"
        ],
        "why": "*can't have been* — о прошлом. А огонёк в небе сейчас: can't be."
       },
       {
        "a": [
         "can't to be",
         "cannot to be"
        ],
        "why": "После модального глагола — без *to*: can't be."
       },
       {
        "a": [
         "can't being",
         "can't is",
         "can't been"
        ],
        "why": "После модального глагола — начальная форма: can't *be*."
       }
      ],
      "other": "Сейчас: can't + be."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сейчас или в прошлом?",
   "say": "Разложи предложения: о чём они — о настоящем (или будущем) или о прошлом?",
   "hint": "Смотри на глагол после модального: *be*, V, *be* + V-ing — сейчас; *have* + V3, *have been* + V-ing — прошлое.",
   "items": [
    {
     "cols": [
      "Сейчас или потом",
      "Уже в прошлом"
     ],
     "cards": [
      {
       "t": "She must be at home.",
       "c": 0,
       "why": "*be* — сейчас: «она, наверное, дома»."
      },
      {
       "t": "She must have been at home.",
       "c": 1,
       "why": "*have been* — прошлое: «она, наверное, была дома»."
      },
      {
       "t": "They might be hiding in the forest.",
       "c": 0,
       "why": "*be hiding* — сейчас, в процессе."
      },
      {
       "t": "They might have got lost in the forest.",
       "c": 1,
       "why": "*have got* — прошлое: «может быть, заблудились»."
      },
      {
       "t": "You should wear a helmet.",
       "c": 0,
       "why": "*wear* — совет на сейчас и на будущее."
      },
      {
       "t": "You should have worn a helmet.",
       "c": 1,
       "why": "*have worn* — прошлое: «следовало надеть» (а не надел)."
      }
     ],
     "why": "Время показывает форма после модального глагола: be / V / be V-ing — сейчас; have V3 / have been V-ing — прошлое.",
     "retry": {
      "cols": [
       "Сейчас или потом",
       "Уже в прошлом"
      ],
      "cards": [
       {
        "t": "He can't be in London.",
        "c": 0,
        "why": "*be* — сейчас: «он не может быть в Лондоне»."
       },
       {
        "t": "He can't have been in London.",
        "c": 1,
        "why": "*have been* — прошлое: «не может быть, что он был в Лондоне»."
       },
       {
        "t": "The firefighters might be coming.",
        "c": 0,
        "why": "*be coming* — сейчас, в процессе."
       },
       {
        "t": "The firefighters might have arrived.",
        "c": 1,
        "why": "*have arrived* — прошлое: «может быть, уже приехали»."
       },
       {
        "t": "We should call an ambulance.",
        "c": 0,
        "why": "*call* — совет на сейчас."
       },
       {
        "t": "We should have called an ambulance.",
        "c": 1,
        "why": "*have called* — прошлое: «следовало вызвать» (а не вызвали)."
       }
      ],
      "why": "Время показывает форма после модального глагола: be / V / be V-ing — сейчас; have V3 / have been V-ing — прошлое."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Шум внизу",
   "hint": "Сейчас — *be* или *be* + V-ing. Уже было — *have* + V3, долго длилось — *have been* + V-ing.",
   "items": [
    {
     "names": [
      "Lucy",
      "Dad"
     ],
     "scene": "Поздно вечером Люси слышит шум внизу и будит папу.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, did you hear that? There's a noise downstairs!"
      },
      {
       "who": 1,
       "t": "Don't worry. It ___ the cat.",
       "opts": [
        {
         "t": "must be",
         "ok": true,
         "why": "Речь о том, что сейчас: *must be*."
        },
        {
         "t": "must been",
         "why": "После модального глагола — начальная форма: must *be*."
        },
        {
         "t": "must to be",
         "why": "После модального глагола — без *to*: must be."
        }
       ]
      },
      {
       "who": 0,
       "t": "But the cat is here in my room! Someone ___ to get into the house!",
       "opts": [
        {
         "t": "might be trying",
         "ok": true,
         "why": "Шум слышен сейчас — процесс: *might be* + V-ing."
        },
        {
         "t": "might have try",
         "why": "После have — 3-я форма, а try — начальная. И шум слышен сейчас: might be trying."
        },
        {
         "t": "might trying",
         "why": "Без *be* так нельзя: might *be* trying."
        }
       ]
      },
      {
       "who": 1,
       "t": "Hmm... Look, the kitchen window is open. I ___ to close it this afternoon.",
       "opts": [
        {
         "t": "must have forgotten",
         "ok": true,
         "why": "Днём — уже прошлое: *must have* + V3. forget — forgot — *forgotten*."
        },
        {
         "t": "must forget",
         "why": "*must forget* — о настоящем или будущем. А днём уже было: must have forgotten."
        },
        {
         "t": "must have forgot",
         "why": "После have — 3-я форма: forget — forgot — *forgotten*."
        }
       ]
      },
      {
       "who": 0,
       "t": "So it was just the wind?"
      },
      {
       "who": 1,
       "t": "Yes. The wind ___ the curtains all evening. Go back to sleep!",
       "opts": [
        {
         "t": "must have been blowing",
         "ok": true,
         "why": "Долго длилось в прошлом (all evening) — *have been* + V-ing."
        },
        {
         "t": "must be blow",
         "why": "Такой формы нет. Долго длилось в прошлом: must have been blowing."
        },
        {
         "t": "must blowing",
         "why": "Так нельзя: нужно *have been* + V-ing — must have been blowing."
        }
       ]
      }
     ],
     "why": "Сейчас — must be / might be doing; прошлое — must have done; долго в прошлом — must have been doing.",
     "retry": {
      "names": [
       "Sam",
       "Mum"
      ],
      "scene": "Сэм вернулся домой и не может найти свою собаку Рекса.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, where's Rex? He isn't in the garden!"
       },
       {
        "who": 1,
        "t": "Don't panic. He ___ in the house somewhere.",
        "opts": [
         {
          "t": "must be",
          "ok": true,
          "why": "Речь о том, что сейчас: *must be*."
         },
         {
          "t": "must been",
          "why": "После модального глагола — начальная форма: must *be*."
         },
         {
          "t": "must to be",
          "why": "После модального глагола — без *to*: must be."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, I've looked everywhere. Listen! Something ___ in the shed!",
        "opts": [
         {
          "t": "might be moving",
          "ok": true,
          "why": "Звук слышен сейчас — процесс: *might be* + V-ing."
         },
         {
          "t": "might have move",
          "why": "После have — 3-я форма, а move — начальная. И звук слышен сейчас: might be moving."
         },
         {
          "t": "might moving",
          "why": "Без *be* так нельзя: might *be* moving."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh! I ___ him in there when I got the bike out this morning.",
        "opts": [
         {
          "t": "must have locked",
          "ok": true,
          "why": "Утром — уже прошлое: *must have* + V3."
         },
         {
          "t": "must lock",
          "why": "*must lock* — о настоящем или будущем. А утром уже было: must have locked."
         },
         {
          "t": "must have lock",
          "why": "После have — 3-я форма: lock — *locked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Poor Rex! Here he is!"
       },
       {
        "who": 1,
        "t": "He ___ for us all day. Give him some water!",
        "opts": [
         {
          "t": "must have been waiting",
          "ok": true,
          "why": "Долго длилось в прошлом (all day) — *have been* + V-ing."
         },
         {
          "t": "must be wait",
          "why": "Такой формы нет. Долго длилось в прошлом: must have been waiting."
         },
         {
          "t": "must waiting",
          "why": "Так нельзя: нужно *have been* + V-ing — must have been waiting."
         }
        ]
       }
      ],
      "why": "Сейчас — must be / might be doing; прошлое — must have done; долго в прошлом — must have been doing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди «прошлое» после модального",
   "hint": "Ищи модальный глагол + *have*. Глагол сразу после have — тот, что нужен. Глаголы без модального — обычный Past Simple.",
   "items": [
    {
     "task": "Нажми на все глаголы в 3-й форме, которые стоят после модального глагола + have.",
     "text": "Mia came home very late and her mum was worried. She must have missed the last bus. She might have walked home through the park. She should have called her mum!",
     "ok": [
      13,
      20,
      28
     ],
     "notes": {
      "1": "came — обычный Past Simple, модального глагола перед ним нет.",
      "8": "was — обычный Past Simple, модального глагола нет.",
      "9": "worried — здесь «взволнованная», модального глагола перед ним нет.",
      "12": "have — помощник. Отмечать нужно глагол после него.",
      "13": "must have *missed* — «наверное, опоздала».",
      "20": "might have *walked* — «может быть, шла пешком».",
      "28": "should have *called* — «следовало позвонить» (а не позвонила)."
     },
     "why": "Прошлое после модального глагола: must / might / should + *have* + V3.",
     "retry": {
      "task": "Нажми на все глаголы в 3-й форме, которые стоят после модального глагола + have.",
      "text": "Ben's bike wasn't in the garage this morning. He must have ridden it to school. He can't have gone far. He should have told his parents!",
      "ok": [
       11,
       18,
       23
      ],
      "notes": {
       "2": "wasn't — обычный Past Simple, модального глагола нет.",
       "10": "have — помощник. Отмечать нужно глагол после него.",
       "11": "must have *ridden* — «наверное, поехал» (ride — rode — ridden).",
       "18": "can't have *gone* — «не мог уехать» (go — went — gone).",
       "23": "should have *told* — «следовало сказать» (а не сказал)."
      },
      "why": "Прошлое после модального глагола: must / can't / should + *have* + V3."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным глаголом",
   "say": "Перепиши предложение с модальным глаголом из скобок. Сокращения (can't) тоже засчитаем.",
   "hint": "Уверены — *must*, может быть — *might*, невозможно — *can't*. Если это уже было — *have* + V3; если идёт сейчас — *be* + V-ing.",
   "items": [
    {
     "src": "I'm sure he forgot about the meeting. (must)",
     "task": "Начни так: He must …",
     "answers": [
      "He must have forgotten about the meeting."
     ],
     "why": "Уверены, что он *забыл* (в прошлом): *must have* + V3. forget — forgot — *forgotten*.",
     "wrong": [
      {
       "a": [
        "He must forget about the meeting.",
        "He must forgot about the meeting."
       ],
       "why": "Забыл — уже в прошлом. Нужно *must have* + V3: must have forgotten."
      },
      {
       "a": [
        "He must have forgot about the meeting.",
        "He must have forget about the meeting."
       ],
       "why": "forget — forgot — *forgotten*."
      }
     ],
     "other": "Нужно: must have + V3.",
     "retry": {
      "src": "I'm sure they heard the alarm. (must)",
      "task": "Начни так: They must …",
      "answers": [
       "They must have heard the alarm."
      ],
      "why": "Уверены, что они *слышали* (в прошлом): *must have* + V3. hear — heard — *heard*.",
      "wrong": [
       {
        "a": [
         "They must hear the alarm.",
         "They must heard the alarm."
        ],
        "why": "Слышали — уже в прошлом. Нужно *must have* + V3: must have heard."
       },
       {
        "a": [
         "They must have hear the alarm.",
         "They must have heared the alarm."
        ],
        "why": "hear — heard — *heard*."
       }
      ],
      "other": "Нужно: must have + V3."
     }
    },
    {
     "src": "Perhaps she is talking on the phone right now. (might)",
     "task": "Начни так: She might …",
     "answers": [
      "She might be talking on the phone right now.",
      "She might be talking on the phone."
     ],
     "why": "Действие идёт прямо сейчас: *might be* + V-ing.",
     "wrong": [
      {
       "a": [
        "She might talk on the phone right now.",
        "She might talk on the phone."
       ],
       "why": "Разговор идёт сейчас — нужен процесс: *be* + V-ing — might be talking."
      },
      {
       "a": [
        "She might have talked on the phone right now.",
        "She might have been talking on the phone right now."
       ],
       "why": "*have* — для прошлого. А right now — сейчас: might be talking."
      }
     ],
     "other": "Сейчас в процессе: might be + V-ing.",
     "retry": {
      "src": "Perhaps the children are playing in the garden now. (might)",
      "task": "Начни так: The children might …",
      "answers": [
       "The children might be playing in the garden now.",
       "The children might be playing in the garden."
      ],
      "why": "Действие идёт прямо сейчас: *might be* + V-ing.",
      "wrong": [
       {
        "a": [
         "The children might play in the garden now.",
         "The children might play in the garden."
        ],
        "why": "Игра идёт сейчас — нужен процесс: *be* + V-ing — might be playing."
       },
       {
        "a": [
         "The children might have played in the garden now.",
         "The children might have been playing in the garden now."
        ],
        "why": "*have* — для прошлого. А now — сейчас: might be playing."
       }
      ],
      "other": "Сейчас в процессе: might be + V-ing."
     }
    },
    {
     "src": "It's impossible that Sam broke the window. He was at school all day. (can't)",
     "task": "Начни так: Sam can't …",
     "answers": [
      "Sam can't have broken the window.",
      "Sam cannot have broken the window."
     ],
     "why": "Невозможно, что это было, — *can't have* + V3. break — broke — *broken*.",
     "wrong": [
      {
       "a": [
        "Sam can't break the window.",
        "Sam cannot break the window."
       ],
       "why": "*can't break* — «не может разбить» сейчас. А окно разбили в прошлом: can't have broken."
      },
      {
       "a": [
        "Sam can't have broke the window.",
        "Sam cannot have broke the window."
       ],
       "why": "После have — 3-я форма: break — broke — *broken*."
      }
     ],
     "other": "Нужно: can't have + V3.",
     "retry": {
      "src": "It's impossible that Kate took your phone. She was with me all day. (can't)",
      "task": "Начни так: Kate can't …",
      "answers": [
       "Kate can't have taken your phone.",
       "Kate cannot have taken your phone."
      ],
      "why": "Невозможно, что это было, — *can't have* + V3. take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "Kate can't take your phone.",
         "Kate cannot take your phone."
        ],
        "why": "*can't take* — «не может взять» сейчас. А телефон пропал в прошлом: can't have taken."
       },
       {
        "a": [
         "Kate can't have took your phone.",
         "Kate cannot have took your phone."
        ],
        "why": "После have — 3-я форма: take — took — *taken*."
       }
      ],
      "other": "Нужно: can't have + V3."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После модального глагола: без to, без -s; *have*, а не has; после have — V3; после be — V-ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "You must be hungry after the long walk.",
       "ok": true,
       "why": "Всё верно: must + *be* — о настоящем.",
       "brief": "must be — верно."
      },
      {
       "s": "He might has lost his keys.",
       "ok": false,
       "why": "После модального глагола всегда *have*, не has: might *have* lost.",
       "brief": "Нужно might have lost."
      },
      {
       "s": "They can't have been sleeping — the lights were on.",
       "ok": true,
       "why": "Всё верно: can't *have been* + V-ing — о прошлом, в процессе.",
       "brief": "can't have been sleeping — верно."
      },
      {
       "s": "She should have call the police.",
       "ok": false,
       "why": "После have — 3-я форма: should have *called*.",
       "brief": "Нужно should have called."
      },
      {
       "s": "We might to be late.",
       "ok": false,
       "why": "После модального глагола — без *to*: might be late.",
       "brief": "Нужно might be late."
      }
     ],
     "why": "Форма глагола после модального: be / V, be + V-ing, have + V3, have been + V-ing.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The kids must be playing outside now.",
        "ok": true,
        "why": "Всё верно: must *be* + V-ing — процесс сейчас.",
        "brief": "must be playing — верно."
       },
       {
        "s": "She could has fallen off the cliff.",
        "ok": false,
        "why": "После модального глагола всегда *have*, не has: could *have* fallen.",
        "brief": "Нужно could have fallen."
       },
       {
        "s": "He must have been running — he's out of breath.",
        "ok": true,
        "why": "Всё верно: must *have been* + V-ing — долго делал до этого.",
        "brief": "must have been running — верно."
       },
       {
        "s": "You should have wear a seat belt.",
        "ok": false,
        "why": "После have — 3-я форма: should have *worn*.",
        "brief": "Нужно should have worn."
       },
       {
        "s": "It must to be cold outside.",
        "ok": false,
        "why": "После модального глагола — без *to*: must be cold.",
        "brief": "Нужно must be cold."
       }
      ],
      "why": "Форма глагола после модального: be / V, be + V-ing, have + V3, have been + V-ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "Проверь глагол после модального: без to, *have* (не has), после have — V3, после be — V-ing.",
   "items": [
    {
     "s": "Kate must have saw the accident from her window.",
     "bad": 3,
     "fix": [
      "seen"
     ],
     "why": "После *have* — 3-я форма: see — saw — *seen*.",
     "wrong": [
      {
       "a": [
        "see",
        "seed"
       ],
       "why": "Нужна 3-я форма: see — saw — *seen*."
      }
     ],
     "pick": {
      "1": "must стоит правильно.",
      "2": "have на месте: о прошлом — must *have* + V3."
     },
     "retry": {
      "s": "The thief must have ran away through the garden.",
      "bad": 4,
      "fix": [
       "run"
      ],
      "why": "После *have* — 3-я форма: run — ran — *run*.",
      "wrong": [
       {
        "a": [
         "runned",
         "running"
        ],
        "why": "Нужна 3-я форма: run — ran — *run*."
       }
      ],
      "pick": {
       "2": "must стоит правильно.",
       "3": "have на месте: о прошлом — must *have* + V3."
      }
     }
    },
    {
     "s": "Listen! Somebody might be knock at the door.",
     "bad": 4,
     "fix": [
      "knocking"
     ],
     "why": "Процесс сейчас: *be* + V-ing — might be knocking.",
     "wrong": [
      {
       "a": [
        "knocked",
        "knocks"
       ],
       "why": "После *be* о процессе нужна форма на -ing: knocking."
      }
     ],
     "pick": {
      "2": "might стоит правильно.",
      "3": "be на месте: процесс — might *be* + V-ing."
     },
     "retry": {
      "s": "Be quiet! The baby might be sleep.",
      "bad": 6,
      "fix": [
       "sleeping"
      ],
      "why": "Процесс сейчас: *be* + V-ing — might be sleeping.",
      "wrong": [
       {
        "a": [
         "slept",
         "sleeps"
        ],
        "why": "После *be* о процессе нужна форма на -ing: sleeping."
       }
      ],
      "pick": {
       "4": "might стоит правильно.",
       "5": "be на месте: процесс — might *be* + V-ing."
      }
     }
    },
    {
     "s": "Tom should has worn a helmet.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После модального глагола всегда *have*, не has: should have worn.",
     "wrong": [
      {
       "a": [
        "had",
        "having"
       ],
       "why": "После модального глагола — начальная форма *have*: should have worn."
      }
     ],
     "pick": {
      "3": "worn — верная 3-я форма: wear — wore — worn."
     },
     "retry": {
      "s": "She could has been badly hurt.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После модального глагола всегда *have*, не has: could have been.",
      "wrong": [
       {
        "a": [
         "had",
         "having"
        ],
        "why": "После модального глагола — начальная форма *have*: could have been."
       }
      ],
      "pick": {
       "3": "been — верная 3-я форма: be — was/were — been."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Модальный глагол + форма без to. Долго длилось в прошлом — *have been* + V-ing; уже было — *have* + V3; сейчас — *be* + V-ing.",
   "items": [
    {
     "ru": "Наверное, они ждали скорую помощь больше часа.",
     "words": [
      "They",
      "must",
      "have",
      "been",
      "waiting",
      "for",
      "the",
      "ambulance",
      "for",
      "over",
      "an",
      "hour."
     ],
     "extra": [
      "to"
     ],
     "answer": "They must have been waiting for the ambulance for over an hour.",
     "why": "Долго длилось в прошлом: *must have been* + V-ing.",
     "extraWhy": {
      "to": "После must — без *to*."
     },
     "wrong": [],
     "other": "Кто + must + have been + V-ing + …",
     "retry": {
      "ru": "Может быть, он сейчас прячется в лесу.",
      "words": [
       "He",
       "might",
       "be",
       "hiding",
       "in",
       "the",
       "forest",
       "now."
      ],
      "extra": [
       "have"
      ],
      "answer": "He might be hiding in the forest now.",
      "alt": [
       "Now he might be hiding in the forest."
      ],
      "why": "Процесс сейчас: *might be* + V-ing.",
      "extraWhy": {
       "have": "*have* — для прошлого. Сейчас — might *be* + V-ing."
      },
      "wrong": [],
      "other": "Кто + might + be + V-ing + …"
     }
    },
    {
     "ru": "Тебе следовало позвонить мне вчера.",
     "words": [
      "You",
      "should",
      "have",
      "called",
      "me",
      "yesterday."
     ],
     "extra": [
      "call"
     ],
     "answer": "You should have called me yesterday.",
     "alt": [
      "Yesterday you should have called me."
     ],
     "why": "Уже было (вчера): *should have* + V3 — «следовало, а ты не сделал».",
     "extraWhy": {
      "call": "*call* — для настоящего. О вчерашнем дне — should have *called*."
     },
     "wrong": [],
     "other": "Кто + should + have + V3 + …",
     "retry": {
      "ru": "Наверное, Ник забыл ключи.",
      "words": [
       "Nick",
       "must",
       "have",
       "forgotten",
       "his",
       "keys."
      ],
      "extra": [
       "forgot"
      ],
      "answer": "Nick must have forgotten his keys.",
      "why": "Уже было: *must have* + V3. forget — forgot — *forgotten*.",
      "extraWhy": {
       "forgot": "*forgot* — 2-я форма. После have — 3-я: *forgotten*."
      },
      "wrong": [],
      "other": "Кто + must + have + V3 + …"
     }
    }
   ]
  }
 ]
};
