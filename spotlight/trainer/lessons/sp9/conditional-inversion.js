/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-conditional-inversion",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Conditionals: linking words & inversion",
 "title": "Should you need help…, Had I known…, Only if…: условные без if",
 "memo": {
  "rule": "В официальной речи if можно убрать — тогда {p:Should}, {p:Were} или {p:Had} встаёт *в начало*, перед тем, о ком речь. А после *Only if…* порядок слов как в вопросе — во второй части.",
  "table": {
   "head": [
    "",
    "Без if — пример"
   ],
   "rows": [
    [
     "1-й тип\n«если вдруг»\n{p:Should} + кто + V",
     "{p:Should} you *need* help, call me.\n= If you should need help, …\nЕсли вдруг понадобится помощь, звони."
    ],
    [
     "2-й тип\n«если бы сейчас»\n{p:Were} + кто + …",
     "{p:Were} I you, I would wait.\n= If I were you, …\nНа твоём месте я бы подождал."
    ],
    [
     "3-й тип\n«если бы тогда»\n{p:Had} + кто + V3",
     "{p:Had} I *known*, I would have helped.\n= If I had known, …\nЕсли бы я знал, я бы помог."
    ]
   ]
  },
  "tables": [
   {
    "title": "Only if… — вопросительный порядок во второй части",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "обычно",
      "You can climb {b:only if} you wear a helmet.\nЛезть можно, только если наденешь шлем."
     ],
     [
      "Only if — в начале",
      "{b:Only if} you wear a helmet {o:can you} climb.\nТолько если наденешь шлем, сможешь лезть."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Had I knew, I would have helped.",
    "good": "Had I known, I would have helped.",
    "why": "После *Had* + кто — 3-я форма: known."
   },
   {
    "bad": "Was I you, I would call the police.",
    "good": "Were I you, I would call the police.",
    "why": "Без if — только *Were*, даже с I."
   },
   {
    "bad": "Only if you wear a helmet you can ride.",
    "good": "Only if you wear a helmet can you ride.",
    "why": "После Only if… — порядок как в вопросе: *can you*."
   }
  ],
  "remember": "Без if: {p:Should} / {p:Were} / {p:Had} + кто + остальное. После {b:Only if …} — {o:can you / will you}, как в вопросе.",
  "note": "Так говорят в официальных объявлениях, правилах и письмах. В разговоре обычно говорят с if. Вторая часть — как обычно: will / would / would have + V3.",
  "examples": [
   {
    "en": "Should you need any help, please call reception.",
    "ru": "Если вам понадобится помощь, позвоните, пожалуйста, на ресепшен."
   },
   {
    "en": "Were there a fire, the alarm would go off.",
    "ru": "Если бы случился пожар, сработала бы сигнализация."
   },
   {
    "en": "Had I known about the storm, I would have stayed at home.",
    "ru": "Если бы я знал о шторме, я бы остался дома."
   },
   {
    "en": "Only if you finish the first-aid course will you be able to help at the camp.",
    "ru": "Только если ты закончишь курсы первой помощи, ты сможешь помогать в лагере."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Should, Were или Had?",
   "say": "Выбери слово, которое заменяет if.",
   "hint": "«Если вдруг» (1-й тип) — *Should* + V. «Если бы сейчас» (2-й тип) — *Were*. «Если бы тогда» (3-й тип) — *Had* + V3.",
   "items": [
    {
     "q": "___ you need help, call this number.",
     "opts": [
      {
       "t": "Should",
       "ok": true,
       "why": "«Если вдруг понадобится» — 1-й тип: *Should* you need."
      },
      {
       "t": "Had",
       "why": "*Had* — для прошлого и с V3 (Had you needed). Здесь «если вдруг» + need: Should."
      },
      {
       "t": "Were",
       "why": "*Were* — для 2-го типа (Were I you). Здесь «если вдруг» + need: Should."
      }
     ],
     "retry": {
      "q": "___ the alarm go off, leave the building at once.",
      "opts": [
       {
        "t": "Should",
        "ok": true,
        "why": "«Если вдруг сработает» — 1-й тип: *Should* the alarm go off."
       },
       {
        "t": "Had",
        "why": "*Had* — для прошлого и с V3 (Had it gone off). Здесь go: Should."
       },
       {
        "t": "Were",
        "why": "*Were* — для 2-го типа. Здесь «если вдруг» + go: Should."
       }
      ]
     }
    },
    {
     "q": "___ I known about the storm, I wouldn't have gone sailing.",
     "opts": [
      {
       "t": "Had",
       "ok": true,
       "why": "«Если бы я тогда знал» + known (V3) — 3-й тип: *Had* I known."
      },
      {
       "t": "Should",
       "why": "*Should* — «если вдруг», с ним V без изменений. А здесь known и would have: Had."
      },
      {
       "t": "Were",
       "why": "*Were* — 2-й тип, о сейчас. А здесь known и would have: Had."
      }
     ],
     "retry": {
      "q": "___ we left earlier, we would have caught the train.",
      "opts": [
       {
        "t": "Had",
        "ok": true,
        "why": "«Если бы мы тогда вышли раньше» + left (V3) — 3-й тип: *Had* we left."
       },
       {
        "t": "Should",
        "why": "*Should* — «если вдруг», с ним V без изменений. А здесь left и would have: Had."
       },
       {
        "t": "Were",
        "why": "*Were* — 2-й тип, о сейчас. А здесь left и would have: Had."
       }
      ]
     }
    },
    {
     "q": "___ I you, I would call the police.",
     "opts": [
      {
       "t": "Were",
       "ok": true,
       "why": "«На твоём месте» — 2-й тип: If I were you → *Were* I you."
      },
      {
       "t": "Had",
       "why": "*Had* — для прошлого с V3. If I were you → Were I you."
      },
      {
       "t": "Was",
       "why": "Без if — только *Were*, даже с I: Were I you."
      }
     ],
     "retry": {
      "q": "___ there a fire in the building, would you know what to do?",
      "opts": [
       {
        "t": "Were",
        "ok": true,
        "why": "«Если бы случился пожар» — 2-й тип: If there were → *Were* there."
       },
       {
        "t": "Had",
        "why": "*Had* — для прошлого с V3. If there were → Were there."
       },
       {
        "t": "Was",
        "why": "Без if — только *Were*: Were there a fire."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Убери if",
   "say": "Перепиши предложение без if.",
   "hint": "If I had known → *Had I known*. If you should see → *Should you see*. If I were you → *Were I you*. Остальное не меняется.",
   "items": [
    {
     "src": "If I had known about the danger, I would have warned you.",
     "task": "Начни с *Had*.",
     "answers": [
      "Had I known about the danger, I would have warned you.",
      "Had I known about the danger, I'd have warned you."
     ],
     "why": "If убираем, *Had* — в начало, перед I: Had I known…",
     "wrong": [
      {
       "a": [
        "Had I know about the danger, I would have warned you."
       ],
       "why": "После Had I — 3-я форма: known."
      },
      {
       "a": [
        "If had I known about the danger, I would have warned you.",
        "If I had known about the danger, I would have warned you."
       ],
       "why": "Задание — без if: Had I known…"
      }
     ],
     "other": "Схема: Had I known about the danger, I would have warned you.",
     "retry": {
      "src": "If we had taken a map, we wouldn't have got lost.",
      "task": "Начни с *Had*.",
      "answers": [
       "Had we taken a map, we wouldn't have got lost.",
       "Had we taken a map, we would not have got lost."
      ],
      "why": "If убираем, *Had* — в начало, перед we: Had we taken…",
      "wrong": [
       {
        "a": [
         "Had we took a map, we wouldn't have got lost."
        ],
        "why": "После Had we — 3-я форма: taken."
       },
       {
        "a": [
         "If had we taken a map, we wouldn't have got lost.",
         "If we had taken a map, we wouldn't have got lost."
        ],
        "why": "Задание — без if: Had we taken…"
       }
      ],
      "other": "Схема: Had we taken a map, we wouldn't have got lost."
     }
    },
    {
     "src": "If you should see a fire, call 999.",
     "task": "Начни с *Should*.",
     "answers": [
      "Should you see a fire, call 999."
     ],
     "why": "If убираем, *Should* — в начало, перед you: Should you see…",
     "wrong": [
      {
       "a": [
        "Should you saw a fire, call 999.",
        "Should you sees a fire, call 999."
       ],
       "why": "После Should you — глагол без изменений: see."
      },
      {
       "a": [
        "Should you to see a fire, call 999."
       ],
       "why": "После should — глагол без to: Should you see."
      }
     ],
     "other": "Схема: Should you see a fire, call 999.",
     "retry": {
      "src": "If you should need help, ask a lifeguard.",
      "task": "Начни с *Should*.",
      "answers": [
       "Should you need help, ask a lifeguard."
      ],
      "why": "If убираем, *Should* — в начало, перед you: Should you need…",
      "wrong": [
       {
        "a": [
         "Should you needed help, ask a lifeguard.",
         "Should you needs help, ask a lifeguard."
        ],
        "why": "После Should you — глагол без изменений: need."
       },
       {
        "a": [
         "Should you to need help, ask a lifeguard."
        ],
        "why": "После should — глагол без to: Should you need."
       }
      ],
      "other": "Схема: Should you need help, ask a lifeguard."
     }
    },
    {
     "src": "If I were you, I would wear a helmet.",
     "task": "Начни с *Were*.",
     "answers": [
      "Were I you, I would wear a helmet.",
      "Were I you, I'd wear a helmet."
     ],
     "why": "If убираем, *Were* — в начало, перед I: Were I you…",
     "wrong": [
      {
       "a": [
        "Was I you, I would wear a helmet."
       ],
       "why": "Без if — только *Were*, даже с I."
      },
      {
       "a": [
        "Were you I, I would wear a helmet."
       ],
       "why": "Порядок как в If I were you, только were впереди: Were I you."
      }
     ],
     "other": "Схема: Were I you, I would wear a helmet.",
     "retry": {
      "src": "If there were a fire, the alarm would go off.",
      "task": "Начни с *Were*.",
      "answers": [
       "Were there a fire, the alarm would go off."
      ],
      "why": "If убираем, *Were* — в начало, перед there: Were there a fire…",
      "wrong": [
       {
        "a": [
         "Was there a fire, the alarm would go off."
        ],
        "why": "Без if — только *Were*."
       },
       {
        "a": [
         "Were there a fire, the alarm will go off."
        ],
        "why": "Это воображаемая ситуация — would go off."
       }
      ],
      "other": "Схема: Were there a fire, the alarm would go off."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Чем заменить if?",
   "say": "Каким словом начнётся предложение, если убрать if?",
   "hint": "If … should / Present о возможном будущем → *Should*. If … were → *Were*. If … had + V3 → *Had*.",
   "items": [
    {
     "cols": [
      "Should …",
      "Were …",
      "Had …"
     ],
     "cards": [
      {
       "t": "If you need a doctor, call this number.",
       "c": 0,
       "why": "Возможное будущее — *Should* you need a doctor…"
      },
      {
       "t": "If I were taller, I would play basketball.",
       "c": 1,
       "why": "If I were → *Were* I taller…"
      },
      {
       "t": "If they had listened, they wouldn't have got lost.",
       "c": 2,
       "why": "If they had listened → *Had* they listened…"
      },
      {
       "t": "If anyone calls, take a message.",
       "c": 0,
       "why": "Возможное будущее — *Should* anyone call…"
      },
      {
       "t": "If there were more police, the streets would be safer.",
       "c": 1,
       "why": "If there were → *Were* there more police…"
      },
      {
       "t": "If she had worn a helmet, she wouldn't have hurt her head.",
       "c": 2,
       "why": "If she had worn → *Had* she worn a helmet…"
      }
     ],
     "why": "Should — «если вдруг»; Were — если бы сейчас; Had — если бы тогда.",
     "retry": {
      "cols": [
       "Should …",
       "Were …",
       "Had …"
      ],
      "cards": [
       {
        "t": "If you feel ill, tell the nurse.",
        "c": 0,
        "why": "Возможное будущее — *Should* you feel ill…"
       },
       {
        "t": "If I were you, I would stay at home.",
        "c": 1,
        "why": "If I were → *Were* I you…"
       },
       {
        "t": "If we had checked the weather, we wouldn't have gone sailing.",
        "c": 2,
        "why": "If we had checked → *Had* we checked…"
       },
       {
        "t": "If the lights go out, use a torch.",
        "c": 0,
        "why": "Возможное будущее — *Should* the lights go out…"
       },
       {
        "t": "If there were a lifeguard, I would swim.",
        "c": 1,
        "why": "If there were → *Were* there a lifeguard…"
       },
       {
        "t": "If he had locked the door, the burglars wouldn't have got in.",
        "c": 2,
        "why": "If he had locked → *Had* he locked the door…"
       }
      ],
      "why": "Should — «если вдруг»; Were — если бы сейчас; Had — если бы тогда."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши начало без if (или вторую часть после Only if).",
   "hint": "Без if: *Had* + кто + V3; *Should* + кто + V. После *Only if …* во второй части — порядок как в вопросе: will you, can we.",
   "items": [
    {
     "q": "___ (I / know) you were scared of heights, I wouldn't have taken you up the tower.",
     "answers": [
      "Had I known"
     ],
     "why": "3-й тип без if: *Had I known*.",
     "wrong": [
      {
       "a": [
        "If I had known"
       ],
       "why": "Это верно по смыслу, но задание — без if: Had I known."
      },
      {
       "a": [
        "Had I know",
        "Had I knew"
       ],
       "why": "После Had I — 3-я форма: known."
      },
      {
       "a": [
        "Have I known"
       ],
       "why": "О прошлом — *Had*: Had I known."
      }
     ],
     "other": "Нужно: Had + I + V3.",
     "retry": {
      "q": "___ (we / leave) earlier, we wouldn't have been caught in the storm.",
      "answers": [
       "Had we left"
      ],
      "why": "3-й тип без if: *Had we left*.",
      "wrong": [
       {
        "a": [
         "If we had left"
        ],
        "why": "Это верно по смыслу, но задание — без if: Had we left."
       },
       {
        "a": [
         "Had we leave",
         "Had we leaved"
        ],
        "why": "После Had we — 3-я форма: leave — left — *left*."
       },
       {
        "a": [
         "Have we left"
        ],
        "why": "О прошлом — *Had*: Had we left."
       }
      ],
      "other": "Нужно: Had + we + V3."
     }
    },
    {
     "q": "___ (you / feel) ill during the trip, tell your teacher.",
     "answers": [
      "Should you feel"
     ],
     "why": "«Если вдруг» без if: *Should you feel*.",
     "wrong": [
      {
       "a": [
        "If you feel",
        "If you should feel"
       ],
       "why": "Это верно по смыслу, но задание — без if: Should you feel."
      },
      {
       "a": [
        "Should you felt",
        "Should you feels"
       ],
       "why": "После Should you — глагол без изменений: feel."
      },
      {
       "a": [
        "Should you to feel"
       ],
       "why": "После should — без to: Should you feel."
      }
     ],
     "other": "Нужно: Should + you + глагол.",
     "retry": {
      "q": "___ (the lights / go) out, use the torch in the kitchen drawer.",
      "answers": [
       "Should the lights go"
      ],
      "why": "«Если вдруг» без if: *Should the lights go*.",
      "wrong": [
       {
        "a": [
         "If the lights go",
         "If the lights should go"
        ],
        "why": "Это верно по смыслу, но задание — без if: Should the lights go."
       },
       {
        "a": [
         "Should the lights went",
         "Should the lights goes"
        ],
        "why": "После Should the lights — глагол без изменений: go."
       },
       {
        "a": [
         "Should the lights to go"
        ],
        "why": "После should — без to: Should the lights go."
       }
      ],
      "other": "Нужно: Should + the lights + глагол."
     }
    },
    {
     "q": "Only if you wear a life jacket ___ (you / be) allowed on the boat.",
     "answers": [
      "will you be",
      "are you"
     ],
     "why": "После *Only if …* — порядок как в вопросе: *will you be* (можно и are you — как правило «всегда»).",
     "wrong": [
      {
       "a": [
        "you will be",
        "you'll be"
       ],
       "why": "После Only if … во второй части — вопросительный порядок: will you be."
      },
      {
       "a": [
        "you are"
       ],
       "why": "После Only if … во второй части — вопросительный порядок: are you / will you be."
      }
     ],
     "other": "Нужно: will + you + be.",
     "retry": {
      "q": "Only if the guide agrees ___ (we / can) climb to the top.",
      "answers": [
       "can we"
      ],
      "why": "После *Only if …* — порядок как в вопросе: *can we*.",
      "wrong": [
       {
        "a": [
         "we can"
        ],
        "why": "После Only if … во второй части — вопросительный порядок: can we."
       },
       {
        "a": [
         "do we can"
        ],
        "why": "can не нужен do: can we."
       }
      ],
      "other": "Нужно: can + we."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Инструктаж",
   "hint": "«Если вдруг» — *Should* + кто + V. «Если бы тогда» — *Had* + кто + V3. После *Only if …* — can you, will you.",
   "items": [
    {
     "names": [
      "Mr Grant",
      "Lucy"
     ],
     "scene": "Инструктор скалодрома объясняет Люси правила.",
     "lines": [
      {
       "who": 0,
       "t": "Welcome to the climbing wall. ___ you feel scared, just tell me.",
       "opts": [
        {
         "t": "Should",
         "ok": true,
         "why": "«Если вдруг станет страшно» — *Should* you feel."
        },
        {
         "t": "Had",
         "why": "*Had* — о прошлом, с V3. Здесь «если вдруг» + feel: Should."
        },
        {
         "t": "Were",
         "why": "*Were* — 2-й тип (Were I you). Здесь «если вдруг» + feel: Should."
        }
       ]
      },
      {
       "who": 1,
       "t": "Can I climb without a helmet?"
      },
      {
       "who": 0,
       "t": "No. Only if you wear a helmet ___ climb.",
       "opts": [
        {
         "t": "can you",
         "ok": true,
         "why": "После Only if … — вопросительный порядок: *can you* climb."
        },
        {
         "t": "you can",
         "why": "После Only if … нужен порядок как в вопросе: can you."
        },
        {
         "t": "can",
         "why": "Пропущено «кто»: can *you* climb."
        }
       ]
      },
      {
       "who": 1,
       "t": "My brother fell here last year."
      },
      {
       "who": 0,
       "t": "I remember. ___ the rope properly, he wouldn't have fallen.",
       "opts": [
        {
         "t": "Had he tied",
         "ok": true,
         "why": "«Если бы он тогда завязал» — *Had he tied* (V3)."
        },
        {
         "t": "Had he tie",
         "why": "После Had he — 3-я форма: tied."
        },
        {
         "t": "If had he tied",
         "why": "Без if: *Had he tied*. If и Had вместе не ставят."
        }
       ]
      }
     ],
     "why": "Should — «если вдруг»; Had + V3 — «если бы тогда»; Only if … can you.",
     "retry": {
      "names": [
       "Ms Reed",
       "Tom"
      ],
      "scene": "Спасатель на пляже объясняет Тому правила.",
      "lines": [
       {
        "who": 0,
        "t": "Hello! ___ you get into trouble in the water, raise your hand.",
        "opts": [
         {
          "t": "Should",
          "ok": true,
          "why": "«Если вдруг попадёшь в беду» — *Should* you get."
         },
         {
          "t": "Had",
          "why": "*Had* — о прошлом, с V3. Здесь «если вдруг» + get: Should."
         },
         {
          "t": "Were",
          "why": "*Were* — 2-й тип. Здесь «если вдруг» + get: Should."
         }
        ]
       },
       {
        "who": 1,
        "t": "Can I swim beyond the flags?"
       },
       {
        "who": 0,
        "t": "No. Only if a lifeguard is with you ___ swim there.",
        "opts": [
         {
          "t": "can you",
          "ok": true,
          "why": "После Only if … — вопросительный порядок: *can you* swim."
         },
         {
          "t": "you can",
          "why": "После Only if … нужен порядок как в вопросе: can you."
         },
         {
          "t": "you could",
          "why": "Нужен вопросительный порядок и настоящее время: can you."
         }
        ]
       },
       {
        "who": 1,
        "t": "A boy got into trouble here yesterday, didn't he?"
       },
       {
        "who": 0,
        "t": "Yes. ___ to me, he would have been safe.",
        "opts": [
         {
          "t": "Had he listened",
          "ok": true,
          "why": "«Если бы он тогда послушал» — *Had he listened* (V3)."
         },
         {
          "t": "Had he listen",
          "why": "После Had he — 3-я форма: listened."
         },
         {
          "t": "Should he listen",
          "why": "*Should* — «если вдруг» о будущем. А это было вчера: Had he listened."
         }
        ]
       }
      ],
      "why": "Should — «если вдруг»; Had + V3 — «если бы тогда»; Only if … can you."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Без if: *Had* + кто + V3. После *Only if …* — can you / will I. Одно слово лишнее.",
   "items": [
    {
     "ru": "Если бы я знал о шторме, я бы остался дома.",
     "words": [
      "Had",
      "I",
      "known",
      "about",
      "the",
      "storm",
      "I",
      "would",
      "have",
      "stayed",
      "at",
      "home"
     ],
     "extra": [
      "know"
     ],
     "answer": "Had I known about the storm, I would have stayed at home.",
     "alt": [
      "I would have stayed at home had I known about the storm."
     ],
     "why": "3-й тип без if: *Had I known*, I would have stayed.",
     "extraWhy": {
      "know": "После Had I — 3-я форма: known."
     },
     "wrong": [
      {
       "a": "I had known about the storm, I would have stayed at home.",
       "why": "Без if *Had* стоит перед I: Had I known."
      }
     ],
     "other": "Начни с Had I known…",
     "retry": {
      "ru": "Если бы мы взяли карту, мы бы не заблудились.",
      "words": [
       "Had",
       "we",
       "taken",
       "a",
       "map",
       "we",
       "wouldn't",
       "have",
       "got",
       "lost"
      ],
      "extra": [
       "took"
      ],
      "answer": "Had we taken a map, we wouldn't have got lost.",
      "alt": [
       "We wouldn't have got lost had we taken a map."
      ],
      "why": "3-й тип без if: *Had we taken*, we wouldn't have got lost.",
      "extraWhy": {
       "took": "После Had we — 3-я форма: taken."
      },
      "wrong": [
       {
        "a": "We had taken a map, we wouldn't have got lost.",
        "why": "Без if *Had* стоит перед we: Had we taken."
       }
      ],
      "other": "Начни с Had we taken…"
     }
    },
    {
     "ru": "Только если ты наденешь шлем, ты сможешь кататься на скейте.",
     "words": [
      "Only",
      "if",
      "you",
      "wear",
      "a",
      "helmet",
      "can",
      "you",
      "go",
      "skateboarding"
     ],
     "extra": [
      "wears"
     ],
     "answer": "Only if you wear a helmet can you go skateboarding.",
     "why": "После Only if … — вопросительный порядок: *can you* go.",
     "extraWhy": {
      "wears": "С you — без -s: you wear."
     },
     "wrong": [
      {
       "a": "Only if you wear a helmet you can go skateboarding.",
       "why": "После Only if … — порядок как в вопросе: can you."
      }
     ],
     "other": "Начни с Only if you wear a helmet…",
     "retry": {
      "ru": "Только если ты мне позвонишь, я перестану волноваться.",
      "words": [
       "Only",
       "if",
       "you",
       "call",
       "me",
       "will",
       "I",
       "stop",
       "worrying"
      ],
      "extra": [
       "calls"
      ],
      "answer": "Only if you call me will I stop worrying.",
      "why": "После Only if … — вопросительный порядок: *will I* stop.",
      "extraWhy": {
       "calls": "С you — без -s: you call."
      },
      "wrong": [
       {
        "a": "Only if you call me I will stop worrying.",
        "why": "После Only if … — порядок как в вопросе: will I."
       }
      ],
      "other": "Начни с Only if you call me…"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*Had* + V3 — о прошлом. *Should* — о возможном будущем. *Were* — о воображаемом сейчас.",
   "items": [
    {
     "q": "Какое предложение — НЕ о прошлом?",
     "cards": [
      {
       "t": "Should you need help, call me.",
       "ok": true,
       "why": "*Should you need* — «если вдруг понадобится»: о возможном будущем, а не о прошлом."
      },
      {
       "t": "Had I known, I would have come.",
       "why": "*Had I known* — «если бы я тогда знал»: о прошлом."
      },
      {
       "t": "Had we left earlier, we would have caught the train.",
       "why": "*Had we left* — о прошлом."
      },
      {
       "t": "Had she listened, she wouldn't have got lost.",
       "why": "*Had she listened* — о прошлом."
      },
      {
       "t": "Had they taken a map, they would have found the way.",
       "why": "*Had they taken* — о прошлом."
      }
     ],
     "why": "Had + V3 — о прошлом; Should — о возможном будущем.",
     "retry": {
      "q": "Какое предложение — о воображаемом настоящем, а не о прошлом?",
      "cards": [
       {
        "t": "Were I you, I would see a doctor.",
        "ok": true,
        "why": "*Were I you* — «на твоём месте», 2-й тип: о сейчас."
       },
       {
        "t": "Had I seen the sign, I would have stopped.",
        "why": "*Had I seen* — о прошлом."
       },
       {
        "t": "Had he locked the door, the burglar wouldn't have got in.",
        "why": "*Had he locked* — о прошлом."
       },
       {
        "t": "Had you called, I would have helped.",
        "why": "*Had you called* — о прошлом."
       },
       {
        "t": "Had it stopped raining, we would have gone out.",
        "why": "*Had it stopped* — о прошлом."
       }
      ],
      "why": "Were — воображаемое сейчас; Had + V3 — прошлое."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Объявление",
   "hint": "Найди слова, которые начинают условие *вместо if*: Should, Were, Had в начале предложения.",
   "items": [
    {
     "task": "Нажми на все слова, которые стоят вместо if.",
     "text": "Safety notice for visitors. Should you hear the fire alarm, leave the building at once. Do not use the lift. Had the staff checked the alarm last year, nobody would have been hurt. Were there another fire, we would all be ready.",
     "ok": [
      4,
      20,
      33
     ],
     "notes": {
      "15": "*Do not use* — запрет, а не условие.",
      "29": "*would* — во второй части, вместо if не стоит."
     },
     "why": "Вместо if: *Should* you hear, *Had* the staff checked, *Were* there another fire.",
     "retry": {
      "task": "Нажми на все слова, которые стоят вместо if.",
      "text": "Notice for climbers. Should the weather change, return to the camp. Had the last group listened to the guide, they wouldn't have got lost. Were I you, I would take extra water. Only if you are with a guide can you climb the north face.",
      "ok": [
       3,
       11,
       24
      ],
      "notes": {
       "39": "*can you* — вопросительный порядок после Only if, но вместо if это слово не стоит.",
       "32": "*Only if* — тут сам if остаётся, его ничто не заменяет."
      },
      "why": "Вместо if: *Should* the weather change, *Had* the last group listened, *Were* I you."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После *Had* + кто — V3. Без if — только *Were*, даже с I. После *Should* + кто — глагол без изменений.",
   "items": [
    {
     "s": "Had I knew about the danger, I would have stayed at home.",
     "bad": 2,
     "fix": [
      "known"
     ],
     "why": "После *Had I* — 3-я форма: know — knew — *known*.",
     "wrong": [
      {
       "a": [
        "know"
       ],
       "why": "После Had I — 3-я форма: known."
      }
     ],
     "pick": {
      "0": "*Had* на месте: это 3-й тип без if. Ошибка в глаголе."
     },
     "retry": {
      "s": "Had we took the other road, we wouldn't have got lost.",
      "bad": 2,
      "fix": [
       "taken"
      ],
      "why": "После *Had we* — 3-я форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "После Had we — 3-я форма: taken."
       }
      ],
      "pick": {
       "0": "*Had* на месте: это 3-й тип без if. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "Was I you, I would call the police.",
     "bad": 0,
     "fix": [
      "Were"
     ],
     "why": "Без if — только *Were*, даже с I: Were I you.",
     "wrong": [
      {
       "a": [
        "Had"
       ],
       "why": "*Had* — для 3-го типа с V3. If I were you → Were I you."
      }
     ],
     "pick": {
      "4": "*would call* — верно для 2-го типа. Ошибка в первом слове."
     },
     "retry": {
      "s": "Was there a fire, the alarm would go off.",
      "bad": 0,
      "fix": [
       "Were"
      ],
      "why": "Без if — только *Were*: Were there a fire.",
      "wrong": [
       {
        "a": [
         "Had"
        ],
        "why": "*Had* — для 3-го типа с V3. If there were → Were there."
       }
      ],
      "pick": {
       "6": "*would go off* — верно для 2-го типа. Ошибка в первом слове."
      }
     }
    },
    {
     "s": "Should you needs help, ask the guide.",
     "bad": 2,
     "fix": [
      "need"
     ],
     "why": "После *Should you* — глагол без изменений: need.",
     "wrong": [
      {
       "a": [
        "needed"
       ],
       "why": "После should — глагол без -ed: need."
      }
     ],
     "pick": {
      "0": "*Should* на месте: «если вдруг». Ошибка в глаголе."
     },
     "retry": {
      "s": "Should she feels ill, take her to the nurse.",
      "bad": 2,
      "fix": [
       "feel"
      ],
      "why": "После *Should she* — глагол без изменений: feel.",
      "wrong": [
       {
        "a": [
         "felt"
        ],
        "why": "После should — глагол без изменений: feel."
       }
      ],
      "pick": {
       "0": "*Should* на месте: «если вдруг». Ошибка в глаголе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Should + кто + V; Were (не was) + кто; Had + кто + V3; после Only if … — can you / will you.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Should you see smoke, leave the building at once.",
       "ok": true,
       "why": "Всё верно: Should + you + see.",
       "brief": "Should + кто + V."
      },
      {
       "s": "Had I known about the danger, I would have warned you.",
       "ok": true,
       "why": "Всё верно: Had + I + known.",
       "brief": "Had + кто + V3."
      },
      {
       "s": "Was I you, I would call the police.",
       "ok": false,
       "why": "Без if — только *Were*: Were I you.",
       "brief": "Нужно: Were I you."
      },
      {
       "s": "Only if you have a ticket can you enter the stadium.",
       "ok": true,
       "why": "Всё верно: после Only if … — can you.",
       "brief": "Only if … can you."
      },
      {
       "s": "Had we took a map, we wouldn't have got lost.",
       "ok": false,
       "why": "После Had we — 3-я форма: *taken*.",
       "brief": "Нужно: Had we taken."
      },
      {
       "s": "Were there more lifeguards, the beach would be safer.",
       "ok": true,
       "why": "Всё верно: Were there… would be.",
       "brief": "Were + кто."
      }
     ],
     "why": "Should + V; Were; Had + V3; Only if … can you.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Should anyone call, tell them I'm out.",
        "ok": true,
        "why": "Всё верно: Should + anyone + call.",
        "brief": "Should + кто + V."
       },
       {
        "s": "Had she left earlier, she wouldn't have missed the bus.",
        "ok": true,
        "why": "Всё верно: Had + she + left.",
        "brief": "Had + кто + V3."
       },
       {
        "s": "Was there a problem, we would know about it.",
        "ok": false,
        "why": "Без if — только *Were*: Were there a problem.",
        "brief": "Нужно: Were there."
       },
       {
        "s": "Only if you wear a helmet you can ride a motorbike.",
        "ok": false,
        "why": "После Only if … — порядок как в вопросе: *can you* ride.",
        "brief": "Нужно: can you ride."
       },
       {
        "s": "Were I you, I would stay at home tonight.",
        "ok": true,
        "why": "Всё верно: Were I you — «на твоём месте».",
        "brief": "Were I you."
       },
       {
        "s": "Had they worn seat belts, they wouldn't have been hurt.",
        "ok": true,
        "why": "Всё верно: Had + they + worn.",
        "brief": "Had + кто + V3."
       }
      ],
      "why": "Should + V; Were; Had + V3; Only if … can you."
     }
    }
   ]
  }
 ]
};
