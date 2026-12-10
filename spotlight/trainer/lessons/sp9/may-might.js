/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-may-might",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "may/might",
 "title": "can, may, might, could: «так бывает» и «может быть»",
 "memo": {
  "rule": "Говорим о возможности. {b:can} — так *бывает вообще*. {o:could / may / might} — *может быть*, так будет (или так есть) в этой конкретной ситуации. В вопросах о возможности — {p:can / could / might}, но не may.",
  "table": {
   "head": [
    "",
    "Значение",
    "Пример"
   ],
   "rows": [
    [
     "{b:can}",
     "так бывает\nвообще",
     "Ice {b:can} be very slippery.\nЛёд бывает очень скользким."
    ],
    [
     "{o:could}\n{o:may}\n{o:might}",
     "может быть,\nв этот раз",
     "The road {o:might} be icy tonight.\nНочью на дороге, может быть, будет гололёд."
    ],
    [
     "{p:Can…?}\n{p:Could…?}\n{p:Might…?}",
     "вопрос:\nможет ли быть?",
     "{p:Could} it be a burglar?\nМожет, это грабитель?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Вообще или в этот раз?",
    "head": [
     "Вообще: can",
     "В этот раз: may / might / could"
    ],
    "rows": [
     [
      "It {b:can} get very cold in the mountains.\nВ горах бывает очень холодно.",
      "It {o:might} get very cold tonight.\nНочью, может быть, будет очень холодно."
     ],
     [
      "Strong winds {b:can} be dangerous.\nСильный ветер бывает опасным.",
      "The wind {o:may} be strong tomorrow.\nЗавтра, возможно, будет сильный ветер."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It can rain tomorrow.",
    "good": "It may rain tomorrow.",
    "why": "Об одной ситуации (завтра) — *may / might / could*, не can."
   },
   {
    "bad": "May he be at home now?",
    "good": "Could he be at home now?",
    "why": "В вопросе о возможности may не ставят: *Could / Might* he be…?"
   },
   {
    "bad": "She might to be late.",
    "good": "She might be late.",
    "why": "После might — глагол без to."
   }
  ],
  "remember": "{b:can} — «так бывает вообще». {o:may / might / could} — «может быть, так и будет» (сегодня, завтра, в этот раз). В вопросе — не may.",
  "note": "may, might и could здесь значат почти одно и то же: «может быть, возможно». После них — глагол без to.",
  "examples": [
   {
    "en": "It might be cold today, so bring an extra jumper.",
    "ru": "Сегодня может быть холодно, так что возьми ещё один свитер."
   },
   {
    "en": "It can get pretty cold up here.",
    "ru": "Здесь, наверху, бывает довольно холодно."
   },
   {
    "en": "Where could I buy a good coat?",
    "ru": "Где бы мне купить хорошее пальто?"
   },
   {
    "en": "Take your phone. You may need it.",
    "ru": "Возьми телефон. Он может тебе понадобиться."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "can или might?",
   "say": "Какое слово нужно в пропуске — can или might? Разложи предложения.",
   "hint": "Так бывает вообще, всегда — *can*. Может быть, в этот раз (сегодня, позже, сейчас) — *may / might / could*.",
   "items": [
    {
     "cols": [
      "Так бывает вообще: can",
      "Может быть, в этот раз: might"
     ],
     "cards": [
      {
       "t": "Mountain weather ___ change very quickly.",
       "c": 0,
       "why": "Так бывает вообще с погодой в горах — can."
      },
      {
       "t": "Take an umbrella. It ___ rain later.",
       "c": 1,
       "why": "Одна ситуация: может быть, позже пойдёт дождь — might."
      },
      {
       "t": "Lightning ___ be very dangerous.",
       "c": 0,
       "why": "Так бывает вообще с молнией — can."
      },
      {
       "t": "Don't wait for Tom. He ___ be late again today.",
       "c": 1,
       "why": "Одна ситуация: может быть, сегодня опоздает — might."
      },
      {
       "t": "Swimming in the sea ___ be risky.",
       "c": 0,
       "why": "Так бывает вообще — can."
      },
      {
       "t": "Ask Kate. She ___ know the answer.",
       "c": 1,
       "why": "Одна ситуация: может быть, Кейт знает — might."
      }
     ],
     "why": "can — так бывает вообще; may / might / could — может быть, в этой конкретной ситуации.",
     "retry": {
      "cols": [
       "Так бывает вообще: can",
       "Может быть, в этот раз: might"
      ],
      "cards": [
       {
        "t": "Fireworks ___ cause serious burns.",
        "c": 0,
        "why": "Так бывает вообще с фейерверками — can."
       },
       {
        "t": "Wear a coat. It ___ get cold this evening.",
        "c": 1,
        "why": "Одна ситуация: может быть, вечером похолодает — might."
       },
       {
        "t": "Big waves ___ knock you over.",
        "c": 0,
        "why": "Так бывает вообще с большими волнами — can."
       },
       {
        "t": "Let's check the map. We ___ be lost.",
        "c": 1,
        "why": "Одна ситуация: может быть, мы заблудились — might."
       },
       {
        "t": "Spiders ___ be poisonous.",
        "c": 0,
        "why": "Так бывает вообще — can."
       },
       {
        "t": "Don't eat that mushroom. It ___ be poisonous.",
        "c": 1,
        "why": "Одна ситуация: может быть, этот гриб ядовитый — might."
       }
      ],
      "why": "can — так бывает вообще; may / might / could — может быть, в этой конкретной ситуации."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верный вариант",
   "hint": "*can* — так бывает вообще. *may / might / could* — может быть, в этот раз. В вопросе о возможности — не may. После модального глагола — без to.",
   "items": [
    {
     "q": "Take your sunglasses. It ___ be sunny this afternoon.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "Одна ситуация (this afternoon): может быть, будет солнечно — *might*."
      },
      {
       "t": "can",
       "why": "can — так бывает вообще. А речь о сегодняшнем дне: might."
      },
      {
       "t": "might to",
       "why": "После might — без to: might be."
      }
     ],
     "retry": {
      "q": "Don't forget your raincoat. It ___ rain later.",
      "opts": [
       {
        "t": "may",
        "ok": true,
        "why": "Одна ситуация (later): может быть, пойдёт дождь — *may*."
       },
       {
        "t": "can",
        "why": "can — так бывает вообще. А речь о том, что будет позже: may."
       },
       {
        "t": "may to",
        "why": "После may — без to: may rain."
       }
      ]
     }
    },
    {
     "q": "«Ice can be very slippery.» Что это значит?",
     "opts": [
      {
       "t": "Лёд бывает очень скользким.",
       "ok": true,
       "why": "can — так бывает вообще: лёд *бывает* скользким."
      },
      {
       "t": "Сегодня лёд, может быть, будет скользким.",
       "why": "Это было бы *might*: «может быть, сегодня». А can — так бывает вообще."
      },
      {
       "t": "Лёд умеет быть скользким.",
       "why": "can здесь не про умение, а про возможность: так бывает."
      }
     ],
     "retry": {
      "q": "«It can get very windy on this beach.» Что это значит?",
      "opts": [
       {
        "t": "На этом пляже бывает очень ветрено.",
        "ok": true,
        "why": "can — так бывает вообще: на пляже *бывает* ветрено."
       },
       {
        "t": "Сегодня на этом пляже, может быть, будет ветрено.",
        "why": "Это было бы *might*: «может быть, сегодня». А can — так бывает вообще."
       },
       {
        "t": "На этом пляже должно быть ветрено.",
        "why": "«Должно быть» — это must. can — так бывает вообще."
       }
      ]
     }
    },
    {
     "q": "You hear a strange noise in the garden. ___ it be a fox?",
     "opts": [
      {
       "t": "Could",
       "ok": true,
       "why": "Вопрос о возможности: *Could* it be…?"
      },
      {
       "t": "May",
       "why": "В вопросах о возможности may не ставят: Could it be…?"
      },
      {
       "t": "Does",
       "why": "После does нужно было бы «it be» — так нельзя. Вопрос о возможности: Could it be…?"
      }
     ],
     "retry": {
      "q": "Someone is knocking at the door at midnight. Who ___ it be?",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "Вопрос о возможности: Who *might* it be?"
       },
       {
        "t": "may",
        "why": "В вопросах о возможности may не ставят: Who might it be?"
       },
       {
        "t": "does",
        "why": "После does нужно было бы «it be» — так нельзя. Вопрос о возможности: Who might it be?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Собираемся в поход",
   "hint": "Так бывает вообще — *can*. Может быть, в этот раз — *may / might / could*. В вопросе — *could*, не may.",
   "items": [
    {
     "names": [
      "Alex",
      "Mia"
     ],
     "scene": "Алекс и Миа собираются завтра в поход в горы.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go hiking tomorrow!"
      },
      {
       "who": 1,
       "t": "OK, but let's check the forecast. The weather in the mountains ___ change very fast.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Так бывает вообще с погодой в горах — *can*."
        },
        {
         "t": "must",
         "why": "must — «наверняка» или «должен». А речь о том, что так бывает: can."
        },
        {
         "t": "can to",
         "why": "После can — без to: can change."
        }
       ]
      },
      {
       "who": 0,
       "t": "The forecast says it ___ snow in the afternoon.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "Одна ситуация (завтра днём): может быть, пойдёт снег — *might*."
        },
        {
         "t": "can",
         "why": "can — так бывает вообще. А речь о завтрашнем дне: might."
        },
        {
         "t": "might to",
         "why": "После might — без to: might snow."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then we ___ need warm clothes and a torch.",
       "opts": [
        {
         "t": "may",
         "ok": true,
         "why": "Может быть, понадобится — *may* need."
        },
        {
         "t": "can",
         "why": "can — так бывает вообще. А речь о завтрашнем походе: may need."
        },
        {
         "t": "may to",
         "why": "После may — без to: may need."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good idea. And where ___ we buy a new map?",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Вопрос о возможности: Where *could* we buy…?"
        },
        {
         "t": "may",
         "why": "В вопросах о возможности may не ставят: Where could we buy…?"
        },
        {
         "t": "could to",
         "why": "После could — без to: could we buy."
        }
       ]
      },
      {
       "who": 1,
       "t": "Try the shop at the station."
      }
     ],
     "why": "can — так бывает вообще; may / might — может быть, в этот раз; в вопросе — could / might, не may.",
     "retry": {
      "names": [
       "Dan",
       "Kate"
      ],
      "scene": "Дэн и Кейт собираются на пляж.",
      "lines": [
       {
        "who": 0,
        "t": "Shall we swim at the beach today?"
       },
       {
        "who": 1,
        "t": "Be careful. The sea ___ be dangerous when it's windy.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Так бывает вообще с морем в ветер — *can*."
         },
         {
          "t": "must",
          "why": "must — «наверняка» или «должен». А речь о том, что так бывает: can."
         },
         {
          "t": "can to",
          "why": "После can — без to: can be."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look at those clouds! It ___ rain soon.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "Одна ситуация (скоро): может быть, пойдёт дождь — *might*."
         },
         {
          "t": "can",
          "why": "can — так бывает вообще. А речь о сегодняшних тучах: might."
         },
         {
          "t": "might to",
          "why": "После might — без to: might rain."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, we ___ need our raincoats.",
        "opts": [
         {
          "t": "may",
          "ok": true,
          "why": "Может быть, понадобятся — *may* need."
         },
         {
          "t": "can",
          "why": "can — так бывает вообще. А речь о сегодняшнем дне: may need."
         },
         {
          "t": "may to",
          "why": "После may — без to: may need."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where ___ we leave our bags?",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "Вопрос о возможности: Where *could* we leave…?"
         },
         {
          "t": "may",
          "why": "В вопросах о возможности may не ставят: Where could we leave…?"
         },
         {
          "t": "could to",
          "why": "После could — без to: could we leave."
         }
        ]
       },
       {
        "who": 1,
        "t": "In the beach café. They've got lockers."
       }
      ],
      "why": "can — так бывает вообще; may / might — может быть, в этот раз; в вопросе — could / might, не may."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Выбери и впиши",
   "say": "Выбери одно из слов в скобках и впиши его.",
   "hint": "Так бывает вообще — *can*. Может быть, в этот раз — *might* (may, could). В вопросе о возможности — *can / could*, не may.",
   "items": [
    {
     "q": "Look at the sky. It ___ (can / might) snow tonight.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "Одна ситуация (tonight): может быть, пойдёт снег — *might*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "can — так бывает вообще. А речь о сегодняшней ночи: might."
      }
     ],
     "other": "Может быть, в этот раз: might.",
     "retry": {
      "q": "Hurry up! We ___ (can / might) miss the bus.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "Одна ситуация: может быть, опоздаем на автобус — *might*.",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "can — так бывает вообще. А речь о том, что может случиться сейчас: might."
       }
      ],
      "other": "Может быть, в этот раз: might."
     }
    },
    {
     "q": "Too much sun ___ (can / might) be bad for your skin.",
     "answers": [
      "can"
     ],
     "why": "Так бывает вообще — *can*.",
     "wrong": [
      {
       "a": [
        "might"
       ],
       "why": "might — о конкретной ситуации. А это правило вообще, для всех: can."
      }
     ],
     "other": "Так бывает вообще: can.",
     "retry": {
      "q": "Strong winds ___ (can / might) damage roofs and trees.",
      "answers": [
       "can"
      ],
      "why": "Так бывает вообще — *can*.",
      "wrong": [
       {
        "a": [
         "might"
        ],
        "why": "might — о конкретной ситуации. А это правило вообще: can."
       }
      ],
      "other": "Так бывает вообще: can."
     }
    },
    {
     "q": "___ (Can / May) it be true? I don't believe it!",
     "answers": [
      "Can"
     ],
     "why": "Вопрос о возможности: *Can* it be true?",
     "wrong": [
      {
       "a": [
        "May"
       ],
       "why": "В вопросах о возможности may не ставят: Can it be true?"
      }
     ],
     "other": "В вопросе о возможности — can / could / might.",
     "retry": {
      "q": "Where ___ (could / may) I buy a warm jacket?",
      "answers": [
       "could"
      ],
      "why": "Вопрос о возможности: Where *could* I buy…?",
      "wrong": [
       {
        "a": [
         "may"
        ],
        "why": "В вопросах о возможности may не ставят: Where could I buy…?"
       }
      ],
      "other": "В вопросе о возможности — can / could / might."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини совет и причину",
   "say": "Подбери к каждому совету причину.",
   "hint": "Причина «так бывает вообще» — с *can*. Причина «может быть, в этот раз» — с *may / might / could*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Take a torch.",
       "r": "It might get dark before we're back.",
       "why": "Может стемнеть, пока мы не вернулись — возьми фонарик."
      },
      {
       "l": "Wear a helmet.",
       "r": "Falls can cause serious head injuries.",
       "why": "Падения бывают опасны для головы — надень шлем."
      },
      {
       "l": "Don't touch that plant.",
       "r": "It could be poisonous.",
       "why": "Может быть, растение ядовитое — не трогай."
      },
      {
       "l": "Check the ice before you skate.",
       "r": "Thin ice can break easily.",
       "why": "Тонкий лёд легко ломается — проверь его."
      },
      {
       "l": "Take some water.",
       "r": "You may get thirsty on the way.",
       "why": "Может захотеться пить — возьми воду."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Put on sun cream.",
        "r": "The sun can burn your skin in minutes.",
        "why": "Солнце может обжечь кожу за считаные минуты — намажься кремом."
       },
       {
        "l": "Take your phone.",
        "r": "You might need to call for help.",
        "why": "Может понадобиться позвать на помощь — возьми телефон."
       },
       {
        "l": "Don't go near the edge of the cliff.",
        "r": "Rocks can fall at any time.",
        "why": "Камни могут упасть в любой момент — не подходи к краю."
       },
       {
        "l": "Close the windows.",
        "r": "It could rain tonight.",
        "why": "Ночью, может быть, пойдёт дождь — закрой окна."
       },
       {
        "l": "Leave early.",
        "r": "There may be a lot of traffic.",
        "why": "Может быть много машин — выезжай пораньше."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Про одну ситуацию (завтра, сегодня, сейчас) can не ставят. В вопросе о возможности may не ставят.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "It might rain this afternoon.",
       "ok": true,
       "why": "Всё верно: might — может быть, сегодня днём.",
       "brief": "Верно."
      },
      {
       "s": "It can snow tomorrow.",
       "ok": false,
       "why": "Об одной ситуации (tomorrow) — *may / might / could*: It might snow tomorrow.",
       "brief": "Нужно might / may."
      },
      {
       "s": "Could it be a ghost?",
       "ok": true,
       "why": "Всё верно: could — в вопросе о возможности.",
       "brief": "Верно."
      },
      {
       "s": "May she be at the station now?",
       "ok": false,
       "why": "В вопросе о возможности may не ставят: *Could / Might* she be…?",
       "brief": "Нужно Could / Might she be…?"
      },
      {
       "s": "Lightning can be dangerous.",
       "ok": true,
       "why": "Всё верно: can — так бывает вообще.",
       "brief": "Верно."
      }
     ],
     "why": "can — вообще; may / might / could — в этот раз; в вопросе — can / could / might.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We may need a map.",
        "ok": true,
        "why": "Всё верно: may — может быть, понадобится.",
        "brief": "Верно."
       },
       {
        "s": "The bus can be late tonight.",
        "ok": false,
        "why": "Об одной ситуации (tonight) — *may / might / could*: The bus might be late tonight.",
        "brief": "Нужно might / may."
       },
       {
        "s": "Might he know the way?",
        "ok": true,
        "why": "Всё верно: might — в вопросе о возможности.",
        "brief": "Верно."
       },
       {
        "s": "May it be a snake?",
        "ok": false,
        "why": "В вопросе о возможности may не ставят: *Could / Might* it be a snake?",
        "brief": "Нужно Could / Might it be…?"
       },
       {
        "s": "Climbing can be risky.",
        "ok": true,
        "why": "Всё верно: can — так бывает вообще.",
        "brief": "Верно."
       }
      ],
      "why": "can — вообще; may / might / could — в этот раз; в вопросе — can / could / might."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*can* — так бывает вообще. *may / might / could* — может быть, в этот раз.",
   "items": [
    {
     "q": "В четырёх предложениях — «может быть, в этот раз». В одном — «так бывает вообще». Найди его.",
     "cards": [
      {
       "t": "Wild animals can be dangerous.",
       "ok": true,
       "why": "Здесь *can* — так бывает вообще, с любыми дикими животными."
      },
      {
       "t": "It might snow tonight.",
       "why": "Подходит: might — может быть, сегодня ночью."
      },
      {
       "t": "We could be late for the train.",
       "why": "Подходит: could — может быть, опоздаем в этот раз."
      },
      {
       "t": "Jack may come to the party tomorrow.",
       "why": "Подходит: may — может быть, завтра."
      },
      {
       "t": "The shop might be closed today.",
       "why": "Подходит: might — может быть, сегодня."
      }
     ],
     "why": "can — так бывает вообще; may / might / could — может быть, в этой ситуации.",
     "retry": {
      "q": "В четырёх предложениях — «может быть, в этот раз». В одном — «так бывает вообще». Найди его.",
      "cards": [
       {
        "t": "Sharks can attack people.",
        "ok": true,
        "why": "Здесь *can* — так бывает вообще, с акулами."
       },
       {
        "t": "The road may be icy this morning.",
        "why": "Подходит: may — может быть, сегодня утром."
       },
       {
        "t": "Our flight might be delayed.",
        "why": "Подходит: might — может быть, наш рейс задержат."
       },
       {
        "t": "It could be a burglar!",
        "why": "Подходит: could — может быть, это грабитель (сейчас)."
       },
       {
        "t": "You might catch a cold in this rain.",
        "why": "Подходит: might — может быть, простудишься под этим дождём."
       }
      ],
      "why": "can — так бывает вообще; may / might / could — может быть, в этой ситуации."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перепиши",
   "say": "Перепиши предложение со словом из скобок.",
   "hint": "Может быть, в этот раз — *may / might* + глагол без to. Вопрос о возможности — *Could / Might* + … + глагол? Так бывает вообще — *can*.",
   "items": [
    {
     "src": "Perhaps it will rain later. (might)",
     "task": "Начни так: It …",
     "answers": [
      "It might rain later."
     ],
     "why": "Может быть, позже — *might* + глагол.",
     "wrong": [
      {
       "a": [
        "It might will rain later.",
        "It might to rain later."
       ],
       "why": "После might — глагол без will и без to: might rain."
      },
      {
       "a": [
        "It can rain later."
       ],
       "why": "can — так бывает вообще. О сегодняшнем дне — might."
      }
     ],
     "other": "Нужно: might + глагол.",
     "retry": {
      "src": "Perhaps the shop is closed. (may)",
      "task": "Начни так: The shop …",
      "answers": [
       "The shop may be closed."
      ],
      "why": "Может быть, сейчас закрыт — *may* + be.",
      "wrong": [
       {
        "a": [
         "The shop may is closed.",
         "The shop may to be closed."
        ],
        "why": "После may — начальная форма без to: may *be* closed."
       },
       {
        "a": [
         "The shop can be closed."
        ],
        "why": "can — так бывает вообще. О магазине сейчас — may."
       }
      ],
      "other": "Нужно: may + be."
     }
    },
    {
     "src": "Is it possible that this is a fake? (could)",
     "task": "Начни так: Could …",
     "answers": [
      "Could this be a fake?",
      "Could it be a fake?"
     ],
     "why": "Вопрос о возможности: *Could* + this + *be*…?",
     "wrong": [
      {
       "a": [
        "May this be a fake?",
        "May it be a fake?"
       ],
       "why": "В вопросах о возможности may не ставят: Could this be a fake?"
      },
      {
       "a": [
        "Could this is a fake?",
        "Could it is a fake?"
       ],
       "why": "После could — начальная форма: Could this *be*…?"
      }
     ],
     "other": "Нужно: Could + … + be?",
     "retry": {
      "src": "Is it possible that the boy is lost? (might)",
      "task": "Начни так: Might …",
      "answers": [
       "Might the boy be lost?"
      ],
      "why": "Вопрос о возможности: *Might* + the boy + *be*…?",
      "wrong": [
       {
        "a": [
         "May the boy be lost?"
        ],
        "why": "В вопросах о возможности may не ставят: Might the boy be lost?"
       },
       {
        "a": [
         "Might the boy is lost?"
        ],
        "why": "После might — начальная форма: Might the boy *be* lost?"
       }
      ],
      "other": "Нужно: Might + … + be?"
     }
    },
    {
     "src": "Snow is sometimes dangerous in the mountains. (can)",
     "task": "Начни так: Snow …",
     "answers": [
      "Snow can be dangerous in the mountains."
     ],
     "why": "Так бывает вообще (sometimes) — *can* + be.",
     "wrong": [
      {
       "a": [
        "Snow might be dangerous in the mountains.",
        "Snow may be dangerous in the mountains."
       ],
       "why": "Здесь речь о том, что так бывает вообще, — can."
      },
      {
       "a": [
        "Snow can is dangerous in the mountains.",
        "Snow cans be dangerous in the mountains."
       ],
       "why": "can не меняется, после него — начальная форма: can be."
      }
     ],
     "other": "Нужно: can + be.",
     "retry": {
      "src": "Jellyfish are sometimes dangerous. (can)",
      "task": "Начни так: Jellyfish …",
      "answers": [
       "Jellyfish can be dangerous."
      ],
      "why": "Так бывает вообще (sometimes) — *can* + be.",
      "wrong": [
       {
        "a": [
         "Jellyfish might be dangerous.",
         "Jellyfish may be dangerous."
        ],
        "why": "Здесь речь о том, что так бывает вообще, — can."
       },
       {
        "a": [
         "Jellyfish can are dangerous.",
         "Jellyfish can to be dangerous."
        ],
        "why": "После can — начальная форма без to: can be."
       }
      ],
      "other": "Нужно: can + be."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "Про одну ситуацию — *may / might / could*, не can. В вопросе о возможности — не may. После модального глагола — начальная форма.",
   "items": [
    {
     "s": "Take a coat. It can be cold tonight.",
     "bad": 4,
     "fix": [
      "might",
      "may",
      "could"
     ],
     "why": "Одна ситуация (tonight) — *might / may / could*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "must — «наверняка». А мы не знаем точно: might."
      }
     ],
     "pick": {
      "5": "be — верно: после модального глагола начальная форма."
     },
     "retry": {
      "s": "Leave now. The roads can be busy this evening.",
      "bad": 4,
      "fix": [
       "might",
       "may",
       "could"
      ],
      "why": "Одна ситуация (this evening) — *might / may / could*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "must — «наверняка». А мы не знаем точно: might."
       }
      ],
      "pick": {
       "5": "be — верно: после модального глагола начальная форма."
      }
     }
    },
    {
     "s": "May he be at the airport already?",
     "bad": 0,
     "fix": [
      "Could",
      "Might",
      "Can"
     ],
     "why": "В вопросах о возможности may не ставят: *Could / Might* he be…?",
     "wrong": [
      {
       "a": [
        "Must",
        "Does"
       ],
       "why": "Вопрос о возможности — Could / Might he be…?"
      }
     ],
     "pick": {
      "2": "be — верно: после модального глагола начальная форма."
     },
     "retry": {
      "s": "May it be a wolf in the forest?",
      "bad": 0,
      "fix": [
       "Could",
       "Might",
       "Can"
      ],
      "why": "В вопросах о возможности may не ставят: *Could / Might* it be…?",
      "wrong": [
       {
        "a": [
         "Must",
         "Does"
        ],
        "why": "Вопрос о возможности — Could / Might it be…?"
       }
      ],
      "pick": {
       "2": "be — верно: после модального глагола начальная форма."
      }
     }
    },
    {
     "s": "We might needs some help.",
     "bad": 2,
     "fix": [
      "need"
     ],
     "why": "После *might* — начальная форма: might need.",
     "wrong": [
      {
       "a": [
        "needed",
        "needing"
       ],
       "why": "После might — начальная форма без окончаний: need."
      }
     ],
     "pick": {
      "1": "might стоит правильно: может быть, понадобится помощь."
     },
     "retry": {
      "s": "She may knows the way.",
      "bad": 2,
      "fix": [
       "know"
      ],
      "why": "После *may* — начальная форма: may know.",
      "wrong": [
       {
        "a": [
         "knew",
         "knowing"
        ],
        "why": "После may — начальная форма без окончаний: know."
       }
      ],
      "pick": {
       "1": "may стоит правильно: может быть, она знает."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Может быть, в этот раз — *might* + глагол. Вопрос о возможности — *Could* + … + глагол?",
   "items": [
    {
     "ru": "Сегодня вечером может пойти снег.",
     "words": [
      "It",
      "might",
      "snow",
      "this",
      "evening."
     ],
     "extra": [
      "can"
     ],
     "answer": "It might snow this evening.",
     "alt": [
      "This evening it might snow."
     ],
     "why": "Может быть, в этот раз — *might* + глагол.",
     "extraWhy": {
      "can": "can — так бывает вообще. Об этом вечере — might."
     },
     "wrong": [],
     "other": "It + might + глагол + когда.",
     "retry": {
      "ru": "Завтра может быть очень жарко.",
      "words": [
       "It",
       "might",
       "be",
       "very",
       "hot",
       "tomorrow."
      ],
      "extra": [
       "can"
      ],
      "answer": "It might be very hot tomorrow.",
      "alt": [
       "Tomorrow it might be very hot."
      ],
      "why": "Может быть, в этот раз — *might* + глагол.",
      "extraWhy": {
       "can": "can — так бывает вообще. О завтрашнем дне — might."
      },
      "wrong": [],
      "other": "It + might + be + … + когда."
     }
    },
    {
     "ru": "Может, это грабитель?",
     "words": [
      "Could",
      "it",
      "be",
      "a",
      "burglar?"
     ],
     "extra": [
      "may"
     ],
     "answer": "Could it be a burglar?",
     "why": "Вопрос о возможности: *Could* it be…?",
     "extraWhy": {
      "may": "В вопросах о возможности may не ставят."
     },
     "wrong": [],
     "other": "Could + it + be + … ?",
     "retry": {
      "ru": "Где бы мне купить карту?",
      "words": [
       "Where",
       "could",
       "I",
       "buy",
       "a",
       "map?"
      ],
      "extra": [
       "may"
      ],
      "answer": "Where could I buy a map?",
      "why": "Вопрос о возможности: Where *could* I buy…?",
      "extraWhy": {
       "may": "В вопросах о возможности may не ставят."
      },
      "wrong": [],
      "other": "Where + could + I + глагол + … ?"
     }
    }
   ]
  }
 ]
};
