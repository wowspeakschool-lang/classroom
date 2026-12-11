/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-perfect-continuous",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Perfect Continuous",
 "title": "Past Perfect Continuous: had been waiting for an hour when…",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Perfect Continuous ({g:had} {b:been} V{o:‑ing}) — когда в прошлом что-то *уже длилось какое-то время*, а потом случилось другое событие (или наступил момент в прошлом).",
  "table": {
   "head": [
    "",
    "Как строится",
    "Пример"
   ],
   "rows": [
    [
     "*+*",
     "{g:had} {b:been} + V{o:‑ing}\nодинаково для I, he, they…",
     "We{g:'d} {b:been} wait{o:ing} for two hours when the plane landed.\nМы ждали уже два часа, когда самолёт приземлился."
    ],
    [
     "*−*",
     "{r:hadn't} {b:been} + V{o:‑ing}",
     "She {r:hadn't} {b:been} sleep{o:ing} long when the phone rang.\nОна спала совсем недолго, когда зазвонил телефон."
    ],
    [
     "*?*",
     "{p:How long} {g:had} … {b:been} V{o:‑ing}?",
     "{p:How long} {g:had} you {b:been} walk{o:ing} before you found the hotel?\nСколько вы шли, пока не нашли гостиницу?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Два события в прошлом",
    "head": [
     "",
     "Что было",
     "Форма"
    ],
    "rows": [
     [
      "*1*",
      "*длилось* какое-то время:\n{p:for} + срок, {p:since} + начало",
      "{g:had} {b:been} V{o:‑ing}\nhad been walking"
     ],
     [
      "*2*",
      "потом *случилось*:\n{p:when}, {p:before}, {p:until}…",
      "Past Simple\narrived, rang, found"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "We have been waiting for an hour when the bus came.",
    "good": "We had been waiting for an hour when the bus came.",
    "why": "Всё уже в прошлом (came) — *had*, не have."
   },
   {
    "bad": "They were walking for five hours before they found the campsite.",
    "good": "They had been walking for five hours before they found the campsite.",
    "why": "Сколько длилось *до* другого события — *had been* + V‑ing."
   },
   {
    "bad": "She had been wait for ages.",
    "good": "She had been waiting for ages.",
    "why": "После been — всегда V{o:‑ing}."
   }
  ],
  "remember": "Сначала что-то долго *длилось* → {g:had} {b:been} V{o:‑ing}; потом *случилось* другое → Past Simple (arrived, rang).",
  "note": "had часто сокращают: I'd, we'd, she'd been… По-русски обычно просто прошедшее время: «Мы ждали уже два часа, когда…».",
  "examples": [
   {
    "en": "We had been travelling for ten hours when we finally reached the hotel.",
    "ru": "Мы ехали уже десять часов, когда наконец добрались до гостиницы."
   },
   {
    "en": "It had been raining since morning, so we stayed in the tent.",
    "ru": "Дождь шёл с самого утра, поэтому мы остались в палатке."
   },
   {
    "en": "How long had you been waiting before the guide arrived?",
    "ru": "Сколько вы ждали, пока не пришёл гид?"
   },
   {
    "en": "I hadn't been swimming for long when I saw a jellyfish.",
    "ru": "Я плавал совсем недолго, когда увидел медузу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "had been + V-ing: что-то уже длилось (for / since) до другого события в прошлом.",
   "items": [
    {
     "q": "We ___ at the airport for five hours when they finally called our flight.",
     "opts": [
      {
       "t": "had been waiting",
       "ok": true,
       "why": "Ждали пять часов *до* другого события в прошлом (called) → *had been waiting*."
      },
      {
       "t": "have been waiting",
       "why": "have been — это о том, что длится до сих пор. Здесь всё в прошлом (called) → *had been waiting*."
      },
      {
       "t": "were waiting",
       "why": "were waiting — просто «ждали в тот момент». С for five hours (сколько уже длилось до события) → *had been waiting*."
      }
     ],
     "retry": {
      "q": "Tom ___ on the beach for an hour when it started to rain.",
      "opts": [
       {
        "t": "had been lying",
        "ok": true,
        "why": "Лежал уже час *до* того, как начался дождь → *had been lying*."
       },
       {
        "t": "has been lying",
        "why": "has been — о том, что длится до сих пор. Здесь всё в прошлом (started) → *had been lying*."
       },
       {
        "t": "was lying",
        "why": "was lying — просто «лежал в тот момент». С for an hour (сколько уже длилось) → *had been lying*."
       }
      ]
     }
    },
    {
     "q": "By the time we reached the campsite, we ___ for six hours.",
     "opts": [
      {
       "t": "had been driving",
       "ok": true,
       "why": "*had been* + V-ing: *had been driving*."
      },
      {
       "t": "had been drive",
       "why": "После been глагол всегда с -ing: *driving*."
      },
      {
       "t": "had driving",
       "why": "Без *been* нельзя: had *been* driving."
      }
     ],
     "retry": {
      "q": "When the guide arrived, the tourists ___ in the sun since ten o'clock.",
      "opts": [
       {
        "t": "had been standing",
        "ok": true,
        "why": "*had been* + V-ing: *had been standing*."
       },
       {
        "t": "had been stand",
        "why": "После been глагол всегда с -ing: *standing*."
       },
       {
        "t": "had standing",
        "why": "Без *been* нельзя: had *been* standing."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что было потом?",
   "say": "Соедини начало и конец: что длилось и что случилось потом?",
   "hint": "had been + V-ing: что-то уже длилось (for / since) до другого события в прошлом.",
   "items": [
    {
     "pairs": [
      {
       "l": "We had been waiting at the airport for five hours",
       "r": "when they finally called our flight.",
       "why": "Ждали пять часов — и наконец объявили посадку."
      },
      {
       "l": "Sam had been swimming for only ten minutes",
       "r": "when he saw a jellyfish next to him.",
       "why": "Плавал всего десять минут — и увидел рядом медузу."
      },
      {
       "l": "They had been walking in the mountains all day",
       "r": "before they found a place for their tent.",
       "why": "Шли весь день, пока не нашли место для палатки."
      },
      {
       "l": "I had been learning Spanish for a year",
       "r": "before I went to Madrid.",
       "why": "Учил испанский год, прежде чем поехал в Мадрид."
      },
      {
       "l": "It had been raining for three days",
       "r": "when the sun finally came out.",
       "why": "Дождь шёл три дня — и наконец выглянуло солнце."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "We had been driving for hours",
        "r": "when the car broke down in the desert.",
        "why": "Ехали несколько часов — и машина сломалась в пустыне."
       },
       {
        "l": "Lily had been sunbathing all morning",
        "r": "when she noticed her red shoulders.",
        "why": "Загорала всё утро — и заметила красные плечи."
       },
       {
        "l": "The tourists had been looking for the museum for an hour",
        "r": "before a police officer showed them the way.",
        "why": "Искали музей час, пока полицейский не показал дорогу."
       },
       {
        "l": "My parents had been saving money for two years",
        "r": "before they booked a cruise.",
        "why": "Копили два года, прежде чем забронировали круиз."
       },
       {
        "l": "The children had been playing on the beach since breakfast",
        "r": "when Mum called them for lunch.",
        "why": "Играли на пляже с завтрака — и мама позвала обедать."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол или for / since",
   "say": "Поставь глагол в Past Perfect Continuous или впиши for / since. Сокращения тоже засчитаем.",
   "hint": "had been + V-ing. for — сколько времени (срок), since — с какого момента (начало).",
   "items": [
    {
     "q": "Lucy ___ (sunbathe) for two hours before she put on any sun cream.",
     "answers": [
      "had been sunbathing",
      "'d been sunbathing"
     ],
     "why": "Загорала два часа *до* другого события в прошлом (put on) → *had been sunbathing*.",
     "wrong": [
      {
       "a": [
        "was sunbathing"
       ],
       "why": "was sunbathing — просто «загорала в тот момент». С for two hours до другого события → *had been sunbathing*."
      },
      {
       "a": [
        "has been sunbathing"
       ],
       "why": "has been — о том, что длится до сих пор. Здесь всё в прошлом → *had been sunbathing*."
      },
      {
       "a": [
        "had been sunbathe",
        "had been sunbatheing"
       ],
       "why": "После been — V-ing, и e в конце выпадает: *sunbathing*."
      }
     ],
     "other": "Нужно: had been sunbathing.",
     "retry": {
      "q": "The children ___ (play) on the beach since breakfast when Mum called them.",
      "answers": [
       "had been playing",
       "'d been playing"
      ],
      "why": "Играли с завтрака *до* другого события в прошлом (called) → *had been playing*.",
      "wrong": [
       {
        "a": [
         "were playing"
        ],
        "why": "were playing — просто «играли в тот момент». С since breakfast до другого события → *had been playing*."
       },
       {
        "a": [
         "have been playing"
        ],
        "why": "have been — о том, что длится до сих пор. Здесь всё в прошлом → *had been playing*."
       },
       {
        "a": [
         "had been play"
        ],
        "why": "После been — V-ing: *playing*."
       }
      ],
      "other": "Нужно: had been playing."
     }
    },
    {
     "q": "We had been travelling ___ six hours when we stopped for a break.",
     "answers": [
      "for"
     ],
     "why": "six hours — срок (сколько) → *for*.",
     "wrong": [
      {
       "a": [
        "since"
       ],
       "why": "since — с какого момента. six hours — срок → *for*."
      }
     ],
     "other": "Нужно: for.",
     "retry": {
      "q": "They had been living in Rome ___ 2019 when they moved to Paris.",
      "answers": [
       "since"
      ],
      "why": "2019 — момент начала → *since*.",
      "wrong": [
       {
        "a": [
         "for"
        ],
        "why": "for — срок (сколько). 2019 — момент начала → *since*."
       }
      ],
      "other": "Нужно: since."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как прошла поездка?",
   "hint": "had been + V-ing: что-то уже длилось (for / since) до другого события в прошлом. Вопрос: How long had you been …?",
   "items": [
    {
     "names": [
      "Kate",
      "Ben"
     ],
     "scene": "Кейт спрашивает Бена, как он съездил в Грецию.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Ben! How was your trip to Greece?"
      },
      {
       "who": 1,
       "t": "Terrible at first! We ___ at the airport for six hours when they finally called our flight.",
       "opts": [
        {
         "t": "had been waiting",
         "ok": true,
         "why": "Ждали шесть часов *до* другого события в прошлом → *had been waiting*."
        },
        {
         "t": "have been waiting",
         "why": "have been — о том, что длится до сих пор. Это уже прошло → *had been waiting*."
        },
        {
         "t": "had been wait",
         "why": "После been — V-ing: *waiting*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Six hours! What ___ all that time?",
       "opts": [
        {
         "t": "had you been doing",
         "ok": true,
         "why": "Вопрос: had стоит перед you → *had you been doing*?"
        },
        {
         "t": "you had been doing",
         "why": "В вопросе had стоит перед you: *had you* been doing?"
        },
        {
         "t": "have you been doing",
         "why": "have you been — о том, что идёт до сих пор. Это уже в прошлом → *had you been doing*?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Reading and sleeping. And when we arrived, it ___ for two days!",
       "opts": [
        {
         "t": "had been raining",
         "ok": true,
         "why": "Дождь шёл уже два дня к моменту приезда (arrived) → *had been raining*."
        },
        {
         "t": "has been raining",
         "why": "has been — до сих пор. Здесь до момента в прошлом (arrived) → *had been raining*."
        },
        {
         "t": "had raining",
         "why": "Без *been* нельзя: had *been* raining."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no! How long ___ there before the sun came out?",
       "opts": [
        {
         "t": "had you been staying",
         "ok": true,
         "why": "How long + *had you been staying* … before …?"
        },
        {
         "t": "did you been staying",
         "why": "did с been не сочетается. Нужно: *had you been staying*?"
        },
        {
         "t": "had you been stay",
         "why": "После been — V-ing: *staying*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Only one day. After that, it was perfect!"
      }
     ],
     "why": "had been waiting, had you been doing, had been raining, had you been staying — всё длилось до другого события в прошлом.",
     "retry": {
      "names": [
       "Mia",
       "Leo"
      ],
      "scene": "Миа рассказывает Лео, как ходила в поход с палаткой.",
      "lines": [
       {
        "who": 1,
        "t": "Mia, how was your camping trip?"
       },
       {
        "who": 0,
        "t": "Exciting! We ___ for five hours when we finally found the lake.",
        "opts": [
         {
          "t": "had been walking",
          "ok": true,
          "why": "Шли пять часов *до* другого события в прошлом (found) → *had been walking*."
         },
         {
          "t": "have been walking",
          "why": "have been — о том, что длится до сих пор. Это уже прошло → *had been walking*."
         },
         {
          "t": "had been walk",
          "why": "После been — V-ing: *walking*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Five hours! ___ all morning?",
        "opts": [
         {
          "t": "Had it been raining",
          "ok": true,
          "why": "Вопрос: had стоит перед it → *Had it been raining*?"
         },
         {
          "t": "It had been raining",
          "why": "Это утверждение, а нужен вопрос: *Had it been* raining?"
         },
         {
          "t": "Has it been raining",
          "why": "has been — до сих пор. Это уже в прошлом → *Had it been raining*?"
         }
        ]
       },
       {
        "who": 0,
        "t": "No, it was sunny. But at the lake Dad couldn't find the tent pegs."
       },
       {
        "who": 1,
        "t": "Oh no! How long ___ before he found them?",
        "opts": [
         {
          "t": "had he been searching",
          "ok": true,
          "why": "How long + *had he been searching* … before …?"
         },
         {
          "t": "did he been searching",
          "why": "did с been не сочетается. Нужно: *had he been searching*?"
         },
         {
          "t": "had he been search",
          "why": "После been — V-ing: *searching*."
         }
        ]
       },
       {
        "who": 0,
        "t": "About an hour! And they ___ in my backpack all that time.",
        "opts": [
         {
          "t": "had been lying",
          "ok": true,
          "why": "Лежали там всё это время, пока папа не нашёл → *had been lying*."
         },
         {
          "t": "have been lying",
          "why": "have been — до сих пор. Колышки уже нашли → *had been lying*."
         },
         {
          "t": "had been lie",
          "why": "После been — V-ing: *lying* (lie → lying)."
         }
        ]
       }
      ],
      "why": "had been walking, Had it been raining, had he been searching, had been lying."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "say": "Переделай, как сказано. Сокращения тоже засчитаем.",
   "hint": "had been + V-ing: что-то уже длилось (for / since) до другого события в прошлом. Вопрос: How long + had + кто + been + V-ing?",
   "items": [
    {
     "src": "Anna started waiting for the bus at three o'clock. The bus came at four.",
     "task": "Одним предложением: Anna … for an hour when the bus came.",
     "answers": [
      "Anna had been waiting for an hour when the bus came.",
      "Anna had been waiting for the bus for an hour when the bus came."
     ],
     "why": "Ждала час *до* другого события в прошлом: *Anna had been waiting* for an hour when the bus came.",
     "wrong": [
      {
       "a": [
        "Anna was waiting for an hour when the bus came."
       ],
       "why": "was waiting — просто «ждала в тот момент». Сколько уже длилось до события → *had been waiting*."
      },
      {
       "a": [
        "Anna has been waiting for an hour when the bus came."
       ],
       "why": "has been — до сих пор. Автобус уже пришёл (came) → *had been waiting*."
      },
      {
       "a": [
        "Anna had been wait for an hour when the bus came."
       ],
       "why": "После been — V-ing: *waiting*."
      }
     ],
     "other": "Нужно: Anna had been waiting for an hour when the bus came.",
     "retry": {
      "src": "The boys started fishing at six in the morning. They caught a fish at nine.",
      "task": "Одним предложением: The boys … for three hours when they caught a fish.",
      "answers": [
       "The boys had been fishing for three hours when they caught a fish."
      ],
      "why": "Рыбачили три часа *до* другого события: *The boys had been fishing* for three hours when they caught a fish.",
      "wrong": [
       {
        "a": [
         "The boys were fishing for three hours when they caught a fish."
        ],
        "why": "were fishing — просто «рыбачили в тот момент». Сколько уже длилось → *had been fishing*."
       },
       {
        "a": [
         "The boys have been fishing for three hours when they caught a fish."
        ],
        "why": "have been — до сих пор. Это уже в прошлом (caught) → *had been fishing*."
       },
       {
        "a": [
         "The boys had been fish for three hours when they caught a fish."
        ],
        "why": "После been — V-ing: *fishing*."
       }
      ],
      "other": "Нужно: The boys had been fishing for three hours when they caught a fish."
     }
    },
    {
     "src": "They had been walking for hours.",
     "task": "Спроси, как долго: How long …?",
     "answers": [
      "How long had they been walking?",
      "How long had they been walking for?"
     ],
     "why": "How long + *had they been walking*?",
     "wrong": [
      {
       "a": [
        "How long they had been walking?"
       ],
       "why": "В вопросе had стоит перед they: How long *had they* been walking?"
      },
      {
       "a": [
        "How long have they been walking?"
       ],
       "why": "have been — до сих пор. Здесь прошлое → *had they been walking*?"
      },
      {
       "a": [
        "How long were they walking?"
       ],
       "why": "Сколько уже длилось до события → *had they been walking*?"
      }
     ],
     "other": "Нужно: How long had they been walking?",
     "retry": {
      "src": "She had been working at the hotel for years.",
      "task": "Спроси, как долго: How long …?",
      "answers": [
       "How long had she been working at the hotel?",
       "How long had she been working at the hotel for?"
      ],
      "why": "How long + *had she been working* at the hotel?",
      "wrong": [
       {
        "a": [
         "How long she had been working at the hotel?"
        ],
        "why": "В вопросе had стоит перед she: How long *had she* been working?"
       },
       {
        "a": [
         "How long has she been working at the hotel?"
        ],
        "why": "has been — до сих пор. Здесь прошлое → *had she been working*?"
       },
       {
        "a": [
         "How long was she working at the hotel?"
        ],
        "why": "Сколько уже длилось → *had she been working*?"
       }
      ],
      "other": "Нужно: How long had she been working at the hotel?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "had been + V-ing: что-то уже длилось (for / since) до другого события в прошлом.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "We had been driving for hours when we saw the sea.",
       "ok": true,
       "why": "Ехали несколько часов до другого события → *had been driving*. Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "I have been waiting for twenty minutes when my friend arrived.",
       "ok": false,
       "why": "Друг уже пришёл (arrived) — всё в прошлом: *I had been waiting*.",
       "brief": "Нужно had been waiting."
      },
      {
       "s": "How long had you been learning English before you went to London?",
       "ok": true,
       "why": "How long + *had you been learning* … before …? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "She had been swim for an hour when it got dark.",
       "ok": false,
       "why": "После been — V-ing: *had been swimming*.",
       "brief": "Нужно swimming."
      },
      {
       "s": "They had been staying at the hotel since two weeks.",
       "ok": false,
       "why": "two weeks — срок → *for*: for two weeks.",
       "brief": "Нужно for."
      }
     ],
     "why": "had been + V-ing; for — срок, since — начало; всё в прошлом — had, не have.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "It had been snowing since Friday when we arrived at the hotel.",
        "ok": true,
        "why": "Снег шёл с пятницы до момента приезда → *had been snowing*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "Dad has been looking for his passport for an hour when he found it.",
        "ok": false,
        "why": "Нашёл уже (found) — всё в прошлом: *Dad had been looking*.",
        "brief": "Нужно had been looking."
       },
       {
        "s": "We had been travelling for ten hours before we stopped.",
        "ok": true,
        "why": "Ехали десять часов до остановки → *had been travelling*. Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "The tourists had been wait for the guide since nine.",
        "ok": false,
        "why": "После been — V-ing: *had been waiting*.",
        "brief": "Нужно waiting."
       },
       {
        "s": "Max had been surfing for 10 o'clock when the waves got too big.",
        "ok": false,
        "why": "10 o'clock — момент начала → *since*: since 10 o'clock.",
        "brief": "Нужно since."
       }
      ],
      "why": "had been + V-ing; for — срок, since — начало; всё в прошлом — had, не have."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "Кто + had been + V-ing + for / since …, потом when + Past Simple.",
   "items": [
    {
     "ru": "Мы плавали уже час, когда начался шторм.",
     "words": [
      "We",
      "had",
      "been",
      "swimming",
      "for",
      "an",
      "hour",
      "when",
      "the",
      "storm",
      "started."
     ],
     "extra": [
      "have"
     ],
     "answer": "We had been swimming for an hour when the storm started.",
     "why": "Плавали час *до* другого события: *We had been swimming* for an hour when the storm started.",
     "extraWhy": {
      "have": "Всё в прошлом (started) → *had*, не have."
     },
     "other": "Начни с We had been swimming …",
     "retry": {
      "ru": "Они шли с самого утра, когда увидели деревню.",
      "words": [
       "They",
       "had",
       "been",
       "walking",
       "since",
       "the",
       "morning",
       "when",
       "they",
       "saw",
       "the",
       "village."
      ],
      "extra": [
       "for"
      ],
      "answer": "They had been walking since the morning when they saw the village.",
      "why": "Шли с утра *до* другого события: *They had been walking since* the morning when they saw the village.",
      "extraWhy": {
       "for": "the morning — момент начала → *since*, не for."
      },
      "other": "Начни с They had been walking …",
      "alt": [
       "When they saw the village, they had been walking since the morning."
      ]
     },
     "alt": [
      "When the storm started, we had been swimming for an hour."
     ]
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что уже длилось?",
   "hint": "Ищи had been + V-ing: действие уже длилось, когда случилось другое.",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые стоят после had been.",
     "text": "Last summer we went to Rome. We had been planning the trip since January. On the first day we had been walking for five hours when Dad finally found a café. In the evening we went swimming in the hotel pool.",
     "ok": [
      9,
      21
     ],
     "notes": {
      "36": "went swimming — «ходили плавать», это просто Past Simple (went), не had been.",
      "28": "found — Past Simple: то, что *случилось потом*.",
      "3": "went — Past Simple, без had been."
     },
     "why": "had been planning (с января), had been walking (пять часов) — длилось до другого события. went, found — Past Simple.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые стоят после had been.",
      "text": "Last year we went to Scotland. We had been saving money for the trip since spring. On the second day we had been climbing for three hours when it started to snow. After that we went skiing every morning.",
      "ok": [
       9,
       23
      ],
      "notes": {
       "36": "went skiing — «ходили на лыжах», это Past Simple (went), не had been.",
       "29": "started — Past Simple: то, что *случилось потом*.",
       "3": "went — Past Simple, без had been."
      },
      "why": "had been saving (с весны), had been climbing (три часа) — длилось до другого события. went, started — Past Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "had (не have / has) + been + V-ing.",
   "items": [
    {
     "s": "We had been wait for the train for forty minutes when it arrived.",
     "bad": 3,
     "fix": [
      "waiting"
     ],
     "why": "После been — V-ing: had been *waiting*.",
     "wrong": [
      {
       "a": [
        "waited"
       ],
       "why": "После been — не -ed, а -ing: *waiting*."
      }
     ],
     "pick": {
      "1": "*had* — верно: всё в прошлом. Ошибка в глаголе после been."
     },
     "retry": {
      "s": "She has been working at the hotel for ten years when she met her husband.",
      "bad": 1,
      "fix": [
       "had"
      ],
      "why": "Она уже встретила мужа (met) — всё в прошлом: *had* been working.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "have / has — о том, что длится до сих пор. Здесь прошлое → *had*."
       },
       {
        "a": [
         "was"
        ],
        "why": "was been — так не бывает. Нужно *had* been working."
       }
      ],
      "pick": {
       "3": "*working* — верно: после been — V-ing. Ошибка в другом слове."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Past Perfect Continuous: had + been + V-ing.",
   "items": [
    {
     "q": "Три фразы — правильный Past Perfect Continuous. Какая — нет?",
     "cards": [
      {
       "t": "had been went",
       "ok": true,
       "why": "Лишнее: после been нужен V-ing: *had been going*."
      },
      {
       "t": "had been sleeping",
       "why": "Подходит: had + been + sleeping."
      },
      {
       "t": "had been travelling",
       "why": "Подходит: had + been + travelling."
      },
      {
       "t": "had been sitting",
       "why": "Подходит: had + been + sitting."
      }
     ],
     "why": "had been + V-ing: sleeping, travelling, sitting. had been went — ошибка.",
     "retry": {
      "q": "Три фразы — правильный Past Perfect Continuous. Какая — нет?",
      "cards": [
       {
        "t": "has been raining",
        "ok": true,
        "why": "Лишнее: has been — это о настоящем (до сих пор). В прошлом — *had been raining*."
       },
       {
        "t": "had been raining",
        "why": "Подходит: had + been + raining."
       },
       {
        "t": "hadn't been waiting",
        "why": "Подходит: hadn't + been + waiting."
       },
       {
        "t": "had been packing",
        "why": "Подходит: had + been + packing."
       }
      ],
      "why": "had / hadn't been + V-ing. has been — это уже другое время."
     }
    }
   ]
  }
 ]
};
