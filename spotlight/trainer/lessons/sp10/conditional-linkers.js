/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-conditional-linkers",
 "grade": 10,
 "group": "10+",
 "module": "Module 6 · Food & Health",
 "topic": "Conditional linkers (unless, provided…)",
 "title": "Conditional linkers: provided, as long as, even if, otherwise, If you would…",
 "memo": {
  "rule": "Вместо *if* бывают другие слова-связки условия. У каждой — свой оттенок: «если не», «только при условии, что», «даже если», «иначе»…",
  "table": {
   "head": [
    "Связка — значит",
    "Пример"
   ],
   "rows": [
    [
     "{b:unless}\n= *если не*",
     "You'll be late {b:unless} you hurry.\nОпоздаешь, если не поторопишься."
    ],
    [
     "{b:provided (that)}\n{b:providing (that)}\n{b:as long as}\n{b:on condition (that)}\n= *только при условии, что*",
     "You can go out {b:as long as} you're back by ten.\nМожешь пойти гулять, при условии что вернёшься к десяти."
    ],
    [
     "{b:even if}\n= *даже если*",
     "I'll go jogging {b:even if} it rains.\nЯ пойду на пробежку, даже если будет дождь."
    ],
    [
     "{b:what if}\n{b:supposing}\n= *а что, если…?\nпредположим, что…*",
     "{b:What if} the café is closed?\nА что, если кафе закрыто?"
    ],
    [
     "{b:otherwise}\n{b:or else}\n= *иначе, а то*",
     "Wear a hat, {b:otherwise} you'll get cold.\nНадень шапку, иначе замёрзнешь."
    ],
    [
     "{b:but for}\n+ сущ.\n= *если бы не*",
     "{b:But for} your help, I would have failed.\nЕсли бы не твоя помощь, я бы провалился."
    ]
   ]
  },
  "tables": [
   {
    "title": "will / would / should после if — особые случаи",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "вежливая просьба:\n{p:will / would}",
      "{p:If you would} wait here, the doctor will see you soon.\nПодождите здесь, пожалуйста, — врач скоро вас примет."
     ],
     [
      "раздражение:\n{p:will}",
      "{p:If you will eat} so much junk food, of course you feel ill!\nРаз уж ты упорно ешь столько фастфуда, конечно, тебе плохо!"
     ],
     [
      "«если вдруг»:\n{p:should}",
      "{p:If you should need} help, call me.\nЕсли вдруг понадобится помощь, позвони."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Unless you don't hurry, you'll be late.",
    "good": "Unless you hurry, you'll be late.",
    "why": "*unless* уже значит «если не»."
   },
   {
    "bad": "As long as you will be back by ten, you can go.",
    "good": "As long as you are back by ten, you can go.",
    "why": "После связок условия о будущем — Present Simple."
   },
   {
    "bad": "But for you helped me, I would have failed.",
    "good": "But for your help, I would have failed.",
    "why": "После *but for* — существительное, а не целое предложение."
   }
  ],
  "remember": "Связки условия работают как *if*: о будущем после них — Present Simple. *will / would / should* после if — только для просьбы, раздражения или «если вдруг».",
  "note": "*otherwise / or else* стоят во второй части, после совета или приказа: Hurry up, or else you'll miss the bus. С *even if* результат будет в любом случае.",
  "examples": [
   {
    "en": "You can have a dog provided that you walk it every day.",
    "ru": "Можешь завести собаку при условии, что будешь гулять с ней каждый день."
   },
   {
    "en": "Even if you run, you won't catch the bus.",
    "ru": "Даже если побежишь, на автобус не успеешь."
   },
   {
    "en": "Eat something now, or else you'll be hungry in class.",
    "ru": "Поешь сейчас, а то проголодаешься на уроке."
   },
   {
    "en": "If you should feel worse, call the doctor.",
    "ru": "Если вдруг почувствуешь себя хуже, вызови врача."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Какая связка по смыслу?",
   "hint": "Переведи предложение с каждым вариантом: «если не», «при условии, что», «даже если», «иначе», «если бы не». Какой смысл логичный?",
   "items": [
    {
     "q": "You can borrow my bike ___ you bring it back tomorrow.",
     "opts": [
      {
       "t": "as long as",
       "ok": true,
       "why": "«Можешь взять, *при условии что* вернёшь завтра» — *as long as*."
      },
      {
       "t": "unless",
       "why": "*unless* — «если не»: «можешь взять, если не вернёшь» — нелогично."
      },
      {
       "t": "even if",
       "why": "*even if* — «даже если»: «можешь взять, даже если вернёшь» — нелогично."
      }
     ],
     "retry": {
      "q": "I'll lend you my notes ___ you promise to give them back on Monday.",
      "opts": [
       {
        "t": "provided",
        "ok": true,
        "why": "«Дам, *при условии что* пообещаешь вернуть» — *provided*."
       },
       {
        "t": "unless",
        "why": "*unless* — «если не»: «дам, если не пообещаешь» — нелогично."
       },
       {
        "t": "even if",
        "why": "*even if* — «даже если»: «дам, даже если пообещаешь» — нелогично."
       }
      ]
     }
    },
    {
     "q": "I'm going to the gym tonight ___ I'm tired.",
     "opts": [
      {
       "t": "even if",
       "ok": true,
       "why": "«Пойду, *даже если* устану» — *even if*: пойду в любом случае."
      },
      {
       "t": "as long as",
       "why": "*as long as* — «при условии, что»: «пойду, только если устану» — странно."
      },
      {
       "t": "otherwise",
       "why": "*otherwise* — «иначе», после него не условие, а последствие. Здесь «даже если»: *even if*."
      }
     ],
     "retry": {
      "q": "We're having the picnic ___ it rains.",
      "opts": [
       {
        "t": "even if",
        "ok": true,
        "why": "«Пикник будет, *даже если* пойдёт дождь» — *even if*."
       },
       {
        "t": "provided",
        "why": "*provided* — «при условии, что»: «пикник будет, только если пойдёт дождь» — нелогично."
       },
       {
        "t": "otherwise",
        "why": "*otherwise* — «иначе», после него не условие, а последствие. Здесь «даже если»: *even if*."
       }
      ]
     }
    },
    {
     "q": "Take an umbrella, ___ you'll get wet.",
     "opts": [
      {
       "t": "otherwise",
       "ok": true,
       "why": "«Возьми зонт, *иначе* промокнешь» — *otherwise*."
      },
      {
       "t": "unless",
       "why": "*unless* — «если не»: «возьми зонт, если не промокнешь» — нелогично. Нужно «иначе»: *otherwise*."
      },
      {
       "t": "even if",
       "why": "*even if* — «даже если»: «возьми зонт, даже если промокнешь» — нелогично."
      }
     ],
     "retry": {
      "q": "Eat something now, ___ you'll be hungry in class.",
      "opts": [
       {
        "t": "or else",
        "ok": true,
        "why": "«Поешь сейчас, *а то* проголодаешься» — *or else*."
       },
       {
        "t": "unless",
        "why": "*unless* — «если не»: «поешь, если не проголодаешься» — нелогично. Нужно «а то»: *or else*."
       },
       {
        "t": "provided",
        "why": "*provided* — «при условии, что»: нелогично. Нужно «а то»: *or else*."
       }
      ]
     }
    },
    {
     "q": "___ for my brother's help, I would never have finished my science project.",
     "opts": [
      {
       "t": "But",
       "ok": true,
       "why": "*But for* + существительное — «если бы не»: если бы не помощь брата…"
      },
      {
       "t": "What",
       "why": "*What if* — «а что, если…?». *What for* — «зачем». Здесь «если бы не»: *But for*."
      },
      {
       "t": "Even",
       "why": "*Even if* — «даже если», а *even for* здесь не подходит. «Если бы не» — *But for*."
      }
     ],
     "retry": {
      "q": "___ for the doctor's quick work, the boy might have died.",
      "opts": [
       {
        "t": "But",
        "ok": true,
        "why": "*But for* + существительное — «если бы не»: если бы не быстрая работа врача…"
       },
       {
        "t": "Supposing",
        "why": "*Supposing* — «предположим, что», после него целое предложение, без for. Здесь «если бы не»: *But for*."
       },
       {
        "t": "Even",
        "why": "*Even if* — «даже если», а *even for* здесь не подходит. «Если бы не» — *But for*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Связка и её смысл",
   "hint": "Вспомни таблицу в памятке: какая связка что значит.",
   "items": [
    {
     "pairs": [
      {
       "l": "unless",
       "r": "если не",
       "why": "*unless* = if not — «если не»."
      },
      {
       "l": "provided that",
       "r": "при условии, что",
       "why": "*provided (that)* — «при условии, что»."
      },
      {
       "l": "even if",
       "r": "даже если",
       "why": "*even if* — «даже если»: результат будет в любом случае."
      },
      {
       "l": "what if",
       "r": "а что, если…?",
       "why": "*what if* — «а что, если…?» — вопрос о возможной ситуации."
      },
      {
       "l": "but for",
       "r": "если бы не",
       "why": "*but for* + существительное — «если бы не»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "as long as",
        "r": "при условии, что",
        "why": "*as long as* — «при условии, что»."
       },
       {
        "l": "or else",
        "r": "а то, иначе",
        "why": "*or else* — «а то, иначе»."
       },
       {
        "l": "supposing",
        "r": "предположим, что",
        "why": "*supposing* — «предположим, что…»."
       },
       {
        "l": "even if",
        "r": "даже если",
        "why": "*even if* — «даже если»."
       },
       {
        "l": "unless",
        "r": "если не",
        "why": "*unless* = if not — «если не»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши связку",
   "hint": "В скобках — подсказка по-русски. Впиши английскую связку с таким смыслом.",
   "items": [
    {
     "q": "You can watch TV ___ you've done your homework. (при условии, что)",
     "answers": [
      "as long as",
      "provided",
      "providing",
      "provided that",
      "providing that",
      "on condition that"
     ],
     "why": "«При условии, что» — *as long as / provided (that) / providing (that) / on condition (that)*.",
     "wrong": [
      {
       "a": [
        "if"
       ],
       "why": "*if* — просто «если». «При условии, что» — *as long as* или *provided*."
      },
      {
       "a": [
        "unless"
       ],
       "why": "*unless* — «если не». «При условии, что» — *as long as* или *provided*."
      },
      {
       "a": [
        "even if"
       ],
       "why": "*even if* — «даже если». «При условии, что» — *as long as* или *provided*."
      }
     ],
     "other": "«При условии, что» — as long as / provided (that).",
     "retry": {
      "q": "You can have a dog ___ you walk it every day. (при условии, что)",
      "answers": [
       "as long as",
       "provided",
       "providing",
       "provided that",
       "providing that",
       "on condition that"
      ],
      "why": "«При условии, что» — *as long as / provided (that) / providing (that) / on condition (that)*.",
      "wrong": [
       {
        "a": [
         "if"
        ],
        "why": "*if* — просто «если». «При условии, что» — *as long as* или *provided*."
       },
       {
        "a": [
         "unless"
        ],
        "why": "*unless* — «если не». «При условии, что» — *as long as* или *provided*."
       },
       {
        "a": [
         "even if"
        ],
        "why": "*even if* — «даже если». «При условии, что» — *as long as* или *provided*."
       }
      ],
      "other": "«При условии, что» — as long as / provided (that)."
     }
    },
    {
     "q": "Put on your coat, ___ you'll catch a cold. (иначе)",
     "answers": [
      "otherwise",
      "or else",
      "or"
     ],
     "why": "«Иначе, а то» — *otherwise* или *or else*.",
     "wrong": [
      {
       "a": [
        "unless"
       ],
       "why": "*unless* — «если не», он вводит условие. «Иначе» — *otherwise* или *or else*."
      },
      {
       "a": [
        "if not"
       ],
       "why": "*if not* после запятой тут не подходит. «Иначе» — *otherwise* или *or else*."
      },
      {
       "a": [
        "else"
       ],
       "why": "Одно *else* так не употребляют. Нужно *otherwise* или *or else*."
      }
     ],
     "other": "«Иначе» — otherwise / or else.",
     "retry": {
      "q": "Drink some water, ___ you'll get a headache. (иначе)",
      "answers": [
       "otherwise",
       "or else",
       "or"
      ],
      "why": "«Иначе, а то» — *otherwise* или *or else*.",
      "wrong": [
       {
        "a": [
         "unless"
        ],
        "why": "*unless* — «если не», он вводит условие. «Иначе» — *otherwise* или *or else*."
       },
       {
        "a": [
         "if not"
        ],
        "why": "*if not* после запятой тут не подходит. «Иначе» — *otherwise* или *or else*."
       },
       {
        "a": [
         "else"
        ],
        "why": "Одно *else* так не употребляют. Нужно *otherwise* или *or else*."
       }
      ],
      "other": "«Иначе» — otherwise / or else."
     }
    },
    {
     "q": "I'll finish this race ___ it takes me all day! (даже если)",
     "answers": [
      "even if"
     ],
     "why": "«Даже если» — *even if*.",
     "wrong": [
      {
       "a": [
        "if"
       ],
       "why": "*if* — просто «если». «Даже если» — *even if*."
      },
      {
       "a": [
        "unless"
       ],
       "why": "*unless* — «если не». «Даже если» — *even if*."
      },
      {
       "a": [
        "even though"
       ],
       "why": "*even though* — «хотя» (о том, что точно есть). Здесь «даже если» — *even if*."
      }
     ],
     "other": "«Даже если» — even if.",
     "retry": {
      "q": "She always eats dessert ___ she isn't hungry. (даже если)",
      "answers": [
       "even if"
      ],
      "why": "«Даже если» — *even if*.",
      "wrong": [
       {
        "a": [
         "if"
        ],
        "why": "*if* — просто «если». «Даже если» — *even if*."
       },
       {
        "a": [
         "unless"
        ],
        "why": "*unless* — «если не». «Даже если» — *even if*."
       },
       {
        "a": [
         "even though"
        ],
        "why": "*even though* — «хотя» (о том, что точно есть). Здесь «даже если» — *even if*."
       }
      ],
      "other": "«Даже если» — even if."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "У врача",
   "hint": "После if: *would / will* — вежливая просьба; *will* — раздражение («упорно делает»); *should* — «если вдруг».",
   "items": [
    {
     "names": [
      "Nurse",
      "Mr Brown"
     ],
     "scene": "Мистер Браун пришёл к врачу. Медсестра его встречает.",
     "lines": [
      {
       "who": 0,
       "t": "Good morning! If you ___ take a seat, the doctor will see you in five minutes.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "Вежливая просьба — *If you would* take a seat… («присаживайтесь, пожалуйста»)."
        },
        {
         "t": "should",
         "why": "*should* после if — «если вдруг». А здесь вежливая просьба: *would*."
        },
        {
         "t": "took",
         "why": "Это не воображаемая ситуация, а вежливая просьба: If you *would* take a seat…"
        }
       ]
      },
      {
       "who": 1,
       "t": "Thank you."
      },
      {
       "who": 0,
       "t": "And if you ___ need anything while you wait, just ask me.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "«*Если вдруг* что-то понадобится» — *should*."
        },
        {
         "t": "would",
         "why": "*would* после if — вежливая просьба. Здесь «если вдруг»: *should*."
        },
        {
         "t": "will",
         "why": "*will* после if — просьба или раздражение. Здесь «если вдруг»: *should*."
        }
       ]
      },
      {
       "who": 1,
       "t": "My son is always coughing, but he never wears a scarf in winter."
      },
      {
       "who": 0,
       "t": "Well, if he ___ go out without a scarf, he'll keep getting colds!",
       "opts": [
        {
         "t": "will",
         "ok": true,
         "why": "Раздражение: он *упорно* так делает — If he *will* go out without a scarf…"
        },
        {
         "t": "should",
         "why": "*should* — «если вдруг». Здесь раздражение из-за привычки: *will*."
        },
        {
         "t": "would",
         "why": "*would* — вежливая просьба. Здесь раздражение: *will*."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's exactly what I tell him!"
      }
     ],
     "why": "*If you would…* — вежливая просьба; *If he will…* — раздражение; *If you should…* — «если вдруг».",
     "retry": {
      "names": [
       "Receptionist",
       "Mrs Green"
      ],
      "scene": "Миссис Грин привела дочь к стоматологу. Их встречает администратор.",
      "lines": [
       {
        "who": 0,
        "t": "Hello! If you ___ fill in this form, the dentist will call you in a minute.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "Вежливая просьба — *If you would* fill in this form… («заполните, пожалуйста»)."
         },
         {
          "t": "should",
          "why": "*should* после if — «если вдруг». А здесь вежливая просьба: *would*."
         },
         {
          "t": "filled",
          "why": "Это не воображаемая ситуация, а вежливая просьба: If you *would* fill in…"
         }
        ]
       },
       {
        "who": 1,
        "t": "Of course."
       },
       {
        "who": 0,
        "t": "And if your daughter ___ feel any pain after the treatment, phone us.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "«*Если вдруг* заболит» — *should*."
         },
         {
          "t": "would",
          "why": "*would* после if — вежливая просьба. Здесь «если вдруг»: *should*."
         },
         {
          "t": "will",
          "why": "*will* после if — просьба или раздражение. Здесь «если вдруг»: *should*."
         }
        ]
       },
       {
        "who": 1,
        "t": "She has toothache again. She eats sweets all day!"
       },
       {
        "who": 0,
        "t": "Well, if she ___ eat so many sweets, she'll keep having toothache.",
        "opts": [
         {
          "t": "will",
          "ok": true,
          "why": "Раздражение: она *упорно* ест сладкое — If she *will* eat so many sweets…"
         },
         {
          "t": "should",
          "why": "*should* — «если вдруг». Здесь раздражение из-за привычки: *will*."
         },
         {
          "t": "would",
          "why": "*would* — вежливая просьба. Здесь раздражение: *will*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I know, I know!"
       }
      ],
      "why": "*If you would…* — вежливая просьба; *If she will…* — раздражение; *If you should…* — «если вдруг»."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Что значит связка?",
   "hint": "*as long as, provided, providing, on condition that* — «только при условии». *even if* — «даже если». *otherwise, or else* — «иначе».",
   "items": [
    {
     "cols": [
      "Только при условии, что…",
      "Даже если…",
      "Иначе, а то…"
     ],
     "cards": [
      {
       "t": "You can go to the concert as long as you take your phone.",
       "c": 0,
       "why": "*as long as* — «при условии, что»."
      },
      {
       "t": "Provided that it's sunny, we'll have lunch in the garden.",
       "c": 0,
       "why": "*provided that* — «при условии, что»."
      },
      {
       "t": "I'll eat this soup even if it's cold.",
       "c": 1,
       "why": "*even if* — «даже если»: съем в любом случае."
      },
      {
       "t": "Even if you run, you won't catch the bus.",
       "c": 1,
       "why": "*even if* — «даже если»: не успеешь в любом случае."
      },
      {
       "t": "Hurry up, otherwise we'll be late.",
       "c": 2,
       "why": "*otherwise* — «иначе»."
      },
      {
       "t": "Do your homework, or else there's no TV tonight.",
       "c": 2,
       "why": "*or else* — «а то, иначе»."
      }
     ],
     "why": "«Только при условии» — as long as, provided (that), providing, on condition (that). «Даже если» — even if. «Иначе» — otherwise, or else.",
     "retry": {
      "cols": [
       "Только при условии, что…",
       "Даже если…",
       "Иначе, а то…"
      ],
      "cards": [
       {
        "t": "You can use my laptop on condition that you're careful with it.",
        "c": 0,
        "why": "*on condition that* — «при условии, что»."
       },
       {
        "t": "Providing you train hard, you'll get into the team.",
        "c": 0,
        "why": "*providing* — «при условии, что»."
       },
       {
        "t": "Even if he says sorry, I won't forgive him.",
        "c": 1,
        "why": "*even if* — «даже если»: не прощу в любом случае."
       },
       {
        "t": "I'll go swimming even if the water is cold.",
        "c": 1,
        "why": "*even if* — «даже если»: пойду в любом случае."
       },
       {
        "t": "Put on sun cream, otherwise you'll get sunburnt.",
        "c": 2,
        "why": "*otherwise* — «иначе»."
       },
       {
        "t": "Leave now, or else you'll miss the train.",
        "c": 2,
        "why": "*or else* — «а то, иначе»."
       }
      ],
      "why": "«Только при условии» — as long as, provided (that), providing, on condition (that). «Даже если» — even if. «Иначе» — otherwise, or else."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "После связок условия о будущем — Present Simple, не will. Одно слово лишнее.",
   "items": [
    {
     "ru": "Можешь пойти на вечеринку при условии, что вернёшься к десяти.",
     "words": [
      "you",
      "can",
      "go",
      "to",
      "the",
      "party",
      "as",
      "long",
      "as",
      "you're",
      "back",
      "by",
      "ten"
     ],
     "answer": "You can go to the party as long as you're back by ten.",
     "why": "*as long as* — «при условии, что»; после него о будущем — Present Simple: *you're back*.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "После *as long as* о будущем — Present Simple: you're back. will не нужен."
     },
     "alt": [
      "As long as you're back by ten, you can go to the party."
     ],
     "other": "Начни с You can go to the party, потом: as long as you're back by ten.",
     "retry": {
      "ru": "Можешь взять мой телефон при условии, что вернёшь его завтра.",
      "words": [
       "you",
       "can",
       "borrow",
       "my",
       "phone",
       "provided",
       "you",
       "give",
       "it",
       "back",
       "tomorrow"
      ],
      "answer": "You can borrow my phone provided you give it back tomorrow.",
      "why": "*provided* — «при условии, что»; после него о будущем — Present Simple: *you give*.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "После *provided* о будущем — Present Simple: you give. will не нужен."
      },
      "alt": [
       "Provided you give it back tomorrow, you can borrow my phone."
      ],
      "other": "Начни с You can borrow my phone, потом: provided you give it back tomorrow."
     }
    },
    {
     "ru": "А что, если завтра пойдёт дождь?",
     "words": [
      "what",
      "if",
      "it",
      "rains",
      "tomorrow"
     ],
     "answer": "What if it rains tomorrow?",
     "why": "*What if* — «а что, если…?»; о будущем — Present Simple: *it rains*.",
     "extra": [
      "will"
     ],
     "extraWhy": {
      "will": "После *what if* о будущем — Present Simple: it rains. will не нужен."
     },
     "other": "What if + it rains tomorrow?",
     "retry": {
      "ru": "А что, если мы опоздаем на поезд?",
      "words": [
       "what",
       "if",
       "we",
       "miss",
       "the",
       "train"
      ],
      "answer": "What if we miss the train?",
      "why": "*What if* — «а что, если…?»; о будущем — Present Simple: *we miss*.",
      "extra": [
       "will"
      ],
      "extraWhy": {
       "will": "После *what if* о будущем — Present Simple: we miss. will не нужен."
      },
      "other": "What if + we miss the train?"
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи иначе",
   "hint": "*If it hadn't been for* + сущ. = *But for* + сущ. *If you don't…* = совет + *otherwise / or else*. Сокращения тоже засчитаем.",
   "items": [
    {
     "src": "If it hadn't been for your help, I would have failed the exam.",
     "task": "Начни так: But for …",
     "answers": [
      "But for your help, I would have failed the exam.",
      "But for your help, I'd have failed the exam."
     ],
     "why": "*If it hadn't been for* your help = *But for* your help. Вторая часть не меняется.",
     "wrong": [
      {
       "a": [
        "But for you helped me, I would have failed the exam.",
        "But for you helped me, I'd have failed the exam.",
        "But for you help, I would have failed the exam.",
        "But for you help, I'd have failed the exam."
       ],
       "why": "После *but for* — существительное, а не целое предложение: But for *your help*…"
      },
      {
       "a": [
        "But for your help, I will fail the exam.",
        "But for your help, I'll fail the exam.",
        "But for your help, I would fail the exam.",
        "But for your help, I'd fail the exam."
       ],
       "why": "Вторая часть не меняется — это о прошлом: I *would have failed* the exam."
      }
     ],
     "other": "But for your help, + вторая часть без изменений.",
     "retry": {
      "src": "If it hadn't been for the rain, we would have won the match.",
      "task": "Начни так: But for …",
      "answers": [
       "But for the rain, we would have won the match.",
       "But for the rain, we'd have won the match."
      ],
      "why": "*If it hadn't been for* the rain = *But for* the rain. Вторая часть не меняется.",
      "wrong": [
       {
        "a": [
         "But for it rained, we would have won the match.",
         "But for it rained, we'd have won the match.",
         "But for it was raining, we would have won the match.",
         "But for it was raining, we'd have won the match."
        ],
        "why": "После *but for* — существительное, а не целое предложение: But for *the rain*…"
       },
       {
        "a": [
         "But for the rain, we will win the match.",
         "But for the rain, we'll win the match.",
         "But for the rain, we would win the match.",
         "But for the rain, we'd win the match."
        ],
        "why": "Вторая часть не меняется — это о прошлом: we *would have won* the match."
       }
      ],
      "other": "But for the rain, + вторая часть без изменений."
     }
    },
    {
     "src": "If you don't wear sun cream, you'll get sunburnt.",
     "task": "Начни так: Wear sun cream, …",
     "answers": [
      "Wear sun cream, otherwise you'll get sunburnt.",
      "Wear sun cream, otherwise you will get sunburnt.",
      "Wear sun cream, or else you'll get sunburnt.",
      "Wear sun cream, or else you will get sunburnt.",
      "Wear sun cream, or you'll get sunburnt.",
      "Wear sun cream, or you will get sunburnt."
     ],
     "why": "Совет + *otherwise / or else* («иначе») + то, что будет: Wear sun cream, *otherwise* you'll get sunburnt.",
     "wrong": [
      {
       "a": [
        "Wear sun cream, otherwise you won't get sunburnt.",
        "Wear sun cream, otherwise you will not get sunburnt.",
        "Wear sun cream, otherwise you'll not get sunburnt.",
        "Wear sun cream, or else you won't get sunburnt.",
        "Wear sun cream, or else you will not get sunburnt.",
        "Wear sun cream, or else you'll not get sunburnt."
       ],
       "why": "Смысл перевернулся. *otherwise* = «иначе» (если не наденешь) → you'*ll* get sunburnt."
      },
      {
       "a": [
        "Wear sun cream, unless you'll get sunburnt.",
        "Wear sun cream, unless you will get sunburnt.",
        "Wear sun cream, if not you'll get sunburnt.",
        "Wear sun cream, if not you will get sunburnt."
       ],
       "why": "Здесь нужно «иначе» — *otherwise* или *or else*."
      }
     ],
     "other": "Wear sun cream, otherwise (or else) you'll get sunburnt.",
     "retry": {
      "src": "If we don't leave now, we'll miss the bus.",
      "task": "Начни так: Let's leave now, …",
      "answers": [
       "Let's leave now, otherwise we'll miss the bus.",
       "Let's leave now, otherwise we will miss the bus.",
       "Let's leave now, or else we'll miss the bus.",
       "Let's leave now, or else we will miss the bus.",
       "Let's leave now, or we'll miss the bus.",
       "Let's leave now, or we will miss the bus."
      ],
      "why": "Предложение + *otherwise / or else* («иначе») + то, что будет: Let's leave now, *otherwise* we'll miss the bus.",
      "wrong": [
       {
        "a": [
         "Let's leave now, otherwise we won't miss the bus.",
         "Let's leave now, otherwise we will not miss the bus.",
         "Let's leave now, otherwise we'll not miss the bus.",
         "Let's leave now, or else we won't miss the bus.",
         "Let's leave now, or else we will not miss the bus.",
         "Let's leave now, or else we'll not miss the bus."
        ],
        "why": "Смысл перевернулся. *otherwise* = «иначе» (если не выйдем) → we'*ll* miss the bus."
       },
       {
        "a": [
         "Let's leave now, unless we'll miss the bus.",
         "Let's leave now, unless we will miss the bus.",
         "Let's leave now, if not we'll miss the bus.",
         "Let's leave now, if not we will miss the bus."
        ],
        "why": "Здесь нужно «иначе» — *otherwise* или *or else*."
       }
      ],
      "other": "Let's leave now, otherwise (or else) we'll miss the bus."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли понят смысл?",
   "hint": "Вспомни, что значит каждая связка: unless — «если не», provided / as long as — «при условии», even if — «даже если», otherwise — «иначе», but for — «если бы не», supposing — «предположим».",
   "items": [
    {
     "q": "Слева — английское предложение, справа — как его поняли. Верно ли поняли?",
     "rows": [
      {
       "s": "*I'll come provided I finish my homework.* = Я приду, только если доделаю уроки.",
       "ok": true,
       "why": "*provided* — «при условии, что». Понято верно.",
       "brief": "provided — «при условии»."
      },
      {
       "s": "*Even if it rains, we'll play.* = Если пойдёт дождь, игры не будет.",
       "ok": false,
       "why": "*even if* — «даже если»: играем *в любом случае*, и в дождь тоже.",
       "brief": "even if — играем в любом случае."
      },
      {
       "s": "*Hurry up, or else you'll be late.* = Поторопись, а то опоздаешь.",
       "ok": true,
       "why": "*or else* — «а то, иначе». Понято верно.",
       "brief": "or else — «а то»."
      },
      {
       "s": "*But for the doctor, he would have died.* = Благодаря врачу он выжил.",
       "ok": true,
       "why": "*but for* — «если бы не»: если бы не врач, он бы умер. Значит, врач его спас.",
       "brief": "but for — «если бы не»."
      },
      {
       "s": "*Unless you train, you won't win.* = Если будешь тренироваться, не выиграешь.",
       "ok": false,
       "why": "*unless* — «если не»: если *не* будешь тренироваться, не выиграешь.",
       "brief": "unless — «если не»."
      },
      {
       "s": "*If you should see Tom, say hello.* = Если вдруг увидишь Тома, передай привет.",
       "ok": true,
       "why": "*should* после if — «если вдруг». Понято верно.",
       "brief": "should — «если вдруг»."
      }
     ],
     "why": "unless — «если не»; provided / as long as — «при условии, что»; even if — «даже если»; otherwise / or else — «иначе»; but for — «если бы не»; should после if — «если вдруг».",
     "retry": {
      "q": "Слева — английское предложение, справа — как его поняли. Верно ли поняли?",
      "rows": [
       {
        "s": "*You can stay as long as you're quiet.* = Можешь остаться, только если будешь вести себя тихо.",
        "ok": true,
        "why": "*as long as* — «при условии, что». Понято верно.",
        "brief": "as long as — «при условии»."
       },
       {
        "s": "*Even if I'm tired, I'll go jogging.* = Если устану, на пробежку не пойду.",
        "ok": false,
        "why": "*even if* — «даже если»: пойду на пробежку *в любом случае*.",
        "brief": "even if — пойду в любом случае."
       },
       {
        "s": "*Take a coat, otherwise you'll get cold.* = Возьми пальто, иначе замёрзнешь.",
        "ok": true,
        "why": "*otherwise* — «иначе». Понято верно.",
        "brief": "otherwise — «иначе»."
       },
       {
        "s": "*But for the rain, we would have won.* = Мы проиграли из-за дождя.",
        "ok": true,
        "why": "*but for* — «если бы не»: если бы не дождь, мы бы выиграли. Значит, из-за дождя проиграли.",
        "brief": "but for — «если бы не»."
       },
       {
        "s": "*Supposing you won a million, what would you do?* = Ты выиграл миллион. Что будешь делать?",
        "ok": false,
        "why": "*supposing* — «предположим»: мы только *воображаем* выигрыш, его не было.",
        "brief": "supposing — только воображаем."
       },
       {
        "s": "*If you will leave your bag on the floor, people will trip over it!* = Раз уж ты упорно бросаешь сумку на пол, о неё будут спотыкаться!",
        "ok": true,
        "why": "*will* после if — раздражение из-за привычки. Понято верно.",
        "brief": "will после if — раздражение."
       }
      ],
      "why": "unless — «если не»; provided / as long as — «при условии, что»; even if — «даже если»; otherwise / or else — «иначе»; but for — «если бы не»; supposing — «предположим»; will после if — раздражение."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Четыре связки значат «при условии, что». Какая — нет?",
   "items": [
    {
     "q": "Четыре связки значат «при условии, что». Одна — нет. Найди её.",
     "cards": [
      {
       "t": "provided",
       "why": "Подходит: *provided* — «при условии, что»."
      },
      {
       "t": "as long as",
       "why": "Подходит: *as long as* — «при условии, что»."
      },
      {
       "t": "on condition that",
       "why": "Подходит: *on condition that* — «при условии, что»."
      },
      {
       "t": "providing",
       "why": "Подходит: *providing* — «при условии, что»."
      },
      {
       "t": "even if",
       "ok": true,
       "why": "*even if* — «даже если»: результат будет в любом случае. Это не условие «только если»."
      }
     ],
     "why": "«При условии, что» — provided (that), providing (that), as long as, on condition (that). *even if* — «даже если», *what if* — «а что, если…?».",
     "retry": {
      "q": "Четыре связки значат «при условии, что». Одна — нет. Найди её.",
      "cards": [
       {
        "t": "as long as",
        "why": "Подходит: *as long as* — «при условии, что»."
       },
       {
        "t": "provided that",
        "why": "Подходит: *provided that* — «при условии, что»."
       },
       {
        "t": "what if",
        "ok": true,
        "why": "*what if* — «а что, если…?» — это вопрос, а не условие «только если»."
       },
       {
        "t": "on condition that",
        "why": "Подходит: *on condition that* — «при условии, что»."
       },
       {
        "t": "providing",
        "why": "Подходит: *providing* — «при условии, что»."
       }
      ],
      "why": "«При условии, что» — provided (that), providing (that), as long as, on condition (that). *even if* — «даже если», *what if* — «а что, если…?»."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После связок условия о будущем — Present Simple. «Иначе» — otherwise / or else. «Даже если» — even if.",
   "items": [
    {
     "s": "Provided you finished your vegetables, you can have dessert.",
     "bad": 2,
     "fix": [
      "finish"
     ],
     "why": "После *provided* о будущем — Present Simple: *finish*.",
     "wrong": [
      {
       "a": [
        "will finish",
        "finishing"
       ],
       "why": "После *provided* о будущем — Present Simple, без will: *finish*."
      }
     ],
     "pick": {
      "0": "*Provided* — «при условии, что», по смыслу подходит.",
      "6": "*can have* — «можешь взять», верно."
     },
     "retry": {
      "s": "As long as you wore a helmet, you can ride my bike.",
      "bad": 4,
      "fix": [
       "wear"
      ],
      "why": "После *as long as* о будущем — Present Simple: *wear*.",
      "wrong": [
       {
        "a": [
         "will wear",
         "wearing",
         "worn"
        ],
        "why": "После *as long as* о будущем — Present Simple, без will: *wear*."
       }
      ],
      "pick": {
       "1": "*as long as* — «при условии, что», по смыслу подходит.",
       "8": "*can ride* — «можешь кататься», верно."
      }
     }
    },
    {
     "s": "Eat your breakfast, unless you'll be hungry later.",
     "bad": 3,
     "fix": [
      "otherwise"
     ],
     "opts": [
      "otherwise",
      "provided",
      "even if"
     ],
     "why": "«Поешь, *иначе* проголодаешься» — *otherwise*.",
     "wrong": [
      {
       "a": [
        "provided"
       ],
       "why": "*provided* — «при условии, что». Нужно «иначе»: *otherwise*."
      },
      {
       "a": [
        "even if"
       ],
       "why": "*even if* — «даже если». Нужно «иначе»: *otherwise*."
      }
     ],
     "pick": {
      "0": "*Eat* — совет, верно.",
      "4": "*you'll be hungry* — то, что будет, верно."
     },
     "retry": {
      "s": "Take your medicine, unless you won't get better.",
      "bad": 3,
      "fix": [
       "otherwise"
      ],
      "opts": [
       "otherwise",
       "provided",
       "even if"
      ],
      "why": "«Прими лекарство, *иначе* не поправишься» — *otherwise*.",
      "wrong": [
       {
        "a": [
         "provided"
        ],
        "why": "*provided* — «при условии, что». Нужно «иначе»: *otherwise*."
       },
       {
        "a": [
         "even if"
        ],
        "why": "*even if* — «даже если». Нужно «иначе»: *otherwise*."
       }
      ],
      "pick": {
       "0": "*Take* — совет, верно.",
       "5": "*won't get better* — то, что будет, верно."
      }
     }
    },
    {
     "s": "I'm going to the beach even unless it rains.",
     "bad": 6,
     "fix": [
      "if"
     ],
     "why": "«Даже если» — *even if*.",
     "wrong": [
      {
       "a": [
        "though"
       ],
       "why": "*even though* — «хотя», о том, что точно есть. А дождь только может пойти — «даже если»: *even if*."
      }
     ],
     "pick": {
      "5": "*even* — верно, ошибка в слове после него.",
      "8": "*it rains* — о будущем после even if — Present Simple, верно."
     },
     "retry": {
      "s": "We'll have the barbecue even unless it rains tomorrow.",
      "bad": 5,
      "fix": [
       "if"
      ],
      "why": "«Даже если» — *even if*.",
      "wrong": [
       {
        "a": [
         "though"
        ],
        "why": "*even though* — «хотя», о том, что точно есть. А дождь только может пойти — «даже если»: *even if*."
       }
      ],
      "pick": {
       "4": "*even* — верно, ошибка в слове после него.",
       "7": "*it rains tomorrow* — о будущем после even if — Present Simple, верно."
      }
     }
    }
   ]
  }
 ]
};
