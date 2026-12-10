/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp5-prepositions-of-time",
 "grade": 5,
 "group": "10+",
 "module": "Module 6 · Round the clock",
 "topic": "Prepositions of time",
 "title": "Prepositions of time: at 5 o'clock, on Monday, in May",
 "memo": {
  "rule": "Перед словом о времени ставим *at*, *on* или *in*. По-русски это «в», «на» или вообще ничего («утром») — поэтому их легко перепутать.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "{b:at}",
     "время по часам; ночь, полдень, полночь, рассвет; выходные; праздники",
     "{b:at} 7 o'clock — в 7 часов\n{b:at} night — ночью\n{b:at} noon — в полдень\n{b:at} the weekend — в выходные\n{b:at} Christmas — на Рождество"
    ],
    [
     "{o:on}",
     "дни недели; праздничный день",
     "{o:on} Monday — в понедельник\n{o:on} New Year's Day — 1 января, в Новый год"
    ],
    [
     "{p:in}",
     "утро, день, вечер; месяцы; времена года; годы; века",
     "{p:in} the morning — утром\n{p:in} May — в мае\n{p:in} the winter — зимой\n{p:in} 2010 — в 2010 году\n{p:in} the 21st century — в XXI веке"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "in night",
    "good": "at night",
    "why": "Ночь — особая: {b:at} night, но {p:in} the morning, {p:in} the evening."
   },
   {
    "bad": "in Monday",
    "good": "on Monday",
    "why": "Дни недели — с {o:on}."
   },
   {
    "bad": "on May",
    "good": "in May",
    "why": "Месяцы — с {p:in}."
   }
  ],
  "remember": "{b:at} — точка: час, ночь, выходные, праздник. {o:on} — день. {p:in} — отрезок подлиннее: утро, месяц, время года, год, век.",
  "note": "{b:at} Christmas (праздничные дни), но {o:on} Christmas Day (один день). Ещё с at: *at dawn* — на рассвете, *at midnight* — в полночь, *at the moment* / *at present* — сейчас.",
  "examples": [
   {
    "en": "The film starts at six o'clock.",
    "ru": "Фильм начинается в шесть часов."
   },
   {
    "en": "Owls hunt at night.",
    "ru": "Совы охотятся ночью."
   },
   {
    "en": "We have English on Tuesday.",
    "ru": "У нас английский во вторник."
   },
   {
    "en": "I do my homework in the evening.",
    "ru": "Я делаю уроки вечером."
   },
   {
    "en": "It often snows in January.",
    "ru": "В январе часто идёт снег."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "at, on или in?",
   "say": "Разложи слова: какой предлог нужен перед ними.",
   "hint": "Время по часам, night, the weekend, праздник — at. День недели, «… Day» — on. Утро, месяц, время года, год, век — in.",
   "items": [
    {
     "cols": [
      "{b:at}",
      "{o:on}",
      "{p:in}"
     ],
     "why": "at — час, ночь, полдень, выходные, праздники; on — дни недели и праздничный день; in — части суток, месяцы, времена года, годы, века.",
     "cards": [
      {
       "t": "7 o'clock",
       "c": 0,
       "why": "Время по часам — *at* 7 o'clock."
      },
      {
       "t": "night",
       "c": 0,
       "why": "Ночь — *at* night."
      },
      {
       "t": "the weekend",
       "c": 0,
       "why": "Выходные — *at* the weekend."
      },
      {
       "t": "Christmas",
       "c": 0,
       "why": "Праздник — *at* Christmas."
      },
      {
       "t": "Saturday",
       "c": 1,
       "why": "День недели — *on* Saturday."
      },
      {
       "t": "New Year's Day",
       "c": 1,
       "why": "Праздничный день — *on* New Year's Day."
      },
      {
       "t": "the evening",
       "c": 2,
       "why": "Часть суток — *in* the evening."
      },
      {
       "t": "July",
       "c": 2,
       "why": "Месяц — *in* July."
      },
      {
       "t": "the summer",
       "c": 2,
       "why": "Время года — *in* the summer."
      },
      {
       "t": "2015",
       "c": 2,
       "why": "Год — *in* 2015."
      }
     ],
     "retry": {
      "cols": [
       "{b:at}",
       "{o:on}",
       "{p:in}"
      ],
      "why": "at — час, ночь, полдень, выходные, праздники; on — дни недели и праздничный день; in — части суток, месяцы, времена года, годы, века.",
      "cards": [
       {
        "t": "noon",
        "c": 0,
        "why": "Полдень — *at* noon."
       },
       {
        "t": "midnight",
        "c": 0,
        "why": "Полночь — *at* midnight."
       },
       {
        "t": "half past three",
        "c": 0,
        "why": "Время по часам — *at* half past three."
       },
       {
        "t": "Easter",
        "c": 0,
        "why": "Праздник — *at* Easter."
       },
       {
        "t": "Sunday",
        "c": 1,
        "why": "День недели — *on* Sunday."
       },
       {
        "t": "Christmas Day",
        "c": 1,
        "why": "Праздничный день — *on* Christmas Day."
       },
       {
        "t": "the afternoon",
        "c": 2,
        "why": "Часть суток — *in* the afternoon."
       },
       {
        "t": "December",
        "c": 2,
        "why": "Месяц — *in* December."
       },
       {
        "t": "the winter",
        "c": 2,
        "why": "Время года — *in* the winter."
       },
       {
        "t": "the 21st century",
        "c": 2,
        "why": "Век — *in* the 21st century."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери предлог",
   "hint": "at — час, ночь, выходные, праздник; on — день; in — утро/вечер, месяц, время года, год, век.",
   "items": [
    {
     "q": "We have English ___ Tuesday.",
     "opts": [
      {
       "t": "on",
       "ok": true,
       "why": "День недели — *on* Tuesday."
      },
      {
       "t": "in",
       "why": "in — для месяцев и времён года. С днём недели — *on*."
      },
      {
       "t": "at",
       "why": "at — для времени по часам. С днём недели — *on*."
      }
     ],
     "retry": {
      "q": "Let's meet ___ Friday.",
      "opts": [
       {
        "t": "on",
        "ok": true,
        "why": "День недели — *on* Friday."
       },
       {
        "t": "in",
        "why": "in — для месяцев и времён года. С днём недели — *on*."
       },
       {
        "t": "at",
        "why": "at — для времени по часам. С днём недели — *on*."
       }
      ]
     }
    },
    {
     "q": "My birthday is ___ March.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "Месяц — *in* March."
      },
      {
       "t": "on",
       "why": "on — для дней. С месяцем — *in*."
      },
      {
       "t": "at",
       "why": "at — для времени по часам. С месяцем — *in*."
      }
     ],
     "retry": {
      "q": "It's very hot here ___ the summer.",
      "opts": [
       {
        "t": "in",
        "ok": true,
        "why": "Время года — *in* the summer."
       },
       {
        "t": "on",
        "why": "on — для дней. Со временем года — *in*."
       },
       {
        "t": "at",
        "why": "at — для времени по часам. Со временем года — *in*."
       }
      ]
     }
    },
    {
     "q": "The film starts ___ six o'clock.",
     "opts": [
      {
       "t": "at",
       "ok": true,
       "why": "Время по часам — *at* six o'clock."
      },
      {
       "t": "in",
       "why": "in — для месяцев, лет, частей суток. Со временем по часам — *at*."
      },
      {
       "t": "on",
       "why": "on — для дней. Со временем по часам — *at*."
      }
     ],
     "retry": {
      "q": "Owls hunt ___ night.",
      "opts": [
       {
        "t": "at",
        "ok": true,
        "why": "Ночь — особая: *at* night."
       },
       {
        "t": "in",
        "why": "Говорим in the morning, но ночь — особая: *at* night."
       },
       {
        "t": "on",
        "why": "on — для дней. Ночью — *at* night."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши предлог",
   "say": "Впиши at, on или in.",
   "hint": "Посмотри на слово после пропуска: час, день, месяц, время года?",
   "items": [
    {
     "q": "I go to bed ___ ten o'clock.",
     "answers": [
      "at"
     ],
     "why": "Время по часам — *at* ten o'clock.",
     "wrong": [
      {
       "a": [
        "in",
        "on"
       ],
       "why": "Со временем по часам — *at*."
      }
     ],
     "other": "Время по часам — какой предлог?",
     "retry": {
      "q": "Grandad gets home ___ midnight.",
      "answers": [
       "at"
      ],
      "why": "Полночь — *at* midnight.",
      "wrong": [
       {
        "a": [
         "in",
         "on"
        ],
        "why": "С midnight — *at*, как с night и noon."
       }
      ],
      "other": "Полночь — как ночь и полдень. Какой предлог?"
     }
    },
    {
     "q": "We go skiing ___ the winter.",
     "answers": [
      "in"
     ],
     "why": "Время года — *in* the winter.",
     "wrong": [
      {
       "a": [
        "on",
        "at"
       ],
       "why": "Со временем года — *in*."
      }
     ],
     "other": "Время года — какой предлог?",
     "retry": {
      "q": "We have a lot of snow ___ January.",
      "answers": [
       "in"
      ],
      "why": "Месяц — *in* January.",
      "wrong": [
       {
        "a": [
         "on",
         "at"
        ],
        "why": "С месяцем — *in*."
       }
      ],
      "other": "Месяц — какой предлог?"
     }
    },
    {
     "q": "Shops are closed ___ New Year's Day.",
     "answers": [
      "on"
     ],
     "why": "Праздничный день — *on* New Year's Day.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "at — для праздников в целом (at Christmas). С *Day* — *on*."
      },
      {
       "a": [
        "in"
       ],
       "why": "С днём — *on*."
      }
     ],
     "other": "New Year's Day — это день. Какой предлог?",
     "retry": {
      "q": "I play football ___ Sundays.",
      "answers": [
       "on"
      ],
      "why": "Дни недели — *on* Sundays.",
      "wrong": [
       {
        "a": [
         "in",
         "at"
        ],
        "why": "С днём недели — *on*."
       }
      ],
      "other": "Дни недели — какой предлог?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Идём в кино?",
   "say": "Выбери предлог в каждой реплике с пропуском.",
   "hint": "День недели — on; утро, день, вечер — in; время по часам и выходные — at.",
   "items": [
    {
     "names": [
      "Ben",
      "Kate"
     ],
     "scene": "Бен зовёт Кейт в кино.",
     "lines": [
      {
       "who": 0,
       "t": "Kate, are you free ___ Saturday?",
       "opts": [
        {
         "t": "on",
         "ok": true,
         "why": "День недели — *on* Saturday."
        },
        {
         "t": "at",
         "why": "С днём недели — *on*."
        },
        {
         "t": "in",
         "why": "С днём недели — *on*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, but only ___ the afternoon. I have a piano lesson in the morning.",
       "opts": [
        {
         "t": "in",
         "ok": true,
         "why": "Часть суток — *in* the afternoon."
        },
        {
         "t": "on",
         "why": "С частью суток — *in*: in the afternoon."
        },
        {
         "t": "at",
         "why": "at — для времени по часам. С частью суток — *in*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! The film starts ___ three o'clock.",
       "opts": [
        {
         "t": "at",
         "ok": true,
         "why": "Время по часам — *at* three o'clock."
        },
        {
         "t": "in",
         "why": "Со временем по часам — *at*."
        },
        {
         "t": "on",
         "why": "Со временем по часам — *at*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Perfect! See you ___ the weekend!",
       "opts": [
        {
         "t": "at",
         "ok": true,
         "why": "Выходные — *at* the weekend."
        },
        {
         "t": "in",
         "why": "С выходными — *at* the weekend."
        },
        {
         "t": "on",
         "why": "В британском английском, как в Spotlight, — *at* the weekend."
        }
       ]
      }
     ],
     "why": "on Saturday, in the afternoon, at three o'clock, at the weekend.",
     "retry": {
      "names": [
       "Max",
       "Lucy"
      ],
      "scene": "Макс и Люси говорят о праздниках.",
      "lines": [
       {
        "who": 0,
        "t": "When is your birthday, Lucy?"
       },
       {
        "who": 1,
        "t": "It's ___ December.",
        "opts": [
         {
          "t": "in",
          "ok": true,
          "why": "Месяц — *in* December."
         },
         {
          "t": "on",
          "why": "С месяцем — *in*."
         },
         {
          "t": "at",
          "why": "С месяцем — *in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Mine is ___ New Year's Day!",
        "opts": [
         {
          "t": "on",
          "ok": true,
          "why": "Праздничный день — *on* New Year's Day."
         },
         {
          "t": "in",
          "why": "С днём — *on*."
         },
         {
          "t": "at",
          "why": "at — для праздников в целом (at Christmas). С *Day* — *on*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Wow! Do you get presents ___ Christmas too?",
        "opts": [
         {
          "t": "at",
          "ok": true,
          "why": "Праздник — *at* Christmas."
         },
         {
          "t": "in",
          "why": "С праздником — *at* Christmas."
         },
         {
          "t": "on",
          "why": "on — для одного дня: on Christmas Day. Просто праздник — *at* Christmas."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes! And we watch fireworks ___ midnight.",
        "opts": [
         {
          "t": "at",
          "ok": true,
          "why": "Полночь — *at* midnight."
         },
         {
          "t": "in",
          "why": "С midnight — *at*."
         },
         {
          "t": "on",
          "why": "С midnight — *at*."
         }
        ]
       }
      ],
      "why": "in December, on New Year's Day, at Christmas, at midnight."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Подставь предлог к каждой карточке и проверь по памятке.",
   "items": [
    {
     "q": "С тремя словами нужен *in*. Какое лишнее?",
     "cards": [
      {
       "t": "… the morning",
       "why": "*in* the morning — подходит."
      },
      {
       "t": "… April",
       "why": "*in* April — подходит."
      },
      {
       "t": "… the winter",
       "why": "*in* the winter — подходит."
      },
      {
       "t": "… Monday",
       "ok": true,
       "why": "День недели — *on* Monday. Поэтому лишнее."
      }
     ],
     "why": "in — утро, месяц, время года; день недели — on.",
     "retry": {
      "q": "С тремя словами нужен *at*. Какое лишнее?",
      "cards": [
       {
        "t": "… night",
        "why": "*at* night — подходит."
       },
       {
        "t": "… five o'clock",
        "why": "*at* five o'clock — подходит."
       },
       {
        "t": "… the weekend",
        "why": "*at* the weekend — подходит."
       },
       {
        "t": "… the evening",
        "ok": true,
        "why": "Часть суток — *in* the evening. Поэтому лишнее."
       }
      ],
      "why": "at — ночь, час, выходные; вечер — in."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что это значит?",
   "say": "Соедини выражение с переводом.",
   "hint": "Вспомни особые выражения с at: at night, at noon, at midnight, at dawn, at the moment, at present.",
   "items": [
    {
     "pairs": [
      {
       "l": "at night",
       "r": "ночью",
       "why": "*at night* — ночью."
      },
      {
       "l": "in the morning",
       "r": "утром",
       "why": "*in the morning* — утром."
      },
      {
       "l": "on Sunday",
       "r": "в воскресенье",
       "why": "*on Sunday* — в воскресенье."
      },
      {
       "l": "in the 19th century",
       "r": "в XIX веке",
       "why": "*in the 19th century* — в XIX веке."
      },
      {
       "l": "at the moment",
       "r": "сейчас, в данный момент",
       "why": "*at the moment* — сейчас."
      },
      {
       "l": "at noon",
       "r": "в полдень",
       "why": "*at noon* — в полдень."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "at midnight",
        "r": "в полночь",
        "why": "*at midnight* — в полночь."
       },
       {
        "l": "in the evening",
        "r": "вечером",
        "why": "*in the evening* — вечером."
       },
       {
        "l": "on New Year's Day",
        "r": "1 января, в Новый год",
        "why": "*on New Year's Day* — 1 января."
       },
       {
        "l": "in 2005",
        "r": "в 2005 году",
        "why": "*in 2005* — в 2005 году."
       },
       {
        "l": "at present",
        "r": "в настоящее время",
        "why": "*at present* — в настоящее время, сейчас."
       },
       {
        "l": "at dawn",
        "r": "на рассвете",
        "why": "*at dawn* — на рассвете."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Предлоги времени",
   "hint": "Предлог времени стоит перед словом о времени: месяц, день, час, утро, ночь, выходные. Предлоги места (in the garden) не отмечай.",
   "items": [
    {
     "task": "Нажми на все предлоги, которые говорят о *времени*.",
     "text": "My birthday is in May. On Saturday we have a party in the garden at five o'clock. In the evening we watch a film, and at night I can't sleep!",
     "ok": [
      3,
      5,
      14,
      17,
      25
     ],
     "notes": {
      "11": "*in the garden* — «в саду», это место, а не время."
     },
     "why": "in May, On Saturday, at five o'clock, In the evening, at night. *in the garden* — это место.",
     "retry": {
      "task": "Нажми на все предлоги, которые говорят о *времени*.",
      "text": "We go to the mountains in the winter. At the weekend we ski on the big hill. In the morning the snow is very white. We have dinner at seven o'clock in a small café.",
      "ok": [
       5,
       8,
       17,
       28
      ],
      "notes": {
       "13": "*on the big hill* — «на большом холме», это место, а не время.",
       "31": "*in a small café* — «в маленьком кафе», это место, а не время.",
       "2": "*to the mountains* — «в горы», это направление, а не время."
      },
      "why": "in the winter, At the weekend, In the morning, at seven o'clock. on the big hill, in a small café — это место."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку",
   "say": "Нажми на неверный предлог и напиши правильный.",
   "hint": "День недели — on; ночь — at; утро, вечер, месяц — in.",
   "items": [
    {
     "s": "We have Maths in Monday.",
     "bad": 3,
     "fix": [
      "on"
     ],
     "why": "День недели — *on* Monday.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "at — для времени по часам. С днём — *on*."
      }
     ],
     "pick": {
      "2": "*Maths* — верно.",
      "4": "*Monday* — верно, ошибка в предлоге перед ним."
     },
     "retry": {
      "s": "My cat sleeps in night.",
      "bad": 3,
      "fix": [
       "at"
      ],
      "why": "Ночь — особая: *at* night.",
      "wrong": [
       {
        "a": [
         "on"
        ],
        "why": "on — для дней. Ночью — *at* night."
       }
      ],
      "pick": {
       "2": "*sleeps* — верно: кошка одна."
      }
     }
    },
    {
     "s": "I usually read on the evening.",
     "bad": 3,
     "fix": [
      "in"
     ],
     "why": "Часть суток — *in* the evening.",
     "wrong": [
      {
       "a": [
        "at"
       ],
       "why": "Вечер — *in* the evening. at — только at night."
      }
     ],
     "pick": {
      "1": "*usually* — верно: перед глаголом."
     },
     "retry": {
      "s": "We go to the beach on August.",
      "bad": 5,
      "fix": [
       "in"
      ],
      "why": "Месяц — *in* August.",
      "wrong": [
       {
        "a": [
         "at"
        ],
        "why": "С месяцем — *in*."
       }
      ],
      "pick": {
       "2": "*to the beach* — верно: «на пляж», это направление."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "at — час, ночь, полночь, выходные, праздник; on — день; in — утро/день/вечер, месяц, время года, год, век.",
   "items": [
    {
     "q": "Правильно ли выбран предлог?",
     "rows": [
      {
       "s": "I get up at seven o'clock.",
       "ok": true,
       "why": "Здесь всё верно: время по часам — *at*.",
       "brief": "at + час."
      },
      {
       "s": "We play tennis in Saturday.",
       "ok": false,
       "why": "День недели — on: We play tennis *on* Saturday.",
       "brief": "on + день."
      },
      {
       "s": "It's cold in the winter.",
       "ok": true,
       "why": "Здесь всё верно: время года — *in*.",
       "brief": "in + время года."
      },
      {
       "s": "Owls hunt in night.",
       "ok": false,
       "why": "Ночь — особая: Owls hunt *at* night.",
       "brief": "at night."
      },
      {
       "s": "We live in the 21st century.",
       "ok": true,
       "why": "Здесь всё верно: век — *in*.",
       "brief": "in + век."
      },
      {
       "s": "I do my homework at the afternoon.",
       "ok": false,
       "why": "Часть суток — in: I do my homework *in* the afternoon.",
       "brief": "in the afternoon."
      }
     ],
     "why": "at — час, ночь; on — день; in — часть суток, время года, век.",
     "retry": {
      "q": "Правильно ли выбран предлог?",
      "rows": [
       {
        "s": "The shop opens at nine o'clock.",
        "ok": true,
        "why": "Здесь всё верно: время по часам — *at*.",
        "brief": "at + час."
       },
       {
        "s": "My birthday is on June.",
        "ok": false,
        "why": "Месяц — in: My birthday is *in* June.",
        "brief": "in + месяц."
       },
       {
        "s": "Shops are closed on New Year's Day.",
        "ok": true,
        "why": "Здесь всё верно: праздничный день — *on*.",
        "brief": "on + Day."
       },
       {
        "s": "I read books at the evening.",
        "ok": false,
        "why": "Часть суток — in: I read books *in* the evening.",
        "brief": "in the evening."
       },
       {
        "s": "It's hot in July.",
        "ok": true,
        "why": "Здесь всё верно: месяц — *in*.",
        "brief": "in + месяц."
       },
       {
        "s": "I go to bed in midnight.",
        "ok": false,
        "why": "Полночь — at: I go to bed *at* midnight.",
        "brief": "at midnight."
       }
      ],
      "why": "at — час, полночь; on — день; in — месяц, часть суток."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто — что делает — когда (предлог + слово о времени). Одно слово лишнее.",
   "items": [
    {
     "ru": "Летучие мыши охотятся ночью.",
     "words": [
      "bats",
      "hunt",
      "at",
      "night"
     ],
     "extra": [
      "in"
     ],
     "answer": "Bats hunt at night.",
     "why": "Ночь — особая: *at* night.",
     "extraWhy": {
      "in": "Ночью — *at* night, а не in."
     },
     "alt": [
      "At night bats hunt."
     ],
     "wrong": [
      {
       "a": "bats at hunt night",
       "why": "Предлог стоит прямо перед словом о времени: *at night*."
      }
     ],
     "retry": {
      "ru": "Я делаю уроки вечером.",
      "words": [
       "I",
       "do",
       "my",
       "homework",
       "in",
       "the",
       "evening"
      ],
      "extra": [
       "at"
      ],
      "answer": "I do my homework in the evening.",
      "alt": [
       "In the evening I do my homework."
      ],
      "why": "Часть суток — *in* the evening.",
      "extraWhy": {
       "at": "Вечером — *in* the evening. at — только at night."
      },
      "wrong": [
       {
        "a": "I do in the evening my homework",
        "why": "Сначала что делаем (do my homework), а время — в конце: *in the evening*."
       }
      ]
     }
    }
   ]
  }
 ]
};
