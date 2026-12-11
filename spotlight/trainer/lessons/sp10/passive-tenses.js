/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-passive-tenses",
 "grade": 10,
 "group": "10+",
 "module": "Module 7 · Let's have fun",
 "topic": "Passive Voice",
 "title": "Passive tenses: is being built, has been sold, will be shown",
 "memo": {
  "rule": "В пассиве по временам меняется только *be*. В конце всегда стоит *V3* — он не меняется никогда.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "Present Continuous",
     "{b:am / is / are}\n{o:being} + V3",
     "The stage {b:is} {o:being} painted.\nСцену сейчас красят."
    ],
    [
     "Past Continuous",
     "{b:was / were}\n{o:being} + V3",
     "The rides {b:were} {o:being} checked.\nАттракционы в тот момент проверяли."
    ],
    [
     "Present Perfect",
     "{b:has / have}\n{o:been} + V3",
     "All the tickets {b:have} {o:been} sold.\nВсе билеты уже проданы."
    ],
    [
     "Past Perfect",
     "{b:had}\n{o:been} + V3",
     "The show {b:had} {o:been} cancelled.\nШоу к тому времени уже отменили."
    ],
    [
     "Future Simple",
     "{b:will}\n{o:be} + V3",
     "The film {b:will} {o:be} shown on Friday.\nФильм покажут в пятницу."
    ],
    [
     "Future Perfect",
     "{b:will have}\n{o:been} + V3",
     "The park {b:will have} {o:been} built by May.\nК маю парк уже построят."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "The stage is painting now.",
    "good": "The stage is being painted now.",
    "why": "Сцена сама не красит — нужно *being* + V3."
   },
   {
    "bad": "The cake has eaten.",
    "good": "The cake has been eaten.",
    "why": "Пассив в Perfect — *been* + V3."
   },
   {
    "bad": "The concert will held in May.",
    "good": "The concert will be held in May.",
    "why": "После will — *be* + V3."
   }
  ],
  "remember": "{o:being} — процесс (now, at that moment). {o:been} — Perfect (has / had / will have been). {o:be} — сразу после will.",
  "note": "Future Perfect — «к моменту в будущем уже будет сделано»: by May, by next year, by the time we come back.",
  "examples": [
   {
    "en": "A new water park is being built near our town.",
    "ru": "Рядом с нашим городом строят новый аквапарк."
   },
   {
    "en": "The match has been cancelled because of the rain.",
    "ru": "Матч отменили из-за дождя."
   },
   {
    "en": "The winners will be announced tomorrow.",
    "ru": "Победителей объявят завтра."
   },
   {
    "en": "By next summer, the old cinema will have been turned into a theatre.",
    "ru": "К следующему лету старый кинотеатр уже превратят в театр."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "be, being или been?",
   "say": "Какое слово нужно в пропуске? Разложи по столбикам.",
   "hint": "После am / is / are / was / were — *being* (процесс). После has / have / had / will have — *been*. Сразу после will — *be*.",
   "items": [
    {
     "cols": [
      "being: идёт процесс",
      "been: Perfect",
      "be: после will"
     ],
     "why": "is / was + being + V3 — процесс; has / had / will have + been + V3 — Perfect; will + be + V3 — будущее.",
     "cards": [
      {
       "t": "The stage is … painted at the moment.",
       "c": 0,
       "why": "is + *being* — процесс прямо сейчас."
      },
      {
       "t": "All the tickets have already … sold.",
       "c": 1,
       "why": "have + *been* — Present Perfect."
      },
      {
       "t": "The winners will … announced tomorrow.",
       "c": 2,
       "why": "will + *be* — будущее."
      },
      {
       "t": "When we arrived, the rides were … checked.",
       "c": 0,
       "why": "were + *being* — процесс в тот момент."
      },
      {
       "t": "The show had … cancelled before we got there.",
       "c": 1,
       "why": "had + *been* — Past Perfect."
      },
      {
       "t": "By next May, the new park will have … opened.",
       "c": 1,
       "why": "will have + *been* — Future Perfect."
      }
     ],
     "retry": {
      "cols": [
       "being: идёт процесс",
       "been: Perfect",
       "be: после will"
      ],
      "why": "is / was + being + V3 — процесс; has / had / will have + been + V3 — Perfect; will + be + V3 — будущее.",
      "cards": [
       {
        "t": "Look! The new seats are … put in.",
        "c": 0,
        "why": "are + *being* — процесс прямо сейчас."
       },
       {
        "t": "The concert has just … postponed.",
        "c": 1,
        "why": "has + *been* — Present Perfect."
       },
       {
        "t": "The tickets will … sent by email.",
        "c": 2,
        "why": "will + *be* — будущее."
       },
       {
        "t": "While we were waiting, the costumes were … ironed.",
        "c": 0,
        "why": "were + *being* — процесс в тот момент."
       },
       {
        "t": "The cinema had … closed before we moved here.",
        "c": 1,
        "why": "had + *been* — Past Perfect."
       },
       {
        "t": "By 2030, the old stadium will have … pulled down.",
        "c": 1,
        "why": "will have + *been* — Future Perfect."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "say": "Выбери, что подходит в пропуск.",
   "hint": "Процесс сейчас / в тот момент — *being* + V3. Уже сделано — *been* + V3. Будущее — *will be* + V3.",
   "items": [
    {
     "q": "Sorry, you can't go in. The theatre ___ at the moment.",
     "opts": [
      {
       "t": "is being cleaned",
       "ok": true,
       "why": "Театр убирают прямо сейчас — процесс: *is being cleaned*."
      },
      {
       "t": "is cleaning",
       "why": "*is cleaning* — как будто театр сам что-то убирает. Его убирают: *is being cleaned*."
      },
      {
       "t": "has been cleaned",
       "why": "*has been cleaned* — уже убрали, тогда войти можно. at the moment — процесс: *is being cleaned*."
      }
     ],
     "retry": {
      "q": "We couldn't swim yesterday because the pool ___.",
      "opts": [
       {
        "t": "was being repaired",
        "ok": true,
        "why": "Бассейн в тот момент ремонтировали — процесс в прошлом: *was being repaired*."
       },
       {
        "t": "was repairing",
        "why": "*was repairing* — как будто бассейн сам что-то ремонтировал. Его ремонтировали: *was being repaired*."
       },
       {
        "t": "had been repaired",
        "why": "*had been repaired* — уже отремонтировали, тогда плавать можно. Нужен процесс: *was being repaired*."
       }
      ]
     }
    },
    {
     "q": "The new superhero film ___ next Friday.",
     "opts": [
      {
       "t": "will be released",
       "ok": true,
       "why": "Будущее в пассиве: *will be* + V3."
      },
      {
       "t": "will release",
       "why": "*will release* — как будто фильм сам что-то выпустит. Его выпустят: *will be released*."
      },
      {
       "t": "will been released",
       "why": "После will — *be*, а не been: *will be released*."
      }
     ],
     "retry": {
      "q": "The prizes ___ after the race.",
      "opts": [
       {
        "t": "will be given",
        "ok": true,
        "why": "Будущее в пассиве: *will be* + V3."
       },
       {
        "t": "will give",
        "why": "*will give* — как будто призы сами что-то дадут. Их вручат: *will be given*."
       },
       {
        "t": "will being given",
        "why": "После will — *be*, а не being: *will be given*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в пассиве в нужном времени. Наречие из скобок тоже впиши.",
   "hint": "Present Perfect — *has / have been* + V3; Past Perfect — *had been* + V3; Future Perfect — *will have been* + V3. just / already — после has / had.",
   "items": [
    {
     "q": "Good news! Your bike ___ (just / repair). You can pick it up today.",
     "answers": [
      "has just been repaired"
     ],
     "why": "Только что починили, результат сейчас — Present Perfect: *has just been repaired*.",
     "wrong": [
      {
       "a": [
        "has just repaired"
       ],
       "why": "Велосипед сам ничего не чинил — нужен пассив: has just *been* repaired."
      },
      {
       "a": [
        "had just been repaired"
       ],
       "why": "*had* — о моменте в прошлом. Речь о сейчас: *has just been repaired*."
      },
      {
       "a": [
        "has been just repaired",
        "just has been repaired"
       ],
       "why": "just ставим сразу после has: *has just been repaired*."
      }
     ],
     "other": "Нужно: has just been + V3.",
     "retry": {
      "q": "The match ___ (just / cancel) because of the snow.",
      "answers": [
       "has just been cancelled",
       "has just been canceled"
      ],
      "why": "Только что отменили, результат сейчас — Present Perfect: *has just been cancelled*.",
      "wrong": [
       {
        "a": [
         "has just cancelled",
         "has just canceled"
        ],
        "why": "Матч сам ничего не отменял — нужен пассив: has just *been* cancelled."
       },
       {
        "a": [
         "had just been cancelled",
         "had just been canceled"
        ],
        "why": "*had* — о моменте в прошлом. Речь о сейчас: *has just been cancelled*."
       },
       {
        "a": [
         "has been just cancelled",
         "has been just canceled"
        ],
        "why": "just ставим сразу после has: *has just been cancelled*."
       }
      ],
      "other": "Нужно: has just been + V3."
     }
    },
    {
     "q": "When we got to the cinema, all the popcorn ___ (sell).",
     "answers": [
      "had been sold"
     ],
     "why": "Попкорн продали *ещё до* нашего прихода — Past Perfect: *had been sold*.",
     "wrong": [
      {
       "a": [
        "was sold"
       ],
       "why": "Продали раньше, чем мы пришли, — Past Perfect: *had been sold*."
      },
      {
       "a": [
        "has been sold"
       ],
       "why": "История о прошлом (got) — нужно *had*, а не has: had been sold."
      },
      {
       "a": [
        "had sold"
       ],
       "why": "Попкорн сам ничего не продавал — нужен пассив: had *been* sold."
      }
     ],
     "other": "Нужно: had been + V3.",
     "retry": {
      "q": "When I arrived at the stadium, the match ___ (already / cancel).",
      "answers": [
       "had already been cancelled",
       "had already been canceled"
      ],
      "why": "Отменили *ещё до* моего прихода — Past Perfect: *had already been cancelled*.",
      "wrong": [
       {
        "a": [
         "was already cancelled",
         "was already canceled"
        ],
        "why": "Отменили раньше, чем я пришёл, — Past Perfect: *had already been cancelled*."
       },
       {
        "a": [
         "has already been cancelled",
         "has already been canceled"
        ],
        "why": "История о прошлом (arrived) — нужно *had*: had already been cancelled."
       },
       {
        "a": [
         "had already cancelled",
         "had already canceled"
        ],
        "why": "Матч сам ничего не отменял — нужен пассив: had already *been* cancelled."
       }
      ],
      "other": "Нужно: had already been + V3."
     }
    },
    {
     "q": "By the time we come back from holiday, the new pool ___ (build).",
     "answers": [
      "will have been built"
     ],
     "why": "К моменту в будущем уже будет сделано — Future Perfect: *will have been built*.",
     "wrong": [
      {
       "a": [
        "will be built"
       ],
       "why": "С *by the time…* — «к тому моменту уже будет сделано»: *will have been built*."
      },
      {
       "a": [
        "will have built"
       ],
       "why": "Бассейн сам ничего не строит — нужен пассив: will have *been* built."
      },
      {
       "a": [
        "will have been build",
        "will have been builded"
       ],
       "why": "В конце — V3: build — built — *built*."
      }
     ],
     "other": "Нужно: will have been + V3.",
     "retry": {
      "q": "By next summer, all the old rides ___ (replace).",
      "answers": [
       "will have been replaced"
      ],
      "why": "К моменту в будущем уже будет сделано — Future Perfect: *will have been replaced*.",
      "wrong": [
       {
        "a": [
         "will be replaced"
        ],
        "why": "С *by next summer* — «к тому моменту уже будет сделано»: *will have been replaced*."
       },
       {
        "a": [
         "will have replaced"
        ],
        "why": "Аттракционы сами ничего не заменяют — нужен пассив: will have *been* replaced."
       },
       {
        "a": [
         "will been replaced",
         "will have be replaced"
        ],
        "why": "Форма: will have *been* + V3."
       }
      ],
      "other": "Нужно: will have been + V3."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Active → Passive",
   "say": "Соедини предложение с его пассивом в том же времени.",
   "hint": "Время не меняется: are building → *is being built*, have built → *has been built*, will build → *will be built*.",
   "items": [
    {
     "pairs": [
      {
       "l": "They are building a new cinema.",
       "r": "A new cinema is being built.",
       "why": "Present Continuous → is *being* built."
      },
      {
       "l": "They have built a new cinema.",
       "r": "A new cinema has been built.",
       "why": "Present Perfect → has *been* built."
      },
      {
       "l": "They will build a new cinema.",
       "r": "A new cinema will be built.",
       "why": "Future Simple → will *be* built."
      },
      {
       "l": "They were building a new cinema.",
       "r": "A new cinema was being built.",
       "why": "Past Continuous → was *being* built."
      },
      {
       "l": "They will have built a new cinema by May.",
       "r": "A new cinema will have been built by May.",
       "why": "Future Perfect → will have *been* built."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "They are painting the stage.",
        "r": "The stage is being painted.",
        "why": "Present Continuous → is *being* painted."
       },
       {
        "l": "They had painted the stage.",
        "r": "The stage had been painted.",
        "why": "Past Perfect → had *been* painted."
       },
       {
        "l": "They will paint the stage.",
        "r": "The stage will be painted.",
        "why": "Future Simple → will *be* painted."
       },
       {
        "l": "They were painting the stage.",
        "r": "The stage was being painted.",
        "why": "Past Continuous → was *being* painted."
       },
       {
        "l": "They have painted the stage.",
        "r": "The stage has been painted.",
        "why": "Present Perfect → has *been* painted."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Фестиваль отменили?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Процесс — *being* + V3; Perfect — *been* + V3; после will — *be* + V3.",
   "items": [
    {
     "names": [
      "Max",
      "Ella"
     ],
     "scene": "Макс и Элла собирались в субботу на музыкальный фестиваль.",
     "lines": [
      {
       "who": 0,
       "t": "Are we still going to the music festival on Saturday?"
      },
      {
       "who": 1,
       "t": "I don't think so. I've just read that it ___ because of the storm.",
       "opts": [
        {
         "t": "has been cancelled",
         "ok": true,
         "why": "Фестиваль отменили, результат сейчас — *has been cancelled*."
        },
        {
         "t": "has cancelled",
         "why": "Фестиваль сам ничего не отменял — нужен пассив: has *been* cancelled."
        },
        {
         "t": "has been cancel",
         "why": "В конце — V3: *cancelled*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What about our tickets?"
      },
      {
       "who": 1,
       "t": "Don't worry. All the money ___ back next week.",
       "opts": [
        {
         "t": "will be paid",
         "ok": true,
         "why": "Деньги вернут в будущем — *will be paid*."
        },
        {
         "t": "will pay",
         "why": "Деньги сами ничего не платят — нужен пассив: *will be paid*."
        },
        {
         "t": "will been paid",
         "why": "После will — *be*, а не been: *will be paid*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What a shame! When I walked past the park yesterday, the main stage ___.",
       "opts": [
        {
         "t": "was being built",
         "ok": true,
         "why": "Сцену строили в тот момент — процесс в прошлом: *was being built*."
        },
        {
         "t": "was building",
         "why": "Сцена сама ничего не строила — нужен пассив: was *being* built."
        },
        {
         "t": "was been built",
         "why": "Процесс — *being*: was being built."
        }
       ]
      },
      {
       "who": 1,
       "t": "I know. And by Friday it ___ completely. All that work for nothing!",
       "opts": [
        {
         "t": "will have been finished",
         "ok": true,
         "why": "К пятнице уже будет сделано — Future Perfect: *will have been finished*."
        },
        {
         "t": "will have finished",
         "why": "Сцена сама ничего не заканчивает — нужен пассив: will have *been* finished."
        },
        {
         "t": "will have be finished",
         "why": "После will have — *been*: will have been finished."
        }
       ]
      }
     ],
     "why": "has been cancelled — результат сейчас; will be paid — будущее; was being built — процесс в прошлом; will have been finished — к моменту в будущем.",
     "retry": {
      "names": [
       "Sam",
       "Lily"
      ],
      "scene": "Сэм спрашивает Лили, как идёт подготовка к школьному спектаклю.",
      "lines": [
       {
        "who": 0,
        "t": "How's the school play going?"
       },
       {
        "who": 1,
        "t": "Great! The costumes ___ right now.",
        "opts": [
         {
          "t": "are being made",
          "ok": true,
          "why": "Костюмы шьют прямо сейчас — *are being made*."
         },
         {
          "t": "are making",
          "why": "Костюмы сами ничего не делают — нужен пассив: are *being* made."
         },
         {
          "t": "have being made",
          "why": "Смешаны две формы. Процесс сейчас — *are being made*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And the scenery?"
       },
       {
        "who": 1,
        "t": "It ___ already. It looks amazing!",
        "opts": [
         {
          "t": "has been painted",
          "ok": true,
          "why": "Уже покрасили, результат сейчас — *has been painted*."
         },
         {
          "t": "has painted",
          "why": "Декорации сами ничего не красили — нужен пассив: has *been* painted."
         },
         {
          "t": "has be painted",
          "why": "После has — *been*: has been painted."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! When will the tickets ___ sold?",
        "opts": [
         {
          "t": "be",
          "ok": true,
          "why": "После will — *be* + V3: will the tickets *be* sold."
         },
         {
          "t": "being",
          "why": "После will — *be*, а не being."
         },
         {
          "t": "been",
          "why": "После will — *be*, а не been."
         }
        ]
       },
       {
        "who": 1,
        "t": "Next week. And by Friday, all the seats ___!",
        "opts": [
         {
          "t": "will have been booked",
          "ok": true,
          "why": "К пятнице уже будет сделано — *will have been booked*."
         },
         {
          "t": "will have booked",
          "why": "Места сами ничего не бронируют — нужен пассив: will have *been* booked."
         },
         {
          "t": "will be booking",
          "why": "Это не пассив. К пятнице уже будет сделано: *will have been booked*."
         }
        ]
       }
      ],
      "why": "are being made — процесс сейчас; has been painted — результат; will be sold — будущее; will have been booked — к моменту в будущем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Active → Passive",
   "say": "Перепиши предложение в пассиве. Кто делает, не называй.",
   "hint": "Время не меняй: are repairing → *is being* repaired; has stolen → *has been* stolen; will show → *will be* shown.",
   "items": [
    {
     "src": "They are repairing the big wheel.",
     "task": "Начни с *The big wheel*.",
     "answers": [
      "The big wheel is being repaired."
     ],
     "why": "are repairing — Present Continuous → *is being repaired*.",
     "wrong": [
      {
       "a": [
        "The big wheel is repairing."
       ],
       "why": "Колесо само ничего не чинит — нужен пассив: is *being* repaired."
      },
      {
       "a": [
        "The big wheel is been repaired."
       ],
       "why": "Процесс — *being*: is being repaired."
      },
      {
       "a": [
        "The big wheel was being repaired."
       ],
       "why": "Время не меняем: are repairing — Present → *is being repaired*."
      }
     ],
     "other": "Схема: The big wheel is being + V3.",
     "retry": {
      "src": "Workers are cleaning the swimming pool.",
      "task": "Начни с *The swimming pool*.",
      "answers": [
       "The swimming pool is being cleaned."
      ],
      "why": "are cleaning — Present Continuous → *is being cleaned*.",
      "wrong": [
       {
        "a": [
         "The swimming pool is cleaning."
        ],
        "why": "Бассейн сам ничего не чистит — нужен пассив: is *being* cleaned."
       },
       {
        "a": [
         "The swimming pool is been cleaned."
        ],
        "why": "Процесс — *being*: is being cleaned."
       },
       {
        "a": [
         "The swimming pool was being cleaned."
        ],
        "why": "Время не меняем: are cleaning — Present → *is being cleaned*."
       }
      ],
      "other": "Схема: The swimming pool is being + V3."
     }
    },
    {
     "src": "Someone has stolen my concert ticket!",
     "task": "Начни с *My concert ticket*.",
     "answers": [
      "My concert ticket has been stolen!"
     ],
     "why": "has stolen — Present Perfect → *has been stolen*.",
     "wrong": [
      {
       "a": [
        "My concert ticket has stolen!"
       ],
       "why": "Билет сам ничего не крал — нужен пассив: has *been* stolen."
      },
      {
       "a": [
        "My concert ticket has been stole!",
        "My concert ticket has been stealed!"
       ],
       "why": "В конце — V3: steal — stole — *stolen*."
      },
      {
       "a": [
        "My concert ticket was stolen!"
       ],
       "why": "Время не меняем: has stolen — Present Perfect → *has been stolen*."
      }
     ],
     "other": "Схема: My concert ticket has been + V3.",
     "retry": {
      "src": "Somebody has eaten all the popcorn!",
      "task": "Начни с *All the popcorn*.",
      "answers": [
       "All the popcorn has been eaten!"
      ],
      "why": "has eaten — Present Perfect → *has been eaten*.",
      "wrong": [
       {
        "a": [
         "All the popcorn has eaten!"
        ],
        "why": "Попкорн сам ничего не ел — нужен пассив: has *been* eaten."
       },
       {
        "a": [
         "All the popcorn has been ate!",
         "All the popcorn has been eat!"
        ],
        "why": "В конце — V3: eat — ate — *eaten*."
       },
       {
        "a": [
         "All the popcorn was eaten!"
        ],
        "why": "Время не меняем: has eaten — Present Perfect → *has been eaten*."
       }
      ],
      "other": "Схема: All the popcorn has been + V3."
     }
    },
    {
     "src": "They will show the film on Friday.",
     "task": "Начни с *The film*.",
     "answers": [
      "The film will be shown on Friday."
     ],
     "why": "will show — Future Simple → *will be shown*.",
     "wrong": [
      {
       "a": [
        "The film will show on Friday."
       ],
       "why": "Нужен пассив: will *be* shown."
      },
      {
       "a": [
        "The film will been shown on Friday.",
        "The film will being shown on Friday."
       ],
       "why": "После will — *be*: will be shown."
      },
      {
       "a": [
        "The film will be showed on Friday.",
        "The film will be show on Friday."
       ],
       "why": "В конце — V3: show — showed — *shown*."
      }
     ],
     "other": "Схема: The film will be + V3 on Friday.",
     "retry": {
      "src": "They will announce the results tomorrow.",
      "task": "Начни с *The results*.",
      "answers": [
       "The results will be announced tomorrow."
      ],
      "why": "will announce — Future Simple → *will be announced*.",
      "wrong": [
       {
        "a": [
         "The results will announce tomorrow."
        ],
        "why": "Результаты сами ничего не объявляют — нужен пассив: will *be* announced."
       },
       {
        "a": [
         "The results will been announced tomorrow.",
         "The results will being announced tomorrow."
        ],
        "why": "После will — *be*: will be announced."
       },
       {
        "a": [
         "The results will be announce tomorrow."
        ],
        "why": "В конце — V3: *announced*."
       }
      ],
      "other": "Схема: The results will be + V3 tomorrow."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди пассив",
   "hint": "Пассив — это be / being / been + V3. has / have + V3 без been — это обычный Present Perfect, не пассив.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3), которые стоят в пассиве.",
     "text": "Our town is changing fast. A new theatre is being built in the main square, and the old library has been turned into a café. The workers have finished the roof already. The theatre will be opened next spring.",
     "ok": [
      10,
      21,
      36
     ],
     "notes": {
      "2": "*is* здесь — часть Present Continuous: is changing. Это не пассив.",
      "3": "*changing* — город меняется сам: обычный Present Continuous, не пассив.",
      "10": "is being *built* — пассив, Present Continuous: театр строят.",
      "21": "has been *turned* — пассив, Present Perfect: библиотеку превратили в кафе.",
      "28": "have *finished* — рабочие закончили *сами*. Это обычный Present Perfect: нет been.",
      "36": "will be *opened* — пассив, Future Simple: театр откроют."
     },
     "why": "Пассив: is being built, has been turned, will be opened. have finished — рабочие сделали сами, это не пассив.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3), которые стоят в пассиве.",
      "text": "The funfair is coming to our town! The rides are being checked right now, and the tickets have already been sold. The organisers have worked hard all week. The fireworks will be set off at ten o'clock.",
      "ok": [
       11,
       20,
       32
      ],
      "notes": {
       "2": "*is* здесь — часть Present Continuous: is coming. Это не пассив.",
       "3": "*coming* — ярмарка едет сама: обычный Present Continuous, не пассив.",
       "11": "are being *checked* — пассив, Present Continuous: аттракционы проверяют.",
       "20": "have been *sold* — пассив, Present Perfect: билеты продали.",
       "24": "have *worked* — организаторы работали *сами*. Это обычный Present Perfect: нет been.",
       "32": "will be *set* off — пассив, Future Simple: фейерверк запустят."
      },
      "why": "Пассив: are being checked, have been sold, will be set off. have worked — организаторы работали сами, это не пассив."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неё и впиши правильное слово.",
   "hint": "is / was + *being*; has / had + *been*; will + *be*.",
   "items": [
    {
     "s": "The new bridge is been built at the moment.",
     "bad": 4,
     "fix": [
      "being"
     ],
     "why": "Процесс прямо сейчас: is *being* built.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "После is для процесса — *being*: is being built."
      }
     ],
     "pick": {
      "3": "*is* стоит верно: мост строят сейчас. Ошибка в слове после is."
     },
     "retry": {
      "s": "The rides were been checked when we arrived.",
      "bad": 3,
      "fix": [
       "being"
      ],
      "why": "Процесс в тот момент: were *being* checked.",
      "wrong": [
       {
        "a": [
         "be"
        ],
        "why": "После were для процесса — *being*: were being checked."
       }
      ],
      "pick": {
       "2": "*were* стоит верно: аттракционы проверяли в тот момент. Ошибка в слове после were."
      }
     }
    },
    {
     "s": "All the tickets have being sold.",
     "bad": 4,
     "fix": [
      "been"
     ],
     "why": "Present Perfect в пассиве: have *been* sold.",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "После have — *been*: have been sold."
      }
     ],
     "pick": {
      "3": "*have* стоит верно. Ошибка в слове после него."
     },
     "retry": {
      "s": "The match had being cancelled before we got there.",
      "bad": 3,
      "fix": [
       "been"
      ],
      "why": "Past Perfect в пассиве: had *been* cancelled.",
      "wrong": [
       {
        "a": [
         "be"
        ],
        "why": "После had — *been*: had been cancelled."
       }
      ],
      "pick": {
       "2": "*had* стоит верно: отменили ещё до нашего прихода. Ошибка в слове после него."
      }
     }
    },
    {
     "s": "The winners will been announced tomorrow.",
     "bad": 3,
     "fix": [
      "be"
     ],
     "why": "После will — *be*: will be announced.",
     "wrong": [
      {
       "a": [
        "being"
       ],
       "why": "После will — *be*, а не being."
      }
     ],
     "pick": {
      "2": "*will* стоит верно: объявят завтра. Ошибка в слове после него."
     },
     "retry": {
      "s": "The film will being shown on Friday.",
      "bad": 3,
      "fix": [
       "be"
      ],
      "why": "После will — *be*: will be shown.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "После will — *be*, а не been."
       }
      ],
      "pick": {
       "2": "*will* стоит верно: покажут в пятницу. Ошибка в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Проверь каждое: is / was + being, has / had + been, will + be — и в конце V3.",
   "items": [
    {
     "q": "Какое предложение составлено НЕВЕРНО?",
     "cards": [
      {
       "t": "The stage is being painted.",
       "why": "Верно: is being + V3."
      },
      {
       "t": "The tickets have been sold.",
       "why": "Верно: have been + V3."
      },
      {
       "t": "The results will be announced soon.",
       "why": "Верно: will be + V3."
      },
      {
       "t": "The concert has been cancel.",
       "ok": true,
       "why": "В конце нужна V3: has been *cancelled*."
      },
      {
       "t": "The park will have been finished by May.",
       "why": "Верно: will have been + V3."
      }
     ],
     "why": "В пассиве в конце всегда V3: has been cancelled.",
     "retry": {
      "q": "Какое предложение составлено НЕВЕРНО?",
      "cards": [
       {
        "t": "The costumes are being made.",
        "why": "Верно: are being + V3."
       },
       {
        "t": "The match had been postponed.",
        "why": "Верно: had been + V3."
       },
       {
        "t": "The film will being shown tonight.",
        "ok": true,
        "why": "После will — *be*: will *be* shown."
       },
       {
        "t": "The rides were being checked.",
        "why": "Верно: were being + V3."
       },
       {
        "t": "The winners have been chosen.",
        "why": "Верно: have been + V3."
       }
      ],
      "why": "После will — be, а не being: will be shown."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "К моменту в будущем уже будет сделано: *will have been* + V3 + by + когда.",
   "items": [
    {
     "ru": "К маю новый стадион уже построят.",
     "words": [
      "The",
      "new",
      "stadium",
      "will",
      "have",
      "been",
      "built",
      "by",
      "May"
     ],
     "extra": [
      "being"
     ],
     "answer": "The new stadium will have been built by May.",
     "why": "Future Perfect в пассиве: *will have been built*.",
     "extraWhy": {
      "being": "*being* — для процесса (is being built). После will have — *been*."
     },
     "other": "Начни с The new stadium, потом will have been + V3 и by May.",
     "alt": [
      "By May the new stadium will have been built."
     ],
     "retry": {
      "ru": "К лету все билеты уже продадут.",
      "words": [
       "All",
       "the",
       "tickets",
       "will",
       "have",
       "been",
       "sold",
       "by",
       "the",
       "summer"
      ],
      "extra": [
       "being"
      ],
      "answer": "All the tickets will have been sold by the summer.",
      "why": "Future Perfect в пассиве: *will have been sold*.",
      "extraWhy": {
       "being": "*being* — для процесса (are being sold). После will have — *been*."
      },
      "other": "Начни с All the tickets, потом will have been + V3 и by the summer.",
      "alt": [
       "By the summer all the tickets will have been sold."
      ]
     }
    }
   ]
  }
 ]
};
