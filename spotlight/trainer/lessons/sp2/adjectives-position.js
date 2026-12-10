/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-adjectives-position",
 "grade": 2,
 "group": "7-9",
 "module": "Module 1 · My Home!",
 "topic": "Adjectives (before nouns)",
 "title": "a red chair · It's red",
 "memo": {
  "rule": "Слова «какой?» — цвет (red) и размер (big) — стоят *перед* предметом или *после* {b:is}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Перед предметом",
     "a *red* chair\nкрасный стул"
    ],
    [
     "После is",
     "The chair {b:is} *red*.\nСтул красный."
    ],
    [
     "Предмета нет",
     "It's *red*. — {r:без a}\nОн красный."
    ],
    [
     "Размер и цвет",
     "a *small* *black* nose\nмаленький чёрный нос"
    ],
    [
     "Много предметов",
     "*big* eye{o:s} — {r:не bigs}\nбольшие глаза"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "It's a chair red.",
    "good": "It's a red chair.",
    "why": "Цвет — *перед* предметом."
   },
   {
    "bad": "The table green.",
    "good": "The table is green.",
    "why": "Без *is* нельзя."
   },
   {
    "bad": "It's a yellow.",
    "good": "It's yellow.",
    "why": "Предмета нет — a не нужно."
   }
  ],
  "remember": "По-русски «Стул красный» — без «есть», а по-английски {b:is} нужно: The chair {b:is} red.",
  "note": "Два слова «какой?»: сначала *размер*, потом *цвет* — a big red ball.",
  "examples": [
   {
    "en": "Look, Grandma! A yellow table!",
    "ru": "Смотри, бабушка! Жёлтый стол!"
   },
   {
    "en": "The bed is white.",
    "ru": "Кровать белая."
   },
   {
    "en": "What colour is the snake? — It's green.",
    "ru": "Какого цвета змея? — Зелёная."
   },
   {
    "en": "He's got a small black nose.",
    "ru": "У него маленький чёрный нос."
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Какой? Найди слова-признаки",
   "hint": "Ищи цвет (какого цвета?) и размер (большой или маленький?). Сам предмет не нажимай.",
   "items": [
    {
     "task": "Нажми на все слова, которые отвечают на вопрос «какой?» — цвет и размер.",
     "text": "Look! It's a big house. The house is white. Lulu has got a small red chair.",
     "ok": [
      3,
      8,
      13,
      14
     ],
     "notes": {
      "3": "*big* — «большой». Стоит перед предметом: a big house.",
      "4": "house — это сам предмет (дом), а не признак.",
      "8": "*white* — «белый». Стоит после is: The house is white.",
      "13": "*small* — «маленький». Сначала размер…",
      "14": "*red* — «красный». …потом цвет: a small red chair.",
      "15": "chair — это сам предмет (стул), а не признак."
     },
     "why": "Слова «какой?»: big, white, small, red. Они стоят перед предметом или после is.",
     "retry": {
      "task": "Нажми на все слова, которые отвечают на вопрос «какой?» — цвет и размер.",
      "text": "Larry has got a green tree house. It's big. Grandma has got a small brown table.",
      "ok": [
       4,
       8,
       13,
       14
      ],
      "notes": {
       "4": "*green* — «зелёный». Стоит перед предметом: a green tree house.",
       "5": "tree house — это сам предмет (домик на дереве), а не признак.",
       "8": "*big* — «большой». Стоит после It's: It's big.",
       "13": "*small* — «маленький». Сначала размер…",
       "14": "*brown* — «коричневый». …потом цвет: a small brown table.",
       "15": "table — это сам предмет (стол), а не признак."
      },
      "why": "Слова «какой?»: green, big, small, brown. Они стоят перед предметом или после is."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Слово «какой?» стоит *перед* предметом (a red chair) или *после is* (The chair is red). Два признака: сначала размер, потом цвет.",
   "items": [
    {
     "ru": "Это красный стул.",
     "words": [
      "It's",
      "a",
      "red",
      "chair"
     ],
     "answer": "It's a red chair.",
     "why": "Цвет стоит перед предметом: a *red* chair.",
     "wrong": [
      {
       "a": "It's a chair red.",
       "why": "По-английски цвет ставим *перед* предметом: a red chair."
      }
     ],
     "retry": {
      "ru": "Это белая кровать.",
      "words": [
       "It's",
       "a",
       "white",
       "bed"
      ],
      "answer": "It's a white bed.",
      "why": "Цвет стоит перед предметом: a *white* bed.",
      "wrong": [
       {
        "a": "It's a bed white.",
        "why": "По-английски цвет ставим *перед* предметом: a white bed."
       }
      ]
     }
    },
    {
     "ru": "Стол жёлтый.",
     "words": [
      "The",
      "table",
      "is",
      "yellow"
     ],
     "answer": "The table is yellow.",
     "why": "Признак после *is*: The table is yellow. По-русски «есть» не говорим, а is нужно.",
     "wrong": [
      {
       "a": "The yellow table is.",
       "why": "Здесь признак стоит после *is*: The table is yellow."
      }
     ],
     "retry": {
      "ru": "Мяч большой.",
      "words": [
       "The",
       "ball",
       "is",
       "big"
      ],
      "answer": "The ball is big.",
      "why": "Признак после *is*: The ball is big. По-русски «есть» не говорим, а is нужно.",
      "wrong": [
       {
        "a": "The big ball is.",
        "why": "Здесь признак стоит после *is*: The ball is big."
       }
      ]
     }
    },
    {
     "ru": "У него маленький чёрный нос.",
     "words": [
      "He's",
      "got",
      "a",
      "small",
      "black",
      "nose"
     ],
     "answer": "He's got a small black nose.",
     "why": "Сначала размер (small), потом цвет (black), а предмет — в конце.",
     "wrong": [
      {
       "a": "He's got a black small nose.",
       "why": "Сначала размер, потом цвет: a *small black* nose."
      }
     ],
     "retry": {
      "ru": "У неё большой красный мяч.",
      "words": [
       "She's",
       "got",
       "a",
       "big",
       "red",
       "ball"
      ],
      "answer": "She's got a big red ball.",
      "why": "Сначала размер (big), потом цвет (red), а предмет — в конце.",
      "wrong": [
       {
        "a": "She's got a red big ball.",
        "why": "Сначала размер, потом цвет: a *big red* ball."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Слово «какой?» стоит *перед* предметом (a red chair) или *после is* (The chair is red). Признак не меняется и не получает -s.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "It's a red chair.",
       "ok": true,
       "why": "Цвет стоит перед предметом: a *red* chair. Всё верно.",
       "brief": "Цвет — перед предметом."
      },
      {
       "s": "It's a chair red.",
       "ok": false,
       "why": "Цвет ставим *перед* предметом: It's a *red chair*.",
       "brief": "Цвет — перед предметом."
      },
      {
       "s": "The bed is white.",
       "ok": true,
       "why": "Признак после *is*: The bed is white. Всё верно.",
       "brief": "Признак — после *is*."
      },
      {
       "s": "The table green.",
       "ok": false,
       "why": "Пропущено *is*: The table *is* green.",
       "brief": "Без *is* нельзя."
      },
      {
       "s": "He's got bigs eyes.",
       "ok": false,
       "why": "Слово-признак не меняется: He's got *big* eyes, без -s.",
       "brief": "big eyes — без -s."
      },
      {
       "s": "He's got a small black nose.",
       "ok": true,
       "why": "Сначала размер, потом цвет: a *small black* nose. Всё верно.",
       "brief": "Размер, потом цвет."
      }
     ],
     "why": "Признак — перед предметом (a red chair) или после is (The bed is white). Он не меняется: big eyes.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Look! A green tree house!",
        "ok": true,
        "why": "Цвет стоит перед предметом: a *green* tree house. Всё верно.",
        "brief": "Цвет — перед предметом."
       },
       {
        "s": "Look! A house big!",
        "ok": false,
        "why": "Размер ставим *перед* предметом: A *big house*!",
        "brief": "Размер — перед предметом."
       },
       {
        "s": "The chair is yellow.",
        "ok": true,
        "why": "Признак после *is*: The chair is yellow. Всё верно.",
        "brief": "Признак — после *is*."
       },
       {
        "s": "The ball small.",
        "ok": false,
        "why": "Пропущено *is*: The ball *is* small.",
        "brief": "Без *is* нельзя."
       },
       {
        "s": "She's got blues eyes.",
        "ok": false,
        "why": "Слово-признак не меняется: She's got *blue* eyes, без -s.",
        "brief": "blue eyes — без -s."
       },
       {
        "s": "It's a big red ball.",
        "ok": true,
        "why": "Сначала размер, потом цвет: a *big red* ball. Всё верно.",
        "brief": "Размер, потом цвет."
       }
      ],
      "why": "Признак — перед предметом (a big house) или после is (The chair is yellow). Он не меняется: blue eyes."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини",
   "say": "Соедини русскую фразу с английской.",
   "hint": "Признак *перед* предметом — это «какой предмет» (красный стул). Признак *после is* — целое предложение (Стул красный.).",
   "items": [
    {
     "pairs": [
      {
       "l": "жёлтый стол",
       "r": "a yellow table",
       "why": "Цвет — перед предметом: a *yellow* table."
      },
      {
       "l": "Стол жёлтый.",
       "r": "The table is yellow.",
       "why": "Цвет — после is: The table *is yellow*."
      },
      {
       "l": "большой дом",
       "r": "a big house",
       "why": "Размер — перед предметом: a *big* house."
      },
      {
       "l": "Дом большой.",
       "r": "The house is big.",
       "why": "Размер — после is: The house *is big*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "белая кровать",
        "r": "a white bed",
        "why": "Цвет — перед предметом: a *white* bed."
       },
       {
        "l": "Кровать белая.",
        "r": "The bed is white.",
        "why": "Цвет — после is: The bed *is white*."
       },
       {
        "l": "маленький мяч",
        "r": "a small ball",
        "why": "Размер — перед предметом: a *small* ball."
       },
       {
        "l": "Мяч маленький.",
        "r": "The ball is small.",
        "why": "Размер — после is: The ball *is small*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "say": "Одна карточка составлена неправильно.",
   "hint": "Признак — *перед* предметом (a red ball) или *после is* (It's red). Если предмета после признака нет — a не ставим.",
   "items": [
    {
     "q": "Какая карточка с ошибкой?",
     "cards": [
      {
       "t": "a red ball",
       "why": "Цвет перед предметом — *a red ball*. Верно."
      },
      {
       "t": "a big doll",
       "why": "Размер перед предметом — *a big doll*. Верно."
      },
      {
       "t": "a table brown",
       "ok": true,
       "why": "Цвет ставим *перед* предметом: a *brown table*. Тут ошибка."
      },
      {
       "t": "a green bed",
       "why": "Цвет перед предметом — *a green bed*. Верно."
      }
     ],
     "why": "Признак стоит перед предметом: a brown table, a red ball.",
     "retry": {
      "q": "Какая карточка с ошибкой?",
      "cards": [
       {
        "t": "a white chair",
        "why": "Цвет перед предметом — *a white chair*. Верно."
       },
       {
        "t": "a ball blue",
        "ok": true,
        "why": "Цвет ставим *перед* предметом: a *blue ball*. Тут ошибка."
       },
       {
        "t": "a small house",
        "why": "Размер перед предметом — *a small house*. Верно."
       },
       {
        "t": "a yellow radio",
        "why": "Цвет перед предметом — *a yellow radio*. Верно."
       }
      ],
      "why": "Признак стоит перед предметом: a blue ball, a white chair."
     }
    },
    {
     "q": "Какая карточка с ошибкой?",
     "cards": [
      {
       "t": "It's red.",
       "why": "Предмета нет — просто *It's red.* Верно."
      },
      {
       "t": "It's a yellow.",
       "ok": true,
       "why": "После a должен быть предмет: It's a yellow table. А без предмета — просто *It's yellow.* Тут ошибка."
      },
      {
       "t": "It's big.",
       "why": "Предмета нет — просто *It's big.* Верно."
      },
      {
       "t": "It's small.",
       "why": "Предмета нет — просто *It's small.* Верно."
      }
     ],
     "why": "Если после признака нет предмета, a не ставим: It's yellow. С предметом — It's a yellow table.",
     "retry": {
      "q": "Какая карточка с ошибкой?",
      "cards": [
       {
        "t": "It's green.",
        "why": "Предмета нет — просто *It's green.* Верно."
       },
       {
        "t": "It's brown.",
        "why": "Предмета нет — просто *It's brown.* Верно."
       },
       {
        "t": "It's big.",
        "why": "Предмета нет — просто *It's big.* Верно."
       },
       {
        "t": "It's a small.",
        "ok": true,
        "why": "После a должен быть предмет: It's a small ball. А без предмета — просто *It's small.* Тут ошибка."
       }
      ],
      "why": "Если после признака нет предмета, a не ставим: It's small. С предметом — It's a small ball."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В новом доме",
   "say": "Выбери ответ для каждого пропуска.",
   "hint": "Слово «какой?» стоит *перед* предметом (a red chair) или *после is* (The chair is red). Нет предмета — нет и a.",
   "items": [
    {
     "names": [
      "Lulu",
      "Grandma"
     ],
     "scene": "Лулу показывает бабушке новый дом.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Grandma! ___!",
       "opts": [
        {
         "t": "A yellow table",
         "ok": true,
         "why": "Цвет — перед предметом: a *yellow table*."
        },
        {
         "t": "A table yellow",
         "why": "По-английски цвет ставим перед предметом: a *yellow table*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What colour is the bed?"
      },
      {
       "who": 0,
       "t": "It's ___.",
       "opts": [
        {
         "t": "white",
         "ok": true,
         "why": "После It's предмета нет — просто *white*: It's white."
        },
        {
         "t": "a white",
         "why": "После a должен быть предмет (a white bed). Тут предмета нет — просто *It's white.*"
        }
       ]
      },
      {
       "who": 1,
       "t": "And your chair?"
      },
      {
       "who": 0,
       "t": "My chair ___.",
       "opts": [
        {
         "t": "is red",
         "ok": true,
         "why": "Признак после предмета — с *is*: My chair is red."
        },
        {
         "t": "red",
         "why": "Без is нельзя: My chair *is* red. По-русски «есть» не говорим, а по-английски is нужно."
        },
        {
         "t": "is a red",
         "why": "После a нужен предмет. Тут его нет — просто *is red*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, a red chair! I like it!"
      }
     ],
     "why": "Признак — перед предметом (a yellow table) или после is (My chair is red). Нет предмета — нет и a: It's white.",
     "retry": {
      "names": [
       "Larry",
       "Grandpa"
      ],
      "scene": "Ларри показывает дедушке свои игрушки.",
      "lines": [
       {
        "who": 0,
        "t": "Look, Grandpa! ___!",
        "opts": [
         {
          "t": "A big ball",
          "ok": true,
          "why": "Размер — перед предметом: a *big ball*."
         },
         {
          "t": "A ball big",
          "why": "По-английски размер ставим перед предметом: a *big ball*."
         }
        ]
       },
       {
        "who": 1,
        "t": "What colour is it?"
       },
       {
        "who": 0,
        "t": "It's ___.",
        "opts": [
         {
          "t": "blue",
          "ok": true,
          "why": "После It's предмета нет — просто *blue*: It's blue."
         },
         {
          "t": "a blue",
          "why": "После a должен быть предмет (a blue ball). Тут предмета нет — просто *It's blue.*"
         }
        ]
       },
       {
        "who": 1,
        "t": "And your teddy bear?"
       },
       {
        "who": 0,
        "t": "My teddy bear ___.",
        "opts": [
         {
          "t": "is small",
          "ok": true,
          "why": "Признак после предмета — с *is*: My teddy bear is small."
         },
         {
          "t": "small",
          "why": "Без is нельзя: My teddy bear *is* small. По-русски «есть» не говорим, а по-английски is нужно."
         },
         {
          "t": "is a small",
          "why": "После a нужен предмет. Тут его нет — просто *is small*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, a small teddy bear! I like it!"
       }
      ],
      "why": "Признак — перед предметом (a big ball) или после is (My teddy bear is small). Нет предмета — нет и a: It's blue."
     }
    }
   ]
  }
 ]
};
