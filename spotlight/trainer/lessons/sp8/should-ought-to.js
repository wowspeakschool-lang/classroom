/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-should-ought-to",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "should/shouldn't",
 "title": "should и ought to: совет и долг",
 "video": "10+/10+/Should ought to had better/Should ought to had better 20.11.mp4",
 "memo": {
  "rule": "*ought to* значит то же, что *should*: «следует, стоит». Так дают совет или говорят о долге — как *правильно* поступать. Разница только в форме: после ought всегда есть *to*.",
  "table": {
   "head": [
    "",
    "Совет",
    "Долг: так правильно"
   ],
   "rows": [
    [
     "{b:should}",
     "You {b:should} rest.\nТебе стоит отдохнуть.",
     "We {b:should} help our parents.\nНам следует помогать родителям."
    ],
    [
     "{o:ought to}",
     "You {o:ought to} rest.\nТебе стоит отдохнуть.",
     "Everyone {o:ought to} recycle.\nВсем следует сдавать мусор на переработку."
    ]
   ]
  },
  "tables": [
   {
    "title": "Форма",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "should + глагол",
      "She {b:should} go.\nЕй стоит пойти."
     ],
     [
      "ought + {o:to} + глагол",
      "She {o:ought to} go.\nЕй стоит пойти."
     ],
     [
      "оба",
      "не меняются: *без -s*\nHe {b:should} … / He {o:ought to} …"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You ought see a doctor.",
    "good": "You ought to see a doctor.",
    "why": "После *ought* — обязательно to."
   },
   {
    "bad": "You should to see a doctor.",
    "good": "You should see a doctor.",
    "why": "После *should* — без to."
   },
   {
    "bad": "He oughts to help.",
    "good": "He ought to help.",
    "why": "*ought* не меняется: без -s."
   }
  ],
  "remember": "{b:should} — *без to*: should go. {o:ought} — *всегда с to*: ought to go.",
  "note": "Долг с should / ought to мягче, чем с must: «так правильно, так следует», а не строгий приказ.",
  "examples": [
   {
    "en": "You ought to start revising — the exams are in May.",
    "ru": "Тебе стоит начать повторять — экзамены в мае."
   },
   {
    "en": "Pupils should respect their teachers.",
    "ru": "Ученикам следует уважать учителей."
   },
   {
    "en": "We ought to visit Grandma more often.",
    "ru": "Нам следует чаще навещать бабушку."
   },
   {
    "en": "Everyone should do their share of the housework.",
    "ru": "Каждому следует делать свою часть работы по дому."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Что подходит: should или ought?",
   "say": "Разложи продолжения: какое начало к ним подходит.",
   "hint": "После should — сразу глагол. После ought — сначала to, потом глагол.",
   "items": [
    {
     "cols": [
      "should …",
      "ought …"
     ],
     "why": "should + глагол без to; ought + to + глагол.",
     "cards": [
      {
       "t": "… help your friends",
       "c": 0,
       "why": "Глагол без to — подходит *should*: should help."
      },
      {
       "t": "… be polite",
       "c": 0,
       "why": "Глагол без to — подходит *should*: should be polite."
      },
      {
       "t": "… recycle more",
       "c": 0,
       "why": "Глагол без to — подходит *should*: should recycle."
      },
      {
       "t": "… to help your friends",
       "c": 1,
       "why": "Есть to — подходит *ought*: ought to help."
      },
      {
       "t": "… to be polite",
       "c": 1,
       "why": "Есть to — подходит *ought*: ought to be polite."
      },
      {
       "t": "… to recycle more",
       "c": 1,
       "why": "Есть to — подходит *ought*: ought to recycle."
      }
     ],
     "retry": {
      "cols": [
       "should …",
       "ought …"
      ],
      "why": "should + глагол без to; ought + to + глагол.",
      "cards": [
       {
        "t": "… listen to the teacher",
        "c": 0,
        "why": "Глагол без to — подходит *should*."
       },
       {
        "t": "… tell the truth",
        "c": 0,
        "why": "Глагол без to — подходит *should*."
       },
       {
        "t": "… save water",
        "c": 0,
        "why": "Глагол без to — подходит *should*."
       },
       {
        "t": "… to listen to the teacher",
        "c": 1,
        "why": "Есть to — подходит *ought*: ought to listen."
       },
       {
        "t": "… to tell the truth",
        "c": 1,
        "why": "Есть to — подходит *ought*: ought to tell."
       },
       {
        "t": "… to save water",
        "c": 1,
        "why": "Есть to — подходит *ought*: ought to save."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "should — без to; ought — всегда с to. Оба не меняются.",
   "items": [
    {
     "q": "You ought ___ be more careful with your money.",
     "opts": [
      {
       "t": "to",
       "ok": true,
       "why": "После *ought* всегда нужно to: ought to be."
      },
      {
       "t": "—",
       "why": "Без to нельзя: после ought всегда *to*."
      },
      {
       "t": "should",
       "why": "Два модальных слова подряд не ставят. После ought — *to*."
      }
     ],
     "retry": {
      "q": "We ought ___ thank our teacher for her help.",
      "opts": [
       {
        "t": "to",
        "ok": true,
        "why": "После *ought* всегда нужно to: ought to thank."
       },
       {
        "t": "—",
        "why": "Без to нельзя: после ought всегда *to*."
       },
       {
        "t": "should",
        "why": "Два модальных слова подряд не ставят. После ought — *to*."
       }
      ]
     }
    },
    {
     "q": "Students ___ switch off their phones in lessons.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "*should* + глагол без to: should switch off."
      },
      {
       "t": "ought",
       "why": "После ought нужно to: ought *to* switch off."
      },
      {
       "t": "should to",
       "why": "После should to не ставят: should switch off."
      }
     ],
     "retry": {
      "q": "Children ___ help their parents at home.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "*should* + глагол без to: should help."
       },
       {
        "t": "ought",
        "why": "После ought нужно to: ought *to* help."
       },
       {
        "t": "should to",
        "why": "После should to не ставят: should help."
       }
      ]
     }
    },
    {
     "q": "My brother ___ spend less time on computer games.",
     "opts": [
      {
       "t": "ought to",
       "ok": true,
       "why": "*ought to* — с he тоже без -s."
      },
      {
       "t": "oughts to",
       "why": "*ought* не меняется: без -s даже с he."
      },
      {
       "t": "ought",
       "why": "После ought нужно to: ought to spend."
      }
     ],
     "retry": {
      "q": "Sally ___ apologise to her friend.",
      "opts": [
       {
        "t": "ought to",
        "ok": true,
        "why": "*ought to* — с she тоже без -s."
       },
       {
        "t": "oughts to",
        "why": "*ought* не меняется: без -s даже с she."
       },
       {
        "t": "ought",
        "why": "После ought нужно to: ought to apologise."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Ситуация и вывод",
   "say": "Соедини ситуацию с тем, как правильно поступить.",
   "hint": "Подумай, как правильно поступить в каждой ситуации. should и ought to значат одно и то же.",
   "items": [
    {
     "pairs": [
      {
       "l": "Our grandparents live alone.",
       "r": "We ought to visit them more often.",
       "why": "Бабушка с дедушкой одни — следует чаще их навещать."
      },
      {
       "l": "Mum works hard every day.",
       "r": "We should help her with the housework.",
       "why": "Мама много работает — следует помогать ей по дому."
      },
      {
       "l": "There's too much rubbish in the park.",
       "r": "People ought to take their rubbish home.",
       "why": "Много мусора — людям следует уносить мусор с собой."
      },
      {
       "l": "A new boy has joined our class.",
       "r": "We should be friendly to him.",
       "why": "Новенький в классе — следует быть с ним дружелюбными."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Our teacher helped us a lot.",
        "r": "We ought to thank her.",
        "why": "Учительница много помогала — следует её поблагодарить."
       },
       {
        "l": "Water is very precious.",
        "r": "We should turn off the tap when we brush our teeth.",
        "why": "Вода ценна — следует выключать кран, когда чистим зубы."
       },
       {
        "l": "Our neighbour is old and ill.",
        "r": "We ought to do her shopping.",
        "why": "Соседка пожилая и больна — следует делать для неё покупки."
       },
       {
        "l": "I broke my friend's phone.",
        "r": "I should say sorry and pay for it.",
        "why": "Сломал телефон друга — следует извиниться и заплатить."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Классный совет",
   "say": "Выбери вариант для каждого пропуска.",
   "hint": "should + глагол без to; ought + to + глагол. Оба не меняются.",
   "items": [
    {
     "names": [
      "Ella",
      "Nick"
     ],
     "scene": "Элла и Ник обсуждают, как сделать школу лучше.",
     "lines": [
      {
       "who": 0,
       "t": "We have to give the school council some ideas. Any thoughts?"
      },
      {
       "who": 1,
       "t": "Well, I think everyone ought ___ recycle paper in the classrooms.",
       "opts": [
        {
         "t": "to",
         "ok": true,
         "why": "После *ought* — обязательно to: ought to recycle."
        },
        {
         "t": "—",
         "why": "Без to нельзя: после ought всегда *to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good one. And older pupils ___ help the younger ones with homework.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "*should* + глагол без to: should help."
        },
        {
         "t": "should to",
         "why": "После should to не ставят: should help."
        },
        {
         "t": "ought",
         "why": "После ought нужно to: ought *to* help."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes! And the head teacher ___ listen to our ideas more often.",
       "opts": [
        {
         "t": "ought to",
         "ok": true,
         "why": "*ought to* + глагол, с he/she без -s."
        },
        {
         "t": "oughts to",
         "why": "*ought* не меняется: без -s."
        },
        {
         "t": "ought",
         "why": "После ought нужно to: ought to listen."
        }
       ]
      },
      {
       "who": 0,
       "t": "Let's write that down. We should ___ our list to her tomorrow.",
       "opts": [
        {
         "t": "give",
         "ok": true,
         "why": "После should — глагол в начальной форме: should give."
        },
        {
         "t": "to give",
         "why": "После should to не ставят: should give."
        },
        {
         "t": "gives",
         "why": "После should — глагол без -s: should give."
        }
       ]
      }
     ],
     "why": "ought to recycle, should help, ought to listen, should give: после ought — to, после should — без to.",
     "retry": {
      "names": [
       "Jane",
       "Alex"
      ],
      "scene": "Джейн и Алекс говорят о том, как помогать дома.",
      "lines": [
       {
        "who": 0,
        "t": "Mum is always so tired after work."
       },
       {
        "who": 1,
        "t": "I know. We ought ___ cook dinner more often.",
        "opts": [
         {
          "t": "to",
          "ok": true,
          "why": "После *ought* — обязательно to: ought to cook."
         },
         {
          "t": "—",
          "why": "Без to нельзя: после ought всегда *to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And you ___ tidy your room without her asking!",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "*should* + глагол без to: should tidy."
         },
         {
          "t": "should to",
          "why": "После should to не ставят: should tidy."
         },
         {
          "t": "ought",
          "why": "После ought нужно to: ought *to* tidy."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, OK! And Dad ___ do the shopping at the weekends.",
        "opts": [
         {
          "t": "ought to",
          "ok": true,
          "why": "*ought to* + глагол, с he без -s."
         },
         {
          "t": "oughts to",
          "why": "*ought* не меняется: без -s."
         },
         {
          "t": "ought",
          "why": "После ought нужно to: ought to do."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great. We should ___ to him about it tonight.",
        "opts": [
         {
          "t": "talk",
          "ok": true,
          "why": "После should — глагол в начальной форме: should talk."
         },
         {
          "t": "to talk",
          "why": "После should to не ставят: should talk."
         },
         {
          "t": "talks",
          "why": "После should — глагол без -s: should talk."
         }
        ]
       }
      ],
      "why": "ought to cook, should tidy, ought to do, should talk: после ought — to, после should — без to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи то же самое с ought to",
   "say": "Напиши всё предложение целиком.",
   "hint": "Замени should на ought to. Остальное не меняется.",
   "items": [
    {
     "src": "You should apologise to your sister.",
     "task": "Замени should на ought to.",
     "answers": [
      "You ought to apologise to your sister."
     ],
     "why": "should → *ought to*: You ought to apologise.",
     "wrong": [
      {
       "a": [
        "You ought apologise to your sister."
       ],
       "why": "После ought нужно to: ought *to* apologise."
      },
      {
       "a": [
        "You ought to apologises to your sister."
       ],
       "why": "После ought to — глагол без -s."
      }
     ],
     "other": "Начни так: You ought to …",
     "retry": {
      "src": "We should protect the environment.",
      "task": "Замени should на ought to.",
      "answers": [
       "We ought to protect the environment."
      ],
      "why": "should → *ought to*: We ought to protect.",
      "wrong": [
       {
        "a": [
         "We ought protect the environment."
        ],
        "why": "После ought нужно to: ought *to* protect."
       },
       {
        "a": [
         "We should to protect the environment."
        ],
        "why": "Замени should на *ought to*, а после should to не ставят."
       }
      ],
      "other": "Начни так: We ought to …"
     }
    },
    {
     "src": "Tom should do his homework before dinner.",
     "task": "Замени should на ought to.",
     "answers": [
      "Tom ought to do his homework before dinner."
     ],
     "why": "should → *ought to*; с he — без -s.",
     "wrong": [
      {
       "a": [
        "Tom oughts to do his homework before dinner."
       ],
       "why": "*ought* не меняется: без -s."
      },
      {
       "a": [
        "Tom ought to does his homework before dinner."
       ],
       "why": "После ought to — глагол без -s: ought to do."
      }
     ],
     "other": "Начни так: Tom ought to …",
     "retry": {
      "src": "Kate should go to bed earlier.",
      "task": "Замени should на ought to.",
      "answers": [
       "Kate ought to go to bed earlier."
      ],
      "why": "should → *ought to*; с she — без -s.",
      "wrong": [
       {
        "a": [
         "Kate oughts to go to bed earlier."
        ],
        "why": "*ought* не меняется: без -s."
       },
       {
        "a": [
         "Kate ought to goes to bed earlier."
        ],
        "why": "После ought to — глагол без -s: ought to go."
       }
      ],
      "other": "Начни так: Kate ought to …"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши should или ought to",
   "say": "Посмотри, есть ли после пропуска to. Слово в скобках — подсказка.",
   "hint": "Если после пропуска сразу глагол — подойдут should или ought to. Если пропуск перед to — нужно ought. ought всегда с to.",
   "items": [
    {
     "q": "We ___ to respect other people's opinions.",
     "answers": [
      "ought"
     ],
     "why": "После пропуска уже стоит to — значит, *ought*: ought to respect.",
     "wrong": [
      {
       "a": [
        "should"
       ],
       "why": "После should to не ставят. Перед to — *ought*."
      },
      {
       "a": [
        "ought to"
       ],
       "why": "to уже есть в предложении — впиши только *ought*."
      }
     ],
     "other": "Нужно одно слово перед to.",
     "retry": {
      "q": "Pupils ___ to arrive at school on time.",
      "answers": [
       "ought"
      ],
      "why": "После пропуска уже стоит to — значит, *ought*: ought to arrive.",
      "wrong": [
       {
        "a": [
         "should"
        ],
        "why": "После should to не ставят. Перед to — *ought*."
       },
       {
        "a": [
         "ought to"
        ],
        "why": "to уже есть в предложении — впиши только *ought*."
       }
      ],
      "other": "Нужно одно слово перед to."
     }
    },
    {
     "q": "You ___ tell your parents the truth.",
     "answers": [
      "should",
      "ought to"
     ],
     "why": "Сразу глагол — подходит *should* (или ought to).",
     "wrong": [
      {
       "a": [
        "ought"
       ],
       "why": "После ought нужно to: ought *to* tell. Или просто should."
      },
      {
       "a": [
        "should to"
       ],
       "why": "После should to не ставят."
      }
     ],
     "other": "Нужно should или ought to.",
     "retry": {
      "q": "Everyone ___ wear a seat belt in the car.",
      "answers": [
       "should",
       "ought to"
      ],
      "why": "Сразу глагол — подходит *should* (или ought to).",
      "wrong": [
       {
        "a": [
         "ought"
        ],
        "why": "После ought нужно to: ought *to* wear. Или просто should."
       },
       {
        "a": [
         "should to"
        ],
        "why": "После should to не ставят."
       }
      ],
      "other": "Нужно should или ought to."
     }
    },
    {
     "q": "Sam ___ (ought) eat more vegetables.",
     "answers": [
      "ought to"
     ],
     "why": "ought + *to*: Sam ought to eat; ought без -s.",
     "wrong": [
      {
       "a": [
        "ought"
       ],
       "why": "После ought нужно to: ought *to* eat."
      },
      {
       "a": [
        "oughts to"
       ],
       "why": "*ought* не меняется: без -s даже с he."
      }
     ],
     "other": "Впиши ought и не забудь to.",
     "retry": {
      "q": "Our teacher says we ___ (ought) read more in English.",
      "answers": [
       "ought to"
      ],
      "why": "ought + *to*: we ought to read.",
      "wrong": [
       {
        "a": [
         "ought"
        ],
        "why": "После ought нужно to: ought *to* read."
       },
       {
        "a": [
         "oughts to"
        ],
        "why": "*ought* не меняется: без -s."
       }
      ],
      "other": "Впиши ought и не забудь to."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или с ошибкой?",
   "hint": "should — без to; ought — всегда с to; оба без -s.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "should + глагол; ought + to + глагол; без -s.",
     "rows": [
      {
       "s": "You ought to drink more water.",
       "ok": true,
       "why": "ought + to + drink — верно.",
       "brief": "ought to drink — верно."
      },
      {
       "s": "We ought help our neighbours.",
       "ok": false,
       "why": "После ought нужно to: We ought *to* help.",
       "brief": "Нужно ought to."
      },
      {
       "s": "Children should listen to their parents.",
       "ok": true,
       "why": "should + listen — верно.",
       "brief": "should listen — верно."
      },
      {
       "s": "He oughts to be more polite.",
       "ok": false,
       "why": "*ought* не меняется: He ought to be more polite.",
       "brief": "Нужно ought, без -s."
      },
      {
       "s": "She should to save her money.",
       "ok": false,
       "why": "После should to не ставят: She should save.",
       "brief": "Нужно should save."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "should + глагол; ought + to + глагол; без -s.",
      "rows": [
       {
        "s": "We ought to look after our planet.",
        "ok": true,
        "why": "ought + to + look after — верно.",
        "brief": "ought to — верно."
       },
       {
        "s": "You ought be kind to animals.",
        "ok": false,
        "why": "После ought нужно to: You ought *to* be kind.",
        "brief": "Нужно ought to."
       },
       {
        "s": "Pupils should do their homework.",
        "ok": true,
        "why": "should + do — верно.",
        "brief": "should do — верно."
       },
       {
        "s": "She oughts to call her grandma.",
        "ok": false,
        "why": "*ought* не меняется: She ought to call.",
        "brief": "Нужно ought, без -s."
       },
       {
        "s": "They should to wear helmets.",
        "ok": false,
        "why": "После should to не ставят: They should wear helmets.",
        "brief": "Нужно should wear."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки в плакате",
   "hint": "should — без to; ought — с to; оба без -s; после них глагол без -s.",
   "items": [
    {
     "task": "На плакате школьного совета 3 ошибки. Нажми на каждое неправильное слово.",
     "text": "Good pupils should to be kind to each other. Everyone ought to keeps the classroom tidy. Older pupils should help the younger ones. We all oughts to recycle paper and plastic.",
     "ok": [
      3,
      12,
      25
     ],
     "notes": {
      "3": "После should to не ставят: should be.",
      "12": "После ought to — глагол без -s: ought to *keep*.",
      "25": "*ought* не меняется: We all ought to recycle."
     },
     "why": "should be (без to), ought to keep (без -s), ought to recycle (ought без -s).",
     "retry": {
      "task": "В письме Энн 3 ошибки. Нажми на каждое неправильное слово.",
      "text": "Dear Ben, I think you ought to talks to your teacher about the test. You should to tell her the truth. She oughts to understand. And you should start revising earlier next time!",
      "ok": [
       7,
       16,
       22
      ],
      "notes": {
       "7": "После ought to — глагол без -s: ought to *talk*.",
       "16": "После should to не ставят: should tell.",
       "22": "*ought* не меняется: She ought to understand."
      },
      "why": "ought to talk (без -s), should tell (без to), ought to understand (ought без -s)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "should — без to; ought — с to.",
   "items": [
    {
     "q": "Три предложения правильные, одно — с ошибкой. Найди его.",
     "why": "После ought всегда to; после should — без to.",
     "cards": [
      {
       "t": "You ought work harder.",
       "ok": true,
       "why": "Ошибка: после ought нужно to — You ought to work harder."
      },
      {
       "t": "You ought to work harder.",
       "why": "ought + to + глагол — верно."
      },
      {
       "t": "You should work harder.",
       "why": "should + глагол — верно."
      },
      {
       "t": "She ought to work harder.",
       "why": "ought to — верно, без -s."
      }
     ],
     "retry": {
      "q": "Три предложения правильные, одно — с ошибкой. Найди его.",
      "why": "После should to не ставят; после ought — to.",
      "cards": [
       {
        "t": "We should to be quiet.",
        "ok": true,
        "why": "Ошибка: после should to не ставят — We should be quiet."
       },
       {
        "t": "We should be quiet.",
        "why": "should + глагол — верно."
       },
       {
        "t": "We ought to be quiet.",
        "why": "ought + to + глагол — верно."
       },
       {
        "t": "He ought to be quiet.",
        "why": "ought to — верно, без -s."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "ought всегда с to; should — без to.",
   "items": [
    {
     "ru": "Нам следует больше заботиться об окружающей среде.",
     "words": [
      "we",
      "ought",
      "to",
      "care",
      "more",
      "about",
      "the",
      "environment"
     ],
     "extra": [
      "should"
     ],
     "answer": "We ought to care more about the environment.",
     "alt": [
      "We ought to care about the environment more."
     ],
     "why": "*ought to* + глагол: ought to care.",
     "extraWhy": {
      "should": "Два модальных слова подряд не ставят: либо ought to, либо should."
     },
     "wrong": [
      {
       "a": "We ought to more care about the environment",
       "why": "*more* стоит после глагола: care more."
      }
     ],
     "other": "Начни с We ought to …",
     "retry": {
      "ru": "Тебе следует быть вежливее с учителями.",
      "words": [
       "you",
       "ought",
       "to",
       "be",
       "more",
       "polite",
       "to",
       "your",
       "teachers"
      ],
      "extra": [
       "should"
      ],
      "answer": "You ought to be more polite to your teachers.",
      "alt": [],
      "why": "*ought to* + глагол: ought to be.",
      "extraWhy": {
       "should": "Два модальных слова подряд не ставят: либо ought to, либо should."
      },
      "wrong": [
       {
        "a": "You ought to be polite more to your teachers",
        "why": "«Вежливее» — *more polite*: more стоит перед polite."
       }
      ],
      "other": "Начни с You ought to …"
     }
    }
   ]
  }
 ]
};
