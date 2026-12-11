/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-past-continuous-when-while",
 "grade": 10,
 "group": "10+",
 "module": "Module 5 · Holidays",
 "topic": "Past Continuous",
 "title": "Past Continuous: when и while — I was reading when…",
 "video": "10+/10+/Past Tenses Review + travel and holidays/25.09 Webinar 10+ Past Tenses review + travel, holidays.mp4",
 "memo": {
  "rule": "Past Continuous помогает рассказать о *двух* действиях в прошлом: одно длилось, а другое его *прервало* (when) — или оба шли *одновременно* (while).",
  "table": {
   "title": "Две схемы",
   "head": [
    "",
    "Схема и пример"
   ],
   "rows": [
    [
     "Прервали\n{p:when}",
     "{b:длилось} + {p:when} + {o:прервало}\nI {b:was reading} {p:when} the phone {o:rang}.\nЯ читал, когда зазвонил телефон."
    ],
    [
     "Одновременно\n{p:while}",
     "{p:while} + {b:длилось}, {b:длилось}\n{p:While} Dad {b:was driving}, we {b:were singing}.\nПока папа вёл машину, мы пели."
    ]
   ]
  },
  "tables": [
   {
    "title": "when или while?",
    "head": [
     "Слово",
     "После него"
    ],
    "rows": [
     [
      "{p:when} — когда",
      "короткое действие: {o:rang, arrived, fell}"
     ],
     [
      "{p:while} — пока, в то время как",
      "длительное действие: {b:was driving, were swimming}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I was sleeping when the alarm was ringing.",
    "good": "I was sleeping when the alarm rang.",
    "why": "Короткое действие, которое прервало сон, — Past Simple: *rang*."
   },
   {
    "bad": "We were having lunch while it started to rain.",
    "good": "We were having lunch when it started to rain.",
    "why": "Перед коротким действием — *when*, а не while."
   },
   {
    "bad": "While Mum was cooking, Dad setting the table.",
    "good": "While Mum was cooking, Dad was setting the table.",
    "why": "Оба действия шли одновременно — оба в Past Continuous, и у каждого нужен свой was / were."
   }
  ],
  "remember": "Длинное действие — {b:was / were + V-ing}. Короткое, которое его прервало, — {o:V2 / -ed}. {p:when} ставим перед коротким, {p:while} — перед длинным.",
  "note": "Если часть с when / while стоит первой, после неё ставим запятую: When the phone rang, I was reading.",
  "examples": [
   {
    "en": "We were walking along the beach when it started to rain.",
    "ru": "Мы гуляли по пляжу, когда начался дождь."
   },
   {
    "en": "I was taking a selfie when a monkey grabbed my phone!",
    "ru": "Я делал селфи, когда обезьяна схватила мой телефон!"
   },
   {
    "en": "While I was sunbathing, my brother was swimming.",
    "ru": "Пока я загорал, мой брат плавал."
   },
   {
    "en": "While we were waiting for the bus, Kate was reading a guidebook.",
    "ru": "Пока мы ждали автобус, Кейт читала путеводитель."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "Длинное действие — was / were + V-ing. Короткое, которое его прервало, — Past Simple.",
   "items": [
    {
     "q": "I was taking a selfie when a monkey ___ my phone!",
     "opts": [
      {
       "t": "grabbed",
       "ok": true,
       "why": "Короткое действие прервало длинное — Past Simple: *grabbed*."
      },
      {
       "t": "was grabbing",
       "why": "Обезьяна схватила телефон в один миг — это короткое действие: *grabbed*."
      },
      {
       "t": "grabs",
       "why": "*grabs* — настоящее время. Это было в прошлом: *grabbed*."
      }
     ],
     "retry": {
      "q": "We were waiting for our flight when the lights ___ out.",
      "opts": [
       {
        "t": "went",
        "ok": true,
        "why": "Короткое действие прервало ожидание — Past Simple: *went*."
       },
       {
        "t": "were going",
        "why": "Свет погас в один миг — это короткое действие: *went*."
       },
       {
        "t": "go",
        "why": "*go* — настоящее время. Это было в прошлом: *went*."
       }
      ]
     }
    },
    {
     "q": "While Mum ___ the tickets, we were looking after the bags.",
     "opts": [
      {
       "t": "was buying",
       "ok": true,
       "why": "Оба действия шли одновременно (*while*) — оба в Past Continuous: *was buying*."
      },
      {
       "t": "bought",
       "why": "После *while* — длинное действие: *was buying*."
      },
      {
       "t": "were buying",
       "why": "*Mum* — она: *was*, а не were."
      }
     ],
     "retry": {
      "q": "While I was swimming, my parents ___ on the beach.",
      "opts": [
       {
        "t": "were sunbathing",
        "ok": true,
        "why": "Оба действия шли одновременно — оба в Past Continuous: *were sunbathing*."
       },
       {
        "t": "sunbathed",
        "why": "Действия шли одновременно, а не одно после другого: *were sunbathing*."
       },
       {
        "t": "was sunbathing",
        "why": "*my parents* — они: *were*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что случилось?",
   "say": "Соедини: что делали — и что вдруг случилось.",
   "hint": "Подбирай по смыслу: что могло прервать это занятие?",
   "items": [
    {
     "pairs": [
      {
       "l": "We were walking along the beach",
       "r": "when it started to rain.",
       "why": "Гуляли — и пошёл дождь."
      },
      {
       "l": "Dad was driving to the airport",
       "r": "when a tyre burst.",
       "why": "Ехали в аэропорт — и лопнула шина."
      },
      {
       "l": "I was sleeping on the train",
       "r": "when someone took my bag.",
       "why": "Спал в поезде — и украли сумку."
      },
      {
       "l": "Ella was skiing down the hill",
       "r": "when she fell and hurt her knee.",
       "why": "Каталась на лыжах — и упала."
      },
      {
       "l": "They were having a picnic",
       "r": "when ants got into their food.",
       "why": "Был пикник — и муравьи залезли в еду."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "I was swimming in the sea",
        "r": "when I saw a jellyfish.",
        "why": "Плавал — и увидел медузу."
       },
       {
        "l": "We were checking in at the hotel",
        "r": "when the fire alarm went off.",
        "why": "Заселялись — и сработала пожарная сигнализация."
       },
       {
        "l": "Mum was taking a photo of us",
        "r": "when a seagull stole my sandwich.",
        "why": "Фотографировала — и чайка украла бутерброд."
       },
       {
        "l": "The boys were climbing the mountain",
        "r": "when a storm began.",
        "why": "Поднимались в гору — и началась гроза."
       },
       {
        "l": "Kate was reading by the pool",
        "r": "when her phone fell into the water.",
        "why": "Читала у бассейна — и телефон упал в воду."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Раскрой скобки",
   "say": "Впиши глагол в Past Continuous или в Past Simple.",
   "hint": "Длится — was / were + V-ing. Короткое и прерывает — V2 / -ed.",
   "items": [
    {
     "q": "While Dad ___ (drive), Mum was reading the map.",
     "answers": [
      "was driving"
     ],
     "why": "*while* — оба действия шли одновременно: *was driving*.",
     "wrong": [
      {
       "a": [
        "drove"
       ],
       "why": "Папа вёл машину всё это время, одновременно с мамой: *was driving*."
      },
      {
       "a": [
        "were driving"
       ],
       "why": "*Dad* — он: *was*."
      },
      {
       "a": [
        "was driveing"
       ],
       "why": "drive → driv*ing*: e выпадает."
      }
     ],
     "other": "Нужно was + driving.",
     "retry": {
      "q": "While we ___ (wait) at the station, it was snowing heavily.",
      "answers": [
       "were waiting"
      ],
      "why": "*while* — оба действия шли одновременно: *were waiting*.",
      "wrong": [
       {
        "a": [
         "waited"
        ],
        "why": "Мы ждали всё то время, пока шёл снег: *were waiting*."
       },
       {
        "a": [
         "was waiting"
        ],
        "why": "*we* — *were*."
       }
      ],
      "other": "Нужно were + waiting."
     }
    },
    {
     "q": "We were sitting in a café when a famous actor ___ (come) in.",
     "answers": [
      "came"
     ],
     "why": "Короткое действие прервало длинное — Past Simple: come — *came*.",
     "wrong": [
      {
       "a": [
        "was coming"
       ],
       "why": "Актёр вошёл в один миг — это короткое действие: *came*."
      },
      {
       "a": [
        "comed",
        "come"
       ],
       "why": "come — неправильный глагол: come — *came* — come."
      }
     ],
     "other": "Нужен Past Simple от come.",
     "retry": {
      "q": "I was looking at the sea when I ___ (see) a dolphin.",
      "answers": [
       "saw"
      ],
      "why": "Короткое действие прервало длинное — Past Simple: see — *saw*.",
      "wrong": [
       {
        "a": [
         "was seeing"
        ],
        "why": "Увидел в один миг — короткое действие: *saw*."
       },
       {
        "a": [
         "seed",
         "seen",
         "see"
        ],
        "why": "see — неправильный глагол: see — *saw* — seen."
       }
      ],
      "other": "Нужен Past Simple от see."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что прервало?",
   "hint": "Ищи короткое действие в Past Simple, которое случилось *посреди* длинного (was / were + V-ing).",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple, которые *прервали* длинное действие.",
     "text": "We were walking in the old town when it started to rain. We ran into a museum. While we were looking at the paintings, the sun came out again.",
     "ok": [
      9,
      26
     ],
     "notes": {
      "2": "were walking — длинное действие, его прервали.",
      "9": "started — короткое действие: начался дождь и прервал прогулку.",
      "13": "ran — тоже Past Simple, но оно ничего не прерывает: просто следующее действие.",
      "20": "were looking — длинное действие.",
      "26": "came — короткое действие: солнце вышло, пока смотрели картины."
     },
     "why": "Прерывают длинное действие *started* (дождь) и *came* (солнце). *ran* — просто следующее действие в рассказе.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple, которые *прервали* длинное действие.",
      "text": "I was lying on the beach when a ball hit me on the head. A boy ran up and said sorry. While he was talking, his dog took my towel!",
      "ok": [
       9,
       27
      ],
      "notes": {
       "2": "was lying — длинное действие, его прервали.",
       "9": "hit — короткое действие: мяч ударил и прервал отдых.",
       "16": "ran — Past Simple, но оно ничего не прерывает: просто следующее действие.",
       "19": "said — тоже просто следующее действие.",
       "24": "was talking — длинное действие.",
       "27": "took — короткое действие: собака схватила полотенце, пока мальчик говорил."
      },
      "why": "Прерывают длинное действие *hit* (мяч) и *took* (собака). *ran* и *said* — просто следующие действия."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Ужасный день на море",
   "hint": "when — перед коротким действием (Past Simple), while — перед длинным (was / were + V-ing).",
   "items": [
    {
     "names": [
      "Jack",
      "Ruby"
     ],
     "scene": "Джек рассказывает Руби, как прошёл его первый день у моря.",
     "lines": [
      {
       "who": 0,
       "t": "My first day at the seaside was a disaster!"
      },
      {
       "who": 1,
       "t": "Why? What happened?"
      },
      {
       "who": 0,
       "t": "I was sunbathing ___ a huge wave covered me.",
       "opts": [
        {
         "t": "when",
         "ok": true,
         "why": "Перед коротким действием (*covered*) — *when*."
        },
        {
         "t": "while",
         "why": "После *while* идёт длинное действие. А волна накрыла в один миг: *when*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! And your things?"
      },
      {
       "who": 0,
       "t": "My phone was in my bag. And while I ___ it dry, a crab bit my toe!",
       "opts": [
        {
         "t": "was drying",
         "ok": true,
         "why": "После *while* — длинное действие: *was drying*."
        },
        {
         "t": "dried",
         "why": "После *while* — длинное действие в Past Continuous: *was drying*."
        },
        {
         "t": "were drying",
         "why": "С *I* — *was*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Poor you! And your sister?"
      },
      {
       "who": 0,
       "t": "She ___ at me the whole time!",
       "opts": [
        {
         "t": "was laughing",
         "ok": true,
         "why": "Смеялась всё это время — длинное действие: *was laughing*."
        },
        {
         "t": "were laughing",
         "why": "*she* — *was*."
        },
        {
         "t": "was laugh",
         "why": "После was — глагол с -ing: *was laughing*."
        }
       ]
      }
     ],
     "why": "Длинные действия — was / were + V-ing, короткие — Past Simple. when — перед коротким, while — перед длинным.",
     "retry": {
      "names": [
       "Lucy",
       "Tom"
      ],
      "scene": "Люси рассказывает Тому про поход с палатками.",
      "lines": [
       {
        "who": 0,
        "t": "Our camping trip was so funny!"
       },
       {
        "who": 1,
        "t": "Really? Tell me!"
       },
       {
        "who": 0,
        "t": "We were putting up the tent ___ it started to rain.",
        "opts": [
         {
          "t": "when",
          "ok": true,
          "why": "Перед коротким действием (*started*) — *when*."
         },
         {
          "t": "while",
          "why": "После *while* идёт длинное действие. А дождь начался в один миг: *when*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And while Dad ___ dinner, a fox stole our sausages!",
        "opts": [
         {
          "t": "was cooking",
          "ok": true,
          "why": "После *while* — длинное действие: *was cooking*."
         },
         {
          "t": "cooked",
          "why": "После *while* — длинное действие в Past Continuous: *was cooking*."
         },
         {
          "t": "were cooking",
          "why": "*Dad* — он: *was*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Ha-ha! And what were you doing?"
       },
       {
        "who": 0,
        "t": "I ___ the fox around the tent!",
        "opts": [
         {
          "t": "was chasing",
          "ok": true,
          "why": "Длинное действие в тот момент: *was chasing*."
         },
         {
          "t": "were chasing",
          "why": "С *I* — *was*."
         },
         {
          "t": "was chaseing",
          "why": "chase → chas*ing*: e выпадает."
         }
        ]
       }
      ],
      "why": "Длинные действия — was / were + V-ing, короткие — Past Simple. when — перед коротким, while — перед длинным."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прервали или одновременно?",
   "say": "Разложи предложения: одно действие прервало другое — или оба шли одновременно.",
   "hint": "Прервали: was / were + V-ing и Past Simple. Одновременно: оба глагола — was / were + V-ing.",
   "items": [
    {
     "cols": [
      "Прервали",
      "Одновременно"
     ],
     "why": "Если второе действие в Past Simple — оно прервало первое. Если оба в Past Continuous — шли одновременно.",
     "cards": [
      {
       "t": "I was reading when the lights went out.",
       "c": 0,
       "why": "*went out* — короткое, прервало чтение."
      },
      {
       "t": "We were swimming when we saw a shark.",
       "c": 0,
       "why": "*saw* — короткое, прервало плавание."
      },
      {
       "t": "Ann was packing when the taxi arrived.",
       "c": 0,
       "why": "*arrived* — короткое, прервало сборы."
      },
      {
       "t": "While Mum was cooking, Dad was washing up.",
       "c": 1,
       "why": "Оба в Past Continuous — шли одновременно."
      },
      {
       "t": "While I was surfing, my sister was sleeping.",
       "c": 1,
       "why": "Оба в Past Continuous — шли одновременно."
      },
      {
       "t": "The kids were playing while their parents were talking.",
       "c": 1,
       "why": "Оба в Past Continuous — шли одновременно."
      }
     ],
     "retry": {
      "cols": [
       "Прервали",
       "Одновременно"
      ],
      "why": "Если второе действие в Past Simple — оно прервало первое. Если оба в Past Continuous — шли одновременно.",
      "cards": [
       {
        "t": "Tom was running when he fell over.",
        "c": 0,
        "why": "*fell over* — короткое, прервало бег."
       },
       {
        "t": "I was having a bath when the doorbell rang.",
        "c": 0,
        "why": "*rang* — короткое, прервало купание."
       },
       {
        "t": "We were eating when a waiter dropped a tray.",
        "c": 0,
        "why": "*dropped* — короткое, прервало обед."
       },
       {
        "t": "While I was studying, my brother was playing games.",
        "c": 1,
        "why": "Оба в Past Continuous — шли одновременно."
       },
       {
        "t": "While Dad was fishing, we were collecting shells.",
        "c": 1,
        "why": "Оба в Past Continuous — шли одновременно."
       },
       {
        "t": "Grandma was knitting while Grandad was reading.",
        "c": 1,
        "why": "Оба в Past Continuous — шли одновременно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Длинное действие (was / were + V-ing) + when + короткое (Past Simple).",
   "items": [
    {
     "ru": "Я загорал, когда меня окатила большая волна.",
     "words": [
      "I",
      "was",
      "sunbathing",
      "when",
      "a",
      "big",
      "wave",
      "hit",
      "me"
     ],
     "answer": "I was sunbathing when a big wave hit me.",
     "alt": [
      "When a big wave hit me, I was sunbathing."
     ],
     "why": "Длинное действие — *was sunbathing*, короткое — *hit*, перед ним *when*.",
     "extra": [
      "while"
     ],
     "extraWhy": {
      "while": "Перед коротким действием (hit) — *when*, а не while."
     },
     "other": "Начни с I was sunbathing, потом when…",
     "retry": {
      "ru": "Мы ехали на велосипедах, когда у Сэма лопнула шина.",
      "words": [
       "we",
       "were",
       "cycling",
       "when",
       "Sam's",
       "tyre",
       "burst"
      ],
      "answer": "We were cycling when Sam's tyre burst.",
      "alt": [
       "When Sam's tyre burst, we were cycling."
      ],
      "why": "Длинное действие — *were cycling*, короткое — *burst*, перед ним *when*.",
      "extra": [
       "while"
      ],
      "extraWhy": {
       "while": "Перед коротким действием (burst) — *when*, а не while."
      },
      "other": "Начни с We were cycling, потом when…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Как это было?",
   "say": "Прочитай предложение и реши, верно ли утверждение после стрелки.",
   "hint": "when + Past Simple — короткое действие случилось посреди длинного. while + оба в Past Continuous — шли одновременно.",
   "items": [
    {
     "q": "Верно ли понято предложение?",
     "rows": [
      {
       "s": "While Kate was sleeping, her brother was swimming. → They were doing these things at the same time.",
       "ok": true,
       "why": "*while* + оба в Past Continuous — действия шли одновременно.",
       "brief": "Одновременно — верно."
      },
      {
       "s": "I was having a shower when the water went cold. → The shower finished before the water went cold.",
       "ok": false,
       "why": "Вода остыла *посреди* душа: was having — длилось, went cold — прервало.",
       "brief": "Вода остыла посреди душа."
      },
      {
       "s": "We were walking home when we met Ben. → We met Ben on the way home.",
       "ok": true,
       "why": "Встреча прервала прогулку — значит, по дороге домой.",
       "brief": "По дороге — верно."
      },
      {
       "s": "Dad was reading when the baby woke up. → Dad started reading after the baby woke up.",
       "ok": false,
       "why": "Папа *уже* читал, когда малыш проснулся: was reading — длилось раньше.",
       "brief": "Папа уже читал."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "Past Continuous — действие уже шло. Past Simple после when — короткое действие посреди него. while + Past Continuous — одновременно.",
     "retry": {
      "q": "Верно ли понято предложение?",
      "rows": [
       {
        "s": "While I was packing, Mum was booking the taxi. → Mum and I were busy at the same time.",
        "ok": true,
        "why": "*while* + оба в Past Continuous — одновременно.",
        "brief": "Одновременно — верно."
       },
       {
        "s": "Leo was skiing when he broke his leg. → Leo broke his leg at home after skiing.",
        "ok": false,
        "why": "Он сломал ногу *во время* катания: was skiing — длилось, broke — прервало.",
        "brief": "Во время катания."
       },
       {
        "s": "They were watching a film when the lights went out. → They didn't see the end of the film.",
        "ok": true,
        "why": "Свет погас посреди фильма — конец они не увидели.",
        "brief": "Конец не увидели — верно."
       },
       {
        "s": "Amy was cooking when her friends arrived. → Amy started cooking after her friends arrived.",
        "ok": false,
        "why": "Эми *уже* готовила, когда пришли друзья: was cooking — длилось раньше.",
        "brief": "Эми уже готовила."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "Past Continuous — действие уже шло. Past Simple после when — короткое действие посреди него. while + Past Continuous — одновременно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Соедини в одно предложение",
   "say": "Соедини два предложения в одно с when. Первое действие длилось — поставь его в Past Continuous.",
   "hint": "Кто + was / were + V-ing + when + короткое действие в Past Simple.",
   "items": [
    {
     "src": "Jack skied down the hill. In the middle of it, he broke his leg. (when)",
     "task": "Начни так: Jack was …",
     "answers": [
      "Jack was skiing down the hill when he broke his leg."
     ],
     "why": "Катание длилось — *was skiing*; перелом его прервал — *when he broke his leg*.",
     "wrong": [
      {
       "a": [
        "Jack skied down the hill when he broke his leg."
       ],
       "why": "Катание длилось — нужен Past Continuous: *was skiing*."
      },
      {
       "a": [
        "Jack was skiing down the hill when he was breaking his leg."
       ],
       "why": "Перелом — короткое действие: *broke*."
      },
      {
       "a": [
        "Jack was skiing down the hill while he broke his leg."
       ],
       "why": "Перед коротким действием — *when*."
      }
     ],
     "other": "Нужно: Jack was skiing down the hill when he broke his leg.",
     "retry": {
      "src": "We had dinner on the terrace. In the middle of it, a storm began. (when)",
      "task": "Начни так: We were …",
      "answers": [
       "We were having dinner on the terrace when a storm began."
      ],
      "why": "Ужин длился — *were having*; гроза его прервала — *when a storm began*.",
      "wrong": [
       {
        "a": [
         "We had dinner on the terrace when a storm began."
        ],
        "why": "Ужин длился — нужен Past Continuous: *were having*."
       },
       {
        "a": [
         "We were having dinner on the terrace when a storm was beginning."
        ],
        "why": "Гроза началась — короткое действие: *began*."
       },
       {
        "a": [
         "We were having dinner on the terrace while a storm began."
        ],
        "why": "Перед коротким действием — *when*."
       }
      ],
      "other": "Нужно: We were having dinner on the terrace when a storm began."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь when / while и форму глагола: длинное — was / were + V-ing, короткое — Past Simple.",
   "items": [
    {
     "s": "We were sleeping while the storm began.",
     "bad": 3,
     "fix": [
      "when"
     ],
     "why": "Перед коротким действием (*began*) — *when*.",
     "opts": [
      "when",
      "so",
      "because"
     ],
     "wrong": [
      {
       "a": [
        "so"
       ],
       "why": "*so* — «поэтому»: гроза началась не из-за того, что мы спали. Перед коротким действием — *when*."
      },
      {
       "a": [
        "because"
       ],
       "why": "Причины здесь нет. Перед коротким действием — *when*."
      }
     ],
     "retry": {
      "s": "I was reading in the garden while it started to snow.",
      "bad": 6,
      "fix": [
       "when"
      ],
      "why": "Перед коротким действием (*started*) — *when*.",
      "opts": [
       "when",
       "so",
       "because"
      ],
      "wrong": [
       {
        "a": [
         "so"
        ],
        "why": "*so* — «поэтому»: снег пошёл не из-за того, что я читал. Перед коротким действием — *when*."
       },
       {
        "a": [
         "because"
        ],
        "why": "Причины здесь нет. Перед коротким действием — *when*."
       }
      ],
      "pick": {
       "8": "*started* — верно: короткое действие в Past Simple. Ошибка в слове перед ним."
      }
     },
     "pick": {
      "6": "*began* — верно: короткое действие в Past Simple. Ошибка в слове перед ним."
     }
    },
    {
     "s": "While Kate were swimming, I was reading.",
     "bad": 2,
     "fix": [
      "was"
     ],
     "why": "*Kate* — она: *was swimming*.",
     "wrong": [
      {
       "a": [
        "is",
        "are"
       ],
       "why": "Это прошлое: *was*."
      }
     ],
     "retry": {
      "s": "She was reading when the lights go out.",
      "bad": 6,
      "fix": [
       "went"
      ],
      "why": "Короткое действие в прошлом — Past Simple: go — *went*.",
      "wrong": [
       {
        "a": [
         "goed",
         "gone"
        ],
        "why": "go — неправильный глагол: go — *went* — gone."
       }
      ],
      "pick": {
       "2": "*was reading* — верно: длинное действие. Ошибка в другом глаголе."
      }
     },
     "pick": {
      "3": "*swimming* — верно. Ошибка в was / were."
     }
    }
   ]
  }
 ]
};
