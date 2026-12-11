/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-purpose-in-case",
 "grade": 11,
 "group": "10+",
 "module": "Module 2 · Where there's a will there's a way",
 "topic": "Clauses of purpose",
 "title": "in case, for fear of, lest",
 "memo": {
  "rule": "*in case* = «на случай, если; на всякий случай». *for fear (of)* и *lest* = «боясь, что; чтобы не».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{g:на случай, если}",
     "in case + {b:Present}\n(сейчас, будущее)",
     "Take an umbrella in case it {b:rains}.\nВозьми зонт на случай, если пойдёт дождь."
    ],
    [
     "{g:на случай, если}\nв прошлом",
     "in case + {o:Past}",
     "I took an umbrella in case it {o:rained}.\nЯ взял зонт на случай, если пойдёт дождь."
    ],
    [
     "{r:боясь, что}",
     "for fear (that) + {p:might}\n\nlest + {p:should}",
     "He spoke quietly for fear he {p:might} wake the baby.\nОн говорил тихо, боясь разбудить малыша."
    ],
    [
     "{r:боясь…}",
     "for fear {p:of} + сущ.\nили глагол с {p:-ing}",
     "She didn't move for fear {p:of waking} the baby.\nОна не шевелилась, боясь разбудить малыша."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Take a map in case you will get lost.",
    "good": "Take a map in case you get lost.",
    "why": "После *in case* will не ставят — как после if."
   },
   {
    "bad": "I took a map in case I get lost.",
    "good": "I took a map in case I got lost.",
    "why": "took — прошлое, значит и после in case — *прошлое*."
   },
   {
    "bad": "She didn't say a word for fear of make a mistake.",
    "good": "She didn't say a word for fear of making a mistake.",
    "why": "После *for fear of* — глагол с -ing."
   }
  ],
  "remember": "После {b:in case} — никогда не will: in case it {b:rains} / in case it {o:rained}.",
  "note": "in case ≠ if. *Take an umbrella in case it rains* — бери сейчас, на всякий случай. *Take an umbrella if it rains* — бери, только если дождь пойдёт. *lest* — очень книжное слово.",
  "examples": [
   {
    "en": "Write down my number in case you need help.",
    "ru": "Запиши мой номер на случай, если понадобится помощь."
   },
   {
    "en": "We left early in case the traffic was bad.",
    "ru": "Мы выехали пораньше на случай, если будут пробки."
   },
   {
    "en": "Kate didn't ask the question for fear of looking silly.",
    "ru": "Кейт не задала вопрос, боясь показаться глупой."
   },
   {
    "en": "He walked slowly lest he should fall.",
    "ru": "Он шёл медленно, чтобы не упасть."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "После *in case* нет will. Первая часть в прошлом — после in case тоже прошлое. После *for fear of* — -ing.",
   "items": [
    {
     "q": "Take your phone with you in case you ___ lost.",
     "opts": [
      {
       "t": "get",
       "ok": true,
       "why": "Take — сейчас, после in case — *Present*: get."
      },
      {
       "t": "will get",
       "why": "После in case will не ставят: in case you *get* lost."
      },
      {
       "t": "got",
       "why": "Прошедшее после in case — только если первая часть в прошлом. Take — сейчас: *get*."
      }
     ],
     "retry": {
      "q": "Write down my number in case you ___ help.",
      "opts": [
       {
        "t": "need",
        "ok": true,
        "why": "Write down — сейчас, после in case — *Present*: need."
       },
       {
        "t": "will need",
        "why": "После in case will не ставят: in case you *need* help."
       },
       {
        "t": "needed",
        "why": "Прошедшее после in case — только если первая часть в прошлом. Write down — сейчас: *need*."
       }
      ]
     }
    },
    {
     "q": "I took a bottle of water in case I ___ thirsty.",
     "opts": [
      {
       "t": "got",
       "ok": true,
       "why": "took — прошлое, значит после in case тоже *прошлое*: got."
      },
      {
       "t": "get",
       "why": "Первая часть в прошлом (took) — после in case тоже прошлое: *got*."
      },
      {
       "t": "will get",
       "why": "После in case will не ставят. А took — прошлое: *got*."
      }
     ],
     "retry": {
      "q": "Mum packed some sandwiches in case we ___ hungry.",
      "opts": [
       {
        "t": "got",
        "ok": true,
        "why": "packed — прошлое, значит после in case тоже *прошлое*: got."
       },
       {
        "t": "get",
        "why": "Первая часть в прошлом (packed) — после in case тоже прошлое: *got*."
       },
       {
        "t": "will get",
        "why": "После in case will не ставят. А packed — прошлое: *got*."
       }
      ]
     }
    },
    {
     "q": "Kate didn't say anything for fear of ___ a mistake.",
     "opts": [
      {
       "t": "making",
       "ok": true,
       "why": "После *for fear of* — -ing: for fear of making."
      },
      {
       "t": "make",
       "why": "После of глагол идёт с -ing: for fear of *making*."
      },
      {
       "t": "to make",
       "why": "После of to не ставят: for fear of *making*."
      }
     ],
     "retry": {
      "q": "Tom didn't ask the question for fear of ___ silly.",
      "opts": [
       {
        "t": "looking",
        "ok": true,
        "why": "После *for fear of* — -ing: for fear of looking."
       },
       {
        "t": "look",
        "why": "После of глагол идёт с -ing: for fear of *looking*."
       },
       {
        "t": "to look",
        "why": "После of to не ставят: for fear of *looking*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время после in case?",
   "hint": "Первая часть сейчас или в будущем — после in case *Present*. Первая часть в прошлом — после in case *Past*.",
   "items": [
    {
     "cols": [
      "in case + Present",
      "in case + Past"
     ],
     "why": "Время после in case — по первой части: сейчас → Present, прошлое → Past.",
     "cards": [
      {
       "t": "Take a jacket in case it…",
       "c": 0,
       "why": "Take — сейчас: in case it gets cold."
      },
      {
       "t": "I took a jacket in case it…",
       "c": 1,
       "why": "took — прошлое: in case it got cold."
      },
      {
       "t": "I'll leave you my number in case you…",
       "c": 0,
       "why": "I'll leave — будущее: in case you need it."
      },
      {
       "t": "We bought extra pizza in case our friends…",
       "c": 1,
       "why": "bought — прошлое: in case our friends came."
      },
      {
       "t": "Keep your ticket in case the inspector…",
       "c": 0,
       "why": "Keep — сейчас: in case the inspector asks."
      },
      {
       "t": "She saved the file twice in case her laptop…",
       "c": 1,
       "why": "saved — прошлое: in case her laptop crashed."
      }
     ],
     "retry": {
      "cols": [
       "in case + Present",
       "in case + Past"
      ],
      "why": "Время после in case — по первой части: сейчас → Present, прошлое → Past.",
      "cards": [
       {
        "t": "Bring some cash in case the shop…",
        "c": 0,
        "why": "Bring — сейчас: in case the shop doesn't take cards."
       },
       {
        "t": "I brought some cash in case the shop…",
        "c": 1,
        "why": "brought — прошлое: in case the shop didn't take cards."
       },
       {
        "t": "I'll set two alarms in case I…",
        "c": 0,
        "why": "I'll set — будущее: in case I oversleep."
       },
       {
        "t": "Dad took a torch in case it…",
        "c": 1,
        "why": "took — прошлое: in case it got dark."
       },
       {
        "t": "Charge your phone in case you…",
        "c": 0,
        "why": "Charge — сейчас: in case you need it."
       },
       {
        "t": "We left early in case the roads…",
        "c": 1,
        "why": "left — прошлое: in case the roads were busy."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в нужную форму",
   "hint": "in case + Present (сейчас, будущее) или Past (прошлое), без will. for fear of + -ing.",
   "items": [
    {
     "q": "Take an umbrella in case it ___ (rain).",
     "answers": [
      "rains"
     ],
     "why": "Take — сейчас: in case it *rains*.",
     "wrong": [
      {
       "a": [
        "will rain"
       ],
       "why": "После in case will не ставят: in case it *rains*."
      },
      {
       "a": [
        "rained"
       ],
       "why": "Take — сейчас, значит Present: *rains*."
      },
      {
       "a": [
        "rain"
       ],
       "why": "it — он/она/оно, нужно -s: *rains*."
      }
     ],
     "other": "Take — сейчас. Какая форма после in case?",
     "retry": {
      "q": "Bring a sweater in case it ___ (get) cold in the evening.",
      "answers": [
       "gets"
      ],
      "why": "Bring — сейчас: in case it *gets* cold.",
      "wrong": [
       {
        "a": [
         "will get"
        ],
        "why": "После in case will не ставят: in case it *gets* cold."
       },
       {
        "a": [
         "got"
        ],
        "why": "Bring — сейчас, значит Present: *gets*."
       },
       {
        "a": [
         "get"
        ],
        "why": "it — он/она/оно, нужно -s: *gets*."
       }
      ],
      "other": "Bring — сейчас. Какая форма после in case?"
     }
    },
    {
     "q": "I wrote the address down in case I ___ (forget) it.",
     "answers": [
      "forgot"
     ],
     "why": "wrote — прошлое: in case I *forgot* it.",
     "wrong": [
      {
       "a": [
        "forget"
       ],
       "why": "wrote — прошлое, значит и после in case прошлое: *forgot*."
      },
      {
       "a": [
        "will forget",
        "would forget"
       ],
       "why": "После in case will / would не ставят: in case I *forgot*."
      }
     ],
     "other": "wrote — прошлое. Какая форма после in case?",
     "retry": {
      "q": "We left early in case the traffic ___ (be) bad.",
      "answers": [
       "was"
      ],
      "why": "left — прошлое: in case the traffic *was* bad.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "left — прошлое, значит и после in case прошлое: *was*."
       },
       {
        "a": [
         "will be",
         "would be"
        ],
        "why": "После in case will / would не ставят: in case the traffic *was* bad."
       }
      ],
      "other": "left — прошлое. Какая форма после in case?"
     }
    },
    {
     "q": "He didn't eat the mushrooms for fear of ___ (get) ill.",
     "answers": [
      "getting"
     ],
     "why": "После *for fear of* — -ing: getting.",
     "wrong": [
      {
       "a": [
        "get",
        "to get"
       ],
       "why": "После of — глагол с -ing: for fear of *getting*."
      }
     ],
     "other": "Какая форма глагола после of?",
     "retry": {
      "q": "She held the rail for fear of ___ (fall).",
      "answers": [
       "falling"
      ],
      "why": "После *for fear of* — -ing: falling.",
      "wrong": [
       {
        "a": [
         "fall",
         "to fall"
        ],
        "why": "После of — глагол с -ing: for fear of *falling*."
       }
      ],
      "other": "Какая форма глагола после of?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собираемся в поход",
   "hint": "in case + Present / Past без will; for fear of + -ing; for fear that + might; lest + should.",
   "items": [
    {
     "names": [
      "Kate",
      "Oliver"
     ],
     "scene": "Kate and Oliver are packing for a school hiking trip.",
     "lines": [
      {
       "who": 0,
       "t": "Are you ready, Oliver? Take a raincoat in case it ___.",
       "opts": [
        {
         "t": "rains",
         "ok": true,
         "why": "Take — сейчас: in case it *rains*."
        },
        {
         "t": "will rain",
         "why": "После in case will не ставят: in case it *rains*."
        },
        {
         "t": "rained",
         "why": "Take — сейчас, значит Present: *rains*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Done. Last year I didn't go far from the camp for fear of ___ lost.",
       "opts": [
        {
         "t": "getting",
         "ok": true,
         "why": "После for fear of — -ing: *getting* lost."
        },
        {
         "t": "get",
         "why": "После of глагол идёт с -ing: *getting*."
        },
        {
         "t": "to get",
         "why": "После of to не ставят: *getting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "This time we've got a map. My grandad always walked slowly on mountain paths lest he ___ fall.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "После *lest* — should + глагол: lest he should fall."
        },
        {
         "t": "will",
         "why": "После lest will не ставят: lest he *should* fall."
        },
        {
         "t": "didn't",
         "why": "lest уже значит «чтобы не» — второе отрицание не нужно: lest he *should* fall."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wise man! Let's leave at seven for fear that we ___ miss the bus.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "for fear that + *might*: «боясь, что опоздаем на автобус»."
        },
        {
         "t": "mightn't",
         "why": "Получилось бы «боясь, что НЕ опоздаем». Нужно *might* miss."
        },
        {
         "t": "can",
         "why": "После for fear that — *might* (или should)."
        }
       ]
      }
     ],
     "why": "in case + Present / Past, без will; for fear of + -ing; for fear that + might; lest + should.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Mia and Sam are getting ready for a school trip to London.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, take some money in case you ___ a souvenir.",
        "opts": [
         {
          "t": "want",
          "ok": true,
          "why": "take — сейчас: in case you *want*."
         },
         {
          "t": "will want",
          "why": "После in case will не ставят: in case you *want*."
         },
         {
          "t": "wanted",
          "why": "take — сейчас, значит Present: *want*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure. Last time I didn't buy anything for fear of ___ all my money.",
        "opts": [
         {
          "t": "spending",
          "ok": true,
          "why": "После for fear of — -ing: *spending*."
         },
         {
          "t": "spend",
          "why": "После of глагол идёт с -ing: *spending*."
         },
         {
          "t": "to spend",
          "why": "После of to не ставят: *spending*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Our teacher always counts us on the bus lest someone ___ get left behind.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "После *lest* — should + глагол: lest someone should get left behind."
         },
         {
          "t": "will",
          "why": "После lest will не ставят: lest someone *should* get left behind."
         },
         {
          "t": "doesn't",
          "why": "lest уже значит «чтобы не» — второе отрицание не нужно: lest someone *should*…"
         }
        ]
       },
       {
        "who": 1,
        "t": "Good. I'll set two alarms for fear that I ___ oversleep.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "for fear that + *might*: «боясь, что просплю»."
         },
         {
          "t": "mightn't",
          "why": "Получилось бы «боясь, что НЕ просплю». Нужно *might* oversleep."
         },
         {
          "t": "can",
          "why": "После for fear that — *might* (или should)."
         }
        ]
       }
      ],
      "why": "in case + Present / Past, без will; for fear of + -ing; for fear that + might; lest + should."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перефразируй",
   "hint": "in case + Present / Past (без will). «Боялся сделать» → *for fear of* + -ing.",
   "items": [
    {
     "src": "Take some money. You might need it.",
     "task": "Соедини с помощью in case.",
     "answers": [
      "Take some money in case you need it."
     ],
     "why": "Take — сейчас: in case you *need* it.",
     "wrong": [
      {
       "a": [
        "Take some money in case you will need it.",
        "Take some money in case you might need it."
       ],
       "why": "После in case — просто Present: in case you *need* it."
      }
     ],
     "other": "Take some money in case you … it.",
     "retry": {
      "src": "Take your student card. They might ask for it.",
      "task": "Соедини с помощью in case.",
      "answers": [
       "Take your student card in case they ask for it."
      ],
      "why": "Take — сейчас: in case they *ask* for it.",
      "wrong": [
       {
        "a": [
         "Take your student card in case they will ask for it.",
         "Take your student card in case they might ask for it."
        ],
        "why": "После in case — просто Present: in case they *ask* for it."
       }
      ],
      "other": "Take your student card in case they … for it."
     }
    },
    {
     "src": "I took a book. I thought the journey might be boring.",
     "task": "Соедини с помощью in case.",
     "answers": [
      "I took a book in case the journey was boring."
     ],
     "why": "took — прошлое: in case the journey *was* boring.",
     "wrong": [
      {
       "a": [
        "I took a book in case the journey is boring.",
        "I took a book in case the journey will be boring."
       ],
       "why": "took — прошлое, после in case тоже прошлое, без will: *was*."
      }
     ],
     "other": "I took a book in case the journey … boring.",
     "retry": {
      "src": "We bought extra pizza. We thought more friends might come.",
      "task": "Соедини с помощью in case.",
      "answers": [
       "We bought extra pizza in case more friends came."
      ],
      "why": "bought — прошлое: in case more friends *came*.",
      "wrong": [
       {
        "a": [
         "We bought extra pizza in case more friends come.",
         "We bought extra pizza in case more friends will come."
        ],
        "why": "bought — прошлое, после in case тоже прошлое, без will: *came*."
       }
      ],
      "other": "We bought extra pizza in case more friends …"
     }
    },
    {
     "src": "She didn't speak. She was afraid of making a mistake.",
     "task": "Соедини с помощью for fear of.",
     "answers": [
      "She didn't speak for fear of making a mistake.",
      "She did not speak for fear of making a mistake."
     ],
     "why": "for fear of + -ing: *for fear of making* a mistake.",
     "wrong": [
      {
       "a": [
        "She didn't speak for fear of make a mistake.",
        "She didn't speak for fear of to make a mistake."
       ],
       "why": "После of — -ing: for fear of *making*."
      }
     ],
     "other": "She didn't speak for fear of …",
     "retry": {
      "src": "He didn't jump into the river. He was afraid of hurting himself.",
      "task": "Соедини с помощью for fear of.",
      "answers": [
       "He didn't jump into the river for fear of hurting himself.",
       "He did not jump into the river for fear of hurting himself."
      ],
      "why": "for fear of + -ing: *for fear of hurting* himself.",
      "wrong": [
       {
        "a": [
         "He didn't jump into the river for fear of hurt himself.",
         "He didn't jump into the river for fear of to hurt himself."
        ],
        "why": "После of — -ing: for fear of *hurting*."
       }
      ],
      "other": "He didn't jump into the river for fear of …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После in case — без will; после for fear of — -ing; после lest — should.",
   "items": [
    {
     "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "in case it rains",
       "why": "Верно: in case + Present."
      },
      {
       "t": "in case it rained",
       "why": "Верно: in case + Past (если первая часть в прошлом)."
      },
      {
       "t": "in case it will rain",
       "ok": true,
       "why": "Ошибка: после in case will не ставят — in case it *rains*."
      },
      {
       "t": "for fear of the rain",
       "why": "Верно: for fear of + существительное."
      }
     ],
     "why": "in case + Present / Past без will; for fear of + существительное или -ing.",
     "retry": {
      "q": "Три сочетания верные, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "for fear of falling",
        "why": "Верно: for fear of + -ing."
       },
       {
        "t": "for fear of fall",
        "ok": true,
        "why": "Ошибка: после of — -ing: for fear of *falling*."
       },
       {
        "t": "lest he should fall",
        "why": "Верно: lest + should."
       },
       {
        "t": "for fear that he might fall",
        "why": "Верно: for fear that + might."
       }
      ],
      "why": "for fear of + -ing; lest + should; for fear that + might."
     }
    },
    {
     "q": "Три выражения значат «боясь, что…», одно — «на случай, если». Найди его.",
     "cards": [
      {
       "t": "for fear of failing",
       "why": "Подходит: «боясь провалиться»."
      },
      {
       "t": "lest she should fail",
       "why": "Подходит: «чтобы не провалиться»."
      },
      {
       "t": "in case she fails",
       "ok": true,
       "why": "Лишнее: *in case* — «на случай, если»."
      },
      {
       "t": "for fear that she might fail",
       "why": "Подходит: «боясь, что провалится»."
      }
     ],
     "why": "for fear (of / that) и lest — «боясь, что / чтобы не»; in case — «на случай, если».",
     "retry": {
      "q": "Три выражения значат «боясь, что…», одно — «на случай, если». Найди его.",
      "cards": [
       {
        "t": "in case we lose",
        "ok": true,
        "why": "Лишнее: *in case* — «на случай, если»."
       },
       {
        "t": "for fear of losing",
        "why": "Подходит: «боясь проиграть»."
       },
       {
        "t": "for fear that we might lose",
        "why": "Подходит: «боясь, что проиграем»."
       },
       {
        "t": "lest we should lose",
        "why": "Подходит: «чтобы не проиграть»."
       }
      ],
      "why": "for fear (of / that) и lest — «боясь, что / чтобы не»; in case — «на случай, если»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "После in case — без will. После for fear of — глагол с -ing. Одно слово лишнее.",
   "items": [
    {
     "ru": "Возьми ключи на случай, если никого не будет дома.",
     "words": [
      "Take",
      "your",
      "keys",
      "in",
      "case",
      "nobody",
      "is",
      "at",
      "home"
     ],
     "extra": [
      "will"
     ],
     "answer": "Take your keys in case nobody is at home.",
     "alt": [],
     "why": "После in case — Present: in case nobody *is* at home.",
     "extraWhy": {
      "will": "После in case will не ставят."
     },
     "wrong": [],
     "retry": {
      "ru": "Возьми бутерброд на случай, если проголодаешься.",
      "words": [
       "Take",
       "a",
       "sandwich",
       "in",
       "case",
       "you",
       "get",
       "hungry"
      ],
      "extra": [
       "will"
      ],
      "answer": "Take a sandwich in case you get hungry.",
      "alt": [],
      "why": "После in case — Present: in case you *get* hungry.",
      "extraWhy": {
       "will": "После in case will не ставят."
      },
      "wrong": []
     }
    },
    {
     "ru": "Он не шевелился, боясь разбудить собаку.",
     "words": [
      "He",
      "didn't",
      "move",
      "for",
      "fear",
      "of",
      "waking",
      "the",
      "dog"
     ],
     "extra": [
      "wake"
     ],
     "answer": "He didn't move for fear of waking the dog.",
     "alt": [],
     "why": "for fear of + -ing: *waking*.",
     "extraWhy": {
      "wake": "После of — -ing: waking, а не wake."
     },
     "wrong": [],
     "retry": {
      "ru": "Мы ехали медленно, боясь попасть в аварию.",
      "words": [
       "We",
       "drove",
       "slowly",
       "for",
       "fear",
       "of",
       "having",
       "an",
       "accident"
      ],
      "extra": [
       "have"
      ],
      "answer": "We drove slowly for fear of having an accident.",
      "alt": [
       "We slowly drove for fear of having an accident."
      ],
      "why": "for fear of + -ing: *having*.",
      "extraWhy": {
       "have": "После of — -ing: having, а не have."
      },
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Проверь: нет ли will после in case, совпадает ли время с первой частью, есть ли -ing после for fear of.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "Take a map in case you get lost.",
       "ok": true,
       "why": "Верно: in case + Present.",
       "brief": "in case + Present."
      },
      {
       "s": "Bring a jacket in case it will get cold.",
       "ok": false,
       "why": "После in case will не ставят: in case it *gets* cold.",
       "brief": "Да: без will — gets."
      },
      {
       "s": "I took some cash in case the shop didn't take cards.",
       "ok": true,
       "why": "Верно: took — прошлое, in case + Past.",
       "brief": "прошлое → in case + Past."
      },
      {
       "s": "She didn't swim for fear of catch a cold.",
       "ok": false,
       "why": "После for fear of — -ing: for fear of *catching* a cold.",
       "brief": "Да: нужно catching."
      },
      {
       "s": "He spoke quietly lest anyone should hear him.",
       "ok": true,
       "why": "Верно: lest + should.",
       "brief": "lest + should."
      },
      {
       "s": "We packed extra water in case we get thirsty.",
       "ok": false,
       "why": "packed — прошлое: in case we *got* thirsty.",
       "brief": "Да: прошлое → got."
      }
     ],
     "why": "in case + Present / Past без will; for fear of + -ing; lest + should.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "Keep my number in case you need help.",
        "ok": true,
        "why": "Верно: in case + Present.",
        "brief": "in case + Present."
       },
       {
        "s": "Leave early in case the roads will be busy.",
        "ok": false,
        "why": "После in case will не ставят: in case the roads *are* busy.",
        "brief": "Да: без will — are."
       },
       {
        "s": "Dad bought extra bread in case our cousins came.",
        "ok": true,
        "why": "Верно: bought — прошлое, in case + Past.",
        "brief": "прошлое → in case + Past."
       },
       {
        "s": "Kate didn't answer for fear of say something silly.",
        "ok": false,
        "why": "После for fear of — -ing: for fear of *saying*.",
        "brief": "Да: нужно saying."
       },
       {
        "s": "I checked the door twice for fear that a thief might get in.",
        "ok": true,
        "why": "Верно: for fear that + might.",
        "brief": "for fear that + might."
       },
       {
        "s": "I wrote down the code in case I forget it.",
        "ok": false,
        "why": "wrote — прошлое: in case I *forgot* it.",
        "brief": "Да: прошлое → forgot."
       }
      ],
      "why": "in case + Present / Past без will; for fear of + -ing; for fear that + might."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Время после in case — по первой части: сейчас → Present, прошлое → Past. После for fear of — -ing.",
   "items": [
    {
     "s": "Take a coat in case it snowed.",
     "bad": 6,
     "fix": [
      "snows"
     ],
     "why": "Take — сейчас: in case it *snows*.",
     "wrong": [
      {
       "a": [
        "snow"
       ],
       "why": "it — он/она/оно, нужно -s: *snows*."
      }
     ],
     "retry": {
      "s": "Bring a towel in case we went swimming.",
      "bad": 6,
      "fix": [
       "go"
      ],
      "why": "Bring — сейчас: in case we *go* swimming.",
      "wrong": [
       {
        "a": [
         "goes"
        ],
        "why": "we — без -s: in case we *go*."
       }
      ]
     }
    },
    {
     "s": "I took a torch in case it gets dark.",
     "bad": 7,
     "fix": [
      "got"
     ],
     "why": "took — прошлое: in case it *got* dark.",
     "wrong": [
      {
       "a": [
        "get"
       ],
       "why": "took — прошлое, нужно прошедшее время: *got*."
      }
     ],
     "retry": {
      "s": "She packed extra socks in case her feet get wet.",
      "bad": 8,
      "fix": [
       "got"
      ],
      "why": "packed — прошлое: in case her feet *got* wet.",
      "wrong": [
       {
        "a": [
         "gets"
        ],
        "why": "packed — прошлое, нужно прошедшее время: *got*."
       }
      ]
     }
    },
    {
     "s": "He kept quiet for fear of say something wrong.",
     "bad": 6,
     "fix": [
      "saying"
     ],
     "why": "После for fear of — -ing: *saying*.",
     "wrong": [
      {
       "a": [
        "to say",
        "said"
       ],
       "why": "После of — глагол с -ing: *saying*."
      }
     ],
     "retry": {
      "s": "I didn't open the door for fear of let the cat out.",
      "bad": 8,
      "fix": [
       "letting"
      ],
      "why": "После for fear of — -ing: *letting*.",
      "wrong": [
       {
        "a": [
         "to let",
         "lets"
        ],
        "why": "После of — глагол с -ing: *letting*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини части",
   "hint": "in case — «на случай, если» (время по первой части); for fear of / lest — «боясь, что / чтобы не».",
   "items": [
    {
     "pairs": [
      {
       "l": "Take some snacks",
       "r": "in case you get hungry.",
       "why": "Take — сейчас → in case + Present."
      },
      {
       "l": "I took some snacks",
       "r": "in case I got hungry.",
       "why": "took — прошлое → in case + Past."
      },
      {
       "l": "He didn't touch the dog",
       "r": "for fear of getting bitten.",
       "why": "«боясь, что его укусят» — for fear of + -ing."
      },
      {
       "l": "She locked the door twice",
       "r": "lest anyone should get in.",
       "why": "«чтобы никто не вошёл» — lest + should."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Save your work",
        "r": "in case the computer crashes.",
        "why": "Save — сейчас → in case + Present."
       },
       {
        "l": "I saved my work",
        "r": "in case the computer crashed.",
        "why": "saved — прошлое → in case + Past."
       },
       {
        "l": "We didn't swim in the sea",
        "r": "for fear of the jellyfish.",
        "why": "«из страха перед медузами» — for fear of + существительное."
       },
       {
        "l": "He spoke very quietly",
        "r": "lest anyone should hear him.",
        "why": "«чтобы никто не услышал» — lest + should."
       }
      ]
     }
    }
   ]
  }
 ]
};
