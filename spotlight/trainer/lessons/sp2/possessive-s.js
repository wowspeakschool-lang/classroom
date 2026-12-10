/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-possessive-s",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "Possessive case ('s)",
 "title": "Larry's ball: 's",
 "video": "7+/video1810923529.mp4",
 "memo": {
  "rule": "Хотим сказать, *чей* предмет? К хозяину добавляем {p:'s}: Larry{p:'s} ball — мяч Ларри.",
  "table": {
   "head": [
    "Хозяин",
    "Чей предмет?"
   ],
   "rows": [
    [
     "Larry\nЛарри",
     "*Larry{p:'s}* ball\nмяч Ларри"
    ],
    [
     "Lulu\nЛулу",
     "*Lulu{p:'s}* doll\nкукла Лулу"
    ],
    [
     "Nanny\nНэнни",
     "*Nanny{p:'s}* favourite food\nлюбимая еда Нэнни"
    ],
    [
     "Mummy\nмама",
     "*Mummy{p:'s}* cake\nмамин торт"
    ],
    [
     "Grandpa\nдедушка",
     "*Grandpa{p:'s}* chair\nдедушкин стул"
    ]
   ]
  },
  "tables": [
   {
    "title": "Чей? или просто много?",
    "head": [
     "",
     "Пример",
     "Апостроф {p:'}"
    ],
    "rows": [
     [
      "Чей?",
      "Lulu{p:'s} cake\nторт Лулу",
      "{g:нужен}"
     ],
     [
      "Много",
      "three cake{o:s}\nтри торта",
      "{r:не нужен}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Larrys ball",
    "good": "Larry's ball",
    "why": "Потерялся апостроф: *'s*."
   },
   {
    "bad": "ball Larry's",
    "good": "Larry's ball",
    "why": "Сначала хозяин, потом предмет."
   },
   {
    "bad": "Mummy cake",
    "good": "Mummy's cake",
    "why": "Без *'s* непонятно, чей торт."
   }
  ],
  "remember": "Сначала *хозяин* с {p:'s}, потом *предмет*. По-русски наоборот: мяч Ларри → *Larry{p:'s} ball*.",
  "examples": [
   {
    "en": "This is Lulu's doll.",
    "ru": "Это кукла Лулу."
   },
   {
    "en": "Larry's ball is red.",
    "ru": "Мяч Ларри красный."
   },
   {
    "en": "Nanny's favourite food is chocolate.",
    "ru": "Любимая еда Нэнни — шоколад."
   },
   {
    "en": "Grandma's cake is yummy!",
    "ru": "Бабушкин торт очень вкусный!"
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "День рождения Лулу",
   "say": "Выбери, что сказать.",
   "hint": "Чей предмет? К хозяину добавляем *'s* (апостроф и s), и хозяин стоит первым.",
   "items": [
    {
     "names": [
      "Grandpa",
      "Larry"
     ],
     "scene": "У Лулу день рождения. Дедушка и Ларри смотрят на подарки и угощения.",
     "lines": [
      {
       "who": 0,
       "t": "Look, Larry! This is ___ present for Lulu.",
       "opts": [
        {
         "t": "Grandma's",
         "ok": true,
         "why": "Подарок бабушки — *Grandma's* present."
        },
        {
         "t": "Grandma",
         "why": "Без *'s* непонятно, чей подарок. Нужно *Grandma's* present."
        },
        {
         "t": "Grandmas",
         "why": "Потерялся апостроф! Нужно *Grandma's*: апостроф и s."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! It's a big teddy bear!"
      },
      {
       "who": 0,
       "t": "And this is ___.",
       "opts": [
        {
         "t": "Mummy's cake",
         "ok": true,
         "why": "Мамин торт — *Mummy's cake*: сначала хозяин, потом предмет."
        },
        {
         "t": "cake Mummy's",
         "why": "Сначала хозяин (*Mummy's*), потом предмет (*cake*): Mummy's cake."
        },
        {
         "t": "Mummy cake",
         "why": "Без *'s* непонятно, чей торт. Нужно *Mummy's* cake."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yummy! And look — chocolate! It's ___ favourite food.",
       "opts": [
        {
         "t": "Nanny's",
         "ok": true,
         "why": "Любимая еда Нэнни — *Nanny's* favourite food."
        },
        {
         "t": "Nanny",
         "why": "Без *'s* непонятно, чья это любимая еда. Нужно *Nanny's*."
        },
        {
         "t": "Nannys",
         "why": "Потерялся апостроф! Нужно *Nanny's*: апостроф и s."
        }
       ]
      },
      {
       "who": 0,
       "t": "It's my favourite food too!"
      }
     ],
     "why": "Чтобы сказать, *чей* предмет, к хозяину добавляем *'s*: сначала хозяин, потом предмет. Grandma's present, Mummy's cake, Nanny's favourite food.",
     "retry": {
      "names": [
       "Chuckles",
       "Lulu"
      ],
      "scene": "Праздник закончился. Обезьянка Чаклз помогает Лулу собрать вещи.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, look! Is this ___ car?",
        "opts": [
         {
          "t": "Larry's",
          "ok": true,
          "why": "Машинка Ларри — *Larry's* car."
         },
         {
          "t": "Larry",
          "why": "Без *'s* непонятно, чья машинка. Нужно *Larry's* car."
         },
         {
          "t": "Larrys",
          "why": "Потерялся апостроф! Нужно *Larry's*: апостроф и s."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it is. And this is ___.",
        "opts": [
         {
          "t": "Daddy's book",
          "ok": true,
          "why": "Папина книга — *Daddy's book*: сначала хозяин, потом предмет."
         },
         {
          "t": "book Daddy's",
          "why": "Сначала хозяин (*Daddy's*), потом предмет (*book*): Daddy's book."
         },
         {
          "t": "Daddy book",
          "why": "Без *'s* непонятно, чья книга. Нужно *Daddy's* book."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK! Mmm, ___ cake is yummy!",
        "opts": [
         {
          "t": "Grandma's",
          "ok": true,
          "why": "Бабушкин торт — *Grandma's* cake."
         },
         {
          "t": "Grandma",
          "why": "Без *'s* непонятно, чей торт. Нужно *Grandma's* cake."
         },
         {
          "t": "Grandmas",
          "why": "Потерялся апостроф! Нужно *Grandma's*: апостроф и s."
         }
        ]
       },
       {
        "who": 1,
        "t": "Chuckles! It's for Grandpa!"
       }
      ],
      "why": "Чтобы сказать, *чей* предмет, к хозяину добавляем *'s*: сначала хозяин, потом предмет. Larry's car, Daddy's book, Grandma's cake."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Чьё это? Соедини",
   "say": "Соедини русские и английские фразы. Смотри и на хозяина, и на предмет!",
   "hint": "По-английски сначала хозяин с *'s*, потом предмет: стул дедушки — *Grandpa's chair*.",
   "items": [
    {
     "pairs": [
      {
       "l": "мяч Ларри",
       "r": "Larry's ball",
       "why": "Хозяин — Ларри, предмет — мяч: *Larry's ball*."
      },
      {
       "l": "мяч Лулу",
       "r": "Lulu's ball",
       "why": "Хозяйка — Лулу, предмет — мяч: *Lulu's ball*."
      },
      {
       "l": "кукла Лулу",
       "r": "Lulu's doll",
       "why": "Хозяйка — Лулу, предмет — кукла: *Lulu's doll*."
      },
      {
       "l": "машинка Ларри",
       "r": "Larry's car",
       "why": "Хозяин — Ларри, предмет — машинка: *Larry's car*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "книга папы",
        "r": "Daddy's book",
        "why": "Хозяин — папа, предмет — книга: *Daddy's book*."
       },
       {
        "l": "книга бабушки",
        "r": "Grandma's book",
        "why": "Хозяйка — бабушка, предмет — книга: *Grandma's book*."
       },
       {
        "l": "торт бабушки",
        "r": "Grandma's cake",
        "why": "Хозяйка — бабушка, предмет — торт: *Grandma's cake*."
       },
       {
        "l": "торт мамы",
        "r": "Mummy's cake",
        "why": "Хозяйка — мама, предмет — торт: *Mummy's cake*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Потерянный апостроф",
   "say": "Нэнни Шайн написала про праздник, но кое-где забыла апостроф.",
   "hint": "Спроси себя: это «чей?» или просто «много»? Для «чей?» нужен апостроф: *'s*.",
   "items": [
    {
     "task": "Где потерялся апостроф? Нажми на слова, в которых его не хватает.",
     "text": "Today is Lulus birthday. Grandma's cake is big. Larrys present is a doll. Lulu has got six presents.",
     "ok": [
      2,
      8
     ],
     "notes": {
      "2": "День рождения Лулу — нужен апостроф: *Lulu's* birthday.",
      "4": "Тут апостроф на месте: *Grandma's* cake.",
      "8": "Подарок Ларри — нужен апостроф: *Larry's* present.",
      "17": "*presents* — это просто «подарки», их много. Это не «чей?», апостроф не нужен."
     },
     "why": "*'s* (апостроф и s) показывает, *чей* предмет: Lulu's birthday. Если предметов просто много (presents, sandwiches), апостроф не нужен.",
     "retry": {
      "task": "Где потерялся апостроф? Нажми на слова, в которых его не хватает.",
      "text": "Mummys cake is yummy. Daddy's present is a car. Lulu likes Nannys sandwiches. They are big.",
      "ok": [
       0,
       11
      ],
      "notes": {
       "0": "Мамин торт — нужен апостроф: *Mummy's* cake.",
       "4": "Тут апостроф на месте: *Daddy's* present.",
       "10": "*likes* — «любит». Это не «чей?», апостроф не нужен.",
       "11": "Бутерброды Нэнни — нужен апостроф: *Nanny's* sandwiches.",
       "12": "*sandwiches* — это просто «бутерброды», их много. Апостроф не нужен."
      },
      "why": "*'s* (апостроф и s) показывает, *чей* предмет: Mummy's cake. Если предметов просто много (presents, sandwiches), апостроф не нужен."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три карточки подходят, одна — нет.",
   "hint": "Чей предмет — у хозяина *'s* с апострофом. Если предметов просто много — на конце *-s* без апострофа.",
   "items": [
    {
     "q": "В какой фразе ошибка?",
     "cards": [
      {
       "t": "Lulu's doll",
       "why": "Всё верно: кукла Лулу — *Lulu's* doll."
      },
      {
       "t": "Larry's ball",
       "why": "Всё верно: мяч Ларри — *Larry's* ball."
      },
      {
       "t": "Nanny's sandwich",
       "why": "Всё верно: бутерброд Нэнни — *Nanny's* sandwich."
      },
      {
       "t": "Mummys cake",
       "ok": true,
       "why": "Потерялся апостроф! Мамин торт — *Mummy's* cake."
      }
     ],
     "why": "Чей предмет — *'s* с апострофом: Lulu's, Larry's, Nanny's, Mummy's.",
     "retry": {
      "q": "В какой фразе ошибка?",
      "cards": [
       {
        "t": "Daddy's book",
        "why": "Всё верно: папина книга — *Daddy's* book."
       },
       {
        "t": "Grandpa's chair",
        "why": "Всё верно: дедушкин стул — *Grandpa's* chair."
       },
       {
        "t": "Larry's car",
        "why": "Всё верно: машинка Ларри — *Larry's* car."
       },
       {
        "t": "Lulus ball",
        "ok": true,
        "why": "Потерялся апостроф! Мяч Лулу — *Lulu's* ball."
       }
      ],
      "why": "Чей предмет — *'s* с апострофом: Daddy's, Grandpa's, Larry's, Lulu's."
     }
    },
    {
     "q": "Три фразы говорят, *чей* предмет. А одна — нет. Какая?",
     "cards": [
      {
       "t": "Lulu's cake",
       "why": "Торт Лулу — тут сказано, чей он."
      },
      {
       "t": "Larry's car",
       "why": "Машинка Ларри — тут сказано, чья она."
      },
      {
       "t": "Grandma's book",
       "why": "Книга бабушки — тут сказано, чья она."
      },
      {
       "t": "six dolls",
       "ok": true,
       "why": "*six dolls* — просто «шесть кукол». Тут не сказано, чьи они, поэтому и апострофа нет."
      }
     ],
     "why": "*'s* говорит, чей предмет. *-s* без апострофа — просто много предметов.",
     "retry": {
      "q": "Три фразы говорят, *чей* предмет. А одна — нет. Какая?",
      "cards": [
       {
        "t": "Mummy's cake",
        "why": "Мамин торт — тут сказано, чей он."
       },
       {
        "t": "Nanny's sandwich",
        "why": "Бутерброд Нэнни — тут сказано, чей он."
       },
       {
        "t": "Grandpa's chair",
        "why": "Дедушкин стул — тут сказано, чей он."
       },
       {
        "t": "three cakes",
        "ok": true,
        "why": "*three cakes* — просто «три торта». Тут не сказано, чьи они, поэтому и апострофа нет."
       }
      ],
      "why": "*'s* говорит, чей предмет. *-s* без апострофа — просто много предметов."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Сначала хозяин с *'s*, потом предмет. Одно лишнее слово не понадобится.",
   "items": [
    {
     "ru": "Это мяч Ларри.",
     "words": [
      "this",
      "is",
      "Larry's",
      "ball"
     ],
     "extra": [
      "Larry"
     ],
     "answer": "This is Larry's ball.",
     "why": "Мяч Ларри — *Larry's ball*: сначала хозяин, потом предмет.",
     "wrong": [
      {
       "a": "this is ball Larry's",
       "why": "Сначала хозяин, потом предмет: *Larry's ball*. По-русски наоборот — «мяч Ларри»."
      },
      {
       "a": "is this Larry's ball",
       "why": "Так получился вопрос «Это мяч Ларри?». А нам нужно просто сказать: This is Larry's ball."
      }
     ],
     "extraWhy": {
      "Larry": "Без *'s* непонятно, чей мяч. Нужно *Larry's* ball."
     },
     "retry": {
      "ru": "Это кукла Лулу.",
      "words": [
       "this",
       "is",
       "Lulu's",
       "doll"
      ],
      "extra": [
       "Lulu"
      ],
      "answer": "This is Lulu's doll.",
      "why": "Кукла Лулу — *Lulu's doll*: сначала хозяйка, потом предмет.",
      "wrong": [
       {
        "a": "this is doll Lulu's",
        "why": "Сначала хозяйка, потом предмет: *Lulu's doll*. По-русски наоборот — «кукла Лулу»."
       },
       {
        "a": "is this Lulu's doll",
        "why": "Так получился вопрос «Это кукла Лулу?». А нам нужно просто сказать: This is Lulu's doll."
       }
      ],
      "extraWhy": {
       "Lulu": "Без *'s* непонятно, чья кукла. Нужно *Lulu's* doll."
      }
     }
    },
    {
     "ru": "Любимая еда Нэнни — шоколад.",
     "words": [
      "Nanny's",
      "favourite",
      "food",
      "is",
      "chocolate"
     ],
     "extra": [
      "Nanny"
     ],
     "answer": "Nanny's favourite food is chocolate.",
     "alt": [
      "Chocolate is Nanny's favourite food."
     ],
     "why": "Любимая еда Нэнни — *Nanny's* favourite food.",
     "wrong": [
      {
       "a": "favourite food Nanny's is chocolate",
       "why": "Сначала хозяйка, потом предмет: *Nanny's favourite food*."
      },
      {
       "a": "is Nanny's favourite food chocolate",
       "why": "Так получился вопрос «Любимая еда Нэнни — шоколад?». А нам нужно просто сказать: Nanny's favourite food is chocolate."
      }
     ],
     "extraWhy": {
      "Nanny": "Без *'s* непонятно, чья это любимая еда. Нужно *Nanny's* favourite food."
     },
     "retry": {
      "ru": "Любимая еда Ларри — пицца.",
      "words": [
       "Larry's",
       "favourite",
       "food",
       "is",
       "pizza"
      ],
      "extra": [
       "Larry"
      ],
      "answer": "Larry's favourite food is pizza.",
      "alt": [
       "Pizza is Larry's favourite food."
      ],
      "why": "Любимая еда Ларри — *Larry's* favourite food.",
      "wrong": [
       {
        "a": "favourite food Larry's is pizza",
        "why": "Сначала хозяин, потом предмет: *Larry's favourite food*."
       },
       {
        "a": "is Larry's favourite food pizza",
        "why": "Так получился вопрос «Любимая еда Ларри — пицца?». А нам нужно просто сказать: Larry's favourite food is pizza."
       }
      ],
      "extraWhy": {
       "Larry": "Без *'s* непонятно, чья это любимая еда. Нужно *Larry's* favourite food."
      }
     }
    },
    {
     "ru": "Мамин торт большой.",
     "words": [
      "Mummy's",
      "cake",
      "is",
      "big"
     ],
     "extra": [
      "Mummy"
     ],
     "answer": "Mummy's cake is big.",
     "why": "Мамин торт — *Mummy's cake*: сначала хозяйка, потом предмет.",
     "wrong": [
      {
       "a": "cake Mummy's is big",
       "why": "Сначала хозяйка, потом предмет: *Mummy's cake*."
      },
      {
       "a": "is Mummy's cake big",
       "why": "Так получился вопрос «Мамин торт большой?». А нам нужно просто сказать: Mummy's cake is big."
      }
     ],
     "extraWhy": {
      "Mummy": "Без *'s* непонятно, чей торт. Нужно *Mummy's* cake."
     },
     "retry": {
      "ru": "Дедушкин стул красный.",
      "words": [
       "Grandpa's",
       "chair",
       "is",
       "red"
      ],
      "extra": [
       "Grandpa"
      ],
      "answer": "Grandpa's chair is red.",
      "why": "Дедушкин стул — *Grandpa's chair*: сначала хозяин, потом предмет.",
      "wrong": [
       {
        "a": "chair Grandpa's is red",
        "why": "Сначала хозяин, потом предмет: *Grandpa's chair*."
       },
       {
        "a": "is Grandpa's chair red",
        "why": "Так получился вопрос «Дедушкин стул красный?». А нам нужно просто сказать: Grandpa's chair is red."
       }
      ],
      "extraWhy": {
       "Grandpa": "Без *'s* непонятно, чей стул. Нужно *Grandpa's* chair."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "hint": "Есть ли у хозяина *'s* с апострофом? Стоит ли хозяин *перед* предметом?",
   "items": [
    {
     "q": "Правильно ли написано предложение?",
     "rows": [
      {
       "s": "This is Lulu's cake.",
       "ok": true,
       "why": "Торт Лулу — *Lulu's* cake. Всё верно.",
       "brief": "*Lulu's* — с апострофом."
      },
      {
       "s": "Larrys ball is blue.",
       "ok": false,
       "why": "Потерялся апостроф: *Larry's* ball is blue.",
       "brief": "Нужно *Larry's*."
      },
      {
       "s": "This is doll Lulu's.",
       "ok": false,
       "why": "Сначала хозяйка, потом предмет: This is *Lulu's doll*.",
       "brief": "Хозяин — первым."
      },
      {
       "s": "Grandpa's chair is big.",
       "ok": true,
       "why": "Дедушкин стул — *Grandpa's* chair. Всё верно.",
       "brief": "*Grandpa's* — с апострофом."
      },
      {
       "s": "Daddy book is red.",
       "ok": false,
       "why": "Без *'s* непонятно, чья книга. Нужно: *Daddy's* book is red.",
       "brief": "Нужно *Daddy's*."
      }
     ],
     "why": "Чтобы сказать, *чей* предмет, к хозяину добавляем *'s*: сначала хозяин, потом предмет. Не забываем апостроф: Larry's, а не Larrys.",
     "retry": {
      "q": "Правильно ли написано предложение?",
      "rows": [
       {
        "s": "Grandma's cake is yummy.",
        "ok": true,
        "why": "Бабушкин торт — *Grandma's* cake. Всё верно.",
        "brief": "*Grandma's* — с апострофом."
       },
       {
        "s": "This is Mummys book.",
        "ok": false,
        "why": "Потерялся апостроф: This is *Mummy's* book.",
        "brief": "Нужно *Mummy's*."
       },
       {
        "s": "This is car Larry's.",
        "ok": false,
        "why": "Сначала хозяин, потом предмет: This is *Larry's car*.",
        "brief": "Хозяин — первым."
       },
       {
        "s": "Nanny's sandwich is big.",
        "ok": true,
        "why": "Бутерброд Нэнни — *Nanny's* sandwich. Всё верно.",
        "brief": "*Nanny's* — с апострофом."
       },
       {
        "s": "Lulu doll is pink.",
        "ok": false,
        "why": "Без *'s* непонятно, чья кукла. Нужно: *Lulu's* doll is pink.",
        "brief": "Нужно *Lulu's*."
       }
      ],
      "why": "Чтобы сказать, *чей* предмет, к хозяину добавляем *'s*: сначала хозяин, потом предмет. Не забываем апостроф: Mummy's, а не Mummys."
     }
    }
   ]
  }
 ]
};
