/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditionals-type-3",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals (Type 3)",
 "title": "Conditionals Type 3: If he had worn a helmet, he wouldn't have been hurt.",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы тогда…* — 3-й тип условных предложений. Это о прошлом, которое уже не изменить: на самом деле всё было *наоборот*. Так выражают *сожаление* (о своём поступке) или *упрёк* (о чужом).",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{b:if} …\n«если бы»",
     "{b:had} + V3\n{b:hadn't} + V3",
     "If he {b:had worn} a helmet,\nЕсли бы он надел шлем,"
    ],
    [
     "результат\n«бы»",
     "{p:would have} + V3",
     "he {p:wouldn't have been} hurt.\nон бы не пострадал."
    ],
    [
     "«мог бы»",
     "{p:could have} + V3",
     "we {p:could have called} for help.\nмы могли бы позвать на помощь."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might have} + V3",
     "she {p:might have seen} the car.\nона, возможно, увидела бы машину."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что было на самом деле — всё наоборот",
    "head": [
     "Факт",
     "Если бы…"
    ],
    "rows": [
     [
      "He {r:didn't wear} a helmet.\nОн не надел шлем.",
      "If he {g:had worn} one,\nЕсли бы он его надел,"
     ],
     [
      "He {g:was} hurt.\nОн пострадал.",
      "he {r:wouldn't have been} hurt.\nон бы не пострадал."
     ]
    ]
   },
   {
    "title": "Сожаление или упрёк?",
    "head": [
     "",
     "Чей поступок",
     "Пример"
    ],
    "rows": [
     [
      "Сожаление",
      "свой:\n*I, we*",
      "If *I* had locked the door, the burglar wouldn't have got in.\nЕсли бы я запер дверь, вор бы не забрался."
     ],
     [
      "Упрёк",
      "чужой:\n*you, he, Tom…*",
      "If *you* had listened to the guide, you wouldn't have got lost.\nЕсли бы ты слушал гида, ты бы не заблудился."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If she looked, she wouldn't have fallen.",
    "good": "If she had looked, she wouldn't have fallen.",
    "why": "О прошлом в части с if — *had* + V3."
   },
   {
    "bad": "If I would have known, …",
    "good": "If I had known, …",
    "why": "would в часть с if не ставим."
   },
   {
    "bad": "…, we could called for help.",
    "good": "…, we could have called for help.",
    "why": "О прошлом — *could have* + V3."
   }
  ],
  "remember": "В обеих частях — V3: {b:had} + V3, потом {p:would / could / might have} + V3.",
  "note": "V3 неправильных глаголов из урока: wear — wore — *worn*, see — saw — *seen*, take — took — *taken*, leave — left — *left*, fall — fell — *fallen*, know — knew — *known*, get — got — *got*, ride — rode — *ridden*, be — was / were — *been*, burn — burnt — *burnt*, drive — drove — *driven*, read — read — *read*.",
  "examples": [
   {
    "en": "If Tom had looked both ways, the car wouldn't have hit him.",
    "ru": "Если бы Том посмотрел по сторонам, машина бы его не сбила."
   },
   {
    "en": "If I had taken my phone, I could have called for help.",
    "ru": "Если бы я взял телефон, я мог бы позвать на помощь. (сожаление)"
   },
   {
    "en": "If you had read the warning sign, you wouldn't have gone onto the ice.",
    "ru": "Если бы ты прочитал предупреждающий знак, ты бы не вышел на лёд. (упрёк)"
   },
   {
    "en": "If the firefighters hadn't come so quickly, the house might have burnt down.",
    "ru": "Если бы пожарные не приехали так быстро, дом, возможно, сгорел бы."
   }
  ]
 },
 "exercises": [
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "say": "Прочитай, что говорит герой, и реши: это было или не было?",
   "hint": "3-й тип описывает то, чего *не было*. Утверждение в нём означает «не было», отрицание — «было».",
   "items": [
    {
     "q": "*Jack:* «If I had checked the weather forecast, I wouldn't have gone sailing. And if the coastguard hadn't seen our boat, we might have spent the night at sea.» Верно ли это?",
     "rows": [
      {
       "s": "Jack checked the weather forecast.",
       "ok": false,
       "why": "If I *had checked* — «если бы я проверил». Значит, на самом деле он *не проверил*.",
       "brief": "«Если бы проверил» — значит, не проверил."
      },
      {
       "s": "Jack went sailing.",
       "ok": true,
       "why": "I *wouldn't have gone* sailing — «я бы не пошёл под парусом». Значит, *пошёл*.",
       "brief": "«Не пошёл бы» — значит, пошёл."
      },
      {
       "s": "The coastguard saw the boat.",
       "ok": true,
       "why": "if the coastguard *hadn't seen* — «если бы береговая охрана не заметила». Значит, *заметила*.",
       "brief": "«Если бы не заметила» — значит, заметила."
      },
      {
       "s": "Jack spent the night at sea.",
       "ok": false,
       "why": "we *might have spent* the night at sea — «возможно, провели бы ночь в море». Значит, *не провели*: их нашли.",
       "brief": "«Провели бы» — значит, не провели."
      },
      {
       "s": "Jack is talking about his plans for the weekend.",
       "ok": false,
       "why": "3-й тип — о прошлом, которое уже не изменить, а не о планах.",
       "brief": "Это о прошлом, а не о планах."
      }
     ],
     "why": "В 3-м типе всё наоборот: had checked → на деле не проверил; wouldn't have gone → на деле пошёл.",
     "retry": {
      "q": "*Amy:* «If I hadn't left my phone at home, I could have called for help. And if a farmer hadn't found me, I would have stayed in the forest all night.» Верно ли это?",
      "rows": [
       {
        "s": "Amy had her phone with her.",
        "ok": false,
        "why": "If I *hadn't left* my phone at home — «если бы я не оставила телефон дома». Значит, *оставила*, телефона с собой не было.",
        "brief": "Телефон остался дома."
       },
       {
        "s": "Amy called for help.",
        "ok": false,
        "why": "I *could have called* — «я могла бы позвонить». Значит, *не позвонила*.",
        "brief": "«Могла бы позвонить» — значит, не позвонила."
       },
       {
        "s": "A farmer found Amy.",
        "ok": true,
        "why": "if a farmer *hadn't found* me — «если бы фермер меня не нашёл». Значит, *нашёл*.",
        "brief": "«Если бы не нашёл» — значит, нашёл."
       },
       {
        "s": "Amy stayed in the forest all night.",
        "ok": false,
        "why": "I *would have stayed* — «я бы осталась». Значит, *не осталась*.",
        "brief": "«Осталась бы» — значит, не осталась."
       },
       {
        "s": "Amy is talking about something that happened in the past.",
        "ok": true,
        "why": "3-й тип — о прошлом, которое уже не изменить.",
        "brief": "Да, это о прошлом."
       }
      ],
      "why": "В 3-м типе всё наоборот: hadn't left → на деле оставила; hadn't found → на деле нашёл."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "В части с if — *had* + V3. В результате — *would / could / might + have* + V3.",
   "items": [
    {
     "q": "If the driver ___ more carefully, he wouldn't have hit the lamp post.",
     "opts": [
      {
       "t": "had driven",
       "ok": true,
       "why": "3-й тип: в части с if — *had* + V3: drive — drove — *driven*."
      },
      {
       "t": "drove",
       "why": "*drove* — Past Simple, так строят 2-й тип (о настоящем). Здесь о прошлом: *had driven*."
      },
      {
       "t": "would have driven",
       "why": "would have в часть с if не ставят. Нужно *had driven*."
      }
     ],
     "retry": {
      "q": "If we ___ the map, we wouldn't have got lost.",
      "opts": [
       {
        "t": "had taken",
        "ok": true,
        "why": "3-й тип: в части с if — *had* + V3: take — took — *taken*."
       },
       {
        "t": "took",
        "why": "*took* — Past Simple, так строят 2-й тип (о настоящем). Здесь о прошлом: *had taken*."
       },
       {
        "t": "would have taken",
        "why": "would have в часть с if не ставят. Нужно *had taken*."
       }
      ]
     }
    },
    {
     "q": "If you had worn your seatbelt, you ___ your head.",
     "opts": [
      {
       "t": "wouldn't have hurt",
       "ok": true,
       "why": "Результат в прошлом: *wouldn't have* + V3 — «не ударился бы»."
      },
      {
       "t": "won't hurt",
       "why": "*won't hurt* — 1-й тип, о будущем. А это уже случилось: *wouldn't have hurt*."
      },
      {
       "t": "hadn't hurt",
       "why": "*had* + V3 — для части с if. В результате: *wouldn't have hurt*."
      }
     ],
     "retry": {
      "q": "If Lily had locked her bike, nobody ___ it.",
      "opts": [
       {
        "t": "would have stolen",
        "ok": true,
        "why": "Результат в прошлом: *would have* + V3 — «никто бы не украл» (nobody уже даёт «не»)."
       },
       {
        "t": "will steal",
        "why": "*will steal* — 1-й тип, о будущем. А это уже случилось: *would have stolen*."
       },
       {
        "t": "had stolen",
        "why": "*had* + V3 — для части с if. В результате: *would have stolen*."
       }
      ]
     }
    },
    {
     "q": "We missed the last boat. If we had left earlier, we ___ it.",
     "opts": [
      {
       "t": "could have caught",
       "ok": true,
       "why": "*could have* + V3 — «могли бы успеть»: catch — caught — *caught*."
      },
      {
       "t": "could catch",
       "why": "*could catch* — о настоящем или будущем. О прошлом: *could have caught*."
      },
      {
       "t": "could caught",
       "why": "После could о прошлом — *have* + V3: *could have caught*."
      }
     ],
     "retry": {
      "q": "I didn't hear the fire alarm. If I had heard it, I ___ the building sooner.",
      "opts": [
       {
        "t": "could have left",
        "ok": true,
        "why": "*could have* + V3 — «мог бы выйти»: leave — left — *left*."
       },
       {
        "t": "could leave",
        "why": "*could leave* — о настоящем или будущем. О прошлом: *could have left*."
       },
       {
        "t": "could left",
        "why": "После could о прошлом — *have* + V3: *could have left*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения (hadn't, wouldn't) тоже засчитаем.",
   "hint": "Часть с if — *had (not)* + V3. Результат — *would (not) have* + V3; might → *might have* + V3.",
   "items": [
    {
     "q": "If Tom ___ (look) both ways, the car wouldn't have hit him.",
     "answers": [
      "had looked",
      "'d looked"
     ],
     "why": "3-й тип: в части с if — Past Perfect: *had looked*.",
     "wrong": [
      {
       "a": [
        "looked"
       ],
       "why": "*looked* — Past Simple, так строят 2-й тип. О прошлом: *had looked*."
      },
      {
       "a": [
        "would have looked",
        "would look"
       ],
       "why": "would в часть с if не ставим: *had looked*."
      },
      {
       "a": [
        "had look",
        "had looking"
       ],
       "why": "После had — V3: *looked*."
      }
     ],
     "other": "Нужно: had + V3.",
     "retry": {
      "q": "If I ___ (switch) off the iron, the fire wouldn't have started.",
      "answers": [
       "had switched",
       "'d switched"
      ],
      "why": "3-й тип: в части с if — Past Perfect: *had switched*.",
      "wrong": [
       {
        "a": [
         "switched"
        ],
        "why": "*switched* — Past Simple, так строят 2-й тип. О прошлом: *had switched*."
       },
       {
        "a": [
         "would have switched",
         "would switch"
        ],
        "why": "would в часть с if не ставим: *had switched*."
       },
       {
        "a": [
         "had switch",
         "had switching"
        ],
        "why": "После had — V3: *switched*."
       }
      ],
      "other": "Нужно: had + V3."
     }
    },
    {
     "q": "If you had called me, I ___ (come) to help you.",
     "answers": [
      "would have come",
      "'d have come",
      "could have come"
     ],
     "why": "Результат в прошлом: *would have* + V3: come — came — *come*.",
     "wrong": [
      {
       "a": [
        "would come",
        "will come"
       ],
       "why": "*would come / will come* — не о прошлом. Нужно *would have come*."
      },
      {
       "a": [
        "had come",
        "came"
       ],
       "why": "*had come* — для части с if, *came* — Past Simple. В результате: *would have come*."
      },
      {
       "a": [
        "would have came",
        "would have comed"
       ],
       "why": "V3 от come — *come*: would have come."
      }
     ],
     "other": "Нужно: would have + V3.",
     "retry": {
      "q": "If the lifeguard had been on the beach, he ___ (save) the boy sooner.",
      "answers": [
       "would have saved",
       "'d have saved",
       "could have saved"
      ],
      "why": "Результат в прошлом: *would have* + V3: *would have saved*.",
      "wrong": [
       {
        "a": [
         "would save",
         "will save"
        ],
        "why": "*would save / will save* — не о прошлом. Нужно *would have saved*."
       },
       {
        "a": [
         "had saved",
         "saved"
        ],
        "why": "*had saved* — для части с if, *saved* — Past Simple. В результате: *would have saved*."
       },
       {
        "a": [
         "would have save",
         "would saved"
        ],
        "why": "После would have — V3: *saved*."
       }
      ],
      "other": "Нужно: would have + V3."
     }
    },
    {
     "q": "If Sam ___ (not/climb) onto the roof, he wouldn't have fallen.",
     "answers": [
      "hadn't climbed",
      "had not climbed"
     ],
     "why": "3-й тип: в части с if — *hadn't* + V3: *hadn't climbed*.",
     "wrong": [
      {
       "a": [
        "didn't climb",
        "did not climb"
       ],
       "why": "*didn't climb* — Past Simple (2-й тип). О прошлом: *hadn't climbed*."
      },
      {
       "a": [
        "wouldn't have climbed",
        "would not have climbed"
       ],
       "why": "would в часть с if не ставим: *hadn't climbed*."
      },
      {
       "a": [
        "hadn't climb",
        "had not climb"
       ],
       "why": "После hadn't — V3: *climbed*."
      }
     ],
     "other": "Нужно: hadn't + V3.",
     "retry": {
      "q": "If Mum ___ (not/leave) the window open, the burglar wouldn't have got in.",
      "answers": [
       "hadn't left",
       "had not left"
      ],
      "why": "3-й тип: в части с if — *hadn't* + V3: leave — left — *left*.",
      "wrong": [
       {
        "a": [
         "didn't leave",
         "did not leave"
        ],
        "why": "*didn't leave* — Past Simple (2-й тип). О прошлом: *hadn't left*."
       },
       {
        "a": [
         "wouldn't have left",
         "would not have left"
        ],
        "why": "would в часть с if не ставим: *hadn't left*."
       },
       {
        "a": [
         "hadn't leave",
         "had not leave",
         "hadn't leaved",
         "had not leaved"
        ],
        "why": "V3 от leave — *left*."
       }
      ],
      "other": "Нужно: hadn't + V3."
     }
    },
    {
     "q": "If the firefighters had arrived later, the whole house ___ (might/burn) down.",
     "answers": [
      "might have burnt",
      "might have burned"
     ],
     "why": "«Возможно, сгорел бы» — *might have* + V3: burn — *burnt / burned*.",
     "wrong": [
      {
       "a": [
        "might burn"
       ],
       "why": "*might burn* — о настоящем или будущем. О прошлом: *might have burnt*."
      },
      {
       "a": [
        "might burnt",
        "might burned",
        "might have burn"
       ],
       "why": "Нужны оба кусочка: *might have* + V3: might have burnt."
      },
      {
       "a": [
        "would have burnt",
        "would have burned"
       ],
       "why": "Форма верная, но в скобках *might* — «возможно»: *might have burnt*."
      }
     ],
     "other": "Нужно: might have + V3.",
     "retry": {
      "q": "If Kate hadn't seen the warning sign, she ___ (might/fall) into the hole.",
      "answers": [
       "might have fallen"
      ],
      "why": "«Возможно, упала бы» — *might have* + V3: fall — fell — *fallen*.",
      "wrong": [
       {
        "a": [
         "might fall"
        ],
        "why": "*might fall* — о настоящем или будущем. О прошлом: *might have fallen*."
       },
       {
        "a": [
         "might have fell",
         "might fell",
         "might have fall"
        ],
        "why": "V3 от fall — *fallen*: might have fallen."
       },
       {
        "a": [
         "would have fallen"
        ],
        "why": "Форма верная, но в скобках *might* — «возможно»: *might have fallen*."
       }
      ],
      "other": "Нужно: might have + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сожаление или упрёк?",
   "say": "Разложи: говорящий жалеет о своём поступке или упрекает другого?",
   "hint": "Посмотри, *чей* поступок в части с if: свой (I, we) или чужой (you, he, Tom…).",
   "items": [
    {
     "cols": [
      "Сожаление (свой поступок)",
      "Упрёк (чужой поступок)"
     ],
     "why": "Форма одна и та же, а смысл зависит от того, чей поступок: свой — сожаление, чужой — упрёк.",
     "cards": [
      {
       "t": "If I had taken my phone, I could have called for help.",
       "c": 0,
       "why": "Говорящий жалеет о *своём* поступке (I) — сожаление."
      },
      {
       "t": "If you had read the safety rules, you wouldn't have got hurt.",
       "c": 1,
       "why": "Упрёк собеседнику (*you*) — не прочитал правила."
      },
      {
       "t": "If we had checked the weather, we wouldn't have got caught in the storm.",
       "c": 0,
       "why": "Говорящие жалеют о *своём* поступке (we) — сожаление."
      },
      {
       "t": "If Max hadn't played with matches, the fire wouldn't have started.",
       "c": 1,
       "why": "Упрёк другому человеку (*Max*) — играл со спичками."
      },
      {
       "t": "If I hadn't run on the wet floor, I wouldn't have slipped.",
       "c": 0,
       "why": "Говорящий жалеет, что *сам* бежал по мокрому полу, — сожаление."
      },
      {
       "t": "If you had locked the door, the burglar wouldn't have got in.",
       "c": 1,
       "why": "Упрёк собеседнику (*you*) — не запер дверь."
      }
     ],
     "retry": {
      "cols": [
       "Сожаление (свой поступок)",
       "Упрёк (чужой поступок)"
      ],
      "why": "Форма одна и та же, а смысл зависит от того, чей поступок: свой — сожаление, чужой — упрёк.",
      "cards": [
       {
        "t": "If I had worn a helmet, I wouldn't have hurt my head.",
        "c": 0,
        "why": "Говорящий жалеет о *своём* поступке (I) — сожаление."
       },
       {
        "t": "If you hadn't left the gate open, the dog wouldn't have run away.",
        "c": 1,
        "why": "Упрёк собеседнику (*you*) — оставил калитку открытой."
       },
       {
        "t": "If we had listened to the guide, we wouldn't have got lost.",
        "c": 0,
        "why": "Говорящие жалеют о *своём* поступке (we) — сожаление."
       },
       {
        "t": "If your brother had switched off the cooker, the kitchen wouldn't have filled with smoke.",
        "c": 1,
        "why": "Упрёк другому человеку (*your brother*) — не выключил плиту."
       },
       {
        "t": "If I hadn't touched the wire, I wouldn't have got a shock.",
        "c": 0,
        "why": "Говорящий жалеет, что *сам* тронул провод, — сожаление."
       },
       {
        "t": "If Lucy had looked both ways, she wouldn't have been hit by a bike.",
        "c": 1,
        "why": "Упрёк другому человеку (*Lucy*) — не посмотрела по сторонам."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Сначала часть с *if*: had (not) + V3. Потом результат: would / could / might (not) have + V3.",
   "items": [
    {
     "ru": "Если бы он надел шлем, он бы не пострадал.",
     "words": [
      "if",
      "he",
      "had",
      "worn",
      "a",
      "helmet",
      "he",
      "wouldn't",
      "have",
      "been",
      "hurt"
     ],
     "extra": [
      "wore"
     ],
     "answer": "If he had worn a helmet, he wouldn't have been hurt.",
     "alt": [
      "He wouldn't have been hurt if he had worn a helmet."
     ],
     "why": "Условие: *had worn*; результат: *wouldn't have been hurt*.",
     "extraWhy": {
      "wore": "*wore* — Past Simple. После had нужна третья форма: wear — wore — *worn*."
     },
     "other": "Начни с If + кто + had + V3, потом: кто + would / could / might (not) have + V3.",
     "retry": {
      "ru": "Если бы мы послушали инструктора, мы бы не заблудились.",
      "words": [
       "if",
       "we",
       "had",
       "listened",
       "to",
       "the",
       "instructor",
       "we",
       "wouldn't",
       "have",
       "got",
       "lost"
      ],
      "extra": [
       "will"
      ],
      "answer": "If we had listened to the instructor, we wouldn't have got lost.",
      "alt": [
       "We wouldn't have got lost if we had listened to the instructor."
      ],
      "why": "Условие: *had listened*; результат: *wouldn't have got lost*.",
      "extraWhy": {
       "will": "*will* — для реального будущего (1-й тип). О прошлом — *would have* + V3."
      },
      "other": "Начни с If + кто + had + V3, потом: кто + would / could / might (not) have + V3."
     }
    },
    {
     "ru": "Если бы ты мне позвонил, я мог бы тебе помочь.",
     "words": [
      "if",
      "you",
      "had",
      "called",
      "me",
      "I",
      "could",
      "have",
      "helped",
      "you"
     ],
     "extra": [
      "can"
     ],
     "answer": "If you had called me, I could have helped you.",
     "alt": [
      "I could have helped you if you had called me."
     ],
     "why": "Условие: *had called*; результат: *could have helped* — «мог бы помочь».",
     "extraWhy": {
      "can": "*can* — о настоящем. «Мог бы» о прошлом — *could have* + V3."
     },
     "other": "Начни с If + кто + had + V3, потом: кто + could have + V3.",
     "retry": {
      "ru": "Если бы Анна не заметила дым, весь дом, возможно, сгорел бы.",
      "words": [
       "if",
       "Anna",
       "hadn't",
       "seen",
       "the",
       "smoke",
       "the",
       "whole",
       "house",
       "might",
       "have",
       "burnt",
       "down"
      ],
      "extra": [
       "saw"
      ],
      "answer": "If Anna hadn't seen the smoke, the whole house might have burnt down.",
      "alt": [
       "The whole house might have burnt down if Anna hadn't seen the smoke."
      ],
      "why": "Условие: *hadn't seen*; результат: *might have burnt down* — «возможно, сгорел бы».",
      "extraWhy": {
       "saw": "*saw* — Past Simple. После hadn't нужна третья форма: see — saw — *seen*."
      },
      "other": "Начни с If + кто + hadn't + V3, потом: кто + might have + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "После несчастного случая",
   "hint": "В части с if — *had* + V3. В результате — *would / could / might (not) have* + V3.",
   "items": [
    {
     "names": [
      "Grace",
      "Ollie"
     ],
     "scene": "Олли упал с велосипеда и сломал руку. Грейс пришла его навестить.",
     "lines": [
      {
       "who": 0,
       "t": "Ollie! What happened?"
      },
      {
       "who": 1,
       "t": "I fell off my bike. If I ___ so fast, I wouldn't have fallen.",
       "opts": [
        {
         "t": "hadn't ridden",
         "ok": true,
         "why": "Олли жалеет о своём поступке. В части с if — *hadn't* + V3: ride — rode — *ridden*."
        },
        {
         "t": "didn't ride",
         "why": "*didn't ride* — Past Simple (2-й тип). О прошлом — *hadn't ridden*."
        },
        {
         "t": "wouldn't have ridden",
         "why": "would have в часть с if не ставят. Нужно *hadn't ridden*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And you weren't wearing your helmet! If you had worn it, you ___ your head.",
       "opts": [
        {
         "t": "wouldn't have hit",
         "ok": true,
         "why": "Грейс упрекает Олли. Результат в прошлом: *wouldn't have hit*."
        },
        {
         "t": "won't hit",
         "why": "*won't hit* — о будущем (1-й тип). А это уже случилось: *wouldn't have hit*."
        },
        {
         "t": "hadn't hit",
         "why": "*had* + V3 — для части с if. В результате: *wouldn't have hit*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know. And I didn't have my phone. If I had had it, I ___ my mum.",
       "opts": [
        {
         "t": "could have called",
         "ok": true,
         "why": "*could have called* — «мог бы позвонить»: возможность, которую упустили."
        },
        {
         "t": "could call",
         "why": "*could call* — о настоящем или будущем. О прошлом: *could have called*."
        },
        {
         "t": "can call",
         "why": "*can call* — о настоящем. О прошлом «мог бы» — *could have called*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Well, if you ___ to your mum, none of this would have happened!",
       "opts": [
        {
         "t": "had listened",
         "ok": true,
         "why": "Упрёк: «если бы ты послушал маму» — *had listened*."
        },
        {
         "t": "listened",
         "why": "*listened* — Past Simple (2-й тип, о настоящем). О прошлом: *had listened*."
        },
        {
         "t": "would have listened",
         "why": "would have в часть с if не ставят. Нужно *had listened*."
        }
       ]
      }
     ],
     "why": "Олли жалеет о своих поступках (If I hadn't…), Грейс его упрекает (If you had…). Форма одна: had + V3 → would / could have + V3.",
     "retry": {
      "names": [
       "Nick",
       "Dad"
      ],
      "scene": "Ник с папой вернулись с рыбалки мокрыми: ветер перевернул их лодку.",
      "lines": [
       {
        "who": 1,
        "t": "What a day! If I ___ the weather forecast, we wouldn't have gone out on the lake.",
        "opts": [
         {
          "t": "had checked",
          "ok": true,
          "why": "Папа жалеет о своём поступке. В части с if — *had checked*."
         },
         {
          "t": "checked",
          "why": "*checked* — Past Simple (2-й тип). О прошлом — *had checked*."
         },
         {
          "t": "would have checked",
          "why": "would have в часть с if не ставят. Нужно *had checked*."
         }
        ]
       },
       {
        "who": 0,
        "t": "If we had stayed near the shore, the wind ___ the boat over.",
        "opts": [
         {
          "t": "wouldn't have turned",
          "ok": true,
          "why": "Результат в прошлом: *wouldn't have* + V3 — «не перевернул бы»."
         },
         {
          "t": "won't turn",
          "why": "*won't turn* — о будущем (1-й тип). А это уже случилось: *wouldn't have turned*."
         },
         {
          "t": "hadn't turned",
          "why": "*had* + V3 — для части с if. В результате: *wouldn't have turned*."
         }
        ]
       },
       {
        "who": 1,
        "t": "True. And if you ___ your life jacket, you might have drowned!",
        "opts": [
         {
          "t": "hadn't worn",
          "ok": true,
          "why": "«Если бы ты не надел жилет» — *hadn't* + V3: wear — wore — *worn*."
         },
         {
          "t": "didn't wear",
          "why": "*didn't wear* — Past Simple (2-й тип). О прошлом — *hadn't worn*."
         },
         {
          "t": "wouldn't have worn",
          "why": "would have в часть с if не ставят. Нужно *hadn't worn*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Luckily, a fisherman saw us. If he hadn't helped us, we ___ home so quickly.",
        "opts": [
         {
          "t": "couldn't have got",
          "ok": true,
          "why": "*couldn't have* + V3 — «не смогли бы добраться»."
         },
         {
          "t": "couldn't get",
          "why": "*couldn't get* — о настоящем или будущем. О прошлом: *couldn't have got*."
         },
         {
          "t": "can't get",
          "why": "*can't get* — о настоящем. О прошлом: *couldn't have got*."
         }
        ]
       }
      ],
      "why": "Папа и Ник рассуждают о прошлом, которое уже не изменить: had + V3 → would / could have + V3."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильный вариант (можно два слова).",
   "hint": "Часть с if — had + V3. Результат — would / could have + V3. Проверь третью форму неправильных глаголов.",
   "items": [
    {
     "s": "If Ben had been careful, he wouldn't cut his finger.",
     "bad": 6,
     "fix": [
      "wouldn't have",
      "would not have"
     ],
     "why": "Результат в прошлом: *wouldn't have* + V3 — wouldn't have cut.",
     "wrong": [
      {
       "a": [
        "won't",
        "hadn't",
        "didn't"
       ],
       "why": "Нужно *wouldn't have*: wouldn't have cut."
      }
     ],
     "retry": {
      "s": "If you had asked me, I will have helped you.",
      "bad": 6,
      "fix": [
       "would"
      ],
      "why": "Результат в прошлом, которого не было: *would have* + V3 — would have helped.",
      "wrong": [
       {
        "a": [
         "shall",
         "had"
        ],
        "why": "Нужно *would*: would have helped."
       }
      ]
     }
    },
    {
     "s": "If I had saw the sign, I wouldn't have gone into the water.",
     "bad": 3,
     "fix": [
      "seen"
     ],
     "why": "После had — V3: see — saw — *seen*.",
     "wrong": [
      {
       "a": [
        "see",
        "seed",
        "sawn"
       ],
       "why": "V3 от see — *seen*."
      }
     ],
     "retry": {
      "s": "If Mia had took her medicine, she would have felt better.",
      "bad": 3,
      "fix": [
       "taken"
      ],
      "why": "После had — V3: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "take",
         "taked",
         "tooked"
        ],
        "why": "V3 от take — *taken*."
       }
      ]
     }
    },
    {
     "s": "If we left earlier, we would have caught the bus.",
     "bad": 2,
     "fix": [
      "had left",
      "'d left"
     ],
     "why": "Часть с if о прошлом — *had* + V3: had left.",
     "wrong": [
      {
       "a": [
        "leave",
        "would leave",
        "would have left"
       ],
       "why": "Нужно *had left* (без would)."
      }
     ],
     "retry": {
      "s": "If the boy knew how to swim, he wouldn't have needed help.",
      "bad": 3,
      "fix": [
       "had known",
       "'d known"
      ],
      "why": "Часть с if о прошлом — *had* + V3: know — knew — *known*.",
      "wrong": [
       {
        "a": [
         "had knew",
         "would know",
         "would have known"
        ],
        "why": "Нужно *had known*: had + V3, без would."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди третью форму",
   "hint": "Ищи глаголы сразу после *had* и после *would / could / might have*. Глаголы без had/have — это Past Simple.",
   "items": [
    {
     "text": "Last winter Mark went skating on a frozen lake. The ice broke and he fell into the water. If he had read the warning sign, he wouldn't have gone onto the ice. If a man hadn't pulled him out, he might have drowned.",
     "ok": [
      21,
      28,
      36,
      42
     ],
     "notes": {
      "3": "went — Past Simple: что Марк *на самом деле* сделал. Третья форма — gone.",
      "11": "broke — Past Simple (V2). Третья форма — broken.",
      "20": "had — вспомогательный глагол. Отмечать нужно V3 после него.",
      "27": "have — вспомогательный глагол. Отмечать нужно V3 после него."
     },
     "task": "Нажми на все глаголы в третьей форме (V3), которые входят в условные предложения 3-го типа.",
     "why": "В 3-м типе V3 стоит после *had / hadn't* (условие) и после *would / could / might have* (результат). То, что было на самом деле, — в Past Simple.",
     "retry": {
      "text": "Yesterday Sophie left the cooker on and went out. The kitchen filled with smoke. If her neighbour hadn't smelt the smoke, the house could have caught fire. If Sophie had switched off the cooker, she wouldn't have had this problem.",
      "ok": [
       18,
       25,
       30,
       37
      ],
      "notes": {
       "2": "Здесь left — Past Simple: что Софи *на самом деле* сделала. Стоит без had/have.",
       "11": "filled — Past Simple: что было на самом деле. Стоит без had/have.",
       "29": "Это had — вспомогательный глагол перед V3 (had switched). Отмечать нужно switched."
      },
      "task": "Нажми на все глаголы в третьей форме (V3), которые входят в условные предложения 3-го типа.",
      "why": "V3 стоит после *hadn't / had* и после *could / wouldn't have*. Внимание: в *wouldn't have had* последнее had — это V3 от have."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Факт → если бы",
   "say": "Перепиши: что было бы, если бы всё было иначе. Сокращения (hadn't, wouldn't) тоже засчитаем.",
   "hint": "Всё наоборот: didn't take → If I had taken; got wet → wouldn't have got wet.",
   "items": [
    {
     "src": "I didn't take an umbrella, so I got wet.",
     "task": "Начни с *If I had…*",
     "answers": [
      "If I had taken an umbrella, I wouldn't have got wet.",
      "If I had taken an umbrella, I would not have got wet."
     ],
     "why": "Не взял → *If I had taken*; промок → *I wouldn't have got wet*.",
     "wrong": [
      {
       "a": [
        "If I had took an umbrella, I wouldn't have got wet.",
        "If I had took an umbrella, I would not have got wet."
       ],
       "why": "V3 от take — *taken*: had taken."
      },
      {
       "a": [
        "If I had taken an umbrella, I wouldn't get wet.",
        "If I had taken an umbrella, I would not get wet.",
        "If I had taken an umbrella, I won't get wet.",
        "If I had taken an umbrella, I will not get wet."
       ],
       "why": "Результат в прошлом — *wouldn't have got wet*."
      },
      {
       "a": [
        "If I had taken an umbrella, I would have got wet."
       ],
       "why": "Всё наоборот: на деле промок → в «если бы» *wouldn't have got wet*."
      }
     ],
     "other": "Нужно: If I had taken an umbrella, I wouldn't have got wet.",
     "retry": {
      "src": "We didn't lock the door, so the burglars got in.",
      "task": "Начни с *If we had…*",
      "answers": [
       "If we had locked the door, the burglars wouldn't have got in.",
       "If we had locked the door, the burglars would not have got in."
      ],
      "why": "Не заперли → *If we had locked*; забрались → *the burglars wouldn't have got in*.",
      "wrong": [
       {
        "a": [
         "If we had lock the door, the burglars wouldn't have got in.",
         "If we had lock the door, the burglars would not have got in."
        ],
        "why": "После had — V3: *locked*."
       },
       {
        "a": [
         "If we had locked the door, the burglars wouldn't get in.",
         "If we had locked the door, the burglars would not get in.",
         "If we had locked the door, the burglars won't get in.",
         "If we had locked the door, the burglars will not get in."
        ],
        "why": "Результат в прошлом — *wouldn't have got in*."
       },
       {
        "a": [
         "If we had locked the door, the burglars would have got in."
        ],
        "why": "Всё наоборот: на деле забрались → в «если бы» *wouldn't have got in*."
       }
      ],
      "other": "Нужно: If we had locked the door, the burglars wouldn't have got in."
     }
    },
    {
     "src": "Kate didn't look where she was going, so she fell.",
     "task": "Начни с *If Kate had…*",
     "answers": [
      "If Kate had looked where she was going, she wouldn't have fallen.",
      "If Kate had looked where she was going, she would not have fallen."
     ],
     "why": "Не смотрела → *If Kate had looked*; упала → *she wouldn't have fallen*.",
     "wrong": [
      {
       "a": [
        "If Kate had looked where she was going, she wouldn't have fell.",
        "If Kate had looked where she was going, she would not have fell.",
        "If Kate had looked where she was going, she wouldn't have fall.",
        "If Kate had looked where she was going, she would not have fall."
       ],
       "why": "V3 от fall — *fallen*."
      },
      {
       "a": [
        "If Kate had looked where she was going, she wouldn't fall.",
        "If Kate had looked where she was going, she would not fall."
       ],
       "why": "Результат в прошлом — *wouldn't have fallen*."
      },
      {
       "a": [
        "If Kate looked where she was going, she wouldn't have fallen.",
        "If Kate looked where she was going, she would not have fallen."
       ],
       "why": "О прошлом в части с if — *had looked*."
      }
     ],
     "other": "Нужно: If Kate had looked where she was going, she wouldn't have fallen.",
     "retry": {
      "src": "Dan ate the wild mushrooms, so he got ill.",
      "task": "Начни с *If Dan hadn't…*",
      "answers": [
       "If Dan hadn't eaten the wild mushrooms, he wouldn't have got ill.",
       "If Dan hadn't eaten the wild mushrooms, he would not have got ill.",
       "If Dan had not eaten the wild mushrooms, he wouldn't have got ill.",
       "If Dan had not eaten the wild mushrooms, he would not have got ill."
      ],
      "why": "Съел → *If Dan hadn't eaten*; заболел → *he wouldn't have got ill*.",
      "wrong": [
       {
        "a": [
         "If Dan hadn't ate the wild mushrooms, he wouldn't have got ill.",
         "If Dan hadn't ate the wild mushrooms, he would not have got ill.",
         "If Dan had not ate the wild mushrooms, he wouldn't have got ill.",
         "If Dan had not ate the wild mushrooms, he would not have got ill."
        ],
        "why": "V3 от eat — *eaten*."
       },
       {
        "a": [
         "If Dan hadn't eaten the wild mushrooms, he wouldn't get ill.",
         "If Dan hadn't eaten the wild mushrooms, he would not get ill.",
         "If Dan had not eaten the wild mushrooms, he wouldn't get ill.",
         "If Dan had not eaten the wild mushrooms, he would not get ill."
        ],
        "why": "Результат в прошлом — *wouldn't have got ill*."
       },
       {
        "a": [
         "If Dan hadn't eaten the wild mushrooms, he would have got ill.",
         "If Dan had not eaten the wild mushrooms, he would have got ill."
        ],
        "why": "Всё наоборот: на деле заболел → в «если бы» *wouldn't have got ill*."
       }
      ],
      "other": "Нужно: If Dan hadn't eaten the wild mushrooms, he wouldn't have got ill."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Обе части — о прошлом, которое уже не изменить. Подбери логичный конец.",
   "hint": "Условие: *had* + V3. Результат: *would / could / might (not) have* + V3. Подумай, что из чего следует.",
   "items": [
    {
     "pairs": [
      {
       "l": "If the boy had known how to swim,",
       "r": "he wouldn't have needed the lifeguard.",
       "why": "Умел бы плавать — не понадобился бы спасатель."
      },
      {
       "l": "If I had charged my phone,",
       "r": "I could have called a taxi.",
       "why": "Зарядил бы телефон — мог бы вызвать такси."
      },
      {
       "l": "If you hadn't left the gate open,",
       "r": "the dog wouldn't have run away.",
       "why": "Не оставил бы калитку открытой — собака не убежала бы."
      },
      {
       "l": "If they had checked the smoke alarm,",
       "r": "they would have woken up sooner.",
       "why": "Проверили бы пожарную сигнализацию — проснулись бы раньше."
      },
      {
       "l": "If she hadn't slipped on the ice,",
       "r": "she wouldn't have broken her arm.",
       "why": "Не поскользнулась бы на льду — не сломала бы руку."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If we had taken a torch,",
        "r": "we could have found the path.",
        "why": "Взяли бы фонарик — могли бы найти тропинку."
       },
       {
        "l": "If Ben hadn't touched the wire,",
        "r": "he wouldn't have got a shock.",
        "why": "Не тронул бы провод — его бы не ударило током."
       },
       {
        "l": "If you had worn sun cream,",
        "r": "you wouldn't have got sunburnt.",
        "why": "Намазался бы кремом — не обгорел бы."
       },
       {
        "l": "If the driver had stopped at the red light,",
        "r": "the accident wouldn't have happened.",
        "why": "Остановился бы на красный — аварии бы не было."
       },
       {
        "l": "If I hadn't heard the alarm,",
        "r": "I might have stayed in the building.",
        "why": "Не услышал бы сигнал — возможно, остался бы в здании."
       }
      ]
     }
    }
   ]
  }
 ]
};
