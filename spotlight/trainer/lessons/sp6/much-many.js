/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-much-many",
 "grade": 6,
 "group": "10+",
 "module": "Module 9 · Food & refreshments",
 "topic": "much/many/a lot of",
 "title": "much, many, a lot of: How much? How many?",
 "video": "10+/10+/Food Quantifiers, countables-uncountables/video1675810654.mp4",
 "memo": {
  "rule": "«Много» и «сколько» по-английски зависят от того, можно ли *посчитать штуками*: eggs — {o:many}, milk — {b:much}. А в утверждении «много» — {g:a lot of} / {g:lots of} для всего.",
  "table": {
   "head": [
    "",
    "*Считаем*\neggs, apples",
    "*Не считаем*\nmilk, sugar"
   ],
   "rows": [
    [
     "{g:+}\nмного",
     "There are {g:a lot of} eggs.\nЕсть много яиц.",
     "There's {g:lots of} milk.\nЕсть много молока."
    ],
    [
     "{r:−}\nнемного",
     "There aren't {o:many} eggs.\nЯиц немного.",
     "There isn't {b:much} milk.\nМолока немного."
    ],
    [
     "?\nмного ли?",
     "Are there {o:many} eggs?\nМного ли яиц?",
     "Is there {b:much} milk?\nМного ли молока?"
    ],
    [
     "{p:Сколько?}",
     "{p:How} {o:many} eggs?\nСколько яиц?",
     "{p:How} {b:much} milk?\nСколько молока?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "How much eggs do we need?",
    "good": "How many eggs do we need?",
    "why": "Яйца считаем штуками — *many*."
   },
   {
    "bad": "There isn't many sugar.",
    "good": "There isn't much sugar.",
    "why": "Сахар штуками не посчитать — *much*."
   },
   {
    "bad": "There is much milk in the fridge.",
    "good": "There is a lot of milk in the fridge.",
    "why": "В утверждении «много» — *a lot of*."
   }
  ],
  "remember": "Не знаешь, much или many? Попробуй посчитать: one egg, two egg{o:s} — значит {o:many}. «Два молока» не скажешь — значит {b:much}.",
  "note": "*a lot of* и *lots of* значат одно и то же; lots of — чуть разговорнее.",
  "examples": [
   {
    "en": "How many boys are there in your class?",
    "ru": "Сколько мальчиков в твоём классе?"
   },
   {
    "en": "How much money have you got?",
    "ru": "Сколько у тебя денег?"
   },
   {
    "en": "There isn't much sugar in the bowl.",
    "ru": "В сахарнице немного сахара."
   },
   {
    "en": "She's got lots of books.",
    "ru": "У неё много книг."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "How many или How much?",
   "say": "Разложи продукты по столбикам.",
   "hint": "Попробуй сказать «один, два»: one egg, two eggs — How many. Если «два сахара» не скажешь — How much.",
   "items": [
    {
     "cols": [
      "How {o:many} …?\nсчитаем штуками",
      "How {b:much} …?\nштуками не считаем"
     ],
     "why": "Если можно сказать one egg, two eggs — спрашиваем *How many*. Если «два сахара» не скажешь — *How much*.",
     "cards": [
      {
       "t": "eggs",
       "c": 0,
       "why": "*eggs* считаем штуками: one egg, two eggs — How *many* eggs?"
      },
      {
       "t": "sugar",
       "c": 1,
       "why": "*sugar* штуками не посчитать (не скажешь «два сахара») — How *much* sugar?"
      },
      {
       "t": "tomatoes",
       "c": 0,
       "why": "*tomatoes* считаем штуками: one tomato, two tomatoes — How *many* tomatoes?"
      },
      {
       "t": "flour",
       "c": 1,
       "why": "*flour* штуками не посчитать (не скажешь «два муки») — How *much* flour?"
      },
      {
       "t": "oranges",
       "c": 0,
       "why": "*oranges* считаем штуками: one orange, two oranges — How *many* oranges?"
      },
      {
       "t": "butter",
       "c": 1,
       "why": "*butter* штуками не посчитать (не скажешь «два масла») — How *much* butter?"
      },
      {
       "t": "potatoes",
       "c": 0,
       "why": "*potatoes* считаем штуками: one potato, two potatoes — How *many* potatoes?"
      },
      {
       "t": "salt",
       "c": 1,
       "why": "*salt* штуками не посчитать (не скажешь «два соли») — How *much* salt?"
      }
     ],
     "retry": {
      "cols": [
       "How {o:many} …?\nсчитаем штуками",
       "How {b:much} …?\nштуками не считаем"
      ],
      "why": "Если можно сказать one apple, two apples — спрашиваем *How many*. Если «два молока» не скажешь — *How much*.",
      "cards": [
       {
        "t": "apples",
        "c": 0,
        "why": "*apples* считаем штуками: one apple, two apples — How *many* apples?"
       },
       {
        "t": "milk",
        "c": 1,
        "why": "*milk* штуками не посчитать (не скажешь «два молока») — How *much* milk?"
       },
       {
        "t": "onions",
        "c": 0,
        "why": "*onions* считаем штуками: one onion, two onions — How *many* onions?"
       },
       {
        "t": "rice",
        "c": 1,
        "why": "*rice* штуками не посчитать (не скажешь «два риса») — How *much* rice?"
       },
       {
        "t": "lemons",
        "c": 0,
        "why": "*lemons* считаем штуками: one lemon, two lemons — How *many* lemons?"
       },
       {
        "t": "juice",
        "c": 1,
        "why": "*juice* штуками не посчитать (не скажешь «два сока») — How *much* juice?"
       },
       {
        "t": "bananas",
        "c": 0,
        "why": "*bananas* считаем штуками: one banana, two bananas — How *many* bananas?"
       },
       {
        "t": "water",
        "c": 1,
        "why": "*water* штуками не посчитать (не скажешь «два воды») — How *much* water?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Утверждение — a lot of / lots of. Отрицание и вопрос: считаем штуками — many, не считаем — much.",
   "items": [
    {
     "q": "There's ___ milk in the fridge, so we don't need to buy any.",
     "opts": [
      {
       "t": "a lot of",
       "ok": true,
       "why": "Это утверждение, а «много» в утверждении — *a lot of*. Подходит и к milk, и к eggs."
      },
      {
       "t": "many",
       "why": "*many* — только с тем, что считаем штуками (many eggs), и обычно в вопросах и отрицаниях. Молоко штуками не посчитать, а предложение — утверждение: *a lot of* milk."
      }
     ],
     "retry": {
      "q": "We've got ___ apples. Let's make an apple pie!",
      "opts": [
       {
        "t": "lots of",
        "ok": true,
        "why": "Это утверждение, а «много» в утверждении — *lots of* (= a lot of)."
       },
       {
        "t": "much",
        "why": "*much* — для того, что штуками не посчитать (much milk), и в вопросах и отрицаниях. Яблоки считаем, а предложение — утверждение: *lots of* apples."
       }
      ]
     }
    },
    {
     "q": "There aren't ___ tomatoes in the salad.",
     "opts": [
      {
       "t": "many",
       "ok": true,
       "why": "Помидоры считаем штуками (one tomato, two tomatoes) — в отрицании *many*."
      },
      {
       "t": "much",
       "why": "*much* — для того, что штуками не посчитать (much sugar). Помидоры считаем — *many* tomatoes."
      }
     ],
     "retry": {
      "q": "There isn't ___ cheese on my pizza.",
      "opts": [
       {
        "t": "much",
        "ok": true,
        "why": "Сыр штуками не посчитать — в отрицании *much*."
       },
       {
        "t": "many",
        "why": "*many* — для того, что считаем штуками (many eggs). Сыр штуками не посчитать — *much* cheese."
       }
      ]
     }
    },
    {
     "q": "How ___ sugar do you want in your tea?",
     "opts": [
      {
       "t": "much",
       "ok": true,
       "why": "Сахар штуками не посчитать — *How much* sugar?"
      },
      {
       "t": "many",
       "why": "*How many* — о том, что считаем штуками (How many eggs?). Сахар — *How much*."
      }
     ],
     "retry": {
      "q": "How ___ eggs do we need for the pancakes?",
      "opts": [
       {
        "t": "many",
        "ok": true,
        "why": "Яйца считаем штуками: one egg, two eggs — *How many* eggs?"
       },
       {
        "t": "much",
        "why": "*How much* — о том, что штуками не посчитать (How much milk?). Яйца считаем — *How many*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Печём блинчики",
   "hint": "Считаем штуками — many, не считаем — much. В утверждении «много» — a lot of / lots of.",
   "items": [
    {
     "names": [
      "Lucy",
      "Dad"
     ],
     "scene": "Люси с папой собираются печь блинчики и проверяют, что есть на кухне.",
     "lines": [
      {
       "who": 0,
       "t": "Dad, let's make pancakes! How ___ eggs have we got?",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Яйца считаем штуками — *How many* eggs?"
        },
        {
         "t": "much",
         "why": "*How much* — о том, что штуками не посчитать. Яйца считаем — *How many*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Only two. There aren't ___ eggs, so we need to buy some.",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Отрицание + яйца (считаем) — *many*."
        },
        {
         "t": "much",
         "why": "*much* — с тем, что штуками не посчитать. Eggs считаем — *many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And how ___ flour do we need?",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "Муку штуками не посчитать — *How much* flour?"
        },
        {
         "t": "many",
         "why": "*How many* — о том, что считаем штуками. Муку не считаем — *How much*."
        }
       ]
      },
      {
       "who": 1,
       "t": "About two hundred grams. Don't worry, there's ___ flour in the cupboard.",
       "opts": [
        {
         "t": "a lot of",
         "ok": true,
         "why": "Утверждение — «много» здесь *a lot of*."
        },
        {
         "t": "many",
         "why": "Муку штуками не посчитать, да и в утверждении «много» — *a lot of*, а не many."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about milk?"
      },
      {
       "who": 1,
       "t": "Hmm, there isn't ___ milk. Can you go to the shop, please?",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "Отрицание + молоко (штуками не считаем) — *much*."
        },
        {
         "t": "many",
         "why": "*many* — с тем, что считаем штуками. Молоко — *much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Sure! Oh, and we've got ___ strawberries for the pancakes!",
       "opts": [
        {
         "t": "lots of",
         "ok": true,
         "why": "Утверждение — «много» здесь *lots of* (= a lot of)."
        },
        {
         "t": "much",
         "why": "*much* — для того, что штуками не посчитать, и в отрицаниях и вопросах. Здесь утверждение и клубнику считаем — *lots of*."
        }
       ]
      }
     ],
     "why": "Считаем штуками — *many*, не считаем — *much*. В утверждении «много» — *a lot of / lots of*.",
     "retry": {
      "names": [
       "Ann",
       "Tom"
      ],
      "scene": "Энн и Том делают фруктовый салат для вечеринки.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, how ___ bananas are there in the bag?",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Бананы считаем штуками — *How many* bananas?"
         },
         {
          "t": "much",
          "why": "*How much* — о том, что штуками не посчитать. Бананы считаем — *How many*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Five. And there are ___ apples too — about fifteen!",
        "opts": [
         {
          "t": "lots of",
          "ok": true,
          "why": "Утверждение — «много» здесь *lots of* (= a lot of)."
         },
         {
          "t": "much",
          "why": "*much* — для того, что штуками не посчитать, и в отрицаниях и вопросах. Здесь утверждение и яблоки считаем — *lots of*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! How ___ yoghurt have we got?",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "Йогурт (как продукт) штуками не считаем — *How much* yoghurt?"
         },
         {
          "t": "many",
          "why": "*How many* — о том, что считаем штуками. yoghurt без -s здесь — продукт, *How much*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Not much. There isn't ___ yoghurt in the fridge.",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "Отрицание + yoghurt (не считаем) — *much*."
         },
         {
          "t": "many",
          "why": "*many* — с тем, что считаем штуками. Здесь — *much* yoghurt."
         }
        ]
       },
       {
        "who": 0,
        "t": "And there aren't ___ oranges.",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Отрицание + апельсины (считаем) — *many*."
         },
         {
          "t": "much",
          "why": "*much* — с тем, что штуками не посчитать. Oranges считаем — *many*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, let's go to the shop and buy some oranges and yoghurt."
       }
      ],
      "why": "Считаем штуками — *many*, не считаем — *much*. В утверждении «много» — *a lot of / lots of*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши much или many",
   "hint": "Посмотри на существительное после пропуска: его можно посчитать штуками?",
   "items": [
    {
     "q": "We can't make a big salad. There aren't ___ tomatoes.",
     "answers": [
      "many",
      "a lot of",
      "lots of"
     ],
     "why": "Отрицание + помидоры (считаем штуками) — *many*. (a lot of тоже можно, но в задании тренируем much/many.)",
     "wrong": [
      {
       "a": [
        "much"
       ],
       "why": "*much* — с тем, что штуками не посчитать. Tomatoes считаем — *many*."
      }
     ],
     "other": "Помидоры можно посчитать штуками? Значит, нужно слово для «считаемого».",
     "retry": {
      "q": "There aren't ___ biscuits in the box. Who ate them?",
      "answers": [
       "many",
       "a lot of",
       "lots of"
      ],
      "why": "Отрицание + печенье (считаем штуками) — *many*. (a lot of тоже можно, но в задании тренируем much/many.)",
      "wrong": [
       {
        "a": [
         "much"
        ],
        "why": "*much* — с тем, что штуками не посчитать. Biscuits считаем — *many*."
       }
      ],
      "other": "Печенье можно посчитать штуками? Значит, нужно слово для «считаемого»."
     }
    },
    {
     "q": "How ___ water do you drink every day?",
     "answers": [
      "much"
     ],
     "why": "Воду штуками не посчитать — *How much* water?",
     "wrong": [
      {
       "a": [
        "many"
       ],
       "why": "*How many* — о том, что считаем штуками. Вода — *How much*."
      },
      {
       "a": [
        "a lot of",
        "lots of"
       ],
       "why": "После *How* ставим much или many: «сколько» — *How much*."
      }
     ],
     "other": "«Сколько воды?» Воду штуками не считают.",
     "retry": {
      "q": "How ___ cheese do we need for the pizza?",
      "answers": [
       "much"
      ],
      "why": "Сыр штуками не посчитать — *How much* cheese?",
      "wrong": [
       {
        "a": [
         "many"
        ],
        "why": "*How many* — о том, что считаем штуками. Сыр — *How much*."
       },
       {
        "a": [
         "a lot of",
         "lots of"
        ],
        "why": "После *How* ставим much или many: «сколько» — *How much*."
       }
      ],
      "other": "«Сколько сыра?» Сыр штуками не считают."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Список покупок",
   "hint": "How much — о том, что штуками не посчитать: жидкости, сыпучее, масло, сыр.",
   "items": [
    {
     "task": "Нажми на все продукты, о которых спросим *How much…?*",
     "text": "For the party we need sugar, eggs, flour, milk and lemons. We also need cheese, tomatoes and juice.",
     "ok": [
      5,
      7,
      8,
      14,
      17
     ],
     "notes": {
      "5": "Сахар штуками не посчитать — How *much* sugar?",
      "6": "Яйца считаем штуками — How *many* eggs?",
      "7": "Муку штуками не посчитать — How *much* flour?",
      "8": "Молоко штуками не посчитать — How *much* milk?",
      "10": "Лимоны считаем — How *many* lemons?",
      "14": "Сыр штуками не посчитать — How *much* cheese?",
      "15": "Помидоры считаем — How *many* tomatoes?",
      "17": "Сок штуками не посчитать — How *much* juice?"
     },
     "why": "How much — о том, что штуками не посчитать (sugar, milk). У таких слов нет -s на конце.",
     "retry": {
      "task": "Нажми на все продукты, о которых спросим *How much…?*",
      "text": "For the picnic we need bread, bananas, butter and water. We also need oranges, sandwiches and juice.",
      "ok": [
       5,
       7,
       9,
       16
      ],
      "notes": {
       "5": "Хлеб как продукт штуками не считаем — How *much* bread?",
       "6": "Бананы считаем — How *many* bananas?",
       "7": "Масло штуками не посчитать — How *much* butter?",
       "9": "Воду штуками не посчитать — How *much* water?",
       "13": "Апельсины считаем — How *many* oranges?",
       "14": "Бутерброды считаем — How *many* sandwiches?",
       "16": "Сок штуками не посчитать — How *much* juice?"
      },
      "why": "How much — о том, что штуками не посчитать (bread, water). У таких слов нет -s на конце."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, что этого немного",
   "say": "Образец: There's a lot of milk. → There isn't much milk.",
   "hint": "is → isn't, are → aren't. a lot of / lots of меняем на much или many — смотря, считаем ли мы это штуками.",
   "items": [
    {
     "src": "There are a lot of eggs in the fridge.",
     "task": "Скажи, что этого *немного*: сделай отрицание с *much* или *many*.",
     "answers": [
      "There aren't many eggs in the fridge.",
      "There are not many eggs in the fridge."
     ],
     "why": "are → *aren't*, a lot of → *many*: яйца считаем штуками.",
     "wrong": [
      {
       "a": [
        "There aren't much eggs in the fridge."
       ],
       "why": "Яйца считаем штуками — *many* eggs, не much."
      },
      {
       "a": [
        "There aren't a lot of eggs in the fridge."
       ],
       "why": "Так по-английски тоже можно, но в задании нужно отрицание с much или many."
      }
     ],
     "other": "Начни с There aren't … и подумай: яйца считаем штуками?",
     "retry": {
      "src": "There are lots of potatoes in the bag.",
      "task": "Скажи, что этого *немного*: сделай отрицание с *much* или *many*.",
      "answers": [
       "There aren't many potatoes in the bag.",
       "There are not many potatoes in the bag."
      ],
      "why": "are → *aren't*, lots of → *many*: картошку здесь считаем штуками (potatoes).",
      "wrong": [
       {
        "a": [
         "There aren't much potatoes in the bag."
        ],
        "why": "potatoes считаем штуками — *many* potatoes, не much."
       },
       {
        "a": [
         "There aren't lots of potatoes in the bag."
        ],
        "why": "Так по-английски тоже можно, но в задании нужно отрицание с much или many."
       }
      ],
      "other": "Начни с There aren't … и подумай: potatoes считаем штуками?"
     }
    },
    {
     "src": "There's a lot of cheese on the pizza.",
     "task": "Скажи, что этого *немного*: сделай отрицание с *much* или *many*.",
     "answers": [
      "There isn't much cheese on the pizza.",
      "There is not much cheese on the pizza.",
      "There's not much cheese on the pizza."
     ],
     "why": "is → *isn't*, a lot of → *much*: сыр штуками не посчитать.",
     "wrong": [
      {
       "a": [
        "There isn't many cheese on the pizza."
       ],
       "why": "Сыр штуками не посчитать — *much* cheese, не many."
      },
      {
       "a": [
        "There isn't a lot of cheese on the pizza."
       ],
       "why": "Так по-английски тоже можно, но в задании нужно отрицание с much или many."
      }
     ],
     "other": "Начни с There isn't … и подумай: сыр считаем штуками?",
     "retry": {
      "src": "There's lots of juice in the bottle.",
      "task": "Скажи, что этого *немного*: сделай отрицание с *much* или *many*.",
      "answers": [
       "There isn't much juice in the bottle.",
       "There is not much juice in the bottle.",
       "There's not much juice in the bottle."
      ],
      "why": "is → *isn't*, lots of → *much*: сок штуками не посчитать.",
      "wrong": [
       {
        "a": [
         "There isn't many juice in the bottle."
        ],
        "why": "Сок штуками не посчитать — *much* juice, не many."
       },
       {
        "a": [
         "There isn't lots of juice in the bottle."
        ],
        "why": "Так по-английски тоже можно, но в задании нужно отрицание с much или many."
       }
      ],
      "other": "Начни с There isn't … и подумай: сок считаем штуками?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "Считаем штуками — many, не считаем — much, в утверждении — a lot of / lots of.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "How many sandwiches do you want?",
       "ok": true,
       "why": "Здесь всё верно: бутерброды считаем — *How many*.",
       "brief": "sandwiches считаем — *many*."
      },
      {
       "s": "There isn't many butter left.",
       "ok": false,
       "why": "Масло штуками не посчитать: There isn't *much* butter left.",
       "brief": "butter — *much*."
      },
      {
       "s": "We've got lots of oranges.",
       "ok": true,
       "why": "Здесь всё верно: в утверждении «много» — *lots of*.",
       "brief": "Утверждение — *lots of*."
      },
      {
       "s": "How much apples are there in the bag?",
       "ok": false,
       "why": "Яблоки считаем штуками: *How many* apples are there in the bag?",
       "brief": "apples — *How many*."
      },
      {
       "s": "Are there many people in the café?",
       "ok": true,
       "why": "Здесь всё верно: people — это «люди», их считаем — *many*.",
       "brief": "people считаем — *many*."
      }
     ],
     "why": "Считаем штуками — many, не считаем — much, в утверждении — a lot of / lots of.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "How much milk do you need?",
        "ok": true,
        "why": "Здесь всё верно: молоко штуками не посчитать — *How much*.",
        "brief": "milk — *much*."
       },
       {
        "s": "There aren't much onions in the soup.",
        "ok": false,
        "why": "Лук здесь считаем штуками (onions): There aren't *many* onions in the soup.",
        "brief": "onions — *many*."
       },
       {
        "s": "There's a lot of rice in the bowl.",
        "ok": true,
        "why": "Здесь всё верно: в утверждении «много» — *a lot of*, оно подходит и к rice.",
        "brief": "Утверждение — *a lot of*."
       },
       {
        "s": "How many sugar do you want?",
        "ok": false,
        "why": "Сахар штуками не посчитать: *How much* sugar do you want?",
        "brief": "sugar — *How much*."
       },
       {
        "s": "There isn't much juice in my glass.",
        "ok": true,
        "why": "Здесь всё верно: отрицание + сок — *much*.",
        "brief": "juice — *much*."
       }
      ],
      "why": "Считаем штуками — many, не считаем — much, в утверждении — a lot of / lots of."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Сначала How many / How much и существительное, потом вопрос: are there…? do we…?",
   "items": [
    {
     "ru": "Сколько мальчиков в твоём классе?",
     "words": [
      "how",
      "many",
      "boys",
      "are",
      "there",
      "in",
      "your",
      "class"
     ],
     "extra": [
      "much"
     ],
     "extraWhy": {
      "much": "Мальчиков считаем — *How many*, а не much."
     },
     "answer": "How many boys are there in your class?",
     "why": "*How many* + существительное, потом вопрос: are there…?",
     "wrong": [
      {
       "a": "how many there are boys in your class",
       "why": "В вопросе are идёт перед there: How many boys *are there*…?"
      },
      {
       "a": "how many are there boys in your class",
       "why": "Существительное сразу после How many: How many *boys* are there…?"
      }
     ],
     "other": "Начни с How many boys …, потом are there.",
     "retry": {
      "ru": "Сколько сахара нам нужно?",
      "words": [
       "how",
       "much",
       "sugar",
       "do",
       "we",
       "need"
      ],
      "extra": [
       "many"
      ],
      "extraWhy": {
       "many": "Сахар штуками не посчитать — *How much*, а не many."
      },
      "answer": "How much sugar do we need?",
      "why": "*How much* + существительное, потом вопрос: do we need?",
      "wrong": [
       {
        "a": "how much do we need sugar",
        "why": "Существительное сразу после How much: How much *sugar* do we need?"
       }
      ],
      "other": "Начни с How much sugar …, потом do we need."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Найди слово «много / сколько» и проверь: существительное после него считается штуками?",
   "items": [
    {
     "s": "We haven't got many bread for the sandwiches.",
     "bad": 3,
     "fix": [
      "much"
     ],
     "opts": [
      "much",
      "lot",
      "lots"
     ],
     "wrong": [
      {
       "a": [
        "lot"
       ],
       "why": "Одного *lot* не бывает — только *a lot of*. А в отрицании с bread проще всего *much*."
      },
      {
       "a": [
        "lots"
       ],
       "why": "*lots* без of не ставится перед существительным. В отрицании с bread — *much*."
      }
     ],
     "why": "Хлеб штуками не посчитать — в отрицании *much* bread.",
     "pick": {
      "2": "*got* здесь на месте: We haven't got… Ошибка в слове перед bread."
     },
     "retry": {
      "s": "There isn't many cheese in the fridge.",
      "bad": 2,
      "fix": [
       "much"
      ],
      "opts": [
       "much",
       "lots",
       "lot"
      ],
      "wrong": [
       {
        "a": [
         "lot"
        ],
        "why": "Одного *lot* не бывает — только *a lot of*. А в отрицании с cheese проще всего *much*."
       },
       {
        "a": [
         "lots"
        ],
        "why": "*lots* без of не ставится перед существительным. В отрицании с cheese — *much*."
       }
      ],
      "why": "Сыр штуками не посчитать — в отрицании *much* cheese.",
      "pick": {
       "1": "*isn't* здесь на месте: There isn't… Ошибка в слове перед cheese."
      }
     }
    },
    {
     "s": "How much oranges have we got?",
     "bad": 1,
     "fix": [
      "many"
     ],
     "opts": [
      "many",
      "lot",
      "lots"
     ],
     "wrong": [
      {
       "a": [
        "lot",
        "lots"
       ],
       "why": "После *How* «сколько» — только *How many* или *How much*. Апельсины считаем штуками — *How many*."
      }
     ],
     "why": "Апельсины считаем штуками — *How many* oranges?",
     "pick": {
      "3": "*have* здесь на месте: How many oranges have we got? Ошибка в слове после How."
     },
     "retry": {
      "s": "How much tomatoes do we need?",
      "bad": 1,
      "fix": [
       "many"
      ],
      "opts": [
       "many",
       "lot",
       "lots"
      ],
      "wrong": [
       {
        "a": [
         "lot",
         "lots"
        ],
        "why": "После *How* «сколько» — только *How many* или *How much*. Помидоры считаем штуками — *How many*."
       }
      ],
      "why": "Помидоры считаем штуками — *How many* tomatoes?",
      "pick": {
       "3": "*do* здесь на месте: How many tomatoes do we need? Ошибка в слове после How."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "How many — то, что считаем штуками; How much — то, что не считаем.",
   "items": [
    {
     "q": "С каким словом *нельзя* спросить How many …?",
     "cards": [
      {
       "t": "eggs",
       "why": "Яйца считаем: How many eggs? — подходит."
      },
      {
       "t": "lemons",
       "why": "Лимоны считаем: How many lemons? — подходит."
      },
      {
       "t": "sugar",
       "ok": true,
       "why": "Сахар штуками не посчитать — How *much* sugar? Поэтому лишнее."
      },
      {
       "t": "sandwiches",
       "why": "Бутерброды считаем: How many sandwiches? — подходит."
      },
      {
       "t": "potatoes",
       "why": "Картофелины считаем: How many potatoes? — подходит."
      }
     ],
     "why": "eggs, lemons, sandwiches, potatoes считаем штуками, а sugar — нет.",
     "retry": {
      "q": "С каким словом *нельзя* спросить How much …?",
      "cards": [
       {
        "t": "milk",
        "why": "Молоко штуками не посчитать: How much milk? — подходит."
       },
       {
        "t": "flour",
        "why": "Муку штуками не посчитать: How much flour? — подходит."
       },
       {
        "t": "carrots",
        "ok": true,
        "why": "Морковки считаем штуками — How *many* carrots? Поэтому лишнее."
       },
       {
        "t": "juice",
        "why": "Сок штуками не посчитать: How much juice? — подходит."
       },
       {
        "t": "butter",
        "why": "Масло штуками не посчитать: How much butter? — подходит."
       }
      ],
      "why": "milk, flour, juice, butter штуками не посчитать, а carrots — можно."
     }
    }
   ]
  }
 ]
};
