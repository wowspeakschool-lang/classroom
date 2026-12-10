/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-could-was-able-to",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "can/could (ability past)",
 "title": "could, couldn't, was / were able to: I could swim at five. I was able to finish the test.",
 "memo": {
  "rule": "Умел в прошлом — {b:could}. Смог один раз, в конкретной ситуации — {o:was / were able to}. Не мог, не смог — {r:couldn't} или {r:wasn't able to}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "*умел вообще*",
     "I {b:could} swim when I was five.\nЯ умел плавать в пять лет."
    ],
    [
     "*смог один раз*",
     "The exam was hard, but I {o:was able to} finish it.\nЭкзамен был трудный, но я смог его закончить."
    ],
    [
     "*не умел, не смог*",
     "She {r:couldn't} read at three.\nОна не умела читать в три года.\nWe {r:couldn't} (= {r:weren't able to}) open the door.\nМы не смогли открыть дверь."
    ]
   ]
  },
  "tables": [
   {
    "title": "was или were",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "*I, he, she, it*",
      "He {o:was able to} fix the laptop.\nОн смог починить ноутбук."
     ],
     [
      "*you, we, they*",
      "They {o:were able to} find the hotel.\nОни смогли найти гостиницу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "The test was hard, but I could pass it.",
    "good": "The test was hard, but I was able to pass it.",
    "why": "Смог один раз — *was able to*."
   },
   {
    "bad": "He could to read at four.",
    "good": "He could read at four.",
    "why": "После could — без to."
   },
   {
    "bad": "They was able to win.",
    "good": "They were able to win.",
    "why": "they → *were* able to."
   }
  ],
  "remember": "В отрицании подходят оба: {r:couldn't} = {r:wasn't able to}. В утверждении про *один случай* — только {o:was / were able to}.",
  "note": "{b:can} — умею сейчас: I can swim. {b:could} — умел раньше: I could swim at five.",
  "examples": [
   {
    "en": "My grandad could speak three languages when he was young.",
    "ru": "Мой дедушка в молодости говорил на трёх языках."
   },
   {
    "en": "The Internet was down, but we were able to finish the project.",
    "ru": "Интернет не работал, но мы смогли закончить проект."
   },
   {
    "en": "I couldn't answer the last question in the test.",
    "ru": "Я не смог ответить на последний вопрос теста."
   },
   {
    "en": "She wasn't able to come to school yesterday.",
    "ru": "Вчера она не смогла прийти в школу."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Умел вообще или смог один раз?",
   "hint": "Умел вообще (в детстве, когда был молодым) — could. Смог в одной конкретной ситуации, справился — was / were able to.",
   "items": [
    {
     "cols": [
      "Умел вообще: could",
      "Смог один раз: was / were able to"
     ],
     "cards": [
      {
       "t": "Mozart ___ play the piano at the age of five.",
       "c": 0,
       "why": "Умел вообще, в детстве — *could*."
      },
      {
       "t": "My grandad ___ run very fast when he was young.",
       "c": 0,
       "why": "Умел вообще, в молодости — *could*."
      },
      {
       "t": "At primary school I ___ read faster than my friends.",
       "c": 0,
       "why": "Умел вообще, в начальной школе — *could*."
      },
      {
       "t": "The exam was hard, but Kate ___ finish it in time.",
       "c": 1,
       "why": "Один экзамен, справилась — *was able to*."
      },
      {
       "t": "The door was locked, but we ___ climb in through the window.",
       "c": 1,
       "why": "Один случай, смогли — *were able to*."
      },
      {
       "t": "After three hours the firefighters ___ put out the fire.",
       "c": 1,
       "why": "Один пожар, справились — *were able to*."
      }
     ],
     "why": "could — умел вообще; was / were able to — смог в одной ситуации.",
     "retry": {
      "cols": [
       "Умел вообще: could",
       "Смог один раз: was / were able to"
      ],
      "cards": [
       {
        "t": "My mum ___ speak French when she was a student.",
        "c": 0,
        "why": "Умела вообще, в студенчестве — *could*."
       },
       {
        "t": "As a child, Tom ___ draw really well.",
        "c": 0,
        "why": "Умел вообще, в детстве — *could*."
       },
       {
        "t": "Our old dog ___ catch a ball in the air.",
        "c": 0,
        "why": "Умел вообще — *could*."
       },
       {
        "t": "It was snowing, but we ___ get home before dark.",
        "c": 1,
        "why": "Один случай, смогли — *were able to*."
       },
       {
        "t": "My laptop broke, but I ___ save my essay.",
        "c": 1,
        "why": "Один случай, справился — *was able to*."
       },
       {
        "t": "The question was tricky, but Ann ___ answer it.",
        "c": 1,
        "why": "Один вопрос, справилась — *was able to*."
       }
      ],
      "why": "could — умел вообще; was / were able to — смог в одной ситуации."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Умел вообще — could. Смог один раз — was / were able to. Не мог, не смог — couldn't.",
   "items": [
    {
     "q": "When I was six, I ___ ride a bike.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "Умел в прошлом — *could*."
      },
      {
       "t": "can",
       "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
      },
      {
       "t": "could to",
       "why": "После could — глагол без to."
      }
     ],
     "retry": {
      "q": "My grandma ___ speak French when she was young.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "Умела в прошлом — *could*."
       },
       {
        "t": "can",
        "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
       },
       {
        "t": "could to",
        "why": "После could — глагол без to."
       }
      ]
     }
    },
    {
     "q": "The test was very difficult, but Tom ___ get a good mark.",
     "opts": [
      {
       "t": "was able to",
       "ok": true,
       "why": "Один тест, справился — *was able to*."
      },
      {
       "t": "could",
       "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
      },
      {
       "t": "were able to",
       "why": "Tom — он: *was* able to."
      }
     ],
     "retry": {
      "q": "The printer was broken, but we ___ print our project at the library.",
      "opts": [
       {
        "t": "were able to",
        "ok": true,
        "why": "Один случай, справились — *were able to*."
       },
       {
        "t": "could",
        "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
       },
       {
        "t": "was able to",
        "why": "we — *were* able to."
       }
      ]
     }
    },
    {
     "q": "I ___ open the file — my computer wasn't working.",
     "opts": [
      {
       "t": "couldn't",
       "ok": true,
       "why": "Не смог в прошлом — *couldn't* (= wasn't able to)."
      },
      {
       "t": "can't",
       "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
      },
      {
       "t": "didn't can",
       "why": "Так не говорят. Отрицание — *couldn't*."
      }
     ],
     "retry": {
      "q": "Sam ___ come to the lesson yesterday — he was ill.",
      "opts": [
       {
        "t": "couldn't",
        "ok": true,
        "why": "Не смог в прошлом — *couldn't* (= wasn't able to)."
       },
       {
        "t": "can't",
        "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
       },
       {
        "t": "didn't can",
        "why": "Так не говорят. Отрицание — *couldn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Дедушкина школа",
   "hint": "Умел вообще — could. Смог один раз — was able to. Не смог — couldn't.",
   "items": [
    {
     "names": [
      "Tim",
      "Grandpa"
     ],
     "scene": "Тим расспрашивает дедушку, каким тот был в школе.",
     "lines": [
      {
       "who": 0,
       "t": "Grandpa, ___ you use a computer when you were at school?",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Вопрос о прошлом — *Could* you…?"
        },
        {
         "t": "can",
         "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, we didn't have computers! But I ___ add up big numbers in my head.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Умел вообще — *could*."
        },
        {
         "t": "can",
         "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
        },
        {
         "t": "was able",
         "why": "Пропало *to*. Да и это «умел вообще» — *could*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Did you pass all your exams?"
      },
      {
       "who": 1,
       "t": "Yes. The maths exam was terribly hard, but I ___ get top marks.",
       "opts": [
        {
         "t": "was able to",
         "ok": true,
         "why": "Один экзамен, справился — *was able to*."
        },
        {
         "t": "could",
         "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
        },
        {
         "t": "were able to",
         "why": "I — *was* able to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you ever miss an exam?"
      },
      {
       "who": 1,
       "t": "Once. I was ill, so I ___ go to the history exam.",
       "opts": [
        {
         "t": "couldn't",
         "ok": true,
         "why": "Не смог — *couldn't*."
        },
        {
         "t": "can't",
         "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
        },
        {
         "t": "wasn't able",
         "why": "Пропало *to*: wasn't able *to* go. Или просто *couldn't*."
        }
       ]
      }
     ],
     "why": "Could you use…?; I could add up (умел); I was able to get (смог один раз); I couldn't go (не смог).",
     "retry": {
      "names": [
       "Ella",
       "Max"
      ],
      "scene": "Макс рассказывает Элле, как отправлял проект учителю.",
      "lines": [
       {
        "who": 0,
        "t": "Did you send your project to Mr Green?"
       },
       {
        "who": 1,
        "t": "Yes, but it wasn't easy. The Internet stopped working, and I ___ log on for hours.",
        "opts": [
         {
          "t": "couldn't",
          "ok": true,
          "why": "Не мог — *couldn't*."
         },
         {
          "t": "can't",
          "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
         },
         {
          "t": "didn't could",
          "why": "Так не говорят. Отрицание — *couldn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! What did you do?"
       },
       {
        "who": 1,
        "t": "My dad fixed the router, so in the end I ___ send it at midnight.",
        "opts": [
         {
          "t": "was able to",
          "ok": true,
          "why": "Один случай, справился — *was able to*."
         },
         {
          "t": "could",
          "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
         },
         {
          "t": "can",
          "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! I'm terrible with computers."
       },
       {
        "who": 1,
        "t": "Really? When I was seven, I ___ already type quite fast.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Умел вообще — *could*."
         },
         {
          "t": "can",
          "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
         },
         {
          "t": "could to",
          "why": "После could — глагол без to."
         }
        ]
       }
      ],
      "why": "I couldn't log on (не мог); I was able to send it (смог один раз); I could type (умел)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши форму",
   "say": "Впиши форму по подсказке в скобках.",
   "hint": "умел — could; смогли (один раз) — were / was able to; не умел, не смог — couldn't.",
   "items": [
    {
     "q": "The door was locked, but the firefighters ___ (смогли) get into the house.",
     "answers": [
      "were able to"
     ],
     "why": "Один случай, справились — *were able to*; firefighters — они: were.",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
      },
      {
       "a": [
        "was able to"
       ],
       "why": "firefighters — они: *were* able to."
      },
      {
       "a": [
        "were able"
       ],
       "why": "Пропало *to*: were able to."
      }
     ],
     "other": "Нужно три слова: were able to.",
     "retry": {
      "q": "It was snowing, but we ___ (смогли) reach the village before dark.",
      "answers": [
       "were able to"
      ],
      "why": "Один случай, справились — *were able to*; we — were.",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
       },
       {
        "a": [
         "was able to"
        ],
        "why": "we — *were* able to."
       },
       {
        "a": [
         "were able"
        ],
        "why": "Пропало *to*: were able to."
       }
      ],
      "other": "Нужно три слова: were able to."
     }
    },
    {
     "q": "My little brother ___ (не умел) read when he was four.",
     "answers": [
      "couldn't",
      "could not",
      "wasn't able to",
      "was not able to"
     ],
     "why": "Не умел в прошлом — *couldn't* (или wasn't able to).",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot",
        "can not"
       ],
       "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
      },
      {
       "a": [
        "didn't can",
        "don't can"
       ],
       "why": "Так не говорят. Нужно *couldn't*."
      }
     ],
     "other": "Нужно отрицание could.",
     "retry": {
      "q": "I ___ (не смог) answer the last question in the test.",
      "answers": [
       "couldn't",
       "could not",
       "wasn't able to",
       "was not able to"
      ],
      "why": "Не смог — *couldn't* (или wasn't able to).",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot",
         "can not"
        ],
        "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
       },
       {
        "a": [
         "didn't can",
         "don't can"
        ],
        "why": "Так не говорят. Нужно *couldn't*."
       }
      ],
      "other": "Нужно отрицание could."
     }
    },
    {
     "q": "At the age of ten, Mozart ___ (умел) play several instruments.",
     "answers": [
      "could",
      "was able to"
     ],
     "why": "Умел вообще — *could*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
      },
      {
       "a": [
        "could to"
       ],
       "why": "После could — глагол без to."
      },
      {
       "a": [
        "were able to"
       ],
       "why": "Mozart — он: was. А лучше всего здесь *could*."
      }
     ],
     "other": "Нужно одно слово.",
     "retry": {
      "q": "When she was five, my sister ___ (умела) swim.",
      "answers": [
       "could",
       "was able to"
      ],
      "why": "Умела вообще — *could*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
       },
       {
        "a": [
         "could to"
        ],
        "why": "После could — глагол без to."
       },
       {
        "a": [
         "were able to"
        ],
        "why": "my sister — она: was. А лучше всего здесь *could*."
       }
      ],
      "other": "Нужно одно слово."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "could — умел вообще; was / were able to — смог в одном случае.",
   "items": [
    {
     "q": "Три фразы — про то, что человек умел вообще, одна — про один случай. Какая лишняя?",
     "cards": [
      {
       "t": "was able to win the final",
       "ok": true,
       "why": "Это один случай — один финал: *was able to*."
      },
      {
       "t": "could ski at the age of six",
       "why": "Умел вообще, в детстве — *could*."
      },
      {
       "t": "could speak two languages as a child",
       "why": "Умел вообще — *could*."
      },
      {
       "t": "could play chess when he was five",
       "why": "Умел вообще — *could*."
      }
     ],
     "why": "could — умения вообще; was able to win the final — один случай.",
     "retry": {
      "q": "Три фразы — про то, что человек умел вообще, одна — про один случай. Какая лишняя?",
      "cards": [
       {
        "t": "were able to find the hotel in the end",
        "ok": true,
        "why": "Это один случай — нашли одну гостиницу: *were able to*."
       },
       {
        "t": "could read at the age of four",
        "why": "Умел вообще — *could*."
       },
       {
        "t": "could run fast when he was young",
        "why": "Умел вообще — *could*."
       },
       {
        "t": "could draw well as a child",
        "why": "Умел вообще — *could*."
       }
      ],
      "why": "could — умения вообще; were able to find the hotel — один случай."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши по-другому",
   "say": "Напиши предложение целиком.",
   "hint": "managed to (справился, смог один раз) = was / were able to. wasn't able to = couldn't.",
   "items": [
    {
     "src": "I managed to finish the test on time.",
     "task": "Перепиши с was / were able to.",
     "answers": [
      "I was able to finish the test on time."
     ],
     "why": "managed to = смог один раз → *was able to*.",
     "wrong": [
      {
       "a": [
        "I could finish the test on time."
       ],
       "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
      },
      {
       "a": [
        "I were able to finish the test on time."
       ],
       "why": "I / he / she / it → *was* able to; you / we / they → *were* able to."
      }
     ],
     "other": "Замени managed to на was able to.",
     "retry": {
      "src": "He managed to fix his laptop.",
      "task": "Перепиши с was / were able to.",
      "answers": [
       "He was able to fix his laptop."
      ],
      "why": "managed to = смог один раз → *was able to*.",
      "wrong": [
       {
        "a": [
         "He could fix his laptop."
        ],
        "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
       },
       {
        "a": [
         "He were able to fix his laptop."
        ],
        "why": "I / he / she / it → *was* able to; you / we / they → *were* able to."
       }
      ],
      "other": "Замени managed to на was able to."
     }
    },
    {
     "src": "We managed to find the museum in the end.",
     "task": "Перепиши с was / were able to.",
     "answers": [
      "We were able to find the museum in the end."
     ],
     "why": "managed to = смогли один раз; we → *were able to*.",
     "wrong": [
      {
       "a": [
        "We could find the museum in the end."
       ],
       "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
      },
      {
       "a": [
        "We was able to find the museum in the end."
       ],
       "why": "I / he / she / it → *was* able to; you / we / they → *were* able to."
      }
     ],
     "other": "Замени managed to на were able to.",
     "retry": {
      "src": "They managed to catch the last bus.",
      "task": "Перепиши с was / were able to.",
      "answers": [
       "They were able to catch the last bus."
      ],
      "why": "managed to = смогли один раз; they → *were able to*.",
      "wrong": [
       {
        "a": [
         "They could catch the last bus."
        ],
        "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
       },
       {
        "a": [
         "They was able to catch the last bus."
        ],
        "why": "I / he / she / it → *was* able to; you / we / they → *were* able to."
       }
      ],
      "other": "Замени managed to на were able to."
     }
    },
    {
     "src": "She wasn't able to answer the question.",
     "task": "Перепиши с couldn't.",
     "answers": [
      "She couldn't answer the question.",
      "She could not answer the question."
     ],
     "why": "wasn't able to = *couldn't*.",
     "wrong": [
      {
       "a": [
        "She can't answer the question."
       ],
       "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
      },
      {
       "a": [
        "She couldn't to answer the question."
       ],
       "why": "После could — глагол без to."
      }
     ],
     "other": "Замени wasn't able to на couldn't.",
     "retry": {
      "src": "We weren't able to hear the teacher.",
      "task": "Перепиши с couldn't.",
      "answers": [
       "We couldn't hear the teacher.",
       "We could not hear the teacher."
      ],
      "why": "weren't able to = *couldn't*.",
      "wrong": [
       {
        "a": [
         "We can't hear the teacher."
        ],
        "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
       },
       {
        "a": [
         "We couldn't to hear the teacher."
        ],
        "why": "После could — глагол без to."
       }
      ],
      "other": "Замени weren't able to на couldn't."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Умел вообще — could. Смог один раз — was / were able to. Не смог — couldn't или wasn't able to.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "could — умел; was / were able to — смог один раз; couldn't = wasn't able to.",
     "rows": [
      {
       "s": "When I was five, I could swim.",
       "ok": true,
       "why": "Умел вообще — could. Всё верно.",
       "brief": "could — умел."
      },
      {
       "s": "The exam was hard, but I could pass it.",
       "ok": false,
       "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could. Правильно: …but I *was able to* pass it.",
       "brief": "Нужно was able to."
      },
      {
       "s": "We weren't able to open the window.",
       "ok": true,
       "why": "Не смогли — weren't able to. Всё верно.",
       "brief": "weren't able to."
      },
      {
       "s": "They was able to win the match.",
       "ok": false,
       "why": "I / he / she / it → *was* able to; you / we / they → *were* able to. Правильно: They *were* able to win.",
       "brief": "Нужно were."
      },
      {
       "s": "He couldn't come to school yesterday.",
       "ok": true,
       "why": "Не смог — couldn't. Всё верно.",
       "brief": "couldn't come."
      },
      {
       "s": "She could to read at four.",
       "ok": false,
       "why": "После could — глагол без to. Правильно: She could *read* at four.",
       "brief": "Нужно could read."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "could — умел; was / were able to — смог один раз; couldn't = wasn't able to.",
      "rows": [
       {
        "s": "My grandma could dance very well when she was young.",
        "ok": true,
        "why": "Умела вообще — could. Всё верно.",
        "brief": "could — умела."
       },
       {
        "s": "The road was closed, but we could get home.",
        "ok": false,
        "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could. Правильно: …but we *were able to* get home.",
        "brief": "Нужно were able to."
       },
       {
        "s": "I couldn't find my keys this morning.",
        "ok": true,
        "why": "Не смог — couldn't. Всё верно.",
        "brief": "couldn't find."
       },
       {
        "s": "Sam were able to finish the essay.",
        "ok": false,
        "why": "I / he / she / it → *was* able to; you / we / they → *were* able to. Правильно: Sam *was* able to finish.",
        "brief": "Нужно was."
       },
       {
        "s": "The students were able to solve the problem.",
        "ok": true,
        "why": "Смогли один раз — were able to. Всё верно.",
        "brief": "were able to."
       },
       {
        "s": "Last year he can't ski.",
        "ok": false,
        "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем. Правильно: Last year he *couldn't* ski.",
        "brief": "Нужно couldn't."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где could не к месту?",
   "hint": "could — когда человек умел что-то вообще. Если речь об одном случае, когда смог справиться, нужно was / were able to.",
   "items": [
    {
     "text": "My grandad could speak three languages when he was young. Once he got lost in Paris, but he could find his hotel. He could also draw very well. One day his car broke down in the mountains, but he could repair it.",
     "ok": [
      18,
      39
     ],
     "notes": {
      "2": "Здесь could верно: дедушка *умел вообще* говорить на трёх языках.",
      "23": "Здесь could верно: дедушка *умел вообще* хорошо рисовать."
     },
     "task": "В рассказе два could стоят неправильно: там один случай, когда дедушка смог справиться. Нажми на них.",
     "why": "Один случай (нашёл гостиницу, починил машину) — was able to. Умения вообще (языки, рисование) — could.",
     "retry": {
      "text": "My sister could play the guitar at the age of eight. Last year she entered a competition, and she could win first prize. She could also sing beautifully. Once her guitar broke just before a concert, but she could fix it in time.",
      "ok": [
       19,
       38
      ],
      "notes": {
       "2": "Здесь could верно: сестра *умела вообще* играть на гитаре.",
       "24": "Здесь could верно: сестра *умела вообще* красиво петь."
      },
      "task": "В рассказе два could стоят неправильно: там один случай, когда сестра смогла справиться. Нажми на них.",
      "why": "Один случай (выиграла конкурс, починила гитару) — was able to. Умения вообще (гитара, пение) — could."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Умел — could, не умел — couldn't, смог один раз — was / were able to. Одно слово лишнее.",
   "items": [
    {
     "ru": "Мы смогли найти дорогу домой.",
     "words": [
      "We",
      "were",
      "able",
      "to",
      "find",
      "the",
      "way",
      "home"
     ],
     "answer": "We were able to find the way home.",
     "why": "Смогли один раз — *were able to* find.",
     "extra": [
      "could"
     ],
     "extraWhy": {
      "could": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
     },
     "wrong": [],
     "other": "Начни с We were able to …",
     "retry": {
      "ru": "Она смогла сдать экзамен.",
      "words": [
       "She",
       "was",
       "able",
       "to",
       "pass",
       "the",
       "exam"
      ],
      "answer": "She was able to pass the exam.",
      "why": "Смогла один раз — *was able to* pass.",
      "extra": [
       "could"
      ],
      "extraWhy": {
       "could": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could."
      },
      "wrong": [],
      "other": "Начни с She was able to …"
     }
    },
    {
     "ru": "В детстве я не умел кататься на велосипеде.",
     "words": [
      "As",
      "a",
      "child",
      "I",
      "couldn't",
      "ride",
      "a",
      "bike"
     ],
     "answer": "As a child I couldn't ride a bike.",
     "why": "Не умел в прошлом — *couldn't* ride.",
     "alt": [
      "I couldn't ride a bike as a child."
     ],
     "extra": [
      "can't"
     ],
     "extraWhy": {
      "can't": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
     },
     "wrong": [],
     "other": "Начни с As a child …",
     "retry": {
      "ru": "Мой дедушка умел играть на скрипке.",
      "words": [
       "My",
       "grandad",
       "could",
       "play",
       "the",
       "violin"
      ],
      "answer": "My grandad could play the violin.",
      "why": "Умел в прошлом — *could* play.",
      "extra": [
       "can"
      ],
      "extraWhy": {
       "can": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
      },
      "wrong": [],
      "other": "Начни с My grandad …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Смог один раз — was / were able to. I, he, she — was; we, they — were. О прошлом — couldn't, не can't.",
   "items": [
    {
     "s": "The test was hard, but I could pass it.",
     "bad": 6,
     "fix": [
      "was able to"
     ],
     "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could.",
     "wrong": [
      {
       "a": [
        "were able to"
       ],
       "why": "I — *was* able to."
      },
      {
       "a": [
        "can"
       ],
       "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
      }
     ],
     "retry": {
      "s": "The fire was big, but they could put it out.",
      "bad": 6,
      "fix": [
       "were able to"
      ],
      "why": "Здесь речь об *одном случае*, когда смог (справился) — нужно *was / were able to*, а не could.",
      "wrong": [
       {
        "a": [
         "was able to"
        ],
        "why": "they — *were* able to."
       },
       {
        "a": [
         "can"
        ],
        "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем."
       }
      ]
     }
    },
    {
     "s": "We was able to catch the train.",
     "bad": 1,
     "fix": [
      "were"
     ],
     "why": "I / he / she / it → *was* able to; you / we / they → *were* able to.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Это прошлое: we *were* able to."
      }
     ],
     "retry": {
      "s": "She were able to win the race.",
      "bad": 1,
      "fix": [
       "was"
      ],
      "why": "I / he / she / it → *was* able to; you / we / they → *were* able to.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Это прошлое: she *was* able to."
       }
      ]
     }
    },
    {
     "s": "Yesterday I can't find my phone.",
     "bad": 2,
     "fix": [
      "couldn't",
      "could not",
      "wasn't able to"
     ],
     "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем.",
     "wrong": [
      {
       "a": [
        "didn't can"
       ],
       "why": "Так не говорят. Нужно *couldn't*."
      }
     ],
     "retry": {
      "s": "Last year Ben can't swim.",
      "bad": 3,
      "fix": [
       "couldn't",
       "could not",
       "wasn't able to"
      ],
      "why": "Это прошлое — нужно *could* / *couldn't*, а can — о настоящем.",
      "wrong": [
       {
        "a": [
         "didn't can"
        ],
        "why": "Так не говорят. Нужно *couldn't*."
       }
      ]
     }
    }
   ]
  }
 ]
};
