/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-perfect",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Perfect",
 "title": "Past Perfect: had left — что было раньше",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Perfect (had + V3) — «прошлое в прошлом»: действие случилось *раньше* другого прошлого действия или *к* какому-то моменту в прошлом.",
  "table": {
   "title": "Как строится",
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "+",
     "{b:had} + V3\nдля всех лиц",
     "She {b:had left}.\nОна (уже) ушла."
    ],
    [
     "−",
     "{r:hadn't} + V3",
     "We {r:hadn't seen} it.\nМы этого (ещё) не видели."
    ]
   ]
  },
  "tables": [
   {
    "title": "Что было раньше?",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Раньше другого действия",
      "The plane {b:had taken off} when we {o:got} to the airport.\nСамолёт уже взлетел, когда мы добрались до аэропорта."
     ],
     [
      "Раньше момента в прошлом\n{p:by 10 pm, by Friday, by the time…}",
      "{p:By 10 pm} we {b:had reached} the hotel.\nК 10 вечера мы уже добрались до отеля."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "When we arrived, the train already left.",
    "good": "When we arrived, the train had already left.",
    "why": "Поезд ушёл *раньше*, чем мы пришли, — had + V3."
   },
   {
    "bad": "She had wrote three postcards by lunch.",
    "good": "She had written three postcards by lunch.",
    "why": "После had — третья форма: write — wrote — *written*."
   },
   {
    "bad": "By Friday we have seen all the sights.",
    "good": "By Friday we had seen all the sights.",
    "why": "Пятница — в прошлом, значит *had*, а не have."
   }
  ],
  "remember": "Два действия в прошлом: то, что было *раньше*, — {b:had} + V3; то, что позже, — {o:V2 / -ed}.",
  "note": "had сокращается: I'd, she'd, they'd. Подсказки: already, just, never, by, by the time, when. V3 неправильных глаголов — по таблице Irregular Verbs.",
  "examples": [
   {
    "en": "When we got to the station, the train had already left.",
    "ru": "Когда мы добрались до вокзала, поезд уже ушёл."
   },
   {
    "en": "By the time we arrived at the beach, the sun had gone down.",
    "ru": "К тому времени, как мы пришли на пляж, солнце уже село."
   },
   {
    "en": "I had never flown before that holiday.",
    "ru": "До той поездки я никогда не летал на самолёте."
   },
   {
    "en": "Tom had tidied up all the rooms when the children returned from school.",
    "ru": "Том уже убрал все комнаты, когда дети вернулись из школы."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Что случилось раньше другого прошлого действия — had + V3.",
   "items": [
    {
     "q": "When we got to the station, the train ___.",
     "opts": [
      {
       "t": "had already left",
       "ok": true,
       "why": "Поезд ушёл *раньше*, чем мы пришли: *had already left*."
      },
      {
       "t": "has already left",
       "why": "*has left* — Present Perfect, связь с «сейчас». А рассказ о прошлом: *had already left*."
      },
      {
       "t": "was leaving",
       "why": "*was leaving* — поезд как раз отходил. А *already* — он уже ушёл: *had already left*."
      }
     ],
     "retry": {
      "q": "When I opened the fridge, someone ___ all the ice cream!",
      "opts": [
       {
        "t": "had eaten",
        "ok": true,
        "why": "Мороженое съели *раньше*, чем я открыл холодильник: *had eaten*."
       },
       {
        "t": "has eaten",
        "why": "*has eaten* — Present Perfect, связь с «сейчас». А рассказ о прошлом: *had eaten*."
       },
       {
        "t": "was eating",
        "why": "*was eating* — кто-то как раз ел. А мороженого уже не было: *had eaten*."
       }
      ]
     }
    },
    {
     "q": "By the end of the holiday, Ella ___ more than a hundred photos.",
     "opts": [
      {
       "t": "had taken",
       "ok": true,
       "why": "К моменту в прошлом (*by the end of the holiday*) — had + V3: *had taken*."
      },
      {
       "t": "had took",
       "why": "После had — третья форма: take — took — *taken*."
      },
      {
       "t": "has taken",
       "why": "Конец отпуска — в прошлом, поэтому *had*, а не has."
      }
     ],
     "retry": {
      "q": "By 2020 my grandparents ___ to thirty countries.",
      "opts": [
       {
        "t": "had been",
        "ok": true,
        "why": "К моменту в прошлом (*by 2020*) — had + V3: *had been*."
       },
       {
        "t": "had went",
        "why": "После had — третья форма: go — went — *gone*; а «побывали» — *had been*."
       },
       {
        "t": "have been",
        "why": "2020 год — в прошлом, поэтому *had*, а не have."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Perfect. Сокращение 'd тоже засчитаем.",
   "hint": "had + третья форма глагола. Неправильные — по таблице: go — went — gone.",
   "items": [
    {
     "q": "When we arrived at the hotel, we realised that we ___ (forget) our passports.",
     "answers": [
      "had forgotten",
      "'d forgotten"
     ],
     "why": "Забыли *раньше*, чем это заметили: forget — forgot — *forgotten*.",
     "wrong": [
      {
       "a": [
        "had forgot",
        "had forgetted"
       ],
       "why": "Нужна третья форма: forget — forgot — *forgotten*."
      },
      {
       "a": [
        "forgot",
        "have forgotten"
       ],
       "why": "Забыли раньше другого прошлого действия — нужно *had forgotten*."
      }
     ],
     "other": "Нужно had + V3 от forget.",
     "retry": {
      "q": "When Mia got to the beach, she realised that she ___ (lose) her new sunglasses.",
      "answers": [
       "had lost",
       "'d lost"
      ],
      "why": "Потеряла *раньше*, чем это заметила: lose — lost — *lost*.",
      "wrong": [
       {
        "a": [
         "had losed",
         "had loosed"
        ],
        "why": "lose — неправильный глагол: lose — lost — *lost*."
       },
       {
        "a": [
         "lost",
         "has lost"
        ],
        "why": "Потеряла раньше другого прошлого действия — нужно *had lost*."
       }
      ],
      "other": "Нужно had + V3 от lose."
     }
    },
    {
     "q": "By the time the guide arrived, the tourists ___ (buy) their tickets.",
     "answers": [
      "had bought",
      "'d bought"
     ],
     "why": "К моменту прихода гида билеты уже купили: buy — bought — *bought*.",
     "wrong": [
      {
       "a": [
        "had buyed",
        "had buy"
       ],
       "why": "buy — неправильный глагол: buy — bought — *bought*."
      },
      {
       "a": [
        "bought",
        "have bought"
       ],
       "why": "Купили раньше другого прошлого действия — нужно *had bought*."
      }
     ],
     "other": "Нужно had + V3 от buy.",
     "retry": {
      "q": "By 9 o'clock we ___ (eat) breakfast and packed the car.",
      "answers": [
       "had eaten",
       "'d eaten"
      ],
      "why": "К 9 часам завтрак уже был позади: eat — ate — *eaten*.",
      "wrong": [
       {
        "a": [
         "had ate",
         "had eated"
        ],
        "why": "Нужна третья форма: eat — ate — *eaten*."
       },
       {
        "a": [
         "ate",
         "have eaten"
        ],
        "why": "К моменту в прошлом — нужно *had eaten*."
       }
      ],
      "other": "Нужно had + V3 от eat."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Раньше или позже?",
   "say": "Каждое предложение разбито на две части. Разложи части: что случилось раньше, а что позже.",
   "hint": "Раньше — had + V3. Позже — Past Simple.",
   "items": [
    {
     "cols": [
      "Случилось раньше",
      "Случилось позже"
     ],
     "why": "Past Perfect (had + V3) показывает, что было раньше. Past Simple — что было потом.",
     "cards": [
      {
       "t": "the film had started",
       "c": 0,
       "why": "*had started* — фильм начался раньше."
      },
      {
       "t": "when we got to the cinema",
       "c": 1,
       "why": "*got* — пришли уже после начала."
      },
      {
       "t": "the shop had closed",
       "c": 0,
       "why": "*had closed* — магазин закрылся раньше."
      },
      {
       "t": "when Dad arrived",
       "c": 1,
       "why": "*arrived* — папа пришёл позже."
      },
      {
       "t": "Kate had gone home",
       "c": 0,
       "why": "*had gone* — Кейт ушла раньше."
      },
      {
       "t": "when I came to the party",
       "c": 1,
       "why": "*came* — я пришёл позже."
      }
     ],
     "retry": {
      "cols": [
       "Случилось раньше",
       "Случилось позже"
      ],
      "why": "Past Perfect (had + V3) показывает, что было раньше. Past Simple — что было потом.",
      "cards": [
       {
        "t": "the bus had left",
        "c": 0,
        "why": "*had left* — автобус ушёл раньше."
       },
       {
        "t": "when we reached the stop",
        "c": 1,
        "why": "*reached* — пришли позже."
       },
       {
        "t": "the rain had stopped",
        "c": 0,
        "why": "*had stopped* — дождь кончился раньше."
       },
       {
        "t": "when we went out",
        "c": 1,
        "why": "*went out* — вышли позже."
       },
       {
        "t": "my friends had eaten all the pizza",
        "c": 0,
        "why": "*had eaten* — съели раньше."
       },
       {
        "t": "when I joined them",
        "c": 1,
        "why": "*joined* — я присоединился позже."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Неудачный день в Риме",
   "hint": "Что случилось раньше другого прошлого действия — had + V3.",
   "items": [
    {
     "names": [
      "Jess",
      "Nick"
     ],
     "scene": "Джесс рассказывает Нику про день в Риме.",
     "lines": [
      {
       "who": 1,
       "t": "Did you see the Colosseum?"
      },
      {
       "who": 0,
       "t": "No! When we got there, it ___ for the day.",
       "opts": [
        {
         "t": "had closed",
         "ok": true,
         "why": "Закрылся *раньше*, чем мы пришли: *had closed*."
        },
        {
         "t": "closed",
         "why": "Тогда бы вышло «пришли — и он закрылся». А он был закрыт уже: *had closed*."
        },
        {
         "t": "has closed",
         "why": "Рассказ о прошлом: *had*, а не has."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! And the Trevi Fountain?"
      },
      {
       "who": 0,
       "t": "We went there in the evening, but I was sad. I ___ all my coins on ice cream!",
       "opts": [
        {
         "t": "had spent",
         "ok": true,
         "why": "Потратила *раньше*, чем пришла к фонтану: *had spent*."
        },
        {
         "t": "had spended",
         "why": "spend — неправильный глагол: spend — spent — *spent*."
        },
        {
         "t": "have spent",
         "why": "Рассказ о прошлом: *had*, а не have."
        }
       ]
      },
      {
       "who": 1,
       "t": "Ha-ha! So you couldn't throw a coin into the fountain?"
      },
      {
       "who": 0,
       "t": "No problem! Dad ___ some coins for me.",
       "opts": [
        {
         "t": "had kept",
         "ok": true,
         "why": "Папа отложил монеты *раньше*: *had kept*. keep — kept — kept."
        },
        {
         "t": "had keeped",
         "why": "keep — неправильный глагол: keep — kept — *kept*."
        },
        {
         "t": "has kept",
         "why": "Рассказ о прошлом: *had*, а не has."
        }
       ]
      }
     ],
     "why": "Что случилось раньше другого прошлого действия — had + V3.",
     "retry": {
      "names": [
       "Sam",
       "Lucy"
      ],
      "scene": "Сэм рассказывает Люси про поездку на концерт.",
      "lines": [
       {
        "who": 1,
        "t": "Did you enjoy the concert?"
       },
       {
        "who": 0,
        "t": "Not really. When we arrived, the band ___ playing already!",
        "opts": [
         {
          "t": "had started",
          "ok": true,
          "why": "Начали *раньше*, чем мы пришли: *had started*."
         },
         {
          "t": "started",
          "why": "Тогда бы вышло «пришли — и они начали». А *already* — уже начали: *had started*."
         },
         {
          "t": "has started",
          "why": "Рассказ о прошлом: *had*, а не has."
         }
        ]
       },
       {
        "who": 1,
        "t": "Why were you late?"
       },
       {
        "who": 0,
        "t": "My sister ___ her ticket at home, so we went back for it.",
        "opts": [
         {
          "t": "had left",
          "ok": true,
          "why": "Оставила *раньше*, чем пришлось возвращаться: *had left*."
         },
         {
          "t": "had leaved",
          "why": "leave — неправильный глагол: leave — left — *left*."
         },
         {
          "t": "have left",
          "why": "Рассказ о прошлом и *my sister* — *had left*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Poor you! I ___ never been to a concert before last summer.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "До прошлого лета (момент в прошлом) — *had never been*."
         },
         {
          "t": "have",
          "why": "Речь о времени *до* прошлого лета — *had*, а не have."
         },
         {
          "t": "was",
          "why": "Past Perfect строится с *had*: had never been."
         }
        ]
       }
      ],
      "why": "Что случилось раньше другого прошлого действия или момента — had + V3."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Что было раньше?",
   "say": "Прочитай предложение и реши, верно ли утверждение после стрелки.",
   "hint": "had + V3 — это было раньше. Past Simple после when — позже.",
   "items": [
    {
     "q": "Верно ли понято предложение?",
     "rows": [
      {
       "s": "When Dad got to the station, the train had left. → Dad caught the train.",
       "ok": false,
       "why": "*had left* — поезд ушёл раньше, чем папа пришёл. Он не успел.",
       "brief": "Не успел."
      },
      {
       "s": "When Dad got to the station, the train left. → Dad was at the station when the train left.",
       "ok": true,
       "why": "*left* — папа пришёл, и потом поезд отошёл. Он был там.",
       "brief": "Был на вокзале."
      },
      {
       "s": "Amy had never seen the sea before her trip to Spain. → Amy saw the sea for the first time in Spain.",
       "ok": true,
       "why": "*had never seen* до поездки — значит, впервые увидела там.",
       "brief": "Впервые в Испании."
      },
      {
       "s": "By 8 o'clock we had finished dinner. → We were still eating at 8.",
       "ok": false,
       "why": "*had finished* к 8 — ужин уже закончился.",
       "brief": "Уже поели."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Past Perfect показывает, что действие было *раньше* другого прошлого действия или момента.",
     "retry": {
      "q": "Верно ли понято предложение?",
      "rows": [
       {
        "s": "When we reached the hotel, our friends had gone out. → We met our friends at the hotel.",
        "ok": false,
        "why": "*had gone out* — друзья ушли раньше, чем мы пришли. Мы их не застали.",
        "brief": "Не застали."
       },
       {
        "s": "When we reached the hotel, our friends went out. → Our friends left after we arrived.",
        "ok": true,
        "why": "*went out* — мы пришли, потом они ушли.",
        "brief": "Ушли после."
       },
       {
        "s": "Ben had never travelled by plane before last summer. → Last summer was Ben's first flight.",
        "ok": true,
        "why": "*had never travelled* до прошлого лета — значит, впервые полетел тогда.",
        "brief": "Первый полёт."
       },
       {
        "s": "By noon Kate had climbed to the top. → Kate was still climbing at noon.",
        "ok": false,
        "why": "*had climbed* к полудню — она уже была наверху.",
        "brief": "Уже наверху."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Past Perfect показывает, что действие было *раньше* другого прошлого действия или момента."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Соедини два предложения в одно с when. То, что было раньше, поставь в Past Perfect. Сокращения тоже засчитаем.",
   "hint": "When + позднее действие (Past Simple), раннее действие — had + V3.",
   "items": [
    {
     "src": "The film started. Then we arrived at the cinema. (when)",
     "task": "Начни так: When we arrived at the cinema, …",
     "answers": [
      "When we arrived at the cinema, the film had started.",
      "When we arrived at the cinema, the film had already started."
     ],
     "why": "Фильм начался раньше — *had started*; пришли позже — *arrived*.",
     "wrong": [
      {
       "a": [
        "When we arrived at the cinema, the film started."
       ],
       "why": "Так получится «пришли — и фильм начался». А он начался раньше: *had started*."
      },
      {
       "a": [
        "When we arrived at the cinema, the film has started."
       ],
       "why": "Рассказ о прошлом: *had*, а не has."
      }
     ],
     "other": "Нужно: When we arrived at the cinema, the film had started.",
     "retry": {
      "src": "Our friends ate all the cake. Then we got to the party. (when)",
      "task": "Начни так: When we got to the party, …",
      "answers": [
       "When we got to the party, our friends had eaten all the cake.",
       "When we got to the party, our friends had already eaten all the cake."
      ],
      "why": "Торт съели раньше — *had eaten*; пришли позже — *got*.",
      "wrong": [
       {
        "a": [
         "When we got to the party, our friends ate all the cake."
        ],
        "why": "Так получится «пришли — и они съели». А торт съели раньше: *had eaten*."
       },
       {
        "a": [
         "When we got to the party, our friends had ate all the cake."
        ],
        "why": "После had — третья форма: *eaten*."
       }
      ],
      "other": "Нужно: When we got to the party, our friends had eaten all the cake."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Past Perfect",
   "hint": "Не каждое had — Past Perfect. Ищи had и сразу после него глагол в третьей форме.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме, которые идут после had (Past Perfect).",
     "text": "We had a great holiday in Greece. When we arrived, Mum had already booked a boat trip. By the end of the week we had visited five islands.",
     "ok": [
      13,
      25
     ],
     "notes": {
      "1": "Здесь *had a holiday* — «провели отпуск». Это Past Simple от have, а не Past Perfect.",
      "4": "holiday — существительное. В Past Perfect после had идёт глагол в третьей форме.",
      "9": "arrived — Past Simple: это было позже.",
      "13": "booked — V3 после had: мама забронировала раньше.",
      "25": "visited — V3 после had: к концу недели."
     },
     "why": "Past Perfect — had + V3: *had booked, had visited*. *had a great holiday* — просто «провели отпуск» (Past Simple).",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме, которые идут после had (Past Perfect).",
      "text": "Last summer we had a lot of fun at the lake. When I woke up on the first day, Dad had caught three fish. By lunch my sister had learnt to swim!",
      "ok": [
       21,
       29
      ],
      "notes": {
       "3": "Здесь *had fun* — «веселились». Это Past Simple от have, а не Past Perfect.",
       "5": "Это не глагол. В Past Perfect после had идёт глагол в третьей форме.",
       "13": "woke — Past Simple: это было позже.",
       "21": "caught — V3 после had: папа поймал рыбу раньше.",
       "29": "learnt — V3 после had: к обеду."
      },
      "why": "Past Perfect — had + V3: *had caught, had learnt*. *had a lot of fun* — просто «веселились» (Past Simple)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "К какому-то моменту (by…) + кто + had + V3 + остальное.",
   "items": [
    {
     "ru": "К тому времени, как мы пришли на пляж, солнце уже село.",
     "words": [
      "by",
      "the",
      "time",
      "we",
      "got",
      "to",
      "the",
      "beach,",
      "the",
      "sun",
      "had",
      "gone",
      "down"
     ],
     "answer": "By the time we got to the beach, the sun had gone down.",
     "alt": [
      "The sun had gone down by the time we got to the beach."
     ],
     "why": "Солнце село раньше — *had gone down*; пришли позже — *got*.",
     "extra": [
      "went"
     ],
     "extraWhy": {
      "went": "После had — третья форма: *gone*, а не went."
     },
     "other": "Начни с By the time we got to the beach, потом the sun had…",
     "retry": {
      "ru": "К пятнице мы уже посмотрели все достопримечательности.",
      "words": [
       "by",
       "Friday",
       "we",
       "had",
       "seen",
       "all",
       "the",
       "sights"
      ],
      "answer": "By Friday we had seen all the sights.",
      "alt": [
       "We had seen all the sights by Friday."
      ],
      "why": "К моменту в прошлом (пятница) — *had seen*.",
      "extra": [
       "saw"
      ],
      "extraWhy": {
       "saw": "После had — третья форма: *seen*, а не saw."
      },
      "other": "Начни с By Friday we had…"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь had (а не have / has) и третью форму глагола.",
   "items": [
    {
     "s": "She had wrote three postcards by lunchtime.",
     "bad": 2,
     "fix": [
      "written"
     ],
     "why": "После had — третья форма: write — wrote — *written*.",
     "wrong": [
      {
       "a": [
        "writed",
        "write"
       ],
       "why": "write — неправильный глагол: write — wrote — *written*."
      }
     ],
     "retry": {
      "s": "By the time we woke up, Dad had took the dog for a walk.",
      "bad": 8,
      "fix": [
       "taken"
      ],
      "why": "После had — третья форма: take — took — *taken*.",
      "wrong": [
       {
        "a": [
         "taked",
         "take"
        ],
        "why": "take — неправильный глагол: take — took — *taken*."
       }
      ],
      "pick": {
       "7": "*had* — верно. Ошибка в форме глагола.",
       "4": "*woke* — верно: это было позже, Past Simple."
      }
     },
     "pick": {
      "1": "*had* — верно. Ошибка в форме глагола."
     }
    },
    {
     "s": "When we got home, someone has broken the window.",
     "bad": 5,
     "fix": [
      "had"
     ],
     "why": "Окно разбили раньше, чем мы пришли (в прошлом), — *had broken*.",
     "opts": [
      "had",
      "have",
      "was"
     ],
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Рассказ о прошлом: *had*, а не have."
      },
      {
       "a": [
        "was"
       ],
       "why": "*someone was broken the window* — так не говорят. Окно разбили раньше, чем мы пришли: *had broken*."
      }
     ],
     "retry": {
      "s": "By 2019 my aunt have lived in five countries.",
      "bad": 4,
      "fix": [
       "had"
      ],
      "why": "К моменту в прошлом (*by 2019*) — *had lived*.",
      "opts": [
       "had",
       "has",
       "was"
      ],
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "2019 год — в прошлом: *had*, а не has."
       },
       {
        "a": [
         "was"
        ],
        "why": "Past Perfect строится с *had*: had lived."
       }
      ],
      "pick": {
       "5": "*lived* — верная третья форма. Ошибка в слове перед ним."
      }
     },
     "pick": {
      "6": "*broken* — верная третья форма. Ошибка в слове перед ним."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини начало и конец",
   "say": "Подбери к каждому началу логичный конец.",
   "hint": "Что было раньше — had + V3. Подбирай по смыслу.",
   "items": [
    {
     "pairs": [
      {
       "l": "When we got to the airport,",
       "r": "our plane had already taken off.",
       "why": "Самолёт улетел раньше — опоздали."
      },
      {
       "l": "By the time the rain started,",
       "r": "we had put up our tent.",
       "why": "Палатку поставили до дождя."
      },
      {
       "l": "I couldn't pay for the taxi because",
       "r": "I had spent all my money.",
       "why": "Деньги кончились раньше."
      },
      {
       "l": "Lisa was nervous because",
       "r": "she had never flown before.",
       "why": "Раньше она никогда не летала."
      },
      {
       "l": "When I opened my suitcase,",
       "r": "I saw that my shampoo had leaked.",
       "why": "Шампунь протёк раньше, чем я открыл чемодан."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "When we reached the museum,",
        "r": "it had closed for the day.",
        "why": "Музей закрылся раньше — не успели."
       },
       {
        "l": "By the time Mum came home,",
        "r": "we had cleaned the whole flat.",
        "why": "Убрали до прихода мамы."
       },
       {
        "l": "I couldn't get into my room because",
        "r": "I had lost the key card.",
        "why": "Ключ-карту потерял раньше."
       },
       {
        "l": "Max was excited because",
        "r": "he had never seen snow before.",
        "why": "Раньше он никогда не видел снег."
       },
       {
        "l": "When I checked my bag,",
        "r": "I realised I had left my passport at home.",
        "why": "Паспорт оставил раньше."
       }
      ]
     }
    }
   ]
  }
 ]
};
