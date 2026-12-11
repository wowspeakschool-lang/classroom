/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-deduction-present",
 "grade": 10,
 "group": "10+",
 "module": "Module 4 · Earth Alert!",
 "topic": "Modal verbs (deduction)",
 "title": "Modal verbs (deduction): must be, might be, can't be",
 "memo": {
  "rule": "Когда мы *догадываемся* о том, что происходит сейчас, модальный глагол показывает, насколько мы уверены.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "{g:must}\n«должно быть»\n≈ 100% *да*",
     "There's smoke. There {g:must} be a fire.\nДым. Должно быть, пожар."
    ],
    [
     "{b:may}\n{b:might}\n{b:could}\n«возможно»\n≈ 50%",
     "Ann isn't here. She {b:might} be ill.\nЭнн нет. Может, она болеет."
    ],
    [
     "{r:can't}\n{r:couldn't}\n«не может быть»\n≈ 100% *нет*",
     "It's 30°C. You {r:can't} be cold!\nЖара. Не может быть, что тебе холодно!"
    ]
   ]
  },
  "tables": [
   {
    "title": "Что идёт после модального",
    "head": [
     "Когда",
     "Пример"
    ],
    "rows": [
     [
      "сейчас —\n{p:be}",
      "He must {p:be} at home.\nОн, должно быть, дома."
     ],
     [
      "в процессе —\n{p:be + V-ing}",
      "Listen! Someone must {p:be singing}.\nСлушай! Кто-то, наверное, поёт."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "That mustn't be a wolf.",
    "good": "That can't be a wolf.",
    "why": "mustn't — запрет. «Не может быть» — can't."
   },
   {
    "bad": "She must is at home.",
    "good": "She must be at home.",
    "why": "После модального — be."
   },
   {
    "bad": "I'm not sure. He must be in the library.",
    "good": "I'm not sure. He might be in the library.",
    "why": "Не уверен — might, а не must."
   }
  ],
  "remember": "Противоположность {g:must} («должно быть, да») — {r:can't} («не может быть»), а не mustn't. *mustn't* — это запрет.",
  "note": "О прошлом догадываются так же, только после модального — have + V3: He must *have left*. Он, должно быть, ушёл.",
  "examples": [
   {
    "en": "Look at those people with umbrellas. It must be raining.",
    "ru": "Посмотри, все с зонтами. Должно быть, идёт дождь."
   },
   {
    "en": "I'm not sure where Ben is. He might be in the library.",
    "ru": "Не знаю, где Бен. Может, он в библиотеке."
   },
   {
    "en": "That can't be a wolf — wolves don't live on this island.",
    "ru": "Не может быть, что это волк: волки не живут на этом острове."
   },
   {
    "en": "The fish are dying. The water must be polluted.",
    "ru": "Рыба гибнет. Вода, должно быть, загрязнена."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Насколько ты уверен?",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "q": "Look at all those people with umbrellas. It ___ be raining.",
     "opts": [
      {
       "t": "must",
       "ok": true,
       "why": "Все с зонтами — почти наверняка идёт дождь: *must*."
      },
      {
       "t": "can't",
       "why": "*can't* — «не может быть». А зонты говорят об обратном: *must*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*. Здесь уверены, что да: *must*."
      }
     ],
     "retry": {
      "q": "The lights are on in Ann's house. She ___ be at home.",
      "opts": [
       {
        "t": "must",
        "ok": true,
        "why": "Свет горит — почти наверняка дома: *must*."
       },
       {
        "t": "can't",
        "why": "*can't* — «не может быть». А свет горит: *must*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*. Здесь уверены, что да: *must*."
       }
      ]
     }
    },
    {
     "q": "That ___ be a wolf — wolves don't live on this island.",
     "opts": [
      {
       "t": "can't",
       "ok": true,
       "why": "Волков на острове нет — уверены, что это не волк: *can't*."
      },
      {
       "t": "must",
       "why": "*must* — «наверняка да». А волков тут нет: *can't*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
      }
     ],
     "retry": {
      "q": "Sam ___ be hungry — he's just had a huge lunch.",
      "opts": [
       {
        "t": "can't",
        "ok": true,
        "why": "Только что плотно поел — уверены, что не голоден: *can't*."
       },
       {
        "t": "must",
        "why": "*must* — «наверняка да». А он только что поел: *can't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
       }
      ]
     }
    },
    {
     "q": "I'm not sure where Ben is. He ___ be in the library.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "«Не уверен» — только возможность: *might*."
      },
      {
       "t": "must",
       "why": "*must* — «наверняка». А говорящий не уверен: *might*."
      },
      {
       "t": "can't",
       "why": "*can't* — «точно нет». А говорящий не знает: *might*."
      }
     ],
     "retry": {
      "q": "Nobody knows why the fish are dying. The water ___ be polluted.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "«Никто не знает» — только возможность: *could*."
       },
       {
        "t": "must",
        "why": "*must* — «наверняка». А причины никто не знает: *could*."
       },
       {
        "t": "can't",
        "why": "*can't* — «точно нет». А причина неизвестна: *could*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какой модальный нужен?",
   "say": "Разложи русские фразы: какой модальный глагол нужен, чтобы сказать это по-английски?",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "cols": [
      "Уверен «да» — must",
      "Возможно — may / might / could",
      "Уверен «нет» — can't"
     ],
     "why": "«Должно быть», «наверняка» — must. «Может быть», «возможно» — may / might / could. «Не может быть» — can't.",
     "cards": [
      {
       "t": "Он, должно быть, дома.",
       "c": 0,
       "why": "«Должно быть» — уверенность: He *must* be at home."
      },
      {
       "t": "Он, может быть, дома.",
       "c": 1,
       "why": "«Может быть» — возможность: He *might* be at home."
      },
      {
       "t": "Не может быть, чтобы он был дома.",
       "c": 2,
       "why": "«Не может быть» — He *can't* be at home."
      },
      {
       "t": "Наверняка она устала.",
       "c": 0,
       "why": "«Наверняка» — уверенность: She *must* be tired."
      },
      {
       "t": "Возможно, они опаздывают.",
       "c": 1,
       "why": "«Возможно» — They *may* be late."
      },
      {
       "t": "Не может быть, что это правда.",
       "c": 2,
       "why": "«Не может быть» — It *can't* be true."
      }
     ],
     "retry": {
      "cols": [
       "Уверен «да» — must",
       "Возможно — may / might / could",
       "Уверен «нет» — can't"
      ],
      "why": "«Должно быть», «наверняка» — must. «Может быть», «возможно» — may / might / could. «Не может быть» — can't.",
      "cards": [
       {
        "t": "Это, должно быть, медведь.",
        "c": 0,
        "why": "«Должно быть» — It *must* be a bear."
       },
       {
        "t": "Возможно, это лиса.",
        "c": 1,
        "why": "«Возможно» — It *might* be a fox."
       },
       {
        "t": "Не может быть, чтобы это был тигр.",
        "c": 2,
        "why": "«Не может быть» — It *can't* be a tiger."
       },
       {
        "t": "Наверняка ему холодно.",
        "c": 0,
        "why": "«Наверняка» — He *must* be cold."
       },
       {
        "t": "Может, она сейчас занята.",
        "c": 1,
        "why": "«Может» — She *could* be busy."
       },
       {
        "t": "Не может быть, что они заблудились.",
        "c": 2,
        "why": "«Не может быть» — They *can't* be lost."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши must, might или can't",
   "say": "Впиши один модальный глагол. Подумай, насколько говорящий уверен.",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "q": "Jane has been studying all night. She ___ be exhausted.",
     "answers": [
      "must"
     ],
     "why": "Учила всю ночь — почти наверняка вымоталась: *must*.",
     "wrong": [
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "*can't* — «не может быть». А после бессонной ночи — наоборот: *must*."
      },
      {
       "a": [
        "might",
        "may",
        "could"
       ],
       "why": "Здесь есть явная причина быть уверенным (учила всю ночь): *must*."
      },
      {
       "a": [
        "mustn't"
       ],
       "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
      }
     ],
     "other": "Есть явная причина быть уверенным — must; уверен, что нет — can't; не уверен — may / might / could.",
     "retry": {
      "q": "Dan has just run 20 kilometres. He ___ be tired.",
      "answers": [
       "must"
      ],
      "why": "Пробежал 20 км — почти наверняка устал: *must*.",
      "wrong": [
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "*can't* — «не может быть». А после 20 км — наоборот: *must*."
       },
       {
        "a": [
         "might",
         "may",
         "could"
        ],
        "why": "Здесь есть явная причина быть уверенным: *must*."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
       }
      ],
      "other": "Есть явная причина быть уверенным — must; уверен, что нет — can't; не уверен — may / might / could."
     }
    },
    {
     "q": "You ___ be cold — it's 30 degrees!",
     "answers": [
      "can't",
      "cannot"
     ],
     "why": "30 градусов — уверены, что не холодно: *can't*.",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
      },
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка да». А на улице жара: *can't*."
      },
      {
       "a": [
        "might",
        "may",
        "could"
       ],
       "why": "Здесь нет сомнений — жара: *can't*."
      }
     ],
     "other": "Есть явная причина быть уверенным — must; уверен, что нет — can't; не уверен — may / might / could.",
     "retry": {
      "q": "That ___ be Lisa's dog — hers is black, and this one is white.",
      "answers": [
       "can't",
       "cannot"
      ],
      "why": "У Лизы чёрная собака, а эта белая — уверены, что не её: *can't*.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
       },
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка да». А цвет не тот: *can't*."
       },
       {
        "a": [
         "might",
         "may",
         "could"
        ],
        "why": "Здесь нет сомнений — цвет не тот: *can't*."
       }
      ],
      "other": "Есть явная причина быть уверенным — must; уверен, что нет — can't; не уверен — may / might / could."
     }
    },
    {
     "q": "I don't know where the cat is. It ___ be in the garden.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "«Не знаю» — только возможность: *might / may / could*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка». А говорящий не знает: *might*."
      },
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "*can't* — «точно нет». А говорящий не знает: *might*."
      }
     ],
     "other": "Есть явная причина быть уверенным — must; уверен, что нет — can't; не уверен — may / might / could.",
     "retry": {
      "q": "I'm not sure who that man is. He ___ be the new science teacher.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "«Не уверен» — только возможность: *might / may / could*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка». А говорящий не уверен: *might*."
       },
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "*can't* — «точно нет». А говорящий не уверен: *might*."
       }
      ],
      "other": "Есть явная причина быть уверенным — must; уверен, что нет — can't; не уверен — may / might / could."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Чьи это следы?",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "names": [
      "Mia",
      "Tom"
     ],
     "scene": "Мия и Том в походе нашли огромные следы на тропинке.",
     "lines": [
      {
       "who": 0,
       "t": "Look at these huge footprints! They ___ be a bear's!",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Мия уверена — *must*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*. Мия уверена, что да: *must*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, they ___ be. There are no bears in this forest.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Медведей тут нет — Том уверен, что нет: *can't*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then whose are they?"
      },
      {
       "who": 1,
       "t": "I'm not sure. They ___ be a big dog's.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "«Не уверен» — *might*."
        },
        {
         "t": "must",
         "why": "*must* — «наверняка». А Том не уверен: *might*."
        },
        {
         "t": "can't",
         "why": "*can't* — «точно нет». А Том как раз предполагает: *might*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Listen! Something is moving in the bushes."
      },
      {
       "who": 1,
       "t": "It ___ be the dog. Let's go back to the camp!",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "Предположение, не уверенность: *could*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*. Здесь — предположение: *could*."
        }
       ]
      }
     ],
     "why": "must — уверены, что да; can't — уверены, что нет; may / might / could — возможно. mustn't — запрет, не вывод.",
     "retry": {
      "names": [
       "Kate",
       "Dad"
      ],
      "scene": "Кейт и папа смотрят на помидоры в огороде — растения вянут.",
      "lines": [
       {
        "who": 0,
        "t": "Dad, the tomato plants look terrible!"
       },
       {
        "who": 1,
        "t": "They ___ need water. It hasn't rained for weeks.",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Дождя не было неделями — папа уверен: *must*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*. Папа уверен, что да: *must*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Or maybe they're too cold?"
       },
       {
        "who": 1,
        "t": "They ___ be too cold — it's July!",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Июль — уверены, что не холодно: *can't*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look, there are holes in the leaves. Some insects ___ be eating them.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "Предположение — *might*."
         },
         {
          "t": "can't",
          "why": "*can't* — «точно нет». А дырки в листьях как раз говорят «возможно, да»: *might*."
         }
        ]
       }
      ],
      "why": "must — уверены, что да; can't — уверены, что нет; may / might / could — возможно. mustn't — запрет, не вывод."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным",
   "say": "Перепиши предложение с must, might или can't. Сокращения тоже засчитаем.",
   "hint": "I'm sure … — must. I'm sure … isn't — can't. Perhaps / Maybe — may / might / could. После модального — be.",
   "items": [
    {
     "src": "I'm sure Tom is at the eco-club meeting.",
     "task": "Начни так: Tom …",
     "answers": [
      "Tom must be at the eco-club meeting."
     ],
     "why": "I'm sure… — уверенность: *must be*.",
     "wrong": [
      {
       "a": [
        "Tom must is at the eco-club meeting."
       ],
       "why": "После модального — be, не is: *must be*."
      },
      {
       "a": [
        "Tom might be at the eco-club meeting.",
        "Tom may be at the eco-club meeting.",
        "Tom could be at the eco-club meeting."
       ],
       "why": "might / may / could — только возможность. А I'm sure — уверенность: *must*."
      }
     ],
     "other": "I'm sure … — must. I'm sure … isn't — can't. Perhaps / Maybe — may / might / could. После модального — be.",
     "retry": {
      "src": "I'm sure they are tired after the hike.",
      "task": "Начни так: They …",
      "answers": [
       "They must be tired after the hike."
      ],
      "why": "I'm sure… — уверенность: *must be*.",
      "wrong": [
       {
        "a": [
         "They must are tired after the hike."
        ],
        "why": "После модального — be, не are: *must be*."
       },
       {
        "a": [
         "They might be tired after the hike.",
         "They may be tired after the hike.",
         "They could be tired after the hike."
        ],
        "why": "might / may / could — только возможность. А I'm sure — уверенность: *must*."
       }
      ],
      "other": "I'm sure … — must. I'm sure … isn't — can't. Perhaps / Maybe — may / might / could. После модального — be."
     }
    },
    {
     "src": "Perhaps the river is polluted.",
     "task": "Начни так: The river …",
     "answers": [
      "The river might be polluted.",
      "The river may be polluted.",
      "The river could be polluted."
     ],
     "why": "Perhaps — возможность: *might / may / could be*.",
     "wrong": [
      {
       "a": [
        "The river must be polluted."
       ],
       "why": "*must* — уверенность. А perhaps — «возможно»: *might be*."
      },
      {
       "a": [
        "The river might is polluted.",
        "The river may is polluted."
       ],
       "why": "После модального — be, не is."
      }
     ],
     "other": "I'm sure … — must. I'm sure … isn't — can't. Perhaps / Maybe — may / might / could. После модального — be.",
     "retry": {
      "src": "Maybe Sarah is working today.",
      "task": "Начни так: Sarah …",
      "answers": [
       "Sarah might be working today.",
       "Sarah may be working today.",
       "Sarah could be working today."
      ],
      "why": "Maybe — возможность: *might / may / could be working*.",
      "wrong": [
       {
        "a": [
         "Sarah must be working today."
        ],
        "why": "*must* — уверенность. А maybe — «может быть»: *might be working*."
       },
       {
        "a": [
         "Sarah might working today.",
         "Sarah may working today."
        ],
        "why": "Нужно be перед -ing: *might be working*."
       }
      ],
      "other": "I'm sure … — must. I'm sure … isn't — can't. Perhaps / Maybe — may / might / could. После модального — be."
     }
    },
    {
     "src": "I'm sure that isn't true.",
     "task": "Начни так: That …",
     "answers": [
      "That can't be true.",
      "That cannot be true."
     ],
     "why": "Уверены, что нет — *can't be*.",
     "wrong": [
      {
       "a": [
        "That mustn't be true.",
        "That must not be true."
       ],
       "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
      },
      {
       "a": [
        "That might not be true."
       ],
       "why": "might not — «возможно, нет». А I'm sure — уверенность: *can't*."
      }
     ],
     "other": "I'm sure … — must. I'm sure … isn't — can't. Perhaps / Maybe — may / might / could. После модального — be.",
     "retry": {
      "src": "I'm sure this isn't the right path.",
      "task": "Начни так: This …",
      "answers": [
       "This can't be the right path.",
       "This cannot be the right path."
      ],
      "why": "Уверены, что нет — *can't be*.",
      "wrong": [
       {
        "a": [
         "This mustn't be the right path.",
         "This must not be the right path."
        ],
        "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
       },
       {
        "a": [
         "This might not be the right path."
        ],
        "why": "might not — «возможно, нет». А I'm sure — уверенность: *can't*."
       }
      ],
      "other": "I'm sure … — must. I'm sure … isn't — can't. Perhaps / Maybe — may / might / could. После модального — be."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Сделай вывод",
   "say": "Соедини факт и логичный вывод из него.",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "pairs": [
      {
       "l": "There's smoke over the forest.",
       "r": "There must be a fire.",
       "why": "Дым — почти наверняка пожар: must."
      },
      {
       "l": "Mike has just eaten three pizzas.",
       "r": "He can't be hungry.",
       "why": "Только что съел три пиццы — точно не голоден: can't."
      },
      {
       "l": "Ann isn't at school, and nobody knows why.",
       "r": "She might be ill.",
       "why": "Причина неизвестна — только возможность: might."
      },
      {
       "l": "Everyone is wearing coats and scarves.",
       "r": "It must be cold outside.",
       "why": "Все в пальто и шарфах — почти наверняка холодно: must."
      },
      {
       "l": "Jack has lived in Spain for ten years.",
       "r": "He must speak Spanish well.",
       "why": "Десять лет в Испании — почти наверняка хорошо говорит: must."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The ground is covered in snow.",
        "r": "It must be winter.",
        "why": "Всё в снегу — почти наверняка зима: must."
       },
       {
        "l": "Lucy has only just woken up.",
        "r": "She can't be tired.",
        "why": "Только проснулась — точно не устала: can't."
       },
       {
        "l": "Dan's light is off, but it's only 8 pm.",
        "r": "He might be out.",
        "why": "Света нет, но причина неизвестна — возможно, ушёл: might."
       },
       {
        "l": "The fish in the lake are dying.",
        "r": "The water must be polluted.",
        "why": "Рыба гибнет — почти наверняка вода грязная: must."
       },
       {
        "l": "Emma works as a vet.",
        "r": "She must love animals.",
        "why": "Ветеринар — почти наверняка любит животных: must."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка.",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "s": "That mustn't be Tom's car — he hasn't got a car.",
     "bad": 1,
     "fix": [
      "can't",
      "cannot"
     ],
     "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "must — «наверняка да». А у Тома нет машины: *can't*."
      }
     ],
     "pick": {
      "0": "That стоит правильно — ошибка в модальном глаголе."
     },
     "retry": {
      "s": "It mustn't be true — I saw him five minutes ago!",
      "bad": 1,
      "fix": [
       "can't",
       "cannot"
      ],
      "why": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "must — «наверняка да». А его только что видели: *can't*."
       }
      ],
      "pick": {
       "0": "It стоит правильно — ошибка в модальном глаголе."
      }
     }
    },
    {
     "s": "She must is at home — her lights are on.",
     "bad": 2,
     "fix": [
      "be"
     ],
     "why": "После модального — начальная форма: *must be*.",
     "wrong": [
      {
       "a": [
        "being",
        "to be"
       ],
       "why": "После модального — просто *be*."
      }
     ],
     "pick": {
      "1": "must стоит правильно: свет горит — она наверняка дома."
     },
     "retry": {
      "s": "Dad must is tired after work.",
      "bad": 2,
      "fix": [
       "be"
      ],
      "why": "После модального — начальная форма: *must be*.",
      "wrong": [
       {
        "a": [
         "being",
         "to be"
        ],
        "why": "После модального — просто *be*."
       }
      ],
      "pick": {
       "1": "must стоит правильно: после работы он наверняка устал."
      }
     }
    },
    {
     "s": "Listen! Somebody must singing next door.",
     "bad": 3,
     "fix": [
      "be singing"
     ],
     "why": "Прямо сейчас — must + *be* + V-ing: must be singing.",
     "wrong": [
      {
       "a": [
        "sings",
        "sing"
       ],
       "why": "Пение идёт прямо сейчас: *be singing*."
      }
     ],
     "pick": {
      "2": "must стоит правильно — ошибка в глаголе после него."
     },
     "retry": {
      "s": "Look! The children must playing in the snow.",
      "bad": 4,
      "fix": [
       "be playing"
      ],
      "why": "Прямо сейчас — must + *be* + V-ing: must be playing.",
      "wrong": [
       {
        "a": [
         "play",
         "plays"
        ],
        "why": "Игра идёт прямо сейчас: *be playing*."
       }
      ],
      "pick": {
       "3": "must стоит правильно — ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли понят смысл?",
   "say": "Верно ли переведено каждое предложение?",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "q": "Верно ли передан смысл?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "He must be at home. — Я уверен, что он дома.",
       "ok": true,
       "why": "must — уверенность: «наверняка дома». Верно.",
       "brief": "must — уверен, что да."
      },
      {
       "s": "He might be at home. — Я уверен, что он дома.",
       "ok": false,
       "why": "might — только возможность: «может быть, дома».",
       "brief": "might — «может быть»."
      },
      {
       "s": "He can't be at home. — Я уверен, что его нет дома.",
       "ok": true,
       "why": "can't — уверены, что нет. Верно.",
       "brief": "can't — уверен, что нет."
      },
      {
       "s": "He mustn't be at home. — Наверное, его нет дома.",
       "ok": false,
       "why": "mustn't — запрет: «ему нельзя быть дома». Для вывода «нет» нужен can't.",
       "brief": "mustn't — запрет."
      },
      {
       "s": "He could be at home. — Возможно, он дома.",
       "ok": true,
       "why": "could — возможность. Верно.",
       "brief": "could — «возможно»."
      }
     ],
     "why": "must — уверен, что да; can't — уверен, что нет; may / might / could — возможно; mustn't — запрет.",
     "retry": {
      "q": "Верно ли передан смысл?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "She may be ill. — Возможно, она болеет.",
        "ok": true,
        "why": "may — возможность. Верно.",
        "brief": "may — «возможно»."
       },
       {
        "s": "She must be ill. — Может быть, она болеет.",
        "ok": false,
        "why": "must — уверенность: «она, должно быть, болеет».",
        "brief": "must — «должно быть»."
       },
       {
        "s": "She can't be ill. — Не может быть, что она болеет.",
        "ok": true,
        "why": "can't — уверены, что нет. Верно.",
        "brief": "can't — «не может быть»."
       },
       {
        "s": "She mustn't be ill. — Не может быть, что она болеет.",
        "ok": false,
        "why": "mustn't — запрет. «Не может быть» — can't.",
        "brief": "mustn't — запрет."
       },
       {
        "s": "She might be sleeping. — Может, она спит.",
        "ok": true,
        "why": "might + be + V-ing — возможно, прямо сейчас. Верно.",
        "brief": "might — «может»."
       }
      ],
      "why": "must — уверен, что да; can't — уверен, что нет; may / might / could — возможно; mustn't — запрет."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Уверен, что да — *must*. Не уверен, возможно — *may / might / could*. Уверен, что нет — *can't* (не mustn't!). После них — be или be + V-ing.",
   "items": [
    {
     "ru": "Он, должно быть, очень голоден.",
     "words": [
      "he",
      "must",
      "be",
      "very",
      "hungry"
     ],
     "extra": [
      "is"
     ],
     "answer": "He must be very hungry.",
     "why": "Уверенность: *must be*.",
     "extraWhy": {
      "is": "После модального — be, а не is."
     },
     "other": "Модальный, потом be (или be + V-ing).",
     "retry": {
      "ru": "Она, должно быть, очень гордится.",
      "words": [
       "she",
       "must",
       "be",
       "really",
       "proud"
      ],
      "extra": [
       "is"
      ],
      "answer": "She must be really proud.",
      "why": "Уверенность: *must be*.",
      "extraWhy": {
       "is": "После модального — be, а не is."
      },
      "other": "Модальный, потом be (или be + V-ing)."
     }
    },
    {
     "ru": "Не может быть, чтобы это был волк.",
     "words": [
      "that",
      "can't",
      "be",
      "a",
      "wolf"
     ],
     "extra": [
      "mustn't"
     ],
     "answer": "That can't be a wolf.",
     "why": "Уверены, что нет: *can't be*.",
     "extraWhy": {
      "mustn't": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
     },
     "other": "Модальный, потом be (или be + V-ing).",
     "retry": {
      "ru": "Не может быть, чтобы это был правильный ответ.",
      "words": [
       "this",
       "can't",
       "be",
       "the",
       "right",
       "answer"
      ],
      "extra": [
       "mustn't"
      ],
      "answer": "This can't be the right answer.",
      "why": "Уверены, что нет: *can't be*.",
      "extraWhy": {
       "mustn't": "*mustn't* — это запрет («нельзя»), а не вывод. «Не может быть» — *can't*."
      },
      "other": "Модальный, потом be (или be + V-ing)."
     }
    },
    {
     "ru": "Возможно, они сейчас кормят птиц.",
     "words": [
      "they",
      "might",
      "be",
      "feeding",
      "the",
      "birds",
      "now"
     ],
     "extra": [
      "feed"
     ],
     "answer": "They might be feeding the birds now.",
     "why": "Возможно, прямо сейчас: *might be feeding*.",
     "extraWhy": {
      "feed": "Прямо сейчас — be + V-ing: *be feeding*."
     },
     "other": "Модальный, потом be (или be + V-ing).",
     "alt": [
      "Now they might be feeding the birds."
     ],
     "retry": {
      "ru": "Может быть, он ждёт нас на улице.",
      "words": [
       "he",
       "could",
       "be",
       "waiting",
       "for",
       "us",
       "outside"
      ],
      "extra": [
       "waits"
      ],
      "answer": "He could be waiting for us outside.",
      "why": "Возможно, прямо сейчас: *could be waiting*.",
      "extraWhy": {
       "waits": "Прямо сейчас — be + V-ing: *be waiting*."
      },
      "other": "Модальный, потом be (или be + V-ing)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "must, may, might, could, can't — вывод (насколько мы уверены). mustn't — запрет.",
   "items": [
    {
     "q": "Четыре предложения — догадки о том, что сейчас. Одно — нет. Найди его.",
     "cards": [
      {
       "t": "He must be tired.",
       "why": "Подходит: must — уверенный вывод."
      },
      {
       "t": "She might be ill.",
       "why": "Подходит: might — возможность."
      },
      {
       "t": "It can't be true.",
       "why": "Подходит: can't — уверенность, что нет."
      },
      {
       "t": "You mustn't touch it.",
       "why": "Лишнее: mustn't — запрет «нельзя трогать», а не догадка.",
       "ok": true
      },
      {
       "t": "They could be lost.",
       "why": "Подходит: could — возможность."
      }
     ],
     "why": "Догадки — must, may / might / could, can't. mustn't — запрет.",
     "retry": {
      "q": "Четыре предложения — догадки о том, что сейчас. Одно — нет. Найди его.",
      "cards": [
       {
        "t": "That must be Ann.",
        "why": "Подходит: must — уверенный вывод."
       },
       {
        "t": "He may be busy.",
        "why": "Подходит: may — возможность."
       },
       {
        "t": "You mustn't park here.",
        "why": "Лишнее: mustn't — запрет «здесь нельзя парковаться», а не догадка.",
        "ok": true
       },
       {
        "t": "It can't be a bear.",
        "why": "Подходит: can't — уверенность, что нет."
       },
       {
        "t": "She could be right.",
        "why": "Подходит: could — возможность."
       }
      ],
      "why": "Догадки — must, may / might / could, can't. mustn't — запрет."
     }
    }
   ]
  }
 ]
};
