/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-countable-uncountable",
 "grade": 5,
 "group": "10+",
 "module": "Module 8 · Special days",
 "topic": "Countable / Uncountable nouns",
 "title": "Countable / Uncountable nouns: исчисляемые и неисчисляемые",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "Одни существительные можно *посчитать* штуками (one egg, two eggs), другие — нельзя (milk, sugar). У неисчисляемых *нет множественного числа*.",
  "table": {
   "head": [
    "",
    "Исчисляемые\n{g:можно посчитать}",
    "Неисчисляемые\n{r:нельзя посчитать}"
   ],
   "rows": [
    [
     "Одна штука",
     "{b:an} egg, {b:a} tomato\nяйцо, помидор",
     "{r:без} a / an:\nmilk, cheese\nмолоко, сыр"
    ],
    [
     "Много",
     "two egg{o:s}\nthree tomato{o:es}\nдва яйца, три помидора",
     "{r:без} -s:\nmilk, cheese\n(не milks, не cheeses)"
    ],
    [
     "С числом",
     "{g:можно}: five apple{o:s}\nпять яблок",
     "{r:нельзя}: не говорим\nfive rice, two flours"
    ]
   ]
  },
  "tables": [
   {
    "title": "Неисчисляемые: еда и жидкости",
    "head": [
     "Еда",
     "Жидкости"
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
      "rice — рис",
      "lemonade — лимонад"
     ],
     [
      "flour — мука",
      "tomato juice — томатный сок"
     ],
     [
      "bread — хлеб",
      "olive oil — оливковое масло"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I like rices.",
    "good": "I like rice.",
    "why": "*rice* нельзя посчитать — без -s."
   },
   {
    "bad": "She has got a bread.",
    "good": "She has got bread.",
    "why": "*bread* — неисчисляемое: без a / an."
   },
   {
    "bad": "We need three tomato.",
    "good": "We need three tomatoes.",
    "why": "После *three* — мн. ч.: -s / -es."
   }
  ],
  "remember": "Можно сказать *one, two, three…*? Это исчисляемое: a / an и -s. Нельзя — неисчисляемое: {r:без} a / an и {r:без} -s.",
  "note": "Проверка: попробуй сказать «два …». Два яйца — можно, значит egg исчисляемое. «Два сахара», «две муки» — так не говорим: sugar, flour неисчисляемые.",
  "examples": [
   {
    "en": "We need six eggs for the cake.",
    "ru": "Для торта нам нужно шесть яиц."
   },
   {
    "en": "There is milk in the fridge.",
    "ru": "В холодильнике есть молоко."
   },
   {
    "en": "I've got two oranges and an apple.",
    "ru": "У меня два апельсина и яблоко."
   },
   {
    "en": "Mum bought cheese and bread.",
    "ru": "Мама купила сыр и хлеб."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно посчитать?",
   "say": "Разложи продукты для праздничного стола по столбикам.",
   "hint": "Попробуй сказать «два …»: two eggs — можно, значит исчисляемое. «Два молока» — так не говорят: неисчисляемое.",
   "items": [
    {
     "cols": [
      "Исчисляемые (one, two…)",
      "Неисчисляемые"
     ],
     "why": "Можно посчитать штуками (one egg, two eggs) — исчисляемое. Нельзя (не скажешь «два молока») — неисчисляемое.",
     "cards": [
      {
       "t": "egg",
       "c": 0,
       "why": "Яйца считаем: one egg, two eggs — исчисляемое."
      },
      {
       "t": "orange",
       "c": 0,
       "why": "Апельсины считаем: one orange, three oranges — исчисляемое."
      },
      {
       "t": "tomato",
       "c": 0,
       "why": "Помидоры считаем: one tomato, two tomatoes — исчисляемое."
      },
      {
       "t": "sandwich",
       "c": 0,
       "why": "Бутерброды считаем: one sandwich, five sandwiches — исчисляемое."
      },
      {
       "t": "cheese",
       "c": 1,
       "why": "Сыр штуками не считаем — неисчисляемое: cheese без -s."
      },
      {
       "t": "sugar",
       "c": 1,
       "why": "Сахар не посчитать штуками — неисчисляемое."
      },
      {
       "t": "flour",
       "c": 1,
       "why": "Муку не посчитать штуками — неисчисляемое."
      },
      {
       "t": "lemonade",
       "c": 1,
       "why": "Лимонад — жидкость, его не считают штуками: неисчисляемое."
      }
     ],
     "retry": {
      "cols": [
       "Исчисляемые (one, two…)",
       "Неисчисляемые"
      ],
      "why": "Можно посчитать штуками (one egg, two eggs) — исчисляемое. Нельзя (не скажешь «два молока») — неисчисляемое.",
      "cards": [
       {
        "t": "apple",
        "c": 0,
        "why": "Яблоки считаем: one apple, two apples — исчисляемое."
       },
       {
        "t": "potato",
        "c": 0,
        "why": "Картофелины считаем: one potato, three potatoes — исчисляемое."
       },
       {
        "t": "biscuit",
        "c": 0,
        "why": "Печенье считаем штуками: one biscuit, two biscuits — исчисляемое."
       },
       {
        "t": "onion",
        "c": 0,
        "why": "Луковицы считаем: one onion, two onions — исчисляемое."
       },
       {
        "t": "butter",
        "c": 1,
        "why": "Масло штуками не считаем — неисчисляемое."
       },
       {
        "t": "salt",
        "c": 1,
        "why": "Соль не посчитать штуками — неисчисляемое."
       },
       {
        "t": "rice",
        "c": 1,
        "why": "Рис не считаем штуками (не «два риса») — неисчисляемое."
       },
       {
        "t": "milk",
        "c": 1,
        "why": "Молоко — жидкость, его не считают штуками: неисчисляемое."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Про каждое слово спроси: можно сказать «два …»? Одно слово отвечает не так, как остальные.",
   "items": [
    {
     "q": "Какое слово не такое, как остальные?",
     "cards": [
      {
       "t": "carrot",
       "ok": true,
       "why": "*carrot* — исчисляемое: one carrot, two carrots. Остальные слова (sugar, milk, rice, flour) посчитать штуками нельзя."
      },
      {
       "t": "sugar",
       "why": "*sugar* — неисчисляемое, как и milk, rice, flour."
      },
      {
       "t": "milk",
       "why": "*milk* — жидкость, неисчисляемое, как и sugar, rice, flour."
      },
      {
       "t": "rice",
       "why": "*rice* — неисчисляемое: не говорим «два риса»."
      },
      {
       "t": "flour",
       "why": "*flour* — неисчисляемое: муку не считают штуками."
      }
     ],
     "why": "Лишнее — *carrot*: морковки можно посчитать. Sugar, milk, rice, flour — неисчисляемые.",
     "retry": {
      "q": "Какое слово не такое, как остальные?",
      "cards": [
       {
        "t": "butter",
        "ok": true,
        "why": "*butter* — неисчисляемое: масло не считают штуками. Остальные (egg, banana, sandwich, tomato) — исчисляемые."
       },
       {
        "t": "egg",
        "why": "*egg* — исчисляемое: one egg, two eggs, как banana, sandwich, tomato."
       },
       {
        "t": "banana",
        "why": "*banana* — исчисляемое: one banana, three bananas."
       },
       {
        "t": "sandwich",
        "why": "*sandwich* — исчисляемое: one sandwich, two sandwiches."
       },
       {
        "t": "tomato",
        "why": "*tomato* — исчисляемое: one tomato, four tomatoes."
       }
      ],
      "why": "Лишнее — *butter*: его не посчитать штуками. Egg, banana, sandwich, tomato — исчисляемые."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "С числом (two, five) — только исчисляемые с -s / -es. Неисчисляемые (sugar, tea, coffee…) — без a / an и без -s.",
   "items": [
    {
     "q": "There are five ___ in the bag.",
     "opts": [
      {
       "t": "potatoes",
       "ok": true,
       "why": "Картофелины считаем: five potatoes — исчисляемое во мн. ч."
      },
      {
       "t": "rice",
       "why": "*rice* — неисчисляемое, его не считают: «five rice» не говорят."
      },
      {
       "t": "flour",
       "why": "*flour* — неисчисляемое: с числом five не употребляется."
      }
     ],
     "retry": {
      "q": "I've got three ___ in my lunch box.",
      "opts": [
       {
        "t": "apples",
        "ok": true,
        "why": "Яблоки считаем: three apples — исчисляемое во мн. ч."
       },
       {
        "t": "bread",
        "why": "*bread* — неисчисляемое, его не считают числом: «three bread» не говорят."
       },
       {
        "t": "cheese",
        "why": "*cheese* — неисчисляемое: с числом three не употребляется."
       }
      ]
     }
    },
    {
     "q": "I don't put ___ on my bread.",
     "opts": [
      {
       "t": "butter",
       "ok": true,
       "why": "*butter* — неисчисляемое: без a и без -s."
      },
      {
       "t": "butters",
       "why": "У неисчисляемых нет мн. ч. — -s не добавляем: *butter*."
      },
      {
       "t": "a butter",
       "why": "*a / an* — только для того, что можно посчитать. Butter — неисчисляемое: просто *butter*."
      }
     ],
     "retry": {
      "q": "Do you put ___ on your pasta?",
      "opts": [
       {
        "t": "salt",
        "ok": true,
        "why": "*salt* — неисчисляемое: без a и без -s."
       },
       {
        "t": "salts",
        "why": "У неисчисляемых нет мн. ч. — -s не добавляем: *salt*."
       },
       {
        "t": "a salt",
        "why": "*a / an* — только для того, что можно посчитать. Salt — неисчисляемое: просто *salt*."
       }
      ]
     }
    },
    {
     "q": "We need ___ for the cake.",
     "opts": [
      {
       "t": "flour",
       "ok": true,
       "why": "*flour* — неисчисляемое: без a и без -s."
      },
      {
       "t": "flours",
       "why": "Муку не считают — у *flour* нет мн. ч., -s не нужно."
      },
      {
       "t": "a flour",
       "why": "Муку не считают штуками, поэтому *a* не ставим: просто *flour*."
      }
     ],
     "retry": {
      "q": "Let's make lemonade! We need lemons and ___.",
      "opts": [
       {
        "t": "water",
        "ok": true,
        "why": "*water* — жидкость, неисчисляемое: без a и без -s."
       },
       {
        "t": "waters",
        "why": "Воду не считают — у *water* здесь нет мн. ч., -s не нужно."
       },
       {
        "t": "a water",
        "why": "Воду не считают штуками, поэтому *a* не ставим: просто *water*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Праздничный стол",
   "hint": "Неисчисляемое — без a / an и без -s, с числом не бывает: это продукты, которые не считают штуками, и жидкости.",
   "items": [
    {
     "task": "Нажми на все неисчисляемые существительные — то, что нельзя посчитать штуками.",
     "text": "For Kate's birthday party Mum made sandwiches with cheese and butter. Dad bought lemonade, milk and six oranges. Grandma baked a cake with flour, sugar and ten eggs.",
     "ok": [
      8,
      10,
      13,
      14,
      23,
      24
     ],
     "notes": {
      "6": "*sandwiches* — исчисляемое: one sandwich, two sandwiches.",
      "17": "*oranges* — исчисляемое: six oranges.",
      "21": "*a cake* — один торт, его можно посчитать.",
      "27": "*eggs* — исчисляемое: ten eggs."
     },
     "why": "Неисчисляемые: *cheese, butter, lemonade, milk, flour, sugar*. Sandwiches, oranges, cake, eggs — можно посчитать.",
     "retry": {
      "task": "Нажми на все неисчисляемые существительные — то, что нельзя посчитать штуками.",
      "text": "Ben is cooking rice with two tomatoes and salt. His sister is making pancakes with flour, milk and three eggs. Their dad is drinking coffee.",
      "ok": [
       3,
       8,
       15,
       16,
       24
      ],
      "notes": {
       "6": "*tomatoes* — исчисляемое: two tomatoes.",
       "13": "*pancakes* — исчисляемое: one pancake, two pancakes.",
       "19": "*eggs* — исчисляемое: three eggs."
      },
      "why": "Неисчисляемые: *rice, salt, flour, milk, coffee*. Tomatoes, pancakes, eggs — можно посчитать."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово в нужной форме",
   "say": "Поставь слово из скобок в нужную форму. Если оно неисчисляемое — оставь как есть.",
   "hint": "Исчисляемое и их несколько — добавь -s или -es (tomato — tomatoes). Неисчисляемое — слово не меняется.",
   "items": [
    {
     "q": "We need four ___ (egg) for the pancakes.",
     "answers": [
      "eggs"
     ],
     "why": "Яйца можно посчитать, их четыре — мн. ч.: *eggs*.",
     "wrong": [
      {
       "a": [
        "egg"
       ],
       "why": "После *four* нужно мн. ч.: добавь -s — *eggs*."
      }
     ],
     "other": "Подумай: можно ли это посчитать штуками? Если да и их несколько — нужно -s / -es.",
     "retry": {
      "q": "Dad bought six ___ (orange) at the market.",
      "answers": [
       "oranges"
      ],
      "why": "Апельсины можно посчитать, их шесть — мн. ч.: *oranges*.",
      "wrong": [
       {
        "a": [
         "orange"
        ],
        "why": "После *six* нужно мн. ч.: добавь -s — *oranges*."
       }
      ],
      "other": "Подумай: можно ли это посчитать штуками? Если да и их несколько — нужно -s / -es."
     }
    },
    {
     "q": "Can you buy ___ (bread) on your way home?",
     "answers": [
      "bread",
      "some bread"
     ],
     "why": "*bread* — неисчисляемое: слово не меняется.",
     "wrong": [
      {
       "a": [
        "breads"
       ],
       "why": "*bread* не считают — -s не добавляем: *bread*."
      },
      {
       "a": [
        "a bread"
       ],
       "why": "*a* — только с исчисляемыми. Bread — неисчисляемое: просто *bread*."
      }
     ],
     "other": "*bread* — неисчисляемое: оставь слово как есть.",
     "retry": {
      "q": "Do you want ___ (rice) with your chicken?",
      "answers": [
       "rice",
       "some rice"
      ],
      "why": "*rice* — неисчисляемое: слово не меняется.",
      "wrong": [
       {
        "a": [
         "rices"
        ],
        "why": "*rice* не считают — -s не добавляем: *rice*."
       },
       {
        "a": [
         "a rice"
        ],
        "why": "*a* — только с исчисляемыми. Rice — неисчисляемое: просто *rice*."
       }
      ],
      "other": "*rice* — неисчисляемое: оставь слово как есть."
     }
    },
    {
     "q": "There are three ___ (tomato) in the fridge.",
     "answers": [
      "tomatoes"
     ],
     "why": "Помидоров три — мн. ч. У *tomato* окончание *-es*: tomatoes.",
     "wrong": [
      {
       "a": [
        "tomatos"
       ],
       "why": "У *tomato* во мн. ч. окончание *-es*: tomatoes."
      },
      {
       "a": [
        "tomato"
       ],
       "why": "После *three* нужно мн. ч.: *tomatoes*."
      }
     ],
     "other": "Подумай: можно ли это посчитать штуками? Если да и их несколько — нужно -s / -es.",
     "retry": {
      "q": "Mum put two ___ (potato) in the soup.",
      "answers": [
       "potatoes"
      ],
      "why": "Картофелин две — мн. ч. У *potato* окончание *-es*: potatoes.",
      "wrong": [
       {
        "a": [
         "potatos"
        ],
        "why": "У *potato* во мн. ч. окончание *-es*: potatoes."
       },
       {
        "a": [
         "potato"
        ],
        "why": "После *two* нужно мн. ч.: *potatoes*."
       }
      ],
      "other": "Подумай: можно ли это посчитать штуками? Если да и их несколько — нужно -s / -es."
     }
    },
    {
     "q": "My little brother doesn't like ___ (cheese).",
     "answers": [
      "cheese"
     ],
     "why": "*cheese* — неисчисляемое: слово не меняется.",
     "wrong": [
      {
       "a": [
        "cheeses"
       ],
       "why": "*cheese* — неисчисляемое: -s не добавляем."
      },
      {
       "a": [
        "a cheese"
       ],
       "why": "*a* — только с исчисляемыми. Cheese — неисчисляемое: просто *cheese*."
      }
     ],
     "other": "*cheese* — неисчисляемое: оставь слово как есть.",
     "retry": {
      "q": "I drink ___ (milk) every morning.",
      "answers": [
       "milk"
      ],
      "why": "*milk* — неисчисляемое: слово не меняется.",
      "wrong": [
       {
        "a": [
         "milks"
        ],
        "why": "*milk* — жидкость, неисчисляемое: -s не добавляем."
       },
       {
        "a": [
         "a milk"
        ],
        "why": "*a* — только с исчисляемыми. Milk — неисчисляемое: просто *milk*."
       }
      ],
      "other": "*milk* — неисчисляемое: оставь слово как есть."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Список покупок",
   "say": "Выбери подходящее слово в каждой реплике.",
   "hint": "Неисчисляемое (butter, rice, tea…) — без a и без -s. После числа — исчисляемое с -s / -es.",
   "items": [
    {
     "names": [
      "Kate",
      "Mum"
     ],
     "scene": "Кейт и мама составляют список покупок для праздника.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, what do we need for the party?"
      },
      {
       "who": 1,
       "t": "We need ___ and butter for the cake.",
       "opts": [
        {
         "t": "flour",
         "ok": true,
         "why": "*flour* — неисчисляемое: без a и без -s."
        },
        {
         "t": "flours",
         "why": "Муку не считают — -s не нужно: *flour*."
        },
        {
         "t": "a flour",
         "why": "*a* — только с исчисляемыми. Flour — неисчисляемое: просто *flour*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about fruit?"
      },
      {
       "who": 1,
       "t": "Let's buy ten ___.",
       "opts": [
        {
         "t": "bananas",
         "ok": true,
         "why": "Бананы можно посчитать, их десять — мн. ч.: *bananas*."
        },
        {
         "t": "banana",
         "why": "После *ten* нужно мн. ч.: *bananas*."
        },
        {
         "t": "bread",
         "why": "*bread* — неисчисляемое, с числом ten не употребляется. И это не фрукт!"
        }
       ]
      },
      {
       "who": 0,
       "t": "Can we make ___ too? I love it!",
       "opts": [
        {
         "t": "lemonade",
         "ok": true,
         "why": "*lemonade* — жидкость, неисчисляемое: без a и без -s."
        },
        {
         "t": "lemonades",
         "why": "Лимонад не считают — -s не нужно: *lemonade*."
        },
        {
         "t": "a lemonade",
         "why": "Сделать лимонад (напиток вообще) — без a: *make lemonade*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good idea! Then we need lemons, ___ and water.",
       "opts": [
        {
         "t": "sugar",
         "ok": true,
         "why": "*sugar* — неисчисляемое: без a и без -s."
        },
        {
         "t": "sugars",
         "why": "Сахар не считают — -s не нужно: *sugar*."
        },
        {
         "t": "a sugar",
         "why": "*a* — только с исчисляемыми. Sugar — неисчисляемое: просто *sugar*."
        }
       ]
      }
     ],
     "why": "Неисчисляемые (flour, lemonade, sugar) — без a и без -s. Исчисляемые после числа — во мн. ч.: ten bananas.",
     "retry": {
      "names": [
       "Ben",
       "Dad"
      ],
      "scene": "Бен с папой готовят ужин.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, what are we cooking tonight?"
       },
       {
        "who": 1,
        "t": "Pasta with ___ and tomatoes.",
        "opts": [
         {
          "t": "cheese",
          "ok": true,
          "why": "*cheese* — неисчисляемое: без a и без -s."
         },
         {
          "t": "cheeses",
          "why": "Сыр здесь не считают — -s не нужно: *cheese*."
         },
         {
          "t": "a cheese",
          "why": "*a* — только с исчисляемыми. Cheese — неисчисляемое: просто *cheese*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Have we got tomatoes?"
       },
       {
        "who": 1,
        "t": "Yes, we've got four ___.",
        "opts": [
         {
          "t": "tomatoes",
          "ok": true,
          "why": "Помидоры можно посчитать, их четыре — *tomatoes*."
         },
         {
          "t": "tomato",
          "why": "После *four* нужно мн. ч.: *tomatoes*."
         },
         {
          "t": "salt",
          "why": "*salt* — неисчисляемое, с числом four не употребляется."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can I put ___ in the water?",
        "opts": [
         {
          "t": "salt",
          "ok": true,
          "why": "*salt* — неисчисляемое: без a и без -s."
         },
         {
          "t": "salts",
          "why": "Соль не считают — -s не нужно: *salt*."
         },
         {
          "t": "a salt",
          "why": "*a* — только с исчисляемыми. Salt — неисчисляемое: просто *salt*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, please. Thank you, Ben!"
       }
      ],
      "why": "Неисчисляемые (cheese, salt) — без a и без -s. Исчисляемые после числа — во мн. ч.: four tomatoes."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Неисчисляемое — без a / an, без -s и без числа перед ним. Исчисляемое после two, five… — с -s / -es.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Mum needs three eggs for the cake.",
       "ok": true,
       "why": "Всё верно: яйца считаем — three eggs.",
       "brief": "Исчисляемое после числа — с -s."
      },
      {
       "s": "We need flours for the pancakes.",
       "ok": false,
       "why": "*flour* — неисчисляемое, -s не бывает: We need flour for the pancakes.",
       "brief": "Flour — без -s."
      },
      {
       "s": "There is rice in the bowl.",
       "ok": true,
       "why": "Всё верно: *rice* — неисчисляемое, без a и без -s.",
       "brief": "Rice — без a и без -s."
      },
      {
       "s": "Please buy two butters.",
       "ok": false,
       "why": "*butter* нельзя посчитать числом и поставить -s. Можно: Please buy butter.",
       "brief": "Butter — неисчисляемое."
      },
      {
       "s": "I've got five carrot in my bag.",
       "ok": false,
       "why": "После *five* нужно мн. ч.: five carrots.",
       "brief": "После числа — carrots."
      }
     ],
     "why": "Неисчисляемые (flour, rice, butter) — без a / an и без -s. Исчисляемые после числа — с -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Dad bought six apples.",
        "ok": true,
        "why": "Всё верно: яблоки считаем — six apples.",
        "brief": "Исчисляемое после числа — с -s."
       },
       {
        "s": "I drink milks every day.",
        "ok": false,
        "why": "*milk* — неисчисляемое, -s не бывает: I drink milk every day.",
        "brief": "Milk — без -s."
       },
       {
        "s": "There is cheese on the pizza.",
        "ok": true,
        "why": "Всё верно: *cheese* — неисчисляемое, без a и без -s.",
        "brief": "Cheese — без a и без -s."
       },
       {
        "s": "There are two bread on the table.",
        "ok": false,
        "why": "*bread* — неисчисляемое, его не считают числом. Можно: There is bread on the table.",
        "brief": "Bread числом не считают."
       },
       {
        "s": "Kate has got four sandwiches.",
        "ok": true,
        "why": "Всё верно: бутерброды считаем — four sandwiches.",
        "brief": "После числа — sandwiches."
       }
      ],
      "why": "Неисчисляемые (milk, cheese, bread) — без a / an, без -s и без числа. Исчисляемые после числа — с -s / -es."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Напиши всё предложение целиком.",
   "hint": "Исчисляемое: одна штука — a / an, несколько — число и -s / -es, there are. Неисчисляемое: без числа, без -s, there is.",
   "items": [
    {
     "src": "There is a tomato in the salad.",
     "task": "Скажи, что помидоров три (three).",
     "answers": [
      "There are three tomatoes in the salad."
     ],
     "why": "Помидоров три — мн. ч.: *there are three tomatoes*.",
     "wrong": [
      {
       "a": [
        "There are three tomato in the salad."
       ],
       "why": "После *three* нужно мн. ч.: tomato*es*."
      },
      {
       "a": [
        "There is three tomatoes in the salad."
       ],
       "why": "Помидоров несколько — нужно *there are*."
      }
     ],
     "other": "Начни так: There are three … — и не забудь окончание -es.",
     "retry": {
      "src": "There is a potato in the bag.",
      "task": "Скажи, что картофелин две (two).",
      "answers": [
       "There are two potatoes in the bag."
      ],
      "why": "Картофелин две — мн. ч.: *there are two potatoes*.",
      "wrong": [
       {
        "a": [
         "There are two potato in the bag."
        ],
        "why": "После *two* нужно мн. ч.: potato*es*."
       },
       {
        "a": [
         "There is two potatoes in the bag."
        ],
        "why": "Картофелин несколько — нужно *there are*."
       }
      ],
      "other": "Начни так: There are two … — и не забудь окончание -es."
     }
    },
    {
     "src": "I've got an apple.",
     "task": "Скажи, что у тебя два яблока (two).",
     "answers": [
      "I've got two apples.",
      "I have got two apples.",
      "I have two apples."
     ],
     "why": "Яблок два — *an* убираем, ставим *two* и -s: *two apples*.",
     "wrong": [
      {
       "a": [
        "I've got two apple.",
        "I have got two apple."
       ],
       "why": "После *two* нужно мн. ч.: apple*s*."
      },
      {
       "a": [
        "I've got two an apples.",
        "I have got two an apples."
       ],
       "why": "*an* — только для одной штуки. С числом: *two apples*."
      }
     ],
     "other": "Замени *an apple* на two … с окончанием -s.",
     "retry": {
      "src": "She has got an orange.",
      "task": "Скажи, что у неё три апельсина (three).",
      "answers": [
       "She has got three oranges.",
       "She's got three oranges.",
       "She has three oranges."
      ],
      "why": "Апельсинов три — *an* убираем, ставим *three* и -s: *three oranges*.",
      "wrong": [
       {
        "a": [
         "She has got three orange.",
         "She's got three orange."
        ],
        "why": "После *three* нужно мн. ч.: orange*s*."
       },
       {
        "a": [
         "She has got three an oranges.",
         "She's got three an oranges."
        ],
        "why": "*an* — только для одной штуки. С числом: *three oranges*."
       }
      ],
      "other": "Замени *an orange* на three … с окончанием -s."
     }
    },
    {
     "src": "There are two sandwiches on the plate.",
     "task": "Замени sandwiches на cheese. Сыр не считают — убери число.",
     "answers": [
      "There is cheese on the plate.",
      "There's cheese on the plate.",
      "There is some cheese on the plate.",
      "There's some cheese on the plate."
     ],
     "why": "*cheese* — неисчисляемое: без числа и без -s, и с ним *there is*.",
     "wrong": [
      {
       "a": [
        "There are cheese on the plate."
       ],
       "why": "С неисчисляемым — *there is*: There is cheese."
      },
      {
       "a": [
        "There are two cheese on the plate.",
        "There is two cheese on the plate.",
        "There are two cheeses on the plate."
       ],
       "why": "Сыр не считают — число *two* убираем: There is cheese on the plate."
      }
     ],
     "other": "Начни так: There is cheese … — без числа.",
     "retry": {
      "src": "There are three lemons in the bowl.",
      "task": "Замени lemons на rice. Рис не считают — убери число.",
      "answers": [
       "There is rice in the bowl.",
       "There's rice in the bowl.",
       "There is some rice in the bowl.",
       "There's some rice in the bowl."
      ],
      "why": "*rice* — неисчисляемое: без числа и без -s, и с ним *there is*.",
      "wrong": [
       {
        "a": [
         "There are rice in the bowl."
        ],
        "why": "С неисчисляемым — *there is*: There is rice."
       },
       {
        "a": [
         "There are three rice in the bowl.",
         "There is three rice in the bowl.",
         "There are three rices in the bowl."
        ],
        "why": "Рис не считают — число *three* убираем: There is rice in the bowl."
       }
      ],
      "other": "Начни так: There is rice … — без числа."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Неисчисляемые слова — без -s. Исчисляемые после числа — с -s / -es.",
   "items": [
    {
     "ru": "Для лимонада нам нужны вода, сахар и три лимона.",
     "words": [
      "we",
      "need",
      "water,",
      "sugar",
      "and",
      "three",
      "lemons",
      "for",
      "the",
      "lemonade"
     ],
     "extra": [
      "sugars"
     ],
     "answer": "We need water, sugar and three lemons for the lemonade.",
     "alt": [
      "For the lemonade we need water, sugar and three lemons.",
      "For the lemonade we need sugar, three lemons and water.",
      "For the lemonade we need sugar, water and three lemons.",
      "For the lemonade we need three lemons, sugar and water.",
      "For the lemonade we need three lemons, water and sugar.",
      "For the lemonade we need water, three lemons and sugar.",
      "We need sugar, three lemons and water for the lemonade.",
      "We need sugar, water and three lemons for the lemonade.",
      "We need three lemons, sugar and water for the lemonade.",
      "We need three lemons, water and sugar for the lemonade.",
      "We need water, three lemons and sugar for the lemonade."
     ],
     "why": "Вода и сахар — неисчисляемые (water, sugar), лимонов три — *three lemons*.",
     "extraWhy": {
      "sugars": "*sugar* — неисчисляемое, -s не бывает."
     },
     "other": "Начни с We need, потом — что нужно, в конце — for the lemonade.",
     "retry": {
      "ru": "Для блинов нам нужны мука, молоко и два яйца.",
      "words": [
       "we",
       "need",
       "flour,",
       "milk",
       "and",
       "two",
       "eggs",
       "for",
       "the",
       "pancakes"
      ],
      "extra": [
       "milks"
      ],
      "answer": "We need flour, milk and two eggs for the pancakes.",
      "alt": [
       "For the pancakes we need flour, milk and two eggs.",
       "For the pancakes we need flour, two eggs and milk.",
       "For the pancakes we need milk, flour and two eggs.",
       "For the pancakes we need milk, two eggs and flour.",
       "For the pancakes we need two eggs, flour and milk.",
       "For the pancakes we need two eggs, milk and flour.",
       "We need flour, two eggs and milk for the pancakes.",
       "We need milk, flour and two eggs for the pancakes.",
       "We need milk, two eggs and flour for the pancakes.",
       "We need two eggs, flour and milk for the pancakes.",
       "We need two eggs, milk and flour for the pancakes."
      ],
      "why": "Мука и молоко — неисчисляемые (flour, milk), яиц два — *two eggs*.",
      "extraWhy": {
       "milks": "*milk* — неисчисляемое, -s не бывает."
      },
      "other": "Начни с We need, потом — что нужно, в конце — for the pancakes."
     }
    },
    {
     "ru": "Мама купила сыр и пять апельсинов.",
     "words": [
      "Mum",
      "bought",
      "cheese",
      "and",
      "five",
      "oranges"
     ],
     "extra": [
      "cheeses"
     ],
     "answer": "Mum bought cheese and five oranges.",
     "alt": [
      "Mum bought five oranges and cheese."
     ],
     "why": "*cheese* — неисчисляемое, без -s; апельсинов пять — *five oranges*.",
     "extraWhy": {
      "cheeses": "*cheese* — неисчисляемое: без -s."
     },
     "other": "Начни с Mum bought.",
     "retry": {
      "ru": "Папа купил рис и три помидора.",
      "words": [
       "Dad",
       "bought",
       "rice",
       "and",
       "three",
       "tomatoes"
      ],
      "extra": [
       "rices"
      ],
      "answer": "Dad bought rice and three tomatoes.",
      "alt": [
       "Dad bought three tomatoes and rice."
      ],
      "why": "*rice* — неисчисляемое, без -s; помидоров три — *three tomatoes*.",
      "extraWhy": {
       "rices": "*rice* — неисчисляемое: без -s."
      },
      "other": "Начни с Dad bought."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Неисчисляемые (milk, tea, butter…) — без -s и без a / an. Исчисляемые после two, three… — с -s / -es.",
   "items": [
    {
     "s": "Can you buy rices and four lemons?",
     "bad": 3,
     "fix": [
      "rice"
     ],
     "why": "*rice* — неисчисляемое, без -s: Can you buy *rice* and four lemons?",
     "wrong": [
      {
       "a": [
        "a rice"
       ],
       "why": "*a* — только с исчисляемыми. Нужно просто *rice*."
      }
     ],
     "pick": {
      "6": "*lemons* — исчисляемое, их четыре: -s на месте. Ошибка в другом слове."
     },
     "retry": {
      "s": "Dad bought breads and five apples.",
      "bad": 2,
      "fix": [
       "bread"
      ],
      "why": "*bread* — неисчисляемое, без -s: Dad bought *bread* and five apples.",
      "wrong": [
       {
        "a": [
         "a bread"
        ],
        "why": "*a* — только с исчисляемыми. Нужно просто *bread*."
       }
      ],
      "pick": {
       "5": "*apples* — исчисляемое, их пять: -s на месте. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "There are three sandwich on the plate.",
     "bad": 3,
     "fix": [
      "sandwiches"
     ],
     "why": "После *three* — мн. ч.; после ch пишем -es: *sandwiches*.",
     "wrong": [
      {
       "a": [
        "sandwichs"
       ],
       "why": "После *ch* окончание *-es*: sandwiches."
      }
     ],
     "pick": {
      "1": "*are* — верно: бутербродов три, значит there are. Ошибка в другом слове.",
      "2": "*three* — на месте. Посмотри на слово после числа."
     },
     "retry": {
      "s": "We need six potato for the soup.",
      "bad": 3,
      "fix": [
       "potatoes"
      ],
      "why": "После *six* — мн. ч.; у potato окончание -es: *potatoes*.",
      "wrong": [
       {
        "a": [
         "potatos"
        ],
        "why": "У *potato* во мн. ч. окончание *-es*: potatoes."
       }
      ],
      "pick": {
       "2": "*six* — на месте. Посмотри на слово после числа."
      }
     }
    },
    {
     "s": "For the cake we need eggs, flour and sugars.",
     "bad": 8,
     "fix": [
      "sugar"
     ],
     "why": "*sugar* — неисчисляемое, без -s: flour and *sugar*.",
     "wrong": [
      {
       "a": [
        "a sugar"
       ],
       "why": "*a* — только с исчисляемыми. Нужно просто *sugar*."
      }
     ],
     "pick": {
      "5": "*eggs* — исчисляемое, -s на месте. Ошибка в другом слове.",
      "6": "*flour* — без -s, верно. Ошибка в другом слове."
     },
     "retry": {
      "s": "I like pasta with tomatoes and cheeses.",
      "bad": 6,
      "fix": [
       "cheese"
      ],
      "why": "*cheese* — неисчисляемое, без -s: tomatoes and *cheese*.",
      "wrong": [
       {
        "a": [
         "a cheese"
        ],
        "why": "*a* — только с исчисляемыми. Нужно просто *cheese*."
       }
      ],
      "pick": {
       "4": "*tomatoes* — исчисляемое, -s на месте. Ошибка в другом слове.",
       "2": "*pasta* — неисчисляемое, без -s, верно. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
