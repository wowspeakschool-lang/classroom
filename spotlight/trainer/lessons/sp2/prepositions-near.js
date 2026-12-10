/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-prepositions-near",
 "grade": 2,
 "group": "7-9",
 "module": "Module 4 · My Toys!",
 "topic": "Prepositions of place",
 "title": "near — рядом",
 "memo": {
  "rule": "{p:near} — «рядом с». Говорим просто *near* и сразу предмет: near the box.",
  "tables": [
   {
    "title": "Где игрушка?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "в",
      "The ball is *in* the box.\nМяч в коробке."
     ],
     [
      "на",
      "The ball is *on* the box.\nМяч на коробке."
     ],
     [
      "под",
      "The ball is *under* the box.\nМяч под коробкой."
     ],
     [
      "{p:рядом с}",
      "The ball is {p:near} the box.\nМяч рядом с коробкой."
     ]
    ]
   },
   {
    "title": "Одна игрушка или много?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:Одна}",
      "The doll {b:is} near the bed.\nКукла рядом с кроватью."
     ],
     [
      "{o:Много}",
      "The doll{o:s} {o:are} near the bed.\nКуклы рядом с кроватью."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The car is near with the box.",
    "good": "The car is near the box.",
    "why": "После *near* слово with не нужно."
   },
   {
    "bad": "The teddy bear is near of the table.",
    "good": "The teddy bear is near the table.",
    "why": "И слово of тоже не нужно."
   },
   {
    "bad": "The toy soldiers is near the bed.",
    "good": "The toy soldiers are near the bed.",
    "why": "Солдатиков много — *are*."
   }
  ],
  "remember": "По-русски «рядом *с*», а по-английски просто {p:near}: near the box. Без with и без of!",
  "examples": [
   {
    "en": "The teddy bear is near the bed.",
    "ru": "Мишка рядом с кроватью."
   },
   {
    "en": "The ballerinas are near the beds.",
    "ru": "Балерины возле кроватей."
   },
   {
    "en": "Where's the ball? — It's near the toy box.",
    "ru": "Где мяч? — Рядом с ящиком для игрушек."
   },
   {
    "en": "Chuckles is near the chair.",
    "ru": "Чаклз рядом со стулом."
   }
  ]
 },
 "exercises": [
  {
   "type": "truefalse",
   "title": "Ларри прав?",
   "say": "Ларри рассказывает по-английски, где его игрушки. Он сказал верно?",
   "hint": "«Рядом с» — *near*, «в» — *in*, «на» — *on*, «под» — *under*. Слова with после near не бывает.",
   "items": [
    {
     "q": "Ларри сказал верно?",
     "rows": [
      {
       "s": "Мишка рядом со стулом. — The teddy bear is near the chair.",
       "ok": true,
       "why": "«Рядом со стулом» — *near* the chair. Ларри прав.",
       "brief": "«Рядом» — *near*."
      },
      {
       "s": "Кукла под столом. — The doll is near the table.",
       "ok": false,
       "why": "Кукла не рядом, а *под* столом: The doll is *under* the table.",
       "brief": "«Под» — *under*."
      },
      {
       "s": "Машинка рядом с коробкой. — The car is near with the box.",
       "ok": false,
       "why": "После near слово with не нужно: The car is *near* the box.",
       "brief": "Просто *near*, без with."
      },
      {
       "s": "Мяч в коробке. — The ball is in the box.",
       "ok": true,
       "why": "«В коробке» — *in* the box. Ларри прав.",
       "brief": "«В» — *in*."
      },
      {
       "s": "Солдатики рядом с кроватью. — The toy soldiers are near the bed.",
       "ok": true,
       "why": "«Рядом с кроватью» — *near* the bed. Солдатиков много — *are*. Всё верно.",
       "brief": "Много — *are*, «рядом» — *near*."
      },
      {
       "s": "Мишка на кровати. — The teddy bear is near the bed.",
       "ok": false,
       "why": "Мишка не рядом, а *на* кровати: The teddy bear is *on* the bed.",
       "brief": "«На» — *on*."
      }
     ],
     "why": "*near* — «рядом с» (без with), *in* — «в», *on* — «на», *under* — «под».",
     "retry": {
      "q": "Ларри сказал верно?",
      "rows": [
       {
        "s": "Кукла рядом с мячом. — The doll is near the ball.",
        "ok": true,
        "why": "«Рядом с мячом» — *near* the ball. Ларри прав.",
        "brief": "«Рядом» — *near*."
       },
       {
        "s": "Мяч под кроватью. — The ball is near the bed.",
        "ok": false,
        "why": "Мяч не рядом, а *под* кроватью: The ball is *under* the bed.",
        "brief": "«Под» — *under*."
       },
       {
        "s": "Мишка рядом со столом. — The teddy bear is near of the table.",
        "ok": false,
        "why": "После near слово of не нужно: The teddy bear is *near* the table.",
        "brief": "Просто *near*, без of."
       },
       {
        "s": "Куклы на полке. — The dolls are on the shelf.",
        "ok": true,
        "why": "«На полке» — *on* the shelf. Ларри прав.",
        "brief": "«На» — *on*."
       },
       {
        "s": "Балерина рядом с коробкой. — The ballerina is near the box.",
        "ok": true,
        "why": "«Рядом с коробкой» — *near* the box. Ларри прав.",
        "brief": "«Рядом» — *near*."
       }
      ],
      "why": "*near* — «рядом с» (без with и of), *in* — «в», *on* — «на», *under* — «под»."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где ошиблась Лулу?",
   "hint": "Читай по одному предложению. Где на самом деле лежит игрушка — рядом, на или под?",
   "items": [
    {
     "task": "Мишка — рядом с кроватью, мяч — рядом со столом, кукла — на стуле. Лулу рассказывает об этом. Нажми на слова, где Лулу ошиблась.",
     "text": "The teddy bear is near the bed. The ball is under the table. The doll is near the chair.",
     "ok": [
      10,
      16
     ],
     "notes": {
      "4": "Мишка рядом с кроватью — *near* стоит правильно.",
      "10": "Мяч не под столом, а рядом с ним: The ball is *near* the table.",
      "16": "Кукла не рядом со стулом, а *на* нём: The doll is *on* the chair."
     },
     "why": "*near* — «рядом с», *on* — «на», *under* — «под». Сравни каждое предложение с тем, где лежит игрушка.",
     "retry": {
      "task": "Мяч — в коробке, мишка — рядом с коробкой, кукла — под кроватью. Лулу рассказывает об этом. Нажми на слова, где Лулу ошиблась.",
      "text": "The ball is near the box. The teddy bear is near the box. The doll is near the bed.",
      "ok": [
       3,
       16
      ],
      "notes": {
       "3": "Мяч не рядом с коробкой, а *в* ней: The ball is *in* the box.",
       "10": "Мишка рядом с коробкой — *near* стоит правильно.",
       "16": "Кукла не рядом с кроватью, а *под* ней: The doll is *under* the bed."
      },
      "why": "*near* — «рядом с», *in* — «в», *under* — «под». Сравни каждое предложение с тем, где лежит игрушка."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где игрушка? Соедини",
   "say": "Соедини русскую фразу с английской.",
   "hint": "*near* — «рядом с». Остальные три слова ты уже знаешь: «в», «на», «под».",
   "items": [
    {
     "pairs": [
      {
       "l": "в коробке",
       "r": "in the box",
       "why": "*in* — «в, внутри»."
      },
      {
       "l": "на коробке",
       "r": "on the box",
       "why": "*on* — «на»."
      },
      {
       "l": "под коробкой",
       "r": "under the box",
       "why": "*under* — «под»."
      },
      {
       "l": "рядом с коробкой",
       "r": "near the box",
       "why": "*near* — «рядом с»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "в кровати",
        "r": "in the bed",
        "why": "*in* — «в, внутри»."
       },
       {
        "l": "на кровати",
        "r": "on the bed",
        "why": "*on* — «на»."
       },
       {
        "l": "под кроватью",
        "r": "under the bed",
        "why": "*under* — «под»."
       },
       {
        "l": "рядом с кроватью",
        "r": "near the bed",
        "why": "*near* — «рядом с»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где Чаклз?",
   "say": "Прочитай, где кто, и выбери слово для каждого пропуска.",
   "hint": "Посмотри в начале задания, кто и что где находится. «Рядом» — *near*, «под» — *under*, «на» — *on*, «в» — *in*.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу ищут игрушки. Чаклз сидит рядом с ящиком для игрушек. Мяч лежит под кроватью, а мишка — рядом с мячом.",
     "lines": [
      {
       "who": 0,
       "t": "Where's Chuckles, Lulu?"
      },
      {
       "who": 1,
       "t": "He's ___ the toy box!",
       "opts": [
        {
         "t": "near",
         "ok": true,
         "why": "Чаклз сидит рядом с ящиком — *near* the toy box."
        },
        {
         "t": "in",
         "why": "*in* — «в, внутри». Чаклз не в ящике, а рядом с ним — *near*."
        },
        {
         "t": "under",
         "why": "*under* — «под». Чаклз не под ящиком, а рядом с ним — *near*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Silly Chuckles! And where's my ball?"
      },
      {
       "who": 1,
       "t": "It's ___ the bed.",
       "opts": [
        {
         "t": "under",
         "ok": true,
         "why": "Мяч лежит под кроватью — *under* the bed."
        },
        {
         "t": "near",
         "why": "*near* — «рядом». А мяч лежит *под* кроватью — under."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh yes! And my teddy bear is ___ the ball!",
       "opts": [
        {
         "t": "near",
         "ok": true,
         "why": "Мишка лежит рядом с мячом — *near* the ball."
        },
        {
         "t": "near with",
         "why": "По-английски не говорят near with — просто *near*: near the ball."
        },
        {
         "t": "on",
         "why": "*on* — «на». Мишка не на мяче, а рядом с ним — *near*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Let's play!"
      }
     ],
     "why": "*near* — «рядом с» (без with), *under* — «под», *in* — «в», *on* — «на».",
     "retry": {
      "names": [
       "Lulu",
       "Mum"
      ],
      "scene": "Лулу ищет игрушки. Куклы сидят рядом со стулом. Мишка лежит на столе, а Чаклз сидит рядом с мишкой.",
      "lines": [
       {
        "who": 0,
        "t": "Mum, where are my dolls?"
       },
       {
        "who": 1,
        "t": "They're ___ the chair.",
        "opts": [
         {
          "t": "near",
          "ok": true,
          "why": "Куклы сидят рядом со стулом — *near* the chair."
         },
         {
          "t": "under",
          "why": "*under* — «под». Куклы не под стулом, а рядом с ним — *near*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thank you! And where's my teddy bear?"
       },
       {
        "who": 1,
        "t": "It's ___ the table.",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Мишка лежит на столе — *on* the table."
         },
         {
          "t": "near",
          "why": "*near* — «рядом». А мишка лежит *на* столе — on."
         },
         {
          "t": "in",
          "why": "*in* — «в, внутри». Мишка не в столе, а *на* нём — on."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look! Chuckles is ___ my teddy bear!",
        "opts": [
         {
          "t": "near",
          "ok": true,
          "why": "Чаклз сидит рядом с мишкой — *near* my teddy bear."
         },
         {
          "t": "near of",
          "why": "После near слово of не нужно — просто *near*: near my teddy bear."
         },
         {
          "t": "under",
          "why": "*under* — «под». Чаклз сидит не под мишкой, а рядом с ним — *near*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Silly Chuckles!"
       }
      ],
      "why": "*near* — «рядом с» (без of и with), *on* — «на», *under* — «под», *in* — «в»."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "«Рядом с» — просто *near*. Один предмет — *is*, много — *are*.",
   "items": [
    {
     "ru": "Кукла рядом с коробкой.",
     "words": [
      "The",
      "doll",
      "is",
      "near",
      "the",
      "box"
     ],
     "extra": [
      "with"
     ],
     "answer": "The doll is near the box.",
     "why": "«Рядом с коробкой» — *near* the box. Слово with тут не нужно.",
     "extraWhy": {
      "with": "По-русски «рядом *с*», а по-английски просто *near*: near the box, без with."
     },
     "retry": {
      "ru": "Мишка рядом со стулом.",
      "words": [
       "The",
       "teddy",
       "bear",
       "is",
       "near",
       "the",
       "chair"
      ],
      "extra": [
       "with"
      ],
      "answer": "The teddy bear is near the chair.",
      "why": "«Рядом со стулом» — *near* the chair. Слово with тут не нужно.",
      "extraWhy": {
       "with": "По-русски «рядом *со*», а по-английски просто *near*: near the chair, без with."
      },
      "wrong": [
       {
        "a": "the chair is near the teddy bear",
        "why": "Так получилось «Стул рядом с мишкой». Сначала то, о чём говорим: The teddy bear is near the chair."
       }
      ]
     },
     "wrong": [
      {
       "a": "the box is near the doll",
       "why": "Так получилось «Коробка рядом с куклой». Сначала то, о чём говорим: The doll is near the box."
      }
     ]
    },
    {
     "ru": "Солдатики рядом с кроватью.",
     "words": [
      "The",
      "toy",
      "soldiers",
      "are",
      "near",
      "the",
      "bed"
     ],
     "extra": [
      "is"
     ],
     "answer": "The toy soldiers are near the bed.",
     "why": "Солдатиков много — *are*. «Рядом с кроватью» — *near* the bed.",
     "extraWhy": {
      "is": "Солдатиков много — нужно *are*, а не is."
     },
     "retry": {
      "ru": "Балерины рядом с кроватями.",
      "words": [
       "The",
       "ballerinas",
       "are",
       "near",
       "the",
       "beds"
      ],
      "extra": [
       "is"
      ],
      "answer": "The ballerinas are near the beds.",
      "why": "Балерин много — *are*. «Рядом с кроватями» — *near* the beds.",
      "extraWhy": {
       "is": "Балерин много — нужно *are*, а не is."
      },
      "wrong": [
       {
        "a": "the beds are near the ballerinas",
        "why": "Так получилось «Кровати рядом с балеринами». Сначала то, о чём говорим: The ballerinas are near the beds."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*near* — «рядом с». После near сразу идёт предмет: near the bed.",
   "items": [
    {
     "q": "Три фразы значат «рядом с …». Какая — нет?",
     "cards": [
      {
       "t": "near the bed",
       "why": "*near* the bed — «рядом с кроватью». Подходит."
      },
      {
       "t": "near the table",
       "why": "*near* the table — «рядом со столом». Подходит."
      },
      {
       "t": "in the box",
       "ok": true,
       "why": "*in* the box — «в коробке», а не «рядом». Это лишнее."
      },
      {
       "t": "near the box",
       "why": "*near* the box — «рядом с коробкой». Подходит."
      }
     ],
     "why": "*near* — «рядом с». *in* — «в», это другое место.",
     "retry": {
      "q": "Три фразы значат «рядом с …». Какая — нет?",
      "cards": [
       {
        "t": "near the chair",
        "why": "*near* the chair — «рядом со стулом». Подходит."
       },
       {
        "t": "under the shelf",
        "ok": true,
        "why": "*under* the shelf — «под полкой», а не «рядом». Это лишнее."
       },
       {
        "t": "near the doll",
        "why": "*near* the doll — «рядом с куклой». Подходит."
       },
       {
        "t": "near the shelf",
        "why": "*near* the shelf — «рядом с полкой». Подходит."
       }
      ],
      "why": "*near* — «рядом с». *under* — «под», это другое место."
     }
    },
    {
     "q": "Какая фраза написана с ошибкой?",
     "cards": [
      {
       "t": "near the ball",
       "why": "*near* the ball — «рядом с мячом». Написано верно."
      },
      {
       "t": "near with the doll",
       "ok": true,
       "why": "По-русски «рядом *с* куклой», а по-английски без with: *near* the doll. Это ошибка."
      },
      {
       "t": "near the toy box",
       "why": "*near* the toy box — «рядом с ящиком для игрушек». Написано верно."
      },
      {
       "t": "near the bed",
       "why": "*near* the bed — «рядом с кроватью». Написано верно."
      }
     ],
     "why": "После near сразу идёт предмет: near the doll. Слов with и of после near не бывает.",
     "retry": {
      "q": "Какая фраза написана с ошибкой?",
      "cards": [
       {
        "t": "near the chair",
        "why": "*near* the chair — «рядом со стулом». Написано верно."
       },
       {
        "t": "near the table",
        "why": "*near* the table — «рядом со столом». Написано верно."
       },
       {
        "t": "near of the box",
        "ok": true,
        "why": "После near слово of не нужно: *near* the box. Это ошибка."
       },
       {
        "t": "near the ballerina",
        "why": "*near* the ballerina — «рядом с балериной». Написано верно."
       }
      ],
      "why": "После near сразу идёт предмет: near the box. Слов with и of после near не бывает."
     }
    }
   ]
  }
 ]
};
