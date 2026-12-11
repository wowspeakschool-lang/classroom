/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-passive-tenses",
 "grade": 9,
 "group": "10+",
 "module": "Module 6 · Town & Community",
 "topic": "Passive Voice",
 "title": "Passive Voice: is being built, has been opened, will have been finished",
 "memo": {
  "rule": "Пассив в других временах — та же схема *be + 3-я форма*, только *be* меняется: {o:being} — «прямо сейчас / в тот момент», {o:been} — «уже», {o:will be} — «будет».",
  "table": {
   "head": [
    "Время и форма",
    "Пример"
   ],
   "rows": [
    [
     "*Present Continuous*\nam / is / are {o:being} + {g:V3}",
     "The road {b:is} {o:being} {g:repaired}.\nДорогу сейчас ремонтируют."
    ],
    [
     "*Past Continuous*\nwas / were {o:being} + {g:V3}",
     "The bridge {b:was} {o:being} {g:painted} when we passed.\nМост красили, когда мы проходили мимо."
    ],
    [
     "*Present Perfect*\nhas / have {o:been} + {g:V3}",
     "A new park {b:has} {o:been} {g:opened}.\nОткрыли новый парк."
    ],
    [
     "*Past Perfect*\nhad {o:been} + {g:V3}",
     "The tickets {b:had} {o:been} {g:sold} before we arrived.\nБилеты распродали ещё до нашего прихода."
    ],
    [
     "*Future Simple*\nwill {o:be} + {g:V3}",
     "The stadium {b:will} {o:be} {g:finished} next year.\nСтадион достроят в следующем году."
    ],
    [
     "*Future Perfect*\nwill have {o:been} + {g:V3}",
     "The road {b:will have} {o:been} {g:repaired} by May.\nК маю дорогу уже отремонтируют."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The road is repairing now.",
    "good": "The road is being repaired now.",
    "why": "Дорога сама не ремонтирует: is *being* + V3."
   },
   {
    "bad": "A new school has built.",
    "good": "A new school has been built.",
    "why": "Не забудь *been*: has been built."
   },
   {
    "bad": "The park will been finished in June.",
    "good": "The park will be finished in June.",
    "why": "После will — *be*; been — только в will have been."
   }
  ],
  "remember": "Процесс — *being*. Уже (has, had, will have) — *been*. После will — *be*. Последнее слово всегда 3-я форма.",
  "examples": [
   {
    "en": "The museum is being repaired this week.",
    "ru": "На этой неделе музей ремонтируют."
   },
   {
    "en": "When I arrived, lunch was being served.",
    "ru": "Когда я пришёл, как раз подавали обед."
   },
   {
    "en": "The old post office has been turned into a café.",
    "ru": "Старую почту превратили в кафе."
   },
   {
    "en": "A new hospital will be built next year.",
    "ru": "В следующем году построят новую больницу."
   },
   {
    "en": "By 2030 the new metro line will have been finished.",
    "ru": "К 2030 году новую линию метро уже достроят."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Когда это происходит?",
   "say": "Соедини ситуацию с предложением.",
   "hint": "Сейчас — is being; уже — has been; будущее — will be; к моменту в будущем — will have been; процесс в прошлом — was being.",
   "items": [
    {
     "pairs": [
      {
       "l": "Строят прямо сейчас",
       "r": "The bridge is being built.",
       "why": "Процесс сейчас — *is being* + V3."
      },
      {
       "l": "Уже построили",
       "r": "The bridge has been built.",
       "why": "Уже, результат — *has been* + V3."
      },
      {
       "l": "Построят в будущем",
       "r": "The bridge will be built.",
       "why": "Будущее — *will be* + V3."
      },
      {
       "l": "Будет готов к какому-то сроку",
       "r": "The bridge will have been built by then.",
       "why": "К моменту в будущем — *will have been* + V3."
      },
      {
       "l": "Строили в тот момент в прошлом",
       "r": "The bridge was being built.",
       "why": "Процесс в прошлом — *was being* + V3."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Ремонтируют прямо сейчас",
        "r": "The road is being repaired.",
        "why": "Процесс сейчас — *is being* + V3."
       },
       {
        "l": "Уже отремонтировали",
        "r": "The road has been repaired.",
        "why": "Уже, результат — *has been* + V3."
       },
       {
        "l": "Отремонтируют в будущем",
        "r": "The road will be repaired.",
        "why": "Будущее — *will be* + V3."
       },
       {
        "l": "Будет готова к какому-то сроку",
        "r": "The road will have been repaired by then.",
        "why": "К моменту в будущем — *will have been* + V3."
       },
       {
        "l": "Ремонтировали в тот момент в прошлом",
        "r": "The road was being repaired.",
        "why": "Процесс в прошлом — *was being* + V3."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Сейчас — is being; уже — has been; к сроку в будущем — will have been. Последнее слово — V3.",
   "items": [
    {
     "q": "Sorry, you can't use the pool today. It ___.",
     "opts": [
      {
       "t": "is being cleaned",
       "ok": true,
       "why": "Бассейн чистят прямо сейчас: *is being cleaned*."
      },
      {
       "t": "is cleaning",
       "why": "Бассейн сам ничего не чистит — его чистят: *is being cleaned*."
      },
      {
       "t": "has cleaned",
       "why": "Бассейн сам ничего не чистил. Нужен пассив: *is being cleaned*."
      }
     ],
     "retry": {
      "q": "We can't drive down Green Street. It ___.",
      "opts": [
       {
        "t": "is being repaired",
        "ok": true,
        "why": "Улицу ремонтируют прямо сейчас: *is being repaired*."
       },
       {
        "t": "is repairing",
        "why": "Улица сама ничего не ремонтирует — её ремонтируют: *is being repaired*."
       },
       {
        "t": "has repaired",
        "why": "Улица сама ничего не ремонтировала. Нужен пассив: *is being repaired*."
       }
      ]
     }
    },
    {
     "q": "Great news! A new skate park ___ in our town.",
     "opts": [
      {
       "t": "has been built",
       "ok": true,
       "why": "Уже построили, новость: *has been built*."
      },
      {
       "t": "has built",
       "why": "Парк сам ничего не строил. Нужно *has been built*."
      },
      {
       "t": "has being built",
       "why": "После has — *been*, а не being: has been built."
      }
     ],
     "retry": {
      "q": "Look! The old fountain in the square ___.",
      "opts": [
       {
        "t": "has been restored",
        "ok": true,
        "why": "Уже отреставрировали, видно результат: *has been restored*."
       },
       {
        "t": "has restored",
        "why": "Фонтан сам ничего не реставрировал. Нужно *has been restored*."
       },
       {
        "t": "has being restored",
        "why": "После has — *been*, а не being: has been restored."
       }
      ]
     }
    },
    {
     "q": "By the end of next year, the new metro line ___.",
     "opts": [
      {
       "t": "will have been finished",
       "ok": true,
       "why": "К сроку в будущем (by the end of next year): *will have been finished*."
      },
      {
       "t": "will have finished",
       "why": "Линию метро достраивают люди, она сама ничего не заканчивает: *will have been finished*."
      },
      {
       "t": "will been finished",
       "why": "Так не бывает: после will — be или have been. Нужно *will have been finished*."
      }
     ],
     "retry": {
      "q": "By 2030, ten new schools ___ in the region.",
      "opts": [
       {
        "t": "will have been built",
        "ok": true,
        "why": "К сроку в будущем (by 2030): *will have been built*."
       },
       {
        "t": "will have built",
        "why": "Школы сами ничего не строят: *will have been built*."
       },
       {
        "t": "will been built",
        "why": "Так не бывает: после will — be или have been. Нужно *will have been built*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши нужную форму",
   "say": "Впиши глагол из скобок в пассиве.",
   "hint": "Процесс — being + V3; уже (had) — been + V3; будущее — will be + V3.",
   "items": [
    {
     "q": "When we arrived, the hall was still ___ (decorate), so we helped.",
     "answers": [
      "being decorated"
     ],
     "why": "Процесс в тот момент (still): was *being decorated*.",
     "wrong": [
      {
       "a": [
        "decorated"
       ],
       "why": "was decorated — «украсили (и всё)». Но still — работа ещё шла: *being decorated*."
      },
      {
       "a": [
        "decorating"
       ],
       "why": "Зал сам ничего не украшал — его украшали: *being decorated*."
      }
     ],
     "other": "Процесс в прошлом — was / were being + V3.",
     "retry": {
      "q": "At 6 pm yesterday the main road was still ___ (repair).",
      "answers": [
       "being repaired"
      ],
      "why": "Процесс в тот момент (still): was *being repaired*.",
      "wrong": [
       {
        "a": [
         "repaired"
        ],
        "why": "was repaired — «отремонтировали (и всё)». Но still — работа ещё шла: *being repaired*."
       },
       {
        "a": [
         "repairing"
        ],
        "why": "Дорога сама ничего не ремонтировала — её ремонтировали: *being repaired*."
       }
      ],
      "other": "Процесс в прошлом — was / were being + V3."
     }
    },
    {
     "q": "When we got to the cinema, all the tickets had already ___ (sell).",
     "answers": [
      "been sold"
     ],
     "why": "Раньше другого события в прошлом: had *been sold*.",
     "wrong": [
      {
       "a": [
        "sold"
       ],
       "why": "had sold — «билеты продали (что-то)». Их самих продали: had *been sold*."
      },
      {
       "a": [
        "being sold"
       ],
       "why": "После had — *been*, а не being."
      }
     ],
     "other": "Уже к моменту в прошлом — had been + V3.",
     "retry": {
      "q": "By the time we arrived, the cake had ___ (eat).",
      "answers": [
       "been eaten"
      ],
      "why": "Раньше другого события в прошлом: had *been eaten*.",
      "wrong": [
       {
        "a": [
         "eaten"
        ],
        "why": "had eaten — «торт съел (что-то)». Его самого съели: had *been eaten*."
       },
       {
        "a": [
         "being eaten"
        ],
        "why": "После had — *been*, а не being."
       }
      ],
      "other": "Уже к моменту в прошлом — had been + V3."
     }
    },
    {
     "q": "A new hospital ___ (build) in our town next year.",
     "answers": [
      "will be built",
      "is going to be built"
     ],
     "why": "Будущее (next year): *will be built*.",
     "wrong": [
      {
       "a": [
        "will build"
       ],
       "why": "Больница сама ничего не строит — её построят: *will be built*."
      },
      {
       "a": [
        "will been built"
       ],
       "why": "После will — *be*: will be built."
      }
     ],
     "other": "Будущее — will be + V3.",
     "retry": {
      "q": "The results of the competition ___ (announce) tomorrow.",
      "answers": [
       "will be announced",
       "are going to be announced"
      ],
      "why": "Будущее (tomorrow): *will be announced*.",
      "wrong": [
       {
        "a": [
         "will announce"
        ],
        "why": "Результаты сами ничего не объявляют — их объявят: *will be announced*."
       },
       {
        "a": [
         "will been announced"
        ],
        "why": "После will — *be*: will be announced."
       }
      ],
      "other": "Будущее — will be + V3."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "being или been?",
   "say": "Что нужно на месте пропуска? Разложи по столбикам.",
   "hint": "*being* — процесс (is / are / was being). *been* — после has / have / had / will have.",
   "items": [
    {
     "cols": [
      "being (процесс)",
      "been (после has / had / will have)"
     ],
     "why": "being — после am / is / are / was / were; been — после has / have / had / will have.",
     "cards": [
      {
       "t": "The road is … repaired right now.",
       "c": 0,
       "why": "is + *being* + V3 — процесс сейчас."
      },
      {
       "t": "The road has … repaired.",
       "c": 1,
       "why": "has + *been* + V3 — уже."
      },
      {
       "t": "The house was … painted when we arrived.",
       "c": 0,
       "why": "was + *being* + V3 — процесс в тот момент."
      },
      {
       "t": "The tickets had … sold before the show.",
       "c": 1,
       "why": "had + *been* + V3 — раньше другого события."
      },
      {
       "t": "The new park will have … finished by June.",
       "c": 1,
       "why": "will have + *been* + V3 — к сроку."
      },
      {
       "t": "The windows are … cleaned at the moment.",
       "c": 0,
       "why": "are + *being* + V3 — процесс сейчас."
      }
     ],
     "retry": {
      "cols": [
       "being (процесс)",
       "been (после has / had / will have)"
      ],
      "why": "being — после am / is / are / was / were; been — после has / have / had / will have.",
      "cards": [
       {
        "t": "Our car is … washed at the moment.",
        "c": 0,
        "why": "is + *being* + V3 — процесс сейчас."
       },
       {
        "t": "The letters have … sent.",
        "c": 1,
        "why": "have + *been* + V3 — уже."
       },
       {
        "t": "The bridge was … built when we moved here.",
        "c": 0,
        "why": "was + *being* + V3 — процесс в тот момент."
       },
       {
        "t": "The guests had … invited a week before the party.",
        "c": 1,
        "why": "had + *been* + V3 — раньше другого события."
       },
       {
        "t": "The museum will have … rebuilt by 2030.",
        "c": 1,
        "why": "will have + *been* + V3 — к сроку."
       },
       {
        "t": "Lunch is … served in the hall now.",
        "c": 0,
        "why": "is + *being* + V3 — процесс сейчас."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай в пассив",
   "say": "Перепиши предложение по заданию.",
   "hint": "Предмет — в начало. are painting → is being painted; has opened → has been opened. Кто делает — после by (можно не писать).",
   "items": [
    {
     "src": "Workers are painting the school.",
     "task": "Начни с *The school…*",
     "answers": [
      "The school is being painted by workers.",
      "The school is being painted."
     ],
     "why": "Процесс сейчас: is *being* + V3.",
     "wrong": [
      {
       "a": [
        "The school is painting by workers."
       ],
       "why": "Школа сама не красит: is *being* painted."
      },
      {
       "a": [
        "The school is been painted by workers."
       ],
       "why": "Процесс — *being*, а не been."
      }
     ],
     "other": "Схема: The school + is being painted (+ by workers).",
     "retry": {
      "src": "Builders are repairing the old bridge.",
      "task": "Начни с *The old bridge…*",
      "answers": [
       "The old bridge is being repaired by builders.",
       "The old bridge is being repaired."
      ],
      "why": "Процесс сейчас: is *being* + V3.",
      "wrong": [
       {
        "a": [
         "The old bridge is repairing by builders."
        ],
        "why": "Мост сам не ремонтирует: is *being* repaired."
       },
       {
        "a": [
         "The old bridge is been repaired by builders."
        ],
        "why": "Процесс — *being*, а не been."
       }
      ],
      "other": "Схема: The old bridge + is being repaired (+ by builders)."
     }
    },
    {
     "src": "The council has opened a new playground.",
     "task": "Начни с *A new playground…*",
     "answers": [
      "A new playground has been opened by the council.",
      "A new playground has been opened."
     ],
     "why": "Уже: has *been* + V3.",
     "wrong": [
      {
       "a": [
        "A new playground has opened by the council."
       ],
       "why": "Не забудь *been*: has been opened."
      },
      {
       "a": [
        "A new playground has being opened by the council."
       ],
       "why": "После has — *been*, а не being."
      }
     ],
     "other": "Схема: A new playground + has been opened (+ by the council).",
     "retry": {
      "src": "The town council has planted a hundred trees.",
      "task": "Начни с *A hundred trees…*",
      "answers": [
       "A hundred trees have been planted by the town council.",
       "A hundred trees have been planted."
      ],
      "why": "Уже, trees — много: have *been* + V3.",
      "wrong": [
       {
        "a": [
         "A hundred trees has been planted by the town council."
        ],
        "why": "trees — много: *have* been planted."
       },
       {
        "a": [
         "A hundred trees have planted by the town council."
        ],
        "why": "Не забудь *been*: have been planted."
       }
      ],
      "other": "Схема: A hundred trees + have been planted (+ by the town council)."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Город меняется",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Процесс — is being; уже — has been; будущее — will be; к сроку — will have been.",
   "items": [
    {
     "names": [
      "Grandad",
      "Lily"
     ],
     "scene": "Лили гуляет с дедушкой по городу.",
     "lines": [
      {
       "who": 0,
       "t": "Our town has changed so much! Look, the old cinema ___.",
       "opts": [
        {
         "t": "has been knocked down",
         "ok": true,
         "why": "Уже снесли: *has been knocked down*."
        },
        {
         "t": "has knocked down",
         "why": "Кинотеатр сам ничего не сносил. Нужно *has been knocked down*."
        },
        {
         "t": "has being knocked down",
         "why": "После has — *been*, а не being."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, and a new shopping centre ___ there next year.",
       "opts": [
        {
         "t": "will be built",
         "ok": true,
         "why": "Будущее (next year): *will be built*."
        },
        {
         "t": "will build",
         "why": "Торговый центр сам ничего не строит: *will be built*."
        },
        {
         "t": "will been built",
         "why": "После will — *be*: will be built."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what's happening at the station?"
      },
      {
       "who": 1,
       "t": "It ___ at the moment. It'll be ready in May.",
       "opts": [
        {
         "t": "is being modernised",
         "ok": true,
         "why": "Работы идут сейчас: *is being modernised*."
        },
        {
         "t": "is modernising",
         "why": "Вокзал сам ничего не модернизирует: *is being modernised*."
        },
        {
         "t": "has been modernised",
         "why": "has been — «уже сделали». А он будет готов только в мае: *is being modernised*."
        }
       ]
      },
      {
       "who": 0,
       "t": "In May? I hope all the work ___ by then!",
       "opts": [
        {
         "t": "will have been finished",
         "ok": true,
         "why": "К сроку (by then): *will have been finished*."
        },
        {
         "t": "will have been finish",
         "why": "В конце — 3-я форма: finished."
        },
        {
         "t": "will been finished",
         "why": "Так не бывает: после will — be или have been. Нужно *will have been finished*."
        }
       ]
      }
     ],
     "why": "has been + V3 — уже; will be + V3 — будет; is being + V3 — сейчас; will have been + V3 — к сроку.",
     "retry": {
      "names": [
       "Tom",
       "Lily"
      ],
      "scene": "Том спрашивает Лили, почему уроки проходят в библиотеке.",
      "lines": [
       {
        "who": 0,
        "t": "Why are we having lessons in the library?"
       },
       {
        "who": 1,
        "t": "Because our classroom ___.",
        "opts": [
         {
          "t": "is being painted",
          "ok": true,
          "why": "Красят прямо сейчас: *is being painted*."
         },
         {
          "t": "is painting",
          "why": "Класс сам ничего не красит: *is being painted*."
         },
         {
          "t": "has painted",
          "why": "Класс сам ничего не красил. Нужен пассив: *is being painted*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh! And what about the new computers?"
       },
       {
        "who": 1,
        "t": "They ___ yet.",
        "opts": [
         {
          "t": "haven't been delivered",
          "ok": true,
          "why": "Ещё не (yet): *haven't been delivered*."
         },
         {
          "t": "haven't delivered",
          "why": "Компьютеры сами ничего не доставляли: *haven't been delivered*."
         },
         {
          "t": "haven't being delivered",
          "why": "После have — *been*, а не being."
         }
        ]
       },
       {
        "who": 0,
        "t": "When will everything be ready?"
       },
       {
        "who": 1,
        "t": "The head teacher says everything ___ by Monday.",
        "opts": [
         {
          "t": "will have been finished",
          "ok": true,
          "why": "К сроку (by Monday): *will have been finished*."
         },
         {
          "t": "will been finished",
          "why": "Так не бывает: после will — be или have been."
         },
         {
          "t": "will have be finished",
          "why": "После will have — *been*: will have been finished."
         }
        ]
       }
      ],
      "why": "is being + V3 — сейчас; haven't been + V3 — ещё не; will have been + V3 — к сроку."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Процесс — being + V3. После will — be; после has — been.",
   "items": [
    {
     "s": "The new road is building now.",
     "bad": 4,
     "fix": [
      "being built"
     ],
     "why": "Дорога сама не строит: is *being built*.",
     "wrong": [
      {
       "a": [
        "built"
       ],
       "why": "is built — так бывает регулярно. now — процесс: *being built*."
      }
     ],
     "pick": {
      "3": "*is* на месте: процесс сейчас. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Our school is painting this week.",
      "bad": 3,
      "fix": [
       "being painted"
      ],
      "why": "Школа сама не красит: is *being painted*.",
      "wrong": [
       {
        "a": [
         "painted"
        ],
        "why": "is painted — так бывает регулярно. this week — процесс: *being painted*."
       }
      ],
      "pick": {
       "2": "*is* на месте: процесс сейчас. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "The new pool will been built next spring.",
     "bad": 4,
     "fix": [
      "be"
     ],
     "why": "После will — *be*: will be built.",
     "wrong": [
      {
       "a": [
        "being"
       ],
       "why": "После will — *be*: will be built."
      }
     ],
     "pick": {
      "5": "*built* на месте: 3-я форма в конце."
     },
     "retry": {
      "s": "The bridge has be repaired.",
      "bad": 3,
      "fix": [
       "been"
      ],
      "why": "После has — *been*: has been repaired.",
      "wrong": [
       {
        "a": [
         "being"
        ],
        "why": "После has — *been*, а не being."
       }
      ],
      "pick": {
       "4": "*repaired* на месте: 3-я форма в конце."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Пассив: be (в любой форме: is being, has been, will be) + V3.",
   "items": [
    {
     "q": "Какая форма НЕ пассив?",
     "cards": [
      {
       "t": "has painted",
       "ok": true,
       "why": "has painted — «(кто-то) покрасил сам». Нет been — это не пассив."
      },
      {
       "t": "is being built",
       "why": "Пассив: is being + V3."
      },
      {
       "t": "has been painted",
       "why": "Пассив: has been + V3."
      },
      {
       "t": "will be opened",
       "why": "Пассив: will be + V3."
      },
      {
       "t": "had been sold",
       "why": "Пассив: had been + V3."
      }
     ],
     "why": "Пассив — be + V3. Без be и V3 — это обычное действие.",
     "retry": {
      "q": "Какая форма НЕ пассив?",
      "cards": [
       {
        "t": "is repairing",
        "ok": true,
        "why": "is repairing — «(кто-то) чинит сам». Нет being + V3 — это не пассив."
       },
       {
        "t": "was being cleaned",
        "why": "Пассив: was being + V3."
       },
       {
        "t": "will have been finished",
        "why": "Пассив: will have been + V3."
       },
       {
        "t": "have been sent",
        "why": "Пассив: have been + V3."
       },
       {
        "t": "will be built",
        "why": "Пассив: will be + V3."
       }
      ],
      "why": "Пассив — be + V3. Без be и V3 — это обычное действие."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "being — процесс; been — после has / had / will have; после will — be.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "The town hall is being painted at the moment.",
       "ok": true,
       "why": "Всё верно: is being + V3.",
       "brief": "is being + V3."
      },
      {
       "s": "A new bridge has built over the river.",
       "ok": false,
       "why": "Не хватает been: A new bridge *has been built*.",
       "brief": "has been built."
      },
      {
       "s": "The tickets had been sold before we arrived.",
       "ok": true,
       "why": "Всё верно: had been + V3.",
       "brief": "had been + V3."
      },
      {
       "s": "The stadium will be finish next year.",
       "ok": false,
       "why": "В конце — 3-я форма: will be *finished*.",
       "brief": "will be finished."
      },
      {
       "s": "By 2030 the new road will have been built.",
       "ok": true,
       "why": "Всё верно: will have been + V3.",
       "brief": "will have been + V3."
      }
     ],
     "why": "is being / was being + V3; has / had / will have been + V3; will be + V3.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "The streets are being cleaned now.",
        "ok": true,
        "why": "Всё верно: are being + V3.",
        "brief": "are being + V3."
       },
       {
        "s": "The old school has been knocked down.",
        "ok": true,
        "why": "Всё верно: has been + V3.",
        "brief": "has been + V3."
       },
       {
        "s": "When we came, the room was cleaning.",
        "ok": false,
        "why": "Комната сама не убирает: the room *was being cleaned*.",
        "brief": "was being cleaned."
       },
       {
        "s": "The film will being shown next week.",
        "ok": false,
        "why": "После will — *be*: will be shown.",
        "brief": "will be shown."
       },
       {
        "s": "By Friday all the posters will have been printed.",
        "ok": true,
        "why": "Всё верно: will have been + V3.",
        "brief": "will have been + V3."
       }
      ],
      "why": "is being / was being + V3; has / had / will have been + V3; will be + V3."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Сейчас — is being + V3. К сроку — will have been + V3.",
   "items": [
    {
     "ru": "Сейчас строят новый мост.",
     "words": [
      "A",
      "new",
      "bridge",
      "is",
      "being",
      "built",
      "now"
     ],
     "extra": [
      "been"
     ],
     "answer": "A new bridge is being built now.",
     "why": "Процесс сейчас: is being + V3.",
     "extraWhy": {
      "been": "Процесс сейчас — *being*, а не been."
     },
     "wrong": [
      {
       "a": "A new bridge is built being now.",
       "why": "Порядок: is + being + V3 — is being built."
      }
     ],
     "other": "Начни с A new bridge is being built, потом now.",
     "retry": {
      "ru": "Сейчас ремонтируют нашу улицу.",
      "words": [
       "Our",
       "street",
       "is",
       "being",
       "repaired",
       "now"
      ],
      "extra": [
       "been"
      ],
      "answer": "Our street is being repaired now.",
      "why": "Процесс сейчас: is being + V3.",
      "extraWhy": {
       "been": "Процесс сейчас — *being*, а не been."
      },
      "wrong": [
       {
        "a": "Our street is repaired being now.",
        "why": "Порядок: is + being + V3 — is being repaired."
       }
      ],
      "other": "Начни с Our street is being repaired, потом now.",
      "alt": [
       "Now our street is being repaired."
      ]
     },
     "alt": [
      "Now a new bridge is being built."
     ]
    },
    {
     "ru": "К июню парк уже откроют.",
     "words": [
      "The",
      "park",
      "will",
      "have",
      "been",
      "opened",
      "by",
      "June"
     ],
     "extra": [
      "being"
     ],
     "answer": "The park will have been opened by June.",
     "why": "К сроку в будущем: will have been + V3.",
     "extraWhy": {
      "being": "После will have — *been*, а не being."
     },
     "wrong": [
      {
       "a": "The park will been have opened by June.",
       "why": "Порядок: will + have + been + V3."
      }
     ],
     "other": "Начни с The park will have been opened, потом by June.",
     "retry": {
      "ru": "К 2030 году новую школу уже построят.",
      "words": [
       "A",
       "new",
       "school",
       "will",
       "have",
       "been",
       "built",
       "by",
       "2030"
      ],
      "extra": [
       "being"
      ],
      "answer": "A new school will have been built by 2030.",
      "why": "К сроку в будущем: will have been + V3.",
      "extraWhy": {
       "being": "После will have — *been*, а не being."
      },
      "wrong": [
       {
        "a": "A new school will been have built by 2030.",
        "why": "Порядок: will + have + been + V3."
       }
      ],
      "other": "Начни с A new school will have been built, потом by 2030.",
      "alt": [
       "By 2030 a new school will have been built."
      ]
     },
     "alt": [
      "By June the park will have been opened."
     ]
    }
   ]
  }
 ]
};
