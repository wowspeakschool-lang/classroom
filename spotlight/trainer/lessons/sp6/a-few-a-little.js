/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-a-few-a-little",
 "grade": 6,
 "group": "10+",
 "module": "Module 9 · Food & refreshments",
 "topic": "a few/a little",
 "title": "a few, a little: a few eggs, a little sugar",
 "video": "10+/10+/13+/Quantifiers extended + travel/27.07 Quantifiers extended + travel.mp4",
 "memo": {
  "rule": "«Несколько» и «немного» — два разных слова: {o:a few} — с тем, что *можно посчитать* (eggs), {b:a little} — с тем, что *не посчитать штуками* (milk).",
  "table": {
   "head": [
    "",
    "*Считаем*\neggs, flowers",
    "*Не считаем*\nmilk, water"
   ],
   "rows": [
    [
     "Слово",
     "{o:a few}\nнесколько",
     "{b:a little}\nнемного"
    ],
    [
     "{g:+}\nутвержд.",
     "There are {o:a few} flowers in the vase.\nВ вазе несколько цветов.",
     "There is {b:a little} water in the glass.\nВ стакане немного воды."
    ],
    [
     "?\nвопрос",
     "Can I have {o:a few} biscuits?\nМожно мне несколько печений?",
     "Can I have {b:a little} milk?\nМожно мне немного молока?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Add a little eggs.",
    "good": "Add a few eggs.",
    "why": "Яйца считаем — *a few*."
   },
   {
    "bad": "Add a few milk.",
    "good": "Add a little milk.",
    "why": "Молоко штуками не посчитать — *a little*."
   },
   {
    "bad": "There is a few apples.",
    "good": "There are a few apples.",
    "why": "Яблок несколько штук — *are*."
   }
  ],
  "remember": "После {o:a few} — слово с {o:-s}: a few egg{o:s}, a few lemon{o:s}. После {b:a little} — без -s: a little sugar, a little milk.",
  "note": "Маленькое *a* не теряй: всегда *a* few, *a* little.",
  "examples": [
   {
    "en": "There are a few flowers in the vase.",
    "ru": "В вазе несколько цветов."
   },
   {
    "en": "There is a little water in the glass.",
    "ru": "В стакане немного воды."
   },
   {
    "en": "Add a little salt and a few tomatoes.",
    "ru": "Добавь немного соли и несколько помидоров."
   },
   {
    "en": "Would you like a few grapes?",
    "ru": "Хочешь несколько виноградин?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Соедини с переводом",
   "hint": "a few — «несколько», a little — «немного».",
   "items": [
    {
     "pairs": [
      {
       "l": "a few eggs",
       "r": "несколько яиц",
       "why": "*a few* = «несколько», с тем, что считаем: eggs."
      },
      {
       "l": "a little sugar",
       "r": "немного сахара",
       "why": "*a little* = «немного», с тем, что не считаем: sugar."
      },
      {
       "l": "a few lemons",
       "r": "несколько лимонов",
       "why": "*a few* lemons — «несколько лимонов»."
      },
      {
       "l": "a little milk",
       "r": "немного молока",
       "why": "*a little* milk — «немного молока»."
      },
      {
       "l": "a few cucumbers",
       "r": "несколько огурцов",
       "why": "*a few* cucumbers — «несколько огурцов»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "a few onions",
        "r": "несколько луковиц",
        "why": "*a few* = «несколько», с тем, что считаем: onions."
       },
       {
        "l": "a little water",
        "r": "немного воды",
        "why": "*a little* = «немного», с тем, что не считаем: water."
       },
       {
        "l": "a few apples",
        "r": "несколько яблок",
        "why": "*a few* apples — «несколько яблок»."
       },
       {
        "l": "a little cheese",
        "r": "немного сыра",
        "why": "*a little* cheese — «немного сыра»."
       },
       {
        "l": "a few grapes",
        "r": "несколько виноградин",
        "why": "*a few* grapes — «несколько виноградин»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери a few или a little",
   "hint": "Посмотри на слово после пропуска: его можно посчитать штуками? Есть -s на конце?",
   "items": [
    {
     "q": "Add ___ salt to the soup.",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "Соль штуками не посчитать — *a little* salt, «немного»."
      },
      {
       "t": "a few",
       "why": "*a few* — с тем, что считаем штуками (a few eggs). Соль не считаем — *a little* salt."
      }
     ],
     "retry": {
      "q": "Put ___ butter on the bread.",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "Масло штуками не посчитать — *a little* butter, «немного»."
       },
       {
        "t": "a few",
        "why": "*a few* — с тем, что считаем штуками (a few eggs). Масло не считаем — *a little* butter."
       }
      ]
     }
    },
    {
     "q": "There are ___ grapes on the plate.",
     "opts": [
      {
       "t": "a few",
       "ok": true,
       "why": "Виноградины считаем штуками (на конце -s) — *a few* grapes, «несколько»."
      },
      {
       "t": "a little",
       "why": "*a little* — с тем, что штуками не посчитать (a little milk). Виноградины считаем — *a few* grapes."
      }
     ],
     "retry": {
      "q": "I need ___ lemons for the lemonade.",
      "opts": [
       {
        "t": "a few",
        "ok": true,
        "why": "Лимоны считаем штуками (на конце -s) — *a few* lemons, «несколько»."
       },
       {
        "t": "a little",
        "why": "*a little* — с тем, что штуками не посчитать (a little milk). Лимоны считаем — *a few* lemons."
       }
      ]
     }
    },
    {
     "q": "Can I have ___ juice, please?",
     "opts": [
      {
       "t": "a little",
       "ok": true,
       "why": "Сок штуками не посчитать — *a little* juice, «немного»."
      },
      {
       "t": "a few",
       "why": "*a few* — с тем, что считаем штуками (a few eggs). Сок не считаем — *a little* juice."
      }
     ],
     "retry": {
      "q": "Can I have ___ milk in my tea, please?",
      "opts": [
       {
        "t": "a little",
        "ok": true,
        "why": "Молоко штуками не посчитать — *a little* milk, «немного»."
       },
       {
        "t": "a few",
        "why": "*a few* — с тем, что считаем штуками (a few eggs). Молоко не считаем — *a little* milk."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "a few или a little?",
   "say": "Разложи продукты по столбикам.",
   "hint": "Считаем штуками (one egg, two eggs) — a few. Не считаем (молоко, соль) — a little.",
   "items": [
    {
     "cols": [
      "{o:a few} …\nсчитаем штуками",
      "{b:a little} …\nштуками не считаем"
     ],
     "why": "a few — с тем, что считаем (слово с -s), a little — с тем, что не считаем.",
     "cards": [
      {
       "t": "eggs",
       "c": 0,
       "why": "Яйца считаем штуками — *a few* eggs."
      },
      {
       "t": "salt",
       "c": 1,
       "why": "Соль штуками не посчитать — *a little* salt."
      },
      {
       "t": "onions",
       "c": 0,
       "why": "Луковицы считаем штуками — *a few* onions."
      },
      {
       "t": "honey",
       "c": 1,
       "why": "Мёд штуками не посчитать — *a little* honey."
      },
      {
       "t": "carrots",
       "c": 0,
       "why": "Морковки считаем штуками — *a few* carrots."
      },
      {
       "t": "flour",
       "c": 1,
       "why": "Муку штуками не посчитать — *a little* flour."
      },
      {
       "t": "mushrooms",
       "c": 0,
       "why": "Грибы считаем штуками — *a few* mushrooms."
      },
      {
       "t": "olive oil",
       "c": 1,
       "why": "Оливковое масло штуками не посчитать — *a little* olive oil."
      }
     ],
     "retry": {
      "cols": [
       "{o:a few} …\nсчитаем штуками",
       "{b:a little} …\nштуками не считаем"
      ],
      "why": "a few — с тем, что считаем (слово с -s), a little — с тем, что не считаем.",
      "cards": [
       {
        "t": "cucumbers",
        "c": 0,
        "why": "Огурцы считаем штуками — *a few* cucumbers."
       },
       {
        "t": "water",
        "c": 1,
        "why": "Воду штуками не посчитать — *a little* water."
       },
       {
        "t": "strawberries",
        "c": 0,
        "why": "Ягоды клубники считаем штуками — *a few* strawberries."
       },
       {
        "t": "butter",
        "c": 1,
        "why": "Масло штуками не посчитать — *a little* butter."
       },
       {
        "t": "sandwiches",
        "c": 0,
        "why": "Бутерброды считаем штуками — *a few* sandwiches."
       },
       {
        "t": "rice",
        "c": 1,
        "why": "Рис штуками не посчитать — *a little* rice."
       },
       {
        "t": "grapes",
        "c": 0,
        "why": "Виноградины считаем штуками — *a few* grapes."
       },
       {
        "t": "lemonade",
        "c": 1,
        "why": "Лимонад штуками не посчитать — *a little* lemonade."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Печём торт",
   "hint": "a few — с тем, что считаем (слово с -s), a little — с тем, что не считаем.",
   "items": [
    {
     "names": [
      "Grandma",
      "Kate"
     ],
     "scene": "Кейт печёт с бабушкой торт.",
     "lines": [
      {
       "who": 0,
       "t": "Kate, let's make a cake. First, we need ___ eggs.",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Яйца считаем штуками (на конце -s) — *a few* eggs, «несколько»."
        },
        {
         "t": "a little",
         "why": "*a little* — с тем, что штуками не посчитать (a little milk). Яйца считаем — *a few* eggs."
        }
       ]
      },
      {
       "who": 1,
       "t": "Here you are — three eggs. What next?"
      },
      {
       "who": 0,
       "t": "Now add ___ sugar. Not too much!",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "Сахар штуками не посчитать — *a little* sugar, «немного»."
        },
        {
         "t": "a few",
         "why": "*a few* — с тем, что считаем штуками (a few eggs). Сахар не считаем — *a little* sugar."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. Can I put ___ strawberries on top?",
       "opts": [
        {
         "t": "a few",
         "ok": true,
         "why": "Ягоды клубники считаем штуками (на конце -s) — *a few* strawberries, «несколько»."
        },
        {
         "t": "a little",
         "why": "*a little* — с тем, что штуками не посчитать (a little milk). Ягоды клубники считаем — *a few* strawberries."
        }
       ]
      },
      {
       "who": 0,
       "t": "Of course! And put ___ cream on them too.",
       "opts": [
        {
         "t": "a little",
         "ok": true,
         "why": "Сливки штуками не посчитать — *a little* cream, «немного»."
        },
        {
         "t": "a few",
         "why": "*a few* — с тем, что считаем штуками (a few eggs). Сливки не считаем — *a little* cream."
        }
       ]
      },
      {
       "who": 1,
       "t": "It looks great, Grandma!"
      }
     ],
     "why": "a few — «несколько» (eggs, strawberries), a little — «немного» (sugar, cream).",
     "retry": {
      "names": [
       "Dan",
       "Mum"
      ],
      "scene": "Дэн собирается на пикник и готовит еду.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, I'm making lemonade. I've got ___ lemons.",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Лимоны считаем штуками (на конце -s) — *a few* lemons, «несколько»."
         },
         {
          "t": "a little",
          "why": "*a little* — с тем, что штуками не посчитать (a little milk). Лимоны считаем — *a few* lemons."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good. Now add ___ sugar and some water.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "Сахар штуками не посчитать — *a little* sugar, «немного»."
         },
         {
          "t": "a few",
          "why": "*a few* — с тем, что считаем штуками (a few eggs). Сахар не считаем — *a little* sugar."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I take ___ sandwiches for the picnic?",
        "opts": [
         {
          "t": "a few",
          "ok": true,
          "why": "Бутерброды считаем штуками (на конце -s) — *a few* sandwiches, «несколько»."
         },
         {
          "t": "a little",
          "why": "*a little* — с тем, что штуками не посчитать (a little milk). Бутерброды считаем — *a few* sandwiches."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, and take ___ cheese too.",
        "opts": [
         {
          "t": "a little",
          "ok": true,
          "why": "Сыр штуками не посчитать — *a little* cheese, «немного»."
         },
         {
          "t": "a few",
          "why": "*a few* — с тем, что считаем штуками (a few eggs). Сыр не считаем — *a little* cheese."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks, Mum!"
       }
      ],
      "why": "a few — «несколько» (lemons, sandwiches), a little — «немного» (sugar, cheese)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Замени some",
   "say": "Образец: There's some sugar in the bowl. → There's a little sugar in the bowl.",
   "hint": "Считаем штуками — a few, не считаем — a little. There is / There are не меняются.",
   "items": [
    {
     "src": "There are some apples in the bag.",
     "task": "Скажи, что яблок *несколько*: используй *a few* или *a little*.",
     "answers": [
      "There are a few apples in the bag."
     ],
     "why": "some → *a few*: яблоки считаем штуками. are остаётся.",
     "wrong": [
      {
       "a": [
        "There are a little apples in the bag."
       ],
       "why": "Яблоки считаем — *a few* apples, не a little."
      },
      {
       "a": [
        "There is a few apples in the bag."
       ],
       "why": "apples — их много штук, поэтому *are*: There are a few apples."
      }
     ],
     "other": "Замени some на a few или a little, остальное не меняй.",
     "retry": {
      "src": "There are some tomatoes in the fridge.",
      "task": "Скажи, что помидоров *несколько*: используй *a few* или *a little*.",
      "answers": [
       "There are a few tomatoes in the fridge."
      ],
      "why": "some → *a few*: помидоры считаем штуками. are остаётся.",
      "wrong": [
       {
        "a": [
         "There are a little tomatoes in the fridge."
        ],
        "why": "Помидоры считаем — *a few* tomatoes, не a little."
       },
       {
        "a": [
         "There is a few tomatoes in the fridge."
        ],
        "why": "tomatoes — их много штук, поэтому *are*: There are a few tomatoes."
       }
      ],
      "other": "Замени some на a few или a little, остальное не меняй."
     }
    },
    {
     "src": "There's some milk in the glass.",
     "task": "Скажи, что молока *немного*: используй *a few* или *a little*.",
     "answers": [
      "There's a little milk in the glass.",
      "There is a little milk in the glass."
     ],
     "why": "some → *a little*: молоко штуками не посчитать. There's остаётся.",
     "wrong": [
      {
       "a": [
        "There's a few milk in the glass."
       ],
       "why": "Молоко штуками не посчитать — *a little* milk, не a few."
      },
      {
       "a": [
        "There are a little milk in the glass."
       ],
       "why": "milk — без -s, поэтому *is* (There's): There's a little milk."
      }
     ],
     "other": "Замени some на a few или a little, остальное не меняй.",
     "retry": {
      "src": "There's some juice in the bottle.",
      "task": "Скажи, что сока *немного*: используй *a few* или *a little*.",
      "answers": [
       "There's a little juice in the bottle.",
       "There is a little juice in the bottle."
      ],
      "why": "some → *a little*: сок штуками не посчитать. There's остаётся.",
      "wrong": [
       {
        "a": [
         "There's a few juice in the bottle."
        ],
        "why": "Сок штуками не посчитать — *a little* juice, не a few."
       },
       {
        "a": [
         "There are a little juice in the bottle."
        ],
        "why": "juice — без -s, поэтому *is* (There's): There's a little juice."
       }
      ],
      "other": "Замени some на a few или a little, остальное не меняй."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Готовим пиццу",
   "hint": "a few — с тем, что считаем штуками: у таких слов на конце -s.",
   "items": [
    {
     "task": "Нажми на все продукты, перед которыми можно сказать *a few*.",
     "text": "For the pizza we need tomatoes, cheese, mushrooms and flour. We also need onions, salt and water.",
     "ok": [
      5,
      7,
      13
     ],
     "notes": {
      "5": "Помидоры считаем — *a few* tomatoes.",
      "6": "Сыр штуками не посчитать — *a little* cheese.",
      "7": "Грибы считаем — *a few* mushrooms.",
      "9": "Муку штуками не посчитать — *a little* flour.",
      "13": "Луковицы считаем — *a few* onions.",
      "14": "Соль штуками не посчитать — *a little* salt.",
      "16": "Воду штуками не посчитать — *a little* water."
     },
     "why": "a few — перед тем, что считаем штуками; у таких слов на конце -s.",
     "retry": {
      "task": "Нажми на все продукты, перед которыми можно сказать *a few*.",
      "text": "For the pancakes we need eggs, flour, milk and sugar. We also need strawberries, butter and bananas.",
      "ok": [
       5,
       13,
       16
      ],
      "notes": {
       "5": "Яйца считаем — *a few* eggs.",
       "6": "Муку штуками не посчитать — *a little* flour.",
       "7": "Молоко штуками не посчитать — *a little* milk.",
       "9": "Сахар штуками не посчитать — *a little* sugar.",
       "13": "Ягоды клубники считаем — *a few* strawberries.",
       "14": "Масло штуками не посчитать — *a little* butter.",
       "16": "Бананы считаем — *a few* bananas."
      },
      "why": "a few — перед тем, что считаем штуками; у таких слов на конце -s."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши a few или a little",
   "hint": "Два слова: a few — «несколько» (считаем), a little — «немного» (не считаем).",
   "items": [
    {
     "q": "We need ___ onions for the soup.",
     "answers": [
      "a few"
     ],
     "why": "Луковицы считаем штуками — *a few* onions.",
     "wrong": [
      {
       "a": [
        "a little"
       ],
       "why": "*a little* — с тем, что штуками не посчитать. Onions считаем — *a few*."
      },
      {
       "a": [
        "few"
       ],
       "why": "Не теряй *a*: в этом уроке всегда *a few* / *a little*."
      }
     ],
     "other": "Два слова: «несколько» для того, что считаем.",
     "retry": {
      "q": "There are ___ biscuits left in the box.",
      "answers": [
       "a few"
      ],
      "why": "Печенье здесь считаем штуками (biscuits) — *a few* biscuits.",
      "wrong": [
       {
        "a": [
         "a little"
        ],
        "why": "*a little* — с тем, что штуками не посчитать. Biscuits считаем — *a few*."
       },
       {
        "a": [
         "few"
        ],
        "why": "Не теряй *a*: в этом уроке всегда *a few* / *a little*."
       }
      ],
      "other": "Два слова: «несколько» для того, что считаем."
     }
    },
    {
     "q": "Can I have ___ honey in my tea?",
     "answers": [
      "a little"
     ],
     "why": "Мёд штуками не посчитать — *a little* honey.",
     "wrong": [
      {
       "a": [
        "a few"
       ],
       "why": "*a few* — с тем, что считаем штуками. Мёд не считаем — *a little*."
      },
      {
       "a": [
        "little"
       ],
       "why": "Не теряй *a*: в этом уроке всегда *a few* / *a little*."
      }
     ],
     "other": "Два слова: «немного» для того, что не считаем.",
     "retry": {
      "q": "Put ___ salt in the water.",
      "answers": [
       "a little"
      ],
      "why": "Соль штуками не посчитать — *a little* salt.",
      "wrong": [
       {
        "a": [
         "a few"
        ],
        "why": "*a few* — с тем, что считаем штуками. Соль не считаем — *a little*."
       },
       {
        "a": [
         "little"
        ],
        "why": "Не теряй *a*: в этом уроке всегда *a few* / *a little*."
       }
      ],
      "other": "Два слова: «немного» для того, что не считаем."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "There are / There is, потом a few или a little, потом что и где.",
   "items": [
    {
     "ru": "В вазе несколько цветов.",
     "words": [
      "there",
      "are",
      "a",
      "few",
      "flowers",
      "in",
      "the",
      "vase"
     ],
     "extra": [
      "little"
     ],
     "extraWhy": {
      "little": "Цветы считаем — *a few* flowers, а не a little."
     },
     "answer": "There are a few flowers in the vase.",
     "alt": [
      "In the vase there are a few flowers."
     ],
     "why": "There are + *a few* + flowers + где: in the vase.",
     "wrong": [
      {
       "a": "there are few a flowers in the vase",
       "why": "Сначала *a*, потом few: *a few* flowers."
      }
     ],
     "other": "Начни с There are a few …",
     "retry": {
      "ru": "В стакане немного воды.",
      "words": [
       "there",
       "is",
       "a",
       "little",
       "water",
       "in",
       "the",
       "glass"
      ],
      "extra": [
       "few"
      ],
      "extraWhy": {
       "few": "Воду штуками не посчитать — *a little* water, а не a few."
      },
      "answer": "There is a little water in the glass.",
      "alt": [
       "In the glass there is a little water."
      ],
      "why": "There is + *a little* + water + где: in the glass.",
      "wrong": [
       {
        "a": "there is little a water in the glass",
        "why": "Сначала *a*, потом little: *a little* water."
       }
      ],
      "other": "Начни с There is a little …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "a few — с тем, что считаем штуками, a little — с тем, что не считаем.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I need a few eggs for the cake.",
       "ok": true,
       "why": "Здесь всё верно: яйца считаем — *a few* eggs.",
       "brief": "eggs — *a few*."
      },
      {
       "s": "Add a few sugar to your tea.",
       "ok": false,
       "why": "Сахар штуками не посчитать: Add *a little* sugar to your tea.",
       "brief": "sugar — *a little*."
      },
      {
       "s": "There's a little water in the bottle.",
       "ok": true,
       "why": "Здесь всё верно: воду не считаем — *a little* water.",
       "brief": "water — *a little*."
      },
      {
       "s": "Can I have a little grapes?",
       "ok": false,
       "why": "Виноградины считаем: Can I have *a few* grapes?",
       "brief": "grapes — *a few*."
      },
      {
       "s": "There are a few apples on the table.",
       "ok": true,
       "why": "Здесь всё верно: яблоки считаем — *a few* apples.",
       "brief": "apples — *a few*."
      }
     ],
     "why": "a few — с тем, что считаем штуками, a little — с тем, что не считаем.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "Put a little butter on the bread.",
        "ok": true,
        "why": "Здесь всё верно: масло не считаем — *a little* butter.",
        "brief": "butter — *a little*."
       },
       {
        "s": "We've got a little tomatoes.",
        "ok": false,
        "why": "Помидоры считаем: We've got *a few* tomatoes.",
        "brief": "tomatoes — *a few*."
       },
       {
        "s": "Would you like a few biscuits?",
        "ok": true,
        "why": "Здесь всё верно: печенье здесь считаем штуками — *a few* biscuits.",
        "brief": "biscuits — *a few*."
       },
       {
        "s": "There's a few milk in the fridge.",
        "ok": false,
        "why": "Молоко штуками не посчитать: There's *a little* milk in the fridge.",
        "brief": "milk — *a little*."
       },
       {
        "s": "There is a little cheese on the plate.",
        "ok": true,
        "why": "Здесь всё верно: сыр не считаем — *a little* cheese.",
        "brief": "cheese — *a little*."
       }
      ],
      "why": "a few — с тем, что считаем штуками, a little — с тем, что не считаем."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь слово после a: продукт можно посчитать штуками?",
   "items": [
    {
     "s": "There are a little carrots in the bag.",
     "bad": 3,
     "fix": [
      "few"
     ],
     "opts": [
      "few",
      "much",
      "lot"
     ],
     "why": "Морковки считаем штуками — *a few* carrots.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "*a much* не говорят. Нужно «несколько» — *a few* carrots."
      },
      {
       "a": [
        "lot"
       ],
       "why": "*a lot* значит «много» и требует of. А здесь «несколько» — *a few* carrots."
      }
     ],
     "pick": {
      "2": "*a* здесь на месте: a few, a little. Ошибка в слове после a."
     },
     "retry": {
      "s": "We need a little lemons for the lemonade.",
      "bad": 3,
      "fix": [
       "few"
      ],
      "opts": [
       "few",
       "much",
       "lot"
      ],
      "why": "Лимоны считаем штуками — *a few* lemons.",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "*a much* не говорят. Нужно «несколько» — *a few* lemons."
       },
       {
        "a": [
         "lot"
        ],
        "why": "*a lot* значит «много» и требует of. А здесь «несколько» — *a few* lemons."
       }
      ],
      "pick": {
       "2": "*a* здесь на месте: a few, a little. Ошибка в слове после a."
      }
     }
    },
    {
     "s": "Can I have a few milk, please?",
     "bad": 4,
     "fix": [
      "little"
     ],
     "opts": [
      "little",
      "many",
      "lot"
     ],
     "why": "Молоко штуками не посчитать — *a little* milk.",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "*a many* не говорят. Нужно «немного» — *a little* milk."
      },
      {
       "a": [
        "lot"
       ],
       "why": "*a lot* значит «много» и требует of. А здесь «немного» — *a little* milk."
      }
     ],
     "pick": {
      "3": "*a* здесь на месте: a few, a little. Ошибка в слове после a."
     },
     "retry": {
      "s": "Put a few honey in your tea.",
      "bad": 2,
      "fix": [
       "little"
      ],
      "opts": [
       "little",
       "many",
       "lot"
      ],
      "why": "Мёд штуками не посчитать — *a little* honey.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*a many* не говорят. Нужно «немного» — *a little* honey."
       },
       {
        "a": [
         "lot"
        ],
        "why": "*a lot* значит «много» и требует of. А здесь «немного» — *a little* honey."
       }
      ],
      "pick": {
       "1": "*a* здесь на месте: a few, a little. Ошибка в слове после a."
      }
     }
    }
   ]
  }
 ]
};
