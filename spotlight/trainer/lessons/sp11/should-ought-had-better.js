/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-should-ought-had-better",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "should/shouldn't",
 "title": "should, ought to, had better, Shall I…?",
 "memo": {
  "rule": "Совет можно дать по-разному. {g:should} = {g:ought to} — обычный совет: «стоит». {o:had better} ('d better) — настойчивый совет: «лучше бы тебе…, а то будут неприятности». Спросить совета — {p:Shall I…?}",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Совет",
     "{g:should} + V\n= {g:ought to} + V",
     "You {g:should} / {g:ought to} *apologise*.\nТебе стоит извиниться."
    ],
    [
     "Настойчиво",
     "{o:had better} + V\n= {o:'d better}",
     "You{o:'d better} *hurry*, or you'll miss the bus.\nЛучше поторопись, а то опоздаешь на автобус."
    ],
    [
     "Вопрос",
     "{p:Shall I} + V…?\n{p:What shall I} + V?",
     "{p:Shall I} *call* the police?\nМне позвонить в полицию?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Совет «не делай»",
    "head": [
     "",
     "Форма",
     "Пример"
    ],
    "rows": [
     [
      "should",
      "{r:shouldn't} + V",
      "You {r:shouldn't} *shout*.\nНе стоит кричать."
     ],
     [
      "ought to",
      "{r:ought not to} + V",
      "You {r:ought not to} *shout*.\nНе следует кричать."
     ],
     [
      "had better",
      "{r:had better not} + V\n= {r:'d better not} + V",
      "You{r:'d better not} *be* late.\nЛучше не опаздывай."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You ought call her.",
    "good": "You ought to call her.",
    "why": "У ought всегда *to*."
   },
   {
    "bad": "You'd better to go home.",
    "good": "You'd better go home.",
    "why": "После had better — без *to*."
   },
   {
    "bad": "You hadn't better wait.",
    "good": "You'd better not wait.",
    "why": "«Лучше не» — had better *not*."
   }
  ],
  "remember": "{o:had better} — *не прошлое*! You'd better go = «тебе лучше пойти» сейчас. {g:ought} — всегда с *to*; {o:had better} и {g:should} — без to.",
  "note": "had better — для конкретного случая, когда иначе будут неприятности. Общий совет «как лучше жить» — should / ought to.",
  "examples": [
   {
    "en": "You ought to spend more time with your family.",
    "ru": "Тебе следует проводить больше времени с семьёй."
   },
   {
    "en": "You'd better take a jacket. It's getting cold.",
    "ru": "Возьми-ка куртку. Становится холодно."
   },
   {
    "en": "We'd better not make any noise. The baby is asleep.",
    "ru": "Нам лучше не шуметь. Малыш спит."
   },
   {
    "en": "I've lost my phone. What shall I do?",
    "ru": "Я потерял телефон. Что мне делать?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "*ought* — всегда с to. *had better* — без to, «лучше не» — *had better not*.",
   "items": [
    {
     "q": "You look really tired. You ___ have a rest.",
     "opts": [
      {
       "t": "ought to",
       "ok": true,
       "why": "ought to = should: ought *to* + V."
      },
      {
       "t": "ought",
       "why": "У ought всегда *to*: ought to + V."
      },
      {
       "t": "had better to",
       "why": "После had better — без to. А с to нужен ought: ought to."
      }
     ],
     "retry": {
      "q": "Your tooth still hurts? You ___ see a dentist.",
      "opts": [
       {
        "t": "ought to",
        "ok": true,
        "why": "ought to = should: ought *to* + V."
       },
       {
        "t": "ought",
        "why": "У ought всегда *to*: ought to + V."
       },
       {
        "t": "had better to",
        "why": "После had better — без to. А с to нужен ought: ought to."
       }
      ]
     }
    },
    {
     "q": "It's going to rain. You ___ take an umbrella, or you'll get wet.",
     "opts": [
      {
       "t": "had better",
       "ok": true,
       "why": "Срочный совет «а то будет плохо» — *had better* + V (take)."
      },
      {
       "t": "had better to",
       "why": "После had better — без to: had better *take*."
      },
      {
       "t": "have better",
       "why": "Так не говорят: всегда *had* better, хотя речь о настоящем."
      }
     ],
     "retry": {
      "q": "The film starts in ten minutes. We ___ leave now, or we'll miss the beginning.",
      "opts": [
       {
        "t": "had better",
        "ok": true,
        "why": "Срочный совет «а то будет плохо» — *had better* + V (leave)."
       },
       {
        "t": "had better to",
        "why": "После had better — без to: had better *leave*."
       },
       {
        "t": "have better",
        "why": "Так не говорят: всегда *had* better, хотя речь о настоящем."
       }
      ]
     }
    },
    {
     "q": "You ___ tell anyone my secret, or I'll never speak to you again!",
     "opts": [
      {
       "t": "had better not",
       "ok": true,
       "why": "«Лучше не…, а то…» — *had better not* + V (tell)."
      },
      {
       "t": "hadn't better",
       "why": "Отрицание — had better *not*: had better not tell."
      },
      {
       "t": "had better don't",
       "why": "Без don't: had better *not* tell."
      }
     ],
     "retry": {
      "q": "We ___ make any noise. The baby is asleep.",
      "opts": [
       {
        "t": "had better not",
        "ok": true,
        "why": "«Лучше не…, а то…» — *had better not* + V (make)."
       },
       {
        "t": "hadn't better",
        "why": "Отрицание — had better *not*: had better not make."
       },
       {
        "t": "had better don't",
        "why": "Без don't: had better *not* make."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Мне взять подарок?",
   "hint": "Совета просят — *Shall I…?* *ought* — с to. «Лучше не…» — *had better not* + V.",
   "items": [
    {
     "names": [
      "Chloe",
      "Ryan"
     ],
     "scene": "Хлоя идёт знакомиться с новыми соседями и спрашивает совета у старшего брата Райана.",
     "lines": [
      {
       "who": 0,
       "t": "Ryan, I'm meeting our new neighbours tonight. ___ I take them a present?",
       "opts": [
        {
         "t": "Shall",
         "ok": true,
         "why": "Спрашиваем совета — *Shall I…?*: «Мне…?»"
        },
        {
         "t": "Will",
         "why": "Will I…? — вопрос о будущем («я буду…?»), а не просьба о совете. Нужно Shall I…?"
        },
        {
         "t": "Ought",
         "why": "Ought I…? почти не говорят, и после ought нужен to. Совета просят так: Shall I…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you ___ to take some flowers or a cake.",
       "opts": [
        {
         "t": "ought",
         "ok": true,
         "why": "Здесь уже есть to — значит, *ought* to: ought to + V = should."
        },
        {
         "t": "should",
         "why": "После should to не ставят: should take. А здесь есть to — значит, ought."
        },
        {
         "t": "had better",
         "why": "После had better to не ставят. Здесь есть to — значит, ought."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, a cake. And what time ___ I go?",
       "opts": [
        {
         "t": "shall",
         "ok": true,
         "why": "Спрашиваем совета — *shall I…?*: «Что мне…?»"
        },
        {
         "t": "will",
         "why": "will I…? — вопрос о будущем, а не просьба о совете. Нужно shall I…?"
        },
        {
         "t": "ought",
         "why": "ought I…? почти не говорят, и после ought нужен to. Совета просят так: shall I…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "They said seven, so you ___ be late. Mum says they're very strict!",
       "opts": [
        {
         "t": "had better not",
         "ok": true,
         "why": "Настойчиво «лучше не…» — *had better not* + V (be)."
        },
        {
         "t": "hadn't better",
         "why": "Отрицание — had better *not*: had better not be."
        },
        {
         "t": "had better not to",
         "why": "После had better not — без to: had better not be."
        }
       ]
      },
      {
       "who": 0,
       "t": "Seven o'clock. Got it!"
      }
     ],
     "why": "Shall I…? — просим совета; ought to + V = should + V; had better not + V — «лучше не…».",
     "retry": {
      "names": [
       "Leo",
       "Grace"
      ],
      "scene": "Лео потерял ключ от квартиры и звонит Грейс за советом.",
      "lines": [
       {
        "who": 0,
        "t": "Grace, I've lost my flat key! ___ I call the landlord?",
        "opts": [
         {
          "t": "Shall",
          "ok": true,
          "why": "Спрашиваем совета — *Shall I…?*: «Мне…?»"
         },
         {
          "t": "Will",
          "why": "Will I…? — вопрос о будущем («я буду…?»), а не просьба о совете. Нужно Shall I…?"
         },
         {
          "t": "Ought",
          "why": "Ought I…? почти не говорят, и после ought нужен to. Совета просят так: Shall I…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you ___ to tell him today.",
        "opts": [
         {
          "t": "ought",
          "ok": true,
          "why": "Здесь уже есть to — значит, *ought* to: ought to + V = should."
         },
         {
          "t": "should",
          "why": "После should to не ставят: should tell. А здесь есть to — значит, ought."
         },
         {
          "t": "had better",
          "why": "После had better to не ставят. Здесь есть to — значит, ought."
         }
        ]
       },
       {
        "who": 0,
        "t": "But he's away till Monday. What ___ I do tonight?",
        "opts": [
         {
          "t": "shall",
          "ok": true,
          "why": "Спрашиваем совета — *shall I…?*: «Что мне…?»"
         },
         {
          "t": "will",
          "why": "will I…? — вопрос о будущем, а не просьба о совете. Нужно shall I…?"
         },
         {
          "t": "ought",
          "why": "ought I…? почти не говорят, и после ought нужен to. Совета просят так: shall I…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Well, you ___ sleep in the street! Come and stay with us.",
        "opts": [
         {
          "t": "had better not",
          "ok": true,
          "why": "Настойчиво «лучше не…» — *had better not* + V (sleep)."
         },
         {
          "t": "hadn't better",
          "why": "Отрицание — had better *not*: had better not sleep."
         },
         {
          "t": "had better not to",
          "why": "После had better not — без to: had better not sleep."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks, Grace. You're a star!"
       }
      ],
      "why": "Shall I…? — просим совета; ought to + V = should + V; had better not + V — «лучше не…»."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Лучше сделай — лучше не надо",
   "say": "Впиши had better или had better not + глагол из скобок. 'd better тоже засчитаем.",
   "hint": "*had better* + V — «лучше сделай». *had better not* + V — «лучше не делай». Без to.",
   "items": [
    {
     "q": "The roads are icy. You ___ (drive) slowly.",
     "answers": [
      "had better drive",
      "'d better drive"
     ],
     "why": "Скользко — настойчивый совет: *had better drive*.",
     "wrong": [
      {
       "a": [
        "had better to drive",
        "'d better to drive"
       ],
       "why": "После had better — без to: had better *drive*."
      },
      {
       "a": [
        "have better drive"
       ],
       "why": "Всегда *had* better, хотя речь о настоящем."
      },
      {
       "a": [
        "had better not drive",
        "'d better not drive"
       ],
       "why": "По смыслу нужно «лучше *сделай*», а не «лучше не»: had better drive."
      }
     ],
     "other": "Нужно had better drive.",
     "retry": {
      "q": "Your little brother is asleep. You ___ (turn) the music down.",
      "answers": [
       "had better turn",
       "'d better turn"
      ],
      "why": "Брат спит — настойчивый совет: *had better turn* down.",
      "wrong": [
       {
        "a": [
         "had better to turn",
         "'d better to turn"
        ],
        "why": "После had better — без to: had better *turn*."
       },
       {
        "a": [
         "have better turn"
        ],
        "why": "Всегда *had* better, хотя речь о настоящем."
       },
       {
        "a": [
         "had better not turn",
         "'d better not turn"
        ],
        "why": "По смыслу нужно «лучше *сделай*», а не «лучше не»: had better turn."
       }
      ],
      "other": "Нужно had better turn."
     }
    },
    {
     "q": "The party is a surprise. You ___ (tell) Mum about it!",
     "answers": [
      "had better not tell",
      "'d better not tell"
     ],
     "why": "Это сюрприз — «лучше не говори»: *had better not tell*.",
     "wrong": [
      {
       "a": [
        "had better to tell",
        "'d better to tell"
       ],
       "why": "После had better — без to. А по смыслу «лучше не»: had better *not* tell."
      },
      {
       "a": [
        "have better tell"
       ],
       "why": "Всегда *had* better, хотя речь о настоящем."
      },
      {
       "a": [
        "hadn't better tell"
       ],
       "why": "Отрицание — had better *not*: had better not tell."
      },
      {
       "a": [
        "had better not to tell"
       ],
       "why": "После had better not — без to: had better not tell."
      },
      {
       "a": [
        "had better tell",
        "'d better tell"
       ],
       "why": "По смыслу нужно «лучше *не*…»: had better not tell."
      }
     ],
     "other": "Нужно had better not tell.",
     "retry": {
      "q": "The dog looks angry. You ___ (go) near it.",
      "answers": [
       "had better not go",
       "'d better not go"
      ],
      "why": "Собака злая — «лучше не подходи»: *had better not go*.",
      "wrong": [
       {
        "a": [
         "had better to go",
         "'d better to go"
        ],
        "why": "После had better — без to. А по смыслу «лучше не»: had better *not* go."
       },
       {
        "a": [
         "have better go"
        ],
        "why": "Всегда *had* better, хотя речь о настоящем."
       },
       {
        "a": [
         "hadn't better go"
        ],
        "why": "Отрицание — had better *not*: had better not go."
       },
       {
        "a": [
         "had better not to go"
        ],
        "why": "После had better not — без to: had better not go."
       },
       {
        "a": [
         "had better go",
         "'d better go"
        ],
        "why": "По смыслу нужно «лучше *не*…»: had better not go."
       }
      ],
      "other": "Нужно had better not go."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нужен to или нет?",
   "say": "Куда вставить to? Разложи советы по столбикам.",
   "hint": "*ought* — всегда с to. После *should*, *had better* и *Shall I* — глагол без to.",
   "items": [
    {
     "cols": [
      "Нужен to",
      "Без to"
     ],
     "cards": [
      {
       "t": "You ought … listen to your parents.",
       "c": 0,
       "why": "ought — всегда с to: ought *to* listen."
      },
      {
       "t": "We ought not … waste food.",
       "c": 0,
       "why": "ought not — тоже с to: ought not *to* waste."
      },
      {
       "t": "She ought … apologise to her friend.",
       "c": 0,
       "why": "ought — всегда с to: ought *to* apologise."
      },
      {
       "t": "You should … be more patient.",
       "c": 1,
       "why": "После should — без to: should be."
      },
      {
       "t": "You'd better … hurry up.",
       "c": 1,
       "why": "После had better — без to: 'd better hurry."
      },
      {
       "t": "We'd better not … be late.",
       "c": 1,
       "why": "После had better not — без to: 'd better not be."
      },
      {
       "t": "Shall I … open the window?",
       "c": 1,
       "why": "После Shall I — без to: Shall I open…?"
      }
     ],
     "why": "to нужен только после ought: ought to / ought not to. should, had better, Shall I — без to.",
     "retry": {
      "cols": [
       "Нужен to",
       "Без to"
      ],
      "cards": [
       {
        "t": "They ought … help their neighbours.",
        "c": 0,
        "why": "ought — всегда с to: ought *to* help."
       },
       {
        "t": "You ought not … shout at him.",
        "c": 0,
        "why": "ought not — тоже с to: ought not *to* shout."
       },
       {
        "t": "He ought … tell the truth.",
        "c": 0,
        "why": "ought — всегда с to: ought *to* tell."
       },
       {
        "t": "You should … get some sleep.",
        "c": 1,
        "why": "После should — без to: should get."
       },
       {
        "t": "You'd better … take a coat.",
        "c": 1,
        "why": "После had better — без to: 'd better take."
       },
       {
        "t": "We'd better not … wake the baby.",
        "c": 1,
        "why": "После had better not — без to: 'd better not wake."
       },
       {
        "t": "Shall I … call a taxi?",
        "c": 1,
        "why": "После Shall I — без to: Shall I call…?"
       }
      ],
      "why": "to нужен только после ought: ought to / ought not to. should, had better, Shall I — без to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши, как сказано в задании.",
   "hint": "should = *ought to* + V. Настойчивый совет — *had better* + V (без to).",
   "items": [
    {
     "src": "You should help your little sister.",
     "task": "Скажи с ought to: You …",
     "answers": [
      "You ought to help your little sister."
     ],
     "why": "should = *ought to*: You ought to help your little sister.",
     "wrong": [
      {
       "a": [
        "You ought help your little sister."
       ],
       "why": "У ought всегда *to*: ought to help."
      },
      {
       "a": [
        "You ought to should help your little sister.",
        "You should ought to help your little sister."
       ],
       "why": "ought to *вместо* should, а не вместе с ним."
      }
     ],
     "other": "Нужно: You ought to help your little sister.",
     "retry": {
      "src": "We should respect older people.",
      "task": "Скажи с ought to: We …",
      "answers": [
       "We ought to respect older people."
      ],
      "why": "should = *ought to*: We ought to respect older people.",
      "wrong": [
       {
        "a": [
         "We ought respect older people."
        ],
        "why": "У ought всегда *to*: ought to respect."
       },
       {
        "a": [
         "We ought to should respect older people.",
         "We should ought to respect older people."
        ],
        "why": "ought to *вместо* should, а не вместе с ним."
       }
      ],
      "other": "Нужно: We ought to respect older people."
     }
    },
    {
     "src": "It's very late. Go to bed now, or you'll be tired tomorrow.",
     "task": "Дай настойчивый совет с had better: You …",
     "answers": [
      "You had better go to bed now.",
      "You'd better go to bed now.",
      "You had better go to bed.",
      "You'd better go to bed.",
      "You had better go to bed now, or you'll be tired tomorrow.",
      "You'd better go to bed now, or you'll be tired tomorrow."
     ],
     "why": "Настойчивый совет → *had better* + V: You had better go to bed now.",
     "wrong": [
      {
       "a": [
        "You had better to go to bed now.",
        "You'd better to go to bed now."
       ],
       "why": "После had better — без to."
      },
      {
       "a": [
        "You have better go to bed now."
       ],
       "why": "Всегда *had* better."
      },
      {
       "a": [
        "You had better not go to bed now.",
        "You'd better not go to bed now."
       ],
       "why": "Это хороший совет — «лучше сделай», без not."
      }
     ],
     "other": "Нужно: You had better go to bed now.",
     "retry": {
      "src": "The forest is huge. Take a map, or you'll get lost.",
      "task": "Дай настойчивый совет с had better: You …",
      "answers": [
       "You had better take a map.",
       "You'd better take a map.",
       "You had better take a map, or you'll get lost.",
       "You'd better take a map, or you'll get lost."
      ],
      "why": "Настойчивый совет → *had better* + V: You had better take a map.",
      "wrong": [
       {
        "a": [
         "You had better to take a map.",
         "You'd better to take a map."
        ],
        "why": "После had better — без to."
       },
       {
        "a": [
         "You have better take a map."
        ],
        "why": "Всегда *had* better."
       },
       {
        "a": [
         "You had better not take a map.",
         "You'd better not take a map."
        ],
        "why": "Это хороший совет — «лучше сделай», без not."
       }
      ],
      "other": "Нужно: You had better take a map."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "*ought to* — с to. *had better* — без to, отрицание *had better not*. Совета просят — *Shall I…?*",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "You ought to call your grandmother.",
       "ok": true,
       "why": "ought to + V — верно.",
       "brief": "ought to call — верно."
      },
      {
       "s": "You'd better to stay at home.",
       "ok": false,
       "why": "После had better — без to: You'd better *stay* at home.",
       "brief": "Без to."
      },
      {
       "s": "We ought not to waste water.",
       "ok": true,
       "why": "ought not to + V — верно.",
       "brief": "ought not to waste — верно."
      },
      {
       "s": "You hadn't better be late.",
       "ok": false,
       "why": "«Лучше не» — had better *not*: You'd better not be late.",
       "brief": "had better not."
      },
      {
       "s": "Shall I bring some sandwiches?",
       "ok": true,
       "why": "Shall I + V…? — просим совета: «Мне принести бутерброды?» Верно.",
       "brief": "Shall I bring — верно."
      },
      {
       "s": "She ought apologise.",
       "ok": false,
       "why": "У ought всегда to: She ought *to* apologise.",
       "brief": "ought to."
      }
     ],
     "why": "ought to + V; had better (not) + V без to; Shall I + V…? — просьба о совете.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "He ought to see a doctor.",
        "ok": true,
        "why": "ought to + V — верно.",
        "brief": "ought to see — верно."
       },
       {
        "s": "You'd better not touch that dog.",
        "ok": true,
        "why": "had better not + V — верно.",
        "brief": "'d better not touch — верно."
       },
       {
        "s": "They ought help their mum.",
        "ok": false,
        "why": "У ought всегда to: They ought *to* help their mum.",
        "brief": "ought to."
       },
       {
        "s": "We had better to leave now.",
        "ok": false,
        "why": "После had better — без to: We had better *leave* now.",
        "brief": "Без to."
       },
       {
        "s": "Will I open the window? (Мне открыть окно?)",
        "ok": false,
        "why": "Спрашиваем, сделать ли нам что-то, — *Shall* I…?: Shall I open the window?",
        "brief": "Shall I…?"
       },
       {
        "s": "You'd better take a jacket.",
        "ok": true,
        "why": "had better + V — верно.",
        "brief": "'d better take — верно."
       }
      ],
      "why": "ought to + V; had better (not) + V без to; Shall I + V…? — просьба о совете."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "should, ought to, had better — советы о том, что делать *сейчас*. А had + V3 и had to — о прошлом.",
   "items": [
    {
     "q": "Четыре фразы — это совет. Одна — нет. Найди её.",
     "cards": [
      {
       "t": "You should lock the door.",
       "why": "Подходит: should — совет."
      },
      {
       "t": "You ought to lock the door.",
       "why": "Подходит: ought to = should — совет."
      },
      {
       "t": "You'd better lock the door.",
       "why": "Подходит: had better — настойчивый совет."
      },
      {
       "t": "You had to lock the door.",
       "ok": true,
       "why": "Лишнее: had to — «тебе пришлось», это прошлое, а не совет."
      },
      {
       "t": "I think you should lock the door.",
       "why": "Подходит: I think you should — мягкий совет."
      }
     ],
     "why": "should, ought to, had better — советы. had to — «пришлось» (прошлое).",
     "retry": {
      "q": "Четыре фразы — это совет. Одна — нет. Найди её.",
      "cards": [
       {
        "t": "We should leave now.",
        "why": "Подходит: should — совет."
       },
       {
        "t": "We ought to leave now.",
        "why": "Подходит: ought to = should — совет."
       },
       {
        "t": "We'd better leave now.",
        "why": "Подходит: had better — настойчивый совет."
       },
       {
        "t": "We had left already.",
        "ok": true,
        "why": "Лишнее: had left — «мы уже ушли», это прошлое, а не совет. В had better — had без V3."
       },
       {
        "t": "I think we should leave now.",
        "why": "Подходит: I think we should — мягкий совет."
       }
      ],
      "why": "should, ought to, had better — советы. had + V3 — прошлое."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "*ought* — всегда с to. *had better* — не прошлое: после него глагол как в словаре.",
   "items": [
    {
     "s": "You ought apologise to your friend.",
     "bad": 1,
     "fix": [
      "ought to",
      "should"
     ],
     "why": "У ought всегда *to*: ought to apologise (или should apologise).",
     "wrong": [
      {
       "a": [
        "ought to to"
       ],
       "why": "to нужен один: ought to apologise."
      }
     ],
     "pick": {
      "2": "apologise — верно: глагол как в словаре.",
      "5": "friend — верно."
     },
     "retry": {
      "s": "Children ought help their parents at home.",
      "bad": 1,
      "fix": [
       "ought to",
       "should"
      ],
      "why": "У ought всегда *to*: ought to help (или should help).",
      "wrong": [
       {
        "a": [
         "ought to to"
        ],
        "why": "to нужен один: ought to help."
       }
      ],
      "pick": {
       "2": "help — верно: глагол как в словаре.",
       "4": "parents — верно."
      }
     }
    },
    {
     "s": "You'd better took a coat. It's freezing.",
     "bad": 2,
     "fix": [
      "take"
     ],
     "why": "had better — не прошлое: после него глагол как в словаре — *take*.",
     "wrong": [
      {
       "a": [
        "taken"
       ],
       "why": "После had better — не третья форма, а глагол как в словаре: *take*."
      },
      {
       "a": [
        "taking"
       ],
       "why": "После had better — без -ing: *take*."
      },
      {
       "a": [
        "to take"
       ],
       "why": "После had better — без to: *take*."
      }
     ],
     "pick": {
      "1": "better — верно: had better.",
      "6": "freezing — верно: «очень холодно»."
     },
     "retry": {
      "s": "We'd better left now. The last bus goes at ten.",
      "bad": 2,
      "fix": [
       "leave"
      ],
      "why": "had better — не прошлое: после него глагол как в словаре — *leave*.",
      "wrong": [
       {
        "a": [
         "leaving"
        ],
        "why": "После had better — без -ing: *leave*."
       },
       {
        "a": [
         "to leave"
        ],
        "why": "После had better — без to: *leave*."
       }
      ],
      "pick": {
       "1": "better — верно: had better.",
       "7": "goes — верно: автобус (it) goes."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Записка с ошибками",
   "hint": "Проверь: нет ли to после had better? Как сказано «лучше не»? Какая форма глагола после had better?",
   "items": [
    {
     "task": "Мама оставила Сэму записку, но в ней три ошибки. Нажми на неверные слова.",
     "text": "Hi Sam! You'd better to lock the back door before you leave. And you hadn't better forget your keys again! You ought to feed the cat, and you'd better took the rubbish out too.",
     "ok": [
      4,
      14,
      29
     ],
     "notes": {
      "4": "to — лишнее: после had better без to: you'd better lock.",
      "14": "hadn't better — ошибка: «лучше не» — you'd better *not* forget.",
      "23": "ought to feed — верно: ought с to.",
      "29": "took — ошибка: had better — не прошлое, после него глагол как в словаре: you'd better *take*."
     },
     "why": "had better + глагол как в словаре, без to; «лучше не» — had better not; ought — с to.",
     "retry": {
      "task": "Врач оставила Элле записку, но в ней три ошибки. Нажми на неверные слова.",
      "text": "Dear Ella, you ought to stay in bed today. You'd better to take your medicine twice a day. You hadn't better go out in the rain. And you'd better drank lots of water!",
      "ok": [
       11,
       19,
       29
      ],
      "notes": {
       "5": "ought to stay — верно: ought с to.",
       "11": "to — лишнее: после had better без to: you'd better take.",
       "19": "hadn't better — ошибка: «лучше не» — you'd better *not* go.",
       "29": "drank — ошибка: had better — не прошлое, после него глагол как в словаре: you'd better *drink*."
      },
      "why": "had better + глагол как в словаре, без to; «лучше не» — had better not; ought — с to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери фразу",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "*had better (not)* + глагол без to. Совета просят: *Shall I* + V…?",
   "items": [
    {
     "ru": "Тебе лучше позвонить маме прямо сейчас.",
     "words": [
      "you'd",
      "better",
      "call",
      "your",
      "mum",
      "right",
      "now"
     ],
     "extra": [
      "to"
     ],
     "answer": "You'd better call your mum right now.",
     "why": "*'d better* + глагол без to: You'd better call…",
     "extraWhy": {
      "to": "После had better — без to."
     },
     "other": "You'd better + call + кому + когда.",
     "retry": {
      "ru": "Нам лучше не опоздать на поезд.",
      "words": [
       "we'd",
       "better",
       "not",
       "miss",
       "the",
       "train"
      ],
      "extra": [
       "don't"
      ],
      "answer": "We'd better not miss the train.",
      "why": "*'d better not* + глагол: We'd better not miss…",
      "extraWhy": {
       "don't": "«Лучше не» — had better *not*, без don't."
      },
      "other": "We'd better not + miss + что."
     }
    },
    {
     "ru": "Мне отнести посылку соседке?",
     "words": [
      "shall",
      "I",
      "take",
      "the",
      "parcel",
      "to",
      "our",
      "neighbour"
     ],
     "extra": [
      "will"
     ],
     "answer": "Shall I take the parcel to our neighbour?",
     "why": "Просим совета: *Shall I* + V…?",
     "extraWhy": {
      "will": "Совета просят с Shall I…?, а не Will I…?"
     },
     "other": "Shall I + take + что + кому?",
     "retry": {
      "ru": "Что мне сказать моему другу?",
      "words": [
       "what",
       "shall",
       "I",
       "say",
       "to",
       "my",
       "friend"
      ],
      "extra": [
       "will"
      ],
      "answer": "What shall I say to my friend?",
      "why": "Просим совета: *What shall I* + V?",
      "extraWhy": {
       "will": "Совета просят с shall: What shall I…?"
      },
      "other": "What shall I + say + кому?"
     }
    }
   ]
  }
 ]
};
