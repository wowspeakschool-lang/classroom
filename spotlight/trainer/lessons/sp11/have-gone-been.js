/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-have-gone-been",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect (have gone to / have been to / have been in)",
 "title": "has gone to / has been to / has been in",
 "memo": {
  "rule": "Где он сейчас? {r:has gone to} — ушёл или уехал и ещё не вернулся. {g:has been to} — побывал там и вернулся. {p:has been in} — находится там уже какое-то время.",
  "table": {
   "head": [
    "",
    "Где он сейчас?",
    "Пример"
   ],
   "rows": [
    [
     "{r:has gone to}",
     "*там* или в пути — ещё не вернулся",
     "Dad {r:has gone to} the shops.\nПапа ушёл в магазин. (Его нет дома.)"
    ],
    [
     "{g:has been to}",
     "*вернулся* — побывал там",
     "He {g:has been to} Berlin.\nОн бывал в Берлине."
    ],
    [
     "{p:has been in}",
     "*там* уже какое-то время (for, since)",
     "Aunt Kate {p:has been in} Rome for a week.\nТётя Кейт уже неделю в Риме."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "My sister has been to Spain. She's coming back next week.",
    "good": "My sister has gone to Spain. She's coming back next week.",
    "why": "Ещё не вернулась — *gone to*."
   },
   {
    "bad": "Have you ever gone to London?",
    "good": "Have you ever been to London?",
    "why": "«Бывал ли?» — *been to*."
   },
   {
    "bad": "Gran has been to hospital since Monday.",
    "good": "Gran has been in hospital since Monday.",
    "why": "Всё ещё там (since Monday) — *been in*."
   }
  ],
  "remember": "{g:been to} — туда и *обратно*. {r:gone to} — только *туда*. {p:been in} + for / since — всё ещё *там*.",
  "note": "С ever и never — обычно been to: Have you ever been to Scotland? — Ты когда-нибудь был в Шотландии? I've never been to Paris. — Я никогда не был в Париже.",
  "examples": [
   {
    "en": "He has been to Berlin.",
    "ru": "Он бывал в Берлине."
   },
   {
    "en": "Mum has gone to the supermarket. She'll be back in an hour.",
    "ru": "Мама ушла в супермаркет. Она вернётся через час."
   },
   {
    "en": "My cousin has been in London since September. She's studying there.",
    "ru": "Моя двоюродная сестра в Лондоне с сентября. Она там учится."
   },
   {
    "en": "Have you ever been to a family reunion?",
    "ru": "Ты когда-нибудь был на встрече всей родни?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери подходящий вариант",
   "hint": "Ещё не вернулся — has gone to. Побывал и вернулся (ever, never, twice) — has been to. Находится там уже какое-то время (for, since) — has been in.",
   "items": [
    {
     "q": "— Where's Mum? — She ___ the supermarket. She'll be back soon.",
     "opts": [
      {
       "t": "has gone to",
       "ok": true,
       "why": "Мама ещё не вернулась (she'll be back soon) — *has gone to*."
      },
      {
       "t": "has been to",
       "why": "*has / have been to* — побывал и *вернулся*. А мама ещё не вернулась: *has gone to*."
      },
      {
       "t": "has been in",
       "why": "*has / have been in* — *находится там* уже какое-то время. Здесь — ушла и скоро вернётся: *has gone to*."
      }
     ],
     "retry": {
      "q": "— Is Jack at home? — No, he ___ the gym. He'll be back at six.",
      "opts": [
       {
        "t": "has gone to",
        "ok": true,
        "why": "Джек ещё не вернулся — *has gone to*."
       },
       {
        "t": "has been to",
        "why": "*has / have been to* — побывал и *вернулся*. А Джек ещё не вернулся: *has gone to*."
       },
       {
        "t": "has been in",
        "why": "*has / have been in* — *находится там* уже какое-то время. Здесь — ушёл и вернётся в шесть: *has gone to*."
       }
      ]
     }
    },
    {
     "q": "I ___ Scotland three times. I love it there!",
     "opts": [
      {
       "t": "have been to",
       "ok": true,
       "why": "Был там три раза и вернулся — *have been to*."
      },
      {
       "t": "have gone to",
       "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А я рассказываю, сколько раз бывал: *have been to*."
      },
      {
       "t": "have been in",
       "why": "*has / have been in* — *находится там* уже какое-то время. А здесь — сколько раз бывал: *have been to*."
      }
     ],
     "retry": {
      "q": "My grandparents ___ Japan twice. They showed us lots of photos.",
      "opts": [
       {
        "t": "have been to",
        "ok": true,
        "why": "Были там дважды и вернулись (показали фото) — *have been to*."
       },
       {
        "t": "have gone to",
        "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А они вернулись и показали фото: *have been to*."
       },
       {
        "t": "have been in",
        "why": "*has / have been in* — *находится там* уже какое-то время. А здесь — сколько раз бывали: *have been to*."
       }
      ]
     }
    },
    {
     "q": "My cousin ___ Paris for two years. She's studying there.",
     "opts": [
      {
       "t": "has been in",
       "ok": true,
       "why": "Она там уже два года и сейчас тоже — *has been in*."
      },
      {
       "t": "has been to",
       "why": "*has / have been to* — побывал и *вернулся*. А она всё ещё там учится: *has been in*."
      },
      {
       "t": "has gone in",
       "why": "Так не говорят: «gone in». Находится там два года — *has been in*."
      }
     ],
     "retry": {
      "q": "Uncle Tom ___ hospital since Monday. We're visiting him tonight.",
      "opts": [
       {
        "t": "has been in",
        "ok": true,
        "why": "Он там с понедельника и сейчас тоже — *has been in*."
       },
       {
        "t": "has been to",
        "why": "*has / have been to* — побывал и *вернулся*. А дядя всё ещё в больнице: *has been in*."
       },
       {
        "t": "has gone in",
        "why": "Так не говорят: «gone in». Находится там с понедельника — *has been in*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Где он сейчас?",
   "say": "Соедини предложение и его смысл.",
   "hint": "gone to — там или в пути, не вернулся. been to — побывал и вернулся. been in + for / since — находится там какое-то время.",
   "items": [
    {
     "pairs": [
      {
       "l": "Dad has gone to the bank.",
       "r": "Папа сейчас в банке или по дороге туда.",
       "why": "gone to — ещё не вернулся."
      },
      {
       "l": "Dad has been to the bank.",
       "r": "Папа сходил в банк и уже вернулся.",
       "why": "been to — побывал и вернулся."
      },
      {
       "l": "Dad has been in the bank for an hour.",
       "r": "Папа уже час находится в банке.",
       "why": "been in + for — находится там."
      },
      {
       "l": "Lucy has gone to Italy.",
       "r": "Люси уехала в Италию и ещё не вернулась.",
       "why": "gone to — ещё не вернулась."
      },
      {
       "l": "Lucy has been to Italy.",
       "r": "Люси бывала в Италии.",
       "why": "been to — побывала и вернулась."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Gran has gone to the hairdresser's.",
        "r": "Бабушка ушла в парикмахерскую, её нет дома.",
        "why": "gone to — ещё не вернулась."
       },
       {
        "l": "Gran has been to the hairdresser's.",
        "r": "Бабушка сходила в парикмахерскую и вернулась.",
        "why": "been to — побывала и вернулась."
       },
       {
        "l": "Gran has been in the hairdresser's for two hours.",
        "r": "Бабушка уже два часа сидит в парикмахерской.",
        "why": "been in + for — находится там."
       },
       {
        "l": "My brother has gone to Canada.",
        "r": "Брат уехал в Канаду и ещё не вернулся.",
        "why": "gone to — ещё не вернулся."
       },
       {
        "l": "My brother has been to Canada.",
        "r": "Брат бывал в Канаде.",
        "why": "been to — побывал и вернулся."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "gone, been или in?",
   "say": "Впиши одно слово: gone, been или in.",
   "hint": "Ещё не вернулся — gone to. Бывал (ever, never) — been to. Находится там (for, since) — been in.",
   "items": [
    {
     "q": "My brother isn't here. He has ___ to the cinema with his friends.",
     "answers": [
      "gone"
     ],
     "why": "Брата нет, он ещё не вернулся — has *gone* to.",
     "wrong": [
      {
       "a": [
        "been"
       ],
       "why": "*has / have been to* — побывал и *вернулся*. А брат ещё не вернулся: has *gone* to."
      }
     ],
     "other": "Впиши одно слово.",
     "retry": {
      "q": "Mum isn't at home. She has ___ to see Gran.",
      "answers": [
       "gone"
      ],
      "why": "Мамы нет, она ещё не вернулась — has *gone* to.",
      "wrong": [
       {
        "a": [
         "been"
        ],
        "why": "*has / have been to* — побывал и *вернулся*. А мама ещё не вернулась: has *gone* to."
       }
      ],
      "other": "Впиши одно слово."
     }
    },
    {
     "q": "Have you ever ___ to Canada?",
     "answers": [
      "been"
     ],
     "why": "«Бывал ли когда-нибудь?» — have you ever *been* to.",
     "wrong": [
      {
       "a": [
        "gone"
       ],
       "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А спрашивают, бывал ли: *been* to."
      }
     ],
     "other": "Впиши одно слово.",
     "retry": {
      "q": "I've never ___ to a wedding before!",
      "answers": [
       "been"
      ],
      "why": "«Никогда не бывал» — I've never *been* to.",
      "wrong": [
       {
        "a": [
         "gone"
        ],
        "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А здесь — никогда не бывал: *been* to."
       }
      ],
      "other": "Впиши одно слово."
     }
    },
    {
     "q": "My aunt has been ___ Australia since March. She's working there.",
     "answers": [
      "in"
     ],
     "why": "Она там с марта и сейчас тоже — has been *in*.",
     "wrong": [
      {
       "a": [
        "to"
       ],
       "why": "*has / have been to* — побывал и *вернулся*. А тётя всё ещё там: has been *in*."
      }
     ],
     "other": "Впиши одно слово.",
     "retry": {
      "q": "Grandad has been ___ hospital for three days.",
      "answers": [
       "in"
      ],
      "why": "Он в больнице уже три дня и сейчас тоже — has been *in*.",
      "wrong": [
       {
        "a": [
         "to"
        ],
        "why": "*has / have been to* — побывал и *вернулся*. А дедушка всё ещё там: has been *in*."
       }
      ],
      "other": "Впиши одно слово."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "А где он?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "Ушёл и не вернулся — has gone to. Бывал ли? — Has he been to…? Находится там (for, since) — has been in.",
   "items": [
    {
     "names": [
      "Ella",
      "Josh"
     ],
     "scene": "Элла звонит Джошу и спрашивает про его старшего брата Марка.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Josh! Is Mark there?"
      },
      {
       "who": 1,
       "t": "No, he ___ the airport. He's flying to Spain today.",
       "opts": [
        {
         "t": "has gone to",
         "ok": true,
         "why": "Марк ещё не вернулся — *has gone to*."
        },
        {
         "t": "has been to",
         "why": "*has / have been to* — побывал и *вернулся*. А Марк ещё не вернулся: *has gone to*."
        },
        {
         "t": "has been in",
         "why": "*has / have been in* — *находится там* уже какое-то время. Здесь — уехал в аэропорт: *has gone to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Lucky him! ___ Spain before?",
       "opts": [
        {
         "t": "Has he been to",
         "ok": true,
         "why": "«Бывал ли раньше?» — *Has he been to*…?"
        },
        {
         "t": "Has he gone to",
         "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А спрашивают, бывал ли он: *Has he been to*…?"
        },
        {
         "t": "Did he been to",
         "why": "Нужно *Has*: Has he been to…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, twice. And our cousins ___ Madrid for a month already, so they'll meet him there.",
       "opts": [
        {
         "t": "have been in",
         "ok": true,
         "why": "Кузены уже месяц там — *have been in*."
        },
        {
         "t": "have been to",
         "why": "*has / have been to* — побывал и *вернулся*. А кузены всё ещё там: *have been in*."
        },
        {
         "t": "have gone in",
         "why": "Так не говорят: «gone in». Находятся там месяц — *have been in*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! Tell him to send photos."
      }
     ],
     "why": "gone to — ещё не вернулся; been to — побывал; been in + for / since — находится там.",
     "retry": {
      "names": [
       "Amy",
       "Dan"
      ],
      "scene": "Эми зашла к Дэну и удивилась, что дома так тихо.",
      "lines": [
       {
        "who": 0,
        "t": "Where are your parents? The house is so quiet!"
       },
       {
        "who": 1,
        "t": "They ___ a wedding in York. They'll be back on Sunday.",
        "opts": [
         {
          "t": "have gone to",
          "ok": true,
          "why": "Родители ещё не вернулись — *have gone to*."
         },
         {
          "t": "have been to",
          "why": "*has / have been to* — побывал и *вернулся*. А родители ещё не вернулись: *have gone to*."
         },
         {
          "t": "have been in",
          "why": "*has / have been in* — *находится там* уже какое-то время. Здесь — уехали и вернутся в воскресенье: *have gone to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Oh, nice. ___ York before?",
        "opts": [
         {
          "t": "Have they been to",
          "ok": true,
          "why": "«Бывали ли раньше?» — *Have they been to*…?"
         },
         {
          "t": "Have they gone to",
          "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А спрашивают, бывали ли они: *Have they been to*…?"
         },
         {
          "t": "Did they been to",
          "why": "Нужно *Have*: Have they been to…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, lots of times. And my sister ___ York since Wednesday. She's helping with the wedding.",
        "opts": [
         {
          "t": "has been in",
          "ok": true,
          "why": "Сестра там со среды и сейчас тоже — *has been in*."
         },
         {
          "t": "has been to",
          "why": "*has / have been to* — побывал и *вернулся*. А сестра всё ещё там: *has been in*."
         },
         {
          "t": "has gone in",
          "why": "Так не говорят: «gone in». Находится там со среды — *has been in*."
         }
        ]
       },
       {
        "who": 0,
        "t": "So you're home alone? Cool!"
       }
      ],
      "why": "gone to — ещё не вернулся; been to — бывал; been in + for / since — находится там."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Он сейчас там или уже вернулся?",
   "say": "Разложи предложения: где человек сейчас?",
   "hint": "gone to — ещё не вернулся. been in + for / since — всё ещё там. been to — вернулся.",
   "items": [
    {
     "cols": [
      "сейчас там (gone to / been in)",
      "побывал и вернулся (been to)"
     ],
     "why": "gone to и been in — человек сейчас там (или в пути). been to — он туда сходил или съездил и вернулся.",
     "cards": [
      {
       "t": "Tom has gone to the dentist's.",
       "c": 0,
       "why": "gone to — Том ещё у зубного."
      },
      {
       "t": "Tom has been to the dentist's.",
       "c": 1,
       "why": "been to — Том уже вернулся."
      },
      {
       "t": "My cousins have been in Spain for a week.",
       "c": 0,
       "why": "been in + for — кузены всё ещё в Испании."
      },
      {
       "t": "My cousins have been to Spain twice.",
       "c": 1,
       "why": "been to — бывали дважды и вернулись."
      },
      {
       "t": "Gran has gone to the post office.",
       "c": 0,
       "why": "gone to — бабушка ещё не вернулась."
      },
      {
       "t": "Mum has been to the market. Look at all this fruit!",
       "c": 1,
       "why": "been to — мама вернулась с фруктами."
      }
     ],
     "retry": {
      "cols": [
       "сейчас там (gone to / been in)",
       "побывал и вернулся (been to)"
      ],
      "why": "gone to и been in — человек сейчас там (или в пути). been to — он туда сходил или съездил и вернулся.",
      "cards": [
       {
        "t": "Dad has gone to the garage.",
        "c": 0,
        "why": "gone to — папа ещё в гараже."
       },
       {
        "t": "Dad has been to the garage.",
        "c": 1,
        "why": "been to — папа уже вернулся."
       },
       {
        "t": "My aunt has been in Rome since Friday.",
        "c": 0,
        "why": "been in + since — тётя всё ещё в Риме."
       },
       {
        "t": "My aunt has been to Rome three times.",
        "c": 1,
        "why": "been to — бывала и возвращалась."
       },
       {
        "t": "The children have gone to the park.",
        "c": 0,
        "why": "gone to — дети ещё в парке."
       },
       {
        "t": "Ben has been to the library. He's got three new books.",
        "c": 1,
        "why": "been to — Бен вернулся с книгами."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Не вернулся — gone. Бывал (ever, never) — been to. Находится там (for, since) — been in.",
   "items": [
    {
     "s": "My sister has been to London. She's coming back next week.",
     "bad": 3,
     "fix": [
      "gone"
     ],
     "why": "Сестра ещё не вернулась — has *gone* to London.",
     "wrong": [
      {
       "a": [
        "go",
        "went"
       ],
       "why": "Нужно *gone*: has gone to."
      }
     ],
     "pick": {
      "7": "coming — на месте: она вернётся на следующей неделе."
     },
     "retry": {
      "s": "Dad isn't here. He has been to work.",
      "bad": 5,
      "fix": [
       "gone"
      ],
      "why": "Папы нет, он ещё не вернулся — has *gone* to work.",
      "wrong": [
       {
        "a": [
         "go",
         "went"
        ],
        "why": "Нужно *gone*: has gone to."
       }
      ],
      "pick": {
       "1": "isn't — на месте: папы нет дома."
      }
     }
    },
    {
     "s": "Have you ever gone to Scotland?",
     "bad": 3,
     "fix": [
      "been"
     ],
     "why": "«Бывал ли когда-нибудь?» — Have you ever *been* to?",
     "wrong": [
      {
       "a": [
        "go",
        "went",
        "be"
       ],
       "why": "Нужно *been*: Have you ever been to…?"
      }
     ],
     "pick": {
      "2": "ever — на месте: «когда-нибудь»."
     },
     "retry": {
      "s": "I have never gone to a football match.",
      "bad": 3,
      "fix": [
       "been"
      ],
      "why": "«Никогда не бывал» — I have never *been* to.",
      "wrong": [
       {
        "a": [
         "go",
         "went",
         "be"
        ],
        "why": "Нужно *been*: I have never been to…"
       }
      ],
      "pick": {
       "2": "never — на месте: «никогда»."
      }
     }
    },
    {
     "s": "My cousin has been to Moscow for a month. She's staying with a friend.",
     "bad": 4,
     "fix": [
      "in"
     ],
     "why": "Она всё ещё там (for a month) — has been *in* Moscow.",
     "wrong": [
      {
       "a": [
        "at",
        "on"
       ],
       "why": "Нужно *in*: has been in Moscow."
      }
     ],
     "pick": {
      "3": "been — на месте; ошибка в слове после него."
     },
     "retry": {
      "s": "Grandma has been to hospital since Monday.",
      "bad": 3,
      "fix": [
       "in"
      ],
      "why": "Она всё ещё там (since Monday) — has been *in* hospital.",
      "wrong": [
       {
        "a": [
         "at",
         "on"
        ],
        "why": "Нужно *in*: has been in hospital."
       }
      ],
      "pick": {
       "2": "been — на месте; ошибка в слове после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно или нет?",
   "hint": "gone to — там или в пути, не вернулся. been to — побывал и вернулся. been in + for / since — сейчас там.",
   "items": [
    {
     "q": "Верно ли понят смысл предложения?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "«Dad has gone to the shops.» — Папа сейчас дома.",
       "ok": false,
       "why": "Нет: gone to — папа ещё не вернулся, его нет дома.",
       "brief": "Папы нет дома."
      },
      {
       "s": "«Kate has been to Paris.» — Кейт бывала в Париже.",
       "ok": true,
       "why": "Верно: been to — побывала и вернулась.",
       "brief": "Верно: бывала."
      },
      {
       "s": "«My uncle has been in Spain for a year.» — Дядя сейчас в Испании.",
       "ok": true,
       "why": "Верно: been in + for — всё ещё там.",
       "brief": "Верно: сейчас там."
      },
      {
       "s": "«The kids have been to the park.» — Дети ещё в парке.",
       "ok": false,
       "why": "Нет: been to — дети уже вернулись.",
       "brief": "Дети вернулись."
      },
      {
       "s": "«Gran has gone to the market.» — Бабушка ещё не вернулась с рынка.",
       "ok": true,
       "why": "Верно: gone to — ещё не вернулась.",
       "brief": "Верно: не вернулась."
      }
     ],
     "why": "gone to — ещё не вернулся; been to — вернулся; been in + for / since — сейчас там.",
     "retry": {
      "q": "Верно ли понят смысл предложения?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "«Mum has gone to work.» — Мама на работе.",
        "ok": true,
        "why": "Верно: gone to — ещё не вернулась, она на работе.",
        "brief": "Верно: она на работе."
       },
       {
        "s": "«Jack has been to London.» — Джек сейчас в Лондоне.",
        "ok": false,
        "why": "Нет: been to — Джек бывал там и вернулся.",
        "brief": "Джек вернулся."
       },
       {
        "s": "«My sister has been in Leeds since May.» — Сестра уже вернулась из Лидса.",
        "ok": false,
        "why": "Нет: been in + since — она всё ещё в Лидсе.",
        "brief": "Она всё ещё там."
       },
       {
        "s": "«Our neighbours have gone to Egypt.» — Соседей сейчас нет дома.",
        "ok": true,
        "why": "Верно: gone to — уехали и не вернулись.",
        "brief": "Верно: их нет."
       },
       {
        "s": "«I've never been to Scotland.» — Я никогда не был в Шотландии.",
        "ok": true,
        "why": "Верно: never been to — никогда не бывал.",
        "brief": "Верно: не бывал."
       }
      ],
      "why": "gone to — ещё не вернулся; been to — вернулся; been in + for / since — сейчас там."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи одним предложением",
   "say": "Напиши предложение целиком.",
   "hint": "Ушёл и ещё не вернулся — has gone to. Побывал и вернулся — has been to.",
   "items": [
    {
     "src": "Mum went to the market. She isn't back yet.",
     "task": "Скажи одним предложением с Present Perfect. Начни с Mum has…",
     "answers": [
      "Mum has gone to the market.",
      "Mum's gone to the market."
     ],
     "why": "Ещё не вернулась — *has gone to*.",
     "wrong": [
      {
       "a": [
        "Mum has been to the market."
       ],
       "why": "*has / have been to* — побывал и *вернулся*. А мама ещё не вернулась: has *gone* to."
      },
      {
       "a": [
        "Mum has went to the market."
       ],
       "why": "После has — третья форма: *gone*."
      }
     ],
     "other": "Начни с Mum has…",
     "retry": {
      "src": "Jack went to the library. He isn't back yet.",
      "task": "Скажи одним предложением с Present Perfect. Начни с Jack has…",
      "answers": [
       "Jack has gone to the library.",
       "Jack's gone to the library."
      ],
      "why": "Ещё не вернулся — *has gone to*.",
      "wrong": [
       {
        "a": [
         "Jack has been to the library."
        ],
        "why": "*has / have been to* — побывал и *вернулся*. А Джек ещё не вернулся: has *gone* to."
       },
       {
        "a": [
         "Jack has went to the library."
        ],
        "why": "После has — третья форма: *gone*."
       }
      ],
      "other": "Начни с Jack has…"
     }
    },
    {
     "src": "Ben went to Paris and came back.",
     "task": "Скажи об этом опыте с Present Perfect. Начни с Ben has…",
     "answers": [
      "Ben has been to Paris.",
      "Ben's been to Paris."
     ],
     "why": "Побывал и вернулся — *has been to*.",
     "wrong": [
      {
       "a": [
        "Ben has gone to Paris."
       ],
       "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А Бен вернулся: has *been* to."
      },
      {
       "a": [
        "Ben has been in Paris."
       ],
       "why": "*has / have been in* — *находится там* уже какое-то время. А Бен вернулся: has been *to*."
      }
     ],
     "other": "Начни с Ben has…",
     "retry": {
      "src": "My parents went to Egypt and came back.",
      "task": "Скажи об этом опыте с Present Perfect. Начни с My parents have…",
      "answers": [
       "My parents have been to Egypt."
      ],
      "why": "Побывали и вернулись — *have been to*.",
      "wrong": [
       {
        "a": [
         "My parents have gone to Egypt."
        ],
        "why": "*has / have gone to* — ушёл или уехал и ещё *не вернулся*. А родители вернулись: have *been* to."
       },
       {
        "a": [
         "My parents have been in Egypt."
        ],
        "why": "*has / have been in* — *находится там* уже какое-то время. А родители вернулись: have been *to*."
       }
      ],
      "other": "Начни с My parents have…"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Кого нет дома?",
   "hint": "has gone to — ещё не вернулся. has been in + for / since — сейчас там. has been to — уже вернулся домой.",
   "items": [
    {
     "task": "Нажми на имена (или слова) тех, кого сейчас нет дома.",
     "text": "Our house is quiet today. Dad has gone to work. Mum has been to the shops and is cooking now. My sister has been in Paris since Monday. My brother has been to the dentist's and is playing games.",
     "ok": [
      5,
      21
     ],
     "notes": {
      "5": "Dad has gone to work — папа ещё на работе.",
      "21": "has been in Paris since Monday — сестра всё ещё в Париже.",
      "10": "Mum has been to the shops — мама вернулась и готовит.",
      "29": "has been to the dentist's — брат вернулся и играет."
     },
     "why": "Нет дома: папа (has gone to) и сестра (has been in … since). Мама и брат вернулись (has been to).",
     "retry": {
      "task": "Нажми на имена (или слова) тех, кого сейчас нет дома.",
      "text": "It's Saturday morning. Gran has been to the market and is making tea. Grandad has gone to the garage. My cousin Lucy has been to the park and is reading now. Uncle Bob has been in Spain for two weeks.",
      "ok": [
       13,
       32
      ],
      "notes": {
       "13": "Grandad has gone to the garage — дедушка ещё в гараже.",
       "32": "Uncle Bob has been in Spain for two weeks — дядя всё ещё в Испании.",
       "3": "Gran has been to the market — бабушка вернулась и заваривает чай.",
       "21": "Lucy has been to the park — Люси вернулась и читает."
      },
      "why": "Нет дома: дедушка (has gone to) и дядя Боб (has been in … for). Бабушка и Люси вернулись (has been to)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "Бывал — have / has been to. Ушёл и не вернулся — has gone to. Находится там — has been in + for / since.",
   "items": [
    {
     "ru": "Ты когда-нибудь был в Лондоне?",
     "words": [
      "Have",
      "you",
      "ever",
      "been",
      "to",
      "London?"
     ],
     "extra": [
      "gone"
     ],
     "answer": "Have you ever been to London?",
     "alt": [],
     "why": "«Бывал ли когда-нибудь?» — *Have you ever been to*…?",
     "wrong": [
      {
       "a": "Have you been ever to London?",
       "why": "*ever* стоит перед been: Have you ever been to…?"
      }
     ],
     "extraWhy": {
      "gone": "gone — «уехал и не вернулся»; спрашиваем, бывал ли: been."
     },
     "other": "Начни с Have you ever…",
     "retry": {
      "ru": "Я никогда не был в Шотландии.",
      "words": [
       "I",
       "have",
       "never",
       "been",
       "to",
       "Scotland."
      ],
      "extra": [
       "gone"
      ],
      "answer": "I have never been to Scotland.",
      "alt": [],
      "why": "«Никогда не бывал» — *have never been to*.",
      "wrong": [
       {
        "a": "I have been never to Scotland.",
        "why": "*never* стоит перед been: I have never been to…"
       }
      ],
      "extraWhy": {
       "gone": "gone — «уехал и не вернулся»; говорим, что не бывал: been."
      },
      "other": "Начни с I have never…"
     }
    },
    {
     "ru": "Мой брат ушёл в спортзал. (Его нет дома.)",
     "words": [
      "My",
      "brother",
      "has",
      "gone",
      "to",
      "the",
      "gym."
     ],
     "extra": [
      "been"
     ],
     "answer": "My brother has gone to the gym.",
     "alt": [],
     "why": "Ещё не вернулся — *has gone to*.",
     "wrong": [],
     "extraWhy": {
      "been": "been to — «сходил и вернулся»; брат ещё не вернулся: gone."
     },
     "other": "Начни с My brother has…",
     "retry": {
      "ru": "Бабушка уже неделю в Москве.",
      "words": [
       "Gran",
       "has",
       "been",
       "in",
       "Moscow",
       "for",
       "a",
       "week."
      ],
      "extra": [
       "to"
      ],
      "answer": "Gran has been in Moscow for a week.",
      "alt": [],
      "why": "Находится там неделю — *has been in*.",
      "wrong": [],
      "extraWhy": {
       "to": "been to — «побывала и вернулась»; бабушка всё ещё там: been in."
      },
      "other": "Начни с Gran has been…"
     }
    }
   ]
  }
 ]
};
