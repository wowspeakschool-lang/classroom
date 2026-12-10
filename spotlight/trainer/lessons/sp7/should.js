/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-should",
 "grade": 7,
 "group": "10+",
 "module": "Module 1 · Lifestyles",
 "topic": "should/shouldn't",
 "title": "should / shouldn't: советы",
 "video": "10+/Shouldn't+safety and crime prevention.mp4",
 "memo": {
  "rule": "*should* — «следует, стоит, лучше бы»: так дают {g:совет}. После should — глагол {b:без to}, и should {b:не меняется}: I should, he should, they should.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "{g:should} + глагол",
     "You {g:should} lock the door.\nТебе стоит запирать дверь."
    ],
    [
     "{r:−}",
     "{r:shouldn't} + глагол\n(= should not)",
     "You {r:shouldn't} talk to strangers.\nНе стоит разговаривать с незнакомцами."
    ],
    [
     "{p:?}",
     "{p:Should} + I / we / he… + глагол?",
     "{p:Should} I call the police?\nМне вызвать полицию?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You should to call your parents.",
    "good": "You should call your parents.",
    "why": "После should — *без to*."
   },
   {
    "bad": "He shoulds be careful.",
    "good": "He should be careful.",
    "why": "should *не меняется*: никакого -s."
   },
   {
    "bad": "You don't should go there.",
    "good": "You shouldn't go there.",
    "why": "Отрицание — только *shouldn't*, без don't."
   }
  ],
  "remember": "Для всех одинаково: I / you / he / they {g:should} + глагол без to. В вопросе should — {p:на первом месте}: {p:Should} I…?",
  "examples": [
   {
    "en": "You should lock your bike outside the shop.",
    "ru": "Тебе стоит пристегнуть велосипед у магазина."
   },
   {
    "en": "Children shouldn't walk home alone in the dark.",
    "ru": "Детям не следует ходить домой одним в темноте."
   },
   {
    "en": "Should I tell my teacher about it?",
    "ru": "Мне рассказать об этом учителю?"
   },
   {
    "en": "Ann should be more careful with her phone.",
    "ru": "Анне стоит быть осторожнее с телефоном."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Совет «стоит» — should, «не стоит» — shouldn't. После should — глагол без to и без -s. В вопросе Should — первым.",
   "items": [
    {
     "q": "You ___ open the door to strangers.",
     "opts": [
      {
       "t": "shouldn't",
       "ok": true,
       "why": "Открывать дверь незнакомцам опасно — совет «не стоит»: *shouldn't*."
      },
      {
       "t": "should",
       "why": "*should* — «стоит, нужно». Но открывать дверь незнакомцам опасно — нужен совет «не стоит»: *shouldn't*."
      },
      {
       "t": "don't should",
       "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
      }
     ],
     "retry": {
      "q": "You ___ walk home alone late at night.",
      "opts": [
       {
        "t": "shouldn't",
        "ok": true,
        "why": "Ходить одному поздно вечером опасно — совет «не стоит»: *shouldn't*."
       },
       {
        "t": "should",
        "why": "*should* — «стоит, нужно». Но ходить одному ночью опасно — нужен совет «не стоит»: *shouldn't*."
       },
       {
        "t": "don't should",
        "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
       }
      ]
     }
    },
    {
     "q": "My brother should ___ his bike outside the shop.",
     "opts": [
      {
       "t": "lock",
       "ok": true,
       "why": "После *should* — глагол без to и без -s: *should lock*."
      },
      {
       "t": "to lock",
       "why": "После *should* глагол идёт *без to*. Правильно: should *lock*."
      },
      {
       "t": "locks",
       "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него. Правильно: should *lock*."
      }
     ],
     "retry": {
      "q": "Kate should ___ her password secret.",
      "opts": [
       {
        "t": "keep",
        "ok": true,
        "why": "После *should* — глагол без to и без -s: *should keep*."
       },
       {
        "t": "to keep",
        "why": "После *should* глагол идёт *без to*. Правильно: should *keep*."
       },
       {
        "t": "keeps",
        "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него. Правильно: should *keep*."
       }
      ]
     }
    },
    {
     "q": "___ I tell my parents about the strange message?",
     "opts": [
      {
       "t": "Should",
       "ok": true,
       "why": "Просим совета — вопрос начинается с *Should*: Should I tell…?"
      },
      {
       "t": "Do",
       "why": "*Do I tell…?* — вопрос о том, что человек делает обычно. А здесь просят совета: *Should I tell…?*"
      },
      {
       "t": "Am",
       "why": "*Am* с глаголом tell без -ing не сочетается. Совет спрашивают так: *Should I tell…?*"
      }
     ],
     "retry": {
      "q": "___ we call the police?",
      "opts": [
       {
        "t": "Should",
        "ok": true,
        "why": "Просим совета — вопрос начинается с *Should*: Should we call…?"
       },
       {
        "t": "Do",
        "why": "*Do we call…?* — вопрос о том, что делаем обычно. А здесь просят совета: *Should we call…?*"
       },
       {
        "t": "Are",
        "why": "*Are* с глаголом call без -ing не сочетается. Совет спрашивают так: *Should we call…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Проблема и совет",
   "say": "Подбери к каждой проблеме подходящий совет.",
   "hint": "should — что стоит сделать, shouldn't — чего делать не стоит.",
   "items": [
    {
     "pairs": [
      {
       "l": "I'm cold.",
       "r": "You should put on a jumper.",
       "why": "Холодно — стоит надеть свитер."
      },
      {
       "l": "Somebody is following me.",
       "r": "You should go into a shop and call your parents.",
       "why": "Кто-то идёт следом — стоит зайти в магазин и позвонить родителям."
      },
      {
       "l": "I feel tired all the time.",
       "r": "You should go to bed earlier.",
       "why": "Всё время усталость — стоит раньше ложиться спать."
      },
      {
       "l": "A stranger is asking for my address.",
       "r": "You shouldn't give it to him.",
       "why": "Незнакомец спрашивает адрес — не стоит его давать."
      },
      {
       "l": "My bike is outside the shop.",
       "r": "You should lock it.",
       "why": "Велосипед у магазина — стоит его пристегнуть на замок."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I'm going home late tonight.",
        "r": "You shouldn't walk alone.",
        "why": "Поздно вечером — не стоит идти одному."
       },
       {
        "l": "My sister often forgets her keys.",
        "r": "She should keep a spare key at Gran's.",
        "why": "Часто забывает ключи — стоит держать запасной у бабушки."
       },
       {
        "l": "I've got toothache.",
        "r": "You should see a dentist.",
        "why": "Болит зуб — стоит сходить к стоматологу."
       },
       {
        "l": "Someone is knocking, but I don't know who it is.",
        "r": "You shouldn't open the door.",
        "why": "Стучит незнакомец — не стоит открывать дверь."
       },
       {
        "l": "Our neighbours are on holiday.",
        "r": "We should keep an eye on their house.",
        "why": "Соседи в отъезде — стоит присмотреть за их домом."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши should или shouldn't",
   "say": "«+» — совет сделать, «−» — совет не делать. Впиши should / shouldn't и глагол. Should not тоже засчитаем.",
   "hint": "should / shouldn't + глагол без to и без -s. В вопросе should стоит перед I / we / he.",
   "items": [
    {
     "q": "You ___ (+ wear) a helmet when you ride your bike.",
     "answers": [
      "should wear"
     ],
     "why": "Совет «стоит» — *should* + глагол без to: *should wear*.",
     "wrong": [
      {
       "a": [
        "should to wear"
       ],
       "why": "После *should* глагол идёт *без to*."
      },
      {
       "a": [
        "should wears",
        "shoulds wear"
       ],
       "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него."
      },
      {
       "a": [
        "shouldn't wear",
        "should not wear"
       ],
       "why": "Здесь «+» — совет *сделать*: *should wear*."
      }
     ],
     "other": "Нужно: should + глагол.",
     "retry": {
      "q": "Tom ___ (+ lock) the front door when he goes out.",
      "answers": [
       "should lock"
      ],
      "why": "Совет «стоит» — *should* + глагол без to: *should lock*.",
      "wrong": [
       {
        "a": [
         "should to lock"
        ],
        "why": "После *should* глагол идёт *без to*."
       },
       {
        "a": [
         "should locks",
         "shoulds lock"
        ],
        "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него."
       },
       {
        "a": [
         "shouldn't lock",
         "should not lock"
        ],
        "why": "Здесь «+» — совет *сделать*: *should lock*."
       }
      ],
      "other": "Нужно: should + глагол."
     }
    },
    {
     "q": "You ___ (− leave) your bag on the seat on the bus.",
     "answers": [
      "shouldn't leave",
      "should not leave"
     ],
     "why": "Совет «не стоит» — *shouldn't* + глагол: *shouldn't leave*.",
     "wrong": [
      {
       "a": [
        "don't should leave",
        "doesn't should leave"
       ],
       "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
      },
      {
       "a": [
        "shouldn't to leave",
        "should not to leave"
       ],
       "why": "После *should* глагол идёт *без to*."
      },
      {
       "a": [
        "should leave"
       ],
       "why": "Здесь «−» — совет *не делать*: *shouldn't leave*."
      }
     ],
     "other": "Нужно: shouldn't + глагол.",
     "retry": {
      "q": "Children ___ (− play) near the road.",
      "answers": [
       "shouldn't play",
       "should not play"
      ],
      "why": "Совет «не стоит» — *shouldn't* + глагол: *shouldn't play*.",
      "wrong": [
       {
        "a": [
         "don't should play"
        ],
        "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
       },
       {
        "a": [
         "shouldn't to play",
         "should not to play"
        ],
        "why": "После *should* глагол идёт *без to*."
       },
       {
        "a": [
         "should play"
        ],
        "why": "Здесь «−» — совет *не делать*: *shouldn't play*."
       }
      ],
      "other": "Нужно: shouldn't + глагол."
     }
    },
    {
     "q": "I'm going to be late. ___ I call Mum?",
     "answers": [
      "Should",
      "Shall"
     ],
     "why": "Просим совета — вопрос с *Should*: Should I call Mum?",
     "wrong": [
      {
       "a": [
        "Do"
       ],
       "why": "*Do I call…?* — вопрос о том, что человек делает обычно. А здесь просят совета: *Should I…?*"
      },
      {
       "a": [
        "Am"
       ],
       "why": "*Am I call* — так не говорят. Совет спрашивают так: *Should I call…?*"
      }
     ],
     "other": "Просим совета — Should I…?",
     "retry": {
      "q": "It's raining. ___ I take an umbrella?",
      "answers": [
       "Should",
       "Shall"
      ],
      "why": "Просим совета — вопрос с *Should*: Should I take…?",
      "wrong": [
       {
        "a": [
         "Do"
        ],
        "why": "*Do I take…?* — вопрос о том, что человек делает обычно. А здесь просят совета: *Should I…?*"
       },
       {
        "a": [
         "Am"
        ],
        "why": "*Am I take* — так не говорят. Совет спрашивают так: *Should I take…?*"
       }
      ],
      "other": "Просим совета — Should I…?"
     }
    },
    {
     "q": "My sister ___ (+ be) more careful with her phone.",
     "answers": [
      "should be"
     ],
     "why": "Совет «стоит» — *should* + глагол без to: *should be*.",
     "wrong": [
      {
       "a": [
        "should is",
        "shoulds be"
       ],
       "why": "После should — основная форма глагола: *be*, а не is. И should не меняется: *should be*."
      },
      {
       "a": [
        "should to be"
       ],
       "why": "После *should* глагол идёт *без to*."
      },
      {
       "a": [
        "shouldn't be",
        "should not be"
       ],
       "why": "Здесь «+» — совет *сделать*: *should be*."
      }
     ],
     "other": "Нужно: should + be.",
     "retry": {
      "q": "He ___ (− be) on his phone when he crosses the street.",
      "answers": [
       "shouldn't be",
       "should not be"
      ],
      "why": "Совет «не стоит» — *shouldn't* + глагол: *shouldn't be*.",
      "wrong": [
       {
        "a": [
         "shouldn't is",
         "should not is",
         "isn't should"
        ],
        "why": "После should — основная форма глагола: *be*. Правильно: *shouldn't be*."
       },
       {
        "a": [
         "doesn't should be"
        ],
        "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
       },
       {
        "a": [
         "should be"
        ],
        "why": "Здесь «−» — совет *не делать*: *shouldn't be*."
       }
      ],
      "other": "Нужно: shouldn't + be."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первая поездка в город",
   "hint": "should / shouldn't + глагол без to. Просим совета — Should I…?",
   "items": [
    {
     "names": [
      "Kate",
      "Mum"
     ],
     "scene": "Кейт впервые едет с подругой в центр города одна, без взрослых. Мама даёт советы.",
     "lines": [
      {
       "who": 0,
       "t": "Mum, I'm going to the city centre with Ann. ___ I take my phone?",
       "opts": [
        {
         "t": "Should",
         "ok": true,
         "why": "Кейт просит совета: *Should I take…?*"
        },
        {
         "t": "Do",
         "why": "*Do I take…?* — вопрос о том, что Кейт делает обычно. А она просит совета: *Should I take…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, of course. But you ___ keep it in your back pocket.",
       "opts": [
        {
         "t": "shouldn't",
         "ok": true,
         "why": "Держать телефон в заднем кармане опасно — совет «не стоит»: *shouldn't*."
        },
        {
         "t": "should",
         "why": "*should* — «стоит». Но из заднего кармана телефон легко украсть — совет «не стоит»: *shouldn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Why not?"
      },
      {
       "who": 1,
       "t": "Someone could steal it. You should ___ it in your bag.",
       "opts": [
        {
         "t": "put",
         "ok": true,
         "why": "После *should* — глагол без to: *should put*."
        },
        {
         "t": "to put",
         "why": "После *should* глагол идёт *без to*. Правильно: should *put*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. And what if I get lost?"
      },
      {
       "who": 1,
       "t": "Then you ___ ask a police officer for help. And don't talk to strangers!",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "Совет «стоит» — *should*, для всех одинаково."
        },
        {
         "t": "shoulds",
         "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него. Правильно: you *should*."
        }
       ]
      }
     ],
     "why": "Совет просим вопросом Should I…?; даём совет — should / shouldn't + глагол без to, без -s.",
     "retry": {
      "names": [
       "Ben",
       "Dad"
      ],
      "scene": "Бен едет на велосипеде к другу на другой конец района. Папа даёт советы.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, ___ I wear my helmet? It's only ten minutes.",
        "opts": [
         {
          "t": "Should",
          "ok": true,
          "why": "Бен просит совета: *Should I wear…?*"
         },
         {
          "t": "Am",
          "why": "*Am I wear* — так не говорят. Совет спрашивают так: *Should I wear…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! You ___ always wear a helmet.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Шлем — это безопасно, совет «стоит»: *should*."
         },
         {
          "t": "shouldn't",
          "why": "*shouldn't* — «не стоит». Но шлем носить нужно всегда: *should*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And can I leave my bike outside Tom's house?"
       },
       {
        "who": 1,
        "t": "Yes, but you ___ leave it without a lock.",
        "opts": [
         {
          "t": "shouldn't",
          "ok": true,
          "why": "Оставлять велосипед без замка опасно — совет «не стоит»: *shouldn't*."
         },
         {
          "t": "don't should",
          "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
         }
        ]
       },
       {
        "who": 0,
        "t": "Fine. Anything else?"
       },
       {
        "who": 1,
        "t": "You ___ text me when you get there.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "Совет «стоит» — *should* + глагол без to: should text."
         },
         {
          "t": "should to",
          "why": "После *should* глагол идёт *без to*. Правильно: should *text*."
         }
        ]
       }
      ],
      "why": "Совет просим вопросом Should I…?; даём совет — should / shouldn't + глагол без to. Без don't."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Совет: кто + should / shouldn't + глагол. Вопрос: Should + кто + глагол?",
   "items": [
    {
     "ru": "Тебе не следует открывать дверь незнакомцам.",
     "words": [
      "you",
      "shouldn't",
      "open",
      "the",
      "door",
      "to",
      "strangers"
     ],
     "extra": [
      "don't"
     ],
     "answer": "You shouldn't open the door to strangers.",
     "why": "Совет «не стоит»: You *shouldn't* + глагол.",
     "extraWhy": {
      "don't": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
     },
     "other": "Порядок: You + shouldn't + open + …",
     "retry": {
      "ru": "Ему следует носить шлем.",
      "words": [
       "he",
       "should",
       "wear",
       "a",
       "helmet"
      ],
      "extra": [
       "wears"
      ],
      "answer": "He should wear a helmet.",
      "why": "Совет: He *should* + глагол без -s: should wear.",
      "extraWhy": {
       "wears": "*should* не меняется: никакого -s ни у should, ни у глагола после него. Нужно: should *wear*."
      },
      "other": "Порядок: He + should + wear + …"
     }
    },
    {
     "ru": "Мне взять с собой зонт?",
     "words": [
      "should",
      "I",
      "take",
      "an",
      "umbrella"
     ],
     "extra": [
      "to"
     ],
     "answer": "Should I take an umbrella?",
     "why": "Просим совета: *Should* + I + глагол?",
     "extraWhy": {
      "to": "После *should* глагол идёт *без to*."
     },
     "other": "Вопрос начинается с Should.",
     "retry": {
      "ru": "Нам вызвать полицию?",
      "words": [
       "should",
       "we",
       "call",
       "the",
       "police"
      ],
      "extra": [
       "do"
      ],
      "answer": "Should we call the police?",
      "why": "Просим совета: *Should* + we + глагол?",
      "extraWhy": {
       "do": "С should *do* не нужен: Should we call…?"
      },
      "other": "Вопрос начинается с Should."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Советы для безопасности",
   "say": "Что стоит делать, а чего не стоит? Разложи советы.",
   "hint": "Подумай, безопасно ли это. Безопасно — should, опасно — shouldn't.",
   "items": [
    {
     "cols": [
      "should — так стоит делать",
      "shouldn't — так делать не стоит"
     ],
     "why": "Полезные советы — с should, предостережения — с shouldn't.",
     "cards": [
      {
       "t": "lock the door when you go out",
       "c": 0,
       "why": "Запирать дверь — безопасно: You *should* lock the door."
      },
      {
       "t": "open the door to strangers",
       "c": 1,
       "why": "Открывать незнакомцам — опасно: You *shouldn't* open the door to strangers."
      },
      {
       "t": "keep your phone in your bag",
       "c": 0,
       "why": "Держать телефон в сумке — безопасно: You *should* keep it in your bag."
      },
      {
       "t": "walk alone in dark streets",
       "c": 1,
       "why": "Ходить одному по тёмным улицам — опасно: You *shouldn't* walk alone."
      },
      {
       "t": "tell a stranger your address",
       "c": 1,
       "why": "Говорить адрес незнакомцу — опасно: You *shouldn't* tell a stranger your address."
      },
      {
       "t": "call the police if you see a crime",
       "c": 0,
       "why": "Вызвать полицию — правильно: You *should* call the police."
      }
     ],
     "retry": {
      "cols": [
       "should — так стоит делать",
       "shouldn't — так делать не стоит"
      ],
      "why": "Полезные советы — с should, предостережения — с shouldn't.",
      "cards": [
       {
        "t": "wear a helmet on your bike",
        "c": 0,
        "why": "Шлем — это безопасно: You *should* wear a helmet."
       },
       {
        "t": "leave your bike without a lock",
        "c": 1,
        "why": "Без замка велосипед украдут: You *shouldn't* leave it without a lock."
       },
       {
        "t": "tell an adult if someone follows you",
        "c": 0,
        "why": "Сказать взрослому — правильно: You *should* tell an adult."
       },
       {
        "t": "share your password with strangers",
        "c": 1,
        "why": "Пароль — секрет: You *shouldn't* share it."
       },
       {
        "t": "go home before it gets dark",
        "c": 0,
        "why": "Вернуться засветло — безопасно: You *should* go home before it gets dark."
       },
       {
        "t": "take sweets from strangers",
        "c": 1,
        "why": "Брать что-то у незнакомцев опасно: You *shouldn't* take sweets from strangers."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи со should",
   "say": "Сокращение shouldn't и полную форму should not засчитаем одинаково.",
   "hint": "Do… → You should… ; Don't… → You shouldn't… ; вопрос — Should ставим на первое место.",
   "items": [
    {
     "src": "Lock the door!",
     "task": "Дай тот же совет со should. Начни: You …",
     "answers": [
      "You should lock the door."
     ],
     "why": "Совет: You *should* + глагол без to.",
     "wrong": [
      {
       "a": [
        "You should to lock the door."
       ],
       "why": "После *should* глагол идёт *без to*."
      },
      {
       "a": [
        "You shoulds lock the door.",
        "You should locks the door."
       ],
       "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него."
      }
     ],
     "other": "Схема: You should + lock …",
     "retry": {
      "src": "Wear a helmet!",
      "task": "Дай тот же совет со should. Начни: You …",
      "answers": [
       "You should wear a helmet."
      ],
      "why": "Совет: You *should* + глагол без to.",
      "wrong": [
       {
        "a": [
         "You should to wear a helmet."
        ],
        "why": "После *should* глагол идёт *без to*."
       },
       {
        "a": [
         "You shoulds wear a helmet.",
         "You should wears a helmet."
        ],
        "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него."
       }
      ],
      "other": "Схема: You should + wear …"
     }
    },
    {
     "src": "Don't walk home alone!",
     "task": "Дай тот же совет со shouldn't. Начни: You …",
     "answers": [
      "You shouldn't walk home alone.",
      "You should not walk home alone."
     ],
     "why": "Совет «не стоит»: You *shouldn't* + глагол.",
     "wrong": [
      {
       "a": [
        "You don't should walk home alone."
       ],
       "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
      },
      {
       "a": [
        "You shouldn't to walk home alone.",
        "You should not to walk home alone."
       ],
       "why": "После *should* глагол идёт *без to*."
      }
     ],
     "other": "Схема: You shouldn't + walk …",
     "retry": {
      "src": "Don't give your address to strangers!",
      "task": "Дай тот же совет со shouldn't. Начни: You …",
      "answers": [
       "You shouldn't give your address to strangers.",
       "You should not give your address to strangers."
      ],
      "why": "Совет «не стоит»: You *shouldn't* + глагол.",
      "wrong": [
       {
        "a": [
         "You don't should give your address to strangers."
        ],
        "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not)."
       },
       {
        "a": [
         "You shouldn't to give your address to strangers.",
         "You should not to give your address to strangers."
        ],
        "why": "После *should* глагол идёт *без to*."
       }
      ],
      "other": "Схема: You shouldn't + give …"
     }
    },
    {
     "src": "I should call the police.",
     "task": "Задай вопрос — попроси совета.",
     "answers": [
      "Should I call the police?"
     ],
     "why": "В вопросе *Should* — на первом месте: Should I call…?",
     "wrong": [
      {
       "a": [
        "Do I should call the police?"
       ],
       "why": "С should *do* не нужен: Should I call…?"
      },
      {
       "a": [
        "I should call the police?"
       ],
       "why": "В вопросе should переходит на первое место: *Should I* call…?"
      }
     ],
     "other": "Начни так: Should I …",
     "retry": {
      "src": "We should go home now.",
      "task": "Задай вопрос — попроси совета.",
      "answers": [
       "Should we go home now?"
      ],
      "why": "В вопросе *Should* — на первом месте: Should we go…?",
      "wrong": [
       {
        "a": [
         "Do we should go home now?"
        ],
        "why": "С should *do* не нужен: Should we go…?"
       },
       {
        "a": [
         "We should go home now?"
        ],
        "why": "В вопросе should переходит на первое место: *Should we* go…?"
       }
      ],
      "other": "Начни так: Should we …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Советы для горожанина",
   "hint": "Найди should / shouldn't — глагол стоит сразу после них (иногда через always).",
   "items": [
    {
     "task": "Нажми на все глаголы, которые стоят после should или shouldn't.",
     "text": "Living in a big city is fun, but you should be careful. You shouldn't leave your bag on a chair in a café. When you go out, you should lock the door. If you see something strange, you should tell an adult. And you shouldn't walk alone late at night.",
     "ok": [
      10,
      14,
      29,
      39,
      45
     ],
     "notes": {
      "10": "be — после should / shouldn't, форма без to и без -s.",
      "14": "leave — после should / shouldn't, форма без to и без -s.",
      "29": "lock — после should / shouldn't, форма без to и без -s.",
      "39": "tell — после should / shouldn't, форма без to и без -s.",
      "45": "walk — после should / shouldn't, форма без to и без -s.",
      "5": "is — обычный глагол в Present Simple, перед ним нет should.",
      "25": "go — после when you, а не после should.",
      "34": "see — после if you, а не после should.",
      "0": "Living — не после should."
     },
     "why": "После should / shouldn't стоят be, leave, lock, tell, walk — всегда без to и без -s.",
     "retry": {
      "task": "Нажми на все глаголы, которые стоят после should или shouldn't.",
      "text": "Our neighbourhood is quite safe, but Dad always says: we should be careful. We shouldn't open the door to strangers. We should keep our keys in a safe place. If a stranger asks for your address, you shouldn't give it. You should always ask for help if you feel scared.",
      "ok": [
       11,
       15,
       22,
       38,
       43
      ],
      "notes": {
       "11": "be — после should / shouldn't, форма без to и без -s.",
       "15": "open — после should / shouldn't, форма без to и без -s.",
       "22": "keep — после should / shouldn't, форма без to и без -s.",
       "38": "give — после should / shouldn't, форма без to и без -s.",
       "43": "ask — после should / shouldn't, форма без to и без -s.",
       "2": "is — обычный глагол в Present Simple, перед ним нет should.",
       "8": "says — Present Simple (Dad says), перед ним нет should.",
       "32": "asks — Present Simple (a stranger asks), перед ним нет should.",
       "48": "feel — после if you, а не после should."
      },
      "why": "После should / shouldn't стоят be, open, keep, give, ask — всегда без to и без -s. Между should и глаголом может стоять always."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: нет ли to после should, нет ли -s, нет ли don't / doesn't.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "You should to see a doctor.",
       "ok": false,
       "why": "После *should* глагол идёт *без to*. Правильно: You should *see* a doctor.",
       "brief": "Без to."
      },
      {
       "s": "She should go to bed earlier.",
       "ok": true,
       "why": "should + глагол без to и без -s. Всё верно.",
       "brief": "Всё на месте."
      },
      {
       "s": "He shoulds tidy his room.",
       "ok": false,
       "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него. Правильно: He *should* tidy his room.",
       "brief": "should без -s."
      },
      {
       "s": "Should I call you tonight?",
       "ok": true,
       "why": "Вопрос-совет: Should + I + глагол. Всё верно.",
       "brief": "Should — первым."
      },
      {
       "s": "You don't should eat so many sweets.",
       "ok": false,
       "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not). Правильно: You *shouldn't* eat so many sweets.",
       "brief": "Только shouldn't."
      }
     ],
     "why": "should + глагол без to; should не меняется; отрицание — shouldn't; в вопросе Should — первым.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "You should drink more water.",
        "ok": true,
        "why": "should + глагол без to. Всё верно.",
        "brief": "Всё на месте."
       },
       {
        "s": "We should to leave now.",
        "ok": false,
        "why": "После *should* глагол идёт *без to*. Правильно: We should *leave* now.",
        "brief": "Без to."
       },
       {
        "s": "Should she tell her teacher?",
        "ok": true,
        "why": "Вопрос-совет: Should + she + глагол без -s. Всё верно.",
        "brief": "Should — первым."
       },
       {
        "s": "Tom doesn't should play computer games all night.",
        "ok": false,
        "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not). Правильно: Tom *shouldn't* play…",
        "brief": "Только shouldn't."
       },
       {
        "s": "You shouldn't swim in the river alone.",
        "ok": true,
        "why": "shouldn't + глагол. Всё верно.",
        "brief": "Всё на месте."
       }
      ],
      "why": "should + глагол без to; отрицание — shouldn't (без doesn't); в вопросе Should — первым."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "should не меняется, а глагол после него — в основной форме: без to, без -s, без -ing.",
   "items": [
    {
     "s": "My brother shoulds wear a helmet.",
     "bad": 2,
     "fix": [
      "should"
     ],
     "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него.",
     "wrong": [
      {
       "a": [
        "shouldn't"
       ],
       "why": "По смыслу это совет «стоит» (шлем нужен). Просто убери -s: *should*."
      }
     ],
     "retry": {
      "s": "Mum shoulds buy a new lock.",
      "bad": 1,
      "fix": [
       "should"
      ],
      "why": "*should* не меняется: никакого -s ни у should, ни у глагола после него.",
      "wrong": [
       {
        "a": [
         "shouldn't"
        ],
        "why": "По смыслу это совет «стоит» (новый замок нужен). Просто убери -s: *should*."
       }
      ]
     }
    },
    {
     "s": "Kate should keeps her password secret.",
     "bad": 2,
     "fix": [
      "keep"
     ],
     "why": "После should — глагол без -s: should *keep*.",
     "wrong": [
      {
       "a": [
        "to keep"
       ],
       "why": "После *should* глагол идёт *без to*."
      },
      {
       "a": [
        "keeping"
       ],
       "why": "После should — основная форма: *keep*."
      }
     ],
     "pick": {
      "1": "*should* стоит правильно. Ошибка — в глаголе после него."
     },
     "retry": {
      "s": "Dad should checks the windows at night.",
      "bad": 2,
      "fix": [
       "check"
      ],
      "why": "После should — глагол без -s: should *check*.",
      "wrong": [
       {
        "a": [
         "to check"
        ],
        "why": "После *should* глагол идёт *без to*."
       },
       {
        "a": [
         "checking"
        ],
        "why": "После should — основная форма: *check*."
       }
      ],
      "pick": {
       "1": "*should* стоит правильно. Ошибка — в глаголе после него."
      }
     }
    },
    {
     "s": "Should I going home now?",
     "bad": 2,
     "fix": [
      "go"
     ],
     "why": "После should — основная форма глагола: Should I *go*…?",
     "wrong": [
      {
       "a": [
        "to go"
       ],
       "why": "После *should* глагол идёт *без to*."
      },
      {
       "a": [
        "goes"
       ],
       "why": "После should — основная форма, без -s: *go*."
      }
     ],
     "pick": {
      "0": "*Should* на первом месте — верно: это вопрос-совет."
     },
     "retry": {
      "s": "Should we waiting for the bus here?",
      "bad": 2,
      "fix": [
       "wait"
      ],
      "why": "После should — основная форма глагола: Should we *wait*…?",
      "wrong": [
       {
        "a": [
         "to wait"
        ],
        "why": "После *should* глагол идёт *без to*."
       },
       {
        "a": [
         "waits"
        ],
        "why": "После should — основная форма, без -s: *wait*."
       }
      ],
      "pick": {
       "0": "*Should* на первом месте — верно: это вопрос-совет."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Ищи to после should, -s, don't / doesn't.",
   "items": [
    {
     "q": "Четыре предложения составлены правильно, одно — с ошибкой. Найди его.",
     "cards": [
      {
       "t": "You should rest.",
       "why": "Подходит: составлено правильно."
      },
      {
       "t": "She should call her mum.",
       "why": "Подходит: составлено правильно."
      },
      {
       "t": "They shouldn't be late.",
       "why": "Подходит: составлено правильно."
      },
      {
       "t": "He should to study more.",
       "ok": true,
       "why": "После *should* глагол идёт *без to*. Правильно: He should *study* more."
      },
      {
       "t": "Should we wait here?",
       "why": "Подходит: составлено правильно."
      }
     ],
     "why": "should / shouldn't + глагол без to; в вопросе Should — первым.",
     "retry": {
      "q": "Четыре предложения составлены правильно, одно — с ошибкой. Найди его.",
      "cards": [
       {
        "t": "I should learn the rules.",
        "why": "Подходит: составлено правильно."
       },
       {
        "t": "You shouldn't run in the corridor.",
        "why": "Подходит: составлено правильно."
       },
       {
        "t": "Should he stay at home?",
        "why": "Подходит: составлено правильно."
       },
       {
        "t": "We don't should go there.",
        "ok": true,
        "why": "С should не нужно don't / doesn't. Отрицание — *shouldn't* (should not). Правильно: We *shouldn't* go there."
       },
       {
        "t": "She should wear a coat.",
        "why": "Подходит: составлено правильно."
       }
      ],
      "why": "Отрицание — только shouldn't; в вопросе Should — первым."
     }
    }
   ]
  }
 ]
};
