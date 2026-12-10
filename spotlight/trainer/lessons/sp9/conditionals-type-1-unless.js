/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditionals-type-1-unless",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals (Type 1)",
 "title": "Conditionals Type 1: unless = if not; запятая после if-части",
 "memo": {
  "rule": "{b:unless} = {b:if … not} — «если не…». После unless глагол *без not* и без will. А если часть с *if / unless* стоит *первой* — после неё ставим {o:запятую}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{b:if … not}",
     "If you {b:don't} hurry, you'll miss the bus.\nЕсли ты не поторопишься, ты опоздаешь на автобус."
    ],
    [
     "{b:unless}",
     "{b:Unless} you hurry, you'll miss the bus.\nТо же самое: «если не поторопишься»."
    ]
   ]
  },
  "tables": [
   {
    "title": "Где запятая",
    "head": [
     "Порядок",
     "Пример"
    ],
    "rows": [
     [
      "*if / unless*\nпервым",
      "If it rains{o:,} we'll stay in.\nЕсли пойдёт дождь, мы останемся дома.\nUnless it rains{o:,} we'll go out.\nЕсли не будет дождя, мы пойдём гулять."
     ],
     [
      "*if / unless*\nвторым",
      "We'll stay in if it rains.\nМы останемся дома, если пойдёт дождь.\n{r:без запятой}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Unless you don't hurry, you'll be late.",
    "good": "Unless you hurry, you'll be late.",
    "why": "unless уже значит «если не» — второе not не нужно."
   },
   {
    "bad": "Unless she will call, I'll go alone.",
    "good": "Unless she calls, I'll go alone.",
    "why": "После unless, как после if, will не ставят."
   },
   {
    "bad": "If it snows we'll build a snowman.",
    "good": "If it snows, we'll build a snowman.",
    "why": "Часть с if первая — нужна запятая."
   }
  ],
  "remember": "{b:unless} + глагол *без not*: Unless you hurry = If you don't hurry. Часть с if / unless впереди → {o:запятая}.",
  "note": "По-русски запятая есть всегда, а по-английски — только если if / unless впереди: «Мы останемся дома, если пойдёт дождь» = We'll stay in if it rains.",
  "examples": [
   {
    "en": "Unless you wear a life jacket, you won't get on the boat.",
    "ru": "Если ты не наденешь спасательный жилет, тебя не пустят в лодку."
   },
   {
    "en": "We'll go hiking unless it rains.",
    "ru": "Мы пойдём в поход, если не будет дождя."
   },
   {
    "en": "If the river gets higher, we'll move up the hill.",
    "ru": "Если вода в реке поднимется, мы перейдём выше на холм."
   },
   {
    "en": "You won't pass the test unless you practise.",
    "ru": "Ты не сдашь тест, если не будешь тренироваться."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "if или unless?",
   "hint": "unless = if not («если не»). Подставь «если» и «если не» по-русски — что логичнее?",
   "items": [
    {
     "q": "You won't get into the sports club ___ you're a member.",
     "opts": [
      {
       "t": "unless",
       "ok": true,
       "why": "«Тебя не пустят, *если ты не* член клуба» → *unless*."
      },
      {
       "t": "if",
       "why": "«Не пустят, *если* ты член клуба» — нелогично. Нужно «если не» → *unless*."
      },
      {
       "t": "if not",
       "why": "*if not* так не ставят. Можно *if you aren't a member* или *unless you're a member*."
      }
     ],
     "retry": {
      "q": "The dog won't bite you ___ you pull its tail.",
      "opts": [
       {
        "t": "unless",
        "ok": true,
        "why": "«Собака не укусит, *если не* тянуть её за хвост» → *unless*."
       },
       {
        "t": "if",
        "why": "«Не укусит, *если* тянуть за хвост» — нелогично. Нужно «если не» → *unless*."
       },
       {
        "t": "if not",
        "why": "*if not* так не ставят. Можно *if you don't pull* или *unless you pull*."
       }
      ]
     }
    },
    {
     "q": "___ you wear a helmet, you'll be safer on your bike.",
     "opts": [
      {
       "t": "If",
       "ok": true,
       "why": "«*Если* наденешь шлем, будешь в большей безопасности» → *If*."
      },
      {
       "t": "Unless",
       "why": "«*Если не* наденешь шлем, будешь в большей безопасности» — нелогично. Нужно *If*."
      }
     ],
     "retry": {
      "q": "___ you put on sun cream, you won't get sunburnt.",
      "opts": [
       {
        "t": "If",
        "ok": true,
        "why": "«*Если* намажешься кремом, не обгоришь» → *If*."
       },
       {
        "t": "Unless",
        "why": "«*Если не* намажешься, не обгоришь» — нелогично. Нужно *If*."
       }
      ]
     }
    },
    {
     "q": "Unless we ___ now, we'll miss the train.",
     "opts": [
      {
       "t": "leave",
       "ok": true,
       "why": "После *unless* — глагол без not: *Unless we leave* = «если не выйдем»."
      },
      {
       "t": "don't leave",
       "why": "unless уже значит «если не». С don't получится «если не не выйдем»: *Unless we leave*."
      },
      {
       "t": "will leave",
       "why": "После *unless*, как после if, will не ставят: *Unless we leave*."
      }
     ],
     "retry": {
      "q": "Unless Kate ___ the instructions, she'll get lost.",
      "opts": [
       {
        "t": "follows",
        "ok": true,
        "why": "После *unless* — глагол без not; Kate — она → *follows*."
       },
       {
        "t": "doesn't follow",
        "why": "unless уже значит «если не». Второе отрицание не нужно: *Unless Kate follows*."
       },
       {
        "t": "will follow",
        "why": "После *unless*, как после if, will не ставят: *Unless Kate follows*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "unless ↔ if … not",
   "say": "Перепиши, смысл не меняй. Сокращения ('ll, won't, doesn't) тоже засчитаем.",
   "hint": "If … don't / doesn't + V = Unless + V (без not).",
   "items": [
    {
     "src": "If you don't lock your bike, someone will steal it.",
     "task": "Перепиши с *unless*.",
     "answers": [
      "Unless you lock your bike, someone will steal it.",
      "Someone will steal your bike unless you lock it."
     ],
     "why": "*If you don't lock* = *Unless you lock* — глагол без not.",
     "wrong": [
      {
       "a": [
        "Unless you don't lock your bike, someone will steal it.",
        "Unless you do not lock your bike, someone will steal it."
       ],
       "why": "unless уже значит «если не» — don't убираем: *Unless you lock*."
      },
      {
       "a": [
        "Unless you will lock your bike, someone will steal it."
       ],
       "why": "После unless will не ставят: *Unless you lock*."
      },
      {
       "a": [
        "Unless you lock your bike, someone won't steal it.",
        "Unless you lock your bike, someone will not steal it."
       ],
       "why": "Вторая часть не меняется: *someone will steal it*."
      }
     ],
     "other": "Нужно: Unless you lock your bike, someone will steal it.",
     "retry": {
      "src": "If we don't take a torch, we won't see anything in the cave.",
      "task": "Перепиши с *unless*.",
      "answers": [
       "Unless we take a torch, we won't see anything in the cave.",
       "Unless we take a torch, we will not see anything in the cave.",
       "We won't see anything in the cave unless we take a torch.",
       "We will not see anything in the cave unless we take a torch."
      ],
      "why": "*If we don't take* = *Unless we take* — глагол без not.",
      "wrong": [
       {
        "a": [
         "Unless we don't take a torch, we won't see anything in the cave.",
         "Unless we don't take a torch, we will not see anything in the cave.",
         "Unless we do not take a torch, we won't see anything in the cave.",
         "Unless we do not take a torch, we will not see anything in the cave."
        ],
        "why": "unless уже значит «если не» — don't убираем: *Unless we take*."
       },
       {
        "a": [
         "Unless we will take a torch, we won't see anything in the cave.",
         "Unless we will take a torch, we will not see anything in the cave."
        ],
        "why": "После unless will не ставят: *Unless we take*."
       },
       {
        "a": [
         "Unless we take a torch, we will see anything in the cave.",
         "Unless we take a torch, we'll see anything in the cave."
        ],
        "why": "Вторая часть не меняется: *we won't see anything*."
       }
      ],
      "other": "Нужно: Unless we take a torch, we won't see anything in the cave."
     }
    },
    {
     "src": "Unless Max hurries, he'll miss the bus.",
     "task": "Перепиши с *if … not*.",
     "answers": [
      "If Max doesn't hurry, he'll miss the bus.",
      "If Max doesn't hurry, he will miss the bus.",
      "If Max does not hurry, he'll miss the bus.",
      "If Max does not hurry, he will miss the bus.",
      "Max will miss the bus if he doesn't hurry.",
      "Max will miss the bus if he does not hurry."
     ],
     "why": "*Unless Max hurries* = *If Max doesn't hurry*.",
     "wrong": [
      {
       "a": [
        "If Max hurries, he'll miss the bus.",
        "If Max hurries, he will miss the bus."
       ],
       "why": "Без not смысл стал другим: «если поторопится — опоздает». Нужно *If Max doesn't hurry*."
      },
      {
       "a": [
        "If Max won't hurry, he'll miss the bus.",
        "If Max won't hurry, he will miss the bus.",
        "If Max will not hurry, he'll miss the bus.",
        "If Max will not hurry, he will miss the bus."
       ],
       "why": "После if won't не ставят: *If Max doesn't hurry*."
      },
      {
       "a": [
        "If Max don't hurry, he'll miss the bus.",
        "If Max don't hurry, he will miss the bus.",
        "If Max do not hurry, he'll miss the bus.",
        "If Max do not hurry, he will miss the bus.",
        "If Max doesn't hurries, he'll miss the bus.",
        "If Max doesn't hurries, he will miss the bus.",
        "If Max does not hurries, he'll miss the bus.",
        "If Max does not hurries, he will miss the bus."
       ],
       "why": "Max — он: *doesn't hurry* (после doesn't — без -s)."
      }
     ],
     "other": "Нужно: If Max doesn't hurry, he'll miss the bus.",
     "retry": {
      "src": "Unless you switch off the cooker, the food will burn.",
      "task": "Перепиши с *if … not*.",
      "answers": [
       "If you don't switch off the cooker, the food will burn.",
       "If you do not switch off the cooker, the food will burn.",
       "If you don't switch the cooker off, the food will burn.",
       "If you do not switch the cooker off, the food will burn.",
       "The food will burn if you don't switch off the cooker.",
       "The food will burn if you do not switch off the cooker."
      ],
      "why": "*Unless you switch off* = *If you don't switch off*.",
      "wrong": [
       {
        "a": [
         "If you switch off the cooker, the food will burn."
        ],
        "why": "Без not смысл стал другим: «если выключишь — сгорит». Нужно *If you don't switch off*."
       },
       {
        "a": [
         "If you won't switch off the cooker, the food will burn.",
         "If you will not switch off the cooker, the food will burn."
        ],
        "why": "После if won't не ставят: *If you don't switch off*."
       },
       {
        "a": [
         "If you doesn't switch off the cooker, the food will burn.",
         "If you does not switch off the cooker, the food will burn."
        ],
        "why": "you → *don't*."
       }
      ],
      "other": "Нужно: If you don't switch off the cooker, the food will burn."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где нужна запятая?",
   "hint": "Запятая нужна, только если часть с if / unless стоит первой — после этой части, перед второй.",
   "items": [
    {
     "text": "If the fire alarm goes off we'll leave the building at once. We'll meet in the playground if the alarm rings. Unless the teacher tells us we won't go back inside. Nobody will panic if we stay calm.",
     "ok": [
      5,
      25
     ],
     "notes": {
      "16": "Здесь часть с if стоит второй — запятая не нужна.",
      "33": "Здесь часть с if стоит второй — запятая не нужна."
     },
     "task": "Запятые потерялись. Нажми на слова, *после* которых нужна запятая.",
     "why": "Запятая — после части с if / unless, когда она впереди: …goes off, we'll leave… / …tells us, we won't go…",
     "retry": {
      "text": "Unless it stops raining we'll stay in the tent. If the river gets higher we'll move up the hill. We'll be fine if we listen to the guide. Nobody will get lost unless they leave the group.",
      "ok": [
       3,
       13
      ],
      "notes": {
       "21": "Здесь часть с if стоит второй — запятая не нужна.",
       "31": "Здесь часть с unless стоит второй — запятая не нужна."
      },
      "task": "Запятые потерялись. Нажми на слова, *после* которых нужна запятая.",
      "why": "Запятая — после части с if / unless, когда она впереди: …stops raining, we'll stay… / …gets higher, we'll move…"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Запятая: да или нет?",
   "say": "В предложениях пропали запятые. Разложи: где она нужна, а где нет.",
   "hint": "Смотри, с чего начинается предложение: с if / unless — запятая нужна.",
   "items": [
    {
     "cols": [
      "Нужна запятая",
      "Запятая не нужна"
     ],
     "why": "Запятая ставится, только если часть с if / unless идёт первой.",
     "cards": [
      {
       "t": "If it snows we'll build a snowman.",
       "c": 0,
       "why": "Начинается с *If* → запятая: If it snows, we'll…"
      },
      {
       "t": "We'll build a snowman if it snows.",
       "c": 1,
       "why": "*if* во второй части → без запятой."
      },
      {
       "t": "Unless you study you won't pass.",
       "c": 0,
       "why": "Начинается с *Unless* → запятая: Unless you study, you won't…"
      },
      {
       "t": "You won't pass unless you study.",
       "c": 1,
       "why": "*unless* во второй части → без запятой."
      },
      {
       "t": "If Mum agrees I'll go camping.",
       "c": 0,
       "why": "Начинается с *If* → запятая: If Mum agrees, I'll…"
      },
      {
       "t": "I'll go camping if Mum agrees.",
       "c": 1,
       "why": "*if* во второй части → без запятой."
      }
     ],
     "retry": {
      "cols": [
       "Нужна запятая",
       "Запятая не нужна"
      ],
      "why": "Запятая ставится, только если часть с if / unless идёт первой.",
      "cards": [
       {
        "t": "If the sea is calm we'll go sailing.",
        "c": 0,
        "why": "Начинается с *If* → запятая: If the sea is calm, we'll…"
       },
       {
        "t": "We'll go sailing if the sea is calm.",
        "c": 1,
        "why": "*if* во второй части → без запятой."
       },
       {
        "t": "Unless Tom calls we'll start without him.",
        "c": 0,
        "why": "Начинается с *Unless* → запятая: Unless Tom calls, we'll…"
       },
       {
        "t": "We'll start without Tom unless he calls.",
        "c": 1,
        "why": "*unless* во второй части → без запятой."
       },
       {
        "t": "If you feel ill the nurse will help you.",
        "c": 0,
        "why": "Начинается с *If* → запятая: If you feel ill, the nurse…"
       },
       {
        "t": "The nurse will help you if you feel ill.",
        "c": 1,
        "why": "*if* во второй части → без запятой."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения ('ll, won't) тоже засчитаем.",
   "hint": "После unless — Present Simple без not и без will (he/she/it — с -s). В другой части — will / won't + V.",
   "items": [
    {
     "q": "Unless you ___ (wear) a life jacket, the instructor won't let you on the boat.",
     "answers": [
      "wear"
     ],
     "why": "После *unless* — глагол без not: *Unless you wear* = «если не наденешь».",
     "wrong": [
      {
       "a": [
        "don't wear",
        "do not wear"
       ],
       "why": "unless уже значит «если не». Второе отрицание не нужно: *wear*."
      },
      {
       "a": [
        "will wear"
       ],
       "why": "После unless will не ставят: *wear*."
      },
      {
       "a": [
        "wears",
        "wore"
       ],
       "why": "you, настоящее время: *wear*."
      }
     ],
     "other": "После unless — Present Simple без not.",
     "retry": {
      "q": "Unless you ___ (listen) carefully, you won't understand the safety rules.",
      "answers": [
       "listen"
      ],
      "why": "После *unless* — глагол без not: *Unless you listen* = «если не будешь слушать».",
      "wrong": [
       {
        "a": [
         "don't listen",
         "do not listen"
        ],
        "why": "unless уже значит «если не». Второе отрицание не нужно: *listen*."
       },
       {
        "a": [
         "will listen"
        ],
        "why": "После unless will не ставят: *listen*."
       },
       {
        "a": [
         "listens",
         "listened"
        ],
        "why": "you, настоящее время: *listen*."
       }
      ],
      "other": "После unless — Present Simple без not."
     }
    },
    {
     "q": "We'll go to the beach unless it ___ (rain).",
     "answers": [
      "rains"
     ],
     "why": "После *unless* — Present Simple; it → *rains*: «если не пойдёт дождь».",
     "wrong": [
      {
       "a": [
        "doesn't rain",
        "does not rain"
       ],
       "why": "unless уже значит «если не»: *unless it rains*."
      },
      {
       "a": [
        "will rain"
       ],
       "why": "После unless will не ставят: *rains*."
      },
      {
       "a": [
        "rain",
        "rained"
       ],
       "why": "it, настоящее время — с -s: *rains*."
      }
     ],
     "other": "После unless — Present Simple без not.",
     "retry": {
      "q": "I won't go to the party unless Anna ___ (come) too.",
      "answers": [
       "comes"
      ],
      "why": "После *unless* — Present Simple; Anna — она → *comes*: «если Анна не пойдёт».",
      "wrong": [
       {
        "a": [
         "doesn't come",
         "does not come"
        ],
        "why": "unless уже значит «если не»: *unless Anna comes*."
       },
       {
        "a": [
         "will come"
        ],
        "why": "После unless will не ставят: *comes*."
       },
       {
        "a": [
         "come",
         "came"
        ],
        "why": "Anna — она, настоящее время — с -s: *comes*."
       }
      ],
      "other": "После unless — Present Simple без not."
     }
    },
    {
     "q": "Unless you hurry, you ___ (miss) the bus.",
     "answers": [
      "will miss",
      "'ll miss"
     ],
     "why": "Вторая часть — *will* + V: «если не поторопишься, *опоздаешь*».",
     "wrong": [
      {
       "a": [
        "won't miss",
        "will not miss"
       ],
       "why": "Логика: «если не поторопишься — опоздаешь». Отрицание здесь не нужно: *will miss*."
      },
      {
       "a": [
        "miss",
        "misses",
        "missed"
       ],
       "why": "В этой части нужно *will*: *will miss*."
      }
     ],
     "other": "Вторая часть — will + V.",
     "retry": {
      "q": "Unless Dad finds his keys, we ___ (not/get) into the house.",
      "answers": [
       "won't get",
       "will not get"
      ],
      "why": "Вторая часть — *won't* + V: «если папа не найдёт ключи, мы не попадём в дом».",
      "wrong": [
       {
        "a": [
         "don't get",
         "do not get",
         "doesn't get",
         "does not get"
        ],
        "why": "В этой части нужно will: *won't get*."
       },
       {
        "a": [
         "will get"
        ],
        "why": "В скобках *not* — нужно *won't get*."
       },
       {
        "a": [
         "won't got",
         "won't gets"
        ],
        "why": "После won't — начальная форма: *won't get*."
       }
      ],
      "other": "Вторая часть — won't + V."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Смотри и на слова, и на запятую.",
   "hint": "После unless — без not и без will. Часть с if / unless впереди — нужна запятая.",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "rows": [
      {
       "s": "Unless you hurry, you'll miss the bus.",
       "ok": true,
       "why": "После unless — без not, запятая на месте. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Unless you don't hurry, you'll miss the bus.",
       "ok": false,
       "why": "unless уже значит «если не» — don't лишнее: *Unless you hurry*.",
       "brief": "don't лишнее."
      },
      {
       "s": "If it rains we'll stay at home.",
       "ok": false,
       "why": "Часть с if впереди — нужна запятая: *If it rains, we'll…*",
       "brief": "Нужна запятая."
      },
      {
       "s": "We'll stay at home if it rains.",
       "ok": true,
       "why": "if во второй части — запятая не нужна. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Unless she will call, I'll go alone.",
       "ok": false,
       "why": "После unless will не ставят: *Unless she calls*.",
       "brief": "will лишнее."
      }
     ],
     "why": "unless = if not; после него — без not и без will. Часть с if / unless впереди — запятая.",
     "retry": {
      "q": "Правильно ли написано предложение?",
      "rows": [
       {
        "s": "Unless we take a map, we'll get lost.",
        "ok": true,
        "why": "После unless — без not, запятая на месте. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "We'll get lost unless we take a map.",
        "ok": true,
        "why": "unless во второй части — запятая не нужна. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Unless you don't wear a helmet, you'll get hurt.",
        "ok": false,
        "why": "unless уже значит «если не» — don't лишнее: *Unless you wear*.",
        "brief": "don't лишнее."
       },
       {
        "s": "If you touch the wire you'll get a shock.",
        "ok": false,
        "why": "Часть с if впереди — нужна запятая: *If you touch the wire, you'll…*",
        "brief": "Нужна запятая."
       },
       {
        "s": "Unless it stops snowing, we won't go skiing.",
        "ok": true,
        "why": "После unless — без not, запятая на месте. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "unless = if not; после него — без not и без will. Часть с if / unless впереди — запятая."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится. Запятую поставим сами.",
   "hint": "unless + глагол без not и без will; во второй части — will / won't.",
   "items": [
    {
     "ru": "Если ты не наденешь куртку, ты замёрзнешь.",
     "words": [
      "unless",
      "you",
      "wear",
      "a",
      "jacket",
      "you'll",
      "be",
      "cold"
     ],
     "extra": [
      "don't"
     ],
     "answer": "Unless you wear a jacket, you'll be cold.",
     "alt": [
      "You'll be cold unless you wear a jacket."
     ],
     "why": "*Unless you wear* = «если не наденешь» — без don't.",
     "extraWhy": {
      "don't": "unless уже значит «если не», don't не нужно: *Unless you wear*."
     },
     "other": "Схема: Unless + кто + глагол, кто + will + V.",
     "retry": {
      "ru": "Если не пойдёт дождь, мы пойдём в поход.",
      "words": [
       "unless",
       "it",
       "rains",
       "we'll",
       "go",
       "hiking"
      ],
      "extra": [
       "doesn't"
      ],
      "answer": "Unless it rains, we'll go hiking.",
      "alt": [
       "We'll go hiking unless it rains."
      ],
      "why": "*Unless it rains* = «если не пойдёт дождь» — без doesn't.",
      "extraWhy": {
       "doesn't": "unless уже значит «если не», doesn't не нужно: *Unless it rains*."
      },
      "other": "Схема: Unless + кто + глагол, кто + will + V."
     }
    },
    {
     "ru": "Тебя не пустят в самолёт, если у тебя не будет билета.",
     "words": [
      "they",
      "won't",
      "let",
      "you",
      "on",
      "the",
      "plane",
      "unless",
      "you",
      "have",
      "a",
      "ticket"
     ],
     "extra": [
      "will"
     ],
     "answer": "They won't let you on the plane unless you have a ticket.",
     "alt": [
      "Unless you have a ticket, they won't let you on the plane."
     ],
     "why": "*unless you have* — Present Simple, хотя по-русски «не будет».",
     "extraWhy": {
      "will": "После unless will не ставят: *unless you have a ticket*."
     },
     "other": "Схема: кто + won't + V + unless + кто + глагол.",
     "retry": {
      "ru": "Ты не сдашь экзамен, если не будешь заниматься.",
      "words": [
       "you",
       "won't",
       "pass",
       "the",
       "exam",
       "unless",
       "you",
       "study"
      ],
      "extra": [
       "don't"
      ],
      "answer": "You won't pass the exam unless you study.",
      "alt": [
       "Unless you study, you won't pass the exam."
      ],
      "why": "*unless you study* = «если не будешь заниматься» — без don't.",
      "extraWhy": {
       "don't": "unless уже значит «если не», don't не нужно: *unless you study*."
      },
      "other": "Схема: кто + won't + V + unless + кто + глагол."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Правила на реке",
   "hint": "unless = if not. После unless — глагол без not и без will.",
   "items": [
    {
     "names": [
      "Mr Hill",
      "Mia"
     ],
     "scene": "Мия собирается в поход на байдарках. Инструктор, мистер Хилл, объясняет правила.",
     "lines": [
      {
       "who": 0,
       "t": "Mia, you can't go on the river ___ you wear a life jacket.",
       "opts": [
        {
         "t": "unless",
         "ok": true,
         "why": "«Нельзя на реку, *если не* наденешь жилет» → *unless*."
        },
        {
         "t": "if",
         "why": "«Нельзя, *если* наденешь жилет» — нелогично. Нужно *unless*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. And what about the weather?"
      },
      {
       "who": 0,
       "t": "We'll stay on the river unless the weather ___ really bad.",
       "opts": [
        {
         "t": "gets",
         "ok": true,
         "why": "После *unless* — Present Simple без not: *unless the weather gets*."
        },
        {
         "t": "doesn't get",
         "why": "unless уже значит «если не» — doesn't лишнее: *gets*."
        },
        {
         "t": "will get",
         "why": "После unless will не ставят: *gets*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Can I go in a canoe alone?"
      },
      {
       "who": 0,
       "t": "No. Unless you ___ with a partner, you won't be safe.",
       "opts": [
        {
         "t": "go",
         "ok": true,
         "why": "После *unless* — глагол без not: *Unless you go*."
        },
        {
         "t": "don't go",
         "why": "unless уже значит «если не» — don't лишнее: *go*."
        },
        {
         "t": "will go",
         "why": "После unless will не ставят: *go*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Got it. I hope I remember all the rules!"
      },
      {
       "who": 0,
       "t": "Don't worry. I'll repeat them ___ you remember them.",
       "opts": [
        {
         "t": "unless",
         "ok": true,
         "why": "«Повторю, *если не* запомнишь» → *unless*."
        },
        {
         "t": "if",
         "why": "«Повторю, *если* запомнишь» — нелогично. Нужно *unless*."
        }
       ]
      }
     ],
     "why": "unless = «если не»: после него глагол без not и без will (gets, go).",
     "retry": {
      "names": [
       "Grandma",
       "Tom"
      ],
      "scene": "Том собирается на велосипеде в соседнюю деревню. Бабушка волнуется.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, you won't go anywhere ___ you wear your helmet.",
        "opts": [
         {
          "t": "unless",
          "ok": true,
          "why": "«Никуда не поедешь, *если не* наденешь шлем» → *unless*."
         },
         {
          "t": "if",
          "why": "«Не поедешь, *если* наденешь шлем» — нелогично. Нужно *unless*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Grandma. Look, I've got it on."
       },
       {
        "who": 0,
        "t": "And unless you ___ before dark, I'll call your dad.",
        "opts": [
         {
          "t": "come back",
          "ok": true,
          "why": "После *unless* — глагол без not: *unless you come back*."
         },
         {
          "t": "don't come back",
          "why": "unless уже значит «если не» — don't лишнее: *come back*."
         },
         {
          "t": "will come back",
          "why": "После unless will не ставят: *come back*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry. I'll be home by six unless my bike ___ down.",
        "opts": [
         {
          "t": "breaks",
          "ok": true,
          "why": "После *unless* — Present Simple; my bike — оно → *breaks*."
         },
         {
          "t": "doesn't break",
          "why": "unless уже значит «если не» — doesn't лишнее: *breaks*."
         },
         {
          "t": "will break",
          "why": "После unless will не ставят: *breaks*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Take some money. ___ you have money, you can take a bus home.",
        "opts": [
         {
          "t": "If",
          "ok": true,
          "why": "«*Если* есть деньги, сможешь сесть на автобус» → *If*."
         },
         {
          "t": "Unless",
          "why": "«*Если нет* денег, сможешь сесть на автобус» — нелогично. Нужно *If*."
         }
        ]
       }
      ],
      "why": "unless = «если не»: после него глагол без not и без will (come back, breaks)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильный вариант (можно два слова).",
   "hint": "Проверь смысл (if или unless?), окончание -s после unless и will во второй части.",
   "items": [
    {
     "s": "If you study, you won't pass the test.",
     "bad": 0,
     "fix": [
      "Unless"
     ],
     "why": "«Не сдашь, *если не* будешь заниматься» → *Unless*.",
     "wrong": [
      {
       "a": [
        "When",
        "As"
       ],
       "why": "Нужно «если не» → *Unless*."
      }
     ],
     "retry": {
      "s": "We'll go to the beach if it rains.",
      "bad": 5,
      "fix": [
       "unless"
      ],
      "why": "«Пойдём на пляж, *если не* будет дождя» → *unless*.",
      "wrong": [
       {
        "a": [
         "when"
        ],
        "why": "Нужно «если не» → *unless*."
       }
      ]
     }
    },
    {
     "s": "Unless Ben hurry, he'll be late for the match.",
     "bad": 2,
     "fix": [
      "hurries"
     ],
     "why": "После *unless* — Present Simple; Ben — он → *hurries* (y → ies).",
     "wrong": [
      {
       "a": [
        "hurrys",
        "will hurry"
       ],
       "why": "Нужно *hurries*: Present Simple, y → ies, без will."
      }
     ],
     "retry": {
      "s": "Unless the bus come soon, we'll walk home.",
      "bad": 3,
      "fix": [
       "comes"
      ],
      "why": "После *unless* — Present Simple; the bus — он → *comes*.",
      "wrong": [
       {
        "a": [
         "will come",
         "came"
        ],
        "why": "Нужно настоящее время без will: *comes*."
       }
      ]
     }
    },
    {
     "s": "Unless you're careful, you cut yourself with that knife.",
     "bad": 4,
     "fix": [
      "will cut",
      "'ll cut"
     ],
     "why": "Вторая часть — *will* + V: «если не будешь осторожен, порежешься».",
     "wrong": [
      {
       "a": [
        "won't cut"
       ],
       "why": "Логика: «если не будешь осторожен — *порежешься*». Нужно *will cut*."
      }
     ],
     "retry": {
      "s": "Unless we leave now, we miss the start of the film.",
      "bad": 5,
      "fix": [
       "will miss",
       "'ll miss"
      ],
      "why": "Вторая часть — *will* + V: «если не выйдем сейчас, пропустим начало».",
      "wrong": [
       {
        "a": [
         "won't miss"
        ],
        "why": "Логика: «если не выйдем — *пропустим*». Нужно *will miss*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Подбери логичный конец. unless = «если не».",
   "hint": "Переведи unless как «если не…» и проверь, что получилось логично.",
   "items": [
    {
     "pairs": [
      {
       "l": "Unless you water the plants,",
       "r": "they'll die.",
       "why": "Если не поливать цветы, они погибнут."
      },
      {
       "l": "Unless you hurry,",
       "r": "you'll miss the train.",
       "why": "Если не поторопишься, опоздаешь на поезд."
      },
      {
       "l": "You won't get into the cinema",
       "r": "unless you have a ticket.",
       "why": "Не пустят в кино, если нет билета."
      },
      {
       "l": "We won't go hiking",
       "r": "unless the weather gets better.",
       "why": "Не пойдём в поход, если погода не станет лучше."
      },
      {
       "l": "Unless you lock the door,",
       "r": "someone will get in.",
       "why": "Если не запрёшь дверь, кто-нибудь войдёт."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Unless you take a map,",
        "r": "you'll get lost.",
        "why": "Если не возьмёшь карту, заблудишься."
       },
       {
        "l": "Unless you wear sun cream,",
        "r": "you'll get sunburnt.",
        "why": "Если не намажешься кремом, обгоришь."
       },
       {
        "l": "The baby won't sleep",
        "r": "unless you sing to her.",
        "why": "Малышка не уснёт, если ей не спеть."
       },
       {
        "l": "I won't lend you my bike",
        "r": "unless you promise to be careful.",
        "why": "Не дам велосипед, если не пообещаешь быть осторожным."
       },
       {
        "l": "Unless we call the fire brigade,",
        "r": "the whole house will burn down.",
        "why": "Если не вызовем пожарных, сгорит весь дом."
       }
      ]
     }
    }
   ]
  }
 ]
};
