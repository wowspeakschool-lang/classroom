/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-present-perfect-continuous",
 "grade": 9,
 "group": "10+",
 "module": "Module 1 · Celebrations",
 "topic": "Present Perfect Continuous",
 "title": "Present Perfect Continuous: how long? и следы действия",
 "video": "10+/10+/Present Perfect Continuous + eco-helping activities/Webinar 10+ 02.10 Present Perfect Cont+eco helping activities.mp4",
 "memo": {
  "rule": "Present Perfect Continuous ({g:have / has} {b:been} V{o:‑ing}) — когда важно, *как долго* идёт действие (началось в прошлом и идёт до сих пор), или когда видны *следы* долгого действия.",
  "table": {
   "head": [
    "",
    "Когда",
    "Пример"
   ],
   "rows": [
    [
     "*как долго*",
     "началось раньше и идёт сейчас:\n{p:for} + сколько\n{p:since} + с какого момента",
     "We{g:'ve} {b:been} plann{o:ing} it {p:for} a month.\nМы планируем это уже месяц.\nShe{g:'s} {b:been} danc{o:ing} {p:since} eight.\nОна танцует с восьми."
    ],
    [
     "*вопрос*",
     "{p:How long} + have / has … been V‑ing?",
     "{p:How long} {g:have} you {b:been} wait{o:ing}?\nСколько ты уже ждёшь?"
    ],
    [
     "*следы*",
     "сейчас видно ← долго что-то делал (может, уже закончил)",
     "Your hands are covered in flour. {g:Have} you {b:been} bak{o:ing}?\nУ тебя руки в муке. Ты пёк?"
    ]
   ]
  },
  "tables": [
   {
    "title": "for или since?",
    "head": [
     "",
     "Что после",
     "Пример"
    ],
    "rows": [
     [
      "{p:for}",
      "*сколько* времени: срок",
      "for two hours, for a week,\nfor ages\nдва часа, неделю, целую вечность"
     ],
     [
      "{p:since}",
      "*с какого* момента: начало",
      "since Monday, since ten o'clock,\nsince 2024\nс понедельника, с десяти, с 2024 года"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "I am waiting for the bus since nine.",
    "good": "I have been waiting for the bus since nine.",
    "why": "С since / for — не am / is / are, а *have been* + V‑ing."
   },
   {
    "bad": "We've been dancing since two hours.",
    "good": "We've been dancing for two hours.",
    "why": "Срок (two hours) — *for*; since — только с начала: since two o'clock."
   },
   {
    "bad": "How long are you learning English?",
    "good": "How long have you been learning English?",
    "why": "How long + *have / has* … *been* + V‑ing?"
   }
  ],
  "remember": "По-русски — настоящее время («жду уже час», «танцует с восьми»), а по-английски — {g:have / has} {b:been} + V{o:‑ing}.",
  "note": "Следы: красные глаза → She's been crying. Мокрые волосы → He's been swimming. Руки в краске → They've been painting.",
  "examples": [
   {
    "en": "We've been preparing for the festival for three weeks.",
    "ru": "Мы готовимся к фестивалю уже три недели."
   },
   {
    "en": "The band has been playing since eight o'clock.",
    "ru": "Группа играет с восьми часов."
   },
   {
    "en": "How long have you been waiting for the parade?",
    "ru": "Сколько ты уже ждёшь парада?"
   },
   {
    "en": "Mum's tired because she's been cooking all day.",
    "ru": "Мама устала, потому что весь день готовила."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "Действие идёт до сих пор и важно, *как долго* (for, since, how long), — *have / has been + V-ing*. *for* + срок, *since* + начало. Видишь след долгого действия — тоже *have / has been + V-ing*.",
   "items": [
    {
     "q": "The guests are hungry. They ___ for the bride and groom for over an hour.",
     "opts": [
      {
       "t": "have been waiting",
       "ok": true,
       "why": "Ждут уже больше часа и до сих пор — *have been waiting*. По-русски «ждут», а по-английски Present Perfect Continuous."
      },
      {
       "t": "are waiting",
       "why": "С *for over an hour* (сколько уже длится) не ставят am / is / are + V-ing. Нужно *have been waiting*."
      },
      {
       "t": "wait",
       "why": "*wait* — «ждут обычно, вообще». А здесь — ждут уже час, до сих пор: *have been waiting*."
      }
     ],
     "retry": {
      "q": "Mum ___ in the kitchen since six o'clock — the Christmas dinner is almost ready.",
      "opts": [
       {
        "t": "has been working",
        "ok": true,
        "why": "Работает с шести и до сих пор — *has been working*."
       },
       {
        "t": "is working",
        "why": "С *since six o'clock* (с какого момента) не ставят am / is / are + V-ing. Нужно *has been working*."
       },
       {
        "t": "works",
        "why": "*works* — «работает обычно». А здесь — с шести часов и до сих пор: *has been working*."
       }
      ]
     }
    },
    {
     "q": "We've been decorating the hall ___ two hours.",
     "opts": [
      {
       "t": "for",
       "ok": true,
       "why": "*two hours* — сколько времени (срок), поэтому *for*."
      },
      {
       "t": "since",
       "why": "*since* — «с» какого-то момента: since ten o'clock. А two hours — срок, нужно *for*."
      },
      {
       "t": "ago",
       "why": "*ago* — «тому назад», оно бывает с Past Simple: two hours ago. Здесь «уже два часа» — *for*."
      }
     ],
     "retry": {
      "q": "The band has been playing ___ eight o'clock.",
      "opts": [
       {
        "t": "since",
        "ok": true,
        "why": "*eight o'clock* — момент, с которого всё началось, поэтому *since*."
       },
       {
        "t": "for",
        "why": "*for* — сколько времени: for two hours. А eight o'clock — начало, нужно *since*."
       },
       {
        "t": "ago",
        "why": "*ago* — «тому назад», оно бывает с Past Simple. Здесь «с восьми часов» — *since*."
       }
      ]
     }
    },
    {
     "q": "You're out of breath! ___?",
     "opts": [
      {
       "t": "Have you been running",
       "ok": true,
       "why": "Запыхался — это след долгого действия: *Have you been running?* — «Ты бегал?»"
      },
      {
       "t": "Do you run",
       "why": "*Do you run?* — «Ты (вообще) бегаешь?» А мы видим след и спрашиваем, что человек делал: *Have you been running?*"
      },
      {
       "t": "Have you been run",
       "why": "После *been* — глагол с -ing: *running*."
      }
     ],
     "retry": {
      "q": "Your eyes are red! ___?",
      "opts": [
       {
        "t": "Have you been crying",
        "ok": true,
        "why": "Красные глаза — след долгого действия: *Have you been crying?* — «Ты плакал(-а)?»"
       },
       {
        "t": "Do you cry",
        "why": "*Do you cry?* — «Ты (вообще) плачешь?» А мы видим след и спрашиваем, что было: *Have you been crying?*"
       },
       {
        "t": "Have you been cry",
        "why": "После *been* — глагол с -ing: *crying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Почему так? Соедини след и причину",
   "say": "Нажми на след слева, потом — на причину справа.",
   "hint": "Что видно сейчас — след. Чем человек долго занимался, чтобы так вышло? *have / has been + V-ing*.",
   "items": [
    {
     "pairs": [
      {
       "l": "Mum's hands are covered in flour.",
       "r": "She's been baking pies.",
       "why": "Мука на руках — мама пекла пироги."
      },
      {
       "l": "Tom's clothes are wet.",
       "r": "He's been playing in the rain.",
       "why": "Мокрая одежда — Том играл под дождём."
      },
      {
       "l": "Kate's feet hurt.",
       "r": "She's been dancing all night.",
       "why": "Болят ноги — Кейт танцевала всю ночь."
      },
      {
       "l": "Dad smells of smoke.",
       "r": "He's been making a bonfire.",
       "why": "Пахнет дымом — папа разводил костёр."
      },
      {
       "l": "Jack's fingers are covered in glue.",
       "r": "He's been making cards.",
       "why": "Клей на пальцах — Джек делал открытки."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "The kitchen smells of chocolate.",
        "r": "Grandma's been making a cake.",
        "why": "На кухне пахнет шоколадом — бабушка пекла торт."
       },
       {
        "l": "Ann's eyes are red.",
        "r": "She's been crying.",
        "why": "Красные глаза — Энн плакала."
       },
       {
        "l": "The boys are out of breath.",
        "r": "They've been running.",
        "why": "Запыхались — мальчики бегали."
       },
       {
        "l": "Sam's hands are dirty.",
        "r": "He's been working in the garden.",
        "why": "Грязные руки — Сэм работал в саду."
       },
       {
        "l": "The table is covered in paper.",
        "r": "We've been wrapping presents.",
        "why": "Стол весь в бумаге — мы заворачивали подарки."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "В скобках — глагол. Можно писать полностью (have been waiting) или сокращённо ('ve been waiting).",
   "hint": "Действие идёт до сих пор и есть *for / since / how long* — *have / has been + V-ing*. Виден след долгого действия — тоже. Вопрос: How long + *have / has* + кто + *been + V-ing*?",
   "items": [
    {
     "q": "We ___ (wait) for the parade for forty minutes and it still hasn't started!",
     "answers": [
      "have been waiting",
      "'ve been waiting"
     ],
     "why": "Ждём уже сорок минут и до сих пор — *have been waiting*.",
     "wrong": [
      {
       "a": [
        "are waiting"
       ],
       "why": "С *for forty minutes* (сколько уже длится) нельзя am / is / are + V-ing. Нужно *have been waiting*."
      },
      {
       "a": [
        "wait"
       ],
       "why": "*wait* — «ждём обычно». А здесь — уже сорок минут: *have been waiting*."
      },
      {
       "a": [
        "waited"
       ],
       "why": "*waited* — ждали и закончили. А парад ещё не начался — ждём до сих пор: *have been waiting*."
      }
     ],
     "other": "Нужно *have been* + глагол с -ing.",
     "retry": {
      "q": "The children ___ (play) in the garden since lunch, and they don't want to come in.",
      "answers": [
       "have been playing",
       "'ve been playing"
      ],
      "why": "Играют с обеда и до сих пор — *have been playing*.",
      "wrong": [
       {
        "a": [
         "are playing"
        ],
        "why": "С *since lunch* (с какого момента) нельзя am / is / are + V-ing. Нужно *have been playing*."
       },
       {
        "a": [
         "play"
        ],
        "why": "*play* — «играют обычно». А здесь — с обеда до сих пор: *have been playing*."
       },
       {
        "a": [
         "has been playing"
        ],
        "why": "The children — это they, поэтому *have*."
       }
      ],
      "other": "Нужно *have been* + глагол с -ing."
     }
    },
    {
     "q": "Grandma looks tired. She ___ (cook) for the family party all day.",
     "answers": [
      "has been cooking",
      "'s been cooking"
     ],
     "why": "Бабушка устала — это след: весь день готовила. *has been cooking*.",
     "wrong": [
      {
       "a": [
        "cooks"
       ],
       "why": "*cooks* — «готовит обычно». А здесь — след долгого действия: *has been cooking*."
      },
      {
       "a": [
        "have been cooking"
       ],
       "why": "She → *has*, а не have."
      }
     ],
     "other": "Нужно *has been* + глагол с -ing.",
     "retry": {
      "q": "Leo's face is red because he ___ (dance) for hours.",
      "answers": [
       "has been dancing",
       "'s been dancing"
      ],
      "why": "Красное лицо — след: танцевал несколько часов. *has been dancing*.",
      "wrong": [
       {
        "a": [
         "is dancing"
        ],
        "why": "С *for hours* нельзя am / is / are + V-ing. Нужно *has been dancing*."
       },
       {
        "a": [
         "dances"
        ],
        "why": "*dances* — «танцует обычно». А здесь — след долгого действия: *has been dancing*."
       },
       {
        "a": [
         "has been danceing",
         "'s been danceing"
        ],
        "why": "У dance немое e перед -ing убирается: *dancing*."
       }
      ],
      "other": "Нужно *has been* + глагол с -ing."
     }
    },
    {
     "q": "I ___ (learn) to play the guitar since I was ten.",
     "answers": [
      "have been learning",
      "'ve been learning"
     ],
     "why": "Учусь с десяти лет и до сих пор — *have been learning*.",
     "wrong": [
      {
       "a": [
        "am learning"
       ],
       "why": "С *since* нельзя am / is / are + V-ing. Нужно *have been learning*."
      },
      {
       "a": [
        "learn"
       ],
       "why": "*learn* — «учусь вообще». А здесь — с десяти лет до сих пор: *have been learning*."
      },
      {
       "a": [
        "have been learn",
        "'ve been learn"
       ],
       "why": "После *been* — глагол с -ing: *learning*."
      }
     ],
     "other": "Нужно *have been* + глагол с -ing.",
     "retry": {
      "q": "My parents ___ (plan) their anniversary trip since January.",
      "answers": [
       "have been planning",
       "'ve been planning"
      ],
      "why": "Планируют с января и до сих пор — *have been planning*.",
      "wrong": [
       {
        "a": [
         "are planning"
        ],
        "why": "С *since January* нельзя am / is / are + V-ing. Нужно *have been planning*."
       },
       {
        "a": [
         "plan"
        ],
        "why": "*plan* — «планируют обычно». А здесь — с января до сих пор: *have been planning*."
       },
       {
        "a": [
         "have been planing",
         "'ve been planing"
        ],
        "why": "plan — короткий глагол, *n* удваивается: *planning*."
       }
      ],
      "other": "Нужно *have been* + глагол с -ing."
     }
    },
    {
     "q": "How long ___ (you / prepare) for the school festival?",
     "answers": [
      "have you been preparing"
     ],
     "why": "How long + *have* you *been* + V-ing?",
     "wrong": [
      {
       "a": [
        "are you preparing"
       ],
       "why": "How long спрашивает, сколько уже длится, — нужно *have you been preparing*, а не are you."
      },
      {
       "a": [
        "do you prepare"
       ],
       "why": "*do you prepare* — «готовишься обычно». А спрашиваем, сколько уже длится: *have you been preparing*."
      },
      {
       "a": [
        "you have been preparing"
       ],
       "why": "В вопросе *have* — перед you: *have you been preparing*."
      }
     ],
     "other": "Вопрос: How long + *have / has* + кто + *been* + V-ing?",
     "retry": {
      "q": "How long ___ (Kate / sing) in the school choir?",
      "answers": [
       "has Kate been singing"
      ],
      "why": "How long + *has* Kate *been* + V-ing?",
      "wrong": [
       {
        "a": [
         "is Kate singing"
        ],
        "why": "How long спрашивает, сколько уже длится, — нужно *has Kate been singing*, а не is Kate."
       },
       {
        "a": [
         "does Kate sing"
        ],
        "why": "*does Kate sing* — «поёт обычно». А спрашиваем, сколько уже длится: *has Kate been singing*."
       },
       {
        "a": [
         "Kate has been singing"
        ],
        "why": "В вопросе *has* — перед Kate: *has Kate been singing*."
       },
       {
        "a": [
         "have Kate been singing"
        ],
        "why": "Kate = she → *has*."
       }
      ],
      "other": "Вопрос: How long + *have / has* + кто + *been* + V-ing?"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "for или since?",
   "say": "Разложи по столбикам: что идёт после for, а что — после since?",
   "hint": "*for* — сколько времени (срок: two hours, a week). *since* — с какого момента (начало: Monday, ten o'clock, 2024).",
   "items": [
    {
     "cols": [
      "for",
      "since"
     ],
     "cards": [
      {
       "t": "two hours",
       "c": 0,
       "why": "Сколько времени — срок: *for* two hours."
      },
      {
       "t": "a week",
       "c": 0,
       "why": "Сколько времени — срок: *for* a week."
      },
      {
       "t": "ages",
       "c": 0,
       "why": "«Целую вечность» — срок: *for* ages."
      },
      {
       "t": "three days",
       "c": 0,
       "why": "Сколько времени — срок: *for* three days."
      },
      {
       "t": "Monday",
       "c": 1,
       "why": "С какого момента — начало: *since* Monday."
      },
      {
       "t": "ten o'clock",
       "c": 1,
       "why": "С какого момента — начало: *since* ten o'clock."
      },
      {
       "t": "my birthday",
       "c": 1,
       "why": "С какого момента — начало: *since* my birthday."
      },
      {
       "t": "last summer",
       "c": 1,
       "why": "С какого момента — начало: *since* last summer."
      }
     ],
     "why": "for + срок: two hours, a week, ages, three days. since + начало: Monday, ten o'clock, my birthday, last summer.",
     "retry": {
      "cols": [
       "for",
       "since"
      ],
      "cards": [
       {
        "t": "an hour",
        "c": 0,
        "why": "Сколько времени — срок: *for* an hour."
       },
       {
        "t": "a long time",
        "c": 0,
        "why": "Сколько времени — срок: *for* a long time."
       },
       {
        "t": "twenty minutes",
        "c": 0,
        "why": "Сколько времени — срок: *for* twenty minutes."
       },
       {
        "t": "years",
        "c": 0,
        "why": "Сколько времени — срок: *for* years."
       },
       {
        "t": "this morning",
        "c": 1,
        "why": "С какого момента — начало: *since* this morning."
       },
       {
        "t": "2024",
        "c": 1,
        "why": "С какого момента — начало: *since* 2024."
       },
       {
        "t": "Christmas",
        "c": 1,
        "why": "С какого момента — начало: *since* Christmas."
       },
       {
        "t": "the beginning of May",
        "c": 1,
        "why": "С какого момента — начало: *since* the beginning of May."
       }
      ],
      "why": "for + срок: an hour, a long time, twenty minutes, years. since + начало: this morning, 2024, Christmas, the beginning of May."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Сюрприз для папы",
   "say": "Выбери подходящую форму в каждой реплике.",
   "hint": "Сколько уже длится (for, since) или виден след — *have / has been + V-ing*. am / is / are + V-ing с for и since не бывает.",
   "items": [
    {
     "names": [
      "Jack",
      "Emma"
     ],
     "scene": "Джек приходит домой. Его сестра Эмма сидит на полу среди коробок и бумаги.",
     "lines": [
      {
       "who": 0,
       "t": "Wow, the floor is covered in paper! What ___?",
       "opts": [
        {
         "t": "have you been doing",
         "ok": true,
         "why": "Видим следы и спрашиваем, чем человек занимался: *What have you been doing?*"
        },
        {
         "t": "do you do",
         "why": "*What do you do?* — «Кем ты работаешь / чем занимаешься вообще». А тут спрашиваем про следы: *have you been doing*."
        },
        {
         "t": "has you been doing",
         "why": "С you нужно *have*: *have you been doing*."
        }
       ]
      },
      {
       "who": 1,
       "t": "I ___ presents for Dad's birthday party since lunch.",
       "opts": [
        {
         "t": "have been wrapping",
         "ok": true,
         "why": "С обеда и до сих пор — *have been wrapping*."
        },
        {
         "t": "am wrapping",
         "why": "С *since lunch* нельзя am / is / are + V-ing: *have been wrapping*."
        },
        {
         "t": "wrap",
         "why": "*wrap* — «заворачиваю обычно». А здесь — с обеда до сих пор: *have been wrapping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Cool! And why are Mum's eyes red?"
      },
      {
       "who": 1,
       "t": "Don't worry — she ___ onions for the salad!",
       "opts": [
        {
         "t": "has been chopping",
         "ok": true,
         "why": "Красные глаза — след: резала лук. *has been chopping* (p удваивается)."
        },
        {
         "t": "has been choping",
         "why": "chop — короткий глагол, *p* удваивается: *chopping*."
        },
        {
         "t": "have been chopping",
         "why": "She → *has*, а не have."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! And where's Dad?"
      },
      {
       "who": 1,
       "t": "At work. He ___ there since eight, so he doesn't know anything!",
       "opts": [
        {
         "t": "has been working",
         "ok": true,
         "why": "С восьми и до сих пор — *has been working*."
        },
        {
         "t": "is working",
         "why": "С *since eight* нельзя am / is / are + V-ing: *has been working*."
        },
        {
         "t": "works",
         "why": "*works* — «работает вообще». А здесь — с восьми до сих пор: *has been working*."
        }
       ]
      }
     ],
     "why": "Следы — *What have you been doing?*, *she has been chopping*. С since — *have been wrapping*, *has been working*.",
     "retry": {
      "names": [
       "Ben",
       "Lucy"
      ],
      "scene": "Бен встречает Люси после школьной ярмарки.",
      "lines": [
       {
        "who": 0,
        "t": "Lucy, you look exhausted! What ___?",
        "opts": [
         {
          "t": "have you been doing",
          "ok": true,
          "why": "Видим, что человек устал, и спрашиваем, чем он занимался: *What have you been doing?*"
         },
         {
          "t": "do you do",
          "why": "*What do you do?* — «чем занимаешься вообще». А тут спрашиваем про следы: *have you been doing*."
         },
         {
          "t": "has you been doing",
          "why": "С you нужно *have*: *have you been doing*."
         }
        ]
       },
       {
        "who": 1,
        "t": "I ___ at the school fair since ten o'clock this morning!",
        "opts": [
         {
          "t": "have been helping",
          "ok": true,
          "why": "С десяти утра и до сих пор — *have been helping*."
         },
         {
          "t": "am helping",
          "why": "С *since ten o'clock* нельзя am / is / are + V-ing: *have been helping*."
         },
         {
          "t": "help",
          "why": "*help* — «помогаю обычно». А здесь — с утра до сих пор: *have been helping*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And why are your hands all green?"
       },
       {
        "who": 1,
        "t": "I ___ faces at the face-painting stand for hours!",
        "opts": [
         {
          "t": "have been painting",
          "ok": true,
          "why": "Зелёные руки — след: несколько часов раскрашивала лица. *have been painting*."
         },
         {
          "t": "have been paint",
          "why": "После *been* — глагол с -ing: *painting*."
         },
         {
          "t": "has been painting",
          "why": "С I нужно *have*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Is Tom still there?"
       },
       {
        "who": 1,
        "t": "Yes, he ___ cakes for two hours. Let's take him some lemonade!",
        "opts": [
         {
          "t": "has been selling",
          "ok": true,
          "why": "Продаёт уже два часа и до сих пор — *has been selling*."
         },
         {
          "t": "is selling",
          "why": "С *for two hours* нельзя am / is / are + V-ing: *has been selling*."
         },
         {
          "t": "sells",
          "why": "*sells* — «продаёт обычно». А здесь — уже два часа: *has been selling*."
         }
        ]
       }
      ],
      "why": "Следы — *What have you been doing?*, *I have been painting*. С for / since — *have been helping*, *has been selling*."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь одно предложение",
   "hint": "Началось в прошлом и идёт сейчас: *have / has been + V-ing* + *for* (сколько) или *since* (с какого момента). Вопрос: How long + *have / has* + кто + *been + V-ing*?",
   "items": [
    {
     "src": "Dad started cooking at nine. He is still cooking.",
     "task": "Составь одно предложение с since.",
     "answers": [
      "Dad has been cooking since nine.",
      "Dad's been cooking since nine.",
      "Dad has been cooking since nine o'clock.",
      "Dad's been cooking since nine o'clock."
     ],
     "why": "Начал в девять и готовит до сих пор: *has been cooking since nine*.",
     "wrong": [
      {
       "a": [
        "Dad is cooking since nine.",
        "Dad is cooking since nine o'clock."
       ],
       "why": "С since нельзя is + V-ing: *has been cooking*."
      },
      {
       "a": [
        "Dad has been cooking for nine.",
        "Dad has been cooking for nine o'clock."
       ],
       "why": "nine — момент начала, поэтому *since*, а не for."
      }
     ],
     "other": "Начни так: Dad has been cooking since …",
     "retry": {
      "src": "The children started dancing at seven. They are still dancing.",
      "task": "Составь одно предложение с since.",
      "answers": [
       "The children have been dancing since seven.",
       "The children have been dancing since seven o'clock."
      ],
      "why": "Начали в семь и танцуют до сих пор: *have been dancing since seven*.",
      "wrong": [
       {
        "a": [
         "The children are dancing since seven.",
         "The children are dancing since seven o'clock."
        ],
        "why": "С since нельзя are + V-ing: *have been dancing*."
       },
       {
        "a": [
         "The children have been dancing for seven.",
         "The children have been dancing for seven o'clock."
        ],
        "why": "seven — момент начала, поэтому *since*, а не for."
       },
       {
        "a": [
         "The children has been dancing since seven."
        ],
        "why": "The children — это they, поэтому *have*."
       }
      ],
      "other": "Начни так: The children have been dancing since …"
     }
    },
    {
     "src": "We started planning the wedding three months ago. We are still planning it.",
     "task": "Составь одно предложение с for.",
     "answers": [
      "We have been planning the wedding for three months.",
      "We've been planning the wedding for three months."
     ],
     "why": "Три месяца и до сих пор: *have been planning … for three months*.",
     "wrong": [
      {
       "a": [
        "We have been planning the wedding since three months.",
        "We've been planning the wedding since three months."
       ],
       "why": "three months — срок, поэтому *for*. since — только с момента начала."
      },
      {
       "a": [
        "We are planning the wedding for three months."
       ],
       "why": "Чтобы сказать, сколько уже длится, нужно *have been planning*, а не are planning."
      },
      {
       "a": [
        "We have been planning the wedding for three months ago.",
        "We've been planning the wedding for three months ago."
       ],
       "why": "*ago* здесь лишнее: for three months — «уже три месяца»."
      }
     ],
     "other": "Начни так: We have been planning the wedding for …",
     "retry": {
      "src": "I started learning this song two weeks ago. I am still learning it.",
      "task": "Составь одно предложение с for.",
      "answers": [
       "I have been learning this song for two weeks.",
       "I've been learning this song for two weeks."
      ],
      "why": "Две недели и до сих пор: *have been learning … for two weeks*.",
      "wrong": [
       {
        "a": [
         "I have been learning this song since two weeks.",
         "I've been learning this song since two weeks."
        ],
        "why": "two weeks — срок, поэтому *for*. since — только с момента начала."
       },
       {
        "a": [
         "I am learning this song for two weeks."
        ],
        "why": "Чтобы сказать, сколько уже длится, нужно *have been learning*, а не am learning."
       },
       {
        "a": [
         "I have been learning this song for two weeks ago.",
         "I've been learning this song for two weeks ago."
        ],
        "why": "*ago* здесь лишнее: for two weeks — «уже две недели»."
       }
      ],
      "other": "Начни так: I have been learning this song for …"
     }
    },
    {
     "src": "Ann has been decorating the Christmas tree for an hour.",
     "task": "Спроси, сколько уже длится (How long), — без for an hour.",
     "answers": [
      "How long has Ann been decorating the Christmas tree?"
     ],
     "why": "How long + *has* Ann *been* + V-ing?",
     "wrong": [
      {
       "a": [
        "How long is Ann decorating the Christmas tree?"
       ],
       "why": "Спрашиваем, сколько уже длится, — нужно *has Ann been decorating*."
      },
      {
       "a": [
        "How long Ann has been decorating the Christmas tree?"
       ],
       "why": "После How long — сразу *has*, потом Ann."
      },
      {
       "a": [
        "How long has Ann been decorating the Christmas tree for an hour?"
       ],
       "why": "for an hour — это ответ, его в вопросе нет."
      }
     ],
     "other": "Начни так: How long has Ann been …?",
     "retry": {
      "src": "The guests have been dancing for two hours.",
      "task": "Спроси, сколько уже длится (How long), — без for two hours.",
      "answers": [
       "How long have the guests been dancing?"
      ],
      "why": "How long + *have* the guests *been* + V-ing?",
      "wrong": [
       {
        "a": [
         "How long are the guests dancing?"
        ],
        "why": "Спрашиваем, сколько уже длится, — нужно *have the guests been dancing*."
       },
       {
        "a": [
         "How long the guests have been dancing?"
        ],
        "why": "После How long — сразу *have*, потом the guests."
       },
       {
        "a": [
         "How long have the guests been dancing for two hours?"
        ],
        "why": "for two hours — это ответ, его в вопросе нет."
       }
      ],
      "other": "Начни так: How long have the guests been …?"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "С *for / since / how long* (идёт до сих пор) — *have / has been + V-ing*, а не am / is / are. *for* + срок, *since* + начало. След долгого действия — тоже *have / has been + V-ing*.",
   "items": [
    {
     "q": "Правильно ли употреблено время и for / since?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "I'm waiting for you since five o'clock!",
       "ok": false,
       "why": "С since нельзя am / is / are + V-ing: *I've been waiting for you since five o'clock!*",
       "brief": "since → I've been waiting."
      },
      {
       "s": "Your hands are all sticky — have you been eating sweets?",
       "ok": true,
       "why": "Всё верно: липкие руки — след, спрашиваем *have you been eating*.",
       "brief": "След → have you been + V-ing."
      },
      {
       "s": "We've been preparing for the festival for a week.",
       "ok": true,
       "why": "Всё верно: неделю и до сих пор — *have been preparing for a week*.",
       "brief": "for + срок — верно."
      },
      {
       "s": "How long are you learning to dance?",
       "ok": false,
       "why": "Сколько уже длится — *How long have you been learning to dance?*",
       "brief": "How long have you been learning…?"
      },
      {
       "s": "She has been singing in the choir since three years.",
       "ok": false,
       "why": "three years — срок, нужно *for*: *for three years*.",
       "brief": "срок → for."
      }
     ],
     "why": "for / since / how long + идёт до сих пор — *have / has been + V-ing*; for + срок, since + начало; след — тоже have / has been + V-ing.",
     "retry": {
      "q": "Правильно ли употреблено время и for / since?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "We are decorating the hall since ten o'clock.",
        "ok": false,
        "why": "С since нельзя are + V-ing: *We have been decorating the hall since ten o'clock.*",
        "brief": "since → have been decorating."
       },
       {
        "s": "Dad's shirt is covered in paint — he's been painting the fence.",
        "ok": true,
        "why": "Всё верно: краска на рубашке — след, *he's been painting*.",
        "brief": "След → has been + V-ing."
       },
       {
        "s": "Mum has been making costumes for the carnival for two days.",
        "ok": true,
        "why": "Всё верно: два дня и до сих пор — *has been making … for two days*.",
        "brief": "for + срок — верно."
       },
       {
        "s": "How long is Tom playing the drums?",
        "ok": false,
        "why": "Сколько уже длится — *How long has Tom been playing the drums?*",
        "brief": "How long has Tom been playing…?"
       },
       {
        "s": "They've been dancing for midnight.",
        "ok": false,
        "why": "midnight — момент начала, нужно *since*: *since midnight*.",
        "brief": "начало → since."
       }
      ],
      "why": "for / since / how long + идёт до сих пор — *have / has been + V-ing*; for + срок, since + начало; след — тоже have / has been + V-ing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Проверь: *for* — срок, *since* — начало; *has* — для he / she / it; в Present Perfect Continuous нет am / is / are.",
   "items": [
    {
     "s": "We have been waiting for the bride for twelve o'clock.",
     "bad": 7,
     "fix": [
      "since"
     ],
     "why": "twelve o'clock — момент начала, поэтому *since*.",
     "wrong": [
      {
       "a": [
        "ago"
       ],
       "why": "*ago* бывает с Past Simple. «С двенадцати часов» — *since*."
      }
     ],
     "retry": {
      "s": "The DJ has been playing music since three hours.",
      "bad": 6,
      "fix": [
       "for"
      ],
      "why": "three hours — срок, поэтому *for*.",
      "wrong": [
       {
        "a": [
         "ago"
        ],
        "why": "*ago* бывает с Past Simple. «Уже три часа» — *for*."
       }
      ]
     }
    },
    {
     "s": "Mum's hands are covered in flour — she is been baking bread.",
     "bad": 8,
     "fix": [
      "has"
     ],
     "why": "Present Perfect Continuous: she *has been* baking.",
     "wrong": [
      {
       "a": [
        "have"
       ],
       "why": "She → *has*, а не have."
      }
     ],
     "retry": {
      "s": "Jack is out of breath — he have been running.",
      "bad": 7,
      "fix": [
       "has"
      ],
      "why": "He → *has been running*.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Present Perfect Continuous строится с *has*, а не с is: he *has been running*."
       }
      ]
     }
    },
    {
     "s": "How long are you been learning to dance?",
     "bad": 2,
     "fix": [
      "have"
     ],
     "why": "How long + *have* you *been* + V-ing?",
     "wrong": [
      {
       "a": [
        "do"
       ],
       "why": "Нужна форма *have you been learning*, а не do."
      }
     ],
     "retry": {
      "s": "How long is she been working on the costumes?",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "How long + *has* she *been* + V-ing?",
      "wrong": [
       {
        "a": [
         "does"
        ],
        "why": "Нужна форма *has she been working*, а не does."
       },
       {
        "a": [
         "have"
        ],
        "why": "She → *has*, а не have."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "*for* — срок (сколько времени), *since* — начало (с какого момента). След должен подходить к тому, что человек долго делал.",
   "items": [
    {
     "q": "Что НЕ ставится после for?",
     "cards": [
      {
       "t": "Monday",
       "ok": true,
       "why": "Monday — момент начала: *since Monday*, а не for."
      },
      {
       "t": "two days",
       "why": "Срок — *for two days*."
      },
      {
       "t": "ages",
       "why": "Срок — *for ages* («целую вечность»)."
      },
      {
       "t": "an hour",
       "why": "Срок — *for an hour*."
      },
      {
       "t": "a long time",
       "why": "Срок — *for a long time*."
      }
     ],
     "why": "После for — срок; Monday — начало, оно идёт после since.",
     "retry": {
      "q": "Что НЕ ставится после since?",
      "cards": [
       {
        "t": "three weeks",
        "ok": true,
        "why": "three weeks — срок: *for three weeks*, а не since."
       },
       {
        "t": "last year",
        "why": "Начало — *since last year*."
       },
       {
        "t": "eight o'clock",
        "why": "Начало — *since eight o'clock*."
       },
       {
        "t": "my birthday",
        "why": "Начало — *since my birthday*."
       },
       {
        "t": "Tuesday",
        "why": "Начало — *since Tuesday*."
       }
      ],
      "why": "После since — момент начала; three weeks — срок, он идёт после for."
     }
    },
    {
     "q": "Ann has been baking all morning. Что НЕ может быть следом этого?",
     "cards": [
      {
       "t": "Her hair is wet.",
       "ok": true,
       "why": "Мокрые волосы — след плавания или дождя, а не выпечки."
      },
      {
       "t": "Her hands are covered in flour.",
       "why": "Мука на руках — понятный след выпечки."
      },
      {
       "t": "The kitchen smells of cakes.",
       "why": "Запах пирогов — понятный след выпечки."
      },
      {
       "t": "She looks tired.",
       "why": "Всё утро пекла — неудивительно, что устала."
      },
      {
       "t": "There are pies on the table.",
       "why": "Пироги на столе — результат её работы."
      }
     ],
     "why": "She's been baking → мука, запах, пироги, усталость. Мокрые волосы — от другого.",
     "retry": {
      "q": "Tom has been swimming. Что НЕ может быть следом этого?",
      "cards": [
       {
        "t": "His hands are covered in paint.",
        "ok": true,
        "why": "Краска на руках — след рисования или покраски, а не плавания."
       },
       {
        "t": "His hair is wet.",
        "why": "Мокрые волосы — понятный след плавания."
       },
       {
        "t": "His towel is wet.",
        "why": "Мокрое полотенце — понятный след плавания."
       },
       {
        "t": "He's very hungry.",
        "why": "После плавания часто хочется есть — подходит."
       },
       {
        "t": "His eyes are a bit red.",
        "why": "От воды в бассейне глаза краснеют — подходит."
       }
      ],
      "why": "He's been swimming → мокрые волосы и полотенце, голод, красные глаза. Краска — от другого."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Кто + *have / has been* + V-ing + остальное + *for / since* … В вопросе *Have / Has* — впереди. Одно слово лишнее.",
   "items": [
    {
     "ru": "Мы ждём такси уже двадцать минут.",
     "words": [
      "we",
      "have",
      "been",
      "waiting",
      "for",
      "the",
      "taxi",
      "for",
      "twenty",
      "minutes"
     ],
     "extra": [
      "since"
     ],
     "answer": "We have been waiting for the taxi for twenty minutes.",
     "why": "Двадцать минут и до сих пор: *have been waiting … for twenty minutes*.",
     "extraWhy": {
      "since": "twenty minutes — срок, нужно *for*, а не since."
     },
     "other": "Начни с We have been waiting …",
     "retry": {
      "ru": "Они танцуют с девяти часов.",
      "words": [
       "they",
       "have",
       "been",
       "dancing",
       "since",
       "nine",
       "o'clock"
      ],
      "extra": [
       "for"
      ],
      "answer": "They have been dancing since nine o'clock.",
      "why": "С девяти и до сих пор: *have been dancing since nine o'clock*.",
      "extraWhy": {
       "for": "nine o'clock — момент начала, нужно *since*, а не for."
      },
      "other": "Начни с They have been dancing …"
     }
    },
    {
     "ru": "У тебя все руки в краске! Ты рисовал плакаты для праздника?",
     "words": [
      "have",
      "you",
      "been",
      "painting",
      "posters",
      "for",
      "the",
      "party"
     ],
     "extra": [
      "did"
     ],
     "answer": "Have you been painting posters for the party?",
     "why": "Краска на руках — след: *Have you been painting…?*",
     "extraWhy": {
      "did": "did нужно для Past Simple, а с been + -ing оно не сочетается: *Have you been painting…?*"
     },
     "other": "Начни с Have you been …",
     "retry": {
      "ru": "Ты весь мокрый! Ты плавал в озере?",
      "words": [
       "have",
       "you",
       "been",
       "swimming",
       "in",
       "the",
       "lake"
      ],
      "extra": [
       "were"
      ],
      "answer": "Have you been swimming in the lake?",
      "why": "Мокрый — след: *Have you been swimming…?*",
      "extraWhy": {
       "were": "were здесь не нужно: вопрос начинается с *Have*: Have you been swimming…?"
      },
      "other": "Начни с Have you been …"
     }
    }
   ]
  }
 ]
};
