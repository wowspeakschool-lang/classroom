/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-present-continuous-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 7 · A day off!",
 "topic": "Present Continuous",
 "title": "I'm not playing. Are you playing?",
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
     "I{b:'m} {r:not} play{o:ing}.\nЯ не играю.",
     "{b:Am} I play{o:ing}?\nЯ играю?"
    ],
    [
     "He / She / It",
     "He {b:is}{r:n't} play{o:ing}.\nОн не играет.",
     "{b:Is} he play{o:ing}?\nОн играет?"
    ],
    [
     "We / You / They",
     "They {b:are}{r:n't} play{o:ing}.\nОни не играют.",
     "{b:Are} they play{o:ing}?\nОни играют?"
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
      "{b:Are} you reading?\nТы читаешь?",
      "Yes, I {b:am}.",
      "No, I{b:'m} {r:not}."
     ],
     [
      "{b:Is} she reading?\nОна читает?",
      "Yes, she {b:is}.",
      "No, she {b:is}{r:n't}."
     ],
     [
      "{b:Are} they reading?\nОни читают?",
      "Yes, they {b:are}.",
      "No, they {b:are}{r:n't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Larry not sleeping.",
    "good": "Larry isn't sleeping.",
    "why": "Без *is* нельзя: is*n't* sleeping."
   },
   {
    "bad": "Is you reading?",
    "good": "Are you reading?",
    "why": "*you* — значит *Are*."
   },
   {
    "bad": "Are you playing? — Yes, I playing.",
    "good": "Are you playing? — Yes, I am.",
    "why": "В коротком ответе глагол на *-ing* не нужен."
   }
  ],
  "remember": "Отвечаем тем же словом, что в начале вопроса: {b:Is} he …? → he {b:is} / he {b:isn't}. {b:Are} you …? → I {b:am} / I{b:'m} not.",
  "note": "Полностью: is not = isn't, are not = aren't. А am not так не сокращаем: только I'm not.",
  "examples": [
   {
    "en": "I'm not sleeping. I'm reading.",
    "ru": "Я не сплю. Я читаю."
   },
   {
    "en": "Larry isn't watching TV.",
    "ru": "Ларри не смотрит телевизор."
   },
   {
    "en": "Are you eating? — Yes, I am.",
    "ru": "Ты ешь? — Да."
   },
   {
    "en": "Is Lulu playing? — No, she isn't.",
    "ru": "Лулу играет? — Нет."
   },
   {
    "en": "Are they singing? — Yes, they are.",
    "ru": "Они поют? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "isn't или aren't?",
   "say": "Какое слово нужно на месте «…»? Разложи карточки по столбикам.",
   "hint": "Один (he, she, it) — *isn't*. We, you, they и много — *aren't*.",
   "items": [
    {
     "cols": [
      "*isn't*",
      "*aren't*"
     ],
     "why": "Один человек или зверь (он, она, оно) — *isn't*. We, you, they и двое или больше — *aren't*.",
     "cards": [
      {
       "t": "Larry … reading",
       "c": 0,
       "why": "Ларри один (he) — *isn't*: Larry isn't reading."
      },
      {
       "t": "Mum and Dad … cooking",
       "c": 1,
       "why": "Мама и папа — двое (they) — *aren't*: Mum and Dad aren't cooking."
      },
      {
       "t": "Chuckles … eating",
       "c": 0,
       "why": "Чаклз один — *isn't*: Chuckles isn't eating."
      },
      {
       "t": "we … singing",
       "c": 1,
       "why": "С *we* — *aren't*: we aren't singing."
      },
      {
       "t": "Grandma … painting",
       "c": 0,
       "why": "Бабушка одна (she) — *isn't*: Grandma isn't painting."
      },
      {
       "t": "you … listening",
       "c": 1,
       "why": "С *you* — *aren't*: you aren't listening."
      }
     ],
     "retry": {
      "cols": [
       "*isn't*",
       "*aren't*"
      ],
      "why": "Один человек или зверь (он, она, оно) — *isn't*. We, you, they и двое или больше — *aren't*.",
      "cards": [
       {
        "t": "Lulu … playing",
        "c": 0,
        "why": "Лулу одна (she) — *isn't*: Lulu isn't playing."
       },
       {
        "t": "the children … jumping",
        "c": 1,
        "why": "*the children* — дети, их много — *aren't*: the children aren't jumping."
       },
       {
        "t": "Dad … helping",
        "c": 0,
        "why": "Папа один (he) — *isn't*: Dad isn't helping."
       },
       {
        "t": "they … watching TV",
        "c": 1,
        "why": "С *they* — *aren't*: they aren't watching TV."
       },
       {
        "t": "the cat … sleeping",
        "c": 0,
        "why": "Кошка одна (it) — *isn't*: the cat isn't sleeping."
       },
       {
        "t": "Larry and Lulu … drinking juice",
        "c": 1,
        "why": "Ларри и Лулу — двое (they) — *aren't*: Larry and Lulu aren't drinking juice."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Найди короткий ответ для каждого вопроса.",
   "hint": "Смотри, про кого вопрос: Larry — *he*, Lulu — *she*, Mum and Dad — *they*, you — *I*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Are you reading?",
       "r": "Yes, I am.",
       "why": "Спросили *you* — отвечаем про себя: *I am*."
      },
      {
       "l": "Is Larry sleeping?",
       "r": "No, he isn't.",
       "why": "Ларри — *he*, спросили *Is* — отвечаем *he isn't*."
      },
      {
       "l": "Is Lulu singing?",
       "r": "Yes, she is.",
       "why": "Лулу — *she*, спросили *Is* — отвечаем *she is*."
      },
      {
       "l": "Are Mum and Dad cooking?",
       "r": "No, they aren't.",
       "why": "Мама и папа — *they*, спросили *Are* — отвечаем *they aren't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Are you painting?",
        "r": "No, I'm not.",
        "why": "Спросили *you* — отвечаем про себя: *I'm not*."
       },
       {
        "l": "Is Grandpa reading?",
        "r": "Yes, he is.",
        "why": "Дедушка — *he*, спросили *Is* — отвечаем *he is*."
       },
       {
        "l": "Is Nanny Shine cooking?",
        "r": "No, she isn't.",
        "why": "Нэнни Шайн — *she*, спросили *Is* — отвечаем *she isn't*."
       },
       {
        "l": "Are the children playing?",
        "r": "Yes, they are.",
        "why": "Дети — *they*, спросили *Are* — отвечаем *they are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Звонок домой",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Один (he, she) — *Is* …? You, they — *Are* …? Отвечаем тем же словом: *is* / *isn't*, *are* / *aren't*, *am* / *'m not*.",
   "items": [
    {
     "names": [
      "Nanny Shine",
      "Larry"
     ],
     "scene": "Нэнни Шайн звонит домой. Трубку берёт Ларри.",
     "lines": [
      {
       "who": 0,
       "t": "Hello, Larry! ___ you watching TV?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "С *you* — *Are*: Are you watching TV?"
        },
        {
         "t": "Is",
         "why": "*Is* — для he, she, it. С *you* нужно *Are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, ___. I'm reading a book.",
       "opts": [
        {
         "t": "I'm not",
         "ok": true,
         "why": "Спросили *Are you* …? — отвечаем про себя: No, *I'm not*."
        },
        {
         "t": "I not",
         "why": "Не хватает *am*: No, *I'm* not."
        },
        {
         "t": "I isn't",
         "why": "*isn't* — для he, she, it. С *I* — *I'm not*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good boy! ___ Lulu sleeping?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Лулу одна (she) — *Is*: Is Lulu sleeping?"
        },
        {
         "t": "Are",
         "why": "*Are* — для you, we, they. Лулу одна — *Is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, she ___. And Chuckles is sleeping too.",
       "opts": [
        {
         "t": "is",
         "ok": true,
         "why": "Спросили *Is* — отвечаем *she is*."
        },
        {
         "t": "are",
         "why": "*are* — для you, we, they. Про Лулу (she) — *is*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ Mum and Dad cooking?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "Мама и папа — двое (they) — *Are*."
        },
        {
         "t": "Is",
         "why": "*Is* — когда один. Мама и папа — двое, нужно *Are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, they ___. They're playing chess.",
       "opts": [
        {
         "t": "aren't",
         "ok": true,
         "why": "Спросили *Are* — отвечаем *they aren't*."
        },
        {
         "t": "isn't",
         "why": "*isn't* — для he, she, it. С *they* — *aren't*."
        }
       ]
      }
     ],
     "why": "Вопрос: *Is* he / she …? *Are* you / they …? Ответ тем же словом: is — isn't, are — aren't, а на *Are you* …? — I am / I'm not.",
     "retry": {
      "names": [
       "Lulu",
       "Grandma"
      ],
      "scene": "Лулу звонит бабушке.",
      "lines": [
       {
        "who": 0,
        "t": "Hi, Grandma! ___ you cooking?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "С *you* — *Are*: Are you cooking?"
         },
         {
          "t": "Is",
          "why": "*Is* — для he, she, it. С *you* нужно *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, ___. I'm drinking tea.",
        "opts": [
         {
          "t": "I'm not",
          "ok": true,
          "why": "Спросили *Are you* …? — отвечаем про себя: No, *I'm not*."
         },
         {
          "t": "I not",
          "why": "Не хватает *am*: No, *I'm* not."
         },
         {
          "t": "I isn't",
          "why": "*isn't* — для he, she, it. С *I* — *I'm not*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Grandpa reading?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Дедушка один (he) — *Is*: Is Grandpa reading?"
         },
         {
          "t": "Are",
          "why": "*Are* — для you, we, they. Дедушка один — *Is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, he ___. He's reading a funny book.",
        "opts": [
         {
          "t": "is",
          "ok": true,
          "why": "Спросили *Is* — отвечаем *he is*."
         },
         {
          "t": "are",
          "why": "*are* — для you, we, they. Про дедушку (he) — *is*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ the cats sleeping?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "Кошек много (they) — *Are*."
         },
         {
          "t": "Is",
          "why": "*Is* — когда один. *cats* — много, нужно *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, they ___. They're playing in the garden.",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Спросили *Are* — отвечаем *they aren't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — для he, she, it. С *they* — *aren't*."
         }
        ]
       }
      ],
      "why": "Вопрос: *Is* he / she …? *Are* you / they …? Ответ тем же словом: is — isn't, are — aren't, а на *Are you* …? — I am / I'm not."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Ответь на вопрос",
   "say": "В скобках сказано, как на самом деле. Выбери короткий ответ.",
   "hint": "Ответ: Yes / No + он, она, они, я + тем же словом, что в начале вопроса (на *Are you* …? — *I am* / *I'm not*). Глагол на *-ing* не повторяем.",
   "items": [
    {
     "q": "Is Grandma drinking tea? (Да.)",
     "opts": [
      {
       "t": "Yes, she is.",
       "ok": true,
       "why": "Бабушка — *she*, спросили *Is* — отвечаем *Yes, she is*."
      },
      {
       "t": "Yes, she drinking.",
       "why": "В коротком ответе глагол на *-ing* не нужен, а *is* нужен: Yes, she *is*."
      },
      {
       "t": "Yes, she are.",
       "why": "*are* — для you, we, they. Бабушка — *she*: Yes, she *is*."
      }
     ],
     "retry": {
      "q": "Is Larry painting? (Да.)",
      "opts": [
       {
        "t": "Yes, he is.",
        "ok": true,
        "why": "Ларри — *he*, спросили *Is* — отвечаем *Yes, he is*."
       },
       {
        "t": "Yes, he painting.",
        "why": "В коротком ответе глагол на *-ing* не нужен, а *is* нужен: Yes, he *is*."
       },
       {
        "t": "Yes, he are.",
        "why": "*are* — для you, we, they. Ларри — *he*: Yes, he *is*."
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
       "why": "Спросили про *you* — отвечаем про себя: *No, I'm not*."
      },
      {
       "t": "No, I isn't.",
       "why": "*isn't* — для he, she, it. С *I* — *I'm not*."
      },
      {
       "t": "No, you aren't.",
       "why": "Спросили «ты?», значит отвечаешь про себя — *I*: No, *I'm not*."
      }
     ],
     "retry": {
      "q": "Are Larry and Lulu sleeping? (Нет.)",
      "opts": [
       {
        "t": "No, they aren't.",
        "ok": true,
        "why": "Ларри и Лулу — *they*, спросили *Are* — отвечаем *No, they aren't*."
       },
       {
        "t": "No, they isn't.",
        "why": "*isn't* — для he, she, it. С *they* — *aren't*."
       },
       {
        "t": "No, they not sleeping.",
        "why": "Не хватает *are*, а *-ing* в коротком ответе не нужен: No, they *aren't*."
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
   "hint": "В вопросе *Is* / *Are* стоит первым. В «нет» — *'m not*, *isn't*, *aren't* стоят перед глаголом на *-ing*.",
   "items": [
    {
     "ru": "Лулу сейчас спит?",
     "words": [
      "is",
      "Lulu",
      "sleeping",
      "now"
     ],
     "extra": [
      "are"
     ],
     "answer": "Is Lulu sleeping now?",
     "why": "Лулу одна — *Is*, и *Is* стоит первым: Is Lulu sleeping now?",
     "extraWhy": {
      "are": "*Are* — для you, we, they. Лулу одна — *Is*."
     },
     "wrong": [
      {
       "a": "lulu is sleeping now",
       "why": "Так получается рассказ «Лулу спит». Чтобы спросить, ставим *Is* первым: *Is* Lulu sleeping now?"
      }
     ],
     "retry": {
      "ru": "Дети играют в футбол?",
      "words": [
       "are",
       "the",
       "children",
       "playing",
       "football"
      ],
      "extra": [
       "is"
      ],
      "answer": "Are the children playing football?",
      "why": "Детей много — *Are*, и *Are* стоит первым.",
      "extraWhy": {
       "is": "*Is* — когда один. *children* — дети, их много: *Are*."
      },
      "wrong": [
       {
        "a": "the children are playing football",
        "why": "Так получается рассказ «Дети играют». Чтобы спросить, ставим *Are* первым: *Are* the children playing football?"
       }
      ]
     }
    },
    {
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
     "why": "*I'm not* + глагол на *-ing*: I'm not watching TV.",
     "extraWhy": {
      "isn't": "*isn't* — для he, she, it. С *I* говорим *I'm not*."
     },
     "retry": {
      "ru": "Ларри не читает книгу.",
      "words": [
       "Larry",
       "isn't",
       "reading",
       "a",
       "book"
      ],
      "extra": [
       "aren't"
      ],
      "answer": "Larry isn't reading a book.",
      "why": "Ларри один — *isn't* + глагол на *-ing*.",
      "extraWhy": {
       "aren't": "*aren't* — для you, we, they. Ларри один — *isn't*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Исправь ошибку",
   "say": "В каждом ответе одна ошибка.",
   "hint": "Ответ — тем же словом, что в начале вопроса: *Is* …? → is / isn't, *Are* they …? → are / aren't. А на *Are you* …? — *I am* / *I'm not*.",
   "items": [
    {
     "s": "Are you playing football? — Yes, I playing.",
     "bad": 7,
     "fix": [
      "am"
     ],
     "opts": [
      "am",
      "is",
      "are"
     ],
     "why": "В коротком ответе глагол на *-ing* не повторяем: Yes, I *am*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is* — для he, she, it. С *I* — *am*."
      },
      {
       "a": [
        "are"
       ],
       "why": "*are* — для you, we, they. С *I* — *am*."
      }
     ],
     "retry": {
      "s": "Is Lulu reading? — Yes, she reading.",
      "bad": 6,
      "fix": [
       "is"
      ],
      "opts": [
       "is",
       "are",
       "am"
      ],
      "why": "В коротком ответе глагол на *-ing* не повторяем: Yes, she *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*are* — для you, we, they. Лулу — *she*: she *is*."
       },
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Лулу — *she*: she *is*."
       }
      ]
     }
    },
    {
     "s": "Is Larry sleeping? — No, he aren't.",
     "bad": 6,
     "fix": [
      "isn't"
     ],
     "opts": [
      "isn't",
      "not",
      "am not"
     ],
     "why": "Спросили *Is* — отвечаем *isn't*: No, he isn't.",
     "wrong": [
      {
       "a": [
        "not"
       ],
       "why": "Одного *not* мало, нужно *is*: he *isn't*."
      },
      {
       "a": [
        "am not"
       ],
       "why": "*am not* — только с I. Ларри — *he*: he *isn't*."
      }
     ],
     "retry": {
      "s": "Are the children singing? — No, they isn't.",
      "bad": 7,
      "fix": [
       "aren't"
      ],
      "opts": [
       "aren't",
       "not",
       "am not"
      ],
      "why": "Спросили *Are* — отвечаем *aren't*: No, they aren't.",
      "wrong": [
       {
        "a": [
         "not"
        ],
        "why": "Одного *not* мало, нужно *are*: they *aren't*."
       },
       {
        "a": [
         "am not"
        ],
        "why": "*am not* — только с I. Дети — *they*: they *aren't*."
       }
      ]
     }
    }
   ]
  }
 ]
};
