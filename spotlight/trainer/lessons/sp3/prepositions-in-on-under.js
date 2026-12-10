/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-prepositions-in-on-under",
 "grade": 3,
 "group": "7-9",
 "module": "Module 6 · Home, sweet home!",
 "topic": "Prepositions of place",
 "title": "in, on, under — где?",
 "video": "7+/Homes, rooms+prepositions of place.mp4",
 "memo": {
  "rule": "*Где* предмет? Маленькое слово ставим *перед* местом: {b:on} the bed — на кровати.",
  "table": {
   "head": [
    "Слово",
    "По-русски",
    "Пример"
   ],
   "rows": [
    [
     "{b:in}",
     "*в*, внутри",
     "{b:in} the wardrobe\nв шкафу"
    ],
    [
     "{b:on}",
     "*на*, сверху",
     "{b:on} the sofa\nна диване"
    ],
    [
     "{b:under}",
     "*под*, снизу",
     "{b:under} the table\nпод столом"
    ]
   ]
  },
  "tables": [
   {
    "title": "Комната и сад — всегда {b:in}",
    "head": [
     "По-русски",
     "По-английски"
    ],
    "rows": [
     [
      "{p:на} кухне",
      "{b:in} the kitchen"
     ],
     [
      "в гостиной",
      "{b:in} the living room"
     ],
     [
      "в спальне",
      "{b:in} the bedroom"
     ],
     [
      "в саду",
      "{b:in} the garden"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Mum is on the kitchen.",
    "good": "Mum is in the kitchen.",
    "why": "Кухня — комната, мама внутри: *in*."
   },
   {
    "bad": "The book is in the table.",
    "good": "The book is on the table.",
    "why": "Внутрь стола не залезешь — книга сверху: *on*."
   }
  ],
  "remember": "{b:in} — в, {b:on} — на, {b:under} — под. А комната — всегда {b:in}, даже «{p:на} кухне».",
  "note": "Комната — как большая коробка: мы в ней *внутри*.",
  "examples": [
   {
    "en": "My clothes are in the wardrobe.",
    "ru": "Моя одежда в шкафу."
   },
   {
    "en": "The cat is on the sofa.",
    "ru": "Кошка на диване."
   },
   {
    "en": "The ball is under the table.",
    "ru": "Мяч под столом."
   },
   {
    "en": "Mum is in the kitchen.",
    "ru": "Мама на кухне."
   },
   {
    "en": "Where's Chuckles? — He's under the bed.",
    "ru": "Где Чаклз? — Он под кроватью."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "in, on или under?",
   "say": "Как это сказать по-английски? Разложи карточки по столбикам.",
   "hint": "Внутри — *in*, сверху — *on*, снизу — *under*. Комната — всегда *in*.",
   "items": [
    {
     "cols": [
      "*in*",
      "*on*",
      "*under*"
     ],
     "why": "«в» — *in*, «на» — *on*, «под» — *under*.",
     "cards": [
      {
       "t": "в шкафу",
       "c": 0,
       "why": "«в шкафу» — внутри: *in* the wardrobe."
      },
      {
       "t": "на кровати",
       "c": 1,
       "why": "«на кровати» — сверху: *on* the bed."
      },
      {
       "t": "под столом",
       "c": 2,
       "why": "«под столом» — снизу: *under* the table."
      },
      {
       "t": "в коробке",
       "c": 0,
       "why": "«в коробке» — внутри: *in* the box."
      },
      {
       "t": "на диване",
       "c": 1,
       "why": "«на диване» — сверху: *on* the sofa."
      },
      {
       "t": "под стулом",
       "c": 2,
       "why": "«под стулом» — снизу: *under* the chair."
      }
     ],
     "retry": {
      "cols": [
       "*in*",
       "*on*",
       "*under*"
      ],
      "why": "«в» — *in*, «на» — *on*, «под» — *under*. А «на кухне» — тоже *in*: кухня — комната.",
      "cards": [
       {
        "t": "в холодильнике",
        "c": 0,
        "why": "«в холодильнике» — внутри: *in* the fridge."
       },
       {
        "t": "на кухне",
        "c": 0,
        "why": "Кухня — комната, мы в ней внутри: *in* the kitchen, хоть по-русски и «на»."
       },
       {
        "t": "на стуле",
        "c": 1,
        "why": "«на стуле» — сверху: *on* the chair."
       },
       {
        "t": "на столе",
        "c": 1,
        "why": "«на столе» — сверху: *on* the table."
       },
       {
        "t": "под диваном",
        "c": 2,
        "why": "«под диваном» — снизу: *under* the sofa."
       },
       {
        "t": "под кроватью",
        "c": 2,
        "why": "«под кроватью» — снизу: *under* the bed."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где мои игрушки?",
   "say": "Прочитай подсказки в репликах и выбери слово.",
   "hint": "Открываем что-то — значит, предмет *внутри*. Смотрим наверх — он *сверху*. Его нет на чём-то — может, он *снизу*?",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри ищет свои игрушки и Чаклза. Лулу помогает.",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, where's my ball?"
      },
      {
       "who": 1,
       "t": "Open the toy box. Your ball is ___ the box.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "Коробку надо *открыть* — значит, мяч внутри: *in* the box."
        },
        {
         "t": "under",
         "why": "*under* — под. Чтобы найти мяч под коробкой, её не открывают. Открываем — мяч внутри: *in* the box."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, it is! And where's my teddy bear?"
      },
      {
       "who": 1,
       "t": "Look up! It's ___ the wardrobe.",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "Смотрим *наверх* — мишка сверху на шкафу: *on* the wardrobe."
        },
        {
         "t": "in",
         "why": "*in* — внутри. Тогда надо было бы открыть шкаф. А Лулу говорит «посмотри наверх» — мишка сверху: *on*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Where's Chuckles? He isn't on the bed."
      },
      {
       "who": 1,
       "t": "Ha-ha! He's ___ the bed!",
       "opts": [
        {
         "t": "under",
         "ok": true,
         "why": "На кровати Чаклза нет — он спрятался снизу: *under* the bed."
        },
        {
         "t": "on",
         "why": "Ларри уже сказал: *isn't on the bed* — на кровати его нет. Он под кроватью: *under*."
        }
       ]
      }
     ],
     "why": "Внутри — *in*, сверху — *on*, снизу — *under*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн ищет вещи в доме. Лулу помогает.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, where's my book?"
       },
       {
        "who": 1,
        "t": "Open your bag. Your book is ___ the bag.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Сумку надо *открыть* — значит, книга внутри: *in* the bag."
         },
         {
          "t": "under",
          "why": "*under* — под. Чтобы найти книгу под сумкой, сумку не открывают. Открываем — книга внутри: *in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh yes! And where's the cat?"
       },
       {
        "who": 1,
        "t": "Look up! She's ___ the fridge.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Смотрим *наверх* — кошка сверху на холодильнике: *on* the fridge."
         },
         {
          "t": "in",
          "why": "*in* — внутри. В холодильник кошка не залезет, да и смотреть пришлось бы внутрь, а не наверх. Она сверху: *on*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Where's my hat? It isn't on the chair."
       },
       {
        "who": 1,
        "t": "Look! It's ___ the chair.",
        "opts": [
         {
          "t": "under",
          "ok": true,
          "why": "На стуле шляпы нет — она упала вниз: *under* the chair."
         },
         {
          "t": "on",
          "why": "Нэнни Шайн уже сказала: *isn't on the chair* — на стуле шляпы нет. Она под стулом: *under*."
         }
        ]
       }
      ],
      "why": "Внутри — *in*, сверху — *on*, снизу — *under*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Вспомни: комната — всегда *in*, даже если по-русски «на».",
   "items": [
    {
     "q": "Где по-английски НЕ будет *in*?",
     "cards": [
      {
       "t": "в коробке",
       "why": "«в коробке» — внутри: *in* the box."
      },
      {
       "t": "в шкафу",
       "why": "«в шкафу» — внутри: *in* the wardrobe."
      },
      {
       "t": "на кухне",
       "why": "Кухня — комната, а в комнате всегда *in*: in the kitchen."
      },
      {
       "t": "под столом",
       "ok": true,
       "why": "«под» — это *under*: under the table. Здесь *in* не нужно."
      }
     ],
     "why": "«в коробке», «в шкафу» и даже «на кухне» — это *in*. А «под столом» — *under* the table.",
     "retry": {
      "q": "Где по-английски НЕ будет *on*?",
      "cards": [
       {
        "t": "на столе",
        "why": "«на столе» — сверху: *on* the table."
       },
       {
        "t": "на стуле",
        "why": "«на стуле» — сверху: *on* the chair."
       },
       {
        "t": "на шкафу",
        "why": "«на шкафу» — сверху: *on* the wardrobe."
       },
       {
        "t": "на кухне",
        "ok": true,
        "why": "Кухня — комната, мы в ней внутри. Поэтому *in* the kitchen, хоть по-русски и «на»."
       }
      ],
      "why": "На столе, на стуле, на шкафу — *on*. А «на кухне» — *in* the kitchen: кухня — комната."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли переведено?",
   "say": "Прочитай по-русски и по-английски. Совпадает?",
   "hint": "в — *in*, на — *on*, под — *under*. Комната — *in*.",
   "items": [
    {
     "q": "Правильно ли сказано по-английски?",
     "rows": [
      {
       "s": "Мяч под кроватью. — The ball is under the bed.",
       "ok": true,
       "why": "«под» — *under*. Всё верно: under the bed.",
       "brief": "Под — *under*."
      },
      {
       "s": "Мишка на диване. — The teddy bear is in the sofa.",
       "ok": false,
       "why": "«на диване» — сверху, нужно *on*: The teddy bear is on the sofa.",
       "brief": "Ошибка: на — *on*."
      },
      {
       "s": "Мама на кухне. — Mum is in the kitchen.",
       "ok": true,
       "why": "Кухня — комната, в комнате всегда *in*. Так что in the kitchen — верно.",
       "brief": "Комната — *in*."
      },
      {
       "s": "Книга в сумке. — The book is on the bag.",
       "ok": false,
       "why": "«в сумке» — внутри, нужно *in*: The book is in the bag.",
       "brief": "Ошибка: в — *in*."
      },
      {
       "s": "Кошка под столом. — The cat is under the table.",
       "ok": true,
       "why": "«под» — *under*. Всё верно: under the table.",
       "brief": "Под — *under*."
      }
     ],
     "why": "в — *in*, на — *on*, под — *under*. Комната (кухня, спальня) — всегда *in*.",
     "retry": {
      "q": "Правильно ли сказано по-английски?",
      "rows": [
       {
        "s": "Кукла на стуле. — The doll is on the chair.",
        "ok": true,
        "why": "«на» — *on*. Всё верно: on the chair.",
        "brief": "На — *on*."
       },
       {
        "s": "Собака под диваном. — The dog is on the sofa.",
        "ok": false,
        "why": "«под диваном» — снизу, нужно *under*: The dog is under the sofa.",
        "brief": "Ошибка: под — *under*."
       },
       {
        "s": "Папа в саду. — Dad is in the garden.",
        "ok": true,
        "why": "Сад — как комната, мы в нём: *in* the garden. Верно.",
        "brief": "В саду — *in*."
       },
       {
        "s": "Чаклз в ванне. — Chuckles is under the bath.",
        "ok": false,
        "why": "«в ванне» — внутри, нужно *in*: Chuckles is in the bath.",
        "brief": "Ошибка: в — *in*."
       },
       {
        "s": "Лампа на столе. — The lamp is on the table.",
        "ok": true,
        "why": "«на» — *on*. Всё верно: on the table.",
        "brief": "На — *on*."
       }
      ],
      "why": "в — *in*, на — *on*, под — *under*. Сад и комната — *in*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто или что, потом *is*, потом маленькое слово-место (*in*, *on*, *under*) и сам предмет.",
   "items": [
    {
     "ru": "Мишка в шкафу.",
     "words": [
      "the",
      "teddy bear",
      "is",
      "in",
      "the",
      "wardrobe"
     ],
     "extra": [
      "on"
     ],
     "answer": "The teddy bear is in the wardrobe.",
     "why": "«в шкафу» — внутри: *in* the wardrobe.",
     "extraWhy": {
      "on": "*on* — на, сверху. А мишка *в* шкафу, внутри: in the wardrobe."
     },
     "wrong": [
      {
       "a": "is the teddy bear in the wardrobe",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: The teddy bear *is* in the wardrobe."
      }
     ],
     "retry": {
      "ru": "Кошка на диване.",
      "words": [
       "the",
       "cat",
       "is",
       "on",
       "the",
       "sofa"
      ],
      "extra": [
       "under"
      ],
      "answer": "The cat is on the sofa.",
      "why": "«на диване» — сверху: *on* the sofa.",
      "extraWhy": {
       "under": "*under* — под. А кошка *на* диване: on the sofa."
      },
      "wrong": [
       {
        "a": "is the cat on the sofa",
        "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: The cat *is* on the sofa."
       }
      ]
     }
    },
    {
     "ru": "Чаклз под кроватью.",
     "words": [
      "Chuckles",
      "is",
      "under",
      "the",
      "bed"
     ],
     "extra": [
      "on"
     ],
     "answer": "Chuckles is under the bed.",
     "why": "«под кроватью» — снизу: *under* the bed.",
     "extraWhy": {
      "on": "*on* — на кровати. А Чаклз *под* кроватью: under the bed."
     },
     "retry": {
      "ru": "Мама на кухне.",
      "words": [
       "Mum",
       "is",
       "in",
       "the",
       "kitchen"
      ],
      "extra": [
       "on"
      ],
      "answer": "Mum is in the kitchen.",
      "why": "Кухня — комната, мама внутри: *in* the kitchen.",
      "extraWhy": {
       "on": "По-русски «на кухне», но кухня — комната, а в комнате всегда *in*: in the kitchen."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "say": "Ларри рассказывает про свой дом.",
   "hint": "Посмотри на каждое *in* / *on* / *under*: предмет внутри, сверху или снизу? И помни про комнаты.",
   "items": [
    {
     "task": "Нажми на все *in*, *on*, *under*, которые стоят неправильно.",
     "text": "Look at our house! Mum is on the kitchen. My teddy bear is on the bed. The cat is under the table. My books are in the table.",
     "ok": [
      6,
      25
     ],
     "notes": {
      "6": "Кухня — комната, нужно *in*: Mum is in the kitchen.",
      "13": "Мишка сверху на кровати — *on* стоит правильно.",
      "19": "Кошка снизу, под столом — *under* стоит правильно.",
      "25": "Внутрь стола книги не положишь, они сверху — нужно *on*: My books are on the table."
     },
     "why": "Комната — *in* (in the kitchen). Сверху — *on* (on the bed, on the table). Снизу — *under* (under the table).",
     "retry": {
      "task": "Нажми на все *in*, *on*, *under*, которые стоят неправильно.",
      "text": "Chuckles is in the garden. Dad is on the living room. The TV is in the table. The ball is under the sofa.",
      "ok": [
       7,
       14
      ],
      "notes": {
       "2": "Сад — *in*: in the garden. Здесь верно.",
       "7": "Гостиная — комната, нужно *in*: Dad is in the living room.",
       "14": "Телевизор стоит сверху на столе — нужно *on*: The TV is on the table.",
       "20": "Мяч снизу, под диваном — *under* стоит правильно."
      },
      "why": "Комната и сад — *in*. Сверху — *on* (on the table). Снизу — *under* (under the sofa)."
     }
    }
   ]
  }
 ]
};
