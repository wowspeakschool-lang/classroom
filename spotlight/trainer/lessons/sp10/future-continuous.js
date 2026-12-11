/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-future-continuous",
 "grade": 10,
 "group": "10+",
 "module": "Module 3 · Schooldays & Work",
 "topic": "Future Continuous",
 "title": "Future Continuous: This time tomorrow I'll be…",
 "video": "10+/10+/Future tenses + school and jobs/11.09 Future tenses + school and jobs.mp4",
 "memo": {
  "rule": "*Future Continuous* — «буду делать» в определённый момент будущего: в этот момент действие будет *в процессе*. Форма: {b:will be} + глагол-{o:ing}.",
  "table": {
   "head": [
    "",
    "Форма",
    "Пример"
   ],
   "rows": [
    [
     "{g:+}",
     "{b:will be}\n+ V-{o:ing}\n({b:'ll be})",
     "This time tomorrow I{b:'ll be} fly{o:ing} to Paris.\nЗавтра в это время я буду лететь в Париж."
    ],
    [
     "{r:−}",
     "{r:won't be}\n+ V-{o:ing}",
     "At 9 I {r:won't be} sleep{o:ing}.\nВ 9 я не буду спать."
    ],
    [
     "?",
     "{b:Will} … {b:be}\n+ V-{o:ing}?",
     "{b:Will} you {b:be} work{o:ing} at 6?\nТы будешь работать в 6?\nWhat {b:will} you {b:be} do{o:ing}?\nЧто ты будешь делать?"
    ]
   ]
  },
  "tables": [
   {
    "title": "Процесс или просто факт?",
    "head": [
     "",
     "{b:will be} + -ing",
     "will + глагол"
    ],
    "rows": [
     [
      "Что",
      "*в процессе* в момент будущего:\n«буду в это время делать»",
      "просто *факт*, решение, обещание:\n«сделаю»"
     ],
     [
      "Пример",
      "At 10 tomorrow I{b:'ll be} writ{o:ing} my exam.\nЗавтра в 10 я буду писать экзамен.",
      "I'll write to you tomorrow.\nЯ напишу тебе завтра."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "This time tomorrow I will lie on the beach.",
    "good": "This time tomorrow I will be lying on the beach.",
    "why": "Момент в будущем, действие в процессе — *will be + -ing*."
   },
   {
    "bad": "At 8 pm we will be watch the match.",
    "good": "At 8 pm we will be watching the match.",
    "why": "После *will be* — глагол с *-ing*."
   },
   {
    "bad": "Will be you working at 5?",
    "good": "Will you be working at 5?",
    "why": "В вопросе: *Will* + кто + *be* + -ing."
   }
  ],
  "remember": "Назван *момент* в будущем ({p:this time tomorrow}, {p:this time next week}, {p:at 10 am tomorrow}) и действие в это время будет идти — {b:will be} + глагол-{o:ing}.",
  "note": "Как пишется -ing: write → writing, take → taking, lie → lying, sit → sitting, swim → swimming, travel → travelling.",
  "examples": [
   {
    "en": "This time next week I'll be sunbathing on a beach.",
    "ru": "Через неделю в это время я буду загорать на пляже."
   },
   {
    "en": "Don't call me at 10. I'll be writing my exam.",
    "ru": "Не звони мне в 10. Я буду писать экзамен."
   },
   {
    "en": "What will you be doing at 8 tonight?",
    "ru": "Что ты будешь делать сегодня в 8 вечера?"
   },
   {
    "en": "At midnight I won't be sleeping — I'll be revising.",
    "ru": "В полночь я не буду спать — я буду повторять материал."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери подходящую форму",
   "hint": "Назван момент в будущем (this time tomorrow, at 10 am tomorrow) и действие в этот момент будет идти — will be + глагол-ing. В вопросе: (What) will + кто + be + -ing?",
   "items": [
    {
     "q": "Don't call me at 10 am tomorrow. I ___ my Maths exam then.",
     "opts": [
      {
       "t": "will be writing",
       "ok": true,
       "why": "В этот момент будущего действие будет *в процессе* — Future Continuous: *will be writing*."
      },
      {
       "t": "will write",
       "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *will be writing*."
      },
      {
       "t": "will be write",
       "why": "После *will be* — глагол с *-ing*: will be *writing*."
      }
     ],
     "retry": {
      "q": "Don't phone Kate at 3 o'clock tomorrow. She ___ to the head teacher then.",
      "opts": [
       {
        "t": "will be talking",
        "ok": true,
        "why": "В этот момент будущего действие будет *в процессе* — Future Continuous: *will be talking*."
       },
       {
        "t": "will talk",
        "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *will be talking*."
       },
       {
        "t": "will talking",
        "why": "После *will* нужно *be*, а потом глагол с -ing: will *be* talking."
       }
      ]
     }
    },
    {
     "q": "This time next week we ___ on a beach in Sochi.",
     "opts": [
      {
       "t": "will be lying",
       "ok": true,
       "why": "*This time next week* — момент в будущем, действие будет в процессе: *will be lying*."
      },
      {
       "t": "will lie",
       "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *will be lying*."
      },
      {
       "t": "will be lie",
       "why": "После *will be* — глагол с *-ing*: will be *lying* (lie → lying)."
      }
     ],
     "retry": {
      "q": "This time next month my brother ___ in a café in London.",
      "opts": [
       {
        "t": "will be working",
        "ok": true,
        "why": "*This time next month* — момент в будущем, действие будет в процессе: *will be working*."
       },
       {
        "t": "will work",
        "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *will be working*."
       },
       {
        "t": "will be work",
        "why": "После *will be* — глагол с *-ing*: will be *working*."
       }
      ]
     }
    },
    {
     "q": "What ___ at 8 o'clock tonight?",
     "opts": [
      {
       "t": "will you be doing",
       "ok": true,
       "why": "Вопрос: What + *will* + you + *be doing*?"
      },
      {
       "t": "will be you doing",
       "why": "*be* стоит после *you*: will *you be* doing."
      },
      {
       "t": "you will be doing",
       "why": "В вопросе *will* стоит перед *you*: What *will you* be doing?"
      }
     ],
     "retry": {
      "q": "What ___ at midnight on New Year's Eve?",
      "opts": [
       {
        "t": "will your family be doing",
        "ok": true,
        "why": "Вопрос: What + *will* + your family + *be doing*?"
       },
       {
        "t": "will be your family doing",
        "why": "*be* стоит после *your family*: will *your family be* doing."
       },
       {
        "t": "your family will be doing",
        "why": "В вопросе *will* стоит перед *your family*: What *will your family* be doing?"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди Future Continuous",
   "hint": "Future Continuous — will be + глагол-ing. Глагол с -ing после am / is / are — это Present Continuous (сейчас).",
   "items": [
    {
     "task": "Нажми на все глаголы с -ing, которые входят в Future Continuous (will be + -ing).",
     "text": "Tomorrow is a big day for Mia. At 9 am she will be sitting in the exam hall. In the afternoon she will be celebrating with her friends. Right now she is revising in her room, and her brother is playing loud music!",
     "ok": [
      13,
      24
     ],
     "notes": {
      "13": "will be sitting — в 9 утра завтра действие будет идти.",
      "24": "will be celebrating — завтра днём действие будет идти.",
      "32": "is revising — Present Continuous: Миа повторяет прямо сейчас (right now).",
      "40": "is playing — Present Continuous: брат играет музыку прямо сейчас."
     },
     "why": "Future Continuous — will be + -ing: will be sitting, will be celebrating. С am / is / are — это то, что происходит сейчас.",
     "retry": {
      "task": "Нажми на все глаголы с -ing, которые входят в Future Continuous (will be + -ing).",
      "text": "Next Saturday is our school sports day. At 10 our team will be running the relay race. At noon the parents will be watching the football match. Today we are training hard, and our coach is shouting at us!",
      "ok": [
       13,
       23
      ],
      "notes": {
       "13": "will be running — в 10 утра в субботу действие будет идти.",
       "23": "will be watching — в полдень действие будет идти.",
       "30": "are training — Present Continuous: тренируемся сегодня, сейчас.",
       "36": "is shouting — Present Continuous: тренер кричит сейчас."
      },
      "why": "Future Continuous — will be + -ing: will be running, will be watching. С am / is / are — это то, что происходит сейчас."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Что будет в это время?",
   "say": "Впиши will be (или won't be) и глагол из скобок с -ing. Можно коротко: 'll be.",
   "hint": "Момент в будущем + действие в процессе: will be + глагол-ing. Не: won't be + глагол-ing.",
   "items": [
    {
     "q": "This time tomorrow I ___ (fly) to London for my interview.",
     "answers": [
      "will be flying",
      "'ll be flying"
     ],
     "why": "*This time tomorrow* — действие будет в процессе: *I'll be flying*.",
     "wrong": [
      {
       "a": [
        "will fly",
        "'ll fly"
       ],
       "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *I'll be flying*."
      },
      {
       "a": [
        "am flying",
        "'m flying"
       ],
       "why": "*am flying* — то, что происходит сейчас. А «завтра в это время» — *will be flying*."
      },
      {
       "a": [
        "will flying",
        "'ll flying"
       ],
       "why": "После *will* нужно *be*, а потом глагол с -ing: will *be* flying."
      }
     ],
     "other": "Впиши will be и глагол с -ing.",
     "retry": {
      "q": "This time next week Dad ___ (drive) us to the seaside.",
      "answers": [
       "will be driving",
       "'ll be driving"
      ],
      "why": "*This time next week* — действие будет в процессе: *Dad will be driving*.",
      "wrong": [
       {
        "a": [
         "will drive",
         "'ll drive"
        ],
        "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *will be driving*."
       },
       {
        "a": [
         "is driving",
         "'s driving"
        ],
        "why": "*is driving* — то, что происходит сейчас. А «через неделю в это время» — *will be driving*."
       },
       {
        "a": [
         "will driving",
         "'ll driving"
        ],
        "why": "После *will* нужно *be*, а потом глагол с -ing: will *be* driving."
       }
      ],
      "other": "Впиши will be и глагол с -ing."
     }
    },
    {
     "q": "Don't come at 7 — we ___ (have) dinner then.",
     "answers": [
      "will be having",
      "'ll be having"
     ],
     "why": "В 7 ужин будет идти — *we'll be having* dinner.",
     "wrong": [
      {
       "a": [
        "will have",
        "'ll have"
       ],
       "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *we'll be having*."
      },
      {
       "a": [
        "will be have",
        "'ll be have"
       ],
       "why": "После *will be* — глагол с *-ing*: will be *having*."
      }
     ],
     "other": "Впиши will be и глагол с -ing.",
     "retry": {
      "q": "Don't phone me at 5 — I ___ (do) my homework then.",
      "answers": [
       "will be doing",
       "'ll be doing"
      ],
      "why": "В 5 работа над домашним заданием будет идти — *I'll be doing*.",
      "wrong": [
       {
        "a": [
         "will do",
         "'ll do"
        ],
        "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *I'll be doing*."
       },
       {
        "a": [
         "will be do",
         "'ll be do"
        ],
        "why": "После *will be* — глагол с *-ing*: will be *doing*."
       }
      ],
      "other": "Впиши will be и глагол с -ing."
     }
    },
    {
     "q": "At midnight I ___ (not / sleep). I'll be revising for my exam!",
     "answers": [
      "won't be sleeping",
      "will not be sleeping"
     ],
     "why": "Не: *won't be sleeping* — в полночь я буду не спать, а заниматься.",
     "wrong": [
      {
       "a": [
        "won't sleep",
        "will not sleep"
       ],
       "why": "Нужен процесс в момент (в полночь): *won't be sleeping*."
      },
      {
       "a": [
        "will be not sleeping"
       ],
       "why": "*not* стоит сразу после *will*: will not be sleeping (won't be sleeping)."
      }
     ],
     "other": "Впиши won't be и глагол с -ing.",
     "retry": {
      "q": "Tomorrow at 3 Ann ___ (not / work). She'll be at the dentist.",
      "answers": [
       "won't be working",
       "will not be working"
      ],
      "why": "Не: *won't be working* — в 3 часа Энн не будет работать.",
      "wrong": [
       {
        "a": [
         "won't work",
         "will not work"
        ],
        "why": "Нужен процесс в момент (в 3 часа): *won't be working*."
       },
       {
        "a": [
         "will be not working"
        ],
        "why": "*not* стоит сразу после *will*: will not be working (won't be working)."
       }
      ],
      "other": "Впиши won't be и глагол с -ing."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Вопрос — ответ",
   "say": "Соедини вопрос и ответ.",
   "hint": "Смотри, о ком вопрос: you — отвечают I; Tom — he; your parents — they. Короткий ответ: Yes, … will. / No, … won't.",
   "items": [
    {
     "pairs": [
      {
       "l": "What will you be doing at 10 tomorrow?",
       "r": "I'll be sitting my English exam.",
       "why": "Спрашивают, что ты будешь делать, — отвечаешь I'll be + -ing."
      },
      {
       "l": "Will you be sleeping at 7 on Saturday morning?",
       "r": "No, I won't. I'll be jogging in the park.",
       "why": "Will you…? — короткий ответ No, I won't."
      },
      {
       "l": "Will Tom be playing in the match at 5?",
       "r": "Yes, he will. He's in the team.",
       "why": "Вопрос о Томе — ответ с he: Yes, he will."
      },
      {
       "l": "What will your sister be doing this time next year?",
       "r": "She'll be studying at university.",
       "why": "Вопрос о сестре — ответ с she: She'll be studying."
      },
      {
       "l": "Will your parents be watching the school play tonight?",
       "r": "Yes, they will. They've got front-row seats.",
       "why": "Вопрос о родителях — ответ с they: Yes, they will."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "What will you be doing at 6 tomorrow evening?",
        "r": "I'll be training at the sports centre.",
        "why": "Спрашивают, что ты будешь делать, — отвечаешь I'll be + -ing."
       },
       {
        "l": "Will you be studying at 11 tonight?",
        "r": "No, I won't. I'll be sleeping!",
        "why": "Will you…? — короткий ответ No, I won't."
       },
       {
        "l": "Will Ann be singing in the concert at 8?",
        "r": "Yes, she will. She's the best singer in our class.",
        "why": "Вопрос об Энн — ответ с she: Yes, she will."
       },
       {
        "l": "What will your brother be doing this time next week?",
        "r": "He'll be working at a summer camp.",
        "why": "Вопрос о брате — ответ с he: He'll be working."
       },
       {
        "l": "Will your friends be waiting for us at the station?",
        "r": "Yes, they will. They promised to meet us.",
        "why": "Вопрос о друзьях — ответ с they: Yes, they will."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Отрицание и вопрос",
   "hint": "Не: won't be + глагол-ing. Вопрос: (What / Where) + will + кто + be + глагол-ing?",
   "items": [
    {
     "src": "I'll be working at the café on Saturday.",
     "task": "Сделай отрицание.",
     "answers": [
      "I won't be working at the café on Saturday.",
      "I will not be working at the café on Saturday."
     ],
     "why": "Не: *won't be working*.",
     "wrong": [
      {
       "a": [
        "I will be not working at the café on Saturday."
       ],
       "why": "*not* стоит сразу после *will*: I won't be working."
      },
      {
       "a": [
        "I won't working at the café on Saturday."
       ],
       "why": "Пропущено *be*: I won't *be* working."
      }
     ],
     "other": "Начни с I won't be…",
     "retry": {
      "src": "We'll be revising for the test tomorrow evening.",
      "task": "Сделай отрицание.",
      "answers": [
       "We won't be revising for the test tomorrow evening.",
       "We will not be revising for the test tomorrow evening."
      ],
      "why": "Не: *won't be revising*.",
      "wrong": [
       {
        "a": [
         "We will be not revising for the test tomorrow evening."
        ],
        "why": "*not* стоит сразу после *will*: We won't be revising."
       },
       {
        "a": [
         "We won't revising for the test tomorrow evening."
        ],
        "why": "Пропущено *be*: We won't *be* revising."
       }
      ],
      "other": "Начни с We won't be…"
     }
    },
    {
     "src": "Ann will be studying in the library at 4.",
     "task": "Задай вопрос, который начинается с Will.",
     "answers": [
      "Will Ann be studying in the library at 4?"
     ],
     "why": "Вопрос: *Will* Ann *be studying*…?",
     "wrong": [
      {
       "a": [
        "Will be Ann studying in the library at 4?"
       ],
       "why": "*be* стоит после *Ann*: Will Ann be studying…?"
      },
      {
       "a": [
        "Ann will be studying in the library at 4?"
       ],
       "why": "В вопросе *Will* выходит вперёд: Will Ann be studying…?"
      }
     ],
     "other": "Начни с Will Ann be…",
     "retry": {
      "src": "Tom will be playing football at 5.",
      "task": "Задай вопрос, который начинается с Will.",
      "answers": [
       "Will Tom be playing football at 5?"
      ],
      "why": "Вопрос: *Will* Tom *be playing*…?",
      "wrong": [
       {
        "a": [
         "Will be Tom playing football at 5?"
        ],
        "why": "*be* стоит после *Tom*: Will Tom be playing…?"
       },
       {
        "a": [
         "Tom will be playing football at 5?"
        ],
        "why": "В вопросе *Will* выходит вперёд: Will Tom be playing…?"
       }
      ],
      "other": "Начни с Will Tom be…"
     }
    },
    {
     "src": "(What / you / do / at 9 pm tonight?)",
     "task": "Спроси друга, что он будет делать в это время. Используй слова из скобок.",
     "answers": [
      "What will you be doing at 9 pm tonight?"
     ],
     "why": "Вопрос о процессе в момент будущего: What *will you be doing*…?",
     "wrong": [
      {
       "a": [
        "What will be you doing at 9 pm tonight?"
       ],
       "why": "*be* стоит после *you*: What will you be doing?"
      },
      {
       "a": [
        "What you will be doing at 9 pm tonight?"
       ],
       "why": "В вопросе *will* стоит перед *you*: What will you be doing?"
      },
      {
       "a": [
        "What will you do at 9 pm tonight?"
       ],
       "why": "*will you do* — «что ты сделаешь». Спрашиваем, что будет идти в 9 вечера: *will you be doing*."
      }
     ],
     "other": "Начни с What will you be…",
     "retry": {
      "src": "(Where / your brother / work / this time next year?)",
      "task": "Спроси, где будет работать брат друга. Используй слова из скобок.",
      "answers": [
       "Where will your brother be working this time next year?"
      ],
      "why": "Вопрос о процессе в момент будущего: Where *will your brother be working*…?",
      "wrong": [
       {
        "a": [
         "Where will be your brother working this time next year?"
        ],
        "why": "*be* стоит после *your brother*: Where will your brother be working?"
       },
       {
        "a": [
         "Where your brother will be working this time next year?"
        ],
        "why": "В вопросе *will* стоит перед *your brother*: Where will your brother be working?"
       },
       {
        "a": [
         "Where will your brother work this time next year?"
        ],
        "why": "*This time next year* — процесс в момент будущего: *will … be working*."
       }
      ],
      "other": "Начни с Where will your brother be…"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Когда позвонить?",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "В названный момент действие будет идти — will be + -ing. Вопрос: will + кто + be + -ing? Не: won't be + -ing.",
   "items": [
    {
     "names": [
      "Amy",
      "Leo"
     ],
     "scene": "Эми хочет позвонить Лео завтра, но у Лео завтра экзамен.",
     "lines": [
      {
       "who": 0,
       "t": "Can I call you tomorrow at 10, Leo?"
      },
      {
       "who": 1,
       "t": "Sorry, ___ my Chemistry exam at 10.",
       "opts": [
        {
         "t": "I'll be taking",
         "ok": true,
         "why": "В 10 экзамен будет идти — *I'll be taking*."
        },
        {
         "t": "I'll take",
         "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *I'll be taking*."
        },
        {
         "t": "I'll be take",
         "why": "После *will be* — глагол с *-ing*: I'll be *taking*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh, right! ___ at 6 then?",
       "opts": [
        {
         "t": "What will you be doing",
         "ok": true,
         "why": "Вопрос: What *will you be doing*?"
        },
        {
         "t": "What will be you doing",
         "why": "*be* стоит после *you*: What will you be doing?"
        },
        {
         "t": "What you will be doing",
         "why": "В вопросе *will* стоит перед *you*: What will you be doing?"
        }
       ]
      },
      {
       "who": 1,
       "t": "At 6? I ___! I'll be so tired after the exam.",
       "opts": [
        {
         "t": "will be sleeping",
         "ok": true,
         "why": "В 6 Лео будет спать — процесс: *will be sleeping*."
        },
        {
         "t": "will sleeping",
         "why": "После *will* нужно *be*, а потом глагол с -ing: will *be* sleeping."
        },
        {
         "t": "will be sleep",
         "why": "После *will be* — глагол с *-ing*: will be *sleeping*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Ha-ha! OK, I'll text you. Good luck!"
      }
     ],
     "why": "Действие будет в процессе в момент будущего — will be + -ing. Вопрос: What will you be doing?",
     "retry": {
      "names": [
       "Zoe",
       "Ben"
      ],
      "scene": "Зои хочет зайти к Бену в субботу.",
      "lines": [
       {
        "who": 0,
        "t": "Can I come round on Saturday morning, Ben?"
       },
       {
        "who": 1,
        "t": "Sorry, ___ at the café from 9 till 1.",
        "opts": [
         {
          "t": "I'll be working",
          "ok": true,
          "why": "Утром, когда Зои придёт, работа будет идти: *I'll be working*."
         },
         {
          "t": "I'll work",
          "why": "*will* + глагол — просто факт или решение («сделаю»). А здесь в этот момент действие будет идти: *I'll be working*."
         },
         {
          "t": "I'll be work",
          "why": "После *will be* — глагол с *-ing*: I'll be *working*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And in the afternoon? ___ football?",
        "opts": [
         {
          "t": "Will you be playing",
          "ok": true,
          "why": "Вопрос: *Will you be playing*…?"
         },
         {
          "t": "Will be you playing",
          "why": "*be* стоит после *you*: Will you be playing?"
         },
         {
          "t": "You will be playing",
          "why": "В вопросе *Will* выходит вперёд: Will you be playing?"
         }
        ]
       },
       {
        "who": 1,
        "t": "No, I ___ football this week. My leg hurts.",
        "opts": [
         {
          "t": "won't be playing",
          "ok": true,
          "why": "Не: *won't be playing*."
         },
         {
          "t": "will be not playing",
          "why": "*not* стоит сразу после *will*: won't be playing."
         },
         {
          "t": "won't be play",
          "why": "После *will be* — глагол с *-ing*: won't be *playing*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Poor you! Then I'll come at 3."
       },
       {
        "who": 1,
        "t": "Great! I ___ for you!",
        "opts": [
         {
          "t": "will be waiting",
          "ok": true,
          "why": "В 3 часа Бен будет ждать — процесс: *will be waiting*."
         },
         {
          "t": "will waiting",
          "why": "После *will* нужно *be*, а потом глагол с -ing: will *be* waiting."
         },
         {
          "t": "will be wait",
          "why": "После *will be* — глагол с *-ing*: will be *waiting*."
         }
        ]
       }
      ],
      "why": "Действие будет в процессе в момент будущего — will be + -ing. Вопрос: Will you be playing? Не: won't be playing."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное (можно два слова).",
   "hint": "Future Continuous: will + be + глагол-ing. Не пропусти be и -ing.",
   "items": [
    {
     "s": "This time tomorrow I will lie on a beach in Sochi.",
     "bad": 5,
     "fix": [
      "be lying"
     ],
     "why": "*This time tomorrow* — процесс в момент будущего: I will *be lying* (lie → lying).",
     "wrong": [
      {
       "a": [
        "lying"
       ],
       "why": "Пропущено *be*: will be lying."
      },
      {
       "a": [
        "be lie"
       ],
       "why": "После *will be* — глагол с *-ing*: be *lying*."
      }
     ],
     "retry": {
      "s": "This time next week we will travel around Italy.",
      "bad": 6,
      "fix": [
       "be travelling",
       "be traveling"
      ],
      "why": "*This time next week* — процесс в момент будущего: we will *be travelling*.",
      "wrong": [
       {
        "a": [
         "travelling",
         "traveling"
        ],
        "why": "Пропущено *be*: will be travelling."
       },
       {
        "a": [
         "be travel"
        ],
        "why": "После *will be* — глагол с *-ing*: be *travelling*."
       }
      ]
     }
    },
    {
     "s": "At 8 pm we will be watch the final.",
     "bad": 6,
     "fix": [
      "watching"
     ],
     "why": "После *will be* — глагол с *-ing*: will be *watching*.",
     "wrong": [
      {
       "a": [
        "watches"
       ],
       "why": "После *will be* — глагол с *-ing*: will be *watching*."
      }
     ],
     "retry": {
      "s": "At 6 o'clock Mum will be cook dinner.",
      "bad": 6,
      "fix": [
       "cooking"
      ],
      "why": "После *will be* — глагол с *-ing*: will be *cooking*.",
      "wrong": [
       {
        "a": [
         "cooks"
        ],
        "why": "После *will be* — глагол с *-ing*: will be *cooking*."
       }
      ]
     }
    },
    {
     "s": "This time tomorrow Sam will sitting in the exam hall.",
     "bad": 5,
     "fix": [
      "be sitting"
     ],
     "why": "После *will* нужно *be*, а потом глагол с -ing: Sam will *be sitting*.",
     "wrong": [
      {
       "a": [
        "sit"
       ],
       "why": "*This time tomorrow* — процесс в момент будущего: will *be sitting*."
      }
     ],
     "retry": {
      "s": "Where will they staying this time next week?",
      "bad": 3,
      "fix": [
       "be staying"
      ],
      "why": "После *will* нужно *be*, а потом глагол с -ing: Where will they *be staying*?",
      "wrong": [
       {
        "a": [
         "stay"
        ],
        "why": "*This time next week* — процесс в момент будущего: will they *be staying*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Назван момент и действие в это время будет идти — Future Continuous. Обещание, мнение, решение — Future Simple (will + глагол).",
   "items": [
    {
     "q": "В трёх предложениях нужен Future Continuous (will be + -ing), а в одном — Future Simple (will + глагол). Найди его.",
     "cards": [
      {
       "t": "This time tomorrow I … (fly) to Rome.",
       "why": "Момент в будущем, полёт будет идти: I'll be flying."
      },
      {
       "t": "Don't come at 7 — we … (have) dinner.",
       "why": "В 7 ужин будет идти: we'll be having dinner."
      },
      {
       "t": "I promise I … (help) you with your essay.",
       "ok": true,
       "why": "Обещание — Future Simple: I'll help. Процесса в момент тут нет."
      },
      {
       "t": "Don't call at 9 — Dad … (watch) the news.",
       "why": "В 9 папа будет смотреть новости — процесс: will be watching."
      }
     ],
     "why": "Три предложения — процесс в момент будущего (will be + -ing). Лишнее — обещание (will + глагол).",
     "retry": {
      "q": "В трёх предложениях нужен Future Continuous (will be + -ing), а в одном — Future Simple (will + глагол). Найди его.",
      "cards": [
       {
        "t": "This time next year I … (study) at university.",
        "why": "Момент в будущем, учёба будет идти: I'll be studying."
       },
       {
        "t": "At noon tomorrow we … (sit) in the exam hall.",
        "why": "В полдень будем сидеть на экзамене — процесс: we'll be sitting."
       },
       {
        "t": "I think the test … (be) difficult.",
        "ok": true,
        "why": "*I think* — мнение: Future Simple, the test will be difficult. Процесса в момент тут нет."
       },
       {
        "t": "At 5 o'clock the children … (play) in the park.",
        "why": "В 5 дети будут играть — процесс: will be playing."
       }
      ],
      "why": "Три предложения — процесс в момент будущего (will be + -ing). Лишнее — мнение (will + глагол)."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "say": "Одно слово лишнее.",
   "hint": "will + be + глагол-ing. Вопрос: What + will + кто + be + -ing? Время — в начале или в конце.",
   "items": [
    {
     "ru": "Завтра в это время я буду писать сочинение.",
     "words": [
      "This",
      "time",
      "tomorrow",
      "I",
      "will",
      "be",
      "writing",
      "an",
      "essay."
     ],
     "extra": [
      "am"
     ],
     "answer": "This time tomorrow I will be writing an essay.",
     "alt": [
      "I will be writing an essay this time tomorrow."
     ],
     "why": "Момент в будущем, процесс — *will be writing*.",
     "wrong": [
      {
       "a": "This time tomorrow I be will writing an essay.",
       "why": "Сначала *will*, потом *be*: will be writing."
      }
     ],
     "extraWhy": {
      "am": "Будущее — *will be* writing, am здесь лишнее."
     },
     "other": "Начни с This time tomorrow I will be… или с I will be…",
     "retry": {
      "ru": "В следующую субботу в 10 мы будем играть в баскетбол.",
      "words": [
       "At",
       "10",
       "next",
       "Saturday",
       "we",
       "will",
       "be",
       "playing",
       "basketball."
      ],
      "extra": [
       "are"
      ],
      "answer": "At 10 next Saturday we will be playing basketball.",
      "alt": [
       "We will be playing basketball at 10 next Saturday."
      ],
      "why": "Момент в будущем, процесс — *will be playing*.",
      "wrong": [
       {
        "a": "At 10 next Saturday we be will playing basketball.",
        "why": "Сначала *will*, потом *be*: will be playing."
       }
      ],
      "extraWhy": {
       "are": "Будущее — *will be* playing, are здесь лишнее."
      },
      "other": "Начни с At 10 next Saturday we will be… или с We will be…"
     }
    },
    {
     "ru": "Что ты будешь делать завтра в шесть?",
     "words": [
      "What",
      "will",
      "you",
      "be",
      "doing",
      "at",
      "six",
      "tomorrow?"
     ],
     "extra": [
      "are"
     ],
     "answer": "What will you be doing at six tomorrow?",
     "alt": [
      "What will you be doing tomorrow at six?"
     ],
     "why": "Вопрос: What *will you be doing*?",
     "wrong": [
      {
       "a": "What will be you doing at six tomorrow?",
       "why": "*be* стоит после *you*: will you be doing."
      }
     ],
     "extraWhy": {
      "are": "Вопрос о будущем — *will* you be doing, are здесь лишнее."
     },
     "other": "Начни с What will you be…",
     "retry": {
      "ru": "Где ты будешь работать в это время в следующем году?",
      "words": [
       "Where",
       "will",
       "you",
       "be",
       "working",
       "this",
       "time",
       "next",
       "year?"
      ],
      "extra": [
       "are"
      ],
      "answer": "Where will you be working this time next year?",
      "alt": [],
      "why": "Вопрос: Where *will you be working*?",
      "wrong": [
       {
        "a": "Where will be you working this time next year?",
        "why": "*be* стоит после *you*: will you be working."
       }
      ],
      "extraWhy": {
       "are": "Вопрос о будущем — *will* you be working, are здесь лишнее."
      },
      "other": "Начни с Where will you be…"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: есть ли will, есть ли be, есть ли -ing. В вопросе will стоит перед тем, о ком спрашивают.",
   "items": [
    {
     "q": "Правильно ли составлено предложение?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "This time tomorrow I'll be sitting in the exam hall.",
       "ok": true,
       "why": "Всё верно: will be + -ing.",
       "brief": "will be + -ing."
      },
      {
       "s": "At 6 pm we'll be have dinner.",
       "ok": false,
       "why": "После *will be* — глагол с *-ing*: we'll be *having* dinner.",
       "brief": "Нужно -ing."
      },
      {
       "s": "Will you be working at 9 tomorrow?",
       "ok": true,
       "why": "Всё верно: Will + you + be + -ing?",
       "brief": "Вопрос верный."
      },
      {
       "s": "I won't be sleeping at midnight.",
       "ok": true,
       "why": "Всё верно: won't be + -ing.",
       "brief": "Отрицание верное."
      },
      {
       "s": "Will be Ann playing tennis at 5?",
       "ok": false,
       "why": "*be* стоит после *Ann*: Will Ann be playing tennis at 5?",
       "brief": "Порядок: Will Ann be…"
      }
     ],
     "why": "Future Continuous: will be + глагол-ing; не — won't be + -ing; вопрос — Will + кто + be + -ing?",
     "retry": {
      "q": "Правильно ли составлено предложение?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "This time next week we'll be swimming in the sea.",
        "ok": true,
        "why": "Всё верно: will be + -ing.",
        "brief": "will be + -ing."
       },
       {
        "s": "At 8 pm Dad will watching the match.",
        "ok": false,
        "why": "После *will* нужно *be*, а потом глагол с -ing: Dad will *be* watching.",
        "brief": "Нужно be."
       },
       {
        "s": "What will you be doing at noon?",
        "ok": true,
        "why": "Всё верно: What + will + you + be + -ing?",
        "brief": "Вопрос верный."
       },
       {
        "s": "They won't be studying on Sunday morning.",
        "ok": true,
        "why": "Всё верно: won't be + -ing.",
        "brief": "Отрицание верное."
       },
       {
        "s": "Tomorrow at 10 I will be take my test.",
        "ok": false,
        "why": "После *will be* — глагол с *-ing*: I will be *taking* my test.",
        "brief": "Нужно -ing."
       }
      ],
      "why": "Future Continuous: will be + глагол-ing; не — won't be + -ing; вопрос — Will + кто + be + -ing?"
     }
    }
   ]
  }
 ]
};
