/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-modals-deduction",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Modal verbs (deduction)",
 "title": "It must be a fake! — must, might, can't: выводы о настоящем",
 "memo": {
  "rule": "Делаем вывод по подсказкам о том, что *сейчас*? {g:must} — «наверняка» (уверены, что да). {p:may / might / could} — «может быть» (не уверены). {r:can't / couldn't} — «не может быть» (уверены, что нет). После них — глагол в начальной форме, без to.",
  "table": {
   "head": [
    "",
    "Значит",
    "Пример"
   ],
   "rows": [
    [
     "{g:must}",
     "*наверняка*, должно быть\n(~100% да)",
     "The lights are on. They {g:must} {b:be} at home.\nСвет горит. Они наверняка дома."
    ],
    [
     "{p:may}\n{p:might}\n{p:could}",
     "*может быть*, возможно\n(не уверены)",
     "It {p:might} {b:be} a fox, or it {p:could} {b:be} a dog.\nМожет, это лиса, а может, собака."
    ],
    [
     "{r:can't}\n{r:couldn't}",
     "*не может быть*\n(~100% нет)",
     "That {r:can't} {b:be} a ghost! Ghosts don't exist.\nЭто не может быть привидение! Их не бывает."
    ]
   ]
  },
  "tables": [
   {
    "title": "«Может, нет» или «точно нет»?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:might not}\n{p:may not}",
      "He {p:might not} {b:know} about it.\nМожет, он об этом и не знает."
     ],
     [
      "{r:can't}",
      "He {r:can't} {b:know} about it — nobody told him.\nОн не может об этом знать — ему никто не сказал."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "It must to be a fake.",
    "good": "It must be a fake.",
    "why": "После must, might, can't — глагол без *to*."
   },
   {
    "bad": "That mustn't be a UFO — it's a plane.",
    "good": "That can't be a UFO — it's a plane.",
    "why": "«Не может быть» — *can't*. *mustn't* значит «нельзя»."
   },
   {
    "bad": "She might is at home.",
    "good": "She might be at home.",
    "why": "После might — *be*, а не is."
   }
  ],
  "remember": "Уверены, что да, — {g:must}. Уверены, что нет, — {r:can't}. Не уверены — {p:may / might / could}. После всех — глагол в начальной форме: must *be*, might *know*.",
  "note": "*couldn't* значит то же, что can't: That couldn't be true. *may not / might not* — «может, и нет»: тут мы не уверены.",
  "examples": [
   {
    "en": "Look at those footprints! They must be from a very big animal.",
    "ru": "Посмотри на эти следы! Они наверняка от очень большого животного."
   },
   {
    "en": "This photo might be a fake. I'm not sure.",
    "ru": "Это фото, может быть, подделка. Я не уверен."
   },
   {
    "en": "That can't be the Loch Ness monster — it's just a log!",
    "ru": "Это не может быть Лох-Несское чудовище — это просто бревно!"
   },
   {
    "en": "Somebody is knocking. It could be Grandma.",
    "ru": "Кто-то стучит. Может, это бабушка."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Улики и выводы",
   "say": "Соедини подсказку и вывод.",
   "hint": "Подсказка «точно да» — *must*. «Не знаю точно» — *might / could*. «Точно нет» — *can't*.",
   "items": [
    {
     "pairs": [
      {
       "l": "The lights are off and nobody answers the door.",
       "r": "They must be out.",
       "why": "Свет выключен, никто не открывает — наверняка их нет дома."
      },
      {
       "l": "Tom is in Paris this week.",
       "r": "That can't be Tom over there.",
       "why": "Том в Париже — значит, это не может быть он."
      },
      {
       "l": "There's a strange noise in the attic, but I'm not sure what it is.",
       "r": "It might be a mouse.",
       "why": "Не уверены — может быть, это мышь."
      },
      {
       "l": "This painting is very old and the museum paid millions for it.",
       "r": "It must be very valuable.",
       "why": "Очень старая и стоила миллионы — наверняка очень ценная."
      },
      {
       "l": "Ann isn't in her room. I don't know where she is.",
       "r": "She could be in the garden.",
       "why": "Не знаем — может быть, она в саду."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Mia has been running for an hour.",
        "r": "She must be tired.",
        "why": "Бегала целый час — наверняка устала."
       },
       {
        "l": "Ben has just eaten a huge pizza.",
        "r": "He can't be hungry.",
        "why": "Только что съел огромную пиццу — не может быть, что голоден."
       },
       {
        "l": "I can hear footsteps upstairs.",
        "r": "It could be Dad.",
        "why": "Слышны шаги — может быть, это папа."
       },
       {
        "l": "Kate's phone is ringing, but she isn't answering.",
        "r": "She might be in the shower.",
        "why": "Не отвечает — может быть, она в душе."
       },
       {
        "l": "This ring is made of plastic.",
        "r": "It can't be real gold.",
        "why": "Кольцо из пластика — не может быть, что это золото."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши must, might или can't",
   "say": "Впиши must, might (may, could) или can't. Подсказка — в самом предложении.",
   "hint": "Ищи подсказку: *I'm sure* / всё ясно — *must*. *I'm not sure*, *I don't know* — *might, may, could*. Это невозможно — *can't*.",
   "items": [
    {
     "q": "Jack has been walking in the mountains all day. I'm sure he ___ be very tired.",
     "answers": [
      "must"
     ],
     "why": "*I'm sure* — уверены, что да: *must* be tired.",
     "wrong": [
      {
       "a": [
        "might"
       ],
       "why": "*might* — «может быть». А тут мы уверены (I'm sure): *must*."
      },
      {
       "a": [
        "can't"
       ],
       "why": "*can't* — «не может быть». А мы уверены, что да: *must*."
      },
      {
       "a": [
        "must to"
       ],
       "why": "После must, might, can't — глагол в начальной форме, без to."
      }
     ],
     "other": "Уверены, что да, — *must*.",
     "retry": {
      "q": "Every light in the castle is on. I'm sure somebody ___ be inside.",
      "answers": [
       "must"
      ],
      "why": "*I'm sure* — уверены, что да: somebody *must* be inside.",
      "wrong": [
       {
        "a": [
         "might"
        ],
        "why": "*might* — «может быть». А тут мы уверены (I'm sure): *must*."
       },
       {
        "a": [
         "can't"
        ],
        "why": "*can't* — «не может быть». А мы уверены, что да: *must*."
       },
       {
        "a": [
         "must to"
        ],
        "why": "После must, might, can't — глагол в начальной форме, без to."
       }
      ],
      "other": "Уверены, что да, — *must*."
     }
    },
    {
     "q": "I'm not sure where Lucy is. She ___ be at the library.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "*I'm not sure* — не уверены: *might* (или may, could) be.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка». А тут мы не уверены (I'm not sure): *might*."
      },
      {
       "a": [
        "can't",
        "cannot"
       ],
       "why": "*can't* — «не может быть». А мы просто не уверены: *might*."
      },
      {
       "a": [
        "might to"
       ],
       "why": "После must, might, can't — глагол в начальной форме, без to."
      }
     ],
     "other": "Не уверены — *might, may* или *could*.",
     "retry": {
      "q": "I don't know who is at the door. It ___ be the postman.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "*I don't know* — не уверены: *might* (или may, could) be.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка». А тут мы не знаем точно: *might*."
       },
       {
        "a": [
         "can't",
         "cannot"
        ],
        "why": "*can't* — «не может быть». А мы просто не знаем: *might*."
       },
       {
        "a": [
         "might to"
        ],
        "why": "После must, might, can't — глагол в начальной форме, без to."
       }
      ],
      "other": "Не уверены — *might, may* или *could*."
     }
    },
    {
     "q": "That ___ be Tom on the phone — he's on a plane right now!",
     "answers": [
      "can't",
      "cannot",
      "couldn't"
     ],
     "why": "Том в самолёте — это невозможно: *can't* be.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка да». А тут это невозможно: *can't*."
      },
      {
       "a": [
        "might"
       ],
       "why": "*might* — «может быть». А тут мы уверены, что нет: *can't*."
      },
      {
       "a": [
        "mustn't"
       ],
       "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
      }
     ],
     "other": "Уверены, что нет, — *can't*.",
     "retry": {
      "q": "This ___ be a real dinosaur bone — it's made of plastic!",
      "answers": [
       "can't",
       "cannot",
       "couldn't"
      ],
      "why": "Кость из пластика — это невозможно: *can't* be real.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка да». А тут это невозможно: *can't*."
       },
       {
        "a": [
         "might"
        ],
        "why": "*might* — «может быть». А тут мы уверены, что нет: *can't*."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
       }
      ],
      "other": "Уверены, что нет, — *can't*."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Насколько ты уверен?",
   "say": "Разложи выводы по столбикам.",
   "hint": "*must* — уверен, что да. *may / might / could* — не уверен. *can't / couldn't* — уверен, что нет.",
   "items": [
    {
     "cols": [
      "Точно да: must",
      "Может быть: may / might / could",
      "Точно нет: can't / couldn't"
     ],
     "cards": [
      {
       "t": "It must be a fake.",
       "c": 0,
       "why": "*must* — «наверняка подделка»: уверены, что да."
      },
      {
       "t": "It might be true.",
       "c": 1,
       "why": "*might* — «может, правда»: не уверены."
      },
      {
       "t": "That can't be a UFO.",
       "c": 2,
       "why": "*can't* — «не может быть НЛО»: уверены, что нет."
      },
      {
       "t": "She could be at home.",
       "c": 1,
       "why": "*could* — «может, она дома»: не уверены."
      },
      {
       "t": "He must know the answer.",
       "c": 0,
       "why": "*must* — «наверняка знает»: уверены, что да."
      },
      {
       "t": "They couldn't be twins.",
       "c": 2,
       "why": "*couldn't* — «не могут быть близнецами»: уверены, что нет."
      }
     ],
     "why": "*must* — точно да, *may / might / could* — может быть, *can't / couldn't* — точно нет.",
     "retry": {
      "cols": [
       "Точно да: must",
       "Может быть: may / might / could",
       "Точно нет: can't / couldn't"
      ],
      "cards": [
       {
        "t": "This must be the castle from the photo.",
        "c": 0,
        "why": "*must* — «наверняка тот самый замок»: уверены, что да."
       },
       {
        "t": "The noise may be the wind.",
        "c": 1,
        "why": "*may* — «может, это ветер»: не уверены."
       },
       {
        "t": "That can't be Nessie.",
        "c": 2,
        "why": "*can't* — «не может быть Несси»: уверены, что нет."
       },
       {
        "t": "He might be asleep.",
        "c": 1,
        "why": "*might* — «может, он спит»: не уверены."
       },
       {
        "t": "You must be Kate's brother.",
        "c": 0,
        "why": "*must* — «ты, наверное, брат Кейт»: уверены, что да."
       },
       {
        "t": "It couldn't be true.",
        "c": 2,
        "why": "*couldn't* — «не может быть правдой»: уверены, что нет."
       }
      ],
      "why": "*must* — точно да, *may / might / could* — может быть, *can't / couldn't* — точно нет."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери вывод",
   "hint": "Уверены, что да, — *must*. Не уверены — *might / could*. Уверены, что нет, — *can't* (не mustn't!). Потом — глагол без to.",
   "items": [
    {
     "q": "Everybody outside is wearing a coat and a hat. It ___ cold.",
     "opts": [
      {
       "t": "must be",
       "ok": true,
       "why": "Все в куртках и шапках — наверняка холодно: *must be*."
      },
      {
       "t": "can't be",
       "why": "*can't* — «не может быть». А все подсказки говорят «да»: *must be*."
      },
      {
       "t": "must to be",
       "why": "После must, might, can't — глагол в начальной форме, без to."
      }
     ],
     "retry": {
      "q": "Grandpa is smiling and singing. He ___ happy.",
      "opts": [
       {
        "t": "must be",
        "ok": true,
        "why": "Улыбается и поёт — наверняка счастлив: *must be*."
       },
       {
        "t": "can't be",
        "why": "*can't* — «не может быть». А все подсказки говорят «да»: *must be*."
       },
       {
        "t": "must is",
        "why": "После must — начальная форма: *be*, а не is."
       }
      ]
     }
    },
    {
     "q": "I'm not sure what that noise is. It ___ the cat.",
     "opts": [
      {
       "t": "might be",
       "ok": true,
       "why": "*I'm not sure* — не уверены: *might be*."
      },
      {
       "t": "must be",
       "why": "*must* — «наверняка». А тут мы не уверены: *might be*."
      },
      {
       "t": "might is",
       "why": "После might — начальная форма: *be*, а не is."
      }
     ],
     "retry": {
      "q": "I don't know where my phone is. It ___ in my bag.",
      "opts": [
       {
        "t": "could be",
        "ok": true,
        "why": "*I don't know* — не уверены: *could be*."
       },
       {
        "t": "must be",
        "why": "*must* — «наверняка». А тут мы не знаем точно: *could be*."
       },
       {
        "t": "could is",
        "why": "После could — начальная форма: *be*, а не is."
       }
      ]
     }
    },
    {
     "q": "That ___ a real ghost. Ghosts don't exist!",
     "opts": [
      {
       "t": "can't be",
       "ok": true,
       "why": "Привидений не бывает — уверены, что нет: *can't be*."
      },
      {
       "t": "mustn't be",
       "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
      },
      {
       "t": "might be",
       "why": "*might* — «может быть». А мы уверены, что нет: *can't be*."
      }
     ],
     "retry": {
      "q": "This ___ the real Mona Lisa. The real one is in the Louvre!",
      "opts": [
       {
        "t": "can't be",
        "ok": true,
        "why": "Настоящая — в Лувре, значит, это точно не она: *can't be*."
       },
       {
        "t": "mustn't be",
        "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
       },
       {
        "t": "may be",
        "why": "*may* — «может быть». А мы уверены, что нет: *can't be*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Тайна замка",
   "hint": "Не уверены — *may, might, could*. *must* (точно да) и *can't* (точно нет) — это уверенность, их не отмечай.",
   "items": [
    {
     "task": "Нажми на все слова, которые значат «может быть» (говорящий не уверен).",
     "text": "Somebody has stolen the old painting from the castle. The thief must be very clever. He might be one of the guards, or he could be a visitor. It can't be the old cook — she was at home all day. The painting may still be in the castle!",
     "ok": [
      16,
      24,
      43
     ],
     "notes": {
      "11": "*must* — «наверняка»: тут говорящий уверен.",
      "29": "*can't* — «не может быть»: тут говорящий уверен, что нет."
     },
     "why": "«Может быть» — *might*, *could*, *may*. *must* — уверены, что да; *can't* — уверены, что нет.",
     "retry": {
      "task": "Нажми на все слова, которые значат «может быть» (говорящий не уверен).",
      "text": "Look at this photo of the lake! That dark shape must be something big. It might be a boat, or it could be a huge fish. It can't be a monster — monsters don't exist! But it may be a trick of the light.",
      "ok": [
       15,
       21,
       37
      ],
      "notes": {
       "10": "*must* — «наверняка»: тут говорящий уверен.",
       "27": "*can't* — «не может быть»: тут говорящий уверен, что нет."
      },
      "why": "«Может быть» — *might*, *could*, *may*. *must* — уверены, что да; *can't* — уверены, что нет."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что это было?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Не уверены — *might / could*. Уверены, что нет, — *can't*. Все подсказки говорят «да» — *must*.",
   "items": [
    {
     "names": [
      "Amy",
      "Jake"
     ],
     "scene": "Эми и Джейк в походе. Ночью они слышат странный звук возле палатки.",
     "lines": [
      {
       "who": 0,
       "t": "Jake, wake up! Can you hear that noise?"
      },
      {
       "who": 1,
       "t": "Yes… I'm not sure what it is. It ___ the wind.",
       "opts": [
        {
         "t": "might be",
         "ok": true,
         "why": "*I'm not sure* — не уверен: *might be*."
        },
        {
         "t": "must be",
         "why": "*must* — «наверняка». А Джейк не уверен: *might be*."
        },
        {
         "t": "can't be",
         "why": "*can't* — «не может быть». А Джейк просто не уверен: *might be*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, it ___ the wind. There's no wind tonight!",
       "opts": [
        {
         "t": "can't be",
         "ok": true,
         "why": "Ветра нет — уверена, что нет: *can't be*."
        },
        {
         "t": "mustn't be",
         "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
        },
        {
         "t": "might be",
         "why": "*might* — «может быть». А Эми уверена, что нет: *can't be*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look at these huge footprints and the fur on our bag! It ___ an animal.",
       "opts": [
        {
         "t": "must be",
         "ok": true,
         "why": "Огромные следы и шерсть — наверняка животное: *must be*."
        },
        {
         "t": "can't be",
         "why": "*can't* — «не может быть». А все подсказки говорят «да»: *must be*."
        },
        {
         "t": "must to be",
         "why": "После must, might, can't — глагол в начальной форме, без to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What do we do?"
      },
      {
       "who": 1,
       "t": "Wait… it's only my dog Rex! He's eating our sausages!"
      }
     ],
     "why": "Не уверены — *might be*. Уверены, что нет, — *can't be*. Все подсказки говорят «да» — *must be*.",
     "retry": {
      "names": [
       "Lucy",
       "Noah"
      ],
      "scene": "Люси показывает Ноа фото со странным светом в небе.",
      "lines": [
       {
        "who": 0,
        "t": "Look at this photo from my uncle! What's that light in the sky?"
       },
       {
        "who": 1,
        "t": "I'm not sure. It ___ a plane.",
        "opts": [
         {
          "t": "could be",
          "ok": true,
          "why": "*I'm not sure* — не уверен: *could be*."
         },
         {
          "t": "must be",
          "why": "*must* — «наверняка». А Ноа не уверен: *could be*."
         },
         {
          "t": "can't be",
          "why": "*can't* — «не может быть». А Ноа просто не уверен: *could be*."
         }
        ]
       },
       {
        "who": 0,
        "t": "It ___ a plane. Planes don't fly in circles!",
        "opts": [
         {
          "t": "can't be",
          "ok": true,
          "why": "Самолёты так не летают — уверена, что нет: *can't be*."
         },
         {
          "t": "mustn't be",
          "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
         },
         {
          "t": "might be",
          "why": "*might* — «может быть». А Люси уверена, что нет: *can't be*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wait! The photo is from New Year's Eve, and there are lots of colours. It ___ a firework!",
        "opts": [
         {
          "t": "must be",
          "ok": true,
          "why": "Новогодняя ночь и разноцветные огни — наверняка салют: *must be*."
         },
         {
          "t": "can't be",
          "why": "*can't* — «не может быть». А все подсказки говорят «да»: *must be*."
         },
         {
          "t": "must is",
          "why": "После must — начальная форма: *be*, а не is."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, you're right. How boring!"
       }
      ],
      "why": "Не уверены — *could be*. Уверены, что нет, — *can't be*. Все подсказки говорят «да» — *must be*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "hint": "*I'm sure … is* → *must be*. *Perhaps / Maybe … is* → *might / could be*. *I'm sure … isn't* → *can't be*.",
   "items": [
    {
     "src": "I'm sure he is at home. (must)",
     "task": "Перескажи со словом в скобках.",
     "answers": [
      "He must be at home."
     ],
     "why": "«Уверен, что дома» — *must be*. После must — начальная форма: be.",
     "wrong": [
      {
       "a": [
        "He must is at home."
       ],
       "why": "После must — начальная форма: *be*, а не is."
      },
      {
       "a": [
        "He must to be at home."
       ],
       "why": "После must, might, can't — глагол в начальной форме, без to."
      }
     ],
     "other": "He must + be …",
     "retry": {
      "src": "I'm sure this book is very old. (must)",
      "task": "Перескажи со словом в скобках.",
      "answers": [
       "This book must be very old."
      ],
      "why": "«Уверен, что очень старая» — *must be*. После must — начальная форма: be.",
      "wrong": [
       {
        "a": [
         "This book must is very old."
        ],
        "why": "После must — начальная форма: *be*, а не is."
       },
       {
        "a": [
         "This book must to be very old."
        ],
        "why": "После must, might, can't — глагол в начальной форме, без to."
       }
      ],
      "other": "This book must + be …"
     }
    },
    {
     "src": "Perhaps she is in the garden. (might)",
     "task": "Перескажи со словом в скобках.",
     "answers": [
      "She might be in the garden."
     ],
     "why": "«Может быть, она в саду» — *might be*.",
     "wrong": [
      {
       "a": [
        "She might is in the garden."
       ],
       "why": "После might — начальная форма: *be*, а не is."
      },
      {
       "a": [
        "She might to be in the garden."
       ],
       "why": "После must, might, can't — глагол в начальной форме, без to."
      },
      {
       "a": [
        "She must be in the garden."
       ],
       "why": "*must* — «наверняка». А perhaps — «может быть»: *might*."
      }
     ],
     "other": "She might + be …",
     "retry": {
      "src": "Maybe it is a fox. (could)",
      "task": "Перескажи со словом в скобках.",
      "answers": [
       "It could be a fox."
      ],
      "why": "«Может быть, это лиса» — *could be*.",
      "wrong": [
       {
        "a": [
         "It could is a fox."
        ],
        "why": "После could — начальная форма: *be*, а не is."
       },
       {
        "a": [
         "It could to be a fox."
        ],
        "why": "После must, might, can't — глагол в начальной форме, без to."
       },
       {
        "a": [
         "It must be a fox."
        ],
        "why": "*must* — «наверняка». А maybe — «может быть»: *could*."
       }
      ],
      "other": "It could + be …"
     }
    },
    {
     "src": "I'm sure it isn't true. (can't)",
     "task": "Перескажи со словом в скобках.",
     "answers": [
      "It can't be true.",
      "It cannot be true."
     ],
     "why": "«Уверен, что неправда» — *can't be*.",
     "wrong": [
      {
       "a": [
        "It mustn't be true."
       ],
       "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
      },
      {
       "a": [
        "It can't is true."
       ],
       "why": "После can't — начальная форма: *be*, а не is."
      },
      {
       "a": [
        "It can't to be true."
       ],
       "why": "После must, might, can't — глагол в начальной форме, без to."
      }
     ],
     "other": "It can't + be …",
     "retry": {
      "src": "I'm sure that isn't a real dragon. (can't)",
      "task": "Перескажи со словом в скобках.",
      "answers": [
       "That can't be a real dragon.",
       "That cannot be a real dragon."
      ],
      "why": "«Уверен, что это не настоящий дракон» — *can't be*.",
      "wrong": [
       {
        "a": [
         "That mustn't be a real dragon."
        ],
        "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*."
       },
       {
        "a": [
         "That can't is a real dragon."
        ],
        "why": "После can't — начальная форма: *be*, а не is."
       },
       {
        "a": [
         "That can't to be a real dragon."
        ],
        "why": "После must, might, can't — глагол в начальной форме, без to."
       }
      ],
      "other": "That can't + be …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*may / might / could* — «может быть». *must* — «наверняка». *can't / couldn't* — «точно нет», *might not* — «может, и нет».",
   "items": [
    {
     "q": "Четыре фразы значат «может быть, это правда». Какая лишняя?",
     "cards": [
      {
       "t": "It must be true.",
       "ok": true,
       "why": "*must* — «наверняка правда»: тут говорящий уверен."
      },
      {
       "t": "It might be true.",
       "why": "*might* — «может быть, правда»."
      },
      {
       "t": "It may be true.",
       "why": "*may* — «может быть, правда»."
      },
      {
       "t": "It could be true.",
       "why": "*could* — «может быть, правда»."
      },
      {
       "t": "Maybe it's true.",
       "why": "*Maybe* — «может быть, правда»."
      }
     ],
     "why": "«Может быть» — *may, might, could, maybe*. *must* — уверенность: «наверняка».",
     "retry": {
      "q": "Три фразы значат «это точно не Несси». Какая лишняя?",
      "cards": [
       {
        "t": "It might not be Nessie.",
        "ok": true,
        "why": "*might not* — «может, и не Несси»: тут говорящий не уверен."
       },
       {
        "t": "It can't be Nessie.",
        "why": "*can't* — «не может быть Несси»: точно нет."
       },
       {
        "t": "It couldn't be Nessie.",
        "why": "*couldn't* — то же, что can't: точно нет."
       },
       {
        "t": "I'm sure it isn't Nessie.",
        "why": "*I'm sure it isn't* — «уверен, что не Несси»: точно нет."
       }
      ],
      "why": "«Точно нет» — *can't, couldn't*. *might not* — «может, и нет»: тут нет уверенности."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь смысл (уверен / не уверен) и форму: после must, might, can't — глагол без to, *be*, а не is. «Не может быть» — can't, а не mustn't.",
   "items": [
    {
     "q": "Правильно ли составлено предложение и подходит ли оно по смыслу?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "You've been working all day. You must be tired.",
       "ok": true,
       "why": "Всё верно: весь день работал — наверняка устал, *must be*.",
       "brief": "must — уверены, что да."
      },
      {
       "s": "That mustn't be the right answer — it's too easy.",
       "ok": false,
       "why": "*mustn't* значит «нельзя». «Не может быть» — *can't*. That *can't be* the right answer.",
       "brief": "Нужно can't."
      },
      {
       "s": "I'm not sure where Max is. He might be at the gym.",
       "ok": true,
       "why": "Всё верно: не уверены — *might be*.",
       "brief": "might — не уверены."
      },
      {
       "s": "She might to know the answer.",
       "ok": false,
       "why": "После must, might, can't — глагол в начальной форме, без to. She might *know*.",
       "brief": "Без to."
      },
      {
       "s": "This can't be Anna's bag — hers is red.",
       "ok": true,
       "why": "Всё верно: у Анны красная сумка — точно не её, *can't be*.",
       "brief": "can't — уверены, что нет."
      }
     ],
     "why": "*must* — точно да, *might* — может быть, *can't* — точно нет. Ошибки: *mustn't be* (нужно can't), *might to know* (без to).",
     "retry": {
      "q": "Правильно ли составлено предложение и подходит ли оно по смыслу?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Listen! Someone is singing in the kitchen. It must be Mum — she always sings there.",
        "ok": true,
        "why": "Всё верно: мама всегда там поёт — наверняка она, *must be*.",
        "brief": "must — уверены, что да."
       },
       {
        "s": "I'm not sure, but the museum could be closed today.",
        "ok": true,
        "why": "Всё верно: не уверены — *could be*.",
        "brief": "could — не уверены."
       },
       {
        "s": "That must be a real diamond — it's only two pounds!",
        "ok": false,
        "why": "За два фунта — точно не настоящий: *That can't be* a real diamond.",
        "brief": "Нужно can't."
       },
       {
        "s": "They may are at the cinema.",
        "ok": false,
        "why": "После may — начальная форма: They may *be* at the cinema.",
        "brief": "Нужно may be."
       },
       {
        "s": "He can't be hungry — he's just had lunch.",
        "ok": true,
        "why": "Всё верно: только что пообедал — точно не голоден, *can't be*.",
        "brief": "can't — уверены, что нет."
       }
      ],
      "why": "*must* — точно да, *could* — может быть, *can't* — точно нет. Ошибки: *must be* там, где точно нет (нужно can't), *may are* (нужно may be)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "«Не может быть» — *can't* (не mustn't, не can). После must, might, can't — *be*, а не is / are.",
   "items": [
    {
     "s": "That mustn't be a real UFO — it's just a kite.",
     "bad": 1,
     "fix": [
      "can't",
      "cannot",
      "couldn't"
     ],
     "why": "Это воздушный змей — точно не НЛО: *can't be*.",
     "wrong": [
      {
       "a": [
        "might"
       ],
       "why": "*might* — «может быть». А мы уверены, что нет: *can't*."
      }
     ],
     "pick": {
      "2": "*be* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "This mustn't be Tom's jacket — his is blue.",
      "bad": 1,
      "fix": [
       "can't",
       "cannot",
       "couldn't"
      ],
      "why": "У Тома синяя куртка — эта точно не его: *can't be*.",
      "wrong": [
       {
        "a": [
         "might"
        ],
        "why": "*might* — «может быть». А мы уверены, что нет: *can't*."
       }
      ],
      "pick": {
       "2": "*be* на месте. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "The lights are on. They must are at home.",
     "bad": 6,
     "fix": [
      "be"
     ],
     "why": "После must — начальная форма: must *be*.",
     "wrong": [
      {
       "a": [
        "to be"
       ],
       "why": "После must, might, can't — глагол в начальной форме, без to."
      }
     ],
     "pick": {
      "5": "*must* на месте: свет горит — наверняка дома. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "I don't know where Sam is. He might is in his room.",
      "bad": 8,
      "fix": [
       "be"
      ],
      "why": "После might — начальная форма: might *be*.",
      "wrong": [
       {
        "a": [
         "to be"
        ],
        "why": "После must, might, can't — глагол в начальной форме, без to."
       }
      ],
      "pick": {
       "7": "*might* на месте: не знаем точно — может быть. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "He can be at school — it's Sunday!",
     "bad": 1,
     "fix": [
      "can't",
      "cannot",
      "couldn't"
     ],
     "why": "В воскресенье — точно не в школе: *can't be*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка да». А в воскресенье он точно не в школе: *can't*."
      }
     ],
     "pick": {
      "2": "*be* на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "That could be a real dinosaur — they died out millions of years ago!",
      "bad": 1,
      "fix": [
       "can't",
       "cannot",
       "couldn't"
      ],
      "why": "Динозавры вымерли — это точно не настоящий: *can't* (или couldn't) be.",
      "wrong": [
       {
        "a": [
         "might"
        ],
        "why": "*might* — «может быть». А мы уверены, что нет: *can't*."
       }
      ],
      "pick": {
       "2": "*be* на месте. Ошибка в слове перед ним."
      }
     }
    }
   ]
  }
 ]
};
