/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-how-much-how-many",
 "grade": 4,
 "group": "7-9",
 "module": "Module 3 · Tasty treats",
 "topic": "Countable / Uncountable nouns",
 "title": "How much? How many?",
 "memo": {
  "rule": "«Сколько?» по-английски — два разных вопроса. Смотри, можно ли *посчитать штуками* то, о чём спрашиваешь.",
  "table": {
   "head": [
    "",
    "{o:Можно посчитать}\none egg, two egg{o:s}",
    "{b:Штуками не посчитать}\nmilk, bread"
   ],
   "rows": [
    [
     "*Слово*",
     "egg{o:s}, apple{o:s}\nс {o:-s}",
     "milk, cheese\nбез -s"
    ],
    [
     "*Сколько?*",
     "{o:How many} egg{o:s} {o:are} there?\nСколько яиц?",
     "{b:How much} milk {b:is} there?\nСколько молока?"
    ],
    [
     "*Сколько у нас?*",
     "{o:How many} apple{o:s} have we got?\nСколько у нас яблок?",
     "{b:How much} cheese have we got?\nСколько у нас сыра?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "How much apples are there?",
    "good": "How many apples are there?",
    "why": "Яблоки можно посчитать — *How many*."
   },
   {
    "bad": "How many milk is there?",
    "good": "How much milk is there?",
    "why": "Молоко штуками не посчитать — *How much*."
   },
   {
    "bad": "How many egg are there?",
    "good": "How many eggs are there?",
    "why": "После *How many* — слово с {o:-s}."
   }
  ],
  "remember": "Можешь сказать «one, two, three…»? — *How {o:many}* + слово на {o:-s}: How many egg{o:s} {o:are} there? Не можешь — *How {b:much}* + слово без -s: How much milk {b:is} there?",
  "note": "Хлеб, мясо, муку по-английски штуками не считают: How much bread? How much meat? How much flour?",
  "examples": [
   {
    "en": "How many eggs are there in the fridge? — Six.",
    "ru": "Сколько яиц в холодильнике? — Шесть."
   },
   {
    "en": "How much milk is there in the glass?",
    "ru": "Сколько молока в стакане?"
   },
   {
    "en": "How many sandwiches have we got?",
    "ru": "Сколько у нас бутербродов?"
   },
   {
    "en": "How much bread have we got?",
    "ru": "Сколько у нас хлеба?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно посчитать?",
   "say": "Про что спросим *How many*, а про что — *How much*? Разложи еду по столбикам.",
   "hint": "Можно сказать «one, two, three…» — *How many*. Штуками не посчитать — *How much*.",
   "items": [
    {
     "cols": [
      "*How many?* — можно посчитать",
      "*How much?* — штуками не посчитать"
     ],
     "why": "Считаем штуками (one lemon, two lemons) — *How many*. Штуками не посчитать (молоко, мука) — *How much*.",
     "cards": [
      {
       "t": "lemons",
       "c": 0,
       "why": "Лимоны считаем: one lemon, two lemons — *How many* lemons?"
      },
      {
       "t": "oranges",
       "c": 0,
       "why": "Апельсины считаем: one orange, two oranges — *How many* oranges?"
      },
      {
       "t": "potatoes",
       "c": 0,
       "why": "Картошку считаем: one potato, two potatoes — *How many* potatoes?"
      },
      {
       "t": "biscuits",
       "c": 0,
       "why": "Печенье считаем штуками: one biscuit, two biscuits — *How many* biscuits?"
      },
      {
       "t": "flour",
       "c": 1,
       "why": "Муку штуками не посчитать — *How much* flour?"
      },
      {
       "t": "butter",
       "c": 1,
       "why": "Масло штуками не посчитать — *How much* butter?"
      },
      {
       "t": "meat",
       "c": 1,
       "why": "Мясо по-английски штуками не считают — *How much* meat?"
      },
      {
       "t": "bread",
       "c": 1,
       "why": "Хлеб по-английски штуками не считают (не говорят two breads) — *How much* bread?"
      }
     ],
     "retry": {
      "cols": [
       "*How many?* — можно посчитать",
       "*How much?* — штуками не посчитать"
      ],
      "why": "Считаем штуками (one lemon, two lemons) — *How many*. Штуками не посчитать (молоко, мука) — *How much*.",
      "cards": [
       {
        "t": "tomatoes",
        "c": 0,
        "why": "Помидоры считаем: one tomato, two tomatoes — *How many* tomatoes?"
       },
       {
        "t": "eggs",
        "c": 0,
        "why": "Яйца считаем: one egg, two eggs — *How many* eggs?"
       },
       {
        "t": "sandwiches",
        "c": 0,
        "why": "Бутерброды считаем: one sandwich, two sandwiches — *How many* sandwiches?"
       },
       {
        "t": "carrots",
        "c": 0,
        "why": "Морковки считаем: one carrot, two carrots — *How many* carrots?"
       },
       {
        "t": "milk",
        "c": 1,
        "why": "Молоко штуками не посчитать — *How much* milk?"
       },
       {
        "t": "sugar",
        "c": 1,
        "why": "Сахар штуками не посчитать — *How much* sugar?"
       },
       {
        "t": "cheese",
        "c": 1,
        "why": "Сыр штуками не считаем — *How much* cheese?"
       },
       {
        "t": "lemonade",
        "c": 1,
        "why": "Лимонад штуками не посчитать — *How much* lemonade?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Печём блинчики",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Считаем штуками — *How many* + слово с -s + *are*. Штуками не посчитать — *How much* + *is*.",
   "items": [
    {
     "names": [
      "Larry",
      "Mum"
     ],
     "scene": "Ларри и мама хотят испечь блинчики. Всего ли хватает?",
     "lines": [
      {
       "who": 0,
       "t": "Mum, let's make pancakes!"
      },
      {
       "who": 1,
       "t": "OK! We need eggs, milk and flour. How ___ eggs are there?",
       "opts": [
        {
         "t": "many",
         "why": "Яйца можно посчитать (one egg, two eggs) — *How many*.",
         "ok": true
        },
        {
         "t": "much",
         "why": "*How much* — про то, что штуками не посчитать. Яйца считаем — *How many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Four ___.",
       "opts": [
        {
         "t": "eggs",
         "why": "Яиц четыре — их считаем, поэтому слово с *-s*: four egg*s*.",
         "ok": true
        },
        {
         "t": "egg",
         "why": "Яиц четыре, а не одно — нужно *-s*: four egg*s*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good. And how much milk ___ there?",
       "opts": [
        {
         "t": "is",
         "why": "Молоко штуками не посчитать, поэтому *is*: How much milk *is* there?",
         "ok": true
        },
        {
         "t": "are",
         "why": "*are* — для того, что считаем (How many eggs *are* there?). С молоком — *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lots! How ___ flour have we got?",
       "opts": [
        {
         "t": "much",
         "why": "Муку штуками не посчитать — *How much* flour?",
         "ok": true
        },
        {
         "t": "many",
         "why": "*How many* — про то, что можно посчитать. Муку штуками не посчитать — *How much*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Not much. Let's go to the shop!"
      }
     ],
     "why": "Считаем штуками — *How many* + слово с -s + *are*. Штуками не посчитать — *How much* + слово без -s + *is*.",
     "retry": {
      "names": [
       "Lulu",
       "Larry"
      ],
      "scene": "Лулу и Ларри собираются на пикник. Всего ли хватает?",
      "lines": [
       {
        "who": 0,
        "t": "Larry, let's have a picnic!"
       },
       {
        "who": 1,
        "t": "Good idea! How ___ sandwiches have we got?",
        "opts": [
         {
          "t": "many",
          "why": "Бутерброды можно посчитать (one sandwich, two sandwiches) — *How many*.",
          "ok": true
         },
         {
          "t": "much",
          "why": "*How much* — про то, что штуками не посчитать. Бутерброды считаем — *How many*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Five ___.",
        "opts": [
         {
          "t": "sandwiches",
          "why": "Бутербродов пять — их считаем, поэтому слово с *-es*: five sandwich*es*.",
          "ok": true
         },
         {
          "t": "sandwich",
          "why": "Бутербродов пять, а не один — нужно *-es*: five sandwich*es*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And how much juice ___ there?",
        "opts": [
         {
          "t": "is",
          "why": "Сок штуками не посчитать, поэтому *is*: How much juice *is* there?",
          "ok": true
         },
         {
          "t": "are",
          "why": "*are* — для того, что считаем (How many apples *are* there?). С соком — *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Not much. How ___ water is there?",
        "opts": [
         {
          "t": "much",
          "why": "Воду штуками не посчитать — *How much* water?",
          "ok": true
         },
         {
          "t": "many",
          "why": "*How many* — про то, что можно посчитать. Воду штуками не посчитать — *How much*."
         }
        ]
       },
       {
        "who": 1,
        "t": "A lot! Let's go!"
       }
      ],
      "why": "Считаем штуками — *How many* + слово с -s + *are*. Штуками не посчитать — *How much* + слово без -s + *is*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какое слово лишнее?",
   "say": "Три слова подходят к вопросу, одно — нет.",
   "hint": "*How many* — про то, что можно посчитать (слово с -s). *How much* — про то, что штуками не посчитать.",
   "items": [
    {
     "q": "Какое слово *не подходит* к вопросу *How many …?*",
     "cards": [
      {
       "t": "eggs",
       "why": "Яйца считаем — *How many* eggs? Подходит."
      },
      {
       "t": "tomatoes",
       "why": "Помидоры считаем — *How many* tomatoes? Подходит."
      },
      {
       "t": "sandwiches",
       "why": "Бутерброды считаем — *How many* sandwiches? Подходит."
      },
      {
       "t": "cheese",
       "why": "Сыр штуками не посчитать — про него спрашивают *How much* cheese?",
       "ok": true
      }
     ],
     "why": "*How many* — только про то, что можно посчитать: eggs, tomatoes, sandwiches.",
     "retry": {
      "q": "Какое слово *не подходит* к вопросу *How many …?*",
      "cards": [
       {
        "t": "bananas",
        "why": "Бананы считаем — *How many* bananas? Подходит."
       },
       {
        "t": "biscuits",
        "why": "Печенье считаем штуками — *How many* biscuits? Подходит."
       },
       {
        "t": "potatoes",
        "why": "Картошку считаем — *How many* potatoes? Подходит."
       },
       {
        "t": "milk",
        "why": "Молоко штуками не посчитать — про него спрашивают *How much* milk?",
        "ok": true
       }
      ],
      "why": "*How many* — только про то, что можно посчитать: bananas, biscuits, potatoes."
     }
    },
    {
     "q": "Какое слово *не подходит* к вопросу *How much …?*",
     "cards": [
      {
       "t": "butter",
       "why": "Масло штуками не посчитать — *How much* butter? Подходит."
      },
      {
       "t": "water",
       "why": "Воду штуками не посчитать — *How much* water? Подходит."
      },
      {
       "t": "bread",
       "why": "Хлеб по-английски штуками не считают — *How much* bread? Подходит."
      },
      {
       "t": "apples",
       "why": "Яблоки можно посчитать — про них спрашивают *How many* apples?",
       "ok": true
      }
     ],
     "why": "*How much* — только про то, что штуками не посчитать: butter, water, bread.",
     "retry": {
      "q": "Какое слово *не подходит* к вопросу *How much …?*",
      "cards": [
       {
        "t": "sugar",
        "why": "Сахар штуками не посчитать — *How much* sugar? Подходит."
       },
       {
        "t": "juice",
        "why": "Сок штуками не посчитать — *How much* juice? Подходит."
       },
       {
        "t": "flour",
        "why": "Муку штуками не посчитать — *How much* flour? Подходит."
       },
       {
        "t": "carrots",
        "why": "Морковки можно посчитать — про них спрашивают *How many* carrots?",
        "ok": true
       }
      ],
      "why": "*How much* — только про то, что штуками не посчитать: sugar, juice, flour."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее.",
   "hint": "Можно посчитать — *How many* + слово с -s + *are there*. Штуками не посчитать — *How much* + *is there*.",
   "items": [
    {
     "ru": "Сколько лимонов в сумке?",
     "words": [
      "How",
      "many",
      "lemons",
      "are",
      "there",
      "in",
      "the",
      "bag"
     ],
     "extra": [
      "lemon"
     ],
     "answer": "How many lemons are there in the bag?",
     "why": "Лимоны считаем — *How many* lemon*s*. Дальше вопрос: *are there* …?",
     "wrong": [
      {
       "a": "How many lemons there are in the bag",
       "why": "В вопросе *are* стоит перед there: How many lemons *are there* …?"
      }
     ],
     "extraWhy": {
      "lemon": "Лимонов может быть много — после *How many* слово с -s: lemon*s*."
     },
     "retry": {
      "ru": "Сколько апельсинов на столе?",
      "words": [
       "How",
       "many",
       "oranges",
       "are",
       "there",
       "on",
       "the",
       "table"
      ],
      "extra": [
       "orange"
      ],
      "answer": "How many oranges are there on the table?",
      "why": "Апельсины считаем — *How many* orange*s*. Дальше вопрос: *are there* …?",
      "wrong": [
       {
        "a": "How many oranges there are on the table",
        "why": "В вопросе *are* стоит перед there: How many oranges *are there* …?"
       }
      ],
      "extraWhy": {
       "orange": "Апельсинов может быть много — после *How many* слово с -s: orange*s*."
      }
     }
    },
    {
     "ru": "Сколько сахара в чае?",
     "words": [
      "How",
      "much",
      "sugar",
      "is",
      "there",
      "in",
      "the",
      "tea"
     ],
     "extra": [
      "are"
     ],
     "answer": "How much sugar is there in the tea?",
     "why": "Сахар штуками не посчитать — *How much* sugar *is there* …?",
     "wrong": [
      {
       "a": "How much sugar there is in the tea",
       "why": "В вопросе *is* стоит перед there: How much sugar *is there* …?"
      }
     ],
     "extraWhy": {
      "are": "Сахар штуками не посчитать — с ним *is*, а не are: How much sugar *is* there?"
     },
     "retry": {
      "ru": "Сколько сока в стакане?",
      "words": [
       "How",
       "much",
       "juice",
       "is",
       "there",
       "in",
       "the",
       "glass"
      ],
      "extra": [
       "are"
      ],
      "answer": "How much juice is there in the glass?",
      "why": "Сок штуками не посчитать — *How much* juice *is there* …?",
      "wrong": [
       {
        "a": "How much juice there is in the glass",
        "why": "В вопросе *is* стоит перед there: How much juice *is there* …?"
       }
      ],
      "extraWhy": {
       "are": "Сок штуками не посчитать — с ним *is*, а не are: How much juice *is* there?"
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом вопросе одна ошибка.",
   "hint": "Проверь: можно ли посчитать то, о чём спрашивают? Считаем — *many* и *are*, не считаем — *much* и *is*.",
   "items": [
    {
     "s": "How much lemons are there?",
     "bad": 1,
     "fix": [
      "many"
     ],
     "opts": [
      "many",
      "lots"
     ],
     "why": "Лимоны можно посчитать — *How many* lemons?",
     "wrong": [
      {
       "a": [
        "lots"
       ],
       "why": "Так не говорят: *How lots*. Лимоны считаем — *How many*."
      }
     ],
     "pick": {
      "2": "*lemons* — верно: лимонов много, слово с -s.",
      "3": "*are* — верно: лимоны считаем, их много."
     },
     "retry": {
      "s": "How much potatoes are there?",
      "bad": 1,
      "fix": [
       "many"
      ],
      "opts": [
       "many",
       "lots"
      ],
      "why": "Картошку можно посчитать — *How many* potatoes?",
      "wrong": [
       {
        "a": [
         "lots"
        ],
        "why": "Так не говорят: *How lots*. Картошку считаем — *How many*."
       }
      ],
      "pick": {
       "2": "*potatoes* — верно: картофелин много, слово с -es.",
       "3": "*are* — верно: картошку считаем, её много."
      }
     }
    },
    {
     "s": "How much milk are there?",
     "bad": 3,
     "fix": [
      "is"
     ],
     "opts": [
      "is",
      "am"
     ],
     "why": "Молоко штуками не посчитать — *is*: How much milk *is* there?",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* бывает только с I. С молоком — *is*."
      }
     ],
     "pick": {
      "1": "*much* — верно: молоко штуками не посчитать.",
      "2": "*milk* — верно, без -s."
     },
     "retry": {
      "s": "How much cheese are there?",
      "bad": 3,
      "fix": [
       "is"
      ],
      "opts": [
       "is",
       "am"
      ],
      "why": "Сыр штуками не посчитать — *is*: How much cheese *is* there?",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* бывает только с I. С сыром — *is*."
       }
      ],
      "pick": {
       "1": "*much* — верно: сыр штуками не посчитать.",
       "2": "*cheese* — верно, без -s."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Считаем — *How many* + слово с -s. Не считаем штуками — *How much*.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "rows": [
      {
       "s": "How many apples are there in the basket?",
       "ok": true,
       "why": "Яблоки считаем — *How many* apple*s* are there. Всё верно.",
       "brief": "Яблоки считаем — *How many*."
      },
      {
       "s": "How many juice is there?",
       "ok": false,
       "why": "Сок штуками не посчитать — нужно *How much*: How much juice is there?",
       "brief": "С juice — *How much*."
      },
      {
       "s": "How much bread is there?",
       "ok": true,
       "why": "Хлеб по-английски штуками не считают — *How much* bread. Всё верно.",
       "brief": "Хлеб — *How much*."
      },
      {
       "s": "How much sandwiches have we got?",
       "ok": false,
       "why": "Бутерброды можно посчитать — нужно *How many*: How many sandwiches have we got?",
       "brief": "Бутерброды считаем — *How many*."
      },
      {
       "s": "How many biscuit are there?",
       "ok": false,
       "why": "После *How many* — слово с -s: How many biscuit*s* are there?",
       "brief": "После How many — слово с *-s*."
      },
      {
       "s": "How much water is there in the bottle?",
       "ok": true,
       "why": "Воду штуками не посчитать — *How much* water *is* there. Всё верно.",
       "brief": "Вода — *How much*."
      }
     ],
     "why": "Считаем штуками — *How many* + слово с -s. Штуками не посчитать — *How much*.",
     "retry": {
      "q": "Правильно ли составлен вопрос?",
      "rows": [
       {
        "s": "How many carrots are there?",
        "ok": true,
        "why": "Морковки считаем — *How many* carrot*s*. Всё верно.",
        "brief": "Морковки считаем — *How many*."
       },
       {
        "s": "How many flour is there?",
        "ok": false,
        "why": "Муку штуками не посчитать — нужно *How much*: How much flour is there?",
        "brief": "С flour — *How much*."
       },
       {
        "s": "How much cheese have we got?",
        "ok": true,
        "why": "Сыр штуками не посчитать — *How much* cheese. Всё верно.",
        "brief": "Сыр — *How much*."
       },
       {
        "s": "How much eggs are there?",
        "ok": false,
        "why": "Яйца можно посчитать — нужно *How many*: How many eggs are there?",
        "brief": "Яйца считаем — *How many*."
       },
       {
        "s": "How many tomato are there?",
        "ok": false,
        "why": "После *How many* — слово с -es: How many tomato*es* are there?",
        "brief": "После How many — tomato*es*."
       },
       {
        "s": "How much lemonade is there in the glass?",
        "ok": true,
        "why": "Лимонад штуками не посчитать — *How much* lemonade *is* there. Всё верно.",
        "brief": "Лимонад — *How much*."
       }
      ],
      "why": "Считаем штуками — *How many* + слово с -s. Штуками не посчитать — *How much*."
     }
    }
   ]
  }
 ]
};
