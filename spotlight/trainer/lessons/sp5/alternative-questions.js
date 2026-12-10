/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-alternative-questions",
 "grade": 5,
 "group": "10+",
 "module": "Module 1 · School days",
 "topic": "Alternative questions",
 "title": "Are you 11 or 12? Does he work or study?",
 "video": "10+/Alternative questions + introducing yourself.mp4",
 "memo": {
  "rule": "Вопрос с выбором «… или …?» строим *как обычный вопрос «да / нет»* и ставим {p:or} между вариантами. Отвечаем не Yes / No, а *одним из вариантов*.",
  "table": {
   "head": [
    "",
    "Вопрос",
    "Ответ"
   ],
   "rows": [
    [
     "{b:Am / Is / Are}",
     "{b:Are} you eleven {p:or} twelve?\nТебе одиннадцать или двенадцать?",
     "I'm twelve."
    ],
    [
     "{b:Have / Has}\n… got",
     "{b:Have} you got a brother {p:or} a sister?\nУ тебя брат или сестра?",
     "I've got a sister."
    ],
    [
     "{b:Do}\nI, you, we, they",
     "{b:Do} you like Maths {p:or} Art?\nТы любишь математику или рисование?",
     "I like Art."
    ],
    [
     "{b:Does}\nhe, she, it",
     "{b:Does} he work {p:or} {b:does} he go to school?\nОн работает или учится в школе?",
     "He goes to school."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You are eleven or twelve?",
    "good": "Are you eleven or twelve?",
    "why": "*Are* — в начало, как в вопросе «да / нет»."
   },
   {
    "bad": "Does Kate likes Art or Music?",
    "good": "Does Kate like Art or Music?",
    "why": "После *Does* у глагола нет -s."
   },
   {
    "bad": "Yes, I am.",
    "good": "I'm from Bristol.",
    "why": "Вопрос был *Are you from Bristol or London?* На вопрос с or не отвечают Yes / No."
   }
  ],
  "remember": "Сначала {b:глагол} (Are, Is, Have, Has, Do, Does), потом *кто*, потом выбор с {p:or}. В ответе — выбранный вариант.",
  "note": "В вопросе с *Does* после or можно повторить начало: Does he work {p:or} *does he* go to school? А можно короче: Does he work or go to school?",
  "examples": [
   {
    "en": "Are you in Class 5 or Class 6?",
    "ru": "Ты в пятом классе или в шестом?"
   },
   {
    "en": "Is your English teacher Mrs Brown or Mr Smith?",
    "ru": "Твоя учительница английского — миссис Браун или мистер Смит?"
   },
   {
    "en": "Have you got a pen or a pencil?",
    "ru": "У тебя есть ручка или карандаш?"
   },
   {
    "en": "Does Sam like English or Maths?",
    "ru": "Сэм любит английский или математику?"
   },
   {
    "en": "Do you go to school by bus or on foot?",
    "ru": "Ты ездишь в школу на автобусе или ходишь пешком?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вопрос",
   "hint": "Вопрос «или» = вопрос «да / нет» + *or*. Глагол (Are, Is, Do, Does) — в самом начале.",
   "items": [
    {
     "q": "Как спросить: «Ты в пятом классе или в шестом?»",
     "opts": [
      {
       "t": "Are you in Class 5 or Class 6?",
       "ok": true,
       "why": "*Are* в начале, потом you, потом выбор с *or*."
      },
      {
       "t": "You are in Class 5 or Class 6?",
       "why": "В вопросе *Are* ставим в начало: *Are you in Class 5 or Class 6?*"
      },
      {
       "t": "Do you in Class 5 or Class 6?",
       "why": "Здесь нет обычного глагола — только «быть» (в классе). Нужно *Are*: *Are you in Class 5 or Class 6?*"
      },
      {
       "t": "Are you in Class 5 and Class 6?",
       "why": "«или» — это *or*, а and — «и»: *Are you in Class 5 or Class 6?*"
      }
     ],
     "retry": {
      "q": "Как спросить: «Твой любимый предмет — английский или математика?»",
      "opts": [
       {
        "t": "Is your favourite subject English or Maths?",
        "ok": true,
        "why": "*Is* в начале, потом your favourite subject, потом выбор с *or*."
       },
       {
        "t": "Your favourite subject is English or Maths?",
        "why": "В вопросе *Is* ставим в начало: *Is your favourite subject English or Maths?*"
       },
       {
        "t": "Does your favourite subject English or Maths?",
        "why": "Здесь нет обычного глагола — только «быть» (is). Нужно *Is*: *Is your favourite subject English or Maths?*"
       },
       {
        "t": "Is your favourite subject English and Maths?",
        "why": "«или» — это *or*, а and — «и»: *Is your favourite subject English or Maths?*"
       }
      ]
     }
    },
    {
     "q": "Как спросить: «Кейт любит рисование или музыку?»",
     "opts": [
      {
       "t": "Does Kate like Art or Music?",
       "ok": true,
       "why": "Kate — это she → *Does*, а глагол после Does без -s: *like*."
      },
      {
       "t": "Do Kate like Art or Music?",
       "why": "Kate — это she, а с he, she, it нужно *Does*: *Does Kate like Art or Music?*"
      },
      {
       "t": "Does Kate likes Art or Music?",
       "why": "После *Does* у глагола нет -s: *Does Kate like Art or Music?*"
      },
      {
       "t": "Is Kate like Art or Music?",
       "why": "*like* — обычный глагол, с ним вопрос начинается с *Does*: *Does Kate like Art or Music?*"
      }
     ],
     "retry": {
      "q": "Как спросить: «Бен ходит в школу пешком или ездит на автобусе?»",
      "opts": [
       {
        "t": "Does Ben walk to school or go by bus?",
        "ok": true,
        "why": "Ben — это he → *Does*, а глаголы после Does без -s: *walk*, *go*."
       },
       {
        "t": "Do Ben walk to school or go by bus?",
        "why": "Ben — это he, а с he, she, it нужно *Does*: *Does Ben walk to school or go by bus?*"
       },
       {
        "t": "Does Ben walks to school or go by bus?",
        "why": "После *Does* у глагола нет -s: *Does Ben walk…*"
       },
       {
        "t": "Is Ben walk to school or go by bus?",
        "why": "*walk* — обычный глагол, с ним вопрос начинается с *Does*: *Does Ben walk…*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С чего начать вопрос?",
   "hint": "Нет обычного глагола (возраст, где, какой) — *Is / Are*. Есть got — *Have / Has*. Обычный глагол (like, go, play) — *Do / Does*.",
   "items": [
    {
     "cols": [
      "Is / Are",
      "Have / Has",
      "Do / Does"
     ],
     "why": "be → Is / Are; have got → Have / Has; обычный глагол → Do / Does.",
     "cards": [
      {
       "t": "… you eleven or twelve?",
       "c": 0,
       "why": "Возраст — с be: *Are you eleven or twelve?*"
      },
      {
       "t": "… your teacher young or old?",
       "c": 0,
       "why": "Какой учитель — с be: *Is your teacher young or old?*"
      },
      {
       "t": "… you got a cat or a dog?",
       "c": 1,
       "why": "Есть *got* → *Have you got…?*"
      },
      {
       "t": "… Sam got a pen or a pencil?",
       "c": 1,
       "why": "Есть *got*, Sam — he → *Has Sam got…?*"
      },
      {
       "t": "… you like History or Geography?",
       "c": 2,
       "why": "*like* — обычный глагол → *Do you like…?*"
      },
      {
       "t": "… Lucy walk to school or go by bus?",
       "c": 2,
       "why": "*walk* — обычный глагол, Lucy — she → *Does Lucy walk…?*"
      }
     ],
     "retry": {
      "cols": [
       "Is / Are",
       "Have / Has",
       "Do / Does"
      ],
      "why": "be → Is / Are; have got → Have / Has; обычный глагол → Do / Does.",
      "cards": [
       {
        "t": "… Ben in Class 5 or Class 6?",
        "c": 0,
        "why": "Где, в каком классе — с be: *Is Ben in Class 5 or Class 6?*"
       },
       {
        "t": "… your school big or small?",
        "c": 0,
        "why": "Какая школа — с be: *Is your school big or small?*"
       },
       {
        "t": "… you got a brother or a sister?",
        "c": 1,
        "why": "Есть *got* → *Have you got…?*"
       },
       {
        "t": "… Kate got a computer or a tablet?",
        "c": 1,
        "why": "Есть *got*, Kate — she → *Has Kate got…?*"
       },
       {
        "t": "… you play football or tennis?",
        "c": 2,
        "why": "*play* — обычный глагол → *Do you play…?*"
       },
       {
        "t": "… Sam like Art or Music?",
        "c": 2,
        "why": "*like* — обычный глагол, Sam — he → *Does Sam like…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "hint": "Глагол (Are, Is, Do, Does) — в начале, потом кто, потом выбор с *or*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Тебе одиннадцать или двенадцать?",
     "words": [
      "are",
      "you",
      "eleven",
      "or",
      "twelve"
     ],
     "extra": [
      "do"
     ],
     "answer": "Are you eleven or twelve?",
     "why": "*Are* в начале, потом you, потом выбор с *or*.",
     "wrong": [
      {
       "a": "you are eleven or twelve",
       "why": "В вопросе *Are* стоит в начале: *Are you eleven or twelve?*"
      }
     ],
     "extraWhy": {
      "do": "Здесь нет обычного глагола — возраст говорим с be: *Are you…?*"
     },
     "retry": {
      "ru": "Твоя школа большая или маленькая?",
      "words": [
       "is",
       "your",
       "school",
       "big",
       "or",
       "small"
      ],
      "extra": [
       "does"
      ],
      "answer": "Is your school big or small?",
      "why": "*Is* в начале, потом your school, потом выбор с *or*.",
      "wrong": [
       {
        "a": "your school is big or small",
        "why": "В вопросе *Is* стоит в начале: *Is your school big or small?*"
       }
      ],
      "extraWhy": {
       "does": "Здесь нет обычного глагола — «какая школа» говорим с be: *Is your school…?*"
      },
      "alt": [
       "Is your school small or big?"
      ]
     },
     "alt": [
      "Are you twelve or eleven?"
     ]
    },
    {
     "ru": "Люси ездит в школу на автобусе или ходит пешком?",
     "words": [
      "does",
      "Lucy",
      "go",
      "to",
      "school",
      "by",
      "bus",
      "or",
      "on",
      "foot"
     ],
     "extra": [
      "goes"
     ],
     "answer": "Does Lucy go to school by bus or on foot?",
     "why": "Lucy — she → *Does*; после Does глагол без -s: *go*.",
     "wrong": [
      {
       "a": "Lucy does go to school by bus or on foot",
       "why": "В вопросе *Does* стоит в начале, перед Lucy."
      }
     ],
     "extraWhy": {
      "goes": "После *Does* у глагола нет -s: *Does Lucy go…?*"
     },
     "retry": {
      "ru": "Сэм обедает в школе или дома?",
      "words": [
       "does",
       "Sam",
       "have",
       "lunch",
       "at",
       "school",
       "or",
       "at",
       "home"
      ],
      "extra": [
       "has"
      ],
      "answer": "Does Sam have lunch at school or at home?",
      "why": "Sam — he → *Does*; после Does глагол без -s: *have*.",
      "wrong": [
       {
        "a": "Sam does have lunch at school or at home",
        "why": "В вопросе *Does* стоит в начале, перед Sam."
       }
      ],
      "extraWhy": {
       "has": "После *Does* — *have*, а не has: *Does Sam have lunch…?*"
      },
      "alt": [
       "Does Sam have lunch at home or at school?"
      ]
     },
     "alt": [
      "Does Lucy go to school on foot or by bus?"
     ]
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Знакомство",
   "hint": "Вопрос «или» начинается как вопрос «да / нет». Ответ — один из вариантов, а не Yes / No.",
   "items": [
    {
     "names": [
      "Ben",
      "Kate"
     ],
     "scene": "Кейт — новенькая в 5 классе. Бен знакомится с ней на перемене.",
     "lines": [
      {
       "who": 0,
       "t": "Hi! I'm Ben. ___ you from London or from Bristol?",
       "opts": [
        {
         "t": "Are",
         "ok": true,
         "why": "Откуда ты — с be: *Are you from London or from Bristol?*"
        },
        {
         "t": "Do",
         "why": "Здесь нет обычного глагола — «ты из…» говорим с be: *Are you from…?*"
        },
        {
         "t": "Is",
         "why": "С *you* — *are*: *Are you from…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "I'm from Bristol."
      },
      {
       "who": 0,
       "t": "Cool! ___ you got a brother or a sister?",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "Есть *got* → *Have you got…?*"
        },
        {
         "t": "Do",
         "why": "С *got* вопрос начинается с *Have*: *Have you got…?*"
        },
        {
         "t": "Has",
         "why": "*Has* — для he, she, it. С you — *Have you got…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "___",
       "opts": [
        {
         "t": "I've got a brother.",
         "ok": true,
         "why": "Отвечаем одним из вариантов: брат."
        },
        {
         "t": "Yes, I have.",
         "why": "На вопрос с *or* не отвечают Yes / No — назови вариант: *I've got a brother.*"
        },
        {
         "t": "Yes, I do.",
         "why": "На вопрос с *or* не отвечают Yes / No — назови вариант: *I've got a brother.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "___ he go to our school or to a different school?",
       "opts": [
        {
         "t": "Does",
         "ok": true,
         "why": "he + обычный глагол go → *Does he go…?*"
        },
        {
         "t": "Do",
         "why": "С he, she, it нужно *Does*: *Does he go…?*"
        },
        {
         "t": "Is",
         "why": "*go* — обычный глагол, с ним вопрос начинается с *Does*: *Does he go…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "He goes to our school. He's in Class 7."
      }
     ],
     "why": "Are you from…? (be) · Have you got…? (got) · Does he go…? (обычный глагол, he). Ответ — выбранный вариант.",
     "retry": {
      "names": [
       "Sam",
       "Lucy"
      ],
      "scene": "Люси — новенькая в 5 классе. Сэм знакомится с ней в столовой.",
      "lines": [
       {
        "who": 0,
        "t": "Hi! I'm Sam. ___ you eleven or twelve?",
        "opts": [
         {
          "t": "Are",
          "ok": true,
          "why": "Возраст — с be: *Are you eleven or twelve?*"
         },
         {
          "t": "Do",
          "why": "Здесь нет обычного глагола — возраст говорим с be: *Are you…?*"
         },
         {
          "t": "Is",
          "why": "С *you* — *are*: *Are you eleven or twelve?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "I'm eleven."
       },
       {
        "who": 0,
        "t": "___ you like English or Maths?",
        "opts": [
         {
          "t": "Do",
          "ok": true,
          "why": "*like* — обычный глагол, you → *Do you like…?*"
         },
         {
          "t": "Are",
          "why": "*like* — обычный глагол, с ним вопрос начинается с *Do*: *Do you like…?*"
         },
         {
          "t": "Does",
          "why": "*Does* — для he, she, it. С you — *Do you like…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "___",
        "opts": [
         {
          "t": "I like English.",
          "ok": true,
          "why": "Отвечаем одним из вариантов: английский."
         },
         {
          "t": "Yes, I do.",
          "why": "На вопрос с *or* не отвечают Yes / No — назови вариант: *I like English.*"
         },
         {
          "t": "No, I don't.",
          "why": "На вопрос с *or* не отвечают Yes / No — назови вариант: *I like English.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Me too! ___ your sister got a dog or a cat? I can see an animal in your photo.",
        "opts": [
         {
          "t": "Has",
          "ok": true,
          "why": "Есть *got*, your sister — she → *Has your sister got…?*"
         },
         {
          "t": "Have",
          "why": "your sister — это she, а с he, she, it нужно *Has*: *Has your sister got…?*"
         },
         {
          "t": "Does",
          "why": "С *got* вопрос начинается с *Have / Has*: *Has your sister got…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "She's got a cat. Its name is Fluffy."
       }
      ],
      "why": "Are you…? (be) · Do you like…? (обычный глагол) · Has your sister got…? (got, she). Ответ — выбранный вариант."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши первое слово",
   "hint": "be → *Am / Is / Are*; got → *Have / Has*; обычный глагол → *Do / Does*. С he, she, it — Is, Has, Does.",
   "items": [
    {
     "q": "___ you like Maths or Science?",
     "answers": [
      "Do"
     ],
     "why": "*like* — обычный глагол, you → *Do*.",
     "wrong": [
      {
       "a": [
        "Does"
       ],
       "why": "*Does* — для he, she, it. С you — *Do*."
      },
      {
       "a": [
        "Are"
       ],
       "why": "*like* — обычный глагол, с ним вопрос начинается с *Do*."
      }
     ],
     "other": "Глагол like — обычный. С you вопрос начинается с Do.",
     "retry": {
      "q": "___ you play football or basketball after school?",
      "answers": [
       "Do"
      ],
      "why": "*play* — обычный глагол, you → *Do*.",
      "wrong": [
       {
        "a": [
         "Does"
        ],
        "why": "*Does* — для he, she, it. С you — *Do*."
       },
       {
        "a": [
         "Are"
        ],
        "why": "*play* — обычный глагол, с ним вопрос начинается с *Do*."
       }
      ],
      "other": "Глагол play — обычный. С you вопрос начинается с Do."
     }
    },
    {
     "q": "___ Mrs Brown your English teacher or your Maths teacher?",
     "answers": [
      "Is"
     ],
     "why": "Обычного глагола нет, Mrs Brown — she → *Is*.",
     "wrong": [
      {
       "a": [
        "Does"
       ],
       "why": "Обычного глагола нет — «кто она» говорим с be: *Is*."
      },
      {
       "a": [
        "Are"
       ],
       "why": "Mrs Brown — одна, это she → *Is*."
      }
     ],
     "other": "Обычного глагола нет, значит вопрос с be. Mrs Brown — she.",
     "retry": {
      "q": "___ your best friend in Class 5 or Class 6?",
      "answers": [
       "Is"
      ],
      "why": "Обычного глагола нет, your best friend — он или она → *Is*.",
      "wrong": [
       {
        "a": [
         "Does"
        ],
        "why": "Обычного глагола нет — «в каком классе» говорим с be: *Is*."
       },
       {
        "a": [
         "Are"
        ],
        "why": "Лучший друг один — это he или she → *Is*."
       }
      ],
      "other": "Обычного глагола нет, значит вопрос с be. Друг один — he или she."
     }
    },
    {
     "q": "___ Ben got a computer or a tablet?",
     "answers": [
      "Has"
     ],
     "why": "Есть *got*, Ben — he → *Has*.",
     "wrong": [
      {
       "a": [
        "Have"
       ],
       "why": "Ben — это he, а с he, she, it нужно *Has*."
      },
      {
       "a": [
        "Does"
       ],
       "why": "С *got* вопрос начинается с *Have / Has*: *Has Ben got…?*"
      },
      {
       "a": [
        "Is"
       ],
       "why": "С *got* вопрос начинается с *Have / Has*: *Has Ben got…?*"
      }
     ],
     "other": "В вопросе есть got. Ben — he.",
     "retry": {
      "q": "___ Kate got a red pencil case or a blue one?",
      "answers": [
       "Has"
      ],
      "why": "Есть *got*, Kate — she → *Has*.",
      "wrong": [
       {
        "a": [
         "Have"
        ],
        "why": "Kate — это she, а с he, she, it нужно *Has*."
       },
       {
        "a": [
         "Does"
        ],
        "why": "С *got* вопрос начинается с *Have / Has*: *Has Kate got…?*"
       },
       {
        "a": [
         "Is"
        ],
        "why": "С *got* вопрос начинается с *Have / Has*: *Has Kate got…?*"
       }
      ],
      "other": "В вопросе есть got. Kate — she."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "hint": "На вопрос с or отвечают одним из вариантов. Смотри, о ком вопрос и что за варианты.",
   "items": [
    {
     "pairs": [
      {
       "l": "Are you eleven or twelve?",
       "r": "I'm twelve.",
       "why": "Спросили про возраст — отвечаем возрастом."
      },
      {
       "l": "Is your school big or small?",
       "r": "It's small.",
       "why": "Школа — it: *It's small.*"
      },
      {
       "l": "Have you got a cat or a dog?",
       "r": "I've got a dog.",
       "why": "Спросили *Have you got* — отвечаем *I've got…*"
      },
      {
       "l": "Has Sam got a brother or a sister?",
       "r": "He's got a sister.",
       "why": "Сэм — he: *He's got a sister.*"
      },
      {
       "l": "Do you like Art or Music?",
       "r": "I like Music.",
       "why": "Спросили *Do you like* — отвечаем *I like…*"
      },
      {
       "l": "Does Kate walk to school or go by bus?",
       "r": "She walks to school.",
       "why": "Кейт — she, глагол с -s: *She walks…*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Are you from Moscow or Kazan?",
        "r": "I'm from Kazan.",
        "why": "Спросили откуда — отвечаем городом."
       },
       {
        "l": "Is Mrs Brown young or old?",
        "r": "She's young.",
        "why": "Миссис Браун — she: *She's young.*"
       },
       {
        "l": "Have you got a pen or a pencil?",
        "r": "I've got a pencil.",
        "why": "Спросили *Have you got* — отвечаем *I've got…*"
       },
       {
        "l": "Has Lucy got a computer or a tablet?",
        "r": "She's got a tablet.",
        "why": "Люси — she: *She's got a tablet.*"
       },
       {
        "l": "Do you play football or tennis?",
        "r": "I play tennis.",
        "why": "Спросили *Do you play* — отвечаем *I play…*"
       },
       {
        "l": "Does Ben have lunch at school or at home?",
        "r": "He has lunch at school.",
        "why": "Бен — he: *He has lunch…*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Добавь второй вариант",
   "hint": "Оставь вопрос как есть, перед знаком вопроса добавь *or* и вариант из скобок.",
   "items": [
    {
     "src": "Are you in Class 5? (Class 6)",
     "task": "Сделай вопрос с or: напиши весь вопрос.",
     "answers": [
      "Are you in Class 5 or Class 6?",
      "Are you in Class 5 or in Class 6?",
      "Are you in Class 5 or 6?"
     ],
     "why": "Вопрос «да / нет» + *or* + второй вариант.",
     "wrong": [
      {
       "a": [
        "Are you in Class 5 and Class 6?",
        "Are you in Class 5 and in Class 6?"
       ],
       "why": "«или» — это *or*, а and — «и»."
      },
      {
       "a": [
        "You are in Class 5 or Class 6?",
        "You are in Class 5 or in Class 6?"
       ],
       "why": "*Are* остаётся в начале: *Are you in Class 5 or Class 6?*"
      }
     ],
     "other": "Допиши перед знаком вопроса: or Class 6.",
     "retry": {
      "src": "Is your teacher young? (old)",
      "task": "Сделай вопрос с or: напиши весь вопрос.",
      "answers": [
       "Is your teacher young or old?"
      ],
      "why": "Вопрос «да / нет» + *or* + второй вариант.",
      "wrong": [
       {
        "a": [
         "Is your teacher young and old?"
        ],
        "why": "«или» — это *or*, а and — «и»."
       },
       {
        "a": [
         "Your teacher is young or old?"
        ],
        "why": "*Is* остаётся в начале: *Is your teacher young or old?*"
       }
      ],
      "other": "Допиши перед знаком вопроса: or old."
     }
    },
    {
     "src": "Does Sam like English? (Maths)",
     "task": "Сделай вопрос с or: напиши весь вопрос.",
     "answers": [
      "Does Sam like English or Maths?"
     ],
     "why": "Вопрос «да / нет» + *or* + второй вариант. like после Does — без -s.",
     "wrong": [
      {
       "a": [
        "Does Sam likes English or Maths?"
       ],
       "why": "После *Does* у глагола нет -s: *like*."
      },
      {
       "a": [
        "Does Sam like English and Maths?"
       ],
       "why": "«или» — это *or*, а and — «и»."
      },
      {
       "a": [
        "Do Sam like English or Maths?"
       ],
       "why": "Sam — he, с ним *Does*: *Does Sam like English or Maths?*"
      }
     ],
     "other": "Допиши перед знаком вопроса: or Maths.",
     "retry": {
      "src": "Has Kate got a pen? (a pencil)",
      "task": "Сделай вопрос с or: напиши весь вопрос.",
      "answers": [
       "Has Kate got a pen or a pencil?",
       "Has Kate got a pen or pencil?"
      ],
      "why": "Вопрос «да / нет» + *or* + второй вариант.",
      "wrong": [
       {
        "a": [
         "Has Kate got a pen and a pencil?"
        ],
        "why": "«или» — это *or*, а and — «и»."
       },
       {
        "a": [
         "Have Kate got a pen or a pencil?"
        ],
        "why": "Kate — she, с ней *Has*: *Has Kate got a pen or a pencil?*"
       }
      ],
      "other": "Допиши перед знаком вопроса: or a pencil."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: глагол в начале? Does — для he, she, it, а глагол после него без -s? Ответ — вариант, а не Yes / No?",
   "items": [
    {
     "q": "Правильно ли составлен вопрос?",
     "rows": [
      {
       "s": "Does he work or does he go to school?",
       "ok": true,
       "why": "Всё верно: he → Does, после Does — без -s.",
       "brief": "Does he work… or does he go…"
      },
      {
       "s": "You are from Moscow or from Kazan?",
       "ok": false,
       "why": "*Are* — в начало: *Are you from Moscow or from Kazan?*",
       "brief": "Are — в начало."
      },
      {
       "s": "Have you got a ruler or a rubber?",
       "ok": true,
       "why": "Всё верно: got → Have, выбор с or.",
       "brief": "Have you got…"
      },
      {
       "s": "Do your sister like History or Geography?",
       "ok": false,
       "why": "your sister — she, нужно *Does*: *Does your sister like…?*",
       "brief": "she → Does."
      },
      {
       "s": "Is your school big or small?",
       "ok": true,
       "why": "Всё верно: be → Is, выбор с or.",
       "brief": "Is your school…"
      }
     ],
     "why": "Вопрос с or = вопрос «да / нет» + or.",
     "retry": {
      "q": "Правильно ли составлен вопрос или ответ?",
      "rows": [
       {
        "s": "Are you eleven or twelve? — Yes, I am.",
        "ok": false,
        "why": "На вопрос с or не отвечают Yes / No. Правильно: *I'm eleven.* (или twelve)",
        "brief": "нужно назвать вариант."
       },
       {
        "s": "Do you like Art or Music? — I like Art.",
        "ok": true,
        "why": "Всё верно: вопрос с Do, ответ — один из вариантов.",
        "brief": "ответ — вариант."
       },
       {
        "s": "Does Ben likes Maths or Art?",
        "ok": false,
        "why": "После *Does* у глагола нет -s: *Does Ben like…?*",
        "brief": "like без -s."
       },
       {
        "s": "Has Lucy got a cat or a dog?",
        "ok": true,
        "why": "Всё верно: Lucy — she → Has … got.",
        "brief": "she → Has."
       },
       {
        "s": "Is Mr Smith your Maths teacher or your Art teacher?",
        "ok": true,
        "why": "Всё верно: be → Is, выбор с or.",
        "brief": "Is Mr Smith…"
       }
      ],
      "why": "Вопрос с or = вопрос «да / нет» + or. Ответ — один из вариантов."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Проверь первое слово (Do или Does?) и глагол после Does (без -s).",
   "items": [
    {
     "s": "Does Kate likes Art or Music?",
     "bad": 2,
     "fix": [
      "like"
     ],
     "why": "После *Does* у глагола нет -s.",
     "wrong": [
      {
       "a": [
        "liking"
       ],
       "why": "После *Does* — глагол как в словаре: *like*."
      }
     ],
     "pick": {
      "0": "*Does* — верно: Kate — she.",
      "3": "*Art* — верно, ошибка в глаголе."
     },
     "retry": {
      "s": "Does Tom plays football or tennis?",
      "bad": 2,
      "fix": [
       "play"
      ],
      "why": "После *Does* у глагола нет -s.",
      "wrong": [
       {
        "a": [
         "playing"
        ],
        "why": "После *Does* — глагол как в словаре: *play*."
       }
      ],
      "pick": {
       "0": "*Does* — верно: Tom — he.",
       "4": "*or* — верно, ошибка в глаголе."
      }
     }
    },
    {
     "s": "Do your brother go to school or work?",
     "bad": 0,
     "fix": [
      "Does"
     ],
     "opts": [
      "Does",
      "Is",
      "Are"
     ],
     "why": "your brother — he, с ним *Does*.",
     "wrong": [
      {
       "a": [
        "Is"
       ],
       "why": "*go* — обычный глагол, с ним *Does*, а не Is."
      },
      {
       "a": [
        "Are"
       ],
       "why": "*go* — обычный глагол, с ним *Does*; и брат один — не are."
      }
     ],
     "pick": {
      "3": "*go* — верно: после Does глагол без -s.",
      "2": "*brother* — верно, ошибка в первом слове."
     },
     "retry": {
      "s": "Do Lucy have lunch at school or at home?",
      "bad": 0,
      "fix": [
       "Does"
      ],
      "opts": [
       "Does",
       "Is",
       "Has"
      ],
      "why": "Lucy — she, с ней *Does*.",
      "wrong": [
       {
        "a": [
         "Is"
        ],
        "why": "*have lunch* — обычное действие, с ним *Does*, а не Is."
       },
       {
        "a": [
         "Has"
        ],
        "why": "Здесь нет got: have lunch — обычное действие, вопрос с *Does*."
       }
      ],
      "pick": {
       "2": "*have* — верно: после Does — have, а не has."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Обычный глагол и he, she, it → *Does*; обычный глагол и I, you, we, they → *Do*. Нет обычного глагола → *Is / Are*.",
   "items": [
    {
     "q": "Три вопроса начинаются с Does. Какой лишний?",
     "cards": [
      {
       "t": "… Kate like Art or Music?",
       "why": "Kate — she, like — обычный глагол → Does. Подходит."
      },
      {
       "t": "… Sam play football or tennis?",
       "why": "Sam — he, play — обычный глагол → Does. Подходит."
      },
      {
       "t": "… you like Maths or English?",
       "ok": true,
       "why": "С *you* — *Do*: Do you like Maths or English?"
      },
      {
       "t": "… your dad work or stay at home?",
       "why": "your dad — he, work — обычный глагол → Does. Подходит."
      }
     ],
     "why": "Does — с he, she, it; с you — Do.",
     "retry": {
      "q": "Три вопроса начинаются с Does. Какой лишний?",
      "cards": [
       {
        "t": "… Ben walk to school or go by bus?",
        "why": "Ben — he, walk — обычный глагол → Does. Подходит."
       },
       {
        "t": "… your sister like History or Geography?",
        "why": "your sister — she → Does. Подходит."
       },
       {
        "t": "… your parents work or stay at home?",
        "ok": true,
        "why": "your parents — их двое, это they → *Do*."
       },
       {
        "t": "… Lucy have lunch at school or at home?",
        "why": "Lucy — she → Does. Подходит."
       }
      ],
      "why": "Does — с he, she, it; с they — Do."
     }
    },
    {
     "q": "Три вопроса начинаются с Is. Какой лишний?",
     "cards": [
      {
       "t": "… your teacher young or old?",
       "why": "Учитель один, обычного глагола нет → Is. Подходит."
      },
      {
       "t": "… Ben in Class 5 or Class 6?",
       "why": "Ben — he, обычного глагола нет → Is. Подходит."
      },
      {
       "t": "… your friends eleven or twelve?",
       "ok": true,
       "why": "Друзей много — they → *Are*: Are your friends eleven or twelve?"
      },
      {
       "t": "… your school big or small?",
       "why": "Школа — it, обычного глагола нет → Is. Подходит."
      }
     ],
     "why": "Is — для одного (he, she, it); для многих — Are.",
     "retry": {
      "q": "Три вопроса начинаются с Is. Какой лишний?",
      "cards": [
       {
        "t": "… your best friend eleven or twelve?",
        "why": "Друг один, обычного глагола нет → Is. Подходит."
       },
       {
        "t": "… Mrs Brown from London or Bristol?",
        "why": "Mrs Brown — she → Is. Подходит."
       },
       {
        "t": "… your classroom big or small?",
        "why": "Класс — it → Is. Подходит."
       },
       {
        "t": "… you in Class 5 or Class 6?",
        "ok": true,
        "why": "С *you* — *Are*: Are you in Class 5 or Class 6?"
       }
      ],
      "why": "Is — для he, she, it; с you — Are."
     }
    }
   ]
  }
 ]
};
