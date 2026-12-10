/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-past-simple-vs-continuous",
 "grade": 7,
 "group": "10+",
 "module": "Module 4 · In the news",
 "topic": "Past Simple vs Past Continuous",
 "title": "Past Simple или Past Continuous: walked или was walking?",
 "memo": {
  "rule": "Past Simple — действие *случилось* (целиком, одно за другим). Past Continuous — действие *шло*, было в процессе.",
  "table": {
   "head": [
    "",
    "Пример",
    "Что важно"
   ],
   "rows": [
    [
     "Одно\nпрервало\nдругое",
     "I {b:was having} a bath *when* the phone {p:rang}.\nЯ принимал ванну, когда зазвонил телефон.",
     "{b:шло долго} — Past Continuous\n{p:прервало} — Past Simple"
    ],
    [
     "Одно\nза другим",
     "He {p:opened} the door, {p:looked} around and {p:went} in.\nОн открыл дверь, огляделся и вошёл.",
     "{p:по очереди} — Past Simple"
    ],
    [
     "В одно\nвремя",
     "*While* Mum {b:was cooking}, Dad {b:was reading}.\nПока мама готовила, папа читал.",
     "{b:шли одновременно} — Past Continuous"
    ],
    [
     "Указано\nвремя",
     "At 7 pm I {b:was having} dinner.\nВ 7 вечера я как раз ужинал.\nI {p:had} dinner at 7 pm.\nЯ поужинал в 7.",
     "{b:в процессе} — Past Continuous\n{p:случилось} — Past Simple"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I was walking home when I was seeing an accident.",
    "good": "I was walking home when I saw an accident.",
    "why": "То, что прервало, — короткое событие: Past Simple."
   },
   {
    "bad": "While we were walking, it was starting to rain.",
    "good": "While we were walking, it started to rain.",
    "why": "Дождь *начался* — это событие: Past Simple."
   },
   {
    "bad": "He opened the door, was looking around and went in.",
    "good": "He opened the door, looked around and went in.",
    "why": "Действия по очереди — все в Past Simple."
   }
  ],
  "remember": "Обычно: *while* + {b:was / were + -ing} (шло долго), *when* + {p:Past Simple} (короткое событие).",
  "examples": [
   {
    "en": "Joyce was walking her dog when it started to rain.",
    "ru": "Джойс выгуливала собаку, когда пошёл дождь."
   },
   {
    "en": "While the reporter was talking, the cameraman was filming.",
    "ru": "Пока репортёр говорил, оператор снимал."
   },
   {
    "en": "The firefighters arrived, put out the fire and left.",
    "ru": "Пожарные приехали, потушили пожар и уехали."
   },
   {
    "en": "What were you doing at 9 o'clock last night?",
    "ru": "Что ты делал вчера в 9 вечера?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Что шло, а что прервало?",
   "hint": "Долгое действие, которое *прервали*, — was / were + -ing. Короткое событие, которое *прервало*, — Past Simple.",
   "items": [
    {
     "q": "I ___ home when I saw a fire in the street.",
     "opts": [
      {
       "t": "was walking",
       "ok": true,
       "why": "Я шёл домой (долго), и тут случилось событие (saw). Долгое действие — *was walking*."
      },
      {
       "t": "walked",
       "why": "Шёл домой — долгое действие, его прервало событие (saw). Нужно *was walking*."
      },
      {
       "t": "am walking",
       "why": "*am walking* — настоящее время, а история о прошлом. Нужно *was walking*."
      }
     ],
     "retry": {
      "q": "Sarah ___ her bike when she fell off.",
      "opts": [
       {
        "t": "was riding",
        "ok": true,
        "why": "Сара ехала на велосипеде (долго), и тут упала. Долгое действие — *was riding*."
       },
       {
        "t": "rode",
        "why": "Ехала — долгое действие, его прервало событие (fell off). Нужно *was riding*."
       },
       {
        "t": "is riding",
        "why": "*is riding* — настоящее время, а история о прошлом. Нужно *was riding*."
       }
      ]
     }
    },
    {
     "q": "We were having dinner when the lights suddenly ___ out.",
     "opts": [
      {
       "t": "went",
       "ok": true,
       "why": "Свет погас — короткое событие, которое прервало ужин: Past Simple *went*."
      },
      {
       "t": "were going",
       "why": "Свет не «гас долго» — он погас разом и прервал ужин. Нужно Past Simple: *went*."
      },
      {
       "t": "go",
       "why": "*go* — настоящее время, а история о прошлом: *went*."
      }
     ],
     "retry": {
      "q": "The children were playing in the garden when it ___ to rain.",
      "opts": [
       {
        "t": "started",
        "ok": true,
        "why": "Дождь начался — короткое событие, которое прервало игру: Past Simple *started*."
       },
       {
        "t": "was starting",
        "why": "Дождь не «начинался долго» — он начался и прервал игру. Нужно Past Simple: *started*."
       },
       {
        "t": "starts",
        "why": "*starts* — настоящее время, а история о прошлом: *started*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "По очереди или одновременно?",
   "hint": "По очереди (сначала одно, потом другое) — Past Simple. Одновременно — Past Continuous, часто с while.",
   "items": [
    {
     "cols": [
      "По очереди",
      "Одновременно"
     ],
     "why": "По очереди — Past Simple; одновременно — was / were + -ing.",
     "cards": [
      {
       "t": "Ben got up, had a shower and left for school.",
       "c": 0,
       "why": "Действия идут по очереди — Past Simple: встал → принял душ → ушёл."
      },
      {
       "t": "Ben was having a shower while his sister was making breakfast.",
       "c": 1,
       "why": "Действия шли одновременно — Past Continuous: душ и завтрак в одно время."
      },
      {
       "t": "The reporter arrived, took some photos and went back to the office.",
       "c": 0,
       "why": "Действия идут по очереди — Past Simple: приехал → сфотографировал → вернулся."
      },
      {
       "t": "While the reporter was talking, the cameraman was filming.",
       "c": 1,
       "why": "Действия шли одновременно — Past Continuous: говорил и снимал в одно время."
      },
      {
       "t": "She opened the letter and read it.",
       "c": 0,
       "why": "Действия идут по очереди — Past Simple: открыла → прочитала."
      },
      {
       "t": "The boys were swimming while the girls were playing volleyball.",
       "c": 1,
       "why": "Действия шли одновременно — Past Continuous: плавали и играли в одно время."
      }
     ],
     "retry": {
      "cols": [
       "По очереди",
       "Одновременно"
      ],
      "why": "По очереди — Past Simple; одновременно — was / were + -ing.",
      "cards": [
       {
        "t": "Amy came home, made a sandwich and sat down.",
        "c": 0,
        "why": "Действия идут по очереди — Past Simple: пришла → сделала бутерброд → села."
       },
       {
        "t": "Amy was eating while her dad was washing up.",
        "c": 1,
        "why": "Действия шли одновременно — Past Continuous: Эми ела, а папа в это время мыл посуду."
       },
       {
        "t": "The police stopped the car and checked the driver's papers.",
        "c": 0,
        "why": "Действия идут по очереди — Past Simple: остановили → проверили."
       },
       {
        "t": "While the police were talking to the driver, people were watching.",
        "c": 1,
        "why": "Действия шли одновременно — Past Continuous: говорили и смотрели в одно время."
       },
       {
        "t": "He switched off the TV and went to bed.",
        "c": 0,
        "why": "Действия идут по очереди — Past Simple: выключил → лёг спать."
       },
       {
        "t": "Mum was reading while Grandma was knitting.",
        "c": 1,
        "why": "Действия шли одновременно — Past Continuous: читала и вязала в одно время."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Past Simple или Past Continuous?",
   "hint": "Шло, было в процессе — was / were + -ing. Случилось, указан год или день — Past Simple.",
   "items": [
    {
     "q": "While Kate ___ (read) the news online, her phone rang.",
     "answers": [
      "was reading"
     ],
     "why": "*While* — действие шло долго, и его прервал звонок: *was reading*.",
     "wrong": [
      {
       "a": [
        "read"
       ],
       "why": "Чтение шло, когда зазвонил телефон, — нужно *was reading*."
      },
      {
       "a": [
        "were reading"
       ],
       "why": "*Kate* — одна, поэтому *was reading*."
      }
     ],
     "retry": {
      "q": "While Dad ___ (drive) to work, he heard the news on the radio.",
      "answers": [
       "was driving"
      ],
      "why": "*While* — действие шло долго, и в это время он услышал новости: *was driving*.",
      "wrong": [
       {
        "a": [
         "drove"
        ],
        "why": "Папа был в пути, когда услышал новости, — нужно *was driving*."
       },
       {
        "a": [
         "were driving"
        ],
        "why": "*Dad* — один, поэтому *was driving*."
       }
      ]
     }
    },
    {
     "q": "— What were you doing at nine o'clock last night? — I ___ (do) my homework.",
     "answers": [
      "was doing"
     ],
     "why": "Спрашивают, что ты *делал* в 9 часов, — в процессе. Отвечаем так же: *was doing*.",
     "wrong": [
      {
       "a": [
        "did"
       ],
       "why": "*did* — «сделал». А в 9 часов уроки были в процессе: *was doing*."
      },
      {
       "a": [
        "were doing"
       ],
       "why": "*I* — один, поэтому *was doing*."
      }
     ],
     "retry": {
      "q": "— What were your parents doing at seven this morning? — They ___ (have) breakfast.",
      "answers": [
       "were having"
      ],
      "why": "Спрашивают, что они *делали* в 7 утра, — в процессе. Отвечаем так же: *were having*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — «позавтракали». А в 7 утра завтрак был в процессе: *were having*."
       },
       {
        "a": [
         "was having"
        ],
        "why": "*They* — много, поэтому *were having*."
       }
      ]
     }
    },
    {
     "q": "Our town's new library ___ (open) in 2015.",
     "answers": [
      "opened",
      "was opened"
     ],
     "why": "Указан год, событие случилось целиком — Past Simple: *opened*.",
     "wrong": [
      {
       "a": [
        "was opening"
       ],
       "why": "Библиотеку открыли — это событие, а не процесс. С годом — Past Simple: *opened*."
      },
      {
       "a": [
        "open",
        "opens"
       ],
       "why": "Это прошлое (2015) — нужно *opened*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ (move) to Moscow in 1985.",
      "answers": [
       "moved"
      ],
      "why": "Указан год, событие случилось целиком — Past Simple: *moved*.",
      "wrong": [
       {
        "a": [
         "were moving"
        ],
        "why": "Переезд — это событие, а не процесс. С годом — Past Simple: *moved*."
       },
       {
        "a": [
         "move",
         "moves"
        ],
        "why": "Это прошлое (1985) — нужно *moved*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Did you hear about…?",
   "hint": "Шло долго — was / were + -ing. Случилось, одно за другим — Past Simple.",
   "items": [
    {
     "names": [
      "Emma",
      "Jack"
     ],
     "scene": "Джек рассказывает Эмме, что видел утром по дороге в школу.",
     "lines": [
      {
       "who": 0,
       "t": "Did you hear about the accident on Park Street?"
      },
      {
       "who": 1,
       "t": "Yes, I saw it! I ___ to school when a car hit a lamp post.",
       "opts": [
        {
         "t": "was walking",
         "ok": true,
         "why": "Я шёл в школу (долго), и тут случилось событие: *was walking*."
        },
        {
         "t": "walked",
         "why": "Шёл в школу — долгое действие, его прервала авария. Нужно *was walking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! Was anyone hurt?"
      },
      {
       "who": 1,
       "t": "No. The driver ___ out of the car and called the police.",
       "opts": [
        {
         "t": "got",
         "ok": true,
         "why": "Вылез, потом позвонил — действия по очереди: Past Simple *got*."
        },
        {
         "t": "was getting",
         "why": "Вылез и позвонил — одно за другим, это не процесс. Нужно *got*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what were the other people doing?"
      },
      {
       "who": 1,
       "t": "Some people ___ photos while others were helping the driver.",
       "opts": [
        {
         "t": "were taking",
         "ok": true,
         "why": "*while* — одновременно, люди (много): *were taking*."
        },
        {
         "t": "was taking",
         "why": "*people* — много, поэтому *were taking*."
        },
        {
         "t": "are taking",
         "why": "*are taking* — настоящее время, а история о прошлом: *were taking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "You're kidding! What a morning!"
      }
     ],
     "why": "was walking (шёл — прервали), got (по очереди), were taking (одновременно).",
     "retry": {
      "names": [
       "Mike",
       "Sally"
      ],
      "scene": "Салли рассказывает Майку, как в торговом центре погас свет.",
      "lines": [
       {
        "who": 0,
        "t": "Did you hear about the power cut at the shopping centre?"
       },
       {
        "who": 1,
        "t": "Yes, I was there! We ___ for a new phone when all the lights went off.",
        "opts": [
         {
          "t": "were looking",
          "ok": true,
          "why": "Мы выбирали телефон (долго), и тут погас свет: *were looking*."
         },
         {
          "t": "looked",
          "why": "Выбирали телефон — долгое действие, его прервало событие. Нужно *were looking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Scary! What happened next?"
       },
       {
        "who": 1,
        "t": "A guard ___ a torch and showed us the way out.",
        "opts": [
         {
          "t": "took",
          "ok": true,
          "why": "Взял фонарь, потом показал выход — по очереди: Past Simple *took*."
         },
         {
          "t": "was taking",
          "why": "Взял и показал — одно за другим, это не процесс. Нужно *took*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where was your mum?"
       },
       {
        "who": 1,
        "t": "She ___ to Dad on the phone while I was holding her bags.",
        "opts": [
         {
          "t": "was talking",
          "ok": true,
          "why": "*while* — одновременно, мама одна: *was talking*."
         },
         {
          "t": "were talking",
          "why": "*She* — одна, поэтому *was talking*."
         },
         {
          "t": "is talking",
          "why": "*is talking* — настоящее время, а история о прошлом: *was talking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "You're kidding! What a day!"
       }
      ],
      "why": "were looking (шло — прервали), took (по очереди), was talking (одновременно)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "То, что прервало, — Past Simple. После was / were — глагол с -ing.",
   "items": [
    {
     "s": "The children were playing football when it start to rain.",
     "bad": 7,
     "fix": [
      "started",
      "began"
     ],
     "why": "Дождь начался и прервал игру — Past Simple: *started*.",
     "wrong": [
      {
       "a": [
        "starts"
       ],
       "why": "Это история о прошлом: *started*."
      }
     ],
     "pick": {
      "2": "*were playing* — верно: игра шла долго. Ошибка дальше."
     },
     "retry": {
      "s": "We were having a picnic when a big black cloud appear.",
      "bad": 10,
      "fix": [
       "appeared"
      ],
      "why": "Туча появилась и прервала пикник — Past Simple: *appeared*.",
      "wrong": [
       {
        "a": [
         "appears"
        ],
        "why": "Это история о прошлом: *appeared*."
       }
      ],
      "pick": {
       "1": "*were having* — верно: пикник шёл долго. Ошибка дальше."
      }
     }
    },
    {
     "s": "At ten o'clock last night I was sleep.",
     "bad": 7,
     "fix": [
      "sleeping"
     ],
     "why": "В 10 часов сон был в процессе — *was sleeping*.",
     "wrong": [
      {
       "a": [
        "slept"
       ],
       "why": "После was нужна форма с -ing: *sleeping*."
      }
     ],
     "pick": {
      "6": "*was* — верно. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "At six o'clock this morning my dad was run in the park.",
      "bad": 8,
      "fix": [
       "running"
      ],
      "why": "В 6 утра пробежка была в процессе — *was running* (n удваивается).",
      "wrong": [
       {
        "a": [
         "runing"
        ],
        "why": "run → *running*: n удваивается."
       },
       {
        "a": [
         "ran"
        ],
        "why": "После was нужна форма с -ing: *running*."
       }
      ],
      "pick": {
       "7": "*was* — верно. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли понят смысл?",
   "hint": "Past Continuous — действие уже *шло*. Past Simple — *случилось*, одно после другого.",
   "items": [
    {
     "q": "Верно ли переведено предложение?",
     "rows": [
      {
       "s": "When Mum came home, I was cooking dinner. → Я уже готовил ужин, когда пришла мама.",
       "ok": true,
       "why": "Верно: was cooking — ужин уже готовился, когда пришла мама.",
       "brief": "was cooking — уже шло."
      },
      {
       "s": "When Mum came home, I cooked dinner. → Я уже готовил ужин, когда пришла мама.",
       "ok": false,
       "why": "Past Simple — по очереди: мама пришла, *потом* я приготовил ужин.",
       "brief": "cooked — после её прихода."
      },
      {
       "s": "While Ann was reading, Tom was sleeping. → Анна читала, а Том в это время спал.",
       "ok": true,
       "why": "Верно: два Past Continuous с while — одновременно.",
       "brief": "одновременно."
      },
      {
       "s": "He opened the window and looked out. → Сначала открыл окно, потом выглянул.",
       "ok": true,
       "why": "Верно: Past Simple — действия по очереди.",
       "brief": "по очереди."
      },
      {
       "s": "At five o'clock we were playing tennis. → Мы начали играть ровно в пять.",
       "ok": false,
       "why": "were playing — в пять часов игра *уже шла*. Когда она началась, не сказано.",
       "brief": "в пять игра уже шла."
      }
     ],
     "why": "Past Continuous — действие уже шло; Past Simple — случилось, одно после другого.",
     "retry": {
      "q": "Верно ли переведено предложение?",
      "rows": [
       {
        "s": "When the bell rang, the teacher was talking. → Учитель ещё говорил, когда прозвенел звонок.",
        "ok": true,
        "why": "Верно: was talking — учитель уже говорил, когда прозвенел звонок.",
        "brief": "was talking — уже шло."
       },
       {
        "s": "When the bell rang, the teacher left. → Учитель ещё говорил, когда прозвенел звонок.",
        "ok": false,
        "why": "Past Simple — по очереди: прозвенел звонок, *потом* учитель ушёл.",
        "brief": "left — после звонка."
       },
       {
        "s": "While Dad was washing the car, I was cleaning the windows. → Папа мыл машину, а я в это время мыл окна.",
        "ok": true,
        "why": "Верно: два Past Continuous с while — одновременно.",
        "brief": "одновременно."
       },
       {
        "s": "At eight o'clock I was having breakfast. → Я позавтракал ровно в восемь.",
        "ok": false,
        "why": "was having — в восемь завтрак *шёл*. Когда он начался и закончился, не сказано.",
        "brief": "в восемь завтрак шёл."
       },
       {
        "s": "She picked up the phone and answered. → Она взяла трубку и ответила.",
        "ok": true,
        "why": "Верно: Past Simple — действия по очереди.",
        "brief": "по очереди."
       }
      ],
      "why": "Past Continuous — действие уже шло; Past Simple — случилось, одно после другого."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Найди перевод",
   "hint": "Смотри на время: was + -ing — «как раз шло», Past Simple — «случилось, сделал».",
   "items": [
    {
     "pairs": [
      {
       "l": "I was writing a letter when Dad called.",
       "r": "Я писал письмо, когда позвонил папа.",
       "why": "was writing — письмо писалось, звонок его прервал."
      },
      {
       "l": "I wrote a letter when Dad called.",
       "r": "Когда позвонил папа, я написал письмо.",
       "why": "Past Simple — по очереди: сначала звонок, потом письмо."
      },
      {
       "l": "While I was writing, Dad was cooking.",
       "r": "Пока я писал, папа готовил.",
       "why": "Два Past Continuous — одновременно."
      },
      {
       "l": "At six I was writing a letter.",
       "r": "В шесть я как раз писал письмо.",
       "why": "Указан момент, действие было в процессе."
      },
      {
       "l": "I wrote the letter at six.",
       "r": "Я написал письмо в шесть.",
       "why": "Past Simple — случилось целиком."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We were making a cake when Grandma arrived.",
        "r": "Мы пекли торт, когда приехала бабушка.",
        "why": "were making — торт пёкся, приезд бабушки прервал."
       },
       {
        "l": "We made a cake when Grandma arrived.",
        "r": "Когда приехала бабушка, мы испекли торт.",
        "why": "Past Simple — по очереди: сначала приезд, потом торт."
       },
       {
        "l": "While we were making a cake, Grandma was singing.",
        "r": "Пока мы пекли торт, бабушка пела.",
        "why": "Два Past Continuous — одновременно."
       },
       {
        "l": "At three we were making a cake.",
        "r": "В три мы как раз пекли торт.",
        "why": "Указан момент, действие было в процессе."
       },
       {
        "l": "We made the cake at three.",
        "r": "Мы испекли торт в три.",
        "why": "Past Simple — случилось целиком."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Сам выбери время: что шло, а что случилось.",
   "hint": "Долгое действие — was / were + -ing, короткое событие — Past Simple. С while обычно оба действия долгие.",
   "items": [
    {
     "src": "I / have a bath — when — the phone / ring",
     "answers": [
      "I was having a bath when the phone rang.",
      "When the phone rang, I was having a bath."
     ],
     "why": "Ванна — долгое действие (*was having*), звонок прервал его (*rang*).",
     "wrong": [
      {
       "a": [
        "I had a bath when the phone rang."
       ],
       "why": "Ванна была в процессе, её прервал звонок: *was having*."
      },
      {
       "a": [
        "I was having a bath when the phone was ringing."
       ],
       "why": "Звонок — короткое событие, которое прервало: *rang*."
      },
      {
       "a": [
        "I was having a bath when the phone ringed."
       ],
       "why": "ring — неправильный глагол: *rang*."
      }
     ],
     "other": "Начни так: I was … when the phone …",
     "retry": {
      "src": "we / walk in the park — when — it / start to rain",
      "answers": [
       "We were walking in the park when it started to rain.",
       "When it started to rain, we were walking in the park."
      ],
      "why": "Прогулка — долгое действие (*were walking*), дождь прервал её (*started*).",
      "wrong": [
       {
        "a": [
         "We walked in the park when it started to rain."
        ],
        "why": "Прогулка была в процессе, её прервал дождь: *were walking*."
       },
       {
        "a": [
         "We were walking in the park when it was starting to rain."
        ],
        "why": "Дождь начался — короткое событие: *started*."
       }
      ],
      "other": "Начни так: We were … when it …"
     }
    },
    {
     "src": "Mum / cook — while — Dad / read the newspaper",
     "answers": [
      "Mum was cooking while Dad was reading the newspaper.",
      "While Dad was reading the newspaper, Mum was cooking.",
      "While Mum was cooking, Dad was reading the newspaper.",
      "Dad was reading the newspaper while Mum was cooking."
     ],
     "why": "*while* — оба действия шли одновременно: was cooking, was reading.",
     "wrong": [
      {
       "a": [
        "Mum cooked while Dad read the newspaper."
       ],
       "why": "Здесь нужно показать, что действия *шли* одновременно: was cooking, was reading."
      },
      {
       "a": [
        "Mum was cooking while Dad were reading the newspaper."
       ],
       "why": "*Dad* — один, поэтому *was reading*."
      }
     ],
     "other": "Начни так: Mum was … while Dad was …",
     "retry": {
      "src": "the boys / play football — while — the girls / swim",
      "answers": [
       "The boys were playing football while the girls were swimming.",
       "While the girls were swimming, the boys were playing football.",
       "While the boys were playing football, the girls were swimming.",
       "The girls were swimming while the boys were playing football."
      ],
      "why": "*while* — оба действия шли одновременно: were playing, were swimming.",
      "wrong": [
       {
        "a": [
         "The boys played football while the girls swam."
        ],
        "why": "Здесь нужно показать, что действия *шли* одновременно: were playing, were swimming."
       },
       {
        "a": [
         "The boys were playing football while the girls were swiming."
        ],
        "why": "swim → *swimming*: m удваивается."
       }
      ],
      "other": "Начни так: The boys were … while the girls were …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что прервало?",
   "hint": "Прерывает короткое событие в Past Simple — обычно после when.",
   "items": [
    {
     "task": "Нажми на глаголы, которые прервали долгое действие.",
     "text": "Yesterday a man was jogging in the park when he found a bag full of money. He was counting it when a police officer walked past. The officer took the bag to the police station.",
     "ok": [
      10,
      24
     ],
     "notes": {
      "4": "*was jogging* — это долгое действие, его прервали.",
      "18": "*was counting* — долгое действие, его прервали.",
      "28": "*took* — Past Simple, но ничего не прерывает: это просто следующее событие.",
      "3": "*was jogging* — это то, что прервали, а не то, что прервало.",
      "17": "*was counting* — это то, что прервали, а не то, что прервало."
     },
     "why": "found прервал was jogging, walked прервал was counting. took — просто следующее событие.",
     "retry": {
      "task": "Нажми на глаголы, которые прервали долгое действие.",
      "text": "Last Saturday Amy was shopping in town when she saw a famous singer. She was taking a photo when her phone battery ran out. She went home without a photo!",
      "ok": [
       9,
       22
      ],
      "notes": {
       "4": "*was shopping* — это долгое действие, его прервали.",
       "15": "*was taking* — долгое действие, его прервали.",
       "25": "*went* — Past Simple, но ничего не прерывает: это просто следующее событие.",
       "3": "*was shopping* — это то, что прервали, а не то, что прервало.",
       "14": "*was taking* — это то, что прервали, а не то, что прервало."
      },
      "why": "saw прервал was shopping, ran (out) прервал was taking. went — просто следующее событие."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Одновременно — Past Continuous (часто с while). По очереди — Past Simple.",
   "items": [
    {
     "q": "В трёх предложениях действия идут одновременно. Какое лишнее?",
     "cards": [
      {
       "t": "While I was cooking, Dad was cleaning.",
       "why": "Два Past Continuous с while — одновременно. Подходит."
      },
      {
       "t": "The kids were laughing while the clown was dancing.",
       "why": "Два Past Continuous с while — одновременно. Подходит."
      },
      {
       "t": "He came home and had dinner.",
       "ok": true,
       "why": "Past Simple — действия по очереди: пришёл, *потом* поужинал. Остальные — одновременно."
      },
      {
       "t": "She was singing while she was washing up.",
       "why": "Два Past Continuous с while — одновременно. Подходит."
      }
     ],
     "why": "Одновременно — was / were + -ing; came and had — по очереди.",
     "retry": {
      "q": "В трёх предложениях действия идут одновременно. Какое лишнее?",
      "cards": [
       {
        "t": "While Tom was sleeping, his cat was playing.",
        "why": "Два Past Continuous с while — одновременно. Подходит."
       },
       {
        "t": "She bought a ticket and got on the train.",
        "ok": true,
        "why": "Past Simple — действия по очереди: купила, *потом* села. Остальные — одновременно."
       },
       {
        "t": "The fans were singing while the players were running.",
        "why": "Два Past Continuous с while — одновременно. Подходит."
       },
       {
        "t": "I was listening to music while I was walking.",
        "why": "Два Past Continuous с while — одновременно. Подходит."
       }
      ],
      "why": "Одновременно — was / were + -ing; bought and got on — по очереди."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Долгое действие — was / were + -ing, то, что прервало, — Past Simple.",
   "items": [
    {
     "ru": "Мы ехали домой, когда увидели пожар.",
     "words": [
      "we",
      "were",
      "driving",
      "home",
      "when",
      "we",
      "saw",
      "a",
      "fire"
     ],
     "extra": [
      "seeing"
     ],
     "answer": "We were driving home when we saw a fire.",
     "alt": [
      "When we saw a fire, we were driving home."
     ],
     "why": "Ехали — долгое (*were driving*), увидели — короткое событие (*saw*).",
     "extraWhy": {
      "seeing": "Увидели — короткое событие, оно прервало поездку: Past Simple *saw*."
     },
     "retry": {
      "ru": "Пока я делал уроки, моя сестра смотрела телевизор.",
      "words": [
       "while",
       "I",
       "was",
       "doing",
       "my",
       "homework",
       "my",
       "sister",
       "was",
       "watching",
       "TV"
      ],
      "extra": [
       "watched"
      ],
      "answer": "While I was doing my homework, my sister was watching TV.",
      "alt": [
       "My sister was watching TV while I was doing my homework."
      ],
      "why": "*while* — оба действия шли одновременно: was doing, was watching.",
      "extraWhy": {
       "watched": "Действия шли одновременно — нужно *was watching*."
      }
     }
    }
   ]
  }
 ]
};
