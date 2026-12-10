/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp4-present-simple-questions",
 "grade": 4,
 "group": "7-9",
 "module": "Module 2 · A working day",
 "topic": "Present Simple",
 "title": "Do you work? — Yes, I do",
 "video": "7+/Present Simple questions and short answers.mp4",
 "memo": {
  "rule": "Чтобы спросить, ставим {p:Do} или {p:Does} *в начало*. Отвечаем коротко: Yes, I {g:do}. / No, I {r:don't}.",
  "table": {
   "head": [
    "",
    "Вопрос",
    "Короткий ответ"
   ],
   "rows": [
    [
     "*you*\nты",
     "{p:Do} you work?\nТы работаешь?",
     "Yes, *I* {g:do}.\nNo, *I* {r:don't}."
    ],
    [
     "*you*\nвы",
     "{p:Do} you work?\nВы работаете?",
     "Yes, *we* {g:do}.\nNo, *we* {r:don't}."
    ],
    [
     "*they*\nони",
     "{p:Do} they work?\nОни работают?",
     "Yes, they {g:do}.\nNo, they {r:don't}."
    ],
    [
     "{b:he, she, it}\nон, она, оно",
     "{p:Does} she work?\nОна работает?",
     "Yes, she {g:does}.\nNo, she {r:doesn't}."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Do Mum work at a hospital?",
    "good": "Does Mum work at a hospital?",
    "why": "Мама — она (*she*): *Does*."
   },
   {
    "bad": "Does he works on Sunday?",
    "good": "Does he work on Sunday?",
    "why": "После *Does* буква -s не нужна."
   },
   {
    "bad": "Do you cook? — Yes, I cook.",
    "good": "Do you cook? — Yes, I do.",
    "why": "В коротком ответе — *do*, слово-действие не повторяем."
   }
  ],
  "remember": "В ответе — то же слово, что в вопросе: {p:Do} …? — Yes, I {g:do}. {p:Does} …? — No, she {r:doesn't}.",
  "note": "Спросили *you* одного — отвечаем *I*. Спросили *you* нескольких — отвечаем *we*.",
  "examples": [
   {
    "en": "Do you get up early? — Yes, I do.",
    "ru": "Ты встаёшь рано? — Да."
   },
   {
    "en": "Does Mum work at a hospital? — Yes, she does.",
    "ru": "Мама работает в больнице? — Да."
   },
   {
    "en": "Does the vet work on Sunday? — No, he doesn't.",
    "ru": "Ветеринар работает в воскресенье? — Нет."
   },
   {
    "en": "Do Larry and Lulu help Grandpa? — Yes, they do.",
    "ru": "Ларри и Лулу помогают дедушке? — Да."
   },
   {
    "en": "Does your cat eat fish? — No, it doesn't.",
    "ru": "Твоя кошка ест рыбу? — Нет."
   }
  ]
 },
 "exercises": [
  {
   "type": "sort",
   "title": "Do или Does?",
   "say": "С чего начнётся вопрос? Разложи карточки.",
   "hint": "Про одного (he, she, it, Mum, the doctor) — *Does*. С you, they и про двоих — *Do*.",
   "items": [
    {
     "cols": [
      "*Do*",
      "*Does*"
     ],
     "why": "*Does* — про одного: he, she, it, Mum, the doctor. *Do* — с you, they и когда их двое или больше.",
     "cards": [
      {
       "t": "… you work at a café?",
       "c": 0,
       "why": "С *you* — *Do*: Do you work at a café?"
      },
      {
       "t": "… they help the vet?",
       "c": 0,
       "why": "*They* — они, поэтому *Do*: Do they help the vet?"
      },
      {
       "t": "… Larry and Lulu get up early?",
       "c": 0,
       "why": "Ларри и Лулу — их двое (*they*), поэтому *Do*."
      },
      {
       "t": "… your friends play tennis?",
       "c": 0,
       "why": "Друзей несколько (*they*), поэтому *Do*."
      },
      {
       "t": "… the doctor work at night?",
       "c": 1,
       "why": "Доктор один (*he* или *she*), поэтому *Does*."
      },
      {
       "t": "… Mum cook every day?",
       "c": 1,
       "why": "Мама — она (*she*), поэтому *Does*."
      },
      {
       "t": "… your dog eat meat?",
       "c": 1,
       "why": "Собака одна (*it*), поэтому *Does*."
      },
      {
       "t": "… she work at a hospital?",
       "c": 1,
       "why": "*She* — она, поэтому *Does*."
      }
     ],
     "retry": {
      "cols": [
       "*Do*",
       "*Does*"
      ],
      "why": "*Does* — про одного: he, she, it, Mum, the doctor. *Do* — с you, they и когда их двое или больше.",
      "cards": [
       {
        "t": "… you help Mum?",
        "c": 0,
        "why": "С *you* — *Do*: Do you help Mum?"
       },
       {
        "t": "… the nurses work at night?",
        "c": 0,
        "why": "Медсестёр несколько (*they*), поэтому *Do*."
       },
       {
        "t": "… they visit Grandma?",
        "c": 0,
        "why": "*They* — они, поэтому *Do*."
       },
       {
        "t": "… your parents cook?",
        "c": 0,
        "why": "Родителей двое (*they*), поэтому *Do*."
       },
       {
        "t": "… Dad make bread?",
        "c": 1,
        "why": "Папа — он (*he*), поэтому *Does*."
       },
       {
        "t": "… he work on Saturday?",
        "c": 1,
        "why": "*He* — он, поэтому *Does*."
       },
       {
        "t": "… the cat sleep in the morning?",
        "c": 1,
        "why": "Кошка одна (*it*), поэтому *Does*."
       },
       {
        "t": "… Lulu read every evening?",
        "c": 1,
        "why": "Лулу — она (*she*), поэтому *Does*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Угадай профессию",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "Про одного — *Does …?*, ответ *he does / he doesn't*. Про двоих — *Do …?*, ответ *they do / they don't*.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу играют в «Угадай профессию». Лулу загадала профессию, Ларри спрашивает.",
     "lines": [
      {
       "who": 0,
       "t": "___ he work at a hospital?",
       "opts": [
        {
         "t": "Does",
         "ok": true,
         "why": "Спрашиваем про него (*he*) — *Does*: Does he work at a hospital?"
        },
        {
         "t": "Do",
         "why": "*Do* — для you и they. Про него (he) — *Does*: Does he work at a hospital?"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, he ___.",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Спросили *Does …?*, ответ «нет» — *No, he doesn't.*"
        },
        {
         "t": "don't",
         "why": "*don't* — для I, you, they. Про него (he) — *No, he doesn't.*"
        },
        {
         "t": "isn't",
         "why": "Спросили с *Does*, значит и ответ с does: *No, he doesn't.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Does he ___ sick animals?",
       "opts": [
        {
         "t": "help",
         "ok": true,
         "why": "После *Does* — просто *help*, без -s."
        },
        {
         "t": "helps",
         "why": "После *Does* буква -s не нужна: Does he help sick animals?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, he ___!",
       "opts": [
        {
         "t": "does",
         "ok": true,
         "why": "Спросили *Does …?* — отвечаем *Yes, he does.*"
        },
        {
         "t": "do",
         "why": "Про него (he) отвечаем *does*: Yes, he does."
        },
        {
         "t": "helps",
         "why": "В коротком ответе слово-действие не повторяем: *Yes, he does.*"
        }
       ]
      },
      {
       "who": 0,
       "t": "He's a vet!"
      },
      {
       "who": 1,
       "t": "Yes! Well done, Larry!"
      }
     ],
     "why": "*Does he …?* — Yes, he does. / No, he doesn't. После Does — слово-действие без -s.",
     "retry": {
      "names": [
       "Lulu",
       "Larry"
      ],
      "scene": "Теперь загадывает Ларри — про двух людей. Лулу спрашивает.",
      "lines": [
       {
        "who": 0,
        "t": "___ they work at a café?",
        "opts": [
         {
          "t": "Do",
          "ok": true,
          "why": "Спрашиваем про них (*they*) — *Do*: Do they work at a café?"
         },
         {
          "t": "Does",
          "why": "*Does* — для he, she, it. Про них (they) — *Do*: Do they work at a café?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, they ___.",
        "opts": [
         {
          "t": "don't",
          "ok": true,
          "why": "Спросили *Do they …?*, ответ «нет» — *No, they don't.*"
         },
         {
          "t": "doesn't",
          "why": "*doesn't* — для he, she, it. Про них (they) — *No, they don't.*"
         },
         {
          "t": "aren't",
          "why": "Спросили с *Do*, значит и ответ с do: *No, they don't.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "Do they ___ people?",
        "opts": [
         {
          "t": "help",
          "ok": true,
          "why": "После *Do* — просто *help*: Do they help people?"
         },
         {
          "t": "helps",
          "why": "С *they* буква -s не нужна: Do they help people?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, they ___. They help people in a fire!",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "Спросили *Do they …?* — отвечаем *Yes, they do.*"
         },
         {
          "t": "does",
          "why": "Про них (they) отвечаем *do*: Yes, they do."
         },
         {
          "t": "help",
          "why": "В коротком ответе слово-действие не повторяем: *Yes, they do.*"
         }
        ]
       },
       {
        "who": 0,
        "t": "They're firemen!"
       },
       {
        "who": 1,
        "t": "Yes! Well done, Lulu!"
       }
      ],
      "why": "*Do they …?* — Yes, they do. / No, they don't. После Do — слово-действие без -s."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Соедини вопрос с коротким ответом.",
   "hint": "Смотри, про кого спросили: Mum — she, Dad — he, двое — they, кошка — it. *you* — отвечаем I (или we).",
   "items": [
    {
     "pairs": [
      {
       "l": "Do you work at a hospital?",
       "r": "Yes, I do.",
       "why": "Спросили *you* — отвечаем *I do*."
      },
      {
       "l": "Does Mum work at a hospital?",
       "r": "Yes, she does.",
       "why": "Мама — она: *she does*."
      },
      {
       "l": "Does Dad work at a hospital?",
       "r": "No, he doesn't.",
       "why": "Папа — он: *he doesn't*."
      },
      {
       "l": "Do Larry and Lulu get up early?",
       "r": "No, they don't.",
       "why": "Ларри и Лулу — они: *they don't*."
      },
      {
       "l": "Do you and Lulu help Grandma?",
       "r": "Yes, we do.",
       "why": "Спросили «ты и Лулу» — отвечаем *we do*."
      },
      {
       "l": "Does your cat eat fish?",
       "r": "Yes, it does.",
       "why": "Кошка — *it*: *it does*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Does Grandpa cook?",
        "r": "Yes, he does.",
        "why": "Дедушка — он: *he does*."
       },
       {
        "l": "Do you play tennis?",
        "r": "No, I don't.",
        "why": "Спросили *you* — отвечаем *I don't*."
       },
       {
        "l": "Does Lulu read in the evening?",
        "r": "No, she doesn't.",
        "why": "Лулу — она: *she doesn't*."
       },
       {
        "l": "Do your friends play football?",
        "r": "Yes, they do.",
        "why": "Друзья — они: *they do*."
       },
       {
        "l": "Do you and Larry walk to school?",
        "r": "No, we don't.",
        "why": "Спросили «ты и Ларри» — отвечаем *we don't*."
       },
       {
        "l": "Does the dog sleep in the garden?",
        "r": "No, it doesn't.",
        "why": "Собака — *it*: *it doesn't*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как спросить?",
   "say": "Выбери правильный вопрос.",
   "hint": "Про одного (he, she, it) — *Does*, с you и they — *Do*. После них — слово-действие без -s.",
   "items": [
    {
     "q": "Как спросить: «Папа работает в субботу?»",
     "opts": [
      {
       "t": "Does Dad work on Saturday?",
       "ok": true,
       "why": "Папа — он, поэтому *Does*, а после него — просто *work*. Всё верно."
      },
      {
       "t": "Do Dad work on Saturday?",
       "why": "Папа — он (*he*), нужно *Does*: Does Dad work on Saturday?"
      },
      {
       "t": "Does Dad works on Saturday?",
       "why": "После *Does* буква -s не нужна: Does Dad work on Saturday?"
      }
     ],
     "retry": {
      "q": "Как спросить: «Лулу помогает маме?»",
      "opts": [
       {
        "t": "Does Lulu help Mum?",
        "ok": true,
        "why": "Лулу — она, поэтому *Does*, а после него — просто *help*. Всё верно."
       },
       {
        "t": "Do Lulu help Mum?",
        "why": "Лулу — она (*she*), нужно *Does*: Does Lulu help Mum?"
       },
       {
        "t": "Does Lulu helps Mum?",
        "why": "После *Does* буква -s не нужна: Does Lulu help Mum?"
       }
      ]
     }
    },
    {
     "q": "Как спросить друга: «Ты встаёшь рано?»",
     "opts": [
      {
       "t": "Do you get up early?",
       "ok": true,
       "why": "С *you* — *Do*. Всё верно."
      },
      {
       "t": "Does you get up early?",
       "why": "*Does* — для he, she, it. С *you* — *Do*: Do you get up early?"
      },
      {
       "t": "Are you get up early?",
       "why": "*Are* — для слов-описаний: Are you happy? Для действий — *Do*: Do you get up early?"
      }
     ],
     "retry": {
      "q": "Как спросить: «Они работают в кафе?»",
      "opts": [
       {
        "t": "Do they work at a café?",
        "ok": true,
        "why": "С *they* — *Do*. Всё верно."
       },
       {
        "t": "Does they work at a café?",
        "why": "*Does* — для he, she, it. С *they* — *Do*: Do they work at a café?"
       },
       {
        "t": "Are they work at a café?",
        "why": "*Are* — для слов-описаний: Are they happy? Для действий — *Do*: Do they work at a café?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильный ли ответ?",
   "hint": "В ответе — то же слово, что в вопросе: Do — *do / don't*, Does — *does / doesn't*.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Does Mum cook every day? — Yes, she does.",
       "ok": true,
       "why": "Спросили *Does* — ответ *she does*. Всё верно.",
       "brief": "Does — *does*."
      },
      {
       "s": "Do you play tennis? — Yes, I play.",
       "ok": false,
       "why": "В коротком ответе — *do*, play не повторяем: Yes, I do.",
       "brief": "Ответ — *Yes, I do*."
      },
      {
       "s": "Does Larry get up early? — No, he don't.",
       "ok": false,
       "why": "Спросили *Does* — ответ *No, he doesn't.*",
       "brief": "Does — *doesn't*."
      },
      {
       "s": "Do they work at a hospital? — No, they don't.",
       "ok": true,
       "why": "Спросили *Do they* — ответ *they don't*. Всё верно.",
       "brief": "Do — *don't*."
      },
      {
       "s": "Does the vet help animals? — Yes, he do.",
       "ok": false,
       "why": "Спросили *Does* — ответ *Yes, he does.*",
       "brief": "Does — *does*."
      }
     ],
     "why": "Do …? — Yes, I do. / No, they don't. Does …? — Yes, she does. / No, he doesn't.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Does Grandpa work on the farm? — Yes, he does.",
        "ok": true,
        "why": "Спросили *Does* — ответ *he does*. Всё верно.",
        "brief": "Does — *does*."
       },
       {
        "s": "Do you read in the evening? — No, I doesn't.",
        "ok": false,
        "why": "С *I* — *don't*: No, I don't.",
        "brief": "С I — *don't*."
       },
       {
        "s": "Does Lulu play the piano? — Yes, she plays.",
        "ok": false,
        "why": "В коротком ответе — *does*, play не повторяем: Yes, she does.",
        "brief": "Ответ — *Yes, she does*."
       },
       {
        "s": "Do your friends walk to school? — Yes, they do.",
        "ok": true,
        "why": "Спросили *Do* — ответ *they do*. Всё верно.",
        "brief": "Do — *do*."
       },
       {
        "s": "Does your cat eat fish? — No, it don't.",
        "ok": false,
        "why": "Спросили *Does* — ответ *No, it doesn't.*",
        "brief": "Does — *doesn't*."
       }
      ],
      "why": "Do …? — Yes, I do. / No, they don't. Does …? — Yes, she does. / No, it doesn't."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее!",
   "hint": "Вопрос начинается с *Do* или *Does*. Про одного — Does, с you и they — Do. После них — без -s.",
   "items": [
    {
     "ru": "Мама работает в больнице?",
     "words": [
      "Does",
      "Mum",
      "work",
      "at",
      "a",
      "hospital"
     ],
     "extra": [
      "Do"
     ],
     "answer": "Does Mum work at a hospital?",
     "why": "Мама — она, поэтому вопрос начинается с *Does*. После Does — просто *work*.",
     "wrong": [
      {
       "a": "Mum does work at a hospital",
       "why": "Так получился не вопрос. В вопросе *Does* стоит первым: Does Mum work at a hospital?"
      }
     ],
     "extraWhy": {
      "Do": "*Do* — для you и they. Про маму (she) — *Does*."
     },
     "retry": {
      "ru": "Папа готовит каждый день?",
      "words": [
       "Does",
       "Dad",
       "cook",
       "every",
       "day"
      ],
      "extra": [
       "cooks"
      ],
      "answer": "Does Dad cook every day?",
      "why": "Папа — он, поэтому вопрос начинается с *Does*. После Does — просто *cook*.",
      "wrong": [
       {
        "a": "Dad does cook every day",
        "why": "Так получился не вопрос. В вопросе *Does* стоит первым: Does Dad cook every day?"
       }
      ],
      "extraWhy": {
       "cooks": "После *Does* буква -s не нужна: Does Dad cook every day?"
      }
     }
    },
    {
     "ru": "Ты встаёшь рано?",
     "words": [
      "Do",
      "you",
      "get",
      "up",
      "early"
     ],
     "extra": [
      "Does"
     ],
     "answer": "Do you get up early?",
     "why": "Спрашиваем *you* — вопрос начинается с *Do*: Do you get up early?",
     "wrong": [
      {
       "a": "You do get up early",
       "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do you get up early?"
      }
     ],
     "extraWhy": {
      "Does": "*Does* — для he, she, it. С *you* — *Do*."
     },
     "retry": {
      "ru": "Они играют в теннис в субботу?",
      "words": [
       "Do",
       "they",
       "play",
       "tennis",
       "on",
       "Saturday"
      ],
      "extra": [
       "Does"
      ],
      "answer": "Do they play tennis on Saturday?",
      "why": "Спрашиваем *they* — вопрос начинается с *Do*: Do they play tennis on Saturday?",
      "wrong": [
       {
        "a": "They do play tennis on Saturday",
        "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do they play tennis on Saturday?"
       }
      ],
      "extraWhy": {
       "Does": "*Does* — для he, she, it. С *they* — *Do*."
      }
     }
    }
   ]
  }
 ]
};
