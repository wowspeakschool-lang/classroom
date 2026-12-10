/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-present-perfect-continuous",
 "grade": 8,
 "group": "10+",
 "module": "Module 2 · Food & Shopping",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: how long? и видимый результат",
 "video": "10+/10+/Present Perfect Continuous + eco-helping activities/Webinar 10+ 02.10 Present Perfect Cont+eco helping activities.mp4",
 "memo": {
  "rule": "Present Perfect Continuous ({g:have/has} {b:been} V‑{o:ing}) — когда важно, *как долго* идёт действие, или когда видны *следы* того, что кто-то долго что-то делал.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*как долго*",
     "длится до сих пор:\n{b:for} + срок\n{o:since} + начало",
     "I{g:'ve been} wait{o:ing} {b:for} an hour.\nЯ жду уже час.\nShe{g:'s been} cook{o:ing} {o:since} ten.\nОна готовит с десяти."
    ],
    [
     "*вопрос*",
     "{p:How long} + have/has … been V‑ing?",
     "{p:How long} {g:have} you {g:been} wait{o:ing}?\nСколько ты уже ждёшь?"
    ],
    [
     "*следы*",
     "видно сейчас ← долго что-то делал",
     "Her eyes are red. She{g:'s been} cry{o:ing}.\nУ неё красные глаза. Она плакала."
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "I wait for an hour.",
    "good": "I've been waiting for an hour.",
    "why": "По-русски «жду уже час», но длится до сих пор → *have been* + V‑ing."
   },
   {
    "bad": "I am waiting since ten.",
    "good": "I have been waiting since ten.",
    "why": "С since / for — не am/is/are, а *have been*."
   },
   {
    "bad": "How long are you waiting?",
    "good": "How long have you been waiting?",
    "why": "How long + *have* you *been* + V‑ing?"
   }
  ],
  "remember": "По-русски часто настоящее время («жду уже час», «готовит с утра»), а по-английски — {g:have/has} {b:been} + V‑{o:ing}.",
  "note": "Следы: мокрые волосы, грязные руки, красные глаза → She's been swimming. He's been gardening. She's been crying.",
  "examples": [
   {
    "en": "We've been queuing for half an hour.",
    "ru": "Мы стоим в очереди уже полчаса."
   },
   {
    "en": "How long have you been learning to cook?",
    "ru": "Сколько ты уже учишься готовить?"
   },
   {
    "en": "His hands are dirty because he's been planting vegetables.",
    "ru": "У него грязные руки, потому что он сажал овощи."
   },
   {
    "en": "Mum's tired — she's been shopping all day.",
    "ru": "Мама устала: она весь день ходила по магазинам."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Почему так? Соедини след и причину",
   "hint": "То, что видно сейчас (мокрые волосы, красные глаза), — след долгого действия: has/have been + V-ing. Смотри и на то, о ком речь: her → she, his → he.",
   "items": [
    {
     "pairs": [
      {
       "l": "Her eyes are red.",
       "r": "She's been crying.",
       "why": "Красные глаза — след: *она плакала*."
      },
      {
       "l": "His hands are covered in flour.",
       "r": "He's been baking bread.",
       "why": "Руки в муке — след: *он пёк хлеб*."
      },
      {
       "l": "Your hair is wet.",
       "r": "You've been swimming.",
       "why": "Мокрые волосы — след: *ты плавал*."
      },
      {
       "l": "The kitchen smells of onions.",
       "r": "Dad's been frying onions.",
       "why": "Запах лука — след: *папа жарил лук*."
      },
      {
       "l": "They're out of breath.",
       "r": "They've been running.",
       "why": "Запыхались — след: *они бегали*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "His clothes are dirty.",
        "r": "He's been repairing his bike.",
        "why": "Грязная одежда — след: *он чинил велосипед*."
       },
       {
        "l": "The floor is wet.",
        "r": "Mum has been washing it.",
        "why": "Мокрый пол — след: *мама его мыла*."
       },
       {
        "l": "I'm really tired.",
        "r": "I've been working in the garden all day.",
        "why": "Устал — потому что *весь день работал в саду*."
       },
       {
        "l": "Your fingers are blue.",
        "r": "You've been eating blueberries.",
        "why": "Синие пальцы — след: *ты ел чернику*."
       },
       {
        "l": "They're very hungry.",
        "r": "They've been walking for hours.",
        "why": "Очень голодные — потому что *часами гуляли*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Длится до сих пор (for, since, how long) или видны следы → have/has been + V-ing. am/is/are + V-ing — только «прямо сейчас», без for/since.",
   "items": [
    {
     "q": "I ___ for the bus for twenty minutes!",
     "opts": [
      {
       "t": "have been waiting",
       "ok": true,
       "why": "Жду двадцать минут и до сих пор → *have been waiting*."
      },
      {
       "t": "am waiting",
       "why": "am waiting — «жду сейчас», но со сроком for twenty minutes нужно *have been waiting*."
      },
      {
       "t": "wait",
       "why": "wait — «жду обычно, всегда». Про «жду уже 20 минут» — *have been waiting*."
      }
     ],
     "retry": {
      "q": "We ___ in the queue since nine o'clock.",
      "opts": [
       {
        "t": "have been standing",
        "ok": true,
        "why": "Стоим с девяти и до сих пор → *have been standing*."
       },
       {
        "t": "are standing",
        "why": "are standing — «стоим сейчас», но с since нужно *have been standing*."
       },
       {
        "t": "stand",
        "why": "stand — «стоим обычно». Про «стоим с девяти» — *have been standing*."
       }
      ]
     }
    },
    {
     "q": "How long ___ learning English?",
     "opts": [
      {
       "t": "have you been",
       "ok": true,
       "why": "How long + *have you been* + V-ing?"
      },
      {
       "t": "are you",
       "why": "По-русски «сколько ты учишь», но вопрос «как долго до сих пор» — *have you been* learning."
      },
      {
       "t": "do you",
       "why": "do you — вопрос про «обычно». Про «сколько уже» — *have you been* learning."
      }
     ],
     "retry": {
      "q": "How long ___ working at the bakery?",
      "opts": [
       {
        "t": "has your mum been",
        "ok": true,
        "why": "How long + *has your mum been* + V-ing?"
       },
       {
        "t": "is your mum",
        "why": "По-русски «сколько твоя мама работает», но «как долго до сих пор» — *has your mum been* working."
       },
       {
        "t": "does your mum",
        "why": "does — вопрос про «обычно». Про «сколько уже» — *has your mum been* working."
       }
      ]
     }
    },
    {
     "q": "Your shoes are muddy! ___ in the garden?",
     "opts": [
      {
       "t": "Have you been playing",
       "ok": true,
       "why": "Грязные ботинки — след долгого действия → *Have you been playing*?"
      },
      {
       "t": "Are you playing",
       "why": "Are you playing — «играешь прямо сейчас». А ты уже дома, видны только следы: *Have you been playing*?"
      },
      {
       "t": "Do you play",
       "why": "Do you play — «играешь обычно?». Про следы — *Have you been playing*?"
      }
     ],
     "retry": {
      "q": "Why is your face so red? ___?",
      "opts": [
       {
        "t": "Have you been running",
        "ok": true,
        "why": "Красное лицо — след долгого действия → *Have you been running*?"
       },
       {
        "t": "Are you running",
        "why": "Are you running — «бежишь прямо сейчас». А видны только следы: *Have you been running*?"
       },
       {
        "t": "Do you run",
        "why": "Do you run — «бегаешь обычно?». Про следы — *Have you been running*?"
       }
      ]
     }
    },
    {
     "q": "She has been cooking ___ two hours.",
     "opts": [
      {
       "t": "for",
       "ok": true,
       "why": "two hours — срок → *for*."
      },
      {
       "t": "since",
       "why": "since — перед началом (since two o'clock). two hours — срок → *for*."
      },
      {
       "t": "ago",
       "why": "ago — «назад», с Past Simple. Срок до сих пор — *for two hours*."
      }
     ],
     "retry": {
      "q": "They have been shopping ___ ten o'clock.",
      "opts": [
       {
        "t": "since",
        "ok": true,
        "why": "ten o'clock — момент начала → *since*."
       },
       {
        "t": "for",
        "why": "for — перед сроком (for an hour). ten o'clock — начало → *since*."
       },
       {
        "t": "ago",
        "why": "ago — «назад», с Past Simple. С какого времени — *since ten o'clock*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Очередь в пекарню",
   "hint": "How long have you been…? — for + срок, since + начало. Сейчас видны следы → have been + V-ing.",
   "items": [
    {
     "names": [
      "Jess",
      "Ryan"
     ],
     "scene": "Джесс встречает Райана в длинной очереди за свежим хлебом.",
     "lines": [
      {
       "who": 0,
       "t": "Hi, Ryan! How long ___ been standing here?",
       "opts": [
        {
         "t": "have you",
         "ok": true,
         "why": "How long + *have you* been…?"
        },
        {
         "t": "are you",
         "why": "are + been не бывает: How long *have you* been…?"
        },
        {
         "t": "you have",
         "why": "В вопросе have ставим перед you: How long *have you* been…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "I've been waiting ___ twenty minutes! The queue is moving really slowly.",
       "opts": [
        {
         "t": "for",
         "ok": true,
         "why": "twenty minutes — срок → *for*."
        },
        {
         "t": "since",
         "why": "since — перед началом (since ten o'clock). Срок → *for*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Why are you so out of breath?"
      },
      {
       "who": 1,
       "t": "I ___ all the way from the station — I didn't want to miss the fresh bread!",
       "opts": [
        {
         "t": "have been running",
         "ok": true,
         "why": "Запыхался — след: *have been running*."
        },
        {
         "t": "am running",
         "why": "am running — «бегу сейчас». Он стоит в очереди, а одышка — след: *have been running*."
        },
        {
         "t": "run",
         "why": "run — «бегаю обычно». Про след — *have been running*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha! Well, they've been baking ___ six o'clock, so there's lots of bread.",
       "opts": [
        {
         "t": "since",
         "ok": true,
         "why": "six o'clock — момент начала → *since*."
        },
        {
         "t": "for",
         "why": "for — перед сроком (for three hours). six o'clock — начало → *since*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great — I can smell it from here!"
      }
     ],
     "why": "How long have you been…? — for twenty minutes; одышка — след: I have been running; since six o'clock.",
     "retry": {
      "names": [
       "Amy",
       "Josh"
      ],
      "scene": "Эми приходит к Джошу и видит, что у него грязные руки.",
      "lines": [
       {
        "who": 0,
        "t": "Josh, your hands are so dirty! What ___?",
        "opts": [
         {
          "t": "have you been doing",
          "ok": true,
          "why": "Грязные руки — след: *What have you been doing?*"
         },
         {
          "t": "are you doing",
          "why": "are you doing — «что делаешь прямо сейчас». А видны следы: *What have you been doing?*"
         },
         {
          "t": "do you do",
          "why": "do you do — «чем занимаешься обычно». Про следы — *What have you been doing?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "I've been ___ tomatoes with my grandad.",
        "opts": [
         {
          "t": "planting",
          "ok": true,
          "why": "После been — V-ing: *planting*."
         },
         {
          "t": "plant",
          "why": "После been нужна форма с -ing: *planting*."
         },
         {
          "t": "planted",
          "why": "planted — третья форма. После been — *planting*."
         }
        ]
       },
       {
        "who": 0,
        "t": "How long have you been working in the garden?"
       },
       {
        "who": 1,
        "t": "___ two o'clock. We grow all our own vegetables!",
        "opts": [
         {
          "t": "Since",
          "ok": true,
          "why": "two o'clock — момент начала → *since*."
         },
         {
          "t": "For",
          "why": "for — перед сроком (for two hours). two o'clock — начало → *since*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Your grandad looks really tired."
       },
       {
        "who": 1,
        "t": "He's been digging ___ hours!",
        "opts": [
         {
          "t": "for",
          "ok": true,
          "why": "hours — срок → *for hours*."
         },
         {
          "t": "since",
          "why": "since — перед началом (since lunch). hours — срок → *for*."
         }
        ]
       }
      ],
      "why": "Следы → What have you been doing? I've been planting; since two o'clock; for hours."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "В скобках — глагол. Можно писать полностью (has been snowing) или сокращённо ('s been snowing).",
   "hint": "Длится до сих пор (for, since, how long) или видны следы → have/has been + V-ing. В вопросе: How long + have/has + кто + been + V-ing?",
   "items": [
    {
     "q": "Look at the snow! It ___ (snow) since last night.",
     "answers": [
      "has been snowing",
      "'s been snowing"
     ],
     "why": "С ночи и до сих пор → *has been snowing* (it → has).",
     "wrong": [
      {
       "a": [
        "is snowing"
       ],
       "why": "is snowing — «идёт сейчас», но since «с ночи и до сих пор» требует *has been snowing*."
      },
      {
       "a": [
        "snows"
       ],
       "why": "snows — «обычно идёт». Про «с ночи до сих пор» — *has been snowing*."
      },
      {
       "a": [
        "have been snowing"
       ],
       "why": "it → *has*, а не have."
      }
     ],
     "other": "Нужно has been + V-ing.",
     "retry": {
      "q": "My little brother ___ (sleep) for ten hours!",
      "answers": [
       "has been sleeping",
       "'s been sleeping"
      ],
      "why": "Спит десять часов и до сих пор → *has been sleeping*.",
      "wrong": [
       {
        "a": [
         "is sleeping"
        ],
        "why": "is sleeping — «спит сейчас», но со сроком for ten hours нужно *has been sleeping*."
       },
       {
        "a": [
         "sleeps"
        ],
        "why": "sleeps — «обычно спит». Про «спит уже 10 часов» — *has been sleeping*."
       },
       {
        "a": [
         "have been sleeping"
        ],
        "why": "My little brother — he → *has*."
       }
      ],
      "other": "Нужно has been + V-ing."
     }
    },
    {
     "q": "How long ___ (you / learn) to cook?",
     "answers": [
      "have you been learning"
     ],
     "why": "How long + *have you been learning*?",
     "wrong": [
      {
       "a": [
        "are you learning"
       ],
       "why": "По-русски «сколько ты учишься», но «как долго до сих пор» — *have you been learning*."
      },
      {
       "a": [
        "do you learn"
       ],
       "why": "do you learn — про «обычно». Про «сколько уже» — *have you been learning*."
      },
      {
       "a": [
        "you have been learning"
       ],
       "why": "В вопросе have ставим перед you: *have you been learning*."
      }
     ],
     "other": "Порядок: have + you + been + learning.",
     "retry": {
      "q": "How long ___ (Kate / work) at the supermarket?",
      "answers": [
       "has Kate been working"
      ],
      "why": "How long + *has Kate been working*?",
      "wrong": [
       {
        "a": [
         "is Kate working"
        ],
        "why": "По-русски «сколько Кейт работает», но «как долго до сих пор» — *has Kate been working*."
       },
       {
        "a": [
         "does Kate work"
        ],
        "why": "does — про «обычно». Про «сколько уже» — *has Kate been working*."
       },
       {
        "a": [
         "Kate has been working"
        ],
        "why": "В вопросе has ставим перед Kate: *has Kate been working*."
       },
       {
        "a": [
         "have Kate been working"
        ],
        "why": "Kate — she → *has*."
       }
      ],
      "other": "Порядок: has + Kate + been + working."
     }
    },
    {
     "q": "Ben is covered in paint. He ___ (paint) the fence.",
     "answers": [
      "has been painting",
      "'s been painting"
     ],
     "why": "Бен весь в краске — след: *has been painting*.",
     "wrong": [
      {
       "a": [
        "is painting"
       ],
       "why": "is painting — «красит прямо сейчас». А мы видим следы: *has been painting*."
      },
      {
       "a": [
        "paints"
       ],
       "why": "paints — «красит обычно». Про след — *has been painting*."
      },
      {
       "a": [
        "have been painting"
       ],
       "why": "He → *has*."
      }
     ],
     "other": "Нужно has been + V-ing.",
     "retry": {
      "q": "The children are very dirty. They ___ (play) football in the rain.",
      "answers": [
       "have been playing",
       "'ve been playing"
      ],
      "why": "Дети грязные — след: *have been playing*.",
      "wrong": [
       {
        "a": [
         "are playing"
        ],
        "why": "are playing — «играют прямо сейчас». А мы видим следы: *have been playing*."
       },
       {
        "a": [
         "play"
        ],
        "why": "play — «играют обычно». Про след — *have been playing*."
       },
       {
        "a": [
         "has been playing"
        ],
        "why": "They → *have*."
       }
      ],
      "other": "Нужно have been + V-ing."
     }
    },
    {
     "q": "I'm so tired! I ___ (clean) the kitchen since lunch.",
     "answers": [
      "have been cleaning",
      "'ve been cleaning"
     ],
     "why": "Убираю с обеда — устал: *have been cleaning*.",
     "wrong": [
      {
       "a": [
        "am cleaning"
       ],
       "why": "am cleaning — «убираю сейчас», но с since нужно *have been cleaning*."
      },
      {
       "a": [
        "clean"
       ],
       "why": "clean — «убираю обычно». Про «с обеда» — *have been cleaning*."
      },
      {
       "a": [
        "has been cleaning"
       ],
       "why": "I → *have*."
      }
     ],
     "other": "Нужно have been + V-ing.",
     "retry": {
      "q": "We're really hungry. We ___ (walk) for three hours.",
      "answers": [
       "have been walking",
       "'ve been walking"
      ],
      "why": "Гуляем три часа — проголодались: *have been walking*.",
      "wrong": [
       {
        "a": [
         "are walking"
        ],
        "why": "are walking — «гуляем сейчас», но со сроком for three hours нужно *have been walking*."
       },
       {
        "a": [
         "walk"
        ],
        "why": "walk — «гуляем обычно». Про «три часа» — *have been walking*."
       },
       {
        "a": [
         "has been walking"
        ],
        "why": "We → *have*."
       }
      ],
      "other": "Нужно have been + V-ing."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Как долго или следы?",
   "say": "Разложи предложения по столбикам.",
   "hint": "Есть for, since или how long → важно, как долго. Сначала описано то, что видно сейчас (мокрый, грязный, устал), → это следы.",
   "items": [
    {
     "cols": [
      "Как долго",
      "Видны следы"
     ],
     "why": "for / since / how long — «как долго»; красные глаза, грязная одежда, мокрый пол — «следы».",
     "cards": [
      {
       "t": "I've been waiting for an hour.",
       "c": 0,
       "why": "*for an hour* — важно, сколько длится."
      },
      {
       "t": "Her eyes are red — she's been crying.",
       "c": 1,
       "why": "Красные глаза — след того, что она плакала."
      },
      {
       "t": "How long have you been living here?",
       "c": 0,
       "why": "*How long* — вопрос «как долго»."
      },
      {
       "t": "His clothes are dirty — he's been repairing his car.",
       "c": 1,
       "why": "Грязная одежда — след того, что он чинил машину."
      },
      {
       "t": "We've been cooking since five o'clock.",
       "c": 0,
       "why": "*since five o'clock* — важно, с какого времени."
      },
      {
       "t": "The floor is wet — Mum has been washing it.",
       "c": 1,
       "why": "Мокрый пол — след того, что мама его мыла."
      }
     ],
     "retry": {
      "cols": [
       "Как долго",
       "Видны следы"
      ],
      "why": "for / since / how long — «как долго»; мука на руках, усталость, мокрые волосы — «следы».",
      "cards": [
       {
        "t": "She has been working here since 2022.",
        "c": 0,
        "why": "*since 2022* — важно, с какого времени."
       },
       {
        "t": "Dad's hands are covered in flour — he's been baking.",
        "c": 1,
        "why": "Руки в муке — след того, что папа пёк."
       },
       {
        "t": "How long has it been raining?",
        "c": 0,
        "why": "*How long* — вопрос «как долго»."
       },
       {
        "t": "I'm exhausted — I've been shopping all day.",
        "c": 1,
        "why": "Очень устал — след того, что весь день ходил по магазинам."
       },
       {
        "t": "They've been talking for two hours.",
        "c": 0,
        "why": "*for two hours* — важно, сколько длится."
       },
       {
        "t": "Your hair is wet — you've been swimming.",
        "c": 1,
        "why": "Мокрые волосы — след того, что ты плавал."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь одно предложение",
   "hint": "Начал(и) и до сих пор делает → have/has been + V-ing. for + срок, since + начало. Вопрос: How long + have/has + кто + been + V-ing?",
   "items": [
    {
     "src": "Kate started baking at nine o'clock. She is still baking. (since)",
     "task": "Одно предложение со словом из скобок.",
     "answers": [
      "Kate has been baking since nine o'clock.",
      "Kate's been baking since nine o'clock.",
      "Kate has been baking since nine.",
      "Kate's been baking since nine."
     ],
     "why": "Начала в девять и печёт до сих пор → *has been baking since nine o'clock*.",
     "wrong": [
      {
       "a": [
        "Kate is baking since nine o'clock.",
        "Kate is baking since nine."
       ],
       "why": "С since — не is + V-ing, а *has been baking*."
      },
      {
       "a": [
        "Kate has been baking for nine o'clock.",
        "Kate has been baking for nine."
       ],
       "why": "nine o'clock — момент начала → *since*."
      }
     ],
     "other": "Начни с Kate has been baking … и добавь since.",
     "retry": {
      "src": "We started waiting for the bus at four o'clock. We are still waiting. (since)",
      "task": "Одно предложение со словом из скобок.",
      "answers": [
       "We have been waiting for the bus since four o'clock.",
       "We've been waiting for the bus since four o'clock.",
       "We have been waiting for the bus since four.",
       "We've been waiting for the bus since four."
      ],
      "why": "Начали в четыре и ждём до сих пор → *have been waiting … since four o'clock*.",
      "wrong": [
       {
        "a": [
         "We are waiting for the bus since four o'clock.",
         "We are waiting for the bus since four."
        ],
        "why": "С since — не are + V-ing, а *have been waiting*."
       },
       {
        "a": [
         "We have been waiting for the bus for four o'clock.",
         "We have been waiting for the bus for four."
        ],
        "why": "four o'clock — момент начала → *since*."
       }
      ],
      "other": "Начни с We have been waiting for the bus … и добавь since."
     }
    },
    {
     "src": "Tom started playing the guitar two hours ago. He is still playing. (for)",
     "task": "Одно предложение со словом из скобок.",
     "answers": [
      "Tom has been playing the guitar for two hours.",
      "Tom's been playing the guitar for two hours."
     ],
     "why": "Играет два часа и до сих пор → *has been playing … for two hours*.",
     "wrong": [
      {
       "a": [
        "Tom is playing the guitar for two hours."
       ],
       "why": "С for — не is + V-ing, а *has been playing*."
      },
      {
       "a": [
        "Tom has been playing the guitar since two hours."
       ],
       "why": "two hours — срок → *for*."
      }
     ],
     "other": "Начни с Tom has been playing the guitar … и добавь for.",
     "retry": {
      "src": "The girls started shopping three hours ago. They are still shopping. (for)",
      "task": "Одно предложение со словом из скобок.",
      "answers": [
       "The girls have been shopping for three hours."
      ],
      "why": "Ходят по магазинам три часа и до сих пор → *have been shopping for three hours*.",
      "wrong": [
       {
        "a": [
         "The girls are shopping for three hours."
        ],
        "why": "С for — не are + V-ing, а *have been shopping*."
       },
       {
        "a": [
         "The girls have been shopping since three hours."
        ],
        "why": "three hours — срок → *for*."
       },
       {
        "a": [
         "The girls has been shopping for three hours."
        ],
        "why": "The girls — they → *have*."
       }
      ],
      "other": "Начни с The girls have been shopping … и добавь for."
     }
    },
    {
     "src": "Your friend is waiting for you. Ask: «Сколько ты уже ждёшь?»",
     "task": "Начни с How long.",
     "answers": [
      "How long have you been waiting?"
     ],
     "why": "How long + *have you been* + waiting?",
     "wrong": [
      {
       "a": [
        "How long are you waiting?"
       ],
       "why": "По-русски «сколько ждёшь», но вопрос «как долго до сих пор» — *have you been waiting*."
      },
      {
       "a": [
        "How long you have been waiting?"
       ],
       "why": "В вопросе have ставим перед you: How long *have you* been waiting?"
      }
     ],
     "other": "How long + have + you + been + waiting?",
     "retry": {
      "src": "Sam is cooking. Ask: «Сколько Сэм уже готовит?»",
      "task": "Начни с How long.",
      "answers": [
       "How long has Sam been cooking?"
      ],
      "why": "How long + *has Sam been* + cooking?",
      "wrong": [
       {
        "a": [
         "How long is Sam cooking?"
        ],
        "why": "По-русски «сколько готовит», но вопрос «как долго до сих пор» — *has Sam been cooking*."
       },
       {
        "a": [
         "How long Sam has been cooking?"
        ],
        "why": "В вопросе has ставим перед Sam: How long *has Sam* been cooking?"
       },
       {
        "a": [
         "How long have Sam been cooking?"
        ],
        "why": "Sam — he → *has*."
       }
      ],
      "other": "How long + has + Sam + been + cooking?"
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вопрос «как долго?»: How long + have/has + кто + been + V-ing? am/is/are здесь не бывает.",
   "items": [
    {
     "q": "Три вопроса составлены правильно, один — с ошибкой. Какой лишний?",
     "why": "Нужно How long *have you been* waiting? Остальные — по формуле.",
     "cards": [
      {
       "t": "How long are you waiting?",
       "ok": true,
       "why": "Ошибка: «сколько уже ждёшь» — *How long have you been waiting?*"
      },
      {
       "t": "How long have you been waiting?",
       "why": "Верно: How long + have you been + V-ing."
      },
      {
       "t": "How long has she been cooking?",
       "why": "Верно: she → has; has she been cooking."
      },
      {
       "t": "How long have they been shopping?",
       "why": "Верно: they → have; have they been shopping."
      }
     ],
     "retry": {
      "q": "Три вопроса составлены правильно, один — с ошибкой. Какой лишний?",
      "why": "Нужно How long *has he been* working? Остальные — по формуле.",
      "cards": [
       {
        "t": "How long does he been working?",
        "ok": true,
        "why": "Ошибка: does + been не бывает — *How long has he been working?*"
       },
       {
        "t": "How long has it been raining?",
        "why": "Верно: it → has; has it been raining."
       },
       {
        "t": "How long have we been walking?",
        "why": "Верно: we → have; have we been walking."
       },
       {
        "t": "How long have you been living here?",
        "why": "Верно: How long + have you been + V-ing."
       }
      ]
     }
    },
    {
     "q": "Три предложения про то, что видно сейчас (следы). Одно — про то, как долго. Какое лишнее?",
     "why": "for two hours — это «как долго». Остальные три — следы: видно сейчас.",
     "cards": [
      {
       "t": "We've been talking for two hours.",
       "ok": true,
       "why": "Здесь нет следа — важно, *как долго* (for two hours)."
      },
      {
       "t": "Her eyes are red — she's been crying.",
       "why": "След: красные глаза."
      },
      {
       "t": "His hands are dirty — he's been gardening.",
       "why": "След: грязные руки."
      },
      {
       "t": "You're out of breath — you've been running.",
       "why": "След: одышка."
      }
     ],
     "retry": {
      "q": "Три предложения про то, как долго. Одно — про следы. Какое лишнее?",
      "why": "Мука на руках — след. Остальные три — «как долго» (since, for, how long).",
      "cards": [
       {
        "t": "Your hands are covered in flour — you've been baking.",
        "ok": true,
        "why": "Здесь важен *след*: руки в муке."
       },
       {
        "t": "I've been waiting since ten o'clock.",
        "why": "Как долго: since ten o'clock."
       },
       {
        "t": "She has been reading for an hour.",
        "why": "Как долго: for an hour."
       },
       {
        "t": "How long have they been playing?",
        "why": "Как долго: How long…?"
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
   "hint": "С for / since / how long — have/has been + V-ing, а не am/is/are. for + срок, since + начало.",
   "items": [
    {
     "s": "I am waiting for you since six o'clock!",
     "bad": 1,
     "fix": [
      "have been"
     ],
     "why": "С since «и до сих пор» — *have been* waiting.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "Не хватает been: *have been* waiting."
      }
     ],
     "retry": {
      "s": "She is working at the café for two years.",
      "bad": 1,
      "fix": [
       "has been"
      ],
      "why": "С for «и до сих пор» — *has been* working.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "Не хватает been: *has been* working."
       }
      ]
     }
    },
    {
     "s": "We have been walking since three hours.",
     "bad": 4,
     "fix": [
      "for"
     ],
     "why": "three hours — срок → *for*.",
     "wrong": [
      {
       "a": [
        "ago"
       ],
       "why": "ago — «назад», с Past Simple. Срок до сих пор — *for*."
      }
     ],
     "retry": {
      "s": "He has been studying for eight o'clock.",
      "bad": 4,
      "fix": [
       "since"
      ],
      "why": "eight o'clock — момент начала → *since*.",
      "wrong": [
       {
        "a": [
         "ago"
        ],
        "why": "ago — «назад», с Past Simple. С какого времени — *since*."
       }
      ]
     }
    },
    {
     "s": "How long are you been learning Spanish?",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "How long + *have* you been + V-ing?",
     "wrong": [
      {
       "a": [
        "do",
        "did"
       ],
       "why": "do / did + been не бывает. Нужно *have*: How long have you been learning…?"
      }
     ],
     "retry": {
      "s": "How long is Tom been playing tennis?",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "How long + *has* Tom been + V-ing?",
      "wrong": [
       {
        "a": [
         "does",
         "have"
        ],
        "why": "Tom — he → *has*: How long has Tom been playing…? (does + been не бывает.)"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос: How long + have/has + кто + been + V-ing? След: что видно + because + кто + has/have been + V-ing. Одно слово лишнее.",
   "items": [
    {
     "ru": "Сколько вы уже ждёте?",
     "words": [
      "How",
      "long",
      "have",
      "you",
      "been",
      "waiting"
     ],
     "extra": [
      "are"
     ],
     "extraWhy": {
      "are": "are + been не бывает: How long *have* you been waiting?"
     },
     "answer": "How long have you been waiting?",
     "why": "How long + have + you + been + waiting?",
     "wrong": [
      {
       "a": "How long you have been waiting",
       "why": "В вопросе have ставим перед you: How long *have you*…?"
      }
     ],
     "other": "Начни с How long have…",
     "retry": {
      "ru": "Сколько твоя сестра уже работает в магазине?",
      "words": [
       "How",
       "long",
       "has",
       "your",
       "sister",
       "been",
       "working",
       "at",
       "the",
       "shop"
      ],
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "is + been не бывает: How long *has* your sister been working?"
      },
      "answer": "How long has your sister been working at the shop?",
      "why": "How long + has + your sister + been + working + at the shop?",
      "wrong": [
       {
        "a": "How long your sister has been working at the shop",
        "why": "В вопросе has ставим перед your sister: How long *has your sister*…?"
       }
      ],
      "other": "Начни с How long has your sister…"
     }
    },
    {
     "ru": "У него грязные руки, потому что он чинил велосипед.",
     "words": [
      "His",
      "hands",
      "are",
      "dirty",
      "because",
      "he",
      "has",
      "been",
      "repairing",
      "his",
      "bike"
     ],
     "extra": [
      "is"
     ],
     "extraWhy": {
      "is": "Он сейчас не чинит — видны только следы. Нужно *has been* repairing."
     },
     "answer": "His hands are dirty because he has been repairing his bike.",
     "why": "Что видно (His hands are dirty) + because + he has been repairing his bike.",
     "wrong": [
      {
       "a": "He has been repairing his bike because his hands are dirty",
       "why": "Наоборот: руки грязные, *потому что* он чинил велосипед."
      }
     ],
     "other": "Начни с His hands are dirty because…",
     "retry": {
      "ru": "У неё красные глаза, потому что она плакала.",
      "words": [
       "Her",
       "eyes",
       "are",
       "red",
       "because",
       "she",
       "has",
       "been",
       "crying"
      ],
      "extra": [
       "is"
      ],
      "extraWhy": {
       "is": "Она сейчас не плачет — видны только следы. Нужно *has been* crying."
      },
      "answer": "Her eyes are red because she has been crying.",
      "why": "Что видно (Her eyes are red) + because + she has been crying.",
      "wrong": [
       {
        "a": "She has been crying because her eyes are red",
        "why": "Наоборот: глаза красные, *потому что* она плакала."
       }
      ],
      "other": "Начни с Her eyes are red because…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "С for / since / how long и про следы — have/has been + V-ing. for + срок, since + начало.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Длится до сих пор или видны следы → have/has been + V-ing.",
     "rows": [
      {
       "s": "We've been queuing for half an hour.",
       "ok": true,
       "why": "Стоим полчаса и до сих пор: have been + V-ing + for. Всё верно.",
       "brief": "have been + for."
      },
      {
       "s": "She is cooking since eight o'clock.",
       "ok": false,
       "why": "С since — *has been* cooking: She has been cooking since eight o'clock.",
       "brief": "Нужно has been cooking."
      },
      {
       "s": "How long have you been learning French?",
       "ok": true,
       "why": "How long + have you been + V-ing — всё верно.",
       "brief": "How long have you been…?"
      },
      {
       "s": "I am waiting here for twenty minutes.",
       "ok": false,
       "why": "Со сроком for «и до сих пор» — *have been* waiting.",
       "brief": "Нужно have been waiting."
      },
      {
       "s": "Your face is red — you've been running.",
       "ok": true,
       "why": "Красное лицо — след: you have been running. Всё верно.",
       "brief": "След → have been + V-ing."
      },
      {
       "s": "They have been playing chess since two hours.",
       "ok": false,
       "why": "two hours — срок → *for* two hours.",
       "brief": "Нужно for."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Длится до сих пор или видны следы → have/has been + V-ing.",
      "rows": [
       {
        "s": "Grandma has been knitting since lunch.",
        "ok": true,
        "why": "Вяжет с обеда и до сих пор: has been + V-ing + since. Всё верно.",
        "brief": "has been + since."
       },
       {
        "s": "How long are you living in this town?",
        "ok": false,
        "why": "«Как долго до сих пор» — How long *have you been living* in this town?",
        "brief": "Нужно have you been living."
       },
       {
        "s": "His shirt is dirty — he's been painting the fence.",
        "ok": true,
        "why": "Грязная рубашка — след: he has been painting. Всё верно.",
        "brief": "След → has been + V-ing."
       },
       {
        "s": "It is raining for three days.",
        "ok": false,
        "why": "Со сроком for «и до сих пор» — It *has been* raining for three days.",
        "brief": "Нужно has been raining."
       },
       {
        "s": "We've been cleaning the house for two hours.",
        "ok": true,
        "why": "have been + V-ing + for — всё верно.",
        "brief": "have been + for."
       },
       {
        "s": "He has been sleeping for ten o'clock.",
        "ok": false,
        "why": "ten o'clock — момент начала → *since* ten o'clock.",
        "brief": "Нужно since."
       }
      ]
     }
    }
   ]
  }
 ]
};
