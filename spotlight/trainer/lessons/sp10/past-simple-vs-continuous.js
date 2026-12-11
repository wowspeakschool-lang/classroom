/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-simple-vs-continuous",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Simple vs Past Continuous",
 "title": "Past Simple или Past Continuous: walked или was walking?",
 "memo": {
  "rule": "Past Simple — действие *случилось* (целиком, от начала до конца). Past Continuous — действие *шло*, было в процессе. Сравни три пары.",
  "table": {
   "title": "Past Simple или Past Continuous?",
   "head": [
    "",
    "{o:Past Simple}\nслучилось",
    "{b:Past Continuous}\nшло"
   ],
   "rows": [
    [
     "Указанное время",
     "At 6 we {o:had} dinner.\nВ 6 мы сели ужинать.",
     "At 6 we {b:were having} dinner.\nВ 6 мы как раз ужинали."
    ],
    [
     "Несколько действий",
     "по очереди:\nI {o:got up}, {o:washed} and {o:left}.\nВстал, умылся, ушёл.",
     "одновременно:\nMum {b:was cooking} and Dad {b:was reading}.\nМама готовила, папа читал."
    ],
    [
     "Одно прервало другое",
     "прервало:\nthe phone {o:rang}\nзазвонил телефон",
     "прервали:\nI {b:was reading}\nя читал"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I was walking home when I was seeing an accident.",
    "good": "I was walking home when I saw an accident.",
    "why": "Короткое действие, которое прервало другое, — Past Simple."
   },
   {
    "bad": "Yesterday I was getting up, having a shower and going out.",
    "good": "Yesterday I got up, had a shower and went out.",
    "why": "Действия по очереди — Past Simple."
   }
  ],
  "remember": "Спроси себя: действие *шло* в тот момент? — {b:was / were + V-ing}. Действие *случилось* целиком, одно за другим? — {o:V2 / -ed}.",
  "note": "Сравни: When Dad came home, we {b:were having} dinner (уже ужинали). When Dad came home, we {o:had} dinner (он пришёл — и мы сели ужинать).",
  "examples": [
   {
    "en": "Molly was walking back home when it began to rain.",
    "ru": "Молли шла домой, когда начался дождь."
   },
   {
    "en": "We checked out of the hotel, took a taxi and went to the airport.",
    "ru": "Мы выписались из отеля, взяли такси и поехали в аэропорт."
   },
   {
    "en": "While Dad was packing the car, we were saying goodbye to our friends.",
    "ru": "Пока папа загружал машину, мы прощались с друзьями."
   },
   {
    "en": "At 10 am yesterday our plane was flying over the sea.",
    "ru": "Вчера в 10 утра наш самолёт как раз летел над морем."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Действие шло в тот момент — was / were + V-ing. Случилось целиком или прервало — Past Simple.",
   "items": [
    {
     "q": "We ___ along the river when we saw a family of ducks.",
     "opts": [
      {
       "t": "were walking",
       "ok": true,
       "why": "Прогулка шла, и её прервала встреча с утками: *were walking*."
      },
      {
       "t": "walked",
       "why": "Прогулка не закончилась — она *шла*, когда увидели уток: *were walking*."
      },
      {
       "t": "was walking",
       "why": "С *we* — *were*."
      }
     ],
     "retry": {
      "q": "Dan ___ his bike when a dog ran across the road.",
      "opts": [
       {
        "t": "was riding",
        "ok": true,
        "why": "Поездка шла, и её прервала собака: *was riding*."
       },
       {
        "t": "rode",
        "why": "Поездка не закончилась — она *шла*, когда выбежала собака: *was riding*."
       },
       {
        "t": "were riding",
        "why": "*Dan* — он: *was*."
       }
      ]
     }
    },
    {
     "q": "First Ann ___ her suitcase, then she called a taxi.",
     "opts": [
      {
       "t": "packed",
       "ok": true,
       "why": "Действия по очереди (*first… then*) — Past Simple: *packed*."
      },
      {
       "t": "was packing",
       "why": "Действия идут одно за другим — Past Simple: *packed*."
      },
      {
       "t": "packs",
       "why": "*packs* — настоящее время. Это было в прошлом: *packed*."
      }
     ],
     "retry": {
      "q": "Tom opened the door, ___ in and switched on the light.",
      "opts": [
       {
        "t": "went",
        "ok": true,
        "why": "Действия по очереди — Past Simple: *went*."
       },
       {
        "t": "was going",
        "why": "Действия идут одно за другим — Past Simple: *went*."
       },
       {
        "t": "goes",
        "why": "*goes* — настоящее время. Это было в прошлом: *went*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время нужно?",
   "say": "Какой глагол нужен на месте пропуска: Past Simple или Past Continuous? Разложи предложения.",
   "hint": "Шло в тот момент, было прервано, шло одновременно — Past Continuous. Случилось, прервало, шло по очереди — Past Simple.",
   "items": [
    {
     "cols": [
      "Past Simple",
      "Past Continuous"
     ],
     "why": "Действие шло (в момент, одновременно, его прервали) — Past Continuous. Случилось целиком (по очереди, прервало) — Past Simple.",
     "cards": [
      {
       "t": "I ___ (watch) TV when the lights went out.",
       "c": 1,
       "why": "Смотрел — и свет погас посреди этого: *was watching*."
      },
      {
       "t": "When the lights went out, I ___ (light) a candle.",
       "c": 0,
       "why": "Свет погас — и *потом* я зажёг свечу: *lit*."
      },
      {
       "t": "While Dad ___ (drive), we were singing.",
       "c": 1,
       "why": "Одновременно с пением: *was driving*."
      },
      {
       "t": "At midnight we ___ (still / dance).",
       "c": 1,
       "why": "В полночь танцы ещё шли: *were still dancing*."
      },
      {
       "t": "We ___ (arrive) at the hotel at 10 pm.",
       "c": 0,
       "why": "Приехали — случилось в 10 вечера: *arrived*."
      },
      {
       "t": "She ___ (fall) asleep while she was reading.",
       "c": 0,
       "why": "Уснула — короткое действие посреди чтения: *fell*."
      }
     ],
     "retry": {
      "cols": [
       "Past Simple",
       "Past Continuous"
      ],
      "why": "Действие шло (в момент, одновременно, его прервали) — Past Continuous. Случилось целиком (по очереди, прервало) — Past Simple.",
      "cards": [
       {
        "t": "We ___ (have) lunch when it started to rain.",
        "c": 1,
        "why": "Обедали — и пошёл дождь посреди обеда: *were having*."
       },
       {
        "t": "When it started to rain, we ___ (run) inside.",
        "c": 0,
        "why": "Пошёл дождь — и *потом* мы убежали в дом: *ran*."
       },
       {
        "t": "While Mum ___ (sleep), Dad was reading.",
        "c": 1,
        "why": "Одновременно с чтением: *was sleeping*."
       },
       {
        "t": "At 9 pm the kids ___ (still / play) outside.",
        "c": 1,
        "why": "В 9 вечера игра ещё шла: *were still playing*."
       },
       {
        "t": "Our plane ___ (land) at 5 o'clock.",
        "c": 0,
        "why": "Приземлился — случилось в 5: *landed*."
       },
       {
        "t": "He ___ (cut) his finger while he was cooking.",
        "c": 0,
        "why": "Порезался — короткое действие посреди готовки: *cut*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Simple или Past Continuous.",
   "hint": "Шло, было прервано — was / were + V-ing. Случилось, прервало — V2 / -ed.",
   "items": [
    {
     "q": "We ___ (sit) in a café when it started to snow.",
     "answers": [
      "were sitting"
     ],
     "why": "Сидели — и пошёл снег посреди этого: *were sitting* (t удваивается).",
     "wrong": [
      {
       "a": [
        "sat"
       ],
       "why": "Мы ещё сидели, когда пошёл снег — действие шло: *were sitting*."
      },
      {
       "a": [
        "was sitting"
       ],
       "why": "С *we* — *were*."
      },
      {
       "a": [
        "were siting"
       ],
       "why": "sit → si*tt*ing: t удваивается."
      }
     ],
     "other": "Нужно were + sitting.",
     "retry": {
      "q": "Lily ___ (wait) for the bus when she met an old friend.",
      "answers": [
       "was waiting"
      ],
      "why": "Ждала — и встреча прервала ожидание: *was waiting*.",
      "wrong": [
       {
        "a": [
         "waited"
        ],
        "why": "Она ещё ждала, когда встретила подругу — действие шло: *was waiting*."
       },
       {
        "a": [
         "were waiting"
        ],
        "why": "*Lily* — она: *was*."
       }
      ],
      "other": "Нужно was + waiting."
     }
    },
    {
     "q": "Ann ___ (fall) asleep while she was watching the film.",
     "answers": [
      "fell"
     ],
     "why": "Уснула — короткое действие посреди фильма: fall — *fell*.",
     "wrong": [
      {
       "a": [
        "was falling"
       ],
       "why": "Уснула в один миг — это короткое действие: *fell*."
      },
      {
       "a": [
        "falled",
        "fallen"
       ],
       "why": "fall — неправильный глагол: fall — *fell* — fallen."
      }
     ],
     "other": "Нужен Past Simple от fall.",
     "retry": {
      "q": "Max ___ (lose) his wallet while he was shopping in the market.",
      "answers": [
       "lost"
      ],
      "why": "Потерял — короткое действие посреди покупок: lose — *lost*.",
      "wrong": [
       {
        "a": [
         "was losing"
        ],
        "why": "Потерял в один миг — это короткое действие: *lost*."
       },
       {
        "a": [
         "losed",
         "loosed"
        ],
        "why": "lose — неправильный глагол: lose — *lost* — lost."
       }
      ],
      "other": "Нужен Past Simple от lose."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что случилось в поезде?",
   "hint": "Что шло в тот момент — was / were + V-ing. Что случилось — Past Simple.",
   "items": [
    {
     "names": [
      "Emma",
      "Oliver"
     ],
     "scene": "Эмма рассказывает Оливеру, как ехала поездом в Эдинбург.",
     "lines": [
      {
       "who": 0,
       "t": "The train journey to Edinburgh was so exciting!"
      },
      {
       "who": 1,
       "t": "Why? What happened?"
      },
      {
       "who": 0,
       "t": "At about 3 o'clock I ___ a book.",
       "opts": [
        {
         "t": "was reading",
         "ok": true,
         "why": "В 3 часа чтение шло: *was reading*."
        },
        {
         "t": "read",
         "why": "Здесь важно, что чтение *шло* в тот момент: *was reading*."
        },
        {
         "t": "were reading",
         "why": "С *I* — *was*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Suddenly the train ___ in the middle of a field.",
       "opts": [
        {
         "t": "stopped",
         "ok": true,
         "why": "Короткое действие прервало чтение — Past Simple: *stopped*."
        },
        {
         "t": "was stopping",
         "why": "Поезд остановился вдруг (*suddenly*) — короткое действие: *stopped*."
        },
        {
         "t": "stops",
         "why": "*stops* — настоящее время. Это было в прошлом: *stopped*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh! What did you do?"
      },
      {
       "who": 0,
       "t": "I ___ out of the window and saw a cow on the line!",
       "opts": [
        {
         "t": "looked",
         "ok": true,
         "why": "Действия по очереди (посмотрела — увидела) — Past Simple: *looked*."
        },
        {
         "t": "was looking",
         "why": "Действия идут одно за другим — Past Simple: *looked*."
        },
        {
         "t": "look",
         "why": "*look* — настоящее время. Нужно прошедшее: *looked*."
        }
       ]
      }
     ],
     "why": "Что шло в тот момент — Past Continuous. Что случилось вдруг и что делали по очереди — Past Simple.",
     "retry": {
      "names": [
       "Leo",
       "Grace"
      ],
      "scene": "Лео рассказывает Грейс про вечер в кемпинге.",
      "lines": [
       {
        "who": 0,
        "t": "You won't believe what happened at the campsite!"
       },
       {
        "who": 1,
        "t": "Tell me!"
       },
       {
        "who": 0,
        "t": "At 9 pm we ___ around the campfire.",
        "opts": [
         {
          "t": "were sitting",
          "ok": true,
          "why": "В 9 вечера действие шло: *were sitting*."
         },
         {
          "t": "sat",
          "why": "Здесь важно, что сидели *в тот момент*: *were sitting*."
         },
         {
          "t": "was sitting",
          "why": "С *we* — *were*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Then a bear ___ out of the forest!",
        "opts": [
         {
          "t": "came",
          "ok": true,
          "why": "Короткое действие прервало посиделки — Past Simple: *came*."
         },
         {
          "t": "was coming",
          "why": "Медведь вышел вдруг — короткое действие: *came*."
         },
         {
          "t": "comes",
          "why": "*comes* — настоящее время. Это было в прошлом: *came*."
         }
        ]
       },
       {
        "who": 1,
        "t": "No way! What did you do?"
       },
       {
        "who": 0,
        "t": "We ___ into the car and locked the doors!",
        "opts": [
         {
          "t": "jumped",
          "ok": true,
          "why": "Действия по очереди (запрыгнули — заперли) — Past Simple: *jumped*."
         },
         {
          "t": "were jumping",
          "why": "Действия идут одно за другим — Past Simple: *jumped*."
         },
         {
          "t": "jump",
          "why": "*jump* — настоящее время. Нужно прошедшее: *jumped*."
         }
        ]
       }
      ],
      "why": "Что шло в тот момент — Past Continuous. Что случилось вдруг и что делали по очереди — Past Simple."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что это значит?",
   "say": "Прочитай предложение и реши, верно ли объяснение после стрелки.",
   "hint": "Past Continuous — действие уже шло. Past Simple — случилось (и, если после when, — уже потом).",
   "items": [
    {
     "q": "Верно ли понято предложение?",
     "rows": [
      {
       "s": "When Dad came home, we were having dinner. → We started dinner before Dad came.",
       "ok": true,
       "why": "*were having* — ужин уже шёл, когда папа пришёл.",
       "brief": "Ужин уже шёл."
      },
      {
       "s": "When Dad came home, we had dinner. → We started dinner before Dad came.",
       "ok": false,
       "why": "*had* — сначала папа пришёл, *потом* сели ужинать.",
       "brief": "Ужинали после."
      },
      {
       "s": "At 7 o'clock I was doing my homework. → I started my homework before 7.",
       "ok": true,
       "why": "В 7 часов работа уже шла — значит, начал раньше.",
       "brief": "Начал раньше 7."
      },
      {
       "s": "At 7 o'clock I did my homework. → I was in the middle of my homework at 7.",
       "ok": false,
       "why": "*did* — в 7 часов я *сел* за уроки, а не был посреди них.",
       "brief": "Сел за уроки в 7."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Past Continuous — действие уже шло в тот момент. Past Simple — оно случилось в тот момент или после.",
     "retry": {
      "q": "Верно ли понято предложение?",
      "rows": [
       {
        "s": "When I got to the beach, my friends were swimming. → My friends were already in the water.",
        "ok": true,
        "why": "*were swimming* — уже плавали, когда я пришёл.",
        "brief": "Уже плавали."
       },
       {
        "s": "When I got to the beach, my friends swam. → My friends were already in the water.",
        "ok": false,
        "why": "*swam* — я пришёл, и *потом* они пошли плавать.",
        "brief": "Плавать пошли потом."
       },
       {
        "s": "At 8 pm we were watching a film. → The film started before 8.",
        "ok": true,
        "why": "В 8 фильм уже шёл — значит, начался раньше.",
        "brief": "Начался раньше 8."
       },
       {
        "s": "At 8 pm we watched a film. → The film was in the middle at 8.",
        "ok": false,
        "why": "*watched* — в 8 мы *начали* смотреть фильм.",
        "brief": "Начали в 8."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Past Continuous — действие уже шло в тот момент. Past Simple — оно случилось в тот момент или после."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Что шло — was / were + V-ing, что прервало — Past Simple.",
   "items": [
    {
     "ru": "Мы играли в волейбол, когда Бен поранил ногу.",
     "words": [
      "we",
      "were",
      "playing",
      "volleyball",
      "when",
      "Ben",
      "hurt",
      "his",
      "foot"
     ],
     "answer": "We were playing volleyball when Ben hurt his foot.",
     "alt": [
      "When Ben hurt his foot, we were playing volleyball."
     ],
     "why": "Игра шла — *were playing*; её прервала травма — *hurt*.",
     "extra": [
      "played"
     ],
     "extraWhy": {
      "played": "Игра *шла*, когда Бен поранился: нужно were playing, а не played."
     },
     "other": "Начни с We were playing volleyball, потом when Ben…",
     "retry": {
      "ru": "Папа фотографировал, когда упал в бассейн.",
      "words": [
       "Dad",
       "was",
       "taking",
       "photos",
       "when",
       "he",
       "fell",
       "into",
       "the",
       "pool"
      ],
      "answer": "Dad was taking photos when he fell into the pool.",
      "why": "Съёмка шла — *was taking*; её прервало падение — *fell*.",
      "extra": [
       "took"
      ],
      "extraWhy": {
       "took": "Съёмка *шла*, когда папа упал: нужно was taking, а не took."
      },
      "other": "Начни с Dad was taking photos, потом when he…"
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини со смыслом",
   "say": "Соедини каждое предложение с тем, что оно значит.",
   "hint": "Past Continuous — действие уже шло. Past Simple после when — случилось после.",
   "items": [
    {
     "pairs": [
      {
       "l": "At 9 I was having breakfast.",
       "r": "В 9 я был посреди завтрака.",
       "why": "*was having* — завтрак шёл в 9."
      },
      {
       "l": "At 9 I had breakfast.",
       "r": "В 9 я сел завтракать.",
       "why": "*had* — завтрак случился в 9."
      },
      {
       "l": "When Tom came in, we were singing.",
       "r": "Мы уже пели, когда вошёл Том.",
       "why": "*were singing* — пение уже шло."
      },
      {
       "l": "When Tom came in, we sang.",
       "r": "Том вошёл — и мы запели.",
       "why": "*sang* — запели после его прихода."
      },
      {
       "l": "While I was cooking, Ben was laying the table.",
       "r": "Готовили и накрывали одновременно.",
       "why": "Оба в Past Continuous — одновременно."
      },
      {
       "l": "I cooked dinner and then Ben laid the table.",
       "r": "Сначала ужин, потом стол.",
       "why": "Оба в Past Simple и *then* — по очереди."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "At 5 we were playing tennis.",
        "r": "В 5 мы были посреди игры.",
        "why": "*were playing* — игра шла в 5."
       },
       {
        "l": "At 5 we played tennis.",
        "r": "В 5 мы начали играть.",
        "why": "*played* — игра случилась в 5."
       },
       {
        "l": "When I phoned, Kate was leaving.",
        "r": "Кейт как раз выходила, когда я позвонил.",
        "why": "*was leaving* — уже выходила."
       },
       {
        "l": "When I phoned, Kate left.",
        "r": "Я позвонил — и Кейт ушла.",
        "why": "*left* — ушла после звонка."
       },
       {
        "l": "While Dad was washing the car, I was cutting the grass.",
        "r": "Мыли машину и косили траву одновременно.",
        "why": "Оба в Past Continuous — одновременно."
       },
       {
        "l": "Dad washed the car and then I cut the grass.",
        "r": "Сначала машина, потом трава.",
        "why": "Оба в Past Simple и *then* — по очереди."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Расскажи по-другому",
   "say": "Соедини два предложения в одно с while: действия шли одновременно.",
   "hint": "While + кто + was / were + V-ing, кто + was / were + V-ing.",
   "items": [
    {
     "src": "Mum read a magazine. At the same time, Dad slept in the deckchair. (while)",
     "task": "Начни так: While Mum …",
     "answers": [
      "While Mum was reading a magazine, Dad was sleeping in the deckchair."
     ],
     "why": "Действия шли одновременно — оба в Past Continuous: *was reading*, *was sleeping*.",
     "wrong": [
      {
       "a": [
        "While Mum was reading a magazine, Dad slept in the deckchair."
       ],
       "why": "Папа спал всё это время — тоже Past Continuous: *was sleeping*."
      },
      {
       "a": [
        "While Mum read a magazine, Dad slept in the deckchair."
       ],
       "why": "Действия *шли* одновременно — оба в Past Continuous."
      }
     ],
     "other": "Нужно: While Mum was reading a magazine, Dad was sleeping in the deckchair.",
     "retry": {
      "src": "The boys built a sandcastle. At the same time, their sister collected shells. (while)",
      "task": "Начни так: While the boys …",
      "answers": [
       "While the boys were building a sandcastle, their sister was collecting shells."
      ],
      "why": "Действия шли одновременно — оба в Past Continuous: *were building*, *was collecting*.",
      "wrong": [
       {
        "a": [
         "While the boys were building a sandcastle, their sister collected shells."
        ],
        "why": "Сестра собирала ракушки всё это время — тоже Past Continuous: *was collecting*."
       },
       {
        "a": [
         "While the boys built a sandcastle, their sister collected shells."
        ],
        "why": "Действия *шли* одновременно — оба в Past Continuous."
       },
       {
        "a": [
         "While the boys was building a sandcastle, their sister was collecting shells."
        ],
        "why": "*the boys* — они: *were*."
       }
      ],
      "other": "Нужно: While the boys were building a sandcastle, their sister was collecting shells."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Короткое действие, которое прерывает, и действия по очереди — Past Simple. Длительное — was / were + V-ing.",
   "items": [
    {
     "s": "Sam was cycling to school when he fall off his bike.",
     "bad": 7,
     "fix": [
      "fell"
     ],
     "why": "Короткое действие прервало поездку — Past Simple: fall — *fell*.",
     "wrong": [
      {
       "a": [
        "falled",
        "fallen"
       ],
       "why": "fall — неправильный глагол: fall — *fell* — fallen."
      },
      {
       "a": [
        "falls"
       ],
       "why": "Это было в прошлом: *fell*."
      }
     ],
     "retry": {
      "s": "We were having a picnic when a wasp sting my sister.",
      "bad": 8,
      "fix": [
       "stung"
      ],
      "why": "Короткое действие прервало пикник — Past Simple: sting — *stung*.",
      "wrong": [
       {
        "a": [
         "stinged",
         "stang"
        ],
        "why": "sting — неправильный глагол: sting — *stung* — stung."
       },
       {
        "a": [
         "stings"
        ],
        "why": "Это было в прошлом: *stung*."
       }
      ],
      "pick": {
       "2": "*were having* — верно: пикник шёл. Ошибка в другом глаголе."
      }
     },
     "pick": {
      "2": "*was cycling* — верно: поездка шла. Ошибка в другом глаголе."
     }
    },
    {
     "s": "While I was studying, my brother were playing computer games.",
     "bad": 6,
     "fix": [
      "was"
     ],
     "why": "*my brother* — он: *was playing*.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Это прошлое: *was*."
      }
     ],
     "retry": {
      "s": "While Mum was shopping, the children was eating ice cream.",
      "bad": 6,
      "fix": [
       "were"
      ],
      "why": "*the children* — их много: *were eating*.",
      "wrong": [
       {
        "a": [
         "are"
        ],
        "why": "Это прошлое: *were*."
       }
      ],
      "pick": {
       "7": "*eating* — верно: действия шли одновременно. Ошибка в was / were."
      }
     },
     "pick": {
      "2": "*was studying* — верно. Ошибка в другом месте.",
      "7": "*playing* — верно: действия шли одновременно. Ошибка в was / were."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Past Continuous — действие шло в момент прошлого. Past Simple — случилось целиком.",
   "items": [
    {
     "q": "В четырёх предложениях есть действие, которое *шло* в момент прошлого (Past Continuous). Какое предложение лишнее?",
     "cards": [
      {
       "t": "At noon we were lying on the beach.",
       "why": "Подходит: в полдень действие шло."
      },
      {
       "t": "I was cooking when you called.",
       "why": "Подходит: готовка шла, её прервал звонок."
      },
      {
       "t": "While Ann was skiing, Tom was snowboarding.",
       "why": "Подходит: два действия шли одновременно."
      },
      {
       "t": "The sun was shining all day.",
       "why": "Подходит: солнце светило весь день — фон."
      },
      {
       "t": "We booked the hotel, packed and left.",
       "ok": true,
       "why": "Здесь только Past Simple: действия по очереди, ни одно не «шло». Лишнее."
      }
     ],
     "why": "Past Continuous — действие было в процессе. Цепочка действий по очереди — Past Simple.",
     "retry": {
      "q": "В четырёх предложениях есть действие, которое *шло* в момент прошлого (Past Continuous). Какое предложение лишнее?",
      "cards": [
       {
        "t": "At 6 pm Dad was making pizza.",
        "why": "Подходит: в 6 вечера действие шло."
       },
       {
        "t": "We were sleeping when the alarm rang.",
        "why": "Подходит: сон шёл, его прервал будильник."
       },
       {
        "t": "While I was surfing, Mia was reading.",
        "why": "Подходит: два действия шли одновременно."
       },
       {
        "t": "It was raining all morning.",
        "why": "Подходит: дождь шёл всё утро — фон."
       },
       {
        "t": "She opened the box and took out a key.",
        "ok": true,
        "why": "Здесь только Past Simple: действия по очереди, ни одно не «шло». Лишнее."
       }
      ],
      "why": "Past Continuous — действие было в процессе. Цепочка действий по очереди — Past Simple."
     }
    }
   ]
  }
 ]
};
