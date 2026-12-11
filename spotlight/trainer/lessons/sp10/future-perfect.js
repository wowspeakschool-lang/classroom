/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-future-perfect",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Future Perfect",
 "title": "Future Perfect: By 2030 I will have finished school",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*Future Perfect* — «*уже* сделаю *к* какому-то моменту в будущем». Форма: {b:will have} + {o:V3} (третья форма глагола).",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "{b:will have}\n+ {o:V3}\n({b:'ll have})",
     "By 7 pm I{b:'ll have} {o:finished} my essay.\nК 7 вечера я уже закончу сочинение."
    ],
    [
     "{r:−}",
     "{r:won't have}\n+ {o:V3}",
     "She {r:won't have} {o:left} by then.\nК тому времени она ещё не уйдёт."
    ],
    [
     "?",
     "{b:Will} … {b:have}\n+ {o:V3}?",
     "{b:Will} you {b:have} {o:done} it by Friday?\nТы сделаешь это к пятнице?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Слова-подсказки",
    "head": [
     "Слово",
     "Пример"
    ],
    "rows": [
     [
      "{p:by} + время\n«к»",
      "by Monday, by 2030, by the end of June\nк понедельнику, к 2030 году, к концу июня"
     ],
     [
      "{p:by then}\n«к тому времени»",
      "I'll have left {p:by then}.\nК тому времени я уже уйду."
     ],
     [
      "{p:by the time}\n«к тому времени, как»",
      "{p:By the time} you {p:come}, I'll have cooked dinner.\nК тому времени, как ты придёшь, я уже приготовлю ужин."
     ],
     [
      "{p:until / till}\n(с won't) «не раньше»",
      "I {r:won't have} finished {p:until} 6.\nЯ не закончу раньше шести."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "By 6 pm I will finish my project.",
    "good": "By 6 pm I will have finished my project.",
    "why": "*By* + время — «уже к этому моменту»: will have + V3."
   },
   {
    "bad": "She will have wrote the essay by Monday.",
    "good": "She will have written the essay by Monday.",
    "why": "После *will have* — третья форма (V3), а не вторая."
   },
   {
    "bad": "By the time you will come, I'll have cooked dinner.",
    "good": "By the time you come, I'll have cooked dinner.",
    "why": "После *by the time* — Present Simple."
   }
  ],
  "remember": "Видишь {p:by} (by 5 o'clock, by then, by the time) и «*уже* к этому моменту» — {b:will have} + {o:V3}.",
  "note": "V3 из урока: finish — finished, save — saved, write — written, take — taken, leave — left, do — done, find — found, choose — chosen, sell — sold, read — read, learn — learnt, build — built.",
  "examples": [
   {
    "en": "By 2030 I will have finished university.",
    "ru": "К 2030 году я уже окончу университет."
   },
   {
    "en": "She will have written her essay by 7 o'clock.",
    "ru": "Она напишет сочинение к 7 часам."
   },
   {
    "en": "By the time you get up, I'll have left for school.",
    "ru": "К тому времени, как ты встанешь, я уже уйду в школу."
   },
   {
    "en": "Will you have finished the project by Friday?",
    "ru": "Ты закончишь проект к пятнице?"
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери подходящую форму",
   "hint": "by + время, by then, by the time — «уже к этому моменту»: will have + V3. Вопрос: Will + кто + have + V3?",
   "items": [
    {
     "q": "Don't worry, I ___ my essay by 7 o'clock.",
     "opts": [
      {
       "t": "will have finished",
       "ok": true,
       "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *will have finished*."
      },
      {
       "t": "will finish",
       "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: *will have finished*."
      },
      {
       "t": "will have finish",
       "why": "После *will have* — третья форма (V3): will have *finished*."
      }
     ],
     "retry": {
      "q": "By the end of the year, Kate ___ enough money for a laptop.",
      "opts": [
       {
        "t": "will have saved",
        "ok": true,
        "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *will have saved*."
       },
       {
        "t": "will save",
        "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: *will have saved*."
       },
       {
        "t": "will have save",
        "why": "После *will have* — третья форма (V3): will have *saved*."
       }
      ]
     }
    },
    {
     "q": "By the time Dad gets home, we ___ the whole house.",
     "opts": [
      {
       "t": "will have cleaned",
       "ok": true,
       "why": "*by the time* — «к тому времени, как»: уборка уже закончится, *will have cleaned*."
      },
      {
       "t": "will cleaned",
       "why": "После *will* нужно *have*, а потом V3: will *have* cleaned."
      },
      {
       "t": "will have clean",
       "why": "После *will have* — третья форма (V3): will have *cleaned*."
      }
     ],
     "retry": {
      "q": "By the time the lesson ends, I ___ all the exercises.",
      "opts": [
       {
        "t": "will have done",
        "ok": true,
        "why": "*by the time* — «к тому времени, как»: упражнения уже будут сделаны, *will have done*."
       },
       {
        "t": "will have did",
        "why": "После *will have* — третья форма (V3): will have *done* (do — did — done)."
       },
       {
        "t": "will done",
        "why": "После *will* нужно *have*, а потом V3: will *have* done."
       }
      ]
     }
    },
    {
     "q": "___ your project by Monday?",
     "opts": [
      {
       "t": "Will you have finished",
       "ok": true,
       "why": "Вопрос: *Will* + you + *have* + V3?"
      },
      {
       "t": "Will have you finished",
       "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *you have* finished?"
      },
      {
       "t": "Have you will finished",
       "why": "Вопрос начинается с *Will*: Will you have finished?"
      }
     ],
     "retry": {
      "q": "___ the tests by Friday?",
      "opts": [
       {
        "t": "Will the teacher have checked",
        "ok": true,
        "why": "Вопрос: *Will* + the teacher + *have* + V3?"
       },
       {
        "t": "Will have the teacher checked",
        "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *the teacher have* checked?"
       },
       {
        "t": "Has the teacher will checked",
        "why": "Вопрос начинается с *Will*: Will the teacher have checked?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "«Сделаю» или «уже сделаю к…»?",
   "say": "Соедини русское предложение с английским.",
   "hint": "«Уже сделаю к…», «к тому времени» — will have + V3 (by). Просто «сделаю» в какой-то день или час — will + глагол (on, at, in).",
   "items": [
    {
     "pairs": [
      {
       "l": "К пятнице я уже напишу доклад.",
       "r": "I'll have written the report by Friday.",
       "why": "«К пятнице» — by Friday: will have written."
      },
      {
       "l": "Я напишу доклад в пятницу.",
       "r": "I'll write the report on Friday.",
       "why": "«В пятницу» — on Friday, просто «напишу»: will write."
      },
      {
       "l": "К тому времени она уже уйдёт.",
       "r": "She'll have left by then.",
       "why": "«К тому времени» — by then: will have left."
      },
      {
       "l": "Она уйдёт в 5.",
       "r": "She'll leave at 5.",
       "why": "«В 5» — at 5, просто «уйдёт»: will leave."
      },
      {
       "l": "К лету мы ещё не закончим проект.",
       "r": "We won't have finished the project by the summer.",
       "why": "«Ещё не закончим к лету» — won't have finished … by the summer."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "К 2030 году я окончу университет.",
        "r": "I'll have graduated from university by 2030.",
        "why": "«К 2030 году» — by 2030: will have graduated."
       },
       {
        "l": "Я окончу университет в 2030 году.",
        "r": "I'll graduate from university in 2030.",
        "why": "«В 2030 году» — in 2030, просто «окончу»: will graduate."
       },
       {
        "l": "К тому времени, как ты придёшь, мы уже поужинаем.",
        "r": "We'll have had dinner by the time you come.",
        "why": "«К тому времени, как» — by the time: will have had."
       },
       {
        "l": "Мы поужинаем, когда ты придёшь.",
        "r": "We'll have dinner when you come.",
        "why": "«Когда придёшь», просто «поужинаем»: will have dinner."
       },
       {
        "l": "К понедельнику он ещё не прочитает книгу.",
        "r": "He won't have read the book by Monday.",
        "why": "«Ещё не прочитает к понедельнику» — won't have read … by Monday."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Что уже будет сделано?",
   "say": "Впиши will have (или won't have) и третью форму глагола из скобок. Можно коротко: 'll have.",
   "hint": "will have + V3: finish — finished, find — found, start — started, leave — left, write — written. Не: won't have + V3.",
   "items": [
    {
     "q": "By 2030 I ___ (finish) university.",
     "answers": [
      "will have finished",
      "'ll have finished"
     ],
     "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *I'll have finished*.",
     "wrong": [
      {
       "a": [
        "will finish",
        "'ll finish"
       ],
       "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: *I'll have finished*."
      },
      {
       "a": [
        "will have finish",
        "'ll have finish"
       ],
       "why": "После *will have* — третья форма (V3): will have *finished*."
      }
     ],
     "other": "Впиши will have и V3.",
     "retry": {
      "q": "By next summer my sister ___ (find) a job.",
      "answers": [
       "will have found",
       "'ll have found"
      ],
      "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *she'll have found*.",
      "wrong": [
       {
        "a": [
         "will find",
         "'ll find"
        ],
        "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: *will have found*."
       },
       {
        "a": [
         "will have finded",
         "'ll have finded"
        ],
        "why": "find — неправильный глагол: find — found — *found*."
       }
      ],
      "other": "Впиши will have и V3."
     }
    },
    {
     "q": "By the time we get to the cinema, the film ___ (start).",
     "answers": [
      "will have started",
      "'ll have started"
     ],
     "why": "*by the time* — «к тому времени, как мы доберёмся», фильм уже начнётся: *will have started*.",
     "wrong": [
      {
       "a": [
        "will start",
        "'ll start"
       ],
       "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: *will have started*."
      },
      {
       "a": [
        "will have start"
       ],
       "why": "После *will have* — третья форма (V3): will have *started*."
      }
     ],
     "other": "Впиши will have и V3.",
     "retry": {
      "q": "By the time you get up, I ___ (leave) for school.",
      "answers": [
       "will have left",
       "'ll have left"
      ],
      "why": "*by the time* — «к тому времени, как ты встанешь», я уже уйду: *I'll have left*.",
      "wrong": [
       {
        "a": [
         "will leave",
         "'ll leave"
        ],
        "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: *I'll have left*."
       },
       {
        "a": [
         "will have leaved",
         "'ll have leaved"
        ],
        "why": "leave — неправильный глагол: leave — left — *left*."
       }
      ],
      "other": "Впиши will have и V3."
     }
    },
    {
     "q": "I ___ (not / write) my essay by Monday. I need more time.",
     "answers": [
      "won't have written",
      "will not have written"
     ],
     "why": "Не: *won't have written* — к понедельнику ещё не напишу.",
     "wrong": [
      {
       "a": [
        "won't have wrote",
        "will not have wrote"
       ],
       "why": "*wrote* — вторая форма. Нужна третья: write — wrote — *written*."
      },
      {
       "a": [
        "will have not written"
       ],
       "why": "*not* стоит сразу после *will*: will not have written (won't have written)."
      }
     ],
     "other": "Впиши won't have и V3.",
     "retry": {
      "q": "The builders ___ (not / finish) the new gym until next spring.",
      "answers": [
       "won't have finished",
       "will not have finished"
      ],
      "why": "Не: *won't have finished* — раньше весны не закончат.",
      "wrong": [
       {
        "a": [
         "won't have finish",
         "will not have finish"
        ],
        "why": "После *will have* — третья форма (V3): won't have *finished*."
       },
       {
        "a": [
         "will have not finished"
        ],
        "why": "*not* стоит сразу после *will*: will not have finished (won't have finished)."
       }
      ],
      "other": "Впиши won't have и V3."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Future Perfect",
   "hint": "Ищи третью форму сразу после will have. Глагол без will have (finished yesterday) — это прошлое.",
   "items": [
    {
     "task": "Нажми на все глаголы в третьей форме (V3), которые входят в Future Perfect (will have + V3).",
     "text": "Next June will be a big month for Alex. By then he will have taken all his exams. He finished his last essay yesterday. By the end of June he will have chosen a university, and he will have found a summer job.",
     "ok": [
      14,
      32,
      39
     ],
     "notes": {
      "14": "will have taken — экзамены уже будут сданы к июню (take — took — taken).",
      "32": "will have chosen — к концу июня выбор уже будет сделан (choose — chose — chosen).",
      "39": "will have found — работа уже будет найдена (find — found — found).",
      "19": "finished — Past Simple: Алекс закончил сочинение вчера (yesterday). will have перед ним нет."
     },
     "why": "Future Perfect — will have + V3: will have taken, will have chosen, will have found. finished yesterday — прошлое.",
     "retry": {
      "task": "Нажми на все глаголы в третьей форме (V3), которые входят в Future Perfect (will have + V3).",
      "text": "Our school is planning a big concert. By Friday we will have painted the scenery. Yesterday we practised the songs for three hours. By the time the concert starts, Ms Lane will have checked the lights and we will have learnt our lines.",
      "ok": [
       12,
       33,
       40
      ],
      "notes": {
       "12": "will have painted — к пятнице декорации уже будут готовы.",
       "33": "will have checked — к началу концерта свет уже проверят.",
       "40": "will have learnt — к началу концерта слова уже будут выучены (learn — learnt — learnt).",
       "17": "practised — Past Simple: репетировали вчера (yesterday). will have перед ним нет.",
       "28": "starts — Present Simple после by the time («к тому времени, как концерт начнётся»)."
      },
      "why": "Future Perfect — will have + V3: will have painted, will have checked, will have learnt. practised yesterday — прошлое."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание, вопрос, вывод",
   "hint": "Не: won't have + V3. Вопрос: Will + кто + have + V3? «Уже к моменту»: will have + V3 + by…",
   "items": [
    {
     "src": "I'll have finished the project by Friday.",
     "task": "Сделай отрицание.",
     "answers": [
      "I won't have finished the project by Friday.",
      "I will not have finished the project by Friday."
     ],
     "why": "Не: *won't have finished*.",
     "wrong": [
      {
       "a": [
        "I will have not finished the project by Friday."
       ],
       "why": "*not* стоит сразу после *will*: I won't have finished."
      },
      {
       "a": [
        "I won't finished the project by Friday."
       ],
       "why": "Пропущено *have*: I won't *have* finished."
      }
     ],
     "other": "Начни с I won't have…",
     "retry": {
      "src": "We'll have painted the room by 6.",
      "task": "Сделай отрицание.",
      "answers": [
       "We won't have painted the room by 6.",
       "We will not have painted the room by 6."
      ],
      "why": "Не: *won't have painted*.",
      "wrong": [
       {
        "a": [
         "We will have not painted the room by 6."
        ],
        "why": "*not* стоит сразу после *will*: We won't have painted."
       },
       {
        "a": [
         "We won't painted the room by 6."
        ],
        "why": "Пропущено *have*: We won't *have* painted."
       }
      ],
      "other": "Начни с We won't have…"
     }
    },
    {
     "src": "Tom will have done his homework by 8.",
     "task": "Задай вопрос, который начинается с Will.",
     "answers": [
      "Will Tom have done his homework by 8?"
     ],
     "why": "Вопрос: *Will* Tom *have done*…?",
     "wrong": [
      {
       "a": [
        "Will have Tom done his homework by 8?"
       ],
       "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *Tom have* done…?"
      },
      {
       "a": [
        "Tom will have done his homework by 8?"
       ],
       "why": "В вопросе *Will* выходит вперёд: Will Tom have done…?"
      }
     ],
     "other": "Начни с Will Tom have…",
     "retry": {
      "src": "The builders will have finished the gym by May.",
      "task": "Задай вопрос, который начинается с Will.",
      "answers": [
       "Will the builders have finished the gym by May?"
      ],
      "why": "Вопрос: *Will* the builders *have finished*…?",
      "wrong": [
       {
        "a": [
         "Will have the builders finished the gym by May?"
        ],
        "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *the builders have* finished…?"
       },
       {
        "a": [
         "The builders will have finished the gym by May?"
        ],
        "why": "В вопросе *Will* выходит вперёд: Will the builders have finished…?"
       }
      ],
      "other": "Начни с Will the builders have…"
     }
    },
    {
     "src": "Sam starts his essay at 5 pm and needs one hour. (Sam / write / his essay / by 7 pm)",
     "task": "Что будет к 7 вечера? Используй слова из скобок.",
     "answers": [
      "Sam will have written his essay by 7 pm.",
      "Sam'll have written his essay by 7 pm.",
      "By 7 pm Sam will have written his essay."
     ],
     "why": "К 7 вечера сочинение уже будет готово: Sam *will have written* his essay by 7 pm.",
     "wrong": [
      {
       "a": [
        "Sam will write his essay by 7 pm."
       ],
       "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: Sam *will have written*."
      },
      {
       "a": [
        "Sam will have wrote his essay by 7 pm."
       ],
       "why": "*wrote* — вторая форма. Нужна третья: write — wrote — *written*."
      }
     ],
     "other": "Начни с Sam will have…",
     "retry": {
      "src": "Ann reads 50 pages a day. The book has 200 pages, and she starts it on Monday. (Ann / read / the book / by Friday)",
      "task": "Что будет к пятнице? Используй слова из скобок.",
      "answers": [
       "Ann will have read the book by Friday.",
       "Ann'll have read the book by Friday.",
       "By Friday Ann will have read the book."
      ],
      "why": "За четыре дня (с понедельника по четверг) — 200 страниц, к пятнице книга будет прочитана: Ann *will have read* the book by Friday.",
      "wrong": [
       {
        "a": [
         "Ann will read the book by Friday."
        ],
        "why": "*will* + глагол — просто «сделаю». А здесь «уже сделаю *к* моменту»: Ann *will have read*."
       },
       {
        "a": [
         "Ann will have readed the book by Friday."
        ],
        "why": "read — неправильный глагол: read — read — *read*."
       }
      ],
      "other": "Начни с Ann will have…"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Проект к пятнице",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "«Уже к моменту» — will have + V3. Вопрос: Will + кто + have + V3? Не: won't have + V3.",
   "items": [
    {
     "names": [
      "Kate",
      "Oliver"
     ],
     "scene": "Кейт и Оливер должны сдать школьный проект в пятницу.",
     "lines": [
      {
       "who": 0,
       "t": "Oliver, the project is due on Friday! ___ your part by Thursday?",
       "opts": [
        {
         "t": "Will you have finished",
         "ok": true,
         "why": "Вопрос: *Will you have finished*…?"
        },
        {
         "t": "Will have you finished",
         "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *you have* finished?"
        },
        {
         "t": "Will you finished",
         "why": "После *will* нужно *have*, а потом V3: Will you *have* finished?"
        }
       ]
      },
      {
       "who": 1,
       "t": "Yes, don't worry. By Wednesday evening I ___ all the information.",
       "opts": [
        {
         "t": "will have collected",
         "ok": true,
         "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *will have collected*."
        },
        {
         "t": "will collected",
         "why": "После *will* нужно *have*, а потом V3: will *have* collected."
        },
        {
         "t": "will have collect",
         "why": "После *will have* — третья форма (V3): will have *collected*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And what about the photos?"
      },
      {
       "who": 1,
       "t": "My brother is taking them. He ___ them by Tuesday.",
       "opts": [
        {
         "t": "will have taken",
         "ok": true,
         "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *will have taken* (take — took — taken)."
        },
        {
         "t": "will have took",
         "why": "*took* — вторая форма. Нужна третья: take — took — *taken*."
        },
        {
         "t": "will taken",
         "why": "После *will* нужно *have*, а потом V3: will *have* taken."
        }
       ]
      },
      {
       "who": 0,
       "t": "Perfect. I'm writing the text, but I ___ it until Thursday.",
       "opts": [
        {
         "t": "won't have finished",
         "ok": true,
         "why": "Не: *won't have finished* — раньше четверга не закончу."
        },
        {
         "t": "will have not finished",
         "why": "*not* стоит сразу после *will*: won't have finished."
        },
        {
         "t": "won't finished",
         "why": "После *will* нужно *have*, а потом V3: won't *have* finished."
        }
       ]
      },
      {
       "who": 1,
       "t": "That's fine. We'll put it all together on Thursday evening."
      }
     ],
     "why": "Future Perfect: will have + V3 — «уже к моменту». Вопрос: Will you have…? Не: won't have + V3.",
     "retry": {
      "names": [
       "Lucy",
       "Max"
      ],
      "scene": "Люси и Макс готовят школьный концерт в субботу.",
      "lines": [
       {
        "who": 0,
        "t": "Max, the concert is on Saturday. ___ the posters by Wednesday?",
        "opts": [
         {
          "t": "Will you have made",
          "ok": true,
          "why": "Вопрос: *Will you have made*…?"
         },
         {
          "t": "Will have you made",
          "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *you have* made?"
         },
         {
          "t": "Will you made",
          "why": "После *will* нужно *have*, а потом V3: Will you *have* made?"
         }
        ]
       },
       {
        "who": 1,
        "t": "Sure! By tomorrow evening I ___ them.",
        "opts": [
         {
          "t": "will have printed",
          "ok": true,
          "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *will have printed*."
         },
         {
          "t": "will printed",
          "why": "После *will* нужно *have*, а потом V3: will *have* printed."
         },
         {
          "t": "will have print",
          "why": "После *will have* — третья форма (V3): will have *printed*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Great! What about the tickets?"
       },
       {
        "who": 1,
        "t": "Anna is selling them. By Friday she ___ all of them, I'm sure.",
        "opts": [
         {
          "t": "will have sold",
          "ok": true,
          "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, *will have sold* (sell — sold — sold)."
         },
         {
          "t": "will have selled",
          "why": "sell — неправильный глагол: sell — sold — *sold*."
         },
         {
          "t": "will sold",
          "why": "После *will* нужно *have*, а потом V3: will *have* sold."
         }
        ]
       },
       {
        "who": 0,
        "t": "Wow! But I ___ my song by then. It's so difficult!",
        "opts": [
         {
          "t": "won't have learnt",
          "ok": true,
          "why": "Не: *won't have learnt* — к тому времени ещё не выучу."
         },
         {
          "t": "will have not learnt",
          "why": "*not* стоит сразу после *will*: won't have learnt."
         },
         {
          "t": "won't learnt",
          "why": "После *will* нужно *have*, а потом V3: won't *have* learnt."
         }
        ]
       },
       {
        "who": 1,
        "t": "Don't worry, you'll be great!"
       }
      ],
      "why": "Future Perfect: will have + V3 — «уже к моменту». Вопрос: Will you have…? Не: won't have + V3."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: will have + V3; в вопросе Will + кто + have; после by the time — Present Simple.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "By 9 pm I'll have finished my homework.",
       "ok": true,
       "why": "Всё верно: will have + V3.",
       "brief": "will have + V3."
      },
      {
       "s": "By Friday she will have write three essays.",
       "ok": false,
       "why": "После *will have* — третья форма (V3): will have *written* (write — wrote — written).",
       "brief": "Нужна V3."
      },
      {
       "s": "Will you have done it by Monday?",
       "ok": true,
       "why": "Всё верно: Will + you + have + V3?",
       "brief": "Вопрос верный."
      },
      {
       "s": "We won't have finished the project by tomorrow.",
       "ok": true,
       "why": "Всё верно: won't have + V3.",
       "brief": "Отрицание верное."
      },
      {
       "s": "By the time you will arrive, we'll have eaten.",
       "ok": false,
       "why": "После *by the time* — Present Simple: By the time you *arrive*…",
       "brief": "После by the time — Present Simple."
      }
     ],
     "why": "Future Perfect: will have + V3; не — won't have + V3; вопрос — Will + кто + have + V3? После by the time — Present Simple.",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "By next year they'll have built a new gym.",
        "ok": true,
        "why": "Всё верно: will have + V3.",
        "brief": "will have + V3."
       },
       {
        "s": "Will have you read the book by Friday?",
        "ok": false,
        "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *you have* read…?",
        "brief": "Порядок: Will you have…"
       },
       {
        "s": "By the time the bus comes, I'll have bought the tickets.",
        "ok": true,
        "why": "Всё верно: by the time + Present Simple, потом will have + V3.",
        "brief": "Всё на месте."
       },
       {
        "s": "Tom won't have saved enough money by May.",
        "ok": true,
        "why": "Всё верно: won't have + V3.",
        "brief": "Отрицание верное."
       },
       {
        "s": "By 2030 I will graduated from university.",
        "ok": false,
        "why": "После *will* нужно *have*, а потом V3: I will *have graduated*.",
        "brief": "Нужно have."
       }
      ],
      "why": "Future Perfect: will have + V3; не — won't have + V3; вопрос — Will + кто + have + V3? После by the time — Present Simple."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "Future Perfect: will have + V3. Неправильные глаголы: write — written, take — taken, leave — left, do — done.",
   "items": [
    {
     "s": "By 6 pm I will finish all my homework.",
     "bad": 5,
     "fix": [
      "have finished"
     ],
     "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, I will *have finished*.",
     "wrong": [
      {
       "a": [
        "finished"
       ],
       "why": "Пропущено *have*: will have finished."
      }
     ],
     "retry": {
      "s": "By next month we will save enough money.",
      "bad": 5,
      "fix": [
       "have saved"
      ],
      "why": "*by* + момент — «уже *к* этому моменту»: Future Perfect, we will *have saved*.",
      "wrong": [
       {
        "a": [
         "saved"
        ],
        "why": "Пропущено *have*: will have saved."
       }
      ]
     }
    },
    {
     "s": "By Monday Kate will have wrote her report.",
     "bad": 5,
     "fix": [
      "written"
     ],
     "why": "*wrote* — вторая форма. После *will have* нужна третья: *written*.",
     "wrong": [
      {
       "a": [
        "write"
       ],
       "why": "После *will have* — третья форма (V3): will have *written*."
      }
     ],
     "retry": {
      "s": "By the end of the term we will have took five tests.",
      "bad": 9,
      "fix": [
       "taken"
      ],
      "why": "*took* — вторая форма. После *will have* нужна третья: *taken*.",
      "wrong": [
       {
        "a": [
         "take"
        ],
        "why": "После *will have* — третья форма (V3): will have *taken*."
       }
      ]
     }
    },
    {
     "s": "I won't have finish the book until Sunday.",
     "bad": 3,
     "fix": [
      "finished"
     ],
     "why": "После *will have* — третья форма (V3): won't have *finished*.",
     "wrong": [
      {
       "a": [
        "finishing"
       ],
       "why": "После *will have* — третья форма (V3): won't have *finished*."
      }
     ],
     "retry": {
      "s": "Dad won't have leave the office until 7.",
      "bad": 3,
      "fix": [
       "left"
      ],
      "why": "После *will have* — третья форма (V3): won't have *left* (leave — left — left).",
      "wrong": [
       {
        "a": [
         "leaved"
        ],
        "why": "leave — неправильный глагол: leave — left — *left*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "will have + V3; время с by — в начале или в конце. Вопрос: Will + кто + have + V3?",
   "items": [
    {
     "ru": "К 2030 году я окончу университет.",
     "words": [
      "By",
      "2030",
      "I",
      "will",
      "have",
      "graduated",
      "from",
      "university."
     ],
     "extra": [
      "graduate"
     ],
     "answer": "By 2030 I will have graduated from university.",
     "alt": [
      "I will have graduated from university by 2030."
     ],
     "why": "«Уже к 2030 году» — *will have graduated*.",
     "wrong": [
      {
       "a": "By 2030 I have will graduated from university.",
       "why": "Сначала *will*, потом *have*: will have graduated."
      }
     ],
     "extraWhy": {
      "graduate": "После *will have* — третья форма: graduated. graduate здесь лишнее."
     },
     "other": "Начни с By 2030 I will have… или с I will have…",
     "retry": {
      "ru": "К вечеру мы уже сделаем все упражнения.",
      "words": [
       "By",
       "the",
       "evening",
       "we",
       "will",
       "have",
       "done",
       "all",
       "the",
       "exercises."
      ],
      "extra": [
       "did"
      ],
      "answer": "By the evening we will have done all the exercises.",
      "alt": [
       "We will have done all the exercises by the evening."
      ],
      "why": "«Уже к вечеру» — *will have done*.",
      "wrong": [
       {
        "a": "By the evening we have will done all the exercises.",
        "why": "Сначала *will*, потом *have*: will have done."
       }
      ],
      "extraWhy": {
       "did": "*did* — вторая форма. После *will have* — третья: done. did здесь лишнее."
      },
      "other": "Начни с By the evening we will have… или с We will have…"
     }
    },
    {
     "ru": "Ты закончишь проект к пятнице?",
     "words": [
      "Will",
      "you",
      "have",
      "finished",
      "the",
      "project",
      "by",
      "Friday?"
     ],
     "extra": [
      "did"
     ],
     "answer": "Will you have finished the project by Friday?",
     "alt": [],
     "why": "Вопрос: *Will you have finished*…?",
     "wrong": [
      {
       "a": "Will have you finished the project by Friday?",
       "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *you have* finished."
      }
     ],
     "extraWhy": {
      "did": "Вопрос в Future Perfect начинается с *Will*, did здесь лишнее."
     },
     "other": "Начни с Will you have…",
     "retry": {
      "ru": "Они построят новый спортзал к сентябрю?",
      "words": [
       "Will",
       "they",
       "have",
       "built",
       "the",
       "new",
       "gym",
       "by",
       "September?"
      ],
      "extra": [
       "are"
      ],
      "answer": "Will they have built the new gym by September?",
      "alt": [],
      "why": "Вопрос: *Will they have built*…?",
      "wrong": [
       {
        "a": "Will have they built the new gym by September?",
        "why": "В вопросе *have* стоит после того, о ком спрашивают: Will *they have* built."
       }
      ],
      "extraWhy": {
       "are": "Вопрос в Future Perfect начинается с *Will*, are здесь лишнее."
      },
      "other": "Начни с Will they have…"
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "«Уже к…» или просто «сделаю»?",
   "say": "Какая форма нужна вместо «…»? Разложи предложения.",
   "hint": "by + время, by then, by the time — «уже к моменту»: will have + V3. on / at / in + время, обещание, мнение — will + глагол.",
   "items": [
    {
     "cols": [
      "will have + V3",
      "will + глагол"
     ],
     "why": "«Уже к моменту» (by…) — will have + V3. Просто «сделаю» (в какой-то день, обещаю, думаю) — will + глагол.",
     "cards": [
      {
       "t": "By 8 pm I … (finish) my homework.",
       "c": 0,
       "why": "By 8 pm — «уже к 8 вечера»: will have finished."
      },
      {
       "t": "I promise I … (call) you tonight.",
       "c": 1,
       "why": "Обещание — will call."
      },
      {
       "t": "By the time you come, we … (cook) dinner.",
       "c": 0,
       "why": "By the time — «к тому времени, как»: will have cooked."
      },
      {
       "t": "I think Tom … (pass) the exam.",
       "c": 1,
       "why": "I think — мнение: will pass."
      },
      {
       "t": "By 2030 my brother … (become) a doctor.",
       "c": 0,
       "why": "By 2030 — «уже к 2030 году»: will have become."
      },
      {
       "t": "I … (send) you the photos on Sunday.",
       "c": 1,
       "why": "On Sunday — просто «пришлю в воскресенье»: will send."
      }
     ],
     "retry": {
      "cols": [
       "will have + V3",
       "will + глагол"
      ],
      "why": "«Уже к моменту» (by…) — will have + V3. Просто «сделаю» (в какой-то день, обещаю, думаю) — will + глагол.",
      "cards": [
       {
        "t": "By Friday we … (paint) the classroom.",
        "c": 0,
        "why": "By Friday — «уже к пятнице»: will have painted."
       },
       {
        "t": "I'm sure you … (like) the new teacher.",
        "c": 1,
        "why": "I'm sure — мнение: will like."
       },
       {
        "t": "By the time the guests arrive, Mum … (make) a cake.",
        "c": 0,
        "why": "By the time — «к тому времени, как»: will have made."
       },
       {
        "t": "Don't worry, I … (help) you.",
        "c": 1,
        "why": "Решение помочь прямо сейчас — will help."
       },
       {
        "t": "By the end of June, I … (save) £200.",
        "c": 0,
        "why": "By the end of June — «уже к концу июня»: will have saved."
       },
       {
        "t": "We … (start) the new topic on Monday.",
        "c": 1,
        "why": "On Monday — просто «начнём в понедельник»: will start."
       }
      ]
     }
    }
   ]
  }
 ]
};
