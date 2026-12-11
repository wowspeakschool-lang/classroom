/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-countable-uncountable",
 "grade": 11,
 "group": "10+",
 "module": "Module 8 · Travel",
 "topic": "Countable / Uncountable nouns",
 "title": "Исчисляемые и неисчисляемые: two pens / bread, milk",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "*Исчисляемые* — то, что можно посчитать поштучно: a pen — two pen{o:s}. *Неисчисляемые* — вещества, жидкости и еда, которую не считают поштучно: sugar, bread, milk. У них {r:нет} множественного числа.",
  "table": {
   "head": [
    "",
    "Исчисляемые",
    "Неисчисляемые"
   ],
   "rows": [
    [
     "Что это",
     "предметы: ручка,\nяблоко, бутерброд",
     "вещества, жидкости,\nеда без формы"
    ],
    [
     "Один",
     "{b:a} pen, {b:an} egg\nручка, яйцо",
     "sugar, bread\nсахар, хлеб\n(без a)"
    ],
    [
     "Много",
     "two pen{o:s}, six egg{o:s}\nдве ручки, шесть яиц",
     "*без -s*:\nsome bread — немного хлеба"
    ],
    [
     "С числом\n(one, two…)",
     "{g:three} sandwich{o:es}\nтри бутерброда",
     "{r:нельзя}: two breads"
    ]
   ]
  },
  "tables": [
   {
    "title": "Неисчисляемые: еда и жидкости",
    "head": [
     "Еда",
     "Жидкости и не только"
    ],
    "rows": [
     [
      "bread — хлеб\nbutter — сливочное масло\nflour — мука",
      "milk — молоко\nwater — вода\noil — растительное масло"
     ],
     [
      "meat — мясо\nrice — рис\nsugar — сахар",
      "air — воздух\noxygen — кислород\nblood — кровь"
     ],
     [
      "cheese — сыр\ncorn — кукуруза\nhoney — мёд",
      "{p:Все они — без -s:}\nsome milk, some rice"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We need two breads.",
    "good": "We need some bread.",
    "why": "bread — неисчисляемое: без -s и без числа."
   },
   {
    "bad": "Can you buy some milks?",
    "good": "Can you buy some milk?",
    "why": "milk — жидкость, неисчисляемое: без *-s*."
   },
   {
    "bad": "I bought three egg.",
    "good": "I bought three eggs.",
    "why": "Исчисляемое после числа — во мн. ч.: egg*s*."
   }
  ],
  "remember": "Можно сказать *one, two, three…*? — исчисляемое, во мн. ч. с {o:-s}. Нельзя — неисчисляемое, всегда {r:без -s}.",
  "note": "Посчитать неисчисляемое можно только упаковками: a bottle of water, a loaf of bread — об этом отдельный урок.",
  "examples": [
   {
    "en": "We need six eggs and some flour for the pancakes.",
    "ru": "Для блинов нам нужны шесть яиц и немного муки."
   },
   {
    "en": "I've made four sandwiches for the trip.",
    "ru": "Я сделал четыре бутерброда в дорогу."
   },
   {
    "en": "There's some milk and butter in the fridge.",
    "ru": "В холодильнике есть немного молока и масла."
   },
   {
    "en": "The air in the mountains is so fresh!",
    "ru": "В горах такой свежий воздух!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Разложи по столбикам",
   "hint": "Можно посчитать поштучно (one, two, three…) — исчисляемое. Вещество, еда без формы, жидкость — неисчисляемое.",
   "items": [
    {
     "cols": [
      "Исчисляемые",
      "Неисчисляемые"
     ],
     "why": "Исчисляемые можно посчитать: two apples, six eggs. Неисчисляемые — нет: bread, milk.",
     "cards": [
      {
       "t": "apple",
       "c": 0,
       "why": "Можно посчитать: one apple, two apples."
      },
      {
       "t": "bread",
       "c": 1,
       "why": "Хлеб — вещество: some bread, без -s."
      },
      {
       "t": "egg",
       "c": 0,
       "why": "Можно посчитать: six eggs."
      },
      {
       "t": "milk",
       "c": 1,
       "why": "Жидкость — неисчисляемое: some milk."
      },
      {
       "t": "sandwich",
       "c": 0,
       "why": "Можно посчитать: two sandwiches."
      },
      {
       "t": "flour",
       "c": 1,
       "why": "Мука — вещество: some flour."
      },
      {
       "t": "tomato",
       "c": 0,
       "why": "Можно посчитать: three tomatoes."
      },
      {
       "t": "butter",
       "c": 1,
       "why": "Масло — вещество: some butter."
      }
     ],
     "retry": {
      "cols": [
       "Исчисляемые",
       "Неисчисляемые"
      ],
      "why": "Исчисляемые можно посчитать: two bananas, five potatoes. Неисчисляемые — нет: rice, water.",
      "cards": [
       {
        "t": "banana",
        "c": 0,
        "why": "Можно посчитать: two bananas."
       },
       {
        "t": "rice",
        "c": 1,
        "why": "Рис — неисчисляемое: some rice."
       },
       {
        "t": "potato",
        "c": 0,
        "why": "Можно посчитать: five potatoes."
       },
       {
        "t": "water",
        "c": 1,
        "why": "Жидкость — неисчисляемое: some water."
       },
       {
        "t": "biscuit",
        "c": 0,
        "why": "Можно посчитать: three biscuits."
       },
       {
        "t": "meat",
        "c": 1,
        "why": "Мясо — вещество: some meat."
       },
       {
        "t": "carrot",
        "c": 0,
        "why": "Можно посчитать: two carrots."
       },
       {
        "t": "oil",
        "c": 1,
        "why": "Жидкость — неисчисляемое: some oil."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "hint": "Неисчисляемое — без -s и без a. Исчисляемое после числа — во мн. ч. (-s, -es).",
   "items": [
    {
     "q": "We need some ___ for the sandwiches.",
     "opts": [
      {
       "t": "bread",
       "ok": true,
       "why": "bread — неисчисляемое: some *bread*, без -s."
      },
      {
       "t": "breads",
       "why": "bread — неисчисляемое, у него нет мн. ч.: some *bread*."
      },
      {
       "t": "a bread",
       "why": "bread — неисчисляемое, a не ставят: some *bread*."
      }
     ],
     "retry": {
      "q": "Let's buy some ___ for the pancakes.",
      "opts": [
       {
        "t": "flour",
        "ok": true,
        "why": "flour — неисчисляемое: some *flour*, без -s."
       },
       {
        "t": "flours",
        "why": "flour — неисчисляемое, у него нет мн. ч.: some *flour*."
       },
       {
        "t": "a flour",
        "why": "flour — неисчисляемое, a не ставят: some *flour*."
       }
      ]
     }
    },
    {
     "q": "I bought three ___ at the market.",
     "opts": [
      {
       "t": "apples",
       "ok": true,
       "why": "apple — исчисляемое, после three — мн. ч.: three *apples*."
      },
      {
       "t": "apple",
       "why": "После three исчисляемое стоит во мн. ч.: three *apples*."
      },
      {
       "t": "an apples",
       "why": "an — только с одним предметом. После three — просто *apples*."
      }
     ],
     "retry": {
      "q": "She ate two ___ for lunch.",
      "opts": [
       {
        "t": "sandwiches",
        "ok": true,
        "why": "sandwich — исчисляемое, после two — мн. ч.: two *sandwiches*."
       },
       {
        "t": "sandwich",
        "why": "После two исчисляемое стоит во мн. ч.: two *sandwiches*."
       },
       {
        "t": "sandwichs",
        "why": "После -ch добавляют -es: *sandwiches*."
       }
      ]
     }
    },
    {
     "q": "Can I have a glass of ___, please?",
     "opts": [
      {
       "t": "water",
       "ok": true,
       "why": "water — жидкость, неисчисляемое: a glass of *water*."
      },
      {
       "t": "waters",
       "why": "water — неисчисляемое, без -s: a glass of *water*."
      },
      {
       "t": "a water",
       "why": "water — неисчисляемое, a не ставят: a glass of *water*."
      }
     ],
     "retry": {
      "q": "Could you pass me the ___, please? I'd like some on my toast.",
      "opts": [
       {
        "t": "butter",
        "ok": true,
        "why": "butter — неисчисляемое: the *butter*, some on my toast."
       },
       {
        "t": "butters",
        "why": "butter — неисчисляемое, без -s: the *butter*."
       },
       {
        "t": "a butter",
        "why": "butter — неисчисляемое, a не ставят: the *butter*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди неисчисляемые",
   "hint": "Неисчисляемые — вещества, еда без формы и жидкости. У них нет -s.",
   "items": [
    {
     "task": "Нажми на все неисчисляемые существительные.",
     "text": "We're going camping this weekend, so Mum made a list. We need bread, butter and six eggs. We also need some rice, three tomatoes and two bottles of water. Don't forget the sugar and some apples!",
     "ok": [
      12,
      13,
      21,
      28,
      32
     ],
     "notes": {
      "16": "eggs — исчисляемое: six eggs.",
      "23": "tomatoes — исчисляемое: three tomatoes.",
      "26": "bottles — исчисляемое: two bottles (а вот water — неисчисляемое).",
      "35": "apples — исчисляемое: some apples."
     },
     "why": "Неисчисляемые: bread, butter, rice, water, sugar. Исчисляемые (eggs, tomatoes, bottles, apples) стоят во мн. ч. с -s.",
     "retry": {
      "task": "Нажми на все неисчисляемые существительные.",
      "text": "At the hotel breakfast there was fresh bread, cheese and jam. I had two sandwiches, a glass of milk and some honey. My brother ate three bananas and a big bowl of rice!",
      "ok": [
       7,
       8,
       10,
       18,
       21,
       32
      ],
      "notes": {
       "14": "sandwiches — исчисляемое: two sandwiches.",
       "26": "bananas — исчисляемое: three bananas."
      },
      "why": "Неисчисляемые: bread, cheese, jam, milk, honey, rice. Исчисляемые (sandwiches, bananas) стоят во мн. ч. с -s."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово в нужной форме",
   "hint": "Исчисляемое после числа — с -s (-es). Неисчисляемое — всегда без -s.",
   "items": [
    {
     "q": "We need six ___ (egg) for the cake.",
     "answers": [
      "eggs"
     ],
     "why": "egg — исчисляемое, после six — мн. ч.: *eggs*.",
     "wrong": [
      {
       "a": [
        "egg"
       ],
       "why": "После six исчисляемое стоит во мн. ч.: six *eggs*."
      }
     ],
     "other": "Исчисляемое после числа — с -s.",
     "retry": {
      "q": "Buy five ___ (potato), please.",
      "answers": [
       "potatoes"
      ],
      "why": "potato — исчисляемое, после five — мн. ч.: *potatoes* (с -es).",
      "wrong": [
       {
        "a": [
         "potato"
        ],
        "why": "После five исчисляемое стоит во мн. ч.: *potatoes*."
       },
       {
        "a": [
         "potatos"
        ],
        "why": "После -o здесь добавляют -es: *potatoes*."
       }
      ],
      "other": "Исчисляемое после числа — с -s / -es."
     }
    },
    {
     "q": "Let's cook some ___ (rice) for dinner.",
     "answers": [
      "rice"
     ],
     "why": "rice — неисчисляемое: some *rice*, без -s.",
     "wrong": [
      {
       "a": [
        "rices"
       ],
       "why": "rice — неисчисляемое, мн. ч. у него нет: some *rice*."
      }
     ],
     "other": "Неисчисляемое — без -s.",
     "retry": {
      "q": "There's some ___ (butter) in the fridge.",
      "answers": [
       "butter"
      ],
      "why": "butter — неисчисляемое: some *butter*, без -s.",
      "wrong": [
       {
        "a": [
         "butters"
        ],
        "why": "butter — неисчисляемое, мн. ч. у него нет: some *butter*."
       }
      ],
      "other": "Неисчисляемое — без -s."
     }
    },
    {
     "q": "I've made four ___ (sandwich) for the trip.",
     "answers": [
      "sandwiches"
     ],
     "why": "sandwich — исчисляемое, после four — мн. ч.: *sandwiches* (после -ch — -es).",
     "wrong": [
      {
       "a": [
        "sandwich"
       ],
       "why": "После four исчисляемое стоит во мн. ч.: *sandwiches*."
      },
      {
       "a": [
        "sandwichs"
       ],
       "why": "После -ch добавляют -es: *sandwiches*."
      }
     ],
     "other": "Исчисляемое после числа — с -s / -es.",
     "retry": {
      "q": "She bought three ___ (orange) at the market.",
      "answers": [
       "oranges"
      ],
      "why": "orange — исчисляемое, после three — мн. ч.: *oranges*.",
      "wrong": [
       {
        "a": [
         "orange"
        ],
        "why": "После three исчисляемое стоит во мн. ч.: *oranges*."
       }
      ],
      "other": "Исчисляемое после числа — с -s."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Можно посчитать поштучно? Тогда исчисляемое. Вещество или жидкость — неисчисляемое.",
   "items": [
    {
     "q": "Три слова — неисчисляемые, одно — исчисляемое. Найди его.",
     "cards": [
      {
       "t": "flour",
       "why": "Неисчисляемое: мука — вещество."
      },
      {
       "t": "milk",
       "why": "Неисчисляемое: молоко — жидкость."
      },
      {
       "t": "sandwich",
       "ok": true,
       "why": "Лишнее: бутерброды можно посчитать — two sandwiches."
      },
      {
       "t": "butter",
       "why": "Неисчисляемое: масло — вещество."
      }
     ],
     "why": "flour, milk, butter — неисчисляемые; sandwich — исчисляемое.",
     "retry": {
      "q": "Три слова — неисчисляемые, одно — исчисляемое. Найди его.",
      "cards": [
       {
        "t": "rice",
        "why": "Неисчисляемое: some rice."
       },
       {
        "t": "egg",
        "ok": true,
        "why": "Лишнее: яйца можно посчитать — six eggs."
       },
       {
        "t": "sugar",
        "why": "Неисчисляемое: some sugar."
       },
       {
        "t": "oil",
        "why": "Неисчисляемое: растительное масло — жидкость."
       }
      ],
      "why": "rice, sugar, oil — неисчисляемые; egg — исчисляемое."
     }
    },
    {
     "q": "Три слова — исчисляемые, одно — неисчисляемое. Найди его.",
     "cards": [
      {
       "t": "tomato",
       "why": "Исчисляемое: three tomatoes."
      },
      {
       "t": "bread",
       "ok": true,
       "why": "Лишнее: bread — неисчисляемое, some bread (не breads)."
      },
      {
       "t": "potato",
       "why": "Исчисляемое: five potatoes."
      },
      {
       "t": "biscuit",
       "why": "Исчисляемое: two biscuits."
      }
     ],
     "why": "tomato, potato, biscuit — исчисляемые; bread — неисчисляемое.",
     "retry": {
      "q": "Три слова — исчисляемые, одно — неисчисляемое. Найди его.",
      "cards": [
       {
        "t": "banana",
        "why": "Исчисляемое: two bananas."
       },
       {
        "t": "onion",
        "why": "Исчисляемое: three onions."
       },
       {
        "t": "meat",
        "ok": true,
        "why": "Лишнее: meat — неисчисляемое, some meat (не meats)."
       },
       {
        "t": "carrot",
        "why": "Исчисляемое: four carrots."
       }
      ],
      "why": "banana, onion, carrot — исчисляемые; meat — неисчисляемое."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Покупки для пикника",
   "hint": "Исчисляемое после числа или some — во мн. ч. Неисчисляемое — без -s и без a.",
   "items": [
    {
     "names": [
      "Mia",
      "Ben"
     ],
     "scene": "Mia and Ben are on a trip. They are buying food for a picnic.",
     "lines": [
      {
       "who": 1,
       "t": "OK, what do we need?"
      },
      {
       "who": 0,
       "t": "Let's get some ___ for sandwiches.",
       "opts": [
        {
         "t": "bread",
         "ok": true,
         "why": "bread — неисчисляемое: some *bread*."
        },
        {
         "t": "breads",
         "why": "У bread нет мн. ч.: some *bread*."
        },
        {
         "t": "a bread",
         "why": "bread — неисчисляемое, a не ставят: some *bread*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And some cheese. What about fruit?"
      },
      {
       "who": 0,
       "t": "Six ___, please. They look nice!",
       "opts": [
        {
         "t": "apples",
         "ok": true,
         "why": "После six исчисляемое — во мн. ч.: six *apples*."
        },
        {
         "t": "apple",
         "why": "После six исчисляемое стоит во мн. ч.: six *apples*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We need something to drink too."
      },
      {
       "who": 0,
       "t": "Let's take two bottles of ___.",
       "opts": [
        {
         "t": "water",
         "ok": true,
         "why": "water — неисчисляемое: two bottles of *water*."
        },
        {
         "t": "waters",
         "why": "water — неисчисляемое, без -s. Считаем бутылки: two bottles of *water*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. And some ___ — I love them!",
       "opts": [
        {
         "t": "biscuits",
         "ok": true,
         "why": "«I love *them*» — их много, исчисляемое во мн. ч.: some *biscuits*."
        },
        {
         "t": "biscuit",
         "why": "biscuit — исчисляемое; some + исчисляемое — во мн. ч.: some *biscuits*."
        }
       ]
      }
     ],
     "why": "Исчисляемое во мн. ч. — с -s; неисчисляемое (bread, water) — всегда без -s.",
     "retry": {
      "names": [
       "Anna",
       "Dad"
      ],
      "scene": "Anna and her dad are making a shopping list for a camping trip.",
      "lines": [
       {
        "who": 0,
        "t": "We need some ___ for pancakes.",
        "opts": [
         {
          "t": "flour",
          "ok": true,
          "why": "flour — неисчисляемое: some *flour*."
         },
         {
          "t": "flours",
          "why": "У flour нет мн. ч.: some *flour*."
         },
         {
          "t": "a flour",
          "why": "flour — неисчисляемое, a не ставят: some *flour*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And we need four ___ too.",
        "opts": [
         {
          "t": "eggs",
          "ok": true,
          "why": "После four исчисляемое — во мн. ч.: four *eggs*."
         },
         {
          "t": "egg",
          "why": "После four исчисляемое стоит во мн. ч.: four *eggs*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes. And some ___ — there's none at home.",
        "opts": [
         {
          "t": "milk",
          "ok": true,
          "why": "milk — неисчисляемое: some *milk*."
         },
         {
          "t": "milks",
          "why": "milk — жидкость, без -s: some *milk*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let's buy some ___ too. We can make a salad.",
        "opts": [
         {
          "t": "tomatoes",
          "ok": true,
          "why": "tomato — исчисляемое, some + мн. ч.: some *tomatoes*."
         },
         {
          "t": "tomato",
          "why": "tomato — исчисляемое; some + исчисляемое — во мн. ч.: some *tomatoes*."
         }
        ]
       }
      ],
      "why": "Исчисляемое во мн. ч. — с -s; неисчисляемое (flour, milk) — всегда без -s."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли составлено предложение?",
   "hint": "Есть ли у слова -s? Неисчисляемое — без -s; исчисляемое после числа — с -s.",
   "items": [
    {
     "q": "Оцени каждое предложение.",
     "labels": [
      "Правильно",
      "Есть ошибка"
     ],
     "rows": [
      {
       "s": "I'd like some rice, please.",
       "ok": true,
       "why": "Верно: rice — неисчисляемое, без -s.",
       "brief": "rice — без -s."
      },
      {
       "s": "We need two breads for the picnic.",
       "ok": false,
       "why": "bread — неисчисляемое: some bread, без -s и без числа.",
       "brief": "Да: some bread."
      },
      {
       "s": "There are five sandwiches in my bag.",
       "ok": true,
       "why": "Верно: sandwich — исчисляемое, five sandwiches.",
       "brief": "five sandwiches."
      },
      {
       "s": "Can you buy some milks?",
       "ok": false,
       "why": "milk — неисчисляемое: some milk.",
       "brief": "Да: some milk."
      },
      {
       "s": "She bought six oranges.",
       "ok": true,
       "why": "Верно: orange — исчисляемое, six oranges.",
       "brief": "six oranges."
      },
      {
       "s": "We need some flours for the cake.",
       "ok": false,
       "why": "flour — неисчисляемое: some flour.",
       "brief": "Да: some flour."
      }
     ],
     "why": "Неисчисляемые (rice, bread, milk, flour) — без -s; исчисляемые после числа — с -s.",
     "retry": {
      "q": "Оцени каждое предложение.",
      "labels": [
       "Правильно",
       "Есть ошибка"
      ],
      "rows": [
       {
        "s": "I'd like some water, please.",
        "ok": true,
        "why": "Верно: water — неисчисляемое, без -s.",
        "brief": "water — без -s."
       },
       {
        "s": "We cooked some rices for dinner.",
        "ok": false,
        "why": "rice — неисчисляемое: some rice.",
        "brief": "Да: some rice."
       },
       {
        "s": "He ate three bananas.",
        "ok": true,
        "why": "Верно: banana — исчисляемое, three bananas.",
        "brief": "three bananas."
       },
       {
        "s": "I need two tomato for the salad.",
        "ok": false,
        "why": "После two исчисляемое — во мн. ч.: two tomatoes.",
        "brief": "Да: two tomatoes."
       },
       {
        "s": "Can I have some bread?",
        "ok": true,
        "why": "Верно: bread — неисчисляемое, без -s.",
        "brief": "bread — без -s."
       },
       {
        "s": "Put the butters in the fridge.",
        "ok": false,
        "why": "butter — неисчисляемое: the butter.",
        "brief": "Да: the butter."
       }
      ],
      "why": "Неисчисляемые (water, rice, bread, butter) — без -s; исчисляемые после числа — с -s."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Еда и не только",
   "hint": "Все слова справа — неисчисляемые: без -s и без a.",
   "items": [
    {
     "pairs": [
      {
       "l": "мука",
       "r": "flour",
       "why": "flour — мука. Неисчисляемое: some flour."
      },
      {
       "l": "сливочное масло",
       "r": "butter",
       "why": "butter — сливочное масло. Неисчисляемое: some butter."
      },
      {
       "l": "кислород",
       "r": "oxygen",
       "why": "oxygen — кислород. Неисчисляемое, без -s."
      },
      {
       "l": "кукуруза",
       "r": "corn",
       "why": "corn — кукуруза (зерно). Неисчисляемое: some corn."
      },
      {
       "l": "воздух",
       "r": "air",
       "why": "air — воздух. Неисчисляемое: fresh air."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "хлеб",
        "r": "bread",
        "why": "bread — хлеб. Неисчисляемое: some bread."
       },
       {
        "l": "мясо",
        "r": "meat",
        "why": "meat — мясо. Неисчисляемое: some meat."
       },
       {
        "l": "рис",
        "r": "rice",
        "why": "rice — рис. Неисчисляемое: some rice."
       },
       {
        "l": "кровь",
        "r": "blood",
        "why": "blood — кровь. Неисчисляемое, без -s."
       },
       {
        "l": "сахар",
        "r": "sugar",
        "why": "sugar — сахар. Неисчисляемое: some sugar."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Неисчисляемое — без -s. Исчисляемое после числа — с -s (-es).",
   "items": [
    {
     "s": "We need some breads for the picnic.",
     "bad": 3,
     "fix": [
      "bread"
     ],
     "why": "bread — неисчисляемое: some *bread*.",
     "wrong": [
      {
       "a": [
        "a bread"
       ],
       "why": "bread — неисчисляемое, a не ставят: some *bread*."
      }
     ],
     "retry": {
      "s": "I need some milks for the pancakes.",
      "bad": 3,
      "fix": [
       "milk"
      ],
      "why": "milk — неисчисляемое: some *milk*.",
      "wrong": [
       {
        "a": [
         "a milk"
        ],
        "why": "milk — неисчисляемое, a не ставят: some *milk*."
       }
      ]
     }
    },
    {
     "s": "I bought three banana at the market.",
     "bad": 3,
     "fix": [
      "bananas"
     ],
     "why": "После three исчисляемое — во мн. ч.: three *bananas*.",
     "wrong": [
      {
       "a": [
        "bananaes",
        "banana's"
       ],
       "why": "Мн. ч. от banana — просто + s: *bananas*."
      }
     ],
     "retry": {
      "s": "She ate two sandwich for lunch.",
      "bad": 3,
      "fix": [
       "sandwiches"
      ],
      "why": "После two исчисляемое — во мн. ч.: two *sandwiches*.",
      "wrong": [
       {
        "a": [
         "sandwichs"
        ],
        "why": "После -ch добавляют -es: *sandwiches*."
       }
      ]
     }
    },
    {
     "s": "Mix the flours with the eggs.",
     "bad": 2,
     "fix": [
      "flour"
     ],
     "why": "flour — неисчисляемое: the *flour*.",
     "wrong": [],
     "retry": {
      "s": "Put the oils on the top shelf.",
      "bad": 2,
      "fix": [
       "oil"
      ],
      "why": "oil — неисчисляемое: the *oil*.",
      "wrong": []
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи про несколько",
   "hint": "Число меняем только у исчисляемых (+ -s / -es). Неисчисляемое остаётся как было — без -s.",
   "items": [
    {
     "src": "I bought a sandwich and some milk.",
     "task": "Скажи, что купил(а) два бутерброда.",
     "answers": [
      "I bought two sandwiches and some milk."
     ],
     "why": "sandwich — исчисляемое: *two sandwiches*. milk — неисчисляемое, остаётся *some milk*.",
     "wrong": [
      {
       "a": [
        "I bought two sandwiches and some milks.",
        "I bought two sandwiches and two milks."
       ],
       "why": "milk — неисчисляемое, без -s: *some milk*."
      },
      {
       "a": [
        "I bought two sandwich and some milk.",
        "I bought two sandwichs and some milk."
       ],
       "why": "Мн. ч. от sandwich — *sandwiches* (после -ch — -es)."
      }
     ],
     "other": "I bought two … and some milk.",
     "retry": {
      "src": "She ate an apple and some cheese.",
      "task": "Скажи, что она съела три яблока.",
      "answers": [
       "She ate three apples and some cheese."
      ],
      "why": "apple — исчисляемое: *three apples*. cheese — неисчисляемое, остаётся *some cheese*.",
      "wrong": [
       {
        "a": [
         "She ate three apples and some cheeses."
        ],
        "why": "cheese здесь — неисчисляемое, без -s: *some cheese*."
       },
       {
        "a": [
         "She ate three apple and some cheese."
        ],
        "why": "После three — мн. ч.: *apples*."
       }
      ],
      "other": "She ate three … and some cheese."
     }
    },
    {
     "src": "Take an orange and some water.",
     "task": "Скажи, чтобы взяли четыре апельсина.",
     "answers": [
      "Take four oranges and some water."
     ],
     "why": "orange — исчисляемое: *four oranges*. water — неисчисляемое, остаётся *some water*.",
     "wrong": [
      {
       "a": [
        "Take four oranges and some waters."
       ],
       "why": "water — неисчисляемое, без -s: *some water*."
      },
      {
       "a": [
        "Take four orange and some water."
       ],
       "why": "После four — мн. ч.: *oranges*."
      }
     ],
     "other": "Take four … and some water.",
     "retry": {
      "src": "We need a potato and some meat.",
      "task": "Скажи, что нужно пять картофелин.",
      "answers": [
       "We need five potatoes and some meat."
      ],
      "why": "potato — исчисляемое: *five potatoes*. meat — неисчисляемое, остаётся *some meat*.",
      "wrong": [
       {
        "a": [
         "We need five potatoes and some meats."
        ],
        "why": "meat — неисчисляемое, без -s: *some meat*."
       },
       {
        "a": [
         "We need five potatos and some meat.",
         "We need five potato and some meat."
        ],
        "why": "Мн. ч. от potato — *potatoes* (с -es)."
       }
      ],
      "other": "We need five … and some meat."
     }
    }
   ]
  }
 ]
};
