/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-have-got",
 "grade": 6,
 "group": "10+",
 "module": "Module 1 · Who's who?",
 "topic": "have got",
 "title": "have got: I've got, she hasn't got, Have you got…?",
 "memo": {
  "rule": "*have got* — «у меня есть». С he, she, it вместо have ставим *has*. В разговоре почти всегда говорят коротко: {o:I've got}, {b:she's got}.",
  "table": {
   "head": [
    "",
    "{b:he / she / it}",
    "{o:I / you / we / they}"
   ],
   "rows": [
    [
     "{g:Есть}",
     "She{b:'s got} a bike.\n= She {b:has got}\nУ неё есть велосипед.",
     "I{o:'ve got} a bike.\n= I {o:have got}\nУ меня есть велосипед."
    ],
    [
     "{r:Нет}",
     "He {b:hasn't got} a dog.\n= has not got\nУ него нет собаки.",
     "We {o:haven't got} a dog.\n= have not got\nУ нас нет собаки."
    ],
    [
     "Вопрос",
     "{b:Has} she {b:got} a cat?\nУ неё есть кошка?",
     "{o:Have} you {o:got} a cat?\nУ тебя есть кошка?"
    ],
    [
     "Краткий ответ",
     "Yes, she {b:has}.\nNo, she {b:hasn't}.\nДа. / Нет.",
     "Yes, I {o:have}.\nNo, I {o:haven't}.\nДа. / Нет."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "She have got a cat.",
    "good": "She has got a cat.",
    "why": "he / she / it — *has* got."
   },
   {
    "bad": "Do you have got a bike?",
    "good": "Have you got a bike?",
    "why": "do не нужно: *Have* — в начало."
   },
   {
    "bad": "Yes, I have got.",
    "good": "Yes, I have.",
    "why": "В кратком ответе got не повторяем."
   }
  ],
  "remember": "{b:'s got} = has got, а не is! В вопросе {o:Have} / {b:Has} идёт *в начало*, а got остаётся после того, у кого есть.",
  "note": "По-русски have got часто переводится без глагола: I've got two cousins — «У меня два двоюродных брата».",
  "examples": [
   {
    "en": "I've got a brother, but I haven't got a sister.",
    "ru": "У меня есть брат, но нет сестры."
   },
   {
    "en": "My cousin Kate has got a new phone.",
    "ru": "У моей двоюродной сестры Кейт новый телефон."
   },
   {
    "en": "Have you got a pet? — Yes, I have. A parrot!",
    "ru": "У тебя есть домашний питомец? — Да. Попугай!"
   },
   {
    "en": "Has your dad got a car? — No, he hasn't.",
    "ru": "У твоего папы есть машина? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "have got или has got?",
   "hint": "I, you, we, they и несколько людей — *have got* ('ve got). he, she, it и один человек или животное — *has got* ('s got).",
   "items": [
    {
     "q": "My cousin Lucy ___ a pet rabbit.",
     "opts": [
      {
       "t": "has got",
       "why": "Lucy — она, одна. С he / she / it — *has got*.",
       "ok": true
      },
      {
       "t": "have got",
       "why": "*have got* — для I, you, we, they. Lucy — она: *has got*."
      },
      {
       "t": "is got",
       "why": "«У кого-то есть» — это has got, а не is: *has got*."
      }
     ],
     "retry": {
      "q": "Our teacher ___ a big black dog.",
      "opts": [
       {
        "t": "has got",
        "why": "Учитель — он или она, один. С he / she — *has got*.",
        "ok": true
       },
       {
        "t": "have got",
        "why": "*have got* — для I, you, we, they. Учитель один: *has got*."
       },
       {
        "t": "is got",
        "why": "«У кого-то есть» — это has got, а не is: *has got*."
       }
      ]
     }
    },
    {
     "q": "My parents ___ a small flat in the city centre.",
     "opts": [
      {
       "t": "have got",
       "why": "Родители — они. С they — *have got*.",
       "ok": true
      },
      {
       "t": "has got",
       "why": "*has got* — для he, she, it. Родители — они: *have got*."
      },
      {
       "t": "are got",
       "why": "are здесь не подходит: «у них есть» — *have got*."
      }
     ],
     "retry": {
      "q": "Tom and his brother ___ new bikes.",
      "opts": [
       {
        "t": "have got",
        "why": "Том и брат — они. С they — *have got*.",
        "ok": true
       },
       {
        "t": "has got",
        "why": "*has got* — для he, she, it. Их двое — *have got*."
       },
       {
        "t": "are got",
        "why": "are здесь не подходит: «у них есть» — *have got*."
       }
      ]
     }
    },
    {
     "q": "I ___ two cousins in Canada.",
     "opts": [
      {
       "t": "'ve got",
       "why": "I've got = I have got: «у меня есть».",
       "ok": true
      },
      {
       "t": "'s got",
       "why": "'s got = has got — это для he, she, it. После I — *'ve got*."
      },
      {
       "t": "'m got",
       "why": "'m = am. «У меня есть» — *I've got*."
      }
     ],
     "retry": {
      "q": "We ___ a new neighbour.",
      "opts": [
       {
        "t": "'ve got",
        "why": "We've got = We have got: «у нас есть».",
        "ok": true
       },
       {
        "t": "'s got",
        "why": "'s got = has got — это для he, she, it. После we — *'ve got*."
       },
       {
        "t": "'re got",
        "why": "'re = are. «У нас есть» — *We've got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто с have, а кто с has?",
   "say": "Разложи по столбикам: с чем ставим have got, а с чем has got?",
   "hint": "I, you, we, they и несколько людей — *have got* ('ve got). he, she, it и один человек или животное — *has got* ('s got).",
   "items": [
    {
     "cols": [
      "have got",
      "has got"
     ],
     "why": "I, you, we, they и несколько человек — have got. Один человек или животное — has got.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "*I have got* — с I всегда have."
      },
      {
       "t": "my grandma",
       "c": 1,
       "why": "Бабушка — она: *has got*."
      },
      {
       "t": "the twins",
       "c": 0,
       "why": "Близнецы — они: *have got*."
      },
      {
       "t": "our cat",
       "c": 1,
       "why": "Кошка — it: *has got*."
      },
      {
       "t": "you",
       "c": 0,
       "why": "*you have got* — с you всегда have."
      },
      {
       "t": "he",
       "c": 1,
       "why": "*he has got*."
      },
      {
       "t": "we",
       "c": 0,
       "why": "*we have got*."
      },
      {
       "t": "Derek",
       "c": 1,
       "why": "Дерек — он: *has got*."
      }
     ],
     "retry": {
      "cols": [
       "have got",
       "has got"
      ],
      "why": "I, you, we, they и несколько человек — have got. Один человек или животное — has got.",
      "cards": [
       {
        "t": "they",
        "c": 0,
        "why": "*they have got*."
       },
       {
        "t": "my uncle",
        "c": 1,
        "why": "Дядя — он: *has got*."
       },
       {
        "t": "Ann and I",
        "c": 0,
        "why": "Энн и я — мы: *have got*."
       },
       {
        "t": "the dog",
        "c": 1,
        "why": "Собака — it: *has got*."
       },
       {
        "t": "she",
        "c": 1,
        "why": "*she has got*."
       },
       {
        "t": "my parents",
        "c": 0,
        "why": "Родители — они: *have got*."
       },
       {
        "t": "it",
        "c": 1,
        "why": "*it has got*."
       },
       {
        "t": "you and Tom",
        "c": 0,
        "why": "Ты и Том — вы: *have got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенький в классе",
   "say": "Выбери правильный вариант.",
   "hint": "В вопросе Have / Has — в начало. В кратком ответе got не повторяем: Yes, I have. / No, she hasn't.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Марк — новенький в классе. Люси расспрашивает его о семье.",
     "lines": [
      {
       "who": 0,
       "t": "___ you got any brothers or sisters?",
       "opts": [
        {
         "t": "Have",
         "why": "С you — *Have*, и он стоит в начале вопроса.",
         "ok": true
        },
        {
         "t": "Has",
         "why": "*Has* — для he, she, it. С you — *Have*."
        },
        {
         "t": "Do",
         "why": "С have got do не нужно: *Have you got…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. I've got a sister, Emma.",
       "opts": [
        {
         "t": "have",
         "why": "Краткий ответ: *Yes, I have.* got не повторяем.",
         "ok": true
        },
        {
         "t": "have got",
         "why": "В кратком ответе got не нужен: *Yes, I have.*"
        },
        {
         "t": "has",
         "why": "*has* — для he, she, it. С I — *have*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ she got a pet?",
       "opts": [
        {
         "t": "Has",
         "why": "Emma — она: *Has she got…?*",
         "ok": true
        },
        {
         "t": "Have",
         "why": "*Have* — для I, you, we, they. С she — *Has*."
        },
        {
         "t": "Is",
         "why": "В вопросе про «есть» — *Has*, а не Is."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, she ___. But I've got a parrot!",
       "opts": [
        {
         "t": "hasn't",
         "why": "Краткий ответ про she: *No, she hasn't.*",
         "ok": true
        },
        {
         "t": "haven't",
         "why": "*haven't* — для I, you, we, they. С she — *hasn't*."
        },
        {
         "t": "isn't",
         "why": "Вопрос был с Has, значит и ответ с has: *No, she hasn't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "A parrot? Cool! What colour is it?"
      },
      {
       "who": 1,
       "t": "It's green and it ___ a red tail.",
       "opts": [
        {
         "t": "'s got",
         "why": "it's got = it has got: «у него красный хвост».",
         "ok": true
        },
        {
         "t": "is",
         "why": "«It is a red tail» значило бы «он и есть хвост». Нужно *'s got*."
        },
        {
         "t": "'ve got",
         "why": "*'ve got* — для I, you, we, they. С it — *'s got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky you! I ___ a pet. Our flat is too small.",
       "opts": [
        {
         "t": "haven't got",
         "why": "С I — *haven't got*: «у меня нет».",
         "ok": true
        },
        {
         "t": "hasn't got",
         "why": "*hasn't got* — для he, she, it. С I — *haven't got*."
        },
        {
         "t": "am not got",
         "why": "am здесь не подходит: «у меня нет» — *I haven't got*."
        }
       ]
      }
     ],
     "why": "Вопрос: Have / Has + кто + got. Краткий ответ: Yes, I have. / No, she hasn't. Отрицание: haven't got / hasn't got.",
     "retry": {
      "names": [
       "Anna",
       "Ben"
      ],
      "scene": "Анна и Бен заполняют анкету для школьного журнала и задают друг другу вопросы.",
      "lines": [
       {
        "who": 0,
        "t": "Question one. ___ you got a mobile phone?",
        "opts": [
         {
          "t": "Have",
          "why": "С you — *Have*, в начале вопроса.",
          "ok": true
         },
         {
          "t": "Has",
          "why": "*Has* — для he, she, it. С you — *Have*."
         },
         {
          "t": "Are",
          "why": "В вопросе про «есть» — *Have*, а не Are."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I ___. My mum says I'm too young!",
        "opts": [
         {
          "t": "haven't",
          "why": "Краткий ответ: *No, I haven't.*",
          "ok": true
         },
         {
          "t": "haven't got",
          "why": "В кратком ответе got не нужен: *No, I haven't.*"
         },
         {
          "t": "hasn't",
          "why": "*hasn't* — для he, she, it. С I — *haven't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Question two. ___ your family got a car?",
        "opts": [
         {
          "t": "Has",
          "why": "family — одна семья, это it: *Has your family got…?*",
          "ok": true
         },
         {
          "t": "Have",
          "why": "*Have* — для I, you, we, they. family — it: *Has*."
         },
         {
          "t": "Does",
          "why": "С have got does не нужно: *Has your family got…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, it ___. A big blue one.",
        "opts": [
         {
          "t": "has",
          "why": "Краткий ответ про it: *Yes, it has.*",
          "ok": true
         },
         {
          "t": "is",
          "why": "Вопрос был с Has — и ответ с has: *Yes, it has.*"
         },
         {
          "t": "have",
          "why": "*have* — для I, you, we, they. С it — *has*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And question three: pets?"
       },
       {
        "who": 1,
        "t": "We ___ two cats, Tiger and Smudge.",
        "opts": [
         {
          "t": "'ve got",
          "why": "We've got = We have got.",
          "ok": true
         },
         {
          "t": "'s got",
          "why": "*'s got* — для he, she, it. С we — *'ve got*."
         },
         {
          "t": "'re got",
          "why": "'re = are. «У нас есть» — *We've got*."
         }
        ]
       }
      ],
      "why": "Вопрос: Have / Has + кто + got. Краткий ответ без got: No, I haven't. / Yes, it has."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Чего у них нет?",
   "say": "Впиши haven't got или hasn't got.",
   "hint": "he, she, it — *hasn't got*; I, you, we, they — *haven't got*. Полная форма (has not got) тоже подойдёт.",
   "items": [
    {
     "q": "My grandparents ___ a computer, but they've got a TV.",
     "answers": [
      "haven't got",
      "have not got"
     ],
     "why": "Дедушка и бабушка — they: *haven't got*.",
     "wrong": [
      {
       "a": [
        "hasn't got",
        "has not got"
       ],
       "why": "*hasn't got* — для he, she, it. С they — *haven't got*."
      },
      {
       "a": [
        "haven't",
        "have not"
       ],
       "why": "Не забудь got: *haven't got*."
      }
     ],
     "other": "Они — they. Какое отрицание у they?",
     "retry": {
      "q": "My cousins ___ a dog, but they've got two cats.",
      "answers": [
       "haven't got",
       "have not got"
      ],
      "why": "Двоюродные братья — they: *haven't got*.",
      "wrong": [
       {
        "a": [
         "hasn't got",
         "has not got"
        ],
        "why": "*hasn't got* — для he, she, it. С they — *haven't got*."
       },
       {
        "a": [
         "haven't",
         "have not"
        ],
        "why": "Не забудь got: *haven't got*."
       }
      ],
      "other": "Они — they. Какое отрицание у they?"
     }
    },
    {
     "q": "Kate ___ a brother. She's got two sisters.",
     "answers": [
      "hasn't got",
      "has not got"
     ],
     "why": "Kate — she: *hasn't got*.",
     "wrong": [
      {
       "a": [
        "haven't got",
        "have not got"
       ],
       "why": "*haven't got* — для I, you, we, they. С she — *hasn't got*."
      },
      {
       "a": [
        "isn't got",
        "isn't"
       ],
       "why": "«У неё нет» — *hasn't got*, а не isn't."
      }
     ],
     "other": "Kate — она. Какое отрицание у she?",
     "retry": {
      "q": "Mark ___ a bike. He's got a skateboard.",
      "answers": [
       "hasn't got",
       "has not got"
      ],
      "why": "Mark — he: *hasn't got*.",
      "wrong": [
       {
        "a": [
         "haven't got",
         "have not got"
        ],
        "why": "*haven't got* — для I, you, we, they. С he — *hasn't got*."
       },
       {
        "a": [
         "isn't got",
         "isn't"
        ],
        "why": "«У него нет» — *hasn't got*, а не isn't."
       }
      ],
      "other": "Mark — он. Какое отрицание у he?"
     }
    },
    {
     "q": "I ___ a mobile phone. Can I use yours?",
     "answers": [
      "haven't got",
      "have not got"
     ],
     "why": "С I — *haven't got*.",
     "wrong": [
      {
       "a": [
        "hasn't got",
        "has not got"
       ],
       "why": "*hasn't got* — для he, she, it. С I — *haven't got*."
      },
      {
       "a": [
        "am not got",
        "'m not got"
       ],
       "why": "«У меня нет» — *haven't got*, а не am not."
      }
     ],
     "other": "С I всегда have: какое отрицание?",
     "retry": {
      "q": "We ___ a garden, but we've got a big balcony.",
      "answers": [
       "haven't got",
       "have not got"
      ],
      "why": "С we — *haven't got*.",
      "wrong": [
       {
        "a": [
         "hasn't got",
         "has not got"
        ],
        "why": "*hasn't got* — для he, she, it. С we — *haven't got*."
       },
       {
        "a": [
         "aren't got",
         "are not got"
        ],
        "why": "«У нас нет» — *haven't got*, а не aren't."
       }
      ],
      "other": "С we — have: какое отрицание?"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "В вопросе: Have / Has + кто + got + что? В отрицании: кто + haven't / hasn't got + что.",
   "items": [
    {
     "ru": "У твоей сестры есть собака?",
     "words": [
      "has",
      "your",
      "sister",
      "got",
      "a",
      "dog"
     ],
     "extra": [
      "does"
     ],
     "answer": "Has your sister got a dog?",
     "why": "*Has* — в начало, дальше кто (your sister), потом got и что.",
     "wrong": [
      {
       "a": "your sister has got a dog",
       "why": "Так получилось утверждение. В вопросе *Has* стоит в начале."
      },
      {
       "a": "has got your sister a dog",
       "why": "got стоит после того, у кого есть: Has your sister *got* a dog?"
      }
     ],
     "extraWhy": {
      "does": "С have got does не нужно: *Has your sister got…?*"
     },
     "other": "Начни с Has, потом — у кого есть.",
     "retry": {
      "ru": "У твоих родителей есть машина?",
      "words": [
       "have",
       "your",
       "parents",
       "got",
       "a",
       "car"
      ],
      "extra": [
       "do"
      ],
      "answer": "Have your parents got a car?",
      "why": "*Have* — в начало, дальше кто (your parents), потом got и что.",
      "wrong": [
       {
        "a": "your parents have got a car",
        "why": "Так получилось утверждение. В вопросе *Have* стоит в начале."
       },
       {
        "a": "have got your parents a car",
        "why": "got стоит после того, у кого есть: Have your parents *got* a car?"
       }
      ],
      "extraWhy": {
       "do": "С have got do не нужно: *Have your parents got…?*"
      },
      "other": "Начни с Have, потом — у кого есть."
     }
    },
    {
     "ru": "У моего дяди нет машины.",
     "words": [
      "my",
      "uncle",
      "hasn't",
      "got",
      "a",
      "car"
     ],
     "extra": [
      "haven't"
     ],
     "answer": "My uncle hasn't got a car.",
     "why": "Дядя — he: *hasn't got*.",
     "wrong": [
      {
       "a": "my uncle got hasn't a car",
       "why": "hasn't стоит перед got: *hasn't got*."
      }
     ],
     "extraWhy": {
      "haven't": "*haven't* — для I, you, we, they. Дядя — he: *hasn't got*."
     },
     "other": "Кто + hasn't got + что.",
     "retry": {
      "ru": "У них нет домашнего питомца.",
      "words": [
       "they",
       "haven't",
       "got",
       "a",
       "pet"
      ],
      "extra": [
       "hasn't"
      ],
      "answer": "They haven't got a pet.",
      "why": "С they — *haven't got*.",
      "wrong": [
       {
        "a": "they got haven't a pet",
        "why": "haven't стоит перед got: *haven't got*."
       }
      ],
      "extraWhy": {
       "hasn't": "*hasn't* — для he, she, it. С they — *haven't got*."
      },
      "other": "Кто + haven't got + что."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вопрос и отрицание",
   "say": "Переделай предложение, как сказано в задании.",
   "hint": "Вопрос: Have / Has — в начало, got остаётся после того, у кого есть. Отрицание: haven't got / hasn't got. Краткую форму 's got раскрываем как has.",
   "items": [
    {
     "src": "She's got a new phone.",
     "task": "Задай вопрос",
     "answers": [
      "Has she got a new phone?"
     ],
     "why": "'s got = has got. *Has* — в начало: Has she got a new phone?",
     "wrong": [
      {
       "a": [
        "Is she got a new phone?"
       ],
       "why": "Здесь 's = has, а не is: *Has she got…?*"
      },
      {
       "a": [
        "Does she have got a new phone?"
       ],
       "why": "С have got does не нужно: *Has she got…?*"
      },
      {
       "a": [
        "She has got a new phone?"
       ],
       "why": "Has должно встать в начало: *Has she got…?*"
      }
     ],
     "other": "Начни с Has и не забудь got после she.",
     "retry": {
      "src": "He's got a brother.",
      "task": "Задай вопрос",
      "answers": [
       "Has he got a brother?"
      ],
      "why": "'s got = has got. *Has* — в начало: Has he got a brother?",
      "wrong": [
       {
        "a": [
         "Is he got a brother?"
        ],
        "why": "Здесь 's = has, а не is: *Has he got…?*"
       },
       {
        "a": [
         "Does he have got a brother?"
        ],
        "why": "С have got does не нужно: *Has he got…?*"
       },
       {
        "a": [
         "He has got a brother?"
        ],
        "why": "Has должно встать в начало: *Has he got…?*"
       }
      ],
      "other": "Начни с Has и не забудь got после he."
     }
    },
    {
     "src": "They've got a big house.",
     "task": "Задай вопрос",
     "answers": [
      "Have they got a big house?"
     ],
     "why": "'ve got = have got. *Have* — в начало: Have they got a big house?",
     "wrong": [
      {
       "a": [
        "Has they got a big house?"
       ],
       "why": "*Has* — для he, she, it. С they — *Have*."
      },
      {
       "a": [
        "Are they got a big house?"
       ],
       "why": "Здесь 've = have: *Have they got…?*"
      },
      {
       "a": [
        "Do they have got a big house?"
       ],
       "why": "С have got do не нужно: *Have they got…?*"
      }
     ],
     "other": "Начни с Have и не забудь got после they.",
     "retry": {
      "src": "You've got a pet.",
      "task": "Задай вопрос",
      "answers": [
       "Have you got a pet?"
      ],
      "why": "'ve got = have got. *Have* — в начало: Have you got a pet?",
      "wrong": [
       {
        "a": [
         "Has you got a pet?"
        ],
        "why": "*Has* — для he, she, it. С you — *Have*."
       },
       {
        "a": [
         "Are you got a pet?"
        ],
        "why": "Здесь 've = have: *Have you got…?*"
       },
       {
        "a": [
         "Do you have got a pet?"
        ],
        "why": "С have got do не нужно: *Have you got…?*"
       }
      ],
      "other": "Начни с Have и не забудь got после you."
     }
    },
    {
     "src": "I've got a sister.",
     "task": "Сделай отрицание",
     "answers": [
      "I haven't got a sister.",
      "I have not got a sister.",
      "I've not got a sister."
     ],
     "why": "С I — *haven't got*.",
     "wrong": [
      {
       "a": [
        "I hasn't got a sister."
       ],
       "why": "*hasn't* — для he, she, it. С I — *haven't got*."
      },
      {
       "a": [
        "I don't have got a sister.",
        "I don't got a sister."
       ],
       "why": "С have got don't не нужно: *I haven't got*."
      },
      {
       "a": [
        "I haven't a sister."
       ],
       "why": "Не забудь got: *I haven't got a sister.*"
      }
     ],
     "other": "Отрицание: I haven't got …",
     "retry": {
      "src": "My dad's got a beard.",
      "task": "Сделай отрицание",
      "answers": [
       "My dad hasn't got a beard.",
       "My dad has not got a beard.",
       "My dad's not got a beard."
      ],
      "why": "dad's got = dad has got. Отрицание с he — *hasn't got*.",
      "wrong": [
       {
        "a": [
         "My dad haven't got a beard."
        ],
        "why": "*haven't* — для I, you, we, they. Папа — he: *hasn't got*."
       },
       {
        "a": [
         "My dad isn't got a beard."
        ],
        "why": "Здесь 's = has, а не is: *hasn't got*."
       },
       {
        "a": [
         "My dad doesn't have got a beard."
        ],
        "why": "С have got doesn't не нужно: *hasn't got*."
       }
      ],
      "other": "Отрицание: My dad hasn't got …"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — краткий ответ",
   "say": "Подбери к каждому вопросу краткий ответ.",
   "hint": "В кратком ответе — то же слово, что в начале вопроса (have или has), а вместо имени — he, she, it, we, they. got не повторяем.",
   "items": [
    {
     "pairs": [
      {
       "l": "Have you got a bike?",
       "r": "Yes, I have.",
       "why": "Спрашивают тебя (you) — отвечаешь про себя: *Yes, I have.*"
      },
      {
       "l": "Has your sister got a cat?",
       "r": "No, she hasn't.",
       "why": "Сестра — she: *No, she hasn't.*"
      },
      {
       "l": "Have your parents got a car?",
       "r": "Yes, they have.",
       "why": "Родители — they: *Yes, they have.*"
      },
      {
       "l": "Has your dog got a name?",
       "r": "Yes, it has.",
       "why": "Собака — it: *Yes, it has.*"
      },
      {
       "l": "Has Tom got a brother?",
       "r": "No, he hasn't.",
       "why": "Том — he: *No, he hasn't.*"
      },
      {
       "l": "Have you and Ann got a pet?",
       "r": "No, we haven't.",
       "why": "Ты и Энн — мы: *No, we haven't.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Has Kate got a phone?",
        "r": "Yes, she has.",
        "why": "Кейт — she: *Yes, she has.*"
       },
       {
        "l": "Have your cousins got a dog?",
        "r": "No, they haven't.",
        "why": "Двоюродные братья — they: *No, they haven't.*"
       },
       {
        "l": "Have you got a sister?",
        "r": "No, I haven't.",
        "why": "Спрашивают тебя — отвечаешь про себя: *No, I haven't.*"
       },
       {
        "l": "Has your uncle got a car?",
        "r": "Yes, he has.",
        "why": "Дядя — he: *Yes, he has.*"
       },
       {
        "l": "Has the cat got a toy?",
        "r": "No, it hasn't.",
        "why": "Кошка — it: *No, it hasn't.*"
       },
       {
        "l": "Have you and Mark got bikes?",
        "r": "Yes, we have.",
        "why": "Ты и Марк — мы: *Yes, we have.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "I, you, we, they и несколько людей — *have got* ('ve got). he, she, it и один человек или животное — *has got* ('s got). В вопросе do не нужно, в кратком ответе got не повторяем.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "My brother has got a computer.",
       "ok": true,
       "why": "Здесь всё верно: брат — he, *has got*.",
       "brief": "he — has got."
      },
      {
       "s": "Have she got a cat?",
       "ok": false,
       "why": "С she — *Has*: Has she got a cat?",
       "brief": "С she — *Has*."
      },
      {
       "s": "We haven't got a garden.",
       "ok": true,
       "why": "Здесь всё верно: с we — *haven't got*.",
       "brief": "we — haven't got."
      },
      {
       "s": "Has your dad got a car? — Yes, he has got.",
       "ok": false,
       "why": "В кратком ответе got не нужен: *Yes, he has.*",
       "brief": "Ответ: *Yes, he has.*"
      },
      {
       "s": "They's got a dog.",
       "ok": false,
       "why": "'s = has — для he, she, it. С they — *They've got* a dog.",
       "brief": "С they — *'ve got*."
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
        "s": "Has your sister got a phone?",
        "ok": true,
        "why": "Здесь всё верно: сестра — she, *Has* в начале.",
        "brief": "she — Has."
       },
       {
        "s": "He haven't got a bike.",
        "ok": false,
        "why": "С he — *hasn't got*: He hasn't got a bike.",
        "brief": "С he — *hasn't*."
       },
       {
        "s": "Have you got a pet? — No, I haven't.",
        "ok": true,
        "why": "Здесь всё верно: краткий ответ без got.",
        "brief": "Краткий ответ без got."
       },
       {
        "s": "Do you have got a brother?",
        "ok": false,
        "why": "С have got do не нужно: *Have you got a brother?*",
        "brief": "Без do: *Have you got…?*"
       },
       {
        "s": "Our cat's got a ball.",
        "ok": true,
        "why": "Здесь всё верно: cat's got = cat has got.",
        "brief": "'s got = has got."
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
   "hint": "I, you, we, they и несколько людей — *have got* ('ve got). he, she, it и один человек или животное — *has got* ('s got).",
   "items": [
    {
     "s": "My uncle Bill have got a big house.",
     "bad": 3,
     "fix": [
      "has"
     ],
     "why": "Дядя Билл — he: *has got*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "«У него есть» — *has got*, а не is."
      },
      {
       "a": [
        "haves"
       ],
       "why": "Формы haves нет. С he — *has*."
      }
     ],
     "pick": {
      "4": "*got* — верно. Ошибка перед ним.",
      "2": "*Bill* — верно."
     },
     "retry": {
      "s": "Our neighbour, Mrs Smith, have got three dogs.",
      "bad": 4,
      "fix": [
       "has"
      ],
      "why": "Миссис Смит — she: *has got*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "«У неё есть» — *has got*, а не is."
       },
       {
        "a": [
         "haves"
        ],
        "why": "Формы haves нет. С she — *has*."
       }
      ],
      "pick": {
       "5": "*got* — верно. Ошибка перед ним.",
       "1": "*neighbour* — верно."
      }
     }
    },
    {
     "s": "Has Tom and Ann got a computer?",
     "bad": 0,
     "fix": [
      "Have"
     ],
     "why": "Том и Энн — они: *Have Tom and Ann got…?*",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "С have got do не нужно: *Have*."
      },
      {
       "a": [
        "Are"
       ],
       "why": "В вопросе про «есть» — *Have*, а не Are."
      }
     ],
     "pick": {
      "3": "*Ann* — верно. Их двое — значит, меняем начало вопроса.",
      "4": "*got* — верно."
     },
     "retry": {
      "s": "Has they got a garden?",
      "bad": 0,
      "fix": [
       "Have"
      ],
      "why": "they — *Have they got…?*",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "С have got do не нужно: *Have*."
       },
       {
        "a": [
         "Are"
        ],
        "why": "В вопросе про «есть» — *Have*, а не Are."
       }
      ],
      "pick": {
       "1": "*they* — верно. С they меняем начало вопроса.",
       "2": "*got* — верно."
      }
     }
    },
    {
     "s": "We hasn't got a car.",
     "bad": 1,
     "fix": [
      "haven't",
      "have not"
     ],
     "why": "С we — *haven't got*.",
     "wrong": [
      {
       "a": [
        "aren't"
       ],
       "why": "«У нас нет» — *haven't got*, а не aren't."
      },
      {
       "a": [
        "don't"
       ],
       "why": "С have got don't не нужно: *haven't got*."
      }
     ],
     "pick": {
      "2": "*got* — верно. Ошибка перед ним.",
      "0": "*We* — верно."
     },
     "retry": {
      "s": "My parents hasn't got a dog.",
      "bad": 2,
      "fix": [
       "haven't",
       "have not"
      ],
      "why": "Родители — they: *haven't got*.",
      "wrong": [
       {
        "a": [
         "aren't"
        ],
        "why": "«У них нет» — *haven't got*, а не aren't."
       },
       {
        "a": [
         "don't"
        ],
        "why": "С have got don't не нужно: *haven't got*."
       }
      ],
      "pick": {
       "3": "*got* — верно. Ошибка перед ним.",
       "1": "*parents* — верно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "'s — это has или is?",
   "hint": "Если после 's идёт got — это *has*: She's got = She has got. Если got нет — это *is*: She's twelve = She is twelve.",
   "items": [
    {
     "task": "Нажми на все слова, где *'s* значит *has*.",
     "text": "This is my friend Kate. She's twelve. She's got a brother, Max. He's tall and he's got a funny dog. The dog's name is Rex.",
     "ok": [
      7,
      15
     ],
     "notes": {
      "5": "She's twelve = She *is* twelve: после 's нет got.",
      "7": "She's got = She *has* got.",
      "12": "He's tall = He *is* tall: после 's нет got.",
      "15": "he's got = he *has* got.",
      "21": "dog's name — «имя собаки»: здесь 's показывает, чьё."
     },
     "why": "'s + got = has got. Без got 's значит is (или показывает, чьё).",
     "retry": {
      "task": "Нажми на все слова, где *'s* значит *has*.",
      "text": "My cousin Sam's got a new bike. It's red. It's got a big basket. Sam's very happy!",
      "ok": [
       2,
       9
      ],
      "notes": {
       "2": "Sam's got = Sam *has* got.",
       "7": "It's red = It *is* red: после 's нет got.",
       "9": "It's got = It *has* got.",
       "14": "Sam's very happy = Sam *is* very happy: после 's нет got."
      },
      "why": "'s + got = has got. Без got 's значит is."
     }
    }
   ]
  }
 ]
};
