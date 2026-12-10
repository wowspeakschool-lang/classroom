/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-to-be",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "to be (Present)",
 "title": "to be: am / is / are, isn't, Are you…?",
 "memo": {
  "rule": "*to be* — единственный глагол, который меняется по лицам: {p:am}, {b:is}, {o:are}. По-русски его обычно не переводим («Мне двенадцать», «Она из Канады»), но по-английски он нужен *всегда*.",
  "table": {
   "head": [
    "",
    "{g:Утверждение}",
    "{r:Отрицание}"
   ],
   "rows": [
    [
     "*I*",
     "I {p:am} = I{p:'m}\nI'm twelve.\nМне двенадцать.",
     "I{p:'m not} ten.\nМне не десять."
    ],
    [
     "*he / she / it*",
     "{b:is} = {b:'s}\nShe's from Canada.\nОна из Канады.",
     "{b:isn't} = is not\nHe isn't English.\nОн не англичанин."
    ],
    [
     "*you / we / they*",
     "{o:are} = {o:'re}\nThey're cousins.\nОни двоюродные братья.",
     "{o:aren't} = are not\nWe aren't twins.\nМы не близнецы."
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопрос и краткий ответ: am / is / are — в начало",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "{p:Am} I late?\nЯ опоздал?",
      "Yes, you {o:are}. / No, you {o:aren't}.\nДа. / Нет."
     ],
     [
      "{b:Is} she your sister?\nОна твоя сестра?",
      "Yes, she {b:is}. / No, she {b:isn't}.\nДа. / Нет."
     ],
     [
      "{o:Are} they from Scotland?\nОни из Шотландии?",
      "Yes, they {o:are}. / No, they {o:aren't}.\nДа. / Нет."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She from Canada.",
    "good": "She's from Canada.",
    "why": "По-английски is пропускать нельзя."
   },
   {
    "bad": "Yes, I'm.",
    "good": "Yes, I am.",
    "why": "В кратком «да» не сокращаем."
   },
   {
    "bad": "I amn't twelve.",
    "good": "I'm not twelve.",
    "why": "am not не сливается: *I'm not*."
   }
  ],
  "remember": "В вопросе {p:am} / {b:is} / {o:are} встаёт *в начало*: You are twelve. → {o:Are} you twelve?",
  "note": "Сокращают отрицание так: is not = isn't, are not = aren't, а am not — только I'm not. В кратком «нет» сокращать можно: No, I'm not. No, he isn't.",
  "examples": [
   {
    "en": "I'm Sasha. I'm twelve and I'm from Russia.",
    "ru": "Я Саша. Мне двенадцать, я из России."
   },
   {
    "en": "My cousins aren't English. They're from Canada.",
    "ru": "Мои двоюродные братья не англичане. Они из Канады."
   },
   {
    "en": "Is your dad a teacher? — No, he isn't. He's a doctor.",
    "ru": "Твой папа учитель? — Нет. Он врач."
   },
   {
    "en": "Are you and Kate sisters? — Yes, we are.",
    "ru": "Вы с Кейт сёстры? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Анкета для клуба",
   "say": "Выбери правильный вариант.",
   "hint": "I — *am*; he, she, it и один человек — *is*; you, we, they и несколько человек — *are*. В кратком «да» не сокращаем: Yes, I am.",
   "items": [
    {
     "names": [
      "Mrs Green",
      "Leo"
     ],
     "scene": "Лео записывается в школьный клуб. Миссис Грин заполняет его карточку.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! What ___ your name?",
       "opts": [
        {
         "t": "is",
         "why": "name — одно имя, it: *What is your name?*",
         "ok": true
        },
        {
         "t": "are",
         "why": "*are* — для you, we, they. name — одно: *is*."
        },
        {
         "t": "am",
         "why": "*am* — только с I. Здесь name — *is*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My name's Leo Harris. I ___ twelve.",
       "opts": [
        {
         "t": "'m",
         "why": "С I — *am*, коротко *I'm*.",
         "ok": true
        },
        {
         "t": "'s",
         "why": "*'s* (is) — для he, she, it. С I — *'m*."
        },
        {
         "t": "'re",
         "why": "*'re* (are) — для you, we, they. С I — *'m*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ you from London, Leo?",
       "opts": [
        {
         "t": "Are",
         "why": "С you — *Are*, в начале вопроса.",
         "ok": true
        },
        {
         "t": "Is",
         "why": "*Is* — для he, she, it. С you — *Are*."
        },
        {
         "t": "Do",
         "why": "С to be do не нужен: *Are you from…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. I'm from Edinburgh. It's in Scotland.",
       "opts": [
        {
         "t": "'m not",
         "why": "Краткое «нет» про себя: *No, I'm not.*",
         "ok": true
        },
        {
         "t": "amn't",
         "why": "Формы amn't нет. Только *I'm not*."
        },
        {
         "t": "aren't",
         "why": "*aren't* — для you, we, they. С I — *I'm not*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And ___ your parents from Scotland too?",
       "opts": [
        {
         "t": "are",
         "why": "Родители — they: *are*.",
         "ok": true
        },
        {
         "t": "is",
         "why": "*is* — для одного. Родители — они: *are*."
        },
        {
         "t": "am",
         "why": "*am* — только с I. Родители — *are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My dad is, but my mum ___. She's from Wales.",
       "opts": [
        {
         "t": "isn't",
         "why": "Мама — she: *isn't*.",
         "ok": true
        },
        {
         "t": "aren't",
         "why": "*aren't* — для you, we, they. Мама — she: *isn't*."
        },
        {
         "t": "not",
         "why": "Без глагола нельзя: my mum *isn't*."
        }
       ]
      }
     ],
     "why": "I — am / I'm not; you, they — are; he, she, it — is / isn't. В вопросе глагол — в начале.",
     "retry": {
      "names": [
       "Ann",
       "Ryan"
      ],
      "scene": "Энн знакомится с новым соседом Райаном во дворе.",
      "lines": [
       {
        "who": 0,
        "t": "Hi! I'm Ann. ___ you our new neighbour?",
        "opts": [
         {
          "t": "Are",
          "why": "С you — *Are*, в начале вопроса.",
          "ok": true
         },
         {
          "t": "Is",
          "why": "*Is* — для he, she, it. С you — *Are*."
         },
         {
          "t": "Am",
          "why": "*Am* — только с I. С you — *Are*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. I'm Ryan. We're at number 12.",
        "opts": [
         {
          "t": "am",
          "why": "Краткое «да» не сокращаем: *Yes, I am.*",
          "ok": true
         },
         {
          "t": "'m",
          "why": "В кратком «да» не сокращаем: *Yes, I am*, а не Yes, I'm."
         },
         {
          "t": "are",
          "why": "*are* — для you, we, they. С I — *am*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ that your sister?",
        "opts": [
         {
          "t": "Is",
          "why": "Сестра — she: *Is that your sister?*",
          "ok": true
         },
         {
          "t": "Are",
          "why": "*Are* — для you, we, they. Одна сестра — *Is*."
         },
         {
          "t": "Does",
          "why": "С to be does не нужен: *Is that…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She's my cousin, Mia.",
        "opts": [
         {
          "t": "isn't",
          "why": "Про she: *No, she isn't.*",
          "ok": true
         },
         {
          "t": "aren't",
          "why": "*aren't* — для you, we, they. С she — *isn't*."
         },
         {
          "t": "doesn't",
          "why": "С to be doesn't не нужен: *No, she isn't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! How old ___ you?",
        "opts": [
         {
          "t": "are",
          "why": "С you — *are*: How old are you?",
          "ok": true
         },
         {
          "t": "is",
          "why": "*is* — для he, she, it. С you — *are*."
         },
         {
          "t": "have",
          "why": "Возраст по-английски — с to be: *How old are you?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm eleven. Mia and I ___ the same age.",
        "opts": [
         {
          "t": "are",
          "why": "Mia и я — мы: *are*.",
          "ok": true
         },
         {
          "t": "am",
          "why": "*am* — только с I одним. Mia and I — мы: *are*."
         },
         {
          "t": "is",
          "why": "*is* — для одного. Их двое — *are*."
         }
        ]
       }
      ],
      "why": "I — am; he, she — is / isn't; you, we — are. В кратком «да» не сокращаем: Yes, I am."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "am, is или are?",
   "say": "Разложи по столбикам: какую форму to be ставим?",
   "hint": "I — *am*; he, she, it и один человек — *is*; you, we, they и несколько человек — *are*.",
   "items": [
    {
     "cols": [
      "am",
      "is",
      "are"
     ],
     "why": "am — только с I; is — с одним (he, she, it); are — с you и с несколькими.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I am* — am бывает только с I."
      },
      {
       "t": "my cousin",
       "c": 1,
       "why": "Двоюродный брат — он, один: *is*."
      },
      {
       "t": "you",
       "c": 2,
       "why": "*you are* — и для «ты», и для «вы»."
      },
      {
       "t": "Tom and I",
       "c": 2,
       "why": "Том и я — мы: *are*."
      },
      {
       "t": "it",
       "c": 1,
       "why": "*it is*."
      },
      {
       "t": "they",
       "c": 2,
       "why": "*they are*."
      },
      {
       "t": "she",
       "c": 1,
       "why": "*she is*."
      }
     ],
     "retry": {
      "cols": [
       "am",
       "is",
       "are"
      ],
      "why": "am — только с I; is — с одним (he, she, it); are — с you и с несколькими.",
      "cards": [
       {
        "t": "he",
        "c": 1,
        "why": "*he is*."
       },
       {
        "t": "we",
        "c": 2,
        "why": "*we are*."
       },
       {
        "t": "I",
        "c": 0,
        "why": "*I am* — am бывает только с I."
       },
       {
        "t": "my parents",
        "c": 2,
        "why": "Родители — они: *are*."
       },
       {
        "t": "the dog",
        "c": 1,
        "why": "Собака — it: *is*."
       },
       {
        "t": "you and Kate",
        "c": 2,
        "why": "Ты и Кейт — вы: *are*."
       },
       {
        "t": "our flat",
        "c": 1,
        "why": "Квартира — it: *is*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши am, is или are",
   "say": "Можно полную форму, можно краткую.",
   "hint": "I — *am*; he, she, it и один человек — *is*; you, we, they и несколько человек — *are*. По-русски этого слова часто нет — по-английски оно нужно.",
   "items": [
    {
     "q": "My best friend ___ from Australia.",
     "answers": [
      "is",
      "'s"
     ],
     "why": "Друг — один, he или she: *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*are* — для you, we, they. Друг один — *is*."
      },
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I."
      }
     ],
     "other": "Один человек — какая форма?",
     "retry": {
      "q": "Our English teacher ___ from Scotland.",
      "answers": [
       "is",
       "'s"
      ],
      "why": "Учитель — один, he или she: *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*are* — для you, we, they. Учитель один — *is*."
       },
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I."
       }
      ],
      "other": "Один человек — какая форма?"
     }
    },
    {
     "q": "My grandparents ___ seventy years old.",
     "answers": [
      "are",
      "'re"
     ],
     "why": "Бабушка и дедушка — they: *are*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is* — для одного. Их двое — *are*."
      },
      {
       "a": [
        "have",
        "has"
       ],
       "why": "Возраст по-английски — с to be: They *are* seventy."
      }
     ],
     "other": "Их двое — какая форма?",
     "retry": {
      "q": "Jack and his brother ___ twins.",
      "answers": [
       "are",
       "'re"
      ],
      "why": "Джек и брат — they: *are*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — для одного. Их двое — *are*."
       },
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I."
       }
      ],
      "other": "Их двое — какая форма?"
     }
    },
    {
     "q": "I ___ in Year 6 at school.",
     "answers": [
      "am",
      "'m"
     ],
     "why": "С I — *am*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "*is* — для he, she, it. С I — *am*."
      },
      {
       "a": [
        "are"
       ],
       "why": "*are* — для you, we, they. С I — *am*."
      }
     ],
     "other": "С I — только одна форма.",
     "retry": {
      "q": "I ___ Russian. I'm from Kazan.",
      "answers": [
       "am",
       "'m"
      ],
      "why": "С I — *am*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — для he, she, it. С I — *am*."
       },
       {
        "a": [
         "are"
        ],
        "why": "*are* — для you, we, they. С I — *am*."
       }
      ],
      "other": "С I — только одна форма."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — краткий ответ",
   "say": "Подбери краткий ответ к каждому вопросу.",
   "hint": "В ответе — тот же глагол, что в вопросе, а вместо имени — he, she, it, we, they. Спрашивают про you — отвечаешь про себя (I или we).",
   "items": [
    {
     "pairs": [
      {
       "l": "Are you twelve?",
       "r": "Yes, I am.",
       "why": "Спрашивают тебя — отвечаешь про себя: *Yes, I am.*"
      },
      {
       "l": "Is your mum a doctor?",
       "r": "No, she isn't.",
       "why": "Мама — she: *No, she isn't.*"
      },
      {
       "l": "Are your cousins English?",
       "r": "Yes, they are.",
       "why": "Двоюродные братья — they: *Yes, they are.*"
      },
      {
       "l": "Is Tom your brother?",
       "r": "No, he isn't.",
       "why": "Том — he: *No, he isn't.*"
      },
      {
       "l": "Is your cat black?",
       "r": "Yes, it is.",
       "why": "Кошка — it: *Yes, it is.*"
      },
      {
       "l": "Are you and Sam friends?",
       "r": "No, we aren't.",
       "why": "Ты и Сэм — мы: *No, we aren't.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Is your sister eleven?",
        "r": "Yes, she is.",
        "why": "Сестра — she: *Yes, she is.*"
       },
       {
        "l": "Are you from Moscow?",
        "r": "No, I'm not.",
        "why": "Спрашивают тебя — *No, I'm not.*"
       },
       {
        "l": "Is your uncle tall?",
        "r": "Yes, he is.",
        "why": "Дядя — he: *Yes, he is.*"
       },
       {
        "l": "Are your parents at home?",
        "r": "No, they aren't.",
        "why": "Родители — they: *No, they aren't.*"
       },
       {
        "l": "Is the dog in the garden?",
        "r": "No, it isn't.",
        "why": "Собака — it: *No, it isn't.*"
       },
       {
        "l": "Are you and your brother twins?",
        "r": "Yes, we are.",
        "why": "Ты и брат — мы: *Yes, we are.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопрос",
   "say": "Переделай предложение, как сказано в задании.",
   "hint": "Отрицание: am / is / are + not (I'm not, isn't, aren't). Вопрос: am / is / are — в начало, do / does не нужны.",
   "items": [
    {
     "src": "He's from England.",
     "task": "Сделай отрицание",
     "answers": [
      "He isn't from England.",
      "He is not from England.",
      "He's not from England."
     ],
     "why": "С he — *isn't*: He isn't from England.",
     "wrong": [
      {
       "a": [
        "He doesn't from England.",
        "He don't from England."
       ],
       "why": "С to be doesn't не нужен: *He isn't…*"
      },
      {
       "a": [
        "He aren't from England."
       ],
       "why": "*aren't* — для you, we, they. С he — *isn't*."
      },
      {
       "a": [
        "He not from England."
       ],
       "why": "Без is нельзя: *He isn't from England.*"
      }
     ],
     "other": "Отрицание с he: isn't.",
     "retry": {
      "src": "They're from Canada.",
      "task": "Сделай отрицание",
      "answers": [
       "They aren't from Canada.",
       "They are not from Canada.",
       "They're not from Canada."
      ],
      "why": "С they — *aren't*: They aren't from Canada.",
      "wrong": [
       {
        "a": [
         "They don't from Canada."
        ],
        "why": "С to be don't не нужен: *They aren't…*"
       },
       {
        "a": [
         "They isn't from Canada."
        ],
        "why": "*isn't* — для he, she, it. С they — *aren't*."
       },
       {
        "a": [
         "They not from Canada."
        ],
        "why": "Без are нельзя: *They aren't from Canada.*"
       }
      ],
      "other": "Отрицание с they: aren't."
     }
    },
    {
     "src": "I'm eleven.",
     "task": "Сделай отрицание",
     "answers": [
      "I'm not eleven.",
      "I am not eleven."
     ],
     "why": "С I — только *I'm not*.",
     "wrong": [
      {
       "a": [
        "I amn't eleven."
       ],
       "why": "Формы amn't нет: *I'm not*."
      },
      {
       "a": [
        "I aren't eleven.",
        "I isn't eleven."
       ],
       "why": "С I — только *I'm not*."
      },
      {
       "a": [
        "I don't eleven."
       ],
       "why": "С to be don't не нужен: *I'm not eleven.*"
      }
     ],
     "other": "Отрицание с I: I'm not.",
     "retry": {
      "src": "I'm from Russia.",
      "task": "Сделай отрицание",
      "answers": [
       "I'm not from Russia.",
       "I am not from Russia."
      ],
      "why": "С I — только *I'm not*.",
      "wrong": [
       {
        "a": [
         "I amn't from Russia."
        ],
        "why": "Формы amn't нет: *I'm not*."
       },
       {
        "a": [
         "I aren't from Russia.",
         "I isn't from Russia."
        ],
        "why": "С I — только *I'm not*."
       },
       {
        "a": [
         "I don't from Russia."
        ],
        "why": "С to be don't не нужен: *I'm not from Russia.*"
       }
      ],
      "other": "Отрицание с I: I'm not."
     }
    },
    {
     "src": "Your brother is fourteen.",
     "task": "Задай вопрос",
     "answers": [
      "Is your brother fourteen?"
     ],
     "why": "*Is* — в начало: Is your brother fourteen?",
     "wrong": [
      {
       "a": [
        "Does your brother fourteen?",
        "Does your brother is fourteen?"
       ],
       "why": "С to be does не нужен: *Is your brother…?*"
      },
      {
       "a": [
        "Your brother is fourteen?"
       ],
       "why": "Is должно встать в начало: *Is your brother fourteen?*"
      },
      {
       "a": [
        "Are your brother fourteen?"
       ],
       "why": "Брат один — *Is*."
      }
     ],
     "other": "Начни с Is.",
     "retry": {
      "src": "Your cousins are at school.",
      "task": "Задай вопрос",
      "answers": [
       "Are your cousins at school?"
      ],
      "why": "*Are* — в начало: Are your cousins at school?",
      "wrong": [
       {
        "a": [
         "Do your cousins at school?",
         "Do your cousins are at school?"
        ],
        "why": "С to be do не нужен: *Are your cousins…?*"
       },
       {
        "a": [
         "Your cousins are at school?"
        ],
        "why": "Are должно встать в начало: *Are your cousins at school?*"
       },
       {
        "a": [
         "Is your cousins at school?"
        ],
        "why": "cousins — их несколько: *Are*."
       }
      ],
      "other": "Начни с Are."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где спрятался is?",
   "hint": "is бывает полным (is) и кратким — 's, приклеенным к слову: she's, it's, name's. А 'm — это am, 're — это are.",
   "items": [
    {
     "task": "Нажми на все слова, в которых есть *is* — полный или краткий ('s).",
     "text": "Hi! I'm Jack and this is my sister Amy. She's eleven. We're from Scotland. Our dad is a teacher and our mum's a doctor.",
     "ok": [
      5,
      9,
      16,
      21
     ],
     "notes": {
      "1": "I'm = I *am*, а не is.",
      "5": "*is*: this is my sister.",
      "9": "She's = She *is*.",
      "11": "We're = We *are*, а не is.",
      "16": "*is*: Our dad is a teacher.",
      "21": "mum's = mum *is*: «мама — врач»."
     },
     "why": "is и 's — с одним (he, she, it). 'm — это am, 're — это are.",
     "retry": {
      "task": "Нажми на все слова, в которых есть *is* — полный или краткий ('s).",
      "text": "My name's Lucy. I'm twelve. My cousins are from Canada. Their house is big and it's near a lake.",
      "ok": [
       1,
       12,
       15
      ],
      "notes": {
       "1": "name's = name *is*.",
       "3": "I'm = I *am*, а не is.",
       "7": "*are* — с cousins (их много), это не is.",
       "12": "*is*: Their house is big.",
       "15": "it's = it *is*."
      },
      "why": "is и 's — с одним (he, she, it). 'm — это am, are — с несколькими."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "I — *am*; he, she, it и один человек — *is*; you, we, they и несколько человек — *are*. Отрицание — isn't, aren't, I'm not. do / does с to be не нужны.",
   "items": [
    {
     "q": "My sister ___ at home. She's at school.",
     "opts": [
      {
       "t": "isn't",
       "why": "Сестра — she: *isn't*.",
       "ok": true
      },
      {
       "t": "aren't",
       "why": "*aren't* — для you, we, they. С she — *isn't*."
      },
      {
       "t": "doesn't",
       "why": "С to be doesn't не нужен: *isn't*."
      }
     ],
     "retry": {
      "q": "Our dog ___ in the garden. It's in the kitchen.",
      "opts": [
       {
        "t": "isn't",
        "why": "Собака — it: *isn't*.",
        "ok": true
       },
       {
        "t": "aren't",
        "why": "*aren't* — для you, we, they. С it — *isn't*."
       },
       {
        "t": "doesn't",
        "why": "С to be doesn't не нужен: *isn't*."
       }
      ]
     }
    },
    {
     "q": "We ___ brothers. We're cousins.",
     "opts": [
      {
       "t": "aren't",
       "why": "С we — *aren't*.",
       "ok": true
      },
      {
       "t": "isn't",
       "why": "*isn't* — для he, she, it. С we — *aren't*."
      },
      {
       "t": "don't",
       "why": "С to be don't не нужен: *aren't*."
      }
     ],
     "retry": {
      "q": "Max and Leo ___ in my class. They're in 6B.",
      "opts": [
       {
        "t": "aren't",
        "why": "Макс и Лео — they: *aren't*.",
        "ok": true
       },
       {
        "t": "isn't",
        "why": "*isn't* — для одного. Их двое — *aren't*."
       },
       {
        "t": "don't",
        "why": "С to be don't не нужен: *aren't*."
       }
      ]
     }
    },
    {
     "q": "___ your grandma from Moscow?",
     "opts": [
      {
       "t": "Is",
       "why": "Бабушка — she: *Is*.",
       "ok": true
      },
      {
       "t": "Are",
       "why": "*Are* — для you, we, they. Бабушка одна — *Is*."
      },
      {
       "t": "Does",
       "why": "С to be does не нужен: *Is your grandma…?*"
      }
     ],
     "retry": {
      "q": "___ your friends from London?",
      "opts": [
       {
        "t": "Are",
        "why": "Друзья — they: *Are*.",
        "ok": true
       },
       {
        "t": "Is",
        "why": "*Is* — для одного. Друзей несколько — *Are*."
       },
       {
        "t": "Do",
        "why": "С to be do не нужен: *Are your friends…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Am / Is / Are — в начало, потом о ком спрашиваем, потом остальное.",
   "items": [
    {
     "ru": "Твой дядя — врач?",
     "words": [
      "is",
      "your",
      "uncle",
      "a",
      "doctor"
     ],
     "extra": [
      "does"
     ],
     "answer": "Is your uncle a doctor?",
     "why": "*Is* — в начало, дальше your uncle, потом a doctor.",
     "wrong": [
      {
       "a": "your uncle is a doctor",
       "why": "Так получилось утверждение. В вопросе *Is* — в начале."
      }
     ],
     "extraWhy": {
      "does": "С to be does не нужен: *Is your uncle…?*"
     },
     "other": "Начни с Is.",
     "retry": {
      "ru": "Твои двоюродные сёстры — близнецы?",
      "words": [
       "are",
       "your",
       "cousins",
       "twins"
      ],
      "extra": [
       "do"
      ],
      "answer": "Are your cousins twins?",
      "why": "*Are* — в начало, дальше your cousins, потом twins.",
      "wrong": [
       {
        "a": "your cousins are twins",
        "why": "Так получилось утверждение. В вопросе *Are* — в начале."
       }
      ],
      "extraWhy": {
       "do": "С to be do не нужен: *Are your cousins…?*"
      },
      "other": "Начни с Are."
     }
    },
    {
     "ru": "Сколько лет твоей сестре?",
     "words": [
      "how",
      "old",
      "is",
      "your",
      "sister"
     ],
     "extra": [
      "has"
     ],
     "answer": "How old is your sister?",
     "why": "Возраст — с to be: How old *is* your sister?",
     "wrong": [
      {
       "a": "how old your sister is",
       "why": "В вопросе is стоит перед your sister: How old *is* your sister?"
      }
     ],
     "extraWhy": {
      "has": "Возраст по-английски — с to be, а не has: How old *is*…?"
     },
     "other": "Начни с How old, потом is.",
     "retry": {
      "ru": "Откуда твои родители?",
      "words": [
       "where",
       "are",
       "your",
       "parents",
       "from"
      ],
      "extra": [
       "do"
      ],
      "answer": "Where are your parents from?",
      "why": "Where + *are* + your parents + from?",
      "wrong": [
       {
        "a": "where your parents are from",
        "why": "В вопросе are стоит перед your parents: Where *are* your parents from?"
       }
      ],
      "extraWhy": {
       "do": "С to be do не нужен: Where *are* your parents from?"
      },
      "other": "Начни с Where, потом are."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "I — *am*; he, she, it и один человек — *is*; you, we, they и несколько человек — *are*. Без am / is / are предложение не обходится. Yes, I am — без сокращения.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My aunt a nurse.",
       "ok": false,
       "why": "Без is нельзя: My aunt *is* a nurse.",
       "brief": "Нужен *is*."
      },
      {
       "s": "We're from Russia.",
       "ok": true,
       "why": "Здесь всё верно: We're = We are.",
       "brief": "We're — верно."
      },
      {
       "s": "Are you Kate's brother? — Yes, I'm.",
       "ok": false,
       "why": "В кратком «да» не сокращаем: *Yes, I am.*",
       "brief": "*Yes, I am.*"
      },
      {
       "s": "My cousins aren't at home.",
       "ok": true,
       "why": "Здесь всё верно: cousins — they, *aren't*.",
       "brief": "they — aren't."
      },
      {
       "s": "Is your parents teachers?",
       "ok": false,
       "why": "Родители — they: *Are* your parents teachers?",
       "brief": "they — *Are*."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "I'm thirteen years old.",
        "ok": true,
        "why": "Здесь всё верно: I'm = I am.",
        "brief": "I'm — верно."
       },
       {
        "s": "My brother very tall.",
        "ok": false,
        "why": "Без is нельзя: My brother *is* very tall.",
        "brief": "Нужен *is*."
       },
       {
        "s": "Is she your sister? — No, she isn't.",
        "ok": true,
        "why": "Здесь всё верно: краткий ответ про she.",
        "brief": "No, she isn't — верно."
       },
       {
        "s": "I amn't from London.",
        "ok": false,
        "why": "Формы amn't нет: *I'm not* from London.",
        "brief": "*I'm not*."
       },
       {
        "s": "Do you twelve?",
        "ok": false,
        "why": "С to be do не нужен: *Are you twelve?*",
        "brief": "*Are you twelve?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "I — *am*; he, she, it и один человек — *is*; you, we, they и несколько человек — *are*.",
   "items": [
    {
     "s": "My parents is from Scotland.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "Родители — they: *are*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I."
      },
      {
       "a": [
        "'s"
       ],
       "why": "'s = is, а родителей двое — *are*."
      }
     ],
     "pick": {
      "3": "*from* — верно.",
      "1": "*parents* — верно. Их двое — значит, меняем глагол."
     },
     "retry": {
      "s": "The children is in the garden.",
      "bad": 2,
      "fix": [
       "are"
      ],
      "why": "Дети — they: *are*.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I."
       },
       {
        "a": [
         "be"
        ],
        "why": "Форма be здесь не подходит: с they — *are*."
       }
      ],
      "pick": {
       "1": "*children* — верно. Их много — значит, меняем глагол."
      }
     }
    },
    {
     "s": "Are your sister at school?",
     "bad": 0,
     "fix": [
      "Is"
     ],
     "why": "Сестра — she: *Is your sister…?*",
     "wrong": [
      {
       "a": [
        "Does"
       ],
       "why": "С to be does не нужен: *Is*."
      },
      {
       "a": [
        "Am"
       ],
       "why": "*Am* — только с I."
      }
     ],
     "pick": {
      "2": "*sister* — верно. Она одна — значит, меняем начало вопроса."
     },
     "retry": {
      "s": "Are he your cousin?",
      "bad": 0,
      "fix": [
       "Is"
      ],
      "why": "С he — *Is he…?*",
      "wrong": [
       {
        "a": [
         "Does"
        ],
        "why": "С to be does не нужен: *Is*."
       },
       {
        "a": [
         "Am"
        ],
        "why": "*Am* — только с I."
       }
      ],
      "pick": {
       "1": "*he* — верно. С he меняем начало вопроса."
      }
     }
    },
    {
     "s": "I is not English. I'm Russian.",
     "bad": 1,
     "fix": [
      "am"
     ],
     "why": "С I — *am*: I am not English.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*are* — для you, we, they. С I — *am*."
      },
      {
       "a": [
        "do"
       ],
       "why": "С to be do не нужен: I *am* not."
      }
     ],
     "pick": {
      "2": "*not* — верно. Ошибка перед ним."
     },
     "retry": {
      "s": "I are not ten. I'm eleven.",
      "bad": 1,
      "fix": [
       "am"
      ],
      "why": "С I — *am*: I am not ten.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "*is* — для he, she, it. С I — *am*."
       },
       {
        "a": [
         "do"
        ],
        "why": "С to be do не нужен: I *am* not."
       }
      ],
      "pick": {
       "2": "*not* — верно. Ошибка перед ним."
      }
     }
    }
   ]
  }
 ]
};
