/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-perfect-results",
 "grade": 8,
 "group": "10+",
 "module": "Module 3 · Great Minds",
 "topic": "Past Perfect",
 "title": "Past Perfect results: He had lost his key. The road was wet — it had been raining.",
 "memo": {
  "rule": "Видим что-то в прошлом и объясняем, *почему так было*? Причина случилась раньше. Закончилось и есть итог — {o:had} + {b:V3}. Длилось и остались следы — {o:had been} + V{o:-ing}.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "*итог*\nсделано",
     "{o:had} + {b:V3}",
     "He couldn't get in. He {o:had} {b:lost} his key.\nОн не мог войти: он потерял ключ."
    ],
    [
     "*следы*\nдлилось",
     "{o:had been} + V{o:-ing}",
     "The road was wet. It {o:had been} rain{o:ing}.\nДорога была мокрой: шёл дождь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что видно → почему",
    "head": [
     "Видно в прошлом",
     "Причина"
    ],
    "rows": [
     [
      "Her eyes were red.\nУ неё были красные глаза.",
      "She {o:had been} cry{o:ing}.\nОна (долго) плакала."
     ],
     [
      "His clothes were dirty.\nЕго одежда была грязной.",
      "He {o:had been} play{o:ing} football.\nОн играл в футбол."
     ],
     [
      "She was happy.\nОна была счастлива.",
      "She {o:had} {b:passed} the exam.\nОна сдала экзамен."
     ],
     [
      "The vase was in pieces.\nВаза была разбита.",
      "The cat {o:had} {b:broken} it.\nКот её разбил."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She couldn't pay. She had been losing her purse.",
    "good": "She couldn't pay. She had lost her purse.",
    "why": "Потеряла — один раз, это итог: had + V3."
   },
   {
    "bad": "I was tired. I had been work all day.",
    "good": "I was tired. I had been working all day.",
    "why": "После been — глагол с -ing."
   },
   {
    "bad": "The ground was wet. It has been raining.",
    "good": "The ground was wet. It had been raining.",
    "why": "Это прошлое (was): *had*, а не has."
   }
  ],
  "remember": "Итог одного действия — {o:had} {b:V3}: had {b:lost}, had {b:broken}, had {b:won}. Следы долгого занятия — {o:had been} …{o:ing}: had been cry{o:ing}, had been runn{o:ing}.",
  "note": "Сначала найди, что видно в прошлом (was wet, were dirty, couldn't get in), потом объясни, что случилось раньше.",
  "examples": [
   {
    "en": "The children had been playing in the garden all afternoon, so their clothes were dirty.",
    "ru": "Дети весь день играли в саду, поэтому их одежда была грязной."
   },
   {
    "en": "Tom couldn't get in because he had lost his key.",
    "ru": "Том не мог войти, потому что потерял ключ."
   },
   {
    "en": "Ann was out of breath because she had been running.",
    "ru": "Энн запыхалась, потому что бежала."
   },
   {
    "en": "The lab was empty. Everyone had gone home.",
    "ru": "Лаборатория была пуста. Все ушли домой."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что видно → почему",
   "hint": "Найди причину: что случилось раньше и привело к тому, что видно.",
   "items": [
    {
     "pairs": [
      {
       "l": "Her eyes were red.",
       "r": "She had been crying.",
       "why": "Красные глаза — следы долгого плача: *had been crying*."
      },
      {
       "l": "The grass was wet.",
       "r": "It had been raining.",
       "why": "Мокрая трава — следы дождя: *had been raining*."
      },
      {
       "l": "He was out of breath.",
       "r": "He had been running.",
       "why": "Запыхался — следы бега: *had been running*."
      },
      {
       "l": "Tom couldn't open the door.",
       "r": "He had lost his key.",
       "why": "Не мог открыть — итог: ключ потерян, *had lost*."
      },
      {
       "l": "The plate was in pieces.",
       "r": "Someone had broken it.",
       "why": "Тарелка в осколках — итог: её разбили, *had broken*."
      },
      {
       "l": "Kate was very happy.",
       "r": "She had passed her exam.",
       "why": "Радость — итог: экзамен сдан, *had passed*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "His hands were covered in paint.",
        "r": "He had been painting the fence.",
        "why": "Руки в краске — следы долгой работы: *had been painting*."
       },
       {
        "l": "The kitchen smelled of cake.",
        "r": "Mum had been baking.",
        "why": "Запах пирога — следы того, что мама пекла: *had been baking*."
       },
       {
        "l": "Her hair was wet.",
        "r": "She had been swimming.",
        "why": "Мокрые волосы — следы плавания: *had been swimming*."
       },
       {
        "l": "The fridge was empty.",
        "r": "The children had eaten everything.",
        "why": "Пустой холодильник — итог: всё съедено, *had eaten*."
       },
       {
        "l": "The museum was dark.",
        "r": "Everyone had gone home.",
        "why": "Темно — итог: все ушли, *had gone*."
       },
       {
        "l": "Ben couldn't pay for lunch.",
        "r": "He had forgotten his wallet.",
        "why": "Не смог заплатить — итог: забыл кошелёк, *had forgotten*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Итог одного действия (потерял, разбил, выиграл) — *had + V3*. Следы долгого занятия (плакал, бегал, шёл дождь) — *had been + V-ing*.",
   "items": [
    {
     "q": "Tom couldn't get into the house. He ___ his key.",
     "opts": [
      {
       "t": "had lost",
       "ok": true,
       "why": "Потерял — один раз, итог: *had lost*."
      },
      {
       "t": "had been losing",
       "why": "Ключ теряют один раз, это не долгое занятие. Итог — *had lost*."
      },
      {
       "t": "has lost",
       "why": "*has* — о настоящем. Здесь прошлое (couldn't): *had lost*."
      }
     ],
     "retry": {
      "q": "The window was broken. Someone ___ it with a ball.",
      "opts": [
       {
        "t": "had broken",
        "ok": true,
        "why": "Разбили — один раз, итог: *had broken*."
       },
       {
        "t": "had been breaking",
        "why": "Окно разбивают один раз, это не долгое занятие. Итог — *had broken*."
       },
       {
        "t": "had broke",
        "why": "*broke* — вторая форма. После had — третья: *broken*."
       }
      ]
     }
    },
    {
     "q": "Her eyes were red because she ___.",
     "opts": [
      {
       "t": "had been crying",
       "ok": true,
       "why": "Красные глаза — следы долгого плача: *had been crying*."
      },
      {
       "t": "had been cry",
       "why": "После been — глагол с -ing: *crying*."
      },
      {
       "t": "has been crying",
       "why": "*has* — о настоящем. Здесь прошлое (were): *had been crying*."
      }
     ],
     "retry": {
      "q": "The streets were wet. It ___ all night.",
      "opts": [
       {
        "t": "had been raining",
        "ok": true,
        "why": "Мокрые улицы — следы дождя, который шёл всю ночь: *had been raining*."
       },
       {
        "t": "had been rain",
        "why": "После been — глагол с -ing: *raining*."
       },
       {
        "t": "has been raining",
        "why": "*has* — о настоящем. Здесь прошлое (were): *had been raining*."
       }
      ]
     }
    },
    {
     "q": "We couldn't buy tickets because the shop ___.",
     "opts": [
      {
       "t": "had closed",
       "ok": true,
       "why": "Закрылся — один раз, итог: *had closed*."
      },
      {
       "t": "had been closing",
       "why": "Магазин закрылся один раз — это итог, а не долгое занятие: *had closed*."
      },
      {
       "t": "had close",
       "why": "После had — третья форма: *closed*."
      }
     ],
     "retry": {
      "q": "Ben was upset because he ___ his homework at home.",
      "opts": [
       {
        "t": "had left",
        "ok": true,
        "why": "Оставил — один раз, итог: *had left*."
       },
       {
        "t": "had been leaving",
        "why": "Тетрадь оставляют один раз — это итог, а не долгое занятие: *had left*."
       },
       {
        "t": "had leaved",
        "why": "*leave* — неправильный глагол: leave — left — *left*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Итог или следы?",
   "hint": "Одно законченное действие с итогом (потерял, разбил, выиграл) — *had + V3*. Долгое занятие, после которого остались следы, — *had been + V-ing*.",
   "items": [
    {
     "cols": [
      "итог: had + V3",
      "следы: had been + V-ing"
     ],
     "why": "Один раз и готово — had + V3; занимались долго — had been + V-ing.",
     "cards": [
      {
       "t": "lose the key",
       "c": 0,
       "why": "Ключ теряют один раз: *had lost* the key."
      },
      {
       "t": "break a plate",
       "c": 0,
       "why": "Тарелку разбивают один раз: *had broken* a plate."
      },
      {
       "t": "forget her bag",
       "c": 0,
       "why": "Забыть — один раз: *had forgotten* her bag."
      },
      {
       "t": "win the match",
       "c": 0,
       "why": "Выиграть — итог: *had won* the match."
      },
      {
       "t": "cry for hours",
       "c": 1,
       "why": "Плакать часами — долго: *had been crying* for hours."
      },
      {
       "t": "run in the park",
       "c": 1,
       "why": "Бегать — долгое занятие: *had been running* in the park."
      },
      {
       "t": "work in the garden all day",
       "c": 1,
       "why": "Работать весь день — долго: *had been working* in the garden."
      },
      {
       "t": "paint the kitchen all morning",
       "c": 1,
       "why": "Красить всё утро — долго: *had been painting* the kitchen."
      }
     ],
     "retry": {
      "cols": [
       "итог: had + V3",
       "следы: had been + V-ing"
      ],
      "why": "Один раз и готово — had + V3; занимались долго — had been + V-ing.",
      "cards": [
       {
        "t": "leave the door open",
        "c": 0,
        "why": "Оставить дверь открытой — один раз: *had left* the door open."
       },
       {
        "t": "finish the project",
        "c": 0,
        "why": "Закончить — итог: *had finished* the project."
       },
       {
        "t": "eat all the biscuits",
        "c": 0,
        "why": "Съесть всё — итог: *had eaten* all the biscuits."
       },
       {
        "t": "miss the bus",
        "c": 0,
        "why": "Опоздать на автобус — один раз: *had missed* the bus."
       },
       {
        "t": "swim in the sea",
        "c": 1,
        "why": "Плавать — долгое занятие: *had been swimming* in the sea."
       },
       {
        "t": "rain all night",
        "c": 1,
        "why": "Дождь всю ночь — долго: *had been raining* all night."
       },
       {
        "t": "bake cakes all morning",
        "c": 1,
        "why": "Печь всё утро — долго: *had been baking* cakes."
       },
       {
        "t": "play in the mud",
        "c": 1,
        "why": "Играть в грязи — долгое занятие: *had been playing* in the mud."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Объясни, почему так было",
   "hint": "В скобках подсказка: *итог* — had + V3, *долго* — had been + V-ing.",
   "items": [
    {
     "q": "Ann was hot and tired. She ___ (run — долго) in the park.",
     "answers": [
      "had been running"
     ],
     "why": "Следы долгого бега: *had been running*.",
     "wrong": [
      {
       "a": [
        "had been runing"
       ],
       "why": "run → ru*nn*ing: согласную удваиваем."
      },
      {
       "a": [
        "has been running"
       ],
       "why": "*has* — о настоящем. Здесь прошлое (was): *had been running*."
      },
      {
       "a": [
        "had run"
       ],
       "why": "Подсказка — «долго»: нужно *had been running*."
      }
     ],
     "other": "Нужно три слова: had been + V-ing.",
     "retry": {
      "q": "Dad's hands were dirty. He ___ (work — долго) in the garden.",
      "answers": [
       "had been working"
      ],
      "why": "Следы долгой работы: *had been working*.",
      "wrong": [
       {
        "a": [
         "has been working"
        ],
        "why": "*has* — о настоящем. Здесь прошлое (were): *had been working*."
       },
       {
        "a": [
         "had worked"
        ],
        "why": "Подсказка — «долго»: нужно *had been working*."
       }
      ],
      "other": "Нужно три слова: had been + V-ing."
     }
    },
    {
     "q": "I couldn't call you. I ___ (lose — итог) my phone.",
     "answers": [
      "had lost"
     ],
     "why": "Потерял — итог: *had lost*.",
     "wrong": [
      {
       "a": [
        "had been losing"
       ],
       "why": "Телефон теряют один раз, это итог: *had lost*."
      },
      {
       "a": [
        "had losed",
        "had lose"
       ],
       "why": "*lose* — неправильный глагол: lose — lost — *lost*."
      },
      {
       "a": [
        "have lost"
       ],
       "why": "*have* — о настоящем. Здесь прошлое (couldn't): *had lost*."
      }
     ],
     "other": "Нужно два слова: had + V3.",
     "retry": {
      "q": "The cake was gone. The dog ___ (eat — итог) it!",
      "answers": [
       "had eaten"
      ],
      "why": "Съел — итог: *had eaten*.",
      "wrong": [
       {
        "a": [
         "had been eating"
        ],
        "why": "Торта нет совсем — это итог: *had eaten*."
       },
       {
        "a": [
         "had ate",
         "had eat"
        ],
        "why": "После had — третья форма: eat — ate — *eaten*."
       },
       {
        "a": [
         "has eaten"
        ],
        "why": "*has* — о настоящем. Здесь прошлое (was): *had eaten*."
       }
      ],
      "other": "Нужно два слова: had + V3."
     }
    },
    {
     "q": "The kitchen smelled of pizza. Mum ___ (cook — долго).",
     "answers": [
      "had been cooking"
     ],
     "why": "Запах — следы того, что мама долго готовила: *had been cooking*.",
     "wrong": [
      {
       "a": [
        "has been cooking"
       ],
       "why": "*has* — о настоящем. Здесь прошлое (smelled): *had been cooking*."
      },
      {
       "a": [
        "had cooked"
       ],
       "why": "Подсказка — «долго»: нужно *had been cooking*."
      }
     ],
     "other": "Нужно три слова: had been + V-ing.",
     "retry": {
      "q": "Mike couldn't play football. He ___ (break — итог) his leg.",
      "answers": [
       "had broken"
      ],
      "why": "Сломал — итог: *had broken*.",
      "wrong": [
       {
        "a": [
         "had been breaking"
        ],
        "why": "Ногу ломают один раз, это итог: *had broken*."
       },
       {
        "a": [
         "had broke",
         "had breaked"
        ],
        "why": "После had — третья форма: break — broke — *broken*."
       },
       {
        "a": [
         "has broken"
        ],
        "why": "*has* — о настоящем. Здесь прошлое (couldn't): *had broken*."
       }
      ],
      "other": "Нужно два слова: had + V3."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что вчера случилось?",
   "hint": "Итог одного действия (потерял, разбил, выиграл) — *had + V3*. Следы долгого занятия (плакал, бегал, шёл дождь) — *had been + V-ing*.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси расспрашивает Марка о вчерашнем дне.",
     "lines": [
      {
       "who": 0,
       "t": "Why were you so late yesterday?"
      },
      {
       "who": 1,
       "t": "I couldn't find my bike. My brother ___ it to school!",
       "opts": [
        {
         "t": "had taken",
         "ok": true,
         "why": "Взял — один раз, итог: *had taken*."
        },
        {
         "t": "had been taking",
         "why": "Велосипед взяли один раз — это итог: *had taken*."
        },
        {
         "t": "has taken",
         "why": "*has* — о настоящем. Это было вчера: *had taken*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And why was your face so red when you arrived?"
      },
      {
       "who": 1,
       "t": "Because I ___ all the way to the café!",
       "opts": [
        {
         "t": "had been running",
         "ok": true,
         "why": "Красное лицо — следы долгого бега: *had been running*."
        },
        {
         "t": "had been run",
         "why": "После been — глагол с -ing: *running*."
        },
        {
         "t": "have been running",
         "why": "*have* — о настоящем. Это было вчера: *had been running*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you! And why was Kate so sad?"
      },
      {
       "who": 1,
       "t": "She ___ her phone on the bus.",
       "opts": [
        {
         "t": "had left",
         "ok": true,
         "why": "Оставила — один раз, итог: *had left*."
        },
        {
         "t": "had been leaving",
         "why": "Телефон оставляют один раз — это итог: *had left*."
        },
        {
         "t": "had leaved",
         "why": "*leave* — неправильный глагол: *left*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! And why was Ben so sleepy?"
      },
      {
       "who": 1,
       "t": "He ___ computer games all night!",
       "opts": [
        {
         "t": "had been playing",
         "ok": true,
         "why": "Сонный — следы того, что он долго играл: *had been playing*."
        },
        {
         "t": "had playing",
         "why": "Без been нельзя: *had been playing*."
        }
       ]
      }
     ],
     "why": "Итог — had + V3 (had taken, had left); следы долгого — had been + V-ing (had been running, had been playing).",
     "retry": {
      "names": [
       "Emma",
       "Josh"
      ],
      "scene": "Эмма расспрашивает Джоша о походе.",
      "lines": [
       {
        "who": 0,
        "t": "Why were your boots so muddy?"
       },
       {
        "who": 1,
        "t": "We ___ through the forest for hours.",
        "opts": [
         {
          "t": "had been walking",
          "ok": true,
          "why": "Грязные ботинки — следы долгой прогулки: *had been walking*."
         },
         {
          "t": "had been walk",
          "why": "После been — глагол с -ing: *walking*."
         },
         {
          "t": "have been walking",
          "why": "*have* — о настоящем. Поход уже был: *had been walking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And why didn't you call me?"
       },
       {
        "who": 1,
        "t": "My phone was dead. I ___ to charge it.",
        "opts": [
         {
          "t": "had forgotten",
          "ok": true,
          "why": "Забыл — один раз, итог: *had forgotten*."
         },
         {
          "t": "had been forgetting",
          "why": "Забывают один раз — это итог: *had forgotten*."
         },
         {
          "t": "had forgot",
          "why": "Третья форма forget — *forgotten*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Why was Sam so hungry?"
       },
       {
        "who": 1,
        "t": "He ___ his sandwiches at home!",
        "opts": [
         {
          "t": "had left",
          "ok": true,
          "why": "Оставил — один раз, итог: *had left*."
         },
         {
          "t": "had been leaving",
          "why": "Бутерброды оставляют один раз — это итог: *had left*."
         }
        ]
       }
      ],
      "why": "Итог — had + V3 (had forgotten, had left); следы долгого — had been + V-ing (had been walking)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди причины",
   "hint": "Причина — то, что было раньше: глагол в третьей форме после had или глагол с -ing после had been.",
   "items": [
    {
     "task": "Нажми на глаголы, которые объясняют, почему так было (после had или had been).",
     "text": "When Mum came into the kitchen, the floor was wet and the cat looked guilty. It had knocked over a jug of milk. The children were covered in flour because they had been baking cookies. Dad was laughing because he had taken lots of funny photos.",
     "ok": [
      17,
      33,
      41
     ],
     "notes": {
      "2": "*came* — обычное прошедшее: мама вошла, это не причина.",
      "13": "*looked* — то, что мама увидела, а не причина.",
      "37": "*was laughing* — с -ing, но без had been: это то, что видно в тот момент."
     },
     "why": "Причины: had knocked, had been baking, had taken. А came, was, looked, were, was laughing — то, что видно в момент рассказа.",
     "retry": {
      "task": "Нажми на глаголы, которые объясняют, почему так было (после had или had been).",
      "text": "Professor Lee's lab was a mess when she returned. Her assistant had been testing a new machine all night. The machine had exploded, and there was smoke everywhere. The poor man was sitting on the floor because he had lost his glasses.",
      "ok": [
       13,
       22,
       39
      ],
      "notes": {
       "8": "*returned* — обычное прошедшее: профессор вернулась, это не причина.",
       "32": "*was sitting* — с -ing, но без had been: это то, что видно в тот момент."
      },
      "why": "Причины: had been testing, had exploded, had lost. А returned, was, was sitting — то, что видно в момент рассказа."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Напиши причину",
   "hint": "В скобках подсказка: *итог* — had + V3, *долго* — had been + V-ing.",
   "items": [
    {
     "src": "Jim's hands were black. (he / repair his bike — долго)",
     "task": "Напиши причину одним предложением: He …",
     "answers": [
      "He had been repairing his bike."
     ],
     "why": "Чёрные руки — следы долгой работы: He *had been repairing* his bike.",
     "wrong": [
      {
       "a": [
        "He has been repairing his bike."
       ],
       "why": "*has* — о настоящем. Здесь прошлое (were): *had been repairing*."
      },
      {
       "a": [
        "He had been repair his bike.",
        "He had repairing his bike."
       ],
       "why": "Нужна форма had + been + repairing."
      },
      {
       "a": [
        "He had repaired his bike."
       ],
       "why": "Подсказка — «долго»: *had been repairing*."
      }
     ],
     "other": "Начни с He had been …",
     "retry": {
      "src": "Anna's eyes were tired. (she / read for hours — долго)",
      "task": "Напиши причину одним предложением: She …",
      "answers": [
       "She had been reading for hours."
      ],
      "why": "Усталые глаза — следы долгого чтения: She *had been reading* for hours.",
      "wrong": [
       {
        "a": [
         "She has been reading for hours."
        ],
        "why": "*has* — о настоящем. Здесь прошлое (were): *had been reading*."
       },
       {
        "a": [
         "She had been read for hours.",
         "She had reading for hours."
        ],
        "why": "Нужна форма had + been + reading."
       }
      ],
      "other": "Начни с She had been …"
     }
    },
    {
     "src": "Kate couldn't get into the house. (she / forget her key — итог)",
     "task": "Напиши причину одним предложением: She …",
     "answers": [
      "She had forgotten her key."
     ],
     "why": "Забыла — итог: She *had forgotten* her key.",
     "wrong": [
      {
       "a": [
        "She had been forgetting her key."
       ],
       "why": "Ключ забывают один раз — это итог: *had forgotten*."
      },
      {
       "a": [
        "She had forgot her key.",
        "She had forget her key."
       ],
       "why": "Третья форма forget — *forgotten*."
      },
      {
       "a": [
        "She has forgotten her key."
       ],
       "why": "*has* — о настоящем. Здесь прошлое (couldn't): *had forgotten*."
      }
     ],
     "other": "Начни с She had …",
     "retry": {
      "src": "Tim was really happy. (he / win the competition — итог)",
      "task": "Напиши причину одним предложением: He …",
      "answers": [
       "He had won the competition."
      ],
      "why": "Выиграл — итог: He *had won* the competition.",
      "wrong": [
       {
        "a": [
         "He had been winning the competition."
        ],
        "why": "Победа — итог, а не долгое занятие: *had won*."
       },
       {
        "a": [
         "He had win the competition.",
         "He had winned the competition."
        ],
        "why": "Третья форма win — *won*."
       },
       {
        "a": [
         "He has won the competition."
        ],
        "why": "*has* — о настоящем. Здесь прошлое (was): *had won*."
       }
      ],
      "other": "Начни с He had …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Итог одного действия (потерял, разбил, выиграл) — *had + V3*. Следы долгого занятия (плакал, бегал, шёл дождь) — *had been + V-ing*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Итог одного действия (потерял, разбил, выиграл) — *had + V3*. Следы долгого занятия (плакал, бегал, шёл дождь) — *had been + V-ing*.",
     "rows": [
      {
       "s": "The road was wet because it had been raining.",
       "ok": true,
       "why": "Мокрая дорога — следы дождя: had been raining. Всё верно.",
       "brief": "Следы — had been + -ing."
      },
      {
       "s": "She was upset because she had been losing her bag.",
       "ok": false,
       "why": "Сумку теряют один раз — это итог: she *had lost* her bag.",
       "brief": "Нужно had lost."
      },
      {
       "s": "His face was red. He had been running.",
       "ok": true,
       "why": "Красное лицо — следы бега. Всё верно.",
       "brief": "Следы — had been + -ing."
      },
      {
       "s": "I couldn't pay because I had forget my money.",
       "ok": false,
       "why": "После had — третья форма: I *had forgotten* my money.",
       "brief": "Нужно forgotten."
      },
      {
       "s": "The kids were dirty because they had been playing in the mud.",
       "ok": true,
       "why": "Грязные — следы игры в грязи. Всё верно.",
       "brief": "Следы — had been + -ing."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Итог одного действия (потерял, разбил, выиграл) — *had + V3*. Следы долгого занятия (плакал, бегал, шёл дождь) — *had been + V-ing*.",
      "rows": [
       {
        "s": "The floor was covered in paint. Dad had been painting the ceiling.",
        "ok": true,
        "why": "Пол в краске — следы долгой работы. Всё верно.",
        "brief": "Следы — had been + -ing."
       },
       {
        "s": "Max was sad. His team has lost the match.",
        "ok": false,
        "why": "Это прошлое (was): his team *had* lost the match.",
        "brief": "Нужно had lost."
       },
       {
        "s": "The fridge was empty — we had eaten all the food.",
        "ok": true,
        "why": "Всё съели — итог: had eaten. Всё верно.",
        "brief": "Итог — had + V3."
       },
       {
        "s": "Her hair was wet. She had been swim.",
        "ok": false,
        "why": "После been — глагол с -ing: she had been *swimming*.",
        "brief": "Нужно swimming."
       },
       {
        "s": "The window was broken. Someone had been breaking it.",
        "ok": false,
        "why": "Окно разбивают один раз — это итог: someone *had broken* it.",
        "brief": "Нужно had broken."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Итог одного действия (потерял, разбил, выиграл) — *had + V3*. Следы долгого занятия (плакал, бегал, шёл дождь) — *had been + V-ing*.",
   "items": [
    {
     "s": "Jane's eyes were red. She had been cry.",
     "bad": 7,
     "fix": [
      "crying"
     ],
     "why": "После been — глагол с -ing: had been *crying*.",
     "wrong": [
      {
       "a": [
        "cried"
       ],
       "why": "После been здесь нужен -ing: *crying*."
      }
     ],
     "pick": {
      "6": "*been* — верно, ошибка в глаголе после него."
     },
     "retry": {
      "s": "The boys were tired. They had been climb all day.",
      "bad": 7,
      "fix": [
       "climbing"
      ],
      "why": "После been — глагол с -ing: had been *climbing*.",
      "wrong": [
       {
        "a": [
         "climbed"
        ],
        "why": "После been здесь нужен -ing: *climbing*."
       }
      ],
      "pick": {
       "6": "*been* — верно, ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "Tom was happy. He had win the race.",
     "bad": 5,
     "fix": [
      "won"
     ],
     "why": "После had — третья форма: had *won*.",
     "wrong": [
      {
       "a": [
        "winned",
        "wan"
       ],
       "why": "win — неправильный глагол: win — won — *won*."
      }
     ],
     "pick": {
      "4": "*had* — верно, ошибка в глаголе после него."
     },
     "retry": {
      "s": "The plate was in pieces. The cat had break it.",
      "bad": 8,
      "fix": [
       "broken"
      ],
      "why": "После had — третья форма: had *broken*.",
      "wrong": [
       {
        "a": [
         "broke",
         "breaked"
        ],
        "why": "После had — третья форма: break — broke — *broken*."
       }
      ],
      "pick": {
       "7": "*had* — верно, ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "The ground was wet. It has been raining.",
     "bad": 5,
     "fix": [
      "had"
     ],
     "why": "Это прошлое (was): It *had* been raining.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Нужно прошедшее: *had*."
      }
     ],
     "pick": {
      "7": "*raining* — верно, ошибка в слове перед been."
     },
     "retry": {
      "s": "We couldn't get in. Someone has locked the door.",
      "bad": 5,
      "fix": [
       "had"
      ],
      "why": "Это прошлое (couldn't): Someone *had* locked the door.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "Нужно прошедшее: *had*."
       }
      ],
      "pick": {
       "6": "*locked* — верная третья форма, ошибка в слове перед ней."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Итог одного действия (потерял, разбил, выиграл) — *had + V3*. Следы долгого занятия (плакал, бегал, шёл дождь) — *had been + V-ing*. Одно слово в наборе лишнее.",
   "items": [
    {
     "ru": "Её одежда была грязной, потому что она работала в саду.",
     "words": [
      "Her",
      "clothes",
      "were",
      "dirty",
      "because",
      "she",
      "had",
      "been",
      "working",
      "in",
      "the",
      "garden"
     ],
     "extra": [
      "has"
     ],
     "answer": "Her clothes were dirty because she had been working in the garden.",
     "why": "Грязная одежда — следы долгой работы: had been working.",
     "wrong": [
      {
       "a": "Her clothes were dirty because she had working been in the garden",
       "why": "Порядок: had + been + working."
      }
     ],
     "extraWhy": {
      "has": "Это прошлое (were): нужно *had*, а не has."
     },
     "other": "Начни с Her clothes were dirty because …",
     "retry": {
      "ru": "Он запыхался, потому что бежал.",
      "words": [
       "He",
       "was",
       "out",
       "of",
       "breath",
       "because",
       "he",
       "had",
       "been",
       "running"
      ],
      "extra": [
       "run"
      ],
      "answer": "He was out of breath because he had been running.",
      "why": "Запыхался — следы бега: had been running.",
      "wrong": [
       {
        "a": "He was out of breath because he had running been",
        "why": "Порядок: had + been + running."
       }
      ],
      "extraWhy": {
       "run": "После been — глагол с -ing: *running*."
      },
      "other": "Начни с He was out of breath because …"
     }
    },
    {
     "ru": "Билли не мог войти, потому что потерял ключ.",
     "words": [
      "Billy",
      "couldn't",
      "get",
      "in",
      "because",
      "he",
      "had",
      "lost",
      "his",
      "key"
     ],
     "extra": [
      "been"
     ],
     "answer": "Billy couldn't get in because he had lost his key.",
     "why": "Потерял — итог: had lost.",
     "wrong": [
      {
       "a": "Billy couldn't get in because he lost had his key",
       "why": "had стоит перед V3: *had lost*."
      }
     ],
     "extraWhy": {
      "been": "Ключ теряют один раз — это итог: *had lost*, без been."
     },
     "other": "Начни с Billy couldn't get in because …",
     "retry": {
      "ru": "Ваза была разбита, потому что кто-то её уронил.",
      "words": [
       "The",
       "vase",
       "was",
       "broken",
       "because",
       "someone",
       "had",
       "dropped",
       "it"
      ],
      "extra": [
       "been"
      ],
      "answer": "The vase was broken because someone had dropped it.",
      "why": "Уронил — итог: had dropped.",
      "wrong": [
       {
        "a": "The vase was broken because someone dropped had it",
        "why": "had стоит перед V3: *had dropped*."
       }
      ],
      "extraWhy": {
       "been": "Вазу роняют один раз — это итог: *had dropped*, без been."
      },
      "other": "Начни с The vase was broken because …"
     }
    }
   ]
  }
 ]
};
