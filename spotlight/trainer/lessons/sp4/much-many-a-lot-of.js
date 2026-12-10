/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-much-many-a-lot-of",
 "grade": 4,
 "group": "7-9",
 "module": "Module 3 · Tasty treats",
 "topic": "much/many/a lot of",
 "title": "Much, many, a lot of",
 "memo": {
  "rule": "Всё это — «*много*». Какое слово взять, смотри по двум вещам: можно ли *посчитать* и какое предложение — {g:да}, {r:нет} или *вопрос*.",
  "table": {
   "head": [
    "",
    "egg{o:s}, apple{o:s}\nможно посчитать",
    "milk, cheese\nштуками не посчитать"
   ],
   "rows": [
    [
     "{g:Да +}",
     "There are {g:a lot of} egg{o:s}.\nЯиц много.",
     "There's {g:a lot of} milk.\nМолока много."
    ],
    [
     "{r:Нет −}",
     "There aren't {o:many} egg{o:s}.\nЯиц немного.",
     "There isn't {b:much} milk.\nМолока немного."
    ],
    [
     "*Вопрос ?*",
     "Are there {o:many} egg{o:s}?\nЯиц много?",
     "Is there {b:much} milk?\nМолока много?"
    ],
    [
     "*Сколько?*",
     "{o:How many} egg{o:s}?\nСколько яиц?",
     "{b:How much} milk?\nСколько молока?"
    ],
    [
     "*Ответ*",
     "A lot. / Not {o:many}.\nМного. / Немного.",
     "A lot. / Not {b:much}.\nМного. / Немного."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "There isn't many cheese.",
    "good": "There isn't much cheese.",
    "why": "Сыр штуками не посчитать — *much*."
   },
   {
    "bad": "Are there much apples?",
    "good": "Are there many apples?",
    "why": "Яблоки можно посчитать — *many*."
   },
   {
    "bad": "How much juice? — A lot of.",
    "good": "How much juice? — A lot.",
    "why": "В конце, без слова — просто *A lot*."
   }
  ],
  "remember": "{g:a lot of} = {g:lots of}. Подходит и к eggs, и к milk. *of* ставим, только если дальше есть слово: a lot *of* cheese. Без слова — *A lot!* / *Lots!*",
  "examples": [
   {
    "en": "There are a lot of apples in the bag.",
    "ru": "В сумке много яблок."
   },
   {
    "en": "There isn't much butter in the fridge.",
    "ru": "В холодильнике немного масла."
   },
   {
    "en": "Are there many eggs? — No, not many.",
    "ru": "Яиц много? — Нет, немного."
   },
   {
    "en": "How much milk have we got? — A lot!",
    "ru": "Сколько у нас молока? — Много!"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Much или many?",
   "say": "Можно ли посчитать штуками? Разложи еду по столбикам.",
   "hint": "Можно сказать «одно, два, три…» — *many*. Нельзя посчитать штуками (как молоко) — *much*.",
   "items": [
    {
     "cols": [
      "*many* — можно посчитать",
      "*much* — не посчитать штуками"
     ],
     "why": "Считаем штуками (one egg, two eggs) — *many*. Не считаем штуками (молоко, сыр) — *much*.",
     "cards": [
      {
       "t": "apples",
       "c": 0,
       "why": "Яблоки считаем: one apple, two apples — *many* apples."
      },
      {
       "t": "eggs",
       "c": 0,
       "why": "Яйца считаем: one egg, two eggs — *many* eggs."
      },
      {
       "t": "tomatoes",
       "c": 0,
       "why": "Помидоры считаем: one tomato, two tomatoes — *many* tomatoes."
      },
      {
       "t": "biscuits",
       "c": 0,
       "why": "Печенье считаем штуками: one biscuit, two biscuits — *many* biscuits."
      },
      {
       "t": "milk",
       "c": 1,
       "why": "Молоко штуками не посчитать — *much* milk."
      },
      {
       "t": "cheese",
       "c": 1,
       "why": "Сыр штуками не считаем — *much* cheese."
      },
      {
       "t": "sugar",
       "c": 1,
       "why": "Сахар штуками не посчитать — *much* sugar."
      },
      {
       "t": "juice",
       "c": 1,
       "why": "Сок штуками не посчитать — *much* juice."
      }
     ],
     "retry": {
      "cols": [
       "*many* — можно посчитать",
       "*much* — не посчитать штуками"
      ],
      "why": "Считаем штуками (one egg, two eggs) — *many*. Не считаем штуками (молоко, сыр) — *much*.",
      "cards": [
       {
        "t": "bananas",
        "c": 0,
        "why": "Бананы считаем: one banana, two bananas — *many* bananas."
       },
       {
        "t": "oranges",
        "c": 0,
        "why": "Апельсины считаем: one orange, two oranges — *many* oranges."
       },
       {
        "t": "carrots",
        "c": 0,
        "why": "Морковки считаем: one carrot, two carrots — *many* carrots."
       },
       {
        "t": "sandwiches",
        "c": 0,
        "why": "Бутерброды считаем: one sandwich, two sandwiches — *many* sandwiches."
       },
       {
        "t": "butter",
        "c": 1,
        "why": "Масло штуками не посчитать — *much* butter."
       },
       {
        "t": "bread",
        "c": 1,
        "why": "Хлеб по-английски штуками не считают (не говорят two breads) — *much* bread."
       },
       {
        "t": "water",
        "c": 1,
        "why": "Воду штуками не посчитать — *much* water."
       },
       {
        "t": "jam",
        "c": 1,
        "why": "Варенье штуками не посчитать — *much* jam."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поговорим на кухне",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "«Да, много» — *a lot of*. Вопрос и отрицание: *much* — не посчитать штуками, *many* — можно посчитать.",
   "items": [
    {
     "names": [
      "Lulu",
      "Mum"
     ],
     "scene": "Лулу и мама хотят испечь торт. Что есть в холодильнике?",
     "lines": [
      {
       "who": 0,
       "t": "Mum, let's make a cake!"
      },
      {
       "who": 1,
       "t": "Good idea! Is there ___ milk?",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "Это вопрос, а молоко не посчитать штуками — *much*."
        },
        {
         "t": "many",
         "why": "*many* — для того, что можно посчитать (eggs, apples). Молоко не посчитать штуками — *much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, there's ___ milk!",
       "opts": [
        {
         "t": "a lot of",
         "ok": true,
         "why": "Это утверждение («да, есть»), поэтому *a lot of*: there's a lot of milk."
        },
        {
         "t": "much",
         "why": "*much* ставим в вопросах и отрицаниях. В утверждении — *a lot of*."
        },
        {
         "t": "a lot",
         "why": "Перед словом milk нужно *of*: a lot *of* milk. Просто a lot — только в коротком ответе."
        }
       ]
      },
      {
       "who": 1,
       "t": "Are there ___ eggs?",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Это вопрос, а яйца можно посчитать (one egg, two eggs) — *many*."
        },
        {
         "t": "much",
         "why": "*much* — для того, что не посчитать штуками. Яйца считаем — *many*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, there aren't ___ eggs. Only two.",
       "opts": [
        {
         "t": "many",
         "ok": true,
         "why": "Отрицание, а яйца можно посчитать — *many*: there aren't many eggs."
        },
        {
         "t": "much",
         "why": "Яйца можно посчитать, поэтому *many*, а не much."
        },
        {
         "t": "a lot",
         "why": "Перед словом eggs без *of* нельзя. А в отрицании мы учим *many*: there aren't many eggs."
        }
       ]
      },
      {
       "who": 1,
       "t": "And how ___ sugar have we got?",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "Сахар не посчитать штуками: *How much* sugar?"
        },
        {
         "t": "many",
         "why": "*How many* — про то, что можно посчитать. Сахар не посчитать штуками — *How much*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Not ___. Let's go to the shop!",
       "opts": [
        {
         "t": "much",
         "ok": true,
         "why": "Мама спросила *How much* sugar — отвечаем *Not much*."
        },
        {
         "t": "many",
         "why": "*Not many* — ответ на How many. Про сахар спросили How much — значит *Not much*."
        }
       ]
      }
     ],
     "why": "«Да, много» — *a lot of*. В вопросах и отрицаниях — *much* (не посчитать штуками) или *many* (можно посчитать).",
     "retry": {
      "names": [
       "Larry",
       "Lulu"
      ],
      "scene": "Ларри и Лулу собирают корзинку для пикника.",
      "lines": [
       {
        "who": 0,
        "t": "Let's have a picnic, Lulu!"
       },
       {
        "who": 1,
        "t": "OK! Are there ___ sandwiches?",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Это вопрос, а бутерброды можно посчитать — *many*."
         },
         {
          "t": "much",
          "why": "*much* — для того, что не посчитать штуками. Бутерброды считаем — *many*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, there are ___ sandwiches!",
        "opts": [
         {
          "t": "lots of",
          "ok": true,
          "why": "Это утверждение («да, есть»), поэтому *lots of* (то же, что a lot of)."
         },
         {
          "t": "much",
          "why": "*much* ставим в вопросах и отрицаниях, и только с тем, что не посчитать штуками. Здесь — *lots of*."
         },
         {
          "t": "lots",
          "why": "Перед словом sandwiches нужно *of*: lots *of* sandwiches."
         }
        ]
       },
       {
        "who": 1,
        "t": "Is there ___ juice?",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "Это вопрос, а сок не посчитать штуками — *much*."
         },
         {
          "t": "many",
          "why": "*many* — для того, что можно посчитать. Сок не посчитать штуками — *much*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, there isn't ___ juice. Only one bottle.",
        "opts": [
         {
          "t": "much",
          "ok": true,
          "why": "Отрицание, а сок не посчитать штуками — *much*: there isn't much juice."
         },
         {
          "t": "many",
          "why": "Сок не посчитать штуками, поэтому *much*, а не many."
         }
        ]
       },
       {
        "who": 1,
        "t": "How ___ apples have we got?",
        "opts": [
         {
          "t": "many",
          "ok": true,
          "why": "Яблоки можно посчитать: *How many* apples?"
         },
         {
          "t": "much",
          "why": "*How much* — про то, что не посчитать штуками. Яблоки считаем — *How many*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___! Ten apples!",
        "opts": [
         {
          "t": "A lot",
          "ok": true,
          "why": "Короткий ответ «Много!» — *A lot!* Без of: после него нет слова."
         },
         {
          "t": "A lot of",
          "why": "*of* ставим, только если дальше идёт слово: a lot of apples. Здесь слова нет — просто *A lot!*"
         },
         {
          "t": "Much",
          "why": "Про яблоки спросили How many — much к ним не подходит. «Много!» — *A lot!*"
         }
        ]
       }
      ],
      "why": "«Да, много» — *lots of* / *a lot of*. В вопросах и отрицаниях — *much* или *many*. Короткий ответ «Много!» — *A lot!*"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее.",
   "hint": "Можно посчитать — *many*, не посчитать штуками — *much*. В вопросе *is, are, have* стоят перед there, we.",
   "items": [
    {
     "ru": "Сколько яиц в холодильнике?",
     "words": [
      "How",
      "many",
      "eggs",
      "are",
      "there",
      "in",
      "the",
      "fridge"
     ],
     "extra": [
      "much"
     ],
     "answer": "How many eggs are there in the fridge?",
     "why": "Яйца считаем — *How many*. Дальше вопрос: *are there* …?",
     "wrong": [
      {
       "a": "How many eggs there are in the fridge",
       "why": "В вопросе *are* стоит перед there: How many eggs *are there* …?"
      }
     ],
     "extraWhy": {
      "much": "Яйца можно посчитать, поэтому *many*, а не much."
     },
     "retry": {
      "ru": "Сколько бананов в сумке?",
      "words": [
       "How",
       "many",
       "bananas",
       "are",
       "there",
       "in",
       "the",
       "bag"
      ],
      "extra": [
       "much"
      ],
      "answer": "How many bananas are there in the bag?",
      "why": "Бананы считаем — *How many*. Дальше вопрос: *are there* …?",
      "wrong": [
       {
        "a": "How many bananas there are in the bag",
        "why": "В вопросе *are* стоит перед there: How many bananas *are there* …?"
       }
      ],
      "extraWhy": {
       "much": "Бананы можно посчитать, поэтому *many*, а не much."
      }
     }
    },
    {
     "ru": "Сколько у нас молока?",
     "words": [
      "How",
      "much",
      "milk",
      "have",
      "we",
      "got"
     ],
     "extra": [
      "many"
     ],
     "answer": "How much milk have we got?",
     "why": "Молоко не посчитать штуками — *How much*. Дальше вопрос: *have we got*?",
     "wrong": [
      {
       "a": "How much milk we have got",
       "why": "В вопросе *have* стоит перед we: How much milk *have we* got?"
      }
     ],
     "extraWhy": {
      "many": "Молоко не посчитать штуками, поэтому *much*, а не many."
     },
     "retry": {
      "ru": "Сколько у нас сыра?",
      "words": [
       "How",
       "much",
       "cheese",
       "have",
       "we",
       "got"
      ],
      "extra": [
       "many"
      ],
      "answer": "How much cheese have we got?",
      "why": "Сыр не посчитать штуками — *How much*. Дальше вопрос: *have we got*?",
      "wrong": [
       {
        "a": "How much cheese we have got",
        "why": "В вопросе *have* стоит перед we: How much cheese *have we* got?"
       }
      ],
      "extraWhy": {
       "many": "Сыр не посчитать штуками, поэтому *much*, а не many."
      }
     }
    },
    {
     "ru": "В чае много сахара?",
     "words": [
      "Is",
      "there",
      "much",
      "sugar",
      "in",
      "the",
      "tea"
     ],
     "extra": [
      "many"
     ],
     "answer": "Is there much sugar in the tea?",
     "why": "Вопрос начинается с *Is there*, а с сахаром — *much*.",
     "wrong": [
      {
       "a": "There is much sugar in the tea",
       "why": "Так получилось не вопрос. В вопросе *is* стоит первым: *Is there* …?"
      }
     ],
     "extraWhy": {
      "many": "Сахар не посчитать штуками, поэтому *much*, а не many."
     },
     "retry": {
      "ru": "В корзинке много яблок?",
      "words": [
       "Are",
       "there",
       "many",
       "apples",
       "in",
       "the",
       "basket"
      ],
      "extra": [
       "much"
      ],
      "answer": "Are there many apples in the basket?",
      "why": "Вопрос начинается с *Are there*, а с яблоками — *many*.",
      "wrong": [
       {
        "a": "There are many apples in the basket",
        "why": "Так получилось не вопрос. В вопросе *are* стоит первым: *Are there* …?"
       }
      ],
      "extraWhy": {
       "much": "Яблоки можно посчитать, поэтому *many*, а не much."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "Проверь каждое much и many: можно ли посчитать то, что стоит после него?",
   "items": [
    {
     "task": "Нажми на все *much* и *many*, которые стоят неправильно.",
     "text": "Chuckles is hungry. There isn't many cheese in the fridge. There aren't many bananas and there isn't much bread. Are there much apples?",
     "ok": [
      5,
      21
     ],
     "notes": {
      "5": "Сыр не посчитать штуками — нужно *much*: there isn't much cheese.",
      "12": "Бананы можно посчитать — *many* стоит правильно.",
      "17": "Хлеб не посчитать штуками — *much* стоит правильно.",
      "21": "Яблоки можно посчитать — нужно *many*: Are there many apples?"
     },
     "why": "*much* — с тем, что не посчитать штуками (cheese, bread). *many* — с тем, что можно посчитать (bananas, apples).",
     "retry": {
      "task": "Нажми на все *much* и *many*, которые стоят неправильно.",
      "text": "Larry and Lulu are at the shop. Is there many juice? There isn't much butter and there aren't many eggs. There aren't much oranges.",
      "ok": [
       9,
       22
      ],
      "notes": {
       "9": "Сок не посчитать штуками — нужно *much*: Is there much juice?",
       "13": "Масло не посчитать штуками — *much* стоит правильно.",
       "18": "Яйца можно посчитать — *many* стоит правильно.",
       "22": "Апельсины можно посчитать — нужно *many*: there aren't many oranges."
      },
      "why": "*much* — с тем, что не посчитать штуками (juice, butter). *many* — с тем, что можно посчитать (eggs, oranges)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой ответ не подходит?",
   "say": "Три ответа подходят к вопросу, один — нет.",
   "hint": "На *How many* — Not many, на *How much* — Not much. *A lot.* и *Lots.* подходят всегда. *of* — только перед словом.",
   "items": [
    {
     "q": "How many bananas are there?",
     "cards": [
      {
       "t": "A lot.",
       "why": "*A lot.* — «Много». Подходит к любому вопросу «сколько?»."
      },
      {
       "t": "Lots.",
       "why": "*Lots.* — тоже «Много», как A lot."
      },
      {
       "t": "Not many.",
       "why": "Бананы считаем, спросили *How many* — значит *Not many*."
      },
      {
       "t": "Not much.",
       "ok": true,
       "why": "*Not much* — ответ на How much. Бананы можно посчитать, спросили How many — нужно *Not many*."
      }
     ],
     "why": "Короткие ответы: *A lot.* / *Lots.* — «много» (без of). *Not many.* — на How many, *Not much.* — на How much.",
     "retry": {
      "q": "How many eggs have we got?",
      "cards": [
       {
        "t": "A lot.",
        "why": "*A lot.* — «Много». Подходит к любому вопросу «сколько?»."
       },
       {
        "t": "Lots.",
        "why": "*Lots.* — тоже «Много», как A lot."
       },
       {
        "t": "Not many.",
        "why": "Яйца считаем, спросили *How many* — значит *Not many*."
       },
       {
        "t": "Not much.",
        "ok": true,
        "why": "*Not much* — ответ на How much. Яйца можно посчитать, спросили How many — нужно *Not many*."
       }
      ],
      "why": "Короткие ответы: *A lot.* / *Lots.* — «много» (без of). *Not many.* — на How many, *Not much.* — на How much."
     }
    },
    {
     "q": "How much milk is there?",
     "cards": [
      {
       "t": "A lot.",
       "why": "*A lot.* — «Много». Без of — после него нет слова."
      },
      {
       "t": "Lots.",
       "why": "*Lots.* — тоже «Много», без of."
      },
      {
       "t": "Not much.",
       "why": "Молоко не посчитать штуками, спросили *How much* — значит *Not much*."
      },
      {
       "t": "A lot of.",
       "ok": true,
       "why": "*of* ставим, только если дальше идёт слово: a lot of milk. В коротком ответе — просто *A lot.*"
      }
     ],
     "why": "Короткие ответы: *A lot.* / *Lots.* — «много» (без of). *Not many.* — на How many, *Not much.* — на How much.",
     "retry": {
      "q": "How much cheese is there?",
      "cards": [
       {
        "t": "A lot.",
        "why": "*A lot.* — «Много». Без of — после него нет слова."
       },
       {
        "t": "Lots.",
        "why": "*Lots.* — тоже «Много», без of."
       },
       {
        "t": "Not much.",
        "why": "Сыр не посчитать штуками, спросили *How much* — значит *Not much*."
       },
       {
        "t": "Lots of.",
        "ok": true,
        "why": "*of* ставим, только если дальше идёт слово: lots of cheese. В коротком ответе — просто *Lots.*"
       }
      ],
      "why": "Короткие ответы: *A lot.* / *Lots.* — «много» (без of). *Not many.* — на How many, *Not much.* — на How much."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "«+» — *a lot of*. «−» и «?» — *much* или *many*. В коротком ответе of не ставим.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "There are a lot of bananas in the bag.",
       "ok": true,
       "why": "Это утверждение, а в утверждении как раз *a lot of*: there are a lot of bananas.",
       "brief": "В утверждении — *a lot of*."
      },
      {
       "s": "There aren't much tomatoes.",
       "ok": false,
       "why": "Помидоры можно посчитать — нужно *many*: There aren't many tomatoes.",
       "brief": "Помидоры считаем — нужно *many*."
      },
      {
       "s": "There is a lot of cheese in the fridge.",
       "ok": true,
       "why": "*a lot of* бывает и с тем, что не посчитать штуками: a lot of cheese. Это утверждение — всё верно.",
       "brief": "*a lot of* — и с cheese, и с apples."
      },
      {
       "s": "How much juice is there? — A lot of.",
       "ok": false,
       "why": "После of должно идти слово. В коротком ответе — просто *A lot.*",
       "brief": "Без слова — просто *A lot.*"
      },
      {
       "s": "Is there many butter?",
       "ok": false,
       "why": "Масло не посчитать штуками — нужно *much*: Is there much butter?",
       "brief": "С butter — *much*."
      },
      {
       "s": "Larry has got lots of friends.",
       "ok": true,
       "why": "*lots of* = a lot of, в утверждении — верно.",
       "brief": "*lots of* = a lot of."
      }
     ],
     "why": "«+» — *a lot of* / *lots of*. «−» и «?» — *much* или *many*. Короткий ответ — *A lot.* без of.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "There are lots of apples in the basket.",
        "ok": true,
        "why": "Это утверждение, а *lots of* = a lot of — всё верно.",
        "brief": "В утверждении — *lots of*."
       },
       {
        "s": "We haven't got many sugar.",
        "ok": false,
        "why": "Сахар не посчитать штуками — нужно *much*: We haven't got much sugar.",
        "brief": "С sugar — *much*."
       },
       {
        "s": "There's a lot of juice in the glass.",
        "ok": true,
        "why": "*a lot of* бывает и с тем, что не посчитать штуками: a lot of juice. Это утверждение — всё верно.",
        "brief": "*a lot of* — и с juice, и с apples."
       },
       {
        "s": "How many eggs are there? — Not much.",
        "ok": false,
        "why": "Спросили *How many* (яйца считаем) — отвечаем *Not many.*",
        "brief": "На How many — *Not many.*"
       },
       {
        "s": "Are there much biscuits?",
        "ok": false,
        "why": "Печенье можно посчитать — нужно *many*: Are there many biscuits?",
        "brief": "С biscuits — *many*."
       },
       {
        "s": "Lulu has got a lot of sweets.",
        "ok": true,
        "why": "Это утверждение — *a lot of* здесь как раз нужно.",
        "brief": "В утверждении — *a lot of*."
       }
      ],
      "why": "«+» — *a lot of* / *lots of*. «−» и «?» — *much* или *many*. На How many — Not many, на How much — Not much."
     }
    }
   ]
  }
 ]
};
