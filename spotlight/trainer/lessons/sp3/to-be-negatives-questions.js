/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-to-be-negatives-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 1 · School days",
 "topic": "to be (Present)",
 "title": "To be: отрицание и вопросы",
 "video": "7+/To_be_Negatives_Questions.mp4",
 "memo": {
  "rule": "Хотим сказать «*не*» — ставим {r:not} после {p:am}, {b:is}, {o:are}. Хотим спросить — ставим {p:am}, {b:is}, {o:are} *в начало*.",
  "table": {
   "head": [
    "",
    "{r:Не …}",
    "Вопрос?"
   ],
   "rows": [
    [
     "*I*\nя",
     "I{p:'m} {r:not} at home.\nЯ не дома.",
     "{p:Am} I right?\nЯ прав?"
    ],
    [
     "*he, she, it*\n(Lulu)",
     "She {b:is}{r:n't} at school.\nОна не в школе.",
     "{b:Is} Lulu at school?\nЛулу в школе?"
    ],
    [
     "*we, you, they*\n(Larry and Lulu)",
     "We {o:are}{r:n't} sad.\nМы не грустные.",
     "{o:Are} you a pupil?\nТы ученик?"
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
      "{o:Are} you …?\nТы …?",
      "Yes, I {p:am}.",
      "No, I{p:'m} {r:not}."
     ],
     [
      "{b:Is} he …?\nОн …?",
      "Yes, he {b:is}.",
      "No, he {b:is}{r:n't}."
     ],
     [
      "{o:Are} they …?\nОни …?",
      "Yes, they {o:are}.",
      "No, they {o:are}{r:n't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She aren't at school.",
    "good": "She isn't at school.",
    "why": "Она одна — *is*."
   },
   {
    "bad": "Is you a pupil?",
    "good": "Are you a pupil?",
    "why": "С *you* всегда *are*."
   },
   {
    "bad": "Is it green? — Yes, it's.",
    "good": "Is it green? — Yes, it is.",
    "why": "В ответе «да» не сокращаем."
   }
  ],
  "remember": "С *I* — только {p:am}: I{p:'m} {r:not}. «I isn't» и «I aren't» не бывает!",
  "note": "Полностью и коротко: is not = {b:is}{r:n't}, are not = {o:are}{r:n't}, I am not = I{p:'m} {r:not}. Спрашивают тебя (*Are you …?*) — отвечаешь про себя: Yes, I am.",
  "examples": [
   {
    "en": "I'm not at home. I'm at school.",
    "ru": "Я не дома. Я в школе."
   },
   {
    "en": "It isn't a pen. It's a pencil.",
    "ru": "Это не ручка. Это карандаш."
   },
   {
    "en": "Are you a pupil? — Yes, I am.",
    "ru": "Ты ученик? — Да."
   },
   {
    "en": "Is Larry at school? — No, he isn't.",
    "ru": "Ларри в школе? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Am, Is или Are? Разложи слова",
   "say": "С какого слова начнётся вопрос?",
   "hint": "*Am* — только с I. *Is* — с he, she, it (один человек или предмет). *Are* — с you, we, they.",
   "items": [
    {
     "cols": [
      "*Am* …?",
      "*Is* …?",
      "*Are* …?"
     ],
     "why": "I → Am; he, she, it → Is; you, we, they → Are.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С *I* — только *am*: Am I …?"
      },
      {
       "t": "he",
       "c": 1,
       "why": "*he* — один, значит *Is he …?*"
      },
      {
       "t": "Lulu",
       "c": 1,
       "why": "Lulu — это *she*: Is Lulu …?"
      },
      {
       "t": "my schoolbag",
       "c": 1,
       "why": "Портфель — один предмет, *it*: Is my schoolbag …?"
      },
      {
       "t": "you",
       "c": 2,
       "why": "С *you* всегда *are*: Are you …?"
      },
      {
       "t": "they",
       "c": 2,
       "why": "*they* — их много: Are they …?"
      },
      {
       "t": "Larry and Lulu",
       "c": 2,
       "why": "Larry and Lulu — их двое, это *they*: Are Larry and Lulu …?"
      }
     ],
     "retry": {
      "cols": [
       "*Am* …?",
       "*Is* …?",
       "*Are* …?"
      ],
      "why": "I → Am; he, she, it → Is; you, we, they → Are.",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "С *I* — только *am*: Am I …?"
       },
       {
        "t": "she",
        "c": 1,
        "why": "*she* — одна, значит *Is she …?*"
       },
       {
        "t": "Chuckles",
        "c": 1,
        "why": "Chuckles — это *he*: Is Chuckles …?"
       },
       {
        "t": "it",
        "c": 1,
        "why": "*it* — один предмет: Is it …?"
       },
       {
        "t": "we",
        "c": 2,
        "why": "*we* — нас много: Are we …?"
       },
       {
        "t": "you",
        "c": 2,
        "why": "С *you* всегда *are*: Are you …?"
       },
       {
        "t": "my pencils",
        "c": 2,
        "why": "Карандашей много — это *they*: Are my pencils …?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что в портфеле?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Вопрос начинается с *Is* или *Are*. Ответ «да» — без not: Yes, it *is*. Ответ «нет» — с not: No, it *isn't*.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу играют в угадайку: что лежит в портфеле у Лулу?",
     "lines": [
      {
       "who": 1,
       "t": "Guess what's in my schoolbag, Larry!"
      },
      {
       "who": 0,
       "t": "___ it a book?",
       "opts": [
        {
         "t": "Is",
         "ok": true,
         "why": "Спрашиваем про один предмет (*it*) — *Is it …?*"
        },
        {
         "t": "Are",
         "why": "*Are* — для you, we, they. С *it* — *Is*."
        },
        {
         "t": "Am",
         "why": "*Am* — только с *I*. С *it* — *Is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, it ___.",
       "opts": [
        {
         "t": "isn't",
         "ok": true,
         "why": "*No* — «нет», нужно *not*. *it* — значит *isn't*: No, it isn't."
        },
        {
         "t": "aren't",
         "why": "*aren't* — для we, you, they. С *it* — *isn't*."
        },
        {
         "t": "is",
         "why": "*No* — это «нет», значит нужно *not*: No, it isn't."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is it a ruler?"
      },
      {
       "who": 1,
       "t": "Yes, ___! Well done!",
       "opts": [
        {
         "t": "it is",
         "ok": true,
         "why": "В ответе «да» пишем полностью: Yes, it is."
        },
        {
         "t": "it's",
         "why": "В кратком ответе «да» сокращать нельзя: не Yes, it's, а *Yes, it is*."
        },
        {
         "t": "it isn't",
         "why": "*Yes* — это «да», а *isn't* — «нет». Вместе так не бывает."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ your pens in the schoolbag too?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "Ручек много — это *they*, поэтому *Are*: Are your pens …?"
        },
        {
         "t": "Is",
         "why": "*Is* — для одного предмета. Ручек много — нужно *Are*."
        },
        {
         "t": "Am",
         "why": "*Am* — только с *I*. Про ручки — *Are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, they ___. They're on my desk.",
       "opts": [
        {
         "t": "aren't",
         "ok": true,
         "why": "*they* — значит *are*, а «нет» — *aren't*: No, they aren't."
        },
        {
         "t": "isn't",
         "why": "*isn't* — для одного: he, she, it. Ручек много — *aren't*."
        },
        {
         "t": "are",
         "why": "*No* — это «нет», значит нужно *not*: No, they aren't."
        }
       ]
      }
     ],
     "why": "Вопрос: *Is it …?* / *Are they …?* Ответ: Yes, it *is*. / No, it *isn't*. / No, they *aren't*.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Larry"
      ],
      "scene": "Нэнни Шайн встречает Ларри после школы.",
      "lines": [
       {
        "who": 0,
        "t": "___ you hungry, Larry?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "С *you* всегда *are*: Are you hungry?"
         },
         {
          "t": "Is",
          "why": "*Is* — для he, she, it. С *you* — *Are*."
         },
         {
          "t": "Am",
          "why": "*Am* — только с *I*. С *you* — *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, ___. I'm OK, thank you.",
        "opts": [
         {
          "t": "I'm not",
          "ok": true,
          "why": "Спрашивают тебя — отвечаешь про себя: No, I'm not."
         },
         {
          "t": "I aren't",
          "why": "С *I* не бывает aren't. Только *I'm not*."
         },
         {
          "t": "I am",
          "why": "*No* — это «нет», значит нужно *not*: No, I'm not."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ Lulu in her room?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "Лулу одна — это *she*, поэтому *Is Lulu …?*"
         },
         {
          "t": "Are",
          "why": "*Are* — когда их много. Лулу одна — *Is*."
         },
         {
          "t": "Am",
          "why": "*Am* — только с *I*. Про Лулу — *Is*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, ___. She's with Chuckles.",
        "opts": [
         {
          "t": "she is",
          "ok": true,
          "why": "Лулу — девочка, *she*. В ответе «да» пишем полностью: Yes, she is."
         },
         {
          "t": "she's",
          "why": "В кратком ответе «да» сокращать нельзя: не Yes, she's, а *Yes, she is*."
         },
         {
          "t": "he is",
          "why": "Лулу — девочка, поэтому *she*, а не he."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are Tom and Ben in the garden?"
       },
       {
        "who": 1,
        "t": "No, they ___. They're at home.",
        "opts": [
         {
          "t": "aren't",
          "ok": true,
          "why": "Том и Бен — это *they*: No, they aren't."
         },
         {
          "t": "isn't",
          "why": "*isn't* — для одного. Тома и Бена двое — *aren't*."
         },
         {
          "t": "are",
          "why": "*No* — это «нет», значит нужно *not*: No, they aren't."
         }
        ]
       }
      ],
      "why": "Вопрос: *Are you …?* / *Is Lulu …?* Ответ: No, *I'm not*. / Yes, she *is*. / No, they *aren't*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
   "say": "Найди каждому слева пару справа.",
   "hint": "Обычно отвечаем тем же словом, что в вопросе: *Is …?* → Yes, he/she/it *is*. Но на *Are you …?* отвечаем про себя: Yes, I *am*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Are you a pupil?",
       "r": "Yes, I am.",
       "why": "Спрашивают тебя (*you*) — отвечаешь про себя: I am."
      },
      {
       "l": "Is Chuckles a monkey?",
       "r": "Yes, he is.",
       "why": "Chuckles — он (*he*): Yes, he is."
      },
      {
       "l": "Is it a book?",
       "r": "No, it isn't.",
       "why": "Про предмет — *it*: No, it isn't."
      },
      {
       "l": "Are Larry and Lulu at home?",
       "r": "No, they aren't.",
       "why": "Larry and Lulu — они (*they*): No, they aren't."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Are you nine?",
        "r": "No, I'm not.",
        "why": "Спрашивают тебя (*you*) — отвечаешь про себя: I'm not."
       },
       {
        "l": "Is Lulu happy?",
        "r": "Yes, she is.",
        "why": "Lulu — она (*she*): Yes, she is."
       },
       {
        "l": "Is it a ruler?",
        "r": "Yes, it is.",
        "why": "Про предмет — *it*: Yes, it is."
       },
       {
        "l": "Are they your pens?",
        "r": "No, they aren't.",
        "why": "*they* — они: No, they aren't."
       }
      ]
     }
    },
    {
     "pairs": [
      {
       "l": "I am not",
       "r": "I'm not",
       "why": "am not → *'m not*: I'm not."
      },
      {
       "l": "she is not",
       "r": "she isn't",
       "why": "is not → *isn't*."
      },
      {
       "l": "we are not",
       "r": "we aren't",
       "why": "are not → *aren't*."
      },
      {
       "l": "it is not",
       "r": "it isn't",
       "why": "is not → *isn't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I am not",
        "r": "I'm not",
        "why": "am not → *'m not*: I'm not."
       },
       {
        "l": "he is not",
        "r": "he isn't",
        "why": "is not → *isn't*."
       },
       {
        "l": "they are not",
        "r": "they aren't",
        "why": "are not → *aren't*."
       },
       {
        "l": "Lulu is not",
        "r": "Lulu isn't",
        "why": "is not → *isn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "say": "Ларри пишет предложения с «не». Но он ошибся.",
   "hint": "Про одного (he, she, it) — *isn't*. Про многих (we, you, they) — *aren't*.",
   "items": [
    {
     "task": "Нажми на все *isn't* и *aren't*, которые стоят неправильно.",
     "text": "Chuckles isn't a cat. Lulu and I isn't at home. We're at school. My pencils aren't red. Nanny Shine aren't sad.",
     "ok": [
      7,
      19
     ],
     "notes": {
      "1": "Чаклз один — *isn't* стоит правильно.",
      "7": "Лулу и я — это *we*, нас двое. Нужно *aren't*: Lulu and I aren't at home.",
      "15": "Карандашей много — *aren't* стоит правильно.",
      "19": "Нэнни Шайн одна — это *she*. Нужно *isn't*: Nanny Shine isn't sad."
     },
     "why": "Один (Chuckles, Nanny Shine) — *isn't*. Много (Lulu and I, my pencils) — *aren't*.",
     "retry": {
      "task": "Нажми на все *isn't* и *aren't*, которые стоят неправильно.",
      "text": "My pens isn't in my schoolbag. Lulu isn't in the garden. Tom and Ben aren't in class. My rubber aren't green. It's blue.",
      "ok": [
       2,
       19
      ],
      "notes": {
       "2": "Ручек много — это *they*. Нужно *aren't*: My pens aren't in my schoolbag.",
       "7": "Лулу одна — *isn't* стоит правильно.",
       "14": "Том и Бен — их двое, *aren't* стоит правильно.",
       "19": "Ластик один — это *it*. Нужно *isn't*: My rubber isn't green."
      },
      "why": "Один (Lulu, my rubber) — *isn't*. Много (my pens, Tom and Ben) — *aren't*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три ответа правильные, один — нет.",
   "hint": "«Да» — без not и без сокращения: Yes, it *is*. «Нет» — с not: No, *I'm not*. С I — только *am*.",
   "items": [
    {
     "q": "Какой краткий ответ неправильный?",
     "cards": [
      {
       "t": "Yes, I am.",
       "why": "Да, с *I* — *am*. Всё верно."
      },
      {
       "t": "No, she isn't.",
       "why": "Нет, с *she* — *isn't*. Всё верно."
      },
      {
       "t": "Yes, they are.",
       "why": "Да, с *they* — *are*. Всё верно."
      },
      {
       "t": "Yes, it's.",
       "ok": true,
       "why": "В ответе «да» не сокращаем: не Yes, it's, а *Yes, it is*."
      }
     ],
     "why": "«Да» — полностью: Yes, it is. «Нет» — с not: No, she isn't.",
     "retry": {
      "q": "Какой краткий ответ неправильный?",
      "cards": [
       {
        "t": "No, I'm not.",
        "why": "Нет, с *I* — *'m not*. Всё верно."
       },
       {
        "t": "Yes, he is.",
        "why": "Да, с *he* — *is*. Всё верно."
       },
       {
        "t": "No, they aren't.",
        "why": "Нет, с *they* — *aren't*. Всё верно."
       },
       {
        "t": "No, I aren't.",
        "ok": true,
        "why": "С *I* не бывает aren't. Правильно: *No, I'm not*."
       }
      ],
      "why": "С *I* — только *am*: No, I'm not. С *they* — *aren't*, с *he* — *is*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее!",
   "hint": "В вопросе am, is, are стоят *первыми*: *Are* you …? Когда говорим «не», *not* стоит после am, is, are: I am *not* …",
   "items": [
    {
     "ru": "Ты ученик?",
     "words": [
      "Are",
      "you",
      "a",
      "pupil"
     ],
     "extra": [
      "Is"
     ],
     "answer": "Are you a pupil?",
     "why": "С *you* — *are*, и в вопросе оно стоит первым.",
     "extraWhy": {
      "Is": "*Is* — для he, she, it. С *you* — *Are*."
     },
     "wrong": [
      {
       "a": "you are a pupil",
       "why": "Так получилось «Ты ученик» — это не вопрос. В вопросе *are* встаёт перед you."
      }
     ],
     "retry": {
      "ru": "Лулу в школе?",
      "words": [
       "Is",
       "Lulu",
       "at",
       "school"
      ],
      "extra": [
       "Are"
      ],
      "answer": "Is Lulu at school?",
      "why": "Лулу одна — *is*, и в вопросе оно стоит первым.",
      "extraWhy": {
       "Are": "*Are* — когда их много. Лулу одна — *Is*."
      },
      "wrong": [
       {
        "a": "lulu is at school",
        "why": "Так получилось «Лулу в школе» — это не вопрос. В вопросе *is* встаёт перед Lulu."
       }
      ]
     }
    },
    {
     "ru": "Я не дома.",
     "words": [
      "I",
      "am",
      "not",
      "at",
      "home"
     ],
     "extra": [
      "is"
     ],
     "answer": "I am not at home.",
     "why": "С *I* — *am*, а *not* стоит после него: I am not.",
     "extraWhy": {
      "is": "*is* — для he, she, it. С *I* — только *am*."
     },
     "wrong": [
      {
       "a": "i not am at home",
       "why": "*not* стоит после am: I am not at home."
      }
     ],
     "retry": {
      "ru": "Они не в саду.",
      "words": [
       "They",
       "are",
       "not",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "is"
      ],
      "answer": "They are not in the garden.",
      "why": "*They* — *are*, а *not* стоит после него: they are not.",
      "extraWhy": {
       "is": "*is* — для одного. С *they* — *are*."
      },
      "wrong": [
       {
        "a": "they not are in the garden",
        "why": "*not* стоит после are: They are not in the garden."
       }
      ]
     }
    }
   ]
  }
 ]
};
