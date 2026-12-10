/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-must-mustnt",
 "grade": 6,
 "group": "10+",
 "module": "Module 8 · Rules & regulations",
 "topic": "must/mustn't",
 "title": "must и mustn't: надо и нельзя",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*must* — «надо, обязательно»: так говорят о правилах и о том, что очень нужно. *mustn't* — «нельзя»: так говорят о запретах. После них — глагол в начальной форме, *без to*.",
  "table": {
   "head": [
    "",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{g:must}",
     "надо,\nобязательно",
     "You {g:must} wear a helmet.\nНадо надевать шлем."
    ],
    [
     "{r:mustn't}",
     "нельзя",
     "You {r:mustn't} feed the animals.\nНельзя кормить животных."
    ]
   ]
  },
  "tables": [
   {
    "title": "Для всех одна форма",
    "head": [
     "Кто",
     "{g:Надо}",
     "{r:Нельзя}"
    ],
    "rows": [
     [
      "I, you, we, they",
      "We {g:must} {b:hurry}.\nНам надо спешить.",
      "We {r:mustn't} {b:be} late.\nНам нельзя опаздывать."
     ],
     [
      "he, she, it",
      "He {g:must} {b:rest}.\nЕму надо отдыхать.",
      "He {r:mustn't} {b:run}.\nЕму нельзя бегать."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You must to wear a seatbelt.",
    "good": "You must wear a seatbelt.",
    "why": "После *must* — глагол без to."
   },
   {
    "bad": "She musts be quiet.",
    "good": "She must be quiet.",
    "why": "*must* не меняется: без -s и для he, she."
   },
   {
    "bad": "You don't must shout here.",
    "good": "You mustn't shout here.",
    "why": "Запрет — *mustn't*, без don't."
   }
  ],
  "remember": "{r:mustn't} — это *нельзя*, а не «не обязательно»! You {r:mustn't} swim here. — Здесь нельзя плавать.",
  "note": "mustn't = must not. В mustn't первое t не произносится: [ˈmʌsnt].",
  "examples": [
   {
    "en": "You must listen to your teacher.",
    "ru": "Ты должен слушать учителя."
   },
   {
    "en": "Drivers mustn't drive fast near schools.",
    "ru": "Водителям нельзя ездить быстро рядом со школами."
   },
   {
    "en": "Visitors must buy a ticket.",
    "ru": "Посетители обязательно должны купить билет."
   },
   {
    "en": "We mustn't take photos in the museum.",
    "ru": "В музее нам нельзя фотографировать."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Правила зоопарка",
   "say": "Что посетителям надо делать, а что нельзя?",
   "hint": "*must* — то, что надо делать по правилам. *mustn't* — то, что делать нельзя.",
   "items": [
    {
     "cols": [
      "Visitors must…",
      "Visitors mustn't…"
     ],
     "why": "Правила: что надо — must, что нельзя — mustn't.",
     "cards": [
      {
       "t": "buy a ticket",
       "c": 0,
       "why": "Билет купить *надо* — must buy a ticket."
      },
      {
       "t": "feed the animals",
       "c": 1,
       "why": "Кормить животных *нельзя* — mustn't feed the animals."
      },
      {
       "t": "stay on the paths",
       "c": 0,
       "why": "Ходить по дорожкам *надо* — must stay on the paths."
      },
      {
       "t": "climb into the cages",
       "c": 1,
       "why": "Залезать в вольеры *нельзя* — mustn't climb into the cages."
      },
      {
       "t": "put rubbish in the bins",
       "c": 0,
       "why": "Мусор *надо* бросать в урны — must put rubbish in the bins."
      },
      {
       "t": "shout at the monkeys",
       "c": 1,
       "why": "Кричать на обезьян *нельзя* — mustn't shout at the monkeys."
      }
     ],
     "retry": {
      "cols": [
       "In the library you must…",
       "In the library you mustn't…"
      ],
      "why": "Правила библиотеки: что надо — must, что нельзя — mustn't.",
      "cards": [
       {
        "t": "be quiet",
        "c": 0,
        "why": "Вести себя тихо *надо* — must be quiet."
       },
       {
        "t": "eat or drink",
        "c": 1,
        "why": "Есть и пить *нельзя* — mustn't eat or drink."
       },
       {
        "t": "return books on time",
        "c": 0,
        "why": "Возвращать книги вовремя *надо* — must return books on time."
       },
       {
        "t": "talk on the phone",
        "c": 1,
        "why": "Говорить по телефону *нельзя* — mustn't talk on the phone."
       },
       {
        "t": "show your library card",
        "c": 0,
        "why": "Показать читательский билет *надо* — must show your library card."
       },
       {
        "t": "write in the books",
        "c": 1,
        "why": "Писать в книгах *нельзя* — mustn't write in the books."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "must или mustn't?",
   "hint": "Подумай: это надо делать (*must*) или это запрещено (*mustn't*)?",
   "items": [
    {
     "q": "You ___ cross the road when the light is red.",
     "opts": [
      {
       "t": "mustn't",
       "why": "Переходить на красный *нельзя* — mustn't.",
       "ok": true
      },
      {
       "t": "must",
       "why": "*must* значило бы «надо переходить на красный». Это опасно и запрещено — *mustn't*."
      }
     ],
     "retry": {
      "q": "You ___ ride your bike on the pavement. It's dangerous.",
      "opts": [
       {
        "t": "mustn't",
        "why": "Ехать на велосипеде по тротуару опасно, это *нельзя* — mustn't.",
        "ok": true
       },
       {
        "t": "must",
        "why": "*must* значило бы «надо ехать по тротуару». Но это опасно — *mustn't*."
       }
      ]
     }
    },
    {
     "q": "It's very cold today. You ___ wear your warm coat.",
     "opts": [
      {
       "t": "must",
       "why": "На улице холодно — тёплое пальто *надо* надеть: must.",
       "ok": true
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя». Но в холод пальто как раз нужно — *must*."
      }
     ],
     "retry": {
      "q": "The test is tomorrow. I ___ study tonight.",
      "opts": [
       {
        "t": "must",
        "why": "Завтра контрольная — заниматься *надо*: must.",
        "ok": true
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя». Но перед контрольной заниматься как раз нужно — *must*."
       }
      ]
     }
    },
    {
     "q": "At the swimming pool you ___ run. The floor is wet.",
     "opts": [
      {
       "t": "mustn't",
       "why": "Пол мокрый — бегать *нельзя*: mustn't run.",
       "ok": true
      },
      {
       "t": "must",
       "why": "*must* значило бы «надо бегать». На мокром полу это опасно — *mustn't*."
      },
      {
       "t": "don't must",
       "why": "Такой формы нет. Запрет — *mustn't*."
      }
     ],
     "retry": {
      "q": "At the museum you ___ touch the old paintings.",
      "opts": [
       {
        "t": "mustn't",
        "why": "Трогать картины в музее *нельзя* — mustn't.",
        "ok": true
       },
       {
        "t": "must",
        "why": "*must* значило бы «надо трогать картины». Но это запрещено — *mustn't*."
       },
       {
        "t": "don't must",
        "why": "Такой формы нет. Запрет — *mustn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Знак и правило",
   "say": "Соедини надпись на табличке с правилом.",
   "hint": "Надпись «No …» — это запрет: *mustn't*. Надпись-приказ — то, что надо делать: *must*.",
   "items": [
    {
     "pairs": [
      {
       "l": "NO SWIMMING",
       "r": "You mustn't swim here.",
       "why": "No swimming — плавать *нельзя*: mustn't swim."
      },
      {
       "l": "SWITCH OFF YOUR PHONE",
       "r": "You must switch off your phone.",
       "why": "Приказ «выключите телефон» — это *надо* сделать: must switch off."
      },
      {
       "l": "NO PHOTOS",
       "r": "You mustn't take photos.",
       "why": "No photos — фотографировать *нельзя*: mustn't take photos."
      },
      {
       "l": "KEEP LEFT",
       "r": "You must keep left.",
       "why": "Приказ «держитесь левой стороны» — это *надо*: must keep left."
      },
      {
       "l": "NO DOGS",
       "r": "You mustn't bring your dog.",
       "why": "No dogs — приводить собак *нельзя*: mustn't bring your dog."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "NO FOOD OR DRINK",
        "r": "You mustn't eat or drink here.",
        "why": "No food or drink — есть и пить *нельзя*: mustn't eat or drink."
       },
       {
        "l": "WEAR A HELMET",
        "r": "You must wear a helmet.",
        "why": "Приказ «наденьте шлем» — это *надо*: must wear a helmet."
       },
       {
        "l": "NO PARKING",
        "r": "You mustn't park your car here.",
        "why": "No parking — ставить машину *нельзя*: mustn't park."
       },
       {
        "l": "STOP",
        "r": "You must stop.",
        "why": "STOP — *надо* остановиться: must stop."
       },
       {
        "l": "NO CYCLING",
        "r": "You mustn't ride a bike here.",
        "why": "No cycling — ездить на велосипеде *нельзя*: mustn't ride a bike."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши must или mustn't",
   "say": "Подумай: это правило «надо» или запрет «нельзя»?",
   "hint": "*must* — надо, обязательно. *mustn't* — нельзя. Для всех лиц форма одна.",
   "items": [
    {
     "q": "Pupils ___ be late for lessons.",
     "answers": [
      "mustn't",
      "must not"
     ],
     "why": "Опаздывать на уроки *нельзя* — mustn't.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* значило бы «ученики должны опаздывать». Это запрет — *mustn't*."
      },
      {
       "a": [
        "don't must"
       ],
       "why": "Такой формы нет. Запрет — *mustn't*."
      }
     ],
     "other": "Опаздывать — это хорошо или запрещено?",
     "retry": {
      "q": "You ___ talk during the test.",
      "answers": [
       "mustn't",
       "must not"
      ],
      "why": "Разговаривать на контрольной *нельзя* — mustn't.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* значило бы «надо разговаривать». Это запрет — *mustn't*."
       },
       {
        "a": [
         "don't must"
        ],
        "why": "Такой формы нет. Запрет — *mustn't*."
       }
      ],
      "other": "Разговаривать на контрольной — надо или нельзя?"
     }
    },
    {
     "q": "Kate has got a bad cold. She ___ stay in bed.",
     "answers": [
      "must"
     ],
     "why": "Кейт простудилась — ей *надо* лежать в постели: must.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». Но больной как раз надо лежать — *must*."
      },
      {
       "a": [
        "musts"
       ],
       "why": "*must* не меняется: She *must*, без -s."
      }
     ],
     "other": "Что надо делать, когда болеешь?",
     "retry": {
      "q": "Grandad has got a bad leg. He ___ walk slowly.",
      "answers": [
       "must"
      ],
      "why": "У дедушки болит нога — ему *надо* ходить медленно: must.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». Но с больной ногой ходить медленно как раз нужно — *must*."
       },
       {
        "a": [
         "musts"
        ],
        "why": "*must* не меняется: He *must*, без -s."
       }
      ],
      "other": "Что надо делать с больной ногой?"
     }
    },
    {
     "q": "Drivers ___ stop at a red light.",
     "answers": [
      "must"
     ],
     "why": "На красный свет водители *обязаны* остановиться — must.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — «нельзя». Но на красный останавливаться как раз обязательно — *must*."
      }
     ],
     "other": "Это правило: надо или нельзя?",
     "retry": {
      "q": "Cyclists ___ wear a helmet.",
      "answers": [
       "must"
      ],
      "why": "Велосипедисты *обязаны* надевать шлем — must.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — «нельзя». Но шлем как раз обязательно надевать — *must*."
       }
      ],
      "other": "Это правило: надо или нельзя?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В бассейне",
   "say": "Выбери слово в каждой реплике с пропуском.",
   "hint": "*must* — надо по правилам, *mustn't* — нельзя. После них глагол без to.",
   "items": [
    {
     "names": [
      "Ben",
      "Lifeguard"
     ],
     "scene": "Бен первый раз пришёл в новый бассейн. Спасатель рассказывает ему правила.",
     "lines": [
      {
       "who": 0,
       "t": "Hello! Can I go in now?"
      },
      {
       "who": 1,
       "t": "Wait! First you ___ have a shower.",
       "opts": [
        {
         "t": "must",
         "why": "Перед бассейном *надо* принять душ — must.",
         "ok": true
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Но душ как раз обязателен — *must*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Can I jump in from here?"
      },
      {
       "who": 1,
       "t": "No, you ___ jump here. The water isn't deep.",
       "opts": [
        {
         "t": "mustn't",
         "why": "Прыгать на мелком месте *нельзя* — mustn't.",
         "ok": true
        },
        {
         "t": "must",
         "why": "*must* значило бы «надо прыгать». Это запрет — *mustn't*."
        },
        {
         "t": "don't must",
         "why": "Такой формы нет. Запрет — *mustn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what about my hair?"
      },
      {
       "who": 1,
       "t": "You must ___ a swimming hat.",
       "opts": [
        {
         "t": "wear",
         "why": "После *must* — глагол без to: *must wear*.",
         "ok": true
        },
        {
         "t": "to wear",
         "why": "После *must* to не ставят: *must wear*."
        },
        {
         "t": "wears",
         "why": "После *must* глагол без окончаний: *wear*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Can I bring my sandwich?"
      },
      {
       "who": 1,
       "t": "Sorry, you ___ eat by the pool.",
       "opts": [
        {
         "t": "mustn't",
         "why": "Есть у бассейна *нельзя* — mustn't.",
         "ok": true
        },
        {
         "t": "must",
         "why": "*must* значило бы «ты обязан есть у бассейна». Это запрет — *mustn't*."
        }
       ]
      }
     ],
     "why": "must — надо по правилам, mustn't — нельзя; после них глагол без to.",
     "retry": {
      "names": [
       "Lucy",
       "Guide"
      ],
      "scene": "Класс Люси пришёл в музей. Экскурсовод напоминает правила.",
      "lines": [
       {
        "who": 1,
        "t": "Welcome to the museum! Please remember the rules."
       },
       {
        "who": 1,
        "t": "You ___ stay with your group.",
        "opts": [
         {
          "t": "must",
          "why": "Держаться группы *надо* — must.",
          "ok": true
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». Но держаться группы как раз нужно — *must*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Can we touch the old armour?"
       },
       {
        "who": 1,
        "t": "No, you ___ touch anything.",
        "opts": [
         {
          "t": "mustn't",
          "why": "Трогать экспонаты *нельзя* — mustn't.",
          "ok": true
         },
         {
          "t": "must",
          "why": "*must* значило бы «надо всё трогать». Это запрет — *mustn't*."
         },
         {
          "t": "don't must",
          "why": "Такой формы нет. Запрет — *mustn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about photos?"
       },
       {
        "who": 1,
        "t": "You mustn't ___ photos with a flash.",
        "opts": [
         {
          "t": "take",
          "why": "После *mustn't* — глагол без to: *mustn't take*.",
          "ok": true
         },
         {
          "t": "to take",
          "why": "После *mustn't* to не ставят: *mustn't take*."
         },
         {
          "t": "takes",
          "why": "После *mustn't* глагол без окончаний: *take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And you ___ speak quietly. Other people are here too.",
        "opts": [
         {
          "t": "must",
          "why": "Говорить тихо *надо* — must.",
          "ok": true
         },
         {
          "t": "mustn't",
          "why": "*mustn't* значило бы «нельзя говорить тихо». Это правило — *must*."
         }
        ]
       }
      ],
      "why": "must — надо по правилам, mustn't — нельзя; после них глагол без to."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "say": "Верно ли переведено предложение?",
   "hint": "*must* — «надо, обязательно». *mustn't* — «нельзя» (а не «не обязательно»).",
   "items": [
    {
     "q": "Перевод верный?",
     "labels": [
      "Перевод верный",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "You mustn't swim here. — Здесь нельзя плавать.",
       "ok": true,
       "why": "Верно: *mustn't* — «нельзя».",
       "brief": "mustn't = нельзя."
      },
      {
       "s": "You mustn't bring food. — Еду приносить не обязательно.",
       "ok": false,
       "why": "*mustn't* — это запрет: «Еду приносить *нельзя*».",
       "brief": "mustn't = нельзя, а не «не обязательно»."
      },
      {
       "s": "We must be home at nine. — Нам надо быть дома в девять.",
       "ok": true,
       "why": "Верно: *must* — «надо, обязательно».",
       "brief": "must = надо."
      },
      {
       "s": "You must wear a uniform. — Тебе нельзя носить форму.",
       "ok": false,
       "why": "*must* — «надо»: «Ты *должен* носить форму».",
       "brief": "must = надо."
      },
      {
       "s": "Dogs mustn't come in. — Собакам входить нельзя.",
       "ok": true,
       "why": "Верно: *mustn't* — «нельзя».",
       "brief": "mustn't = нельзя."
      }
     ],
     "why": "must — надо, обязательно; mustn't — нельзя.",
     "retry": {
      "q": "Перевод верный?",
      "labels": [
       "Перевод верный",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "You must listen to the coach. — Ты должен слушать тренера.",
        "ok": true,
        "why": "Верно: *must* — «надо, должен».",
        "brief": "must = надо."
       },
       {
        "s": "You mustn't run in the corridor. — По коридору бегать не обязательно.",
        "ok": false,
        "why": "*mustn't* — это запрет: «По коридору бегать *нельзя*».",
        "brief": "mustn't = нельзя, а не «не обязательно»."
       },
       {
        "s": "Pupils mustn't use phones in class. — Ученикам нельзя пользоваться телефонами на уроке.",
        "ok": true,
        "why": "Верно: *mustn't* — «нельзя».",
        "brief": "mustn't = нельзя."
       },
       {
        "s": "You must brush your teeth. — Тебе нельзя чистить зубы.",
        "ok": false,
        "why": "*must* — «надо»: «Ты *должен* чистить зубы».",
        "brief": "must = надо."
       },
       {
        "s": "We must hurry. — Нам надо спешить.",
        "ok": true,
        "why": "Верно: *must* — «надо».",
        "brief": "must = надо."
       }
      ],
      "why": "must — надо, обязательно; mustn't — нельзя."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери правило",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + *must / mustn't* + глагол без to + остальное.",
   "items": [
    {
     "ru": "Тебе нельзя играть с огнём.",
     "words": [
      "you",
      "mustn't",
      "play",
      "with",
      "fire"
     ],
     "extra": [
      "to"
     ],
     "answer": "You mustn't play with fire.",
     "why": "You + mustn't + play (без to).",
     "wrong": [
      {
       "a": "mustn't you play with fire",
       "why": "Это не вопрос: сначала кто (You), потом mustn't."
      }
     ],
     "extraWhy": {
      "to": "После *mustn't* to не ставят: mustn't play."
     },
     "other": "Сначала кто, потом mustn't, потом глагол.",
     "retry": {
      "ru": "Нам нельзя оставлять мусор в лесу.",
      "words": [
       "we",
       "mustn't",
       "leave",
       "rubbish",
       "in",
       "the",
       "forest"
      ],
      "extra": [
       "to"
      ],
      "answer": "We mustn't leave rubbish in the forest.",
      "why": "We + mustn't + leave (без to).",
      "wrong": [
       {
        "a": "mustn't we leave rubbish in the forest",
        "why": "Это не вопрос: сначала кто (We), потом mustn't."
       }
      ],
      "extraWhy": {
       "to": "После *mustn't* to не ставят: mustn't leave."
      },
      "other": "Сначала кто, потом mustn't, потом глагол."
     }
    },
    {
     "ru": "Ей надо сделать домашнее задание.",
     "words": [
      "she",
      "must",
      "do",
      "her",
      "homework"
     ],
     "extra": [
      "musts"
     ],
     "answer": "She must do her homework.",
     "why": "She + must + do: must не меняется.",
     "wrong": [
      {
       "a": "she do must her homework",
       "why": "*must* стоит перед глаголом: She must do…"
      }
     ],
     "extraWhy": {
      "musts": "*must* не получает -s: She *must*."
     },
     "other": "Сначала кто, потом must, потом глагол.",
     "retry": {
      "ru": "Ему надо пойти к врачу.",
      "words": [
       "he",
       "must",
       "see",
       "a",
       "doctor"
      ],
      "extra": [
       "musts"
      ],
      "answer": "He must see a doctor.",
      "why": "He + must + see: must не меняется.",
      "wrong": [
       {
        "a": "he see must a doctor",
        "why": "*must* стоит перед глаголом: He must see…"
       }
      ],
      "extraWhy": {
       "musts": "*must* не получает -s: He *must*."
      },
      "other": "Сначала кто, потом must, потом глагол."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Табличка → правило",
   "say": "Перепиши надпись как правило: You must … или You mustn't …",
   "hint": "«Сделай» → *You must* + глагол. «Не делай» (Don't …) → *You mustn't* + глагол. Глагол — без to.",
   "items": [
    {
     "src": "Don't touch the paintings.",
     "task": "Начни с You must или You mustn't.",
     "answers": [
      "You mustn't touch the paintings.",
      "You must not touch the paintings."
     ],
     "why": "Don't … → *You mustn't* touch: это запрет.",
     "wrong": [
      {
       "a": [
        "You must touch the paintings."
       ],
       "why": "Don't — это запрет, значит *mustn't*: You mustn't touch the paintings."
      },
      {
       "a": [
        "You mustn't to touch the paintings."
       ],
       "why": "После *mustn't* to не ставят."
      }
     ],
     "other": "Don't … — это запрет. Какое слово значит «нельзя»?",
     "retry": {
      "src": "Don't feed the ducks.",
      "task": "Начни с You must или You mustn't.",
      "answers": [
       "You mustn't feed the ducks.",
       "You must not feed the ducks."
      ],
      "why": "Don't … → *You mustn't* feed: это запрет.",
      "wrong": [
       {
        "a": [
         "You must feed the ducks."
        ],
        "why": "Don't — это запрет, значит *mustn't*: You mustn't feed the ducks."
       },
       {
        "a": [
         "You mustn't to feed the ducks."
        ],
        "why": "После *mustn't* to не ставят."
       }
      ],
      "other": "Don't … — это запрет. Какое слово значит «нельзя»?"
     }
    },
    {
     "src": "Close the gate.",
     "task": "Начни с You must или You mustn't.",
     "answers": [
      "You must close the gate."
     ],
     "why": "Приказ «закрой» → *You must* close: так надо.",
     "wrong": [
      {
       "a": [
        "You mustn't close the gate.",
        "You must not close the gate."
       ],
       "why": "Табличка велит закрыть калитку — это *надо*: You must close the gate."
      },
      {
       "a": [
        "You must to close the gate."
       ],
       "why": "После *must* to не ставят."
      }
     ],
     "other": "Табличка велит что-то сделать. Какое слово значит «надо»?",
     "retry": {
      "src": "Wash your hands.",
      "task": "Начни с You must или You mustn't.",
      "answers": [
       "You must wash your hands."
      ],
      "why": "Приказ «вымой» → *You must* wash: так надо.",
      "wrong": [
       {
        "a": [
         "You mustn't wash your hands.",
         "You must not wash your hands."
        ],
        "why": "Табличка велит вымыть руки — это *надо*: You must wash your hands."
       },
       {
        "a": [
         "You must to wash your hands."
        ],
        "why": "После *must* to не ставят."
       }
      ],
      "other": "Табличка велит что-то сделать. Какое слово значит «надо»?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Подумай, что на самом деле делают в этом месте по правилам.",
   "items": [
    {
     "q": "Правила на дороге. Три фразы — верные правила. Какая — нет?",
     "cards": [
      {
       "t": "You must look left and right.",
       "why": "Смотреть налево и направо *надо* — верное правило."
      },
      {
       "t": "You mustn't play on the road.",
       "why": "Играть на дороге *нельзя* — верное правило."
      },
      {
       "t": "You must cross on a red light.",
       "why": "Переходить на красный *нельзя*! Правильно: You mustn't cross on a red light. Это лишнее.",
       "ok": true
      },
      {
       "t": "You must stop at the kerb.",
       "why": "Остановиться у края тротуара *надо* — верное правило."
      }
     ],
     "why": "На красный свет переходить нельзя — тут нужно mustn't.",
     "retry": {
      "q": "Правила в школе. Три фразы — верные правила. Какая — нет?",
      "cards": [
       {
        "t": "You must do your homework.",
        "why": "Делать домашнее задание *надо* — верное правило."
       },
       {
        "t": "You mustn't fight.",
        "why": "Драться *нельзя* — верное правило."
       },
       {
        "t": "You mustn't listen to your teacher.",
        "why": "Слушать учителя как раз *надо*! Правильно: You must listen to your teacher. Это лишнее.",
        "ok": true
       },
       {
        "t": "You must be on time.",
        "why": "Приходить вовремя *надо* — верное правило."
       }
      ],
      "why": "Учителя слушать надо — тут нужно must, а не mustn't."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и напиши правильное.",
   "hint": "*must / mustn't* не меняются (без -s), после них — глагол без to и без окончаний.",
   "items": [
    {
     "s": "Tom musts tidy his room before dinner.",
     "bad": 1,
     "fix": [
      "must"
     ],
     "why": "*must* не меняется: Tom *must*, без -s.",
     "wrong": [
      {
       "a": [
        "mustn't"
       ],
       "why": "Убраться перед ужином — это то, что *надо*: must."
      }
     ],
     "retry": {
      "s": "My sister musts practise the piano every day.",
      "bad": 2,
      "fix": [
       "must"
      ],
      "why": "*must* не меняется: My sister *must*, без -s.",
      "wrong": [
       {
        "a": [
         "mustn't"
        ],
        "why": "Заниматься на пианино каждый день — то, что *надо*: must."
       }
      ]
     }
    },
    {
     "s": "You must run in the corridor. It's dangerous!",
     "bad": 1,
     "fix": [
      "mustn't",
      "must not"
     ],
     "why": "Бегать по коридору опасно — это запрет: You *mustn't* run.",
     "wrong": [
      {
       "a": [
        "don't must",
        "not must"
       ],
       "why": "Таких форм нет. Запрет — одним словом *mustn't*."
      }
     ],
     "pick": {
      "7": "*dangerous* — верно. Ошибка в том, что опасное дело названо обязательным."
     },
     "retry": {
      "s": "Pupils must use their phones during lessons.",
      "bad": 1,
      "fix": [
       "mustn't",
       "must not"
      ],
      "why": "Телефоны на уроке — это запрет: Pupils *mustn't* use their phones.",
      "wrong": [
       {
        "a": [
         "don't must",
         "not must"
        ],
        "why": "Таких форм нет. Запрет — одним словом *mustn't*."
       }
      ]
     }
    },
    {
     "s": "Cyclists mustn't rides on the pavement.",
     "bad": 2,
     "fix": [
      "ride"
     ],
     "why": "После *mustn't* — глагол без окончаний: *ride*.",
     "wrong": [
      {
       "a": [
        "to ride"
       ],
       "why": "После *mustn't* to не ставят: *ride*."
      }
     ],
     "pick": {
      "1": "*mustn't* — верно: ездить по тротуару нельзя. Ошибка в глаголе."
     },
     "retry": {
      "s": "Visitors mustn't feeds the animals.",
      "bad": 2,
      "fix": [
       "feed"
      ],
      "why": "После *mustn't* — глагол без окончаний: *feed*.",
      "wrong": [
       {
        "a": [
         "to feed"
        ],
        "why": "После *mustn't* to не ставят: *feed*."
       }
      ],
      "pick": {
       "1": "*mustn't* — верно: кормить животных нельзя. Ошибка в глаголе."
      }
     }
    }
   ]
  }
 ]
};
