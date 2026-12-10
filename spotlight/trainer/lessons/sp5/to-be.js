/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-to-be",
 "grade": 5,
 "group": "10+",
 "module": "Module 1 · School days",
 "topic": "to be (Present)",
 "title": "am / is / are, isn't, Are you…?",
 "memo": {
  "rule": "*am / is / are* — это «быть, находиться, являться». По-русски его часто не говорим («Я ученик», «Она в школе»), а по-английски без него нельзя. Какое слово взять — решает *кто*.",
  "table": {
   "head": [
    "",
    "Да {g:+}",
    "Нет {r:−}"
   ],
   "rows": [
    [
     "I",
     "I {b:am} = I{b:'m}\nЯ ученик: I'm a pupil.",
     "I{b:'m} {r:not}"
    ],
    [
     "he, she, it",
     "she {b:is} = she{b:'s}\nОна в школе: She's at school.",
     "she {r:isn't}\n= she {b:is} {r:not}"
    ],
    [
     "we, you, they",
     "we {o:are} = we{o:'re}\nМы друзья: We're friends.",
     "we {r:aren't}\n= we {o:are} {r:not}"
    ]
   ]
  },
  "tables": [
   {
    "title": "Вопрос и короткий ответ",
    "head": [
     "Вопрос",
     "Да",
     "Нет"
    ],
    "rows": [
     [
      "{b:Am} I late?\nЯ опоздал?",
      "Yes, you {g:are}.",
      "No, you {r:aren't}."
     ],
     [
      "{b:Is} Kate eleven?\nКейт 11 лет?",
      "Yes, she {g:is}.",
      "No, she {r:isn't}."
     ],
     [
      "{o:Are} you in Class 5?\nТы в пятом классе?",
      "Yes, I {g:am}.",
      "No, I{r:'m not}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I is eleven.",
    "good": "I am eleven.",
    "why": "С *I* — только *am*."
   },
   {
    "bad": "She not is at school.",
    "good": "She isn't at school.",
    "why": "*not* стоит после is."
   },
   {
    "bad": "Are you from Moscow? — Yes, I'm.",
    "good": "Yes, I am.",
    "why": "В коротком ответе «да» сокращать нельзя."
   }
  ],
  "remember": "I {b:am} · he, she, it {b:is} · we, you, they {o:are}. В вопросе am / is / are — *в начало*: {b:Is} she…? {o:Are} you…?",
  "note": "*I am not* сокращаем только так: *I'm not*. Краткие формы (I'm, he's, isn't) обычны в разговоре, но в ответе «Да» — всегда полная форма: Yes, I am.",
  "examples": [
   {
    "en": "I'm eleven. I'm in Class 5.",
    "ru": "Мне одиннадцать. Я в пятом классе."
   },
   {
    "en": "Our school is big and new.",
    "ru": "Наша школа большая и новая."
   },
   {
    "en": "We aren't late!",
    "ru": "Мы не опоздали!"
   },
   {
    "en": "Is Ben your friend? — Yes, he is.",
    "ru": "Бен твой друг? — Да."
   },
   {
    "en": "Are you from London? — No, I'm not.",
    "ru": "Ты из Лондона? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "am, is или are?",
   "hint": "I → *am*; he, she, it (один человек или предмет) → *is*; we, you, they (много) → *are*.",
   "items": [
    {
     "q": "Hi! My name ___ Kate.",
     "opts": [
      {
       "t": "is",
       "ok": true,
       "why": "My name — одно, это it → *is*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. My name — это it → *is*."
      },
      {
       "t": "are",
       "why": "*are* — для we, you, they. Имя одно → *is*."
      }
     ],
     "retry": {
      "q": "Our classroom ___ on the first floor.",
      "opts": [
       {
        "t": "is",
        "ok": true,
        "why": "Класс один — it → *is*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Класс — это it → *is*."
       },
       {
        "t": "are",
        "why": "*are* — для we, you, they. Класс один → *is*."
       }
      ]
     }
    },
    {
     "q": "Sam and Ben ___ in Class 5.",
     "opts": [
      {
       "t": "are",
       "ok": true,
       "why": "Сэм и Бен — двое, это they → *are*."
      },
      {
       "t": "is",
       "why": "*is* — про одного. Сэм и Бен — двое (they) → *are*."
      },
      {
       "t": "am",
       "why": "*am* — только с I. Сэм и Бен — they → *are*."
      }
     ],
     "retry": {
      "q": "My pens ___ in my pencil case.",
      "opts": [
       {
        "t": "are",
        "ok": true,
        "why": "Ручек много — they → *are*."
       },
       {
        "t": "is",
        "why": "*is* — про один предмет. Ручек много → *are*."
       },
       {
        "t": "am",
        "why": "*am* — только с I. Ручки — they → *are*."
       }
      ]
     }
    },
    {
     "q": "I ___ eleven years old.",
     "opts": [
      {
       "t": "am",
       "ok": true,
       "why": "С *I* — только *am*."
      },
      {
       "t": "is",
       "why": "С *I* нельзя is — только *am*: I am eleven."
      },
      {
       "t": "are",
       "why": "С *I* нельзя are — только *am*: I am eleven."
      }
     ],
     "retry": {
      "q": "I ___ a new pupil here.",
      "opts": [
       {
        "t": "am",
        "ok": true,
        "why": "С *I* — только *am*."
       },
       {
        "t": "is",
        "why": "С *I* нельзя is — только *am*: I am a new pupil."
       },
       {
        "t": "are",
        "why": "С *I* нельзя are — только *am*: I am a new pupil."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кому что?",
   "hint": "I → am; один человек или предмет → is; you и много → are.",
   "items": [
    {
     "cols": [
      "am",
      "is",
      "are"
     ],
     "why": "I am; he, she, it is; we, you, they are.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "С I — *am*."
      },
      {
       "t": "my teacher",
       "c": 1,
       "why": "Учитель один — he или she → *is*."
      },
      {
       "t": "the school",
       "c": 1,
       "why": "Школа — it → *is*."
      },
      {
       "t": "Sam and I",
       "c": 2,
       "why": "Сэм и я — we → *are*."
      },
      {
       "t": "you",
       "c": 2,
       "why": "С you — всегда *are*."
      },
      {
       "t": "my friends",
       "c": 2,
       "why": "Друзей много — they → *are*."
      }
     ],
     "retry": {
      "cols": [
       "am",
       "is",
       "are"
      ],
      "why": "I am; he, she, it is; we, you, they are.",
      "cards": [
       {
        "t": "I",
        "c": 0,
        "why": "С I — *am*."
       },
       {
        "t": "Lucy",
        "c": 1,
        "why": "Люси — she → *is*."
       },
       {
        "t": "my schoolbag",
        "c": 1,
        "why": "Рюкзак — it → *is*."
       },
       {
        "t": "Kate and Ben",
        "c": 2,
        "why": "Кейт и Бен — they → *are*."
       },
       {
        "t": "we",
        "c": 2,
        "why": "С we — *are*."
       },
       {
        "t": "the books",
        "c": 2,
        "why": "Книг много — they → *are*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши am, is или are",
   "hint": "Сначала найди, кто: I → am, один → is, you и много → are. «Не» — isn't / aren't / am not.",
   "items": [
    {
     "q": "Mrs Brown ___ our English teacher.",
     "answers": [
      "is"
     ],
     "why": "Mrs Brown — she → *is*.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "*are* — для we, you, they. Mrs Brown одна → *is*."
      },
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. Mrs Brown — she → *is*."
      }
     ],
     "other": "Mrs Brown — это she. Какая форма с she?",
     "retry": {
      "q": "My best friend ___ from Bristol.",
      "answers": [
       "is"
      ],
      "why": "Друг один — he или she → *is*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "*are* — для we, you, they. Друг один → *is*."
       },
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Друг — he или she → *is*."
       }
      ],
      "other": "Друг один — это he или she. Какая форма?"
     }
    },
    {
     "q": "Kate and Lucy ___ at school today. They're ill. (не)",
     "answers": [
      "aren't",
      "are not"
     ],
     "why": "Кейт и Люси — they → *aren't* (are not).",
     "wrong": [
      {
       "a": [
        "isn't",
        "is not"
       ],
       "why": "Их двое — they, а с they *aren't*."
      },
      {
       "a": [
        "not"
       ],
       "why": "Нужен глагол: *aren't* (are not)."
      },
      {
       "a": [
        "don't"
       ],
       "why": "Здесь нет обычного глагола — «не в школе» говорим с be: *aren't*."
      }
     ],
     "other": "Кейт и Люси — they. «Не» с they — aren't.",
     "retry": {
      "q": "My pencil case ___ in my bag. Where is it? (не)",
      "answers": [
       "isn't",
       "is not"
      ],
      "why": "Пенал — it → *isn't* (is not).",
      "wrong": [
       {
        "a": [
         "aren't",
         "are not"
        ],
        "why": "Пенал один — it, а с it *isn't*."
       },
       {
        "a": [
         "not"
        ],
        "why": "Нужен глагол: *isn't* (is not)."
       },
       {
        "a": [
         "doesn't"
        ],
        "why": "Здесь нет обычного глагола — «не в рюкзаке» говорим с be: *isn't*."
       }
      ],
      "other": "Пенал — it. «Не» с it — isn't."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенькая",
   "hint": "В вопросе am / is / are — в начале. Короткий ответ «да» — полной формой (Yes, I am), «нет» — сокращённой (No, I'm not).",
   "items": [
    {
     "names": [
      "Ben",
      "Lucy"
     ],
     "scene": "Первый день в школе. Бен знакомится с новенькой.",
     "lines": [
      {
       "who": 0,
       "t": "Hi! ___ you new here?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "С you — *Are*: Are you new here?"
        },
        {
         "t": "Is",
         "why": "*Is* — для he, she, it. С you — *Are*."
        },
        {
         "t": "Do",
         "why": "Здесь нет обычного глагола — «ты новенькая» говорим с be: *Are you…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "___ I'm Lucy.",
       "opts": [
        {
         "t": "Yes, I am.",
         "ok": true,
         "why": "В коротком ответе «да» — полная форма: *Yes, I am.*"
        },
        {
         "t": "Yes, I'm.",
         "why": "В коротком ответе «да» сокращать нельзя: *Yes, I am.*"
        },
        {
         "t": "Yes, I are.",
         "why": "С I — *am*: *Yes, I am.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "I'm Ben. ___ you from London?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "С you — *Are*: Are you from London?"
        },
        {
         "t": "Am",
         "why": "*Am* — только с I. С you — *Are*."
        },
        {
         "t": "Is",
         "why": "*Is* — для he, she, it. С you — *Are*."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ I'm from Bristol.",
       "opts": [
        {
         "t": "No, I'm not.",
         "ok": true,
         "why": "«Нет» с I — *No, I'm not.*"
        },
        {
         "t": "No, I amn't.",
         "why": "*amn't* не бывает. «Нет» с I — *No, I'm not.*"
        },
        {
         "t": "No, I isn't.",
         "why": "С I — am: *No, I'm not.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Look, that's Mrs Brown. ___ our English teacher.",
       "opts": [
        {
         "t": "She's",
         "ok": true,
         "why": "Mrs Brown — she → *She's* (She is)."
        },
        {
         "t": "She",
         "why": "Не хватает is: *She's* (She is) our English teacher."
        },
        {
         "t": "She're",
         "why": "С she — *is*: *She's*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh, she's nice!"
      }
     ],
     "why": "Are you…? — Yes, I am. / No, I'm not. She's = She is.",
     "retry": {
      "names": [
       "Kate",
       "Sam"
      ],
      "scene": "Перемена. Кейт расспрашивает Сэма про его друга.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, who's that boy? ___ he in our class?",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "С he — *Is*: Is he in our class?"
         },
         {
          "t": "Are",
          "why": "*Are* — для we, you, they. С he — *Is*."
         },
         {
          "t": "Does",
          "why": "Здесь нет обычного глагола — «он в классе» говорим с be: *Is he…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "___ He's in Class 6.",
        "opts": [
         {
          "t": "No, he isn't.",
          "ok": true,
          "why": "«Нет» с he — *No, he isn't.*"
         },
         {
          "t": "No, he aren't.",
          "why": "С he — is: *No, he isn't.*"
         },
         {
          "t": "No, he not.",
          "why": "Нужен глагол: *No, he isn't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "___ you friends?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "С you — *Are*: Are you friends?"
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
        "t": "___ He's my cousin, too!",
        "opts": [
         {
          "t": "Yes, we are.",
          "ok": true,
          "why": "Сэм отвечает за себя и друга — «мы»: *Yes, we are.*"
         },
         {
          "t": "Yes, we're.",
          "why": "В коротком ответе «да» сокращать нельзя: *Yes, we are.*"
         },
         {
          "t": "Yes, we is.",
          "why": "С we — *are*: *Yes, we are.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! ___ he good at Maths? I need help!",
        "opts": [
         {
          "t": "Is",
          "ok": true,
          "why": "С he — *Is*: Is he good at Maths?"
         },
         {
          "t": "Are",
          "why": "*Are* — для we, you, they. С he — *Is*."
         },
         {
          "t": "Does",
          "why": "Здесь нет обычного глагола — «он силён в математике» говорим с be: *Is he…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, he is. Ask him!"
       }
      ],
      "why": "Is he…? — No, he isn't. Are you…? — Yes, we are."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "hint": "«Нет» — not после am / is / are (isn't, aren't, I'm not). Вопрос — am / is / are в начало.",
   "items": [
    {
     "src": "Ben is in Class 6.",
     "task": "Скажи, что это не так: напиши всё предложение с «не».",
     "answers": [
      "Ben isn't in Class 6.",
      "Ben is not in Class 6.",
      "Ben's not in Class 6."
     ],
     "why": "not — после is: *Ben isn't in Class 6.*",
     "wrong": [
      {
       "a": [
        "Ben not is in Class 6."
       ],
       "why": "not стоит *после* is: Ben is not (isn't) in Class 6."
      },
      {
       "a": [
        "Ben doesn't in Class 6.",
        "Ben doesn't be in Class 6."
       ],
       "why": "С is не нужен doesn't — просто *isn't*."
      },
      {
       "a": [
        "Ben aren't in Class 6."
       ],
       "why": "Ben — he, с ним *isn't*."
      }
     ],
     "other": "Добавь not после is: Ben isn't in Class 6.",
     "retry": {
      "src": "My friends are from London.",
      "task": "Скажи, что это не так: напиши всё предложение с «не».",
      "answers": [
       "My friends aren't from London.",
       "My friends are not from London."
      ],
      "why": "not — после are: *My friends aren't from London.*",
      "wrong": [
       {
        "a": [
         "My friends not are from London."
        ],
        "why": "not стоит *после* are: My friends are not (aren't) from London."
       },
       {
        "a": [
         "My friends don't from London."
        ],
        "why": "С are не нужен don't — просто *aren't*."
       },
       {
        "a": [
         "My friends isn't from London."
        ],
        "why": "Друзей много — they, с ними *aren't*."
       }
      ],
      "other": "Добавь not после are: My friends aren't from London."
     }
    },
    {
     "src": "You are eleven.",
     "task": "Сделай вопрос «да / нет»: напиши весь вопрос.",
     "answers": [
      "Are you eleven?"
     ],
     "why": "*Are* — в начало: Are you eleven?",
     "wrong": [
      {
       "a": [
        "You are eleven?"
       ],
       "why": "В вопросе *Are* ставим в начало: Are you eleven?"
      },
      {
       "a": [
        "Do you eleven?",
        "Do you are eleven?"
       ],
       "why": "do не нужен — с be просто переставляем: *Are you eleven?*"
      },
      {
       "a": [
        "Is you eleven?"
       ],
       "why": "С you — *Are*: Are you eleven?"
      }
     ],
     "other": "Поставь Are в начало: Are you eleven?",
     "retry": {
      "src": "Kate is your sister.",
      "task": "Сделай вопрос «да / нет»: напиши весь вопрос.",
      "answers": [
       "Is Kate your sister?"
      ],
      "why": "*Is* — в начало: Is Kate your sister?",
      "wrong": [
       {
        "a": [
         "Kate is your sister?"
        ],
        "why": "В вопросе *Is* ставим в начало: Is Kate your sister?"
       },
       {
        "a": [
         "Does Kate your sister?",
         "Does Kate is your sister?"
        ],
        "why": "does не нужен — с be просто переставляем: *Is Kate your sister?*"
       },
       {
        "a": [
         "Are Kate your sister?"
        ],
        "why": "Kate — she, с ней *Is*: Is Kate your sister?"
       }
      ],
      "other": "Поставь Is в начало: Is Kate your sister?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и короткий ответ",
   "hint": "В ответе — тот, о ком спросили, и тот же глагол: Is she…? — Yes, she is. Про you отвечаем I или we.",
   "items": [
    {
     "pairs": [
      {
       "l": "Are you eleven?",
       "r": "Yes, I am.",
       "why": "Спросили «ты» — отвечаем *I am*."
      },
      {
       "l": "Is Kate your sister?",
       "r": "No, she isn't.",
       "why": "Kate — she: *she isn't*."
      },
      {
       "l": "Is the classroom big?",
       "r": "Yes, it is.",
       "why": "Класс — it: *it is*."
      },
      {
       "l": "Are Sam and Ben friends?",
       "r": "Yes, they are.",
       "why": "Сэм и Бен — they: *they are*."
      },
      {
       "l": "Am I late?",
       "r": "No, you aren't.",
       "why": "Спросили «я» — отвечаем «ты»: *you aren't*."
      },
      {
       "l": "Is Mr Smith from London?",
       "r": "Yes, he is.",
       "why": "Mr Smith — he: *he is*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Are you from Moscow?",
        "r": "No, I'm not.",
        "why": "Спросили «ты» — отвечаем *I'm not*."
       },
       {
        "l": "Is Lucy in Class 5?",
        "r": "Yes, she is.",
        "why": "Lucy — she: *she is*."
       },
       {
        "l": "Is your school new?",
        "r": "No, it isn't.",
        "why": "Школа — it: *it isn't*."
       },
       {
        "l": "Are your books in your bag?",
        "r": "Yes, they are.",
        "why": "Книги — they: *they are*."
       },
       {
        "l": "Are you and Kate in Class 5?",
        "r": "Yes, we are.",
        "why": "Ты и Кейт → отвечаем «мы»: *we are*."
       },
       {
        "l": "Is Ben at school today?",
        "r": "No, he isn't.",
        "why": "Ben — he: *he isn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди am, is, are",
   "hint": "Ищи am, is, are и их краткие формы с not: isn't, aren't.",
   "items": [
    {
     "task": "Нажми на все am, is, are, isn't, aren't в тексте.",
     "text": "My name is Kate and I am eleven. My friends are Sam and Ben. Sam isn't in my class. Our teacher is Mrs Brown.",
     "ok": [
      2,
      6,
      10,
      15,
      21
     ],
     "notes": {
      "5": "*I* — это «я». Сам глагол стоит рядом: *am*.",
      "16": "*in* — «в». Глагол здесь *isn't*.",
      "7": "*eleven* — «одиннадцать». Глагол перед ним: *am*."
     },
     "why": "is, am, are, isn't, is — формы глагола be.",
     "retry": {
      "task": "Нажми на все am, is, are, isn't, aren't в тексте.",
      "text": "Hi, I am Sam. My school is big and new. The classrooms aren't very big. My best friend is Ben.",
      "ok": [
       2,
       6,
       12,
       18
      ],
      "notes": {
       "1": "*I* — это «я». Глагол рядом: *am*.",
       "13": "*very* — «очень». Глагол перед ним: *aren't*.",
       "8": "*and* — «и». Глагол здесь *is*."
      },
      "why": "am, is, aren't, is — формы глагола be."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь, кто: I → am, один → is, много и you → are. «Да» в коротком ответе — без сокращения.",
   "items": [
    {
     "q": "Правильно ли?",
     "rows": [
      {
       "s": "Are you from Moscow? — Yes, I'm.",
       "ok": false,
       "why": "В коротком ответе «да» сокращать нельзя: *Yes, I am.*",
       "brief": "нужно Yes, I am."
      },
      {
       "s": "Is Sam eleven? — No, he isn't.",
       "ok": true,
       "why": "Всё верно: Sam — he, he isn't.",
       "brief": "he isn't."
      },
      {
       "s": "We are in Class 5.",
       "ok": true,
       "why": "Всё верно: we → are.",
       "brief": "we are."
      },
      {
       "s": "She aren't at home.",
       "ok": false,
       "why": "С she — *isn't*: She isn't at home.",
       "brief": "she isn't."
      },
      {
       "s": "I amn't late.",
       "ok": false,
       "why": "*amn't* не бывает: *I'm not late.*",
       "brief": "нужно I'm not."
      }
     ],
     "why": "I am / I'm not; he, she, it is / isn't; we, you, they are / aren't. «Да» — Yes, I am.",
     "retry": {
      "q": "Правильно ли?",
      "rows": [
       {
        "s": "Is Lucy your friend? — Yes, she's.",
        "ok": false,
        "why": "В коротком ответе «да» сокращать нельзя: *Yes, she is.*",
        "brief": "нужно Yes, she is."
       },
       {
        "s": "Are you late? — No, I'm not.",
        "ok": true,
        "why": "Всё верно: «нет» с I — I'm not.",
        "brief": "I'm not."
       },
       {
        "s": "My books is on the desk.",
        "ok": false,
        "why": "Книг много — they: *My books are on the desk.*",
        "brief": "books are."
       },
       {
        "s": "Mrs Brown isn't from London.",
        "ok": true,
        "why": "Всё верно: she isn't.",
        "brief": "she isn't."
       },
       {
        "s": "I is a new pupil.",
        "ok": false,
        "why": "С I — *am*: I am a new pupil.",
        "brief": "I am."
       }
      ],
      "why": "I am / I'm not; he, she, it is / isn't; we, you, they are / aren't. «Да» — Yes, she is."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "В вопросе am / is / are — в начале. В «нет» not — после am / is / are. Одно слово лишнее.",
   "items": [
    {
     "ru": "Твоя учительница из Лондона?",
     "words": [
      "is",
      "your",
      "teacher",
      "from",
      "London"
     ],
     "extra": [
      "are"
     ],
     "answer": "Is your teacher from London?",
     "why": "*Is* — в начале вопроса; учитель один → is.",
     "wrong": [
      {
       "a": "your teacher is from London",
       "why": "Это утверждение. В вопросе *Is* стоит в начале."
      }
     ],
     "extraWhy": {
      "are": "Учитель один — he или she, поэтому *is*, а не are."
     },
     "retry": {
      "ru": "Твои друзья в парке?",
      "words": [
       "are",
       "your",
       "friends",
       "in",
       "the",
       "park"
      ],
      "extra": [
       "is"
      ],
      "answer": "Are your friends in the park?",
      "why": "*Are* — в начале вопроса; друзей много → are.",
      "wrong": [
       {
        "a": "your friends are in the park",
        "why": "Это утверждение. В вопросе *Are* стоит в начале."
       }
      ],
      "extraWhy": {
       "is": "Друзей много — they, поэтому *are*, а не is."
      }
     }
    },
    {
     "ru": "Я не в шестом классе.",
     "words": [
      "I",
      "am",
      "not",
      "in",
      "Class",
      "6"
     ],
     "extra": [
      "isn't"
     ],
     "answer": "I am not in Class 6.",
     "why": "С I — *am*, а not стоит после am.",
     "wrong": [
      {
       "a": "I not am in Class 6",
       "why": "not стоит *после* am: I am not."
      }
     ],
     "extraWhy": {
      "isn't": "С I — *am not*, isn't с I не бывает."
     },
     "retry": {
      "ru": "Мы не опаздываем.",
      "words": [
       "we",
       "are",
       "not",
       "late"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "We are not late.",
      "why": "С we — *are*, а not стоит после are.",
      "wrong": [
       {
        "a": "we not are late",
        "why": "not стоит *после* are: We are not late."
       }
      ],
      "extraWhy": {
       "isn't": "С we — *are not* (aren't), isn't — только для he, she, it."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Найди am / is / are и проверь, кто перед ним.",
   "items": [
    {
     "s": "My friends is in the park.",
     "bad": 2,
     "fix": [
      "are"
     ],
     "why": "Друзей много — they → *are*.",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — только с I. Друзья — they → *are*."
      }
     ],
     "pick": {
      "1": "*friends* — верно. Ошибка в глаголе после него.",
      "4": "*the* — верно."
     },
     "retry": {
      "s": "Kate and Sam is eleven.",
      "bad": 3,
      "fix": [
       "are"
      ],
      "why": "Кейт и Сэм — двое, they → *are*.",
      "wrong": [
       {
        "a": [
         "am"
        ],
        "why": "*am* — только с I. Кейт и Сэм — they → *are*."
       }
      ],
      "pick": {
       "1": "*and* — верно. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Is Ben in your class? — Yes, he's.",
     "bad": 7,
     "fix": [
      "he is"
     ],
     "opts": [
      "he is",
      "he are",
      "he isn't"
     ],
     "why": "В коротком ответе «да» сокращать нельзя: *Yes, he is.*",
     "wrong": [
      {
       "a": [
        "he are"
       ],
       "why": "С he — *is*: Yes, he is."
      },
      {
       "a": [
        "he isn't"
       ],
       "why": "Ответ «Yes» — значит, *is*, без not."
      }
     ],
     "pick": {
      "0": "*Is* — верно: Is Ben…?",
      "6": "*Yes,* — верно, ошибка дальше."
     },
     "retry": {
      "s": "Are you hungry? — Yes, I'm.",
      "bad": 5,
      "fix": [
       "I am"
      ],
      "opts": [
       "I am",
       "I are",
       "I is"
      ],
      "why": "В коротком ответе «да» сокращать нельзя: *Yes, I am.*",
      "wrong": [
       {
        "a": [
         "I are"
        ],
        "why": "С I — *am*: Yes, I am."
       },
       {
        "a": [
         "I is"
        ],
        "why": "С I — *am*: Yes, I am."
       }
      ],
      "pick": {
       "0": "*Are* — верно: Are you…?",
       "4": "*Yes,* — верно, ошибка дальше."
      }
     }
    }
   ]
  }
 ]
};
