/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-possessive-s-whose",
 "grade": 3,
 "group": "7-9",
 "module": "Module 4 · Come in and play!",
 "topic": "Possessive case ('s)",
 "title": "Whose is it? — It's Lulu's",
 "video": "7+/video1810923529.mp4",
 "memo": {
  "rule": "Хотим сказать, *чья* вещь, — к имени добавляем {o:'s}. Спросить «Чей? Чья?» — {p:Whose}.",
  "table": {
   "head": [
    "Кто?",
    "Чья вещь?"
   ],
   "rows": [
    [
     "Lulu",
     "Lulu{o:'s} rocking horse\nлошадка-качалка Лулу"
    ],
    [
     "Larry",
     "Larry{o:'s} train\nпоезд Ларри"
    ],
    [
     "the dog",
     "the dog{o:'s} house\nдомик собаки"
    ]
   ]
  },
  "tables": [
   {
    "title": "Спрашиваем «Чей?»",
    "head": [
     "",
     "Как сказать"
    ],
    "rows": [
     [
      "Вопрос",
      "{p:Whose} is this doll?\nЧья это кукла?"
     ],
     [
      "Ответ",
      "It's Lulu{o:'s}.\nЛулу.\nIt's Lulu{o:'s} doll.\nЭто кукла Лулу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It's Lulu doll.",
    "good": "It's Lulu's doll.",
    "why": "Чья кукла? Лулу — нужно *'s*."
   },
   {
    "bad": "Who is this ball?",
    "good": "Whose is this ball?",
    "why": "«Чей?» — *Whose*, а *Who* — «кто?»."
   },
   {
    "bad": "Whose is this train? — It's Larry.",
    "good": "Whose is this train? — It's Larry's.",
    "why": "Отвечаем тоже с *'s*."
   }
  ],
  "remember": "Сначала *кто*, потом *что*: Larry{o:'s} train — поезд Ларри. По-русски наоборот!",
  "note": "*It's* = It is — «это». А в Larry{o:'s} train {o:'s} значит «чей».",
  "examples": [
   {
    "en": "This is Lulu's rocking horse.",
    "ru": "Это лошадка-качалка Лулу."
   },
   {
    "en": "Larry's train is on the bed.",
    "ru": "Поезд Ларри на кровати."
   },
   {
    "en": "Whose is this doll? — It's Lulu's.",
    "ru": "Чья это кукла? — Лулу."
   },
   {
    "en": "This is the dog's house.",
    "ru": "Это домик собаки."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Чьё это?",
   "say": "Найди перевод.",
   "hint": "Сначала идёт *кто* (с *'s*), потом *что*. По-русски наоборот: сначала что, потом чьё.",
   "items": [
    {
     "pairs": [
      {
       "l": "Larry's ball",
       "r": "мяч Ларри",
       "why": "*Larry's* — Ларри, *ball* — мяч."
      },
      {
       "l": "Lulu's ball",
       "r": "мяч Лулу",
       "why": "*Lulu's* — Лулу, *ball* — мяч."
      },
      {
       "l": "Larry's train",
       "r": "поезд Ларри",
       "why": "*Larry's* — Ларри, *train* — поезд."
      },
      {
       "l": "Lulu's train",
       "r": "поезд Лулу",
       "why": "*Lulu's* — Лулу, *train* — поезд."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "the dog's ball",
        "r": "мячик собаки",
        "why": "*the dog's* — собаки, *ball* — мячик."
       },
       {
        "l": "Lulu's ball",
        "r": "мячик Лулу",
        "why": "*Lulu's* — Лулу, *ball* — мячик."
       },
       {
        "l": "the dog's house",
        "r": "домик собаки",
        "why": "*the dog's* — собаки, *house* — домик."
       },
       {
        "l": "Lulu's house",
        "r": "домик Лулу",
        "why": "*Lulu's* — Лулу, *house* — домик."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чьи это игрушки?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "«Чей? Чья?» — *Whose*. Чья вещь — имя + *'s*: Lulu's, Larry's.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Lulu"
     ],
     "scene": "Нэнни Шайн убирает в детской и спрашивает Лулу, чьи это игрушки.",
     "lines": [
      {
       "who": 0,
       "t": "Lulu, ___ is this doll?",
       "opts": [
        {
         "t": "whose",
         "why": "«Чья это кукла?» — *Whose* is this doll?",
         "ok": true
        },
        {
         "t": "who",
         "why": "*Who* — это «кто?». Спрашиваем «чья?» — *Whose*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It's my doll, Nanny Shine!"
      },
      {
       "who": 0,
       "t": "And this train? Is it ___ train?",
       "opts": [
        {
         "t": "Larry's",
         "why": "Поезд Ларри — к имени добавляем *'s*: *Larry's* train.",
         "ok": true
        },
        {
         "t": "Larry",
         "why": "Без *'s* непонятно, что поезд — Ларри. Нужно *Larry's* train."
        },
        {
         "t": "Larrys",
         "why": "Пропущен значок ' — пишем *Larry's*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, it is. And that's the ___ ball.",
       "opts": [
        {
         "t": "dog's",
         "why": "Мячик собаки — *the dog's* ball.",
         "ok": true
        },
        {
         "t": "dog",
         "why": "Без *'s* непонятно, что мячик — собаки. Нужно *the dog's* ball."
        }
       ]
      },
      {
       "who": 0,
       "t": "And ___ is this teddy bear?",
       "opts": [
        {
         "t": "whose",
         "why": "«Чей это мишка?» — *Whose* is this teddy bear?",
         "ok": true
        },
        {
         "t": "who",
         "why": "*Who* — это «кто?». Спрашиваем «чья?» — *Whose*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It's ___! He loves it.",
       "opts": [
        {
         "t": "Larry's",
         "why": "«Чей? — Ларри» — *It's Larry's*.",
         "ok": true
        },
        {
         "t": "Larry",
         "why": "*It's Larry* — «Это Ларри», как будто мишка и есть Ларри. Чей? — *It's Larry's*."
        }
       ]
      }
     ],
     "why": "«Чей?» — *Whose* …? Чья вещь — имя + *'s*: *Larry's* train, *the dog's* ball, *It's Larry's*.",
     "retry": {
      "names": [
       "Larry",
       "Lulu"
      ],
      "scene": "Ларри и Лулу разбирают ящик с игрушками.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, ___ is this tea set?",
        "opts": [
         {
          "t": "whose",
          "why": "«Чей это сервиз?» — *Whose* is this tea set?",
          "ok": true
         },
         {
          "t": "who",
          "why": "*Who* — это «кто?». Спрашиваем «чья?» — *Whose*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It's ___. It's very old!",
        "opts": [
         {
          "t": "Nanny Shine's",
          "why": "«Чей? — Нэнни Шайн» — *It's Nanny Shine's*.",
          "ok": true
         },
         {
          "t": "Nanny Shine",
          "why": "*It's Nanny Shine* — «Это Нэнни Шайн», как будто сервиз и есть она. Чей? — *It's Nanny Shine's*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And this ball? Is it the ___ ball?",
        "opts": [
         {
          "t": "dog's",
          "why": "Мячик собаки — *the dog's* ball.",
          "ok": true
         },
         {
          "t": "dogs",
          "why": "Пропущен значок ' — пишем *dog's*."
         },
         {
          "t": "dog",
          "why": "Без *'s* непонятно, что мячик — собаки. Нужно *the dog's* ball."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it is. And ___ is this toy soldier?",
        "opts": [
         {
          "t": "whose",
          "why": "«Чей это солдатик?» — *Whose* is this toy soldier?",
          "ok": true
         },
         {
          "t": "who",
          "why": "*Who* — это «кто?». Спрашиваем «чья?» — *Whose*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's my toy soldier!"
       }
      ],
      "why": "«Чей?» — *Whose* …? Чья вещь — имя + *'s*: *It's Nanny Shine's*, *the dog's* ball."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Чья вещь — имя + *'s*, потом сама вещь. Вопрос «Чей?» начинается с *Whose*.",
   "items": [
    {
     "ru": "Это лошадка-качалка Лулу.",
     "words": [
      "this",
      "is",
      "Lulu's",
      "rocking horse"
     ],
     "extra": [
      "Lulu"
     ],
     "answer": "This is Lulu's rocking horse.",
     "why": "Чья лошадка? Лулу — *Lulu's* rocking horse. Сначала кто, потом что.",
     "extraWhy": {
      "Lulu": "Без *'s* непонятно, что лошадка — Лулу. Нужно *Lulu's*."
     },
     "retry": {
      "ru": "Это поезд Ларри.",
      "words": [
       "this",
       "is",
       "Larry's",
       "train"
      ],
      "extra": [
       "Larry"
      ],
      "answer": "This is Larry's train.",
      "why": "Чей поезд? Ларри — *Larry's* train. Сначала кто, потом что.",
      "extraWhy": {
       "Larry": "Без *'s* непонятно, что поезд — Ларри. Нужно *Larry's*."
      }
     }
    },
    {
     "ru": "Чья это кукла?",
     "words": [
      "whose",
      "is",
      "this",
      "doll"
     ],
     "extra": [
      "who"
     ],
     "answer": "Whose is this doll?",
     "why": "«Чья?» — *Whose* — стоит первым: Whose is this doll?",
     "extraWhy": {
      "who": "*Who* — это «кто?». «Чья?» — *Whose*."
     },
     "alt": [
      "Whose doll is this?"
     ],
     "retry": {
      "ru": "Чей это мяч?",
      "words": [
       "whose",
       "is",
       "this",
       "ball"
      ],
      "extra": [
       "who"
      ],
      "answer": "Whose is this ball?",
      "why": "«Чей?» — *Whose* — стоит первым: Whose is this ball?",
      "extraWhy": {
       "who": "*Who* — это «кто?». «Чей?» — *Whose*."
      },
      "alt": [
       "Whose ball is this?"
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где «чей»?",
   "say": "Прочитай про комнату Ларри.",
   "hint": "Спроси себя: «чей? чья?». Если после слова идёт вещь (room, train) — это «чей». *It's* и *Where's* — это «it is», «where is».",
   "items": [
    {
     "text": "This is Larry's room. It's very big. Larry's train is on the bed. Where's Lulu's doll? It's in the toy box.",
     "ok": [
      2,
      7,
      14
     ],
     "notes": {
      "2": "*Larry's* room — комната Ларри. Чья? Ларри.",
      "4": "*It's* = It is — «это». Здесь 's не значит «чей».",
      "7": "*Larry's* train — поезд Ларри. Чей? Ларри.",
      "13": "*Where's* = Where is — «где?». Здесь 's не значит «чей».",
      "14": "*Lulu's* doll — кукла Лулу. Чья? Лулу.",
      "16": "*It's* = It is — «это». Здесь 's не значит «чей»."
     },
     "task": "Нажми на все слова, где *'s* значит «чей, чья».",
     "why": "«Чей» — *Larry's* room, *Larry's* train, *Lulu's* doll. А *It's* и *Where's* — это «it is» и «where is».",
     "retry": {
      "text": "Look! It's Lulu's lamp. That's the dog's house. Where's Larry's ball? It's under the bed.",
      "ok": [
       2,
       6,
       9
      ],
      "notes": {
       "1": "*It's* = It is — «это». Здесь 's не значит «чей».",
       "2": "*Lulu's* lamp — лампа Лулу. Чья? Лулу.",
       "4": "*That's* = That is — «это». Здесь 's не значит «чей».",
       "6": "*the dog's* house — домик собаки. Чей? Собаки.",
       "8": "*Where's* = Where is — «где?». Здесь 's не значит «чей».",
       "9": "*Larry's* ball — мяч Ларри. Чей? Ларри.",
       "11": "*It's* = It is — «это». Здесь 's не значит «чей»."
      },
      "task": "Нажми на все слова, где *'s* значит «чей, чья».",
      "why": "«Чей» — *Lulu's* lamp, *the dog's* house, *Larry's* ball. А *It's*, *That's*, *Where's* — это «it is», «that is», «where is»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "«Чей?» — *Whose*. Чья вещь — имя + *'s* (не забудь значок ').",
   "items": [
    {
     "q": "Правильно ли написано?",
     "rows": [
      {
       "s": "This is Lulus doll.",
       "ok": false,
       "why": "Пропущен значок ': This is *Lulu's* doll.",
       "brief": "Нужно: Lulu's."
      },
      {
       "s": "Whose is this ball? — It's Larry's.",
       "ok": true,
       "why": "*Whose* — «чей?», ответ — *Larry's*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Who is this train? — It's Larry's.",
       "ok": false,
       "why": "«Чей?» — это *Whose*: Whose is this train?",
       "brief": "Нужно: Whose."
      },
      {
       "s": "This is the dog's house.",
       "ok": true,
       "why": "Домик собаки — *the dog's* house. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "It's Nanny Shine teddy bear.",
       "ok": false,
       "why": "Мишка Нэнни Шайн — нужно *'s*: It's *Nanny Shine's* teddy bear.",
       "brief": "Нужно: Nanny Shine's."
      }
     ],
     "why": "«Чей?» — *Whose* …? Чья вещь — имя + *'s*: Lulu's doll, the dog's house.",
     "retry": {
      "q": "Правильно ли написано?",
      "rows": [
       {
        "s": "This is Larry's rocking horse.",
        "ok": true,
        "why": "Лошадка Ларри — *Larry's* rocking horse. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Whose is this tea set? — It's Lulu.",
        "ok": false,
        "why": "«Чей?» — отвечаем с *'s*: It's *Lulu's*.",
        "brief": "Нужно: It's Lulu's."
       },
       {
        "s": "That's the dogs house.",
        "ok": false,
        "why": "Пропущен значок ': That's the *dog's* house.",
        "brief": "Нужно: dog's."
       },
       {
        "s": "Whose is this lamp? — It's Nanny Shine's.",
        "ok": true,
        "why": "*Whose* — «чья?», ответ — *Nanny Shine's*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Who is this doll? — It's Lulu's.",
        "ok": false,
        "why": "«Чья?» — это *Whose*: Whose is this doll?",
        "brief": "Нужно: Whose."
       }
      ],
      "why": "«Чей?» — *Whose* …? Чья вещь — имя + *'s*: Larry's rocking horse, the dog's house."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Какой ответ не подходит?",
   "say": "Три ответа подходят к вопросу, один — нет.",
   "hint": "На «Чей? Чья?» отвечаем с *'s*.",
   "items": [
    {
     "q": "Whose is this doll?",
     "cards": [
      {
       "t": "It's Lulu's.",
       "why": "«Лулу» — с *'s*. Подходит."
      },
      {
       "t": "It's Lulu's doll.",
       "why": "«Это кукла Лулу» — тоже подходит."
      },
      {
       "t": "It's Nanny Shine's.",
       "why": "«Нэнни Шайн» — с *'s*. Подходит."
      },
      {
       "t": "It's Lulu.",
       "why": "*It's Lulu* — «Это Лулу», как будто кукла и есть Лулу. Нужно *'s*: It's Lulu's.",
       "ok": true
      }
     ],
     "why": "На *Whose …?* отвечаем: *It's Lulu's.* или *It's Lulu's doll.* Без 's не отвечаем.",
     "retry": {
      "q": "Whose is this ball?",
      "cards": [
       {
        "t": "It's Larry's.",
        "why": "«Ларри» — с *'s*. Подходит."
       },
       {
        "t": "It's the dog's.",
        "why": "«Собаки» — с *'s*. Подходит."
       },
       {
        "t": "It's Larry's ball.",
        "why": "«Это мяч Ларри» — тоже подходит."
       },
       {
        "t": "It's Larry.",
        "why": "*It's Larry* — «Это Ларри», как будто мяч и есть Ларри. Нужно *'s*: It's Larry's.",
        "ok": true
       }
      ],
      "why": "На *Whose …?* отвечаем: *It's Larry's.* или *It's Larry's ball.* Без 's не отвечаем."
     }
    }
   ]
  }
 ]
};
