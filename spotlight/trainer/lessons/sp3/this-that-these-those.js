/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-this-that-these-those",
 "grade": 3,
 "group": "7-9",
 "module": "Module 4 · Come in and play!",
 "topic": "Demonstratives (this/that/these/those)",
 "title": "this, that, these, those",
 "memo": {
  "rule": "Показываем на предметы. *Рядом* — {b:this} / {o:these}. *Далеко* — {b:that} / {o:those}.",
  "table": {
   "head": [
    "",
    "{b:Один}",
    "{o:Много}"
   ],
   "rows": [
    [
     "*Рядом*\n(here)",
     "{b:This is} a doll.\nЭто кукла.",
     "{o:These are} doll{o:s}.\nЭто куклы."
    ],
    [
     "*Далеко*\n(over there)",
     "{b:That is} a lamp.\nВон там лампа.",
     "{o:Those are} lamp{o:s}.\nВон там лампы."
    ]
   ]
  },
  "tables": [
   {
    "title": "Перед словом",
    "head": [
     "",
     "{b:Один}",
     "{o:Много}"
    ],
    "rows": [
     [
      "*Рядом*",
      "{b:this} chair\nэтот стул",
      "{o:these} chair{o:s}\nэти стулья"
     ],
     [
      "*Далеко*",
      "{b:that} chair\nтот стул",
      "{o:those} chair{o:s}\nте стулья"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This are my toys.",
    "good": "These are my toys.",
    "why": "Игрушек много — *these*."
   },
   {
    "bad": "Those is an elephant.",
    "good": "That is an elephant.",
    "why": "Слон один — *that*."
   },
   {
    "bad": "That is a doll. (кукла в руках)",
    "good": "This is a doll.",
    "why": "Кукла рядом — *this*."
   }
  ],
  "remember": "{b:this, that} + *is* + один предмет. {o:these, those} + *are* + много (слово на {o:-s}).",
  "note": "*this / these* — то, что рядом, можно потрогать. *that / those* — то, что далеко: «вон там».",
  "examples": [
   {
    "en": "This is a tea set.",
    "ru": "Это чайный сервиз."
   },
   {
    "en": "These are lamps.",
    "ru": "Это лампы."
   },
   {
    "en": "That is an elephant.",
    "ru": "Вон там слон."
   },
   {
    "en": "Those are chairs.",
    "ru": "Вон там стулья."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Один или много?",
   "say": "Разложи карточки по столбикам.",
   "hint": "Один предмет (*a* doll) — *this / that is*. Много (doll*s*) — *these / those are*.",
   "items": [
    {
     "cols": [
      "*This* / *That* is …",
      "*These* / *Those* are …"
     ],
     "why": "Один предмет — *This / That is* (a doll, an elephant). Много — *These / Those are* (lamps, chairs).",
     "cards": [
      {
       "t": "a doll",
       "c": 0,
       "why": "*a doll* — одна кукла → *This / That is* a doll."
      },
      {
       "t": "lamps",
       "c": 1,
       "why": "*lamps* — много ламп → *These / Those are* lamps."
      },
      {
       "t": "a rocking horse",
       "c": 0,
       "why": "*a rocking horse* — одна лошадка → *This / That is* a rocking horse."
      },
      {
       "t": "toy soldiers",
       "c": 1,
       "why": "*toy soldiers* — много солдатиков → *These / Those are* toy soldiers."
      },
      {
       "t": "an elephant",
       "c": 0,
       "why": "*an elephant* — один слон → *This / That is* an elephant."
      },
      {
       "t": "chairs",
       "c": 1,
       "why": "*chairs* — много стульев → *These / Those are* chairs."
      }
     ],
     "retry": {
      "cols": [
       "*This* / *That* is …",
       "*These* / *Those* are …"
      ],
      "why": "Один предмет — *This / That is* (a ball, a tea set). Много — *These / Those are* (teddy bears, trains).",
      "cards": [
       {
        "t": "a ball",
        "c": 0,
        "why": "*a ball* — один мяч → *This / That is* a ball."
       },
       {
        "t": "teddy bears",
        "c": 1,
        "why": "*teddy bears* — много мишек → *These / Those are* teddy bears."
       },
       {
        "t": "a tea set",
        "c": 0,
        "why": "*a tea set* — один сервиз → *This / That is* a tea set."
       },
       {
        "t": "trains",
        "c": 1,
        "why": "*trains* — много поездов → *These / Those are* trains."
       },
       {
        "t": "a chair",
        "c": 0,
        "why": "*a chair* — один стул → *This / That is* a chair."
       },
       {
        "t": "dolls",
        "c": 1,
        "why": "*dolls* — много кукол → *These / Those are* dolls."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В комнате Ларри",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "*here* — рядом: this / these. *over there* — далеко: that / those. Один — this / that, много — these / those.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри показывает Лулу свою комнату. Что-то у него в руках, а что-то далеко, на полке.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Lulu! ___ is my new train. It's here, in my hands!",
       "opts": [
        {
         "t": "This",
         "why": "Поезд один и он рядом, в руках, — *this*.",
         "ok": true
        },
        {
         "t": "These",
         "why": "*these* — когда много. Поезд один — *this*."
        },
        {
         "t": "That",
         "why": "*that* — про то, что далеко. Поезд у Ларри в руках, рядом, — *this*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Cool! And what's that over there, on the shelf?"
      },
      {
       "who": 0,
       "t": "Oh, ___ is my old rocking horse.",
       "opts": [
        {
         "t": "that",
         "why": "Лошадка одна и она далеко, на полке, — *that*.",
         "ok": true
        },
        {
         "t": "this",
         "why": "*this* — про то, что рядом. Лошадка далеко, на полке, — *that*."
        },
        {
         "t": "those",
         "why": "*those* — когда много. Лошадка одна — *that*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look! ___ are your books, here on the bed.",
       "opts": [
        {
         "t": "These",
         "why": "Книг много и они рядом (*here*) — *these*.",
         "ok": true
        },
        {
         "t": "This",
         "why": "*this* — когда один предмет. Книг много (book*s*) — *these*."
        },
        {
         "t": "Those",
         "why": "*those* — про то, что далеко. Книги рядом (*here*) — *these*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes! And ___ are my teddy bears, over there in the box.",
       "opts": [
        {
         "t": "those",
         "why": "Мишек много и они далеко (*over there*) — *those*.",
         "ok": true
        },
        {
         "t": "these",
         "why": "*these* — про то, что рядом. Мишки далеко (*over there*) — *those*."
        },
        {
         "t": "that",
         "why": "*that* — когда один предмет. Мишек много (bear*s*) — *those*."
        }
       ]
      }
     ],
     "why": "Рядом (here): один — *this*, много — *these*. Далеко (over there): один — *that*, много — *those*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн и Лулу в магазине игрушек. Что-то рядом, а что-то далеко.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Lulu! ___ is a nice doll. Here, in my hand!",
        "opts": [
         {
          "t": "This",
          "why": "Кукла одна и она рядом, в руке, — *this*.",
          "ok": true
         },
         {
          "t": "That",
          "why": "*that* — про то, что далеко. Кукла у Нэнни Шайн в руке — *this*."
         },
         {
          "t": "These",
          "why": "*these* — когда много. Кукла одна — *this*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! And ___ are funny clowns, over there!",
        "opts": [
         {
          "t": "those",
          "why": "Клоунов много и они далеко (*over there*) — *those*.",
          "ok": true
         },
         {
          "t": "these",
          "why": "*these* — про то, что рядом. Клоуны далеко (*over there*) — *those*."
         },
         {
          "t": "that",
          "why": "*that* — когда один предмет. Клоунов много (clown*s*) — *those*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh! And ___ is a big elephant, over there!",
        "opts": [
         {
          "t": "that",
          "why": "Слон один и он далеко (*over there*) — *that*.",
          "ok": true
         },
         {
          "t": "this",
          "why": "*this* — про то, что рядом. Слон далеко (*over there*) — *that*."
         },
         {
          "t": "those",
          "why": "*those* — когда много. Слон один — *that*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And ___ are teddy bears, here on the table!",
        "opts": [
         {
          "t": "these",
          "why": "Мишек много и они рядом (*here*) — *these*.",
          "ok": true
         },
         {
          "t": "those",
          "why": "*those* — про то, что далеко. Мишки рядом (*here*) — *these*."
         },
         {
          "t": "this",
          "why": "*this* — когда один предмет. Мишек много (bear*s*) — *these*."
         }
        ]
       }
      ],
      "why": "Рядом (here): один — *this*, много — *these*. Далеко (over there): один — *that*, много — *those*."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Сначала: рядом или далеко? Потом: один или много? Рядом — this / these, далеко — that / those.",
   "items": [
    {
     "q": "Правильно ли сказано?",
     "rows": [
      {
       "s": "Кукла у тебя в руках: *This is a doll.*",
       "ok": true,
       "why": "Кукла одна и рядом — *This is*. Всё верно.",
       "brief": "Один, рядом — this."
      },
      {
       "s": "Мячи лежат далеко: *That are balls.*",
       "ok": false,
       "why": "Мячей много и они далеко — *Those are* balls.",
       "brief": "Нужно: Those are balls."
      },
      {
       "s": "Слон стоит далеко: *That is an elephant.*",
       "ok": true,
       "why": "Слон один и далеко — *That is*. Всё верно.",
       "brief": "Один, далеко — that."
      },
      {
       "s": "Лампы стоят рядом: *This are lamps.*",
       "ok": false,
       "why": "Ламп много и они рядом — *These are* lamps.",
       "brief": "Нужно: These are lamps."
      },
      {
       "s": "Стул стоит далеко: *Those is a chair.*",
       "ok": false,
       "why": "Стул один и далеко — *That is* a chair.",
       "brief": "Нужно: That is a chair."
      }
     ],
     "why": "Рядом: *This is* (один), *These are* (много). Далеко: *That is* (один), *Those are* (много).",
     "retry": {
      "q": "Правильно ли сказано?",
      "rows": [
       {
        "s": "Мишка у тебя в руках: *This is a teddy bear.*",
        "ok": true,
        "why": "Мишка один и рядом — *This is*. Всё верно.",
        "brief": "Один, рядом — this."
       },
       {
        "s": "Поезда стоят рядом: *These are trains.*",
        "ok": true,
        "why": "Поездов много и они рядом — *These are*. Всё верно.",
        "brief": "Много, рядом — these."
       },
       {
        "s": "Лошадка стоит далеко: *Those is a rocking horse.*",
        "ok": false,
        "why": "Лошадка одна и далеко — *That is* a rocking horse.",
        "brief": "Нужно: That is a rocking horse."
       },
       {
        "s": "Солдатики стоят далеко: *Those are toy soldiers.*",
        "ok": true,
        "why": "Солдатиков много и они далеко — *Those are*. Всё верно.",
        "brief": "Много, далеко — those."
       },
       {
        "s": "Сервиз стоит рядом: *That is a tea set.*",
        "ok": false,
        "why": "Сервиз рядом — *This is* a tea set. *that* — про то, что далеко.",
        "brief": "Нужно: This is a tea set."
       }
      ],
      "why": "Рядом: *This is* (один), *These are* (много). Далеко: *That is* (один), *Those are* (много)."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди перевод.",
   "hint": "*this* — этот (рядом), *that* — тот (далеко). Много: *these* — эти, *those* — те.",
   "items": [
    {
     "pairs": [
      {
       "l": "this doll",
       "r": "эта кукла",
       "why": "*this* — эта (одна, рядом)."
      },
      {
       "l": "that doll",
       "r": "та кукла",
       "why": "*that* — та (одна, далеко)."
      },
      {
       "l": "these dolls",
       "r": "эти куклы",
       "why": "*these* — эти (много, рядом)."
      },
      {
       "l": "those dolls",
       "r": "те куклы",
       "why": "*those* — те (много, далеко)."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "this chair",
        "r": "этот стул",
        "why": "*this* — этот (один, рядом)."
       },
       {
        "l": "that chair",
        "r": "тот стул",
        "why": "*that* — тот (один, далеко)."
       },
       {
        "l": "these chairs",
        "r": "эти стулья",
        "why": "*these* — эти (много, рядом)."
       },
       {
        "l": "those chairs",
        "r": "те стулья",
        "why": "*those* — те (много, далеко)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "Рядом — this / these, далеко (вон там) — that / those. Один — *is*, много — *are*.",
   "items": [
    {
     "ru": "Это мои солдатики. (Они рядом.)",
     "words": [
      "these",
      "are",
      "my",
      "toy soldiers"
     ],
     "extra": [
      "this"
     ],
     "answer": "These are my toy soldiers.",
     "why": "Солдатиков много и они рядом — *These are*.",
     "extraWhy": {
      "this": "*this* — про один предмет. Солдатиков много — *these*."
     },
     "retry": {
      "ru": "Это моя кукла. (Она рядом.)",
      "words": [
       "this",
       "is",
       "my",
       "doll"
      ],
      "extra": [
       "these"
      ],
      "answer": "This is my doll.",
      "why": "Кукла одна и она рядом — *This is*.",
      "extraWhy": {
       "these": "*these* — когда много. Кукла одна — *this*."
      }
     }
    },
    {
     "ru": "Вон там — большой слон.",
     "words": [
      "that",
      "is",
      "a",
      "big",
      "elephant"
     ],
     "extra": [
      "those"
     ],
     "answer": "That is a big elephant.",
     "why": "Слон один и он далеко — *That is*.",
     "extraWhy": {
      "those": "*those* — когда много. Слон один — *that*."
     },
     "retry": {
      "ru": "Вон там — красные стулья.",
      "words": [
       "those",
       "are",
       "red",
       "chairs"
      ],
      "extra": [
       "that"
      ],
      "answer": "Those are red chairs.",
      "why": "Стульев много и они далеко — *Those are*.",
      "extraWhy": {
       "that": "*that* — про один предмет. Стульев много — *those*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "После *these / those are* — много (слово на *-s*). После *this / that is* — один (*a / an*).",
   "items": [
    {
     "q": "Что НЕ подходит после *These are* …?",
     "cards": [
      {
       "t": "lamps",
       "why": "*lamps* — много ламп: These are lamps."
      },
      {
       "t": "dolls",
       "why": "*dolls* — много кукол: These are dolls."
      },
      {
       "t": "a teddy bear",
       "why": "*a teddy bear* — мишка один. Про один говорим *This is* a teddy bear.",
       "ok": true
      },
      {
       "t": "trains",
       "why": "*trains* — много поездов: These are trains."
      }
     ],
     "why": "*These are* — про много: lamps, dolls, trains. Про один (*a* teddy bear) — *This is*.",
     "retry": {
      "q": "Что НЕ подходит после *That is* …?",
      "cards": [
       {
        "t": "an elephant",
        "why": "*an elephant* — один слон: That is an elephant."
       },
       {
        "t": "a chair",
        "why": "*a chair* — один стул: That is a chair."
       },
       {
        "t": "a tea set",
        "why": "*a tea set* — один сервиз: That is a tea set."
       },
       {
        "t": "toy soldiers",
        "why": "*toy soldiers* — солдатиков много. Про много говорим *Those are* toy soldiers.",
        "ok": true
       }
      ],
      "why": "*That is* — про один: an elephant, a chair, a tea set. Про много (soldier*s*) — *Those are*."
     }
    }
   ]
  }
 ]
};
