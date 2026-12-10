/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-neednt",
 "grade": 6,
 "group": "10+",
 "module": "Module 8 · Rules & regulations",
 "topic": "need/needn't",
 "title": "needn't: «не нужно, можно не делать»",
 "memo": {
  "rule": "*needn't* + глагол — «не нужно, можно не делать». Значит то же, что *don't have to*.",
  "table": {
   "head": [
    "Кто / когда",
    "needn't + глагол"
   ],
   "rows": [
    [
     "*I, you, we, they*",
     "You {p:needn't} {b:hurry}.\nТебе не нужно торопиться."
    ],
    [
     "*he, she, it*",
     "She {p:needn't} {b:cook}.\nЕй не нужно готовить.\n(не needn'ts, не cooks)"
    ],
    [
     "*завтра*",
     "We {p:needn't} {b:get up} early tomorrow.\nЗавтра нам не нужно рано вставать."
    ]
   ]
  },
  "tables": [
   {
    "title": "needn't = don't have to, но needn't ≠ mustn't",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{g:needn't} =\n{g:don't have to}\nне нужно",
      "You {g:needn't} wash the dishes.\n= You {g:don't have to} wash the dishes.\nТебе не нужно мыть посуду."
     ],
     [
      "{r:mustn't}\nнельзя",
      "You {r:mustn't} touch the cooker.\nНельзя трогать плиту."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You needn't to hurry.",
    "good": "You needn't hurry.",
    "why": "После needn't — глагол *без to*."
   },
   {
    "bad": "She needn't cooks dinner.",
    "good": "She needn't cook dinner.",
    "why": "После needn't глагол не меняется, даже с she."
   },
   {
    "bad": "You needn't play with matches!",
    "good": "You mustn't play with matches!",
    "why": "Это запрет, «нельзя» — *mustn't*."
   }
  ],
  "remember": "{p:needn't} одинаково для всех: I needn't, she needn't. После него — глагол *без to* и *без -s*.",
  "note": "needn't — короткая форма от need not.",
  "examples": [
   {
    "en": "You needn't worry.",
    "ru": "Тебе не нужно волноваться."
   },
   {
    "en": "We needn't hurry. The film starts at seven.",
    "ru": "Нам не нужно торопиться. Фильм начинается в семь."
   },
   {
    "en": "Tom needn't take an umbrella. It's sunny.",
    "ru": "Тому не нужно брать зонт. Солнечно."
   },
   {
    "en": "You needn't come tomorrow.",
    "ru": "Завтра тебе не нужно приходить."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что случилось — что не нужно делать",
   "hint": "needn't — «не нужно, можно не делать»: так сложилось, что в этом нет необходимости.",
   "items": [
    {
     "pairs": [
      {
       "l": "It's sunny.",
       "r": "You needn't take an umbrella.",
       "why": "Солнечно — зонт брать *не нужно*."
      },
      {
       "l": "There's a lot of milk.",
       "r": "We needn't buy any.",
       "why": "Молока много — покупать *не нужно*."
      },
      {
       "l": "The test is easy.",
       "r": "You needn't worry.",
       "why": "Тест лёгкий — волноваться *не нужно*."
      },
      {
       "l": "Dad is cooking dinner.",
       "r": "Mum needn't cook.",
       "why": "Готовит папа — маме готовить *не нужно*."
      },
      {
       "l": "The film starts at eight.",
       "r": "We needn't hurry.",
       "why": "Фильм только в восемь — торопиться *не нужно*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "It's Saturday tomorrow.",
        "r": "I needn't get up early.",
        "why": "Завтра суббота — рано вставать *не нужно*."
       },
       {
        "l": "I can do it myself.",
        "r": "You needn't help me.",
        "why": "Справлюсь сам — помогать *не нужно*."
       },
       {
        "l": "Grandma has got a car.",
        "r": "We needn't take a taxi.",
        "why": "У бабушки есть машина — такси *не нужно*."
       },
       {
        "l": "Tom has got a dictionary.",
        "r": "He needn't buy one.",
        "why": "Словарь у Тома есть — покупать *не нужно*."
       },
       {
        "l": "The room is clean.",
        "r": "You needn't tidy it.",
        "why": "В комнате чисто — убирать *не нужно*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "needn't — «не нужно» (+ глагол без to, для всех одинаково). mustn't — «нельзя». don't / doesn't have to — то же, что needn't.",
   "items": [
    {
     "q": "It's Sunday tomorrow. You ___ get up early.",
     "opts": [
      {
       "t": "needn't",
       "ok": true,
       "why": "Воскресенье — рано вставать *не нужно*: needn't get up."
      },
      {
       "t": "mustn't",
       "why": "mustn't — «нельзя». Рано вставать никто не запрещает, просто *не нужно*: needn't."
      },
      {
       "t": "needn't to",
       "why": "После needn't to не ставим: *needn't* get up."
      }
     ],
     "retry": {
      "q": "There's a lot of food in the fridge. We ___ go shopping.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "Еды много — в магазин идти *не нужно*: needn't go."
       },
       {
        "t": "mustn't",
        "why": "mustn't — «нельзя». В магазин ходить не запрещено, просто *не нужно*: needn't."
       },
       {
        "t": "needn't to",
        "why": "После needn't to не ставим: *needn't* go."
       }
      ]
     }
    },
    {
     "q": "You ___ swim here. The water is very dangerous!",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Опасно — это запрет, «нельзя»: *mustn't*."
      },
      {
       "t": "needn't",
       "why": "needn't — «можно не плавать, нет нужды». Но вода опасная — плавать *нельзя*: mustn't."
      }
     ],
     "retry": {
      "q": "You ___ touch the cooker. It's hot!",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Плита горячая — это запрет, «нельзя»: *mustn't*."
       },
       {
        "t": "needn't",
        "why": "needn't — «можно не трогать, нет нужды». Но плита горячая — трогать *нельзя*: mustn't."
       }
      ]
     }
    },
    {
     "q": "Kate ___ do the washing-up. Her brother is doing it.",
     "opts": [
      {
       "t": "needn't",
       "ok": true,
       "why": "Посуду моет брат — Кейт *не нужно*: needn't — одинаково для всех."
      },
      {
       "t": "needn't to",
       "why": "После needn't to не ставим: *needn't* do."
      },
      {
       "t": "don't have to",
       "why": "Смысл верный, но Kate — она: было бы doesn't have to. А *needn't* одинаково для всех."
      }
     ],
     "retry": {
      "q": "Dad ___ cook tonight. Grandma is cooking dinner.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "Ужин готовит бабушка — папе *не нужно*: needn't — одинаково для всех."
       },
       {
        "t": "needn't to",
        "why": "После needn't to не ставим: *needn't* cook."
       },
       {
        "t": "don't have to",
        "why": "Смысл верный, но Dad — он: было бы doesn't have to. А *needn't* одинаково для всех."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Не нужно или нельзя?",
   "say": "Какое слово подходит в пропуск: needn't или mustn't?",
   "hint": "needn't — делать не обязательно, но можно. mustn't — делать запрещено или опасно.",
   "items": [
    {
     "cols": [
      "needn't — не нужно",
      "mustn't — нельзя"
     ],
     "why": "needn't — нет необходимости; mustn't — запрет.",
     "cards": [
      {
       "t": "You ___ hurry. We've got lots of time.",
       "c": 0,
       "why": "Время есть — торопиться *не нужно*."
      },
      {
       "t": "You ___ take an umbrella. It's sunny.",
       "c": 0,
       "why": "Солнечно — зонт брать *не нужно*."
      },
      {
       "t": "We ___ cook. There's a pizza.",
       "c": 0,
       "why": "Есть пицца — готовить *не нужно*."
      },
      {
       "t": "You ___ run in the corridors. It's a rule.",
       "c": 1,
       "why": "Бегать в коридорах школы *нельзя* — это правило."
      },
      {
       "t": "You ___ feed the animals at the zoo.",
       "c": 1,
       "why": "Кормить животных в зоопарке *нельзя* — это правило."
      },
      {
       "t": "You ___ shout in the library.",
       "c": 1,
       "why": "Кричать в библиотеке *нельзя*."
      }
     ],
     "retry": {
      "cols": [
       "needn't — не нужно",
       "mustn't — нельзя"
      ],
      "why": "needn't — нет необходимости; mustn't — запрет.",
      "cards": [
       {
        "t": "You ___ buy bread. We've got a lot.",
        "c": 0,
        "why": "Хлеба много — покупать *не нужно*."
       },
       {
        "t": "You ___ wash the car. It's clean.",
        "c": 0,
        "why": "Машина чистая — мыть *не нужно*."
       },
       {
        "t": "We ___ take a taxi. The station is near.",
        "c": 0,
        "why": "Вокзал рядом — такси *не нужно*."
       },
       {
        "t": "You ___ cross the road at a red light.",
        "c": 1,
        "why": "Переходить на красный свет *нельзя*."
       },
       {
        "t": "You ___ use your phone in the exam.",
        "c": 1,
        "why": "Пользоваться телефоном на экзамене *нельзя*."
       },
       {
        "t": "You ___ swim in the river. It's dangerous.",
        "c": 1,
        "why": "Опасно — плавать *нельзя*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши needn't",
   "say": "Впиши одно слово: «не нужно».",
   "hint": "needn't одинаково для всех: I, you, he, she, we, they. Глагол после пропуска уже стоит — to не нужно.",
   "items": [
    {
     "q": "We ___ buy bread. There's a lot in the kitchen.",
     "answers": [
      "needn't",
      "need not"
     ],
     "why": "Хлеба много — покупать *не нужно*: We needn't buy.",
     "wrong": [
      {
       "a": [
        "needn't to"
       ],
       "why": "После needn't to не ставим: We *needn't* buy."
      },
      {
       "a": [
        "mustn't"
       ],
       "why": "mustn't — «нельзя». Хлеб покупать не запрещено, просто *не нужно*."
      }
     ],
     "other": "Как сказать «не нужно» одним словом?",
     "retry": {
      "q": "You ___ bring your camera. I've got mine.",
      "answers": [
       "needn't",
       "need not"
      ],
      "why": "У меня есть фотоаппарат — тебе брать *не нужно*: You needn't bring.",
      "wrong": [
       {
        "a": [
         "needn't to"
        ],
        "why": "После needn't to не ставим: You *needn't* bring."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "mustn't — «нельзя». Брать не запрещено, просто *не нужно*."
       }
      ],
      "other": "Как сказать «не нужно» одним словом?"
     }
    },
    {
     "q": "Ann ___ walk the dog today. Her dad walked it this morning.",
     "answers": [
      "needn't",
      "need not"
     ],
     "why": "Папа уже погулял с собакой — Анне *не нужно*: Ann needn't walk.",
     "wrong": [
      {
       "a": [
        "needs not",
        "needn'ts"
       ],
       "why": "needn't не меняется: Ann *needn't* walk."
      },
      {
       "a": [
        "mustn't"
       ],
       "why": "mustn't — «нельзя». Гулять не запрещено, просто *не нужно*."
      }
     ],
     "other": "needn't одинаково для всех — и для Ann.",
     "retry": {
      "q": "Ben ___ help me. I can do it myself.",
      "answers": [
       "needn't",
       "need not"
      ],
      "why": "Справлюсь сам — Бену помогать *не нужно*: Ben needn't help.",
      "wrong": [
       {
        "a": [
         "needs not",
         "needn'ts"
        ],
        "why": "needn't не меняется: Ben *needn't* help."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "mustn't — «нельзя». Помогать не запрещено, просто *не нужно*."
       }
      ],
      "other": "needn't одинаково для всех — и для Ben."
     }
    },
    {
     "q": "You ___ come to school tomorrow. It's a holiday.",
     "answers": [
      "needn't",
      "need not"
     ],
     "why": "Завтра праздник — приходить *не нужно*: needn't говорит и о будущем.",
     "wrong": [
      {
       "a": [
        "needn't to"
       ],
       "why": "После needn't to не ставим: You *needn't* come."
      },
      {
       "a": [
        "mustn't"
       ],
       "why": "mustn't — «нельзя». Приходить не запрещено, просто *не нужно*."
      }
     ],
     "other": "needn't работает и для «завтра».",
     "retry": {
      "q": "We ___ get up early tomorrow. It's Saturday.",
      "answers": [
       "needn't",
       "need not"
      ],
      "why": "Завтра суббота — рано вставать *не нужно*: needn't говорит и о будущем.",
      "wrong": [
       {
        "a": [
         "needn't to"
        ],
        "why": "После needn't to не ставим: We *needn't* get up."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "mustn't — «нельзя». Вставать не запрещено, просто *не нужно*."
       }
      ],
      "other": "needn't работает и для «завтра»."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собираемся на пикник",
   "hint": "Не нужно — needn't (без to, одинаково для всех). Нельзя — mustn't.",
   "items": [
    {
     "names": [
      "Emma",
      "Sam"
     ],
     "scene": "Эмма и Сэм собираются на пикник в парк.",
     "lines": [
      {
       "who": 0,
       "t": "Let's have a picnic in the park! What do we need?"
      },
      {
       "who": 1,
       "t": "Sandwiches and water. We ___ take a lot of food.",
       "opts": [
        {
         "t": "needn't",
         "ok": true,
         "why": "Много еды брать *не нужно*: needn't take."
        },
        {
         "t": "mustn't",
         "why": "mustn't — «нельзя». Брать еду не запрещено, просто много *не нужно*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And an umbrella?"
      },
      {
       "who": 1,
       "t": "No, you ___ take it. Look, it's sunny!",
       "opts": [
        {
         "t": "needn't",
         "ok": true,
         "why": "Солнечно — зонт *не нужен*: needn't take."
        },
        {
         "t": "needn't to",
         "why": "После needn't to не ставим: *needn't* take."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can we take the dog?"
      },
      {
       "who": 1,
       "t": "Yes, but he ___ swim in the lake. It's dangerous.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Опасно — это запрет: *mustn't* swim."
        },
        {
         "t": "needn't",
         "why": "needn't — «можно не плавать». Но озеро опасное — плавать *нельзя*: mustn't."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And Mum ___ drive us. The park is near.",
       "opts": [
        {
         "t": "needn't",
         "ok": true,
         "why": "Парк рядом — везти *не нужно*: Mum needn't drive."
        },
        {
         "t": "don't have to",
         "why": "Смысл верный, но Mum — она: было бы doesn't have to. *needn't* — одинаково для всех."
        }
       ]
      }
     ],
     "why": "needn't — «не нужно» (take, drive); mustn't — «нельзя» (swim в опасном озере).",
     "retry": {
      "names": [
       "Emma",
       "Sam"
      ],
      "scene": "Эмма и Сэм вечером собирают рюкзаки к завтрашней экскурсии.",
      "lines": [
       {
        "who": 0,
        "t": "Do we need our textbooks tomorrow?"
       },
       {
        "who": 1,
        "t": "No, we ___ take them. It's a trip to the museum.",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Едем в музей — учебники брать *не нужно*: needn't take."
         },
         {
          "t": "mustn't",
          "why": "mustn't — «нельзя». Учебники брать не запрещено, просто *не нужно*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And lunch?"
       },
       {
        "who": 1,
        "t": "You ___ bring lunch. There's a café there.",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Там есть кафе — брать обед *не нужно*: needn't bring."
         },
         {
          "t": "needn't to",
          "why": "После needn't to не ставим: *needn't* bring."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I take photos in the museum?"
       },
       {
        "who": 1,
        "t": "No, you ___ take photos there. It's a rule.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Это правило музея — фотографировать *нельзя*: mustn't."
         },
         {
          "t": "needn't",
          "why": "needn't — «можно не фотографировать». Но это правило — фотографировать *нельзя*: mustn't."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And Dad ___ get up early. The bus leaves at ten.",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Автобус в десять — папе рано вставать *не нужно*: Dad needn't get up."
         },
         {
          "t": "don't have to",
          "why": "Смысл верный, но Dad — он: было бы doesn't have to. *needn't* — одинаково для всех."
         }
        ]
       }
      ],
      "why": "needn't — «не нужно» (take, bring, get up); mustn't — «нельзя» (правило музея)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "После needn't — глагол без to и без -s. needn't значит «не нужно», а не «нельзя».",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "You needn't hurry.",
       "ok": true,
       "why": "Здесь всё верно: needn't + hurry.",
       "brief": "needn't + глагол."
      },
      {
       "s": "She needn't to cook dinner.",
       "ok": false,
       "why": "После needn't to не ставим: She needn't cook dinner.",
       "brief": "Без to."
      },
      {
       "s": "We needn't take our books tomorrow.",
       "ok": true,
       "why": "Здесь всё верно: needn't говорит и о будущем.",
       "brief": "needn't + take."
      },
      {
       "s": "He needn't goes to school today.",
       "ok": false,
       "why": "После needn't глагол не меняется: He needn't *go* to school today.",
       "brief": "Без -es: go."
      },
      {
       "s": "I needn't buy any milk. We've got a lot.",
       "ok": true,
       "why": "Здесь всё верно: needn't + buy.",
       "brief": "needn't + buy."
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
        "s": "You needn't worry.",
        "ok": true,
        "why": "Здесь всё верно: needn't + worry.",
        "brief": "needn't + глагол."
       },
       {
        "s": "Tom needn't to wait for us.",
        "ok": false,
        "why": "После needn't to не ставим: Tom needn't wait for us.",
        "brief": "Без to."
       },
       {
        "s": "They needn't come tomorrow.",
        "ok": true,
        "why": "Здесь всё верно: needn't говорит и о будущем.",
        "brief": "needn't + come."
       },
       {
        "s": "Mum needn't makes lunch today.",
        "ok": false,
        "why": "После needn't глагол не меняется: Mum needn't *make* lunch today.",
        "brief": "Без -s: make."
       },
       {
        "s": "We needn't take a taxi. The station is near.",
        "ok": true,
        "why": "Здесь всё верно: needn't + take.",
        "brief": "needn't + take."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение с needn't — смысл тот же.",
   "hint": "don't have to / doesn't have to → needn't. Глагол после needn't — без to и без -s.",
   "items": [
    {
     "src": "You don't have to wash the dishes.",
     "task": "Скажи то же самое с *needn't*.",
     "answers": [
      "You needn't wash the dishes.",
      "You need not wash the dishes."
     ],
     "why": "don't have to = *needn't*: You needn't wash the dishes.",
     "wrong": [
      {
       "a": [
        "You needn't to wash the dishes."
       ],
       "why": "После needn't to не ставим: You needn't *wash*."
      },
      {
       "a": [
        "You needn't have to wash the dishes."
       ],
       "why": "needn't заменяет всё don't have to: You needn't wash."
      }
     ],
     "other": "Образец: You needn't …",
     "retry": {
      "src": "We don't have to hurry.",
      "task": "Скажи то же самое с *needn't*.",
      "answers": [
       "We needn't hurry.",
       "We need not hurry."
      ],
      "why": "don't have to = *needn't*: We needn't hurry.",
      "wrong": [
       {
        "a": [
         "We needn't to hurry."
        ],
        "why": "После needn't to не ставим: We needn't *hurry*."
       },
       {
        "a": [
         "We needn't have to hurry."
        ],
        "why": "needn't заменяет всё don't have to: We needn't hurry."
       }
      ],
      "other": "Образец: We needn't …"
     }
    },
    {
     "src": "Tom doesn't have to take an umbrella.",
     "task": "Скажи то же самое с *needn't*.",
     "answers": [
      "Tom needn't take an umbrella.",
      "Tom need not take an umbrella."
     ],
     "why": "doesn't have to = *needn't*; глагол без -s: Tom needn't take an umbrella.",
     "wrong": [
      {
       "a": [
        "Tom needn't takes an umbrella."
       ],
       "why": "После needn't глагол не меняется: *take*."
      },
      {
       "a": [
        "Tom doesn't needn't take an umbrella."
       ],
       "why": "needn't уже значит «не нужно» — doesn't не нужно."
      },
      {
       "a": [
        "Tom needn't to take an umbrella."
       ],
       "why": "После needn't to не ставим."
      }
     ],
     "other": "Образец: Tom needn't …",
     "retry": {
      "src": "Kate doesn't have to get up early tomorrow.",
      "task": "Скажи то же самое с *needn't*.",
      "answers": [
       "Kate needn't get up early tomorrow.",
       "Kate need not get up early tomorrow."
      ],
      "why": "doesn't have to = *needn't*; глагол без -s: Kate needn't get up early tomorrow.",
      "wrong": [
       {
        "a": [
         "Kate needn't gets up early tomorrow."
        ],
        "why": "После needn't глагол не меняется: *get*."
       },
       {
        "a": [
         "Kate doesn't needn't get up early tomorrow."
        ],
        "why": "needn't уже значит «не нужно» — doesn't не нужно."
       },
       {
        "a": [
         "Kate needn't to get up early tomorrow."
        ],
        "why": "После needn't to не ставим."
       }
      ],
      "other": "Образец: Kate needn't …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После needn't — глагол без to и без -s, с любым словом впереди.",
   "items": [
    {
     "q": "Четыре предложения составлены правильно. Какое — с ошибкой?",
     "cards": [
      {
       "t": "You needn't worry.",
       "why": "Правильно: needn't + worry."
      },
      {
       "t": "She needn't hurry.",
       "why": "Правильно: needn't + hurry, без -s."
      },
      {
       "t": "We needn't go.",
       "why": "Правильно: needn't + go."
      },
      {
       "t": "They needn't wait.",
       "why": "Правильно: needn't + wait."
      },
      {
       "t": "He needn't to come.",
       "ok": true,
       "why": "После needn't to не ставим: He needn't come."
      }
     ],
     "why": "После needn't глагол стоит сразу, без to.",
     "retry": {
      "q": "Четыре предложения составлены правильно. Какое — с ошибкой?",
      "cards": [
       {
        "t": "I needn't cook.",
        "why": "Правильно: needn't + cook."
       },
       {
        "t": "Tom needn't buy milk.",
        "why": "Правильно: needn't + buy, без -s."
       },
       {
        "t": "You needn't come.",
        "why": "Правильно: needn't + come."
       },
       {
        "t": "We needn't wait.",
        "why": "Правильно: needn't + wait."
       },
       {
        "t": "Ann needn't helps me.",
        "ok": true,
        "why": "После needn't глагол не меняется: Ann needn't help me."
       }
      ],
      "why": "После needn't глагол не меняется — даже с Ann (she)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Кто + needn't + глагол (без to и без -s) + остальное.",
   "items": [
    {
     "ru": "Тебе не нужно волноваться из-за теста.",
     "words": [
      "you",
      "needn't",
      "worry",
      "about",
      "the",
      "test"
     ],
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После needn't to не ставим."
     },
     "answer": "You needn't worry about the test.",
     "why": "You *needn't* + worry.",
     "other": "Начни с You needn't …",
     "retry": {
      "ru": "Нам не нужно ждать автобус.",
      "words": [
       "we",
       "needn't",
       "wait",
       "for",
       "the",
       "bus"
      ],
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После needn't to не ставим."
      },
      "answer": "We needn't wait for the bus.",
      "why": "We *needn't* + wait.",
      "other": "Начни с We needn't …"
     }
    },
    {
     "ru": "Завтра Анне не нужно рано вставать.",
     "words": [
      "Ann",
      "needn't",
      "get",
      "up",
      "early",
      "tomorrow"
     ],
     "extra": [
      "gets"
     ],
     "extraWhy": {
      "gets": "После needn't глагол не меняется: *get*, без -s."
     },
     "answer": "Ann needn't get up early tomorrow.",
     "why": "Ann *needn't* + get up.",
     "other": "Начни с Ann needn't …",
     "alt": [
      "Tomorrow Ann needn't get up early."
     ],
     "retry": {
      "ru": "Сегодня Тому не нужно гулять с собакой.",
      "words": [
       "Tom",
       "needn't",
       "walk",
       "the",
       "dog",
       "today"
      ],
      "extra": [
       "walks"
      ],
      "extraWhy": {
       "walks": "После needn't глагол не меняется: *walk*, без -s."
      },
      "answer": "Tom needn't walk the dog today.",
      "why": "Tom *needn't* + walk.",
      "other": "Начни с Tom needn't …",
      "alt": [
       "Today Tom needn't walk the dog."
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После needn't глагол не меняется. И проверь смысл: «не нужно» — needn't, «нельзя» — mustn't.",
   "items": [
    {
     "s": "Ben needn't cleans his room today.",
     "bad": 2,
     "fix": [
      "clean"
     ],
     "why": "После needn't глагол не меняется: needn't *clean*.",
     "wrong": [
      {
       "a": [
        "to clean"
       ],
       "why": "После needn't to не ставим: needn't *clean*."
      }
     ],
     "retry": {
      "s": "Mum needn't buys any milk.",
      "bad": 2,
      "fix": [
       "buy"
      ],
      "why": "После needn't глагол не меняется: needn't *buy*.",
      "wrong": [
       {
        "a": [
         "to buy"
        ],
        "why": "После needn't to не ставим: needn't *buy*."
       }
      ]
     }
    },
    {
     "s": "You needn't run in the classroom! It's a school rule.",
     "bad": 1,
     "fix": [
      "mustn't",
      "must not"
     ],
     "why": "Это школьное правило, запрет — *mustn't*.",
     "wrong": [
      {
       "a": [
        "don't have to",
        "do not have to"
       ],
       "why": "don't have to = needn't, «не нужно». А здесь запрет — *mustn't*."
      }
     ],
     "retry": {
      "s": "You needn't feed the animals at the zoo! It's a rule.",
      "bad": 1,
      "fix": [
       "mustn't",
       "must not"
      ],
      "why": "Это правило зоопарка, запрет — *mustn't*.",
      "wrong": [
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "don't have to = needn't, «не нужно». А здесь запрет — *mustn't*."
       }
      ]
     }
    }
   ]
  }
 ]
};
