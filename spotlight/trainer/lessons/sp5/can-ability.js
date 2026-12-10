/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-can-ability",
 "grade": 5,
 "group": "10+",
 "module": "Module 4 · Family ties",
 "topic": "can (ability)",
 "title": "can: I can swim, I can't ski, Can you…?",
 "memo": {
  "rule": "*can* = «умею, могу». Говорим, что кто-то *умеет* или *не умеет* делать. can одинаковое для всех, а после него — глагол в простой форме.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "I / He / They {g:can} swim.\nЯ умею / Он умеет / Они умеют плавать."
    ],
    [
     "{r:−}",
     "She {r:can't} ski. = She {r:cannot} ski.\nОна не умеет кататься на лыжах."
    ],
    [
     "?",
     "{p:Can} you play the guitar?\nТы умеешь играть на гитаре?"
    ],
    [
     "Коротко",
     "Yes, I {g:can}. / No, I {r:can't}.\nДа. / Нет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Короткий ответ: местоимение + can / can't",
    "head": [
     "Вопрос",
     "Ответ"
    ],
    "rows": [
     [
      "Can {b:your dad} cook?\nТвой папа умеет готовить?",
      "Yes, {b:he} {g:can}.\nДа."
     ],
     [
      "Can {b:Kate} ride a horse?\nКейт умеет ездить верхом?",
      "No, {b:she} {r:can't}.\nНет."
     ],
     [
      "Can {b:the twins} dance?\nБлизнецы умеют танцевать?",
      "Yes, {b:they} {g:can}.\nДа."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cans swim.",
    "good": "He can swim.",
    "why": "can не меняется: без -s даже с he, she, it."
   },
   {
    "bad": "I can to dance.",
    "good": "I can dance.",
    "why": "После can — глагол без to."
   },
   {
    "bad": "She can plays the piano.",
    "good": "She can play the piano.",
    "why": "После can — глагол без -s."
   },
   {
    "bad": "Do you can cook?",
    "good": "Can you cook?",
    "why": "В вопросе do не нужно: can встаёт вперёд."
   }
  ],
  "remember": "can + глагол *как в словаре*: can swim, can play, can ride. Никаких to, -s, do.",
  "note": "*cannot* пишется одним словом. В разговоре чаще говорят *can't*.",
  "examples": [
   {
    "en": "I can play the piano.",
    "ru": "Я умею играть на пианино."
   },
   {
    "en": "My grandma can't use a computer.",
    "ru": "Моя бабушка не умеет пользоваться компьютером."
   },
   {
    "en": "Can your brother ride a bike? — Yes, he can.",
    "ru": "Твой брат умеет кататься на велосипеде? — Да."
   },
   {
    "en": "Can they speak French? — No, they can't.",
    "ru": "Они умеют говорить по-французски? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "say": "Подумай, что стоит после can и нужен ли to или -s.",
   "hint": "*can* одинаковое для всех: I can, he can, they can. После него глагол *без to и без -s*. Нет — *can't (cannot)*. Вопрос — *Can* в начале.",
   "items": [
    {
     "q": "My sister ___ the guitar very well.",
     "opts": [
      {
       "t": "can play",
       "ok": true,
       "why": "*can* + глагол без изменений: *can play* — умеет играть."
      },
      {
       "t": "can plays",
       "why": "После can глагол без -s, даже с she: *can play*."
      },
      {
       "t": "cans play",
       "why": "can не меняется по лицам, -s не добавляем: *can play*."
      },
      {
       "t": "can to play",
       "why": "После can — глагол без to: *can play*."
      }
     ],
     "retry": {
      "q": "My grandpa ___ chess very well.",
      "opts": [
       {
        "t": "can play",
        "ok": true,
        "why": "*can* + глагол без изменений: *can play* — умеет играть."
       },
       {
        "t": "can plays",
        "why": "После can глагол без -s, даже с he: *can play*."
       },
       {
        "t": "cans play",
        "why": "can не меняется по лицам, -s не добавляем: *can play*."
       },
       {
        "t": "can to play",
        "why": "После can — глагол без to: *can play*."
       }
      ]
     }
    },
    {
     "q": "Penguins are birds, but they ___ fly.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "but (но) — значит, не умеют: *can't fly*."
      },
      {
       "t": "can",
       "why": "Слово but (но) подсказывает: умеют плавать, но летать *не умеют* — *can't*."
      },
      {
       "t": "don't can",
       "why": "С can не нужен do: отрицание — *can't* (cannot)."
      }
     ],
     "retry": {
      "q": "My little brother is two. He ___ read.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Ему два года — читать ещё *не умеет*: *can't read*."
       },
       {
        "t": "can",
        "why": "Двухлетний малыш читать не умеет — нужно *can't*."
       },
       {
        "t": "doesn't can",
        "why": "С can не нужен does: отрицание — *can't* (cannot)."
       }
      ]
     }
    },
    {
     "q": "— ___ your mum drive a car? — Yes, she can.",
     "opts": [
      {
       "t": "Can",
       "ok": true,
       "why": "Вопрос об умении: *Can* в начале — Can your mum drive?"
      },
      {
       "t": "Does",
       "why": "С can do / does не нужны: *Can your mum drive?*"
      },
      {
       "t": "Is",
       "why": "is — не про умение. Ответ Yes, she can — значит, вопрос с *Can*."
      }
     ],
     "retry": {
      "q": "— ___ your friends swim? — No, they can't.",
      "opts": [
       {
        "t": "Can",
        "ok": true,
        "why": "Вопрос об умении: *Can* в начале — Can your friends swim?"
       },
       {
        "t": "Do",
        "why": "С can do не нужен: *Can your friends swim?*"
       },
       {
        "t": "Are",
        "why": "are — не про умение. Ответ No, they can't — значит, вопрос с *Can*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кто ответит?",
   "say": "Разложи вопросы по коротким ответам.",
   "hint": "В коротком ответе вместо имени — местоимение: папа, дядя — he; мама, сестра — she; двое и больше — they.",
   "items": [
    {
     "cols": [
      "Yes, he can.",
      "Yes, she can.",
      "Yes, they can."
     ],
     "why": "В ответе повторяем can и ставим местоимение: he, she или they.",
     "cards": [
      {
       "t": "Can your dad cook?",
       "c": 0,
       "why": "dad — he: *Yes, he can.*"
      },
      {
       "t": "Can Uncle Tom ride a horse?",
       "c": 0,
       "why": "Uncle Tom — he: *Yes, he can.*"
      },
      {
       "t": "Can Kate swim?",
       "c": 1,
       "why": "Kate — she: *Yes, she can.*"
      },
      {
       "t": "Can your grandma use a computer?",
       "c": 1,
       "why": "grandma — she: *Yes, she can.*"
      },
      {
       "t": "Can your cousins ski?",
       "c": 2,
       "why": "cousins (их много) — they: *Yes, they can.*"
      },
      {
       "t": "Can Ben and Max dance?",
       "c": 2,
       "why": "Ben and Max — they: *Yes, they can.*"
      }
     ],
     "retry": {
      "cols": [
       "Yes, he can.",
       "Yes, she can.",
       "Yes, they can."
      ],
      "why": "В ответе повторяем can и ставим местоимение: he, she или they.",
      "cards": [
       {
        "t": "Can your brother skate?",
        "c": 0,
        "why": "brother — he: *Yes, he can.*"
       },
       {
        "t": "Can Grandpa fix a car?",
        "c": 0,
        "why": "Grandpa — he: *Yes, he can.*"
       },
       {
        "t": "Can your aunt sing?",
        "c": 1,
        "why": "aunt — she: *Yes, she can.*"
       },
       {
        "t": "Can Lucy draw well?",
        "c": 1,
        "why": "Lucy — she: *Yes, she can.*"
       },
       {
        "t": "Can your parents speak English?",
        "c": 2,
        "why": "parents — they: *Yes, they can.*"
       },
       {
        "t": "Can the twins play tennis?",
        "c": 2,
        "why": "the twins (близнецы) — they: *Yes, they can.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Умеет или не умеет?",
   "say": "✓ — умеет, ✗ — не умеет. Впиши can или can't.",
   "hint": "Умеет — *can*; не умеет — *can't* (или cannot). Форма одна для всех.",
   "items": [
    {
     "q": "My brother ___ play chess. ✓",
     "answers": [
      "can"
     ],
     "why": "✓ — умеет: *can play*.",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot",
        "can not"
       ],
       "why": "Стоит ✓ — значит, умеет: *can*."
      },
      {
       "a": [
        "cans"
       ],
       "why": "can не меняется по лицам: *can*, без -s."
      }
     ],
     "other": "Умеет — одно слово: *can*.",
     "retry": {
      "q": "My aunt ___ speak French. ✓",
      "answers": [
       "can"
      ],
      "why": "✓ — умеет: *can speak*.",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot",
         "can not"
        ],
        "why": "Стоит ✓ — значит, умеет: *can*."
       },
       {
        "a": [
         "cans"
        ],
        "why": "can не меняется по лицам: *can*, без -s."
       }
      ],
      "other": "Умеет — одно слово: *can*."
     }
    },
    {
     "q": "Grandpa ___ ski. ✗",
     "answers": [
      "can't",
      "cannot"
     ],
     "why": "✗ — не умеет: *can't ski*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "Стоит ✗ — значит, не умеет: *can't*."
      },
      {
       "a": [
        "don't can",
        "doesn't can",
        "doesn't"
       ],
       "why": "С can do / does не нужны: *can't* (cannot)."
      },
      {
       "a": [
        "can not"
       ],
       "why": "Пишется одним словом: *cannot*, или коротко *can't*."
      }
     ],
     "other": "Не умеет — *can't* или cannot.",
     "retry": {
      "q": "My parents ___ dance. ✗",
      "answers": [
       "can't",
       "cannot"
      ],
      "why": "✗ — не умеют: *can't dance*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "Стоит ✗ — значит, не умеют: *can't*."
       },
       {
        "a": [
         "don't can",
         "don't"
        ],
        "why": "С can do не нужен: *can't* (cannot)."
       },
       {
        "a": [
         "can not"
        ],
        "why": "Пишется одним словом: *cannot*, или коротко *can't*."
       }
      ],
      "other": "Не умеют — *can't* или cannot."
     }
    },
    {
     "q": "— Can your sister ride a bike? — No, she ___.",
     "answers": [
      "can't",
      "cannot"
     ],
     "why": "Ответ No — значит, *No, she can't.*",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "Ответ начинается с No — нужно *can't*."
      },
      {
       "a": [
        "doesn't",
        "don't"
       ],
       "why": "Вопрос с can — и ответ с can: *No, she can't.*"
      }
     ],
     "other": "Короткий ответ повторяет can: No, she … .",
     "retry": {
      "q": "— Can your cousins swim? — Yes, they ___.",
      "answers": [
       "can"
      ],
      "why": "Ответ Yes — значит, *Yes, they can.*",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "Ответ начинается с Yes — нужно *can*."
       },
       {
        "a": [
         "do",
         "are"
        ],
        "why": "Вопрос с can — и ответ с can: *Yes, they can.*"
       },
       {
        "a": [
         "can swim"
        ],
        "why": "В коротком ответе глагол не повторяем: *Yes, they can.*"
       }
      ],
      "other": "Короткий ответ повторяет can: Yes, they … ."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Таланты семьи",
   "say": "Выбери вариант в каждой реплике с пропуском.",
   "hint": "*can* одинаковое для всех: I can, he can, they can. После него глагол *без to и без -s*. Нет — *can't (cannot)*. Вопрос — *Can* в начале.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма и Джек готовят выступление для школьного концерта.",
     "lines": [
      {
       "who": 0,
       "t": "We need a singer. ___ sing, Jack?",
       "opts": [
        {
         "t": "Can you",
         "ok": true,
         "why": "Вопрос об умении: *Can you sing?*"
        },
        {
         "t": "Do you can",
         "why": "С can do не нужен: *Can you sing?*"
        },
        {
         "t": "You can",
         "why": "В вопросе can встаёт вперёд: *Can you sing?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. But my sister Ann sings very well.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Ответ No — *No, I can't.*"
        },
        {
         "t": "don't",
         "why": "Вопрос с can — и ответ с can: *No, I can't.*"
        },
        {
         "t": "can",
         "why": "После No — отрицание: *can't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Can she play the piano too?"
      },
      {
       "who": 1,
       "t": "No, but she ___ the guitar.",
       "opts": [
        {
         "t": "can play",
         "ok": true,
         "why": "*can* + глагол без изменений: *can play*."
        },
        {
         "t": "can plays",
         "why": "После can — без -s: *can play*."
        },
        {
         "t": "cans play",
         "why": "can не меняется по лицам: *can play*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And your brothers? ___ dance?",
       "opts": [
        {
         "t": "Can they",
         "ok": true,
         "why": "brothers — they: *Can they dance?*"
        },
        {
         "t": "Can he",
         "why": "Братьев несколько — это they: *Can they dance?*"
        },
        {
         "t": "Do they can",
         "why": "С can do не нужен: *Can they dance?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, they ___! They're brilliant.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Ответ Yes — *Yes, they can.*"
        },
        {
         "t": "do",
         "why": "Вопрос с can — и ответ с can: *Yes, they can.*"
        },
        {
         "t": "can dance",
         "why": "В коротком ответе глагол не повторяем: *Yes, they can.*"
        }
       ]
      }
     ],
     "why": "Вопрос — Can you…?, ответ — Yes, … can / No, … can't. После can — глагол без -s.",
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Мия и Лео рассказывают друг другу о своих семьях.",
      "lines": [
       {
        "who": 0,
        "t": "My dad is a chef. He ___ really well.",
        "opts": [
         {
          "t": "can cook",
          "ok": true,
          "why": "*can* + глагол без изменений: *can cook*."
         },
         {
          "t": "can cooks",
          "why": "После can — без -s: *can cook*."
         },
         {
          "t": "can to cook",
          "why": "После can — без to: *can cook*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Cool! ___ cook too?",
        "opts": [
         {
          "t": "Can you",
          "ok": true,
          "why": "Вопрос об умении: *Can you cook?*"
         },
         {
          "t": "Do you can",
          "why": "С can do не нужен: *Can you cook?*"
         },
         {
          "t": "You can",
          "why": "В вопросе can встаёт вперёд: *Can you cook?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "No, I ___, but I can make pancakes!",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Ответ No — *No, I can't.*"
         },
         {
          "t": "don't",
          "why": "Вопрос с can — и ответ с can: *No, I can't.*"
         },
         {
          "t": "can",
          "why": "После No — отрицание: *can't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My grandma ___ use a computer, so I help her.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Бабушке помогают — значит, она *не умеет*: *can't use*."
         },
         {
          "t": "doesn't can",
          "why": "С can does не нужен: *can't*."
         },
         {
          "t": "cans",
          "why": "can не меняется по лицам и тут нужно «не умеет»: *can't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "That's nice! ___ she send emails now?",
        "opts": [
         {
          "t": "Can",
          "ok": true,
          "why": "Вопрос об умении: *Can she send emails?*"
         },
         {
          "t": "Does",
          "why": "С can does не нужен: *Can she send emails?*"
         },
         {
          "t": "Is",
          "why": "is — не про умение: *Can she send emails?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, she ___!",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Ответ Yes — *Yes, she can.*"
         },
         {
          "t": "does",
          "why": "Вопрос с can — и ответ с can: *Yes, she can.*"
         },
         {
          "t": "cans",
          "why": "can не меняется: *Yes, she can.*"
         }
        ]
       }
      ],
      "why": "Вопрос — Can…?, ответ — Yes, … can / No, … can't. После can — глагол без -s и без to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Утверждение: кто + can / can't + глагол. Вопрос: Can + кто + глагол?",
   "items": [
    {
     "ru": "Твоя сестра умеет кататься на велосипеде?",
     "words": [
      "can",
      "your",
      "sister",
      "ride",
      "a",
      "bike"
     ],
     "extra": [
      "does"
     ],
     "answer": "Can your sister ride a bike?",
     "why": "Вопрос: *Can* + кто (your sister) + глагол (ride).",
     "wrong": [
      {
       "a": "your sister can ride a bike",
       "why": "Это утверждение. В вопросе *Can* стоит первым: Can your sister ride a bike?"
      }
     ],
     "extraWhy": {
      "does": "С can does не нужен: *Can your sister ride a bike?*"
     },
     "other": "Вопрос начинается с Can, потом кто, потом глагол.",
     "retry": {
      "ru": "Твой папа умеет играть в теннис?",
      "words": [
       "can",
       "your",
       "dad",
       "play",
       "tennis"
      ],
      "extra": [
       "does"
      ],
      "answer": "Can your dad play tennis?",
      "why": "Вопрос: *Can* + кто (your dad) + глагол (play).",
      "wrong": [
       {
        "a": "your dad can play tennis",
        "why": "Это утверждение. В вопросе *Can* стоит первым: Can your dad play tennis?"
       }
      ],
      "extraWhy": {
       "does": "С can does не нужен: *Can your dad play tennis?*"
      },
      "other": "Вопрос начинается с Can, потом кто, потом глагол."
     }
    },
    {
     "ru": "Мои родители не умеют говорить по-французски.",
     "words": [
      "my",
      "parents",
      "can't",
      "speak",
      "French"
     ],
     "extra": [
      "to"
     ],
     "answer": "My parents can't speak French.",
     "why": "Кто (my parents) + *can't* + глагол (speak).",
     "wrong": [
      {
       "a": "my parents speak can't french",
       "why": "can't стоит *перед* глаголом: can't speak."
      }
     ],
     "extraWhy": {
      "to": "После can't — глагол без to: *can't speak*."
     },
     "other": "Порядок: кто + can't + глагол + остальное.",
     "retry": {
      "ru": "Мой дедушка не умеет кататься на коньках.",
      "words": [
       "my",
       "grandpa",
       "can't",
       "skate"
      ],
      "extra": [
       "to"
      ],
      "answer": "My grandpa can't skate.",
      "why": "Кто (my grandpa) + *can't* + глагол (skate).",
      "wrong": [
       {
        "a": "my grandpa skate can't",
        "why": "can't стоит *перед* глаголом: can't skate."
       }
      ],
      "extraWhy": {
       "to": "После can't — глагол без to: *can't skate*."
      },
      "other": "Порядок: кто + can't + глагол."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Сделай, что сказано под предложением, и напиши его целиком.",
   "hint": "Нет — *can't* перед глаголом. Вопрос — *Can* в начало. Глагол не меняется.",
   "items": [
    {
     "src": "Ann can draw well.",
     "task": "Задай вопрос.",
     "answers": [
      "Can Ann draw well?"
     ],
     "why": "*Can* — в начало, глагол draw не меняется.",
     "wrong": [
      {
       "a": [
        "Does Ann can draw well?",
        "Does Ann draw well?"
       ],
       "why": "С can does не нужен: *Can Ann draw well?*"
      },
      {
       "a": [
        "Can Ann draws well?"
       ],
       "why": "После can — без -s: *draw*."
      }
     ],
     "other": "Поставь Can в начало: Can + Ann + draw well?",
     "retry": {
      "src": "Your uncle can fly a plane.",
      "task": "Задай вопрос.",
      "answers": [
       "Can your uncle fly a plane?"
      ],
      "why": "*Can* — в начало, глагол fly не меняется.",
      "wrong": [
       {
        "a": [
         "Does your uncle can fly a plane?",
         "Does your uncle fly a plane?"
        ],
        "why": "С can does не нужен: *Can your uncle fly a plane?*"
       },
       {
        "a": [
         "Can your uncle flies a plane?"
        ],
        "why": "После can — без -s: *fly*."
       }
      ],
      "other": "Поставь Can в начало: Can + your uncle + fly a plane?"
     }
    },
    {
     "src": "They can play tennis.",
     "task": "Скажи, что они не умеют.",
     "answers": [
      "They can't play tennis.",
      "They cannot play tennis."
     ],
     "why": "*can't* (cannot) вместо can, глагол не меняется.",
     "wrong": [
      {
       "a": [
        "They don't can play tennis.",
        "They don't play tennis."
       ],
       "why": "С can do не нужен: *They can't play tennis.*"
      },
      {
       "a": [
        "They can not play tennis."
       ],
       "why": "Пишется одним словом: *cannot* — или коротко *can't*."
      }
     ],
     "other": "Замени can на can't, остальное оставь.",
     "retry": {
      "src": "My cousin can ski.",
      "task": "Скажи, что он не умеет.",
      "answers": [
       "My cousin can't ski.",
       "My cousin cannot ski."
      ],
      "why": "*can't* (cannot) вместо can, глагол не меняется.",
      "wrong": [
       {
        "a": [
         "My cousin doesn't can ski.",
         "My cousin doesn't ski."
        ],
        "why": "С can does не нужен: *My cousin can't ski.*"
       },
       {
        "a": [
         "My cousin can not ski."
        ],
        "why": "Пишется одним словом: *cannot* — или коротко *can't*."
       }
      ],
      "other": "Замени can на can't, остальное оставь."
     }
    },
    {
     "src": "Can your brother swim? (✓)",
     "task": "Ответь коротко.",
     "answers": [
      "Yes, he can."
     ],
     "why": "brother — he; ✓ — *Yes, he can.*",
     "wrong": [
      {
       "a": [
        "Yes, he does.",
        "Yes, he is."
       ],
       "why": "Вопрос с can — и ответ с can: *Yes, he can.*"
      },
      {
       "a": [
        "Yes, he can swim."
       ],
       "why": "В коротком ответе глагол не повторяем: *Yes, he can.*"
      },
      {
       "a": [
        "Yes, your brother can.",
        "Yes, brother can."
       ],
       "why": "В коротком ответе — местоимение: brother → *he*."
      }
     ],
     "other": "Короткий ответ: Yes, + местоимение + can.",
     "retry": {
      "src": "Can your mum sing? (✗)",
      "task": "Ответь коротко.",
      "answers": [
       "No, she can't.",
       "No, she cannot."
      ],
      "why": "mum — she; ✗ — *No, she can't.*",
      "wrong": [
       {
        "a": [
         "No, she doesn't.",
         "No, she isn't."
        ],
        "why": "Вопрос с can — и ответ с can: *No, she can't.*"
       },
       {
        "a": [
         "No, she can't sing."
        ],
        "why": "В коротком ответе глагол не повторяем: *No, she can't.*"
       },
       {
        "a": [
         "No, your mum can't.",
         "No, mum can't."
        ],
        "why": "В коротком ответе — местоимение: mum → *she*."
       }
      ],
      "other": "Короткий ответ: No, + местоимение + can't."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "*can* одинаковое для всех: I can, he can, they can. После него глагол *без to и без -s*. Нет — *can't (cannot)*. Вопрос — *Can* в начале.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "My dad can play the drums.",
       "ok": true,
       "why": "Верно: can + play.",
       "brief": "can play — без изменений."
      },
      {
       "s": "Kate cans ride a horse.",
       "ok": false,
       "why": "can не меняется: *Kate can ride a horse.*",
       "brief": "нужно can."
      },
      {
       "s": "I can't speak German.",
       "ok": true,
       "why": "Верно: can't + speak.",
       "brief": "can't speak."
      },
      {
       "s": "Can you to swim?",
       "ok": false,
       "why": "После can — без to: *Can you swim?*",
       "brief": "без to."
      },
      {
       "s": "Can your grandma cook? — Yes, she can.",
       "ok": true,
       "why": "Верно: вопрос и ответ с can.",
       "brief": "Yes, she can."
      },
      {
       "s": "Does your brother can skate?",
       "ok": false,
       "why": "С can does не нужен: *Can your brother skate?*",
       "brief": "нужно Can your brother…"
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "My mum can speak English.",
        "ok": true,
        "why": "Верно: can + speak.",
        "brief": "can speak — без изменений."
       },
       {
        "s": "Tom can plays the piano.",
        "ok": false,
        "why": "После can — без -s: *Tom can play the piano.*",
        "brief": "нужно play."
       },
       {
        "s": "We cannot ski.",
        "ok": true,
        "why": "Верно: cannot — одним словом.",
        "brief": "cannot = can't."
       },
       {
        "s": "My sister can to dance.",
        "ok": false,
        "why": "После can — без to: *My sister can dance.*",
        "brief": "без to."
       },
       {
        "s": "Can they sing? — No, they can't.",
        "ok": true,
        "why": "Верно: вопрос и ответ с can.",
        "brief": "No, they can't."
       },
       {
        "s": "Can your dad cook? — Yes, he does.",
        "ok": false,
        "why": "Вопрос с can — и ответ с can: *Yes, he can.*",
        "brief": "нужно Yes, he can."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После can — глагол без to и без -s. can не меняется по лицам.",
   "items": [
    {
     "q": "Три предложения правильные. Какое лишнее — с ошибкой?",
     "cards": [
      {
       "t": "She can sing.",
       "why": "can + sing — верно."
      },
      {
       "t": "They can't swim.",
       "why": "can't + swim — верно."
      },
      {
       "t": "Can he cook?",
       "why": "Can + he + cook — верный вопрос."
      },
      {
       "t": "He cans dance.",
       "ok": true,
       "why": "can не меняется: *He can dance.*"
      }
     ],
     "why": "can одинаковое для всех: I can, he can, they can.",
     "retry": {
      "q": "Три предложения правильные. Какое лишнее — с ошибкой?",
      "cards": [
       {
        "t": "I can ride a bike.",
        "why": "can + ride — верно."
       },
       {
        "t": "Can you ski?",
        "why": "Can + you + ski — верный вопрос."
       },
       {
        "t": "We can't draw.",
        "why": "can't + draw — верно."
       },
       {
        "t": "She can reads.",
        "ok": true,
        "why": "После can — без -s: *She can read.*"
       }
      ],
      "why": "После can — глагол без -s: can read, can swim."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "hint": "*can* одинаковое для всех: I can, he can, they can. После него глагол *без to и без -s*. Нет — *can't (cannot)*. Вопрос — *Can* в начале.",
   "items": [
    {
     "s": "My sister can plays the piano very well.",
     "bad": 3,
     "fix": [
      "play"
     ],
     "opts": [
      "play",
      "to play",
      "playing"
     ],
     "why": "После can — глагол без -s: *can play*.",
     "wrong": [
      {
       "a": [
        "to play"
       ],
       "why": "После can — без to: *can play*."
      },
      {
       "a": [
        "playing"
       ],
       "why": "После can — простая форма глагола: *can play*."
      }
     ],
     "pick": {
      "2": "*can* — верно, для she тоже can."
     },
     "retry": {
      "s": "My cousins can't speaks English.",
      "bad": 3,
      "fix": [
       "speak"
      ],
      "opts": [
       "speak",
       "to speak",
       "speaking"
      ],
      "why": "После can't — глагол без -s: *can't speak*.",
      "wrong": [
       {
        "a": [
         "to speak"
        ],
        "why": "После can't — без to: *can't speak*."
       },
       {
        "a": [
         "speaking"
        ],
        "why": "После can't — простая форма глагола: *can't speak*."
       }
      ],
      "pick": {
       "2": "*can't* — верно: не умеют."
      }
     }
    },
    {
     "s": "Can your dad cook? No, he doesn't.",
     "bad": 6,
     "fix": [
      "can't"
     ],
     "opts": [
      "can't",
      "don't",
      "isn't"
     ],
     "why": "Вопрос с can — и ответ с can: *No, he can't.*",
     "wrong": [
      {
       "a": [
        "don't"
       ],
       "why": "С can do / does не нужны, и с he было бы doesn't. Ответ — *can't*."
      },
      {
       "a": [
        "isn't"
       ],
       "why": "Вопрос не с is, а с can: *No, he can't.*"
      }
     ],
     "pick": {
      "0": "*Can* — верно: вопрос об умении.",
      "3": "*cook* — верно: после can глагол без изменений."
     },
     "retry": {
      "s": "Can your friends skate? Yes, they do.",
      "bad": 6,
      "fix": [
       "can"
      ],
      "opts": [
       "can",
       "are",
       "does"
      ],
      "why": "Вопрос с can — и ответ с can: *Yes, they can.*",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Вопрос не с are, а с can: *Yes, they can.*"
       },
       {
        "a": [
         "does"
        ],
        "why": "С can do / does не нужны: *Yes, they can.*"
       }
      ],
      "pick": {
       "0": "*Can* — верно: вопрос об умении.",
       "3": "*skate* — верно: после can глагол без изменений."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что они умеют?",
   "hint": "Ищи can и can't — глагол стоит сразу после них.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после can или can't. Сами can и can't не отмечай.",
     "text": "My family is very talented. My mum can sing and my dad can play the guitar. My little brother can't read, but he can draw.",
     "ok": [
      8,
      13,
      20,
      24
     ],
     "notes": {
      "7": "*can* не отмечаем — отмечаем глагол после него.",
      "12": "*can* не отмечаем — отмечаем глагол после него.",
      "19": "*can't* не отмечаем — отмечаем глагол после него.",
      "23": "*can* не отмечаем — отмечаем глагол после него.",
      "2": "*is* — не после can.",
      "8": "can *sing* — умеет петь.",
      "13": "can *play* — умеет играть.",
      "20": "can't *read* — не умеет читать.",
      "24": "can *draw* — умеет рисовать."
     },
     "why": "После can / can't: sing, play, read, draw — все без -s и без to, даже с mum, dad, he.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после can или can't. Сами can и can't не отмечай.",
      "text": "Meet my cousins! Mary can speak French. Her brothers can't speak French, but they can ski and skate.",
      "ok": [
       5,
       10,
       15,
       17
      ],
      "notes": {
       "0": "*Meet* — это просьба «познакомься», не после can.",
       "4": "*can* не отмечаем — отмечаем глагол после него.",
       "9": "*can't* не отмечаем — отмечаем глагол после него.",
       "14": "*can* не отмечаем — отмечаем глагол после него.",
       "5": "can *speak* — умеет говорить.",
       "10": "can't *speak* — не умеют говорить.",
       "15": "can *ski* — умеют кататься на лыжах.",
       "17": "*skate* — тоже после can: can ski and (can) skate."
      },
      "why": "После can / can't: speak, speak, ski, skate — без -s и без to. В «can ski and skate» can относится к обоим глаголам."
     }
    }
   ]
  }
 ]
};
