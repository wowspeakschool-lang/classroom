/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-present-perfect-vs-past-simple",
 "grade": 10,
 "group": "10+",
 "module": "Module 1 · Strong ties",
 "topic": "Present Perfect vs Past Simple",
 "title": "Present Perfect или Past Simple: сказано, когда?",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "{b:Past Simple} — сказано, *когда* это было (yesterday, last year, ago, in 2023), или спрашиваем *When?*. {p:Present Perfect} — время *не сказано*: важно само событие или опыт, а не когда.",
  "table": {
   "head": [
    "",
    "{b:Past Simple}",
    "{p:Present Perfect}"
   ],
   "rows": [
    [
     "Когда?",
     "*сказано*:\nyesterday, last week, in 2023, two days ago",
     "*не сказано*:\never, never, already, just, yet"
    ],
    [
     "+",
     "I {b:met} Tom at a party last year.\nЯ познакомился с Томом на вечеринке в прошлом году.",
     "I{p:'ve met} Tom's sister.\nЯ знаком с сестрой Тома."
    ],
    [
     "?",
     "When {b:did} you {b:meet} him?\nКогда ты с ним познакомился?",
     "{p:Have} you ever {p:met} a famous person?\nТы когда-нибудь встречал знаменитость?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I have seen Kate yesterday.",
    "good": "I saw Kate yesterday.",
    "why": "yesterday — время сказано → Past Simple."
   },
   {
    "bad": "When have you met her?",
    "good": "When did you meet her?",
    "why": "When? — спрашиваем время → Past Simple."
   },
   {
    "bad": "Yes, I have been there last summer.",
    "good": "Yes, I went there last summer.",
    "why": "Подробность со временем (last summer) — Past Simple."
   }
  ],
  "remember": "Есть точное время в прошлом или вопрос *When?* — только {b:Past Simple}. Нет времени — {p:Present Perfect}. Разговор часто начинается с {p:Have you ever…?}, а подробности (когда, где, с кем) — в {b:Past Simple}.",
  "note": "Liz {b:watched} a film yesterday. — сказано когда. Liz {p:has watched} a film. — когда, неважно: важно, что посмотрела.",
  "examples": [
   {
    "en": "Liz watched a film yesterday.",
    "ru": "Лиз вчера посмотрела фильм."
   },
   {
    "en": "Liz has watched a film.",
    "ru": "Лиз посмотрела фильм (когда — неважно)."
   },
   {
    "en": "Have you ever been to a rock concert?",
    "ru": "Ты когда-нибудь был на рок-концерте?"
   },
   {
    "en": "Yes, I went to one last summer.",
    "ru": "Да, я ходил на один прошлым летом."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Время сказано (yesterday, in 2022, ago) — Past Simple. Не сказано — Present Perfect.",
   "items": [
    {
     "q": "Ben ___ his best friend at summer camp in 2022.",
     "opts": [
      {
       "t": "met",
       "ok": true,
       "why": "in 2022 — время сказано → Past Simple: *met*."
      },
      {
       "t": "has met",
       "why": "in 2022 — точное время, с ним Present Perfect не бывает. Нужно *met*."
      },
      {
       "t": "have met",
       "why": "in 2022 — время сказано → Past Simple: *met*. И с Ben было бы has, а не have."
      }
     ],
     "retry": {
      "q": "We ___ to the new café yesterday.",
      "opts": [
       {
        "t": "went",
        "ok": true,
        "why": "yesterday — время сказано → Past Simple: *went*."
       },
       {
        "t": "have gone",
        "why": "yesterday — точное время, с ним Present Perfect не бывает. Нужно *went*."
       },
       {
        "t": "have been",
        "why": "yesterday — время сказано → Past Simple: *went*."
       }
      ]
     }
    },
    {
     "q": "No, thanks. ___ this film. Let's watch something else.",
     "opts": [
      {
       "t": "I've seen",
       "ok": true,
       "why": "Когда — не сказано, важно, что уже видел: *I've seen*."
      },
      {
       "t": "I've saw",
       "why": "*saw* — вторая форма. После have нужна третья: see → saw → *seen*."
      },
      {
       "t": "I seen",
       "why": "Без have нельзя: *I've seen*."
      }
     ],
     "retry": {
      "q": "Have you heard? Kate ___ the school drama club!",
      "opts": [
       {
        "t": "has joined",
        "ok": true,
        "why": "Свежая новость, время не сказано: *has joined*."
       },
       {
        "t": "have joined",
        "why": "Kate — она (she) → *has*."
       },
       {
        "t": "has join",
        "why": "После has — третья форма: *joined*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время?",
   "say": "Разложи слова: с каким временем они идут?",
   "hint": "Точное время в прошлом — Past Simple. ever, never, already, just, yet — Present Perfect.",
   "items": [
    {
     "cols": [
      "Past Simple",
      "Present Perfect"
     ],
     "cards": [
      {
       "t": "yesterday",
       "c": 0,
       "why": "yesterday — точное время → *Past Simple*."
      },
      {
       "t": "last weekend",
       "c": 0,
       "why": "last weekend — точное время → *Past Simple*."
      },
      {
       "t": "two days ago",
       "c": 0,
       "why": "ago — точное время → *Past Simple*."
      },
      {
       "t": "in 2021",
       "c": 0,
       "why": "in 2021 — точное время → *Past Simple*."
      },
      {
       "t": "ever",
       "c": 1,
       "why": "ever — «когда-нибудь», время не сказано → *Present Perfect*."
      },
      {
       "t": "never",
       "c": 1,
       "why": "never — «никогда», время не сказано → *Present Perfect*."
      },
      {
       "t": "already",
       "c": 1,
       "why": "already — «уже», время не сказано → *Present Perfect*."
      },
      {
       "t": "just",
       "c": 1,
       "why": "just — «только что», время не сказано → *Present Perfect*."
      }
     ],
     "why": "yesterday, last weekend, ago, in 2021 — Past Simple. ever, never, already, just — Present Perfect.",
     "retry": {
      "cols": [
       "Past Simple",
       "Present Perfect"
      ],
      "cards": [
       {
        "t": "last night",
        "c": 0,
        "why": "last night — точное время → *Past Simple*."
       },
       {
        "t": "a week ago",
        "c": 0,
        "why": "ago — точное время → *Past Simple*."
       },
       {
        "t": "when I was six",
        "c": 0,
        "why": "when I was six — точное время → *Past Simple*."
       },
       {
        "t": "on Monday",
        "c": 0,
        "why": "on Monday — точное время → *Past Simple*."
       },
       {
        "t": "yet",
        "c": 1,
        "why": "yet — «уже / ещё», время не сказано → *Present Perfect*."
       },
       {
        "t": "ever",
        "c": 1,
        "why": "ever — «когда-нибудь», время не сказано → *Present Perfect*."
       },
       {
        "t": "just",
        "c": 1,
        "why": "just — «только что» → *Present Perfect*."
       },
       {
        "t": "never",
        "c": 1,
        "why": "never — «никогда», время не сказано → *Present Perfect*."
       }
      ],
      "why": "last night, ago, when I was six, on Monday — Past Simple. yet, ever, just, never — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "А ты пробовал?",
   "hint": "Have you ever…? — Present Perfect. Подробности: когда, где, с кем — Past Simple.",
   "items": [
    {
     "names": [
      "Kate",
      "Max"
     ],
     "scene": "Кейт и Макс болтают о хобби.",
     "lines": [
      {
       "who": 0,
       "t": "Max, ___ rock climbing?",
       "opts": [
        {
         "t": "have you ever tried",
         "ok": true,
         "why": "Опыт, время не сказано: *have you ever tried*?"
        },
        {
         "t": "did you ever try",
         "why": "Спрашиваем об опыте без времени — *have you ever tried*?"
        },
        {
         "t": "have you ever try",
         "why": "После have — третья форма: *tried*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I have. I ___ it last summer in Wales.",
       "opts": [
        {
         "t": "tried",
         "ok": true,
         "why": "last summer — время сказано → Past Simple: *tried*."
        },
        {
         "t": "have tried",
         "why": "last summer — точное время → Past Simple: *tried*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! Who ___ with?",
       "opts": [
        {
         "t": "did you go",
         "ok": true,
         "why": "Подробность о том, что уже было (last summer) → *did you go*?"
        },
        {
         "t": "have you gone",
         "why": "Речь о том лете — это подробности, Past Simple: *did you go*?"
        },
        {
         "t": "you went",
         "why": "В вопросе нужен did: Who *did you go* with?"
        }
       ]
      },
      {
       "who": 1,
       "t": "With my cousin. He's crazy about climbing!"
      }
     ],
     "why": "have you ever tried — опыт; tried last summer, did you go — подробности в Past Simple.",
     "retry": {
      "names": [
       "Lily",
       "Tom"
      ],
      "scene": "Лили и Том говорят о концертах.",
      "lines": [
       {
        "who": 0,
        "t": "Tom, ___ your favourite band live?",
        "opts": [
         {
          "t": "have you ever seen",
          "ok": true,
          "why": "Опыт, время не сказано: *have you ever seen*?"
         },
         {
          "t": "did you ever see",
          "why": "Спрашиваем об опыте без времени — *have you ever seen*?"
         },
         {
          "t": "have you ever saw",
          "why": "После have — третья форма: see → saw → *seen*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! I ___ them in London two years ago.",
        "opts": [
         {
          "t": "saw",
          "ok": true,
          "why": "two years ago — время сказано → Past Simple: *saw*."
         },
         {
          "t": "have seen",
          "why": "ago — точное время → Past Simple: *saw*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Lucky you! When ___ the tickets?",
        "opts": [
         {
          "t": "did you buy",
          "ok": true,
          "why": "When? — спрашиваем время → Past Simple: *did you buy*?"
         },
         {
          "t": "have you bought",
          "why": "С When Present Perfect не бывает: *did you buy*?"
         },
         {
          "t": "did you bought",
          "why": "После did — первая форма: *buy*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Months before the concert. They sold out really fast!"
       }
      ],
      "why": "have you ever seen — опыт; saw two years ago, When did you buy — время сказано или спрашиваем When."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в Past Simple или Present Perfect. Сокращения тоже засчитаем.",
   "hint": "Время сказано — Past Simple. never, ever и без времени — Present Perfect.",
   "items": [
    {
     "q": "I ___ (lose) my phone last week.",
     "answers": [
      "lost"
     ],
     "why": "last week — время сказано → Past Simple: *lost*.",
     "wrong": [
      {
       "a": [
        "have lost",
        "'ve lost"
       ],
       "why": "last week — точное время → Past Simple: *lost*."
      },
      {
       "a": [
        "losed"
       ],
       "why": "lose — неправильный глагол: lose → *lost*."
      }
     ],
     "other": "Нужно: lost.",
     "retry": {
      "q": "My parents ___ (buy) me a skateboard two days ago.",
      "answers": [
       "bought"
      ],
      "why": "two days ago — время сказано → Past Simple: *bought*.",
      "wrong": [
       {
        "a": [
         "have bought",
         "'ve bought"
        ],
        "why": "ago — точное время → Past Simple: *bought*."
       },
       {
        "a": [
         "buyed"
        ],
        "why": "buy — неправильный глагол: buy → *bought*."
       }
      ],
      "other": "Нужно: bought."
     }
    },
    {
     "q": "My sister ___ (never / be) to a rock concert.",
     "answers": [
      "has never been",
      "'s never been"
     ],
     "why": "Опыт, время не сказано, never → *has never been*.",
     "wrong": [
      {
       "a": [
        "never was",
        "never went"
       ],
       "why": "never о всей жизни до сих пор — Present Perfect: *has never been*."
      },
      {
       "a": [
        "have never been"
       ],
       "why": "sister — она (she) → *has*."
      },
      {
       "a": [
        "has never went"
       ],
       "why": "После has — третья форма: *been*."
      }
     ],
     "other": "Нужно: has never been.",
     "retry": {
      "q": "I ___ (never / try) snowboarding.",
      "answers": [
       "have never tried",
       "'ve never tried"
      ],
      "why": "Опыт, время не сказано, never → *have never tried*.",
      "wrong": [
       {
        "a": [
         "never tried"
        ],
        "why": "never о всей жизни до сих пор — Present Perfect: *have never tried*."
       },
       {
        "a": [
         "has never tried"
        ],
        "why": "С I — *have*."
       },
       {
        "a": [
         "have never try"
        ],
        "why": "После have — третья форма: *tried*."
       }
      ],
      "other": "Нужно: have never tried."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Сказано, когда",
   "hint": "Ищи глаголы рядом со словами времени: in May, last week, ago.",
   "items": [
    {
     "task": "Нажми на глаголы в Past Simple — там, где сказано, когда это было.",
     "text": "I have met lots of interesting people this year. I met Sophie at a concert in May. We have become good friends. Last week we went to a museum together.",
     "ok": [
      10,
      25
     ],
     "notes": {
      "2": "*have met* — время не сказано: Present Perfect.",
      "19": "*have become* — время не сказано: Present Perfect."
     },
     "why": "met in May, went last week — время сказано, Past Simple. have met, have become — Present Perfect.",
     "retry": {
      "task": "Нажми на глаголы в Past Simple — там, где сказано, когда это было.",
      "text": "My cousin has travelled a lot. He visited Japan in 2023. He has tried lots of new sports. Two weeks ago he came back from Spain.",
      "ok": [
       7,
       22
      ],
      "notes": {
       "3": "*has travelled* — время не сказано: Present Perfect.",
       "13": "*has tried* — время не сказано: Present Perfect."
      },
      "why": "visited in 2023, came two weeks ago — время сказано, Past Simple. has travelled, has tried — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи по-другому",
   "say": "Переделай предложение, как сказано.",
   "hint": "Появилось точное время или When? — Past Simple: did + глагол или вторая форма.",
   "items": [
    {
     "src": "I have seen this film. (last Saturday)",
     "task": "Добавь last Saturday: I … this film last Saturday.",
     "answers": [
      "I saw this film last Saturday.",
      "Last Saturday I saw this film."
     ],
     "why": "last Saturday — время сказано → Past Simple: I *saw* this film last Saturday.",
     "wrong": [
      {
       "a": [
        "I have seen this film last Saturday.",
        "I've seen this film last Saturday."
       ],
       "why": "С last Saturday Present Perfect не бывает: I *saw* this film."
      },
      {
       "a": [
        "I seen this film last Saturday."
       ],
       "why": "seen — третья форма. Нужна вторая: *saw*."
      }
     ],
     "other": "Нужно: I saw this film last Saturday.",
     "retry": {
      "src": "Tom has finished his project. (an hour ago)",
      "task": "Добавь an hour ago: Tom … his project an hour ago.",
      "answers": [
       "Tom finished his project an hour ago.",
       "An hour ago Tom finished his project."
      ],
      "why": "an hour ago — время сказано → Past Simple: Tom *finished* his project.",
      "wrong": [
       {
        "a": [
         "Tom has finished his project an hour ago.",
         "Tom's finished his project an hour ago."
        ],
        "why": "С ago Present Perfect не бывает: Tom *finished* his project."
       }
      ],
      "other": "Нужно: Tom finished his project an hour ago."
     }
    },
    {
     "src": "Kate has bought a new guitar.",
     "task": "Спроси когда: When …?",
     "answers": [
      "When did Kate buy a new guitar?",
      "When did she buy a new guitar?",
      "When did Kate buy her new guitar?"
     ],
     "why": "When? — Past Simple: *When did Kate buy* a new guitar?",
     "wrong": [
      {
       "a": [
        "When has Kate bought a new guitar?"
       ],
       "why": "С When Present Perfect не бывает: *When did Kate buy*…?"
      },
      {
       "a": [
        "When did Kate bought a new guitar?"
       ],
       "why": "После did — первая форма: *buy*."
      }
     ],
     "other": "Нужно: When did Kate buy a new guitar?",
     "retry": {
      "src": "They have moved to a new flat.",
      "task": "Спроси когда: When …?",
      "answers": [
       "When did they move to a new flat?",
       "When did they move to their new flat?"
      ],
      "why": "When? — Past Simple: *When did they move* to a new flat?",
      "wrong": [
       {
        "a": [
         "When have they moved to a new flat?"
        ],
        "why": "С When Present Perfect не бывает: *When did they move*…?"
       },
       {
        "a": [
         "When did they moved to a new flat?"
        ],
        "why": "После did — первая форма: *move*."
       }
      ],
      "other": "Нужно: When did they move to a new flat?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Точное время или When? — Past Simple. Время не сказано, ever / never — Present Perfect.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "rows": [
      {
       "s": "I've visited Paris last year.",
       "ok": false,
       "why": "last year — время сказано → Past Simple: I *visited* Paris last year.",
       "brief": "Нужно visited."
      },
      {
       "s": "Have you ever eaten Thai food?",
       "ok": true,
       "why": "Опыт без времени: *Have you ever eaten*…? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "When did you start doing karate?",
       "ok": true,
       "why": "When? → Past Simple: *When did you start*…? Всё верно.",
       "brief": "Всё верно."
      },
      {
       "s": "When have you started your new school?",
       "ok": false,
       "why": "С When — Past Simple: *When did you start* your new school?",
       "brief": "Нужно did you start."
      },
      {
       "s": "My dad has never been to a football match.",
       "ok": true,
       "why": "Опыт без времени, never → *has never been*. Всё верно.",
       "brief": "Всё верно."
      }
     ],
     "why": "last year, When? — Past Simple; ever, never — Present Perfect.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "rows": [
       {
        "s": "We've seen this play two weeks ago.",
        "ok": false,
        "why": "ago — время сказано → Past Simple: We *saw* this play two weeks ago.",
        "brief": "Нужно saw."
       },
       {
        "s": "Have you ever ridden a horse?",
        "ok": true,
        "why": "Опыт без времени: *Have you ever ridden*…? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "When did you get your phone?",
        "ok": true,
        "why": "When? → Past Simple: *When did you get*…? Всё верно.",
        "brief": "Всё верно."
       },
       {
        "s": "She has broken her arm in 2021.",
        "ok": false,
        "why": "in 2021 — время сказано → Past Simple: She *broke* her arm in 2021.",
        "brief": "Нужно broke."
       },
       {
        "s": "I've never met his parents.",
        "ok": true,
        "why": "Опыт без времени, never → *have never met*. Всё верно.",
        "brief": "Всё верно."
       }
      ],
      "why": "ago, in 2021, When? — Past Simple; ever, never — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери вопрос",
   "say": "Нажимай на слова по порядку. Одно слово лишнее.",
   "hint": "When? — did + глагол. Have you ever…? — have + третья форма.",
   "items": [
    {
     "ru": "Когда ты начал заниматься сёрфингом?",
     "words": [
      "When",
      "did",
      "you",
      "start",
      "surfing?"
     ],
     "extra": [
      "have"
     ],
     "answer": "When did you start surfing?",
     "why": "When? — Past Simple: *When did you start* surfing?",
     "extraWhy": {
      "have": "С When Present Perfect не бывает: *did* you start."
     },
     "wrong": [
      {
       "a": "When you did start surfing?",
       "why": "В вопросе did стоит перед you: When *did you* start?"
      }
     ],
     "other": "Начни с When did …",
     "retry": {
      "ru": "Когда вы познакомились с Кейт?",
      "words": [
       "When",
       "did",
       "you",
       "meet",
       "Kate?"
      ],
      "extra": [
       "have"
      ],
      "answer": "When did you meet Kate?",
      "why": "When? — Past Simple: *When did you meet* Kate?",
      "extraWhy": {
       "have": "С When Present Perfect не бывает: *did* you meet."
      },
      "wrong": [
       {
        "a": "When you did meet Kate?",
        "why": "В вопросе did стоит перед you: When *did you* meet?"
       }
      ],
      "other": "Начни с When did …"
     }
    },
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
      "did"
     ],
     "answer": "Have you ever been to London?",
     "why": "Опыт без времени: *Have you ever been* to London?",
     "extraWhy": {
      "did": "Спрашиваем об опыте (ever) — не did, а *Have you ever been*…?"
     },
     "wrong": [
      {
       "a": "You have ever been to London?",
       "why": "В вопросе have стоит в начале: *Have you* ever been…?"
      }
     ],
     "other": "Начни с Have you ever …",
     "retry": {
      "ru": "Ты когда-нибудь пробовал йогу?",
      "words": [
       "Have",
       "you",
       "ever",
       "tried",
       "yoga?"
      ],
      "extra": [
       "did"
      ],
      "answer": "Have you ever tried yoga?",
      "why": "Опыт без времени: *Have you ever tried* yoga?",
      "extraWhy": {
       "did": "Спрашиваем об опыте (ever) — не did, а *Have you ever tried*…?"
      },
      "wrong": [
       {
        "a": "You have ever tried yoga?",
        "why": "В вопросе have стоит в начале: *Have you* ever tried…?"
       }
      ],
      "other": "Начни с Have you ever …"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди ошибку",
   "hint": "Слова ago, yesterday, last… и вопрос When? с Present Perfect не дружат.",
   "items": [
    {
     "q": "Три фразы составлены правильно. В какой ошибка?",
     "cards": [
      {
       "t": "She has left an hour ago.",
       "ok": true,
       "why": "Лишнее: *an hour ago* — время сказано, нужен Past Simple: She *left* an hour ago."
      },
      {
       "t": "I saw her yesterday.",
       "why": "Подходит: yesterday + Past Simple (saw) — верно."
      },
      {
       "t": "Have you ever met him?",
       "why": "Подходит: опыт без времени + Present Perfect — верно."
      },
      {
       "t": "We've been there.",
       "why": "Подходит: время не сказано + Present Perfect — верно."
      }
     ],
     "why": "saw yesterday, Have you ever met, We've been — верно. has left an hour ago — ошибка: *left*.",
     "retry": {
      "q": "Три фразы составлены правильно. В какой ошибка?",
      "cards": [
       {
        "t": "When have you arrived?",
        "ok": true,
        "why": "Лишнее: с *When* нужен Past Simple: When *did you arrive*?"
       },
       {
        "t": "They went home at six.",
        "why": "Подходит: at six + Past Simple (went) — верно."
       },
       {
        "t": "I've never tried it.",
        "why": "Подходит: never + Present Perfect — верно."
       },
       {
        "t": "When did you arrive?",
        "why": "Подходит: When + Past Simple — верно."
       }
      ],
      "why": "went at six, I've never tried, When did you arrive — верно. When have you arrived — ошибка."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос с подходящим ответом.",
   "hint": "Have you ever…? — про опыт. When / Where / Who did…? — подробности со временем.",
   "items": [
    {
     "pairs": [
      {
       "l": "Have you ever been to a music festival?",
       "r": "Yes, I went to one last summer.",
       "why": "Опыт → да, а подробность со временем (last summer) — в Past Simple."
      },
      {
       "l": "When did you start playing the guitar?",
       "r": "When I was eight.",
       "why": "When? — отвечаем, когда: when I was eight."
      },
      {
       "l": "Have you ever met a famous person?",
       "r": "No, never. But I'd love to meet a pop star!",
       "why": "Опыт → нет, никогда; и хотелось бы встретить звезду."
      },
      {
       "l": "Where did you buy that jacket?",
       "r": "At the market on Saturday.",
       "why": "Where? — где и когда купил."
      },
      {
       "l": "Have you done your project?",
       "r": "Yes, I finished it yesterday.",
       "why": "Сделал ли? → да, а когда — yesterday, Past Simple."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Have you ever tried snowboarding?",
        "r": "Yes, I tried it last winter.",
        "why": "Опыт → да, а подробность со временем (last winter) — в Past Simple."
       },
       {
        "l": "When did you get your dog?",
        "r": "Two years ago.",
        "why": "When? — отвечаем, когда: two years ago."
       },
       {
        "l": "Have you ever won a prize?",
        "r": "No, never. But I came second in a chess contest.",
        "why": "Опыт → нет, ни разу не выигрывал; но занял второе место."
       },
       {
        "l": "Who did you go to the party with?",
        "r": "With Kate and Max.",
        "why": "Who … with? — с кем ходил."
       },
       {
        "l": "Have you seen the new comedy?",
        "r": "Yes, I saw it on Friday.",
        "why": "Смотрел ли? → да, а когда — on Friday, Past Simple."
       }
      ]
     }
    }
   ]
  }
 ]
};
