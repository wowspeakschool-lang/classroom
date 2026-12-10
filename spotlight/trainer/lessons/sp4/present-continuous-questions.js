/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-present-continuous-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 1 · Family and friends",
 "topic": "Present Continuous",
 "title": "Present Continuous: isn't reading, Are you reading?",
 "memo": {
  "rule": "Сказать «нет» — ставим {r:not} после am / is / are. Спросить — ставим {b:Am / Is / Are} *первым*.",
  "table": {
   "head": [
    "",
    "{r:Нет}",
    "Вопрос"
   ],
   "rows": [
    [
     "I",
     "I{b:'m} {r:not} read{o:ing}.\nЯ не читаю.",
     "{b:Am} I read{o:ing}?\nЯ читаю?"
    ],
    [
     "He / She / It",
     "He {b:is}{r:n't} read{o:ing}.\nОн не читает.",
     "{b:Is} he read{o:ing}?\nОн читает?"
    ],
    [
     "We / You / They",
     "They {b:are}{r:n't} read{o:ing}.\nОни не читают.",
     "{b:Are} they read{o:ing}?\nОни читают?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ",
    "head": [
     "Вопрос",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "{b:Are} you sleeping?\nТы спишь?",
      "Yes, I {b:am}.",
      "No, I{b:'m} {r:not}."
     ],
     [
      "{b:Is} Grandpa sleeping?\nДедушка спит?",
      "Yes, he {b:is}.",
      "No, he {b:is}{r:n't}."
     ],
     [
      "{b:Are} the cats sleeping?\nКошки спят?",
      "Yes, they {b:are}.",
      "No, they {b:are}{r:n't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Grandpa not sleeping.",
    "good": "Grandpa isn't sleeping.",
    "why": "Без *is* нельзя: is*n't* sleeping."
   },
   {
    "bad": "Is your cousins playing?",
    "good": "Are your cousins playing?",
    "why": "*cousins* — их несколько (they) → *Are*."
   },
   {
    "bad": "Is she reading? — Yes, she reading.",
    "good": "Is she reading? — Yes, she is.",
    "why": "В коротком ответе глагол с *-ing* не нужен."
   }
  ],
  "remember": "Отвечаем тем же словом, что в начале вопроса: {b:Is} he …? → he {b:is} / he {b:isn't}. Но {b:Are} you …? → I {b:am} / I{b:'m} not.",
  "note": "Коротко: is not → isn't, are not → aren't. А am not сокращаем только так: I'm not.",
  "examples": [
   {
    "en": "I'm not sleeping. I'm reading.",
    "ru": "Я не сплю. Я читаю."
   },
   {
    "en": "My cousins aren't watching TV.",
    "ru": "Мои двоюродные братья не смотрят телевизор."
   },
   {
    "en": "Are you drawing? — Yes, I am.",
    "ru": "Ты рисуешь? — Да."
   },
   {
    "en": "Is Grandma cooking? — No, she isn't.",
    "ru": "Бабушка готовит? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Мама звонит домой",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "В вопросе *Am / Is / Are* стоит первым. В коротком ответе глагол с *-ing* не нужен.",
   "items": [
    {
     "names": [
      "Mum",
      "Larry"
     ],
     "scene": "Мама звонит домой и спрашивает Ларри, кто что сейчас делает.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Larry! ___ you doing your homework?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "С *you* — *Are*: Are you doing your homework?"
        },
        {
         "t": "Is",
         "why": "*Is* — для he, she, it. С *you* — *Are*."
        },
        {
         "t": "Am",
         "why": "*Am* — только с I. С *you* — *Are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___.",
       "opts": [
        {
         "t": "am",
         "ok": true,
         "why": "Спросили *Are you…?* — про себя отвечаем *Yes, I am*."
        },
        {
         "t": "doing",
         "why": "В коротком ответе глагол с *-ing* не нужен, а *am* нужен: Yes, I *am*."
        },
        {
         "t": "is",
         "why": "*is* — для he, she, it. Про себя — *Yes, I am*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is Grandpa sleeping?"
      },
      {
       "who": 1,
       "t": "No, he ___. He's reading a book.",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "Спросили *Is…?*, дедушка — he: *No, he isn't*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — для you, we, they. Дедушка один (he) — *isn't*."
        },
        {
         "t": "not",
         "why": "Без *is* нельзя: No, he *isn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your cousins? Are they watching TV?"
      },
      {
       "who": 1,
       "t": "No, they ___. They're playing in the garden.",
       "opts": [
        {
         "t": "aren't",
         "ok": true,
         "why": "Спросили *Are they…?* — отвечаем *No, they aren't*."
        },
        {
         "t": "isn't",
         "why": "*isn't* — для he, she, it. *They* — *aren't*."
        }
       ]
      }
     ],
     "why": "Спрашиваем: *Am / Is / Are* первым, потом кто и глагол с *-ing*. Коротко отвечаем без *-ing*: Yes, I am. / No, he isn't. / No, they aren't.",
     "retry": {
      "names": [
       "Grandma",
       "Lulu"
      ],
      "scene": "Бабушка звонит Лулу и спрашивает, что все сейчас делают.",
      "lines": [
       {
        "who": 0,
        "t": "Hello, Lulu! ___ you sleeping?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "С *you* — *Are*: Are you sleeping?"
         },
         {
          "t": "Is",
          "why": "*Is* — для he, she, it. С *you* — *Are*."
         },
         {
          "t": "Am",
          "why": "*Am* — только с I. С *you* — *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ I'm drawing a picture.",
        "opts": [
         {
          "t": "No, I'm not.",
          "ok": true,
          "why": "Про себя отвечаем: *No, I'm not*."
         },
         {
          "t": "No, I isn't.",
          "why": "*isn't* — для he, she, it. Про себя — *No, I'm not*."
         },
         {
          "t": "No, I not.",
          "why": "Без *am* нельзя: No, I*'m* not."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is Larry drawing too?"
       },
       {
        "who": 1,
        "t": "No, he ___. He's playing football.",
        "opts": [
         {
          "t": "isn't",
          "ok": true,
          "why": "Спросили *Is…?*, Ларри — he: *No, he isn't*."
         },
         {
          "t": "aren't",
          "why": "*aren't* — для you, we, they. Ларри один (he) — *isn't*."
         },
         {
          "t": "not",
          "why": "Без *is* нельзя: No, he *isn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are Mum and Dad cooking?"
       },
       {
        "who": 1,
        "t": "Yes, they ___.",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "Спросили *Are…?*, мама и папа — they: *Yes, they are*."
         },
         {
          "t": "is",
          "why": "*is* — когда один. Мама и папа — двое (they): *Yes, they are*."
         },
         {
          "t": "cooking",
          "why": "В коротком ответе глагол с *-ing* не нужен: Yes, they *are*."
         }
        ]
       }
      ],
      "why": "Спрашиваем: *Am / Is / Are* первым, потом кто и глагол с *-ing*. Коротко отвечаем без *-ing*: Yes, I am. / No, he isn't. / No, they aren't."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Am, Is или Are?",
   "say": "Разложи вопросы по столбикам.",
   "hint": "С *I* — *Am*. Один (he, she, it) — *Is*. *You*, *we*, *they* и двое или больше — *Are*.",
   "items": [
    {
     "cols": [
      "*Am* …?",
      "*Is* …?",
      "*Are* …?"
     ],
     "why": "С *I* — *Am*. Один — *Is*. *You*, *we*, *they* и двое или больше — *Are*.",
     "cards": [
      {
       "t": "… I helping?",
       "c": 0,
       "why": "С *I* всегда *Am*: Am I helping?"
      },
      {
       "t": "… Grandma cooking?",
       "c": 1,
       "why": "Бабушка одна (she) → *Is* Grandma cooking?"
      },
      {
       "t": "… the dog sleeping?",
       "c": 1,
       "why": "Собака одна (it) → *Is* the dog sleeping?"
      },
      {
       "t": "… you listening?",
       "c": 2,
       "why": "С *you* всегда *Are*: Are you listening?"
      },
      {
       "t": "… your cousins playing?",
       "c": 2,
       "why": "*cousins* — их несколько (they) → *Are* your cousins playing?"
      },
      {
       "t": "… Mum and Dad watching TV?",
       "c": 2,
       "why": "Мама и папа — двое (they) → *Are* Mum and Dad watching TV?"
      }
     ],
     "retry": {
      "cols": [
       "*Am* …?",
       "*Is* …?",
       "*Are* …?"
      ],
      "why": "С *I* — *Am*. Один — *Is*. *You*, *we*, *they* и двое или больше — *Are*.",
      "cards": [
       {
        "t": "… I singing well?",
        "c": 0,
        "why": "С *I* всегда *Am*: Am I singing well?"
       },
       {
        "t": "… Larry drawing?",
        "c": 1,
        "why": "Ларри один (he) → *Is* Larry drawing?"
       },
       {
        "t": "… the cat eating?",
        "c": 1,
        "why": "Кошка одна (it) → *Is* the cat eating?"
       },
       {
        "t": "… we playing now?",
        "c": 2,
        "why": "С *we* всегда *Are*: Are we playing now?"
       },
       {
        "t": "… you reading?",
        "c": 2,
        "why": "С *you* всегда *Are*: Are you reading?"
       },
       {
        "t": "… Lulu and Larry painting?",
        "c": 2,
        "why": "Лулу и Ларри — двое (they) → *Are* Lulu and Larry painting?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Ответь коротко",
   "say": "Выбери правильный короткий ответ.",
   "hint": "Отвечаем тем же словом, что в начале вопроса: *Is…?* → is / isn't; но *Are you…?* → I am / I'm not. Глагол с *-ing* не повторяем.",
   "items": [
    {
     "q": "Is your aunt cooking? (Да.)",
     "opts": [
      {
       "t": "Yes, she is.",
       "ok": true,
       "why": "Тётя — *she*, спросили *Is* — отвечаем *Yes, she is*."
      },
      {
       "t": "Yes, she cooking.",
       "why": "В коротком ответе глагол с *-ing* не нужен, а *is* нужен: Yes, she *is*."
      },
      {
       "t": "Yes, she are.",
       "why": "*are* — для you, we, they. Тётя одна (she) — *is*."
      },
      {
       "t": "Yes, he is.",
       "why": "*aunt* — тётя, это *she*, а не he: Yes, *she* is."
      }
     ],
     "retry": {
      "q": "Is Grandpa reading? (Да.)",
      "opts": [
       {
        "t": "Yes, he is.",
        "ok": true,
        "why": "Дедушка — *he*, спросили *Is* — отвечаем *Yes, he is*."
       },
       {
        "t": "Yes, he reading.",
        "why": "В коротком ответе глагол с *-ing* не нужен, а *is* нужен: Yes, he *is*."
       },
       {
        "t": "Yes, he are.",
        "why": "*are* — для you, we, they. Дедушка один (he) — *is*."
       },
       {
        "t": "Yes, she is.",
        "why": "*Grandpa* — дедушка, это *he*, а не she: Yes, *he* is."
       }
      ]
     }
    },
    {
     "q": "Are you watching TV? (Нет.)",
     "opts": [
      {
       "t": "No, I'm not.",
       "ok": true,
       "why": "Спросили «ты?» — отвечаешь про себя: *No, I'm not*."
      },
      {
       "t": "No, I isn't.",
       "why": "*isn't* — для he, she, it. Про себя — *No, I'm not*."
      },
      {
       "t": "No, you aren't.",
       "why": "Спросили «ты?» — отвечаешь про себя, с *I*: *No, I'm not*."
      },
      {
       "t": "No, I not.",
       "why": "Без *am* нельзя: No, I*'m* not."
      }
     ],
     "retry": {
      "q": "Are your cousins sleeping? (Нет.)",
      "opts": [
       {
        "t": "No, they aren't.",
        "ok": true,
        "why": "*cousins* — это *they*, спросили *Are* — отвечаем *No, they aren't*."
       },
       {
        "t": "No, they isn't.",
        "why": "*isn't* — для he, she, it. *They* — *aren't*."
       },
       {
        "t": "No, we aren't.",
        "why": "Спросили про cousins — это *they*, а не we."
       },
       {
        "t": "No, they not.",
        "why": "Без *are* нельзя: No, they *aren't*."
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
   "hint": "В вопросе *Is / Are* стоит первым. «Не» — это *n't* или *not* после am / is / are.",
   "items": [
    {
     "ru": "Дедушка сейчас спит?",
     "words": [
      "is",
      "Grandpa",
      "sleeping",
      "now"
     ],
     "extra": [
      "are"
     ],
     "answer": "Is Grandpa sleeping now?",
     "why": "Дедушка один — *Is*, и *Is* стоит первым: Is Grandpa sleeping now?",
     "extraWhy": {
      "are": "*Are* — для you, we, they. Дедушка один — *Is*."
     },
     "wrong": [
      {
       "a": "grandpa is sleeping now",
       "why": "Так получается рассказ, а не вопрос. В вопросе *Is* стоит первым: Is Grandpa sleeping now?"
      }
     ],
     "retry": {
      "ru": "Твои двоюродные братья играют в футбол?",
      "words": [
       "are",
       "your",
       "cousins",
       "playing",
       "football"
      ],
      "extra": [
       "is"
      ],
      "answer": "Are your cousins playing football?",
      "why": "*cousins* — их несколько (they) — *Are*, и *Are* стоит первым.",
      "extraWhy": {
       "is": "*Is* — когда один. Братьев несколько (they) — *Are*."
      },
      "wrong": [
       {
        "a": "your cousins are playing football",
        "why": "Так получается рассказ, а не вопрос. В вопросе *Are* стоит первым: Are your cousins playing football?"
       }
      ]
     }
    },
    {
     "ru": "Лулу сейчас не спит.",
     "words": [
      "Lulu",
      "isn't",
      "sleeping",
      "now"
     ],
     "extra": [
      "aren't"
     ],
     "answer": "Lulu isn't sleeping now.",
     "alt": [
      "Now Lulu isn't sleeping."
     ],
     "why": "Лулу одна (she) — *isn't* + глагол с *-ing*: isn't sleeping.",
     "extraWhy": {
      "aren't": "*aren't* — для you, we, they. Лулу одна — *isn't*."
     },
     "retry": {
      "ru": "Я не смотрю телевизор.",
      "words": [
       "I'm",
       "not",
       "watching",
       "TV"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "I'm not watching TV.",
      "why": "С *I* — *I'm not* + глагол с *-ing*: I'm not watching.",
      "extraWhy": {
       "isn't": "*isn't* — для he, she, it. С *I* — *I'm not*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или неверно?",
   "say": "Посмотри на каждое предложение.",
   "hint": "Проверь: подходит ли *am / is / are*, есть ли он вообще и нет ли *-ing* в коротком ответе.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Larry isn't reading now.",
       "ok": true,
       "why": "Ларри один — *isn't* reading. Всё верно.",
       "brief": "*isn't* + *-ing* — всё на месте."
      },
      {
       "s": "Is you playing?",
       "ok": false,
       "why": "С *you* — *Are*: Are you playing?",
       "brief": "С *you* — *Are*."
      },
      {
       "s": "Are they eating? — Yes, they are.",
       "ok": true,
       "why": "Спросили *Are they…?* — ответ *Yes, they are*. Всё верно.",
       "brief": "*Are…?* → *they are*."
      },
      {
       "s": "Grandma not cooking.",
       "ok": false,
       "why": "Без *is* нельзя: Grandma *isn't* cooking.",
       "brief": "Нужно *isn't*."
      },
      {
       "s": "Is Lulu singing? — Yes, she singing.",
       "ok": false,
       "why": "В коротком ответе глагол с *-ing* не нужен, а *is* нужен: Yes, she *is*.",
       "brief": "Коротко: *Yes, she is*."
      }
     ],
     "why": "Спрашиваем: *Am / Is / Are* первым, потом кто и глагол с *-ing*. Коротко отвечаем без *-ing*: Yes, I am. / No, he isn't. / No, they aren't.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My cousins aren't sleeping.",
        "ok": true,
        "why": "Братьев несколько (they) — *aren't* sleeping. Всё верно.",
        "brief": "*aren't* + *-ing* — всё на месте."
       },
       {
        "s": "Are Grandpa reading?",
        "ok": false,
        "why": "Дедушка один (he) — *Is*: Is Grandpa reading?",
        "brief": "Один — *Is*."
       },
       {
        "s": "I'm not watching TV.",
        "ok": true,
        "why": "С *I* — *I'm not* watching. Всё верно.",
        "brief": "*I'm not* + *-ing* — всё на месте."
       },
       {
        "s": "Is the dog eating? — Yes, it is.",
        "ok": true,
        "why": "Спросили *Is…?* про собаку — ответ *Yes, it is*. Всё верно.",
        "brief": "*Is…?* → *it is*."
       },
       {
        "s": "They isn't playing.",
        "ok": false,
        "why": "*isn't* — для he, she, it. *They* — *aren't*: They aren't playing.",
        "brief": "*They* — *aren't*."
       }
      ],
      "why": "Спрашиваем: *Am / Is / Are* первым, потом кто и глагол с *-ing*. Коротко отвечаем без *-ing*: Yes, I am. / No, he isn't. / No, they aren't."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "Найди слово с ошибкой и выбери, как правильно.",
   "hint": "Отвечаем тем же словом, что в начале вопроса, и смотрим, кто: he, she, it — *is*; they — *are*.",
   "items": [
    {
     "s": "Is your uncle cooking? — No, he aren't.",
     "bad": 7,
     "fix": [
      "isn't"
     ],
     "opts": [
      "isn't",
      "not",
      "is"
     ],
     "why": "Дядя один (he), спросили *Is* — отвечаем *No, he isn't*.",
     "wrong": [
      {
       "a": [
        "not"
       ],
       "why": "Без *is* нельзя: No, he *isn't*."
      },
      {
       "a": [
        "is"
       ],
       "why": "Ответ «нет» — значит нужно *n't*: No, he *isn't*."
      }
     ],
     "pick": {
      "0": "*Is* стоит правильно: дядя один.",
      "6": "*he* — правильно, дядя — это he. Ошибка в другом слове."
     },
     "retry": {
      "s": "Are your cousins playing? — No, they isn't.",
      "bad": 7,
      "fix": [
       "aren't"
      ],
      "opts": [
       "aren't",
       "not",
       "are"
      ],
      "why": "*cousins* — это they, спросили *Are* — отвечаем *No, they aren't*.",
      "wrong": [
       {
        "a": [
         "not"
        ],
        "why": "Без *are* нельзя: No, they *aren't*."
       },
       {
        "a": [
         "are"
        ],
        "why": "Ответ «нет» — значит нужно *n't*: No, they *aren't*."
       }
      ],
      "pick": {
       "0": "*Are* стоит правильно: братьев несколько.",
       "6": "*they* — правильно, cousins — это they. Ошибка в другом слове."
      }
     }
    }
   ]
  }
 ]
};
