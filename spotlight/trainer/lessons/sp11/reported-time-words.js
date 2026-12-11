/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reported-time-words",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Reported Speech",
 "title": "tomorrow → the next day; когда время не сдвигаем",
 "memo": {
  "rule": "Пересказываем слова позже — меняем и слова времени и места: «завтра» говорившего — это уже «на следующий день». А время глагола {g:не сдвигаем}, если говорим {b:says}, если это *научный факт*, если в словах есть *if … would* или *wish*, или пересказываем сразу.",
  "table": {
   "title": "Слова времени и места",
   "head": [
    "Было",
    "Стало"
   ],
   "rows": [
    [
     "now — сейчас",
     "{o:then} — тогда"
    ],
    [
     "today — сегодня",
     "{o:that day} — в тот день"
    ],
    [
     "yesterday — вчера",
     "{o:the day before} / {o:the previous day}\nнакануне"
    ],
    [
     "tomorrow — завтра",
     "{o:the next day} / {o:the following day}\nна следующий день"
    ],
    [
     "this week — на этой неделе",
     "{o:that week} — на той неделе"
    ],
    [
     "last week — на прошлой неделе",
     "{o:the week before} / {o:the previous week}"
    ],
    [
     "next week — на следующей неделе",
     "{o:the week after} / {o:the following week}"
    ],
    [
     "two days ago — два дня назад",
     "two days {o:before}"
    ],
    [
     "here — здесь",
     "{o:there} — там"
    ]
   ]
  },
  "tables": [
   {
    "title": "Когда время НЕ сдвигаем",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{b:says}\n(говорит сейчас)",
      "«I'm tired.» → Tom {b:says} he {g:is} tired.\nТом говорит, что устал."
     ],
     [
      "научный факт",
      "The teacher said that water {g:boils} at 100°C.\nУчитель сказал, что вода кипит при 100°C."
     ],
     [
      "if … would",
      "He said that if he {g:were} rich, he {g:would buy} a boat.\nОн сказал, что, будь он богат, купил бы лодку."
     ],
     [
      "wish",
      "«I wish I had a dog.» → She said she wished she {g:had} a dog.\nОна сказала, что хотела бы собаку."
     ],
     [
      "сразу после слов",
      "«I'm cold.» — What did she say? — She said she{g:'s} cold.\n«Я замёрзла». — Что она сказала? — Что замёрзла."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Ann said she had arrived yesterday.",
    "good": "Ann said she had arrived the day before.",
    "why": "Пересказываем позже: yesterday → *the day before*."
   },
   {
    "bad": "He said he was busy now.",
    "good": "He said he was busy then.",
    "why": "now → *then*."
   },
   {
    "bad": "«I'm tired.» → Tom says he was tired.",
    "good": "«I'm tired.» → Tom says he is tired.",
    "why": "*says* — говорит сейчас: время не сдвигаем."
   }
  ],
  "remember": "Позже пересказываем — меняем: {o:now → then}, {o:today → that day}, {o:tomorrow → the next day}, {o:yesterday → the day before}, {o:ago → before}, {o:here → there}. После {b:says} время не меняем.",
  "note": "Если пересказываем в тот же день и в том же месте, слова времени и места можно оставить: «I'll call you tomorrow,» he said this morning. → He said he would call me tomorrow. Условные с if … would have тоже не меняются: He said that if he had known, he would have come.",
  "examples": [
   {
    "en": "Kate said she was leaving the next day.",
    "ru": "Кейт сказала, что уезжает на следующий день."
   },
   {
    "en": "He said he had seen her two days before.",
    "ru": "Он сказал, что видел её за два дня до этого."
   },
   {
    "en": "My sister says she wants a cat.",
    "ru": "Сестра говорит, что хочет кошку."
   },
   {
    "en": "Our teacher said that the Earth goes round the Sun.",
    "ru": "Учитель сказал, что Земля вращается вокруг Солнца."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Было — стало",
   "say": "Соедини слово из прямой речи и слово для пересказа.",
   "hint": "Говорили давно: «сейчас» → «тогда», «завтра» → «на следующий день», «здесь» → «там».",
   "items": [
    {
     "pairs": [
      {
       "l": "now",
       "r": "then",
       "why": "now → *then*: «сейчас» → «тогда»."
      },
      {
       "l": "today",
       "r": "that day",
       "why": "today → *that day*: «в тот день»."
      },
      {
       "l": "yesterday",
       "r": "the day before",
       "why": "yesterday → *the day before*: «накануне»."
      },
      {
       "l": "tomorrow",
       "r": "the next day",
       "why": "tomorrow → *the next day*: «на следующий день»."
      },
      {
       "l": "a year ago",
       "r": "a year before",
       "why": "ago → *before*: «за год до того»."
      },
      {
       "l": "here",
       "r": "there",
       "why": "here → *there*: «здесь» → «там»."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "this week",
        "r": "that week",
        "why": "this week → *that week*."
       },
       {
        "l": "last week",
        "r": "the week before",
        "why": "last week → *the week before*: «за неделю до того»."
       },
       {
        "l": "next week",
        "r": "the following week",
        "why": "next week → *the following week*: «на следующей неделе»."
       },
       {
        "l": "two days ago",
        "r": "two days before",
        "why": "ago → *before*."
       },
       {
        "l": "tomorrow",
        "r": "the next day",
        "why": "tomorrow → *the next day*."
       },
       {
        "l": "now",
        "r": "then",
        "why": "now → *then*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери нужное слово",
   "say": "Слова сказаны несколько дней назад. Выбери, как их пересказать.",
   "hint": "Говорили давно — меняем: tomorrow → the next day, yesterday → the day before, ago → before. После *says* время глагола не сдвигаем.",
   "items": [
    {
     "q": "«I'm leaving tomorrow,» said Kate. → Kate said she was leaving ___.",
     "opts": [
      {
       "t": "the next day",
       "ok": true,
       "why": "Прошло несколько дней — «завтра» Кейт уже не завтра: tomorrow → *the next day*."
      },
      {
       "t": "tomorrow",
       "why": "Слова сказаны давно, их «завтра» уже прошло: tomorrow → *the next day*."
      },
      {
       "t": "the day before",
       "why": "the day before — это пересказ yesterday. tomorrow → *the next day*."
      }
     ],
     "retry": {
      "q": "«The new film comes out tomorrow,» said Rob. → Rob said the new film came out ___.",
      "opts": [
       {
        "t": "the following day",
        "ok": true,
        "why": "tomorrow → *the following day* (= the next day)."
       },
       {
        "t": "tomorrow",
        "why": "Слова сказаны давно, их «завтра» уже прошло: tomorrow → *the following day*."
       },
       {
        "t": "the previous day",
        "why": "the previous day — это пересказ yesterday. tomorrow → *the following day*."
       }
      ]
     }
    },
    {
     "q": "«I saw a UFO yesterday!» said Mr Pratt. → Mr Pratt said he had seen a UFO ___.",
     "opts": [
      {
       "t": "the day before",
       "ok": true,
       "why": "yesterday → *the day before*: «накануне»."
      },
      {
       "t": "yesterday",
       "why": "Слова сказаны давно: yesterday → *the day before*."
      },
      {
       "t": "the next day",
       "why": "the next day — это пересказ tomorrow. yesterday → *the day before*."
      }
     ],
     "retry": {
      "q": "«I bought this phone a week ago,» said Lily. → Lily said she had bought the phone a week ___.",
      "opts": [
       {
        "t": "before",
        "ok": true,
        "why": "ago → *before*: «за неделю до того»."
       },
       {
        "t": "ago",
        "why": "При пересказе ago → *before*."
       },
       {
        "t": "after",
        "why": "after — «после». ago → *before*."
       }
      ]
     }
    },
    {
     "q": "Mum is on the phone. She says she ___ late tonight.",
     "opts": [
      {
       "t": "will be",
       "ok": true,
       "why": "*says* — говорит сейчас: время не сдвигаем. «I'll be late» → she *will be* late."
      },
      {
       "t": "would be",
       "why": "would — когда пересказываем после said. Здесь says — время не сдвигаем: will be."
      },
      {
       "t": "was",
       "why": "says — говорит сейчас, а речь о будущем: she *will be* late."
      }
     ],
     "retry": {
      "q": "Listen! Dad says he ___ the car right now.",
      "opts": [
       {
        "t": "is washing",
        "ok": true,
        "why": "*says* — говорит сейчас: время не сдвигаем. «I'm washing the car» → he *is washing*."
       },
       {
        "t": "was washing",
        "why": "was washing — когда пересказываем после said. Здесь says — время не сдвигаем: is washing."
       },
       {
        "t": "washed",
        "why": "says — говорит сейчас, и он моет машину прямо сейчас: *is washing*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Когда и где?",
   "say": "Слова сказаны давно и в другом месте. Впиши слово времени или места для пересказа.",
   "hint": "now → then, today → that day, here → there, next week → the following week.",
   "items": [
    {
     "q": "«I'm busy now,» said Jack. → Jack said he was busy ___.",
     "answers": [
      "then",
      "at that time",
      "at that moment"
     ],
     "why": "now → *then*.",
     "wrong": [
      {
       "a": [
        "now"
       ],
       "why": "Говорили давно: now → *then*."
      }
     ],
     "other": "Нужно then.",
     "retry": {
      "q": "«I live here,» said the old man. → The old man said he lived ___.",
      "answers": [
       "there"
      ],
      "why": "here → *there*.",
      "wrong": [
       {
        "a": [
         "here"
        ],
        "why": "Пересказываем в другом месте: here → *there*."
       }
      ],
      "other": "Нужно there."
     }
    },
    {
     "q": "«I'll finish it today,» said Amy. → Amy said she would finish it ___.",
     "answers": [
      "that day"
     ],
     "why": "today → *that day*.",
     "wrong": [
      {
       "a": [
        "today"
       ],
       "why": "Говорили давно: today → *that day*."
      },
      {
       "a": [
        "this day"
       ],
       "why": "this → *that*: that day."
      }
     ],
     "other": "Нужно that day.",
     "retry": {
      "q": "«We're going camping next week,» said the boys. → The boys said they were going camping ___.",
      "answers": [
       "the following week",
       "the week after",
       "the next week"
      ],
      "why": "next week → *the following week* (или the week after).",
      "wrong": [
       {
        "a": [
         "next week"
        ],
        "why": "Говорили давно: next week → *the following week*."
       },
       {
        "a": [
         "last week",
         "the week before",
         "the previous week"
        ],
        "why": "Это пересказ last week. next week → *the following week*."
       }
      ],
      "other": "Нужно the following week."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Сдвигать время или нет?",
   "say": "Как пересказать эти слова? Разложи по столбикам.",
   "hint": "Не сдвигаем: says, научный факт, if … would, wish. В остальных случаях после said — сдвигаем.",
   "items": [
    {
     "cols": [
      "Сдвигаем время",
      "Не сдвигаем"
     ],
     "cards": [
      {
       "t": "«I'm cooking dinner,» Kate said last week.",
       "c": 0,
       "why": "Говорила давно (said) — сдвигаем: she was cooking."
      },
      {
       "t": "«I'll call you,» Sam said two days ago.",
       "c": 0,
       "why": "Говорил давно (said) — сдвигаем: he would call."
      },
      {
       "t": "«I've lost my ticket,» Mia said on Monday.",
       "c": 0,
       "why": "Говорила давно (said) — сдвигаем: she had lost."
      },
      {
       "t": "Tom says, «I'm hungry.»",
       "c": 1,
       "why": "says — говорит сейчас: he is hungry."
      },
      {
       "t": "The teacher said, «The Earth goes round the Sun.»",
       "c": 1,
       "why": "Научный факт: the Earth goes round the Sun."
      },
      {
       "t": "Ben said, «If I were you, I'd apologise.»",
       "c": 1,
       "why": "if … would — не сдвигаем: if he were me, he'd apologise."
      },
      {
       "t": "Lucy said, «I wish I had a cat.»",
       "c": 1,
       "why": "После wish не сдвигаем: she wished she had a cat."
      }
     ],
     "why": "Не сдвигаем: says, научный факт, if … would, wish. Иначе после said — сдвигаем.",
     "retry": {
      "cols": [
       "Сдвигаем время",
       "Не сдвигаем"
      ],
      "cards": [
       {
        "t": "«I'm watching TV,» Dan said yesterday.",
        "c": 0,
        "why": "Говорил давно (said) — сдвигаем: he was watching."
       },
       {
        "t": "«We'll win,» the team said last month.",
        "c": 0,
        "why": "Говорили давно (said) — сдвигаем: they would win."
       },
       {
        "t": "«I've finished my essay,» Zoe said on Friday.",
        "c": 0,
        "why": "Говорила давно (said) — сдвигаем: she had finished."
       },
       {
        "t": "Mum says, «Dinner is ready.»",
        "c": 1,
        "why": "says — говорит сейчас: dinner is ready."
       },
       {
        "t": "The guide said, «Water boils at 100°C.»",
        "c": 1,
        "why": "Научный факт: water boils at 100°C."
       },
       {
        "t": "Grandpa said, «If I had known, I would have come.»",
        "c": 1,
        "why": "if … would have — не сдвигаем: if he had known, he would have come."
       },
       {
        "t": "Ella said, «I wish I could fly.»",
        "c": 1,
        "why": "После wish не сдвигаем: she wished she could fly."
       }
      ],
      "why": "Не сдвигаем: says, научный факт, if … would, wish. Иначе после said — сдвигаем."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно пересказали?",
   "say": "Реши, правильно ли пересказаны слова. Если не сказано иное, слова сказаны давно и в другом месте.",
   "hint": "Проверь слова времени и места. И помни: после says, в научных фактах, с if … would и wish время не сдвигаем.",
   "items": [
    {
     "q": "Правильно ли пересказано?",
     "rows": [
      {
       "s": "«I'm hungry.» → Tom says he is hungry.",
       "ok": true,
       "why": "says — время не сдвигаем: he is hungry. Верно.",
       "brief": "Верно."
      },
      {
       "s": "«I'll come tomorrow.» → She said she would come tomorrow.",
       "ok": false,
       "why": "Говорила давно: tomorrow → *the next day*: She said she would come the next day.",
       "brief": "tomorrow → the next day."
      },
      {
       "s": "«Light travels faster than sound.» → The teacher said light travels faster than sound.",
       "ok": true,
       "why": "Научный факт — время не сдвигаем. Верно.",
       "brief": "Верно."
      },
      {
       "s": "«I wish I lived by the sea.» → He said he wished he had lived by the sea.",
       "ok": false,
       "why": "После wish не сдвигаем: He said he wished he *lived* by the sea.",
       "brief": "wished he lived."
      },
      {
       "s": "«I saw him two days ago.» → She said she had seen him two days before.",
       "ok": true,
       "why": "ago → before — верно.",
       "brief": "Верно."
      },
      {
       "s": "«I'm working here.» → He said he was working here.",
       "ok": false,
       "why": "Пересказываем в другом месте: here → *there*: He said he was working there.",
       "brief": "here → there."
      }
     ],
     "why": "Слова времени и места меняем; после says, в фактах, с if … would и wish время не сдвигаем.",
     "retry": {
      "q": "Правильно ли пересказано?",
      "rows": [
       {
        "s": "«I'm tired.» → Mum says she is tired.",
        "ok": true,
        "why": "says — время не сдвигаем. Верно.",
        "brief": "Верно."
       },
       {
        "s": "«We met yesterday.» → They said they had met yesterday.",
        "ok": false,
        "why": "Говорили давно: yesterday → *the day before*: They said they had met the day before.",
        "brief": "yesterday → the day before."
       },
       {
        "s": "«The Moon goes round the Earth.» → Dad said the Moon goes round the Earth.",
        "ok": true,
        "why": "Научный факт — время не сдвигаем. Верно.",
        "brief": "Верно."
       },
       {
        "s": "«If I had time, I would help.» → She said if she had had time, she would have helped.",
        "ok": false,
        "why": "if … would — не сдвигаем: She said if she had time, she would help.",
        "brief": "Не сдвигаем."
       },
       {
        "s": "«I'm busy today.» → He said he was busy that day.",
        "ok": true,
        "why": "today → that day — верно.",
        "brief": "Верно."
       },
       {
        "s": "«Mike lives here.» → She said Mike lived here.",
        "ok": false,
        "why": "Пересказываем в другом месте: here → *there*: She said Mike lived there.",
        "brief": "here → there."
       }
      ],
      "why": "Слова времени и места меняем; после says, в фактах, с if … would и wish время не сдвигаем."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Новости от Оливии",
   "hint": "Говорили давно: yesterday → the day before, tomorrow → the next day. После *says* время не сдвигаем.",
   "items": [
    {
     "names": [
      "Lucas",
      "Amy"
     ],
     "scene": "Неделю назад Оливия рассказала Лукасу свои новости. Теперь он пересказывает их Эми.",
     "lines": [
      {
       "who": 1,
       "t": "Have you heard from Olivia?"
      },
      {
       "who": 0,
       "t": "Yes, last week. She said she had passed her driving test ___.",
       "opts": [
        {
         "t": "the day before",
         "ok": true,
         "why": "Оливия сказала «yesterday» неделю назад: yesterday → *the day before*."
        },
        {
         "t": "yesterday",
         "why": "«Вчера» Оливии было неделю назад: yesterday → *the day before*."
        },
        {
         "t": "the next day",
         "why": "the next day — это пересказ tomorrow. yesterday → *the day before*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! What else did she say?"
      },
      {
       "who": 0,
       "t": "She said she was flying to Spain ___.",
       "opts": [
        {
         "t": "the next day",
         "ok": true,
         "why": "Оливия сказала «tomorrow» неделю назад: tomorrow → *the next day*."
        },
        {
         "t": "tomorrow",
         "why": "«Завтра» Оливии уже давно прошло: tomorrow → *the next day*."
        },
        {
         "t": "the day before",
         "why": "the day before — это пересказ yesterday. tomorrow → *the next day*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Lucky her! And does she like her new job?"
      },
      {
       "who": 0,
       "t": "She texted me this morning. She says she ___ it!",
       "opts": [
        {
         "t": "loves",
         "ok": true,
         "why": "*says* — говорит сейчас: время не сдвигаем: she *loves* it."
        },
        {
         "t": "loved",
         "why": "loved — когда пересказываем после said. Здесь says: she *loves* it."
        },
        {
         "t": "had loved",
         "why": "says — говорит сейчас, время не сдвигаем: she *loves* it."
        }
       ]
      }
     ],
     "why": "Давние слова: yesterday → the day before, tomorrow → the next day. После says время не сдвигаем.",
     "retry": {
      "names": [
       "Daisy",
       "Sam"
      ],
      "scene": "Сэм болел. Дейзи пересказывает ему, что на прошлой неделе говорил учитель физики мистер Холл.",
      "lines": [
       {
        "who": 1,
        "t": "What did Mr Hall talk about last week?"
       },
       {
        "who": 0,
        "t": "He said that light ___ faster than sound.",
        "opts": [
         {
          "t": "travels",
          "ok": true,
          "why": "Это научный факт — время не сдвигаем: light *travels*."
         },
         {
          "t": "had travelled",
          "why": "Научный факт верен всегда — время не сдвигаем: light *travels*."
         },
         {
          "t": "would travel",
          "why": "would — пересказ will. А это научный факт: light *travels*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Everybody knows that! What else?"
       },
       {
        "who": 0,
        "t": "He said we would have a test ___. You missed it!",
        "opts": [
         {
          "t": "the next day",
          "ok": true,
          "why": "Он сказал «tomorrow» неделю назад: tomorrow → *the next day*."
         },
         {
          "t": "tomorrow",
          "why": "«Завтра» мистера Холла уже прошло: tomorrow → *the next day*."
         },
         {
          "t": "the day before",
          "why": "the day before — это пересказ yesterday. tomorrow → *the next day*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh no! And what does he say about the results?"
       },
       {
        "who": 0,
        "t": "He says they ___ very good!",
        "opts": [
         {
          "t": "are",
          "ok": true,
          "why": "*says* — говорит сейчас: время не сдвигаем: they *are* very good."
         },
         {
          "t": "were",
          "why": "were — когда пересказываем после said. Здесь says: they *are*."
         },
         {
          "t": "had been",
          "why": "says — говорит сейчас, время не сдвигаем: they *are*."
         }
        ]
       }
      ],
      "why": "Давние слова: tomorrow → the next day. После says и в научных фактах время не сдвигаем."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи полностью",
   "say": "Перескажи слова, как сказано в задании. That можно писать или не писать.",
   "hint": "said + давние слова: время назад, tomorrow → the next day. says: время не сдвигаем.",
   "items": [
    {
     "src": "Ben, a week ago: «I'm moving house tomorrow.»",
     "task": "Перескажи: Ben said (that) …",
     "answers": [
      "Ben said he was moving house the next day.",
      "Ben said that he was moving house the next day.",
      "Ben said he was moving house the following day.",
      "Ben said that he was moving house the following day."
     ],
     "why": "am moving → *was moving*, tomorrow → *the next day*.",
     "wrong": [
      {
       "a": [
        "Ben said he was moving house tomorrow.",
        "Ben said that he was moving house tomorrow."
       ],
       "why": "Говорили давно: tomorrow → *the next day*."
      },
      {
       "a": [
        "Ben said he is moving house the next day.",
        "Ben said that he is moving house the next day."
       ],
       "why": "После said время на шаг назад: is → *was*."
      }
     ],
     "other": "Нужно: Ben said he was moving house the next day.",
     "retry": {
      "src": "Kate, a month ago: «I'm starting a new job tomorrow.»",
      "task": "Перескажи: Kate said (that) …",
      "answers": [
       "Kate said she was starting a new job the next day.",
       "Kate said that she was starting a new job the next day.",
       "Kate said she was starting a new job the following day.",
       "Kate said that she was starting a new job the following day."
      ],
      "why": "am starting → *was starting*, tomorrow → *the next day*.",
      "wrong": [
       {
        "a": [
         "Kate said she was starting a new job tomorrow.",
         "Kate said that she was starting a new job tomorrow."
        ],
        "why": "Говорили давно: tomorrow → *the next day*."
       },
       {
        "a": [
         "Kate said she is starting a new job the next day.",
         "Kate said that she is starting a new job the next day."
        ],
        "why": "После said время на шаг назад: is → *was*."
       }
      ],
      "other": "Нужно: Kate said she was starting a new job the next day."
     }
    },
    {
     "src": "Tom: «I want a new phone.»",
     "task": "Перескажи, как Tom говорит сейчас: Tom says (that) …",
     "answers": [
      "Tom says he wants a new phone.",
      "Tom says that he wants a new phone."
     ],
     "why": "*says* — время не сдвигаем: he wants.",
     "wrong": [
      {
       "a": [
        "Tom says he wanted a new phone.",
        "Tom says that he wanted a new phone."
       ],
       "why": "says — говорит сейчас, время не сдвигаем: he *wants*."
      }
     ],
     "other": "Нужно: Tom says he wants a new phone.",
     "retry": {
      "src": "Lisa: «I need some help.»",
      "task": "Перескажи, как Lisa говорит сейчас: Lisa says (that) …",
      "answers": [
       "Lisa says she needs some help.",
       "Lisa says that she needs some help."
      ],
      "why": "*says* — время не сдвигаем: she needs.",
      "wrong": [
       {
        "a": [
         "Lisa says she needed some help.",
         "Lisa says that she needed some help."
        ],
        "why": "says — говорит сейчас, время не сдвигаем: she *needs*."
       }
      ],
      "other": "Нужно: Lisa says she needs some help."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Давние слова: ago → before. После *says* время глагола не сдвигаем.",
   "items": [
    {
     "s": "Last month Jake said he had bought his bike two weeks ago.",
     "bad": 11,
     "fix": [
      "before"
     ],
     "why": "При пересказе ago → *before*: two weeks before.",
     "wrong": [
      {
       "a": [
        "after"
       ],
       "why": "after — «после». ago → *before*."
      }
     ],
     "pick": {
      "5": "had bought — верно: время сдвинулось.",
      "7": "his — верно: велосипед Джейка."
     },
     "retry": {
      "s": "In June Mia said she had met Tom three days ago.",
      "bad": 10,
      "fix": [
       "before"
      ],
      "why": "При пересказе ago → *before*: three days before.",
      "wrong": [
       {
        "a": [
         "after"
        ],
        "why": "after — «после». ago → *before*."
       }
      ],
      "pick": {
       "5": "had met — верно: время сдвинулось.",
       "7": "Tom — верно."
      }
     }
    },
    {
     "s": "Max is on the phone. He says he was at the station now.",
     "bad": 8,
     "fix": [
      "is"
     ],
     "why": "*says* — говорит сейчас: время не сдвигаем: he *is*.",
     "wrong": [
      {
       "a": [
        "had been"
       ],
       "why": "says — время не сдвигаем: he *is*."
      },
      {
       "a": [
        "were"
       ],
       "why": "he — *is*, и время не сдвигаем."
      }
     ],
     "pick": {
      "6": "says — верно: Макс говорит сейчас.",
      "11": "station — верно."
     },
     "retry": {
      "s": "My sister says she wanted a pet rabbit for her next birthday.",
      "bad": 4,
      "fix": [
       "wants"
      ],
      "why": "*says* — говорит сейчас: время не сдвигаем: she *wants*.",
      "wrong": [
       {
        "a": [
         "want"
        ],
        "why": "she — с -s: *wants*."
       },
       {
        "a": [
         "had wanted"
        ],
        "why": "says — время не сдвигаем: she *wants*."
       }
      ],
      "pick": {
       "2": "says — верно: сестра говорит сейчас.",
       "7": "rabbit — верно."
      }
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что забыли изменить?",
   "hint": "Ищи слова времени и места *внутри пересказа* (после said).",
   "items": [
    {
     "task": "Месяц назад Лили звонила из Рима. Нажми на слова времени и места, которые забыли изменить при пересказе.",
     "text": "A month ago Lily told me about her trip. She said she had arrived in Rome yesterday. She said she was staying here with her aunt. She said she would fly home tomorrow.",
     "ok": [
      16,
      22,
      32
     ],
     "notes": {
      "2": "A month ago — это мои слова о том, когда Лили рассказывала. Их не меняем.",
      "16": "yesterday — нужно *the day before*: Лили говорила это месяц назад.",
      "22": "here — нужно *there*: Лили была в Риме, а я пересказываю в другом месте.",
      "32": "tomorrow — нужно *the next day*: её «завтра» давно прошло."
     },
     "why": "Давние слова: yesterday → the day before, here → there, tomorrow → the next day.",
     "retry": {
      "task": "Нажми на слова времени, которые забыли изменить при пересказе.",
      "text": "Last year our neighbour told us some news. He said he was moving to Canada next week. He said he had sold his house two days ago. He said he was very happy now.",
      "ok": [
       15,
       26,
       33
      ],
      "notes": {
       "0": "Last year — это мои слова о том, когда сосед рассказывал. Их не меняем.",
       "15": "next week — нужно *the following week* (the week after).",
       "26": "ago — нужно *before*: two days before.",
       "33": "now — нужно *then*."
      },
      "why": "Давние слова: next week → the following week, ago → before, now → then."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Не сдвигаем: says, научный факт, if … would, wish. А давние слова после said — сдвигаем.",
   "items": [
    {
     "q": "В четырёх пересказах время верно оставили без сдвига. В одном его надо было сдвинуть. Найди его.",
     "cards": [
      {
       "t": "Mum says she is busy.",
       "why": "Подходит: says — время не сдвигаем."
      },
      {
       "t": "The teacher said that water boils at 100°C.",
       "why": "Подходит: научный факт — не сдвигаем."
      },
      {
       "t": "He said that if he were rich, he would travel.",
       "why": "Подходит: if … would — не сдвигаем."
      },
      {
       "t": "She said she wished she had a sister.",
       "why": "Подходит: после wish не сдвигаем."
      },
      {
       "t": "Last night Dad said he is cooking.",
       "ok": true,
       "why": "Лишнее: папа говорил вчера (said) о том, что делал тогда, — нужно сдвинуть: he *was* cooking."
      }
     ],
     "why": "says, научные факты, if … would, wish — без сдвига. Давние слова после said — со сдвигом.",
     "retry": {
      "q": "В четырёх пересказах время верно оставили без сдвига. В одном его надо было сдвинуть. Найди его.",
      "cards": [
       {
        "t": "Tom says he likes the new teacher.",
        "why": "Подходит: says — время не сдвигаем."
       },
       {
        "t": "Our guide said the Sun is a star.",
        "why": "Подходит: научный факт — не сдвигаем."
       },
       {
        "t": "Mia said she wished she lived in Paris.",
        "why": "Подходит: после wish не сдвигаем."
       },
       {
        "t": "Last week Ben said he will call me.",
        "ok": true,
        "why": "Лишнее: Бен говорил неделю назад (said) — нужно сдвинуть: he *would* call me."
       },
       {
        "t": "She said that if she had known, she would have helped.",
        "why": "Подходит: if … would have — не сдвигаем."
       }
      ],
      "why": "says, научные факты, if … would, wish — без сдвига. Давние слова после said — со сдвигом."
     }
    }
   ]
  }
 ]
};
