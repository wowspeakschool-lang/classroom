/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp11-reported-modals",
 "grade": 11,
 "group": "10+",
 "module": "Module 6 · Communication",
 "topic": "Modal verbs in Reported Speech",
 "title": "Reported Speech: can → could, may → might, will / shall → would",
 "memo": {
  "rule": "Пересказываем чужие слова через *said* — модальные глаголы делают *шаг назад*: will → would, can → could, may → might. А *shall* меняется по смыслу.",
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
     "\"I {b:will} email you.\"\nJo said she {o:would} email me.\nДжо сказала, что напишет мне."
    ],
    [
     "{b:can}",
     "{o:could}",
     "\"I {b:can} speak Welsh.\"\nTom said he {o:could} speak Welsh.\nТом сказал, что умеет говорить по-валлийски."
    ],
    [
     "{b:can}\nо будущем",
     "{o:would be able to}\nили {o:could}",
     "\"I {b:can} call you tomorrow.\"\nAnn said she {o:would be able to} call me the next day.\nЭнн сказала, что сможет позвонить мне на следующий день."
    ],
    [
     "{b:may}",
     "{o:might}",
     "\"The signal {b:may} come from a star.\"\nShe said the signal {o:might} come from a star.\nОна сказала, что сигнал, возможно, идёт от звезды."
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
      "\"We {b:shall} arrive at noon.\"\nThey said they {o:would} arrive at noon.\nОни сказали, что приедут в полдень."
     ],
     [
      "Просит совета → {o:should}",
      "\"What {b:shall} I say?\"\nShe asked what she {o:should} say.\nОна спросила, что ей сказать."
     ],
     [
      "Предлагает помощь → {o:offered to}",
      "\"{b:Shall} I post the letter?\"\nHe {o:offered to} post the letter.\nОн предложил отправить письмо."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Ann said she can call me.",
    "good": "Ann said she could call me.",
    "why": "После *said* can → *could*."
   },
   {
    "bad": "Tom said he will text me.",
    "good": "Tom said he would text me.",
    "why": "will → *would*."
   },
   {
    "bad": "He offered me to help.",
    "good": "He offered to help.",
    "why": "После *offered* — сразу to + глагол."
   }
  ],
  "remember": "{b:will / shall} → {o:would}, {b:can} → {o:could}, {b:may} → {o:might}. «{b:Shall I…?}» — предлагаю помощь → {o:offered to} + глагол.",
  "note": "can't → couldn't, won't → wouldn't, may not → might not. Если «смогу» относится к будущему (tomorrow, next week), лучше would be able to.",
  "examples": [
   {
    "en": "\"I'll send you a postcard,\" said Lily. → Lily said she would send me a postcard.",
    "ru": "Лили сказала, что пришлёт мне открытку."
   },
   {
    "en": "\"I can't hear you,\" said Max. → Max said he couldn't hear me.",
    "ru": "Макс сказал, что не слышит меня."
   },
   {
    "en": "\"Aliens may never answer,\" said the professor. → The professor said aliens might never answer.",
    "ru": "Профессор сказал, что инопланетяне, возможно, никогда не ответят."
   },
   {
    "en": "\"Shall I translate the letter?\" asked Nina. → Nina offered to translate the letter.",
    "ru": "Нина предложила перевести письмо."
   }
  ]
 },
 "exercises": [
  {
   "type": "choice",
   "title": "Выбери нужную форму",
   "hint": "После *said*: will → would, can → could, may → might. «Shall I…?» (помогу?) → *offered to* + глагол.",
   "items": [
    {
     "q": "\"I will send you a postcard from Wales,\" said Lily. → Lily said she ___ send me a postcard from Wales.",
     "opts": [
      {
       "t": "would",
       "ok": true,
       "why": "will → *would*."
      },
      {
       "t": "will",
       "why": "После *said* (в прошлом) will делает шаг назад → *would*: *would*."
      },
      {
       "t": "could",
       "why": "*could* — «могла бы», а Лили обещает: will → *would*."
      }
     ],
     "retry": {
      "q": "\"I'll answer your email tonight,\" said Mr Grant. → Mr Grant said he ___ answer my email that night.",
      "opts": [
       {
        "t": "would",
        "ok": true,
        "why": "will ('ll) → *would*."
       },
       {
        "t": "will",
        "why": "После *said* (в прошлом) will делает шаг назад → *would*: *would*."
       },
       {
        "t": "might",
        "why": "*might* — «может быть», а он обещает: will → *would*."
       }
      ]
     }
    },
    {
     "q": "\"I can't hear you — the line is bad,\" said Max. → Max said he ___ hear me because the line was bad.",
     "opts": [
      {
       "t": "couldn't",
       "ok": true,
       "why": "can't → *couldn't*."
      },
      {
       "t": "can't",
       "why": "После *said* (в прошлом) can делает шаг назад → *could*: *couldn't*."
      },
      {
       "t": "wouldn't",
       "why": "*wouldn't* — «не стал бы», а здесь «не может»: can't → *couldn't*."
      }
     ],
     "retry": {
      "q": "\"I can read Morse code,\" said Grandad. → Grandad said he ___ read Morse code.",
      "opts": [
       {
        "t": "could",
        "ok": true,
        "why": "can → *could*."
       },
       {
        "t": "can",
        "why": "После *said* (в прошлом) can делает шаг назад → *could*: *could*."
       },
       {
        "t": "would",
        "why": "*would* — из will, а здесь «умеет»: can → *could*."
       }
      ]
     }
    },
    {
     "q": "\"The aliens may never answer us,\" said the professor. → The professor said the aliens ___ never answer us.",
     "opts": [
      {
       "t": "might",
       "ok": true,
       "why": "may → *might*."
      },
      {
       "t": "may",
       "why": "После *said* (в прошлом) may делает шаг назад → *might*: *might*."
      },
      {
       "t": "must",
       "why": "*must* — «должны, обязаны», а здесь «возможно»: may → *might*."
      }
     ],
     "retry": {
      "q": "\"Your parcel may arrive late,\" said the postman. → The postman said my parcel ___ arrive late.",
      "opts": [
       {
        "t": "might",
        "ok": true,
        "why": "may → *might*."
       },
       {
        "t": "may",
        "why": "После *said* (в прошлом) may делает шаг назад → *might*: *might*."
       },
       {
        "t": "would",
        "why": "*would* — «точно придёт», а здесь «возможно»: may → *might*."
       }
      ]
     }
    },
    {
     "q": "\"Shall I translate the letter for you?\" asked Nina. → Nina ___ the letter for me.",
     "opts": [
      {
       "t": "offered to translate",
       "ok": true,
       "why": "«Shall I…?» — предлагают помочь. Пересказываем: *offered to* + глагол: offered to translate."
      },
      {
       "t": "offered me to translate",
       "why": "После *offered* «кому» не ставят: *offered to* + глагол: offered to translate."
      },
      {
       "t": "said she shall translate",
       "why": "shall при пересказе не остаётся. Нина предлагает помочь: *offered to translate*."
      }
     ],
     "retry": {
      "q": "\"Shall I carry your bag?\" Jack asked Mia. → Jack ___ Mia's bag.",
      "opts": [
       {
        "t": "offered to carry",
        "ok": true,
        "why": "«Shall I…?» — предлагают помочь. Пересказываем: *offered to* + глагол: offered to carry."
       },
       {
        "t": "offered her to carry",
        "why": "После *offered* «кому» не ставят: *offered to* + глагол: offered to carry."
       },
       {
        "t": "said he should carry",
        "why": "*should* — «следует», а Джек предлагает помощь: *offered to carry*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Во что превратится при пересказе?",
   "hint": "will / shall (сообщает) → would; can → could; may → might.",
   "items": [
    {
     "cols": [
      "would",
      "could",
      "might"
     ],
     "why": "will, won't, shall (о будущем) → *would*; can, can't → *could*; may → *might*.",
     "cards": [
      {
       "t": "\"I'll call you.\"",
       "c": 0,
       "why": "will → *would*: she said she would call me."
      },
      {
       "t": "\"I won't tell anyone.\"",
       "c": 0,
       "why": "won't → *wouldn't*: he said he wouldn't tell anyone."
      },
      {
       "t": "\"We shall arrive at six.\"",
       "c": 0,
       "why": "shall (сообщает о будущем) → *would*."
      },
      {
       "t": "\"I can swim.\"",
       "c": 1,
       "why": "can → *could*."
      },
      {
       "t": "\"I can't come.\"",
       "c": 1,
       "why": "can't → *couldn't*."
      },
      {
       "t": "\"It may snow.\"",
       "c": 2,
       "why": "may → *might*."
      },
      {
       "t": "\"You may be right.\"",
       "c": 2,
       "why": "may → *might*."
      }
     ],
     "retry": {
      "cols": [
       "would",
       "could",
       "might"
      ],
      "why": "will, won't, shall (о будущем) → *would*; can, can't → *could*; may → *might*.",
      "cards": [
       {
        "t": "\"I'll text you.\"",
        "c": 0,
        "why": "will → *would*."
       },
       {
        "t": "\"It won't hurt.\"",
        "c": 0,
        "why": "won't → *wouldn't*."
       },
       {
        "t": "\"We shall land at noon.\"",
        "c": 0,
        "why": "shall (сообщает о будущем) → *would*."
       },
       {
        "t": "\"I can help.\"",
        "c": 1,
        "why": "can → *could*."
       },
       {
        "t": "\"She can't swim.\"",
        "c": 1,
        "why": "can't → *couldn't*."
       },
       {
        "t": "\"He may be late.\"",
        "c": 2,
        "why": "may → *might*."
       },
       {
        "t": "\"They may come.\"",
        "c": 2,
        "why": "may → *might*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Перескажи: впиши модальный глагол",
   "hint": "will → would, can → could (о будущем — would be able to), may → might. Отрицание: wouldn't, couldn't, might not.",
   "items": [
    {
     "q": "\"I can come to the meeting tomorrow,\" said Tom. → Tom said he ___ (can) come to the meeting the next day.",
     "answers": [
      "would be able to",
      "could"
     ],
     "why": "can о будущем → *would be able to* (или could).",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "После *said* (в прошлом) can делает шаг назад → *could*: *would be able to* / could."
      },
      {
       "a": [
        "will be able to"
       ],
       "why": "will тоже делает шаг назад: *would* be able to."
      }
     ],
     "other": "Нужно would be able to (или could).",
     "retry": {
      "q": "\"I can help you with the project next week,\" said Sara. → Sara said she ___ (can) help me with the project the following week.",
      "answers": [
       "would be able to",
       "could"
      ],
      "why": "can о будущем → *would be able to* (или could).",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "После *said* (в прошлом) can делает шаг назад → *could*: *would be able to* / could."
       },
       {
        "a": [
         "will be able to"
        ],
        "why": "will тоже делает шаг назад: *would* be able to."
       }
      ],
      "other": "Нужно would be able to (или could)."
     }
    },
    {
     "q": "\"Scientists will find life on other planets one day,\" said Dr Moore. → Dr Moore said scientists ___ (will) find life on other planets one day.",
     "answers": [
      "would"
     ],
     "why": "will → *would*.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "После *said* (в прошлом) will делает шаг назад → *would*: *would*."
      }
     ],
     "other": "Нужно would.",
     "retry": {
      "q": "\"I won't forget your birthday,\" said Dan. → Dan said he ___ (will not) forget my birthday.",
      "answers": [
       "wouldn't",
       "would not"
      ],
      "why": "won't → *wouldn't*.",
      "wrong": [
       {
        "a": [
         "won't",
         "will not"
        ],
        "why": "После *said* (в прошлом) will делает шаг назад → *would*: *wouldn't*."
       }
      ],
      "other": "Нужно wouldn't."
     }
    },
    {
     "q": "\"I may join the drama club,\" said Kate. → Kate said she ___ (may) join the drama club.",
     "answers": [
      "might"
     ],
     "why": "may → *might*.",
     "wrong": [
      {
       "a": [
        "may"
       ],
       "why": "После *said* (в прошлом) may делает шаг назад → *might*: *might*."
      }
     ],
     "other": "Нужно might.",
     "retry": {
      "q": "\"We may not have a signal in the mountains,\" said Dad. → Dad said we ___ (may not) have a signal in the mountains.",
      "answers": [
       "might not",
       "mightn't"
      ],
      "why": "may not → *might not*.",
      "wrong": [
       {
        "a": [
         "may not"
        ],
        "why": "После *said* (в прошлом) may делает шаг назад → *might*: *might not*."
       }
      ],
      "other": "Нужно might not."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Школьное радио",
   "hint": "will → would, can → could, may → might. «Shall I…?» → offered to + глагол.",
   "items": [
    {
     "names": [
      "Leo",
      "Ruby"
     ],
     "scene": "Лео пропустил собрание школьного радио. Руби пересказывает, кто что сказал.",
     "lines": [
      {
       "who": 0,
       "t": "What did everyone say at the radio club meeting?"
      },
      {
       "who": 1,
       "t": "Mr Kent said he ___ help us with the equipment.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "will → *would*."
        },
        {
         "t": "will",
         "why": "После *said* (в прошлом) will делает шаг назад → *would*: *would*."
        },
        {
         "t": "shall",
         "why": "shall при пересказе (о будущем) тоже → *would*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Great! And what about the music?"
      },
      {
       "who": 1,
       "t": "Jake said it ___ be hard to get the songs we want.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "may → *might*: «возможно, будет трудно»."
        },
        {
         "t": "may",
         "why": "После *said* (в прошлом) may делает шаг назад → *might*: *might*."
        },
        {
         "t": "must",
         "why": "*must* — «обязательно», а Джек не уверен: *might*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Oh no. Can Amy read the news?"
      },
      {
       "who": 1,
       "t": "No, she said she ___ come next week.",
       "opts": [
        {
         "t": "wouldn't be able to",
         "ok": true,
         "why": "can't о будущем → *wouldn't be able to*."
        },
        {
         "t": "wouldn't can",
         "why": "После would can не ставят — нужно *be able to*: wouldn't be able to."
        },
        {
         "t": "couldn't to",
         "why": "После could to не ставят: couldn't come. Здесь — *wouldn't be able to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "So who's going to write the scripts?"
      },
      {
       "who": 1,
       "t": "Me! I ___ write them, and Mr Kent agreed.",
       "opts": [
        {
         "t": "offered to",
         "ok": true,
         "why": "Я предложила помочь — *offered to* + глагол."
        },
        {
         "t": "offered me to",
         "why": "После *offered* «кому» не ставят: *offered to* + глагол: offered to write."
        },
        {
         "t": "said I shall",
         "why": "shall при пересказе не остаётся. Предложила помощь — *offered to*."
        }
       ]
      }
     ],
     "why": "will → would, may → might, can't (о будущем) → wouldn't be able to, «Shall I…?» → offered to.",
     "retry": {
      "names": [
       "Max",
       "Zoe"
      ],
      "scene": "Зоя пересказывает Максу, что сказали на встрече клуба любителей астрономии.",
      "lines": [
       {
        "who": 0,
        "t": "How was the astronomy club? What did they say?"
       },
       {
        "who": 1,
        "t": "Dr Hall said we ___ visit the observatory in May.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "will → *would*."
         },
         {
          "t": "will",
          "why": "После *said* (в прошлом) will делает шаг назад → *would*: *would*."
         },
         {
          "t": "can",
          "why": "После *said* (в прошлом) can делает шаг назад → *could*: *could*. А раз обещание — *would*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Cool! Will we see Mars?"
       },
       {
        "who": 1,
        "t": "She said we ___ see it if the sky was clear.",
        "opts": [
         {
          "t": "might",
          "ok": true,
          "why": "may → *might*: «возможно, увидим»."
         },
         {
          "t": "may",
          "why": "После *said* (в прошлом) may делает шаг назад → *might*: *might*."
         },
         {
          "t": "must",
          "why": "*must* — «обязаны», а она не уверена: *might*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And can we use the big telescope?"
       },
       {
        "who": 1,
        "t": "She said we ___ use it, but only with a scientist.",
        "opts": [
         {
          "t": "could",
          "ok": true,
          "why": "can → *could*."
         },
         {
          "t": "can",
          "why": "После *said* (в прошлом) can делает шаг назад → *could*: *could*."
         },
         {
          "t": "would",
          "why": "*would* — из will, а здесь «можно»: *could*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Who's going to make the posters?"
       },
       {
        "who": 1,
        "t": "Tom ___ make them. He's great at drawing!",
        "opts": [
         {
          "t": "offered to",
          "ok": true,
          "why": "Том предложил помочь — *offered to* + глагол."
         },
         {
          "t": "offered us to",
          "why": "После *offered* «кому» не ставят: *offered to* + глагол: offered to make."
         },
         {
          "t": "said he shall",
          "why": "shall при пересказе не остаётся. Предложил помощь — *offered to*."
         }
        ]
       }
      ],
      "why": "will → would, may → might, can → could, «Shall I…?» → offered to."
     }
    }
   ]
  },
  {
   "type": "match",
   "title": "Что сказали — как пересказали",
   "hint": "will → would, can → could, may → might. «Shall I…?» → offered to; «What shall I…?» → asked what … should.",
   "items": [
    {
     "pairs": [
      {
       "l": "\"I'll phone you.\"",
       "r": "She said she would phone me.",
       "why": "will → *would*."
      },
      {
       "l": "\"I can phone you.\"",
       "r": "She said she could phone me.",
       "why": "can → *could*."
      },
      {
       "l": "\"I may phone you.\"",
       "r": "She said she might phone me.",
       "why": "may → *might*."
      },
      {
       "l": "\"Shall I phone him for you?\"",
       "r": "She offered to phone him for me.",
       "why": "Предлагает помощь → *offered to*."
      },
      {
       "l": "\"What shall I tell him?\"",
       "r": "She asked what she should tell him.",
       "why": "Просит совета → *should*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "\"I'll write to you.\"",
        "r": "He said he would write to me.",
        "why": "will → *would*."
       },
       {
        "l": "\"I can write to you.\"",
        "r": "He said he could write to me.",
        "why": "can → *could*."
       },
       {
        "l": "\"I may write to you.\"",
        "r": "He said he might write to me.",
        "why": "may → *might*."
       },
       {
        "l": "\"Shall I write the address for you?\"",
        "r": "He offered to write the address for me.",
        "why": "Предлагает помощь → *offered to*."
       },
       {
        "l": "\"What shall I write?\"",
        "r": "He asked what he should write.",
        "why": "Просит совета → *should*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "can't → couldn't; this → that / the; I → he / she. «Shall I…?» → offered to + глагол.",
   "items": [
    {
     "src": "\"I can't understand this text message,\" said Grandma.",
     "task": "Перескажи: Grandma said she …",
     "answers": [
      "Grandma said she couldn't understand the text message.",
      "Grandma said she couldn't understand that text message.",
      "Grandma said she could not understand the text message.",
      "Grandma said she could not understand that text message.",
      "Grandma said that she couldn't understand the text message.",
      "Grandma said that she couldn't understand that text message.",
      "Grandma said that she could not understand the text message.",
      "Grandma said that she could not understand that text message."
     ],
     "why": "can't → *couldn't*, this → *the / that*.",
     "wrong": [
      {
       "a": [
        "Grandma said she can't understand the text message.",
        "Grandma said she can't understand that text message.",
        "Grandma said she can't understand this text message.",
        "Grandma said she cannot understand the text message.",
        "Grandma said she cannot understand that text message.",
        "Grandma said she cannot understand this text message.",
        "Grandma said she can not understand the text message.",
        "Grandma said she can not understand that text message.",
        "Grandma said she can not understand this text message.",
        "Grandma said that she can't understand the text message.",
        "Grandma said that she can't understand that text message.",
        "Grandma said that she can't understand this text message.",
        "Grandma said that she cannot understand the text message.",
        "Grandma said that she cannot understand that text message.",
        "Grandma said that she cannot understand this text message.",
        "Grandma said that she can not understand the text message.",
        "Grandma said that she can not understand that text message.",
        "Grandma said that she can not understand this text message."
       ],
       "why": "После *said* (в прошлом) can делает шаг назад → *could*: *couldn't*."
      },
      {
       "a": [
        "Grandma said she couldn't understand this text message.",
        "Grandma said she could not understand this text message.",
        "Grandma said that she couldn't understand this text message.",
        "Grandma said that she could not understand this text message."
       ],
       "why": "this при пересказе → *the* или *that*."
      }
     ],
     "other": "Схема: Grandma said she couldn't understand the text message.",
     "retry": {
      "src": "\"I can't open this attachment,\" said Mr Hill.",
      "task": "Перескажи: Mr Hill said he …",
      "answers": [
       "Mr Hill said he couldn't open the attachment.",
       "Mr Hill said he couldn't open that attachment.",
       "Mr Hill said he could not open the attachment.",
       "Mr Hill said he could not open that attachment.",
       "Mr Hill said that he couldn't open the attachment.",
       "Mr Hill said that he couldn't open that attachment.",
       "Mr Hill said that he could not open the attachment.",
       "Mr Hill said that he could not open that attachment."
      ],
      "why": "can't → *couldn't*, this → *the / that*.",
      "wrong": [
       {
        "a": [
         "Mr Hill said he can't open the attachment.",
         "Mr Hill said he can't open that attachment.",
         "Mr Hill said he can't open this attachment.",
         "Mr Hill said he cannot open the attachment.",
         "Mr Hill said he cannot open that attachment.",
         "Mr Hill said he cannot open this attachment.",
         "Mr Hill said he can not open the attachment.",
         "Mr Hill said he can not open that attachment.",
         "Mr Hill said he can not open this attachment.",
         "Mr Hill said that he can't open the attachment.",
         "Mr Hill said that he can't open that attachment.",
         "Mr Hill said that he can't open this attachment.",
         "Mr Hill said that he cannot open the attachment.",
         "Mr Hill said that he cannot open that attachment.",
         "Mr Hill said that he cannot open this attachment.",
         "Mr Hill said that he can not open the attachment.",
         "Mr Hill said that he can not open that attachment.",
         "Mr Hill said that he can not open this attachment."
        ],
        "why": "После *said* (в прошлом) can делает шаг назад → *could*: *couldn't*."
       },
       {
        "a": [
         "Mr Hill said he couldn't open this attachment.",
         "Mr Hill said he could not open this attachment.",
         "Mr Hill said that he couldn't open this attachment.",
         "Mr Hill said that he could not open this attachment."
        ],
        "why": "this при пересказе → *the* или *that*."
       }
      ],
      "other": "Схема: Mr Hill said he couldn't open the attachment."
     }
    },
    {
     "src": "\"Shall I help you with your essay?\" Ben asked me.",
     "task": "Перескажи с offered: Ben offered …",
     "answers": [
      "Ben offered to help me with my essay."
     ],
     "why": "«Shall I…?» — предлагают помочь. Пересказываем: *offered to* + глагол: offered to help me with *my* essay.",
     "wrong": [
      {
       "a": [
        "Ben offered me to help with my essay.",
        "Ben offered me to help me with my essay."
       ],
       "why": "После *offered* «кому» не ставят: *offered to* + глагол: offered to help me."
      },
      {
       "a": [
        "Ben offered to help me with your essay."
       ],
       "why": "your → *my*: это моё сочинение."
      }
     ],
     "other": "Схема: Ben offered to help me with my essay.",
     "retry": {
      "src": "\"Shall I lend you my charger?\" Kate asked me.",
      "task": "Перескажи с offered: Kate offered …",
      "answers": [
       "Kate offered to lend me her charger."
      ],
      "why": "«Shall I…?» — предлагают помочь. Пересказываем: *offered to* + глагол: offered to lend me *her* charger.",
      "wrong": [
       {
        "a": [
         "Kate offered me to lend her charger.",
         "Kate offered me to lend me her charger."
        ],
        "why": "После *offered* «кому» не ставят: *offered to* + глагол: offered to lend me."
       },
       {
        "a": [
         "Kate offered to lend me my charger."
        ],
        "why": "my → *her*: это зарядка Кейт."
       }
      ],
      "other": "Схема: Kate offered to lend me her charger."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Найди сдвинутые модальные",
   "hint": "Ищи would, could, might — так при пересказе стали will, can, may.",
   "items": [
    {
     "task": "Нажми на все модальные глаголы, которые получились из will, can и may.",
     "text": "Yesterday Ann told me about her trip to Wales. She said she would send me some photos. She said she could speak a little Welsh now. She also said she might go back next summer.",
     "ok": [
      12,
      20,
      30
     ],
     "notes": {
      "12": "will → *would*.",
      "20": "can → *could*.",
      "30": "may → *might*.",
      "2": "told — это «рассказала», не модальный глагол.",
      "10": "said — «сказала», не модальный глагол."
     },
     "why": "would (← will), could (← can), might (← may).",
     "retry": {
      "task": "Нажми на все модальные глаголы, которые получились из will, can и may.",
      "text": "Last week our teacher talked about a radio telescope. She said we would visit it in May. She said we could ask the scientists questions. She also said the trip might be cancelled if it rained.",
      "ok": [
       12,
       20,
       30
      ],
      "notes": {
       "12": "will → *would*.",
       "20": "can → *could*.",
       "30": "may → *might*.",
       "4": "talked — «рассказывала», не модальный глагол.",
       "10": "said — «сказала», не модальный глагол."
      },
      "why": "would (← will), could (← can), might (← may)."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После *said*: will / shall (о будущем) → would, can → could, may → might.",
   "items": [
    {
     "s": "Ann said she can call me after dinner.",
     "bad": 3,
     "fix": [
      "could"
     ],
     "why": "После *said* (в прошлом) can делает шаг назад → *could*: *could*.",
     "wrong": [
      {
       "a": [
        "would"
       ],
       "why": "*would* — из will, а здесь «может»: *could*."
      }
     ],
     "pick": {
      "1": "*said* стоит правильно — ошибка в модальном глаголе.",
      "4": "*call* стоит правильно."
     },
     "retry": {
      "s": "Mark said he will meet us at the station.",
      "bad": 3,
      "fix": [
       "would"
      ],
      "why": "После *said* (в прошлом) will делает шаг назад → *would*: *would*.",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "*could* — из can, а здесь обещание: *would*."
       }
      ],
      "pick": {
       "1": "*said* стоит правильно — ошибка в модальном глаголе.",
       "4": "*meet* стоит правильно."
      }
     }
    },
    {
     "s": "Mum said the post may be late because of the snow.",
     "bad": 4,
     "fix": [
      "might"
     ],
     "why": "После *said* (в прошлом) may делает шаг назад → *might*: *might*.",
     "wrong": [
      {
       "a": [
        "would"
       ],
       "why": "*would* — «точно будет», а здесь «возможно»: *might*."
      }
     ],
     "pick": {
      "1": "*said* стоит правильно — ошибка в модальном глаголе.",
      "6": "*late* стоит правильно."
     },
     "retry": {
      "s": "The teacher said we shall have a test on Friday.",
      "bad": 4,
      "fix": [
       "would"
      ],
      "why": "shall, когда сообщает о будущем, → *would*.",
      "wrong": [
       {
        "a": [
         "should"
        ],
        "why": "*should* — «следует», так пересказывают просьбу о совете. Здесь сообщение о будущем: *would*."
       }
      ],
      "pick": {
       "2": "*said* стоит правильно — ошибка в модальном глаголе.",
       "7": "*test* стоит правильно."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно пересказали?",
   "hint": "will / shall (о будущем) → would; can → could / would be able to; may → might; «Shall I…?» → offered to; «What shall I…?» → should.",
   "items": [
    {
     "q": "Правильно ли пересказали?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "\"I'll call you.\" → She said she would call me.",
       "ok": true,
       "why": "will → would — верно.",
       "brief": "Верно."
      },
      {
       "s": "\"Shall I help?\" → He offered me to help.",
       "ok": false,
       "why": "После offered «кому» не ставят: *He offered to help.*",
       "brief": "Нужно offered to help."
      },
      {
       "s": "\"I may be late.\" → She said she might be late.",
       "ok": true,
       "why": "may → might — верно.",
       "brief": "Верно."
      },
      {
       "s": "\"We shall arrive at ten.\" → They said they should arrive at ten.",
       "ok": false,
       "why": "Сообщают о будущем: shall → *would*. should — «следует».",
       "brief": "Нужно would."
      },
      {
       "s": "\"I can't come tomorrow.\" → She said she wouldn't be able to come the next day.",
       "ok": true,
       "why": "can't о будущем → wouldn't be able to — верно.",
       "brief": "Верно."
      }
     ],
     "why": "will → would, may → might, can (о будущем) → would be able to; «Shall I…?» → offered to; shall о будущем → would.",
     "retry": {
      "q": "Правильно ли пересказали?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "\"I'll write soon.\" → He said he would write soon.",
        "ok": true,
        "why": "will → would — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"Shall I post your letter?\" → She offered to post my letter.",
        "ok": true,
        "why": "«Shall I…?» → offered to — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"It may snow tonight.\" → He said it may snow that night.",
        "ok": false,
        "why": "may → *might*: it might snow.",
        "brief": "Нужно might."
       },
       {
        "s": "\"I can help you next week.\" → She said she would be able to help me the following week.",
        "ok": true,
        "why": "can о будущем → would be able to — верно.",
        "brief": "Верно."
       },
       {
        "s": "\"What shall we do?\" → They asked what they would do.",
        "ok": false,
        "why": "Просят совета: shall → *should*: asked what they should do.",
        "brief": "Нужно should."
       }
      ],
      "why": "will → would, may → might, can (о будущем) → would be able to; «Shall I…?» → offered to; «What shall I…?» → should."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "Одно слово лишнее. После *said*: can (о будущем) → would be able to. «Shall I…?» → offered to + глагол.",
   "items": [
    {
     "ru": "Он сказал, что сможет прийти на следующий день.",
     "words": [
      "He",
      "said",
      "he",
      "would",
      "be",
      "able",
      "to",
      "come",
      "the",
      "next",
      "day."
     ],
     "extra": [
      "will"
     ],
     "answer": "He said he would be able to come the next day.",
     "alt": [],
     "why": "can о будущем → *would be able to*.",
     "wrong": [],
     "extraWhy": {
      "will": "После *said* (в прошлом) will делает шаг назад → *would*: *would* be able to."
     },
     "other": "Начни с He said he would …",
     "retry": {
      "ru": "Она сказала, что сможет помочь мне на следующей неделе.",
      "words": [
       "She",
       "said",
       "she",
       "would",
       "be",
       "able",
       "to",
       "help",
       "me",
       "the",
       "following",
       "week."
      ],
      "extra": [
       "can"
      ],
      "answer": "She said she would be able to help me the following week.",
      "alt": [],
      "why": "can о будущем → *would be able to*.",
      "wrong": [],
      "extraWhy": {
       "can": "После *said* (в прошлом) can делает шаг назад → *could*: *would be able to*."
      },
      "other": "Начни с She said she would …"
     }
    },
    {
     "ru": "Джек предложил отправить письмо.",
     "words": [
      "Jack",
      "offered",
      "to",
      "post",
      "the",
      "letter."
     ],
     "extra": [
      "shall"
     ],
     "answer": "Jack offered to post the letter.",
     "alt": [],
     "why": "«Shall I…?» — предлагают помочь. Пересказываем: *offered to* + глагол: offered to post.",
     "wrong": [],
     "extraWhy": {
      "shall": "shall при пересказе не остаётся: *offered to* post."
     },
     "other": "Начни с Jack offered …",
     "retry": {
      "ru": "Эмма предложила перевести текст.",
      "words": [
       "Emma",
       "offered",
       "to",
       "translate",
       "the",
       "text."
      ],
      "extra": [
       "should"
      ],
      "answer": "Emma offered to translate the text.",
      "alt": [],
      "why": "«Shall I…?» — предлагают помочь. Пересказываем: *offered to* + глагол: offered to translate.",
      "wrong": [],
      "extraWhy": {
       "should": "should — «следует». Предложила помощь: *offered to* translate."
      },
      "other": "Начни с Emma offered …"
     }
    }
   ]
  }
 ]
};
