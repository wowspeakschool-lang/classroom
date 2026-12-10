/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-reported-modals",
 "grade": 8,
 "group": "10+",
 "module": "Module 6 · Culture Exchanges",
 "topic": "Reported Speech (modals)",
 "title": "Reported Speech: will → would, can → could, may → might; should не меняется",
 "memo": {
  "rule": "Пересказываем с *said*? Модальные слова тоже делают шаг назад: меняются {b:will}, {b:shall}, {b:can}, {b:may}, а {p:should, ought to, had better, mustn't, would, could, might, used to} остаются как были.",
  "table": {
   "head": [
    "",
    "Прямая речь",
    "Пересказ с said"
   ],
   "rows": [
    [
     "{b:will}\n{b:shall}\n→ {o:would}",
     "\"I {b:will} help you.\"\n«Я тебе помогу».",
     "He said he {o:would} help me.\nОн сказал, что поможет мне."
    ],
    [
     "{b:can}\n→ {o:could}",
     "\"I {b:can} swim.\"\n«Я умею плавать».",
     "She said she {o:could} swim.\nОна сказала, что умеет плавать."
    ],
    [
     "{b:can}\n(о будущем)\n→ {o:would be able to}",
     "\"I {b:can} visit you in the summer.\"\n«Я смогу навестить тебя летом».",
     "She said she {o:would be able to} visit me in the summer.\nОна сказала, что сможет навестить меня летом."
    ],
    [
     "{b:may}\n→ {o:might}\n(или {o:could})",
     "\"It {b:may} rain.\"\n«Может пойти дождь».",
     "He said it {o:might} rain.\nОн сказал, что может пойти дождь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Не меняются",
    "head": [
     "Слово",
     "Пример"
    ],
    "rows": [
     [
      "{p:should}\n{p:ought to}",
      "\"You {p:should} see a doctor.\" → She said I {p:should} see a doctor.\nОна сказала, что мне стоит сходить к врачу."
     ],
     [
      "{p:had better}",
      "\"You {p:had better} hurry.\" → He said we {p:had better} hurry.\nОн сказал, что нам лучше поторопиться."
     ],
     [
      "{p:mustn't}",
      "\"You {p:mustn't} be late.\" → Mum said I {p:mustn't} be late.\nМама сказала, что мне нельзя опаздывать."
     ],
     [
      "{p:would}, {p:could}\n{p:might}, {p:used to}",
      "\"I {p:used to} live in York.\" → She said she {p:used to} live in York.\nОна сказала, что раньше жила в Йорке."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He said he will help me.",
    "good": "He said he would help me.",
    "why": "will → would."
   },
   {
    "bad": "She said she can speak French.",
    "good": "She said she could speak French.",
    "why": "can → could."
   },
   {
    "bad": "He said we would better hurry.",
    "good": "He said we had better hurry.",
    "why": "had better не меняется."
   }
  ],
  "remember": "Меняются четыре: {b:will}, {b:shall} → {o:would}, {b:can} → {o:could}, {b:may} → {o:might}. Слова из таблицы «Не меняются» — {p:как были}.",
  "note": "*can* о будущем («смогу») при пересказе — *would be able to*, но можно сказать и *could*.",
  "examples": [
   {
    "en": "Tom said he would send me a postcard.",
    "ru": "Том сказал, что пришлёт мне открытку."
   },
   {
    "en": "Anna said she could speak three languages.",
    "ru": "Анна сказала, что говорит на трёх языках."
   },
   {
    "en": "The guide said it might be cold in the castle.",
    "ru": "Гид сказал, что в замке может быть холодно."
   },
   {
    "en": "Mrs Hill said we had better take umbrellas.",
    "ru": "Миссис Хилл сказала, что нам лучше взять зонты."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что сказал — как пересказали",
   "say": "Соедини слова Бена с пересказом. Смотри на модальное слово.",
   "hint": "will → would, can → could, may → might. should, ought to, had better, used to — не меняются.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"I will drive.\"",
       "r": "He said he would drive.",
       "why": "*will* → *would*."
      },
      {
       "l": "\"I can drive.\"",
       "r": "He said he could drive.",
       "why": "*can* → *could*."
      },
      {
       "l": "\"I may drive.\"",
       "r": "He said he might drive.",
       "why": "*may* → *might*."
      },
      {
       "l": "\"I should drive.\"",
       "r": "He said he should drive.",
       "why": "*should* при пересказе не меняется."
      },
      {
       "l": "\"I used to drive.\"",
       "r": "He said he used to drive.",
       "why": "*used to* при пересказе не меняется."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"I will cook dinner.\"",
        "r": "He said he would cook dinner.",
        "why": "*will* → *would*."
       },
       {
        "l": "\"I can cook dinner.\"",
        "r": "He said he could cook dinner.",
        "why": "*can* → *could*."
       },
       {
        "l": "\"I may cook dinner.\"",
        "r": "He said he might cook dinner.",
        "why": "*may* → *might*."
       },
       {
        "l": "\"I ought to cook dinner.\"",
        "r": "He said he ought to cook dinner.",
        "why": "*ought to* при пересказе не меняется."
       },
       {
        "l": "\"I had better cook dinner.\"",
        "r": "He said he had better cook dinner.",
        "why": "*had better* при пересказе не меняется."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово",
   "hint": "Меняются только will → would, can → could, may → might. should и ought to остаются.",
   "items": [
    {
     "q": "\"I can play the guitar,\" said Ben. → Ben said he ___ play the guitar.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "*can* → *could*: Ben said he could play the guitar."
      },
      {
       "t": "can",
       "why": "После said can меняется на *could*."
      },
      {
       "t": "would",
       "why": "would — пара для will. Для can — *could*."
      }
     ],
     "retry": {
      "q": "\"I can speak Spanish,\" said Kate. → Kate said she ___ speak Spanish.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "*can* → *could*: Kate said she could speak Spanish."
       },
       {
        "t": "can",
        "why": "После said can меняется на *could*."
       },
       {
        "t": "might",
        "why": "might — пара для may. Для can — *could*."
       }
      ]
     }
    },
    {
     "q": "\"It may rain in the afternoon,\" said the guide. → The guide said it ___ rain in the afternoon.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "*may* → *might*."
      },
      {
       "t": "may",
       "why": "После said may меняется на *might*."
      },
      {
       "t": "would",
       "why": "would — пара для will. Для may — *might*."
      }
     ],
     "retry": {
      "q": "\"The museum may be closed,\" said Tom. → Tom said the museum ___ be closed.",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "*may* → *might*."
       },
       {
        "t": "may",
        "why": "После said may меняется на *might*."
       },
       {
        "t": "will",
        "why": "will — это «будет», а Том сказал may («может быть»): may → *might*."
       }
      ]
     }
    },
    {
     "q": "\"You should try fish and chips,\" Lucy said to Anna. → Lucy said Anna ___ try fish and chips.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "*should* при пересказе не меняется."
      },
      {
       "t": "would",
       "why": "would — пара для will. should остаётся *should*."
      },
      {
       "t": "must",
       "why": "must — «должна», а Люси советует: should. И should при пересказе не меняется."
      }
     ],
     "retry": {
      "q": "\"You ought to visit the Tower,\" Mr Hill said to us. → Mr Hill said we ___ visit the Tower.",
      "opts": [
       {
        "t": "ought to",
        "ok": true,
        "why": "*ought to* при пересказе не меняется."
       },
       {
        "t": "would",
        "why": "would — пара для will. ought to остаётся *ought to*."
       },
       {
        "t": "ought",
        "why": "ought без to не говорят: *ought to* visit."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Прощальные слова",
   "hint": "will → would, can → could, may → might. could, should, had better — как были.",
   "items": [
    {
     "names": [
      "Tom",
      "Kate"
     ],
     "scene": "Анна уехала домой. На прощание она сказала: \"I will miss you. I may come back one day. I could live here forever! You should visit me in Moscow.\" Кейт пересказывает это Тому.",
     "lines": [
      {
       "who": 0,
       "t": "What did Anna say before she left?"
      },
      {
       "who": 1,
       "t": "She said she ___ miss us.",
       "opts": [
        {
         "t": "would",
         "why": "Анна сказала will → *would*.",
         "ok": true
        },
        {
         "t": "will",
         "why": "После said will меняется на *would*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Is she coming back?"
      },
      {
       "who": 1,
       "t": "She said she ___ come back one day.",
       "opts": [
        {
         "t": "might",
         "why": "Анна сказала may → *might*.",
         "ok": true
        },
        {
         "t": "may",
         "why": "После said may меняется на *might*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did she like London?"
      },
      {
       "who": 1,
       "t": "She loved it! She said she ___ live here forever.",
       "opts": [
        {
         "t": "could",
         "why": "Анна сказала could — оно не меняется: *could*.",
         "ok": true
        },
        {
         "t": "can",
         "why": "Анна сказала could, а could при пересказе остаётся *could*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Anything else?"
      },
      {
       "who": 1,
       "t": "Yes, she said we ___ visit her in Moscow.",
       "opts": [
        {
         "t": "should",
         "why": "Анна сказала should — оно не меняется.",
         "ok": true
        },
        {
         "t": "would",
         "why": "Анна советовала (should), а should при пересказе остаётся *should*."
        }
       ]
      }
     ],
     "why": "will → would, may → might; could и should не меняются.",
     "retry": {
      "names": [
       "Lucy",
       "Ben"
      ],
      "scene": "Гид сказал группе: \"The tour will take two hours. You can take photos in the hall. It may be cold in the tower. You had better wear warm jackets.\" Люси опоздала, Бен пересказывает.",
      "lines": [
       {
        "who": 0,
        "t": "Sorry I'm late! What did the guide say?"
       },
       {
        "who": 1,
        "t": "He said the tour ___ two hours.",
        "opts": [
         {
          "t": "would take",
          "why": "Гид сказал will take → *would take*.",
          "ok": true
         },
         {
          "t": "will take",
          "why": "После said will меняется на *would*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can we take photos?"
       },
       {
        "who": 1,
        "t": "Yes, he said we ___ take photos in the hall.",
        "opts": [
         {
          "t": "could",
          "why": "Гид сказал can → *could*.",
          "ok": true
         },
         {
          "t": "can",
          "why": "После said can меняется на *could*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about the tower?"
       },
       {
        "who": 1,
        "t": "He said it ___ be cold there.",
        "opts": [
         {
          "t": "might",
          "why": "Гид сказал may → *might*.",
          "ok": true
         },
         {
          "t": "may",
          "why": "После said may меняется на *might*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Anything else?"
       },
       {
        "who": 1,
        "t": "And he said we ___ wear warm jackets.",
        "opts": [
         {
          "t": "had better",
          "why": "Гид сказал had better — оно не меняется.",
          "ok": true
         },
         {
          "t": "would better",
          "why": "Так не говорят: had better при пересказе остаётся *had better*."
         }
        ]
       }
      ],
      "why": "will → would, can → could, may → might; had better не меняется."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальное слово",
   "say": "Перескажи: впиши нужное слово. Если подходят два варианта, засчитаем любой.",
   "hint": "will / shall → would; can → could (а о будущем — would be able to); may → might или could.",
   "items": [
    {
     "q": "\"I will be late,\" said Ben. → Ben said he ___ be late.",
     "answers": [
      "would"
     ],
     "why": "*will* → *would*.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "После said will меняется на *would*."
      }
     ],
     "other": "Одно слово — пара для will.",
     "retry": {
      "q": "\"I shall bring the cake,\" said Mrs Hill. → Mrs Hill said she ___ bring the cake.",
      "answers": [
       "would"
      ],
      "why": "*shall* в утверждении → *would*.",
      "wrong": [
       {
        "a": [
         "shall",
         "will"
        ],
        "why": "После said shall и will меняются на *would*."
       },
       {
        "a": [
         "should"
        ],
        "why": "should — «следует». Миссис Хилл просто сообщает, что принесёт торт: shall → *would*."
       }
      ],
      "other": "Одно слово — пара для shall."
     }
    },
    {
     "q": "\"I can't find my passport,\" said Tom. → Tom said he ___ find his passport.",
     "answers": [
      "couldn't",
      "could not"
     ],
     "why": "*can't* → *couldn't*.",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot",
        "can not"
       ],
       "why": "После said can't меняется на *couldn't*."
      },
      {
       "a": [
        "wouldn't",
        "would not"
       ],
       "why": "wouldn't — пара для won't. Для can't — *couldn't*."
      }
     ],
     "other": "Пара для can't.",
     "retry": {
      "q": "\"We can't hear you,\" said the boys. → The boys said they ___ hear me.",
      "answers": [
       "couldn't",
       "could not"
      ],
      "why": "*can't* → *couldn't*.",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot",
         "can not"
        ],
        "why": "После said can't меняется на *couldn't*."
       },
       {
        "a": [
         "wouldn't",
         "would not"
        ],
        "why": "wouldn't — пара для won't. Для can't — *couldn't*."
       }
      ],
      "other": "Пара для can't."
     }
    },
    {
     "q": "\"I can help you when I finish my homework,\" said Kate. → Kate said she ___ help me when she finished her homework.",
     "answers": [
      "would be able to",
      "could"
     ],
     "why": "Кейт говорит о будущем («смогу») — *would be able to* (или could).",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "После said can меняется: о будущем — *would be able to* (или could)."
      },
      {
       "a": [
        "will be able to"
       ],
       "why": "После said will меняется на would: *would be able to*."
      }
     ],
     "other": "Можно вписать would be able to.",
     "retry": {
      "q": "\"I can show you the city when you come,\" Anna said to me. → Anna said she ___ show me the city when I came.",
      "answers": [
       "would be able to",
       "could"
      ],
      "why": "Анна говорит о будущем («смогу») — *would be able to* (или could).",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "После said can меняется: о будущем — *would be able to* (или could)."
       },
       {
        "a": [
         "will be able to"
        ],
        "why": "После said will меняется на would: *would be able to*."
       }
      ],
      "other": "Можно вписать would be able to."
     }
    },
    {
     "q": "\"You may use my phone,\" Lucy said to me. → Lucy said I ___ use her phone.",
     "answers": [
      "could",
      "might"
     ],
     "why": "Разрешение *may* при пересказе → *could* (или might).",
     "wrong": [
      {
       "a": [
        "may"
       ],
       "why": "После said may меняется на *might* или *could*."
      },
      {
       "a": [
        "can"
       ],
       "why": "can — настоящее время. После said — *could*."
      }
     ],
     "other": "Одно слово — пара для may.",
     "retry": {
      "q": "\"We may go to the seaside,\" said Mr and Mrs Hill. → Mr and Mrs Hill said they ___ go to the seaside.",
      "answers": [
       "might",
       "could"
      ],
      "why": "*may* → *might* (или could).",
      "wrong": [
       {
        "a": [
         "may"
        ],
        "why": "После said may меняется на *might*."
       },
       {
        "a": [
         "will",
         "would"
        ],
        "why": "Они не обещали, а сказали «может быть» (may) → *might*."
       }
      ],
      "other": "Одно слово — пара для may."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняется или нет?",
   "say": "Что происходит с этими словами при пересказе с said?",
   "hint": "Меняются только четыре: will, shall, can, may.",
   "items": [
    {
     "cols": [
      "Меняется",
      "Не меняется"
     ],
     "why": "Меняются will, shall (→ would), can (→ could), may (→ might). Остальные остаются как были.",
     "cards": [
      {
       "t": "will",
       "c": 0,
       "why": "*will* → *would*."
      },
      {
       "t": "can",
       "c": 0,
       "why": "*can* → *could*."
      },
      {
       "t": "may",
       "c": 0,
       "why": "*may* → *might*."
      },
      {
       "t": "shall",
       "c": 0,
       "why": "*shall* → *would*."
      },
      {
       "t": "should",
       "c": 1,
       "why": "*should* при пересказе не меняется."
      },
      {
       "t": "had better",
       "c": 1,
       "why": "*had better* при пересказе не меняется."
      },
      {
       "t": "mustn't",
       "c": 1,
       "why": "*mustn't* при пересказе не меняется."
      },
      {
       "t": "used to",
       "c": 1,
       "why": "*used to* при пересказе не меняется."
      }
     ],
     "retry": {
      "cols": [
       "Меняется",
       "Не меняется"
      ],
      "why": "Меняются will, shall (→ would), can (→ could), may (→ might). Остальные остаются как были.",
      "cards": [
       {
        "t": "shall",
        "c": 0,
        "why": "*shall* → *would*."
       },
       {
        "t": "may",
        "c": 0,
        "why": "*may* → *might*."
       },
       {
        "t": "can",
        "c": 0,
        "why": "*can* → *could*."
       },
       {
        "t": "will",
        "c": 0,
        "why": "*will* → *would*."
       },
       {
        "t": "would",
        "c": 1,
        "why": "*would* при пересказе не меняется."
       },
       {
        "t": "could",
        "c": 1,
        "why": "*could* при пересказе не меняется."
       },
       {
        "t": "might",
        "c": 1,
        "why": "*might* при пересказе не меняется."
       },
       {
        "t": "ought to",
        "c": 1,
        "why": "*ought to* при пересказе не меняется."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "will → would, can → could; had better, mustn't — без изменений. Местоимения — по смыслу (you → me / we).",
   "items": [
    {
     "src": "\"I will phone you,\" Ben said to me. → Ben said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Ben said that he would phone me.",
      "Ben said he would phone me."
     ],
     "why": "will → *would*, I → *he*, you → *me*.",
     "wrong": [
      {
       "a": [
        "Ben said that he will phone me.",
        "Ben said he will phone me."
       ],
       "why": "После said will меняется на *would*."
      },
      {
       "a": [
        "Ben said that he would phone you.",
        "Ben said he would phone you."
       ],
       "why": "Бен говорил мне — значит, you → *me*."
      }
     ],
     "other": "Ben said (that) he would …",
     "retry": {
      "src": "\"I will wait for you,\" Kate said to me. → Kate said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Kate said that she would wait for me.",
       "Kate said she would wait for me."
      ],
      "why": "will → *would*, I → *she*, you → *me*.",
      "wrong": [
       {
        "a": [
         "Kate said that she will wait for me.",
         "Kate said she will wait for me."
        ],
        "why": "После said will меняется на *would*."
       },
       {
        "a": [
         "Kate said that she would wait for you.",
         "Kate said she would wait for you."
        ],
        "why": "Кейт говорила мне — значит, you → *me*."
       }
      ],
      "other": "Kate said (that) she would …"
     }
    },
    {
     "src": "\"I can swim very well,\" said Lucy. → Lucy said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Lucy said that she could swim very well.",
      "Lucy said she could swim very well."
     ],
     "why": "can → *could*, I → *she*.",
     "wrong": [
      {
       "a": [
        "Lucy said that she can swim very well.",
        "Lucy said she can swim very well."
       ],
       "why": "После said can меняется на *could*."
      },
      {
       "a": [
        "Lucy said that I could swim very well.",
        "Lucy said I could swim very well."
       ],
       "why": "Люси говорила о себе: I → *she*."
      }
     ],
     "other": "Lucy said (that) she could …",
     "retry": {
      "src": "\"I can cook pancakes,\" said Tom. → Tom said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "Tom said that he could cook pancakes.",
       "Tom said he could cook pancakes."
      ],
      "why": "can → *could*, I → *he*.",
      "wrong": [
       {
        "a": [
         "Tom said that he can cook pancakes.",
         "Tom said he can cook pancakes."
        ],
        "why": "После said can меняется на *could*."
       },
       {
        "a": [
         "Tom said that I could cook pancakes.",
         "Tom said I could cook pancakes."
        ],
        "why": "Том говорил о себе: I → *he*."
       }
      ],
      "other": "Tom said (that) he could …"
     }
    },
    {
     "src": "\"You had better take a map,\" Mr Hill said to us. → Mr Hill said …",
     "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
     "answers": [
      "Mr Hill said that we had better take a map.",
      "Mr Hill said that we'd better take a map.",
      "Mr Hill said we had better take a map.",
      "Mr Hill said we'd better take a map."
     ],
     "why": "*had better* не меняется; you (это нам) → *we*.",
     "wrong": [
      {
       "a": [
        "Mr Hill said that we would better take a map.",
        "Mr Hill said we would better take a map."
       ],
       "why": "Так не говорят: had better остаётся *had better*."
      },
      {
       "a": [
        "Mr Hill said that you had better take a map.",
        "Mr Hill said that you'd better take a map.",
        "Mr Hill said you had better take a map.",
        "Mr Hill said you'd better take a map."
       ],
       "why": "Мистер Хилл говорил нам — значит, you → *we*."
      }
     ],
     "other": "Mr Hill said (that) we …",
     "retry": {
      "src": "\"You mustn't touch the paintings,\" the guide said to us. → The guide said …",
      "task": "Перескажи, начиная с данных слов. that можно ставить, можно пропустить.",
      "answers": [
       "The guide said that we mustn't touch the paintings.",
       "The guide said that we must not touch the paintings.",
       "The guide said we mustn't touch the paintings.",
       "The guide said we must not touch the paintings."
      ],
      "why": "*mustn't* не меняется; you (это нам) → *we*.",
      "wrong": [
       {
        "a": [
         "The guide said that we couldn't touch the paintings.",
         "The guide said that we wouldn't touch the paintings.",
         "The guide said we couldn't touch the paintings.",
         "The guide said we wouldn't touch the paintings."
        ],
        "why": "mustn't при пересказе остаётся *mustn't*."
       },
       {
        "a": [
         "The guide said that you mustn't touch the paintings.",
         "The guide said that you must not touch the paintings.",
         "The guide said you mustn't touch the paintings.",
         "The guide said you must not touch the paintings."
        ],
        "why": "Гид говорил нам — значит, you → *we*."
       }
      ],
      "other": "The guide said (that) we …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что изменилось?",
   "hint": "Меняются только will, shall, can, may. might, should, ought to — как были.",
   "items": [
    {
     "task": "Мама сказала перед поездкой: \"You will love London. You can stay with the Hills. It might rain a lot, so you should take an umbrella.\" Нажми в пересказе на модальные слова, которые изменились.",
     "text": "Mum said I would love London. She said I could stay with the Hills. She said it might rain a lot, so I should take an umbrella.",
     "ok": [
      3,
      9
     ],
     "notes": {
      "17": "*might* мама так и сказала — might не меняется.",
      "23": "*should* мама так и сказала — should не меняется."
     },
     "why": "Изменились will → would и can → could. might и should остались.",
     "retry": {
      "task": "Мистер Хилл сказал: \"You will need a jacket. You may get cold. You ought to take a scarf, and you can borrow mine.\" Нажми в пересказе на модальные слова, которые изменились.",
      "text": "Mr Hill said I would need a jacket. He said I might get cold. He said I ought to take a scarf and I could borrow his.",
      "ok": [
       4,
       11,
       24
      ],
      "notes": {
       "17": "*ought to* мистер Хилл так и сказал — ought to не меняется."
      },
      "why": "Изменились will → would, may → might, can → could. ought to осталось."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После said: will → would, can → could, may → might.",
   "items": [
    {
     "s": "Tom said he will meet us at the station.",
     "bad": 3,
     "fix": [
      "would"
     ],
     "why": "После said will меняется на *would*.",
     "wrong": [
      {
       "a": [
        "could",
        "should"
       ],
       "why": "Том обещал встретить (will) — пара для will: *would*."
      }
     ],
     "retry": {
      "s": "Lucy said she will buy the tickets.",
      "bad": 3,
      "fix": [
       "would"
      ],
      "why": "После said will меняется на *would*.",
      "wrong": [
       {
        "a": [
         "could",
         "should"
        ],
        "why": "Люси обещала купить (will) — пара для will: *would*."
       }
      ]
     }
    },
    {
     "s": "Anna said she can speak three languages.",
     "bad": 3,
     "fix": [
      "could"
     ],
     "why": "После said can меняется на *could*.",
     "wrong": [
      {
       "a": [
        "would",
        "might"
       ],
       "why": "Пара для can — *could*."
      }
     ],
     "retry": {
      "s": "Ben said he can ride a horse.",
      "bad": 3,
      "fix": [
       "could"
      ],
      "why": "После said can меняется на *could*.",
      "wrong": [
       {
        "a": [
         "would",
         "might"
        ],
        "why": "Пара для can — *could*."
       }
      ]
     }
    },
    {
     "s": "The guide said it may be windy on the boat.",
     "bad": 4,
     "fix": [
      "might",
      "could"
     ],
     "why": "После said may меняется на *might* (или could).",
     "wrong": [
      {
       "a": [
        "would",
        "will"
       ],
       "why": "Гид не обещал, а сказал «может быть»: *might*."
      }
     ],
     "retry": {
      "s": "Kate said she may be late for the concert.",
      "bad": 3,
      "fix": [
       "might",
       "could"
      ],
      "why": "После said may меняется на *might* (или could).",
      "wrong": [
       {
        "a": [
         "would",
         "will"
        ],
        "why": "Кейт сказала «может быть»: *might*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "will → would, can → could, may → might. should, ought to, had better, mustn't, used to, might — без изменений.",
   "items": [
    {
     "q": "Верно ли пересказаны слова героя?",
     "labels": [
      "Верно",
      "Ошибка"
     ],
     "why": "Меняются только will, shall, can, may.",
     "rows": [
      {
       "s": "Ben: \"I will help you.\" → Ben said he would help me.",
       "ok": true,
       "why": "will → would — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Kate: \"I can dance.\" → Kate said she can dance.",
       "ok": false,
       "why": "can → *could*: Kate said she could dance.",
       "brief": "Нужно could."
      },
      {
       "s": "Tom: \"You should rest.\" → Tom said I should rest.",
       "ok": true,
       "why": "should не меняется — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Lucy: \"It may snow.\" → Lucy said it might snow.",
       "ok": true,
       "why": "may → might — всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "Mum: \"You had better hurry.\" → Mum said we would better hurry.",
       "ok": false,
       "why": "had better не меняется: Mum said we *had better* hurry.",
       "brief": "Нужно had better."
      },
      {
       "s": "Dad: \"I used to live in York.\" → Dad said he used to live in York.",
       "ok": true,
       "why": "used to не меняется — всё верно.",
       "brief": "Всё верно."
      }
     ],
     "retry": {
      "q": "Верно ли пересказаны слова героя?",
      "labels": [
       "Верно",
       "Ошибка"
      ],
      "why": "Меняются только will, shall, can, may.",
      "rows": [
       {
        "s": "Anna: \"I will write to you.\" → Anna said she would write to me.",
        "ok": true,
        "why": "will → would — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Tom: \"You ought to see the castle.\" → Tom said I ought to see the castle.",
        "ok": true,
        "why": "ought to не меняется — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Ben: \"I can't swim.\" → Ben said he couldn't swim.",
        "ok": true,
        "why": "can't → couldn't — всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Lucy: \"I may come.\" → Lucy said she may come.",
        "ok": false,
        "why": "may → *might*: Lucy said she might come.",
        "brief": "Нужно might."
       },
       {
        "s": "Mr Hill: \"You mustn't be late.\" → Mr Hill said we wouldn't be late.",
        "ok": false,
        "why": "mustn't не меняется: Mr Hill said we *mustn't* be late.",
        "brief": "Нужно mustn't."
       },
       {
        "s": "Kate: \"We might go to Brighton.\" → Kate said they might go to Brighton.",
        "ok": true,
        "why": "might не меняется — всё верно.",
        "brief": "Всё верно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Меняются will, shall, can, may. А should, ought to, had better, mustn't, would, could, might, used to при пересказе остаются.",
   "items": [
    {
     "q": "Три слова при пересказе с said меняются, а одно — нет. Какое лишнее?",
     "cards": [
      {
       "t": "should",
       "ok": true,
       "why": "Лишнее: *should* при пересказе не меняется."
      },
      {
       "t": "will",
       "why": "*will* → would — меняется."
      },
      {
       "t": "can",
       "why": "*can* → could — меняется."
      },
      {
       "t": "may",
       "why": "*may* → might — меняется."
      }
     ],
     "why": "should остаётся, а will, can, may меняются.",
     "retry": {
      "q": "Три слова при пересказе с said меняются, а одно — нет. Какое лишнее?",
      "cards": [
       {
        "t": "ought to",
        "ok": true,
        "why": "Лишнее: *ought to* при пересказе не меняется."
       },
       {
        "t": "will",
        "why": "*will* → would — меняется."
       },
       {
        "t": "shall",
        "why": "*shall* → would — меняется."
       },
       {
        "t": "can",
        "why": "*can* → could — меняется."
       }
      ],
      "why": "ought to остаётся, а will, shall, can меняются."
     }
    },
    {
     "q": "Три слова при пересказе не меняются, а одно меняется. Какое лишнее?",
     "cards": [
      {
       "t": "may",
       "ok": true,
       "why": "Лишнее: *may* меняется на might."
      },
      {
       "t": "might",
       "why": "*might* не меняется."
      },
      {
       "t": "had better",
       "why": "*had better* не меняется."
      },
      {
       "t": "used to",
       "why": "*used to* не меняется."
      }
     ],
     "why": "may → might, остальные остаются.",
     "retry": {
      "q": "Три слова при пересказе не меняются, а одно меняется. Какое лишнее?",
      "cards": [
       {
        "t": "can",
        "ok": true,
        "why": "Лишнее: *can* меняется на could."
       },
       {
        "t": "could",
        "why": "*could* не меняется."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* не меняется."
       },
       {
        "t": "would",
        "why": "*would* не меняется."
       }
      ],
      "why": "can → could, остальные остаются."
     }
    }
   ]
  }
 ]
};
