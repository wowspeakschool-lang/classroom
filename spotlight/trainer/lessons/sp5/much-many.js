/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-much-many",
 "grade": 5,
 "group": "10+",
 "module": "Module 8 · Special days",
 "topic": "much/many/a lot of",
 "title": "much / many / a lot of: How much? How many?",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "«Много» и «сколько». Перед мн. ч. (eggs) — *many*, перед неисчисляемым (milk) — *much*. В утверждении — *a lot of* с любыми словами.",
  "table": {
   "head": [
    "",
    "Мн. ч. (eggs)",
    "Неисчисляемое (milk)"
   ],
   "rows": [
    [
     "{g:+}",
     "We've got {g:a lot of} eggs.\nУ нас много яиц.",
     "There is {g:a lot of} milk.\nМолока много."
    ],
    [
     "{r:−}",
     "There aren't {o:many} eggs.\nЯиц немного.",
     "There isn't {b:much} milk.\nМолока немного."
    ],
    [
     "{p:?}",
     "Are there {o:many} eggs?\nЯиц много?",
     "Is there {b:much} milk?\nМолока много?"
    ],
    [
     "Сколько?",
     "How {o:many} eggs…?\nСколько яиц…?",
     "How {b:much} milk…?\nСколько молока…?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "How much eggs do we need?",
    "good": "How many eggs do we need?",
    "why": "*eggs* — мн. ч.: *many*."
   },
   {
    "bad": "There isn't many juice.",
    "good": "There isn't much juice.",
    "why": "*juice* — неисчисляемое: *much*."
   },
   {
    "bad": "She has got a lot friends.",
    "good": "She has got a lot of friends.",
    "why": "Не забудь *of*: a lot {g:of}."
   }
  ],
  "remember": "Можно посчитать — {o:many}. Нельзя посчитать — {b:much}. В утверждении — {g:a lot of}.",
  "note": "*lots of* = *a lot of*, только разговорнее: lots of friends, lots of juice.",
  "examples": [
   {
    "en": "She has got a lot of friends.",
    "ru": "У неё много друзей."
   },
   {
    "en": "There's still a lot of juice in the bottle.",
    "ru": "В бутылке ещё много сока."
   },
   {
    "en": "How much sugar have you got?",
    "ru": "Сколько у тебя сахара?"
   },
   {
    "en": "There are not very many pencils in the bag.",
    "ru": "В сумке не очень много карандашей."
   },
   {
    "en": "How many eggs do we need?",
    "ru": "Сколько яиц нам нужно?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "How many или How much?",
   "say": "Разложи слова: с каким вопросом о них спросят.",
   "hint": "Попробуй посчитать: one egg, two eggs — значит *How many*. Сахар штуками не считают — *How much*.",
   "items": [
    {
     "cols": [
      "*How many…?*",
      "*How much…?*"
     ],
     "why": "Можно посчитать (мн. ч.) — *How many*. Нельзя посчитать — *How much*.",
     "cards": [
      {
       "t": "eggs",
       "c": 0,
       "why": "*How many eggs?* — можно посчитать штуками."
      },
      {
       "t": "oranges",
       "c": 0,
       "why": "*How many oranges?* — можно посчитать штуками."
      },
      {
       "t": "sandwiches",
       "c": 0,
       "why": "*How many sandwiches?* — можно посчитать штуками."
      },
      {
       "t": "candles",
       "c": 0,
       "why": "*How many candles?* — можно посчитать штуками."
      },
      {
       "t": "sugar",
       "c": 1,
       "why": "*How much sugar?* — неисчисляемое, штуками не считаем."
      },
      {
       "t": "milk",
       "c": 1,
       "why": "*How much milk?* — неисчисляемое, штуками не считаем."
      },
      {
       "t": "flour",
       "c": 1,
       "why": "*How much flour?* — неисчисляемое, штуками не считаем."
      },
      {
       "t": "cheese",
       "c": 1,
       "why": "*How much cheese?* — неисчисляемое, штуками не считаем."
      }
     ],
     "retry": {
      "cols": [
       "*How many…?*",
       "*How much…?*"
      ],
      "why": "Можно посчитать (мн. ч.) — *How many*. Нельзя посчитать — *How much*.",
      "cards": [
       {
        "t": "apples",
        "c": 0,
        "why": "*How many apples?* — можно посчитать штуками."
       },
       {
        "t": "tomatoes",
        "c": 0,
        "why": "*How many tomatoes?* — можно посчитать штуками."
       },
       {
        "t": "biscuits",
        "c": 0,
        "why": "*How many biscuits?* — можно посчитать штуками."
       },
       {
        "t": "presents",
        "c": 0,
        "why": "*How many presents?* — можно посчитать штуками."
       },
       {
        "t": "juice",
        "c": 1,
        "why": "*How much juice?* — неисчисляемое, штуками не считаем."
       },
       {
        "t": "butter",
        "c": 1,
        "why": "*How much butter?* — неисчисляемое, штуками не считаем."
       },
       {
        "t": "rice",
        "c": 1,
        "why": "*How much rice?* — неисчисляемое, штуками не считаем."
       },
       {
        "t": "water",
        "c": 1,
        "why": "*How much water?* — неисчисляемое, штуками не считаем."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Мн. ч. — *many*, неисчисляемое — *much* (в вопросе и отрицании). В утверждении — *a lot of*.",
   "items": [
    {
     "q": "How ___ eggs do we need for the cake?",
     "opts": [
      {
       "t": "many",
       "ok": true,
       "why": "*eggs* — мн. ч., можно посчитать: *many*."
      },
      {
       "t": "much",
       "why": "*much* — для неисчисляемых. Яйца можно посчитать — *How many*."
      }
     ],
     "retry": {
      "q": "How ___ sugar do you put in your tea?",
      "opts": [
       {
        "t": "much",
        "ok": true,
        "why": "*sugar* — неисчисляемое: *much*."
       },
       {
        "t": "many",
        "why": "*many* — для мн. ч. Сахар не считают штуками — *How much*."
       }
      ]
     }
    },
    {
     "q": "There isn't ___ milk in the fridge.",
     "opts": [
      {
       "t": "much",
       "ok": true,
       "why": "*milk* — неисчисляемое, отрицание — *isn't much*."
      },
      {
       "t": "many",
       "why": "*many* — для мн. ч. Молоко не считают — *much*."
      }
     ],
     "retry": {
      "q": "We haven't got ___ apples.",
      "opts": [
       {
        "t": "many",
        "ok": true,
        "why": "*apples* — мн. ч., отрицание — *haven't got many*."
       },
       {
        "t": "much",
        "why": "*much* — для неисчисляемых. Яблоки можно посчитать — *many*."
       }
      ]
     }
    },
    {
     "q": "Kate has got ___ friends.",
     "opts": [
      {
       "t": "a lot of",
       "ok": true,
       "why": "Утверждение — *a lot of*: a lot of friends."
      },
      {
       "t": "much",
       "why": "*much* — только для неисчисляемых, а friends можно посчитать. В утверждении — *a lot of*."
      },
      {
       "t": "a lot",
       "why": "После *a lot* обязательно *of*: a lot of friends."
      }
     ],
     "retry": {
      "q": "There is ___ juice in the bottle.",
      "opts": [
       {
        "t": "a lot of",
        "ok": true,
        "why": "Утверждение — *a lot of*: a lot of juice."
       },
       {
        "t": "many",
        "why": "*many* — для мн. ч., а juice — неисчисляемое. В утверждении — *a lot of*."
       },
       {
        "t": "a lot",
        "why": "После *a lot* обязательно *of*: a lot of juice."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Готовим вместе",
   "say": "Выбери подходящее слово в каждой реплике.",
   "hint": "Можно посчитать — *many*, нельзя — *much*. Если это утверждение — *a lot of*.",
   "items": [
    {
     "names": [
      "Kate",
      "Mum"
     ],
     "scene": "Кейт и мама решили испечь блины.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, let's make pancakes! How ___ flour do we need?",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "*flour* — неисчисляемое: *much*."
        },
        {
         "t": "many",
         "why": "*many* — для мн. ч. Муку не считают штуками — *much*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Two hundred grams. And how ___ eggs have we got?",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "*eggs* — мн. ч., можно посчитать: *many*."
        },
        {
         "t": "much",
         "why": "*much* — для неисчисляемых. Яйца можно посчитать — *many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "We've got ___ eggs — ten!",
       "opts": [
        {
         "t": "a lot of",
         "ok": true,
         "why": "Утверждение — *a lot of*: a lot of eggs."
        },
        {
         "t": "much",
         "why": "*much* — для неисчисляемых, а яйца можно посчитать. В утверждении — *a lot of*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good. Is there ___ milk?",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "*milk* — неисчисляемое, вопрос — *much*."
        },
        {
         "t": "many",
         "why": "*many* — для мн. ч. Молоко не считают штуками — *much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, there isn't ___ milk. Only one glass.",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "*milk* — неисчисляемое, отрицание — *isn't much*."
        },
        {
         "t": "many",
         "why": "*many* — для мн. ч. Молоко не считают штуками — *much*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then let's go to the shop!"
      }
     ],
     "why": "Мн. ч. — *many*, неисчисляемое — *much*. В утверждении — *a lot of*.",
     "retry": {
      "names": [
       "Ben",
       "Dad"
      ],
      "scene": "Бен с папой готовятся к его дню рождения.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, how ___ people are coming to my party?",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "*people* — люди, их можно посчитать: *How many*."
         },
         {
          "t": "much",
          "why": "*much* — для неисчисляемых. Людей можно посчитать — *many*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Twelve. That's ___ people!",
        "opts": [
         {
          "t": "a lot of",
          "ok": true,
          "why": "Утверждение — *a lot of*: a lot of people."
         },
         {
          "t": "much",
          "why": "*much* — для неисчисляемых, а людей можно посчитать. В утверждении — *a lot of*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How ___ juice have we got?",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "*juice* — неисчисляемое: *much*."
         },
         {
          "t": "many",
          "why": "*many* — для мн. ч. Сок не считают штуками — *much*."
         }
        ]
       },
       {
        "who": 1,
        "t": "We haven't got ___ juice. Let's buy two bottles.",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "*juice* — неисчисляемое, отрицание — *haven't got much*."
         },
         {
          "t": "many",
          "why": "*many* — для мн. ч. Сок не считают штуками — *much*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And how ___ cakes do we need?",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "*cakes* — мн. ч., можно посчитать: *many*."
         },
         {
          "t": "much",
          "why": "*much* — для неисчисляемых. Торты можно посчитать — *many*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Two big cakes!"
       }
      ],
      "why": "Мн. ч. — *many*, неисчисляемое — *much*. В утверждении — *a lot of*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь слово после much / many: можно посчитать — *many*, нельзя — *much*.",
   "items": [
    {
     "task": "В тексте две ошибки: much или many стоит не на месте. Нажми на эти два слова.",
     "text": "Ben is having a party. How much friends are coming? There isn't many lemonade, but there are a lot of sandwiches. How many cakes do we need?",
     "ok": [
      6,
      12
     ],
     "notes": {
      "22": "*How many cakes* — cakes можно посчитать, *many* на месте.",
      "17": "*a lot of sandwiches* — утверждение, *a lot of* на месте."
     },
     "why": "Ошибки: *How much friends* → How *many* friends (друзей можно посчитать); *isn't many lemonade* → isn't *much* lemonade (неисчисляемое).",
     "retry": {
      "task": "В тексте две ошибки: much или many стоит не на месте. Нажми на эти два слова.",
      "text": "Mum is making soup. How many water does she need? She hasn't got much carrots, but she has got a lot of potatoes. How much salt is there?",
      "ok": [
       5,
       13
      ],
      "notes": {
       "24": "*How much salt* — соль не считают, *much* на месте.",
       "19": "*a lot of potatoes* — утверждение, *a lot of* на месте."
      },
      "why": "Ошибки: *How many water* → How *much* water (неисчисляемое); *much carrots* → *many* carrots (морковки можно посчитать)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши much, many или a lot of",
   "hint": "Вопрос и отрицание: мн. ч. — *many*, неисчисляемое — *much*. Утверждение — *a lot of*.",
   "items": [
    {
     "q": "How ___ apples are there in the basket?",
     "answers": [
      "many"
     ],
     "why": "*apples* — мн. ч., можно посчитать: *many*.",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "*much* — для неисчисляемых. Яблоки можно посчитать — *How many*."
      }
     ],
     "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of.",
     "retry": {
      "q": "How ___ candles are there on the cake?",
      "answers": [
       "many"
      ],
      "why": "*candles* — мн. ч., можно посчитать: *many*.",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "*much* — для неисчисляемых. Свечи можно посчитать — *How many*."
       }
      ],
      "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of."
     }
    },
    {
     "q": "There isn't ___ cheese on the pizza.",
     "answers": [
      "much",
      "a lot of",
      "lots of"
     ],
     "why": "*cheese* — неисчисляемое, отрицание — *isn't much* (можно и isn't a lot of).",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "*many* — для мн. ч. Сыр не считают штуками — *much*."
      }
     ],
     "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of.",
     "retry": {
      "q": "We haven't got ___ butter.",
      "answers": [
       "much",
       "a lot of",
       "lots of"
      ],
      "why": "*butter* — неисчисляемое, отрицание — *haven't got much* (можно и haven't got a lot of).",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*many* — для мн. ч. Масло не считают штуками — *much*."
       }
      ],
      "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of."
     }
    },
    {
     "q": "Wow! There's ___ sugar in this cake!",
     "answers": [
      "a lot of",
      "lots of"
     ],
     "why": "Утверждение — *a lot of* (или *lots of*).",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "В утверждении *much* не говорят — нужно *a lot of*."
      },
      {
       "a": [
        "a lot"
       ],
       "why": "После *a lot* нужно *of*: a lot of sugar."
      },
      {
       "a": [
        "many"
       ],
       "why": "*many* — для мн. ч., а sugar — неисчисляемое. В утверждении — *a lot of*."
      }
     ],
     "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of.",
     "retry": {
      "q": "Look! There is ___ food on the table!",
      "answers": [
       "a lot of",
       "lots of"
      ],
      "why": "Утверждение — *a lot of* (или *lots of*).",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "В утверждении *much* не говорят — нужно *a lot of*."
       },
       {
        "a": [
         "a lot"
        ],
        "why": "После *a lot* нужно *of*: a lot of food."
       },
       {
        "a": [
         "many"
        ],
        "why": "*many* — для мн. ч., а food — неисчисляемое. В утверждении — *a lot of*."
       }
      ],
      "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of."
     }
    },
    {
     "q": "How ___ water do you drink every day?",
     "answers": [
      "much"
     ],
     "why": "*water* — неисчисляемое: *much*.",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "*many* — для мн. ч. Воду не считают штуками — *How much*."
      }
     ],
     "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of.",
     "retry": {
      "q": "How ___ rice do we need?",
      "answers": [
       "much"
      ],
      "why": "*rice* — неисчисляемое: *much*.",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*many* — для мн. ч. Рис не считают штуками — *How much*."
       }
      ],
      "other": "Впиши much, many или a lot of. Мн. ч. — many, неисчисляемое — much, утверждение — a lot of."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "How many — о том, что можно посчитать (мн. ч.). How much — о неисчисляемом.",
   "items": [
    {
     "q": "К какому слову НЕ подходит вопрос How many…?",
     "cards": [
      {
       "t": "milk",
       "ok": true,
       "why": "*milk* — неисчисляемое: How *much* milk? Остальные можно посчитать."
      },
      {
       "t": "eggs",
       "why": "How many eggs? — яйца можно посчитать."
      },
      {
       "t": "apples",
       "why": "How many apples? — яблоки можно посчитать."
      },
      {
       "t": "sandwiches",
       "why": "How many sandwiches? — бутерброды можно посчитать."
      },
      {
       "t": "candles",
       "why": "How many candles? — свечи можно посчитать."
      }
     ],
     "why": "Лишнее — *milk*: о нём спрашивают How much. Остальные — мн. ч., к ним How many.",
     "retry": {
      "q": "К какому слову НЕ подходит вопрос How much…?",
      "cards": [
       {
        "t": "bananas",
        "ok": true,
        "why": "*bananas* — мн. ч., можно посчитать: How *many* bananas? Остальные — неисчисляемые."
       },
       {
        "t": "sugar",
        "why": "How much sugar? — сахар неисчисляемый."
       },
       {
        "t": "juice",
        "why": "How much juice? — сок неисчисляемый."
       },
       {
        "t": "rice",
        "why": "How much rice? — рис неисчисляемый."
       },
       {
        "t": "butter",
        "why": "How much butter? — масло неисчисляемое."
       }
      ],
      "why": "Лишнее — *bananas*: о них спрашивают How many. Остальные — неисчисляемые, к ним How much."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопрос",
   "say": "Напиши всё предложение целиком.",
   "hint": "Отрицание: *aren't many* + мн. ч., *isn't much* + неисчисляемое. Вопрос «сколько?»: *How many / How much* + слово + *do we need?*",
   "items": [
    {
     "src": "There are a lot of eggs in the fridge.",
     "task": "Сделай отрицание с many.",
     "answers": [
      "There aren't many eggs in the fridge.",
      "There are not many eggs in the fridge."
     ],
     "why": "Отрицание: *aren't many* + мн. ч.",
     "wrong": [
      {
       "a": [
        "There aren't much eggs in the fridge.",
        "There are not much eggs in the fridge."
       ],
       "why": "*eggs* — мн. ч., можно посчитать: *many*."
      },
      {
       "a": [
        "There aren't a lot eggs in the fridge."
       ],
       "why": "Нужно сделать с *many*: There aren't many eggs."
      }
     ],
     "other": "Начни так: There aren't many … ",
     "retry": {
      "src": "There are a lot of apples in the basket.",
      "task": "Сделай отрицание с many.",
      "answers": [
       "There aren't many apples in the basket.",
       "There are not many apples in the basket."
      ],
      "why": "Отрицание: *aren't many* + мн. ч.",
      "wrong": [
       {
        "a": [
         "There aren't much apples in the basket.",
         "There are not much apples in the basket."
        ],
        "why": "*apples* — мн. ч., можно посчитать: *many*."
       },
       {
        "a": [
         "There aren't a lot apples in the basket."
        ],
        "why": "Нужно сделать с *many*: There aren't many apples."
       }
      ],
      "other": "Начни так: There aren't many … "
     }
    },
    {
     "src": "There is a lot of milk in the jug.",
     "task": "Сделай отрицание с much.",
     "answers": [
      "There isn't much milk in the jug.",
      "There is not much milk in the jug."
     ],
     "why": "Отрицание: *isn't much* + неисчисляемое.",
     "wrong": [
      {
       "a": [
        "There isn't many milk in the jug.",
        "There is not many milk in the jug."
       ],
       "why": "*milk* — неисчисляемое: *much*."
      },
      {
       "a": [
        "There aren't much milk in the jug."
       ],
       "why": "*milk* — неисчисляемое, с ним *is*: There isn't much milk."
      }
     ],
     "other": "Начни так: There isn't much … ",
     "retry": {
      "src": "There is a lot of cheese on the pizza.",
      "task": "Сделай отрицание с much.",
      "answers": [
       "There isn't much cheese on the pizza.",
       "There is not much cheese on the pizza."
      ],
      "why": "Отрицание: *isn't much* + неисчисляемое.",
      "wrong": [
       {
        "a": [
         "There isn't many cheese on the pizza.",
         "There is not many cheese on the pizza."
        ],
        "why": "*cheese* — неисчисляемое: *much*."
       },
       {
        "a": [
         "There aren't much cheese on the pizza."
        ],
        "why": "*cheese* — неисчисляемое, с ним *is*: There isn't much cheese."
       }
      ],
      "other": "Начни так: There isn't much … "
     }
    },
    {
     "src": "We need six eggs.",
     "task": "Спроси, сколько яиц нам нужно.",
     "answers": [
      "How many eggs do we need?"
     ],
     "why": "Яйца можно посчитать — *How many*, дальше вопрос с *do*: How many eggs do we need?",
     "wrong": [
      {
       "a": [
        "How much eggs do we need?"
       ],
       "why": "*eggs* — мн. ч., можно посчитать: *many*."
      },
      {
       "a": [
        "How many eggs we need?"
       ],
       "why": "В вопросе нужен помощник *do*: How many eggs *do* we need?"
      }
     ],
     "other": "Начни так: How many eggs do … ",
     "retry": {
      "src": "We need a lot of flour.",
      "task": "Спроси, сколько муки нам нужно.",
      "answers": [
       "How much flour do we need?"
      ],
      "why": "Муку не считают — *How much*, дальше вопрос с *do*: How much flour do we need?",
      "wrong": [
       {
        "a": [
         "How many flour do we need?"
        ],
        "why": "*flour* — неисчисляемое: *much*."
       },
       {
        "a": [
         "How much flour we need?"
        ],
        "why": "В вопросе нужен помощник *do*: How much flour *do* we need?"
       }
      ],
      "other": "Начни так: How much flour do … "
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Смотри на слово после much / many: можно посчитать — *many*, нельзя — *much*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "How many oranges have you got?",
       "ok": true,
       "why": "Всё верно: апельсины можно посчитать — *How many*.",
       "brief": "Мн. ч. — many."
      },
      {
       "s": "There isn't many bread.",
       "ok": false,
       "why": "*bread* — неисчисляемое: There isn't *much* bread.",
       "brief": "Неисчисляемое — much."
      },
      {
       "s": "She has got a lot of friends.",
       "ok": true,
       "why": "Всё верно: утверждение — *a lot of*.",
       "brief": "Утверждение — a lot of."
      },
      {
       "s": "How much cheese do we need?",
       "ok": true,
       "why": "Всё верно: сыр неисчисляемый — *How much*.",
       "brief": "Неисчисляемое — much."
      },
      {
       "s": "We haven't got much tomatoes.",
       "ok": false,
       "why": "*tomatoes* — мн. ч.: We haven't got *many* tomatoes.",
       "brief": "Мн. ч. — many."
      }
     ],
     "why": "Мн. ч. — *many*, неисчисляемое — *much*. В утверждении — *a lot of*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "How much apples are there?",
        "ok": false,
        "why": "*apples* — мн. ч.: How *many* apples are there?",
        "brief": "Мн. ч. — many."
       },
       {
        "s": "There aren't many eggs.",
        "ok": true,
        "why": "Всё верно: яйца можно посчитать — *many*.",
        "brief": "Мн. ч. — many."
       },
       {
        "s": "There is a lot of juice in the bottle.",
        "ok": true,
        "why": "Всё верно: утверждение — *a lot of*.",
        "brief": "Утверждение — a lot of."
       },
       {
        "s": "Is there many sugar in the cake?",
        "ok": false,
        "why": "*sugar* — неисчисляемое: Is there *much* sugar in the cake?",
        "brief": "Неисчисляемое — much."
       },
       {
        "s": "How many presents have you got?",
        "ok": true,
        "why": "Всё верно: подарки можно посчитать — *How many*.",
        "brief": "Мн. ч. — many."
       }
      ],
      "why": "Мн. ч. — *many*, неисчисляемое — *much*. В утверждении — *a lot of*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Мн. ч. — *many*, неисчисляемое — *much*, утверждение — *a lot of*.",
   "items": [
    {
     "ru": "Сколько у тебя сахара?",
     "words": [
      "how",
      "much",
      "sugar",
      "have",
      "you",
      "got"
     ],
     "extra": [
      "many"
     ],
     "answer": "How much sugar have you got?",
     "why": "*How much* + неисчисляемое + *have you got?*",
     "extraWhy": {
      "many": "*sugar* — неисчисляемое: *How much*, а не many."
     },
     "other": "Начни с How much sugar.",
     "retry": {
      "ru": "Сколько тебе нужно яблок?",
      "words": [
       "how",
       "many",
       "apples",
       "do",
       "you",
       "need"
      ],
      "extra": [
       "much"
      ],
      "answer": "How many apples do you need?",
      "why": "*How many* + мн. ч. + *do you need?*",
      "extraWhy": {
       "much": "*apples* — мн. ч.: *How many*, а не much."
      },
      "other": "Начни с How many apples."
     }
    },
    {
     "ru": "В сумке не очень много карандашей.",
     "words": [
      "there",
      "are",
      "not",
      "very",
      "many",
      "pencils",
      "in",
      "the",
      "bag"
     ],
     "extra": [
      "much"
     ],
     "answer": "There are not very many pencils in the bag.",
     "why": "Отрицание с мн. ч.: *not very many pencils*.",
     "extraWhy": {
      "much": "*pencils* — мн. ч.: *many*, а не much."
     },
     "other": "Начни с There are not very many.",
     "retry": {
      "ru": "У неё много друзей.",
      "words": [
       "she",
       "has",
       "got",
       "a",
       "lot",
       "of",
       "friends"
      ],
      "extra": [
       "much"
      ],
      "answer": "She has got a lot of friends.",
      "why": "Утверждение — *a lot of*: a lot of friends.",
      "extraWhy": {
       "much": "*much* — только для неисчисляемых, и в утверждении его не ставят. Нужно *a lot of*."
      },
      "other": "Начни с She has got."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и напиши его правильно.",
   "hint": "Можно посчитать — *many*, нельзя — *much*.",
   "items": [
    {
     "s": "How much oranges do you want?",
     "bad": 1,
     "fix": [
      "many"
     ],
     "why": "*oranges* — мн. ч., можно посчитать: *many*. How many oranges?",
     "wrong": [
      {
       "a": [
        "a lot of"
       ],
       "why": "*a lot of* — для утверждений. А здесь вопрос: *How many*."
      }
     ],
     "pick": {
      "2": "*oranges* — слово верное. Ошибка перед ним."
     },
     "retry": {
      "s": "How much candles are there on the cake?",
      "bad": 1,
      "fix": [
       "many"
      ],
      "why": "*candles* — мн. ч., можно посчитать: *many*. How many candles?",
      "wrong": [
       {
        "a": [
         "a lot of"
        ],
        "why": "*a lot of* — для утверждений. А здесь вопрос: *How many*."
       }
      ],
      "pick": {
       "2": "*candles* — слово верное. Ошибка перед ним."
      }
     }
    },
    {
     "s": "There isn't many butter in the fridge.",
     "bad": 2,
     "fix": [
      "much",
      "a lot of",
      "lots of"
     ],
     "why": "*butter* — неисчисляемое: *much*. There isn't much butter.",
     "wrong": [
      {
       "a": [
        "a lot"
       ],
       "why": "После *a lot* нужно *of*. Проще всего — *much*: There isn't much butter."
      }
     ],
     "pick": {
      "1": "*isn't* — верно. Ошибка в другом слове."
     },
     "retry": {
      "s": "We haven't got many rice.",
      "bad": 3,
      "fix": [
       "much",
       "a lot of",
       "lots of"
      ],
      "why": "*rice* — неисчисляемое: *much*. We haven't got much rice.",
      "wrong": [
       {
        "a": [
         "a lot"
        ],
        "why": "После *a lot* нужно *of*. Проще всего — *much*: We haven't got much rice."
       }
      ],
      "pick": {
       "1": "*haven't* — верно. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "Are there much people at the party?",
     "bad": 2,
     "fix": [
      "many",
      "a lot of",
      "lots of"
     ],
     "why": "*people* — люди, их можно посчитать: Are there *many* people?",
     "wrong": [
      {
       "a": [
        "a lot"
       ],
       "why": "После *a lot* нужно *of*. Проще всего — *many*: Are there many people?"
      }
     ],
     "pick": {
      "0": "*Are there* — верно: people — мн. ч. Ошибка в другом слове."
     },
     "retry": {
      "s": "Is there many cheese on the pizza?",
      "bad": 2,
      "fix": [
       "much",
       "a lot of",
       "lots of"
      ],
      "why": "*cheese* — неисчисляемое: *much*. Is there much cheese?",
      "wrong": [
       {
        "a": [
         "a lot"
        ],
        "why": "После *a lot* нужно *of*. Проще всего — *much*: Is there much cheese?"
       }
      ],
      "pick": {
       "0": "*Is there* — верно: cheese — неисчисляемое. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
