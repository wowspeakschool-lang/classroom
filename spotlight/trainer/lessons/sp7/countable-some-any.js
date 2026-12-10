/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-countable-some-any",
 "grade": 7,
 "group": "10+",
 "module": "Module 9 · Shopping time",
 "topic": "a/an/some/any",
 "title": "Исчисляемые и неисчисляемые: some и any",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "*Исчисляемые* можно посчитать: an egg, two eggs. *Неисчисляемые* — нет: milk, bread, cheese (не бывает «два молока»). С мн. ч. и с неисчисляемыми в утверждении ставим *some*, в отрицании и вопросе — *any*.",
  "table": {
   "title": "Что можно посчитать",
   "head": [
    "",
    "Исчисляемые",
    "Неисчисляемые"
   ],
   "rows": [
    [
     "Примеры",
     "egg, banana, apple\nяйцо, банан, яблоко",
     "milk, bread, cheese, sugar\nмолоко, хлеб, сыр, сахар"
    ],
    [
     "Много",
     "two egg{o:s}, banana{o:s}\nдва яйца, бананы",
     "{r:без -s}: some bread\n(не breads)"
    ]
   ]
  },
  "tables": [
   {
    "title": "some или any",
    "head": [
     "",
     "Мн. ч. (eggs)",
     "Неисчисляемые (milk)"
    ],
    "rows": [
     [
      "{g:+}",
      "We need {g:some} eggs.\nНам нужны яйца.",
      "There's {g:some} milk.\nМолоко есть."
     ],
     [
      "{r:−}",
      "There aren't {r:any} eggs.\nЯиц нет.",
      "We haven't got {r:any} milk.\nУ нас нет молока."
     ],
     [
      "{p:?}",
      "Are there {p:any} eggs?\nЯйца есть?",
      "Is there {p:any} milk?\nМолоко есть?"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We need some breads.",
    "good": "We need some bread.",
    "why": "bread — неисчисляемое, без *-s*."
   },
   {
    "bad": "There aren't some eggs.",
    "good": "There aren't any eggs.",
    "why": "В отрицании — *any*."
   },
   {
    "bad": "Is there some cheese?",
    "good": "Is there any cheese?",
    "why": "В вопросе «есть ли?» — *any*."
   }
  ],
  "remember": "{g:+} — *some*. {r:−} и {p:?} — *any*. У неисчисляемых нет -s.",
  "note": "Неисчисляемое — с is: There is some milk. Мн. ч. — с are: There are some eggs.",
  "examples": [
   {
    "en": "We need some bananas and some milk.",
    "ru": "Нам нужны бананы и молоко."
   },
   {
    "en": "There isn't any cheese left.",
    "ru": "Сыра не осталось."
   },
   {
    "en": "Are there any tomatoes in the fridge?",
    "ru": "В холодильнике есть помидоры?"
   },
   {
    "en": "I've got some bread for the ducks.",
    "ru": "У меня есть хлеб для уток."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Можно посчитать?",
   "say": "Разложи продукты по столбикам.",
   "hint": "Попробуй сказать «одно …, два …». Получается — исчисляемое. «Два молока» не скажешь — неисчисляемое.",
   "items": [
    {
     "cols": [
      "Исчисляемые",
      "Неисчисляемые"
     ],
     "why": "Исчисляемые бывают во мн. ч. (eggs, bananas). Неисчисляемые — нет: milk, bread, sugar.",
     "cards": [
      {
       "t": "egg",
       "c": 0,
       "why": "an egg, two eggs — можно посчитать."
      },
      {
       "t": "banana",
       "c": 0,
       "why": "a banana, three bananas — можно посчитать."
      },
      {
       "t": "tomato",
       "c": 0,
       "why": "a tomato, two tomatoes — можно посчитать."
      },
      {
       "t": "milk",
       "c": 1,
       "why": "milk — жидкость, «два молока» не скажешь."
      },
      {
       "t": "bread",
       "c": 1,
       "why": "bread — неисчисляемое: some bread, не «two breads»."
      },
      {
       "t": "sugar",
       "c": 1,
       "why": "sugar — неисчисляемое: some sugar."
      },
      {
       "t": "butter",
       "c": 1,
       "why": "butter — неисчисляемое: some butter."
      }
     ],
     "retry": {
      "cols": [
       "Исчисляемые",
       "Неисчисляемые"
      ],
      "why": "Исчисляемые бывают во мн. ч. (apples, biscuits). Неисчисляемые — нет: cheese, flour, water.",
      "cards": [
       {
        "t": "apple",
        "c": 0,
        "why": "an apple, two apples — можно посчитать."
       },
       {
        "t": "biscuit",
        "c": 0,
        "why": "a biscuit, five biscuits — можно посчитать."
       },
       {
        "t": "onion",
        "c": 0,
        "why": "an onion, two onions — можно посчитать."
       },
       {
        "t": "cheese",
        "c": 1,
        "why": "cheese — неисчисляемое: some cheese."
       },
       {
        "t": "flour",
        "c": 1,
        "why": "flour — мука, неисчисляемое: some flour."
       },
       {
        "t": "water",
        "c": 1,
        "why": "water — жидкость, неисчисляемое."
       },
       {
        "t": "honey",
        "c": 1,
        "why": "honey — мёд, неисчисляемое: some honey."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "some или any?",
   "hint": "Утверждение — *some*. Отрицание (isn't, aren't, haven't) и вопрос — *any*.",
   "items": [
    {
     "q": "Let's make pancakes! We need ___ eggs and some milk.",
     "opts": [
      {
       "t": "some",
       "ok": true,
       "why": "Утверждение: нам нужны яйца — *some*."
      },
      {
       "t": "any",
       "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
      }
     ],
     "retry": {
      "q": "I'm going to the shop. I need ___ bread for sandwiches.",
      "opts": [
       {
        "t": "some",
        "ok": true,
        "why": "Утверждение: мне нужен хлеб — *some*."
       },
       {
        "t": "any",
        "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
       }
      ]
     }
    },
    {
     "q": "Is there ___ flour in the cupboard?",
     "opts": [
      {
       "t": "any",
       "ok": true,
       "why": "Вопрос «есть ли?» — *any*."
      },
      {
       "t": "some",
       "why": "*some* — для утверждений. А здесь вопрос: *any*."
      }
     ],
     "retry": {
      "q": "Are there ___ apples in the bag?",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "Вопрос «есть ли?» — *any*."
       },
       {
        "t": "some",
        "why": "*some* — для утверждений. А здесь вопрос: *any*."
       }
      ]
     }
    },
    {
     "q": "Sorry, there isn't ___ juice left.",
     "opts": [
      {
       "t": "any",
       "ok": true,
       "why": "*isn't* — отрицание, значит *any*."
      },
      {
       "t": "some",
       "why": "*some* — для утверждений. А здесь отрицание (isn't): *any*."
      }
     ],
     "retry": {
      "q": "We haven't got ___ tomatoes for the salad.",
      "opts": [
       {
        "t": "any",
        "ok": true,
        "why": "*haven't got* — отрицание, значит *any*."
       },
       {
        "t": "some",
        "why": "*some* — для утверждений. А здесь отрицание (haven't got): *any*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Список покупок",
   "hint": "Неисчисляемое нельзя посчитать: «два молока» не скажешь. Исчисляемые здесь стоят во мн. ч. (с -s).",
   "items": [
    {
     "task": "Нажми на все неисчисляемые слова.",
     "text": "We need some milk and some cheese. Let's buy six eggs and some bananas. There isn't any bread and there isn't any butter.",
     "ok": [
      3,
      6,
      17,
      22
     ],
     "notes": {
      "10": "*eggs* — исчисляемое: an egg, six eggs.",
      "13": "*bananas* — исчисляемое: a banana, some bananas."
     },
     "why": "Неисчисляемые: milk, cheese, bread, butter. eggs и bananas — исчисляемые (они во мн. ч.).",
     "retry": {
      "task": "Нажми на все неисчисляемые слова.",
      "text": "Have we got any flour? We need some sugar and four apples for the pie. There aren't any lemons and there isn't any honey.",
      "ok": [
       4,
       8,
       23
      ],
      "notes": {
       "11": "*apples* — исчисляемое: an apple, four apples.",
       "18": "*lemons* — исчисляемое: a lemon, two lemons."
      },
      "why": "Неисчисляемые: flour, sugar, honey. apples и lemons — исчисляемые (они во мн. ч.)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши some или any",
   "hint": "Утверждение — *some*. Отрицание (isn't, aren't, haven't, don't) и вопрос — *any*.",
   "items": [
    {
     "q": "There aren't ___ oranges in the fruit bowl.",
     "answers": [
      "any"
     ],
     "why": "*aren't* — отрицание, значит *any*.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "*some* — для утверждений. А здесь отрицание (aren't): *any*."
      }
     ],
     "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any.",
     "retry": {
      "q": "There isn't ___ rice in the cupboard.",
      "answers": [
       "any"
      ],
      "why": "*isn't* — отрицание, значит *any*.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "*some* — для утверждений. А здесь отрицание (isn't): *any*."
       }
      ],
      "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any."
     }
    },
    {
     "q": "Mum bought ___ cheese at the market.",
     "answers": [
      "some"
     ],
     "why": "Утверждение: мама купила сыр — *some*.",
     "wrong": [
      {
       "a": [
        "any"
       ],
       "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
      }
     ],
     "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any.",
     "retry": {
      "q": "I've got ___ biscuits in my bag.",
      "answers": [
       "some"
      ],
      "why": "Утверждение: печенье у меня есть — *some*.",
      "wrong": [
       {
        "a": [
         "any"
        ],
        "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
       }
      ],
      "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any."
     }
    },
    {
     "q": "Have we got ___ butter?",
     "answers": [
      "any"
     ],
     "why": "Вопрос «есть ли?» — *any*.",
     "wrong": [
      {
       "a": [
        "some"
       ],
       "why": "*some* — для утверждений. А здесь вопрос: *any*."
      }
     ],
     "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any.",
     "retry": {
      "q": "Are there ___ onions in the basket?",
      "answers": [
       "any"
      ],
      "why": "Вопрос «есть ли?» — *any*.",
      "wrong": [
       {
        "a": [
         "some"
        ],
        "why": "*some* — для утверждений. А здесь вопрос: *any*."
       }
      ],
      "other": "Впиши *some* или *any*: утверждение — some, отрицание и вопрос — any."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Печём блины",
   "say": "Выбери some или any в каждой реплике.",
   "hint": "Утверждение — *some*. Отрицание и вопрос — *any*.",
   "items": [
    {
     "names": [
      "Mike",
      "Anna"
     ],
     "scene": "Майк и его сестра Анна хотят испечь блины и проверяют, что есть на кухне.",
     "lines": [
      {
       "who": 0,
       "t": "Anna, have we got ___ flour?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Вопрос «есть ли?» — *any*."
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. А здесь вопрос: *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, there's ___ flour in the cupboard.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Утверждение: мука есть — *some*."
        },
        {
         "t": "any",
         "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Are there ___ eggs?",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "Вопрос — *any*."
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. А здесь вопрос: *any*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, there aren't ___ eggs. And there isn't any milk.",
       "opts": [
        {
         "t": "any",
         "ok": true,
         "why": "*aren't* — отрицание, значит *any*."
        },
        {
         "t": "some",
         "why": "*some* — для утверждений. А здесь отрицание (aren't): *any*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, I'll go to the shop and get ___ eggs and some milk.",
       "opts": [
        {
         "t": "some",
         "ok": true,
         "why": "Утверждение: куплю яйца — *some*."
        },
        {
         "t": "any",
         "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
        }
       ]
      }
     ],
     "why": "Утверждение — *some*. Отрицание (aren't) и вопрос — *any*.",
     "retry": {
      "names": [
       "Sophie",
       "Dad"
      ],
      "scene": "Софи и папа собираются сделать фруктовый салат.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, are there ___ bananas?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Вопрос «есть ли?» — *any*."
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. А здесь вопрос: *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, there are ___ bananas on the table.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Утверждение: бананы есть — *some*."
         },
         {
          "t": "any",
          "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Good! Have we got ___ yoghurt?",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "Вопрос — *any*."
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. А здесь вопрос: *any*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we haven't got ___ yoghurt. And there aren't any strawberries.",
        "opts": [
         {
          "t": "any",
          "ok": true,
          "why": "*haven't got* — отрицание, значит *any*."
         },
         {
          "t": "some",
          "why": "*some* — для утверждений. А здесь отрицание (haven't got): *any*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then let's go to the supermarket and buy ___ yoghurt and some strawberries.",
        "opts": [
         {
          "t": "some",
          "ok": true,
          "why": "Утверждение: купим йогурт — *some*."
         },
         {
          "t": "any",
          "why": "*any* — для отрицаний и вопросов. А здесь утверждение: *some*."
         }
        ]
       }
      ],
      "why": "Утверждение — *some*. Отрицание (haven't got) и вопрос — *any*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопрос",
   "say": "Напиши всё предложение целиком.",
   "hint": "В отрицании и вопросе *some* меняется на *any*. В вопросе is / are выходит в начало.",
   "items": [
    {
     "src": "There is some juice in the fridge.",
     "task": "Сделай отрицание.",
     "answers": [
      "There isn't any juice in the fridge.",
      "There is not any juice in the fridge."
     ],
     "why": "Отрицание: *some* → *any*: There isn't any juice.",
     "wrong": [
      {
       "a": [
        "There isn't some juice in the fridge.",
        "There is not some juice in the fridge."
       ],
       "why": "В отрицании *some* меняется на *any*."
      },
      {
       "a": [
        "There aren't any juice in the fridge."
       ],
       "why": "juice — неисчисляемое, с ним *is*: There isn't any juice."
      }
     ],
     "other": "Начни так: There isn't any …",
     "retry": {
      "src": "There is some cheese on the plate.",
      "task": "Сделай отрицание.",
      "answers": [
       "There isn't any cheese on the plate.",
       "There is not any cheese on the plate."
      ],
      "why": "Отрицание: *some* → *any*: There isn't any cheese.",
      "wrong": [
       {
        "a": [
         "There isn't some cheese on the plate.",
         "There is not some cheese on the plate."
        ],
        "why": "В отрицании *some* меняется на *any*."
       },
       {
        "a": [
         "There aren't any cheese on the plate."
        ],
        "why": "cheese — неисчисляемое, с ним *is*: There isn't any cheese."
       }
      ],
      "other": "Начни так: There isn't any …"
     }
    },
    {
     "src": "There are some tomatoes in the salad.",
     "task": "Задай вопрос: «есть ли…?»",
     "answers": [
      "Are there any tomatoes in the salad?"
     ],
     "why": "Вопрос: *Are there any* + мн. ч.",
     "wrong": [
      {
       "a": [
        "Are there some tomatoes in the salad?"
       ],
       "why": "В вопросе «есть ли?» *some* меняется на *any*."
      },
      {
       "a": [
        "There are any tomatoes in the salad?"
       ],
       "why": "В вопросе *are* выходит в начало: Are there any…?"
      }
     ],
     "other": "Начни так: Are there any …",
     "retry": {
      "src": "There are some sweets in the box.",
      "task": "Задай вопрос: «есть ли…?»",
      "answers": [
       "Are there any sweets in the box?"
      ],
      "why": "Вопрос: *Are there any* + мн. ч.",
      "wrong": [
       {
        "a": [
         "Are there some sweets in the box?"
        ],
        "why": "В вопросе «есть ли?» *some* меняется на *any*."
       },
       {
        "a": [
         "There are any sweets in the box?"
        ],
        "why": "В вопросе *are* выходит в начало: Are there any…?"
       }
      ],
      "other": "Начни так: Are there any …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Попробуй посчитать: «одно …, два …».",
   "items": [
    {
     "q": "Какое слово лишнее: его можно посчитать, а остальные — нет?",
     "cards": [
      {
       "t": "egg",
       "ok": true,
       "why": "*egg* — исчисляемое: an egg, two eggs. Остальные посчитать нельзя."
      },
      {
       "t": "milk",
       "why": "milk — неисчисляемое."
      },
      {
       "t": "sugar",
       "why": "sugar — неисчисляемое."
      },
      {
       "t": "butter",
       "why": "butter — неисчисляемое."
      },
      {
       "t": "flour",
       "why": "flour — неисчисляемое."
      }
     ],
     "why": "Лишнее — egg: его можно посчитать. Остальные — неисчисляемые.",
     "retry": {
      "q": "Какое слово лишнее: его можно посчитать, а остальные — нет?",
      "cards": [
       {
        "t": "banana",
        "ok": true,
        "why": "*banana* — исчисляемое: a banana, two bananas. Остальные посчитать нельзя."
       },
       {
        "t": "bread",
        "why": "bread — неисчисляемое."
       },
       {
        "t": "water",
        "why": "water — неисчисляемое."
       },
       {
        "t": "cheese",
        "why": "cheese — неисчисляемое."
       },
       {
        "t": "honey",
        "why": "honey — неисчисляемое."
       }
      ],
      "why": "Лишнее — banana: его можно посчитать. Остальные — неисчисляемые."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Отрицание и вопрос — с *any*.",
   "items": [
    {
     "ru": "У нас нет сыра.",
     "words": [
      "we",
      "haven't",
      "got",
      "any",
      "cheese"
     ],
     "extra": [
      "some"
     ],
     "answer": "We haven't got any cheese.",
     "alt": [],
     "why": "Отрицание (haven't got) — *any*.",
     "extraWhy": {
      "some": "В отрицании — *any*, а не some."
     },
     "other": "Начни с We haven't got …",
     "retry": {
      "ru": "В холодильнике нет масла.",
      "words": [
       "there",
       "isn't",
       "any",
       "butter",
       "in",
       "the",
       "fridge"
      ],
      "extra": [
       "some"
      ],
      "answer": "There isn't any butter in the fridge.",
      "alt": [],
      "why": "Отрицание (isn't) — *any*.",
      "extraWhy": {
       "some": "В отрицании — *any*, а не some."
      },
      "other": "Начни с There isn't …"
     }
    },
    {
     "ru": "В корзине есть яблоки?",
     "words": [
      "are",
      "there",
      "any",
      "apples",
      "in",
      "the",
      "basket"
     ],
     "extra": [
      "some"
     ],
     "answer": "Are there any apples in the basket?",
     "alt": [],
     "why": "Вопрос «есть ли?» — *any*.",
     "extraWhy": {
      "some": "В вопросе «есть ли?» — *any*, а не some."
     },
     "other": "Начни с Are there …",
     "retry": {
      "ru": "У тебя есть хлеб?",
      "words": [
       "have",
       "you",
       "got",
       "any",
       "bread"
      ],
      "extra": [
       "some"
      ],
      "answer": "Have you got any bread?",
      "alt": [],
      "why": "Вопрос «есть ли?» — *any*.",
      "extraWhy": {
       "some": "В вопросе «есть ли?» — *any*, а не some."
      },
      "other": "Начни с Have you got …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь две вещи: some / any (утверждение или нет?) и -s (можно ли посчитать?).",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We need some breads.",
       "ok": false,
       "why": "bread — неисчисляемое, без -s: We need some bread.",
       "brief": "bread — без -s."
      },
      {
       "s": "There aren't any bananas.",
       "ok": true,
       "why": "Всё верно: отрицание — *any*, bananas — мн. ч.",
       "brief": "Отрицание — any."
      },
      {
       "s": "Is there any milk?",
       "ok": true,
       "why": "Всё верно: вопрос — *any*, milk — неисчисляемое.",
       "brief": "Вопрос — any."
      },
      {
       "s": "There isn't some sugar.",
       "ok": false,
       "why": "*isn't* — отрицание, нужно *any*: There isn't any sugar.",
       "brief": "Отрицание — any."
      },
      {
       "s": "We've got some eggs.",
       "ok": true,
       "why": "Всё верно: утверждение — *some*, eggs — мн. ч.",
       "brief": "Утверждение — some."
      }
     ],
     "why": "Утверждение — *some*, отрицание и вопрос — *any*. У неисчисляемых нет -s.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Please buy some milks.",
        "ok": false,
        "why": "milk — неисчисляемое, без -s: Please buy some milk.",
        "brief": "milk — без -s."
       },
       {
        "s": "There are some carrots in the bag.",
        "ok": true,
        "why": "Всё верно: утверждение — *some*, carrots — мн. ч.",
        "brief": "Утверждение — some."
       },
       {
        "s": "Have we got any honey?",
        "ok": true,
        "why": "Всё верно: вопрос — *any*, honey — неисчисляемое.",
        "brief": "Вопрос — any."
       },
       {
        "s": "We haven't got some water.",
        "ok": false,
        "why": "*haven't got* — отрицание, нужно *any*: We haven't got any water.",
        "brief": "Отрицание — any."
       },
       {
        "s": "There isn't any flour.",
        "ok": true,
        "why": "Всё верно: отрицание — *any*, flour — неисчисляемое.",
        "brief": "Отрицание — any."
       }
      ],
      "why": "Утверждение — *some*, отрицание и вопрос — *any*. У неисчисляемых нет -s."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Проверь some / any и окончание -s у неисчисляемых.",
   "items": [
    {
     "s": "Have we got some butter for the sandwiches?",
     "bad": 3,
     "fix": [
      "any"
     ],
     "why": "Вопрос «есть ли?» — *any*: Have we got any butter?",
     "retry": {
      "s": "Are there some potatoes in the bag?",
      "bad": 2,
      "fix": [
       "any"
      ],
      "why": "Вопрос «есть ли?» — *any*: Are there any potatoes?"
     }
    },
    {
     "s": "Mum wants to buy some breads for breakfast.",
     "bad": 5,
     "fix": [
      "bread"
     ],
     "why": "bread — неисчисляемое, без -s: some *bread*.",
     "retry": {
      "s": "We need some flours for the cake.",
      "bad": 3,
      "fix": [
       "flour"
      ],
      "why": "flour — неисчисляемое, без -s: some *flour*."
     }
    },
    {
     "s": "There aren't some grapes in the fridge.",
     "bad": 2,
     "fix": [
      "any"
     ],
     "why": "*aren't* — отрицание, значит *any*.",
     "pick": {
      "1": "*aren't* — верно: grapes во мн. ч. Ошибка в другом слове."
     },
     "retry": {
      "s": "I haven't got some money for the bus.",
      "bad": 3,
      "fix": [
       "any"
      ],
      "why": "*haven't got* — отрицание, значит *any*."
     }
    }
   ]
  }
 ]
};
