/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp3-present-simple-questions",
 "grade": 3,
 "group": "7-9",
 "module": "Module 3 · All the things I like!",
 "topic": "Present Simple",
 "title": "Do you like…? — Yes, I do",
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
     "{p:Do} you like jelly?\nТы любишь желе?",
     "Yes, *I* {g:do}.\nNo, *I* {r:don't}."
    ],
    [
     "*you*\nвы",
     "{p:Do} you like jelly?\nВы любите желе?",
     "Yes, *we* {g:do}.\nNo, *we* {r:don't}."
    ],
    [
     "*they*\nони",
     "{p:Do} they like jelly?\nОни любят желе?",
     "Yes, they {g:do}.\nNo, they {r:don't}."
    ],
    [
     "{b:he, she, it}\nон, она, оно",
     "{p:Does} she like jelly?\nОна любит желе?",
     "Yes, she {g:does}.\nNo, she {r:doesn't}."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "Do Lulu like jelly?",
    "good": "Does Lulu like jelly?",
    "why": "Лулу — она (*she*): *Does*."
   },
   {
    "bad": "Does he likes milk?",
    "good": "Does he like milk?",
    "why": "После *Does* -s у like не нужна."
   },
   {
    "bad": "Do you like pizza? — Yes, I like.",
    "good": "Do you like pizza? — Yes, I do.",
    "why": "В коротком ответе — *do*, like не повторяем."
   }
  ],
  "remember": "В ответе — то же слово, что в вопросе: {p:Do} …? — Yes, I {g:do}. {p:Does} …? — Yes, she {g:does}.",
  "note": "Спросили *you* одного — отвечаем *I*. Спросили *you* нескольких (Children, do you …?) — отвечаем *we*.",
  "examples": [
   {
    "en": "Do you like chicken? — Yes, I do.",
    "ru": "Ты любишь курицу? — Да."
   },
   {
    "en": "Does Larry like eggs? — No, he doesn't.",
    "ru": "Ларри любит яйца? — Нет."
   },
   {
    "en": "Does Chuckles like bananas? — Yes, he does.",
    "ru": "Чаклз любит бананы? — Да."
   },
   {
    "en": "Do they like rice? — No, they don't.",
    "ru": "Они любят рис? — Нет."
   },
   {
    "en": "Children, do you like ice cream? — Yes, we do!",
    "ru": "Дети, вы любите мороженое? — Да!"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Вопрос и ответ",
   "say": "Соедини вопрос с коротким ответом.",
   "hint": "Смотри, *про кого* вопрос: you — отвечаем I (или we), Larry — he, Nanny Shine — she, the cat — it, Larry and Lulu — they.",
   "items": [
    {
     "pairs": [
      {
       "l": "Do you like jelly, Lulu?",
       "r": "Yes, I do.",
       "why": "Спрашивают Лулу (*you*, ты) — она отвечает про себя: *Yes, I do.*"
      },
      {
       "l": "Does Larry like eggs?",
       "r": "No, he doesn't.",
       "why": "Ларри — он (*he*): *No, he doesn't.*"
      },
      {
       "l": "Does Nanny Shine like lemonade?",
       "r": "Yes, she does.",
       "why": "Нэнни Шайн — она (*she*): *Yes, she does.*"
      },
      {
       "l": "Do Larry and Lulu like pizza?",
       "r": "Yes, they do.",
       "why": "Ларри и Лулу — их двое (*they*): *Yes, they do.*"
      },
      {
       "l": "Children, do you like chips?",
       "r": "No, we don't.",
       "why": "Спрашивают детей (*you*, вы) — они отвечают про себя: *No, we don't.*"
      },
      {
       "l": "Does your cat like milk?",
       "r": "Yes, it does.",
       "why": "Кошка — это *it*: *Yes, it does.*"
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Do you like rice, Larry?",
        "r": "No, I don't.",
        "why": "Спрашивают Ларри (*you*, ты) — он отвечает про себя: *No, I don't.*"
       },
       {
        "l": "Does Chuckles like bananas?",
        "r": "Yes, he does.",
        "why": "Чаклз — он (*he*): *Yes, he does.*"
       },
       {
        "l": "Does Lulu like cheese?",
        "r": "No, she doesn't.",
        "why": "Лулу — она (*she*): *No, she doesn't.*"
       },
       {
        "l": "Do Mum and Dad like chicken?",
        "r": "Yes, they do.",
        "why": "Мама и папа — их двое (*they*): *Yes, they do.*"
       },
       {
        "l": "Children, do you like jelly?",
        "r": "Yes, we do.",
        "why": "Спрашивают детей (*you*, вы) — они отвечают про себя: *Yes, we do.*"
       },
       {
        "l": "Does your dog like apples?",
        "r": "No, it doesn't.",
        "why": "Собака — это *it*: *No, it doesn't.*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Игра «Угадай, кто что любит»",
   "say": "Выбери слово для каждого пропуска.",
   "hint": "С you и they — *Do*, с he и she — *Does*. В ответе — то же слово: do / don't или does / doesn't.",
   "items": [
    {
     "names": [
      "Larry",
      "Lulu"
     ],
     "scene": "Ларри и Лулу играют: спрашивают друг друга, кто что любит.",
     "lines": [
      {
       "who": 0,
       "t": "___ you like burgers, Lulu?",
       "opts": [
        {
         "t": "Do",
         "ok": true,
         "why": "Спрашиваем *you* — вопрос начинается с *Do*."
        },
        {
         "t": "Does",
         "why": "Спрашиваем *you*, поэтому не Does, а *Do*."
        }
       ]
      },
      {
       "who": 1,
       "t": "No, I ___. Yuk!",
       "opts": [
        {
         "t": "don't",
         "ok": true,
         "why": "Про себя (*I*), и ответ «нет» — *don't*."
        },
        {
         "t": "doesn't",
         "why": "Про себя (*I*), и ответ «нет», поэтому не doesn't, а *don't*."
        },
        {
         "t": "do",
         "why": "*No* — это «нет», значит нужно *don't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "___ Chuckles like burgers?",
       "opts": [
        {
         "t": "Does",
         "ok": true,
         "why": "Чаклз — он (*he*) — вопрос начинается с *Does*."
        },
        {
         "t": "Do",
         "why": "Чаклз — он (*he*), поэтому не Do, а *Does*."
        }
       ]
      },
      {
       "who": 0,
       "t": "No, he ___. He likes bananas!",
       "opts": [
        {
         "t": "doesn't",
         "ok": true,
         "why": "Чаклз — он (*he*), и ответ «нет» — *doesn't*."
        },
        {
         "t": "don't",
         "why": "Чаклз — он (*he*), и ответ «нет», поэтому не don't, а *doesn't*."
        },
        {
         "t": "does",
         "why": "*No* — это «нет», значит нужно *doesn't*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Does Nanny Shine ___ jelly?",
       "opts": [
        {
         "t": "like",
         "ok": true,
         "why": "После *Does* — просто *like*, без -s."
        },
        {
         "t": "likes",
         "why": "После *Does* -s у like не нужна: Does Nanny Shine like jelly?"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, she ___!",
       "opts": [
        {
         "t": "does",
         "ok": true,
         "why": "Нэнни Шайн — она (*she*) — *does*."
        },
        {
         "t": "do",
         "why": "Нэнни Шайн — она (*she*), поэтому не do, а *does*."
        },
        {
         "t": "likes",
         "why": "В коротком ответе like не повторяем: *Yes, she does.*"
        }
       ]
      }
     ],
     "why": "*Do you …?* — Yes, I do. / No, I don't. *Does he / she …?* — Yes, he does. / No, she doesn't. *Do they …?* — Yes, they do. / No, they don't.",
     "retry": {
      "names": [
       "Lulu",
       "Larry"
      ],
      "scene": "Лулу и Ларри снова играют: теперь спрашивает Лулу.",
      "lines": [
       {
        "who": 0,
        "t": "___ you like rice, Larry?",
        "opts": [
         {
          "t": "Do",
          "ok": true,
          "why": "Спрашиваем *you* — вопрос начинается с *Do*."
         },
         {
          "t": "Does",
          "why": "Спрашиваем *you*, поэтому не Does, а *Do*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes, I ___!",
        "opts": [
         {
          "t": "do",
          "ok": true,
          "why": "Про себя (*I*) — *do*."
         },
         {
          "t": "does",
          "why": "Про себя (*I*), поэтому не does, а *do*."
         },
         {
          "t": "like",
          "why": "В коротком ответе like не повторяем: *Yes, I do.*"
         }
        ]
       },
       {
        "who": 1,
        "t": "___ Mum like chips?",
        "opts": [
         {
          "t": "Does",
          "ok": true,
          "why": "Мама — она (*she*) — вопрос начинается с *Does*."
         },
         {
          "t": "Do",
          "why": "Мама — она (*she*), поэтому не Do, а *Does*."
         }
        ]
       },
       {
        "who": 0,
        "t": "No, she ___. She likes fruit!",
        "opts": [
         {
          "t": "doesn't",
          "ok": true,
          "why": "Мама — она (*she*), и ответ «нет» — *doesn't*."
         },
         {
          "t": "don't",
          "why": "Мама — она (*she*), и ответ «нет», поэтому не don't, а *doesn't*."
         },
         {
          "t": "does",
          "why": "*No* — это «нет», значит нужно *doesn't*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Does Grandpa ___ ice cream?",
        "opts": [
         {
          "t": "like",
          "ok": true,
          "why": "После *Does* — просто *like*, без -s."
         },
         {
          "t": "likes",
          "why": "После *Does* -s у like не нужна: Does Grandpa like ice cream?"
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, he ___!",
        "opts": [
         {
          "t": "does",
          "ok": true,
          "why": "Дедушка — он (*he*) — *does*."
         },
         {
          "t": "do",
          "why": "Дедушка — он (*he*), поэтому не do, а *does*."
         },
         {
          "t": "likes",
          "why": "В коротком ответе like не повторяем: *Yes, he does.*"
         }
        ]
       }
      ],
      "why": "*Do you …?* — Yes, I do. / No, I don't. *Does he / she …?* — Yes, he does. / No, she doesn't. *Do they …?* — Yes, they do. / No, they don't."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Как спросить?",
   "say": "Выбери правильный вопрос.",
   "hint": "Про одного (he, she, it) — *Does*, с you и they — *Do*. После Do и Does — просто *like*.",
   "items": [
    {
     "q": "Как спросить: «Лулу любит лимонад?»",
     "opts": [
      {
       "t": "Does Lulu like lemonade?",
       "ok": true,
       "why": "Лулу — она, поэтому *Does*, а после него — просто *like*. Всё верно."
      },
      {
       "t": "Do Lulu like lemonade?",
       "why": "Лулу — она (*she*), нужно *Does*: Does Lulu like lemonade?"
      },
      {
       "t": "Does Lulu likes lemonade?",
       "why": "После *Does* -s у like не нужна: Does Lulu like lemonade?"
      }
     ],
     "retry": {
      "q": "Как спросить: «Чаклз любит желе?»",
      "opts": [
       {
        "t": "Does Chuckles like jelly?",
        "ok": true,
        "why": "Чаклз — он, поэтому *Does*, а после него — просто *like*. Всё верно."
       },
       {
        "t": "Do Chuckles like jelly?",
        "why": "Чаклз — он (*he*), нужно *Does*: Does Chuckles like jelly?"
       },
       {
        "t": "Does Chuckles likes jelly?",
        "why": "После *Does* -s у like не нужна: Does Chuckles like jelly?"
       }
      ]
     }
    },
    {
     "q": "Как спросить друзей: «Вы любите мороженое?»",
     "opts": [
      {
       "t": "Do you like ice cream?",
       "ok": true,
       "why": "С *you* — *Do*, а после него — *like*. Всё верно."
      },
      {
       "t": "Does you like ice cream?",
       "why": "*Does* — про одного (he, she). С *you* — *Do*: Do you like ice cream?"
      },
      {
       "t": "Do you likes ice cream?",
       "why": "После *Do* -s у like не нужна: Do you like ice cream?"
      }
     ],
     "retry": {
      "q": "Как спросить: «Они любят пиццу?»",
      "opts": [
       {
        "t": "Do they like pizza?",
        "ok": true,
        "why": "С *they* — *Do*, а после него — *like*. Всё верно."
       },
       {
        "t": "Does they like pizza?",
        "why": "*Does* — про одного (he, she). С *they* — *Do*: Do they like pizza?"
       },
       {
        "t": "Do they likes pizza?",
        "why": "После *Do* -s у like не нужна: Do they like pizza?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верный ли ответ?",
   "hint": "В ответе — то же слово, что в начале вопроса: *Do* — do / don't, *Does* — does / doesn't.",
   "items": [
    {
     "q": "Правильно ли ответили на вопрос?",
     "rows": [
      {
       "s": "Do you like rice? — Yes, I do.",
       "ok": true,
       "why": "Спросили *Do you …?* — отвечаем *Yes, I do.* Всё верно.",
       "brief": "Do — *do*."
      },
      {
       "s": "Does Larry like eggs? — Yes, he do.",
       "ok": false,
       "why": "Спросили *Does* — отвечаем *does*: Yes, he does.",
       "brief": "Does — *does*."
      },
      {
       "s": "Do they like chips? — No, they don't.",
       "ok": true,
       "why": "Спросили *Do they …?* — *No, they don't.* Всё верно.",
       "brief": "Do — *don't*."
      },
      {
       "s": "Does your cat like milk? — Yes, it does.",
       "ok": true,
       "why": "Кошка — *it*, спросили *Does* — *Yes, it does.* Всё верно.",
       "brief": "Does — *does*."
      },
      {
       "s": "Do you like jelly? — Yes, I like.",
       "ok": false,
       "why": "В коротком ответе like не повторяем: Yes, I do.",
       "brief": "Ответ — *Yes, I do.*"
      },
      {
       "s": "Does Lulu like cheese? — No, she don't.",
       "ok": false,
       "why": "Спросили *Does* — отвечаем *doesn't*: No, she doesn't.",
       "brief": "Does — *doesn't*."
      }
     ],
     "why": "В ответе — то же слово, что в вопросе: *Do …?* — do / don't, *Does …?* — does / doesn't. Like в коротком ответе не повторяем.",
     "retry": {
      "q": "Правильно ли ответили на вопрос?",
      "rows": [
       {
        "s": "Does Nanny Shine like apples? — Yes, she does.",
        "ok": true,
        "why": "Спросили *Does* — *Yes, she does.* Всё верно.",
        "brief": "Does — *does*."
       },
       {
        "s": "Do you like burgers? — No, I doesn't.",
        "ok": false,
        "why": "С *I* — *don't*: No, I don't.",
        "brief": "Do — *don't*."
       },
       {
        "s": "Do Mum and Dad like fruit? — Yes, they do.",
        "ok": true,
        "why": "Спросили *Do they …?* — *Yes, they do.* Всё верно.",
        "brief": "Do — *do*."
       },
       {
        "s": "Does Chuckles like bananas? — Yes, he likes.",
        "ok": false,
        "why": "В коротком ответе like не повторяем: Yes, he does.",
        "brief": "Ответ — *Yes, he does.*"
       },
       {
        "s": "Does your dog like cheese? — No, it doesn't.",
        "ok": true,
        "why": "Собака — *it*, спросили *Does* — *No, it doesn't.* Всё верно.",
        "brief": "Does — *doesn't*."
       },
       {
        "s": "Children, do you like pizza? — Yes, they do.",
        "ok": false,
        "why": "Спросили детей (*you*, вы) — они отвечают про себя: Yes, we do.",
        "brief": "Вы — *we do*."
       }
      ],
      "why": "В ответе — то же слово, что в вопросе: *Do …?* — do / don't, *Does …?* — does / doesn't. Like в коротком ответе не повторяем."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Одно слово лишнее!",
   "hint": "Вопрос начинается с *Do* или *Does*, потом — кто, потом — like и что. После Does — просто *like*.",
   "items": [
    {
     "ru": "Чаклз любит бананы?",
     "words": [
      "Does",
      "Chuckles",
      "like",
      "bananas"
     ],
     "extra": [
      "likes"
     ],
     "answer": "Does Chuckles like bananas?",
     "why": "Чаклз — он, поэтому вопрос начинается с *Does*. После Does — просто *like*.",
     "wrong": [
      {
       "a": "Chuckles does like bananas",
       "why": "Так получился не вопрос. В вопросе *Does* стоит первым: Does Chuckles like bananas?"
      }
     ],
     "extraWhy": {
      "likes": "После *Does* -s не нужна: Does Chuckles like bananas?"
     },
     "retry": {
      "ru": "Ларри любит сыр?",
      "words": [
       "Does",
       "Larry",
       "like",
       "cheese"
      ],
      "extra": [
       "likes"
      ],
      "answer": "Does Larry like cheese?",
      "why": "Ларри — он, поэтому вопрос начинается с *Does*. После Does — просто *like*.",
      "wrong": [
       {
        "a": "Larry does like cheese",
        "why": "Так получился не вопрос. В вопросе *Does* стоит первым: Does Larry like cheese?"
       }
      ],
      "extraWhy": {
       "likes": "После *Does* -s не нужна: Does Larry like cheese?"
      }
     }
    },
    {
     "ru": "Ты любишь курицу?",
     "words": [
      "Do",
      "you",
      "like",
      "chicken"
     ],
     "extra": [
      "Does"
     ],
     "answer": "Do you like chicken?",
     "why": "Спрашиваем *you* — вопрос начинается с *Do*: Do you like chicken?",
     "wrong": [
      {
       "a": "You do like chicken",
       "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do you like chicken?"
      }
     ],
     "extraWhy": {
      "Does": "*Does* — про одного (he, she). С *you* — *Do*: Do you like chicken?"
     },
     "retry": {
      "ru": "Ты любишь яйца?",
      "words": [
       "Do",
       "you",
       "like",
       "eggs"
      ],
      "extra": [
       "Does"
      ],
      "answer": "Do you like eggs?",
      "why": "Спрашиваем *you* — вопрос начинается с *Do*: Do you like eggs?",
      "wrong": [
       {
        "a": "You do like eggs",
        "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do you like eggs?"
       }
      ],
      "extraWhy": {
       "Does": "*Does* — про одного (he, she). С *you* — *Do*: Do you like eggs?"
      }
     }
    },
    {
     "ru": "Они любят сок?",
     "words": [
      "Do",
      "they",
      "like",
      "juice"
     ],
     "extra": [
      "Does"
     ],
     "answer": "Do they like juice?",
     "why": "*They* — они, их много, поэтому *Do*: Do they like juice?",
     "wrong": [
      {
       "a": "They do like juice",
       "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do they like juice?"
      }
     ],
     "extraWhy": {
      "Does": "*Does* — про одного (he, she). С *they* — *Do*: Do they like juice?"
     },
     "retry": {
      "ru": "Они любят бутерброды?",
      "words": [
       "Do",
       "they",
       "like",
       "sandwiches"
      ],
      "extra": [
       "Does"
      ],
      "answer": "Do they like sandwiches?",
      "why": "*They* — они, их много, поэтому *Do*: Do they like sandwiches?",
      "wrong": [
       {
        "a": "They do like sandwiches",
        "why": "Так получился не вопрос. В вопросе *Do* стоит первым: Do they like sandwiches?"
       }
      ],
      "extraWhy": {
       "Does": "*Does* — про одного (he, she). С *they* — *Do*: Do they like sandwiches?"
      }
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "say": "К четырём вопросам ответ подходит, а к одному — нет. Найди его!",
   "hint": "Ответ *he does* — только на вопрос *Does* про него. Ответ *they don't* — только на вопрос *Do* про них.",
   "items": [
    {
     "q": "К какому вопросу НЕ подходит ответ «Yes, he does.»?",
     "cards": [
      {
       "t": "Does Larry like pizza?",
       "why": "Подходит: Ларри — он, вопрос с *Does* — Yes, he does."
      },
      {
       "t": "Does Chuckles like bananas?",
       "why": "Подходит: Чаклз — он, вопрос с *Does* — Yes, he does."
      },
      {
       "t": "Do you like pizza?",
       "ok": true,
       "why": "Спросили *Do you …?* — отвечаем про себя: Yes, I do. А не «he does»."
      },
      {
       "t": "Does Dad like chicken?",
       "why": "Подходит: папа — он, вопрос с *Does* — Yes, he does."
      },
      {
       "t": "Does Grandpa like fruit?",
       "why": "Подходит: дедушка — он, вопрос с *Does* — Yes, he does."
      }
     ],
     "why": "*Yes, he does* — ответ на вопрос *Does* про него (Larry, Dad). На *Do you …?* отвечаем *Yes, I do.*",
     "retry": {
      "q": "К какому вопросу НЕ подходит ответ «No, they don't.»?",
      "cards": [
       {
        "t": "Do Larry and Lulu like eggs?",
        "why": "Подходит: Ларри и Лулу — они, вопрос с *Do* — No, they don't."
       },
       {
        "t": "Do Mum and Dad like chips?",
        "why": "Подходит: мама и папа — они, вопрос с *Do* — No, they don't."
       },
       {
        "t": "Does Nanny Shine like milk?",
        "ok": true,
        "why": "Нэнни Шайн — она, вопрос с *Does*: No, she doesn't. А не «they don't»."
       },
       {
        "t": "Do they like cheese?",
        "why": "Подходит: *they* — они, вопрос с *Do* — No, they don't."
       },
       {
        "t": "Do your friends like rice?",
        "why": "Подходит: друзья — они, вопрос с *Do* — No, they don't."
       }
      ],
      "why": "*No, they don't* — ответ на вопрос *Do* про них. На *Does* про неё отвечаем *No, she doesn't.*"
     }
    }
   ]
  }
 ]
};
