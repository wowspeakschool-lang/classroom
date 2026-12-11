/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-inversion-conditionals",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Inversion",
 "title": "Inversion: Should you need…, Were I you…, Had I known…, Only if…",
 "memo": {
  "rule": "В официальной речи *if* можно убрать и поставить *Should / Were / Had* в начало — перед тем, кто действует. А после *Only if…* вторая часть идёт с порядком слов как в вопросе.",
  "table": {
   "head": [
    "Тип",
    "С if",
    "Без if"
   ],
   "rows": [
    [
     "1-й\n«если вдруг»",
     "If you {p:should} need help, …",
     "{p:Should} you need help, call me.\nЕсли вдруг понадобится помощь, звони."
    ],
    [
     "2-й\n«если бы» сейчас",
     "If I {p:were} you, …",
     "{p:Were} I you, I'd see a doctor.\nНа твоём месте я бы сходил к врачу."
    ],
    [
     "3-й\n«если бы» тогда",
     "If I {p:had} known, …",
     "{p:Had} I known, I would have told you.\nЕсли бы я знал, я бы тебе сказал."
    ]
   ]
  },
  "tables": [
   {
    "title": "Only if — вопросительный порядок во второй части",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "обычно",
      "You {b:will be} allowed in only if you are dressed formally.\nТебя пустят, только если ты одет официально."
     ],
     [
      "*Only if*\nвпереди",
      "{p:Only if} you are dressed formally {b:will you} be allowed in.\nТолько если ты одет официально, тебя пустят."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Hadn't I eaten so much, I wouldn't have felt sick.",
    "good": "Had I not eaten so much, I wouldn't have felt sick.",
    "why": "Без if *not* ставят после I / you / he, без сокращения."
   },
   {
    "bad": "Had I knew, I would have told you.",
    "good": "Had I known, I would have told you.",
    "why": "После *Had* + I / you… — третья форма (V3)."
   },
   {
    "bad": "Only if you train hard you will win.",
    "good": "Only if you train hard will you win.",
    "why": "После *Only if…* — *will* перед you, как в вопросе."
   }
  ],
  "remember": "Убрали *if* — ставим {p:Should / Were / Had} *в начало*, перед I / you / he… Порядок как в вопросе, но в конце — точка.",
  "note": "*Should* + глагол (1-й тип), *Were* + I / he… (2-й тип, только were, не was), *Had* + V3 (3-й тип). Отрицание — без сокращений: Had I *not* known, Should you *not* want…",
  "examples": [
   {
    "en": "Should you feel unwell, tell a teacher at once.",
    "ru": "Если вдруг почувствуешь себя плохо, сразу скажи учителю."
   },
   {
    "en": "Were I you, I would drink more water.",
    "ru": "На твоём месте я бы пил больше воды."
   },
   {
    "en": "Had we booked a table, we wouldn't have waited an hour.",
    "ru": "Если бы мы заказали столик, мы бы не ждали час."
   },
   {
    "en": "Only if you finish your vegetables will you get dessert.",
    "ru": "Только если доешь овощи, получишь десерт."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Should, Were или Had?",
   "hint": "Посмотри на глагол после I / you / we и на вторую часть: начальная форма + совет → *Should*; V3 + would have → *Had*; без глагола, «был бы» (I you, she taller) → *Were*.",
   "items": [
    {
     "q": "___ you need any more information, please contact the school nurse.",
     "opts": [
      {
       "t": "Should",
       "ok": true,
       "why": "«Если вдруг понадобится» — *Should* + начальная форма (need)."
      },
      {
       "t": "Had",
       "why": "*Had* — 3-й тип, о прошлом, после него + V3. А здесь *need* и просьба please contact — это *Should*."
      },
      {
       "t": "Were",
       "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. А здесь глагол *need* — нужно *Should*."
      }
     ],
     "retry": {
      "q": "___ you feel unwell during the trip, tell a teacher immediately.",
      "opts": [
       {
        "t": "Should",
        "ok": true,
        "why": "«Если вдруг почувствуешь себя плохо» — *Should* + начальная форма (feel)."
       },
       {
        "t": "Had",
        "why": "*Had* — 3-й тип, о прошлом, после него + V3. А здесь *feel* и совет tell — это *Should*."
       },
       {
        "t": "Were",
        "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. А здесь глагол *feel* — нужно *Should*."
       }
      ]
     }
    },
    {
     "q": "___ I known about your allergy, I wouldn't have put nuts in the cake.",
     "opts": [
      {
       "t": "Had",
       "ok": true,
       "why": "*known* — V3, во второй части *wouldn't have put* — 3-й тип: *Had* I known."
      },
      {
       "t": "Should",
       "why": "*Should* — 1-й тип, «если вдруг», после него + глагол в начальной форме. А здесь *known* (V3) — нужно *Had*."
      },
      {
       "t": "Were",
       "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. А здесь *known* (V3) — нужно *Had*."
      }
     ],
     "retry": {
      "q": "___ we left earlier, we would have caught the train.",
      "opts": [
       {
        "t": "Had",
        "ok": true,
        "why": "*left* — V3, во второй части *would have caught* — 3-й тип: *Had* we left."
       },
       {
        "t": "Should",
        "why": "*Should* — 1-й тип, «если вдруг», после него + глагол в начальной форме. А здесь *left* (V3) и would have — нужно *Had*."
       },
       {
        "t": "Were",
        "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. А здесь *left* (V3) — нужно *Had*."
       }
      ]
     }
    },
    {
     "q": "___ I you, I would take the medicine.",
     "opts": [
      {
       "t": "Were",
       "ok": true,
       "why": "«На твоём месте» — *Were* I you (= If I were you)."
      },
      {
       "t": "Had",
       "why": "*Had* — 3-й тип, о прошлом, после него + V3. А здесь «на твоём месте» — *Were* I you."
      },
      {
       "t": "Should",
       "why": "*Should* — 1-й тип, «если вдруг», после него + глагол в начальной форме. А здесь «на твоём месте» — *Were* I you."
      }
     ],
     "retry": {
      "q": "___ she taller, she could join the volleyball team.",
      "opts": [
       {
        "t": "Were",
        "ok": true,
        "why": "«Если бы она была выше» — *Were* she taller (= If she were taller)."
       },
       {
        "t": "Had",
        "why": "*Had* — 3-й тип, о прошлом, после него + V3. А здесь «была бы выше» — форма от be: *Were*."
       },
       {
        "t": "Should",
        "why": "*Should* — 1-й тип, «если вдруг», после него + глагол в начальной форме. А здесь «была бы выше» — форма от be: *Were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Убери if",
   "hint": "Убери *if* и поставь *Should / Had* в самое начало, перед you / I / she. Остальное не меняется. Сокращения тоже засчитаем.",
   "items": [
    {
     "src": "If you should need help, call me.",
     "task": "Начни так: Should …",
     "answers": [
      "Should you need help, call me."
     ],
     "why": "*if* убираем, *Should* — в начало: *Should you need* help, call me.",
     "wrong": [
      {
       "a": [
        "Should you needed help, call me.",
        "Should you needs help, call me."
       ],
       "why": "После *Should you* — начальная форма: *need*."
      },
      {
       "a": [
        "Should need you help, call me."
       ],
       "why": "Порядок: *Should* + кто (you) + глагол: Should you need…"
      },
      {
       "a": [
        "If should you need help, call me."
       ],
       "why": "*if* убираем совсем: Should you need help…"
      }
     ],
     "other": "Should + you + need help, call me.",
     "retry": {
      "src": "If you should see Dr Smith, give him this letter.",
      "task": "Начни так: Should …",
      "answers": [
       "Should you see Dr Smith, give him this letter."
      ],
      "why": "*if* убираем, *Should* — в начало: *Should you see* Dr Smith…",
      "wrong": [
       {
        "a": [
         "Should you saw Dr Smith, give him this letter.",
         "Should you sees Dr Smith, give him this letter."
        ],
        "why": "После *Should you* — начальная форма: *see*."
       },
       {
        "a": [
         "Should see you Dr Smith, give him this letter."
        ],
        "why": "Порядок: *Should* + кто (you) + глагол: Should you see…"
       },
       {
        "a": [
         "If should you see Dr Smith, give him this letter."
        ],
        "why": "*if* убираем совсем: Should you see…"
       }
      ],
      "other": "Should + you + see Dr Smith, give him this letter."
     }
    },
    {
     "src": "If I had known about the party, I would have come.",
     "task": "Начни так: Had …",
     "answers": [
      "Had I known about the party, I would have come.",
      "Had I known about the party, I'd have come."
     ],
     "why": "*if* убираем, *Had* — в начало: *Had I known* about the party…",
     "wrong": [
      {
       "a": [
        "Had I knew about the party, I would have come.",
        "Had I knew about the party, I'd have come."
       ],
       "why": "После *Had I* — третья форма: know — knew — *known*."
      },
      {
       "a": [
        "If had I known about the party, I would have come.",
        "If had I known about the party, I'd have come.",
        "If I had known about the party, I would have come.",
        "If I had known about the party, I'd have come."
       ],
       "why": "*if* убираем совсем, а *Had* ставим в начало: Had I known…"
      },
      {
       "a": [
        "Had known I about the party, I would have come.",
        "Had known I about the party, I'd have come."
       ],
       "why": "Порядок: *Had* + кто (I) + V3: Had I known…"
      }
     ],
     "other": "Had + I + known about the party, I would have come.",
     "retry": {
      "src": "If she had eaten breakfast, she wouldn't have felt dizzy.",
      "task": "Начни так: Had …",
      "answers": [
       "Had she eaten breakfast, she wouldn't have felt dizzy.",
       "Had she eaten breakfast, she would not have felt dizzy.",
       "Had she eaten breakfast, she'd not have felt dizzy."
      ],
      "why": "*if* убираем, *Had* — в начало: *Had she eaten* breakfast…",
      "wrong": [
       {
        "a": [
         "Had she ate breakfast, she wouldn't have felt dizzy.",
         "Had she ate breakfast, she would not have felt dizzy.",
         "Had she ate breakfast, she'd not have felt dizzy."
        ],
        "why": "После *Had she* — третья форма: eat — ate — *eaten*."
       },
       {
        "a": [
         "If had she eaten breakfast, she wouldn't have felt dizzy.",
         "If had she eaten breakfast, she would not have felt dizzy.",
         "If had she eaten breakfast, she'd not have felt dizzy.",
         "If she had eaten breakfast, she wouldn't have felt dizzy.",
         "If she had eaten breakfast, she would not have felt dizzy.",
         "If she had eaten breakfast, she'd not have felt dizzy."
        ],
        "why": "*if* убираем совсем, а *Had* ставим в начало: Had she eaten…"
       },
       {
        "a": [
         "Had eaten she breakfast, she wouldn't have felt dizzy.",
         "Had eaten she breakfast, she would not have felt dizzy.",
         "Had eaten she breakfast, she'd not have felt dizzy."
        ],
        "why": "Порядок: *Had* + кто (she) + V3: Had she eaten…"
       }
      ],
      "other": "Had + she + eaten breakfast, she wouldn't have felt dizzy."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "hint": "*Should…* — совет или просьба; *Were…* — would + глагол; *Had…* — would have + V3; *Only if…* — will / can перед you.",
   "items": [
    {
     "pairs": [
      {
       "l": "Should you have any questions,",
       "r": "please ask the nurse.",
       "why": "*Should* — «если вдруг» → просьба please ask."
      },
      {
       "l": "Were I you,",
       "r": "I'd stop drinking so much cola.",
       "why": "*Were I you* — «на твоём месте» → I'd stop."
      },
      {
       "l": "Had we booked a table,",
       "r": "we wouldn't have waited an hour.",
       "why": "*Had* + V3 → *wouldn't have* + V3, о прошлом."
      },
      {
       "l": "Only if you finish your vegetables",
       "r": "will you get dessert.",
       "why": "После *Only if…* — вопросительный порядок: *will you* get."
      },
      {
       "l": "Had Tom not missed the bus,",
       "r": "he would have been on time.",
       "why": "*Had Tom not missed* → *would have been*, о прошлом."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Should you feel worse,",
        "r": "call the doctor at once.",
        "why": "*Should* — «если вдруг» → совет call."
       },
       {
        "l": "Were I rich,",
        "r": "I would open a sports centre.",
        "why": "*Were I rich* — «если бы я был богат» → would open."
       },
       {
        "l": "Had I gone to bed earlier,",
        "r": "I wouldn't have been so tired.",
        "why": "*Had* + V3 → *wouldn't have* + V3, о прошлом."
       },
       {
        "l": "Only if you train every day",
        "r": "will you get into the team.",
        "why": "После *Only if…* — вопросительный порядок: *will you* get."
       },
       {
        "l": "Had she not worn a helmet,",
        "r": "she would have been badly hurt.",
        "why": "*Had she not worn* → *would have been*, о прошлом."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "После *Had* + кто — V3. *Were* — в начале вместо if were. После *Only if…* — will / can *перед* you.",
   "items": [
    {
     "q": "Had I ___ (know) it was your birthday, I would have bought you a present.",
     "answers": [
      "known"
     ],
     "why": "После *Had I* — третья форма: know — knew — *known*.",
     "wrong": [
      {
       "a": [
        "knew"
       ],
       "why": "*knew* — вторая форма. После *Had* — третья: *known*."
      },
      {
       "a": [
        "know",
        "knowed"
       ],
       "why": "После *Had* — третья форма: *known*."
      }
     ],
     "other": "Had + I + V3.",
     "retry": {
      "q": "Had we ___ (take) a taxi, we wouldn't have been late.",
      "answers": [
       "taken"
      ],
      "why": "После *Had we* — третья форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "took"
        ],
        "why": "*took* — вторая форма. После *Had* — третья: *taken*."
       },
       {
        "a": [
         "take",
         "taked"
        ],
        "why": "После *Had* — третья форма: *taken*."
       }
      ],
      "other": "Had + we + V3."
     }
    },
    {
     "q": "Only if you practise every day ___ (you / become) a good pianist.",
     "answers": [
      "will you become"
     ],
     "why": "После *Only if…* во второй части — порядок как в вопросе: *will you become*.",
     "wrong": [
      {
       "a": [
        "you will become",
        "you'll become"
       ],
       "why": "После *Only if…* — вопросительный порядок: *will* перед you: *will you become*."
      },
      {
       "a": [
        "do you become",
        "you become"
       ],
       "why": "Речь о будущем: *will*, и он стоит перед you: *will you become*."
      }
     ],
     "other": "Only if … → will you + глагол.",
     "retry": {
      "q": "Only if the doctor agrees ___ (you / can / play) in the match.",
      "answers": [
       "can you play"
      ],
      "why": "После *Only if…* во второй части — порядок как в вопросе: *can you play*.",
      "wrong": [
       {
        "a": [
         "you can play"
        ],
        "why": "После *Only if…* — вопросительный порядок: *can* перед you: *can you play*."
       },
       {
        "a": [
         "you could play",
         "could you play"
        ],
        "why": "Речь о реальном будущем — *can*, и он стоит перед you: *can you play*."
       }
      ],
      "other": "Only if … → can you + глагол."
     }
    },
    {
     "q": "___ (be) I you, I would apologise to your sister.",
     "answers": [
      "Were"
     ],
     "why": "Без if «на твоём месте» — *Were I you* (только were).",
     "wrong": [
      {
       "a": [
        "Was"
       ],
       "why": "В инверсии — только *Were*: Were I you."
      },
      {
       "a": [
        "Am",
        "Be"
       ],
       "why": "Нужно прошедшее от be, и только *Were*: Were I you."
      },
      {
       "a": [
        "Had",
        "Should"
       ],
       "why": "«На твоём месте» — форма от be: *Were* I you."
      }
     ],
     "other": "Were I you…",
     "retry": {
      "q": "___ (be) she here, she would know what to do.",
      "answers": [
       "Were"
      ],
      "why": "Без if «если бы она была здесь» — *Were she here* (только were).",
      "wrong": [
       {
        "a": [
         "Was"
        ],
        "why": "В инверсии — только *Were*: Were she here."
       },
       {
        "a": [
         "Is",
         "Be"
        ],
        "why": "Нужно прошедшее от be, и только *Were*: Were she here."
       },
       {
        "a": [
         "Had",
         "Should"
        ],
        "why": "«Если бы она была здесь» — форма от be: *Were* she here."
       }
      ],
      "other": "Were she here…"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Без if: *Had / Should / Were* — в самом начале. После *Only if…* — will / can перед you. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если бы я знал, я бы тебе сказал.",
     "words": [
      "had",
      "I",
      "known",
      "I",
      "would",
      "have",
      "told",
      "you"
     ],
     "answer": "Had I known, I would have told you.",
     "why": "*if* убрали: *Had I known* — 3-й тип, результат — *would have told*.",
     "extra": [
      "if"
     ],
     "extraWhy": {
      "if": "*if* убираем — вместо него *Had* в начале."
     },
     "other": "Начни с Had I known, потом: I would have told you.",
     "retry": {
      "ru": "Если бы мы взяли карту, мы бы не заблудились.",
      "words": [
       "had",
       "we",
       "taken",
       "a",
       "map",
       "we",
       "wouldn't",
       "have",
       "got",
       "lost"
      ],
      "answer": "Had we taken a map, we wouldn't have got lost.",
      "why": "*if* убрали: *Had we taken* — 3-й тип, результат — *wouldn't have got* lost.",
      "extra": [
       "if"
      ],
      "extraWhy": {
       "if": "*if* убираем — вместо него *Had* в начале."
      },
      "other": "Начни с Had we taken a map, потом: we wouldn't have got lost."
     }
    },
    {
     "ru": "Только если ты будешь много тренироваться, ты выиграешь.",
     "words": [
      "only",
      "if",
      "you",
      "train",
      "hard",
      "will",
      "you",
      "win"
     ],
     "answer": "Only if you train hard will you win.",
     "why": "После *Only if you train hard* — порядок как в вопросе: *will you win*.",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "Речь о будущем — *will you win*. do не нужен."
     },
     "wrong": [
      {
       "a": "only if you train hard you will win",
       "why": "После *Only if…* — *will* перед you: …*will you* win."
      }
     ],
     "other": "Only if you train hard + will you win.",
     "retry": {
      "ru": "Только если ты будешь здоров, ты сможешь поехать в лагерь.",
      "words": [
       "only",
       "if",
       "you",
       "are",
       "healthy",
       "can",
       "you",
       "go",
       "to",
       "the",
       "camp"
      ],
      "answer": "Only if you are healthy can you go to the camp.",
      "why": "После *Only if you are healthy* — порядок как в вопросе: *can you go*.",
      "extra": [
       "do"
      ],
      "extraWhy": {
       "do": "Здесь *can you go*. do не нужен."
      },
      "wrong": [
       {
        "a": "only if you are healthy you can go to the camp",
        "why": "После *Only if…* — *can* перед you: …*can you* go."
       }
      ],
      "other": "Only if you are healthy + can you go to the camp."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Официально и вежливо",
   "hint": "*Should* + глагол — «если вдруг»; *Were I you* — «на твоём месте»; *Had* + V3 — о прошлом; после *Only if…* — will перед you.",
   "items": [
    {
     "names": [
      "Ms Hall",
      "Ella"
     ],
     "scene": "Учительница рассказывает Элле о школьном кулинарном конкурсе. Она говорит официально.",
     "lines": [
      {
       "who": 0,
       "t": "The cooking competition is on Friday. ___ you need any equipment, ask the school cook.",
       "opts": [
        {
         "t": "Should",
         "ok": true,
         "why": "«Если вдруг понадобится» — *Should* + need."
        },
        {
         "t": "Had",
         "why": "*Had* — 3-й тип, о прошлом, после него + V3. Здесь *need* и совет — *Should*."
        },
        {
         "t": "Were",
         "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. Здесь глагол *need* — *Should*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you! Can I make my grandma's apple pie?"
      },
      {
       "who": 0,
       "t": "Of course. But only if you use fresh fruit ___ top points.",
       "opts": [
        {
         "t": "will you get",
         "ok": true,
         "why": "После *only if…* — вопросительный порядок: *will you get*."
        },
        {
         "t": "you will get",
         "why": "После *only if…* — *will* перед you: *will you get*."
        },
        {
         "t": "do you get",
         "why": "Речь о будущем — *will you get*, а не do."
        }
       ]
      },
      {
       "who": 1,
       "t": "Last year I came second. ___ my cake not burnt, I would have won!",
       "opts": [
        {
         "t": "Had",
         "ok": true,
         "why": "*burnt* — V3, *would have won* — 3-й тип: *Had* my cake not burnt."
        },
        {
         "t": "Were",
         "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. Здесь *burnt* (V3) — нужно *Had*."
        },
        {
         "t": "Should",
         "why": "*Should* — 1-й тип, «если вдруг», после него + глагол в начальной форме. Здесь *burnt* (V3) и would have — нужно *Had*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Don't worry. ___ I you, I'd practise making the pie at home first.",
       "opts": [
        {
         "t": "Were",
         "ok": true,
         "why": "«На твоём месте» — *Were I you*."
        },
        {
         "t": "Was",
         "why": "В инверсии — только *Were*: Were I you."
        },
        {
         "t": "Had",
         "why": "*Had* — 3-й тип, о прошлом, после него + V3. «На твоём месте» — *Were I you*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea!"
      }
     ],
     "why": "*Should* — «если вдруг», *Were I you* — «на твоём месте», *Had* + V3 — о прошлом, *Only if…* + will you.",
     "retry": {
      "names": [
       "Mr Price",
       "Leo"
      ],
      "scene": "Тренер рассказывает Лео о соревнованиях по плаванию. Он говорит официально.",
      "lines": [
       {
        "who": 0,
        "t": "The swimming competition is next Saturday. ___ you feel ill, phone me in the morning.",
        "opts": [
         {
          "t": "Should",
          "ok": true,
          "why": "«Если вдруг почувствуешь себя плохо» — *Should* + feel."
         },
         {
          "t": "Had",
          "why": "*Had* — 3-й тип, о прошлом, после него + V3. Здесь *feel* и совет — *Should*."
         },
         {
          "t": "Were",
          "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. Здесь глагол *feel* — *Should*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK. Can I swim in the final?"
       },
       {
        "who": 0,
        "t": "Only if you win your first race ___ in the final.",
        "opts": [
         {
          "t": "will you swim",
          "ok": true,
          "why": "После *only if…* — вопросительный порядок: *will you swim*."
         },
         {
          "t": "you will swim",
          "why": "После *only if…* — *will* перед you: *will you swim*."
         },
         {
          "t": "do you swim",
          "why": "Речь о будущем — *will you swim*, а не do."
         }
        ]
       },
       {
        "who": 1,
        "t": "Last time I was third. ___ I started faster, I would have won!",
        "opts": [
         {
          "t": "Had",
          "ok": true,
          "why": "*started* — V3, *would have won* — 3-й тип: *Had* I started."
         },
         {
          "t": "Were",
          "why": "*Were* — 2-й тип, «если бы» сейчас, это форма от be. Здесь *started* (V3) — нужно *Had*."
         },
         {
          "t": "Should",
          "why": "*Should* — 1-й тип, «если вдруг», после него + глагол в начальной форме. Здесь *started* (V3) и would have — нужно *Had*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Well, ___ I you, I'd practise starts every day.",
        "opts": [
         {
          "t": "Were",
          "ok": true,
          "why": "«На твоём месте» — *Were I you*."
         },
         {
          "t": "Was",
          "why": "В инверсии — только *Were*: Were I you."
         },
         {
          "t": "Had",
          "why": "*Had* — 3-й тип, о прошлом, после него + V3. «На твоём месте» — *Were I you*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I will!"
       }
      ],
      "why": "*Should* — «если вдруг», *Were I you* — «на твоём месте», *Had* + V3 — о прошлом, *Only if…* + will you."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: после *Had* — V3; без if только *Were*, не was; not — после подлежащего; после *Only if…* — will / can перед you.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Should you need help, call me.",
       "ok": true,
       "why": "*Should* + you + начальная форма. Всё верно.",
       "brief": "Should you need — верно."
      },
      {
       "s": "Had I knew the answer, I would have told you.",
       "ok": false,
       "why": "После *Had I* — V3: Had I *known*…",
       "brief": "Нужно known."
      },
      {
       "s": "Were I you, I would see a dentist.",
       "ok": true,
       "why": "*Were I you* = If I were you. Всё верно.",
       "brief": "Were I you — верно."
      },
      {
       "s": "Hadn't we missed the train, we would have arrived on time.",
       "ok": false,
       "why": "Без if отрицание — без сокращения и после we: *Had we not missed*…",
       "brief": "Нужно Had we not missed."
      },
      {
       "s": "Only if you finish your homework you can go out.",
       "ok": false,
       "why": "После *Only if…* — *can* перед you: …*can you* go out.",
       "brief": "Нужно can you go out."
      },
      {
       "s": "Had she not been ill, she would have come to the party.",
       "ok": true,
       "why": "*Had she not been* — not после she, без сокращения. Всё верно.",
       "brief": "Had she not been — верно."
      }
     ],
     "why": "Had + V3; только Were (не was); Had I *not* / Should you *not* — без сокращений; после Only if… — вопросительный порядок.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Should you see Kate, tell her the news.",
        "ok": true,
        "why": "*Should* + you + начальная форма. Всё верно.",
        "brief": "Should you see — верно."
       },
       {
        "s": "Had we took the bus, we wouldn't have been late.",
        "ok": false,
        "why": "После *Had we* — V3: Had we *taken*…",
        "brief": "Нужно taken."
       },
       {
        "s": "Was I rich, I would buy a big house.",
        "ok": false,
        "why": "Без if — только *Were*: *Were* I rich…",
        "brief": "Нужно Were."
       },
       {
        "s": "Only if you eat well will you stay healthy.",
        "ok": true,
        "why": "После *Only if…* — *will you*. Всё верно.",
        "brief": "will you stay — верно."
       },
       {
        "s": "Shouldn't you want dessert, just tell me.",
        "ok": false,
        "why": "Без if отрицание — без сокращения и после you: *Should you not* want…",
        "brief": "Нужно Should you not want."
       },
       {
        "s": "Had I known about the test, I would have revised.",
        "ok": true,
        "why": "*Had I known* — V3. Всё верно.",
        "brief": "Had I known — верно."
       }
      ],
      "why": "Had + V3; только Were (не was); Had I *not* / Should you *not* — без сокращений; после Only if… — вопросительный порядок."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Без if: *Had* + V3, *Were* (не was) + I / he…",
   "items": [
    {
     "s": "Had I knew about the problem, I would have helped.",
     "bad": 2,
     "fix": [
      "known"
     ],
     "why": "После *Had I* — третья форма: know — knew — *known*.",
     "wrong": [
      {
       "a": [
        "know",
        "knowed"
       ],
       "why": "После *Had* — третья форма: *known*."
      }
     ],
     "pick": {
      "0": "*Had* в начале вместо if — верно.",
      "9": "*would have helped* — верно."
     },
     "retry": {
      "s": "Had you went to the doctor, you would have got better faster.",
      "bad": 2,
      "fix": [
       "gone"
      ],
      "why": "После *Had you* — третья форма: go — went — *gone*.",
      "wrong": [
       {
        "a": [
         "go",
         "goed"
        ],
        "why": "После *Had* — третья форма: *gone*."
       }
      ],
      "pick": {
       "0": "*Had* в начале вместо if — верно.",
       "9": "*would have got* — верно: get — got — got."
      }
     }
    },
    {
     "s": "Was I you, I would drink more water.",
     "bad": 0,
     "fix": [
      "Were"
     ],
     "why": "Без if — только *Were*: *Were* I you.",
     "wrong": [
      {
       "a": [
        "Had",
        "Am",
        "Should"
       ],
       "why": "«На твоём месте» без if — *Were* I you."
      }
     ],
     "pick": {
      "4": "*would drink* — верно, результат 2-го типа.",
      "2": "*I you* — так и говорят: Were I you."
     },
     "retry": {
      "s": "Had I you, I wouldn't eat that.",
      "bad": 0,
      "fix": [
       "Were"
      ],
      "why": "«На твоём месте» без if — *Were* I you.",
      "wrong": [
       {
        "a": [
         "Was",
         "Am",
         "Should"
        ],
        "why": "Без if — только *Were*: Were I you."
       }
      ],
      "pick": {
       "4": "*wouldn't eat* — верно, результат 2-го типа.",
       "2": "*I you* — так и говорят: Were I you."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спряталось if?",
   "hint": "Ищи *Should / Were / Had* в самом начале предложения — они стоят вместо if.",
   "items": [
    {
     "task": "Нажми на слова, которые стоят вместо *if* (условие без if).",
     "text": "Dear parents, our school trip is on Monday. Should your child feel ill, please phone the school. Had we known about the rain, we would have planned an indoor trip. Were it possible, we would change the date. Only if the weather is very bad will we cancel the trip.",
     "ok": [
      8,
      17,
      30
     ],
     "notes": {
      "8": "Верно: Should your child feel ill = If your child should feel ill.",
      "17": "Верно: Had we known = If we had known.",
      "30": "Верно: Were it possible = If it were possible.",
      "38": "*Only if* — здесь if есть, его не прятали.",
      "45": "*will we cancel* — вопросительный порядок после Only if…, но это не замена if.",
      "24": "*would* — результат во второй части, это не замена if.",
      "34": "*would* — результат во второй части, это не замена if."
     },
     "why": "Вместо *if* стоят *Should* (если вдруг), *Had* (3-й тип) и *Were* (2-й тип) в начале предложений. *Only if* — это само if, а *will* после него — вопросительный порядок, а не замена if.",
     "retry": {
      "task": "Нажми на слова, которые стоят вместо *if* (условие без if).",
      "text": "Dear students, the sports day is on Friday. Should you forget your trainers, you can borrow a pair at school. Had we had more time, we would have organised a swimming race. Were the pool bigger, we would use it. Only if it rains will we stay inside.",
      "ok": [
       8,
       20,
       32
      ],
      "notes": {
       "8": "Верно: Should you forget = If you should forget.",
       "20": "Верно: Had we had more time = If we had had more time.",
       "22": "Это второе *had* — глагол «иметь» (had more time). Вместо if стоит первое *Had*.",
       "32": "Верно: Were the pool bigger = If the pool were bigger.",
       "40": "*Only if* — здесь if есть, его не прятали.",
       "44": "*will we stay* — вопросительный порядок после Only if…, но это не замена if.",
       "26": "*would* — результат во второй части, это не замена if.",
       "37": "*would* — результат во второй части, это не замена if."
      },
      "why": "Вместо *if* стоят *Should* (если вдруг), *Had* (3-й тип) и *Were* (2-й тип) в начале предложений. *Only if* — это само if, а *will* после него — вопросительный порядок, а не замена if."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "В условии без if есть *вторая часть* — результат. Если её нет, это обычный вопрос.",
   "items": [
    {
     "q": "Четыре предложения — условия без if. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "Should you need me, just call.",
       "why": "Подходит: Should you need = If you should need, дальше результат."
      },
      {
       "t": "Had I known, I'd have come.",
       "why": "Подходит: Had I known = If I had known, дальше результат."
      },
      {
       "t": "Were I you, I'd rest.",
       "why": "Подходит: Were I you = If I were you, дальше результат."
      },
      {
       "t": "Had you finished your homework by six?",
       "ok": true,
       "why": "Это обычный вопрос в Past Perfect: «Ты закончил уроки к шести?» Тут нет условия и результата."
      },
      {
       "t": "Should you see Ann, say hi from me.",
       "why": "Подходит: Should you see = If you should see, дальше результат."
      }
     ],
     "why": "Условие без if: *Should / Were / Had* + кто… , + результат. Вопрос с тем же порядком слов — без результата и со знаком «?».",
     "retry": {
      "q": "Четыре предложения — условия без if. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "Were I rich, I'd travel the world.",
        "why": "Подходит: Were I rich = If I were rich, дальше результат."
       },
       {
        "t": "Should you get lost, phone me.",
        "why": "Подходит: Should you get lost = If you should get lost, дальше результат."
       },
       {
        "t": "Were you at home yesterday?",
        "ok": true,
        "why": "Это обычный вопрос: «Ты был дома вчера?» Тут нет условия и результата."
       },
       {
        "t": "Had we left earlier, we'd have caught the train.",
        "why": "Подходит: Had we left = If we had left, дальше результат."
       },
       {
        "t": "Had she studied, she would have passed.",
        "why": "Подходит: Had she studied = If she had studied, дальше результат."
       }
      ],
      "why": "Условие без if: *Should / Were / Had* + кто… , + результат. Вопрос с тем же порядком слов — без результата и со знаком «?»."
     }
    }
   ]
  }
 ]
};
