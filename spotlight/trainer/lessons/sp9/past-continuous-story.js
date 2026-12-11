/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-past-continuous-story",
 "grade": 9,
 "group": "10+",
 "module": "Module 3 · See it to believe it",
 "topic": "Past Continuous",
 "title": "Past Continuous в рассказе: while и атмосфера",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Continuous помогает рассказывать истории: показать, что *шло одновременно* (while), и нарисовать *фон* — погоду, звуки, что делали люди вокруг. А сами события рассказа — Past Simple.",
  "table": {
   "head": [
    "Случай",
    "Пример"
   ],
   "rows": [
    [
     "{b:Одновременно}\nдва действия шли в одно время: *while* — пока, в то время как",
     "*While* I {b:was reading}, my brother {b:was playing} games.\nПока я читал, брат играл в игры."
    ],
    [
     "{p:Фон и атмосфера}\nначало рассказа: погода, звуки, обстановка",
     "It {b:was raining} and the wind {b:was howling}.\nШёл дождь, и завывал ветер."
    ],
    [
     "{g:Событие}\nчто случилось (*suddenly, then*) — Past Simple",
     "*Suddenly* the door {g:opened}.\nВдруг дверь открылась."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "While I reading, my brother was playing games.",
    "good": "While I was reading, my brother was playing games.",
    "why": "После *while* — тоже *was / were + V-ing*."
   },
   {
    "bad": "While Mum was cooking, Dad were washing up.",
    "good": "While Mum was cooking, Dad was washing up.",
    "why": "*Dad* — он, значит *was*."
   },
   {
    "bad": "Suddenly the lights were going out.",
    "good": "Suddenly the lights went out.",
    "why": "*Suddenly* — короткое событие: Past Simple."
   }
  ],
  "remember": "*while* + два длинных действия — оба {b:was / were + V-ing}. Фон рассказа — {b:Past Continuous}, события — {g:Past Simple}.",
  "note": "*while* ставится перед длинным действием и может стоять в начале или в середине: While I was reading, … / … while I was reading. Если оба действия делает один и тот же человек, was можно не повторять: She was sitting by the fire and (was) reading.",
  "examples": [
   {
    "en": "It was a dark night. The wind was howling and the rain was beating against the windows.",
    "ru": "Была тёмная ночь. Выл ветер, и дождь стучал в окна."
   },
   {
    "en": "While we were walking through the forest, an owl was hooting above us.",
    "ru": "Пока мы шли через лес, над нами ухала сова."
   },
   {
    "en": "Kate was sitting by the fire. Suddenly she heard footsteps.",
    "ru": "Кейт сидела у камина. Вдруг она услышала шаги."
   },
   {
    "en": "Dad was laying the table while Mum was cooking.",
    "ru": "Папа накрывал на стол, пока мама готовила."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Одновременные действия (while) и фон — was / were + V-ing. Событие (suddenly) — Past Simple.",
   "items": [
    {
     "q": "While I was doing my homework, my sister ___ the piano.",
     "opts": [
      {
       "t": "was playing",
       "ok": true,
       "why": "Два действия шли одновременно (while) — оба в Past Continuous. *my sister* — она: *was playing*."
      },
      {
       "t": "were playing",
       "why": "*my sister* — она, значит *was*: was playing."
      },
      {
       "t": "playing",
       "why": "Без *was* Past Continuous не бывает: *was playing*."
      }
     ],
     "retry": {
      "q": "While Dad was driving, we ___ songs in the back of the car.",
      "opts": [
       {
        "t": "were singing",
        "ok": true,
        "why": "Два действия шли одновременно (while) — оба в Past Continuous. *we* — *were singing*."
       },
       {
        "t": "was singing",
        "why": "С *we* — *were*: were singing."
       },
       {
        "t": "singing",
        "why": "Без *were* Past Continuous не бывает: *were singing*."
       }
      ]
     }
    },
    {
     "q": "Kate was sitting by the fire. Suddenly the door ___ open.",
     "opts": [
      {
       "t": "flew",
       "ok": true,
       "why": "*Suddenly* — короткое событие рассказа: Past Simple, fly — *flew*."
      },
      {
       "t": "was flying",
       "why": "*Suddenly* — «вдруг», это событие, а не фон. Нужен Past Simple: *flew*."
      },
      {
       "t": "flies",
       "why": "Рассказ о прошлом: *flew*."
      }
     ],
     "retry": {
      "q": "We were walking along the river. Suddenly my dog ___ into the water.",
      "opts": [
       {
        "t": "jumped",
        "ok": true,
        "why": "*Suddenly* — короткое событие рассказа: Past Simple, *jumped*."
       },
       {
        "t": "was jumping",
        "why": "*Suddenly* — «вдруг», это событие, а не фон. Нужен Past Simple: *jumped*."
       },
       {
        "t": "jumps",
        "why": "Рассказ о прошлом: *jumped*."
       }
      ]
     }
    },
    {
     "q": "It was a cold winter evening. Snow ___ and people were hurrying home.",
     "opts": [
      {
       "t": "was falling",
       "ok": true,
       "why": "Фон рассказа — Past Continuous: snow *was falling*."
      },
      {
       "t": "were falling",
       "why": "*snow* — он (it), значит *was*: was falling."
      },
      {
       "t": "is falling",
       "why": "Рассказ о прошлом (It was…) — *was falling*."
      }
     ],
     "retry": {
      "q": "It was a lovely spring morning. The sun ___ and birds were singing.",
      "opts": [
       {
        "t": "was shining",
        "ok": true,
        "why": "Фон рассказа — Past Continuous: the sun *was shining*."
       },
       {
        "t": "were shining",
        "why": "*the sun* — оно (it), значит *was*: was shining."
       },
       {
        "t": "is shining",
        "why": "Рассказ о прошлом (It was…) — *was shining*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол в Past Continuous",
   "say": "Поставь глагол из скобок в Past Continuous.",
   "hint": "I / he / she / it — *was* + V-ing, you / we / they — *were* + V-ing.",
   "items": [
    {
     "q": "While Mum ___ (cook), Dad was laying the table.",
     "answers": [
      "was cooking"
     ],
     "why": "Два действия шли одновременно (while): *was cooking* и was laying.",
     "wrong": [
      {
       "a": [
        "were cooking"
       ],
       "why": "*Mum* — она, значит *was*."
      },
      {
       "a": [
        "cooking"
       ],
       "why": "Без *was* нельзя: *was cooking*."
      },
      {
       "a": [
        "cooked"
       ],
       "why": "Оба действия шли в одно время — Past Continuous: *was cooking*."
      }
     ],
     "other": "Нужно was / were + глагол с -ing.",
     "retry": {
      "q": "While I ___ (wash) up, my brother was drying the plates.",
      "answers": [
       "was washing"
      ],
      "why": "Два действия шли одновременно (while): *was washing* и was drying.",
      "wrong": [
       {
        "a": [
         "were washing"
        ],
        "why": "С *I* — *was*."
       },
       {
        "a": [
         "washing"
        ],
        "why": "Без *was* нельзя: *was washing*."
       },
       {
        "a": [
         "washed"
        ],
        "why": "Оба действия шли в одно время — Past Continuous: *was washing*."
       }
      ],
      "other": "Нужно was / were + глагол с -ing."
     }
    },
    {
     "q": "While we ___ (walk) through the dark forest, an owl was hooting above us.",
     "answers": [
      "were walking"
     ],
     "why": "Два действия шли одновременно (while). *we* — *were walking*.",
     "wrong": [
      {
       "a": [
        "was walking"
       ],
       "why": "С *we* — *were*."
      },
      {
       "a": [
        "walking"
       ],
       "why": "Без *were* нельзя: *were walking*."
      },
      {
       "a": [
        "walked"
       ],
       "why": "Оба действия шли в одно время — Past Continuous: *were walking*."
      }
     ],
     "other": "Нужно was / were + глагол с -ing.",
     "retry": {
      "q": "While the girls ___ (swim), their dad was reading on the beach.",
      "answers": [
       "were swimming"
      ],
      "why": "Два действия шли одновременно (while). *the girls* — они: *were swimming*.",
      "wrong": [
       {
        "a": [
         "was swimming"
        ],
        "why": "*the girls* — они, значит *were*."
       },
       {
        "a": [
         "were swiming"
        ],
        "why": "swim: ударная гласная + одна согласная — удваиваем: *swimming*."
       },
       {
        "a": [
         "swam"
        ],
        "why": "Оба действия шли в одно время — Past Continuous: *were swimming*."
       }
      ],
      "other": "Нужно was / were + глагол с -ing."
     }
    },
    {
     "q": "It was midnight. The moon ___ (shine) and the old trees were creaking in the wind.",
     "answers": [
      "was shining"
     ],
     "why": "Фон рассказа — Past Continuous: the moon *was shining*. shine — e выпадает.",
     "wrong": [
      {
       "a": [
        "was shineing"
       ],
       "why": "Немая -e перед -ing выпадает: *shining*."
      },
      {
       "a": [
        "were shining"
       ],
       "why": "*the moon* — она (it), значит *was*."
      },
      {
       "a": [
        "shone"
       ],
       "why": "Это фон, обстановка — Past Continuous: *was shining*."
      }
     ],
     "other": "Нужно was / were + глагол с -ing.",
     "retry": {
      "q": "The house was quiet. The candles ___ (burn) and the old clock was ticking.",
      "answers": [
       "were burning"
      ],
      "why": "Фон рассказа — Past Continuous: the candles *were burning*.",
      "wrong": [
       {
        "a": [
         "was burning"
        ],
        "why": "*the candles* — они, значит *were*."
       },
       {
        "a": [
         "burning"
        ],
        "why": "Без *were* нельзя: *were burning*."
       },
       {
        "a": [
         "burnt",
         "burned"
        ],
        "why": "Это фон, обстановка — Past Continuous: *were burning*."
       }
      ],
      "other": "Нужно was / were + глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Начало страшной истории",
   "hint": "Фон — was / were + V-ing. События после suddenly — Past Simple.",
   "items": [
    {
     "task": "Нажми на все глаголы, которые рисуют фон (Past Continuous), — только на слово с -ing.",
     "text": "It was a stormy night. The rain was falling heavily and the wind was howling. Inside the old house, Kate was sitting by the fire. Suddenly she heard footsteps upstairs. She picked up a candle and slowly climbed the stairs.",
     "ok": [
      8,
      14,
      21
     ],
     "notes": {
      "27": "*heard* — событие рассказа (suddenly): Past Simple.",
      "31": "*picked up* — событие: Past Simple.",
      "37": "*climbed* — событие: Past Simple."
     },
     "why": "Фон — *was falling, was howling, was sitting*: погода и обстановка. События — heard, picked up, climbed: Past Simple.",
     "retry": {
      "task": "Нажми на все глаголы, которые рисуют фон (Past Continuous), — только на слово с -ing.",
      "text": "The sun was shining and birds were singing in the trees. Ben and his dog were walking along the river. Suddenly the dog stopped and barked. Ben looked down and saw a huge footprint in the mud.",
      "ok": [
       3,
       7,
       16
      ],
      "notes": {
       "23": "*stopped* — событие рассказа (suddenly): Past Simple.",
       "25": "*barked* — событие: Past Simple.",
       "30": "*saw* — событие: Past Simple."
      },
      "why": "Фон — *was shining, were singing, were walking*: погода и обстановка. События — stopped, barked, looked, saw: Past Simple."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Фон или событие?",
   "say": "Разложи предложения рассказа по столбикам.",
   "hint": "Фон — погода, звуки, что делали люди: was / were + V-ing. Событие — Past Simple.",
   "items": [
    {
     "cols": [
      "Фон (Past Continuous)",
      "Событие (Past Simple)"
     ],
     "why": "Фон — что шло вокруг: погода, звуки, люди. Событие — что случилось: suddenly, then.",
     "cards": [
      {
       "t": "The wind was howling.",
       "c": 0,
       "why": "Звуки вокруг — фон."
      },
      {
       "t": "Snow was falling softly.",
       "c": 0,
       "why": "Погода — фон."
      },
      {
       "t": "People were hurrying home.",
       "c": 0,
       "why": "Что делали люди вокруг — фон."
      },
      {
       "t": "Suddenly the lights went out.",
       "c": 1,
       "why": "Вдруг погас свет — событие."
      },
      {
       "t": "Then someone knocked at the door.",
       "c": 1,
       "why": "Постучали — событие."
      },
      {
       "t": "A man in a black coat walked in.",
       "c": 1,
       "why": "Вошёл человек — событие."
      }
     ],
     "retry": {
      "cols": [
       "Фон (Past Continuous)",
       "Событие (Past Simple)"
      ],
      "why": "Фон — что шло вокруг: погода, звуки, люди. Событие — что случилось: suddenly, then.",
      "cards": [
       {
        "t": "A thick fog was covering the lake.",
        "c": 0,
        "why": "Погода — фон."
       },
       {
        "t": "Frogs were croaking.",
        "c": 0,
        "why": "Звуки вокруг — фон."
       },
       {
        "t": "Two fishermen were sitting in a boat.",
        "c": 0,
        "why": "Что делали люди — фон."
       },
       {
        "t": "Suddenly the water moved.",
        "c": 1,
        "why": "Вдруг вода зашевелилась — событие."
       },
       {
        "t": "A long neck appeared.",
        "c": 1,
        "why": "Появилась длинная шея — событие."
       },
       {
        "t": "The men dropped their rods.",
        "c": 1,
        "why": "Уронили удочки — событие."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ночь в грозу",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "while и фон — was / were + V-ing. Событие (suddenly) — Past Simple.",
   "items": [
    {
     "names": [
      "Leo",
      "Kate"
     ],
     "scene": "Вчера была сильная гроза. Кейт ночевала у бабушки в деревне, и Лео расспрашивает её.",
     "lines": [
      {
       "who": 0,
       "t": "Was it scary at your grandma's house during the storm?"
      },
      {
       "who": 1,
       "t": "A bit! While the thunder ___, we were playing cards by candlelight.",
       "opts": [
        {
         "t": "was crashing",
         "ok": true,
         "why": "Два действия шли одновременно (while): *was crashing* и were playing."
        },
        {
         "t": "were crashing",
         "why": "*the thunder* — он (it), значит *was*."
        },
        {
         "t": "crashing",
         "why": "Без *was* нельзя: *was crashing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what was your grandma doing?"
      },
      {
       "who": 1,
       "t": "She ___ us old ghost stories.",
       "opts": [
        {
         "t": "was telling",
         "ok": true,
         "why": "Это шло в то же время — Past Continuous: she *was telling*."
        },
        {
         "t": "were telling",
         "why": "*she* — значит *was*."
        },
        {
         "t": "telling",
         "why": "Без *was* нельзя: *was telling*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Did anything happen?"
      },
      {
       "who": 1,
       "t": "Yes! Suddenly something ___ the window really hard!",
       "opts": [
        {
         "t": "hit",
         "ok": true,
         "why": "*Suddenly* — короткое событие: Past Simple, hit — *hit*."
        },
        {
         "t": "was hitting",
         "why": "*Suddenly* — «вдруг», это событие, а не фон: *hit*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What was it?"
      },
      {
       "who": 1,
       "t": "Just a branch. But we all screamed!"
      }
     ],
     "why": "Что шло одновременно (while) и в то же время — Past Continuous. Событие (suddenly) — Past Simple.",
     "retry": {
      "names": [
       "Tom",
       "Mia"
      ],
      "scene": "Мия ходила в поход с классом. Том спрашивает её о последней ночи у костра.",
      "lines": [
       {
        "who": 0,
        "t": "How was your last night at the camp?"
       },
       {
        "who": 1,
        "t": "Amazing! While the boys ___ wood, we were cooking sausages on the fire.",
        "opts": [
         {
          "t": "were collecting",
          "ok": true,
          "why": "Два действия шли одновременно (while). *the boys* — они: *were collecting*."
         },
         {
          "t": "was collecting",
          "why": "*the boys* — они, значит *were*."
         },
         {
          "t": "collecting",
          "why": "Без *were* нельзя: *were collecting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And your teacher?"
       },
       {
        "who": 1,
        "t": "She ___ the guitar and singing.",
        "opts": [
         {
          "t": "was playing",
          "ok": true,
          "why": "Это шло в то же время — Past Continuous: she *was playing*."
         },
         {
          "t": "were playing",
          "why": "*she* — значит *was*."
         },
         {
          "t": "playing",
          "why": "Без *was* нельзя: *was playing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Sounds great! Did anything happen?"
       },
       {
        "who": 1,
        "t": "Yes! Suddenly a huge owl ___ down right next to us!",
        "opts": [
         {
          "t": "flew",
          "ok": true,
          "why": "*Suddenly* — короткое событие: Past Simple, fly — *flew*."
         },
         {
          "t": "was flying",
          "why": "*Suddenly* — «вдруг», это событие, а не фон: *flew*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! Were you scared?"
       },
       {
        "who": 1,
        "t": "No, it was beautiful!"
       }
      ],
      "why": "Что шло одновременно (while) и в то же время — Past Continuous. Событие (suddenly) — Past Simple."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Фон — was / were + V-ing, событие — Past Simple. while — два действия шли в одно время, when + Past Simple — одно прервало другое.",
   "items": [
    {
     "q": "Какое предложение — НЕ фон рассказа, а событие?",
     "cards": [
      {
       "t": "Suddenly a bear appeared.",
       "ok": true,
       "why": "*Suddenly* — вдруг появился медведь: это событие, Past Simple."
      },
      {
       "t": "The stars were shining.",
       "why": "Обстановка — фон."
      },
      {
       "t": "An owl was hooting.",
       "why": "Звуки вокруг — фон."
      },
      {
       "t": "The campers were sleeping in their tents.",
       "why": "Что делали люди — фон."
      },
      {
       "t": "A cold wind was blowing.",
       "why": "Погода — фон."
      }
     ],
     "retry": {
      "q": "Какое предложение — НЕ фон рассказа, а событие?",
      "cards": [
       {
        "t": "Then the phone rang.",
        "ok": true,
        "why": "*Then* — зазвонил телефон: это событие, Past Simple."
       },
       {
        "t": "Rain was beating against the window.",
        "why": "Погода — фон."
       },
       {
        "t": "The fire was crackling.",
        "why": "Звуки вокруг — фон."
       },
       {
        "t": "Grandad was snoring in his armchair.",
        "why": "Что делали люди — фон."
       },
       {
        "t": "The old clock was ticking.",
        "why": "Звуки — фон."
       }
      ]
     }
    },
    {
     "q": "Какое предложение — НЕ про два действия, которые шли одновременно?",
     "cards": [
      {
       "t": "I was reading when the phone rang.",
       "ok": true,
       "why": "Здесь одно действие *прервало* другое (when + Past Simple), а не шло одновременно."
      },
      {
       "t": "While I was cooking, Tom was cleaning.",
       "why": "while — два действия шли одновременно."
      },
      {
       "t": "We were talking while the kids were playing.",
       "why": "while — два действия шли одновременно."
      },
      {
       "t": "While Dad was reading, Mum was knitting.",
       "why": "while — два действия шли одновременно."
      },
      {
       "t": "While she was singing, he was playing the guitar.",
       "why": "while — два действия шли одновременно."
      }
     ],
     "retry": {
      "q": "Какое предложение — НЕ про два действия, которые шли одновременно?",
      "cards": [
       {
        "t": "We were having lunch when the lights went out.",
        "ok": true,
        "why": "Здесь одно действие *прервало* другое (when + Past Simple), а не шло одновременно."
       },
       {
        "t": "While Ben was painting, Lucy was taking photos.",
        "why": "while — два действия шли одновременно."
       },
       {
        "t": "The baby was sleeping while we were watching TV.",
        "why": "while — два действия шли одновременно."
       },
       {
        "t": "While the girls were dancing, the boys were eating.",
        "why": "while — два действия шли одновременно."
       },
       {
        "t": "While I was washing up, Dad was drying the plates.",
        "why": "while — два действия шли одновременно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Одновременные действия и фон — was / were + V-ing.",
   "items": [
    {
     "ru": "Пока я делал уроки, мой брат играл в компьютерные игры.",
     "words": [
      "while",
      "I",
      "was",
      "doing",
      "my",
      "homework,",
      "my",
      "brother",
      "was",
      "playing",
      "computer",
      "games"
     ],
     "answer": "While I was doing my homework, my brother was playing computer games.",
     "extra": [
      "did"
     ],
     "why": "Два действия шли одновременно: оба в Past Continuous, *while* — перед одним из них.",
     "extraWhy": {
      "did": "Оба действия шли в одно время — нужно *was doing*, did лишнее."
     },
     "alt": [
      "My brother was playing computer games while I was doing my homework."
     ],
     "other": "Начни с While I was doing my homework, потом my brother was + V-ing.",
     "retry": {
      "ru": "Пока мама готовила, папа накрывал на стол.",
      "words": [
       "while",
       "Mum",
       "was",
       "cooking,",
       "Dad",
       "was",
       "laying",
       "the",
       "table"
      ],
      "answer": "While Mum was cooking, Dad was laying the table.",
      "extra": [
       "were"
      ],
      "why": "Два действия шли одновременно: оба в Past Continuous, *while* — перед одним из них.",
      "extraWhy": {
       "were": "Mum и Dad — каждый «он / она»: *was*, were лишнее."
      },
      "alt": [
       "Dad was laying the table while Mum was cooking."
      ],
      "other": "Начни с While Mum was cooking, потом Dad was + V-ing."
     }
    },
    {
     "ru": "Была тёмная ночь, и шёл снег.",
     "words": [
      "it",
      "was",
      "a",
      "dark",
      "night",
      "and",
      "snow",
      "was",
      "falling"
     ],
     "answer": "It was a dark night and snow was falling.",
     "extra": [
      "were"
     ],
     "why": "Фон рассказа: *It was a dark night* и *snow was falling*.",
     "extraWhy": {
      "were": "*snow* — он (it): *was falling*, were лишнее."
     },
     "other": "Начни с It was a dark night, потом and snow was + V-ing.",
     "retry": {
      "ru": "Светила луна, и ухала сова.",
      "words": [
       "the",
       "moon",
       "was",
       "shining",
       "and",
       "an",
       "owl",
       "was",
       "hooting"
      ],
      "answer": "The moon was shining and an owl was hooting.",
      "extra": [
       "were"
      ],
      "why": "Фон рассказа — Past Continuous: *was shining*, *was hooting*.",
      "extraWhy": {
       "were": "*the moon*, *an owl* — по одному: *was*, were лишнее."
      },
      "alt": [
       "An owl was hooting and the moon was shining."
      ],
      "other": "Начни с The moon was shining, потом and an owl was + V-ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь в каждой части: was или were и есть ли -ing.",
   "items": [
    {
     "s": "While I was reading, my parents was watching TV.",
     "bad": 6,
     "fix": [
      "were"
     ],
     "why": "*my parents* — они, значит *were*: were watching.",
     "wrong": [
      {
       "a": [
        "are"
       ],
       "why": "Рассказ о прошлом — *were*."
      }
     ],
     "pick": {
      "2": "*I was reading* — верно: с I — was. Ошибка во второй части."
     },
     "retry": {
      "s": "While Dad was driving, the kids was singing.",
      "bad": 6,
      "fix": [
       "were"
      ],
      "why": "*the kids* — они, значит *were*: were singing.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Рассказ о прошлом — *were*."
       }
      ],
      "pick": {
       "2": "*Dad was driving* — верно: Dad — он, was. Ошибка во второй части."
      }
     }
    },
    {
     "s": "It was a dark night and the rain was fall heavily.",
     "bad": 9,
     "fix": [
      "falling"
     ],
     "why": "Фон — Past Continuous: was + V-ing — *falling*.",
     "wrong": [
      {
       "a": [
        "fell"
       ],
       "why": "После *was* нужен глагол с -ing: *falling*."
      }
     ],
     "pick": {
      "1": "*It was a dark night* — верно. Ошибка дальше, в фоне."
     },
     "retry": {
      "s": "The fire was crackling and an owl was hoot outside.",
      "bad": 8,
      "fix": [
       "hooting"
      ],
      "why": "Фон — Past Continuous: was + V-ing — *hooting*.",
      "wrong": [
       {
        "a": [
         "hooted"
        ],
        "why": "После *was* нужен глагол с -ing: *hooting*."
       }
      ],
      "pick": {
       "3": "*was crackling* — верно. Ошибка во второй части."
      }
     }
    },
    {
     "s": "While Mum were cooking, I was laying the table.",
     "bad": 2,
     "fix": [
      "was"
     ],
     "why": "*Mum* — она, значит *was*: was cooking.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Рассказ о прошлом — *was*."
      }
     ],
     "pick": {
      "6": "*I was laying* — верно. Ошибка в первой части."
     },
     "retry": {
      "s": "While Tom were sleeping, his dog was guarding the tent.",
      "bad": 2,
      "fix": [
       "was"
      ],
      "why": "*Tom* — он, значит *was*: was sleeping.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Рассказ о прошлом — *was*."
       }
      ],
      "pick": {
       "7": "*his dog was guarding* — верно. Ошибка в первой части."
      }
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перестрой для рассказа",
   "hint": "while + два длинных действия — оба was / were + V-ing. Фон — тоже Past Continuous.",
   "items": [
    {
     "src": "I was reading. My brother was playing games.",
     "task": "Соедини в одно предложение словом while. Начни с While.",
     "answers": [
      "While I was reading, my brother was playing games.",
      "While my brother was playing games, I was reading."
     ],
     "why": "*while* + два действия, которые шли одновременно: оба в Past Continuous.",
     "wrong": [
      {
       "a": [
        "While I read, my brother played games."
       ],
       "why": "Оба действия шли одновременно — оставь Past Continuous: was reading, was playing."
      },
      {
       "a": [
        "While I was reading, my brother were playing games."
       ],
       "why": "*my brother* — он: *was playing*."
      }
     ],
     "other": "Начни так: While I was reading, …",
     "retry": {
      "src": "Mum was cooking. Dad was watching TV.",
      "task": "Соедини в одно предложение словом while. Начни с While.",
      "answers": [
       "While Mum was cooking, Dad was watching TV.",
       "While Dad was watching TV, Mum was cooking."
      ],
      "why": "*while* + два действия, которые шли одновременно: оба в Past Continuous.",
      "wrong": [
       {
        "a": [
         "While Mum cooked, Dad watched TV."
        ],
        "why": "Оба действия шли одновременно — оставь Past Continuous: was cooking, was watching."
       },
       {
        "a": [
         "While Mum was cooking, Dad were watching TV."
        ],
        "why": "*Dad* — он: *was watching*."
       }
      ],
      "other": "Начни так: While Mum was cooking, …"
     }
    },
    {
     "src": "The wind howled and the rain fell.",
     "task": "Сделай из этого фон рассказа: перепиши в Past Continuous.",
     "answers": [
      "The wind was howling and the rain was falling."
     ],
     "why": "Фон — Past Continuous: *was howling*, *was falling*.",
     "wrong": [
      {
       "a": [
        "The wind were howling and the rain were falling."
       ],
       "why": "*the wind*, *the rain* — оно (it): *was*."
      },
      {
       "a": [
        "The wind was howling and the rain fell."
       ],
       "why": "Обе части — фон: *the rain was falling*."
      }
     ],
     "other": "Начни так: The wind was …",
     "retry": {
      "src": "The sun shone and the birds sang.",
      "task": "Сделай из этого фон рассказа: перепиши в Past Continuous.",
      "answers": [
       "The sun was shining and the birds were singing."
      ],
      "why": "Фон — Past Continuous: the sun *was shining*, the birds *were singing*.",
      "wrong": [
       {
        "a": [
         "The sun was shining and the birds was singing."
        ],
        "why": "*the birds* — они: *were singing*."
       },
       {
        "a": [
         "The sun was shineing and the birds were singing."
        ],
        "why": "Немая -e перед -ing выпадает: *shining*."
       }
      ],
      "other": "Начни так: The sun was …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "Проверь was / were, -ing и не спутай фон с событием.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "While we were sleeping, the snow was falling.",
       "ok": true,
       "why": "Всё верно: два действия шли одновременно — оба Past Continuous.",
       "brief": "while + два длинных действия."
      },
      {
       "s": "While Kate playing the piano, her dog was howling.",
       "ok": false,
       "why": "Без *was* нельзя: While Kate *was playing*…",
       "brief": "Нужно was: was playing."
      },
      {
       "s": "It was getting dark and the streets were empty.",
       "ok": true,
       "why": "Всё верно: фон рассказа — was getting.",
       "brief": "Фон — Past Continuous."
      },
      {
       "s": "Suddenly the old door was creaking open.",
       "ok": false,
       "why": "*Suddenly* — событие: *creaked* open (Past Simple).",
       "brief": "Событие — Past Simple: creaked."
      },
      {
       "s": "While the children were singing, the parents was taking photos.",
       "ok": false,
       "why": "*the parents* — они: *were taking*.",
       "brief": "they — were."
      }
     ],
     "why": "while и фон — was / were + V-ing. События (suddenly, then) — Past Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "While I was reading, my cat was sleeping on my knees.",
        "ok": true,
        "why": "Всё верно: два действия шли одновременно — оба Past Continuous.",
        "brief": "while + два длинных действия."
       },
       {
        "s": "While Dad were fixing the car, I was helping him.",
        "ok": false,
        "why": "*Dad* — он: *was fixing*.",
        "brief": "he — was."
       },
       {
        "s": "A cold wind was blowing and leaves were flying everywhere.",
        "ok": true,
        "why": "Всё верно: фон рассказа — Past Continuous.",
        "brief": "Фон — Past Continuous."
       },
       {
        "s": "Then a strange man was knocking at the door.",
        "ok": false,
        "why": "*Then* — событие: a strange man *knocked* (Past Simple).",
        "brief": "Событие — Past Simple: knocked."
       },
       {
        "s": "While the boys were swimming, the girls playing volleyball.",
        "ok": false,
        "why": "Без *were* нельзя: the girls *were playing*.",
        "brief": "Нужно were: were playing."
       }
      ],
      "why": "while и фон — was / were + V-ing. События (suddenly, then) — Past Simple."
     }
    }
   ]
  }
 ]
};
