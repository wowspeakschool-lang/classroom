/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-this-these",
 "grade": 2,
 "group": "7-9",
 "module": "Starter Module · Hello! My Family!",
 "topic": "Demonstratives (this/that/these/those)",
 "title": "This is / These are",
 "video": "7+/These those + room items.mp4",
 "memo": {
  "rule": "Показываем и говорим «Это …». Смотри, *сколько* предметов: один или много.",
  "table": {
   "head": [
    "{b:Один} предмет",
    "{o:Много} предметов"
   ],
   "rows": [
    [
     "{b:This is} my doll.\nЭто моя кукла.",
     "{o:These are} my doll{o:s}.\nЭто мои куклы."
    ],
    [
     "{b:This is} my teddy bear.\nЭто мой мишка.",
     "{o:These are} my car{o:s}.\nЭто мои машинки."
    ],
    [
     "{b:This is} my sister.\nЭто моя сестра.",
     "{o:These are} my toy soldier{o:s}.\nЭто мои солдатики."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "This is my cars.",
    "good": "These are my cars.",
    "why": "Машинок много — *These are*."
   },
   {
    "bad": "These is my books.",
    "good": "These are my books.",
    "why": "*These* — всегда с *are*."
   },
   {
    "bad": "This are my chair.",
    "good": "This is my chair.",
    "why": "*This* — всегда с *is*."
   }
  ],
  "remember": "Пары не разлучаем: {b:this — is}, {o:these — are}.",
  "note": "По-русски и там и там «Это». А по-английски смотри на конец слова: много — обычно на {o:-s}: doll → doll{o:s}.",
  "examples": [
   {
    "en": "This is my sister Lulu.",
    "ru": "Это моя сестра Лулу."
   },
   {
    "en": "This is my house.",
    "ru": "Это мой дом."
   },
   {
    "en": "These are my dolls.",
    "ru": "Это мои куклы."
   },
   {
    "en": "These are my toy soldiers.",
    "ru": "Это мои игрушечные солдатики."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "После *These are* — много предметов (на конце *-s*). После *This is* — один предмет.",
   "items": [
    {
     "q": "Что *не* подходит после *These are my* …?",
     "cards": [
      {
       "t": "dolls",
       "why": "Кукол много: These are my dolls."
      },
      {
       "t": "cars",
       "why": "Машинок много: These are my cars."
      },
      {
       "t": "toy soldiers",
       "why": "Солдатиков много: These are my toy soldiers."
      },
      {
       "t": "teddy bear",
       "ok": true,
       "why": "Мишка один (на конце нет *-s*). Про одного говорим *This is* my teddy bear."
      }
     ],
     "why": "После *These are* — много предметов: dolls, cars, toy soldiers.",
     "retry": {
      "q": "Что *не* подходит после *These are my* …?",
      "cards": [
       {
        "t": "balls",
        "why": "Мячей много: These are my balls."
       },
       {
        "t": "toy dogs",
        "why": "Игрушечных собачек много: These are my toy dogs."
       },
       {
        "t": "books",
        "why": "Книг много: These are my books."
       },
       {
        "t": "doll",
        "ok": true,
        "why": "Кукла одна (на конце нет *-s*). Про одну говорим *This is* my doll."
       }
      ],
      "why": "После *These are* — много предметов: balls, toy dogs, books."
     }
    },
    {
     "q": "Что *не* подходит после *This is my* …?",
     "cards": [
      {
       "t": "sister",
       "why": "Сестра одна: This is my sister."
      },
      {
       "t": "house",
       "why": "Дом один: This is my house."
      },
      {
       "t": "ball",
       "why": "Мяч один: This is my ball."
      },
      {
       "t": "toy soldiers",
       "ok": true,
       "why": "Солдатиков много (soldier*s*). Про них говорим *These are* my toy soldiers."
      }
     ],
     "why": "После *This is* — один: sister, house, ball.",
     "retry": {
      "q": "Что *не* подходит после *This is my* …?",
      "cards": [
       {
        "t": "brother",
        "why": "Брат один: This is my brother."
       },
       {
        "t": "bedroom",
        "why": "Спальня одна: This is my bedroom."
       },
       {
        "t": "teddy bear",
        "why": "Мишка один: This is my teddy bear."
       },
       {
        "t": "cars",
        "ok": true,
        "why": "Машинок много (car*s*). Про них говорим *These are* my cars."
       }
      ],
      "why": "После *This is* — один: brother, bedroom, teddy bear."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В гостях у Ларри",
   "say": "Выбери, что сказать.",
   "hint": "Один предмет — *This is*. Много предметов — *These are*.",
   "items": [
    {
     "names": [
      "Larry",
      "Chuckles"
     ],
     "scene": "Чаклз пришёл в гости. Ларри показывает ему свою комнату.",
     "lines": [
      {
       "who": 0,
       "t": "Come in, Chuckles! ___ my bedroom.",
       "opts": [
        {
         "t": "This is",
         "ok": true,
         "why": "Комната одна — *This is* my bedroom."
        },
        {
         "t": "These are",
         "why": "*These are* — когда предметов много. А комната одна — *This is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! It's big!"
      },
      {
       "who": 0,
       "t": "Look! ___ my toy soldiers.",
       "opts": [
        {
         "t": "These are",
         "ok": true,
         "why": "Солдатиков много (soldier*s*) — *These are*."
        },
        {
         "t": "This is",
         "why": "*This is* — про один предмет. А солдатиков много — *These are*."
        },
        {
         "t": "These is",
         "why": "После *these* всегда *are*: these are."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! And ___ my bananas. Yummy!",
       "opts": [
        {
         "t": "these are",
         "ok": true,
         "why": "Бананов много (banana*s*) — *these are*."
        },
        {
         "t": "this is",
         "why": "*this is* — про один предмет. А бананов много — *these are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! ___ my bed. Sit down, Chuckles!",
       "opts": [
        {
         "t": "This is",
         "ok": true,
         "why": "Кровать одна — *This is* my bed."
        },
        {
         "t": "These are",
         "why": "Кровать одна, поэтому не these are, а *This is*."
        },
        {
         "t": "This are",
         "why": "После *this* всегда *is*: this is."
        }
       ]
      }
     ],
     "why": "Одна комната, одна кровать — *This is*. Много солдатиков, много бананов — *These are*.",
     "retry": {
      "names": [
       "Lulu",
       "Grandma"
      ],
      "scene": "Бабушка пришла в гости. Лулу показывает ей свои игрушки.",
      "lines": [
       {
        "who": 0,
        "t": "Grandma, look! ___ my dolls.",
        "opts": [
         {
          "t": "These are",
          "ok": true,
          "why": "Кукол много (doll*s*) — *These are*."
         },
         {
          "t": "This is",
          "why": "*This is* — про один предмет. А кукол много — *These are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "How nice!"
       },
       {
        "who": 0,
        "t": "And ___ my teddy bear.",
        "opts": [
         {
          "t": "this is",
          "ok": true,
          "why": "Мишка один — *this is* my teddy bear."
         },
         {
          "t": "these are",
          "why": "Мишка один, поэтому не these are, а *this is*."
         },
         {
          "t": "this are",
          "why": "После *this* всегда *is*: this is."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lulu, ___ a present for you!",
        "opts": [
         {
          "t": "this is",
          "ok": true,
          "why": "Подарок один (*a* present) — *this is*."
         },
         {
          "t": "these are",
          "why": "Подарок один (*a* present), поэтому *this is*."
         },
         {
          "t": "these is",
          "why": "После *these* всегда *are*. А подарок один — *this is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thank you, Grandma!"
       }
      ],
      "why": "Один мишка, один подарок — *this is*. Много кукол — *these are*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Один или много? Разложи",
   "say": "Что скажем: *This is* … или *These are* …?",
   "hint": "Посмотри на конец слова. Один предмет — *This is*. Много предметов (на конце *-s*) — *These are*.",
   "items": [
    {
     "cols": [
      "*This is* …",
      "*These are* …"
     ],
     "why": "Один — *This is*. Много — *These are*.",
     "cards": [
      {
       "t": "my doll",
       "c": 0,
       "why": "Кукла одна — *This is* my doll."
      },
      {
       "t": "my cars",
       "c": 1,
       "why": "Машинок много (car*s*) — *These are* my cars."
      },
      {
       "t": "my sister",
       "c": 0,
       "why": "Сестра одна — *This is* my sister."
      },
      {
       "t": "my balls",
       "c": 1,
       "why": "Мячей много (ball*s*) — *These are* my balls."
      },
      {
       "t": "my teddy bear",
       "c": 0,
       "why": "Мишка один — *This is* my teddy bear."
      },
      {
       "t": "my toy soldiers",
       "c": 1,
       "why": "Солдатиков много (soldier*s*) — *These are* my toy soldiers."
      }
     ],
     "retry": {
      "cols": [
       "*This is* …",
       "*These are* …"
      ],
      "why": "Один — *This is*. Много — *These are*.",
      "cards": [
       {
        "t": "my ball",
        "c": 0,
        "why": "Мяч один — *This is* my ball."
       },
       {
        "t": "my dolls",
        "c": 1,
        "why": "Кукол много (doll*s*) — *These are* my dolls."
       },
       {
        "t": "my brother",
        "c": 0,
        "why": "Брат один — *This is* my brother."
       },
       {
        "t": "my teddy bears",
        "c": 1,
        "why": "Мишек много (bear*s*) — *These are* my teddy bears."
       },
       {
        "t": "my house",
        "c": 0,
        "why": "Дом один — *This is* my house."
       },
       {
        "t": "my books",
        "c": 1,
        "why": "Книг много (book*s*) — *These are* my books."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Ларри и Лулу показывают и рассказывают. Всё ли они сказали правильно?",
   "hint": "*This* — всегда с *is*, про один предмет. *These* — всегда с *are*, про много предметов.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "This is my toy dog.",
       "ok": true,
       "why": "Собачка одна — *This is*. Всё верно.",
       "brief": "Один — *This is*."
      },
      {
       "s": "This is my cars.",
       "ok": false,
       "why": "car*s* — их много. Нужно: *These are* my cars.",
       "brief": "Много — *These are*."
      },
      {
       "s": "These are my dolls.",
       "ok": true,
       "why": "Кукол много (doll*s*) — *These are*. Всё верно.",
       "brief": "Много — *These are*."
      },
      {
       "s": "These are my ball.",
       "ok": false,
       "why": "Мяч один (ball без *-s*). Нужно: *This is* my ball.",
       "brief": "Один — *This is*."
      },
      {
       "s": "These is my books.",
       "ok": false,
       "why": "После *these* всегда *are*: These are my books.",
       "brief": "*these* — с *are*."
      },
      {
       "s": "This is my friend Chuckles.",
       "ok": true,
       "why": "Друг один — *This is*. Всё верно.",
       "brief": "Один — *This is*."
      }
     ],
     "why": "Один — *This is*. Много — *These are*. Пары не путаем: *this is*, *these are*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "These are my toy soldiers.",
        "ok": true,
        "why": "Солдатиков много — *These are*. Всё верно.",
        "brief": "Много — *These are*."
       },
       {
        "s": "This is my dolls.",
        "ok": false,
        "why": "doll*s* — их много. Нужно: *These are* my dolls.",
        "brief": "Много — *These are*."
       },
       {
        "s": "This is my ballerina.",
        "ok": true,
        "why": "Балерина одна — *This is*. Всё верно.",
        "brief": "Один — *This is*."
       },
       {
        "s": "These are my bed.",
        "ok": false,
        "why": "Кровать одна (bed без *-s*). Нужно: *This is* my bed.",
        "brief": "Один — *This is*."
       },
       {
        "s": "This are my chair.",
        "ok": false,
        "why": "После *this* всегда *is*: This is my chair.",
        "brief": "*this* — с *is*."
       },
       {
        "s": "These are my books.",
        "ok": true,
        "why": "Книг много (book*s*) — *These are*. Всё верно.",
        "brief": "Много — *These are*."
       }
      ],
      "why": "Один — *This is*. Много — *These are*. Пары не путаем: *this is*, *these are*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала *this* или *these*, потом *is* или *are*, потом *my* и предмет. Одно лишнее слово не понадобится.",
   "items": [
    {
     "ru": "Это мои куклы.",
     "words": [
      "these",
      "are",
      "my",
      "dolls"
     ],
     "extra": [
      "is"
     ],
     "answer": "These are my dolls.",
     "why": "Кукол много (doll*s*) — *These are*.",
     "wrong": [
      {
       "a": "are these my dolls",
       "why": "Так получился вопрос. А нам нужно просто сказать «Это …», без вопроса. Правильно: These are my dolls."
      }
     ],
     "extraWhy": {
      "is": "Кукол много, поэтому не *is*, а *are*: These are my dolls."
     },
     "retry": {
      "ru": "Это мои мячи.",
      "words": [
       "these",
       "are",
       "my",
       "balls"
      ],
      "extra": [
       "is"
      ],
      "answer": "These are my balls.",
      "why": "Мячей много (ball*s*) — *These are*.",
      "wrong": [
       {
        "a": "are these my balls",
        "why": "Так получился вопрос. А нам нужно просто сказать «Это …», без вопроса. Правильно: These are my balls."
       }
      ],
      "extraWhy": {
       "is": "Мячей много, поэтому не *is*, а *are*: These are my balls."
      }
     }
    },
    {
     "ru": "Это мой плюшевый мишка.",
     "words": [
      "this",
      "is",
      "my",
      "teddy bear"
     ],
     "extra": [
      "are"
     ],
     "answer": "This is my teddy bear.",
     "why": "Мишка один — *This is*.",
     "wrong": [
      {
       "a": "is this my teddy bear",
       "why": "Так получился вопрос. А нам нужно просто сказать «Это …», без вопроса. Правильно: This is my teddy bear."
      }
     ],
     "extraWhy": {
      "are": "Мишка один, а после *this* всегда *is*: This is my teddy bear."
     },
     "retry": {
      "ru": "Это мой игрушечный солдатик.",
      "words": [
       "this",
       "is",
       "my",
       "toy soldier"
      ],
      "extra": [
       "are"
      ],
      "answer": "This is my toy soldier.",
      "why": "Солдатик один — *This is*.",
      "wrong": [
       {
        "a": "is this my toy soldier",
        "why": "Так получился вопрос. А нам нужно просто сказать «Это …», без вопроса. Правильно: This is my toy soldier."
       }
      ],
      "extraWhy": {
       "are": "Солдатик один, а после *this* всегда *is*: This is my toy soldier."
      }
     }
    },
    {
     "ru": "Это моя сестра Лулу.",
     "words": [
      "this",
      "is",
      "my",
      "sister",
      "Lulu"
     ],
     "extra": [
      "these"
     ],
     "answer": "This is my sister Lulu.",
     "alt": [
      "This is Lulu, my sister."
     ],
     "why": "Сестра одна — *This is*.",
     "wrong": [
      {
       "a": "is this my sister Lulu",
       "why": "Так получился вопрос. А нам нужно просто сказать «Это …», без вопроса. Правильно: This is my sister Lulu."
      },
      {
       "a": "Lulu this is my sister",
       "why": "Так получилось «Лулу, это моя сестра» — будто ты говоришь с Лулу. А нужно: This is my sister Lulu."
      }
     ],
     "extraWhy": {
      "these": "Сестра одна — *this*, а не these: This is my sister Lulu."
     },
     "retry": {
      "ru": "Это мой брат Ларри.",
      "words": [
       "this",
       "is",
       "my",
       "brother",
       "Larry"
      ],
      "extra": [
       "these"
      ],
      "answer": "This is my brother Larry.",
      "alt": [
       "This is Larry, my brother."
      ],
      "why": "Брат один — *This is*.",
      "wrong": [
       {
        "a": "is this my brother Larry",
        "why": "Так получился вопрос. А нам нужно просто сказать «Это …», без вопроса. Правильно: This is my brother Larry."
       },
       {
        "a": "Larry this is my brother",
        "why": "Так получилось «Ларри, это мой брат» — будто ты говоришь с Ларри. А нужно: This is my brother Larry."
       }
      ],
      "extraWhy": {
       "these": "Брат один — *this*, а не these: This is my brother Larry."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Исправь Лулу",
   "say": "Лулу рассказывает про свою комнату, но иногда путается.",
   "hint": "Посмотри на предмет в конце предложения: он один или их много? Один — *This*, много — *These*.",
   "items": [
    {
     "task": "Нажми на все *This* и *These*, которые стоят неправильно.",
     "text": "This is my bedroom. These is my bed. These are my dolls. This are my teddy bears.",
     "ok": [
      4,
      12
     ],
     "notes": {
      "0": "Комната одна — *This* стоит правильно.",
      "4": "Кровать одна (*is* my bed) — нужно *This*: This is my bed.",
      "8": "Кукол много — *These* стоит правильно.",
      "12": "Мишек много (*are* my teddy bears) — нужно *These*: These are my teddy bears."
     },
     "why": "Один — *This is*. Много — *These are*.",
     "retry": {
      "task": "Нажми на все *This* и *These*, которые стоят неправильно.",
      "text": "This is my toy box. This are my cars. This is my ball. These is my toy dog.",
      "ok": [
       5,
       13
      ],
      "notes": {
       "0": "Коробка одна — *This* стоит правильно.",
       "5": "Машинок много (*are* my cars) — нужно *These*: These are my cars.",
       "9": "Мяч один — *This* стоит правильно.",
       "13": "Собачка одна (*is* my toy dog) — нужно *This*: This is my toy dog."
      },
      "why": "Один — *This is*. Много — *These are*."
     }
    }
   ]
  }
 ]
};
