/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp6-have-to",
 "grade": 6,
 "group": "10+",
 "module": "Module 8 · Rules & regulations",
 "topic": "have to",
 "title": "have to: нужно или не нужно?",
 "video": "10+/Mustn't, have to+rules about animals.mp4",
 "memo": {
  "rule": "*have to* — «приходится, нужно»: так сложились обстоятельства. *don't have to* — «не нужно, не обязательно».",
  "table": {
   "head": [
    "",
    "{g:+} Нужно",
    "{r:−} Не нужно"
   ],
   "rows": [
    [
     "*I, you,\nwe, they*",
     "I {g:have to} get up early.\nМне приходится рано вставать.",
     "You {r:don't have to} wash the dishes.\nТебе не нужно мыть посуду."
    ],
    [
     "*he, she, it*",
     "She {g:has to} walk the dog.\nЕй нужно выгуливать собаку.",
     "He {r:doesn't have to} cook.\nЕму не нужно готовить."
    ]
   ]
  },
  "tables": [
   {
    "title": "Почему «приходится»? Так сложилось",
    "head": [
     "Что случилось",
     "Что из-за этого"
    ],
    "rows": [
     [
      "The bus leaves at 7.30.\nАвтобус уходит в 7:30.",
      "I {g:have to} get up at 7.\nМне приходится вставать в 7."
     ],
     [
      "Mum is ill.\nМама болеет.",
      "Dad {g:has to} cook dinner.\nПапе приходится готовить ужин."
     ],
     [
      "It's Sunday.\nСегодня воскресенье.",
      "We {r:don't have to} go to school.\nНам не нужно идти в школу."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have to tidy her room.",
    "good": "She has to tidy her room.",
    "why": "he, she, it — *has to*."
   },
   {
    "bad": "He doesn't has to cook.",
    "good": "He doesn't have to cook.",
    "why": "После doesn't — снова *have*."
   },
   {
    "bad": "I have to walking the dog.",
    "good": "I have to walk the dog.",
    "why": "После have to — простая форма глагола."
   }
  ],
  "remember": "{r:don't have to} — «не нужно, можно не делать». Это *не* «нельзя»! «Нельзя» — mustn't.",
  "note": "has to и doesn't have to — для he, she, it, как в Present Simple: she works — she doesn't work.",
  "examples": [
   {
    "en": "We have to be at the airport at 9 o'clock.",
    "ru": "Нам нужно быть в аэропорту в 9 часов."
   },
   {
    "en": "You don't have to wash the dishes. I'll do it.",
    "ru": "Тебе не нужно мыть посуду. Я помою."
   },
   {
    "en": "My brother has to wear a uniform at school.",
    "ru": "Моему брату приходится носить форму в школе."
   },
   {
    "en": "It's Saturday, so I don't have to get up early.",
    "ru": "Сегодня суббота, поэтому мне не нужно рано вставать."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что случилось — что из-за этого",
   "hint": "have to — потому что так сложилось и по-другому нельзя. don't have to — делать не нужно, можно не делать.",
   "items": [
    {
     "pairs": [
      {
       "l": "The bus leaves at 7.",
       "r": "I have to get up early.",
       "why": "Автобус уходит рано — *приходится* рано вставать."
      },
      {
       "l": "It's Sunday.",
       "r": "We don't have to go to school.",
       "why": "Воскресенье — в школу идти *не нужно*."
      },
      {
       "l": "Mum is ill.",
       "r": "Dad has to cook dinner.",
       "why": "Мама болеет — папе *приходится* готовить."
      },
      {
       "l": "We've got a dishwasher.",
       "r": "You don't have to wash the dishes.",
       "why": "Есть посудомоечная машина — мыть посуду *не нужно*."
      },
      {
       "l": "My dog is hungry.",
       "r": "I have to feed it.",
       "why": "Собака голодная — её *нужно* покормить."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Our plane leaves at 9.",
        "r": "We have to be at the airport at 8.",
        "why": "Самолёт улетает в 9 — *нужно* быть в аэропорту раньше."
       },
       {
        "l": "It's the holidays.",
        "r": "I don't have to do homework.",
        "why": "Каникулы — делать уроки *не нужно*."
       },
       {
        "l": "Grandma can't walk well.",
        "r": "Tom has to do her shopping.",
        "why": "Бабушке трудно ходить — Тому *приходится* ходить за покупками."
       },
       {
        "l": "Dad is cooking dinner.",
        "r": "Mum doesn't have to cook.",
        "why": "Ужин готовит папа — маме готовить *не нужно*."
       },
       {
        "l": "It's raining.",
        "r": "I have to take an umbrella.",
        "why": "Идёт дождь — *приходится* взять зонт."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "I, you, we, they — have to / don't have to. He, she, it — has to / doesn't have to. Подумай: это нужно делать или нет?",
   "items": [
    {
     "q": "My dad ___ work on Saturdays. His shop is open seven days a week.",
     "opts": [
      {
       "t": "has to",
       "ok": true,
       "why": "Папа — он: *has to*. Магазин работает каждый день — приходится работать и в субботу."
      },
      {
       "t": "have to",
       "why": "have to — для I, you, we, they. Dad — он: *has to*."
      },
      {
       "t": "doesn't have to",
       "why": "Магазин открыт всю неделю — работать в субботу *приходится*. Значит, has to, а не «не нужно»."
      }
     ],
     "retry": {
      "q": "My mum ___ get up at 6 o'clock. She starts work at 7.",
      "opts": [
       {
        "t": "has to",
        "ok": true,
        "why": "Мама — она: *has to*. Работа в 7 — приходится рано вставать."
       },
       {
        "t": "have to",
        "why": "have to — для I, you, we, they. Mum — она: *has to*."
       },
       {
        "t": "doesn't have to",
        "why": "Работа в 7 — вставать в 6 *приходится*. Значит, has to."
       }
      ]
     }
    },
    {
     "q": "It's Sunday tomorrow. We ___ go to school.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "В воскресенье в школу идти не нужно. We — *don't have to*."
      },
      {
       "t": "doesn't have to",
       "why": "doesn't — только для he, she, it. We — *don't have to*."
      },
      {
       "t": "have to",
       "why": "Завтра воскресенье — в школу идти *не нужно*: don't have to."
      }
     ],
     "retry": {
      "q": "You ___ cook dinner tonight. There's a pizza in the fridge.",
      "opts": [
       {
        "t": "don't have to",
        "ok": true,
        "why": "Есть пицца — готовить не нужно. You — *don't have to*."
       },
       {
        "t": "doesn't have to",
        "why": "doesn't — только для he, she, it. You — *don't have to*."
       },
       {
        "t": "have to",
        "why": "В холодильнике пицца — готовить *не нужно*: don't have to."
       }
      ]
     }
    },
    {
     "q": "Kate ___ take the bus. Her school is next to her house.",
     "opts": [
      {
       "t": "doesn't have to",
       "ok": true,
       "why": "Школа рядом — ехать на автобусе не нужно. Kate — она: *doesn't have to*."
      },
      {
       "t": "don't have to",
       "why": "don't — для I, you, we, they. Kate — она: *doesn't have to*."
      },
      {
       "t": "has to",
       "why": "Школа рядом с домом — автобус *не нужен*: doesn't have to."
      }
     ],
     "retry": {
      "q": "Tom ___ wear a uniform. There's no uniform at his school.",
      "opts": [
       {
        "t": "doesn't have to",
        "ok": true,
        "why": "Формы в школе нет — носить её не нужно. Tom — он: *doesn't have to*."
       },
       {
        "t": "don't have to",
        "why": "don't — для I, you, we, they. Tom — он: *doesn't have to*."
       },
       {
        "t": "has to",
        "why": "В школе нет формы — носить её *не нужно*: doesn't have to."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "have или has?",
   "say": "Кому подходит have to, а кому — has to?",
   "hint": "he, she, it и один человек или предмет (Mum, Tom) — has to. I, you, we, they и несколько человек — have to.",
   "items": [
    {
     "cols": [
      "have to",
      "has to"
     ],
     "why": "has to — для he, she, it (один человек, не я и не ты). Остальным — have to.",
     "cards": [
      {
       "t": "I",
       "c": 0,
       "why": "I — *have to*: I have to go."
      },
      {
       "t": "You",
       "c": 0,
       "why": "You — *have to*: You have to help."
      },
      {
       "t": "My parents",
       "c": 0,
       "why": "My parents = they — *have to*."
      },
      {
       "t": "My sister",
       "c": 1,
       "why": "My sister = she — *has to*."
      },
      {
       "t": "He",
       "c": 1,
       "why": "He — *has to*."
      },
      {
       "t": "Our teacher",
       "c": 1,
       "why": "Our teacher — один человек (he / she) — *has to*."
      }
     ],
     "retry": {
      "cols": [
       "don't have to",
       "doesn't have to"
      ],
      "why": "doesn't have to — для he, she, it. Остальным — don't have to.",
      "cards": [
       {
        "t": "We",
        "c": 0,
        "why": "We — *don't have to*."
       },
       {
        "t": "They",
        "c": 0,
        "why": "They — *don't have to*."
       },
       {
        "t": "Ben and Kate",
        "c": 0,
        "why": "Ben and Kate = they — *don't have to*."
       },
       {
        "t": "Ben",
        "c": 1,
        "why": "Ben = he — *doesn't have to*."
       },
       {
        "t": "She",
        "c": 1,
        "why": "She — *doesn't have to*."
       },
       {
        "t": "My mum",
        "c": 1,
        "why": "My mum = she — *doesn't have to*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши have to, has to, don't have to или doesn't have to",
   "say": "(+) — нужно, (−) — не нужно.",
   "hint": "Посмотри, кто делает: he, she, it — has to / doesn't have to; остальные — have to / don't have to.",
   "items": [
    {
     "q": "We ___ be at the airport at 9 o'clock. Our plane leaves at 10. (+)",
     "answers": [
      "have to"
     ],
     "why": "We — *have to*: самолёт в 10, приходится быть в аэропорту в 9.",
     "wrong": [
      {
       "a": [
        "has to"
       ],
       "why": "has to — для he, she, it. We — *have to*."
      },
      {
       "a": [
        "don't have to"
       ],
       "why": "Стоит (+): это нужно делать — *have to*."
      }
     ],
     "other": "We + нужно → ?",
     "retry": {
      "q": "I ___ get up early tomorrow. My train leaves at 7. (+)",
      "answers": [
       "have to"
      ],
      "why": "I — *have to*: поезд в 7, приходится рано вставать.",
      "wrong": [
       {
        "a": [
         "has to"
        ],
        "why": "has to — для he, she, it. I — *have to*."
       },
       {
        "a": [
         "don't have to"
        ],
        "why": "Стоит (+): это нужно делать — *have to*."
       }
      ],
      "other": "I + нужно → ?"
     }
    },
    {
     "q": "Sam ___ feed the dog. His sister does it. (−)",
     "answers": [
      "doesn't have to",
      "does not have to"
     ],
     "why": "Sam — он: *doesn't have to*. Собаку кормит сестра.",
     "wrong": [
      {
       "a": [
        "don't have to",
        "do not have to"
       ],
       "why": "don't — для I, you, we, they. Sam — он: *doesn't have to*."
      },
      {
       "a": [
        "doesn't has to"
       ],
       "why": "После doesn't — *have*: doesn't have to."
      }
     ],
     "other": "Sam = he + не нужно → ?",
     "retry": {
      "q": "Ann ___ cook today. Her grandma is cooking dinner. (−)",
      "answers": [
       "doesn't have to",
       "does not have to"
      ],
      "why": "Ann — она: *doesn't have to*. Ужин готовит бабушка.",
      "wrong": [
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "don't — для I, you, we, they. Ann — она: *doesn't have to*."
       },
       {
        "a": [
         "doesn't has to"
        ],
        "why": "После doesn't — *have*: doesn't have to."
       }
      ],
      "other": "Ann = she + не нужно → ?"
     }
    },
    {
     "q": "Mum is at work, so my brother ___ take the rubbish out. (+)",
     "answers": [
      "has to"
     ],
     "why": "Брат — он: *has to*. Мама на работе, приходится ему.",
     "wrong": [
      {
       "a": [
        "have to"
       ],
       "why": "have to — для I, you, we, they. Brother — он: *has to*."
      },
      {
       "a": [
        "doesn't have to"
       ],
       "why": "Стоит (+): это нужно делать — *has to*."
      }
     ],
     "other": "my brother = he + нужно → ?",
     "retry": {
      "q": "Dad is ill, so Mum ___ walk the dog. (+)",
      "answers": [
       "has to"
      ],
      "why": "Мама — она: *has to*. Папа болеет, приходится ей.",
      "wrong": [
       {
        "a": [
         "have to"
        ],
        "why": "have to — для I, you, we, they. Mum — она: *has to*."
       },
       {
        "a": [
         "doesn't have to"
        ],
        "why": "Стоит (+): это нужно делать — *has to*."
       }
      ],
      "other": "Mum = she + нужно → ?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "В кино или убираться?",
   "hint": "Нужно — have to / has to, не нужно — don't have to / doesn't have to. He, she — has / doesn't.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси зовёт Марка в кино, но у Марка дела по дому.",
     "lines": [
      {
       "who": 0,
       "t": "Mark, let's go to the cinema!"
      },
      {
       "who": 1,
       "t": "Sorry, I can't now. I ___ tidy my room.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "I — *have to*: убраться приходится."
        },
        {
         "t": "has to",
         "why": "has to — для he, she, it. I — *have to*."
        },
        {
         "t": "don't have to",
         "why": "Марк не может пойти — значит, убираться *нужно*: have to."
        }
       ]
      },
      {
       "who": 0,
       "t": "Now? But it's Saturday!"
      },
      {
       "who": 1,
       "t": "I know. My little sister doesn't help. She ___ do it. She's only four!",
       "opts": [
        {
         "t": "doesn't have to",
         "ok": true,
         "why": "Сестре четыре года — ей *не нужно* убираться. She — doesn't have to."
        },
        {
         "t": "don't have to",
         "why": "don't — для I, you, we, they. She — *doesn't have to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. The film starts at five, so you ___ hurry.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Фильм только в пять — торопиться *не нужно*: you don't have to."
        },
        {
         "t": "doesn't have to",
         "why": "doesn't — только для he, she, it. You — *don't have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! See you at half past four."
      }
     ],
     "why": "I, you — have to / don't have to; she — doesn't have to.",
     "retry": {
      "names": [
       "Lucy",
       "Mark"
      ],
      "scene": "Люси рассказывает Марку о поездке на каникулы.",
      "lines": [
       {
        "who": 0,
        "t": "We're flying to Sochi tomorrow! The plane is at seven in the morning, so we ___ get up at four.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Самолёт рано — вставать *приходится*. We — have to."
         },
         {
          "t": "don't have to",
          "why": "Самолёт в семь утра — вставать в четыре *нужно*: have to."
         }
        ]
       },
       {
        "who": 1,
        "t": "At four? Poor you! My dad ___ get up early every day. He's a pilot.",
        "opts": [
         {
          "t": "has to",
          "ok": true,
          "why": "Dad — он: *has to*."
         },
         {
          "t": "have to",
          "why": "have to — для I, you, we, they. Dad — он: *has to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "But it's the holidays! I ___ do any homework.",
        "opts": [
         {
          "t": "don't have to",
          "ok": true,
          "why": "Каникулы — уроки делать *не нужно*. I — don't have to."
         },
         {
          "t": "doesn't have to",
          "why": "doesn't — только для he, she, it. I — *don't have to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Lucky you! And who's going to feed your cat?"
       },
       {
        "who": 0,
        "t": "Our neighbour. So Mum ___ worry.",
        "opts": [
         {
          "t": "doesn't have to",
          "ok": true,
          "why": "Кошку покормит сосед — маме *не нужно* волноваться. Mum — she: doesn't have to."
         },
         {
          "t": "don't have to",
          "why": "don't — для I, you, we, they. Mum — она: *doesn't have to*."
         }
        ]
       }
      ],
      "why": "we — have to; dad — has to; I — don't have to; Mum — doesn't have to."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли переведено?",
   "hint": "have to — «приходится, нужно». don't have to — «не нужно, не обязательно» (но не «нельзя»!).",
   "items": [
    {
     "q": "Верно ли переведено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "We have to get up early. — Нам приходится рано вставать.",
       "ok": true,
       "why": "Верно: have to — «приходится».",
       "brief": "have to — приходится."
      },
      {
       "s": "You don't have to come. — Тебе нельзя приходить.",
       "ok": false,
       "why": "don't have to — «не нужно, не обязательно»: Тебе не обязательно приходить. «Нельзя» — mustn't.",
       "brief": "Не «нельзя», а «не обязательно»."
      },
      {
       "s": "She has to walk the dog. — Ей нужно выгулять собаку.",
       "ok": true,
       "why": "Верно: has to — «нужно».",
       "brief": "has to — нужно."
      },
      {
       "s": "He doesn't have to cook. — Ему не нужно готовить.",
       "ok": true,
       "why": "Верно: doesn't have to — «не нужно».",
       "brief": "doesn't have to — не нужно."
      },
      {
       "s": "I don't have to wear a uniform. — Мне запрещено носить форму.",
       "ok": false,
       "why": "don't have to — «не нужно»: Мне не нужно носить форму. Запрета здесь нет.",
       "brief": "Не запрет, а «не нужно»."
      }
     ],
     "retry": {
      "q": "Верно ли переведено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "I have to feed my cat. — Мне нужно покормить кошку.",
        "ok": true,
        "why": "Верно: have to — «нужно».",
        "brief": "have to — нужно."
       },
       {
        "s": "You don't have to wash the dishes. — Тебе нельзя мыть посуду.",
        "ok": false,
        "why": "don't have to — «не нужно»: Тебе не нужно мыть посуду. «Нельзя» — mustn't.",
        "brief": "Не «нельзя», а «не нужно»."
       },
       {
        "s": "Dad has to work on Sundays. — Папе приходится работать по воскресеньям.",
        "ok": true,
        "why": "Верно: has to — «приходится».",
        "brief": "has to — приходится."
       },
       {
        "s": "Kate doesn't have to get up early. — Кейт запрещено рано вставать.",
        "ok": false,
        "why": "doesn't have to — «не нужно»: Кейт не нужно рано вставать. Запрета нет.",
        "brief": "Не запрет, а «не нужно»."
       },
       {
        "s": "We don't have to hurry. — Нам не нужно торопиться.",
        "ok": true,
        "why": "Верно: don't have to — «не нужно».",
        "brief": "don't have to — не нужно."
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
   "hint": "Кто + has to / have to + что делать. Отрицание: Кто + don't / doesn't have to + что делать.",
   "items": [
    {
     "ru": "Ей приходится вставать в шесть часов.",
     "words": [
      "she",
      "has",
      "to",
      "get",
      "up",
      "at",
      "six",
      "o'clock"
     ],
     "extra": [
      "have"
     ],
     "extraWhy": {
      "have": "She — has to, поэтому have лишнее."
     },
     "answer": "She has to get up at six o'clock.",
     "why": "She *has to* + get up.",
     "other": "Начни с She has to …",
     "retry": {
      "ru": "Ему приходится ездить в школу на автобусе.",
      "words": [
       "he",
       "has",
       "to",
       "go",
       "to",
       "school",
       "by",
       "bus"
      ],
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "He — has to, поэтому have лишнее."
      },
      "answer": "He has to go to school by bus.",
      "why": "He *has to* + go.",
      "other": "Начни с He has to …"
     }
    },
    {
     "ru": "Нам не нужно надевать форму.",
     "words": [
      "we",
      "don't",
      "have",
      "to",
      "wear",
      "a",
      "uniform"
     ],
     "extra": [
      "doesn't"
     ],
     "extraWhy": {
      "doesn't": "doesn't — для he, she, it. We — *don't*."
     },
     "answer": "We don't have to wear a uniform.",
     "why": "We *don't have to* + wear.",
     "other": "Начни с We don't have to …",
     "retry": {
      "ru": "Тебе не нужно мыть посуду.",
      "words": [
       "you",
       "don't",
       "have",
       "to",
       "wash",
       "the",
       "dishes"
      ],
      "extra": [
       "mustn't"
      ],
      "extraWhy": {
       "mustn't": "mustn't — «нельзя». «Не нужно» — *don't have to*."
      },
      "answer": "You don't have to wash the dishes.",
      "why": "«Не нужно» — *don't have to* + wash.",
      "other": "Начни с You don't have to …"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи, что это не нужно",
   "hint": "have to → don't have to; has to → doesn't have to (после doesn't — снова have).",
   "items": [
    {
     "src": "I have to get up early today.",
     "task": "Сегодня выходной. Скажи, что рано вставать *не нужно*.",
     "answers": [
      "I don't have to get up early today.",
      "I do not have to get up early today."
     ],
     "why": "have to → *don't have to*: I don't have to get up early today.",
     "wrong": [
      {
       "a": [
        "I haven't to get up early today."
       ],
       "why": "Отрицание строим с don't: I *don't have to*…"
      },
      {
       "a": [
        "I doesn't have to get up early today."
       ],
       "why": "doesn't — для he, she, it. I — *don't*."
      },
      {
       "a": [
        "I mustn't get up early today."
       ],
       "why": "mustn't — «нельзя». «Не нужно» — *don't have to*."
      }
     ],
     "other": "Образец: I don't have to …",
     "retry": {
      "src": "We have to do the shopping today.",
      "task": "В холодильнике всё есть. Скажи, что идти за покупками *не нужно*.",
      "answers": [
       "We don't have to do the shopping today.",
       "We do not have to do the shopping today."
      ],
      "why": "have to → *don't have to*: We don't have to do the shopping today.",
      "wrong": [
       {
        "a": [
         "We haven't to do the shopping today."
        ],
        "why": "Отрицание строим с don't: We *don't have to*…"
       },
       {
        "a": [
         "We doesn't have to do the shopping today."
        ],
        "why": "doesn't — для he, she, it. We — *don't*."
       },
       {
        "a": [
         "We mustn't do the shopping today."
        ],
        "why": "mustn't — «нельзя». «Не нужно» — *don't have to*."
       }
      ],
      "other": "Образец: We don't have to …"
     }
    },
    {
     "src": "Kate has to feed the cat.",
     "task": "Кошку уже покормил брат. Скажи, что Кейт этого делать *не нужно*.",
     "answers": [
      "Kate doesn't have to feed the cat.",
      "Kate does not have to feed the cat."
     ],
     "why": "has to → *doesn't have to*: Kate doesn't have to feed the cat.",
     "wrong": [
      {
       "a": [
        "Kate doesn't has to feed the cat."
       ],
       "why": "После doesn't — снова *have*: doesn't have to."
      },
      {
       "a": [
        "Kate don't have to feed the cat."
       ],
       "why": "Kate — она: *doesn't*."
      },
      {
       "a": [
        "Kate hasn't to feed the cat."
       ],
       "why": "Отрицание строим с doesn't: Kate *doesn't have to*…"
      }
     ],
     "other": "Образец: Kate doesn't have to …",
     "retry": {
      "src": "Tom has to wash the dishes.",
      "task": "Сегодня посуду моет папа. Скажи, что Тому этого делать *не нужно*.",
      "answers": [
       "Tom doesn't have to wash the dishes.",
       "Tom does not have to wash the dishes."
      ],
      "why": "has to → *doesn't have to*: Tom doesn't have to wash the dishes.",
      "wrong": [
       {
        "a": [
         "Tom doesn't has to wash the dishes."
        ],
        "why": "После doesn't — снова *have*: doesn't have to."
       },
       {
        "a": [
         "Tom don't have to wash the dishes."
        ],
        "why": "Tom — он: *doesn't*."
       },
       {
        "a": [
         "Tom hasn't to wash the dishes."
        ],
        "why": "Отрицание строим с doesn't: Tom *doesn't have to*…"
       }
      ],
      "other": "Образец: Tom doesn't have to …"
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что делать не нужно?",
   "hint": "Ищи don't have to / doesn't have to и отмечай глагол сразу после них — это то, что делать не нужно.",
   "items": [
    {
     "task": "Нажми на все дела, которые делать *не нужно* — глаголы после don't have to / doesn't have to.",
     "text": "It's Sunday. I don't have to go to school and I don't have to get up early. But I have to feed my dog. Mum doesn't have to cook. Dad is cooking lunch.",
     "ok": [
      6,
      14,
      28
     ],
     "notes": {
      "6": "*don't have to go* — идти в школу не нужно.",
      "14": "*don't have to get up* — рано вставать не нужно.",
      "21": "*have to feed* — собаку покормить *нужно*, отрицания нет.",
      "28": "*doesn't have to cook* — маме готовить не нужно.",
      "31": "*is cooking* — это папа делает сейчас, have to тут нет."
     },
     "why": "Не нужно — то, что стоит после don't have to / doesn't have to. После have to — то, что делать нужно.",
     "retry": {
      "task": "Нажми на все дела, которые делать *не нужно* — глаголы после don't have to / doesn't have to.",
      "text": "It's the holidays! I don't have to do homework and I don't have to wear my uniform. But I have to walk the dog every morning. My sister doesn't have to help me.",
      "ok": [
       7,
       14,
       31
      ],
      "notes": {
       "7": "*don't have to do* — делать уроки не нужно.",
       "14": "*don't have to wear* — носить форму не нужно.",
       "21": "*have to walk* — гулять с собакой *нужно*, отрицания нет.",
       "31": "*doesn't have to help* — сестре помогать не нужно."
      },
      "why": "Не нужно — то, что стоит после don't have to / doesn't have to. После have to — то, что делать нужно."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "he, she, it — has to; после doesn't — have; после have to — простая форма глагола.",
   "items": [
    {
     "s": "My sister have to wash the dishes every day.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "My sister — она: *has* to.",
     "wrong": [
      {
       "a": [
        "haves"
       ],
       "why": "Такой формы нет. She — *has* to."
      }
     ],
     "retry": {
      "s": "Our teacher have to check a lot of homework.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "Our teacher — один человек (he / she): *has* to.",
      "wrong": [
       {
        "a": [
         "haves"
        ],
        "why": "Такой формы нет. Our teacher — *has* to."
       }
      ]
     }
    },
    {
     "s": "He doesn't has to clean the car.",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "После doesn't — снова *have*: doesn't have to.",
     "wrong": [
      {
       "a": [
        "had"
       ],
       "why": "Нужно не прошедшее время, а *have*: doesn't have to."
      }
     ],
     "retry": {
      "s": "She doesn't has to get up early on Sundays.",
      "bad": 2,
      "fix": [
       "have"
      ],
      "why": "После doesn't — снова *have*: doesn't have to.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "Нужно не прошедшее время, а *have*: doesn't have to."
       }
      ]
     }
    },
    {
     "s": "I have to washing my bike.",
     "bad": 3,
     "fix": [
      "wash"
     ],
     "why": "После have to — простая форма глагола: *wash*.",
     "wrong": [
      {
       "a": [
        "washes"
       ],
       "why": "После have to глагол не меняется: *wash*."
      }
     ],
     "retry": {
      "s": "We have to cleaning our classroom.",
      "bad": 3,
      "fix": [
       "clean"
      ],
      "why": "После have to — простая форма глагола: *clean*.",
      "wrong": [
       {
        "a": [
         "cleans"
        ],
        "why": "После have to глагол не меняется: *clean*."
       }
      ]
     }
    }
   ]
  }
 ]
};
