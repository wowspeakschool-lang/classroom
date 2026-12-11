/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reported-modals-more",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Modal verbs in Reported Speech",
 "title": "Reported Speech: must → had to, needn't → didn't need to; should не меняется",
 "memo": {
  "rule": "При пересказе через *said* *must* меняется по смыслу, *needn't* превращается в *didn't need to*, а *should* остаётся как есть.",
  "table": {
   "head": [
    "Сказали",
    "Пересказываем"
   ],
   "rows": [
    [
     "*надо:*\n\"You {b:must} switch off your phones.\"",
     "The guide said we {o:had to} switch off our phones.\nГид сказал, что нам нужно выключить телефоны."
    ],
    [
     "*наверное:*\n\"It {b:must} be a signal from space.\"",
     "She said it {g:must} be a signal from space.\nОна сказала, что это, должно быть, сигнал из космоса."
    ],
    [
     "*не нужно:*\n\"You {b:needn't} reply.\"",
     "He said I {o:didn't need to} reply.\n= He said I {o:didn't have to} reply.\nОн сказал, что мне не нужно отвечать."
    ],
    [
     "*не нужно потом:*\n\"You {b:needn't} come tomorrow.\"",
     "She said I {o:wouldn't have to} come the next day.\nОна сказала, что на следующий день мне не нужно будет приходить."
    ],
    [
     "*совет:*\n\"You {b:should} learn Welsh.\"",
     "He said I {g:should} learn Welsh.\nОн сказал, что мне стоит выучить валлийский."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "He said we have to switch off our phones.",
    "good": "He said we had to switch off our phones.",
    "why": "«Надо» при пересказе — *had to*."
   },
   {
    "bad": "\"You needn't hurry.\" → She said I mustn't hurry.",
    "good": "She said I didn't need to hurry.",
    "why": "needn't — «не нужно», mustn't — «нельзя»."
   },
   {
    "bad": "\"You should rest.\" → He said I had to rest.",
    "good": "He said I should rest.",
    "why": "Совет — *should*, он не меняется."
   }
  ],
  "remember": "{b:must} «надо» → {o:had to}; {b:must} «наверное» → {g:must}. {b:needn't} → {o:didn't need to / didn't have to}, о будущем — {o:wouldn't have to}. {g:should} не меняется.",
  "note": "Чтобы понять, какое must, переведи: «нужно, обязан» → had to; «наверное, должно быть» → must.",
  "examples": [
   {
    "en": "\"You must hand in your essays on Monday.\" → The teacher said we had to hand in our essays on Monday.",
    "ru": "Учитель сказал, что нам нужно сдать сочинения в понедельник."
   },
   {
    "en": "\"That light must be a satellite.\" → Grandad said that light must be a satellite.",
    "ru": "Дедушка сказал, что этот огонёк, должно быть, спутник."
   },
   {
    "en": "\"You needn't print the letter.\" → Dad said I didn't need to print the letter.",
    "ru": "Папа сказал, что мне не нужно распечатывать письмо."
   },
   {
    "en": "\"You should talk to your parents.\" → My friend said I should talk to my parents.",
    "ru": "Друг сказал, что мне стоит поговорить с родителями."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "must «надо» → *had to*; must «наверное» → *must*; needn't → *didn't need to / didn't have to*; should — не меняется.",
   "items": [
    {
     "q": "\"You must wear a helmet,\" the instructor told us. → The instructor told us we ___ wear a helmet.",
     "opts": [
      {
       "t": "had to",
       "ok": true,
       "why": "Это обязанность («надо») → *had to*."
      },
      {
       "t": "have to",
       "why": "После *said* (в прошлом) глагол делает шаг назад: have to → *had to*."
      },
      {
       "t": "should",
       "why": "*should* — совет, а здесь обязанность: *had to*."
      }
     ],
     "retry": {
      "q": "\"You must hand in your essays on Monday,\" said Mrs Price. → Mrs Price said we ___ hand in our essays on Monday.",
      "opts": [
       {
        "t": "had to",
        "ok": true,
        "why": "Это обязанность («надо») → *had to*."
       },
       {
        "t": "have to",
        "why": "После *said* (в прошлом) глагол делает шаг назад: have to → *had to*."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно», а сказали «нужно»: *had to*."
       }
      ]
     }
    },
    {
     "q": "\"Somebody must be sending these messages,\" said Ella. → Ella said somebody ___ be sending those messages.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Это догадка («наверное, кто-то…») — *must* не меняется."
      },
      {
       "t": "had to",
       "why": "*must* в значении «наверное, должно быть» (догадка) не меняется: *must*. had to — «было нужно»."
      },
      {
       "t": "has to",
       "why": "*must* в значении «наверное, должно быть» (догадка) не меняется: *must*."
      }
     ],
     "retry": {
      "q": "\"That light must be a satellite,\" said Grandad. → Grandad said that light ___ be a satellite.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Это догадка («наверное, спутник») — *must* не меняется."
       },
       {
        "t": "had to",
        "why": "*must* в значении «наверное, должно быть» (догадка) не меняется: *must*. had to — «было нужно»."
       },
       {
        "t": "would",
        "why": "*would* — из will, а здесь догадка: *must*."
       }
      ]
     }
    },
    {
     "q": "\"You needn't print the letter,\" said Dad. → Dad said I ___ print the letter.",
     "opts": [
      {
       "t": "didn't need to",
       "ok": true,
       "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя», а needn't — «не нужно». Здесь «не нужно»: *didn't need to*."
      },
      {
       "t": "needn't to",
       "why": "После needn't to не ставят, а при пересказе нужно *didn't need to*."
      }
     ],
     "retry": {
      "q": "\"You needn't bring a dictionary,\" said the teacher. → The teacher said we ___ bring a dictionary.",
      "opts": [
       {
        "t": "didn't have to",
        "ok": true,
        "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't have to*."
       },
       {
        "t": "don't have to",
        "why": "После *said* (в прошлом) глагол делает шаг назад: *didn't have to*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя», а needn't — «не нужно». Здесь «не нужно»: *didn't have to*."
       }
      ]
     }
    },
    {
     "q": "\"You should learn some sign language,\" said Amy. → Amy said I ___ learn some sign language.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "*should* (совет) при пересказе не меняется: *should*."
      },
      {
       "t": "had to",
       "why": "Это совет, а не обязанность. Совет — *should*, и он не меняется: *should*."
      },
      {
       "t": "would",
       "why": "*would* — из will. А *should* остаётся *should*."
      }
     ],
     "retry": {
      "q": "\"You shouldn't reply to strange emails,\" said Mum. → Mum said I ___ reply to strange emails.",
      "opts": [
       {
        "t": "shouldn't",
        "ok": true,
        "why": "*should* (совет) при пересказе не меняется: *shouldn't*."
       },
       {
        "t": "didn't have to",
        "why": "*didn't have to* — «не нужно», а мама советует «не стоит»: *shouldn't*."
       },
       {
        "t": "wouldn't",
        "why": "*wouldn't* — из won't. А *shouldn't* остаётся *shouldn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняется или нет?",
   "hint": "must «надо», needn't — меняются. must «наверное» и should — остаются как есть.",
   "items": [
    {
     "cols": [
      "Меняется",
      "Не меняется"
     ],
     "why": "must «надо» → had to, needn't → didn't need to. must «наверное» и should остаются.",
     "cards": [
      {
       "t": "\"You must go now.\" (надо)",
       "c": 0,
       "why": "must «надо» → *had to*."
      },
      {
       "t": "\"We must hurry.\" (надо)",
       "c": 0,
       "why": "must «надо» → *had to*."
      },
      {
       "t": "\"You needn't wait.\"",
       "c": 0,
       "why": "needn't → *didn't need to*."
      },
      {
       "t": "\"It must be true.\" (наверное)",
       "c": 1,
       "why": "must «наверное» → *must*."
      },
      {
       "t": "\"He must be tired.\" (наверное)",
       "c": 1,
       "why": "must «наверное» → *must*."
      },
      {
       "t": "\"You should rest.\"",
       "c": 1,
       "why": "should → *should*."
      }
     ],
     "retry": {
      "cols": [
       "Меняется",
       "Не меняется"
      ],
      "why": "must «надо» → had to, needn't → didn't need to. must «наверное» и should остаются.",
      "cards": [
       {
        "t": "\"I must call Mum.\" (надо)",
        "c": 0,
        "why": "must «надо» → *had to*."
       },
       {
        "t": "\"You must listen.\" (надо)",
        "c": 0,
        "why": "must «надо» → *had to*."
       },
       {
        "t": "\"You needn't pay.\"",
        "c": 0,
        "why": "needn't → *didn't need to*."
       },
       {
        "t": "\"She must be lost.\" (наверное)",
        "c": 1,
        "why": "must «наверное» → *must*."
       },
       {
        "t": "\"That must be Tom.\" (наверное)",
        "c": 1,
        "why": "must «наверное» → *must*."
       },
       {
        "t": "\"We should ask.\"",
        "c": 1,
        "why": "should → *should*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Перескажи: впиши глагол",
   "hint": "must «надо» → *had to*; needn't → *didn't need to / didn't have to*; should — не меняется.",
   "items": [
    {
     "q": "\"You must charge your phone before the trip,\" said Mum. → Mum said I ___ (must) charge my phone before the trip.",
     "answers": [
      "had to"
     ],
     "why": "Это «надо» → *had to*.",
     "wrong": [
      {
       "a": [
        "have to",
        "has to"
       ],
       "why": "После *said* (в прошлом) глагол делает шаг назад: *had to*."
      },
      {
       "a": [
        "must"
       ],
       "why": "*must* в значении «надо» при пересказе → *had to*: *had to*."
      }
     ],
     "other": "Нужно had to.",
     "retry": {
      "q": "\"You must reply to the invitation by Friday,\" said Mr Jones. → Mr Jones said we ___ (must) reply to the invitation by Friday.",
      "answers": [
       "had to"
      ],
      "why": "Это «надо» → *had to*.",
      "wrong": [
       {
        "a": [
         "have to",
         "has to"
        ],
        "why": "После *said* (в прошлом) глагол делает шаг назад: *had to*."
       },
       {
        "a": [
         "must"
        ],
        "why": "*must* в значении «надо» при пересказе → *had to*: *had to*."
       }
      ],
      "other": "Нужно had to."
     }
    },
    {
     "q": "\"You needn't write it all again,\" said the teacher. → The teacher said I ___ (needn't) write it all again.",
     "answers": [
      "didn't need to",
      "didn't have to",
      "did not need to",
      "did not have to"
     ],
     "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*.",
     "wrong": [
      {
       "a": [
        "don't need to",
        "don't have to",
        "do not need to",
        "do not have to"
       ],
       "why": "После *said* (в прошлом) глагол делает шаг назад: *didn't need to*."
      },
      {
       "a": [
        "needn't",
        "need not"
       ],
       "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*."
      },
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя», а needn't — «не нужно». Здесь «не нужно»: *didn't need to*."
      }
     ],
     "other": "Нужно didn't need to или didn't have to.",
     "retry": {
      "q": "\"You needn't pay for the tickets,\" said Aunt Liz. → Aunt Liz said we ___ (needn't) pay for the tickets.",
      "answers": [
       "didn't need to",
       "didn't have to",
       "did not need to",
       "did not have to"
      ],
      "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*.",
      "wrong": [
       {
        "a": [
         "don't need to",
         "don't have to",
         "do not need to",
         "do not have to"
        ],
        "why": "После *said* (в прошлом) глагол делает шаг назад: *didn't need to*."
       },
       {
        "a": [
         "needn't",
         "need not"
        ],
        "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*."
       },
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя», а needn't — «не нужно». Здесь «не нужно»: *didn't need to*."
       }
      ],
      "other": "Нужно didn't need to или didn't have to."
     }
    },
    {
     "q": "\"You should talk to your parents about it,\" said my friend. → My friend said I ___ (should) talk to my parents about it.",
     "answers": [
      "should"
     ],
     "why": "*should* (совет) при пересказе не меняется: *should*.",
     "wrong": [
      {
       "a": [
        "had to"
       ],
       "why": "Это совет, а не обязанность. Совет — *should*, и он не меняется: *should*."
      }
     ],
     "other": "Нужно should.",
     "retry": {
      "q": "\"We should send the letter today,\" said Jo. → Jo said we ___ (should) send the letter that day.",
      "answers": [
       "should"
      ],
      "why": "*should* (совет) при пересказе не меняется: *should*.",
      "wrong": [
       {
        "a": [
         "had to"
        ],
        "why": "Это совет, а не обязанность. Совет — *should*, и он не меняется: *should*."
       }
      ],
      "other": "Нужно should."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Телефон в ремонте",
   "hint": "must «надо» → had to, must «наверное» → must, needn't → didn't need to, should не меняется.",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Бен отнёс телефон в ремонт. Кейт спрашивает, что сказал мастер.",
     "lines": [
      {
       "who": 0,
       "t": "What did the man in the shop say about your phone?"
      },
      {
       "who": 1,
       "t": "He said the battery ___ be dead.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Это догадка мастера («наверное, сел») — *must*."
        },
        {
         "t": "had to",
         "why": "*must* в значении «наверное, должно быть» (догадка) не меняется: *must*."
        },
        {
         "t": "needn't",
         "why": "*needn't* — «не нужно», не подходит по смыслу. Догадка — *must*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Do you need a new phone?"
      },
      {
       "who": 1,
       "t": "No, he said I ___ buy a new phone — just a new battery.",
       "opts": [
        {
         "t": "didn't need to",
         "ok": true,
         "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя», а needn't — «не нужно». Здесь «не нужно»: *didn't need to*."
        },
        {
         "t": "needn't to",
         "why": "После needn't to не ставят, а при пересказе нужно *didn't need to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "That's good. Anything else?"
      },
      {
       "who": 1,
       "t": "He said I ___ leave the phone with him for two days.",
       "opts": [
        {
         "t": "had to",
         "ok": true,
         "why": "Это «надо» → *had to*."
        },
        {
         "t": "have to",
         "why": "После *said* (в прошлом) глагол делает шаг назад: *had to*."
        },
        {
         "t": "must have",
         "why": "*must have* + глагол — «наверное, сделал». Здесь «надо» → *had to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Two days without a phone? Poor you!"
      },
      {
       "who": 1,
       "t": "And he said I ___ charge it all night — it's bad for the battery.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "*should* (совет) при пересказе не меняется: *shouldn't*."
        },
        {
         "t": "didn't have to",
         "why": "*didn't have to* — «не нужно», а мастер советует «не стоит»: *shouldn't*."
        },
        {
         "t": "wouldn't",
         "why": "*wouldn't* — из won't. Совет — *shouldn't*."
        }
       ]
      }
     ],
     "why": "must «наверное» → must; needn't → didn't need to; must «надо» → had to; shouldn't не меняется.",
     "retry": {
      "names": [
       "Lucy",
       "Adam"
      ],
      "scene": "Адам ходил к врачу. Люси спрашивает, что тот сказал.",
      "lines": [
       {
        "who": 0,
        "t": "What did the doctor say?"
       },
       {
        "who": 1,
        "t": "She said it ___ be a bad cold, not the flu.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Это догадка врача («наверное, простуда») — *must*."
         },
         {
          "t": "had to",
          "why": "*must* в значении «наверное, должно быть» (догадка) не меняется: *must*."
         },
         {
          "t": "needn't",
          "why": "*needn't* — «не нужно», не подходит по смыслу. Догадка — *must*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do you have to take any medicine?"
       },
       {
        "who": 1,
        "t": "No, she said I ___ take any pills.",
        "opts": [
         {
          "t": "didn't need to",
          "ok": true,
          "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя», а needn't — «не нужно». Здесь «не нужно»: *didn't need to*."
         },
         {
          "t": "don't need to",
          "why": "После *said* (в прошлом) глагол делает шаг назад: *didn't need to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! Can you go to school?"
       },
       {
        "who": 1,
        "t": "She said I ___ stay at home for three days.",
        "opts": [
         {
          "t": "had to",
          "ok": true,
          "why": "Это «надо» → *had to*."
         },
         {
          "t": "have to",
          "why": "После *said* (в прошлом) глагол делает шаг назад: *had to*."
         },
         {
          "t": "must be",
          "why": "*must be* — догадка «наверное». Здесь «надо» → *had to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Anything else?"
       },
       {
        "who": 1,
        "t": "She said I ___ drink a lot of water.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "*should* (совет) при пересказе не меняется: *should*."
         },
         {
          "t": "had to",
          "why": "Это совет, а не обязанность. Совет — *should*, и он не меняется: *should*."
         },
         {
          "t": "would",
          "why": "*would* — из will. Совет — *should*."
         }
        ]
       }
      ],
      "why": "must «наверное» → must; needn't → didn't need to; must «надо» → had to; should не меняется."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "must «надо» → had to, needn't → didn't need to / didn't have to. you → I / we, your → my / our, me → him / her.",
   "items": [
    {
     "src": "\"You must switch off your phones in the museum,\" said the guide.",
     "task": "Перескажи: The guide said we …",
     "answers": [
      "The guide said we had to switch off our phones in the museum.",
      "The guide said that we had to switch off our phones in the museum.",
      "The guide said we had to switch our phones off in the museum.",
      "The guide said that we had to switch our phones off in the museum."
     ],
     "why": "must «надо» → *had to*, your → *our*.",
     "wrong": [
      {
       "a": [
        "The guide said we have to switch off our phones in the museum.",
        "The guide said we have switch off our phones in the museum.",
        "The guide said we must to switch off our phones in the museum.",
        "The guide said we must switch off our phones in the museum.",
        "The guide said that we have to switch off our phones in the museum.",
        "The guide said that we have switch off our phones in the museum.",
        "The guide said that we must to switch off our phones in the museum.",
        "The guide said that we must switch off our phones in the museum."
       ],
       "why": "*must* в значении «надо» при пересказе → *had to*: *had to*."
      },
      {
       "a": [
        "The guide said we had to switch off your phones in the museum.",
        "The guide said that we had to switch off your phones in the museum."
       ],
       "why": "your → *our*: это наши телефоны."
      }
     ],
     "other": "Схема: The guide said we had to switch off our phones …",
     "retry": {
      "src": "\"You must speak quietly in the library,\" said the librarian.",
      "task": "Перескажи: The librarian said we …",
      "answers": [
       "The librarian said we had to speak quietly in the library.",
       "The librarian said that we had to speak quietly in the library."
      ],
      "why": "must «надо» → *had to*.",
      "wrong": [
       {
        "a": [
         "The librarian said we have to speak quietly in the library.",
         "The librarian said we must speak quietly in the library.",
         "The librarian said that we have to speak quietly in the library.",
         "The librarian said that we must speak quietly in the library."
        ],
        "why": "*must* в значении «надо» при пересказе → *had to*: *had to*."
       }
      ],
      "other": "Схема: The librarian said we had to speak quietly …"
     }
    },
    {
     "src": "\"You needn't wait for me,\" said Tom.",
     "task": "Перескажи: Tom said I …",
     "answers": [
      "Tom said I didn't need to wait for him.",
      "Tom said I didn't have to wait for him.",
      "Tom said I did not need to wait for him.",
      "Tom said I did not have to wait for him.",
      "Tom said that I didn't need to wait for him.",
      "Tom said that I didn't have to wait for him.",
      "Tom said that I did not need to wait for him.",
      "Tom said that I did not have to wait for him."
     ],
     "why": "*needn't* при пересказе → *didn't need to / didn't have to*: didn't need to wait, а me → *him*.",
     "wrong": [
      {
       "a": [
        "Tom said I needn't wait for him.",
        "Tom said I mustn't wait for him.",
        "Tom said that I needn't wait for him.",
        "Tom said that I mustn't wait for him."
       ],
       "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*."
      },
      {
       "a": [
        "Tom said I didn't need to wait for me.",
        "Tom said I didn't have to wait for me.",
        "Tom said I did not need to wait for me.",
        "Tom said I did not have to wait for me.",
        "Tom said that I didn't need to wait for me.",
        "Tom said that I didn't have to wait for me.",
        "Tom said that I did not need to wait for me.",
        "Tom said that I did not have to wait for me."
       ],
       "why": "me → *him*: ждать нужно было не меня, а Тома."
      }
     ],
     "other": "Схема: Tom said I didn't need to wait for him.",
     "retry": {
      "src": "\"You needn't call me back,\" said Aunt Sue.",
      "task": "Перескажи: Aunt Sue said I …",
      "answers": [
       "Aunt Sue said I didn't need to call her back.",
       "Aunt Sue said I didn't have to call her back.",
       "Aunt Sue said I did not need to call her back.",
       "Aunt Sue said I did not have to call her back.",
       "Aunt Sue said that I didn't need to call her back.",
       "Aunt Sue said that I didn't have to call her back.",
       "Aunt Sue said that I did not need to call her back.",
       "Aunt Sue said that I did not have to call her back."
      ],
      "why": "*needn't* при пересказе → *didn't need to / didn't have to*: didn't need to call, а me → *her*.",
      "wrong": [
       {
        "a": [
         "Aunt Sue said I needn't call her back.",
         "Aunt Sue said I mustn't call her back.",
         "Aunt Sue said that I needn't call her back.",
         "Aunt Sue said that I mustn't call her back."
        ],
        "why": "*needn't* при пересказе → *didn't need to / didn't have to*: *didn't need to*."
       },
       {
        "a": [
         "Aunt Sue said I didn't need to call me back.",
         "Aunt Sue said I didn't have to call me back.",
         "Aunt Sue said I did not need to call me back.",
         "Aunt Sue said I did not have to call me back.",
         "Aunt Sue said that I didn't need to call me back.",
         "Aunt Sue said that I didn't have to call me back.",
         "Aunt Sue said that I did not need to call me back.",
         "Aunt Sue said that I did not have to call me back."
        ],
        "why": "me → *her*: перезвонить нужно было тёте Сью."
       }
      ],
      "other": "Схема: Aunt Sue said I didn't need to call her back."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Переведи must: «надо» — станет had to; «наверное» — останется must.",
   "items": [
    {
     "q": "В четырёх фразах must при пересказе станет had to, в одной — останется must. Найди её.",
     "cards": [
      {
       "t": "\"You must listen carefully.\"",
       "why": "Подходит: «надо внимательно слушать» → had to."
      },
      {
       "t": "\"We must leave now.\"",
       "why": "Подходит: «надо уходить» → had to."
      },
      {
       "t": "\"You must be tired.\"",
       "ok": true,
       "why": "Лишнее: «наверное, устал» — догадка, must остаётся."
      },
      {
       "t": "\"I must finish my essay.\"",
       "why": "Подходит: «надо закончить» → had to."
      },
      {
       "t": "\"Students must wear a uniform.\"",
       "why": "Подходит: «обязаны носить форму» → had to."
      }
     ],
     "why": "«You must be tired» — «Ты, наверное, устал»: догадка, must не меняется. В остальных must — «надо» → had to.",
     "retry": {
      "q": "В четырёх фразах must при пересказе станет had to, в одной — останется must. Найди её.",
      "cards": [
       {
        "t": "\"That must be Tom.\"",
        "ok": true,
        "why": "Лишнее: «наверное, Том» — догадка, must остаётся."
       },
       {
        "t": "\"You must call Gran.\"",
        "why": "Подходит: «надо позвонить» → had to."
       },
       {
        "t": "\"We must buy stamps.\"",
        "why": "Подходит: «надо купить» → had to."
       },
       {
        "t": "\"You must reply today.\"",
        "why": "Подходит: «надо ответить» → had to."
       },
       {
        "t": "\"I must get up early.\"",
        "why": "Подходит: «надо встать» → had to."
       }
      ],
      "why": "«That must be Tom» — «Это, наверное, Том»: догадка, must не меняется. В остальных must — «надо» → had to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "must «надо» → had to. needn't → didn't need to (mustn't — это «нельзя»).",
   "items": [
    {
     "s": "The doctor said I have to stay in bed for two days.",
     "bad": 4,
     "fix": [
      "had"
     ],
     "why": "*must* в значении «надо» при пересказе → *had to*: had to stay.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "После *said* (в прошлом) глагол делает шаг назад: *had* to."
      }
     ],
     "pick": {
      "2": "*said* стоит правильно — ошибка дальше.",
      "6": "*stay* стоит правильно."
     },
     "retry": {
      "s": "Dad said we have to be home by ten.",
      "bad": 3,
      "fix": [
       "had"
      ],
      "why": "*must* в значении «надо» при пересказе → *had to*: had to be.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "После *said* (в прошлом) глагол делает шаг назад: *had* to."
       }
      ],
      "pick": {
       "1": "*said* стоит правильно — ошибка дальше.",
       "6": "*home* стоит правильно."
      }
     }
    },
    {
     "s": "Mum said I mustn't buy a new phone because my old one was fine.",
     "bad": 3,
     "fix": [
      "didn't need to",
      "didn't have to",
      "did not need to",
      "did not have to"
     ],
     "why": "Телефон в порядке — значит, покупать «не нужно»: *didn't need to*.",
     "wrong": [
      {
       "a": [
        "shouldn't"
       ],
       "why": "*shouldn't* — «не стоит». Мама говорит «не нужно»: *didn't need to*."
      }
     ],
     "pick": {
      "4": "*buy* стоит правильно.",
      "12": "*was* стоит правильно."
     },
     "retry": {
      "s": "The coach said we mustn't bring our own balls because the club had plenty.",
      "bad": 4,
      "fix": [
       "didn't need to",
       "didn't have to",
       "did not need to",
       "did not have to"
      ],
      "why": "У клуба много мячей — значит, приносить свои «не нужно»: *didn't need to*.",
      "wrong": [
       {
        "a": [
         "shouldn't"
        ],
        "why": "*shouldn't* — «не стоит». Тренер говорит «не нужно»: *didn't need to*."
       }
      ],
      "pick": {
       "5": "*bring* стоит правильно.",
       "12": "*had* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказал папа — как пересказали",
   "hint": "must «надо» → had to; must «наверное» → must; needn't → didn't need to, о будущем — wouldn't have to; should не меняется.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"You must be home by nine.\"",
       "r": "Dad said I had to be home by nine.",
       "why": "must «надо» → *had to*."
      },
      {
       "l": "\"You must be hungry.\"",
       "r": "Dad said I must be hungry.",
       "why": "must «наверное» → *must*."
      },
      {
       "l": "\"You needn't cook tonight.\"",
       "r": "Dad said I didn't need to cook that night.",
       "why": "needn't → *didn't need to*."
      },
      {
       "l": "\"You needn't cook tomorrow.\"",
       "r": "Dad said I wouldn't have to cook the next day.",
       "why": "needn't о будущем → *wouldn't have to*."
      },
      {
       "l": "\"You should eat more fruit.\"",
       "r": "Dad said I should eat more fruit.",
       "why": "should → *should*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"You must tidy your room.\"",
        "r": "Mum said I had to tidy my room.",
        "why": "must «надо» → *had to*."
       },
       {
        "l": "\"You must be tired.\"",
        "r": "Mum said I must be tired.",
        "why": "must «наверное» → *must*."
       },
       {
        "l": "\"You needn't wash up today.\"",
        "r": "Mum said I didn't need to wash up that day.",
        "why": "needn't → *didn't need to*."
       },
       {
        "l": "\"You needn't wash up tomorrow.\"",
        "r": "Mum said I wouldn't have to wash up the next day.",
        "why": "needn't о будущем → *wouldn't have to*."
       },
       {
        "l": "\"You should go to bed early.\"",
        "r": "Mum said I should go to bed early.",
        "why": "should → *should*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно пересказали?",
   "hint": "must «надо» → had to; must «наверное» → must; needn't → didn't need to (не mustn't!); should — без изменений.",
   "items": [
    {
     "q": "Правильно ли пересказали?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "\"You must wear a uniform.\" → She said we had to wear a uniform.",
       "ok": true,
       "why": "must «надо» → had to — верно.",
       "brief": "Верно."
      },
      {
       "s": "\"You should see a doctor.\" → She said I had to see a doctor.",
       "ok": false,
       "why": "Это совет: should не меняется — *should see*.",
       "brief": "Нужно should."
      },
      {
       "s": "\"That must be Jack's phone.\" → He said that must be Jack's phone.",
       "ok": true,
       "why": "must «наверное» не меняется — верно.",
       "brief": "Верно."
      },
      {
       "s": "\"You needn't hurry.\" → He said I mustn't hurry.",
       "ok": false,
       "why": "mustn't — «нельзя». Нужно *didn't need to* hurry.",
       "brief": "Нужно didn't need to."
      },
      {
       "s": "\"You needn't come tomorrow.\" → She said I wouldn't have to come the next day.",
       "ok": true,
       "why": "needn't о будущем → wouldn't have to — верно.",
       "brief": "Верно."
      }
     ],
     "why": "must «надо» → had to, must «наверное» → must, needn't → didn't need to / wouldn't have to, should не меняется.",
     "retry": {
      "q": "Правильно ли пересказали?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "\"We must buy stamps.\" → She said they had to buy stamps.",
        "ok": true,
        "why": "must «надо» → had to — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"You should call Gran.\" → Mum said I would call Gran.",
        "ok": false,
        "why": "should не меняется: *should call*.",
        "brief": "Нужно should."
       },
       {
        "s": "\"He must be at home.\" → She said he must be at home.",
        "ok": true,
        "why": "must «наверное» не меняется — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"You needn't reply.\" → He said I don't need to reply.",
        "ok": false,
        "why": "Шаг назад: *didn't need to* reply.",
        "brief": "Нужно didn't need to."
       },
       {
        "s": "\"You should read this book.\" → She said I should read that book.",
        "ok": true,
        "why": "should не меняется, this → that — верно.",
        "brief": "Верно."
       }
      ],
      "why": "must «надо» → had to, must «наверное» → must, needn't → didn't need to, should не меняется."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. must «надо» → had to; needn't → didn't need to, о будущем — wouldn't have to.",
   "items": [
    {
     "ru": "Учитель сказал, что нам нужно выучить стихотворение.",
     "words": [
      "The",
      "teacher",
      "said",
      "we",
      "had",
      "to",
      "learn",
      "the",
      "poem."
     ],
     "extra": [
      "have"
     ],
     "answer": "The teacher said we had to learn the poem.",
     "alt": [],
     "why": "must «надо» → *had to*.",
     "wrong": [],
     "extraWhy": {
      "have": "После *said* (в прошлом) глагол делает шаг назад: *had* to."
     },
     "other": "Начни с The teacher said we …",
     "retry": {
      "ru": "Гид сказал, что нам нужно держаться вместе.",
      "words": [
       "The",
       "guide",
       "said",
       "we",
       "had",
       "to",
       "stay",
       "together."
      ],
      "extra": [
       "has"
      ],
      "answer": "The guide said we had to stay together.",
      "alt": [],
      "why": "must «надо» → *had to*.",
      "wrong": [],
      "extraWhy": {
       "has": "После *said* (в прошлом) глагол делает шаг назад: *had* to."
      },
      "other": "Начни с The guide said we …"
     }
    },
    {
     "ru": "Она сказала, что мне не нужно приносить подарок.",
     "words": [
      "She",
      "said",
      "I",
      "didn't",
      "need",
      "to",
      "bring",
      "a",
      "present."
     ],
     "extra": [
      "mustn't"
     ],
     "answer": "She said I didn't need to bring a present.",
     "alt": [],
     "why": "*needn't* при пересказе → *didn't need to / didn't have to*: didn't need to bring.",
     "wrong": [],
     "extraWhy": {
      "mustn't": "*mustn't* — «нельзя», а needn't — «не нужно». Здесь «не нужно»: *didn't need to*."
     },
     "other": "Начни с She said I …",
     "retry": {
      "ru": "Он сказал, что на следующий день нам не нужно будет приходить.",
      "words": [
       "He",
       "said",
       "we",
       "wouldn't",
       "have",
       "to",
       "come",
       "the",
       "next",
       "day."
      ],
      "extra": [
       "won't"
      ],
      "answer": "He said we wouldn't have to come the next day.",
      "alt": [],
      "why": "needn't о будущем → *wouldn't have to*.",
      "wrong": [],
      "extraWhy": {
       "won't": "После *said* (в прошлом) глагол делает шаг назад: won't → *wouldn't*."
      },
      "other": "Начни с He said we …"
     }
    }
   ]
  }
 ]
};
