/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-past-simple-vs-continuous",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Past Simple vs Past Continuous",
 "title": "Past Simple или Past Continuous: случилось или шло?",
 "memo": {
  "rule": "{b:Past Simple} — действие *случилось*: целиком, коротко, одно за другим. {o:Past Continuous} — действие *шло*, было в процессе.",
  "table": {
   "head": [
    "",
    "{b:Past Simple}\nслучилось",
    "{o:Past Continuous}\nшло"
   ],
   "rows": [
    [
     "*Одно прервало другое*",
     "короткое, вмешалось:\n…when the car {b:broke} down.\n…когда сломалась машина.",
     "длинное, его прервали:\nWe {o:were driving} home…\nМы ехали домой…"
    ],
    [
     "*Несколько действий*",
     "по очереди:\nShe {b:locked} the door and {b:left}.\nОна заперла дверь и ушла.",
     "в одно время:\nI {o:was reading} while Dad {o:was cooking}.\nЯ читал, а папа готовил."
    ],
    [
     "*Указано время*",
     "At 7 we {b:had} dinner.\nВ 7 мы поужинали (сели ужинать в 7).",
     "At 7 we {o:were having} dinner.\nВ 7 мы ужинали (ужин уже шёл)."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "We were having a picnic when it was starting to rain.",
    "good": "We were having a picnic when it started to rain.",
    "why": "Дождь пошёл — короткое, вмешалось: Past Simple."
   },
   {
    "bad": "We walked through the park when it started to snow.",
    "good": "We were walking through the park when it started to snow.",
    "why": "Прогулка шла, и её прервали: Past Continuous."
   },
   {
    "bad": "When I came home, my parents had dinner, so I didn't disturb them.",
    "good": "When I came home, my parents were having dinner, so I didn't disturb them.",
    "why": "Ужин уже шёл, когда я пришёл: Past Continuous."
   }
  ],
  "remember": "Спроси себя: действие *случилось* (раз — и готово) или *шло* (было в процессе)? Случилось — {b:Past Simple}, шло — {o:Past Continuous}.",
  "note": "*when* + Past Simple — «когда (вдруг) случилось»; *while / as* + Past Continuous — «пока шло». *When I arrived, they left* — я пришёл, и потом они ушли. *When I arrived, they were leaving* — они как раз уходили.",
  "examples": [
   {
    "en": "As George was driving to work, his car broke down.",
    "ru": "Когда Джордж ехал на работу, у него сломалась машина."
   },
   {
    "en": "She woke up, put on her coat and ran out of the house.",
    "ru": "Она проснулась, надела пальто и выбежала из дома."
   },
   {
    "en": "While I was taking photos, my friend was feeding the ducks.",
    "ru": "Пока я фотографировал, мой друг кормил уток."
   },
   {
    "en": "At 8 pm the film started. At 9 pm we were still watching it.",
    "ru": "В 8 вечера фильм начался. В 9 мы всё ещё его смотрели."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Случилось или шло?",
   "hint": "Шло, и его прервали / шло в момент — Past Continuous. Короткое, вмешалось / одно за другим — Past Simple.",
   "items": [
    {
     "q": "We ___ through the forest when we heard a strange howl.",
     "opts": [
      {
       "t": "were walking",
       "ok": true,
       "why": "Прогулка шла, и её прервал вой: Past Continuous — *were walking*."
      },
      {
       "t": "walked",
       "why": "*walked* — «прошли» целиком. А мы были в пути, когда услышали вой: *were walking*."
      },
      {
       "t": "walk",
       "why": "Это было в прошлом: *were walking*."
      }
     ],
     "retry": {
      "q": "Dad ___ dinner when the smoke alarm went off.",
      "opts": [
       {
        "t": "was cooking",
        "ok": true,
        "why": "Готовка шла, и её прервала сигнализация: Past Continuous — *was cooking*."
       },
       {
        "t": "cooked",
        "why": "*cooked* — «приготовил» целиком. А папа как раз готовил, когда сработала сигнализация: *was cooking*."
       },
       {
        "t": "cooks",
        "why": "Это было в прошлом: *was cooking*."
       }
      ]
     }
    },
    {
     "q": "At 8 o'clock this morning I ___ breakfast, so I didn't answer the phone.",
     "opts": [
      {
       "t": "was having",
       "ok": true,
       "why": "В 8 утра завтрак шёл — поэтому не ответил: Past Continuous, *was having*."
      },
      {
       "t": "had",
       "why": "*had breakfast at 8* — «позавтракал в 8». А здесь в тот момент завтрак шёл, поэтому не ответил: *was having*."
      }
     ],
     "retry": {
      "q": "At 6 pm yesterday Tom ___ his bike, so he didn't hear his phone.",
      "opts": [
       {
        "t": "was riding",
        "ok": true,
        "why": "В 6 вечера Том был в пути — поэтому не слышал: Past Continuous, *was riding*."
       },
       {
        "t": "rode",
        "why": "*rode at 6* — «поехал в 6». А здесь в тот момент поездка шла, поэтому не слышал: *was riding*."
       }
      ]
     }
    },
    {
     "q": "Lucy switched off the TV, ___ upstairs and went to bed.",
     "opts": [
      {
       "t": "walked",
       "ok": true,
       "why": "Действия по очереди — все в Past Simple: switched off, *walked*, went."
      },
      {
       "t": "was walking",
       "why": "Здесь цепочка: выключила, поднялась, легла — одно за другим. Нужен Past Simple: *walked*."
      }
     ],
     "retry": {
      "q": "The thief opened the window, ___ in and took the painting.",
      "opts": [
       {
        "t": "climbed",
        "ok": true,
        "why": "Действия по очереди — все в Past Simple: opened, *climbed*, took."
       },
       {
        "t": "was climbing",
        "why": "Здесь цепочка: открыл, залез, взял — одно за другим. Нужен Past Simple: *climbed*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в нужном времени",
   "say": "Past Simple или Past Continuous? Впиши глагол из скобок.",
   "hint": "Уже шло — was / were + V-ing. Случилось, вмешалось — Past Simple.",
   "items": [
    {
     "q": "When I looked out of the window, it ___ (snow) heavily.",
     "answers": [
      "was snowing"
     ],
     "why": "Когда я выглянул, снег уже шёл: Past Continuous, *was snowing*.",
     "wrong": [
      {
       "a": [
        "snowed"
       ],
       "why": "*it snowed* — «пошёл снег» после того, как я выглянул. А снег уже шёл: *was snowing*."
      },
      {
       "a": [
        "were snowing"
       ],
       "why": "*it* — значит *was*."
      }
     ],
     "other": "Снег пошёл в ту секунду или уже шёл?",
     "retry": {
      "q": "When I got home, my parents ___ (watch) a film, so I went to my room quietly.",
      "answers": [
       "were watching"
      ],
      "why": "Когда я пришёл, фильм уже шёл: Past Continuous, *were watching*.",
      "wrong": [
       {
        "a": [
         "watched"
        ],
        "why": "*watched* — «посмотрели» целиком. А когда я пришёл, они как раз смотрели: *were watching*."
       },
       {
        "a": [
         "was watching"
        ],
        "why": "*my parents* — они: *were*."
       }
      ],
      "other": "Фильм начался, когда я пришёл, или уже шёл?"
     }
    },
    {
     "q": "I was taking a selfie on the beach when a seagull ___ (steal) my sandwich.",
     "answers": [
      "stole"
     ],
     "why": "Чайка стащила — короткое действие, которое прервало: Past Simple, steal — *stole*.",
     "wrong": [
      {
       "a": [
        "stealed"
       ],
       "why": "steal — неправильный глагол: *stole*."
      },
      {
       "a": [
        "was stealing"
       ],
       "why": "Стащила — короткое действие, оно вмешалось: *stole*."
      }
     ],
     "other": "Короткое действие, которое прервало длинное, — какое время?",
     "retry": {
      "q": "Mia was doing her homework when the lights ___ (go) out.",
      "answers": [
       "went"
      ],
      "why": "Свет погас — короткое действие, которое прервало: Past Simple, go — *went*.",
      "wrong": [
       {
        "a": [
         "goed"
        ],
        "why": "go — неправильный глагол: *went*."
       },
       {
        "a": [
         "were going"
        ],
        "why": "Погас — короткое действие, оно вмешалось: *went*."
       }
      ],
      "other": "Короткое действие, которое прервало длинное, — какое время?"
     }
    },
    {
     "q": "While Kate ___ (paint), her little brother was making a mess in the kitchen.",
     "answers": [
      "was painting"
     ],
     "why": "*while* — два действия шли одновременно: *was painting* и was making.",
     "wrong": [
      {
       "a": [
        "painted"
       ],
       "why": "Оба действия шли в одно время — Past Continuous: *was painting*."
      },
      {
       "a": [
        "were painting"
       ],
       "why": "*Kate* — она: *was*."
      }
     ],
     "other": "while — два действия шли одновременно.",
     "retry": {
      "q": "While Dad ___ (wash) the car, I was cleaning the windows.",
      "answers": [
       "was washing"
      ],
      "why": "*while* — два действия шли одновременно: *was washing* и was cleaning.",
      "wrong": [
       {
        "a": [
         "washed"
        ],
        "why": "Оба действия шли в одно время — Past Continuous: *was washing*."
       },
       {
        "a": [
         "were washing"
        ],
        "why": "*Dad* — он: *was*."
       }
      ],
      "other": "while — два действия шли одновременно."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время?",
   "say": "Какое время нужно на месте пропуска? Разложи по столбикам.",
   "hint": "Спроси себя: случилось (раз — и готово) или шло (было в процессе)?",
   "items": [
    {
     "cols": [
      "Past Simple — случилось",
      "Past Continuous — шло"
     ],
     "why": "Случилось, по очереди, вмешалось — Past Simple. Шло в момент, одновременно, прервали — Past Continuous.",
     "cards": [
      {
       "t": "She … (open) the letter, read it and smiled.",
       "c": 0,
       "why": "Действия по очереди: opened, read, smiled."
      },
      {
       "t": "At 10 am the class … (write) a test.",
       "c": 1,
       "why": "В 10 утра тест шёл: was writing."
      },
      {
       "t": "At 10 am the test … (start).",
       "c": 0,
       "why": "Начался ровно в 10 — случилось: started."
      },
      {
       "t": "I … (drop) my phone when I was running for the bus.",
       "c": 0,
       "why": "Уронил — короткое, вмешалось: dropped."
      },
      {
       "t": "While I … (sleep), my cat was eating my breakfast.",
       "c": 1,
       "why": "while — шло одновременно: was sleeping."
      },
      {
       "t": "We … (wait) for the bus when it began to rain.",
       "c": 1,
       "why": "Ждали — шло, и его прервал дождь: were waiting."
      }
     ],
     "retry": {
      "cols": [
       "Past Simple — случилось",
       "Past Continuous — шло"
      ],
      "why": "Случилось, по очереди, вмешалось — Past Simple. Шло в момент, одновременно, прервали — Past Continuous.",
      "cards": [
       {
        "t": "He … (pay), took his ticket and went in.",
        "c": 0,
        "why": "Действия по очереди: paid, took, went."
       },
       {
        "t": "At 3 pm the boys … (play) football.",
        "c": 1,
        "why": "В 3 часа игра шла: were playing."
       },
       {
        "t": "At 3 pm the match … (begin).",
        "c": 0,
        "why": "Начался ровно в 3 — случилось: began."
       },
       {
        "t": "Kate … (cut) her finger when she was making a salad.",
        "c": 0,
        "why": "Порезалась — короткое, вмешалось: cut."
       },
       {
        "t": "While Mum … (drive), we were singing songs.",
        "c": 1,
        "why": "while — шло одновременно: was driving."
       },
       {
        "t": "I … (cross) the road when I saw my teacher.",
        "c": 1,
        "why": "Переходил — шло, и его прервало: was crossing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что случилось?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Шло — was / were + V-ing. Вмешалось или по очереди — Past Simple.",
   "items": [
    {
     "names": [
      "Leo",
      "Kate"
     ],
     "scene": "У Кейт рука в гипсе. Лео спрашивает, что случилось.",
     "lines": [
      {
       "who": 0,
       "t": "Kate! What happened to your arm?"
      },
      {
       "who": 1,
       "t": "I broke it last Saturday. I ___ at the ice rink with my friends.",
       "opts": [
        {
         "t": "was skating",
         "ok": true,
         "why": "Катание шло, и в это время всё случилось: Past Continuous, *was skating*."
        },
        {
         "t": "skated",
         "why": "*skated* — «покаталась» целиком. А Кейт рассказывает, что делала, когда это случилось: *was skating*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! What happened?"
      },
      {
       "who": 1,
       "t": "I was going really fast when a little boy suddenly ___ in front of me.",
       "opts": [
        {
         "t": "stopped",
         "ok": true,
         "why": "*suddenly* — короткое, вмешалось: Past Simple, *stopped*."
        },
        {
         "t": "was stopping",
         "why": "Мальчик вдруг остановился — короткое действие, которое прервало: *stopped*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And then?"
      },
      {
       "who": 1,
       "t": "I ___ to turn, lost my balance and fell on my arm.",
       "opts": [
        {
         "t": "tried",
         "ok": true,
         "why": "Цепочка: *tried*, lost, fell — одно за другим, Past Simple."
        },
        {
         "t": "was trying",
         "why": "Здесь действия по очереди: попыталась, потеряла равновесие, упала — Past Simple: *tried*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Poor you! Get well soon!"
      }
     ],
     "why": "Что шло — Past Continuous (was skating, was going). Что случилось, вмешалось или шло по очереди — Past Simple.",
     "retry": {
      "names": [
       "Mia",
       "Tom"
      ],
      "scene": "Том опоздал в школу. Мия спрашивает почему.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, why were you late this morning?"
       },
       {
        "who": 1,
        "t": "I ___ to school when my bike broke.",
        "opts": [
         {
          "t": "was riding",
          "ok": true,
          "why": "Поездка шла, и её прервала поломка: Past Continuous, *was riding*."
         },
         {
          "t": "rode",
          "why": "*rode* — «доехал» целиком. А велосипед сломался по дороге: *was riding*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh no! What did you do?"
       },
       {
        "who": 1,
        "t": "I locked it, ___ to the bus stop and got on the next bus.",
        "opts": [
         {
          "t": "ran",
          "ok": true,
          "why": "Цепочка: locked, *ran*, got on — одно за другим, Past Simple."
         },
         {
          "t": "was running",
          "why": "Здесь действия по очереди: пристегнул, побежал, сел — Past Simple: *ran*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And?"
       },
       {
        "who": 1,
        "t": "At nine o'clock I ___ still on the bus, and the lesson was already starting!",
        "opts": [
         {
          "t": "was sitting",
          "ok": true,
          "why": "В девять Том всё ещё ехал — шло в тот момент: Past Continuous, *was sitting*."
         },
         {
          "t": "sat",
          "why": "*sat* — «сел». А в девять он уже сидел в автобусе: *was sitting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What a morning!"
       }
      ],
      "why": "Что шло — Past Continuous (was riding, was sitting). Что случилось, вмешалось или шло по очереди — Past Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Шло в момент или одновременно — Past Continuous. Случилось, одно за другим — Past Simple.",
   "items": [
    {
     "q": "В каком предложении действие в указанный момент ШЛО, а не случилось?",
     "cards": [
      {
       "t": "At 8 pm I was doing my homework.",
       "ok": true,
       "why": "*was doing* — в 8 вечера работа шла: Past Continuous."
      },
      {
       "t": "At 8 pm I finished my essay.",
       "why": "Закончил ровно в 8 — случилось: Past Simple."
      },
      {
       "t": "At 8 pm the film started.",
       "why": "Начался в 8 — случилось: Past Simple."
      },
      {
       "t": "At 8 pm we left the house.",
       "why": "Вышли в 8 — случилось: Past Simple."
      },
      {
       "t": "At 8 pm Dad came home.",
       "why": "Пришёл в 8 — случилось: Past Simple."
      }
     ],
     "retry": {
      "q": "В каком предложении действие в указанный момент ШЛО, а не случилось?",
      "cards": [
       {
        "t": "At noon we were having a picnic.",
        "ok": true,
        "why": "*were having* — в полдень пикник шёл: Past Continuous."
       },
       {
        "t": "At noon the bell rang.",
        "why": "Зазвонил в полдень — случилось: Past Simple."
       },
       {
        "t": "At noon the train arrived.",
        "why": "Прибыл в полдень — случилось: Past Simple."
       },
       {
        "t": "At noon I phoned Grandma.",
        "why": "Позвонил в полдень — случилось: Past Simple."
       },
       {
        "t": "At noon we left the museum.",
        "why": "Вышли в полдень — случилось: Past Simple."
       }
      ]
     }
    },
    {
     "q": "В каком предложении действия шли одновременно, а не одно за другим?",
     "cards": [
      {
       "t": "We were chatting while the kids were playing.",
       "ok": true,
       "why": "*while* + два действия в Past Continuous — шли одновременно."
      },
      {
       "t": "He got up, washed and got dressed.",
       "why": "Одно за другим — Past Simple."
      },
      {
       "t": "She paid and left.",
       "why": "Одно за другим — Past Simple."
      },
      {
       "t": "I opened the box and screamed.",
       "why": "Одно за другим — Past Simple."
      },
      {
       "t": "They arrived, sat down and ordered pizza.",
       "why": "Одно за другим — Past Simple."
      }
     ],
     "retry": {
      "q": "В каком предложении действия шли одновременно, а не одно за другим?",
      "cards": [
       {
        "t": "While Mum was reading, Dad was snoring.",
        "ok": true,
        "why": "*while* + два действия в Past Continuous — шли одновременно."
       },
       {
        "t": "I knocked, waited and went in.",
        "why": "Одно за другим — Past Simple."
       },
       {
        "t": "Ben took the photo and sent it to me.",
        "why": "Одно за другим — Past Simple."
       },
       {
        "t": "We packed our bags and left.",
        "why": "Одно за другим — Past Simple."
       },
       {
        "t": "She read the note and laughed.",
        "why": "Одно за другим — Past Simple."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что случилось?",
   "hint": "Past Simple — 2-я форма: правильные с -ed, неправильные — из таблицы. was / were + V-ing — другое время.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple — то, что случилось.",
     "text": "As George was driving to work, his car broke down. It was raining and the wind was blowing hard. George got out, opened the bonnet and looked at the engine. While he was trying to fix it, a police car stopped next to him.",
     "ok": [
      8,
      20,
      22,
      26,
      40
     ],
     "notes": {
      "3": "*was driving* — Past Continuous: поездка шла, её прервала поломка.",
      "12": "*was raining* — фон, Past Continuous.",
      "17": "*was blowing* — фон, Past Continuous.",
      "33": "*was trying* — шло, когда остановилась полиция: Past Continuous."
     },
     "why": "Случилось: *broke down, got out, opened, looked, stopped* — Past Simple. Шло: was driving, was raining, was blowing, was trying — Past Continuous.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple — то, что случилось.",
      "text": "Last night I was reading in bed when I heard a strange noise. My parents were sleeping and the wind was howling. I got up, took my torch and went downstairs. While I was looking around the kitchen, our cat jumped out from behind the fridge!",
      "ok": [
       9,
       23,
       25,
       29,
       40
      ],
      "notes": {
       "4": "*was reading* — Past Continuous: чтение шло, его прервал шум.",
       "16": "*were sleeping* — фон, Past Continuous.",
       "21": "*was howling* — фон, Past Continuous.",
       "34": "*was looking* — шло, когда выпрыгнул кот: Past Continuous."
      },
      "why": "Случилось: *heard, got up, took, went, jumped* — Past Simple. Шло: was reading, were sleeping, was howling, was looking — Past Continuous."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Прервали — was / were + V-ing … when + Past Simple. Одно за другим — Past Simple.",
   "items": [
    {
     "ru": "Мы ехали домой, когда сломалась машина.",
     "words": [
      "we",
      "were",
      "driving",
      "home",
      "when",
      "the",
      "car",
      "broke",
      "down"
     ],
     "answer": "We were driving home when the car broke down.",
     "extra": [
      "breaking"
     ],
     "why": "Длинное, его прервали, — *were driving*; короткое, вмешалось, — *broke down*.",
     "extraWhy": {
      "breaking": "Сломалась — короткое действие: *broke down*, а не was breaking."
     },
     "alt": [
      "The car broke down when we were driving home."
     ],
     "other": "Начни с We were driving home, потом when + короткое действие.",
     "retry": {
      "ru": "Я принимал душ, когда погас свет.",
      "words": [
       "I",
       "was",
       "having",
       "a",
       "shower",
       "when",
       "the",
       "lights",
       "went",
       "out"
      ],
      "answer": "I was having a shower when the lights went out.",
      "extra": [
       "going"
      ],
      "why": "Длинное, его прервали, — *was having*; короткое, вмешалось, — *went out*.",
      "extraWhy": {
       "going": "Погас — короткое действие: *went out*, а не were going."
      },
      "alt": [
       "The lights went out when I was having a shower."
      ],
      "other": "Начни с I was having a shower, потом when + короткое действие."
     }
    },
    {
     "ru": "Она заперла дверь, села в машину и уехала.",
     "words": [
      "she",
      "locked",
      "the",
      "door,",
      "got",
      "into",
      "the",
      "car",
      "and",
      "drove",
      "off"
     ],
     "answer": "She locked the door, got into the car and drove off.",
     "extra": [
      "was"
     ],
     "why": "Действия по очереди — все в Past Simple: locked, got into, drove off.",
     "extraWhy": {
      "was": "Здесь цепочка действий — Past Simple, was не нужно."
     },
     "other": "Начни с She locked the door, затем остальные действия по порядку.",
     "retry": {
      "ru": "Он снял куртку, сел и включил телевизор.",
      "words": [
       "he",
       "took",
       "off",
       "his",
       "jacket,",
       "sat",
       "down",
       "and",
       "turned",
       "on",
       "the",
       "TV"
      ],
      "answer": "He took off his jacket, sat down and turned on the TV.",
      "extra": [
       "was"
      ],
      "why": "Действия по очереди — все в Past Simple: took off, sat down, turned on.",
      "extraWhy": {
       "was": "Здесь цепочка действий — Past Simple, was не нужно."
      },
      "alt": [
       "He took his jacket off, sat down and turned on the TV.",
       "He took off his jacket, sat down and turned the TV on.",
       "He took his jacket off, sat down and turned the TV on."
      ],
      "other": "Начни с He took off his jacket, затем остальные действия по порядку."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "Что шло — was / were + V-ing. Что случилось, вмешалось — Past Simple.",
   "items": [
    {
     "s": "We walked through the park when it started to snow.",
     "bad": 1,
     "fix": [
      "were walking"
     ],
     "why": "Прогулка шла, и её прервал снег: *were walking*.",
     "wrong": [
      {
       "a": [
        "was walking"
       ],
       "why": "С *we* — *were*: were walking."
      }
     ],
     "pick": {
      "7": "*started* — верно: снег пошёл — короткое, вмешалось. Ошибка в длинном действии."
     },
     "retry": {
      "s": "I read a book when the lights went out.",
      "bad": 1,
      "fix": [
       "was reading"
      ],
      "why": "Чтение шло, и его прервал погасший свет: *was reading*.",
      "wrong": [
       {
        "a": [
         "were reading"
        ],
        "why": "С *I* — *was*: was reading."
       }
      ],
      "pick": {
       "7": "*went out* — верно: свет погас — короткое, вмешалось. Ошибка в длинном действии."
      }
     }
    },
    {
     "s": "At 9 pm yesterday I did my homework, so I didn't hear the phone.",
     "bad": 5,
     "fix": [
      "was doing"
     ],
     "why": "В 9 вечера работа шла — поэтому не услышал: *was doing*.",
     "wrong": [
      {
       "a": [
        "were doing"
       ],
       "why": "С *I* — *was*: was doing."
      }
     ],
     "pick": {
      "10": "*didn't hear* — верно. Ошибка в том, что я делал в 9 вечера."
     },
     "retry": {
      "s": "At 7 am yesterday Mum drove to work, so she didn't answer my message.",
      "bad": 5,
      "fix": [
       "was driving"
      ],
      "why": "В 7 утра мама была за рулём — поэтому не ответила: *was driving*.",
      "wrong": [
       {
        "a": [
         "were driving"
        ],
        "why": "*Mum* — она: *was driving*."
       }
      ],
      "pick": {
       "10": "*didn't answer* — верно. Ошибка в том, что мама делала в 7 утра."
      }
     }
    },
    {
     "s": "Kate was skiing when she falls and hurt her leg.",
     "bad": 5,
     "fix": [
      "fell"
     ],
     "why": "Упала — короткое, вмешалось: Past Simple, fall — *fell*.",
     "wrong": [
      {
       "a": [
        "was falling"
       ],
       "why": "Упала — короткое действие, оно прервало катание: *fell*."
      },
      {
       "a": [
        "falled"
       ],
       "why": "fall — неправильный глагол: *fell*."
      }
     ],
     "pick": {
      "2": "*was skiing* — верно: катание шло. Ошибка в коротком действии."
     },
     "retry": {
      "s": "The boys were playing football when Tom breaks a window.",
      "bad": 7,
      "fix": [
       "broke"
      ],
      "why": "Разбил — короткое, вмешалось: Past Simple, break — *broke*.",
      "wrong": [
       {
        "a": [
         "was breaking"
        ],
        "why": "Разбил — короткое действие, оно прервало игру: *broke*."
       },
       {
        "a": [
         "breaked"
        ],
        "why": "break — неправильный глагол: *broke*."
       }
      ],
      "pick": {
       "3": "*were playing* — верно: игра шла. Ошибка в коротком действии."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой предложение",
   "hint": "Длинное, которое прервали, — was / were + V-ing; короткое — Past Simple.",
   "items": [
    {
     "src": "George was driving to work. His car broke down.",
     "task": "Соедини в одно предложение словом as. Начни с As.",
     "answers": [
      "As George was driving to work, his car broke down."
     ],
     "why": "*as* — «когда, пока шло» — перед длинным действием: As George was driving to work, his car broke down.",
     "wrong": [
      {
       "a": [
        "As George drove to work, his car broke down."
       ],
       "why": "Поездка шла, и её прервали — Past Continuous: *was driving*."
      },
      {
       "a": [
        "As George was driving to work, his car was breaking down."
       ],
       "why": "Сломалась — короткое действие: *broke down*."
      }
     ],
     "other": "Начни так: As George was driving to work, …",
     "retry": {
      "src": "Mia was crossing the street. She dropped her phone.",
      "task": "Соедини в одно предложение словом as. Начни с As.",
      "answers": [
       "As Mia was crossing the street, she dropped her phone."
      ],
      "why": "*as* — «когда, пока шло» — перед длинным действием: As Mia was crossing the street, she dropped her phone.",
      "wrong": [
       {
        "a": [
         "As Mia crossed the street, she dropped her phone."
        ],
        "why": "Переход шёл, и в это время всё случилось — Past Continuous: *was crossing*."
       },
       {
        "a": [
         "As Mia was crossing the street, she was dropping her phone."
        ],
        "why": "Уронила — короткое действие: *dropped*."
       }
      ],
      "other": "Начни так: As Mia was crossing the street, …"
     }
    },
    {
     "src": "I ___ (sit) in the garden when I ___ (see) a strange light.",
     "task": "Напиши всё предложение, поставив глаголы в нужное время.",
     "answers": [
      "I was sitting in the garden when I saw a strange light."
     ],
     "why": "Длинное — *was sitting*, короткое, вмешалось, — *saw*.",
     "wrong": [
      {
       "a": [
        "I was sitting in the garden when I was seeing a strange light."
       ],
       "why": "Увидел — короткое действие: *saw*."
      },
      {
       "a": [
        "I sat in the garden when I saw a strange light."
       ],
       "why": "Я уже сидел, когда увидел свет: *was sitting*."
      },
      {
       "a": [
        "I was siting in the garden when I saw a strange light."
       ],
       "why": "sit: удваиваем t — *sitting*."
      }
     ],
     "other": "Начни так: I was … in the garden when I …",
     "retry": {
      "src": "Ben ___ (climb) a tree when he ___ (hear) a scream.",
      "task": "Напиши всё предложение, поставив глаголы в нужное время.",
      "answers": [
       "Ben was climbing a tree when he heard a scream."
      ],
      "why": "Длинное — *was climbing*, короткое, вмешалось, — *heard*.",
      "wrong": [
       {
        "a": [
         "Ben was climbing a tree when he was hearing a scream."
        ],
        "why": "Услышал — короткое действие: *heard*."
       },
       {
        "a": [
         "Ben climbed a tree when he heard a scream."
        ],
        "why": "Бен уже лез на дерево, когда услышал крик: *was climbing*."
       }
      ],
      "other": "Начни так: Ben was … a tree when he …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Спроси себя про каждое действие: случилось или шло?",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I was walking home when I met my old teacher.",
       "ok": true,
       "why": "Всё верно: шёл — шло, встретил — вмешалось.",
       "brief": "Шло — PC, вмешалось — PS."
      },
      {
       "s": "She was getting up, was having a shower and was going to school.",
       "ok": false,
       "why": "Действия по очереди — Past Simple: She *got up, had a shower and went* to school.",
       "brief": "Одно за другим — Past Simple."
      },
      {
       "s": "At 6 pm yesterday we were having dinner.",
       "ok": true,
       "why": "Всё верно: в 6 вечера ужин шёл.",
       "brief": "Шло в момент — Past Continuous."
      },
      {
       "s": "Then the dog was jumping into the lake and swam to the other side.",
       "ok": false,
       "why": "Действия по очереди — Past Simple: the dog *jumped* into the lake and swam…",
       "brief": "Одно за другим — Past Simple: jumped."
      },
      {
       "s": "When the bell rang, the students were still writing.",
       "ok": true,
       "why": "Всё верно: звонок — вмешался, писали — шло.",
       "brief": "Вмешалось — PS, шло — PC."
      }
     ],
     "why": "Случилось, одно за другим, вмешалось — Past Simple. Шло в момент, одновременно, прервали — Past Continuous.",
     "retry": {
      "q": "Правильно ли выбрано время?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "Kate was taking photos when she saw a strange creature.",
        "ok": true,
        "why": "Всё верно: фотографировала — шло, увидела — вмешалось.",
        "brief": "Шло — PC, вмешалось — PS."
       },
       {
        "s": "He was opening the door, was looking around and was screaming.",
        "ok": false,
        "why": "Действия по очереди — Past Simple: He *opened* the door, *looked* around and *screamed*.",
        "brief": "Одно за другим — Past Simple."
       },
       {
        "s": "At midnight everybody was sleeping.",
        "ok": true,
        "why": "Всё верно: в полночь все спали — шло.",
        "brief": "Шло в момент — Past Continuous."
       },
       {
        "s": "Then the bus was stopping and we got off.",
        "ok": false,
        "why": "Действия по очереди — Past Simple: the bus *stopped* and we got off.",
        "brief": "Одно за другим — Past Simple: stopped."
       },
       {
        "s": "When I arrived, the party was still going on.",
        "ok": true,
        "why": "Всё верно: пришёл — случилось, вечеринка ещё шла.",
        "brief": "Случилось — PS, шло — PC."
       }
      ],
      "why": "Случилось, одно за другим, вмешалось — Past Simple. Шло в момент, одновременно, прервали — Past Continuous."
     }
    }
   ]
  }
 ]
};
