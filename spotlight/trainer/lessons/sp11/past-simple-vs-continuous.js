/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-past-simple-vs-continuous",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Past Simple vs Past Continuous",
 "title": "Past Simple или Past Continuous?",
 "memo": {
  "rule": "{o:Past Simple} — действие *случилось и закончилось*. {b:Past Continuous} — действие *шло*, было в процессе.",
  "table": {
   "head": [
    "",
    "{o:Past Simple}",
    "{b:Past Continuous}"
   ],
   "rows": [
    [
     "В точное время",
     "*сделал* в 2 часа\nFay {o:rang} Susan at 2 o'clock.\nФэй позвонила Сьюзан в 2 часа.",
     "*был занят* в 3 часа\nAt 3 o'clock he {b:was taking} a nap.\nВ 3 часа он дремал."
    ],
    [
     "Два действия",
     "*одно за другим*\nShe {o:packed} her bags and then {o:ordered} a taxi.\nОна собрала сумки, потом вызвала такси.",
     "*одновременно*\nI {b:was cooking} while Tom {b:was painting}.\nЯ готовила, пока Том красил."
    ],
    [
     "Одно прервало другое",
     "*короткое* — прервало\nIt {o:began} to rain.\nНачался дождь.",
     "*длинное* — его прервали\nMolly {b:was walking} home when it {o:began} to rain.\nМолли шла домой, когда начался дождь."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "First he was packing his bag and then he was leaving.",
    "good": "First he packed his bag and then he left.",
    "why": "Одно за другим — Past Simple."
   },
   {
    "bad": "I was having a shower when the phone was ringing.",
    "good": "I was having a shower when the phone rang.",
    "why": "Звонок прервал душ — короткое действие: Past Simple."
   }
  ],
  "remember": "Спроси себя: действие *закончилось* ({o:Past Simple}) или *шло* в тот момент ({b:Past Continuous})?",
  "note": "Past Simple: V2 или -ed (rang, packed). Past Continuous: was / were + V-ing (was walking, were cooking).",
  "examples": [
   {
    "en": "Fay rang her grandma at 2 o'clock.",
    "ru": "Фэй позвонила бабушке в 2 часа."
   },
   {
    "en": "At 3 o'clock Grandpa was taking a nap.",
    "ru": "В 3 часа дедушка дремал."
   },
   {
    "en": "First she packed her bags and then she ordered a taxi.",
    "ru": "Сначала она собрала сумки, а потом вызвала такси."
   },
   {
    "en": "Molly was walking back home when it began to rain.",
    "ru": "Молли шла домой, когда начался дождь."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Закончилось или шло?",
   "hint": "В тот момент действие шло — was / were + V-ing. Действия одно за другим — Past Simple.",
   "items": [
    {
     "q": "At 6 o'clock yesterday my parents ___ dinner — they were in the middle of it.",
     "opts": [
      {
       "t": "were having",
       "ok": true,
       "why": "В 6 часов ужин был в процессе — *were having*."
      },
      {
       "t": "had",
       "why": "*had dinner at 6* — «поужинали в 6». А здесь в 6 часов ужин был в самом разгаре (in the middle of it): *were having*."
      },
      {
       "t": "have",
       "why": "*have* — настоящее время. Это было вчера: *were having*."
      }
     ],
     "retry": {
      "q": "At 10 o'clock last night my brother ___ for his exam, and he didn't finish until midnight.",
      "opts": [
       {
        "t": "was revising",
        "ok": true,
        "why": "В 10 часов он был занят подготовкой — *was revising*."
       },
       {
        "t": "revised",
        "why": "В 10 часов подготовка шла и закончилась только в полночь: *was revising*."
       },
       {
        "t": "revises",
        "why": "*revises* — настоящее время. Это было вчера: *was revising*."
       }
      ]
     }
    },
    {
     "q": "First Kate ___ her grandma, and then she went to the shops.",
     "opts": [
      {
       "t": "phoned",
       "ok": true,
       "why": "Действия одно за другим (*first … then*) — Past Simple: *phoned*."
      },
      {
       "t": "was phoning",
       "why": "Сначала позвонила, потом пошла — одно за другим: Past Simple *phoned*."
      },
      {
       "t": "phones",
       "why": "*phones* — настоящее время. Рядом went — прошлое: *phoned*."
      }
     ],
     "retry": {
      "q": "Tom got up, ___ a shower and went downstairs.",
      "opts": [
       {
        "t": "had",
        "ok": true,
        "why": "Встал, принял душ, спустился — одно за другим: Past Simple *had*."
       },
       {
        "t": "was having",
        "why": "Действия идут цепочкой, одно за другим: Past Simple *had*."
       },
       {
        "t": "has",
        "why": "*has* — настоящее время. Рядом got up и went: *had*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как связаны действия?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Одно за другим — оба Past Simple. Одновременно — оба was / were + V-ing. Прервало — одно was / were + V-ing, другое Past Simple.",
   "items": [
    {
     "cols": [
      "Одно за другим",
      "Одновременно",
      "Одно прервало другое"
     ],
     "why": "Оба Past Simple — по очереди. Оба Past Continuous — одновременно. Past Continuous + Past Simple — короткое прервало длинное.",
     "cards": [
      {
       "t": "Ann locked the door and went to bed.",
       "c": 0,
       "why": "Оба в Past Simple: заперла, потом легла."
      },
      {
       "t": "First we visited Granny, then we went to the cinema.",
       "c": 0,
       "why": "Оба в Past Simple: сначала бабушка, потом кино."
      },
      {
       "t": "Dad was reading while Mum was knitting.",
       "c": 1,
       "why": "Оба в Past Continuous — одновременно."
      },
      {
       "t": "While the boys were playing chess, the girls were chatting.",
       "c": 1,
       "why": "Оба в Past Continuous — одновременно."
      },
      {
       "t": "I was crossing the road when I saw my cousin.",
       "c": 2,
       "why": "*saw* прервало *was crossing*."
      },
      {
       "t": "When the guests arrived, we were still cooking.",
       "c": 2,
       "why": "Мы ещё готовили — и тут пришли гости."
      }
     ],
     "retry": {
      "cols": [
       "Одно за другим",
       "Одновременно",
       "Одно прервало другое"
      ],
      "why": "Оба Past Simple — по очереди. Оба Past Continuous — одновременно. Past Continuous + Past Simple — короткое прервало длинное.",
      "cards": [
       {
        "t": "Jack opened the box and found a letter.",
        "c": 0,
        "why": "Оба в Past Simple: открыл, потом нашёл."
       },
       {
        "t": "She said goodbye and left the room.",
        "c": 0,
        "why": "Оба в Past Simple: попрощалась, потом вышла."
       },
       {
        "t": "Grandpa was sleeping while we were decorating the tree.",
        "c": 1,
        "why": "Оба в Past Continuous — одновременно."
       },
       {
        "t": "While my aunt was talking, my uncle was looking at his phone.",
        "c": 1,
        "why": "Оба в Past Continuous — одновременно."
       },
       {
        "t": "We were having lunch when the doorbell rang.",
        "c": 2,
        "why": "*rang* прервало *were having*."
       },
       {
        "t": "When I came in, my sister was crying.",
        "c": 2,
        "why": "Сестра уже плакала — и тут вошёл я."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple или в Past Continuous.",
   "hint": "Действие уже шло в тот момент — was / were + V-ing. Одно действие за другим — Past Simple.",
   "items": [
    {
     "q": "When I came home, my sister ___ (talk) on the phone with her best friend.",
     "answers": [
      "was talking"
     ],
     "why": "Разговор уже шёл, когда я пришёл: *was talking*.",
     "wrong": [
      {
       "a": [
        "talked"
       ],
       "why": "*talked* — она бы заговорила после моего прихода. А разговор уже шёл: *was talking*."
      },
      {
       "a": [
        "were talking"
       ],
       "why": "my sister — она: *was*."
      }
     ],
     "other": "Нужно was + talking.",
     "retry": {
      "q": "When we got to the party, our friends ___ (dance).",
      "answers": [
       "were dancing"
      ],
      "why": "Танцы уже шли, когда мы пришли: *were dancing*.",
      "wrong": [
       {
        "a": [
         "danced"
        ],
        "why": "*danced* — начали бы танцевать после нашего прихода. А танцы уже шли: *were dancing*."
       },
       {
        "a": [
         "was dancing"
        ],
        "why": "our friends — они: *were*."
       }
      ],
      "other": "Нужно were + dancing."
     }
    },
    {
     "q": "He woke up, ___ (get) dressed and left the house.",
     "answers": [
      "got"
     ],
     "why": "Проснулся, оделся, вышел — одно за другим: Past Simple *got*.",
     "wrong": [
      {
       "a": [
        "was getting"
       ],
       "why": "Действия идут по очереди — Past Simple: *got*."
      },
      {
       "a": [
        "getted"
       ],
       "why": "get — неправильный глагол: get – *got* – got."
      },
      {
       "a": [
        "gets"
       ],
       "why": "*gets* — настоящее время. Рядом woke и left: *got*."
      }
     ],
     "other": "Нужна вторая форма get: got.",
     "retry": {
      "q": "She opened the letter, ___ (read) it and smiled.",
      "answers": [
       "read"
      ],
      "why": "Открыла, прочитала, улыбнулась — одно за другим: Past Simple *read* (read – read – read).",
      "wrong": [
       {
        "a": [
         "was reading"
        ],
        "why": "Действия идут по очереди — Past Simple: *read*."
       },
       {
        "a": [
         "readed"
        ],
        "why": "read — неправильный глагол: read – *read* – read."
       },
       {
        "a": [
         "reads"
        ],
        "why": "*reads* — настоящее время. Рядом opened и smiled: *read*."
       }
      ],
      "other": "Нужна вторая форма read: read."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Почему ты не ответил?",
   "say": "Выбери, что подходит в пропуск.",
   "hint": "Что шло в тот момент — was / were + V-ing. Что сделали по очереди — Past Simple.",
   "items": [
    {
     "names": [
      "Olivia",
      "Daniel"
     ],
     "scene": "Оливия спрашивает Дэниела, почему он вчера не отвечал на звонки.",
     "lines": [
      {
       "who": 0,
       "t": "Why didn't you answer my call at 7 last night?"
      },
      {
       "who": 1,
       "t": "Sorry! At 7 I ___ my little brother with his maths.",
       "opts": [
        {
         "t": "was helping",
         "ok": true,
         "why": "В 7 часов помощь шла — *was helping*."
        },
        {
         "t": "helped",
         "why": "В 7 часов Дэниел был занят — действие шло: *was helping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And after that?"
      },
      {
       "who": 1,
       "t": "We ___ the homework, had dinner and watched a film.",
       "opts": [
        {
         "t": "finished",
         "ok": true,
         "why": "Закончили, поужинали, посмотрели — одно за другим: *finished*."
        },
        {
         "t": "were finishing",
         "why": "Действия идут по очереди — Past Simple: *finished*."
        }
       ]
      },
      {
       "who": 0,
       "t": "So you didn't see my message about the party?"
      },
      {
       "who": 1,
       "t": "No! I ___ the film when my phone died.",
       "opts": [
        {
         "t": "was watching",
         "ok": true,
         "why": "Фильм шёл, и телефон разрядился посреди него: *was watching*."
        },
        {
         "t": "watched",
         "why": "Телефон разрядился *во время* фильма — фильм шёл: *was watching*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Never mind. Come next time!"
      }
     ],
     "why": "Что шло в момент прошлого — Past Continuous. Цепочка действий — Past Simple.",
     "retry": {
      "names": [
       "Olivia",
       "Daniel"
      ],
      "scene": "Дэниел спрашивает Оливию, почему её не было на прогулке.",
      "lines": [
       {
        "who": 1,
        "t": "We waited for you in the park at 4 yesterday!"
       },
       {
        "who": 0,
        "t": "Sorry! At 4 I ___ my grandma in hospital.",
        "opts": [
         {
          "t": "was visiting",
          "ok": true,
          "why": "В 4 часа визит шёл — *was visiting*."
         },
         {
          "t": "visited",
          "why": "В 4 часа Оливия была занята — действие шло: *was visiting*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh! Is she OK?"
       },
       {
        "who": 0,
        "t": "Yes. We ___ her some flowers, talked for an hour and left.",
        "opts": [
         {
          "t": "brought",
          "ok": true,
          "why": "Принесли, поговорили, ушли — одно за другим: *brought*."
         },
         {
          "t": "were bringing",
          "why": "Действия идут по очереди — Past Simple: *brought*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Did you see my message?"
       },
       {
        "who": 0,
        "t": "No, my phone was off. I ___ home when I finally switched it on.",
        "opts": [
         {
          "t": "was walking",
          "ok": true,
          "why": "Шла домой — и тут включила телефон: *was walking*."
         },
         {
          "t": "walked",
          "why": "Телефон включила *по дороге* — прогулка домой шла: *was walking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "OK, see you tomorrow!"
       }
      ],
      "why": "Что шло в момент прошлого — Past Continuous. Цепочка действий — Past Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Короткое действие, которое прервало другое, — Past Simple. Длинное — was / were + V-ing.",
   "items": [
    {
     "q": "В четырёх предложениях время выбрано верно. В одном — ошибка. Где?",
     "cards": [
      {
       "t": "At 5 pm yesterday I was walking the dog.",
       "why": "Верно: в 5 часов прогулка шла."
      },
      {
       "t": "He got up, had breakfast and left.",
       "why": "Верно: одно за другим — Past Simple."
      },
      {
       "t": "While Mum was cooking, Dad was setting the table.",
       "why": "Верно: одновременно — оба Past Continuous."
      },
      {
       "t": "I was reading when the lights went out.",
       "why": "Верно: свет погас посреди чтения."
      },
      {
       "t": "I was cooking when my aunt was arriving.",
       "ok": true,
       "why": "Ошибка: тётя пришла — короткое действие, нужно *arrived*. Это предложение лишнее."
      }
     ],
     "why": "Короткое действие, которое прервало длинное, — Past Simple: when my aunt *arrived*.",
     "retry": {
      "q": "В четырёх предложениях время выбрано верно. В одном — ошибка. Где?",
      "cards": [
       {
        "t": "At 8 o'clock we were having breakfast.",
        "why": "Верно: в 8 часов завтрак шёл."
       },
       {
        "t": "She packed her bag and ordered a taxi.",
        "why": "Верно: одно за другим — Past Simple."
       },
       {
        "t": "While I was ironing, my brother was hoovering.",
        "why": "Верно: одновременно — оба Past Continuous."
       },
       {
        "t": "We were playing cards when Grandpa came in.",
        "why": "Верно: дедушка вошёл посреди игры."
       },
       {
        "t": "Kate was sleeping when the alarm was ringing.",
        "ok": true,
        "why": "Ошибка: будильник прервал сон — короткое действие, нужно *rang*. Это предложение лишнее."
       }
      ],
      "why": "Короткое действие, которое прервало длинное, — Past Simple: when the alarm *rang*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Соедини два предложения в одно со словом в скобках.",
   "hint": "while — оба действия длились: оба was / were + V-ing. when — длинное (was / were + V-ing) + when + короткое (Past Simple).",
   "items": [
    {
     "src": "Grandma watered the flowers. At the same time Grandpa painted the fence. (while)",
     "task": "Начни так: Grandma was …",
     "answers": [
      "Grandma was watering the flowers while Grandpa was painting the fence."
     ],
     "why": "Одновременно — оба в Past Continuous: *was watering … while Grandpa was painting*.",
     "wrong": [
      {
       "a": [
        "Grandma was watering the flowers while Grandpa painted the fence."
       ],
       "why": "Дедушка красил забор всё то же время — *was painting*."
      },
      {
       "a": [
        "Grandma watered the flowers while Grandpa was painting the fence."
       ],
       "why": "Бабушка поливала цветы всё это время — *was watering*."
      },
      {
       "a": [
        "Grandma was watering the flowers while Grandpa were painting the fence."
       ],
       "why": "Grandpa — он: *was painting*."
      }
     ],
     "other": "Нужно: Grandma was watering the flowers while Grandpa was painting the fence.",
     "retry": {
      "src": "My sister did the washing-up. At the same time I cleaned the kitchen floor. (while)",
      "task": "Начни так: My sister was …",
      "answers": [
       "My sister was doing the washing-up while I was cleaning the kitchen floor."
      ],
      "why": "Одновременно — оба в Past Continuous: *was doing … while I was cleaning*.",
      "wrong": [
       {
        "a": [
         "My sister was doing the washing-up while I cleaned the kitchen floor."
        ],
        "why": "Я мыл пол всё то же время — *was cleaning*."
       },
       {
        "a": [
         "My sister did the washing-up while I was cleaning the kitchen floor."
        ],
        "why": "Сестра мыла посуду всё это время — *was doing*."
       },
       {
        "a": [
         "My sister was doing the washing-up while I were cleaning the kitchen floor."
        ],
        "why": "С I — *was*: was cleaning."
       }
      ],
      "other": "Нужно: My sister was doing the washing-up while I was cleaning the kitchen floor."
     }
    },
    {
     "src": "Ben was cooking dinner. He cut his finger. (when)",
     "task": "Начни так: Ben was …",
     "answers": [
      "Ben was cooking dinner when he cut his finger."
     ],
     "why": "Готовка шла — *was cooking*; порезался посреди неё — *when he cut his finger* (cut – cut – cut).",
     "wrong": [
      {
       "a": [
        "Ben was cooking dinner when he was cutting his finger."
       ],
       "why": "Порезаться — короткое действие: *cut*."
      },
      {
       "a": [
        "Ben cooked dinner when he cut his finger."
       ],
       "why": "Готовка длилась — нужен Past Continuous: *was cooking*."
      },
      {
       "a": [
        "Ben was cooking dinner when he cutted his finger."
       ],
       "why": "cut — неправильный глагол: cut – *cut* – cut."
      }
     ],
     "other": "Нужно: Ben was cooking dinner when he cut his finger.",
     "retry": {
      "src": "We were walking in the park. We met our old neighbours. (when)",
      "task": "Начни так: We were …",
      "answers": [
       "We were walking in the park when we met our old neighbours."
      ],
      "why": "Прогулка шла — *were walking*; встреча прервала её — *when we met*.",
      "wrong": [
       {
        "a": [
         "We were walking in the park when we were meeting our old neighbours."
        ],
        "why": "Встретить — короткое действие: *met*."
       },
       {
        "a": [
         "We walked in the park when we met our old neighbours."
        ],
        "why": "Прогулка длилась — нужен Past Continuous: *were walking*."
       },
       {
        "a": [
         "We were walking in the park when we meeted our old neighbours."
        ],
        "why": "meet — неправильный глагол: meet – *met* – met."
       }
      ],
      "other": "Нужно: We were walking in the park when we met our old neighbours."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли выбрано время?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Короткое действие, которое прервало, — Past Simple. Действия по очереди — Past Simple. Шло в тот момент — was / were + V-ing.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "At 8 o'clock this morning I was having breakfast with my family.",
       "ok": true,
       "why": "В 8 часов завтрак шёл — *was having*.",
       "brief": "Верно: в 8 часов завтрак шёл."
      },
      {
       "s": "First he was washing the car and then he was having lunch.",
       "ok": false,
       "why": "Сначала одно, потом другое — Past Simple: *First he washed the car and then he had lunch.*",
       "brief": "По очереди — Past Simple."
      },
      {
       "s": "I was doing my homework when my friend called.",
       "ok": true,
       "why": "Звонок прервал уроки: *was doing … called*.",
       "brief": "Верно: звонок прервал уроки."
      },
      {
       "s": "When my uncle was coming in, we had lunch.",
       "ok": false,
       "why": "Мы обедали (длинное), дядя вошёл (короткое): *When my uncle came in, we were having lunch.*",
       "brief": "Наоборот: came in … were having."
      }
     ],
     "why": "Шло в тот момент — Past Continuous. По очереди и короткое прерывающее — Past Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "At 9 pm yesterday my parents were watching a film.",
        "ok": true,
        "why": "В 9 вечера фильм шёл — *were watching*.",
        "brief": "Верно: в 9 часов фильм шёл."
       },
       {
        "s": "She was opening the door and was going out.",
        "ok": false,
        "why": "Открыла, потом вышла — одно за другим: *She opened the door and went out.*",
        "brief": "По очереди — Past Simple."
       },
       {
        "s": "My cousin was skating when he fell over.",
        "ok": true,
        "why": "Упал посреди катания: *was skating … fell*.",
        "brief": "Верно: упал во время катания."
       },
       {
        "s": "When the film was starting, we were still buying popcorn.",
        "ok": false,
        "why": "Фильм начался (короткое), мы ещё покупали попкорн (длинное): *When the film started, we were still buying popcorn.*",
        "brief": "Фильм начался — started."
       }
      ],
      "why": "Шло в тот момент — Past Continuous. По очереди и короткое прерывающее — Past Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Короткое действие в прошлом — V2 / -ed. Длинное — was / were + V-ing (не забудь -ing).",
   "items": [
    {
     "s": "I was talking to my grandma on the phone when somebody knocks at the door.",
     "bad": 11,
     "fix": [
      "knocked"
     ],
     "why": "Стук в дверь — короткое действие в прошлом: *knocked*.",
     "wrong": [
      {
       "a": [
        "was knocking"
       ],
       "why": "Постучали — короткое действие, оно прервало разговор: *knocked*."
      },
      {
       "a": [
        "knock"
       ],
       "why": "Это было в прошлом: *knocked*."
      }
     ],
     "pick": {
      "1": "*was talking* — верно: разговор шёл.",
      "2": "*was talking* — верно: разговор шёл."
     },
     "retry": {
      "s": "Dad was reading the paper when the cat jumps onto the table.",
      "bad": 8,
      "fix": [
       "jumped"
      ],
      "why": "Кот прыгнул — короткое действие в прошлом: *jumped*.",
      "wrong": [
       {
        "a": [
         "was jumping"
        ],
        "why": "Прыжок — короткое действие, оно прервало чтение: *jumped*."
       },
       {
        "a": [
         "jump"
        ],
        "why": "Это было в прошлом: *jumped*."
       }
      ],
      "pick": {
       "1": "*was reading* — верно: чтение шло.",
       "2": "*was reading* — верно: чтение шло."
      }
     }
    },
    {
     "s": "When we got home, Mum was make pancakes for everybody.",
     "bad": 6,
     "fix": [
      "making"
     ],
     "why": "Мама уже пекла блины — действие шло: was + *making*.",
     "wrong": [
      {
       "a": [
        "made"
       ],
       "why": "После was нужна форма с -ing: *making*."
      },
      {
       "a": [
        "makeing"
       ],
       "why": "make → mak*ing*: e выпадает."
      }
     ],
     "pick": {
      "2": "*got* — верно: мы пришли, короткое действие.",
      "5": "*was* — верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "When I looked out of the window, my neighbours were wash their car.",
      "bad": 10,
      "fix": [
       "washing"
      ],
      "why": "Соседи уже мыли машину — действие шло: were + *washing*.",
      "wrong": [
       {
        "a": [
         "washed"
        ],
        "why": "После were нужна форма с -ing: *washing*."
       },
       {
        "a": [
         "washes"
        ],
        "why": "После were нужна форма с -ing: *washing*."
       }
      ],
      "pick": {
       "2": "*looked* — верно: выглянул, короткое действие.",
       "9": "*were* — верно. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что было в процессе?",
   "hint": "Действие в процессе — was / were + глагол с -ing. Но не каждое слово на -ing — глагол!",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые показывают, что действие *шло* (Past Continuous).",
     "text": "Last Saturday morning my family was getting ready for my cousin's wedding. Mum was ironing a dress while Dad was looking for his tie. Suddenly the doorbell rang. It was the taxi, and nobody was ready!",
     "ok": [
      6,
      14,
      20
     ],
     "notes": {
      "2": "morning — «утро», это не глагол.",
      "11": "wedding — «свадьба», это не глагол.",
      "6": "was getting — сборы шли.",
      "14": "was ironing — мама гладила.",
      "20": "was looking — папа искал галстук.",
      "27": "rang — Past Simple: звонок прервал сборы."
     },
     "why": "В процессе: *was getting*, *was ironing*, *was looking*. morning и wedding — существительные, а rang — короткое действие в Past Simple.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые показывают, что действие *шло* (Past Continuous).",
      "text": "On Sunday evening we were having a family meeting. Grandpa was talking about his trip while Granny was showing us photos. Then my brother brought something to eat.",
      "ok": [
       5,
       11,
       18
      ],
      "notes": {
       "2": "evening — «вечер», это не глагол.",
       "8": "meeting — «собрание», это не глагол.",
       "25": "something — «что-нибудь», это не глагол.",
       "5": "were having — собрание шло.",
       "11": "was talking — дедушка рассказывал.",
       "18": "was showing — бабушка показывала фото.",
       "24": "brought — Past Simple: следующее действие."
      },
      "why": "В процессе: *were having*, *was talking*, *was showing*. evening, meeting и something — не глаголы, а brought — Past Simple."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Что уже шло — was / were + V-ing. Что сделали по очереди — Past Simple.",
   "items": [
    {
     "ru": "Когда мы пришли, бабушка пекла пирог.",
     "words": [
      "When",
      "we",
      "arrived",
      "Granny",
      "was",
      "baking",
      "a",
      "pie"
     ],
     "answer": "When we arrived, Granny was baking a pie.",
     "alt": [
      "Granny was baking a pie when we arrived."
     ],
     "extra": [
      "baked"
     ],
     "extraWhy": {
      "baked": "Бабушка уже пекла пирог, когда мы пришли, — *was baking*, а не baked."
     },
     "why": "Пирог уже пёкся — *was baking*; мы пришли — короткое действие *arrived*.",
     "other": "Начни с When we arrived, потом Granny was…",
     "retry": {
      "ru": "Сначала Ник помыл посуду, а потом вынес мусор.",
      "words": [
       "First",
       "Nick",
       "washed",
       "the",
       "dishes",
       "and",
       "then",
       "he",
       "took",
       "out",
       "the",
       "rubbish"
      ],
      "answer": "First Nick washed the dishes and then he took out the rubbish.",
      "alt": [
       "First Nick washed the dishes and then he took the rubbish out.",
       "Nick washed the dishes first and then he took out the rubbish.",
       "Nick washed the dishes first and then he took the rubbish out."
      ],
      "extra": [
       "was"
      ],
      "extraWhy": {
       "was": "Действия по очереди — Past Simple, was не нужно."
      },
      "why": "Одно за другим — Past Simple: *washed*, потом *took out*.",
      "other": "Начни с First Nick washed the dishes…"
     }
    }
   ]
  }
 ]
};
