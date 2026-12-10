/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-can-ability",
 "grade": 6,
 "group": "10+",
 "module": "Module 3 · Getting around",
 "topic": "can (ability)",
 "title": "can: I can ride a bike. Can you drive?",
 "memo": {
  "rule": "*can* — «могу, умею». Оно одинаковое для всех: I can, she can (без -s). После can — глагол *без to*.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "{g:can} + глагол",
     "She {g:can} {b:ride} a bike.\nОна умеет кататься на велосипеде."
    ],
    [
     "{r:−}",
     "{r:can't} + глагол\n(= {r:cannot})",
     "He {r:can't} {b:drive}.\nОн не умеет водить машину."
    ],
    [
     "{p:?}",
     "{p:Can} + кто + глагол?",
     "{p:Can} you {b:swim}?\nТы умеешь плавать?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Краткие ответы",
    "head": [
     "",
     "Ответ"
    ],
    "rows": [
     [
      "{g:Да}",
      "Yes, I {g:can}.\nYes, she {g:can}."
     ],
     [
      "{r:Нет}",
      "No, I {r:can't}.\nNo, he {r:can't}."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cans swim.",
    "good": "He can swim.",
    "why": "У *can* нет -s."
   },
   {
    "bad": "I can to ride a bike.",
    "good": "I can ride a bike.",
    "why": "После can — без *to*."
   },
   {
    "bad": "Do you can skate?",
    "good": "Can you skate?",
    "why": "Без do: *Can* — в начало."
   }
  ],
  "remember": "В кратком ответе повторяем только {g:can} / {r:can't}: Can you ski? — Yes, I {g:can}. / No, I {r:can't}.",
  "note": "*cannot* пишется слитно, одним словом. В разговоре чаще говорят *can't*.",
  "examples": [
   {
    "en": "My brother can ride a motorbike.",
    "ru": "Мой брат умеет ездить на мотоцикле."
   },
   {
    "en": "I can't drive a car. I'm only twelve!",
    "ru": "Я не умею водить машину. Мне всего двенадцать!"
   },
   {
    "en": "Can your dad fly a plane? — Yes, he can.",
    "ru": "Твой папа умеет управлять самолётом? — Да."
   },
   {
    "en": "Can you skateboard? — No, I can't.",
    "ru": "Ты умеешь кататься на скейтборде? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Выбери, что встанет на место пропуска.",
   "hint": "can — одинаковое для всех, без -s; после него глагол без to. «Не умеет» — *can't*. Вопрос начинается с *Can*.",
   "items": [
    {
     "q": "My sister is only six, but she ___ ride a bike.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Умеет — *can* + глагол: she can ride."
      },
      {
       "t": "cans",
       "why": "У *can* не бывает -s: he can, she can — так же, как I can."
      },
      {
       "t": "can to",
       "why": "После can глагол идёт без *to*."
      }
     ],
     "retry": {
      "q": "Grandpa is seventy, but he ___ drive a car.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Умеет — *can* + глагол: he can drive."
       },
       {
        "t": "cans",
        "why": "У *can* не бывает -s: he can, she can — так же, как I can."
       },
       {
        "t": "can to",
        "why": "После can глагол идёт без *to*."
       }
      ]
     }
    },
    {
     "q": "I ___ swim. I'm afraid of water.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Боится воды — значит не умеет: *can't swim*."
      },
      {
       "t": "don't can",
       "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't). «Не умею» — *can't*."
      },
      {
       "t": "can",
       "why": "Мальчик боится воды — значит не умеет плавать. Нужно *can't*."
      }
     ],
     "retry": {
      "q": "Tom ___ ski. There's no snow in his town.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Снега нет — значит не умеет кататься на лыжах: *can't ski*."
       },
       {
        "t": "doesn't can",
        "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't). «Не умеет» — *can't*."
       },
       {
        "t": "can",
        "why": "В его городе нет снега — значит кататься на лыжах он не умеет. Нужно *can't*."
       }
      ]
     }
    },
    {
     "q": "— ___ you roller skate? — Yes, I can.",
     "opts": [
      {
       "t": "Can",
       "ok": true,
       "why": "Вопрос об умении начинается с *Can*: Can you roller skate?"
      },
      {
       "t": "Do",
       "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
      },
      {
       "t": "Are",
       "why": "*Are* здесь не нужно. Вопрос об умении: *Can you…?*"
      }
     ],
     "retry": {
      "q": "— ___ your brother ride a motorbike? — No, he can't.",
      "opts": [
       {
        "t": "Can",
        "ok": true,
        "why": "Вопрос об умении начинается с *Can*: Can your brother ride…?"
       },
       {
        "t": "Does",
        "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
       },
       {
        "t": "Is",
        "why": "*Is* здесь не нужно. Вопрос об умении: *Can your brother…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Умеет, не умеет или вопрос?",
   "say": "Разложи предложения по столбикам.",
   "hint": "can + глагол — умеет. can't / cannot — не умеет. Can в начале — вопрос.",
   "items": [
    {
     "cols": [
      "+ умеет",
      "− не умеет",
      "? вопрос"
     ],
     "why": "can — умеет, can't / cannot — не умеет, Can в начале — вопрос.",
     "cards": [
      {
       "t": "She can skate.",
       "c": 0,
       "why": "*can skate* — умеет кататься на коньках."
      },
      {
       "t": "He can't swim.",
       "c": 1,
       "why": "*can't swim* — не умеет плавать."
      },
      {
       "t": "Can they ski?",
       "c": 2,
       "why": "*Can* в начале — вопрос: «Они умеют кататься на лыжах?»"
      },
      {
       "t": "I cannot drive.",
       "c": 1,
       "why": "*cannot* = can't — не умею водить."
      },
      {
       "t": "We can ride horses.",
       "c": 0,
       "why": "*can ride* — умеем ездить верхом."
      },
      {
       "t": "Can you read a map?",
       "c": 2,
       "why": "*Can* в начале — вопрос: «Ты умеешь читать карту?»"
      }
     ],
     "retry": {
      "cols": [
       "+ умеет",
       "− не умеет",
       "? вопрос"
      ],
      "why": "can — умеет, can't / cannot — не умеет, Can в начале — вопрос.",
      "cards": [
       {
        "t": "My dad can fly a plane.",
        "c": 0,
        "why": "*can fly* — умеет управлять самолётом."
       },
       {
        "t": "Ann can't ride a bike.",
        "c": 1,
        "why": "*can't ride* — не умеет кататься на велосипеде."
       },
       {
        "t": "Can your mum drive?",
        "c": 2,
        "why": "*Can* в начале — вопрос: «Твоя мама умеет водить?»"
       },
       {
        "t": "They cannot skate.",
        "c": 1,
        "why": "*cannot* = can't — не умеют кататься на коньках."
       },
       {
        "t": "I can skateboard.",
        "c": 0,
        "why": "*can skateboard* — умею кататься на скейте."
       },
       {
        "t": "Can he swim?",
        "c": 2,
        "why": "*Can* в начале — вопрос: «Он умеет плавать?»"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши can или can't",
   "say": "Впиши ответ в пропуск.",
   "hint": "Впиши can / can't и глагол без to и без -s. В кратком ответе — только can или can't.",
   "items": [
    {
     "q": "My dad ___ (can / fly) a plane. He's a pilot!",
     "answers": [
      "can fly"
     ],
     "why": "Умеет — *can fly*: can без -s, глагол без to.",
     "wrong": [
      {
       "a": [
        "cans fly"
       ],
       "why": "У *can* не бывает -s: he can, she can — так же, как I can."
      },
      {
       "a": [
        "can flies"
       ],
       "why": "После can глагол в начальной форме, без -s."
      },
      {
       "a": [
        "can to fly"
       ],
       "why": "После can глагол идёт без *to*."
      }
     ],
     "other": "Впиши can и глагол fly.",
     "retry": {
      "q": "Ann ___ (can / speak) French. Her mum is from Paris.",
      "answers": [
       "can speak"
      ],
      "why": "Умеет — *can speak*: can без -s, глагол без to.",
      "wrong": [
       {
        "a": [
         "cans speak"
        ],
        "why": "У *can* не бывает -s: he can, she can — так же, как I can."
       },
       {
        "a": [
         "can speaks"
        ],
        "why": "После can глагол в начальной форме, без -s."
       },
       {
        "a": [
         "can to speak"
        ],
        "why": "После can глагол идёт без *to*."
       }
      ],
      "other": "Впиши can и глагол speak."
     }
    },
    {
     "q": "I ___ (can't / drive) a car. I'm only eleven.",
     "answers": [
      "can't drive",
      "cannot drive"
     ],
     "why": "Не умею — *can't drive* (= cannot drive).",
     "wrong": [
      {
       "a": [
        "don't can drive"
       ],
       "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
      },
      {
       "a": [
        "can not drive"
       ],
       "why": "Почти верно! Но *cannot* пишется слитно (или *can't*)."
      },
      {
       "a": [
        "can't to drive"
       ],
       "why": "После can глагол идёт без *to*."
      },
      {
       "a": [
        "can't drives"
       ],
       "why": "После can глагол в начальной форме, без -s."
      }
     ],
     "other": "Впиши can't и глагол drive.",
     "retry": {
      "q": "Ben ___ (can't / ride) a horse. He lives in a big city.",
      "answers": [
       "can't ride",
       "cannot ride"
      ],
      "why": "Не умеет — *can't ride* (= cannot ride).",
      "wrong": [
       {
        "a": [
         "doesn't can ride",
         "don't can ride"
        ],
        "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
       },
       {
        "a": [
         "can not ride"
        ],
        "why": "Почти верно! Но *cannot* пишется слитно (или *can't*)."
       },
       {
        "a": [
         "can't to ride"
        ],
        "why": "После can глагол идёт без *to*."
       },
       {
        "a": [
         "can't rides"
        ],
        "why": "После can глагол в начальной форме, без -s."
       }
      ],
      "other": "Впиши can't и глагол ride."
     }
    },
    {
     "q": "— Can your sister skate? — Yes, she ___.",
     "answers": [
      "can"
     ],
     "why": "Краткий ответ: *Yes, she can.*",
     "wrong": [
      {
       "a": [
        "does",
        "is"
       ],
       "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
      },
      {
       "a": [
        "cans"
       ],
       "why": "У *can* не бывает -s: he can, she can — так же, как I can."
      }
     ],
     "other": "Краткий ответ: Yes, she + одно слово.",
     "retry": {
      "q": "— Can you swim? — No, I ___.",
      "answers": [
       "can't",
       "cannot"
      ],
      "why": "Краткий ответ: *No, I can't.*",
      "wrong": [
       {
        "a": [
         "don't",
         "am not",
         "'m not"
        ],
        "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
       },
       {
        "a": [
         "can"
        ],
        "why": "Ответ «No» — значит нужно отрицание: *can't*."
       }
      ],
      "other": "Краткий ответ: No, I + одно слово."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто что умеет?",
   "say": "Выбери слова для каждой реплики с пропуском.",
   "hint": "Вопрос: *Can* + кто + глагол? Ответ: *Yes, … can.* / *No, … can't.* Без do и does.",
   "items": [
    {
     "names": [
      "Jim",
      "Sophie"
     ],
     "scene": "Джим и Софи обсуждают, как они добираются до школы.",
     "lines": [
      {
       "who": 0,
       "t": "Sophie, ___ ride a bike?",
       "opts": [
        {
         "t": "can you",
         "ok": true,
         "why": "Вопрос: *can* перед you — «ты умеешь…?»"
        },
        {
         "t": "you can",
         "why": "Так получится утверждение «ты умеешь». В вопросе *can* стоит первым."
        },
        {
         "t": "do you can",
         "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. I ride to school every day.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Спросили с can — и отвечаем с can: *Yes, I can.*"
        },
        {
         "t": "do",
         "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
        },
        {
         "t": "am",
         "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! I ___ ride a bike, but I can skateboard.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "«Не умею» — *can't*: I can't ride a bike."
        },
        {
         "t": "don't can",
         "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
        },
        {
         "t": "not can",
         "why": "Not ставится после can и пишется вместе: *can't* (cannot)."
        }
       ]
      },
      {
       "who": 1,
       "t": "Wow! ___ your brother skateboard too?",
       "opts": [
        {
         "t": "Can",
         "ok": true,
         "why": "Вопрос об умении — *Can* your brother…?"
        },
        {
         "t": "Does",
         "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
        },
        {
         "t": "Is",
         "why": "*Is* здесь не нужно. Вопрос об умении — *Can your brother…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "No, he ___. But he can ride a motorbike!",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
        },
        {
         "t": "doesn't",
         "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
        },
        {
         "t": "isn't",
         "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
        }
       ]
      }
     ],
     "why": "Can you…? — Yes, I can. / No, he can't. «Не умею» — can't.",
     "retry": {
      "names": [
       "Max",
       "Emily"
      ],
      "scene": "Макс и Эмили говорят о своих родителях.",
      "lines": [
       {
        "who": 0,
        "t": "Emily, ___ drive?",
        "opts": [
         {
          "t": "can your mum",
          "ok": true,
          "why": "Вопрос: *can* перед your mum — «твоя мама умеет…?»"
         },
         {
          "t": "your mum can",
          "why": "Так получится утверждение. В вопросе *can* стоит первым."
         },
         {
          "t": "does your mum can",
          "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, she ___. She drives me to school.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
         },
         {
          "t": "does",
          "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
         },
         {
          "t": "is",
          "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "My mum ___ drive, but she rides a bike everywhere.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "«Не умеет» — *can't*: she can't drive."
         },
         {
          "t": "doesn't can",
          "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
         },
         {
          "t": "not can",
          "why": "Not ставится после can и пишется вместе: *can't* (cannot)."
         }
        ]
       },
       {
        "who": 1,
        "t": "___ your dad drive?",
        "opts": [
         {
          "t": "Can",
          "ok": true,
          "why": "Вопрос об умении — *Can* your dad…?"
         },
         {
          "t": "Does",
          "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
         },
         {
          "t": "Is",
          "why": "*Is* здесь не нужно. Вопрос об умении — *Can your dad…?*"
         }
        ]
       },
       {
        "who": 0,
        "t": "No, he ___. We all go by bus!",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
         },
         {
          "t": "doesn't",
          "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
         },
         {
          "t": "isn't",
          "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
         }
        ]
       }
      ],
      "why": "Can your mum…? — Yes, she can. / No, he can't. «Не умеет» — can't."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "Утверждение: кто + can + глагол. Вопрос: Can + кто + глагол? Лишнее слово не бери.",
   "items": [
    {
     "ru": "Мой брат умеет водить машину.",
     "words": [
      "my",
      "brother",
      "can",
      "drive",
      "a",
      "car"
     ],
     "extra": [
      "to"
     ],
     "answer": "My brother can drive a car.",
     "why": "Кто + *can* + глагол: *My brother can drive a car.*",
     "extraWhy": {
      "to": "После can глагол идёт без *to*."
     },
     "retry": {
      "ru": "Моя бабушка умеет кататься на велосипеде.",
      "words": [
       "my",
       "granny",
       "can",
       "ride",
       "a",
       "bike"
      ],
      "extra": [
       "to"
      ],
      "answer": "My granny can ride a bike.",
      "why": "Кто + *can* + глагол: *My granny can ride a bike.*",
      "extraWhy": {
       "to": "После can глагол идёт без *to*."
      }
     }
    },
    {
     "ru": "Ты умеешь кататься на роликах?",
     "words": [
      "can",
      "you",
      "roller",
      "skate"
     ],
     "extra": [
      "do"
     ],
     "answer": "Can you roller skate?",
     "why": "Вопрос: *Can* + кто + глагол — *Can you roller skate?*",
     "wrong": [
      {
       "a": "you can roller skate",
       "why": "Получилось утверждение. В вопросе *Can* идёт первым."
      }
     ],
     "extraWhy": {
      "do": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
     },
     "retry": {
      "ru": "Твоя сестра умеет плавать?",
      "words": [
       "can",
       "your",
       "sister",
       "swim"
      ],
      "extra": [
       "does"
      ],
      "answer": "Can your sister swim?",
      "why": "Вопрос: *Can* + кто + глагол — *Can your sister swim?*",
      "wrong": [
       {
        "a": "your sister can swim",
        "why": "Получилось утверждение. В вопросе *Can* идёт первым."
       }
      ],
      "extraWhy": {
       "does": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "say": "Напиши предложение целиком.",
   "hint": "Отрицание: can → *can't*. Вопрос: *Can* переходит в начало. Глагол не меняется.",
   "items": [
    {
     "src": "Lucy can ride a horse.",
     "task": "Сделай отрицание.",
     "answers": [
      "Lucy can't ride a horse.",
      "Lucy cannot ride a horse."
     ],
     "why": "Отрицание: *can't* (cannot) + глагол — *Lucy can't ride a horse.*",
     "wrong": [
      {
       "a": [
        "Lucy doesn't can ride a horse.",
        "Lucy don't can ride a horse."
       ],
       "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
      },
      {
       "a": [
        "Lucy can't rides a horse.",
        "Lucy cannot rides a horse."
       ],
       "why": "После can глагол в начальной форме, без -s."
      },
      {
       "a": [
        "Lucy can not ride a horse."
       ],
       "why": "Почти верно! Но *cannot* пишется слитно: *Lucy cannot ride a horse.* (или *can't*)."
      }
     ],
     "other": "Замени can на can't, остальное не меняй.",
     "retry": {
      "src": "My dad can fly a plane.",
      "task": "Сделай отрицание.",
      "answers": [
       "My dad can't fly a plane.",
       "My dad cannot fly a plane."
      ],
      "why": "Отрицание: *can't* (cannot) + глагол — *My dad can't fly a plane.*",
      "wrong": [
       {
        "a": [
         "My dad doesn't can fly a plane.",
         "My dad don't can fly a plane."
        ],
        "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
       },
       {
        "a": [
         "My dad can't flies a plane.",
         "My dad cannot flies a plane."
        ],
        "why": "После can глагол в начальной форме, без -s."
       },
       {
        "a": [
         "My dad can not fly a plane."
        ],
        "why": "Почти верно! Но *cannot* пишется слитно: *My dad cannot fly a plane.* (или *can't*)."
       }
      ],
      "other": "Замени can на can't, остальное не меняй."
     }
    },
    {
     "src": "Your friends can ski.",
     "task": "Задай вопрос.",
     "answers": [
      "Can your friends ski?"
     ],
     "why": "Вопрос: *Can* в начало — *Can your friends ski?*",
     "wrong": [
      {
       "a": [
        "Do your friends can ski?"
       ],
       "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
      },
      {
       "a": [
        "Your friends can ski?"
       ],
       "why": "В вопросе *Can* переходит в начало: *Can your friends ski?*"
      }
     ],
     "other": "Поставь Can в начало, потом your friends и глагол.",
     "retry": {
      "src": "Your cousins can swim.",
      "task": "Задай вопрос.",
      "answers": [
       "Can your cousins swim?"
      ],
      "why": "Вопрос: *Can* в начало — *Can your cousins swim?*",
      "wrong": [
       {
        "a": [
         "Do your cousins can swim?"
        ],
        "why": "С can не нужны do / does: *can* сам ставится в начало вопроса или получает not (can't)."
       },
       {
        "a": [
         "Your cousins can swim?"
        ],
        "why": "В вопросе *Can* переходит в начало: *Can your cousins swim?*"
       }
      ],
      "other": "Поставь Can в начало, потом your cousins и глагол."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего они не умеют?",
   "hint": "Не умеет — это *can't* + глагол. Нажимай на глагол сразу после can't. После can — то, что умеет.",
   "items": [
    {
     "task": "Ник рассказывает о себе. Нажми на все глаголы — то, что Ник *не умеет* делать.",
     "text": "My name is Nick. I can ride a bike and I can swim. I can't drive a car. I can't ride a horse, but I can skate.",
     "ok": [
      15,
      20
     ],
     "notes": {
      "6": "*can ride a bike* — умеет кататься на велосипеде.",
      "12": "*can swim* — умеет плавать.",
      "15": "*can't drive* — не умеет водить машину.",
      "20": "*can't ride a horse* — не умеет ездить верхом.",
      "26": "*can skate* — умеет кататься на коньках."
     },
     "why": "Не умеет: *can't drive, can't ride a horse*. Умеет: can ride a bike, can swim, can skate.",
     "retry": {
      "task": "Это рассказ о Кейт. Нажми на все глаголы — то, что Кейт *не умеет* делать.",
      "text": "This is my cousin Kate. She can ski and she can skateboard. She can't swim. She can't ride a motorbike, but she can ride a bike.",
      "ok": [
       14,
       17
      ],
      "notes": {
       "7": "*can ski* — умеет кататься на лыжах.",
       "11": "*can skateboard* — умеет кататься на скейте.",
       "14": "*can't swim* — не умеет плавать.",
       "17": "*can't ride a motorbike* — не умеет ездить на мотоцикле.",
       "23": "*can ride a bike* — умеет кататься на велосипеде."
      },
      "why": "Не умеет: *can't swim, can't ride a motorbike*. Умеет: can ski, can skateboard, can ride a bike."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь: can без -s, глагол после can без to и без -s, вопрос без do, краткий ответ с can.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "She can rides a bike.",
       "ok": false,
       "why": "После can глагол без -s: *She can ride a bike.*",
       "brief": "can ride."
      },
      {
       "s": "Can you swim? — Yes, I can.",
       "ok": true,
       "why": "Верно: вопрос с Can, краткий ответ с can.",
       "brief": "верно."
      },
      {
       "s": "He cans drive.",
       "ok": false,
       "why": "У can нет -s: *He can drive.*",
       "brief": "can без -s."
      },
      {
       "s": "I cannot skate.",
       "ok": true,
       "why": "Верно: cannot — слитно, потом глагол.",
       "brief": "верно."
      },
      {
       "s": "Do you can ski?",
       "ok": false,
       "why": "Без do: *Can you ski?*",
       "brief": "без do."
      },
      {
       "s": "My dad can't fly a plane.",
       "ok": true,
       "why": "Верно: can't + глагол.",
       "brief": "верно."
      }
     ],
     "why": "He can drive. She can ride. Can you ski? — Yes, I can.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "They can to ride horses.",
        "ok": false,
        "why": "После can без to: *They can ride horses.*",
        "brief": "без to."
       },
       {
        "s": "Can he drive? — No, he can't.",
        "ok": true,
        "why": "Верно: вопрос с Can, краткий ответ с can't.",
        "brief": "верно."
       },
       {
        "s": "She can speak English.",
        "ok": true,
        "why": "Верно: can + глагол.",
        "brief": "верно."
       },
       {
        "s": "Can you skate? — Yes, I do.",
        "ok": false,
        "why": "Спросили с can — отвечаем с can: *Yes, I can.*",
        "brief": "Yes, I can."
       },
       {
        "s": "We can't skateboard.",
        "ok": true,
        "why": "Верно: can't + глагол.",
        "brief": "верно."
       },
       {
        "s": "Does your sister can swim?",
        "ok": false,
        "why": "Без does: *Can your sister swim?*",
        "brief": "без does."
       }
      ],
      "why": "They can ride. Can you skate? — Yes, I can. Can your sister swim?"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и краткий ответ",
   "say": "Соедини вопрос и ответ.",
   "hint": "В ответе — тот, о ком спросили (you → I, your mum → she), и can / can't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Can you ride a bike?",
       "r": "Yes, I can.",
       "why": "Спросили «ты?» — отвечаем «я»: *Yes, I can.*"
      },
      {
       "l": "Can your mum drive?",
       "r": "Yes, she can.",
       "why": "your mum — она: *Yes, she can.*"
      },
      {
       "l": "Can your dad ski?",
       "r": "No, he can't.",
       "why": "your dad — он: *No, he can't.*"
      },
      {
       "l": "Can your friends swim?",
       "r": "Yes, they can.",
       "why": "your friends — они: *Yes, they can.*"
      },
      {
       "l": "Can you and your brother skate?",
       "r": "No, we can't.",
       "why": "you and your brother — мы: *No, we can't.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Can you swim?",
        "r": "No, I can't.",
        "why": "Спросили «ты?» — отвечаем «я»: *No, I can't.*"
       },
       {
        "l": "Can your brother skateboard?",
        "r": "Yes, he can.",
        "why": "your brother — он: *Yes, he can.*"
       },
       {
        "l": "Can your granny ride a bike?",
        "r": "No, she can't.",
        "why": "your granny — она: *No, she can't.*"
       },
       {
        "l": "Can your cousins ski?",
        "r": "No, they can't.",
        "why": "your cousins — они: *No, they can't.*"
       },
       {
        "l": "Can you and Kate skate?",
        "r": "Yes, we can.",
        "why": "you and Kate — мы: *Yes, we can.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "can — без -s; в кратком ответе на вопрос с can — тоже can / can't.",
   "items": [
    {
     "s": "My brother cans ride a motorbike.",
     "bad": 2,
     "fix": [
      "can"
     ],
     "opts": [
      "can",
      "is",
      "does"
     ],
     "why": "У can нет -s: *My brother can ride a motorbike.*",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "is ride — так не говорят. Умеет — *can ride*."
      },
      {
       "a": [
        "does"
       ],
       "why": "does ride — так здесь не говорят. Умеет — *can ride*."
      }
     ],
     "pick": {
      "3": "*ride* — верно: после can глагол в начальной форме. Ошибка в другом слове."
     },
     "retry": {
      "s": "Our teacher cans speak three languages.",
      "bad": 2,
      "fix": [
       "can"
      ],
      "opts": [
       "can",
       "is",
       "does"
      ],
      "why": "У can нет -s: *Our teacher can speak three languages.*",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "is speak — так не говорят. Умеет — *can speak*."
       },
       {
        "a": [
         "does"
        ],
        "why": "does speak — так здесь не говорят. Умеет — *can speak*."
       }
      ],
      "pick": {
       "3": "*speak* — верно: после can глагол в начальной форме. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "Can you ride a horse? — Yes, I do.",
     "bad": 8,
     "fix": [
      "can"
     ],
     "opts": [
      "can",
      "am",
      "does"
     ],
     "why": "Спросили с can — отвечаем с can: *Yes, I can.*",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
      },
      {
       "a": [
        "does"
       ],
       "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
      }
     ],
     "retry": {
      "s": "Can your sister ski? — No, she doesn't.",
      "bad": 7,
      "fix": [
       "can't",
       "cannot"
      ],
      "opts": [
       "can't",
       "isn't",
       "don't"
      ],
      "why": "Спросили с can — отвечаем с can: *No, she can't.*",
      "wrong": [
       {
        "a": [
         "isn't"
        ],
        "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
       },
       {
        "a": [
         "don't"
        ],
        "why": "Спросили с *can* — и отвечаем с can: *Yes, … can.* / *No, … can't.*"
       }
      ]
     }
    }
   ]
  }
 ]
};
