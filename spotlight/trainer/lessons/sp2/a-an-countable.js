/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-a-an-countable",
 "grade": 2,
 "group": "7-9",
 "module": "Module 1 · My Home!",
 "topic": "a/an",
 "title": "a — один предмет",
 "memo": {
  "rule": "{g:a} ставим, только когда предмет *один* и его можно посчитать. По-русски a не переводим.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{b:Один} предмет\n→ {g:a}",
     "It's {g:a} bed.\nЭто кровать."
    ],
    [
     "{o:Много} предметов\n→ {r:без a}",
     "I've got two doll{o:s}.\nУ меня две куклы."
    ],
    [
     "Молоко, сок, сыр\n→ {r:без a}",
     "I like milk.\nЯ люблю молоко."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Chuckles has got a bananas.",
    "good": "Chuckles has got bananas.",
    "why": "Бананов много — без a."
   },
   {
    "bad": "I've got a two dolls.",
    "good": "I've got two dolls.",
    "why": "Кукол две — без a."
   },
   {
    "bad": "I like a milk.",
    "good": "I like milk.",
    "why": "Молоко штуками не считают — без a."
   }
  ],
  "remember": "Спроси себя: предмет *один* и его можно посчитать — «один, два, три»? Тогда {g:a}. Если нет — a не ставим.",
  "note": "Слово начинается с a, e, i, o, u — вместо a говорим {g:an}: {g:an} apple. Но яблок много — apple{o:s}, без an.",
  "examples": [
   {
    "en": "It's a radio.",
    "ru": "Это радио."
   },
   {
    "en": "I've got a red chair.",
    "ru": "У меня есть красный стул."
   },
   {
    "en": "I've got two dolls.",
    "ru": "У меня две куклы."
   },
   {
    "en": "Chuckles likes bananas.",
    "ru": "Чаклз любит бананы."
   },
   {
    "en": "I like milk.",
    "ru": "Я люблю молоко."
   }
  ]
 },
 "exercises": [
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Один предмет — *a*. Много предметов или то, что не посчитать штуками (молоко, сок, сыр), — без a.",
   "items": [
    {
     "ru": "Это стол.",
     "words": [
      "It's",
      "a",
      "table"
     ],
     "extra": [
      "tables"
     ],
     "answer": "It's a table.",
     "why": "Стол один — *a* table.",
     "extraWhy": {
      "tables": "tables — это много столов. А стол один — *a* table."
     },
     "retry": {
      "ru": "Это кровать.",
      "words": [
       "It's",
       "a",
       "bed"
      ],
      "extra": [
       "beds"
      ],
      "answer": "It's a bed.",
      "why": "Кровать одна — *a* bed.",
      "extraWhy": {
       "beds": "beds — это много кроватей. А кровать одна — *a* bed."
      }
     }
    },
    {
     "ru": "У меня три мяча.",
     "words": [
      "I've",
      "got",
      "three",
      "balls"
     ],
     "extra": [
      "a"
     ],
     "answer": "I've got three balls.",
     "why": "Мячей три — без a: three balls.",
     "extraWhy": {
      "a": "Мячей три — a не нужно. a — только для одного предмета."
     },
     "retry": {
      "ru": "У меня две куклы.",
      "words": [
       "I've",
       "got",
       "two",
       "dolls"
      ],
      "extra": [
       "a"
      ],
      "answer": "I've got two dolls.",
      "why": "Кукол две — без a: two dolls.",
      "extraWhy": {
       "a": "Кукол две — a не нужно. a — только для одного предмета."
      }
     }
    },
    {
     "ru": "Я люблю молоко.",
     "words": [
      "I",
      "like",
      "milk"
     ],
     "extra": [
      "a"
     ],
     "answer": "I like milk.",
     "why": "Молоко не посчитать штуками — без a: I like milk.",
     "extraWhy": {
      "a": "Молоко не посчитать штуками — a не нужно."
     },
     "retry": {
      "ru": "Я люблю сыр.",
      "words": [
       "I",
       "like",
       "cheese"
      ],
      "extra": [
       "a"
      ],
      "answer": "I like cheese.",
      "why": "Сыр по-английски штуками не считают — без a: I like cheese.",
      "extraWhy": {
       "a": "Сыр по-английски штуками не считают — a не нужно."
      }
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С a или без a?",
   "say": "Разложи слова по столбикам.",
   "hint": "Один предмет — *a*. Много предметов или то, что не посчитать штуками (молоко, сок, сыр), — без a.",
   "items": [
    {
     "cols": [
      "*a* — один предмет",
      "без *a*"
     ],
     "why": "*a* — только перед одним предметом. Много предметов и то, что не посчитать штуками, — без a.",
     "cards": [
      {
       "t": "chair",
       "c": 0,
       "why": "Стул один — *a* chair."
      },
      {
       "t": "radio",
       "c": 0,
       "why": "Радио одно — *a* radio."
      },
      {
       "t": "table",
       "c": 0,
       "why": "Стол один — *a* table."
      },
      {
       "t": "house",
       "c": 0,
       "why": "Дом один — *a* house."
      },
      {
       "t": "chairs",
       "c": 1,
       "why": "Стульев много — без a: chairs."
      },
      {
       "t": "beds",
       "c": 1,
       "why": "Кроватей много — без a: beds."
      },
      {
       "t": "milk",
       "c": 1,
       "why": "Молоко не посчитать штуками — без a: milk."
      },
      {
       "t": "juice",
       "c": 1,
       "why": "Сок не посчитать штуками — без a: juice."
      }
     ],
     "retry": {
      "cols": [
       "*a* — один предмет",
       "без *a*"
      ],
      "why": "*a* — только перед одним предметом. Много предметов и то, что не посчитать штуками, — без a.",
      "cards": [
       {
        "t": "bed",
        "c": 0,
        "why": "Кровать одна — *a* bed."
       },
       {
        "t": "doll",
        "c": 0,
        "why": "Кукла одна — *a* doll."
       },
       {
        "t": "ball",
        "c": 0,
        "why": "Мяч один — *a* ball."
       },
       {
        "t": "teddy bear",
        "c": 0,
        "why": "Мишка один — *a* teddy bear."
       },
       {
        "t": "dolls",
        "c": 1,
        "why": "Кукол много — без a: dolls."
       },
       {
        "t": "balls",
        "c": 1,
        "why": "Мячей много — без a: balls."
       },
       {
        "t": "cheese",
        "c": 1,
        "why": "Сыр по-английски штуками не считают — без a: cheese."
       },
       {
        "t": "milk",
        "c": 1,
        "why": "Молоко не посчитать штуками — без a: milk."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что это, Ларри?",
   "say": "Выбери ответ для каждого пропуска.",
   "hint": "Один предмет — *a*. Много предметов или то, что не посчитать штуками (молоко, сок, сыр), — без a.",
   "items": [
    {
     "names": [
      "Grandpa",
      "Larry"
     ],
     "scene": "Ларри показывает дедушке свою комнату.",
     "lines": [
      {
       "who": 0,
       "t": "What's this, Larry?"
      },
      {
       "who": 1,
       "t": "It's ___!",
       "opts": [
        {
         "t": "a radio",
         "ok": true,
         "why": "Радио одно — *a* radio."
        },
        {
         "t": "radio",
         "why": "Предмет один — перед ним нужно *a*: a radio."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what are these?"
      },
      {
       "who": 1,
       "t": "They're ___.",
       "opts": [
        {
         "t": "chairs",
         "ok": true,
         "why": "Стульев много — без a: chairs."
        },
        {
         "t": "a chairs",
         "why": "*a* — только для одного предмета. Стульев много — a не нужно: chairs."
        },
        {
         "t": "a chair",
         "why": "a chair — это один стул. А дедушка спрашивает про много (these) — chairs."
        }
       ]
      },
      {
       "who": 0,
       "t": "Larry, can I have ___, please?",
       "opts": [
        {
         "t": "a banana",
         "ok": true,
         "why": "Банан один — *a* banana."
        },
        {
         "t": "banana",
         "why": "Банан один — перед ним нужно *a*: a banana."
        },
        {
         "t": "a bananas",
         "why": "Или один банан — *a banana*, или много — bananas. A bananas — так нельзя."
        }
       ]
      },
      {
       "who": 1,
       "t": "Here you are, Grandpa!"
      }
     ],
     "why": "Один предмет — *a*: a radio, a banana. Много — без a: chairs.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн и Лулу на кухне.",
      "lines": [
       {
        "who": 0,
        "t": "What's this, Lulu?"
       },
       {
        "who": 1,
        "t": "It's ___!",
        "opts": [
         {
          "t": "a table",
          "ok": true,
          "why": "Стол один — *a* table."
         },
         {
          "t": "table",
          "why": "Предмет один — перед ним нужно *a*: a table."
         }
        ]
       },
       {
        "who": 0,
        "t": "And what are these?"
       },
       {
        "who": 1,
        "t": "They're ___.",
        "opts": [
         {
          "t": "apples",
          "ok": true,
          "why": "Яблок много — без an: apples."
         },
         {
          "t": "an apples",
          "why": "*an* — тоже только для одного предмета. Яблок много — an не нужно: apples."
         },
         {
          "t": "an apple",
          "why": "an apple — это одно яблоко. А няня спрашивает про много (these) — apples."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you like juice, Lulu?"
       },
       {
        "who": 1,
        "t": "No, I don't. I like ___!",
        "opts": [
         {
          "t": "milk",
          "ok": true,
          "why": "Молоко не посчитать штуками — без a: milk."
         },
         {
          "t": "a milk",
          "why": "Молоко не посчитать штуками — a не нужно: I like milk."
         }
        ]
       }
      ],
      "why": "Один предмет — *a*: a table. Много — без a: apples. Молоко не посчитать штуками — без a: milk."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Где a лишнее?",
   "say": "В одной карточке a стоит неправильно. Найди её.",
   "hint": "*a* — только перед одним предметом, который можно посчитать.",
   "items": [
    {
     "q": "Где a лишнее?",
     "cards": [
      {
       "t": "a bed",
       "why": "Кровать одна — *a* bed. Верно."
      },
      {
       "t": "a radio",
       "why": "Радио одно — *a* radio. Верно."
      },
      {
       "t": "a chairs",
       "ok": true,
       "why": "Стульев много — a не нужно: chairs. Тут a лишнее."
      },
      {
       "t": "a table",
       "why": "Стол один — *a* table. Верно."
      }
     ],
     "why": "*a* — только перед одним предметом: a bed. Много — без a: chairs.",
     "retry": {
      "q": "Где a лишнее?",
      "cards": [
       {
        "t": "a doll",
        "why": "Кукла одна — *a* doll. Верно."
       },
       {
        "t": "a dolls",
        "ok": true,
        "why": "Кукол много — a не нужно: dolls. Тут a лишнее."
       },
       {
        "t": "a ball",
        "why": "Мяч один — *a* ball. Верно."
       },
       {
        "t": "a teddy bear",
        "why": "Мишка один — *a* teddy bear. Верно."
       }
      ],
      "why": "*a* — только перед одним предметом: a doll. Много — без a: dolls."
     }
    },
    {
     "q": "Где a лишнее?",
     "cards": [
      {
       "t": "Have a banana!",
       "why": "Банан один — *a* banana. Верно."
      },
      {
       "t": "Have a sandwich!",
       "why": "Бутерброд один — *a* sandwich. Верно."
      },
      {
       "t": "Have a burger!",
       "why": "Бургер один — *a* burger. Верно."
      },
      {
       "t": "Have a milk!",
       "ok": true,
       "why": "Молоко не посчитать штуками — a не нужно. Тут a лишнее."
      }
     ],
     "why": "*a* — перед одним предметом, который можно посчитать: a banana. Молоко штуками не посчитать — без a.",
     "retry": {
      "q": "Где a лишнее?",
      "cards": [
       {
        "t": "Have a cheese!",
        "ok": true,
        "why": "Сыр по-английски штуками не считают — a не нужно. Тут a лишнее."
       },
       {
        "t": "Have a banana!",
        "why": "Банан один — *a* banana. Верно."
       },
       {
        "t": "Have an apple!",
        "why": "Яблоко одно — *an* apple. Верно."
       },
       {
        "t": "Have a sandwich!",
        "why": "Бутерброд один — *a* sandwich. Верно."
       }
      ],
      "why": "*a/an* — перед одним предметом, который можно посчитать: an apple. Сыр штуками не считают — без a."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди лишние a",
   "hint": "Один предмет — *a*. Много предметов или то, что не посчитать штуками (молоко, сок, сыр), — без a.",
   "items": [
    {
     "task": "Нажми на каждое *a*, которое тут лишнее.",
     "text": "Larry has got a ball and a cars. Lulu has got a teddy bear. Chuckles likes a bananas and a milk.",
     "ok": [
      6,
      16,
      19
     ],
     "notes": {
      "3": "Мяч один — *a* ball. Тут a на месте.",
      "6": "Машинок много — a не нужно: cars.",
      "11": "Мишка один — *a* teddy bear. Тут a на месте.",
      "16": "Бананов много — a не нужно: bananas.",
      "19": "Молоко не посчитать штуками — a не нужно: milk."
     },
     "why": "*a* — только перед одним предметом. Много предметов (cars, bananas) и то, что не посчитать (milk), — без a.",
     "retry": {
      "task": "Нажми на каждое *a*, которое тут лишнее.",
      "text": "Lulu has got a doll and a balls. Larry has got a red chair. Grandpa likes a juice and a burgers.",
      "ok": [
       6,
       16,
       19
      ],
      "notes": {
       "3": "Кукла одна — *a* doll. Тут a на месте.",
       "6": "Мячей много — a не нужно: balls.",
       "11": "Стул один — *a* red chair. Тут a на месте.",
       "16": "Сок не посчитать штуками — a не нужно: juice.",
       "19": "Бургеров много — a не нужно: burgers."
      },
      "why": "*a* — только перед одним предметом. Много предметов (balls, burgers) и то, что не посчитать (juice), — без a."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Один предмет — *a*. Много предметов или то, что не посчитать штуками (молоко, сок, сыр), — без a.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "It's a bed.",
       "ok": true,
       "why": "Кровать одна — *a* bed. Всё верно.",
       "brief": "Один предмет — *a*."
      },
      {
       "s": "I've got a two dolls.",
       "ok": false,
       "why": "Кукол две — a не нужно: I've got two dolls.",
       "brief": "Много — без a."
      },
      {
       "s": "They're chairs.",
       "ok": true,
       "why": "Стульев много — без a: They're chairs. Всё верно.",
       "brief": "Много — без a."
      },
      {
       "s": "I like a milk.",
       "ok": false,
       "why": "Молоко не посчитать штуками — без a: I like milk.",
       "brief": "Молоко — без a."
      },
      {
       "s": "Look! A red chair!",
       "ok": true,
       "why": "Стул один — *a* red chair. Всё верно.",
       "brief": "Один предмет — *a*."
      },
      {
       "s": "Chuckles has got a bananas.",
       "ok": false,
       "why": "Или один банан — *a banana*, или много — *bananas*. A bananas — так нельзя.",
       "brief": "Много — без a."
      }
     ],
     "why": "Один предмет — *a*. Много предметов и то, что не посчитать штуками, — без a.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "It's a radio.",
        "ok": true,
        "why": "Радио одно — *a* radio. Всё верно.",
        "brief": "Один предмет — *a*."
       },
       {
        "s": "I've got a three balls.",
        "ok": false,
        "why": "Мячей три — a не нужно: I've got three balls.",
        "brief": "Много — без a."
       },
       {
        "s": "They're beds.",
        "ok": true,
        "why": "Кроватей много — без a: They're beds. Всё верно.",
        "brief": "Много — без a."
       },
       {
        "s": "Grandma likes a cheese.",
        "ok": false,
        "why": "Сыр по-английски штуками не считают — без a: Grandma likes cheese.",
        "brief": "Сыр — без a."
       },
       {
        "s": "Oh, a yellow table!",
        "ok": true,
        "why": "Стол один — *a* yellow table. Всё верно.",
        "brief": "Один предмет — *a*."
       },
       {
        "s": "Lulu has got a dolls.",
        "ok": false,
        "why": "Или одна кукла — *a doll*, или много — *dolls*. A dolls — так нельзя.",
        "brief": "Много — без a."
       }
      ],
      "why": "Один предмет — *a*. Много предметов и то, что не посчитать штуками, — без a."
     }
    }
   ]
  }
 ]
};
