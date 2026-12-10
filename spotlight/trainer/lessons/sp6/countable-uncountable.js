/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-countable-uncountable",
 "grade": 6,
 "group": "10+",
 "module": "Module 9 · Food & refreshments",
 "topic": "Countable / Uncountable nouns",
 "title": "Countable / Uncountable nouns: an apple или cheese?",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "Одни существительные можно *посчитать* штуками (an apple, two apples), другие — нельзя (milk, cheese). У неисчисляемых *нет множественного числа* и не бывает a / an.",
  "table": {
   "head": [
    "",
    "Исчисляемые\n{g:можно посчитать}",
    "Неисчисляемые\n{r:нельзя посчитать}"
   ],
   "rows": [
    [
     "Одна\nштука",
     "{b:an} apple, {b:a} lemon\nяблоко, лимон",
     "{r:без} a / an:\ncheese, milk\nсыр, молоко"
    ],
    [
     "Много",
     "three apple{o:s}\ntwo lemon{o:s}\nтри яблока, два лимона",
     "{r:без} -s:\ncheese, milk\n(не cheeses, не milks)"
    ]
   ]
  },
  "tables": [
   {
    "title": "Неисчисляемые: еда и напитки",
    "head": [
     "Еда",
     "Напитки"
    ],
    "rows": [
     [
      "cheese — сыр",
      "water — вода"
     ],
     [
      "sugar — сахар",
      "milk — молоко"
     ],
     [
      "butter — сливочное масло",
      "tea — чай"
     ],
     [
      "salt — соль",
      "coffee — кофе"
     ],
     [
      "bread — хлеб",
      "orange juice — апельсиновый сок"
     ],
     [
      "rice — рис",
      "lemonade — лимонад"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "There is a butter on the bread.",
    "good": "There is butter on the bread.",
    "why": "*butter* посчитать нельзя — без a."
   },
   {
    "bad": "We need rices.",
    "good": "We need rice.",
    "why": "*rice* — неисчисляемое: без -s."
   },
   {
    "bad": "I've got three apple.",
    "good": "I've got three apples.",
    "why": "Яблоки считаем: после three — *-s*."
   }
  ],
  "remember": "Можно сказать *one, two, three…*? Это исчисляемое: a / an и -s. Нельзя — неисчисляемое: {r:без} a / an и {r:без} -s.",
  "note": "Проверка: попробуй сказать «два …». Two eggs — можно. Two milks — нельзя. Погода тоже неисчисляемая: *rain* — дождь, *snow* — снег.",
  "examples": [
   {
    "en": "There's cheese and butter in the fridge.",
    "ru": "В холодильнике есть сыр и масло."
   },
   {
    "en": "I'd like an orange, please.",
    "ru": "Мне апельсин, пожалуйста."
   },
   {
    "en": "We need six eggs and sugar for the cake.",
    "ru": "Для торта нам нужны шесть яиц и сахар."
   },
   {
    "en": "Do you drink tea or coffee?",
    "ru": "Ты пьёшь чай или кофе?"
   },
   {
    "en": "Rain is good for the garden.",
    "ru": "Дождь полезен для сада."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно посчитать?",
   "hint": "Попробуй сказать «два …» по-английски: two eggs — можно, значит исчисляемое. Two milks — нельзя, значит неисчисляемое.",
   "items": [
    {
     "cols": [
      "Исчисляемые (one, two…)",
      "Неисчисляемые"
     ],
     "why": "Считаем штуками — исчисляемое; не считаем — неисчисляемое.",
     "cards": [
      {
       "t": "egg",
       "c": 0,
       "why": "Яйца считаем: one egg, two eggs."
      },
      {
       "t": "tomato",
       "c": 0,
       "why": "Помидоры считаем: one tomato, two tomatoes."
      },
      {
       "t": "banana",
       "c": 0,
       "why": "Бананы считаем: one banana, two bananas."
      },
      {
       "t": "onion",
       "c": 0,
       "why": "Луковицы считаем: one onion, two onions."
      },
      {
       "t": "cheese",
       "c": 1,
       "why": "*cheese* — неисчисляемое: без a и без -s."
      },
      {
       "t": "sugar",
       "c": 1,
       "why": "*sugar* — неисчисляемое: без a и без -s."
      },
      {
       "t": "lemonade",
       "c": 1,
       "why": "Напитки — неисчисляемые: *lemonade*."
      },
      {
       "t": "butter",
       "c": 1,
       "why": "*butter* — неисчисляемое: без a и без -s."
      }
     ],
     "retry": {
      "cols": [
       "Исчисляемые (one, two…)",
       "Неисчисляемые"
      ],
      "why": "Считаем штуками — исчисляемое; не считаем — неисчисляемое.",
      "cards": [
       {
        "t": "apple",
        "c": 0,
        "why": "Яблоки считаем: one apple, two apples."
       },
       {
        "t": "potato",
        "c": 0,
        "why": "Картофелины считаем: one potato, two potatoes."
       },
       {
        "t": "sandwich",
        "c": 0,
        "why": "Бутерброды считаем: one sandwich, two sandwiches."
       },
       {
        "t": "biscuit",
        "c": 0,
        "why": "Печенье считаем штуками: one biscuit, two biscuits."
       },
       {
        "t": "milk",
        "c": 1,
        "why": "Напитки — неисчисляемые: *milk*."
       },
       {
        "t": "salt",
        "c": 1,
        "why": "*salt* — неисчисляемое: без a и без -s."
       },
       {
        "t": "coffee",
        "c": 1,
        "why": "Напитки — неисчисляемые: *coffee*."
       },
       {
        "t": "snow",
        "c": 1,
        "why": "*snow* — снег, его штуками не считают."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Четыре слова нельзя посчитать штуками. Найди то, которое можно: с ним бывают a / an и -s.",
   "items": [
    {
     "q": "Какое слово не такое, как остальные?",
     "cards": [
      {
       "t": "water",
       "why": "*water* — неисчисляемое. Подходит."
      },
      {
       "t": "tea",
       "why": "*tea* — неисчисляемое. Подходит."
      },
      {
       "t": "milk",
       "why": "*milk* — неисчисляемое. Подходит."
      },
      {
       "t": "orange juice",
       "why": "*orange juice* — неисчисляемое. Подходит."
      },
      {
       "t": "orange",
       "ok": true,
       "why": "*orange* — апельсин, его можно посчитать: an orange, two oranges. А сок (orange juice) — нельзя."
      }
     ],
     "why": "Напитки не считают штуками, а апельсины — считают.",
     "retry": {
      "q": "Какое слово не такое, как остальные?",
      "cards": [
       {
        "t": "cheese",
        "why": "*cheese* — неисчисляемое. Подходит."
       },
       {
        "t": "butter",
        "why": "*butter* — неисчисляемое. Подходит."
       },
       {
        "t": "bread",
        "why": "*bread* — неисчисляемое. Подходит."
       },
       {
        "t": "salt",
        "why": "*salt* — неисчисляемое. Подходит."
       },
       {
        "t": "lemon",
        "ok": true,
        "why": "*lemon* — лимон, его можно посчитать: a lemon, two lemons."
       }
      ],
      "why": "cheese, butter, bread, salt не считают штуками, а лимоны — считают."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Неисчисляемые — без a / an и без -s. Исчисляемые после two, three, four… — с -s.",
   "items": [
    {
     "q": "We need ___ for the pancakes.",
     "opts": [
      {
       "t": "milk",
       "ok": true,
       "why": "*milk* — неисчисляемое: без a и без -s."
      },
      {
       "t": "a milk",
       "why": "Молоко штуками не считают — a / an не ставим: *milk*."
      },
      {
       "t": "milks",
       "why": "У неисчисляемых нет множественного числа: *milk*."
      }
     ],
     "retry": {
      "q": "Put ___ in the soup.",
      "opts": [
       {
        "t": "salt",
        "ok": true,
        "why": "*salt* — неисчисляемое: без a и без -s."
       },
       {
        "t": "a salt",
        "why": "Соль штуками не считают — a / an не ставим: *salt*."
       },
       {
        "t": "salts",
        "why": "У неисчисляемых нет множественного числа: *salt*."
       }
      ]
     }
    },
    {
     "q": "There are four ___ in the fridge.",
     "opts": [
      {
       "t": "eggs",
       "ok": true,
       "why": "Яйца считаем: four *eggs*."
      },
      {
       "t": "egg",
       "why": "После four нужно множественное число: *eggs*."
      },
      {
       "t": "cheese",
       "why": "*cheese* посчитать нельзя — «four cheese» не говорят. Считаем яйца: four *eggs*."
      }
     ],
     "retry": {
      "q": "I've got two ___ in my bag.",
      "opts": [
       {
        "t": "bananas",
        "ok": true,
        "why": "Бананы считаем: two *bananas*."
       },
       {
        "t": "banana",
        "why": "После two нужно множественное число: *bananas*."
       },
       {
        "t": "bread",
        "why": "*bread* посчитать нельзя — «two bread» не говорят. Считаем бананы: two *bananas*."
       }
      ]
     }
    },
    {
     "q": "It's very cold. Look at the ___ in the garden!",
     "opts": [
      {
       "t": "snow",
       "ok": true,
       "why": "*snow* — неисчисляемое: без -s."
      },
      {
       "t": "snows",
       "why": "Снег не считают штуками — без -s: *snow*."
      },
      {
       "t": "a snow",
       "why": "После the уже ничего не нужно, а a со снегом не бывает: the *snow*."
      }
     ],
     "retry": {
      "q": "Take an umbrella. Look at the ___!",
      "opts": [
       {
        "t": "rain",
        "ok": true,
        "why": "*rain* — неисчисляемое: без -s."
       },
       {
        "t": "rains",
        "why": "Дождь не считают штуками — без -s: *rain*."
       },
       {
        "t": "a rain",
        "why": "После the уже ничего не нужно, а a с дождём не бывает: the *rain*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что на завтрак?",
   "hint": "Неисчисляемые нельзя посчитать: сыр, масло, хлеб, сахар, напитки. Яблоко, лимон, помидор — исчисляемые.",
   "items": [
    {
     "task": "Нажми на всю еду и напитки, которые *нельзя посчитать* штуками.",
     "text": "In the morning I have bread with butter and cheese. My sister drinks milk, and my dad has coffee with sugar. I also eat an apple.",
     "ok": [
      5,
      7,
      9,
      13,
      18,
      20
     ],
     "notes": {
      "5": "*bread* — неисчисляемое.",
      "7": "*butter* — неисчисляемое.",
      "9": "*cheese* — неисчисляемое.",
      "13": "*milk* — напиток, неисчисляемое.",
      "18": "*coffee* — напиток, неисчисляемое.",
      "20": "*sugar* — неисчисляемое.",
      "25": "*apple* — исчисляемое: an apple, two apples."
     },
     "why": "bread, butter, cheese, milk, coffee, sugar — неисчисляемые. apple — исчисляемое (an apple).",
     "retry": {
      "task": "Нажми на всю еду и напитки, которые *нельзя посчитать* штуками.",
      "text": "Kate is making lemonade. She needs water, sugar and three lemons. Then she makes sandwiches with cheese and tomatoes.",
      "ok": [
       3,
       6,
       7,
       16
      ],
      "notes": {
       "3": "*lemonade* — напиток, неисчисляемое.",
       "6": "*water* — неисчисляемое.",
       "7": "*sugar* — неисчисляемое.",
       "10": "*lemons* — исчисляемое: three lemons.",
       "14": "*sandwiches* — исчисляемое: one sandwich, two sandwiches.",
       "16": "*cheese* — неисчисляемое.",
       "18": "*tomatoes* — исчисляемое: one tomato, two tomatoes."
      },
      "why": "lemonade, water, sugar, cheese — неисчисляемые. lemons, sandwiches, tomatoes — исчисляемые, у них есть -s."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово в нужной форме",
   "say": "Иногда слово не меняется — подумай, можно ли его посчитать.",
   "hint": "Исчисляемое после two, three… — с -s / -es. Неисчисляемое не меняется никогда.",
   "items": [
    {
     "q": "We need four ___ for the salad. (tomato)",
     "answers": [
      "tomatoes"
     ],
     "why": "Помидоры считаем, их четыре: *tomatoes* (на -o — -es).",
     "wrong": [
      {
       "a": [
        "tomato"
       ],
       "why": "После four нужно множественное число: *tomatoes*."
      },
      {
       "a": [
        "tomatos"
       ],
       "why": "tomato — на -o, добавляем -es: *tomatoes*."
      }
     ],
     "other": "Помидоры можно посчитать. Как будет «четыре помидора»?",
     "retry": {
      "q": "Mum bought five ___ for dinner. (potato)",
      "answers": [
       "potatoes"
      ],
      "why": "Картофелины считаем, их пять: *potatoes* (на -o — -es).",
      "wrong": [
       {
        "a": [
         "potato"
        ],
        "why": "После five нужно множественное число: *potatoes*."
       },
       {
        "a": [
         "potatos"
        ],
        "why": "potato — на -o, добавляем -es: *potatoes*."
       }
      ],
      "other": "Картофелины можно посчитать. Как будет «пять картофелин»?"
     }
    },
    {
     "q": "I don't like ___ in my tea. (sugar)",
     "answers": [
      "sugar"
     ],
     "why": "*sugar* — неисчисляемое, слово не меняется.",
     "wrong": [
      {
       "a": [
        "sugars"
       ],
       "why": "Сахар не считают штуками — без -s: *sugar*."
      },
      {
       "a": [
        "a sugar"
       ],
       "why": "С неисчисляемыми a не ставим: *sugar*."
      }
     ],
     "other": "Сахар можно посчитать штуками?",
     "retry": {
      "q": "Do you want ___ in your coffee? (milk)",
      "answers": [
       "milk"
      ],
      "why": "*milk* — неисчисляемое, слово не меняется.",
      "wrong": [
       {
        "a": [
         "milks"
        ],
        "why": "Молоко не считают штуками — без -s: *milk*."
       },
       {
        "a": [
         "a milk"
        ],
        "why": "С неисчисляемыми a не ставим: *milk*."
       }
      ],
      "other": "Молоко можно посчитать штуками?"
     }
    },
    {
     "q": "___ is cold and white. (snow)",
     "answers": [
      "snow"
     ],
     "why": "*Snow* — неисчисляемое: без a и без -s.",
     "wrong": [
      {
       "a": [
        "snows"
       ],
       "why": "Снег не считают штуками — без -s: *Snow*."
      },
      {
       "a": [
        "a snow"
       ],
       "why": "С неисчисляемыми a не ставим: *Snow*."
      }
     ],
     "other": "Снег можно посчитать штуками?",
     "retry": {
      "q": "___ is good for plants. (rain)",
      "answers": [
       "rain"
      ],
      "why": "*Rain* — неисчисляемое: без a и без -s.",
      "wrong": [
       {
        "a": [
         "rains"
        ],
        "why": "Дождь не считают штуками — без -s: *Rain*."
       },
       {
        "a": [
         "a rain"
        ],
        "why": "С неисчисляемыми a не ставим: *Rain*."
       }
      ],
      "other": "Дождь можно посчитать штуками?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Печём блины",
   "hint": "Исчисляемые: a / an или -s (eggs, bananas). Неисчисляемые: без a / an и без -s (sugar, orange juice).",
   "items": [
    {
     "names": [
      "Dad",
      "Ann"
     ],
     "scene": "Анна и папа собираются печь блины и проверяют, что нужно.",
     "lines": [
      {
       "who": 0,
       "t": "Let's make pancakes! What do we need?"
      },
      {
       "who": 1,
       "t": "We need milk and three ___.",
       "opts": [
        {
         "t": "eggs",
         "ok": true,
         "why": "Яйца считаем: three *eggs*."
        },
        {
         "t": "egg",
         "why": "После three нужно множественное число: *eggs*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. What else?"
      },
      {
       "who": 1,
       "t": "And ___ too. Pancakes are sweet!",
       "opts": [
        {
         "t": "sugar",
         "ok": true,
         "why": "*sugar* — неисчисляемое: без a и без -s."
        },
        {
         "t": "sugars",
         "why": "Сахар не считают штуками — без -s: *sugar*."
        },
        {
         "t": "a sugar",
         "why": "С неисчисляемыми a не ставим: *sugar*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Shall we put fruit on top?"
      },
      {
       "who": 1,
       "t": "Yes, two ___!",
       "opts": [
        {
         "t": "bananas",
         "ok": true,
         "why": "Бананы считаем: two *bananas*."
        },
        {
         "t": "banana",
         "why": "После two нужно множественное число: *bananas*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what do you want to drink?"
      },
      {
       "who": 1,
       "t": "___, please. It's my favourite!",
       "opts": [
        {
         "t": "Orange juice",
         "ok": true,
         "why": "Сок — неисчисляемое: без a и без -s."
        },
        {
         "t": "Orange juices",
         "why": "Сок не считают штуками — без -s: *orange juice*."
        }
       ]
      }
     ],
     "why": "eggs, bananas — исчисляемые, с -s; sugar, orange juice — неисчисляемые.",
     "retry": {
      "names": [
       "Dad",
       "Ann"
      ],
      "scene": "Анна и папа делают бутерброды для пикника.",
      "lines": [
       {
        "who": 0,
        "t": "What do we need for the sandwiches?"
       },
       {
        "who": 1,
        "t": "Bread and ___.",
        "opts": [
         {
          "t": "butter",
          "ok": true,
          "why": "*butter* — неисчисляемое: без a и без -s."
         },
         {
          "t": "butters",
          "why": "Масло не считают штуками — без -s: *butter*."
         },
         {
          "t": "a butter",
          "why": "С неисчисляемыми a не ставим: *butter*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what do you want in them?"
       },
       {
        "who": 1,
        "t": "Cheese and two ___.",
        "opts": [
         {
          "t": "tomatoes",
          "ok": true,
          "why": "Помидоры считаем: two *tomatoes*."
         },
         {
          "t": "tomato",
          "why": "После two нужно множественное число: *tomatoes*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's take some fruit too."
       },
       {
        "who": 1,
        "t": "Yes, four ___!",
        "opts": [
         {
          "t": "apples",
          "ok": true,
          "why": "Яблоки считаем: four *apples*."
         },
         {
          "t": "apple",
          "why": "После four нужно множественное число: *apples*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And to drink?"
       },
       {
        "who": 1,
        "t": "___. It's hot today!",
        "opts": [
         {
          "t": "Lemonade",
          "ok": true,
          "why": "Напиток — неисчисляемое: без a и без -s."
         },
         {
          "t": "Lemonades",
          "why": "Лимонад не считают штуками — без -s: *lemonade*."
         }
        ]
       }
      ],
      "why": "tomatoes, apples — исчисляемые, с -s; butter, lemonade — неисчисляемые."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или с ошибкой?",
   "hint": "Неисчисляемые (milk, rice, snow, bread) — без a / an и без -s. Исчисляемые после числа — с -s.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "There's butter on the table.",
       "ok": true,
       "why": "Здесь всё верно: *butter* — без a.",
       "brief": "butter — без a."
      },
      {
       "s": "We need two milks.",
       "ok": false,
       "why": "Молоко штуками не считают: We need milk.",
       "brief": "milk — без -s."
      },
      {
       "s": "Can I have an apple?",
       "ok": true,
       "why": "Здесь всё верно: яблоко считаем — *an apple*.",
       "brief": "an apple — можно."
      },
      {
       "s": "I don't like rices.",
       "ok": false,
       "why": "*rice* — неисчисляемое: I don't like rice.",
       "brief": "rice — без -s."
      },
      {
       "s": "There is a snow in the garden.",
       "ok": false,
       "why": "*snow* — неисчисляемое, без a: There is snow in the garden.",
       "brief": "snow — без a."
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
        "s": "Put salt in the soup.",
        "ok": true,
        "why": "Здесь всё верно: *salt* — без a и без -s.",
        "brief": "salt — без a."
       },
       {
        "s": "We've got five lemon.",
        "ok": false,
        "why": "Лимоны считаем, после five — -s: We've got five lemons.",
        "brief": "five lemons."
       },
       {
        "s": "I'd like a sandwich.",
        "ok": true,
        "why": "Здесь всё верно: бутерброд считаем — *a sandwich*.",
        "brief": "a sandwich — можно."
       },
       {
        "s": "There is a bread on the table.",
        "ok": false,
        "why": "*bread* — неисчисляемое, без a: There is bread on the table.",
        "brief": "bread — без a."
       },
       {
        "s": "Rain is good for the garden.",
        "ok": true,
        "why": "Здесь всё верно: *rain* — без a и без -s.",
        "brief": "rain — без a."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переведи на английский",
   "hint": "Сыр, масло, хлеб, сахар — неисчисляемые: без a и без -s. Помидоры, апельсины считаем: two tomatoes, three oranges.",
   "items": [
    {
     "src": "Мне нужны сыр и два помидора.",
     "task": "Переведи. Начни с *I need…*",
     "answers": [
      "I need cheese and two tomatoes.",
      "I need two tomatoes and cheese."
     ],
     "why": "*cheese* — неисчисляемое, без a; помидоры считаем: two *tomatoes*.",
     "wrong": [
      {
       "a": [
        "I need a cheese and two tomatoes.",
        "I need two tomatoes and a cheese."
       ],
       "why": "С неисчисляемым cheese a не ставим."
      },
      {
       "a": [
        "I need cheese and two tomato.",
        "I need cheese and two tomatos."
       ],
       "why": "После two — множественное число: *tomatoes*."
      },
      {
       "a": [
        "I need cheeses and two tomatoes."
       ],
       "why": "У cheese здесь нет множественного числа: *cheese*."
      }
     ],
     "other": "Образец: I need … and two …",
     "retry": {
      "src": "Нам нужны масло и три апельсина.",
      "task": "Переведи. Начни с *We need…*",
      "answers": [
       "We need butter and three oranges.",
       "We need three oranges and butter."
      ],
      "why": "*butter* — неисчисляемое, без a; апельсины считаем: three *oranges*.",
      "wrong": [
       {
        "a": [
         "We need a butter and three oranges.",
         "We need three oranges and a butter."
        ],
        "why": "С неисчисляемым butter a не ставим."
       },
       {
        "a": [
         "We need butter and three orange."
        ],
        "why": "После three — множественное число: *oranges*."
       },
       {
        "a": [
         "We need butters and three oranges."
        ],
        "why": "У butter нет множественного числа: *butter*."
       }
      ],
      "other": "Образец: We need … and three …"
     }
    },
    {
     "src": "There is an apple in the bag.",
     "task": "Скажи, что яблок три (*three*).",
     "answers": [
      "There are three apples in the bag."
     ],
     "why": "Яблок три — множественное число: There are three *apples*.",
     "wrong": [
      {
       "a": [
        "There are three apple in the bag."
       ],
       "why": "После three — -s: *apples*."
      },
      {
       "a": [
        "There is three apples in the bag."
       ],
       "why": "Яблок много — There *are*."
      }
     ],
     "other": "Образец: There are three … in the bag.",
     "retry": {
      "src": "There is a lemon on the table.",
      "task": "Скажи, что лимонов два (*two*).",
      "answers": [
       "There are two lemons on the table."
      ],
      "why": "Лимонов два — множественное число: There are two *lemons*.",
      "wrong": [
       {
        "a": [
         "There are two lemon on the table."
        ],
        "why": "После two — -s: *lemons*."
       },
       {
        "a": [
         "There is two lemons on the table."
        ],
        "why": "Лимонов много — There *are*."
       }
      ],
      "other": "Образец: There are two … on the table."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Неисчисляемое — без a / an и без -s. Исчисляемое в ед. ч. — с a / an.",
   "items": [
    {
     "ru": "Можно мне апельсиновый сок и банан?",
     "words": [
      "can",
      "I",
      "have",
      "orange",
      "juice",
      "and",
      "a",
      "banana"
     ],
     "extra": [
      "juices"
     ],
     "extraWhy": {
      "juices": "Сок не считают штуками: *orange juice*, без -s."
     },
     "answer": "Can I have orange juice and a banana?",
     "why": "Сок — без a; банан — *a banana*.",
     "other": "Начни с Can I have …",
     "alt": [
      "Can I have a banana and orange juice?"
     ],
     "retry": {
      "ru": "Можно мне чай и бутерброд?",
      "words": [
       "can",
       "I",
       "have",
       "tea",
       "and",
       "a",
       "sandwich"
      ],
      "extra": [
       "teas"
      ],
      "extraWhy": {
       "teas": "Чай не считают штуками: *tea*, без -s."
      },
      "answer": "Can I have tea and a sandwich?",
      "why": "Чай — без a; бутерброд — *a sandwich*.",
      "other": "Начни с Can I have …",
      "alt": [
       "Can I have a sandwich and tea?"
      ]
     }
    },
    {
     "ru": "В холодильнике есть сыр и четыре яйца.",
     "words": [
      "there",
      "is",
      "cheese",
      "and",
      "four",
      "eggs",
      "in",
      "the",
      "fridge"
     ],
     "extra": [
      "a"
     ],
     "extraWhy": {
      "a": "С неисчисляемым cheese a не ставим."
     },
     "answer": "There is cheese and four eggs in the fridge.",
     "why": "*cheese* — без a; яйца считаем: four *eggs*.",
     "other": "Начни с There is cheese …",
     "retry": {
      "ru": "На столе есть хлеб и два лимона.",
      "words": [
       "there",
       "is",
       "bread",
       "and",
       "two",
       "lemons",
       "on",
       "the",
       "table"
      ],
      "extra": [
       "breads"
      ],
      "extraWhy": {
       "breads": "Хлеб не считают штуками: *bread*, без -s."
      },
      "answer": "There is bread and two lemons on the table.",
      "why": "*bread* — без -s; лимоны считаем: two *lemons*.",
      "other": "Начни с There is bread …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь каждое существительное: можно посчитать? После числа — -s. Нельзя — без -s.",
   "items": [
    {
     "s": "We need sugars and six eggs for the cake.",
     "bad": 2,
     "fix": [
      "sugar"
     ],
     "why": "*sugar* — неисчисляемое, без -s.",
     "wrong": [
      {
       "a": [
        "a sugar"
       ],
       "why": "С неисчисляемыми a не ставим: *sugar*."
      }
     ],
     "retry": {
      "s": "I put butters on my bread.",
      "bad": 2,
      "fix": [
       "butter"
      ],
      "why": "*butter* — неисчисляемое, без -s.",
      "wrong": [
       {
        "a": [
         "a butter"
        ],
        "why": "С неисчисляемыми a не ставим: *butter*."
       }
      ]
     }
    },
    {
     "s": "There are three banana in the bowl.",
     "bad": 3,
     "fix": [
      "bananas"
     ],
     "why": "Бананы считаем, после three — -s: *bananas*.",
     "wrong": [
      {
       "a": [
        "banana's"
       ],
       "why": "Апостроф здесь не нужен: просто *bananas*."
      }
     ],
     "retry": {
      "s": "I've got two orange in my bag.",
      "bad": 3,
      "fix": [
       "oranges"
      ],
      "why": "Апельсины считаем, после two — -s: *oranges*.",
      "wrong": [
       {
        "a": [
         "orange's"
        ],
        "why": "Апостроф здесь не нужен: просто *oranges*."
       }
      ]
     }
    }
   ]
  }
 ]
};
