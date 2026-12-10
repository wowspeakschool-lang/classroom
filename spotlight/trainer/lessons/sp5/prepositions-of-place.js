/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-prepositions-of-place",
 "grade": 5,
 "group": "10+",
 "module": "Module 3 · My home, my castle",
 "topic": "Prepositions of place",
 "title": "in, on, under, next to, in front of, behind",
 "memo": {
  "rule": "Предлоги места отвечают на вопрос «где?». Ставим их *перед* предметом: on *the desk* — на столе.",
  "table": {
   "head": [
    "Предлог",
    "Пример"
   ],
   "rows": [
    [
     "{b:in}\nв, внутри",
     "The clothes are {b:in} the wardrobe.\nОдежда в шкафу."
    ],
    [
     "{b:on}\nна (сверху)",
     "The lamp is {b:on} the desk.\nЛампа на столе."
    ],
    [
     "{b:under}\nпод",
     "The cat is {b:under} the bed.\nКошка под кроватью."
    ],
    [
     "{b:next} {o:to}\nрядом с",
     "The bed is {b:next} {o:to} the window.\nКровать рядом с окном."
    ],
    [
     "{b:in front} {o:of}\nперед",
     "The car is {b:in front} {o:of} the house.\nМашина перед домом."
    ],
    [
     "{b:behind}\nза, позади",
     "The garden is {b:behind} the house.\nСад за домом."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The bed is next the window.",
    "good": "The bed is next to the window.",
    "why": "Без *to* нельзя."
   },
   {
    "bad": "The car is in front the house.",
    "good": "The car is in front of the house.",
    "why": "Без *of* нельзя."
   },
   {
    "bad": "The dog is after the tree.",
    "good": "The dog is behind the tree.",
    "why": "«За» о месте — *behind*; after — «после»."
   }
  ],
  "remember": "*next to* и *in front of* — одно целое: не теряй {o:to} и {o:of}.",
  "note": "С there is / there are место обычно стоит в конце: There is a lamp next to the bed. — Рядом с кроватью есть лампа.",
  "examples": [
   {
    "en": "There is a lamp next to the bed.",
    "ru": "Рядом с кроватью есть лампа."
   },
   {
    "en": "My cat is under the sofa.",
    "ru": "Моя кошка под диваном."
   },
   {
    "en": "The car is in front of the house.",
    "ru": "Машина перед домом."
   },
   {
    "en": "There are some books on the shelf.",
    "ru": "На полке лежат книги."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Где это?",
   "say": "Прочитай перевод и выбери предлог.",
   "hint": "in — в, on — на, under — под, next to — рядом с, in front of — перед, behind — за.",
   "items": [
    {
     "q": "The cat is ___ the bed. (Кошка под кроватью.)",
     "opts": [
      {
       "t": "under",
       "ok": true,
       "why": "«под кроватью» — *under*."
      },
      {
       "t": "on",
       "why": "*on* — это «на» (сверху). А «под кроватью» — *under*."
      },
      {
       "t": "in",
       "why": "*in* — это «в, внутри». А «под кроватью» — *under*."
      }
     ],
     "retry": {
      "q": "My slippers are ___ the sofa. (Мои тапочки под диваном.)",
      "opts": [
       {
        "t": "under",
        "ok": true,
        "why": "«под диваном» — *under*."
       },
       {
        "t": "on",
        "why": "*on* — это «на» (сверху). А «под диваном» — *under*."
       },
       {
        "t": "in",
        "why": "*in* — это «в, внутри». А «под диваном» — *under*."
       }
      ]
     }
    },
    {
     "q": "The chair is ___ the desk. (Стул перед письменным столом.)",
     "opts": [
      {
       "t": "in front of",
       "ok": true,
       "why": "«перед столом» — *in front of*."
      },
      {
       "t": "behind",
       "why": "*behind* — это «за, позади». А «перед столом» — *in front of*."
      },
      {
       "t": "next to",
       "why": "*next to* — это «рядом с». А «перед столом» — *in front of*."
      }
     ],
     "retry": {
      "q": "The car is ___ the house. (Машина перед домом.)",
      "opts": [
       {
        "t": "in front of",
        "ok": true,
        "why": "«перед домом» — *in front of*."
       },
       {
        "t": "behind",
        "why": "*behind* — это «за, позади». А «перед домом» — *in front of*."
       },
       {
        "t": "next to",
        "why": "*next to* — это «рядом с». А «перед домом» — *in front of*."
       }
      ]
     }
    },
    {
     "q": "The bike is ___ the garage. (Велосипед за гаражом.)",
     "opts": [
      {
       "t": "behind",
       "ok": true,
       "why": "«за гаражом» — *behind*."
      },
      {
       "t": "in front of",
       "why": "*in front of* — это «перед». А «за гаражом» — *behind*."
      },
      {
       "t": "in",
       "why": "*in* — это «в, внутри». А «за гаражом» — *behind*."
      }
     ],
     "retry": {
      "q": "The garden is ___ the house. (Сад за домом.)",
      "opts": [
       {
        "t": "behind",
        "ok": true,
        "why": "«за домом» — *behind*."
       },
       {
        "t": "in front of",
        "why": "*in front of* — это «перед». А «за домом» — *behind*."
       },
       {
        "t": "on",
        "why": "*on* — это «на» (сверху). А «за домом» — *behind*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини перевод",
   "hint": "Смотри только на предлог: в, на, под, рядом с, перед или за.",
   "items": [
    {
     "pairs": [
      {
       "l": "в коробке",
       "r": "in the box",
       "why": "Предлог «в, внутри» — *in*."
      },
      {
       "l": "на коробке",
       "r": "on the box",
       "why": "Предлог «на» (сверху) — *on*."
      },
      {
       "l": "под коробкой",
       "r": "under the box",
       "why": "Предлог «под» — *under*."
      },
      {
       "l": "рядом с коробкой",
       "r": "next to the box",
       "why": "Предлог «рядом с» — *next to*."
      },
      {
       "l": "перед коробкой",
       "r": "in front of the box",
       "why": "Предлог «перед» — *in front of*."
      },
      {
       "l": "за коробкой",
       "r": "behind the box",
       "why": "Предлог «за, позади» — *behind*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "в машине",
        "r": "in the car",
        "why": "Предлог «в, внутри» — *in*."
       },
       {
        "l": "на машине",
        "r": "on the car",
        "why": "Предлог «на» (сверху) — *on*."
       },
       {
        "l": "под машиной",
        "r": "under the car",
        "why": "Предлог «под» — *under*."
       },
       {
        "l": "рядом с машиной",
        "r": "next to the car",
        "why": "Предлог «рядом с» — *next to*."
       },
       {
        "l": "перед машиной",
        "r": "in front of the car",
        "why": "Предлог «перед» — *in front of*."
       },
       {
        "l": "за машиной",
        "r": "behind the car",
        "why": "Предлог «за, позади» — *behind*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши предлог",
   "say": "Впиши предлог (одно слово или несколько) по переводу в скобках.",
   "hint": "Помни: «рядом с» — два слова, «перед» — три слова.",
   "items": [
    {
     "q": "My school bag is ___ the chair. (рядом со стулом)",
     "answers": [
      "next to",
      "near"
     ],
     "why": "«Рядом со стулом» — *next to* the chair.",
     "wrong": [
      {
       "a": [
        "next"
       ],
       "why": "Не хватает *to*: «рядом с» — *next to*."
      },
      {
       "a": [
        "next of"
       ],
       "why": "Говорим *next to*, а не next of."
      }
     ],
     "other": "«Рядом с» — это два слова: next + …",
     "retry": {
      "q": "The lamp is ___ the bed. (рядом с кроватью)",
      "answers": [
       "next to",
       "near"
      ],
      "why": "«Рядом с кроватью» — *next to* the bed.",
      "wrong": [
       {
        "a": [
         "next"
        ],
        "why": "Не хватает *to*: «рядом с» — *next to*."
       },
       {
        "a": [
         "next of"
        ],
        "why": "Говорим *next to*, а не next of."
       }
      ],
      "other": "«Рядом с» — это два слова: next + …"
     }
    },
    {
     "q": "My clothes are ___ the wardrobe. (в шкафу)",
     "answers": [
      "in"
     ],
     "why": "«В шкафу» (внутри) — *in* the wardrobe.",
     "wrong": [
      {
       "a": [
        "on"
       ],
       "why": "*on* — «на» (сверху). «В шкафу» — *in*."
      }
     ],
     "other": "«В, внутри» — короткий предлог из двух букв.",
     "retry": {
      "q": "The milk is ___ the fridge. (в холодильнике)",
      "answers": [
       "in"
      ],
      "why": "«В холодильнике» (внутри) — *in* the fridge.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "*on* — «на» (сверху). «В холодильнике» — *in*."
       }
      ],
      "other": "«В, внутри» — короткий предлог из двух букв."
     }
    },
    {
     "q": "There is a big tree ___ our house. (перед нашим домом)",
     "answers": [
      "in front of"
     ],
     "why": "«Перед домом» — *in front of* our house.",
     "wrong": [
      {
       "a": [
        "in front"
       ],
       "why": "Не хватает *of*: «перед» — *in front of*."
      },
      {
       "a": [
        "before"
       ],
       "why": "*before* — «до, раньше» (о времени). «Перед» о месте — *in front of*."
      },
      {
       "a": [
        "front of"
       ],
       "why": "Не хватает *in*: «перед» — *in front of*."
      }
     ],
     "other": "«Перед» — это три слова: in … of.",
     "retry": {
      "q": "There is a bus stop ___ our school. (перед нашей школой)",
      "answers": [
       "in front of"
      ],
      "why": "«Перед школой» — *in front of* our school.",
      "wrong": [
       {
        "a": [
         "in front"
        ],
        "why": "Не хватает *of*: «перед» — *in front of*."
       },
       {
        "a": [
         "before"
        ],
        "why": "*before* — «до, раньше» (о времени). «Перед» о месте — *in front of*."
       },
       {
        "a": [
         "front of"
        ],
        "why": "Не хватает *in*: «перед» — *in front of*."
       }
      ],
      "other": "«Перед» — это три слова: in … of."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где мои вещи?",
   "say": "Выбери верный вариант в каждой реплике с пропуском.",
   "hint": "Ищи правильную форму: *behind* (за), *next to* (рядом с), *under* (под), *in front of* (перед).",
   "items": [
    {
     "names": [
      "Tom",
      "Mum"
     ],
     "scene": "Утро. Том опаздывает в школу и не может найти свои вещи.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, where's my school bag?"
      },
      {
       "who": 1,
       "t": "It's ___ the door, in the hall.",
       "opts": [
        {
         "t": "behind",
         "ok": true,
         "why": "«За дверью» — *behind* the door."
        },
        {
         "t": "after",
         "why": "*after* — «после» (о времени). «За» о месте — *behind*."
        },
        {
         "t": "back",
         "why": "*back* — «назад, обратно». «За» о месте — *behind*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thanks! And my phone?"
      },
      {
       "who": 1,
       "t": "It's ___ the TV.",
       "opts": [
        {
         "t": "next to",
         "ok": true,
         "why": "«Рядом с телевизором» — *next to* the TV."
        },
        {
         "t": "next",
         "why": "После next нужно *to*: next to the TV."
        },
        {
         "t": "next of",
         "why": "Говорим *next to*, а не next of."
        }
       ]
      },
      {
       "who": 0,
       "t": "And where are my trainers?"
      },
      {
       "who": 1,
       "t": "They're ___ your bed, of course!",
       "opts": [
        {
         "t": "under",
         "ok": true,
         "why": "«Под кроватью» — *under* the bed."
        },
        {
         "t": "down",
         "why": "*down* — «вниз». «Под» — *under*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! The school bus is ___ our house!",
       "opts": [
        {
         "t": "in front of",
         "ok": true,
         "why": "«Перед домом» — *in front of* our house."
        },
        {
         "t": "in front",
         "why": "Не хватает *of*: in front *of* our house."
        },
        {
         "t": "before",
         "why": "*before* — «до, раньше» (о времени). «Перед» о месте — *in front of*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Run, Tom!"
      }
     ],
     "why": "behind — за, next to — рядом с, under — под, in front of — перед.",
     "retry": {
      "names": [
       "Lucy",
       "Dad"
      ],
      "scene": "Вечер. Люси собирается к подруге и ищет свои вещи.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, where's my jacket?"
       },
       {
        "who": 1,
        "t": "It's ___ the sofa.",
        "opts": [
         {
          "t": "behind",
          "ok": true,
          "why": "«За диваном» — *behind* the sofa."
         },
         {
          "t": "after",
          "why": "*after* — «после» (о времени). «За» о месте — *behind*."
         },
         {
          "t": "back",
          "why": "*back* — «назад, обратно». «За» о месте — *behind*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks! And my keys?"
       },
       {
        "who": 1,
        "t": "They're ___ the lamp, on the desk.",
        "opts": [
         {
          "t": "next to",
          "ok": true,
          "why": "«Рядом с лампой» — *next to* the lamp."
         },
         {
          "t": "next",
          "why": "После next нужно *to*: next to the lamp."
         },
         {
          "t": "next of",
          "why": "Говорим *next to*, а не next of."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where are my shoes?"
       },
       {
        "who": 1,
        "t": "They're ___ the chair in the hall.",
        "opts": [
         {
          "t": "under",
          "ok": true,
          "why": "«Под стулом» — *under* the chair."
         },
         {
          "t": "down",
          "why": "*down* — «вниз». «Под» — *under*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! Oh, and Kate is already ___ our house!",
        "opts": [
         {
          "t": "in front of",
          "ok": true,
          "why": "«Перед домом» — *in front of* our house."
         },
         {
          "t": "in front",
          "why": "Не хватает *of*: in front *of* our house."
         },
         {
          "t": "before",
          "why": "*before* — «до, раньше» (о времени). «Перед» о месте — *in front of*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Have a nice evening, Lucy!"
       }
      ],
      "why": "behind — за, next to — рядом с, under — под, in front of — перед."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в описании",
   "hint": "Проверь, все ли части на месте: *next to*, *in front of*. И помни, что «за» о месте — *behind*.",
   "items": [
    {
     "task": "Нажми на слова с ошибкой: где-то не хватает слова, где-то стоит не тот предлог.",
     "text": "My bedroom is small but nice. My bed is next the window. My desk is in front the wardrobe, and there is a lamp on it. My cat sleeps under the bed or after the door.",
     "ok": [
      9,
      16,
      33
     ],
     "notes": {
      "9": "Не хватает *to*: next *to* the window.",
      "16": "Не хватает *of*: in front *of* the wardrobe.",
      "33": "*after* — «после» (о времени). «За дверью» — *behind* the door.",
      "24": "*on it* — «на нём» (на столе). Верно.",
      "29": "*under the bed* — «под кроватью». Верно."
     },
     "why": "Правильно: next *to* the window; in front *of* the wardrobe; *behind* the door.",
     "retry": {
      "task": "Нажми на слова с ошибкой: где-то не хватает слова, где-то стоит не тот предлог.",
      "text": "Our living room is big and light. The sofa is in front the fireplace. There is a small table next the sofa. Our dog sleeps after the armchair, and the TV is on the wall.",
      "ok": [
       11,
       19,
       25
      ],
      "notes": {
       "11": "Не хватает *of*: in front *of* the fireplace.",
       "19": "Не хватает *to*: next *to* the sofa.",
       "25": "*after* — «после» (о времени). «За креслом» — *behind* the armchair.",
       "32": "*on the wall* — «на стене». Верно."
      },
      "why": "Правильно: in front *of* the fireplace; next *to* the sofa; *behind* the armchair."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Рядом, перед или за?",
   "say": "Разложи русские выражения по английским предлогам.",
   "hint": "next to — рядом с, in front of — перед, behind — за, позади.",
   "items": [
    {
     "cols": [
      "*next to*",
      "*in front of*",
      "*behind*"
     ],
     "why": "«Рядом с» — next to; «перед» — in front of; «за» — behind.",
     "cards": [
      {
       "t": "рядом с окном",
       "c": 0,
       "why": "Рядом с окном — *next to*."
      },
      {
       "t": "рядом с диваном",
       "c": 0,
       "why": "Рядом с диваном — *next to*."
      },
      {
       "t": "перед домом",
       "c": 1,
       "why": "Перед домом — *in front of*."
      },
      {
       "t": "перед телевизором",
       "c": 1,
       "why": "Перед телевизором — *in front of*."
      },
      {
       "t": "за дверью",
       "c": 2,
       "why": "За дверью — *behind*."
      },
      {
       "t": "за деревом",
       "c": 2,
       "why": "За деревом — *behind*."
      }
     ],
     "retry": {
      "cols": [
       "*next to*",
       "*in front of*",
       "*behind*"
      ],
      "why": "«Рядом с» — next to; «перед» — in front of; «за» — behind.",
      "cards": [
       {
        "t": "рядом с лампой",
        "c": 0,
        "why": "Рядом с лампой — *next to*."
       },
       {
        "t": "рядом с гаражом",
        "c": 0,
        "why": "Рядом с гаражом — *next to*."
       },
       {
        "t": "перед школой",
        "c": 1,
        "why": "Перед школой — *in front of*."
       },
       {
        "t": "перед зеркалом",
        "c": 1,
        "why": "Перед зеркалом — *in front of*."
       },
       {
        "t": "за шкафом",
        "c": 2,
        "why": "За шкафом — *behind*."
       },
       {
        "t": "за диваном",
        "c": 2,
        "why": "За диваном — *behind*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Исправь описание",
   "say": "В предложении перепутано место. Перепиши его правильно по подсказке.",
   "hint": "Меняй только предлог, остальные слова оставь.",
   "items": [
    {
     "src": "The ball is in front of the box.",
     "task": "На самом деле мяч *за* коробкой.",
     "answers": [
      "The ball is behind the box."
     ],
     "why": "«За коробкой» — *behind* the box.",
     "wrong": [
      {
       "a": [
        "The ball is after the box."
       ],
       "why": "*after* — «после» (о времени). «За» о месте — *behind*."
      },
      {
       "a": [
        "The ball is next to the box."
       ],
       "why": "*next to* — «рядом с». «За» — *behind*."
      }
     ],
     "other": "Замени in front of на предлог со значением «за, позади».",
     "retry": {
      "src": "The bike is in front of the garage.",
      "task": "На самом деле велосипед *за* гаражом.",
      "answers": [
       "The bike is behind the garage."
      ],
      "why": "«За гаражом» — *behind* the garage.",
      "wrong": [
       {
        "a": [
         "The bike is after the garage."
        ],
        "why": "*after* — «после» (о времени). «За» о месте — *behind*."
       },
       {
        "a": [
         "The bike is next to the garage."
        ],
        "why": "*next to* — «рядом с». «За» — *behind*."
       }
      ],
      "other": "Замени in front of на предлог со значением «за, позади»."
     }
    },
    {
     "src": "The lamp is under the desk.",
     "task": "На самом деле лампа *на* столе.",
     "answers": [
      "The lamp is on the desk."
     ],
     "why": "«На столе» — *on* the desk.",
     "wrong": [
      {
       "a": [
        "The lamp is in the desk."
       ],
       "why": "*in* — «в, внутри». «На столе» — *on*."
      }
     ],
     "other": "Замени under на предлог со значением «на».",
     "retry": {
      "src": "The cat is on the bed.",
      "task": "На самом деле кошка *под* кроватью.",
      "answers": [
       "The cat is under the bed."
      ],
      "why": "«Под кроватью» — *under* the bed.",
      "wrong": [
       {
        "a": [
         "The cat is in the bed."
        ],
        "why": "*in* — «в». «Под кроватью» — *under*."
       },
       {
        "a": [
         "The cat is down the bed."
        ],
        "why": "*down* — «вниз». «Под» — *under*."
       }
      ],
      "other": "Замени on на предлог со значением «под»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Предлог стоит перед тем предметом, *рядом с которым / под которым* что-то находится.",
   "items": [
    {
     "ru": "Рядом с кроватью есть лампа.",
     "words": [
      "there",
      "is",
      "a",
      "lamp",
      "next",
      "to",
      "the",
      "bed"
     ],
     "extra": [
      "of"
     ],
     "answer": "There is a lamp next to the bed.",
     "why": "«Рядом с кроватью» — *next to* the bed; с there is место — в конце.",
     "extraWhy": {
      "of": "Говорим *next to*, of здесь не нужно."
     },
     "alt": [
      "Next to the bed there is a lamp."
     ],
     "other": "Сначала — что (или There is), потом предлог, в конце — где.",
     "retry": {
      "ru": "Перед домом есть сад.",
      "words": [
       "there",
       "is",
       "a",
       "garden",
       "in",
       "front",
       "of",
       "the",
       "house"
      ],
      "extra": [
       "to"
      ],
      "answer": "There is a garden in front of the house.",
      "why": "«Перед домом» — *in front of* the house; с there is место — в конце.",
      "extraWhy": {
       "to": "Говорим *in front of*, to здесь не нужно."
      },
      "alt": [
       "In front of the house there is a garden."
      ],
      "other": "Сначала — что (или There is), потом предлог, в конце — где."
     }
    },
    {
     "ru": "Мой рюкзак под столом.",
     "words": [
      "my",
      "school",
      "bag",
      "is",
      "under",
      "the",
      "desk"
     ],
     "extra": [
      "on"
     ],
     "answer": "My school bag is under the desk.",
     "why": "«Под столом» — *under* the desk.",
     "extraWhy": {
      "on": "*on* — «на». «Под столом» — *under*."
     },
     "other": "Сначала — что (или There is), потом предлог, в конце — где.",
     "retry": {
      "ru": "Мои кроссовки под кроватью.",
      "words": [
       "my",
       "trainers",
       "are",
       "under",
       "the",
       "bed"
      ],
      "extra": [
       "in"
      ],
      "answer": "My trainers are under the bed.",
      "why": "«Под кроватью» — *under* the bed.",
      "extraWhy": {
       "in": "*in* — «в». «Под кроватью» — *under*."
      },
      "other": "Сначала — что (или There is), потом предлог, в конце — где."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Перевод правильный?",
   "hint": "Проверь значение предлога и все ли его части на месте.",
   "items": [
    {
     "q": "Правильно ли переведено?",
     "labels": [
      "Правильно",
      "Неправильно"
     ],
     "why": "в — in, на — on, под — under, рядом с — next to, перед — in front of, за — behind.",
     "rows": [
      {
       "s": "под столом — under the desk",
       "ok": true,
       "why": "Здесь всё верно: «под» — *under*.",
       "brief": "под — under."
      },
      {
       "s": "за дверью — after the door",
       "ok": false,
       "why": "*after* — «после» (о времени). «За дверью» — *behind* the door.",
       "brief": "за — behind."
      },
      {
       "s": "рядом с окном — next to the window",
       "ok": true,
       "why": "Здесь всё верно: «рядом с» — *next to*.",
       "brief": "рядом с — next to."
      },
      {
       "s": "перед школой — in front the school",
       "ok": false,
       "why": "Не хватает *of*: in front *of* the school.",
       "brief": "in front of — с of."
      },
      {
       "s": "на полке — on the shelf",
       "ok": true,
       "why": "Здесь всё верно: «на» — *on*.",
       "brief": "на — on."
      },
      {
       "s": "в шкафу — on the wardrobe",
       "ok": false,
       "why": "*on the wardrobe* — «на шкафу». «В шкафу» — *in* the wardrobe.",
       "brief": "в — in."
      }
     ],
     "retry": {
      "q": "Правильно ли переведено?",
      "labels": [
       "Правильно",
       "Неправильно"
      ],
      "why": "в — in, на — on, под — under, рядом с — next to, перед — in front of, за — behind.",
      "rows": [
       {
        "s": "в коробке — in the box",
        "ok": true,
        "why": "Здесь всё верно: «в» — *in*.",
        "brief": "в — in."
       },
       {
        "s": "рядом с диваном — next the sofa",
        "ok": false,
        "why": "Не хватает *to*: next *to* the sofa.",
        "brief": "next to — с to."
       },
       {
        "s": "за гаражом — behind the garage",
        "ok": true,
        "why": "Здесь всё верно: «за» — *behind*.",
        "brief": "за — behind."
       },
       {
        "s": "под кроватью — on the bed",
        "ok": false,
        "why": "*on the bed* — «на кровати». «Под кроватью» — *under* the bed.",
        "brief": "под — under."
       },
       {
        "s": "перед телевизором — in front of the TV",
        "ok": true,
        "why": "Здесь всё верно: «перед» — *in front of*.",
        "brief": "перед — in front of."
       },
       {
        "s": "за деревом — before the tree",
        "ok": false,
        "why": "*before* — «до, раньше» (о времени). «За деревом» — *behind* the tree.",
        "brief": "за — behind."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "В каждом предложении одно маленькое слово в предлоге стоит неправильно.",
   "items": [
    {
     "s": "The cat is next of the sofa.",
     "bad": 4,
     "fix": [
      "to"
     ],
     "opts": [
      "to",
      "with",
      "at"
     ],
     "why": "«Рядом с» — *next to*.",
     "wrong": [
      {
       "a": [
        "with"
       ],
       "why": "По-русски «рядом *с*», но по-английски — *next to*, а не next with."
      },
      {
       "a": [
        "at"
       ],
       "why": "*next at* не говорят. Правильно — *next to*."
      }
     ],
     "pick": {
      "3": "*next* — верно. Ошибка в слове после него.",
      "6": "*sofa* — верно. Ошибка в предлоге."
     },
     "retry": {
      "s": "The lamp is next of the bed.",
      "bad": 4,
      "fix": [
       "to"
      ],
      "opts": [
       "to",
       "with",
       "at"
      ],
      "why": "«Рядом с» — *next to*.",
      "wrong": [
       {
        "a": [
         "with"
        ],
        "why": "По-русски «рядом *с*», но по-английски — *next to*, а не next with."
       },
       {
        "a": [
         "at"
        ],
        "why": "*next at* не говорят. Правильно — *next to*."
       }
      ],
      "pick": {
       "3": "*next* — верно. Ошибка в слове после него.",
       "6": "*bed* — верно. Ошибка в предлоге."
      }
     }
    },
    {
     "s": "The car is in front to the house.",
     "bad": 5,
     "fix": [
      "of"
     ],
     "opts": [
      "of",
      "from",
      "at"
     ],
     "why": "«Перед» — *in front of*.",
     "wrong": [
      {
       "a": [
        "from"
       ],
       "why": "*in front from* не говорят. Правильно — *in front of*."
      },
      {
       "a": [
        "at"
       ],
       "why": "*in front at* не говорят. Правильно — *in front of*."
      }
     ],
     "pick": {
      "4": "*front* — верно: in front of. Ошибка в слове после него.",
      "3": "*in* — верно: in front of. Ошибка в другом слове."
     },
     "retry": {
      "s": "The bus stop is in front to our school.",
      "bad": 6,
      "fix": [
       "of"
      ],
      "opts": [
       "of",
       "from",
       "at"
      ],
      "why": "«Перед» — *in front of*.",
      "wrong": [
       {
        "a": [
         "from"
        ],
        "why": "*in front from* не говорят. Правильно — *in front of*."
       },
       {
        "a": [
         "at"
        ],
        "why": "*in front at* не говорят. Правильно — *in front of*."
       }
      ],
      "pick": {
       "5": "*front* — верно: in front of. Ошибка в слове после него.",
       "4": "*in* — верно: in front of. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
