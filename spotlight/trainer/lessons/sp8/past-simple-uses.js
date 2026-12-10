/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-past-simple-uses",
 "grade": 8,
 "group": "10+",
 "module": "Module 1 · Socialising",
 "topic": "Past Simple",
 "title": "Past Simple: yesterday, last week, two days ago, in 2020",
 "video": "10+/10+/Tense overview (Present Simple, Past Simple, Present Perfect)/video1078674295.mp4",
 "memo": {
  "rule": "Past Simple — то, что *закончилось в прошлом*. Часто сказано и *когда* именно: вчера, на прошлой неделе, два дня назад, в 2020 году.",
  "table": {
   "head": [
    "",
    "Слова-подсказки",
    "Пример"
   ],
   "rows": [
    [
     "*вчера*",
     "{p:yesterday}\nyesterday morning / evening",
     "I met Tom {p:yesterday morning}.\nЯ встретил Тома вчера утром."
    ],
    [
     "*прошлый*",
     "{p:last} night / week / year",
     "We moved here {p:last year}.\nМы переехали сюда в прошлом году."
    ],
    [
     "*назад*",
     "two days {p:ago}\nan hour {p:ago}",
     "Kate called {p:an hour ago}.\nКейт звонила час назад."
    ],
    [
     "*точно\nкогда*",
     "{p:in} 2020\n{p:at} six o'clock",
     "We met {p:in 2020}.\nМы познакомились в 2020 году."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I saw him before two days.",
    "good": "I saw him two days ago.",
    "why": "«Назад» — *ago*, и стоит *после* срока."
   },
   {
    "bad": "I called her yesterday night.",
    "good": "I called her last night.",
    "why": "«Вчера вечером / ночью» — *last night*."
   },
   {
    "bad": "We met in last week.",
    "good": "We met last week.",
    "why": "С *last* предлог не нужен."
   }
  ],
  "remember": "Видишь yesterday, last …, … ago, in 2020 — глагол в Past Simple: I {o:saw}, we {o:met}, she {o:called}.",
  "note": "Слова о времени обычно стоят в конце или в самом начале: Two years ago we moved here. = We moved here two years ago.",
  "examples": [
   {
    "en": "I met my best friend at summer camp three years ago.",
    "ru": "Я познакомился с лучшим другом в летнем лагере три года назад."
   },
   {
    "en": "Last night we had a party for Grandma's birthday.",
    "ru": "Вчера вечером мы устроили вечеринку в честь дня рождения бабушки."
   },
   {
    "en": "My parents got married in 2008.",
    "ru": "Мои родители поженились в 2008 году."
   },
   {
    "en": "The film started at seven o'clock yesterday evening.",
    "ru": "Фильм начался вчера в семь часов вечера."
   }
  ]
 },
 "exercises": [
  {
   "type": "highlight",
   "title": "Когда это было?",
   "hint": "Ищи слова yesterday, last, ago и год — они говорят, когда это было.",
   "items": [
    {
     "task": "Нажми на слова-подсказки времени: yesterday, last, ago и год.",
     "text": "I met my best friend Kate in 2019. We started at the same school three years ago. Last summer we went camping together, and yesterday she called me with great news.",
     "ok": [
      7,
      16,
      17,
      24
     ],
     "notes": {
      "1": "*met* — глагол в Past Simple, а не слово времени.",
      "22": "*together* — «вместе», это не «когда».",
      "30": "*news* — «новость», это не «когда»."
     },
     "why": "Подсказки времени: in 2019, three years ago, last summer, yesterday.",
     "retry": {
      "task": "Нажми на слова-подсказки времени: yesterday, last, ago и год.",
      "text": "My family moved to Bristol in 2021. Two weeks ago we got new neighbours. Yesterday evening they invited us to dinner, and last night I played chess with their son.",
      "ok": [
       6,
       9,
       14,
       22
      ],
      "notes": {
       "2": "*moved* — глагол в Past Simple, а не слово времени.",
       "20": "*dinner* — «ужин», это не «когда».",
       "15": "*evening* — часть подсказки yesterday evening. Главное слово — *Yesterday*, отметь его."
      },
      "why": "Подсказки времени: in 2021, two weeks ago, yesterday evening, last night."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Соедини русский и английский",
   "hint": "«Назад» — ago после срока; «прошлый» — last без предлога; год — in.",
   "items": [
    {
     "pairs": [
      {
       "l": "два дня назад",
       "r": "two days ago",
       "why": "«Назад» — *ago* после срока."
      },
      {
       "l": "вчера утром",
       "r": "yesterday morning",
       "why": "«Вчера утром» — *yesterday morning*."
      },
      {
       "l": "вчера вечером (ночью)",
       "r": "last night",
       "why": "«Вчера вечером / ночью» — *last night*."
      },
      {
       "l": "на прошлой неделе",
       "r": "last week",
       "why": "«Прошлый» — *last*, без предлога."
      },
      {
       "l": "в 2018 году",
       "r": "in 2018",
       "why": "С годом — *in*."
      },
      {
       "l": "час назад",
       "r": "an hour ago",
       "why": "«Час назад» — *an hour ago*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "три недели назад",
        "r": "three weeks ago",
        "why": "«Назад» — *ago* после срока."
       },
       {
        "l": "прошлым летом",
        "r": "last summer",
        "why": "«Прошлый» — *last*, без предлога."
       },
       {
        "l": "в прошлом месяце",
        "r": "last month",
        "why": "«Прошлый» — *last*, без предлога."
       },
       {
        "l": "в 2015 году",
        "r": "in 2015",
        "why": "С годом — *in*."
       },
       {
        "l": "вчера днём",
        "r": "yesterday afternoon",
        "why": "«Вчера днём» — *yesterday afternoon*."
       },
       {
        "l": "минуту назад",
        "r": "a minute ago",
        "why": "«Минуту назад» — *a minute ago*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери слово времени",
   "hint": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night.",
   "items": [
    {
     "q": "We moved to this town two years ___.",
     "opts": [
      {
       "t": "ago",
       "ok": true,
       "why": "«Два года назад» — two years *ago*."
      },
      {
       "t": "before",
       "why": "«Назад» от сегодняшнего дня — *ago*, а не before."
      },
      {
       "t": "last",
       "why": "last ставят *перед* словом: last year. «Два года назад» — two years *ago*."
      }
     ],
     "retry": {
      "q": "Tom left the party ten minutes ___.",
      "opts": [
       {
        "t": "ago",
        "ok": true,
        "why": "«Десять минут назад» — ten minutes *ago*."
       },
       {
        "t": "before",
        "why": "«Назад» от сегодняшнего момента — *ago*, а не before."
       },
       {
        "t": "later",
        "why": "*later* — «позже». «Назад» — *ago*."
       }
      ]
     }
    },
    {
     "q": "I talked to Mia on the phone ___ night.",
     "opts": [
      {
       "t": "last",
       "ok": true,
       "why": "«Вчера вечером» — *last* night."
      },
      {
       "t": "yesterday",
       "why": "Так не говорят: «вчера вечером / ночью» — *last night*."
      },
      {
       "t": "in",
       "why": "С last предлог не нужен, а «вчера вечером» — *last night*."
      }
     ],
     "retry": {
      "q": "We had a great time at the school disco ___ Friday.",
      "opts": [
       {
        "t": "last",
        "ok": true,
        "why": "«В прошлую пятницу» — *last* Friday, без предлога."
       },
       {
        "t": "in last",
        "why": "С last предлог не нужен: *last Friday*."
       },
       {
        "t": "ago",
        "why": "ago ставят *после* срока (two days ago). «В прошлую пятницу» — *last Friday*."
       }
      ]
     }
    },
    {
     "q": "My parents got married ___ 2010.",
     "opts": [
      {
       "t": "in",
       "ok": true,
       "why": "С годом — *in*: in 2010."
      },
      {
       "t": "on",
       "why": "on — с днями (on Monday). С годом — *in*."
      },
      {
       "t": "at",
       "why": "at — с часами (at six o'clock). С годом — *in*."
      }
     ],
     "retry": {
      "q": "The concert started ___ eight o'clock yesterday evening.",
      "opts": [
       {
        "t": "at",
        "ok": true,
        "why": "С часами — *at*: at eight o'clock."
       },
       {
        "t": "in",
        "why": "in — с годами (in 2010). С часами — *at*."
       },
       {
        "t": "on",
        "why": "on — с днями (on Monday). С часами — *at*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Поставь глагол в Past Simple",
   "say": "Слово-подсказка времени уже в предложении. Впиши глагол из скобок.",
   "hint": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night. Правильные глаголы + -ed, неправильные — своя форма.",
   "items": [
    {
     "q": "Two weeks ago Sophie ___ (move) to a new school.",
     "answers": [
      "moved"
     ],
     "why": "two weeks ago — прошлое: move → *moved*.",
     "wrong": [
      {
       "a": [
        "move",
        "moves"
       ],
       "why": "Есть *two weeks ago* — нужно прошедшее время: moved."
      },
      {
       "a": [
        "moveed"
       ],
       "why": "move кончается на -e — добавляем только d: *moved*."
      }
     ],
     "other": "Нужна одна форма глагола move.",
     "retry": {
      "q": "Three days ago my cousin ___ (arrive) from Canada.",
      "answers": [
       "arrived"
      ],
      "why": "three days ago — прошлое: arrive → *arrived*.",
      "wrong": [
       {
        "a": [
         "arrive",
         "arrives"
        ],
        "why": "Есть *three days ago* — нужно прошедшее время: arrived."
       },
       {
        "a": [
         "arriveed"
        ],
        "why": "arrive кончается на -e — добавляем только d: *arrived*."
       }
      ],
      "other": "Нужна одна форма глагола arrive."
     }
    },
    {
     "q": "Yesterday evening we ___ (go) to Ben's house.",
     "answers": [
      "went"
     ],
     "why": "yesterday evening — прошлое: go → *went*.",
     "wrong": [
      {
       "a": [
        "go",
        "goes"
       ],
       "why": "Есть *yesterday evening* — нужно прошедшее время: went."
      },
      {
       "a": [
        "goed"
       ],
       "why": "go — неправильный глагол: *went*."
      }
     ],
     "other": "Нужна одна форма глагола go.",
     "retry": {
      "q": "Last night I ___ (have) a strange dream.",
      "answers": [
       "had"
      ],
      "why": "last night — прошлое: have → *had*.",
      "wrong": [
       {
        "a": [
         "have",
         "has"
        ],
        "why": "Есть *last night* — нужно прошедшее время: had."
       },
       {
        "a": [
         "haved"
        ],
        "why": "have — неправильный глагол: *had*."
       }
      ],
      "other": "Нужна одна форма глагола have."
     }
    },
    {
     "q": "My grandparents ___ (meet) in 1975.",
     "answers": [
      "met"
     ],
     "why": "in 1975 — прошлое: meet → *met*.",
     "wrong": [
      {
       "a": [
        "meet",
        "meets"
       ],
       "why": "Есть *in 1975* — нужно прошедшее время: met."
      },
      {
       "a": [
        "meeted"
       ],
       "why": "meet — неправильный глагол: *met*."
      }
     ],
     "other": "Нужна одна форма глагола meet.",
     "retry": {
      "q": "Our school ___ (open) in 1998.",
      "answers": [
       "opened"
      ],
      "why": "in 1998 — прошлое: open → *opened*.",
      "wrong": [
       {
        "a": [
         "open",
         "opens"
        ],
        "why": "Есть *in 1998* — нужно прошедшее время: opened."
       },
       {
        "a": [
         "openned"
        ],
        "why": "В open ударение на первом слоге — n не удваиваем: *opened*."
       }
      ],
      "other": "Нужна одна форма глагола open."
     }
    },
    {
     "q": "The film ___ (start) at six o'clock yesterday.",
     "answers": [
      "started"
     ],
     "why": "at six o'clock yesterday — прошлое: start → *started*.",
     "wrong": [
      {
       "a": [
        "start",
        "starts"
       ],
       "why": "Есть *yesterday* — нужно прошедшее время: started."
      }
     ],
     "other": "Нужна одна форма глагола start.",
     "retry": {
      "q": "I ___ (see) Kate at the bus stop at eight o'clock this morning.",
      "answers": [
       "saw"
      ],
      "why": "at eight o'clock this morning — это уже прошло: see → *saw*.",
      "wrong": [
       {
        "a": [
         "see",
         "sees"
        ],
        "why": "Восемь утра уже прошло — нужно прошедшее время: saw."
       },
       {
        "a": [
         "seed",
         "seen"
        ],
        "why": "see — неправильный глагол: в Past Simple *saw*."
       }
      ],
      "other": "Нужна одна форма глагола see."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Прошлое или «обычно»? Разложи по столбикам",
   "hint": "yesterday, last …, … ago, in + год — прошлое, Past Simple. every day, usually, often — то, что бывает всегда, Present Simple.",
   "items": [
    {
     "cols": [
      "Прошлое (Past Simple)",
      "Обычно (Present Simple)"
     ],
     "why": "yesterday, last month, three days ago, in 2019 — прошлое; every day, usually, often — обычно, регулярно.",
     "cards": [
      {
       "t": "yesterday",
       "c": 0,
       "why": "*yesterday* — «вчера»: прошлое."
      },
      {
       "t": "last month",
       "c": 0,
       "why": "*last month* — «в прошлом месяце»: прошлое."
      },
      {
       "t": "three days ago",
       "c": 0,
       "why": "*three days ago* — «три дня назад»: прошлое."
      },
      {
       "t": "in 2019",
       "c": 0,
       "why": "*in 2019* — год, который прошёл: прошлое."
      },
      {
       "t": "every day",
       "c": 1,
       "why": "*every day* — «каждый день»: так бывает регулярно, Present Simple."
      },
      {
       "t": "usually",
       "c": 1,
       "why": "*usually* — «обычно»: Present Simple."
      }
     ],
     "retry": {
      "cols": [
       "Прошлое (Past Simple)",
       "Обычно (Present Simple)"
      ],
      "why": "last night, an hour ago, yesterday morning, in 2015 — прошлое; every week, often — обычно, регулярно.",
      "cards": [
       {
        "t": "last night",
        "c": 0,
        "why": "*last night* — «вчера вечером»: прошлое."
       },
       {
        "t": "an hour ago",
        "c": 0,
        "why": "*an hour ago* — «час назад»: прошлое."
       },
       {
        "t": "yesterday morning",
        "c": 0,
        "why": "*yesterday morning* — «вчера утром»: прошлое."
       },
       {
        "t": "in 2015",
        "c": 0,
        "why": "*in 2015* — год, который прошёл: прошлое."
       },
       {
        "t": "every week",
        "c": 1,
        "why": "*every week* — «каждую неделю»: так бывает регулярно, Present Simple."
       },
       {
        "t": "often",
        "c": 1,
        "why": "*often* — «часто»: Present Simple."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Как вы познакомились?",
   "hint": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night.",
   "items": [
    {
     "names": [
      "Lucy",
      "Max"
     ],
     "scene": "Люси спрашивает Макса про его лучшего друга.",
     "lines": [
      {
       "who": 0,
       "t": "When did you meet Jack?"
      },
      {
       "who": 1,
       "t": "We ___ at summer camp.",
       "opts": [
        {
         "t": "met",
         "ok": true,
         "why": "Это было в прошлом: meet → *met*."
        },
        {
         "t": "meet",
         "why": "Речь о прошлом — нужно *met*."
        }
       ]
      },
      {
       "who": 1,
       "t": "It was four years ___.",
       "opts": [
        {
         "t": "ago",
         "ok": true,
         "why": "«Четыре года назад» — four years *ago*."
        },
        {
         "t": "before",
         "why": "«Назад» от сегодняшнего дня — *ago*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And do you still see him?"
      },
      {
       "who": 1,
       "t": "Yes! He came to my house ___ night.",
       "opts": [
        {
         "t": "last",
         "ok": true,
         "why": "«Вчера вечером» — *last night*."
        },
        {
         "t": "yesterday",
         "why": "Так не говорят: «вчера вечером / ночью» — *last night*."
        }
       ]
      },
      {
       "who": 1,
       "t": "We ___ video games until midnight.",
       "opts": [
        {
         "t": "played",
         "ok": true,
         "why": "Это было вчера вечером — прошлое: *played*."
        },
        {
         "t": "play",
         "why": "Это было вчера вечером — нужно прошедшее время: *played*."
        }
       ]
      }
     ],
     "retry": {
      "names": [
       "Ben",
       "Sophie"
      ],
      "scene": "Бен спрашивает Софи про её новых соседей.",
      "lines": [
       {
        "who": 0,
        "t": "When did your new neighbours move in?"
       },
       {
        "who": 1,
        "t": "They moved in ___ Monday.",
        "opts": [
         {
          "t": "last",
          "ok": true,
          "why": "«В прошлый понедельник» — *last Monday*, без предлога."
         },
         {
          "t": "in last",
          "why": "С last предлог не нужен: *last Monday*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And yesterday evening they ___ us to tea.",
        "opts": [
         {
          "t": "invited",
          "ok": true,
          "why": "yesterday evening — прошлое: *invited*."
         },
         {
          "t": "invite",
          "why": "Это было вчера — нужно прошедшее время: *invited*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Are they nice?"
       },
       {
        "who": 1,
        "t": "Very! Their daughter ___ to my school two weeks ago.",
        "opts": [
         {
          "t": "started",
          "ok": true,
          "why": "two weeks ago — прошлое: *started*."
         },
         {
          "t": "starts",
          "why": "Есть *two weeks ago* — нужно прошедшее время: started."
         }
        ]
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Это было в прошлом",
   "say": "Замени слова о времени на слова из скобок и поменяй глагол.",
   "hint": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night.",
   "items": [
    {
     "src": "Kate calls me every day. (yesterday)",
     "task": "Вместо every day — yesterday.",
     "answers": [
      "Kate called me yesterday.",
      "Yesterday Kate called me."
     ],
     "why": "yesterday — прошлое: *called*.",
     "wrong": [
      {
       "a": [
        "Kate calls me yesterday.",
        "Kate call me yesterday."
       ],
       "why": "Есть yesterday — нужно прошедшее время: Kate *called* me."
      }
     ],
     "other": "Поменяй every day на yesterday и calls на форму прошедшего времени.",
     "retry": {
      "src": "We visit our grandparents every Sunday. (last Sunday)",
      "task": "Вместо every Sunday — last Sunday.",
      "answers": [
       "We visited our grandparents last Sunday.",
       "Last Sunday we visited our grandparents."
      ],
      "why": "last Sunday — прошлое: *visited*.",
      "wrong": [
       {
        "a": [
         "We visit our grandparents last Sunday."
        ],
        "why": "Есть last Sunday — нужно прошедшее время: *visited*."
       },
       {
        "a": [
         "We visited our grandparents in last Sunday.",
         "We visited our grandparents on last Sunday."
        ],
        "why": "С last предлог не нужен: *last Sunday*."
       }
      ],
      "other": "Поменяй every Sunday на last Sunday и visit на форму прошедшего времени."
     }
    },
    {
     "src": "Ben goes to the gym every week. (two weeks ago)",
     "task": "Вместо every week — two weeks ago.",
     "answers": [
      "Ben went to the gym two weeks ago.",
      "Two weeks ago Ben went to the gym."
     ],
     "why": "two weeks ago — прошлое: go → *went*.",
     "wrong": [
      {
       "a": [
        "Ben goes to the gym two weeks ago.",
        "Ben goed to the gym two weeks ago."
       ],
       "why": "Есть two weeks ago — нужно прошедшее время, а go — неправильный: *went*."
      }
     ],
     "other": "Поменяй every week на two weeks ago и goes на форму прошедшего времени.",
     "retry": {
      "src": "My sister makes pancakes every morning. (yesterday morning)",
      "task": "Вместо every morning — yesterday morning.",
      "answers": [
       "My sister made pancakes yesterday morning.",
       "Yesterday morning my sister made pancakes."
      ],
      "why": "yesterday morning — прошлое: make → *made*.",
      "wrong": [
       {
        "a": [
         "My sister makes pancakes yesterday morning.",
         "My sister maked pancakes yesterday morning."
        ],
        "why": "Есть yesterday morning — нужно прошедшее время, а make — неправильный: *made*."
       }
      ],
      "other": "Поменяй every morning на yesterday morning и makes на форму прошедшего времени."
     }
    },
    {
     "src": "I see my cousins every summer. (in 2022)",
     "task": "Вместо every summer — in 2022.",
     "answers": [
      "I saw my cousins in 2022.",
      "In 2022 I saw my cousins."
     ],
     "why": "in 2022 — прошлое: see → *saw*.",
     "wrong": [
      {
       "a": [
        "I see my cousins in 2022.",
        "I seed my cousins in 2022."
       ],
       "why": "Есть in 2022 — нужно прошедшее время, а see — неправильный: *saw*."
      }
     ],
     "other": "Поменяй every summer на in 2022 и see на форму прошедшего времени.",
     "retry": {
      "src": "Our class goes on a trip every spring. (in 2023)",
      "task": "Вместо every spring — in 2023.",
      "answers": [
       "Our class went on a trip in 2023.",
       "In 2023 our class went on a trip."
      ],
      "why": "in 2023 — прошлое: go → *went*.",
      "wrong": [
       {
        "a": [
         "Our class goes on a trip in 2023.",
         "Our class goed on a trip in 2023."
        ],
        "why": "Есть in 2023 — нужно прошедшее время, а go — неправильный: *went*."
       }
      ],
      "other": "Поменяй every spring на in 2023 и goes на форму прошедшего времени."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Слова о времени ставим в конец (или в самое начало). «Назад» — ago после срока.",
   "items": [
    {
     "ru": "Мы познакомились три года назад.",
     "words": [
      "We",
      "met",
      "three",
      "years",
      "ago"
     ],
     "extra": [
      "before"
     ],
     "extraWhy": {
      "before": "«Назад» от сегодняшнего дня — *ago*, а не before."
     },
     "answer": "We met three years ago.",
     "alt": [
      "Three years ago we met."
     ],
     "why": "«Три года назад» — *three years ago*, ago после срока.",
     "wrong": [
      {
       "a": "We met ago three years",
       "why": "*ago* стоит *после* срока: three years ago."
      }
     ],
     "other": "Начни с We met …, а в конце — three years ago.",
     "retry": {
      "ru": "Кейт уехала час назад.",
      "words": [
       "Kate",
       "left",
       "an",
       "hour",
       "ago"
      ],
      "extra": [
       "before"
      ],
      "extraWhy": {
       "before": "«Назад» от сегодняшнего дня — *ago*, а не before."
      },
      "answer": "Kate left an hour ago.",
      "alt": [
       "An hour ago Kate left."
      ],
      "why": "«Час назад» — *an hour ago*, ago после срока.",
      "wrong": [
       {
        "a": "Kate left ago an hour",
        "why": "*ago* стоит *после* срока: an hour ago."
       }
      ],
      "other": "Начни с Kate left …, а в конце — an hour ago."
     }
    },
    {
     "ru": "Вчера вечером я позвонил Тому.",
     "words": [
      "I",
      "called",
      "Tom",
      "last",
      "night"
     ],
     "extra": [
      "yesterday"
     ],
     "extraWhy": {
      "yesterday": "«Вчера вечером» — *last night*, yesterday здесь лишнее."
     },
     "answer": "I called Tom last night.",
     "alt": [
      "Last night I called Tom."
     ],
     "why": "«Вчера вечером» — *last night*.",
     "wrong": [
      {
       "a": "I called last night Tom",
       "why": "Кому позвонил — сразу после глагола: called *Tom*, а время — в конце."
      }
     ],
     "other": "Начни с I called Tom …, а в конце — last night.",
     "retry": {
      "ru": "В прошлом году мы переехали в Лондон.",
      "words": [
       "We",
       "moved",
       "to",
       "London",
       "last",
       "year"
      ],
      "extra": [
       "in"
      ],
      "extraWhy": {
       "in": "С last предлог не нужен: *last year*."
      },
      "answer": "We moved to London last year.",
      "alt": [
       "Last year we moved to London."
      ],
      "why": "«В прошлом году» — *last year*, без предлога.",
      "wrong": [
       {
        "a": "We moved last year to London",
        "why": "Куда — сразу после глагола: moved *to London*, а время — в конце."
       }
      ],
      "other": "Начни с We moved to London …, а в конце — last year."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night.",
     "rows": [
      {
       "s": "I saw Mia two days ago.",
       "ok": true,
       "why": "two days ago + saw — верно.",
       "brief": "two days ago — верно."
      },
      {
       "s": "We met before three years.",
       "ok": false,
       "why": "«Три года назад» — *three years ago*: We met three years ago.",
       "brief": "Нужно three years ago."
      },
      {
       "s": "My parents got married in 2005.",
       "ok": true,
       "why": "in + год, got — верно.",
       "brief": "in 2005 — верно."
      },
      {
       "s": "Tom visits us last weekend.",
       "ok": false,
       "why": "Есть last weekend — нужно прошедшее время: Tom *visited* us.",
       "brief": "Нужно visited."
      },
      {
       "s": "I called you yesterday night.",
       "ok": false,
       "why": "«Вчера вечером» — *last night*: I called you last night.",
       "brief": "Нужно last night."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night.",
      "rows": [
       {
        "s": "Ben left an hour ago.",
        "ok": true,
        "why": "an hour ago + left — верно.",
        "brief": "an hour ago — верно."
       },
       {
        "s": "We moved here in last year.",
        "ok": false,
        "why": "С last предлог не нужен: We moved here *last year*.",
        "brief": "Нужно last year."
       },
       {
        "s": "Last night we watched a great film.",
        "ok": true,
        "why": "last night + watched — верно.",
        "brief": "last night — верно."
       },
       {
        "s": "Kate phones me yesterday.",
        "ok": false,
        "why": "Есть yesterday — нужно прошедшее время: Kate *phoned* me.",
        "brief": "Нужно phoned."
       },
       {
        "s": "Our school opened in 1990.",
        "ok": true,
        "why": "in + год, opened — верно.",
        "brief": "in 1990 — верно."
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
   "hint": "Действие закончилось в прошлом, сказано когда — Past Simple: yesterday, yesterday evening, last night / week, two days ago, in 2020. «Назад» — ago после срока; «вчера вечером/ночью» — last night.",
   "items": [
    {
     "s": "I called Sophie yesterday night.",
     "bad": 3,
     "fix": [
      "last"
     ],
     "why": "«Вчера вечером / ночью» — *last night*.",
     "wrong": [
      {
       "a": [
        "in",
        "at"
       ],
       "why": "Предлог тут не нужен: «вчера вечером» — *last night*."
      }
     ],
     "pick": {
      "1": "*called* — верно: прошлое.",
      "4": "*night* — на месте. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "We saw Ben at the cinema yesterday night.",
      "bad": 6,
      "fix": [
       "last"
      ],
      "why": "«Вчера вечером / ночью» — *last night*.",
      "wrong": [
       {
        "a": [
         "in",
         "at"
        ],
        "why": "Предлог тут не нужен: «вчера вечером» — *last night*."
       }
      ],
      "pick": {
       "1": "*saw* — верно: прошлое от see.",
       "7": "*night* — на месте. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "We moved here two years before.",
     "bad": 5,
     "fix": [
      "ago"
     ],
     "why": "«Два года назад» — two years *ago*.",
     "wrong": [
      {
       "a": [
        "last",
        "later"
       ],
       "why": "«Назад» — *ago*, после срока."
      }
     ],
     "pick": {
      "1": "*moved* — верно: прошлое.",
      "3": "*two* — верно: two years — срок."
     },
     "retry": {
      "s": "Tom left the party ten minutes before.",
      "bad": 6,
      "fix": [
       "ago"
      ],
      "why": "«Десять минут назад» — ten minutes *ago*.",
      "wrong": [
       {
        "a": [
         "last",
         "later"
        ],
        "why": "«Назад» — *ago*, после срока."
       }
      ],
      "pick": {
       "1": "*left* — верно: прошлое от leave.",
       "5": "*minutes* — верно: ten minutes — срок."
      }
     }
    },
    {
     "s": "Kate visit us last weekend.",
     "bad": 1,
     "fix": [
      "visited"
     ],
     "why": "Есть last weekend — нужно прошедшее время: *visited*.",
     "wrong": [
      {
       "a": [
        "visits",
        "visitted"
       ],
       "why": "Прошлое: visit + ed = *visited* (t не удваиваем)."
      }
     ],
     "pick": {
      "3": "*last* — верно: last weekend — «в прошлые выходные».",
      "2": "*us* — верно: «нас»."
     },
     "retry": {
      "s": "Yesterday morning I miss the bus.",
      "bad": 3,
      "fix": [
       "missed"
      ],
      "why": "Есть yesterday morning — нужно прошедшее время: *missed*.",
      "wrong": [
       {
        "a": [
         "misses",
         "mised"
        ],
        "why": "Прошлое: miss + ed = *missed*."
       }
      ],
      "pick": {
       "0": "*Yesterday* — верно: yesterday morning — «вчера утром».",
       "5": "*bus* — верно."
      }
     }
    }
   ]
  }
 ]
};
