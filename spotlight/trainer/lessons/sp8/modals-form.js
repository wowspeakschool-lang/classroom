/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-modals-form",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "Modal verbs (overview)",
 "title": "Modal verbs: form, questions and negatives — She can swim. Can she…? She can't.",
 "memo": {
  "rule": "Модальные глаголы ({b:can, could, may, might, must, should, will, would}) *не меняются*: без -s, -ing, -ed. После них — глагол *без to*.",
  "table": {
   "head": [
    "",
    "{g:Так}",
    "{r:Не так}"
   ],
   "rows": [
    [
     "*он / она*",
     "She {b:can} swim.\nОна умеет плавать.",
     "She cans swim."
    ],
    [
     "*глагол после*",
     "You {b:should} {o:revise}.\nТебе стоит повторить.",
     "You should to revise.\nYou should revises."
    ],
    [
     "*вопрос*",
     "{b:Can} she swim?\nОна умеет плавать?\n{b:May} I come in?\nМожно войти?",
     "Does she can swim?"
    ],
    [
     "*отрицание*",
     "You {b:must}{r:n't} cheat.\nНельзя списывать.\nYou {b:should} {r:not} worry.\nНе стоит волноваться.",
     "You don't must cheat."
    ]
   ]
  },
  "tables": [
   {
    "title": "Исключения: have to и ought to — с to",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "{p:have to}",
      "We {p:have to} wear a uniform.\nНам приходится носить форму.\nShe {p:has to} …\nDoes she {p:have to} …?\nShe doesn't {p:have to} …"
     ],
     [
      "{p:ought to}",
      "You {p:ought to} study harder.\nТебе следовало бы заниматься усерднее."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He cans speak French.",
    "good": "He can speak French.",
    "why": "У модальных нет -s."
   },
   {
    "bad": "You must to wear a uniform.",
    "good": "You must wear a uniform.",
    "why": "После must — глагол без to."
   },
   {
    "bad": "Do I should revise?",
    "good": "Should I revise?",
    "why": "Вопрос — модальный глагол вперёд, без do."
   }
  ],
  "remember": "Модальный глагол сам делает вопрос и отрицание: {b:Can} you…? · I {b:can}{r:'t}. Без do / does / did.",
  "note": "Краткие формы: cannot = {r:can't}, must not = {r:mustn't}, should not = {r:shouldn't}, will not = {r:won't}, could not = {r:couldn't}. У may — только {r:may not}.",
  "examples": [
   {
    "en": "My cousin can speak three languages.",
    "ru": "Мой двоюродный брат говорит на трёх языках."
   },
   {
    "en": "You mustn't use your phone during the exam.",
    "ru": "Во время экзамена нельзя пользоваться телефоном."
   },
   {
    "en": "Should I revise the whole book?",
    "ru": "Мне нужно повторить весь учебник?"
   },
   {
    "en": "Students have to wear a uniform at our school.",
    "ru": "В нашей школе ученики должны носить форму."
   }
  ]
 },
 "exercises": [
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Модальный глагол не меняется: без -s, без to после него.",
   "items": [
    {
     "q": "Четыре сочетания правильные, одно — с ошибкой. Какое?",
     "cards": [
      {
       "t": "she shoulds",
       "ok": true,
       "why": "У модальных нет -s: she *should*."
      },
      {
       "t": "she can",
       "why": "*she can* — без -s, верно."
      },
      {
       "t": "he must",
       "why": "*he must* — без -s, верно."
      },
      {
       "t": "it may",
       "why": "*it may* — без -s, верно."
      },
      {
       "t": "they might",
       "why": "*they might* — верно."
      }
     ],
     "why": "Модальные глаголы не получают -s: she should, he must.",
     "retry": {
      "q": "Четыре сочетания правильные, одно — с ошибкой. Какое?",
      "cards": [
       {
        "t": "may to leave",
        "ok": true,
        "why": "После *may* — глагол без to: may *leave*."
       },
       {
        "t": "can go",
        "why": "*can go* — без to, верно."
       },
       {
        "t": "must study",
        "why": "*must study* — без to, верно."
       },
       {
        "t": "should revise",
        "why": "*should revise* — без to, верно."
       },
       {
        "t": "could swim",
        "why": "*could swim* — без to, верно."
       }
      ],
      "why": "После модального глагола — глагол без to: may leave."
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильную форму",
   "hint": "Без -s, без to после модального. Вопрос — модальный вперёд, отрицание — + not.",
   "items": [
    {
     "q": "My sister ___ play the piano very well.",
     "opts": [
      {
       "t": "can",
       "ok": true,
       "why": "*can* не меняется: my sister *can* play."
      },
      {
       "t": "cans",
       "why": "Модальный глагол не меняется: без -s, даже с he / she / it."
      },
      {
       "t": "can to",
       "why": "После модального глагола — глагол *без to* и без окончаний."
      }
     ],
     "retry": {
      "q": "Our teacher ___ speak three languages.",
      "opts": [
       {
        "t": "can",
        "ok": true,
        "why": "*can* не меняется: our teacher *can* speak."
       },
       {
        "t": "cans",
        "why": "Модальный глагол не меняется: без -s, даже с he / she / it."
       },
       {
        "t": "can to",
        "why": "После модального глагола — глагол *без to* и без окончаний."
       }
      ]
     }
    },
    {
     "q": "You ___ use your mobile phone during the exam.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Отрицание — must + not: *mustn't*."
      },
      {
       "t": "don't must",
       "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Нужно *mustn't*."
      },
      {
       "t": "not must",
       "why": "not ставим *после* must: *mustn't* (must not)."
      }
     ],
     "retry": {
      "q": "Students ___ cheat in exams.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Отрицание — must + not: *mustn't*."
       },
       {
        "t": "don't must",
        "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Нужно *mustn't*."
       },
       {
        "t": "not must",
        "why": "not ставим *после* must: *mustn't* (must not)."
       }
      ]
     }
    },
    {
     "q": "___ bring my laptop to the lesson tomorrow?",
     "opts": [
      {
       "t": "Can I",
       "ok": true,
       "why": "Вопрос: модальный глагол вперёд — *Can I* bring…?"
      },
      {
       "t": "Do I can",
       "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Нужно *Can I*…?"
      },
      {
       "t": "I can",
       "why": "В вопросе модальный глагол стоит *перед* I: *Can I*…?"
      }
     ],
     "retry": {
      "q": "___ go home now? I don't feel well.",
      "opts": [
       {
        "t": "May I",
        "ok": true,
        "why": "Вопрос: модальный глагол вперёд — *May I* go…?"
       },
       {
        "t": "Do I may",
        "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Нужно *May I*…?"
       },
       {
        "t": "I may",
        "why": "В вопросе модальный глагол стоит *перед* I: *May I*…?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Модальный глагол не меняется, после него — глагол без to. Вопрос и отрицание — без do.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Правильно",
      "Ошибка"
     ],
     "why": "Модальный не меняется; после него — глагол без to; вопрос и отрицание без do.",
     "rows": [
      {
       "s": "Tom can use a computer very well.",
       "ok": true,
       "why": "can + глагол без to — всё верно.",
       "brief": "can use."
      },
      {
       "s": "She musts wear glasses.",
       "ok": false,
       "why": "Модальный глагол не меняется: без -s, даже с he / she / it. Правильно: She *must* wear glasses.",
       "brief": "Нужно must."
      },
      {
       "s": "Should I take the exam again?",
       "ok": true,
       "why": "Вопрос: Should вперёд — всё верно.",
       "brief": "Should I…?"
      },
      {
       "s": "You don't can leave early.",
       "ok": false,
       "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Правильно: You *can't* leave early.",
       "brief": "Нужно can't."
      },
      {
       "s": "We have to finish the project today.",
       "ok": true,
       "why": "have to — исключение, с to. Всё верно.",
       "brief": "have to finish."
      },
      {
       "s": "You should to study more.",
       "ok": false,
       "why": "После модального глагола — глагол *без to* и без окончаний. Правильно: You should *study* more.",
       "brief": "Нужно should study."
      }
     ],
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Правильно",
       "Ошибка"
      ],
      "why": "Модальный не меняется; после него — глагол без to; вопрос и отрицание без do.",
      "rows": [
       {
        "s": "Can your brother speak German?",
        "ok": true,
        "why": "Вопрос: Can вперёд — всё верно.",
        "brief": "Can your brother…?"
       },
       {
        "s": "He mights come to the lesson.",
        "ok": false,
        "why": "Модальный глагол не меняется: без -s, даже с he / she / it. Правильно: He *might* come.",
        "brief": "Нужно might."
       },
       {
        "s": "Does she must wear a uniform?",
        "ok": false,
        "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Правильно: *Must* she wear a uniform?",
        "brief": "Нужно Must she…?"
       },
       {
        "s": "You ought to listen to the teacher.",
        "ok": true,
        "why": "ought to — исключение, с to. Всё верно.",
        "brief": "ought to listen."
       },
       {
        "s": "Students mustn't run in the corridor.",
        "ok": true,
        "why": "must + n't — всё верно.",
        "brief": "mustn't run."
       },
       {
        "s": "I will helping you with the essay.",
        "ok": false,
        "why": "После модального глагола — глагол *без to* и без окончаний. Правильно: I will *help* you.",
        "brief": "Нужно will help."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши глагол",
   "say": "Впиши глагол в нужной форме.",
   "hint": "После can, must, should, might — глагол как в словаре, без to. have to — исключение: has to для he / she.",
   "items": [
    {
     "q": "She should ___ (revise) for the test.",
     "answers": [
      "revise"
     ],
     "why": "После should — глагол без to и без окончаний: *revise*.",
     "wrong": [
      {
       "a": [
        "to revise"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      },
      {
       "a": [
        "revises",
        "revised",
        "revising"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      }
     ],
     "other": "Впиши глагол из скобок как есть.",
     "retry": {
      "q": "You must ___ (finish) your essay by Friday.",
      "answers": [
       "finish"
      ],
      "why": "После must — глагол без to и без окончаний: *finish*.",
      "wrong": [
       {
        "a": [
         "to finish"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       },
       {
        "a": [
         "finishes",
         "finished",
         "finishing"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       }
      ],
      "other": "Впиши глагол из скобок как есть."
     }
    },
    {
     "q": "He can't ___ (come) to school today — he's ill.",
     "answers": [
      "come"
     ],
     "why": "После can't — глагол без to: *come*.",
     "wrong": [
      {
       "a": [
        "to come"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      },
      {
       "a": [
        "comes",
        "coming",
        "came"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      }
     ],
     "other": "Впиши глагол из скобок как есть.",
     "retry": {
      "q": "We might ___ (go) on a school trip to London.",
      "answers": [
       "go"
      ],
      "why": "После might — глагол без to: *go*.",
      "wrong": [
       {
        "a": [
         "to go"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       },
       {
        "a": [
         "goes",
         "going",
         "went"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       }
      ],
      "other": "Впиши глагол из скобок как есть."
     }
    },
    {
     "q": "Students ___ (have to) wear a uniform at our school.",
     "answers": [
      "have to"
     ],
     "why": "Students — они: *have to*. Это исключение — с to.",
     "wrong": [
      {
       "a": [
        "has to"
       ],
       "why": "has to — для he / she / it. Students — они: *have to*."
      },
      {
       "a": [
        "must to"
       ],
       "why": "После must to не бывает. Здесь нужно *have to*."
      },
      {
       "a": [
        "have"
       ],
       "why": "Пропало *to*: have to."
      }
     ],
     "other": "Впиши форму have to для «они».",
     "retry": {
      "q": "My brother ___ (have to) get up early on Mondays.",
      "answers": [
       "has to"
      ],
      "why": "My brother — он: *has to*. Это исключение — меняется и идёт с to.",
      "wrong": [
       {
        "a": [
         "have to"
        ],
        "why": "My brother — он: *has to*. have to — исключение, оно меняется."
       },
       {
        "a": [
         "must to"
        ],
        "why": "После must to не бывает. Здесь нужно *has to*."
       },
       {
        "a": [
         "has"
        ],
        "why": "Пропало *to*: has to."
       }
      ],
      "other": "Впиши форму have to для «он»."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди модальные глаголы",
   "hint": "Модальные: can, could, may, might, must, should, will, would. После них глагол без to. have to и ought to — с to.",
   "items": [
    {
     "text": "At my school we must wear a uniform. My friend Kate can speak three languages and wants to be a translator. She has to study a lot, but she says we should all learn languages.",
     "ok": [
      4,
      11,
      31
     ],
     "notes": {
      "22": "*has to* — исключение: после него идёт *to*.",
      "16": "*wants* — обычный глагол (с -s и to), не модальный."
     },
     "task": "Нажми на все модальные глаголы, после которых идёт глагол БЕЗ to.",
     "why": "must wear, can speak, should learn — после них глагол без to. has to — исключение, с to.",
     "retry": {
      "text": "Tom can't come to the party because he must revise for his exams. His parents say he ought to study harder. Maybe he will pass this time.",
      "ok": [
       1,
       8,
       23
      ],
      "notes": {
       "17": "*ought to* — исключение: после него идёт *to*.",
       "15": "*say* — обычный глагол, не модальный."
      },
      "task": "Нажми на все модальные глаголы, после которых идёт глагол БЕЗ to.",
      "why": "can't come, must revise, will pass — после них глагол без to. ought to — исключение, с to."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Вопрос или отрицание",
   "say": "Напиши предложение целиком.",
   "hint": "Вопрос — модальный глагол вперёд. Отрицание — not после модального (can't, won't, shouldn't, may not). do не нужен.",
   "items": [
    {
     "src": "She can drive.",
     "task": "Сделай вопрос.",
     "answers": [
      "Can she drive?"
     ],
     "why": "Вопрос: *Can* вперёд, she после.",
     "wrong": [
      {
       "a": [
        "Does she can drive?",
        "Do she can drive?",
        "Does she can drive"
       ],
       "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
      },
      {
       "a": [
        "She can drive?"
       ],
       "why": "Нужен порядок вопроса: *Can she* drive?"
      }
     ],
     "other": "Начни с Can …",
     "retry": {
      "src": "He can type fast.",
      "task": "Сделай вопрос.",
      "answers": [
       "Can he type fast?"
      ],
      "why": "Вопрос: *Can* вперёд, he после.",
      "wrong": [
       {
        "a": [
         "Does he can type fast?",
         "Do he can type fast?"
        ],
        "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
       },
       {
        "a": [
         "He can type fast?"
        ],
        "why": "Нужен порядок вопроса: *Can he* type fast?"
       }
      ],
      "other": "Начни с Can …"
     }
    },
    {
     "src": "You should worry about the test.",
     "task": "Сделай отрицание.",
     "answers": [
      "You shouldn't worry about the test.",
      "You should not worry about the test."
     ],
     "why": "Отрицание: should + *not* (shouldn't).",
     "wrong": [
      {
       "a": [
        "You don't should worry about the test.",
        "You doesn't should worry about the test."
       ],
       "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
      },
      {
       "a": [
        "You not should worry about the test."
       ],
       "why": "not ставим *после* should: should not."
      }
     ],
     "other": "Добавь not после should.",
     "retry": {
      "src": "Students may use dictionaries in the test.",
      "task": "Сделай отрицание.",
      "answers": [
       "Students may not use dictionaries in the test."
      ],
      "why": "Отрицание: may + *not*. Краткой формы у may нет.",
      "wrong": [
       {
        "a": [
         "Students don't may use dictionaries in the test."
        ],
        "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
       },
       {
        "a": [
         "Students mayn't use dictionaries in the test."
        ],
        "why": "У may краткой формы нет — пишем *may not*."
       },
       {
        "a": [
         "Students not may use dictionaries in the test."
        ],
        "why": "not ставим *после* may: may not."
       }
      ],
      "other": "Добавь not после may."
     }
    },
    {
     "src": "He will pass the exam.",
     "task": "Сделай отрицание.",
     "answers": [
      "He won't pass the exam.",
      "He will not pass the exam."
     ],
     "why": "Отрицание: will + not = *won't*.",
     "wrong": [
      {
       "a": [
        "He doesn't will pass the exam."
       ],
       "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
      },
      {
       "a": [
        "He willn't pass the exam."
       ],
       "why": "Краткая форма will not — *won't*."
      }
     ],
     "other": "Добавь not после will.",
     "retry": {
      "src": "Ann could read at the age of four.",
      "task": "Сделай вопрос.",
      "answers": [
       "Could Ann read at the age of four?"
      ],
      "why": "Вопрос: *Could* вперёд, Ann после.",
      "wrong": [
       {
        "a": [
         "Did Ann could read at the age of four?"
        ],
        "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
       },
       {
        "a": [
         "Ann could read at the age of four?"
        ],
        "why": "Нужен порядок вопроса: *Could Ann* read…?"
       }
      ],
      "other": "Начни с Could …"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "С to или без to?",
   "hint": "После can, must, should, may, might, will — глагол без to. have to и ought to — с to.",
   "items": [
    {
     "cols": [
      "+ глагол без to (must go)",
      "+ to + глагол (ought to go)"
     ],
     "cards": [
      {
       "t": "can",
       "c": 0,
       "why": "can *swim* — без to."
      },
      {
       "t": "must",
       "c": 0,
       "why": "must *study* — без to."
      },
      {
       "t": "should",
       "c": 0,
       "why": "should *revise* — без to."
      },
      {
       "t": "might",
       "c": 0,
       "why": "might *come* — без to."
      },
      {
       "t": "ought",
       "c": 1,
       "why": "ought *to* study — исключение, с to."
      },
      {
       "t": "have / has",
       "c": 1,
       "why": "have *to* wear — исключение, с to."
      }
     ],
     "why": "can, must, should, might + глагол без to; ought to и have to — с to.",
     "retry": {
      "cols": [
       "+ глагол без to (must go)",
       "+ to + глагол (ought to go)"
      ],
      "cards": [
       {
        "t": "could",
        "c": 0,
        "why": "could *read* — без to."
       },
       {
        "t": "will",
        "c": 0,
        "why": "will *pass* — без to."
       },
       {
        "t": "may",
        "c": 0,
        "why": "may *leave* — без to."
       },
       {
        "t": "mustn't",
        "c": 0,
        "why": "mustn't *cheat* — без to."
       },
       {
        "t": "ought",
        "c": 1,
        "why": "ought *to* listen — исключение, с to."
       },
       {
        "t": "doesn't have",
        "c": 1,
        "why": "doesn't have *to* go — исключение, с to."
       }
      ],
      "why": "could, will, may, mustn't + глагол без to; ought to и have to — с to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Вопрос — модальный глагол первым. После модального — глагол без to. Одно слово лишнее.",
   "items": [
    {
     "ru": "Можно мне открыть окно?",
     "words": [
      "May",
      "I",
      "open",
      "the",
      "window"
     ],
     "answer": "May I open the window?",
     "why": "Вопрос: *May I* + глагол без to.",
     "extra": [
      "do"
     ],
     "extraWhy": {
      "do": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
     },
     "wrong": [
      {
       "a": "I may open the window?",
       "why": "В вопросе may стоит перед I: *May I* open…?"
      }
     ],
     "other": "Начни с May …",
     "retry": {
      "ru": "Твой брат умеет кататься на лыжах?",
      "words": [
       "Can",
       "your",
       "brother",
       "ski"
      ],
      "answer": "Can your brother ski?",
      "why": "Вопрос: *Can your brother* + глагол без to.",
      "extra": [
       "does"
      ],
      "extraWhy": {
       "does": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны."
      },
      "wrong": [
       {
        "a": "Your brother can ski?",
        "why": "В вопросе can стоит в начале: *Can your brother* ski?"
       }
      ],
      "other": "Начни с Can …"
     }
    },
    {
     "ru": "Тебе не стоит пользоваться телефоном на уроке.",
     "words": [
      "You",
      "shouldn't",
      "use",
      "your",
      "phone",
      "in",
      "class"
     ],
     "answer": "You shouldn't use your phone in class.",
     "why": "shouldn't + глагол без to: shouldn't *use*.",
     "extra": [
      "to"
     ],
     "extraWhy": {
      "to": "После модального глагола — глагол *без to* и без окончаний."
     },
     "wrong": [],
     "other": "Начни с You shouldn't …",
     "retry": {
      "ru": "Ученикам нельзя списывать на экзаменах.",
      "words": [
       "Students",
       "mustn't",
       "cheat",
       "in",
       "exams"
      ],
      "answer": "Students mustn't cheat in exams.",
      "why": "mustn't + глагол без to: mustn't *cheat*.",
      "extra": [
       "to"
      ],
      "extraWhy": {
       "to": "После модального глагола — глагол *без to* и без окончаний."
      },
      "wrong": [],
      "other": "Начни с Students mustn't …"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Завтра контрольная",
   "hint": "После модального — глагол без to и без -s. Вопрос и отрицание — без do. ought to — с to.",
   "items": [
    {
     "names": [
      "Kate",
      "Leo"
     ],
     "scene": "Кейт просит Лео помочь с математикой перед контрольной.",
     "lines": [
      {
       "who": 0,
       "t": "Leo, can you ___ me with my maths homework?",
       "opts": [
        {
         "t": "help",
         "ok": true,
         "why": "После can — глагол без to: can you *help*."
        },
        {
         "t": "to help",
         "why": "После модального глагола — глагол *без to* и без окончаний."
        },
        {
         "t": "helps",
         "why": "После модального глагола — глагол *без to* и без окончаний."
        }
       ]
      },
      {
       "who": 1,
       "t": "Sure. But I ___ stay long — I've got a piano lesson at five.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Отрицание: can + not = *can't*."
        },
        {
         "t": "don't can",
         "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Нужно *can't*."
        },
        {
         "t": "not can",
         "why": "not ставим после can: *can't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. ___ start with the hardest questions?",
       "opts": [
        {
         "t": "Should we",
         "ok": true,
         "why": "Вопрос: модальный вперёд — *Should we* start…?"
        },
        {
         "t": "Do we should",
         "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Нужно *Should we*…?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes. And you really ___ revise more before the test!",
       "opts": [
        {
         "t": "ought to",
         "ok": true,
         "why": "*ought to* — исключение, с to: ought to revise."
        },
        {
         "t": "ought",
         "why": "У ought всегда есть *to*: ought to revise."
        },
        {
         "t": "should to",
         "why": "После should to не бывает: should revise. А с to — *ought to*."
        }
       ]
      }
     ],
     "why": "can you help; I can't stay; Should we start…?; you ought to revise.",
     "retry": {
      "names": [
       "Mia",
       "Sam"
      ],
      "scene": "Сэм рассказывает Мие о правилах в своей новой школе.",
      "lines": [
       {
        "who": 0,
        "t": "Do you like your new school?"
       },
       {
        "who": 1,
        "t": "Yes, but we ___ wear a uniform.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "we — *have to*: исключение, с to."
         },
         {
          "t": "must to",
          "why": "После must to не бывает. Нужно *have to* (или must wear)."
         },
         {
          "t": "has to",
          "why": "has to — для he / she / it. we — *have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ you use your phones in class?",
        "opts": [
         {
          "t": "Can",
          "ok": true,
          "why": "Вопрос: *Can* вперёд — Can you use…?"
         },
         {
          "t": "Are",
          "why": "*Are you use* — так не говорят. Спрашиваем о разрешении: *Can* you use…?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, we ___. Only at break.",
        "opts": [
         {
          "t": "can't",
          "ok": true,
          "why": "Краткий ответ: No, we *can't*."
         },
         {
          "t": "don't can",
          "why": "Модальный глагол сам делает вопрос и отрицание — do / does / did не нужны. Нужно *can't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "What about homework?"
       },
       {
        "who": 1,
        "t": "Our teacher says we should ___ for twenty minutes every day.",
        "opts": [
         {
          "t": "read",
          "ok": true,
          "why": "После should — глагол без to: should *read*."
         },
         {
          "t": "to read",
          "why": "После модального глагола — глагол *без to* и без окончаний."
         },
         {
          "t": "reads",
          "why": "После модального глагола — глагол *без to* и без окончаний."
         }
        ]
       }
      ],
      "why": "we have to wear; Can you use…?; No, we can't; we should read."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "Модальный глагол не меняется, а глагол после него — как в словаре: без to, -s, -ing, -ed.",
   "items": [
    {
     "s": "My brother cans ride a horse.",
     "bad": 2,
     "fix": [
      "can"
     ],
     "why": "Модальный глагол не меняется: без -s, даже с he / she / it.",
     "wrong": [
      {
       "a": [
        "can to"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      }
     ],
     "retry": {
      "s": "Kate shoulds revise for her exam.",
      "bad": 1,
      "fix": [
       "should"
      ],
      "why": "Модальный глагол не меняется: без -s, даже с he / she / it.",
      "wrong": [
       {
        "a": [
         "should to"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       }
      ]
     }
    },
    {
     "s": "You must switching off your phone in class.",
     "bad": 2,
     "fix": [
      "switch"
     ],
     "why": "После модального глагола — глагол *без to* и без окончаний.",
     "wrong": [
      {
       "a": [
        "to switch"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      },
      {
       "a": [
        "switches",
        "switched"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      }
     ],
     "retry": {
      "s": "We should finished our project by Monday.",
      "bad": 2,
      "fix": [
       "finish"
      ],
      "why": "После модального глагола — глагол *без to* и без окончаний.",
      "wrong": [
       {
        "a": [
         "to finish"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       },
       {
        "a": [
         "finishes",
         "finishing"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       }
      ]
     }
    },
    {
     "s": "She can't swims very well.",
     "bad": 2,
     "fix": [
      "swim"
     ],
     "why": "После can't — глагол без -s: *swim*.",
     "wrong": [
      {
       "a": [
        "to swim"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      },
      {
       "a": [
        "swimming"
       ],
       "why": "После модального глагола — глагол *без to* и без окончаний."
      }
     ],
     "retry": {
      "s": "He may comes late today.",
      "bad": 2,
      "fix": [
       "come"
      ],
      "why": "После may — глагол без -s: *come*.",
      "wrong": [
       {
        "a": [
         "to come"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       },
       {
        "a": [
         "coming"
        ],
        "why": "После модального глагола — глагол *без to* и без окончаний."
       }
      ]
     }
    }
   ]
  }
 ]
};
