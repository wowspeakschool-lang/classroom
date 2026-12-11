/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-can-may-permission",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "can (permission/request)",
 "title": "Can I…? May I…? — просим разрешения",
 "memo": {
  "rule": "Чтобы спросить «Можно мне…?», говорим *Can I…?* или *May I…?* *May* звучит {b:вежливее и официальнее} — так обращаются к учителю, незнакомому взрослому, так пишут в правилах.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:can}\nс друзьями,\nдома",
     "{g:Can} I borrow your bike?\nМожно взять твой велосипед?"
    ],
    [
     "{b:may}\nвежливо,\nофициально",
     "{b:May} I open the window, Mrs Hill?\nМожно открыть окно, миссис Хилл?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Как ответить",
    "head": [
     "",
     "Ответ"
    ],
    "rows": [
     [
      "{g:Да}",
      "Yes, you {g:can}. / Of course.\nДа, можно. / Конечно."
     ],
     [
      "{r:Нет}",
      "Sorry, you {r:can't}.\nИзвините, нельзя."
     ]
    ]
   },
   {
    "title": "Разрешение в правилах",
    "head": [
     "Обычно",
     "Официально"
    ],
    "rows": [
     [
      "You {g:can} camp here.\nЗдесь можно ставить палатки.",
      "Visitors {b:may} camp here.\nПосетителям разрешено ставить палатки."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "May I to ask a question?",
    "good": "May I ask a question?",
    "why": "После can / may — глагол без to."
   },
   {
    "bad": "Can I using your pen?",
    "good": "Can I use your pen?",
    "why": "После can / may — глагол без -ing."
   },
   {
    "bad": "Must I go out?",
    "good": "May I go out?",
    "why": "«Можно мне выйти?» — May I…? Must I…? — «Я обязан…?»"
   }
  ],
  "remember": "*Can I…?* и *May I…?* — оба верные. Учителю, директору, незнакомому взрослому лучше {b:May I…?}",
  "note": "Строгий официальный отказ — No, you may not. В обычной речи говорят Sorry, you can't.",
  "examples": [
   {
    "en": "Can I use your phone? — Sure.",
    "ru": "Можно воспользоваться твоим телефоном? — Конечно."
   },
   {
    "en": "Excuse me, may I ask a question?",
    "ru": "Извините, можно задать вопрос?"
   },
   {
    "en": "May we take photos of the turtles? — Yes, you can.",
    "ru": "Можно нам сфотографировать черепах? — Да, можно."
   },
   {
    "en": "Visitors may use the picnic area.",
    "ru": "Посетители могут пользоваться местом для пикника."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "q": "Excuse me, may I ___ the lights off?",
     "opts": [
      {
       "t": "turn",
       "ok": true,
       "why": "May I + глагол без to: *May I turn* the lights off?"
      },
      {
       "t": "to turn",
       "why": "После can / may — глагол без to: *turn*."
      },
      {
       "t": "turning",
       "why": "После can / may — глагол без -ing: *turn*."
      }
     ],
     "retry": {
      "q": "Mum, can I ___ these old jeans to the charity shop?",
      "opts": [
       {
        "t": "take",
        "ok": true,
        "why": "Can I + глагол без to: *Can I take*…?"
       },
       {
        "t": "to take",
        "why": "После can / may — глагол без to: *take*."
       },
       {
        "t": "taking",
        "why": "После can / may — глагол без -ing: *take*."
       }
      ]
     }
    },
    {
     "q": "Excuse me, Mr Brown. ___ I leave the room for a minute?",
     "opts": [
      {
       "t": "May",
       "ok": true,
       "why": "Просим разрешения у учителя — вежливо: *May I…?*"
      },
      {
       "t": "Must",
       "why": "*Must I…?* — «Я обязан…?». А ученик просит разрешения: *May I…?*"
      },
      {
       "t": "Do",
       "why": "*Do I leave…?* — так разрешения не просят. Нужно *May I* (или Can I) + глагол."
      }
     ],
     "retry": {
      "q": "Excuse me, Ms Grant. ___ I put this poster on the wall?",
      "opts": [
       {
        "t": "May",
        "ok": true,
        "why": "Просим разрешения у учителя — вежливо: *May I…?*"
       },
       {
        "t": "Must",
        "why": "*Must I…?* — «Я обязан…?». А ученик просит разрешения: *May I…?*"
       },
       {
        "t": "Do",
        "why": "*Do I put…?* — так разрешения не просят. Нужно *May I* (или Can I) + глагол."
       }
      ]
     }
    },
    {
     "q": "— Can I take one of these leaflets about recycling? — Yes, you ___. They're free.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "Короткий ответ «да» — тем же глаголом: *Yes, you can.*"
      },
      {
       "t": "do",
       "why": "На вопрос с can отвечают тоже с can: *Yes, you can.* (do — для вопросов с do)."
      },
      {
       "t": "can't",
       "why": "*can't* — «нельзя». А брошюры бесплатные, значит, можно: *Yes, you can.*"
      }
     ],
     "retry": {
      "q": "— Can we sit on the grass? — Yes, you ___. It's dry now.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "Короткий ответ «да» — тем же глаголом: *Yes, you can.*"
       },
       {
        "t": "do",
        "why": "На вопрос с can отвечают тоже с can: *Yes, you can.* (do — для вопросов с do)."
       },
       {
        "t": "can't",
        "why": "*can't* — «нельзя». А трава сухая, значит, можно: *Yes, you can.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Кого ты спрашиваешь?",
   "say": "Разложи ситуации: где обычно говорят Can I…?, а где вежливее May I…?",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "cols": [
      "Can I…? — с друзьями, дома",
      "Лучше May I…? — вежливо, официально"
     ],
     "cards": [
      {
       "t": "Просишь у брата его наушники.",
       "c": 0,
       "why": "Брат — свой человек: *Can I borrow your headphones?*"
      },
      {
       "t": "Спрашиваешь директора, можно ли повесить плакат в холле.",
       "c": 1,
       "why": "Директор — официально: *May I put up a poster?*"
      },
      {
       "t": "Просишь у друга карандаш.",
       "c": 0,
       "why": "С другом — просто: *Can I borrow your pencil?*"
      },
      {
       "t": "Спрашиваешь у смотрителя заповедника, можно ли сфотографировать черепах.",
       "c": 1,
       "why": "Незнакомый взрослый на работе — вежливо: *May I take photos of the turtles?*"
      },
      {
       "t": "Просишь у мамы ещё печенья.",
       "c": 0,
       "why": "Дома, с мамой: *Can I have another biscuit?*"
      },
      {
       "t": "Спрашиваешь учителя, можно ли открыть окно.",
       "c": 1,
       "why": "Учитель — вежливо: *May I open the window?*"
      }
     ],
     "why": "С друзьями и родными обычно говорят *Can I…?* С учителем, директором, незнакомым взрослым вежливее *May I…?*",
     "retry": {
      "cols": [
       "Can I…? — с друзьями, дома",
       "Лучше May I…? — вежливо, официально"
      ],
      "cards": [
       {
        "t": "Просишь у сестры зарядку для телефона.",
        "c": 0,
        "why": "Сестра — своя: *Can I use your charger?*"
       },
       {
        "t": "Спрашиваешь у экскурсовода в музее, можно ли задать вопрос.",
        "c": 1,
        "why": "Экскурсовод — вежливо: *May I ask a question?*"
       },
       {
        "t": "Спрашиваешь у друга, можно ли поиграть в его игру.",
        "c": 0,
        "why": "С другом: *Can I play your game?*"
       },
       {
        "t": "Спрашиваешь у библиотекаря, можно ли взять журнал домой.",
        "c": 1,
        "why": "Библиотекарь — официально: *May I take this magazine home?*"
       },
       {
        "t": "Спрашиваешь у папы, можно ли пойти в парк.",
        "c": 0,
        "why": "Дома, с папой: *Can I go to the park?*"
       },
       {
        "t": "Спрашиваешь у учительницы, можно ли выйти из класса.",
        "c": 1,
        "why": "Учитель — вежливо: *May I leave the room?*"
       }
      ],
      "why": "С друзьями и родными обычно говорят *Can I…?* С учителем, директором, незнакомым взрослым вежливее *May I…?*"
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "say": "Впиши одно слово. Если подходят несколько — засчитаем любое верное.",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "q": "Tom: ___ I come in, Mrs Clark? Mrs Clark: Yes, of course.",
     "answers": [
      "May",
      "Can",
      "Could"
     ],
     "why": "Просим разрешения войти: *May I* (вежливо, учителю) или *Can I*.",
     "wrong": [
      {
       "a": [
        "Must"
       ],
       "why": "*Must I…?* — «Я обязан…?». А Том просит разрешения: *May I*."
      },
      {
       "a": [
        "Do"
       ],
       "why": "*Do I come in?* — так разрешения не просят: *May I* / *Can I*."
      }
     ],
     "other": "Разрешение: *Can / May I* + глагол без to и -ing. Ответ: *Yes, you can.* / *Sorry, you can't.*",
     "retry": {
      "q": "Lucy: ___ I borrow your dictionary, Mr Wood? Mr Wood: Yes, here you are.",
      "answers": [
       "May",
       "Can",
       "Could"
      ],
      "why": "Просим разрешения взять словарь: *May I* (вежливо, учителю) или *Can I*.",
      "wrong": [
       {
        "a": [
         "Must"
        ],
        "why": "*Must I…?* — «Я обязана…?». А Люси просит разрешения: *May I*."
       },
       {
        "a": [
         "Do"
        ],
        "why": "*Do I borrow…?* — так разрешения не просят: *May I* / *Can I*."
       }
      ],
      "other": "Разрешение: *Can / May I* + глагол без to и -ing. Ответ: *Yes, you can.* / *Sorry, you can't.*"
     }
    },
    {
     "q": "— Can we swim in this lake? — Yes, you ___. The water is clean now.",
     "answers": [
      "can",
      "may"
     ],
     "why": "Разрешаем — *Yes, you can.* (официально — Yes, you may.)",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "*can't* — «нельзя». А вода чистая, значит, можно: *Yes, you can.*"
      },
      {
       "a": [
        "do"
       ],
       "why": "На вопрос с can отвечают с can: *Yes, you can.*"
      }
     ],
     "other": "Разрешение: *Can / May I* + глагол без to и -ing. Ответ: *Yes, you can.* / *Sorry, you can't.*",
     "retry": {
      "q": "— Can I recycle this glass jar here? — Yes, you ___. Put it in the green bin.",
      "answers": [
       "can",
       "may"
      ],
      "why": "Разрешаем — *Yes, you can.* (официально — Yes, you may.)",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "*can't* — «нельзя». А банку как раз просят положить в зелёный бак: *Yes, you can.*"
       },
       {
        "a": [
         "do"
        ],
        "why": "На вопрос с can отвечают с can: *Yes, you can.*"
       }
      ],
      "other": "Разрешение: *Can / May I* + глагол без to и -ing. Ответ: *Yes, you can.* / *Sorry, you can't.*"
     }
    },
    {
     "q": "May I ___ (take) a photo of the waterfall?",
     "answers": [
      "take"
     ],
     "why": "После may — глагол без to: *May I take*…?",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "После can / may — глагол без to: *take*."
      },
      {
       "a": [
        "taking"
       ],
       "why": "После can / may — глагол без -ing: *take*."
      },
      {
       "a": [
        "takes",
        "took"
       ],
       "why": "После may глагол не меняется: *take*."
      }
     ],
     "other": "Разрешение: *Can / May I* + глагол без to и -ing. Ответ: *Yes, you can.* / *Sorry, you can't.*",
     "retry": {
      "q": "Can I ___ (use) your laptop for my project?",
      "answers": [
       "use"
      ],
      "why": "После can — глагол без to: *Can I use*…?",
      "wrong": [
       {
        "a": [
         "to use"
        ],
        "why": "После can / may — глагол без to: *use*."
       },
       {
        "a": [
         "using"
        ],
        "why": "После can / may — глагол без -ing: *use*."
       },
       {
        "a": [
         "uses",
         "used"
        ],
        "why": "После can глагол не меняется: *use*."
       }
      ],
      "other": "Разрешение: *Can / May I* + глагол без to и -ing. Ответ: *Yes, you can.* / *Sorry, you can't.*"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Экскурсия в заповедник",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "names": [
      "Kate",
      "Mr Green"
     ],
     "scene": "Кейт с классом приехала в заповедник. Мистер Грин — смотритель.",
     "lines": [
      {
       "who": 0,
       "t": "Excuse me, Mr Green. ___ we take photos of the birds?",
       "opts": [
        {
         "t": "May",
         "ok": true,
         "why": "Вежливая просьба о разрешении к взрослому: *May we…?*"
        },
        {
         "t": "Must",
         "why": "*Must we…?* — «Мы обязаны…?». А Кейт просит разрешения: *May we…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, you ___. But please don't use the flash.",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Разрешает: *Yes, you can.*"
        },
        {
         "t": "do",
         "why": "На вопрос с may / can отвечают с can: *Yes, you can.* do тут не подходит."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you! And ___ we feed the ducks?",
       "opts": [
        {
         "t": "can",
         "ok": true,
         "why": "Просит разрешения: *can we…?* (можно и may)."
        },
        {
         "t": "must",
         "why": "*must we…?* — «мы обязаны…?». А Кейт спрашивает, можно ли: *can we…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Sorry, you ___. Bread is bad for them.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Не разрешает: *Sorry, you can't.*"
        },
        {
         "t": "don't",
         "why": "Отказ на вопрос с can — тоже с can: *Sorry, you can't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. May I ___ one more question?",
       "opts": [
        {
         "t": "ask",
         "ok": true,
         "why": "После may — глагол без to: *May I ask*…?"
        },
        {
         "t": "to ask",
         "why": "После may — глагол без to: *ask*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Of course!"
      }
     ],
     "why": "Разрешения просят *May I / Can I…?* (с взрослым — вежливее may), отвечают *Yes, you can.* / *Sorry, you can't.*",
     "retry": {
      "names": [
       "Ben",
       "Mrs Shaw"
      ],
      "scene": "Бен пришёл в городскую библиотеку. Миссис Шоу — библиотекарь.",
      "lines": [
       {
        "who": 0,
        "t": "Excuse me. ___ I use one of the computers?",
        "opts": [
         {
          "t": "May",
          "ok": true,
          "why": "Вежливая просьба о разрешении к взрослому: *May I…?*"
         },
         {
          "t": "Must",
          "why": "*Must I…?* — «Я обязан…?». А Бен просит разрешения: *May I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, you ___. Number five is free.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Разрешает: *Yes, you can.*"
         },
         {
          "t": "do",
          "why": "На вопрос с may / can отвечают с can: *Yes, you can.* do тут не подходит."
         }
        ]
       },
       {
        "who": 0,
        "t": "Thanks. And ___ I eat my sandwich here?",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "Просит разрешения: *can I…?* (можно и may)."
         },
         {
          "t": "must",
          "why": "*must I…?* — «я обязан…?». А Бен спрашивает, можно ли: *can I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Sorry, you ___. There's a café downstairs.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Не разрешает: *Sorry, you can't.*"
         },
         {
          "t": "don't",
          "why": "Отказ на вопрос с can — тоже с can: *Sorry, you can't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "OK. May I ___ these two books home?",
        "opts": [
         {
          "t": "take",
          "ok": true,
          "why": "После may — глагол без to: *May I take*…?"
         },
         {
          "t": "to take",
          "why": "После may — глагол без to: *take*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course!"
       }
      ],
      "why": "Разрешения просят *May I / Can I…?* (с взрослым — вежливее may), отвечают *Yes, you can.* / *Sorry, you can't.*"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Спроси вежливее",
   "say": "Ты разговариваешь с учителем или незнакомым взрослым. Перепиши вопрос с May.",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "src": "Can I open the window?",
     "task": "Начни так: May I …",
     "answers": [
      "May I open the window?"
     ],
     "why": "Вежливо — *May I* + тот же глагол: May I open the window?",
     "wrong": [
      {
       "a": [
        "May I to open the window?"
       ],
       "why": "После may — глагол без to: *May I open*…"
      },
      {
       "a": [
        "May I opening the window?"
       ],
       "why": "После may — глагол без -ing: *May I open*…"
      }
     ],
     "other": "Вежливо и официально — *May I* + глагол без to.",
     "retry": {
      "src": "Can I ask you a question?",
      "task": "Начни так: May I …",
      "answers": [
       "May I ask you a question?"
      ],
      "why": "Вежливо — *May I* + тот же глагол: May I ask you a question?",
      "wrong": [
       {
        "a": [
         "May I to ask you a question?"
        ],
        "why": "После may — глагол без to: *May I ask*…"
       },
       {
        "a": [
         "May I asking you a question?"
        ],
        "why": "После may — глагол без -ing: *May I ask*…"
       }
      ],
      "other": "Вежливо и официально — *May I* + глагол без to."
     }
    },
    {
     "src": "Can we leave our bags here?",
     "task": "Начни так: May we …",
     "answers": [
      "May we leave our bags here?"
     ],
     "why": "Вежливо — *May we* + тот же глагол: May we leave our bags here?",
     "wrong": [
      {
       "a": [
        "May we to leave our bags here?"
       ],
       "why": "После may — глагол без to: *May we leave*…"
      },
      {
       "a": [
        "May we leaving our bags here?"
       ],
       "why": "После may — глагол без -ing: *May we leave*…"
      }
     ],
     "other": "Вежливо и официально — *May I* + глагол без to.",
     "retry": {
      "src": "Can we walk along this path?",
      "task": "Начни так: May we …",
      "answers": [
       "May we walk along this path?"
      ],
      "why": "Вежливо — *May we* + тот же глагол: May we walk along this path?",
      "wrong": [
       {
        "a": [
         "May we to walk along this path?"
        ],
        "why": "После may — глагол без to: *May we walk*…"
       },
       {
        "a": [
         "May we walking along this path?"
        ],
        "why": "После may — глагол без -ing: *May we walk*…"
       }
      ],
      "other": "Вежливо и официально — *May I* + глагол без to."
     }
    },
    {
     "src": "I want to use your phone. (спроси разрешения)",
     "task": "Начни так: May I …",
     "answers": [
      "May I use your phone?",
      "May I use your phone, please?"
     ],
     "why": "Просим разрешения: *May I use* your phone?",
     "wrong": [
      {
       "a": [
        "May I to use your phone?"
       ],
       "why": "После may — глагол без to: *May I use*…"
      },
      {
       "a": [
        "May I want to use your phone?"
       ],
       "why": "want не нужно: «Можно мне…?» — это уже *May I use*…"
      }
     ],
     "other": "Вежливо и официально — *May I* + глагол без to.",
     "retry": {
      "src": "I want to borrow your ruler. (спроси разрешения)",
      "task": "Начни так: May I …",
      "answers": [
       "May I borrow your ruler?",
       "May I borrow your ruler, please?"
      ],
      "why": "Просим разрешения: *May I borrow* your ruler?",
      "wrong": [
       {
        "a": [
         "May I to borrow your ruler?"
        ],
        "why": "После may — глагол без to: *May I borrow*…"
       },
       {
        "a": [
         "May I want to borrow your ruler?"
        ],
        "why": "want не нужно: «Можно мне…?» — это уже *May I borrow*…"
       }
      ],
      "other": "Вежливо и официально — *May I* + глагол без to."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "s": "May I taking a photo of the dolphins?",
     "bad": 2,
     "fix": [
      "take"
     ],
     "why": "После may — глагол без -ing: *May I take*…?",
     "wrong": [
      {
       "a": [
        "to take"
       ],
       "why": "После may — глагол без to: *take*."
      }
     ],
     "pick": {
      "0": "May здесь верно — вежливая просьба. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Can I borrowing your umbrella?",
      "bad": 2,
      "fix": [
       "borrow"
      ],
      "why": "После can — глагол без -ing: *Can I borrow*…?",
      "wrong": [
       {
        "a": [
         "to borrow"
        ],
        "why": "После can — глагол без to: *borrow*."
       }
      ],
      "pick": {
       "0": "Can здесь верно. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Mum, can I goes to the beach clean-up on Saturday?",
     "bad": 3,
     "fix": [
      "go"
     ],
     "why": "После can глагол не меняется: *can I go*.",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После can — глагол без to: *go*."
      }
     ],
     "pick": {
      "1": "can здесь верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Excuse me, may I leaves early today?",
      "bad": 4,
      "fix": [
       "leave"
      ],
      "why": "После may глагол не меняется: *may I leave*.",
      "wrong": [
       {
        "a": [
         "to leave"
        ],
        "why": "После may — глагол без to: *leave*."
       }
      ],
      "pick": {
       "2": "may здесь верно. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Can I use your bike? Yes, you do.",
     "bad": 7,
     "fix": [
      "can"
     ],
     "why": "На вопрос с can отвечают с can: *Yes, you can.*",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "Yes и can't не сочетаются. «Да, можно» — *Yes, you can.*"
      }
     ],
     "pick": {
      "2": "Вопрос составлен верно. Ошибка в ответе."
     },
     "retry": {
      "s": "May we sit here? Yes, you are.",
      "bad": 6,
      "fix": [
       "can",
       "may"
      ],
      "why": "На вопрос о разрешении отвечают с can: *Yes, you can.* (официально — Yes, you may.)",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "Yes и can't не сочетаются. «Да, можно» — *Yes, you can.*"
       }
      ],
      "pick": {
       "2": "Вопрос составлен верно. Ошибка в ответе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "q": "Правильно ли составлено каждое предложение?",
     "rows": [
      {
       "s": "May I borrow your pen?",
       "ok": true,
       "why": "Верно: May I + глагол без to.",
       "brief": "May I + глагол — верно."
      },
      {
       "s": "Can I to go home now?",
       "ok": false,
       "why": "После can to не ставят: *Can I go* home now?",
       "brief": "После can — без to."
      },
      {
       "s": "Excuse me, may I sit here?",
       "ok": true,
       "why": "Верно: вежливая просьба May I + глагол.",
       "brief": "Вежливо и верно."
      },
      {
       "s": "Can I asking you something?",
       "ok": false,
       "why": "После can — глагол без -ing: *Can I ask* you something?",
       "brief": "После can — без -ing."
      },
      {
       "s": "Visitors may camp in this area.",
       "ok": true,
       "why": "Верно: may в правилах — «разрешено».",
       "brief": "may в правилах — «разрешено»."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Can / May I + глагол без to и без -ing. may — вежливее и официальнее.",
     "retry": {
      "q": "Правильно ли составлено каждое предложение?",
      "rows": [
       {
        "s": "Can I open the door?",
        "ok": true,
        "why": "Верно: Can I + глагол без to.",
        "brief": "Can I + глагол — верно."
       },
       {
        "s": "May I to use the computer?",
        "ok": false,
        "why": "После may to не ставят: *May I use* the computer?",
        "brief": "После may — без to."
       },
       {
        "s": "May we come in, Mr Black?",
        "ok": true,
        "why": "Верно: вежливая просьба May we + глагол.",
        "brief": "Вежливо и верно."
       },
       {
        "s": "May I playing outside?",
        "ok": false,
        "why": "После may — глагол без -ing: *May I play* outside?",
        "brief": "После may — без -ing."
       },
       {
        "s": "Visitors may use the bicycles for free.",
        "ok": true,
        "why": "Верно: may в правилах — «разрешено».",
        "brief": "may в правилах — «разрешено»."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Can / May I + глагол без to и без -ing. may — вежливее и официальнее."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "ru": "Извините, можно мне взять эту брошюру?",
     "words": [
      "Excuse",
      "me",
      "may",
      "I",
      "take",
      "this",
      "leaflet"
     ],
     "answer": "Excuse me, may I take this leaflet?",
     "why": "Вежливая просьба: *may I take*…?",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После may — глагол без to."
     },
     "other": "Вопрос-разрешение: *May / Can* + I (we) + глагол без to + остальное.",
     "retry": {
      "ru": "Извините, можно нам здесь пообедать?",
      "words": [
       "Excuse",
       "me",
       "may",
       "we",
       "have",
       "lunch",
       "here"
      ],
      "answer": "Excuse me, may we have lunch here?",
      "why": "Вежливая просьба: *may we have*…?",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После may — глагол без to."
      },
      "other": "Вопрос-разрешение: *May / Can* + I (we) + глагол без to + остальное."
     }
    },
    {
     "ru": "Можно я возьму твой велосипед?",
     "words": [
      "Can",
      "I",
      "borrow",
      "your",
      "bike"
     ],
     "answer": "Can I borrow your bike?",
     "why": "Просьба к другу: *Can I borrow*…?",
     "extra": [
      "borrowing"
     ],
     "extraWhy": {
      "borrowing": "После can — глагол без -ing: borrow."
     },
     "other": "Вопрос-разрешение: *May / Can* + I (we) + глагол без to + остальное.",
     "retry": {
      "ru": "Можно я посмотрю твои фотографии?",
      "words": [
       "Can",
       "I",
       "look",
       "at",
       "your",
       "photos"
      ],
      "answer": "Can I look at your photos?",
      "why": "Просьба к другу: *Can I look at*…?",
      "extra": [
       "looking"
      ],
      "extraWhy": {
       "looking": "После can — глагол без -ing: look."
      },
      "other": "Вопрос-разрешение: *May / Can* + I (we) + глагол без to + остальное."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди разрешение",
   "say": "Нажми на все слова can, can't и may, которыми просят, дают разрешение или отказывают.",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "task": "Нажми на все can / can't / may.",
     "text": "Ann: Excuse me, may I ask a question? Can we walk in the forest? Ranger: Yes, you can. Visitors may also use the picnic area. But you can't light fires.",
     "ok": [
      3,
      8,
      17,
      19,
      27
     ],
     "notes": {
      "5": "ask — обычный глагол, после may.",
      "21": "use — обычный глагол, после may."
     },
     "why": "may I…? и Can we…? — просят разрешения; you can и visitors may — разрешают; you can't — не разрешают.",
     "retry": {
      "task": "Нажми на все can / can't / may.",
      "text": "Max: Mum, can I go to the park? Mum: Yes, you can. Max: Can I take the dog? Mum: Sorry, you can't. Max: Excuse me, Mr Hall, may I leave my bike here?",
      "ok": [
       2,
       11,
       13,
       21,
       27
      ],
      "notes": {
       "4": "go — обычный глагол, после can.",
       "29": "leave — обычный глагол, после may."
      },
      "why": "can I…?, Can I…?, may I…? — просят разрешения; you can — разрешают; you can't — отказывают."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Просим разрешения: *Can I…? / May I…?* + глагол без to и без -ing. *May* — вежливее, официальнее. Ответ: *Yes, you can.* / *Sorry, you can't.*",
   "items": [
    {
     "q": "Четыре вопроса — просьба о разрешении «Можно…?». Один — нет. Найди его.",
     "cards": [
      {
       "t": "May I come in?",
       "why": "Подходит: May I…? — «Можно войти?»"
      },
      {
       "t": "Can I borrow your pen?",
       "why": "Подходит: Can I…? — «Можно взять твою ручку?»"
      },
      {
       "t": "Must I wear a uniform?",
       "why": "Лишнее: Must I…? — «Я обязан носить форму?» Это вопрос об обязанности, а не просьба о разрешении.",
       "ok": true
      },
      {
       "t": "May we sit here?",
       "why": "Подходит: May we…? — «Можно нам здесь сесть?»"
      },
      {
       "t": "Can I use your phone?",
       "why": "Подходит: Can I…? — «Можно позвонить с твоего телефона?»"
      }
     ],
     "why": "Разрешения просят с *Can / May*. *Must I…?* — вопрос об обязанности.",
     "retry": {
      "q": "Четыре предложения — просьба или разрешение. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "May I open the window?",
        "why": "Подходит: May I…? — просьба о разрешении."
       },
       {
        "t": "Can we play in the garden?",
        "why": "Подходит: Can we…? — просьба о разрешении."
       },
       {
        "t": "Visitors may take photos.",
        "why": "Подходит: may в правилах — «разрешено»."
       },
       {
        "t": "Do I have to recycle this?",
        "why": "Лишнее: Do I have to…? — «Я обязан…?» Это вопрос об обязанности, а не о разрешении.",
        "ok": true
       },
       {
        "t": "Yes, you can.",
        "why": "Подходит: так разрешают."
       }
      ],
      "why": "Разрешения просят и дают с *can / may*. *Do I have to…?* — вопрос об обязанности."
     }
    }
   ]
  }
 ]
};
