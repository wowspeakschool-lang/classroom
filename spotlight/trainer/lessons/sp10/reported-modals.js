/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-reported-modals",
 "grade": 10,
 "group": "10+",
 "module": "Module 8 · Technology",
 "topic": "Reported Speech: modal verbs",
 "title": "Reported Speech: can → could, may → might, will / shall → would",
 "memo": {
  "rule": "В пересказе через *said* модальные глаголы тоже делают *шаг назад*: will → would, can → could, may → might. А *shall* меняется по смыслу.",
  "table": {
   "head": [
    "Было",
    "Стало",
    "Пример"
   ],
   "rows": [
    [
     "{b:will}",
     "{o:would}",
     "\"I {b:will} help you.\"\nHe said he {o:would} help me.\nОн сказал, что поможет мне."
    ],
    [
     "{b:can}",
     "{o:could}",
     "\"I {b:can} fix it.\"\nShe said she {o:could} fix it.\nОна сказала, что может это починить."
    ],
    [
     "{b:can}\nо будущем",
     "{o:would be able to}\nили {o:could}",
     "\"I {b:can} come tomorrow.\"\nHe said he {o:would be able to} come the next day.\nОн сказал, что сможет прийти на следующий день."
    ],
    [
     "{b:may}",
     "{o:might}\n(разрешение — {o:could})",
     "\"It {b:may} rain.\"\nShe said it {o:might} rain.\nОна сказала, что может пойти дождь."
    ]
   ]
  },
  "tables": [
   {
    "title": "shall — смотря что значит",
    "head": [
     "",
     "Пример"
    ],
    "rows": [
     [
      "Сообщает о будущем → {o:would}",
      "\"We {b:shall} land at six.\"\nThe pilot said we {o:would} land at six.\nПилот сказал, что мы приземлимся в шесть."
     ],
     [
      "Просит совета → {o:should}",
      "\"What {b:shall} I do?\"\nShe asked what she {o:should} do.\nОна спросила, что ей делать."
     ],
     [
      "Предлагает помощь → {o:offered to}",
      "\"{b:Shall} I carry your bag?\"\nHe {o:offered to} carry my bag.\nОн предложил понести мою сумку."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Ann said she can fix my phone.",
    "good": "Ann said she could fix my phone.",
    "why": "После *said* can → *could*."
   },
   {
    "bad": "Tom said he will call me.",
    "good": "Tom said he would call me.",
    "why": "will → *would*."
   },
   {
    "bad": "\"Shall I help?\" → He said he shall help.",
    "good": "He offered to help.",
    "why": "«Shall I…?» — предложение помощи → *offered to*."
   }
  ],
  "remember": "{b:will / shall} → {o:would}, {b:can} → {o:could}, {b:may} → {o:might}. «{b:Shall I…?}» — предлагаю помощь → {o:offered to} + глагол.",
  "note": "После offered — to + глагол: offered *to help* me (не offered me to help).",
  "examples": [
   {
    "en": "\"I'll send you the photos,\" said Max. → Max said he would send me the photos.",
    "ru": "Макс сказал, что пришлёт мне фотографии."
   },
   {
    "en": "\"I can't open this file,\" said Kate. → Kate said she couldn't open the file.",
    "ru": "Кейт сказала, что не может открыть файл."
   },
   {
    "en": "\"The update may take an hour,\" said Dad. → Dad said the update might take an hour.",
    "ru": "Папа сказал, что обновление может занять час."
   },
   {
    "en": "\"Shall I set up your new phone?\" asked Jack. → Jack offered to set up my new phone.",
    "ru": "Джек предложил настроить мой новый телефон."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери модальный глагол",
   "hint": "can → *could*, may → *might*, will → *would*. «Shall I…?» (предлагаю помочь) → *offered to*.",
   "items": [
    {
     "q": "\"I can repair your phone,\" said Mark. → Mark said he ___ repair my phone.",
     "opts": [
      {
       "t": "could",
       "ok": true,
       "why": "can → *could*: после said модальный глагол делает шаг назад."
      },
      {
       "t": "can",
       "why": "После *said* can делает шаг назад: *could*."
      },
      {
       "t": "would can",
       "why": "Два модальных подряд не ставят. can → *could*."
      }
     ],
     "retry": {
      "q": "\"I can type very fast,\" said Jane. → Jane said she ___ type very fast.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "can → *could*."
       },
       {
        "t": "can",
        "why": "После *said* can делает шаг назад: *could*."
       },
       {
        "t": "would can",
        "why": "Два модальных подряд не ставят. can → *could*."
       }
      ]
     }
    },
    {
     "q": "\"It may snow tonight,\" said the forecaster. → The forecaster said it ___ snow that night.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "may → *might*: «может быть, пойдёт снег»."
      },
      {
       "t": "would",
       "why": "would — замена для will («пойдёт»). Синоптик сказал may («возможно») → *might*."
      },
      {
       "t": "must",
       "why": "must — «должен, обязательно». Синоптик сказал may («возможно») → *might*."
      }
     ],
     "retry": {
      "q": "\"The update may take an hour,\" said the technician. → The technician said the update ___ take an hour.",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "may → *might*: «возможно, займёт час»."
       },
       {
        "t": "would",
        "why": "would — замена для will. Мастер сказал may («возможно») → *might*."
       },
       {
        "t": "must",
        "why": "must — «обязательно». Мастер сказал may («возможно») → *might*."
       }
      ]
     }
    },
    {
     "q": "\"Shall I help you with your project?\" Dad asked. → Dad ___ to help me with my project.",
     "opts": [
      {
       "t": "offered",
       "ok": true,
       "why": "«Shall I…?» — папа предлагает помощь: *offered* to help."
      },
      {
       "t": "said",
       "why": "*said to help me* значило бы «велел помочь». Предложение помощи — *offered* to help."
      },
      {
       "t": "told",
       "why": "После *told* нужно кому, и это был бы приказ. Предложение помощи — *offered*."
      }
     ],
     "retry": {
      "q": "\"Shall I fix your bike?\" asked my brother. → My brother ___ to fix my bike.",
      "opts": [
       {
        "t": "offered",
        "ok": true,
        "why": "«Shall I…?» — брат предлагает помощь: *offered* to fix."
       },
       {
        "t": "asked",
        "why": "*asked to fix* — «попросил разрешения починить». А брат предлагал: *offered*."
       },
       {
        "t": "said",
        "why": "*said to fix* значило бы «велел починить». Предложение помощи — *offered*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Во что превратится?",
   "say": "Какой модальный глагол будет в пересказе через said?",
   "hint": "will и shall (о будущем) → would; can → could; may → might.",
   "items": [
    {
     "cols": [
      "would",
      "could",
      "might"
     ],
     "cards": [
      {
       "t": "\"I'll send you the photos.\"",
       "c": 0,
       "why": "will → *would*: He said he would send me the photos."
      },
      {
       "t": "\"We shall arrive at six.\"",
       "c": 0,
       "why": "shall (о будущем) → *would*: They said they would arrive at six."
      },
      {
       "t": "\"I can't open this file.\"",
       "c": 1,
       "why": "can't → *couldn't*."
      },
      {
       "t": "\"I can play the guitar.\"",
       "c": 1,
       "why": "can → *could*."
      },
      {
       "t": "\"It may be a virus.\"",
       "c": 2,
       "why": "may → *might*: She said it might be a virus."
      },
      {
       "t": "\"They may come later.\"",
       "c": 2,
       "why": "may → *might*."
      }
     ],
     "why": "will / shall → would, can → could, may → might.",
     "retry": {
      "cols": [
       "would",
       "could",
       "might"
      ],
      "cards": [
       {
        "t": "\"I won't be late.\"",
        "c": 0,
        "why": "won't → *wouldn't*."
       },
       {
        "t": "\"We shall land in ten minutes.\"",
        "c": 0,
        "why": "shall (о будущем) → *would*: The pilot said we would land…"
       },
       {
        "t": "\"I can fix it.\"",
        "c": 1,
        "why": "can → *could*."
       },
       {
        "t": "\"She can't swim.\"",
        "c": 1,
        "why": "can't → *couldn't*."
       },
       {
        "t": "\"The shop may be closed.\"",
        "c": 2,
        "why": "may → *might*."
       },
       {
        "t": "\"It may rain.\"",
        "c": 2,
        "why": "may → *might*."
       }
      ],
      "why": "will / shall → would, can → could, may → might."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальный глагол",
   "say": "Впиши полную форму, без сокращений.",
   "hint": "will → would. can о будущем → would be able to (или could). may (разрешение) → could или might.",
   "items": [
    {
     "q": "\"I will buy a new tablet,\" said Lucy. → Lucy said she ___ buy a new tablet.",
     "answers": [
      "would"
     ],
     "why": "will → *would*.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "После *said* will делает шаг назад: *would*."
      },
      {
       "a": [
        "should"
       ],
       "why": "should — «следует». Люси говорила will → *would*."
      }
     ],
     "other": "will → ?",
     "retry": {
      "q": "\"We will finish the robot soon,\" said the students. → The students said they ___ finish the robot soon.",
      "answers": [
       "would"
      ],
      "why": "will → *would*.",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "После *said* will делает шаг назад: *would*."
       },
       {
        "a": [
         "should"
        ],
        "why": "should — «следует». Было will → *would*."
       }
      ],
      "other": "will → ?"
     }
    },
    {
     "q": "\"I can come to your party tomorrow,\" said Ben. → Ben said he ___ come to my party the next day.",
     "answers": [
      "would be able to",
      "could"
     ],
     "why": "can о будущем → *would be able to* (можно и could).",
     "wrong": [
      {
       "a": [
        "can",
        "will be able to"
       ],
       "why": "После *said* делаем шаг назад: *would be able to* (или could)."
      },
      {
       "a": [
        "would can",
        "would able to"
       ],
       "why": "Правильно: *would be able to*."
      }
     ],
     "other": "can о будущем → would be …",
     "retry": {
      "q": "\"I can help you next week,\" said Kate. → Kate said she ___ help me the following week.",
      "answers": [
       "would be able to",
       "could"
      ],
      "why": "can о будущем → *would be able to* (можно и could).",
      "wrong": [
       {
        "a": [
         "can",
         "will be able to"
        ],
        "why": "После *said* делаем шаг назад: *would be able to* (или could)."
       },
       {
        "a": [
         "would can",
         "would able to"
        ],
        "why": "Правильно: *would be able to*."
       }
      ],
      "other": "can о будущем → would be …"
     }
    },
    {
     "q": "\"You may use my laptop,\" said Mum. → Mum said I ___ use her laptop.",
     "answers": [
      "could",
      "might"
     ],
     "why": "may (разрешение) → *could* (или might).",
     "wrong": [
      {
       "a": [
        "may",
        "can"
       ],
       "why": "После *said* делаем шаг назад: may → *could* / might."
      },
      {
       "a": [
        "would"
       ],
       "why": "would — замена для will. Мама разрешала (may) → *could*."
      }
     ],
     "other": "may → ?",
     "retry": {
      "q": "\"You may leave early,\" the teacher said. → The teacher said we ___ leave early.",
      "answers": [
       "could",
       "might"
      ],
      "why": "may (разрешение) → *could* (или might).",
      "wrong": [
       {
        "a": [
         "may",
         "can"
        ],
        "why": "После *said* делаем шаг назад: may → *could* / might."
       },
       {
        "a": [
         "would"
        ],
        "why": "would — замена для will. Учитель разрешал (may) → *could*."
       }
      ],
      "other": "may → ?"
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Что сказал мастер?",
   "hint": "will → would, can → could, may → might.",
   "items": [
    {
     "names": [
      "Grandma",
      "Nick"
     ],
     "scene": "Мастер сказал Нику: «I can fix the computer. It may take two or three days. I'll call you when it's ready.» Ник пересказывает это бабушке.",
     "lines": [
      {
       "who": 0,
       "t": "What did the repairman say about my computer?"
      },
      {
       "who": 1,
       "t": "He said he ___ fix it.",
       "opts": [
        {
         "t": "could",
         "ok": true,
         "why": "can → *could*."
        },
        {
         "t": "can",
         "why": "После *said* can делает шаг назад: *could*."
        },
        {
         "t": "might",
         "why": "might — «возможно». Мастер сказал can («могу») → *could*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Good! When will it be ready?"
      },
      {
       "who": 1,
       "t": "He said it ___ take two or three days.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "may → *might*."
        },
        {
         "t": "may",
         "why": "После *said* may делает шаг назад: *might*."
        },
        {
         "t": "would",
         "why": "would — «займёт точно». Мастер сказал may («возможно») → *might*."
        }
       ]
      },
      {
       "who": 1,
       "t": "And he said he ___ call us when it was ready.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "will → *would*."
        },
        {
         "t": "will",
         "why": "После *said* will делает шаг назад: *would*."
        },
        {
         "t": "should",
         "why": "should — «следует». Мастер сказал will → *would*."
        }
       ]
      }
     ],
     "why": "can → could, may → might, will → would.",
     "retry": {
      "names": [
       "Mike",
       "Ann"
      ],
      "scene": "Учитель информатики сказал: «You can use the new laptops. The Internet may be slow today. I'll show you a new program.» Майк опоздал, Энн ему пересказывает.",
      "lines": [
       {
        "who": 0,
        "t": "What did Mr Fox say?"
       },
       {
        "who": 1,
        "t": "He said we ___ use the new laptops.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "can → *could*."
         },
         {
          "t": "can",
          "why": "После *said* can делает шаг назад: *could*."
         },
         {
          "t": "would can",
          "why": "Два модальных подряд не ставят. can → *could*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Is the Internet OK?"
       },
       {
        "who": 1,
        "t": "He said it ___ be slow that day.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "may → *might*."
         },
         {
          "t": "may",
          "why": "После *said* may делает шаг назад: *might*."
         },
         {
          "t": "will",
          "why": "Учитель сказал may («возможно»), и после said нужен шаг назад → *might*."
         }
        ]
       },
       {
        "who": 1,
        "t": "And he said he ___ show us a new program.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "will → *would*."
         },
         {
          "t": "will",
          "why": "После *said* will делает шаг назад: *would*."
         },
         {
          "t": "should",
          "why": "should — «следует». Учитель сказал will → *would*."
         }
        ]
       }
      ],
      "why": "can → could, may → might, will → would."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Прямая речь и пересказ",
   "hint": "will → would, can → could, may → might, «Shall I…?» → offered, «What shall I do?» → should.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"I'll call you.\"",
       "r": "She said she would call me.",
       "why": "will → *would*."
      },
      {
       "l": "\"I can swim.\"",
       "r": "She said she could swim.",
       "why": "can → *could*."
      },
      {
       "l": "\"It may rain.\"",
       "r": "She said it might rain.",
       "why": "may → *might*."
      },
      {
       "l": "\"Shall I carry your bag?\"",
       "r": "She offered to carry my bag.",
       "why": "«Shall I…?» — предложение помощи → *offered to*."
      },
      {
       "l": "\"What shall I do?\"",
       "r": "She asked what she should do.",
       "why": "«What shall I do?» — просьба о совете → *should*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"I'll be late.\"",
        "r": "He said he would be late.",
        "why": "will → *would*."
       },
       {
        "l": "\"I can't come.\"",
        "r": "He said he couldn't come.",
        "why": "can't → *couldn't*."
       },
       {
        "l": "\"It may be cold.\"",
        "r": "He said it might be cold.",
        "why": "may → *might*."
       },
       {
        "l": "\"Shall I make some tea?\"",
        "r": "He offered to make some tea.",
        "why": "«Shall I…?» — предложение помощи → *offered to*."
       },
       {
        "l": "\"Which phone shall I buy?\"",
        "r": "He asked which phone he should buy.",
        "why": "«Which… shall I…?» — просьба о совете → *should*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "say": "that после said — по желанию. Сокращения не нужны.",
   "hint": "«Shall I…?» → offered to + глагол. can о будущем → would be able to (или could), tomorrow → the next day.",
   "items": [
    {
     "src": "\"Shall I set up your new phone?\" Jack asked me.",
     "task": "Начни так: Jack offered …",
     "answers": [
      "Jack offered to set up my new phone."
     ],
     "why": "«Shall I…?» — предложение помощи → *offered to* + глагол. your → *my*.",
     "wrong": [
      {
       "a": [
        "Jack offered to set up your new phone."
       ],
       "why": "Джек говорил мне «your phone» — в пересказе *my* phone."
      },
      {
       "a": [
        "Jack offered me to set up my new phone."
       ],
       "why": "После offered «кому» не ставят: offered *to set up*."
      },
      {
       "a": [
        "Jack offered setting up my new phone.",
        "Jack offered set up my new phone."
       ],
       "why": "После offered — *to* + глагол: offered to set up."
      }
     ],
     "other": "Схема: Jack offered to + глагол …",
     "retry": {
      "src": "\"Shall I download the app for you?\" asked Sara.",
      "task": "Начни так: Sara offered …",
      "answers": [
       "Sara offered to download the app for me."
      ],
      "why": "«Shall I…?» — предложение помощи → *offered to* + глагол. you → *me*.",
      "wrong": [
       {
        "a": [
         "Sara offered to download the app for you."
        ],
        "why": "Сара говорила мне «for you» — в пересказе *for me*."
       },
       {
        "a": [
         "Sara offered me to download the app for me.",
         "Sara offered me to download the app."
        ],
        "why": "После offered «кому» не ставят: offered *to download*."
       },
       {
        "a": [
         "Sara offered downloading the app for me.",
         "Sara offered download the app for me."
        ],
        "why": "После offered — *to* + глагол: offered to download."
       }
      ],
      "other": "Схема: Sara offered to + глагол …"
     }
    },
    {
     "src": "\"I can send you the file tomorrow,\" said Alex.",
     "task": "Начни так: Alex said …",
     "answers": [
      "Alex said he would be able to send me the file the next day.",
      "Alex said he would be able to send me the file the following day.",
      "Alex said he could send me the file the next day.",
      "Alex said he could send me the file the following day.",
      "Alex said that he would be able to send me the file the next day.",
      "Alex said that he would be able to send me the file the following day.",
      "Alex said that he could send me the file the next day.",
      "Alex said that he could send me the file the following day."
     ],
     "why": "can о будущем → *would be able to* (или could), you → *me*, tomorrow → *the next day*.",
     "wrong": [
      {
       "a": [
        "Alex said he can send me the file the next day.",
        "Alex said he can send me the file tomorrow.",
        "Alex said he will be able to send me the file the next day.",
        "Alex said that he can send me the file the next day.",
        "Alex said that he can send me the file tomorrow.",
        "Alex said that he will be able to send me the file the next day."
       ],
       "why": "После *said* делаем шаг назад: *would be able to* (или could)."
      },
      {
       "a": [
        "Alex said he would be able to send me the file tomorrow.",
        "Alex said he could send me the file tomorrow.",
        "Alex said that he would be able to send me the file tomorrow.",
        "Alex said that he could send me the file tomorrow."
       ],
       "why": "tomorrow в пересказе → *the next day*."
      },
      {
       "a": [
        "Alex said he would be able to send you the file the next day.",
        "Alex said he could send you the file the next day.",
        "Alex said that he would be able to send you the file the next day.",
        "Alex said that he could send you the file the next day."
       ],
       "why": "Алекс говорил мне «you» — в пересказе *me*."
      }
     ],
     "other": "Схема: Alex said (that) he would be able to … the next day.",
     "retry": {
      "src": "\"I can show you my robot next week,\" said Eva.",
      "task": "Начни так: Eva said …",
      "answers": [
       "Eva said she would be able to show me her robot the following week.",
       "Eva said she would be able to show me her robot the week after.",
       "Eva said she could show me her robot the following week.",
       "Eva said she could show me her robot the week after.",
       "Eva said that she would be able to show me her robot the following week.",
       "Eva said that she would be able to show me her robot the week after.",
       "Eva said that she could show me her robot the following week.",
       "Eva said that she could show me her robot the week after."
      ],
      "why": "can о будущем → *would be able to* (или could), you → *me*, my → *her*, next week → *the following week*.",
      "wrong": [
       {
        "a": [
         "Eva said she can show me her robot the following week.",
         "Eva said she can show me her robot next week.",
         "Eva said she will be able to show me her robot the following week.",
         "Eva said that she can show me her robot the following week.",
         "Eva said that she can show me her robot next week.",
         "Eva said that she will be able to show me her robot the following week."
        ],
        "why": "После *said* делаем шаг назад: *would be able to* (или could)."
       },
       {
        "a": [
         "Eva said she would be able to show me her robot next week.",
         "Eva said she could show me her robot next week.",
         "Eva said that she would be able to show me her robot next week.",
         "Eva said that she could show me her robot next week."
        ],
        "why": "next week в пересказе → *the following week*."
       },
       {
        "a": [
         "Eva said she would be able to show me my robot the following week.",
         "Eva said she would be able to show you her robot the following week.",
         "Eva said that she would be able to show me my robot the following week.",
         "Eva said that she would be able to show you her robot the following week."
        ],
        "why": "Местоимения — по смыслу: «you» → *me*, «my robot» → *her* robot."
       }
      ],
      "other": "Схема: Eva said (that) she would be able to … the following week."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Что забыли поменять?",
   "hint": "Ищи модальные глаголы в форме настоящего: can, may, will, shall.",
   "items": [
    {
     "task": "Ника пересказывает то, что было в прошлом году. Нажми на все модальные глаголы, которые она забыла поменять.",
     "text": "Last year our IT teacher said we can use the 3D printer that day. She said it may take an hour to print a model. She said she would help us. She offered to show us how it worked. She said we will finish our models the next day.",
     "ok": [
      7,
      17,
      42
     ],
     "notes": {
      "7": "can → *could*.",
      "17": "may → *might*.",
      "28": "*would* уже поменяли (will → would) — верно.",
      "32": "*offered to* — верно: так пересказывают «Shall I show you…?».",
      "42": "will → *would*."
     },
     "why": "В пересказе через said: can → could, may → might, will → would.",
     "retry": {
      "task": "Ника пересказывает то, что было в прошлом году. Нажми на все модальные глаголы, которые она забыла поменять.",
      "text": "Last year my brother said he can fix any computer. He said he would teach me. He said it may take a few weeks. He offered to start the next day. He said I will be an expert by the summer.",
      "ok": [
       6,
       19,
       34
      ],
      "notes": {
       "6": "can → *could*.",
       "13": "*would* уже поменяли (will → would) — верно.",
       "19": "may → *might*.",
       "25": "*offered to* — верно: так пересказывают «Shall I start…?».",
       "34": "will → *would*."
      },
      "why": "В пересказе через said: can → could, may → might, will → would."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "В каждом предложении одна ошибка: нажми на неё и впиши правильное слово.",
   "hint": "После said: can → could, will / shall → would.",
   "items": [
    {
     "s": "Last summer Tom said he can't come to my birthday party.",
     "bad": 5,
     "fix": [
      "couldn't",
      "could not"
     ],
     "why": "После *said* can't → *couldn't*.",
     "wrong": [
      {
       "a": [
        "wouldn't"
       ],
       "why": "wouldn't — замена для won't. Том сказал can't → *couldn't*."
      }
     ],
     "pick": {
      "3": "*said* — верно."
     },
     "retry": {
      "s": "Two years ago Grandma said she can't use a computer.",
      "bad": 6,
      "fix": [
       "couldn't",
       "could not"
      ],
      "why": "После *said* can't → *couldn't*.",
      "wrong": [
       {
        "a": [
         "wouldn't"
        ],
        "why": "wouldn't — замена для won't. Бабушка сказала can't → *couldn't*."
       }
      ],
      "pick": {
       "7": "*use* — верно: после couldn't глагол без to."
      }
     }
    },
    {
     "s": "The pilot said that we shall land in ten minutes.",
     "bad": 5,
     "fix": [
      "would"
     ],
     "why": "shall, когда сообщает о будущем, → *would*.",
     "wrong": [
      {
       "a": [
        "should"
       ],
       "why": "should — для просьбы о совете (What shall I do?). Пилот сообщал о будущем → *would*."
      }
     ],
     "pick": {
      "3": "*that* после said можно ставить — здесь ошибки нет."
     },
     "retry": {
      "s": "The guide said that the bus will leave at nine the next day.",
      "bad": 6,
      "fix": [
       "would"
      ],
      "why": "will → *would*.",
      "wrong": [
       {
        "a": [
         "should"
        ],
        "why": "should — «следует». Гид сказал will → *would*."
       }
      ],
      "pick": {
       "11": "*the next day* — верно: tomorrow в пересказе."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли пересказали?",
   "hint": "will → would, can → could, may → might, «Shall I…?» → offered to.",
   "items": [
    {
     "q": "*Kate* (месяц назад): «I'll lend you my tablet. You can keep it for a week. It may need charging. Shall I bring the charger too?» Верно ли пересказали?",
     "rows": [
      {
       "s": "Kate said she would lend me her tablet.",
       "ok": true,
       "why": "will → *would*, my → *her*. Верно.",
       "brief": "will → would — верно."
      },
      {
       "s": "Kate said I can keep it for a week.",
       "ok": false,
       "why": "После said can → *could*: I could keep it.",
       "brief": "Нужно could."
      },
      {
       "s": "Kate said it might need charging.",
       "ok": true,
       "why": "may → *might*. Верно.",
       "brief": "may → might — верно."
      },
      {
       "s": "Kate offered to bring the charger too.",
       "ok": true,
       "why": "«Shall I bring…?» — предложение помощи → *offered to bring*. Верно.",
       "brief": "offered to — верно."
      },
      {
       "s": "Kate said she shall bring the charger too.",
       "ok": false,
       "why": "«Shall I…?» — предложение помощи: Kate *offered to* bring the charger.",
       "brief": "Нужно offered to."
      }
     ],
     "why": "will → would, can → could, may → might, «Shall I…?» → offered to.",
     "retry": {
      "q": "*Dan* (месяц назад): «I'll teach you to code. We can start on Monday. It may be difficult at first. Shall I lend you my book?» Верно ли пересказали?",
      "rows": [
       {
        "s": "Dan said he would teach me to code.",
        "ok": true,
        "why": "will → *would*. Верно.",
        "brief": "will → would — верно."
       },
       {
        "s": "Dan said we can start on Monday.",
        "ok": false,
        "why": "После said can → *could*: we could start.",
        "brief": "Нужно could."
       },
       {
        "s": "Dan said it might be difficult at first.",
        "ok": true,
        "why": "may → *might*. Верно.",
        "brief": "may → might — верно."
       },
       {
        "s": "Dan offered to lend me his book.",
        "ok": true,
        "why": "«Shall I lend…?» → *offered to lend*. Верно.",
        "brief": "offered to — верно."
       },
       {
        "s": "Dan said it would be difficult at first.",
        "ok": false,
        "why": "Дэн сказал may («возможно») → *might*. would значило бы «точно будет».",
        "brief": "Нужно might."
       }
      ],
      "why": "will → would, can → could, may → might, «Shall I…?» → offered to."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери пересказ",
   "say": "Одно слово лишнее — оно не понадобится.",
   "hint": "can → could, may → might. Предложение помощи — offered to + глагол.",
   "items": [
    {
     "ru": "Она сказала, что может починить мой ноутбук.",
     "words": [
      "she",
      "said",
      "she",
      "could",
      "fix",
      "my",
      "laptop"
     ],
     "extra": [
      "can"
     ],
     "answer": "She said she could fix my laptop.",
     "why": "can → *could*.",
     "extraWhy": {
      "can": "После *said* can делает шаг назад: *could*."
     },
     "other": "Схема: She said + she could fix + my laptop.",
     "retry": {
      "ru": "Он сказал, что, возможно, опоздает.",
      "words": [
       "he",
       "said",
       "he",
       "might",
       "be",
       "late"
      ],
      "extra": [
       "may"
      ],
      "answer": "He said he might be late.",
      "why": "may → *might*.",
      "extraWhy": {
       "may": "После *said* may делает шаг назад: *might*."
      },
      "other": "Схема: He said + he might be late."
     }
    },
    {
     "ru": "Брат предложил помочь мне с домашним заданием.",
     "words": [
      "my",
      "brother",
      "offered",
      "to",
      "help",
      "me",
      "with",
      "my",
      "homework"
     ],
     "extra": [
      "shall"
     ],
     "answer": "My brother offered to help me with my homework.",
     "why": "«Shall I help you?» → *offered to help*.",
     "extraWhy": {
      "shall": "В пересказе предложения помощи shall не остаётся: *offered to* help."
     },
     "other": "Схема: My brother offered + to help me + with my homework.",
     "retry": {
      "ru": "Папа предложил отвезти нас в музей.",
      "words": [
       "dad",
       "offered",
       "to",
       "take",
       "us",
       "to",
       "the",
       "museum"
      ],
      "extra": [
       "shall"
      ],
      "answer": "Dad offered to take us to the museum.",
      "why": "«Shall I take you…?» → *offered to take*.",
      "extraWhy": {
       "shall": "В пересказе предложения помощи shall не остаётся: *offered to* take."
      },
      "other": "Схема: Dad offered + to take us + to the museum."
     }
    }
   ]
  }
 ]
};
