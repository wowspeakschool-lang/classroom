/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-past-simple-uses",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Past Simple",
 "title": "Past Simple: законченное действие, привычка, цепочка событий",
 "memo": {
  "rule": "Past Simple — главное время для рассказа о прошлом. Три случая: {b:одно законченное действие}, {o:привычка в прошлом} и {p:цепочка действий} одно за другим.",
  "table": {
   "head": [
    "Случай",
    "Пример"
   ],
   "rows": [
    [
     "{b:Одно действие}\nбыло и закончилось, к сегодняшнему дню не относится",
     "Leonardo da Vinci {g:painted} the Mona Lisa.\nЛеонардо да Винчи написал «Мону Лизу»."
    ],
    [
     "{o:Привычка}\nдействие повторялось много раз: *often, always, every…*",
     "As a child, I {o:often} {g:had} nightmares.\nВ детстве мне часто снились кошмары."
    ],
    [
     "{p:Цепочка}\nодно за другим, по порядку",
     "She {g:woke} up, {g:put} on her coat and {g:ran} out.\nОна проснулась, надела пальто и выбежала."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "When I was five, I often sleep with the light on.",
    "good": "When I was five, I often slept with the light on.",
    "why": "Привычка в прошлом — тоже Past Simple."
   },
   {
    "bad": "He opened the door, looked around and scream.",
    "good": "He opened the door, looked around and screamed.",
    "why": "В цепочке в Past Simple стоит *каждый* глагол."
   },
   {
    "bad": "Van Gogh has painted 'Sunflowers' in 1888.",
    "good": "Van Gogh painted 'Sunflowers' in 1888.",
    "why": "Действие давно закончилось — Past Simple."
   }
  ],
  "remember": "В цепочке действий в Past Simple стоит *каждый* глагол: {g:opened}, {g:looked}, {g:screamed}. Порядок глаголов = порядок событий.",
  "note": "Слова для цепочки: *first, then, after that, finally*. Для привычки: *often, always, usually, every summer, when I was little*. often / always ставим перед глаголом: I *often had*…",
  "examples": [
   {
    "en": "Van Gogh painted 'Sunflowers' in 1888.",
    "ru": "Ван Гог написал «Подсолнухи» в 1888 году."
   },
   {
    "en": "When I was little, Grandma told me a story every night.",
    "ru": "Когда я был маленьким, бабушка каждый вечер рассказывала мне сказку."
   },
   {
    "en": "She woke up, put some clothes on and ran out of the house.",
    "ru": "Она проснулась, оделась и выбежала из дома."
   },
   {
    "en": "Jack heard a noise, grabbed his torch and went downstairs.",
    "ru": "Джек услышал шум, схватил фонарик и спустился вниз."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Какой это случай?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Повторялось (often, always, every…) — привычка. Несколько действий по порядку — цепочка. Одно событие — законченное действие.",
   "items": [
    {
     "cols": [
      "Одно законченное действие",
      "Привычка в прошлом",
      "Цепочка действий"
     ],
     "why": "Одно действие — было и закончилось. Привычка — повторялось (often, always, every…). Цепочка — несколько действий по порядку.",
     "cards": [
      {
       "t": "Van Gogh painted 'Sunflowers' in 1888.",
       "c": 0,
       "why": "Одно законченное действие в прошлом."
      },
      {
       "t": "As a child, I always slept with a teddy bear.",
       "c": 1,
       "why": "*always* — повторялось каждую ночь: привычка."
      },
      {
       "t": "He switched off the light, closed his eyes and fell asleep.",
       "c": 2,
       "why": "Три действия одно за другим — цепочка."
      },
      {
       "t": "Every summer we visited my grandparents.",
       "c": 1,
       "why": "*every summer* — повторялось: привычка."
      },
      {
       "t": "The Titanic sank in 1912.",
       "c": 0,
       "why": "Одно законченное событие в прошлом."
      },
      {
       "t": "Kate heard a noise, grabbed a torch and ran downstairs.",
       "c": 2,
       "why": "Три действия одно за другим — цепочка."
      }
     ],
     "retry": {
      "cols": [
       "Одно законченное действие",
       "Привычка в прошлом",
       "Цепочка действий"
      ],
      "why": "Одно действие — было и закончилось. Привычка — повторялось (often, always, every…). Цепочка — несколько действий по порядку.",
      "cards": [
       {
        "t": "Leonardo da Vinci painted the Mona Lisa.",
        "c": 0,
        "why": "Одно законченное действие в прошлом."
       },
       {
        "t": "When I was little, I often had bad dreams.",
        "c": 1,
        "why": "*often* — повторялось: привычка."
       },
       {
        "t": "The ghost appeared, whispered something and disappeared.",
        "c": 2,
        "why": "Три действия одно за другим — цепочка."
       },
       {
        "t": "My grandad went fishing every Sunday.",
        "c": 1,
        "why": "*every Sunday* — повторялось: привычка."
       },
       {
        "t": "The first famous photo of Nessie appeared in 1934.",
        "c": 0,
        "why": "Одно законченное событие в прошлом."
       },
       {
        "t": "Tom unlocked the door, went in and turned on the light.",
        "c": 2,
        "why": "Три действия одно за другим — цепочка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери форму",
   "hint": "Законченное действие, привычка в прошлом и цепочка действий — всё это Past Simple.",
   "items": [
    {
     "q": "When I was little, I always ___ with the light on.",
     "opts": [
      {
       "t": "slept",
       "ok": true,
       "why": "Привычка в прошлом (always, when I was little) — Past Simple: sleep — *slept*."
      },
      {
       "t": "sleep",
       "why": "Речь о детстве — это прошлое. Привычка в прошлом — тоже Past Simple: *slept*."
      },
      {
       "t": "am sleeping",
       "why": "Present Continuous — то, что идёт сейчас. Здесь привычка в прошлом: *slept*."
      }
     ],
     "retry": {
      "q": "When my dad was a boy, he ___ football every day after school.",
      "opts": [
       {
        "t": "played",
        "ok": true,
        "why": "Привычка в прошлом (every day, when he was a boy) — Past Simple: *played*."
       },
       {
        "t": "plays",
        "why": "Речь о детстве папы — это прошлое: *played*."
       },
       {
        "t": "is playing",
        "why": "Present Continuous — то, что идёт сейчас. Здесь привычка в прошлом: *played*."
       }
      ]
     }
    },
    {
     "q": "Leonardo da Vinci ___ the Mona Lisa in the early 1500s.",
     "opts": [
      {
       "t": "painted",
       "ok": true,
       "why": "Действие давно закончилось и названо время — Past Simple: *painted*."
      },
      {
       "t": "has painted",
       "why": "Present Perfect связывает прошлое с сегодняшним днём. А Леонардо писал картину 500 лет назад: *painted*."
      },
      {
       "t": "paints",
       "why": "Это было в прошлом (in the early 1500s): *painted*."
      }
     ],
     "retry": {
      "q": "Shakespeare ___ 'Romeo and Juliet' more than 400 years ago.",
      "opts": [
       {
        "t": "wrote",
        "ok": true,
        "why": "Действие давно закончилось (400 years ago) — Past Simple: write — *wrote*."
       },
       {
        "t": "has written",
        "why": "С *ago* Present Perfect не бывает, и действие давно закончилось: *wrote*."
       },
       {
        "t": "writes",
        "why": "Это было в прошлом (400 years ago): *wrote*."
       }
      ]
     }
    },
    {
     "q": "She opened the window, looked out and ___.",
     "opts": [
      {
       "t": "screamed",
       "ok": true,
       "why": "Цепочка: каждый глагол в Past Simple — opened, looked, *screamed*."
      },
      {
       "t": "screams",
       "why": "В цепочке все действия в одном времени: opened, looked — значит *screamed*."
      },
      {
       "t": "is screaming",
       "why": "В цепочке все действия в Past Simple: *screamed*."
      }
     ],
     "retry": {
      "q": "The man stopped, turned around and ___ away.",
      "opts": [
       {
        "t": "ran",
        "ok": true,
        "why": "Цепочка: каждый глагол в Past Simple — stopped, turned, *ran*."
       },
       {
        "t": "runs",
        "why": "В цепочке все действия в одном времени: stopped, turned — значит *ran*."
       },
       {
        "t": "run",
        "why": "run — неправильный глагол, в Past Simple — *ran*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери цепочку действий",
   "say": "Одно слово лишнее.",
   "hint": "Действия идут в том порядке, в каком случились. Все глаголы — в Past Simple.",
   "items": [
    {
     "ru": "Она проснулась, оделась и выбежала из дома.",
     "words": [
      "she",
      "woke",
      "up,",
      "put",
      "some",
      "clothes",
      "on",
      "and",
      "ran",
      "out",
      "of",
      "the",
      "house"
     ],
     "answer": "She woke up, put some clothes on and ran out of the house.",
     "extra": [
      "runs"
     ],
     "why": "Цепочка действий — каждый глагол в Past Simple: woke up, put on, ran. Порядок слов = порядок событий.",
     "extraWhy": {
      "runs": "В цепочке все глаголы в Past Simple: *ran*."
     },
     "alt": [
      "She woke up, put on some clothes and ran out of the house."
     ],
     "other": "Начни с She woke up, затем остальные действия по порядку.",
     "retry": {
      "ru": "Он выключил свет, закрыл глаза и уснул.",
      "words": [
       "he",
       "switched",
       "off",
       "the",
       "light,",
       "closed",
       "his",
       "eyes",
       "and",
       "fell",
       "asleep"
      ],
      "answer": "He switched off the light, closed his eyes and fell asleep.",
      "extra": [
       "falls"
      ],
      "why": "Цепочка действий — каждый глагол в Past Simple: switched off, closed, fell asleep.",
      "extraWhy": {
       "falls": "В цепочке все глаголы в Past Simple: fall — *fell*."
      },
      "alt": [
       "He switched the light off, closed his eyes and fell asleep."
      ],
      "other": "Начни с He switched off the light, затем остальные действия по порядку."
     }
    },
    {
     "ru": "Призрак появился, что-то прошептал и исчез.",
     "words": [
      "the",
      "ghost",
      "appeared,",
      "whispered",
      "something",
      "and",
      "disappeared"
     ],
     "answer": "The ghost appeared, whispered something and disappeared.",
     "extra": [
      "disappears"
     ],
     "why": "Цепочка действий — каждый глагол в Past Simple: appeared, whispered, disappeared.",
     "extraWhy": {
      "disappears": "В цепочке все глаголы в Past Simple: *disappeared*."
     },
     "other": "Начни с The ghost appeared, затем остальные действия по порядку.",
     "retry": {
      "ru": "Мальчик открыл дверь, огляделся и закричал.",
      "words": [
       "the",
       "boy",
       "opened",
       "the",
       "door,",
       "looked",
       "around",
       "and",
       "screamed"
      ],
      "answer": "The boy opened the door, looked around and screamed.",
      "extra": [
       "screams"
      ],
      "why": "Цепочка действий — каждый глагол в Past Simple: opened, looked around, screamed.",
      "extraWhy": {
       "screams": "В цепочке все глаголы в Past Simple: *screamed*."
      },
      "other": "Начни с The boy opened the door, затем остальные действия по порядку."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол из скобок в нужную форму.",
   "hint": "Законченное действие, привычка в прошлом, цепочка действий — Past Simple. Неправильные глаголы — 2-я форма.",
   "items": [
    {
     "q": "Every evening my grandma ___ (tell) us ghost stories by the fire.",
     "answers": [
      "told"
     ],
     "why": "Привычка в прошлом (every evening) — Past Simple: tell — *told*.",
     "wrong": [
      {
       "a": [
        "telled"
       ],
       "why": "tell — неправильный глагол: *told*."
      },
      {
       "a": [
        "tells"
       ],
       "why": "Это воспоминание о прошлом — нужен Past Simple: *told*."
      }
     ],
     "other": "Нужен Past Simple неправильного глагола tell.",
     "retry": {
      "q": "As children, we often ___ (swim) in the lake near our house.",
      "answers": [
       "swam"
      ],
      "why": "Привычка в прошлом (often, as children) — Past Simple: swim — *swam*.",
      "wrong": [
       {
        "a": [
         "swimmed",
         "swimed"
        ],
        "why": "swim — неправильный глагол: *swam*."
       },
       {
        "a": [
         "swum"
        ],
        "why": "*swum* — 3-я форма, она нужна после have. В Past Simple — *swam*."
       },
       {
        "a": [
         "swim"
        ],
        "why": "Речь о детстве — нужен Past Simple: *swam*."
       }
      ],
      "other": "Нужен Past Simple неправильного глагола swim."
     }
    },
    {
     "q": "The thief ___ (climb) through the window, took the painting and escaped.",
     "answers": [
      "climbed"
     ],
     "why": "Цепочка: climbed, took, escaped — все глаголы в Past Simple.",
     "wrong": [
      {
       "a": [
        "climbs"
       ],
       "why": "Другие действия цепочки — took, escaped — в Past Simple. Значит, и *climbed*."
      }
     ],
     "other": "Посмотри на другие глаголы цепочки: в каком они времени?",
     "retry": {
      "q": "Mia ___ (switch) off her phone, lay down and closed her eyes.",
      "answers": [
       "switched"
      ],
      "why": "Цепочка: switched off, lay down, closed — все глаголы в Past Simple.",
      "wrong": [
       {
        "a": [
         "switches"
        ],
        "why": "Другие действия цепочки — lay, closed — в Past Simple. Значит, и *switched*."
       },
       {
        "a": [
         "switchd"
        ],
        "why": "switch кончается на -ch — добавляем -ed: *switched*."
       }
      ],
      "other": "Посмотри на другие глаголы цепочки: в каком они времени?"
     }
    },
    {
     "q": "Van Gogh ___ (live) in France for the last years of his life.",
     "answers": [
      "lived"
     ],
     "why": "Законченное действие в прошлом — Van Gogh давно умер: *lived*.",
     "wrong": [
      {
       "a": [
        "has lived"
       ],
       "why": "Present Perfect связывает прошлое с сегодняшним днём, а это давно закончилось: *lived*."
      },
      {
       "a": [
        "lives"
       ],
       "why": "Это прошлое: *lived*."
      }
     ],
     "other": "Действие давно закончилось — какое время?",
     "retry": {
      "q": "In 1503 Leonardo da Vinci ___ (start) painting the Mona Lisa.",
      "answers": [
       "started"
      ],
      "why": "Законченное действие в прошлом, названо время: *started*.",
      "wrong": [
       {
        "a": [
         "has started"
        ],
        "why": "Present Perfect с годом в прошлом не употребляется: *started*."
       },
       {
        "a": [
         "starts"
        ],
        "why": "*In 1503* — это прошлое: *started*."
       }
      ],
      "other": "Действие давно закончилось — какое время?"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Шум ночью",
   "hint": "Past Simple — 2-я форма глагола: правильные с -ed, неправильные — из таблицы.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple.",
     "text": "Late at night Jack heard a strange noise downstairs. He got out of bed, took his torch and went to the kitchen. He opened the door slowly and looked inside. His cat was on the table, eating his sandwich!",
     "ok": [
      4,
      10,
      14,
      18,
      23,
      28,
      32
     ],
     "notes": {
      "36": "*eating* — форма на -ing, это не Past Simple.",
      "16": "*torch* — это не глагол, а фонарик."
     },
     "why": "Цепочка действий Джека: *heard, got out, took, went, opened, looked* — по порядку, как всё было. И *was* — Past Simple от be.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple.",
      "text": "Yesterday Emma came home from school and found the front door open. She walked in quietly and called her mum. Nobody answered. Then she saw a note on the table: 'Surprise! We're in the garden!'",
      "ok": [
       2,
       7,
       13,
       17,
       21,
       24
      ],
      "notes": {
       "31": "*We're* = we are — настоящее время: в записке мама пишет, где они сейчас.",
       "11": "*open* здесь — «открытая», это не глагол."
      },
      "why": "Цепочка действий: *came, found, walked, called, answered, saw* — по порядку. А в записке — настоящее время: *We're* in the garden."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Когда бабушка была маленькой",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Воспоминания о детстве — привычки в прошлом — и цепочка действий: всё это Past Simple.",
   "items": [
    {
     "names": [
      "Lucy",
      "Grandma"
     ],
     "scene": "Люси расспрашивает бабушку о её детстве.",
     "lines": [
      {
       "who": 0,
       "t": "Grandma, what did you do in the evenings when you were a child?"
      },
      {
       "who": 1,
       "t": "We didn't have a TV, so we often ___ books by candlelight.",
       "opts": [
        {
         "t": "read",
         "ok": true,
         "why": "Привычка в прошлом — Past Simple. read — read — read: пишется так же, но читается [red]."
        },
        {
         "t": "reads",
         "why": "Бабушка вспоминает детство — нужен Past Simple: *read*."
        },
        {
         "t": "have read",
         "why": "Present Perfect здесь не нужен: детство давно закончилось. Past Simple: *read*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Were you scared of the dark?"
      },
      {
       "who": 1,
       "t": "Oh yes! Every night I ___ under my bed for monsters.",
       "opts": [
        {
         "t": "looked",
         "ok": true,
         "why": "Привычка в прошлом (every night) — Past Simple: *looked*."
        },
        {
         "t": "look",
         "why": "Бабушка говорит о детстве — нужен Past Simple: *looked*."
        },
        {
         "t": "am looking",
         "why": "Present Continuous — то, что идёт сейчас. Здесь привычка в прошлом: *looked*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you ever find one?"
      },
      {
       "who": 1,
       "t": "Once! I heard a noise, ___ on the light and saw… my little brother!",
       "opts": [
        {
         "t": "turned",
         "ok": true,
         "why": "Цепочка: heard, *turned*, saw — все глаголы в Past Simple."
        },
        {
         "t": "turn",
         "why": "Цепочка: heard, saw — Past Simple. Значит, и *turned*."
        },
        {
         "t": "have turned",
         "why": "В цепочке все глаголы в Past Simple: *turned*."
        }
       ]
      }
     ],
     "why": "Привычки в прошлом (often, every night) и цепочка действий (heard, turned, saw) — Past Simple.",
     "retry": {
      "names": [
       "Ben",
       "Grandad"
      ],
      "scene": "Бен расспрашивает дедушку о его летних каникулах в детстве.",
      "lines": [
       {
        "who": 0,
        "t": "Grandad, what did you do in the summer when you were my age?"
       },
       {
        "who": 1,
        "t": "Every summer we ___ to my uncle's farm.",
        "opts": [
         {
          "t": "went",
          "ok": true,
          "why": "Привычка в прошлом (every summer) — Past Simple: go — *went*."
         },
         {
          "t": "go",
          "why": "Дедушка говорит о детстве — нужен Past Simple: *went*."
         },
         {
          "t": "have gone",
          "why": "Present Perfect здесь не нужен: детство давно закончилось. Past Simple: *went*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What did you do there?"
       },
       {
        "who": 1,
        "t": "I often ___ the horses in the morning.",
        "opts": [
         {
          "t": "fed",
          "ok": true,
          "why": "Привычка в прошлом (often) — Past Simple: feed — *fed*."
         },
         {
          "t": "feeded",
          "why": "feed — неправильный глагол: *fed*."
         },
         {
          "t": "feed",
          "why": "Дедушка говорит о детстве — нужен Past Simple: *fed*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Did anything exciting happen?"
       },
       {
        "who": 1,
        "t": "Once a fox got into the barn. I ___ a stick, ran in and chased it away!",
        "opts": [
         {
          "t": "grabbed",
          "ok": true,
          "why": "Цепочка: *grabbed*, ran, chased — все глаголы в Past Simple. grab — удваиваем b."
         },
         {
          "t": "grab",
          "why": "Цепочка: ran, chased — Past Simple. Значит, и *grabbed*."
         },
         {
          "t": "grabed",
          "why": "grab: ударная гласная + одна согласная — удваиваем: *grabbed*."
         }
        ]
       }
      ],
      "why": "Привычки в прошлом (every summer, often) и цепочка действий (grabbed, ran, chased) — Past Simple."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи по-другому",
   "hint": "Цепочка действий одного человека — через запятую и and. Привычка в прошлом — Past Simple, often / always перед глаголом.",
   "items": [
    {
     "src": "Tom came home. He had dinner. He went to bed.",
     "task": "Соедини в одно предложение: через запятую и and, he не повторяй.",
     "answers": [
      "Tom came home, had dinner and went to bed."
     ],
     "why": "Цепочка действий одного человека: Tom came home, had dinner and went to bed.",
     "wrong": [
      {
       "a": [
        "Tom came home, he had dinner and he went to bed.",
        "Tom came home, he had dinner and went to bed."
       ],
       "why": "В цепочке он — один и тот же человек: *he* не повторяем."
      },
      {
       "a": [
        "Tom went to bed, had dinner and came home."
       ],
       "why": "Порядок глаголов = порядок событий: сначала came home, потом had dinner, потом went to bed."
      }
     ],
     "other": "Начни с Tom came home, … — дальше остальные действия по порядку.",
     "retry": {
      "src": "Kate opened the box. She looked inside. She screamed.",
      "task": "Соедини в одно предложение: через запятую и and, she не повторяй.",
      "answers": [
       "Kate opened the box, looked inside and screamed."
      ],
      "why": "Цепочка действий одного человека: Kate opened the box, looked inside and screamed.",
      "wrong": [
       {
        "a": [
         "Kate opened the box, she looked inside and she screamed.",
         "Kate opened the box, she looked inside and screamed."
        ],
        "why": "В цепочке она — один и тот же человек: *she* не повторяем."
       },
       {
        "a": [
         "Kate screamed, looked inside and opened the box."
        ],
        "why": "Порядок глаголов = порядок событий: сначала opened, потом looked, потом screamed."
       }
      ],
      "other": "Начни с Kate opened the box, … — дальше остальные действия по порядку."
     }
    },
    {
     "src": "My sister always sleeps with the light on.",
     "task": "Расскажи, как было в детстве. Начни с When she was little.",
     "answers": [
      "When she was little, my sister always slept with the light on.",
      "When she was little, she always slept with the light on."
     ],
     "why": "Привычка в прошлом — Past Simple: sleep — *slept*. always стоит перед глаголом.",
     "wrong": [
      {
       "a": [
        "When she was little, my sister always sleeps with the light on."
       ],
       "why": "Это уже про прошлое — нужен Past Simple: *slept*."
      },
      {
       "a": [
        "When she was little, my sister always sleeped with the light on."
       ],
       "why": "sleep — неправильный глагол: *slept*."
      },
      {
       "a": [
        "When she was little, my sister slept always with the light on."
       ],
       "why": "*always* ставим перед глаголом: always slept."
      }
     ],
     "other": "Начни так: When she was little, my sister always …",
     "retry": {
      "src": "My brother often plays computer games at night.",
      "task": "Расскажи, как было, когда он учился в школе. Начни с When he was at school.",
      "answers": [
       "When he was at school, my brother often played computer games at night.",
       "When he was at school, he often played computer games at night."
      ],
      "why": "Привычка в прошлом — Past Simple: *played*. often стоит перед глаголом.",
      "wrong": [
       {
        "a": [
         "When he was at school, my brother often plays computer games at night."
        ],
        "why": "Это уже про прошлое — нужен Past Simple: *played*."
       },
       {
        "a": [
         "When he was at school, my brother played often computer games at night."
        ],
        "why": "*often* ставим перед глаголом: often played."
       }
      ],
      "other": "Начни так: When he was at school, my brother often …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Ищи глагол не в том времени: в рассказе о прошлом — Past Simple.",
   "items": [
    {
     "s": "When I was a child, I often hear strange noises in our old house.",
     "bad": 7,
     "fix": [
      "heard"
     ],
     "why": "Привычка в прошлом (when I was a child, often) — Past Simple: hear — *heard*.",
     "wrong": [
      {
       "a": [
        "heared"
       ],
       "why": "hear — неправильный глагол: *heard*."
      }
     ],
     "pick": {
      "2": "*was* — верно: «когда я был ребёнком». Ошибка дальше.",
      "6": "*often* на месте — перед глаголом. Ошибка в самом глаголе."
     },
     "retry": {
      "s": "As a child, Grandma always walk to school through the forest.",
      "bad": 5,
      "fix": [
       "walked"
      ],
      "why": "Привычка в прошлом (as a child, always) — Past Simple: *walked*.",
      "wrong": [
       {
        "a": [
         "walks"
        ],
        "why": "Бабушка вспоминает детство — нужен Past Simple: *walked*."
       }
      ],
      "pick": {
       "4": "*always* на месте — перед глаголом. Ошибка в самом глаголе."
      }
     }
    },
    {
     "s": "The man stopped, looked at me and run away.",
     "bad": 7,
     "fix": [
      "ran"
     ],
     "why": "Цепочка: stopped, looked, *ran* — все глаголы в Past Simple.",
     "wrong": [
      {
       "a": [
        "runned"
       ],
       "why": "run — неправильный глагол: *ran*."
      },
      {
       "a": [
        "runs"
       ],
       "why": "В цепочке все глаголы в Past Simple: *ran*."
      }
     ],
     "retry": {
      "s": "Leo turned around, saw the shadow and scream.",
      "bad": 7,
      "fix": [
       "screamed"
      ],
      "why": "Цепочка: turned, saw, *screamed* — все глаголы в Past Simple.",
      "wrong": [
       {
        "a": [
         "screams"
        ],
        "why": "В цепочке все глаголы в Past Simple: *screamed*."
       }
      ]
     }
    },
    {
     "s": "Van Gogh paints 'Sunflowers' in 1888.",
     "bad": 2,
     "fix": [
      "painted"
     ],
     "why": "Законченное действие в прошлом (in 1888) — Past Simple: *painted*.",
     "wrong": [
      {
       "a": [
        "paint"
       ],
       "why": "*in 1888* — прошлое: *painted*."
      }
     ],
     "retry": {
      "s": "Leonardo da Vinci creates the Mona Lisa in the early 1500s.",
      "bad": 3,
      "fix": [
       "created"
      ],
      "why": "Законченное действие в прошлом (in the early 1500s) — Past Simple: *created*.",
      "wrong": [
       {
        "a": [
         "create"
        ],
        "why": "Это было 500 лет назад: *created*."
       },
       {
        "a": [
         "createed"
        ],
        "why": "create кончается на -e — добавляем только -d: *created*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Привычка — повторялось (often, always, every…). Цепочка — несколько действий одно за другим.",
   "items": [
    {
     "q": "Какое предложение — НЕ привычка в прошлом?",
     "cards": [
      {
       "t": "I broke my arm in 2019.",
       "ok": true,
       "why": "Это одно законченное событие (in 2019), а не то, что повторялось."
      },
      {
       "t": "We often played hide-and-seek.",
       "why": "*often* — повторялось: привычка."
      },
      {
       "t": "Every winter we went skiing.",
       "why": "*every winter* — повторялось: привычка."
      },
      {
       "t": "I always walked to school.",
       "why": "*always* — повторялось: привычка."
      },
      {
       "t": "Grandad told us a story every night.",
       "why": "*every night* — повторялось: привычка."
      }
     ],
     "retry": {
      "q": "Какое предложение — НЕ привычка в прошлом?",
      "cards": [
       {
        "t": "We moved to Kazan in 2015.",
        "ok": true,
        "why": "Это одно законченное событие (in 2015), а не то, что повторялось."
       },
       {
        "t": "Mum often baked cakes on Sundays.",
        "why": "*often* — повторялось: привычка."
       },
       {
        "t": "Every summer we stayed by the sea.",
        "why": "*every summer* — повторялось: привычка."
       },
       {
        "t": "I always had bad dreams after horror films.",
        "why": "*always* — повторялось: привычка."
       },
       {
        "t": "Dad walked the dog every morning.",
        "why": "*every morning* — повторялось: привычка."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — НЕ цепочка действий?",
     "cards": [
      {
       "t": "They lived in Paris for ten years.",
       "ok": true,
       "why": "Здесь одно длительное состояние, а не действия одно за другим."
      },
      {
       "t": "She got up, got dressed and left.",
       "why": "Три действия по порядку — цепочка."
      },
      {
       "t": "He paid, took his ticket and went in.",
       "why": "Три действия по порядку — цепочка."
      },
      {
       "t": "We packed, said goodbye and drove off.",
       "why": "Три действия по порядку — цепочка."
      },
      {
       "t": "I knocked, waited and opened the door.",
       "why": "Три действия по порядку — цепочка."
      }
     ],
     "retry": {
      "q": "Какое предложение — НЕ цепочка действий?",
      "cards": [
       {
        "t": "My grandad was a pilot.",
        "ok": true,
        "why": "Здесь одно состояние (кем он был), а не действия одно за другим."
       },
       {
        "t": "He jumped up, grabbed his bag and ran out.",
        "why": "Три действия по порядку — цепочка."
       },
       {
        "t": "She read the letter, smiled and put it away.",
        "why": "Три действия по порядку — цепочка."
       },
       {
        "t": "We climbed the hill, sat down and had lunch.",
        "why": "Три действия по порядку — цепочка."
       },
       {
        "t": "The dog barked, jumped and ran to the door.",
        "why": "Три действия по порядку — цепочка."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь, все ли глаголы стоят в Past Simple.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "As a child, I always went to bed at nine.",
       "ok": true,
       "why": "Всё верно: привычка в прошлом — Past Simple, go — went.",
       "brief": "Привычка в прошлом — Past Simple."
      },
      {
       "s": "The ghost appeared, whispered my name and disappears.",
       "ok": false,
       "why": "В цепочке все глаголы в Past Simple: *disappeared*.",
       "brief": "Цепочка — все глаголы в Past Simple."
      },
      {
       "s": "Leonardo da Vinci painted the Mona Lisa.",
       "ok": true,
       "why": "Всё верно: давно законченное действие — Past Simple.",
       "brief": "Законченное действие — Past Simple."
      },
      {
       "s": "When I was little, I often have nightmares.",
       "ok": false,
       "why": "Привычка в прошлом — Past Simple: *had*.",
       "brief": "Привычка в прошлом — had."
      },
      {
       "s": "She heard a noise, opened the door and looked outside.",
       "ok": true,
       "why": "Всё верно: цепочка действий, все глаголы в Past Simple.",
       "brief": "Цепочка — все глаголы в Past Simple."
      }
     ],
     "why": "Законченное действие, привычка в прошлом и цепочка действий — Past Simple. В цепочке — каждый глагол.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Every summer we stayed at my aunt's house by the sea.",
        "ok": true,
        "why": "Всё верно: привычка в прошлом — Past Simple.",
        "brief": "Привычка в прошлом — Past Simple."
       },
       {
        "s": "He jumped out of bed, put on his clothes and runs out.",
        "ok": false,
        "why": "В цепочке все глаголы в Past Simple: *ran*.",
        "brief": "Цепочка — все глаголы в Past Simple."
       },
       {
        "s": "Shakespeare wrote more than 30 plays.",
        "ok": true,
        "why": "Всё верно: давно законченное действие — Past Simple, write — wrote.",
        "brief": "Законченное действие — Past Simple."
       },
       {
        "s": "When my mum was young, she often go to the cinema.",
        "ok": false,
        "why": "Привычка в прошлом — Past Simple: *went*.",
        "brief": "Привычка в прошлом — went."
       },
       {
        "s": "I picked up the phone, listened and screamed.",
        "ok": true,
        "why": "Всё верно: цепочка действий, все глаголы в Past Simple.",
        "brief": "Цепочка — все глаголы в Past Simple."
       }
      ],
      "why": "Законченное действие, привычка в прошлом и цепочка действий — Past Simple. В цепочке — каждый глагол."
     }
    }
   ]
  }
 ]
};
