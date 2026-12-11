/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-modals-deduction-past",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Modal verbs (deduction)",
 "title": "must have, might have, can't have: выводы о прошлом",
 "memo": {
  "rule": "Делаем вывод о том, что *уже случилось*: модальный глагол + *have* + V3 (3-я форма глагола). Чем больше улик, тем увереннее вывод.",
  "table": {
   "head": [
    "",
    "Пример",
    "Уверены?"
   ],
   "rows": [
    [
     "{g:must}\n+ have V3",
     "The grass is wet. It {g:must} *have rained*.\nТрава мокрая. Наверное, был дождь.",
     "почти точно *да*"
    ],
    [
     "{o:might}\n{o:may}\n{o:could}\n+ have V3",
     "She {o:might} *have missed* the bus.\nМожет быть, она опоздала на автобус.",
     "*не уверены*"
    ],
    [
     "{r:can't}\n{r:couldn't}\n+ have V3",
     "It {r:can't} *have been* a ghost!\nЭто не могло быть привидение!",
     "почти точно *нет*"
    ]
   ]
  },
  "tables": [
   {
    "title": "Сейчас или в прошлом?",
    "head": [
     "",
     "Сейчас",
     "В прошлом"
    ],
    "rows": [
     [
      "{g:must}",
      "He {g:must} *be* tired.\nОн, наверное, устал.",
      "He {g:must} *have been* tired.\nОн, наверное, тогда устал."
     ],
     [
      "{o:might}",
      "She {o:might} *know* him.\nМожет, она его знает.",
      "She {o:might} *have seen* him.\nМожет, она его видела."
     ],
     [
      "{r:can't}",
      "It {r:can't} *be* true.\nЭто не может быть правдой.",
      "It {r:can't} *have been* true.\nНе может быть, чтобы это было правдой."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She must have saw a ghost.",
    "good": "She must have seen a ghost.",
    "why": "После *have* — 3-я форма: see — saw — *seen*."
   },
   {
    "bad": "It mustn't have been a UFO.",
    "good": "It can't have been a UFO.",
    "why": "«Не может быть, чтобы…» — *can't have*, а не mustn't have."
   },
   {
    "bad": "He might has heard a noise.",
    "good": "He might have heard a noise.",
    "why": "После must / might / can't — всегда *have*, даже с he / she / it."
   }
  ],
  "remember": "О прошлом: модальный глагол + *have* + *V3*. Уверен, что да, — {g:must have}; не уверен — {o:might / may / could have}; уверен, что нет, — {r:can't have}.",
  "note": "*couldn't have* = *can't have*: It couldn't have been Tom. Частые V3: be — *been*, see — *seen*, hear — *heard*, take — *taken*, leave — *left*, forget — *forgotten*.",
  "examples": [
   {
    "en": "The lights went off by themselves. There must have been a problem with the electricity.",
    "ru": "Свет сам выключился. Наверное, что-то случилось с электричеством."
   },
   {
    "en": "Kate didn't answer my call. She might have been asleep.",
    "ru": "Кейт не ответила на мой звонок. Может быть, она спала."
   },
   {
    "en": "The door opened by itself? It could have been the wind.",
    "ru": "Дверь сама открылась? Может, это был ветер."
   },
   {
    "en": "It can't have been a UFO — it was just a plane.",
    "ru": "Это не мог быть НЛО — это был просто самолёт."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какой вывод верный?",
   "say": "Прочитай улику и выбери подходящий вывод о прошлом.",
   "hint": "Есть явная улика — *must have* + V3. Только предполагаем — *might / could have* + V3. Это невозможно — *can't have* + V3.",
   "items": [
    {
     "q": "Tom's trainers are covered in mud. He ___ across the field.",
     "opts": [
      {
       "t": "must have walked",
       "ok": true,
       "why": "Грязь на кроссовках — явная улика. Почти уверены, что шёл: *must have walked*."
      },
      {
       "t": "can't have walked",
       "why": "*can't have* — «не может быть, чтобы шёл». Но грязь как раз говорит, что шёл: *must have walked*."
      },
      {
       "t": "must walked",
       "why": "Пропущено *have*: о прошлом — *must have* + V3: must have walked."
      }
     ],
     "retry": {
      "q": "The garden is wet this morning. It ___ in the night.",
      "opts": [
       {
        "t": "must have rained",
        "ok": true,
        "why": "Мокрый сад — явная улика. Почти уверены, что был дождь: *must have rained*."
       },
       {
        "t": "can't have rained",
        "why": "*can't have* — «не может быть, чтобы шёл дождь». Но мокрый сад говорит об обратном: *must have rained*."
       },
       {
        "t": "must have rain",
        "why": "После *have* — 3-я форма: rain — rained — *rained*."
       }
      ]
     }
    },
    {
     "q": "Anna was at home all evening, so she ___ the strange lights over the lake.",
     "opts": [
      {
       "t": "can't have seen",
       "ok": true,
       "why": "Анна весь вечер была дома — увидеть огни над озером она не могла: *can't have seen*."
      },
      {
       "t": "must have seen",
       "why": "*must have seen* — «наверняка видела». Но она была дома, значит, это невозможно: *can't have seen*."
      },
      {
       "t": "can't have saw",
       "why": "После *have* — 3-я форма: see — saw — *seen*: can't have seen."
      }
     ],
     "retry": {
      "q": "Max slept all night with his headphones on, so he ___ the noise in the attic.",
      "opts": [
       {
        "t": "can't have heard",
        "ok": true,
        "why": "Макс спал в наушниках — услышать шум он не мог: *can't have heard*."
       },
       {
        "t": "must have heard",
        "why": "*must have heard* — «наверняка слышал». Но он был в наушниках и спал, значит, это невозможно: *can't have heard*."
       },
       {
        "t": "can't have hear",
        "why": "После *have* — 3-я форма: hear — heard — *heard*."
       }
      ]
     }
    },
    {
     "q": "I don't know who sent me this strange message. It ___ my cousin — she likes jokes, but I'm not sure.",
     "opts": [
      {
       "t": "might have been",
       "ok": true,
       "why": "«Я не уверен» — только предположение: *might have been*."
      },
      {
       "t": "must have been",
       "why": "*must have been* — «наверняка это была она». Но говорящий не уверен: *might have been*."
      },
      {
       "t": "can't have been",
       "why": "*can't have been* — «точно не она». Но она любит шутки, значит, это возможно: *might have been*."
      }
     ],
     "retry": {
      "q": "Nobody knows what the shape in the old photo is. It ___ a bird, or maybe just a cloud.",
      "opts": [
       {
        "t": "could have been",
        "ok": true,
        "why": "«Может, птица, а может, облако» — только предположение: *could have been*."
       },
       {
        "t": "must have been",
        "why": "*must have been* — «наверняка». Но никто не знает точно: *could have been*."
       },
       {
        "t": "can't have been",
        "why": "*can't have been* — «точно не птица». Но это возможно, мы не уверены: *could have been*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши вывод о прошлом",
   "say": "Впиши модальный глагол из скобок + have + 3-ю форму глагола.",
   "hint": "Схема: must / might / can't + *have* + V3. Неправильные глаголы: see — seen, hear — heard, leave — left, forget — forgotten, come — come, get — got.",
   "items": [
    {
     "q": "Jack screamed and ran out of the old house. He ___ (must / see) something scary.",
     "answers": [
      "must have seen",
      "must've seen"
     ],
     "why": "Вывод о прошлом с уверенностью: *must have* + V3 (see — saw — *seen*).",
     "wrong": [
      {
       "a": [
        "must have saw"
       ],
       "why": "*saw* — 2-я форма. После *have* нужна 3-я: *seen*."
      },
      {
       "a": [
        "must see"
       ],
       "why": "*must see* — о настоящем. Он уже убежал — вывод о прошлом: *must have seen*."
      },
      {
       "a": [
        "must has seen"
       ],
       "why": "После must — всегда *have*, даже с he: must have seen."
      }
     ],
     "other": "Нужна форма: модальный глагол из скобок + *have* + 3-я форма глагола (V3).",
     "retry": {
      "q": "Emma looked terrified when she came out of the cave. She ___ (must / hear) a strange sound.",
      "answers": [
       "must have heard",
       "must've heard"
      ],
      "why": "Вывод о прошлом с уверенностью: *must have* + V3 (hear — heard — *heard*).",
      "wrong": [
       {
        "a": [
         "must have hear"
        ],
        "why": "После *have* — 3-я форма: *heard*."
       },
       {
        "a": [
         "must hear"
        ],
        "why": "*must hear* — о настоящем. Она уже вышла из пещеры — вывод о прошлом: *must have heard*."
       },
       {
        "a": [
         "must has heard"
        ],
        "why": "После must — всегда *have*, даже с she: must have heard."
       }
      ],
      "other": "Нужна форма: модальный глагол из скобок + *have* + 3-я форма глагола (V3)."
     }
    },
    {
     "q": "I can't find my keys anywhere. I ___ (might / leave) them at school.",
     "answers": [
      "might have left",
      "might've left"
     ],
     "why": "Не уверен — предположение о прошлом: *might have* + V3 (leave — left — *left*).",
     "wrong": [
      {
       "a": [
        "might have leaved"
       ],
       "why": "leave — неправильный глагол: leave — left — *left*."
      },
      {
       "a": [
        "might left"
       ],
       "why": "Пропущено *have*: might *have* left."
      },
      {
       "a": [
        "might leave"
       ],
       "why": "*might leave* — «может, оставлю» (о будущем). Ключи уже потерялись — о прошлом: *might have left*."
      }
     ],
     "other": "Нужна форма: модальный глагол из скобок + *have* + 3-я форма глагола (V3).",
     "retry": {
      "q": "Ben didn't come to the party. He ___ (might / forget) about it.",
      "answers": [
       "might have forgotten",
       "might've forgotten"
      ],
      "why": "Не уверен — предположение о прошлом: *might have* + V3 (forget — forgot — *forgotten*).",
      "wrong": [
       {
        "a": [
         "might have forgot"
        ],
        "why": "*forgot* — 2-я форма. После *have* нужна 3-я: *forgotten*."
       },
       {
        "a": [
         "might forgot",
         "might forgotten"
        ],
        "why": "Пропущено *have*: might *have* forgotten."
       },
       {
        "a": [
         "might forget"
        ],
        "why": "*might forget* — «может, забудет» (о будущем). Вечеринка уже прошла — о прошлом: *might have forgotten*."
       }
      ],
      "other": "Нужна форма: модальный глагол из скобок + *have* + 3-я форма глагола (V3)."
     }
    },
    {
     "q": "Nobody has lived in the castle for 100 years. The music we heard ___ (can't / come) from inside.",
     "answers": [
      "can't have come",
      "cannot have come"
     ],
     "why": "Это невозможно — в замке никто не живёт: *can't have* + V3 (come — came — *come*).",
     "wrong": [
      {
       "a": [
        "can't have came",
        "cannot have came"
       ],
       "why": "*came* — 2-я форма. come — came — *come*: can't have come."
      },
      {
       "a": [
        "can't come",
        "cannot come"
       ],
       "why": "*can't come* — о настоящем. Музыку уже слышали — о прошлом: *can't have come*."
      },
      {
       "a": [
        "mustn't have come"
       ],
       "why": "«Не может быть» — *can't have*, а не mustn't have."
      }
     ],
     "other": "Нужна форма: модальный глагол из скобок + *have* + 3-я форма глагола (V3).",
     "retry": {
      "q": "The museum doors were locked all night. The thief ___ (can't / get) in through the door.",
      "answers": [
       "can't have got",
       "cannot have got"
      ],
      "why": "Двери были заперты — это невозможно: *can't have* + V3 (get — got — *got*).",
      "wrong": [
       {
        "a": [
         "can't get",
         "cannot get"
        ],
        "why": "*can't get* — о настоящем. Кража уже была — о прошлом: *can't have got*."
       },
       {
        "a": [
         "can't have get",
         "cannot have get"
        ],
        "why": "После *have* — 3-я форма: get — got — *got*."
       },
       {
        "a": [
         "mustn't have got"
        ],
        "why": "«Не может быть» — *can't have*, а не mustn't have."
       }
      ],
      "other": "Нужна форма: модальный глагол из скобок + *have* + 3-я форма глагола (V3)."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "О настоящем: модальный глагол + V (must *be*). О прошлом: модальный глагол + *have* + V3 (must *have been*).",
   "items": [
    {
     "q": "Какой вывод — о прошлом, а не о настоящем?",
     "cards": [
      {
       "t": "She must have been tired.",
       "ok": true,
       "why": "*must have been* — модальный глагол + have + V3: вывод о прошлом («тогда, наверное, устала»)."
      },
      {
       "t": "She must be tired.",
       "why": "*must be* — без have: вывод о том, что сейчас («наверное, устала сейчас»)."
      },
      {
       "t": "He might be at home.",
       "why": "*might be* — без have: о настоящем («может, он сейчас дома»)."
      },
      {
       "t": "It can't be true.",
       "why": "*can't be* — без have: о настоящем («это не может быть правдой»)."
      },
      {
       "t": "They could be lost.",
       "why": "*could be* — без have: о настоящем («может, они сейчас заблудились»)."
      }
     ],
     "retry": {
      "q": "Какой вывод — о настоящем, а не о прошлом?",
      "cards": [
       {
        "t": "He must be asleep.",
        "ok": true,
        "why": "*must be* — без have: вывод о том, что сейчас («наверное, сейчас спит»)."
       },
       {
        "t": "He must have been asleep.",
        "why": "*must have been* — с have + V3: о прошлом («наверное, тогда спал»)."
       },
       {
        "t": "She might have lost it.",
        "why": "*might have lost* — с have + V3: о прошлом («может, она это потеряла»)."
       },
       {
        "t": "It can't have been a dream.",
        "why": "*can't have been* — с have + V3: о прошлом («не мог это быть сон»)."
       },
       {
        "t": "They could have taken the bus.",
        "why": "*could have taken* — с have + V3: о прошлом («может, они поехали на автобусе»)."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Насколько ты уверен?",
   "say": "Какой модальный глагол подходит? Разложи по столбикам.",
   "hint": "Есть явная улика, что было, — *must have*. Только догадка, «может быть», — *might / could have*. Есть улика, что не было, — *can't have*.",
   "items": [
    {
     "cols": [
      "Наверняка да (must have)",
      "Может быть (might / could have)",
      "Точно нет (can't have)"
     ],
     "why": "Улика «за» — must have; догадка — might / could have; улика «против» — can't have.",
     "cards": [
      {
       "t": "The ground is wet. It … (rain) in the night.",
       "c": 0,
       "why": "Мокрая земля — явная улика: It *must have rained*."
      },
      {
       "t": "I'm not sure where Max is. He … (go) to the library.",
       "c": 1,
       "why": "«Не уверен» — догадка: He *might have gone*."
      },
      {
       "t": "Lena was in hospital that day. She … (be) at the party.",
       "c": 2,
       "why": "Лена была в больнице — на вечеринке быть не могла: She *can't have been*."
      },
      {
       "t": "There's chocolate on Tim's face. He … (eat) the cake.",
       "c": 0,
       "why": "Шоколад на лице — явная улика: He *must have eaten*."
      },
      {
       "t": "Nobody knows who wrote the note. It … (be) Pete — or maybe Kate.",
       "c": 1,
       "why": "«Может, Пит, а может, Кейт» — догадка: It *could have been* Pete."
      },
      {
       "t": "The door was locked. The burglar … (get) in that way.",
       "c": 2,
       "why": "Дверь была заперта — так войти было невозможно: He *can't have got* in."
      }
     ],
     "retry": {
      "cols": [
       "Наверняка да (must have)",
       "Может быть (might / could have)",
       "Точно нет (can't have)"
      ],
      "why": "Улика «за» — must have; догадка — might / could have; улика «против» — can't have.",
      "cards": [
       {
        "t": "There are footprints in the snow. Someone … (walk) here.",
        "c": 0,
        "why": "Следы на снегу — явная улика: Someone *must have walked* here."
       },
       {
        "t": "Ann isn't here yet. I'm not sure why — she … (miss) the bus.",
        "c": 1,
        "why": "«Не уверен» — догадка: She *might have missed* the bus."
       },
       {
        "t": "Ted can't swim. He … (swim) across the lake.",
        "c": 2,
        "why": "Тед не умеет плавать — переплыть озеро не мог: He *can't have swum*."
       },
       {
        "t": "Ella's eyes are red. She … (cry).",
        "c": 0,
        "why": "Красные глаза — явная улика: She *must have cried*."
       },
       {
        "t": "That noise? It … (be) the cat, or perhaps the wind.",
        "c": 1,
        "why": "«Может, кошка, а может, ветер» — догадка: It *could have been* the cat."
       },
       {
        "t": "The photo was taken in 1900. It … (be) a drone.",
        "c": 2,
        "why": "В 1900 году дронов не было — это невозможно: It *can't have been* a drone."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Загадочное фото",
   "say": "Выбери подходящий вывод в каждой реплике.",
   "hint": "Уверен, что было, — *must have* + V3. Не уверен — *might / could have* + V3. Уверен, что не было, — *can't have* + V3.",
   "items": [
    {
     "names": [
      "Ella",
      "Ryan"
     ],
     "scene": "Элла показывает Райану фото, которое она сделала вечером у озера.",
     "lines": [
      {
       "who": 0,
       "t": "Look at this photo! There's a bright light over the lake. What is it?"
      },
      {
       "who": 1,
       "t": "Hmm… It ___ a UFO. Aliens don't exist!",
       "opts": [
        {
         "t": "can't have been",
         "ok": true,
         "why": "Райан уверен, что НЛО не бывает, — значит, это невозможно: *can't have been*."
        },
        {
         "t": "must have been",
         "why": "*must have been* — «наверняка это был НЛО». Но Райан говорит, что инопланетян нет: *can't have been*."
        },
        {
         "t": "can't have be",
         "why": "После *have* — 3-я форма: be — was/were — *been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "So what was it, then?"
      },
      {
       "who": 1,
       "t": "I'm not sure. It ___ a plane, or maybe a drone.",
       "opts": [
        {
         "t": "might have been",
         "ok": true,
         "why": "«Не уверен, может, самолёт, а может, дрон» — догадка: *might have been*."
        },
        {
         "t": "must have been",
         "why": "*must have been* — «наверняка». Но Райан сам говорит «I'm not sure»: *might have been*."
        },
        {
         "t": "might be",
         "why": "*might be* — о настоящем. Свет был вчера вечером — о прошлом: *might have been*."
        }
       ]
      },
      {
       "who": 0,
       "t": "But it didn't make any noise. And then it just disappeared!"
      },
      {
       "who": 1,
       "t": "Then somebody ___ a trick on you with a torch!",
       "opts": [
        {
         "t": "must have played",
         "ok": true,
         "why": "Нет шума и свет исчез — для Райана это явная улика: *must have played*."
        },
        {
         "t": "must have play",
         "why": "После *have* — 3-я форма: play — *played*."
        },
        {
         "t": "can't have played",
         "why": "*can't have played* — «точно не разыгрывали». А Райан, наоборот, уверен, что это шутка: *must have played*."
        }
       ]
      }
     ],
     "why": "Уверены, что было, — must have; не уверены — might have; уверены, что не было, — can't have. После have — всегда V3.",
     "retry": {
      "names": [
       "Olga",
       "Sam"
      ],
      "scene": "Утром Ольга находит на кухне пустую тарелку из-под торта.",
      "lines": [
       {
        "who": 0,
        "t": "Sam, the cake on this plate has gone! Did you eat it?"
       },
       {
        "who": 1,
        "t": "No! I was at football all evening, so I ___ it.",
        "opts": [
         {
          "t": "can't have eaten",
          "ok": true,
          "why": "Сэм весь вечер был на футболе — съесть торт он не мог: *can't have eaten*."
         },
         {
          "t": "must have eaten",
          "why": "*must have eaten* — «наверняка съел». Но Сэма не было дома: *can't have eaten*."
         },
         {
          "t": "can't have ate",
          "why": "*ate* — 2-я форма. eat — ate — *eaten*: can't have eaten."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then who did it?"
       },
       {
        "who": 1,
        "t": "I don't know. Dad ___ it when he came home late.",
        "opts": [
         {
          "t": "could have taken",
          "ok": true,
          "why": "«Не знаю» — только догадка: *could have taken*."
         },
         {
          "t": "must have taken",
          "why": "*must have taken* — «наверняка». Но Сэм не знает: *could have taken*."
         },
         {
          "t": "could take",
          "why": "*could take* — о настоящем/будущем. Торт исчез вчера — о прошлом: *could have taken*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Look! There are crumbs on the floor and the dog's nose is covered in cream!"
       },
       {
        "who": 1,
        "t": "Ha! Then Rex ___ it!",
        "opts": [
         {
          "t": "must have eaten",
          "ok": true,
          "why": "Крошки и крем на носу собаки — явная улика: *must have eaten*."
         },
         {
          "t": "must have eat",
          "why": "После *have* — 3-я форма: eat — ate — *eaten*."
         },
         {
          "t": "might be eating",
          "why": "Торт уже съеден — нужен вывод о прошлом с уверенностью: *must have eaten*."
         }
        ]
       }
      ],
      "why": "Уверены, что было, — must have; не уверены — could have; уверены, что не было, — can't have. После have — всегда V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "История с привидением",
   "hint": "Вывод о прошлом — модальный глагол + *have* + V3. Если после must / might / can't сразу стоит глагол без have — это про сейчас.",
   "items": [
    {
     "text": "Last night my sister heard footsteps in the attic. She thinks it must have been a ghost, but I think it might have been the cat. Now she must be scared in her room, and she might be hiding under the blanket. Well, it can't have been a ghost — our cat is in the attic again!",
     "ok": [
      12,
      21,
      44
     ],
     "notes": {
      "28": "*must be* — без have: о том, что сейчас («наверное, ей сейчас страшно»).",
      "36": "*might be hiding* — без have: о том, что сейчас."
     },
     "task": "Нажми на все модальные глаголы (must, might, can't), которые делают вывод о прошлом.",
     "why": "О прошлом: *must have been*, *might have been*, *can't have been* — модальный глагол + have + V3. *must be*, *might be* — о настоящем.",
     "retry": {
      "text": "This morning our car wasn't in front of the house. Mum said someone must have stolen it, but Dad said he might have parked it at the station. Now Dad must feel silly, and he could be a bit angry with himself. Well, nobody could have stolen it — it was at the station all night!",
      "ok": [
       13,
       21,
       44
      ],
      "notes": {
       "30": "*must feel* — без have: о том, что сейчас («наверное, ему сейчас неловко»).",
       "35": "*could be* — без have: о том, что сейчас."
      },
      "task": "Нажми на все модальные глаголы (must, might, could), которые делают вывод о прошлом.",
      "why": "О прошлом: *must have stolen*, *might have parked*, *could have stolen* — модальный глагол + have + V3. *must feel*, *could be* — о настоящем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Перепиши предложение с модальным глаголом из задания. Смысл не меняется.",
   "hint": "I'm sure… → *must have* + V3. Perhaps… → *might have* + V3. It's impossible that… → *can't have* + V3.",
   "items": [
    {
     "src": "I'm sure the dog ate my sandwich.",
     "task": "Начни с The dog и используй *must have*.",
     "answers": [
      "The dog must have eaten my sandwich.",
      "The dog must've eaten my sandwich."
     ],
     "why": "I'm sure + прошлое = *must have* + V3: eat — ate — *eaten*.",
     "wrong": [
      {
       "a": [
        "The dog must have ate my sandwich."
       ],
       "why": "*ate* — 2-я форма. После have — 3-я: *eaten*."
      },
      {
       "a": [
        "The dog must ate my sandwich.",
        "The dog must eat my sandwich."
       ],
       "why": "Пропущено *have*: о прошлом — must *have* eaten."
      }
     ],
     "other": "Схема: The dog must have + V3 (eaten) my sandwich.",
     "retry": {
      "src": "I'm sure Lisa saw the strange light.",
      "task": "Начни с Lisa и используй *must have*.",
      "answers": [
       "Lisa must have seen the strange light.",
       "Lisa must've seen the strange light."
      ],
      "why": "I'm sure + прошлое = *must have* + V3: see — saw — *seen*.",
      "wrong": [
       {
        "a": [
         "Lisa must have saw the strange light."
        ],
        "why": "*saw* — 2-я форма. После have — 3-я: *seen*."
       },
       {
        "a": [
         "Lisa must saw the strange light.",
         "Lisa must see the strange light."
        ],
        "why": "Пропущено *have*: о прошлом — must *have* seen."
       }
      ],
      "other": "Схема: Lisa must have + V3 (seen) the strange light."
     }
    },
    {
     "src": "Perhaps they took the wrong road.",
     "task": "Начни с They и используй *might have*.",
     "answers": [
      "They might have taken the wrong road.",
      "They might've taken the wrong road."
     ],
     "why": "Perhaps + прошлое = *might have* + V3: take — took — *taken*.",
     "wrong": [
      {
       "a": [
        "They might have took the wrong road."
       ],
       "why": "*took* — 2-я форма. После have — 3-я: *taken*."
      },
      {
       "a": [
        "They might took the wrong road.",
        "They might take the wrong road."
       ],
       "why": "Пропущено *have*: о прошлом — might *have* taken."
      },
      {
       "a": [
        "They must have taken the wrong road."
       ],
       "why": "*must have* — «наверняка». А в исходном *perhaps* — «может быть»: *might have*."
      }
     ],
     "other": "Схема: They might have + V3 (taken) the wrong road.",
     "retry": {
      "src": "Perhaps Olga lost her phone.",
      "task": "Начни с Olga и используй *might have*.",
      "answers": [
       "Olga might have lost her phone.",
       "Olga might've lost her phone."
      ],
      "why": "Perhaps + прошлое = *might have* + V3: lose — lost — *lost*.",
      "wrong": [
       {
        "a": [
         "Olga might have losed her phone."
        ],
        "why": "lose — неправильный глагол: lose — lost — *lost*."
       },
       {
        "a": [
         "Olga might lost her phone.",
         "Olga might lose her phone."
        ],
        "why": "Пропущено *have*: о прошлом — might *have* lost."
       },
       {
        "a": [
         "Olga must have lost her phone."
        ],
        "why": "*must have* — «наверняка». А в исходном *perhaps* — «может быть»: *might have*."
       }
      ],
      "other": "Схема: Olga might have + V3 (lost) her phone."
     }
    },
    {
     "src": "It's impossible that Sam broke the window.",
     "task": "Начни с Sam и используй *can't have*.",
     "answers": [
      "Sam can't have broken the window.",
      "Sam cannot have broken the window."
     ],
     "why": "It's impossible + прошлое = *can't have* + V3: break — broke — *broken*.",
     "wrong": [
      {
       "a": [
        "Sam can't have broke the window.",
        "Sam cannot have broke the window."
       ],
       "why": "*broke* — 2-я форма. После have — 3-я: *broken*."
      },
      {
       "a": [
        "Sam mustn't have broken the window."
       ],
       "why": "«Не может быть» — *can't have*, а не mustn't have."
      },
      {
       "a": [
        "Sam can't break the window.",
        "Sam can't broke the window."
       ],
       "why": "Пропущено *have*: о прошлом — can't *have* broken."
      }
     ],
     "other": "Схема: Sam can't have + V3 (broken) the window.",
     "retry": {
      "src": "It's impossible that it was a ghost.",
      "task": "Начни с It и используй *can't have*.",
      "answers": [
       "It can't have been a ghost.",
       "It cannot have been a ghost."
      ],
      "why": "It's impossible + прошлое = *can't have* + V3: be — was — *been*.",
      "wrong": [
       {
        "a": [
         "It can't have be a ghost.",
         "It cannot have be a ghost.",
         "It can't have was a ghost."
        ],
        "why": "После have — 3-я форма: be — was/were — *been*."
       },
       {
        "a": [
         "It mustn't have been a ghost."
        ],
        "why": "«Не может быть» — *can't have*, а не mustn't have."
       },
       {
        "a": [
         "It can't be a ghost."
        ],
        "why": "*can't be* — о настоящем. А в исходном — о прошлом (it was): *can't have been*."
       }
      ],
      "other": "Схема: It can't have been a ghost."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Логичный вывод?",
   "hint": "Сравни улику и вывод. Улика «за» — must have; улика «против» — can't have; нет улик — might / could have. И проверь форму: have + V3.",
   "items": [
    {
     "q": "Правильно ли сделан вывод — и по смыслу, и по форме?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "Jim's bike is outside the café, so Jim must have come here.",
       "ok": true,
       "why": "Всё верно: велосипед у кафе — улика «за»: *must have come*.",
       "brief": "Улика «за» — must have."
      },
      {
       "s": "The phone was in my bag all day, so I can't have left it in class.",
       "ok": true,
       "why": "Всё верно: телефон был в сумке — оставить его в классе было невозможно: *can't have left*.",
       "brief": "Улика «против» — can't have."
      },
      {
       "s": "Kate's nose is sunburnt. She can't have spent the day on the beach.",
       "ok": false,
       "why": "Обгоревший нос — улика «за»: она, наверное, весь день была на пляже. Нужно *must have spent*.",
       "brief": "Ожог — улика «за»: must have spent."
      },
      {
       "s": "Nobody knows where the letter came from. Someone might have sent it as a joke.",
       "ok": true,
       "why": "Всё верно: никто не знает — только догадка: *might have sent*.",
       "brief": "Нет улик — might have."
      },
      {
       "s": "Tom looks happy. He must have win the match.",
       "ok": false,
       "why": "Смысл верный, но форма — нет: после have — 3-я форма: win — won — *won*: must have won.",
       "brief": "После have — V3: must have won."
      }
     ],
     "why": "Вывод должен совпадать с уликой, а после have — всегда 3-я форма глагола.",
     "retry": {
      "q": "Правильно ли сделан вывод — и по смыслу, и по форме?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "There's no milk in the fridge. Somebody must have drunk it.",
        "ok": true,
        "why": "Всё верно: молока нет — улика «за»: *must have drunk*.",
        "brief": "Улика «за» — must have."
       },
       {
        "s": "Lucy was in Paris last week, so she must have been at our school concert.",
        "ok": false,
        "why": "Люси была в Париже — на концерте быть не могла: *can't have been*.",
        "brief": "Улика «против» — can't have been."
       },
       {
        "s": "I'm not sure why Pete is late. He might have overslept.",
        "ok": true,
        "why": "Всё верно: «не уверен» — догадка: *might have overslept*.",
        "brief": "Догадка — might have."
       },
       {
        "s": "The streets are white this morning. It must have snowed.",
        "ok": true,
        "why": "Всё верно: белые улицы — улика «за»: *must have snowed*.",
        "brief": "Улика «за» — must have."
       },
       {
        "s": "Mia didn't hear the alarm. She might have wore her headphones.",
        "ok": false,
        "why": "Смысл верный, но форма — нет: wear — wore — *worn*: might have worn.",
        "brief": "После have — V3: might have worn."
       }
      ],
      "why": "Вывод должен совпадать с уликой, а после have — всегда 3-я форма глагола."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь каждую часть: модальный глагол по смыслу, потом *have* (не has), потом 3-я форма глагола.",
   "items": [
    {
     "s": "The creature in the lake must have be a big fish.",
     "bad": 7,
     "pick": {
      "5": "*must* на месте: это уверенный вывод. Ошибка в глаголе после have."
     },
     "fix": [
      "been"
     ],
     "why": "После *have* — 3-я форма: be — was/were — *been*.",
     "wrong": [
      {
       "a": [
        "was",
        "were"
       ],
       "why": "*was / were* — 2-я форма. После have — 3-я: *been*."
      }
     ],
     "retry": {
      "s": "Someone must have took my umbrella from the hall.",
      "bad": 3,
      "pick": {
       "1": "*must* на месте: это уверенный вывод. Ошибка в глаголе после have."
      },
      "fix": [
       "taken"
      ],
      "why": "После *have* — 3-я форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "take",
         "takes"
        ],
        "why": "После have нужна 3-я форма: *taken*."
       }
      ]
     }
    },
    {
     "s": "Anna might has taken the photo of the strange lights.",
     "bad": 2,
     "pick": {
      "3": "*taken* — верная 3-я форма. Ошибка раньше."
     },
     "fix": [
      "have"
     ],
     "why": "После might / must / can't — всегда *have*, даже с he / she / it.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "После модального глагола — начальная форма: *have*."
      }
     ],
     "retry": {
      "s": "He can't has seen the comet — it was too cloudy.",
      "bad": 2,
      "pick": {
       "3": "*seen* — верная 3-я форма. Ошибка раньше."
      },
      "fix": [
       "have"
      ],
      "why": "После can't / might / must — всегда *have*, даже с he / she / it.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "После модального глагола — начальная форма: *have*."
       }
      ]
     }
    },
    {
     "s": "Kate was at home all day, so she mustn't have been at the stadium.",
     "bad": 8,
     "pick": {
      "10": "*been* — верная форма. Ошибка в модальном глаголе."
     },
     "fix": [
      "can't",
      "cannot",
      "couldn't"
     ],
     "why": "«Не может быть, чтобы была» — *can't have*. mustn't значит «нельзя».",
     "wrong": [
      {
       "a": [
        "might",
        "must"
       ],
       "why": "Кейт весь день была дома — значит, на стадионе быть не могла: *can't have been*."
      }
     ],
     "retry": {
      "s": "The castle has no electricity, so the light mustn't have come from inside.",
      "bad": 8,
      "pick": {
       "10": "*come* — верная 3-я форма (come — came — come). Ошибка в модальном глаголе."
      },
      "fix": [
       "can't",
       "cannot",
       "couldn't"
      ],
      "why": "«Не может быть, чтобы шёл изнутри» — *can't have*. mustn't значит «нельзя».",
      "wrong": [
       {
        "a": [
         "might",
         "must"
        ],
        "why": "В замке нет электричества — значит, свет изнутри идти не мог: *can't have come*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Порядок: кто + модальный глагол + *have* + V3 + остальное.",
   "items": [
    {
     "ru": "Это, должно быть, был просто сон.",
     "words": [
      "it",
      "must",
      "have",
      "been",
      "just",
      "a",
      "dream"
     ],
     "extra": [
      "was"
     ],
     "answer": "It must have been just a dream.",
     "alt": [
      "It must just have been a dream."
     ],
     "why": "Уверенный вывод о прошлом: *must have been*.",
     "extraWhy": {
      "was": "*was* — 2-я форма. После have нужна 3-я: *been*."
     },
     "wrong": [
      {
       "a": "It must been have just a dream.",
       "why": "Сначала *have*, потом V3: must have been."
      }
     ],
     "other": "Начни с It must have been…",
     "retry": {
      "ru": "Они, может быть, видели НЛО.",
      "words": [
       "they",
       "might",
       "have",
       "seen",
       "a",
       "UFO"
      ],
      "extra": [
       "saw"
      ],
      "answer": "They might have seen a UFO.",
      "alt": [],
      "why": "Неуверенный вывод о прошлом: *might have seen*.",
      "extraWhy": {
       "saw": "*saw* — 2-я форма. После have нужна 3-я: *seen*."
      },
      "wrong": [
       {
        "a": "They might seen have a UFO.",
        "why": "Сначала *have*, потом V3: might have seen."
       }
      ],
      "other": "Начни с They might have seen…"
     }
    },
    {
     "ru": "Она не могла написать эту записку.",
     "words": [
      "she",
      "can't",
      "have",
      "written",
      "this",
      "note"
     ],
     "extra": [
      "wrote"
     ],
     "answer": "She can't have written this note.",
     "alt": [],
     "why": "Уверены, что не было: *can't have written* (write — wrote — written).",
     "extraWhy": {
      "wrote": "*wrote* — 2-я форма. После have нужна 3-я: *written*."
     },
     "wrong": [
      {
       "a": "She have can't written this note.",
       "why": "Сначала модальный глагол, потом have: can't have written."
      }
     ],
     "other": "Начни с She can't have…",
     "retry": {
      "ru": "Он не мог забыть свой день рождения.",
      "words": [
       "he",
       "can't",
       "have",
       "forgotten",
       "his",
       "birthday"
      ],
      "extra": [
       "forgot"
      ],
      "answer": "He can't have forgotten his birthday.",
      "alt": [],
      "why": "Уверены, что не было: *can't have forgotten* (forget — forgot — forgotten).",
      "extraWhy": {
       "forgot": "*forgot* — 2-я форма. После have нужна 3-я: *forgotten*."
      },
      "wrong": [
       {
        "a": "He have can't forgotten his birthday.",
        "why": "Сначала модальный глагол, потом have: can't have forgotten."
       }
      ],
      "other": "Начни с He can't have…"
     }
    }
   ]
  }
 ]
};
