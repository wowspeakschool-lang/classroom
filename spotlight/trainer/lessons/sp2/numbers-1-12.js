/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp2-numbers-1-12",
 "grade": 2,
 "group": "7-9",
 "module": "Module 2 · My Birthday!",
 "topic": "Cardinal numbers",
 "title": "Числа 1–12: How old are you?",
 "memo": {
  "rule": "Числа от 1 до 12 — учим наизусть и пишем без ошибок. А возраст говорим через *I'm*: I'm seven.",
  "table": {
   "head": [
    "1–4",
    "5–8",
    "9–12"
   ],
   "rows": [
    [
     "*1* one",
     "*5* five",
     "*9* nine"
    ],
    [
     "*2* two",
     "*6* six",
     "*10* ten"
    ],
    [
     "*3* three",
     "*7* seven",
     "*11* eleven"
    ],
    [
     "*4* four",
     "*8* eight",
     "*12* twelve"
    ]
   ]
  },
  "tables": [
   {
    "title": "Сколько лет?",
    "head": [
     "",
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "я",
      "How old are you?\nСколько тебе лет?",
      "I{b:'m} seven.\nМне семь."
     ],
     [
      "он",
      "How old is Sam?\nСколько лет Сэму?",
      "He{b:'s} nine.\nЕму девять."
     ],
     [
      "она",
      "How old is Anna?\nСколько лет Анне?",
      "She{b:'s} six.\nЕй шесть."
     ]
    ]
   },
   {
    "title": "Звучит похоже, но это не число",
    "head": [
     "Число",
     "Не число"
    ],
    "rows": [
     [
      "{g:two}\n2",
      "{r:to}\nк, в"
     ],
     [
      "{g:four}\n4",
      "{r:for}\nдля"
     ],
     [
      "{g:three}\n3",
      "{r:tree}\nдерево"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I have seven.",
    "good": "I'm seven.",
    "why": "Возраст — с *'m* и *'s*, без have."
   },
   {
    "bad": "He has six.",
    "good": "He's six.",
    "why": "Про другого — *He's* или *She's*."
   },
   {
    "bad": "12 — twelf",
    "good": "12 — twelve",
    "why": "На конце *-ve*."
   }
  ],
  "remember": "Сколько лет — *I{b:'m}* + число: I{b:'m} eight. Можно коротко: Eight.",
  "note": "Про сестру или брата: My sister {b:is} six. My brother {b:is} eleven.",
  "examples": [
   {
    "en": "How old are you? — I'm seven.",
    "ru": "Сколько тебе лет? — Мне семь."
   },
   {
    "en": "I'm eight today!",
    "ru": "Мне сегодня восемь!"
   },
   {
    "en": "How old is Anna? — She's six.",
    "ru": "Сколько лет Анне? — Ей шесть."
   },
   {
    "en": "Look! Ten candles!",
    "ru": "Смотри! Десять свечек!"
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Найди числа",
   "say": "Осторожно: некоторые слова звучат как числа, но числами не являются!",
   "hint": "Число 2 пишется *two*, число 4 — *four*. А *to* и *for* — совсем другие слова.",
   "items": [
    {
     "task": "Нажми на все слова-числа.",
     "text": "It's Anna's birthday. Come to the party! This cake is for Anna. She is four today. Look, there are two cakes and four candles!",
     "ok": [
      14,
      19,
      22
     ],
     "notes": {
      "4": "*to* — «к, в»: Come to the party. Это не число. Число 2 — *two*.",
      "10": "*for* — «для»: This cake is for Anna. Это не число. Число 4 — *four*.",
      "14": "*four* — четыре: Анне четыре года.",
      "19": "*two* — два: два торта.",
      "22": "*four* — четыре: четыре свечки."
     },
     "why": "Числа здесь: *four* (4), *two* (2), *four* (4). А *to* и *for* только звучат похоже.",
     "retry": {
      "task": "Нажми на все слова-числа.",
      "text": "This ball is for Sam. He is nine today. Let's go to the garden! There are two cakes and nine candles.",
      "ok": [
       7,
       16,
       19
      ],
      "notes": {
       "3": "*for* — «для»: This ball is for Sam. Это не число. Число 4 — *four*.",
       "11": "*to* — «в»: go to the garden. Это не число. Число 2 — *two*.",
       "7": "*nine* — девять: Сэму девять лет.",
       "16": "*two* — два: два торта.",
       "19": "*nine* — девять: девять свечек."
      },
      "why": "Числа здесь: *nine* (9), *two* (2), *nine* (9). А *for* и *to* только звучат похоже на four и two."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Цифра и слово",
   "say": "Соедини цифру со словом.",
   "hint": "Посчитай вслух по-английски: one, two, three… twelve.",
   "items": [
    {
     "pairs": [
      {
       "l": "3",
       "r": "three",
       "why": "3 — *three*."
      },
      {
       "l": "8",
       "r": "eight",
       "why": "8 — *eight*."
      },
      {
       "l": "12",
       "r": "twelve",
       "why": "12 — *twelve*."
      },
      {
       "l": "5",
       "r": "five",
       "why": "5 — *five*."
      },
      {
       "l": "11",
       "r": "eleven",
       "why": "11 — *eleven*."
      },
      {
       "l": "2",
       "r": "two",
       "why": "2 — *two*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "1",
        "r": "one",
        "why": "1 — *one*."
       },
       {
        "l": "4",
        "r": "four",
        "why": "4 — *four*."
       },
       {
        "l": "6",
        "r": "six",
        "why": "6 — *six*."
       },
       {
        "l": "7",
        "r": "seven",
        "why": "7 — *seven*."
       },
       {
        "l": "9",
        "r": "nine",
        "why": "9 — *nine*."
       },
       {
        "l": "10",
        "r": "ten",
        "why": "10 — *ten*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Возраст говорят так: *I'm* seven, *He's* eight, *She's* six. Числа: one, two, three, four… twelve.",
   "items": [
    {
     "q": "Какой ответ на вопрос *How old are you?* — неправильный?",
     "cards": [
      {
       "t": "I'm seven.",
       "why": "Верно: возраст говорят с *I'm*."
      },
      {
       "t": "I have seven.",
       "ok": true,
       "why": "Так нельзя. По-английски не «у меня есть семь», а «я — семь»: *I'm seven.*"
      },
      {
       "t": "I'm nine.",
       "why": "Верно: возраст говорят с *I'm*."
      },
      {
       "t": "Eight.",
       "why": "Верно: можно ответить коротко — просто число."
      }
     ],
     "why": "Возраст: *I'm* + число. Или коротко — просто число: Eight.",
     "retry": {
      "q": "Какой ответ на вопрос *How old is Sam?* — неправильный?",
      "cards": [
       {
        "t": "He's six.",
        "why": "Верно: про мальчика — *He's* + число."
       },
       {
        "t": "Ten.",
        "why": "Верно: можно ответить коротко — просто число."
       },
       {
        "t": "He has six.",
        "ok": true,
        "why": "Так нельзя. Возраст говорят не с has, а с *is*: *He's six.*"
       },
       {
        "t": "He's eleven.",
        "why": "Верно: про мальчика — *He's* + число."
       }
      ],
      "why": "Возраст: *He's / She's* + число. Или коротко — просто число."
     }
    },
    {
     "q": "Какое слово — не число?",
     "cards": [
      {
       "t": "eleven",
       "why": "*eleven* — 11."
      },
      {
       "t": "twelve",
       "why": "*twelve* — 12."
      },
      {
       "t": "for",
       "ok": true,
       "why": "*for* — «для», это не число. Число 4 пишется *four*."
      },
      {
       "t": "eight",
       "why": "*eight* — 8."
      },
      {
       "t": "nine",
       "why": "*nine* — 9."
      }
     ],
     "why": "*four* (4) и *for* («для») звучат похоже, но пишутся по-разному.",
     "retry": {
      "q": "Какое слово — не число?",
      "cards": [
       {
        "t": "ten",
        "why": "*ten* — 10."
       },
       {
        "t": "one",
        "why": "*one* — 1."
       },
       {
        "t": "seven",
        "why": "*seven* — 7."
       },
       {
        "t": "to",
        "ok": true,
        "why": "*to* — «к, в», это не число. Число 2 пишется *two*."
       },
       {
        "t": "six",
        "why": "*six* — 6."
       }
      ],
      "why": "*two* (2) и *to* («к, в») звучат похоже, но пишутся по-разному."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "На дне рождения",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Возраст спрашивают *How old*. Отвечают *I'm, He's, She's* + число.",
   "items": [
    {
     "names": [
      "Grandma",
      "Tom"
     ],
     "scene": "У Тома, друга Ларри, день рождения. Бабушка знакомится с Томом.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! What's your name?"
      },
      {
       "who": 1,
       "t": "My name is Tom."
      },
      {
       "who": 0,
       "t": "How ___ are you, Tom?",
       "opts": [
        {
         "t": "old",
         "ok": true,
         "why": "Возраст спрашивают так: *How old are you?*"
        },
        {
         "t": "many",
         "why": "*How many* — «сколько штук». Про возраст — *How old*."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ seven.",
       "opts": [
        {
         "t": "I'm",
         "ok": true,
         "why": "Возраст говорят с *I'm*: I'm seven."
        },
        {
         "t": "I have",
         "why": "Возраст говорят не с have, а с *I'm*: I'm seven."
        }
       ]
      },
      {
       "who": 0,
       "t": "And how old is your sister?"
      },
      {
       "who": 1,
       "t": "___ five.",
       "opts": [
        {
         "t": "She's",
         "ok": true,
         "why": "Сестра — девочка, *she*: She's five."
        },
        {
         "t": "He's",
         "why": "*he* — про мальчика. Сестра — *she*: She's five."
        },
        {
         "t": "She has",
         "why": "Возраст говорят не с has, а с *is*: She's five."
        }
       ]
      },
      {
       "who": 0,
       "t": "Look at the cake! Let's count the candles: one, two, three, ___…",
       "opts": [
        {
         "t": "four",
         "ok": true,
         "why": "После three идёт *four* — 4."
        },
        {
         "t": "for",
         "why": "*for* — «для», это не число. 4 пишется *four*."
        }
       ]
      },
      {
       "who": 1,
       "t": "…five, six, seven! Seven candles!"
      }
     ],
     "why": "*How old are you?* — *I'm* + число. Про других — *He's / She's* + число.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Kate"
      ],
      "scene": "У Кейт, подружки Лулу, день рождения. Нэнни Шайн знакомится с ней.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Kate! How ___ are you?",
        "opts": [
         {
          "t": "old",
          "ok": true,
          "why": "Возраст спрашивают так: *How old are you?*"
         },
         {
          "t": "many",
          "why": "*How many* — «сколько штук». Про возраст — *How old*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ eight.",
        "opts": [
         {
          "t": "I'm",
          "ok": true,
          "why": "Возраст говорят с *I'm*: I'm eight."
         },
         {
          "t": "I have",
          "why": "Возраст говорят не с have, а с *I'm*: I'm eight."
         }
        ]
       },
       {
        "who": 0,
        "t": "And how old is your brother?"
       },
       {
        "who": 1,
        "t": "___ ten.",
        "opts": [
         {
          "t": "He's",
          "ok": true,
          "why": "Брат — мальчик, *he*: He's ten."
         },
         {
          "t": "She's",
          "why": "*she* — про девочку. Брат — *he*: He's ten."
         },
         {
          "t": "He has",
          "why": "Возраст говорят не с has, а с *is*: He's ten."
         }
        ]
       },
       {
        "who": 0,
        "t": "Let's count the candles! One, ___, three…",
        "opts": [
         {
          "t": "two",
          "ok": true,
          "why": "После one идёт *two* — 2."
         },
         {
          "t": "to",
          "why": "*to* — «к, в», это не число. 2 пишется *two*."
         }
        ]
       },
       {
        "who": 1,
        "t": "…four, five, six, seven, eight! Eight candles!"
       }
      ],
      "why": "*How old are you?* — *I'm* + число. Про других — *He's / She's* + число."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли написано?",
   "hint": "Вспомни таблицу из памятки. Осторожно: некоторые слова только звучат как числа, а пишутся иначе.",
   "items": [
    {
     "q": "Верно ли написано число словом?",
     "labels": [
      "Верно",
      "С ошибкой"
     ],
     "rows": [
      {
       "s": "6 — six",
       "ok": true,
       "why": "6 — *six*, написано верно.",
       "brief": "six — 6."
      },
      {
       "s": "4 — for",
       "ok": false,
       "why": "4 пишется *four*. А *for* — другое слово, «для».",
       "brief": "4 — four, а не for."
      },
      {
       "s": "11 — eleven",
       "ok": true,
       "why": "11 — *eleven*, написано верно.",
       "brief": "eleven — 11."
      },
      {
       "s": "2 — to",
       "ok": false,
       "why": "2 пишется *two*. А *to* — другое слово, «к, в».",
       "brief": "2 — two, а не to."
      },
      {
       "s": "12 — twelve",
       "ok": true,
       "why": "12 — *twelve*, написано верно.",
       "brief": "twelve — 12."
      }
     ],
     "why": "Числа: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve.",
     "retry": {
      "q": "Верно ли написано число словом?",
      "labels": [
       "Верно",
       "С ошибкой"
      ],
      "rows": [
       {
        "s": "9 — nine",
        "ok": true,
        "why": "9 — *nine*, написано верно.",
        "brief": "nine — 9."
       },
       {
        "s": "3 — tree",
        "ok": false,
        "why": "3 пишется *three*, с буквой h. А *tree* — «дерево».",
        "brief": "3 — three, а не tree."
       },
       {
        "s": "7 — seven",
        "ok": true,
        "why": "7 — *seven*, написано верно.",
        "brief": "seven — 7."
       },
       {
        "s": "12 — twelf",
        "ok": false,
        "why": "12 пишется *twelve*, на конце -ve.",
        "brief": "12 — twelve."
       },
       {
        "s": "1 — one",
        "ok": true,
        "why": "1 — *one*, написано верно.",
        "brief": "one — 1."
       }
      ],
      "why": "Числа: one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Иногда одно слово лишнее!",
   "hint": "Вопрос: *How old* + are/is + кто? Ответ про возраст — с *am, is*, а не с have/has.",
   "items": [
    {
     "ru": "Сколько тебе лет?",
     "words": [
      "How",
      "old",
      "are",
      "you"
     ],
     "answer": "How old are you?",
     "why": "*How old* стоит в начале, потом *are you*.",
     "wrong": [
      {
       "a": "you are how old",
       "why": "Вопрос начинается с *How old*: How old are you?"
      },
      {
       "a": "how are you old",
       "why": "*How old* — два слова, они стоят вместе: How old are you?"
      }
     ],
     "retry": {
      "ru": "Сколько лет Анне?",
      "words": [
       "How",
       "old",
       "is",
       "Anna"
      ],
      "answer": "How old is Anna?",
      "why": "*How old* стоит в начале, потом *is Anna*.",
      "wrong": [
       {
        "a": "Anna is how old",
        "why": "Вопрос начинается с *How old*: How old is Anna?"
       },
       {
        "a": "how is Anna old",
        "why": "*How old* — два слова, они стоят вместе: How old is Anna?"
       }
      ]
     }
    },
    {
     "ru": "Моей сестре шесть.",
     "words": [
      "My",
      "sister",
      "is",
      "six"
     ],
     "extra": [
      "has"
     ],
     "extraWhy": {
      "has": "Возраст говорят с *is*, а не с has: My sister is six."
     },
     "answer": "My sister is six.",
     "why": "Возраст: кто + *is* + число. My sister is six.",
     "wrong": [
      {
       "a": "my sister six is",
       "why": "*is* стоит перед числом: My sister is six."
      },
      {
       "a": "is my sister six",
       "why": "Так получился вопрос. А нужно просто сказать: My sister is six."
      }
     ],
     "retry": {
      "ru": "Моему брату одиннадцать.",
      "words": [
       "My",
       "brother",
       "is",
       "eleven"
      ],
      "extra": [
       "has"
      ],
      "extraWhy": {
       "has": "Возраст говорят с *is*, а не с has: My brother is eleven."
      },
      "answer": "My brother is eleven.",
      "why": "Возраст: кто + *is* + число. My brother is eleven.",
      "wrong": [
       {
        "a": "my brother eleven is",
        "why": "*is* стоит перед числом: My brother is eleven."
       },
       {
        "a": "is my brother eleven",
        "why": "Так получился вопрос. А нужно просто сказать: My brother is eleven."
       }
      ]
     }
    }
   ]
  }
 ]
};
