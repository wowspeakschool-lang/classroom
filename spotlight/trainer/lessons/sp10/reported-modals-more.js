/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reported-modals-more",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported Speech: modal verbs",
 "title": "Reported Speech: must → had to, needn't → didn't need to; should не меняется",
 "memo": {
  "rule": "Когда пересказываем чужие слова (He said that…), одни модальные глаголы *меняются*, а другие *остаются как есть*.",
  "tables": [
   {
    "title": "Что меняется, а что нет",
    "head": [
     "Сказали",
     "Пересказываем"
    ],
    "rows": [
     [
      "*надо:*\n\"You {b:must} charge it.\"",
      "He said I {o:had to} charge it.\nОн сказал, что мне надо его зарядить."
     ],
     [
      "*наверное:*\n\"It {b:must} be a virus.\"",
      "He said it {g:must} be a virus.\nОн сказал, что это, наверное, вирус."
     ],
     [
      "*не нужно сейчас:*\n\"You {b:needn't} print it.\"",
      "She said I {o:didn't need to} print it.\n= I {o:didn't have to} print it.\nОна сказала, что можно не печатать."
     ],
     [
      "*не нужно потом:*\n\"You {b:needn't} come tomorrow.\"",
      "She said I {o:wouldn't have to} come the next day.\nОна сказала, что назавтра можно не приходить."
     ]
    ]
   },
   {
    "title": "Что остаётся как есть",
    "head": [
     "Слова",
     "Пересказываем"
    ],
    "rows": [
     [
      "{g:would}, {g:could},\n{g:used to}",
      "He said he {g:used to} play chess online.\nОн сказал, что раньше играл в шахматы онлайн."
     ],
     [
      "{g:should}, {g:ought to},\n{g:had better}",
      "Dad said I {g:should} back up my files.\nПапа сказал, что мне стоит сохранить копии файлов."
     ],
     [
      "{g:might}, {g:mustn't}",
      "Mum said I {g:mustn't} open strange emails.\nМама сказала, что мне нельзя открывать странные письма."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "He said we have to switch off our phones.",
    "good": "He said we had to switch off our phones.",
    "why": "«Надо» при пересказе — *had to*."
   },
   {
    "bad": "She said the printer had to be broken.",
    "good": "She said the printer must be broken.",
    "why": "«Наверное» — must не меняется."
   },
   {
    "bad": "Tom said we would better hurry.",
    "good": "Tom said we had better hurry.",
    "why": "had better не меняется."
   }
  ],
  "remember": "Меняются только {b:must} «надо» → {o:had to} и {b:needn't} → {o:didn't need to} (о будущем — {o:wouldn't have to}). Остальные из этого урока остаются как есть.",
  "note": "must в значении «надо» можно и оставить: He said I *must* charge it — тоже верно. will, can, may при пересказе тоже меняются — это в уроке про will → would, can → could.",
  "examples": [
   {
    "en": "\"You must update the app.\" → He said I had to update the app.",
    "ru": "Он сказал, что мне надо обновить приложение."
   },
   {
    "en": "\"Someone must be using my password.\" → Kate said someone must be using her password.",
    "ru": "Кейт сказала, что кто-то, наверное, пользуется её паролем."
   },
   {
    "en": "\"You needn't buy a new mouse.\" → Dad said I didn't need to buy a new mouse.",
    "ru": "Папа сказал, что мне не нужно покупать новую мышь."
   },
   {
    "en": "\"You'd better save your work.\" → The teacher said we had better save our work.",
    "ru": "Учитель сказал, что нам лучше сохранить работу."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Как это пересказать?",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "q": "\"You must save your files now,\" said Mr Harris. → Mr Harris said we ___ save our files then.",
     "opts": [
      {
       "t": "had to",
       "ok": true,
       "why": "«Надо» — обязанность. При пересказе *must → had to*."
      },
      {
       "t": "have to",
       "why": "Слова пересказываем в прошлом (said), поэтому *have to → had to*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно». А учитель сказал, что *надо*: *had to*."
      }
     ],
     "retry": {
      "q": "\"You must turn off the computers before you leave,\" said the librarian. → The librarian said we ___ turn off the computers before we left.",
      "opts": [
       {
        "t": "had to",
        "ok": true,
        "why": "«Надо» — обязанность. При пересказе *must → had to*."
       },
       {
        "t": "have to",
        "why": "Слова пересказываем в прошлом (said), поэтому *have to → had to*."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно». А библиотекарь сказала, что *надо*: *had to*."
       }
      ]
     }
    },
    {
     "q": "\"The battery must be dead,\" said Laura. → Laura said the battery ___ dead.",
     "opts": [
      {
       "t": "must be",
       "ok": true,
       "why": "Здесь must — «наверное» (догадка). Такое must *не меняется*."
      },
      {
       "t": "had to be",
       "why": "*had to* — «надо было». А Лора догадывается: «наверное, сел» — *must be*."
      },
      {
       "t": "must was",
       "why": "После must глагол без изменений: *must be*."
      }
     ],
     "retry": {
      "q": "\"Someone must be using my password,\" said Steve. → Steve said someone ___ his password.",
      "opts": [
       {
        "t": "must be using",
        "ok": true,
        "why": "Здесь must — «наверное» (догадка). Такое must *не меняется*."
       },
       {
        "t": "had to be using",
        "why": "*had to* — «надо было». А Стив догадывается: «наверное, кто-то пользуется» — *must be using*."
       },
       {
        "t": "must was using",
        "why": "После must глагол без изменений: *must be using*."
       }
      ]
     }
    },
    {
     "q": "\"You ought to read the instructions first,\" Dad told me. → Dad told me I ___ read the instructions first.",
     "opts": [
      {
       "t": "ought to",
       "ok": true,
       "why": "*ought to* при пересказе не меняется."
      },
      {
       "t": "oughted to",
       "why": "Такой формы нет. *ought to* не меняется: ought to."
      },
      {
       "t": "had to",
       "why": "*had to* — «надо было», это пересказ must. Папа дал совет — *ought to* остаётся."
      }
     ],
     "retry": {
      "q": "\"You should ask an expert,\" my uncle told me. → My uncle told me I ___ ask an expert.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "*should* при пересказе не меняется."
       },
       {
        "t": "shoulded",
        "why": "Такой формы нет. *should* не меняется: should."
       },
       {
        "t": "had to",
        "why": "*had to* — «надо было», это пересказ must. Дядя дал совет — *should* остаётся."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняется или нет?",
   "say": "Разложи слова из прямой речи: изменятся ли они, когда мы перескажем их после said?",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "cols": [
      "Меняется",
      "Остаётся как есть"
     ],
     "why": "Меняются must («надо») и needn't. would, could, used to, mustn't, should, might, ought to, had better и must («наверное») — не меняются.",
     "cards": [
      {
       "t": "must (= надо)",
       "c": 0,
       "why": "must «надо» → *had to*."
      },
      {
       "t": "needn't",
       "c": 0,
       "why": "needn't → *didn't need to / didn't have to* (о будущем — wouldn't have to)."
      },
      {
       "t": "must (= наверное)",
       "c": 1,
       "why": "Догадка: must не меняется."
      },
      {
       "t": "should",
       "c": 1,
       "why": "should не меняется."
      },
      {
       "t": "had better",
       "c": 1,
       "why": "had better не меняется."
      },
      {
       "t": "mustn't",
       "c": 1,
       "why": "mustn't («нельзя») не меняется."
      },
      {
       "t": "used to",
       "c": 1,
       "why": "used to не меняется."
      }
     ],
     "retry": {
      "cols": [
       "Меняется",
       "Остаётся как есть"
      ],
      "why": "Меняются must («надо») и needn't. would, could, used to, mustn't, should, might, ought to, had better и must («наверное») — не меняются.",
      "cards": [
       {
        "t": "You must sign in.",
        "c": 0,
        "why": "must «надо» → *had to* sign in."
       },
       {
        "t": "You needn't pay.",
        "c": 0,
        "why": "needn't → *didn't need to* pay."
       },
       {
        "t": "It must be broken.",
        "c": 1,
        "why": "Догадка «наверное»: must не меняется."
       },
       {
        "t": "It might crash.",
        "c": 1,
        "why": "might не меняется."
       },
       {
        "t": "You ought to rest.",
        "c": 1,
        "why": "ought to не меняется."
       },
       {
        "t": "I could help.",
        "c": 1,
        "why": "could не меняется."
       },
       {
        "t": "I would buy it.",
        "c": 1,
        "why": "would не меняется."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальный глагол",
   "say": "Перескажи слова. Впиши модальный глагол в нужной форме (1–4 слова).",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "q": "\"You needn't print the photos, Kate.\" → Mum told Kate that she ___ print the photos.",
     "answers": [
      "didn't need to",
      "didn't have to",
      "did not need to",
      "did not have to"
     ],
     "why": "needn't («не нужно» сейчас) → *didn't need to* или *didn't have to*.",
     "wrong": [
      {
       "a": [
        "doesn't need to",
        "doesn't have to",
        "don't need to"
       ],
       "why": "Пересказываем после told (прошлое), поэтому *didn't need to*."
      },
      {
       "a": [
        "needn't",
        "need not"
       ],
       "why": "Здесь тренируем, как needn't меняется при пересказе: *didn't need to / didn't have to*."
      },
      {
       "a": [
        "mustn't"
       ],
       "why": "*mustn't* — «нельзя». А мама сказала «можно не печатать»: *didn't need to*."
      }
     ],
     "other": "needn't при пересказе → didn't need to / didn't have to.",
     "retry": {
      "q": "\"You needn't bring your laptops, everyone.\" → The teacher said that we ___ bring our laptops.",
      "answers": [
       "didn't need to",
       "didn't have to",
       "did not need to",
       "did not have to"
      ],
      "why": "needn't («не нужно» сейчас) → *didn't need to* или *didn't have to*.",
      "wrong": [
       {
        "a": [
         "don't need to",
         "don't have to"
        ],
        "why": "Пересказываем после said (прошлое), поэтому *didn't need to*."
       },
       {
        "a": [
         "needn't",
         "need not"
        ],
        "why": "Здесь тренируем, как needn't меняется при пересказе: *didn't need to / didn't have to*."
       },
       {
        "a": [
         "mustn't"
        ],
        "why": "*mustn't* — «нельзя». А учитель сказал «можно не приносить»: *didn't need to*."
       }
      ],
      "other": "needn't при пересказе → didn't need to / didn't have to."
     }
    },
    {
     "q": "\"You needn't come to the computer club tomorrow.\" → Mr Harris said we ___ come to the computer club the next day.",
     "answers": [
      "wouldn't have to",
      "would not have to"
     ],
     "why": "needn't о будущем (tomorrow → the next day) → *wouldn't have to*.",
     "wrong": [
      {
       "a": [
        "didn't need to",
        "didn't have to"
       ],
       "why": "Так пересказывают needn't о настоящем. Здесь речь о будущем (tomorrow): *wouldn't have to*."
      },
      {
       "a": [
        "won't have to",
        "will not have to"
       ],
       "why": "После said будущее сдвигается: will → would. Нужно *wouldn't have to*."
      }
     ],
     "other": "needn't о будущем → wouldn't have to.",
     "retry": {
      "q": "\"You needn't hand in your projects next week.\" → Ms Clark said we ___ hand in our projects the following week.",
      "answers": [
       "wouldn't have to",
       "would not have to"
      ],
      "why": "needn't о будущем (next week → the following week) → *wouldn't have to*.",
      "wrong": [
       {
        "a": [
         "didn't need to",
         "didn't have to"
        ],
        "why": "Так пересказывают needn't о настоящем. Здесь речь о будущем (next week): *wouldn't have to*."
       },
       {
        "a": [
         "won't have to",
         "will not have to"
        ],
        "why": "После said будущее сдвигается: will → would. Нужно *wouldn't have to*."
       }
      ],
      "other": "needn't о будущем → wouldn't have to."
     }
    },
    {
     "q": "\"You must update the program today.\" → The engineer told us we ___ update the program that day.",
     "answers": [
      "had to",
      "must"
     ],
     "why": "must «надо» → *had to* (можно оставить must).",
     "wrong": [
      {
       "a": [
        "have to",
        "has to"
       ],
       "why": "Пересказываем после told (прошлое): *had to*."
      },
      {
       "a": [
        "musted",
        "must to",
        "had to to"
       ],
       "why": "Нужно *had to* (или must). После must частица to не ставится."
      },
      {
       "a": [
        "needn't",
        "didn't need to"
       ],
       "why": "Инженер сказал «надо», а не «не нужно»: *had to*."
      }
     ],
     "other": "must «надо» → had to.",
     "retry": {
      "q": "\"You must change your password today,\" said Dad. → Dad said I ___ change my password that day.",
      "answers": [
       "had to",
       "must"
      ],
      "why": "must «надо» → *had to* (можно оставить must).",
      "wrong": [
       {
        "a": [
         "have to",
         "has to"
        ],
        "why": "Пересказываем после said (прошлое): *had to*."
       },
       {
        "a": [
         "musted",
         "must to",
         "had to to"
        ],
        "why": "Нужно *had to* (или must). После must частица to не ставится."
       },
       {
        "a": [
         "needn't",
         "didn't need to"
        ],
        "why": "Папа сказал «надо», а не «не нужно»: *had to*."
       }
      ],
      "other": "must «надо» → had to."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что сказал мастер?",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "names": [
      "Kate",
      "Mark"
     ],
     "scene": "Кейт отнесла ноутбук в ремонт. Марк спрашивает, что сказал мастер.",
     "lines": [
      {
       "who": 1,
       "t": "So what did the repairman say about your laptop?"
      },
      {
       "who": 0,
       "t": "He said it ___ have a virus.",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Мастер догадывается («наверное, вирус») — must не меняется."
        },
        {
         "t": "had to",
         "why": "*had to* — «надо было». А это догадка: *must*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Oh no! Did he say you needed a new one?"
      },
      {
       "who": 0,
       "t": "No, he said I ___ buy a new one. He can clean it.",
       "opts": [
        {
         "t": "didn't need to",
         "ok": true,
         "why": "«Не нужно» сейчас: needn't → *didn't need to*."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Мастер сказал «не нужно»: *didn't need to*."
        },
        {
         "t": "needn't to",
         "why": "После needn't частицы to не бывает. При пересказе — *didn't need to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Great! Anything else?"
      },
      {
       "who": 0,
       "t": "He said I ___ open emails from strangers any more.",
       "opts": [
        {
         "t": "mustn't",
         "ok": true,
         "why": "«Нельзя» — mustn't не меняется."
        },
        {
         "t": "didn't have to",
         "why": "*didn't have to* — «не нужно было». А мастер запретил: *mustn't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "And he said I ___ install a good antivirus program.",
       "opts": [
        {
         "t": "had better",
         "ok": true,
         "why": "Совет «лучше бы» — had better не меняется."
        },
        {
         "t": "would better",
         "why": "Такого сочетания нет. Совет — *had better*, он не меняется."
        }
       ]
      }
     ],
     "why": "must «наверное» и mustn't, had better не меняются; needn't → didn't need to.",
     "retry": {
      "names": [
       "Emma",
       "Dan"
      ],
      "scene": "Дэн был на уроке информатики, а Эмма болела. Он пересказывает, что сказал учитель.",
      "lines": [
       {
        "who": 0,
        "t": "What did Mr Harris say about the project?"
       },
       {
        "who": 1,
        "t": "He said we ___ finish it by Friday.",
        "opts": [
         {
          "t": "had to",
          "ok": true,
          "why": "«Надо» → *had to*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». А учитель сказал, что *надо* закончить: *had to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Do we need to make a video?"
       },
       {
        "who": 1,
        "t": "No, he said we ___ make a video. Slides are enough.",
        "opts": [
         {
          "t": "didn't have to",
          "ok": true,
          "why": "«Не нужно» сейчас: needn't → *didn't have to*."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя». А учитель сказал «не нужно»: *didn't have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And who's going to help us?"
       },
       {
        "who": 1,
        "t": "He said his assistant ___ help us after school.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "might («возможно») не меняется."
         },
         {
          "t": "mights",
          "why": "У might не бывает -s. Он не меняется: *might*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Oh, and he said we ___ to use the school printer, not our own.",
        "opts": [
         {
          "t": "ought",
          "ok": true,
          "why": "*ought to* не меняется."
         },
         {
          "t": "must",
          "why": "После must не ставится to. Здесь — *ought to*, он не меняется."
         }
        ]
       }
      ],
      "why": "must «надо» → had to; needn't → didn't have to; might и ought to не меняются."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "Перепиши в косвенной речи. that можно ставить, а можно пропустить.",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "src": "\"You should back up your files,\" Mr Harris told us.",
     "task": "Начни так: Mr Harris told us …",
     "answers": [
      "Mr Harris told us we should back up our files.",
      "Mr Harris told us that we should back up our files."
     ],
     "why": "should не меняется; you → *we*, your → *our*.",
     "wrong": [
      {
       "a": [
        "Mr Harris told us we should back up your files.",
        "Mr Harris told us that we should back up your files."
       ],
       "why": "your тоже меняется: учитель говорил нам — значит, *our* files."
      },
      {
       "a": [
        "Mr Harris told us we had to back up our files.",
        "Mr Harris told us that we had to back up our files."
       ],
       "why": "Это был совет (should), а не «надо». should не меняется."
      },
      {
       "a": [
        "Mr Harris told us you should back up your files.",
        "Mr Harris told us that you should back up your files."
       ],
       "why": "Пересказываем от себя: you → *we*, your → *our*."
      }
     ],
     "other": "should не меняется; местоимения — с точки зрения того, кто пересказывает.",
     "retry": {
      "src": "\"You ought to charge your phone,\" Mum told me.",
      "task": "Начни так: Mum told me …",
      "answers": [
       "Mum told me I ought to charge my phone.",
       "Mum told me that I ought to charge my phone."
      ],
      "why": "ought to не меняется; you → *I*, your → *my*.",
      "wrong": [
       {
        "a": [
         "Mum told me I ought to charge your phone.",
         "Mum told me that I ought to charge your phone."
        ],
        "why": "your тоже меняется: мама говорила мне — значит, *my* phone."
       },
       {
        "a": [
         "Mum told me you ought to charge your phone.",
         "Mum told me that you ought to charge your phone."
        ],
        "why": "Пересказываем от себя: you → *I*, your → *my*."
       }
      ],
      "other": "ought to не меняется; местоимения — с точки зрения того, кто пересказывает."
     }
    },
    {
     "src": "\"You mustn't share your password,\" Dad said to me.",
     "task": "Начни так: Dad told me …",
     "answers": [
      "Dad told me I mustn't share my password.",
      "Dad told me that I mustn't share my password.",
      "Dad told me I must not share my password.",
      "Dad told me that I must not share my password."
     ],
     "why": "mustn't («нельзя») не меняется; you → *I*, your → *my*.",
     "wrong": [
      {
       "a": [
        "Dad told me I didn't have to share my password.",
        "Dad told me that I didn't have to share my password."
       ],
       "why": "didn't have to — «не нужно». А папа запретил: *mustn't* — оно не меняется."
      },
      {
       "a": [
        "Dad told me I mustn't share your password.",
        "Dad told me that I mustn't share your password."
       ],
       "why": "your тоже меняется: *my* password."
      }
     ],
     "other": "mustn't не меняется.",
     "retry": {
      "src": "\"You mustn't download games from that website,\" my brother said to me.",
      "task": "Начни так: My brother told me …",
      "answers": [
       "My brother told me I mustn't download games from that website.",
       "My brother told me that I mustn't download games from that website.",
       "My brother told me I must not download games from that website.",
       "My brother told me that I must not download games from that website."
      ],
      "why": "mustn't («нельзя») не меняется; you → *I*.",
      "wrong": [
       {
        "a": [
         "My brother told me I didn't have to download games from that website.",
         "My brother told me that I didn't have to download games from that website."
        ],
        "why": "didn't have to — «не нужно». А брат запретил: *mustn't* — оно не меняется."
       },
       {
        "a": [
         "My brother told me you mustn't download games from that website.",
         "My brother told me that you mustn't download games from that website."
        ],
        "why": "Пересказываем от себя: you → *I*."
       }
      ],
      "other": "mustn't не меняется."
     }
    },
    {
     "src": "\"It might be a problem with the cable,\" said Steve.",
     "task": "Начни так: Steve said …",
     "answers": [
      "Steve said it might be a problem with the cable.",
      "Steve said that it might be a problem with the cable."
     ],
     "why": "might не меняется.",
     "wrong": [
      {
       "a": [
        "Steve said it might was a problem with the cable.",
        "Steve said that it might was a problem with the cable."
       ],
       "why": "После might — be, без изменений: *might be*."
      },
      {
       "a": [
        "Steve said it must be a problem with the cable.",
        "Steve said that it must be a problem with the cable."
       ],
       "why": "Стив сказал might («возможно»), а не must («наверное»). might не меняется."
      }
     ],
     "other": "might не меняется.",
     "retry": {
      "src": "\"The website could be down,\" said Laura.",
      "task": "Начни так: Laura said …",
      "answers": [
       "Laura said the website could be down.",
       "Laura said that the website could be down."
      ],
      "why": "could не меняется.",
      "wrong": [
       {
        "a": [
         "Laura said the website could was down.",
         "Laura said that the website could was down."
        ],
        "why": "После could — be, без изменений: *could be*."
       },
       {
        "a": [
         "Laura said the website can be down.",
         "Laura said that the website can be down."
        ],
        "why": "Лора сказала could — оно при пересказе не меняется: *could*."
       }
      ],
      "other": "could не меняется."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что изменится?",
   "say": "Это слова учителя информатики. Ты будешь пересказывать их одноклассникам.",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "task": "Нажми на модальные глаголы, которые при пересказе изменятся.",
     "text": "You must switch off your phones. You mustn't eat near the computers. You should save your work often. You needn't bring your laptops.",
     "ok": [
      1,
      19
     ],
     "notes": {
      "7": "mustn't («нельзя») не меняется.",
      "13": "should не меняется."
     },
     "why": "Меняются must («надо») → had to и needn't → didn't need to. mustn't и should остаются как есть.",
     "retry": {
      "task": "Нажми на модальные глаголы, которые при пересказе изменятся.",
      "text": "You must wear headphones in the lab. You needn't print your essays. You might need a password. You'd better ask me first.",
      "ok": [
       1,
       8
      ],
      "notes": {
       "13": "might не меняется.",
       "17": "'d better = had better, он не меняется."
      },
      "why": "Меняются must («надо») → had to и needn't → didn't need to. might и had better ('d better) остаются как есть."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом пересказе одна ошибка.",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "s": "Last week Mr Harris said that we have to finish the project by the end of the lesson.",
     "bad": 7,
     "fix": [
      "had"
     ],
     "why": "Пересказываем после said: must / have to → *had to*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "Пересказываем в прошлом: *had to*."
      }
     ],
     "pick": {
      "4": "said стоит правильно.",
      "9": "finish стоит правильно: после had to — глагол без изменений."
     },
     "retry": {
      "s": "Yesterday the coach said that we have to warm up before the match.",
      "bad": 6,
      "fix": [
       "had"
      ],
      "why": "Пересказываем после said: must / have to → *had to*.",
      "wrong": [
       {
        "a": [
         "has"
        ],
        "why": "Пересказываем в прошлом: *had to*."
       }
      ],
      "pick": {
       "3": "said стоит правильно.",
       "8": "warm стоит правильно: после had to — глагол без изменений."
      }
     }
    },
    {
     "s": "Laura said that her tablet must had a virus.",
     "bad": 6,
     "fix": [
      "have"
     ],
     "why": "Догадка «наверное»: must не меняется, после него — глагол без изменений: must *have*.",
     "wrong": [
      {
       "a": [
        "has"
       ],
       "why": "После must — глагол без -s: must *have*."
      }
     ],
     "pick": {
      "5": "must здесь — догадка «наверное», оно не меняется. Ошибка в следующем слове."
     },
     "retry": {
      "s": "Steve said that the printer must was broken.",
      "bad": 6,
      "fix": [
       "be"
      ],
      "why": "Догадка «наверное»: must не меняется, после него — be: must *be* broken.",
      "wrong": [
       {
        "a": [
         "is"
        ],
        "why": "После must — be: must *be* broken."
       }
      ],
      "pick": {
       "5": "must здесь — догадка «наверное», оно не меняется. Ошибка в следующем слове."
      }
     }
    },
    {
     "s": "Grandad said that he use to write letters by hand.",
     "bad": 4,
     "fix": [
      "used"
     ],
     "why": "*used to* не меняется: he *used* to write.",
     "wrong": [
      {
       "a": [
        "uses",
        "using"
       ],
       "why": "Правильно — *used* to."
      }
     ],
     "pick": {
      "6": "write стоит правильно: после used to — глагол без изменений."
     },
     "retry": {
      "s": "Mum said that she would buys me a new keyboard.",
      "bad": 5,
      "fix": [
       "buy"
      ],
      "why": "would не меняется, после него — глагол без изменений: would *buy*.",
      "wrong": [
       {
        "a": [
         "bought",
         "buying",
         "to buy"
        ],
        "why": "После would — глагол без изменений, без to: would *buy*."
       }
      ],
      "pick": {
       "4": "would стоит правильно — он не меняется. Ошибка в следующем слове."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "q": "Верно ли пересказаны слова?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "must «надо» → had to; needn't → didn't need to / wouldn't have to; must «наверное» и should, might, mustn't, had better, used to — не меняются.",
     "rows": [
      {
       "s": "\"You must sign the form.\" → She said I had to sign the form.",
       "ok": true,
       "why": "must «надо» → had to. Верно.",
       "brief": "must «надо» → had to."
      },
      {
       "s": "\"He must be at the IT club.\" → She said he had to be at the IT club.",
       "ok": false,
       "why": "Это догадка «наверное». Такое must не меняется: he *must be* at the IT club.",
       "brief": "Догадка: must остаётся."
      },
      {
       "s": "\"You needn't pay for the app.\" → He said I didn't have to pay for the app.",
       "ok": true,
       "why": "needn't → didn't have to. Верно.",
       "brief": "needn't → didn't have to."
      },
      {
       "s": "\"You'd better ask your parents.\" → He said I had better ask my parents.",
       "ok": true,
       "why": "had better не меняется. Верно.",
       "brief": "had better не меняется."
      },
      {
       "s": "\"You should charge it.\" → She said I would should charge it.",
       "ok": false,
       "why": "should не меняется и ничего к нему не добавляется: I *should* charge it.",
       "brief": "should не меняется."
      }
     ],
     "retry": {
      "q": "Верно ли пересказаны слова?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "must «надо» → had to; needn't → didn't need to / wouldn't have to; must «наверное» и should, might, mustn't, had better, used to — не меняются.",
      "rows": [
       {
        "s": "\"You must wear a helmet.\" → He said I had to wear a helmet.",
        "ok": true,
        "why": "must «надо» → had to. Верно.",
        "brief": "must «надо» → had to."
       },
       {
        "s": "\"It must be very expensive.\" → She said it had to be very expensive.",
        "ok": false,
        "why": "Это догадка «наверное». Такое must не меняется: it *must be* very expensive.",
        "brief": "Догадка: must остаётся."
       },
       {
        "s": "\"You needn't come tomorrow.\" → She said I wouldn't have to come the next day.",
        "ok": true,
        "why": "needn't о будущем → wouldn't have to. Верно.",
        "brief": "О будущем — wouldn't have to."
       },
       {
        "s": "\"You mustn't touch the wires.\" → He said I didn't need to touch the wires.",
        "ok": false,
        "why": "mustn't — «нельзя», а didn't need to — «не нужно». mustn't не меняется: I *mustn't* touch the wires.",
        "brief": "mustn't не меняется."
       },
       {
        "s": "\"I used to repair radios.\" → He said he used to repair radios.",
        "ok": true,
        "why": "used to не меняется. Верно.",
        "brief": "used to не меняется."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "ru": "Папа сказал, что мне не нужно покупать новый ноутбук.",
     "words": [
      "Dad",
      "said",
      "I",
      "didn't",
      "need",
      "to",
      "buy",
      "a",
      "new",
      "laptop"
     ],
     "extra": [
      "needn't"
     ],
     "answer": "Dad said I didn't need to buy a new laptop.",
     "why": "needn't при пересказе → *didn't need to*.",
     "extraWhy": {
      "needn't": "needn't при пересказе меняется на didn't need to."
     },
     "other": "needn't → didn't need to.",
     "retry": {
      "ru": "Мама сказала, что мне не нужно заряжать планшет.",
      "words": [
       "Mum",
       "said",
       "I",
       "didn't",
       "need",
       "to",
       "charge",
       "the",
       "tablet"
      ],
      "extra": [
       "needn't"
      ],
      "answer": "Mum said I didn't need to charge the tablet.",
      "why": "needn't при пересказе → *didn't need to*.",
      "extraWhy": {
       "needn't": "needn't при пересказе меняется на didn't need to."
      },
      "other": "needn't → didn't need to."
     }
    },
    {
     "ru": "Учитель сказал, что нам надо выключить компьютеры.",
     "words": [
      "the",
      "teacher",
      "said",
      "we",
      "had",
      "to",
      "switch",
      "off",
      "the",
      "computers"
     ],
     "extra": [
      "have"
     ],
     "answer": "The teacher said we had to switch off the computers.",
     "alt": [
      "The teacher said we had to switch the computers off."
     ],
     "why": "must / have to «надо» → *had to*.",
     "extraWhy": {
      "have": "После said — прошлое: had to, а не have to."
     },
     "other": "«Надо» → had to.",
     "retry": {
      "ru": "Тренер сказал, что нам надо тренироваться каждый день.",
      "words": [
       "the",
       "coach",
       "said",
       "we",
       "had",
       "to",
       "train",
       "every",
       "day"
      ],
      "extra": [
       "have"
      ],
      "answer": "The coach said we had to train every day.",
      "why": "must / have to «надо» → *had to*.",
      "extraWhy": {
       "have": "После said — прошлое: had to, а не have to."
      },
      "other": "«Надо» → had to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Было → стало",
   "say": "Соедини слова из прямой речи с тем, как их перескажут.",
   "hint": "При пересказе *must* («надо») → *had to* (можно оставить must); *must* («наверное») не меняется. *needn't* → *didn't need to / didn't have to*, а о будущем — *wouldn't have to*. would, could, used to, mustn't, should, might, ought to, had better — не меняются.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"You must go.\" (надо)",
       "r": "He said I had to go.",
       "why": "must «надо» → had to."
      },
      {
       "l": "\"You needn't go.\"",
       "r": "He said I didn't need to go.",
       "why": "needn't → didn't need to."
      },
      {
       "l": "\"You needn't go tomorrow.\"",
       "r": "He said I wouldn't have to go the next day.",
       "why": "needn't о будущем → wouldn't have to."
      },
      {
       "l": "\"You mustn't go.\"",
       "r": "He said I mustn't go.",
       "why": "mustn't не меняется."
      },
      {
       "l": "\"You'd better go.\"",
       "r": "He said I had better go.",
       "why": "had better не меняется."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"You must pay.\" (надо)",
        "r": "She said I had to pay.",
        "why": "must «надо» → had to."
       },
       {
        "l": "\"You needn't pay.\"",
        "r": "She said I didn't have to pay.",
        "why": "needn't → didn't have to."
       },
       {
        "l": "\"You needn't pay next month.\"",
        "r": "She said I wouldn't have to pay the following month.",
        "why": "needn't о будущем → wouldn't have to."
       },
       {
        "l": "\"You should pay.\"",
        "r": "She said I should pay.",
        "why": "should не меняется."
       },
       {
        "l": "\"It must be expensive.\" (наверное)",
        "r": "She said it must be expensive.",
        "why": "Догадка «наверное» — must не меняется."
       }
      ]
     }
    }
   ]
  }
 ]
};
