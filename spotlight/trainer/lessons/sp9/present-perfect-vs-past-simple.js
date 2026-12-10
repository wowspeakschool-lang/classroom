/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-vs-past-simple",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect vs Past Simple",
 "title": "Present Perfect vs Past Simple: когда это было и длится ли сейчас",
 "memo": {
  "rule": "{b:Past Simple} — сказано, *когда* это было (yesterday, last year, ago), и всё *закончилось*. {p:Present Perfect} — время *не сказано* (важно само событие) или действие *длится до сих пор*.",
  "table": {
   "head": [
    "",
    "{b:Past Simple}",
    "{p:Present Perfect}"
   ],
   "rows": [
    [
     "Когда?",
     "*сказано*: yesterday, last week, in 2022, two days ago, When…?",
     "*не сказано*: ever, never, just, already, yet"
    ],
    [
     "Пример",
     "I {b:went} to a carnival last summer.\nЯ был на карнавале прошлым летом.",
     "I{p:'ve been} to a carnival.\nЯ бывал на карнавале."
    ],
    [
     "Длится?",
     "*закончилось*:\nGrandpa {b:worked} there for 40 years.\nДедушка работал там 40 лет (уже нет).",
     "*до сих пор*:\nWe{p:'ve lived} here for 10 years.\nМы живём здесь 10 лет (и сейчас)."
    ],
    [
     "?",
     "When {b:did} you {b:go}?\nКогда ты ездил?",
     "{p:Have} you ever {p:been}…?\nТы когда-нибудь бывал…?"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I have seen this film yesterday.",
    "good": "I saw this film yesterday.",
    "why": "yesterday — время сказано → Past Simple."
   },
   {
    "bad": "When have you arrived?",
    "good": "When did you arrive?",
    "why": "When? — спрашиваем время → Past Simple."
   },
   {
    "bad": "We live here since 2018.",
    "good": "We have lived here since 2018.",
    "why": "Длится до сих пор (since) → Present Perfect."
   }
  ],
  "remember": "Есть точное время в прошлом или вопрос *When?* — только {b:Past Simple}. Разговор часто начинается с {p:Present Perfect} (Have you ever…?), а подробности (когда, где, как) — в {b:Past Simple}.",
  "note": "for бывает с обоими: He {b:played} in a band for five years — уже не играет. He{p:'s played} in a band for five years — играет до сих пор.",
  "examples": [
   {
    "en": "Have you ever been to a fancy-dress party?",
    "ru": "Ты когда-нибудь бывал на костюмированной вечеринке?"
   },
   {
    "en": "Yes, I went to one last Halloween.",
    "ru": "Да, я ходил на такую в прошлый Хэллоуин."
   },
   {
    "en": "My parents have been married for fifteen years.",
    "ru": "Мои родители женаты пятнадцать лет."
   },
   {
    "en": "When did you send the invitations?",
    "ru": "Когда ты разослал приглашения?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Время сказано (last…, ago, in 2010) или вопрос *When?* — Past Simple. Время не сказано (ever, never) или длится до сих пор — Present Perfect *have / has + V3*.",
   "items": [
    {
     "q": "We ___ the Notting Hill Carnival last August.",
     "opts": [
      {
       "t": "went to",
       "ok": true,
       "why": "*last August* — время сказано, поэтому Past Simple: *went*."
      },
      {
       "t": "have been to",
       "why": "С *last August* (время сказано) Present Perfect не ставят: *went to*."
      },
      {
       "t": "have went to",
       "why": "После have нужна 3-я форма, а не went. Но здесь всё равно Past Simple: *last August* — время сказано, *went to*."
      }
     ],
     "retry": {
      "q": "My parents ___ married in 2010.",
      "opts": [
       {
        "t": "got",
        "ok": true,
        "why": "*in 2010* — время сказано, поэтому Past Simple: *got married*."
       },
       {
        "t": "have got",
        "why": "С *in 2010* (время сказано) Present Perfect не ставят: *got married*."
       },
       {
        "t": "have get",
        "why": "После have нужна 3-я форма. Но здесь всё равно Past Simple: *in 2010* — *got married*."
       }
      ]
     }
    },
    {
     "q": "___ to a real Indian wedding?",
     "opts": [
      {
       "t": "Have you ever been",
       "ok": true,
       "why": "Опыт за всю жизнь, время не сказано (ever) — Present Perfect: *Have you ever been…?*"
      },
      {
       "t": "Have you ever went",
       "why": "После have — 3-я форма: *been*, а не went (это 2-я форма)."
      },
      {
       "t": "Did you ever been",
       "why": "После did — начальная форма глагола, а не been. Про опыт (ever) спрашиваем *Have you ever been…?*"
      }
     ],
     "retry": {
      "q": "___ fireworks over the river?",
      "opts": [
       {
        "t": "Have you ever seen",
        "ok": true,
        "why": "Опыт за всю жизнь, время не сказано (ever) — Present Perfect: *Have you ever seen…?*"
       },
       {
        "t": "Have you ever saw",
        "why": "После have — 3-я форма: *seen*, а не saw (это 2-я форма)."
       },
       {
        "t": "Did you ever seen",
        "why": "После did — начальная форма глагола, а не seen. Про опыт (ever) спрашиваем *Have you ever seen…?*"
       }
      ]
     }
    },
    {
     "q": "My grandpa ___ in a bakery for forty years. He retired in 2015.",
     "opts": [
      {
       "t": "worked",
       "ok": true,
       "why": "Он на пенсии — работа закончилась в прошлом, поэтому Past Simple: *worked*."
      },
      {
       "t": "has worked",
       "why": "*has worked for forty years* значило бы «работает до сих пор». Но он уже на пенсии — *worked*."
      },
      {
       "t": "works",
       "why": "*works* — «работает сейчас». Но он на пенсии с 2015 года — *worked*."
      }
     ],
     "retry": {
      "q": "We ___ in this town for five years, and we love it here.",
      "opts": [
       {
        "t": "have lived",
        "ok": true,
        "why": "Живём до сих пор (and we love it here) — Present Perfect: *have lived … for five years*."
       },
       {
        "t": "lived",
        "why": "*lived for five years* значило бы, что сейчас уже не живём. Но «нам здесь нравится» — живём до сих пор: *have lived*."
       },
       {
        "t": "live",
        "why": "По-русски «живём здесь пять лет», а по-английски, когда говорим, сколько уже длится, — *have lived*."
       }
      ]
     }
    },
    {
     "q": "When ___ the invitations?",
     "opts": [
      {
       "t": "did you send",
       "ok": true,
       "why": "Вопрос *When?* — спрашиваем время, поэтому Past Simple: *When did you send…?*"
      },
      {
       "t": "have you sent",
       "why": "С *When?* Present Perfect не ставят: *When did you send…?*"
      },
      {
       "t": "did you sent",
       "why": "После did — начальная форма глагола: *send*, а не sent."
      }
     ],
     "retry": {
      "q": "What time ___ home last night?",
      "opts": [
       {
        "t": "did you get",
        "ok": true,
        "why": "*What time…? last night* — спрашиваем время, поэтому Past Simple: *did you get*."
       },
       {
        "t": "have you got",
        "why": "С *What time…?* и *last night* Present Perfect не ставят: *did you get*."
       },
       {
        "t": "did you got",
        "why": "После did — начальная форма глагола: *get*, а не got."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Какое время подходит?",
   "say": "С каким временем обычно идут эти слова? Разложи по столбикам.",
   "hint": "Сказано, когда именно (last…, ago, in 2019, when I was…) — Past Simple. Не сказано (ever, never, already, yet, just) или до сих пор (since) — Present Perfect.",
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
       "why": "*yesterday* — время сказано: Past Simple."
      },
      {
       "t": "two days ago",
       "c": 0,
       "why": "*ago* — время сказано: Past Simple."
      },
      {
       "t": "in 2019",
       "c": 0,
       "why": "*in 2019* — время сказано: Past Simple."
      },
      {
       "t": "last New Year's Eve",
       "c": 0,
       "why": "*last…* — время сказано: Past Simple."
      },
      {
       "t": "ever",
       "c": 1,
       "why": "*ever* — «когда-нибудь», время не сказано: Present Perfect."
      },
      {
       "t": "never",
       "c": 1,
       "why": "*never* — «никогда (в жизни)», время не сказано: Present Perfect."
      },
      {
       "t": "already",
       "c": 1,
       "why": "*already* — «уже», время не сказано: Present Perfect."
      },
      {
       "t": "yet",
       "c": 1,
       "why": "*yet* — «ещё / уже» в вопросах и отрицаниях: Present Perfect."
      }
     ],
     "why": "Past Simple: yesterday, two days ago, in 2019, last New Year's Eve. Present Perfect: ever, never, already, yet.",
     "retry": {
      "cols": [
       "Past Simple",
       "Present Perfect"
      ],
      "cards": [
       {
        "t": "last weekend",
        "c": 0,
        "why": "*last…* — время сказано: Past Simple."
       },
       {
        "t": "when I was five",
        "c": 0,
        "why": "*when I was five* — время сказано: Past Simple."
       },
       {
        "t": "an hour ago",
        "c": 0,
        "why": "*ago* — время сказано: Past Simple."
       },
       {
        "t": "in 1990",
        "c": 0,
        "why": "*in 1990* — время сказано: Past Simple."
       },
       {
        "t": "just",
        "c": 1,
        "why": "*just* — «только что», время не сказано: Present Perfect."
       },
       {
        "t": "since Christmas",
        "c": 1,
        "why": "*since* — с какого-то момента и до сих пор: Present Perfect."
       },
       {
        "t": "not … yet",
        "c": 1,
        "why": "*not … yet* — «ещё не»: Present Perfect."
       },
       {
        "t": "ever",
        "c": 1,
        "why": "*ever* — «когда-нибудь», время не сказано: Present Perfect."
       }
      ],
      "why": "Past Simple: last weekend, when I was five, an hour ago, in 1990. Present Perfect: just, since Christmas, not … yet, ever."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "А ты там был?",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Опыт без времени (ever, yet) — *have / has + V3*. Как только сказано, когда (ago, last…), или спрашиваем подробности (When? Where? What?) о том, что было, — Past Simple.",
   "items": [
    {
     "names": [
      "Lucy",
      "Mark"
     ],
     "scene": "Люси и Марк болтают о праздниках и фестивалях.",
     "lines": [
      {
       "who": 0,
       "t": "Mark, ___ to a street carnival?",
       "opts": [
        {
         "t": "have you ever been",
         "ok": true,
         "why": "Спрашиваем про опыт, время не сказано (ever): *have you ever been*."
        },
        {
         "t": "did you ever been",
         "why": "После did — начальная форма, а не been. Про опыт — *have you ever been*."
        },
        {
         "t": "have you ever went",
         "why": "После have — 3-я форма: *been*, а не went."
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, I have. I ___ to the carnival in Rio two years ago!",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "*two years ago* — время сказано, поэтому Past Simple: *went*."
        },
        {
         "t": "have been",
         "why": "С *ago* (время сказано) Present Perfect не ставят: *went*."
        },
        {
         "t": "go",
         "why": "Это было в прошлом (two years ago) — Past Simple: *went*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Wow! What ___ there?",
       "opts": [
        {
         "t": "did you see",
         "ok": true,
         "why": "Спрашиваем подробности о том, что было в прошлом (в Рио два года назад), — Past Simple: *did you see*."
        },
        {
         "t": "have you seen",
         "why": "Поездка уже названа и закончилась — подробности спрашиваем в Past Simple: *did you see*."
        },
        {
         "t": "did you saw",
         "why": "После did — начальная форма: *see*, а не saw."
        }
       ]
      },
      {
       "who": 1,
       "t": "Amazing costumes and dancers! And you? ___ any big festivals?",
       "opts": [
        {
         "t": "Have you been to",
         "ok": true,
         "why": "Спрашиваем про опыт, время не сказано: *Have you been to…?*"
        },
        {
         "t": "Have you went to",
         "why": "После have — 3-я форма: *been*, а не went."
        },
        {
         "t": "Has you been to",
         "why": "С you нужно *Have*, а не Has."
        }
       ]
      },
      {
       "who": 0,
       "t": "Not yet. But last winter my cousins ___ to Hogmanay in Edinburgh.",
       "opts": [
        {
         "t": "went",
         "ok": true,
         "why": "*last winter* — время сказано, поэтому Past Simple: *went*."
        },
        {
         "t": "have been",
         "why": "С *last winter* (время сказано) Present Perfect не ставят: *went*."
        },
        {
         "t": "have went",
         "why": "После have нужна 3-я форма. Но здесь всё равно Past Simple: *last winter* — *went*."
        }
       ]
      }
     ],
     "why": "Опыт без времени — *have you ever been*, *Have you been to…?* Время сказано или подробности о прошлом — *went*, *did you see*.",
     "retry": {
      "names": [
       "Sophie",
       "Daniel"
      ],
      "scene": "Дэниел рассказывает Софи о свадьбе своего брата.",
      "lines": [
       {
        "who": 0,
        "t": "Daniel, ___ to a wedding?",
        "opts": [
         {
          "t": "have you ever been",
          "ok": true,
          "why": "Спрашиваем про опыт, время не сказано (ever): *have you ever been*."
         },
         {
          "t": "did you ever been",
          "why": "После did — начальная форма, а не been. Про опыт — *have you ever been*."
         },
         {
          "t": "have you ever went",
          "why": "После have — 3-я форма: *been*, а не went."
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes! My brother ___ married last Saturday.",
        "opts": [
         {
          "t": "got",
          "ok": true,
          "why": "*last Saturday* — время сказано, поэтому Past Simple: *got married*."
         },
         {
          "t": "has got",
          "why": "С *last Saturday* (время сказано) Present Perfect не ставят: *got married*."
         },
         {
          "t": "gets",
          "why": "Это было в прошлую субботу — Past Simple: *got married*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Congratulations! Where ___ the reception?",
        "opts": [
         {
          "t": "did they have",
          "ok": true,
          "why": "Спрашиваем подробности о том, что было (свадьба уже прошла), — Past Simple: *did they have*."
         },
         {
          "t": "have they had",
          "why": "Свадьба уже прошла и названа — подробности спрашиваем в Past Simple: *did they have*."
         },
         {
          "t": "did they had",
          "why": "После did — начальная форма: *have*, а не had."
         }
        ]
       },
       {
        "who": 1,
        "t": "In an old castle. But they ___ for their honeymoon yet — they're leaving tomorrow.",
        "opts": [
         {
          "t": "haven't left",
          "ok": true,
          "why": "*yet* — «ещё не», время не сказано: Present Perfect, *haven't left*."
         },
         {
          "t": "didn't leave",
          "why": "С *yet* нужен Present Perfect: *haven't left*."
         },
         {
          "t": "haven't leave",
          "why": "После have — 3-я форма: *left*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How exciting! Say congratulations from me."
       }
      ],
      "why": "Опыт без времени — *have you ever been*; yet — *haven't left*. Время сказано или подробности о прошлом — *got married*, *did they have*."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Поставь глагол в Past Simple или Present Perfect.",
   "hint": "Время сказано или всё закончилось — Past Simple (V2 / V-ed). Время не сказано (never, ever) или до сих пор (for, since) — *have / has + V3*.",
   "items": [
    {
     "q": "I ___ (see) the fireworks on New Year's Eve, and they were amazing!",
     "answers": [
      "saw"
     ],
     "why": "*on New Year's Eve* — время сказано, поэтому Past Simple: *saw*.",
     "wrong": [
      {
       "a": [
        "have seen",
        "'ve seen"
       ],
       "why": "Время сказано (on New Year's Eve) — Present Perfect не ставят: *saw*."
      },
      {
       "a": [
        "seen"
       ],
       "why": "*seen* — 3-я форма, она бывает только после have / has. Past Simple — *saw*."
      },
      {
       "a": [
        "see"
       ],
       "why": "Это было в прошлом — Past Simple: *saw*."
      }
     ],
     "other": "Нужен Past Simple: время сказано.",
     "retry": {
      "q": "Last year we ___ (celebrate) Thanksgiving with our American friends.",
      "answers": [
       "celebrated"
      ],
      "why": "*Last year* — время сказано, поэтому Past Simple: *celebrated*.",
      "wrong": [
       {
        "a": [
         "have celebrated",
         "'ve celebrated"
        ],
        "why": "Время сказано (last year) — Present Perfect не ставят: *celebrated*."
       },
       {
        "a": [
         "celebrate"
        ],
        "why": "Это было в прошлом году — Past Simple: *celebrated*."
       }
      ],
      "other": "Нужен Past Simple: время сказано."
     }
    },
    {
     "q": "I ___ (never / try) Indian sweets. Are they nice?",
     "answers": [
      "have never tried",
      "'ve never tried"
     ],
     "why": "*never* — «никогда в жизни», время не сказано: *have never tried*.",
     "wrong": [
      {
       "a": [
        "have never try",
        "'ve never try"
       ],
       "why": "После have — 3-я форма: *tried* (y → ied)."
      },
      {
       "a": [
        "has never tried"
       ],
       "why": "С I нужно *have*."
      },
      {
       "a": [
        "have never tryed",
        "'ve never tryed"
       ],
       "why": "try → *tried*: y после согласной меняется на i."
      }
     ],
     "other": "Нужен Present Perfect: *have never* + V3.",
     "retry": {
      "q": "My little sister ___ (never / be) to a wedding.",
      "answers": [
       "has never been",
       "'s never been"
      ],
      "why": "*never* — «никогда в жизни», время не сказано: *has never been*.",
      "wrong": [
       {
        "a": [
         "have never been"
        ],
        "why": "My little sister = she → *has*."
       },
       {
        "a": [
         "has never be",
         "'s never be"
        ],
        "why": "После has — 3-я форма: *been*."
       },
       {
        "a": [
         "has never went",
         "'s never went"
        ],
        "why": "После has — 3-я форма: *been*, а не went."
       }
      ],
      "other": "Нужен Present Perfect: *has never* + V3."
     }
    },
    {
     "q": "My grandparents ___ (live) in Moscow for thirty years, but now they live in the country.",
     "answers": [
      "lived"
     ],
     "why": "Сейчас они живут в деревне — жизнь в Москве закончилась: Past Simple, *lived*.",
     "wrong": [
      {
       "a": [
        "have lived",
        "'ve lived"
       ],
       "why": "*have lived for thirty years* значило бы «живут там до сих пор». Но now they live in the country — *lived*."
      },
      {
       "a": [
        "live"
       ],
       "why": "Это закончилось в прошлом — Past Simple: *lived*."
      }
     ],
     "other": "Действие закончилось — Past Simple.",
     "retry": {
      "q": "Aunt Kate ___ (teach) at our school for twenty years. She retired last year.",
      "answers": [
       "taught"
      ],
      "why": "Она на пенсии — работа закончилась: Past Simple, *taught*.",
      "wrong": [
       {
        "a": [
         "has taught",
         "'s taught"
        ],
        "why": "*has taught for twenty years* значило бы «преподаёт до сих пор». Но she retired — *taught*."
       },
       {
        "a": [
         "teached"
        ],
        "why": "teach — неправильный глагол: *taught*."
       },
       {
        "a": [
         "teaches"
        ],
        "why": "Она уже на пенсии — Past Simple: *taught*."
       }
      ],
      "other": "Действие закончилось — Past Simple."
     }
    },
    {
     "q": "We ___ (know) the Smiths for ten years — they're our best friends.",
     "answers": [
      "have known",
      "'ve known"
     ],
     "why": "Знаем до сих пор (они наши лучшие друзья) — *have known … for ten years*.",
     "wrong": [
      {
       "a": [
        "knew"
       ],
       "why": "*knew for ten years* значило бы, что сейчас уже не знаем. А они до сих пор лучшие друзья — *have known*."
      },
      {
       "a": [
        "know"
       ],
       "why": "По-русски «знаем десять лет», а по-английски, когда длится до сих пор, — *have known*."
      },
      {
       "a": [
        "have knew",
        "'ve knew"
       ],
       "why": "После have — 3-я форма: *known*."
      }
     ],
     "other": "Длится до сих пор — Present Perfect: *have / has + V3*.",
     "retry": {
      "q": "Tom ___ (have) his dog since his last birthday.",
      "answers": [
       "has had",
       "'s had"
      ],
      "why": "*since* — с какого-то момента и до сих пор: *has had*.",
      "wrong": [
       {
        "a": [
         "had"
        ],
        "why": "С *since* (до сих пор) — Present Perfect: *has had*."
       },
       {
        "a": [
         "has"
        ],
        "why": "По-русски «у него собака с дня рождения», а по-английски, когда длится до сих пор, — *has had*."
       },
       {
        "a": [
         "have had"
        ],
        "why": "Tom = he → *has*."
       }
      ],
      "other": "Длится до сих пор — Present Perfect: *have / has + V3*."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Костюмированная вечеринка",
   "hint": "Past Simple — одно слово (V2 / V-ed): went, wore, organised. Present Perfect — *have / has + V3*. Ищи, где сказано, когда это было.",
   "items": [
    {
     "task": "Нажми на все глаголы в Past Simple.",
     "text": "Have you ever been to a costume party? Last Halloween my friends organised a big one. I wore a pirate costume and my sister dressed up as a witch. I've kept my costume — maybe I'll wear it again!",
     "ok": [
      12,
      17,
      24
     ],
     "notes": {
      "3": "*have been* — Present Perfect (время не сказано, ever).",
      "30": "*'ve kept* — Present Perfect (have + V3): костюм у меня до сих пор.",
      "36": "*wear* после will — это будущее, а не Past Simple."
     },
     "why": "Past Simple (Last Halloween): *organised*, *wore*, *dressed* up. *have been*, *'ve kept* — Present Perfect, *will wear* — будущее.",
     "retry": {
      "task": "Нажми на все глаголы в Past Simple.",
      "text": "My family has celebrated Diwali for years. Last year we lit hundreds of candles and Mum cooked special sweets. My cousins came from India. I've never seen so many lights!",
      "ok": [
       10,
       16,
       21
      ],
      "notes": {
       "3": "*has celebrated for years* — Present Perfect: празднуем до сих пор.",
       "26": "*'ve never seen* — Present Perfect (never, время не сказано)."
      },
      "why": "Past Simple (Last year): *lit*, *cooked*, *came*. *has celebrated*, *'ve never seen* — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Переделай предложение",
   "hint": "Добавили точное время — переходи на Past Simple. Началось в прошлом и длится до сих пор — *have / has + V3 + since*. Вопрос *When…?* — всегда Past Simple: When + *did* + кто + V?",
   "items": [
    {
     "src": "I have been to Italy.",
     "task": "Добавь в конец last summer — время придётся поменять.",
     "answers": [
      "I went to Italy last summer.",
      "I was in Italy last summer."
     ],
     "why": "*last summer* — время сказано, поэтому Past Simple: *I went to Italy last summer*.",
     "wrong": [
      {
       "a": [
        "I have been to Italy last summer."
       ],
       "why": "С *last summer* Present Perfect не ставят: *I went…*"
      },
      {
       "a": [
        "I go to Italy last summer."
       ],
       "why": "Это было в прошлом — Past Simple: *went*."
      }
     ],
     "other": "Начни так: I went …",
     "retry": {
      "src": "Kate has met a famous singer.",
      "task": "Добавь в конец at the festival yesterday — время придётся поменять.",
      "answers": [
       "Kate met a famous singer at the festival yesterday."
      ],
      "why": "*yesterday* — время сказано, поэтому Past Simple: *Kate met…*",
      "wrong": [
       {
        "a": [
         "Kate has met a famous singer at the festival yesterday."
        ],
        "why": "С *yesterday* Present Perfect не ставят: *Kate met…*"
       },
       {
        "a": [
         "Kate meet a famous singer at the festival yesterday."
        ],
        "why": "Это было вчера — Past Simple: *met*."
       }
      ],
      "other": "Начни так: Kate met …"
     }
    },
    {
     "src": "They got married in 2015. They are still married.",
     "task": "Составь одно предложение с since.",
     "answers": [
      "They have been married since 2015.",
      "They've been married since 2015."
     ],
     "why": "Женаты с 2015 года и до сих пор: *have been married since 2015*.",
     "wrong": [
      {
       "a": [
        "They are married since 2015."
       ],
       "why": "С since (до сих пор) — Present Perfect: *have been married*."
      },
      {
       "a": [
        "They were married since 2015."
       ],
       "why": "*were* — Past Simple, всё закончилось. А они женаты до сих пор: *have been married*."
      },
      {
       "a": [
        "They have been married for 2015.",
        "They've been married for 2015."
       ],
       "why": "2015 — момент начала, поэтому *since*."
      }
     ],
     "other": "Начни так: They have been married since …",
     "retry": {
      "src": "Dad bought this car in 2020. He still has it.",
      "task": "Составь одно предложение с since.",
      "answers": [
       "Dad has had this car since 2020.",
       "Dad's had this car since 2020."
      ],
      "why": "Машина у папы с 2020 года и до сих пор: *has had this car since 2020*.",
      "wrong": [
       {
        "a": [
         "Dad has this car since 2020."
        ],
        "why": "С since (до сих пор) — Present Perfect: *has had*."
       },
       {
        "a": [
         "Dad had this car since 2020."
        ],
        "why": "*had* — Past Simple, всё закончилось. А машина у него до сих пор: *has had*."
       },
       {
        "a": [
         "Dad has had this car for 2020."
        ],
        "why": "2020 — момент начала, поэтому *since*."
       }
      ],
      "other": "Начни так: Dad has had this car since …"
     }
    },
    {
     "src": "Emma has bought a new dress for the party.",
     "task": "Спроси, когда она его купила (When…?).",
     "answers": [
      "When did Emma buy a new dress for the party?",
      "When did Emma buy the new dress for the party?",
      "When did Emma buy her new dress for the party?",
      "When did she buy a new dress for the party?",
      "When did she buy her new dress?",
      "When did Emma buy her new dress?"
     ],
     "why": "*When?* — спрашиваем время, поэтому Past Simple: *When did Emma buy…?*",
     "wrong": [
      {
       "a": [
        "When has Emma bought a new dress for the party?"
       ],
       "why": "С *When?* Present Perfect не ставят: *When did Emma buy…?*"
      },
      {
       "a": [
        "When did Emma bought a new dress for the party?"
       ],
       "why": "После did — начальная форма: *buy*, а не bought."
      }
     ],
     "other": "Начни так: When did Emma buy …?",
     "retry": {
      "src": "The guests have arrived.",
      "task": "Спроси, когда они приехали (When…?).",
      "answers": [
       "When did the guests arrive?",
       "When did they arrive?"
      ],
      "why": "*When?* — спрашиваем время, поэтому Past Simple: *When did the guests arrive?*",
      "wrong": [
       {
        "a": [
         "When have the guests arrived?"
        ],
        "why": "С *When?* Present Perfect не ставят: *When did the guests arrive?*"
       },
       {
        "a": [
         "When did the guests arrived?"
        ],
        "why": "После did — начальная форма: *arrive*, а не arrived."
       }
      ],
      "other": "Начни так: When did the guests …?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Время сказано, вопрос *When?* или всё закончилось — Past Simple. Время не сказано или длится до сих пор (since, for) — Present Perfect.",
   "items": [
    {
     "q": "Правильно ли выбрано время?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I've seen this film last week.",
       "ok": false,
       "why": "*last week* — время сказано: *I saw this film last week*.",
       "brief": "last week → saw."
      },
      {
       "s": "Have you ever tried Chinese food?",
       "ok": true,
       "why": "Всё верно: опыт, время не сказано (ever) — Present Perfect.",
       "brief": "ever → Present Perfect."
      },
      {
       "s": "When have you come back from holiday?",
       "ok": false,
       "why": "С *When?* — Past Simple: *When did you come back from holiday?*",
       "brief": "When → did you come back."
      },
      {
       "s": "In 1995 my aunt made her own wedding dress.",
       "ok": true,
       "why": "Всё верно: *In 1995* — время сказано, Past Simple.",
       "brief": "in 1995 → Past Simple."
      },
      {
       "s": "We have lived in this flat since I was born.",
       "ok": true,
       "why": "Всё верно: живём до сих пор (since) — Present Perfect.",
       "brief": "since → Present Perfect."
      }
     ],
     "why": "Время сказано или When? — Past Simple; время не сказано или до сих пор — Present Perfect.",
     "retry": {
      "q": "Правильно ли выбрано время?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We have visited the carnival two days ago.",
        "ok": false,
        "why": "*two days ago* — время сказано: *We visited the carnival two days ago*.",
        "brief": "ago → visited."
       },
       {
        "s": "I've never been to a fancy-dress party.",
        "ok": true,
        "why": "Всё верно: опыт, время не сказано (never) — Present Perfect.",
        "brief": "never → Present Perfect."
       },
       {
        "s": "When did you start dancing?",
        "ok": true,
        "why": "Всё верно: *When?* — Past Simple.",
        "brief": "When → Past Simple."
       },
       {
        "s": "Grandpa has worked as a postman for 30 years. He retired in 2010.",
        "ok": false,
        "why": "Он на пенсии — всё закончилось: *Grandpa worked as a postman for 30 years*.",
        "brief": "закончилось → worked."
       },
       {
        "s": "They know each other since school.",
        "ok": false,
        "why": "Знают до сих пор (since) — *They have known each other since school*.",
        "brief": "since → have known."
       }
      ],
      "why": "Время сказано, When? или закончилось — Past Simple; время не сказано или до сих пор — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (иногда вместо одного слова нужно два).",
   "hint": "Время сказано (ago, last…, in 2019) или вопрос *When?* — Past Simple: V2 / V-ed, в вопросе *did*. С since (до сих пор) — *have / has + V3*.",
   "items": [
    {
     "s": "When have you buy the costumes for the carnival?",
     "bad": 1,
     "fix": [
      "did"
     ],
     "why": "*When?* — Past Simple: *When did you buy…?*",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Покупали в прошлом — нужен Past Simple: *did*."
      }
     ],
     "retry": {
      "s": "What time have you get to the party last night?",
      "bad": 2,
      "fix": [
       "did"
      ],
      "why": "*What time…? last night* — Past Simple: *What time did you get…?*",
      "wrong": [
       {
        "a": [
         "do"
        ],
        "why": "Это было вчера вечером — Past Simple: *did*."
       }
      ]
     }
    },
    {
     "s": "I meet my best friend at a birthday party in 2019.",
     "bad": 1,
     "fix": [
      "met"
     ],
     "why": "*in 2019* — время сказано: Past Simple, *met*.",
     "wrong": [
      {
       "a": [
        "have met"
       ],
       "why": "С *in 2019* Present Perfect не ставят: *met*."
      },
      {
       "a": [
        "meeted"
       ],
       "why": "meet — неправильный глагол: *met*."
      }
     ],
     "retry": {
      "s": "My parents get married ten years ago.",
      "bad": 2,
      "fix": [
       "got"
      ],
      "why": "*ten years ago* — время сказано: Past Simple, *got*.",
      "wrong": [
       {
        "a": [
         "have got"
        ],
        "why": "С *ago* Present Perfect не ставят: *got married*."
       },
       {
        "a": [
         "getted"
        ],
        "why": "get — неправильный глагол: *got*."
       }
      ]
     }
    },
    {
     "s": "We live in this town since 2018.",
     "bad": 1,
     "fix": [
      "have lived"
     ],
     "why": "*since 2018* — живём до сих пор: Present Perfect, *have lived*.",
     "wrong": [
      {
       "a": [
        "lived"
       ],
       "why": "*lived* — всё закончилось. А с since — до сих пор: *have lived*."
      },
      {
       "a": [
        "are living"
       ],
       "why": "С since нужно *have lived*, а не are living."
      }
     ],
     "retry": {
      "s": "I know Kate since we were six.",
      "bad": 1,
      "fix": [
       "have known"
      ],
      "why": "*since we were six* — знаю до сих пор: Present Perfect, *have known*.",
      "wrong": [
       {
        "a": [
         "knew"
        ],
        "why": "*knew* — всё закончилось. А с since — до сих пор: *have known*."
       },
       {
        "a": [
         "have knew"
        ],
        "why": "После have — 3-я форма: *known*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Present Perfect не дружит со словами, которые называют точное время в прошлом: ago, last…, yesterday, in 2019.",
   "items": [
    {
     "q": "Какое выражение НЕ сочетается с Present Perfect?",
     "cards": [
      {
       "t": "last Christmas",
       "ok": true,
       "why": "*last Christmas* — точное время в прошлом: с ним только Past Simple."
      },
      {
       "t": "ever",
       "why": "*Have you ever…?* — Present Perfect, время не сказано."
      },
      {
       "t": "never",
       "why": "*I've never…* — Present Perfect, время не сказано."
      },
      {
       "t": "already",
       "why": "*I've already…* — Present Perfect, время не сказано."
      },
      {
       "t": "since 2020",
       "why": "*since 2020* — длится до сих пор: Present Perfect."
      }
     ],
     "why": "last Christmas — точное время в прошлом, только Past Simple. ever, never, already, since — Present Perfect.",
     "retry": {
      "q": "Какое выражение НЕ сочетается с Present Perfect?",
      "cards": [
       {
        "t": "three days ago",
        "ok": true,
        "why": "*ago* — точное время в прошлом: с ним только Past Simple."
       },
       {
        "t": "just",
        "why": "*I've just…* — Present Perfect, время не сказано."
       },
       {
        "t": "yet",
        "why": "*Have you … yet?* — Present Perfect."
       },
       {
        "t": "so far",
        "why": "*so far* — «пока что, на данный момент»: Present Perfect."
       },
       {
        "t": "before",
        "why": "*I've seen it before* — Present Perfect, время не сказано."
       }
      ],
      "why": "three days ago — точное время в прошлом, только Past Simple. just, yet, so far, before — Present Perfect."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Опыт без времени: *Have you ever + V3…?* Время сказано: кто + V2 + … + last year / ago. Одно слово лишнее.",
   "items": [
    {
     "ru": "Ты когда-нибудь был на свадьбе?",
     "words": [
      "have",
      "you",
      "ever",
      "been",
      "to",
      "a",
      "wedding"
     ],
     "extra": [
      "did"
     ],
     "answer": "Have you ever been to a wedding?",
     "why": "Опыт, время не сказано: *Have you ever been…?*",
     "extraWhy": {
      "did": "did — для Past Simple, а про опыт (ever) спрашиваем *Have you ever been…?*"
     },
     "other": "Начни с Have you ever …",
     "retry": {
      "ru": "Ты когда-нибудь пробовал индийские сладости?",
      "words": [
       "have",
       "you",
       "ever",
       "tried",
       "Indian",
       "sweets"
      ],
      "extra": [
       "did"
      ],
      "answer": "Have you ever tried Indian sweets?",
      "why": "Опыт, время не сказано: *Have you ever tried…?*",
      "extraWhy": {
       "did": "did — для Past Simple, а про опыт (ever) спрашиваем *Have you ever tried…?*"
      },
      "other": "Начни с Have you ever …"
     }
    },
    {
     "ru": "Мы ездили на фестиваль в прошлом году.",
     "words": [
      "we",
      "went",
      "to",
      "the",
      "festival",
      "last",
      "year"
     ],
     "extra": [
      "have"
     ],
     "answer": "We went to the festival last year.",
     "why": "*last year* — время сказано: Past Simple, *went*.",
     "extraWhy": {
      "have": "С *last year* Present Perfect не ставят — have лишнее."
     },
     "other": "Начни с We went …",
     "retry": {
      "ru": "Они поженились два года назад.",
      "words": [
       "they",
       "got",
       "married",
       "two",
       "years",
       "ago"
      ],
      "extra": [
       "have"
      ],
      "answer": "They got married two years ago.",
      "why": "*two years ago* — время сказано: Past Simple, *got married*.",
      "extraWhy": {
       "have": "С *ago* Present Perfect не ставят — have лишнее."
      },
      "other": "Начни с They got …"
     }
    }
   ]
  }
 ]
};
