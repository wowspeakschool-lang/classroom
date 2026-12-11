/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-deduction-past",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "Modal verbs (deduction)",
 "title": "Modal verbs (deduction): must have left, could have been hurt",
 "memo": {
  "rule": "О прошлом мы догадываемся так же, как о настоящем, только после модального ставим *have + V3*. А *could / might / would have + V3* ещё значит «могло случиться, но не случилось».",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:must have} + V3\n«должно быть»\n≈ 100% *да*",
     "John is late. Something {g:must have delayed} him.\nДжон опаздывает. Должно быть, что-то его задержало."
    ],
    [
     "{b:may / might /\ncould have} + V3\n«возможно»",
     "I {b:might have left} my phone on the bus.\nВозможно, я оставил телефон в автобусе."
    ],
    [
     "{r:can't / couldn't\nhave} + V3\n«не может быть»",
     "Sue {r:can't have cooked} dinner — she was at work.\nНе может быть, что Сью готовила: она была на работе."
    ]
   ]
  },
  "tables": [
   {
    "title": "Могло случиться, но не случилось",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:could have} + V3\n«мог бы»",
      "You {p:could have been} hurt!\nТы мог пострадать! (но не пострадал)"
     ],
     [
      "{p:might have} + V3\n«мог бы»",
      "The tree {p:might have fallen} on a car.\nДерево могло упасть на машину. (не упало)"
     ],
     [
      "{p:would have} + V3\n«сделал бы»",
      "I {p:would have helped}, but nobody asked me.\nЯ бы помог, но никто не попросил. (не помог)"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He must went home.",
    "good": "He must have gone home.",
    "why": "После модального V2 не бывает — have + V3."
   },
   {
    "bad": "That mustn't have been Tom.",
    "good": "That can't have been Tom.",
    "why": "mustn't — запрет. «Не может быть» — can't."
   },
   {
    "bad": "She can't has seen it.",
    "good": "She can't have seen it.",
    "why": "После модального — have, не has."
   }
  ],
  "remember": "Модальный + {p:have} + {p:V3} — всегда о прошлом. Помни третью форму: gone, taken, seen, written, been.",
  "note": "Догадка это или «не случилось» — подсказывает ситуация: слова but, luckily, if… говорят, что этого не было.",
  "examples": [
   {
    "en": "John hasn't come yet. Something must have delayed him.",
    "ru": "Джон ещё не пришёл. Должно быть, что-то его задержало."
   },
   {
    "en": "Sue couldn't have cooked dinner — she was at work all day.",
    "ru": "Не может быть, что Сью приготовила ужин: она весь день была на работе."
   },
   {
    "en": "Nobody knows how the fire started. Someone might have dropped a match.",
    "ru": "Никто не знает, как начался пожар. Возможно, кто-то уронил спичку."
   },
   {
    "en": "He could have come with us if he hadn't missed the train.",
    "ru": "Он мог бы поехать с нами, если бы не опоздал на поезд."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Догадка о прошлом: must / may / might / could / can't + *have* + V3. Могло случиться, но не случилось: could / might / would + *have* + V3.",
   "items": [
    {
     "q": "John hasn't come yet. Something must ___ him.",
     "opts": [
      {
       "t": "have delayed",
       "ok": true,
       "why": "Уверенная догадка о прошлом: must + *have* + V3."
      },
      {
       "t": "delayed",
       "why": "После модального не бывает V2. После модального о прошлом — *have* + V3."
      },
      {
       "t": "has delayed",
       "why": "После модального — всегда *have*, не has."
      }
     ],
     "retry": {
      "q": "The road is wet. It must ___ during the night.",
      "opts": [
       {
        "t": "have rained",
        "ok": true,
        "why": "Уверенная догадка о прошлом: must + *have* + V3."
       },
       {
        "t": "rained",
        "why": "После модального не бывает V2. После модального о прошлом — *have* + V3."
       },
       {
        "t": "be raining",
        "why": "*be raining* — прямо сейчас. А дождь был ночью: *have rained*."
       }
      ]
     }
    },
    {
     "q": "Sue ___ have cooked dinner — she was at work all day.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Весь день на работе — уверены, что не готовила: *can't have cooked*."
      },
      {
       "t": "must",
       "why": "*must have* — «наверняка готовила». А её не было дома: *can't*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3."
      }
     ],
     "retry": {
      "q": "They ___ have seen the eagle — it flew away before they arrived.",
      "opts": [
       {
        "t": "couldn't",
        "ok": true,
        "why": "Орёл улетел до их прихода — уверены, что не видели: *couldn't have seen*."
       },
       {
        "t": "must",
        "why": "*must have* — «наверняка видели». А орёл уже улетел: *couldn't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3."
       }
      ]
     }
    },
    {
     "q": "I don't know where my phone is. I ___ have left it on the bus.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "«Не знаю» — только возможность: *might have left*."
      },
      {
       "t": "must",
       "why": "*must have* — «наверняка». А говорящий не знает: *might*."
      },
      {
       "t": "can't",
       "why": "*can't have* — «точно не мог». А говорящий как раз предполагает: *might*."
      }
     ],
     "retry": {
      "q": "Nobody knows how the fire started. Someone ___ have dropped a match.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "«Никто не знает» — только возможность: *could have dropped*."
       },
       {
        "t": "must",
        "why": "*must have* — «наверняка». А причины никто не знает: *could*."
       },
       {
        "t": "can't",
        "why": "*can't have* — «точно не мог». А это как раз предположение: *could*."
       }
      ]
     }
    },
    {
     "q": "You were lucky! You ___ have been hurt.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "Могло случиться, но не случилось: *could have been hurt* — «ты мог пострадать»."
      },
      {
       "t": "must",
       "why": "*must have been hurt* — «наверняка пострадал». Но он не пострадал, ему повезло: *could*."
      },
      {
       "t": "can't",
       "why": "*can't have* — «не может быть, чтобы пострадал». А смысл — «мог пострадать»: *could*."
      }
     ],
     "retry": {
      "q": "Why didn't you ask me? I ___ have helped you.",
      "opts": [
       {
        "t": "would",
        "ok": true,
        "why": "Не случилось, потому что не попросили: *would have helped* — «я бы помог»."
       },
       {
        "t": "must",
        "why": "*must have helped* — «наверняка помог». Но он не помогал: *would*."
       },
       {
        "t": "can't",
        "why": "*can't have helped* — «не может быть, что помог». А смысл — «я бы помог»: *would*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Было или не было?",
   "say": "Разложи: это догадка о том, что было, или о том, что могло случиться, но не случилось?",
   "hint": "Догадка о прошлом: must / may / might / could / can't + *have* + V3. Могло случиться, но не случилось: could / might / would + *have* + V3.",
   "items": [
    {
     "cols": [
      "Догадка: так, наверное, и было",
      "Могло быть, но не случилось"
     ],
     "why": "must / may / might / can't have V3 — догадка о прошлом. could / might / would have V3 с «но», «если бы», «повезло» — не случилось.",
     "cards": [
      {
       "t": "The bus must have left early.",
       "c": 0,
       "why": "«Автобус, должно быть, ушёл раньше» — догадка."
      },
      {
       "t": "You could have been hurt!",
       "c": 1,
       "why": "«Ты мог пострадать!» — но не пострадал."
      },
      {
       "t": "She might have forgotten our meeting.",
       "c": 0,
       "why": "«Возможно, она забыла» — догадка."
      },
      {
       "t": "I would have come, but I was ill.",
       "c": 1,
       "why": "«Я бы пришёл, но болел» — не пришёл."
      },
      {
       "t": "They can't have seen us.",
       "c": 0,
       "why": "«Не может быть, что они нас видели» — догадка."
      },
      {
       "t": "We could have won the match if Tom had played.",
       "c": 1,
       "why": "«Мы могли бы выиграть, если бы…» — не выиграли."
      }
     ],
     "retry": {
      "cols": [
       "Догадка: так, наверное, и было",
       "Могло быть, но не случилось"
      ],
      "why": "must / may / might / can't have V3 — догадка о прошлом. could / might / would have V3 с «но», «если бы», «повезло» — не случилось.",
      "cards": [
       {
        "t": "He must have been tired.",
        "c": 0,
        "why": "«Он, должно быть, устал» — догадка."
       },
       {
        "t": "The boat could have sunk in that storm — we were lucky!",
        "c": 1,
        "why": "«Лодка могла затонуть — нам повезло» — не затонула."
       },
       {
        "t": "Anna may have lost her key.",
        "c": 0,
        "why": "«Возможно, Анна потеряла ключ» — догадка."
       },
       {
        "t": "I would have called you, but my phone was dead.",
        "c": 1,
        "why": "«Я бы позвонил, но телефон сел» — не позвонил."
       },
       {
        "t": "He couldn't have known about the fire.",
        "c": 0,
        "why": "«Не может быть, что он знал о пожаре» — догадка."
       },
       {
        "t": "She could have become a singer, but she chose science.",
        "c": 1,
        "why": "«Могла бы стать певицей, но выбрала науку» — не стала."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши have + третью форму глагола.",
   "hint": "Догадка о прошлом: must / may / might / could / can't + *have* + V3. Могло случиться, но не случилось: could / might / would + *have* + V3.",
   "items": [
    {
     "q": "The window is broken. Someone must ___ (throw) a ball at it.",
     "answers": [
      "have thrown"
     ],
     "why": "Догадка о прошлом: must + *have thrown* (throw — threw — thrown).",
     "wrong": [
      {
       "a": [
        "have threw"
       ],
       "why": "После have — третья форма: throw — threw — *thrown*."
      },
      {
       "a": [
        "threw",
        "throw"
       ],
       "why": "После модального о прошлом — *have* + V3. *have thrown*."
      },
      {
       "a": [
        "has thrown"
       ],
       "why": "После модального — всегда *have*."
      }
     ],
     "other": "После модального о прошлом — have + V3. Проверь третью форму неправильного глагола.",
     "retry": {
      "q": "The plants are dead. Someone must ___ (forget) to water them.",
      "answers": [
       "have forgotten"
      ],
      "why": "Догадка о прошлом: must + *have forgotten* (forget — forgot — forgotten).",
      "wrong": [
       {
        "a": [
         "have forgot"
        ],
        "why": "После have — третья форма: forget — forgot — *forgotten*."
       },
       {
        "a": [
         "forgot",
         "forget"
        ],
        "why": "После модального о прошлом — *have* + V3. *have forgotten*."
       },
       {
        "a": [
         "has forgotten"
        ],
        "why": "После модального — всегда *have*."
       }
      ],
      "other": "После модального о прошлом — have + V3. Проверь третью форму неправильного глагола."
     }
    },
    {
     "q": "Mark can't ___ (go) to the beach — his bike is still here.",
     "answers": [
      "have gone"
     ],
     "why": "Уверены, что не поехал: can't + *have gone* (go — went — gone).",
     "wrong": [
      {
       "a": [
        "have went"
       ],
       "why": "После have — третья форма: go — went — *gone*."
      },
      {
       "a": [
        "went",
        "go"
       ],
       "why": "После модального о прошлом — *have* + V3. *have gone*."
      },
      {
       "a": [
        "has gone"
       ],
       "why": "После модального — всегда *have*."
      }
     ],
     "other": "После модального о прошлом — have + V3. Проверь третью форму неправильного глагола.",
     "retry": {
      "q": "Ben can't ___ (write) this poem — he hates poetry.",
      "answers": [
       "have written"
      ],
      "why": "Уверены, что не писал: can't + *have written* (write — wrote — written).",
      "wrong": [
       {
        "a": [
         "have wrote"
        ],
        "why": "После have — третья форма: write — wrote — *written*."
       },
       {
        "a": [
         "wrote",
         "write"
        ],
        "why": "После модального о прошлом — *have* + V3. *have written*."
       },
       {
        "a": [
         "has written"
        ],
        "why": "После модального — всегда *have*."
       }
      ],
      "other": "После модального о прошлом — have + V3. Проверь третью форму неправильного глагола."
     }
    },
    {
     "q": "I'm not sure where Kate was yesterday. She may ___ (be) at the protest.",
     "answers": [
      "have been"
     ],
     "why": "Возможно, о прошлом: may + *have been*.",
     "wrong": [
      {
       "a": [
        "have was",
        "have were"
       ],
       "why": "После have — третья форма: be — was — *been*."
      },
      {
       "a": [
        "was",
        "be"
       ],
       "why": "После модального о прошлом — *have* + V3. *have been*."
      },
      {
       "a": [
        "has been"
       ],
       "why": "После модального — всегда *have*."
      }
     ],
     "other": "После модального о прошлом — have + V3. Проверь третью форму неправильного глагола.",
     "retry": {
      "q": "They're late. They might ___ (take) the wrong road.",
      "answers": [
       "have taken"
      ],
      "why": "Возможно, о прошлом: might + *have taken* (take — took — taken).",
      "wrong": [
       {
        "a": [
         "have took"
        ],
        "why": "После have — третья форма: take — took — *taken*."
       },
       {
        "a": [
         "took",
         "take"
        ],
        "why": "После модального о прошлом — *have* + V3. *have taken*."
       },
       {
        "a": [
         "has taken"
        ],
        "why": "После модального — всегда *have*."
       }
      ],
      "other": "После модального о прошлом — have + V3. Проверь третью форму неправильного глагола."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Где же Бен?",
   "hint": "Догадка о прошлом: must / may / might / could / can't + *have* + V3. Могло случиться, но не случилось: could / might / would + *have* + V3.",
   "items": [
    {
     "names": [
      "Ella",
      "Sam"
     ],
     "scene": "Класс собирается в поход. Все на месте, кроме Бена.",
     "lines": [
      {
       "who": 0,
       "t": "Ben hasn't arrived yet. Something ___ him.",
       "opts": [
        {
         "t": "must have delayed",
         "ok": true,
         "why": "Уверенная догадка о прошлом: *must have delayed*."
        },
        {
         "t": "must delayed",
         "why": "После модального не бывает V2: *must have delayed*."
        },
        {
         "t": "must has delayed",
         "why": "После модального — всегда *have*: *must have delayed*."
        }
       ]
      },
      {
       "who": 1,
       "t": "He ___ overslept — I phoned him at 7 and he was already up.",
       "opts": [
        {
         "t": "can't have",
         "ok": true,
         "why": "Он уже не спал в 7 — уверены, что не проспал: *can't have*."
        },
        {
         "t": "mustn't have",
         "why": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then he ___ missed the bus.",
       "opts": [
        {
         "t": "might have",
         "ok": true,
         "why": "Только предположение: *might have missed*."
        },
        {
         "t": "can't have",
         "why": "*can't have* — «точно не опоздал». А у нас нет доказательств, это догадка: *might have*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look, there he is! Five more minutes and we ___ without him!",
       "opts": [
        {
         "t": "would have left",
         "ok": true,
         "why": "Не уехали, потому что он успел: *would have left* — «мы бы уехали»."
        },
        {
         "t": "must have left",
         "why": "*must have left* — «наверняка уехали». Но они не уехали: *would have left*."
        },
        {
         "t": "would leave",
         "why": "Речь о том, что не случилось в прошлом: *would have left*."
        }
       ]
      }
     ],
     "why": "must / might / can't have V3 — догадки о прошлом. would / could have V3 — могло случиться, но не случилось.",
     "retry": {
      "names": [
       "Dad",
       "Lucy"
      ],
      "scene": "Папа и Люси пришли домой — торт со стола исчез.",
      "lines": [
       {
        "who": 0,
        "t": "The cake has gone! Someone ___ it.",
        "opts": [
         {
          "t": "must have eaten",
          "ok": true,
          "why": "Уверенная догадка о прошлом: *must have eaten*."
         },
         {
          "t": "must ate",
          "why": "После модального не бывает V2: *must have eaten*."
         },
         {
          "t": "must has eaten",
          "why": "После модального — всегда *have*: *must have eaten*."
         }
        ]
       },
       {
        "who": 1,
        "t": "It ___ been Max — he was at football all day.",
        "opts": [
         {
          "t": "can't have",
          "ok": true,
          "why": "Макс весь день был на футболе — уверены, что не он: *can't have*."
         },
         {
          "t": "mustn't have",
          "why": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look, crumbs on the floor! The dog ___ taken it.",
        "opts": [
         {
          "t": "might have",
          "ok": true,
          "why": "Предположение: *might have taken*."
         },
         {
          "t": "can't have",
          "why": "*can't have* — «точно не мог». А крошки на полу говорят об обратном: *might have*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Good thing he didn't find the chocolate. He ___ really ill!",
        "opts": [
         {
          "t": "could have got",
          "ok": true,
          "why": "Мог заболеть, но не заболел: *could have got*."
         },
         {
          "t": "must have got",
          "why": "*must have got* — «наверняка заболел». Но шоколад он не нашёл: *could have got*."
         },
         {
          "t": "could get",
          "why": "Речь о прошлом, которое не случилось: *could have got*."
         }
        ]
       }
      ],
      "why": "must / might / can't have V3 — догадки о прошлом. could / would have V3 — могло случиться, но не случилось."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным",
   "say": "Перепиши предложение, как подсказано. Сокращения тоже засчитаем.",
   "hint": "I'm sure … — must have V3. Perhaps — may / might have V3. I'm sure … didn't — can't have V3.",
   "items": [
    {
     "src": "I'm sure he forgot about the meeting.",
     "task": "Начни так: He must …",
     "answers": [
      "He must have forgotten about the meeting."
     ],
     "why": "Уверенная догадка: *must have forgotten*.",
     "wrong": [
      {
       "a": [
        "He must have forgot about the meeting."
       ],
       "why": "После have — третья форма: forget — forgot — *forgotten*."
      },
      {
       "a": [
        "He must forgot about the meeting.",
        "He must forget about the meeting."
       ],
       "why": "После модального о прошлом — *have* + V3. *must have forgotten*."
      }
     ],
     "other": "I'm sure … — must have V3. Perhaps — may / might have V3. I'm sure … didn't — can't have V3.",
     "retry": {
      "src": "I'm sure the bus left early.",
      "task": "Начни так: The bus must …",
      "answers": [
       "The bus must have left early."
      ],
      "why": "Уверенная догадка: *must have left*.",
      "wrong": [
       {
        "a": [
         "The bus must left early.",
         "The bus must leave early."
        ],
        "why": "После модального о прошлом — *have* + V3. *must have left*."
       },
       {
        "a": [
         "The bus must has left early."
        ],
        "why": "После модального — всегда *have*."
       }
      ],
      "other": "I'm sure … — must have V3. Perhaps — may / might have V3. I'm sure … didn't — can't have V3."
     }
    },
    {
     "src": "Perhaps they took the wrong road.",
     "task": "Начни так: They might …",
     "answers": [
      "They might have taken the wrong road."
     ],
     "why": "Возможность в прошлом: *might have taken*.",
     "wrong": [
      {
       "a": [
        "They might have took the wrong road."
       ],
       "why": "После have — третья форма: take — took — *taken*."
      },
      {
       "a": [
        "They might took the wrong road.",
        "They might take the wrong road."
       ],
       "why": "После модального о прошлом — *have* + V3. *might have taken*."
      }
     ],
     "other": "I'm sure … — must have V3. Perhaps — may / might have V3. I'm sure … didn't — can't have V3.",
     "retry": {
      "src": "Perhaps Sam lost his phone.",
      "task": "Начни так: Sam may …",
      "answers": [
       "Sam may have lost his phone."
      ],
      "why": "Возможность в прошлом: *may have lost*.",
      "wrong": [
       {
        "a": [
         "Sam may lost his phone.",
         "Sam may lose his phone."
        ],
        "why": "После модального о прошлом — *have* + V3. *may have lost*."
       },
       {
        "a": [
         "Sam may has lost his phone."
        ],
        "why": "После модального — всегда *have*."
       }
      ],
      "other": "I'm sure … — must have V3. Perhaps — may / might have V3. I'm sure … didn't — can't have V3."
     }
    },
    {
     "src": "I'm sure she didn't see us.",
     "task": "Начни так: She can't …",
     "answers": [
      "She can't have seen us.",
      "She cannot have seen us."
     ],
     "why": "Уверены, что нет: *can't have seen*.",
     "wrong": [
      {
       "a": [
        "She can't have saw us."
       ],
       "why": "После have — третья форма: see — saw — *seen*."
      },
      {
       "a": [
        "She can't saw us.",
        "She can't see us."
       ],
       "why": "После модального о прошлом — *have* + V3. *can't have seen*."
      }
     ],
     "other": "I'm sure … — must have V3. Perhaps — may / might have V3. I'm sure … didn't — can't have V3.",
     "retry": {
      "src": "I'm sure he didn't write this.",
      "task": "Начни так: He can't …",
      "answers": [
       "He can't have written this.",
       "He cannot have written this."
      ],
      "why": "Уверены, что нет: *can't have written*.",
      "wrong": [
       {
        "a": [
         "He can't have wrote this."
        ],
        "why": "После have — третья форма: write — wrote — *written*."
       },
       {
        "a": [
         "He can't wrote this.",
         "He can't write this."
        ],
        "why": "После модального о прошлом — *have* + V3. *can't have written*."
       }
      ],
      "other": "I'm sure … — must have V3. Perhaps — may / might have V3. I'm sure … didn't — can't have V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди третью форму",
   "hint": "Ищи модальный + have и отмечай глагол сразу после have. Глаголы без модального — это факты в Past Simple.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3), которые стоят после «модальный + have».",
     "text": "Yesterday the river near our school turned red. A factory must have dumped paint into it. Some fish might have died. The council can't have known about it. We could have lost all the fish!",
     "ok": [
      12,
      20,
      25,
      31
     ],
     "notes": {
      "6": "turned — Past Simple: это факт, а не догадка. Перед ним нет модального + have.",
      "11": "have — часть конструкции. Отмечать нужно V3 после него.",
      "10": "must — модальный глагол. Отмечать нужно V3 после have.",
      "12": "must have dumped — уверенная догадка.",
      "20": "might have died — возможность.",
      "25": "can't have known — уверены, что не знали (know — knew — known).",
      "31": "could have lost — могло случиться, но не случилось (lose — lost — lost)."
     },
     "why": "Модальный + have + V3: must have dumped, might have died, can't have known, could have lost. turned — просто факт в Past Simple.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3), которые стоят после «модальный + have».",
      "text": "Last night a strong wind hit our town. It must have broken the old tree in the park. The tree could have fallen on a car! Luckily, nobody was there. Someone may have called the police.",
      "ok": [
       11,
       22,
       33
      ],
      "notes": {
       "5": "hit — Past Simple: это факт, а не догадка.",
       "28": "was — Past Simple: это факт.",
       "10": "have — часть конструкции. Отмечать нужно V3 после него.",
       "11": "must have broken — уверенная догадка (break — broke — broken).",
       "22": "could have fallen — могло случиться, но не случилось (fall — fell — fallen).",
       "33": "may have called — возможность."
      },
      "why": "Модальный + have + V3: must have broken, could have fallen, may have called. hit и was — факты в Past Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Догадка о прошлом: must / may / might / could / can't + *have* + V3. Могло случиться, но не случилось: could / might / would + *have* + V3.",
   "items": [
    {
     "s": "He must went home early.",
     "bad": 2,
     "fix": [
      "have gone"
     ],
     "why": "После модального о прошлом — *have* + V3. go — went — *gone*: must have gone.",
     "wrong": [
      {
       "a": [
        "have went"
       ],
       "why": "После have — третья форма: go — went — *gone*."
      },
      {
       "a": [
        "go"
       ],
       "why": "Он уже ушёл — это прошлое: *have gone*."
      }
     ],
     "pick": {
      "1": "must стоит правильно — ошибка в глаголе после него."
     },
     "retry": {
      "s": "They must took the wrong path.",
      "bad": 2,
      "fix": [
       "have taken"
      ],
      "why": "После модального о прошлом — *have* + V3. take — took — *taken*: must have taken.",
      "wrong": [
       {
        "a": [
         "have took"
        ],
        "why": "После have — третья форма: take — took — *taken*."
       },
       {
        "a": [
         "take"
        ],
        "why": "Это уже случилось: *have taken*."
       }
      ],
      "pick": {
       "1": "must стоит правильно — ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "That mustn't have been Tom — he's in London.",
     "bad": 1,
     "fix": [
      "can't",
      "couldn't",
      "cannot"
     ],
     "why": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "must have — «наверняка был». А Том в Лондоне: *can't have*."
      }
     ],
     "pick": {
      "2": "have стоит правильно — ошибка в модальном глаголе."
     },
     "retry": {
      "s": "It mustn't have been a bear — there are no bears here.",
      "bad": 1,
      "fix": [
       "can't",
       "couldn't",
       "cannot"
      ],
      "why": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "must have — «наверняка был». А медведей тут нет: *can't have*."
       }
      ],
      "pick": {
       "2": "have стоит правильно — ошибка в модальном глаголе."
      }
     }
    },
    {
     "s": "She can't has seen the fox.",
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
       "why": "После модального — начальная форма *have*."
      }
     ],
     "pick": {
      "3": "seen — правильная V3 (see — saw — seen)."
     },
     "retry": {
      "s": "He might has missed the train.",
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
        "why": "После модального — начальная форма *have*."
       }
      ],
      "pick": {
       "3": "missed — правильная V3."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Было или не было?",
   "say": "Прочитай рассказ и реши, верны ли утверждения.",
   "hint": "could / would have V3 — не случилось. must have V3 — почти наверняка было. might / may have V3 — возможно. can't have V3 — почти наверняка не было.",
   "items": [
    {
     "q": "*Lily:* «I fell off my bike yesterday. I could have broken my arm, but I was lucky. Mum says I must have hit a stone. My brother can't have seen it — he was at home.» Верно ли это?",
     "rows": [
      {
       "s": "Lily broke her arm.",
       "ok": false,
       "why": "*could have broken* — «могла сломать», но не сломала: ей повезло.",
       "brief": "Могла, но не сломала."
      },
      {
       "s": "Lily fell off her bike.",
       "ok": true,
       "why": "I fell off — это факт, Past Simple.",
       "brief": "Это факт."
      },
      {
       "s": "Mum is almost sure Lily hit a stone.",
       "ok": true,
       "why": "*must have hit* — уверенная догадка: «наверняка наехала на камень».",
       "brief": "must have — почти уверена."
      },
      {
       "s": "Lily's brother saw the accident.",
       "ok": false,
       "why": "*can't have seen* — «не мог видеть»: он был дома.",
       "brief": "can't have — не видел."
      },
      {
       "s": "Lily is talking about the past.",
       "ok": true,
       "why": "Все глаголы — о вчерашнем дне: fell, could have broken, must have hit.",
       "brief": "Да, о вчерашнем."
      }
     ],
     "why": "could have V3 — могло случиться, но не случилось; must have V3 — почти наверняка было; can't have V3 — почти наверняка не было.",
     "retry": {
      "q": "*Jake:* «Our team lost on Saturday. We could have won if Ben had played. He must have been ill — he never misses games. The coach might have known about it.» Верно ли это?",
      "rows": [
       {
        "s": "Jake's team won the match.",
        "ok": false,
        "why": "Our team lost — команда проиграла. *could have won* — «могли выиграть», но не выиграли.",
        "brief": "Проиграли."
       },
       {
        "s": "Ben played in the match.",
        "ok": false,
        "why": "if Ben *had played* — «если бы Бен играл»: значит, он не играл.",
        "brief": "Бен не играл."
       },
       {
        "s": "Jake is almost sure Ben was ill.",
        "ok": true,
        "why": "*must have been* — уверенная догадка.",
        "brief": "must have — почти уверен."
       },
       {
        "s": "Jake is sure the coach knew about it.",
        "ok": false,
        "why": "*might have known* — только «возможно, знал».",
        "brief": "might have — только возможно."
       },
       {
        "s": "Ben usually plays in every game.",
        "ok": true,
        "why": "he never misses games — он никогда не пропускает игры.",
        "brief": "Да, не пропускает."
       }
      ],
      "why": "could have V3 — могло случиться, но не случилось; must have V3 — почти наверняка было; might have V3 — возможно."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Догадка о прошлом: must / may / might / could / can't + *have* + V3. Могло случиться, но не случилось: could / might / would + *have* + V3.",
   "items": [
    {
     "ru": "Должно быть, кто-то оставил дверь открытой.",
     "words": [
      "someone",
      "must",
      "have",
      "left",
      "the",
      "door",
      "open"
     ],
     "extra": [
      "has"
     ],
     "answer": "Someone must have left the door open.",
     "why": "Уверенная догадка: *must have left*.",
     "extraWhy": {
      "has": "После модального — всегда *have*."
     },
     "other": "Модальный + have + V3.",
     "retry": {
      "ru": "Должно быть, они заблудились.",
      "words": [
       "they",
       "must",
       "have",
       "got",
       "lost"
      ],
      "extra": [
       "has"
      ],
      "answer": "They must have got lost.",
      "why": "Уверенная догадка: *must have got lost*.",
      "extraWhy": {
       "has": "После модального — всегда *have*."
      },
      "other": "Модальный + have + V3."
     }
    },
    {
     "ru": "Не может быть, чтобы она это сказала.",
     "words": [
      "she",
      "can't",
      "have",
      "said",
      "that"
     ],
     "extra": [
      "mustn't"
     ],
     "answer": "She can't have said that.",
     "why": "Уверены, что нет: *can't have said*.",
     "extraWhy": {
      "mustn't": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3."
     },
     "other": "Модальный + have + V3.",
     "retry": {
      "ru": "Не может быть, чтобы он нас видел.",
      "words": [
       "he",
       "can't",
       "have",
       "seen",
       "us"
      ],
      "extra": [
       "mustn't"
      ],
      "answer": "He can't have seen us.",
      "why": "Уверены, что нет: *can't have seen*.",
      "extraWhy": {
       "mustn't": "*mustn't* — это запрет, а не вывод. «Не может быть, чтобы…» — *can't / couldn't have* + V3."
      },
      "other": "Модальный + have + V3."
     }
    },
    {
     "ru": "Ты мог пострадать!",
     "words": [
      "you",
      "could",
      "have",
      "been",
      "hurt"
     ],
     "extra": [
      "was"
     ],
     "answer": "You could have been hurt!",
     "why": "Могло случиться, но не случилось: *could have been hurt*.",
     "extraWhy": {
      "was": "После have — третья форма: be — was — *been*."
     },
     "other": "Модальный + have + V3.",
     "retry": {
      "ru": "Мы могли опоздать на поезд!",
      "words": [
       "we",
       "could",
       "have",
       "missed",
       "the",
       "train"
      ],
      "extra": [
       "did"
      ],
      "answer": "We could have missed the train!",
      "why": "Могло случиться, но не случилось: *could have missed*.",
      "extraWhy": {
       "did": "С модальными did не нужен: *could have missed*."
      },
      "other": "Модальный + have + V3."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Догадка о прошлом: must / may / might / could / can't + *have* + V3. Могло случиться, но не случилось: could / might / would + *have* + V3.",
   "items": [
    {
     "q": "В четырёх предложениях — догадка о том, что было. В одном — о том, что могло случиться, но не случилось. Найди его.",
     "cards": [
      {
       "t": "He must have overslept.",
       "why": "Подходит: догадка — «наверняка проспал»."
      },
      {
       "t": "She may have missed the bus.",
       "why": "Подходит: догадка — «возможно, опоздала на автобус»."
      },
      {
       "t": "They can't have heard us.",
       "why": "Подходит: догадка — «не может быть, что слышали»."
      },
      {
       "t": "You could have drowned — luckily I saw you!",
       "why": "Лишнее: «ты мог утонуть, к счастью, я тебя увидел» — не случилось.",
       "ok": true
      },
      {
       "t": "It might have rained in the night.",
       "why": "Подходит: догадка — «возможно, ночью шёл дождь»."
      }
     ],
     "why": "Догадки: must / may / might / can't have V3. Не случилось: could / would have V3 — часто с «но», «к счастью», «если бы».",
     "retry": {
      "q": "В четырёх предложениях — догадка о том, что было. В одном — о том, что могло случиться, но не случилось. Найди его.",
      "cards": [
       {
        "t": "Tom must have left already.",
        "why": "Подходит: догадка — «Том, должно быть, уже ушёл»."
       },
       {
        "t": "I would have helped, but nobody asked me.",
        "why": "Лишнее: «я бы помог, но никто не попросил» — не случилось.",
        "ok": true
       },
       {
        "t": "She might have lost her ticket.",
        "why": "Подходит: догадка — «возможно, потеряла билет»."
       },
       {
        "t": "They couldn't have known.",
        "why": "Подходит: догадка — «не могли знать»."
       },
       {
        "t": "He may have gone home.",
        "why": "Подходит: догадка — «возможно, ушёл домой»."
       }
      ],
      "why": "Догадки: must / may / might / can't have V3. Не случилось: could / would have V3 — часто с «но», «к счастью», «если бы»."
     }
    }
   ]
  }
 ]
};
