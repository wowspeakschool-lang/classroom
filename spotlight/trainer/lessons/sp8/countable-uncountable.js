/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-countable-uncountable",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Countable / Uncountable nouns",
 "title": "Countable / Uncountable: eggs, apples — milk, bread, rice",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "Одни существительные можно *посчитать* (one egg, two eggs), другие — *нельзя*: это вещество, масса (milk, sugar, butter). У них нет множественного числа.",
  "table": {
   "head": [
    "",
    "{g:Считаем}\n(исчисляемые)",
    "{r:Не считаем}\n(неисчисл.)"
   ],
   "rows": [
    [
     "*что*",
     "предметы:\negg, apple, child",
     "масса, жидкость:\nmilk, sugar"
    ],
    [
     "*много*",
     "egg{o:s}, tomato{o:es}\nособое: child → {o:children}",
     "{r:без -s}:\nmilk, sugar, bread"
    ],
    [
     "*пример*",
     "I bought {b:six} egg{o:s}.\nЯ купил шесть яиц.",
     "I bought {b:milk}.\nЯ купил молоко."
    ]
   ]
  },
  "tables": [
   {
    "title": "Неисчисляемые: еда, жидкости, вещества",
    "head": [
     "Что",
     "Слова"
    ],
    "rows": [
     [
      "жидкости",
      "{b:milk, water, juice, lemonade, tea, soup, oil}"
     ],
     [
      "масса",
      "{b:bread, butter, cheese, meat, honey}"
     ],
     [
      "мелкое — не сосчитать",
      "{b:sugar, salt, flour, rice}"
     ],
     [
      "вещества, газ, тепло",
      "{b:blood, oxygen, air, heat}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I bought three breads.",
    "good": "I bought bread.",
    "why": "bread — масса: без -s и без числа."
   },
   {
    "bad": "I love rices with vegetables.",
    "good": "I love rice with vegetables.",
    "why": "rice — «мелкое», не сосчитать: без -s."
   },
   {
    "bad": "We need three tomato.",
    "good": "We need three tomatoes.",
    "why": "Исчисляемое: после числа — *-s / -es*."
   }
  ],
  "remember": "Можно сказать {g:one, two, three…}? → исчисляемое, есть {o:-s}. Нельзя → неисчисляемое, *всегда без -s*.",
  "note": "Исчисляемых в магазине тоже много: apples, eggs, onions, potatoes, carrots, biscuits, sandwiches.",
  "examples": [
   {
    "en": "I need three eggs and milk for the pancakes.",
    "ru": "Для блинов мне нужны три яйца и молоко."
   },
   {
    "en": "We eat rice and vegetables on Fridays.",
    "ru": "По пятницам мы едим рис и овощи."
   },
   {
    "en": "The children drank lemonade at the party.",
    "ru": "Дети пили лимонад на празднике."
   },
   {
    "en": "Blood carries oxygen around the body.",
    "ru": "Кровь разносит кислород по телу."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно посчитать?",
   "say": "Разложи слова по столбикам.",
   "hint": "Попробуй сказать two …: two eggs — можно, значит исчисляемое. two milks — нельзя: молоко — жидкость, масса.",
   "items": [
    {
     "cols": [
      "Исчисляемые",
      "Неисчисляемые"
     ],
     "why": "egg, tomato, onion, biscuit, potato — можно посчитать. milk, butter, sugar, lemonade, flour — масса, вещество.",
     "cards": [
      {
       "t": "egg",
       "c": 0,
       "why": "one egg, two eggs — можно посчитать."
      },
      {
       "t": "milk",
       "c": 1,
       "why": "*milk* — жидкость, не посчитать."
      },
      {
       "t": "tomato",
       "c": 0,
       "why": "one tomato, three tomatoes — можно посчитать."
      },
      {
       "t": "butter",
       "c": 1,
       "why": "*butter* — масса, не посчитать."
      },
      {
       "t": "onion",
       "c": 0,
       "why": "one onion, two onions — можно посчитать."
      },
      {
       "t": "sugar",
       "c": 1,
       "why": "*sugar* — мелкое, крупинки не считают."
      },
      {
       "t": "biscuit",
       "c": 0,
       "why": "one biscuit, five biscuits — можно посчитать."
      },
      {
       "t": "lemonade",
       "c": 1,
       "why": "*lemonade* — жидкость, не посчитать."
      },
      {
       "t": "potato",
       "c": 0,
       "why": "one potato, four potatoes — можно посчитать."
      },
      {
       "t": "flour",
       "c": 1,
       "why": "*flour* (мука) — мелкое, не посчитать."
      }
     ],
     "retry": {
      "cols": [
       "Исчисляемые",
       "Неисчисляемые"
      ],
      "why": "carrot, sandwich, banana, child, apple — можно посчитать. rice, water, salt, juice, oil — масса, вещество.",
      "cards": [
       {
        "t": "carrot",
        "c": 0,
        "why": "one carrot, two carrots — можно посчитать."
       },
       {
        "t": "rice",
        "c": 1,
        "why": "*rice* — мелкое, зёрнышки не считают."
       },
       {
        "t": "sandwich",
        "c": 0,
        "why": "one sandwich, two sandwiches — можно посчитать."
       },
       {
        "t": "water",
        "c": 1,
        "why": "*water* — жидкость, не посчитать."
       },
       {
        "t": "banana",
        "c": 0,
        "why": "one banana, three bananas — можно посчитать."
       },
       {
        "t": "salt",
        "c": 1,
        "why": "*salt* — мелкое, не посчитать."
       },
       {
        "t": "child",
        "c": 0,
        "why": "one child, two children — можно посчитать."
       },
       {
        "t": "juice",
        "c": 1,
        "why": "*juice* — жидкость, не посчитать."
       },
       {
        "t": "apple",
        "c": 0,
        "why": "one apple, six apples — можно посчитать."
       },
       {
        "t": "oil",
        "c": 1,
        "why": "*oil* (масло растительное) — жидкость, не посчитать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Неисчисляемые — жидкости и масса (milk, sugar, flour, butter). Исчисляемые — то, что можно посчитать (a bottle, two spoons, three eggs).",
   "items": [
    {
     "q": "Три слова неисчисляемые, одно — исчисляемое. Какое лишнее?",
     "why": "milk, juice, lemonade — жидкости. bottle (бутылка) можно посчитать: two bottles.",
     "cards": [
      {
       "t": "bottle",
       "ok": true,
       "why": "Бутылку можно посчитать: one bottle, two *bottles*. Остальные — жидкости."
      },
      {
       "t": "milk",
       "why": "*milk* — жидкость, неисчисляемое."
      },
      {
       "t": "juice",
       "why": "*juice* — жидкость, неисчисляемое."
      },
      {
       "t": "lemonade",
       "why": "*lemonade* — жидкость, неисчисляемое."
      }
     ],
     "retry": {
      "q": "Три слова неисчисляемые, одно — исчисляемое. Какое лишнее?",
      "why": "sugar, salt, flour — мелкое, не посчитать. spoon (ложку) можно посчитать: two spoons.",
      "cards": [
       {
        "t": "spoon",
        "ok": true,
        "why": "Ложку можно посчитать: one spoon, two *spoons*. Остальные — масса."
       },
       {
        "t": "sugar",
        "why": "*sugar* — мелкое, неисчисляемое."
       },
       {
        "t": "salt",
        "why": "*salt* — мелкое, неисчисляемое."
       },
       {
        "t": "flour",
        "why": "*flour* — мелкое, неисчисляемое."
       }
      ]
     }
    },
    {
     "q": "Три слова исчисляемые, одно — неисчисляемое. Какое лишнее?",
     "why": "egg, onion, carrot — можно посчитать. butter — масса.",
     "cards": [
      {
       "t": "butter",
       "ok": true,
       "why": "*butter* — масса, его не посчитать. Остальные — исчисляемые."
      },
      {
       "t": "egg",
       "why": "one egg, two eggs — исчисляемое."
      },
      {
       "t": "onion",
       "why": "one onion, two onions — исчисляемое."
      },
      {
       "t": "carrot",
       "why": "one carrot, two carrots — исчисляемое."
      }
     ],
     "retry": {
      "q": "Три слова исчисляемые, одно — неисчисляемое. Какое лишнее?",
      "why": "plate, sandwich, banana — можно посчитать. honey — масса.",
      "cards": [
       {
        "t": "honey",
        "ok": true,
        "why": "*honey* (мёд) — масса, его не посчитать. Остальные — исчисляемые."
       },
       {
        "t": "plate",
        "why": "one plate, two plates — исчисляемое."
       },
       {
        "t": "sandwich",
        "why": "one sandwich, two sandwiches — исчисляемое."
       },
       {
        "t": "banana",
        "why": "one banana, two bananas — исчисляемое."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "После числа (two, three…) — исчисляемое с -s/-es (child → children). Неисчисляемое (milk, butter, rice) — всегда без -s.",
   "items": [
    {
     "q": "We need three ___ for the cake.",
     "opts": [
      {
       "t": "eggs",
       "ok": true,
       "why": "egg — исчисляемое; после three — *eggs*."
      },
      {
       "t": "egg",
       "why": "После three нужно множественное число: *eggs*."
      },
      {
       "t": "egges",
       "why": "К egg просто добавляем -s: *eggs*."
      }
     ],
     "retry": {
      "q": "Mum bought five ___ at the market.",
      "opts": [
       {
        "t": "tomatoes",
        "ok": true,
        "why": "tomato — исчисляемое; после five — *tomatoes* (-es)."
       },
       {
        "t": "tomato",
        "why": "После five нужно множественное число: *tomatoes*."
       },
       {
        "t": "tomatos",
        "why": "tomato во множественном числе — с -es: *tomatoes*."
       }
      ]
     }
    },
    {
     "q": "I'd like ___ in my tea, please.",
     "opts": [
      {
       "t": "milk",
       "ok": true,
       "why": "*milk* — жидкость, неисчисляемое: без -s."
      },
      {
       "t": "milks",
       "why": "milk — неисчисляемое, у него нет -s: *milk*."
      },
      {
       "t": "two milks",
       "why": "Молоко не считают: two milks не бывает. Просто *milk*."
      }
     ],
     "retry": {
      "q": "Can you pass the ___, please? I want to put it on my bread.",
      "opts": [
       {
        "t": "butter",
        "ok": true,
        "why": "*butter* — масса, неисчисляемое: без -s."
       },
       {
        "t": "butters",
        "why": "butter — неисчисляемое, у него нет -s: *butter*."
       }
      ]
     }
    },
    {
     "q": "Mrs Smith has got three ___.",
     "opts": [
      {
       "t": "children",
       "ok": true,
       "why": "child — исчисляемое, но особое: one child → three *children*."
      },
      {
       "t": "childs",
       "why": "child — особое слово: множественное число *children*, без -s."
      },
      {
       "t": "child",
       "why": "После three нужно множественное число: *children*."
      }
     ],
     "retry": {
      "q": "The ___ are playing in the garden.",
      "opts": [
       {
        "t": "children",
        "ok": true,
        "why": "Их много (are) → *children*."
       },
       {
        "t": "childs",
        "why": "child — особое слово: множественное число *children*, без -s."
       },
       {
        "t": "childrens",
        "why": "children — уже множественное число, -s не добавляем."
       }
      ]
     }
    },
    {
     "q": "Какое слово неисчисляемое (его нельзя посчитать)?",
     "opts": [
      {
       "t": "rice",
       "ok": true,
       "why": "*rice* — мелкое, зёрнышки не считают: неисчисляемое."
      },
      {
       "t": "potato",
       "why": "potato можно посчитать: two potatoes. Неисчисляемое — *rice*."
      },
      {
       "t": "sandwich",
       "why": "sandwich можно посчитать: two sandwiches. Неисчисляемое — *rice*."
      }
     ],
     "retry": {
      "q": "Какое слово неисчисляемое (его нельзя посчитать)?",
      "opts": [
       {
        "t": "oxygen",
        "ok": true,
        "why": "*oxygen* (кислород) — вещество, газ: неисчисляемое."
       },
       {
        "t": "balloon",
        "why": "balloon можно посчитать: two balloons. Неисчисляемое — *oxygen*."
       },
       {
        "t": "bottle",
        "why": "bottle можно посчитать: two bottles. Неисчисляемое — *oxygen*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Отметь неисчисляемые",
   "hint": "Неисчисляемые — жидкости и масса: milk, flour, sugar, salt, oil, butter, honey… Яйца, миски, блины можно посчитать.",
   "items": [
    {
     "task": "Нажми на все неисчисляемые существительные в рецепте (их 7).",
     "text": "For pancakes you need two eggs, milk, flour, sugar and salt. Mix them in a big bowl. Heat oil in a pan and fry the pancakes. Serve them with butter or honey.",
     "ok": [
      6,
      7,
      8,
      10,
      18,
      29,
      31
     ],
     "notes": {
      "5": "*eggs* — исчисляемое: two eggs.",
      "16": "*bowl* (миска) — исчисляемое: one bowl, two bowls.",
      "21": "*pan* (сковорода) — исчисляемое: two pans.",
      "1": "*pancakes* — исчисляемое: у слова есть -s."
     },
     "why": "Неисчисляемые: milk, flour, sugar, salt, oil, butter, honey. eggs, bowl, pan, pancakes можно посчитать.",
     "retry": {
      "task": "Нажми на все неисчисляемые существительные (их 7).",
      "text": "My grandma's soup is the best! She uses five tomatoes, two onions, water, salt and garlic. She serves it with bread and cheese. I always drink lemonade with it.",
      "ok": [
       2,
       12,
       13,
       15,
       20,
       22,
       26
      ],
      "notes": {
       "9": "*tomatoes* — исчисляемое: five tomatoes.",
       "11": "*onions* — исчисляемое: two onions."
      },
      "why": "Неисчисляемые: soup, water, salt, garlic, bread, cheese, lemonade. tomatoes, onions можно посчитать."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Нужно -s или нет?",
   "say": "В скобках — слово. Впиши его в нужной форме.",
   "hint": "Исчисляемое после числа — с -s / -es (potato → potatoes, child → children). Неисчисляемое (rice, juice, sugar, water) — без -s.",
   "items": [
    {
     "q": "We need four ___ (potato) for the soup.",
     "answers": [
      "potatoes"
     ],
     "why": "potato — исчисляемое; после four — *potatoes* (-es).",
     "wrong": [
      {
       "a": [
        "potatos"
       ],
       "why": "potato во множественном числе — с -es: *potatoes*."
      },
      {
       "a": [
        "potato"
       ],
       "why": "После four нужно множественное число: *potatoes*."
      }
     ],
     "other": "Картошку можно посчитать — нужна форма множественного числа.",
     "retry": {
      "q": "There are three ___ (sandwich) in my lunchbox.",
      "answers": [
       "sandwiches"
      ],
      "why": "sandwich — исчисляемое; после three — *sandwiches* (-es после ch).",
      "wrong": [
       {
        "a": [
         "sandwichs"
        ],
        "why": "После ch добавляем -es: *sandwiches*."
       },
       {
        "a": [
         "sandwich"
        ],
        "why": "После three нужно множественное число: *sandwiches*."
       }
      ],
      "other": "Бутерброды можно посчитать — нужна форма множественного числа."
     }
    },
    {
     "q": "Do you like ___ (rice) with chicken?",
     "answers": [
      "rice"
     ],
     "why": "*rice* — неисчисляемое: без -s.",
     "wrong": [
      {
       "a": [
        "rices"
       ],
       "why": "rice — неисчисляемое, у него нет -s: *rice*."
      }
     ],
     "other": "Рис не посчитать — слово не меняется.",
     "retry": {
      "q": "I usually drink ___ (juice) for breakfast.",
      "answers": [
       "juice"
      ],
      "why": "*juice* — жидкость, неисчисляемое: без -s.",
      "wrong": [
       {
        "a": [
         "juices"
        ],
        "why": "juice — неисчисляемое, у него нет -s: *juice*."
       }
      ],
      "other": "Сок не посчитать — слово не меняется."
     }
    },
    {
     "q": "Our teacher has got two ___ (child).",
     "answers": [
      "children"
     ],
     "why": "child — исчисляемое, особая форма: *children*.",
     "wrong": [
      {
       "a": [
        "childs"
       ],
       "why": "child — особое слово: *children*, без -s."
      },
      {
       "a": [
        "childrens"
       ],
       "why": "children — уже множественное число, -s не добавляем."
      },
      {
       "a": [
        "child"
       ],
       "why": "После two нужно множественное число: *children*."
      }
     ],
     "other": "Особая форма множественного числа от child.",
     "retry": {
      "q": "Five ___ (child) are playing football in the park.",
      "answers": [
       "children"
      ],
      "why": "child — исчисляемое, особая форма: *children*.",
      "wrong": [
       {
        "a": [
         "childs"
        ],
        "why": "child — особое слово: *children*, без -s."
       },
       {
        "a": [
         "childrens"
        ],
        "why": "children — уже множественное число, -s не добавляем."
       },
       {
        "a": [
         "child"
        ],
        "why": "После five нужно множественное число: *children*."
       }
      ],
      "other": "Особая форма множественного числа от child."
     }
    },
    {
     "q": "I don't take ___ (sugar) in my tea.",
     "answers": [
      "sugar"
     ],
     "why": "*sugar* — мелкое, неисчисляемое: без -s.",
     "wrong": [
      {
       "a": [
        "sugars"
       ],
       "why": "sugar — неисчисляемое, у него нет -s: *sugar*."
      }
     ],
     "other": "Сахар не посчитать — слово не меняется.",
     "retry": {
      "q": "Plants need ___ (water) to grow.",
      "answers": [
       "water"
      ],
      "why": "*water* — жидкость, неисчисляемое: без -s.",
      "wrong": [
       {
        "a": [
         "waters"
        ],
        "why": "water — неисчисляемое, у него нет -s: *water*."
       }
      ],
      "other": "Воду не посчитать — слово не меняется."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Как будет «много»?",
   "hint": "Исчисляемые: + -s, после ch, x и часто после o — + -es, согласная + y → -ies; child → children. Неисчисляемые — без -s.",
   "items": [
    {
     "pairs": [
      {
       "l": "apple",
       "r": "apples",
       "why": "Исчисляемое: + -s."
      },
      {
       "l": "potato",
       "r": "potatoes",
       "why": "Исчисляемое на -o: + -es."
      },
      {
       "l": "child",
       "r": "children",
       "why": "Исчисляемое, особая форма: *children*."
      },
      {
       "l": "sandwich",
       "r": "sandwiches",
       "why": "Исчисляемое на -ch: + -es."
      },
      {
       "l": "butter",
       "r": "— (без -s, не считаем)",
       "why": "*butter* — неисчисляемое: множественного числа нет."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "biscuit",
        "r": "biscuits",
        "why": "Исчисляемое: + -s."
       },
       {
        "l": "tomato",
        "r": "tomatoes",
        "why": "Исчисляемое на -o: + -es."
       },
       {
        "l": "peach",
        "r": "peaches",
        "why": "Исчисляемое на -ch: + -es."
       },
       {
        "l": "cherry",
        "r": "cherries",
        "why": "Исчисляемое на согласную + y: y → ies."
       },
       {
        "l": "lemonade",
        "r": "— (без -s, не считаем)",
        "why": "*lemonade* — неисчисляемое: множественного числа нет."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Неисчисляемые (bread, milk, salt…) — без -s и без числа. Исчисляемые после числа — с -s / -es; child → children.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Неисчисляемые — без -s; исчисляемые после числа — с -s.",
     "rows": [
      {
       "s": "I bought two breads.",
       "ok": false,
       "why": "bread — неисчисляемое: без -s и без числа. Можно: I bought *bread*.",
       "brief": "bread — без -s."
      },
      {
       "s": "We need five onions.",
       "ok": true,
       "why": "onion — исчисляемое, после five — onions. Всё верно.",
       "brief": "five onions."
      },
      {
       "s": "My cat loves milks.",
       "ok": false,
       "why": "milk — жидкость, без -s: My cat loves *milk*.",
       "brief": "milk — без -s."
      },
      {
       "s": "There are three children in the kitchen.",
       "ok": true,
       "why": "child → children. Всё верно.",
       "brief": "three children."
      },
      {
       "s": "Add salts to the soup.",
       "ok": false,
       "why": "salt — неисчисляемое: Add *salt* to the soup.",
       "brief": "salt — без -s."
      },
      {
       "s": "I've got four oranges.",
       "ok": true,
       "why": "orange — исчисляемое, после four — oranges. Всё верно.",
       "brief": "four oranges."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Неисчисляемые — без -s; исчисляемые после числа — с -s.",
      "rows": [
       {
        "s": "We eat rice with vegetables.",
        "ok": true,
        "why": "rice — без -s, vegetables — с -s. Всё верно.",
        "brief": "rice — без -s."
       },
       {
        "s": "Mum bought six potato.",
        "ok": false,
        "why": "После six — множественное число: six *potatoes*.",
        "brief": "Нужно potatoes."
       },
       {
        "s": "I put butters on my toast.",
        "ok": false,
        "why": "butter — неисчисляемое: I put *butter* on my toast.",
        "brief": "butter — без -s."
       },
       {
        "s": "Two children are eating ice cream.",
        "ok": true,
        "why": "child → children. Всё верно.",
        "brief": "two children."
       },
       {
        "s": "Fish need oxygen.",
        "ok": true,
        "why": "oxygen — вещество, без -s. Всё верно.",
        "brief": "oxygen — без -s."
       },
       {
        "s": "Can I have a glass of waters?",
        "ok": false,
        "why": "water — жидкость, без -s: a glass of *water*.",
        "brief": "water — без -s."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Неисчисляемые (flour, butter) — без -s. Исчисляемые после числа — с -s / -es. child → children.",
   "items": [
    {
     "s": "We need flours for the cake.",
     "bad": 2,
     "fix": [
      "flour"
     ],
     "why": "*flour* — неисчисляемое: без -s.",
     "wrong": [
      {
       "a": [
        "flouers",
        "flowers"
       ],
       "why": "flour (мука) — неисчисляемое, без -s: *flour*. А flowers — это «цветы»."
      }
     ],
     "retry": {
      "s": "I put butters on my toast.",
      "bad": 2,
      "fix": [
       "butter"
      ],
      "why": "*butter* — неисчисляемое: без -s.",
      "wrong": [
       {
        "a": [
         "buter"
        ],
        "why": "butter пишется с двумя t и без -s: *butter*."
       }
      ]
     }
    },
    {
     "s": "Mum bought three tomato at the market.",
     "bad": 3,
     "fix": [
      "tomatoes"
     ],
     "why": "После three — множественное число: *tomatoes* (-es).",
     "wrong": [
      {
       "a": [
        "tomatos"
       ],
       "why": "tomato во множественном числе — с -es: *tomatoes*."
      }
     ],
     "retry": {
      "s": "I've got two potato in my bag.",
      "bad": 3,
      "fix": [
       "potatoes"
      ],
      "why": "После two — множественное число: *potatoes* (-es).",
      "wrong": [
       {
        "a": [
         "potatos"
        ],
        "why": "potato во множественном числе — с -es: *potatoes*."
       }
      ]
     }
    },
    {
     "s": "Our neighbours have got four childs.",
     "bad": 5,
     "fix": [
      "children"
     ],
     "why": "child — особое слово: *children*.",
     "wrong": [
      {
       "a": [
        "childrens"
       ],
       "why": "children — уже множественное число, -s не добавляем."
      }
     ],
     "retry": {
      "s": "Three childrens are waiting for the bus.",
      "bad": 1,
      "fix": [
       "children"
      ],
      "why": "children — уже множественное число: *children*, без -s.",
      "wrong": [
       {
        "a": [
         "childs"
        ],
        "why": "child — особое слово: *children*, а не childs."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Список покупок",
   "hint": "Жидкости и масса (flour, cheese, lemonade, milk) — без -s. То, что можно посчитать (tomatoes, eggs), — с -s; child → children.",
   "items": [
    {
     "names": [
      "Olivia",
      "Harry"
     ],
     "scene": "Оливия и Гарри пишут список покупок для домашней пиццы.",
     "lines": [
      {
       "who": 0,
       "t": "Let's make pizza! First we need ___ for the dough.",
       "opts": [
        {
         "t": "flour",
         "ok": true,
         "why": "*flour* (мука) — неисчисляемое: без -s."
        },
        {
         "t": "flours",
         "why": "flour — неисчисляемое, у него нет -s: *flour*."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK. And four ___ — I love them on pizza.",
       "opts": [
        {
         "t": "tomatoes",
         "ok": true,
         "why": "Помидоры можно посчитать; после four — *tomatoes*."
        },
        {
         "t": "tomato",
         "why": "После four нужно множественное число: *tomatoes*."
        },
        {
         "t": "tomatos",
         "why": "tomato во множественном числе — с -es: *tomatoes*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And ___, of course. Mozzarella is the best.",
       "opts": [
        {
         "t": "cheese",
         "ok": true,
         "why": "*cheese* — масса, неисчисляемое: без -s."
        },
        {
         "t": "cheeses",
         "why": "cheese здесь — масса для пиццы, без -s: *cheese*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What about drinks?"
      },
      {
       "who": 0,
       "t": "Let's buy ___ for everyone.",
       "opts": [
        {
         "t": "lemonade",
         "ok": true,
         "why": "*lemonade* — жидкость, неисчисляемое: без -s."
        },
        {
         "t": "lemonades",
         "why": "lemonade — жидкость, у неё нет -s: *lemonade*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great. And let's invite the ___ from next door!",
       "opts": [
        {
         "t": "children",
         "ok": true,
         "why": "child → *children*."
        },
        {
         "t": "childs",
         "why": "child — особое слово: *children*, без -s."
        },
        {
         "t": "childrens",
         "why": "children — уже множественное число, -s не добавляем."
        }
       ]
      }
     ],
     "why": "flour, cheese, lemonade — неисчисляемые, без -s; four tomatoes, the children — исчисляемые.",
     "retry": {
      "names": [
       "Mia",
       "Ben"
      ],
      "scene": "Мия и Бен рассказывают друг другу, что едят на завтрак.",
      "lines": [
       {
        "who": 0,
        "t": "What do you usually have for breakfast?"
       },
       {
        "who": 1,
        "t": "Two ___ and toast.",
        "opts": [
         {
          "t": "eggs",
          "ok": true,
          "why": "Яйца можно посчитать; после two — *eggs*."
         },
         {
          "t": "egg",
          "why": "После two нужно множественное число: *eggs*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I prefer ___ with honey.",
        "opts": [
         {
          "t": "bread",
          "ok": true,
          "why": "*bread* — неисчисляемое: без -s."
         },
         {
          "t": "breads",
          "why": "bread — неисчисляемое, у него нет -s: *bread*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And what do you drink?"
       },
       {
        "who": 0,
        "t": "Orange ___. And you?",
        "opts": [
         {
          "t": "juice",
          "ok": true,
          "why": "*juice* — жидкость, неисчисляемое: без -s."
         },
         {
          "t": "juices",
          "why": "juice — жидкость, у него нет -s: *juice*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Tea with ___.",
        "opts": [
         {
          "t": "milk",
          "ok": true,
          "why": "*milk* — жидкость, неисчисляемое: без -s."
         },
         {
          "t": "milks",
          "why": "milk — жидкость, у него нет -s: *milk*."
         }
        ]
       }
      ],
      "why": "two eggs — исчисляемое; bread, juice, milk — неисчисляемые, без -s."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Исчисляемые после числа — с -s; неисчисляемые (milk, bread, lemonade) — без -s; child → children. Одно слово лишнее.",
   "items": [
    {
     "ru": "Мне нужны три яйца и молоко.",
     "words": [
      "I",
      "need",
      "three",
      "eggs",
      "and",
      "milk"
     ],
     "extra": [
      "milks"
     ],
     "extraWhy": {
      "milks": "milk — жидкость, без -s: *milk*."
     },
     "answer": "I need three eggs and milk.",
     "alt": [
      "I need milk and three eggs."
     ],
     "why": "three eggs — исчисляемое с -s; milk — неисчисляемое, без -s.",
     "wrong": [
      {
       "a": "I need eggs three and milk",
       "why": "Число стоит перед словом: *three eggs*."
      }
     ],
     "other": "Начни с I need…",
     "retry": {
      "ru": "Купи хлеб и шесть яблок.",
      "words": [
       "Buy",
       "bread",
       "and",
       "six",
       "apples"
      ],
      "extra": [
       "breads"
      ],
      "extraWhy": {
       "breads": "bread — неисчисляемое, без -s: *bread*."
      },
      "answer": "Buy bread and six apples.",
      "alt": [
       "Buy six apples and bread."
      ],
      "why": "bread — неисчисляемое, без -s; six apples — исчисляемое с -s.",
      "wrong": [
       {
        "a": "Buy bread and apples six",
        "why": "Число стоит перед словом: *six apples*."
       }
      ],
      "other": "Начни с Buy…"
     }
    },
    {
     "ru": "Дети пьют лимонад.",
     "words": [
      "The",
      "children",
      "are",
      "drinking",
      "lemonade"
     ],
     "extra": [
      "childs"
     ],
     "extraWhy": {
      "childs": "child — особое слово: *children*."
     },
     "answer": "The children are drinking lemonade.",
     "why": "children — особая форма; lemonade — без -s.",
     "wrong": [
      {
       "a": "The children lemonade are drinking",
       "why": "Сначала are drinking, потом что пьют: lemonade."
      }
     ],
     "other": "Начни с The children are…",
     "retry": {
      "ru": "Дети обожают мёд.",
      "words": [
       "Children",
       "love",
       "honey"
      ],
      "extra": [
       "childs"
      ],
      "extraWhy": {
       "childs": "child — особое слово: *children*."
      },
      "answer": "Children love honey.",
      "why": "children — особая форма; honey — без -s.",
      "wrong": [
       {
        "a": "Honey love children",
        "why": "Кто любит — дети: Children love honey."
       }
      ],
      "other": "Начни с Children…"
     }
    }
   ]
  }
 ]
};
