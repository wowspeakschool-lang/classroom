/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-present-simple",
 "grade": 4,
 "group": "7-9",
 "module": "Module 2 · A working day",
 "topic": "Present Simple",
 "title": "Every day: I work, he works",
 "memo": {
  "rule": "Так говорим о том, что бывает *всегда, обычно, каждый день*. Про одного — он, она, оно ({b:he, she, it}) — к слову-действию добавляем {o:-s}.",
  "table": {
   "head": [
    "",
    "*I, you,*\n*we, they*",
    "{b:he, she, it}\n{b:Mum, Larry}"
   ],
   "rows": [
    [
     "*work*\nработать",
     "I work at a hospital.\nЯ работаю в больнице.",
     "Mum work{o:s} at a hospital.\nМама работает в больнице."
    ],
    [
     "*help*\nпомогать",
     "We help the vet.\nМы помогаем ветеринару.",
     "Larry help{o:s} the vet.\nЛарри помогает ветеринару."
    ],
    [
     "*get up*\nвставать",
     "They get up at seven.\nОни встают в семь.",
     "She get{o:s} up at seven.\nОна встаёт в семь."
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки: так бывает *регулярно*",
    "head": [
     "По-английски",
     "По-русски"
    ],
    "rows": [
     [
      "{p:every} day\n{p:every} morning",
      "каждый день\nкаждое утро"
     ],
     [
      "{p:in} the morning\n{p:in} the evening",
      "утром\nвечером"
     ],
     [
      "{p:on} Monday\n{p:on} Sunday",
      "в понедельник\nв воскресенье"
     ],
     [
      "{p:once} a week\n{p:twice} a week",
      "раз в неделю\nдва раза в неделю"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Dad work at a café.",
    "good": "Dad works at a café.",
    "why": "Папа — он (*he*), нужно *-s*."
   },
   {
    "bad": "I works every day.",
    "good": "I work every day.",
    "why": "С *I* буква -s не нужна."
   },
   {
    "bad": "Larry and Lulu plays tennis.",
    "good": "Larry and Lulu play tennis.",
    "why": "Их двое (*they*) — без -s."
   }
  ],
  "remember": "Про одного — {b:he, she, it}, Mum, Larry — слово-действие с {o:-s}: work{o:s}, help{o:s}. С I, you, we, they — без -s.",
  "examples": [
   {
    "en": "Mum works at a hospital.",
    "ru": "Мама работает в больнице."
   },
   {
    "en": "Dad makes bread every morning.",
    "ru": "Папа печёт хлеб каждое утро."
   },
   {
    "en": "I get up at seven o'clock every day.",
    "ru": "Я встаю в семь часов каждый день."
   },
   {
    "en": "We visit Grandma twice a week.",
    "ru": "Мы навещаем бабушку два раза в неделю."
   },
   {
    "en": "Larry and Lulu play tennis on Sunday.",
    "ru": "Ларри и Лулу играют в теннис в воскресенье."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "work или works?",
   "say": "Какое слово встанет вместо точек? Разложи карточки.",
   "hint": "Про одного (he, she, it, Mum, Dad) — с *-s*. С I, you, we, they и про двоих — без -s.",
   "items": [
    {
     "cols": [
      "*work*",
      "*works*"
     ],
     "why": "*works* — про одного: he, she, Mum, the doctor. *work* — с I, you, we, they и когда их двое или больше.",
     "cards": [
      {
       "t": "I … at a café.",
       "c": 0,
       "why": "С *I* — без -s: I work at a café."
      },
      {
       "t": "We … every day.",
       "c": 0,
       "why": "*We* — мы, без -s: We work every day."
      },
      {
       "t": "My parents … at a hospital.",
       "c": 0,
       "why": "Родители — их двое (*they*), без -s: My parents work at a hospital."
      },
      {
       "t": "Larry and Lulu … on the farm.",
       "c": 0,
       "why": "Ларри и Лулу — их двое (*they*), без -s: Larry and Lulu work on the farm."
      },
      {
       "t": "Mum … at a hospital.",
       "c": 1,
       "why": "Мама — она (*she*), нужно *works*: Mum works at a hospital."
      },
      {
       "t": "He … on Saturday.",
       "c": 1,
       "why": "*He* — он, нужно *works*: He works on Saturday."
      },
      {
       "t": "The doctor … every day.",
       "c": 1,
       "why": "Доктор один (*he* или *she*), нужно *works*: The doctor works every day."
      },
      {
       "t": "She … at a café.",
       "c": 1,
       "why": "*She* — она, нужно *works*: She works at a café."
      }
     ],
     "retry": {
      "cols": [
       "*help*",
       "*helps*"
      ],
      "why": "*helps* — про одного: he, she, Lulu, the nurse. *help* — с I, you, we, they и когда их двое или больше.",
      "cards": [
       {
        "t": "You … Mum.",
        "c": 0,
        "why": "С *you* — без -s: You help Mum."
       },
       {
        "t": "They … the vet.",
        "c": 0,
        "why": "*They* — они, без -s: They help the vet."
       },
       {
        "t": "My friends … Grandma.",
        "c": 0,
        "why": "Друзья — их несколько (*they*), без -s: My friends help Grandma."
       },
       {
        "t": "I … Dad in the morning.",
        "c": 0,
        "why": "С *I* — без -s: I help Dad in the morning."
       },
       {
        "t": "Lulu … Grandma.",
        "c": 1,
        "why": "Лулу — она (*she*), нужно *helps*: Lulu helps Grandma."
       },
       {
        "t": "The nurse … the doctor.",
        "c": 1,
        "why": "Медсестра одна (*she*), нужно *helps*: The nurse helps the doctor."
       },
       {
        "t": "He … Mum every day.",
        "c": 1,
        "why": "*He* — он, нужно *helps*: He helps Mum every day."
       },
       {
        "t": "My brother … Dad.",
        "c": 1,
        "why": "Брат один (*he*), нужно *helps*: My brother helps Dad."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Кто где работает?",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про одного (he, she) — слово с *-s*. С I, we, they — без -s.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "В школе задали рассказать о профессиях в семье. Ларри и Лулу готовятся.",
     "lines": [
      {
       "who": 0,
       "t": "Our mum is a doctor. She ___ at a hospital.",
       "opts": [
        {
         "t": "works",
         "ok": true,
         "why": "Мама — она (*she*), поэтому *works*, с -s."
        },
        {
         "t": "work",
         "why": "Про неё (she) говорим с -s: She works at a hospital."
        }
       ]
      },
      {
       "who": 1,
       "t": "And our dad is a baker. He ___ bread every morning.",
       "opts": [
        {
         "t": "makes",
         "ok": true,
         "why": "Папа — он (*he*), поэтому *makes*, с -s."
        },
        {
         "t": "make",
         "why": "Про него (he) говорим с -s: He makes bread every morning."
        }
       ]
      },
      {
       "who": 0,
       "t": "Our uncle and aunt are vets. They ___ sick animals.",
       "opts": [
        {
         "t": "help",
         "ok": true,
         "why": "Дядя и тётя — их двое (*they*), поэтому *help*, без -s."
        },
        {
         "t": "helps",
         "why": "Их двое (*they*) — -s не нужна: They help sick animals."
        }
       ]
      },
      {
       "who": 1,
       "t": "And we ___ Dad on Saturday!",
       "opts": [
        {
         "t": "help",
         "ok": true,
         "why": "*We* — мы, поэтому *help*, без -s."
        },
        {
         "t": "helps",
         "why": "С *we* буква -s не нужна: We help Dad on Saturday."
        }
       ]
      }
     ],
     "why": "Про одного (he, she) — *works, makes*. С we, they и про двоих — *help*, без -s.",
     "retry": {
      "names": [
       "Lulu",
       "Larry"
      ],
      "scene": "Лулу и Ларри рассказывают друг другу, кем работают их родственники.",
      "lines": [
       {
        "who": 0,
        "t": "Our grandpa is a farmer. He ___ up at five o'clock!",
        "opts": [
         {
          "t": "gets",
          "ok": true,
          "why": "Дедушка — он (*he*), поэтому *gets*, с -s."
         },
         {
          "t": "get",
          "why": "Про него (he) говорим с -s: He gets up at five o'clock."
         }
        ]
       },
       {
        "who": 1,
        "t": "Our cousins are waiters. They ___ at a café.",
        "opts": [
         {
          "t": "work",
          "ok": true,
          "why": "Двоюродных братьев и сестёр несколько (*they*), поэтому *work*, без -s."
         },
         {
          "t": "works",
          "why": "Их несколько (*they*) — -s не нужна: They work at a café."
         }
        ]
       },
       {
        "who": 0,
        "t": "Our aunt is a nurse. She ___ sick people.",
        "opts": [
         {
          "t": "helps",
          "ok": true,
          "why": "Тётя — она (*she*), поэтому *helps*, с -s."
         },
         {
          "t": "help",
          "why": "Про неё (she) говорим с -s: She helps sick people."
         }
        ]
       },
       {
        "who": 1,
        "t": "And we ___ Grandpa on the farm every summer!",
        "opts": [
         {
          "t": "help",
          "ok": true,
          "why": "*We* — мы, поэтому *help*, без -s."
         },
         {
          "t": "helps",
          "why": "С *we* буква -s не нужна: We help Grandpa on the farm."
         }
        ]
       }
      ],
      "why": "Про одного (he, she) — *gets, helps*. С we, they и про двоих — *work, help*, без -s."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Слова-подсказки",
   "say": "Эти слова говорят, *как часто* что-то бывает. Правильно ли их перевели?",
   "hint": "*every* — каждый, *once* — один раз, *twice* — два раза. *morning* — утро, *evening* — вечер.",
   "items": [
    {
     "q": "Правильный ли перевод?",
     "rows": [
      {
       "s": "every day — каждый день",
       "ok": true,
       "why": "*every* — «каждый», *day* — «день». Всё верно.",
       "brief": "*every day* — каждый день."
      },
      {
       "s": "in the evening — утром",
       "ok": false,
       "why": "*evening* — вечер: *in the evening* — вечером. Утром — *in the morning*.",
       "brief": "*in the evening* — вечером."
      },
      {
       "s": "on Monday — в понедельник",
       "ok": true,
       "why": "*Monday* — понедельник. Всё верно.",
       "brief": "*on Monday* — в понедельник."
      },
      {
       "s": "twice a week — раз в неделю",
       "ok": false,
       "why": "*twice* — два раза: *twice a week* — два раза в неделю. Раз в неделю — *once a week*.",
       "brief": "*twice* — два раза."
      },
      {
       "s": "once a week — раз в неделю",
       "ok": true,
       "why": "*once* — один раз. Всё верно.",
       "brief": "*once* — один раз."
      },
      {
       "s": "every morning — каждый вечер",
       "ok": false,
       "why": "*morning* — утро: *every morning* — каждое утро. Каждый вечер — *every evening*.",
       "brief": "*morning* — утро."
      }
     ],
     "why": "every — каждый, once — один раз, twice — два раза; morning — утро, evening — вечер. Такие слова подсказывают: это бывает регулярно.",
     "retry": {
      "q": "Правильный ли перевод?",
      "rows": [
       {
        "s": "every evening — каждый вечер",
        "ok": true,
        "why": "*every* — «каждый», *evening* — «вечер». Всё верно.",
        "brief": "*every evening* — каждый вечер."
       },
       {
        "s": "in the morning — днём",
        "ok": false,
        "why": "*morning* — утро: *in the morning* — утром. Днём — *in the afternoon*.",
        "brief": "*in the morning* — утром."
       },
       {
        "s": "on Sunday — в воскресенье",
        "ok": true,
        "why": "*Sunday* — воскресенье. Всё верно.",
        "brief": "*on Sunday* — в воскресенье."
       },
       {
        "s": "once a day — два раза в день",
        "ok": false,
        "why": "*once* — один раз: *once a day* — раз в день. Два раза — *twice*.",
        "brief": "*once* — один раз."
       },
       {
        "s": "twice a day — два раза в день",
        "ok": true,
        "why": "*twice* — два раза. Всё верно.",
        "brief": "*twice* — два раза."
       },
       {
        "s": "every week — каждый месяц",
        "ok": false,
        "why": "*week* — неделя: *every week* — каждую неделю.",
        "brief": "*week* — неделя."
       }
      ],
      "why": "every — каждый, once — один раз, twice — два раза; morning — утро, afternoon — день, evening — вечер, week — неделя."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Где потерялась -s?",
   "hint": "Проверь каждое слово-действие: про кого оно? Про одного (he, she) — с *-s*, про двоих — без -s.",
   "items": [
    {
     "task": "Нажми на все слова-действия, которым не хватает *-s*.",
     "text": "My uncle is a vet. He help sick animals every day. My aunt is a nurse. She work at a hospital. They like animals.",
     "ok": [
      6,
      17
     ],
     "notes": {
      "6": "Дядя — он (*he*), нужно *helps*: He helps sick animals.",
      "17": "Тётя — она (*she*), нужно *works*: She works at a hospital.",
      "22": "Их двое (*they*) — *like* без -s. Здесь всё верно."
     },
     "why": "He, she — с *-s*: helps, works. They — без -s: like.",
     "retry": {
      "task": "Нажми на все слова-действия, которым не хватает *-s*.",
      "text": "Lulu is a good girl. She get up at seven every day. Larry and Lulu walk to school. Lulu help Mum in the evening.",
      "ok": [
       6,
       19
      ],
      "notes": {
       "6": "Лулу — она (*she*), нужно *gets*: She gets up at seven.",
       "15": "Ларри и Лулу — их двое (*they*), *walk* без -s. Здесь всё верно.",
       "19": "Лулу — она (*she*), нужно *helps*: Lulu helps Mum."
      },
      "why": "She, Lulu — с *-s*: gets, helps. Ларри и Лулу (they) — без -s: walk."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее!",
   "hint": "Про одного (he, she) — слово-действие с *-s*. Слова «когда» (every morning, twice a week) ставим в конец.",
   "items": [
    {
     "ru": "Папа печёт хлеб каждое утро.",
     "words": [
      "Dad",
      "makes",
      "bread",
      "every",
      "morning"
     ],
     "extra": [
      "make"
     ],
     "answer": "Dad makes bread every morning.",
     "alt": [
      "Every morning Dad makes bread."
     ],
     "why": "Папа — он (*he*), поэтому *makes*. *every morning* — в конце.",
     "wrong": [
      {
       "a": "Dad makes every morning bread",
       "why": "*every morning* не ставим между makes и bread: Dad makes bread every morning."
      }
     ],
     "extraWhy": {
      "make": "Папа — он (*he*), нужно с -s: *makes*."
     },
     "retry": {
      "ru": "Мама работает в больнице каждый день.",
      "words": [
       "Mum",
       "works",
       "at",
       "a",
       "hospital",
       "every",
       "day"
      ],
      "extra": [
       "work"
      ],
      "answer": "Mum works at a hospital every day.",
      "alt": [
       "Every day Mum works at a hospital."
      ],
      "why": "Мама — она (*she*), поэтому *works*. *every day* — в конце.",
      "wrong": [
       {
        "a": "Mum works every day at a hospital",
        "why": "Сначала где (*at a hospital*), потом когда (*every day*): Mum works at a hospital every day."
       }
      ],
      "extraWhy": {
       "work": "Мама — она (*she*), нужно с -s: *works*."
      }
     }
    },
    {
     "ru": "Мы навещаем бабушку два раза в неделю.",
     "words": [
      "We",
      "visit",
      "Grandma",
      "twice",
      "a",
      "week"
     ],
     "extra": [
      "visits"
     ],
     "answer": "We visit Grandma twice a week.",
     "alt": [
      "Twice a week we visit Grandma."
     ],
     "why": "*We* — мы, поэтому *visit*, без -s. *twice a week* — в конце.",
     "wrong": [
      {
       "a": "We visit twice a week Grandma",
       "why": "*twice a week* не ставим между visit и Grandma: We visit Grandma twice a week."
      }
     ],
     "extraWhy": {
      "visits": "С *we* буква -s не нужна: We visit Grandma."
     },
     "retry": {
      "ru": "Они играют в теннис в воскресенье.",
      "words": [
       "They",
       "play",
       "tennis",
       "on",
       "Sunday"
      ],
      "extra": [
       "plays"
      ],
      "answer": "They play tennis on Sunday.",
      "alt": [
       "On Sunday they play tennis."
      ],
      "why": "*They* — они, поэтому *play*, без -s. *on Sunday* — в конце.",
      "wrong": [
       {
        "a": "They play on Sunday tennis",
        "why": "*on Sunday* не ставим между play и tennis: They play tennis on Sunday."
       }
      ],
      "extraWhy": {
       "plays": "С *they* буква -s не нужна: They play tennis."
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "Три предложения правильные, а в одном ошибка. Найди его!",
   "hint": "Про одного (he, she, Larry, Mum) — с *-s*. С I, we, they и про двоих — без -s.",
   "items": [
    {
     "q": "Какое предложение с ошибкой?",
     "cards": [
      {
       "t": "Mum works at a hospital.",
       "why": "Правильно: мама — она, поэтому *works*."
      },
      {
       "t": "We visit Grandma every Sunday.",
       "why": "Правильно: с *we* — без -s."
      },
      {
       "t": "Larry get up at seven.",
       "ok": true,
       "why": "Ларри — он (*he*), нужно *gets*: Larry gets up at seven."
      },
      {
       "t": "The vets help sick animals.",
       "why": "Правильно: ветеринаров несколько (*they*), поэтому *help*."
      }
     ],
     "why": "Про одного — с *-s*: works, gets. С we, they — без -s: visit, help.",
     "retry": {
      "q": "Какое предложение с ошибкой?",
      "cards": [
       {
        "t": "Dad makes bread every morning.",
        "why": "Правильно: папа — он, поэтому *makes*."
       },
       {
        "t": "I helps Mum in the evening.",
        "ok": true,
        "why": "С *I* буква -s не нужна: I help Mum in the evening."
       },
       {
        "t": "Lulu reads books in the evening.",
        "why": "Правильно: Лулу — она, поэтому *reads*."
       },
       {
        "t": "My friends play football twice a week.",
        "why": "Правильно: друзей несколько (*they*), поэтому *play*."
       }
      ],
      "why": "Про одного — с *-s*: makes, reads. С I, they — без -s: help, play."
     }
    }
   ]
  }
 ]
};
