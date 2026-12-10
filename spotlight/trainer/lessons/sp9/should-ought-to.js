/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-should-ought-to",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "should/shouldn't",
 "title": "ought to и Shall I…?: совет и долг",
 "video": "10+/10+/Should ought to had better/Should ought to had better 20.11.mp4",
 "memo": {
  "rule": "{b:ought to} = {b:should}: «следует, стоит». Так дают *совет* и говорят о *долге* — как правильно поступать. А спросить совета можно так: {p:Shall I…?} — «Мне…?»",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*Совет*",
     "{b:should} + глагол\n{b:ought to} + глагол",
     "You {b:ought to} *see* a doctor.\nТебе стоит сходить к врачу."
    ],
    [
     "*Долг*\n(так правильно)",
     "{b:should} + глагол\n{b:ought to} + глагол",
     "We {b:should} *help* people in trouble.\nМы должны помогать людям в беде."
    ],
    [
     "*Просим совета*",
     "{p:Shall I} + глагол…?\nWhat {p:shall I} + глагол?",
     "{p:Shall I} *call* the police?\nМне позвонить в полицию?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You ought see a doctor.",
    "good": "You ought to see a doctor.",
    "why": "После *ought* всегда *to*."
   },
   {
    "bad": "You should to help her.",
    "good": "You should help her.",
    "why": "После *should* — без to."
   },
   {
    "bad": "Do I shall call Mum?",
    "good": "Shall I call Mum?",
    "why": "Совета просим так: *Shall I* + глагол?"
   }
  ],
  "remember": "{b:should} — без to, {b:ought} — с to: should *go* = ought *to go*. Ни should, ни ought не меняются: he should, she ought to.",
  "note": "На Shall I…? отвечают: Yes, you should. / No, you shouldn't. Так спрашивают только с I и we: Shall I…? Shall we…?",
  "examples": [
   {
    "en": "You ought to wear a helmet when you cycle.",
    "ru": "Когда катаешься на велосипеде, стоит надевать шлем."
   },
   {
    "en": "Everyone should know how to give first aid.",
    "ru": "Каждый должен уметь оказывать первую помощь."
   },
   {
    "en": "We ought to help our elderly neighbours.",
    "ru": "Нам следует помогать пожилым соседям."
   },
   {
    "en": "I've lost my wallet. What shall I do?",
    "ru": "Я потерял кошелёк. Что мне делать?"
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Совет или просьба о совете?",
   "hint": "Совет дают так: *should / ought to* + глагол. Совета просят так: *Shall I / Shall we…?*",
   "items": [
    {
     "cols": [
      "Даём совет",
      "Просим совета"
     ],
     "cards": [
      {
       "t": "You ought to call your parents.",
       "c": 0,
       "why": "*ought to call* — совет: «тебе стоит позвонить родителям»."
      },
      {
       "t": "Shall I call my parents?",
       "c": 1,
       "why": "*Shall I…?* — просим совета: «мне позвонить родителям?»"
      },
      {
       "t": "We should tell the teacher.",
       "c": 0,
       "why": "*should tell* — совет: «нам стоит сказать учителю»."
      },
      {
       "t": "What shall I do?",
       "c": 1,
       "why": "*What shall I do?* — «что мне делать?», просим совета."
      },
      {
       "t": "You ought to stay calm.",
       "c": 0,
       "why": "*ought to stay* — совет: «тебе стоит сохранять спокойствие»."
      },
      {
       "t": "Shall we wait here?",
       "c": 1,
       "why": "*Shall we…?* — просим совета: «нам подождать здесь?»"
      }
     ],
     "why": "should / ought to + глагол — даём совет. Shall I / Shall we…? — просим совета.",
     "retry": {
      "cols": [
       "Даём совет",
       "Просим совета"
      ],
      "cards": [
       {
        "t": "You should see a doctor.",
        "c": 0,
        "why": "*should see* — совет: «тебе стоит сходить к врачу»."
       },
       {
        "t": "Shall I see a doctor?",
        "c": 1,
        "why": "*Shall I…?* — просим совета: «мне сходить к врачу?»"
       },
       {
        "t": "She ought to rest.",
        "c": 0,
        "why": "*ought to rest* — совет: «ей стоит отдохнуть»."
       },
       {
        "t": "Where shall I go?",
        "c": 1,
        "why": "*Where shall I go?* — «куда мне идти?», просим совета."
       },
       {
        "t": "They ought to be careful.",
        "c": 0,
        "why": "*ought to be* — совет: «им стоит быть осторожными»."
       },
       {
        "t": "Shall we call for help?",
        "c": 1,
        "why": "*Shall we…?* — просим совета: «нам позвать на помощь?»"
       }
      ],
      "why": "should / ought to + глагол — даём совет. Shall I / Shall we…? — просим совета."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "После *ought* всегда *to*, после *should* — без to. Совета просят: *Shall I…?*",
   "items": [
    {
     "q": "You look tired. You ought ___ to bed early tonight.",
     "opts": [
      {
       "t": "to go",
       "ok": true,
       "why": "После *ought* всегда *to*: ought *to go*."
      },
      {
       "t": "go",
       "why": "После *ought* нельзя сразу глагол — нужно *to*: ought to go."
      },
      {
       "t": "going",
       "why": "После *ought* — *to* + глагол как в словаре: ought to go."
      }
     ],
     "retry": {
      "q": "It's freezing outside. You ought ___ a warm jacket.",
      "opts": [
       {
        "t": "to wear",
        "ok": true,
        "why": "После *ought* всегда *to*: ought *to wear*."
       },
       {
        "t": "wear",
        "why": "После *ought* нельзя сразу глагол — нужно *to*: ought to wear."
       },
       {
        "t": "wearing",
        "why": "После *ought* — *to* + глагол как в словаре: ought to wear."
       }
      ]
     }
    },
    {
     "q": "Everyone ___ know how to call an ambulance.",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "Долг — *should know*: после should глагол без to."
      },
      {
       "t": "ought",
       "why": "*ought* без to не бывает: ought to know. А перед know подходит *should*."
      },
      {
       "t": "should to",
       "why": "После *should* to не ставят: should know."
      }
     ],
     "retry": {
      "q": "People ___ give their seats to older passengers on the bus.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "Долг — *should give*: после should глагол без to."
       },
       {
        "t": "ought",
        "why": "*ought* без to не бывает: ought to give. А перед give подходит *should*."
       },
       {
        "t": "should to",
        "why": "После *should* to не ставят: should give."
       }
      ]
     }
    },
    {
     "q": "I've lost my ticket. ___ I tell the driver?",
     "opts": [
      {
       "t": "Shall",
       "ok": true,
       "why": "Просим совета: *Shall I tell…?* — «Мне сказать водителю?»"
      },
      {
       "t": "Will",
       "why": "*Will I…?* — вопрос о будущем («я скажу?»), а не просьба о совете. Нужно *Shall I*."
      },
      {
       "t": "Am",
       "why": "После *am* не ставят глагол tell в такой форме. Просим совета: *Shall I tell*."
      }
     ],
     "retry": {
      "q": "My friend is crying and won't stop. What ___ I do?",
      "opts": [
       {
        "t": "shall",
        "ok": true,
        "why": "Просим совета: *What shall I do?* — «Что мне делать?»"
       },
       {
        "t": "will",
        "why": "*What will I do?* — «что я буду делать?», вопрос о будущем. Совета просят: *What shall I do?*"
       },
       {
        "t": "am",
        "why": "После *am* не ставят глагол do в такой форме. Просим совета: *What shall I do?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "hint": "После *ought* — *to*. После *should* — без to. Совета просят: *Shall I…?*",
   "items": [
    {
     "q": "Your tooth really hurts? You ___ (ought) see a dentist today.",
     "answers": [
      "ought to"
     ],
     "why": "После *ought* всегда *to*: *ought to see*.",
     "wrong": [
      {
       "a": [
        "ought"
       ],
       "why": "После *ought* нужно *to*: ought to see."
      },
      {
       "a": [
        "oughts to"
       ],
       "why": "*ought* не меняется: ought to."
      }
     ],
     "other": "Нужна форма ought + to.",
     "retry": {
      "q": "You've got a high temperature. You ___ (ought) stay in bed.",
      "answers": [
       "ought to"
      ],
      "why": "После *ought* всегда *to*: *ought to stay*.",
      "wrong": [
       {
        "a": [
         "ought"
        ],
        "why": "После *ought* нужно *to*: ought to stay."
       },
       {
        "a": [
         "oughts to"
        ],
        "why": "*ought* не меняется: ought to."
       }
      ],
      "other": "Нужна форма ought + to."
     }
    },
    {
     "q": "Everyone ___ learn first aid. It can save lives.",
     "answers": [
      "should",
      "ought to"
     ],
     "why": "Так правильно поступать — *should learn* или *ought to learn*, оба верны.",
     "wrong": [
      {
       "a": [
        "ought"
       ],
       "why": "*ought* без to не бывает: ought *to* learn (или просто should learn)."
      },
      {
       "a": [
        "should to"
       ],
       "why": "После *should* — без to: should learn."
      },
      {
       "a": [
        "shoulds",
        "oughts to"
       ],
       "why": "*should* и *ought* не меняются: everyone should / ought to."
      }
     ],
     "other": "Долг: should или ought to + глагол.",
     "retry": {
      "q": "We ___ look after our planet.",
      "answers": [
       "should",
       "ought to"
      ],
      "why": "Так правильно поступать — *should look after* или *ought to look after*, оба верны.",
      "wrong": [
       {
        "a": [
         "ought"
        ],
        "why": "*ought* без to не бывает: ought *to* look after (или просто should)."
       },
       {
        "a": [
         "should to"
        ],
        "why": "После *should* — без to: should look after."
       }
      ],
      "other": "Долг: should или ought to + глагол."
     }
    },
    {
     "q": "I broke the neighbours' window with my ball. ___ I tell them?",
     "answers": [
      "shall",
      "should"
     ],
     "why": "Просим совета: *Shall I tell them?* — «Мне им сказать?» (можно и Should I).",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "*Will I…?* — вопрос о будущем. Совета просят: *Shall I…?*"
      },
      {
       "a": [
        "do"
       ],
       "why": "*Do I…?* — вопрос о том, что бывает обычно. Совета просят: *Shall I…?*"
      }
     ],
     "other": "Просим совета: Shall I + глагол?",
     "retry": {
      "q": "There's a strange man outside our house. ___ I call the police?",
      "answers": [
       "shall",
       "should"
      ],
      "why": "Просим совета: *Shall I call the police?* — «Мне позвонить в полицию?» (можно и Should I).",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "*Will I…?* — вопрос о будущем. Совета просят: *Shall I…?*"
       },
       {
        "a": [
         "do"
        ],
        "why": "*Do I…?* — вопрос о том, что бывает обычно. Совета просят: *Shall I…?*"
       }
      ],
      "other": "Просим совета: Shall I + глагол?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как правильно поступить?",
   "hint": "Совета просят: *Shall I…? / What shall I do?* Отвечают: *should* + глагол или *ought to* + глагол.",
   "items": [
    {
     "names": [
      "Olivia",
      "Jake"
     ],
     "scene": "Оливия нашла в автобусе чужой телефон и спрашивает совета у Джейка.",
     "lines": [
      {
       "who": 0,
       "t": "I found a phone on the bus this morning. What ___ I do with it?",
       "opts": [
        {
         "t": "shall",
         "ok": true,
         "why": "Оливия просит совета: *What shall I do?* — «Что мне с ним делать?»"
        },
        {
         "t": "will",
         "why": "*What will I do?* — «что я буду делать?», вопрос о будущем. Совета просят: *shall*."
        },
        {
         "t": "am",
         "why": "После *am* не ставят глагол do в такой форме. Совета просят: *What shall I do?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "You ought ___ it to the police station.",
       "opts": [
        {
         "t": "to take",
         "ok": true,
         "why": "После *ought* всегда *to*: ought *to take*."
        },
        {
         "t": "take",
         "why": "После *ought* нельзя сразу глагол — нужно *to*: ought to take."
        },
        {
         "t": "taking",
         "why": "После *ought* — *to* + глагол как в словаре: ought to take."
        }
       ]
      },
      {
       "who": 0,
       "t": "But it's far away. ___ I just leave it at the bus station?",
       "opts": [
        {
         "t": "Shall",
         "ok": true,
         "why": "Снова просит совета: *Shall I leave…?* — «Мне просто оставить его?»"
        },
        {
         "t": "Do",
         "why": "*Do I leave…?* — вопрос о том, что бывает обычно. Совета просят: *Shall I*."
        },
        {
         "t": "Will",
         "why": "*Will I…?* — вопрос о будущем. Совета просят: *Shall I*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, you ___ give it to the police. It's the right thing to do.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Как правильно поступить — *should give*: после should без to."
        },
        {
         "t": "ought",
         "why": "*ought* без to не бывает: ought to give. Перед give подходит *should*."
        },
        {
         "t": "shall",
         "why": "*you shall* так не говорят. Совет и долг — *should*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK, you're right. I'll go after school."
      }
     ],
     "why": "What shall I do? (просим совета), ought to take (с to), Shall I leave? (просим совета), you should give (так правильно).",
     "retry": {
      "names": [
       "Daniel",
       "Grace"
      ],
      "scene": "Даниэль увидел в парке плачущего малыша и звонит Грейс.",
      "lines": [
       {
        "who": 0,
        "t": "There's a little boy crying alone in the park. What ___ I do?",
        "opts": [
         {
          "t": "shall",
          "ok": true,
          "why": "Даниэль просит совета: *What shall I do?* — «Что мне делать?»"
         },
         {
          "t": "will",
          "why": "*What will I do?* — «что я буду делать?», вопрос о будущем. Совета просят: *shall*."
         },
         {
          "t": "am",
          "why": "После *am* не ставят глагол do в такой форме. Совета просят: *What shall I do?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "You ought ___ him if he's lost.",
        "opts": [
         {
          "t": "to ask",
          "ok": true,
          "why": "После *ought* всегда *to*: ought *to ask*."
         },
         {
          "t": "ask",
          "why": "После *ought* нельзя сразу глагол — нужно *to*: ought to ask."
         },
         {
          "t": "asking",
          "why": "После *ought* — *to* + глагол как в словаре: ought to ask."
         }
        ]
       },
       {
        "who": 0,
        "t": "He says he is. ___ I take him home with me?",
        "opts": [
         {
          "t": "Shall",
          "ok": true,
          "why": "Снова просит совета: *Shall I take…?* — «Мне забрать его к себе?»"
         },
         {
          "t": "Do",
          "why": "*Do I take…?* — вопрос о том, что бывает обычно. Совета просят: *Shall I*."
         },
         {
          "t": "Will",
          "why": "*Will I…?* — вопрос о будущем. Совета просят: *Shall I*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No! You ___ find a police officer or his parents. That's the right thing.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Как правильно поступить — *should find*: после should без to."
         },
         {
          "t": "ought",
          "why": "*ought* без to не бывает: ought to find. Перед find подходит *should*."
         },
         {
          "t": "shall",
          "why": "*you shall* так не говорят. Совет и долг — *should*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK, I'll look for them now."
       }
      ],
      "why": "What shall I do? (просим совета), ought to ask (с to), Shall I take? (просим совета), you should find (так правильно)."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи по-другому",
   "hint": "*should* + глагол = *ought to* + глагол. Совета просят: *Shall I* + глагол?",
   "items": [
    {
     "src": "You should wear a helmet on your bike.",
     "task": "Скажи то же с ought to.",
     "answers": [
      "You ought to wear a helmet on your bike."
     ],
     "why": "*should wear* = *ought to wear*: после ought — to.",
     "wrong": [
      {
       "a": [
        "You ought wear a helmet on your bike."
       ],
       "why": "После *ought* нужно *to*: ought to wear."
      },
      {
       "a": [
        "You ought to wearing a helmet on your bike."
       ],
       "why": "После *ought to* — глагол как в словаре: wear."
      }
     ],
     "other": "Замени should на ought to, остальное оставь.",
     "retry": {
      "src": "You should check the smoke alarm.",
      "task": "Скажи то же с ought to.",
      "answers": [
       "You ought to check the smoke alarm."
      ],
      "why": "*should check* = *ought to check*: после ought — to.",
      "wrong": [
       {
        "a": [
         "You ought check the smoke alarm."
        ],
        "why": "После *ought* нужно *to*: ought to check."
       },
       {
        "a": [
         "You ought to checking the smoke alarm."
        ],
        "why": "После *ought to* — глагол как в словаре: check."
       }
      ],
      "other": "Замени should на ought to, остальное оставь."
     }
    },
    {
     "src": "Is it a good idea for me to call Dad?",
     "task": "Спроси совета с Shall I.",
     "answers": [
      "Shall I call Dad?"
     ],
     "why": "Просим совета: *Shall I* + глагол? — «Мне позвонить папе?»",
     "wrong": [
      {
       "a": [
        "Shall I to call Dad?"
       ],
       "why": "После *Shall I* — глагол без to: Shall I call."
      },
      {
       "a": [
        "Do I shall call Dad?"
       ],
       "why": "do здесь не нужно: *Shall I call Dad?*"
      },
      {
       "a": [
        "I shall call Dad?"
       ],
       "why": "В вопросе *shall* стоит перед I: Shall I call…?"
      }
     ],
     "other": "Начни с Shall I, потом глагол.",
     "retry": {
      "src": "Is it a good idea for me to wait here?",
      "task": "Спроси совета с Shall I.",
      "answers": [
       "Shall I wait here?"
      ],
      "why": "Просим совета: *Shall I* + глагол? — «Мне подождать здесь?»",
      "wrong": [
       {
        "a": [
         "Shall I to wait here?"
        ],
        "why": "После *Shall I* — глагол без to: Shall I wait."
       },
       {
        "a": [
         "Do I shall wait here?"
        ],
        "why": "do здесь не нужно: *Shall I wait here?*"
       },
       {
        "a": [
         "I shall wait here?"
        ],
        "why": "В вопросе *shall* стоит перед I: Shall I wait…?"
       }
      ],
      "other": "Начни с Shall I, потом глагол."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "ought — всегда с *to*, should — без to, Shall I + глагол без to.",
   "items": [
    {
     "q": "В какой фразе ошибка?",
     "cards": [
      {
       "t": "you ought help",
       "ok": true,
       "why": "После *ought* нужно *to*: you ought to help."
      },
      {
       "t": "you ought to help",
       "why": "Верно: ought + to + глагол."
      },
      {
       "t": "you should help",
       "why": "Верно: should + глагол без to."
      },
      {
       "t": "Shall I help?",
       "why": "Верно: просим совета — Shall I + глагол?"
      },
      {
       "t": "we ought to help",
       "why": "Верно: ought + to + глагол."
      }
     ],
     "why": "ought to help, should help, Shall I help? — верно. Лишнее — ought help без to.",
     "retry": {
      "q": "В какой фразе ошибка?",
      "cards": [
       {
        "t": "you should to stay",
        "ok": true,
        "why": "После *should* to не ставят: you should stay."
       },
       {
        "t": "you ought to stay",
        "why": "Верно: ought + to + глагол."
       },
       {
        "t": "you should stay",
        "why": "Верно: should + глагол без to."
       },
       {
        "t": "Shall I stay?",
        "why": "Верно: просим совета — Shall I + глагол?"
       },
       {
        "t": "we ought to stay",
        "why": "Верно: ought + to + глагол."
       }
      ],
      "why": "ought to stay, should stay, Shall I stay? — верно. Лишнее — should to stay."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "ought *to* + глагол; should + глагол без to; Shall I + глагол?",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "You ought to be more careful.",
       "ok": true,
       "why": "Всё верно: ought to + глагол.",
       "brief": "ought to be."
      },
      {
       "s": "She oughts to rest.",
       "ok": false,
       "why": "*ought* не меняется: She ought to rest.",
       "brief": "ought без -s."
      },
      {
       "s": "Shall I tell the teacher?",
       "ok": true,
       "why": "Всё верно: просим совета — Shall I + глагол.",
       "brief": "Shall I tell…?"
      },
      {
       "s": "We should to protect animals.",
       "ok": false,
       "why": "После *should* — без to: We should protect animals.",
       "brief": "should без to."
      },
      {
       "s": "Children ought to listen to their parents.",
       "ok": true,
       "why": "Всё верно: ought to + глагол.",
       "brief": "ought to listen."
      },
      {
       "s": "Do I shall call the doctor?",
       "ok": false,
       "why": "do не нужно: Shall I call the doctor?",
       "brief": "Shall I call…?"
      }
     ],
     "why": "ought to + глагол, should + глагол без to, Shall I + глагол?",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "He ought to apologise.",
        "ok": true,
        "why": "Всё верно: ought to + глагол.",
        "brief": "ought to apologise."
       },
       {
        "s": "You ought go home now.",
        "ok": false,
        "why": "После *ought* нужно *to*: You ought to go home now.",
        "brief": "ought to go."
       },
       {
        "s": "What shall I wear to the party?",
        "ok": true,
        "why": "Всё верно: просим совета — What shall I + глагол?",
        "brief": "What shall I…?"
       },
       {
        "s": "Everybody shoulds recycle.",
        "ok": false,
        "why": "*should* не меняется: Everybody should recycle.",
        "brief": "should без -s."
       },
       {
        "s": "We should keep our promises.",
        "ok": true,
        "why": "Всё верно: should + глагол без to.",
        "brief": "should keep."
       },
       {
        "s": "Shall I to wait for you?",
        "ok": false,
        "why": "После *Shall I* — без to: Shall I wait for you?",
        "brief": "Shall I wait…?"
       }
      ],
      "why": "ought to + глагол, should + глагол без to, Shall I + глагол?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди ошибки",
   "hint": "ought — всегда с *to*; should — без to и без -s.",
   "items": [
    {
     "task": "В тексте три ошибки. Нажми на каждое неправильное слово.",
     "text": "Our teacher says we ought protect nature. We should to pick up litter in the park. Tom shoulds bring some bags. Shall I make a poster? Everybody ought to recycle.",
     "ok": [
      4,
      9,
      17
     ],
     "notes": {
      "4": "После *ought* не хватает *to*: ought to protect.",
      "9": "После *should* to не ставят: should pick up.",
      "17": "*should* не меняется: Tom should bring.",
      "27": "*ought to recycle* — верно: ought с to.",
      "21": "*Shall I make…?* — верно: просим совета."
     },
     "why": "Ошибки: ought protect (нужно ought to), should to pick (to лишнее), shoulds (нужно should). Shall I make? и ought to recycle — верно.",
     "retry": {
      "task": "В тексте три ошибки. Нажми на каждое неправильное слово.",
      "text": "Mum says we ought help Grandma more. We should to visit her every week. My brother shoulds cut her grass. Shall I make her a cake? We all ought to call her more often.",
      "ok": [
       3,
       9,
       16
      ],
      "notes": {
       "3": "После *ought* не хватает *to*: ought to help.",
       "9": "После *should* to не ставят: should visit.",
       "16": "*should* не меняется: my brother should cut.",
       "28": "*ought to call* — верно: ought с to.",
       "20": "*Shall I make…?* — верно: просим совета."
      },
      "why": "Ошибки: ought help (нужно ought to), should to visit (to лишнее), shoulds (нужно should). Shall I make? и ought to call — верно."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "hint": "ought — с *to*. После Shall I — глагол как в словаре.",
   "items": [
    {
     "s": "You ought see a doctor about that cough.",
     "bad": 1,
     "fix": [
      "ought to",
      "should"
     ],
     "why": "После *ought* всегда *to*: You *ought to* see a doctor (можно и should see).",
     "wrong": [
      {
       "a": [
        "should to"
       ],
       "why": "После *should* — без to."
      }
     ],
     "pick": {
      "2": "*see* — верно: глагол как в словаре. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Your brother ought eat more vegetables.",
      "bad": 2,
      "fix": [
       "ought to",
       "should"
      ],
      "why": "После *ought* всегда *to*: He *ought to* eat more vegetables (можно и should eat).",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "После *should* — без to."
       }
      ],
      "pick": {
       "3": "*eat* — верно: глагол как в словаре. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "I've missed the last bus. What shall I doing?",
     "bad": 8,
     "fix": [
      "do"
     ],
     "why": "После *shall I* — глагол как в словаре: What shall I *do*?",
     "wrong": [
      {
       "a": [
        "to do",
        "does"
       ],
       "why": "После *shall I* — просто глагол, без to и -s: do."
      }
     ],
     "pick": {
      "6": "*shall* — верно: так просят совета. Ошибка в глаголе после I."
     },
     "retry": {
      "s": "My dog is ill. Shall I taking him to the vet?",
      "bad": 6,
      "fix": [
       "take"
      ],
      "why": "После *Shall I* — глагол как в словаре: Shall I *take* him…?",
      "wrong": [
       {
        "a": [
         "to take",
         "takes"
        ],
        "why": "После *Shall I* — просто глагол, без to и -s: take."
       }
      ],
      "pick": {
       "4": "*Shall* — верно: так просят совета. Ошибка в глаголе после I."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "ought + to + глагол. Совета просим: Shall I + глагол?",
   "items": [
    {
     "ru": "Нам следует помогать пожилым людям.",
     "words": [
      "we",
      "ought",
      "to",
      "help",
      "elderly",
      "people"
     ],
     "extra": [
      "helping"
     ],
     "answer": "We ought to help elderly people.",
     "why": "Долг — *ought to* + глагол: ought to help.",
     "extraWhy": {
      "helping": "После *ought to* — глагол как в словаре: help."
     },
     "wrong": [
      {
       "a": "We to ought help elderly people.",
       "why": "Сначала *ought*, потом *to*: ought to help."
      }
     ],
     "other": "Начни с We ought to help.",
     "retry": {
      "ru": "Тебе следует извиниться перед сестрой.",
      "words": [
       "you",
       "ought",
       "to",
       "apologise",
       "to",
       "your",
       "sister"
      ],
      "extra": [
       "apologising"
      ],
      "answer": "You ought to apologise to your sister.",
      "why": "Совет — *ought to* + глагол: ought to apologise.",
      "extraWhy": {
       "apologising": "После *ought to* — глагол как в словаре: apologise."
      },
      "wrong": [
       {
        "a": "You to ought apologise to your sister.",
        "why": "Сначала *ought*, потом *to*: ought to apologise."
       }
      ],
      "other": "Начни с You ought to apologise."
     }
    },
    {
     "ru": "Мне рассказать учителю?",
     "words": [
      "shall",
      "I",
      "tell",
      "the",
      "teacher"
     ],
     "extra": [
      "do"
     ],
     "answer": "Shall I tell the teacher?",
     "why": "Просим совета: *Shall I* + глагол?",
     "extraWhy": {
      "do": "*do* здесь не нужно: Shall I tell…?"
     },
     "wrong": [
      {
       "a": "I shall tell the teacher?",
       "why": "В вопросе *shall* стоит перед I: Shall I tell…?"
      }
     ],
     "other": "Начни с Shall I.",
     "retry": {
      "ru": "Что мне надеть на вечеринку?",
      "words": [
       "what",
       "shall",
       "I",
       "wear",
       "to",
       "the",
       "party"
      ],
      "extra": [
       "do"
      ],
      "answer": "What shall I wear to the party?",
      "why": "Просим совета: *What shall I* + глагол?",
      "extraWhy": {
       "do": "*do* здесь не нужно: What shall I wear…?"
      },
      "wrong": [
       {
        "a": "What I shall wear to the party?",
        "why": "В вопросе *shall* стоит перед I: What shall I wear…?"
       }
      ],
      "other": "Начни с What shall I."
     }
    }
   ]
  }
 ]
};
