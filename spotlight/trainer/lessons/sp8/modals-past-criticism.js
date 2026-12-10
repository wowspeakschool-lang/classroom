/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-modals-past-criticism",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "Modal verbs (criticism, offers, probability)",
 "title": "Упрёк и «могло быть»: You should have called! I could have helped.",
 "memo": {
  "rule": "Упрекаем кого-то или говорим, что *могло бы* случиться, но не случилось? Нужен модальный глагол. О настоящем — модальный + глагол, о прошлом — модальный + {p:have} + V3.",
  "table": {
   "title": "Упрёк, критика",
   "head": [
    "",
    "Сейчас",
    "В прошлом"
   ],
   "rows": [
    [
     "{b:should}\nследует,\nследовало",
     "You {b:should} *be* more patient.\nТебе следует быть терпеливее.",
     "You {b:should} {p:have called} me.\nТебе следовало мне позвонить."
    ],
    [
     "{r:shouldn't}\nне следует,\nне надо было",
     "You {r:shouldn't} *eat* so many sweets.\nНе надо есть столько сладкого.",
     "You {r:shouldn't} {p:have shouted}.\nНе надо было кричать."
    ],
    [
     "{b:ought to}\n= should",
     "You {b:ought to} *stop* wasting time.\nТебе пора перестать тратить время зря.",
     "She {b:ought to} {p:have apologised}.\nЕй следовало извиниться."
    ],
    [
     "{b:could}\nмог бы хотя бы",
     "You {b:could} at least *be* polite.\nМог бы хотя бы быть вежливым.",
     "You {b:could} {p:have waited}!\nМог бы и подождать!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Могло быть, но не случилось",
    "head": [
     "",
     "Значение",
     "Пример"
    ],
    "rows": [
     [
      "{p:could have}\n+ V3",
      "мог бы:\nбыла возможность",
      "Why didn't you ask? I {p:could have lent} you some money.\nПочему ты не попросил? Я мог бы одолжить тебе денег."
     ],
     [
      "{p:might have}\n+ V3",
      "мог бы:\nчуть не случилось",
      "Be careful! You {p:might have fallen}!\nОсторожнее! Ты мог упасть!"
     ],
     [
      "{p:would have}\n+ V3",
      "сделал бы,\nно помешало",
      "I {p:would have called} you, but I lost my phone.\nЯ бы позвонил, но потерял телефон."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You should called me.",
    "good": "You should have called me.",
    "why": "О прошлом — should *have* + V3."
   },
   {
    "bad": "You ought have told me.",
    "good": "You ought to have told me.",
    "why": "ought — всегда с *to*: ought to have…"
   },
   {
    "bad": "You should have came earlier.",
    "good": "You should have come earlier.",
    "why": "После have — V3: come – came – *come*."
   }
  ],
  "remember": "Модальный + {p:have} + V3 — о прошлом, которое *уже не изменить*: этого не сделали или этого не случилось.",
  "note": "*could have* с you — обычно упрёк («мог бы и…»), с I или we — «была возможность».",
  "examples": [
   {
    "en": "You could have waited for them to come.",
    "ru": "Ты мог бы подождать, пока они придут."
   },
   {
    "en": "She should have apologised.",
    "ru": "Ей следовало извиниться."
   },
   {
    "en": "You could at least be polite.",
    "ru": "Ты мог бы хотя бы быть вежливым."
   },
   {
    "en": "Why didn't you ask me? I could have lent you some money.",
    "ru": "Почему ты меня не попросил? Я мог бы одолжить тебе денег."
   },
   {
    "en": "I would have come, but I was ill.",
    "ru": "Я бы пришёл, но я болел."
   }
  ]
 },
 "exercises": [
  {
   "type": "dialogue",
   "title": "Почему ты не позвонил?",
   "hint": "О прошлом — модальный + *have* + V3. ought — всегда с to.",
   "items": [
    {
     "names": [
      "Mum",
      "Jake"
     ],
     "scene": "Джейк вернулся с футбольной тренировки на два часа позже и не позвонил маме.",
     "lines": [
      {
       "who": 0,
       "t": "Jake! Where have you been? You ___ me!",
       "opts": [
        {
         "t": "should have called",
         "ok": true,
         "why": "Упрёк о прошлом — should + have + V3: *should have called*."
        },
        {
         "t": "should call",
         "why": "*should call* — совет на сейчас или потом. А вечер уже прошёл: *should have called*."
        },
        {
         "t": "should have call",
         "why": "После have — V3: call → *called*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry, Mum. My phone was dead. I ___ you from Tom's phone, but I didn't know your number.",
       "opts": [
        {
         "t": "would have called",
         "ok": true,
         "why": "«Позвонил бы, но помешало» — *would have called*."
        },
        {
         "t": "would call",
         "why": "*would call* — «позвонил бы» сейчас. А речь о том, что уже было: *would have called*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then you ___ a message from the coach's phone!",
       "opts": [
        {
         "t": "could have sent",
         "ok": true,
         "why": "Упрёк «мог бы и…» о прошлом — *could have sent*."
        },
        {
         "t": "could sent",
         "why": "Пропущено *have*: could *have* sent."
        },
        {
         "t": "could have send",
         "why": "После have — V3: send – sent – *sent*."
        }
       ]
      },
      {
       "who": 1,
       "t": "You're right. I'm really sorry."
      },
      {
       "who": 0,
       "t": "Next time you ___ my number by heart!",
       "opts": [
        {
         "t": "ought to know",
         "ok": true,
         "why": "Упрёк-совет на будущее — *ought to* + глагол: ought to know."
        },
        {
         "t": "ought know",
         "why": "ought — всегда с *to*: ought *to* know."
        },
        {
         "t": "ought to have known",
         "why": "*have known* — о прошлом. А речь о следующем разе: *ought to know*."
        }
       ]
      }
     ],
     "why": "О прошлом: should have called, would have called, could have sent. На будущее: ought to know.",
     "retry": {
      "names": [
       "Ann",
       "Lily"
      ],
      "scene": "Экскурсию отменили, а Лили забыла сказать об этом Энн. Энн встала в шесть утра зря.",
      "lines": [
       {
        "who": 0,
        "t": "Why didn't you tell me the trip was cancelled? You ___ me!",
        "opts": [
         {
          "t": "could have told",
          "ok": true,
          "why": "Упрёк «могла бы и сказать» — *could have told*."
         },
         {
          "t": "could told",
          "why": "Пропущено *have*: could *have* told."
         },
         {
          "t": "could have tell",
          "why": "После have — V3: tell – told – *told*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I know. I ___ you yesterday, but I forgot. Sorry!",
        "opts": [
         {
          "t": "should have told",
          "ok": true,
          "why": "Критикую себя за прошлое — *should have told*."
         },
         {
          "t": "should tell",
          "why": "*should tell* — совет на сейчас. А «вчера» — прошлое: *should have told*."
         }
        ]
       },
       {
        "who": 0,
        "t": "I got up at six for nothing! I ___ until nine.",
        "opts": [
         {
          "t": "could have slept",
          "ok": true,
          "why": "Была возможность, но не случилось — *could have slept*."
         },
         {
          "t": "could sleep",
          "why": "*could sleep* — «могу/могла бы спать» вообще. А утро уже прошло: *could have slept*."
         },
         {
          "t": "could have slep",
          "why": "После have — V3: sleep – slept – *slept*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Let me buy you a hot chocolate to say sorry!"
       }
      ],
      "why": "could have told — упрёк; should have told — критика себя; could have slept — была возможность."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Прошлое уже не изменить — модальный + *have* + V3. Модальный + глагол — о настоящем или будущем.",
   "items": [
    {
     "q": "You didn't revise, and now you've failed the test. You ___ harder.",
     "opts": [
      {
       "t": "should have studied",
       "ok": true,
       "why": "Тест уже провален — упрёк о прошлом: *should have studied*."
      },
      {
       "t": "should study",
       "why": "*should study* — совет на будущее. А упрекаем за то, что уже было: *should have studied*."
      },
      {
       "t": "should have study",
       "why": "После have — V3: study → *studied*."
      }
     ],
     "retry": {
      "q": "It was raining and Tim got wet. He ___ an umbrella.",
      "opts": [
       {
        "t": "should have taken",
        "ok": true,
        "why": "Тим уже промок — упрёк о прошлом: *should have taken*."
       },
       {
        "t": "should take",
        "why": "*should take* — совет на будущее. А дождь уже был: *should have taken*."
       },
       {
        "t": "should have took",
        "why": "После have — V3: take – took – *taken*."
       }
      ]
     }
    },
    {
     "q": "Why did you walk home alone in the dark? You ___ lost!",
     "opts": [
      {
       "t": "might have got",
       "ok": true,
       "why": "Могло случиться, но не случилось — *might have got* lost."
      },
      {
       "t": "might get",
       "why": "*might get* — «можешь потеряться» (потом). А прогулка уже была: *might have got*."
      },
      {
       "t": "might have get",
       "why": "После have — V3: get – got – *got*."
      }
     ],
     "retry": {
      "q": "Why did you climb that tree? You ___!",
      "opts": [
       {
        "t": "could have fallen",
        "ok": true,
        "why": "Могло случиться, но не случилось — *could have fallen*."
       },
       {
        "t": "could fall",
        "why": "*could fall* — «можешь упасть» (потом). А залез уже: *could have fallen*."
       },
       {
        "t": "could have fell",
        "why": "После have — V3: fall – fell – *fallen*."
       }
      ]
     }
    },
    {
     "q": "I ___ you with your project, but you didn't ask me.",
     "opts": [
      {
       "t": "would have helped",
       "ok": true,
       "why": "«Помог бы, но ты не попросил» — *would have helped*."
      },
      {
       "t": "would help",
       "why": "*would help* — «помог бы» сейчас. А проект уже в прошлом: *would have helped*."
      },
      {
       "t": "will have helped",
       "why": "«Помог бы, но…» — это *would* have helped, а не will."
      }
     ],
     "retry": {
      "q": "We ___ to the concert, but the tickets were sold out.",
      "opts": [
       {
        "t": "would have gone",
        "ok": true,
        "why": "«Пошли бы, но билеты кончились» — *would have gone*."
       },
       {
        "t": "would go",
        "why": "*would go* — «пошли бы» сейчас. А концерт уже прошёл: *would have gone*."
       },
       {
        "t": "would have went",
        "why": "После have — V3: go – went – *gone*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Все предложения — о прошлом.",
   "hint": "Модальный + *have* + V3. ought — с *to*: ought to have… Отрицание: shouldn't have…",
   "items": [
    {
     "q": "Paul didn't say sorry to his teacher. He ___ (ought to / apologise) before he left.",
     "answers": [
      "ought to have apologised",
      "ought to have apologized"
     ],
     "why": "Упрёк о прошлом — ought to + have + V3: *ought to have apologised*.",
     "wrong": [
      {
       "a": [
        "ought have apologised",
        "ought have apologized"
       ],
       "why": "ought — всегда с *to*: ought *to* have apologised."
      },
      {
       "a": [
        "ought to apologise",
        "ought to apologize"
       ],
       "why": "*ought to apologise* — о сейчас. А он уже ушёл: *ought to have apologised*."
      },
      {
       "a": [
        "ought to have apologise",
        "ought to have apologize"
       ],
       "why": "После have — V3: apologise → *apologised*."
      }
     ],
     "other": "Нужно: ought to + have + V3.",
     "retry": {
      "q": "Kate left the party without saying goodbye. She ___ (ought to / say) goodbye to the host.",
      "answers": [
       "ought to have said"
      ],
      "why": "Упрёк о прошлом — ought to + have + V3: *ought to have said*.",
      "wrong": [
       {
        "a": [
         "ought have said"
        ],
        "why": "ought — всегда с *to*: ought *to* have said."
       },
       {
        "a": [
         "ought to say"
        ],
        "why": "*ought to say* — о сейчас. А она уже ушла: *ought to have said*."
       },
       {
        "a": [
         "ought to have say",
         "ought to have sayed"
        ],
        "why": "say — неправильный глагол: say – said – *said*."
       }
      ],
      "other": "Нужно: ought to + have + V3."
     }
    },
    {
     "q": "You ___ (could / tell) me about the test! Now I'm not ready.",
     "answers": [
      "could have told"
     ],
     "why": "Упрёк «мог бы и сказать» — *could have told*.",
     "wrong": [
      {
       "a": [
        "could told"
       ],
       "why": "Пропущено *have*: could *have* told."
      },
      {
       "a": [
        "could have tell",
        "could have telled"
       ],
       "why": "tell — неправильный глагол: tell – told – *told*."
      },
      {
       "a": [
        "could tell"
       ],
       "why": "*could tell* — «мог бы сказать» сейчас. А сказать надо было раньше: *could have told*."
      }
     ],
     "other": "Нужно: could + have + V3.",
     "retry": {
      "q": "You ___ (could / wait) for me! I was only five minutes late.",
      "answers": [
       "could have waited"
      ],
      "why": "Упрёк «мог бы и подождать» — *could have waited*.",
      "wrong": [
       {
        "a": [
         "could waited"
        ],
        "why": "Пропущено *have*: could *have* waited."
       },
       {
        "a": [
         "could have wait"
        ],
        "why": "После have — V3: wait → *waited*."
       },
       {
        "a": [
         "could wait"
        ],
        "why": "*could wait* — «можешь подождать» сейчас. А ждать надо было тогда: *could have waited*."
       }
      ],
      "other": "Нужно: could + have + V3."
     }
    },
    {
     "q": "I feel sick. I ___ (shouldn't / eat) so much cake.",
     "answers": [
      "shouldn't have eaten",
      "should not have eaten"
     ],
     "why": "Критика себя за прошлое — shouldn't + have + V3: *shouldn't have eaten*.",
     "wrong": [
      {
       "a": [
        "shouldn't have ate",
        "should not have ate"
       ],
       "why": "После have — V3: eat – ate – *eaten*."
      },
      {
       "a": [
        "shouldn't eat",
        "should not eat"
       ],
       "why": "*shouldn't eat* — совет на сейчас. А торт уже съеден: *shouldn't have eaten*."
      },
      {
       "a": [
        "shouldn't have eat",
        "should not have eat"
       ],
       "why": "После have — V3: eat – ate – *eaten*."
      }
     ],
     "other": "Нужно: shouldn't + have + V3.",
     "retry": {
      "q": "Tom is very tired today. He ___ (shouldn't / go) to bed so late.",
      "answers": [
       "shouldn't have gone",
       "should not have gone"
      ],
      "why": "Критика о прошлом — shouldn't + have + V3: *shouldn't have gone*.",
      "wrong": [
       {
        "a": [
         "shouldn't have went",
         "should not have went"
        ],
        "why": "После have — V3: go – went – *gone*."
       },
       {
        "a": [
         "shouldn't go",
         "should not go"
        ],
        "why": "*shouldn't go* — совет на сейчас. А он уже лёг поздно вчера: *shouldn't have gone*."
       },
       {
        "a": [
         "shouldn't have go",
         "should not have go"
        ],
        "why": "После have — V3: go – went – *gone*."
       }
      ],
      "other": "Нужно: shouldn't + have + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Упрёк или «могло быть»?",
   "hint": "Упрёк — кто-то поступил плохо (should, ought to, could at least, you could have). «Могло быть» — была возможность или опасность, но ничего не случилось (I could have, might have, would have).",
   "items": [
    {
     "cols": [
      "Упрёк",
      "Могло быть, но не случилось"
     ],
     "why": "Упрёк — о чужом поступке; «могло быть» — о том, что не произошло.",
     "cards": [
      {
       "t": "You should have told me the truth.",
       "c": 0,
       "why": "Упрекаем: правду не сказали, а следовало."
      },
      {
       "t": "You could at least say thank you.",
       "c": 0,
       "why": "«Мог бы хотя бы…» — упрёк."
      },
      {
       "t": "She ought to have apologised.",
       "c": 0,
       "why": "Упрекаем: не извинилась, а следовало."
      },
      {
       "t": "I could have lent you my bike.",
       "c": 1,
       "why": "Была возможность одолжить, но этого не случилось."
      },
      {
       "t": "You might have fallen off the roof!",
       "c": 1,
       "why": "Чуть не упал — опасность была, но всё обошлось."
      },
      {
       "t": "We would have won, but Max got injured.",
       "c": 1,
       "why": "«Выиграли бы, но помешало» — не случилось."
      }
     ],
     "retry": {
      "cols": [
       "Упрёк",
       "Могло быть, но не случилось"
      ],
      "why": "Упрёк — о чужом поступке; «могло быть» — о том, что не произошло.",
      "cards": [
       {
        "t": "He shouldn't have shouted at his sister.",
        "c": 0,
        "why": "Упрекаем: кричал, а не следовало."
       },
       {
        "t": "You ought to be more careful.",
        "c": 0,
        "why": "Критика: «тебе следует быть осторожнее»."
       },
       {
        "t": "You could have waited for me!",
        "c": 0,
        "why": "You could have… — упрёк: «мог бы и подождать»."
       },
       {
        "t": "I could have helped you, but you didn't call.",
        "c": 1,
        "why": "Была возможность помочь, но не случилось."
       },
       {
        "t": "The ball might have broken the window!",
        "c": 1,
        "why": "Чуть не разбил окно — но не разбил."
       },
       {
        "t": "I would have come, but I was ill.",
        "c": 1,
        "why": "«Пришёл бы, но помешало» — не случилось."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным",
   "say": "Перескажи с модальным глаголом о прошлом.",
   "hint": "Не сделал, а надо было → *should have* + V3. Была возможность → *could have* + V3.",
   "items": [
    {
     "src": "You didn't tell me about the party. (Это было нужно.)",
     "task": "Начни так: You should…",
     "answers": [
      "You should have told me about the party."
     ],
     "why": "Упрёк о прошлом — *should have told*.",
     "wrong": [
      {
       "a": [
        "You should told me about the party."
       ],
       "why": "Пропущено *have*: should *have* told."
      },
      {
       "a": [
        "You should tell me about the party."
       ],
       "why": "*should tell* — совет на сейчас. Праздник уже был: *should have told*."
      },
      {
       "a": [
        "You should have tell me about the party.",
        "You should have telled me about the party."
       ],
       "why": "После have — V3: tell – told – *told*."
      }
     ],
     "other": "Схема: You should have + V3 …",
     "retry": {
      "src": "He didn't say sorry. (Это было нужно.)",
      "task": "Начни так: He should…",
      "answers": [
       "He should have said sorry."
      ],
      "why": "Упрёк о прошлом — *should have said*.",
      "wrong": [
       {
        "a": [
         "He should said sorry."
        ],
        "why": "Пропущено *have*: should *have* said."
       },
       {
        "a": [
         "He should say sorry."
        ],
        "why": "*should say* — совет на сейчас. А речь о том, что уже было: *should have said*."
       },
       {
        "a": [
         "He should have say sorry.",
         "He should have sayed sorry."
        ],
        "why": "После have — V3: say – said – *said*."
       }
      ],
      "other": "Схема: He should have + V3 …"
     }
    },
    {
     "src": "I was able to give you a lift, but you didn't ask.",
     "task": "Начни так: I could…",
     "answers": [
      "I could have given you a lift.",
      "I could have given you a lift, but you didn't ask."
     ],
     "why": "Была возможность, но не случилось — *could have given*.",
     "wrong": [
      {
       "a": [
        "I could gave you a lift.",
        "I could have gave you a lift."
       ],
       "why": "Нужно have + V3: give – gave – *given*."
      },
      {
       "a": [
        "I could give you a lift.",
        "I could give you a lift, but you didn't ask."
       ],
       "why": "*could give* — «могу подвезти» сейчас. А речь о прошлом: *could have given*."
      }
     ],
     "other": "Схема: I could have + V3 …",
     "retry": {
      "src": "We were able to win, but we didn't.",
      "task": "Начни так: We could…",
      "answers": [
       "We could have won.",
       "We could have won, but we didn't."
      ],
      "why": "Была возможность, но не случилось — *could have won*.",
      "wrong": [
       {
        "a": [
         "We could won.",
         "We could have win."
        ],
        "why": "Нужно have + V3: win – won – *won*."
       },
       {
        "a": [
         "We could win.",
         "We could win, but we didn't."
        ],
        "why": "*could win* — «можем выиграть» сейчас. А матч уже прошёл: *could have won*."
       }
      ],
      "other": "Схема: We could have + V3 …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Упрёк — кто-то поступил плохо. «Would have» — «сделал бы, но помешало», «I could have» — «была возможность».",
   "items": [
    {
     "q": "Три предложения — упрёк. Какое лишнее?",
     "cards": [
      {
       "t": "You should have phoned me.",
       "why": "Упрёк: не позвонил, а следовало. Подходит."
      },
      {
       "t": "You could at least have said hello.",
       "why": "«Мог бы хотя бы поздороваться» — упрёк. Подходит."
      },
      {
       "t": "She ought to have apologised.",
       "why": "Упрёк: не извинилась, а следовало. Подходит."
      },
      {
       "t": "I would have come, but I was ill.",
       "ok": true,
       "why": "Это не упрёк, а «пришёл бы, но помешало». Остальные — упрёки."
      }
     ],
     "why": "Три упрёка и одно «сделал бы, но не получилось».",
     "retry": {
      "q": "Три предложения — упрёк. Какое лишнее?",
      "cards": [
       {
        "t": "He shouldn't have lied to us.",
        "why": "Упрёк: соврал, а не следовало. Подходит."
       },
       {
        "t": "You could have waited for me!",
        "why": "You could have… — упрёк «мог бы и подождать». Подходит."
       },
       {
        "t": "They ought to have asked first.",
        "why": "Упрёк: не спросили, а следовало. Подходит."
       },
       {
        "t": "I could have lent you some money.",
        "ok": true,
        "why": "I could have… — «у меня была возможность», это не упрёк. Остальные — упрёки."
       }
      ],
      "why": "Три упрёка и одна упущенная возможность."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Модальный + have + V3. ought — всегда с to. Проверь третью форму неправильных глаголов.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "You should have told me earlier.",
       "ok": true,
       "why": "Верно: упрёк о прошлом — should have + V3.",
       "brief": "should have + V3."
      },
      {
       "s": "She ought have apologised.",
       "ok": false,
       "why": "ought — всегда с *to*: She ought *to* have apologised.",
       "brief": "нужно ought to."
      },
      {
       "s": "We would have gone to the beach, but it rained.",
       "ok": true,
       "why": "Верно: «пошли бы, но помешал дождь» — would have + V3.",
       "brief": "would have + V3."
      },
      {
       "s": "You should have came to the party.",
       "ok": false,
       "why": "После have — V3: come – came – *come*. You should have *come*.",
       "brief": "нужно come."
      },
      {
       "s": "You could at least be polite!",
       "ok": true,
       "why": "Верно: упрёк о настоящем — could + глагол.",
       "brief": "упрёк о настоящем."
      }
     ],
     "why": "О прошлом — модальный + have + V3; ought — с to.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "He shouldn't have shouted at me.",
        "ok": true,
        "why": "Верно: shouldn't have + V3 — «не надо было».",
        "brief": "shouldn't have + V3."
       },
       {
        "s": "You could have broke your leg!",
        "ok": false,
        "why": "После have — V3: break – broke – *broken*. You could have *broken* your leg!",
        "brief": "нужно broken."
       },
       {
        "s": "They ought to have checked the time.",
        "ok": true,
        "why": "Верно: ought to have + V3.",
        "brief": "ought to have + V3."
       },
       {
        "s": "I would helped you, but I was busy.",
        "ok": false,
        "why": "Пропущено *have*: I would *have* helped you.",
        "brief": "нужно would have."
       },
       {
        "s": "You ought to be more careful.",
        "ok": true,
        "why": "Верно: критика о настоящем — ought to + глагол.",
        "brief": "ought to + глагол."
       }
      ],
      "why": "О прошлом — модальный + have + V3; ought — с to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "После модального — *have* (не has), после have — третья форма глагола (V3).",
   "items": [
    {
     "s": "You shouldn't have ate all the biscuits!",
     "bad": 3,
     "fix": [
      "eaten"
     ],
     "why": "После have — V3: eat – ate – *eaten*.",
     "wrong": [
      {
       "a": [
        "eat"
       ],
       "why": "После have нужна третья форма: *eaten*."
      }
     ],
     "pick": {
      "1": "*shouldn't* — верно: «не надо было»."
     },
     "retry": {
      "s": "She shouldn't have took my pen without asking.",
      "bad": 3,
      "fix": [
       "taken"
      ],
      "why": "После have — V3: take – took – *taken*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "После have нужна третья форма: *taken*."
       }
      ],
      "pick": {
       "1": "*shouldn't* — верно: «не надо было»."
      }
     }
    },
    {
     "s": "Why didn't you call? I could has picked you up from the station.",
     "bad": 6,
     "fix": [
      "have"
     ],
     "why": "После модального — всегда *have*, даже с he, she, it.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "После модального бывает только *have*."
      }
     ],
     "pick": {
      "5": "*could* — верно: «мог бы», была возможность."
     },
     "retry": {
      "s": "We would has won, but our goalkeeper got injured.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После модального — всегда *have*, не has.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После модального бывает только *have*."
       }
      ],
      "pick": {
       "1": "*would* — верно: «выиграли бы, но помешало»."
      }
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что ответить?",
   "say": "Соедини реплику и ответ.",
   "hint": "Упрекаем за прошлое — should / ought to have + V3. «Чуть не случилось» — might have + V3. «Была возможность» — could have + V3.",
   "items": [
    {
     "pairs": [
      {
       "l": "I got wet in the rain.",
       "r": "You should have taken an umbrella.",
       "why": "Промок — значит, надо было взять зонт: *should have taken*."
      },
      {
       "l": "I missed the school bus.",
       "r": "You should have got up earlier.",
       "why": "Опоздал на автобус — надо было встать раньше: *should have got up*."
      },
      {
       "l": "I walked across the frozen lake.",
       "r": "You might have fallen through the ice!",
       "why": "Опасно: мог провалиться под лёд — *might have fallen*."
      },
      {
       "l": "I needed money, but I didn't ask you.",
       "r": "Why not? I could have lent you some.",
       "why": "Была возможность одолжить — *could have lent*."
      },
      {
       "l": "I forgot Mum's birthday.",
       "r": "You ought to have written it in your diary.",
       "why": "Надо было записать в ежедневник — *ought to have written*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I failed my history test.",
        "r": "You should have revised more.",
        "why": "Провалил тест — надо было больше повторять: *should have revised*."
       },
       {
        "l": "My phone died during the trip.",
        "r": "You ought to have charged it.",
        "why": "Телефон сел — надо было зарядить: *ought to have charged*."
       },
       {
        "l": "I rode my bike without a helmet.",
        "r": "You might have hurt your head!",
        "why": "Опасно: мог удариться головой — *might have hurt*."
       },
       {
        "l": "I didn't know about your party.",
        "r": "I would have invited you, but I didn't have your number.",
        "why": "«Пригласил бы, но помешало» — *would have invited*."
       },
       {
        "l": "Tim took my book without asking.",
        "r": "He could at least have asked you first.",
        "why": "«Мог бы хотя бы спросить» — упрёк: *could have asked*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Мама сердится",
   "hint": "Упрёк — should / shouldn't, ought to, could (at least). might have / would have — «могло быть, но не случилось».",
   "items": [
    {
     "task": "Мама отчитывает Джейка. Нажми на модальные глаголы, которые выражают *упрёк*.",
     "text": "Jake, you should have phoned me! You could at least have sent a message. I might have called the police! Next time you ought to tell me where you are.",
     "ok": [
      2,
      7,
      23
     ],
     "notes": {
      "15": "*might have called* — «чуть не позвонила в полицию»: этого не случилось. Это не упрёк."
     },
     "why": "Упрёки: should have phoned, could at least have sent, ought to tell. А might have called — «чуть не случилось».",
     "retry": {
      "task": "Энн сердится на сестру. Нажми на модальные глаголы, которые выражают *упрёк*.",
      "text": "Kate, you shouldn't have taken my headphones! You could have asked me first. I would have lent them to you. You ought to say sorry.",
      "ok": [
       2,
       8,
       21
      ],
      "notes": {
       "14": "*would have lent* — «я бы одолжила»: это не упрёк, а то, что могло быть."
      },
      "why": "Упрёки: shouldn't have taken, could have asked, ought to say. А would have lent — «одолжила бы»."
     }
    }
   ]
  }
 ]
};
