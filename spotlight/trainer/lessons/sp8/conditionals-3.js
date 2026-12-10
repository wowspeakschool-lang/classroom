/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-conditionals-3",
 "grade": 8,
 "group": "10+",
 "module": "Module 8 · Pastimes",
 "topic": "Conditionals (Type 3)",
 "title": "Conditionals Type 3: If I had known…, I would have…",
 "video": "10+/10+/Health+Conditionals 2,3/Health+Conditionals 2, 3 27.11.mp4",
 "memo": {
  "rule": "*Если бы тогда…* — 3-й тип. Это о прошлом, которое уже не изменить: на самом деле всё было *наоборот*. Так выражают сожаление или упрёк.",
  "table": {
   "head": [
    "Часть",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*if* — условие\n«если бы»",
     "{b:had} + V3\n{b:hadn't} + V3",
     "If I {b:had trained} harder,\nЕсли бы я тренировался усерднее,"
    ],
    [
     "результат\n«…бы»",
     "{p:would have} + V3",
     "I {p:would have won} the race.\nя бы выиграл забег."
    ],
    [
     "«мог бы»",
     "{p:could have} + V3",
     "we {p:could have gone} skiing.\nмы могли бы покататься на лыжах."
    ],
    [
     "«возможно,\n…бы»",
     "{p:might have} + V3",
     "he {p:might not have fallen}.\nон, возможно, не упал бы."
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
      "Jake {r:didn't wear} a helmet.\nДжейк не надел шлем.",
      "If he {g:had worn} it,\nЕсли бы он его надел,"
     ],
     [
      "He {g:hurt} his head.\nОн ударился головой.",
      "he {r:wouldn't have hurt} his head.\nон бы не ударился головой."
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
      "If *I* had brought my racket, I could have played.\nЕсли бы я взял ракетку, я мог бы сыграть."
     ],
     [
      "Упрёк",
      "чужой:\n*you, he, Tom…*",
      "If *you* had passed me the ball, we would have scored.\nЕсли бы ты отдал мне пас, мы бы забили."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "If we checked the forecast, we wouldn't have gone sailing.",
    "good": "If we had checked the forecast, we wouldn't have gone sailing.",
    "why": "*checked* — так строят 2-й тип. О прошлом — *had* + V3."
   },
   {
    "bad": "If you would have come, you would have seen the match.",
    "good": "If you had come, you would have seen the match.",
    "why": "В части с if *would* не бывает."
   },
   {
    "bad": "If I had practised more, I could win.",
    "good": "If I had practised more, I could have won.",
    "why": "О прошлом — *could have* + V3."
   }
  ],
  "remember": "В обеих частях — V3: {b:had} + V3, потом {p:would / could / might have} + V3. Если часть с *if* стоит первой — после неё запятая.",
  "note": "V3 неправильных глаголов из урока: take — took — *taken*, go — went — *gone*, come — came — *come*, bring — brought — *brought*, win — won — *won*, fall — fell — *fallen*, forget — forgot — *forgotten*, know — knew — *known*, see — saw — *seen*, have — had — *had* (If I *had had* a ticket…).",
  "examples": [
   {
    "en": "If I had trained harder, I would have won the race.",
    "ru": "Если бы я тренировался усерднее, я бы выиграл забег. (сожаление)"
   },
   {
    "en": "If you had told me about the match, I would have come.",
    "ru": "Если бы ты сказал мне про матч, я бы пришёл. (упрёк)"
   },
   {
    "en": "If we had brought a tent, we could have stayed in the mountains.",
    "ru": "Если бы мы взяли палатку, мы могли бы остаться в горах."
   },
   {
    "en": "If Jake had worn a helmet, he might not have hurt his head.",
    "ru": "Если бы Джейк надел шлем, он, возможно, не ударился бы головой."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "В части с if — *had* + V3. В результате — *would / could / might + have* + V3.",
   "items": [
    {
     "q": "If Jake ___ his helmet, he wouldn't have hurt his head when he fell off his skateboard.",
     "opts": [
      {
       "t": "had worn",
       "ok": true,
       "why": "В части с if в 3-м типе — *had* + V3 (had worn)."
      },
      {
       "t": "wore",
       "why": "*wore* — Past Simple, так строят 2-й тип (о настоящем). Здесь речь о прошлом — *had worn*."
      },
      {
       "t": "would have worn",
       "why": "*would have* в часть с if не ставят. Нужно *had worn*."
      }
     ],
     "retry": {
      "q": "If Mia ___ to the instructor, she wouldn't have fallen out of the kayak.",
      "opts": [
       {
        "t": "had listened",
        "ok": true,
        "why": "В части с if в 3-м типе — *had* + V3 (had listened)."
       },
       {
        "t": "listened",
        "why": "*listened* — Past Simple, так строят 2-й тип (о настоящем). Здесь речь о прошлом — *had listened*."
       },
       {
        "t": "would have listened",
        "why": "*would have* в часть с if не ставят. Нужно *had listened*."
       }
      ]
     }
    },
    {
     "q": "If we had booked the tickets earlier, we ___ the concert.",
     "opts": [
      {
       "t": "wouldn't have missed",
       "ok": true,
       "why": "Результат в прошлом: *wouldn't have missed* — «не пропустили бы»."
      },
      {
       "t": "won't miss",
       "why": "*won't miss* — 1-й тип, о реальном будущем. А это уже было в прошлом: *wouldn't have missed*."
      },
      {
       "t": "hadn't missed",
       "why": "*had* + V3 — для части с if. В результате — *would (not) have* + V3: *wouldn't have missed*."
      }
     ],
     "retry": {
      "q": "If Sam had brought his racket, he ___ in the tennis match.",
      "opts": [
       {
        "t": "would have played",
        "ok": true,
        "why": "Результат в прошлом: *would have played* — «сыграл бы»."
       },
       {
        "t": "will play",
        "why": "*will play* — 1-й тип, о реальном будущем. А это уже было в прошлом: *would have played*."
       },
       {
        "t": "had played",
        "why": "*had* + V3 — для части с if. В результате — *would (not) have* + V3: *would have played*."
       }
      ]
     }
    },
    {
     "q": "We didn't have a map. If we had taken one, we ___ our way back from the hike.",
     "opts": [
      {
       "t": "could have found",
       "ok": true,
       "why": "*could have* + V3 — «могли бы найти»: о прошлом, которое уже не изменить."
      },
      {
       "t": "could find",
       "why": "*could find* — о настоящем или будущем. О прошлом нужно *could have found*."
      },
      {
       "t": "could found",
       "why": "После could о прошлом ставим *have* + V3: *could have found*."
      }
     ],
     "retry": {
      "q": "Lucy forgot her camera. If she had taken it, she ___ amazing photos of the dolphins.",
      "opts": [
       {
        "t": "could have taken",
        "ok": true,
        "why": "*could have* + V3 — «могла бы сделать»: о прошлом, которое уже не изменить."
       },
       {
        "t": "could take",
        "why": "*could take* — о настоящем или будущем. О прошлом нужно *could have taken*."
       },
       {
        "t": "could took",
        "why": "После could о прошлом ставим *have* + V3: *could have taken*."
       }
      ]
     }
    },
    {
     "q": "Our dragon boat team came second. If the wind hadn't been so strong, we ___ the race.",
     "opts": [
      {
       "t": "might have won",
       "ok": true,
       "why": "*might have* + V3 — «возможно, выиграли бы»: о прошлом, которое уже не изменить."
      },
      {
       "t": "might win",
       "why": "*might win* — о настоящем или будущем. О прошлом нужно *might have won*."
      },
      {
       "t": "might won",
       "why": "После might о прошлом ставим *have* + V3: *might have won*."
      }
     ],
     "retry": {
      "q": "Ben lost in the semi-final. If he had practised more, he ___ to the final of the chess competition.",
      "opts": [
       {
        "t": "might have got",
        "ok": true,
        "why": "*might have* + V3 — «возможно, вышел бы»: о прошлом, которое уже не изменить."
       },
       {
        "t": "might get",
        "why": "*might get* — о настоящем или будущем. О прошлом нужно *might have got*."
       },
       {
        "t": "might got",
        "why": "После might о прошлом ставим *have* + V3: *might have got*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Обе части — о прошлом, которое уже не изменить. Подбери логичный конец.",
   "hint": "Условие: *had* + V3. Результат: *would / could (not) have* + V3. Подумай, что из чего следует.",
   "items": [
    {
     "pairs": [
      {
       "l": "If I had known about the skateboarding competition,",
       "r": "I would have taken part in it.",
       "why": "Знал бы о соревнованиях — поучаствовал бы."
      },
      {
       "l": "If Kate hadn't broken her leg,",
       "r": "she would have gone skiing with us.",
       "why": "Не сломала бы ногу — поехала бы с нами кататься на лыжах."
      },
      {
       "l": "If we had checked the weather forecast,",
       "r": "we wouldn't have gone sailing in the storm.",
       "why": "Проверили бы прогноз — не вышли бы под парусом в шторм."
      },
      {
       "l": "If Tom had read the rules of the game,",
       "r": "he wouldn't have made so many mistakes.",
       "why": "Прочитал бы правила игры — не наделал бы столько ошибок."
      },
      {
       "l": "If you had joined the drama club,",
       "r": "you could have played the main part.",
       "why": "Записался бы в театральный кружок — мог бы сыграть главную роль."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "If Lily hadn't lost her goggles,",
        "r": "she could have swum underwater.",
        "why": "Не потеряла бы очки для плавания — могла бы плавать под водой."
       },
       {
        "l": "If the coach had been there,",
        "r": "he would have helped us.",
        "why": "Был бы там тренер — он бы нам помог."
       },
       {
        "l": "If I had saved my pocket money,",
        "r": "I could have bought a new skateboard.",
        "why": "Копил бы карманные деньги — мог бы купить новый скейт."
       },
       {
        "l": "If they had left home earlier,",
        "r": "they wouldn't have missed the start of the match.",
        "why": "Вышли бы из дома раньше — не пропустили бы начало матча."
       },
       {
        "l": "If we had brought a tent,",
        "r": "we could have stayed the night in the mountains.",
        "why": "Взяли бы палатку — могли бы переночевать в горах."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было на самом деле?",
   "say": "Прочитай, что говорит герой, и реши: так было или нет?",
   "hint": "3-й тип описывает то, чего *не было*. Утверждение в нём означает «не было», отрицание — «было».",
   "items": [
    {
     "q": "*Leo:* «If I had trained harder, I would have got into the school football team. And if I hadn't been ill on the day of the match, I could have played.» Верно ли это?",
     "rows": [
      {
       "s": "Leo trained as hard as he could.",
       "ok": false,
       "why": "If I *had trained harder* — «если бы я тренировался усерднее». Значит, на самом деле он тренировался *недостаточно*.",
       "brief": "«Если бы тренировался усерднее» — значит, тренировался недостаточно."
      },
      {
       "s": "Leo didn't get into the school football team.",
       "ok": true,
       "why": "I *would have got* into the team — «я бы попал в команду». Значит, на самом деле *не попал*.",
       "brief": "«Попал бы» — значит, не попал."
      },
      {
       "s": "Leo was ill on the day of the match.",
       "ok": true,
       "why": "if I *hadn't been* ill — «если бы я не заболел». Значит, он *болел*.",
       "brief": "«Если бы не болел» — значит, болел."
      },
      {
       "s": "Leo played in the match.",
       "ok": false,
       "why": "I *could have played* — «я мог бы сыграть». Значит, на самом деле *не сыграл*.",
       "brief": "«Мог бы сыграть» — значит, не сыграл."
      },
      {
       "s": "Leo is talking about next season.",
       "ok": false,
       "why": "3-й тип — о прошлом, которое уже не изменить. Лео жалеет о том, что уже случилось.",
       "brief": "Это сожаление о прошлом."
      }
     ],
     "why": "В 3-м типе всё наоборот: *had trained harder* → на деле тренировался недостаточно; *would have got* → на деле не попал.",
     "retry": {
      "q": "*Amy:* «If I hadn't forgotten my wetsuit, I would have gone surfing with my friends. And if the water had been warmer, I might have swum without it.» Верно ли это?",
      "rows": [
       {
        "s": "Amy remembered her wetsuit.",
        "ok": false,
        "why": "If I *hadn't forgotten* — «если бы я не забыла». Значит, на самом деле она гидрокостюм *забыла*.",
        "brief": "«Если бы не забыла» — значит, забыла."
       },
       {
        "s": "Amy didn't go surfing with her friends.",
        "ok": true,
        "why": "I *would have gone* surfing — «я бы пошла на серфинг». Значит, на самом деле *не пошла*.",
        "brief": "«Пошла бы» — значит, не пошла."
       },
       {
        "s": "The water was cold.",
        "ok": true,
        "why": "if the water *had been warmer* — «если бы вода была теплее». Значит, вода была *холодная*.",
        "brief": "«Если бы была теплее» — значит, была холодная."
       },
       {
        "s": "Amy swam without her wetsuit.",
        "ok": false,
        "why": "I *might have swum* — «я, возможно, поплавала бы». Значит, на самом деле *не плавала*.",
        "brief": "«Возможно, поплавала бы» — значит, не плавала."
       },
       {
        "s": "Amy is talking about her plans for next weekend.",
        "ok": false,
        "why": "3-й тип — о прошлом, которое уже не изменить, а не о планах.",
        "brief": "Это сожаление о прошлом, а не планы."
       }
      ],
      "why": "В 3-м типе всё наоборот: *hadn't forgotten* → на деле забыла; *would have gone* → на деле не пошла."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме. Сокращения (hadn't, wouldn't) тоже засчитаем.",
   "hint": "Часть с if — *had (not)* + V3. Результат — *would (not) have* + V3; can → *could have* + V3. Помни о неправильных глаголах.",
   "items": [
    {
     "q": "If Dan ___ (take) the map, he wouldn't have got lost in the forest.",
     "answers": [
      "had taken"
     ],
     "why": "Часть с if в 3-м типе — *had* + V3: had taken.",
     "wrong": [
      {
       "a": [
        "took"
       ],
       "why": "*took* — Past Simple, так строят 2-й тип. О прошлом в части с if — *had taken*."
      },
      {
       "a": [
        "would have taken",
        "would take"
       ],
       "why": "*would* не ставят в часть с if. Нужно *had taken*."
      },
      {
       "a": [
        "had took",
        "had take",
        "had taked"
       ],
       "why": "После *had* — третья форма: take — took — *taken*."
      }
     ],
     "other": "Нужно had + V3.",
     "retry": {
      "q": "If Emma ___ (bring) her racket, she would have played tennis with us.",
      "answers": [
       "had brought"
      ],
      "why": "Часть с if в 3-м типе — *had* + V3: had brought.",
      "wrong": [
       {
        "a": [
         "brought"
        ],
        "why": "*brought* без had — Past Simple, так строят 2-й тип. О прошлом в части с if — *had brought*."
       },
       {
        "a": [
         "would have brought",
         "would bring"
        ],
        "why": "*would* не ставят в часть с if. Нужно *had brought*."
       },
       {
        "a": [
         "had bring",
         "had brang",
         "had bringed",
         "had brung"
        ],
        "why": "После *had* — третья форма: bring — brought — *brought*."
       }
      ],
      "other": "Нужно had + V3."
     }
    },
    {
     "q": "If you had worn gloves, your hands ___ (not/get) so cold on the slopes.",
     "answers": [
      "wouldn't have got",
      "would not have got"
     ],
     "why": "Результат в прошлом: *wouldn't have* + V3. get — got — *got*.",
     "wrong": [
      {
       "a": [
        "didn't get",
        "hadn't got",
        "had not got"
       ],
       "why": "*didn't get* — Past Simple, *hadn't got* — форма для части с if. В результате — *wouldn't have got*."
      },
      {
       "a": [
        "wouldn't get",
        "would not get"
       ],
       "why": "*wouldn't get* — 2-й тип, о настоящем. О прошлом — *wouldn't have got*."
      },
      {
       "a": [
        "wouldn't have get",
        "would not have get",
        "wouldn't have getted"
       ],
       "why": "После have — третья форма: get — got — *got*."
      }
     ],
     "other": "Схема результата: wouldn't have + V3.",
     "retry": {
      "q": "If they had listened to the instructor, they ___ (not/fall) off their horses.",
      "answers": [
       "wouldn't have fallen",
       "would not have fallen"
      ],
      "why": "Результат в прошлом: *wouldn't have* + V3. fall — fell — *fallen*.",
      "wrong": [
       {
        "a": [
         "didn't fall",
         "hadn't fallen",
         "had not fallen"
        ],
        "why": "*didn't fall* — Past Simple, *hadn't fallen* — форма для части с if. В результате — *wouldn't have fallen*."
       },
       {
        "a": [
         "wouldn't fall",
         "would not fall"
        ],
        "why": "*wouldn't fall* — 2-й тип, о настоящем. О прошлом — *wouldn't have fallen*."
       },
       {
        "a": [
         "wouldn't have fell",
         "would not have fell",
         "wouldn't have falled",
         "wouldn't have fall"
        ],
        "why": "После have — третья форма: fall — fell — *fallen*."
       }
      ],
      "other": "Схема результата: wouldn't have + V3."
     }
    },
    {
     "q": "If Jenny ___ (not/miss) the bus, she would have seen the start of the match.",
     "answers": [
      "hadn't missed",
      "had not missed"
     ],
     "why": "Часть с if в 3-м типе — *hadn't* + V3: hadn't missed.",
     "wrong": [
      {
       "a": [
        "didn't miss",
        "did not miss"
       ],
       "why": "*didn't miss* — Past Simple (2-й тип). О прошлом в части с if — *hadn't missed*."
      },
      {
       "a": [
        "wouldn't have missed",
        "wouldn't miss",
        "would not have missed"
       ],
       "why": "*would* не ставят в часть с if. Нужно *hadn't missed*."
      },
      {
       "a": [
        "hadn't miss",
        "had not miss"
       ],
       "why": "После hadn't — третья форма: *missed*."
      }
     ],
     "other": "Нужно hadn't + V3.",
     "retry": {
      "q": "If I ___ (not/forget) my swimming costume, I would have gone to the pool with you.",
      "answers": [
       "hadn't forgotten",
       "had not forgotten"
      ],
      "why": "Часть с if в 3-м типе — *hadn't* + V3. forget — forgot — *forgotten*.",
      "wrong": [
       {
        "a": [
         "didn't forget",
         "did not forget"
        ],
        "why": "*didn't forget* — Past Simple (2-й тип). О прошлом в части с if — *hadn't forgotten*."
       },
       {
        "a": [
         "wouldn't have forgotten",
         "wouldn't forget",
         "would not have forgotten"
        ],
        "why": "*would* не ставят в часть с if. Нужно *hadn't forgotten*."
       },
       {
        "a": [
         "hadn't forgot",
         "had not forgot",
         "hadn't forget"
        ],
        "why": "Третья форма: forget — forgot — *forgotten*."
       }
      ],
      "other": "Нужно hadn't + V3."
     }
    },
    {
     "q": "Our team lost the volleyball match. If we had played better, we ___ (can/win).",
     "answers": [
      "could have won"
     ],
     "why": "*could have* + V3 — «могли бы выиграть»: возможность в прошлом, которую упустили.",
     "wrong": [
      {
       "a": [
        "could win",
        "can win"
       ],
       "why": "*could win* — о настоящем или будущем. О прошлом — *could have won*."
      },
      {
       "a": [
        "could won",
        "can have won",
        "could have win",
        "could have winned"
       ],
       "why": "О прошлом после can → *could have* + V3: win — won — *won*."
      },
      {
       "a": [
        "would have won"
       ],
       "why": "Форма верная, но в скобках *can* — значит, «могли бы»: *could have won*."
      }
     ],
     "other": "can в 3-м типе превращается в could have + V3.",
     "retry": {
      "q": "We arrived late at the ice rink. If we had come earlier, we ___ (can/skate) for two hours.",
      "answers": [
       "could have skated"
      ],
      "why": "*could have* + V3 — «могли бы покататься»: возможность в прошлом, которую упустили.",
      "wrong": [
       {
        "a": [
         "could skate",
         "can skate"
        ],
        "why": "*could skate* — о настоящем или будущем. О прошлом — *could have skated*."
       },
       {
        "a": [
         "could skated",
         "can have skated",
         "could have skate"
        ],
        "why": "О прошлом после can → *could have* + V3: *skated*."
       },
       {
        "a": [
         "would have skated"
        ],
        "why": "Форма верная, но в скобках *can* — значит, «могли бы»: *could have skated*."
       }
      ],
      "other": "can в 3-м типе превращается в could have + V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди третью форму",
   "hint": "Ищи глаголы сразу после *had* и после *would / could / might have*. Глаголы без had/have — это то, что было на самом деле (Past Simple).",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3), которые входят в условные предложения 3-го типа.",
     "text": "Last Sunday Ollie went rock climbing without gloves. His hands hurt all evening. If he had taken his gloves, he would have climbed higher. If his friend had come, she might have lent him a pair.",
     "ok": [
      16,
      22,
      28,
      32
     ],
     "notes": {
      "3": "went — Past Simple: что Олли *на самом деле* сделал. Третья форма — gone.",
      "10": "Здесь hurt — Past Simple: руки *на самом деле* болели. Стоит без had/have.",
      "15": "had — вспомогательный глагол. Отмечать нужно V3 после него.",
      "21": "have — вспомогательный глагол. Отмечать нужно V3 после него.",
      "16": "taken — V3 после had (take — took — taken).",
      "22": "climbed — V3 после would have.",
      "28": "come — V3 после had (come — came — come).",
      "32": "lent — V3 после might have (lend — lent — lent)."
     },
     "why": "В 3-м типе V3 стоит после *had* (условие) и после *would / could / might have* (результат). То, что было на самом деле, — в Past Simple.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3), которые входят в условные предложения 3-го типа.",
      "text": "On Saturday Nina forgot her goggles and swam in the pool. Her eyes became red. If she had remembered her goggles, her eyes wouldn't have hurt. If she had asked the coach, he could have given her a spare pair.",
      "ok": [
       18,
       25,
       29,
       35
      ],
      "notes": {
       "3": "forgot — Past Simple: Нина *на самом деле* забыла очки. Третья форма — forgotten.",
       "7": "swam — Past Simple (V2). Третья форма — swum.",
       "13": "became — Past Simple: что было на самом деле. Третья форма — become.",
       "17": "had — вспомогательный глагол. Отмечать нужно V3 после него.",
       "24": "have — вспомогательный глагол. Отмечать нужно V3 после него.",
       "18": "remembered — V3 после had.",
       "25": "hurt — V3 после wouldn't have (hurt — hurt — hurt).",
       "29": "asked — V3 после had.",
       "35": "given — V3 после could have (give — gave — given)."
      },
      "why": "В 3-м типе V3 стоит после *had* (условие) и после *would / could / might have* (результат). То, что было на самом деле, — в Past Simple."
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
     "ru": "Если бы мы проверили прогноз погоды, мы бы не пошли в поход.",
     "words": [
      "if",
      "we",
      "had",
      "checked",
      "the",
      "weather",
      "forecast",
      "we",
      "wouldn't",
      "have",
      "gone",
      "hiking"
     ],
     "extra": [
      "went"
     ],
     "answer": "If we had checked the weather forecast, we wouldn't have gone hiking.",
     "alt": [
      "We wouldn't have gone hiking if we had checked the weather forecast."
     ],
     "why": "Условие: *had checked*; результат: *wouldn't have gone*. Это сожаление о своём поступке.",
     "extraWhy": {
      "went": "*went* — Past Simple. После have нужна третья форма: go — went — *gone*."
     },
     "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3.",
     "retry": {
      "ru": "Если бы Том взял фонарик, он бы не заблудился в пещере.",
      "words": [
       "if",
       "Tom",
       "had",
       "taken",
       "a",
       "torch",
       "he",
       "wouldn't",
       "have",
       "got",
       "lost",
       "in",
       "the",
       "cave"
      ],
      "extra": [
       "took"
      ],
      "answer": "If Tom had taken a torch, he wouldn't have got lost in the cave.",
      "why": "Условие: *had taken*; результат: *wouldn't have got lost*.",
      "extraWhy": {
       "took": "*took* — Past Simple. После had нужна третья форма: take — took — *taken*."
      },
      "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3."
     }
    },
    {
     "ru": "Если бы ты пришёл на тренировку, ты мог бы сыграть в финале.",
     "words": [
      "if",
      "you",
      "had",
      "come",
      "to",
      "training",
      "you",
      "could",
      "have",
      "played",
      "in",
      "the",
      "final"
     ],
     "extra": [
      "came"
     ],
     "answer": "If you had come to training, you could have played in the final.",
     "alt": [
      "You could have played in the final if you had come to training."
     ],
     "why": "Условие: *had come*; результат: *could have played*. Это упрёк: ты не пришёл.",
     "extraWhy": {
      "came": "*came* — Past Simple. После had нужна третья форма: come — came — *come*."
     },
     "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3.",
     "retry": {
      "ru": "Если бы Анна записалась в клуб раньше, она, возможно, поехала бы на соревнования.",
      "words": [
       "if",
       "Anna",
       "had",
       "joined",
       "the",
       "club",
       "earlier",
       "she",
       "might",
       "have",
       "gone",
       "to",
       "the",
       "competition"
      ],
      "extra": [
       "will"
      ],
      "answer": "If Anna had joined the club earlier, she might have gone to the competition.",
      "why": "Условие: *had joined*; результат: *might have gone* — «возможно, поехала бы».",
      "extraWhy": {
       "will": "*will* — для реального будущего (1-й тип). О прошлом — *might have* + V3."
      },
      "other": "Начни с *If* + кто + had + V3, потом вторая часть: кто + would / could / might (not) have + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сожаление и упрёк",
   "hint": "В части с if — *had* + V3. В результате — *would / could / might (not) have* + V3.",
   "items": [
    {
     "names": [
      "Ryan",
      "Chloe"
     ],
     "scene": "Райан и Хлоя вернулись с гонки на лодках-драконах. Их команда проиграла.",
     "lines": [
      {
       "who": 1,
       "t": "We came fourth. I can't believe it!"
      },
      {
       "who": 0,
       "t": "It's my fault. If I ___ on time, we would have started earlier.",
       "opts": [
        {
         "t": "had arrived",
         "ok": true,
         "why": "Райан жалеет о своём поступке. В части с if — *had arrived*."
        },
        {
         "t": "arrived",
         "why": "*arrived* — Past Simple (2-й тип, о настоящем). О прошлом — *had arrived*."
        },
        {
         "t": "would have arrived",
         "why": "*would have* в часть с if не ставят. Нужно *had arrived*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And you forgot the water! If you had brought it, we ___ so thirsty.",
       "opts": [
        {
         "t": "wouldn't have been",
         "ok": true,
         "why": "Хлоя упрекает Райана. Результат в прошлом: *wouldn't have been*."
        },
        {
         "t": "won't be",
         "why": "*won't be* — о будущем (1-й тип). А жажда уже была: *wouldn't have been*."
        },
        {
         "t": "weren't",
         "why": "*weren't* — Past Simple. В результате нужно *wouldn't have* + V3: wouldn't have been."
        }
       ]
      },
      {
       "who": 0,
       "t": "I know. But Jake didn't listen to the coach. If he had listened, we ___ faster.",
       "opts": [
        {
         "t": "could have rowed",
         "ok": true,
         "why": "*could have rowed* — «могли бы грести быстрее»: возможность, которую упустили."
        },
        {
         "t": "could row",
         "why": "*could row* — о настоящем или будущем. Гонка уже прошла: *could have rowed*."
        },
        {
         "t": "could have row",
         "why": "После have — третья форма: *rowed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Well, if we ___ more, we might have won!",
       "opts": [
        {
         "t": "had practised",
         "ok": true,
         "why": "Хлоя жалеет о том, что вся команда тренировалась мало. В части с if — *had practised*."
        },
        {
         "t": "practised",
         "why": "*practised* — Past Simple (2-й тип, о настоящем). О прошлом — *had practised*."
        },
        {
         "t": "would have practised",
         "why": "*would have* в часть с if не ставят. Нужно *had practised*."
        }
       ]
      }
     ],
     "why": "Свой поступок (If I / we had…) — сожаление, чужой (If you / he had…) — упрёк. Форма одна: had + V3 → would / could / might have + V3.",
     "retry": {
      "names": [
       "Sophie",
       "Daniel"
      ],
      "scene": "Софи и Даниэль ходили в поход, но вернулись раньше времени.",
      "lines": [
       {
        "who": 0,
        "t": "That was the worst camping trip ever!"
       },
       {
        "who": 1,
        "t": "Sorry. If I ___ the tent properly, it wouldn't have fallen down.",
        "opts": [
         {
          "t": "had put up",
          "ok": true,
          "why": "Даниэль жалеет о своём поступке. В части с if — *had put up*."
         },
         {
          "t": "put up",
          "why": "*put up* — Past Simple (2-й тип, о настоящем). О прошлом — *had put up*."
         },
         {
          "t": "would have put up",
          "why": "*would have* в часть с if не ставят. Нужно *had put up*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And if you had checked the weather, we ___ in the rain all day.",
        "opts": [
         {
          "t": "wouldn't have walked",
          "ok": true,
          "why": "Софи упрекает Даниэля. Результат в прошлом: *wouldn't have walked*."
         },
         {
          "t": "won't walk",
          "why": "*won't walk* — о будущем (1-й тип). Поход уже прошёл: *wouldn't have walked*."
         },
         {
          "t": "didn't walk",
          "why": "*didn't walk* — Past Simple. В результате нужно *wouldn't have* + V3."
         }
        ]
       },
       {
        "who": 1,
        "t": "You're right. But you forgot the matches! If you had packed them, we ___ a fire.",
        "opts": [
         {
          "t": "could have made",
          "ok": true,
          "why": "*could have made* — «могли бы развести»: возможность, которую упустили."
         },
         {
          "t": "could make",
          "why": "*could make* — о настоящем или будущем. Поход уже прошёл: *could have made*."
         },
         {
          "t": "could have make",
          "why": "После have — третья форма: make — made — *made*."
         }
        ]
       },
       {
        "who": 0,
        "t": "OK, OK. If we ___ the trip better, we might have had a great time.",
        "opts": [
         {
          "t": "had planned",
          "ok": true,
          "why": "Софи жалеет, что они плохо всё спланировали. В части с if — *had planned*."
         },
         {
          "t": "planned",
          "why": "*planned* — Past Simple (2-й тип, о настоящем). О прошлом — *had planned*."
         },
         {
          "t": "would have planned",
          "why": "*would have* в часть с if не ставят. Нужно *had planned*."
         }
        ]
       }
      ],
      "why": "Свой поступок (If I / we had…) — сожаление, чужой (If you had…) — упрёк. Форма одна: had + V3 → would / could / might have + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сожаление или упрёк?",
   "say": "Разложи предложения: говорящий жалеет о своём поступке или упрекает другого?",
   "hint": "Посмотри, *чей* поступок в части с if: свой (I, we) или чужой (you, he, Tom…).",
   "items": [
    {
     "cols": [
      "Сожаление (о своём поступке)",
      "Упрёк (другому)"
     ],
     "why": "Форма одна и та же, а смысл зависит от того, чей это поступок: свой — сожаление, чужой — упрёк.",
     "cards": [
      {
       "t": "If I had gone to bed earlier, I wouldn't have missed the bus to the match.",
       "c": 0,
       "why": "Говорящий жалеет о *своём* поступке (I) — сожаление."
      },
      {
       "t": "If you had passed the ball to me, we would have scored.",
       "c": 1,
       "why": "Упрёк собеседнику (*you*): не отдал пас."
      },
      {
       "t": "If I hadn't forgotten my racket, I could have played.",
       "c": 0,
       "why": "Говорящий жалеет, что *сам* забыл ракетку, — сожаление."
      },
      {
       "t": "If you had told me about the party, I would have come.",
       "c": 1,
       "why": "Упрёк собеседнику (*you*): не сказал про вечеринку."
      },
      {
       "t": "If we had practised more, we might have won the cup.",
       "c": 0,
       "why": "Говорящие жалеют о *своём* поступке (we) — сожаление."
      },
      {
       "t": "If your brother hadn't broken my camera, I could have taken photos.",
       "c": 1,
       "why": "Упрёк другому человеку (*your brother*)."
      }
     ],
     "retry": {
      "cols": [
       "Сожаление (о своём поступке)",
       "Упрёк (другому)"
      ],
      "why": "Форма одна и та же, а смысл зависит от того, чей это поступок: свой — сожаление, чужой — упрёк.",
      "cards": [
       {
        "t": "If I had saved my money, I could have bought the new game.",
        "c": 0,
        "why": "Говорящий жалеет о *своём* поступке (I) — сожаление."
       },
       {
        "t": "If you hadn't laughed at me, I wouldn't have stopped dancing.",
        "c": 1,
        "why": "Упрёк собеседнику (*you*): смеялся надо мной."
       },
       {
        "t": "If I hadn't eaten so much, I could have run faster.",
        "c": 0,
        "why": "Говорящий жалеет, что *сам* много съел, — сожаление."
       },
       {
        "t": "If you had shown me the way, I wouldn't have got lost.",
        "c": 1,
        "why": "Упрёк собеседнику (*you*): не показал дорогу."
       },
       {
        "t": "If we had left earlier, we would have seen the start of the show.",
        "c": 0,
        "why": "Говорящие жалеют о *своём* поступке (we) — сожаление."
       },
       {
        "t": "If Tom hadn't lost the ball, we could have finished the game.",
        "c": 1,
        "why": "Упрёк другому человеку (*Tom*)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Если бы всё было иначе…",
   "say": "Перепиши факт как условное предложение 3-го типа. Сокращения (hadn't, wouldn't, I'd) тоже засчитаем.",
   "hint": "Было «да» — в условии станет «не», было «не» — станет «да». Условие: had (not) + V3; результат: would / could (not) have + V3.",
   "items": [
    {
     "src": "Mark didn't bring his skis, so he couldn't go skiing.",
     "task": "Начни так: If …",
     "answers": [
      "If Mark had brought his skis, he could have gone skiing.",
      "If Mark had brought his skis, he would have gone skiing.",
      "If Mark had brought his skis, he'd have gone skiing."
     ],
     "why": "Не взял → *had brought*; не смог покататься → *could have gone*.",
     "wrong": [
      {
       "a": [
        "If Mark brought his skis, he could go skiing.",
        "If Mark brought his skis, he would go skiing."
       ],
       "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had brought*, *could have gone*."
      },
      {
       "a": [
        "If Mark had brought his skis, he could go skiing.",
        "If Mark had brought his skis, he would go skiing."
       ],
       "why": "Результат тоже в прошлом: *could have gone*."
      },
      {
       "a": [
        "If Mark had brang his skis, he could have gone skiing.",
        "If Mark had brang his skis, he would have gone skiing.",
        "If Mark had bringed his skis, he could have gone skiing.",
        "If Mark had bringed his skis, he would have gone skiing.",
        "If Mark had brung his skis, he could have gone skiing.",
        "If Mark had brung his skis, he would have gone skiing.",
        "If Mark had brought his skis, he could have went skiing.",
        "If Mark had brought his skis, he would have went skiing."
       ],
       "why": "Третьи формы: bring — brought — *brought*, go — went — *gone*."
      }
     ],
     "other": "Схема: If Mark *had* + V3 …, he *could have* + V3 …",
     "retry": {
      "src": "Lisa didn't have a ticket, so she couldn't watch the concert.",
      "task": "Начни так: If …",
      "answers": [
       "If Lisa had had a ticket, she could have watched the concert.",
       "If Lisa had had a ticket, she would have watched the concert.",
       "If Lisa had had a ticket, she'd have watched the concert."
      ],
      "why": "Не было билета → *had had* a ticket; не смогла посмотреть → *could have watched*.",
      "wrong": [
       {
        "a": [
         "If Lisa had a ticket, she could watch the concert.",
         "If Lisa had a ticket, she would watch the concert."
        ],
        "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had had*, *could have watched*."
       },
       {
        "a": [
         "If Lisa had a ticket, she could have watched the concert.",
         "If Lisa had a ticket, she would have watched the concert."
        ],
        "why": "В условии нужен Past Perfect от have: *had had* a ticket."
       },
       {
        "a": [
         "If Lisa had had a ticket, she could watch the concert.",
         "If Lisa had had a ticket, she would watch the concert."
        ],
        "why": "Результат тоже в прошлом: *could have watched*."
       }
      ],
      "other": "Схема: If Lisa *had had* …, she *could have* + V3 …"
     }
    },
    {
     "src": "We went sailing in bad weather, so we got wet.",
     "task": "Начни так: If …",
     "answers": [
      "If we hadn't gone sailing in bad weather, we wouldn't have got wet.",
      "If we hadn't gone sailing in bad weather, we would not have got wet.",
      "If we had not gone sailing in bad weather, we wouldn't have got wet.",
      "If we had not gone sailing in bad weather, we would not have got wet."
     ],
     "why": "Факт «переворачиваем»: пошли → *hadn't gone*; промокли → *wouldn't have got wet*.",
     "wrong": [
      {
       "a": [
        "If we didn't go sailing in bad weather, we wouldn't get wet.",
        "If we didn't go sailing in bad weather, we would not get wet.",
        "If we did not go sailing in bad weather, we wouldn't get wet.",
        "If we did not go sailing in bad weather, we would not get wet."
       ],
       "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *hadn't gone*, *wouldn't have got*."
      },
      {
       "a": [
        "If we hadn't gone sailing in bad weather, we wouldn't get wet.",
        "If we hadn't gone sailing in bad weather, we would not get wet.",
        "If we had not gone sailing in bad weather, we wouldn't get wet.",
        "If we had not gone sailing in bad weather, we would not get wet."
       ],
       "why": "Результат тоже в прошлом: *wouldn't have got wet*."
      },
      {
       "a": [
        "If we had gone sailing in bad weather, we would have got wet.",
        "If we had gone sailing in bad weather, we'd have got wet."
       ],
       "why": "Факт нужно «перевернуть»: пошли → *hadn't gone*; промокли → *wouldn't have got wet*."
      }
     ],
     "other": "Схема: If we *hadn't* + V3 …, we *wouldn't have* + V3 …",
     "retry": {
      "src": "Jack played computer games all night, so he felt tired at the match.",
      "task": "Начни так: If …",
      "answers": [
       "If Jack hadn't played computer games all night, he wouldn't have felt tired at the match.",
       "If Jack hadn't played computer games all night, he would not have felt tired at the match.",
       "If Jack had not played computer games all night, he wouldn't have felt tired at the match.",
       "If Jack had not played computer games all night, he would not have felt tired at the match."
      ],
      "why": "Играл → *hadn't played*; устал → *wouldn't have felt tired*.",
      "wrong": [
       {
        "a": [
         "If Jack didn't play computer games all night, he wouldn't feel tired at the match.",
         "If Jack didn't play computer games all night, he would not feel tired at the match.",
         "If Jack did not play computer games all night, he wouldn't feel tired at the match.",
         "If Jack did not play computer games all night, he would not feel tired at the match."
        ],
        "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *hadn't played*, *wouldn't have felt*."
       },
       {
        "a": [
         "If Jack hadn't played computer games all night, he wouldn't feel tired at the match.",
         "If Jack hadn't played computer games all night, he would not feel tired at the match.",
         "If Jack had not played computer games all night, he wouldn't feel tired at the match.",
         "If Jack had not played computer games all night, he would not feel tired at the match."
        ],
        "why": "Результат тоже в прошлом: *wouldn't have felt*."
       },
       {
        "a": [
         "If Jack had played computer games all night, he would have felt tired at the match.",
         "If Jack had played computer games all night, he'd have felt tired at the match."
        ],
        "why": "Факт нужно «перевернуть»: играл → *hadn't played*; устал → *wouldn't have felt tired*."
       }
      ],
      "other": "Схема: If Jack *hadn't* + V3 …, he *wouldn't have* + V3 …"
     }
    },
    {
     "src": "I didn't know about the photography competition, so I didn't enter it.",
     "task": "Начни так: If …",
     "answers": [
      "If I had known about the photography competition, I would have entered it.",
      "If I had known about the photography competition, I'd have entered it.",
      "If I'd known about the photography competition, I would have entered it.",
      "If I'd known about the photography competition, I'd have entered it."
     ],
     "why": "Не знал → *had known*; не участвовал → *would have entered*. Это сожаление о своём поступке.",
     "wrong": [
      {
       "a": [
        "If I knew about the photography competition, I would enter it.",
        "If I knew about the photography competition, I'd enter it."
       ],
       "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had known*, *would have entered*."
      },
      {
       "a": [
        "If I had known about the photography competition, I would enter it.",
        "If I had known about the photography competition, I'd enter it.",
        "If I'd known about the photography competition, I would enter it.",
        "If I'd known about the photography competition, I'd enter it."
       ],
       "why": "Результат тоже в прошлом: *would have entered*."
      },
      {
       "a": [
        "If I had knew about the photography competition, I would have entered it.",
        "If I had knew about the photography competition, I'd have entered it.",
        "If I had knowed about the photography competition, I would have entered it.",
        "If I had knowed about the photography competition, I'd have entered it.",
        "If I'd knew about the photography competition, I would have entered it.",
        "If I'd knew about the photography competition, I'd have entered it.",
        "If I'd knowed about the photography competition, I would have entered it.",
        "If I'd knowed about the photography competition, I'd have entered it."
       ],
       "why": "После had — третья форма: know — knew — *known*."
      },
      {
       "a": [
        "If I would have known about the photography competition, I would have entered it.",
        "If I would have known about the photography competition, I'd have entered it."
       ],
       "why": "*would have* в часть с if не ставят: If I *had known*…"
      }
     ],
     "other": "Схема: If I *had* + V3 …, I *would have* + V3 …",
     "retry": {
      "src": "Kate didn't see the sign, so she went the wrong way.",
      "task": "Начни так: If …",
      "answers": [
       "If Kate had seen the sign, she wouldn't have gone the wrong way.",
       "If Kate had seen the sign, she would not have gone the wrong way."
      ],
      "why": "Не увидела → *had seen*; пошла не туда → *wouldn't have gone*.",
      "wrong": [
       {
        "a": [
         "If Kate saw the sign, she wouldn't go the wrong way.",
         "If Kate saw the sign, she would not go the wrong way."
        ],
        "why": "Это 2-й тип — о настоящем. Здесь речь о прошлом: *had seen*, *wouldn't have gone*."
       },
       {
        "a": [
         "If Kate had seen the sign, she would have gone the wrong way.",
         "If Kate had seen the sign, she'd have gone the wrong way."
        ],
        "why": "Результат нужно «перевернуть»: пошла не туда → *wouldn't have gone*."
       },
       {
        "a": [
         "If Kate had saw the sign, she wouldn't have gone the wrong way.",
         "If Kate had saw the sign, she would not have gone the wrong way.",
         "If Kate had seen the sign, she wouldn't have went the wrong way.",
         "If Kate had seen the sign, she would not have went the wrong way."
        ],
        "why": "Третьи формы: see — saw — *seen*, go — went — *gone*."
       }
      ],
      "other": "Схема: If Kate *had* + V3 …, she *wouldn't have* + V3 …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Проверь обе части: в if — *had* + V3, в результате — *would / could / might have* + V3. Помни о неправильных глаголах.",
   "items": [
    {
     "s": "If Sam had took the bus, he would have arrived on time.",
     "bad": 3,
     "fix": [
      "taken"
     ],
     "why": "После *had* — третья форма: take — took — *taken*.",
     "wrong": [
      {
       "a": [
        "take",
        "taked"
       ],
       "why": "После had нужна третья форма: take — took — *taken*."
      }
     ],
     "pick": {
      "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect.",
      "8": "*would have* + V3 в результате — верно."
     },
     "retry": {
      "s": "If we had went to the beach, we would have seen the surfers.",
      "bad": 3,
      "fix": [
       "gone"
      ],
      "why": "После *had* — третья форма: go — went — *gone*.",
      "wrong": [
       {
        "a": [
         "go",
         "goed"
        ],
        "why": "После had нужна третья форма: go — went — *gone*."
       }
      ],
      "pick": {
       "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect.",
       "9": "*would have* + V3 в результате — верно."
      }
     }
    },
    {
     "s": "If you had practised more, you will have won the competition.",
     "bad": 6,
     "fix": [
      "would",
      "could",
      "might"
     ],
     "why": "*will* — о будущем. Соревнование уже прошло: *would* have won.",
     "wrong": [
      {
       "a": [
        "had",
        "did",
        "have"
       ],
       "why": "В результате 3-го типа нужен *would* (could, might): would have won."
      }
     ],
     "pick": {
      "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect."
     },
     "retry": {
      "s": "If Lily had joined the club, she will have made new friends.",
      "bad": 7,
      "fix": [
       "would",
       "could",
       "might"
      ],
      "why": "*will* — о будущем. Это уже в прошлом: *would* have made.",
      "wrong": [
       {
        "a": [
         "had",
         "did",
         "have"
        ],
        "why": "В результате 3-го типа нужен *would* (could, might): would have made."
       }
      ],
      "pick": {
       "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect."
      }
     }
    },
    {
     "s": "If I has known about the match, I would have come.",
     "bad": 2,
     "fix": [
      "had"
     ],
     "why": "В части с if — Past Perfect: *had* known. has known — это Present Perfect.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "have known — Present Perfect. В части с if нужен Past Perfect: *had* known."
      },
      {
       "a": [
        "would"
       ],
       "why": "*would* в часть с if не ставят. Нужно *had* known."
      }
     ],
     "pick": {
      "8": "*would have* + V3 в результате — верно."
     },
     "retry": {
      "s": "If they have seen the film, they would have enjoyed it.",
      "bad": 2,
      "fix": [
       "had"
      ],
      "why": "В части с if — Past Perfect: *had* seen. have seen — это Present Perfect.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "has seen — Present Perfect. В части с if нужен Past Perfect: *had* seen."
       },
       {
        "a": [
         "would"
        ],
        "why": "*would* в часть с if не ставят. Нужно *had* seen."
       }
      ],
      "pick": {
       "7": "*would have* + V3 в результате — верно."
      }
     }
    },
    {
     "s": "If Max had brought his camera, he could have take great photos.",
     "bad": 9,
     "fix": [
      "taken"
     ],
     "why": "После *could have* — третья форма: take — took — *taken*.",
     "wrong": [
      {
       "a": [
        "took",
        "taked"
       ],
       "why": "После have нужна третья форма: take — took — *taken*."
      }
     ],
     "pick": {
      "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect.",
      "7": "*could have* — верно, ошибка в глаголе после have."
     },
     "retry": {
      "s": "If we had left earlier, we might have catch the train.",
      "bad": 8,
      "fix": [
       "caught"
      ],
      "why": "После *might have* — третья форма: catch — caught — *caught*.",
      "wrong": [
       {
        "a": [
         "catched",
         "catching"
        ],
        "why": "После have нужна третья форма: catch — caught — *caught*."
       }
      ],
      "pick": {
       "2": "Здесь *had* стоит правильно: в части с if нужен Past Perfect.",
       "6": "*might have* — верно, ошибка в глаголе после have."
      }
     }
    }
   ]
  }
 ]
};
