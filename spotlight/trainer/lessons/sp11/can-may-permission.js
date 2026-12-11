/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-can-may-permission",
 "grade": 11,
 "group": "10+",
 "module": "Module 5 · Who are you?",
 "topic": "can (permission/request)",
 "title": "Can I…? May I…? You can't — разрешение и запрет",
 "memo": {
  "rule": "Просим и даём разрешение — {g:can} или {g:may} (may вежливее и официальнее). Запрещаем, говорим о правилах и законах — {r:can't} или {r:mustn't}.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Просим\nразрешения",
     "{g:Can} I use your phone? — другу\n{g:May} I use your phone? — вежливо: учителю, незнакомому\nМожно позвонить с твоего (вашего) телефона?"
    ],
    [
     "Разрешаем",
     "Yes, you {g:can}. / Yes, you {g:may}.\nДа, можно."
    ],
    [
     "Не разрешаем",
     "No, you {r:can't}. / I'm afraid you {r:can't}.\nНет, нельзя. / Боюсь, что нельзя."
    ],
    [
     "Запрет:\nправила,\nзакон",
     "You {r:can't} / {r:mustn't} park here.\nЗдесь нельзя парковаться."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "May I to come in?",
    "good": "May I come in?",
    "why": "После may и can — глагол *без to*."
   },
   {
    "bad": "Do I can use your pen?",
    "good": "Can I use your pen?",
    "why": "В вопросе can / may — в начале, *без do*."
   },
   {
    "bad": "You don't have to smoke here. It's against the law.",
    "good": "You can't smoke here. It's against the law.",
    "why": "Нельзя — *can't / mustn't*. don't have to — «не обязательно»."
   }
  ],
  "remember": "{g:May I…?} — вежливее, чем {g:Can I…?}. Нельзя по правилам или по закону — {r:can't / mustn't} + глагол без to.",
  "note": "Вежливо разрешить: Yes, of course. / Sure. Вежливо отказать: I'm afraid you can't. / I'm sorry, you can't.",
  "examples": [
   {
    "en": "Can I use your phone? — Yes, you can.",
    "ru": "Можно позвонить с твоего телефона? — Да, можно."
   },
   {
    "en": "May I ask you a question, Mrs Brown?",
    "ru": "Можно задать вам вопрос, миссис Браун?"
   },
   {
    "en": "You mustn't park here. It's against the law.",
    "ru": "Здесь нельзя парковаться. Это против закона."
   },
   {
    "en": "Visitors can't take photos in the museum.",
    "ru": "В музее посетителям нельзя фотографировать."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "q": "You're talking to the head teacher: \"___ I leave early today, Mrs Johnson?\"",
     "opts": [
      {
       "t": "May",
       "ok": true,
       "why": "Вежливо просим разрешения у директора — *May I…?*"
      },
      {
       "t": "Do",
       "why": "В вопросе о разрешении — *May I / Can I*, без do."
      },
      {
       "t": "Must",
       "why": "*Must I…?* — «я обязан?». А тут просим разрешения: *May I…?*"
      }
     ],
     "retry": {
      "q": "You're at a hotel. You ask the receptionist: \"___ I leave my suitcase here, please?\"",
      "opts": [
       {
        "t": "May",
        "ok": true,
        "why": "Вежливо просим разрешения у незнакомого человека — *May I…?*"
       },
       {
        "t": "Do",
        "why": "В вопросе о разрешении — *May I / Can I*, без do."
       },
       {
        "t": "Must",
        "why": "*Must I…?* — «я обязан?». А тут просим разрешения: *May I…?*"
       }
      ]
     }
    },
    {
     "q": "The sign says \"No cycling\". You ___ ride your bike in this park.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Табличка запрещает — *can't*: здесь нельзя."
      },
      {
       "t": "don't have to",
       "why": "*don't have to* — «не обязательно». А табличка запрещает: *can't*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно». А тут запрет: *can't*."
      }
     ],
     "retry": {
      "q": "It's against the law. You ___ drive without a licence.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Против закона — *mustn't*: нельзя."
       },
       {
        "t": "don't have to",
        "why": "*don't have to* — «не обязательно». А это запрещено законом: *mustn't*."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно». А тут запрет: *mustn't*."
       }
      ]
     }
    },
    {
     "q": "— Can I borrow your bike? — Yes, of course you ___.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Разрешаем — *Yes, you can*."
      },
      {
       "t": "do",
       "why": "На Can I…? отвечают тем же глаголом: *Yes, you can*."
      },
      {
       "t": "must",
       "why": "*you must* — «ты обязан». А мы просто разрешаем: *you can*."
      }
     ],
     "retry": {
      "q": "— May I use the computer? — Yes, you ___.",
      "opts": [
       {
        "t": "may",
        "ok": true,
        "why": "Разрешаем — *Yes, you may* (или you can)."
       },
       {
        "t": "do",
        "why": "На May I…? отвечают модальным глаголом: *Yes, you may*."
       },
       {
        "t": "must",
        "why": "*you must* — «ты обязан». А мы просто разрешаем: *you may*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно или нельзя?",
   "say": "Как это сказать по-английски — с can / may или с can't / mustn't?",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "cols": [
      "can / may — можно",
      "can't / mustn't — нельзя"
     ],
     "cards": [
      {
       "t": "Можно мне войти?",
       "c": 0,
       "why": "Просим разрешения: *Can / May* I come in?"
      },
      {
       "t": "Здесь нельзя курить.",
       "c": 1,
       "why": "Запрет: You *can't / mustn't* smoke here."
      },
      {
       "t": "На экзамене можно пользоваться словарём.",
       "c": 0,
       "why": "Разрешение: You *can / may* use a dictionary in the exam."
      },
      {
       "t": "Детям до 16 лет нельзя водить машину.",
       "c": 1,
       "why": "Запрет по закону: Children under 16 *can't / mustn't* drive."
      },
      {
       "t": "Да, конечно, можешь взять мой велосипед.",
       "c": 0,
       "why": "Разрешаем: Yes, of course you *can* take my bike."
      },
      {
       "t": "В музее нельзя трогать картины.",
       "c": 1,
       "why": "Запрет по правилам: You *can't / mustn't* touch the paintings."
      }
     ],
     "why": "Можно — *can / may*. Нельзя по правилам или закону — *can't / mustn't*.",
     "retry": {
      "cols": [
       "can / may — можно",
       "can't / mustn't — нельзя"
      ],
      "cards": [
       {
        "t": "Можно мне открыть окно?",
        "c": 0,
        "why": "Просим разрешения: *Can / May* I open the window?"
       },
       {
        "t": "Здесь нельзя парковаться.",
        "c": 1,
        "why": "Запрет: You *can't / mustn't* park here."
       },
       {
        "t": "Посетителям можно фотографировать в саду.",
        "c": 0,
        "why": "Разрешение: Visitors *can / may* take photos in the garden."
       },
       {
        "t": "В самолёте нельзя пользоваться телефоном при взлёте.",
        "c": 1,
        "why": "Запрет по правилам: You *can't / mustn't* use your phone during take-off."
       },
       {
        "t": "Да, можете сесть здесь.",
        "c": 0,
        "why": "Разрешаем: Yes, you *can / may* sit here."
       },
       {
        "t": "В библиотеке нельзя есть.",
        "c": 1,
        "why": "Запрет по правилам: You *can't / mustn't* eat in the library."
       }
      ],
      "why": "Можно — *can / may*. Нельзя по правилам или закону — *can't / mustn't*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Впиши одно слово. Если подходят несколько — засчитаем любое верное.",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "q": "— ___ I open the window? It's hot in here. — Yes, of course.",
     "answers": [
      "Can",
      "May",
      "Could"
     ],
     "why": "Просим разрешения — *Can / May I*…?",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "В вопросе о разрешении — *Can / May I*…?, без do."
      },
      {
       "a": [
        "Must"
       ],
       "why": "*Must I…?* — «я обязан?». А тут просим разрешения: *Can / May I*…?"
      }
     ],
     "other": "Можно? — Can I…? / May I…?",
     "retry": {
      "q": "— ___ I use your pen for a minute? — Sure, here you are.",
      "answers": [
       "Can",
       "May",
       "Could"
      ],
      "why": "Просим разрешения — *Can / May I*…?",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "В вопросе о разрешении — *Can / May I*…?, без do."
       },
       {
        "a": [
         "Must"
        ],
        "why": "*Must I…?* — «я обязан?». А тут просим разрешения: *Can / May I*…?"
       }
      ],
      "other": "Можно? — Can I…? / May I…?"
     }
    },
    {
     "q": "I'm sorry, you ___ go in. The museum is closed today.",
     "answers": [
      "can't",
      "cannot",
      "mustn't"
     ],
     "why": "Нельзя — *can't*.",
     "wrong": [
      {
       "a": [
        "needn't"
       ],
       "why": "*needn't* — «не нужно». А войти нельзя, музей закрыт: *can't*."
      },
      {
       "a": [
        "can"
       ],
       "why": "*can* — «можно». А музей закрыт — нельзя: *can't*."
      }
     ],
     "other": "Нельзя — can't / mustn't.",
     "retry": {
      "q": "You ___ use your phones during the test. It's against the rules.",
      "answers": [
       "can't",
       "cannot",
       "mustn't"
      ],
      "why": "Против правил — *can't / mustn't*.",
      "wrong": [
       {
        "a": [
         "needn't"
        ],
        "why": "*needn't* — «не нужно». А это против правил: *can't / mustn't*."
       },
       {
        "a": [
         "can"
        ],
        "why": "*can* — «можно». А это против правил: *can't*."
       }
      ],
      "other": "Нельзя — can't / mustn't."
     }
    },
    {
     "q": "— May I ask you a question? — Yes, you ___.",
     "answers": [
      "may",
      "can"
     ],
     "why": "Разрешаем — *Yes, you may / can*.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Отвечаем модальным глаголом: *Yes, you may*."
      },
      {
       "a": [
        "must"
       ],
       "why": "*you must* — «ты обязан». А мы разрешаем: *you may / can*."
      }
     ],
     "other": "Да, можно — Yes, you can / may.",
     "retry": {
      "q": "— Can I stay up late tonight, Mum? — No, you ___. You've got school tomorrow.",
      "answers": [
       "can't",
       "cannot"
      ],
      "why": "Не разрешаем — *No, you can't*.",
      "wrong": [
       {
        "a": [
         "don't"
        ],
        "why": "Отвечаем тем же глаголом: *No, you can't*."
       },
       {
        "a": [
         "needn't"
        ],
        "why": "*needn't* — «не нужно». А мама не разрешает: *can't*."
       }
      ],
      "other": "Нет, нельзя — No, you can't."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В музее",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "names": [
      "Ella",
      "Mr Jones"
     ],
     "scene": "Элла пришла в музей и разговаривает со смотрителем.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me, ___ I take photos in this room?",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Вежливо спрашиваем незнакомого взрослого — *May I…?*"
        },
        {
         "t": "do",
         "why": "В вопросе о разрешении — *May I / Can I*, без do."
        }
       ]
      },
      {
       "who": 1,
       "t": "I'm afraid you ___. Photos aren't allowed in the museum.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Не разрешаем — *you can't*."
        },
        {
         "t": "don't have to",
         "why": "*don't have to* — «не обязательно». А фотографировать запрещено: *can't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, I see. ___ I leave my bag here?",
       "opts": [
        {
         "t": "Can",
         "ok": true,
         "why": "Просим разрешения — *Can I…?*"
        },
        {
         "t": "Must",
         "why": "*Must I…?* — «я обязана?». А Элла просит разрешения: *Can I…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you ___. It will be safe here.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Разрешаем — *Yes, you can*."
        },
        {
         "t": "must",
         "why": "*you must* — «ты обязана». А смотритель разрешает: *you can*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you. And is there a café?"
      },
      {
       "who": 1,
       "t": "Yes, on the first floor. Visitors ___ eat in the galleries, but you can eat in the café.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "Запрет по правилам — *mustn't*."
        },
        {
         "t": "needn't",
         "why": "*needn't* — «не нужно». А есть в залах запрещено: *mustn't*."
        }
       ]
      }
     ],
     "why": "Можно? — *May / Can I…?* Да — *you can*. Нельзя — *can't / mustn't*.",
     "retry": {
      "names": [
       "Jake",
       "Ms Hall"
      ],
      "scene": "Джейк пришёл в бассейн и говорит со спасателем.",
      "lines": [
       {
        "who": 0,
        "t": "Excuse me, ___ I use the big pool?",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "Вежливо спрашиваем незнакомого взрослого — *May I…?*"
         },
         {
          "t": "do",
          "why": "В вопросе о разрешении — *May I / Can I*, без do."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you ___. You're over twelve, aren't you?",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Разрешаем — *Yes, you can*."
         },
         {
          "t": "must",
          "why": "*you must* — «ты обязан». А спасатель разрешает: *you can*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, I'm thirteen. ___ I jump in from the side?",
        "opts": [
         {
          "t": "Can",
          "ok": true,
          "why": "Просим разрешения — *Can I…?*"
         },
         {
          "t": "Must",
          "why": "*Must I…?* — «я обязан?». А Джейк просит разрешения: *Can I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, you ___. It's dangerous. Use the steps, please.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Не разрешаем — *No, you can't*."
         },
         {
          "t": "don't have to",
          "why": "*don't have to* — «не обязательно». А прыгать запрещено: *can't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. And can I take my phone in?"
       },
       {
        "who": 1,
        "t": "No. Swimmers ___ take phones near the pool. Leave it in your locker.",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Запрет по правилам — *mustn't*."
         },
         {
          "t": "needn't",
          "why": "*needn't* — «не нужно». А это запрещено правилами: *mustn't*."
         }
        ]
       }
      ],
      "why": "Можно? — *May / Can I…?* Да — *you can*. Нельзя — *can't / mustn't*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши, как сказано в задании.",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "src": "Is it OK if I open the window?",
     "task": "Спроси вежливо. Начни так: May I …",
     "answers": [
      "May I open the window?"
     ],
     "why": "Вежливая просьба — *May I open* the window?",
     "wrong": [
      {
       "a": [
        "May I to open the window?"
       ],
       "why": "После may — глагол без to: May I *open*…?"
      },
      {
       "a": [
        "May I opening the window?"
       ],
       "why": "После may — начальная форма глагола: *open*."
      }
     ],
     "other": "May I + глагол без to?",
     "retry": {
      "src": "Is it OK if I ask you a question?",
      "task": "Спроси вежливо. Начни так: May I …",
      "answers": [
       "May I ask you a question?"
      ],
      "why": "Вежливая просьба — *May I ask* you a question?",
      "wrong": [
       {
        "a": [
         "May I to ask you a question?"
        ],
        "why": "После may — глагол без to: May I *ask*…?"
       },
       {
        "a": [
         "May I asking you a question?"
        ],
        "why": "После may — начальная форма глагола: *ask*."
       }
      ],
      "other": "May I + глагол без to?"
     }
    },
    {
     "src": "Табличка у озера: NO SWIMMING",
     "task": "Скажи словами. Начни так: You … here.",
     "answers": [
      "You can't swim here.",
      "You cannot swim here.",
      "You mustn't swim here.",
      "You must not swim here."
     ],
     "why": "Запрет — *You can't (mustn't) swim* here.",
     "wrong": [
      {
       "a": [
        "You don't have to swim here."
       ],
       "why": "*don't have to* — «не обязательно». Табличка запрещает: *can't / mustn't*."
      },
      {
       "a": [
        "You needn't swim here."
       ],
       "why": "*needn't* — «не нужно». Табличка запрещает: *can't / mustn't*."
      }
     ],
     "other": "Нельзя — can't / mustn't + глагол без to.",
     "retry": {
      "src": "Табличка в парке: NO SMOKING",
      "task": "Скажи словами. Начни так: You … here.",
      "answers": [
       "You can't smoke here.",
       "You cannot smoke here.",
       "You mustn't smoke here.",
       "You must not smoke here."
      ],
      "why": "Запрет — *You can't (mustn't) smoke* here.",
      "wrong": [
       {
        "a": [
         "You don't have to smoke here."
        ],
        "why": "*don't have to* — «не обязательно». Табличка запрещает: *can't / mustn't*."
       },
       {
        "a": [
         "You needn't smoke here."
        ],
        "why": "*needn't* — «не нужно». Табличка запрещает: *can't / mustn't*."
       }
      ],
      "other": "Нельзя — can't / mustn't + глагол без to."
     }
    },
    {
     "src": "Students are allowed to use dictionaries in the exam.",
     "task": "Начни так: Students …",
     "answers": [
      "Students can use dictionaries in the exam.",
      "Students may use dictionaries in the exam."
     ],
     "why": "Разрешено — *Students can (may) use* dictionaries.",
     "wrong": [
      {
       "a": [
        "Students must use dictionaries in the exam."
       ],
       "why": "*must* — «обязаны». А тут просто разрешено: *can / may*."
      },
      {
       "a": [
        "Students can to use dictionaries in the exam.",
        "Students may to use dictionaries in the exam."
       ],
       "why": "После can / may — глагол без to: can *use*."
      }
     ],
     "other": "Разрешено — can / may + глагол без to.",
     "retry": {
      "src": "Visitors are allowed to take photos in the garden.",
      "task": "Начни так: Visitors …",
      "answers": [
       "Visitors can take photos in the garden.",
       "Visitors may take photos in the garden."
      ],
      "why": "Разрешено — *Visitors can (may) take* photos.",
      "wrong": [
       {
        "a": [
         "Visitors must take photos in the garden."
        ],
        "why": "*must* — «обязаны». А тут просто разрешено: *can / may*."
       },
       {
        "a": [
         "Visitors can to take photos in the garden.",
         "Visitors may to take photos in the garden."
        ],
        "why": "После can / may — глагол без to: can *take*."
       }
      ],
      "other": "Разрешено — can / may + глагол без to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "s": "May I borrowing your dictionary?",
     "bad": 2,
     "fix": [
      "borrow"
     ],
     "why": "После may — начальная форма глагола: May I *borrow*…?",
     "wrong": [
      {
       "a": [
        "to borrow"
       ],
       "why": "После may — глагол без to: *borrow*."
      }
     ],
     "pick": {
      "0": "May I…? — верно: вежливая просьба. Ошибка в глаголе."
     },
     "retry": {
      "s": "Can I using your laptop for a minute?",
      "bad": 2,
      "fix": [
       "use"
      ],
      "why": "После can — начальная форма глагола: Can I *use*…?",
      "wrong": [
       {
        "a": [
         "to use"
        ],
        "why": "После can — глагол без to: *use*."
       }
      ],
      "pick": {
       "0": "Can I…? — верно: просьба о разрешении. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "You needn't park here. It's against the law.",
     "bad": 1,
     "fix": [
      "can't",
      "mustn't",
      "cannot"
     ],
     "why": "Против закона — нельзя: *can't / mustn't*.",
     "wrong": [
      {
       "a": [
        "don't have to"
       ],
       "why": "*don't have to* — «не обязательно». А тут запрет: *can't / mustn't*."
      }
     ],
     "pick": {
      "5": "against the law — верно. Ошибка в модальном глаголе: нужно «нельзя»."
     },
     "retry": {
      "s": "You needn't smoke on the train. It's against the rules.",
      "bad": 1,
      "fix": [
       "can't",
       "mustn't",
       "cannot"
      ],
      "why": "Против правил — нельзя: *can't / mustn't*.",
      "wrong": [
       {
        "a": [
         "don't have to"
        ],
        "why": "*don't have to* — «не обязательно». А тут запрет: *can't / mustn't*."
       }
      ],
      "pick": {
       "7": "against the rules — верно. Ошибка в модальном глаголе: нужно «нельзя»."
      }
     }
    },
    {
     "s": "— May I come in? — Yes, you must.",
     "bad": 8,
     "fix": [
      "may",
      "can"
     ],
     "why": "Разрешаем — *Yes, you may / can*.",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Отвечаем модальным глаголом: *Yes, you may*."
      }
     ],
     "pick": {
      "1": "May I come in? — верно. Ошибка в ответе: must — «обязан»."
     },
     "retry": {
      "s": "— Can I use your phone? — Yes, you do.",
      "bad": 9,
      "fix": [
       "can"
      ],
      "why": "Отвечаем тем же глаголом — *Yes, you can*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*you must* — «ты обязан». А мы разрешаем: *you can*."
       }
      ],
      "pick": {
       "1": "Can I use…? — верно. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "rows": [
      {
       "s": "May I use your phone, please?",
       "ok": true,
       "why": "Верно: вежливая просьба — May I + глагол.",
       "brief": "May I…? — верно."
      },
      {
       "s": "Do I can go out tonight?",
       "ok": false,
       "why": "В вопросе can — в начале, без do: *Can I go out tonight?*",
       "brief": "Без do: Can I…?"
      },
      {
       "s": "You can't park here. It's against the law.",
       "ok": true,
       "why": "Верно: против закона — can't.",
       "brief": "can't — нельзя."
      },
      {
       "s": "You don't have to smoke here. It's against the rules.",
       "ok": false,
       "why": "Против правил — нельзя: *You can't (mustn't) smoke here.* don't have to — «не обязательно».",
       "brief": "Нельзя — can't / mustn't."
      },
      {
       "s": "May I to ask a question?",
       "ok": false,
       "why": "После may — глагол без to: *May I ask a question?*",
       "brief": "Без to: May I ask."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Можно? — *Can / May I* + глагол без to, без do. Нельзя — *can't / mustn't*.",
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "rows": [
       {
        "s": "Can I sit here? — Yes, you can.",
        "ok": true,
        "why": "Верно: просьба и разрешение с can.",
        "brief": "Can I…? — Yes, you can."
       },
       {
        "s": "Does she can take my bike?",
        "ok": false,
        "why": "В вопросе can — в начале, без does: *Can she take my bike?*",
        "brief": "Без does: Can she…?"
       },
       {
        "s": "Passengers mustn't smoke on the train.",
        "ok": true,
        "why": "Верно: запрет по правилам — mustn't.",
        "brief": "mustn't — нельзя."
       },
       {
        "s": "You needn't use your phone in the exam. It's against the rules.",
        "ok": false,
        "why": "Против правил — нельзя: *You can't (mustn't) use your phone.* needn't — «не нужно».",
        "brief": "Нельзя — can't / mustn't."
       },
       {
        "s": "May I to leave early?",
        "ok": false,
        "why": "После may — глагол без to: *May I leave early?*",
        "brief": "Без to: May I leave."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Можно? — *Can / May I* + глагол без to, без do. Нельзя — *can't / mustn't*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Правила бассейна",
   "say": "Нажми на модальные глаголы, которыми разрешают или запрещают. Осторожно: один can значит «умеет».",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "task": "Нажми на модальные глаголы, которыми разрешают или запрещают.",
     "text": "At our new swimming pool you can swim from 7 am to 10 pm. You mustn't run near the pool, and you can't take glass bottles inside. My little brother can swim really well, so he may use the big pool. Children under eight can't swim without an adult.",
     "ok": [
      6,
      15,
      22,
      36,
      44
     ],
     "notes": {
      "30": "can swim really well — «умеет хорошо плавать». Это умение, а не разрешение."
     },
     "why": "*can swim from 7 am, may use* — разрешают; *mustn't run, can't take, can't swim without an adult* — запрещают. can swim really well — умение.",
     "retry": {
      "task": "Нажми на модальные глаголы, которыми разрешают или запрещают.",
      "text": "In our town library you can borrow five books at a time. You mustn't eat in the reading room, and you can't use your phone there. My friend Sam can read very fast, so he borrows books every week. Students may use the computers for free.",
      "ok": [
       5,
       13,
       21,
       40
      ],
      "notes": {
       "29": "can read very fast — «умеет быстро читать». Это умение, а не разрешение."
      },
      "why": "*can borrow, may use* — разрешают; *mustn't eat, can't use* — запрещают. can read very fast — умение."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "ru": "Можно мне задать вопрос? (вежливо)",
     "words": [
      "may",
      "I",
      "ask",
      "a",
      "question"
     ],
     "answer": "May I ask a question?",
     "why": "Вежливая просьба — *May I* + глагол без to?",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После may — глагол без to: May I *ask*."
     },
     "retry": {
      "ru": "Можно мне сесть здесь? (вежливо)",
      "words": [
       "may",
       "I",
       "sit",
       "here"
      ],
      "answer": "May I sit here?",
      "why": "Вежливая просьба — *May I* + глагол?",
      "extra": [
       "do"
      ],
      "extraWhy": {
       "do": "В вопросе с may do не нужен: *May I sit*…?"
      }
     }
    },
    {
     "ru": "Здесь нельзя кататься на велосипеде.",
     "words": [
      "you",
      "can't",
      "ride",
      "a",
      "bike",
      "here"
     ],
     "answer": "You can't ride a bike here.",
     "why": "Запрет — *You can't* + глагол.",
     "extra": [
      "don't"
     ],
     "extraWhy": {
      "don't": "don't have to — «не обязательно». Нельзя — *can't*."
     },
     "retry": {
      "ru": "В этом озере нельзя ловить рыбу.",
      "words": [
       "you",
       "can't",
       "fish",
       "in",
       "this",
       "lake"
      ],
      "answer": "You can't fish in this lake.",
      "why": "Запрет — *You can't* + глагол.",
      "extra": [
       "needn't"
      ],
      "extraWhy": {
       "needn't": "needn't — «не нужно». Нельзя — *can't*."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Можно? — *Can I…? / May I…?* (may — вежливее). Да — *Yes, you can / may*. Нельзя, против правил или закона — *can't / mustn't*. После них глагол без to; в вопросе — без do.",
   "items": [
    {
     "q": "Четыре предложения — о разрешении или запрете. Одно — об умении. Найди его.",
     "cards": [
      {
       "t": "Can I come in?",
       "why": "Подходит: просим разрешения войти."
      },
      {
       "t": "You can't park here.",
       "why": "Подходит: запрет — здесь нельзя парковаться."
      },
      {
       "t": "May I use your pen?",
       "why": "Подходит: вежливо просим разрешения."
      },
      {
       "t": "She can speak French.",
       "why": "Лишнее: «Она умеет говорить по-французски» — это умение, а не разрешение.",
       "ok": true
      },
      {
       "t": "You mustn't smoke here.",
       "why": "Подходит: запрет — здесь нельзя курить."
      }
     ],
     "why": "Разрешение и запрет — *can / may / can't / mustn't*. «Умеет» — тоже can, но это другое значение.",
     "retry": {
      "q": "Четыре предложения — о разрешении или запрете. Одно — об умении. Найди его.",
      "cards": [
       {
        "t": "May I open the window?",
        "why": "Подходит: вежливо просим разрешения."
       },
       {
        "t": "My grandad can fix any car.",
        "why": "Лишнее: «Дедушка умеет чинить любые машины» — это умение, а не разрешение.",
        "ok": true
       },
       {
        "t": "You can use my laptop.",
        "why": "Подходит: разрешаем взять ноутбук."
       },
       {
        "t": "Visitors can't feed the animals.",
        "why": "Подходит: запрет — посетителям нельзя кормить животных."
       },
       {
        "t": "Can I stay up late?",
        "why": "Подходит: просим разрешения лечь попозже."
       }
      ],
      "why": "Разрешение и запрет — *can / may / can't / mustn't*. «Умеет» — тоже can, но это другое значение."
     }
    }
   ]
  }
 ]
};
