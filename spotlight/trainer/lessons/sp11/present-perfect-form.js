/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-present-perfect-form",
 "grade": 11,
 "group": "10+",
 "module": "Module 1 · Relationships",
 "topic": "Present Perfect",
 "title": "Present Perfect: have / has + V3",
 "memo": {
  "rule": "Present Perfect = {b:have} / {o:has} + *третья форма* глагола (V3).",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "I, you, we, they",
     "{b:have} + V3\nкоротко: {b:'ve}",
     "We {b:have} *visited* our cousins.\nМы навестили двоюродных братьев."
    ],
    [
     "he, she, it",
     "{o:has} + V3\nкоротко: {o:'s}",
     "My sister {o:has} *moved* to London.\nМоя сестра переехала в Лондон."
    ]
   ]
  },
  "tables": [
   {
    "title": "V3 правильных глаголов: как V2, с -ed",
    "head": [
     "Правило",
     "Пример"
    ],
    "rows": [
     [
      "обычно + {o:ed}",
      "complain → complain{o:ed}\nжаловаться"
     ],
     [
      "на -e: + {o:d}",
      "live → live{o:d}\nжить"
     ],
     [
      "согласная + y → {o:ied}",
      "study → stud{o:ied}\nучиться"
     ],
     [
      "гласная + y: + {o:ed}",
      "enjoy → enjoy{o:ed}\nнаслаждаться"
     ],
     [
      "короткое слово, в конце одна гласная + одна согласная — удвой",
      "stop → sto{o:pped}\nостановиться"
     ],
     [
      "одна гласная + l — удвой (брит.)",
      "travel → trave{o:lled}\nпутешествовать"
     ]
    ]
   },
   {
    "title": "V3 неправильных глаголов — третья колонка таблицы",
    "head": [
     "Глагол",
     "V2",
     "V3"
    ],
    "rows": [
     [
      "go\nидти",
      "went",
      "{p:gone}"
     ],
     [
      "write\nписать",
      "wrote",
      "{p:written}"
     ],
     [
      "meet\nвстречать",
      "met",
      "{p:met}"
     ],
     [
      "buy\nпокупать",
      "bought",
      "{p:bought}"
     ],
     [
      "break\nломать",
      "broke",
      "{p:broken}"
     ],
     [
      "be\nбыть",
      "was / were",
      "{p:been}"
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "She have moved to Paris.",
    "good": "She has moved to Paris.",
    "why": "he / she / it — *has*."
   },
   {
    "bad": "I have wrote a letter to my aunt.",
    "good": "I have written a letter to my aunt.",
    "why": "После have — V3: write – wrote – *written*."
   },
   {
    "bad": "We have planed a party for Mum.",
    "good": "We have planned a party for Mum.",
    "why": "plan — короткое слово: удвой n."
   }
  ],
  "remember": "{b:have} / {o:has} + V3. У правильных глаголов V3 = V2 (-ed), у неправильных — *третья колонка* таблицы.",
  "note": "У некоторых глаголов две формы, обе верны: learnt / learned, burnt / burned, dreamt / dreamed.",
  "examples": [
   {
    "en": "My parents have bought a new house.",
    "ru": "Мои родители купили новый дом."
   },
   {
    "en": "Our neighbour has complained about the noise.",
    "ru": "Наш сосед пожаловался на шум."
   },
   {
    "en": "I've written a birthday card for Grandma.",
    "ru": "Я написал открытку бабушке на день рождения."
   },
   {
    "en": "My brother has started a new job.",
    "ru": "Мой брат вышел на новую работу."
   }
  ]
 },
 "exercises": [
  {
   "type": "gap",
   "title": "Впиши пропущенное",
   "say": "Впиши have / has или нужную форму глагола.",
   "hint": "I / you / we / they — have, he / she / it — has. После have / has — третья форма глагола (V3).",
   "items": [
    {
     "q": "My grandparents ___ moved to a smaller house.",
     "answers": [
      "have"
     ],
     "why": "grandparents — они, много: *have* moved.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "*has* — только для he / she / it. grandparents — они: *have*."
      },
      {
       "a": [
        "are"
       ],
       "why": "Present Perfect строится с have / has: *have* moved."
      }
     ],
     "other": "Нужно have.",
     "retry": {
      "q": "Our neighbour ___ painted his fence green.",
      "answers": [
       "has"
      ],
      "why": "our neighbour — он, один: *has* painted.",
      "wrong": [
       {
        "a": [
         "have"
        ],
        "why": "neighbour — один человек (he): *has*."
       },
       {
        "a": [
         "is"
        ],
        "why": "Present Perfect строится с have / has: *has* painted."
       }
      ],
      "other": "Нужно has."
     }
    },
    {
     "q": "Mum has ___ (make) a cake for my brother's birthday.",
     "answers": [
      "made"
     ],
     "why": "make — неправильный глагол: make – made – *made*.",
     "wrong": [
      {
       "a": [
        "maked"
       ],
       "why": "make — неправильный глагол, -ed не добавляют: *made*."
      },
      {
       "a": [
        "make"
       ],
       "why": "После has нужна третья форма: *made*."
      },
      {
       "a": [
        "making"
       ],
       "why": "После has нужна третья форма, не -ing: *made*."
      }
     ],
     "other": "Нужна третья форма make: made.",
     "retry": {
      "q": "I have ___ (lose) my brother's favourite pen.",
      "answers": [
       "lost"
      ],
      "why": "lose — неправильный глагол: lose – lost – *lost*.",
      "wrong": [
       {
        "a": [
         "losed"
        ],
        "why": "lose — неправильный глагол, -ed не добавляют: *lost*."
       },
       {
        "a": [
         "lose"
        ],
        "why": "После have нужна третья форма: *lost*."
       },
       {
        "a": [
         "losing"
        ],
        "why": "После have нужна третья форма, не -ing: *lost*."
       }
      ],
      "other": "Нужна третья форма lose: lost."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Третья форма",
   "say": "Соедини глагол с его третьей формой (V3).",
   "hint": "Это неправильные глаголы: вспомни таблицу «Infinitive – Past – Past Participle».",
   "items": [
    {
     "pairs": [
      {
       "l": "go",
       "r": "gone",
       "why": "go – went – *gone*."
      },
      {
       "l": "write",
       "r": "written",
       "why": "write – wrote – *written*."
      },
      {
       "l": "buy",
       "r": "bought",
       "why": "buy – bought – *bought*."
      },
      {
       "l": "meet",
       "r": "met",
       "why": "meet – met – *met*."
      },
      {
       "l": "take",
       "r": "taken",
       "why": "take – took – *taken*."
      },
      {
       "l": "be",
       "r": "been",
       "why": "be – was / were – *been*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "know",
        "r": "known",
        "why": "know – knew – *known*."
       },
       {
        "l": "see",
        "r": "seen",
        "why": "see – saw – *seen*."
       },
       {
        "l": "give",
        "r": "given",
        "why": "give – gave – *given*."
       },
       {
        "l": "break",
        "r": "broken",
        "why": "break – broke – *broken*."
       },
       {
        "l": "tell",
        "r": "told",
        "why": "tell – told – *told*."
       },
       {
        "l": "find",
        "r": "found",
        "why": "find – found – *found*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери верную форму",
   "hint": "he / she / it — has, остальные — have. Правильные глаголы — -ed (смотри на орфографию), неправильные — третья колонка таблицы.",
   "items": [
    {
     "q": "My aunt ___ a new job in Manchester.",
     "opts": [
      {
       "t": "has found",
       "ok": true,
       "why": "aunt — she: *has*; find – found – *found*."
      },
      {
       "t": "has finded",
       "why": "find — неправильный глагол: find – found – *found*."
      },
      {
       "t": "have found",
       "why": "aunt — она, одна: *has*."
      }
     ],
     "retry": {
      "q": "My parents ___ me a new phone.",
      "opts": [
       {
        "t": "have bought",
        "ok": true,
        "why": "parents — они: *have*; buy – bought – *bought*."
       },
       {
        "t": "have buyed",
        "why": "buy — неправильный глагол: buy – bought – *bought*."
       },
       {
        "t": "has bought",
        "why": "parents — они, много: *have*."
       }
      ]
     }
    },
    {
     "q": "The baby has finally ___ crying.",
     "opts": [
      {
       "t": "stopped",
       "ok": true,
       "why": "stop — короткое слово, в конце одна гласная + одна согласная: удвой p — *stopped*."
      },
      {
       "t": "stoped",
       "why": "В stop согласную удваивают: *stopped*."
      },
      {
       "t": "stopt",
       "why": "Такой формы нет: *stopped*."
      }
     ],
     "retry": {
      "q": "Kate has ___ hard for her exams.",
      "opts": [
       {
        "t": "studied",
        "ok": true,
        "why": "study: согласная d + y → *ied*: *studied*."
       },
       {
        "t": "studyed",
        "why": "Перед y согласная d — y меняется на i: *studied*."
       },
       {
        "t": "studed",
        "why": "Буква y не исчезает, а меняется на i: *studied*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Правильный или неправильный?",
   "say": "Разложи глаголы: третья форма с -ed или своя, особая.",
   "hint": "Правильные глаголы получают -ed. Неправильные надо знать по таблице.",
   "items": [
    {
     "cols": [
      "V3 с -ed",
      "Особая V3"
     ],
     "why": "Правильные: V3 = -ed. Неправильные: третья колонка таблицы.",
     "cards": [
      {
       "t": "complain",
       "c": 0,
       "why": "complain – complain*ed*."
      },
      {
       "t": "visit",
       "c": 0,
       "why": "visit – visit*ed*."
      },
      {
       "t": "plan",
       "c": 0,
       "why": "plan – pla*nned*."
      },
      {
       "t": "go",
       "c": 1,
       "why": "go – went – *gone*."
      },
      {
       "t": "write",
       "c": 1,
       "why": "write – wrote – *written*."
      },
      {
       "t": "meet",
       "c": 1,
       "why": "meet – met – *met*."
      }
     ],
     "retry": {
      "cols": [
       "V3 с -ed",
       "Особая V3"
      ],
      "why": "Правильные: V3 = -ed. Неправильные: третья колонка таблицы.",
      "cards": [
       {
        "t": "argue",
        "c": 0,
        "why": "argue – argue*d*."
       },
       {
        "t": "marry",
        "c": 0,
        "why": "marry – marr*ied*."
       },
       {
        "t": "help",
        "c": 0,
        "why": "help – help*ed*."
       },
       {
        "t": "bring",
        "c": 1,
        "why": "bring – brought – *brought*."
       },
       {
        "t": "forget",
        "c": 1,
        "why": "forget – forgot – *forgotten*."
       },
       {
        "t": "feel",
        "c": 1,
        "why": "feel – felt – *felt*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Составь предложение",
   "say": "Составь предложение в Present Perfect из данных слов.",
   "hint": "Кто + have / has + V3 + остальное.",
   "items": [
    {
     "src": "my sister / pass / her driving test",
     "task": "Составь предложение в Present Perfect.",
     "answers": [
      "My sister has passed her driving test.",
      "My sister's passed her driving test."
     ],
     "why": "my sister — she: *has*; pass — правильный: *passed*.",
     "wrong": [
      {
       "a": [
        "My sister have passed her driving test."
       ],
       "why": "my sister — она: *has*."
      },
      {
       "a": [
        "My sister has pass her driving test."
       ],
       "why": "После has нужна третья форма: *passed*."
      },
      {
       "a": [
        "My sister passed her driving test."
       ],
       "why": "Это Past Simple. Нужен Present Perfect: *has passed*."
      }
     ],
     "other": "Нужно: My sister has passed her driving test.",
     "retry": {
      "src": "my parents / plan / a trip to Scotland",
      "task": "Составь предложение в Present Perfect.",
      "answers": [
       "My parents have planned a trip to Scotland.",
       "My parents've planned a trip to Scotland."
      ],
      "why": "my parents — they: *have*; plan → *planned* (удвой n).",
      "wrong": [
       {
        "a": [
         "My parents have planed a trip to Scotland."
        ],
        "why": "В plan согласную удваивают: *planned*."
       },
       {
        "a": [
         "My parents has planned a trip to Scotland."
        ],
        "why": "parents — они: *have*."
       },
       {
        "a": [
         "My parents planned a trip to Scotland."
        ],
        "why": "Это Past Simple. Нужен Present Perfect: *have planned*."
       }
      ],
      "other": "Нужно: My parents have planned a trip to Scotland."
     }
    },
    {
     "src": "I / write / a long letter to my grandma",
     "task": "Составь предложение в Present Perfect.",
     "answers": [
      "I have written a long letter to my grandma.",
      "I've written a long letter to my grandma."
     ],
     "why": "I — *have*; write – wrote – *written*.",
     "wrong": [
      {
       "a": [
        "I have wrote a long letter to my grandma."
       ],
       "why": "*wrote* — вторая форма. После have нужна третья: *written*."
      },
      {
       "a": [
        "I have writed a long letter to my grandma."
       ],
       "why": "write — неправильный глагол: *written*."
      },
      {
       "a": [
        "I has written a long letter to my grandma."
       ],
       "why": "С I — *have*."
      }
     ],
     "other": "Нужно: I have written a long letter to my grandma.",
     "retry": {
      "src": "we / meet / our new neighbours",
      "task": "Составь предложение в Present Perfect.",
      "answers": [
       "We have met our new neighbours.",
       "We've met our new neighbours."
      ],
      "why": "we — *have*; meet – met – *met*.",
      "wrong": [
       {
        "a": [
         "We have meet our new neighbours."
        ],
        "why": "После have нужна третья форма: *met*."
       },
       {
        "a": [
         "We have meeted our new neighbours."
        ],
        "why": "meet — неправильный глагол: meet – met – *met*."
       },
       {
        "a": [
         "We has met our new neighbours."
        ],
        "why": "С we — *have*."
       }
      ],
      "other": "Нужно: We have met our new neighbours."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди третью форму",
   "hint": "Ищи have / has — сразу после них стоит третья форма глагола.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3), которые стоят после have / has.",
     "text": "Big news in our family! My older brother has found a new job, and he has moved to Edinburgh. Mum is a bit sad, but Dad has bought train tickets. We have planned a visit for May.",
     "ok": [
      9,
      16,
      27,
      32
     ],
     "notes": {
      "8": "has — это не V3, а слово перед ней. V3 — следующее слово.",
      "20": "is — настоящее время глагола be, не V3.",
      "9": "has found — V3 от find.",
      "16": "has moved — V3 от move.",
      "27": "has bought — V3 от buy.",
      "32": "have planned — V3 от plan."
     },
     "why": "V3 после have / has: *found*, *moved*, *bought*, *planned*.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3), которые стоят после have / has.",
      "text": "What a week! My cousin has passed all her exams. Her parents have given her a puppy, and she has called it Max. I have seen photos of it, and it is so cute!",
      "ok": [
       6,
       13,
       20,
       25
      ],
      "notes": {
       "5": "has — это не V3, а слово перед ней. V3 — следующее слово.",
       "31": "is — настоящее время глагола be, не V3.",
       "6": "has passed — V3 от pass.",
       "13": "have given — V3 от give.",
       "20": "has called — V3 от call.",
       "25": "have seen — V3 от see."
      },
      "why": "V3 после have / has: *passed*, *given*, *called*, *seen*."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Вспомни таблицу неправильных глаголов и правила -ed.",
   "items": [
    {
     "q": "Четыре формы V3 верные, одна — с ошибкой. Какая?",
     "cards": [
      {
       "t": "taken",
       "why": "Верно: take – took – *taken*."
      },
      {
       "t": "chosen",
       "why": "Верно: choose – chose – *chosen*."
      },
      {
       "t": "forgotten",
       "why": "Верно: forget – forgot – *forgotten*."
      },
      {
       "t": "spoken",
       "why": "Верно: speak – spoke – *spoken*."
      },
      {
       "t": "buyed",
       "ok": true,
       "why": "Ошибка: buy — неправильный глагол, V3 — *bought*. Эта форма лишняя."
      }
     ],
     "why": "buy – bought – *bought*. Остальные формы верные.",
     "retry": {
      "q": "Четыре формы V3 верные, одна — с ошибкой. Какая?",
      "cards": [
       {
        "t": "travelled",
        "why": "Верно: в британском английском l удваивают — *travelled*."
       },
       {
        "t": "studied",
        "why": "Верно: study → *studied*."
       },
       {
        "t": "stopped",
        "why": "Верно: stop → *stopped*."
       },
       {
        "t": "enjoyed",
        "why": "Верно: перед y гласная — просто -ed: *enjoyed*."
       },
       {
        "t": "carryed",
        "ok": true,
        "why": "Ошибка: перед y согласная r — y меняется на i: *carried*. Эта форма лишняя."
       }
      ],
      "why": "carry → *carried*: согласная + y → ied. Остальные формы верные."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка. Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь have / has и форму глагола после них — нужна V3.",
   "items": [
    {
     "s": "My uncle have bought a new car.",
     "bad": 2,
     "fix": [
      "has"
     ],
     "why": "my uncle — он: *has* bought.",
     "wrong": [
      {
       "a": [
        "is"
       ],
       "why": "Present Perfect строится с have / has: *has*."
      }
     ],
     "pick": {
      "3": "*bought* — верно: buy – bought – bought. Ошибка в слове перед ним."
     },
     "retry": {
      "s": "Our teacher have told us about the school trip.",
      "bad": 2,
      "fix": [
       "has"
      ],
      "why": "our teacher — один человек (he / she): *has* told.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "Present Perfect строится с have / has: *has*."
       }
      ],
      "pick": {
       "3": "*told* — верно: tell – told – told. Ошибка в слове перед ним."
      }
     }
    },
    {
     "s": "I have broke my favourite mug.",
     "bad": 2,
     "fix": [
      "broken"
     ],
     "why": "*broke* — вторая форма. После have нужна третья: break – broke – *broken*.",
     "wrong": [
      {
       "a": [
        "breaked"
       ],
       "why": "break — неправильный глагол: *broken*."
      },
      {
       "a": [
        "break"
       ],
       "why": "После have нужна третья форма: *broken*."
      }
     ],
     "pick": {
      "1": "*have* — верно: с I. Ошибка в глаголе после него."
     },
     "retry": {
      "s": "Grandma has teached me to knit.",
      "bad": 2,
      "fix": [
       "taught"
      ],
      "why": "teach — неправильный глагол: teach – taught – *taught*.",
      "wrong": [
       {
        "a": [
         "teach"
        ],
        "why": "После has нужна третья форма: *taught*."
       },
       {
        "a": [
         "tought"
        ],
        "why": "Пишется *taught*."
       }
      ],
      "pick": {
       "1": "*has* — верно: Grandma — she. Ошибка в глаголе после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "say": "Реши, правильно ли составлено каждое предложение.",
   "hint": "Проверь две вещи: have / has и третью форму глагола.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "My parents have moved to the countryside.",
       "ok": true,
       "why": "parents — *have*; move → *moved*.",
       "brief": "Верно."
      },
      {
       "s": "She has tryed to call you three times.",
       "ok": false,
       "why": "try: согласная + y → ied: *She has tried …*",
       "brief": "Нужно tried."
      },
      {
       "s": "We have went to the new shopping centre.",
       "ok": false,
       "why": "*went* — вторая форма. Нужна третья: *We have gone …*",
       "brief": "Нужно gone."
      },
      {
       "s": "Tom has made friends with our new neighbour.",
       "ok": true,
       "why": "Tom — *has*; make – made – *made*.",
       "brief": "Верно."
      },
      {
       "s": "I has finished my project.",
       "ok": false,
       "why": "С I — *have*: *I have finished my project.*",
       "brief": "С I — have."
      }
     ],
     "why": "Present Perfect: have / has + V3. he / she / it — has.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "My cousin has married a nurse.",
        "ok": true,
        "why": "cousin — *has*; marry → *married*.",
        "brief": "Верно."
       },
       {
        "s": "They has sold their old flat.",
        "ok": false,
        "why": "they — *have*: *They have sold …*",
        "brief": "С they — have."
       },
       {
        "s": "I have learnt a lot from my grandpa.",
        "ok": true,
        "why": "learn — две формы, обе верны: *learnt / learned*.",
        "brief": "Верно: learnt = learned."
       },
       {
        "s": "Dad has drived us to school.",
        "ok": false,
        "why": "drive — неправильный глагол: drive – drove – *driven*.",
        "brief": "Нужно driven."
       },
       {
        "s": "We have stoped arguing.",
        "ok": false,
        "why": "stop — удвой p: *We have stopped arguing.*",
        "brief": "Нужно stopped."
       }
      ],
      "why": "Present Perfect: have / has + V3. he / she / it — has."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "Кто + have / has + V3 + остальное.",
   "items": [
    {
     "ru": "Мои двоюродные братья приехали к нам погостить.",
     "words": [
      "My",
      "cousins",
      "have",
      "come",
      "to",
      "stay",
      "with",
      "us"
     ],
     "answer": "My cousins have come to stay with us.",
     "extra": [
      "has"
     ],
     "extraWhy": {
      "has": "cousins — они, много: *have*, а не has."
     },
     "why": "cousins — *have*; come – came – *come*.",
     "other": "Начни с My cousins have come…",
     "retry": {
      "ru": "Папа приготовил ужин для всей семьи.",
      "words": [
       "Dad",
       "has",
       "cooked",
       "dinner",
       "for",
       "the",
       "whole",
       "family"
      ],
      "answer": "Dad has cooked dinner for the whole family.",
      "extra": [
       "have"
      ],
      "extraWhy": {
       "have": "Dad — он: *has*, а не have."
      },
      "why": "Dad — *has*; cook → *cooked*.",
      "other": "Начни с Dad has cooked…"
     }
    }
   ]
  }
 ]
};
