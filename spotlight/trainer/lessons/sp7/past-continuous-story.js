/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp7-past-continuous-story",
 "grade": 7,
 "group": "10+",
 "module": "Module 4 · In the news",
 "topic": "Past Continuous",
 "title": "Past Continuous в рассказе: The sun was shining…",
 "memo": {
  "rule": "Рассказ или новость часто начинают с *фона*: какая была погода, что делали люди вокруг. Фон — это Past Continuous: {b:was / were} + глагол с {o:-ing}. А то, что *случилось*, — Past Simple.",
  "table": {
   "head": [
    "",
    "Что это",
    "Пример"
   ],
   "rows": [
    [
     "Фон",
     "что *происходило*\n{b:was / were} + V{o:-ing}",
     "It {b:was} rain{o:ing}. People {b:were} hurry{o:ing} home.\nШёл дождь. Люди спешили домой."
    ],
    [
     "Событие",
     "что *случилось*\nPast Simple",
     "Suddenly, the lights {p:went} out.\nВдруг погас свет."
    ]
   ]
  },
  "tables": [
   {
    "title": "Второе was / were после and",
    "head": [
     "",
     "Пример",
     "Почему"
    ],
    "rows": [
     [
      "{g:Можно\nопустить}",
      "He {b:was} walk{o:ing} along *and* (was) talk{o:ing} on the phone.\nОн шёл и говорил по телефону.",
      "оба дела делает *один и тот же* человек"
     ],
     [
      "{r:Нельзя\nопустить}",
      "Tom {b:was} read{o:ing} and his sisters {b:were} play{o:ing}.\nТом читал, а его сёстры играли.",
      "второе дело делают *другие* люди"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "People was hurrying home.",
    "good": "People were hurrying home.",
    "why": "Один — *was*, много — *were*."
   },
   {
    "bad": "The sun was shine.",
    "good": "The sun was shining.",
    "why": "После was / were — глагол с *-ing*."
   },
   {
    "bad": "He was walking and talk on the phone.",
    "good": "He was walking and talking on the phone.",
    "why": "После and — та же форма с *-ing*, только без was."
   }
  ],
  "remember": "Фон рассказа — {b:was / were} + V{o:-ing}. Один человек делает два дела — второе was / were можно не повторять: She was sitting and (was) reading.",
  "examples": [
   {
    "en": "It was a dark winter evening. Snow was falling and people were hurrying home.",
    "ru": "Был тёмный зимний вечер. Шёл снег, люди спешили домой."
   },
   {
    "en": "The sun was shining and the birds were singing.",
    "ru": "Светило солнце, пели птицы."
   },
   {
    "en": "Grandpa was sitting in the garden and reading the newspaper.",
    "ru": "Дедушка сидел в саду и читал газету."
   },
   {
    "en": "Suddenly, a strange car stopped outside our house.",
    "ru": "Вдруг у нашего дома остановилась странная машина. (событие)"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Начни рассказ",
   "hint": "Фон — что *происходило*: was / were + глагол с -ing. Один — was, много — were.",
   "items": [
    {
     "q": "It was a cold winter evening. Snow ___ and the streets were empty.",
     "opts": [
      {
       "t": "was falling",
       "ok": true,
       "why": "Фон: что происходило — *was falling*. Snow (снег) — один, поэтому was."
      },
      {
       "t": "were falling",
       "why": "*Snow* — один, поэтому *was*: *was falling*."
      },
      {
       "t": "was fall",
       "why": "После was / were нужна форма с -ing: *was falling*."
      }
     ],
     "retry": {
      "q": "It was a hot summer afternoon. The children ___ in the river.",
      "opts": [
       {
        "t": "were swimming",
        "ok": true,
        "why": "Фон: что происходило — *were swimming*. Детей много — were."
       },
       {
        "t": "was swimming",
        "why": "*The children* — много, поэтому *were*: *were swimming*."
       },
       {
        "t": "were swim",
        "why": "После was / were нужна форма с -ing: *were swimming*."
       }
      ]
     }
    },
    {
     "q": "The reporter arrived at nine o'clock. Firefighters ___ the fire and people were standing in the street.",
     "opts": [
      {
       "t": "were fighting",
       "ok": true,
       "why": "Фон: что происходило, когда приехал репортёр, — *were fighting*. Пожарных много — were."
      },
      {
       "t": "was fighting",
       "why": "*Firefighters* — много, поэтому *were fighting*."
      },
      {
       "t": "fighting",
       "why": "Без were нельзя: *were fighting*. Опустить was / were можно только после and, если дело делает тот же человек."
      }
     ],
     "retry": {
      "q": "We got to the beach at noon. The sun ___ and lots of people were playing volleyball.",
      "opts": [
       {
        "t": "was shining",
        "ok": true,
        "why": "Фон: что происходило, когда мы пришли, — *was shining*. Солнце одно — was."
       },
       {
        "t": "were shining",
        "why": "*The sun* — одно, поэтому *was shining*."
       },
       {
        "t": "shining",
        "why": "Без was нельзя: *was shining*. Опустить was / were можно только после and, если дело делает тот же человек."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Фон или событие?",
   "hint": "Фон — was / were + глагол с -ing. Событие — Past Simple (fell, ran, stopped…).",
   "items": [
    {
     "task": "Это начало новости. Нажми на глаголы, которые рисуют фон — что *происходило* (а не что случилось).",
     "text": "It was a stormy night in Bristol. The wind was blowing and rain was falling. Mr Hill was driving home from work. Suddenly, a tree fell onto the road. He stopped just in time.",
     "ok": [
      10,
      14,
      18
     ],
     "notes": {
      "25": "*fell* — Past Simple: это событие, то, что *случилось* (Suddenly…). Не фон.",
      "30": "*stopped* — Past Simple: следующее событие рассказа.",
      "9": "Нажимай на сам глагол с -ing: was *blowing*.",
      "13": "Нажимай на сам глагол с -ing: was *falling*.",
      "17": "Нажимай на сам глагол с -ing: was *driving*.",
      "1": "It was a stormy night — «была ночь»: это просто описание, не Past Continuous. Фон в этом задании — was / were + -ing."
     },
     "why": "Фон: was blowing, was falling, was driving — что происходило. События: fell, stopped — что случилось.",
     "retry": {
      "task": "Это начало рассказа. Нажми на глаголы, которые рисуют фон — что *происходило* (а не что случилось).",
      "text": "It was a quiet Sunday morning. The sun was shining and birds were singing in the park. Two boys were playing football. Then a big dog ran onto the field and took their ball.",
      "ok": [
       9,
       13,
       20
      ],
      "notes": {
       "26": "*ran* — Past Simple: это событие, то, что *случилось* (Then…). Не фон.",
       "31": "*took* — Past Simple: следующее событие рассказа.",
       "8": "Нажимай на сам глагол с -ing: was *shining*.",
       "12": "Нажимай на сам глагол с -ing: were *singing*.",
       "19": "Нажимай на сам глагол с -ing: were *playing*.",
       "1": "It was a quiet Sunday morning — «было утро»: это просто описание, не Past Continuous. Фон в этом задании — was / were + -ing."
      },
      "why": "Фон: was shining, were singing, were playing — что происходило. События: ran, took — что случилось."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Поставь глагол в Past Continuous: was / were + -ing.",
   "hint": "Посмотри, кто делает: один — *was*, много — *were*. Глагол — с -ing.",
   "items": [
    {
     "q": "It was early morning. The town ___ (sleep), but the baker was already at work.",
     "answers": [
      "was sleeping"
     ],
     "why": "Фон: что происходило — *was sleeping*. The town — один, поэтому was.",
     "wrong": [
      {
       "a": [
        "were sleeping"
       ],
       "why": "*The town* — один, поэтому *was sleeping*."
      },
      {
       "a": [
        "was sleep",
        "sleeping"
       ],
       "why": "Нужны обе части: *was* + глагол с -ing — *was sleeping*."
      },
      {
       "a": [
        "slept"
       ],
       "why": "*slept* — просто факт. Здесь фон, картинка «что происходило»: *was sleeping*."
      }
     ],
     "retry": {
      "q": "It was late at night. The baby ___ (cry), and nobody could sleep.",
      "answers": [
       "was crying"
      ],
      "why": "Фон: что происходило — *was crying*. The baby — один, поэтому was.",
      "wrong": [
       {
        "a": [
         "were crying"
        ],
        "why": "*The baby* — один, поэтому *was crying*."
       },
       {
        "a": [
         "was cry",
         "crying"
        ],
        "why": "Нужны обе части: *was* + глагол с -ing — *was crying*."
       },
       {
        "a": [
         "cried"
        ],
        "why": "*cried* — просто факт. Здесь фон, картинка «что происходило»: *was crying*."
       }
      ]
     }
    },
    {
     "q": "When the reporters arrived, lots of people ___ (wait) outside the cinema.",
     "answers": [
      "were waiting"
     ],
     "why": "Фон: что происходило, когда приехали репортёры, — *were waiting*. Людей много — were.",
     "wrong": [
      {
       "a": [
        "was waiting"
       ],
       "why": "*people* — много, поэтому *were waiting*."
      },
      {
       "a": [
        "were wait",
        "waiting"
       ],
       "why": "Нужны обе части: *were* + глагол с -ing — *were waiting*."
      },
      {
       "a": [
        "waited"
       ],
       "why": "*waited* значит, что ждать начали уже после приезда репортёров. А люди ждали *в тот момент* — *were waiting*."
      }
     ],
     "retry": {
      "q": "When we got to the stadium, the fans ___ (sing) and waving flags.",
      "answers": [
       "were singing"
      ],
      "why": "Фон: что происходило, когда мы пришли, — *were singing*. Фанатов много — were.",
      "wrong": [
       {
        "a": [
         "was singing"
        ],
        "why": "*the fans* — много, поэтому *were singing*."
       },
       {
        "a": [
         "were sing",
         "singing"
        ],
        "why": "Нужны обе части: *were* + глагол с -ing — *were singing*."
       },
       {
        "a": [
         "sang"
        ],
        "why": "Дальше идёт *and waving* — значит, первое действие тоже с -ing: *were singing* and (were) waving."
       }
      ]
     }
    },
    {
     "q": "It was a beautiful day. Kate ___ (sit) in the garden and reading a magazine.",
     "answers": [
      "was sitting"
     ],
     "why": "Кейт — одна: *was sitting*. Дальше and reading — второе was опущено, потому что это та же Кейт.",
     "wrong": [
      {
       "a": [
        "were sitting"
       ],
       "why": "*Kate* — одна, поэтому *was sitting*."
      },
      {
       "a": [
        "sat"
       ],
       "why": "Дальше идёт *and reading* — значит, первое действие тоже Past Continuous: *was sitting*."
      },
      {
       "a": [
        "was siting"
       ],
       "why": "sit → *sitting*: короткое слово, гласная между согласными — t удваивается."
      },
      {
       "a": [
        "was sit",
        "sitting"
       ],
       "why": "Нужны обе части: *was* + глагол с -ing — *was sitting*."
      }
     ],
     "retry": {
      "q": "It was a rainy afternoon. Tom ___ (lie) on the sofa and watching TV.",
      "answers": [
       "was lying"
      ],
      "why": "Том — один: *was lying*. Дальше and watching — второе was опущено, потому что это тот же Том.",
      "wrong": [
       {
        "a": [
         "were lying"
        ],
        "why": "*Tom* — один, поэтому *was lying*."
       },
       {
        "a": [
         "lay"
        ],
        "why": "Дальше идёт *and watching* — значит, первое действие тоже Past Continuous: *was lying*."
       },
       {
        "a": [
         "was lieing"
        ],
        "why": "lie → *lying*: ie на конце меняется на y."
       },
       {
        "a": [
         "was lie",
         "lying"
        ],
        "why": "Нужны обе части: *was* + глагол с -ing — *was lying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Пишем новость",
   "hint": "Фон — was / were + -ing. Тот же человек делает второе дело — после and можно без was.",
   "items": [
    {
     "names": [
      "Kate",
      "Tom"
     ],
     "scene": "Кейт и Том пишут заметку для школьной газеты о пожаре в соседнем доме.",
     "lines": [
      {
       "who": 0,
       "t": "Let's start with the scene. It was ten o'clock at night and it ___ hard.",
       "opts": [
        {
         "t": "was raining",
         "ok": true,
         "why": "Фон — что происходило: *was raining*. It — одно, поэтому was."
        },
        {
         "t": "were raining",
         "why": "*It* — одно, поэтому *was raining*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Good. Mr Green was sitting in his kitchen and ___ the news on TV.",
       "opts": [
        {
         "t": "watching",
         "ok": true,
         "why": "Оба дела делает Mr Green — второе was можно опустить: was sitting *and watching*."
        },
        {
         "t": "watches",
         "why": "*watches* — настоящее время, а рассказ о прошлом. Первая часть — was sitting, значит, и вторая — с -ing: *and watching* (was опущено)."
        },
        {
         "t": "watch",
         "why": "Нужна форма с -ing: *watching* (was перед ней опущено)."
        }
       ]
      },
      {
       "who": 0,
       "t": "Then he smelt smoke, right?"
      },
      {
       "who": 1,
       "t": "Yes! His neighbours ___ loud music upstairs, so they didn't notice anything.",
       "opts": [
        {
         "t": "were playing",
         "ok": true,
         "why": "Соседей много — *were playing*. Это фон: что они делали в тот момент."
        },
        {
         "t": "was playing",
         "why": "*neighbours* — много, поэтому *were playing*."
        },
        {
         "t": "playing",
         "why": "Без were нельзя: это уже другие люди, не Mr Green. Нужно *were playing*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And then Mr Green ran upstairs and called them. What a hero!"
      }
     ],
     "why": "Фон — was raining, were playing. Один и тот же человек — was sitting and watching.",
     "retry": {
      "names": [
       "Ben",
       "Lucy"
      ],
      "scene": "Люси рассказывает Бену, как в зоопарке сбежала обезьяна.",
      "lines": [
       {
        "who": 0,
        "t": "Lucy, is it true a monkey escaped at the zoo yesterday?"
       },
       {
        "who": 1,
        "t": "Yes! It was a sunny afternoon and lots of families ___ around the zoo.",
        "opts": [
         {
          "t": "were walking",
          "ok": true,
          "why": "Фон: что происходило — *were walking*. Семей много — were."
         },
         {
          "t": "was walking",
          "why": "*families* — много, поэтому *were walking*."
         },
         {
          "t": "walking",
          "why": "Без were нельзя: *were walking*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And where were you?"
       },
       {
        "who": 1,
        "t": "I was standing near the monkeys and ___ photos.",
        "opts": [
         {
          "t": "taking",
          "ok": true,
          "why": "Оба дела делаю я — второе was можно опустить: was standing *and taking*."
         },
         {
          "t": "takes",
          "why": "*takes* — настоящее время, а рассказ о прошлом. Первая часть — was standing, значит, и вторая — с -ing: *and taking* (was опущено)."
         },
         {
          "t": "take",
          "why": "Нужна форма с -ing: *taking* (was перед ней опущено)."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about the keeper?"
       },
       {
        "who": 1,
        "t": "He ___ the monkeys. Then one of them grabbed his keys and ran away!",
        "opts": [
         {
          "t": "was feeding",
          "ok": true,
          "why": "Смотритель — один: *was feeding*. Это фон: что он делал в тот момент."
         },
         {
          "t": "were feeding",
          "why": "*He* — один, поэтому *was feeding*."
         },
         {
          "t": "feeding",
          "why": "Без was нельзя: *was feeding*."
         }
        ]
       },
       {
        "who": 0,
        "t": "You're kidding!"
       }
      ],
      "why": "Фон — were walking, was feeding. Один и тот же человек — was standing and taking."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Можно ли опустить второе was / were?",
   "hint": "Смотри, *кто* делает второе дело. Тот же человек — можно опустить. Другие люди — нельзя.",
   "items": [
    {
     "cols": [
      "Можно опустить",
      "Нельзя опустить"
     ],
     "why": "Второе was / were опускаем, только если оба дела делает один и тот же человек.",
     "cards": [
      {
       "t": "Sam was sitting on the bus and *was* reading a book.",
       "c": 0,
       "why": "Оба дела — у Сэма, поэтому второе was можно опустить: …and reading a book."
      },
      {
       "t": "Sam was reading and his friends *were* playing cards.",
       "c": 1,
       "why": "Второе дело делают другие (his friends) — were нужно оставить."
      },
      {
       "t": "The girls were laughing and *were* talking loudly.",
       "c": 0,
       "why": "Оба дела — у девочек, поэтому второе were можно опустить: …and talking loudly."
      },
      {
       "t": "Mum was cooking and the twins *were* doing their homework.",
       "c": 1,
       "why": "Второе дело делают другие (the twins) — were нужно оставить."
      },
      {
       "t": "The old man was walking along and *was* singing a song.",
       "c": 0,
       "why": "Оба дела — у старика, поэтому второе was можно опустить: …and singing a song."
      },
      {
       "t": "It was snowing and the children *were* making a snowman.",
       "c": 1,
       "why": "Второе дело делают другие (the children) — were нужно оставить."
      }
     ],
     "retry": {
      "cols": [
       "Можно опустить",
       "Нельзя опустить"
      ],
      "why": "Второе was / were опускаем, только если оба дела делает один и тот же человек.",
      "cards": [
       {
        "t": "Emma was lying on the beach and *was* listening to music.",
        "c": 0,
        "why": "Оба дела — у Эммы, поэтому второе was можно опустить: …and listening to music."
       },
       {
        "t": "Emma was swimming and her parents *were* sitting in a café.",
        "c": 1,
        "why": "Второе дело делают другие (her parents) — were нужно оставить."
       },
       {
        "t": "The boys were running and *were* shouting.",
        "c": 0,
        "why": "Оба дела — у мальчиков, поэтому второе were можно опустить: …and shouting."
       },
       {
        "t": "Dad was driving and the kids *were* singing.",
        "c": 1,
        "why": "Второе дело делают другие (the kids) — were нужно оставить."
       },
       {
        "t": "The reporter was standing in the rain and *was* talking to the camera.",
        "c": 0,
        "why": "Оба дела — у репортёра, поэтому второе was можно опустить: …and talking to the camera."
       },
       {
        "t": "The wind was blowing and people *were* running home.",
        "c": 1,
        "why": "Второе дело делают другие (people) — were нужно оставить."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Это один и тот же человек — соедини через and и не повторяй was / were.",
   "hint": "Убери второе *he / she / they* и второе *was / were*. Глагол с -ing оставь.",
   "items": [
    {
     "src": "Ann was sitting by the window. She was reading a magazine.",
     "answers": [
      "Ann was sitting by the window and reading a magazine."
     ],
     "why": "Обе части про Энн — второе *she was* убираем: …and reading a magazine.",
     "wrong": [
      {
       "a": [
        "Ann was sitting by the window and was reading a magazine.",
        "Ann was sitting by the window and she was reading a magazine."
       ],
       "why": "Так сказать можно, но в задании нужно не повторять: …and *reading* a magazine."
      },
      {
       "a": [
        "Ann was sitting by the window and read a magazine."
       ],
       "why": "После and — та же форма с -ing: *and reading*."
      }
     ],
     "other": "Начни так: Ann was sitting by the window and …",
     "retry": {
      "src": "Grandpa was standing at the bus stop. He was talking on his mobile phone.",
      "answers": [
       "Grandpa was standing at the bus stop and talking on his mobile phone."
      ],
      "why": "Обе части про дедушку — второе *he was* убираем: …and talking on his mobile phone.",
      "wrong": [
       {
        "a": [
         "Grandpa was standing at the bus stop and was talking on his mobile phone.",
         "Grandpa was standing at the bus stop and he was talking on his mobile phone."
        ],
        "why": "Так сказать можно, но в задании нужно не повторять: …and *talking* on his mobile phone."
       },
       {
        "a": [
         "Grandpa was standing at the bus stop and talked on his mobile phone."
        ],
        "why": "После and — та же форма с -ing: *and talking*."
       }
      ],
      "other": "Начни так: Grandpa was standing at the bus stop and …"
     }
    },
    {
     "src": "The boys were running around the park. They were shouting.",
     "answers": [
      "The boys were running around the park and shouting."
     ],
     "why": "Обе части про мальчиков — второе *they were* убираем: …and shouting.",
     "wrong": [
      {
       "a": [
        "The boys were running around the park and were shouting.",
        "The boys were running around the park and they were shouting."
       ],
       "why": "Так сказать можно, но в задании нужно не повторять: …and *shouting*."
      },
      {
       "a": [
        "The boys were running around the park and shouted."
       ],
       "why": "После and — та же форма с -ing: *and shouting*."
      }
     ],
     "other": "Начни так: The boys were running around the park and …",
     "retry": {
      "src": "The tourists were walking along the beach. They were taking photos.",
      "answers": [
       "The tourists were walking along the beach and taking photos."
      ],
      "why": "Обе части про туристов — второе *they were* убираем: …and taking photos.",
      "wrong": [
       {
        "a": [
         "The tourists were walking along the beach and were taking photos.",
         "The tourists were walking along the beach and they were taking photos."
        ],
        "why": "Так сказать можно, но в задании нужно не повторять: …and *taking* photos."
       },
       {
        "a": [
         "The tourists were walking along the beach and took photos."
        ],
        "why": "После and — та же форма с -ing: *and taking*."
       }
      ],
      "other": "Начни так: The tourists were walking along the beach and …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: was или were, есть ли -ing, и *кто* делает второе дело, если was / were опущено.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "rows": [
      {
       "s": "The wind was blowing and the trees were moving.",
       "ok": true,
       "why": "Верно: ветер и деревья — разные, поэтому оба was / were на месте.",
       "brief": "разные — оба was / were нужны."
      },
      {
       "s": "Jack was eating a sandwich and drinking cola.",
       "ok": true,
       "why": "Верно: оба дела делает Джек — второе was опущено.",
       "brief": "тот же Джек — was опущено."
      },
      {
       "s": "People was hurrying home.",
       "ok": false,
       "why": "*People* — много: *were hurrying*.",
       "brief": "people — were."
      },
      {
       "s": "The sun was shine brightly.",
       "ok": false,
       "why": "После was — глагол с -ing: *was shining*.",
       "brief": "нужно shining."
      },
      {
       "s": "Lucy was sitting on the beach and her brothers swimming in the sea.",
       "ok": false,
       "why": "Плавают другие люди (her brothers) — were нельзя опускать: *her brothers were swimming*.",
       "brief": "другие люди — нужно were."
      }
     ],
     "why": "Один — was, много — were, после них -ing. Второе was / were опускаем только у того же человека.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "rows": [
       {
        "s": "It was getting dark and the street lights were coming on.",
        "ok": true,
        "why": "Верно: темнело и зажигались фонари — разные, оба was / were на месте.",
        "brief": "разные — оба нужны."
       },
       {
        "s": "The children was building a sandcastle.",
        "ok": false,
        "why": "*The children* — много: *were building*.",
        "brief": "children — were."
       },
       {
        "s": "Mrs Smith was standing at the door and smiling.",
        "ok": true,
        "why": "Верно: оба дела делает миссис Смит — второе was опущено.",
        "brief": "та же — was опущено."
       },
       {
        "s": "The dog was sleep in front of the fire.",
        "ok": false,
        "why": "После was — глагол с -ing: *was sleeping*.",
        "brief": "нужно sleeping."
       },
       {
        "s": "Dad was reading and the girls playing chess.",
        "ok": false,
        "why": "Играют другие люди (the girls) — were нельзя опускать: *the girls were playing*.",
        "brief": "другие люди — нужно were."
       }
      ],
      "why": "Один — was, много — were, после них -ing. Второе was / were опускаем только у того же человека."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь каждое was / were: подходит ли оно (один / много) и есть ли после него -ing.",
   "items": [
    {
     "s": "It was a cold morning and the children were wait for the school bus.",
     "bad": 9,
     "fix": [
      "waiting"
     ],
     "why": "После were — глагол с -ing: were *waiting*.",
     "wrong": [
      {
       "a": [
        "waited"
       ],
       "why": "После were нужна форма с -ing: *waiting*."
      }
     ],
     "pick": {
      "8": "*were* — верно: детей много. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "It was a hot afternoon and the dogs were sleep under the trees.",
      "bad": 9,
      "fix": [
       "sleeping"
      ],
      "why": "После were — глагол с -ing: were *sleeping*.",
      "wrong": [
       {
        "a": [
         "slept"
        ],
        "why": "После were нужна форма с -ing: *sleeping*."
       }
      ],
      "pick": {
       "8": "*were* — верно: собак много. Ошибка в глаголе после него."
      }
     }
    },
    {
     "s": "The reporter was standing outside the bank and talk to the police.",
     "bad": 8,
     "fix": [
      "talking"
     ],
     "why": "Тот же репортёр — второе was опущено, но глагол всё равно с -ing: and *talking*.",
     "wrong": [
      {
       "a": [
        "talked"
       ],
       "why": "Первая часть — was standing, значит, и вторая — с -ing: *talking*."
      }
     ],
     "pick": {
      "2": "*was* — верно: репортёр один."
     },
     "retry": {
      "s": "Mrs Black was sitting in the café and drink coffee.",
      "bad": 7,
      "fix": [
       "drinking"
      ],
      "why": "Та же миссис Блэк — второе was опущено, но глагол всё равно с -ing: and *drinking*.",
      "wrong": [
       {
        "a": [
         "drank"
        ],
        "why": "Первая часть — was sitting, значит, и вторая — с -ing: *drinking*."
       }
      ],
      "pick": {
       "2": "*was* — верно: миссис Блэк одна."
      }
     }
    },
    {
     "s": "Two policemen was walking along the street.",
     "bad": 2,
     "fix": [
      "were"
     ],
     "why": "Полицейских двое — много: *were* walking.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Это рассказ о прошлом — нужно *were*."
      }
     ],
     "pick": {
      "3": "*walking* — верно. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "The fans was singing loudly in the stadium.",
      "bad": 2,
      "fix": [
       "were"
      ],
      "why": "Фанатов много: *were* singing.",
      "wrong": [
       {
        "a": [
         "is",
         "are"
        ],
        "why": "Это рассказ о прошлом — нужно *were*."
       }
      ],
      "pick": {
       "3": "*singing* — верно. Ошибка в слове перед ним."
      }
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери начало рассказа",
   "say": "Одно слово лишнее.",
   "hint": "Кто → was / were → глагол с -ing. Второе дело того же человека — после and, без was.",
   "items": [
    {
     "ru": "Мистер Браун шёл домой и слушал музыку.",
     "words": [
      "Mr",
      "Brown",
      "was",
      "walking",
      "home",
      "and",
      "listening",
      "to",
      "music"
     ],
     "extra": [
      "listened"
     ],
     "answer": "Mr Brown was walking home and listening to music.",
     "alt": [
      "Mr Brown was listening to music and walking home."
     ],
     "why": "Один человек делает два дела: was walking … and listening (второе was опущено).",
     "extraWhy": {
      "listened": "После and нужна та же форма с -ing: *listening*."
     },
     "retry": {
      "ru": "Девочки сидели в кафе и болтали.",
      "words": [
       "the",
       "girls",
       "were",
       "sitting",
       "in",
       "the",
       "café",
       "and",
       "chatting"
      ],
      "extra": [
       "was"
      ],
      "answer": "The girls were sitting in the café and chatting.",
      "why": "Девочек много — *were*. Второе дело тех же девочек — and chatting, без were.",
      "extraWhy": {
       "was": "*The girls* — много, поэтому were. А после and второе were не нужно."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Фон — was / were + -ing. Событие — Past Simple.",
   "items": [
    {
     "q": "Три фразы рисуют фон рассказа. Какая — событие?",
     "cards": [
      {
       "t": "the wind was blowing",
       "why": "was + -ing — фон: что происходило. Подходит."
      },
      {
       "t": "people were hurrying home",
       "why": "were + -ing — фон. Подходит."
      },
      {
       "t": "snow was falling",
       "why": "was + -ing — фон. Подходит."
      },
      {
       "t": "suddenly the lights went out",
       "ok": true,
       "why": "*went out* — Past Simple, да ещё suddenly: это событие, то, что случилось. Остальные — фон."
      }
     ],
     "why": "was blowing, were hurrying, was falling — фон; went out — событие.",
     "retry": {
      "q": "Три фразы рисуют фон рассказа. Какая — событие?",
      "cards": [
       {
        "t": "the birds were singing",
        "why": "were + -ing — фон: что происходило. Подходит."
       },
       {
        "t": "the sun was shining",
        "why": "was + -ing — фон. Подходит."
       },
       {
        "t": "a car hit a tree",
        "ok": true,
        "why": "*hit* — Past Simple: это событие, то, что случилось. Остальные — фон."
       },
       {
        "t": "children were playing in the park",
        "why": "were + -ing — фон. Подходит."
       }
      ],
      "why": "were singing, was shining, were playing — фон; hit — событие."
     }
    }
   ]
  }
 ]
};
