/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp8-modals-overview",
 "grade": 8,
 "group": "10+",
 "module": "Module 7 · Education",
 "topic": "Modal verbs (overview)",
 "title": "Модальные глаголы: что означает каждый — can, must, should, may…",
 "memo": {
  "rule": "Модальные глаголы говорят не о самом действии, а о том, *как мы к нему относимся*: надо, можно, нельзя, умею, возможно, советую. Главное — понять, что какой глагол значит.",
  "table": {
   "title": "Надо, можно, нельзя, умею",
   "head": [
    "",
    "Модальные",
    "Пример"
   ],
   "rows": [
    [
     "*надо*",
     "{b:must}\n{b:have to}",
     "We {b:have to} wear a uniform.\nМы должны носить форму."
    ],
    [
     "*не нужно*",
     "{g:don't have to}\n{g:needn't}",
     "You {g:needn't} bring a pen.\nРучку можно не приносить."
    ],
    [
     "*можно*",
     "{b:can}\n{b:may} — вежливее",
     "{b:May} I come in?\nМожно войти?"
    ],
    [
     "*нельзя*",
     "{r:mustn't}\n{r:can't}",
     "You {r:mustn't} use phones in class.\nНа уроке нельзя пользоваться телефонами."
    ],
    [
     "*умею*",
     "{b:can}, {b:could}\n{b:be able to}",
     "I {b:could} read when I was four.\nЯ умел читать в четыре года."
    ]
   ]
  },
  "tables": [
   {
    "title": "Думаем, советуем, предлагаем",
    "head": [
     "",
     "Модальные",
     "Пример"
    ],
    "rows": [
     [
      "*возможно*",
      "{b:may}, {b:might}\n{b:could}",
      "It {b:might} rain later.\nПозже, возможно, пойдёт дождь."
     ],
     [
      "*наверняка*\nвывод",
      "{b:must} — точно да\n{b:can't} — точно нет",
      "He {b:must} be tired.\nОн, должно быть, устал."
     ],
     [
      "*совет*",
      "{b:should}\n{b:ought to}",
      "You {b:should} see a doctor.\nТебе стоит сходить к врачу."
     ],
     [
      "*упрёк*\nкритика",
      "{b:should have}\n{b:could have} + V3",
      "You {b:should have} told me.\nТебе следовало сказать мне."
     ],
     [
      "*помогу?*",
      "{b:Shall I}…?\n{b:Can I}…?",
      "{b:Shall I} open the window?\nОткрыть окно?"
     ],
     [
      "*скорее\nвсего*",
      "{b:should}\n{b:ought to}",
      "They {b:should} be here soon.\nОни, скорее всего, скоро будут здесь."
     ]
    ]
   }
  ],
  "mistakes": [
   {
    "bad": "You mustn't bring a pen — I've got one for you.",
    "good": "You needn't bring a pen — I've got one for you.",
    "why": "*mustn't* — «нельзя». «Не обязательно» — *needn't* или *don't have to*."
   },
   {
    "bad": "He must to study more.",
    "good": "He must study more.",
    "why": "После модальных — глагол без to (кроме *have to* и *ought to*)."
   },
   {
    "bad": "She cans speak French.",
    "good": "She can speak French.",
    "why": "Модальные не меняются: he, she, it *can*, без -s."
   }
  ],
  "remember": "{r:mustn't} = «нельзя», а {g:don't have to} / {g:needn't} = «не обязательно, можно не делать». Не путай!",
  "note": "*can* — ещё и «бывает» вообще: It can get cold here. «Возможно, сегодня» — may, might, could: It might be cold today.",
  "examples": [
   {
    "en": "You mustn't talk loudly in the library.",
    "ru": "В библиотеке нельзя громко разговаривать."
   },
   {
    "en": "Can I borrow your pen? — Yes, you can.",
    "ru": "Можно взять твою ручку? — Да, можно."
   },
   {
    "en": "It can get pretty cold up here.",
    "ru": "Здесь бывает довольно холодно."
   },
   {
    "en": "Everyone ought to recycle.",
    "ru": "Всем следует сдавать отходы на переработку."
   },
   {
    "en": "Shall I pick you up from school?",
    "ru": "Забрать тебя из школы?"
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что значит модальный?",
   "say": "Соедини предложение и его смысл.",
   "hint": "must, have to — надо; don't have to — не обязательно; mustn't — нельзя; Can I…? — можно?; Shall I…? — предлагаю помочь.",
   "items": [
    {
     "pairs": [
      {
       "l": "You must wear a helmet.",
       "r": "обязанность",
       "why": "*must* — «должен, надо»: обязанность."
      },
      {
       "l": "You don't have to come.",
       "r": "нет необходимости",
       "why": "*don't have to* — «не обязательно»."
      },
      {
       "l": "You mustn't run in the corridor.",
       "r": "запрет",
       "why": "*mustn't* — «нельзя»: запрет."
      },
      {
       "l": "Can I use your laptop?",
       "r": "просьба о разрешении",
       "why": "*Can I…?* — «можно мне?»: просим разрешения."
      },
      {
       "l": "Shall I carry your bag?",
       "r": "предложение помощи",
       "why": "*Shall I…?* — «мне (помочь)?»: предлагаем помощь."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "You should go to bed earlier.",
        "r": "совет",
        "why": "*should* — «стоит, следует»: совет."
       },
       {
        "l": "It might snow tomorrow.",
        "r": "возможность",
        "why": "*might* — «возможно»."
       },
       {
        "l": "She can speak three languages.",
        "r": "умение",
        "why": "*can* — «умеет»: способность."
       },
       {
        "l": "The lights are on. He must be at home.",
        "r": "уверенный вывод",
        "why": "*must be* — «наверняка»: вывод по признакам."
       },
       {
        "l": "You needn't print the essay.",
        "r": "нет необходимости",
        "why": "*needn't* — «не нужно, не обязательно»."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Переведи модальный",
   "say": "Выбери модальный глагол с тем же смыслом, что выделенное слово.",
   "hint": "нельзя — mustn't / can't; не обязательно — don't have to / needn't; можно? — May I…? / Can I…?; помочь? — Shall I…?",
   "items": [
    {
     "q": "На экзамене *нельзя* пользоваться словарём. → You ___ use a dictionary in the exam.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "«Нельзя» — запрет: *mustn't*."
      },
      {
       "t": "don't have to",
       "why": "*don't have to* — «не обязательно» (можно, но не нужно). А здесь запрет: *mustn't*."
      },
      {
       "t": "needn't",
       "why": "*needn't* — «не нужно». А здесь запрет: *mustn't*."
      }
     ],
     "retry": {
      "q": "В музее *нельзя* фотографировать. → You ___ take photos in the museum.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "«Нельзя» — запрет: *mustn't*."
       },
       {
        "t": "don't have to",
        "why": "*don't have to* — «не обязательно». А здесь запрет: *mustn't*."
       },
       {
        "t": "needn't",
        "why": "*needn't* — «не нужно». А здесь запрет: *mustn't*."
       }
      ]
     }
    },
    {
     "q": "Тебе *не обязательно* приходить завтра — урока не будет. → You ___ come tomorrow.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "«Не обязательно» — *don't have to*."
      },
      {
       "t": "mustn't",
       "why": "*mustn't* — «нельзя» (запрет). А здесь «не обязательно»: *don't have to*."
      },
      {
       "t": "can't",
       "why": "*can't* — тоже «нельзя». А здесь «не обязательно»: *don't have to*."
      }
     ],
     "retry": {
      "q": "Эссе *не нужно* печатать — можно прислать по почте. → You ___ print your essay.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "«Не нужно» — *needn't*."
       },
       {
        "t": "mustn't",
        "why": "*mustn't* — «нельзя» (запрет). А здесь «не нужно»: *needn't*."
       },
       {
        "t": "can't",
        "why": "*can't* — тоже «нельзя». А здесь «не нужно»: *needn't*."
       }
      ]
     }
    },
    {
     "q": "Учителю, вежливо: «*Можно* мне выйти?» → ___ I leave the room, please?",
     "opts": [
      {
       "t": "May",
       "ok": true,
       "why": "Вежливо просим разрешения — *May I…?*"
      },
      {
       "t": "Must",
       "why": "*must* — «должен»; так разрешения не спрашивают. Нужно *May I…?*"
      },
      {
       "t": "Should",
       "why": "*Should I…?* — «стоит ли мне?», это просьба о совете. Разрешение — *May I…?*"
      }
     ],
     "retry": {
      "q": "Бабушке: «*Помочь* тебе с сумками?» → ___ I help you with your bags?",
      "opts": [
       {
        "t": "Shall",
        "ok": true,
        "why": "Предлагаем помощь — *Shall I…?*"
       },
       {
        "t": "Must",
        "why": "*Must I…?* — «я обязан?». А мы предлагаем помощь: *Shall I…?*"
       },
       {
        "t": "Will",
        "why": "*Will I…?* — вопрос о будущем, помощь так не предлагают. Нужно *Shall I…?*"
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нельзя или не обязательно?",
   "hint": "mustn't, can't — нельзя (запрет). don't have to, needn't — не обязательно (можно не делать).",
   "items": [
    {
     "cols": [
      "Нельзя",
      "Не обязательно"
     ],
     "why": "mustn't / can't — запрет; don't have to / needn't — нет необходимости.",
     "cards": [
      {
       "t": "You mustn't cheat in tests.",
       "c": 0,
       "why": "*mustn't* — запрет: списывать нельзя."
      },
      {
       "t": "You can't park here.",
       "c": 0,
       "why": "*can't* — запрет: парковаться нельзя."
      },
      {
       "t": "Visitors mustn't touch the paintings.",
       "c": 0,
       "why": "*mustn't* — запрет: трогать картины нельзя."
      },
      {
       "t": "You don't have to wear a tie.",
       "c": 1,
       "why": "*don't have to* — галстук не обязателен."
      },
      {
       "t": "You needn't bring lunch — it's free.",
       "c": 1,
       "why": "*needn't* — обед приносить не нужно."
      },
      {
       "t": "Students don't have to buy the book.",
       "c": 1,
       "why": "*don't have to* — покупать книгу не обязательно."
      }
     ],
     "retry": {
      "cols": [
       "Нельзя",
       "Не обязательно"
      ],
      "why": "mustn't / can't — запрет; don't have to / needn't — нет необходимости.",
      "cards": [
       {
        "t": "You mustn't use your phone during the exam.",
        "c": 0,
        "why": "*mustn't* — запрет на экзамене."
       },
       {
        "t": "Visitors can't feed the animals.",
        "c": 0,
        "why": "*can't* — запрет: кормить животных нельзя."
       },
       {
        "t": "You mustn't be late for the bus.",
        "c": 0,
        "why": "*mustn't* — опаздывать нельзя."
       },
       {
        "t": "You don't have to pay — it's free.",
        "c": 1,
        "why": "*don't have to* — платить не нужно."
       },
       {
        "t": "You needn't hurry — we've got lots of time.",
        "c": 1,
        "why": "*needn't* — спешить не обязательно."
       },
       {
        "t": "We don't have to get up early on Sundays.",
        "c": 1,
        "why": "*don't have to* — вставать рано не обязательно."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Первый день в новой школе",
   "hint": "have to — надо; don't have to — не обязательно; can't — нельзя; Can I…? — можно?; Shall I…? — предлагаю.",
   "items": [
    {
     "names": [
      "Nick",
      "Emma"
     ],
     "scene": "Ник первый день в новой школе. Эмма рассказывает ему о правилах.",
     "lines": [
      {
       "who": 0,
       "t": "Is there a uniform here?"
      },
      {
       "who": 1,
       "t": "Yes, you ___ wear a jacket and tie every day.",
       "opts": [
        {
         "t": "have to",
         "ok": true,
         "why": "Форма обязательна — *have to*."
        },
        {
         "t": "don't have to",
         "why": "*don't have to* — «не обязательно». А форма обязательна: *have to*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ I use my phone in class?",
       "opts": [
        {
         "t": "Can",
         "ok": true,
         "why": "Спрашиваем разрешения — *Can I…?*"
        },
        {
         "t": "Must",
         "why": "*Must I…?* — «я обязан?». А Ник спрашивает разрешения: *Can I…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "No, you ___! Teachers take them away.",
       "opts": [
        {
         "t": "can't",
         "ok": true,
         "why": "Запрет — *can't* («нельзя»)."
        },
        {
         "t": "don't have to",
         "why": "*don't have to* — «не обязательно». А здесь запрет: *can't*."
        }
       ]
      },
      {
       "who": 0,
       "t": "What about lunch? Is it expensive?"
      },
      {
       "who": 1,
       "t": "It's free, so you ___ bring any money.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Обед бесплатный — деньги приносить *не обязательно*: don't have to."
        },
        {
         "t": "mustn't",
         "why": "*mustn't* — «нельзя». Приносить деньги не запрещено, просто не нужно: *don't have to*."
        }
       ]
      },
      {
       "who": 1,
       "t": "You look lost. ___ I show you where the science lab is?",
       "opts": [
        {
         "t": "Shall",
         "ok": true,
         "why": "Предлагаем помощь — *Shall I…?*"
        },
        {
         "t": "Must",
         "why": "*Must I…?* — «я обязана?». А Эмма предлагает помощь: *Shall I…?*"
        }
       ]
      },
      {
       "who": 0,
       "t": "Yes, please! Thanks a lot."
      }
     ],
     "why": "have to — надо, Can I…? — можно?, can't — нельзя, don't have to — не обязательно, Shall I…? — предлагаю помочь.",
     "retry": {
      "names": [
       "Olivia",
       "Dad"
      ],
      "scene": "Оливия едет с классом в поход в горы. Папа помогает ей собраться.",
      "lines": [
       {
        "who": 1,
        "t": "Remember, it ___ get really cold in the mountains at night.",
        "opts": [
         {
          "t": "can",
          "ok": true,
          "why": "«Бывает» вообще — *can*: It can get cold."
         },
         {
          "t": "has to",
          "why": "*has to* — «обязан». А папа говорит, что так *бывает*: *can*."
         }
        ]
       },
       {
        "who": 0,
        "t": "___ I take my warm jacket, then?",
        "opts": [
         {
          "t": "Shall",
          "ok": true,
          "why": "Спрашиваем совета — *Shall I…?*"
         },
         {
          "t": "Will",
          "why": "*Will I…?* — вопрос о будущем. Совета так не спрашивают: *Shall I…?*"
         }
        ]
       },
       {
        "who": 1,
        "t": "Yes. It's on the teacher's list, so you ___ take it.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Раз куртка в списке, значит, *надо*: have to."
         },
         {
          "t": "don't have to",
          "why": "*don't have to* — «не обязательно». А раз в списке — надо: *have to*."
         }
        ]
       },
       {
        "who": 0,
        "t": "And my laptop?"
       },
       {
        "who": 1,
        "t": "You ___ take it — there's no Wi-Fi there anyway!",
        "opts": [
         {
          "t": "needn't",
          "ok": true,
          "why": "Брать нет смысла — *needn't* («не нужно»)."
         },
         {
          "t": "mustn't",
          "why": "*mustn't* — «нельзя» (запрет). А тут просто нет смысла брать: *needn't*."
         }
        ]
       }
      ],
      "why": "can — бывает, Shall I…? — совет, have to — надо, needn't — не нужно."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее",
   "hint": "mustn't, can't — запрет. don't have to — «не обязательно». should, ought to — совет. must — обязанность.",
   "items": [
    {
     "q": "Три предложения — запрет. Какое лишнее?",
     "cards": [
      {
       "t": "You mustn't shout in the library.",
       "why": "*mustn't* — запрет. Подходит."
      },
      {
       "t": "You can't eat in the computer lab.",
       "why": "*can't* — запрет. Подходит."
      },
      {
       "t": "Students mustn't leave school without permission.",
       "why": "*mustn't* — запрет. Подходит."
      },
      {
       "t": "You don't have to come to the extra lesson.",
       "ok": true,
       "why": "*don't have to* — «не обязательно», это не запрет. Остальные — запреты."
      }
     ],
     "why": "Три запрета (mustn't, can't) и одно «не обязательно».",
     "retry": {
      "q": "Три предложения — совет. Какое лишнее?",
      "cards": [
       {
        "t": "You should drink more water.",
        "why": "*should* — совет. Подходит."
       },
       {
        "t": "You ought to see a doctor.",
        "why": "*ought to* — совет. Подходит."
       },
       {
        "t": "You should take a break.",
        "why": "*should* — совет. Подходит."
       },
       {
        "t": "Drivers must wear a seat belt.",
        "ok": true,
        "why": "*must* — обязанность (по правилам), а не совет. Остальные — советы."
       }
      ],
      "why": "Три совета (should, ought to) и одна обязанность (must)."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальный глагол",
   "say": "В скобках — подсказка по-русски. Если подходят несколько слов, засчитаем любое.",
   "hint": "умел — could; возможно — may, might, could; совет — should, ought to; не стоит — shouldn't.",
   "items": [
    {
     "q": "(умел) When I was five, I ___ ride a bike.",
     "answers": [
      "could",
      "was able to"
     ],
     "why": "Умение в прошлом — *could*.",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "*can* — умею сейчас. В пять лет — прошлое: *could*."
      },
      {
       "a": [
        "must"
       ],
       "why": "*must* — «должен». «Умел» — *could*."
      }
     ],
     "other": "«Умел» в прошлом — could.",
     "retry": {
      "q": "(умеет) My little sister ___ swim, and she's only five!",
      "answers": [
       "can",
       "is able to"
      ],
      "why": "Умение сейчас — *can*.",
      "wrong": [
       {
        "a": [
         "could"
        ],
        "why": "*could* — «умела» (прошлое). А она умеет сейчас: *can*."
       },
       {
        "a": [
         "cans"
        ],
        "why": "Модальные не меняются: she *can*, без -s."
       }
      ],
      "other": "«Умеет» сейчас — can."
     }
    },
    {
     "q": "(возможно) Take an umbrella. It ___ rain this afternoon.",
     "answers": [
      "might",
      "may",
      "could"
     ],
     "why": "«Возможно» в конкретной ситуации — *might / may / could*.",
     "wrong": [
      {
       "a": [
        "must"
       ],
       "why": "*must* — «наверняка». А мы только предполагаем: *might*."
      },
      {
       "a": [
        "can"
       ],
       "why": "*can* — «бывает вообще». Про сегодняшний день — *might / may / could*."
      }
     ],
     "other": "«Возможно» — might, may или could.",
     "retry": {
      "q": "(возможно) Ask Mr Green. He ___ know the answer.",
      "answers": [
       "might",
       "may",
       "could"
      ],
      "why": "«Возможно» — *might / may / could*.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка». А мы не уверены: *might*."
       },
       {
        "a": [
         "should"
        ],
        "why": "*should* — совет или «скорее всего». «Возможно» — *might / may / could*."
       }
      ],
      "other": "«Возможно» — might, may или could."
     }
    },
    {
     "q": "(совет: стоит) You ___ eat more fruit and vegetables.",
     "answers": [
      "should",
      "ought to"
     ],
     "why": "Совет — *should* или *ought to*.",
     "wrong": [
      {
       "a": [
        "ought"
       ],
       "why": "ought — всегда с to: *ought to*."
      },
      {
       "a": [
        "must"
       ],
       "why": "*must* — строгая обязанность. Совет — *should* / *ought to*."
      },
      {
       "a": [
        "should to"
       ],
       "why": "После should — без to: *should* eat."
      }
     ],
     "other": "Совет — should или ought to.",
     "retry": {
      "q": "(совет: не стоит) You ___ spend so much time on your phone.",
      "answers": [
       "shouldn't",
       "should not",
       "ought not to",
       "oughtn't to"
      ],
      "why": "Совет «не стоит» — *shouldn't*.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "*mustn't* — строгий запрет. Совет «не стоит» — *shouldn't*."
       },
       {
        "a": [
         "don't have to",
         "do not have to"
        ],
        "why": "*don't have to* — «не обязательно». Совет «не стоит» — *shouldn't*."
       }
      ],
      "other": "Совет «не стоит» — shouldn't."
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Верно ли переведено?",
   "hint": "mustn't — нельзя; don't have to, needn't — не обязательно; could — умел; must be — должно быть; ought to — следует.",
   "items": [
    {
     "q": "Верно ли переведено предложение?",
     "rows": [
      {
       "s": "You don't have to come. — Тебе нельзя приходить.",
       "ok": false,
       "why": "*don't have to* — «не обязательно»: Тебе не обязательно приходить.",
       "brief": "не обязательно, а не нельзя."
      },
      {
       "s": "May I come in? — Можно войти?",
       "ok": true,
       "why": "Верно: May I…? — вежливое «можно?».",
       "brief": "May I…? — можно?"
      },
      {
       "s": "He can't be at school. — Не может быть, что он в школе.",
       "ok": true,
       "why": "Верно: can't be — «не может быть».",
       "brief": "can't be — не может быть."
      },
      {
       "s": "Shall I help you? — Тебе помочь?",
       "ok": true,
       "why": "Верно: Shall I…? — предлагаем помощь.",
       "brief": "Shall I…? — предложение."
      },
      {
       "s": "You mustn't tell anyone. — Можешь никому не говорить.",
       "ok": false,
       "why": "*mustn't* — «нельзя»: Никому нельзя говорить.",
       "brief": "mustn't — нельзя."
      }
     ],
     "why": "mustn't — нельзя; don't have to — не обязательно.",
     "retry": {
      "q": "Верно ли переведено предложение?",
      "rows": [
       {
        "s": "You needn't wait for me. — Тебе нельзя меня ждать.",
        "ok": false,
        "why": "*needn't* — «не нужно»: Можешь меня не ждать.",
        "brief": "needn't — не нужно."
       },
       {
        "s": "It might snow tonight. — Ночью, возможно, пойдёт снег.",
        "ok": true,
        "why": "Верно: might — «возможно».",
        "brief": "might — возможно."
       },
       {
        "s": "She must be tired. — Она, должно быть, устала.",
        "ok": true,
        "why": "Верно: must be — уверенный вывод.",
        "brief": "must be — должно быть."
       },
       {
        "s": "You ought to apologise. — Тебе следует извиниться.",
        "ok": true,
        "why": "Верно: ought to — совет «следует».",
        "brief": "ought to — следует."
       },
       {
        "s": "I could swim when I was four. — Я смогу плавать в четыре года.",
        "ok": false,
        "why": "*could* — «умел» (прошлое): Я умел плавать в четыре года.",
        "brief": "could — умел."
       }
      ],
      "why": "needn't — не нужно; could — умел; might — возможно."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Правила школы",
   "hint": "Запрет — *mustn't* и *can't*. don't have to, needn't — «не обязательно», should — совет.",
   "items": [
    {
     "task": "Нажми на модальные глаголы, которые означают *запрет* («нельзя»).",
     "text": "Students mustn't use phones in class. You don't have to wear a tie on Fridays. You can't eat in the library. You should always be polite to your teachers.",
     "ok": [
      1,
      16
     ],
     "notes": {
      "7": "*don't have to* — «не обязательно», это не запрет.",
      "22": "*should* — совет, а не запрет."
     },
     "why": "Запреты: mustn't use, can't eat. don't have to — «не обязательно», should — совет.",
     "retry": {
      "task": "Нажми на модальные глаголы, которые означают *запрет* («нельзя»).",
      "text": "Welcome to the science lab! You mustn't touch the equipment without a teacher. You needn't bring goggles — we have some. You can't eat or drink here. You should wash your hands after every lesson.",
      "ok": [
       6,
       22
      ],
      "notes": {
       "14": "*needn't* — «не нужно», это не запрет.",
       "28": "*should* — совет, а не запрет."
      },
      "why": "Запреты: mustn't touch, can't eat. needn't — «не нужно», should — совет."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным",
   "say": "Перескажи с модальным глаголом — смысл тот же.",
   "hint": "Не обязательно → don't have to / needn't. Запрещено → mustn't. Возможно → might. После модального — глагол без to.",
   "items": [
    {
     "src": "It isn't necessary for you to come early.",
     "task": "Начни так: You don't…",
     "answers": [
      "You don't have to come early.",
      "You do not have to come early."
     ],
     "why": "«Не обязательно» — *don't have to*.",
     "wrong": [
      {
       "a": [
        "You don't must come early."
       ],
       "why": "must не бывает с don't. «Не обязательно» — *don't have to*."
      },
      {
       "a": [
        "You don't have to coming early.",
        "You don't have come early."
       ],
       "why": "Схема: don't have *to* + глагол: don't have to come."
      }
     ],
     "other": "Схема: You don't have to + глагол …",
     "retry": {
      "src": "It isn't necessary for you to print your homework.",
      "task": "Начни так: You needn't…",
      "answers": [
       "You needn't print your homework."
      ],
      "why": "«Не нужно» — *needn't* + глагол без to.",
      "wrong": [
       {
        "a": [
         "You needn't to print your homework."
        ],
        "why": "После needn't — глагол без to: needn't *print*."
       },
       {
        "a": [
         "You needn't printing your homework.",
         "You needn't prints your homework."
        ],
        "why": "После needn't — начальная форма: needn't *print*."
       }
      ],
      "other": "Схема: You needn't + глагол …"
     }
    },
    {
     "src": "It's against the rules to run in the corridor.",
     "task": "Начни так: You mustn't…",
     "answers": [
      "You mustn't run in the corridor.",
      "You must not run in the corridor."
     ],
     "why": "Запрет — *mustn't* + глагол без to.",
     "wrong": [
      {
       "a": [
        "You mustn't to run in the corridor."
       ],
       "why": "После mustn't — глагол без to: mustn't *run*."
      },
      {
       "a": [
        "You mustn't running in the corridor.",
        "You mustn't runs in the corridor."
       ],
       "why": "После mustn't — начальная форма: mustn't *run*."
      }
     ],
     "other": "Схема: You mustn't + глагол …",
     "retry": {
      "src": "Perhaps it will rain later.",
      "task": "Начни так: It might…",
      "answers": [
       "It might rain later."
      ],
      "why": "«Возможно» — *might* + глагол без to.",
      "wrong": [
       {
        "a": [
         "It might to rain later."
        ],
        "why": "После might — глагол без to: might *rain*."
       },
       {
        "a": [
         "It might rains later.",
         "It might raining later."
        ],
        "why": "После might — начальная форма: might *rain*."
       },
       {
        "a": [
         "It might will rain later."
        ],
        "why": "might уже говорит о будущем — will не нужен: might *rain*."
       }
      ],
      "other": "Схема: It might + глагол …"
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на неверное слово и впиши правильное.",
   "hint": "Проверь смысл: «нельзя» или «не обязательно»? И форму: модальные не меняются (без -s).",
   "items": [
    {
     "s": "You mustn't bring your lunch — the food in the canteen is free.",
     "bad": 1,
     "fix": [
      "needn't",
      "don't have to"
     ],
     "why": "Еда бесплатная — приносить обед *не нужно*: needn't. mustn't — «нельзя».",
     "wrong": [
      {
       "a": [
        "can't"
       ],
       "why": "*can't* — тоже «нельзя». А нужно «не нужно»: *needn't*."
      }
     ],
     "pick": {
      "10": "*canteen* — верно: столовая."
     },
     "retry": {
      "s": "You mustn't pay for the museum — it's free for students.",
      "bad": 1,
      "fix": [
       "needn't",
       "don't have to"
      ],
      "why": "Вход бесплатный — платить *не нужно*: needn't. mustn't — «нельзя».",
      "wrong": [
       {
        "a": [
         "can't"
        ],
        "why": "*can't* — тоже «нельзя». А нужно «не нужно»: *needn't*."
       }
      ],
      "pick": {
       "5": "*museum* — верно."
      }
     }
    },
    {
     "s": "My sister cans speak three languages.",
     "bad": 2,
     "fix": [
      "can"
     ],
     "why": "Модальные не меняются: she *can*, без -s.",
     "wrong": [
      {
       "a": [
        "could"
       ],
       "why": "*could* — «умела» (прошлое). Она умеет сейчас: *can*."
      }
     ],
     "pick": {
      "1": "*sister* — верно."
     },
     "retry": {
      "s": "Our teacher mays give us a test tomorrow.",
      "bad": 2,
      "fix": [
       "may",
       "might"
      ],
      "why": "Модальные не меняются: he *may*, без -s.",
      "wrong": [
       {
        "a": [
         "must"
        ],
        "why": "*must* — «наверняка» или «должен». А тут «возможно»: *may*."
       }
      ],
      "pick": {
       "1": "*teacher* — верно."
      }
     }
    }
   ]
  }
 ]
};
