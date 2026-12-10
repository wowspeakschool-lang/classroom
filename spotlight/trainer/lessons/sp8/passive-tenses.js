/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-passive-tenses",
 "grade": 8,
 "group": "10+",
 "module": "Module 4 · Be Yourself",
 "topic": "Passive Voice",
 "title": "Passive Voice: is being made, has been made, will be made",
 "memo": {
  "rule": "Пассив бывает в любом времени: меняется только {b:be}, а {o:V3} остаётся той же. Чтобы понять время, смотри на be.",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "*прямо сейчас*\nPresent Continuous",
     "{b:am / is / are being} + {o:V3}",
     "My jacket {b:is being} {o:repaired}.\nМою куртку сейчас чинят."
    ],
    [
     "*шло в тот момент*\nPast Continuous",
     "{b:was / were being} + {o:V3}",
     "The costumes {b:were being} {o:made}.\nКостюмы в тот момент шили."
    ],
    [
     "*уже сделано*\nPresent Perfect",
     "{b:has / have been} + {o:V3}",
     "The dress {b:has been} {o:sold}.\nПлатье уже продали."
    ],
    [
     "*сделано раньше другого*\nPast Perfect",
     "{b:had been} + {o:V3}",
     "The cake {b:had been} {o:eaten}.\nТорт (к тому времени) уже съели."
    ],
    [
     "*будет*\nFuture Simple",
     "{b:will be} + {o:V3}",
     "The winner {b:will be} {o:announced}.\nПобедителя объявят."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The road is been repaired.",
    "good": "The road is being repaired.",
    "why": "Процесс сейчас — *being*."
   },
   {
    "bad": "All the tickets have sold.",
    "good": "All the tickets have been sold.",
    "why": "Пассив Present Perfect — *have been* + V3."
   },
   {
    "bad": "The results will announced tomorrow.",
    "good": "The results will be announced tomorrow.",
    "why": "После will — *be* + V3."
   }
  ],
  "remember": "{b:being} — процесс (is / was {b:being} made). {b:been} — после have / has / had (has {b:been} made). Не путай!",
  "note": "Сравни: Bread {b:is} made here — хлеб здесь пекут (обычно). Bread {b:is being} made — хлеб пекут прямо сейчас.",
  "examples": [
   {
    "en": "A new shopping centre is being built in our town.",
    "ru": "В нашем городе строят новый торговый центр."
   },
   {
    "en": "All the tickets have been sold.",
    "ru": "Все билеты уже проданы."
   },
   {
    "en": "When we arrived, the cake had already been eaten.",
    "ru": "Когда мы пришли, торт уже съели."
   },
   {
    "en": "The new collection will be shown in May.",
    "ru": "Новую коллекцию покажут в мае."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "being, been или be?",
   "hint": "*being* — после am/is/are/was/were (процесс). *been* — после have/has/had. *be* — после will.",
   "items": [
    {
     "q": "Look! The windows are ___ cleaned right now.",
     "opts": [
      {
       "t": "being",
       "ok": true,
       "why": "Прямо сейчас, процесс: *are being cleaned*."
      },
      {
       "t": "been",
       "why": "*been* ставят после have/has/had. После are — *being*."
      },
      {
       "t": "be",
       "why": "*be* без изменений — после will или can. После are — *being*."
      }
     ],
     "retry": {
      "q": "Sorry, you can't use the room. It's ___ painted at the moment.",
      "opts": [
       {
        "t": "being",
        "ok": true,
        "why": "В данный момент, процесс: *is being painted*."
       },
       {
        "t": "been",
        "why": "*been* ставят после have/has/had. После is — *being*."
       },
       {
        "t": "be",
        "why": "*be* без изменений — после will или can. После is — *being*."
       }
      ]
     }
    },
    {
     "q": "Good news! My phone has ___ found.",
     "opts": [
      {
       "t": "been",
       "ok": true,
       "why": "После *has* — *been*: has been found."
      },
      {
       "t": "being",
       "why": "*being* ставят после is/are/was/were. После has — *been*."
      },
      {
       "t": "be",
       "why": "После has нужно *been*: has been found."
      }
     ],
     "retry": {
      "q": "All the cakes have ___ sold. There's nothing left.",
      "opts": [
       {
        "t": "been",
        "ok": true,
        "why": "После *have* — *been*: have been sold."
       },
       {
        "t": "being",
        "why": "*being* ставят после is/are/was/were. После have — *been*."
       },
       {
        "t": "be",
        "why": "После have нужно *been*: have been sold."
       }
      ]
     }
    },
    {
     "q": "The new sports centre will ___ opened next month.",
     "opts": [
      {
       "t": "be",
       "ok": true,
       "why": "После *will* — *be*: will be opened."
      },
      {
       "t": "been",
       "why": "*been* ставят после have/has/had. После will — *be*."
      },
      {
       "t": "being",
       "why": "*being* — после is/are/was/were. После will — *be*."
      }
     ],
     "retry": {
      "q": "Don't worry, your order will ___ delivered tomorrow.",
      "opts": [
       {
        "t": "be",
        "ok": true,
        "why": "После *will* — *be*: will be delivered."
       },
       {
        "t": "been",
        "why": "*been* ставят после have/has/had. После will — *be*."
       },
       {
        "t": "being",
        "why": "*being* — после is/are/was/were. После will — *be*."
       }
      ]
     }
    },
    {
     "q": "When we got to the cinema, all the tickets had ___ sold.",
     "opts": [
      {
       "t": "been",
       "ok": true,
       "why": "После *had* — *been*: had been sold."
      },
      {
       "t": "being",
       "why": "*being* ставят после is/are/was/were. После had — *been*."
      },
      {
       "t": "be",
       "why": "После had нужно *been*: had been sold."
      }
     ],
     "retry": {
      "q": "When I got home, the dishes had ___ washed.",
      "opts": [
       {
        "t": "been",
        "ok": true,
        "why": "После *had* — *been*: had been washed."
       },
       {
        "t": "being",
        "why": "*being* ставят после is/are/was/were. После had — *been*."
       },
       {
        "t": "be",
        "why": "После had нужно *been*: had been washed."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Какое время?",
   "hint": "Подсказки времени: right now — *is being*; at 5 yesterday — *was being*; already — *has been*; before we came — *had been*; tomorrow — *will be*.",
   "items": [
    {
     "pairs": [
      {
       "l": "right now",
       "r": "is being made",
       "why": "Прямо сейчас — процесс: *is being* + V3."
      },
      {
       "l": "at five o'clock yesterday",
       "r": "was being made",
       "why": "В определённый момент в прошлом — *was being* + V3."
      },
      {
       "l": "already",
       "r": "has been made",
       "why": "Уже сделано — *has been* + V3."
      },
      {
       "l": "before we came",
       "r": "had been made",
       "why": "Раньше другого события в прошлом — *had been* + V3."
      },
      {
       "l": "next week",
       "r": "will be made",
       "why": "В будущем — *will be* + V3."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "at the moment",
        "r": "are being washed",
        "why": "В данный момент — процесс: *are being* + V3."
       },
       {
        "l": "when I came in yesterday",
        "r": "were being washed",
        "why": "В тот момент в прошлом — *were being* + V3."
       },
       {
        "l": "just",
        "r": "have been washed",
        "why": "Только что сделано — *have been* + V3."
       },
       {
        "l": "by the time Mum got home",
        "r": "had been washed",
        "why": "Раньше другого события в прошлом — *had been* + V3."
       },
       {
        "l": "tomorrow",
        "r": "will be washed",
        "why": "В будущем — *will be* + V3."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в пассив",
   "hint": "Найди подсказку времени, выбери *be* (is being, has been, had been, will be…) и добавь *V3*.",
   "items": [
    {
     "q": "Our classroom ___ (paint) at the moment, so we're having lessons in the library.",
     "answers": [
      "is being painted"
     ],
     "why": "At the moment — процесс сейчас: *is being painted*.",
     "wrong": [
      {
       "a": [
        "is painted"
       ],
       "why": "*is painted* — «красят обычно». А сейчас идёт процесс: *is being painted*."
      },
      {
       "a": [
        "is been painted",
        "has being painted"
       ],
       "why": "Процесс сейчас — *is being* + V3."
      },
      {
       "a": [
        "has been painted"
       ],
       "why": "*has been painted* — «уже покрасили». Но уроки в библиотеке, потому что красят прямо сейчас: *is being painted*."
      }
     ],
     "other": "Нужно: is + being + V3 от paint.",
     "retry": {
      "q": "Please use the other door. This one ___ (repair) at the moment.",
      "answers": [
       "is being repaired"
      ],
      "why": "At the moment — процесс сейчас: *is being repaired*.",
      "wrong": [
       {
        "a": [
         "is repaired"
        ],
        "why": "*is repaired* — «чинят обычно». А сейчас идёт процесс: *is being repaired*."
       },
       {
        "a": [
         "is been repaired",
         "has being repaired"
        ],
        "why": "Процесс сейчас — *is being* + V3."
       },
       {
        "a": [
         "has been repaired"
        ],
        "why": "*has been repaired* — «уже починили». Но дверью пользоваться нельзя — её чинят прямо сейчас: *is being repaired*."
       }
      ],
      "other": "Нужно: is + being + V3 от repair."
     }
    },
    {
     "q": "Hooray! The new computers ___ (already / deliver).",
     "answers": [
      "have already been delivered",
      "have been delivered already"
     ],
     "why": "already — уже сделано: *have already been delivered* (already — между have и been).",
     "wrong": [
      {
       "a": [
        "have been already delivered",
        "already have been delivered"
       ],
       "why": "*already* стоит после have: *have already been delivered*."
      },
      {
       "a": [
        "have already delivered"
       ],
       "why": "Компьютеры сами ничего не доставили — нужно *been*: have already *been* delivered."
      },
      {
       "a": [
        "has already been delivered"
       ],
       "why": "*computers* — много: *have*."
      }
     ],
     "other": "Нужно: have + already + been + V3 от deliver.",
     "retry": {
      "q": "Great news! Your bike ___ (already / repair).",
      "answers": [
       "has already been repaired",
       "has been repaired already"
      ],
      "why": "already — уже сделано: *has already been repaired* (already — между has и been).",
      "wrong": [
       {
        "a": [
         "has been already repaired",
         "already has been repaired"
        ],
        "why": "*already* стоит после has: *has already been repaired*."
       },
       {
        "a": [
         "has already repaired"
        ],
        "why": "Велосипед сам ничего не чинил — нужно *been*: has already *been* repaired."
       },
       {
        "a": [
         "have already been repaired"
        ],
        "why": "*bike* — один: *has*."
       }
      ],
      "other": "Нужно: has + already + been + V3 от repair."
     }
    },
    {
     "q": "The results of the competition ___ (announce) tomorrow.",
     "answers": [
      "will be announced"
     ],
     "why": "Tomorrow — будущее: *will be announced*.",
     "wrong": [
      {
       "a": [
        "will announced",
        "will announce"
       ],
       "why": "После will в пассиве — *be* + V3: *will be announced*."
      },
      {
       "a": [
        "will been announced",
        "will being announced"
       ],
       "why": "После will — просто *be*: *will be announced*."
      },
      {
       "a": [
        "are announced"
       ],
       "why": "tomorrow — будущее: *will be announced*."
      }
     ],
     "other": "Нужно: will + be + V3 от announce.",
     "retry": {
      "q": "A new park ___ (open) next summer.",
      "answers": [
       "will be opened"
      ],
      "why": "Next summer — будущее: *will be opened*.",
      "wrong": [
       {
        "a": [
         "will opened",
         "will open"
        ],
        "why": "Нужен пассив — will + *be* + V3: *will be opened*. (*will open* — «откроется», это не пассив.)"
       },
       {
        "a": [
         "will been opened",
         "will being opened"
        ],
        "why": "После will — просто *be*: *will be opened*."
       },
       {
        "a": [
         "is opened"
        ],
        "why": "next summer — будущее: *will be opened*."
       }
      ],
      "other": "Нужно: will + be + V3 от open."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "being или been?",
   "hint": "*being* — после am/is/are/was/were. *been* — после have/has/had.",
   "items": [
    {
     "cols": [
      "being",
      "been"
     ],
     "why": "am/is/are/was/were + *being* + V3; have/has/had + *been* + V3.",
     "cards": [
      {
       "t": "The road is ___ repaired.",
       "c": 0,
       "why": "После *is* — *being*: is being repaired."
      },
      {
       "t": "The tickets have ___ sold.",
       "c": 1,
       "why": "После *have* — *been*: have been sold."
      },
      {
       "t": "The cake was ___ decorated.",
       "c": 0,
       "why": "После *was* — *being*: was being decorated."
      },
      {
       "t": "My bike has ___ stolen!",
       "c": 1,
       "why": "После *has* — *been*: has been stolen."
      },
      {
       "t": "The costumes were ___ made.",
       "c": 0,
       "why": "После *were* — *being*: were being made."
      },
      {
       "t": "The film had ___ shown before.",
       "c": 1,
       "why": "После *had* — *been*: had been shown."
      }
     ],
     "retry": {
      "cols": [
       "being",
       "been"
      ],
      "why": "am/is/are/was/were + *being* + V3; have/has/had + *been* + V3.",
      "cards": [
       {
        "t": "The car is ___ washed.",
        "c": 0,
        "why": "После *is* — *being*: is being washed."
       },
       {
        "t": "The letters have ___ sent.",
        "c": 1,
        "why": "После *have* — *been*: have been sent."
       },
       {
        "t": "The house was ___ cleaned.",
        "c": 0,
        "why": "После *was* — *being*: was being cleaned."
       },
       {
        "t": "The window has ___ broken.",
        "c": 1,
        "why": "После *has* — *been*: has been broken."
       },
       {
        "t": "The plants were ___ watered.",
        "c": 0,
        "why": "После *were* — *being*: were being watered."
       },
       {
        "t": "The dinner had ___ cooked.",
        "c": 1,
        "why": "После *had* — *been*: had been cooked."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Школьный спектакль",
   "hint": "Сейчас идёт — *is/are being* + V3; уже сделано — *has/have been* + V3; будет — *will be* + V3.",
   "items": [
    {
     "names": [
      "Mrs Hill",
      "Oliver"
     ],
     "scene": "Учительница миссис Хилл и Оливер готовят школьный спектакль.",
     "lines": [
      {
       "who": 0,
       "t": "Oliver, are the costumes ready?"
      },
      {
       "who": 1,
       "t": "Not yet. They ___ right now by the art club.",
       "opts": [
        {
         "t": "are being made",
         "ok": true,
         "why": "Прямо сейчас — процесс: *are being made*."
        },
        {
         "t": "have been made",
         "why": "*have been made* — «уже сшиты». Но они ещё не готовы: *are being made*."
        },
        {
         "t": "are been made",
         "why": "После are — *being*: are being made."
        }
       ]
      },
      {
       "who": 0,
       "t": "And the tickets?"
      },
      {
       "who": 1,
       "t": "Great news — they ___ already! All 200 of them.",
       "opts": [
        {
         "t": "have been sold",
         "ok": true,
         "why": "already — уже сделано: *have been sold*."
        },
        {
         "t": "are being sold",
         "why": "*are being sold* — «продаются сейчас». Но все 200 уже проданы: *have been sold*."
        },
        {
         "t": "have sold",
         "why": "Билеты сами ничего не продали — нужно *been*: have *been* sold."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wonderful! When will the play be shown?"
      },
      {
       "who": 1,
       "t": "It ___ on Friday evening.",
       "opts": [
        {
         "t": "will be shown",
         "ok": true,
         "why": "В пятницу — будущее: *will be shown*."
        },
        {
         "t": "will shown",
         "why": "После will — *be* + V3: *will be shown*."
        },
        {
         "t": "will been shown",
         "why": "После will — просто *be*: *will be shown*."
        }
       ]
      }
     ],
     "why": "are being made — сейчас; have been sold — уже; will be shown — будет.",
     "retry": {
      "names": [
       "Mr Black",
       "Sophie"
      ],
      "scene": "Учитель мистер Блэк и Софи готовят школьную ярмарку.",
      "lines": [
       {
        "who": 0,
        "t": "Sophie, are the cakes ready?"
       },
       {
        "who": 1,
        "t": "Not yet. They ___ right now in the school kitchen.",
        "opts": [
         {
          "t": "are being baked",
          "ok": true,
          "why": "Прямо сейчас — процесс: *are being baked*."
         },
         {
          "t": "have been baked",
          "why": "*have been baked* — «уже испечены». Но они ещё не готовы: *are being baked*."
         },
         {
          "t": "are been baked",
          "why": "После are — *being*: are being baked."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the posters?"
       },
       {
        "who": 1,
        "t": "Good news — they ___ already! They're all over the school.",
        "opts": [
         {
          "t": "have been put up",
          "ok": true,
          "why": "already — уже сделано: *have been put up*."
         },
         {
          "t": "are being put up",
          "why": "*are being put up* — «вешают сейчас». Но они уже висят: *have been put up*."
         },
         {
          "t": "have put up",
          "why": "Плакаты сами ничего не вешали — нужно *been*: have *been* put up."
         }
        ]
       },
       {
        "who": 0,
        "t": "Excellent! When will the fair be opened?"
       },
       {
        "who": 1,
        "t": "It ___ on Saturday morning.",
        "opts": [
         {
          "t": "will be opened",
          "ok": true,
          "why": "В субботу — будущее: *will be opened*."
         },
         {
          "t": "will opened",
          "why": "После will — *be* + V3: *will be opened*."
         },
         {
          "t": "will been opened",
          "why": "После will — просто *be*: *will be opened*."
         }
        ]
       }
      ],
      "why": "are being baked — сейчас; have been put up — уже; will be opened — будет."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай в пассив",
   "hint": "*Что* — в начало. Время не меняется: are building → *is being built*, have stolen → *has been stolen*, will open → *will be opened*. they, someone — убираем.",
   "items": [
    {
     "src": "They are building a new sports centre in our town.",
     "task": "Начни с *A new sports centre …*.",
     "answers": [
      "A new sports centre is being built in our town."
     ],
     "why": "are building — процесс сейчас, значит *is being built*. they убираем.",
     "wrong": [
      {
       "a": [
        "A new sports centre is built in our town."
       ],
       "why": "*is built* — «строят обычно». Здесь процесс сейчас: *is being built*."
      },
      {
       "a": [
        "A new sports centre is been built in our town.",
        "A new sports centre is building in our town."
       ],
       "why": "Процесс сейчас в пассиве — *is being* + V3: *is being built*."
      },
      {
       "a": [
        "A new sports centre is being built in our town by them."
       ],
       "why": "*by them* не нужно: кто строит — неважно."
      }
     ],
     "other": "Нужно: A new sports centre + is being built + in our town.",
     "retry": {
      "src": "They are repairing the bridge at the moment.",
      "task": "Начни с *The bridge …*.",
      "answers": [
       "The bridge is being repaired at the moment."
      ],
      "why": "are repairing — процесс сейчас, значит *is being repaired*. they убираем.",
      "wrong": [
       {
        "a": [
         "The bridge is repaired at the moment."
        ],
        "why": "*is repaired* — «чинят обычно». Здесь процесс сейчас: *is being repaired*."
       },
       {
        "a": [
         "The bridge is been repaired at the moment.",
         "The bridge is repairing at the moment."
        ],
        "why": "Процесс сейчас в пассиве — *is being* + V3: *is being repaired*."
       },
       {
        "a": [
         "The bridge is being repaired at the moment by them."
        ],
        "why": "*by them* не нужно: кто чинит — неважно."
       }
      ],
      "other": "Нужно: The bridge + is being repaired + at the moment."
     }
    },
    {
     "src": "Someone has stolen my phone!",
     "task": "Начни с *My phone …*.",
     "answers": [
      "My phone has been stolen!",
      "My phone's been stolen!"
     ],
     "why": "has stolen — уже случилось, значит *has been stolen*. someone убираем — неизвестно кто.",
     "wrong": [
      {
       "a": [
        "My phone has stolen!"
       ],
       "why": "Телефон сам ничего не украл — нужно *been*: has *been* stolen."
      },
      {
       "a": [
        "My phone has being stolen!",
        "My phone has been stole!"
       ],
       "why": "Present Perfect в пассиве — *has been* + V3: steal – stole – *stolen*."
      },
      {
       "a": [
        "My phone has been stolen by someone!"
       ],
       "why": "*by someone* не нужно: раз неизвестно кто — просто *has been stolen*."
      }
     ],
     "other": "Нужно: My phone + has been + V3 от steal.",
     "retry": {
      "src": "Someone has eaten my sandwich!",
      "task": "Начни с *My sandwich …*.",
      "answers": [
       "My sandwich has been eaten!",
       "My sandwich's been eaten!"
      ],
      "why": "has eaten — уже случилось, значит *has been eaten*. someone убираем — неизвестно кто.",
      "wrong": [
       {
        "a": [
         "My sandwich has eaten!"
        ],
        "why": "Бутерброд сам ничего не съел — нужно *been*: has *been* eaten."
       },
       {
        "a": [
         "My sandwich has being eaten!",
         "My sandwich has been ate!"
        ],
        "why": "Present Perfect в пассиве — *has been* + V3: eat – ate – *eaten*."
       },
       {
        "a": [
         "My sandwich has been eaten by someone!"
        ],
        "why": "*by someone* не нужно: раз неизвестно кто — просто *has been eaten*."
       }
      ],
      "other": "Нужно: My sandwich + has been + V3 от eat."
     }
    },
    {
     "src": "They will open the new shop next month.",
     "task": "Начни с *The new shop …*.",
     "answers": [
      "The new shop will be opened next month."
     ],
     "why": "will open — будущее, значит *will be opened*. they убираем.",
     "wrong": [
      {
       "a": [
        "The new shop will open next month."
       ],
       "why": "Так тоже говорят, но это не пассив. Нам нужно *will be opened*."
      },
      {
       "a": [
        "The new shop will opened next month.",
        "The new shop will been opened next month."
       ],
       "why": "После will — *be* + V3: *will be opened*."
      },
      {
       "a": [
        "The new shop will be opened next month by them."
       ],
       "why": "*by them* не нужно: кто откроет — неважно."
      }
     ],
     "other": "Нужно: The new shop + will be opened + next month.",
     "retry": {
      "src": "They will show the new collection in May.",
      "task": "Начни с *The new collection …*.",
      "answers": [
       "The new collection will be shown in May."
      ],
      "why": "will show — будущее, значит *will be shown*. they убираем.",
      "wrong": [
       {
        "a": [
         "The new collection will shown in May.",
         "The new collection will been shown in May."
        ],
        "why": "После will — *be* + V3: *will be shown*."
       },
       {
        "a": [
         "The new collection will be show in May.",
         "The new collection will be showed in May."
        ],
        "why": "Нужна 3-я форма: show – showed – *shown*."
       },
       {
        "a": [
         "The new collection will be shown in May by them."
        ],
        "why": "*by them* не нужно: кто покажет — неважно."
       }
      ],
      "other": "Нужно: The new collection + will be shown + in May."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь пары: is/was + *being*, has/had + *been*, will + *be*.",
   "items": [
    {
     "q": "Три формы пассива составлены правильно, одна — с ошибкой. Найди её.",
     "why": "is being, will be, had been — верно; после has нужно been, а не being.",
     "cards": [
      {
       "t": "has being made",
       "ok": true,
       "why": "Ошибка: после has — *been*: has *been* made."
      },
      {
       "t": "is being made",
       "why": "Верно: is + being + V3 — процесс сейчас."
      },
      {
       "t": "will be made",
       "why": "Верно: will + be + V3 — будущее."
      },
      {
       "t": "had been made",
       "why": "Верно: had + been + V3."
      }
     ],
     "retry": {
      "q": "Три формы пассива составлены правильно, одна — с ошибкой. Найди её.",
      "why": "were being, have been, will be — верно; после was не бывает been.",
      "cards": [
       {
        "t": "was been sold",
        "ok": true,
        "why": "Ошибка: после was — *being*: was *being* sold (или просто was sold)."
       },
       {
        "t": "were being sold",
        "why": "Верно: were + being + V3 — шло в прошлом."
       },
       {
        "t": "have been sold",
        "why": "Верно: have + been + V3 — уже сделано."
       },
       {
        "t": "will be sold",
        "why": "Верно: will + be + V3 — будущее."
       }
      ]
     }
    },
    {
     "q": "Три предложения — о том, что *уже сделано*, одно — о том, что *происходит сейчас*. Какое лишнее?",
     "why": "has/have been — уже сделано; is being — процесс сейчас.",
     "cards": [
      {
       "t": "The room is being cleaned.",
       "ok": true,
       "why": "Лишнее: *is being cleaned* — убирают прямо сейчас."
      },
      {
       "t": "The room has been cleaned.",
       "why": "Уже сделано: *has been cleaned*."
      },
      {
       "t": "The dishes have been washed.",
       "why": "Уже сделано: *have been washed*."
      },
      {
       "t": "The letter has been sent.",
       "why": "Уже сделано: *has been sent*."
      }
     ],
     "retry": {
      "q": "Три предложения — о том, что *уже сделано*, одно — о том, что *происходит сейчас*. Какое лишнее?",
      "why": "has/have been — уже сделано; is being — процесс сейчас.",
      "cards": [
       {
        "t": "The car is being repaired.",
        "ok": true,
        "why": "Лишнее: *is being repaired* — чинят прямо сейчас."
       },
       {
        "t": "The car has been repaired.",
        "why": "Уже сделано: *has been repaired*."
       },
       {
        "t": "The tickets have been booked.",
        "why": "Уже сделано: *have been booked*."
       },
       {
        "t": "The cake has been eaten.",
        "why": "Уже сделано: *has been eaten*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "Проверь пары: is/are/was/were + *being*, have/has/had + *been*, will + *be*. После них — *V3*.",
   "items": [
    {
     "s": "The road is been repaired at the moment.",
     "bad": 3,
     "fix": [
      "being"
     ],
     "why": "Процесс сейчас: *is being repaired*.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "После is в процессе нужно *being*."
      }
     ],
     "pick": {
      "4": "*repaired* стоит правильно — это V3.",
      "2": "*is* стоит правильно. Ошибка в слове после него."
     },
     "retry": {
      "s": "The walls are been painted right now.",
      "bad": 3,
      "fix": [
       "being"
      ],
      "why": "Процесс сейчас: *are being painted*.",
      "wrong": [
       {
        "a": [
         "be"
        ],
        "why": "После are в процессе нужно *being*."
       }
      ],
      "pick": {
       "4": "*painted* стоит правильно — это V3.",
       "2": "*are* стоит правильно. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "The old bridge has being closed for two weeks.",
     "bad": 4,
     "fix": [
      "been"
     ],
     "why": "После has — *been*: has been closed.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "После has нужно *been*."
      }
     ],
     "pick": {
      "5": "*closed* стоит правильно — это V3.",
      "3": "*has* стоит правильно. Ошибка в слове после него."
     },
     "retry": {
      "s": "By 2020 the old factory had being closed.",
      "bad": 6,
      "fix": [
       "been"
      ],
      "why": "После had — *been*: had been closed.",
      "wrong": [
       {
        "a": [
         "be"
        ],
        "why": "После had нужно *been*."
       }
      ],
      "pick": {
       "7": "*closed* стоит правильно — это V3.",
       "5": "*had* стоит правильно. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "The winner will be announce tomorrow.",
     "bad": 4,
     "fix": [
      "announced"
     ],
     "why": "После will be — *V3*: announced.",
     "wrong": [
      {
       "a": [
        "announcing",
        "announces"
       ],
       "why": "После be в пассиве — *V3*: announced."
      }
     ],
     "pick": {
      "3": "*be* стоит правильно: will be.",
      "2": "*will* стоит правильно."
     },
     "retry": {
      "s": "The new collection will be show in May.",
      "bad": 5,
      "fix": [
       "shown"
      ],
      "why": "После will be — *V3*: show – showed – *shown*.",
      "wrong": [
       {
        "a": [
         "showed",
         "showing"
        ],
        "why": "Нужна 3-я форма: show – showed – *shown*."
       }
      ],
      "pick": {
       "4": "*be* стоит правильно: will be.",
       "3": "*will* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "is/was + *being*, has/had + *been*, will + *be* — и потом V3.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "is/was being, has/had been, will be + V3.",
     "rows": [
      {
       "s": "Look! The car is being washed.",
       "ok": true,
       "why": "Процесс сейчас: *is being washed*. Всё верно.",
       "brief": "is being + V3."
      },
      {
       "s": "The letter has being sent.",
       "ok": false,
       "why": "После has — *been*: The letter has *been* sent.",
       "brief": "Нужно been."
      },
      {
       "s": "The new school will be opened next year.",
       "ok": true,
       "why": "Будущее: *will be opened*. Всё верно.",
       "brief": "will be + V3."
      },
      {
       "s": "When I came, the dinner had been cooked.",
       "ok": true,
       "why": "Раньше другого события: *had been cooked*. Всё верно.",
       "brief": "had been + V3."
      },
      {
       "s": "The bridge was been built.",
       "ok": false,
       "why": "После was не бывает been: The bridge *was built* (или was being built — шло в тот момент).",
       "brief": "Нужно was built."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "is/was being, has/had been, will be + V3.",
      "rows": [
       {
        "s": "Listen! A song is being played on the radio.",
        "ok": true,
        "why": "Процесс сейчас: *is being played*. Всё верно.",
        "brief": "is being + V3."
       },
       {
        "s": "The plants have being watered.",
        "ok": false,
        "why": "После have — *been*: The plants have *been* watered.",
        "brief": "Нужно been."
       },
       {
        "s": "The match will be shown on TV.",
        "ok": true,
        "why": "Будущее: *will be shown*. Всё верно.",
        "brief": "will be + V3."
       },
       {
        "s": "When we arrived, the pizza had been eaten.",
        "ok": true,
        "why": "Раньше другого события: *had been eaten*. Всё верно.",
        "brief": "had been + V3."
       },
       {
        "s": "The cake will being made tomorrow.",
        "ok": false,
        "why": "После will — *be*: The cake *will be made* tomorrow.",
        "brief": "Нужно will be."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Что — в начало, потом нужная форма be (will be, have been, is being) и V3.",
   "items": [
    {
     "ru": "Новую коллекцию покажут в мае.",
     "words": [
      "the",
      "new",
      "collection",
      "will",
      "be",
      "shown",
      "in",
      "May"
     ],
     "answer": "The new collection will be shown in May.",
     "why": "*will be shown* — будущее в пассиве.",
     "extra": [
      "being"
     ],
     "extraWhy": {
      "being": "После will — просто *be*: will be shown."
     },
     "wrong": [
      {
       "a": "the new collection will shown be in May",
       "why": "Сначала *be*, потом V3: *will be shown*."
      }
     ],
     "other": "Начни с The new collection will be shown …",
     "retry": {
      "ru": "Новый парк откроют летом.",
      "words": [
       "the",
       "new",
       "park",
       "will",
       "be",
       "opened",
       "in",
       "summer"
      ],
      "answer": "The new park will be opened in summer.",
      "why": "*will be opened* — будущее в пассиве.",
      "extra": [
       "being"
      ],
      "extraWhy": {
       "being": "После will — просто *be*: will be opened."
      },
      "wrong": [
       {
        "a": "the new park will opened be in summer",
        "why": "Сначала *be*, потом V3: *will be opened*."
       }
      ],
      "other": "Начни с The new park will be opened …"
     }
    },
    {
     "ru": "Все билеты уже проданы.",
     "words": [
      "all",
      "the",
      "tickets",
      "have",
      "already",
      "been",
      "sold"
     ],
     "answer": "All the tickets have already been sold.",
     "why": "*have already been sold* — уже сделано; already — между have и been.",
     "extra": [
      "being"
     ],
     "extraWhy": {
      "being": "После have — *been*, а не being."
     },
     "alt": [
      "All the tickets have been sold already."
     ],
     "wrong": [
      {
       "a": "all the tickets have been already sold",
       "why": "*already* ставим между have и been: *have already been sold*."
      }
     ],
     "other": "Начни с All the tickets have already been sold.",
     "retry": {
      "ru": "Мой велосипед уже починили.",
      "words": [
       "my",
       "bike",
       "has",
       "already",
       "been",
       "repaired"
      ],
      "answer": "My bike has already been repaired.",
      "why": "*has already been repaired* — уже сделано; already — между has и been.",
      "extra": [
       "being"
      ],
      "extraWhy": {
       "being": "После has — *been*, а не being."
      },
      "alt": [
       "My bike has been repaired already."
      ],
      "wrong": [
       {
        "a": "my bike has been already repaired",
        "why": "*already* ставим между has и been: *has already been repaired*."
       }
      ],
      "other": "Начни с My bike has already been repaired."
     }
    }
   ]
  }
 ]
};
