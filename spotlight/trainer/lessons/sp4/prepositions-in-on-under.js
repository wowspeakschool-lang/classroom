/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-prepositions-in-on-under",
 "grade": 4,
 "group": "7-9",
 "module": "Module 1 · Family and friends",
 "topic": "Prepositions of place",
 "title": "in, on, under — в, на, под",
 "video": "7+/Homes, rooms+prepositions of place.mp4",
 "memo": {
  "rule": "*Где* это? Маленькое слово ставим *перед* местом: {b:on} the sofa — на диване.",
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
     "{b:in} the box\nв коробке"
    ],
    [
     "{b:on}",
     "*на*, сверху",
     "{b:on} the sofa\nна диване"
    ],
    [
     "{b:under}",
     "*под*, снизу",
     "{b:under} the bed\nпод кроватью"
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
      "в спальне",
      "{b:in} the bedroom"
     ],
     [
      "в гостиной",
      "{b:in} the living room"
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
    "bad": "Grandma is on the kitchen.",
    "good": "Grandma is in the kitchen.",
    "why": "Кухня — комната, бабушка внутри: *in*."
   },
   {
    "bad": "The pencil case is in the table.",
    "good": "The pencil case is on the table.",
    "why": "Внутрь стола пенал не положишь — он сверху: *on*."
   }
  ],
  "remember": "{b:in} — в, {b:on} — на, {b:under} — под. А комната — всегда {b:in}, даже «{p:на} кухне».",
  "note": "Комната — как большая коробка: мы в ней *внутри*.",
  "examples": [
   {
    "en": "Grandma is in the kitchen.",
    "ru": "Бабушка на кухне."
   },
   {
    "en": "Dad is sitting on the sofa.",
    "ru": "Папа сидит на диване."
   },
   {
    "en": "My books are in my schoolbag.",
    "ru": "Мои книги в портфеле."
   },
   {
    "en": "Where's Chuckles? — He's under the bed.",
    "ru": "Где Чаклз? — Он под кроватью."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Где кошка?",
   "say": "Найди перевод. Смотри на маленькое слово!",
   "hint": "*in* — внутри, *on* — сверху, *under* — снизу. Комната — всегда *in*.",
   "items": [
    {
     "pairs": [
      {
       "l": "The cat is in the box.",
       "r": "Кошка в коробке.",
       "why": "*in* — в, внутри: in the box."
      },
      {
       "l": "The cat is on the box.",
       "r": "Кошка на коробке.",
       "why": "*on* — на, сверху: on the box."
      },
      {
       "l": "The cat is under the box.",
       "r": "Кошка под коробкой.",
       "why": "*under* — под, снизу: under the box."
      },
      {
       "l": "Grandma is in the kitchen.",
       "r": "Бабушка на кухне.",
       "why": "Кухня — комната, а в комнате всегда *in*, хоть по-русски и «на»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Chuckles is in the bag.",
        "r": "Чаклз в сумке.",
        "why": "*in* — в, внутри: in the bag."
       },
       {
        "l": "Chuckles is on the bag.",
        "r": "Чаклз на сумке.",
        "why": "*on* — на, сверху: on the bag."
       },
       {
        "l": "Chuckles is under the bag.",
        "r": "Чаклз под сумкой.",
        "why": "*under* — под, снизу: under the bag."
       },
       {
        "l": "Dad is in the kitchen.",
        "r": "Папа на кухне.",
        "why": "Кухня — комната, а в комнате всегда *in*, хоть по-русски и «на»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Утро перед школой",
   "say": "Прочитай подсказки в репликах и выбери слово.",
   "hint": "Внутри — *in*, сверху — *on*, снизу — *under*. Ищи подсказки в репликах: *Open*, *Look down*, *Look up*.",
   "items": [
    {
     "names": [
      "Larry",
      "Mum"
     ],
     "scene": "Утро. Ларри собирается в школу, мама помогает найти вещи.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, where's my schoolbag? It isn't on the chair."
      },
      {
       "who": 1,
       "t": "Look down! It's ___ the chair.",
       "opts": [
        {
         "t": "under",
         "ok": true,
         "why": "Мама говорит *Look down!* — «посмотри вниз». Портфель снизу, под стулом: *under* the chair."
        },
        {
         "t": "on",
         "why": "*on* — на стуле, сверху. Но Ларри уже сказал: *It isn't on the chair* — на стуле его нет. А мама говорит *Look down!* — «посмотри вниз». Значит, портфель под стулом: *under*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you! And where are my books?"
      },
      {
       "who": 1,
       "t": "Open it! They're ___ your schoolbag.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "Портфель надо *открыть* — значит, книги внутри: *in* your schoolbag."
        },
        {
         "t": "under",
         "why": "*under* — под портфелем. Но мама говорит «открой его» — значит, книги внутри: *in*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And my pencil case? It isn't in my schoolbag."
      },
      {
       "who": 1,
       "t": "Look! It's ___ the kitchen table.",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "Пенал лежит сверху, на столе: *on* the table."
        },
        {
         "t": "in",
         "why": "*in* — внутри. Внутрь стола пенал не положишь — он лежит сверху: *on* the table."
        }
       ]
      }
     ],
     "why": "Внутри — *in*, сверху — *on*, снизу — *under*.",
     "retry": {
      "names": [
       "Lulu",
       "Grandma"
      ],
      "scene": "Лулу в гостях у бабушки и ищет свои вещи.",
      "lines": [
       {
        "who": 0,
        "t": "Grandma, where's my doll?"
       },
       {
        "who": 1,
        "t": "Open the toy box. It's ___ the box.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Коробку надо *открыть* — значит, кукла внутри: *in* the box."
         },
         {
          "t": "on",
          "why": "*on* — на коробке, сверху. Но бабушка говорит «открой коробку» — кукла внутри: *in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, it is! And where's my hat?"
       },
       {
        "who": 1,
        "t": "Look up! It's ___ the wardrobe.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Смотрим *наверх* — шляпа сверху, на шкафу: *on* the wardrobe."
         },
         {
          "t": "under",
          "why": "*under* — под шкафом. Но бабушка говорит *Look up!* — «посмотри наверх». Шляпа сверху: *on*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where's Chuckles? He isn't on the bed."
       },
       {
        "who": 1,
        "t": "Look down! He's ___ the bed.",
        "opts": [
         {
          "t": "under",
          "ok": true,
          "why": "На кровати его нет, а бабушка говорит «посмотри вниз» — Чаклз под кроватью: *under*."
         },
         {
          "t": "on",
          "why": "Лулу уже сказала: *He isn't on the bed* — на кровати его нет. Он под кроватью: *under*."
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
   "hint": "Скажи каждую фразу по-английски. Не забудь: комната — всегда *in*.",
   "items": [
    {
     "q": "В трёх фразах по-английски будет *on*. Какая лишняя?",
     "cards": [
      {
       "t": "на стуле",
       "why": "«на стуле» — сверху: *on* the chair."
      },
      {
       "t": "на кровати",
       "why": "«на кровати» — сверху: *on* the bed."
      },
      {
       "t": "на кухне",
       "ok": true,
       "why": "Кухня — комната, мы в ней внутри. Поэтому *in* the kitchen, хоть по-русски и «на»."
      },
      {
       "t": "на диване",
       "why": "«на диване» — сверху: *on* the sofa."
      }
     ],
     "why": "На стуле, на кровати, на диване — *on*. А «на кухне» — *in* the kitchen: кухня — комната.",
     "retry": {
      "q": "В трёх фразах по-английски будет *in*. Какая лишняя?",
      "cards": [
       {
        "t": "в портфеле",
        "why": "«в портфеле» — внутри: *in* the schoolbag."
       },
       {
        "t": "на кухне",
        "why": "Кухня — комната, а в комнате всегда *in*: in the kitchen."
       },
       {
        "t": "под деревом",
        "ok": true,
        "why": "«под» — это *under*: under the tree. Здесь *in* не нужно."
       },
       {
        "t": "в саду",
        "why": "Сад — как комната, мы в нём: *in* the garden."
       }
      ],
      "why": "«в портфеле», «в саду» и даже «на кухне» — это *in*. А «под деревом» — *under* the tree."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Сначала кто или что, потом *is*, потом маленькое слово-место (*in*, *on*, *under*) и само место.",
   "items": [
    {
     "ru": "Бабушка на кухне.",
     "words": [
      "Grandma",
      "is",
      "in",
      "the",
      "kitchen"
     ],
     "extra": [
      "on"
     ],
     "answer": "Grandma is in the kitchen.",
     "why": "Кухня — комната, бабушка внутри: *in* the kitchen.",
     "extraWhy": {
      "on": "По-русски «на кухне», но кухня — комната, а в комнате всегда *in*: in the kitchen."
     },
     "wrong": [
      {
       "a": "is Grandma in the kitchen",
       "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: Grandma *is* in the kitchen."
      }
     ],
     "retry": {
      "ru": "Папа в саду.",
      "words": [
       "Dad",
       "is",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "on"
      ],
      "answer": "Dad is in the garden.",
      "why": "Сад — как комната, папа в нём: *in* the garden.",
      "extraWhy": {
       "on": "*on* — на, сверху. А папа *в* саду: in the garden."
      },
      "wrong": [
       {
        "a": "is Dad in the garden",
        "why": "Когда *is* стоит первым, получается вопрос. А нам надо рассказать: Dad *is* in the garden."
       }
      ]
     }
    },
    {
     "ru": "Мой портфель под стулом.",
     "words": [
      "My",
      "schoolbag",
      "is",
      "under",
      "the",
      "chair"
     ],
     "extra": [
      "in"
     ],
     "answer": "My schoolbag is under the chair.",
     "why": "«под стулом» — снизу: *under* the chair.",
     "extraWhy": {
      "in": "*in* — в, внутри. А портфель *под* стулом: under the chair."
     },
     "retry": {
      "ru": "Мой мишка на кровати.",
      "words": [
       "My",
       "teddy bear",
       "is",
       "on",
       "the",
       "bed"
      ],
      "extra": [
       "under"
      ],
      "answer": "My teddy bear is on the bed.",
      "why": "«на кровати» — сверху: *on* the bed.",
      "extraWhy": {
       "under": "*under* — под. А мишка *на* кровати: on the bed."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "say": "Лулу рассказывает про свою семью.",
   "hint": "Посмотри на каждое *in* / *on* / *under*: где это — внутри, сверху или снизу? И помни про комнаты.",
   "items": [
    {
     "task": "Нажми на все *in*, *on*, *under*, которые стоят неправильно.",
     "text": "Look at my family! Mum is on the kitchen. Dad is sitting on the sofa. The cat is under the table. Grandpa is sleeping on the bedroom.",
     "ok": [
      6,
      24
     ],
     "notes": {
      "6": "Кухня — комната, нужно *in*: Mum is in the kitchen.",
      "12": "Папа сидит сверху на диване — *on* стоит правильно.",
      "18": "Кошка снизу, под столом — *under* стоит правильно.",
      "24": "Спальня — комната, нужно *in*: Grandpa is sleeping in the bedroom."
     },
     "why": "Комната — *in* (in the kitchen, in the bedroom). Сверху — *on* (on the sofa). Снизу — *under* (under the table).",
     "retry": {
      "task": "Нажми на все *in*, *on*, *under*, которые стоят неправильно.",
      "text": "It's Saturday. Grandma is cooking on the kitchen. Lulu is reading in the living room. My ball is under the bed. Dad is working on the garden.",
      "ok": [
       5,
       24
      ],
      "notes": {
       "5": "Кухня — комната, нужно *in*: Grandma is cooking in the kitchen.",
       "11": "Гостиная — комната, *in* стоит правильно.",
       "18": "Мяч снизу, под кроватью — *under* стоит правильно.",
       "24": "Сад — как комната, мы в нём: нужно *in*. Dad is working in the garden."
      },
      "why": "Комната и сад — *in* (in the kitchen, in the living room, in the garden). Снизу — *under* (under the bed)."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли переведено?",
   "say": "Прочитай по-русски и по-английски. Совпадает?",
   "hint": "в — *in*, на — *on*, под — *under*. Комната — всегда *in*.",
   "items": [
    {
     "q": "Правильно ли сказано по-английски?",
     "rows": [
      {
       "s": "Дедушка в саду. — Grandpa is in the garden.",
       "ok": true,
       "why": "Сад — как комната, мы в нём: *in* the garden. Всё верно.",
       "brief": "В саду — *in*."
      },
      {
       "s": "Мяч под диваном. — The ball is on the sofa.",
       "ok": false,
       "why": "«под диваном» — снизу, нужно *under*: The ball is under the sofa.",
       "brief": "Ошибка: под — *under*."
      },
      {
       "s": "Мама на кухне. — Mum is on the kitchen.",
       "ok": false,
       "why": "Кухня — комната, нужно *in*: Mum is in the kitchen.",
       "brief": "Ошибка: комната — *in*."
      },
      {
       "s": "Книги в портфеле. — The books are in the schoolbag.",
       "ok": true,
       "why": "«в портфеле» — внутри: *in*. Всё верно.",
       "brief": "В — *in*."
      },
      {
       "s": "Кошка на кровати. — The cat is on the bed.",
       "ok": true,
       "why": "«на кровати» — сверху: *on*. Всё верно.",
       "brief": "На — *on*."
      }
     ],
     "why": "в — *in*, на — *on*, под — *under*. Комната и сад — всегда *in*.",
     "retry": {
      "q": "Правильно ли сказано по-английски?",
      "rows": [
       {
        "s": "Папа на кухне. — Dad is in the kitchen.",
        "ok": true,
        "why": "Кухня — комната, в комнате всегда *in*. Так что in the kitchen — верно.",
        "brief": "Комната — *in*."
       },
       {
        "s": "Кукла в коробке. — The doll is under the box.",
        "ok": false,
        "why": "«в коробке» — внутри, нужно *in*: The doll is in the box.",
        "brief": "Ошибка: в — *in*."
       },
       {
        "s": "Чаклз под столом. — Chuckles is under the table.",
        "ok": true,
        "why": "«под» — *under*. Всё верно: under the table.",
        "brief": "Под — *under*."
       },
       {
        "s": "Шляпа на шкафу. — The hat is in the wardrobe.",
        "ok": false,
        "why": "«на шкафу» — сверху, нужно *on*: The hat is on the wardrobe. А *in the wardrobe* — «в шкафу».",
        "brief": "Ошибка: на — *on*."
       },
       {
        "s": "Бабушка в спальне. — Grandma is in the bedroom.",
        "ok": true,
        "why": "Спальня — комната: *in* the bedroom. Всё верно.",
        "brief": "Комната — *in*."
       }
      ],
      "why": "в — *in*, на — *on*, под — *under*. Комната — всегда *in*."
     }
    }
   ]
  }
 ]
};
