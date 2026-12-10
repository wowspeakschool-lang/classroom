/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-can-permission",
 "grade": 6,
 "group": "10+",
 "module": "Module 3 · Getting around",
 "topic": "can (permission/request)",
 "title": "can: Can I go out? You can't turn left here!",
 "video": "10+/Can, can't - permission and possibility+holiday travel rules.mp4",
 "memo": {
  "rule": "*Can I …?* — так спрашивают разрешения: «Можно мне…?». *You can't …* — так говорят о запрете: «Нельзя…».",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{p:Можно?}",
     "{p:Can} I / we + глагол?",
     "{p:Can} I {b:go} out?\nМожно мне погулять?"
    ],
    [
     "{g:Да}",
     "Yes, you {g:can}.",
     "Yes, you {g:can}.\nДа, можно."
    ],
    [
     "{r:Нет}",
     "No, you {r:can't}.",
     "No, you {r:can't}. Sorry.\nНет, нельзя. Извини."
    ],
    [
     "{r:Запрет}",
     "You {r:can't} + глагол",
     "You {r:can't} {b:turn} left here!\nЗдесь нельзя поворачивать налево!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Can I to go out?",
    "good": "Can I go out?",
    "why": "После *can* — глагол без *to*."
   },
   {
    "bad": "Do I can ride my bike?",
    "good": "Can I ride my bike?",
    "why": "Без do: *Can* — в начало."
   },
   {
    "bad": "— Can I go? — Yes, I can.",
    "good": "— Can I go? — Yes, you can.",
    "why": "Отвечаем про собеседника: *you*."
   }
  ],
  "remember": "Спрашиваем разрешения — {p:Can} I …? Запрещаем — You {r:can't} … Глагол после can — без *to* и без *-s*.",
  "note": "Вежливее с *please*: Can I go out, please? Запрет бывает не только для you: Cars {r:can't} park here.",
  "examples": [
   {
    "en": "Mum, can I ride my bike to school?",
    "ru": "Мам, можно мне поехать в школу на велосипеде?"
   },
   {
    "en": "Yes, you can. But you can't ride on the pavement.",
    "ru": "Да, можно. Но по тротуару ездить нельзя."
   },
   {
    "en": "Look at the sign! You can't turn left here.",
    "ru": "Посмотри на знак! Здесь нельзя поворачивать налево."
   },
   {
    "en": "Can we play on the computer, please?",
    "ru": "Можно нам поиграть на компьютере, пожалуйста?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Знаки на улице",
   "say": "Соедини знак и правило.",
   "hint": "NO + действие = «здесь нельзя…». По-английски: *You can't* + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "NO LEFT TURN",
       "r": "You can't turn left here.",
       "why": "Поворачивать налево нельзя: *You can't turn left here.*"
      },
      {
       "l": "NO PARKING",
       "r": "You can't park here.",
       "why": "Парковаться нельзя: *You can't park here.*"
      },
      {
       "l": "NO CYCLING",
       "r": "You can't ride a bike here.",
       "why": "Ездить на велосипеде нельзя: *You can't ride a bike here.*"
      },
      {
       "l": "NO SKATEBOARDING",
       "r": "You can't skateboard here.",
       "why": "Кататься на скейте нельзя: *You can't skateboard here.*"
      },
      {
       "l": "NO BALL GAMES",
       "r": "You can't play football here.",
       "why": "Играть в мяч нельзя: *You can't play football here.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "NO RIGHT TURN",
        "r": "You can't turn right here.",
        "why": "Поворачивать направо нельзя: *You can't turn right here.*"
       },
       {
        "l": "NO STOPPING",
        "r": "You can't stop here.",
        "why": "Останавливаться нельзя: *You can't stop here.*"
       },
       {
        "l": "NO DOGS",
        "r": "You can't bring your dog here.",
        "why": "С собакой нельзя: *You can't bring your dog here.*"
       },
       {
        "l": "NO MOBILE PHONES",
        "r": "You can't use your phone here.",
        "why": "Телефоном пользоваться нельзя: *You can't use your phone here.*"
       },
       {
        "l": "NO SWIMMING",
        "r": "You can't swim here.",
        "why": "Плавать нельзя: *You can't swim here.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Можно или нельзя?",
   "say": "Выбери, что встанет на место пропуска.",
   "hint": "Спрашиваем разрешения: *Can I / Can we* + глагол? Запрет — *can't*. Отвечаем про собеседника: *you can / you can't*.",
   "items": [
    {
     "q": "Dad, ___ ride my bike to the park?",
     "opts": [
      {
       "t": "can I",
       "ok": true,
       "why": "Спрашиваем разрешения: *can I* + глагол — «можно мне…?»"
      },
      {
       "t": "I can",
       "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
      },
      {
       "t": "do I can",
       "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
      }
     ],
     "retry": {
      "q": "Mum, ___ go to Ben's house after school?",
      "opts": [
       {
        "t": "can I",
        "ok": true,
        "why": "Спрашиваем разрешения: *can I* + глагол — «можно мне…?»"
       },
       {
        "t": "I can",
        "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
       },
       {
        "t": "do I can",
        "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
       }
      ]
     }
    },
    {
     "q": "Look at the sign! You ___ park here.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Знак запрещает — значит «нельзя»: *can't park*."
      },
      {
       "t": "don't",
       "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
      },
      {
       "t": "can",
       "why": "Посмотри на знак: парковаться здесь запрещено. Нужно «нельзя» — *can't*."
      }
     ],
     "retry": {
      "q": "This street is only for people on foot. Cars ___ go here.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Улица только для пешеходов — машинам сюда нельзя: *can't go*."
       },
       {
        "t": "don't can",
        "why": "Отрицание с can — одно слово *can't*, без don't."
       },
       {
        "t": "can",
        "why": "Улица только для пешеходов — значит машинам сюда нельзя. Нужно *can't*."
       }
      ]
     }
    },
    {
     "q": "— Can I watch TV now? — Yes, ___.",
     "opts": [
      {
       "t": "you can",
       "ok": true,
       "why": "Спросили «можно мне?» — отвечаем «тебе можно»: *Yes, you can.*"
      },
      {
       "t": "I can",
       "why": "Спросили «можно мне?» — отвечаем про собеседника: «тебе можно» — *you can* / *you can't*."
      },
      {
       "t": "you do",
       "why": "Вопрос с can — и в ответе can: *Yes, you can.*"
      }
     ],
     "retry": {
      "q": "— Can we play on the computer? — No, ___. It's late.",
      "opts": [
       {
        "t": "you can't",
        "ok": true,
        "why": "Спросили «можно нам?» — отвечаем «вам нельзя»: *No, you can't.*"
       },
       {
        "t": "we can't",
        "why": "Спросили «можно нам?» — отвечаем про тех, кто спросил: «вам нельзя» — *you can't*."
       },
       {
        "t": "you don't",
        "why": "Вопрос с can — и в ответе can: *No, you can't.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что здесь нельзя?",
   "hint": "«Нельзя» — это *can't* + глагол. Нажимай на глагол сразу после can't. После can — то, что можно.",
   "items": [
    {
     "task": "Правила парка. Нажми на все действия (глаголы), которые здесь делать *нельзя*.",
     "text": "Park rules. You can ride your bike on the path. You can't ride it on the grass. You can't swim in the lake. You can walk your dog here, but you can't feed the ducks.",
     "ok": [
      12,
      19,
      32
     ],
     "notes": {
      "4": "*can ride your bike on the path* — по дорожке кататься можно.",
      "12": "*can't ride it on the grass* — по траве кататься нельзя.",
      "19": "*can't swim* — плавать в озере нельзя.",
      "25": "*can walk your dog* — гулять с собакой можно.",
      "32": "*can't feed the ducks* — кормить уток нельзя."
     },
     "why": "Нельзя: *can't ride on the grass, can't swim, can't feed*. Можно: can ride on the path, can walk your dog.",
     "retry": {
      "task": "Правила на улице. Нажми на все действия (глаголы), которые здесь делать *нельзя*.",
      "text": "Street rules. You can cross at the zebra crossing. You can't park here. Cars can't turn left at the bank. You can't play football in the street!",
      "ok": [
       11,
       15,
       22
      ],
      "notes": {
       "4": "*can cross* — переходить по зебре можно.",
       "11": "*can't park* — парковаться нельзя.",
       "15": "*can't turn left* — машинам нельзя поворачивать налево.",
       "22": "*can't play football* — играть в футбол на улице нельзя."
      },
      "why": "Нельзя: *can't park, can't turn left, can't play*. Можно: can cross."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Можно мне?",
   "say": "Выбери слова для каждой реплики с пропуском.",
   "hint": "Вопрос-разрешение: *Can I / Can we* + глагол? Запрет — *can't*. В ответе повторяем can: *you can / you can't*.",
   "items": [
    {
     "names": [
      "Alex",
      "Mum"
     ],
     "scene": "Алекс хочет поехать на велосипеде к другу.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, ___ ride my bike to Sam's house?",
       "opts": [
        {
         "t": "can I",
         "ok": true,
         "why": "Спрашиваем разрешения — *can I* + глагол: «можно мне…?»"
        },
        {
         "t": "I can",
         "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
        },
        {
         "t": "can I to",
         "why": "После can глагол идёт без *to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you ___. But be careful!",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Вопрос с can — и ответ с can: *Yes, you can.*"
        },
        {
         "t": "do",
         "why": "Вопрос с can — и в ответе can: *Yes, you can.*"
        },
        {
         "t": "are",
         "why": "Вопрос с can — и в ответе can: *Yes, you can.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "___ ride on the pavement? The road is very busy.",
       "opts": [
        {
         "t": "Can I",
         "ok": true,
         "why": "Спрашиваем разрешения — *Can I* + глагол?"
        },
        {
         "t": "Do I can",
         "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
        },
        {
         "t": "I can",
         "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, you ___. The pavement is for people on foot. Use the cycle lane.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Запрет: *No, you can't* — «нет, нельзя»."
        },
        {
         "t": "don't",
         "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
        },
        {
         "t": "aren't",
         "why": "Вопрос с can — и в ответе can: *No, you can't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And ___ stay at Sam's for dinner?",
       "opts": [
        {
         "t": "can I",
         "ok": true,
         "why": "Спрашиваем разрешения — *can I* + глагол: «можно мне остаться…?»"
        },
        {
         "t": "can I to",
         "why": "После can глагол идёт без *to*."
        },
        {
         "t": "do I can",
         "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, of course. But be home at eight!"
      }
     ],
     "why": "Можно мне? — *Can I + глагол?* Ответ: *Yes, you can. / No, you can't.*",
     "retry": {
      "names": [
       "Lily",
       "Dad"
      ],
      "scene": "Лили с папой едут на машине в город.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, ___ sit in the front seat?",
        "opts": [
         {
          "t": "can I",
          "ok": true,
          "why": "Спрашиваем разрешения — *can I* + глагол: «можно мне сесть…?»"
         },
         {
          "t": "I can",
          "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
         },
         {
          "t": "do I can",
          "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, you ___. You're only eleven.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Запрет: *No, you can't* — «нет, нельзя»."
         },
         {
          "t": "don't",
          "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
         },
         {
          "t": "aren't",
          "why": "Вопрос с can — и в ответе can: *No, you can't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. Look! The shop is over there. ___ turn left here?",
        "opts": [
         {
          "t": "Can we",
          "ok": true,
          "why": "Спрашиваем разрешения — *Can we* + глагол: «нам можно…?»"
         },
         {
          "t": "We can",
          "why": "Так получится утверждение «мы можем». В вопросе *Can* стоит первым."
         },
         {
          "t": "Do we can",
          "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we ___. Look at the sign: NO LEFT TURN.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Папа говорит про себя и Лили — «нам нельзя»: *No, we can't.*"
         },
         {
          "t": "don't",
          "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
         },
         {
          "t": "aren't",
          "why": "Вопрос с can — и в ответе can: *No, we can't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "And ___ open the window? It's hot.",
        "opts": [
         {
          "t": "can I",
          "ok": true,
          "why": "Спрашиваем разрешения — *can I* + глагол: «можно мне открыть…?»"
         },
         {
          "t": "can I to",
          "why": "После can глагол идёт без *to*."
         },
         {
          "t": "I can",
          "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you can."
       }
      ],
      "why": "Можно? — *Can I / Can we + глагол?* Ответ с can: *No, you can't. / No, we can't.*"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Can или can't?",
   "say": "Впиши одно слово.",
   "hint": "Разрешено — *can*, запрещено — *can't*. Спрашиваем разрешения — *Can I / Can we…?*",
   "items": [
    {
     "q": "Look at the sign: NO CYCLING. You ___ ride your bike here.",
     "answers": [
      "can't",
      "cannot"
     ],
     "why": "Знак запрещает: *You can't ride your bike here* — здесь нельзя.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "Это запрет, значит нужно «нельзя» — *can't*."
      },
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
      }
     ],
     "other": "Знак запрещает. Впиши can или can't.",
     "retry": {
      "q": "NO PARKING. Sorry, you ___ park your car here.",
      "answers": [
       "can't",
       "cannot"
      ],
      "why": "Знак запрещает: *You can't park here* — здесь нельзя.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "Это запрет, значит нужно «нельзя» — *can't*."
       },
       {
        "a": [
         "don't",
         "do not"
        ],
        "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
       }
      ],
      "other": "Знак запрещает. Впиши can или can't."
     }
    },
    {
     "q": "— ___ I use your phone, please? — Yes, of course.",
     "answers": [
      "Can",
      "Could",
      "May"
     ],
     "why": "Спрашиваем разрешения: *Can I use…?* — «Можно мне…?»",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
      },
      {
       "a": [
        "Can't"
       ],
       "why": "Просим разрешения — *Can I…?* без отрицания."
      }
     ],
     "other": "Впиши слово, с которого начинается просьба о разрешении.",
     "retry": {
      "q": "— ___ we watch a film tonight? — Yes, you can.",
      "answers": [
       "Can",
       "Could",
       "May"
      ],
      "why": "Спрашиваем разрешения: *Can we watch…?* — «Можно нам…?»",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
       },
       {
        "a": [
         "Can't"
        ],
        "why": "Просим разрешения — *Can we…?* без отрицания."
       }
      ],
      "other": "Впиши слово, с которого начинается просьба о разрешении."
     }
    },
    {
     "q": "— Can I go to the cinema with Tom? — No, you ___. It's a school day tomorrow.",
     "answers": [
      "can't",
      "cannot"
     ],
     "why": "Ответ «нет»: *No, you can't.*",
     "wrong": [
      {
       "a": [
        "don't",
        "do not"
       ],
       "why": "Вопрос с can — и в ответе can: *No, you can't.*"
      },
      {
       "a": [
        "can"
       ],
       "why": "Ответ начинается с No — значит «нельзя»: *can't*."
      }
     ],
     "other": "Краткий ответ: No, you + одно слово.",
     "retry": {
      "q": "— Can we play in the garden? — Yes, you ___. It's sunny!",
      "answers": [
       "can"
      ],
      "why": "Ответ «да»: *Yes, you can.*",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "Вопрос с can — и в ответе can: *Yes, you can.*"
       },
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "Ответ начинается с Yes — значит «можно»: *can*."
       }
      ],
      "other": "Краткий ответ: Yes, you + одно слово."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку.",
   "hint": "Вопрос-разрешение начинается с *Can*. Запрет: *You can't* + глагол. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Можно мне покататься на скейте в парке?",
     "words": [
      "can",
      "I",
      "skateboard",
      "in",
      "the",
      "park"
     ],
     "extra": [
      "to"
     ],
     "answer": "Can I skateboard in the park?",
     "why": "Просим разрешения: *Can I + глагол?*",
     "wrong": [
      {
       "a": "I can skateboard in the park",
       "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
      }
     ],
     "extraWhy": {
      "to": "После can глагол идёт без *to*."
     },
     "retry": {
      "ru": "Можно нам поиграть на компьютере?",
      "words": [
       "can",
       "we",
       "play",
       "on",
       "the",
       "computer"
      ],
      "extra": [
       "to"
      ],
      "answer": "Can we play on the computer?",
      "why": "Просим разрешения: *Can we + глагол?*",
      "wrong": [
       {
        "a": "we can play on the computer",
        "why": "Получилось утверждение «мы можем». В вопросе *Can* стоит первым."
       }
      ],
      "extraWhy": {
       "to": "После can глагол идёт без *to*."
      }
     }
    },
    {
     "ru": "Здесь нельзя поворачивать направо.",
     "words": [
      "you",
      "can't",
      "turn",
      "right",
      "here"
     ],
     "extra": [
      "don't"
     ],
     "answer": "You can't turn right here.",
     "why": "Запрет: *You can't + глагол.*",
     "extraWhy": {
      "don't": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
     },
     "retry": {
      "ru": "Здесь нельзя парковаться.",
      "words": [
       "you",
       "can't",
       "park",
       "here"
      ],
      "extra": [
       "don't"
      ],
      "answer": "You can't park here.",
      "why": "Запрет: *You can't + глагол.*",
      "extraWhy": {
       "don't": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Спроси и запрети",
   "say": "Напиши предложение целиком.",
   "hint": "Разрешение: *Can I / Can we + глагол?* Запрет: *You can't + глагол*. После can — без to.",
   "items": [
    {
     "src": "I want to go to the park with Ann.",
     "task": "Спроси у мамы разрешения. Начни с Can I.",
     "answers": [
      "Can I go to the park with Ann?",
      "Can I go to the park with Ann, please?"
     ],
     "why": "Просим разрешения: *Can I + глагол?* — *Can I go to the park with Ann?*",
     "wrong": [
      {
       "a": [
        "Can I to go to the park with Ann?"
       ],
       "why": "После can глагол идёт без *to*."
      },
      {
       "a": [
        "Do I can go to the park with Ann?"
       ],
       "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
      },
      {
       "a": [
        "I can go to the park with Ann?"
       ],
       "why": "Так получится утверждение «я могу». В вопросе *can* стоит первым: *Can I …?*"
      }
     ],
     "other": "Начни с Can I, затем глагол без to и остальные слова.",
     "retry": {
      "src": "We want to play football in the garden.",
      "task": "Спроси у папы разрешения. Начни с Can we.",
      "answers": [
       "Can we play football in the garden?",
       "Can we play football in the garden, please?"
      ],
      "why": "Просим разрешения: *Can we + глагол?* — *Can we play football in the garden?*",
      "wrong": [
       {
        "a": [
         "Can we to play football in the garden?"
        ],
        "why": "После can глагол идёт без *to*."
       },
       {
        "a": [
         "Do we can play football in the garden?"
        ],
        "why": "С can вопрос строится без do: *Can* просто встаёт в начало."
       },
       {
        "a": [
         "We can play football in the garden?"
        ],
        "why": "В вопросе *Can* стоит первым: *Can we…?*"
       }
      ],
      "other": "Начни с Can we, затем глагол без to и остальные слова."
     }
    },
    {
     "src": "Don't ride your bike on the pavement!",
     "task": "Скажи то же самое через can't. Начни с You.",
     "answers": [
      "You can't ride your bike on the pavement.",
      "You cannot ride your bike on the pavement."
     ],
     "why": "Запрет: *You can't + глагол* — *You can't ride your bike on the pavement.*",
     "wrong": [
      {
       "a": [
        "You don't can ride your bike on the pavement.",
        "You don't ride your bike on the pavement."
       ],
       "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
      },
      {
       "a": [
        "You can't to ride your bike on the pavement."
       ],
       "why": "После can глагол идёт без *to*."
      },
      {
       "a": [
        "You can't rides your bike on the pavement."
       ],
       "why": "После can / can't глагол в начальной форме, без -s."
      }
     ],
     "other": "Начни с You can't, затем глагол и остальные слова.",
     "retry": {
      "src": "Don't park your car here!",
      "task": "Скажи то же самое через can't. Начни с You.",
      "answers": [
       "You can't park your car here.",
       "You cannot park your car here."
      ],
      "why": "Запрет: *You can't + глагол* — *You can't park your car here.*",
      "wrong": [
       {
        "a": [
         "You don't can park your car here.",
         "You don't park your car here."
        ],
        "why": "Запрет с can — *can't*: «нельзя». don't здесь не подходит."
       },
       {
        "a": [
         "You can't to park your car here."
        ],
        "why": "После can глагол идёт без *to*."
       },
       {
        "a": [
         "You can't parks your car here."
        ],
        "why": "После can / can't глагол в начальной форме, без -s."
       }
      ],
      "other": "Начни с You can't, затем глагол и остальные слова."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Can I…? / You can't… — разрешение и запрет. Но can бывает и «умею».",
   "items": [
    {
     "q": "В трёх фразах спрашивают разрешения. Какая лишняя?",
     "cards": [
      {
       "t": "Can I go out?",
       "why": "«Можно мне погулять?» — просят разрешения. Подходит."
      },
      {
       "t": "Can we sit here?",
       "why": "«Можно нам здесь сесть?» — просят разрешения. Подходит."
      },
      {
       "t": "Can I use your bike?",
       "why": "«Можно мне взять твой велосипед?» — просят разрешения. Подходит."
      },
      {
       "t": "I can ride a horse.",
       "ok": true,
       "why": "Здесь can — «умею»: «Я умею ездить верхом». Это не просьба о разрешении — лишнее."
      }
     ],
     "why": "Can I…? / Can we…? — просьба о разрешении. I can ride — умение.",
     "retry": {
      "q": "В трёх фразах — запрет. Какая лишняя?",
      "cards": [
       {
        "t": "You can't park here.",
        "why": "«Здесь нельзя парковаться» — запрет. Подходит."
       },
       {
        "t": "You can't turn left here.",
        "why": "«Здесь нельзя поворачивать налево» — запрет. Подходит."
       },
       {
        "t": "Cars can't go into this street.",
        "why": "«Машинам нельзя заезжать на эту улицу» — запрет. Подходит."
       },
       {
        "t": "I can't swim.",
        "ok": true,
        "why": "Здесь can't — «не умею»: «Я не умею плавать». Это не запрет — лишнее."
       }
      ],
      "why": "You can't… — запрет, «нельзя». I can't swim — «не умею»."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь: *can* в начале вопроса, после can / can't — глагол без to и без -s, без do; в ответе — *you can / you can't*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "Can I to open the window?",
       "ok": false,
       "why": "После can глагол без to: *Can I open the window?*",
       "brief": "без to."
      },
      {
       "s": "You can't park here.",
       "ok": true,
       "why": "Верно: запрет — *can't* + глагол.",
       "brief": "верно."
      },
      {
       "s": "— Can I go out? — Yes, you can.",
       "ok": true,
       "why": "Верно: «можно мне?» — «тебе можно».",
       "brief": "верно."
      },
      {
       "s": "Do we can play here?",
       "ok": false,
       "why": "Без do: *Can we play here?*",
       "brief": "без do."
      },
      {
       "s": "— Can I sit here? — No, I can't.",
       "ok": false,
       "why": "Отвечаем про собеседника: *No, you can't.*",
       "brief": "you can't."
      },
      {
       "s": "Can we skateboard in the park?",
       "ok": true,
       "why": "Верно: *Can we + глагол?*",
       "brief": "верно."
      }
     ],
     "why": "Can I open…? You can't park here. — Can I sit here? — No, you can't.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "Can I use your computer?",
        "ok": true,
        "why": "Верно: *Can I + глагол?*",
        "brief": "верно."
       },
       {
        "s": "You can't rides your bike here.",
        "ok": false,
        "why": "После can't глагол без -s: *You can't ride your bike here.*",
        "brief": "без -s."
       },
       {
        "s": "Do I can go to the party?",
        "ok": false,
        "why": "Без do: *Can I go to the party?*",
        "brief": "без do."
       },
       {
        "s": "— Can we swim here? — No, you can't.",
        "ok": true,
        "why": "Верно: «можно нам?» — «вам нельзя».",
        "brief": "верно."
       },
       {
        "s": "Cars can't turn right here.",
        "ok": true,
        "why": "Верно: запрет — *can't* + глагол.",
        "brief": "верно."
       },
       {
        "s": "— Can I go? — Yes, I can.",
        "ok": false,
        "why": "Отвечаем про собеседника: *Yes, you can.*",
        "brief": "you can."
       }
      ],
      "why": "Can I use…? You can't ride… — Can I go? — Yes, you can."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "После can — глагол в начальной форме. На вопрос «Can I…?» отвечаем про собеседника: *you*.",
   "items": [
    {
     "s": "Can I goes to the shop with Dad?",
     "bad": 2,
     "fix": [
      "go"
     ],
     "opts": [
      "go",
      "going",
      "to go"
     ],
     "why": "После can — глагол в начальной форме: *Can I go…?*",
     "wrong": [
      {
       "a": [
        "going"
       ],
       "why": "После can не бывает -ing: *Can I go…?*"
      },
      {
       "a": [
        "to go"
       ],
       "why": "После can глагол идёт без *to*."
      }
     ],
     "pick": {
      "0": "*Can* в начале — верно: так просят разрешения. Ошибка в другом слове."
     },
     "retry": {
      "s": "Can we plays on the computer, please?",
      "bad": 2,
      "fix": [
       "play"
      ],
      "opts": [
       "play",
       "playing",
       "to play"
      ],
      "why": "После can — глагол в начальной форме: *Can we play…?*",
      "wrong": [
       {
        "a": [
         "playing"
        ],
        "why": "После can не бывает -ing: *Can we play…?*"
       },
       {
        "a": [
         "to play"
        ],
        "why": "После can глагол идёт без *to*."
       }
      ],
      "pick": {
       "0": "*Can* в начале — верно: так просят разрешения. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "— Can I ride my bike here? — No, I can't.",
     "bad": 9,
     "fix": [
      "you"
     ],
     "opts": [
      "you",
      "he",
      "she"
     ],
     "why": "Спросили «можно мне?» — отвечаем «тебе нельзя»: *No, you can't.*",
     "wrong": [
      {
       "a": [
        "he"
       ],
       "why": "Спросили «можно мне?» — отвечаем про собеседника: «тебе можно» — *you can* / *you can't*."
      },
      {
       "a": [
        "she"
       ],
       "why": "Спросили «можно мне?» — отвечаем про собеседника: «тебе можно» — *you can* / *you can't*."
      }
     ],
     "pick": {
      "2": "Здесь *I* верно: человек спрашивает про себя — «можно мне?». Ошибка — в ответе."
     },
     "retry": {
      "s": "— Can I sit in the front seat? — Yes, I can.",
      "bad": 10,
      "fix": [
       "you"
      ],
      "opts": [
       "you",
       "he",
       "she"
      ],
      "why": "Спросили «можно мне?» — отвечаем «тебе можно»: *Yes, you can.*",
      "wrong": [
       {
        "a": [
         "he"
        ],
        "why": "Спросили «можно мне?» — отвечаем про собеседника: «тебе можно» — *you can* / *you can't*."
       },
       {
        "a": [
         "she"
        ],
        "why": "Спросили «можно мне?» — отвечаем про собеседника: «тебе можно» — *you can* / *you can't*."
       }
      ],
      "pick": {
       "2": "Здесь *I* верно: человек спрашивает про себя — «можно мне?». Ошибка — в ответе."
      }
     }
    }
   ]
  }
 ]
};
