/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-present-continuous-questions",
 "grade": 6,
 "group": "10+",
 "module": "Module 5 · Feasts",
 "topic": "Present Continuous",
 "title": "Present Continuous: isn't dancing, Are you…? Yes, I am",
 "memo": {
  "rule": "«*Не* делает сейчас» — после {b:am / is / are} ставим {r:not}. Вопрос — переносим {b:Am / Is / Are} в начало. Глагол с -ing остаётся на месте.",
  "table": {
   "head": [
    "",
    "{r:Нет}",
    "Вопрос и краткий ответ"
   ],
   "rows": [
    [
     "I",
     "I{b:'m} {r:not} cooking.\nЯ не готовлю.",
     "{b:Am} I singing well?\nЯ хорошо пою?\nYes, you {g:are}. / No, you{r:'re not}."
    ],
    [
     "he / she / it",
     "She {b:is}{r:n't} dancing.\nОна не танцует.",
     "{b:Is} she dancing?\nОна танцует?\nYes, she {g:is}. / No, she {r:isn't}."
    ],
    [
     "we / you / they",
     "They {b:are}{r:n't} eating.\nОни не едят.",
     "{b:Are} they eating?\nОни едят?\nYes, they {g:are}. / No, they {r:aren't}."
    ]
   ]
  },
  "tables": [
   {
    "title": "Кто в кратком ответе",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "Are {p:you} helping Mum?\nТы помогаешь маме?",
      "Yes, {p:I} am. / No, {p:I}'m not."
     ],
     [
      "Is {p:your dad} cooking?\nТвой папа готовит?",
      "Yes, {p:he} is. / No, {p:he} isn't."
     ],
     [
      "Are {p:you and Ann} decorating the tree?\nВы с Энн украшаете ёлку?",
      "Yes, {p:we} are. / No, {p:we} aren't."
     ],
     [
      "Are {p:the guests} arriving?\nГости приходят?",
      "Yes, {p:they} are. / No, {p:they} aren't."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I amn't dancing.",
    "good": "I'm not dancing.",
    "why": "*amn't* не бывает — только *I'm not*."
   },
   {
    "bad": "Is the children singing?",
    "good": "Are the children singing?",
    "why": "children — они, значит *Are*."
   },
   {
    "bad": "Are you cooking? — Yes, I'm.",
    "good": "Are you cooking? — Yes, I am.",
    "why": "В кратком «да» не сокращаем."
   }
  ],
  "remember": "В кратком ответе глагол с -ing не повторяем: *Is Mum baking? — Yes, she is.*",
  "note": "isn't = is not, aren't = are not. «Нет» можно сказать двумя способами: No, he *isn't* = No, he*'s not*; No, they *aren't* = No, they*'re not*. Но с I — только *I'm not*.",
  "examples": [
   {
    "en": "Dad isn't working today. He's helping in the kitchen.",
    "ru": "Папа сегодня не работает. Он помогает на кухне."
   },
   {
    "en": "We aren't watching TV — we're decorating the hall.",
    "ru": "Мы не смотрим телевизор — мы украшаем зал."
   },
   {
    "en": "Is Grandma making pancakes? — Yes, she is.",
    "ru": "Бабушка печёт блины? — Да."
   },
   {
    "en": "Are you wearing your costume? — No, I'm not.",
    "ru": "Ты в своём костюме? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Am, Is или Are?",
   "say": "С чего начнётся вопрос? Разложи карточки.",
   "hint": "I — *Am*; he, she, it и «один» — *Is*; we, you, they и «много» — *Are*.",
   "items": [
    {
     "cols": [
      "{b:Am} …?",
      "{b:Is} …?",
      "{b:Are} …?"
     ],
     "why": "Am — только с I; Is — he, she, it и «один»; Are — we, you, they и «много».",
     "cards": [
      {
       "t": "… I singing too loudly?",
       "c": 0,
       "why": "*I* → *Am*."
      },
      {
       "t": "… your mum baking a cake?",
       "c": 1,
       "why": "Мама — *she* → *Is*."
      },
      {
       "t": "… the dog sleeping?",
       "c": 1,
       "why": "Собака одна — *it* → *Is*."
      },
      {
       "t": "… Peter wearing a costume?",
       "c": 1,
       "why": "Питер — *he* → *Is*."
      },
      {
       "t": "… you making a card?",
       "c": 2,
       "why": "*you* → *Are*."
      },
      {
       "t": "… the guests dancing?",
       "c": 2,
       "why": "Гостей много — *they* → *Are*."
      },
      {
       "t": "… we having fun?",
       "c": 2,
       "why": "*we* → *Are*."
      }
     ],
     "retry": {
      "cols": [
       "{b:Am} …?",
       "{b:Is} …?",
       "{b:Are} …?"
      ],
      "why": "Am — только с I; Is — he, she, it и «один»; Are — we, you, they и «много».",
      "cards": [
       {
        "t": "… I standing in your way?",
        "c": 0,
        "why": "*I* → *Am*."
       },
       {
        "t": "… your brother playing the drums?",
        "c": 1,
        "why": "Брат — *he* → *Is*."
       },
       {
        "t": "… it raining?",
        "c": 1,
        "why": "*it* → *Is*."
       },
       {
        "t": "… Grandma watching the parade?",
        "c": 1,
        "why": "Бабушка — *she* → *Is*."
       },
       {
        "t": "… your parents cooking?",
        "c": 2,
        "why": "Родителей двое — *they* → *Are*."
       },
       {
        "t": "… you and Lisa coming?",
        "c": 2,
        "why": "Ты и Лиза — *you* (вы) → *Are*."
       },
       {
        "t": "… the kids opening their presents?",
        "c": 2,
        "why": "Детей много — *they* → *Are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи «нет»",
   "say": "Сделай предложение отрицательным.",
   "hint": "I'm not; he, she, it — *isn't*; we, you, they — *aren't*. Глагол с -ing не меняется.",
   "items": [
    {
     "src": "Mum is making a fruit salad.",
     "task": "Напиши: мама *не* делает фруктовый салат.",
     "answers": [
      "Mum isn't making a fruit salad.",
      "Mum is not making a fruit salad.",
      "Mum's not making a fruit salad."
     ],
     "why": "Мама — *she*: *isn't making*.",
     "wrong": [
      {
       "a": [
        "Mum doesn't making a fruit salad.",
        "Mum doesn't make a fruit salad."
       ],
       "why": "Это Present Continuous — отрицание с is: *isn't making*."
      },
      {
       "a": [
        "Mum aren't making a fruit salad.",
        "Mum are not making a fruit salad."
       ],
       "why": "Мама одна — *isn't*."
      },
      {
       "a": [
        "Mum not making a fruit salad."
       ],
       "why": "Без is нельзя: *isn't making*."
      }
     ],
     "other": "Поставь not после is: isn't making.",
     "retry": {
      "src": "My uncle is playing the guitar.",
      "task": "Напиши: мой дядя *не* играет на гитаре.",
      "answers": [
       "My uncle isn't playing the guitar.",
       "My uncle is not playing the guitar.",
       "My uncle's not playing the guitar."
      ],
      "why": "Дядя — *he*: *isn't playing*.",
      "wrong": [
       {
        "a": [
         "My uncle doesn't playing the guitar.",
         "My uncle doesn't play the guitar."
        ],
        "why": "Это Present Continuous — отрицание с is: *isn't playing*."
       },
       {
        "a": [
         "My uncle aren't playing the guitar.",
         "My uncle are not playing the guitar."
        ],
        "why": "Дядя один — *isn't*."
       },
       {
        "a": [
         "My uncle not playing the guitar."
        ],
        "why": "Без is нельзя: *isn't playing*."
       }
      ],
      "other": "Поставь not после is: isn't playing."
     }
    },
    {
     "src": "I'm wearing a mask.",
     "task": "Напиши: я *не* в маске (не ношу маску сейчас).",
     "answers": [
      "I'm not wearing a mask.",
      "I am not wearing a mask."
     ],
     "why": "С *I* — *I'm not* (полностью *I am not*); amn't не бывает.",
     "wrong": [
      {
       "a": [
        "I amn't wearing a mask."
       ],
       "why": "Слова amn't нет: *I'm not wearing*."
      },
      {
       "a": [
        "I isn't wearing a mask.",
        "I aren't wearing a mask."
       ],
       "why": "С I — *am*: *I'm not wearing*."
      },
      {
       "a": [
        "I don't wearing a mask.",
        "I don't wear a mask."
       ],
       "why": "Это Present Continuous — отрицание с am: *I'm not wearing*."
      }
     ],
     "other": "Поставь not после I'm: I'm not wearing.",
     "retry": {
      "src": "I'm eating a pancake.",
      "task": "Напиши: я *не* ем блин.",
      "answers": [
       "I'm not eating a pancake.",
       "I am not eating a pancake."
      ],
      "why": "С *I* — *I'm not* (полностью *I am not*); amn't не бывает.",
      "wrong": [
       {
        "a": [
         "I amn't eating a pancake."
        ],
        "why": "Слова amn't нет: *I'm not eating*."
       },
       {
        "a": [
         "I isn't eating a pancake.",
         "I aren't eating a pancake."
        ],
        "why": "С I — *am*: *I'm not eating*."
       },
       {
        "a": [
         "I don't eating a pancake.",
         "I don't eat a pancake."
        ],
        "why": "Это Present Continuous — отрицание с am: *I'm not eating*."
       }
      ],
      "other": "Поставь not после I'm: I'm not eating."
     }
    },
    {
     "src": "The children are singing carols.",
     "task": "Напиши: дети *не* поют рождественские песни.",
     "answers": [
      "The children aren't singing carols.",
      "The children are not singing carols."
     ],
     "why": "Дети — *they*: *aren't singing*.",
     "wrong": [
      {
       "a": [
        "The children isn't singing carols.",
        "The children is not singing carols."
       ],
       "why": "Детей много — *aren't*."
      },
      {
       "a": [
        "The children don't singing carols.",
        "The children don't sing carols."
       ],
       "why": "Это Present Continuous — отрицание с are: *aren't singing*."
      }
     ],
     "other": "Поставь not после are: aren't singing.",
     "retry": {
      "src": "My friends are watching the fireworks.",
      "task": "Напиши: мои друзья *не* смотрят фейерверк.",
      "answers": [
       "My friends aren't watching the fireworks.",
       "My friends are not watching the fireworks."
      ],
      "why": "Друзья — *they*: *aren't watching*.",
      "wrong": [
       {
        "a": [
         "My friends isn't watching the fireworks.",
         "My friends is not watching the fireworks."
        ],
        "why": "Друзей много — *aren't*."
       },
       {
        "a": [
         "My friends don't watching the fireworks.",
         "My friends don't watch the fireworks."
        ],
        "why": "Это Present Continuous — отрицание с are: *aren't watching*."
       }
      ],
      "other": "Поставь not после are: aren't watching."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и краткий ответ",
   "say": "Соедини вопрос с кратким ответом.",
   "hint": "В ответе — местоимение вместо того, о ком спросили, и am / is / are. Глагол с -ing не повторяем.",
   "items": [
    {
     "pairs": [
      {
       "l": "Is your sister wrapping presents?",
       "r": "Yes, she is.",
       "why": "Сестра — *she*: *she is*."
      },
      {
       "l": "Are you helping your dad?",
       "r": "No, I'm not.",
       "why": "Спросили *you* — отвечаю про себя: *I'm not*."
      },
      {
       "l": "Am I talking too much?",
       "r": "Yes, you are.",
       "why": "Спросили «я?» — отвечают тебе: *you are*."
      },
      {
       "l": "Are you and Max making a snowman?",
       "r": "Yes, we are.",
       "why": "Ты и Макс — *we are*."
      },
      {
       "l": "Is the cat eating the cake?",
       "r": "No, it isn't.",
       "why": "Кошка — *it*: *it isn't*."
      },
      {
       "l": "Are the boys playing outside?",
       "r": "No, they aren't.",
       "why": "Мальчики — *they*: *they aren't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Is your uncle taking photos?",
        "r": "Yes, he is.",
        "why": "Дядя — *he*: *he is*."
       },
       {
        "l": "Are you listening to me?",
        "r": "No, I'm not.",
        "why": "Спросили *you* — отвечаю про себя: *I'm not*."
       },
       {
        "l": "Am I sitting in your place?",
        "r": "No, you're not.",
        "why": "Спросили «я?» — отвечают тебе: *you're not*."
       },
       {
        "l": "Are you and Kate baking cookies?",
        "r": "Yes, we are.",
        "why": "Ты и Кейт — *we are*."
       },
       {
        "l": "Is it snowing?",
        "r": "No, it isn't.",
        "why": "*it* → *it isn't*."
       },
       {
        "l": "Are your grandparents dancing?",
        "r": "Yes, they are.",
        "why": "Бабушка и дедушка — *they*: *they are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что там у вас происходит?",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "Вопрос — Am / Is / Are в начале; «нет» — 'm not / isn't / aren't; в кратком ответе глагол с -ing не повторяем.",
   "items": [
    {
     "names": [
      "Liz",
      "Mark"
     ],
     "scene": "Лиз звонит Марку. У Марка дома в разгаре праздник.",
     "why": "Are you having; we are; he isn't; she isn't.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Mark! ___ you having a party?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "*you* → *Are*."
        },
        {
         "t": "Do",
         "why": "Глагол с -ing — значит, вопрос с *Are*, а не do."
        },
        {
         "t": "Is",
         "why": "Is — для he, she, it. С you — *Are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, we ___! It's Dad's birthday.",
       "opts": [
        {
         "t": "are",
         "ok": true,
         "why": "Краткий ответ: *Yes, we are.*"
        },
        {
         "t": "'re",
         "why": "В кратком «да» не сокращаем: *we are*."
        },
        {
         "t": "are having",
         "why": "В кратком ответе глагол с -ing не повторяем: *we are*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is your dad dancing?"
      },
      {
       "who": 1,
       "t": "No, he ___. He's opening his presents.",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Папа — *he*: *No, he isn't.*"
        },
        {
         "t": "doesn't",
         "why": "Вопрос был с Is — и ответ с is: *he isn't*."
        },
        {
         "t": "aren't",
         "why": "aren't — для we, you, they. Папа — *he*: *isn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is your grandma singing? I can hear a song!"
      },
      {
       "who": 1,
       "t": "No, she ___ — that's the radio!",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Бабушка — *she*: *No, she isn't.*"
        },
        {
         "t": "doesn't",
         "why": "Вопрос был с Is — и ответ с is: *No, she isn't.*"
        },
        {
         "t": "not",
         "why": "Нужен is: *No, she isn't.*"
        }
       ]
      }
     ],
     "retry": {
      "names": [
       "Tim",
       "Olga"
      ],
      "scene": "Тим звонит Ольге. У Ольги дома празднуют Масленицу.",
      "why": "Are you eating; I am; they aren't; Is he making.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Olga! ___ you eating pancakes?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "*you* → *Are*."
         },
         {
          "t": "Do",
          "why": "Глагол с -ing — значит, вопрос с *Are*, а не do."
         },
         {
          "t": "Am",
          "why": "Am — только с I. С you — *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___! They're delicious.",
        "opts": [
         {
          "t": "am",
          "ok": true,
          "why": "Краткий ответ: *Yes, I am.*"
         },
         {
          "t": "'m",
          "why": "В кратком «да» не сокращаем: *I am*."
         },
         {
          "t": "am eating",
          "why": "В кратком ответе глагол с -ing не повторяем: *I am*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are your parents cooking them?"
       },
       {
        "who": 1,
        "t": "No, they ___. My granddad is.",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Родители — *they*: *No, they aren't.*"
         },
         {
          "t": "don't",
          "why": "Вопрос был с Are — и ответ с are: *they aren't*."
         },
         {
          "t": "isn't",
          "why": "isn't — для he, she, it. Родители — *they*: *aren't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ he making a lot?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Дедушка — *he*: *Is he making…?*"
         },
         {
          "t": "Are",
          "why": "Are — для we, you, they. С he — *Is*."
         },
         {
          "t": "Does",
          "why": "Глагол с -ing — значит, вопрос с *Is*, а не does."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, he is — about fifty!"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Закончи краткий ответ",
   "say": "Впиши, чем закончить краткий ответ.",
   "hint": "Местоимение уже есть — впиши am / is / are или 'm not / isn't / aren't. Глагол с -ing не повторяй.",
   "items": [
    {
     "q": "Is Dad lighting the candles? — Yes, he ___.",
     "answers": [
      "is"
     ],
     "why": "Спросили с *Is* — отвечаем *he is*.",
     "wrong": [
      {
       "a": [
        "'s"
       ],
       "why": "В кратком «да» не сокращаем: *he is*."
      },
      {
       "a": [
        "does"
       ],
       "why": "Вопрос с Is — и ответ с is."
      },
      {
       "a": [
        "is lighting"
       ],
       "why": "Глагол с -ing не повторяем: *he is*."
      }
     ],
     "other": "Yes, he is.",
     "retry": {
      "q": "Is your aunt making a salad? — Yes, she ___.",
      "answers": [
       "is"
      ],
      "why": "Спросили с *Is* — отвечаем *she is*.",
      "wrong": [
       {
        "a": [
         "'s"
        ],
        "why": "В кратком «да» не сокращаем: *she is*."
       },
       {
        "a": [
         "does"
        ],
        "why": "Вопрос с Is — и ответ с is."
       },
       {
        "a": [
         "is making"
        ],
        "why": "Глагол с -ing не повторяем: *she is*."
       }
      ],
      "other": "Yes, she is."
     }
    },
    {
     "q": "Are the guests leaving? — No, they ___.",
     "answers": [
      "aren't",
      "are not",
      "'re not"
     ],
     "why": "Гости — *they*: *No, they aren't.*",
     "wrong": [
      {
       "a": [
        "isn't"
       ],
       "why": "isn't — для he, she, it. С they — *aren't*."
      },
      {
       "a": [
        "don't"
       ],
       "why": "Вопрос с Are — и ответ с are: *aren't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Нужно are: *aren't*."
      }
     ],
     "other": "No, they aren't.",
     "retry": {
      "q": "Are your cousins skating? — No, they ___.",
      "answers": [
       "aren't",
       "are not",
       "'re not"
      ],
      "why": "Cousins — *they*: *No, they aren't.*",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "isn't — для he, she, it. С they — *aren't*."
       },
       {
        "a": [
         "don't"
        ],
        "why": "Вопрос с Are — и ответ с are: *aren't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Нужно are: *aren't*."
       }
      ],
      "other": "No, they aren't."
     }
    },
    {
     "q": "Are you sleeping? — No, I ___.",
     "answers": [
      "'m not",
      "am not"
     ],
     "why": "С *I* — *No, I'm not.*",
     "wrong": [
      {
       "a": [
        "amn't"
       ],
       "why": "Слова amn't нет: *I'm not*."
      },
      {
       "a": [
        "aren't",
        "isn't"
       ],
       "why": "С I — только am: *I'm not*."
      },
      {
       "a": [
        "don't"
       ],
       "why": "Вопрос с Are — отвечаем с am: *I'm not*."
      }
     ],
     "other": "No, I'm not.",
     "retry": {
      "q": "Am I talking too loudly? — No, you ___.",
      "answers": [
       "aren't",
       "'re not",
       "are not"
      ],
      "why": "Спросили «я?» — отвечают тебе: *No, you aren't* (или *you're not*).",
      "wrong": [
       {
        "a": [
         "'m not",
         "am not"
        ],
        "why": "am — только с I, а отвечают тебе: *you aren't*."
       },
       {
        "a": [
         "isn't"
        ],
        "why": "С you — are: *aren't*."
       },
       {
        "a": [
         "don't"
        ],
        "why": "Вопрос с Am — отвечаем с are: *aren't*."
       }
      ],
      "other": "No, you aren't."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего они не делают?",
   "say": "Прочитай и отметь.",
   "hint": "Ищи isn't / aren't / 'm not — нужный глагол с -ing стоит сразу после них.",
   "items": [
    {
     "task": "Нажми на глаголы с -ing, которые говорят, чего люди *не* делают.",
     "text": "It's Christmas Eve. Mum isn't cooking — she is reading a story. Dad and Tom aren't watching TV; they are playing chess. I'm not sleeping, I'm waiting for Father Christmas!",
     "ok": [
      5,
      16,
      24
     ],
     "notes": {
      "9": "*she is reading* — мама читает, это «да».",
      "20": "*they are playing* — играют, это «да».",
      "26": "*I'm waiting* — жду, это «да».",
      "4": "Отмечай не isn't, а глагол с -ing после него: *cooking*."
     },
     "why": "isn't cooking, aren't watching, I'm not sleeping — «не делают». is reading, are playing, I'm waiting — делают.",
     "retry": {
      "task": "Нажми на глаголы с -ing, которые говорят, чего люди *не* делают.",
      "text": "It's Saturday morning. Granny isn't knitting — she is baking a pie. The twins aren't fighting; they are building a snowman. I'm not helping, I'm drawing a card!",
      "ok": [
       5,
       15,
       23
      ],
      "notes": {
       "9": "*she is baking* — бабушка печёт, это «да».",
       "18": "*they are building* — строят, это «да».",
       "25": "*I'm drawing* — рисую, это «да».",
       "4": "Отмечай не isn't, а глагол с -ing после него: *knitting*."
      },
      "why": "isn't knitting, aren't fighting, I'm not helping — «не делают». is baking, are building, I'm drawing — делают."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и выбери, как правильно.",
   "hint": "Проверь: am / is / are подходит к тому, кто делает? Нет ли do / does в Present Continuous? Нет ли amn't?",
   "items": [
    {
     "s": "Is your friends coming to the party?",
     "bad": 0,
     "fix": [
      "Are"
     ],
     "opts": [
      "Are",
      "Am",
      "Do"
     ],
     "why": "Friends — *they*, вопрос начинается с *Are*.",
     "wrong": [
      {
       "a": [
        "Am"
       ],
       "why": "Am — только с I. Friends — они: *Are*."
      },
      {
       "a": [
        "Do"
       ],
       "why": "Глагол с -ing — значит, вопрос с *Are*, а не do."
      }
     ],
     "pick": {
      "3": "*coming* — верно: немая -e исчезла."
     },
     "retry": {
      "s": "Is the girls wearing costumes?",
      "bad": 0,
      "fix": [
       "Are"
      ],
      "opts": [
       "Are",
       "Am",
       "Does"
      ],
      "why": "Girls — *they*, вопрос начинается с *Are*.",
      "wrong": [
       {
        "a": [
         "Am"
        ],
        "why": "Am — только с I. Girls — они: *Are*."
       },
       {
        "a": [
         "Does"
        ],
        "why": "Глагол с -ing — значит, вопрос с *Are*, а не does."
       }
      ],
      "pick": {
       "3": "*wearing* — верно."
      }
     }
    },
    {
     "s": "My brother doesn't sleeping now.",
     "bad": 2,
     "fix": [
      "isn't"
     ],
     "opts": [
      "isn't",
      "aren't",
      "don't"
     ],
     "why": "Present Continuous: отрицание с is — *isn't sleeping*.",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "Брат один — *isn't*."
      },
      {
       "a": [
        "don't"
       ],
       "why": "Глагол с -ing — отрицание с is: *isn't*."
      }
     ],
     "pick": {
      "3": "*sleeping* стоит правильно — меняется только помощник."
     },
     "retry": {
      "s": "I amn't wearing my hat.",
      "bad": 1,
      "fix": [
       "am not"
      ],
      "opts": [
       "am not",
       "isn't",
       "aren't"
      ],
      "why": "Слова amn't нет: *I am not* (кратко I'm not) *wearing*.",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "isn't — для he, she, it. С I — *am not*."
       },
       {
        "a": [
         "aren't"
        ],
        "why": "aren't — для we, you, they. С I — *am not*."
       }
      ],
      "pick": {
       "2": "*wearing* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Is / Are в начало, потом кто, потом глагол с -ing.",
   "items": [
    {
     "ru": "Твоя мама украшает торт?",
     "words": [
      "is",
      "your",
      "mum",
      "decorating",
      "the",
      "cake"
     ],
     "extra": [
      "does"
     ],
     "answer": "Is your mum decorating the cake?",
     "why": "Mum — *she*: Is + your mum + decorating + the cake?",
     "wrong": [
      {
       "a": "your mum is decorating the cake",
       "why": "Это утверждение. В вопросе *Is* ставим в начало."
      }
     ],
     "extraWhy": {
      "does": "Глагол с -ing — вопрос с *Is*, а не does."
     },
     "other": "Порядок: Is + your mum + decorating + the cake?",
     "retry": {
      "ru": "Твой папа зажигает свечи?",
      "words": [
       "is",
       "your",
       "dad",
       "lighting",
       "the",
       "candles"
      ],
      "extra": [
       "does"
      ],
      "answer": "Is your dad lighting the candles?",
      "why": "Dad — *he*: Is + your dad + lighting + the candles?",
      "wrong": [
       {
        "a": "your dad is lighting the candles",
        "why": "Это утверждение. В вопросе *Is* ставим в начало."
       }
      ],
      "extraWhy": {
       "does": "Глагол с -ing — вопрос с *Is*, а не does."
      },
      "other": "Порядок: Is + your dad + lighting + the candles?"
     }
    },
    {
     "ru": "Твои друзья смотрят парад?",
     "words": [
      "are",
      "your",
      "friends",
      "watching",
      "the",
      "parade"
     ],
     "extra": [
      "is"
     ],
     "answer": "Are your friends watching the parade?",
     "why": "Friends — *they*: Are + your friends + watching + the parade?",
     "wrong": [
      {
       "a": "your friends are watching the parade",
       "why": "Это утверждение. В вопросе *Are* ставим в начало."
      }
     ],
     "extraWhy": {
      "is": "Друзей много — нужно *Are*."
     },
     "other": "Порядок: Are + your friends + watching + the parade?",
     "retry": {
      "ru": "Дети открывают подарки?",
      "words": [
       "are",
       "the",
       "children",
       "opening",
       "their",
       "presents"
      ],
      "extra": [
       "is"
      ],
      "answer": "Are the children opening their presents?",
      "why": "Children — *they*: Are + the children + opening + their presents?",
      "wrong": [
       {
        "a": "the children are opening their presents",
        "why": "Это утверждение. В вопросе *Are* ставим в начало."
       }
      ],
      "extraWhy": {
       "is": "Детей много — нужно *Are*."
      },
      "other": "Порядок: Are + the children + opening + their presents?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Нажми «Верно» или «Неверно» у каждого предложения.",
   "hint": "Yes — полная форма (Yes, I am); No — можно сокращать (No, I'm not); amn't не бывает; в вопросе Am / Is / Are, а не do / does.",
   "items": [
    {
     "q": "Правильно ли составлен вопрос или ответ?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Yes, he is (без сокращения); No, he isn't / he's not; I'm not; Are they…?; amn't не бывает.",
     "rows": [
      {
       "s": "Is Grandpa sleeping? — Yes, he's.",
       "ok": false,
       "why": "В кратком «да» не сокращаем: *Yes, he is.*",
       "brief": "Yes, he is."
      },
      {
       "s": "Are you wearing a costume? — No, I'm not.",
       "ok": true,
       "why": "Верно: you → I'm not.",
       "brief": "I'm not."
      },
      {
       "s": "Am I standing in your way? — No, you're not.",
       "ok": true,
       "why": "Верно: спросили «я?» — *you're not* (= you aren't).",
       "brief": "you're not."
      },
      {
       "s": "Do the kids having fun?",
       "ok": false,
       "why": "Глагол с -ing — вопрос с Are: *Are the kids having fun?*",
       "brief": "Are."
      },
      {
       "s": "We aren't eating sweets.",
       "ok": true,
       "why": "Верно: we → aren't.",
       "brief": "aren't."
      }
     ],
     "retry": {
      "q": "Правильно ли составлен вопрос или ответ?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Yes, she is (без сокращения); No, she isn't / she's not; I'm not; Is she…?; amn't не бывает.",
      "rows": [
       {
        "s": "Is Mum dancing? — Yes, she's.",
        "ok": false,
        "why": "В кратком «да» не сокращаем: *Yes, she is.*",
        "brief": "Yes, she is."
       },
       {
        "s": "Is the baby crying? — No, it isn't.",
        "ok": true,
        "why": "Верно: baby → it, isn't.",
        "brief": "it isn't."
       },
       {
        "s": "Are you two cooking? — Yes, we are.",
        "ok": true,
        "why": "Верно: you two → we are.",
        "brief": "we are."
       },
       {
        "s": "I amn't listening.",
        "ok": false,
        "why": "Слова amn't нет: *I'm not listening.*",
        "brief": "I'm not."
       },
       {
        "s": "Does your dad taking photos?",
        "ok": false,
        "why": "Глагол с -ing — вопрос с Is: *Is your dad taking photos?*",
        "brief": "Is."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Одна карточка не подходит. Нажми на неё.",
   "hint": "Yes — только полная форма; No — можно сокращать; amn't не бывает.",
   "items": [
    {
     "q": "Вопрос: *Is your brother skating?* Три ответа подходят. Какой — нет?",
     "why": "Yes, he is / No, he isn't / No, he's not — верно; Yes, he's — так нельзя.",
     "cards": [
      {
       "t": "Yes, he is.",
       "why": "Подходит: brother → he, Is → is."
      },
      {
       "t": "No, he isn't.",
       "why": "Подходит: brother → he, «нет» — isn't."
      },
      {
       "t": "Yes, he's.",
       "ok": true,
       "why": "Не подходит: в кратком «да» не сокращаем — *Yes, he is.*"
      },
      {
       "t": "No, he's not.",
       "why": "Подходит: he's not = he isn't."
      }
     ],
     "retry": {
      "q": "Вопрос: *Are you having fun?* Три ответа подходят. Какой — нет?",
      "why": "Yes, I am / No, I'm not / No, I am not — верно; amn't не бывает.",
      "cards": [
       {
        "t": "Yes, I am.",
        "why": "Подходит: you → I, Are → am."
       },
       {
        "t": "No, I amn't.",
        "ok": true,
        "why": "Не подходит: слова amn't нет — *No, I'm not.*"
       },
       {
        "t": "No, I'm not.",
        "why": "Подходит: краткое «нет» с I."
       },
       {
        "t": "No, I am not.",
        "why": "Подходит: полная форма I am not тоже верна."
       }
      ]
     }
    }
   ]
  }
 ]
};
