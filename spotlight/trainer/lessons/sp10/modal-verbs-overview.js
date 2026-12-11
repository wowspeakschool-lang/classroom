/* Тренажёр Spotlight — данные урока. Формат полей — в шапке engine/trainer.js.
   Только JSON после "window.LESSON = " — его читает check_lessons.py. */
window.LESSON = {
 "id": "sp10-modal-verbs-overview",
 "grade": 10,
 "group": "10+",
 "module": "Module 7 · Let's have fun",
 "topic": "Modal verbs (revision)",
 "title": "Модальные глаголы: что означает каждый — must, mustn't, don't have to, should, might",
 "memo": {
  "rule": "У каждого модального глагола своё значение: умею, можно, надо, нельзя, не обязательно, советую, возможно, наверняка. Выбирай глагол по тому, *что хочешь сказать*.",
  "table": {
   "head": [
    "Что хотим сказать",
    "Пример"
   ],
   "rows": [
    [
     "Умею, могу\n{b:can, could, be able to}",
     "She {b:can} sing really well.\nОна умеет очень хорошо петь."
    ],
    [
     "Можно? Разрешение, просьба\n{b:can, could, may}",
     "{b:Could} I borrow your ticket?\nМожно взять твой билет?"
    ],
    [
     "Надо, обязан\n{b:must, have to}",
     "We {b:have to} be there at seven.\nНам надо быть там в семь."
    ],
    [
     "Нельзя\n{r:mustn't, can't}",
     "You {r:mustn't} use phones in the cinema.\nВ кинотеатре нельзя пользоваться телефонами."
    ],
    [
     "Не обязательно\n{g:needn't, don't have to}",
     "You {g:don't have to} book tickets.\nБилеты бронировать не обязательно."
    ],
    [
     "Совет\n{o:should, ought to, had better}",
     "You {o:should} read the book first.\nТебе стоит сначала прочитать книгу."
    ],
    [
     "Возможно\n{p:may, might, could}",
     "The show {p:might} be sold out.\nВозможно, билетов уже нет."
    ],
    [
     "Наверняка да / точно нет\n{b:must} / {r:can't}",
     "He {b:must} be tired. That {r:can't} be true!\nОн, должно быть, устал. Не может быть!"
    ]
   ]
  },
  "mistakes": [
   {
    "bad": "You don't have to talk in the cinema.",
    "good": "You mustn't talk in the cinema.",
    "why": "Нельзя — *mustn't*. don't have to — «не обязательно»."
   },
   {
    "bad": "That mustn't be Tom — he's in Paris.",
    "good": "That can't be Tom — he's in Paris.",
    "why": "«Точно нет, не может быть» — *can't*."
   },
   {
    "bad": "You should to see this film.",
    "good": "You should see this film.",
    "why": "После модального — без to."
   }
  ],
  "remember": "{r:mustn't} — нельзя. {g:don't have to / needn't} — можно не делать. Это противоположные вещи, не путай!",
  "note": "После модальных глагол без to. С to только ought to, have to, be able to.",
  "examples": [
   {
    "en": "You must see this musical — it's amazing!",
    "ru": "Ты обязательно должен посмотреть этот мюзикл — он потрясающий!"
   },
   {
    "en": "You don't have to read the book before you see the film.",
    "ru": "Не обязательно читать книгу перед тем, как смотреть фильм."
   },
   {
    "en": "You should book your tickets early.",
    "ru": "Билеты стоит заказать заранее."
   },
   {
    "en": "Some scenes might be too scary for young children.",
    "ru": "Некоторые сцены могут оказаться слишком страшными для маленьких детей."
   }
  ]
 },
 "exercises": [
  {
   "type": "match",
   "title": "Что значит модальный глагол?",
   "say": "Соедини предложение с его значением.",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "pairs": [
      {
       "l": "I can play the guitar.",
       "r": "умею",
       "why": "can — умение: я умею играть."
      },
      {
       "l": "You mustn't take photos here.",
       "r": "нельзя",
       "why": "mustn't — запрет."
      },
      {
       "l": "You don't have to wear a costume.",
       "r": "не обязательно",
       "why": "don't have to — можно не делать."
      },
      {
       "l": "You should see this film.",
       "r": "совет",
       "why": "should — совет."
      },
      {
       "l": "It might rain tonight.",
       "r": "возможно",
       "why": "might — возможно, но не точно."
      },
      {
       "l": "Could I sit here?",
       "r": "просьба, разрешение",
       "why": "Could I…? — вежливо просим разрешения."
      }
     ],
     "retry": {
      "pairs": [
       {
        "l": "She can dance the tango.",
        "r": "умею",
        "why": "can — умение: она умеет танцевать."
       },
       {
        "l": "You mustn't feed the animals.",
        "r": "нельзя",
        "why": "mustn't — запрет."
       },
       {
        "l": "You needn't bring any food.",
        "r": "не обязательно",
        "why": "needn't — можно не делать."
       },
       {
        "l": "You ought to try the new café.",
        "r": "совет",
        "why": "ought to — совет."
       },
       {
        "l": "The film may be on TV tonight.",
        "r": "возможно",
        "why": "may — возможно, но не точно."
       },
       {
        "l": "May I open the window?",
        "r": "просьба, разрешение",
        "why": "May I…? — вежливо просим разрешения."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "choice",
   "title": "Выбери модальный глагол",
   "say": "Выбери глагол, который подходит по смыслу.",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "q": "You ___ talk during the performance. It's not allowed.",
     "opts": [
      {
       "t": "mustn't",
       "ok": true,
       "why": "Не разрешено — значит нельзя: *mustn't*."
      },
      {
       "t": "don't have to",
       "why": "don't have to — «не обязательно». А здесь говорить запрещено: *mustn't*."
      },
      {
       "t": "should",
       "why": "should — совет, «стоит». А здесь прямой запрет: *mustn't*."
      }
     ],
     "retry": {
      "q": "Visitors ___ touch the wax figures. It's against the rules.",
      "opts": [
       {
        "t": "mustn't",
        "ok": true,
        "why": "Против правил — значит нельзя: *mustn't*."
       },
       {
        "t": "don't have to",
        "why": "don't have to — «не обязательно». А здесь трогать запрещено: *mustn't*."
       },
       {
        "t": "can",
        "why": "can — «можно». А здесь это против правил: *mustn't*."
       }
      ]
     }
    },
    {
     "q": "The concert is free, so you ___ pay.",
     "opts": [
      {
       "t": "don't have to",
       "ok": true,
       "why": "Бесплатно — платить не нужно: *don't have to*."
      },
      {
       "t": "mustn't",
       "why": "mustn't — «запрещено платить». Никто не запрещает — просто не нужно: *don't have to*."
      },
      {
       "t": "can't",
       "why": "can't — «нельзя, не можешь». А здесь просто не нужно: *don't have to*."
      }
     ],
     "retry": {
      "q": "You ___ bring food — there's a café in the theatre.",
      "opts": [
       {
        "t": "needn't",
        "ok": true,
        "why": "Есть кафе — еду брать не нужно: *needn't*."
       },
       {
        "t": "mustn't",
        "why": "mustn't — «запрещено». Никто не запрещает — просто не нужно: *needn't*."
       },
       {
        "t": "can't",
        "why": "can't — «нельзя, не можешь». А здесь просто не нужно: *needn't*."
       }
      ]
     }
    },
    {
     "q": "You ___ watch this comedy — you'll love it!",
     "opts": [
      {
       "t": "should",
       "ok": true,
       "why": "Советуешь другу: *should*."
      },
      {
       "t": "may",
       "why": "may — «возможно, посмотришь». Это не совет. Советуют — *should*."
      },
      {
       "t": "mustn't",
       "why": "mustn't — «нельзя смотреть». А ты, наоборот, советуешь: *should*."
      }
     ],
     "retry": {
      "q": "I've got a terrible headache. — You ___ go to bed early.",
      "opts": [
       {
        "t": "should",
        "ok": true,
        "why": "Даёшь совет: *should*."
       },
       {
        "t": "might",
        "why": "might — «возможно, пойдёшь». Это не совет. Советуют — *should*."
       },
       {
        "t": "mustn't",
        "why": "mustn't — «нельзя ложиться». А ты, наоборот, советуешь: *should*."
       }
      ]
     }
    }
   ]
  },
  {
   "type": "sort",
   "title": "Нельзя или не обязательно?",
   "say": "Разложи предложения по столбикам.",
   "hint": "*mustn't*, *can't* — нельзя, запрещено. *don't have to*, *needn't* — не обязательно, можно не делать.",
   "items": [
    {
     "cols": [
      "Нельзя",
      "Не обязательно"
     ],
     "cards": [
      {
       "t": "You mustn't run near the pool.",
       "c": 0,
       "why": "mustn't — запрет: бегать нельзя."
      },
      {
       "t": "You can't park here.",
       "c": 0,
       "why": "can't — нельзя: парковаться запрещено."
      },
      {
       "t": "Students mustn't use phones in the exam.",
       "c": 0,
       "why": "mustn't — запрет."
      },
      {
       "t": "You don't have to wear a tie.",
       "c": 1,
       "why": "don't have to — галстук можно не надевать."
      },
      {
       "t": "You needn't buy a programme.",
       "c": 1,
       "why": "needn't — программку можно не покупать."
      },
      {
       "t": "We don't have to get up early on Sunday.",
       "c": 1,
       "why": "don't have to — вставать рано не нужно."
      }
     ],
     "why": "mustn't, can't — нельзя. don't have to, needn't — не обязательно.",
     "retry": {
      "cols": [
       "Нельзя",
       "Не обязательно"
      ],
      "cards": [
       {
        "t": "You mustn't feed the animals.",
        "c": 0,
        "why": "mustn't — запрет: кормить животных нельзя."
       },
       {
        "t": "You can't eat on the train.",
        "c": 0,
        "why": "can't — нельзя: есть в поезде запрещено."
       },
       {
        "t": "Children mustn't go on this ride alone.",
        "c": 0,
        "why": "mustn't — запрет."
       },
       {
        "t": "You don't have to come if you're busy.",
        "c": 1,
        "why": "don't have to — можно не приходить."
       },
       {
        "t": "She needn't bring her own skates.",
        "c": 1,
        "why": "needn't — свои коньки можно не брать."
       },
       {
        "t": "They don't have to pay for the tickets.",
        "c": 1,
        "why": "don't have to — платить не нужно."
       }
      ],
      "why": "mustn't, can't — нельзя. don't have to, needn't — не обязательно."
     }
    }
   ]
  },
  {
   "type": "dialogue",
   "title": "Идём в кино",
   "say": "Выбери подходящий вариант в каждой реплике.",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "names": [
      "Ben",
      "Lily"
     ],
     "scene": "Бен и Лили выбирают фильм на выходные.",
     "lines": [
      {
       "who": 0,
       "t": "Lily, have you seen the new superhero film?"
      },
      {
       "who": 1,
       "t": "Yes! You ___ see it — it's brilliant!",
       "opts": [
        {
         "t": "must",
         "ok": true,
         "why": "Лили очень советует: «обязательно посмотри» — *must*."
        },
        {
         "t": "mustn't",
         "why": "mustn't — «нельзя смотреть». А Лили фильм хвалит: *must*."
        },
        {
         "t": "needn't",
         "why": "needn't — «не обязательно». А Лили фильм хвалит: *must*."
        }
       ]
      },
      {
       "who": 0,
       "t": "___ I bring my little brother? He's eight.",
       "opts": [
        {
         "t": "Can",
         "ok": true,
         "why": "Просим разрешения: *Can I…?*"
        },
        {
         "t": "Must",
         "why": "Must I…? — «я обязан?». А Бен спрашивает, можно ли: *Can I…?*"
        },
        {
         "t": "Might",
         "why": "Might I…? — очень официально и старомодно, с другом так не говорят. Просто: *Can I…?*"
        }
       ]
      },
      {
       "who": 1,
       "t": "Hmm, some scenes ___ be too scary for him.",
       "opts": [
        {
         "t": "might",
         "ok": true,
         "why": "Лили не уверена — *might*: возможно."
        },
        {
         "t": "mustn't",
         "why": "mustn't — запрет. Здесь речь о том, что возможно: *might*."
        },
        {
         "t": "needn't",
         "why": "needn't — «не обязательно». «Возможно, окажутся» — *might*."
        }
       ]
      },
      {
       "who": 0,
       "t": "OK. Do we have to book tickets?"
      },
      {
       "who": 1,
       "t": "No, you ___ book them. There are always lots of free seats.",
       "opts": [
        {
         "t": "don't have to",
         "ok": true,
         "why": "Мест много — бронировать не обязательно: *don't have to*."
        },
        {
         "t": "mustn't",
         "why": "mustn't — «запрещено бронировать». Никто не запрещает — просто не нужно: *don't have to*."
        },
        {
         "t": "can't",
         "why": "can't — «нельзя». А здесь просто не нужно: *don't have to*."
        }
       ]
      }
     ],
     "why": "must — очень советую, Can I…? — просьба, might — возможно, don't have to — не обязательно.",
     "retry": {
      "names": [
       "Olivia",
       "Max"
      ],
      "scene": "Оливия и Макс собираются в театр на мюзикл.",
      "lines": [
       {
        "who": 0,
        "t": "Max, you ___ wear a suit to the theatre. Jeans are fine.",
        "opts": [
         {
          "t": "don't have to",
          "ok": true,
          "why": "Джинсы подойдут — костюм надевать не обязательно: *don't have to*."
         },
         {
          "t": "mustn't",
          "why": "mustn't — «запрещено надевать костюм». Никто не запрещает — просто не нужно: *don't have to*."
         },
         {
          "t": "must",
          "why": "must — «обязан». А Оливия говорит, что джинсы подойдут: *don't have to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Great. But I ___ forget the tickets!",
        "opts": [
         {
          "t": "mustn't",
          "ok": true,
          "why": "Забыть билеты нельзя: *mustn't*."
         },
         {
          "t": "don't have to",
          "why": "don't have to — «не обязательно забывать». А забывать билеты нельзя: *mustn't*."
         },
         {
          "t": "needn't",
          "why": "needn't — «не обязательно». А забывать билеты нельзя: *mustn't*."
         }
        ]
       },
       {
        "who": 0,
        "t": "Yes, and we ___ switch off our phones before it starts.",
        "opts": [
         {
          "t": "have to",
          "ok": true,
          "why": "Таково правило — надо: *have to*."
         },
         {
          "t": "don't have to",
          "why": "don't have to — «не обязательно». А выключать телефон в театре надо: *have to*."
         },
         {
          "t": "can't",
          "why": "can't — «нельзя / не можем». А выключить телефоны надо: *have to*."
         }
        ]
       },
       {
        "who": 1,
        "t": "Everyone's talking about this show. It ___ be really good!",
        "opts": [
         {
          "t": "must",
          "ok": true,
          "why": "Все хвалят — значит, наверняка хороший: *must* (вывод)."
         },
         {
          "t": "can't",
          "why": "can't — «не может быть хорошим». А все хвалят: *must*."
         },
         {
          "t": "mustn't",
          "why": "mustn't — запрет. Для вывода «наверняка» — *must*."
         }
        ]
       }
      ],
      "why": "don't have to — не обязательно, mustn't — нельзя, have to — надо, must — наверняка."
     }
    }
   ]
  },
  {
   "type": "gap",
   "title": "Впиши модальный глагол",
   "say": "Впиши модальный глагол по подсказке в скобках. Если подходят два, засчитаем любой.",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "q": "You ___ use your phone during the film. (нельзя)",
     "answers": [
      "mustn't",
      "must not",
      "can't",
      "cannot"
     ],
     "why": "Нельзя — *mustn't* (или can't).",
     "wrong": [
      {
       "a": [
        "don't have to",
        "needn't",
        "don't need to"
       ],
       "why": "Это «не обязательно». А здесь нельзя: *mustn't*."
      },
      {
       "a": [
        "shouldn't"
       ],
       "why": "shouldn't — «не стоит», мягкий совет. «Нельзя» — *mustn't*."
      }
     ],
     "other": "Нельзя — mustn't или can't.",
     "retry": {
      "q": "Passengers ___ smoke on the plane. (нельзя)",
      "answers": [
       "mustn't",
       "must not",
       "can't",
       "cannot"
      ],
      "why": "Нельзя — *mustn't* (или can't).",
      "wrong": [
       {
        "a": [
         "don't have to",
         "needn't",
         "don't need to"
        ],
        "why": "Это «не обязательно». А здесь нельзя: *mustn't*."
       },
       {
        "a": [
         "shouldn't"
        ],
        "why": "shouldn't — «не стоит», мягкий совет. «Нельзя» — *mustn't*."
       }
      ],
      "other": "Нельзя — mustn't или can't."
     }
    },
    {
     "q": "I ___ swim when I was five. (умел)",
     "answers": [
      "could",
      "was able to"
     ],
     "why": "Умел в прошлом — *could* (или was able to).",
     "wrong": [
      {
       "a": [
        "can"
       ],
       "why": "when I was five — прошлое: *could*."
      },
      {
       "a": [
        "might",
        "may"
       ],
       "why": "might / may — «возможно». Умение — *could*."
      }
     ],
     "other": "Умение в прошлом — could.",
     "retry": {
      "q": "My grandad ___ dance really well when he was young. (умел)",
      "answers": [
       "could",
       "was able to"
      ],
      "why": "Умел в прошлом — *could* (или was able to).",
      "wrong": [
       {
        "a": [
         "can"
        ],
        "why": "when he was young — прошлое: *could*."
       },
       {
        "a": [
         "might",
         "may"
        ],
        "why": "might / may — «возможно». Умение — *could*."
       }
      ],
      "other": "Умение в прошлом — could."
     }
    },
    {
     "q": "You ___ worry about the test — it's easy. (не нужно)",
     "answers": [
      "needn't",
      "don't need to",
      "don't have to",
      "need not",
      "do not need to",
      "do not have to"
     ],
     "why": "Не нужно — *needn't* (или don't need to, don't have to).",
     "wrong": [
      {
       "a": [
        "mustn't",
        "must not"
       ],
       "why": "mustn't — «нельзя, запрещено». Здесь просто не нужно: *needn't*."
      },
      {
       "a": [
        "can't"
       ],
       "why": "can't — «нельзя, не можешь». Здесь просто не нужно: *needn't*."
      }
     ],
     "other": "Не нужно — needn't, don't have to.",
     "retry": {
      "q": "We ___ get up early tomorrow — it's Sunday. (не обязательно)",
      "answers": [
       "don't have to",
       "needn't",
       "don't need to",
       "do not have to",
       "need not",
       "do not need to"
      ],
      "why": "Не обязательно — *don't have to* (или needn't).",
      "wrong": [
       {
        "a": [
         "mustn't",
         "must not"
        ],
        "why": "mustn't — «нельзя, запрещено». Здесь просто не обязательно: *don't have to*."
       },
       {
        "a": [
         "can't"
        ],
        "why": "can't — «нельзя, не можем». Здесь просто не обязательно: *don't have to*."
       }
      ],
      "other": "Не обязательно — don't have to, needn't."
     }
    }
   ]
  },
  {
   "type": "odd",
   "title": "Найди лишнее по смыслу",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "q": "Три предложения значат одно и то же. Какое — о другом?",
     "cards": [
      {
       "t": "You should read it.",
       "why": "Подходит: should — совет."
      },
      {
       "t": "You ought to read it.",
       "why": "Подходит: ought to — совет."
      },
      {
       "t": "You'd better read it.",
       "why": "Подходит: had better — совет."
      },
      {
       "t": "You might read it.",
       "why": "Лишнее: might — «возможно, прочитаешь». Это не совет.",
       "ok": true
      }
     ],
     "why": "should, ought to, had better — совет. might — возможно.",
     "retry": {
      "q": "Три предложения значат одно и то же. Какое — о другом?",
      "cards": [
       {
        "t": "You mustn't go in there.",
        "why": "Подходит: mustn't — нельзя."
       },
       {
        "t": "You can't go in there.",
        "why": "Подходит: can't — нельзя."
       },
       {
        "t": "You aren't allowed to go in there.",
        "why": "Подходит: aren't allowed — нельзя."
       },
       {
        "t": "You don't have to go in there.",
        "why": "Лишнее: don't have to — «не обязательно», а не «нельзя».",
        "ok": true
       }
      ],
      "why": "mustn't, can't, aren't allowed — нельзя. don't have to — не обязательно."
     }
    }
   ]
  },
  {
   "type": "transform",
   "title": "Скажи с модальным глаголом",
   "say": "Перескажи с модальным глаголом из скобок, сохранив смысл. Сокращения (don't) засчитаем.",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "src": "It isn't necessary to buy tickets in advance. (have to)",
     "task": "Начни так: You …",
     "answers": [
      "You don't have to buy tickets in advance.",
      "You do not have to buy tickets in advance."
     ],
     "why": "Не обязательно — *don't have to*.",
     "wrong": [
      {
       "a": [
        "You mustn't buy tickets in advance.",
        "You must not buy tickets in advance."
       ],
       "why": "mustn't — «запрещено». А здесь просто не обязательно: *don't have to*."
      },
      {
       "a": [
        "You don't have buy tickets in advance."
       ],
       "why": "have to — с to: don't have *to* buy."
      }
     ],
     "other": "You don't have to …",
     "retry": {
      "src": "It isn't necessary to bring your own skates. (need)",
      "task": "Начни так: You …",
      "answers": [
       "You needn't bring your own skates.",
       "You don't need to bring your own skates.",
       "You do not need to bring your own skates.",
       "You need not bring your own skates."
      ],
      "why": "Не обязательно — *needn't* (или don't need to).",
      "wrong": [
       {
        "a": [
         "You mustn't bring your own skates.",
         "You must not bring your own skates."
        ],
        "why": "mustn't — «запрещено». А здесь просто не нужно: *needn't*."
       },
       {
        "a": [
         "You needn't to bring your own skates."
        ],
        "why": "После needn't — без to: needn't *bring*."
       }
      ],
      "other": "You needn't …"
     }
    },
    {
     "src": "My advice is to see the play. (should)",
     "task": "Начни так: You …",
     "answers": [
      "You should see the play."
     ],
     "why": "Совет — *should* + глагол без to.",
     "wrong": [
      {
       "a": [
        "You should to see the play."
       ],
       "why": "После should — без to: should *see*."
      },
      {
       "a": [
        "You might see the play."
       ],
       "why": "might — «возможно». Совет — *should*."
      }
     ],
     "other": "You should …",
     "retry": {
      "src": "I advise you to read the book first. (ought)",
      "task": "Начни так: You …",
      "answers": [
       "You ought to read the book first."
      ],
      "why": "Совет — *ought to* + глагол.",
      "wrong": [
       {
        "a": [
         "You ought read the book first."
        ],
        "why": "ought — единственный модальный с to: ought *to* read."
       },
       {
        "a": [
         "You ought to reading the book first."
        ],
        "why": "После ought to — начальная форма: *read*."
       }
      ],
      "other": "You ought to …"
     }
    },
    {
     "src": "Perhaps the show is sold out. (might)",
     "task": "Начни так: The show …",
     "answers": [
      "The show might be sold out."
     ],
     "why": "Возможно — *might* + be.",
     "wrong": [
      {
       "a": [
        "The show might is sold out."
       ],
       "why": "После might — начальная форма: *be*, не is."
      },
      {
       "a": [
        "The show might to be sold out."
       ],
       "why": "После might — без to: might *be*."
      }
     ],
     "other": "The show might be …",
     "retry": {
      "src": "Perhaps the film is on TV tonight. (may)",
      "task": "Начни так: The film …",
      "answers": [
       "The film may be on TV tonight."
      ],
      "why": "Возможно — *may* + be.",
      "wrong": [
       {
        "a": [
         "The film may is on TV tonight."
        ],
        "why": "После may — начальная форма: *be*, не is."
       },
       {
        "a": [
         "The film may to be on TV tonight."
        ],
        "why": "После may — без to: may *be*."
       }
      ],
      "other": "The film may be …"
     }
    }
   ]
  },
  {
   "type": "truefalse",
   "title": "Правильно ли понято?",
   "say": "Реши, правильно ли переведено каждое предложение.",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "q": "Правильно ли переведено предложение?",
     "rows": [
      {
       "s": "You mustn't run here. = Здесь бегать нельзя.",
       "ok": true,
       "why": "mustn't — нельзя. Верно.",
       "brief": "mustn't — нельзя."
      },
      {
       "s": "You don't have to run. = Бегать нельзя.",
       "ok": false,
       "why": "don't have to — «бегать не обязательно», а не «нельзя».",
       "brief": "don't have to — не обязательно."
      },
      {
       "s": "She can't be at home. = Её точно нет дома.",
       "ok": true,
       "why": "can't — «точно нет, не может быть». Верно.",
       "brief": "can't — точно нет."
      },
      {
       "s": "You should try it. = Ты обязан это попробовать.",
       "ok": false,
       "why": "should — совет: «тебе стоит попробовать», а не «обязан».",
       "brief": "should — совет."
      },
      {
       "s": "It may rain. = Возможно, пойдёт дождь.",
       "ok": true,
       "why": "may — возможно. Верно.",
       "brief": "may — возможно."
      }
     ],
     "labels": [
      "Верно",
      "Неверно"
     ],
     "why": "mustn't — нельзя, don't have to — не обязательно, should — совет, may — возможно, can't — точно нет.",
     "retry": {
      "q": "Правильно ли переведено предложение?",
      "rows": [
       {
        "s": "You needn't wait. = Ждать не нужно.",
        "ok": true,
        "why": "needn't — не нужно. Верно.",
        "brief": "needn't — не нужно."
       },
       {
        "s": "You mustn't wait. = Можешь не ждать.",
        "ok": false,
        "why": "mustn't — «ждать нельзя», а не «можешь не ждать».",
        "brief": "mustn't — нельзя."
       },
       {
        "s": "He must be hungry. = Он, должно быть, голоден.",
        "ok": true,
        "why": "must — «наверняка». Верно.",
        "brief": "must — наверняка."
       },
       {
        "s": "Could I come in? = Я умел войти.",
        "ok": false,
        "why": "Could I…? — вежливая просьба: «Можно войти?».",
        "brief": "Could I…? — просьба."
       },
       {
        "s": "You'd better hurry. = Тебе лучше поторопиться.",
        "ok": true,
        "why": "had better — совет. Верно.",
        "brief": "had better — совет."
       }
      ],
      "labels": [
       "Верно",
       "Неверно"
      ],
      "why": "needn't — не нужно, mustn't — нельзя, must — наверняка, Could I…? — просьба, had better — совет."
     }
    }
   ]
  },
  {
   "type": "highlight",
   "title": "Отзыв о мюзикле",
   "hint": "Совет: *should*, *ought to*, *had better* ('d better). might — возможно, don't have to — не обязательно.",
   "items": [
    {
     "task": "Нажми на модальные глаголы со значением «совет».",
     "text": "I saw the new musical last week and I loved it. The story might be a bit long for small children. You should book your tickets early because the theatre is always full. You ought to read the novel first, too. You don't have to dress up, but you'd better not be late!",
     "ok": [
      22,
      34,
      49
     ],
     "notes": {
      "13": "might — возможно, а не совет.",
      "43": "don't have to — «не обязательно», а не совет.",
      "48": "'d — часть had better. Нажимать нужно better."
     },
     "why": "Совет: should book, ought to read, 'd better not be late.",
     "retry": {
      "task": "Нажми на модальные глаголы со значением «совет».",
      "text": "Going to the theme park this weekend? You should get there early, because the queues can be very long. You ought to wear comfortable shoes. You don't have to take food, but you'd better take some water. It might be very hot!",
      "ok": [
       8,
       20,
       33
      ],
      "notes": {
       "15": "can — здесь «бывает, может быть», а не совет.",
       "38": "might — возможно, а не совет.",
       "27": "don't have to — «не обязательно», а не совет.",
       "32": "'d — часть had better. Нажимать нужно better."
      },
      "why": "Совет: should get, ought to wear, 'd better take."
     }
    }
   ]
  },
  {
   "type": "fix",
   "title": "Найди ошибку и исправь",
   "say": "Нажми на слово с ошибкой и впиши правильное.",
   "hint": "can, could — умею, можно; must, have to — надо; *mustn't* — нельзя; *don't have to, needn't* — не обязательно; should, ought to, had better — совет; may, might — возможно; must / can't — наверняка да / точно нет.",
   "items": [
    {
     "s": "You mustn't pay — the concert is free.",
     "bad": 1,
     "fix": [
      "needn't",
      "don't have to",
      "don't need to"
     ],
     "why": "Бесплатно — платить не нужно: *needn't* / *don't have to*.",
     "wrong": [
      {
       "a": [
        "can't",
        "shouldn't"
       ],
       "why": "Платить никто не запрещает — просто не нужно: *needn't*."
      }
     ],
     "pick": {
      "7": "free — верно. Ошибка в модальном глаголе."
     },
     "retry": {
      "s": "You mustn't come if you're busy.",
      "bad": 1,
      "fix": [
       "needn't",
       "don't have to",
       "don't need to"
      ],
      "why": "Можно не приходить: *needn't* / *don't have to*.",
      "wrong": [
       {
        "a": [
         "can't",
         "shouldn't"
        ],
        "why": "Приходить никто не запрещает — просто не обязательно: *needn't*."
       }
      ],
      "pick": {
       "5": "busy — верно. Ошибка в модальном глаголе."
      }
     }
    },
    {
     "s": "That mustn't be Tom — he's in Paris.",
     "bad": 1,
     "fix": [
      "can't",
      "cannot"
     ],
     "why": "«Точно нет, не может быть» — *can't*.",
     "wrong": [
      {
       "a": [
        "needn't",
        "don't"
       ],
       "why": "Для вывода «точно нет» — *can't*."
      }
     ],
     "pick": {
      "7": "Paris — верно. Ошибка в модальном глаголе."
     },
     "retry": {
      "s": "You've been walking all day. You can't be tired!",
      "bad": 6,
      "fix": [
       "must"
      ],
      "why": "Весь день гулял — наверняка устал: *must*.",
      "wrong": [
       {
        "a": [
         "mustn't",
         "should"
        ],
        "why": "Вывод «наверняка да» — *must*."
       }
      ],
      "pick": {
       "8": "tired — верно. Ошибка в модальном глаголе."
      }
     }
    },
    {
     "s": "My sister cans play the violin.",
     "bad": 2,
     "fix": [
      "can"
     ],
     "why": "У модальных глаголов нет -s: *can*.",
     "wrong": [
      {
       "a": [
        "can to",
        "is can"
       ],
       "why": "Просто *can* — без -s и без to."
      }
     ],
     "pick": {
      "3": "play после can — верно. Ошибка в модальном глаголе."
     },
     "retry": {
      "s": "It mights rain later.",
      "bad": 1,
      "fix": [
       "might"
      ],
      "why": "У модальных глаголов нет -s: *might*.",
      "wrong": [
       {
        "a": [
         "might to",
         "is might"
        ],
        "why": "Просто *might* — без -s и без to."
       }
      ],
      "pick": {
       "2": "rain после might — верно. Ошибка в модальном глаголе."
      }
     }
    }
   ]
  }
 ]
};
