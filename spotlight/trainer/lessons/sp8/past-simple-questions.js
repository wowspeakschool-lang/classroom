/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-simple-questions",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Simple",
 "title": "Past Simple: didn't invite, Did you call? Yes, I did.",
 "memo": {
  "rule": "В отрицании и вопросе Past Simple появляется помощник {p:did}. После него глагол — в *начальной* форме, без -ed.",
  "table": {
   "head": [
    "",
    "Как строим",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "глагол + -ed",
     "I invit{o:ed} Tom.\nЯ пригласил Тома."
    ],
    [
     "{r:−}",
     "{r:didn't} + глагол",
     "I {r:didn't} invite Tom.\nЯ не пригласил Тома."
    ],
    [
     "{p:?}",
     "{p:Did} + кто + глагол",
     "{p:Did} you invite Tom?\nТы пригласил Тома?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Краткие ответы",
    "head": [
     "",
     "Как строим",
     "Пример"
    ],
    "rows": [
     [
      "{g:Да}",
      "Yes, + кто + {g:did}.",
      "Did Kate call you?\n— Yes, she {g:did}.\nДа, звонила."
     ],
     [
      "{r:Нет}",
      "No, + кто + {r:didn't}.",
      "Did they walk home?\n— No, they {r:didn't}.\nНет, не пешком."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I didn't invited Tom.",
    "good": "I didn't invite Tom.",
    "why": "После didn't — без -ed."
   },
   {
    "bad": "Did you called her?",
    "good": "Did you call her?",
    "why": "После Did … — без -ed."
   },
   {
    "bad": "Did Ben help you? — Yes, he helped.",
    "good": "Yes, he did.",
    "why": "В кратком ответе — *did / didn't*."
   }
  ],
  "remember": "Пришёл {p:did} — ушло *-ed*: She play{o:ed}. → She {r:didn't} play. → {p:Did} she play?",
  "note": "did — одно для всех: I, you, he, she, we, they. didn't = did not.",
  "examples": [
   {
    "en": "We didn't stay long at the party.",
    "ru": "Мы недолго пробыли на вечеринке."
   },
   {
    "en": "Did you enjoy the school disco?",
    "ru": "Тебе понравилась школьная дискотека?"
   },
   {
    "en": "Did Mia reply to your message? — No, she didn't.",
    "ru": "Мия ответила на твоё сообщение? — Нет."
   },
   {
    "en": "Did your parents like my present? — Yes, they did.",
    "ru": "Твоим родителям понравился мой подарок? — Да."
   }
  ]
 },
 "exercises": [
  {
   "type": "transform",
   "title": "Сделай отрицание",
   "say": "Перепиши предложение с didn't.",
   "hint": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
   "items": [
    {
     "src": "Kate invited Ben to her party.",
     "task": "Сделай отрицание.",
     "answers": [
      "Kate didn't invite Ben to her party.",
      "Kate did not invite Ben to her party."
     ],
     "why": "didn't + *invite* — без -d.",
     "wrong": [
      {
       "a": [
        "Kate didn't invited Ben to her party.",
        "Kate did not invited Ben to her party."
       ],
       "why": "После didn't глагол без -ed: didn't *invite*."
      },
      {
       "a": [
        "Kate not invited Ben to her party."
       ],
       "why": "Отрицание в прошлом — через *didn't*: Kate didn't invite."
      }
     ],
     "other": "Поставь didn't перед глаголом, а invited верни в начальную форму.",
     "retry": {
      "src": "Jack helped me with my homework.",
      "task": "Сделай отрицание.",
      "answers": [
       "Jack didn't help me with my homework.",
       "Jack did not help me with my homework."
      ],
      "why": "didn't + *help* — без -ed.",
      "wrong": [
       {
        "a": [
         "Jack didn't helped me with my homework.",
         "Jack did not helped me with my homework."
        ],
        "why": "После didn't глагол без -ed: didn't *help*."
       },
       {
        "a": [
         "Jack not helped me with my homework."
        ],
        "why": "Отрицание в прошлом — через *didn't*: Jack didn't help."
       }
      ],
      "other": "Поставь didn't перед глаголом, а helped верни в начальную форму."
     }
    },
    {
     "src": "We chatted for hours.",
     "task": "Сделай отрицание.",
     "answers": [
      "We didn't chat for hours.",
      "We did not chat for hours."
     ],
     "why": "didn't + *chat* — без -ted.",
     "wrong": [
      {
       "a": [
        "We didn't chatted for hours.",
        "We did not chatted for hours."
       ],
       "why": "После didn't глагол без -ed: didn't *chat*."
      },
      {
       "a": [
        "We didn't chatt for hours."
       ],
       "why": "Удвоение — только перед -ed. Начальная форма — *chat*."
      }
     ],
     "other": "Поставь didn't перед глаголом, а chatted верни в начальную форму.",
     "retry": {
      "src": "My sister tidied her room.",
      "task": "Сделай отрицание.",
      "answers": [
       "My sister didn't tidy her room.",
       "My sister did not tidy her room."
      ],
      "why": "didn't + *tidy* — снова с y.",
      "wrong": [
       {
        "a": [
         "My sister didn't tidied her room.",
         "My sister did not tidied her room."
        ],
        "why": "После didn't глагол без -ed: didn't *tidy*."
       },
       {
        "a": [
         "My sister didn't tidi her room.",
         "My sister didn't tidie her room."
        ],
        "why": "Начальная форма — *tidy*, с y на конце."
       }
      ],
      "other": "Поставь didn't перед глаголом, а tidied верни в начальную форму."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верный вариант",
   "hint": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
   "items": [
    {
     "q": "We ___ the film. It was boring.",
     "opts": [
      {
       "t": "didn't enjoy",
       "ok": true,
       "why": "didn't + глагол без -ed: *didn't enjoy*."
      },
      {
       "t": "didn't enjoyed",
       "why": "После didn't -ed не нужно: *didn't enjoy*."
      },
      {
       "t": "not enjoyed",
       "why": "Отрицание в прошлом — через didn't: *didn't enjoy*."
      }
     ],
     "retry": {
      "q": "Ben ___ to my message yesterday.",
      "opts": [
       {
        "t": "didn't reply",
        "ok": true,
        "why": "didn't + глагол без -ed: *didn't reply*."
       },
       {
        "t": "didn't replied",
        "why": "После didn't -ed не нужно: *didn't reply*."
       },
       {
        "t": "doesn't reply",
        "why": "Это было вчера — нужно *didn't*: didn't reply."
       }
      ]
     }
    },
    {
     "q": "___ you call your gran last weekend?",
     "opts": [
      {
       "t": "Did",
       "ok": true,
       "why": "Вопрос о прошлом: *Did* you call…?"
      },
      {
       "t": "Do",
       "why": "Это было в прошлые выходные — нужно *Did*."
      },
      {
       "t": "Were",
       "why": "С глаголом call вопрос строим через *Did*: Did you call…?"
      }
     ],
     "retry": {
      "q": "___ Lucy dance at the party?",
      "opts": [
       {
        "t": "Did",
        "ok": true,
        "why": "Вопрос о прошлом: *Did* Lucy dance…?"
       },
       {
        "t": "Does",
        "why": "Вечеринка уже прошла — нужно *Did*."
       },
       {
        "t": "Was",
        "why": "С глаголом dance вопрос строим через *Did*: Did Lucy dance…?"
       }
      ]
     }
    },
    {
     "q": "Did Tom help you? — Yes, he ___.",
     "opts": [
      {
       "t": "did",
       "ok": true,
       "why": "Краткий ответ: Yes, he *did*."
      },
      {
       "t": "helped",
       "why": "В кратком ответе глагол не повторяют: Yes, he *did*."
      },
      {
       "t": "does",
       "why": "Вопрос о прошлом — и ответ в прошлом: Yes, he *did*."
      }
     ],
     "retry": {
      "q": "Did your friends like the cake? — No, they ___.",
      "opts": [
       {
        "t": "didn't",
        "ok": true,
        "why": "Краткий ответ: No, they *didn't*."
       },
       {
        "t": "didn't like",
        "why": "В кратком ответе глагол не повторяют: No, they *didn't*."
       },
       {
        "t": "don't",
        "why": "Вопрос о прошлом — и ответ в прошлом: No, they *didn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — краткий ответ",
   "hint": "Смотри, о ком вопрос: Did Mia…? — she; Did your parents…? — they. Да — did, нет — didn't.",
   "items": [
    {
     "pairs": [
      {
       "l": "Did you visit your cousins?",
       "r": "Yes, I did.",
       "why": "Спросили «ты» — отвечаем *I*: Yes, I did."
      },
      {
       "l": "Did Mia call you?",
       "r": "No, she didn't.",
       "why": "Mia — *she*: No, she didn't."
      },
      {
       "l": "Did your parents like the film?",
       "r": "Yes, they did.",
       "why": "your parents — *they*: Yes, they did."
      },
      {
       "l": "Did Tom play football?",
       "r": "No, he didn't.",
       "why": "Tom — *he*: No, he didn't."
      },
      {
       "l": "Did it rain yesterday?",
       "r": "Yes, it did.",
       "why": "it — *it*: Yes, it did."
      },
      {
       "l": "Did you and Ben walk home?",
       "r": "No, we didn't.",
       "why": "Спросили «вы с Беном» — отвечаем *we*: No, we didn't."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Did you enjoy the party?",
        "r": "No, I didn't.",
        "why": "Спросили «ты» — отвечаем *I*: No, I didn't."
       },
       {
        "l": "Did Kate invite you?",
        "r": "Yes, she did.",
        "why": "Kate — *she*: Yes, she did."
       },
       {
        "l": "Did the twins dance?",
        "r": "No, they didn't.",
        "why": "the twins — *they*: No, they didn't."
       },
       {
        "l": "Did your dad cook dinner?",
        "r": "Yes, he did.",
        "why": "your dad — *he*: Yes, he did."
       },
       {
        "l": "Did the film start on time?",
        "r": "No, it didn't.",
        "why": "the film — *it*: No, it didn't."
       },
       {
        "l": "Did you and Mia stay late?",
        "r": "Yes, we did.",
        "why": "Спросили «вы с Мией» — отвечаем *we*: Yes, we did."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
   "items": [
    {
     "ru": "Тебе понравилась вечеринка?",
     "words": [
      "Did",
      "you",
      "enjoy",
      "the",
      "party"
     ],
     "extra": [
      "enjoyed"
     ],
     "extraWhy": {
      "enjoyed": "После Did глагол без -ed: Did you *enjoy*…?"
     },
     "answer": "Did you enjoy the party?",
     "why": "Did + кто + глагол без -ed: *Did you enjoy*…?",
     "wrong": [
      {
       "a": "You did enjoy the party",
       "why": "Вопрос начинается с *Did*: Did you enjoy…?"
      },
      {
       "a": "Did enjoy you the party",
       "why": "Сначала кто, потом глагол: Did *you enjoy*…?"
      }
     ],
     "other": "Начни с Did, потом кто, потом глагол.",
     "retry": {
      "ru": "Кейт помогла тебе с проектом?",
      "words": [
       "Did",
       "Kate",
       "help",
       "you",
       "with",
       "your",
       "project"
      ],
      "extra": [
       "helped"
      ],
      "extraWhy": {
       "helped": "После Did глагол без -ed: Did Kate *help*…?"
      },
      "answer": "Did Kate help you with your project?",
      "why": "Did + кто + глагол без -ed: *Did Kate help*…?",
      "wrong": [
       {
        "a": "Kate did help you with your project",
        "why": "Вопрос начинается с *Did*: Did Kate help…?"
       },
       {
        "a": "Did help Kate you with your project",
        "why": "Сначала кто, потом глагол: Did *Kate help*…?"
       }
      ],
      "other": "Начни с Did, потом кто, потом глагол."
     }
    },
    {
     "ru": "Мой брат не убрал свою комнату.",
     "words": [
      "My",
      "brother",
      "didn't",
      "tidy",
      "his",
      "room"
     ],
     "extra": [
      "tidied"
     ],
     "extraWhy": {
      "tidied": "После didn't глагол без -ed: didn't *tidy*."
     },
     "answer": "My brother didn't tidy his room.",
     "why": "didn't стоит перед глаголом, глагол без -ed: *didn't tidy*.",
     "wrong": [
      {
       "a": "My brother tidy didn't his room",
       "why": "didn't стоит *перед* глаголом: didn't tidy."
      },
      {
       "a": "Didn't my brother tidy his room",
       "why": "Это не вопрос, а отрицание: My brother *didn't tidy*…"
      }
     ],
     "other": "Начни с My brother, потом didn't и глагол.",
     "retry": {
      "ru": "Мы не остались после концерта.",
      "words": [
       "We",
       "didn't",
       "stay",
       "after",
       "the",
       "concert"
      ],
      "extra": [
       "stayed"
      ],
      "extraWhy": {
       "stayed": "После didn't глагол без -ed: didn't *stay*."
      },
      "answer": "We didn't stay after the concert.",
      "why": "didn't стоит перед глаголом, глагол без -ed: *didn't stay*.",
      "wrong": [
       {
        "a": "We stay didn't after the concert",
        "why": "didn't стоит *перед* глаголом: didn't stay."
       },
       {
        "a": "Didn't we stay after the concert",
        "why": "Это не вопрос, а отрицание: We *didn't stay*…"
       }
      ],
      "other": "Начни с We, потом didn't и глагол."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши did, didn't или глагол",
   "say": "Если в скобках есть not — составь отрицание, если только глагол — поставь его в нужную форму.",
   "hint": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
   "items": [
    {
     "q": "Did Leo phone you last night? — No, he ___.",
     "answers": [
      "didn't",
      "did not"
     ],
     "why": "Краткий ответ «нет»: No, he *didn't*.",
     "wrong": [
      {
       "a": [
        "didn't phone",
        "doesn't",
        "not"
       ],
       "why": "Краткий ответ «нет» — только *didn't*, без глагола: No, he didn't."
      },
      {
       "a": [
        "did"
       ],
       "why": "did — это «да». Ответ начинается с No — нужно *didn't*."
      }
     ],
     "other": "Нужно одно слово для краткого ответа.",
     "retry": {
      "q": "Did Sophie like her present? — Yes, she ___.",
      "answers": [
       "did"
      ],
      "why": "Краткий ответ «да»: Yes, she *did*.",
      "wrong": [
       {
        "a": [
         "liked",
         "did like",
         "does"
        ],
        "why": "Краткий ответ «да» — только *did*: Yes, she did."
       },
       {
        "a": [
         "didn't"
        ],
        "why": "didn't — это «нет». Ответ начинается с Yes — нужно *did*."
       }
      ],
      "other": "Нужно одно слово для краткого ответа."
     }
    },
    {
     "q": "Sam ___ (not / answer) my message.",
     "answers": [
      "didn't answer",
      "did not answer"
     ],
     "why": "didn't + глагол без -ed: *didn't answer*.",
     "wrong": [
      {
       "a": [
        "didn't answered",
        "did not answered"
       ],
       "why": "После didn't -ed не нужно: *didn't answer*."
      },
      {
       "a": [
        "not answered",
        "doesn't answer"
       ],
       "why": "Отрицание в прошлом: *didn't answer*."
      }
     ],
     "other": "Нужно отрицание из двух слов: didn't + глагол.",
     "retry": {
      "q": "The guests ___ (not / stay) for dinner.",
      "answers": [
       "didn't stay",
       "did not stay"
      ],
      "why": "didn't + глагол без -ed: *didn't stay*.",
      "wrong": [
       {
        "a": [
         "didn't stayed",
         "did not stayed"
        ],
        "why": "После didn't -ed не нужно: *didn't stay*."
       },
       {
        "a": [
         "not stayed",
         "don't stay"
        ],
        "why": "Отрицание в прошлом: *didn't stay*."
       }
      ],
      "other": "Нужно отрицание из двух слов: didn't + глагол."
     }
    },
    {
     "q": "___ your parents enjoy the concert?",
     "answers": [
      "Did"
     ],
     "why": "Вопрос о прошлом: *Did* your parents enjoy…?",
     "wrong": [
      {
       "a": [
        "Do",
        "Does"
       ],
       "why": "Концерт уже был — нужно *Did*."
      },
      {
       "a": [
        "Were",
        "Was"
       ],
       "why": "С глаголом enjoy вопрос строим через *Did*."
      }
     ],
     "other": "Нужно одно слово в начале вопроса.",
     "retry": {
      "q": "___ Ben walk you home after the disco?",
      "answers": [
       "Did"
      ],
      "why": "Вопрос о прошлом: *Did* Ben walk…?",
      "wrong": [
       {
        "a": [
         "Do",
         "Does"
        ],
        "why": "Дискотека уже была — нужно *Did*."
       },
       {
        "a": [
         "Were",
         "Was"
        ],
        "why": "С глаголом walk вопрос строим через *Did*."
       }
      ],
      "other": "Нужно одно слово в начале вопроса."
     }
    },
    {
     "q": "Did you ___ (watch) the match yesterday?",
     "answers": [
      "watch"
     ],
     "why": "После Did глагол без -ed: Did you *watch*…?",
     "wrong": [
      {
       "a": [
        "watched",
        "watches"
       ],
       "why": "После Did -ed не нужно: Did you *watch*…?"
      }
     ],
     "other": "Нужен глагол watch в нужной форме.",
     "retry": {
      "q": "Did Anna ___ (introduce) you to her friends?",
      "answers": [
       "introduce"
      ],
      "why": "После Did глагол без -ed: Did Anna *introduce*…?",
      "wrong": [
       {
        "a": [
         "introduced",
         "introduces"
        ],
        "why": "После Did -d не нужно: Did Anna *introduce*…?"
       }
      ],
      "other": "Нужен глагол introduce в нужной форме."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новенький в классе",
   "hint": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Эмма расспрашивает Джека про нового одноклассника.",
     "lines": [
      {
       "who": 0,
       "t": "___ you talk to the new boy yesterday?",
       "opts": [
        {
         "t": "Did",
         "ok": true,
         "why": "Вопрос о вчерашнем дне: *Did* you talk…?"
        },
        {
         "t": "Do",
         "why": "Это было вчера — нужно *Did*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I ___. His name's Max. He's from Scotland.",
       "opts": [
        {
         "t": "did",
         "ok": true,
         "why": "Краткий ответ «да»: Yes, I *did*."
        },
        {
         "t": "talked",
         "why": "В кратком ответе глагол не повторяют: Yes, I *did*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did he ___ to join our football team?",
       "opts": [
        {
         "t": "want",
         "ok": true,
         "why": "После Did глагол без -ed: Did he *want*…?"
        },
        {
         "t": "wanted",
         "why": "После Did -ed не нужно: Did he *want*…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "I don't know. I ___ him.",
       "opts": [
        {
         "t": "didn't ask",
         "ok": true,
         "why": "didn't + глагол без -ed: *didn't ask*."
        },
        {
         "t": "didn't asked",
         "why": "После didn't -ed не нужно: *didn't ask*."
        },
        {
         "t": "not asked",
         "why": "Отрицание в прошлом — через didn't: *didn't ask*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's ask him together tomorrow!"
      }
     ],
     "retry": {
      "names": [
       "Lucy",
       "Leo"
      ],
      "scene": "Люси расспрашивает Лео про семейный праздник.",
      "lines": [
       {
        "who": 0,
        "t": "___ your grandparents visit you at the weekend?",
        "opts": [
         {
          "t": "Did",
          "ok": true,
          "why": "Выходные прошли: *Did* your grandparents visit…?"
         },
         {
          "t": "Were",
          "why": "С глаголом visit вопрос строим через *Did*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they ___. We had a big family dinner.",
        "opts": [
         {
          "t": "did",
          "ok": true,
          "why": "Краткий ответ «да»: Yes, they *did*."
         },
         {
          "t": "were",
          "why": "Вопрос был с Did — и ответ с *did*: Yes, they did."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did your mum ___ her famous apple pie?",
        "opts": [
         {
          "t": "bake",
          "ok": true,
          "why": "После Did глагол без -ed: Did your mum *bake*…?"
         },
         {
          "t": "baked",
          "why": "После Did -d не нужно: Did your mum *bake*…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, she ___. She was too tired. But my dad cooked pasta!",
        "opts": [
         {
          "t": "didn't",
          "ok": true,
          "why": "Краткий ответ «нет»: No, she *didn't*."
         },
         {
          "t": "doesn't",
          "why": "Речь о прошлых выходных — нужно *didn't*."
         },
         {
          "t": "didn't bake",
          "why": "В кратком ответе глагол не повторяют: No, she *didn't*."
         }
        ]
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Утверждение, отрицание или вопрос?",
   "hint": "Есть -ed — утверждение. didn't перед глаголом — отрицание. Did в начале — вопрос.",
   "items": [
    {
     "cols": [
      "+ утверждение",
      "− отрицание",
      "? вопрос"
     ],
     "why": "Утверждение — глагол с -ed; отрицание — didn't + глагол; вопрос — Did + кто + глагол.",
     "cards": [
      {
       "t": "They stayed for an hour.",
       "c": 0,
       "why": "Глагол с -ed — утверждение."
      },
      {
       "t": "Kate smiled at me.",
       "c": 0,
       "why": "Глагол с -ed — утверждение."
      },
      {
       "t": "We didn't stay long.",
       "c": 1,
       "why": "didn't + глагол — отрицание."
      },
      {
       "t": "Ben didn't reply.",
       "c": 1,
       "why": "didn't + глагол — отрицание."
      },
      {
       "t": "Did they stay long?",
       "c": 2,
       "why": "Did в начале — вопрос."
      },
      {
       "t": "Did Mia call you?",
       "c": 2,
       "why": "Did в начале — вопрос."
      }
     ],
     "retry": {
      "cols": [
       "+ утверждение",
       "− отрицание",
       "? вопрос"
      ],
      "why": "Утверждение — глагол с -ed; отрицание — didn't + глагол; вопрос — Did + кто + глагол.",
      "cards": [
       {
        "t": "Lucy invited us.",
        "c": 0,
        "why": "Глагол с -ed — утверждение."
       },
       {
        "t": "We danced all night.",
        "c": 0,
        "why": "Глагол с -ed — утверждение."
       },
       {
        "t": "Tom didn't dance.",
        "c": 1,
        "why": "didn't + глагол — отрицание."
       },
       {
        "t": "I didn't call her.",
        "c": 1,
        "why": "didn't + глагол — отрицание."
       },
       {
        "t": "Did Lucy invite you?",
        "c": 2,
        "why": "Did в начале — вопрос."
       },
       {
        "t": "Did you enjoy it?",
        "c": 2,
        "why": "Did в начале — вопрос."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Глагол после did",
   "hint": "После did и didn't глагол стоит в начальной форме, без -ed.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после did или didn't.",
     "text": "Lucy didn't answer my messages yesterday. Did she drop her phone in the bath? I called her mum. Lucy didn't want to talk to anyone. Did I annoy her?",
     "ok": [
      2,
      8,
      20,
      27
     ],
     "notes": {
      "15": "*called* — глагол с -ed, перед ним нет did: обычное утверждение.",
      "1": "*didn't* — сам помощник. Отметить нужно глагол после него.",
      "22": "*talk* стоит после to (want to talk), а не после did."
     },
     "why": "После did / didn't: answer, drop, want, annoy — все в начальной форме, без -ed.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после did или didn't.",
      "text": "Did you watch the match on Saturday? I didn't watch it. My brother switched off the TV! Did your team play well? I didn't check the score.",
      "ok": [
       2,
       9,
       20,
       24
      ],
      "notes": {
       "13": "*switched* — глагол с -ed, перед ним нет did: обычное утверждение.",
       "0": "*Did* — сам помощник. Отметить нужно глагол после него.",
       "26": "*score* — «счёт», здесь это существительное."
      },
      "why": "После did / didn't: watch, watch, play, check — все в начальной форме, без -ed."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
     "rows": [
      {
       "s": "I didn't like the film.",
       "ok": true,
       "why": "didn't + like — верно.",
       "brief": "didn't like."
      },
      {
       "s": "Did you invited Tom?",
       "ok": false,
       "why": "После Did глагол без -ed: Did you *invite* Tom?",
       "brief": "Нужно invite."
      },
      {
       "s": "Did Kate phone you? — Yes, she did.",
       "ok": true,
       "why": "Краткий ответ с did — верно.",
       "brief": "Yes, she did."
      },
      {
       "s": "We not stayed at the party.",
       "ok": false,
       "why": "Отрицание в прошлом — через didn't: We *didn't stay*.",
       "brief": "Нужно didn't stay."
      },
      {
       "s": "Did they walk to school? — No, they walked.",
       "ok": false,
       "why": "В кратком ответе — didn't: No, they *didn't*.",
       "brief": "Нужно No, they didn't."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
      "rows": [
       {
        "s": "Did Ben help you?",
        "ok": true,
        "why": "Did + Ben + help — верно.",
        "brief": "Did … help."
       },
       {
        "s": "My dad didn't cooked dinner.",
        "ok": false,
        "why": "После didn't глагол без -ed: didn't *cook*.",
        "brief": "Нужно didn't cook."
       },
       {
        "s": "Did you enjoy the disco? — No, I didn't.",
        "ok": true,
        "why": "Краткий ответ с didn't — верно.",
        "brief": "No, I didn't."
       },
       {
        "s": "Do you visit your aunt last week?",
        "ok": false,
        "why": "Это было на прошлой неделе: *Did* you visit…?",
        "brief": "Нужно Did."
       },
       {
        "s": "Mia didn't reply to my email.",
        "ok": true,
        "why": "didn't + reply — верно.",
        "brief": "didn't reply."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Отрицание: didn't + глагол без -ed (didn't invite). Вопрос: Did + кто + глагол без -ed (Did you call…?). Краткий ответ: Yes, I did. / No, I didn't.",
   "items": [
    {
     "s": "She didn't liked the party.",
     "bad": 2,
     "fix": [
      "like"
     ],
     "why": "После didn't глагол без -ed: didn't *like*.",
     "wrong": [
      {
       "a": [
        "likes"
       ],
       "why": "После didn't глагол в начальной форме: *like*."
      }
     ],
     "pick": {
      "1": "*didn't* — верно: отрицание в прошлом.",
      "4": "*party* — верно."
     },
     "retry": {
      "s": "We didn't played tennis on Sunday.",
      "bad": 2,
      "fix": [
       "play"
      ],
      "why": "После didn't глагол без -ed: didn't *play*.",
      "wrong": [
       {
        "a": [
         "plays"
        ],
        "why": "После didn't глагол в начальной форме: *play*."
       }
      ],
      "pick": {
       "1": "*didn't* — верно: отрицание в прошлом.",
       "5": "*Sunday* — верно."
      }
     }
    },
    {
     "s": "Did you invited Lucy to the cinema?",
     "bad": 2,
     "fix": [
      "invite"
     ],
     "why": "После Did глагол без -ed: Did you *invite*…?",
     "wrong": [
      {
       "a": [
        "invites"
       ],
       "why": "После Did глагол в начальной форме: *invite*."
      }
     ],
     "pick": {
      "0": "*Did* — верно: вопрос о прошлом.",
      "6": "*cinema* — верно."
     },
     "retry": {
      "s": "Did Mia called you last night?",
      "bad": 2,
      "fix": [
       "call"
      ],
      "why": "После Did глагол без -ed: Did Mia *call*…?",
      "wrong": [
       {
        "a": [
         "calls"
        ],
        "why": "После Did глагол в начальной форме: *call*."
       }
      ],
      "pick": {
       "0": "*Did* — верно: вопрос о прошлом.",
       "5": "*night* — верно: last night — «вчера вечером»."
      }
     }
    },
    {
     "s": "Did they help you? — Yes, they helped.",
     "bad": 7,
     "fix": [
      "did"
     ],
     "why": "В кратком ответе глагол не повторяют: Yes, they *did*.",
     "wrong": [
      {
       "a": [
        "help",
        "do"
       ],
       "why": "Краткий ответ на вопрос с Did: Yes, they *did*."
      }
     ],
     "pick": {
      "5": "*Yes* — верно.",
      "6": "*they* — верно: ответ про них же."
     },
     "retry": {
      "s": "Did Ben phone you? — Yes, he phoned.",
      "bad": 7,
      "fix": [
       "did"
      ],
      "why": "В кратком ответе глагол не повторяют: Yes, he *did*.",
      "wrong": [
       {
        "a": [
         "phone",
         "does"
        ],
        "why": "Краткий ответ на вопрос с Did: Yes, he *did*."
       }
      ],
      "pick": {
       "5": "*Yes* — верно.",
       "6": "*he* — верно: Ben — he."
      }
     }
    }
   ]
  }
 ]
};
