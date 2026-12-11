/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp9-reported-modals-more",
 "grade": 9,
 "group": "10+",
 "module": "Module 8 · Challenges",
 "topic": "Reported Speech",
 "title": "Reported Speech: will → would, Shall I…? → offered; should не меняется",
 "memo": {
  "rule": "После {b:said} {p:will} и {p:shall} сдвигаются в прошлое. А {g:would, could, might, should, ought to, had better, used to, mustn't} остаются как были.",
  "table": {
   "head": [
    "",
    "Сказали",
    "Пересказали"
   ],
   "rows": [
    [
     "{p:will}",
     "\"I{p:'ll} call you.\"",
     "She said she {o:would} call me.\nОна сказала, что позвонит мне."
    ],
    [
     "{p:shall}\n(о будущем)",
     "\"We {p:shall} be late.\"",
     "They said they {o:would} be late.\nОни сказали, что опоздают."
    ],
    [
     "{p:What shall I…?}\n(совет)",
     "\"What {p:shall} I do?\"",
     "He asked what he {o:should} do.\nОн спросил, что ему делать."
    ],
    [
     "{p:Shall I…?}\n(помощь)",
     "\"{p:Shall} I carry it?\"",
     "He {o:offered} {o:to carry} it.\nОн предложил это понести."
    ]
   ]
  },
  "tables": [
   {
    "title": "Эти слова не меняются",
    "head": [
     "Слово",
     "Пересказали"
    ],
    "rows": [
     [
      "{g:should}, {g:ought to}",
      "Mum said I {g:should} rest.\nМама сказала, что мне стоит отдохнуть."
     ],
     [
      "{g:had better}",
      "He said we{g:'d better} hurry.\nОн сказал, что нам лучше поторопиться."
     ],
     [
      "{g:mustn't}",
      "She said we {g:mustn't} swim there.\nОна сказала, что там нельзя плавать."
     ],
     [
      "{g:would, could, might, used to}",
      "He said he {g:used to} live in Spain.\nОн сказал, что раньше жил в Испании."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "Dad said he will be home at seven.",
    "good": "Dad said he would be home at seven.",
    "why": "После said *will* → *would*."
   },
   {
    "bad": "Tom offered carrying my bag.",
    "good": "Tom offered to carry my bag.",
    "why": "После *offered* — *to + глагол*."
   },
   {
    "bad": "He said we had better to leave.",
    "good": "He said we had better leave.",
    "why": "После *had better* — глагол без *to*."
   }
  ],
  "remember": "{p:will} → {o:would}; «{p:Shall I} carry it?» → {o:offered to}; «What {p:shall} I do?» → {o:should}. {g:should, ought to, had better, mustn't, used to} — {g:без изменений}.",
  "note": "В этом уроке сдвигаются только will и shall (can, may, must — в прошлом уроке). Если в словах уже было would, could, might, should — оставляем как есть.",
  "examples": [
   {
    "en": "The leader said the climb would take six hours.",
    "ru": "Руководитель сказал, что подъём займёт шесть часов."
   },
   {
    "en": "Ben offered to carry my rucksack.",
    "ru": "Бен предложил понести мой рюкзак."
   },
   {
    "en": "I asked the guide which path we should take.",
    "ru": "Я спросил гида, по какой тропе нам идти."
   },
   {
    "en": "The coach said we ought to train harder.",
    "ru": "Тренер сказал, что нам следует тренироваться усерднее."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Кто что сказал?",
   "hint": "*will* → would; «Shall I…?» (помощь) → offered to; «What shall I…?» → should. *should, might, had better, used to* не меняются.",
   "items": [
    {
     "pairs": [
      {
       "l": "Ella: \"I'll call you later.\"",
       "r": "Ella said she would call me later.",
       "why": "*will* ('ll) → *would*."
      },
      {
       "l": "Ben: \"Shall I open the window?\"",
       "r": "Ben offered to open the window.",
       "why": "«Shall I …?» — предложение помочь → *offered to*."
      },
      {
       "l": "Doctor: \"You should rest.\"",
       "r": "The doctor said I should rest.",
       "why": "*should* не меняется."
      },
      {
       "l": "Gran: \"We used to live in Spain.\"",
       "r": "Gran said they used to live in Spain.",
       "why": "*used to* не меняется."
      },
      {
       "l": "Kim: \"What shall I wear?\"",
       "r": "Kim asked what she should wear.",
       "why": "«What shall I …?» — просьба о совете → *should*."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "Dad: \"I'll be back at six.\"",
        "r": "Dad said he would be back at six.",
        "why": "*will* ('ll) → *would*."
       },
       {
        "l": "Gran: \"Shall I make some tea?\"",
        "r": "Gran offered to make some tea.",
        "why": "«Shall I …?» — предложение помочь → *offered to*."
       },
       {
        "l": "Mum: \"You'd better take an umbrella.\"",
        "r": "Mum said I'd better take an umbrella.",
        "why": "*had better* ('d better) не меняется."
       },
       {
        "l": "Lily: \"I might join the climbing club.\"",
        "r": "Lily said she might join the climbing club.",
        "why": "*might* не меняется."
       },
       {
        "l": "Sam: \"Where shall we put the tent?\"",
        "r": "Sam asked where they should put the tent.",
        "why": "«Where shall we …?» — просьба о совете → *should*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери правильный вариант",
   "hint": "*will* после said → *would*. *should, ought to, mustn't* — не меняются.",
   "items": [
    {
     "q": "\"I'll finish the race,\" said Paul. → Paul said he ___ finish the race.",
     "opts": [
      {
       "t": "would",
       "ok": true,
       "why": "После said *will* → *would*."
      },
      {
       "t": "will",
       "why": "После said *will* сдвигается в прошлое: *would*."
      },
      {
       "t": "should",
       "why": "*should* — «следует», другой смысл. Пол сказал *will* → *would*."
      }
     ],
     "retry": {
      "q": "\"The water will be very cold,\" the instructor said. → The instructor said the water ___ be very cold.",
      "opts": [
       {
        "t": "would",
        "ok": true,
        "why": "После said *will* → *would*."
       },
       {
        "t": "will",
        "why": "После said *will* сдвигается в прошлое: *would*."
       },
       {
        "t": "shall",
        "why": "*shall* — это не прошедшая форма. *will* → *would*."
       }
      ]
     }
    },
    {
     "q": "\"You ought to wear warm clothes,\" said Mum. → Mum said I ___ wear warm clothes.",
     "opts": [
      {
       "t": "ought to",
       "ok": true,
       "why": "*ought to* не меняется."
      },
      {
       "t": "had to",
       "why": "*had to* — «пришлось, было надо», это другой смысл. Мама советовала: *ought to* остаётся."
      },
      {
       "t": "would ought to",
       "why": "*would* с *ought to* не ставят. *ought to* просто остаётся."
      }
     ],
     "retry": {
      "q": "\"You mustn't swim here,\" the lifeguard told us. → The lifeguard told us we ___ swim there.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "*mustn't* (запрет) не меняется."
       },
       {
        "t": "didn't must",
        "why": "У *must* нет формы с did. *mustn't* просто остаётся."
       },
       {
        "t": "mustn't to",
        "why": "После *mustn't* не ставят *to*. Правильно: *mustn't swim*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Поход с клубом",
   "hint": "*will* → would; «Shall I…?» (помощь) → offered to; «Which path shall we…?» → should; *had better* не меняется.",
   "items": [
    {
     "names": [
      "Ella",
      "Max"
     ],
     "scene": "Макс рассказывает Элле, как прошёл поход с клубом туристов.",
     "lines": [
      {
       "who": 0,
       "t": "Was Ben helpful on the hike?"
      },
      {
       "who": 1,
       "t": "Yes! When I got tired, he ___ carry my backpack.",
       "opts": [
        {
         "t": "offered to",
         "ok": true,
         "why": "«Shall I carry it?» → *offered to carry*."
        },
        {
         "t": "offered carrying",
         "why": "После *offered* — *to + глагол*: offered to carry."
        }
       ]
      },
      {
       "who": 0,
       "t": "And what did the guide say about the weather?"
      },
      {
       "who": 1,
       "t": "She said it ___ be sunny all day.",
       "opts": [
        {
         "t": "would",
         "ok": true,
         "why": "*will* после said → *would*."
        },
        {
         "t": "shall",
         "why": "*shall* — не прошедшая форма. *will* → *would*."
        }
       ]
      },
      {
       "who": 0,
       "t": "Did you get lost?"
      },
      {
       "who": 1,
       "t": "Almost! I asked her which path we ___ take, and she showed us on the map.",
       "opts": [
        {
         "t": "should",
         "ok": true,
         "why": "«Which path shall we take?» — просьба о совете → *should*."
        },
        {
         "t": "shall",
         "why": "В пересказе *shall* сдвигается: *should*."
        }
       ]
      },
      {
       "who": 1,
       "t": "Then she said we ___ better start back before dark.",
       "opts": [
        {
         "t": "had",
         "ok": true,
         "why": "*had better* не меняется."
        },
        {
         "t": "would",
         "why": "Такого выражения нет. «Лучше бы» — *had better*."
        }
       ]
      }
     ],
     "why": "will → would; Shall I…? → offered to; shall в вопросе → should; had better — как было.",
     "retry": {
      "names": [
       "Zoe",
       "Sam"
      ],
      "scene": "Сэм рассказывает Зои о первом занятии на скалодроме.",
      "lines": [
       {
        "who": 0,
        "t": "How was your first climbing lesson?"
       },
       {
        "who": 1,
        "t": "Great! The instructor ___ check my ropes.",
        "opts": [
         {
          "t": "offered to",
          "ok": true,
          "why": "«Shall I check your ropes?» → *offered to check*."
         },
         {
          "t": "offered checking",
          "why": "После *offered* — *to + глагол*: offered to check."
         }
        ]
       },
       {
        "who": 1,
        "t": "He said the wall ___ be easy for beginners.",
        "opts": [
         {
          "t": "would",
          "ok": true,
          "why": "*will* после said → *would*."
         },
         {
          "t": "shall",
          "why": "*shall* — не прошедшая форма. *will* → *would*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Was it easy?"
       },
       {
        "who": 1,
        "t": "Not really. Halfway up I asked him where I ___ put my foot next.",
        "opts": [
         {
          "t": "should",
          "ok": true,
          "why": "«Where shall I put my foot?» — просьба о совете → *should*."
         },
         {
          "t": "shall",
          "why": "В пересказе *shall* сдвигается: *should*."
         }
        ]
       },
       {
        "who": 1,
        "t": "In the end he said we ___ better rest for a while.",
        "opts": [
         {
          "t": "had",
          "ok": true,
          "why": "*had better* не меняется."
         },
         {
          "t": "would",
          "why": "Такого выражения нет. «Лучше бы» — *had better*."
         }
        ]
       }
      ],
      "why": "will → would; Shall I…? → offered to; shall в вопросе → should; had better — как было."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши одно слово",
   "hint": "*will* → would. *had better* и *used to* не меняются.",
   "items": [
    {
     "q": "\"I'll never give up,\" said Anna. → Anna said she ___ never give up.",
     "answers": [
      "would"
     ],
     "why": "После said *will* → *would*.",
     "wrong": [
      {
       "a": [
        "will"
       ],
       "why": "После said *will* сдвигается в прошлое: *would*."
      },
      {
       "a": [
        "should"
       ],
       "why": "*should* — «следует», другой смысл. *will* → *would*."
      }
     ],
     "other": "Впиши прошедшую форму от will.",
     "retry": {
      "q": "\"We'll reach the top by noon,\" said the climbers. → The climbers said they ___ reach the top by noon.",
      "answers": [
       "would"
      ],
      "why": "После said *will* → *would*.",
      "wrong": [
       {
        "a": [
         "will"
        ],
        "why": "После said *will* сдвигается в прошлое: *would*."
       },
       {
        "a": [
         "should"
        ],
        "why": "*should* — «следует», другой смысл. *will* → *would*."
       }
      ],
      "other": "Впиши прошедшую форму от will."
     }
    },
    {
     "q": "\"You had better stay in the tent,\" said the guide. → The guide said we ___ better stay in the tent.",
     "answers": [
      "had",
      "'d"
     ],
     "why": "*had better* не меняется.",
     "wrong": [
      {
       "a": [
        "would"
       ],
       "why": "Такого выражения нет: «лучше бы» — *had better*."
      },
      {
       "a": [
        "have"
       ],
       "why": "Выражение всегда *had better* — с *had*."
      }
     ],
     "other": "Выражение «лучше бы» — … better.",
     "retry": {
      "q": "\"I used to be afraid of heights,\" said Tom. → Tom said he ___ to be afraid of heights.",
      "answers": [
       "used"
      ],
      "why": "*used to* не меняется.",
      "wrong": [
       {
        "a": [
         "had used"
        ],
        "why": "*used to* не сдвигают: he *used to* be afraid."
       },
       {
        "a": [
         "was used"
        ],
        "why": "*was used to* — «привык к», это другое. Здесь *used to* — «раньше»."
       }
      ],
      "other": "Впиши слово из выражения «раньше было» — … to."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "Из этих слов меняются только *will* и *shall*. *should, might, could, ought to, had better, used to, mustn't, would* остаются.",
   "items": [
    {
     "q": "В пересказе после said модальный глагол не меняется — кроме одного предложения. Какого?",
     "cards": [
      {
       "t": "\"I will help.\"",
       "ok": true,
       "why": "*will* → *would*. Этот глагол меняется — он лишний."
      },
      {
       "t": "\"I should help.\"",
       "why": "*should* не меняется."
      },
      {
       "t": "\"I might help.\"",
       "why": "*might* не меняется."
      },
      {
       "t": "\"I could help.\"",
       "why": "*could* не меняется."
      },
      {
       "t": "\"I ought to help.\"",
       "why": "*ought to* не меняется."
      }
     ],
     "why": "Из этих глаголов меняется только will; should, might, could, ought to — нет.",
     "retry": {
      "q": "В пересказе после said модальный глагол не меняется — кроме одного предложения. Какого?",
      "cards": [
       {
        "t": "\"We'll be late.\"",
        "ok": true,
        "why": "*'ll* (will) → *would*. Этот глагол меняется — он лишний."
       },
       {
        "t": "\"We'd better hurry.\"",
        "why": "*had better* не меняется."
       },
       {
        "t": "\"We mustn't be late.\"",
        "why": "*mustn't* не меняется."
       },
       {
        "t": "\"We used to be late.\"",
        "why": "*used to* не меняется."
       },
       {
        "t": "\"We would always be late.\"",
        "why": "*would* не меняется."
       }
      ],
      "why": "Из этих глаголов меняется только will ('ll); had better, mustn't, used to, would — нет."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Перескажи",
   "hint": "«Shall I …?» (предлагаю помочь) → *offered to* + глагол. *will* → would, *tomorrow* → the next day.",
   "items": [
    {
     "src": "\"Shall I carry your rucksack?\" Tom asked Lisa.",
     "task": "Перескажи с offered: Tom offered …",
     "answers": [
      "Tom offered to carry Lisa's rucksack.",
      "Tom offered to carry her rucksack."
     ],
     "why": "Предложение помочь → *offered to carry*; *your* → *her* (или Lisa's).",
     "wrong": [
      {
       "a": [
        "Tom offered carrying Lisa's rucksack.",
        "Tom offered carrying her rucksack."
       ],
       "why": "После *offered* — *to + глагол*: offered to carry."
      },
      {
       "a": [
        "Tom offered to carry your rucksack."
       ],
       "why": "Том говорил с Лизой: *your* → *her* (или Lisa's)."
      }
     ],
     "other": "Начни: Tom offered to …",
     "retry": {
      "src": "\"Shall I call an ambulance?\" the man asked.",
      "task": "Перескажи с offered: The man offered …",
      "answers": [
       "The man offered to call an ambulance."
      ],
      "why": "Предложение помочь → *offered to call*.",
      "wrong": [
       {
        "a": [
         "The man offered calling an ambulance."
        ],
        "why": "После *offered* — *to + глагол*: offered to call."
       },
       {
        "a": [
         "The man offered that he would call an ambulance."
        ],
        "why": "После *offer* не ставят that. Нужно *offered to call*."
       }
      ],
      "other": "Начни: The man offered to …"
     }
    },
    {
     "src": "\"I will phone you tomorrow,\" Kate said to me.",
     "task": "Перескажи: Kate said she …",
     "answers": [
      "Kate said that she would phone me the next day.",
      "Kate said that she would phone me the following day.",
      "Kate said that she 'd phone me the next day.",
      "Kate said that she 'd phone me the following day.",
      "Kate said she would phone me the next day.",
      "Kate said she would phone me the following day.",
      "Kate said she 'd phone me the next day.",
      "Kate said she 'd phone me the following day.",
      "Kate said that she'd phone me the next day.",
      "Kate said that she'd phone me the following day.",
      "Kate said she'd phone me the next day.",
      "Kate said she'd phone me the following day."
     ],
     "why": "*will* → *would*, *you* → *me*, *tomorrow* → *the next day*.",
     "wrong": [
      {
       "a": [
        "Kate said that she would phone me tomorrow.",
        "Kate said she would phone me tomorrow."
       ],
       "why": "*tomorrow* в пересказе → *the next day*."
      },
      {
       "a": [
        "Kate said that she will phone me the next day.",
        "Kate said that she will phone me the following day.",
        "Kate said she will phone me the next day.",
        "Kate said she will phone me the following day."
       ],
       "why": "После said *will* → *would*."
      }
     ],
     "other": "Начни: Kate said she would … И замени tomorrow.",
     "retry": {
      "src": "\"We will start the climb tomorrow,\" said the leader.",
      "task": "Перескажи: The leader said they …",
      "answers": [
       "The leader said that they would start the climb the next day.",
       "The leader said that they would start the climb the following day.",
       "The leader said that they 'd start the climb the next day.",
       "The leader said that they 'd start the climb the following day.",
       "The leader said they would start the climb the next day.",
       "The leader said they would start the climb the following day.",
       "The leader said they 'd start the climb the next day.",
       "The leader said they 'd start the climb the following day.",
       "The leader said that they'd start the climb the next day.",
       "The leader said that they'd start the climb the following day.",
       "The leader said they'd start the climb the next day.",
       "The leader said they'd start the climb the following day."
      ],
      "why": "*will* → *would*, *we* → *they*, *tomorrow* → *the next day*.",
      "wrong": [
       {
        "a": [
         "The leader said that they would start the climb tomorrow.",
         "The leader said they would start the climb tomorrow."
        ],
        "why": "*tomorrow* в пересказе → *the next day*."
       },
       {
        "a": [
         "The leader said that they will start the climb the next day.",
         "The leader said that they will start the climb the following day.",
         "The leader said they will start the climb the next day.",
         "The leader said they will start the climb the following day."
        ],
        "why": "После said *will* → *would*."
       }
      ],
      "other": "Начни: The leader said they would … И замени tomorrow."
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Меняется или нет?",
   "hint": "Из этих слов после said меняются только *will* и *shall*. Остальные остаются как были.",
   "items": [
    {
     "cols": [
      "меняется",
      "не меняется"
     ],
     "cards": [
      {
       "t": "will",
       "c": 0,
       "why": "*will* → *would*."
      },
      {
       "t": "should",
       "c": 1,
       "why": "*should* остаётся."
      },
      {
       "t": "mustn't",
       "c": 1,
       "why": "*mustn't* остаётся."
      },
      {
       "t": "shall",
       "c": 0,
       "why": "*shall* → *would* / *should* / *offered to*."
      },
      {
       "t": "had better",
       "c": 1,
       "why": "*had better* остаётся."
      },
      {
       "t": "used to",
       "c": 1,
       "why": "*used to* остаётся."
      }
     ],
     "why": "Меняются will и shall; should, mustn't, had better, used to — нет.",
     "retry": {
      "cols": [
       "меняется",
       "не меняется"
      ],
      "cards": [
       {
        "t": "'ll",
        "c": 0,
        "why": "*'ll* (will) → *would*."
       },
       {
        "t": "might",
        "c": 1,
        "why": "*might* остаётся."
       },
       {
        "t": "ought to",
        "c": 1,
        "why": "*ought to* остаётся."
       },
       {
        "t": "Shall I …?",
        "c": 0,
        "why": "«Shall I …?» → *offered to* или *should*."
       },
       {
        "t": "could",
        "c": 1,
        "why": "*could* остаётся."
       },
       {
        "t": "would",
        "c": 1,
        "why": "*would* остаётся."
       }
      ],
      "why": "Меняются will ('ll) и shall; might, ought to, could, would — нет."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "hint": "После said *will* → would. После *offered* — *to* + глагол.",
   "items": [
    {
     "s": "Grandpa said he will take us fishing the next day.",
     "bad": 3,
     "fix": [
      "would"
     ],
     "why": "После said *will* → *would*.",
     "wrong": [
      {
       "a": [
        "shall"
       ],
       "why": "*shall* — не прошедшая форма. *will* → *would*."
      }
     ],
     "pick": {
      "8": "*the next day* — верно: tomorrow уже заменили. Ошибка раньше."
     },
     "retry": {
      "s": "Mia said she will send me the photos the following week.",
      "bad": 3,
      "fix": [
       "would"
      ],
      "why": "После said *will* → *would*.",
      "wrong": [
       {
        "a": [
         "shall"
        ],
        "why": "*shall* — не прошедшая форма. *will* → *would*."
       }
      ],
      "pick": {
       "9": "*the following week* — верно: next week уже заменили. Ошибка раньше."
      }
     }
    },
    {
     "s": "Jack offered carrying the heavy box.",
     "bad": 2,
     "fix": [
      "to carry"
     ],
     "why": "После *offered* — *to + глагол*: offered to carry.",
     "wrong": [
      {
       "a": [
        "carry"
       ],
       "why": "Не хватает *to*: offered *to carry*."
      }
     ],
     "pick": {
      "1": "*offered* — верно: «Shall I …?» → offered. Ошибка в форме глагола после него."
     },
     "retry": {
      "s": "The waiter offered bringing us some water.",
      "bad": 3,
      "fix": [
       "to bring"
      ],
      "why": "После *offered* — *to + глагол*: offered to bring.",
      "wrong": [
       {
        "a": [
         "bring"
        ],
        "why": "Не хватает *to*: offered *to bring*."
       }
      ],
      "pick": {
       "2": "*offered* — верно: «Shall I …?» → offered. Ошибка в форме глагола после него."
      }
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно или нет?",
   "hint": "Проверь: will → would; после offered — to; после had better, should, might — глагол без to.",
   "items": [
    {
     "q": "Правильно ли составлен пересказ?",
     "labels": [
      "Верно",
      "Неверно"
     ],
     "rows": [
      {
       "s": "She said she would meet us at the station.",
       "ok": true,
       "why": "Всё верно: *will* → *would*.",
       "brief": "will → would."
      },
      {
       "s": "He said we had better to leave early.",
       "ok": false,
       "why": "После *had better* — глагол без *to*: had better *leave*.",
       "brief": "had better leave."
      },
      {
       "s": "The guide said we ought to stay together.",
       "ok": true,
       "why": "Всё верно: *ought to* не меняется.",
       "brief": "ought to — как было."
      },
      {
       "s": "Tom offered helping me with the tent.",
       "ok": false,
       "why": "После *offered* — *to + глагол*: offered *to help*.",
       "brief": "offered to help."
      },
      {
       "s": "Dad said he used to climb mountains.",
       "ok": true,
       "why": "Всё верно: *used to* не меняется.",
       "brief": "used to — как было."
      },
      {
       "s": "She said she might to come later.",
       "ok": false,
       "why": "После *might* не ставят *to*: might *come*.",
       "brief": "might come."
      }
     ],
     "why": "will → would; offered to + глагол; should, might, ought to, had better, used to — не меняются.",
     "retry": {
      "q": "Правильно ли составлен пересказ?",
      "labels": [
       "Верно",
       "Неверно"
      ],
      "rows": [
       {
        "s": "He said he would finish the project on time.",
        "ok": true,
        "why": "Всё верно: *will* → *would*.",
        "brief": "will → would."
       },
       {
        "s": "Mum said I should to drink more water.",
        "ok": false,
        "why": "После *should* не ставят *to*: should *drink*.",
        "brief": "should drink."
       },
       {
        "s": "The guard said we mustn't take photos.",
        "ok": true,
        "why": "Всё верно: *mustn't* не меняется.",
        "brief": "mustn't — как было."
       },
       {
        "s": "Ann offered carrying my bags.",
        "ok": false,
        "why": "После *offered* — *to + глагол*: offered *to carry*.",
        "brief": "offered to carry."
       },
       {
        "s": "Max said he could ski when he was six.",
        "ok": true,
        "why": "Всё верно: *could* не меняется.",
        "brief": "could — как было."
       },
       {
        "s": "The coach said we would had a match on Sunday.",
        "ok": false,
        "why": "После *would* — глагол без окончаний: would *have*.",
        "brief": "would have."
       }
      ],
      "why": "will → would; offered to + глагол; should, mustn't, could — не меняются."
     }
    }
   ]
  },
  {
   "type": "order",
   "title": "Собери предложение",
   "hint": "«Shall I …?» → *offered to*; *will* → *would*. Одно слово лишнее.",
   "items": [
    {
     "ru": "Моя сестра предложила приготовить ужин для всех.",
     "words": [
      "my",
      "sister",
      "offered",
      "to",
      "cook",
      "dinner",
      "for",
      "everyone"
     ],
     "extra": [
      "cooking"
     ],
     "answer": "My sister offered to cook dinner for everyone.",
     "why": "После *offered* — *to + глагол*: offered to cook.",
     "extraWhy": {
      "cooking": "После *offered* не ставят -ing: offered *to cook*."
     },
     "wrong": [],
     "other": "Начни: My sister offered …",
     "retry": {
      "ru": "Гид сказал, что поход будет трудным.",
      "words": [
       "the",
       "guide",
       "said",
       "the",
       "hike",
       "would",
       "be",
       "difficult"
      ],
      "extra": [
       "will"
      ],
      "answer": "The guide said the hike would be difficult.",
      "why": "После said *will* → *would*.",
      "extraWhy": {
       "will": "После *said* *will* сдвигается в *would*."
      },
      "wrong": [],
      "other": "Начни: The guide said the hike …"
     }
    }
   ]
  }
 ]
};
