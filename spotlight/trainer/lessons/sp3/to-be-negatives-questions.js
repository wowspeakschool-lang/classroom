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
     "{p:Am} I …?\nЯ …?"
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
      "{o:Are} you …?\nТы …?",
      "Yes, I {p:am}.",
      "No, I{p:'m} {r:not}."
     ],
     [
      "{b:Is} he …?\nОн …?",
      "Yes, he {b:is}.",
      "No, he {b:is}{r:n't}."
     ],
     [
      "{o:Are} they …?\nОни …?",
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
  "note": "Спрашивают тебя (*Are you …?*) — отвечаешь про себя: Yes, I am. / No, I'm not.",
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
   "type": "choice",
   "title": "Выбери: am not, isn't или aren't",
   "hint": "I → *am not*. He, she, it → *isn't*. We, you, they → *aren't*.",
   "items": [
    {
     "q": "I ___ at home. I'm at school.",
     "opts": [
      {
       "t": "am not",
       "ok": true,
       "why": "С *I* всегда *am*: I am not (I'm not)."
      },
      {
       "t": "isn't",
       "why": "*isn't* = is not. Оно для he, she, it, а здесь *I*."
      },
      {
       "t": "aren't",
       "why": "*aren't* = are not. Оно для we, you, they. С *I* говорим *am not*."
      }
     ],
     "retry": {
      "q": "I ___ ten. I'm nine.",
      "opts": [
       {
        "t": "am not",
        "ok": true,
        "why": "С *I* всегда *am*: I am not (I'm not)."
       },
       {
        "t": "isn't",
        "why": "*isn't* — для he, she, it, а здесь *I*."
       },
       {
        "t": "aren't",
        "why": "*aren't* — для we, you, they. С *I* говорим *am not*."
       }
      ]
     }
    },
    {
     "q": "Chuckles ___ a cat. He's a monkey.",
     "opts": [
      {
       "t": "isn't",
       "ok": true,
       "why": "Chuckles — он один (*he*), поэтому *isn't*."
      },
      {
       "t": "aren't",
       "why": "*aren't* — для we, you, they. А Chuckles один — это *he*."
      },
      {
       "t": "am not",
       "why": "*am* — только для *I*: I am not. А здесь не I."
      }
     ],
     "retry": {
      "q": "Lulu ___ at home. She's at school.",
      "opts": [
       {
        "t": "isn't",
        "ok": true,
        "why": "Lulu — она одна (*she*), поэтому *isn't*."
       },
       {
        "t": "aren't",
        "why": "*aren't* — для we, you, they. А Lulu одна — это *she*."
       },
       {
        "t": "am not",
        "why": "*am* — только для *I*: I am not. А здесь не I."
       }
      ]
     }
    },
    {
     "q": "We ___ sad. We're happy!",
     "opts": [
      {
       "t": "aren't",
       "ok": true,
       "why": "*We* — значит *are*: we are not = we aren't."
      },
      {
       "t": "isn't",
       "why": "*isn't* — для одного: he, she, it. А *we* — это нас много."
      },
      {
       "t": "am not",
       "why": "*am* — только для *I*: I am not. А здесь не I."
      }
     ],
     "retry": {
      "q": "They ___ pencils. They're pens.",
      "opts": [
       {
        "t": "aren't",
        "ok": true,
        "why": "*They* — значит *are*: they are not = they aren't."
       },
       {
        "t": "isn't",
        "why": "*isn't* — для одного предмета. А *they* — их много."
       },
       {
        "t": "am not",
        "why": "*am* — только для *I*: I am not. А здесь не I."
       }
      ]
     }
    },
    {
     "q": "It ___ a pen. It's a pencil.",
     "opts": [
      {
       "t": "isn't",
       "ok": true,
       "why": "*It* — значит *is*: it is not = it isn't."
      },
      {
       "t": "aren't",
       "why": "*aren't* — для we, you, they. А *it* — один предмет."
      },
      {
       "t": "am not",
       "why": "*am* — только для *I*: I am not. А здесь не I."
      }
     ],
     "retry": {
      "q": "It ___ a rubber. It's a ruler.",
      "opts": [
       {
        "t": "isn't",
        "ok": true,
        "why": "*It* — значит *is*: it is not = it isn't."
       },
       {
        "t": "aren't",
        "why": "*aren't* — для we, you, they. А *it* — один предмет."
       },
       {
        "t": "am not",
        "why": "*am* — только для *I*: I am not. А здесь не I."
       }
      ]
     }
    }
   ]
  },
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
        "t": "the books",
        "c": 2,
        "why": "Книг много — это *they*: Are the books …?"
       },
       {
        "t": "you",
        "c": 2,
        "why": "С *you* всегда *are*: Are you …?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "В вопросе am, is, are стоят *первыми*: *Is* she …? *Are* you …?",
   "items": [
    {
     "ru": "Лулу в школе?",
     "words": [
      "is",
      "Lulu",
      "at",
      "school"
     ],
     "answer": "Is Lulu at school?",
     "why": "В вопросе *is* стоит первым, перед Lulu.",
     "wrong": [
      {
       "a": "Lulu is at school",
       "why": "Так получилось «Лулу в школе» — это не вопрос. В вопросе *is* встаёт перед Lulu."
      }
     ],
     "retry": {
      "ru": "Ларри в саду?",
      "words": [
       "is",
       "Larry",
       "in",
       "the",
       "garden"
      ],
      "answer": "Is Larry in the garden?",
      "why": "В вопросе *is* стоит первым, перед Larry.",
      "wrong": [
       {
        "a": "Larry is in the garden",
        "why": "Так получилось «Ларри в саду» — это не вопрос. В вопросе *is* встаёт перед Larry."
       }
      ]
     }
    },
    {
     "ru": "Ты ученик?",
     "words": [
      "are",
      "you",
      "a",
      "pupil"
     ],
     "answer": "Are you a pupil?",
     "why": "С *you* — *are*, и в вопросе оно стоит первым.",
     "wrong": [
      {
       "a": "you are a pupil",
       "why": "Так получилось «Ты ученик» — это не вопрос. В вопросе *are* встаёт перед you."
      }
     ],
     "retry": {
      "ru": "Это твои книги?",
      "words": [
       "are",
       "they",
       "your",
       "books"
      ],
      "answer": "Are they your books?",
      "why": "С *they* — *are*, и в вопросе оно стоит первым.",
      "wrong": [
       {
        "a": "they are your books",
        "why": "Так получилось «Это твои книги» — это не вопрос. В вопросе *are* встаёт перед they."
       }
      ]
     }
    },
    {
     "ru": "Это твой пенал?",
     "words": [
      "is",
      "it",
      "your",
      "pencil case"
     ],
     "answer": "Is it your pencil case?",
     "why": "Спрашиваем про предмет (*it*) — значит *Is it …?*",
     "wrong": [
      {
       "a": "it is your pencil case",
       "why": "Так получилось «Это твой пенал» — это не вопрос. В вопросе *is* встаёт перед it."
      }
     ],
     "retry": {
      "ru": "Это ластик?",
      "words": [
       "is",
       "it",
       "a",
       "rubber"
      ],
      "answer": "Is it a rubber?",
      "why": "Спрашиваем про предмет (*it*) — значит *Is it …?*",
      "wrong": [
       {
        "a": "it is a rubber",
        "why": "Так получилось «Это ластик» — это не вопрос. В вопросе *is* встаёт перед it."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини пары",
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
   "type": "choice",
   "title": "Выбери краткий ответ",
   "hint": "*Yes* — без not: Yes, I am. *No* — с not: No, I'm not. В ответе «да» не сокращаем: Yes, it is.",
   "items": [
    {
     "q": "Is your bag green? — Yes, ___",
     "opts": [
      {
       "t": "it is.",
       "ok": true,
       "why": "Спрашивают про сумку — это *it*. В ответе «да» пишем полностью: Yes, it is."
      },
      {
       "t": "it's.",
       "why": "В кратком ответе «да» сокращать нельзя: не Yes, it's, а *Yes, it is*."
      },
      {
       "t": "it isn't.",
       "why": "*Yes* — это «да», а *isn't* — «нет». Вместе так не бывает."
      }
     ],
     "retry": {
      "q": "Is Chuckles funny? — Yes, ___",
      "opts": [
       {
        "t": "he is.",
        "ok": true,
        "why": "Chuckles — это *he*. В ответе «да» пишем полностью: Yes, he is."
       },
       {
        "t": "he's.",
        "why": "В кратком ответе «да» сокращать нельзя: не Yes, he's, а *Yes, he is*."
       },
       {
        "t": "he isn't.",
        "why": "*Yes* — это «да», а *isn't* — «нет». Вместе так не бывает."
       }
      ]
     }
    },
    {
     "q": "Are you eight? — No, ___",
     "opts": [
      {
       "t": "I'm not.",
       "ok": true,
       "why": "Спрашивают тебя — отвечаешь про себя: No, I'm not."
      },
      {
       "t": "I aren't.",
       "why": "С *I* не бывает aren't. Только *I'm not*."
      },
      {
       "t": "I am.",
       "why": "*No* — это «нет», значит нужно *not*: No, I'm not."
      }
     ],
     "retry": {
      "q": "Are you at school? — No, ___",
      "opts": [
       {
        "t": "I'm not.",
        "ok": true,
        "why": "Спрашивают тебя — отвечаешь про себя: No, I'm not."
       },
       {
        "t": "I aren't.",
        "why": "С *I* не бывает aren't. Только *I'm not*."
       },
       {
        "t": "I am.",
        "why": "*No* — это «нет», значит нужно *not*: No, I'm not."
       }
      ]
     }
    },
    {
     "q": "Is Larry at school? — No, ___",
     "opts": [
      {
       "t": "he isn't.",
       "ok": true,
       "why": "Larry — мальчик, это *he*: No, he isn't."
      },
      {
       "t": "she isn't.",
       "why": "Larry — мальчик, поэтому *he*, а не she."
      },
      {
       "t": "he aren't.",
       "why": "С *he* — только *is*: he isn't."
      }
     ],
     "retry": {
      "q": "Is Lulu in the garden? — No, ___",
      "opts": [
       {
        "t": "she isn't.",
        "ok": true,
        "why": "Lulu — девочка, это *she*: No, she isn't."
       },
       {
        "t": "he isn't.",
        "why": "Lulu — девочка, поэтому *she*, а не he."
       },
       {
        "t": "she aren't.",
        "why": "С *she* — только *is*: she isn't."
       }
      ]
     }
    },
    {
     "q": "Are Larry and Lulu friends? — Yes, ___",
     "opts": [
      {
       "t": "they are.",
       "ok": true,
       "why": "Larry and Lulu — они, *they*: Yes, they are."
      },
      {
       "t": "they're.",
       "why": "В ответе «да» не сокращаем: *Yes, they are*."
      },
      {
       "t": "he is.",
       "why": "Их двое — значит *they*, а не he."
      }
     ],
     "retry": {
      "q": "Are the pencils red? — Yes, ___",
      "opts": [
       {
        "t": "they are.",
        "ok": true,
        "why": "Карандашей много — это *they*: Yes, they are."
       },
       {
        "t": "they're.",
        "why": "В ответе «да» не сокращаем: *Yes, they are*."
       },
       {
        "t": "it is.",
        "why": "Карандашей много — значит *they*, а не it."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "I — *am*, he/she/it — *is*, we/you/they — *are*. В вопросе am, is, are стоят первыми.",
   "items": [
    {
     "s": "She aren't at school.",
     "bad": 1,
     "fix": [
      "isn't"
     ],
     "opts": [
      "isn't",
      "am not"
     ],
     "why": "*She* — одна, поэтому *isn't*.",
     "wrong": [
      {
       "a": [
        "am not"
       ],
       "why": "*am* — только для I."
      }
     ],
     "retry": {
      "s": "Chuckles aren't a cat.",
      "bad": 1,
      "fix": [
       "isn't"
      ],
      "opts": [
       "isn't",
       "am not"
      ],
      "why": "Chuckles — один (*he*), поэтому *isn't*.",
      "wrong": [
       {
        "a": [
         "am not"
        ],
        "why": "*am* — только для I."
       }
      ]
     }
    },
    {
     "s": "Is you a pupil?",
     "bad": 0,
     "fix": [
      "Are"
     ],
     "opts": [
      "Are",
      "Am"
     ],
     "why": "С *you* всегда *are*.",
     "wrong": [
      {
       "a": [
        "Am"
       ],
       "why": "*Am* — только с I."
      }
     ],
     "retry": {
      "s": "Is they your books?",
      "bad": 0,
      "fix": [
       "Are"
      ],
      "opts": [
       "Are",
       "Am"
      ],
      "why": "С *they* всегда *are*.",
      "wrong": [
       {
        "a": [
         "Am"
        ],
        "why": "*Am* — только с I."
       }
      ]
     }
    },
    {
     "s": "I isn't eight.",
     "bad": 1,
     "fix": [
      "am not",
      "'m not"
     ],
     "opts": [
      "am not",
      "aren't"
     ],
     "why": "С *I* — только *am*: I am not (I'm not).",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "С *I* не бывает aren't."
      }
     ],
     "retry": {
      "s": "I aren't nine.",
      "bad": 1,
      "fix": [
       "am not",
       "'m not"
      ],
      "opts": [
       "am not",
       "isn't"
      ],
      "why": "С *I* — только *am*: I am not (I'm not).",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — для he, she, it, а не для I."
       }
      ]
     }
    },
    {
     "s": "Are Lulu at home?",
     "bad": 0,
     "fix": [
      "Is"
     ],
     "opts": [
      "Is",
      "Am"
     ],
     "why": "Lulu — одна (*she*), поэтому *Is*.",
     "wrong": [
      {
       "a": [
        "Am"
       ],
       "why": "*Am* — только с I."
      }
     ],
     "retry": {
      "s": "Are Larry in the classroom?",
      "bad": 0,
      "fix": [
       "Is"
      ],
      "opts": [
       "Is",
       "Am"
      ],
      "why": "Larry — один (*he*), поэтому *Is*.",
      "wrong": [
       {
        "a": [
         "Am"
        ],
        "why": "*Am* — только с I."
       }
      ]
     }
    }
   ]
  }
 ]
};
