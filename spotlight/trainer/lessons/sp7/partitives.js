/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-partitives",
 "grade": 7,
 "group": "10+",
 "module": "Module 9 · Shopping time",
 "topic": "Partitives (a bottle of…)",
 "title": "a bottle of, a loaf of: сколько чего купить",
 "memo": {
  "rule": "Молоко, хлеб, сахар штуками не считают. Считают *упаковки и порции*: бутылка воды, батон хлеба. По-английски: упаковка + {b:of} + продукт.",
  "table": {
   "head": [
    "Упаковка",
    "С чем"
   ],
   "rows": [
    [
     "a bottle {b:of}\nбутылка",
     "water, lemonade, Coke\nвода, лимонад, кола"
    ],
    [
     "a glass {b:of}\nстакан",
     "water, milk, juice\nвода, молоко, сок"
    ],
    [
     "a carton {b:of}\nпакет",
     "milk, juice\nмолоко, сок"
    ],
    [
     "a cup {b:of}\nчашка",
     "tea, coffee\nчай, кофе"
    ],
    [
     "a bowl {b:of}\nтарелка, миска",
     "soup, rice\nсуп, рис"
    ],
    [
     "a packet {b:of}\nпачка",
     "pasta, crisps, biscuits\nмакароны, чипсы, печенье"
    ],
    [
     "a slice {b:of}\nломтик, кусок",
     "cheese, pizza, cake\nсыр, пицца, торт"
    ],
    [
     "a loaf {b:of}\nбатон, буханка",
     "bread\nхлеб"
    ],
    [
     "a kilo {b:of}\nкилограмм",
     "sugar, apples, potatoes\nсахар, яблоки, картошка"
    ],
    [
     "a bar {b:of}\nплитка",
     "chocolate\nшоколад"
    ]
   ]
  },
  "tables": [
   {
    "title": "Две, три… — окончание у упаковки",
    "head": [
     "Одна",
     "Несколько"
    ],
    "rows": [
     [
      "a bottle of milk\nбутылка молока",
      "two bottle{o:s} of milk\nдве бутылки молока"
     ],
     [
      "a glass of water\nстакан воды",
      "three glass{o:es} of water\nтри стакана воды"
     ],
     [
      "a loaf of bread\nбатон хлеба",
      "two loa{o:ves} of bread\nдва батона хлеба"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "two bottles of milks",
    "good": "two bottles of milk",
    "why": "*-s* получает упаковка, а не продукт."
   },
   {
    "bad": "two loafs of bread",
    "good": "two loaves of bread",
    "why": "loaf → *loaves*."
   },
   {
    "bad": "a bottle water",
    "good": "a bottle of water",
    "why": "Без *of* нельзя."
   }
  ],
  "remember": "Упаковка + {b:of} + продукт. Много упаковок — {o:-s} у упаковки: two cup{o:s} of tea.",
  "note": "glass → glass*es* (как bus → buses), kilo → kilo*s*.",
  "examples": [
   {
    "en": "Can I have a glass of water, please?",
    "ru": "Можно мне стакан воды?"
   },
   {
    "en": "We need two loaves of bread and a carton of milk.",
    "ru": "Нам нужны два батона хлеба и пакет молока."
   },
   {
    "en": "Dad bought a kilo of sugar and three bars of chocolate.",
    "ru": "Папа купил килограмм сахара и три плитки шоколада."
   },
   {
    "en": "I had a bowl of soup for lunch.",
    "ru": "На обед я съел тарелку супа."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что в какой упаковке?",
   "hint": "Представь продукт в магазине: в чём он продаётся или в чём его подают?",
   "items": [
    {
     "pairs": [
      {
       "l": "a bar of",
       "r": "chocolate",
       "why": "*a bar of chocolate* — плитка шоколада."
      },
      {
       "l": "a loaf of",
       "r": "bread",
       "why": "*a loaf of bread* — батон (буханка) хлеба."
      },
      {
       "l": "a cup of",
       "r": "coffee",
       "why": "*a cup of coffee* — чашка кофе."
      },
      {
       "l": "a carton of",
       "r": "milk",
       "why": "*a carton of milk* — пакет молока."
      },
      {
       "l": "a packet of",
       "r": "crisps",
       "why": "*a packet of crisps* — пачка чипсов."
      },
      {
       "l": "a bowl of",
       "r": "soup",
       "why": "*a bowl of soup* — тарелка супа."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "a bottle of",
        "r": "lemonade",
        "why": "*a bottle of lemonade* — бутылка лимонада."
       },
       {
        "l": "a packet of",
        "r": "crisps",
        "why": "*a packet of crisps* — пачка чипсов."
       },
       {
        "l": "a kilo of",
        "r": "potatoes",
        "why": "*a kilo of potatoes* — килограмм картошки."
       },
       {
        "l": "a cup of",
        "r": "tea",
        "why": "*a cup of tea* — чашка чая."
       },
       {
        "l": "a bar of",
        "r": "chocolate",
        "why": "*a bar of chocolate* — плитка шоколада."
       },
       {
        "l": "a loaf of",
        "r": "bread",
        "why": "*a loaf of bread* — батон хлеба."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери упаковку",
   "hint": "Упаковка + *of* + продукт: a *bottle of* water. Много упаковок — *-s* у упаковки: two bottle*s* of water (glass → glass*es*, loaf → loa*ves*).",
   "items": [
    {
     "q": "I'm thirsty. Can I have ___ water, please?",
     "opts": [
      {
       "t": "a glass of",
       "ok": true,
       "why": "Воду пьют из стакана: *a glass of* water."
      },
      {
       "t": "a loaf of",
       "why": "*a loaf of* — батон, так говорят только о хлебе."
      },
      {
       "t": "a slice of",
       "why": "*a slice of* — ломтик (сыра, пиццы). Воду ломтиками не режут."
      }
     ],
     "retry": {
      "q": "It's cold outside. Let's have ___ hot chocolate.",
      "opts": [
       {
        "t": "a cup of",
        "ok": true,
        "why": "Горячий шоколад — напиток, его пьют из чашки: *a cup of*."
       },
       {
        "t": "a bar of",
        "why": "*a bar of chocolate* — плитка шоколада. А горячий шоколад пьют из чашки: *a cup of*."
       },
       {
        "t": "a kilo of",
        "why": "*a kilo of* — килограмм (сахара, яблок). Напиток пьют из чашки: *a cup of*."
       }
      ]
     }
    },
    {
     "q": "We need ___ bread for the sandwiches.",
     "opts": [
      {
       "t": "a loaf of",
       "ok": true,
       "why": "Хлеб покупают батонами: *a loaf of* bread."
      },
      {
       "t": "a bottle of",
       "why": "*a bottle of* — бутылка, это для напитков."
      },
      {
       "t": "a cup of",
       "why": "*a cup of* — чашка (чая, кофе). Хлеб — *a loaf of*."
      }
     ],
     "retry": {
      "q": "Mum bought ___ chocolate for the cake.",
      "opts": [
       {
        "t": "a bar of",
        "ok": true,
        "why": "Шоколад продаётся плитками: *a bar of* chocolate."
       },
       {
        "t": "a carton of",
        "why": "*a carton of* — пакет (молока, сока). Шоколад — *a bar of*."
       },
       {
        "t": "a glass of",
        "why": "*a glass of* — стакан, это для напитков. Шоколад — *a bar of*."
       }
      ]
     }
    },
    {
     "q": "Can you buy two ___ bread, please?",
     "opts": [
      {
       "t": "loaves of",
       "ok": true,
       "why": "loaf → *loaves*, и не забываем *of*: two loaves of bread."
      },
      {
       "t": "loafs of",
       "why": "У loaf особое мн. ч.: f → *ves*, loa*ves*."
      },
      {
       "t": "loaf of",
       "why": "Батонов два — нужно мн. ч.: two *loaves* of."
      }
     ],
     "retry": {
      "q": "Two ___ orange juice, please!",
      "opts": [
       {
        "t": "glasses of",
        "ok": true,
        "why": "glass → *glasses*, и не забываем *of*: two glasses of juice."
       },
       {
        "t": "glass of",
        "why": "Стаканов два — нужно мн. ч.: two *glasses* of."
       },
       {
        "t": "glasses",
        "why": "Не хватает *of*: two glasses *of* orange juice."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Две, три…",
   "say": "Впиши слово из скобок во мн. ч.",
   "hint": "Обычно + *s*: packets, slices, kilos. Но glass → glass*es*, loaf → loa*ves*.",
   "items": [
    {
     "q": "We need two ___ of pasta for dinner. (packet)",
     "answers": [
      "packets"
     ],
     "why": "Две пачки — *packets*: + s.",
     "wrong": [
      {
       "a": [
        "packet"
       ],
       "why": "Пачек две — нужно мн. ч.: *packets*."
      },
      {
       "a": [
        "packets of"
       ],
       "why": "*of* уже стоит после пропуска. Впиши только *packets*."
      }
     ],
     "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves).",
     "retry": {
      "q": "Mum asked me to buy two ___ of chocolate. (bar)",
      "answers": [
       "bars"
      ],
      "why": "Две плитки — *bars*: + s.",
      "wrong": [
       {
        "a": [
         "bar"
        ],
        "why": "Плиток две — нужно мн. ч.: *bars*."
       },
       {
        "a": [
         "bars of"
        ],
        "why": "*of* уже стоит после пропуска. Впиши только *bars*."
       }
      ],
      "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves)."
     }
    },
    {
     "q": "Can you get three ___ of bread at the baker's? (loaf)",
     "answers": [
      "loaves"
     ],
     "why": "loaf → *loaves*: f меняется на v + es.",
     "wrong": [
      {
       "a": [
        "loafs"
       ],
       "why": "У loaf особое мн. ч.: f → *ves*, loa*ves*."
      },
      {
       "a": [
        "loaf"
       ],
       "why": "Батонов три — нужно мн. ч.: *loaves*."
      }
     ],
     "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves).",
     "retry": {
      "q": "We always buy two ___ of bread on Saturdays. (loaf)",
      "answers": [
       "loaves"
      ],
      "why": "loaf → *loaves*: f меняется на v + es.",
      "wrong": [
       {
        "a": [
         "loafs"
        ],
        "why": "У loaf особое мн. ч.: f → *ves*, loa*ves*."
       },
       {
        "a": [
         "loaf"
        ],
        "why": "Батонов два — нужно мн. ч.: *loaves*."
       }
      ],
      "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves)."
     }
    },
    {
     "q": "Can we have two ___ of water, please? (glass)",
     "answers": [
      "glasses"
     ],
     "why": "glass кончается на -s, поэтому + *es*: glass*es*.",
     "wrong": [
      {
       "a": [
        "glass",
        "glasss"
       ],
       "why": "Слово кончается на -s — добавляем *es*: glass*es*."
      },
      {
       "a": [
        "glases"
       ],
       "why": "В слове два s: glass → glass*es*."
      }
     ],
     "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves).",
     "retry": {
      "q": "The children drank three ___ of lemonade. (glass)",
      "answers": [
       "glasses"
      ],
      "why": "glass кончается на -s, поэтому + *es*: glass*es*.",
      "wrong": [
       {
        "a": [
         "glass",
         "glasss"
        ],
        "why": "Слово кончается на -s — добавляем *es*: glass*es*."
       },
       {
        "a": [
         "glases"
        ],
        "why": "В слове два s: glass → glass*es*."
       }
      ],
      "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves)."
     }
    },
    {
     "q": "I'm hungry! I ate four ___ of pizza. (slice)",
     "answers": [
      "slices"
     ],
     "why": "Четыре куска — *slices*: + s.",
     "wrong": [
      {
       "a": [
        "slice"
       ],
       "why": "Кусков четыре — нужно мн. ч.: *slices*."
      },
      {
       "a": [
        "sliceses",
        "slicees"
       ],
       "why": "slice уже кончается на e — просто + *s*: slices."
      }
     ],
     "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves).",
     "retry": {
      "q": "We need three ___ of potatoes for the soup. (kilo)",
      "answers": [
       "kilos"
      ],
      "why": "Три килограмма — *kilos*: + s.",
      "wrong": [
       {
        "a": [
         "kilo"
        ],
        "why": "Килограммов три — нужно мн. ч.: *kilos*."
       },
       {
        "a": [
         "kiloes"
        ],
        "why": "У kilo мн. ч. просто + *s*: kilos."
       }
      ],
      "other": "Поставь слово в скобках во мн. ч. (обычно + s; glass → glasses, loaf → loaves)."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как будет «две…»?",
   "say": "Разложи слова по тому, как они образуют мн. ч.",
   "hint": "Посмотри на конец слова: -s → + es, -f → ves, остальные — просто + s.",
   "items": [
    {
     "cols": [
      "+ s",
      "+ es",
      "f → ves"
     ],
     "why": "Обычно + *s* (bottles, kilos), после s — + *es* (glasses), loaf → *loaves*.",
     "cards": [
      {
       "t": "bottle",
       "c": 0,
       "why": "bottle → bottle*s*."
      },
      {
       "t": "glass",
       "c": 1,
       "why": "glass кончается на -s → glass*es*."
      },
      {
       "t": "loaf",
       "c": 2,
       "why": "loaf → loa*ves*."
      },
      {
       "t": "packet",
       "c": 0,
       "why": "packet → packet*s*."
      },
      {
       "t": "kilo",
       "c": 0,
       "why": "kilo → kilo*s* (не kiloes)."
      },
      {
       "t": "slice",
       "c": 0,
       "why": "slice → slice*s*."
      }
     ],
     "retry": {
      "cols": [
       "+ s",
       "+ es",
       "f → ves"
      ],
      "why": "Обычно + *s* (bottles, kilos), после s — + *es* (glasses), loaf → *loaves*.",
      "cards": [
       {
        "t": "cup",
        "c": 0,
        "why": "cup → cup*s*."
       },
       {
        "t": "loaf",
        "c": 2,
        "why": "loaf → loa*ves*."
       },
       {
        "t": "carton",
        "c": 0,
        "why": "carton → carton*s*."
       },
       {
        "t": "glass",
        "c": 1,
        "why": "glass кончается на -s → glass*es*."
       },
       {
        "t": "bowl",
        "c": 0,
        "why": "bowl → bowl*s*."
       },
       {
        "t": "bar",
        "c": 0,
        "why": "bar → bar*s*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В магазине и в кафе",
   "say": "Выбери подходящий вариант.",
   "hint": "Упаковка + *of* + продукт: a *bottle of* water. Много упаковок — *-s* у упаковки: two bottle*s* of water (glass → glass*es*, loaf → loa*ves*).",
   "items": [
    {
     "names": [
      "Shop assistant",
      "Tom"
     ],
     "scene": "Том покупает продукты в магазине у дома.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning! Can I help you?"
      },
      {
       "who": 1,
       "t": "Yes, please. Can I have ___ bread?",
       "opts": [
        {
         "t": "a loaf of",
         "ok": true,
         "why": "Хлеб — батонами: *a loaf of* bread."
        },
        {
         "t": "a loaf",
         "why": "Не хватает *of*: a loaf *of* bread."
        },
        {
         "t": "a bread",
         "why": "*bread* штуками не считают — нужно *a loaf of* bread."
        }
       ]
      },
      {
       "who": 0,
       "t": "Here you are."
      },
      {
       "who": 1,
       "t": "Two ___ milk, please.",
       "opts": [
        {
         "t": "cartons of",
         "ok": true,
         "why": "Два пакета — *cartons* + *of*."
        },
        {
         "t": "carton of",
         "why": "Пакетов два — нужно мн. ч.: *cartons* of."
        },
        {
         "t": "cartons",
         "why": "Не хватает *of*: two cartons *of* milk."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sure. Anything else?"
      },
      {
       "who": 1,
       "t": "And ___ chocolate for my sister.",
       "opts": [
        {
         "t": "a bar of",
         "ok": true,
         "why": "Шоколад — плиткой: *a bar of* chocolate."
        },
        {
         "t": "a bottle of",
         "why": "*a bottle of* — бутылка, это для напитков. Шоколад — *a bar of*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's £4.50, please."
      },
      {
       "who": 1,
       "t": "Here you are. Thank you!"
      }
     ],
     "why": "Упаковка + *of* + продукт. Много упаковок — *-s* у упаковки: two cartons of milk, two loaves of bread.",
     "retry": {
      "names": [
       "Waiter",
       "Anna"
      ],
      "scene": "Анна обедает в кафе.",
      "lines": [
       {
        "who": 0,
        "t": "Hello! What would you like?"
       },
       {
        "who": 1,
        "t": "Can I have ___ tomato soup, please?",
        "opts": [
         {
          "t": "a bowl of",
          "ok": true,
          "why": "Суп подают в тарелке: *a bowl of* soup."
         },
         {
          "t": "a slice of",
          "why": "*a slice of* — ломтик (сыра, пиццы). Суп — *a bowl of*."
         },
         {
          "t": "a bowl",
          "why": "Не хватает *of*: a bowl *of* soup."
         }
        ]
       },
       {
        "who": 0,
        "t": "Of course. And to drink?"
       },
       {
        "who": 1,
        "t": "Two ___ orange juice, please. One is for my brother.",
        "opts": [
         {
          "t": "glasses of",
          "ok": true,
          "why": "Два стакана — *glasses* + *of*."
         },
         {
          "t": "glass of",
          "why": "Стаканов два — нужно мн. ч.: *glasses* of."
         },
         {
          "t": "glasses",
          "why": "Не хватает *of*: two glasses *of* juice."
         }
        ]
       },
       {
        "who": 0,
        "t": "Anything else?"
       },
       {
        "who": 1,
        "t": "Yes, two ___ chocolate cake!",
        "opts": [
         {
          "t": "slices of",
          "ok": true,
          "why": "Два куска торта — *slices of* cake."
         },
         {
          "t": "slice of",
          "why": "Кусков два — нужно мн. ч.: *slices* of."
         },
         {
          "t": "loaves of",
          "why": "*loaf* — только о хлебе. Торт — *slices of*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great choice!"
       }
      ],
      "why": "Упаковка + *of* + продукт. Много упаковок — *-s* у упаковки: two cartons of milk, two loaves of bread."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Так не говорят",
   "hint": "Представь, в чём продаётся или подаётся каждый продукт.",
   "items": [
    {
     "q": "Какое сочетание не подходит?",
     "cards": [
      {
       "t": "a slice of milk",
       "ok": true,
       "why": "Молоко не режут ломтиками: *a glass / a carton of* milk."
      },
      {
       "t": "a cup of tea",
       "why": "Чашка чая — верно."
      },
      {
       "t": "a bar of chocolate",
       "why": "Плитка шоколада — верно."
      },
      {
       "t": "a loaf of bread",
       "why": "Батон хлеба — верно."
      },
      {
       "t": "a bowl of rice",
       "why": "Тарелка риса — верно."
      }
     ],
     "why": "Лишнее — *a slice of milk*: молоко — в стакане или пакете (a glass / a carton of milk).",
     "retry": {
      "q": "Какое сочетание не подходит?",
      "cards": [
       {
        "t": "a loaf of juice",
        "ok": true,
        "why": "*loaf* — только о хлебе. Сок — *a glass / a carton of* juice."
       },
       {
        "t": "a glass of water",
        "why": "Стакан воды — верно."
       },
       {
        "t": "a packet of pasta",
        "why": "Пачка макарон — верно."
       },
       {
        "t": "a carton of milk",
        "why": "Пакет молока — верно."
       },
       {
        "t": "a kilo of sugar",
        "why": "Килограмм сахара — верно."
       }
      ],
      "why": "Лишнее — *a loaf of juice*: loaf — только о хлебе."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Упаковка + *of* + продукт: a *bottle of* water. Много упаковок — *-s* у упаковки: two bottle*s* of water (glass → glass*es*, loaf → loa*ves*).",
   "items": [
    {
     "ru": "Можно мне чашку чая, пожалуйста?",
     "words": [
      "can",
      "I",
      "have",
      "a",
      "cup",
      "of",
      "tea",
      "please"
     ],
     "extra": [
      "bar"
     ],
     "answer": "Can I have a cup of tea, please?",
     "why": "Чай — *a cup of* tea.",
     "extraWhy": {
      "bar": "*a bar of* — плитка (шоколада). Чай — *a cup of*."
     },
     "other": "Начни с Can I have a cup.",
     "alt": [
      "Please can I have a cup of tea?"
     ],
     "retry": {
      "ru": "Можно мне стакан молока, пожалуйста?",
      "words": [
       "can",
       "I",
       "have",
       "a",
       "glass",
       "of",
       "milk",
       "please"
      ],
      "extra": [
       "slice"
      ],
      "answer": "Can I have a glass of milk, please?",
      "why": "Молоко пьют из стакана — *a glass of* milk.",
      "extraWhy": {
       "slice": "*a slice of* — ломтик (сыра, пиццы). Молоко — *a glass of*."
      },
      "other": "Начни с Can I have a glass.",
      "alt": [
       "Please can I have a glass of milk?"
      ]
     }
    },
    {
     "ru": "Мы купили два батона хлеба и килограмм яблок.",
     "words": [
      "we",
      "bought",
      "two",
      "loaves",
      "of",
      "bread",
      "and",
      "a",
      "kilo",
      "of",
      "apples"
     ],
     "extra": [
      "loafs"
     ],
     "answer": "We bought two loaves of bread and a kilo of apples.",
     "why": "Два батона — *two loaves of* bread, килограмм — *a kilo of* apples.",
     "extraWhy": {
      "loafs": "loaf → *loaves*, «loafs» не бывает."
     },
     "other": "Начни с We bought two loaves.",
     "alt": [
      "We bought a kilo of apples and two loaves of bread."
     ],
     "retry": {
      "ru": "Папа купил три пачки печенья и бутылку воды.",
      "words": [
       "Dad",
       "bought",
       "three",
       "packets",
       "of",
       "biscuits",
       "and",
       "a",
       "bottle",
       "of",
       "water"
      ],
      "extra": [
       "packet"
      ],
      "answer": "Dad bought three packets of biscuits and a bottle of water.",
      "why": "Три пачки — *three packets of* biscuits, бутылка — *a bottle of* water.",
      "extraWhy": {
       "packet": "Пачек три — нужно мн. ч.: *packets*."
      },
      "other": "Начни с Dad bought three packets.",
      "alt": [
       "Dad bought a bottle of water and three packets of biscuits."
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь три вещи: есть ли *of*, стоит ли *-s* у упаковки, когда их несколько, и нет ли лишнего -s у продукта.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Can I have a glass of water, please?",
       "ok": true,
       "why": "Всё верно: *a glass of* water.",
       "brief": "a glass of — верно."
      },
      {
       "s": "We need two loafs of bread.",
       "ok": false,
       "why": "loaf → *loaves*: two loaves of bread.",
       "brief": "loaf → loaves."
      },
      {
       "s": "I bought three bars of chocolate.",
       "ok": true,
       "why": "Всё верно: три плитки — *bars of*.",
       "brief": "bars of — верно."
      },
      {
       "s": "Two bottles of lemonades, please.",
       "ok": false,
       "why": "-s получает упаковка, а не продукт: two bottles of *lemonade*.",
       "brief": "lemonade без -s."
      },
      {
       "s": "She had a bowl rice for dinner.",
       "ok": false,
       "why": "Не хватает *of*: a bowl *of* rice.",
       "brief": "Нужен of."
      }
     ],
     "why": "Проверь три вещи: есть ли *of*, стоит ли *-s* у упаковки, когда их несколько, и нет ли лишнего -s у продукта.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Mum bought two cartons of milk.",
        "ok": true,
        "why": "Всё верно: два пакета — *cartons of*.",
        "brief": "cartons of — верно."
       },
       {
        "s": "Can I have a slice pizza, please?",
        "ok": false,
        "why": "Не хватает *of*: a slice *of* pizza.",
        "brief": "Нужен of."
       },
       {
        "s": "We need three kilos of potatoes.",
        "ok": true,
        "why": "Всё верно: *kilos of* potatoes.",
        "brief": "kilos of — верно."
       },
       {
        "s": "Two glass of juice, please.",
        "ok": false,
        "why": "Стаканов два — мн. ч.: two *glasses* of juice.",
        "brief": "glass → glasses."
       },
       {
        "s": "There are four packets of crisps in the bag.",
        "ok": true,
        "why": "Всё верно: четыре пачки — *packets of*.",
        "brief": "packets of — верно."
       }
      ],
      "why": "Проверь три вещи: есть ли *of*, стоит ли *-s* у упаковки, когда их несколько, и нет ли лишнего -s у продукта."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Список покупок",
   "hint": "Слово-упаковка стоит прямо перед *of*.",
   "items": [
    {
     "task": "Нажми на все слова-упаковки (бутылка, пачка, батон…).",
     "text": "Mum gave me a list. I need two loaves of bread, a carton of milk and three bars of chocolate. Oh, and a bag for the shopping!",
     "ok": [
      8,
      12,
      17
     ],
     "notes": {
      "10": "Это сам продукт. Нажимать нужно на упаковку перед *of*.",
      "14": "Это сам продукт. Нажимать нужно на упаковку перед *of*.",
      "19": "Это сам продукт. Нажимать нужно на упаковку перед *of*.",
      "23": "Сумка для покупок — это не упаковка продукта: после bag нет *of*."
     },
     "why": "Упаковки: *loaves* of bread, *carton* of milk, *bars* of chocolate.",
     "retry": {
      "task": "Нажми на все слова-упаковки (бутылка, пачка, килограмм…).",
      "text": "We're making pizza tonight. Dad bought a kilo of tomatoes, two packets of cheese and a bottle of lemonade. It's going to be fun!",
      "ok": [
       7,
       11,
       16
      ],
      "notes": {
       "2": "Это просто блюдо, после него нет *of*.",
       "9": "Это сам продукт. Нажимать нужно на упаковку перед *of*.",
       "13": "Это сам продукт. Нажимать нужно на упаковку перед *of*.",
       "18": "Это сам продукт. Нажимать нужно на упаковку перед *of*."
      },
      "why": "Упаковки: *kilo* of tomatoes, *packets* of cheese, *bottle* of lemonade."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши, как правильно.",
   "hint": "Упаковка + *of* + продукт: a *bottle of* water. Много упаковок — *-s* у упаковки: two bottle*s* of water (glass → glass*es*, loaf → loa*ves*).",
   "items": [
    {
     "s": "Can I have two slice of cake, please?",
     "bad": 4,
     "fix": [
      "slices"
     ],
     "why": "Кусков два — *slices*: two slices of cake.",
     "wrong": [
      {
       "a": [
        "slices of"
       ],
       "why": "*of* уже есть в предложении. Впиши только *slices*."
      }
     ],
     "retry": {
      "s": "Mum bought two bar of chocolate.",
      "bad": 3,
      "fix": [
       "bars"
      ],
      "why": "Плиток две — *bars*: two bars of chocolate.",
      "wrong": [
       {
        "a": [
         "bars of"
        ],
        "why": "*of* уже есть в предложении. Впиши только *bars*."
       }
      ]
     }
    },
    {
     "s": "We need three loafs of bread.",
     "bad": 3,
     "fix": [
      "loaves"
     ],
     "why": "loaf → *loaves*: three loaves of bread.",
     "wrong": [
      {
       "a": [
        "loafes",
        "loaf"
       ],
       "why": "Мн. ч. от loaf — *loaves*: f → v + es."
      }
     ],
     "retry": {
      "s": "Can you get two loafs of bread?",
      "bad": 4,
      "fix": [
       "loaves"
      ],
      "why": "loaf → *loaves*: two loaves of bread.",
      "wrong": [
       {
        "a": [
         "loafes",
         "loaf"
        ],
        "why": "Мн. ч. от loaf — *loaves*: f → v + es."
       }
      ]
     }
    },
    {
     "s": "I'd like two bottles of waters, please.",
     "bad": 5,
     "fix": [
      "water"
     ],
     "why": "-s получает упаковка (bottles), а продукт остаётся без -s: two bottles of *water*.",
     "wrong": [
      {
       "a": [
        "bottles"
       ],
       "why": "bottles уже стоит перед of. Ошибка — лишнее -s у *water*."
      }
     ],
     "retry": {
      "s": "Three cups of teas, please.",
      "bad": 3,
      "fix": [
       "tea"
      ],
      "why": "-s получает упаковка (cups), а продукт остаётся без -s: three cups of *tea*.",
      "wrong": [
       {
        "a": [
         "cups"
        ],
        "why": "cups уже стоит перед of. Ошибка — лишнее -s у *tea*."
       }
      ]
     }
    }
   ]
  }
 ]
};
