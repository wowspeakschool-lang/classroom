/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-was-were-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 2 · Family moments",
 "topic": "to be (Past: was/were)",
 "title": "Was / were: отрицание и вопросы",
 "video": "7+/Was, were negatives and questions.mp4",
 "memo": {
  "rule": "Хотим сказать «*не был*» — ставим {r:not} после {b:was} / {o:were}. Хотим спросить — ставим {b:Was} / {o:Were} *в начало*.",
  "table": {
   "head": [
    "",
    "{r:Не был …}",
    "Вопрос?"
   ],
   "rows": [
    [
     "*I, he, she, it*\n(Larry)",
     "He {b:was}{r:n't} at home.\nЕго не было дома.",
     "{b:Was} he at home?\nОн был дома?"
    ],
    [
     "*we, you, they*\n(Larry and Lulu)",
     "They {o:were}{r:n't} at school.\nИх не было в школе.",
     "{o:Were} they at school?\nОни были в школе?"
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
      "{b:Was} she …?\nОна была …?",
      "Yes, she {b:was}.",
      "No, she {b:was}{r:n't}."
     ],
     [
      "{o:Were} you …?\nТы был …?",
      "Yes, I {b:was}.",
      "No, I {b:was}{r:n't}."
     ],
     [
      "{o:Were} they …?\nОни были …?",
      "Yes, they {o:were}.",
      "No, they {o:were}{r:n't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "They wasn't at the park.",
    "good": "They weren't at the park.",
    "why": "С *they* — *were*: weren't."
   },
   {
    "bad": "Was you at home?",
    "good": "Were you at home?",
    "why": "С *you* всегда *were*."
   },
   {
    "bad": "Were you at school? — Yes, I were.",
    "good": "Were you at school? — Yes, I was.",
    "why": "Отвечаешь про себя — *I was*."
   }
  ],
  "remember": "Спрашивают тебя (*{o:Were} you …?*) — отвечаешь про себя: Yes, I {b:was}. / No, I {b:was}{r:n't}.",
  "note": "Полностью и коротко: was {r:not} = was{r:n't}, were {r:not} = were{r:n't}.",
  "examples": [
   {
    "en": "I wasn't at school yesterday.",
    "ru": "Вчера я не был в школе."
   },
   {
    "en": "Grandma and Grandpa weren't at home.",
    "ru": "Бабушки и дедушки не было дома."
   },
   {
    "en": "Was Lulu at the zoo? — Yes, she was.",
    "ru": "Лулу была в зоопарке? — Да."
   },
   {
    "en": "Were you at the park yesterday? — No, I wasn't.",
    "ru": "Ты вчера был в парке? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Was или Were?",
   "say": "С какого слова начнётся вопрос? Разложи карточки.",
   "hint": "Один — I, he, she, it — *Was …?* Много (we, they) и *you* — *Were …?*",
   "items": [
    {
     "cols": [
      "*Was* …?",
      "*Were* …?"
     ],
     "why": "Про одного (Lulu, he, it) — *Was …?* Про многих и про *you* — *Were …?*",
     "cards": [
      {
       "t": "… you at home?",
       "c": 1,
       "why": "С *you* всегда *were*: Were you at home?"
      },
      {
       "t": "… Lulu at school?",
       "c": 0,
       "why": "Лулу одна (*she*): Was Lulu at school?"
      },
      {
       "t": "… they happy?",
       "c": 1,
       "why": "*they* — их много: Were they happy?"
      },
      {
       "t": "… he at the zoo?",
       "c": 0,
       "why": "*he* — он один: Was he at the zoo?"
      },
      {
       "t": "… Larry and Lulu in the garden?",
       "c": 1,
       "why": "Ларри и Лулу — их двое (*they*): Were Larry and Lulu in the garden?"
      },
      {
       "t": "… it fun?",
       "c": 0,
       "why": "*it* — одно: Was it fun?"
      }
     ],
     "retry": {
      "cols": [
       "*Was* …?",
       "*Were* …?"
      ],
      "why": "Про одного (she, Chuckles, Nanny Shine) — *Was …?* Про многих (we, Grandma and Grandpa, the monkeys) — *Were …?*",
      "cards": [
       {
        "t": "… she at the park?",
        "c": 0,
        "why": "*she* — она одна: Was she at the park?"
       },
       {
        "t": "… we at the zoo?",
        "c": 1,
        "why": "*we* — нас много: Were we at the zoo?"
       },
       {
        "t": "… Chuckles in the garden?",
        "c": 0,
        "why": "Чаклз один (*he*): Was Chuckles in the garden?"
       },
       {
        "t": "… Grandma and Grandpa at home?",
        "c": 1,
        "why": "Бабушка и дедушка — их двое (*they*): Were Grandma and Grandpa at home?"
       },
       {
        "t": "… the monkeys funny?",
        "c": 1,
        "why": "Обезьянок много (monkey*s*): Were the monkeys funny?"
       },
       {
        "t": "… Nanny Shine at school?",
        "c": 0,
        "why": "Нэнни Шайн одна (*she*): Was Nanny Shine at school?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где ты был?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Вопрос начинается с *Was / Were*. В ответе — то же слово, что в вопросе: Was she …? — Yes, she *was*. Но на *Were you …?* отвечаешь про себя: I *was* / I *wasn't*.",
   "items": [
    {
     "names": [
      "Mummy",
      "Larry"
     ],
     "scene": "Мама спрашивает Ларри, где он был вчера.",
     "lines": [
      {
       "who": 0,
       "t": "Larry, ___ you at the park yesterday?",
       "opts": [
        {
         "t": "were",
         "ok": true,
         "why": "С *you* всегда *were*: Were you at the park?"
        },
        {
         "t": "was",
         "why": "*was* — для I, he, she, it. С *you* — *were*: Were you …?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. I was at school.",
       "opts": [
        {
         "t": "wasn't",
         "ok": true,
         "why": "Ларри отвечает про себя (*I*) — *wasn't*: No, I wasn't."
        },
        {
         "t": "weren't",
         "why": "*weren't* — для we, you, they. Про себя (*I*) — *wasn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ Lulu with you?",
       "opts": [
        {
         "t": "Was",
         "ok": true,
         "why": "Лулу одна (*she*) — *Was* Lulu with you?"
        },
        {
         "t": "Were",
         "why": "*Were* — для we, you, they. Лулу одна — *Was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, she ___. And Chuckles was with us too!",
       "opts": [
        {
         "t": "was",
         "ok": true,
         "why": "Короткий ответ про Лулу (*she*) — Yes, she *was*."
        },
        {
         "t": "were",
         "why": "*were* — для we, you, they. С *she* — *was*: Yes, she was."
        }
       ]
      }
     ],
     "why": "Вопрос: *Was* he/she/it …? *Were* you/they …? Ответ: про Лулу — Yes, she was. Про себя (*Were you …?*) — No, I wasn't.",
     "retry": {
      "names": [
       "Nanny Shine",
       "Lulu"
      ],
      "scene": "Нэнни Шайн спрашивает Лулу про зоопарк.",
      "lines": [
       {
        "who": 0,
        "t": "Lulu, ___ you at the zoo last week?",
        "opts": [
         {
          "t": "were",
          "ok": true,
          "why": "С *you* всегда *were*: Were you at the zoo?"
         },
         {
          "t": "was",
          "why": "*was* — для I, he, she, it. С *you* — *were*: Were you …?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___! It was great!",
        "opts": [
         {
          "t": "was",
          "ok": true,
          "why": "Лулу отвечает про себя (*I*) — Yes, I *was*."
         },
         {
          "t": "were",
          "why": "*were* — для we, you, they. Про себя (*I*) — *was*: Yes, I was."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ the monkeys funny?",
        "opts": [
         {
          "t": "Were",
          "ok": true,
          "why": "Обезьянок много (*they*) — *Were* the monkeys funny?"
         },
         {
          "t": "Was",
          "why": "*Was* — когда один. Обезьянок много (monkey*s*) — *Were*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, they ___. They were sad.",
        "opts": [
         {
          "t": "weren't",
          "ok": true,
          "why": "Ответ про обезьянок (*they*) — No, they *weren't*."
         },
         {
          "t": "wasn't",
          "why": "*wasn't* — для одного. *they* — их много: No, they weren't."
         }
        ]
       }
      ],
      "why": "Вопрос: *Was* he/she/it …? *Were* you/they …? Ответ: про обезьянок — No, they weren't. Про себя (*Were you …?*) — Yes, I was."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Найди ответ на каждый вопрос.",
   "hint": "Смотри, *про кого* вопрос: Larry — *he*, Lulu — *she*, you — отвечаешь *I*, Mummy and Daddy — *they*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Were you at school yesterday?",
       "r": "Yes, I was.",
       "why": "Спрашивают тебя (*you*) — отвечаешь про себя: Yes, I was."
      },
      {
       "l": "Was Lulu at the zoo?",
       "r": "No, she wasn't.",
       "why": "Лулу — это *she*: No, she wasn't."
      },
      {
       "l": "Was Larry happy?",
       "r": "Yes, he was.",
       "why": "Ларри — это *he*: Yes, he was."
      },
      {
       "l": "Were Mummy and Daddy at home?",
       "r": "No, they weren't.",
       "why": "Мама и папа — это *they*: No, they weren't."
      },
      {
       "l": "Was it a nice day?",
       "r": "Yes, it was.",
       "why": "*it* — так и отвечаем: Yes, it was."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Was Grandpa at the park?",
        "r": "Yes, he was.",
        "why": "Дедушка — это *he*: Yes, he was."
       },
       {
        "l": "Were you at the zoo?",
        "r": "No, I wasn't.",
        "why": "Спрашивают тебя (*you*) — отвечаешь про себя: No, I wasn't."
       },
       {
        "l": "Were Larry and Lulu in the garden?",
        "r": "Yes, they were.",
        "why": "Ларри и Лулу — это *they*: Yes, they were."
       },
       {
        "l": "Was Nanny Shine at home?",
        "r": "No, she wasn't.",
        "why": "Нэнни Шайн — это *she*: No, she wasn't."
       },
       {
        "l": "Was it fun?",
        "r": "Yes, it was.",
        "why": "*it* — так и отвечаем: Yes, it was."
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
   "hint": "Вопрос — *Was / Were* в начале. «Не был» — *wasn't / weren't* после того, *кто*.",
   "items": [
    {
     "ru": "Ты вчера был в парке?",
     "words": [
      "were",
      "you",
      "at",
      "the",
      "park",
      "yesterday"
     ],
     "extra": [
      "was"
     ],
     "answer": "Were you at the park yesterday?",
     "why": "Вопрос — *Were* в начале, а с *you* всегда *were*.",
     "extraWhy": {
      "was": "*was* — для I, he, she, it. С *you* — *were*: Were you …?"
     },
     "wrong": [
      {
       "a": "you were at the park yesterday",
       "why": "Так получается рассказ, а не вопрос. В вопросе *Were* стоит первым: Were you at the park yesterday?"
      }
     ],
     "retry": {
      "ru": "Лулу была в школе на прошлой неделе?",
      "words": [
       "was",
       "Lulu",
       "at",
       "school",
       "last week"
      ],
      "extra": [
       "were"
      ],
      "answer": "Was Lulu at school last week?",
      "why": "Вопрос — *Was* в начале. Лулу одна (*she*) — *Was*.",
      "extraWhy": {
       "were": "*were* — для we, you, they. Лулу одна — *Was*."
      },
      "wrong": [
       {
        "a": "lulu was at school last week",
        "why": "Так получается рассказ, а не вопрос. В вопросе *Was* стоит первым: Was Lulu at school last week?"
       }
      ]
     }
    },
    {
     "ru": "Бабушки и дедушки не было дома.",
     "words": [
      "Grandma",
      "and",
      "Grandpa",
      "weren't",
      "at",
      "home"
     ],
     "extra": [
      "wasn't"
     ],
     "answer": "Grandma and Grandpa weren't at home.",
     "alt": [
      "Grandpa and Grandma weren't at home."
     ],
     "why": "Бабушка и дедушка — их двое (*they*), значит *weren't*.",
     "extraWhy": {
      "wasn't": "*wasn't* — для одного. Бабушка и дедушка — двое: *weren't*."
     },
     "retry": {
      "ru": "Чаклза не было в саду.",
      "words": [
       "Chuckles",
       "wasn't",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "weren't"
      ],
      "answer": "Chuckles wasn't in the garden.",
      "why": "Чаклз один (*he*) — *wasn't*.",
      "extraWhy": {
       "weren't": "*weren't* — для we, you, they. Чаклз один — *wasn't*."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Посмотри, *про кого* речь: один (I, he, she, it) — *was / wasn't*, много и you — *were / weren't*.",
   "items": [
    {
     "s": "They wasn't at school yesterday.",
     "bad": 1,
     "fix": [
      "weren't"
     ],
     "opts": [
      "weren't",
      "aren't"
     ],
     "why": "*They* — их много, значит *weren't*.",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "*aren't* — это сейчас. А *yesterday* — вчера, это уже было: *weren't*."
      }
     ],
     "pick": {
      "0": "*They* стоит правильно — ошибка в слове после него.",
      "4": "*yesterday* — вчера, здесь всё верно."
     },
     "retry": {
      "s": "Lulu weren't at the park last week.",
      "bad": 1,
      "fix": [
       "wasn't"
      ],
      "opts": [
       "wasn't",
       "isn't"
      ],
      "why": "Лулу одна (*she*) — значит *wasn't*.",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — это сейчас. А *last week* — это уже было: *wasn't*."
       }
      ],
      "pick": {
       "0": "*Lulu* стоит правильно — ошибка в слове после неё.",
       "4": "*park* — здесь всё верно."
      }
     }
    },
    {
     "s": "Was you at home yesterday?",
     "bad": 0,
     "fix": [
      "Were"
     ],
     "opts": [
      "Were",
      "Are"
     ],
     "why": "С *you* всегда *were*: Were you at home yesterday?",
     "wrong": [
      {
       "a": [
        "Are"
       ],
       "why": "*Are* — это сейчас. А *yesterday* — вчера, значит *Were*."
      }
     ],
     "pick": {
      "1": "*you* стоит правильно — ошибка в слове перед ним.",
      "4": "*yesterday* — вчера, здесь всё верно."
     },
     "retry": {
      "s": "Were Larry at school yesterday?",
      "bad": 0,
      "fix": [
       "Was"
      ],
      "opts": [
       "Was",
       "Is"
      ],
      "why": "Ларри один (*he*) — *Was* Larry at school yesterday?",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "*Is* — это сейчас. А *yesterday* — вчера, значит *Was*."
       }
      ],
      "pick": {
       "1": "*Larry* стоит правильно — ошибка в слове перед ним.",
       "4": "*yesterday* — вчера, здесь всё верно."
      }
     }
    },
    {
     "s": "Were you at the zoo? — Yes, I were.",
     "bad": 8,
     "fix": [
      "was"
     ],
     "opts": [
      "was",
      "am"
     ],
     "why": "Отвечаешь про себя (*I*) — Yes, I *was*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — это сейчас. Спросили *Were you …?* — про то, что было: Yes, I *was*."
      }
     ],
     "pick": {
      "0": "*Were you …?* — верно, с *you* всегда *were*. Ошибка в ответе.",
      "7": "*I* стоит правильно: отвечаешь про себя."
     },
     "retry": {
      "s": "Was Grandma at home? — No, she weren't.",
      "bad": 7,
      "fix": [
       "wasn't"
      ],
      "opts": [
       "wasn't",
       "isn't"
      ],
      "why": "Бабушка одна (*she*) — No, she *wasn't*.",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "*isn't* — это сейчас. Спросили *Was …?* — отвечаем тем же: No, she *wasn't*."
       }
      ],
      "pick": {
       "0": "*Was Grandma …?* — верно, бабушка одна. Ошибка в ответе.",
       "6": "*she* стоит правильно: бабушка — это she."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли ответили?",
   "say": "Прочитай вопрос и ответ. Ответ правильный?",
   "hint": "Ответ — тем же словом, что и вопрос: *Was …?* — was / wasn't, *Were …?* — were / weren't. Но на *Were you …?* — *I was*.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Were you at school? — Yes, I was.",
       "ok": true,
       "why": "Спросили тебя — отвечаешь про себя: Yes, I was. Всё верно.",
       "brief": "Про себя — I was."
      },
      {
       "s": "Was Larry at home? — No, he weren't.",
       "ok": false,
       "why": "Ларри один (*he*) — нужно *wasn't*: No, he wasn't.",
       "brief": "he — wasn't."
      },
      {
       "s": "Were they at the park? — Yes, they were.",
       "ok": true,
       "why": "*they* — их много: Yes, they were. Всё верно.",
       "brief": "they — were."
      },
      {
       "s": "Was Lulu happy? — Yes, she is.",
       "ok": false,
       "why": "Спросили *Was …?* — про то, что было. Отвечаем тоже *was*: Yes, she was.",
       "brief": "Was …? — she was."
      },
      {
       "s": "Were you and Lulu at the zoo? — No, we weren't.",
       "ok": true,
       "why": "*you and Lulu* — это *мы* (*we*): No, we weren't. Всё верно.",
       "brief": "we — weren't."
      }
     ],
     "why": "Ответ — тем же словом: Was he …? — he was / wasn't. Were they …? — they were / weren't. Were you …? — I was / wasn't.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Was Chuckles in the garden? — Yes, he was.",
        "ok": true,
        "why": "Чаклз — это *he*: Yes, he was. Всё верно.",
        "brief": "he — was."
       },
       {
        "s": "Were you at home? — No, I weren't.",
        "ok": false,
        "why": "Про себя (*I*) — *wasn't*: No, I wasn't.",
        "brief": "I — wasn't."
       },
       {
        "s": "Was Nanny Shine at the park? — No, she wasn't.",
        "ok": true,
        "why": "Нэнни Шайн — это *she*: No, she wasn't. Всё верно.",
        "brief": "she — wasn't."
       },
       {
        "s": "Were Mummy and Daddy at home? — Yes, they was.",
        "ok": false,
        "why": "Мама и папа — это *they*, нужно *were*: Yes, they were.",
        "brief": "they — were."
       },
       {
        "s": "Was it a nice day? — Yes, it was.",
        "ok": true,
        "why": "*it* — так и отвечаем: Yes, it was. Всё верно.",
        "brief": "it — was."
       }
      ],
      "why": "Ответ — тем же словом: Was she …? — she was / wasn't. Were they …? — they were / weren't. Were you …? — I was / wasn't."
     }
    }
   ]
  }
 ]
};
