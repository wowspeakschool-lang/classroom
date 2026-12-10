/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-imperative",
 "grade": 6,
 "group": "10+",
 "module": "Module 3 · Getting around",
 "topic": "Imperative",
 "title": "Imperative: Stop! Don't cross!",
 "video": "10+/10+/Road safety + imperatives/03.04 Webinar_10-12_Road safety + imperatives.mp4",
 "memo": {
  "rule": "Чтобы приказать, начинаем фразу *с глагола* — без to и без «ты / вы»: {b:Stop}! Чтобы запретить, ставим {r:Don't} перед глаголом: {r:Don't} {b:run}!",
  "table": {
   "head": [
    "",
    "Как сказать",
    "Пример"
   ],
   "rows": [
    [
     "{g:Делай!}",
     "глагол",
     "{b:Stop}!\nСтой!\n{b:Look} left!\nПосмотри налево!"
    ],
    [
     "{r:Не делай!}",
     "{r:Don't} + глагол",
     "{r:Don't} {b:cross} here!\nНе переходи здесь!"
    ],
    [
     "*С careful, late, silly*",
     "{b:Be} …\n{r:Don't} {b:be} …",
     "{b:Be} careful!\nБудь осторожен!\n{r:Don't} {b:be} late!\nНе опаздывай!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "To stop at the kerb!",
    "good": "Stop at the kerb!",
    "why": "Без *to* — сразу глагол."
   },
   {
    "bad": "Not cross the road!",
    "good": "Don't cross the road!",
    "why": "Запрет — *Don't* + глагол."
   },
   {
    "bad": "Are careful!",
    "good": "Be careful!",
    "why": "С careful — *Be*, а не are / is."
   }
  ],
  "remember": "Одна форма — и для одного, и для всех: {b:Stop}, Tom! {b:Stop}, children! Глагол всегда в начальной форме: без *to* и без *-s*.",
  "note": "*Don't* = *do not*. В правилах и на табличках бывает полная форма: Do not cross!",
  "examples": [
   {
    "en": "Stop! The light is red.",
    "ru": "Стой! Горит красный."
   },
   {
    "en": "Wait for the green light.",
    "ru": "Жди зелёного сигнала."
   },
   {
    "en": "Don't run across the road!",
    "ru": "Не беги через дорогу!"
   },
   {
    "en": "Be careful, children!",
    "ru": "Дети, будьте осторожны!"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери команду",
   "say": "Выбери, что встанет на место пропуска.",
   "hint": "Команда начинается с глагола в начальной форме — без to и без -s. Запрет — *Don't* + глагол. С careful — *Be*.",
   "items": [
    {
     "q": "The traffic light is red, Sam. ___!",
     "opts": [
      {
       "t": "Stop",
       "ok": true,
       "why": "Команда — сразу глагол: *Stop!* — «Стой!»"
      },
      {
       "t": "To stop",
       "why": "В команде глагол идёт без *to*: сразу глагол."
      },
      {
       "t": "Stops",
       "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
      }
     ],
     "retry": {
      "q": "A car is coming, Kate. ___!",
      "opts": [
       {
        "t": "Wait",
        "ok": true,
        "why": "Команда — сразу глагол: *Wait!* — «Подожди!»"
       },
       {
        "t": "To wait",
        "why": "В команде глагол идёт без *to*: сразу глагол."
       },
       {
        "t": "Waits",
        "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
       }
      ]
     }
    },
    {
     "q": "___ cross the road here! Use the zebra crossing.",
     "opts": [
      {
       "t": "Don't",
       "ok": true,
       "why": "Запрет: *Don't* + глагол — «Не переходи здесь!»"
      },
      {
       "t": "Not",
       "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
      },
      {
       "t": "No",
       "why": "*No* бывает на знаках (NO PARKING), а во фразе запрет начинается с *Don't* + глагол."
      }
     ],
     "retry": {
      "q": "___ play near the road, children!",
      "opts": [
       {
        "t": "Don't",
        "ok": true,
        "why": "Запрет: *Don't* + глагол — «Не играйте у дороги!»"
       },
       {
        "t": "Not",
        "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
       },
       {
        "t": "No",
        "why": "*No* бывает на знаках (NO PARKING), а во фразе запрет начинается с *Don't* + глагол."
       }
      ]
     }
    },
    {
     "q": "It's dark. ___ careful on your bike!",
     "opts": [
      {
       "t": "Be",
       "ok": true,
       "why": "С careful команда начинается с *Be*: «Будь осторожен!»"
      },
      {
       "t": "Are",
       "why": "*are* — для рассказа (You are careful — «Ты осторожный»). Команда начинается с начальной формы: *Be careful!*"
      },
      {
       "t": "Is",
       "why": "*is* — для he/she/it в рассказе. Команда начинается с начальной формы: *Be careful!*"
      }
     ],
     "retry": {
      "q": "The road is very busy. ___ careful, children!",
      "opts": [
       {
        "t": "Be",
        "ok": true,
        "why": "С careful команда начинается с *Be*: «Будьте осторожны!»"
       },
       {
        "t": "Are",
        "why": "*are* — для рассказа (You are careful). Команда начинается с начальной формы: *Be careful!*"
       },
       {
        "t": "Is",
        "why": "*is* — для he/she/it в рассказе. Команда начинается с начальной формы: *Be careful!*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини команду и перевод",
   "say": "Соедини русскую фразу с английской.",
   "hint": "«Делай!» — сразу глагол. «Не делай!» — *Don't* + глагол.",
   "items": [
    {
     "pairs": [
      {
       "l": "Стой!",
       "r": "Stop!",
       "why": "«Стой!» — *Stop!*"
      },
      {
       "l": "Не беги!",
       "r": "Don't run!",
       "why": "«Не беги!» — запрет: *Don't run!*"
      },
      {
       "l": "Будь осторожен!",
       "r": "Be careful!",
       "why": "«Будь осторожен!» — *Be careful!*"
      },
      {
       "l": "Посмотри налево!",
       "r": "Look left!",
       "why": "«Посмотри налево!» — *Look left!*"
      },
      {
       "l": "Не играй на дороге!",
       "r": "Don't play in the road!",
       "why": "«Не играй на дороге!» — *Don't play in the road!*"
      },
      {
       "l": "Надень шлем!",
       "r": "Put on your helmet!",
       "why": "«Надень шлем!» — *Put on your helmet!*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Подожди!",
        "r": "Wait!",
        "why": "«Подожди!» — *Wait!*"
       },
       {
        "l": "Не переходи здесь!",
        "r": "Don't cross here!",
        "why": "«Не переходи здесь!» — *Don't cross here!*"
       },
       {
        "l": "Держи меня за руку!",
        "r": "Hold my hand!",
        "why": "«Держи меня за руку!» — *Hold my hand!*"
       },
       {
        "l": "Не опаздывай!",
        "r": "Don't be late!",
        "why": "«Не опаздывай!» — *Don't be late!*"
       },
       {
        "l": "Посмотри направо!",
        "r": "Look right!",
        "why": "«Посмотри направо!» — *Look right!*"
       },
       {
        "l": "Пристегни ремень!",
        "r": "Fasten your seat belt!",
        "why": "«Пристегни ремень!» — *Fasten your seat belt!*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши команду",
   "say": "Впиши форму из скобок.",
   "hint": "Команда — глагол в начальной форме, без to и без -s. Запрет — *Don't* + глагол.",
   "items": [
    {
     "q": "___ (look) left and right. Then cross the road.",
     "answers": [
      "Look"
     ],
     "why": "Команда — сразу глагол: *Look left and right.*",
     "wrong": [
      {
       "a": [
        "To look"
       ],
       "why": "В команде глагол идёт без *to*: сразу глагол."
      },
      {
       "a": [
        "Looks"
       ],
       "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
      },
      {
       "a": [
        "Looking"
       ],
       "why": "В команде глагол без *-ing*: просто *Look*."
      }
     ],
     "other": "Впиши глагол look в форме команды.",
     "retry": {
      "q": "___ (wait) for the green light, Tom!",
      "answers": [
       "Wait"
      ],
      "why": "Команда — сразу глагол: *Wait for the green light!*",
      "wrong": [
       {
        "a": [
         "To wait"
        ],
        "why": "В команде глагол идёт без *to*: сразу глагол."
       },
       {
        "a": [
         "Waits"
        ],
        "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
       },
       {
        "a": [
         "Waiting"
        ],
        "why": "В команде глагол без *-ing*: просто *Wait*."
       }
      ],
      "other": "Впиши глагол wait в форме команды."
     }
    },
    {
     "q": "___ (not / run) across the road!",
     "answers": [
      "Don't run",
      "Do not run"
     ],
     "why": "Запрет: *Don't run!* — «Не беги!»",
     "wrong": [
      {
       "a": [
        "Not run"
       ],
       "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
      },
      {
       "a": [
        "Don't to run"
       ],
       "why": "После Don't глагол тоже без *to*: *Don't run*."
      },
      {
       "a": [
        "Doesn't run"
       ],
       "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
      },
      {
       "a": [
        "No run"
       ],
       "why": "*No* бывает на знаках (NO PARKING), а во фразе запрет начинается с *Don't* + глагол."
      }
     ],
     "other": "Запрет: Don't + глагол.",
     "retry": {
      "q": "___ (not / ride) your bike on the pavement!",
      "answers": [
       "Don't ride",
       "Do not ride"
      ],
      "why": "Запрет: *Don't ride your bike on the pavement!* — «Не катайся на велосипеде по тротуару!»",
      "wrong": [
       {
        "a": [
         "Not ride"
        ],
        "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
       },
       {
        "a": [
         "Don't to ride"
        ],
        "why": "После Don't глагол тоже без *to*: *Don't ride*."
       },
       {
        "a": [
         "Doesn't ride"
        ],
        "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
       },
       {
        "a": [
         "No ride"
        ],
        "why": "*No* бывает на знаках (NO PARKING), а во фразе запрет начинается с *Don't* + глагол."
       }
      ],
      "other": "Запрет: Don't + глагол."
     }
    },
    {
     "q": "The road is busy. ___ (not / be) silly!",
     "answers": [
      "Don't be",
      "Do not be"
     ],
     "why": "Запрет с silly: *Don't be silly!* — «Не балуйся!»",
     "wrong": [
      {
       "a": [
        "Don't",
        "Do not"
       ],
       "why": "Не хватает глагола: после Don't нужно *be* — *Don't be silly!*"
      },
      {
       "a": [
        "Don't are",
        "Don't is"
       ],
       "why": "После Don't — начальная форма *be*: *Don't be silly!*"
      },
      {
       "a": [
        "Not be",
        "Be not"
       ],
       "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
      }
     ],
     "other": "Запрет: Don't + be.",
     "retry": {
      "q": "It's eight o'clock. ___ (not / be) late for school!",
      "answers": [
       "Don't be",
       "Do not be"
      ],
      "why": "Запрет с late: *Don't be late!* — «Не опаздывай!»",
      "wrong": [
       {
        "a": [
         "Don't",
         "Do not"
        ],
        "why": "Не хватает глагола: после Don't нужно *be* — *Don't be late!*"
       },
       {
        "a": [
         "Don't are",
         "Don't is"
        ],
        "why": "После Don't — начальная форма *be*: *Don't be late!*"
       },
       {
        "a": [
         "Not be",
         "Be not"
        ],
        "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
       }
      ],
      "other": "Запрет: Don't + be."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "По дороге в школу",
   "say": "Выбери слово для каждой реплики с пропуском.",
   "hint": "Приказ — сразу глагол (без to и -s). Запрет — *Don't* + глагол. С careful — *be*.",
   "items": [
    {
     "names": [
      "Mum",
      "Jack"
     ],
     "scene": "Джек с мамой идут в школу. Впереди оживлённая улица.",
     "lines": [
      {
       "who": 0,
       "t": "Jack, ___ at the kerb!",
       "opts": [
        {
         "t": "stop",
         "ok": true,
         "why": "Приказ — сразу глагол: *stop* — «остановись»."
        },
        {
         "t": "to stop",
         "why": "В команде глагол идёт без *to*: сразу глагол."
        },
        {
         "t": "stops",
         "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK, Mum. Is it safe now?"
      },
      {
       "who": 0,
       "t": "No! The light is red. ___ cross now!",
       "opts": [
        {
         "t": "Don't",
         "ok": true,
         "why": "Запрет: *Don't cross!* — «Не переходи!»"
        },
        {
         "t": "Not",
         "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
        },
        {
         "t": "No",
         "why": "*No* бывает на знаках (NO PARKING), а во фразе запрет начинается с *Don't* + глагол."
        }
       ]
      },
      {
       "who": 1,
       "t": "Look, it's green now!"
      },
      {
       "who": 0,
       "t": "Good. But ___ left and right first.",
       "opts": [
        {
         "t": "look",
         "ok": true,
         "why": "Приказ — сразу глагол: *look left and right* — «посмотри налево и направо»."
        },
        {
         "t": "looks",
         "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
        },
        {
         "t": "to look",
         "why": "В команде глагол идёт без *to*: сразу глагол."
        }
       ]
      },
      {
       "who": 1,
       "t": "OK… no cars. Let's go!"
      },
      {
       "who": 0,
       "t": "And ___ run! Walk.",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "Запрет: *don't run* — «не беги»."
        },
        {
         "t": "not",
         "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
        },
        {
         "t": "doesn't",
         "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
        }
       ]
      }
     ],
     "why": "Приказ: *Stop! Look!* Запрет: *Don't cross! Don't run!*",
     "retry": {
      "names": [
       "Dad",
       "Kate"
      ],
      "scene": "Кейт собирается кататься на велосипеде. Папа объясняет правила.",
      "lines": [
       {
        "who": 0,
        "t": "Kate, ___ on your helmet!",
        "opts": [
         {
          "t": "put",
          "ok": true,
          "why": "Приказ — сразу глагол: *put on your helmet* — «надень шлем»."
         },
         {
          "t": "to put",
          "why": "В команде глагол идёт без *to*: сразу глагол."
         },
         {
          "t": "puts",
          "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, Dad. I've got it."
       },
       {
        "who": 0,
        "t": "___ ride on the pavement. People walk there.",
        "opts": [
         {
          "t": "Don't",
          "ok": true,
          "why": "Запрет: *Don't ride on the pavement* — «Не катайся по тротуару»."
         },
         {
          "t": "Not",
          "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
         },
         {
          "t": "Doesn't",
          "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
         }
        ]
       },
       {
        "who": 1,
        "t": "Where can I ride, then?"
       },
       {
        "who": 0,
        "t": "___ the cycle lane. It's over there.",
        "opts": [
         {
          "t": "Use",
          "ok": true,
          "why": "Приказ — сразу глагол: *Use the cycle lane* — «Езди по велодорожке»."
         },
         {
          "t": "Uses",
          "why": "В команде к глаголу не добавляют *-s*: форма одна для всех."
         },
         {
          "t": "To use",
          "why": "В команде глагол идёт без *to*: сразу глагол."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK!"
       },
       {
        "who": 0,
        "t": "And ___ careful at the crossing!",
        "opts": [
         {
          "t": "be",
          "ok": true,
          "why": "С careful команда — *be careful*: «будь осторожна»."
         },
         {
          "t": "are",
          "why": "*are* — для рассказа (You are careful). Приказ — *be careful*."
         },
         {
          "t": "is",
          "why": "*is* — для he/she/it в рассказе. Приказ — *be careful*."
         }
        ]
       }
      ],
      "why": "Приказ: *Put on! Use! Be careful!* Запрет: *Don't ride!*"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Команда или рассказ?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Команда начинается с глагола или с Don't — без «я, ты, он». Если в начале he, she, they, you, we — это рассказ.",
   "items": [
    {
     "cols": [
      "Команда",
      "Рассказ"
     ],
     "why": "Команда — без «кто»: сразу глагол или Don't. В рассказе есть «кто»: she, he, you.",
     "cards": [
      {
       "t": "Cross at the zebra crossing.",
       "c": 0,
       "why": "Начинается с глагола — команда: «Переходи по зебре»."
      },
      {
       "t": "She crosses the road.",
       "c": 1,
       "why": "Есть «кто» — she, у глагола -es. Это рассказ: «Она переходит дорогу»."
      },
      {
       "t": "Don't run!",
       "c": 0,
       "why": "Don't + глагол без «кто» — запрет: «Не беги!»"
      },
      {
       "t": "He doesn't run.",
       "c": 1,
       "why": "Есть «кто» — he. Это рассказ: «Он не бегает»."
      },
      {
       "t": "Be careful!",
       "c": 0,
       "why": "Начинается с Be — команда: «Будь осторожен!»"
      },
      {
       "t": "You are careful.",
       "c": 1,
       "why": "Есть «кто» — you, и глагол are. Это рассказ: «Ты осторожный»."
      }
     ],
     "retry": {
      "cols": [
       "Команда",
       "Рассказ"
      ],
      "why": "Команда — без «кто»: сразу глагол или Don't. В рассказе есть «кто»: they, we, he.",
      "cards": [
       {
        "t": "Wait for the green light.",
        "c": 0,
        "why": "Начинается с глагола — команда: «Жди зелёного сигнала»."
       },
       {
        "t": "They wait for the bus.",
        "c": 1,
        "why": "Есть «кто» — they. Это рассказ: «Они ждут автобус»."
       },
       {
        "t": "Don't play in the street!",
        "c": 0,
        "why": "Don't + глагол без «кто» — запрет: «Не играй на улице!»"
       },
       {
        "t": "We don't play in the street.",
        "c": 1,
        "why": "Есть «кто» — we. Это рассказ: «Мы не играем на улице»."
       },
       {
        "t": "Look left!",
        "c": 0,
        "why": "Начинается с глагола — команда: «Посмотри налево!»"
       },
       {
        "t": "He looks left.",
        "c": 1,
        "why": "Есть «кто» — he, у глагола -s. Это рассказ: «Он смотрит налево»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где команды?",
   "hint": "Команда начинается с глагола (Stop, Look, Be) или с *Don't*. Предложение, где в начале «кто» или «что», — не команда.",
   "items": [
    {
     "task": "Нажми на первое слово каждой команды или запрета.",
     "text": "Our street is very busy. Stop at the kerb. Don't run! Cars go very fast here. Be careful!",
     "ok": [
      5,
      9,
      16
     ],
     "notes": {
      "0": "*Our street is very busy* — рассказ об улице, не команда.",
      "5": "*Stop at the kerb* — команда: начинается с глагола.",
      "9": "*Don't run!* — запрет: начинается с Don't.",
      "11": "*Cars go very fast here* — рассказ о машинах: в начале «что» — cars.",
      "16": "*Be careful!* — команда: начинается с Be."
     },
     "why": "Команды здесь: *Stop… Don't run! Be careful!*",
     "retry": {
      "task": "Нажми на первое слово каждой команды или запрета.",
      "text": "The light is red. Wait here. Don't cross now! This road is very busy. Look left and right.",
      "ok": [
       4,
       6,
       14
      ],
      "notes": {
       "0": "*The light is red* — рассказ о светофоре, не команда.",
       "4": "*Wait here* — команда: начинается с глагола.",
       "6": "*Don't cross now!* — запрет: начинается с Don't.",
       "9": "*This road is very busy* — рассказ о дороге, не команда.",
       "14": "*Look left and right* — команда: начинается с глагола."
      },
      "why": "Команды здесь: *Wait here. Don't cross now! Look left and right.*"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Запрети!",
   "say": "Напиши предложение целиком.",
   "hint": "Запрет — *Don't* + та же команда. Глагол не меняется.",
   "items": [
    {
     "src": "Run across the road.",
     "task": "Сделай запрет.",
     "answers": [
      "Don't run across the road.",
      "Do not run across the road."
     ],
     "why": "Ставим *Don't* перед глаголом: *Don't run across the road.*",
     "wrong": [
      {
       "a": [
        "Not run across the road."
       ],
       "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
      },
      {
       "a": [
        "Don't to run across the road."
       ],
       "why": "После Don't глагол без *to*."
      },
      {
       "a": [
        "Doesn't run across the road."
       ],
       "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
      }
     ],
     "other": "Поставь Don't перед глаголом, остальное не меняй.",
     "retry": {
      "src": "Ride your bike on the pavement.",
      "task": "Сделай запрет.",
      "answers": [
       "Don't ride your bike on the pavement.",
       "Do not ride your bike on the pavement."
      ],
      "why": "Ставим *Don't* перед глаголом: *Don't ride your bike on the pavement.*",
      "wrong": [
       {
        "a": [
         "Not ride your bike on the pavement."
        ],
        "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
       },
       {
        "a": [
         "Don't to ride your bike on the pavement."
        ],
        "why": "После Don't глагол без *to*."
       },
       {
        "a": [
         "Doesn't ride your bike on the pavement."
        ],
        "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
       }
      ],
      "other": "Поставь Don't перед глаголом, остальное не меняй."
     }
    },
    {
     "src": "Be late for school.",
     "task": "Сделай запрет.",
     "answers": [
      "Don't be late for school.",
      "Do not be late for school."
     ],
     "why": "Ставим *Don't* перед be: *Don't be late for school.* — «Не опаздывай в школу».",
     "wrong": [
      {
       "a": [
        "Don't late for school.",
        "Do not late for school."
       ],
       "why": "Пропал глагол *be*: *Don't be late.*"
      },
      {
       "a": [
        "Don't are late for school.",
        "Don't is late for school."
       ],
       "why": "После Don't — начальная форма *be*."
      },
      {
       "a": [
        "Not be late for school.",
        "Be not late for school."
       ],
       "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
      }
     ],
     "other": "Поставь Don't перед be.",
     "retry": {
      "src": "Be noisy on the bus.",
      "task": "Сделай запрет.",
      "answers": [
       "Don't be noisy on the bus.",
       "Do not be noisy on the bus."
      ],
      "why": "Ставим *Don't* перед be: *Don't be noisy on the bus.* — «Не шуми в автобусе».",
      "wrong": [
       {
        "a": [
         "Don't noisy on the bus.",
         "Do not noisy on the bus."
        ],
        "why": "Пропал глагол *be*: *Don't be noisy.*"
       },
       {
        "a": [
         "Don't are noisy on the bus.",
         "Don't is noisy on the bus."
        ],
        "why": "После Don't — начальная форма *be*."
       },
       {
        "a": [
         "Not be noisy on the bus.",
         "Be not noisy on the bus."
        ],
        "why": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
       }
      ],
      "other": "Поставь Don't перед be."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь: в начале глагол без to и -s или *Don't* + глагол; с careful, late, silly — *be*.",
   "items": [
    {
     "q": "Правильно ли составлена команда?",
     "rows": [
      {
       "s": "Stop at the red light!",
       "ok": true,
       "why": "Верно: команда начинается с глагола.",
       "brief": "сразу глагол — верно."
      },
      {
       "s": "To look left and right.",
       "ok": false,
       "why": "В команде нет *to*: *Look left and right.*",
       "brief": "без to."
      },
      {
       "s": "Don't cross here!",
       "ok": true,
       "why": "Верно: запрет — *Don't* + глагол.",
       "brief": "Don't + глагол — верно."
      },
      {
       "s": "Not run across the road!",
       "ok": false,
       "why": "Запрет начинается с *Don't*: *Don't run across the road!*",
       "brief": "нужно Don't."
      },
      {
       "s": "Be careful on your bike!",
       "ok": true,
       "why": "Верно: с careful — *Be*.",
       "brief": "Be careful — верно."
      },
      {
       "s": "Don't are silly!",
       "ok": false,
       "why": "После Don't — начальная форма *be*: *Don't be silly!*",
       "brief": "Don't be."
      }
     ],
     "why": "Команда: глагол без to и -s. Запрет: Don't + глагол. Be careful! Don't be silly!",
     "retry": {
      "q": "Правильно ли составлена команда?",
      "rows": [
       {
        "s": "Wait for the green light.",
        "ok": true,
        "why": "Верно: команда начинается с глагола.",
        "brief": "сразу глагол — верно."
       },
       {
        "s": "Stops at the kerb!",
        "ok": false,
        "why": "В команде нет *-s*: *Stop at the kerb!*",
        "brief": "без -s."
       },
       {
        "s": "Don't play in the road!",
        "ok": true,
        "why": "Верно: запрет — *Don't* + глагол.",
        "brief": "Don't + глагол — верно."
       },
       {
        "s": "No ride on the pavement!",
        "ok": false,
        "why": "Во фразе запрет — *Don't*: *Don't ride on the pavement!*",
        "brief": "нужно Don't."
       },
       {
        "s": "Don't be late!",
        "ok": true,
        "why": "Верно: запрет с late — *Don't be*.",
        "brief": "Don't be — верно."
       },
       {
        "s": "Are careful, children!",
        "ok": false,
        "why": "Команда с careful — *Be careful, children!*",
        "brief": "Be careful."
       }
      ],
      "why": "Команда: глагол без to и -s. Запрет: Don't + глагол. Be careful! Don't be late!"
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери команду",
   "say": "Нажимай на слова по порядку.",
   "hint": "Команда начинается с глагола, запрет — с *Don't*. Лишнее слово не бери.",
   "items": [
    {
     "ru": "Не переходи дорогу здесь!",
     "words": [
      "don't",
      "cross",
      "the",
      "road",
      "here"
     ],
     "extra": [
      "not"
     ],
     "answer": "Don't cross the road here!",
     "why": "Запрет: *Don't* + глагол — *Don't cross the road here!*",
     "extraWhy": {
      "not": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
     },
     "retry": {
      "ru": "Не играй в футбол на улице!",
      "words": [
       "don't",
       "play",
       "football",
       "in",
       "the",
       "street"
      ],
      "extra": [
       "not"
      ],
      "answer": "Don't play football in the street!",
      "why": "Запрет: *Don't* + глагол — *Don't play football in the street!*",
      "extraWhy": {
       "not": "Запрет начинается с *Don't*: Don't + глагол. Просто «Not» в начале не ставят."
      }
     }
    },
    {
     "ru": "Подожди зелёного сигнала.",
     "words": [
      "wait",
      "for",
      "the",
      "green",
      "light"
     ],
     "extra": [
      "to"
     ],
     "answer": "Wait for the green light.",
     "why": "Команда — сразу глагол: *Wait for the green light.*",
     "extraWhy": {
      "to": "В команде глагол идёт без *to*: сразу глагол."
     },
     "retry": {
      "ru": "Надень шлем.",
      "words": [
       "put",
       "on",
       "your",
       "helmet"
      ],
      "extra": [
       "to"
      ],
      "answer": "Put on your helmet.",
      "alt": [
       "Put your helmet on."
      ],
      "why": "Команда — сразу глагол: *Put on your helmet.*",
      "extraWhy": {
       "to": "В команде глагол идёт без *to*: сразу глагол."
      }
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди и исправь ошибку",
   "say": "Нажми на слово с ошибкой и выбери правильное.",
   "hint": "Команда — глагол без to и -s. Запрет — *Don't* + глагол.",
   "items": [
    {
     "s": "Not cross the road at the red light!",
     "bad": 0,
     "fix": [
      "Don't",
      "Do not"
     ],
     "opts": [
      "Don't",
      "No",
      "Doesn't"
     ],
     "why": "Запрет начинается с *Don't*: *Don't cross the road at the red light!*",
     "wrong": [
      {
       "a": [
        "No"
       ],
       "why": "*No* бывает на знаках (NO PARKING), а во фразе запрет начинается с *Don't* + глагол."
      },
      {
       "a": [
        "Doesn't"
       ],
       "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
      }
     ],
     "pick": {
      "1": "*cross* — верно: после Don't глагол в начальной форме. Ошибка в другом слове."
     },
     "retry": {
      "s": "Not ride your bike on the pavement!",
      "bad": 0,
      "fix": [
       "Don't",
       "Do not"
      ],
      "opts": [
       "Don't",
       "No",
       "Doesn't"
      ],
      "why": "Запрет начинается с *Don't*: *Don't ride your bike on the pavement!*",
      "wrong": [
       {
        "a": [
         "No"
        ],
        "why": "*No* бывает на знаках (NO PARKING), а во фразе запрет начинается с *Don't* + глагол."
       },
       {
        "a": [
         "Doesn't"
        ],
        "why": "*doesn't* — для рассказа про he/she/it. Запрет — всегда *Don't* + глагол."
       }
      ],
      "pick": {
       "1": "*ride* — верно: после Don't глагол в начальной форме. Ошибка в другом слове."
      }
     }
    },
    {
     "s": "Looks left and right before you cross!",
     "bad": 0,
     "fix": [
      "Look"
     ],
     "opts": [
      "Look",
      "To look",
      "Looking"
     ],
     "why": "Команда — глагол без -s: *Look left and right!*",
     "wrong": [
      {
       "a": [
        "To look"
       ],
       "why": "В команде глагол идёт без *to*: сразу глагол."
      },
      {
       "a": [
        "Looking"
       ],
       "why": "В команде глагол без *-ing*: *Look*."
      }
     ],
     "retry": {
      "s": "Waits for the green light, Tom!",
      "bad": 0,
      "fix": [
       "Wait"
      ],
      "opts": [
       "Wait",
       "To wait",
       "Waiting"
      ],
      "why": "Команда — глагол без -s: *Wait for the green light!*",
      "wrong": [
       {
        "a": [
         "To wait"
        ],
        "why": "В команде глагол идёт без *to*: сразу глагол."
       },
       {
        "a": [
         "Waiting"
        ],
        "why": "В команде глагол без *-ing*: *Wait*."
       }
      ]
     }
    }
   ]
  }
 ]
};
