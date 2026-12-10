/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-personal-pronouns",
 "grade": 5,
 "group": "10+",
 "module": "Module 1 · School days",
 "topic": "Personal pronouns (subject)",
 "title": "I, you, he, she, it, we, they",
 "memo": {
  "rule": "Чтобы не повторять имя или название, заменяем его коротким словом: Kate → {b:she}, my school → {b:it}. Это слово стоит *перед глаголом* — как по-русски «я, ты, он…».",
  "table": {
   "head": [
    "",
    "Один",
    "Много"
   ],
   "rows": [
    [
     "я / мы",
     "{b:I} — я",
     "{o:we} — мы"
    ],
    [
     "ты / вы",
     "{b:you} — ты",
     "{o:you} — вы"
    ],
    [
     "он, она, оно / они",
     "{b:he} — он (мальчик, мужчина)\n{b:she} — она (девочка, женщина)\n{b:it} — предмет, место, животное",
     "{o:they} — они (люди, предметы, животные)"
    ]
   ]
  },
  "tables": [
   {
    "title": "Кого чем заменяем",
    "head": [
     "Было",
     "Стало"
    ],
    "rows": [
     [
      "*Sam*, *my dad*, *Mr Smith*",
      "{b:he} — он"
     ],
     [
      "*Kate*, *my mum*, *Mrs Brown*",
      "{b:she} — она"
     ],
     [
      "*my school*, *the ruler*, *my cat*",
      "{b:it} — по-русски «он», «она» или «оно»"
     ],
     [
      "*Kate and Sam*, *my books*",
      "{o:they} — они"
     ],
     [
      "*Sam and I*, *my sister and I*",
      "{o:we} — мы"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My school is big. She is new.",
    "good": "My school is big. It is new.",
    "why": "Школа — не человек, значит *it*, хотя по-русски «она»."
   },
   {
    "bad": "i am eleven.",
    "good": "I am eleven.",
    "why": "*I* всегда пишется с большой буквы."
   },
   {
    "bad": "Kate she is my friend.",
    "good": "Kate is my friend. / She is my friend.",
    "why": "Либо имя, либо she — не оба сразу."
   }
  ],
  "remember": "{b:he} и {b:she} — только про людей. Всё остальное — {b:it}, даже если по-русски «он» или «она». *I* — всегда с большой буквы.",
  "note": "*you* — одно слово и для «ты», и для «вы».",
  "examples": [
   {
    "en": "This is Kate. She is my best friend.",
    "ru": "Это Кейт. Она моя лучшая подруга."
   },
   {
    "en": "My schoolbag is new. It is blue.",
    "ru": "Мой рюкзак новый. Он синий."
   },
   {
    "en": "Sam and I are in Class 5. We are friends.",
    "ru": "Мы с Сэмом в пятом классе. Мы друзья."
   },
   {
    "en": "Where are my books? — They are on the desk.",
    "ru": "Где мои книги? — Они на парте."
   },
   {
    "en": "Ben, you are late!",
    "ru": "Бен, ты опоздал!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кем заменить?",
   "hint": "Мальчик, мужчина — *he*; девочка, женщина — *she*; предмет, животное — *it*; много — *they*; кто-то и я — *we*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Sam",
       "r": "he",
       "why": "Сэм — мальчик → *he*."
      },
      {
       "l": "Mrs Brown",
       "r": "she",
       "why": "Миссис Браун — женщина → *she*."
      },
      {
       "l": "my pencil case",
       "r": "it",
       "why": "Пенал — предмет → *it*."
      },
      {
       "l": "Kate and Lucy",
       "r": "they",
       "why": "Их двое → *they*."
      },
      {
       "l": "Ben and I",
       "r": "we",
       "why": "Бен и я → *we* (мы)."
      },
      {
       "l": "говоришь Бену: «ты»",
       "r": "you",
       "why": "«ты» → *you*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "my dad",
        "r": "he",
        "why": "Папа — мужчина → *he*."
       },
       {
        "l": "my sister",
        "r": "she",
        "why": "Сестра — девочка → *she*."
       },
       {
        "l": "our classroom",
        "r": "it",
        "why": "Класс — место, а не человек → *it*."
       },
       {
        "l": "my friends",
        "r": "they",
        "why": "Друзей много → *they*."
       },
       {
        "l": "my brother and I",
        "r": "we",
        "why": "Брат и я → *we* (мы)."
       },
       {
        "l": "говоришь двум друзьям: «вы»",
        "r": "you",
        "why": "«вы» → тоже *you*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Найди, о ком или о чём речь в первом предложении. Человек — he / she, всё остальное — it, много — they.",
   "items": [
    {
     "q": "My school is very big. ___ is new.",
     "opts": [
      {
       "t": "It",
       "ok": true,
       "why": "Школа — не человек → *It is new.*"
      },
      {
       "t": "She",
       "why": "По-русски школа — «она», но she — только про девочку или женщину. Школа → *It*."
      },
      {
       "t": "He",
       "why": "he — только про мальчика или мужчину. Школа → *It*."
      },
      {
       "t": "They",
       "why": "Школа одна, а they — про многих. Правильно: *It*."
      }
     ],
     "retry": {
      "q": "My schoolbag is red. ___ is new.",
      "opts": [
       {
        "t": "It",
        "ok": true,
        "why": "Рюкзак — предмет → *It is new.*"
       },
       {
        "t": "He",
        "why": "По-русски рюкзак — «он», но he — только про мальчика или мужчину. Рюкзак → *It*."
       },
       {
        "t": "She",
        "why": "she — только про девочку или женщину. Рюкзак → *It*."
       },
       {
        "t": "They",
        "why": "Рюкзак один, а they — про многих. Правильно: *It*."
       }
      ]
     }
    },
    {
     "q": "Mrs Brown is our English teacher. ___ is from London.",
     "opts": [
      {
       "t": "She",
       "ok": true,
       "why": "Миссис Браун — женщина → *She is from London.*"
      },
      {
       "t": "He",
       "why": "he — про мужчину, а Mrs Brown — женщина. Правильно: *She*."
      },
      {
       "t": "It",
       "why": "it — про предмет или животное. Mrs Brown — человек, женщина → *She*."
      },
      {
       "t": "They",
       "why": "Миссис Браун одна, а they — про многих. Правильно: *She*."
      }
     ],
     "retry": {
      "q": "Mr Smith is our Art teacher. ___ is very kind.",
      "opts": [
       {
        "t": "He",
        "ok": true,
        "why": "Мистер Смит — мужчина → *He is very kind.*"
       },
       {
        "t": "She",
        "why": "she — про женщину, а Mr Smith — мужчина. Правильно: *He*."
       },
       {
        "t": "It",
        "why": "it — про предмет или животное. Mr Smith — человек, мужчина → *He*."
       },
       {
        "t": "They",
        "why": "Мистер Смит один, а they — про многих. Правильно: *He*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "he, she, it или they?",
   "hint": "Люди — he или she, предметы и животные — it, много — they.",
   "items": [
    {
     "cols": [
      "he",
      "she",
      "it",
      "they"
     ],
     "why": "Мальчик, мужчина — he; девочка, женщина — she; предмет, место, животное — it; много — they.",
     "cards": [
      {
       "t": "my brother",
       "c": 0,
       "why": "Брат — мальчик → *he*."
      },
      {
       "t": "Mr Smith",
       "c": 0,
       "why": "Мистер Смит — мужчина → *he*."
      },
      {
       "t": "my mum",
       "c": 1,
       "why": "Мама — женщина → *she*."
      },
      {
       "t": "Lucy",
       "c": 1,
       "why": "Люси — девочка → *she*."
      },
      {
       "t": "the ruler",
       "c": 2,
       "why": "Линейка — предмет → *it*, хотя по-русски «она»."
      },
      {
       "t": "my cat",
       "c": 2,
       "why": "Кошка — животное → *it*."
      },
      {
       "t": "the books",
       "c": 3,
       "why": "Книг много → *they*."
      },
      {
       "t": "Sam and Kate",
       "c": 3,
       "why": "Их двое → *they*."
      }
     ],
     "retry": {
      "cols": [
       "he",
       "she",
       "it",
       "they"
      ],
      "why": "Мальчик, мужчина — he; девочка, женщина — she; предмет, место, животное — it; много — they.",
      "cards": [
       {
        "t": "my dad",
        "c": 0,
        "why": "Папа — мужчина → *he*."
       },
       {
        "t": "Ben",
        "c": 0,
        "why": "Бен — мальчик → *he*."
       },
       {
        "t": "my grandma",
        "c": 1,
        "why": "Бабушка — женщина → *she*."
       },
       {
        "t": "Mrs Brown",
        "c": 1,
        "why": "Миссис Браун — женщина → *she*."
       },
       {
        "t": "the classroom",
        "c": 2,
        "why": "Класс — место → *it*, хотя по-русски «он»."
       },
       {
        "t": "my dog",
        "c": 2,
        "why": "Собака — животное → *it*."
       },
       {
        "t": "my pencils",
        "c": 3,
        "why": "Карандашей много → *they*."
       },
       {
        "t": "my parents",
        "c": 3,
        "why": "Родителей двое → *they*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди слова-заменители",
   "hint": "Ищи I, you, he, she, it, we, they. My — «мой», это другое слово.",
   "items": [
    {
     "task": "Нажми на все слова I, you, he, she, it, we, they в тексте.",
     "text": "Hi! I am Lucy and I am eleven. My brother is Tom. He is nine. We are from Bristol.",
     "ok": [
      1,
      5,
      12,
      15
     ],
     "notes": {
      "8": "*My* — «мой», оно показывает чей, а не заменяет имя.",
      "11": "*Tom* — имя. Слово-заменитель для него — *He*.",
      "3": "*Lucy* — имя. Вместо него в тексте стоит *I*."
     },
     "why": "I, I, He, We — слова-заменители. My — «мой», это другое слово.",
     "retry": {
      "task": "Нажми на все слова I, you, he, she, it, we, they в тексте.",
      "text": "My school is big and it is new. Mr Smith is my teacher. He is kind. Sam and Ben are my friends. They are in Class 5.",
      "ok": [
       5,
       13,
       22
      ],
      "notes": {
       "0": "*My* — «мой», оно показывает чей, а не заменяет имя.",
       "16": "*Sam* — имя. Слово-заменитель для Sam and Ben — *They*.",
       "9": "*Smith* — фамилия. Слово-заменитель для Mr Smith — *He*."
      },
      "why": "it, He, They — слова-заменители. My — «мой», это другое слово."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши слово",
   "hint": "Кто-то и я — *we*. Много людей, предметов или животных — *they*.",
   "items": [
    {
     "q": "Kate and I are friends. ___ are in Class 5.",
     "answers": [
      "We"
     ],
     "why": "Kate and I — это мы → *We*.",
     "wrong": [
      {
       "a": [
        "They"
       ],
       "why": "they — «они», а в Kate and I есть I — я. Мы → *We*."
      },
      {
       "a": [
        "I"
       ],
       "why": "Нас двое — Кейт и я. Значит, *We*."
      }
     ],
     "other": "Kate and I — это Кейт и я. Как сказать «мы»?",
     "retry": {
      "q": "My brother and I are twins. ___ are eleven.",
      "answers": [
       "We"
      ],
      "why": "My brother and I — это мы → *We*.",
      "wrong": [
       {
        "a": [
         "They"
        ],
        "why": "they — «они», а в my brother and I есть I — я. Мы → *We*."
       },
       {
        "a": [
         "He"
        ],
        "why": "Нас двое — брат и я. Значит, *We*."
       }
      ],
      "other": "My brother and I — это брат и я. Как сказать «мы»?"
     }
    },
    {
     "q": "Look at the two cats! ___ are very funny.",
     "answers": [
      "They"
     ],
     "why": "Кошек две — много → *They*.",
     "wrong": [
      {
       "a": [
        "It"
       ],
       "why": "it — про одно животное. Кошек две → *They*."
      },
      {
       "a": [
        "We"
       ],
       "why": "we — «мы», а кошки — «они»: *They*."
      }
     ],
     "other": "Кошек много. Как сказать «они»?",
     "retry": {
      "q": "Where are my pencils? — ___ are in your pencil case.",
      "answers": [
       "They"
      ],
      "why": "Карандашей много → *They*.",
      "wrong": [
       {
        "a": [
         "It"
        ],
        "why": "it — про один предмет. Карандашей много → *They*."
       },
       {
        "a": [
         "We"
        ],
        "why": "we — «мы», а карандаши — «они»: *They*."
       }
      ],
      "other": "Карандашей много. Как сказать «они»?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Фото в телефоне",
   "hint": "Человек — he или she, предмет или животное — it, много — they, ты и я — we.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт показывает Бену фото своей семьи.",
     "lines": [
      {
       "who": 1,
       "t": "Who's that girl?"
      },
      {
       "who": 0,
       "t": "That's my sister Emma. ___ is seven.",
       "opts": [
        {
         "t": "She",
         "ok": true,
         "why": "Эмма — девочка → *She*."
        },
        {
         "t": "He",
         "why": "he — про мальчика. Эмма — девочка → *She*."
        },
        {
         "t": "It",
         "why": "it — про предмет или животное. Эмма — человек → *She*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the boy?"
      },
      {
       "who": 0,
       "t": "That's my cousin Max. ___ is from Bristol.",
       "opts": [
        {
         "t": "He",
         "ok": true,
         "why": "Макс — мальчик → *He*."
        },
        {
         "t": "She",
         "why": "she — про девочку. Макс — мальчик → *He*."
        },
        {
         "t": "They",
         "why": "Макс один, а they — про многих. Правильно: *He*."
        }
       ]
      },
      {
       "who": 1,
       "t": "What a nice dog! What's its name?"
      },
      {
       "who": 0,
       "t": "Rex. ___ is three.",
       "opts": [
        {
         "t": "It",
         "ok": true,
         "why": "Собака — животное → *It*."
        },
        {
         "t": "She",
         "why": "she — про девочку или женщину. Собака → *It*."
        },
        {
         "t": "They",
         "why": "Собака одна, а they — про многих. Правильно: *It*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And the two people next to Rex?"
      },
      {
       "who": 0,
       "t": "My mum and dad. ___ are teachers.",
       "opts": [
        {
         "t": "They",
         "ok": true,
         "why": "Мама и папа — их двое → *They*."
        },
        {
         "t": "We",
         "why": "we — «мы», а мама и папа — «они»: *They*."
        },
        {
         "t": "He",
         "why": "he — про одного мужчину. Мама и папа — двое → *They*."
        }
       ]
      }
     ],
     "why": "Emma → she, Max → he, Rex (собака) → it, mum and dad → they.",
     "retry": {
      "names": [
       "Sam",
       "Lucy"
      ],
      "scene": "Сэм показывает Люси фото со своего дня рождения.",
      "lines": [
       {
        "who": 1,
        "t": "Who's that man?"
       },
       {
        "who": 0,
        "t": "That's my grandpa. ___ is very funny.",
        "opts": [
         {
          "t": "He",
          "ok": true,
          "why": "Дедушка — мужчина → *He*."
         },
         {
          "t": "She",
          "why": "she — про женщину. Дедушка → *He*."
         },
         {
          "t": "It",
          "why": "it — про предмет или животное. Дедушка — человек → *He*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And the woman with the cake?"
       },
       {
        "who": 0,
        "t": "That's my aunt Ann. ___ is a cook.",
        "opts": [
         {
          "t": "She",
          "ok": true,
          "why": "Тётя — женщина → *She*."
         },
         {
          "t": "He",
          "why": "he — про мужчину. Тётя → *She*."
         },
         {
          "t": "They",
          "why": "Тётя одна, а they — про многих. Правильно: *She*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow, the cake is big!"
       },
       {
        "who": 0,
        "t": "Yes! ___ is a chocolate cake.",
        "opts": [
         {
          "t": "It",
          "ok": true,
          "why": "Торт — предмет → *It*."
         },
         {
          "t": "He",
          "why": "По-русски торт — «он», но he — только про мальчика или мужчину. Торт → *It*."
         },
         {
          "t": "She",
          "why": "she — про девочку или женщину. Торт → *It*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Are you and your brother in the photo too?"
       },
       {
        "who": 0,
        "t": "Yes, look! ___ are next to the cake.",
        "opts": [
         {
          "t": "We",
          "ok": true,
          "why": "Я и брат — это мы → *We*."
         },
         {
          "t": "They",
          "why": "they — «они», а Сэм говорит про себя и брата — «мы»: *We*."
         },
         {
          "t": "You",
          "why": "you — «ты» или «вы». Сэм говорит про себя и брата — «мы»: *We*."
         }
        ]
       }
      ],
      "why": "grandpa → he, aunt → she, cake → it, my brother and I → we."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Замени имя",
   "hint": "Вместо слов, которые стоят перед is / are, поставь he, she, it или they. Остальное не меняй.",
   "items": [
    {
     "src": "Mrs Brown is our English teacher.",
     "task": "Замени Mrs Brown на одно слово и напиши всё предложение.",
     "answers": [
      "She is our English teacher.",
      "She's our English teacher."
     ],
     "why": "Mrs Brown — женщина → *She*.",
     "wrong": [
      {
       "a": [
        "He is our English teacher.",
        "He's our English teacher."
       ],
       "why": "he — про мужчину, а Mrs Brown — женщина: *She*."
      },
      {
       "a": [
        "It is our English teacher.",
        "It's our English teacher."
       ],
       "why": "it — не про людей. Mrs Brown — *She*."
      },
      {
       "a": [
        "Mrs Brown she is our English teacher."
       ],
       "why": "Либо имя, либо she — не оба сразу: *She is our English teacher.*"
      }
     ],
     "other": "Поставь вместо Mrs Brown слово «она» — she.",
     "retry": {
      "src": "Mr Smith is from London.",
      "task": "Замени Mr Smith на одно слово и напиши всё предложение.",
      "answers": [
       "He is from London.",
       "He's from London."
      ],
      "why": "Mr Smith — мужчина → *He*.",
      "wrong": [
       {
        "a": [
         "She is from London.",
         "She's from London."
        ],
        "why": "she — про женщину, а Mr Smith — мужчина: *He*."
       },
       {
        "a": [
         "It is from London.",
         "It's from London."
        ],
        "why": "it — не про людей. Mr Smith — *He*."
       },
       {
        "a": [
         "Mr Smith he is from London."
        ],
        "why": "Либо имя, либо he — не оба сразу: *He is from London.*"
       }
      ],
      "other": "Поставь вместо Mr Smith слово «он» — he."
     }
    },
    {
     "src": "The classroom is very big.",
     "task": "Замени the classroom на одно слово и напиши всё предложение.",
     "answers": [
      "It is very big.",
      "It's very big."
     ],
     "why": "Класс — место, не человек → *It*.",
     "wrong": [
      {
       "a": [
        "He is very big.",
        "He's very big."
       ],
       "why": "По-русски класс — «он», но he — только про людей. Класс → *It*."
      },
      {
       "a": [
        "They are very big.",
        "They're very big."
       ],
       "why": "Класс один → *It is very big.*"
      }
     ],
     "other": "Класс — не человек. Какое слово для предметов и мест?",
     "retry": {
      "src": "My pencil case is blue.",
      "task": "Замени my pencil case на одно слово и напиши всё предложение.",
      "answers": [
       "It is blue.",
       "It's blue."
      ],
      "why": "Пенал — предмет → *It*.",
      "wrong": [
       {
        "a": [
         "He is blue.",
         "He's blue."
        ],
        "why": "По-русски пенал — «он», но he — только про людей. Пенал → *It*."
       },
       {
        "a": [
         "They are blue.",
         "They're blue."
        ],
        "why": "Пенал один → *It is blue.*"
       }
      ],
      "other": "Пенал — не человек. Какое слово для предметов?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "it — предмет, место, животное. they — много. he и she — только люди.",
   "items": [
    {
     "q": "Про троих скажем it. Кто или что лишнее?",
     "cards": [
      {
       "t": "my desk",
       "why": "Парта — предмет → it. Подходит."
      },
      {
       "t": "my dog",
       "why": "Собака — животное → it. Подходит."
      },
      {
       "t": "the school",
       "why": "Школа — место → it. Подходит."
      },
      {
       "t": "Mrs Brown",
       "ok": true,
       "why": "Миссис Браун — человек, женщина → *she*, а не it."
      }
     ],
     "why": "it — предметы, места, животные; про женщину — she.",
     "retry": {
      "q": "Про троих скажем it. Кто или что лишнее?",
      "cards": [
       {
        "t": "my ruler",
        "why": "Линейка — предмет → it. Подходит."
       },
       {
        "t": "my brother",
        "ok": true,
        "why": "Брат — человек, мальчик → *he*, а не it."
       },
       {
        "t": "the classroom",
        "why": "Класс — место → it. Подходит."
       },
       {
        "t": "my cat",
        "why": "Кошка — животное → it. Подходит."
       }
      ],
      "why": "it — предметы, места, животные; про мальчика — he."
     }
    },
    {
     "q": "Про троих скажем they. Кто или что лишнее?",
     "cards": [
      {
       "t": "my friends",
       "why": "Друзей много → they. Подходит."
      },
      {
       "t": "the books",
       "why": "Книг много → they. Подходит."
      },
      {
       "t": "Kate and Sam",
       "why": "Их двое → they. Подходит."
      },
      {
       "t": "my sister",
       "ok": true,
       "why": "Сестра одна → *she*, а не they."
      }
     ],
     "why": "they — когда много; про одну девочку — she.",
     "retry": {
      "q": "Про троих скажем they. Кто или что лишнее?",
      "cards": [
       {
        "t": "my parents",
        "why": "Родителей двое → they. Подходит."
       },
       {
        "t": "my pencil case",
        "ok": true,
        "why": "Пенал один → *it*, а не they."
       },
       {
        "t": "the pens",
        "why": "Ручек много → they. Подходит."
       },
       {
        "t": "Ben and Lucy",
        "why": "Их двое → they. Подходит."
       }
      ],
      "why": "they — когда много; про один предмет — it."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: he / she — только люди, it — всё остальное. I — с большой буквы. Имя и заменитель вместе не ставим.",
   "items": [
    {
     "q": "Всё ли верно?",
     "rows": [
      {
       "s": "My classroom is big. He is nice.",
       "ok": false,
       "why": "Класс — не человек: *It is nice.*",
       "brief": "класс → it."
      },
      {
       "s": "i am from Moscow.",
       "ok": false,
       "why": "*I* всегда с большой буквы: *I am from Moscow.*",
       "brief": "I — с большой буквы."
      },
      {
       "s": "Kate and I are friends. We are eleven.",
       "ok": true,
       "why": "Всё верно: Kate and I → we.",
       "brief": "Kate and I → we."
      },
      {
       "s": "Look at the dog! It is funny.",
       "ok": true,
       "why": "Всё верно: собака → it.",
       "brief": "dog → it."
      },
      {
       "s": "Sam he is my friend.",
       "ok": false,
       "why": "Либо имя, либо he: *Sam is my friend.* или *He is my friend.*",
       "brief": "не оба сразу."
      }
     ],
     "why": "he / she — люди, it — всё остальное; I — с большой буквы; имя и заменитель вместе не ставим.",
     "retry": {
      "q": "Всё ли верно?",
      "rows": [
       {
        "s": "My ruler is new. It is green.",
        "ok": true,
        "why": "Всё верно: линейка → it.",
        "brief": "ruler → it."
       },
       {
        "s": "Mrs Brown is my teacher. He is nice.",
        "ok": false,
        "why": "Миссис Браун — женщина: *She is nice.*",
        "brief": "Mrs Brown → she."
       },
       {
        "s": "Ben and Sam are in Class 5. They are eleven.",
        "ok": true,
        "why": "Всё верно: Ben and Sam → they.",
        "brief": "двое → they."
       },
       {
        "s": "My mum she is a doctor.",
        "ok": false,
        "why": "Либо my mum, либо she: *My mum is a doctor.* или *She is a doctor.*",
        "brief": "не оба сразу."
       },
       {
        "s": "My sister and i are in the park.",
        "ok": false,
        "why": "*I* всегда с большой буквы, даже в середине: *My sister and I…*",
        "brief": "I — с большой буквы."
       }
      ],
      "why": "he / she — люди, it — всё остальное; I — с большой буквы; имя и заменитель вместе не ставим."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "Найди слово-заменитель и проверь: о ком или о чём оно?",
   "items": [
    {
     "s": "My ruler is new. She is red.",
     "bad": 4,
     "fix": [
      "It"
     ],
     "opts": [
      "It",
      "He",
      "They"
     ],
     "why": "Линейка — предмет → *It*, хотя по-русски «она».",
     "wrong": [
      {
       "a": [
        "He"
       ],
       "why": "he — только про мальчика или мужчину. Линейка → *It*."
      },
      {
       "a": [
        "They"
       ],
       "why": "Линейка одна → *It*."
      }
     ],
     "pick": {
      "1": "*ruler* — верно. Ошибка в слове, которое его заменяет.",
      "6": "*red* — верно."
     },
     "retry": {
      "s": "My pencil case is big. He is blue.",
      "bad": 5,
      "fix": [
       "It"
      ],
      "opts": [
       "It",
       "She",
       "They"
      ],
      "why": "Пенал — предмет → *It*, хотя по-русски «он».",
      "wrong": [
       {
        "a": [
         "She"
        ],
        "why": "she — только про девочку или женщину. Пенал → *It*."
       },
       {
        "a": [
         "They"
        ],
        "why": "Пенал один → *It*."
       }
      ],
      "pick": {
       "1": "*pencil* — верно. Ошибка в слове, которое заменяет pencil case.",
       "7": "*blue* — верно."
      }
     }
    },
    {
     "s": "Ben and I are in Class 5. They are friends.",
     "bad": 7,
     "fix": [
      "We"
     ],
     "opts": [
      "We",
      "You",
      "He"
     ],
     "why": "Ben and I — это мы → *We*.",
     "wrong": [
      {
       "a": [
        "You"
       ],
       "why": "you — «ты» или «вы». Бен и я — «мы»: *We*."
      },
      {
       "a": [
        "He"
       ],
       "why": "Нас двое — Бен и я: *We*."
      }
     ],
     "pick": {
      "2": "*I* — верно, с большой буквы.",
      "0": "*Ben* — верно. Ошибка во втором предложении."
     },
     "retry": {
      "s": "My sister and I like Music. They sing very well.",
      "bad": 6,
      "fix": [
       "We"
      ],
      "opts": [
       "We",
       "You",
       "She"
      ],
      "why": "My sister and I — это мы → *We*.",
      "wrong": [
       {
        "a": [
         "You"
        ],
        "why": "you — «ты» или «вы». Сестра и я — «мы»: *We*."
       },
       {
        "a": [
         "She"
        ],
        "why": "Поём мы вдвоём (сестра и я): *We*."
       }
      ],
      "pick": {
       "3": "*I* — верно, с большой буквы.",
       "7": "*sing* — верно: we sing."
      }
     }
    }
   ]
  }
 ]
};
