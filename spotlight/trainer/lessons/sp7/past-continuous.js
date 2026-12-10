/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-past-continuous",
 "grade": 7,
 "group": "10+",
 "module": "Module 4 · In the news",
 "topic": "Past Continuous",
 "title": "Past Continuous: I was reading when…, while…",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Continuous (*was / were* + глагол на *…ing*) — действие было *в процессе* в какой-то момент прошлого: «как раз делал, был занят этим».",
  "table": {
   "title": "Когда нужно",
   "head": [
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "в процессе в *момент* прошлого\n(at 8 o'clock, all morning)",
     "At 8 o'clock I {b:was} watch{o:ing} TV.\nВ 8 часов я смотрел телевизор."
    ],
    [
     "длилось — и тут *прервали*: {p:when}",
     "I {b:was} read{o:ing} {p:when} the phone *rang*.\nЯ читал, когда зазвонил телефон."
    ],
    [
     "два действия *одновременно*: {p:while}",
     "Mum {b:was} cook{o:ing} {p:while} Dad {b:was} wash{o:ing} the car.\nМама готовила, пока папа мыл машину."
    ]
   ]
  },
  "tables": [
   {
    "title": "was или were",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "I, he, she, it",
      "{b:was} runn{o:ing}"
     ],
     [
      "you, we, they",
      "{b:were} runn{o:ing}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I was watch TV.",
    "good": "I was watching TV.",
    "why": "Нужно и was, и -ing."
   },
   {
    "bad": "We was playing.",
    "good": "We were playing.",
    "why": "we, you, they — *were*."
   },
   {
    "bad": "I was reading when the phone was ringing.",
    "good": "I was reading when the phone rang.",
    "why": "Короткое действие, которое прервало, — в Past Simple."
   }
  ],
  "remember": "*Длинное* действие (фон) — {b:was / were} + {o:-ing}. *Короткое*, которое его прервало, — Past Simple (rang, came, saw). Два длинных одновременно — через {p:while}.",
  "note": "{p:as} = {p:while} — «пока, в то время как»: As I was walking home, I met Tom.",
  "examples": [
   {
    "en": "What were you doing at 9 o'clock last night?",
    "ru": "Что ты делал вчера в 9 вечера?"
   },
   {
    "en": "We were playing football when it started to rain.",
    "ru": "Мы играли в футбол, когда пошёл дождь."
   },
   {
    "en": "While I was doing my homework, my sister was sleeping.",
    "ru": "Пока я делал уроки, сестра спала."
   },
   {
    "en": "Kate was walking home when she saw the accident.",
    "ru": "Кейт шла домой, когда увидела аварию."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*.",
   "items": [
    {
     "q": "What were you doing at 9 o'clock? — I ___ the news on TV.",
     "opts": [
      {
       "t": "was watching",
       "ok": true,
       "why": "В 9 часов действие было в процессе: *I was watching*."
      },
      {
       "t": "were watching",
       "why": "С *I* — *was*: I was watching."
      },
      {
       "t": "was watch",
       "why": "После was нужен глагол с *-ing*: was watch*ing*."
      }
     ],
     "retry": {
      "q": "What was Dad doing at 7 o'clock this morning? — He ___ breakfast.",
      "opts": [
       {
        "t": "was making",
        "ok": true,
        "why": "В 7 часов действие было в процессе: *he was making*."
       },
       {
        "t": "were making",
        "why": "С *he* — *was*: he was making."
       },
       {
        "t": "was make",
        "why": "После was нужен глагол с *-ing*: was mak*ing*."
       }
      ]
     }
    },
    {
     "q": "We ___ football when it started to rain.",
     "opts": [
      {
       "t": "were playing",
       "ok": true,
       "why": "Игра длилась, и её прервал дождь: *we were playing*."
      },
      {
       "t": "played",
       "why": "*played* — просто «сыграли». А здесь игра была в процессе, когда пошёл дождь: *were playing*."
      },
      {
       "t": "was playing",
       "why": "С *we* — *were*: we were playing."
      }
     ],
     "retry": {
      "q": "Kate ___ home when she saw the accident.",
      "opts": [
       {
        "t": "was walking",
        "ok": true,
        "why": "Кейт была в пути, когда увидела аварию: *was walking*."
       },
       {
        "t": "walked",
        "why": "*walked* — просто «прошла». А здесь Кейт была в пути, когда увидела аварию: *was walking*."
       },
       {
        "t": "were walking",
        "why": "С *Kate* (she) — *was*: Kate was walking."
       }
      ]
     }
    },
    {
     "q": "I was doing my homework ___ my brother was playing computer games.",
     "opts": [
      {
       "t": "while",
       "ok": true,
       "why": "Два длинных действия одновременно — *while*: «пока»."
      },
      {
       "t": "during",
       "why": "*during* ставят перед словом-названием (during the lesson), а не перед целой частью с my brother was… Нужно *while*."
      },
      {
       "t": "at",
       "why": "*at* — перед временем (at 5 o'clock). Чтобы связать два действия, нужно *while*."
      }
     ],
     "retry": {
      "q": "Mum was cooking dinner ___ Dad was washing the car.",
      "opts": [
       {
        "t": "while",
        "ok": true,
        "why": "Два длинных действия одновременно — *while*: «пока»."
       },
       {
        "t": "during",
        "why": "*during* ставят перед словом-названием (during the film), а не перед целой частью с Dad was… Нужно *while*."
       },
       {
        "t": "at",
        "why": "*at* — перед временем (at 6 o'clock). Чтобы связать два действия, нужно *while*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "when или while?",
   "hint": "Вторая часть — короткое действие (Past Simple: rang, started) → *when*. Вторая часть тоже длинная (was / were + -ing) → *while*.",
   "items": [
    {
     "cols": [
      "*when*",
      "*while*"
     ],
     "why": "Короткое действие прервало длинное → when. Два длинных одновременно → while.",
     "cards": [
      {
       "t": "I was reading … the phone rang.",
       "c": 0,
       "why": "*rang* — короткое, прервало чтение → when."
      },
      {
       "t": "We were walking … it started to snow.",
       "c": 0,
       "why": "*started* — короткое, прервало прогулку → when."
      },
      {
       "t": "Dad was driving … he saw the accident.",
       "c": 0,
       "why": "*saw* — короткое, произошло во время поездки → when."
      },
      {
       "t": "Mum was cooking … Dad was washing up.",
       "c": 1,
       "why": "*was washing up* — тоже длинное, одновременно → while."
      },
      {
       "t": "I was doing my homework … my sister was sleeping.",
       "c": 1,
       "why": "*was sleeping* — тоже длинное, одновременно → while."
      },
      {
       "t": "The children were dancing … their parents were talking.",
       "c": 1,
       "why": "*were talking* — тоже длинное, одновременно → while."
      }
     ],
     "retry": {
      "cols": [
       "*when*",
       "*while*"
      ],
      "why": "Короткое действие прервало длинное → when. Два длинных одновременно → while.",
      "cards": [
       {
        "t": "We were having lunch … the fire alarm rang.",
        "c": 0,
        "why": "*rang* — короткое, прервало обед → when."
       },
       {
        "t": "Ann was sleeping … the storm started.",
        "c": 0,
        "why": "*started* — короткое, прервало сон → when."
       },
       {
        "t": "Tom was running … he fell over.",
        "c": 0,
        "why": "*fell over* — короткое, прервало бег → when."
       },
       {
        "t": "I was reading … my brother was watching TV.",
        "c": 1,
        "why": "*was watching* — тоже длинное, одновременно → while."
       },
       {
        "t": "Dad was working … Mum was shopping.",
        "c": 1,
        "why": "*was shopping* — тоже длинное, одновременно → while."
       },
       {
        "t": "The boys were swimming … the girls were playing volleyball.",
        "c": 1,
        "why": "*were playing* — тоже длинное, одновременно → while."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "hint": "Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*. Сокращения (wasn't) здесь не нужны.",
   "items": [
    {
     "q": "What were you doing at 9 o'clock last night? — We ___ a film. (watch)",
     "answers": [
      "were watching"
     ],
     "why": "Вопрос о моменте в прошлом — действие в процессе: *we were watching*.",
     "wrong": [
      {
       "a": [
        "was watching"
       ],
       "why": "С *we* — *were*: we were watching."
      },
      {
       "a": [
        "watched"
       ],
       "why": "Спрашивают, что было *в процессе* в 9 часов: *were watching*."
      },
      {
       "a": [
        "were watch"
       ],
       "why": "После were нужен глагол с *-ing*: were watch*ing*."
      }
     ],
     "other": "were / was + watch + ing.",
     "retry": {
      "q": "What was Tom doing at 6 o'clock? — He ___ tennis. (play)",
      "answers": [
       "was playing"
      ],
      "why": "Вопрос о моменте в прошлом — действие в процессе: *he was playing*.",
      "wrong": [
       {
        "a": [
         "were playing"
        ],
        "why": "С *he* — *was*: he was playing."
       },
       {
        "a": [
         "played"
        ],
        "why": "Спрашивают, что было *в процессе* в 6 часов: *was playing*."
       },
       {
        "a": [
         "was play"
        ],
        "why": "После was нужен глагол с *-ing*: was play*ing*."
       }
      ],
      "other": "was / were + play + ing."
     }
    },
    {
     "q": "I ___ when the earthquake started. (sleep)",
     "answers": [
      "was sleeping"
     ],
     "why": "Сон длился, и его прервало землетрясение: *was sleeping*.",
     "wrong": [
      {
       "a": [
        "slept"
       ],
       "why": "*slept* — просто «спал» как факт. А здесь сон был прерван: *was sleeping*."
      },
      {
       "a": [
        "were sleeping"
       ],
       "why": "С *I* — *was*: I was sleeping."
      }
     ],
     "other": "I was + sleep + ing.",
     "retry": {
      "q": "They ___ lunch when the fire alarm rang. (have)",
      "answers": [
       "were having"
      ],
      "why": "Обед длился, и его прервал звонок: *were having*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "*had* — просто «пообедали». А здесь обед был прерван: *were having*."
       },
       {
        "a": [
         "was having"
        ],
        "why": "С *they* — *were*: they were having."
       },
       {
        "a": [
         "were haveing"
        ],
        "why": "У have перед -ing буква e уходит: hav*ing*."
       }
      ],
      "other": "They were + have (без e) + ing."
     }
    },
    {
     "q": "While Sam was cleaning his room, his sister ___ to music. (listen)",
     "answers": [
      "was listening"
     ],
     "why": "Два длинных действия одновременно (while): *was listening*.",
     "wrong": [
      {
       "a": [
        "listened"
       ],
       "why": "После while оба действия длились одновременно: *was listening*."
      },
      {
       "a": [
        "were listening"
       ],
       "why": "С *his sister* (she) — *was*: was listening."
      }
     ],
     "other": "his sister was + listen + ing.",
     "retry": {
      "q": "While we were waiting for the bus, it ___ heavily. (rain)",
      "answers": [
       "was raining"
      ],
      "why": "Два длинных действия одновременно (while): *it was raining*.",
      "wrong": [
       {
        "a": [
         "rained"
        ],
        "why": "Дождь шёл всё время, пока мы ждали: *was raining*."
       },
       {
        "a": [
         "were raining"
        ],
        "why": "С *it* — *was*: it was raining."
       }
      ],
      "other": "it was + rain + ing."
     }
    },
    {
     "q": "We were walking home when we ___ a strange light in the sky. (see)",
     "answers": [
      "saw"
     ],
     "why": "Короткое действие, которое случилось во время прогулки, — Past Simple: *saw*.",
     "wrong": [
      {
       "a": [
        "were seeing",
        "was seeing"
       ],
       "why": "Увидели — короткое действие, оно «прервало» прогулку: Past Simple *saw*."
      },
      {
       "a": [
        "seed",
        "seen"
       ],
       "why": "see — неправильный глагол: see — *saw*."
      }
     ],
     "other": "Короткое действие — Past Simple от see.",
     "retry": {
      "q": "Ann was reading the newspaper when the phone ___. (ring)",
      "answers": [
       "rang"
      ],
      "why": "Короткое действие, которое прервало чтение, — Past Simple: *rang*.",
      "wrong": [
       {
        "a": [
         "was ringing"
        ],
        "why": "Звонок — короткое действие, которое прервало чтение: Past Simple *rang*."
       },
       {
        "a": [
         "ringed",
         "rung"
        ],
        "why": "ring — неправильный глагол: ring — *rang*."
       }
      ],
      "other": "Короткое действие — Past Simple от ring."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Свидетель",
   "hint": "Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*.",
   "items": [
    {
     "names": [
      "Officer",
      "Mrs Brown"
     ],
     "scene": "Полицейский расспрашивает миссис Браун об аварии на улице.",
     "lines": [
      {
       "who": 0,
       "t": "Mrs Brown, what were you doing at 5 o'clock yesterday?"
      },
      {
       "who": 1,
       "t": "I ___ my dog.",
       "opts": [
        {
         "t": "was walking",
         "ok": true,
         "why": "В 5 часов действие было в процессе: *I was walking*."
        },
        {
         "t": "were walking",
         "why": "С *I* — *was*: I was walking."
        },
        {
         "t": "walk",
         "why": "*walk* — настоящее время. Речь о вчера, о действии в процессе: *was walking*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I was walking past the bank ___ I heard a loud noise.",
       "opts": [
        {
         "t": "when",
         "ok": true,
         "why": "Короткое действие (*heard*) прервало длинное — *when*."
        },
        {
         "t": "while",
         "why": "*while* связывает два длинных действия. А *heard* — короткое: *when*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What did you see?"
      },
      {
       "who": 1,
       "t": "A blue car ___ into a lorry!",
       "opts": [
        {
         "t": "crashed",
         "ok": true,
         "why": "Удар — короткое действие: Past Simple *crashed*."
        },
        {
         "t": "was crashing",
         "why": "Удар — короткое действие, оно не длилось: *crashed*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Were there any other people in the street?"
      },
      {
       "who": 1,
       "t": "Yes, two men ___ at the bus stop.",
       "opts": [
        {
         "t": "were waiting",
         "ok": true,
         "why": "Они в тот момент ждали — в процессе: *were waiting*."
        },
        {
         "t": "was waiting",
         "why": "Мужчин двое (they) — *were*: were waiting."
        },
        {
         "t": "are waiting",
         "why": "*are* — настоящее время. Речь о вчера: *were waiting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Thank you, Mrs Brown. That's very helpful."
      }
     ],
     "why": "was walking (в процессе), when (прервал короткий звук), crashed (короткое), were waiting (они, в процессе).",
     "retry": {
      "names": [
       "Reporter",
       "Jack"
      ],
      "scene": "Репортёр местных новостей расспрашивает Джека о вчерашней буре.",
      "lines": [
       {
        "who": 0,
        "t": "Jack, where were you when the storm started?"
       },
       {
        "who": 1,
        "t": "At home. I ___ my homework.",
        "opts": [
         {
          "t": "was doing",
          "ok": true,
          "why": "В тот момент действие было в процессе: *I was doing*."
         },
         {
          "t": "were doing",
          "why": "С *I* — *was*: I was doing."
         },
         {
          "t": "am doing",
          "why": "*am* — настоящее время. Речь о вчера: *was doing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "My parents ___ TV in the living room.",
        "opts": [
         {
          "t": "were watching",
          "ok": true,
          "why": "Родители (they) в тот момент смотрели телевизор: *were watching*."
         },
         {
          "t": "was watching",
          "why": "Родителей двое (they) — *were*: were watching."
         },
         {
          "t": "watching",
          "why": "Без *were* нельзя: were watching."
         }
        ]
       },
       {
        "who": 0,
        "t": "What happened then?"
       },
       {
        "who": 1,
        "t": "They were watching the news ___ all the lights went out.",
        "opts": [
         {
          "t": "when",
          "ok": true,
          "why": "Короткое действие (*went out*) прервало длинное — *when*."
         },
         {
          "t": "while",
          "why": "*while* связывает два длинных действия. А *went out* — короткое: *when*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Then a big tree ___ onto our car!",
        "opts": [
         {
          "t": "fell",
          "ok": true,
          "why": "Падение — короткое действие: Past Simple *fell*."
         },
         {
          "t": "was falling",
          "why": "Дерево упало сразу — это короткое действие: *fell*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! Was anybody hurt?"
       },
       {
        "who": 1,
        "t": "No, luckily we were all inside."
       }
      ],
      "why": "was doing и were watching (в процессе), when (прервало короткое действие), fell (короткое)."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Новость дня",
   "hint": "Длинное действие — это глагол с -ing после was / were. Короткие действия (heard, fell, went out) — Past Simple.",
   "items": [
    {
     "task": "Это заметка из местной газеты. Нажми на глаголы с -ing — действия, которые *длились*.",
     "text": "Yesterday at 6 pm, Mr Green was walking his dog in the park. Suddenly he heard a strange noise. Some children were playing near the lake, and their parents were talking. A little boy fell into the water! Mr Green jumped in and saved him.",
     "ok": [
      7,
      22,
      30
     ],
     "notes": {
      "15": "*heard* — короткое действие (Past Simple).",
      "34": "*fell* — короткое действие (Past Simple).",
      "40": "*jumped* — короткое действие (Past Simple).",
      "43": "*saved* — короткое действие (Past Simple).",
      "6": "*was* — часть формы, нажимай на сам глагол с -ing."
     },
     "why": "Длились: was walking, were playing, were talking. Короткие: heard, fell, jumped, saved.",
     "retry": {
      "task": "Это рассказ о вчерашней буре. Нажми на глаголы с -ing — действия, которые *длились*.",
      "text": "Last night there was a terrible storm in our town. I was reading in bed, and my sister was listening to music. Suddenly the lights went out. Mum was cooking dinner, so she lit some candles.",
      "ok": [
       12,
       19,
       29
      ],
      "notes": {
       "25": "*went out* — короткое действие (Past Simple).",
       "33": "*lit* — короткое действие (Past Simple).",
       "11": "*was* — часть формы, нажимай на сам глагол с -ing."
      },
      "why": "Длились: was reading, was listening, was cooking. Короткие: went out, lit."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини два предложения",
   "say": "Напиши одно предложение со словом из скобок. Можно начать и с when / while — тоже засчитаем.",
   "hint": "Что длилось — was / were + -ing. Что случилось и прервало — Past Simple, после when. Два длинных — оба в Past Continuous, через while.",
   "items": [
    {
     "src": "I was having a shower. The phone rang. (when)",
     "task": "Соедини через *when*.",
     "answers": [
      "I was having a shower when the phone rang.",
      "When the phone rang, I was having a shower.",
      "When I was having a shower, the phone rang."
     ],
     "why": "Душ длился, звонок прервал его: *I was having a shower when the phone rang*.",
     "wrong": [
      {
       "a": [
        "I was having a shower when the phone was ringing."
       ],
       "why": "Звонок — короткое действие: *rang*, а не was ringing."
      },
      {
       "a": [
        "I was having a shower while the phone rang."
       ],
       "why": "*while* — для двух длинных действий. Короткое прерывание — *when*."
      }
     ],
     "other": "Длинное действие + when + короткое.",
     "retry": {
      "src": "We were having dinner. The lights went out. (when)",
      "task": "Соедини через *when*.",
      "answers": [
       "We were having dinner when the lights went out.",
       "When the lights went out, we were having dinner.",
       "When we were having dinner, the lights went out."
      ],
      "why": "Ужин длился, свет погас и прервал его: *We were having dinner when the lights went out*.",
      "wrong": [
       {
        "a": [
         "We were having dinner when the lights were going out."
        ],
        "why": "Свет погас сразу — короткое действие: *went out*."
       },
       {
        "a": [
         "We were having dinner while the lights went out."
        ],
        "why": "*while* — для двух длинных действий. Короткое прерывание — *when*."
       }
      ],
      "other": "Длинное действие + when + короткое."
     }
    },
    {
     "src": "Dad was reading the newspaper. Mum was making breakfast. (while)",
     "task": "Соедини через *while*.",
     "answers": [
      "Dad was reading the newspaper while Mum was making breakfast.",
      "While Mum was making breakfast, Dad was reading the newspaper.",
      "Mum was making breakfast while Dad was reading the newspaper.",
      "While Dad was reading the newspaper, Mum was making breakfast."
     ],
     "why": "Два длинных действия одновременно — *while*, оба в Past Continuous.",
     "wrong": [
      {
       "a": [
        "Dad was reading the newspaper while Mum made breakfast."
       ],
       "why": "Оба действия длились: *was making*, а не made."
      },
      {
       "a": [
        "Dad was reading the newspaper when Mum was making breakfast."
       ],
       "why": "В задании нужно *while* — «пока», для двух длинных действий."
      }
     ],
     "other": "Первое действие + while + второе, оба с was + -ing.",
     "retry": {
      "src": "I was doing my homework. My brother was playing the guitar. (while)",
      "task": "Соедини через *while*.",
      "answers": [
       "I was doing my homework while my brother was playing the guitar.",
       "While my brother was playing the guitar, I was doing my homework.",
       "My brother was playing the guitar while I was doing my homework.",
       "While I was doing my homework, my brother was playing the guitar."
      ],
      "why": "Два длинных действия одновременно — *while*, оба в Past Continuous.",
      "wrong": [
       {
        "a": [
         "I was doing my homework while my brother played the guitar."
        ],
        "why": "Оба действия длились: *was playing*, а не played."
       },
       {
        "a": [
         "I was doing my homework when my brother was playing the guitar."
        ],
        "why": "В задании нужно *while* — «пока», для двух длинных действий."
       }
      ],
      "other": "Первое действие + while + второе, оба с was + -ing."
     }
    },
    {
     "src": "Kate walked home. She saw an accident. (when)",
     "task": "Покажи, что Кейт была в пути, когда увидела аварию. Соедини через *when*.",
     "answers": [
      "Kate was walking home when she saw an accident.",
      "When Kate was walking home, she saw an accident."
     ],
     "why": "Длилось (шла) — *was walking*, короткое (увидела) — *saw*.",
     "wrong": [
      {
       "a": [
        "Kate walked home when she saw an accident."
       ],
       "why": "Ходьба длилась и была «прервана»: *was walking*."
      },
      {
       "a": [
        "Kate was walking home when she was seeing an accident."
       ],
       "why": "Увидела — короткое действие: *saw*."
      },
      {
       "a": [
        "Kate was walk home when she saw an accident."
       ],
       "why": "После was нужен глагол с *-ing*: was walk*ing*."
      }
     ],
     "other": "Kate was walking home + when + короткое действие.",
     "retry": {
      "src": "The children played in the garden. It started to rain. (when)",
      "task": "Покажи, что дети играли, когда пошёл дождь. Соедини через *when*.",
      "answers": [
       "The children were playing in the garden when it started to rain.",
       "When it started to rain, the children were playing in the garden.",
       "When the children were playing in the garden, it started to rain."
      ],
      "why": "Длилось (играли) — *were playing*, короткое (пошёл дождь) — *started*.",
      "wrong": [
       {
        "a": [
         "The children played in the garden when it started to rain."
        ],
        "why": "Игра длилась и была прервана: *were playing*."
       },
       {
        "a": [
         "The children were playing in the garden when it was starting to rain."
        ],
        "why": "Дождь начался — короткое действие: *started*."
       },
       {
        "a": [
         "The children was playing in the garden when it started to rain."
        ],
        "why": "children — это they: *were playing*."
       }
      ],
      "other": "The children were playing in the garden + when + короткое действие."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "At 8 o'clock I was having breakfast.",
       "ok": true,
       "why": "Верно: в 8 часов действие было в процессе.",
       "brief": "was + having."
      },
      {
       "s": "We was playing football when it started to rain.",
       "ok": false,
       "why": "С we — *were*: We were playing.",
       "brief": "нужно were."
      },
      {
       "s": "While I was reading, my sister was watching TV.",
       "ok": true,
       "why": "Верно: два длинных действия, while.",
       "brief": "while + два длинных."
      },
      {
       "s": "I was sleeping when the phone was ringing.",
       "ok": false,
       "why": "Звонок — короткое действие: *when the phone rang*.",
       "brief": "нужно rang."
      },
      {
       "s": "They were walk in the park.",
       "ok": false,
       "why": "После were нужен глагол с -ing: *were walking*.",
       "brief": "нужно walking."
      },
      {
       "s": "She was cooking when the lights went out.",
       "ok": true,
       "why": "Верно: длинное прервано коротким.",
       "brief": "was cooking + went out."
      }
     ],
     "why": "Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "At 6 o'clock Dad was driving home.",
        "ok": true,
        "why": "Верно: в 6 часов действие было в процессе.",
        "brief": "was + driving."
       },
       {
        "s": "The children were play in the garden.",
        "ok": false,
        "why": "После were нужен глагол с -ing: *were playing*.",
        "brief": "нужно playing."
       },
       {
        "s": "Mum was reading while Dad was cooking.",
        "ok": true,
        "why": "Верно: два длинных действия, while.",
        "brief": "while + два длинных."
       },
       {
        "s": "I were doing my homework at 5 o'clock.",
        "ok": false,
        "why": "С I — *was*: I was doing.",
        "brief": "нужно was."
       },
       {
        "s": "We were watching TV when the storm started.",
        "ok": true,
        "why": "Верно: длинное прервано коротким.",
        "brief": "were watching + started."
       },
       {
        "s": "He was walking home when he was seeing the fire.",
        "ok": false,
        "why": "Увидел — короткое действие: *when he saw the fire*.",
        "brief": "нужно saw."
       }
      ],
      "why": "Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*.",
   "items": [
    {
     "ru": "Я спал, когда зазвонил будильник.",
     "words": [
      "I",
      "was",
      "sleeping",
      "when",
      "the",
      "alarm",
      "clock",
      "rang"
     ],
     "extra": [
      "slept"
     ],
     "answer": "I was sleeping when the alarm clock rang.",
     "alt": [
      "When the alarm clock rang, I was sleeping."
     ],
     "why": "Длилось — *was sleeping*, прервало — *rang*.",
     "wrong": [
      {
       "a": "I was sleeping when rang the alarm clock",
       "why": "Сначала кто (the alarm clock), потом действие: *when the alarm clock rang*."
      }
     ],
     "extraWhy": {
      "slept": "Сон длился и был прерван — нужно *was sleeping*, а не slept."
     },
     "other": "Длинное действие + when + короткое.",
     "retry": {
      "ru": "Мы обедали, когда пришёл почтальон.",
      "words": [
       "we",
       "were",
       "having",
       "lunch",
       "when",
       "the",
       "postman",
       "came"
      ],
      "extra": [
       "had"
      ],
      "answer": "We were having lunch when the postman came.",
      "alt": [
       "When the postman came, we were having lunch."
      ],
      "why": "Длилось — *were having*, прервало — *came*.",
      "wrong": [
       {
        "a": "we were having lunch when came the postman",
        "why": "Сначала кто (the postman), потом действие: *when the postman came*."
       }
      ],
      "extraWhy": {
       "had": "Обед длился и был прерван — нужно *were having*, а не had."
      },
      "other": "Длинное действие + when + короткое."
     }
    },
    {
     "ru": "Пока я делал уроки, мама готовила ужин.",
     "words": [
      "while",
      "I",
      "was",
      "doing",
      "my",
      "homework",
      "Mum",
      "was",
      "cooking",
      "dinner"
     ],
     "extra": [
      "cooked"
     ],
     "answer": "While I was doing my homework, Mum was cooking dinner.",
     "alt": [
      "Mum was cooking dinner while I was doing my homework."
     ],
     "why": "Два длинных действия одновременно: *while*, оба с was + -ing.",
     "wrong": [
      {
       "a": "while Mum was doing my homework I was cooking dinner",
       "why": "Перепутались люди: уроки делал *я*, ужин готовила *мама*."
      }
     ],
     "extraWhy": {
      "cooked": "Мама готовила всё это время — нужно *was cooking*, а не cooked."
     },
     "other": "While + первое длинное действие, + второе длинное.",
     "retry": {
      "ru": "Пока папа мыл машину, мы играли в саду.",
      "words": [
       "while",
       "Dad",
       "was",
       "washing",
       "the",
       "car",
       "we",
       "were",
       "playing",
       "in",
       "the",
       "garden"
      ],
      "extra": [
       "played"
      ],
      "answer": "While Dad was washing the car, we were playing in the garden.",
      "alt": [
       "We were playing in the garden while Dad was washing the car."
      ],
      "why": "Два длинных действия одновременно: *while*, оба в Past Continuous.",
      "wrong": [
       {
        "a": "while Dad were washing the car we was playing in the garden",
        "why": "Dad — *was*, we — *were*."
       }
      ],
      "extraWhy": {
       "played": "Мы играли всё это время — нужно *were playing*, а не played."
      },
      "other": "While + первое длинное действие, + второе длинное."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "В каждом предложении одна ошибка. Длинное действие — *was / were* + -ing. Короткое, которое прервало, — Past Simple. Два длинных одновременно — *while*.",
   "items": [
    {
     "s": "We was watching the news when the lights went out.",
     "bad": 1,
     "fix": [
      "were"
     ],
     "why": "С *we* — *were*: We were watching.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Речь о прошлом — нужно *were*."
      }
     ],
     "pick": {
      "2": "*watching* — верно, с -ing.",
      "8": "*went out* — верно: короткое действие."
     },
     "retry": {
      "s": "My friends was waiting for me at the bus stop.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "*friends* — их много (they): *were waiting*.",
      "wrong": [
       {
        "a": [
         "is",
         "are"
        ],
        "why": "Речь о прошлом — нужно *were*."
       }
      ],
      "pick": {
       "3": "*waiting* — верно, с -ing."
      }
     }
    },
    {
     "s": "Kate was walk home when it started to snow.",
     "bad": 2,
     "fix": [
      "walking"
     ],
     "why": "После was — глагол с *-ing*: was walking.",
     "wrong": [
      {
       "a": [
        "walked"
       ],
       "why": "После was нужен глагол с *-ing*: walking."
      }
     ],
     "pick": {
      "1": "*was* — верно: Kate — она.",
      "6": "*started* — верно: короткое действие."
     },
     "retry": {
      "s": "The boys were play football at 4 o'clock.",
      "bad": 3,
      "fix": [
       "playing"
      ],
      "why": "После were — глагол с *-ing*: were playing.",
      "wrong": [
       {
        "a": [
         "played"
        ],
        "why": "После were нужен глагол с *-ing*: playing."
       }
      ],
      "pick": {
       "2": "*were* — верно: the boys — они."
      }
     }
    },
    {
     "s": "I was reading a book while the phone rang.",
     "bad": 5,
     "fix": [
      "when"
     ],
     "why": "Звонок — короткое действие, оно прервало чтение: *when*.",
     "wrong": [
      {
       "a": [
        "as"
       ],
       "why": "*as* — как while, для двух длинных действий. Короткое прерывание — *when*."
      }
     ],
     "pick": {
      "8": "*rang* — верно: короткое действие в Past Simple.",
      "2": "*reading* — верно, с -ing."
     },
     "retry": {
      "s": "We were having a picnic while it started to rain.",
      "bad": 5,
      "fix": [
       "when"
      ],
      "why": "Дождь начался — короткое действие, оно прервало пикник: *when*.",
      "wrong": [
       {
        "a": [
         "as"
        ],
        "why": "*as* — как while, для двух длинных действий. Короткое прерывание — *when*."
       }
      ],
      "pick": {
       "7": "*started* — верно: короткое действие в Past Simple.",
       "2": "*having* — верно, с -ing."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "I, he, she, it — *was*; you, we, they — *were*. Короткое действие в конце → when, длинное → while.",
   "items": [
    {
     "q": "Три фразы верные. Какая — с ошибкой?",
     "cards": [
      {
       "t": "I was reading.",
       "why": "Верно: I — was. Подходит."
      },
      {
       "t": "They were sleeping.",
       "why": "Верно: they — were. Подходит."
      },
      {
       "t": "She were cooking.",
       "ok": true,
       "why": "Ошибка: she — *was*: She was cooking."
      },
      {
       "t": "We were waiting.",
       "why": "Верно: we — were. Подходит."
      }
     ],
     "why": "She was cooking — с she нужно was.",
     "retry": {
      "q": "Три фразы верные. Какая — с ошибкой?",
      "cards": [
       {
        "t": "He was running.",
        "why": "Верно: he — was. Подходит."
       },
       {
        "t": "You were talking.",
        "why": "Верно: you — were. Подходит."
       },
       {
        "t": "It was raining.",
        "why": "Верно: it — was. Подходит."
       },
       {
        "t": "I were writing.",
        "ok": true,
        "why": "Ошибка: I — *was*: I was writing."
       }
      ],
      "why": "I was writing — с I нужно was."
     }
    },
    {
     "q": "В трёх фразах на месте … нужно while. Где нужно when?",
     "cards": [
      {
       "t": "I was reading … Mum was cooking.",
       "why": "Два длинных действия — while. Подходит."
      },
      {
       "t": "We were talking … the teacher came in.",
       "ok": true,
       "why": "*came in* — короткое действие, оно прервало разговор: *when*."
      },
      {
       "t": "Dad was driving … we were singing.",
       "why": "Два длинных действия — while. Подходит."
      },
      {
       "t": "She was swimming … her friends were playing.",
       "why": "Два длинных действия — while. Подходит."
      }
     ],
     "why": "We were talking when the teacher came in — короткое действие прервало длинное.",
     "retry": {
      "q": "В трёх фразах на месте … нужно while. Где нужно when?",
      "cards": [
       {
        "t": "It was snowing … we were skiing.",
        "why": "Два длинных действия — while. Подходит."
       },
       {
        "t": "I was sleeping … the alarm rang.",
        "ok": true,
        "why": "*rang* — короткое действие, оно прервало сон: *when*."
       },
       {
        "t": "They were dancing … we were singing.",
        "why": "Два длинных действия — while. Подходит."
       },
       {
        "t": "Tom was cooking … his sister was laying the table.",
        "why": "Два длинных действия — while. Подходит."
       }
      ],
      "why": "I was sleeping when the alarm rang — короткое действие прервало длинное."
     }
    }
   ]
  }
 ]
};
