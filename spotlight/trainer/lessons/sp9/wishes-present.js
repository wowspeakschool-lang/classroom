/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-wishes-present",
 "grade": 9,
 "group": "10+",
 "module": "Module 7 · Staying safe",
 "topic": "Wishes (I wish / If only)",
 "title": "I wish I knew, If only I were taller: желания о настоящем",
 "memo": {
  "rule": "Хотим, чтобы *сейчас* всё было иначе? I wish / If only + *прошедшая форма*. По-русски «жаль, что…» — и смысл наоборот: I wish I {b:knew} = жаль, что я *не* знаю.",
  "table": {
   "head": [
    "",
    "Пример"
   ],
   "rows": [
    [
     "Состояние: знать, иметь, жить\nPast Simple",
     "I wish I {b:knew} the answer.\nЖаль, что я не знаю ответа."
    ],
    [
     "Идёт прямо сейчас\nPast Continuous",
     "I wish it {b:weren't} rain{o:ing}.\nЖаль, что идёт дождь."
    ],
    [
     "be → {p:were}",
     "I wish I {p:were} braver.\nХотел бы я быть смелее."
    ]
   ]
  },
  "tables": [
   {
    "title": "Факт → желание",
    "head": [
     "Факт",
     "Желание"
    ],
    "rows": [
     [
      "I {r:am} afraid of spiders.\nЯ боюсь пауков.",
      "I wish I {g:weren't} afraid of spiders.\nЖаль, что я боюсь пауков."
     ],
     [
      "We {r:don't have} a map.\nУ нас нет карты.",
      "If only we {g:had} a map!\nЕсли бы только у нас была карта!"
     ],
     [
      "It {r:is snowing}.\nИдёт снег.",
      "I wish it {g:weren't snowing}.\nЖаль, что идёт снег."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I wish I am braver.",
    "good": "I wish I were braver.",
    "why": "После wish о сейчас — прошедшая форма: *were*."
   },
   {
    "bad": "I wish I know how to swim.",
    "good": "I wish I knew how to swim.",
    "why": "know → *knew*: на шаг назад во времени."
   },
   {
    "bad": "I wish it isn't raining.",
    "good": "I wish it weren't raining.",
    "why": "Дождь идёт сейчас — Past Continuous: *weren't raining*."
   }
  ],
  "remember": "Желание о *сейчас* — глагол на шаг назад: am → {p:were}, know → {b:knew}, is raining → {b:weren't raining}. *If only* — то же самое, только эмоциональнее.",
  "note": "were — для всех: I / he / she / it were. В разговоре можно и was (I wish I was taller), но were — правильнее.",
  "examples": [
   {
    "en": "I wish I weren't so afraid of heights.",
    "ru": "Жаль, что я так боюсь высоты."
   },
   {
    "en": "If only we had a first-aid kit!",
    "ru": "Если бы только у нас была аптечка!"
   },
   {
    "en": "I wish my brother wasn't playing loud music right now.",
    "ru": "Жаль, что брат сейчас слушает громкую музыку."
   },
   {
    "en": "She wishes she lived closer to the sea.",
    "ru": "Ей жаль, что она живёт так далеко от моря."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери желание",
   "say": "Выбери, что сказать после I wish / If only.",
   "hint": "Желание о *сейчас* — на шаг назад: am / is → *were*, know → *knew*, is raining → *weren't raining*.",
   "items": [
    {
     "q": "I'm scared of spiders. I wish I ___ so scared of them.",
     "opts": [
      {
       "t": "weren't",
       "ok": true,
       "why": "Желание о сейчас — прошедшая форма: am → *weren't*."
      },
      {
       "t": "am not",
       "why": "*am not* — настоящее. После wish о сейчас — шаг назад: weren't."
      },
      {
       "t": "won't be",
       "why": "*won't be* — будущее. После wish о сейчас — прошедшая форма: weren't."
      }
     ],
     "retry": {
      "q": "My room is tiny. I wish it ___ bigger.",
      "opts": [
       {
        "t": "were",
        "ok": true,
        "why": "Желание о сейчас — прошедшая форма: is → *were*."
       },
       {
        "t": "is",
        "why": "*is* — настоящее. После wish о сейчас — шаг назад: were."
       },
       {
        "t": "will be",
        "why": "*will be* — будущее. После wish о сейчас — прошедшая форма: were."
       }
      ]
     }
    },
    {
     "q": "It's raining again! I wish it ___.",
     "opts": [
      {
       "t": "weren't raining",
       "ok": true,
       "why": "Дождь идёт *прямо сейчас* — Past Continuous: *weren't raining*."
      },
      {
       "t": "isn't raining",
       "why": "*isn't raining* — настоящее. После wish — шаг назад: weren't raining."
      },
      {
       "t": "doesn't rain",
       "why": "*doesn't rain* — настоящее, да и дождь идёт прямо сейчас: weren't raining."
      }
     ],
     "retry": {
      "q": "The neighbours are having a noisy party right now. If only they ___ their music so loud!",
      "opts": [
       {
        "t": "weren't playing",
        "ok": true,
        "why": "Музыка играет *прямо сейчас* — Past Continuous: *weren't playing*."
       },
       {
        "t": "aren't playing",
        "why": "*aren't playing* — настоящее. После If only — шаг назад: weren't playing."
       },
       {
        "t": "don't play",
        "why": "*don't play* — настоящее, да и музыка играет прямо сейчас: weren't playing."
       }
      ]
     }
    },
    {
     "q": "I don't know the number for the ambulance. I wish I ___ it.",
     "opts": [
      {
       "t": "knew",
       "ok": true,
       "why": "Желание о сейчас — Past Simple: know → *knew*."
      },
      {
       "t": "know",
       "why": "*know* — настоящее. После wish — шаг назад: knew."
      },
      {
       "t": "will know",
       "why": "*will know* — будущее. После wish о сейчас — Past Simple: knew."
      }
     ],
     "retry": {
      "q": "We don't have a first-aid kit at home. I wish we ___ one.",
      "opts": [
       {
        "t": "had",
        "ok": true,
        "why": "Желание о сейчас — Past Simple: have → *had*."
       },
       {
        "t": "have",
        "why": "*have* — настоящее. После wish — шаг назад: had."
       },
       {
        "t": "will have",
        "why": "*will have* — будущее. После wish о сейчас — Past Simple: had."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Simple или Continuous?",
   "say": "Какая форма нужна в пропуске? Разложи по столбикам.",
   "hint": "Так есть всегда (жить, знать, иметь) — *Past Simple*. Идёт прямо сейчас, в эту минуту — *Past Continuous*.",
   "items": [
    {
     "cols": [
      "Past Simple: lived, knew, had",
      "Past Continuous: weren't raining"
     ],
     "cards": [
      {
       "t": "I wish I … (live) near the sea.",
       "c": 0,
       "why": "Где живёшь — так есть всегда: *lived*."
      },
      {
       "t": "I wish it … (not / snow) right now.",
       "c": 1,
       "why": "Снег идёт прямо сейчас: *weren't snowing*."
      },
      {
       "t": "If only I … (know) the answer!",
       "c": 0,
       "why": "Знать — состояние: *knew*."
      },
      {
       "t": "I wish my neighbours … (not / shout) at the moment.",
       "c": 1,
       "why": "Кричат прямо сейчас: *weren't shouting*."
      },
      {
       "t": "I wish we … (have) a bigger flat.",
       "c": 0,
       "why": "Иметь — состояние: *had*."
      },
      {
       "t": "If only the baby … (not / cry) right now!",
       "c": 1,
       "why": "Плачет прямо сейчас: *weren't crying*."
      }
     ],
     "why": "Состояние — Past Simple; то, что идёт прямо сейчас, — Past Continuous.",
     "retry": {
      "cols": [
       "Past Simple: lived, knew, had",
       "Past Continuous: weren't raining"
      ],
      "cards": [
       {
        "t": "I wish I … (have) a dog.",
        "c": 0,
        "why": "Иметь — состояние: *had*."
       },
       {
        "t": "I wish it … (not / rain) at the moment.",
        "c": 1,
        "why": "Дождь идёт прямо сейчас: *weren't raining*."
       },
       {
        "t": "If only my phone … (work)!",
        "c": 0,
        "why": "Работает ли телефон — состояние: *worked*."
       },
       {
        "t": "I wish my brother … (not / play) the drums right now.",
        "c": 1,
        "why": "Играет прямо сейчас: *weren't playing*."
       },
       {
        "t": "I wish I … (understand) Maths.",
        "c": 0,
        "why": "Понимать — состояние: *understood*."
       },
       {
        "t": "If only the wind … (not / blow) so hard right now!",
        "c": 1,
        "why": "Дует прямо сейчас: *weren't blowing*."
       }
      ],
      "why": "Состояние — Past Simple; то, что идёт прямо сейчас, — Past Continuous."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в нужной форме.",
   "hint": "После I wish / If only о сейчас — шаг назад: be → *were* (можно was), have → *had*, know → *knew*; действие прямо сейчас — *weren't* + V-ing.",
   "items": [
    {
     "q": "I'm afraid of the dark. I wish I ___ (be) braver.",
     "answers": [
      "were",
      "was"
     ],
     "why": "Желание о сейчас: be → *were* (в разговоре можно was).",
     "wrong": [
      {
       "a": [
        "am"
       ],
       "why": "*am* — настоящее. После wish — шаг назад: were."
      },
      {
       "a": [
        "would be"
       ],
       "why": "*I wish I would…* не говорят. Желание о себе сейчас — were."
      }
     ],
     "other": "Нужна прошедшая форма глагола be: were.",
     "retry": {
      "q": "My little brother is scared of dogs. He wishes he ___ (not / be) so scared.",
      "answers": [
       "weren't",
       "wasn't",
       "were not",
       "was not"
      ],
      "why": "Желание о сейчас: is → *weren't* (можно wasn't).",
      "wrong": [
       {
        "a": [
         "isn't",
         "is not"
        ],
        "why": "*isn't* — настоящее. После wish — шаг назад: weren't."
       },
       {
        "a": [
         "doesn't be",
         "didn't be"
        ],
        "why": "С be не ставят do / did: weren't."
       }
      ],
      "other": "Нужна прошедшая форма глагола be с not: weren't."
     }
    },
    {
     "q": "I've left my phone at home. If only I ___ (have) it now!",
     "answers": [
      "had"
     ],
     "why": "Желание о сейчас: have → *had*.",
     "wrong": [
      {
       "a": [
        "have",
        "has"
       ],
       "why": "Это настоящее. После If only — шаг назад: had."
      },
      {
       "a": [
        "had had"
       ],
       "why": "*had had* — о прошлом (сожаление). Здесь о сейчас: had."
      }
     ],
     "other": "Нужна форма Past Simple: had.",
     "retry": {
      "q": "I can't swim. I wish I ___ (know) how to swim.",
      "answers": [
       "knew"
      ],
      "why": "Желание о сейчас: know → *knew*.",
      "wrong": [
       {
        "a": [
         "know"
        ],
        "why": "*know* — настоящее. После wish — шаг назад: knew."
       },
       {
        "a": [
         "knowed"
        ],
        "why": "know — неправильный глагол: know — *knew*."
       }
      ],
      "other": "Нужна форма Past Simple: knew."
     }
    },
    {
     "q": "It's so windy today! I wish the wind ___ (not / blow) so hard.",
     "answers": [
      "weren't blowing",
      "wasn't blowing",
      "were not blowing",
      "was not blowing"
     ],
     "why": "Ветер дует *прямо сейчас* — Past Continuous: *weren't (wasn't) blowing*.",
     "wrong": [
      {
       "a": [
        "isn't blowing",
        "is not blowing"
       ],
       "why": "*isn't blowing* — настоящее. После wish — шаг назад: wasn't blowing."
      },
      {
       "a": [
        "didn't blow"
       ],
       "why": "Ветер дует прямо сейчас — нужен Continuous: wasn't blowing."
      }
     ],
     "other": "Нужно: wasn't / weren't + blowing.",
     "retry": {
      "q": "My sister is shouting at me. I wish she ___ (not / shout) at me.",
      "answers": [
       "weren't shouting",
       "wasn't shouting",
       "were not shouting",
       "was not shouting"
      ],
      "why": "Сестра кричит *прямо сейчас* — Past Continuous: *weren't (wasn't) shouting*.",
      "wrong": [
       {
        "a": [
         "isn't shouting",
         "is not shouting"
        ],
        "why": "*isn't shouting* — настоящее. После wish — шаг назад: wasn't shouting."
       },
       {
        "a": [
         "didn't shout"
        ],
        "why": "Сестра кричит прямо сейчас — нужен Continuous: wasn't shouting."
       }
      ],
      "other": "Нужно: wasn't / weren't + shouting."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Страхи",
   "hint": "Желание о сейчас — на шаг назад: am / are / is → *were*, have → *had*, don't → *didn't*; идёт прямо сейчас — *weren't* + V-ing.",
   "items": [
    {
     "names": [
      "Nina",
      "Paul"
     ],
     "scene": "Нина и Пол стоят у старой башни с видом на город.",
     "lines": [
      {
       "who": 0,
       "t": "Let's go up the tower! The view is amazing."
      },
      {
       "who": 1,
       "t": "No way. I'm terrified of heights. I wish I ___ so scared.",
       "opts": [
        {
         "t": "weren't",
         "ok": true,
         "why": "Желание о сейчас: am → *weren't*."
        },
        {
         "t": "am not",
         "why": "*am not* — настоящее. После wish — шаг назад: weren't."
        },
        {
         "t": "won't be",
         "why": "*won't be* — будущее. После wish о сейчас — weren't."
        }
       ]
      },
      {
       "who": 0,
       "t": "We can take the lift."
      },
      {
       "who": 1,
       "t": "It's tiny! I wish I ___ so nervous in small spaces.",
       "opts": [
        {
         "t": "didn't feel",
         "ok": true,
         "why": "Желание о сейчас: don't feel → *didn't feel*."
        },
        {
         "t": "don't feel",
         "why": "*don't feel* — настоящее. После wish — шаг назад: didn't feel."
        },
        {
         "t": "not felt",
         "why": "Отрицание в Past Simple — с didn't: didn't feel."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, and look — it's starting to rain anyway."
      },
      {
       "who": 1,
       "t": "Great! If only it ___ — then we could sit in the park.",
       "opts": [
        {
         "t": "weren't raining",
         "ok": true,
         "why": "Дождь идёт прямо сейчас — *weren't raining*."
        },
        {
         "t": "isn't raining",
         "why": "*isn't raining* — настоящее. После If only — шаг назад: weren't raining."
        },
        {
         "t": "doesn't rain",
         "why": "*doesn't rain* — настоящее, а дождь идёт прямо сейчас: weren't raining."
        }
       ]
      }
     ],
     "why": "После I wish / If only о сейчас — прошедшая форма: weren't, didn't feel, weren't raining.",
     "retry": {
      "names": [
       "Sophie",
       "Jake"
      ],
      "scene": "Софи и Джейк в походе, сидят вечером у костра.",
      "lines": [
       {
        "who": 0,
        "t": "Jake, why are you sitting so close to the fire?"
       },
       {
        "who": 1,
        "t": "There are spiders everywhere! I wish there ___ so many of them.",
        "opts": [
         {
          "t": "weren't",
          "ok": true,
          "why": "Желание о сейчас: are → *weren't*."
         },
         {
          "t": "aren't",
          "why": "*aren't* — настоящее. После wish — шаг назад: weren't."
         },
         {
          "t": "won't be",
          "why": "*won't be* — будущее. После wish о сейчас — weren't."
         }
        ]
       },
       {
        "who": 0,
        "t": "Here, take my torch. You can check your sleeping bag."
       },
       {
        "who": 1,
        "t": "Thanks. I wish I ___ my own torch.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "Желание о сейчас: have → *had*."
         },
         {
          "t": "have",
          "why": "*have* — настоящее. После wish — шаг назад: had."
         },
         {
          "t": "has",
          "why": "*has* — настоящее, да и с I не сочетается. Нужно: had."
         }
        ]
       },
       {
        "who": 0,
        "t": "It's very dark tonight, isn't it?"
       },
       {
        "who": 1,
        "t": "Yes. If only it ___ so dark!",
        "opts": [
         {
          "t": "weren't",
          "ok": true,
          "why": "Желание о сейчас: is → *weren't*."
         },
         {
          "t": "isn't",
          "why": "*isn't* — настоящее. После If only — шаг назад: weren't."
         },
         {
          "t": "won't be",
          "why": "*won't be* — будущее. После If only о сейчас — weren't."
         }
        ]
       }
      ],
      "why": "После I wish / If only о сейчас — прошедшая форма: weren't, had."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "После I wish / If only о сейчас — только прошедшая форма: were, knew, had, lived.",
   "items": [
    {
     "q": "Какое продолжение НЕ подходит к I wish… (о сейчас)?",
     "cards": [
      {
       "t": "… I am at home.",
       "ok": true,
       "why": "*am* — настоящее. После I wish нужна прошедшая форма: I wish I *were* at home."
      },
      {
       "t": "… I were braver.",
       "why": "*were* — прошедшая форма: подходит."
      },
      {
       "t": "… I knew the answer.",
       "why": "*knew* — прошедшая форма: подходит."
      },
      {
       "t": "… it weren't raining.",
       "why": "*weren't raining* — Past Continuous: подходит."
      },
      {
       "t": "… we had a bigger house.",
       "why": "*had* — прошедшая форма: подходит."
      }
     ],
     "why": "После I wish о сейчас — прошедшая форма; am — настоящее.",
     "retry": {
      "q": "Какое желание составлено НЕВЕРНО?",
      "cards": [
       {
        "t": "I wish I have a bike.",
        "ok": true,
        "why": "*have* — настоящее. Нужна прошедшая форма: I wish I *had* a bike."
       },
       {
        "t": "I wish I lived in the country.",
        "why": "*lived* — прошедшая форма: верно."
       },
       {
        "t": "If only I weren't ill!",
        "why": "*weren't* — прошедшая форма: верно."
       },
       {
        "t": "I wish she was here.",
        "why": "*was* — прошедшая форма (разговорный вариант were): верно."
       },
       {
        "t": "I wish they had a dog.",
        "why": "*had* — прошедшая форма: верно."
       }
      ],
      "why": "После I wish о сейчас — прошедшая форма; have — настоящее."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи желание",
   "say": "Перепиши факт как желание.",
   "hint": "Факт → желание: всё наоборот и на шаг назад. I'm afraid → I wish I *weren't* afraid. I don't live → I wish I *lived*.",
   "items": [
    {
     "src": "I'm not tall enough to play basketball.",
     "task": "Начни с *I wish I* и используй *taller*.",
     "answers": [
      "I wish I were taller.",
      "I wish I was taller."
     ],
     "why": "Не хватает роста — желание наоборот, на шаг назад: I wish I *were* taller.",
     "wrong": [
      {
       "a": [
        "I wish I am taller."
       ],
       "why": "*am* — настоящее. После wish — were."
      },
      {
       "a": [
        "I wish I would be taller."
       ],
       "why": "*I wish I would…* не говорят. Желание о себе сейчас — were."
      }
     ],
     "other": "Схема: I wish I were taller.",
     "retry": {
      "src": "I don't live near my school.",
      "task": "Начни с *I wish I*.",
      "answers": [
       "I wish I lived near my school."
      ],
      "why": "Живу не рядом — желание наоборот, на шаг назад: I wish I *lived* near my school.",
      "wrong": [
       {
        "a": [
         "I wish I live near my school."
        ],
        "why": "*live* — настоящее. После wish — lived."
       },
       {
        "a": [
         "I wish I didn't live near my school."
        ],
        "why": "Смысл наоборот: ты хочешь жить *рядом*: I wish I lived near my school."
       }
      ],
      "other": "Схема: I wish I lived near my school."
     }
    },
    {
     "src": "It's snowing now, so we can't go out.",
     "task": "Начни с *If only it*.",
     "answers": [
      "If only it weren't snowing!",
      "If only it wasn't snowing!",
      "If only it were not snowing!",
      "If only it was not snowing!",
      "If only it weren't snowing now!",
      "If only it wasn't snowing now!",
      "If only it were not snowing now!",
      "If only it was not snowing now!"
     ],
     "why": "Снег идёт прямо сейчас — If only it *weren't snowing*!",
     "wrong": [
      {
       "a": [
        "If only it isn't snowing!",
        "If only it isn't snowing now!"
       ],
       "why": "*isn't* — настоящее. После If only — шаг назад: weren't snowing."
      },
      {
       "a": [
        "If only it didn't snow!",
        "If only it didn't snow now!"
       ],
       "why": "Снег идёт прямо сейчас — нужен Continuous: weren't snowing."
      }
     ],
     "other": "Схема: If only it weren't snowing!",
     "retry": {
      "src": "My brother is playing loud music right now.",
      "task": "Начни с *If only my brother*.",
      "answers": [
       "If only my brother weren't playing loud music!",
       "If only my brother wasn't playing loud music!",
       "If only my brother were not playing loud music!",
       "If only my brother was not playing loud music!",
       "If only my brother weren't playing loud music right now!",
       "If only my brother wasn't playing loud music right now!",
       "If only my brother were not playing loud music right now!",
       "If only my brother was not playing loud music right now!"
      ],
      "why": "Брат играет прямо сейчас — If only my brother *weren't playing* loud music!",
      "wrong": [
       {
        "a": [
         "If only my brother isn't playing loud music!",
         "If only my brother isn't playing loud music right now!"
        ],
        "why": "*isn't* — настоящее. После If only — шаг назад: weren't playing."
       },
       {
        "a": [
         "If only my brother didn't play loud music!"
        ],
        "why": "Брат играет прямо сейчас — нужен Continuous: weren't playing."
       }
      ],
      "other": "Схема: If only my brother weren't playing loud music!"
     }
    },
    {
     "src": "I'm afraid of spiders.",
     "task": "Начни с *I wish I*.",
     "answers": [
      "I wish I weren't afraid of spiders.",
      "I wish I wasn't afraid of spiders.",
      "I wish I were not afraid of spiders.",
      "I wish I was not afraid of spiders."
     ],
     "why": "Боюсь — желание наоборот, на шаг назад: I wish I *weren't* afraid of spiders.",
     "wrong": [
      {
       "a": [
        "I wish I am not afraid of spiders.",
        "I wish I'm not afraid of spiders."
       ],
       "why": "*am not* — настоящее. После wish — weren't."
      },
      {
       "a": [
        "I wish I were afraid of spiders.",
        "I wish I was afraid of spiders."
       ],
       "why": "Смысл наоборот: ты хочешь *не* бояться: weren't."
      }
     ],
     "other": "Схема: I wish I weren't afraid of spiders.",
     "retry": {
      "src": "My sister is scared of the dark.",
      "task": "Начни с *She wishes she*.",
      "answers": [
       "She wishes she weren't scared of the dark.",
       "She wishes she wasn't scared of the dark.",
       "She wishes she were not scared of the dark.",
       "She wishes she was not scared of the dark."
      ],
      "why": "Боится — желание наоборот, на шаг назад: She wishes she *weren't* scared of the dark.",
      "wrong": [
       {
        "a": [
         "She wishes she isn't scared of the dark."
        ],
        "why": "*isn't* — настоящее. После wish — weren't."
       },
       {
        "a": [
         "She wishes she were scared of the dark.",
         "She wishes she was scared of the dark."
        ],
        "why": "Смысл наоборот: она хочет *не* бояться: weren't."
       }
      ],
      "other": "Схема: She wishes she weren't scared of the dark."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Чего им хочется?",
   "hint": "Смотри на глагол сразу после wish / If only + кто: он в прошедшей форме, хотя речь о сейчас.",
   "items": [
    {
     "task": "Нажми на глаголы сразу после wish / If only + кто (они в прошедшей форме, но о сейчас).",
     "text": "Mia is at home with a bad cold. She wishes she felt better. If only she weren't ill today! Her friends are at the beach and she wishes she were there too.",
     "ok": [
      11,
      16,
      29
     ],
     "notes": {
      "1": "*is* — просто факт о Мие, не после wish.",
      "21": "*are* — просто факт о друзьях, не после wish."
     },
     "why": "После wish / If only: *felt*, *weren't*, *were* — прошедшая форма, а смысл о сейчас.",
     "retry": {
      "task": "Нажми на глаголы сразу после wish / If only + кто (они в прошедшей форме, но о сейчас).",
      "text": "Leo is on a school trip in the mountains. He wishes he had warmer boots. If only it weren't so cold! The other boys are skiing, and he wishes he knew how to ski.",
      "ok": [
       12,
       18,
       30
      ],
      "notes": {
       "1": "*is* — просто факт о Лео, не после wish.",
       "24": "*are skiing* — просто факт о мальчиках, не после wish."
      },
      "why": "После wish / If only: *had*, *weren't*, *knew* — прошедшая форма, а смысл о сейчас."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "После I wish / If only о сейчас: am / is → *were*, know → *knew*, have → *had*; после were / was в Continuous — V-ing.",
   "items": [
    {
     "s": "I wish I am not so nervous before exams.",
     "bad": 3,
     "fix": [
      "were",
      "was"
     ],
     "why": "Желание о сейчас: am → *were* (можно was).",
     "wrong": [
      {
       "a": [
        "be"
       ],
       "why": "После I wish нужна прошедшая форма: were."
      }
     ],
     "pick": {
      "1": "*wish* на месте. Ошибка в глаголе после I."
     },
     "retry": {
      "s": "She wishes she is braver.",
      "bad": 3,
      "fix": [
       "were",
       "was"
      ],
      "why": "Желание о сейчас: is → *were* (можно was).",
      "wrong": [
       {
        "a": [
         "be"
        ],
        "why": "После wishes нужна прошедшая форма: were."
       }
      ],
      "pick": {
       "1": "*wishes* — верно: she wishes. Ошибка в глаголе после she."
      }
     }
    },
    {
     "s": "I wish I know how to do first aid.",
     "bad": 3,
     "fix": [
      "knew"
     ],
     "why": "Желание о сейчас: know → *knew*.",
     "wrong": [
      {
       "a": [
        "knowed"
       ],
       "why": "know — неправильный глагол: knew."
      }
     ],
     "pick": {
      "6": "*how to do* — верно. Ошибка раньше."
     },
     "retry": {
      "s": "If only we have a map!",
      "bad": 3,
      "fix": [
       "had"
      ],
      "why": "Желание о сейчас: have → *had*.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "*has* — настоящее. Нужно: had."
       }
      ],
      "pick": {
       "1": "*If only* — верно. Ошибка в глаголе."
      }
     }
    },
    {
     "s": "I wish my parents weren't work today.",
     "bad": 5,
     "fix": [
      "working"
     ],
     "why": "После *weren't* о том, что идёт сейчас, — V-ing: weren't *working*.",
     "wrong": [
      {
       "a": [
        "worked"
       ],
       "why": "После weren't в Continuous — -ing: working."
      }
     ],
     "pick": {
      "4": "*weren't* — верно: прошедшая форма после wish. Ошибка дальше."
     },
     "retry": {
      "s": "If only it wasn't rain so hard!",
      "bad": 4,
      "fix": [
       "raining"
      ],
      "why": "После *wasn't* о том, что идёт сейчас, — V-ing: wasn't *raining*.",
      "wrong": [
       {
        "a": [
         "rained"
        ],
        "why": "После wasn't в Continuous — -ing: raining."
       }
      ],
      "pick": {
       "3": "*wasn't* — верно: прошедшая форма после If only. Ошибка дальше."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "После I wish / If only о сейчас — только прошедшая форма. were — для всех, was — разговорный вариант.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I wish I were taller.",
       "ok": true,
       "why": "Всё верно: were после wish.",
       "brief": "were — верно."
      },
      {
       "s": "If only I know her phone number!",
       "ok": false,
       "why": "После If only — прошедшая форма: *knew*.",
       "brief": "Нужно: knew."
      },
      {
       "s": "I wish it weren't raining.",
       "ok": true,
       "why": "Всё верно: дождь идёт сейчас — weren't raining.",
       "brief": "Past Continuous — верно."
      },
      {
       "s": "She wishes she lives in a big city.",
       "ok": false,
       "why": "После wishes — прошедшая форма: *lived*.",
       "brief": "Нужно: lived."
      },
      {
       "s": "I wish I was braver.",
       "ok": true,
       "why": "Верно: was — разговорный вариант were.",
       "brief": "was тоже можно."
      }
     ],
     "why": "После I wish / If only о сейчас — прошедшая форма.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I wish we had a garden.",
        "ok": true,
        "why": "Всё верно: had после wish.",
        "brief": "had — верно."
       },
       {
        "s": "If only I am not so nervous!",
        "ok": false,
        "why": "После If only — прошедшая форма: *weren't*.",
        "brief": "Нужно: weren't."
       },
       {
        "s": "I wish my sister weren't crying.",
        "ok": true,
        "why": "Всё верно: плачет сейчас — weren't crying.",
        "brief": "Past Continuous — верно."
       },
       {
        "s": "He wishes he knows how to dive.",
        "ok": false,
        "why": "После wishes — прошедшая форма: *knew*.",
        "brief": "Нужно: knew."
       },
       {
        "s": "If only it was sunny today!",
        "ok": true,
        "why": "Верно: was — разговорный вариант were.",
        "brief": "was тоже можно."
       }
      ],
      "why": "После I wish / If only о сейчас — прошедшая форма."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "I wish / If only + кто + прошедшая форма. Одно слово лишнее.",
   "items": [
    {
     "ru": "Жаль, что я не умею плавать.",
     "words": [
      "I",
      "wish",
      "I",
      "knew",
      "how",
      "to",
      "swim"
     ],
     "extra": [
      "know"
     ],
     "answer": "I wish I knew how to swim.",
     "why": "Желание о сейчас: know → *knew*.",
     "extraWhy": {
      "know": "*know* — настоящее. После wish — knew."
     },
     "wrong": [
      {
       "a": "I knew I wish how to swim.",
       "why": "Сначала *I wish*, потом I knew."
      }
     ],
     "other": "Начни с I wish I knew…",
     "retry": {
      "ru": "Жаль, что у нас нет собаки.",
      "words": [
       "I",
       "wish",
       "we",
       "had",
       "a",
       "dog"
      ],
      "extra": [
       "have"
      ],
      "answer": "I wish we had a dog.",
      "why": "Желание о сейчас: have → *had*.",
      "extraWhy": {
       "have": "*have* — настоящее. После wish — had."
      },
      "wrong": [
       {
        "a": "We wish I had a dog.",
        "why": "Желает *I*, а собака нужна нам: I wish we had a dog."
       }
      ],
      "other": "Начни с I wish we had…"
     }
    },
    {
     "ru": "Если бы только сейчас не шёл снег!",
     "words": [
      "If",
      "only",
      "it",
      "weren't",
      "snowing"
     ],
     "extra": [
      "isn't"
     ],
     "answer": "If only it weren't snowing!",
     "why": "Снег идёт прямо сейчас: *weren't snowing*.",
     "extraWhy": {
      "isn't": "*isn't* — настоящее. После If only — weren't."
     },
     "wrong": [
      {
       "a": "If it only weren't snowing!",
       "why": "Вместе: *If only*."
      }
     ],
     "other": "Начни с If only it…",
     "retry": {
      "ru": "Если бы только мой брат сейчас не кричал!",
      "words": [
       "If",
       "only",
       "my",
       "brother",
       "weren't",
       "shouting"
      ],
      "extra": [
       "isn't"
      ],
      "answer": "If only my brother weren't shouting!",
      "why": "Брат кричит прямо сейчас: *weren't shouting*.",
      "extraWhy": {
       "isn't": "*isn't* — настоящее. После If only — weren't."
      },
      "wrong": [
       {
        "a": "If my brother only weren't shouting!",
        "why": "Вместе: *If only*."
       }
      ],
      "other": "Начни с If only my brother…"
     }
    }
   ]
  }
 ]
};
