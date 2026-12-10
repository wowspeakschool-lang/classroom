/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-have-got",
 "grade": 5,
 "group": "10+",
 "module": "Module 2 · That's me!",
 "topic": "have got",
 "title": "have got: «у меня есть»",
 "memo": {
  "rule": "*have got* — «у меня есть», «иметь». Так говорим, что у кого-то есть: вещи, питомцы, родственники.",
  "table": {
   "head": [
    "",
    "*I, you, we, they*",
    "*he, she, it*"
   ],
   "rows": [
    [
     "{g:+}",
     "I {o:have got} a camera.\nКоротко: I{o:'ve got}\nУ меня есть фотоаппарат.",
     "She {b:has got} a bike.\nКоротко: She{b:'s got}\nУ неё есть велосипед."
    ],
    [
     "{r:−}",
     "We {o:haven't got} a dog.\nУ нас нет собаки.",
     "He {b:hasn't got} a phone.\nУ него нет телефона."
    ],
    [
     "?",
     "{o:Have} you {o:got} a pet?\nУ тебя есть питомец?",
     "{b:Has} Tom {b:got} a watch?\nУ Тома есть часы?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Краткие ответы",
    "head": [
     "Вопрос",
     "{g:Да}",
     "{r:Нет}"
    ],
    "rows": [
     [
      "{o:Have} you got…?",
      "Yes, I {o:have}.",
      "No, I {o:haven't}."
     ],
     [
      "{o:Have} they got…?",
      "Yes, they {o:have}.",
      "No, they {o:haven't}."
     ],
     [
      "{b:Has} Ann got…?",
      "Yes, she {b:has}.",
      "No, she {b:hasn't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "My sister have got a guitar.",
    "good": "My sister has got a guitar.",
    "why": "Сестра — she → *has got*."
   },
   {
    "bad": "I don't have got a bike.",
    "good": "I haven't got a bike.",
    "why": "Отрицание — *haven't got*, без don't."
   },
   {
    "bad": "Have you got a pet? — Yes, I have got.",
    "good": "Have you got a pet? — Yes, I have.",
    "why": "В кратком ответе *got* не нужен."
   }
  ],
  "remember": "В вопросе {o:Have} / {b:Has} встаёт *в начало*, а *got* — после того, у кого есть: {b:Has} your brother *got* a bike?",
  "note": "haven't = have not, hasn't = has not. Короткие формы {o:'ve got} и {b:'s got} — только в утверждении.",
  "examples": [
   {
    "en": "I've got three brothers.",
    "ru": "У меня три брата."
   },
   {
    "en": "My friend Sam has got a new skateboard.",
    "ru": "У моего друга Сэма есть новый скейтборд."
   },
   {
    "en": "We haven't got a computer in our classroom.",
    "ru": "В нашем классе нет компьютера."
   },
   {
    "en": "Has your sister got a mobile phone? — Yes, she has.",
    "ru": "У твоей сестры есть мобильный телефон? — Да, есть."
   },
   {
    "en": "They've got a dog, but they haven't got a cat.",
    "ru": "У них есть собака, но нет кошки."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "have got или has got?",
   "say": "Выбери нужную форму.",
   "hint": "I, you, we, they и несколько людей → *have got*. He, she, it — один человек, животное или предмет → *has got*.",
   "items": [
    {
     "q": "My sister ___ a new camera.",
     "opts": [
      {
       "t": "has got",
       "ok": true,
       "why": "My sister — она, *she* → *has got*."
      },
      {
       "t": "have got",
       "why": "*have got* — для I, you, we, they. Сестра одна — she, поэтому *has got*."
      },
      {
       "t": "is got",
       "why": "*is* здесь не нужен. «У неё есть» — *has got*."
      }
     ],
     "retry": {
      "q": "Our teacher ___ a guitar.",
      "opts": [
       {
        "t": "has got",
        "ok": true,
        "why": "Our teacher — один человек, *he* или *she* → *has got*."
       },
       {
        "t": "have got",
        "why": "*have got* — для I, you, we, they. Учитель один — he/she, поэтому *has got*."
       },
       {
        "t": "is got",
        "why": "*is* здесь не нужен. «У него есть» — *has got*."
       }
      ]
     }
    },
    {
     "q": "Tom and Ann ___ a big dog.",
     "opts": [
      {
       "t": "have got",
       "ok": true,
       "why": "Том и Энн — их двое, это *they* → *have got*."
      },
      {
       "t": "has got",
       "why": "*has got* — для одного (he, she, it). Том и Энн — they, поэтому *have got*."
      },
      {
       "t": "are got",
       "why": "*are* здесь не нужен. «У них есть» — *have got*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ a garden.",
      "opts": [
       {
        "t": "have got",
        "ok": true,
        "why": "Бабушка и дедушка — это они, *they* → *have got*."
       },
       {
        "t": "has got",
        "why": "*has got* — для одного (he, she, it). Grandparents — they, поэтому *have got*."
       },
       {
        "t": "are got",
        "why": "*are* здесь не нужен. «У них есть» — *have got*."
       }
      ]
     }
    },
    {
     "q": "Our cat ___ a red ball.",
     "opts": [
      {
       "t": "has got",
       "ok": true,
       "why": "Кошка одна — *it* → *has got*."
      },
      {
       "t": "have got",
       "why": "Кошка одна — это *it*, а с it нужно *has got*."
      },
      {
       "t": "have",
       "why": "Здесь не хватает got, и форма не та: кошка — it → *has got*."
      }
     ],
     "retry": {
      "q": "My toy robot ___ big green eyes.",
      "opts": [
       {
        "t": "has got",
        "ok": true,
        "why": "Робот один — *it* → *has got*."
       },
       {
        "t": "have got",
        "why": "Робот один — это *it*, а с it нужно *has got*."
       },
       {
        "t": "have",
        "why": "Здесь не хватает got, и форма не та: робот — it → *has got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто с have, а кто с has?",
   "say": "Разложи слова: с какой формой они говорят «у … есть».",
   "hint": "I, you, we, they и несколько людей → *have got*. He, she, it — один человек, животное или предмет → *has got*.",
   "items": [
    {
     "cols": [
      "*have got*",
      "*has got*"
     ],
     "why": "I, you, we, they и несколько человек → have got; he, she, it и один человек, животное, предмет → has got.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I* → I have got (I've got)."
      },
      {
       "t": "you",
       "c": 0,
       "why": "*you* → you have got."
      },
      {
       "t": "Lucy and her mum",
       "c": 0,
       "why": "Люси и мама — их двое, they → *have got*."
      },
      {
       "t": "my parents",
       "c": 0,
       "why": "Родители — they → *have got*."
      },
      {
       "t": "my brother",
       "c": 1,
       "why": "Брат один — he → *has got*."
      },
      {
       "t": "the dog",
       "c": 1,
       "why": "Собака одна — it → *has got*."
      },
      {
       "t": "she",
       "c": 1,
       "why": "*she* → she has got (she's got)."
      }
     ],
     "retry": {
      "cols": [
       "*have got*",
       "*has got*"
      ],
      "why": "I, you, we, they и несколько человек → have got; he, she, it и один человек, животное, предмет → has got.",
      "cards": [
       {
        "t": "we",
        "c": 0,
        "why": "*we* → we have got (we've got)."
       },
       {
        "t": "they",
        "c": 0,
        "why": "*they* → they have got."
       },
       {
        "t": "my friends",
        "c": 0,
        "why": "Друзья — they → *have got*."
       },
       {
        "t": "you and I",
        "c": 0,
        "why": "Ты и я — это мы, we → *have got*."
       },
       {
        "t": "my grandma",
        "c": 1,
        "why": "Бабушка одна — she → *has got*."
       },
       {
        "t": "our school",
        "c": 1,
        "why": "Школа одна — it → *has got*."
       },
       {
        "t": "he",
        "c": 1,
        "why": "*he* → he has got (he's got)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Подарки на день рождения",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "Вопрос начинается с *Have* (I, you, we, they) или *Has* (he, she, it). В кратком ответе повторяем have / has без got.",
   "items": [
    {
     "names": [
      "Kate",
      "Sam"
     ],
     "scene": "У Сэма день рождения. Кейт спрашивает про подарки.",
     "lines": [
      {
       "who": 0,
       "t": "Happy birthday, Sam! ___ you got a new bike now?",
       "opts": [
        {
         "t": "Have",
         "ok": true,
         "why": "Спрашиваем *you* → *Have* you got…?"
        },
        {
         "t": "Has",
         "why": "*Has* — для he, she, it. С you → *Have* you got…?"
        },
        {
         "t": "Do",
         "why": "С have got вопрос начинается с *Have*, а не с do."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. But I've got a great camera!",
       "opts": [
        {
         "t": "haven't",
         "ok": true,
         "why": "Вопрос с have → ответ *No, I haven't.*"
        },
        {
         "t": "don't",
         "why": "На вопрос с have got отвечаем с have: *No, I haven't.*"
        },
        {
         "t": "hasn't",
         "why": "*hasn't* — для he, she, it. С I → *haven't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! ___ your sister got a camera too?",
       "opts": [
        {
         "t": "Has",
         "ok": true,
         "why": "Сестра одна — she → *Has* your sister got…?"
        },
        {
         "t": "Have",
         "why": "Сестра — she, а с she нужно *Has*."
        },
        {
         "t": "Is",
         "why": "«У неё есть?» — *Has* … got?, а не is."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, she ___. Her camera is blue.",
       "opts": [
        {
         "t": "has",
         "ok": true,
         "why": "Вопрос с has → ответ *Yes, she has.*"
        },
        {
         "t": "have",
         "why": "С she — *has*: Yes, she has."
        },
        {
         "t": "is",
         "why": "Отвечаем тем же словом, что в вопросе: *Yes, she has.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! My brother and I ___ a camera.",
       "opts": [
        {
         "t": "haven't got",
         "ok": true,
         "why": "Брат и я — это мы, we → *haven't got*."
        },
        {
         "t": "hasn't got",
         "why": "My brother and I — это we, а не he → *haven't got*."
        },
        {
         "t": "don't have got",
         "why": "Отрицание с have got — без don't: *haven't got*."
        }
       ]
      }
     ],
     "why": "Вопрос: Have / Has … got? Ответ: Yes, I have / No, I haven't. С he, she, it — has / hasn't.",
     "retry": {
      "names": [
       "Ann",
       "Jack"
      ],
      "scene": "Энн и Джек разговаривают о питомцах.",
      "lines": [
       {
        "who": 0,
        "t": "___ you got a pet, Jack?",
        "opts": [
         {
          "t": "Have",
          "ok": true,
          "why": "Спрашиваем *you* → *Have* you got…?"
         },
         {
          "t": "Has",
          "why": "*Has* — для he, she, it. С you → *Have* you got…?"
         },
         {
          "t": "Do",
          "why": "С have got вопрос начинается с *Have*, а не с do."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___. I've got a parrot.",
        "opts": [
         {
          "t": "have",
          "ok": true,
          "why": "Вопрос с have → ответ *Yes, I have.*"
         },
         {
          "t": "do",
          "why": "На вопрос с have got отвечаем с have: *Yes, I have.*"
         },
         {
          "t": "am",
          "why": "Отвечаем тем же словом, что в вопросе: *Yes, I have.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "___ it got a name?",
        "opts": [
         {
          "t": "Has",
          "ok": true,
          "why": "Попугай — it → *Has* it got…?"
         },
         {
          "t": "Have",
          "why": "it — это один, с it нужно *Has*."
         },
         {
          "t": "Is",
          "why": "«У него есть?» — *Has* … got?, а не is."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it ___. Its name is Rocky.",
        "opts": [
         {
          "t": "has",
          "ok": true,
          "why": "Вопрос с has → ответ *Yes, it has.*"
         },
         {
          "t": "have",
          "why": "С it — *has*: Yes, it has."
         },
         {
          "t": "is",
          "why": "Отвечаем тем же словом, что в вопросе: *Yes, it has.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! My sister and I ___ a pet.",
        "opts": [
         {
          "t": "haven't got",
          "ok": true,
          "why": "Сестра и я — это мы, we → *haven't got*."
         },
         {
          "t": "hasn't got",
          "why": "My sister and I — это we, а не she → *haven't got*."
         },
         {
          "t": "don't have got",
          "why": "Отрицание с have got — без don't: *haven't got*."
         }
        ]
       }
      ],
      "why": "Вопрос: Have / Has … got? Ответ: Yes, I have / No, I haven't. С he, she, it — has / hasn't."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Чего у них нет?",
   "say": "Впиши отрицание с got — два слова (или три в полной форме).",
   "hint": "I, you, we, they → *haven't got*; he, she, it → *hasn't got*. got не забывай.",
   "items": [
    {
     "q": "My brother ___ a skateboard. He's got a bike.",
     "answers": [
      "hasn't got",
      "has not got"
     ],
     "why": "Брат один — he → *hasn't got*.",
     "wrong": [
      {
       "a": [
        "haven't got",
        "have not got"
       ],
       "why": "*haven't got* — для I, you, we, they. Брат — he → *hasn't got*."
      },
      {
       "a": [
        "doesn't have got",
        "don't have got"
       ],
       "why": "Отрицание с have got — без do / does: *hasn't got*."
      },
      {
       "a": [
        "hasn't"
       ],
       "why": "Не забудь *got*: *hasn't got*."
      },
      {
       "a": [
        "doesn't have",
        "does not have"
       ],
       "why": "Так тоже говорят, но здесь нужно отрицание с got: *hasn't got*."
      }
     ],
     "other": "Брат — he. Нужно *hasn't got*.",
     "retry": {
      "q": "Lucy ___ a camera. She's got a mobile phone.",
      "answers": [
       "hasn't got",
       "has not got"
      ],
      "why": "Люси одна — she → *hasn't got*.",
      "wrong": [
       {
        "a": [
         "haven't got",
         "have not got"
        ],
        "why": "*haven't got* — для I, you, we, they. Люси — she → *hasn't got*."
       },
       {
        "a": [
         "doesn't have got",
         "don't have got"
        ],
        "why": "Отрицание с have got — без do / does: *hasn't got*."
       },
       {
        "a": [
         "hasn't"
        ],
        "why": "Не забудь *got*: *hasn't got*."
       },
       {
        "a": [
         "doesn't have",
         "does not have"
        ],
        "why": "Так тоже говорят, но здесь нужно отрицание с got: *hasn't got*."
       }
      ],
      "other": "Люси — she. Нужно *hasn't got*."
     }
    },
    {
     "q": "We ___ a dog, but we've got two cats.",
     "answers": [
      "haven't got",
      "have not got"
     ],
     "why": "*We* → *haven't got*.",
     "wrong": [
      {
       "a": [
        "hasn't got",
        "has not got"
       ],
       "why": "*hasn't got* — для he, she, it. С we → *haven't got*."
      },
      {
       "a": [
        "don't have got",
        "doesn't have got"
       ],
       "why": "Отрицание с have got — без don't: *haven't got*."
      },
      {
       "a": [
        "haven't"
       ],
       "why": "Не забудь *got*: *haven't got*."
      },
      {
       "a": [
        "don't have",
        "do not have"
       ],
       "why": "Так тоже говорят, но здесь нужно отрицание с got: *haven't got*."
      }
     ],
     "other": "We — мы. Нужно *haven't got*.",
     "retry": {
      "q": "My friends ___ a cat, but they've got a hamster.",
      "answers": [
       "haven't got",
       "have not got"
      ],
      "why": "Друзья — they → *haven't got*.",
      "wrong": [
       {
        "a": [
         "hasn't got",
         "has not got"
        ],
        "why": "*hasn't got* — для he, she, it. Друзья — they → *haven't got*."
       },
       {
        "a": [
         "don't have got",
         "doesn't have got"
        ],
        "why": "Отрицание с have got — без don't: *haven't got*."
       },
       {
        "a": [
         "haven't"
        ],
        "why": "Не забудь *got*: *haven't got*."
       },
       {
        "a": [
         "don't have",
         "do not have"
        ],
        "why": "Так тоже говорят, но здесь нужно отрицание с got: *haven't got*."
       }
      ],
      "other": "Друзья — they. Нужно *haven't got*."
     }
    },
    {
     "q": "Sorry, I ___ a watch. Ask Tom!",
     "answers": [
      "haven't got",
      "have not got"
     ],
     "why": "*I* → *haven't got*.",
     "wrong": [
      {
       "a": [
        "hasn't got",
        "has not got"
       ],
       "why": "*hasn't got* — для he, she, it. С I → *haven't got*."
      },
      {
       "a": [
        "don't have got"
       ],
       "why": "Отрицание с have got — без don't: *haven't got*."
      },
      {
       "a": [
        "haven't"
       ],
       "why": "Не забудь *got*: *haven't got*."
      },
      {
       "a": [
        "don't have",
        "do not have"
       ],
       "why": "Так тоже говорят, но здесь нужно отрицание с got: *haven't got*."
      }
     ],
     "other": "I — я. Нужно *haven't got*.",
     "retry": {
      "q": "Sorry, I ___ a pencil. Ask Kate!",
      "answers": [
       "haven't got",
       "have not got"
      ],
      "why": "*I* → *haven't got*.",
      "wrong": [
       {
        "a": [
         "hasn't got",
         "has not got"
        ],
        "why": "*hasn't got* — для he, she, it. С I → *haven't got*."
       },
       {
        "a": [
         "don't have got"
        ],
        "why": "Отрицание с have got — без don't: *haven't got*."
       },
       {
        "a": [
         "haven't"
        ],
        "why": "Не забудь *got*: *haven't got*."
       },
       {
        "a": [
         "don't have",
         "do not have"
        ],
        "why": "Так тоже говорят, но здесь нужно отрицание с got: *haven't got*."
       }
      ],
      "other": "I — я. Нужно *haven't got*."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — краткий ответ",
   "hint": "Посмотри, о ком вопрос, и замени его словом he, she, it, I, we или they. С he, she, it — *has / hasn't*, с остальными — *have / haven't*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Have you got a bike, Tom?",
       "r": "Yes, I have.",
       "why": "Спрашивают Тома (you) — он отвечает о себе: *I have*."
      },
      {
       "l": "Has Ann got a cat?",
       "r": "No, she hasn't.",
       "why": "Энн — she; вопрос с has → *she hasn't*."
      },
      {
       "l": "Have your parents got a car?",
       "r": "Yes, they have.",
       "why": "Родители — they → *they have*."
      },
      {
       "l": "Has your dog got a ball?",
       "r": "No, it hasn't.",
       "why": "Собака — it → *it hasn't*."
      },
      {
       "l": "Has Mr Brown got a computer?",
       "r": "Yes, he has.",
       "why": "Мистер Браун — he → *he has*."
      },
      {
       "l": "Have you and your sister got a camera?",
       "r": "No, we haven't.",
       "why": "Ты и сестра → отвечаем «мы»: *we haven't*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Have you got a guitar, Lucy?",
        "r": "No, I haven't.",
        "why": "Спрашивают Люси (you) — она отвечает о себе: *I haven't*."
       },
       {
        "l": "Has Jack got a skateboard?",
        "r": "Yes, he has.",
        "why": "Джек — he → *he has*."
       },
       {
        "l": "Have the twins got bikes?",
        "r": "No, they haven't.",
        "why": "Близнецы — they → *they haven't*."
       },
       {
        "l": "Has your house got a garden?",
        "r": "Yes, it has.",
        "why": "Дом — it → *it has*."
       },
       {
        "l": "Has your grandma got a mobile phone?",
        "r": "No, she hasn't.",
        "why": "Бабушка — she → *she hasn't*."
       },
       {
        "l": "Have you and Tom got a dog?",
        "r": "Yes, we have.",
        "why": "Ты и Том → отвечаем «мы»: *we have*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в рассказе",
   "hint": "Проверь каждое have и has: кто стоит перед ним — he, she, it или I, you, we, they?",
   "items": [
    {
     "task": "В рассказе Кейт три ошибки. Нажми на неверные слова.",
     "text": "My sister have got a guitar. I has got a camera. Our dog has got a long tail. My parents has got a big car.",
     "ok": [
      2,
      7,
      20
     ],
     "notes": {
      "2": "Сестра — she → *has got*.",
      "7": "*I* → *have got*.",
      "13": "Здесь верно: собака одна — it → *has got*.",
      "20": "Родители — they → *have got*.",
      "3": "*got* на месте. Ошибка — в слове перед ним."
     },
     "why": "sister → has got; I → have got; dog → has got (верно); parents → have got.",
     "retry": {
      "task": "В рассказе Сэма три ошибки. Нажми на неверные слова.",
      "text": "My brother have got a skateboard. We has got a big garden. Our cat has got green eyes. Tom and Ann has got bikes.",
      "ok": [
       2,
       7,
       21
      ],
      "notes": {
       "2": "Брат — he → *has got*.",
       "7": "*We* → *have got*.",
       "14": "Здесь верно: кошка одна — it → *has got*.",
       "21": "Том и Энн — they → *have got*.",
       "3": "*got* на месте. Ошибка — в слове перед ним."
      },
      "why": "brother → has got; we → have got; cat → has got (верно); Tom and Ann → have got."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вопрос или отрицание",
   "say": "Перепиши предложение целиком по заданию.",
   "hint": "Вопрос: *Have / Has* + кто + *got* …? Отрицание: *haven't got / hasn't got*. do и does здесь не нужны.",
   "items": [
    {
     "src": "Sam has got a new bike.",
     "task": "Задай вопрос с got",
     "answers": [
      "Has Sam got a new bike?"
     ],
     "why": "Сэм — he → *Has* Sam *got* …?",
     "wrong": [
      {
       "a": [
        "Have Sam got a new bike?"
       ],
       "why": "Сэм один — he → *Has*, а не Have."
      },
      {
       "a": [
        "Does Sam have got a new bike?",
        "Does Sam has got a new bike?"
       ],
       "why": "С have got does не нужен: *Has Sam got …?*"
      },
      {
       "a": [
        "Has got Sam a new bike?"
       ],
       "why": "*got* стоит после Сэма: *Has Sam got …?*"
      },
      {
       "a": [
        "Sam has got a new bike?"
       ],
       "why": "В вопросе *Has* встаёт в начало: *Has Sam got …?*"
      },
      {
       "a": [
        "Does Sam have a new bike?"
       ],
       "why": "Так тоже спрашивают, но в задании нужен вопрос с *got*: *Has Sam got …?*"
      }
     ],
     "other": "*Has* или *Have* — в начало, потом тот, у кого есть, потом *got*: Has Sam got …?",
     "retry": {
      "src": "Your sister has got a guitar.",
      "task": "Задай вопрос с got",
      "answers": [
       "Has your sister got a guitar?"
      ],
      "why": "Сестра — she → *Has* your sister *got* …?",
      "wrong": [
       {
        "a": [
         "Have your sister got a guitar?"
        ],
        "why": "Сестра одна — she → *Has*, а не Have."
       },
       {
        "a": [
         "Does your sister have got a guitar?",
         "Does your sister has got a guitar?"
        ],
        "why": "С have got does не нужен: *Has your sister got …?*"
       },
       {
        "a": [
         "Has got your sister a guitar?"
        ],
        "why": "*got* стоит после your sister: *Has your sister got …?*"
       },
       {
        "a": [
         "Your sister has got a guitar?"
        ],
        "why": "В вопросе *Has* встаёт в начало: *Has your sister got …?*"
       },
       {
        "a": [
         "Does your sister have a guitar?"
        ],
        "why": "Так тоже спрашивают, но в задании нужен вопрос с *got*: *Has your sister got …?*"
       }
      ],
      "other": "*Has* или *Have* — в начало, потом тот, у кого есть, потом *got*: Has Sam got …?"
     }
    },
    {
     "src": "They've got a big garden.",
     "task": "Сделай отрицание с got",
     "answers": [
      "They haven't got a big garden.",
      "They have not got a big garden."
     ],
     "why": "*They* → *haven't got*.",
     "wrong": [
      {
       "a": [
        "They hasn't got a big garden."
       ],
       "why": "*hasn't* — для he, she, it. С they → *haven't got*."
      },
      {
       "a": [
        "They don't have got a big garden."
       ],
       "why": "Отрицание к предложению с *have got* строим тоже с got: *They haven't got …* (don't have got — так нельзя)."
      },
      {
       "a": [
        "They don't have a big garden."
       ],
       "why": "Так тоже говорят, но в задании нужно отрицание с *got*: *They haven't got …*"
      },
      {
       "a": [
        "They haven't a big garden."
       ],
       "why": "Не забудь *got*: *They haven't got …*"
      }
     ],
     "other": "Отрицание: They *haven't got* a big garden.",
     "retry": {
      "src": "We've got a new computer.",
      "task": "Сделай отрицание с got",
      "answers": [
       "We haven't got a new computer.",
       "We have not got a new computer."
      ],
      "why": "*We* → *haven't got*.",
      "wrong": [
       {
        "a": [
         "We hasn't got a new computer."
        ],
        "why": "*hasn't* — для he, she, it. С we → *haven't got*."
       },
       {
        "a": [
         "We don't have got a new computer."
        ],
        "why": "Отрицание к предложению с *have got* строим тоже с got: *We haven't got …* (don't have got — так нельзя)."
       },
       {
        "a": [
         "We don't have a new computer."
        ],
        "why": "Так тоже говорят, но в задании нужно отрицание с *got*: *We haven't got …*"
       },
       {
        "a": [
         "We haven't a new computer."
        ],
        "why": "Не забудь *got*: *We haven't got …*"
       }
      ],
      "other": "Отрицание: We *haven't got* a new computer."
     }
    },
    {
     "src": "My dad has got a camera.",
     "task": "Сделай отрицание с got",
     "answers": [
      "My dad hasn't got a camera.",
      "My dad has not got a camera."
     ],
     "why": "Папа — he → *hasn't got*.",
     "wrong": [
      {
       "a": [
        "My dad haven't got a camera."
       ],
       "why": "Папа — he, а с he нужно *hasn't got*."
      },
      {
       "a": [
        "My dad doesn't have got a camera."
       ],
       "why": "Отрицание к предложению с *has got* строим тоже с got: *My dad hasn't got …* (doesn't have got — так нельзя)."
      },
      {
       "a": [
        "My dad doesn't have a camera."
       ],
       "why": "Так тоже говорят, но в задании нужно отрицание с *got*: *My dad hasn't got …*"
      },
      {
       "a": [
        "My dad hasn't a camera."
       ],
       "why": "Не забудь *got*: *My dad hasn't got …*"
      }
     ],
     "other": "Отрицание: My dad *hasn't got* a camera.",
     "retry": {
      "src": "Lucy has got a skateboard.",
      "task": "Сделай отрицание с got",
      "answers": [
       "Lucy hasn't got a skateboard.",
       "Lucy has not got a skateboard."
      ],
      "why": "Люси — she → *hasn't got*.",
      "wrong": [
       {
        "a": [
         "Lucy haven't got a skateboard."
        ],
        "why": "Люси — she, а с she нужно *hasn't got*."
       },
       {
        "a": [
         "Lucy doesn't have got a skateboard."
        ],
        "why": "Отрицание к предложению с *has got* строим тоже с got: *Lucy hasn't got …* (doesn't have got — так нельзя)."
       },
       {
        "a": [
         "Lucy doesn't have a skateboard."
        ],
        "why": "Так тоже говорят, но в задании нужно отрицание с *got*: *Lucy hasn't got …*"
       },
       {
        "a": [
         "Lucy hasn't a skateboard."
        ],
        "why": "Не забудь *got*: *Lucy hasn't got …*"
       }
      ],
      "other": "Отрицание: Lucy *hasn't got* a skateboard."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: *Have / Has* + кто + *got* + что. Отрицание: кто + *haven't / hasn't got* + что.",
   "items": [
    {
     "ru": "У твоего брата есть мобильный телефон?",
     "words": [
      "has",
      "your",
      "brother",
      "got",
      "a",
      "mobile",
      "phone"
     ],
     "extra": [
      "have"
     ],
     "answer": "Has your brother got a mobile phone?",
     "why": "Брат — he → *Has* your brother *got* …?",
     "wrong": [
      {
       "a": "your brother has got a mobile phone",
       "why": "Это утверждение. В вопросе *Has* встаёт в начало: *Has your brother got …?*"
      },
      {
       "a": "has got your brother a mobile phone",
       "why": "*got* идёт после того, у кого есть: *Has your brother got …?*"
      }
     ],
     "extraWhy": {
      "have": "Брат один — he → *has*, а не have."
     },
     "retry": {
      "ru": "У твоих друзей есть скейтборды?",
      "words": [
       "have",
       "your",
       "friends",
       "got",
       "skateboards"
      ],
      "extra": [
       "has"
      ],
      "answer": "Have your friends got skateboards?",
      "why": "Друзья — they → *Have* your friends *got* …?",
      "wrong": [
       {
        "a": "your friends have got skateboards",
        "why": "Это утверждение. В вопросе *Have* встаёт в начало: *Have your friends got …?*"
       },
       {
        "a": "have got your friends skateboards",
        "why": "*got* идёт после того, у кого есть: *Have your friends got …?*"
       }
      ],
      "extraWhy": {
       "has": "Друзей много — they → *have*, а не has."
      }
     }
    },
    {
     "ru": "У моей сестры нет велосипеда.",
     "words": [
      "my",
      "sister",
      "hasn't",
      "got",
      "a",
      "bike"
     ],
     "extra": [
      "doesn't"
     ],
     "answer": "My sister hasn't got a bike.",
     "why": "Сестра — she → *hasn't got*.",
     "wrong": [
      {
       "a": "my sister got hasn't a bike",
       "why": "*got* стоит после hasn't: *hasn't got*."
      },
      {
       "a": "hasn't my sister got a bike",
       "why": "Это вопрос, а нужно отрицание: *My sister hasn't got a bike.*"
      }
     ],
     "extraWhy": {
      "doesn't": "С have got отрицание без doesn't: *hasn't got*."
     },
     "retry": {
      "ru": "У нас нет компьютера дома.",
      "words": [
       "we",
       "haven't",
       "got",
       "a",
       "computer",
       "at",
       "home"
      ],
      "extra": [
       "don't"
      ],
      "answer": "We haven't got a computer at home.",
      "alt": [
       "At home we haven't got a computer."
      ],
      "why": "*We* → *haven't got*.",
      "wrong": [
       {
        "a": "we got haven't a computer at home",
        "why": "*got* стоит после haven't: *haven't got*."
       },
       {
        "a": "haven't we got a computer at home",
        "why": "Это вопрос, а нужно отрицание: *We haven't got a computer at home.*"
       }
      ],
      "extraWhy": {
       "don't": "С have got отрицание без don't: *haven't got*."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Краткий ответ правильный?",
   "hint": "В кратком ответе — то же слово, что в начале вопроса (have или has), и без got.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Have you got a pet? — Yes, I have.",
       "ok": true,
       "why": "Здесь всё верно: вопрос с have → *Yes, I have.*",
       "brief": "have → I have."
      },
      {
       "s": "Has Tom got a bike? — Yes, he have.",
       "ok": false,
       "why": "Том — he, а с he нужно has: *Yes, he has.*",
       "brief": "с he — has."
      },
      {
       "s": "Have your friends got a computer? — No, they haven't.",
       "ok": true,
       "why": "Здесь всё верно: друзья — they → *No, they haven't.*",
       "brief": "they → haven't."
      },
      {
       "s": "Has your sister got a guitar? — Yes, she has got.",
       "ok": false,
       "why": "В кратком ответе got не повторяем: *Yes, she has.*",
       "brief": "без got."
      },
      {
       "s": "Have you got a camera? — No, I don't.",
       "ok": false,
       "why": "На вопрос с have got отвечаем с have: *No, I haven't.*",
       "brief": "have → haven't, не don't."
      }
     ],
     "why": "Краткий ответ повторяет have / has из вопроса, без got: Yes, I have. / No, she hasn't.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Has your cat got a ball? — No, it hasn't.",
        "ok": true,
        "why": "Здесь всё верно: кошка — it → *No, it hasn't.*",
        "brief": "it → hasn't."
       },
       {
        "s": "Have your parents got a car? — Yes, they has.",
        "ok": false,
        "why": "Родители — they, а с they нужно have: *Yes, they have.*",
        "brief": "с they — have."
       },
       {
        "s": "Has Kate got a watch? — Yes, she has.",
        "ok": true,
        "why": "Здесь всё верно: Кейт — she → *Yes, she has.*",
        "brief": "she → has."
       },
       {
        "s": "Have you got a skateboard? — Yes, I have got.",
        "ok": false,
        "why": "В кратком ответе got не повторяем: *Yes, I have.*",
        "brief": "без got."
       },
       {
        "s": "Has Jack got a guitar? — No, he doesn't.",
        "ok": false,
        "why": "На вопрос с has got отвечаем с has: *No, he hasn't.*",
        "brief": "has → hasn't, не doesn't."
       }
      ],
      "why": "Краткий ответ повторяет have / has из вопроса, без got: Yes, I have. / No, she hasn't."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь, кто в предложении: he, she, it → *has / hasn't*; I, you, we, they → *have / haven't*. В вопросе *Have / Has* — в начале.",
   "items": [
    {
     "s": "My best friend have got a big dog.",
     "bad": 3,
     "fix": [
      "has"
     ],
     "why": "Друг — один человек, he или she → *has got*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "«У него есть» — *has got*, а не is got."
      }
     ],
     "pick": {
      "4": "*got* на месте. Ошибка — в слове перед ним.",
      "7": "*a big dog* — верно. Ищи ошибку в have / has."
     },
     "retry": {
      "s": "Our teacher have got a red car.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "Учитель — один человек, he или she → *has got*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "«У него есть» — *has got*, а не is got."
       }
      ],
      "pick": {
       "3": "*got* на месте. Ошибка — в слове перед ним.",
       "6": "*a red car* — верно. Ищи ошибку в have / has."
      }
     }
    },
    {
     "s": "We hasn't got a garden.",
     "bad": 1,
     "fix": [
      "haven't"
     ],
     "why": "*We* → *haven't got*.",
     "wrong": [
      {
       "a": [
        "don't",
        "doesn't"
       ],
       "why": "С have got отрицание без do: *haven't got*."
      }
     ],
     "pick": {
      "2": "*got* на месте. Ошибка — в слове перед ним."
     },
     "retry": {
      "s": "My parents hasn't got a camera.",
      "bad": 2,
      "fix": [
       "haven't"
      ],
      "why": "Родители — they → *haven't got*.",
      "wrong": [
       {
        "a": [
         "don't",
         "doesn't"
        ],
        "why": "С have got отрицание без do: *haven't got*."
       }
      ],
      "pick": {
       "3": "*got* на месте. Ошибка — в слове перед ним.",
       "1": "*parents* — верно. Ищи ошибку в слове после него."
      }
     }
    },
    {
     "s": "Have your sister got a mobile phone?",
     "bad": 0,
     "fix": [
      "Has"
     ],
     "why": "Сестра — she → *Has* your sister got …?",
     "wrong": [
      {
       "a": [
        "Does",
        "Is"
       ],
       "why": "Вопрос с have got начинается с *Has* (для she), а не с does или is."
      }
     ],
     "pick": {
      "3": "*got* на месте — после your sister.",
      "2": "*sister* — верно. Посмотри на первое слово."
     },
     "retry": {
      "s": "Have Jack got a skateboard?",
      "bad": 0,
      "fix": [
       "Has"
      ],
      "why": "Джек — he → *Has* Jack got …?",
      "wrong": [
       {
        "a": [
         "Does",
         "Is"
        ],
        "why": "Вопрос с have got начинается с *Has* (для he), а не с does или is."
       }
      ],
      "pick": {
       "2": "*got* на месте — после Jack.",
       "1": "*Jack* — верно. Посмотри на первое слово."
      }
     }
    }
   ]
  }
 ]
};
