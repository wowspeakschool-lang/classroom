/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-a-few-a-little",
 "grade": 5,
 "group": "10+",
 "module": "Module 8 · Special days",
 "topic": "a few/a little",
 "title": "a few / a little, few / little: немного и мало",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "*a few / a little* — «несколько, немного»: есть, и этого хватает. *few / little* без a — «мало», почти нет. *few* — с мн. ч., *little* — с неисчисляемыми.",
  "table": {
   "head": [
    "",
    "Мн. ч. (eggs)",
    "Неисчисляемое (milk)"
   ],
   "rows": [
    [
     "{g:Немного}\nесть",
     "There are {g:a few} eggs.\nЕсть несколько яиц.",
     "Put {g:a little} sugar.\nПоложи немного сахара."
    ],
    [
     "{r:Мало}\nпочти нет",
     "We have got {r:few} tomatoes.\nУ нас мало помидоров.",
     "There is {r:little} milk.\nМолока мало."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "a few milk",
    "good": "a little milk",
    "why": "*milk* — неисчисляемое: *a little*."
   },
   {
    "bad": "a little eggs",
    "good": "a few eggs",
    "why": "*eggs* — мн. ч.: *a few*."
   },
   {
    "bad": "Don't worry, we've got few eggs.",
    "good": "Don't worry, we've got a few eggs.",
    "why": "Яйца есть, хватит — *a few*. Без a — «мало»."
   }
  ],
  "remember": "Есть {g:a} — есть немного: *a few, a little*. Нет a — мало: *few, little*.",
  "note": "После *few / little* часто говорят, что нужно ещё: There is little milk. We need more.",
  "examples": [
   {
    "en": "There are a few eggs in the fridge.",
    "ru": "В холодильнике несколько яиц."
   },
   {
    "en": "Put a little sugar into your coffee.",
    "ru": "Положи в кофе немного сахара."
   },
   {
    "en": "We have got few tomatoes.",
    "ru": "У нас мало помидоров."
   },
   {
    "en": "There is little milk. We need more.",
    "ru": "Молока мало. Нужно ещё."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Немного или мало?",
   "say": "Разложи предложения по смыслу.",
   "hint": "Ищи *a*: *a few / a little* — немного есть. Без a (*few / little*) — мало. Подсказкой бывает и конец фразы: We need more — значит, мало.",
   "items": [
    {
     "cols": [
      "Немного есть (хватает)",
      "Мало (почти нет)"
     ],
     "why": "*a few / a little* — есть немного, хватает. *few / little* без a — мало, не хватает.",
     "cards": [
      {
       "t": "We've got a few eggs — let's make pancakes!",
       "c": 0,
       "why": "*a few eggs* — яйца есть, на блины хватит."
      },
      {
       "t": "There's a little juice in the bottle for you.",
       "c": 0,
       "why": "*a little juice* — сок есть, немного."
      },
      {
       "t": "Ben has got a few friends at his new school.",
       "c": 0,
       "why": "*a few friends* — несколько друзей есть."
      },
      {
       "t": "There is little milk. We need more.",
       "c": 1,
       "why": "*little milk* — молока мало, нужно ещё."
      },
      {
       "t": "We have got few tomatoes for the salad.",
       "c": 1,
       "why": "*few tomatoes* — помидоров мало, почти нет."
      },
      {
       "t": "There are few biscuits in the tin. Let's buy some!",
       "c": 1,
       "why": "*few biscuits* — печенья мало, надо купить."
      }
     ],
     "retry": {
      "cols": [
       "Немного есть (хватает)",
       "Мало (почти нет)"
      ],
      "why": "*a few / a little* — есть немного, хватает. *few / little* без a — мало, не хватает.",
      "cards": [
       {
        "t": "Put a little sugar in your tea.",
        "c": 0,
        "why": "*a little sugar* — немного сахара."
       },
       {
        "t": "I've got a few apples. Do you want one?",
        "c": 0,
        "why": "*a few apples* — несколько яблок есть, можно поделиться."
       },
       {
        "t": "There's a little cheese for the sandwiches.",
        "c": 0,
        "why": "*a little cheese* — сыр есть, немного."
       },
       {
        "t": "There is little flour. We can't make a cake.",
        "c": 1,
        "why": "*little flour* — муки мало, на торт не хватит."
       },
       {
        "t": "There are few candles on the cake — only two!",
        "c": 1,
        "why": "*few candles* — свечей мало, всего две."
       },
       {
        "t": "We've got little butter. Can you buy some?",
        "c": 1,
        "why": "*little butter* — масла мало, надо купить."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. Хватает — с a, не хватает — без a.",
   "items": [
    {
     "q": "There are ___ eggs in the fridge.",
     "opts": [
      {
       "t": "a few",
       "ok": true,
       "why": "*eggs* — мн. ч., можно посчитать: *a few*."
      },
      {
       "t": "a little",
       "why": "*a little* — для неисчисляемых. Яйца можно посчитать — *a few*."
      }
     ],
     "retry": {
      "q": "I've got ___ sandwiches in my bag.",
      "opts": [
       {
        "t": "a few",
        "ok": true,
        "why": "*sandwiches* — мн. ч., можно посчитать: *a few*."
       },
       {
        "t": "a little",
        "why": "*a little* — для неисчисляемых. Бутерброды можно посчитать — *a few*."
       }
      ]
     }
    },
    {
     "q": "Put ___ sugar into your coffee.",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "*sugar* — неисчисляемое: *a little*."
      },
      {
       "t": "a few",
       "why": "*a few* — для мн. ч. Сахар не считают штуками — *a little*."
      }
     ],
     "retry": {
      "q": "Can I have ___ water, please?",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "*water* — неисчисляемое: *a little*."
       },
       {
        "t": "a few",
        "why": "*a few* — для мн. ч. Воду не считают штуками — *a little*."
       }
      ]
     }
    },
    {
     "q": "There is ___ milk. We need more.",
     "opts": [
      {
       "t": "little",
       "ok": true,
       "why": "*We need more* — молока не хватает, значит «мало»: *little* без a."
      },
      {
       "t": "a little",
       "why": "*a little* — «немного, хватит». Но нужно ещё — значит, молока мало: *little*."
      }
     ],
     "retry": {
      "q": "We have got ___ tomatoes. Let's buy some more.",
      "opts": [
       {
        "t": "few",
        "ok": true,
        "why": "Нужно купить ещё — помидоров мало: *few* без a."
       },
       {
        "t": "a few",
        "why": "*a few* — «несколько, хватит». Но нужно купить ещё — значит, мало: *few*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "hint": "*a few* — «несколько», *a little* — «немного». Без a (*few, little*) — «мало».",
   "items": [
    {
     "pairs": [
      {
       "l": "There are a few eggs.",
       "r": "Есть несколько яиц.",
       "why": "*a few* — «несколько»: яйца есть."
      },
      {
       "l": "There are few eggs.",
       "r": "Яиц мало.",
       "why": "*few* без a — «мало»."
      },
      {
       "l": "There is a little milk.",
       "r": "Есть немного молока.",
       "why": "*a little* — «немного»: молоко есть."
      },
      {
       "l": "There is little milk.",
       "r": "Молока мало.",
       "why": "*little* без a — «мало»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We've got a few apples.",
        "r": "У нас есть несколько яблок.",
        "why": "*a few* — «несколько»: яблоки есть."
       },
       {
        "l": "We've got few apples.",
        "r": "У нас мало яблок.",
        "why": "*few* без a — «мало»."
       },
       {
        "l": "We've got a little juice.",
        "r": "У нас есть немного сока.",
        "why": "*a little* — «немного»: сок есть."
       },
       {
        "l": "We've got little juice.",
        "r": "У нас мало сока.",
        "why": "*little* без a — «мало»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Фруктовый салат",
   "say": "Выбери подходящее слово в каждой реплике.",
   "hint": "Можно посчитать — *a few / few*, нельзя — *a little / little*. Хватает — с a, не хватает — без a.",
   "items": [
    {
     "names": [
      "Ben",
      "Kate"
     ],
     "scene": "Бен и Кейт делают фруктовый салат.",
     "lines": [
      {
       "who": 0,
       "t": "Let's make a fruit salad! Have we got any apples?"
      },
      {
       "who": 1,
       "t": "Yes, there are ___ apples — three or four.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Яблоки можно посчитать, и их хватает: *a few*."
        },
        {
         "t": "a little",
         "why": "*a little* — для неисчисляемых. Яблоки можно посчитать — *a few*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And bananas?"
      },
      {
       "who": 1,
       "t": "Hmm, there are ___ bananas — only two! We need more.",
       "opts": [
        {
         "t": "few",
         "ok": true,
         "why": "Бананов всего два, нужно ещё — бананов мало: *few*."
        },
        {
         "t": "a few",
         "why": "*a few* — «несколько, хватит». А бананов всего два и нужно ещё — мало: *few*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's put ___ honey on top.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "*honey* — неисчисляемое, немного: *a little*."
        },
        {
         "t": "a few",
         "why": "*a few* — для мн. ч. Мёд не считают штуками — *a little*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK! And ___ orange juice too.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "*orange juice* — неисчисляемое, немного: *a little*."
        },
        {
         "t": "a few",
         "why": "*a few* — для мн. ч. Сок не считают штуками — *a little*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yummy!"
      }
     ],
     "why": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. Хватает — с a, мало — без a.",
     "retry": {
      "names": [
       "Lucy",
       "Dad"
      ],
      "scene": "Люси с папой собирают еду для пикника.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, can I make sandwiches for the picnic?"
       },
       {
        "who": 1,
        "t": "Sure. There's ___ cheese in the fridge.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "*cheese* — неисчисляемое, немного есть: *a little*."
         },
         {
          "t": "a few",
          "why": "*a few* — для мн. ч. Сыр не считают штуками — *a little*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And there are ___ tomatoes too. Good!",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Помидоры можно посчитать, и их хватает (Good!): *a few*."
         },
         {
          "t": "a little",
          "why": "*a little* — для неисчисляемых. Помидоры можно посчитать — *a few*."
         }
        ]
       },
       {
        "who": 1,
        "t": "But there is ___ bread. We need more.",
        "opts": [
         {
          "t": "little",
          "ok": true,
          "why": "Нужно ещё — хлеба мало: *little* без a."
         },
         {
          "t": "a little",
          "why": "*a little* — «немного, хватит». А нужно ещё — значит, мало: *little*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK! I'll put ___ butter on the bread.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "*butter* — неисчисляемое, немного: *a little*."
         },
         {
          "t": "a few",
          "why": "*a few* — для мн. ч. Масло не считают штуками — *a little*."
         }
        ]
       }
      ],
      "why": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. Хватает — с a, мало — без a."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a few, a little, few или little",
   "hint": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. Хватает — с a; мало, нужно ещё — без a.",
   "items": [
    {
     "q": "There are ___ biscuits in the tin. Would you like one?",
     "answers": [
      "a few"
     ],
     "why": "Печенье можно посчитать, и им можно угостить — есть: *a few*.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "*a little* — для неисчисляемых. Печенье можно посчитать — *a few*."
      },
      {
       "a": [
        "few"
       ],
       "why": "*few* — «мало». А печеньем угощают — значит, оно есть: *a few*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "We've got ___ eggs. Let's make an omelette!",
      "answers": [
       "a few"
      ],
      "why": "Яйца можно посчитать, и на омлет хватит: *a few*.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "*a little* — для неисчисляемых. Яйца можно посчитать — *a few*."
       },
       {
        "a": [
         "few"
        ],
        "why": "*few* — «мало». А на омлет хватит: *a few*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    },
    {
     "q": "Put ___ salt in the soup.",
     "answers": [
      "a little"
     ],
     "why": "*salt* — неисчисляемое: *a little*. Немного соли.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "*a few* — для мн. ч. Соль не считают штуками — *a little*."
      },
      {
       "a": [
        "little"
       ],
       "why": "*little* без a — «мало». Просим положить немного: *a little*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "Add ___ milk to the flour.",
      "answers": [
       "a little"
      ],
      "why": "*milk* — неисчисляемое: *a little*. Немного молока.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "*a few* — для мн. ч. Молоко не считают штуками — *a little*."
       },
       {
        "a": [
         "little"
        ],
        "why": "*little* без a — «мало». Просим добавить немного: *a little*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    },
    {
     "q": "There is ___ juice in the bottle. We need to buy more.",
     "answers": [
      "little"
     ],
     "why": "Нужно купить ещё — сока мало: *little* без a.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "*a little* — «немного, хватит». А нужно купить ещё — значит, мало: *little*."
      },
      {
       "a": [
        "few",
        "a few"
       ],
       "why": "*few* — для мн. ч., а juice — неисчисляемое: *little*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "There are ___ sandwiches on the plate. Let's make more!",
      "answers": [
       "few"
      ],
      "why": "Нужно сделать ещё — бутербродов мало: *few* без a.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "*a few* — «несколько, хватит». А нужно сделать ещё — значит, мало: *few*."
       },
       {
        "a": [
         "little",
         "a little"
        ],
        "why": "*little* — для неисчисляемых, а sandwiches — мн. ч.: *few*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    },
    {
     "q": "I've got ___ apples. Let's share them!",
     "answers": [
      "a few"
     ],
     "why": "Яблоки можно посчитать, и ими делятся — есть: *a few*.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "*a little* — для неисчисляемых. Яблоки можно посчитать — *a few*."
      },
      {
       "a": [
        "few"
       ],
       "why": "*few* — «мало». А яблоками делятся — значит, они есть: *a few*."
      }
     ],
     "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a.",
     "retry": {
      "q": "Can I have ___ sugar in my tea, please?",
      "answers": [
       "a little"
      ],
      "why": "*sugar* — неисчисляемое: *a little*. Немного сахара.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "*a few* — для мн. ч. Сахар не считают штуками — *a little*."
       },
       {
        "a": [
         "little"
        ],
        "why": "*little* без a — «мало». Просят немного: *a little*."
       }
      ],
      "other": "Впиши a few, a little, few или little. Мн. ч. — few, неисчисляемое — little; хватает — с a, мало — без a."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего мало?",
   "hint": "«Мало» — *few / little* без a. *a few / a little* — «несколько / немного».",
   "items": [
    {
     "task": "Нажми на все слова, которые значат «мало».",
     "text": "There are a few eggs in the fridge, but there is little milk. We have got a little cheese and few tomatoes. Let's go shopping!",
     "ok": [
      11,
      20
     ],
     "notes": {
      "3": "*a few* — «несколько», а не «мало».",
      "2": "*a few* вместе значит «несколько», а не «мало».",
      "17": "*a little* — «немного», а не «мало».",
      "16": "*a little* вместе значит «немного», а не «мало»."
     },
     "why": "«Мало» — без a: *little milk*, *few tomatoes*. *a few eggs*, *a little cheese* — немного есть.",
     "retry": {
      "task": "Нажми на все слова, которые значат «мало».",
      "text": "Mum has got a little flour and a few eggs. But there is little sugar and there are few apples for the pie.",
      "ok": [
       13,
       18
      ],
      "notes": {
       "4": "*a little* — «немного», а не «мало».",
       "3": "*a little* вместе значит «немного», а не «мало».",
       "8": "*a few* — «несколько», а не «мало».",
       "7": "*a few* вместе значит «несколько», а не «мало»."
      },
      "why": "«Мало» — без a: *little sugar*, *few apples*. *a little flour*, *a few eggs* — немного есть."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*a few / few* — с мн. ч., *a little / little* — с неисчисляемыми. С a — «немного», без a — «мало».",
   "items": [
    {
     "q": "Где «мало», а не «немного»?",
     "cards": [
      {
       "t": "little sugar",
       "ok": true,
       "why": "*little* без a — «мало сахара». Остальные — «немного / несколько»: там есть a."
      },
      {
       "t": "a few eggs",
       "why": "*a few* — «несколько яиц»."
      },
      {
       "t": "a little milk",
       "why": "*a little* — «немного молока»."
      },
      {
       "t": "a few apples",
       "why": "*a few* — «несколько яблок»."
      },
      {
       "t": "a little juice",
       "why": "*a little* — «немного сока»."
      }
     ],
     "why": "Лишнее — *little sugar*: без a это «мало». Остальные с a — «немного, несколько».",
     "retry": {
      "q": "Какое слово не подходит к a little?",
      "cards": [
       {
        "t": "eggs",
        "ok": true,
        "why": "*eggs* — мн. ч., можно посчитать: *a few* eggs. Остальные — неисчисляемые, с ними a little."
       },
       {
        "t": "milk",
        "why": "a little milk — молоко неисчисляемое."
       },
       {
        "t": "sugar",
        "why": "a little sugar — сахар неисчисляемый."
       },
       {
        "t": "juice",
        "why": "a little juice — сок неисчисляемый."
       },
       {
        "t": "cheese",
        "why": "a little cheese — сыр неисчисляемый."
       }
      ],
      "why": "Лишнее — *eggs*: с мн. ч. говорят a few. Milk, sugar, juice, cheese — неисчисляемые, с ними *a little*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь две вещи: подходит ли слово (few — мн. ч., little — неисчисляемое) и смысл (с a — хватает, без a — мало).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "There are a few apples in the bag.",
       "ok": true,
       "why": "Всё верно: apples — мн. ч., *a few*.",
       "brief": "Мн. ч. — a few."
      },
      {
       "s": "Put a few sugar in your tea.",
       "ok": false,
       "why": "*sugar* — неисчисляемое: Put *a little* sugar in your tea.",
       "brief": "Неисчисляемое — a little."
      },
      {
       "s": "There is little milk. We need more.",
       "ok": true,
       "why": "Всё верно: молока мало, нужно ещё — *little*.",
       "brief": "Мало — little без a."
      },
      {
       "s": "We've got a little eggs.",
       "ok": false,
       "why": "*eggs* — мн. ч.: We've got *a few* eggs.",
       "brief": "Мн. ч. — a few."
      },
      {
       "s": "Don't worry, we have got a few sandwiches.",
       "ok": true,
       "why": "Всё верно: бутерброды есть, хватит — *a few*.",
       "brief": "Хватает — a few."
      }
     ],
     "why": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. С a — немного есть, без a — мало.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "There is a little juice in the glass.",
        "ok": true,
        "why": "Всё верно: juice — неисчисляемое, *a little*.",
        "brief": "Неисчисляемое — a little."
       },
       {
        "s": "There are a little oranges.",
        "ok": false,
        "why": "*oranges* — мн. ч.: There are *a few* oranges.",
        "brief": "Мн. ч. — a few."
       },
       {
        "s": "We have got few tomatoes. Let's buy some.",
        "ok": true,
        "why": "Всё верно: помидоров мало, надо купить — *few*.",
        "brief": "Мало — few без a."
       },
       {
        "s": "Add a few salt to the soup.",
        "ok": false,
        "why": "*salt* — неисчисляемое: Add *a little* salt to the soup.",
        "brief": "Неисчисляемое — a little."
       },
       {
        "s": "I've got a few friends in London.",
        "ok": true,
        "why": "Всё верно: friends — мн. ч., *a few*.",
        "brief": "Мн. ч. — a few."
       }
      ],
      "why": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*. С a — немного есть, без a — мало."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши по-другому",
   "say": "Напиши всё предложение целиком.",
   "hint": "«Мало» — без a: *few / little*. «Немного, но есть» — с a: *a few / a little*. Мн. ч. — few, неисчисляемое — little.",
   "items": [
    {
     "src": "There are a few eggs.",
     "task": "Скажи, что яиц мало.",
     "answers": [
      "There are few eggs."
     ],
     "why": "«Мало» — убираем a: *few eggs*.",
     "wrong": [
      {
       "a": [
        "There are little eggs.",
        "There are a little eggs."
       ],
       "why": "*eggs* — мн. ч.: *few*, а не little."
      },
      {
       "a": [
        "There is few eggs."
       ],
       "why": "*eggs* — мн. ч., оставляем *are*: There are few eggs."
      }
     ],
     "other": "Убери a: There are few … ",
     "retry": {
      "src": "There are a few biscuits.",
      "task": "Скажи, что печенья мало.",
      "answers": [
       "There are few biscuits."
      ],
      "why": "«Мало» — убираем a: *few biscuits*.",
      "wrong": [
       {
        "a": [
         "There are little biscuits.",
         "There are a little biscuits."
        ],
        "why": "*biscuits* — мн. ч.: *few*, а не little."
       },
       {
        "a": [
         "There is few biscuits."
        ],
        "why": "*biscuits* — мн. ч., оставляем *are*: There are few biscuits."
       }
      ],
      "other": "Убери a: There are few … "
     }
    },
    {
     "src": "There is a little milk.",
     "task": "Скажи, что молока мало.",
     "answers": [
      "There is little milk.",
      "There's little milk."
     ],
     "why": "«Мало» — убираем a: *little milk*.",
     "wrong": [
      {
       "a": [
        "There is few milk.",
        "There is a few milk."
       ],
       "why": "*milk* — неисчисляемое: *little*, а не few."
      },
      {
       "a": [
        "There are little milk."
       ],
       "why": "*milk* — неисчисляемое, оставляем *is*: There is little milk."
      }
     ],
     "other": "Убери a: There is little … ",
     "retry": {
      "src": "There is a little juice.",
      "task": "Скажи, что сока мало.",
      "answers": [
       "There is little juice.",
       "There's little juice."
      ],
      "why": "«Мало» — убираем a: *little juice*.",
      "wrong": [
       {
        "a": [
         "There is few juice.",
         "There is a few juice."
        ],
        "why": "*juice* — неисчисляемое: *little*, а не few."
       },
       {
        "a": [
         "There are little juice."
        ],
        "why": "*juice* — неисчисляемое, оставляем *is*: There is little juice."
       }
      ],
      "other": "Убери a: There is little … "
     }
    },
    {
     "src": "There is a lot of cheese.",
     "task": "Скажи, что сыра немного (но он есть).",
     "answers": [
      "There is a little cheese.",
      "There's a little cheese."
     ],
     "why": "Немного, но есть — *a little*: cheese неисчисляемое.",
     "wrong": [
      {
       "a": [
        "There is a few cheese."
       ],
       "why": "*cheese* — неисчисляемое: *a little*, а не a few."
      },
      {
       "a": [
        "There is little cheese."
       ],
       "why": "*little* без a — «мало». А сыр есть — нужно *a little*."
      }
     ],
     "other": "Замени a lot of на a little.",
     "retry": {
      "src": "There are a lot of apples.",
      "task": "Скажи, что яблок несколько (немного, но есть).",
      "answers": [
       "There are a few apples."
      ],
      "why": "Немного, но есть — *a few*: apples — мн. ч.",
      "wrong": [
       {
        "a": [
         "There are a little apples."
        ],
        "why": "*apples* — мн. ч.: *a few*, а не a little."
       },
       {
        "a": [
         "There are few apples."
        ],
        "why": "*few* без a — «мало». А яблоки есть — нужно *a few*."
       }
      ],
      "other": "Замени a lot of на a few."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Мн. ч. — *a few / few*, неисчисляемое — *a little / little*.",
   "items": [
    {
     "ru": "Положи в кофе немного сахара.",
     "words": [
      "put",
      "a",
      "little",
      "sugar",
      "into",
      "your",
      "coffee"
     ],
     "extra": [
      "few"
     ],
     "answer": "Put a little sugar into your coffee.",
     "why": "«Немного» + неисчисляемое — *a little sugar*.",
     "extraWhy": {
      "few": "*sugar* — неисчисляемое: *a little*, а не few."
     },
     "other": "Начни с Put a little.",
     "retry": {
      "ru": "Добавь в суп немного соли.",
      "words": [
       "add",
       "a",
       "little",
       "salt",
       "to",
       "the",
       "soup"
      ],
      "extra": [
       "few"
      ],
      "answer": "Add a little salt to the soup.",
      "why": "«Немного» + неисчисляемое — *a little salt*.",
      "extraWhy": {
       "few": "*salt* — неисчисляемое: *a little*, а не few."
      },
      "other": "Начни с Add a little."
     }
    },
    {
     "ru": "В холодильнике несколько яиц.",
     "words": [
      "there",
      "are",
      "a",
      "few",
      "eggs",
      "in",
      "the",
      "fridge"
     ],
     "extra": [
      "little"
     ],
     "answer": "There are a few eggs in the fridge.",
     "why": "«Несколько» + мн. ч. — *a few eggs*.",
     "extraWhy": {
      "little": "*eggs* — мн. ч.: *a few*, а не little."
     },
     "other": "Начни с There are a few.",
     "retry": {
      "ru": "У нас мало помидоров.",
      "words": [
       "we",
       "have",
       "got",
       "few",
       "tomatoes"
      ],
      "extra": [
       "little"
      ],
      "answer": "We have got few tomatoes.",
      "why": "«Мало» + мн. ч. — *few tomatoes* (без a).",
      "extraWhy": {
       "little": "*tomatoes* — мн. ч.: *few*, а не little."
      },
      "other": "Начни с We have got."
     },
     "alt": [
      "In the fridge there are a few eggs."
     ]
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "*few* — с мн. ч., *little* — с неисчисляемыми. Хватает — с a, мало — без a.",
   "items": [
    {
     "s": "There are a little sandwiches on the plate.",
     "bad": 3,
     "fix": [
      "few"
     ],
     "why": "*sandwiches* — мн. ч., можно посчитать: *a few*. There are a few sandwiches.",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "*a many* не говорят. «Несколько» + мн. ч. — *a few*."
      }
     ],
     "pick": {
      "2": "*a* на месте: a few = «несколько». Ошибка в следующем слове."
     },
     "retry": {
      "s": "I've got a little apples for the pie.",
      "bad": 3,
      "fix": [
       "few"
      ],
      "why": "*apples* — мн. ч., можно посчитать: *a few*. I've got a few apples.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*a many* не говорят. «Несколько» + мн. ч. — *a few*."
       }
      ],
      "pick": {
       "2": "*a* на месте: a few = «несколько». Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Put a few butter on your bread.",
     "bad": 2,
     "fix": [
      "little"
     ],
     "why": "*butter* — неисчисляемое: *a little*. Put a little butter.",
     "wrong": [
      {
       "a": [
        "lot"
       ],
       "why": "*a lot* без of не говорят, и здесь нужно «немного»: *a little* butter."
      }
     ],
     "pick": {
      "1": "*a* на месте: a little = «немного». Ошибка в следующем слове."
     },
     "retry": {
      "s": "Add a few flour to the milk.",
      "bad": 2,
      "fix": [
       "little"
      ],
      "why": "*flour* — неисчисляемое: *a little*. Add a little flour.",
      "wrong": [
       {
        "a": [
         "lot"
        ],
        "why": "*a lot* без of не говорят, и здесь нужно «немного»: *a little* flour."
       }
      ],
      "pick": {
       "1": "*a* на месте: a little = «немного». Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "There is few juice. Let's buy some more.",
     "bad": 2,
     "fix": [
      "little"
     ],
     "why": "*juice* — неисчисляемое, сока мало: There is *little* juice.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "*a little* — «немного, хватит». А нужно купить ещё — значит, мало: *little*."
      }
     ],
     "pick": {
      "1": "*is* — верно: juice — неисчисляемое. Ошибка в другом слове."
     },
     "retry": {
      "s": "There is few cheese. We need more.",
      "bad": 2,
      "fix": [
       "little"
      ],
      "why": "*cheese* — неисчисляемое, сыра мало: There is *little* cheese.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "*a little* — «немного, хватит». А нужно ещё — значит, мало: *little*."
       }
      ],
      "pick": {
       "1": "*is* — верно: cheese — неисчисляемое. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
